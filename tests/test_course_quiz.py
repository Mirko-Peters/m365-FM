"""tools/course_quiz.py ohne Netz: Batches gemockt, Lauf schreibt oeffentliche Datei ohne Loesungen und verschluesselte Schluessel; IDs bleiben stabil."""
import contextlib
import io
import json
import os
import re
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT)); sys.path.insert(0, str(ROOT / "tools"))
import course_quiz as Q  # noqa: E402
import pillar_quiz as PQ  # noqa: E402
import site_courses as C  # noqa: E402

TOPICS = ["licensing", "grounding", "permissions", "prompting", "agents"]
DE = ["Lizenzierung prüfen", "Grundlagen klären", "Berechtigungen ändern", "Prompts schreiben", "Agenten bauen"]


def gen_answer(n):
    return [{"q": f"Which statement about concept number {i} is correct here?", "opts": [f"RIGHT choice {i}", f"wrong one {i}", f"wrong two {i}", f"wrong three {i}"],
             "a": 0, "why": f"Because the source says so for item {i}.", "ref": f"Part {i}", "topic": TOPICS[i % 5] + str(i)} for i in range(n)]


class FakeBatch:
    def __init__(self): self.reqs = {}

    def submit(self, reqs):
        bid = f"b{len(self.reqs)}"; self.reqs[bid] = reqs; return bid

    def results(self, bid):
        out = []
        for r in self.reqs[bid]:
            cid, user = r["custom_id"], r["params"]["messages"][0]["content"]
            if cid.startswith("gen__"):
                n = int(re.search(r"Write exactly (\d+) questions", user).group(1)); txt = json.dumps(gen_answer(n))
            elif cid.startswith("ver__"):
                qs = json.loads(user.split("Questions:\n", 1)[1])
                txt = json.dumps({"answers": [{"n": q["n"], "a": next(i for i, o in enumerate(q["opts"]) if o.startswith("RIGHT"))} for q in qs]})
            else:
                qs = json.loads(user)
                txt = json.dumps([{"n": q["n"], "q": f"Frage {q['n']}: welche Aussage stimmt für dieses Konzept?",
                                   "opts": [("Richtig " if o.startswith("RIGHT") else "Falsch ") + DE[k] + f" {q['n']}" for k, o in enumerate(q["opts"])],
                                   "why": "Weil die Quelle es so beschreibt."} for q in qs], ensure_ascii=False)
            out.append({"custom_id": cid, "result": {"type": "succeeded", "message": {"content": [{"type": "text", "text": txt}], "stop_reason": "end_turn",
                                                                                         "usage": {"input_tokens": 100, "output_tokens": 50}}}})
        return out


