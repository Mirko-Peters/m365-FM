"""tools/git_sync_check.py: kein halbes Ergebnis von `git pull --rebase --autostash` nach main (Bau 773, Commit 4749aa83).

Nachbau in einem temporaeren git-Repo mit den echten Schritten aus .github/workflows/site.yml: Event-Stand auschecken, waehrenddessen
aendert ein anderer Bau data/members_export.json auf main, die Arbeitskopie ist schmutzig (members_export.json, speaker_*.json).
"Feste Aehnliche Folgen sichern" macht pull --rebase --autostash -X theirs: das Zurueckspielen des Autostash kollidiert, pull endet
trotzdem mit 0. Ohne Pruefung committet "Money-Keywords und Profil-Export sichern" danach die Marker-Datei samt den gestagten
Fremddateien und pusht sie; mit Pruefung bricht der Schritt ab und main bleibt heil.

Dazu (8.12.2026): ms-updates.yml, migration-check.yml, translate-blog.yml und import-entities.yml scheiterten mit
"! [rejected] main -> main (fetch first)" (Laeufe 47955873122, 47619990410, 47768156186, 47474499463): Ein einziger
`(git pull --rebase -q -X theirs || git rebase --abort) && git push -q` ohne Ziel holte alle ~600 Zweige der flachen Kopie
(2-10 Minuten), waehrenddessen pushte ein anderer Bot auf main, der eine push-Versuch wurde abgewiesen. Jetzt: jede pull-push-Stelle
holt nur ihren Zweig, prueft mit git_sync_check und wiederholt (Nachbau des Rennens unten).
"""
import os
import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WF = ROOT / ".github" / "workflows"
GUARD = " && python3 tools/git_sync_check.py"
PULL = "git pull --rebase --autostash"


def _steps():
    import yaml
    wf = yaml.safe_load((WF / "site.yml").read_text("utf-8"))
    steps = [s for job in wf["jobs"].values() for s in job.get("steps", [])]
    side = next(s["run"] for s in steps if s.get("name", "").startswith("Feste Aehnliche Folgen sichern"))
    money = next(s["run"] for s in steps if s.get("name", "").startswith("Money-Keywords und Profil-Export sichern"))
    return side, money


