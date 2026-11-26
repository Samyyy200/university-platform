from django.db import models


class Student(models.Model):
    matricule = models.CharField(max_length=20, unique=True)
    full_name = models.CharField(max_length=160)
    department = models.CharField(max_length=120, default="Informatique")
    program = models.CharField(
        max_length=120, blank=True, help_text="Program code, e.g. info, st, mi"
    )
    year = models.CharField(max_length=20, blank=True)
    group = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["matricule"]

    def __str__(self):
        return f"{self.matricule} - {self.full_name}"
