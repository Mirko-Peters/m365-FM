"""Company account entry, public answers and matching Organization data."""
from html import escape as esc
import json
from pathlib import Path
import re
from urllib.parse import urlsplit, urlencode

import site_assets as SA
from site_community_page import privacy_url
from site_legal import CONTACT_EMAIL

FIELDS = json.loads((Path(__file__).parent / "data/provider_fields.json").read_text("utf-8"))
LABELS = {
    "services": ("Leistungen", "Services"),
    "products": ("Produkte", "Products"),
    "clients": ("Kunden", "Clients"),
    "delivery": ("Zusammenarbeit", "Delivery"),
    "languages": ("Sprachen", "Languages"),
}
CTA = {
    "de": "Firmenprofil kostenlos pflegen", "en": "Manage your company profile for free",
    "ar": "أدِر ملف شركتك مجانًا", "es": "Gestiona gratis el perfil de tu empresa",
    "fr": "Gérer gratuitement votre fiche d’entreprise", "he": "ניהול פרופיל החברה בחינם",
    "id": "Kelola profil perusahaan secara gratis", "it": "Gestisci gratis il profilo aziendale",
    "ja": "企業プロフィールを無料で管理", "ko": "무료로 회사 프로필 관리",
    "nl": "Gratis je bedrijfsprofiel beheren", "pl": "Zarządzaj profilem firmy bezpłatnie",
    "pt": "Gerir o perfil da sua empresa gratuitamente", "ru": "Управлять профилем компании бесплатно",
    "uk": "Керуйте профілем компанії безкоштовно",
}


def url(base, lang, handle="", entity=""):
    dest = base.rstrip("/") + ("/de/anbieter/" if lang == "de" else "/providers/")
    if re.fullmatch(r"[a-z0-9][a-z0-9-]{2,29}", handle or ""):
        return dest + "?" + urlencode({"company": handle})
    if re.fullmatch(r"[a-z0-9][a-z0-9-]{1,47}", entity or ""):
        return dest + "?" + urlencode({"entity": entity})
    return dest


def link(base, lang, handle="", entity="", primary=False):
    href = esc(url(base, lang, handle, entity))
    label = CTA.get(lang, CTA["en"])
    cls = "btn main" if primary else "btn"
    return f'<a class="{cls}" href="{href}" rel="nofollow">{esc(label)}</a>'


def _published(o):
    # This intentionally accepts only the public output of publishedProvider.
    # Neither UI drafts nor member/claim records have a fallback path here.
    p = o.get("provider")
    if not (o.get("public") and o.get("claimed") and o.get("eid_ok") and isinstance(p, dict)):
        return {}
    out = {"domain_verified": p.get("domain_verified") is True}
    for key, spec in FIELDS.items():
        choices = p.get(key)
        out[key] = [v for v in spec["options"] if isinstance(choices, list) and v in choices]
    if isinstance(p.get("regions"), str):
        out["regions"] = p["regions"].strip()[:180]
    if isinstance(p.get("contact"), str) and len(p["contact"]) <= 300:
        try:
            u, website = urlsplit(p["contact"]), urlsplit(o.get("website") or "")
            host = (website.hostname or "").removeprefix("www.")
            if (website.scheme == u.scheme == "https" and "." in host and u.hostname and
                    (u.hostname == host or u.hostname.endswith("." + host)) and
                    not any((u.username, u.password, u.query, u.fragment, "\\" in p["contact"]))):
                out["contact"] = p["contact"]
        except (ValueError, TypeError):
            pass
    return out


def _labels(p, key, ix):
    return [FIELDS[key]["options"][v][ix] for v in p.get(key, [])]


