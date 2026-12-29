import test from "node:test";
import assert from "node:assert/strict";
import { withSearchTrends } from "../index.js";

const page = () => new Response("<html>server fallback</html>", {
  headers: { "content-type": "text/html", "content-length": 28, etag: '"original"', "x-robots-tag": "noindex, follow" },
});
const url = path => new Request("https://www.m365.fm" + path, { headers: { cookie: "private=1" } });
test("trend links are server-side, cached, confined to known terms and never personalize crawler responses", async t => {
  const rewriter = globalThis.HTMLRewriter, caches = globalThis.caches;
  t.after(() => { globalThis.HTMLRewriter = rewriter; globalThis.caches = caches; });
  let render;
  globalThis.HTMLRewriter = class {
    on(selector, handler) {
      assert.equal(selector, "[data-search-list]");
      render = async (kind, label) => {
        let html;
        await handler.element({
          getAttribute: name => name === "data-label" ? label : kind,
          setInnerContent: (s, options) => { assert.equal(options.html, true); html = s; },
        });
        return html;
      };
      return this;
    }
    transform(res) { return new Response(res.body, res); }
  };
  const writes = [], store = new Map(), ctx = { waitUntil: p => writes.push(p) };
  globalThis.caches = { default: {
    match: async key => store.get(key.url)?.clone(),
    put: async (key, value) => store.set(key.url, value),
  } };
  let fetched = 0;
  const env = { COMMUNITY: { async fetch(r) {
    fetched++;
    assert.equal(r.url, "https://community.internal/api/search/trends");
    assert.equal(r.headers.has("cookie"), false);
    return Response.json({ latest: ["teams", "teams", "private@example.org", "<script>", "constructor"],
      top: ["copilot", "power-bi", "azure", "defender"] });
  } } };
  for (const path of ["/de/community/", "/search/manifest.json", "/fr/entity/teams/"]) {
    const orig = page();
    assert.equal(withSearchTrends(url(path), env, ctx, orig), orig);
  }
  const input = page();
  assert.equal(withSearchTrends(url("/"), { ENVIRONMENT: "staging" }, ctx, input), input);
  const out = withSearchTrends(url("/de/search/?q=not-forwarded"), env, ctx, page());
  assert.equal(out.headers.get("x-robots-tag"), "noindex, follow");
  assert.equal(out.headers.has("etag"), false);
  assert.equal(out.headers.has("content-length"), false);
  assert.equal(fetched, 0);
  assert.equal(await render("latest", "Letztens & heute"),
    '<strong>Letztens &amp; heute</strong><a href="/de/search/?q=Microsoft+Teams"><bdi>Microsoft Teams</bdi></a>');
  const top = await render("top", "Häufig gesucht");
  assert.equal(top.match(/<a href=/g).length, 3);
  assert.match(top, /href="\/de\/search\/\?q=Power\+BI"/);
  assert.doesNotMatch(top, /defender|script|nofollow|private/i);
  await Promise.all(writes);
  withSearchTrends(url("/"), env, ctx, page());
  assert.match(await render("latest", "Recent"), /href="\/search\/\?q=Microsoft\+Teams"/);
  assert.equal(fetched, 1, "no second request for another locale or list");
  store.clear();
  env.COMMUNITY.fetch = async () => { throw Error("offline"); };
  withSearchTrends(url("/fr/"), env, ctx, page());
  assert.equal(await render("top", "Top"), undefined, "keep server fallback on error");
});
