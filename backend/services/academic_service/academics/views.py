from django.db.models import Q
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import NotFound
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from fs_common.permissions import IsStaffOrReadOnly

from .models import AcademicYear, Module, Professor, Program, Semester
from .serializers import (
    CurriculumSerializer,
    ModuleSerializer,
    ProfessorSerializer,
    ProgramSerializer,
    SemesterSerializer,
    YearSerializer,
)


class _PublicReadStaffWrite(viewsets.ModelViewSet):
    permission_classes = [IsStaffOrReadOnly]


class ProgramViewSet(_PublicReadStaffWrite):
    queryset = Program.objects.all()
    serializer_class = ProgramSerializer
    lookup_field = "code"


class YearViewSet(_PublicReadStaffWrite):
    queryset = AcademicYear.objects.select_related("program")
    serializer_class = YearSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        program = self.request.query_params.get("program")
        return qs.filter(program__code=program) if program else qs


class SemesterViewSet(_PublicReadStaffWrite):
    queryset = Semester.objects.all()
    serializer_class = SemesterSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        year = self.request.query_params.get("year")
        return qs.filter(year_id=year) if year else qs


class ModuleViewSet(_PublicReadStaffWrite):
    queryset = Module.objects.all()
    serializer_class = ModuleSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        params = self.request.query_params
        if params.get("semester"):
            qs = qs.filter(semester_id=params["semester"])
        if params.get("category"):
            qs = qs.filter(category=params["category"])
        if params.get("q"):
            qs = qs.filter(name__icontains=params["q"])
        return qs


class ProfessorViewSet(_PublicReadStaffWrite):
    queryset = Professor.objects.all()
    serializer_class = ProfessorSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        q = self.request.query_params.get("q", "").strip()
        if q:
            qs = qs.filter(Q(name__icontains=q) | Q(email__icontains=q))
        return qs


def _curriculum_queryset():
    return Program.objects.prefetch_related("years__semesters__modules")


@extend_schema(responses=CurriculumSerializer(many=True))
@api_view(["GET"])
@permission_classes([AllowAny])
def curriculum_list(request):
    """Every program with its years, semesters and modules in one call."""
    return Response(CurriculumSerializer(_curriculum_queryset(), many=True).data)


@extend_schema(responses=CurriculumSerializer)
@api_view(["GET"])
@permission_classes([AllowAny])
def curriculum_detail(request, code):
    try:
        program = _curriculum_queryset().get(code=code)
    except Program.DoesNotExist:
        raise NotFound("Unknown program.") from None
    return Response(CurriculumSerializer(program).data)


@extend_schema(parameters=[OpenApiParameter("q", str, description="Search text (min 2 chars)")])
@api_view(["GET"])
@permission_classes([AllowAny])
def search(request):
    """Search modules and professors (used by the global search box)."""
    q = request.query_params.get("q", "").strip()
    if len(q) < 2:
        return Response({"modules": [], "professors": []})
    modules = Module.objects.filter(name__icontains=q).select_related("semester__year__program")[
        :20
    ]
    professors = Professor.objects.filter(Q(name__icontains=q) | Q(email__icontains=q))[:10]
    return Response(
        {
            "modules": [
                {
                    "id": m.id,
                    "name": m.name,
                    "category": m.category,
                    "semester": m.semester.code,
                    "year": m.semester.year.code,
                    "program": m.semester.year.program.code,
                    "program_name": m.semester.year.program.short_name
                    or m.semester.year.program.name,
                }
                for m in modules
            ],
            "professors": ProfessorSerializer(professors, many=True).data,
        }
    )
