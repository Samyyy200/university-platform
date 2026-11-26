from pathlib import PurePath

from django.db.models import Q
from django.http import FileResponse, Http404
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import api_view, permission_classes, throttle_classes
from rest_framework.exceptions import APIException, PermissionDenied
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from fs_common.permissions import IsStaffRole, IsStudent, claim

from .models import RequestType, StudentRequest
from .serializers import (
    ManageSerializer,
    RequestSerializer,
    RequestTypeSerializer,
    SubmissionSerializer,
)
from .services import StudentServiceUnavailable, notify_status_change, verify_student


class ServiceUnavailable(APIException):
    status_code = 503
    default_detail = "The student directory is temporarily unavailable. Try again later."
    default_code = "service_unavailable"


class Conflict(APIException):
    status_code = 409
    default_code = "conflict"


@api_view(["GET"])
@permission_classes([AllowAny])
def catalog(request):
    """Public list of the available request types."""
    qs = RequestType.objects.filter(is_active=True)
    return Response(RequestTypeSerializer(qs, many=True).data)


class SubmitView(APIView):
    """A logged-in student submits a request (identity taken from the token)."""

    permission_classes = [IsStudent]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "submit"

    def post(self, request):
        serializer = SubmissionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        matricule = claim(request, "matricule")

        try:
            profile = verify_student(matricule)
        except StudentServiceUnavailable:
            raise ServiceUnavailable() from None
        if profile is None:
            raise PermissionDenied("No active student record matches your account.")

        request_type = serializer.validated_data["request_type"]
        already_open = StudentRequest.objects.filter(
            matricule=matricule, request_type=request_type, status__in=StudentRequest.OPEN_STATUSES
        ).exists()
        if already_open:
            raise Conflict("You already have an open request of this type.")

        obj = serializer.save(
            matricule=matricule,
            full_name=profile.get("full_name") or claim(request, "full_name", ""),
            email=claim(request, "email", ""),
        )
        return Response(RequestSerializer(obj).data, status=status.HTTP_201_CREATED)


class MyRequestsViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    """The logged-in student's own requests."""

    serializer_class = RequestSerializer
    permission_classes = [IsStudent]

    def get_queryset(self):
        return StudentRequest.objects.select_related("request_type").filter(
            matricule=claim(self.request, "matricule")
        )


class ManageViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Staff dashboard: list every request, change status / comment."""

    serializer_class = ManageSerializer
    permission_classes = [IsStaffRole]
    http_method_names = ["get", "patch", "head", "options"]

    def get_queryset(self):
        qs = StudentRequest.objects.select_related("request_type")
        p = self.request.query_params
        if p.get("status"):
            qs = qs.filter(status=p["status"])
        if p.get("type"):
            qs = qs.filter(request_type__code=p["type"])
        if p.get("q"):
            qs = qs.filter(Q(matricule__icontains=p["q"]) | Q(full_name__icontains=p["q"]))
        return qs

    def perform_update(self, serializer):
        previous = serializer.instance.status
        previous_comment = serializer.instance.staff_comment
        obj = serializer.save()
        if obj.status != previous or obj.staff_comment != previous_comment:
            notify_status_change(obj)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
@throttle_classes([])
def attachment(request, pk):
    """Download an attachment: only its owner or staff."""
    try:
        obj = StudentRequest.objects.get(pk=pk)
    except StudentRequest.DoesNotExist:
        raise Http404 from None
    is_staff = claim(request, "role") == "staff"
    if not is_staff and obj.matricule != claim(request, "matricule"):
        raise Http404  # do not reveal that the request exists
    if not obj.attachment:
        raise Http404
    return FileResponse(
        obj.attachment.open("rb"),
        as_attachment=True,
        filename=f"{obj.reference}{PurePath(obj.attachment.name).suffix}",
    )
