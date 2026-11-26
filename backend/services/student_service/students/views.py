from django.db.models import Q
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from fs_common.permissions import IsInternalService, IsStaffRole, claim

from .models import Student
from .serializers import InternalStudentSerializer, StudentSerializer


class StudentViewSet(viewsets.ModelViewSet):
    """Staff: full CRUD on student records.
    Any logged-in user: ``me/`` and ``lookup/`` (own record only for students)."""

    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [IsStaffRole]

    def get_queryset(self):
        qs = super().get_queryset()
        q = self.request.query_params.get("q")
        if q:
            qs = qs.filter(Q(matricule__icontains=q) | Q(full_name__icontains=q))
        for field in ("program", "year", "group"):
            value = self.request.query_params.get(field)
            if value:
                qs = qs.filter(**{field: value})
        return qs

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def me(self, request):
        matricule = claim(request, "matricule")
        try:
            student = Student.objects.get(matricule=matricule)
        except Student.DoesNotExist:
            raise NotFound("No student profile is linked to this account.") from None
        return Response(StudentSerializer(student).data)

    @action(detail=False, methods=["get"], permission_classes=[IsAuthenticated])
    def lookup(self, request):
        matricule = request.query_params.get("matricule")
        if not matricule:
            raise ValidationError({"matricule": "This query parameter is required."})
        is_staff = claim(request, "role") == "staff"
        if not is_staff and matricule != claim(request, "matricule"):
            raise PermissionDenied("You can only look up your own record.")
        try:
            student = Student.objects.get(matricule=matricule)
        except Student.DoesNotExist:
            raise NotFound("Student not found.") from None
        return Response(StudentSerializer(student).data)


class InternalVerifyView(APIView):
    """Called by other microservices (requires X-Internal-Key)."""

    permission_classes = [IsInternalService]
    authentication_classes = []
    throttle_classes = []

    def get(self, request):
        matricule = request.query_params.get("matricule", "")
        try:
            student = Student.objects.get(matricule=matricule)
        except Student.DoesNotExist:
            return Response({"exists": False, "is_active": False}, status=404)
        return Response({"exists": True, **InternalStudentSerializer(student).data})
