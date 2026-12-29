// D1-Kosten der Suche (Paket A, Punkte 5 und 9): Ratenlimit ueber die Bindung RL_SEARCH (Rueckfall D1), kurze Suchen aus dem Kanten-Cache.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { handleSearch, importEditionSearch } from "../src/search.js";

async function setup() {
  const { DatabaseSync } = await import("node:sqlite");
  const raw = new DatabaseSync(":memory:");
  const dir = new URL("../migrations/", import.meta.url);
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) raw.exec(readFileSync(new URL(f, dir), "utf-8"));
  raw.exec("CREATE VIRTUAL TABLE search_fts USING fts5(title,keywords,summary,tokenize='trigram'); INSERT INTO meta(k,v) VALUES('search_fts_tokenizer','trigram')");
  const docs = [["en:ai", "https://www.m365.fm/ai/", "AI agents"], ["en:azure", "https://www.m365.fm/azure/", "Azure basics"]];
  for (const [id, url, title] of docs) {
    raw.prepare("INSERT INTO search_doc(id,url,lang,type,title,title_norm,summary,keywords,entities,date,image,h,gone,updated,grp) VALUES(?,?,'en','page',?,?,'','','','2026-01-01','',?,0,1,'')").run(id, url, title, ` ${title.toLowerCase()} `, id);
    const { rowid } = raw.prepare("SELECT rowid FROM search_doc WHERE id=?").get(id);
    raw.prepare("INSERT INTO search_fts(rowid,title,keywords,summary) VALUES(?,?,'','')").run(rowid, title);
  }
  const sql = [];
  const db = { prepare(q) { const st = raw.prepare(q); let a = []; const o = { bind(...x) { a = x; return o; }, all: async () => { sql.push(q); return { results: st.all(...a) }; }, first: async () => { sql.push(q); return st.get(...a) ?? null; }, run: async () => { sql.push(q); const r = st.run(...a); return { meta: { changes: Number(r.changes) } }; } }; return o; }, async batch(s) { for (const x of s) await x.run(); } };
  return { raw, sql, env: { DB: db, SITE: "https://www.m365.fm", SESSION_SECRET: "t" } };
}
const call = (env, q, ip = "203.0.113.20", ctx) => {
  const req = new Request(`https://api-dub.m365.fm/api/search?q=${encodeURIComponent(q)}`, { headers: { "cf-connecting-ip": ip } });
  return handleSearch(env, req, new URL(req.url), (data, status = 200) => ({ data, status }), ctx);
};

test("Artikelbilder behalten nur aktuelle Vektoren bei unverändertem Text und unveränderten Metadaten", async () => {
  const { raw, env } = await setup();
  const doc = { id: "de:/test/", url: env.SITE + "/test/", type: "blog", lang: "de", title: "Teams verwalten" };
  const current = () => raw.prepare("SELECT d.h, v.h vector, d.image FROM search_doc d LEFT JOIN search_vector v ON v.id=d.id WHERE d.id=?").get(doc.id);
  const publish = async revision => {
    const id = String(revision).repeat(24);
    const pages = { get: async () => ({ json: async () => ({ id, rows: [{ doc, fetched: "2026-12-29T10:00:00Z" }] }) }) };
    return importEditionSearch({ ...env, CONTENT_RELEASES: "1", PAGES: pages }, { id, revision, parts: 1 });
  };
  await publish(1);
  const original = current().h;
  raw.prepare("INSERT INTO search_vector(id,vid,h) VALUES(?,'v1',?)").run(doc.id, original);
  doc.image = "https://img.m365.fm/i/teams.webp";
  await publish(2);
  assert.notEqual(current().h, original);
  assert.equal(current().image, doc.image);
  assert.equal(current().h, current().vector);
  doc.image = "";
  doc.title = "Teams freigeben";
  await publish(3);
  assert.notEqual(current().h, current().vector);
  doc.image = "https://img.m365.fm/i/updates.webp";
  await publish(4);
  assert.notEqual(current().h, current().vector, "ein veralteter Vektor bleibt zur Aktualisierung vorgemerkt");
});