class Run(unittest.TestCase):
    def test_run_and_stable_ids(self):
        d = Path(tempfile.mkdtemp()); fb = FakeBatch()
        c = C.registry()["courses"][0]
        env = {"CRON_KEY": "test-key-123", "ANTHROPIC_API_KEY": "x", "GITHUB_REF_NAME": "branch", "COURSE_QUIZ_RUN_EUR": "100"}
        with mock.patch.dict(os.environ, env), mock.patch.object(Q, "PUBLIC", d / "p.json"), mock.patch.object(Q, "KEYS", d / "k.enc"), \
                mock.patch.object(Q, "OPEN", d / "o.json"), mock.patch.object(Q, "RUN_EUR", 100.0), mock.patch.object(C, "courses", lambda: C.registry()["courses"]), \
                mock.patch.object(PQ, "submit", fb.submit), mock.patch.object(PQ, "wait", lambda b: b), mock.patch.object(PQ, "results", fb.results), \
                contextlib.redirect_stdout(io.StringIO()):
            Q.run("run", [c])
            pub = json.loads((d / "p.json").read_text("utf-8"))
            doc = Q.load_keys(Q.fernet())
            self.assertFalse((d / "o.json").exists())
            groups = pub["courses"][c["id"]]["groups"]
            want = {}
            for _, gid, txt, _, keep in Q.sources(c):   # Videos + Lernartikel der Einheit; Quellen ohne Text (neue Videos ohne Transkript) laesst der Lauf aus
                if txt: want[gid] = want.get(gid, 0) + keep
            for i, m in enumerate(c["modules"]):
                g = groups[f"{c['id']}-m{i + 1}"]
                self.assertEqual(len(g["en"]), want[f"{c['id']}-m{i + 1}"])
                self.assertEqual([x["id"] for x in g["en"]], [x["id"] for x in g["de"]])
                self.assertEqual(len({x["id"] for x in g["en"]}), len(g["en"]))
            self.assertNotIn('"a"', json.dumps(pub)); self.assertNotIn("why", json.dumps(pub))
            positions = {it["a"] for src in doc["bank"].values() for it in src}
            self.assertGreater(len(positions), 1)   # richtige Option nicht immer an derselben Stelle
            for src, items in doc["bank"].items():
                for it in items:
                    self.assertTrue(it["en"]["opts"][it["a"]].startswith("RIGHT")); self.assertTrue(it["de"]["opts"][it["a"]].startswith("Richtig"))
            bodies = Q.push_bodies(doc, [c])
            self.assertEqual(bodies[0]["path"], c["id"])
            self.assertTrue(all(k["qid"].startswith(k["pillar"] + "-") for k in bodies[0]["keys"]))
            # zweiter Lauf: nichts zu tun, IDs unveraendert; Video in anderes Modul -> neue ID in neuer Gruppe
            Q.run("run", [c])
            self.assertEqual(json.loads((d / "p.json").read_text("utf-8")), pub)
            ids0 = dict(doc["ids"][c["id"]])
            c2 = json.loads(json.dumps(c)); v = c2["modules"][0]["videos"].pop(0); c2["modules"][1]["videos"].append(v)
            Q.assign_ids(doc, [c2])
            new = {k: q for k, q in doc["ids"][c["id"]].items() if k.startswith(v + "#")}
            self.assertTrue(all(q.startswith(f"{c['id']}-m2-") for q in new.values()))
            self.assertTrue(all(ids0[k] == q for k, q in doc["ids"][c["id"]].items() if not k.startswith(v + "#")))


SECRET = "GEHEIMTEXT"   # steht in jeder Frage und Loesung der Testdaten und darf nie in der Ausgabe auftauchen


def mk_item(src, n, tag):
    return {"n": n, "a": n % 4, "ref": f"{SECRET} ref {tag}", "topic": f"{SECRET} topic {tag}",
            "en": {"q": f"{SECRET} q {src} {n} {tag}", "opts": [f"{SECRET} o{k} {tag}" for k in range(4)], "why": f"{SECRET} why {tag}"},
            "de": {"q": f"{SECRET} F {src} {n} {tag}", "opts": [f"{SECRET} A{k} {tag}" for k in range(4)], "why": f"{SECRET} weil {tag}"}}


def mk_course(cid, videos_per_module):
    return {"id": cid, "name": {"en": cid}, "guides": [], "modules": [{"videos": list(v)} for v in videos_per_module]}


def mk_doc(courses, srcs, tag="x", version="2026-12-01"):
    """Schluesseldokument wie run(): Bank fuer srcs (2 Fragen je Quelle), IDs nur fuer Kurse, deren Quellen alle in srcs stehen."""
    doc = {"bank": {s: [mk_item(s, 1, tag), mk_item(s, 2, tag)] for s in srcs}, "ids": {}, "version": version}
    Q.assign_ids(doc, courses)
    return doc


