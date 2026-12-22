"""Startseite als Inhalts-Hub: Blog, Community-Podcast, Events und Stick-Man-Videos gemischt, mit Filter (Stick-Man-Videos sind ein Filter-Punkt von vielen)."""
import site_ename as EN   # Namen der Entitaeten in der Sprache der Seite (Linktexte Paket 4)
from datetime import date
from site_i18n import pfx, T
from site_learn import esc, _fetch_json, ENTS

_C = {}


def _load(api):
    if not _C:
        import site_blog, site_podcast, site_events, site_video, site_library, site_updates
        site_updates.load(api)
        _C["cv"] = site_video.fetch_videos(api); _C["posts"] = site_blog.fetch_posts(api); _C["eps"] = site_podcast.fetch_eps(api); _C["events"] = site_events.fetch_events(api)
        _C["lib"] = site_library.fetch_items(api); _C["feed"] = (_fetch_json(f"{api}/api/feed/export") or {}).get("items", [])
    return _C


CSS = ('<style>.hub-f{font:inherit;cursor:pointer;border:1px solid var(--bd);border-radius:2em;padding:.4em 1em;margin:.2em .3em .2em 0;background:var(--card);color:inherit}'
       '.hub-f[aria-pressed=true]{border-color:var(--ac);font-weight:700}.hub-card .kicker{margin-bottom:.3em}.hub-card{border:1px solid var(--bd);border-radius:.6em;padding:.9em 1em;background:var(--card)}'
       '.hub-card a{text-decoration:none}.hub-card h3{margin:.1em 0 .3em}.hub-ctl{display:flex;flex-wrap:wrap;gap:.5em;margin:.6em 0}.hub-ctl input,.hub-ctl select{font:inherit;padding:.4em .7em;border:1px solid var(--bd);border-radius:.4em;background:var(--card);color:inherit;max-width:100%}.hub-card[hidden],.thumb[hidden]{display:none}</style>')
