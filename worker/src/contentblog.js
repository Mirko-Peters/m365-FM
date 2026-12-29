// T15: Content-Pakete (imports/blog/<sprache>/<slug>.md, im Seitenbau geprueft und gerendert) in blog_posts uebernehmen.
// Quelle: der juengere von SITE/blog-content/index.json (Seitenbau) und R2 blog-index/index.json (taeglich, loadIndex; site_content_blog.py, nur freigegebene Pakete). Neue Beitraege: publish=true -> 'live',
// sonst 'pending' (Freigabe in der Verwaltung, Blog-Pruefung). Geaenderte Pakete (anderer hash) erneuern nur Beitraege, die seit der
// letzten Uebernahme niemand im Editor geaendert hat; ein spaeter gesetztes publish-Flag schaltet einen wartenden Beitrag live.
// Nichts wird geloescht: ein Paket, das aus dem Index verschwindet, laesst den Beitrag unveraendert.
import { ensureSectionCols } from "./sections.js";

const BATCH = 40;
const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").slice(0, n);
const vals = (p) => [clean(p.title, 140), clean(p.summary, 300), clean(p.html, 900000), JSON.stringify((p.topics || []).filter((x) => typeof x === "string").slice(0, 10)),
  JSON.stringify((p.faq || []).filter((q) => q && q.q && q.a).slice(0, 10).map((q) => ({ q: clean(q.q, 200), a: clean(q.a, 600) })))];
const SLUG = /^[a-z0-9][a-z0-9-]{1,100}$/, LANG = /^[a-z]{2}$/;