class Repo:
    """Bare-Remote + Arbeitskopie wie im Bau: Event-Stand ausgecheckt, main ist inzwischen weiter."""

    def __init__(self, conflict=True):
        self.tmp = Path(tempfile.mkdtemp(prefix="gitsync-"))
        bin_ = self.tmp / "bin"; bin_.mkdir()
        (bin_ / "sleep").write_text("#!/bin/sh\nexit 0\n"); (bin_ / "sleep").chmod(0o755)  # Wiederholungen ohne Wartezeit
        (self.tmp / "gitconfig").write_text("")
        self.env = {**os.environ, "HOME": str(self.tmp), "GIT_CONFIG_GLOBAL": str(self.tmp / "gitconfig"), "GIT_CONFIG_NOSYSTEM": "1",
                    "PATH": f"{bin_}{os.pathsep}{os.environ.get('PATH', '')}", "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
                    "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"}
        self.env.pop("GIT_DIR", None); self.env.pop("GIT_WORK_TREE", None); self.env.pop("GIT_INDEX_FILE", None)
        self.origin = self.tmp / "origin.git"; self.wc = self.tmp / "wc"
        self.git("init", "-q", "--bare", "-b", "main", str(self.origin), cwd=self.tmp)
        self.git("init", "-q", "-b", "main", str(self.wc), cwd=self.tmp)
        self.write({"data/members_export.json": '{"people": [], "v": "0e55"}', "data/speaker_entities.json": '[1, 2, 3]',
                    "data/speakers.json": '{"id": "karthikeyan-vk"}', "data/sidebar_related.json": "{}",
                    "data/money_keywords.json": "{}"})
        (self.wc / "tools").mkdir()
        shutil.copy(ROOT / "tools" / "git_sync_check.py", self.wc / "tools" / "git_sync_check.py")
        self.git("add", "-A"); self.git("commit", "-q", "-m", "Event-Stand (0e55ba07)")
        self.git("remote", "add", "origin", str(self.origin)); self.git("push", "-q", "origin", "main")
        self.base = self.git("rev-parse", "HEAD")
        # ein anderer Bau schiebt waehrend dieses Baus (914a7b7a); dieser Bau kennt den Commit nicht
        other = self.tmp / "other"
        self.git("worktree", "add", "-q", "--detach", str(other), "HEAD")
        (other / "data" / "members_export.json").write_text('{"people": [], "v": "914a"}')
        self.git("commit", "-q", "-am", "anderer Bau (914a7b7a)", cwd=other)
        self.git("push", "-q", "origin", "HEAD:main", cwd=other)
        self.main_before = self.git("rev-parse", "HEAD", cwd=other)
        self.git("worktree", "remove", "--force", str(other))
        self.git("update-ref", "refs/remotes/origin/main", self.base)
        # Arbeitskopie dieses Baus: generate_site/build_speakers haben geschrieben
        dirty = {"data/speaker_entities.json": "[1]", "data/speakers.json": '{"id": "karthikeyan"}',
                 "data/sidebar_related.json": '{"neu": 1}'}
        if conflict:
            dirty["data/members_export.json"] = '{"people": [], "v": "bau773"}'
        self.write(dirty)

    def write(self, files):
        for rel, text in files.items():
            p = self.wc / rel; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(text)

    def git(self, *args, cwd=None):
        return subprocess.run(["git", *args], cwd=cwd or self.wc, env=self.env, check=True, capture_output=True,
                              text=True).stdout.strip()

    def run_step(self, script):
        return subprocess.run(["bash", "-e", "-c", script], cwd=self.wc, env=self.env, capture_output=True, text=True, timeout=120)

    def origin_show(self, rev_path):
        return self.git("--git-dir", str(self.origin), "show", rev_path, cwd=self.tmp)

    def origin_files(self, rev="main"):
        return set(self.git("--git-dir", str(self.origin), "show", "--format=", "--name-only", rev, cwd=self.tmp).split())

    def close(self):
        shutil.rmtree(self.tmp, ignore_errors=True)


