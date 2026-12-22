"""R2-Vollumzug (Wunsch Mirko 15.12.2026 "alles umziehen"): Modus der Auslieferung in .github/workflows/site.yml.

full (Standard, Repo-Variable PAGES_MODE leer oder full): docs/ nach GitHub Pages und Spiegel im Deploy-Job wie bisher, 980-MB-Grenze.
fallback (PAGES_MODE=fallback UND Site-Worker mit Merker x-m365-pages-fallback UND main): Spiegel von docs/ im Build-Job vor dem Deploy (blockierend), GitHub Pages
bekommt nur den Rueckfall-Satz (tools/pages_fallback.py), kein Spiegel im Deploy-Job, Purge und Bau-Kennung wie bisher.
r2auth (Gegenpruefung 15.12.2026): liefert der Worker R2 ohne passende Bau-Kennung (Merker x-m365-r2all oder x-m365-pages-fallback, oder keine Antwort),
spiegelt der Build-Job docs/ auch im Modus full vor dem Deploy und blockierend, der Deploy-Job nicht."""
import os, shutil, subprocess, tempfile, unittest
from pathlib import Path
import yaml

ROOT = Path(__file__).resolve().parent.parent
WF = yaml.safe_load((ROOT / ".github" / "workflows" / "site.yml").read_text("utf-8"))
B, D = WF["jobs"]["build"]["steps"], WF["jobs"]["deploy"]["steps"]


def idx(steps, pred):
    return next(i for i, s in enumerate(steps) if pred(s))


run = lambda frag: (lambda s: frag in (s.get("run") or ""))


class BuildOrderTest(unittest.TestCase):
    def test_checks_before_any_r2_upload(self):
        up = idx(B, run("tools/r2_pages_upload.py r2out"))
        for c in ("check_sitemaps.py", "check_redirect_links.py", "check_schema.py", "check_encoding.py", "check_titles.py"): self.assertLess(idx(B, run(c)), up, c)
        self.assertLess(idx(B, run("tools/r2_og_upload.py")), up)
        self.assertLess(idx(B, run("generate_service_images.py")), up)

    def test_mode_before_mirror_and_pages_path(self):
        mode = idx(B, lambda s: s.get("id") == "mode")
        self.assertLess(mode, idx(B, run("tools/r2_pages_upload.py r2out")), "Abbruch ueber 980 MB (full) noch vor jedem Upload")
        self.assertLess(mode, idx(B, lambda s: s.get("id") == "r2syncbuild"))
        self.assertLess(mode, idx(B, lambda s: "upload-pages-artifact" in (s.get("uses") or "")))
        self.assertEqual(WF["jobs"]["build"]["outputs"]["mode"], "${{ steps.mode.outputs.mode }}")

    def test_mode_step_logic(self):
        st = B[idx(B, lambda s: s.get("id") == "mode")]
        self.assertEqual(st["env"]["WANT"], "${{ vars.PAGES_MODE || 'full' }}")
        r = st["run"]
        self.assertIn("mode=full; r2auth=0", r.splitlines()[0], "Standard full, R2 nicht massgeblich")
        self.assertIn('if [ "${{ github.ref }}" = "refs/heads/main" ]; then', r, "Merker auf main in jedem Bau pruefen (auch PAGES_MODE=full)")
        self.assertIn("grep -qi '^x-m365-pages-fallback: *1$'", r, "fallback nur mit Merker PAGES_FALLBACK des Site-Workers")
        self.assertIn("grep -qi '^x-m365-r2all: *1$'", r)
        self.assertIn('import site_size; site_size.sizes()', r, "full: 980-MB-Grenze wie bisher")
        self.assertIn("Bau bleibt stehen", r, "Abbruch ueber 980 MB deutlich in der Zusammenfassung")
        for o in ('echo "mode=$mode" >> "$GITHUB_OUTPUT"', 'echo "r2auth=$r2auth" >> "$GITHUB_OUTPUT"'): self.assertIn(o, r)
        self.assertEqual(WF["jobs"]["build"]["outputs"]["r2auth"], "${{ steps.mode.outputs.r2auth }}")
        gen = B[idx(B, run("python generate_site.py"))]; self.assertEqual(gen["env"]["PAGES_MODE"], "${{ vars.PAGES_MODE || 'full' }}")

    def test_build_mirror_blocking_fallback_or_r2auth_on_main(self):
        st = B[idx(B, lambda s: s.get("id") == "r2syncbuild")]
        cond = "(steps.mode.outputs.mode == 'fallback' || steps.mode.outputs.r2auth == '1') && github.ref == 'refs/heads/main'"
        self.assertEqual(st["if"], cond, "auch im Modus full, sobald R2 massgeblich ist (R2_ALL/PAGES_FALLBACK)")
        cr = B[idx(B, lambda s: "cache/restore" in (s.get("uses") or "") and s["with"]["path"] == ".r2/r2_docs.json")]; self.assertEqual(cr["if"], cond)
        self.assertLess(idx(B, lambda s: s.get("id") == "r2syncbuild"), idx(B, lambda s: "upload-pages-artifact" in (s.get("uses") or "")), "vor dem Deploy")
        self.assertNotIn("continue-on-error", st, "blockierend: scheitert der Spiegel, kein Deploy")
        self.assertIn("python tools/r2_site_sync.py docs", st["run"], "immer das volle docs/, nie .pages")
        self.assertEqual(st["env"]["R2_KEEP_KEYS"], "r2-keys.json"); self.assertEqual(st["env"]["R2_CHANGED_OUT"], "r2-changed-docs.json")
        self.assertLess(idx(B, run("tools/r2_pages_upload.py r2out")), idx(B, lambda s: s.get("id") == "r2syncbuild"), "r2-keys.json kommt aus dem r2out-Upload")
        pu = B[idx(B, run("--r2-upload r2-changed-docs.json"))]; self.assertTrue(pu["continue-on-error"])

    def test_plan_always_and_set_only_in_fallback(self):
        pl = B[idx(B, run("tools/pages_fallback.py docs .pages --plan"))]
        self.assertNotIn("if", pl, "Messung in jedem Bau"); self.assertTrue(pl["continue-on-error"])
        real = idx(B, lambda s: (s.get("run") or "").strip() == "python3 tools/pages_fallback.py docs .pages")
        self.assertEqual(B[real]["if"], "steps.mode.outputs.mode == 'fallback'"); self.assertNotIn("continue-on-error", B[real])
        mark = idx(B, run("docs/r2-build.txt"))
        self.assertLess(mark, idx(B, run("--plan")), "Kennung liegt im Satz (Pflichtdatei)"); self.assertLess(mark, real)
        up = B[idx(B, lambda s: "upload-pages-artifact" in (s.get("uses") or ""))]
        self.assertEqual(up["with"]["path"], "${{ steps.mode.outputs.mode == 'fallback' && '.pages' || 'docs' }}"); self.assertTrue(up["with"]["include-hidden-files"])
        self.assertLess(real, idx(B, lambda s: "upload-pages-artifact" in (s.get("uses") or "")))
        art = B[idx(B, lambda s: "upload-artifact@" in (s.get("uses") or ""))]["with"]["path"]
        for f in ("r2-changed-docs.json", "pages-mode.txt", "r2-keys.json"): self.assertIn(f, art)


