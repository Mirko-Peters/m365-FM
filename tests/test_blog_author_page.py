"""Beitraege ohne Autorenprofil im Export werden nirgends verlinkt (30.12.2026: Linkpruefung stoppte den Bau wegen eines neuen Mitglieds)."""
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import site_blog as BLG  # noqa: E402


def post(handle, slug="a"):
    return {"handle": handle, "slug": slug, "lang": "en"}


class AuthorPageTests(unittest.TestCase):
    def test_post_of_unknown_author_waits(self):
        out = BLG.with_author_page([post("anna"), post("neu"), post("anna", "b")], [{"handle": "anna"}])
        self.assertEqual([(p["handle"], p["slug"]) for p in out], [("anna", "a"), ("anna", "b")])

    def test_legacy_author_stays_without_profile(self):
        self.assertEqual(len(BLG.with_author_page([post("mirko-p")], [{"handle": "anna"}])), 1)

    def test_missing_profiles_change_nothing(self):
        posts = [post("anna"), post("neu")]
        self.assertEqual(BLG.with_author_page(posts, []), posts)
        self.assertEqual(BLG.with_author_page(posts, None), posts)


if __name__ == "__main__":
    unittest.main()
