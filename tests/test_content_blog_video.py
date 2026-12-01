"""Kopf `video:` in Content-Paketen: Klick-Player nach dem ersten Absatz und VideoObject auf der Blogseite."""
import unittest

import site_content_blog as CB
import site_blog as SB


BODY = "First paragraph about Microsoft Forms.\n\n## Section\n\n" + " ".join(["word"] * 320)


def rec(**meta):
    m = {"title": "What Is Microsoft Forms? A Practical Guide", "summary": "Microsoft Forms explained: surveys, quizzes, settings, sharing and where responses go." , "status": "approved"}
    m.update(meta)
    return {"meta": m, "body": BODY}


class VideoField(unittest.TestCase):
    def test_player_after_first_paragraph(self):
        it, err = CB.check(rec(video="2IgsQFh7hJU", video_title="Microsoft Forms - Simply Explained", video_date="2026-08-06"), "en", "what-is-microsoft-forms", {})
        self.assertEqual(err, [])
        h = it["html"]
        self.assertLess(h.find("</p>"), h.find('class="bl-video"'))
        self.assertIn('data-src="https://www.youtube-nocookie.com/embed/2IgsQFh7hJU?rel=0"', h)
        self.assertIn('data-up="2026-08-06"', h)
        self.assertNotRegex(h, r"<\s*iframe")

    def test_without_video_unchanged(self):
        it, err = CB.check(rec(), "en", "what-is-microsoft-forms", {})
        self.assertEqual(err, [])
        self.assertNotIn("bl-video", it["html"])

    def test_bad_id_is_error(self):
        it, err = CB.check(rec(video="https://youtu.be/x"), "en", "what-is-microsoft-forms", {})
        self.assertIsNone(it)
        self.assertTrue(any("video" in e for e in err))

    def test_video_ld(self):
        it, _ = CB.check(rec(video="2IgsQFh7hJU", video_title="Forms & Quizzes", video_date="2026-08-06"), "en", "what-is-microsoft-forms", {})
        p = {"title": it["title"], "summary": it["summary"], "published": it["published"]}
        ld = SB.video_ld(it["html"], p, "https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-forms/")
        self.assertEqual(len(ld), 1)
        v = ld[0]
        self.assertEqual(v["@type"], "VideoObject")
        self.assertEqual(v["name"], "Forms & Quizzes")
        self.assertEqual(v["uploadDate"], "2026-08-06")
        self.assertEqual(v["embedUrl"], "https://www.youtube.com/embed/2IgsQFh7hJU")
        self.assertEqual(SB.video_ld("<p>no video</p>", p, "u"), [])


if __name__ == "__main__":
    unittest.main()
