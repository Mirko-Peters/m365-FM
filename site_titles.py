"""Distinguish search listings without changing canonical URLs or the article heading."""
from html import unescape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

# Editorial listing titles describe the specific sections in each page.
# Missing translation fields are repaired separately, before building feeds.
ARTICLE_METADATA = json.loads((Path(__file__).parent / "data/article_metadata.json").read_text("utf-8"))


def fill_missing(post):
    """Use the localized fallback only for empty fields on its own published article."""
    if post.get("handle") != "mirko-p":
        return post
    row = ARTICLE_METADATA.get(post.get("slug"), {}).get(post.get("lang"), {})
    updates = {k: row[k] for k in ("title", "summary") if k in row and not (post.get(k) or "").strip()}
    return {**post, **updates} if updates else post


_MARKUP = re.compile(r"<[^>]*>")
_HEADING = re.compile(r"<h1\b[^>]*>(.*?)</h1>", re.I | re.S)
_DAY = re.compile(r"(\d{4})(\d\d)(\d\d)$")


def labelled(title, detail):
    base = re.sub(r"\s+(?:–|\|)\s+(?:Mirko Peters\s+[|]\s+)?M365\.FM$", "", title, flags=re.I)
    base = base.rstrip("… ").strip()
    limit = 70 - len(detail) - 3
    if len(base) > limit:
        base = base[:limit + 1].rsplit(" ", 1)[0].rstrip(" ,–—-:|")
    return f"{base} · {detail}" if len(base) >= 12 else detail


class Titles:
    def __init__(self, previous=None):
        self.items = dict(previous or {})
        self.owners = {(lg, text): path for path, (lg, text) in self.items.items()}

    def choose(self, lang, url, title, body):
        path = urlsplit(url).path
        slug = path.rstrip("/").split("/")[-1]
        if "/community/u/mirko-p/blog/" in path:
            title = ARTICLE_METADATA.get(slug, {}).get(lang, {}).get("listing", title)
        if re.search(r"/live/[^/]+/$", path) and not re.search(r"\bvideo\b", title, re.I):
            title = labelled(title, "Video")
        if "/community/events/" in path or "/entity/ppa-" in path:
            day = _DAY.search(slug)
            if day:
                y, m, d = day.groups()
                title = labelled(title, ("Event " if "/community/" in path else "") + f"{d}.{m}.{y}")
        old = self.items.get(path)
        if old and self.owners.get(tuple(old)) == path:
            self.owners.pop(tuple(old), None)
        if (lang, title) in self.owners:
            # Use only the format or the page's actual headline. Sidebar
            # headings and section labels cannot describe an entire page.
            choices = []
            if "/show/episodes/" in path:
                choices.append(labelled(title, "Podcast"))
            if "/live/" in path or "/video/" in path:
                choices.append(labelled(title, "Video"))
            for h in _HEADING.findall(body):
                detail = " ".join(unescape(_MARKUP.sub("", h)).split()).strip()
                if 20 <= len(detail) <= 68 and not re.search(r"M365[ .]?FM", detail, re.I):
                    choices.append(detail)
            title = next((t for t in choices if (lang, t) not in self.owners), title)
        self.items[path] = [lang, title]
        self.owners[lang, title] = path
        return title
