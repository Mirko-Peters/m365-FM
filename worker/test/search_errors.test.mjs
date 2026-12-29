import { test } from "node:test";
import assert from "node:assert/strict";
import { exactErrorResults } from "../src/search.js";

test("full error codes apply before pagination and facets, even for vector hits", () => {
  const rows = [
    { title: "AADSTS900561", rank: 65 },
    { title: "AADSTS530031", rank: 64 },
    { title: "Sign in", summary: "AADSTS53003", rank: 61, lang: "de" },
    { title: "Fix AADSTS53003", rank: 42, lang: "en" },
    { title: "AADSTS53003 beheben", rank: 30, lang: "de" },
  ];
  assert.deepEqual(exactErrorResults(rows, "Anmeldung aadsts-53003", "de").map(x => x.title),
    ["AADSTS53003 beheben", "Fix AADSTS53003", "Sign in"]);
  assert.equal(exactErrorResults(rows, "AADSTS53004", "de").length, 0);
  assert.equal(exactErrorResults(rows, "Anmeldung", "de"), rows);
  assert.equal(exactErrorResults(rows, "AADSTS53003 AADSTS900561", "de"), rows);
});
