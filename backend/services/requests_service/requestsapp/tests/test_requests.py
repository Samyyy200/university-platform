import tempfile
from unittest import mock

from django.core import mail
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from fs_common.testing import as_staff, authenticate
from requestsapp.models import StudentRequest
from requestsapp.services import StudentServiceUnavailable

PROFILE = {
    "exists": True,
    "matricule": "202031012345",
    "full_name": "Amine Benali",
    "department": "Informatique",
    "is_active": True,
}
VERIFY = "requestsapp.views.verify_student"


@override_settings(
    MEDIA_ROOT=tempfile.mkdtemp(), EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend"
)
class RequestsApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_request_types", stdout=open("/dev/null", "w"))

    def setUp(self):
        self.client = APIClient()

    def submit(self, code="macaro", **extra):
        return self.client.post(
            "/api/requests/submit/",
            {"request_type": code, "note": "svp", **extra},
            format="multipart",
        )

    def test_catalog_is_public(self):
        resp = self.client.get("/api/requests/types/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(len(resp.data), 5)
        self.assertEqual(resp.data[0]["code"], "macaro")

    def test_submit_requires_a_student_token(self):
        self.assertEqual(self.submit().status_code, 401)
        as_staff(self.client)
        self.assertEqual(self.submit().status_code, 403)

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_submit_uses_identity_from_token_not_body(self, _):
        authenticate(self.client)
        resp = self.submit(matricule="HACKED", full_name="Hacker")
        self.assertEqual(resp.status_code, 201, resp.data)
        obj = StudentRequest.objects.get()
        self.assertEqual(obj.matricule, "202031012345")
        self.assertEqual(obj.full_name, "Amine Benali")
        self.assertEqual(obj.status, "submitted")
        self.assertTrue(resp.data["reference"].startswith("REQ-"))

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_duplicate_open_request_is_rejected(self, _):
        authenticate(self.client)
        self.assertEqual(self.submit().status_code, 201)
        self.assertEqual(self.submit().status_code, 409)
        self.assertEqual(self.submit("chifa").status_code, 201)

    @mock.patch(VERIFY, return_value=None)
    def test_unknown_student_is_refused(self, _):
        authenticate(self.client)
        self.assertEqual(self.submit().status_code, 403)

    @mock.patch(VERIFY, side_effect=StudentServiceUnavailable)
    def test_student_service_down_gives_503(self, _):
        authenticate(self.client)
        self.assertEqual(self.submit().status_code, 503)

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_attachment_validation(self, _):
        authenticate(self.client)
        bad_ext = SimpleUploadedFile("virus.exe", b"x")
        self.assertEqual(self.submit(attachment=bad_ext).status_code, 400)
        with override_settings(MAX_UPLOAD_BYTES=10):
            big = SimpleUploadedFile("doc.pdf", b"x" * 50)
            self.assertEqual(self.submit(attachment=big).status_code, 400)
        ok = SimpleUploadedFile("doc.pdf", b"%PDF-1.4 hello", content_type="application/pdf")
        self.assertEqual(self.submit(attachment=ok).status_code, 201)

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_attachment_download_is_private(self, _):
        authenticate(self.client)
        f = SimpleUploadedFile("doc.pdf", b"%PDF-1.4 hello", content_type="application/pdf")
        rid = self.submit(attachment=f).data["id"]
        url = f"/api/requests/{rid}/attachment/"
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(b"".join(resp.streaming_content), b"%PDF-1.4 hello")
        authenticate(self.client, matricule="OTHER", user_id=5)
        self.assertEqual(self.client.get(url).status_code, 404)
        as_staff(self.client)
        self.assertEqual(self.client.get(url).status_code, 200)
        self.client.credentials()
        self.assertEqual(self.client.get(url).status_code, 401)

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_mine_lists_only_own_requests(self, _):
        authenticate(self.client)
        self.submit()
        authenticate(self.client, matricule="OTHER", user_id=5)
        self.assertEqual(self.client.get("/api/requests/mine/").data["count"], 0)
        authenticate(self.client)
        mine = self.client.get("/api/requests/mine/")
        self.assertEqual(mine.data["count"], 1)
        self.assertEqual(mine.data["results"][0]["request_type"]["code"], "macaro")

    @mock.patch(VERIFY, return_value=PROFILE)
    def test_staff_manage_flow_sends_email(self, _):
        authenticate(self.client)
        rid = self.submit().data["id"]
        # students cannot use the staff endpoints
        self.assertEqual(self.client.get("/api/requests/manage/").status_code, 403)
        as_staff(self.client)
        listing = self.client.get("/api/requests/manage/", {"status": "submitted"})
        self.assertEqual(listing.data["count"], 1)
        resp = self.client.patch(
            f"/api/requests/manage/{rid}/",
            {"status": "ready", "staff_comment": "Venez au bureau 12", "matricule": "HACK"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200, resp.data)
        obj = StudentRequest.objects.get(pk=rid)
        self.assertEqual(obj.status, "ready")
        self.assertEqual(obj.matricule, "202031012345")  # read-only for staff too
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, ["amine@example.dz"])
        self.assertIn("bureau 12", mail.outbox[0].body)
        bad = self.client.patch(f"/api/requests/manage/{rid}/", {"status": "bogus"}, format="json")
        self.assertEqual(bad.status_code, 400)

    def test_health(self):
        self.assertEqual(self.client.get("/api/requests/health/").status_code, 200)
