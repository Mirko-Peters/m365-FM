"""Titelbild mit Zertifikat (site_certimg.py): gueltiges SVG, Kursname drin, auf Kurs- und Lernpfadseiten eingebaut."""
import sys, unittest
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import site_certimg as CI
import site_courses as C


class CertImg(unittest.TestCase):
    def test_valid_svg_all_courses(self):
        for c in C.courses():
            for lang in ("en", "de"):
                s = CI.svg(C.cert_name(c, lang), lang)
                ET.fromstring(s)   # wohlgeformt
                self.assertIn('viewBox="0 0 1200 420"', s)
                self.assertIn("CERTIFICATE", s)
                self.assertIn(C.cert_name(c, lang).split()[0].upper(), s)

    def test_escaping_and_path(self):
        s = CI.svg("A & B <Test>", "de", "path")
        ET.fromstring(s)
        self.assertIn("LERNPFAD", s)
        self.assertNotIn("<Test>", s)

    def test_wired_into_pages(self):
        self.assertIn("CIMG.figure(cert_name(c, lang), lang)", (ROOT / "site_courses.py").read_text("utf-8"))
        self.assertIn('CIMG.figure(pa["title"][lang], lang, "path")', (ROOT / "site_pillars.py").read_text("utf-8"))
        self.assertIn("og_cover=OG_COVER", (ROOT / "generate_site.py").read_text("utf-8"))


if __name__ == "__main__":
    unittest.main()