test("Ratenlimit: mit RL_SEARCH keine D1-Zeile in ratelimit; abgelehnt -> 429; Bindung gestoert -> D1 wie bisher", async () => {
  const { raw, env } = await setup();
  const keys = [];
  let allow = true;
  const withRl = { ...env, RL_SEARCH: { async limit({ key }) { keys.push(key); return { success: allow }; } } };
  assert.equal((await call(withRl, "Azure")).status, 200);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM ratelimit").get().n, 0, "kein D1-Ratenlimit mit Bindung");
  assert.match(keys[0], /^search:[0-9a-f]{64}$/, "Schluessel ohne IP-Adresse");
  allow = false;
  assert.equal((await call(withRl, "Azure")).status, 429);
  const broken = { ...env, RL_SEARCH: { async limit() { throw new Error("down"); } } };
  const warn = console.warn; console.warn = () => {};
  try { assert.equal((await call(broken, "Azure")).status, 200); } finally { console.warn = warn; }
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM ratelimit").get().n, 1, "Rueckfall auf D1");
  const toml = readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8");
  assert.match(toml, /\[\[ratelimits\]\]\s*\nname = "RL_SEARCH"\s*\nnamespace_id = "\d+"\s*\nsimple = \{ limit = 60, period = 60 \}/);
  assert.ok(toml.indexOf("[[ratelimits]]") < toml.indexOf("[env.staging]"), "nur live; Staging nutzt D1");
});

test("Kurze Suche (< 3 Zeichen): zweiter Abruf aus dem Kanten-Cache ohne D1 und ohne Ratenlimit; lange Suchen nicht gecacht", async () => {
  const { sql, env } = await setup();
  const store = new Map(), old = globalThis.caches;
  globalThis.caches = { default: { async match(r) { const v = store.get(r.url); return v ? new Response(v) : undefined; }, async put(r, res) { store.set(r.url, await res.text()); } } };
  try {
    const first = await call(env, "AI");
    assert.equal(first.data.results[0].title, "AI agents");
    assert.equal(store.size, 1);
    sql.length = 0;
    const second = await call(env, "AI", "198.51.100.9");
    assert.deepEqual(second.data, first.data);
    assert.equal(sql.length, 0, "kein D1-Zugriff (weder Suche noch ratelimit)");
    await call(env, "Azure");
    assert.equal(store.size, 1, "Suchen ab 3 Zeichen bleiben ungecacht");
    const tasks = []; sql.length = 0;
    await call(env, "AI", "198.51.100.10", { waitUntil: (p) => tasks.push(p) });
    assert.equal(tasks.length, 0, "ohne c=1 keine Zaehlung");
    assert.ok([...store.keys()].every((k) => k.includes("/live/search-short/")));
    await call({ ...env, ENVIRONMENT: "staging" }, "AI");
    assert.equal(store.size, 2, "Staging bekommt einen eigenen Eintrag (gleiche Zone wie live)");
  } finally { globalThis.caches = old; }
});
test("blog aliases count once before filtering and pagination, including a replacement found by vector search", async t => {
  const { raw, env } = await setup();
  t.after(() => raw.close());
  env.RL_SEARCH = { limit: async () => ({ success: true }) };
  const doc = raw.prepare("INSERT INTO search_doc(id,url,lang,type,title,title_norm,summary,keywords,entities,date,image,h,gone,updated,grp) VALUES(?,?,?,'blog',?,?,'','',?,?,'',?,0,1,?)");
  const fts = raw.prepare("INSERT INTO search_fts(rowid,title,keywords,summary) VALUES(?,?,'','')");
  const slug = "how-to-secure-microsoft-365-copilot";
  function add(lang, who, name, topic, title = "Titelvergleich") {
    const path = "/community/u/" + who + "/blog/" + name + "/";
    const url = "https://www.m365.fm" + (lang === "en" ? "" : "/" + lang) + path;
    const r = doc.run(url, url, lang, title, " " + title.toLowerCase() + " ", topic, "2026-03-01", url, path);
    fts.run(r.lastInsertRowid, title);
    return url;
  }
  const old = add("de", "mirko-p", slug, "retired");
  const current = add("de", "mirko-p", slug + "-1", "current", "Datenschutz");
  const en = add("en", "mirko-p", slug + "-1", "current");
  const other = add("de", "other", slug, "independent");
  const lone = add("fr", "mirko-p", slug, "solo");
  const a = add("de", "mirko-p", "lesson", "independent");
  const b = add("de", "mirko-p", "lesson-1", "independent");
  async function find(args) {
    const u = new URL("https://api-dub.m365.fm/api/search");
    u.search = new URLSearchParams({ q: "Titelvergleich", pref: "de", type: "blog", ...args });
    return handleSearch(env, new Request(u), u, data => data);
  }
  // Only the old German match before semantic candidates arrive. An English replacement is insufficient.
  const partial = await find({ lang: "de", faceted: 1 });
  assert.ok(partial.results.some(r => r.url === old));
  assert.ok(!partial.results.some(r => r.url === current));
  // Full text only. The canonical Teams article is the one without a numeric suffix.
  const teams = "voicemail-in-teams-the-complete-guide-for-microsoft-teams-users-and-admins";
  add("nl", "mirko-p", teams + "-1", "oldvoice");
  const revised = add("nl", "mirko-p", teams, "voicemail");
  for (const faceted of [1, 0]) {
    const response = await find({ lang: "nl", faceted });
    assert.deepEqual(response.results.map(r => r.url), [revised]);
    assert.equal(response.facets.entity.oldvoice, undefined);
  }
  raw.prepare("INSERT INTO search_vector(id,vid,h) VALUES(?,'v1','1')").run(current);
  env.AI = { run: async () => ({ data: [Array(1024).fill(0.1)] }) };
  env.VEC = { query: async () => ({ matches: [{ id: "v1", score: 0.9 }] }) };
  for (const faceted of [1, 0]) {
    const response = await find({ lang: "de", faceted });
    assert.deepEqual(new Set(response.results.map(r => r.url)), new Set([current, other, a, b]));
    assert.equal(response.total, 4);
    assert.equal(response.facets.entity.current, 1);
    assert.equal(response.facets.entity.retired, undefined);
    assert.equal((await find({ lang: "de", faceted, size: 2, page: 3 })).results.length, 0);
    assert.deepEqual((await find({ lang: "fr", faceted })).results.map(r => r.url), [lone]);
    assert.deepEqual((await find({ lang: "en", faceted })).results.map(r => r.url), [en]);
  }
});