// Zwei Quellen fuer denselben Index: SITE/blog-content/index.json (schreibt der Seitenbau, nur mittwochs) und R2 blog-index/index.json (taeglich nach der
// Freigabe, tools/blog_index_r2.py). Es gilt der mit dem juengeren "built"; faellt eine Quelle aus oder fehlt (Staging: kein R2), gilt die andere.
export const INDEX_KEY = "blog-index/index.json";
const ok = (x) => (Array.isArray(x?.items) ? x : null);
const HEADER_BYTES = 2048;
// Both index writers put version/built before items. Read and cancel a bounded prefix,
// even when the site ignores Range, before choosing which large HTML index to parse.
async function indexHeader(body) {
  if (!body?.getReader) return null;
  const reader = body.getReader(), prefix = new Uint8Array(HEADER_BYTES);
  let length = 0;
  try {
    while (length < HEADER_BYTES) {
      const { value, done } = await reader.read();
      if (done) break;
      const part = value.subarray(0, HEADER_BYTES - length);
      prefix.set(part, length); length += part.length;
      const match = new TextDecoder().decode(prefix.subarray(0, length)).match(/^\s*\{\s*"version"\s*:\s*1\s*,\s*"built"\s*:\s*(\d+)\s*,\s*"items"\s*:\s*\[/);
      if (match) return { built: Number(match[1]) };
    }
    return null;
  } finally { await reader.cancel().catch(() => 0); reader.releaseLock(); }
}
export async function loadIndex(env) {
  const sources = [{ src: "site", get: async (range = false) => {
    const r = await fetch(env.SITE + "/blog-content/index.json", { cf: { cacheTtl: 60 }, ...(range ? { headers: { Range: `bytes=0-${HEADER_BYTES - 1}` } } : {}) });
    if (r.ok) return r;
    await r.body?.cancel().catch(() => 0); return null;
  } }];
  if (env.PAGES) sources.push({ src: "r2", get: (range = false) => env.PAGES.get(INDEX_KEY, range ? { range: { offset: 0, length: HEADER_BYTES } } : undefined) });
  const full = async (source) => { try { return ok(await (await source.get())?.json()); } catch { return null; } };
  if (sources.length === 1) { const idx = await full(sources[0]); return { idx, src: idx ? "site" : "none" }; }
  const hints = await Promise.all(sources.map(async (source) => {
    try { const r = await source.get(true); return { source, header: r ? await indexHeader(r.body) : null }; } catch { return { source, header: null }; }
  }));
  // Legacy/non-canonical JSON remains supported. Inspect those sources one at a time;
  // retain only their timestamp, never two complete parsed indices for comparison.
  for (let i = 0; i < hints.length; i++) if (hints[i] && !hints[i].header) {
    const idx = await full(hints[i].source);
    hints[i] = idx ? { source: hints[i].source, header: { built: idx.built } } : null;
  }
  const preferred = () => {
    const [a, b] = hints;
    return b && (!a || Number(b.header.built) > (Number(a.header.built) || 0)) ? b : a;
  };
  // A deployment/rollback may change a source between its prefix and full GET.
  // Re-evaluate the actual timestamp, releasing this index before trying another.
  for (let attempt = 0; attempt < 4; attempt++) {
    const hint = preferred();
    if (!hint) return { idx: null, src: "none" };
    const idx = await full(hint.source);
    if (!idx) { hints[hints.indexOf(hint)] = null; continue; }
    hint.header.built = idx.built;
    if (preferred() === hint) return { idx, src: hint.source.src };
  }
  throw new Error("Content blog sources changed repeatedly while loading; retry next run");
}

export async function importContentBlog(env, now = () => Math.floor(Date.now() / 1000)) {
  const db = env.DB; await ensureSectionCols(db);
  const { idx, src } = await loadIndex(env);
  const items = Array.isArray(idx?.items) ? idx.items : [];
  const res = { created: 0, updated: 0, published: 0, skipped: 0, src };
  const owners = new Map();
  // Ein Abfrage-Satz statt einer Abfrage je Paket: bekannte Pakete (content_import + Beitrag) einmal laden. Bei ueber 200 Paketen sparte das
  // im Cron-Lauf hunderte D1-Anfragen (D1 meldete "overloaded", der Lauf blieb in cron_runs auf "laeuft"). Unveraenderte Pakete kosten jetzt nichts.
  const known = new Map();
  for (const r of (await db.prepare("SELECT ci.k k,ci.post_id post_id,ci.hash hash,ci.imported imported,b.status status,b.updated updated FROM content_import ci LEFT JOIN blog_posts b ON b.id=ci.post_id").all()).results || []) known.set(r.k, r);
  res.seen = items.length;
  // Ohne feste Obergrenze (Review #509): bis 18.11.2026 nur die ersten 500 Pakete des alphabetisch sortierten Index; ab Paket 501 (z. B. "using-…",
  // "windows-365-…") legte der Worker nie mehr etwas an. Unveraenderte bekannte Pakete kosten keine Abfrage, die Arbeit begrenzt BATCH.
  for (const p of items) {
    if (res.created + res.updated >= BATCH) { res.more = true; break; }
    // The nightly queue already contains tomorrow's releases. Never send
    // future posts to public exports or update the current version early.
    if (p.publish && Number(p.published) > now()) {
      res.nextDue = Math.min(res.nextDue || Infinity, Number(p.published));
      res.skipped++;
      continue;
    }
    const slug = String(p.slug || "").toLowerCase(), lang = String(p.lang || "");
    if (!SLUG.test(slug) || !LANG.test(lang) || !p.title || !p.html || /<\s*(script|iframe|style|form)/i.test(p.html) || !p.hash) { res.skipped++; continue; }
    const k = `${lang}/${slug}`, prev = known.get(k);
    if (prev) {
      if (prev.status == null) { res.skipped++; continue; }   // Beitrag geloescht: nichts neu anlegen
      const edited = prev.updated > prev.imported;   // im Editor oder in der Verwaltung geaendert: Inhalt bleibt, wie er ist (dauerhaft)
      const changed = prev.hash !== String(p.hash) && !edited, promote = p.publish && prev.status === "pending" && !edited;
      if (!changed && !promote) continue;   // nichts zu tun: keine weitere Abfrage
      const t = now(), pub = Number(p.published) || t;
      if (changed) {
        await db.prepare("UPDATE blog_posts SET title=?,summary=?,html=?,topics=?,faq=?,updated=? WHERE id=?").bind(...vals(p), t, prev.post_id).run();
        res.updated++;
      }
      if (promote) {
        await db.prepare("UPDATE blog_posts SET status='live',published=COALESCE(NULLIF(published,0),?),updated=? WHERE id=?").bind(pub, t, prev.post_id).run();
        res.published++;
      }
      await db.prepare("UPDATE content_import SET hash=?,imported=? WHERE k=?").bind(String(p.hash), t, k).run();
      continue;
    }
    const handle = String(p.author || "mirko-p").toLowerCase();
    if (!owners.has(handle)) owners.set(handle, (await db.prepare("SELECT p.user_id uid FROM profiles p JOIN users u ON u.id=p.user_id AND u.banned=0 WHERE p.handle=?").bind(handle).first())?.uid || 0);
    const uid = owners.get(handle);
    if (!uid) { res.skipped++; continue; }
    const t = now(), pub = Number(p.published) || t;
    const ex = await db.prepare("SELECT id FROM blog_posts WHERE user_id=? AND slug=?").bind(uid, slug).first();
    if (ex) { res.skipped++; continue; }   // Slug schon von Hand vergeben: nicht ueberschreiben
    const st = p.publish ? "live" : "pending", v = vals(p);
    await db.prepare("INSERT INTO blog_posts(user_id,slug,title,summary,body,html,lang,topics,keypoints,faq,status,note,created,updated,published) VALUES(?,?,?,?,'',?,?,?,'[]',?,?,'content-import',?,?,?)")
      .bind(uid, slug, v[0], v[1], v[2], lang, v[3], v[4], st, t, t, st === "live" ? pub : 0).run();
    const row = await db.prepare("SELECT id FROM blog_posts WHERE user_id=? AND slug=?").bind(uid, slug).first();
    await db.prepare("INSERT INTO content_import(k,post_id,hash,imported) VALUES(?,?,?,?)").bind(k, row.id, String(p.hash), t).run();
    res.created++; if (st === "live") res.published++;
  }
  return res;
}

