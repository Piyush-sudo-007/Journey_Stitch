import unittest

from backend.main import app


class MainAppTests(unittest.TestCase):
    def test_app_is_available(self):
        self.assertEqual(app.title, "AmEx-Stitch API")


if __name__ == "__main__":
    unittest.main()
