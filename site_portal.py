"""Shared, server-rendered front page. No content or search requires a UI library."""
from html import escape as esc
from datetime import date
from hashlib import sha256
import json
from pathlib import Path
from urllib.parse import urlencode

from site_i18n import pfx
import site_search

UI = json.loads((Path(__file__).parent / "data/home_i18n.json").read_text("utf-8"))
ART = ("find-guide",)


def publication_date(value, lang):
    """Localize the visible day without changing ISO dates in markup and sorting."""
    try:
        day = date.fromisoformat(value)
    except (ValueError, TypeError):
        return esc(value or "")
    text = day.isoformat()
    if lang in ("de", "pl", "ru", "uk", "he"):
        text = f"{day:%d.%m.%Y}"
    elif lang == "en":
        month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()[day.month - 1]
        text = f"{month} {day.day}, {day.year}"
    elif lang in ("fr", "it", "es", "pt", "id", "ar"):
        text = f"{day:%d/%m/%Y}"
    elif lang == "nl":
        text = f"{day:%d-%m-%Y}"
    elif lang == "ja":
        text = f"{day.year}年{day.month}月{day.day}日"
    elif lang == "ko":
        text = f"{day.year}년 {day.month}월 {day.day}일"
    return f'<time datetime="{day.isoformat()}">{text}</time>'


def illustrations():
    for name in ART:
        path = Path(__file__).parent / "assets" / (name + ".svg")
        version = sha256(path.read_bytes()).hexdigest()[:12]
        yield f"ui/portal/{name}.{version}.svg", path


def cdn_css(css):
    """Public releases use the site's own image CDN, previews use the source SVGs."""
    for key, path in illustrations():
        css = css.replace("/assets/" + path.name, "https://img.m365.fm/" + key)
    return css


SOLUTIONS = (
    ("blocked", "fixing-aadsts53003-blocked-by-conditional-access-in-microsoft-365-and-azure", "AADSTS53003",
     '<path d="M12 2 3.8 5v6.2C3.8 16 7 19.8 12 22c5-2.2 8.2-6 8.2-10.8V5Z"/><path d="m8.6 12 2.2 2.2 4.7-5"/>'),
    ("passkey", "troubleshooting-passkey-login-fails-complete-guide-for-microsoft-and-beyond", "Passkeys",
     '<path d="M15.5 2a6.5 6.5 0 0 0-6 9L2 18.5V22h4v-3h3v-3l3.6-2a6.5 6.5 0 1 0 2.9-12Z"/><circle cx="17" cy="7" r="1"/>'),
    ("webinar", "teams-webinars-explained-the-complete-guide-for-microsoft-teams", "Teams",
     '<rect x="2" y="5" width="13.5" height="14" rx="3"/><path d="m15.5 10 5.3-3.1a.8.8 0 0 1 1.2.7v8.8a.8.8 0 0 1-1.2.7L15.5 14"/>'),
)
TOPICS = (("copilot", "Microsoft 365 Copilot"), ("teams", "Teams"), ("sharepoint", "SharePoint"),
          ("entra-id", "Entra ID"), ("onedrive", "OneDrive"), ("azure", "Azure"),
          ("power-platform", "Power Platform"), ("exchange-online", "Exchange Online"))
SEARCH = '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5.5 5.5"/>'


def icon(shape, size=24):
    return (f'<svg aria-hidden="true" focusable="false" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" '
            f'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{shape}</svg>')


def solution_targets(base, lang, posts):
    targets = {(p.get("lang", "en"), p["slug"]) for p in posts if p.get("handle") == "mirko-p"}
    for kind, slug, term, shape in SOLUTIONS:
        target = next((lg for lg in (lang, "en") if (lg, slug) in targets), None)
        url = f"{base}{pfx(target)}/community/u/mirko-p/blog/{slug}/" if target else ""
        yield kind, term, shape, target, url