test("web facets narrow one bounded set, count translations once per option and keep semantic hits", async t => {
  const { raw, env, sql } = await setup();
  t.after(() => raw.close());
  env.RL_SEARCH = { limit: async () => ({ success: true }) };
  const doc = raw.prepare("INSERT INTO search_doc(id,url,lang,type,title,title_norm,summary,keywords,entities,date,image,h,gone,updated,grp) VALUES(?,?,?,?,?,?,'','',?,?,'',?,0,1,?)");
  const fts = raw.prepare("INSERT INTO search_fts(rowid,title,keywords,summary) VALUES(?,?,'','')");
  function add(id, lang, type, title, topics, year, group) {
    const url = "https://www.m365.fm/" + (lang === "en" ? "" : lang + "/") + id + "/";
    const result = doc.run(id, url, lang, type, title, " " + title.toLowerCase() + " ", topics, year + "-01-01", id, group);
    fts.run(result.lastInsertRowid, title);
  }
  for (let i = 0; i < 1140; i++) {
    const type = i % 3 ? "episode" : "blog";
    add("en-" + i, "en", type, "Teams training " + i, "teams,teams", "2024", "lesson-" + i);
    if (i % 3 === 0) add("de-" + i, "de", type, "Teams lernen " + i, "teams,azure", "2025", "lesson-" + i);
  }
  add("semantic", "de", "blog", "Zusammenarbeit im Büro", "teams,remote", "2026", "semantic");
  raw.exec("INSERT INTO search_vector(id,vid,h) VALUES('semantic','v1','1')");
  let vectors = 0;
  env.AI = { run: async () => ({ data: [Array(1024).fill(0.1)] }) };
  env.VEC = { query: async () => { vectors++; return { matches: [{ id: "v1", score: 0.9 }] }; } };
  async function search(filters = {}, q = "Teams") {
    const u = new URL("https://api-dub.m365.fm/api/search");
    u.search = new URLSearchParams({ q, pref: "de", faceted: "1", ...filters });
    return handleSearch(env, new Request(u), u, data => data);
  }
  const filters = {};
  let data = await search();
  const firstSearch = data;
  const initial = data.total;
  assert.equal(data.unfilteredTotal, initial);
  assert.deepEqual(data.withoutFacet, {});
  assert.equal(data.facets.entity.teams, data.total);
  assert.equal(data.facets.entity.remote, 1);
  assert.equal(data.facets.year["2026"], 1);
  assert.equal(vectors, 1);
  for (const [k, v] of [["type", "blog"], ["entity", "teams"], ["lang", "de"], ["year", "2026"]]) {
    const prev = data;
    filters[k] = v;
    data = await search(filters);
    assert.ok(data.total <= prev.total);
    assert.equal(data.unfilteredTotal, initial);
    assert.equal(data.withoutFacet[k], prev.total, k + " predicts the count after removing this filter");
    assert.equal(data.total, prev.facets[k][v], k + " predicts the next result count");
    assert.equal(data.total, data.facets[k][v]);
  }
  assert.equal(data.total, 1);
  assert.equal(data.results[0].title, "Zusammenarbeit im Büro");
  assert.equal(vectors, 1, "all five web searches for the same public topic share one vector ranking");
  const scans = sql.filter(q => q.includes("eligible AS"));
  assert.equal(scans.length, 1, "the four filter clicks need no new full-text scan");
  assert.ok(scans.every(q => (q.match(/search_fts MATCH/g) || []).length === 1),
    "the preferred language uses the same full-text matches as the main ranking");
  assert.equal(sql.filter(q => q.includes("candidates_1 AS MATERIALIZED")).length, 0,
    "one candidate set plus the locale boost, never a scan per facet");
  assert.equal(sql.filter(q => q.includes("JOIN search_vector sv")).length, 1);
  const saved = () => raw.prepare("SELECT v FROM meta WHERE k GLOB 'search_pool:*'").all();
  assert.equal(saved().length, 1);
  const pool = JSON.parse(saved()[0].v);
  assert.ok(pool.rows.length > 100 && pool.rows.every(a => a.length === 3 && a.every(Number.isSafeInteger)),
    "the snapshot only retains numerical references, versions and translation groups");
  assert.doesNotMatch(saved()[0].v, /teams|https:|Zusammenarbeit/i);
  const warmSql = sql.find(q => q.includes("JOIN json_each(m.v,'$.rows')"));
  const plan = raw.prepare("EXPLAIN QUERY PLAN " + warmSql).all("example", 1, 90).map(row => row.detail);
  assert.ok(plan.some(line => /SEARCH d USING INTEGER PRIMARY KEY/.test(line)), "verify visibility via rowid");
  assert.ok(plan.some(line => /SEARCH m USING INDEX/.test(line)), "one indexed membership lookup");
  assert.ok(!plan.some(line => /SCAN [md]\b/.test(line)));
  const again = await search();
  assert.equal(again.total, initial);
  assert.deepEqual(again.results.slice(1, 3), (await search({ size: "1", page: "2" })).results.concat(
    (await search({ size: "1", page: "3" })).results));
  assert.deepEqual(again, firstSearch, "warm results keep the ranking, language and metadata");
  raw.exec("UPDATE search_doc SET title='Überarbeiteter Artikel',updated=updated+1 WHERE id='semantic'");
  assert.equal((await search(filters)).results[0].title, "Überarbeiteter Artikel");
  raw.exec("UPDATE search_doc SET gone=1 WHERE id='semantic'");
  assert.equal((await search(filters)).total, 0, "withdrawn hits are also removed from facet counts");
  raw.exec("UPDATE search_doc SET gone=0 WHERE id='semantic'");
  raw.exec("UPDATE meta SET v=json_set(v,'$.expires',1) WHERE k GLOB 'search_pool:*'");
  assert.equal((await search(filters)).total, 1, "expired pools rebuild from the live index");
  raw.exec("UPDATE meta SET v='invalid' WHERE k GLOB 'search_pool:*'");
  assert.equal((await search(filters)).total, 1);
  assert.ok(JSON.parse(saved()[0].v).rows.length > 100);
  for (const extra of [{pref:"unknown"}, {faceted:"0"}]) await search(extra);
  await search({}, "Teams private query");
  assert.equal(saved().length, 1, "unsupported locales, free text and other clients cannot create entries");
  const entries = new Map(), old = globalThis.caches;
  globalThis.caches = { default: {
    async match(key) { const data = entries.get(key.url); return data && new Response(data); },
    async put(key, r) { entries.set(key.url, await r.text()); },
  } };
  try {
    const first = await search({}, "Teams private query");
    const before = sql.length;
    const second = await search({ lang: "de" }, "Teams private query");
    assert.equal(first.facets.lang.de, second.total);
    assert.ok(!sql.slice(before).some(q => q.includes("search_fts MATCH")), "free text also filters without a second FTS scan");
    assert.equal(entries.size, 2, "ranking and ordered references only");
    assert.doesNotMatch(JSON.stringify([...entries]), /private query|Teams lernen|Zusammenarbeit|en-1/);
    assert.equal(saved().length, 1);
    await search({}, "Teams user@example.com");
    assert.equal(entries.size, 2, "no snapshot for a private query");
  } finally { globalThis.caches = old; }
  assert.deepEqual((await search({ pref: "en" })).results[0].lang, "en");
  assert.equal(saved().length, 2, "one slot per supported language");
  raw.exec("DELETE FROM meta WHERE k GLOB 'search_pool:*'");
  raw.exec("CREATE TRIGGER fail_pool BEFORE INSERT ON meta WHEN NEW.k GLOB 'search_pool:*' BEGIN SELECT RAISE(ABORT,'storage unavailable'); END");
  assert.equal((await search(filters)).total, 1, "failed cache writes never take the search offline");
  delete env.AI;
  const lexical = await search();
  assert.equal(lexical.facets.entity.remote, undefined);
  assert.equal((await search({ lang: "en" })).total, lexical.facets.lang.en);
  const empty = await search(filters);
  assert.equal(empty.total, 0);
  assert.equal(empty.unfilteredTotal, lexical.total);
  assert.ok(empty.withoutFacet.year > 0);
  for (const k of Object.keys(filters)) {
    const remaining = { ...filters };
    delete remaining[k];
    assert.equal(empty.withoutFacet[k], (await search(remaining)).total);
  }
  const punctuation = await search(filters, "...");
  assert.equal(punctuation.unfilteredTotal, 0);
  assert.deepEqual(punctuation.withoutFacet, { type: 0, lang: 0, year: 0, entity: 0 });
  assert.equal((await search({ faceted: "0" })).unfilteredTotal, undefined);
  assert.equal((await search({}, "AI")).total, 1);
});

