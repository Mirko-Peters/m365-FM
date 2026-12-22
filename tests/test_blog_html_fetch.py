"""Exercise the production fetch_posts function without unrelated site-renderer imports."""
import ast
from pathlib import Path
import unittest
from urllib.parse import parse_qs, urlparse


def loader(fetch):
    source = ast.parse((Path(__file__).parents[1] / "site_blog.py").read_text("utf-8"))
    function = next(node for node in source.body if isinstance(node, ast.FunctionDef) and node.name == "fetch_posts")
    namespace = {"_fetch_json": fetch}
    exec(compile(ast.Module(body=[function], type_ignores=[]), "site_blog.py", "exec"), namespace)
    return namespace["fetch_posts"]


class BlogHtmlFetchTests(unittest.TestCase):
    def test_requests_only_exported_html_ids_in_batches(self):
        ids = [1000 + i * 3 for i in range(81)]
        posts = [{"id": i, "has_html": 1} for i in ids] + [{"id": 99, "has_html": 0}]
        calls = []

        def fetch(url, timeout):
            self.assertEqual(timeout, 120)
            if url.endswith("/api/blog/export"):
                return {"items": posts}
            query = parse_qs(urlparse(url).query)
            self.assertNotIn("offset", query)
            wanted = [int(i) for i in query["ids"][0].split(",")]
            calls.append(wanted)
            return {"items": [{"id": i, "html": f"<p>{i}</p>"} for i in reversed(wanted)]}

        result = loader(fetch)("https://api.example.test")
        self.assertEqual([len(batch) for batch in calls], [40, 40, 1])
        self.assertEqual([i for batch in calls for i in batch], ids)
        self.assertEqual([post["html"] for post in result[:-1]], [f"<p>{i}</p>" for i in ids])
        self.assertNotIn("html", result[-1])

    def test_failed_or_incomplete_page_aborts_instead_of_emitting_empty_articles(self):
        for response in [None, {}, {"error": "server"}, {"items": []}, {"items": [{"id": 1, "html": ""}]}]:
            with self.subTest(response=response):
                def fetch(url, timeout):
                    return {"items": [{"id": 1, "has_html": 1}]} if url.endswith("/export") else response
                with self.assertRaises(RuntimeError):
                    loader(fetch)("https://api.example.test")

    def test_wiki_only_export_needs_no_html_request(self):
        calls = []
        def fetch(url, timeout):
            calls.append(url)
            return {"items": [{"id": 1, "has_html": 0}]}
        self.assertEqual(loader(fetch)("https://api.example.test"), [{"id": 1, "has_html": 0}])
        self.assertEqual(calls, ["https://api.example.test/api/blog/export"])


if __name__ == "__main__":
    unittest.main()
