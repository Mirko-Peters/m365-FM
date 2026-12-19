// Single relying party for the Factory Legends web game. The existing sign-in
// and provider callbacks stay on M365.FM. No community cookie or token leaves it.
import { b64u, cookie, esc, randomToken, readSessionInfo, sha256hex, sign, verify } from "./util.js";
import { isStaging } from "./staging.js";

const origin = "https://api-dub.m365.fm";
const target = "https://factorylegends.com/auth/callback/m365fm";
const path = "/auth/factory-legends", resume = origin + path;
const app = "factory-legends", ticketName = "__Host-m365-factory";
const labels = { apple: "Apple", google: "Google", linkedin: "LinkedIn", github: "GitHub", microsoft: "Microsoft" };
const seconds = () => Math.floor(Date.now() / 1000);
const bytes = new TextEncoder();
const opaque = (v) => typeof v === "string" && /^[\w-]{43}$/.test(v);
const fields = (q, names) => [...q.keys()].length === names.length && names.every(k => q.getAll(k).length === 1);
const fixed = (q) => q.get("client_id") === app && q.get("redirect_uri") === target;
const headers = {
  "cache-control": "private, no-store", "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff", "x-frame-options": "DENY", "x-robots-tag": "noindex, nofollow",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self' https://factorylegends.com https://factorylegends.app"
};
const stop = (status = 400) => new Response("Anmeldung erneut im Spiel starten. Please restart sign-in from Factory Legends.", {
  status, headers: { ...headers, "content-type": "text/plain; charset=utf-8" }
});
const redirect = (to, data = "", age = 0) => new Response(null, {
  status: 303, headers: { ...headers, location: to, "set-cookie": cookie(ticketName, data, age) }
});

export const isFactoryReturn = (env, url) =>
  env.API === origin && !isStaging(env) && url.href === resume;

async function begin(env, q) {
  if (!fields(q, ["client_id", "response_type", "redirect_uri", "state", "code_challenge_method", "code_challenge", "ui_locales"]) ||
      !fixed(q) || q.get("response_type") !== "code" || q.get("code_challenge_method") !== "S256" ||
      !opaque(q.get("state")) || !opaque(q.get("code_challenge")) || !/^(de|en)$/.test(q.get("ui_locales"))) return stop();
  const data = [q.get("state"), q.get("code_challenge"), seconds() + 600, q.get("ui_locales"), randomToken(16)].join(".");
  return redirect(resume, data + "." + await sign(env.SESSION_SECRET, "factory:request:" + data), 600);
}
async function intent(env, request) {
  const raw = /(?:^|;\s*)__Host-m365-factory=([^;]+)/.exec(request.headers.get("cookie") || "")?.[1] || "";
  const [state, challenge, exp, lang, nonce, mac, extra] = raw.split(".");
  if (extra != null || !opaque(state) || !opaque(challenge) || !opaque(mac) || !(+exp > seconds())) return null;
  const data = [state, challenge, exp, lang, nonce].join(".");
  if (!await verify(env.SESSION_SECRET, "factory:request:" + data, mac)) return null;
  return { state, challenge, lang, data };
}
async function form(req) {
  if (!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers.get("content-type") || "") ||
      !req.body || Number(req.headers.get("content-length")) > 2048) return null;
  const reader = req.body.getReader(), decoder = new TextDecoder();
  let text = "", n = 0;
  for (;;) {
    const r = await reader.read();
    if (r.done) break;
    n += r.value.byteLength;
    if (n > 2048) { await reader.cancel(); return null; }
    text += decoder.decode(r.value, { stream: true });
  }
  return new URLSearchParams(text + decoder.decode());
}
async function exchange(env, request) {
  const invalid = () => Response.json({ error: "invalid_grant" }, { status: 400, headers });
  const q = await form(request);
  if (!q || !fields(q, ["grant_type", "client_id", "redirect_uri", "code", "code_verifier"]) ||
      !fixed(q) || q.get("grant_type") !== "authorization_code" || !opaque(q.get("code")) ||
      !/^[A-Za-z0-9._~-]{43,128}$/.test(q.get("code_verifier"))) return invalid();
  const challenge = b64u.enc(await crypto.subtle.digest("SHA-256", bytes.encode(q.get("code_verifier"))));
  // Check expiry, live membership, proof of possession and consumption in a single D1 statement.
  const row = await env.DB.prepare(`UPDATE factory_legends_identity
    SET code_hash=NULL, challenge=NULL, expires=NULL
    WHERE code_hash=? AND challenge=? AND expires>?
      AND EXISTS(SELECT 1 FROM users WHERE id=factory_legends_identity.user_id AND banned=0)
    RETURNING subject`).bind(await sha256hex(q.get("code")), challenge, seconds()).first();
  if (!row) return invalid();
  return Response.json({ iss: origin, aud: app, sub: row.subject }, { headers });
}
function page(flow, user, proof, active) {
  const de = flow.lang === "de";
  const t = (g, e) => de ? g : e;
  const start = active.filter(k => Object.hasOwn(labels, k)).map(k =>
    `<a class="idp" href="/auth/login/${k}?return=${encodeURIComponent(resume)}">${labels[k]} <span aria-hidden="true">›</span></a>`).join("");
  const options = user ? `<p class="who">${t("Angemeldet bei M365.FM als", "Signed in to M365.FM as")}<b>${esc(String(user.name || "M365.FM"))}</b></p>
    <button name="decision" value="allow">${t("Bestätigen und zum Spiel", "Approve and return to game")} →</button>
    <details><summary>${t("Anderes Konto verwenden", "Use a different account")}</summary>${start}</details>` :
    `<p>${t("Wähle deinen Zugang bei M365.FM. Danach kannst du die Verbindung bestätigen.", "Choose your M365.FM sign-in method. You will be asked to approve the connection.")}</p>
    ${start || t("Anmeldung zurzeit nicht verfügbar.", "Sign-in currently unavailable.")}`;
  return new Response(`<!doctype html><html lang="${flow.lang}"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"><title>Factory Legends · M365.FM</title>
  <style>*{box-sizing:border-box}body{background:#102331;color:#122733;font:16px/1.5 system-ui;margin:0;display:grid;justify-items:center;align-items:center;min-height:100svh}
  main{width:min(94%,480px);padding:clamp(22px,5vw,38px);margin:22px auto;background:#fafaf7;border-radius:16px}
  header{font-weight:800;letter-spacing:.07em;font-size:14px;color:#185d57}h1{line-height:1.1;letter-spacing:-.04em;margin:.6em 0;font-size:clamp(25px,6vw,34px)}
  p{color:#364d59}button,.idp{cursor:pointer;border:0;border-radius:8px;text-decoration:none;width:100%;background:#ffc251;color:#102331;font:inherit;font-weight:690;padding:13px 16px}
  .idp{display:flex;justify-content:space-between;background:#fff;border:1px solid #9aacb6;margin:8px 0}
  .who{padding:13px 16px;background:#e7efeb;border-radius:8px;font-size:14px}.who b{display:block;font-size:17px;overflow-wrap:anywhere}
  .cancel{background:none;font-size:15px;text-decoration:underline}summary{cursor:pointer;color:#234752;font-size:15px;text-align:center;margin:18px 0}
  small{display:block;margin:14px 0;color:#4b606d}a{color:#11645b}:focus-visible{outline:3px solid #056fa1;outline-offset:3px}</style>
  <main><header>M365.FM &nbsp; → &nbsp; FACTORY LEGENDS</header>
  <h1>${t("Mit M365.FM im Spiel anmelden", "Sign in to the game with M365.FM")}</h1>
  <p>${t("Factory Legends erhält eine zufällige Kennung für dein Spielkonto. Dein Name, deine E-Mail-Adresse und deine Beiträge bleiben bei M365.FM.",
    "Factory Legends receives a random identifier specific to your game account. Your name, email address and posts stay with M365.FM.")}</p>
  <form method="post" action="${path}"><input type="hidden" name="proof" value="${proof}">${options}
  <button class="cancel" name="decision" value="cancel">${t("Abbrechen", "Cancel")}</button></form>
  <small>${t("Das Spiel hat eine eigene Sitzung. Melde dich an gemeinsam genutzten Geräten bei beiden Diensten ab.", "The game has a separate session. On shared devices, sign out of both services.")}</small>
  <a href="https://factorylegends.app/datenschutz/" target="_blank" rel="noopener noreferrer">${t("Datenschutz im Spiel", "Game privacy information")} ›</a></main></html>`,
  // Preserve Origin on the same-site approval form. Provider navigations get no referrer.
  { headers: { ...headers, "referrer-policy": "same-origin", "content-type": "text/html; charset=utf-8" } });
}

