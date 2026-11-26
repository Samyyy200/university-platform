from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from students.models import Student

DEMO = [
    {
        "matricule": "202031012345",
        "full_name": "Amine Benali",
        "department": "Informatique",
        "program": "info",
        "year": "3ème Année",
        "group": "G2",
        "email": "amine.benali@univ-boumerdes.dz",
    },
    {
        "matricule": "202031054321",
        "full_name": "Sara Haddad",
        "department": "Informatique",
        "program": "info",
        "year": "1ère Année",
        "group": "G1",
        "email": "sara.haddad@univ-boumerdes.dz",
    },
]


class Command(BaseCommand):
    help = "Create demo student profiles (development only)."

    def add_arguments(self, parser):
        parser.add_argument("--force", action="store_true")

    def handle(self, *args, **opts):
        if not settings.DEBUG and not opts["force"]:
            raise CommandError("Refusing to create demo students with DEBUG off (use --force).")
        for item in DEMO:
            _, created = Student.objects.update_or_create(
                matricule=item["matricule"], defaults=item
            )
            self.stdout.write(f"{'created' if created else 'updated'} {item['matricule']}")
