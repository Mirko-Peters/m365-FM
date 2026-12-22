import { test } from "node:test";
import assert from "node:assert/strict";
import { loadIndex } from "../src/contentblog.js";

const canonical = (built, label) => JSON.stringify({ version: 1, built, items: [{ html: `<p>${label}</p>` }] });
async function fixture(site, r2, run) {
  const old = globalThis.fetch, reads = [], full = [], cancelled = [];
  let active = 0, peak = 0;
  function response(name, text, range) {
    if (typeof text === "function") text = text(range);
    if (text == null) return null;
    const bytes = new TextEncoder().encode(text); let offset = 0;
    const body = new ReadableStream({ pull(c) { if (offset >= bytes.length) { c.close(); return; } const end = Math.min(offset + 512, bytes.length); c.enqueue(bytes.slice(offset, end)); reads.push([name, range, end - offset]); offset = end; }, cancel() { cancelled.push([name, range]); } }, { highWaterMark: 0 });
    return { ok: true, body, async json() { full.push(name); peak = Math.max(peak, ++active); try { return await new Response(body).json(); } finally { active--; } } };
  }
  globalThis.fetch = async (_, options = {}) => response("site", site, !!options.headers?.Range) || new Response("missing", { status: 404 });
  const env = { SITE: "https://site.test" };
  if (r2 !== undefined) env.PAGES = { get: async (_, options) => response("r2", r2, !!options?.range) };
  try { await run(env, { reads, full, cancelled, peak: () => peak }); } finally { globalThis.fetch = old; }
}

for (const [a, b, expected] of [[10, 20, "r2"], [20, 10, "site"], [20, 20, "site"]]) test(`newest index (${a}/${b}): only ${expected} is fully parsed; ties still prefer site`, async () => {
  await fixture(canonical(a, "site"), canonical(b, "r2"), async (env, stats) => {
    const result = await loadIndex(env); assert.equal(result.src, expected); assert.match(result.idx.items[0].html, new RegExp(expected)); assert.deepEqual(stats.full, [expected]); assert.equal(stats.peak(), 1);
    assert.deepEqual(stats.cancelled.filter((r) => r[1]).map((r) => r[0]).sort(), ["r2", "site"]);
  });
});

test("unselected large HTML body is cancelled after its bounded header, including ignored HTTP Range", async () => {
  await fixture(canonical(10, "x".repeat(10_000_000)), canonical(20, "winner"), async (env, stats) => {
    assert.equal((await loadIndex(env)).src, "r2"); assert.deepEqual(stats.full, ["r2"]);
    assert.ok(stats.reads.filter((r) => r[0] === "site").reduce((n, r) => n + r[2], 0) <= 2048);
  });
});

test("invalid chosen body falls back to the other index sequentially", async () => {
  await fixture(canonical(10, "site"), '{"version":1,"built":20,"items":[INVALID', async (env, stats) => {
    assert.equal((await loadIndex(env)).src, "site"); assert.deepEqual(stats.full, ["r2", "site"]); assert.equal(stats.peak(), 1);
  });
});

test("legacy key order or missing timestamp still works without simultaneous full reads", async () => {
  await fixture(JSON.stringify({ items: [{ html: "legacy" }], built: 30 }), canonical(20, "r2"), async (env, stats) => {
    const result = await loadIndex(env); assert.equal(result.src, "site"); assert.equal(result.idx.items[0].html, "legacy"); assert.deepEqual(stats.full, ["site", "site"]); assert.equal(stats.peak(), 1);
  });
  await fixture(JSON.stringify({ items: [] }), JSON.stringify({ items: [] }), async (env, stats) => {
    assert.equal((await loadIndex(env)).src, "site"); assert.deepEqual(stats.full, ["site", "r2", "site"]); assert.equal(stats.peak(), 1);
  });
});

test("missing sources, invalid JSON and staging without R2 keep existing fallback behavior", async () => {
  for (const [a, b, expected] of [[null, canonical(2, "r2"), "r2"], [canonical(1, "site"), null, "site"], ["invalid", "invalid", "none"], [canonical(1, "site"), undefined, "site"], [null, undefined, "none"]]) {
    await fixture(a, b, async (env, stats) => { const result = await loadIndex(env); assert.equal(result.src, expected); assert.equal(result.idx === null, expected === "none"); assert.ok(stats.peak() <= 1); });
  }
});

test("failed range probes still allow a working normal GET", async () => {
  for (const failure of ["http", "network"]) await fixture(canonical(30, "site"), canonical(20, "r2"), async (env, stats) => {
    const normal = globalThis.fetch;
    globalThis.fetch = async (url, options) => {
      if (options.headers?.Range) { if (failure === "network") throw new Error("range failed"); return new Response("range unsupported", { status: 400 }); }
      return normal(url, options);
    };
    assert.equal((await loadIndex(env)).src, "site"); assert.deepEqual(stats.full, ["site", "site"]); assert.equal(stats.peak(), 1);
  });
});

test("rollback between probe and full GET re-evaluates the actual built timestamp", async () => {
  await fixture((range) => canonical(range ? 30 : 5, "site"), canonical(20, "r2"), async (env, stats) => {
    const result = await loadIndex(env); assert.equal(result.src, "r2"); assert.equal(result.idx.built, 20); assert.deepEqual(stats.full, ["site", "r2"]); assert.equal(stats.peak(), 1);
  });
  await fixture((range) => canonical(range ? 30 : 5, "site"), (range) => canonical(range ? 20 : 4, "r2"), async (env, stats) => {
    const result = await loadIndex(env); assert.equal(result.src, "site"); assert.equal(result.idx.built, 5); assert.deepEqual(stats.full, ["site", "r2", "site"]); assert.equal(stats.peak(), 1);
  });
});

test("continuously changing timestamps stop boundedly for retry instead of selecting a known older index", async () => {
  let a = 10, b = 9;
  await fixture((range) => canonical(range ? a : (a -= 2), "site"), (range) => canonical(range ? b : (b -= 2), "r2"), async (env, stats) => {
    await assert.rejects(loadIndex(env), /changed repeatedly/); assert.equal(stats.full.length, 4); assert.equal(stats.peak(), 1);
  });
});