def collection(base, lang, title, description, posts):
    """Keep the homepage schema in sync with its three visible quick links."""
    home = base + pfx(lang) + "/"
    page = {"@context": "https://schema.org", "@type": "CollectionPage", "@id": home + "#page",
            "url": home, "name": title, "description": description, "inLanguage": lang,
            "isPartOf": {"@id": home + "#website"}}
    rows = []
    for kind, term, _, _, url in solution_targets(base, lang, posts):
        if url:
            label = (term + " " if kind == "blocked" else "") + UI[lang][kind]
            rows.append({"@type": "ListItem", "position": len(rows) + 1, "url": url, "name": label})
    if rows:
        page["mainEntity"] = {"@type": "ItemList", "name": UI[lang]["solutions"],
                              "numberOfItems": len(rows), "itemListElement": rows}
    return page


def intro(base, lang, posts, lang_names=None):
    t = UI[lang]
    home = base + pfx(lang) + "/"
    search = site_search.ui(lang)[2]
    title = esc(t["help"]).replace("Microsoft 365", '<em dir="ltr">Microsoft 365</em>')
    links = []
    for kind, term, shape, target, article in solution_targets(base, lang, posts):
        query = home + "search/?" + urlencode({"q": term})
        foreign = target and target != lang
        url = article or query
        code = '<bdi>AADSTS53003</bdi><br>' if kind == "blocked" else ""
        note = ' <small lang="en">(EN)</small>' if foreign else ""
        hint = ' hreflang="en"' if foreign else ""
        links.append(f'<a class="solve-{kind}" href="{url}"{hint}><span>{icon(shape, 28)}</span>'
                     f'<strong>{code}{esc(t[kind])}{note}</strong><i aria-hidden="true">→</i></a>')
    return f"""<section class="help"><div class="wrap"><div class="help-content">
<h1>{title}</h1>
<form role="search" method="get" action="{home}search/" class="help-search"><div class="help-input">
<label for="help-q" class="sr-only">{esc(t["prompt"])}</label>{icon(SEARCH)}
<input type="search" id="help-q" name="q" dir="auto" placeholder="{esc(t["prompt"])}" required minlength="2" maxlength="100" enterkeyhint="search" autocomplete="off">
<button aria-label="{esc(search)}" type="submit"><span>{esc(search)}</span>{icon(SEARCH)}</button></div>
{site_search.facet_controls(lang, lang_names)}</form>
{site_search.trend_links(base, lang, posts)}</div>
<div class="help-art" aria-hidden="true"></div></div></section>
<section class="wrap solutions"><h2>{esc(t["solutions"])}</h2><div class="solve">{"".join(links)}</div></section>"""


def topic_links(base, lang):
    from site_entmatch import url_in
    from site_learn import ENTS
    link = url_in(base, lang)
    return "".join(f'<a class="chip" href="{esc(link(key))}">{esc(label)}</a>' for key, label in TOPICS if key in ENTS)


def topic_section(base, lang):
    """Keep canonical topic destinations reachable even without search JavaScript."""
    links = topic_links(base, lang)
    if not links:
        return ""
    return (f'<section class="topic-links"><h2>{esc(UI[lang]["sec_topics"])}</h2>'
            f'<div class="chips">{links}</div></section>')


def news(base, lang, content):
    t = UI[lang]
    return (f'<section class="wrap latest" id="latest"><div class="latest-title"><h2>{esc(t["latest"])}</h2>'
            f'<a href="{base}{pfx(lang)}/community/blog/">{esc(t["posts"])} <i aria-hidden="true">→</i></a></div>'
            f'{content}</section>')


def community(base, lang, n_langs, youtube):
    t = UI[lang]
    home = base + pfx(lang)
    return (topic_section(base, lang) +
            f'<section><h2>{esc(t["h1a"])} <em>{esc(t["h1b"])}</em></h2><p>{esc(t["lede"].format(n=n_langs))}</p>'
            f'<div class="btns"><a class="btn main" href="{home}/community/">{esc(t["join"])}</a>'
            f'<a class="btn" href="#languages">{esc(t["choose"])}</a>'
            f'<a class="btn" href="{esc(youtube)}">{esc(t["youtube"])}</a></div></section>')
