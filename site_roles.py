"""Sichtbare Rollen-Abzeichen fuer Redaktion und Moderation (Editor, Moderator): farbiger Ring um das Profilbild mit kleinem Symbol,
Chip neben dem Namen mit Tooltip und Link zur Erklaerseite /rollen/, Rolle im Person-JSON-LD. Eine Stelle fuer alle Orte, an denen Personen
erscheinen (Profil, Autorenkasten, Mitglieder- und Teamlisten, Event-Speaker); das Skript assets/page.js nutzt dieselben Texte fuer Kommentare."""
from html import escape as esc

ROLES = ("editor", "moderator")
_BY_HANDLE = {}
_SCOPE = {}   # Profil-Handle -> Themen-IDs eines Fach-Editors
SUBJ = {"en": "Subject editor for", "de": "Fach-Editor für", "es": "Editor especializado en", "fr": "Éditeur spécialisé en", "it": "Editor specializzato in", "pt": "Editor especializado em", "nl": "Vakeditor voor", "pl": "Redaktor tematyczny:", "id": "Editor spesialis untuk", "ru": "Редактор по темам:", "uk": "Редактор за темами:", "ar": "محرر متخصص في", "he": "עורך תחום:", "ja": "専門エディター:", "ko": "전문 에디터:"}   # Profil-Handle -> "editor" | "moderator" (vom Seitenbau mit den Profildaten gefuellt)

