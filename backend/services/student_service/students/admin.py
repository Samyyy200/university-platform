from django.contrib import admin

from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("matricule", "full_name", "department", "program", "year", "group", "is_active")
    list_filter = ("department", "program", "year", "is_active")
    search_fields = ("matricule", "full_name", "email")
