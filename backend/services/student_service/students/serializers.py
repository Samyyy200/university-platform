from rest_framework import serializers

from .models import Student


class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = (
            "id",
            "matricule",
            "full_name",
            "department",
            "program",
            "year",
            "group",
            "email",
            "is_active",
            "created_at",
        )
        read_only_fields = ("id", "created_at")


class InternalStudentSerializer(serializers.ModelSerializer):
    """Minimal payload sent to other microservices."""

    class Meta:
        model = Student
        fields = ("matricule", "full_name", "department", "program", "year", "is_active")
