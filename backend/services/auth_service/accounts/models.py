from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.contrib.auth.models import PermissionsMixin
from django.db import models
from django.utils import timezone


class UserManager(BaseUserManager):
    use_in_migrations = True

    def _create(self, matricule, password, **extra):
        if not matricule:
            raise ValueError("A matricule (login identifier) is required.")
        user = self.model(matricule=matricule.strip(), **extra)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_user(self, matricule, password=None, **extra):
        extra.setdefault("role", User.Role.STUDENT)
        extra.setdefault("is_staff", False)
        extra.setdefault("is_superuser", False)
        return self._create(matricule, password, **extra)

    def create_superuser(self, matricule, password=None, **extra):
        extra.setdefault("role", User.Role.STAFF)
        extra["is_staff"] = True
        extra["is_superuser"] = True
        return self._create(matricule, password, **extra)


class User(AbstractBaseUser, PermissionsMixin):
    """Login account. Students log in with their matricule; staff with an id."""

    class Role(models.TextChoices):
        STUDENT = "student", "Student"
        STAFF = "staff", "Staff"

    matricule = models.CharField(max_length=20, unique=True)
    full_name = models.CharField(max_length=160)
    email = models.EmailField(blank=True)
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.STUDENT)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False, help_text="Can access the admin site.")
    date_joined = models.DateTimeField(default=timezone.now)

    objects = UserManager()

    USERNAME_FIELD = "matricule"
    REQUIRED_FIELDS = ["full_name"]

    def __str__(self):
        return f"{self.matricule} - {self.full_name}"
