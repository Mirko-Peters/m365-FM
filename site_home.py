"""Startseite als Inhalts-Hub: Blog, Community-Podcast, Events und Stick-Man-Videos gemischt, mit Filter (Stick-Man-Videos sind ein Filter-Punkt von vielen)."""
import site_ename as EN   # Namen der Entitaeten in der Sprache der Seite (Linktexte Paket 4)
from datetime import date
from site_i18n import pfx, T
from site_learn import esc, _fetch_json, ENTS

_C = {}


def _load(api):
    if not _C:
        import site_podcast, site_events, site_video, site_library, site_updates
        site_updates.load(api)
        _C["cv"] = site_video.fetch_videos(api); _C["posts"] = (_fetch_json(f"{api}/api/blog/export") or {}).get("items", [])
        _C["eps"] = site_podcast.fetch_eps(api); _C["events"] = site_events.fetch_events(api)
        _C["lib"] = site_library.fetch_items(api); _C["feed"] = (_fetch_json(f"{api}/api/feed/export") or {}).get("items", [])
    return _C


CSS = '<style>.hub-card{border:1px solid var(--bd);border-radius:.6em;padding:.9em 1em}.hub-card a{text-decoration:none}.hub-card h3{margin:.1em 0 .3em}.hub-card .kicker{margin:0}.hub-card[hidden],.thumb[hidden]{display:none}</style>'
# The first mixed page and a real next link work without JS. A tab fetches only
# its own first 24 cards. A late response may fill a cache, never change the tab.
JS = '''<script>(function(){
  const H=document.getElementById("hub"), buttons=Array.from(document.querySelectorAll(".hub-f"));
  const more=document.getElementById("hub-more"), status=document.getElementById("hub-status");
  const mixed={nodes:Array.from(H.children),next:H.dataset.next,href:more&&more.href};
  const pages=new Map([["all",mixed]]);
  let tab="all",visible="all";
  function busy(value){
    H.setAttribute("aria-busy",String(value));
    if(more)more.setAttribute("aria-disabled",String(value));
  }
  function show(){
    const page=pages.get(tab);
    if(!page.nodes.length)return;
    H.replaceChildren(...page.nodes);
    visible=tab;
    if(more){more.hidden=!page.next;more.href=page.href||H.dataset.home}
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.k===tab)));
  }
  async function load(){
    const key=tab,page=pages.get(key);
    if(!page.next||page.loading)return;
    page.loading=true;busy(true);
    if(status)status.textContent="";
    try{
      const response=await fetch(page.next);
      const data=response.ok?await response.json():null;
      if(response.status===404||response.status===410||(data&&data.version!==H.dataset.version)){
        if(key===tab){busy(false);location.assign(page.href||H.dataset.home)}
        return;
      }
      if(!data||!Array.isArray(data.cards)||!data.cards.length||data.cards.length>%N%)throw Error("Invalid page");
      const temp=document.createElement("template");
      temp.innerHTML=data.cards.join("");
      page.nodes.push(...temp.content.children);
      page.next=data.next;page.href=data.href;
      if(key===tab)show();
    }catch(error){
      if(key===tab){
        tab=visible;
        if(status)status.textContent=status.dataset.retry;
      }
    }finally{
      page.loading=false;
      busy(!!pages.get(tab).loading);
    }
  }
  buttons.forEach(b=>{
    const key=b.dataset.k;
    if(key!=="all"){
      const local=mixed.nodes.filter(n=>n.dataset.k===key||(key==="video"&&n.dataset.k==="creatorvideo"));
      pages.set(key,b.dataset.first?{nodes:[],next:b.dataset.first}:{nodes:local});
    }
    b.addEventListener("click",()=>{
      tab=key;
      if(status)status.textContent="";
      const page=pages.get(key);
      if(page.nodes.length)show();else load();
      busy(!!page.loading);
    });
    b.hidden=false;
  });
  if(more)more.addEventListener("click",e=>{e.preventDefault();if(visible===tab)load()});
})();</script>'''
MORE = {}      # Schluessel ("root" oder Sprache) -> Karten jenseits der ersten N (schreibt generate_site als hub-more.json und als Seiten /page/N/)
PAGES = {}     # Schluessel -> Sprache und Pfad-Praefix der Hub-Seite
N_FIRST = 24   # Karten im HTML (T6: Startseite unter 300 kB)


