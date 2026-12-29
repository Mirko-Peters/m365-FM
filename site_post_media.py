"""Use the published post's own artwork for cards and search, never a category illustration."""
from html import escape, unescape
import os
import re

import site_infographics as IG
import site_r2 as R2

_CDN = "https://img.m365.fm/"
_SRC = re.compile(r"""<img\b[^>]*?\ssrc\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))""", re.I)
_SMALL = re.compile(r"""\s(?:width|height)\s*=\s*['"]?([0-9]{1,2})(?=['"\s/>])""", re.I)
_SKIP = re.compile(r"/(?:avatars?|logos?|flags?|listen|ui|og|release-share)/|/(?:logo|avatar|favicon|og-default|pixel|spacer)[._-]", re.I)


def public_image(src):
    """Only serve our CDN or a known local mirror. Avoid icons, trackers and house banners."""
    if isinstance(src, dict):
        src = src.get("url") or src.get("src")
    if not isinstance(src, str) or not src:
        return ""
    src = unescape(src).strip()
    if src in R2.DEAD:
        return ""
    url = R2.MAP.get(src, src)
    if (not isinstance(url, str) or not url.startswith(_CDN) or url in R2.DEAD
            or _SKIP.search(url) or re.search(r"""[\s"'<>\\]|(?:^|/)\.\.?/""", url)):
        return ""
    dims = R2._dims().get(url)
    if dims and (dims[0] < 120 or dims[1] < 68):
        return ""
    return url


def article_image(markup, *, allow_episode=False):
    for tag in _SRC.finditer(markup or ""):
        sizes = _SMALL.findall(markup[tag.start():markup.find(">", tag.end()) + 1])
        if any(int(n) < 68 for n in sizes):
            continue
        src = next(x for x in tag.groups() if x)
        url = episode_image(src) if allow_episode else public_image(src)
        if url:
            return url
    return ""


def source_image(post):
    """Prefer a published header, then the post's explicit thumbnail and first usable illustration."""
    for key in ("cover", "thumb", "image"):
        if url := public_image(post.get(key)):
            return url
    if markup := post.get("html"):
        if url := article_image(markup, allow_episode=True):
            return url
    images = post.get("images") or ()
    for image in images if isinstance(images, (list, tuple)) else (images,):
        if url := public_image(image):
            return url
    if "{{img|" in (post.get("body") or ""):
        from site_learn import wiki_images
        for image in wiki_images(post["body"]):
            if url := public_image(image):
                return url
    return ""


def share_origin(post):
    """Keep translated cards aligned with the article's actual og:image."""
    import site_guides
    from site_i18n import pfx
    locale = "en" if post.get("tr_of") and not site_guides.entry(post) else post.get("lang") or "en"
    return f'{pfx(locale)}/community/u/{post["handle"]}/blog/{post["slug"]}/'


def post_image(post):
    # The same gate as site_blog.build. Do not expose unpublished infographics.
    slug, lang = post["slug"], post.get("lang") or "en"
    if post.get("legacy") or (post.get("handle") == "mirko-p" and (post.get("html") or post.get("has_html"))):
        if (hero := IG.get("blog", slug, lang)) and (url := public_image(hero[0]["u"])):
            return url
    if url := episode_image(post.get("post_thumb")) or source_image(post):
        return url
    # Published articles also have a per-post Open Graph card. Unlisted
    # translations, arbitrary URLs and the generic og-default are not artwork.
    if (post.get("published") and post.get("handle") and
            (post.get("tr_index") if post.get("tr_of") else not (post.get("ai_tr") or post.get("src_lang")))):
        og = os.environ.get("OG_BASE", _CDN + "og")
        if og == _CDN + "og":
            return og + share_origin(post).rstrip("/") + ".png"
    return ""


def episode_image(url):
    import site_spreaker_img as spreaker
    if isinstance(url, str) and spreaker.is_spreaker(url):
        return spreaker.variant(url, 320)
    return public_image(url)


def thumbnail(url):
    if not url:
        return ""
    return (f'<img class="hub-pic" src="{escape(url, quote=True)}" alt="" width="256" height="144" '
            'loading="lazy" decoding="async" referrerpolicy="no-referrer">')