# Chip-Name bleibt in jeder Sprache gleich (Eigenname der Rolle), Tooltip und Beschreibung je Sprache.
TT = {
    "en": {"editor": "Editor: reviews and improves content on M365.FM", "moderator": "Moderator: keeps comments and answers respectful", "more": "What do these roles mean?", "title": "Editors and moderators at M365.FM"},
    "de": {"editor": "Editor: prüft und verbessert Inhalte auf M365.FM", "moderator": "Moderator: sorgt für respektvolle Kommentare und Antworten", "more": "Was bedeuten diese Rollen?", "title": "Editoren und Moderatoren bei M365.FM"},
    "es": {"editor": "Editor: revisa y mejora los contenidos de M365.FM", "moderator": "Moderador: cuida que los comentarios y respuestas sean respetuosos", "more": "¿Qué significan estos roles?", "title": "Editores y moderadores en M365.FM"},
    "fr": {"editor": "Éditeur : relit et améliore les contenus de M365.FM", "moderator": "Modérateur : veille au respect dans les commentaires et réponses", "more": "Que signifient ces rôles ?", "title": "Éditeurs et modérateurs sur M365.FM"},
    "it": {"editor": "Editor: controlla e migliora i contenuti di M365.FM", "moderator": "Moderatore: cura il rispetto in commenti e risposte", "more": "Cosa significano questi ruoli?", "title": "Editor e moderatori su M365.FM"},
    "pt": {"editor": "Editor: revê e melhora os conteúdos do M365.FM", "moderator": "Moderador: zela por comentários e respostas respeitosos", "more": "O que significam estes papéis?", "title": "Editores e moderadores no M365.FM"},
    "nl": {"editor": "Editor: controleert en verbetert content op M365.FM", "moderator": "Moderator: bewaakt respectvolle reacties en antwoorden", "more": "Wat betekenen deze rollen?", "title": "Editors en moderators bij M365.FM"},
    "pl": {"editor": "Redaktor: sprawdza i poprawia treści w M365.FM", "moderator": "Moderator: dba o uprzejme komentarze i odpowiedzi", "more": "Co oznaczają te role?", "title": "Redaktorzy i moderatorzy w M365.FM"},
    "id": {"editor": "Editor: memeriksa dan memperbaiki konten di M365.FM", "moderator": "Moderator: menjaga komentar dan jawaban tetap sopan", "more": "Apa arti peran ini?", "title": "Editor dan moderator di M365.FM"},
    "ru": {"editor": "Редактор: проверяет и улучшает материалы M365.FM", "moderator": "Модератор: следит за уважительными комментариями и ответами", "more": "Что означают эти роли?", "title": "Редакторы и модераторы M365.FM"},
    "uk": {"editor": "Редактор: перевіряє й покращує матеріали M365.FM", "moderator": "Модератор: стежить за шанобливими коментарями та відповідями", "more": "Що означають ці ролі?", "title": "Редактори й модератори M365.FM"},
    "ar": {"editor": "محرر: يراجع محتوى M365.FM ويحسّنه", "moderator": "مشرف: يحافظ على احترام التعليقات والإجابات", "more": "ماذا تعني هذه الأدوار؟", "title": "المحررون والمشرفون في M365.FM"},
    "he": {"editor": "עורך: בודק ומשפר תוכן ב-M365.FM", "moderator": "מנחה: שומר על תגובות ותשובות מכבדות", "more": "מה משמעות התפקידים?", "title": "עורכים ומנחים ב-M365.FM"},
    "ja": {"editor": "エディター: M365.FM のコンテンツを確認・改善します", "moderator": "モデレーター: コメントや回答が丁寧に保たれるよう見守ります", "more": "これらの役割について", "title": "M365.FM のエディターとモデレーター"},
    "ko": {"editor": "에디터: M365.FM 콘텐츠를 검토하고 개선합니다", "moderator": "모더레이터: 댓글과 답변이 정중하게 유지되도록 돕습니다", "more": "이 역할은 무엇인가요?", "title": "M365.FM 에디터와 모더레이터"},
}
NAME = {"editor": "Editor", "moderator": "Moderator"}
# Symbole als Inline-SVG: Stift (Editor), Schild (Moderator); dekorativ, der Name steckt im aria-label des Umschlags
ICON = {
    "editor": '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    "moderator": '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3zm-1 14-3.5-3.5 1.4-1.4L11 13.2l4.1-4.1 1.4 1.4L11 16z"/></svg>',
}
CSS = (":root{--role-editor:var(--ac);--role-mod:#0f766e}@media (prefers-color-scheme:dark){:root{--role-mod:#2dd4bf}}:root[data-theme=dark]{--role-mod:#2dd4bf}:root[data-theme=light]{--role-mod:#0f766e}"
       ".rav{position:relative;display:inline-block;padding:3px;border-radius:50%;line-height:0;vertical-align:middle;background:var(--role-editor);animation:rshine 1.4s ease-out 1}.rav-moderator{background:var(--role-mod)}"
       ".rav>img{border-radius:50%;display:block;border:2px solid var(--bg);box-sizing:border-box}"
       ".rav-i{position:absolute;inset-inline-end:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;background:var(--role-editor);color:#fff;border:2px solid var(--bg);display:flex;align-items:center;justify-content:center}.rav-moderator .rav-i{background:var(--role-mod)}"
       ".rav-s{padding:2px}.rav-s .rav-i{width:15px;height:15px;inset-inline-end:-3px;bottom:-3px;border-width:1.5px}.rav-s .rav-i svg{width:9px;height:9px}"
       ".rchip{display:inline-flex;align-items:center;gap:.3em;font:600 .72rem/1.5 inherit;padding:0 .6em;border-radius:1em;background:var(--role-editor);color:#fff;text-decoration:none;vertical-align:middle;margin-inline-start:.4em;white-space:nowrap}.rchip-moderator{background:var(--role-mod)}"
       ".rchip:hover,.rchip:focus-visible{text-decoration:underline}"
       "@keyframes rshine{from{filter:brightness(1.7) saturate(1.4)}to{filter:none}}@media (prefers-reduced-motion:reduce){.rav{animation:none}}")


