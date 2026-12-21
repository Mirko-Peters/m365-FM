import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createTaskQueue } from "../src/cronqueue.js";

const gate = () => { let resolve; const promise = new Promise((r) => { resolve = r; }); return { promise, resolve }; };
const tick = () => new Promise((r) => setImmediate(r));

test("queue: at most two active tasks; waiting work is not started early", async () => {
  const enqueue = createTaskQueue(), gates = Array.from({ length: 5 }, gate), started = [];
  let active = 0, peak = 0;
  const work = gates.map((g, i) => enqueue(async () => { started.push(i); peak = Math.max(peak, ++active); await g.promise; active--; return i; }));
  await tick(); assert.deepEqual(started, [0, 1]);
  gates[1].resolve(); await tick(); assert.deepEqual(started, [0, 1, 2]);
  gates[0].resolve(); await tick(); assert.deepEqual(started, [0, 1, 2, 3]);
  for (const g of gates) g.resolve();
  assert.deepEqual(await Promise.all(work), [0, 1, 2, 3, 4]); assert.equal(peak, 2);
});

test("queue: sync and async failures release slots, with every later task retained", async () => {
  const enqueue = createTaskQueue(1), seen = [];
  const work = [enqueue(() => { seen.push(1); throw new Error("sync"); }), enqueue(async () => { seen.push(2); throw new Error("async"); }), enqueue(() => { seen.push(3); return "done"; })];
  const result = await Promise.allSettled(work);
  assert.deepEqual(seen, [1, 2, 3]); assert.deepEqual(result.map((r) => r.status), ["rejected", "rejected", "fulfilled"]); assert.equal(result[2].value, "done");
});

// Execute the actual scheduled method with inert task dependencies. This tests the
// scheduler wiring without importing every remote-service module in the worker.
async function scheduled(cron, at) {
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  const start = src.indexOf("  async scheduled(event, env, ctx) {");
  const method = src.slice(start, src.indexOf("\n  },\n};", start) + 5);
  const context = { createTaskQueue, Date, Promise }, log = [], pending = [];
  for (const match of src.matchAll(/import\s*\{([\s\S]*?)\}\s*from\s*["'][^"']+["']/g)) {
    for (const name of match[1].replace(/\/\/[^\n]*/g, "").split(",").map((s) => s.trim().split(/\s+as\s+/).pop()).filter(Boolean)) context[name] = async () => ({});
  }
  let active = 0, peak = 0;
  context.createTaskQueue = createTaskQueue;
  context.tickEnv = (env) => env;
  context.gameOrigin = () => false;
  context.gamePushKey = () => false;
  context.track = async (env, name, fn, options) => {
    log.push(["start", name, options?.daily]); peak = Math.max(peak, ++active);
    await tick(); await fn(env); active--; log.push(["end", name]);
  };
  const fn = runInNewContext(`({${method}}).scheduled`, context);
  const db = { prepare: () => ({ bind: () => ({ run: async () => { log.push(["cleanup"]); } }) }) };
  await fn({ cron, scheduledTime: Date.parse(at) }, { DB: db }, { waitUntil: (p) => pending.push(p) });
  for (let count = 0; count !== pending.length;) { count = pending.length; await Promise.all(pending); }
  return { log, peak };
}

test("half-hour cron: all tasks finish, follow-up speaker linking shares the limit", async () => {
  const { log, peak } = await scheduled("*/30 * * * *", "2026-12-21T10:30:00Z");
  const starts = log.filter((r) => r[0] === "start").map((r) => r[1]);
  assert.equal(peak, 2); assert.equal(starts.length, 39); assert.equal(new Set(starts).size, starts.length);
  for (const name of ["importContentBlog", "importLegacyBlog", "importSearchIndex", "syncSearchVectors", "linkSpeakers"]) assert.ok(starts.includes(name), name);
  assert.equal(log.filter((r) => r[0] === "end").length, starts.length);
  const link = log.findIndex((r) => r[0] === "start" && r[1] === "linkSpeakers");
  for (const name of ["ensurePastEvents", "ensureM365Con"]) assert.ok(log.findIndex((r) => r[0] === "end" && r[1] === name) < link);
});

test("daily and quarter-hour cron keep their schedule and dependency order", async () => {
  const daily = await scheduled("0 6 * * *", "2026-12-21T06:00:00Z");
  assert.equal(daily.peak, 2); assert.ok(daily.log.some((r) => r[0] === "cleanup"));
  assert.ok(daily.log.some((r) => r[0] === "start" && r[1] === "syncExpertise"));
  assert.ok(!daily.log.some((r) => r[0] === "start" && r[1] === "eventImport"));
  assert.ok(daily.log.filter((r) => r[0] === "start").every((r) => r[2] === true));
  assert.deepEqual((await scheduled("*/30 * * * *", "2026-12-21T06:00:00Z")).log, []);
  const quarter = await scheduled("*/15 * * * *", "2026-12-21T10:15:00Z");
  assert.deepEqual(quarter.log.filter((r) => r[0] === "start").map((r) => r[1]), ["topicSessionReminders", "eventEntity", "eventImport"]);
  const done = quarter.log.findIndex((r) => r[0] === "end" && r[1] === "topicSessionReminders");
  assert.ok(quarter.log.findIndex((r) => r[0] === "start" && r[1] === "eventImport") > done); assert.equal(quarter.peak, 2);
  const later = await scheduled("*/15 * * * *", "2026-12-21T10:45:00Z");
  assert.ok(later.log.some((r) => r[0] === "start" && r[1] === "eventImport"));
  for (const at of ["2026-12-21T10:00:00Z", "2026-12-21T10:30:00Z"]) {
    const even = await scheduled("*/15 * * * *", at);
    assert.ok(!even.log.some((r) => r[0] === "start" && r[1] === "eventImport"));
  }
});
