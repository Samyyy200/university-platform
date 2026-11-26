from django.db import models


class Program(models.Model):
    code = models.SlugField(unique=True, help_text="info, st, mi ...")
    name = models.CharField(max_length=180)
    short_name = models.CharField(max_length=60, blank=True)
    description = models.TextField(blank=True)
    department = models.CharField(max_length=120, blank=True)
    order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self):
        return self.name


class AcademicYear(models.Model):
    program = models.ForeignKey(Program, on_delete=models.CASCADE, related_name="years")
    code = models.CharField(max_length=20, help_text="L1/L2/L3/M1/M2 or 1ère Année ...")
    title = models.CharField(max_length=120, blank=True)
    specialty = models.CharField(max_length=160, blank=True)
    default_semester = models.CharField(max_length=8, blank=True)
    order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        ordering = ["program", "order"]
        constraints = [
            models.UniqueConstraint(fields=["program", "code"], name="uniq_year_per_program"),
        ]

    def __str__(self):
        return f"{self.program.code} {self.code}"


class Semester(models.Model):
    year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE, related_name="semesters")
    code = models.CharField(max_length=8, help_text="S1, S2 ... or M1")
    order = models.PositiveSmallIntegerField(default=1)

    class Meta:
        ordering = ["year", "order"]
        constraints = [
            models.UniqueConstraint(fields=["year", "code"], name="uniq_semester_per_year"),
        ]

    def __str__(self):
        return f"{self.year} {self.code}"


class Module(models.Model):
    class Category(models.TextChoices):
        MATH = "math", "Mathematics"
        INFO = "info", "Computer Science"
        PHYS = "phys", "Physics"
        ELEC = "elec", "Electronics"
        COMP = "comp", "Complementary Subjects"

    semester = models.ForeignKey(Semester, on_delete=models.CASCADE, related_name="modules")
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=8, choices=Category.choices, default=Category.COMP)
    credits = models.PositiveSmallIntegerField(null=True, blank=True)
    coefficient = models.DecimalField(max_digits=4, decimal_places=2, null=True, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["semester", "order", "id"]

    def __str__(self):
        return self.name


class Professor(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    department_block = models.CharField(
        max_length=180, default="Department of Computer Science — Block 5"
    )

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name