@unittest.skipUnless(shutil.which("git") and shutil.which("bash"), "git/bash fehlt")
class AutostashNachbau(unittest.TestCase):
    def setUp(self):
        self.side, self.money = _steps()

    def repo(self, **kw):
        r = Repo(**kw); self.addCleanup(r.close); return r

    def test_mechanismus_pull_endet_mit_0_und_laesst_halbe_arbeitskopie(self):
        r = self.repo()
        r.git("add", "data/sidebar_related.json"); r.git("commit", "-q", "-m", "sidebar")
        p = subprocess.run(["git", "pull", "--rebase", "--autostash", "-q", "-X", "theirs", "origin", "main"], cwd=r.wc, env=r.env,
                           capture_output=True, text=True)
        self.assertEqual(p.returncode, 0, p.stderr)  # Kern des Fehlers: Erfolg gemeldet
        self.assertIn("<<<<<<< Updated upstream", (r.wc / "data/members_export.json").read_text())
        self.assertEqual(r.git("ls-files", "-u").count("data/members_export.json"), 3)
        self.assertEqual(set(r.git("diff", "--cached", "--name-only").split()),
                         {"data/members_export.json", "data/speaker_entities.json", "data/speakers.json"})  # Fremddateien gestaged
        self.assertIn("autostash", r.git("stash", "list"))  # Stash bleibt
        g = subprocess.run(["python3", "tools/git_sync_check.py"], cwd=r.wc, env=r.env, capture_output=True, text=True)
        self.assertEqual(g.returncode, 1)
        self.assertIn("::error::git_sync_check: nicht aufgeloeste Pfade", g.stdout)
        self.assertIn("Autostash", g.stdout)

    def test_ohne_pruefung_landen_marker_und_fremddateien_auf_main(self):
        r = self.repo()
        side, money = self.side.replace(GUARD, ""), self.money.replace(GUARD, "")
        self.assertNotIn("git_sync_check", side + money)
        self.assertEqual(r.run_step(side).returncode, 0)
        p = r.run_step(money)
        self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
        self.assertIn("<<<<<<< Updated upstream", r.origin_show("main:data/members_export.json"))
        self.assertTrue({"data/members_export.json", "data/speaker_entities.json", "data/speakers.json"} <= r.origin_files())

    def test_mit_pruefung_bricht_ab_und_main_bleibt_heil(self):
        r = self.repo()
        self.assertIn(GUARD, self.side); self.assertIn(GUARD, self.money)
        s = r.run_step(self.side)
        self.assertNotEqual(s.returncode, 0)
        self.assertIn("::error::git_sync_check", s.stdout)
        m = r.run_step(self.money)
        self.assertNotEqual(m.returncode, 0)
        self.assertIn("::error::git_sync_check: Konfliktmarker in data/members_export.json", m.stdout)
        self.assertEqual(r.git("--git-dir", str(r.origin), "rev-parse", "main", cwd=r.tmp), r.main_before)  # nichts gepusht
        self.assertNotIn("<<<<<<<", r.origin_show("main:data/members_export.json"))
        self.assertEqual(r.origin_show("main:data/speaker_entities.json"), "[1, 2, 3]")

    def test_normalfall_unveraendert(self):
        r = self.repo(conflict=False)
        s = r.run_step(self.side)
        self.assertEqual(s.returncode, 0, s.stdout + s.stderr)
        self.assertNotIn("git_sync_check", s.stdout + s.stderr)
        self.assertEqual(r.origin_files(), {"data/sidebar_related.json"})  # nur die eigene Datei
        self.assertEqual(r.git("stash", "list"), "")
        self.assertEqual(set(r.git("diff", "--name-only").split()), {"data/speaker_entities.json", "data/speakers.json"})  # zurueck, nicht gestaged
        self.assertEqual(r.git("diff", "--cached", "--name-only"), "")
        self.assertEqual(r.run_step(self.money).returncode, 0)  # members_export.json unveraendert: nichts zu sichern
        self.assertEqual(r.git("--git-dir", str(r.origin), "log", "-1", "--format=%s", "main", cwd=r.tmp), "Feste Aehnliche Folgen der Seitenleiste ergaenzt")

    def test_ungueltiges_json_wird_nicht_gepusht(self):
        r = self.repo(conflict=False)
        r.write({"data/money_keywords.json": '{"a": 1,}'})
        p = r.run_step(self.money)
        self.assertNotEqual(p.returncode, 0)
        self.assertIn("::error::git_sync_check: kein gueltiges JSON in data/money_keywords.json", p.stdout)
        self.assertEqual(r.git("--git-dir", str(r.origin), "rev-parse", "main", cwd=r.tmp), r.main_before)


class WorkflowsRufenPruefungAuf(unittest.TestCase):
    """Regressionsschutz: jeder `git pull --rebase --autostash` in .github/workflows/*.yml ist direkt mit der Pruefung verkettet."""

    def test_jeder_autostash_pull_ruft_pruefung(self):
        import yaml
        rx = re.compile(re.escape(PULL) + r"(?: [^;&|)\n]*?)?\s*" + re.escape(GUARD.strip()) + r"(?=\s*(?:;|&&|\|\||\)|$))", re.M)
        total = 0
        for p in sorted(WF.glob("*.yml")):
            wf = yaml.safe_load(p.read_text("utf-8"))  # laedt jede Workflow-Datei
            runs = [s.get("run", "") for job in (wf.get("jobs") or {}).values() for s in job.get("steps", [])]
            for run in runs:
                n = run.count(PULL)
                total += n
                self.assertEqual(len(rx.findall(run)), n, f"{p.name}: git pull --rebase --autostash ohne '{GUARD.strip()}':\n{run}")
            self.assertEqual(p.read_text("utf-8").count(PULL), sum(r.count(PULL) for r in runs), f"{p.name}: pull ausserhalb von run:")
        self.assertGreaterEqual(total, 55)

    def test_pruefung_ist_python_ohne_abhaengigkeiten(self):
        src = (ROOT / "tools" / "git_sync_check.py").read_text("utf-8")
        imports = set(re.findall(r"^(?:from|import) (\w+)", src, re.M))
        self.assertLessEqual(imports, {"__future__", "json", "re", "subprocess", "sys"})


