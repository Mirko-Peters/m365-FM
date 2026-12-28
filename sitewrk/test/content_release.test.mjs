import test from "node:test";
import assert from "node:assert/strict";
import worker, { expireCampaign, publishedCard, publishedResponse } from "../index.js";

const prefix = "meta/editions/";
const a = "a".repeat(24), b = "b".repeat(24);
function setup() {
  const values = new Map(), reads = [];
  const env = {
    CONTENT_RELEASES: "1",
    PAGES: { async get(key) {
      reads.push(key);
      const value = values.get(key);
      if (value === undefined) return null;
      if (value instanceof Error) throw value;
      return { json: async () => value, body: typeof value === "string" ? value : null,
        httpEtag: '"e1"', uploaded: new Date("2026-12-27T00:00:00Z") };
    } },
  };
  const page = (path, at = 1, params = {}) => {
    const url = new URL(path, "https://www.m365.fm");
    return publishedResponse(new Request(url, params), env, url, {}, at);
  };
  const release = (id, routes) => {
    values.set(prefix + "current.json", { format: 1, id });
    values.set(prefix + id + "/routes.json", routes);
  };
  return { env, page, values, reads, release };
}

test("release shares follow the page revision and cannot expose arbitrary bucket objects", async () => {
  const { env, values, release, reads } = setup();
  const req = new Request("https://img.m365.fm/release-share/de/article.png");
  const read = at => publishedCard(req, env, new URL(req.url), at);
  release(a, { "@og/de/article.png": a });
  assert.equal((await read(1)).status, 503);
  values.set(prefix + a + "/cards/og/de/article.png", "sample");
  const img = await worker.fetch(req, env, { waitUntil() {} });
  assert.equal(img.headers.get("content-type"), "image/png");
  assert.equal(img.headers.get("x-m365-edition"), a);
  assert.equal(await img.text(), "sample");
  const count = reads.length;
  for (const path of ["x.txt", "foo/%2e%2e%2fprivate.png", "fake%5ckey.png", "article.png%00", "x//file.png"]) {
    const url = new URL("/release-share/" + path, req.url);
    assert.equal((await publishedCard(new Request(url), env, url)).status, 404);
  }
  assert.equal(reads.length, count);
  release(b, { "@og/de/article.png": "-" });
  assert.equal((await read(Date.now() + 13000)).status, 410);
  release(a, {});
  const weekly = await read(Date.now() + 26000);
  assert.equal(weekly.status, 302);
  assert.equal(weekly.headers.get("location"), "https://img.m365.fm/og/de/article.png");
});

test("weekly fallback, versioned HTML, redirect, assets, ETag and withdrawal", async () => {
  const { page, values, release, reads } = setup();
  assert.equal(await page("/"), null);
  release(a, { "index.html": a, "de/neu/index.html": a, "assets/help.123456abcd.css": a, "de/feed.xml": a });
  values.set(prefix + a + "/public/index.html", "Start");
  values.set(prefix + a + "/public/de/neu/index.html", "Erste Fassung");
  values.set(prefix + a + "/public/de/feed.xml", "<rss/>");
  values.set(prefix + a + "/public/assets/help.123456abcd.css", "body{}");
  assert.equal(await page("/de/neu/", 100), null);
  assert.equal(await (await page("/?utm_source=xyz", 13000)).text(), "Start");
  const res = await page("/de/neu/", 13001);
  assert.equal(res.headers.get("x-m365-edition"), a);
  assert.match(res.headers.get("content-type"), /text\/html/);
  assert.equal(await res.text(), "Erste Fassung");
  assert.equal((await page("/de/neu/?v=123", 13002, { headers: { "If-None-Match": '"e1"' } })).status, 304);
  assert.equal((await page("/de/neu/", 13003, { method: "HEAD" })).body, null);
  assert.equal((await page("/de/neu?i=1", 13004)).headers.get("location"), "https://www.m365.fm/de/neu/?i=1");
  assert.match((await page("/de/feed.xml", 13006)).headers.get("content-type"), /xml/);
  assert.match((await page("/assets/help.123456abcd.css", 13007)).headers.get("cache-control"), /immutable/);
  assert.equal(reads.filter((k) => k.endsWith("/routes.json")).length, 1);
  assert.equal(await page("/de/unveraendert/", 13008), null);
  release(b, { "index.html": a, "de/neu/index.html": "-" });
  const gone = await page("/de/neu/", 26000);
  assert.equal(gone.status, 410);
  assert.equal(gone.headers.get("x-robots-tag"), "noindex");
  assert.equal(await (await page("/", 26001)).text(), "Start");
  values.delete(prefix + "current.json");
  assert.equal((await page("/de/neu/", 40000)).status, 503);
});