class MergeKeys(unittest.TestCase):
    KEY = "test-merge-key-456"
    # Basis: Kurs k1 (v1, v2). Zweig: k1 bekommt v3 dazu. main: neuer Kurs k2 (v4, v5).
    K1_OLD = mk_course("k1", [["v1"], ["v2"]])
    K1_NEW = mk_course("k1", [["v1"], ["v2", "v3"]])
    K2 = mk_course("k2", [["v4", "v5"]])

    def setUp(self):
        self.d = Path(tempfile.mkdtemp())
        self.patches = [mock.patch.dict(os.environ, {"CRON_KEY": self.KEY}), mock.patch.object(Q, "PUBLIC", self.d / "p.json"),
                        mock.patch.object(Q, "KEYS", self.d / "k.enc")]
        for x in self.patches: x.start()
        self.f = Q.fernet()
        base = mk_doc([self.K1_OLD], ["v1", "v2"])
        self.ours = json.loads(json.dumps(base)); self.ours["bank"]["v3"] = [mk_item("v3", 1, "x"), mk_item("v3", 2, "x")]
        Q.assign_ids(self.ours, [self.K1_NEW]); self.ours["version"] = "2026-12-08"
        self.theirs = json.loads(json.dumps(base))
        for v in ("v4", "v5"): self.theirs["bank"][v] = [mk_item(v, 1, "x"), mk_item(v, 2, "x")]
        Q.assign_ids(self.theirs, [self.K1_OLD, self.K2]); self.theirs["version"] = "2026-12-07"
        self.courses = [self.K1_NEW, self.K2]
        full, _ = Q.merge_docs(self.ours, self.theirs)
        self.public = Q.public_doc(full, self.courses, "2026-12-08")   # wie der automatisch zusammengefuehrte Stand von course_quiz.json

    def tearDown(self):
        for x in self.patches: x.stop()

    def enc(self, doc):
        return self.f.encrypt(json.dumps(doc, ensure_ascii=False, sort_keys=True).encode("utf-8")) + b"\n"

    def write(self, ours=None, public=None):
        (self.d / "k.enc").write_bytes(self.enc(ours or self.ours))
        (self.d / "p.json").write_text(json.dumps(public or self.public, ensure_ascii=False, indent=1) + "\n", "utf-8")

    def merge(self, other):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            try: res = Q.merge_keys("origin/main", self.courses, other=other)
            except SystemExit as e: res = e
        return res, out.getvalue()

    def test_union_written_and_format(self):
        self.write()
        res, log = self.merge(self.enc(self.theirs))
        self.assertIs(res, True)
        raw = (self.d / "k.enc").read_bytes()
        self.assertTrue(raw.endswith(b"\n")); self.assertFalse(raw.endswith(b"\n\n")); self.assertEqual(raw.count(b"\n"), 1)
        doc = Q.load_keys(self.f)
        self.assertEqual(set(doc["bank"]), {"v1", "v2", "v3", "v4", "v5"})
        self.assertEqual(doc["ids"]["k1"], self.ours["ids"]["k1"]); self.assertEqual(doc["ids"]["k2"], self.theirs["ids"]["k2"])
        self.assertEqual(doc["version"], "2026-12-08")
        self.assertEqual(Q.public_doc(doc, self.courses, "2026-12-08"), self.public)
        self.assertEqual({b["path"]: len(b["keys"]) for b in Q.push_bodies(doc, self.courses)}, {"k1": 6, "k2": 4})
        self.assertNotIn(SECRET, log); self.assertNotIn(SECRET, raw.decode("ascii"))
        self.assertIn("k2: 4 Fragen, 4 Schluessel", log)
        # zweiter Lauf: nichts zu ergaenzen, Datei unveraendert (Fernet-Token wuerde sich sonst aendern)
        res2, log2 = self.merge(self.enc(self.theirs))
        self.assertIs(res2, False); self.assertEqual((self.d / "k.enc").read_bytes(), raw); self.assertIn("Nichts zu ergaenzen", log2)

    def test_reads_tokens_without_and_with_newline(self):
        (self.d / "k.enc").write_bytes(self.enc(self.ours).strip())   # ohne Zeilenende
        (self.d / "p.json").write_text(json.dumps(self.public), "utf-8")
        res, _ = self.merge(self.enc(self.theirs) + b"\n")          # mit doppeltem Zeilenende
        self.assertIs(res, True)
        self.assertTrue((self.d / "k.enc").read_bytes().endswith(b"=\n"))

    def test_conflict_same_question_different_content(self):
        bad = json.loads(json.dumps(self.theirs)); bad["bank"]["v1"][0]["a"] = (bad["bank"]["v1"][0]["a"] + 1) % 4
        self.write(); before = (self.d / "k.enc").read_bytes()
        res, log = self.merge(self.enc(bad))
        self.assertIsInstance(res, SystemExit); self.assertNotIn(res, (True, False))
        self.assertIn("Quelle v1 Frage 1: unterschiedlicher Inhalt", log); self.assertIn("nichts geschrieben", str(res))
        self.assertEqual((self.d / "k.enc").read_bytes(), before); self.assertNotIn(SECRET, log + str(res))

    def test_conflict_same_qid_two_questions(self):
        bad = json.loads(json.dumps(self.theirs))
        bad["bank"]["v9"] = [mk_item("v9", 1, "y")]; bad["ids"]["k1"]["v9#1"] = self.ours["ids"]["k1"]["v3#1"]   # gleiche qid, andere Frage
        self.write(); before = (self.d / "k.enc").read_bytes()
        res, log = self.merge(self.enc(bad))
        self.assertIsInstance(res, SystemExit); self.assertIn("gleiche qid " + self.ours["ids"]["k1"]["v3#1"], log)
        self.assertEqual((self.d / "k.enc").read_bytes(), before); self.assertNotIn(SECRET, log)
        bad2 = json.loads(json.dumps(self.theirs)); bad2["ids"]["k1"]["v1#1"] = "k1-m1-99"   # gleicher Schluessel, andere qid
        _, log2 = self.merge(self.enc(bad2)); self.assertIn("v1#1 hat verschiedene qids", log2)

    def test_missing_keys_abort(self):
        self.write()
        res, log = self.merge(self.enc(self.ours))   # main-Seite fehlt: Fragen von k2 ohne Schluessel
        self.assertIsInstance(res, SystemExit); self.assertNotIsInstance(res, bool)
        self.assertIn("k2: 4 Fragen ohne Schluessel", log); self.assertNotIn(SECRET, log)

    def test_extra_keys_and_text_mismatch_abort(self):
        pub = json.loads(json.dumps(self.public)); g = pub["courses"]["k2"]["groups"]["k2-m1"]
        dropped = g["en"].pop(); g["de"].pop()
        self.write(public=pub); before = (self.d / "k.enc").read_bytes()
        res, log = self.merge(self.enc(self.theirs))
        self.assertIsInstance(res, SystemExit); self.assertIn(f"k2: 1 Schluessel ohne Frage in data/course_quiz.json (z. B. {dropped['id']})", log)
        self.assertEqual((self.d / "k.enc").read_bytes(), before)
        pub2 = json.loads(json.dumps(self.public)); pub2["courses"]["k1"]["groups"]["k1-m1"]["de"][0]["opts"].reverse()
        self.write(public=pub2)
        _, log2 = self.merge(self.enc(self.theirs)); self.assertIn("k1: 1 Fragen weichen vom Schluessel ab", log2); self.assertNotIn(SECRET, log2)

    def test_dormant_ids_are_kept_not_errors(self):
        k1 = mk_course("k1", [["v1"], ["v3"]])   # v2 faellt raus: ruhende IDs, kein Fehler
        self.courses = [k1, self.K2]
        full, _ = Q.merge_docs(self.ours, self.theirs)
        self.write(public=Q.public_doc(full, self.courses, "2026-12-08"))
        res, log = self.merge(self.enc(self.theirs))
        self.assertIs(res, True); self.assertIn("k1: 4 Fragen, 4 Schluessel, 2 ruhende IDs", log)
        self.assertIn("v2#1", Q.load_keys(self.f)["ids"]["k1"])

    def test_wrong_key_and_cli(self):
        self.write()
        other = Q.fernet().encrypt(b"{}")
        with mock.patch.dict(os.environ, {"CRON_KEY": "anderer"}):
            res, log = self.merge(other)
        self.assertIn("nicht entschluesseln", str(res))
        # CLI: --ref wird an git show weitergegeben
        seen = []
        with mock.patch.object(Q, "git_show", lambda ref: seen.append(ref) or self.enc(self.theirs)), mock.patch.object(C, "courses", lambda: self.courses), \
                contextlib.redirect_stdout(io.StringIO()) as out:
            Q.main(["merge-keys", "--ref", "abc123"])
        self.assertEqual(seen, ["abc123"]); self.assertNotIn(SECRET, out.getvalue())


if __name__ == "__main__":
    unittest.main()
