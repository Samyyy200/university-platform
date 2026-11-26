"""Load the real curriculum + professors (idempotent: safe to run many times)."""

import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.db import transaction

from academics.models import AcademicYear, Module, Professor, Program, Semester

DATA = Path(__file__).resolve().parents[2] / "data"


class Command(BaseCommand):
    help = "Load programs, years, semesters, modules and professors from academics/data/*.json"

    @transaction.atomic
    def handle(self, *args, **options):
        curriculum = json.loads((DATA / "curriculum.json").read_text(encoding="utf-8"))
        n_modules = 0
        for p in curriculum:
            program, _ = Program.objects.update_or_create(
                code=p["code"],
                defaults={
                    k: p[k] for k in ("name", "short_name", "description", "department", "order")
                },
            )
            for y in p["years"]:
                year, _ = AcademicYear.objects.update_or_create(
                    program=program,
                    code=y["code"],
                    defaults={k: y[k] for k in ("title", "specialty", "default_semester", "order")},
                )
                for s in y["semesters"]:
                    sem, _ = Semester.objects.update_or_create(
                        year=year, code=s["code"], defaults={"order": s["order"]}
                    )
                    # Re-create modules so the JSON stays the source of truth.
                    sem.modules.all().delete()
                    Module.objects.bulk_create(
                        [
                            Module(semester=sem, name=m["name"], category=m["category"], order=i)
                            for i, m in enumerate(s["modules"])
                        ]
                    )
                    n_modules += len(s["modules"])

        professors = json.loads((DATA / "professors.json").read_text(encoding="utf-8"))
        for prof in professors:
            Professor.objects.update_or_create(email=prof["email"], defaults=prof)

        self.stdout.write(
            self.style.SUCCESS(
                f"Loaded {len(curriculum)} programs, {n_modules} modules, "
                f"{len(professors)} professors."
            )
        )
