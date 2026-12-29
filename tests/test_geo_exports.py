"""Execute the actual export statements with a small public-content fixture."""
import ast
import json
from pathlib import Path
from types import SimpleNamespace
import unittest

ROOT = Path(__file__).resolve().parent.parent
TREE = ast.parse((ROOT / "generate_site.py").read_text("utf-8"))
BUILD = next(n for n in TREE.body if isinstance(n, ast.FunctionDef) and n.name == "build")


def assignment(name):
    return next(n for n in ast.walk(BUILD) if isinstance(n, ast.Assign) and any(isinstance(t, ast.Name) and t.id == name for t in n.targets))


def write_statement(path):
    return next(n for n in ast.walk(TREE) if isinstance(n, ast.Expr) and isinstance(n.value, ast.Call) and isinstance(n.value.func, ast.Name)
                and n.value.func.id == "write" and n.value.args and isinstance(n.value.args[0], ast.Constant) and n.value.args[0].value == path)


class GeoExportsTest(unittest.TestCase):
    def test_public_exports_attribute_each_author_and_advertise_actual_feed_languages(self):
        posts = [
            dict(title="Mirko article", slug="mirko-article", handle="mirko-p", name="Mirko Peters", lang="en", published=1),
            dict(title="Ada article", slug="ada-article", handle="ada", name="Ada Example", lang="en", published=2,
                 coauthors=[dict(handle="bob", name="Bob Example"), dict(handle="", name="No public profile")]),
            dict(title="Ada auf Deutsch", slug="ada-article", handle="ada", name="Ada Example", lang="de", published=2, tr_of="ada-article"),
            dict(title="Gleicher Slug", slug="ada-article", handle="bob", name="Bob Example", lang="fr", published=3, tr_of="ada-article"),
        ]
        output = {}
        ns = dict(_posts=posts, BASE="https://www.m365.fm", TODAY="2026-12-21", BLG=SimpleNamespace(iso=lambda n: str(n)),
                  ENT=SimpleNamespace(ENTS={}), json=json, write=lambda path, value: output.update({path: value}),
                  LANGS={"de": ("Deutsch", "de")}, active=["de"],
                  feed=[dict(language="de", kind="dub"), dict(language="en", kind="show")])
        # Execute the entire block, including the shared (author, slug) translation index.
        first, last = assignment("_B"), write_statement("articles.json")
        statements = next(n.body for n in ast.walk(BUILD) if isinstance(getattr(n, "body", None), list)
                          and first in n.body and last in n.body)
        nodes = statements[statements.index(first):statements.index(last) + 1]
        exec(compile(ast.Module(body=nodes, type_ignores=[]), "generate_site.py", "exec"), ns)
        articles = json.loads(output["articles.json"])
        self.assertNotIn("author", articles)  # the publisher is not the author of every community post
        self.assertEqual(articles["publisher"], "M365.FM")
        self.assertEqual(articles["count"], 2)
        ada, mirko = articles["articles"]
        self.assertEqual(ada["author"], {"name": "Ada Example", "url": "https://www.m365.fm/community/u/ada/"})
        self.assertEqual(ada["coauthors"], [{"name": "Bob Example", "url": "https://www.m365.fm/community/u/bob/"}])
        self.assertEqual(mirko["author"]["name"], "Mirko Peters")
        self.assertEqual(mirko["translations"], {})
        self.assertEqual(ada["url"], "https://www.m365.fm/community/u/ada/blog/ada-article/")
        self.assertEqual(ada["translations"], {"de": "https://www.m365.fm/de/community/u/ada/blog/ada-article/"})
        text = output["llms-blog.txt"]
        self.assertNotIn("articles by Mirko Peters", text)
        self.assertIn("Ada article", text)
        self.assertIn(" – Ada Example", text)
        self.assertIn(" – Mirko Peters", text)
        blog_link = next(n for n in assignment("L").value.elts if isinstance(n, ast.JoinedStr)
                         and any(isinstance(v, ast.Constant) and "articles.json" in str(v.value) for v in n.values))
        overview = eval(compile(ast.Expression(blog_link), "generate_site.py", "eval"), ns)
        self.assertIn("https://www.m365.fm/community/blog/", overview)
        self.assertIn("2 English articles by community members", overview)
        card = write_statement("agent.json").value.args[1].args[0]
        languages = next(value for key, value in zip(card.keys, card.values) if isinstance(key, ast.Constant) and key.value == "languages")
        self.assertEqual(eval(compile(ast.Expression(languages), "generate_site.py", "eval"), ns), ["de", "en"])
        ns["feed"] = [dict(language="de", kind="dub")]
        self.assertEqual(eval(compile(ast.Expression(languages), "generate_site.py", "eval"), ns), ["de"])


if __name__ == "__main__":
    unittest.main()
