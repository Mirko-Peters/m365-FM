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


if __name__ == "__main__":
    unittest.main()
