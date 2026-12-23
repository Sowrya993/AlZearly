from rest_framework.test import APITestCase

from accounts.models import User
from history.models import History


class TestsPageTests(APITestCase):
    fixtures = ["tests.json"]

    def setUp(self):
        self.user = User.objects.create_user(username="sita", password="memory123", first_name="Sita")
        self.client.force_authenticate(self.user)

    def test_list_returns_nine_tests_in_order(self):
        res = self.client.get("/api/tests/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(res.data), 9)
        self.assertEqual(res.data[0]["short_name"], "MMSE")
        self.assertIn("name_te", res.data[0])

    def test_click_saves_history_row(self):
        res = self.client.post("/api/tests/6/click/")
        self.assertEqual(res.status_code, 201)
        row = History.objects.get(activity="TEST")
        self.assertEqual(row.user, self.user)
        self.assertEqual(row.test.short_name, "MRI scan")

    def test_click_unknown_test(self):
        self.assertEqual(self.client.post("/api/tests/999/click/").status_code, 404)

    def test_detail_supports_direct_links_without_writing_history(self):
        response = self.client.get("/api/tests/6/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["short_name"], "MRI scan")
        self.assertFalse(History.objects.filter(activity=History.TEST).exists())
        self.assertEqual(self.client.get("/api/tests/999/").status_code, 404)
        self.client.force_authenticate(None)
        self.assertEqual(self.client.get("/api/tests/6/").status_code, 401)
