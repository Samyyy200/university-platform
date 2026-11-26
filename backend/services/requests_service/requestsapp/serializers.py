from django.conf import settings
from rest_framework import serializers

from .models import RequestType, StudentRequest


class RequestTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RequestType
        fields = ("id", "code", "title", "tag", "description")


class SubmissionSerializer(serializers.ModelSerializer):
    """Input for a student submitting a request."""

    request_type = serializers.SlugRelatedField(
        slug_field="code", queryset=RequestType.objects.filter(is_active=True)
    )

    class Meta:
        model = StudentRequest
        fields = ("request_type", "note", "attachment")
        extra_kwargs = {"attachment": {"required": False}, "note": {"required": False}}

    def validate_attachment(self, f):
        import os

        ext = os.path.splitext(f.name)[1].lower()
        if ext not in settings.ALLOWED_UPLOAD_EXTENSIONS:
            raise serializers.ValidationError("Only PDF, JPG or PNG files are accepted.")
        if f.size > settings.MAX_UPLOAD_BYTES:
            raise serializers.ValidationError("The file is larger than 5 MB.")
        return f


class RequestSerializer(serializers.ModelSerializer):
    """Output for students (own requests) and staff."""

    request_type = RequestTypeSerializer(read_only=True)
    reference = serializers.CharField(read_only=True)
    status_label = serializers.CharField(source="get_status_display", read_only=True)
    has_attachment = serializers.SerializerMethodField()

    class Meta:
        model = StudentRequest
        fields = (
            "id",
            "reference",
            "request_type",
            "matricule",
            "full_name",
            "note",
            "status",
            "status_label",
            "staff_comment",
            "has_attachment",
            "submitted_at",
            "updated_at",
        )

    def get_has_attachment(self, obj):
        return bool(obj.attachment)


class ManageSerializer(RequestSerializer):
    """Staff may only change the status and the comment."""

    class Meta(RequestSerializer.Meta):
        read_only_fields = (
            "id",
            "reference",
            "request_type",
            "matricule",
            "full_name",
            "note",
            "submitted_at",
            "updated_at",
        )