def order_cards(cards):
    """Neueste Inhalte mit dem jeweils naechsten Event nach je fuenf Inhalten.

    Ein Eventstart ist kein Veroeffentlichungsdatum: weit entfernte Termine
    duerfen die neuen Beitraege nicht verdraengen. Der Eventfilter behaelt
    dieselbe zeitlich aufsteigende Reihenfolge. Keine Karte geht verloren.
    """
    content = sorted((c for c in cards if c[1] != "event"), key=lambda c: c[0], reverse=True)
    # A busy imported feed can otherwise occupy the whole first page. Start
    # with a local article, then alternate local and imported results by date.
    own, other = [], []
    for card in content:
        imported = card[1] in ("feed", "update") or "/community/feed/" in card[2]
        (other if imported else own).append(card)
    # Daily timestamps tie. A batch of articles on the same day should not
    # push a new show or recording off the crawlable first page.
    if own:
        first = own[0][0]
        at = 1
        for kind in ("podcast", "video"):
            for i, (day, k, html) in enumerate(own):
                if day != first:
                    break
                if k == kind and (kind == "video" or 'data-show="main"' in html):
                    if i > at:
                        own.insert(at, own.pop(i))
                    if i:
                        at += 1
                    break
    n = min(len(own), len(other))
    content = [c for pair in zip(own, other) for c in pair] + own[n:] + other[n:]
    events = sorted((c for c in cards if c[1] == "event"), key=lambda c: c[0])
    mixed = []
    for i in range(0, len(content), 5):
        mixed.extend(content[i:i + 5])
        if i // 5 < len(events):
            mixed.append(events[i // 5])
    mixed.extend(events[(len(content) + 4) // 5:])
    return mixed


def hub_version(cards, base, prefix, rewrite=None):
    """Eine Fassung fuer erste HTML-Karten, JSON-Seiten und vollstaendigen Filter.

    Format und Seitengroesse gehoeren zur Fassung, damit sich die Bedeutung
    eines vorhandenen Dateinamens auch bei einer Protokollaenderung nicht aendert.
    """
    import hashlib, json
    data = json.dumps({"format": 2, "size": N_FIRST, "base": base, "prefix": prefix, "cards": cards}, ensure_ascii=False, separators=(",", ":"))
    if rewrite:
        data = rewrite(data)   # gleiche Bild-URL-Umschreibung wie beim Schreiben der JSON-Dateien
    return hashlib.sha256(data.encode("utf-8")).hexdigest()[:16]


def more_pages(cards, base, prefix, version):
    """Versionierter Vollfilter und kleine JSON-Seiten fuer Mehr laden.

    Bestehende HTML-/page/N/-Links bleiben auch ohne JavaScript erreichbar.
    Alte JSON-Fassungen duerfen wie bisher aus R2 entfernt werden; der Client
    wechselt dann auf HTML, statt Daten aus verschiedenen Bauten zu mischen.
    """
    if not cards:
        return
    stem = f"{prefix}hub-{version}"
    yield f"{stem}-more.json", {"version": version, "cards": cards}
    for i in range(0, len(cards), N_FIRST):
        n = i // N_FIRST + 2
        has_next = i + N_FIRST < len(cards)
        yield f"{stem}-{n}.json", {
            "version": version,
            "cards": cards[i:i + N_FIRST],
            "next": f"{base}/{stem}-{n + 1}.json" if has_next else None,
            "href": f"{base}/{prefix}page/{n + 1}/" if has_next else None,
        }


# Startseite je Sprache (6.11.2026): Inhalte der Sprache zuerst; gibt es von einer Art (Blog, Podcast, Bibliothek, Creator-Videos) in der Sprache
# nichts, stehen bis zu FB_N englische Eintraege da - gekennzeichnet ("· Englisch") und mit lang="en".
FB_N = 8
BLOG_MAX_OWN = 48   # Blogkarten auf der Startseite einer Sprache (neueste zuerst): Seitenbau-Groesse (docs/ <= 980 MB) - alle Beitraege der Sprache stehen im Blog-Verzeichnis
EN_WORD = {"de": "Englisch", "fr": "Anglais", "es": "Inglés", "it": "Inglese", "nl": "Engels", "pt": "Inglês", "pl": "Angielski", "id": "Bahasa Inggris",
           "ru": "Английский", "uk": "Англійська", "ar": "الإنجليزية", "he": "אנגלית", "ja": "英語", "ko": "영어"}


def pick(items, lang, root=False, n=FB_N):
    """Choose one language. Legacy callers may explicitly request the global feed."""
    if root:
        return items, False
    own = [x for x in items if (x.get("lang") or "en") == lang]
    if own or lang == "en": return own, False
    return [x for x in items if (x.get("lang") or "en") == "en"][:n], True


def _fb(h, lang, kicker):
    """Karte als englischer Rueckfall kennzeichnen: Sprachhinweis in der Kopfzeile, lang/hreflang fuer Leser und Suchmaschinen."""
    if kicker: h = h.replace(f"{kicker}</div>", f"{kicker} · {esc(EN_WORD.get(lang, 'English'))}</div>", 1)
    h = h.replace('class="hub-card"', 'class="hub-card" lang="en"', 1).replace('class="thumb"', 'class="thumb" lang="en"', 1)
    return h.replace("<a href=", '<a hreflang="en" href=', 1)


def show_items(base, lang, originals, limit=24, with_images=False):
    """Use the show list's language and canonical URL rules, including dubs."""
    import json
    import i18n_overrides
    import site_podpage as show
    localized = show.D / "podpage_i18n" / (lang + ".json")
    names = (i18n_overrides.apply_show(lang, json.loads(localized.read_bytes()))
             if lang != "en" and localized.is_file() else {})
    out = []
    index = show.episode_index(base)
    for i, row in enumerate(index["items"]):
        slug = row["slug"]
        dub = originals.get(slug, {}).get(lang)
        if lang == "en":
            url, title = row["url"], row["e"]["title"]
        elif dub:
            url, title = dub
        elif names.get(slug) and names[slug][0]:
            url, title = f"{base}/{lang}/show/episodes/{slug}/", names[slug][0]
        else:
            continue
        item = (row["date"], url, title)
        if with_images:
            import site_post_media as media
            ep = index["eps"][i]
            cover = show.thumb_of(ep, show.SNT.get("en", title=ep["name"]))
            item += (media.episode_image(cover),)
        out.append(item)
        if len(out) >= limit:
            break
    return out


def hub(g, lang, base, api, videos, vid_html, root=False, posts=None, episodes=(), episode_langs=None):
    """videos: Liste von Episoden-Items (mit "date"), vid_html(item) -> HTML-Karte. posts: Blogbeitraege inkl. Sprachfassungen (sonst die
    Datenbank-Beitraege). Rückgabe: HTML-Block."""
    C = _load(api); today = date.today().isoformat(); cards = []
    import site_post_media as art
    def tag(author, topics, title, image=""):
        dd, kk, hh = cards[-1]
        if image:
            hh = hh.replace(">", ">" + art.thumbnail(image), 1)
        hh = hh.replace(f'data-k="{kk}"', f'data-k="{kk}" data-a="{esc(author or "")}" data-t="{esc(" ".join(t for t in (topics or []) if t in ENTS))}" data-q="{esc((title or "").lower())}"', 1)
        cards[-1] = (dd, kk, hh)
    croot = f"{base}{pfx(lang)}/community/"
    # Imports use midnight as the editorial date. Later arrivals from the
    # same date must stay visible even when translations are loaded by slug.
    _posts = sorted(C["posts"] if posts is None else posts,
                    key=lambda p: (p.get("published") or 0, p.get("created") or 0), reverse=True)
    # The canonical root speaks English. Do not mix other locales into its cards.
    _sel, _fbk = pick(_posts, lang, n=60)
    if not root and not _fbk: _sel = _sel[:BLOG_MAX_OWN]   # Sprachfassungen: hoechstens BLOG_MAX_OWN neueste Beitraege (der Rest steht im Blog-Verzeichnis der Sprache)
    from site_portal import UI, publication_date
    _kb = esc(UI[lang]["articles"])
    for p in _sel:
        d = __import__("datetime").datetime.fromtimestamp(p["published"]).strftime("%Y-%m-%d")
        topic = next((t for t in (p.get("topics") or []) if t in ENTS), None)
        subject = EN.ename(ENTS[topic], lang) if topic else ""
        if subject.startswith("Microsoft Certified: ") and "(" in subject:
            subject = subject.rsplit("(", 1)[-1].rstrip(")")
        label = _kb + (" · " + esc(subject) if 0 < len(subject) < 30 else "")
        h = f'<div class="hub-card" data-k="blog"><a href="{base}{pfx(p.get("lang") or "en")}/community/u/{p["handle"]}/blog/{p["slug"]}/"><div class="kicker">{label}</div><h3>{esc(p["title"])}</h3></a><p class="mut">{esc(p["name"])} · {publication_date(d, lang)}</p></div>'
        cards.append((d, "blog", _fb(h, lang, label) if _fbk else h))
        tag(p["name"], p.get("topics"), p["title"], art.post_image(p))
    _sel, _fbk = pick(C["eps"], lang)
    _kp = esc(T(lang, "Podcast", "Podcast"))
    for d, url, title, *cover in episodes:
        h = (f'<div class="hub-card" data-k="podcast" data-show="main"><a href="{esc(url)}"><div class="kicker">{_kp} · M365.FM</div>'
             f'<h3>{esc(title)}</h3></a><p class="mut">Mirko Peters · {publication_date(d, lang)}</p></div>')
        cards.append((d, "podcast", h))
        tag("Mirko Peters", [], title, cover[0] if cover else "")
    for e in _sel:
        d = __import__("datetime").datetime.fromtimestamp(e["published"]).strftime("%Y-%m-%d")
        h = f'<div class="hub-card" data-k="podcast"><a href="{base}{pfx(e["lang"])}/community/podcast/{e["slug"]}/"><div class="kicker">{_kp}</div><h3>{esc(e["title"])}</h3></a><p class="mut">{esc(e["name"])} · {publication_date(d, lang)}</p></div>'
        cards.append((d, "podcast", _fb(h, lang, _kp) if _fbk else h))
        tag(e["name"], e.get("topics"), e["title"], art.source_image(e))
    for ev in C["events"]:
        d = (ev.get("start") or "")[:10]
        if d and d >= today:
            end = (ev.get("end") or "")[:10]
            dates = publication_date(d, lang)
            if end > d:
                dates += " – " + publication_date(end, lang)
            if ev.get("mode") == "online" and lang in ("de", "en"):
                dates += " · Online"
            cards.append((d, "event", f'<div class="hub-card" data-k="event"><a href="{croot}events/{ev["handle"]}/"><div class="kicker">{esc(T(lang, "Event", "Event"))}</div><h3>{esc(ev["title"])}</h3></a><p class="mut">{dates}</p></div>'))
            tag("", ev.get("topics"), ev["title"], art.source_image(ev))
    import site_library as SL
    _sel, _fbk = pick(C["lib"], lang)
    for it in _sel:
        d = __import__("datetime").datetime.fromtimestamp(it["published"]).strftime("%Y-%m-%d")
        _kl = f'{esc(T(lang, "Library", "Bibliothek"))} · {esc(SL.kl(lang, it["kind"]))}'
        h = f'<div class="hub-card" data-k="library"><a href="{base}{pfx(it["lang"])}/community/library/{it["handle"]}-{it["slug"]}/"><div class="kicker">{_kl}</div><h3>{esc(it["title"])}</h3></a><p class="mut">{esc(it.get("summary") or "")} {esc(it["name"])} · {publication_date(d, lang)}</p></div>'
        cards.append((d, "library", _fb(h, lang, _kl) if _fbk else h))
        tag(it["name"], it.get("topics"), it["title"], art.source_image(it))
    # Linktexte F1: Plattform mit eigenem Namen (Marke oder Domain) statt der Art ("Web"), wie site_feed.plat_of
    import site_feed
    from urllib.parse import urlsplit
    for f in site_feed.public_items(C["feed"]):   # T6: GitHub-Aktivitaet (Commits, Stars) gehoert nicht in den oeffentlichen Feed
        # Only trust explicit locale segments. Do not guess the language from
        # a title, an author or a country-code domain.
        src = urlsplit(f["url"])
        locale = f.get("lang") or src.path.strip("/").split("/")[0]
        host = (src.hostname or "").removeprefix("www.")
        is_show = host == "spreaker.com" and src.path.startswith("/episode/")
        if is_show and episode_langs is not None:
            sid = src.path.rstrip("/").rsplit("--", 1)[-1]
            locale = episode_langs.get(sid, locale)
            if locale not in UI and (f.get("type"), f.get("handle")) == ("o", "m365fm"):
                # The organisation also mirrors its show as a feed. Wait for
                # a verified language in the episode index on localized homes.
                if lang != "en":
                    continue
        if locale in UI and locale != lang:
            continue
        d = __import__("datetime").datetime.fromtimestamp(f["published"]).strftime("%Y-%m-%d")
        who = f'{base}/community/{"c" if f["type"] == "o" else "u"}/{f["handle"]}/'
        cards.append((d, "feed", f'<div class="hub-card" data-k="feed"><div class="kicker"><span class="creator-label">{esc(T(lang, "From the creators", "Von den Creatorn"))} · </span>{esc(site_feed.plat_of(f))}</div><h3><a href="{(base + ("/de" if lang == "de" else "") + "/" + site_feed.path_of(f)) if f.get("id") else esc(f["url"])}">{esc(f["title"])}</a></h3><p class="mut"><a href="{who}">{esc(f["name"])}</a> · {publication_date(d, lang)}</p></div>'))
        # Include audio and video from the creators' public feeds in the same
        # filters as uploaded episodes. Retain the source and attribution.
        media = ("podcast" if f.get("kind") == "podcast" or is_show
                 else "creatorvideo" if f.get("kind") == "youtube" or host in ("youtube.com", "youtu.be") else "")
        if media:
            cards[-1] = (d, media, cards[-1][2].replace('data-k="feed"', f'data-k="{media}"'))
        tag(f["name"], f.get("topics"), f["title"], art.source_image(f))
    import site_updates as SU
    seen_u = set()
    for u in sorted(SU.ALL, key=lambda x: (x["modified"], x["created"]), reverse=True):
        if len(seen_u) >= 40: break
        if u["id"] in seen_u: continue
        seen_u.add(u["id"])
        eurl = f'{base}{"/de" if lang == "de" else ""}/entity/{u["eids"][0]}/'
        cards.append((u["modified"], "update", f'<div class="hub-card" data-k="update"><div class="kicker">{esc(T(lang, "Update", "Update"))} · {esc(u["src"])}</div><h3><a href="{esc(eurl)}">{esc(u["title"])}</a></h3><p class="mut">{publication_date(u["modified"][:10], lang)}</p></div>'))
        tag("Microsoft", u["eids"], u["title"])
    _sel, _fbk = pick(C["cv"], lang)
    for e in _sel:
        d = __import__("datetime").datetime.fromtimestamp(e["published"]).strftime("%Y-%m-%d")
        h = f'<div class="thumb" data-k="creatorvideo"><a href="{base}{pfx(e["lang"])}/community/video/{e["slug"]}/"><figure class="cover" style="margin-inline:0"><img src="https://i.ytimg.com/vi/{e["video_id"]}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"></figure><h3>{esc(e["title"])}</h3></a><p>{esc(e["name"])} · {publication_date(d, lang)}</p></div>'
        if _fbk: h = _fb(h, lang, "").replace("</h3></a><p>", f'</h3></a><p>{esc(EN_WORD.get(lang, "English"))} · ', 1)
        cards.append((d, "creatorvideo", h))
        tag(e["name"], e.get("topics"), e["title"])
    for v in videos[:24]:
        cards.append((str(v["date"])[:10], "video", vid_html(v).replace('<div class="thumb">', '<div class="thumb" data-k="video">', 1)))
        tag("Mirko Peters", [], str(v["e"]["title"]))
    cards.sort(key=lambda x: x[0], reverse=True)
    import re as _re0
    _seen_t, _dedup = set(), []   # T6: keine identischen Titel je Art (doppelt gelistete Artikel)
    for c_ in cards:
        _m = _re0.search(r'data-q="([^"]*)"', c_[2]); _key = (c_[1], _m.group(1) if _m else c_[2][:200])
        if _key in _seen_t: continue
        _seen_t.add(_key); _dedup.append(c_)
    cards = order_cards(_dedup)
    labels = [("all", T(lang, "All", "Alle")), ("blog", UI[lang]["articles"]), ("podcast", UI[lang]["podcasts"]),
              ("video", UI[lang]["videos"]), ("event", T(lang, "Events", "Events"))]
    _key = "root" if root else lang
    MORE[_key] = [h for _, _k, h in cards[N_FIRST:]]
    _prefix = "" if root else lang + "/"
    _version = hub_version([h for _, _k, h in cards], base, _prefix, rewrite=__import__("site_r2").rewrite)
    _home = f"{base}/{_prefix}"
    _stem = f"{_home}hub-{_version}"
    tabs = {}
    chips = []
    for k, label in labels:
        first = ""
        if k != "all":
            rows = [h for _, kind, h in cards if kind == k or (k == "video" and kind == "creatorvideo")]
            if k == "podcast":
                # The community feeds may publish hundreds of entries between
                # two local episodes. Keep both sources on page one.
                own = [h for h in rows if 'data-show="main"' in h]
                rest = [h for h in rows if 'data-show="main"' not in h]
                n = min(len(own), len(rest))
                rows = [h for pair in zip(own, rest) for h in pair] + own[n:] + rest[n:]
            if not rows:
                continue
            if MORE[_key]:
                tabs[k] = rows
                first = f' data-first="{_stem}-{k}-1.json"'
        chips.append(f'<button hidden type="button" class="hub-f" data-k="{k}"{first} aria-controls="hub" aria-pressed="{str(k == "all").lower()}">{esc(label)}</button>')
    PAGES[_key] = {"lang": lang, "prefix": _prefix, "version": _version, "tabs": tabs}
    _mb = f'<p><a class="btn" id="hub-more" href="{_home}page/2/" rel=next>{esc(T(lang, "Load more", "Mehr laden"))}</a></p>' if MORE[_key] else ""
    _data = f' data-more="{_stem}-more.json" data-next="{_stem}-2.json" data-version="{_version}" data-home="{_home}"' if MORE[_key] else ""
    retry = esc(T(lang, "Could not load. Please try again.", "Laden fehlgeschlagen. Bitte erneut versuchen."))
    return (CSS + f'<div class="hub-tabs" role="group" aria-label="{esc(T(lang, "Filter", "Filter"))}">{"".join(chips)}</div>'
            f'<div id="hub-status" role="status" data-retry="{retry}"></div><div id="hub" class="thumbs"{_data}>'
            + "".join(h for _, _k, h in cards[:N_FIRST]) + "</div>" + _mb + JS.replace("%N%", str(N_FIRST)))


def tab_pages(page, base):
    """Filterseiten enthalten auch die ersten Treffer, damit sie eigenstaendig und klein bleiben."""
    for kind, cards in page["tabs"].items():
        stem = f'{page["prefix"]}hub-{page["version"]}-{kind}'
        for i in range(0, len(cards), N_FIRST):
            n = i // N_FIRST + 1
            yield f"{stem}-{n}.json", {
                "version": page["version"], "cards": cards[i:i + N_FIRST],
                "next": f"{base}/{stem}-{n + 1}.json" if i + N_FIRST < len(cards) else None,
            }