export async function factoryLegends(env, request, active) {
  const url = new URL(request.url), method = request.method;
  if (isStaging(env) || env.API !== origin || url.origin !== origin || !env.SESSION_SECRET) return stop(404);
  if (url.pathname === path + "/authorize" && method === "GET") return begin(env, url.searchParams);
  if (url.pathname === path + "/token" && method === "POST" && !url.search &&
      !request.headers.has("origin") && !request.headers.has("cookie")) return exchange(env, request);
  if (url.pathname !== path || url.search || !["GET", "POST"].includes(method)) return stop(404);
  const flow = await intent(env, request);
  if (!flow) return stop();
  const session = await readSessionInfo(env, request);
  const user = session && await env.DB.prepare("SELECT id,name FROM users WHERE id=? AND banned=0").bind(session.uid).first();
  const binding = "factory:decision:" + flow.data + "|" + (user ? session.raw : "signed-out");
  if (method === "GET") return page(flow, user, await sign(env.SESSION_SECRET, binding), active);
  if (request.headers.get("origin") !== origin || !["same-origin", null].includes(request.headers.get("sec-fetch-site"))) return stop(403);
  const q = await form(request);
  if (!q || !fields(q, ["decision", "proof"]) || !opaque(q.get("proof")) ||
      !await verify(env.SESSION_SECRET, binding, q.get("proof"))) return stop(403);
  const back = new URL(target);
  back.searchParams.set("state", flow.state);
  if (q.get("decision") === "cancel") {
    back.searchParams.set("error", "access_denied");
    return redirect(back.href);
  }
  if (!user || q.get("decision") !== "allow") return stop(403);
  const code = randomToken(32), now = seconds();
  const issued = await env.DB.prepare(`INSERT INTO factory_legends_identity
    (user_id,subject,code_hash,challenge,expires,flow_hash,issued)
    SELECT id,?,?,?,?,?,? FROM users WHERE id=? AND banned=0
    ON CONFLICT(user_id) DO UPDATE SET code_hash=excluded.code_hash,challenge=excluded.challenge,
      expires=excluded.expires,flow_hash=excluded.flow_hash,issued=excluded.issued
    WHERE factory_legends_identity.flow_hash<>excluded.flow_hash AND factory_legends_identity.issued<=excluded.issued-2
    RETURNING issued`)
    .bind(randomToken(32), await sha256hex(code), flow.challenge, now + 60, await sha256hex(flow.data), now, user.id).first();
  if (!issued) return stop(409);
  back.searchParams.set("code", code);
  return redirect(back.href);
}