test("incomplete editions never resurrect pages or serve private metadata", async () => {
  const { env, page, values, reads, release } = setup();
  release(a, { "de/index.html": a, "en/index.html": "../private", "search/part-1.json": a, "meta/private.txt": a });
  for (const p of ["/meta/private.txt", "/__r2c/x/", "/%6deta/xx/", "/blog-content/index.json", "/search/part-1.json", "/%252e%252e/"]) {
    assert.equal(await page(p), null);
  }
  assert.equal(await page("/de/", 1, { method: "POST" }), null);
  assert.equal(reads.length, 0);
  assert.equal((await page("/de/")).status, 503);
  assert.equal((await page("/en/")).status, 503);
  assert.ok(reads.every((key) => key.startsWith(prefix) && !key.includes("..")));
  values.set(prefix + "current.json", { id: "../bad", format: 1 });
  assert.equal((await page("/de/", 40000)).status, 503);
  env.CONTENT_RELEASES = "0";
  assert.equal(await page("/de/", 50000), null);
});

test("Berlin campaign boundary is applied after cache, without touching unrelated responses", () => {
  const original = globalThis.HTMLRewriter;
  const selectors = new Map();
  globalThis.HTMLRewriter = class {
    on(selector, handler) { selectors.set(selector, handler); return this; }
    transform(res) { return new Response(res.body, res); }
  };
  try {
    const boundary = Date.parse("2027-01-22T23:00:00Z");
    const html = new Response("html", { headers: { "content-type": "text/html", etag: "old", "content-length": 4 } });
    const data = Response.json({});
    assert.equal(expireCampaign(html, boundary - 1), html);
    assert.equal(expireCampaign(data, boundary), data);
    assert.equal(selectors.size, 0);
    const fresh = expireCampaign(html, boundary);
    assert.equal(fresh.headers.has("etag"), false);
    assert.equal(fresh.headers.has("content-length"), false);
    assert.ok(selectors.has(".mbar") && selectors.has(".ad-house.ad-con"));
    assert.equal(selectors.has(".ad-house"), false);
    let shown = 0;
    selectors.get("[data-after-con]").element({ removeAndKeepContent: () => { shown++; } });
    assert.equal(shown, 1);
  } finally {
    if (original === undefined) delete globalThis.HTMLRewriter;
    else globalThis.HTMLRewriter = original;
  }
});
test("only attributed assistant navigations count, without search terms, bots or prefetches", async () => {
  const { assistantReferral } = await import("../index.js");
  const source = (referer, headers = {}, status = 200) => assistantReferral(new Request("https://www.m365.fm/", {
    headers: { referer, "user-agent": "Mozilla/5.0 browser", ...headers },
  }), status);
  assert.equal(source("https://chatgpt.com/c/abc?q=private"), "chatgpt");
  assert.equal(source("https://www.bing.com/chat?text=abc"), "copilot");
  assert.equal(source("https://copilot.microsoft.com/"), "copilot");
  assert.equal(source("https://gemini.google.com/"), "gemini");
  for (const ref of ["https://google.com/search?q=abc", "https://bing.com/search", "https://chatgpt.com.fake.test/", "bad"]) {
    assert.equal(source(ref), "");
  }
  for (const headers of [{ "sec-fetch-dest": "image" }, { "user-agent": "GPTBot/1.1" }, { "sec-purpose": "prefetch" }]) {
    assert.equal(source("https://chatgpt.com/", headers), "");
  }
  assert.equal(source("https://chatgpt.com/", {}, 404), "");
});
