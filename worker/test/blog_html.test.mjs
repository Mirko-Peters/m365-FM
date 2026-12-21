import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { handleBlog } from "../src/blog.js";

function fixture(t) {
  const raw = new DatabaseSync(":memory:");
  t.after(() => raw.close());
  raw.exec(readFileSync(new URL("../migrations/0001_baseline.sql", import.meta.url), "utf8"));
  const queries = [], plans = [];
  const db = {
    prepare(sql) {
      const st = raw.prepare(sql); let args = [];
      const bound = {
        bind(...values) { args = values; return bound; },
        async all() {
          if (sql.startsWith("SELECT b.id,b.html")) {
            queries.push({ sql, args });
            plans.push(raw.prepare("EXPLAIN QUERY PLAN " + sql).all(...args).map((r) => r.detail));
          }
          return { results: st.all(...args) };
        },
        async first() { return st.get(...args) ?? null; },
        async run() { return { meta: { changes: Number(st.run(...args).changes) } }; },
      };
      return bound;
    },
  };
  const addUser = raw.prepare("INSERT INTO users(id,provider,sub,name,banned,created) VALUES(?,'test',?,'Test author',?,1)");
  const addProfile = raw.prepare("INSERT INTO profiles(user_id,public,handle,updated) VALUES(?,?,?,1)");
  for (let id = 1; id <= 5; id++) {
    addUser.run(id, String(id), id === 3 ? 1 : 0);
    if (id !== 5) addProfile.run(id, id === 2 ? 0 : 1, id === 4 ? null : `author-${id}`);
  }
  const addPost = raw.prepare("INSERT INTO blog_posts(id,user_id,slug,title,status,html,created,updated,published) VALUES(?,?,?,'Test post',?,?,1,1,?)");
  const post = (id, uid = 1, status = "live", html = `<p>Post ${id}</p>`) => addPost.run(id, uid, `post-${id}`, status, html, id);
  const request = async (query) => {
    const url = new URL("https://api.example.test/api/blog/html?" + query);
    return handleBlog({ DB: db }, new Request(url), url, url.pathname, null,
      (body, status = 200) => ({ status, body }));
  };
  return { raw, post, request, queries, plans };
}

test("blog HTML: explicit IDs keep public-profile, moderation and empty-body filters", async (t) => {
  const f = fixture(t);
  f.post(1); f.post(2, 1, "draft"); f.post(3, 2); f.post(4, 3);
  f.post(5, 4); f.post(6, 5); f.post(7, 1, "live", ""); f.post(8);
  const result = await f.request("ids=8,7,6,5,4,3,2,1,8,999");
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.items.map((row) => row.id), [1, 8]);
  assert.equal(result.body.items[1].html, "<p>Post 8</p>");
  assert.equal(f.queries.length, 1);
});

test("blog HTML: bounded ID lists reject malformed values before querying posts", async (t) => {
  const f = fixture(t);
  for (const ids of ["", "0", "-1", "1.5", "1,,2", "abc", "1 OR 1=1", "9007199254740992", Array.from({ length: 61 }, (_, i) => i + 1).join(",")]) {
    assert.equal((await f.request("ids=" + encodeURIComponent(ids))).status, 400, ids);
  }
  assert.equal(f.queries.length, 0);
  f.post(1);
  assert.equal((await f.request("ids=" + Array.from({ length: 60 }, (_, i) => i + 1).join(","))).status, 200);
});

test("blog HTML: late IDs use primary-key lookups rather than rescanning earlier HTML", async (t) => {
  const f = fixture(t);
  f.raw.exec("BEGIN");
  for (let id = 1; id <= 6000; id++) f.post(id);
  f.raw.exec("COMMIT");
  const ids = Array.from({ length: 40 }, (_, i) => 5961 + i);
  const result = await f.request("ids=" + ids.join(","));
  assert.deepEqual(result.body.items.map((r) => r.id), ids);
  const plan = f.plans.flat().join("\n");
  assert.match(plan, /SEARCH b USING INTEGER PRIMARY KEY/);
  assert.doesNotMatch(plan, /SCAN b|USE TEMP B-TREE/);
  assert.doesNotMatch(f.queries[0].sql, /OFFSET/);
});

test("blog HTML: existing offset clients retain their response", async (t) => {
  const f = fixture(t);
  f.post(1); f.post(2); f.post(3);
  const result = await f.request("offset=1&limit=1");
  assert.equal(result.status, 200);
  assert.deepEqual(result.body.items.map((r) => r.id), [2]);
});
