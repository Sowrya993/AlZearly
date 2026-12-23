from urllib.parse import parse_qs, urlsplit

from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from rest_framework.test import APITestCase

from history.models import History

from .models import User


class AuthTests(APITestCase):
    def register(self, **overrides):
        data = {
            "first_name": "Ravi Kumar",
            "username": "ravi_k",
            "password": "memory123",
            "confirm_password": "memory123",
            "language": "te",
        }
        data.update(overrides)
        return self.client.post("/api/auth/register/", data, format="json")

    def test_register_hashes_password_and_returns_token(self):
        res = self.register()
        self.assertEqual(res.status_code, 201)
        self.assertIn("token", res.data)
        user = User.objects.get(username="ravi_k")
        self.assertNotEqual(user.password, "memory123")
        self.assertTrue(user.password.startswith("pbkdf2_sha256$"))
        self.assertEqual(user.language, "te")

    def test_register_rules(self):
        self.assertEqual(self.register(username="ab").data["username"], ["username_format"])
        self.assertEqual(self.register(password="abcdefgh", confirm_password="abcdefgh").data["password"], ["password_weak"])
        self.assertEqual(self.register(confirm_password="memory124").data["confirm_password"], ["password_mismatch"])
        self.register()
        self.assertEqual(self.register(username="RAVI_K").data["username"], ["username_taken"])

    def test_login_saves_history_and_logout_deletes_token(self):
        self.register()
        bad = self.client.post("/api/auth/login/", {"username": "ravi_k", "password": "wrong123"}, format="json")
        self.assertEqual(bad.status_code, 400)
        self.assertEqual(bad.data["detail"], "invalid_credentials")

        res = self.client.post("/api/auth/login/", {"username": "ravi_k", "password": "memory123"}, format="json")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(History.objects.filter(activity="LOGIN").count(), 2)  # register + login

        self.client.credentials(HTTP_AUTHORIZATION="Token " + res.data["token"])
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 200)
        self.assertEqual(self.client.post("/api/auth/logout/").status_code, 204)
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)

    def test_pages_need_login(self):
        self.assertEqual(self.client.get("/api/tests/").status_code, 401)

    @override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
    def test_reset_uses_saved_email_expires_and_revokes_existing_session(self):
        cache.clear()
        registered = self.register(email="recovery@example.com")
        endpoint = "/api/auth/password-reset/"
        request = {"username": "ravi_k", "email": "recovery@example.com"}
        wrong = self.client.post(endpoint, {**request, "email": "unknown@example.com"}, format="json")
        correct = self.client.post(endpoint, request, format="json")
        self.assertEqual((wrong.status_code, wrong.data), (correct.status_code, correct.data))
        self.assertEqual(correct.status_code, 202)
        self.assertEqual(len(mail.outbox), 1)
        self.assertEqual(mail.outbox[0].to, ["recovery@example.com"])
        link = urlsplit(mail.outbox[0].body.splitlines()[-1])
        self.assertEqual(link.path, "/reset-password")
        self.assertFalse(link.query)
        reset = {key: value[0] for key, value in parse_qs(link.fragment).items()}
        reset.update(password="freshPass012", confirm_password="freshPass012")
        with override_settings(PASSWORD_RESET_TIMEOUT=-1):
            self.assertEqual(self.client.post(endpoint + "confirm/", reset, format="json").status_code, 400)
        self.assertEqual(self.client.post(endpoint + "confirm/", reset, format="json").status_code, 200)
        self.assertEqual(self.client.post(endpoint + "confirm/", reset, format="json").status_code, 400)
        self.client.credentials(HTTP_AUTHORIZATION="Token " + registered.data["token"])
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)
        self.client.credentials()
        credentials = {"username": "ravi_k", "password": reset["password"]}
        self.assertEqual(self.client.post("/api/auth/login/", credentials, format="json").status_code, 200)

    def test_existing_account_can_add_recovery_email_with_current_password(self):
        cache.clear()
        registered = self.register()
        self.client.credentials(HTTP_AUTHORIZATION="Token " + registered.data["token"])
        endpoint = "/api/auth/recovery-email/"
        data = {"email": "recovery@example.com", "password": "wrong123"}
        self.assertEqual(self.client.patch(endpoint, data, format="json").status_code, 400)
        response = self.client.patch(endpoint, {**data, "password": "memory123"}, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["has_recovery_email"])
        self.assertEqual(User.objects.get(username="ravi_k").email, data["email"])