def set_people(people):
    """Rollen aus dem Profil-Export merken (nur Editor und Moderator, nichts anderes wird sichtbar)."""
    _BY_HANDLE.clear(); _SCOPE.clear()
    for p in people or []:
        r = role_of(p)
        if r and p.get("handle"):
            _BY_HANDLE[p["handle"]] = r
            if r == "editor" and p.get("scope"):
                _SCOPE[p["handle"]] = [e for e in p["scope"] if isinstance(e, str)]


def role_of(x):
    r = (x or {}).get("role")
    return r if r in ROLES else ""


def role_for(handle):
    return _BY_HANDLE.get(handle, "")


def _t(lang):
    return TT.get(lang) or TT["en"]


def pfx_for(lang):
    return "" if lang == "en" else lang + "/"


def about_url(BASE, lang):
    return f"{BASE}/rollen/" if lang == "en" else f"{BASE}/{lang}/rollen/"


def scope_names(scope):
    """Themen-IDs -> Namen (Entitaeten, falls geladen), sonst die IDs."""
    try:
        from site_learn import ENTS
    except Exception:
        ENTS = {}
    return [ENTS[e]["name"] if e in ENTS and isinstance(ENTS[e], dict) and ENTS[e].get("name") else e for e in scope or []]


def tooltip(lang, role, scope=None):
    t = _t(lang)
    if role == "editor" and scope:
        return f'{SUBJ.get(lang) or SUBJ["en"]} {", ".join(scope_names(scope))}'
    return t[role]


def chip(BASE, lang, role, scope=None):
    """Chip 'Editor'/'Moderator' neben dem Namen: Tooltip (title) und Link zur Erklaerung; Fach-Editor: Tooltip nennt die Themen."""
    if role not in ROLES:
        return ""
    t = dict(_t(lang)); t[role] = tooltip(lang, role, scope)
    return (f'<a class="rchip rchip-{role}" href="{about_url(BASE, lang)}#{role}" title="{esc(t[role])}" data-role="{role}">{ICON[role]}<span>{NAME[role]}</span>'
            f'<span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> – {esc(t[role])}</span></a>')


def avatar(img_html, role, lang="en", small=False):
    """Ring + Symbol um ein fertiges <img>-Tag (ohne eigenes Float): Rollen-Name als Textalternative."""
    if role not in ROLES or not img_html:
        return img_html
    return (f'<span class="rav rav-{role}{" rav-s" if small else ""}" role="group" aria-label="{NAME[role]}">{img_html}'
            f'<span class="rav-i" role="img" aria-label="{NAME[role]}">{ICON[role]}</span></span>')


def chip_for(BASE, lang, handle):
    return chip(BASE, lang, role_for(handle), _SCOPE.get(handle))


def ld_role(BASE, role):
    """Rolle bei M365.FM fuer das Person-JSON-LD (memberOf mit roleName); der Organisationsknoten /#org bleibt unveraendert."""
    return {"@type": "OrganizationRole", "memberOf": {"@id": f"{BASE}/#org"}, "roleName": NAME[role]} if role in ROLES else None


def add_to_person_ld(BASE, node, role):
    """Haengt die Rolle an memberOf an, ohne bestehende Eintraege (Microsoft-Programme) oder hasOccupation zu ueberschreiben."""
    r = ld_role(BASE, role)
    if not r:
        return node
    cur = node.get("memberOf")
    node["memberOf"] = (cur if isinstance(cur, list) else [cur] if cur else []) + [r]
    return node


def js_cfg(BASE, lang):
    """Texte und Link fuer die Chips in Kommentaren und Bestenlisten (assets/community.js); dieselben Quellen wie die statischen Seiten."""
    t = _t(lang)
    return {"editor": t["editor"], "moderator": t["moderator"], "subject": SUBJ.get(lang) or SUBJ["en"], "url": about_url(BASE, lang)}


