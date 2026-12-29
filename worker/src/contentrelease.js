// Content approvals are coalesced in D1 (0068). Every dispatch builds from
// fresh public exports. The token acknowledges one point in time, not a row.
import { INDEX_KEY, importContentBlog } from "./contentblog.js";
import { importEditionSearch } from "./search.js";
import { sha256hex } from "./util.js";

const ROOT = "meta/editions/";
const DISPATCH = "https://api.github.com/repos/Mirko-Peters/m365-FM/actions/workflows/content-release.yml/dispatches";
const read = async (db, key) => (await db.prepare("SELECT v FROM meta WHERE k=?").bind(key).first())?.v;
const save = (db, key, value) => db.prepare(
  "INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE meta.v<>excluded.v",
).bind(key, value).run();

async function importPackages(env, now) {
  const entry = await env.PAGES.head(INDEX_KEY);
  if (!entry?.etag) return;
  const last = JSON.parse((await read(env.DB, "edition_packages")) || "{}");
  if (last.etag === entry.etag && !last.more && (!last.nextDue || last.nextDue > now)) return;
  const { src, more, nextDue } = await importContentBlog(env, () => now);
  if (src !== "none") await save(env.DB, "edition_packages", JSON.stringify({ etag: entry.etag, more, nextDue }));
}

// Read the first complete entry only. Never accept URLs from the pointer.
// The generator still enforces the timing, metadata and show notes checks.
async function firstEntry(url, end) {
  const response = await fetch(url, {
    headers: { Range: "bytes=0-65535", "User-Agent": "M365.FM feed updates" },
    signal: AbortSignal.timeout(8000), cf: { cacheTtl: 30 },
  });
  const reader = response.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let prefix = "";
  try {
    if (!response.ok) return;
    let remaining = 65536;
    while (remaining > 0 && !prefix.includes(end)) {
      const { done, value } = await reader.read();
      if (done) break;
      prefix += decoder.decode(value.subarray(0, remaining), { stream: true });
      remaining -= value.length;
    }
  } finally { await reader.cancel().catch(() => 0); }
  return prefix;
}

export async function watchMainFeed(env, now, show = 6704921) {
  if (!Number.isSafeInteger(show) || show <= 0) return;
  const xml = await firstEntry("https://www.spreaker.com/show/" + show + "/episodes/feed", "</item>");
  const item = xml?.match(/<item\b[^>]*>([\s\S]+?)<\/item>/)?.[1];
  if (!item) return;
  const pub = Date.parse(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] || "") / 1000;
  if (!Number.isFinite(pub) || pub > now) return;
  const signature = ["guid", "title", "pubDate", "description"].map(tag =>
    item.match(new RegExp("<" + tag + "\\b[^>]*>([\\s\\S]+?)</" + tag + ">"))?.[1] || "");
  if (!signature[0] && !signature[1]) return;
  return markArrival(env, now, "edition_feed_" + show, signature);
}

export async function watchVideoFeed(env, now, channel) {
  if (typeof channel !== "string" || !/^UC[a-zA-Z0-9_-]{22}$/.test(channel)) return;
  const xml = await firstEntry("https://www.youtube.com/feeds/videos.xml?channel_id=" + channel, "</entry>");
  const entry = xml?.match(/<entry\b[^>]*>([\s\S]+?)<\/entry>/)?.[1];
  if (!entry) return;
  const date = entry.match(/<published>([^<]+)<\/published>/)?.[1];
  const pub = Date.parse(date) / 1000;
  if (!Number.isFinite(pub) || pub > now) return;
  const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
  if (!id) return;
  return markArrival(env, now, "edition_video_" + channel, [id, date,
    entry.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1], entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]]);
}

async function markArrival(env, now, key, fields) {
  const signature = await sha256hex(JSON.stringify(fields));
  if (signature === await read(env.DB, key)) return;
  await env.DB.batch([
    env.DB.prepare("INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(key, signature),
    env.DB.prepare("INSERT INTO meta(k,v) VALUES('edition_pending',?||':'||lower(hex(randomblob(12)))) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(String(Math.floor(now))),
  ]);
}

async function watchFeeds(env, head, now) {
  const shows = new Set([6704921, ...(Array.isArray(head.watch?.shows) ? head.watch.shows.slice(0, 14) : [])]);
  const tasks = [...shows].map(id => () => watchMainFeed(env, now, id));
  if (head.watch?.youtube) tasks.push(() => watchVideoFeed(env, now, head.watch.youtube));
  while (tasks.length) {
    const results = await Promise.allSettled(tasks.splice(0, 4).map(fn => fn()));
    if (results.some(r => r.status === "rejected")) console.warn("Public feed check incomplete");
  }
}

export async function dispatchPending(env, head, now) {
  const pending = await read(env.DB, "edition_pending");
  if (!pending) return "idle";
  const [stamp, token] = pending.split(":");
  if (!/^[0-9a-f]{24}$/.test(token) || !/^\d+$/.test(stamp)) throw new Error("Invalid edition token");
  if (head.token === token) return "acknowledged";
  const last = JSON.parse((await read(env.DB, "edition_dispatched")) || "{}");
  if (last.token === token && now - last.at < 300) return "pending";
  await env.PAGES.put(ROOT + "queue.json", JSON.stringify({ token, available: +stamp }),
    { httpMetadata: { contentType: "application/json", cacheControl: "no-store" } });
  if (env.CONTENT_DISPATCH_TOKEN) {
    const response = await fetch(DISPATCH, {
      // workerd supports "manual" and "follow". Never forward the bearer
      // token to a redirect target. A 3xx fails the response.ok check below.
      method: "POST", redirect: "manual", signal: AbortSignal.timeout(10000),
      headers: { Authorization: "Bearer " + env.CONTENT_DISPATCH_TOKEN, Accept: "application/vnd.github+json",
        "Content-Type": "application/json", "User-Agent": "M365.FM content release" },
      body: JSON.stringify({ ref: "main", inputs: { dry: "false" } }),
    });
    if (!response.ok) throw new Error("Content dispatch HTTP " + response.status);
  }
  await save(env.DB, "edition_dispatched", JSON.stringify({ token, at: now }));
  return env.CONTENT_DISPATCH_TOKEN ? "dispatched" : "queued";
}

export async function contentTick(env, now = Math.floor(Date.now() / 1000)) {
  if (env.CONTENT_RELEASES !== "1" || !env.PAGES) return;
  const head = await (await env.PAGES.get(ROOT + "current.json"))?.json();
  if (!head || head.format !== 1 || !/^[0-9a-f]{24}$/.test(head.id)) return;
  // Publication, source refresh and search can retry independently. A failed
  // feed must never prevent an unrelated withdrawal or block search updates.
  const tasks = await Promise.allSettled([
    importPackages(env, now), importEditionSearch(env, head),
    Number.isSafeInteger(head.watch?.nextDue) && head.watch.nextDue <= now
      ? markArrival(env, head.watch.nextDue, "edition_due", [head.watch.nextDue]) : null,
    env.CONTENT_FEED === "1" ? watchFeeds(env, head, now) : null,
  ]);
  const result = await dispatchPending(env, head, now);
  const failure = tasks.find((r) => r.status === "rejected");
  if (failure) throw failure.reason;
  return result;
}
