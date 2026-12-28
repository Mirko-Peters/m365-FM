// A company is an existing org. Access always comes from active membership,
// never from a link, a typed company name, or a verification e-mail alone.
import fields from "../../data/provider_fields.json" with { type: "json" };
import { publicChoices } from "./provider_fields.js";
import { allowedDomains, domainUses, matchEmailDomain, maskEmail, registrable, SHARED_MAX,
         TOKEN_TTL, trustedEntityMap } from "./claimverify.js";
import { mailReady, sendMail } from "./mailer.js";
import { esc, randomToken, rateLimit, sha256hex } from "./util.js";
import { invalidateProfileExport } from "./privacy.js";

const now = () => Math.floor(Date.now() / 1000);
const editRoles = ["owner", "admin", "editor"];
const managers = ["owner", "admin"];
const handlePattern = /^[a-z0-9][a-z0-9-]{2,29}$/;
// Paired profiles with no static entity of type "org" (some are also
// events/media). Checked against each official site on 2026-12-28. Adding
// a binding needs review of all three values in the repository. No values
// from the editable profile, member directory or overlay can add a domain.
const verifiedSites = new Map([
  ["nemoura/nemoura", "nemoura.com"], // https://nemoura.com/mentions-legales
  ["bonusai/bonusai", "bonusai.de"],
  ["reliqio-com/reliqio-2", "reliqio.com"],
  ["m365show/m365show", "m365.show"],
  ["m365fm/m365fm", "m365.fm"],
  ["m365con/m365con", "m365con.net"],
]);
const keys = Object.keys(fields);
const basics = ["name", "tagline", "about", "website", "country", "size"];
const pick = (obj, names) => Object.fromEntries(names.map(k => [k, obj[k]]));
const core = row => pick(row, basics);
const read = raw => {
  try { const obj = JSON.parse(raw); return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : null; }
  catch { return null; }
};
function domain(url) {
  try { return registrable(new URL(url).hostname.toLowerCase()); }
  catch { return ""; }
}

export function cleanProvider(raw, publish, { cleanUrl, txt, long, sizes }) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { error: "bad_values" };
  const entry = {};
  for (const [k, limit] of Object.entries({ name: 80, tagline: 120, about: 1500, country: 60, regions: 180 })) {
    const s = raw[k] ?? "";
    if (typeof s !== "string" || s.length > limit) return { error: "bad_text", field: k };
    entry[k] = (k === "about" ? long : txt)(s, limit);
  }
  entry.size = raw.size ?? "";
  if (typeof entry.size !== "string" || (entry.size && !sizes.includes(entry.size))) return { error: "bad_size", field: "size" };
  for (const k of ["website", "contact"]) {
    if (typeof (raw[k] ?? "") !== "string") return { error: "bad_url", field: k };
    entry[k] = cleanUrl(raw[k] || "", null);
    if (entry[k] === null) return { error: "bad_url", field: k };
  }
  if (entry.contact) {
    const siteHost = entry.website && new URL(entry.website).hostname.replace(/^www\./, "");
    const contact = new URL(entry.contact);
    if (!siteHost || (contact.hostname !== siteHost && !contact.hostname.endsWith("." + siteHost)) || contact.search)
      return { error: "bad_contact", field: "contact" };
  }
  for (const key of keys) {
    const values = raw[key] ?? [], options = Object.keys(fields[key].options);
    if (!Array.isArray(values) || values.length > options.length || values.some(v => !options.includes(v)))
      return { error: "bad_choice", field: key };
    entry[key] = options.filter(v => values.includes(v));
  }
  if (publish) {
    for (const k of ["name", "website", "tagline", ...keys]) {
      if (!entry[k].length || (k === "name" && entry.name.length < 2)) return { error: "required", field: k };
    }
  }
  return { entry };
}

async function current(db, uid, handle) {
  return db.prepare(`SELECT o.id,o.handle,o.name,o.tagline,o.about,o.website,o.country,o.size,o.public,m.role,
    COALESCE(e.eid,'') eid, COALESCE(e.confirmed,0) linked,
    COALESCE(p.revision,0) revision,p.draft,p.draft_base,p.answers,p.published_at,p.published_eid
    FROM orgs o JOIN org_members m ON m.org_id=o.id AND m.user_id=? AND m.status='active'
    JOIN users u ON u.id=m.user_id AND u.banned=0
    LEFT JOIN org_entity e ON e.org_id=o.id LEFT JOIN org_provider p ON p.org_id=o.id
    WHERE o.handle=? AND o.unclaimed=0`).bind(uid,handle).first();
}
function version(row) {
  return sha256hex(JSON.stringify([row.id, row.handle, core(row), row.public, row.eid, row.linked]));
}

