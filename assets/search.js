/* T37 Seitensuche: /search/ und /<lang>/search/. Fragt /api/search der Community-API (alle Sprachen, tippfehlertolerant)
   und zeigt Treffer mit Facetten (Typ, Sprache, Thema, Jahr). Filter stehen in der Adresse (?q=&type=&lang=&entity=&year=),
   damit Suchen teilbar sind. Leicht fuer INP: Eingabe entprellt, Arbeit nur in den fetch-Rueckrufen.
   Zaehlung (#156): nur Suchen, bei denen die Eingabe steht, tragen c=1 (die API zaehlt nur diese, anonym): Absenden, Adresse mit q, Klick auf
   Filter, "Mehr" oder einen Treffer, und 1,5 s Tipppause. Zwischenstaende beim Tippen ("sharepoint onl", "max.mustermann" vor dem @) zaehlen nicht. */
(function () {
  var box = document.getElementById("srch"); if (!box) return;
  var C = {}; try { C = JSON.parse(box.dataset.cfg || "{}"); } catch (e) { return; }
  var form = document.querySelector(".srch-f"), input = document.getElementById("srch-q");
  var fa = box.querySelector(".srch-fa"), out = box.querySelector(".srch-r");
  var panel = fa.closest && fa.closest("details"), active = panel && box.querySelector(".srch-active");
  var slim = panel && matchMedia("(max-width:760px)");
  if (panel) {
    panel.open = !slim.matches;
    slim.addEventListener("change", function () { panel.open = !slim.matches; });
  }
  var KEYS = ["type", "lang", "entity", "year"], st = { q: "", page: 1, f: {} }, timer = 0, settle = 0, seq = 0, items = [], counted = "";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function label(k, v) {
    if (k === "type") return (C.types || {})[v] || v;
    if (k === "lang") return (C.langs || {})[v] || v;
    if (k === "entity") return v.replace(/-/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    return v;
  }
  function readUrl() {
    var p = new URLSearchParams(location.search); st.q = (p.get("q") || "").trim(); st.f = {};
    KEYS.forEach(function (k) { var v = p.get(k); if (v) st.f[k] = v; });
  }
  function writeUrl() {
    var p = new URLSearchParams(); if (st.q) p.set("q", st.q);
    KEYS.forEach(function (k) { if (st.f[k]) p.set(k, st.f[k]); });
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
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
  function run(more, settled) {
    var my = ++seq;
    if (st.q.length < 2) {
      out.innerHTML = ""; fa.innerHTML = "";
      if (panel) { panel.hidden = true; active.innerHTML = ""; out.removeAttribute("aria-busy"); }
      return;
    }
    var page = more ? st.page + 1 : 1;
    if (!more) items = [];
    var p = params(page, settled);
    if (panel) {
      out.setAttribute("aria-busy", "true");
      if (!more) out.innerHTML = '<progress></progress>';
    }
    fetch(C.api + "/api/search?" + p, { credentials: "omit", referrerPolicy: "no-referrer" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { if (my !== seq) return; st.page = page; items = items.concat(j.results || []); render(j); })
      .catch(function () {
        if (my !== seq) return;
        out.innerHTML = '<p class="srch-c">' + esc(C.err) + '</p><button class="btn" type="button" data-retry="' + (more ? 1 : 0) + '">↻ ' + esc(form.querySelector("button").textContent) + '</button>';
      }).finally(function () { if (my === seq && panel) out.removeAttribute("aria-busy"); });
  }
  function render(j) {
    var total = j.total || 0;
    var h = '<p class="srch-c" tabindex="-1">' + esc((C.count || "{n}").replace("{n}", total.toLocaleString(C.lang))) + "</p>";
    if (!items.length) h += "<p>" + esc(C.none) + "</p>";
    else h += "<ol>" + items.map(function (r) {
      var language = r.other_lang ? (C.other || "in {lang}").replace("{lang}", label("lang", r.lang)) : label("lang", r.lang);
      var meta = [label("type", r.type), language, r.date || ""].filter(Boolean).join(" · ");
      var photo = typeof r.image === "string" && r.image.startsWith("https://img.m365.fm/")
        ? '<img class="result-pic" width="160" height="84" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' + esc(r.image) + '">' : "";
      return '<li><a href="' + esc(r.url) + '"' + (r.lang && r.lang !== C.lang ? ' hreflang="' + esc(r.lang) + '"' : "") + ">" + photo + esc(r.title) + '</a><div class="m">' + esc(meta) + "</div>" + (r.summary ? "<p>" + esc(r.summary) + "</p>" : "") + "</li>";
    }).join("") + "</ol>";
    if (items.length < total) h += '<p><button type="button" class="btn" data-more="1">' + esc(C.more) + "</button></p>";
    out.innerHTML = h;
    var fh = "", f = j.facets || {};
    KEYS.forEach(function (k) {
      var vals = Object.keys(f[k] || {}); if (!vals.length && !st.f[k]) return;
      vals.sort(function (a, b) { return k === "year" ? b.localeCompare(a) : (f[k][b] - f[k][a]); });
      fh += "<h2>" + esc((C.h || {})[k] || k) + "</h2>" + vals.slice(0, k === "entity" ? 15 : 20).map(function (v) {
        return '<button type="button" data-k="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + (st.f[k] === v) + '">' + esc(label(k, v)) + "<span>" + f[k][v] + "</span></button>";
      }).join("");
    });
    if (Object.keys(st.f).length) fh += '<p><button type="button" data-clear="1">' + esc(C.clear) + "</button></p>";
    fa.innerHTML = fh;
    if (panel) {
      panel.hidden = !fh;
      active.innerHTML = Object.keys(st.f).map(function (k) {
        return '<button type="button" data-k="' + k + '" data-v="' + esc(st.f[k]) + '">' + esc(label(k, st.f[k])) + ' ×</button>';
      }).join("");
    }
  }
  function filter(e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.clear) st.f = {};
    else { var k = b.dataset.k, v = b.dataset.v; if (st.f[k] === v) delete st.f[k]; else st.f[k] = v; }
    if (panel && slim.matches) { panel.open = false; panel.querySelector("summary").focus(); }
    writeUrl(); run(false, true);
  }
  fa.addEventListener("click", filter);
  if (active) active.addEventListener("click", filter);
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
  readUrl(); input.value = st.q; if (st.q) run(false, true);
})();
