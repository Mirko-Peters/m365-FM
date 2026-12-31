// Single relying party for the Factory Legends web game. The existing sign-in
// and provider callbacks stay on M365.FM. No community cookie or token leaves it.
import { b64u, cookie, esc, randomToken, readSessionInfo, sha256hex, sign, verify } from "./util.js";
import { isStaging } from "./staging.js";
import { brand, theme } from "./factory_legends_brand.js";

const origin = "https://api-dub.m365.fm";
const target = "https://factorylegends.com/auth/callback/m365fm";
const path = "/auth/factory-legends", resume = origin + path;
const app = "factory-legends", ticketName = "__Host-m365-factory";
const labels = { google: "Google", linkedin: "LinkedIn", github: "GitHub", microsoft: "Microsoft" };
const seconds = () => Math.floor(Date.now() / 1000);
const bytes = new TextEncoder();
const opaque = (v) => typeof v === "string" && /^[\w-]{43}$/.test(v);
const fields = (q, names) => [...q.keys()].length === names.length && names.every(k => q.getAll(k).length === 1);
const fixed = (q) => q.get("client_id") === app && q.get("redirect_uri") === target;
const headers = {
  "cache-control": "private, no-store", "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff", "x-frame-options": "DENY", "x-robots-tag": "noindex, nofollow",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src https://factorylegends.com/media/; font-src https://factorylegends.com/assets/; frame-ancestors 'none'; base-uri 'none'; form-action 'self' https://factorylegends.com https://factorylegends.app"
};
const stop = (status = 400) => new Response("Anmeldung erneut im Spiel starten. Please restart sign-in from Factory Legends.", {
  status, headers: { ...headers, "content-type": "text/plain; charset=utf-8" }
});
const redirect = (to, data = "", age = 0) => new Response(null, {
  status: 303, headers: { ...headers, location: to, "set-cookie": cookie(ticketName, data, age) }
});

export const isFactoryReturn = (env, url) =>
  env.API === origin && !isStaging(env) && url.href === resume;