def public_html(o, lang):
    p = _published(o)
    if not p:
        return ""
    ix = 0 if lang == "de" else 1
    rows = [(LABELS[key][ix], ", ".join(_labels(p, key, ix))) for key in FIELDS if p.get(key)]
    if p.get("regions"):
        rows.append((("Regionen", "Regions")[ix], p["regions"]))
    parts = []
    if p.get("domain_verified"):
        msg = ("Firmendomain per E-Mail bestätigt", "Company domain verified by email")[ix]
        parts.append(f'<p><span class="mb-tag">✓ {msg}</span></p>')
    if rows:
        title = ("Leistungen und Zusammenarbeit", "Services and delivery")[ix]
        origin = ("Angaben des Unternehmens", "Information provided by the company")[ix]
        parts.append(f'<h2>{title}</h2><table class="mb-facts"><caption>{origin}</caption><tbody>')
        parts.extend(f'<tr><th scope="row">{esc(label)}</th><td>{esc(value)}</td></tr>' for label, value in rows)
        parts.append("</tbody></table>")
    if p.get("contact"):
        label = ("Firma kontaktieren", "Contact company")[ix]
        parts.append(f'<p><a class="btn main" href="{esc(p["contact"])}" rel="noopener noreferrer nofollow ugc">{label}</a></p>')
    if not parts:
        return ""
    return f'<div class="provider-public" lang="{"de" if ix == 0 else "en"}" dir="ltr">{"".join(parts)}</div>'


def public_ld(node, o, lang="en"):
    p = _published(o)
    if not p:
        return
    ix = 0 if lang == "de" else 1
    # Site search indexes keywords on the company's own Organization node.
    # Use only the same published, localised labels shown in the public table.
    tags = _labels(p, "products", ix) + _labels(p, "services", ix)
    if tags:
        node["keywords"] = list(dict.fromkeys(tags))
    if p.get("regions"):
        node["areaServed"] = p["regions"]
    if p.get("products"):
        node.setdefault("knowsAbout", []).extend(_labels(p, "products", ix))
    if p.get("services"):
        node["makesOffer"] = [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": label}}
                              for label in _labels(p, "services", ix)]
    if p.get("contact"):
        node["contactPoint"] = {"@type": "ContactPoint", "url": p["contact"],
                                "contactType": "customer service", **({"availableLanguage": p["languages"]} if p["languages"] else {})}


# A decorative business card, not a company logo or an earned verification badge.
ART = """<svg class="pv-art" viewBox="0 0 310 184" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="pv-back" x2=".24" y2="1"><stop stop-color="#98dcff"/><stop offset="1" stop-color="#0951d7"/></linearGradient>
<linearGradient id="pv-top" x2=".4" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#daeaff"/></linearGradient>
<linearGradient id="pv-tick" x2=".3" y2="1"><stop stop-color="#53edda"/><stop offset=".6" stop-color="#00a698"/><stop offset="1" stop-color="#00716e"/></linearGradient>
<pattern id="pv-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#4187ee" opacity=".45"/></pattern>
<filter id="pv-shadow" x="-.4" y="-.4" width="1.9" height="2"><feDropShadow dx="3" dy="10" stdDeviation="7" flood-color="#074cbb" flood-opacity=".28"/></filter>
</defs>
<path d="M194 4h104v95H194zM8 80h80v86H8z" fill="url(#pv-dots)"/>
<g filter="url(#pv-shadow)"><rect x="68" y="24" width="201" height="114" rx="14" fill="url(#pv-back)" stroke="white" transform="rotate(10 169 81)"/>
<g transform="rotate(-6 135 93)"><rect x="31" y="35" rx="14" width="209" height="121" fill="#629eeb"/>
<rect x="31" y="31" rx="14" width="209" height="120" fill="url(#pv-top)" stroke="white" stroke-width="2"/>
<rect x="48" y="49" width="65" height="66" rx="14" fill="url(#pv-back)"/>
<path d="M65 100V66h20v34m0-23h11v23M60 100h41M72 75h6m-6 8h6m-6 8h6" stroke="white" stroke-width="4" stroke-linecap="round" fill="none" stroke-linejoin="round"/>
<path d="M133 65h75" stroke="#2264ce" stroke-width="10" stroke-linecap="round"/>
<path d="M133 86h51m-51 15h64M54 132h95" stroke="#94baf2" stroke-width="7" stroke-linecap="round"/></g>
<circle cx="230" cy="119" r="40" fill="#006664"/><circle cx="230" cy="114" r="40" fill="url(#pv-tick)" stroke="#d7fffc" stroke-width="2"/>
<path d="m211 115 13 13 25-28" stroke="white" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="9"/></g></svg>"""


