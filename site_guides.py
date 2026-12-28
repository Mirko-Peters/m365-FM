"""Editorial answers are attached only to released articles. They never publish a slug."""
from html import escape, unescape
import json
from pathlib import Path
import re

from site_i18n import pfx
from site_titles import fill_missing

ANSWERS = json.loads((Path(__file__).parent / "data/guide_answers.json").read_text("utf-8"))
REVIEW_DATE = "2026-12-28"
AD_BREAK = "<!--guide-ad-break-->"
_TITLES = {"en": "On this page", "de": "Auf dieser Seite", "es": "En esta página", "fr": "Sur cette page",
           "it": "In questa pagina", "pt": "Nesta página", "nl": "Op deze pagina", "pl": "Na tej stronie",
           "id": "Di halaman ini", "ru": "На этой странице", "uk": "На цій сторінці", "ar": "في هذه الصفحة",
           "he": "בדף הזה", "ja": "このページの内容", "ko": "이 페이지의 내용"}
_TOPICS = {"entra-id": "Microsoft Entra ID", "teams": "Microsoft Teams", "sharepoint": "SharePoint",
           "onedrive": "OneDrive", "copilot": "Microsoft 365 Copilot"}
_HEAD = re.compile(r"<h2\b([^>]*)>(.{1,1400}?)</h2\s*>", re.I | re.S)
_ID = re.compile(r"""\sid\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))""", re.I)
_TAGS = re.compile("<[^>]+>")
_END = re.compile(r"</(?:h2|p|ol|ul|dl|table|blockquote)>", re.I)


def entry(post):
    if post.get("handle") != "mirko-p":
        return None
    data = ANSWERS.get(post.get("slug"))
    if data and post.get("lang") in ("de", "en"):
        return data
    return None


def export(base, posts, is_public):
    """A small citation feed with the same text and sources as the visible answers."""
    items = []
    for post in posts:
        guide = entry(post)
        if not guide or (post.get("tr_of") and not post.get("tr_index")):
            continue
        lang = post["lang"]
        url = f"{base}{pfx(lang)}/community/u/mirko-p/blog/{post['slug']}/"
        if not is_public(url):
            continue
        copy = guide[lang]
        items.append({"lang": lang, "topic": guide["topic"], "title": copy["title"], "url": url,
                      "answer": copy["answer"], "firstStep": copy["step"], "reviewed": REVIEW_DATE,
                      "source": {"title": copy["label"], "url": guide["source"]}})
    items.sort(key=lambda row: (row["lang"], row["topic"], row["url"]))
    return {"publisher": "M365.FM", "count": len(items), "guides": items}


def enrich(posts):
    """Apply display copy after checking the original titles against the approved translations."""
    posts = list(posts)
    available = {(p.get("lang"), p["slug"]) for p in posts if entry(p) and (not p.get("tr_of") or p.get("tr_index"))}
    for p in posts:
        guide = entry(p)
        if not guide:
            yield fill_missing(p)
            continue
        copy = guide[p["lang"]]
        topics = list(dict.fromkeys([guide["topic"], *(p.get("topics") or [])]))
        yield {**p, "_original_title": p.get("_original_title", p["title"]), "title": copy["title"],
               "summary": copy["answer"], "topics": topics,
               "_next_guide": guide.get("next") if (p["lang"], guide.get("next")) in available else None}


def hubs(base, posts):
    """Visible links on the five topic pages, only for available, indexable language editions."""
    result = {}
    have = {(p.get("lang"), p["slug"]) for p in posts if entry(p) and (not p.get("tr_of") or p.get("tr_index"))}
    for lang in ("de", "en"):
        for eid in _TOPICS:
            links = []
            for slug, guide in ANSWERS.items():
                if guide["topic"] != eid or (lang, slug) not in have:
                    continue
                href = f"{base}{pfx(lang)}/community/u/mirko-p/blog/{slug}/"
                links.append(f'<li><a href="{escape(href)}">{escape(guide[lang]["title"])}</a></li>')
            if links:
                title = "Häufige Fragen und Lösungen" if lang == "de" else "Common questions and solutions"
                more = ""
                if len(links) > 5:
                    count = len(links) - 5
                    label = f"{count} weitere Lösungen" if lang == "de" else f"{count} more solutions"
                    if count == 1:
                        label = "Eine weitere Lösung" if lang == "de" else "One more solution"
                    more = f'<details><summary>{label}</summary><ul>{"".join(links[5:])}</ul></details>'
                result[(lang, eid)] = f'<section class="guide-links"><h2>{title}</h2><ul>{"".join(links[:5])}</ul>{more}</section>'
    return result