test("web filtering reuses only the vector IDs and ranking, checks withdrawals and never stores the query", async t => {
  const { raw, env } = await setup();
  t.after(() => raw.close());
  raw.exec("INSERT INTO search_vector(id,vid,h) VALUES('en:azure','v1','1')");
  let calls = 0, limits = 0;
  env.RL_SEARCH = { limit: async () => { limits++; return { success: true }; } };
  env.AI = { run: async () => {
    if (++calls > 1) throw Error("temporary model outage");
    return { data: [Array(1024).fill(0.1)] };
  } };
  env.VEC = { query: async () => ({ matches: [
    { id: "v1", score: 0.91, metadata: { grp: "lesson", doc: "do-not-store", url: "do-not-store" } },
  ] }) };
  const old = globalThis.caches, store = new Map(), writes = [];
  t.after(() => { globalThis.caches = old; });
  globalThis.caches = { default: {
    async match(key) { const data = store.get(key.url); return data && new Response(data); },
    async put(key, r) { writes.push(r.headers.get("cache-control")); store.set(key.url, await r.text()); },
  } };
  async function find(params = {}) {
    const u = new URL("https://api-dub.m365.fm/api/search");
    u.search = new URLSearchParams({ q: "agents", pref: "en", faceted: "1", ...params });
    return handleSearch(env, new Request(u), u, (data, status, headers) => {
      assert.equal(status, 200);
      assert.equal(headers["cache-control"], params.faceted === "0" ? "public, max-age=300" : "public, max-age=30");
      return data;
    });
  }
  const both = await find();
  assert.equal(both.total, 2);
  assert.equal((await find({ lang: "en" })).total, both.facets.lang.en);
  assert.equal((await find({ lang: "en", size: "1", page: "2" })).results.length, 1);
  assert.equal(calls, 1);
  assert.equal(limits, 3);
  assert.equal(store.size, 1);
  assert.ok(writes[0].includes("max-age=300"));
  assert.doesNotMatch(JSON.stringify([...store]), /agents|do-not-store|Azure basics|AI agents/i);
  raw.exec("UPDATE search_doc SET gone=1 WHERE id='en:azure'");
  assert.equal((await find({ lang: "en" })).total, 1, "cache never restores a deleted result");
  assert.equal((await find({ faceted: "0" })).total, 1, "other clients retain their original semantics");
  assert.equal(calls, 2);
  assert.equal(store.size, 1);
  await find({ q: "user@example.com" });
  assert.equal(store.size, 1, "no cache entry for a private query");
  env.ENVIRONMENT = "staging";
  assert.equal((await find()).total, 1);
  assert.equal(calls, 4);
  assert.equal((await find({ lang: "en" })).total, 1);
  assert.equal(calls, 4, "a brief outage also keeps the counts steady");
  assert.ok(writes.at(-1).includes("max-age=30"));
  env.ENVIRONMENT = "";
  globalThis.caches.default.match = async () => { throw Error("cache unavailable"); };
  globalThis.caches.default.put = async () => { throw Error("cache unavailable"); };
  calls = 0;
  raw.exec("UPDATE search_doc SET gone=0 WHERE id='en:azure'");
  assert.equal((await find()).total, 2, "cache failures do not block semantic matches");
});

