// Einrichtung/Deploy des Community-Workers (laeuft im GitHub-Workflow). Erzeugt fehlende Schluessel selbst, schreibt nie Secrets ins Log.
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";
import { d1BackupExportArgs, d1BackupTables, d1PendingMigrations } from "./src/d1_backup.js";

const run = (args, input) => { const r = spawnSync("npx", ["wrangler", ...args], { input, encoding: "utf8" }); return r; };
const maskAccount = (value, ...extraAccounts) => {
  let message = String(value);
  const accounts = new Set([
    process.env.CLOUDFLARE_ACCOUNT_ID || "",
    ...extraAccounts,
    ...[...message.matchAll(/\b[a-f0-9]{32}\b/gi)].map(([account]) => account),
  ].filter(Boolean));
  for (const account of accounts) message = message.replaceAll(account, "[Konto-ID]").replaceAll(account.slice(0, 6), "[Konto-ID]");
  return message;
};
const fail = (m) => { console.error("::error::" + maskAccount(String(m).replace(/\r?\n/g, " | ").slice(0, 900))); process.exit(1); };
const b64u = (b) => Buffer.from(b).toString("base64url");


// 0) Vorab-Prüfung: Zone m365.fm sichtbar? workers.dev-Subdomain vorhanden (sonst anlegen)?
{
  const H = { Authorization: "Bearer " + process.env.CLOUDFLARE_API_TOKEN, "content-type": "application/json" }, A = process.env.CLOUDFLARE_ACCOUNT_ID;
  const cf = async (p, o) => { try { const r = await fetch("https://api.cloudflare.com/client/v4" + p, { headers: H, ...o }); return { ...(await r.json()), status: r.status }; } catch (e) { return { success: false, status: 0, errors: [{ message: String(e) }] }; } };
  const z = await cf("/zones?name=m365.fm");
  console.log("Zone m365.fm:", z.success && z.result?.length ? "gefunden" : "NICHT sichtbar " + maskAccount(JSON.stringify(z.errors || [])));
  if (!(z.success && z.result?.length)) fail("Zone m365.fm nicht sichtbar: dem Token fehlt 'Zone > Zone > Read' fuer m365.fm (oder die Domain liegt in einem anderen Konto).");
  const za = z.result[0].account?.id || "";
  if (za && za !== A) fail("Die Zone m365.fm und die Secret CLOUDFLARE_ACCOUNT_ID gehoeren zu unterschiedlichen Cloudflare-Konten.");
  const sd = await cf(`/accounts/${A}/workers/subdomain`);
  if (!(sd.success && sd.result?.subdomain)) {
    const put = await cf(`/accounts/${A}/workers/subdomain`, { method: "PUT", body: JSON.stringify({ subdomain: "m365fm-" + A.slice(0, 6) }) });
    console.log("workers.dev-Subdomain anlegen:", put.success ? "ok" : maskAccount(JSON.stringify(put.errors || [])));
  } else console.log("workers.dev-Subdomain: vorhanden");

  const vectorize = `/accounts/${A}/vectorize/v2/indexes`;
  let index = await cf(`${vectorize}/m365-search`);
  if (!index.success && index.status === 404) {
    index = await cf(vectorize, { method: "POST", body: JSON.stringify({ name: "m365-search", config: { dimensions: 1024, metric: "cosine" } }) });
    if (!index.success) fail(`Vectorize-Index m365-search konnte nicht angelegt werden: ${maskAccount(JSON.stringify(index.errors || []))}. Dem Cloudflare-Token fehlt vermutlich „Vectorize Write“.`);
    console.log("Vectorize-Index m365-search: angelegt");
  } else if (!index.success) {
    fail(`Vectorize-Index m365-search nicht lesbar: ${maskAccount(JSON.stringify(index.errors || []))}. Das Cloudflare-Token braucht „Vectorize Read“ und zum Anlegen „Vectorize Write“.`);
  } else if (index.result?.config?.dimensions !== 1024 || index.result?.config?.metric !== "cosine") {
    fail("Vectorize-Index m365-search hat eine abweichende Konfiguration; erwartet werden 1024 Dimensionen und cosine.");
  } else console.log("Vectorize-Index m365-search: vorhanden");

  const metadataPath = `${vectorize}/m365-search/metadata_index`;
  const metadata = await cf(`${metadataPath}/list`);
  if (!metadata.success) fail(`Vectorize-Metadatenindizes nicht lesbar: ${maskAccount(JSON.stringify(metadata.errors || []))}. Das Cloudflare-Token braucht „Vectorize Read“ und „Vectorize Write“.`);
  const indexed = new Set((metadata.result?.metadataIndexes || []).map(({ propertyName }) => propertyName));
  for (const [propertyName, indexType] of [["lang", "string"], ["type", "string"], ["programs", "string"], ["level", "number"], ["formats", "string"], ["opt_in", "number"]]) {
    if (indexed.has(propertyName)) continue;
    const created = await cf(`${metadataPath}/create`, {
      method: "POST",
      body: JSON.stringify({ propertyName, indexType }),
    });
    if (!created.success) fail(`Vectorize-Metadatenindex ${propertyName} konnte nicht angelegt werden: ${maskAccount(JSON.stringify(created.errors || []))}. Dem Cloudflare-Token fehlt vermutlich „Vectorize Write“.`);
    console.log(`Vectorize-Metadatenindex ${propertyName}: angelegt`);
  }
}

