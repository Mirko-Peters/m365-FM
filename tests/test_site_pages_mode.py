"""R2-Vollumzug (Wunsch Mirko 15.12.2026 "alles umziehen"): Modus der Auslieferung in .github/workflows/site.yml.

full (Standard, Repo-Variable PAGES_MODE leer oder full): docs/ nach GitHub Pages und Spiegel im Deploy-Job wie bisher, 980-MB-Grenze.
fallback (PAGES_MODE=fallback UND Site-Worker mit Merker x-m365-r2all UND main): Spiegel von docs/ im Build-Job vor dem Deploy (blockierend), GitHub Pages
bekommt nur den Rueckfall-Satz (tools/pages_fallback.py), kein Spiegel im Deploy-Job, Purge und Bau-Kennung wie bisher."""
import unittest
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
        self.assertIn("mode=full", r.splitlines()[0], "Standard full")
        self.assertIn('[ "$WANT" = "fallback" ] && [ "${{ github.ref }}" = "refs/heads/main" ]', r, "fallback nur mit Variable und auf main")
        self.assertIn("grep -qi '^x-m365-r2all: *1$'", r, "nur mit Merker des Site-Workers")
        self.assertIn('if [ "$mode" = "full" ]; then python3 -c "import site_size; site_size.sizes()"; fi', r, "full: 980-MB-Grenze wie bisher")
        self.assertIn('echo "mode=$mode" >> "$GITHUB_OUTPUT"', r)
        gen = B[idx(B, run("python generate_site.py"))]; self.assertEqual(gen["env"]["PAGES_MODE"], "${{ vars.PAGES_MODE || 'full' }}")

    def test_build_mirror_blocking_only_fallback_on_main(self):
        st = B[idx(B, lambda s: s.get("id") == "r2syncbuild")]
        self.assertEqual(st["if"], "steps.mode.outputs.mode == 'fallback' && github.ref == 'refs/heads/main'")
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
    def test_no_deploy_mirror_in_fallback(self):
        st = D[idx(D, lambda s: s.get("id") == "r2sync")]
        self.assertIn("needs.build.outputs.mode != 'fallback'", st["if"]); self.assertIn("github.ref == 'refs/heads/main'", st["if"])
        cr = D[idx(D, lambda s: "cache/restore" in (s.get("uses") or "") and s["with"]["path"] == ".r2/r2_docs.json")]
        self.assertEqual(cr["if"], "needs.build.outputs.mode != 'fallback'")

    def test_worker_check_requires_r2all_marker_before_deploy(self):
        i = idx(D, run("x-m365-r2all"))
        self.assertEqual(D[i]["if"], "needs.build.outputs.mode == 'fallback'", "unabhaengig von SITEMAP_WORKER_CHECK")
        self.assertIn("exit 1", D[i]["run"]); self.assertLess(i, idx(D, lambda s: s.get("id") == "deployment"))

    def test_purge_and_marker_in_fallback(self):
        p1 = D[idx(D, run("tools/purge_changed.py .pagehashes"))]
        self.assertIn(".newhashes/r2-changed-docs.json", p1["run"], "Spiegel-Liste aus dem Build-Job geht in R2_PENDING")
        ex = idx(D, run("tar -xf .site/artifact.tar -C .site/docs")); self.assertNotIn("if", D[ex], "Bau-Kennung braucht das entpackte Artefakt auch im Modus fallback")
        mk = D[idx(D, lambda s: s.get("id") == "r2mark")]; self.assertIn("--marker .site/docs", mk["run"]); self.assertGreater(idx(D, lambda s: s.get("id") == "r2mark"), ex)

    def test_full_mode_unchanged(self):
        """Ohne PAGES_MODE: Deploy-Spiegel wie bisher (continue-on-error), Merker-Pruefung fuer Sitemaps und Exporte bleibt."""
        st = D[idx(D, lambda s: s.get("id") == "r2sync")]; self.assertTrue(st["continue-on-error"]); self.assertIn("tools/r2_site_sync.py .site/docs", st["run"])
        self.assertIn("x-m365-exports", D[idx(D, run("x-m365-exports"))]["run"])


if __name__ == "__main__":
    unittest.main()