async function verified(db, oid, eid, website) {
  const d = domain(website);
  if (!d || !eid) return false;
  const hit = await db.prepare(`SELECT 1 ok FROM org_members m
    JOIN users u ON u.id=m.user_id AND u.banned=0
    WHERE m.org_id=? AND m.status='active' AND m.role IN ('owner','admin')
      AND NOT EXISTS(SELECT 1 FROM entity_claims WHERE eid=? AND verified_via='revoked')
      AND (EXISTS(SELECT 1 FROM org_provider_check v WHERE v.org_id=m.org_id AND v.user_id=m.user_id
             AND v.eid=? AND v.domain=? AND v.confirmed_at>0)
           OR EXISTS(SELECT 1 FROM entity_claims c WHERE c.eid=? AND c.user_id=m.user_id AND c.status='verified'
             AND c.verified_via='domain_email' AND c.verified_domain=?)) LIMIT 1`).bind(oid,eid,eid,d,eid,d).first();
  return !!hit;
}

// Whitelist separately for public reads. The export path never loads draft
// columns, confirmation tokens, recipient addresses or membership records.
export async function publishedProvider(db, org, link) {
  if (!org.public || org.unclaimed || !link?.confirmed || !link.eid) return null;
  const p = await db.prepare("SELECT answers,published_at FROM org_provider WHERE org_id=? AND published_eid=? AND answers IS NOT NULL")
    .bind(org.id,link.eid).first();
  const data = read(p?.answers);
  const proof = await verified(db,org.id,link.eid,org.website);
  if (!data) return proof ? { domain_verified: true } : null;
  const out = { updated: p.published_at, ...publicChoices(data) };
  // The existing profile editor can change the company website independently.
  try {
    const base = new URL(org.website).hostname.replace(/^www\./, ""), url = new URL(data.contact);
    if (url.protocol === "https:" && !url.search && !url.username && !url.password &&
        (url.hostname === base || url.hostname.endsWith("." + base))) out.contact = url.href;
  } catch { /* optional link */ }
  out.domain_verified = proof;
  return out;
}

async function workspace(env, row) {
  const etag = await version(row);
  const proof = !!row.linked && await verified(env.DB,row.id,row.eid,row.website);
  const candidate = !proof && managers.includes(row.role) && row.linked && row.eid && row.website
    ? await checkDomain(env, row) : null;
  return { handle: row.handle, role: row.role, linked: !!row.linked, eid: row.eid,
    public: !!row.public, profile: core(row), revision: row.revision, etag,
    published: row.linked && row.eid === row.published_eid ? read(row.answers) : null,
    published_at: row.published_at || 0, draft: read(row.draft),
    stale: !!row.draft && row.draft_base !== etag,
    domain_verified: proof, verify_domain: candidate?.domain || "",
    mail: mailReady(env), verification_unavailable: candidate?.error === "unavailable" };
}

// Protect the second write inside the D1 transaction with a fresh mutation
// marker. An edit that lost a revision race cannot overwrite the winning org.
async function update(db, uid, row, action, entry, etag) {
  const marker = randomToken(), time = now();
  const publish = action === "publish", hide = action === "hide";
  const draft = action === "draft" ? JSON.stringify(entry) : hide ? row.draft : null;
  const draftBase = hide && row.draft_base === etag ? await version({ ...row, public: 0 }) : (hide ? row.draft_base : etag);
  const answers = publish ? JSON.stringify(pick(entry,[...keys,"regions","contact"])) : row.answers;
  const guard = `SELECT 1 FROM orgs o JOIN org_members m ON m.org_id=o.id
    JOIN users u ON u.id=m.user_id AND u.banned=0 LEFT JOIN org_entity e ON e.org_id=o.id
    WHERE o.id=? AND o.unclaimed=0 AND m.user_id=? AND m.status='active' AND m.role=?
    AND COALESCE(e.eid,'')=? AND COALESCE(e.confirmed,0)=? AND o.public=?
    AND o.name=? AND o.tagline=? AND o.about=? AND o.website=? AND o.country=? AND o.size=?`;
  const ops = [db.prepare(`INSERT INTO org_provider(org_id,revision,mutation,draft,draft_base,answers,published_eid,published_at,updated)
      SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS(`+guard+`)
      AND COALESCE((SELECT revision FROM org_provider WHERE org_id=?),0)=?
      ON CONFLICT(org_id) DO UPDATE SET revision=excluded.revision,mutation=excluded.mutation,draft=excluded.draft,
      draft_base=excluded.draft_base,answers=excluded.answers,published_eid=excluded.published_eid,
      published_at=excluded.published_at,updated=excluded.updated`).bind(row.id,row.revision+1,marker,draft,
        draft ? draftBase : "",answers,publish ? row.eid : (row.published_eid || ""),
        publish ? time : row.published_at || 0,time,row.id,uid,row.role,row.eid,row.linked,row.public,
        ...basics.map(k => row[k]),row.id,row.revision)];
  if (publish || hide) {
    ops.push(db.prepare(`UPDATE orgs SET name=?,tagline=?,about=?,website=?,country=?,size=?,public=?
        WHERE id=? AND EXISTS(SELECT 1 FROM org_provider WHERE org_id=? AND mutation=?)`)
      .bind(...basics.map(k => (publish ? entry : row)[k]),publish ? 1 : 0,row.id,row.id,marker));
  }
  const result = await db.batch(ops);
  if (!result[0].meta?.changes) return false;
  if (publish || hide) await invalidateProfileExport(db);
  return true;
}

