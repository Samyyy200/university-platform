from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient

from academics.models import Module, Professor, Program, Semester
from fs_common.testing import as_staff, authenticate


class AcademicApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_academic", stdout=open("/dev/null", "w"))

    def setUp(self):
        self.client = APIClient()

    def test_seed_is_idempotent(self):
        before = Module.objects.count()
        call_command("seed_academic", stdout=open("/dev/null", "w"))
        self.assertEqual(Module.objects.count(), before)
        self.assertEqual(Program.objects.count(), 3)
        self.assertEqual(Professor.objects.count(), 3)
        self.assertEqual(before, 164)

    def test_curriculum_tree(self):
        resp = self.client.get("/api/academic/curriculum/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual([p["code"] for p in resp.data], ["info", "st", "mi"])
        info = self.client.get("/api/academic/curriculum/info/").data
        self.assertEqual(len(info["years"]), 5)
        first_year = info["years"][0]
        self.assertEqual(first_year["code"], "1ère Année")
        self.assertEqual(first_year["semesters"][0]["code"], "S1")
        self.assertEqual(len(first_year["semesters"][0]["modules"]), 7)

    def test_semesters_without_modules_exist_for_program_not_provided(self):
        st = self.client.get("/api/academic/curriculum/st/").data
        l1 = st["years"][0]
        self.assertEqual([s["code"] for s in l1["semesters"]], ["S1", "S2", "S3", "S4"])
        self.assertEqual(len(l1["semesters"][2]["modules"]), 0)

    def test_unknown_program_404(self):
        self.assertEqual(self.client.get("/api/academic/curriculum/zzz/").status_code, 404)

    def test_public_read_but_writes_need_staff(self):
        self.assertEqual(self.client.get("/api/academic/professors/").status_code, 200)
        payload = {"name": "New", "email": "new@univ.dz"}
        self.assertEqual(
            self.client.post("/api/academic/professors/", payload, format="json").status_code, 401
        )
        authenticate(self.client)  # a student
        self.assertEqual(
            self.client.post("/api/academic/professors/", payload, format="json").status_code, 403
        )
        as_staff(self.client)
        self.assertEqual(
            self.client.post("/api/academic/professors/", payload, format="json").status_code, 201
        )

    def test_professor_search(self):
        resp = self.client.get("/api/academic/professors/", {"q": "boul"})
        self.assertEqual([p["name"] for p in resp.data["results"]], ["Boulif"])

    def test_global_search(self):
        resp = self.client.get("/api/academic/search/", {"q": "analyse"})
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.data["modules"])
        self.assertTrue(all("analyse" in m["name"].lower() for m in resp.data["modules"]))
        short = self.client.get("/api/academic/search/", {"q": "a"})
        self.assertEqual(short.data, {"modules": [], "professors": []})
        prof = self.client.get("/api/academic/search/", {"q": "yahia"})
        self.assertEqual(len(prof.data["professors"]), 1)

    def test_module_filters(self):
        sem = Semester.objects.get(year__program__code="info", year__code="1ère Année", code="S1")
        resp = self.client.get("/api/academic/modules/", {"semester": sem.id, "category": "math"})
        self.assertEqual(resp.data["count"], 2)
