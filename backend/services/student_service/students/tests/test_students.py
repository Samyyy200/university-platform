from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from fs_common.testing import as_staff, authenticate
from students.models import Student


class StudentApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        Student.objects.create(
            matricule="202031012345", full_name="Amine Benali", program="info", year="3ème Année"
        )
        Student.objects.create(
            matricule="202031054321", full_name="Sara Haddad", program="info", year="1ère Année"
        )

    def test_anonymous_is_rejected(self):
        self.assertEqual(self.client.get("/api/students/me/").status_code, 401)
        self.assertEqual(self.client.get("/api/students/").status_code, 401)

    def test_me_returns_own_profile(self):
        authenticate(self.client)
        resp = self.client.get("/api/students/me/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["full_name"], "Amine Benali")

    def test_me_404_when_no_profile(self):
        authenticate(self.client, matricule="999")
        self.assertEqual(self.client.get("/api/students/me/").status_code, 404)

    def test_lookup_own_record_only(self):
        authenticate(self.client)
        ok = self.client.get("/api/students/lookup/", {"matricule": "202031012345"})
        self.assertEqual(ok.status_code, 200)
        other = self.client.get("/api/students/lookup/", {"matricule": "202031054321"})
        self.assertEqual(other.status_code, 403)
        self.assertEqual(self.client.get("/api/students/lookup/").status_code, 400)

    def test_staff_can_lookup_anyone_and_list(self):
        as_staff(self.client)
        self.assertEqual(
            self.client.get("/api/students/lookup/", {"matricule": "202031054321"}).status_code, 200
        )
        listing = self.client.get("/api/students/", {"q": "sara"})
        self.assertEqual(listing.data["count"], 1)

    def test_student_cannot_list_or_create(self):
        authenticate(self.client)
        self.assertEqual(self.client.get("/api/students/").status_code, 403)
        resp = self.client.post(
            "/api/students/", {"matricule": "1", "full_name": "X"}, format="json"
        )
        self.assertEqual(resp.status_code, 403)

    @override_settings(INTERNAL_API_KEY="secret")
    def test_internal_verify_requires_key(self):
        url = "/api/students/internal/verify/"
        self.assertEqual(self.client.get(url, {"matricule": "202031012345"}).status_code, 403)
        ok = self.client.get(url, {"matricule": "202031012345"}, HTTP_X_INTERNAL_KEY="secret")
        self.assertEqual(ok.status_code, 200)
        self.assertTrue(ok.data["exists"])
        missing = self.client.get(url, {"matricule": "000"}, HTTP_X_INTERNAL_KEY="secret")
        self.assertEqual(missing.status_code, 404)
