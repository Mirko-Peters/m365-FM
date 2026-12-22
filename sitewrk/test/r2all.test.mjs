// Vollumzug (Wunsch Mirko 15.12.2026 "alles umziehen"): R2_ALL="1" liefert alles ausser Bildern aus dem Bucket, ohne Bau-Kennung (kein /r2-build.txt,
// kein checkBuild), Spiegel-Objekte (src=docs) gelten, Kanten-Cache /__r2f<pfad>. Was fehlt, geht durch die 404-Kette wie bisher. Lesefehler des Buckets
// werden nie als "fehlt" gemerkt (auch ohne R2_ALL) und ergeben mit R2_OUTAGE_503="1" eine 503 mit Wartungsseite statt eines 404.
import { test } from "node:test"; import assert from "node:assert/strict";
const store = new Map(); let origins = [], buildFetches = 0;
globalThis.caches = { default: { match: async (r) => { const x = store.get(r.url); return x ? x.clone() : undefined; }, put: async (r, res) => { store.set(r.url, res.clone()); } } };
const HTML = { "content-type": "text/html; charset=utf-8" };
let pagesHas = {};   // Pfad -> Text: was GitHub Pages (Rueckfall-Satz) liefert
globalThis.fetch = async (req) => {
  const r = typeof req === "string" ? new Request(req) : req, u = new URL(r.url);
  if (u.pathname === "/show/redirects.json") return new Response('{"/show/episodes/alt":"/show/episodes/neu/"}', { headers: { "content-type": "application/json" } });
  if (u.pathname === "/r2-build.txt") { buildFetches++; return new Response("b1\n", { headers: { "content-type": "text/plain" } }); }
  origins.push(u.pathname);
  if (u.pathname in pagesHas) return new Response(pagesHas[u.pathname], { headers: /\.png$/.test(u.pathname) ? { "content-type": "image/png" } : HTML });
  return new Response("<html>pages 404</html>", { status: 404, headers: HTML });
};
const { default: W, __resetR2Ready, r2All, pagesFallback, ALL_BUILD, OUTAGE_RETRY, r2KeyOk, R2_KEY_MAX } = await import("../index.js");
const enc = (t) => new TextEncoder().encode(t).buffer;
const UP = new Date("2026-12-15T08:00:00Z");
const obj = (body, ct, meta = {}) => ({ size: body.length, httpEtag: '"r2"', uploaded: UP, httpMetadata: { contentType: ct }, customMetadata: meta, arrayBuffer: async () => enc(body), text: async () => body, get body() { return new Response(body).body; } });
const B = {
  "pages/r2-build.txt": obj("b0\n", "text/plain; charset=utf-8"),   // passt NICHT zu GitHub Pages (b1): mit R2_ALL egal
  "pages/index.html": obj("<html>r2 start</html>", "text/html; charset=utf-8", { src: "docs" }),
  "pages/de/index.html": obj("<html>r2 de start</html>", "text/html; charset=utf-8", { src: "docs" }),
  "pages/show/index.html": obj("<html>r2 show</html>", "text/html; charset=utf-8", { src: "docs" }),
  "pages/entity/x/index.html": obj("<html>r2 entity</html>", "text/html; charset=utf-8"),
  "pages/de/show/episodes/x/index.html": obj("<html>r2 de folge</html>", "text/html; charset=utf-8"),
  "pages/weg/index.html": obj("<html>alt</html>", "text/html; charset=utf-8", { src: "docs", gone: "1" }),
  "pages/sitemap.xml": obj("<sitemapindex/>", "application/xml; charset=utf-8", { src: "docs" }),
  "pages/sitemap-en-blog.xml": obj("<urlset/>", "application/xml; charset=utf-8", { src: "docs" }),
  "pages/episodes.json": obj('{"count":2}', "application/json; charset=utf-8", { src: "docs" }),
  "pages/feed.xml": obj("<rss/>", "application/rss+xml; charset=utf-8", { src: "docs" }),
  "pages/assets/big.pdf": obj("%PDF-1.7 ganz", "application/pdf", { src: "docs" }),
  "pages/assets/logo.png": obj("PNG-r2", "image/png", { src: "docs" }),
};
let broken = new Set();   // Schluessel, deren Lesen wirft (Ausfall der Bindung)
const gets = [];
const PAGES = { get: async (k) => { gets.push(k); if (broken.has(k) || broken.has("*")) throw new Error("R2 down"); return B[k] || null; } };
const ENV = { PAGES, MIGRATED: "1", R2_PRIMARY: "1", R2_ALL: "1", R2_OUTAGE_503: "1", R2_EDGE_TTL: "86400" };
const req = (path, h = {}, method = "GET") => new Request("https://www.m365.fm" + path, { headers: { accept: "text/html", "user-agent": "curl/8", ...h }, method });
const run = async (r, e = ENV) => { const w = []; const res = await W.fetch(r, e, { waitUntil: (p) => w.push(p) }); await Promise.all(w); return res; };
const reset = () => { store.clear(); origins = []; buildFetches = 0; gets.length = 0; broken = new Set(); pagesHas = {}; __resetR2Ready(); };