// The official site must match the SAVED profile. A draft can never change
// the recipient policy. Re-evaluate the independent source at redemption.
async function checkDomain(env, row) {
  const d = domain(row.website);
  if (!d || !row.linked || !row.eid) return { error: "not_linked" };
  const map = await trustedEntityMap(env);
  if (!map) return { error: "unavailable" };
  const entry = map.get(row.eid), pinned = verifiedSites.get(row.handle + "/" + row.eid);
  const known = pinned ? d === pinned : entry?.type === "org" && allowedDomains(entry, map).includes(d);
  if (!known || domainUses(d, map) > SHARED_MAX ||
      await env.DB.prepare("SELECT 1 FROM entity_claims WHERE eid=? AND verified_via='revoked'").bind(row.eid).first())
    return { error: "review" };
  return { domain: d };
}

// Check the right account, website and identity again in the write itself.
// A manager may have left or a listing may have been reassigned while
// reading the source data. This never grants a membership or a claim.
const stillManager = `EXISTS(SELECT 1 FROM org_members m JOIN orgs o ON m.org_id=o.id
    JOIN org_entity e ON e.org_id=o.id JOIN users u ON u.id=m.user_id
    WHERE o.id=? AND o.website=? AND o.unclaimed=0 AND m.user_id=? AND m.status='active'
      AND m.role IN ('owner','admin') AND u.banned=0 AND e.eid=? AND e.confirmed=1
      AND NOT EXISTS(SELECT 1 FROM entity_claims c WHERE c.eid=e.eid AND c.verified_via='revoked'))`;

async function challenge(env, row, uid, body, confirm, reply) {
  const db = env.DB, params = [row.id, row.website, uid, row.eid];
  const checked = await checkDomain(env, row);
  if (checked.error) return reply(checked, checked.error === "unavailable" ? 503 : 409);
  const d = checked.domain;
  if (confirm) {
    if (typeof body.token !== "string" || !/^[a-zA-Z0-9_-]{43}$/.test(body.token))
      return reply({ error: "invalid_token" }, 400);
    const hash = await sha256hex(body.token);
    const r = await db.prepare(`UPDATE org_provider_check SET confirmed_at=?,token_hash='',expires=0
        WHERE org_id=? AND user_id=? AND eid=? AND domain=? AND token_hash=?
          AND confirmed_at=0 AND expires>? AND `+stillManager).bind(now(),row.id,uid,row.eid,d,hash,now(),...params).run();
    if (!r.meta?.changes) return reply({ error: "invalid_token" }, 400);
    // Notify the existing profile export and selective release paths.
    await db.prepare("UPDATE orgs SET public=public WHERE id=? AND public=1").bind(row.id).run();
    await invalidateProfileExport(db);
    return reply({ ok: true, domain: d });
  }
  if (await verified(db,row.id,row.eid,row.website)) return reply({ error: "already_verified" }, 409);
  const address = matchEmailDomain(body.email, [d]);
  if (!address.ok) return reply({ error: address.error }, 400);
  if (!mailReady(env)) return reply({ error: "mail_off" }, 503);
  const recipient = await sha256hex((env.SESSION_SECRET || "") + ":claimmail:" + address.email);
  if (!await rateLimit(db, "claimmail:u:" + uid, 5, 86400) || !await rateLimit(db, "claimmail:e:" + recipient, 3, 86400))
    return reply({ error: "rate_limit" }, 429);
  const token = randomToken(32), hash = await sha256hex(token);
  const r = await db.prepare(`INSERT INTO org_provider_check(org_id,user_id,eid,domain,token_hash,expires)
      SELECT ?,?,?,?,?,? WHERE ` + stillManager + `
      ON CONFLICT(org_id,user_id) DO UPDATE SET eid=excluded.eid,domain=excluded.domain,
      token_hash=excluded.token_hash,expires=excluded.expires WHERE org_provider_check.confirmed_at=0`)
    .bind(row.id,uid,row.eid,d,hash,now()+TOKEN_TTL,...params).run();
  if (!r.meta?.changes) return reply({ error: "conflict" }, 409);
  const de = body.lang === "de";
  const link = env.SITE + (de ? "/de/anbieter/" : "/providers/") + "?company=" + encodeURIComponent(row.handle) + "#verify=" + token;
  const intro = de ? "Sie möchten die Firmendomain " + d + " auf M365.FM bestätigen."
    : "You requested verification of the business domain " + d + " on M365.FM.";
  const help = de ? "Öffnen Sie den Link innerhalb von 24 Stunden mit demselben Konto und bestätigen Sie die Adresse. Falls Sie die Prüfung nicht angefordert haben, ignorieren Sie diese E-Mail und geben Sie den Link nicht weiter."
    : "Open the link within 24 hours with the same account and confirm your address. If you did not request this, ignore this email and do not share the link.";
  const action = de ? "Firmenadresse bestätigen" : "Verify company email";
  const sent = await sendMail(env, { to: address.email, lang: de ? "de" : "en", banner: false,
    subject: "M365.FM · " + action, text: intro + "\n\n" + help + "\n\n" + link,
    html: "<p>" + esc(intro) + "</p><p>" + esc(help) + '</p><p><a href="' + esc(link) + '">' + action + "</a></p>" });
  if (!sent.ok) {
    await db.prepare("DELETE FROM org_provider_check WHERE org_id=? AND user_id=? AND token_hash=?").bind(row.id,uid,hash).run();
    return reply({ error: "mail_failed" }, 502);
  }
  return reply({ ok: true, mask: maskEmail(address.email) });
}

