import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { syncSearchVectors } from "../src/search.js";

function searchDb(t) {
  const raw = new DatabaseSync(":memory:");
  t.after(() => raw.close());
  const migrations = [
    "0001_baseline.sql",
    "0009_search.sql",
    "0010_search_group.sql",
    "0011_search_title_norm.sql",
    "0015_search_vectors.sql",
  ];
  for (const file of migrations) {
    raw.exec(readFileSync(new URL(`../migrations/${file}`, import.meta.url), "utf8"));
  }
  const db = {
    prepare(sql) {
      const statement = raw.prepare(sql);
      let args = [];
      const bound = {
        bind(...values) {
          assert.ok(values.length <= 100, "D1 parameter limit");
          args = values;
          return bound;
        },
        async all() { return { results: statement.all(...args) }; },
        async first() { return statement.get(...args) ?? null; },
        async run() { return { meta: { changes: Number(statement.run(...args).changes) } }; },
      };
      return bound;
    },
    async batch(statements) {
      assert.ok(statements.length <= 100, "D1 batch limit");
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      return results;
    },
  };
  return { db, raw };
}

function seedGone(raw, count) {
  const doc = raw.prepare(
    "INSERT INTO search_doc(id,url,lang,type,title,summary,keywords,entities,date,image,h,gone,updated) " +
    "VALUES(?,?,'en','page','Removed document','','','','','','old',1,1)",
  );
  const vector = raw.prepare("INSERT INTO search_vector(id,vid,h) VALUES(?,?,'old')");
  const ids = [];
  for (let i = 0; i < count; i++) {
    const id = `en:removed-${i}`, vid = `vector-${i}`;
    doc.run(id, `https://www.m365.fm/removed-${i}/`);
    vector.run(id, vid);
    ids.push(vid);
  }
  return ids;
}

function pending(raw) {
  return Number(raw.prepare("SELECT count(*) AS n FROM search_vector").get().n);
}

function assertGoneDocsRetained(raw, count) {
  assert.equal(Number(raw.prepare("SELECT count(*) AS n FROM search_doc").get().n), count);
  assert.equal(Number(raw.prepare("SELECT count(*) AS n FROM search_doc WHERE gone=1").get().n), count);
}

function noEmbedding() {
  return { async run() { assert.fail("Deleted documents must not be embedded"); } };
}

for (const count of [1, 100, 101, 200, 201]) {
  test(`search vectors: delete ${count} documents within API and per-run limits`, async (t) => {
    const { db, raw } = searchDb(t);
    const expected = seedGone(raw, count);
    const calls = [];
    const env = {
      DB: db,
      AI: noEmbedding(),
      VEC: {
        async deleteByIds(ids) {
          assert.ok(ids.length > 0 && ids.length <= 100, "Vectorize accepts at most 100 deletion IDs");
          calls.push([...ids]);
          return { mutationId: `delete-${calls.length}` };
        },
      },
    };

    const firstCount = Math.min(count, 200);
    assert.deepEqual(await syncSearchVectors(env), { deleted: firstCount });
    assert.equal(pending(raw), count - firstCount, "A sync processes at most 200 documents");
    assert.deepEqual(calls.map((ids) => ids.length), firstCount <= 100 ? [firstCount] : [100, firstCount - 100]);
    assertGoneDocsRetained(raw, count);

    if (count > firstCount) {
      const callsBefore = calls.length;
      assert.deepEqual(await syncSearchVectors(env), { deleted: count - firstCount });
      assert.deepEqual(calls.slice(callsBefore).map((ids) => ids.length), [count - firstCount]);
    }

    assert.equal(pending(raw), 0);
    const deleted = calls.flat();
    assert.equal(new Set(deleted).size, deleted.length, "Each ID is submitted exactly once on success");
    assert.deepEqual([...deleted].sort(), [...expected].sort(), "All queued vector IDs are deleted");
    assertGoneDocsRetained(raw, count);
    const callsBefore = calls.length;
    assert.deepEqual(await syncSearchVectors(env), { processed: 0 });
    assert.equal(calls.length, callsBefore, "An empty queue does not submit a delete request");
  });
}

test("search vectors: second deletion batch failure preserves D1 queue for retry", async (t) => {
  const { db, raw } = searchDb(t);
  const expected = seedGone(raw, 200);
  const remoteIds = new Set(expected);
  const calls = [];
  const failure = new Error("Vectorize temporarily unavailable");
  const env = {
    DB: db,
    AI: noEmbedding(),
    VEC: {
      async deleteByIds(ids) {
        assert.ok(ids.length > 0 && ids.length <= 100, "Vectorize accepts at most 100 deletion IDs");
        assert.equal(pending(raw), 200, "D1 cleanup waits until all delete requests succeed");
        calls.push([...ids]);
        if (calls.length === 2) throw failure;
        // A retry can include IDs already accepted by the first deletion batch.
        for (const id of ids) remoteIds.delete(id);
        return { mutationId: `delete-${calls.length}` };
      },
    },
  };

  await assert.rejects(syncSearchVectors(env), (error) => error === failure);
  assert.deepEqual(calls.map((ids) => ids.length), [100, 100]);
  assert.equal(remoteIds.size, 100, "The first remote batch succeeded before the failure");
  assert.equal(pending(raw), 200, "No D1 queue entries are lost after partial failure");
  assertGoneDocsRetained(raw, 200);

  assert.deepEqual(await syncSearchVectors(env), { deleted: 200 });
  assert.deepEqual(calls.slice(2).map((ids) => ids.length), [100, 100]);
  assert.deepEqual(calls.slice(2).flat().sort(), [...expected].sort(), "Retry submits the complete retained queue");
  assert.equal(remoteIds.size, 0);
  assert.equal(pending(raw), 0);
  assertGoneDocsRetained(raw, 200);
});