LOOP_HEAD = re.compile(r"for \w+ in(?: \d+){3,}\s*;\s*do\b")
OLD_SINGLE = "(git pull --rebase -q -X theirs || git rebase --abort) && git push -q"


def _runs(path):
    import yaml
    wf = yaml.safe_load(path.read_text("utf-8"))
    return [(s.get("name") or "", s.get("run", "")) for job in (wf.get("jobs") or {}).values() for s in job.get("steps", [])]


def _innermost_loop(text, pos):
    """Kopf der innersten noch offenen Schleife vor pos (oder None)."""
    stack = []
    for t in re.finditer(r"(?:;|^)[ \t]*do\b|\bdone\b", text[:pos], re.M):
        if t.group(0).strip() == "done":
            if stack:
                stack.pop()
        else:
            stack.append(t.end())
    if not stack:
        return None
    end = stack[-1]
    start = max(text.rfind("for ", 0, end), text.rfind("while ", 0, end), text.rfind("until ", 0, end))
    return text[start:end]


class PullPushNurMitWiederholung(unittest.TestCase):
    """Regressionsschutz: kein Workflow pusht nach einem einzelnen pull-Versuch ohne --autostash, Ziel, Pruefung und Wiederholung."""

    def test_jede_pull_push_stelle_wiederholt_und_prueft(self):
        n_pull = n_push = 0
        for p in sorted(WF.glob("*.yml")):
            for name, run in _runs(p):  # yaml.safe_load jeder Workflow-Datei
                where = f"{p.name} / {name}"
                self.assertNotIn(OLD_SINGLE, run, where)
                self.assertNotRegex(run, r"git pull(?! --rebase --autostash\b)", f"{where}: git pull ohne --rebase --autostash")
                for m in re.finditer(r"git pull\b[^\n]*", run):
                    n_pull += 1
                    self.assertRegex(m.group(0), r"^git pull --rebase --autostash(?: -q| -X theirs)* origin \S+ && python3 tools/git_sync_check\.py",
                                     f"{where}: pull ohne Ziel (holt sonst alle Zweige) oder ohne Pruefung:\n{m.group(0)}")
                    head = _innermost_loop(run, m.start())
                    self.assertTrue(head and LOOP_HEAD.match(head), f"{where}: pull nicht in einer Wiederholungsschleife (for i in 1 2 3 ...):\n{run}")
                    body = run[m.start():]
                    body = body[:re.search(r"\bdone\b", body).start()]
                    self.assertIn("git rebase --abort", body, f"{where}: kein rebase --abort im Fehlerzweig")
                    self.assertRegex(body, r"git push -q origin \S+", f"{where}: push nicht in derselben Schleife")
                for m in re.finditer(r"git push\b", run):
                    n_push += 1
                    head = _innermost_loop(run, m.start())
                    self.assertTrue(head and LOOP_HEAD.match(head), f"{where}: push ausserhalb einer Wiederholungsschleife:\n{run}")
                    self.assertIn("git pull --rebase --autostash", run[run.rfind(head):m.start()], f"{where}: push ohne vorherigen pull in der Schleife")
        self.assertGreaterEqual(n_pull, 55)
        self.assertGreaterEqual(n_push, 55)


