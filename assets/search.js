/* T37 Seitensuche: /search/ und /<lang>/search/. Fragt /api/search der Community-API (alle Sprachen, tippfehlertolerant)
   und zeigt Treffer mit Facetten (Typ, Sprache, Thema, Jahr). Filter stehen in der Adresse (?q=&type=&lang=&entity=&year=),
   damit Suchen teilbar sind. Leicht fuer INP: Eingabe entprellt, Arbeit nur in den fetch-Rueckrufen.
   Zaehlung (#156): nur Suchen, bei denen die Eingabe steht, tragen c=1 (die API zaehlt nur diese, anonym): Absenden, Adresse mit q, Klick auf
   Filter, "Mehr" oder einen Treffer, und 1,5 s Tipppause. Zwischenstaende beim Tippen ("sharepoint onl", "max.mustermann" vor dem @) zaehlen nicht. */
(function () {
  var box = document.getElementById("srch"); if (!box) return;
  var C = {}; try { C = JSON.parse(box.dataset.cfg || "{}"); } catch (e) { return; }
  var form = document.querySelector(".srch-f"), input = document.getElementById("srch-q");
  var out = box.querySelector(".srch-items"), title = box.querySelector(".srch-c");
  var filters = typeof createSearchFilters === "function" && createSearchFilters(C, form, box, function (next, hint) {
    clearTimeout(timer);
    clearTimeout(settle);
    st.q = input.value.trim();
    st.f = next;
    writeUrl(true);
    run(false, true, hint);
  });
  var KEYS = ["type", "lang", "entity", "year"], st = { q: "", page: 1, f: {} }, timer = 0, settle = 0, seq = 0, items = [], counted = "";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var label = filters ? filters.name : function (k, v) { return v; };
  var dates = new Intl.DateTimeFormat(C.lang, { dateStyle: "medium", timeZone: "UTC" });
  function snippet(r) {
    // Older index partitions contain blog intros cut at exactly 155 characters.
    // Drop a possibly incomplete final word until the whole index has refreshed.
    var s = r.summary || "";
    if (r.type === "blog" && s.length === 155 && /[\p{L}\p{N}]$/u.test(s) && s.lastIndexOf(" ") > 105) {
      return s.slice(0, s.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/u, "") + "…";
    }
    return s;
  }
  function readUrl() {
    var p = new URLSearchParams(location.search); st.q = (p.get("q") || "").trim(); st.f = {};
    KEYS.forEach(function (k) { var v = p.get(k); if (v) st.f[k] = v; });
  }
  function writeUrl(push) {
    var p = new URLSearchParams(); if (st.q) p.set("q", st.q);
    KEYS.forEach(function (k) { if (st.f[k]) p.set(k, st.f[k]); });
    var url = location.pathname + (p.toString() ? "?" + p : "");
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  }
  function params(page, count) {
    var p = new URLSearchParams({ q: st.q, pref: C.lang || "en", page: String(page), size: "20", faceted: "1" });
    KEYS.forEach(function (k) { if (st.f[k]) p.set(k, st.f[k]); });
    if (count && st.q !== counted) { counted = st.q; p.set("c", "1"); }
    return p;
  }
  function count() {   // Tipppause oder Trefferklick ohne neue Suche: nur zaehlen (keepalive, Antwort egal)
    if (st.q.length < 2 || st.q === counted) return;
    try { fetch(C.api + "/api/search?" + params(1, true), { credentials: "omit", referrerPolicy: "no-referrer", keepalive: true }).catch(function () {}); } catch (e) { /* egal */ }
  }
  function run(more, settled, hint) {
    var my = ++seq;
    if (Array.from(st.q).length < 2) {
      out.innerHTML = "";
      title.textContent = "";
      if (filters) {
        filters.reset();
        out.removeAttribute("aria-busy");
      }
      return;
    }
    var page = more ? st.page + 1 : 1;
    if (!more) items = [];
    var p = params(page, settled);
    if (filters) {
      out.setAttribute("aria-busy", "true");
      if (!more) {
        filters.pending();
        title.textContent = hint || C.busy;
        out.replaceChildren();
      }
    }
    fetch(C.api + "/api/search?" + p, { credentials: "omit", referrerPolicy: "no-referrer" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        if (my !== seq) return;
        if (!Array.isArray(j.results) || !Number.isInteger(j.total)) throw new Error("results");
        st.page = page;
        items = items.concat(j.results);
        render(j);
      })
      .catch(function () {
        if (my !== seq) return;
        title.textContent = C.err;
        if (filters) filters.reset();
        out.innerHTML = '<button class="btn" type="button" data-retry="' + (more ? 1 : 0) + '">↻ ' + esc(form.querySelector("button").textContent) + '</button>';
      }).finally(function () { if (my === seq && filters) out.removeAttribute("aria-busy"); });
  }
  function render(j) {
    var total = j.total || 0;
    if (filters) {
      filters.render(j);
      title.textContent = filters.count(total, j.unfilteredTotal);
    }
    var h = "";
    if (!items.length) h += "<p>" + esc(C.none) + "</p>";
    else h += "<ol>" + items.map(function (r, i) {
      var url;
      try { url = new URL(r.url, location.origin); } catch (e) { return ""; }
      if (!r.url || !r.title || url.origin !== location.origin || url.username || url.password) return "";
      var language = r.other_lang ? (C.other || "in {lang}").replace("{lang}", label("lang", r.lang)) : label("lang", r.lang);
      var date = /^\d{4}-\d{2}-\d{2}$/.test(r.date) ? Date.parse(r.date) : NaN;
      var meta = [label("type", r.type), language, isNaN(date) ? r.date : dates.format(date)].filter(Boolean).join(" · ");
      var photo = typeof r.image === "string" && r.image.startsWith("https://img.m365.fm/")
        ? '<img class="result-pic" width="160" height="84" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + esc(r.image) + '">' : "";
      var lang = r.lang && r.lang !== C.lang ? ' lang="' + esc(r.lang) + '"' : "";
      var id = "srch-title-" + i;
      return '<li><a href="' + esc(url.href) + '" aria-labelledby="' + id + '"' + (lang ? ' hreflang="' + esc(r.lang) + '"' : "") + ">" + photo +
        '<span class="srch-text"><strong id="' + id + '" dir="auto"' + lang + ">" + esc(r.title) + '</strong><span class="m">' +
        esc(meta) + "</span></span>" + (r.summary ? '<span class="srch-snippet" dir="auto"' + lang + ">" + esc(snippet(r)) + "</span>" : "") + "</a></li>";
    }).join("") + "</ol>";
    if (items.length < total) h += '<p><button type="button" class="btn" data-more="1">' + esc(C.more) + "</button></p>";
    out.innerHTML = h;
  }
  out.addEventListener("click", function (e) {
    var retry = e.target.closest("[data-retry]");
    if (retry && retry.dataset) run(retry.dataset.retry === "1", false);
    else if (e.target.closest("[data-more]")) run(true, true);
    else if (e.target.closest("a")) count();
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); clearTimeout(timer); clearTimeout(settle); st.q = input.value.trim(); writeUrl(); run(false, true); });
  input.addEventListener("input", function () {
    ++seq; clearTimeout(timer); clearTimeout(settle);
    timer = setTimeout(function () { st.q = input.value.trim(); writeUrl(); run(false); }, 350);
    settle = setTimeout(function () { if (st.q === input.value.trim()) count(); }, 1500);
  });
  function restore() {
    clearTimeout(timer);
    clearTimeout(settle);
    readUrl();
    input.value = st.q;
    if (filters) {
      filters.render(null, st.f);
      st.f = filters.values();
    }
    if (filters || st.q) run(false, true);
  }
  if (filters) window.addEventListener("popstate", restore);
  restore();
})();