const providerPath = k => "/auth/login/" + k + "?return=" + encodeURIComponent(resume);
const screens = ["signin", "signup", "link"];
async function begin(env, q, active) {
  const screen = q.get("screen") ?? "signin", idp = q.get("idp");
  const optional = ["screen","idp"].filter(k => q.has(k));
  if (!screens.includes(screen) || (idp !== null && (!Object.hasOwn(labels, idp) || !active.includes(idp))) ||
      !fields(q, ["client_id", "response_type", "redirect_uri", "state", "code_challenge_method", "code_challenge", "ui_locales", ...optional]) ||
      !fixed(q) || q.get("response_type") !== "code" || q.get("code_challenge_method") !== "S256" ||
      !opaque(q.get("state")) || !opaque(q.get("code_challenge")) || !/^(de|en|es)$/.test(q.get("ui_locales"))) return stop();
  const data = [q.get("state"), q.get("code_challenge"), seconds() + 600, q.get("ui_locales"), randomToken(16), screen].join(".");
  // A provider was selected on the game page. The explicit confirmation is still mandatory.
  return redirect(idp ? origin + providerPath(idp) : resume, data + "." + await sign(env.SESSION_SECRET, "factory:request:" + data), 600);
}
async function intent(env, request) {
  const raw = /(?:^|;\s*)__Host-m365-factory=([^;]+)/.exec(request.headers.get("cookie") || "")?.[1] || "";
  const parts = raw.split(".");
  // Honor previously issued 10-minute tickets during roll-out.
  if (parts.length !== 6 && parts.length !== 7) return null;
  const mac = parts.pop(), [state, challenge, exp, lang, nonce, screen = "signin"] = parts;
  if (!screens.includes(screen) || !["de", "en", "es"].includes(lang) || !opaque(state) || !opaque(challenge) || !opaque(mac) || !(+exp > seconds())) return null;
  const data = parts.join(".");
  if (!await verify(env.SESSION_SECRET, "factory:request:" + data, mac)) return null;
  return { state, challenge, lang, data, screen };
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
  const t = (de, en, es) => flow.lang === "es" ? es : flow.lang === "en" ? en : de;
  const create = flow.screen === "signup", link = flow.screen === "link";
  const headline = link ? t("Zugang verbinden", "Link sign-in", "Vincula tu acceso")
      : create ? t("Dein Spielkonto", "Your game account", "Tu cuenta de juego")
      : t("Willkommen zurück", "Welcome back", "Te damos la bienvenida");
  const start = active.filter(k => Object.hasOwn(labels,k)).map(k =>
    `<a class="fa-action idp" data-method="${k}" href="${providerPath(k)}">${brand.row(k, labels[k])}</a>`).join("");
  const allow = link ? t("Zugang bestätigen", "Confirm sign-in", "Confirmar acceso")
      : create ? t("Konto erstellen", "Create account", "Crear cuenta")
      : t("Anmelden und spielen", "Sign in and play", "Entrar y jugar");
  const options = user ? `<div class="who"><span>${t("Angemeldet als", "Signed in as", "Sesión iniciada como")}</span><b>${esc(String(user.name || "M365.FM"))}</b></div>
    <p class="fa-lead">${t("Das Spiel erhält nur eine zufällige Kennung. Dein Name, deine E-Mail-Adresse und deine Beiträge bleiben bei M365.FM.",
    "The game receives only a random identifier. Your name, email address and posts stay with M365.FM.",
    "El juego solo recibe un identificador aleatorio. Tu nombre, correo y publicaciones se quedan en M365.FM.")}</p>
    ${create ? `<p class="hint">${t("Ein vorhandenes Werk öffnet sich automatisch.", "An existing factory opens automatically.", "Si ya tienes una fábrica, se abrirá automáticamente.")}</p>` : ""}
    <button class="fa-action fa-gold" name="decision" value="allow">${allow} ${brand.arrow}</button>
    <details><summary>${t("Anderes Konto verwenden", "Use another account", "Usar otra cuenta")}</summary><div class="fa-actions">${start}</div></details>` :
    `<p class="fa-lead">${t("Wähle deinen Zugang. Anschließend bestätigst du die Verbindung zum Spiel.", "Choose how to sign in, then confirm your connection to the game.", "Elige cómo entrar y confirma la conexión con el juego.")}</p>
    <div class="fa-actions">${start || t("Anmeldung zurzeit nicht verfügbar.", "Sign-in currently unavailable.", "Acceso temporalmente no disponible.")}</div>`;
  const shift = create ? t("Tagschicht", "Day shift", "Turno de día") : t("Nachtschicht", "Night shift", "Turno de noche");
  return new Response(`<!doctype html><html lang="${flow.lang}"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"><title>${headline} · Factory Legends</title>
  <meta name="theme-color" content="#10202d">
  <style>${theme}
  body{background-color:#081621;background-image:radial-gradient(ellipse at 33% 24%,#173040,transparent 74%);margin:0;display:grid;justify-items:center;align-items:center;min-height:100svh}
  main{width:min(94%,920px);border-radius:17px;border:1px solid #425464;overflow:hidden;box-shadow:0 32px 90px #0005;margin:20px auto}
  .fa-frame .fa-main{padding-block:36px}.fa-main h1{padding:0 0 7px}
  .who{display:grid;gap:3px;margin:16px 0;color:#bfd3df;padding:13px 16px;background:#1b3040;border-left:3px solid #6ce4bb;border-radius:6px;font-size:13px}.who b{color:#fff;font-size:17px}
  summary,.fa-frame button.cancel{cursor:pointer;font:600 13px/1.4 Inter,system-ui,sans-serif;color:#d4dfe7}
  details{margin:16px 0 2px}details[open] summary{margin-bottom:14px}
  button.cancel{padding-block:10px;margin:7px 0 0;text-decoration:underline;text-underline-offset:3px}
  .hint{font-size:13px;line-height:1.45;color:#c5d8e1;margin:-8px 0 16px}
  .fa-note{border-top:1px solid #344c5e;margin-top:10px;padding-top:13px}
  .fa-note a{display:inline-block;margin-top:8px}
  @media(max-width:685px){main{width:min(94%,460px);margin:12px auto}.fa-frame .fa-main{padding-block:24px 20px}.fa-hero{max-height:158px}}
  </style></head><body><main class="fa-frame">${brand.photo(create, "Stuttgart · " + shift, "https://factorylegends.com")}
  <div class="fa-main"><h1 class="fa-title">${headline}<em>.</em></h1>
  <form method="post" action="${path}"><input type="hidden" name="proof" value="${proof}">${options}
  <button class="cancel" name="decision" value="cancel">${t("Abbrechen", "Cancel", "Cancelar")}</button></form>
  <div class="fa-note">${t("Auf gemeinsam genutzten Geräten bei beiden Diensten abmelden.",
    "On shared devices, sign out of both services.", "En dispositivos compartidos, cierra sesión en ambos servicios.")}
  <br><a href="https://factorylegends.app/datenschutz/" target="_blank" rel="noopener noreferrer">${t("Datenschutz im Spiel", "Game privacy", "Privacidad en el juego")} ↗</a></div>
  <small class="fa-publisher">${t("Factory Legends ist Teil von M365.FM und M365 Show.", "Factory Legends is part of M365.FM and M365 Show.", "Factory Legends forma parte de M365.FM y M365 Show.")}</small></div>
  </main></body></html>`,
  // Preserve Origin on the same-site approval form. Provider navigations get no referrer.
  { headers: { ...headers, "referrer-policy": "same-origin", "content-type": "text/html; charset=utf-8" } });
}

export async function factoryLegends(env, request, active) {
  const url = new URL(request.url), method = request.method;
  if (isStaging(env) || env.API !== origin || url.origin !== origin || !env.SESSION_SECRET) return stop(404);
  if (url.pathname === path + "/authorize" && method === "GET") return begin(env, url.searchParams, active);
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
