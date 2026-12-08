"""tools/courses.py sync: neue Sticky-Man-Videos kommen ins passende Modul, Podcasts nie, 30er-Playlists ohne Kurs werden gemeldet."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import courses as S  # noqa: E402


class Sync(unittest.TestCase):
    def test_sync(self):
        reg = json.loads((ROOT / "data" / "courses.json").read_text("utf-8"))
        vids = json.loads((ROOT / "data" / "course_videos.json").read_text("utf-8"))
        c = reg["courses"][0]
        old = [v for m in c["modules"] for v in m["videos"]]
        m6 = c["modules"][5]
        t6 = vids["videos"][m6["videos"][0]]["t"]
        pl = [{"id": v} for v in old] + [{"id": "NEWNEWNEW01", "t": t6 + " part two", "d": "20:00"}, {"id": "PODPODPOD01", "t": "Podcast", "d": "50:00"}]
        other = [{"id": f"X{i:010d}"} for i in range(30)]
        data = {"sticky": old + ["NEWNEWNEW01", "PODPODPOD01"] + [x["id"] for x in other], "podcast": ["PODPODPOD01"],
                "playlists": {c["playlist"]: {"title": "x", "videos": pl}, "PLother": {"title": "Other course", "videos": other}}}
        rep = S.sync(data, reg, vids)
        self.assertEqual(len(rep["added"]), 1)
        self.assertIn("NEWNEWNEW01", m6["videos"])
        self.assertNotIn("PODPODPOD01", [v for m in c["modules"] for v in m["videos"]])
        self.assertEqual(vids["videos"]["NEWNEWNEW01"]["d"], "20:00")
        self.assertEqual(len(rep["new_playlists"]), 1)
        self.assertEqual([x for x in rep["gone"] if x.startswith(c["id"] + ":")], [])


if __name__ == "__main__":
    unittest.main()