export async function handleProvider(env, request, url, path, user, J, cleaners) {
  const reply = (data, s = 200) => J(data,s,{ "cache-control": "private, no-store" });
  if (!user || user.banned) return reply({ error: "login" }, 401);
  const profile = path === "/api/org/provider/profile", get = request.method === "GET";
  const verify = path === "/api/org/provider/verify", confirm = path === "/api/org/provider/confirm";
  if (!profile && !verify && !confirm) return reply({ error: "not_found" }, 404);
  if (request.method !== "POST" && !(get && profile)) return reply({ error: "method" }, 405);
  const b = get ? {} : await request.json().catch(() => null);
  const handle = get ? url.searchParams.get("handle") : b?.handle;
  if (typeof handle !== "string" || !handlePattern.test(handle)) return reply({ error: "bad_handle" }, 400);
  const db = env.DB, uid = user.id;
  const row = await current(db, uid, handle);
  if (!row || !editRoles.includes(row.role)) return reply({ error: "forbidden" }, 403);
  if (get) return reply(await workspace(env, row));
  if (!await rateLimit(db,"provider:" + uid,60,3600)) return reply({ error: "rate_limit" }, 429);
  const manager = managers.includes(row.role);
  if (verify || confirm) {
    if (!manager) return reply({ error: "forbidden" }, 403);
    return challenge(env,row,uid,b,confirm,reply);
  }
  const action = b.action;
  if (!["draft", "discard", "preview", "publish", "hide"].includes(action)) return reply({ error: "bad_action" }, 400);
  if (action === "publish" || action === "hide") {
    if (!manager) return reply({ error: "forbidden" }, 403);
    if (b.confirm_public !== true) return reply({ error: "confirm_required" }, 400);
    if (action === "publish" && (!row.eid || !row.linked)) return reply({ error: "not_linked" }, 409);
  }
  const etag = await version(row);
  if (b.etag !== etag || b.revision !== row.revision) return reply({ error: "conflict" }, 409);
  let entry = null;
  if (action === "publish" || action === "draft" || action === "preview") {
    if (row.draft && row.draft_base !== etag) return reply({ error: "stale_draft" }, 409);
    if (!b.values || typeof b.values !== "object" || Array.isArray(b.values)) return reply({ error: "bad_values" }, 400);
    const values = { ...core(row), ...read(row.answers), ...read(row.draft), ...b.values };
    const cleaned = cleanProvider(values, action !== "draft", cleaners);
    if (cleaned.error) return reply(cleaned, 422);
    entry = cleaned.entry;
    if (action === "preview") return reply({ values: entry });
  }
  if (!await update(db,uid,row,action,entry,etag)) return reply({ error: "conflict" }, 409);
  const latest = await current(db, uid, handle);
  if (!latest || !editRoles.includes(latest.role)) return reply({ error: "forbidden" }, 403);
  return reply(await workspace(env,latest));
}
