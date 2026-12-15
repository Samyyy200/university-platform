from django.test import SimpleTestCase, override_settings
from django.urls import reverse


class PageTests(SimpleTestCase):
    def test_every_page_renders_with_shared_layout(self):
        for name in [
            "map",
            "requests",
            "specialties",
            "info",
            "st",
            "mi",
            "professors",
            "staff",
        ]:
            with self.subTest(page=name):
                resp = self.client.get(reverse(name))
                self.assertEqual(resp.status_code, 200)
                html = resp.content.decode()
                self.assertIn('id="authArea"', html)
                self.assertIn("portal/css/tailwind.css", html)
                self.assertNotIn("cdn.tailwindcss.com", html)
                self.assertNotIn("Alderwick", html)

    def test_home_renders(self):
        resp = self.client.get(reverse("home"))
        self.assertEqual(resp.status_code, 200)
        self.assertIn("student-interface.js", resp.content.decode())

    def test_active_tab_is_highlighted(self):
        html = self.client.get(reverse("professors")).content.decode()
        self.assertEqual(html.count('aria-current="page"'), 1)
        self.assertIn('aria-current="page">Professor Emails', html)
        html = self.client.get(reverse("st")).content.decode()
        self.assertIn('aria-current="page">Specialties', html)

    def test_curriculum_pages_know_their_program(self):
        for code in ("info", "st", "mi"):
            html = self.client.get(reverse(code)).content.decode()
            self.assertIn(f'data-program="{code}"', html)

    def test_config_is_exposed_as_json(self):
        html = self.client.get(reverse("map")).content.decode()
        self.assertIn('id="fs-config"', html)
        self.assertIn('"academic"', html)
        self.assertIn('"/requests/"', html)

    @override_settings(API_ORIGINS={"auth": "", "students": "", "academic": "", "requests": ""})
    def test_same_origin_api_for_gateway(self):
        html = self.client.get(reverse("map")).content.decode()
        self.assertIn('"auth": ""', html)

    def test_healthz(self):
        resp = self.client.get(reverse("healthz"))
        self.assertEqual(resp.json(), {"status": "ok", "service": "frontend"})

    def test_404_uses_template(self):
        resp = self.client.get("/does-not-exist/")
        self.assertEqual(resp.status_code, 404)
        self.assertIn("This page does not exist", resp.content.decode())