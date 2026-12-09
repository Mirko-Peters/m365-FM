// Messung fuer alle Seiten (Freigabe Mirko 8.12.2026, Ladezeiten-Check Vorschlag 3): je HTML-Seitenantwort des Hauptwegs eine JSON-Zeile in den
// Workers Logs (m = "page", fuer R2-only-Seiten weiter "r2page"), Server-Timing zusaetzlich "rmap;dur=…" (Abruf show/redirects.json, wenn gebraucht)
// und "w;dur=…" (Gesamtzeit im Worker). Kein anderes Verhalten: Status, Koerper und uebrige Kopfzeilen bleiben; keine IP, kein User-Agent, keine Query.
import { test } from "node:test"; import assert from "node:assert/strict";
const store = new Map();
globalThis.caches = { default: { match: async (r) => { const x = store.get(r.url); return x ? x.clone() : undefined; }, put: async (r, res) => { store.set(r.url, res.clone()); } } };
const HTML = { "content-type": "text/html; charset=utf-8" };
let rmapFetches = 0, rmapStatus = 200;
globalThis.fetch = async (req) => {
  const r = typeof req === "string" ? new Request(req) : req, u = new URL(r.url);
  if (u.pathname === "/show/redirects.json") { rmapFetches++; return new Response(JSON.stringify({ "/old-podpage": "/show/" }), { status: rmapStatus, headers: { "content-type": "application/json" } }); }
  if (u.pathname === "/r2-build.txt") return new Response("b1\n", { headers: { "content-type": "text/plain" } });
  if (u.pathname === "/show/episodes/a/") return new Response("<html><head><title>a</title></head><body>gh folge</body></html>", { headers: HTML });
  if (u.pathname === "/about/") return new Response("<html>about</html>", { headers: HTML });   // alte Podpage-Adressen moeglich: Tabelle wird gefragt
  if (u.pathname === "/assets/a.css") return new Response("a{}", { headers: { "content-type": "text/css" } });
  return new Response("<html>404</html>", { status: 404, headers: HTML });
};
const { default: W, __resetR2Ready } = await import("../index.js");
const enc = (t) => new TextEncoder().encode(t).buffer;
const obj = (body, ct) => ({ httpEtag: '"r2"', uploaded: new Date("2026-11-16T08:00:00Z"), httpMetadata: { contentType: ct }, customMetadata: {}, arrayBuffer: async () => enc(body), text: async () => body, get body() { return new Response(body).body; } });
const B = { "pages/r2-build.txt": obj("b1\n", "text/plain; charset=utf-8"), "pages/entity/copilot/index.html": obj("<html>r2 entity</html>", "text/html; charset=utf-8") };
const PAGES = { get: async (k) => B[k] || null };
const run = async (r, e) => { const w = []; const res = await W.fetch(r, e, { waitUntil: (p) => w.push(p) }); await Promise.all(w); return res; };
const withCf = (r, cf) => { Object.defineProperty(r, "cf", { value: cf }); return r; };
const st = (r) => r.headers.get("server-timing") || "";
const lines = [], raw = [], log0 = console.log;
console.log = (...a) => { if (typeof a[0] === "string" && /^\{"m":"(r2)?page"/.test(a[0])) { raw.push(a[0]); lines.push(JSON.parse(a[0])); } else log0(...a); };
const reset = () => { lines.length = 0; raw.length = 0; store.clear(); __resetR2Ready(); };
const KEYS = ["m", "p", "src", "ready", "st", "cache", "edge", "r2", "origin", "rdy", "rmap", "rmapsrc", "w", "colo", "country"];

test("Fehler beim Abruf von show/redirects.json: rmapsrc=err, Antwort wie bisher (keine Weiterleitung, Seite von GitHub Pages)", async () => {
  reset(); rmapStatus = 500;
  try {
    const a = await run(new Request("https://www.m365.fm/about/"), { MIGRATED: "1" });
    assert.equal(a.status, 200); assert.equal(await a.text(), "<html>about</html>"); assert.match(st(a), /rmap;dur=\d+;desc="err"/); assert.equal(lines[0].rmapsrc, "err");
  } finally { rmapStatus = 200; rmapFetches = 0; }
});

test("Seite von GitHub Pages: eine Zeile m=page mit allen Feldern, Server-Timing rmap (erster Abruf: fetch) und w; keine IP, kein User-Agent, keine Query", async () => {
  reset();
  const r = withCf(new Request("https://www.m365.fm/about/?utm_source=x&email=geheim%40example.org", { headers: { "user-agent": "TestBrowser/1.0", "cf-connecting-ip": "203.0.113.7" } }),
    { colo: "FRA", country: "DE", asn: 64500, city: "Berlin", latitude: "52.5" });
  const a = await run(r, { MIGRATED: "1" });
  assert.equal(a.status, 200); assert.equal(await a.text(), "<html>about</html>");
  assert.match(st(a), /^src;desc="pages", ready;desc="off", origin;dur=\d+, rmap;dur=\d+;desc="fetch", w;dur=\d+$/);
  assert.equal(lines.length, 1); const l = lines[0];
  assert.deepEqual(Object.keys(l), KEYS, "genau diese Felder, in dieser Reihenfolge");
  assert.deepEqual([l.m, l.p, l.src, l.ready, l.st, l.r2, l.rdy, l.rmapsrc, l.colo, l.country], ["page", "/about/", "pages", "off", 200, null, null, "fetch", "FRA", "DE"]);
  for (const k of ["origin", "rmap", "w"]) assert.equal(typeof l[k], "number", k);
  for (const bad of ["utm", "geheim", "example.org", "TestBrowser", "203.0.113.7", "Berlin", "64500", "52.5"]) assert.ok(!raw[0].includes(bad), bad);
  assert.equal(rmapFetches, 1);
  const b = await run(new Request("https://www.m365.fm/about/"), { MIGRATED: "1" });
  assert.match(st(b), /rmap;dur=0;desc="mem", w;dur=\d+$/, "danach aus dem Speicher des Isolats"); assert.equal(lines[1].rmapsrc, "mem"); assert.equal(rmapFetches, 1);
});

test("Tabelle nicht gebraucht (ohne Umzug, oder Pfad unter /show/): kein rmap im Server-Timing, rmap null in der Zeile", async () => {
  reset();
  const a = await run(new Request("https://www.m365.fm/about/"), {});
  assert.doesNotMatch(st(a), /rmap/); assert.match(st(a), /, w;dur=\d+$/);
  assert.equal(lines[0].rmap, null); assert.equal(lines[0].rmapsrc, "");
  const b = await run(new Request("https://www.m365.fm/show/episodes/a/"), { MIGRATED: "1" });
  assert.equal(await b.text(), "<html><head><title>a</title></head><body>gh folge</body></html>"); assert.doesNotMatch(st(b), /rmap/); assert.equal(lines[1].rmap, null);
});

test("R2-only-Seite: kalt (r2direct) und danach warm (r2) weiter m=r2page, dazu rdy und cache", async () => {
  reset();
  const env = { PAGES, MIGRATED: "1", R2_PRIMARY: "1" };
  const a = await run(withCf(new Request("https://www.m365.fm/entity/copilot/"), { colo: "AMS", country: "NL" }), env);
  assert.equal(await a.text(), "<html>r2 entity</html>");
  assert.match(st(a), /^src;desc="r2direct", ready;desc="cold", r2;dur=\d+, rmap;dur=\d+;desc="(mem|fetch)", w;dur=\d+$/);
  const l = lines[0];
  assert.deepEqual([l.m, l.src, l.ready, l.cache, l.origin, l.colo, l.country], ["r2page", "r2direct", "cold", "MISS", null, "AMS", "NL"]);
  assert.equal(typeof l.r2, "number"); assert.equal(typeof l.rdy, "number");
  const b = await run(new Request("https://www.m365.fm/entity/copilot/"), env);
  assert.match(st(b), /^src;desc="r2", ready;desc="mem", r2;dur=\d+, rmap;dur=0;desc="mem", w;dur=\d+$/);
  assert.equal(lines.length, 2); assert.deepEqual([lines[1].m, lines[1].src, lines[1].ready], ["r2page", "r2", "mem"]);
});

test("Keine Zeile und kein w fuer Dateien, Weiterleitungen und interne Pfade; Weiterleitung unveraendert", async () => {
  reset();
  const c = await run(new Request("https://www.m365.fm/assets/a.css"), { MIGRATED: "1" });
  assert.equal(await c.text(), "a{}"); assert.doesNotMatch(st(c), /w;dur/);
  const r = await run(new Request("https://www.m365.fm/old-podpage"), { MIGRATED: "1" });
  assert.equal(r.status, 301); assert.equal(r.headers.get("location"), "https://www.m365.fm/show/"); assert.doesNotMatch(st(r), /w;dur|rmap/);
  const i = await run(new Request("https://www.m365.fm/__r2c/x/"), { MIGRATED: "1" });
  assert.equal(i.status, 404);
  assert.equal(lines.length, 0);
});

test("404-Seite von GitHub Pages wird mitgezaehlt (st=404)", async () => {
  reset();
  const a = await run(new Request("https://www.m365.fm/gibt-es-nicht/"), {});
  assert.equal(a.status, 404); assert.equal(lines[0].st, 404); assert.equal(lines[0].src, "pages");
});

test("Messzeile darf nie eine Antwort verhindern (console.log wirft)", async () => {
  reset();
  const prev = console.log; console.log = () => { throw new Error("log kaputt"); };
  try {
    const a = await run(new Request("https://www.m365.fm/show/episodes/a/"), {});
    assert.equal(a.status, 200); assert.match(st(a), /w;dur=\d+/);
  } finally { console.log = prev; }
});
