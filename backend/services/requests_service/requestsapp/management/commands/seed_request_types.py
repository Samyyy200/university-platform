import json
from pathlib import Path

from django.core.management.base import BaseCommand

from requestsapp.models import RequestType

DATA = Path(__file__).resolve().parents[2] / "data" / "request_types.json"


class Command(BaseCommand):
    help = "Load the catalog of request types (idempotent)."

    def handle(self, *args, **options):
        items = json.loads(DATA.read_text(encoding="utf-8"))
        for item in items:
            RequestType.objects.update_or_create(code=item["code"], defaults=item)
        self.stdout.write(self.style.SUCCESS(f"Loaded {len(items)} request types."))