class DeployTest(unittest.TestCase):
    def test_no_deploy_mirror_in_fallback_or_r2auth(self):
        st = D[idx(D, lambda s: s.get("id") == "r2sync")]
        for c in ("needs.build.outputs.mode != 'fallback'", "needs.build.outputs.r2auth != '1'", "github.ref == 'refs/heads/main'"): self.assertIn(c, st["if"])
        cr = D[idx(D, lambda s: "cache/restore" in (s.get("uses") or "") and s["with"]["path"] == ".r2/r2_docs.json")]
        self.assertEqual(cr["if"], "needs.build.outputs.mode != 'fallback' && needs.build.outputs.r2auth != '1'")
        pu = D[idx(D, lambda s: s.get("id") == "r2purge")]; self.assertIn("needs.build.outputs.r2auth == '1'", pu["if"], "Purge nach dem Spiegel im Build-Job")
        mk = D[idx(D, lambda s: s.get("id") == "r2mark")]; self.assertIn("needs.build.outputs.r2auth == '1'", mk["if"])

    def test_worker_check_requires_pages_fallback_marker_before_deploy(self):
        i = idx(D, run("grep -qi '^x-m365-pages-fallback: *1$'"))
        self.assertEqual(D[i]["if"], "needs.build.outputs.mode == 'fallback'", "unabhaengig von SITEMAP_WORKER_CHECK")
        self.assertIn("exit 1", D[i]["run"]); self.assertLess(i, idx(D, lambda s: s.get("id") == "deployment"))

    def test_late_r2auth_and_honest_messages(self):
        """R2_ALL/PAGES_FALLBACK erst waehrend des Baus eingeschaltet: Meldung beim Scheitern des Spiegels stimmt (nicht "laeuft ueber GitHub Pages")."""
        i = idx(D, lambda s: s.get("id") == "r2late"); late = D[i]
        self.assertIn("needs.build.outputs.r2auth != '1'", late["if"]); self.assertTrue(late["continue-on-error"]); self.assertLess(i, idx(D, lambda s: s.get("id") == "deployment"))
        sf = D[idx(D, run("R2-Spiegel fehlgeschlagen"))]; self.assertEqual(sf["env"]["R2LATE"], "${{ steps.r2late.outputs.r2auth || '0' }}")
        self.assertIn("massgeblich", sf["run"]); self.assertIn("exit 1", sf["run"])
        pf = D[idx(D, run("R2-Kanten-Cache nicht geleert"))]; self.assertIn("needs.build.outputs.r2auth == '1'", pf["env"]["R2AUTH"]); self.assertIn("massgeblich", pf["run"])

    def test_purge_and_marker_in_fallback(self):
        p1 = D[idx(D, run("tools/purge_changed.py .pagehashes"))]
        self.assertIn(".newhashes/r2-changed-docs.json", p1["run"], "Spiegel-Liste aus dem Build-Job geht in R2_PENDING")
        ex = idx(D, run("tar -xf .site/artifact.tar -C .site/docs")); self.assertNotIn("if", D[ex], "Bau-Kennung braucht das entpackte Artefakt auch im Modus fallback")
        mk = D[idx(D, lambda s: s.get("id") == "r2mark")]; self.assertIn("--marker .site/docs", mk["run"]); self.assertGreater(idx(D, lambda s: s.get("id") == "r2mark"), ex)

    def test_full_mode_unchanged(self):
        """Ohne PAGES_MODE: Deploy-Spiegel wie bisher (continue-on-error), Merker-Pruefung fuer Sitemaps und Exporte bleibt."""
        st = D[idx(D, lambda s: s.get("id") == "r2sync")]; self.assertTrue(st["continue-on-error"]); self.assertIn("tools/r2_site_sync.py .site/docs", st["run"])
        self.assertIn("x-m365-exports", D[idx(D, run("x-m365-exports"))]["run"])



