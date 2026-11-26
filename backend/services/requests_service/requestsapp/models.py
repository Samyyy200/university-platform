import uuid
from pathlib import PurePath

from django.db import models


def attachment_path(instance, filename):
    """Random file names: original names are never trusted nor exposed."""
    return f"attachments/{uuid.uuid4().hex}{PurePath(filename).suffix.lower()}"


class RequestType(models.Model):
    code = models.SlugField(unique=True)
    title = models.CharField(max_length=180)
    tag = models.CharField(max_length=120)
    description = models.TextField()
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return self.title


class StudentRequest(models.Model):
    class Status(models.TextChoices):
        SUBMITTED = "submitted", "Submitted"
        IN_REVIEW = "in_review", "In review"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        READY = "ready", "Ready for pick-up"

    OPEN_STATUSES = (Status.SUBMITTED, Status.IN_REVIEW)

    request_type = models.ForeignKey(RequestType, on_delete=models.PROTECT, related_name="requests")
    # Identity comes from the verified JWT, never from the request body.
    matricule = models.CharField(max_length=20, db_index=True)
    full_name = models.CharField(max_length=180)
    email = models.EmailField(blank=True)
    note = models.TextField(blank=True, max_length=1000)
    attachment = models.FileField(upload_to=attachment_path, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.SUBMITTED)
    staff_comment = models.TextField(blank=True, max_length=1000)
    submitted_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-submitted_at", "-id"]

    @property
    def reference(self):
        return f"REQ-{self.submitted_at:%Y}-{self.pk:06d}"

    def __str__(self):
        return f"{self.reference} {self.matricule} {self.request_type.code}"
