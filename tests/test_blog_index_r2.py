"""tools/blog_index_r2.py: taeglicher Blog-Index in R2 (blog-index/index.json) - Upload nur bei Aenderung, nie mit weniger Paketen, nie ohne Entitaeten-Export."""
import contextlib, io, json, sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tests")); sys.path.insert(0, str(ROOT / "tools"))
from test_r2_pages_upload import FakeS3   # noqa: E402
import blog_index_r2 as BI   # noqa: E402


def item(slug, h="h1", lang="en"):
    return {"slug": slug, "lang": lang, "title": "Ein Titel " + slug, "hash": h, "html": "<p>x</p>"}


class Upload(unittest.TestCase):
    def setUp(self): self.s3 = FakeS3()

    def put(self, items, **kw): return BI.publish(self.s3, "b", items, now=lambda: 1700000000, **kw)

    def test_first_upload_writes_index_with_built(self):
        st, _ = self.put([item("a"), item("b")])
        self.assertEqual(st, "hochgeladen")
        o = self.s3.obj[BI.KEY]
        self.assertEqual(o["ct"], "application/json; charset=utf-8"); self.assertEqual(self.s3.cc[BI.KEY], "no-cache")
        d = json.loads(o["body"]); self.assertEqual((d["version"], d["built"], [i["slug"] for i in d["items"]]), (1, 1700000000, ["a", "b"]))

    def test_unchanged_is_not_uploaded_again(self):
        self.put([item("a")]); self.s3.log.clear()
        st, _ = self.put([item("a")])
        self.assertEqual(st, "unveraendert"); self.assertEqual(self.s3.log, [])

    def test_new_or_changed_package_is_uploaded(self):
        self.put([item("a")])
        self.assertEqual(self.put([item("a"), item("b")])[0], "hochgeladen")
        self.assertEqual(self.put([item("a", h="h2"), item("b")])[0], "hochgeladen")
        self.assertEqual(len(json.loads(self.s3.obj[BI.KEY]["body"])["items"]), 2)

    def test_fewer_packages_are_refused_unless_forced(self):
        self.put([item("a"), item("b")]); before = self.s3.obj[BI.KEY]["body"]
        st, msg = self.put([item("a")])
        self.assertEqual(st, "abgelehnt"); self.assertIn("nichts hochgeladen", msg); self.assertEqual(self.s3.obj[BI.KEY]["body"], before)
        self.assertEqual(self.put([item("a")], force=True)[0], "hochgeladen")

    def test_dry_uploads_nothing(self):
        st, _ = self.put([item("a")], dry=True)
        self.assertEqual(st, "trocken"); self.assertNotIn(BI.KEY, self.s3.obj)

    def test_other_read_errors_abort(self):
        class Broken(FakeS3):
            def get_object(self, Bucket, Key): raise RuntimeError("AccessDenied")
        with self.assertRaises(RuntimeError): BI.publish(Broken(), "b", [item("a")])


class Main(unittest.TestCase):
    def test_no_entity_export_means_no_index(self):
        import site_learn as L
        old, out = L.ENTITY_EXPORT_OK, io.StringIO()
        L.ENTITY_EXPORT_OK = False
        try:
            with contextlib.redirect_stdout(out): rc = BI.main(["--dry"])
        finally: L.ENTITY_EXPORT_OK = old
        self.assertEqual(rc, 1); self.assertIn("nicht erreichbar", out.getvalue())

    def test_dry_run_builds_index_from_collect(self):
        import site_content_blog as CB
        old, out = CB.collect, io.StringIO()
        CB.collect = lambda ents: ([item("a")], {"approved": 1, "review": 0, "errors": []})   # schnell und unabhaengig vom Inhalt der Pakete
        try:
            with contextlib.redirect_stdout(out): rc = BI.main(["--dry"], ents={})
        finally: CB.collect = old
        self.assertEqual(rc, 0); self.assertIn("1 freigegeben", out.getvalue()); self.assertIn("trocken - 1 Pakete", out.getvalue())


class SiteIndex(unittest.TestCase):
    def test_site_index_carries_built(self):
        import site_content_blog as CB
        old, files = CB.collect, {}
        CB.collect = lambda ents: ([item("a")], {"approved": 1, "review": 0, "errors": []})
        try: CB.publish(lambda p, c: files.__setitem__(p, c), {})
        finally: CB.collect = old
        d = json.loads(files["blog-content/index.json"])
        self.assertIsInstance(d["built"], int); self.assertGreater(d["built"], 1700000000); self.assertEqual((d["version"], len(d["items"])), (1, 1))


if __name__ == "__main__":
    unittest.main()
