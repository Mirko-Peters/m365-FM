import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../site_home.py", import.meta.url), "utf8");
const script = source.match(/JS = '''<script>([\s\S]*?)<\/script>'''/)[1]
  .replace("%N%", "24").replace("%NAMES%", "{}").replace("%RM%", "remove");
const flush = () => new Promise(resolve => setImmediate(resolve));
const card = n => `<article data-id="${n}" data-k="${n % 2 ? "event" : "blog"}" data-q="card ${n}"></article>`;
const VERSION = "aaaaaaaaaaaaaaaa", STEM = "/hub-" + VERSION;

class Element {
  constructor(dataset = {}) { this.dataset = dataset; this.children = []; this.listeners = {}; this.attrs = {}; this.hidden = false; this.value = ""; }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(k, fn) { this.listeners[k] = fn; }
  click() { this.listeners.click?.({ preventDefault() {} }); }
  querySelectorAll() { return this.children; }
  appendChild(fragment) { this.children.push(...(fragment.children || [fragment])); }
  set innerHTML(html) { this.content = { children: [...html.matchAll(/data-id="(\d+)" data-k="([^"]+)" data-q="([^"]+)"/g)].map(m => new Element({ id: m[1], k: m[2], q: m[3] })) }; }
  set textContent(value) { this.children = []; }
}

function fixture() {
  const hub = new Element({ more: STEM + "-more.json", next: STEM + "-2.json", version: VERSION, home: "/de/" });
  const template = new Element(); template.innerHTML = Array.from({ length: 24 }, (_, i) => card(i)).join(""); hub.appendChild(template.content);
  const more = new Element(); more.href = "/page/2/";
  const all = new Element({ k: "all" }), blog = new Element({ k: "blog" }), event = new Element({ k: "event" });
  const nodes = { hub, "hub-more": more, "hub-q": new Element(), "hub-a": new Element(), "hub-t": new Element(), "hub-sel": new Element() };
  const requests = [], navigation = [];
  const context = {
    document: { getElementById: id => nodes[id], querySelectorAll: () => [all, blog, event], createElement: () => new Element() },
    fetch: url => new Promise(resolve => requests.push({ url, resolve })),
    location: { assign(url) { navigation.push({ url, busy: hub.attrs["aria-busy"], disabled: more.attrs["aria-disabled"] }); } },
  };
  vm.runInNewContext(script, context);
  const respond = async (index, payload, status = 200) => { requests[index].resolve({ ok: status === 200, status, json: async () => ({ version: VERSION, ...payload }) }); await flush(); };
  return { hub, more, all, blog, event, nodes, requests, respond, navigation };
}

test("load more requests only the next 24 cards and keeps the HTML fallback current", async () => {
  const f = fixture();
  assert.equal(f.requests.length, 0);
  f.more.click(); f.more.click();
  assert.equal(f.requests.length, 1);
  assert.equal(f.requests[0].url, STEM + "-2.json");
  await f.respond(0, { cards: Array.from({ length: 24 }, (_, i) => card(i + 24)), next: STEM + "-3.json", href: "/page/3/" });
  assert.equal(f.hub.children.length, 48);
  assert.equal(f.hub.children.filter(x => !x.hidden).length, 48);
  assert.equal(f.more.href, "/page/3/");
  assert.equal(f.more.hidden, false);
  f.more.click();
  assert.equal(f.requests[1].url, STEM + "-3.json");
  await f.respond(1, { cards: [card(48)], next: null, href: null });
  assert.equal(f.hub.children.length, 49);
  assert.equal(f.more.hidden, true);
});

test("filtering after a page load finds remaining cards without duplicating loaded cards", async () => {
  const f = fixture(); f.more.click();
  await f.respond(0, { cards: [card(24), card(25)], next: STEM + "-3.json", href: "/page/3/" });
  f.blog.click();
  assert.equal(f.requests[1].url, STEM + "-more.json");
  await f.respond(1, { cards: [card(24), card(25), card(26), card(27)] });
  assert.equal(f.hub.children.length, 28);
  assert.equal(new Set(f.hub.children.map(x => x.dataset.id)).size, 28);
  assert(f.hub.children.filter(x => !x.hidden).every(x => x.dataset.k === "blog"));
  assert(f.hub.children.find(x => x.dataset.id === "26") && !f.hub.children.find(x => x.dataset.id === "26").hidden);
  f.all.click();
  assert.equal(f.hub.children.filter(x => !x.hidden).length, 28);
});

test("filter change during an in-flight page waits then applies the latest selection", async () => {
  const f = fixture(); f.more.click(); f.blog.click(); f.event.click();
  assert.equal(f.requests.length, 1);
  await f.respond(0, { cards: [card(24)], next: STEM + "-3.json", href: "/page/3/" });
  assert.equal(f.requests.length, 2);
  assert.equal(f.requests[1].url, STEM + "-more.json");
  await f.respond(1, { cards: [card(24), card(25)] });
  assert.equal(f.hub.children.length, 26);
  assert(f.hub.children.filter(x => !x.hidden).every(x => x.dataset.k === "event"));
  assert.equal(f.hub.attrs["aria-busy"], "false");
});

test("HTTP or malformed response keeps cards and fallback link and permits retry", async () => {
  for (const [status, payload] of [[503, {}], [200, {}]]) {
    const f = fixture(); f.more.click();
    await f.respond(0, payload, status);
    assert.equal(f.hub.children.length, 24);
    assert.equal(f.more.href, "/page/2/");
    assert.equal(f.more.hidden, false);
    assert.equal(f.more.attrs["aria-disabled"], "false");
    f.more.click();
    assert.equal(f.requests[1].url, STEM + "-2.json");
    await f.respond(1, { cards: [card(24)], next: null });
    assert.equal(f.hub.children.length, 25);
  }
});

test("clearing a queued filter does not download the full dataset", async () => {
  const f = fixture(); f.more.click(); f.blog.click(); f.all.click();
  await f.respond(0, { cards: [card(24)], next: STEM + "-3.json", href: "/page/3/" });
  assert.equal(f.requests.length, 1);
  assert.equal(f.hub.children.length, 25);
  assert.equal(f.hub.children.filter(x => !x.hidden).length, 25);
  assert.equal(f.more.hidden, false);
  assert.deepEqual(f.navigation, []);
});

test("a mismatched build never merges cards and uses the appropriate HTML fallback", async () => {
  for (const full of [false, true]) {
    const f = fixture(); f.more.click();
    await f.respond(0, { cards: [card(24), card(25)], next: STEM + "-3.json", href: "/page/3/" });
    if (full) f.blog.click(); else f.more.click();
    await f.respond(1, { version: "bbbbbbbbbbbbbbbb", cards: [card(50), card(24), card(25), card(26)] });
    const ids = f.hub.children.map(x => x.dataset.id);
    assert.equal(ids.length, 26);
    assert.equal(ids.filter(id => id === "25").length, 1);
    assert(!ids.includes("50")); // new build is reached by navigation, never partially merged
    assert.deepEqual(f.navigation, [{ url: full ? "/de/" : "/page/3/", busy: "false", disabled: "false" }]);
  }
});

test("removed snapshots fall back without retry loops or extending R2 retention", async () => {
  for (const status of [404, 410]) {
    for (const full of [false, true]) {
      const f = fixture(); if (full) f.blog.click(); else f.more.click();
      await f.respond(0, {}, status);
      assert.equal(f.requests.length, 1);
      assert.equal(f.hub.children.length, 24);
      assert.deepEqual(f.navigation, [{ url: full ? "/de/" : "/page/2/", busy: "false", disabled: "false" }]);
    }
  }
});
