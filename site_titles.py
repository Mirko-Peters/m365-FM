"""Distinguish search listings without changing canonical URLs or the article heading."""
from html import unescape
import re
from urllib.parse import urlsplit

# Different articles with the same imported headline. Each promise follows
# the corresponding article's sections. Never manufacture a numbered variant.
EDGE = "overcoming-the-latency-wall-why-your-cloud-strategy-needs-the-edge"
LEGAL = "ediscovery-complete-guide-for-legal-teams"
FOCUS = {
    "en": {
        LEGAL: "Microsoft Purview eDiscovery for legal teams and the EDRM",
        "what-is-microsoft-entra-tenant-governance": "What is Microsoft Entra tenant governance?",
        EDGE + "-1": "Edge computing for low-latency cloud workloads",
        EDGE + "-2": "How cloud latency affects business performance",
        "decoding-the-cross-tenant-domino-effect-in-microsoft-entra-b2b-1": "Cross-tenant access in Microsoft Entra B2B",
        "mastering-data-sovereignty-with-private-lora-in-enterprise-ai-1": "Private LoRA for secure enterprise AI",
        "how-to-secure-microsoft-365-copilot-1": "Microsoft 365 Copilot security and compliance",
        "why-report-only-differs-from-enforced-in-content-security-policy-1": "CSP reporting with Report-URI and Report-To",
        "copilot-and-information-protection-strategy-for-microsoft-366": "Protect Microsoft 365 data before deploying Copilot",
        "site-structure-case-studies-best-practices-and-real-world-examples-1": "Site structure for case studies and customer stories",
    },
    "de": {
        LEGAL: "Microsoft Purview eDiscovery für Rechtsteams und das EDRM",
        EDGE + "-1": "Edge Computing für Cloud-Anwendungen mit geringer Latenz",
        EDGE + "-2": "Wie sich Cloud-Latenz auf Geschäftsprozesse auswirkt",
    },
}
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
            title = FOCUS.get(lang, {}).get(slug, title)
        if re.search(r"/live/[^/]+/$", path) and not re.search(r"\bvideo\b", title, re.I):
            title = labelled(title, "Video")
        if "/community/events/" in path or "/entity/ppa-" in path:
            day = _DAY.search(slug)
            if day:
                y, m, d = day.groups()
                title = labelled(title, ("Event " if "/community/" in path else "") + f"{d}.{m}.{y}")
        old = self.items.get(path)
        if old:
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
