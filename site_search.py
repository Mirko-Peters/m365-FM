"""T37 Seitensuche (Mirko, 1.11.: "die Seite hat gar keine Suche, die soll in jeder Sprache suchen, Facetten bieten").

1) Suchindex: nach dem Schreiben der Sitemaps liest build_index() jede indexierbare Seite (alle Sprachen, Quelle: die
   Sitemap-Liste des Seitenbaus) aus docs/ bzw. r2out/ und schreibt search/manifest.json + search/part-<n>.json nach
   r2out/ (Site-Worker liefert sie aus dem R2-Bucket). Format = Vertrag mit dem Worker (Issue #128, /api/search):
   {"id","url","lang","type","title","summary","keywords","entities","date","image","group"} (group = x-default des hreflang-Clusters, leer wenn keiner; Manifest mit "build" als ISO-Zeitstempel).
2) Suchseite /search/ und /<lang>/search/ (noindex): Formular, Treffer, Facetten (Typ, Sprache, Thema, Jahr);
   die Abfrage macht assets/search.js gegen die Community-API (tippfehlertolerant, alle Sprachen)."""
import html as _h, json, re
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit, urlencode

import site_sitemaps as SMAP

PART = 2000
TYPES = ("episode", "dub_episode", "entity", "person", "glossary", "blog", "event", "show", "page")
_RX = {k: re.compile(v, re.I | re.S) for k, v in {
    "lang": r'<html[^>]*\blang="([a-z]{2})', "title": r"<title>(.*?)</title>", "ogt": r'<meta property="og:title" content="([^"]*)"',
    "desc": r'<meta name="description" content="([^"]*)"', "ogi": r'<meta property="og:image" content="([^"]*)"',
    "robots": r'<meta name="robots" content="([^"]*)"', "ld": r'<script type="application/ld\+json">(.*?)</script>',
    "ent": r'href="(?:https://www\.m365\.fm)?(?:/[a-z]{2})?/entity/([a-z0-9-]+)/"'}.items()}