class RaceRepo:
    """Bare-Remote + Runner-Kopie; ein git-Wrapper laesst vor den ersten `race` Pushes einen anderen Bot auf main pushen."""

    def __init__(self, files, race=0, dirty=True):
        self.tmp = Path(tempfile.mkdtemp(prefix="gitrace-"))
        real = shutil.which("git")
        bin_ = self.tmp / "bin"; bin_.mkdir()
        (bin_ / "sleep").write_text("#!/bin/sh\nexit 0\n"); (bin_ / "sleep").chmod(0o755)
        (self.tmp / "race").write_text(str(race))
        (bin_ / "git").write_text(f"""#!/bin/sh
if [ "$1" = push ] && [ "$(cat '{self.tmp}/race')" -gt 0 ]; then
  n=$(cat '{self.tmp}/race'); echo $((n-1)) > '{self.tmp}/race'
  o='{self.tmp}/other'
  '{real}' -C "$o" fetch -q origin main && '{real}' -C "$o" checkout -q --detach FETCH_HEAD \\
    && echo "$n" > "$o/bot-$n.txt" && '{real}' -C "$o" add -A && '{real}' -C "$o" commit -q -m "anderer Bot $n" \\
    && '{real}' -C "$o" push -q origin HEAD:main || exit 99
fi
exec '{real}' "$@"
""")
        (bin_ / "git").chmod(0o755)
        (self.tmp / "gitconfig").write_text("")
        self.env = {**os.environ, "HOME": str(self.tmp), "GIT_CONFIG_GLOBAL": str(self.tmp / "gitconfig"), "GIT_CONFIG_NOSYSTEM": "1",
                    "PATH": f"{bin_}{os.pathsep}{os.environ.get('PATH', '')}", "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t",
                    "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t", "GITHUB_REF_NAME": "main"}
        for k in ("GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"):
            self.env.pop(k, None)
        self.real = real
        self.origin = self.tmp / "origin.git"; self.wc = self.tmp / "wc"
        self.git("init", "-q", "--bare", "-b", "main", str(self.origin), cwd=self.tmp)
        self.git("clone", "-q", str(self.origin), str(self.tmp / "other"), cwd=self.tmp)
        o = self.tmp / "other"
        for rel in list(files) + ["data/other.json"]:
            (o / rel).parent.mkdir(parents=True, exist_ok=True); (o / rel).write_text('{"v": 0}')
        (o / "tools").mkdir(); shutil.copy(ROOT / "tools" / "git_sync_check.py", o / "tools" / "git_sync_check.py")
        self.git("add", "-A", cwd=o); self.git("commit", "-q", "-m", "Stand beim Checkout", cwd=o); self.git("push", "-q", "origin", "HEAD:main", cwd=o)
        self.git("clone", "-q", str(self.origin), str(self.wc), cwd=self.tmp)  # wie actions/checkout: Zweig main mit Upstream origin/main
        for rel in files:  # Ergebnis des Laufs
            (self.wc / rel).write_text('{"v": 1}')
        if dirty:
            (self.wc / "data/other.json").write_text('{"v": "schmutzig"}')  # nicht gesicherte Aenderung eines frueheren Schritts

    def git(self, *args, cwd=None):
        return subprocess.run([self.real, *args], cwd=cwd or self.wc, env=self.env, check=True, capture_output=True, text=True).stdout.strip()

    def run_step(self, script):
        return subprocess.run(["bash", "-e", "-c", script], cwd=self.wc, env=self.env, capture_output=True, text=True, timeout=120)

    def origin_log(self):
        return self.git("--git-dir", str(self.origin), "log", "--format=%s", "main", cwd=self.tmp).splitlines()

    def close(self):
        shutil.rmtree(self.tmp, ignore_errors=True)