test("public topics keep the same results across cold locations, never store free input and recover from expiry", async t => {
  const { raw, env } = await setup();
  const before = globalThis.caches;
  t.after(() => { raw.close(); globalThis.caches = before; });
  raw.exec("INSERT INTO search_vector(id,vid,h) VALUES('en:azure','v1','1')");
  // Every request reaches a different, empty edge cache.
  globalThis.caches = { default: { match: async () => undefined, put: async () => {} } };
  let embeddings = 0, outage = false;
  env.RL_SEARCH = { limit: async () => ({ success: true }) };
  env.AI = { run: async () => {
    embeddings++;
    if (outage) throw Error("model offline");
    return { data: [Array(1024).fill(0.1)] };
  } };
  env.VEC = { query: async () => ({ matches: [
    { id: "v1", score: 0.9, metadata: { url: "not-for-cache", doc: "not-for-cache", grp: "lesson" } },
  ] }) };
  const search = async (filters = {}) => {
    const u = new URL("https://api-dub.m365.fm/api/search");
    u.search = new URLSearchParams({ q: "Microsoft Teams", faceted: "1", pref: "de", ...filters });
    return handleSearch(env, new Request(u), u, data => data);
  };
  const rows = () => raw.prepare("SELECT k,v FROM meta WHERE k GLOB 'search_topic_rank:*'").all();
  const unfiltered = await search();
  assert.equal(unfiltered.total, 1);
  outage = true;
  const next = await search({ lang: "en", q: "microsoft TEAMS" });
  assert.equal(next.total, unfiltered.facets.lang.en);
  assert.equal(next.withoutFacet.lang, unfiltered.total);
  assert.equal(embeddings, 1);
  assert.equal(rows().length, 1);
  assert.doesNotMatch(JSON.stringify(rows()), /microsoft teams|not-for-cache|Azure basics|https:|user@/i);
  const first = rows();
  await search({ q: "user@example.com" });
  await search({ q: "Microsoft Teams in my private workspace" });
  await search({ q: "Microsoft Team" });
  await search({ faceted: "0" });
  assert.deepEqual(rows(), first);
  raw.exec("UPDATE search_doc SET gone=1 WHERE id='en:azure'");
  assert.equal((await search()).total, 0, "an old rank cannot make a withdrawn document visible");
  raw.exec("UPDATE search_doc SET gone=0 WHERE id='en:azure'");
  raw.exec("UPDATE meta SET v=json_set(v,'$.expires',1) WHERE k GLOB 'search_topic_rank:*'");
  assert.equal((await search()).total, 0, "expired ranks are no longer used");
  outage = false;
  assert.equal((await search()).total, 0, "a short text-only period survives an edge switch");
  const errorRank = JSON.parse(rows()[0].v);
  assert.ok(errorRank.expires > Date.now() / 1000 && errorRank.expires <= Date.now() / 1000 + 30);
  raw.exec("UPDATE meta SET v='invalid' WHERE k GLOB 'search_topic_rank:*'");
  assert.equal((await search()).total, 1);
  assert.equal(rows().length, 1);
  raw.exec("CREATE TRIGGER fail_cached_topic BEFORE INSERT ON meta WHEN NEW.k GLOB 'search_topic_rank:*' BEGIN SELECT RAISE(ABORT,'storage unavailable'); END");
  assert.equal((await search({ q: "Outlook" })).total, 1, "failed writes must not lose available matches");
  assert.equal(rows().length, 1);
});