def outline(body, lang):
    """Preserve existing fragment links. Generate stable local anchors for heading text only."""
    matches = list(_HEAD.finditer(body))
    if len(matches) < 3:
        return "", body
    ids = {next(x for x in m.groups() if x) for m in _ID.finditer(body)}
    links, chunks, seen, start = [], [], set(), 0
    for i, m in enumerate(matches, 1):
        if len(links) >= 12:
            break
        label = " ".join(unescape(_TAGS.sub(" ", m[2])).split())
        if not label or len(label) > 180:
            continue
        old = _ID.search(m[1])
        if old:
            anchor = unescape(next(x for x in old.groups() if x))
            if not re.fullmatch(r"[\w.:-]+", anchor) or anchor in seen:
                continue
        else:
            anchor = f"section-{i}"
            while anchor in ids:
                anchor += "-a"
            ids.add(anchor)
            chunks.extend([body[start:m.start()], f'<h2 id="{anchor}"{m[1]}>{m[2]}</h2>'])
            start = m.end()
        seen.add(anchor)
        links.append(f'<li><a href="#{escape(anchor)}">{escape(label)}</a></li>')
    if len(links) < 3:
        return "", body
    title = _TITLES.get(lang, _TITLES["en"])
    return (f'<details class="guide-toc"><summary>{title}</summary><ol>{"".join(links)}</ol></details>',
            "".join(chunks) + body[start:])


def break_after_intro(body):
    """Use a complete first section or two substantive paragraphs. Never split a list."""
    from site_ads import _depth_ok
    block_start, paragraphs, section = 0, 0, False
    for part in _END.finditer(body):
        if part[0].lower() == "</h2>":
            section = True
        else:
            text = unescape(_TAGS.sub("", body[block_start:part.end()])).strip()
            if len(text) >= 55:
                paragraphs += 1
            if (section and paragraphs or paragraphs >= 2) and _depth_ok(body[:part.end()]):
                if len(body) - part.end() > 200:
                    return body[:part.end()] + AD_BREAK + body[part.end():]
                break
        block_start = part.end()
    return body


def render(p, body, notice, keypoints, topic_url):
    """Returns the article opening/body and any additional primary source for BlogPosting."""
    lang = p["lang"]
    guide = entry(p)
    contents, body = outline(body.replace(AD_BREAK, ""), lang)
    if not guide:
        intro = f'<p class="guide-lede">{escape(p["summary"])}</p>' if p.get("summary") else ""
        return intro + notice + contents + keypoints + break_after_intro(body), []
    text = guide[lang]
    label, first = ("Kurzantwort", "Erster Schritt") if lang == "de" else ("Short answer", "First step")
    publisher = "Microsoft Learn" if "learn.microsoft.com/" in guide["source"] else "Microsoft Support"
    reviewed = "Stand der Kurzantwort" if lang == "de" else "Answer last checked"
    year, month, day = REVIEW_DATE.split("-")
    shown = f"{day}.{month}.{year}" if lang == "de" else REVIEW_DATE
    href = escape(guide["source"])
    topic = guide["topic"]
    related = f'<a href="{escape(topic_url(topic))}">{_TOPICS[topic]}</a>' if topic_url(topic) else ""
    answer = (f'<section class="guide-answer"><h2>{label}</h2><p>{escape(text["answer"])}</p>'
              f'<h3>{first}</h3><p>{escape(text["step"])}</p>'
              f'<p class="guide-source"><a href="{href}">{publisher} · {escape(text["label"])}</a>{related}'
              f'<span>{reviewed} <time datetime="{REVIEW_DATE}">{shown}</time></span></p></section>')
    follow = ""
    if p.get("_next_guide"):
        slug = p["_next_guide"]
        link = f"{pfx(lang)}/community/u/mirko-p/blog/{slug}/"
        lead = "Passende Anleitung" if lang == "de" else "Related guide"
        follow = f'<p class="guide-next">{lead} · <a href="{escape(link)}">{escape(ANSWERS[slug][lang]["title"])}</a></p>'
    return (answer + notice + contents + AD_BREAK + keypoints + follow + body,
            [{"title": f'{publisher} · {text["label"]}', "url": guide["source"]}])
