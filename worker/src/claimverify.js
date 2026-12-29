// Entitaet beanspruchen per Firmen-E-Mail: erlaubte Domains aus der Entitaet, Einmal-Link (24 h), "Weitergeben" an Kolleg:innen.
import { mailReady, sendMail } from "./mailer.js";
import { cleanText, esc, randomToken, rateLimit, sha256hex } from "./util.js";
import { entityMap } from "./entities.js";
import { adoptUnclaimedForEntity } from "./orgpair.js";
import { recordInvite } from "./inviter.js";

const now = () => Math.floor(Date.now() / 1000);
const EID = /^[a-z0-9][a-z0-9-]{1,78}$/;
// streng: lokaler Teil nur dot-atom-Zeichen, Host nur LDH-Labels (keine ( ) , ; : " \\ [ ] - sonst liest ein grosszuegiger Parser beim Versand
// "me@attacker.example(.firma.de" als Adresse bei attacker.example, waehrend der Domain-Vergleich firma.de sieht)
const EMAIL = /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]{1,64}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.){1,8}[a-z]{2,63}$/i;
export const TOKEN_TTL = 86400;
export const OPEN_STATES = ["pending", "email_sent", "forwarded"];
export const BIZ_MAX = 10;   // Geschaeftsadressen je Konto

export const FREE_MAIL = new Set(["gmail.com", "googlemail.com", "outlook.com", "outlook.de", "hotmail.com", "hotmail.de", "hotmail.co.uk", "live.com", "live.de", "msn.com", "yahoo.com", "yahoo.de", "yahoo.co.uk", "ymail.com", "gmx.de", "gmx.net", "gmx.at", "gmx.ch", "gmx.com", "web.de", "t-online.de", "freenet.de", "icloud.com", "me.com", "mac.com", "proton.me", "protonmail.com", "pm.me", "aol.com", "mail.com", "mail.de", "posteo.de", "mailbox.org", "zoho.com", "yandex.com", "yandex.ru", "mail.ru", "bluewin.ch", "arcor.de", "1und1.de", "outlook.fr", "orange.fr", "free.fr", "libero.it", "qq.com", "163.com"]);
// Gemeinsame Hosts: keine Firmen-Domain (Profil-/Code-/Social-Seiten)
const SHARED_HOSTS = new Set(["github.com", "gitlab.com", "linkedin.com", "x.com", "twitter.com", "facebook.com", "instagram.com", "youtube.com", "youtu.be", "wikipedia.org", "wikidata.org", "medium.com", "xing.com", "github.io", "sourceforge.net", "npmjs.com", "pypi.org", "apple.com.invalid",
  // Hosting- und Baukasten-Domains: Postfaecher dort beweisen nichts ueber eine Firma (z. B. Testmandant <x>.onmicrosoft.com)
  "onmicrosoft.com", "sharepoint.com", "apple.com", "crunchbase.com", "gitlab.io", "bitbucket.org", "about.me", "behance.net", "dribbble.com", "tiktok.com", "threads.net", "bsky.app", "mastodon.social", "meetup.com", "eventbrite.com", "sessionize.com", "credly.com", "kununu.com", "glassdoor.com", "azurewebsites.net", "cloudapp.net", "azurestaticapps.net", "blogspot.com", "wordpress.com", "substack.com", "notion.site", "linktr.ee", "wixsite.com", "squarespace.com", "netlify.app", "vercel.app", "pages.dev", "webflow.io"]);
// Eine Domain, die bei mehr als SHARED_MAX Entitaeten erlaubt ist (z. B. microsoft.com fuer ~140 Produktseiten), beweist keine Zustaendigkeit
// fuer eine bestimmte Seite: die Firmen-E-Mail gilt dann nur als Nachweis, entscheiden muss die Redaktion
export const SHARED_MAX = 25;   // ein normaler Produktkatalog (iFAKT: Firma + 8 Polaris-Seiten = 9) bleibt automatisch, microsoft.com (~140) nicht
const MULTI = new Set(["co.uk", "org.uk", "ac.uk", "com.au", "net.au", "co.nz", "co.jp", "co.kr", "com.br", "com.mx", "com.tr", "co.za", "co.in", "com.cn", "com.sg", "com.hk", "com.ar", "co.il",
  "eu.org", "de.com", "eu.com", "us.com", "uk.com", "gb.com", "cn.com", "za.com", "com.de", "br.com", "ru.com", "sa.com", "jpn.com"]);