# (Workflow, Schrittname, Dateien des Laufs) - die vier Laeufe aus dem Befund vom 8.12.2026
RACE_STEPS = [
    ("ms-updates.yml", "committen", ["data/product_updates.json", "data/ms_updates.log"]),
    ("migration-check.yml", "Bericht speichern", ["reports/migration-check.md", "reports/migration-check.json"]),
    ("translate-blog.yml", "Ergebnis committen", ["data/blog_i18n/de/x.json"]),
    ("import-entities.yml", "Speichern", ["data/entities.json", "data/quotes.json", "imports/entities/a.json", "reports/ontology.md",
                                          "reports/ontology.json"]),
]
NEW_BLOCK = re.compile(r'BR="\$\(git branch --show-current\)".*?; exit 1', re.S)


def _step(wf, name):
    return next(run for n, run in _runs(WF / wf) if n == name)


@unittest.skipUnless(shutil.which("git") and shutil.which("bash"), "git/bash fehlt")
class RennenNachbau(unittest.TestCase):
    def repo(self, files, race, dirty=True):
        r = RaceRepo(files, race, dirty); self.addCleanup(r.close); return r

    def test_altes_muster_wird_bei_fremdem_push_abgewiesen(self):
        for wf, name, files in RACE_STEPS:
            with self.subTest(wf=wf):
                old = NEW_BLOCK.sub(lambda _: OLD_SINGLE, _step(wf, name))  # Schritt wie vor der Aenderung
                self.assertIn(OLD_SINGLE, old)
                r = self.repo(files, race=1, dirty=False)  # saubere Kopie wie in den Logs (kein "unstaged changes")
                p = r.run_step(old)
                self.assertNotEqual(p.returncode, 0)
                self.assertIn("(fetch first)", p.stderr)  # wie in den Logs der vier Laeufe
                self.assertNotIn(r.git("log", "-1", "--format=%s"), r.origin_log())  # Ergebnis des Laufs fehlt auf main

    def test_neues_muster_wiederholt_und_sichert(self):
        for wf, name, files in RACE_STEPS:
            with self.subTest(wf=wf):
                r = self.repo(files, race=2)
                p = r.run_step(_step(wf, name))
                self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
                self.assertEqual(p.stderr.count("(fetch first)"), 2)
                log = r.origin_log()
                self.assertEqual(log[0], r.git("log", "-1", "--format=%s"))  # eigener Commit oben auf main
                self.assertEqual(sum(s.startswith("anderer Bot") for s in log), 2)  # fremde Commits bleiben
                self.assertEqual(r.git("rev-parse", "HEAD"), r.git("--git-dir", str(r.origin), "rev-parse", "main", cwd=r.tmp))
                self.assertEqual((r.wc / "data/other.json").read_text(), '{"v": "schmutzig"}')  # Arbeitskopie zurueck
                self.assertEqual(r.git("stash", "list"), "")
                self.assertEqual(r.git("diff", "--cached", "--name-only"), "")

    def test_neues_muster_gibt_nach_5_versuchen_sichtbar_auf(self):
        wf, name, files = RACE_STEPS[0]
        r = self.repo(files, race=9)
        p = r.run_step(_step(wf, name))
        self.assertEqual(p.returncode, 1)
        self.assertEqual(p.stderr.count("(fetch first)"), 5)
        self.assertIn("::error::Push nach 5 Versuchen abgewiesen", p.stdout)
        self.assertEqual(r.git("stash", "list"), "")

    def test_normalfall_ein_versuch(self):
        for wf, name, files in RACE_STEPS:
            with self.subTest(wf=wf):
                r = self.repo(files, race=0)
                p = r.run_step(_step(wf, name))
                self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
                self.assertNotIn("::error::", p.stdout)
                self.assertEqual(len(r.origin_log()), 2)  # Checkout-Stand + eigener Commit
                self.assertEqual((r.wc / "data/other.json").read_text(), '{"v": "schmutzig"}')


if __name__ == "__main__":
    unittest.main()
