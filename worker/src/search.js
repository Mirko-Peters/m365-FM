import { hiddenPersonEids } from "./privacy.js";
import { rawDb } from "./d1meter.js";
import { LANGS, rateLimit, sha256hex } from "./util.js";
import { embed, queryVectors, rrf, upsertVectors, vectorId } from "./vectors.js";
import { countSearch, searchTerm } from "./search_demand.js";
import { isImpressionBot } from "./botcheck.js";
import { cacheEnv } from "./staging.js";
import duplicatePosts from "../../data/blog_duplicates.json" with { type: "json" };
import searchTopics from "../../data/search_topics.json" with { type: "json" };

const TYPES = new Set(["episode", "dub_episode", "entity", "person", "glossary", "blog", "event", "show", "page"]);
const VECTOR_BATCH_SIZE = 200;
const VECTOR_DELETE_BATCH_SIZE = 100; // Vectorize: maximal 100 IDs pro deleteByIds-Aufruf.
const now = () => Math.floor(Date.now() / 1000);
const ftsReady = new WeakMap();
const hash = (value) => {
  let h = 5381;
  for (const c of String(value)) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
  return (h >>> 0).toString(16);
};
const meta = (db, key) => db.prepare("SELECT v FROM meta WHERE k=?").bind(key).first();
const setMeta = (db, key, value) => db.prepare(
  "INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE meta.v<>excluded.v",
).bind(key, String(value)).run();