@unittest.skipUnless(shutil.which("bash"), "bash fehlt")
class ModeStepRunTest(unittest.TestCase):
    """Schritt "Modus festlegen" wirklich ausfuehren (bash -e wie GitHub, ohne pipefail): curl, sleep und python3 sind Attrappen."""
    def go(self, ref, want, marks, size_ok=True):
        st = B[idx(B, lambda s: s.get("id") == "mode")]
        script = st["run"].replace("${{ github.ref }}", ref).replace("${{ github.run_id }}", "42")
        with tempfile.TemporaryDirectory() as d:
            d = Path(d); (d / "bin").mkdir()
            hdr = "".join(f"x-m365-{k}: 1\\r\\n" for k in marks or [])
            (d / "bin" / "curl").write_text("#!/bin/bash\n" + ("exit 7\n" if marks is None else f"printf 'HTTP/2 200\\r\\n{hdr}\\r\\n'\n"))
            (d / "bin" / "sleep").write_text("#!/bin/bash\nexit 0\n"); (d / "bin" / "python3").write_text(f"#!/bin/bash\nexit {0 if size_ok else 1}\n")
            for x in (d / "bin").iterdir(): x.chmod(0o755)
            (d / "s.sh").write_text(script)
            env = {**os.environ, "PATH": f"{d / 'bin'}:{os.environ['PATH']}", "WANT": want, "GITHUB_OUTPUT": str(d / "out"), "GITHUB_STEP_SUMMARY": str(d / "sum")}
            p = subprocess.run(["bash", "-e", str(d / "s.sh")], cwd=d, env=env, capture_output=True, text=True)
            out = dict(l.split("=", 1) for l in (d / "out").read_text().split()) if (d / "out").exists() else {}
            return p.returncode, out, (d / "sum").read_text() if (d / "sum").exists() else ""

    def test_cases(self):
        M = "refs/heads/main"
        cases = [  # ref, PAGES_MODE, Merker (None = keine Antwort), -> mode, r2auth
            (M, "full", [], "full", "0"), (M, "full", ["r2all"], "full", "1"), (M, "full", ["pages-fallback"], "full", "1"), (M, "full", None, "full", "1"),
            (M, "fallback", ["r2all", "pages-fallback"], "fallback", "1"), (M, "fallback", ["pages-fallback"], "fallback", "1"),
            (M, "fallback", ["r2all"], "full", "1"), (M, "fallback", [], "full", "0"), (M, "fallback", None, "full", "1"),
            ("refs/heads/x", "fallback", ["r2all", "pages-fallback"], "full", "0")]
        for ref, want, marks, mode, auth in cases:
            rc, out, _s = self.go(ref, want, marks)
            self.assertEqual((rc, out.get("mode"), out.get("r2auth")), (0, mode, auth), (ref, want, marks))

    def test_over_limit_stops_with_summary(self):
        rc, out, summ = self.go("refs/heads/main", "fallback", [], size_ok=False)
        self.assertEqual(rc, 1); self.assertEqual(out, {}, "keine Ausgaben: kein Upload, kein Deploy")
        self.assertIn("Bau bleibt stehen", summ); self.assertIn("x-m365-pages-fallback fehlte", summ)
        rc, _o, summ = self.go("refs/heads/main", "full", [], size_ok=False)
        self.assertEqual(rc, 1); self.assertIn("Rueckweg PAGES_MODE=full ist abgelaufen", summ)
        rc, out, _s = self.go("refs/heads/main", "fallback", ["pages-fallback"], size_ok=False)
        self.assertEqual((rc, out.get("mode")), (0, "fallback"), "fallback: keine 980-MB-Grenze fuer docs/")


if __name__ == "__main__":
    unittest.main()
