from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from accounts.models import User

DEMO_USERS = [
    # matricule, full_name, email, password, role
    ("202031012345", "Amine Benali", "amine.benali@univ-boumerdes.dz", "student123", "student"),
    ("202031054321", "Sara Haddad", "sara.haddad@univ-boumerdes.dz", "student123", "student"),
    (
        "staff01",
        "Scolarité Informatique",
        "scolarite_informatique.fs@univ-boumerdes.dz",
        "staff12345",
        "staff",
    ),
]


class Command(BaseCommand):
    help = "Create demo accounts (development only; passwords are public)."

    def add_arguments(self, parser):
        parser.add_argument("--force", action="store_true", help="Allow running when DEBUG is off.")

    def handle(self, *args, **opts):
        if not settings.DEBUG and not opts["force"]:
            raise CommandError("Refusing to create demo users with DEBUG off (use --force).")
        for matricule, full_name, email, password, role in DEMO_USERS:
            user, created = User.objects.get_or_create(
                matricule=matricule,
                defaults={
                    "full_name": full_name,
                    "email": email,
                    "role": role,
                    "is_staff": role == "staff",
                },
            )
            if created:
                user.set_password(password)
                user.save()
            self.stdout.write(f"{'created' if created else 'exists '} {matricule} ({role})")
