import test from "node:test";
import assert from "node:assert/strict";
import { handleA2a } from "../src/a2a.js";

test("A2A English language requests return only English episodes from the advertised feed", async () => {
  const originalFetch = globalThis.fetch;
  const episodes = [
    { title: "Copilot governance", language: "en", kind: "show", date: "2026-12-20", url: "https://www.m365.fm/show/episodes/english/" },
    { title: "Copilot governance", language: "de", kind: "dub", date: "2026-12-21", url: "https://www.m365.fm/de/german/" },
  ];
  globalThis.fetch = async (url) => {
    assert.equal(url, "https://www.m365.fm/episodes.json");
    return new Response(JSON.stringify({ episodes }), { headers: { "content-type": "application/json" } });
  };
  try {
    for (const language of ["English", "Englisch"]) {
      const request = new Request("https://api.example.test/a2a", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "message/send", params: { message: { parts: [{ kind: "text", text: `${language} episodes about Copilot` }] } } }) });
      const response = await handleA2a({ SITE: "https://www.m365.fm" }, request);
      const body = await response.json();
      assert.equal(body.error, undefined);
      assert.deepEqual(body.result.metadata.episodes, [episodes[0].url]);
      assert.match(body.result.parts[0].text, /\(en, 2026-12-20\)/);
      assert(!body.result.parts[0].text.includes(episodes[1].url));
    }
  } finally { globalThis.fetch = originalFetch; }
});