# Nur die ersten N Karten stehen im HTML. Neue Clients laden einen versionierten Snapshot;
# hub-more.json bleibt fuer alte Clients. Entfernte Snapshots wechseln auf die HTML-Seite.
JS = '''<script>(function(){
  var H=document.getElementById("hub"),b=[].slice.call(document.querySelectorAll(".hub-f")),N=%N%,NM=%NAMES%,
      q=document.getElementById("hub-q"),sa=document.getElementById("hub-a"),st=document.getElementById("hub-t"),
      sel=document.getElementById("hub-sel"),mb=document.getElementById("hub-more"),S={k:"all",ts:[]},L=null,
      F=!H.dataset.more,A=0,next=H.dataset.next;
  function cs(){return [].slice.call(H.querySelectorAll("[data-k]"))}
  function busy(on){H.setAttribute("aria-busy",on?"true":"false");if(mb)mb.setAttribute("aria-disabled",on?"true":"false")}
  function stale(){var e=Error("Hub snapshot expired");e.stale=true;return e}
  function more(cb,all){
    // The pending request calls ap() after completion, using the latest filter state.
    if(L)return;
    if(F){if(cb)cb();return}
    var full=all||!next,url=full?H.dataset.more:next;
    busy(true);
    L=fetch(url).then(function(r){if(r.status===404||r.status===410)throw stale();if(!r.ok)throw Error("Hub HTTP "+r.status);return r.json()}).then(function(j){
      if(j.version!==H.dataset.version)throw stale();
      if(!Array.isArray(j.cards))throw Error("Invalid hub page");
      var cards=full?j.cards.slice(A):j.cards,t=document.createElement("template");
      t.innerHTML=cards.join("");H.appendChild(t.content);A+=cards.length;
      N=full?1e9:N+cards.length;F=full||!j.next;next=full?null:j.next;
      if(mb){mb.hidden=F;if(j.href&&!full)mb.href=j.href}
      L=null;busy(false);if(cb)cb();return true;
    }).catch(function(e){L=null;busy(false);if(e.stale)location.assign(full?H.dataset.home:mb.href);return false});
  }
  function ap(){
    var n=0,ql=q?q.value.trim().toLowerCase():"",a=sa?sa.value:"",f=S.k!=="all"||ql||a||S.ts.length;
    if(f&&!F){more(ap,true);return}
    b.forEach(function(x){x.setAttribute("aria-pressed",x.dataset.k===S.k?"true":"false")});
    cs().forEach(function(e){
      var t=(e.dataset.t||"").split(" "),ok=(S.k==="all"||e.dataset.k===S.k)&&(!a||e.dataset.a===a)&&(!ql||(e.dataset.q||"").indexOf(ql)>-1||(e.dataset.a||"").toLowerCase().indexOf(ql)>-1)&&S.ts.every(function(x){return t.indexOf(x)>-1});
      if(ok&&!f){ok=n<N;n++}e.hidden=!ok;
    });
    if(sel){sel.textContent="";S.ts.forEach(function(x){var s=document.createElement("button");s.type="button";s.className="hub-f";s.textContent=NM[x]+" ✕";s.title="%RM%";s.onclick=function(){S.ts=S.ts.filter(function(y){return y!==x});ap()};sel.appendChild(s)})}
  }
  b.forEach(function(x){x.addEventListener("click",function(){S.k=x.dataset.k;ap()})});
  if(mb)mb.addEventListener("click",function(e){e.preventDefault();more(ap)});
  if(q)q.addEventListener("input",ap);if(sa)sa.addEventListener("change",ap);
  if(st)st.addEventListener("change",function(){if(st.value&&S.ts.indexOf(st.value)<0)S.ts.push(st.value);st.value="";ap()});ap();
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
    data = json.dumps({"format": 1, "size": N_FIRST, "base": base, "prefix": prefix, "cards": cards}, ensure_ascii=False, separators=(",", ":"))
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
    """-> (Eintraege fuer die Startseite der Sprache, englischer Rueckfall?)."""
    if root: return list(items), False
    own = [x for x in items if (x.get("lang") or "en") == lang]
    if own or lang == "en": return own, False
    return [x for x in items if (x.get("lang") or "en") == "en"][:n], True


def _fb(h, lang, kicker):
    """Karte als englischer Rueckfall kennzeichnen: Sprachhinweis in der Kopfzeile, lang/hreflang fuer Leser und Suchmaschinen."""
    if kicker: h = h.replace(f"{kicker}</div>", f"{kicker} · {esc(EN_WORD.get(lang, 'English'))}</div>", 1)
    h = h.replace('class="hub-card"', 'class="hub-card" lang="en"', 1).replace('class="thumb"', 'class="thumb" lang="en"', 1)
    return h.replace("<a href=", '<a hreflang="en" href=', 1)


def hub(g, lang, base, api, videos, vid_html, root=False, posts=None):
    """videos: Liste von Episoden-Items (mit "date"), vid_html(item) -> HTML-Karte. posts: Blogbeitraege inkl. Sprachfassungen (sonst die
    Datenbank-Beitraege). Rückgabe: HTML-Block."""
    C = _load(api); today = date.today().isoformat(); cards = []
    def tag(author, topics, title):
        dd, kk, hh = cards[-1]
        hh = hh.replace(f'data-k="{kk}"', f'data-k="{kk}" data-a="{esc(author or "")}" data-t="{esc(" ".join(t for t in (topics or []) if t in ENTS))}" data-q="{esc((title or "").lower())}"', 1)
        cards[-1] = (dd, kk, hh)
    croot = f"{base}{pfx(lang)}/community/"
    _posts = sorted(C["posts"] if posts is None else posts, key=lambda p: -(p.get("published") or 0))
    _sel, _fbk = pick(_posts, lang, root, n=10**9 if root else 60)
    if not root and not _fbk: _sel = _sel[:BLOG_MAX_OWN]   # Sprachfassungen: hoechstens BLOG_MAX_OWN neueste Beitraege (der Rest steht im Blog-Verzeichnis der Sprache)
    _kb = esc(T(lang, "Blog", "Blog"))
    for p in _sel:
        d = __import__("datetime").datetime.fromtimestamp(p["published"]).strftime("%Y-%m-%d")
        h = f'<div class="hub-card" data-k="blog"><a href="{base}{pfx(p.get("lang") or "en")}/community/u/{p["handle"]}/blog/{p["slug"]}/"><div class="kicker">{_kb}</div><h3>{esc(p["title"])}</h3></a><p class="mut">{esc(p.get("summary") or "")} {esc(p["name"])} · {d}</p></div>'
        cards.append((d, "blog", _fb(h, lang, _kb) if _fbk else h))
        tag(p["name"], p.get("topics"), p["title"])
    _sel, _fbk = pick(C["eps"], lang, root, n=10**9 if root else FB_N)
    _kp = esc(T(lang, "Podcast", "Podcast"))
    for e in _sel:
        d = __import__("datetime").datetime.fromtimestamp(e["published"]).strftime("%Y-%m-%d")
        h = f'<div class="hub-card" data-k="podcast"><a href="{base}{pfx(e["lang"])}/community/podcast/{e["slug"]}/"><div class="kicker">{_kp}</div><h3>{esc(e["title"])}</h3></a><p class="mut">{esc(e["name"])} · {d}</p></div>'
        cards.append((d, "podcast", _fb(h, lang, _kp) if _fbk else h))
        tag(e["name"], e.get("topics"), e["title"])
    for ev in C["events"]:
        d = (ev.get("start") or "")[:10]
        if d and d >= today:
            cards.append((d, "event", f'<div class="hub-card" data-k="event"><a href="{croot}events/{ev["handle"]}/"><div class="kicker">{esc(T(lang, "Event", "Event"))}</div><h3>{esc(ev["title"])}</h3></a><p class="mut">{esc(d)}{(" · " + esc(ev["summary"][:110])) if ev.get("summary") else ""}</p></div>'))
            tag("", ev.get("topics"), ev["title"])
    import site_library as SL
    _sel, _fbk = pick(C["lib"], lang, root, n=10**9 if root else FB_N)
    for it in _sel:
        d = __import__("datetime").datetime.fromtimestamp(it["published"]).strftime("%Y-%m-%d")
        _kl = f'{esc(T(lang, "Library", "Bibliothek"))} · {esc(SL.kl(lang, it["kind"]))}'
        h = f'<div class="hub-card" data-k="library"><a href="{base}{pfx(it["lang"])}/community/library/{it["handle"]}-{it["slug"]}/"><div class="kicker">{_kl}</div><h3>{esc(it["title"])}</h3></a><p class="mut">{esc(it.get("summary") or "")} {esc(it["name"])} · {d}</p></div>'
        cards.append((d, "library", _fb(h, lang, _kl) if _fbk else h))
        tag(it["name"], it.get("topics"), it["title"])
    # Linktexte F1: Plattform mit eigenem Namen (Marke oder Domain) statt der Art ("Web"), wie site_feed.plat_of
    import site_feed
    for f in site_feed.public_items(C["feed"]):   # T6: GitHub-Aktivitaet (Commits, Stars) gehoert nicht in den oeffentlichen Feed
        d = __import__("datetime").datetime.fromtimestamp(f["published"]).strftime("%Y-%m-%d")
        who = f'{base}/community/{"c" if f["type"] == "o" else "u"}/{f["handle"]}/'
        cards.append((d, "feed", f'<div class="hub-card" data-k="feed"><div class="kicker">{esc(T(lang, "From the creators", "Von den Creatorn"))} · {esc(site_feed.plat_of(f))}</div><h3><a href="{(base + ("/de" if lang == "de" else "") + "/" + site_feed.path_of(f)) if f.get("id") else esc(f["url"])}">{esc(f["title"])}</a></h3><p class="mut"><a href="{who}">{esc(f["name"])}</a> · {d}</p></div>'))
        tag(f["name"], f.get("topics"), f["title"])
    import site_updates as SU
    seen_u = set()
    for u in sorted(SU.ALL, key=lambda x: (x["modified"], x["created"]), reverse=True):
        if len(seen_u) >= 40: break
        if u["id"] in seen_u: continue
        seen_u.add(u["id"])
        eurl = f'{base}{"/de" if lang == "de" else ""}/entity/{u["eids"][0]}/'
        cards.append((u["modified"], "update", f'<div class="hub-card" data-k="update"><div class="kicker">{esc(T(lang, "Update", "Update"))} · {esc(u["src"])}</div><h3><a href="{esc(eurl)}">{esc(u["title"])}</a></h3><p class="mut">{SU.day(u["modified"], lang)}</p></div>'))
        tag("Microsoft", u["eids"], u["title"])
    _sel, _fbk = pick(C["cv"], lang, root, n=10**9 if root else FB_N)
    for e in _sel:
        d = __import__("datetime").datetime.fromtimestamp(e["published"]).strftime("%Y-%m-%d")
        h = f'<div class="thumb" data-k="creatorvideo"><a href="{base}{pfx(e["lang"])}/community/video/{e["slug"]}/"><figure class="cover" style="margin-inline:0"><img src="https://i.ytimg.com/vi/{e["video_id"]}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"></figure><h3>{esc(e["title"])}</h3></a><p>{esc(e["name"])} · {d}</p></div>'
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
    counts = {}
    for _, k, _h in cards: counts[k] = counts.get(k, 0) + 1
    labels = [("all", T(lang, "All", "Alle")), ("blog", "Blog"), ("podcast", "Podcast"), ("event", T(lang, "Events", "Events")), ("library", T(lang, "Library", "Bibliothek")), ("feed", T(lang, "From the creators", "Von den Creatorn")), ("update", T(lang, "Microsoft updates", "Microsoft-Updates")), ("creatorvideo", T(lang, "Creator videos", "Creator-Videos")), ("video", T(lang, "Stick-man videos", "Stick-Man-Videos"))]
    chips = "".join(f'<button type="button" class="hub-f" data-k="{k}" aria-pressed="false">{esc(l)}{"" if k == "all" else " · " + str(counts.get(k, 0))}</button>' for k, l in labels if k == "all" or counts.get(k))
    cta = (f'<p><a class="btn main" href="{croot}">{esc(T(lang, "Your profile", "Zum Profil"))}</a> '
           f'<a class="btn" href="{croot}blog/">Blog</a> <a class="btn" href="{croot}podcast/">Podcast</a> <a class="btn" href="{croot}events/">Events</a> <a class="btn" href="{croot}library/">{esc(T(lang, "Library", "Bibliothek"))}</a> <a class="btn" href="{croot}guests/">{esc(T(lang, "Guest exchange", "Gäste-Börse"))}</a></p>')
    import re as _re
    auth, tcount = {}, {}
    for _, _k, h in cards:
        a = _re.search(r'data-a="([^"]*)"', h); t = _re.search(r'data-t="([^"]*)"', h)
        if a and a.group(1): auth[a.group(1)] = auth.get(a.group(1), 0) + 1
        for x in (t.group(1).split() if t else []): tcount[x] = tcount.get(x, 0) + 1
    aopts = "".join(f'<option value="{a}">{a} ({n})</option>' for a, n in sorted(auth.items(), key=lambda x: x[0].lower()))
    topts = "".join(f'<option value="{i}">{esc(EN.ename(ENTS[i], lang))} ({n})</option>' for i, n in sorted(tcount.items(), key=lambda x: EN.ename(ENTS[x[0]], lang).lower()))
    ctl = (f'<div class="hub-ctl"><input type="search" id="hub-q" placeholder="{esc(T(lang, "Search title or creator", "Titel oder Creator suchen"))}" aria-label="{esc(T(lang, "Search", "Suche"))}">'
           f'<select id="hub-a" aria-label="{esc(T(lang, "Creator", "Creator"))}"><option value="">{esc(T(lang, "All creators", "Alle Creator"))}</option>{aopts}</select>'
           f'<select id="hub-t" aria-label="{esc(T(lang, "Topic", "Thema"))}"><option value="">{esc(T(lang, "Add topic filter", "Thema hinzufügen"))}</option>{topts}</select></div><div id="hub-sel" aria-live="polite"></div>') if (auth or tcount) else ""
    _key = "root" if root else lang
    MORE[_key] = [h for _, _k, h in cards[N_FIRST:]]
    _prefix = "" if root else lang + "/"
    _version = hub_version([h for _, _k, h in cards], base, _prefix, rewrite=__import__("site_r2").rewrite)
    _more_url = f"{base}/{_prefix}hub-{_version}-more.json"
    PAGES[_key] = {"lang": "en" if root else lang, "prefix": _prefix, "version": _version}
    _p2 = f"{base}/{PAGES[_key]['prefix']}page/2/"   # eigene Adresse je Seite: Karten jenseits der ersten N stehen auf /page/2/, /page/3/ ... (generate_site)
    _mb = f'<p><a class="btn" id="hub-more" href="{_p2}" rel=next>{esc(T(lang, "Load more", "Mehr laden"))} ({len(cards) - N_FIRST})</a></p>' if len(cards) > N_FIRST else ""
    _next_url = f"{base}/{_prefix}hub-{_version}-2.json"
    _data = f' data-more="{_more_url}" data-next="{_next_url}" data-version="{_version}" data-home="{base}/{_prefix}"' if MORE[_key] else ""
    return (CSS + f'<div role="group" aria-label="{esc(T(lang, "Filter", "Filter"))}">{chips}</div>{ctl}<div id="hub" class="thumbs"{_data}>' + "".join(h for _, _k, h in cards[:N_FIRST]) + "</div>" + _mb + cta + JS.replace("%N%", str(N_FIRST)).replace("%NAMES%", __import__("json").dumps({i: EN.ename(ENTS[i], lang) for i in tcount}, ensure_ascii=False)).replace("%RM%", esc(T(lang, "remove", "entfernen"))))

