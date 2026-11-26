from django.contrib import admin

from .models import AcademicYear, Module, Professor, Program, Semester


class YearInline(admin.TabularInline):
    model = AcademicYear
    extra = 0


@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = ("code", "name", "department", "order")
    inlines = [YearInline]


@admin.register(AcademicYear)
class AcademicYearAdmin(admin.ModelAdmin):
    list_display = ("program", "code", "title", "specialty", "order")
    list_filter = ("program",)


@admin.register(Semester)
class SemesterAdmin(admin.ModelAdmin):
    list_display = ("year", "code", "order")
    list_filter = ("year__program",)


@admin.register(Module)
class ModuleAdmin(admin.ModelAdmin):
    list_display = ("name", "semester", "category", "credits", "coefficient")
    list_filter = ("category", "semester__year__program")
    search_fields = ("name",)


@admin.register(Professor)
class ProfessorAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "department_block")
    search_fields = ("name", "email")