test("overlapping topic misses keep the first published ranking, even when the slower model call fails", async t => {
  const { raw, env } = await setup();
  t.after(() => raw.close());
  raw.exec("INSERT INTO search_vector(id,vid,h) VALUES('en:azure','v1','1')");
  const started = Promise.withResolvers(), release = Promise.withResolvers();
  let embeddings = 0;
  env.RL_SEARCH = { limit: async () => ({ success: true }) };
  env.AI = { run: async () => {
    if (++embeddings === 1) {
      started.resolve();
      await release.promise;
      throw Error("model offline");
    }
    return { data: [Array(1024).fill(0.1)] };
  } };
  env.VEC = { query: async () => ({ matches: [{ id: "v1", score: 0.9 }] }) };
  async function search() {
    const url = new URL("https://api-dub.m365.fm/api/search?q=Microsoft+Teams&faceted=1&pref=de");
    return handleSearch(env, new Request(url), url, data => data);
  }
  const slow = search();
  await started.promise;
  const fast = await search();
  release.resolve();
  assert.equal(fast.total, 1);
  assert.deepEqual(await slow, fast);
  assert.deepEqual(await search(), fast);
  assert.equal(embeddings, 2);
  env.ENVIRONMENT = "staging";
  await search();
  assert.equal(embeddings, 3, "staging cannot use the live ranking");
});