async function initializeSearchFts(db) {
  const schema = await db.prepare("SELECT sql FROM sqlite_schema WHERE type='table' AND name='search_fts'").first();
  const saved = await meta(db, "search_fts_tokenizer");
  if (schema?.sql) {
    const tokenizer = /tokenize\s*=\s*['"]?(trigram|unicode61)/i.exec(schema.sql)?.[1]?.toLowerCase() || "unicode61";
    await setMeta(db, "search_fts_tokenizer", tokenizer);
    return tokenizer;
  }
  const preferred = saved?.v === "unicode61" ? "unicode61" : "trigram";
  try {
    await db.prepare(`CREATE VIRTUAL TABLE IF NOT EXISTS search_fts USING fts5(title,keywords,summary,tokenize='${preferred}')`).run();
    await setMeta(db, "search_fts_tokenizer", preferred);
    return preferred;
  } catch (error) {
    if (preferred !== "trigram" || !/no such tokenizer:\s*trigram|unknown tokenizer.*trigram|tokenizer.*trigram.*(?:unknown|not found)/i.test(String(error?.message || error))) throw error;
    await db.prepare("CREATE VIRTUAL TABLE IF NOT EXISTS search_fts USING fts5(title,keywords,summary,tokenize='unicode61')").run();
    await setMeta(db, "search_fts_tokenizer", "unicode61");
    return "unicode61";
  }
}

async function ensureSearchFts(db) {
  let ready = ftsReady.get(rawDb(db));
  if (!ready) {
    ready = initializeSearchFts(db);
    ftsReady.set(rawDb(db), ready);
  }
  try { return await ready; }
  catch (error) { ftsReady.delete(rawDb(db)); throw error; }
}

async function getJson(env, path, cacheTtl = 600) {
  try {
    const response = await fetch(env.SITE + path, { cf: { cacheTtl } });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function normalizeDoc(doc, siteOrigin) {
  if (!doc || typeof doc.id !== "string" || !doc.id || typeof doc.title !== "string" || !doc.title ||
      typeof doc.url !== "string" || typeof doc.lang !== "string" || !TYPES.has(doc.type)) return null;
  try {
    const url = new URL(doc.url);
    if (url.protocol !== "https:" || url.origin !== siteOrigin || url.username || url.password) return null;
  } catch {
    return null;
  }
  let grp = "";
  if (doc.group) {
    try {
      const group = new URL(doc.group);
      if (group.protocol === "https:" && group.origin === siteOrigin) grp = `${group.origin}${group.pathname.replace(/\/+$/, "") || "/"}`;
    } catch { /* ungueltige Gruppierung ignorieren */ }
  }
  const entities = Array.isArray(doc.entities) ? doc.entities.slice(0, 10).map((id) => String(id).trim()).filter(Boolean) : [];
  const image = String(doc.image || "");
  return {
    id: doc.id,
    url: doc.url,
    lang: doc.lang,
    type: doc.type,
    title: doc.title.slice(0, 500),
    summary: String(doc.summary || "").slice(0, 300),
    keywords: String(doc.keywords || "").slice(0, 500),
    entities: entities.join(","),
    date: /^\d{4}-\d{2}-\d{2}$/.test(doc.date || "") ? doc.date : "",
    image: image.startsWith("https://img.m365.fm/") ? image.slice(0, 2000) : "",
    grp,
  };
}

function normalizeSearchText(value) {
  return String(value || "").toLocaleLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

function normalizeTitle(value) {
  return ` ${normalizeSearchText(value)} `;
}

async function currentRows(db, ids) {
  const rows = new Map();
  if (!ids.length) return rows;
  const found = await db.prepare("SELECT id,h,gone,title_norm,image FROM search_doc WHERE id IN (SELECT value FROM json_each(?))")
    .bind(JSON.stringify(ids)).all();
  for (const row of found.results || []) rows.set(row.id, row);
  return rows;
}

// Einmalige Nachfuellung alter Zeilen ohne title_norm: die Abfrage hat keinen passenden Index und las in jedem Lauf alle aktiven Zeilen.
// Neue und geaenderte Dokumente bekommen title_norm beim Import; ist nichts mehr offen, merkt sich meta search_title_norm_done das und der
// Durchlauf entfaellt (D1-Kosten). Zuruecksetzen: meta-Wert auf "0".
const BACKFILL_LIMIT = 5000;
async function backfillSearchTitleNorm(db) {
  if ((await meta(db, "search_title_norm_done"))?.v === "1") return 0;
  const rows = (await db.prepare(`SELECT id,title FROM search_doc WHERE title_norm='' AND gone=0 LIMIT ${BACKFILL_LIMIT}`).all()).results || [];
  const updates = rows.map((row) => db.prepare("UPDATE search_doc SET title_norm=? WHERE id=? AND title_norm=''")
    .bind(normalizeTitle(row.title), row.id));
  for (let i = 0; i < updates.length; i += 99) await db.batch(updates.slice(i, i + 99));
  if (rows.length < BACKFILL_LIMIT) await setMeta(db, "search_title_norm_done", "1");
  return rows.length;
}

// An edition can overtake a multi-part weekly import. Keep the guard in SQL
// so an older importer between its SELECT and its write cannot undo an edit.
const guard = "NOT EXISTS (SELECT 1 FROM edition_search e WHERE e.id=search_doc.id AND e.fetched>=?)";
const newer = "NOT EXISTS (SELECT 1 FROM edition_search e WHERE e.id=search_doc.id AND e.revision>?)";
const validTime = (iso) => Number.isFinite(Date.parse(iso)) ? Date.parse(iso) : 0;
async function writeSearchDocs(db, docs, { weekly, release, removals = [] }) {
  const existing = await currentRows(db, docs.map((doc) => doc.id));
  const pending = [];
  const timestamp = now();
  let changed = 0;
  const cutoff = release ? release.revision : weekly != null ? validTime(weekly) : null;
  const condition = release ? " AND " + newer : cutoff != null ? " AND " + guard : "";
  const args = cutoff != null ? [cutoff] : [];
  function mark(id) {
    if (release) pending.push(db.prepare(
      "INSERT INTO edition_search(id,fetched,revision) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET fetched=excluded.fetched,revision=excluded.revision WHERE excluded.revision>edition_search.revision",
    ).bind(id, validTime(release.fetched), release.revision));
  }
  async function flush() {
    if (pending.length) await db.batch(pending.splice(0));
  }
  for (const id of removals) {
    if (pending.length > 95) await flush();
    mark(id);
    pending.push(db.prepare("UPDATE search_doc SET gone=1 WHERE id=? AND gone=0" + condition).bind(id, ...args));
    pending.push(db.prepare("DELETE FROM search_fts WHERE rowid=(SELECT rowid FROM search_doc WHERE id=? AND gone=1)").bind(id));
  }
  for (const doc of docs) {
    const h = hash(JSON.stringify(doc));
    const titleNorm = normalizeTitle(doc.title);
    const old = existing.get(doc.id);
    const imageOnly = old && !old.gone && old.image !== doc.image && hash(JSON.stringify({ ...doc, image: old.image })) === old.h;
    if (pending.length + (release ? 4 : 3) + (imageOnly ? 1 : 0) > 99) await flush();
    mark(doc.id);
    if (old?.h === h && !old.gone) {
      if (old.title_norm !== titleNorm) {
        pending.push(db.prepare("UPDATE search_doc SET title_norm=? WHERE id=? AND title_norm<>?" + condition)
          .bind(titleNorm, doc.id, titleNorm, ...args));
      }
      continue;
    }
    pending.push(db.prepare(
      "INSERT INTO search_doc(id,url,lang,type,title,title_norm,summary,keywords,entities,date,image,h,gone,updated,grp) SELECT ?,?,?,?,?,?,?,?,?,?,?,?,0,?,? WHERE 1" + condition.replace("search_doc.id", "?") + " " +
      "ON CONFLICT(id) DO UPDATE SET url=excluded.url,lang=excluded.lang,type=excluded.type,title=excluded.title,title_norm=excluded.title_norm,summary=excluded.summary,keywords=excluded.keywords,entities=excluded.entities,date=excluded.date,image=excluded.image,h=excluded.h,gone=0,updated=excluded.updated,grp=excluded.grp " +
      "WHERE (search_doc.h<>excluded.h OR search_doc.gone=1)" + condition,
    ).bind(doc.id, doc.url, doc.lang, doc.type, doc.title, titleNorm, doc.summary, doc.keywords, doc.entities, doc.date, doc.image, h, timestamp, doc.grp, ...(args.length ? [doc.id, ...args, ...args] : [])));
    // FTS must reflect the winning row, including when a stale upsert was ignored.
    pending.push(db.prepare("DELETE FROM search_fts WHERE rowid=(SELECT rowid FROM search_doc WHERE id=?)").bind(doc.id));
    pending.push(db.prepare("INSERT INTO search_fts(rowid,title,keywords,summary) SELECT rowid,title,keywords,summary FROM search_doc WHERE id=? AND gone=0").bind(doc.id));
    // A thumbnail changes the document fingerprint, but neither the embedding
    // nor its metadata. Reuse an up-to-date vector only if this write won.
    if (imageOnly) {
      pending.push(db.prepare(
        "UPDATE search_vector SET h=? WHERE id=? AND h=? AND EXISTS (SELECT 1 FROM search_doc WHERE id=? AND h=? AND gone=0)",
      ).bind(h, doc.id, old.h, doc.id, h));
    }
    changed++;
  }
  await flush();
  if (changed || removals.length) await wakeVectors(db);
  return changed;
}

export async function importEditionSearch(env, head, limit = 3) {
  const db = env.DB;
  if (!head || !head.parts) return { parts: 0 };
  if (!/^[0-9a-f]{24}$/.test(head.id) || !Number.isSafeInteger(head.revision) || head.revision <= 0 ||
      !Number.isInteger(head.parts) || head.parts < 0 || head.parts > 10000) throw new Error("Invalid search edition");
  const cursor = JSON.parse((await meta(db, "edition_cursor"))?.v || "{}");
  if (cursor.revision > head.revision) return { parts: 0 };
  const start = head.id === cursor.id ? cursor.part : 0;
  if (start >= head.parts) return { parts: 0 };
  await ensureSearchFts(db);
  const siteOrigin = new URL(env.SITE).origin;
  let parts = 0;
  for (let part = start + 1; part <= Math.min(start + limit, head.parts); part++) {
    const obj = await env.PAGES.get("meta/editions/" + head.id + "/search-" + part + ".json");
    const chunk = await obj?.json();
    if (chunk?.id !== head.id || !Array.isArray(chunk.rows) || chunk.rows.length > 100) throw new Error("Missing search part " + part);
    const grouped = new Map();
    for (const row of chunk.rows) {
      if (!validTime(row.fetched)) throw new Error("Missing search timestamp");
      const batch = grouped.get(row.fetched) || { docs: [], removals: [] };
      if (typeof row.remove === "string" && /^[a-z]{2}:\/[^?#]*$/.test(row.remove)) batch.removals.push(row.remove);
      else {
        const doc = normalizeDoc(row.doc, siteOrigin);
        if (!doc || doc.id !== doc.lang + ":" + decodeURI(new URL(doc.url).pathname)) throw new Error("Invalid search document");
        batch.docs.push(doc);
      }
      grouped.set(row.fetched, batch);
    }
    for (const [fetched, { docs, removals }] of grouped) {
      const current = await withoutBlockedEntities(db, await withoutHiddenPeople(db, docs), { fetched }, head.id);
      const visible = new Set(current.map((doc) => doc.id));
      for (const doc of docs) if (!visible.has(doc.id)) removals.push(doc.id);
      await writeSearchDocs(db, current, { release: { fetched, revision: head.revision }, removals });
    }
    await setMeta(db, "edition_cursor", JSON.stringify({ id: head.id, revision: head.revision, part }));
    parts++;
  }
  return { parts };
}

export async function importSearchIndex(env) {
  const db = env.DB;
  const manifest = await getJson(env, "/search/manifest.json");
  if (!manifest || !/^\d{4}-\d{2}-\d{2}$/.test(manifest.generated || "") ||
      !Number.isInteger(manifest.parts) || manifest.parts < 1 || manifest.parts > 1000) {
    return { skipped: "Suchmanifest nicht erreichbar oder ungueltig" };
  }
  await backfillSearchTitleNorm(db);
  const tokenizer = await ensureSearchFts(db);
  // Leerer FTS-Index bei vorhandenen Dokumenten (Tokenizer-Wechsel, Wiederherstellung ohne FTS-Tabellen): Neuaufbau erzwingen.
  // Je eine Zeile genuegt als Pruefung; COUNT(*) las beide Tabellen in jedem Lauf ganz (D1-Kosten).
  const ftsRows = await db.prepare("SELECT 1 n FROM search_fts LIMIT 1").first();
  const docRows = await db.prepare("SELECT 1 n FROM search_doc LIMIT 1").first();
  if (!ftsRows?.n && docRows?.n) await db.prepare("UPDATE search_doc SET h='' WHERE h<>''").run();
  const cycle = await sha256hex(JSON.stringify(manifest));
  const oldCycle = (await meta(db, "search_import_cycle"))?.v;
  const previous = oldCycle === cycle ? +(await meta(db, "search_import_part"))?.v || 0 : 0;
  const part = previous % manifest.parts + 1;
  const json = await getJson(env, `/search/part-${part}.json`);
  if (!json || json.part !== part || !Array.isArray(json.docs) || json.docs.length > 2000) {
    return { skipped: `Suchindex-Teil ${part} nicht erreichbar oder ungueltig` };
  }

  const siteOrigin = new URL(env.SITE).origin;
  const docs = await withoutBlockedEntities(db, await withoutHiddenPeople(db, json.docs.map((doc) => normalizeDoc(doc, siteOrigin)).filter(Boolean)), manifest, cycle);
  const weekly = env.CONTENT_RELEASES === "1" ? manifest.fetched || "" : null;
  const changed = await writeSearchDocs(db, docs, { weekly });
  const ids = [...new Set(docs.map((doc) => doc.id))];
  await setMeta(db, `search_ids_part_${part}`, JSON.stringify({ cycle, ids }));
  await setMeta(db, "search_import_cycle", cycle);
  await setMeta(db, "search_import_part", part);

  if (part === manifest.parts && (await meta(db, "search_complete_cycle"))?.v !== cycle) {
    const seen = new Set();
    for (let i = 1; i <= manifest.parts; i++) {
      const source = await meta(db, `search_ids_part_${i}`);
      const snapshot = source ? JSON.parse(source.v) : null;
      if (snapshot?.cycle !== cycle || !Array.isArray(snapshot.ids)) return { part, changed, tokenizer, skipped: "Suchindex-Durchlauf unvollstaendig" };
      for (const id of snapshot.ids) seen.add(id);
    }
    const indexed = (await db.prepare("SELECT id FROM search_doc WHERE gone=0").all()).results || [];
    const missing = indexed.filter((row) => !seen.has(row.id)).map((row) => row.id);
    const gone = missing.map((id) => db.prepare("UPDATE search_doc SET gone=1 WHERE id=? AND gone=0" +
      (weekly == null ? "" : " AND " + guard)).bind(id, ...(weekly == null ? [] : [validTime(weekly)])));
    for (let i = 0; i < gone.length; i += 100) await db.batch(gone.slice(i, i + 100));
    if (missing.length) await wakeVectors(db);   // entfernte Dokumente: Vektoren loeschen
    await setMeta(db, "search_complete_cycle", cycle);
    return { part, changed, gone: missing.length, tokenizer };
  }
  return { part, changed, tokenizer };
}

// K45: Der Index kommt aus dem letzten Seitenbau. Bis zum naechsten Bau enthaelt er noch Profilseiten (alle Sprachen, auch Blog unter
// /community/u/<h>/) und Personen-Entitaeten von Mitgliedern, die ihr Profil inzwischen privat gestellt oder geloescht haben oder gesperrt
// wurden. privacy.js markiert diese sofort als entfernt; hier kommen sie nicht zurueck.
const PROFILE_PATH = /\/community\/u\/([a-z0-9][a-z0-9-]{2,29})\//, ENTITY_PATH = /\/entity\/([a-z0-9-]{2,48})\/?$/;
async function withoutHiddenPeople(db, docs) {
  if (!docs.some((d) => PROFILE_PATH.test(d.url) || (d.type === "person" && ENTITY_PATH.test(new URL(d.url).pathname)))) return docs;
  const pub = new Set(((await db.prepare("SELECT p.handle FROM profiles p JOIN users u ON u.id=p.user_id AND u.banned=0 WHERE p.public=1 AND p.handle IS NOT NULL").all().catch(() => ({ results: [] }))).results || []).map((r) => r.handle));
  const hidden = await hiddenPersonEids(db);
  return docs.filter((d) => {
    const m = PROFILE_PATH.exec(d.url); if (m && !pub.has(m[1])) return false;
    const e = d.type === "person" && ENTITY_PATH.exec(new URL(d.url).pathname); return !(e && hidden.has(e[1]));
  });
}

// K41/A: Sperrliste fuer Personen-Dokumente aus dem Suchindex des letzten Seitenbaus. Gesetzt bei der Admin-Freigabe eines Personen-Merkers
// (entities.js releasePersonEntity), bei der Kontoloeschung (profiles.js deleteUserData: Adresse und Personen-Entitaeten) und beim Wechsel oder
// Entfernen der Profil-Adresse (alte Adresse; profiles.js, mcp.js). Bis zum naechsten Seitenbau enthaelt der Index unter /community/u/<h>/ (alle
// Sprachen) und /entity/<h>/ noch Name und Kurzzeile der alten Person - auch wenn die Adresse inzwischen einem anderen Mitglied gehoert oder es
// den Merker uebernommen hat (profiles.js ownedEntity); withoutHiddenPeople prueft nur den heutigen Inhaber. Je Adresse/id ein meta-Eintrag
// search_block:<h> mit den Suchindex-Durchlaeufen (Hash des Manifests wie cycle unten), die zum Zeitpunkt der Sperre veroeffentlicht bzw.
// importiert waren, und der Sperrzeit. Aufgenommen werden die Dokumente erst aus einem Seitenbau, der seine Exporte NACH der Sperre geholt hat:
// anderer Hash UND manifest.fetched (site_search.py: Zeitpunkt des Export-Abrufs am Anfang des Baus, site_fetch.data_time) nach der Sperre.
// Ohne fetched bleibt gesperrt (build, das Ende des Baus, reicht nicht: ein Bau mit Exporten von vor der Sperre kann danach veroeffentlichen).
export const SEARCH_BLOCK = "search_block:";
const SEARCH_BLOCK_END = "search_block;";   // naechstes Zeichen nach ':' - Bereichsabfrage ueber den Primaerschluessel
const BLOCK_ID = /^[a-z0-9-]{2,48}$/;
async function searchBlockCycles(env) {
  const cycles = new Set();
  const manifest = await getJson(env, "/search/manifest.json", 0);
  if (manifest) cycles.add(await sha256hex(JSON.stringify(manifest)));
  const imported = (await meta(env.DB, "search_import_cycle").catch(() => null))?.v;
  if (imported) cycles.add(imported);
  return [...cycles];
}
export async function searchBlockStatement(env, eid, at, cycles = null) {
  return env.DB.prepare("INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(SEARCH_BLOCK + eid, JSON.stringify({ cycles: cycles || await searchBlockCycles(env), at }));
}
// Kontoloeschung, Adresswechsel: Sperre fuer alle Adressen/ids auf einmal (ein Manifest-Abruf, ein Batch)
export async function blockSearchPeople(env, ids, at = now()) {
  const list = [...new Set((ids || []).filter((h) => BLOCK_ID.test(h || "")))];
  if (!list.length || !env?.DB) return;
  const cycles = await searchBlockCycles(env);
  await env.DB.batch(await Promise.all(list.map((h) => searchBlockStatement(env, h, at, cycles))));
}

export function searchBlockActive(block, manifest, cycle) {
  const cycles = Array.isArray(block?.cycles) ? block.cycles : [], at = +block?.at || 0, fetched = Date.parse(manifest?.fetched || "") / 1000;
  if (cycles.includes(cycle)) return true;
  return !(Number.isFinite(fetched) && fetched > at);
}

async function withoutBlockedEntities(db, docs, manifest, cycle) {
  const rows = (await db.prepare("SELECT k,v FROM meta WHERE k>=? AND k<?").bind(SEARCH_BLOCK, SEARCH_BLOCK_END).all().catch(() => ({ results: [] }))).results || [];
  if (!rows.length) return docs;
  const blocked = new Set(), old = [], limit = now() - 90 * 86400;
  for (const row of rows) {
    let block = null; try { block = JSON.parse(row.v); } catch { /* defekt: gesperrt lassen */ }
    if (!block || searchBlockActive(block, manifest, cycle)) blocked.add(row.k.slice(SEARCH_BLOCK.length));
    else if ((+block?.at || 0) < limit) old.push(row.k);   // laengst durch einen neuen Seitenbau ersetzt; Eintrag bleibt sonst (Rueckfall auf ein zwischengespeichertes altes Manifest)
  }
  if (old.length) await db.batch(old.map((k) => db.prepare("DELETE FROM meta WHERE k=?").bind(k)));
  if (!blocked.size) return docs;
  return docs.filter((d) => {
    const e = ENTITY_PATH.exec(new URL(d.url).pathname); if (e && blocked.has(e[1])) return false;
    const p = PROFILE_PATH.exec(d.url); return !(p && blocked.has(p[1]));   // Profilseiten der alten Adresse (alle Sprachen, auch Blog darunter)
  });
}

function documentText(doc) {
  return `${doc.title}\n${doc.summary}\n${doc.keywords}`.slice(0, 2000);
}

// D1-Kosten: nach einem vollen Durchlauf ohne offene Dokumente merkt sich meta search_vectors_idle den Tag; bis importSearchIndex etwas
// aendert (wakeVectors: "0:<Zeit>-<Zufall>", jedes Wecken ein neuer Wert) oder der Tag wechselt (Sicherheitsnetz: ein voller Abgleich am Tag),
// entfallen die LEFT-JOIN-Abfrage ueber search_doc und die Rueckkehr des Cursors an den Anfang.
// Wettlauf: importSearchIndex und syncSearchVectors laufen im selben Cron-Tick parallel (index.js). Der Abgleich setzt den Ruhetag deshalb nur
// bedingt (UPDATE ... WHERE v IS <Wert vom Anfang>): hat der Import inzwischen geweckt, bleibt dessen Wert stehen und der naechste Lauf arbeitet.
export async function wakeVectors(db) {
  await setMeta(db, "search_vectors_idle", `0:${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
}
async function restVectors(db, before, today) {
  if (before == null) {
    await db.prepare("INSERT INTO meta(k,v) VALUES('search_vectors_idle',?) ON CONFLICT(k) DO NOTHING").bind(today).run();
  } else {
    await db.prepare("UPDATE meta SET v=? WHERE k='search_vectors_idle' AND v=?").bind(today, before).run();
  }
}
export async function syncSearchVectors(env) {
  if (!env.AI || !env.VEC) return { skipped: "Workers-AI- oder Vectorize-Binding fehlt" };
  const today = new Date().toISOString().slice(0, 10);
  const idle = (await meta(env.DB, "search_vectors_idle"))?.v ?? null;
  if (idle === today) return { skipped: "unveraendert", processed: 0 };

  const gone = (await env.DB.prepare(
    "SELECT v.id,v.vid FROM search_vector v INNER JOIN search_doc d ON d.id=v.id WHERE d.gone=1 LIMIT ?",
  ).bind(VECTOR_BATCH_SIZE).all()).results || [];
  if (gone.length) {
    const ids = gone.map(({ id }) => id);
    for (let i = 0; i < gone.length; i += VECTOR_DELETE_BATCH_SIZE) {
      await env.VEC.deleteByIds(gone.slice(i, i + VECTOR_DELETE_BATCH_SIZE).map(({ vid }) => vid));
    }
    const statements = ids.map((id) => env.DB.prepare("DELETE FROM search_vector WHERE id=?").bind(id));
    for (let i = 0; i < statements.length; i += 99) await env.DB.batch(statements.slice(i, i + 99));
    return { deleted: ids.length };
  }

  let cursor = (await meta(env.DB, "search_vector_cursor"))?.v || "";
  let docs = (await env.DB.prepare(
    "SELECT d.id,d.h,d.lang,d.type,d.grp,d.url,d.title,d.summary,d.keywords FROM search_doc d " +
    "LEFT JOIN search_vector v ON v.id=d.id WHERE d.gone=0 AND (v.h IS NULL OR v.h<>d.h) AND d.id>? ORDER BY d.id LIMIT ?",
  ).bind(cursor, VECTOR_BATCH_SIZE).all()).results || [];
  if (!docs.length && cursor) {
    cursor = "";
    await setMeta(env.DB, "search_vector_cursor", "");
    docs = (await env.DB.prepare(
      "SELECT d.id,d.h,d.lang,d.type,d.grp,d.url,d.title,d.summary,d.keywords FROM search_doc d " +
      "LEFT JOIN search_vector v ON v.id=d.id WHERE d.gone=0 AND (v.h IS NULL OR v.h<>d.h) ORDER BY d.id LIMIT ?",
    ).bind(VECTOR_BATCH_SIZE).all()).results || [];
  }
  if (!docs.length) { await restVectors(env.DB, idle, today); return { processed: 0 }; }

  const vectors = await embed(env, docs.map(documentText));
  const vectorIds = await Promise.all(docs.map(({ id }) => vectorId(id)));
  await upsertVectors(env, vectors.map((values, i) => ({
    id: vectorIds[i],
    values,
    metadata: { doc: docs[i].id, lang: docs[i].lang, type: docs[i].type, grp: docs[i].grp, url: docs[i].url },
  })));
  const updates = docs.map((doc, index) => env.DB.prepare(
    "INSERT INTO search_vector(id,vid,h) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET vid=excluded.vid,h=excluded.h WHERE search_vector.h<>excluded.h",
  ).bind(doc.id, vectorIds[index], doc.h));
  for (let i = 0; i < updates.length; i += 99) await env.DB.batch(updates.slice(i, i + 99));
  await setMeta(env.DB, "search_vector_cursor", docs.at(-1).id);
  return { processed: docs.length, cursor: docs.at(-1).id };
}

// Only the fixed topic catalogue can create a shared entry. Its size is
// bounded by the number of labels in the repo, regardless of visitor input.
const topicLabels = new Map(Object.entries(searchTopics).flatMap(([topic, labels]) =>
  labels.map((label, index) => [label.toLowerCase(), { label, key: topic + ":" + index }])));

function validRanking(data, topK) {
  return Array.isArray(data) && data.length <= topK && data.every(m =>
    m && typeof m.id === "string" && Number.isFinite(m.score) &&
    (m.grp == null || typeof m.grp === "string"));
}

function freshTopicRank(raw, topK) {
  try {
    const data = JSON.parse(raw);
    if (Number.isSafeInteger(data.expires) && data.expires > now() && data.expires <= now() + 300 &&
        validRanking(data.ranked, topK)) return data.ranked;
  } catch { /* a bad entry is replaced on the next lookup */ }
  return null;
}

async function loadRanking(env, query, topK) {
  const [values] = await embed(env, [query], { collectLog: false, cacheTtl: 3600, requestTimeoutMs: 1000 });
  const matches = await queryVectors(env, values, { topK, filter: { type: { $in: [...TYPES] } } });
  return matches.slice(0, topK).filter(m => m && typeof m.id === "string" && Number.isFinite(m.score))
    .map(({ id, score, metadata }) => ({ id, score, grp: typeof metadata?.grp === "string" ? metadata.grp : undefined }));
}

// Cache API entries are local to an edge location. For the public topics,
// reuse a single ranking across locations, including a brief text-only
// fallback. No free text, client identifier or document content enters D1.
async function topicRanking(env, topic, topK) {
  const key = `search_topic_rank:${cacheEnv(env)}:v1:${topK}:${topic.key}`;
  let prior;
  try { prior = (await meta(env.DB, key))?.v || ""; }
  catch { return loadRanking(env, topic.label, topK); }
  const current = prior && freshTopicRank(prior, topK);
  if (current) return current;
  let ranked, ttl = 300;
  try { ranked = await loadRanking(env, topic.label, topK); }
  catch {
    console.warn("Semantische Themensuche vorübergehend nicht verfügbar");
    ranked = [];
    ttl = 30;
  }
  const value = JSON.stringify({ expires: now() + ttl, ranked });
  try {
    // Two simultaneous misses must not overwrite one another. Keep the
    // first valid result even if the second model call timed out.
    const saved = await env.DB.prepare(
      "INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v WHERE meta.v=?",
    ).bind(key, value, prior).run();
    if (saved.meta?.changes === 0) {
      return freshTopicRank((await meta(env.DB, key))?.v, topK) || ranked;
    }
  } catch { /* a failed cache write never discards live results */ }
  return ranked;
}

// Reusing the vector ranking keeps facet counts stable across a burst of
// filters even if a later embedding call times out. Cache no query text,
// document bodies or user metadata. D1 still checks current visibility and
// loads the latest version of every result on each request.
async function vectorRanking(env, query, topK, faceted) {
  const topic = faceted && topicLabels.get(query.toLowerCase());
  if (topic) return topicRanking(env, topic, topK);
  const cache = faceted && globalThis.caches?.default;
  let key;
  if (cache && searchTerm(query)) {
    const id = await sha256hex(JSON.stringify([env.SESSION_SECRET || "", query, topK]));
    key = new Request("https://api-dub.m365.fm/" + cacheEnv(env) + "/search-vectors/v1/" + id);
    try {
      const hit = await cache.match(key);
      const data = hit && await hit.json();
      if (validRanking(data, topK)) return data;
    } catch { /* a cache miss or a corrupt entry is harmless */ }
  }
  let ranked, ttl = 300;
  try {
    ranked = await loadRanking(env, query, topK);
  } catch (error) {
    if (!key) throw error;
    // Keep a consistent text-only result set for a short interaction and
    // retry semantic retrieval soon. A failure is not a permanent empty hit.
    console.warn("Semantische Suche fehlgeschlagen:", String(error?.message || error));
    ranked = [];
    ttl = 30;
  }
  if (key) {
    try {
      await cache.put(key, new Response(JSON.stringify(ranked), {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=" + ttl },
      }));
    } catch { /* the live response still has all matches */ }
  }
  return ranked;
}

async function vectorCandidates(env, query, topK = 50, pref = "", minimumScore, faceted = false) {
  if (!env.AI || !env.VEC || Array.from(query).length < 3) return [];
  const matches = await vectorRanking(env, query, topK, faceted);
  if (!matches.length) return [];
  const configuredMinimum = Number(minimumScore ?? env.SEARCH_VECTOR_MIN_SCORE);
  const minimum = Number.isFinite(configuredMinimum) && configuredMinimum >= 0 && configuredMinimum <= 1
    ? configuredMinimum : 0.4;
  const topMatches = matches.filter(({ id, score }) =>
    typeof id === "string" && Number.isFinite(score) && score >= minimum);
  const ids = topMatches.map(({ id }) => id);
  if (!ids.length) return [];
  const groups = new Map();
  for (const [index, match] of topMatches.entries()) {
    const group = match.grp;
    if (pref && typeof group === "string" && group &&
        (!groups.has(group) || index + 1 < groups.get(group).vectorRank)) {
      groups.set(group, { vectorScore: match.score, vectorRank: index + 1 });
    }
  }
  const lookup = env.DB.prepare(
    "SELECT d.id,d.url,d.lang,d.type,d.title,d.summary,d.date,d.image,d.entities,d.grp,sv.vid,d.rowid rid,d.updated " +
    "FROM json_each(?) j CROSS JOIN search_vector sv ON sv.vid=j.value CROSS JOIN search_doc d ON d.id=sv.id WHERE d.gone=0 " +
    "UNION SELECT d.id,d.url,d.lang,d.type,d.title,d.summary,d.date,d.image,d.entities,d.grp,NULL AS vid,d.rowid rid,d.updated FROM search_doc d " +
    "WHERE d.gone=0 AND ?<>'' AND d.lang=? AND d.grp IN (SELECT value FROM json_each(?))",
  ).bind(JSON.stringify(ids), pref, pref, JSON.stringify([...groups.keys()]));
  const rows = await searchRows(lookup, faceted);
  const byVectorId = new Map(topMatches.map((match, index) =>
    [match.id, { vectorScore: match.score, vectorRank: index + 1 }]));
  const candidates = new Map();
  for (const row of rows) {
    const match = row.vid ? byVectorId.get(row.vid) : groups.get(row.grp);
    const previous = candidates.get(row.id);
    if (match && (!previous || match.vectorRank < previous.vectorRank)) candidates.set(row.id, { ...row, ...match });
  }
  return [...candidates.values()];
}

function matchesFilters(row, filters) {
  return (!filters.lang || row.lang === filters.lang) &&
    (!filters.type || row.type === filters.type) &&
    (!filters.entity || (row.entities || "").split(",").includes(filters.entity)) &&
    (!filters.year || row.date?.slice(0, 4) === filters.year);
}

function mergeHybridCandidates(ftsRows, vectorRows, query, pref, filters) {
  const fts = rankCandidates(ftsRows, query, pref);
  const rows = rrf([
    fts.map((row) => ({ ...row })),
    [...vectorRows].sort((a, b) => a.vectorRank - b.vectorRank),
  ]);
  for (const row of rows) {
    row.hybridScore = row.rrfScore * 1000 + (pref && row.lang === pref ? 12 : 0);
    row.rank = row.hybridScore;
    for (const facet of FACETS) row[`in_${facet}`] = matchesFilters(row, filtersForFacet(filters, facet)) ? 1 : 0;
  }
  return rows.sort((a, b) => b.hybridScore - a.hybridScore || a.title.localeCompare(b.title));
}

export async function classifyQuery(env, q, lang) {
  if (!env.AI || !env.VEC || Array.from(String(q || "").trim()).length < 3) return { type: "unavailable", documents: [] };   // zu kurze Anfragen sind keine Inhaltsluecke
  const threshold = Number(env.SEARCH_GAP_THRESHOLD);
  const minimum = Number.isFinite(threshold) && threshold >= 0 && threshold <= 1 ? threshold : 0.35;
  let matches = [];
  try { matches = await vectorCandidates(env, q, 50, lang, minimum); }
  catch (error) {
    console.warn("Semantische Abfrage zur Klassifizierung fehlgeschlagen:", String(error?.message || error));
    return { type: "unavailable", documents: [] };
  }
  const relevant = matches.filter((row) => row.vectorScore >= minimum);
  const documents = (rows) => rows.map(({ id, url, title, lang: originalLang, type, vectorScore }) =>
    ({ id, url, title, lang: originalLang, type, score: vectorScore }));
  const own = relevant.filter((row) => row.lang === lang);
  if (own.length) return { type: "own", documents: documents(own) };
  const other = relevant.filter((row) => row.lang !== lang);
  if (other.length) return { type: "translation_gap", documents: documents(other) };
  return { type: "content_gap", documents: [] };
}

function trigramQuery(query) {
  const words = query.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const wordGrams = words.slice(0, 8).map((word) => {
    const chars = Array.from(word);
    const grams = [...new Set(Array.from({ length: Math.max(0, chars.length - 2) }, (_, i) => chars.slice(i, i + 3).join("")))];
    return grams.length <= 3 ? grams : [grams[0], grams[Math.floor((grams.length - 1) / 2)], grams.at(-1)];
  });
  const grams = new Set();
  for (const list of wordGrams) for (const gram of list) if (grams.size < 24) grams.add(gram);
  for (let i = 3; i < Math.max(...wordGrams.map((list) => list.length), 0) && grams.size < 24; i++) {
    for (const list of wordGrams) if (list[i]) grams.add(list[i]);
  }
  return [...grams].map((gram) => `"${gram.replaceAll('"', '""')}"`).join(" OR ");
}

function escapeLike(query) {
  return query.replace(/[\\%_]/g, "\\$&");
}

function filtersSql(filters) {
  const clauses = [], values = [];
  if (filters.lang) { clauses.push("d.lang=?"); values.push(filters.lang); }
  if (filters.type) { clauses.push("d.type=?"); values.push(filters.type); }
  if (filters.entity) { clauses.push("instr(','||d.entities||',', ','||?||',')>0"); values.push(filters.entity); }
  if (filters.year) { clauses.push("substr(d.date,1,4)=?"); values.push(filters.year); }
  return { sql: clauses.length ? ` AND ${clauses.join(" AND ")}` : "", values };
}

const FACETS = ["main", "type", "lang", "entity", "year"];
function filtersForFacet(filters, facet) {
  return { ...filters, ...(facet === "main" ? {} : { [facet]: "" }) };
}

function candidateQuery(tokenizer, query, normalizedQuery, filters, pref) {
  const short = Array.from(query).length < 3;
  const params = [];
  const expression = tokenizer === "trigram"
    ? trigramQuery(query)
    : query.split(/\s+/).filter(Boolean).map((term) => `"${term.replaceAll('"', '""')}"`).join(" OR ");
  const ctes = [];
  const contexts = [];
  for (const [index, facet] of FACETS.entries()) {
    const contextFilters = filtersForFacet(filters, facet);
    const key = JSON.stringify(contextFilters);
    const existing = contexts.find((context) => context.key === key);
    if (existing) existing.mask |= 1 << index;
    else contexts.push({ key, filters: contextFilters, mask: 1 << index });
  }
  const withPreferred = !short && pref && !filters.lang;
  const branches = [];
  for (const context of contexts) {
    const filter = filtersSql(context.filters);
    const name = `candidates_${branches.length}`;
    if (short) {
      const exact = ` ${normalizedQuery} `;
      const prefix = ` ${normalizedQuery}`;
      const priority = [
        "WHEN instr(d.title_norm,?)>0 THEN 3",
        "WHEN instr(d.title_norm,?)>0 THEN 2",
      ];
      const titleValues = [exact, prefix];
      if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(normalizedQuery)) {
        priority.push("WHEN instr(d.title_norm,?)>0 THEN 1");
        titleValues.push(normalizedQuery);
      }
      priority.push("WHEN d.title_norm='' AND d.title LIKE ? ESCAPE '\\' COLLATE NOCASE THEN 0");
      titleValues.push(`${escapeLike(query)}%`);
      params.push(...titleValues, ...filter.values);
      ctes.push(
        `${name} AS MATERIALIZED (SELECT rowid,0 score,exact FROM (` +
        `SELECT d.rowid,CASE ${priority.join(" ")} ELSE -1 END exact FROM search_doc d WHERE d.gone=0${filter.sql}` +
        `) WHERE exact>=0 ORDER BY exact DESC,rowid LIMIT 1000)`,
      );
    } else if (tokenizer === "trigram") {
      // The preferred-language pool is a subset of the main matches. Score
      // once and keep only the row ID, language and rank for the two limits.
      const share = withPreferred && branches.length === 0;
      const match = `SELECT d.rowid AS rid,${share ? "d.lang," : ""}bm25(search_fts,10,5,1) score,CASE WHEN instr(lower(d.title),lower(?))>0 THEN 1 ELSE 0 END exact ` +
        `FROM search_fts INNER JOIN search_doc d ON d.rowid=search_fts.rowid WHERE search_fts MATCH ? AND d.gone=0${filter.sql}`;
      if (share) ctes.push(`main_matches AS MATERIALIZED (${match})`);
      ctes.push(
        `${name} AS MATERIALIZED (SELECT rid AS rowid,score,exact FROM ${share ? "main_matches" : "(" + match + ")"} ` +
        "ORDER BY exact DESC,score ASC,rid LIMIT 1000)",
      );
      params.push(query, expression, ...filter.values);
    } else {
      if (!ctes.some((cte) => cte.startsWith("matched AS MATERIALIZED"))) {
        ctes.push("matched AS MATERIALIZED (SELECT rowid,bm25(search_fts,10,5,1) score FROM search_fts WHERE search_fts MATCH ?)");
        params.push(expression);
      }
      ctes.push(
        `${name} AS MATERIALIZED (SELECT d.rowid,COALESCE(m.score,0) score,CASE WHEN instr(lower(d.title),lower(?))>0 THEN 1 ELSE 0 END exact ` +
        `FROM search_doc d LEFT JOIN matched m ON m.rowid=d.rowid WHERE d.gone=0 AND (m.rowid IS NOT NULL OR instr(lower(d.title),lower(?))>0)${filter.sql} ` +
        "ORDER BY exact DESC,score ASC,d.rowid LIMIT 1000)",
      );
      params.push(query, query, ...filter.values);
    }
    branches.push(`SELECT rowid,score,exact,${context.mask} scope FROM ${name}`);
  }
  if (withPreferred) {
    const name = "candidates_pref";
    if (tokenizer === "trigram") {
      ctes.push(
        `${name} AS MATERIALIZED (SELECT rid AS rowid,score,exact FROM main_matches WHERE lang=? ` +
        "ORDER BY exact DESC,score ASC,rid LIMIT 300)",
      );
      params.push(pref);
    } else {
      ctes.push(
        `${name} AS MATERIALIZED (SELECT d.rowid,COALESCE(m.score,0) score,CASE WHEN instr(lower(d.title),lower(?))>0 THEN 1 ELSE 0 END exact ` +
        `FROM search_doc d LEFT JOIN matched m ON m.rowid=d.rowid WHERE d.gone=0 AND d.lang=? AND (m.rowid IS NOT NULL OR instr(lower(d.title),lower(?))>0)${filtersSql(filters).sql} ` +
        "ORDER BY exact DESC,score ASC,d.rowid LIMIT 300)",
      );
      params.push(query, pref, query, ...filtersSql(filters).values);
    }
    branches.push(`SELECT rowid,score,exact,1 scope FROM ${name}`);
  }
  ctes.push(`eligible AS (${branches.join(" UNION ALL ")})`);
  ctes.push(
    "ranked AS (SELECT rowid,MIN(score) score,MAX(exact) exact," +
    FACETS.map((facet, index) => `MAX(scope & ${1 << index}) ${facet}`).join(",") +
    " FROM eligible GROUP BY rowid)",
  );
  const sql = `WITH ${ctes.join(",")} SELECT d.id,d.url,d.lang,d.type,d.title,d.summary,d.date,d.image,d.entities,d.grp,r.score,r.main AS in_main,r.type AS in_type,r.lang AS in_lang,r.entity AS in_entity,r.year AS in_year,d.rowid rid,d.updated FROM ranked r INNER JOIN search_doc d ON d.rowid=r.rowid`;
  return { sql, params };
}

function normalizeWord(word) {
  return word.toLocaleLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .normalize("NFD").replace(/\p{M}/gu, "");
}

// Both sides were normalized once before splitting into words. Repeating
// Unicode folding inside each pair of words dominates long title matches.
function trigrams(key, cache) {
  if (cache.has(key)) return cache.get(key);
  const chars = Array.from(`^${key}$`);
  const out = new Set();
  for (let i = 0; i < chars.length - 2; i++) out.add(chars.slice(i, i + 3).join(""));
  cache.set(key, out);
  return out;
}

function dice(a, b, cache) {
  if (a === b) return 1;
  const key = `${a}|${b}`;
  if (cache.has(key)) return cache.get(key);
  const left = trigrams(a, cache), right = trigrams(b, cache);
  let common = 0;
  for (const gram of left) if (right.has(gram)) common++;
  const score = left.size + right.size ? 2 * common / (left.size + right.size) : 0;
  cache.set(key, score);
  return score;
}

function titleSimilarity(queryWords, title, cache) {
  const titleText = normalizeWord(title);
  const titleWords = (titleText.match(/[\p{L}\p{N}]+/gu) || [titleText]).slice(0, 30);
  let total = 0;
  for (const word of queryWords) {
    let best = 0;
    for (const candidate of titleWords) {
      best = Math.max(best, dice(word, candidate, cache));
      if (best === 1) break;
    }
    total += best;
  }
  return total / queryWords.length;
}

function resultPath(row) {
  if (row.grp) return row.grp;
  let path;
  try { path = new URL(row.url).pathname; } catch { path = row.url; }
  const prefix = `/${row.lang}`;
  if (path === prefix || path === `${prefix}/`) path = "/";
  else if (path.startsWith(`${prefix}/`)) path = path.slice(prefix.length);
  return path.replace(/\/+$/, "") || "/";
}

function rankCandidates(rows, query, pref) {
  const similarityCache = new Map();
  const q = normalizeWord(query);
  const queryWords = (q.match(/[\p{L}\p{N}]+/gu) || [q]).slice(0, 8);
  const scores = rows.map((row) => Number(row.score) || 0);
  const min = Math.min(...scores, 0), max = Math.max(...scores, 0);
  for (const row of rows) {
    const similarity = titleSimilarity(queryWords, row.title, similarityCache);
    const bm25 = max === min ? 1 : (max - Number(row.score || 0)) / (max - min);
    row.rank = similarity * 100 + bm25 * 10 +
      (similarity >= 0.4 && ["person", "entity"].includes(row.type) ? 16 : 0) +
      (pref && row.lang === pref ? 12 : 0);
  }
  rows.sort((a, b) => b.rank - a.rank || a.title.localeCompare(b.title));
  return rows;
}

// A multi-part index import can still return both versions of a migrated post.
// Prefer the actual replacement (including its metadata) only if it is in the
// same language and result pool. Never drop the only match or another author.
function currentBlogPosts(rows) {
  let present;
  return rows.filter(row => {
    if (row.type !== "blog") return true;
    const m = /^(https:\/\/[^/?#]+\/(?:[a-z]{2}\/)?community\/u\/mirko-p\/blog\/)([a-z0-9-]+)\/$/.exec(row.url);
    if (!m || !Object.hasOwn(duplicatePosts, m[2])) return true;
    present ??= new Set(rows.filter(r => r.type === "blog").map(r => r.lang + "|" + r.url));
    return !present.has(row.lang + "|" + m[1] + duplicatePosts[m[2]] + "/");
  });
}

function dedupeLanguages(rows, pref) {
  const byPath = new Map();
  for (const row of rows) {
    const path = resultPath(row), previous = byPath.get(path);
    const priority = (item) => item.lang === pref && pref ? 2 : item.lang === "en" ? 1 : 0;
    if (!previous || priority(row) > priority(previous) ||
        (priority(row) === priority(previous) && row.rank > previous.rank)) byPath.set(path, row);
  }
  return [...byPath.values()].sort((a, b) => b.rank - a.rank || a.title.localeCompare(b.title));   // Seitensprache wirkt ueber den Rang, nicht als harte Sortierung
}

// AADSTS error numbers identify different problems. A single shared trigram
// such as "aad" or a similar vector is not evidence for the requested code.
export function exactErrorResults(rows, q, pref) {
  const codes = [...q.matchAll(/\bAADSTS[\s-]?(\d{4,9})\b/gi)];
  if (codes.length !== 1) return rows;
  const code = new RegExp("\\bAADSTS[\\s-]?" + codes[0][1] + "\\b", "i");
  return rows.filter(row => {
    const title = code.test(row.title);
    if (!title && !code.test(row.summary) && !code.test(row.keywords)) return false;
    row.rank += (title ? 1000 : 0) + (row.lang === pref ? 250 : 0);
    return true;
  }).sort((a, b) => b.rank - a.rank);
}

function countFacet(rows, scope, field) {
  const counts = {};
  for (const row of rows) {
    if (!row[`in_${scope}`]) continue;
    const value = field === "year" ? row.date?.slice(0, 4) : row[field];
    if (value) counts[value] = (counts[value] || 0) + 1;
  }
  return counts;
}

function countEntityFacet(rows) {
  const counts = {};
  for (const row of rows) {
    if (!row.in_entity) continue;
    for (const entity of new Set((row.entities || "").split(",").filter(Boolean))) counts[entity] = (counts[entity] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 15));
}

// Web facets narrow one bounded, query-ranked pool (including vector hits).
// Re-running LIMIT 1000 per filter made a narrower query show *more* hits.
// Count each translation group once per available value, even if its displayed
// representative belongs to another language. The chosen value ignores itself.
function webFacets(ranked, filters) {
  const counts = { type: new Map(), lang: new Map(), entity: new Map(), year: new Map() };
  const scopes = Object.keys(counts).map(key => [key, filtersForFacet(filters, key)]);
  // Adding the option counts would count multilingual or multi-topic articles
  // twice and lose undated ones. Carry distinct paths in the same pass instead.
  const all = new Set();
  const without = new Map(scopes.filter(([key]) => filters[key]).map(([key]) => [key, new Set()]));
  const matches = [];
  for (const row of ranked) {
    if (matchesFilters(row, filters)) matches.push(row);
    const path = resultPath(row);
    all.add(path);
    for (const [key, others] of scopes) {
      if (!matchesFilters(row, others)) continue;
      without.get(key)?.add(path);
      const values = key === "entity" ? (row.entities || "").split(",")
        : [key === "year" ? row.date?.slice(0, 4) : row[key]];
      for (const value of values) {
        if (!value) continue;
        if (!counts[key].has(value)) counts[key].set(value, new Set());
        counts[key].get(value).add(path);
      }
    }
  }
  const facets = {};
  for (const [key, values] of Object.entries(counts)) {
    let pairs = [...values].map(([value, paths]) => [value, paths.size]);
    if (key === "entity") {
      pairs.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      pairs = pairs.filter(([value], i) => i < 15 || value === filters.entity);
    }
    facets[key] = Object.fromEntries(pairs);
  }
  const withoutFacet = Object.fromEntries([...without].map(([key, paths]) => [key, paths.size]));
  return { matches, facets, totals: { unfilteredTotal: all.size, withoutFacet } };
}

// ctx (nur die Suche der Website, nicht MCP): zaehlt den Begriff anonym nach der Antwort (search_demand.js countSearch, Issue #156), aber nur mit c=1:
// assets/search.js setzt es nur, wenn die Eingabe steht (Absenden, Adresse mit q, Filter/Mehr/Trefferklick, 1,5 s Tipppause), nie fuer Zwischenstaende
// beim Tippen. Die Zaehlung laeuft ausschliesslich in ctx.waitUntil, die Antwortzeit aendert sich nicht; hier gibt es keinen weiteren KI- oder Vectorize-Aufruf.
// Ratenlimit der Suche (60 Anfragen je 60 s und IP-Hash). D1-Kosten: mit der Bindung RL_SEARCH (Workers Rate Limiting, worker/wrangler.toml,
// kein Konsolen-Schritt) kostet eine Suche keine Lese- und Schreibzeile in ratelimit mehr. Fehlt die Bindung (Staging, Tests) oder antwortet
// sie nicht, gilt wie bisher die D1-Tabelle.
async function searchAllowed(env, ipHash) {
  if (env.RL_SEARCH && typeof env.RL_SEARCH.limit === "function") {
    try { return !!(await env.RL_SEARCH.limit({ key: `search:${ipHash}` })).success; }
    catch (error) { console.warn("RL_SEARCH nicht erreichbar, D1-Ratenlimit:", String(error?.message || error)); }
  }
  return rateLimit(env.DB, `search:${ipHash}`, 60, 60);
}

async function searchRows(statement, faceted) {
  try { return (await statement.all()).results || []; }
  catch (error) {
    // Retry only interrupted reads once, never rate limits, writes or AI calls.
    if (!faceted || !/network connection lost|connection reset|database is locked|database was reset/i.test(String(error?.message))) throw error;
    return (await statement.all()).results || [];
  }
}

// Filter clicks and pagination reuse the order of the first search. Only
// catalogue labels and supported site languages can allocate a D1 slot.
// Other eligible terms can use a short-lived, opaque edge key only.
const poolLanguages = new Set(["en", ...LANGS]);
async function poolKey(env, query, pref) {
  if (!env.AI || !env.VEC || !poolLanguages.has(pref) || Array.from(query).length < 3) return null;
  const topic = topicLabels.get(query.toLowerCase());
  if (topic) return `search_pool:${cacheEnv(env)}:v1:${topic.key}:${pref}`;
  if (!globalThis.caches?.default || !env.SESSION_SECRET || !searchTerm(query)) return null;
  const id = await sha256hex(JSON.stringify([env.SESSION_SECRET, query, pref]));
  return new Request("https://api-dub.m365.fm/" + cacheEnv(env) + "/search-pool/v1/" + id);
}

async function savePool(db, key, ranked, ttl) {
  if (ranked.length < 50 || ranked.length > 1800) return;
  const groups = new Map(), rows = [];
  for (const row of ranked) {
    if (!Number.isSafeInteger(row.rid) || !Number.isSafeInteger(row.updated)) return;
    const path = resultPath(row);
    if (!groups.has(path)) groups.set(path, groups.size + 1);
    rows.push([row.rid, row.updated, groups.get(path)]);
  }
  const data = JSON.stringify({ expires: now() + ttl, rows });
  if (typeof key === "string") return setMeta(db, key, data);
  return globalThis.caches.default.put(key, new Response(data, {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=" + ttl },
  }));
}

async function readPool(db, key) {
  const shared = typeof key === "string";
  const input = shared ? key : await (await globalThis.caches.default.match(key))?.text();
  if (!input) return null;
  const time = now();
  // A single indexed lookup per row. A withdrawn or updated document
  // invalidates the snapshot before anything can be counted or rendered.
  const rows = await searchRows(db.prepare(
    "SELECT d.rowid rid,d.lang,d.type,d.entities,substr(d.date,1,4) date," +
    "json_extract(j.value,'$[2]') grp,-j.key AS rank " +
    (shared ? "FROM meta m " : "FROM (SELECT ? AS v) m ") +
    "CROSS JOIN json_each(m.v,'$.rows') j " +
    "LEFT JOIN search_doc d ON d.rowid=json_extract(j.value,'$[0]') " +
    "AND d.updated=json_extract(j.value,'$[1]') AND d.gone=0 " +
    "WHERE " + (shared ? "m.k=? AND " : "") +
    "json_extract(m.v,'$.expires') BETWEEN ? AND ? ORDER BY j.key",
  ).bind(input, time + 1, time + 90), true);
  return rows.length && rows.every(row => row.rid && row.grp) ? rows : null;
}

async function pageDetails(db, selected) {
  if (!selected.length) return [];
  return searchRows(db.prepare(
    "SELECT d.url,d.lang,d.type,d.title,d.summary,d.date,d.image " +
    "FROM json_each(?) j CROSS JOIN search_doc d ON d.rowid=j.value WHERE d.gone=0 ORDER BY j.key",
  ).bind(JSON.stringify(selected.map(row => row.rid))), true);
}

async function searchCandidates(env, q, normalizedQuery, filters, pref, faceted, key) {
  const tokenizer = await ensureSearchFts(env.DB);
  const queryFilters = faceted ? { lang: "", type: "", entity: "", year: "" } : filters;
  const candidates = candidateQuery(tokenizer, q, normalizedQuery, queryFilters, pref);
  const [rawRows, vectorRows] = await Promise.all([
    searchRows(env.DB.prepare(candidates.sql).bind(...candidates.params), faceted),
    vectorCandidates(env, q, 50, pref, undefined, faceted).catch((error) => {
      console.warn("Semantische Suche fehlgeschlagen:", String(error?.message || error));
      return [];
    }),
  ]);
  const ranked = currentBlogPosts(exactErrorResults(vectorRows.length
    ? mergeHybridCandidates(rawRows, vectorRows, q, pref, filters)
    : rankCandidates(rawRows, q, pref), q, filters.lang || pref));
  if (key) await savePool(env.DB, key, ranked, env.CONTENT_RELEASES === "1" || !vectorRows.length ? 30 : 90).catch(() => {});
  return ranked;
}

export async function handleSearch(env, request, url, J, ctx) {
  if (request.method !== "GET") return J({ error: "bad_request" }, 405);
  const q = (url.searchParams.get("q") || "").replace(/\p{Cc}/gu, "").trim().replace(/\s+/g, " ");
  const qLength = Array.from(q).length;
  if (qLength < 1 || qLength > 100) return J({ error: "bad_request" }, 400);
  const rawPage = url.searchParams.get("page"), rawSize = url.searchParams.get("size");
  const page = rawPage === null ? 1 : Number(rawPage), size = rawSize === null ? 20 : Number(rawSize);
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000 || !Number.isInteger(size) || size < 1 || size > 50) return J({ error: "bad_request" }, 400);
  const year = url.searchParams.get("year") || "";
  if (year && !/^\d{4}$/.test(year)) return J({ error: "bad_request" }, 400);
  const filters = {
    lang: url.searchParams.get("lang") || "",
    type: url.searchParams.get("type") || "",
    entity: url.searchParams.get("entity") || "",
    year,
  };
  const pref = url.searchParams.get("pref") || "";
  const faceted = url.searchParams.get("faceted") === "1";
  // Crawlers and speculative fetches get the same results, without influencing
  // the public rankings. A real search is a fetch(), not a document navigation.
  const count = ctx?.waitUntil && url.searchParams.get("c") === "1" && !isImpressionBot(request);
  // D1-Kosten: Suchen unter 3 Zeichen pruefen den Titel per instr()/LIKE ueber alle aktiven Zeilen (bis zu 5 Scans je Anfrage). Ihre Antwort
  // haengt nur von den Parametern ab (keine Vektorsuche unter 3 Zeichen, kein Cookie), deshalb liegt sie 300 s im Kanten-Cache des Rechenzentrums;
  // ein Treffer kostet weder Ratenlimit noch D1. Schluessel mit Umgebung (qa.js cacheEnv: Staging und live teilen die Zone). Ein statischer Praefix-Index waere die gruendlichere Loesung, braucht aber Seitenbau und Migration.
  const shortKey = qLength < 3 && globalThis.caches?.default
    ? new Request(`https://dedupe.m365.fm/${cacheEnv(env)}/search-short/v1?${new URLSearchParams({ q, lang: filters.lang, type: filters.type, entity: filters.entity, year, pref, page: String(page), size: String(size), faceted: faceted ? "1" : "0" })}`)
    : null;
  if (shortKey) {
    const hit = await globalThis.caches.default.match(shortKey).catch(() => null);
    if (hit) {
      const data = await hit.json().catch(() => null);
      if (data) {
        if (count) ctx.waitUntil(countSearch(env, { q, lang: pref, zero: !data.total, origin: url.origin }).catch(() => 0));
        return J(data, 200, { "cache-control": "public, max-age=300" });
      }
    }
  }
  const day = new Date().toISOString().slice(0, 10);
  const ipHash = await sha256hex(`${request.headers.get("cf-connecting-ip") || ""}|${day}|${env.SESSION_SECRET || ""}`);
  if (!(await searchAllowed(env, ipHash))) return J({ error: "rate_limit" }, 429);
  const normalizedQuery = normalizeSearchText(q);
  if (!/[\p{L}\p{N}]/u.test(q) || !normalizedQuery) {
    const empty = webFacets([], filters);
    return J({ q, total: 0, page, results: [], facets: empty.facets, ...(faceted && empty.totals) }, 200, { "cache-control": "public, max-age=300" });
  }

  const key = faceted && await poolKey(env, q, pref);
  const pool = key && await readPool(env.DB, key).catch(() => null);
  const ranked = pool || await searchCandidates(env, q, normalizedQuery, filters, pref, faceted, key);
  const rowsFor = (scope) => {
    const rows = ranked.filter((row) => row[`in_${scope}`]);
    return filters.lang && scope !== "lang" ? rows : dedupeLanguages(rows, pref);
  };
  const web = faceted && webFacets(ranked, filters);
  const resultRows = web ? dedupeLanguages(web.matches, filters.lang || pref) : rowsFor("main");
  if (count) {
    ctx.waitUntil(countSearch(env, { q, lang: pref, zero: resultRows.length === 0, origin: url.origin })
      .catch((error) => console.warn("Suchbegriff nicht gezaehlt:", String(error?.message || error))));
  }
  const selected = resultRows.slice((page - 1) * size, page * size);
  const results = (pool ? await pageDetails(env.DB, selected) : selected)
    .map(({ url, title, summary, type, lang, date, image }) => ({ url, title, summary, type, lang, date, image, ...(pref && lang !== pref ? { other_lang: true } : {}) }));
  const body = {
    q, total: resultRows.length, page,
    ...(web && web.totals),
    results,
    facets: web ? web.facets : {
      type: countFacet(rowsFor("type"), "type", "type"),
      lang: countFacet(rowsFor("lang"), "lang", "lang"),
      entity: countEntityFacet(rowsFor("entity")),
      year: countFacet(rowsFor("year"), "year", "year"),
    },
  };
  if (shortKey) {
    const put = globalThis.caches.default.put(shortKey, new Response(JSON.stringify(body), { headers: { "content-type": "application/json", "cache-control": "public, max-age=300" } })).catch(() => 0);
    if (ctx?.waitUntil) ctx.waitUntil(put); else await put;
  }
  // A browser must also retry a text-only fallback once its short TTL ends.
  const fresh = !shortKey && (faceted || env.CONTENT_RELEASES === "1");
  return J(body, 200, { "cache-control": fresh ? "public, max-age=30" : "public, max-age=300" });
}