// 1) D1-Datenbank finden oder anlegen, ID in wrangler.toml eintragen
let list = run(["d1", "list", "--json"]);
let dbs = []; try { dbs = JSON.parse(list.stdout); } catch { fail("d1 list: " + (list.stderr || list.stdout)); }
let db = dbs.find((d) => d.name === "m365-dub");
if (!db) { const c = run(["d1", "create", "m365-dub"]); console.log(maskAccount(c.stdout.split("\n").slice(0, 3).join("\n"))); dbs = JSON.parse(run(["d1", "list", "--json"]).stdout); db = dbs.find((d) => d.name === "m365-dub"); }
if (!db) { fail("D1 konnte nicht angelegt werden"); }
const id = db.uuid || db.id;
const gateway = process.env.AI_GATEWAY_ID || "m365fm";
if (!/^[a-z0-9-]{1,63}$/i.test(gateway)) fail("AI_GATEWAY_ID hat ein ungueltiges Format");
let toml = readFileSync("wrangler.toml", "utf8").replace(/database_id = "[^"]*"/, `database_id = "${id}"`).replace(/AI_GATEWAY_ID = "[^"]*"/, `AI_GATEWAY_ID = "${gateway}"`);
writeFileSync("wrangler.toml", toml);
console.log("D1:", db.name);

// TOKEN_ONLY=1 (taeglicher Lauf von worker.yml, nur fuer die Erneuerung des Spreaker-/YouTube-Tokens): keine Sicherung, keine Migration, kein Deploy;
// nur die Secrets unten (secret put rollt die laufende Fassung mit dem neuen Wert aus).
const tokenOnly = process.env.TOKEN_ONLY === "1";
if (tokenOnly) console.log("TOKEN_ONLY: nur Secrets erneuern (keine D1-Sicherung, keine Migration, kein Deploy)");
else {
  // 2) Schema anwenden (idempotent)
  // Sicherung vor jeder Schemaaenderung (Artefakt im Workflow), dann versionierte Migrationen (migrations/, Tabelle d1_migrations merkt sich den Stand).
  // D1-Kosten: nur wenn Migrationen ausstehen; ist der Stand unklar (Fehler, unbekannte Ausgabe), wird wie bisher gesichert und angewendet.
  const ml = run(["d1", "migrations", "list", "m365-dub", "--remote"]);
  const pending = d1PendingMigrations(ml.status, ml.stdout, ml.stderr);
  console.log("D1-Migrationen:", pending === "none" ? "keine ausstehend - keine Sicherung noetig" : pending === "pending" ? "ausstehend - erst sichern, dann anwenden" : "Stand unklar - sichern und anwenden wie bisher");
  if (pending !== "none") {
    const schema = run(["d1", "execute", "m365-dub", "--remote", "--json", "--command", "SELECT name FROM sqlite_schema WHERE type='table' ORDER BY name"]);
    if (schema.status !== 0) fail("D1-Tabellen fuer Sicherung: " + (schema.stderr || schema.stdout));
    let tables = [];
    try {
      const result = JSON.parse(schema.stdout);
      tables = d1BackupTables(Array.isArray(result) ? result.flatMap((x) => x.results || []) : result.results || []);
    } catch { fail("D1-Tabellenliste nicht lesbar"); }
    // FTS5-Virtual- und Schattentabellen kann wrangler d1 export nicht sichern.
    const bak = run(d1BackupExportArgs(tables));
    console.log("D1-Sicherung:", bak.status === 0 ? "backup-d1.sql" : "FEHLER " + maskAccount((bak.stderr || bak.stdout).slice(0, 300)));
    if (bak.status !== 0) fail("Ohne Sicherung keine Migration");
    const sch = run(["d1", "migrations", "apply", "m365-dub", "--remote"]);
    if (sch.status !== 0) fail("Schema: " + sch.stderr);
    console.log("Schema ok");
  }

  // 3) Erstmal deployen (damit Secrets einen Worker haben), dann Secrets
  const dep = run(["deploy"]);
  console.log(maskAccount(dep.stdout.split("\n").slice(-6).join("\n"))); if (dep.status !== 0) fail("Deploy: " + dep.stderr);
}