test("an interrupted document lookup cannot silently drop a cached vector hit during a filter change", async t => {
  const { raw, env } = await setup();
  t.after(() => raw.close());
  raw.exec("INSERT INTO search_vector(id,vid,h) VALUES('en:azure','v1','1')");
  env.RL_SEARCH = { limit: async () => ({ success: true }) };
  env.AI = { run: async () => ({ data: [Array(1024).fill(0.1)] }) };
  env.VEC = { query: async () => ({ matches: [{ id: "v1", score: 0.9 }] }) };
  const { prepare } = env.DB;
  let reads = 0;
  env.DB.prepare = q => {
    const stmt = prepare(q);
    if (!q.includes("JOIN search_vector sv")) return stmt;
    const all = stmt.all;
    stmt.all = async () => {
      if (++reads === 2) throw Error("D1_ERROR: Network connection lost");
      return all();
    };
    return stmt;
  };
  async function search(lang) {
    const url = new URL("https://api-dub.m365.fm/api/search?q=Microsoft+Teams&faceted=1&pref=de&lang=" + lang);
    return handleSearch(env, new Request(url), url, data => data);
  }
  const first = await search("");
  assert.equal(first.total, 1);
  assert.equal((await search("en")).total, first.facets.lang.en);
  assert.equal(reads, 3);
});
