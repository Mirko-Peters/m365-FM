import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { handleSearchTrends, searchTrends } from "../src/search_trends.js";

test("the public lists contain only known, repeated topics, with different recency and volume orders", async t => {
  const raw = new DatabaseSync(":memory:");
  t.after(() => raw.close());
  raw.exec(readFileSync(new URL("../migrations/0044_search_demand.sql", import.meta.url), "utf8"));
  const db = { prepare(query) { return { bind(...args) {
    return { async all() { return { results: raw.prepare(query).all(...args) }; } };
  } }; } };
  const now = Date.parse("2026-12-29T04:30:00Z");
  const run = (min = 3) => searchTrends(db, min, now);
  assert.deepEqual(await run(), { latest: [], top: [] });
  const sql = raw.prepare("INSERT INTO search_q(day,lang,q_norm,n,zero) VALUES(?,?,?,?,?)");
  const add = (days, term, n, lang = "de", zero = 0) =>
    sql.run(new Date(now - days * 86400000).toISOString().slice(0, 10), lang, term, n, zero);
  add(0, "teams", 1);
  add(1, "microsoft teams", 2, "en");
  add(2, "copilot", 4);
  add(4, "copilot chat", 4);
  add(8, "power bi", 90);
  add(26, "powerbi", 10);
  add(0, "azure", 100);  // only one day, even with multiple locales
  add(0, "azure", 100, "fr");
  add(29, "azure", 80);
  for (const d of [1, 2]) {
    add(d, "unknown@example.org", 500);
    add(d, "private project", 50);
    add(d, "teams <script>", 23);
    add(d, "passkeys", 30, "en", 1);
    add(d, "mfa", 1);
  }
  assert.deepEqual(await run(), { latest: ["teams", "copilot"], top: ["power-bi", "copilot", "teams"] });
  assert.deepEqual(await run(4), { latest: ["copilot"], top: ["power-bi", "copilot"] });
  assert.deepEqual(await run(1), await run(3));
  const result = await handleSearchTrends(db, { method: "GET" }, 3, (body, status, headers) => ({ body, status, headers }));
  assert.equal(result.status, 200);
  assert.equal(result.headers["x-robots-tag"], "noindex");
  assert.deepEqual(Object.keys(result.body), ["latest", "top"]);
  assert.equal(await handleSearchTrends(db, { method: "POST" }, 3, (_, status) => status), 405);
});