# Public explanations are separate from the compact badge tooltips. The two
# visible answers also supply the description in search and shared links.
ABOUT_UPDATED = "2026-12-28"
ABOUT = {
    "en": ("The pencil next to a name identifies someone who reviews and improves articles.",
           "The shield marks a moderator who keeps comments and replies respectful.",
           "For a subject editor, the badge tooltip also lists the topics they cover."),
    "de": ("Der Stift neben einem Namen zeigt, wer Beiträge prüft und verbessert.",
           "Das Schild zeigt, wer in Kommentaren und Antworten auf einen respektvollen Ton achtet.",
           "Bei Fachredakteuren nennt der Hinweis am Abzeichen auch die Themen, für die sie zuständig sind."),
    "es": ("El lápiz junto al nombre indica quién revisa y mejora los artículos.",
           "El escudo identifica a quien vela por el respeto en los comentarios y las respuestas.",
           "Si el editor se especializa en un área, la información de la insignia muestra los temas que cubre."),
    "fr": ("Le crayon à côté du nom indique qui relit et améliore les articles.",
           "Le bouclier désigne la personne qui veille au respect dans les commentaires et les réponses.",
           "Pour les spécialistes, l’infobulle du badge précise aussi les sujets dont ils s’occupent."),
    "it": ("La matita accanto al nome indica chi rivede e migliora gli articoli.",
           "Lo scudo identifica chi vigila sul rispetto reciproco nei commenti e nelle risposte.",
           "Per chi cura un settore specifico, il suggerimento sul badge indica anche gli argomenti trattati."),
    "pt": ("O lápis ao lado do nome indica quem revisa e melhora os artigos.",
           "O escudo identifica quem zela pelo respeito nos comentários e nas respostas.",
           "No caso de editores especializados, a dica do selo também mostra os temas pelos quais são responsáveis."),
    "nl": ("Het potlood naast een naam laat zien wie artikelen nakijkt en verbetert.",
           "Aan het schild herken je wie erop let dat reacties en antwoorden respectvol blijven.",
           "Bij vakredacteuren vermeldt de uitleg bij de badge ook voor welke onderwerpen ze verantwoordelijk zijn."),
    "pl": ("Ołówek przy nazwisku wskazuje osobę, która sprawdza i poprawia artykuły.",
           "Tarcza oznacza osobę dbającą o wzajemny szacunek w komentarzach i odpowiedziach.",
           "W przypadku redaktorów tematycznych podpowiedź przy odznace zawiera też listę ich tematów."),
    "id": ("Ikon pensil di samping nama menunjukkan siapa yang meninjau dan memperbaiki artikel.",
           "Ikon perisai menandai moderator yang menjaga kesantunan diskusi.",
           "Untuk editor bidang tertentu, keterangan lencana juga mencantumkan topik yang mereka tangani."),
    "ru": ("Карандаш рядом с именем указывает на того, кто проверяет и улучшает статьи.",
           "Щитом отмечены те, кто следит за вежливостью в комментариях и ответах.",
           "У профильных редакторов в подсказке значка также указаны темы, за которые они отвечают."),
    "uk": ("Олівець біля імені вказує, хто перевіряє та вдосконалює статті.",
           "Щитом позначено тих, хто дбає про взаємоповагу в коментарях і відповідях.",
           "Для профільних редакторів у підказці до значка також зазначено теми, за які вони відповідають."),
    "ar": ("يشير رمز القلم بجوار الاسم إلى من يراجع المقالات ويحسّنها.",
           "يشير الدرع إلى من يحرص على الاحترام المتبادل في التعليقات والردود.",
           "توضّح تلميحات شارات المحررين المتخصصين أيضًا الموضوعات التي يشرفون عليها."),
    "he": ("סמל העיפרון ליד השם מציין מי בודק ומשפר את המאמרים.",
           "סמל המגן מציין מי מקפיד על שיח מכבד בתגובות ובתשובות.",
           "אצל עורכים המתמחים בתחום מסוים, ההסבר שמופיע על התג מציג גם את הנושאים שבאחריותם."),
    "ja": ("名前の横にある鉛筆は、記事を確認し、改善する編集者の印です。",
           "盾は、コメントや返信で互いを尊重したやり取りができるよう見守るモデレーターの印です。",
           "専門分野を担当する編集者の場合は、バッジのツールチップに担当トピックも表示されます。"),
    "ko": ("이름 옆의 연필은 글을 검토하고 다듬는 편집자를 나타냅니다.",
           "방패는 댓글과 답변에서 서로 존중하는 대화가 이루어지도록 돕는 운영자를 나타냅니다.",
           "특정 분야를 담당하는 편집자의 배지에 마우스를 올리면 담당 주제도 확인할 수 있습니다."),
}