// zweite Ebene unter einer Laender-Endung, die selbst eine oeffentliche Endung ist (co.at, or.at, com.pl, org.au, ne.jp ...): drei Labels
const SLD = new Set(["co", "com", "org", "net", "ac", "gov", "edu", "ne", "or", "go", "gv", "nom", "ltd", "plc", "sch", "info", "biz", "priv", "firm", "gen", "web", "mil"]);

export function registrable(host) {
  const parts = String(host || "").toLowerCase().replace(/\.$/, "").split(".").filter(Boolean);
  if (parts.length < 2) return "";
  const tail2 = parts.slice(-2).join(".");
  const tld = parts[parts.length - 1], sld = parts[parts.length - 2];
  const multi = MULTI.has(tail2) || (tld.length === 2 && SLD.has(sld));
  if (!multi) return tail2;
  return parts.length >= 3 ? parts.slice(-3).join(".") : "";   // nur die Endung selbst (co.at): keine Firmen-Domain
}
function hostOf(url) {
  try { const u = new URL(String(url || "")); return u.protocol === "https:" || u.protocol === "http:" ? u.hostname.toLowerCase() : ""; } catch { return ""; }
}
const usable = (d) => !!d && !FREE_MAIL.has(d) && !SHARED_HOSTS.has(d);
function siteDomains(e) {   // die eigene Website; same_as (oft Profilseiten auf fremden Hosts) nur, wenn es keine Website gibt
  const out = new Set(), urls = e?.web ? [e.web] : (Array.isArray(e?.same_as) ? e.same_as : []);
  for (const u of urls) { const d = registrable(hostOf(u)); if (usable(d)) out.add(d); }
  return out;
}
// Erlaubte Domains: Firmen-Entitaet = eigene Website (+ offizielle same_as); Produkte/Plattformen = Website der Entwickler-Firma (rel developed_by)
export function allowedDomains(entity, map) {
  if (!entity) return [];
  if (entity.type === "org") return [...siteDomains(entity)];
  if (entity.type === "product" || entity.type === "platform") {
    const out = new Set();
    for (const r of Array.isArray(entity.rel) ? entity.rel : []) {
      if (!Array.isArray(r) || r[0] !== "developed_by") continue;
      const org = map?.get?.(r[1]);
      if (org && org.type === "org") for (const d of siteDomains(org)) out.add(d);
    }
    return [...out];
  }
  return [];
}
// Erlaubte Domains nur aus Daten, die Mitglieder nicht aendern koennen: /entities-src.json ist die Repo-Fassung ohne D1-Ueberlagerung
// (T30). /entities.json und entityMap() enthalten Community-Bearbeitungen - ein vertrauenswuerdiges Mitglied koennte sonst "web" oder
// "developed_by" auf die eigene Domain setzen und die Seite danach per E-Mail uebernehmen. Entitaeten ohne Repo-Fassung: keine Domain
// (die Redaktion entscheidet wie bisher).
export async function trustedEntityMap(env) {   // null = Repo-Fassung gerade nicht erreichbar (503, nichts wird verbraucht)
  const m = new Map();
  try {
    const r = await fetch(env.SITE + "/entities-src.json", { cf: { cacheTtl: 600 } });
    if (!r.ok) return null;
    for (const e of ((await r.json()).entities || [])) if (e && e.id) m.set(e.id, e);
  } catch { return null; }
  return m.size ? m : null;
}
export function domainUses(domain, map) {
  let n = 0;
  for (const e of map.values()) if (e && (e.type === "org" || e.type === "product" || e.type === "platform") && allowedDomains(e, map).includes(domain)) n++;
  return n;
}
// Anzeigename in Mails an fremde Firmenadressen: ohne Links und Hostnamen (sonst Phishing-Text "IT-Sicherheit: https://... bittet ...")
export function safeName(s) {
  const t = String(s || "").replace(/[<>]/g, "").replace(/\b[a-z][a-z0-9+.-]*:\/\/\S*/gi, "").replace(/\bwww\.\S*/gi, "").replace(/\b[\w-]+(?:\.[\w-]+)+\b/g, "").replace(/\s+/g, " ").trim();
  return t.length >= 2 ? t.slice(0, 60) : "";
}
export function cleanEmailAddr(s) { return typeof s === "string" && EMAIL.test(s.trim()) ? s.trim().toLowerCase() : ""; }
// "ok" | "bad_email" | "free_mail" | "domain_mismatch"
export function matchEmailDomain(email, domains) {
  const e = cleanEmailAddr(email); if (!e) return { error: "bad_email" };
  const host = e.slice(e.lastIndexOf("@") + 1), reg = registrable(host);
  if (FREE_MAIL.has(host) || FREE_MAIL.has(reg)) return { error: "free_mail" };
  const hit = (domains || []).find((d) => usable(d) && (host === d || host.endsWith("." + d)));
  return hit ? { ok: true, domain: hit, email: e } : { error: "domain_mismatch" };
}
export function maskEmail(email) {
  const at = email.lastIndexOf("@");
  return `${email[0] || ""}***${email.slice(at)}`;
}
// ---- Geschaeftsadresse (Profil, profile_business) und Adress-Nachweis bei der Uebernahme (entity_claim_evidence, Migration 0046) ----
// Nur Buchstaben, Ziffern und uebliche Satzzeichen (keine < > " ; Steuerzeichen); PLZ auch fuer UK/NL (SW1A 1AA, 1012 AB)
const ADDR = /^[\p{L}\p{M}\p{N} .,'’\/()&#+-]+$/u, ZIP = /^[A-Za-z0-9][A-Za-z0-9 -]{1,11}$/;
const ADDR_LEN = { street: [3, 120], zip: [2, 12], city: [2, 80], country: [2, 60] };
// { street, zip, city, country } oder { error: "bad_street" | "bad_zip" | "bad_city" | "bad_country" }
export function cleanAddress(b) {
  const out = {};
  for (const [k, [lo, hi]] of Object.entries(ADDR_LEN)) {
    const v = String(b?.[k] ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
    if (v.length < lo || v.length > hi || !(k === "zip" ? ZIP : ADDR).test(v)) return { error: "bad_" + k };
    out[k] = v;
  }
  return out;
}
// Strasse vergleichbar machen: Gross/Klein, Umlaute, Str./Strasse/Straße, Leerzeichen und Satzzeichen, Hausnummer bleibt ("Curie-Straße 2 a" = "curiestr2a")
export function normStreet(s) {
  return String(s || "").normalize("NFKC").toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
    .replace(/strasse\b/g, "str").replace(/\bstreet\b/g, "st").replace(/\broad\b/g, "rd").replace(/\bavenue\b/g, "ave").replace(/[^\p{L}\p{N}]/gu, "");
}
const normZip = (z) => String(z || "").toUpperCase().replace(/[\s-]/g, "");
// Firmenadresse aus der Repo-Fassung: Firma selbst, bei Produkten/Plattformen die Entwickler-Firma (wie allowedDomains)
export function companyAddress(entity, map) {
  const has = (e) => e && e.type === "org" && e.street && e.zip;
  if (has(entity)) return { street: String(entity.street), zip: String(entity.zip), city: String(entity.city || "") };
  if (entity && (entity.type === "product" || entity.type === "platform")) for (const r of Array.isArray(entity.rel) ? entity.rel : []) if (Array.isArray(r) && r[0] === "developed_by" && has(map?.get?.(r[1]))) return companyAddress(map.get(r[1]), map);
  return null;
}
// yes | no | unknown (keine Firmenadresse hinterlegt) - nur Hinweis fuer die Redaktion, nie automatische Bestaetigung (die Adresse steht im Impressum)
export function addressMatch(addr, co) {
  if (!co || !normZip(co.zip) || !normStreet(co.street)) return "unknown";
  return normZip(addr?.zip) === normZip(co.zip) && normStreet(addr?.street) === normStreet(co.street) ? "yes" : "no";
}
// Firma, Produkt oder Plattform: Repo-Fassung, sonst die Community-Fassung (von Mitgliedern angelegte Firmen); der Typ entscheidet nichts, er blendet nur den Weg ein
async function isCompany(env, tmap, eid) {
  const e = tmap?.get(eid) || (await entityMap(env).catch(() => new Map())).get(eid);
  return !!e && ["org", "product", "platform"].includes(e.type);
}
// optionaler Beleg-Link (Impressum, LinkedIn): nur https, ohne Zugangsdaten; null = ungueltig
function cleanLink(s) {
  s = String(s || "").trim(); if (!s) return ""; if (s.length > 300) return null;
  try { const u = new URL(s); if (u.protocol !== "https:" || u.username || u.password || !u.hostname.includes(".") || /^[\d.]+$/.test(u.hostname) || /\.(local|internal|localhost)$/i.test(u.hostname)) return null; u.hash = ""; return u.href; } catch { return null; }
}

const tokHash = (t) => sha256hex(String(t || ""));
const mailHash = (env, e) => sha256hex(`${env.SESSION_SECRET || ""}:claimmail:${e}`);

function mailTexts(kind, lang, p) {
  const de = lang === "de", ent = p.entity, who = p.who, link = p.link;
  if (kind === "verify") return de
    ? { subject: `Bestätige deine Firmen-E-Mail für „${ent}“ auf M365.FM`, text: `Hallo,\n\n${who} hat auf M365.FM beantragt, die Seite „${ent}“ zu übernehmen und diese Adresse (${p.domain}) als Firmen-Mailadresse angegeben.\n\nBestätigen (24 Stunden gültig, einmal nutzbar; du musst als dieselbe Person angemeldet sein):\n${link}\n\nWenn du das nicht warst, ignoriere diese Mail einfach.` }
    : { subject: `Confirm your company email for "${ent}" on M365.FM`, text: `Hello,\n\n${who} asked on M365.FM to take over the page "${ent}" and entered this address (${p.domain}) as a company email.\n\nConfirm (valid for 24 hours, single use; you must be signed in as the same person):\n${link}\n\nIf this wasn't you, just ignore this email.` };
  return de
    ? { subject: `${who} bittet dich, „${ent}“ auf M365.FM zu übernehmen`, text: `Hallo,\n\n${who} möchte die Seite „${ent}“ auf M365.FM übernehmen, hat aber keine Adresse bei ${p.domain} und hat deshalb dich als Kollegin/Kollegen angegeben.\n\nWenn du die Seite für die Firma betreuen möchtest, melde dich an (oder registriere dich) und bestätige hier (24 Stunden gültig, einmal nutzbar). Du wirst dann Inhaber:in, nicht ${who}:\n${link}\n\nWenn du das nicht möchtest, ignoriere diese Mail einfach.` }
    : { subject: `${who} asks you to take over "${ent}" on M365.FM`, text: `Hello,\n\n${who} wants to take over the page "${ent}" on M365.FM but has no ${p.domain} address and named you as a colleague.\n\nIf you want to look after the page for the company, sign in (or register) and confirm here (valid for 24 hours, single use). You become the owner, not ${who}:\n${link}\n\nIf you don't want this, just ignore this email.` };
}
// nur der erzeugte Bestaetigungs-Link wird klickbar, sonst nichts aus dem Text
const toHtml = (t, link) => { const L = esc(link); return `<div style="font-family:system-ui,Segoe UI,Arial,sans-serif;max-width:560px;color:#1b2430;line-height:1.55">${esc(t).split(L).join(`<a href="${L}">${L}</a>`).replace(/\n/g, "<br>")}</div>`; };

async function issue(env, { kind, eid, user, email, domain, lang, entName }) {
  const db = env.DB, token = randomToken(32), t = now();
  await db.prepare("UPDATE entity_claim_mail SET used=1 WHERE eid=? AND claim_user=? AND kind=? AND used=0").bind(eid, user.id, kind).run();
  await db.prepare("INSERT INTO entity_claim_mail(token_hash,eid,kind,claim_user,email_hash,email_mask,domain,expires,used,created) VALUES(?,?,?,?,?,?,?,?,0,?)")
    .bind(await tokHash(token), eid, kind, user.id, await mailHash(env, email), maskEmail(email), domain, t + TOKEN_TTL, t).run();
  const ent = entName || eid;   // Name aus der Repo-Fassung: die Community-Fassung koennte Phishing-Text ("neu anmelden unter www....") enthalten
  const wr = await db.prepare("SELECT COALESCE(p.real_name,u.name) n,pr.handle FROM users u LEFT JOIN user_prefs p ON p.user_id=u.id LEFT JOIN profiles pr ON pr.user_id=u.id WHERE u.id=?").bind(user.id).first();
  const who = safeName(cleanText(wr?.n || user.name || "", 80)) || safeName(wr?.handle || "") || (lang === "de" ? "Ein Mitglied" : "A member");
  const link = `${env.SITE}${lang === "de" ? "/de" : ""}/community/?claimverify=${encodeURIComponent(token)}#c-expert`;
  const m = mailTexts(kind, lang, { entity: ent, who, domain, link });
  const sent = await sendMail(env, { to: email, subject: m.subject, text: m.text, html: toHtml(m.text, link), lang, headers: {} });
  if (!sent.ok) await db.prepare("DELETE FROM entity_claim_mail WHERE token_hash=?").bind(await tokHash(token)).run();
  return { ok: sent.ok, token };
}

// Nach Bestaetigung: Firmenkonto <-> Entitaet (0026) fuer Inhaber/Admin der Firma sofort bestaetigen
async function confirmOrgLinks(db, uid, eid) {
  await db.prepare("UPDATE org_entity SET confirmed=1 WHERE eid=? AND org_id IN (SELECT org_id FROM org_members WHERE user_id=? AND status='active' AND role IN ('owner','admin'))").bind(eid, uid).run();
  await adoptUnclaimedForEntity(db, uid, eid);   // unbeanspruchte Paar-Firma der Entitaet (0034) -> Inhaber
}

export async function handleClaimVerify(env, request, url, path, user, J) {
  const db = env.DB, method = request.method;
  if (!user) return J({ error: "login" }, 401);
  const body = async () => request.json().catch(() => ({}));
  if (path === "/api/entity/claim/domains" && method === "GET") {
    const eid = (url.searchParams.get("eid") || "").toLowerCase(); if (!EID.test(eid)) return J({ error: "bad_id" }, 400);
    const map = await trustedEntityMap(env); if (!map) return J({ error: "unavailable" }, 503);
    const domains = allowedDomains(map.get(eid), map);
    const c = await db.prepare("SELECT status,fwd_mask,via,verified_domain FROM entity_claims WHERE eid=? AND user_id=?").bind(eid, user.id).first();
    const review = c?.status === "pending" && c?.via === "domain_email";   // Firmen-E-Mail schon bestaetigt, die Redaktion entscheidet
    // Adress-Nachweis: eigener offener Nachweis und gespeicherte Geschaeftsadresse (Profil) zum Vorbefuellen - beides nur fuer das eigene Konto
    const evidence = await db.prepare("SELECT street,zip,city,country,note,link,created FROM entity_claim_evidence WHERE eid=? AND user_id=?").bind(eid, user.id).first();
    const biz = await db.prepare("SELECT street,zip,city,country FROM profile_business WHERE user_id=? AND eid=?").bind(user.id, eid).first();
    const company = await isCompany(env, map, eid);   // Adress-Nachweis nur fuer Firmen, Produkte und Plattformen (nicht fuer Personen-Seiten)
    return J({ domains, mail: mailReady(env), status: c?.status || "", fwd_mask: c?.fwd_mask || "", review, review_domain: review ? c.verified_domain : "", company, evidence: evidence || null, biz: biz || null });
  }
  if ((path === "/api/entity/claim/domain" || path === "/api/entity/claim/forward") && method === "POST") {
    const kind = path.endsWith("/forward") ? "forward" : "verify", b = await body(), eid = String(b.eid || "").toLowerCase();
    const lang = b.lang === "de" ? "de" : "en";
    if (!EID.test(eid)) return J({ error: "bad_id" }, 400);
    const claim = await db.prepare("SELECT status FROM entity_claims WHERE eid=? AND user_id=?").bind(eid, user.id).first();
    if (!claim || !OPEN_STATES.includes(claim.status)) return J({ error: "no_claim" }, 404);
    const map = await trustedEntityMap(env); if (!map) return J({ error: "unavailable" }, 503);
    const domains = allowedDomains(map.get(eid), map);
    if (!domains.length) return J({ error: "no_domain" }, 409);
    const m = matchEmailDomain(b.email, domains); if (!m.ok) return J({ error: m.error }, 400);
    if (!mailReady(env)) return J({ error: "mail_off" }, 503);
    if (!(await rateLimit(db, `claimmail:u:${user.id}`, 5, 86400)) || !(await rateLimit(db, `claimmail:e:${await mailHash(env, m.email)}`, 3, 86400))) return J({ error: "rate_limit" }, 429);
    const r = await issue(env, { kind, eid, user, email: m.email, domain: m.domain, lang, entName: map.get(eid)?.name || "" });
    if (!r.ok) return J({ error: "mail_failed" }, 502);
    if (kind === "verify") await db.prepare("UPDATE entity_claims SET status='email_sent',fwd_mask='' WHERE eid=? AND user_id=? AND status IN ('pending','email_sent','forwarded')").bind(eid, user.id).run();
    else await db.prepare("UPDATE entity_claims SET status='forwarded',fwd_mask=? WHERE eid=? AND user_id=? AND status IN ('pending','email_sent','forwarded')").bind(maskEmail(m.email), eid, user.id).run();
    return J({ ok: true, status: kind === "verify" ? "email_sent" : "forwarded", mask: maskEmail(m.email), domain: m.domain });
  }
  // Adress-Nachweis statt Firmen-E-Mail: Geschaeftsadresse (+ Notiz, Beleg-Link) zur offenen Beanspruchung; die Redaktion entscheidet (claim.decide),
  // der Abgleich mit der Firmenadresse ist nur ein Hinweis. Eine Weitergabe an Kolleg:innen verfaellt (die Anfrage geht an die Redaktion).
  if (path === "/api/entity/claim/evidence" && method === "POST") {
    const b = await body(), eid = String(b.eid || "").toLowerCase();
    if (!EID.test(eid)) return J({ error: "bad_id" }, 400);
    const claim = await db.prepare("SELECT status FROM entity_claims WHERE eid=? AND user_id=?").bind(eid, user.id).first();
    if (!claim || !OPEN_STATES.includes(claim.status)) return J({ error: "no_claim" }, 404);
    const tmap = await trustedEntityMap(env);
    if (!(await isCompany(env, tmap, eid))) return J({ error: "not_company" }, 409);
    const a = cleanAddress(b); if (a.error) return J({ error: a.error }, 400);
    if (String(b.note ?? "").length > 500) return J({ error: "bad_note" }, 400);
    const note = cleanText(b.note, 500).replace(/[<>]/g, ""), link = cleanLink(b.link); if (link === null) return J({ error: "bad_link" }, 400);
    if (!(await rateLimit(db, `claimev:u:${user.id}`, 10, 86400))) return J({ error: "rate_limit" }, 429);
    const match = addressMatch(a, tmap ? companyAddress(tmap.get(eid), tmap) : null);   // Repo-Fassung nicht erreichbar: unknown
    await db.batch([
      db.prepare("INSERT INTO entity_claim_evidence(eid,user_id,street,zip,city,country,note,link,addr_match,created) VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(eid) DO UPDATE SET user_id=excluded.user_id,street=excluded.street,zip=excluded.zip,city=excluded.city,country=excluded.country,note=excluded.note,link=excluded.link,addr_match=excluded.addr_match,created=excluded.created")
        .bind(eid, user.id, a.street, a.zip, a.city, a.country, note, link, match, now()),
      db.prepare("UPDATE entity_claims SET status='pending',fwd_mask='' WHERE eid=? AND user_id=? AND status IN ('pending','email_sent','forwarded')").bind(eid, user.id),
      db.prepare("UPDATE entity_claim_mail SET used=1 WHERE eid=? AND claim_user=? AND kind='forward' AND used=0").bind(eid, user.id),
    ]);
    const ent = b.save === true ? (await entityMap(env)).get(eid) : null;   // auf Wunsch auch als Geschaeftsadresse im Profil merken (nur Firmen)
    if (ent?.type === "org" && (await db.prepare("SELECT COUNT(*) n FROM profile_business WHERE user_id=? AND eid<>?").bind(user.id, eid).first()).n < BIZ_MAX)
      await db.prepare("INSERT INTO profile_business(user_id,eid,company,street,zip,city,country,updated) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(user_id,eid) DO UPDATE SET company=excluded.company,street=excluded.street,zip=excluded.zip,city=excluded.city,country=excluded.country,updated=excluded.updated")
        .bind(user.id, eid, cleanText(ent.name, 120), a.street, a.zip, a.city, a.country, now()).run();
    return J({ ok: true, status: "pending" });   // der Abgleich bleibt bei der Redaktion
  }
  if (path === "/api/entity/claim/confirm" && method === "POST") {
    const b = await body(), th = await tokHash(b.t), row = b.t ? await db.prepare("SELECT * FROM entity_claim_mail WHERE token_hash=?").bind(th).first() : null;
    if (!row) return J({ error: "invalid" }, 404);
    if (row.used) return J({ error: "used" }, 410);
    if (row.expires <= now()) return J({ error: "expired" }, 410);
    if (row.kind === "verify" && row.claim_user !== user.id) return J({ error: "wrong_user" }, 403);
    const claim = await db.prepare("SELECT user_id,status FROM entity_claims WHERE eid=?").bind(row.eid).first();
    const okState = claim && claim.user_id === row.claim_user && (row.kind === "verify" ? ["pending", "email_sent", "forwarded"] : ["forwarded"]).includes(claim.status);
    if (!okState) return J({ error: "invalid" }, 404);
    const pr = await db.prepare("SELECT 1 x FROM profiles WHERE user_id=? AND public=1 AND handle IS NOT NULL").bind(user.id).first();
    if (!pr) return J({ error: "need_profile" }, 409);
    const tmap = await trustedEntityMap(env); if (!tmap) return J({ error: "unavailable" }, 503);   // Domain beim Bestaetigen neu pruefen: gilt sie (noch)?
    if (!allowedDomains(tmap.get(row.eid), tmap).includes(row.domain)) return J({ error: "domain_changed" }, 409);
    // Redaktion entscheidet: geteilte Domain, oder die Redaktion hat eine Uebernahme dieser Entitaet schon einmal widerrufen (verified_via 'revoked' bleibt stehen)
    const review = domainUses(row.domain, tmap) > SHARED_MAX || (await db.prepare("SELECT 1 x FROM entity_claims WHERE eid=? AND verified_via='revoked'").bind(row.eid).first()) != null;
    const used = await db.prepare("UPDATE entity_claim_mail SET used=1 WHERE token_hash=? AND used=0 AND expires>?").bind(th, now()).run();
    if (Number(used.meta?.changes || 0) !== 1) return J({ error: "used" }, 410);
    // D1 counts the edition_pending trigger in meta.changes. The returned
    // eid identifies the single claim whose guarded update succeeded.
    const up = review   // geteilte Domain: Firmen-E-Mail ist Nachweis, die Redaktion entscheidet (Anfrage bleibt offen)
      ? await db.prepare("UPDATE entity_claims SET user_id=?,status='pending',via='domain_email',verified_via=CASE WHEN verified_via='revoked' THEN 'revoked' ELSE '' END,verified_domain=?,fwd_mask='' WHERE eid=? AND user_id=? AND status IN ('pending','email_sent','forwarded') RETURNING eid").bind(user.id, row.domain, row.eid, row.claim_user).first()
      : await db.prepare("UPDATE entity_claims SET user_id=?,status='verified',via='domain_email',verified_via='domain_email',verified_domain=?,fwd_mask='' WHERE eid=? AND user_id=? AND status IN ('pending','email_sent','forwarded') RETURNING eid").bind(user.id, row.domain, row.eid, row.claim_user).first();
    if (!up) return J({ error: "invalid" }, 404);
    await db.prepare("UPDATE entity_claim_mail SET used=1 WHERE eid=?").bind(row.eid).run();
    if (row.kind === "forward") await recordInvite(env, { inviter: row.claim_user, invitee: user.id, source: "forward", ref: row.eid, since: row.created });   // #309: weitergeleitete Einladung an Kolleg:in
    if (review) return J({ ok: true, review: true, eid: row.eid, domain: row.domain, forwarded: row.kind === "forward" });
    await db.prepare("DELETE FROM entity_claim_evidence WHERE eid=?").bind(row.eid).run();   // per Firmen-E-Mail bestaetigt: ein Adress-Nachweis wird nicht mehr gebraucht
    await confirmOrgLinks(db, user.id, row.eid);
    return J({ ok: true, eid: row.eid, domain: row.domain, forwarded: row.kind === "forward" });
  }
  return J({ error: "not_found" }, 404);
}

export async function purgeClaimMail(db) {
  const r = await db.prepare("DELETE FROM entity_claim_mail WHERE expires<?").bind(now() - 7 * 86400).run();
  return { removed: Number(r.meta?.changes || 0) };
}
