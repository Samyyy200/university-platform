from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import AccessToken

from accounts.models import User


class AuthApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            "202031012345", "student123", full_name="Amine Benali", email="a@univ.dz"
        )

    def login(self, password="student123"):
        return self.client.post(
            "/api/auth/login/", {"matricule": "202031012345", "password": password}, format="json"
        )

    def test_login_returns_tokens_user_and_claims(self):
        resp = self.login()
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["user"]["matricule"], "202031012345")
        claims = AccessToken(resp.data["access"])
        self.assertEqual(claims["role"], "student")
        self.assertEqual(claims["matricule"], "202031012345")
        self.assertEqual(claims["full_name"], "Amine Benali")

    def test_wrong_password_is_rejected(self):
        self.assertEqual(self.login("nope").status_code, 401)

    def test_inactive_user_cannot_login(self):
        self.user.is_active = False
        self.user.save()
        self.assertEqual(self.login().status_code, 401)

    def test_refresh_keeps_claims(self):
        refresh = self.login().data["refresh"]
        resp = self.client.post("/api/auth/refresh/", {"refresh": refresh}, format="json")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(AccessToken(resp.data["access"])["role"], "student")

    def test_me_requires_auth(self):
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)

    def test_me_returns_profile_and_allows_email_update_only(self):
        access = self.login().data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        self.assertEqual(self.client.get("/api/auth/me/").data["full_name"], "Amine Benali")
        resp = self.client.patch(
            "/api/auth/me/", {"email": "new@univ.dz", "role": "staff"}, format="json"
        )
        self.assertEqual(resp.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.email, "new@univ.dz")
        self.assertEqual(self.user.role, "student")  # role is read-only

    def test_change_password(self):
        access = self.login().data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        bad = self.client.post(
            "/api/auth/change-password/",
            {"old_password": "wrong", "new_password": "Str0ng-pass!"},
            format="json",
        )
        self.assertEqual(bad.status_code, 400)
        weak = self.client.post(
            "/api/auth/change-password/",
            {"old_password": "student123", "new_password": "123"},
            format="json",
        )
        self.assertEqual(weak.status_code, 400)
        ok = self.client.post(
            "/api/auth/change-password/",
            {"old_password": "student123", "new_password": "Str0ng-pass!"},
            format="json",
        )
        self.assertEqual(ok.status_code, 204)
        self.assertEqual(self.login("Str0ng-pass!").status_code, 200)

    def test_health(self):
        resp = self.client.get("/api/auth/health/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["service"], "auth")


class SeedTests(TestCase):
    def test_seed_demo_users_is_idempotent(self):
        call_command("seed_demo_users", "--force", stdout=open("/dev/null", "w"))
        call_command("seed_demo_users", "--force", stdout=open("/dev/null", "w"))
        self.assertEqual(User.objects.count(), 3)
        staff = User.objects.get(matricule="staff01")
        self.assertEqual(staff.role, "staff")
        self.assertTrue(staff.check_password("staff12345"))

    def test_superuser_is_staff_role(self):
        admin = User.objects.create_superuser("root", "pw-123456", full_name="Root")
        self.assertEqual(admin.role, "staff")
        self.assertTrue(admin.is_staff)