def about_page_body(BASE, lang):
    editor, moderator, scope = ABOUT.get(lang, ABOUT["en"])
    sections = []
    for role, detail in (("editor", editor), ("moderator", moderator)):
        icon = ICON[role].replace('width="12" height="12"', 'width="20" height="20"')
        more = f"<p>{esc(scope)}</p>" if role == "editor" else ""
        sections.append(f'<section id="{role}"><h2>{icon} {NAME[role]}</h2><p>{esc(detail)}</p>{more}</section>')
    return f'<main class="wrap" id="main" style="max-width:44em"><h1>{esc(_t(lang)["title"])}</h1>{"".join(sections)}</main>'


def about_pages(g):
    base = g["BASE"]
    alts = {lang: about_url(base, lang) for lang in g["langs"] if lang in ABOUT}
    for lang, url in alts.items():
        desc = " ".join(ABOUT[lang][:2])
        body = g["header"](lang, "") + about_page_body(base, lang) + g["footer"](lang)
        g["write"](pfx_for(lang) + "rollen/index.html",
                   g["page"](lang, _t(lang)["title"], desc, url, body, alts,
                             xdefault=alts.get("en"), og_type="website"))
        g["sitemap"].append((url, ABOUT_UPDATED, alts))


# Arbeitsseiten der Redaktion (/redaktion/) und Moderation (/moderation/)
DESK = {"redaktion": {"en": ("Editorial desk", "Everything waiting for review in one list."), "de": ("Redaktion", "Alles, was auf Prüfung wartet, in einer Liste.")},
        "moderation": {"en": ("Moderation", "Reported comments and answers, plus a read-only view of the other queues."), "de": ("Moderation", "Gemeldete Kommentare und Antworten sowie die übrigen Warteschlangen zum Lesen.")}}


def desk_pages(g):
    """Arbeitsseiten in allen Community-Sprachen schreiben. Regeln (tests/test_desk_pages.py): noindex, nie in einer Sitemap (g["sitemap"] wird nicht
    angefasst), kein JSON-LD und keine Daten im HTML - die Seite ist eine leere Huelle, alles Weitere laedt assets/redaktion.js erst mit Sitzung und Rolle
    ueber /api/editor/*. g: BASE, API, langs, write, page, header, footer. -> geschriebene Pfade"""
    import json
    BASE, out = g["BASE"], []
    for l in g["langs"]:
        pf = pfx_for(l)
        for k in DESK:
            tt = DESK[k].get(l) or DESK[k]["en"]
            cfg = json.dumps({"api": g["API"], "base": BASE, "lang": l, "mode": "moderator" if k == "moderation" else "editor"}).replace("<", "\\u003c")
            rel = f"{pf}{k}/index.html"
            g["write"](rel, g["page"](l, f"{tt[0]} – M365.FM", tt[1], f"{BASE}/{pf}{k}/",
                       f'{g["header"](l, "")}<main class="wrap" id="main"><h1>{esc(tt[0])}</h1><p class="mut">{esc(tt[1])}</p><div id="red"><p class="mut">…</p></div>'
                       f'<script>window.M365ED={cfg}</script><script defer src="{BASE}/assets/{k}.js"></script></main>{g["footer"](l)}', noindex=True, og_type="website"))
            out.append(rel)
    return out

