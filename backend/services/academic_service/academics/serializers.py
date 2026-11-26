from rest_framework import serializers

from .models import AcademicYear, Module, Professor, Program, Semester


class ProgramSerializer(serializers.ModelSerializer):
    class Meta:
        model = Program
        fields = "__all__"


class YearSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicYear
        fields = "__all__"


class SemesterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Semester
        fields = "__all__"


class ModuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Module
        fields = "__all__"


class ProfessorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Professor
        fields = "__all__"


# --- read-only nested tree used by the frontend -----------------------------
class TreeModuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Module
        fields = ("id", "name", "category", "credits", "coefficient")


class TreeSemesterSerializer(serializers.ModelSerializer):
    modules = TreeModuleSerializer(many=True, read_only=True)

    class Meta:
        model = Semester
        fields = ("id", "code", "modules")


class TreeYearSerializer(serializers.ModelSerializer):
    semesters = TreeSemesterSerializer(many=True, read_only=True)

    class Meta:
        model = AcademicYear
        fields = ("id", "code", "title", "specialty", "default_semester", "semesters")


class CurriculumSerializer(serializers.ModelSerializer):
    years = TreeYearSerializer(many=True, read_only=True)

    class Meta:
        model = Program
        fields = ("id", "code", "name", "short_name", "description", "department", "years")