def _txt(s, n):
    s = re.sub(r"\s+", " ", _h.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"


def _walk(o):
    if isinstance(o, dict):
        yield o
        for v in o.values(): yield from _walk(v)
    elif isinstance(o, list):
        for v in o: yield from _walk(v)


def _base_path(u):
    """Pfad ohne Sprachpraefix: /de/entity/x/ und /entity/x/ sind dieselbe Seite."""
    p = urlsplit(u).path
    return re.sub(r"^/[a-z]{2}(?=/)", "", p) or "/"


def _type(path, typ, ld_types):
    seg = [x for x in path.split("/") if x]
    if seg and len(seg[0]) == 2: seg = seg[1:]
    if typ == "show-episodes": return "episode"
    if typ == "episodes": return "dub_episode"
    if typ == "blog": return "page" if seg[-1:] == ["blog"] else "blog"   # Blog-Liste ist kein Beitrag
    if typ == "events": return "event"
    if typ == "entity":
        if len(seg) < 2: return "page"
        return "person" if "Person" in ld_types else "entity"
    if typ == "community":
        if len(seg) >= 3 and seg[1] == "u": return "person"
        if seg[:1] == ["shows"] or (len(seg) >= 2 and seg[1] == "shows"): return "show"
        return "page"
    if seg[:1] in (["glossary"], ["learn"]) and len(seg) >= 2: return "glossary"
    if seg[:1] == ["shows"] and len(seg) >= 2: return "show"
    return "page"


def extract(url, html, lang_default, typ, allow_noindex=False):
    """Ein Suchdokument aus einer gebauten Seite (None, wenn die Seite nicht in die Suche gehoert).
    allow_noindex: duenne Entitaetsseiten (noindex,follow, z. B. Sprecher ohne eigene Folge) sind fuer Google gesperrt, in der Suche aber gewollt."""
    g = lambda k: (_RX[k].search(html) or [None, ""])[1]
    if "noindex" in g("robots").lower() and not allow_noindex: return None
    if 'http-equiv="refresh"' in html[:4000]: return None   # Weiterleitungsseite
    _can = re.search(r'<link rel="canonical" href="([^"]+)"', html[:6000])
    if _can and _can.group(1).split("#")[0] != url: return None   # T42: kanonisch eine andere Seite (z. B. Sprachkopie einer Dub-Folge) - nur das Original in die Suche
    path = urlsplit(url).path
    if re.search(r"/page/\d+/?$", path): return None   # Listen-Seite 2, 3 ...
    lds, types, date, kw = [], set(), "", []
    for raw in _RX["ld"].findall(html):
        try: lds.append(json.loads(raw))
        except Exception: continue
    for n in (x for j in lds for x in _walk(j)):
        nid = n.get("@id") if isinstance(n.get("@id"), str) else ""
        if nid and _base_path(nid.split("#")[0]) != _base_path(url): continue    # fremder Knoten (Autor, Verlag, Show) zaehlt nicht; Sprachfassungen zeigen auf die englische @id
        t = n.get("@type"); types |= set(t if isinstance(t, list) else [t] if t else [])
        for k in ("datePublished", "uploadDate", "startDate", "dateCreated"):
            if not date and isinstance(n.get(k), str) and re.match(r"\d{4}-\d{2}-\d{2}", n[k]): date = n[k][:10]
        for k in ("alternateName", "keywords"):
            v = n.get(k); kw += [x.get("@value") if isinstance(x, dict) else x for x in (v if isinstance(v, list) else [v])
                                 if isinstance(x, str) or (isinstance(x, dict) and isinstance(x.get("@value"), str))]   # alternateName mit @language (site_ename.ld_alt)
    title = _txt(g("ogt") or re.sub(r"\s+[|–—]\s+M365\.FM.*$", "", _h.unescape(g("title"))), 160)
    if not title: return None
    own = path.rstrip("/").split("/")[-1]
    ents = [e for e, _ in Counter(x for x in _RX["ent"].findall(html) if x != own).most_common(10)]
    kw = ", ".join(dict.fromkeys(_txt(str(k), 120) for k in kw if k))
    img = _h.unescape(g("ogi"))
    kind = _type(path, typ, types)
    if kind == "blog":
        from site_post_media import article_image, public_image
        # Limit the scan to the actual article. Header flags, profile photos,
        # recommended episodes and related cards are not the post's artwork.
        main = re.search(r"<article\b[^>]*>(.*?)</article>", html, re.I | re.S)
        cover = article_image(main[1]) if main else ""
        if not cover:
            cover = public_image(img)
        if not cover and img in ("https://img.m365.fm/" + folder + own_path.rstrip("/") + ".png"
                                 for folder in ("og", "release-share") for own_path in (path, _base_path(url))):
            cover = img   # exact card of this article, including translations sharing the original
        img = cover
    elif not img.startswith("https://img.m365.fm/") or img.startswith(
            ("https://img.m365.fm/og/", "https://img.m365.fm/release-share/")):
        img = ""
    _xd = re.search(r'<link rel="alternate" hreflang="x-default" href="([^"]+)"', html[:20000])   # Cluster der Sprachfassungen (auch Dub-Folgen mit eigenen Slugs)
    return {"id": f"{g('lang') or lang_default}:{path}", "url": url, "lang": g("lang") or lang_default, "type": kind,
            "title": title, "summary": _txt(g("desc"), 300), "keywords": kw[:500], "entities": ents,
            "date": date, "image": img, "group": _xd.group(1) if _xd else ""}


def entity_languages(urls, langs):
    """Only languages with indexable entities get supplementary people in site search."""
    return {lang for u in urls if "/entity/" in u
            for lang, typ in [SMAP.classify(urlsplit(u).path, langs)] if typ == "entity"}


def build_index(sitemap, roots, write_r2, base, langs):
    """sitemap: [(url, lastmod, alts)], roots: [docs/, r2out/] -> Anzahl Dokumente; schreibt search/*.json nach r2out/."""
    docs, seen = [], set()
    for u, _lm, _alts in sitemap:
        if u in seen or not u.startswith(base): continue
        seen.add(u)
        lang, typ = SMAP.classify(urlsplit(u).path, langs)
        rel = urlsplit(u).path.lstrip("/")
        f = next((r / rel / "index.html" for r in roots if (r / rel / "index.html").is_file()), None) if not rel.endswith(".html") else None
        if not f: continue
        try: d = extract(u, f.read_text("utf-8", errors="replace"), lang, typ)
        except Exception: d = None
        if d: docs.append(d)
    # Entitaetsseiten ausserhalb der Sitemap (noindex,follow): Personen wie Sprecher sollen auffindbar sein (T40: "Aron Soller")
    # nur Sprachen, die ueberhaupt indexierbare Entitaetsseiten haben (sonst sind es unuebersetzte Kopien der englischen Seite)
    ent_langs = entity_languages(seen, langs)
    ent_dirs = [("/entity/" if l == "en" else f"/{l}/entity/", l) for l in sorted(ent_langs)]
    for root in roots:
        for prefix, lang in ent_dirs:
            d0 = root / prefix.strip("/")
            if not d0.is_dir(): continue
            for f in sorted(d0.glob("*/index.html")):
                u = base + prefix + f.parent.name + "/"
                if u in seen: continue
                seen.add(u)
                try: d = extract(u, f.read_text("utf-8", errors="replace"), lang, "entity", allow_noindex=True)
                except Exception: d = None
                if d: docs.append(d)
    docs.sort(key=lambda d: (d["lang"] != "en", d["lang"], d["type"], d["url"]))
    parts = [docs[i:i + PART] for i in range(0, len(docs), PART)]
    for n, p in enumerate(parts, 1):
        write_r2(f"search/part-{n}.json", json.dumps({"part": n, "docs": p}, ensure_ascii=False, separators=(",", ":")))
    write_r2("search/manifest.json", json.dumps(manifest(docs, len(parts)), ensure_ascii=False))
    return docs


def manifest(docs, parts):
    """Such-Manifest. build = Ende des Baus; fetched = Datenstand der Exporte (site_fetch.data_time, Abruf am Anfang des Baus; fehlt, wenn ein
    Pflicht-Export nicht frisch oder gespeichert vorlag). Der Worker hebt Suchsperren (Kontoloeschung, Adresswechsel, Freigabe eines
    Personen-Merkers) nur mit fetched nach der Sperre auf (search.js searchBlockActive, K41/C)."""
    import datetime as _dt
    fmt = "%Y-%m-%dT%H:%M:%SZ"
    out = {"generated": _dt.date.today().isoformat(), "build": _dt.datetime.now(_dt.timezone.utc).strftime(fmt), "parts": parts, "count": len(docs),
           "types": dict(Counter(d["type"] for d in docs)), "langs": dict(Counter(d["lang"] for d in docs))}
    try:
        import site_fetch as _SF
        t = _SF.data_time()
    except Exception:
        t = None
    if t is not None:
        # auf die Sekunde abrunden: nie spaeter als der wahre Abruf
        out["fetched"] = _dt.datetime.fromtimestamp(int(t), _dt.timezone.utc).strftime(fmt)
    return out


# ---- Suchseite -------------------------------------------------------------------------------------------------------------------
UI = {   # Oberflaeche der Suchseite (15 Sprachen); Typ-Namen in derselben Reihenfolge wie TYPES
    "en": ("Search", "Topic, question or error code", "Search", "{n} results", "No results. Try another spelling or fewer words.", "Content type", "Language", "Topic", "Year", "All languages", "Load more", "Search is not available right now.", "Clear filters",
           ("Episode", "Translated episode", "Topic", "Person", "Glossary", "Article", "Event", "Show", "Page")),
    "de": ("Suche", "Thema, Frage oder Fehlercode", "Suchen", "{n} Treffer", "Keine Treffer. Andere Schreibweise oder weniger Wörter versuchen.", "Inhaltstyp", "Sprache", "Thema", "Jahr", "Alle Sprachen", "Mehr laden", "Die Suche ist gerade nicht erreichbar.", "Filter zurücksetzen",
           ("Folge", "Übersetzte Folge", "Thema", "Person", "Glossar", "Artikel", "Event", "Show", "Seite")),
    "fr": ("Recherche", "Rechercher épisodes, sujets, personnes, glossaire …", "Rechercher", "{n} résultats", "Aucun résultat. Essayez une autre orthographe ou moins de mots.", "Type", "Langue", "Sujet", "Année", "Toutes les langues", "Plus de résultats", "La recherche n'est pas disponible pour le moment.", "Effacer les filtres",
           ("Épisode", "Épisode doublé", "Entité", "Personne", "Glossaire", "Blog", "Événement", "Émission", "Page")),
    "es": ("Buscar", "Buscar episodios, temas, personas, glosario …", "Buscar", "{n} resultados", "Sin resultados. Prueba otra ortografía o menos palabras.", "Tipo", "Idioma", "Tema", "Año", "Todos los idiomas", "Cargar más", "La búsqueda no está disponible ahora.", "Quitar filtros",
           ("Episodio", "Episodio doblado", "Entidad", "Persona", "Glosario", "Blog", "Evento", "Programa", "Página")),
    "it": ("Cerca", "Cerca episodi, temi, persone, glossario …", "Cerca", "{n} risultati", "Nessun risultato. Prova un'altra grafia o meno parole.", "Tipo", "Lingua", "Tema", "Anno", "Tutte le lingue", "Carica altri", "La ricerca non è disponibile al momento.", "Rimuovi filtri",
           ("Episodio", "Episodio doppiato", "Entità", "Persona", "Glossario", "Blog", "Evento", "Show", "Pagina")),
    "nl": ("Zoeken", "Zoek afleveringen, onderwerpen, personen, woordenlijst …", "Zoeken", "{n} resultaten", "Geen resultaten. Probeer een andere spelling of minder woorden.", "Type", "Taal", "Onderwerp", "Jaar", "Alle talen", "Meer laden", "Zoeken is nu niet beschikbaar.", "Filters wissen",
           ("Aflevering", "Nagesynchroniseerde aflevering", "Entiteit", "Persoon", "Woordenlijst", "Blog", "Evenement", "Show", "Pagina")),
    "pt": ("Pesquisar", "Pesquisar episódios, temas, pessoas, glossário …", "Pesquisar", "{n} resultados", "Nenhum resultado. Tente outra grafia ou menos palavras.", "Tipo", "Idioma", "Tema", "Ano", "Todos os idiomas", "Carregar mais", "A pesquisa não está disponível agora.", "Limpar filtros",
           ("Episódio", "Episódio dublado", "Entidade", "Pessoa", "Glossário", "Blog", "Evento", "Programa", "Página")),
    "pl": ("Szukaj", "Szukaj odcinków, tematów, osób, słownika …", "Szukaj", "Wyniki: {n}", "Brak wyników. Spróbuj innej pisowni lub mniej słów.", "Typ", "Język", "Temat", "Rok", "Wszystkie języki", "Pokaż więcej", "Wyszukiwanie jest teraz niedostępne.", "Wyczyść filtry",
           ("Odcinek", "Odcinek z dubbingiem", "Encja", "Osoba", "Słownik", "Blog", "Wydarzenie", "Program", "Strona")),
    "id": ("Cari", "Cari episode, topik, orang, glosarium …", "Cari", "{n} hasil", "Tidak ada hasil. Coba ejaan lain atau kata yang lebih sedikit.", "Jenis", "Bahasa", "Topik", "Tahun", "Semua bahasa", "Muat lagi", "Pencarian sedang tidak tersedia.", "Hapus filter",
           ("Episode", "Episode sulih suara", "Entitas", "Orang", "Glosarium", "Blog", "Acara", "Acara podcast", "Halaman")),
    "ru": ("Поиск", "Искать выпуски, темы, людей, глоссарий …", "Найти", "Результатов: {n}", "Ничего не найдено. Попробуйте другое написание или меньше слов.", "Тип", "Язык", "Тема", "Год", "Все языки", "Показать ещё", "Поиск сейчас недоступен.", "Сбросить фильтры",
           ("Выпуск", "Дублированный выпуск", "Сущность", "Человек", "Глоссарий", "Блог", "Событие", "Шоу", "Страница")),
    "uk": ("Пошук", "Шукати випуски, теми, людей, глосарій …", "Шукати", "Результатів: {n}", "Нічого не знайдено. Спробуйте інше написання або менше слів.", "Тип", "Мова", "Тема", "Рік", "Усі мови", "Показати ще", "Пошук зараз недоступний.", "Скинути фільтри",
           ("Випуск", "Дубльований випуск", "Сутність", "Особа", "Глосарій", "Блог", "Подія", "Шоу", "Сторінка")),
    "ar": ("بحث", "ابحث في الحلقات والموضوعات والأشخاص والمسرد …", "بحث", "{n} نتيجة", "لا توجد نتائج. جرّب تهجئة أخرى أو كلمات أقل.", "النوع", "اللغة", "الموضوع", "السنة", "كل اللغات", "تحميل المزيد", "البحث غير متاح الآن.", "مسح عوامل التصفية",
           ("حلقة", "حلقة مدبلجة", "كيان", "شخص", "مسرد", "مدونة", "فعالية", "برنامج", "صفحة")),
    "he": ("חיפוש", "חיפוש פרקים, נושאים, אנשים, מילון מונחים …", "חיפוש", "{n} תוצאות", "אין תוצאות. נסו כתיב אחר או פחות מילים.", "סוג", "שפה", "נושא", "שנה", "כל השפות", "טעינת עוד", "החיפוש אינו זמין כרגע.", "ניקוי מסננים",
           ("פרק", "פרק מדובב", "ישות", "אדם", "מילון מונחים", "בלוג", "אירוע", "תוכנית", "דף")),
    "ja": ("検索", "エピソード、トピック、人物、用語集を検索 …", "検索", "{n} 件", "結果がありません。別の綴りや少ない語で試してください。", "種類", "言語", "トピック", "年", "すべての言語", "さらに表示", "現在検索を利用できません。", "フィルターをクリア",
           ("エピソード", "吹き替えエピソード", "エンティティ", "人物", "用語集", "ブログ", "イベント", "番組", "ページ")),
    "ko": ("검색", "에피소드, 주제, 인물, 용어집 검색 …", "검색", "결과 {n}개", "결과가 없습니다. 다른 철자나 더 적은 단어로 시도해 보세요.", "유형", "언어", "주제", "연도", "모든 언어", "더 보기", "지금은 검색을 사용할 수 없습니다.", "필터 지우기",
           ("에피소드", "더빙 에피소드", "엔티티", "인물", "용어집", "블로그", "이벤트", "쇼", "페이지")),
}
OTHER_LANG = {
    lang: "{lang}" for lang in ("en", "de", "fr", "es", "it", "nl", "pt", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko")
}
FILTER_LABELS = dict(en="Filters", de="Filter", fr="Filtres", es="Filtros", it="Filtri", nl="Filters", pt="Filtros",
                     pl="Filtry", id="Filter", ru="Фильтры", uk="Фільтри", ar="عوامل التصفية", he="מסננים", ja="絞り込み", ko="필터")
CSS = (".srch-f{display:flex;gap:8px;margin:12px 0 18px}.srch-f input{flex:1;min-width:0;font:inherit;color:inherit;background:var(--card);border:1px solid var(--mut);border-radius:8px;padding:.65em}"
       ".srch{display:grid;grid-template-columns:220px minmax(0,1fr);gap:24px}.srch-panel summary{cursor:pointer;min-height:44px;font-weight:600;line-height:44px}"
       ".srch-active{display:flex;flex-wrap:wrap;gap:6px}.srch-active button{font:inherit;font-size:.95rem;background:var(--card);border:1px solid var(--bd);color:var(--ac);border-radius:20px;padding:0 12px;min-height:44px;cursor:pointer}"
       ".srch-panel[hidden]+div{grid-column:1/-1}.srch-r li a{font-size:1.2rem;line-height:1.35}.srch-r li{overflow-wrap:anywhere}.srch-r[aria-busy=true]{opacity:.7}.srch .srch-c{margin-top:0}"
       "@media(max-width:760px){.srch{grid-template-columns:minmax(0,1fr);gap:8px}.srch-panel{border-bottom:1px solid var(--bd)}.srch .srch-fa button{min-height:44px;align-items:center}.srch-f{margin-bottom:4px}}"
       ".srch-fa h2{font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;margin:14px 0 6px;color:var(--mut,#667)}"
       ".srch-fa button{display:flex;justify-content:space-between;width:100%;gap:8px;border:0;background:none;color:inherit;font:inherit;text-align:start;padding:3px 0;cursor:pointer}"
       ".srch-fa button[aria-pressed=true]{font-weight:700;color:var(--ac,#2b4bee)}.srch-fa button span{color:var(--mut,#667);font-variant-numeric:tabular-nums}"
       ".srch-r ol{list-style:none;padding:0;margin:0}.srch-r li{padding:12px 0;border-bottom:1px solid var(--line,#e4e6ee)}.srch-r a{font-weight:600}"
       ".srch-r .m{font-size:.82rem;color:var(--mut,#667);margin:2px 0}.srch-r p{margin:4px 0 0}.srch-c{font-size:.9rem;color:var(--mut,#667)}"
       ".srch-r li{display:flow-root}.srch-r .result-pic{float:inline-start;margin:4px 0 8px;margin-inline-end:16px;width:min(30%,160px);height:auto;aspect-ratio:1200/630;object-fit:contain;background:var(--sky2);border-radius:8px}")


def ui(lang):
    return UI.get(lang, UI["en"])


PUBLIC_TOPICS = json.loads((Path(__file__).parent / "data/search_topics.json").read_text("utf-8"))
_TREND_LABELS = {
    "de": ("Zuletzt gesucht", "Häufig gesucht", "Aktuelle Themen", "Suchtipps"),
    "en": ("Recent searches", "Top searches", "Recent topics", "Try searching for"),
    "fr": ("Recherches récentes", "Recherches populaires", "Sujets récents", "Suggestions"),
    "es": ("Búsquedas recientes", "Más buscado", "Temas recientes", "Sugerencias"),
    "it": ("Ricerche recenti", "Più cercati", "Temi recenti", "Suggerimenti"),
    "nl": ("Recent gezocht", "Vaak gezocht", "Recente onderwerpen", "Zoektips"),
    "pt": ("Pesquisas recentes", "Mais pesquisados", "Tópicos recentes", "Sugestões"),
    "pl": ("Ostatnie wyszukiwania", "Popularne wyszukiwania", "Najnowsze tematy", "Propozycje"),
    "id": ("Pencarian terbaru", "Pencarian teratas", "Topik terbaru", "Saran pencarian"),
    "ru": ("Недавно искали", "Часто ищут", "Свежие темы", "Подсказки"),
    "uk": ("Нещодавно шукали", "Часто шукають", "Нові теми", "Підказки"),
    "ar": ("أحدث عمليات البحث", "الأكثر بحثًا", "أحدث المواضيع", "اقتراحات البحث"),
    "he": ("חיפושים אחרונים", "חיפושים נפוצים", "נושאים אחרונים", "הצעות לחיפוש"),
    "ja": ("最近の検索", "人気の検索", "最近のトピック", "検索候補"),
    "ko": ("최근 검색어", "인기 검색어", "최근 주제", "추천 검색어"),
}


def trend_links(base, lang, posts=()):
    """Crawlable fallback lists. Only the edge's aggregated rankings carry a search-activity label."""
    from site_i18n import pfx
    latest, top, current, tips = _TREND_LABELS[lang]
    samples = ["aadsts53003", "passkeys", "teams"]
    recent = []
    for post in sorted((p for p in posts if p.get("lang") == lang and p.get("published")),
                       key=lambda p: p["published"], reverse=True):
        for key in post.get("topics") or []:
            if key in PUBLIC_TOPICS and key not in recent and key not in samples:
                recent.append(key)
                break
        if len(recent) == 3:
            break
    def row(kind, label, fallback, ids):
        anchors = []
        for key in ids:
            term = PUBLIC_TOPICS[key][0]
            url = base + pfx(lang) + "/search/?" + urlencode({"q": term})
            anchors.append(f'<a href="{_h.escape(url)}"><bdi>{_h.escape(term)}</bdi></a>')
        return (f'<div class="often" data-search-list="{kind}" data-label="{_h.escape(label)}">'
                f'<strong>{_h.escape(fallback)}</strong>{"".join(anchors)}</div>')
    return ('<div class="search-hints">' + row("latest", latest, current, recent or ["copilot", "onedrive", "sharepoint"])
            + row("top", top, tips, samples) + '</div>')


def search_config(lang, lang_names):
    t = ui(lang)
    return {"lang": lang, "count": t[3], "none": t[4], "err": t[11], "more": t[10], "clear": t[12], "all": t[9],
            "h": {"type": t[5], "lang": t[6], "entity": t[7], "year": t[8]}, "types": dict(zip(TYPES, t[13])), "langs": lang_names,
            "other": OTHER_LANG.get(lang, OTHER_LANG["en"])}


_FINDER = {
    "en": ("Close search", "View all results", "Searching…"),
    "de": ("Suche schließen", "Alle Treffer anzeigen", "Suche läuft…"),
    "fr": ("Fermer la recherche", "Voir tous les résultats", "Recherche en cours…"),
    "es": ("Cerrar la búsqueda", "Ver todos los resultados", "Buscando…"),
    "it": ("Chiudi ricerca", "Mostra tutti i risultati", "Ricerca in corso…"),
    "nl": ("Zoeken sluiten", "Alle resultaten bekijken", "Bezig met zoeken…"),
    "pt": ("Fechar pesquisa", "Ver todos os resultados", "Pesquisando…"),
    "pl": ("Zamknij wyszukiwanie", "Zobacz wszystkie wyniki", "Wyszukiwanie…"),
    "id": ("Tutup pencarian", "Lihat semua hasil", "Mencari…"),
    "ru": ("Закрыть поиск", "Все результаты", "Поиск…"),
    "uk": ("Закрити пошук", "Усі результати", "Пошук…"),
    "ar": ("إغلاق البحث", "عرض جميع النتائج", "جارٍ البحث…"),
    "he": ("סגירת החיפוש", "הצגת כל התוצאות", "מתבצע חיפוש…"),
    "ja": ("検索を閉じる", "すべての検索結果を表示", "検索中…"),
    "ko": ("검색 닫기", "모든 검색 결과 보기", "검색 중…"),
}


def facet_choices(lang, lang_names):
    from datetime import date
    import site_portal as portal
    year = date.today().year
    return {"type": dict(zip(TYPES, ui(lang)[13])), "entity": dict(portal.TOPICS), "lang": lang_names,
            "year": {str(n): str(n) for n in range(year + 1, year - 9, -1)}}


def facet_controls(lang, lang_names=None):
    """Native GET controls on the home page work even before scripts have loaded."""
    lang_names = lang_names or {key: key.upper() for key in UI}
    labels = search_config(lang, lang_names)["h"]
    fields = []
    for key, choices in facet_choices(lang, lang_names).items():
        label = _h.escape(labels[key])
        options = "".join(f'<option value="{_h.escape(k)}">{_h.escape(v)}</option>' for k, v in choices.items())
        fields.append(f'<label class="find-filter"><select name="{key}" aria-label="{label}">'
                      f'<option value="">{label}</option>{options}</select></label>')
    return f'<div class="find-facets" role="group" aria-label="{_h.escape(FILTER_LABELS[lang])}">{"".join(fields)}</div>'


def write_finder_assets(lang_names):
    """One cacheable, on-demand module per locale. No translations repeated in the page HTML."""
    import site_assets as assets
    import site_portal as portal
    code = (assets.SRC / "finder.js").read_text("utf-8")
    css = assets.path("finder.css")
    for lang in lang_names:
        t, home = ui(lang), portal.UI[lang]
        close, view, busy = _FINDER[lang]
        cfg = dict(search_config(lang, lang_names), css=css, title=t[0], submit=t[2],
                   prompt=home["prompt"], topics=dict(portal.TOPICS), years=list(facet_choices(lang, lang_names)["year"]),
                   filters=FILTER_LABELS[lang], close=close, view=view, busy=busy)
        assets.put(f"finder-{lang}.js", code.replace("/*CONFIG*/{}", json.dumps(cfg, ensure_ascii=False, separators=(",", ":"))))


def page_body(lang, api, base, lang_names, posts=()):
    import site_assets
    t = ui(lang)
    data = dict(search_config(lang, lang_names), api=api)
    return (f'<style>{CSS}</style><h1>{_h.escape(t[0])}</h1>'
            f'<form class="srch-f" role="search" method="get"><label class="sr-only" for="srch-q">{_h.escape(t[0])}</label>'
            f'<input id="srch-q" type="search" name="q" dir="auto" placeholder="{_h.escape(t[1])}" autocomplete="off" maxlength="100" enterkeyhint="search">'
            f'<button class="btn main" type="submit">{_h.escape(t[2])}</button></form>'
            f'<div class="srch" id="srch" data-cfg="{_h.escape(json.dumps(data, ensure_ascii=False))}">'
            f'<details class="srch-panel" hidden><summary>{FILTER_LABELS.get(lang, "Filters")}</summary><div class="srch-fa"></div></details>'
            f'<div><div class="srch-active"></div><div class="srch-r" aria-live="polite"></div></div></div>'
            f'{trend_links(base, lang, posts)}'
            f'<script defer src="{base}{site_assets.path("search.js")}"></script>')