let have = [];
try { have = JSON.parse(run(["secret", "list", "--format", "json"]).stdout).map((s) => s.name); } catch {}
const put = (k, v) => { const r = run(["secret", "put", k], v); console.log(k, r.status === 0 ? "gesetzt" : "FEHLER " + maskAccount(r.stderr.slice(0, 200))); };

// Public Auth configuration from GitHub variables (worker.yml supplies safe defaults).
// Optional, repository-scoped GitHub Actions dispatch key. Avoid rolling a
// second deployment on the daily run that only refreshes provider tokens.
if (process.env.CONTENT_DISPATCH_TOKEN && process.env.TOKEN_ONLY !== "1") {
  put("CONTENT_DISPATCH_TOKEN", process.env.CONTENT_DISPATCH_TOKEN);
}

// Follow the existing optional put convention; never print the configured values.
for (const k of ["FIREBASE_AUTH_MODE", "FIREBASE_PROJECT_ID", "FIREBASE_API_KEY", "FIREBASE_ALLOW_SIGNUP", "FIREBASE_MICROSOFT_ENABLED", "FIREBASE_AUTH_TEST_USER_IDS"]) if (process.env[k]) put(k, process.env[k]);

const gen = {
  SESSION_SECRET: () => b64u(crypto.getRandomValues(new Uint8Array(32))),
  CRON_KEY: () => b64u(crypto.getRandomValues(new Uint8Array(24))),
};
for (const [k, f] of Object.entries(gen)) if (!have.includes(k)) put(k, f());

if (!have.includes("VAPID_PRIVATE_JWK") || !have.includes("VAPID_PUBLIC")) {
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign"]);
  const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
  const pub = b64u(await crypto.subtle.exportKey("raw", kp.publicKey));
  put("VAPID_PRIVATE_JWK", JSON.stringify(jwk)); put("VAPID_PUBLIC", pub);
}
// Vom Betreiber gelieferte Secrets (GitHub-Secrets -> Umgebung); nur setzen, wenn vorhanden
for (const k of ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_MAPS_API_KEY", "GOOGLE_GEOCODING_KEY", "MS_CLIENT_ID", "MS_CLIENT_SECRET", "LINKEDIN_CLIENT_ID", "LINKEDIN_CLIENT_SECRET", "LINKEDIN_EVENTS_CLIENT_ID", "LINKEDIN_EVENTS_CLIENT_SECRET", "LINKEDIN_TOKEN_KEY", "HEYSUMMIT_API_KEY", "GH_OAUTH_CLIENT_ID", "GH_OAUTH_CLIENT_SECRET", "RESEND_API_KEY", "SPREAKER_TOKEN", "SPREAKER_CLIENT_ID", "SPREAKER_CLIENT_SECRET", "YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN", "ADMIN_SUBS", "CRON_KEY", "CLOUDFLARE_ACCOUNT_ID", "CF_AIG_TOKEN", "ANTHROPIC_API_KEY", "CERTOPUS_API_KEY"]) if (process.env[k]) put(k, process.env[k]);
// Native app push and public app-link identifiers. Empty values leave existing bindings intact.
// Store these as Worker secrets so a later deploy cannot erase dashboard-provided values.
for (const k of ["MVP_FCM_SERVICE_ACCOUNT", "MVP_ANDROID_CERT_SHA256", "MVP_APPLE_APP_ID_PREFIX"]) if (process.env[k]) put(k, process.env[k]);
console.log("Fertig. Worker: https://api-dub.m365.fm");
// Nachpruefung: Custom Domain und DNS-Eintrag
{
  const H = { Authorization: "Bearer " + process.env.CLOUDFLARE_API_TOKEN }, A = process.env.CLOUDFLARE_ACCOUNT_ID;
  const g = async (p) => { try { return await (await fetch("https://api.cloudflare.com/client/v4" + p, { headers: H })).json(); } catch (e) { return { success: false, errors: [String(e)] }; } };
  const d = await g(`/accounts/${A}/workers/domains`);
  console.log("::notice::Worker-Domains:", maskAccount(JSON.stringify((d.result || []).map((x) => x.hostname + "->" + x.service))), d.success ? "" : maskAccount(JSON.stringify(d.errors)));
  const z = await g("/zones?name=m365.fm"); const zid = z.result?.[0]?.id;
  const r = await g(`/zones/${zid}/dns_records?per_page=100`);
  console.log("::notice::DNS (dub/api):", maskAccount(JSON.stringify((r.result || []).filter((x) => /dub|api/.test(x.name)).map((x) => `${x.type} ${x.name} -> ${String(x.content).slice(0, 40)}`))), r.success ? "" : maskAccount(JSON.stringify(r.errors)));
  try { const t = await fetch("https://api-dub.m365.fm/api/health"); console.log("::notice::Test api-dub.m365.fm:", t.status, maskAccount((await t.text()).slice(0, 80))); } catch (e) { console.log("Test api-dub.m365.fm: nicht erreichbar", maskAccount(String(e.cause?.code || e))); }
}