_PROOF_SCRIPT = r"""<script>(function(){
  function capture(event) {
    if (!location.hash.startsWith("#verify=")) return;
    var match=/^#verify=([\w-]{43})$/.exec(location.hash);
    var handle=new URLSearchParams(location.search).get("company");
    history.replaceState(null,"",location.pathname+location.search);
    if (event) event.stopImmediatePropagation();
    window.pvLinkError="";
    try {
      if (!handle || !/^[a-z0-9][a-z0-9-]{2,29}$/.test(handle)) {
        window.pvLinkError="invalid_token";
      } else if (!match) {
        sessionStorage.removeItem("pv.proof."+handle);
        window.pvLinkError="invalid_token";
      } else {
        sessionStorage.setItem("pv.proof."+handle,JSON.stringify([match[1],Date.now()]));
      }
    } catch (e) { window.pvLinkError="storage"; }
    if (event) window.dispatchEvent(new Event("pv-proof-change"));
  }
  capture();
  window.addEventListener("hashchange", capture, true);
})();</script>"""


def build(g):
    base = g["BASE"]
    for lang in ("de", "en"):
        de = lang == "de"
        entry = url(base, lang)
        current = entry[len(base):].strip("/")
        company_root = base + ("/de/community/" if de else "/community/")
        title = "Anbieterbereich" if de else "Provider portal"
        desc = ("Melde dich bei M365.FM an, bestätige deine Firmendomain und pflege dein kostenloses Firmenprofil."
                if de else "Sign in to M365.FM, verify your company domain and manage your free company profile.")
        info = {
            "lang": lang, "api": g["api"], "community": company_root, "entry": entry, "fields": FIELDS,
            "labels": {k: v[0 if de else 1] for k, v in LABELS.items()}, "support": CONTACT_EMAIL,
            "privacy": privacy_url(base, lang)
        }
        config = json.dumps(info, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
        company_label = "Firmenverzeichnis" if de else "Company directory"
        loading = "Anmeldung wird geprüft …" if de else "Checking sign-in …"
        disabled = ("Bitte aktiviere JavaScript, um dich anzumelden und dein Profil zu bearbeiten."
                    if de else "Please enable JavaScript to sign in and edit your profile.")
        # The site-wide page wrapper assigns the skip link's main ID.
        html = (f'{g["header"](lang, "")}<main class="pv"><div class="pv-width">'
                f'<nav class="pv-nav" aria-label="{"Bereich" if de else "Section"}"><a href="{company_root}companies/">'
                f'<span aria-hidden="true">←</span> {company_label}</a><div id="pv-account"></div></nav>'
                f'<div id="pv-status" tabindex="-1" role="status" aria-live="polite"></div>'
                f'<div id="pv-alert" tabindex="-1" role="alert"></div>'
                f'<div id="provider-portal"><h1>{title}</h1><p>{loading}</p></div>'
                f'<noscript>{disabled}</noscript><template id="pv-art">{ART}</template>'
                f'<script type="application/json" id="pv-config">{config}</script>'
                f'{g["community_tags"](lang)}<script defer src="{base}{SA.path("provider.js")}"></script>'
                f'</div></main>{g["footer"](lang)}')
        # Remove fragments before any analytics/share scripts. OAuth receives
        # only the canonical path and a public company handle. No GET redeems a link.
        head = (f'<meta name="referrer" content="no-referrer"><link rel="stylesheet" href="{base}{SA.path("provider.css")}">'
                + _PROOF_SCRIPT)
        g["write"](current + "/index.html", g["page"](lang, title + " – M365.FM", desc, entry, html, noindex=True,
                   og_type="website", share=False, extra_head=head))
