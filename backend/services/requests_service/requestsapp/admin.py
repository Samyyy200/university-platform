from django.contrib import admin

from .models import RequestType, StudentRequest


@admin.register(RequestType)
class RequestTypeAdmin(admin.ModelAdmin):
    list_display = ("code", "title", "tag", "is_active")
    list_editable = ("is_active",)


@admin.register(StudentRequest)
class StudentRequestAdmin(admin.ModelAdmin):
    list_display = ("id", "request_type", "matricule", "full_name", "status", "submitted_at")
    list_filter = ("status", "request_type")
    search_fields = ("matricule", "full_name")
    readonly_fields = ("submitted_at", "updated_at")
