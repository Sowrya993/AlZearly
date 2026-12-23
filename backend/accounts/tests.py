from django.core.cache import cache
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

    def test_password_change_requires_a_session_and_updates_only_its_account(self):
        cache.clear()
        registered = self.register()
        other = User.objects.create_user(username="someone_else", password="untouched123")
        endpoint = "/api/auth/change-password/"
        payload = {"username": other.username, "password": "freshPass012", "confirm_password": "freshPass012"}
        self.assertEqual(self.client.post(endpoint, payload, format="json").status_code, 401)
        self.client.credentials(HTTP_AUTHORIZATION="Token " + registered.data["token"])
        self.assertEqual(self.client.post(endpoint, {**payload, "confirm_password": "other012"}, format="json").status_code, 400)
        self.assertEqual(self.client.post(endpoint, payload, format="json").status_code, 204)
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)
        other.refresh_from_db()
        self.assertTrue(other.check_password("untouched123"))
        self.client.credentials()
        login = {"username": "ravi_k", "password": payload["password"]}
        self.assertEqual(self.client.post("/api/auth/login/", login, format="json").status_code, 200)

    def test_password_reset_rejects_missing_and_blank_current_passwords(self):
        cache.clear()
        self.register()
        endpoint = "/api/auth/password-reset/"
        payload = {"username": "ravi_k", "password": "freshPass012", "confirm_password": "freshPass012"}
        for attempted_update in (payload, {**payload, "current_password": ""}):
            result = self.client.post(endpoint, attempted_update, format="json")
            self.assertEqual(result.status_code, 400)
            self.assertIn("current_password", result.data)
        self.assertTrue(User.objects.get(username="ravi_k").check_password("memory123"))

    def test_signed_out_password_update_verifies_current_password(self):
        cache.clear()
        registered = self.register()
        endpoint = "/api/auth/password-reset/"
        payload = {"username": "ravi_k", "password": "freshPass012", "confirm_password": "freshPass012"}
        incorrect = self.client.post(endpoint, {**payload, "current_password": "wrong012"}, format="json")
        self.assertEqual(incorrect.status_code, 400)
        self.assertEqual(incorrect.data["detail"], "reset_credentials_invalid")
        self.assertTrue(User.objects.get(username="ravi_k").check_password("memory123"))

        updated = self.client.post(endpoint, {**payload, "current_password": "memory123"}, format="json")
        self.assertEqual(updated.status_code, 204)
        self.client.credentials(HTTP_AUTHORIZATION="Token " + registered.data["token"])
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)
        self.client.credentials()
        login = "/api/auth/login/"
        self.assertEqual(self.client.post(login, {"username": "ravi_k", "password": "memory123"}, format="json").status_code, 400)
        self.assertEqual(self.client.post(login, {"username": "ravi_k", "password": payload["password"]}, format="json").status_code, 200)

    def test_email_and_code_recovery_endpoints_are_removed(self):
        for path in ("recovery-email", "recovery-code"):
            self.assertEqual(self.client.post(f"/api/auth/{path}/", {}, format="json").status_code, 404)