test("Schalter: nur mit R2_ALL=1, R2_PRIMARY=1 und Bindung", () => {
  assert.equal(r2All(ENV), true);
  assert.equal(r2All({ ...ENV, R2_ALL: "0" }), false); assert.equal(r2All({ ...ENV, R2_PRIMARY: "0" }), false); assert.equal(r2All({ ...ENV, PAGES: undefined }), false);
  assert.equal(r2All({}), false); assert.equal(r2All(null), false);
  assert.match(ALL_BUILD, /-pfad$/, "Pfad-Schluessel /__r2f wie die Pfad-Kennung (Purge in tools/purge_changed.py)");
});
test("1+2: ohne Bau-Kennung (kein /r2-build.txt, kein pages/r2-build.txt), Spiegel-Objekte (src=docs) werden geliefert, Cache /__r2f, Server-Timing", async () => {
  reset();
  for (const [p, body] of [["/", "<html>r2 start</html>"], ["/de/", "<html>r2 de start</html>"], ["/show/", "<html>r2 show</html>"], ["/entity/x/", "<html>r2 entity</html>"], ["/de/show/episodes/x/", "<html>r2 de folge</html>"]]) {
    const r = await run(req(p)); assert.equal(r.status, 200, p); assert.equal(await r.text(), body, p);
    assert.equal(r.headers.get("x-m365-src"), "r2", p); assert.match(r.headers.get("server-timing") || "", /src;desc="r2", ready;desc="all"/, p);
  }
  const j = await run(req("/episodes.json")); assert.equal(j.status, 200); assert.equal(await j.text(), '{"count":2}'); assert.equal(j.headers.get("content-type"), "application/json; charset=utf-8");
  const f = await run(req("/feed.xml")); assert.equal(f.status, 200); assert.equal(f.headers.get("content-type"), "application/rss+xml; charset=utf-8");
  assert.equal(buildFetches, 0, "keine Abfrage der Bau-Kennung bei GitHub Pages"); assert.ok(!gets.includes("pages/r2-build.txt"), "keine Lesung der Kennung im Bucket");
  assert.deepEqual(origins, [], "kein Abruf bei GitHub Pages");
  assert.ok(store.has("https://www.m365.fm/__r2f/show/"), "Kanten-Cache unter /__r2f<pfad>");
  const n = gets.length; await run(req("/show/")); assert.equal(gets.length, n, "zweiter Abruf aus dem Kanten-Cache");
});
test("3: als entfernt markiert (gone=1) -> GitHub Pages und deren 404 (Kette wie bisher), kein zweites Lesen des Buckets", async () => {
  reset();
  const r = await run(req("/weg/")); assert.equal(r.status, 404); assert.deepEqual(origins, ["/weg/"]);
  assert.equal(gets.filter((k) => k === "pages/weg/index.html").length, 1, "r2Page nach dem 404 liest nicht noch einmal");
  assert.equal(r.headers.get("x-m365-outage"), null);
  const f = await run(req("/fehlt-ganz/")); assert.equal(f.status, 404, "Phantasie-Adresse: 404");
});
test("4: fehlt im Bucket -> LANG_EP (englisches Original), Einladung, Events, Profile wie bisher; GitHub Pages liefert, was es hat", async () => {
  reset();
  const ep = await run(req("/fr/show/episodes/neu-x/")); assert.equal(ep.status, 301); assert.equal(ep.headers.get("location"), "https://www.m365.fm/show/episodes/neu-x/");
  const iv = await run(req("/einladung/anna/")); assert.equal(iv.status, 302); assert.match(iv.headers.get("location"), /\/community\/\?ref=anna$/);
  const ev = await run(req("/de/community/events/meetup-1/")); assert.equal(ev.status, 302); assert.equal(ev.headers.get("location"), "https://www.m365.fm/de/community/events/");
  const co = await run(req("/community/c/firma/")); assert.equal(co.status, 302); assert.equal(co.headers.get("location"), "https://www.m365.fm/community/companies/");
  pagesHas["/nur-pages/"] = "<html>pages</html>";
  const np = await run(req("/nur-pages/")); assert.equal(np.status, 200); assert.equal(await np.text(), "<html>pages</html>", "noch nicht gespiegelt: GitHub Pages");
  const re = await run(req("/show/episodes/alt/")); assert.equal(re.status, 301, "umbenannte Folge (show/redirects.json)"); assert.equal(re.headers.get("location"), "https://www.m365.fm/show/episodes/neu/");
});
test("5: Lesefehler -> kein Fehlen-Merker; GitHub Pages 200 gilt, sonst 503 mit Wartungsseite; mit R2_OUTAGE_503=0 ein 404", async () => {
  reset();
  broken.add("pages/show/index.html"); pagesHas["/show/"] = "<html>pages show</html>";
  const a = await run(req("/show/")); assert.equal(a.status, 200); assert.equal(await a.text(), "<html>pages show</html>", "Rueckfall-Satz bzw. volles GitHub Pages");
  assert.ok(![...store.keys()].some((k) => k.includes("/__r2f/show/")), "kein Merker fuer den Lesefehler");
  broken.clear(); delete pagesHas["/show/"];
  const b = await run(req("/show/")); assert.equal(b.status, 200); assert.equal(await b.text(), "<html>r2 show</html>", "naechste Anfrage liest den Bucket erneut");
  reset(); broken.add("*"); pagesHas["/wartung/"] = "<html>Wartung</html>";
  const c = await run(req("/entity/x/")); assert.equal(c.status, 503); assert.equal(c.headers.get("retry-after"), String(OUTAGE_RETRY));
  assert.equal(c.headers.get("x-robots-tag"), "noindex"); assert.equal(c.headers.get("cache-control"), "no-store"); assert.equal(await c.text(), "<html>Wartung</html>");
  assert.equal(c.headers.get("content-type"), "text/html; charset=utf-8");
  const lep = await run(req("/fr/show/episodes/neu-x/")); assert.equal(lep.status, 503, "keine dauerhafte 301 auf das Original waehrend eines Ausfalls");
  const fi = await run(req("/episodes.json")); assert.equal(fi.status, 503); assert.equal(fi.headers.get("content-type"), "text/plain; charset=utf-8");
  delete pagesHas["/wartung/"];
  const d = await run(req("/entity/x/")); assert.equal(d.status, 503); assert.match(await d.text(), /Temporarily unavailable/, "ohne Wartungsseite: eingebauter Text");
  const h = await run(req("/entity/x/", {}, "HEAD")); assert.equal(h.status, 503); assert.equal(h.body, null);
  const e = await run(req("/entity/x/"), { ...ENV, R2_OUTAGE_503: "0" }); assert.equal(e.status, 404, "Notschalter: 404 wie bisher");
  pagesHas["/"] = "<html>pages start</html>";
  const s = await run(req("/")); assert.equal(s.status, 200, "Startseite aus dem Rueckfall-Satz"); assert.equal(await s.text(), "<html>pages start</html>");
});
test("5b: Lesefehler auch ohne R2_ALL (Bau-Kennung gueltig) nie als fehlt gemerkt; R2-only-Seite -> 503", async () => {
  reset();
  const e0 = { ...ENV, R2_ALL: "0", R2_PRIMARY: "1" };
  const B1 = { ...B, "pages/r2-build.txt": obj("b1\n", "text/plain; charset=utf-8") };
  const P1 = { get: async (k) => { gets.push(k); if (broken.has(k)) throw new Error("R2 down"); return B1[k] || null; } };
  const env = { ...e0, PAGES: P1 };
  await run(req("/x/"), env); await new Promise((r) => setTimeout(r, 10));   // Kennung im Hintergrund: b1 = b1
  broken.add("pages/entity/x/index.html"); origins = [];
  const a = await run(req("/entity/x/"), env); assert.equal(a.status, 503); assert.equal(a.headers.get("retry-after"), String(OUTAGE_RETRY));
  assert.ok(![...store.keys()].some((k) => /__r2[cf].*entity\/x\//.test(k)), "kein Fehlen-Merker");
  broken.clear();
  const b = await run(req("/entity/x/"), env); assert.equal(b.status, 200); assert.equal(await b.text(), "<html>r2 entity</html>");
  assert.equal(b.headers.get("x-m365-r2all"), null);
});
test("6: Pfad ohne / und ohne Endung -> 301 auf / (GitHub Pages 404, dann Kettenschritt), auch fuer Spiegel-Objekte", async () => {
  reset();
  const r = await run(req("/show?x=1")); assert.equal(r.status, 301); assert.equal(r.headers.get("location"), "https://www.m365.fm/show/?x=1");
  const n = await run(req("/gibtsnicht")); assert.equal(n.status, 404);
});
test("7: Range auf Dateien -> ganze Datei mit 200 aus R2 (GitHub Pages hat sie im Rueckfall-Modus nicht)", async () => {
  reset();
  const r = await run(req("/assets/big.pdf", { range: "bytes=0-3" })); assert.equal(r.status, 200); assert.equal(await r.text(), "%PDF-1.7 ganz"); assert.equal(r.headers.get("x-m365-src"), "r2");
  assert.deepEqual(origins, []);
  const e0 = await run(req("/assets/big.pdf", { range: "bytes=0-3" }), { ...ENV, R2_ALL: "0" }); assert.notEqual(e0.headers.get("x-m365-src"), "r2", "ohne R2_ALL wie bisher GitHub Pages");
});
test("8: Bilder und /r2-build.txt kommen von GitHub Pages, nie aus R2 zuerst", async () => {
  reset(); pagesHas["/assets/logo.png"] = "PNG-pages";
  const i = await run(req("/assets/logo.png")); assert.equal(i.status, 200); assert.equal(await i.text(), "PNG-pages"); assert.ok(!gets.includes("pages/assets/logo.png"));
  const k = await run(req("/r2-build.txt")); assert.equal(await k.text(), "b1\n"); assert.ok(!gets.includes("pages/r2-build.txt"));
});
test("9: Merker x-m365-r2all: 1 auf / und /sitemap.xml (auch HEAD, mit Query), nicht auf anderen Adressen und nie ohne R2_ALL", async () => {
  reset();
  for (const r of [req("/"), req("/sitemap.xml"), req("/sitemap.xml?worker-check=1", {}, "HEAD")]) assert.equal((await run(r)).headers.get("x-m365-r2all"), "1", r.url);
  const sm = await run(req("/sitemap.xml")); assert.equal(sm.headers.get("x-m365-sitemaps"), "r2"); assert.equal(sm.headers.get("x-m365-exports"), "r2");
  for (const p of ["/de/", "/show/", "/episodes.json"]) assert.equal((await run(req(p))).headers.get("x-m365-r2all"), null, p);
  pagesHas["/"] = "<html>pages start</html>"; pagesHas["/sitemap.xml"] = "<sitemapindex/>";
  for (const e of [{ ...ENV, R2_ALL: "0" }, { ...ENV, R2_PRIMARY: "0" }]) for (const p of ["/", "/sitemap.xml"]) assert.equal((await run(req(p), e)).headers.get("x-m365-r2all"), null, p);
  const pa = await run(new Request("https://partner.m365.fm/", { headers: { accept: "text/html" } }), { ...ENV, PARTNER_HOST: "partner.m365.fm" });
  assert.equal(pa.headers.get("x-m365-r2all"), null, "nicht auf partner.m365.fm (Dashboard unter /)");
  const de = await run(req("/", { "accept-language": "de-DE", "user-agent": "Mozilla/5.0" })); assert.equal(de.status, 302, "Sprachwahl unveraendert"); assert.equal(de.headers.get("x-m365-r2all"), "1");
});

// Gegenpruefung 15.12.2026: "src=docs gilt" getrennt von "ohne Bau-Kennung". PAGES_FALLBACK="1" ohne R2_ALL (Notschalter R2_ALL="0" im Rueckfall-Modus):
// GitHub Pages hat nur den Rueckfall-Satz; kalte Isolate und eine unpassende Kennung (hier: Bucket b0, GitHub Pages b1) duerfen kein 404 liefern.
const FB = { ...ENV, R2_ALL: "0", PAGES_FALLBACK: "1" };
test("10: Schalter PAGES_FALLBACK nur mit R2_PRIMARY=1 und Bindung", () => {
  assert.equal(pagesFallback(FB), true); assert.equal(pagesFallback({ ...FB, R2_ALL: "1" }), true, "unabhaengig von R2_ALL");
  assert.equal(pagesFallback({ ...FB, PAGES_FALLBACK: "0" }), false); assert.equal(pagesFallback({ ...FB, R2_PRIMARY: "0" }), false);
  assert.equal(pagesFallback({ ...FB, PAGES: undefined }), false); assert.equal(pagesFallback({}), false); assert.equal(pagesFallback(null), false);
});
test("11: R2_ALL=0 + PAGES_FALLBACK=1, Kennung passt nicht (kalt): Spiegel-Objekte nach dem 404 von GitHub Pages aus R2 (/__r2f), gone=1 und Kette wie bisher", async () => {
  reset();
  for (const [p, body] of [["/show/", "<html>r2 show</html>"], ["/de/", "<html>r2 de start</html>"], ["/entity/x/", "<html>r2 entity</html>"]]) {
    const r = await run(req(p), FB); assert.equal(r.status, 200, p); assert.equal(await r.text(), body, p);
    assert.doesNotMatch(r.headers.get("server-timing") || "", /ready;desc="all"/, p);
  }
  const sh = await run(req("/show/"), FB); assert.match(sh.headers.get("server-timing") || "", /src;desc="r2fallback"/);
  assert.ok(store.has("https://www.m365.fm/__r2f/show/"), "Pfad-Schluessel /__r2f (purge_changed --r2 leert ihn), nicht /__r2c");
  const j = await run(req("/episodes.json"), FB); assert.equal(j.status, 200); assert.equal(await j.text(), '{"count":2}', "Datei-Spiegel (src=docs) gilt");
  const sm = await run(req("/sitemap-en-blog.xml"), FB); assert.equal(sm.status, 200); assert.equal(sm.headers.get("content-type"), "application/xml; charset=utf-8");
  const rg = await run(req("/assets/big.pdf", { range: "bytes=0-3" }), FB); assert.equal(rg.status, 200); assert.equal(await rg.text(), "%PDF-1.7 ganz", "Range: ganze Datei");
  const sl = await run(req("/show?x=1"), FB); assert.equal(sl.status, 301); assert.equal(sl.headers.get("location"), "https://www.m365.fm/show/?x=1");
  const n = gets.filter((k) => k === "pages/weg/index.html").length;
  const g = await run(req("/weg/"), FB); assert.equal(g.status, 404, "gone=1 bleibt weg");
  assert.equal(gets.filter((k) => k === "pages/weg/index.html").length, n + 1, "einmal gelesen, kein zweiter Versuch ueber r2Page");
  const ep = await run(req("/fr/show/episodes/neu-x/"), FB); assert.equal(ep.status, 301, "LANG_EP wie bisher"); assert.equal(ep.headers.get("location"), "https://www.m365.fm/show/episodes/neu-x/");
  pagesHas["/assets/logo.png"] = "PNG-pages"; const im = await run(req("/assets/logo.png"), FB); assert.equal(await im.text(), "PNG-pages"); assert.ok(!gets.includes("pages/assets/logo.png"), "Bilder nie aus R2");
  pagesHas["/"] = "<html>pages start</html>"; const st = await run(req("/"), FB); assert.equal(await st.text(), "<html>pages start</html>", "Rueckfall-Satz liefert, was er hat");
  reset();
  const old = await run(req("/show/"), { ...FB, PAGES_FALLBACK: "0" }); assert.equal(old.status, 404, "ohne PAGES_FALLBACK (bisher): src=docs nach dem 404 verworfen");
});
test("12: Merker x-m365-pages-fallback: 1 auf / und /sitemap.xml mit PAGES_FALLBACK (auch ohne R2_ALL), x-m365-r2all nur mit R2_ALL", async () => {
  reset(); pagesHas["/"] = "<html>pages start</html>"; pagesHas["/sitemap.xml"] = "<sitemapindex/>";
  for (const p of ["/", "/sitemap.xml"]) {
    const a = await run(req(p, {}, "HEAD"), FB); assert.equal(a.headers.get("x-m365-pages-fallback"), "1", p); assert.equal(a.headers.get("x-m365-r2all"), null, p);
    const b = await run(req(p), { ...FB, R2_ALL: "1" }); assert.equal(b.headers.get("x-m365-pages-fallback"), "1", p); assert.equal(b.headers.get("x-m365-r2all"), "1", p);
    const c = await run(req(p), ENV); assert.equal(c.headers.get("x-m365-pages-fallback"), null, p + ": nur R2_ALL");
    const d = await run(req(p), { ...FB, R2_PRIMARY: "0" }); assert.equal(d.headers.get("x-m365-pages-fallback"), null, p);
  }
  assert.equal((await run(req("/show/"), FB)).headers.get("x-m365-pages-fallback"), null, "nicht auf anderen Adressen");
});
test("13: R2_ALL=0 + PAGES_FALLBACK=1 und Lesefehler: 503 mit Wartungsseite statt 404", async () => {
  reset(); broken.add("*"); pagesHas["/wartung/"] = "<html>Wartung</html>";
  const a = await run(req("/show/"), FB); assert.equal(a.status, 503); assert.equal(await a.text(), "<html>Wartung</html>");
  const b = await run(req("/episodes.json"), FB); assert.equal(b.status, 503);
  broken.clear();
  const c = await run(req("/show/"), FB); assert.equal(c.status, 200, "kein Fehlen-Merker nach dem Lesefehler");
});
test("14: zu langer R2-Schluessel (ueber 1024 Byte, die Bindung wirft) gilt als fehlt: 404 statt 503, der Bucket wird gar nicht gefragt", async () => {
  assert.equal(R2_KEY_MAX, 1024); assert.ok(r2KeyOk("pages/" + "x".repeat(1018))); assert.ok(!r2KeyOk("pages/" + "x".repeat(1019))); assert.ok(!r2KeyOk("pages/" + "ä".repeat(510)), "Bytes, nicht Zeichen");
  const P = { get: async (k) => { gets.push(k); if (new TextEncoder().encode(k).length > 1024) throw new Error("key too long"); return B[k] || null; } };
  const long = "/" + "a".repeat(1100) + "/";
  for (const e of [{ ...ENV, PAGES: P }, { ...ENV, PAGES: P, R2_ALL: "0" }, { ...ENV, PAGES: P, R2_ALL: "0", PAGES_FALLBACK: "1" }]) {
    reset();
    const a = await run(req(long), e); assert.equal(a.status, 404, "Scanner-Adresse: 404 wie GitHub Pages, keine 503");
    const f = await run(req("/sitemap-" + "b".repeat(1100) + ".xml"), e); assert.equal(f.status, 404);
    assert.ok(!gets.some((k) => new TextEncoder().encode(k).length > 1024), "kein Lesen mit zu langem Schluessel");
  }
});
