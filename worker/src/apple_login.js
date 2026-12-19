// Sign in with Apple, web flow. No email or name scopes: query-mode callback
// works with our signed SameSite=Lax state cookie. Only Apple's subject is used.
import { b64u, sha256hex, sign } from "./util.js";
import { isStaging } from "./staging.js";

const root = "https://appleid.apple.com";
const text = new TextEncoder(), decode = new TextDecoder("utf-8", { fatal: true });
const seconds = () => Math.floor(Date.now() / 1000);
const segment = value => b64u.enc(text.encode(JSON.stringify(value)));
const client = /^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)+$/;
const id = /^[A-Z0-9]{10}$/;
const pk = /^-----BEGIN PRIVATE KEY-----\s+([A-Za-z0-9+\/=\s]+)\s+-----END PRIVATE KEY-----$/;
const pem = env => String(env.APPLE_PRIVATE_KEY || "").replace(/\\n/g,"\n").trim();
const check = value => { if (!value) throw new Error("Apple authorization unavailable"); };
const binary = value => {
  check(typeof value === "string" && /^[A-Za-z0-9_-]+$/.test(value));
  const bytes = b64u.dec(value);
  check(b64u.enc(bytes) === value);
  return bytes;
};

function validVaultKey(value) {
  try { return typeof value === "string" && value.length === 43 && binary(value).length === 32; }
  catch { return false; }
}
function provisioned(env) {
  return !isStaging(env) && typeof env.APPLE_CLIENT_ID === "string" && env.APPLE_CLIENT_ID.length < 256 &&
    client.test(env.APPLE_CLIENT_ID) && id.test(env.APPLE_TEAM_ID || "") && id.test(env.APPLE_KEY_ID || "") &&
    pem(env).length <= 2048 && pk.test(pem(env)) && validVaultKey(env.APPLE_TOKEN_KEY);
}

export const appleEnabled = env => env.APPLE_ENABLED === "1" && !!env.SESSION_SECRET &&
  env.API === "https://api-dub.m365.fm" && provisioned(env);
export const appleNonce = (env, state) => sign(env.SESSION_SECRET, "m365:apple:nonce:v1:" + state);

// An Apple state may only be redeemed at the Apple endpoint. A cookie created
// for another identity provider (including a certificate request) is invalid.
export function appleFlowMatches(provider, bound, intent, now = seconds()) {
  if (provider !== "apple") return !bound;
  if (!/^apple\.\d{10}$/.test(bound || "") || (intent && !intent.startsWith("L"))) return false;
  const age = now - Number(bound.slice(6));
  return age >= -15 && age <= 600;
}

async function clientSecret(env) {
  check(provisioned(env));
  const privateBytes = Uint8Array.from(atob(pk.exec(pem(env))[1].replace(/\s/g,"")), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", privateBytes, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const iat = seconds();
  const input = segment({ alg: "ES256", kid: env.APPLE_KEY_ID, typ: "JWT" }) + "." +
    segment({ iss: env.APPLE_TEAM_ID, iat, exp: iat + 300, aud: root, sub: env.APPLE_CLIENT_ID });
  const signature = await crypto.subtle.sign({ name:"ECDSA", hash:"SHA-256" }, key, text.encode(input));
  check(signature.byteLength === 64);
  return input + "." + b64u.enc(signature);
}

// A Worker at this compatibility date supports manual redirect handling.
// Refuse every non-2xx response. Never forward the body to a second URL.
async function post(env, path, fields) {
  const auth = new URLSearchParams({ client_id:env.APPLE_CLIENT_ID, client_secret:await clientSecret(env), ...fields });
  const response = await fetch(root + path, {
    method:"POST", body:auth, headers:{ "content-type":"application/x-www-form-urlencoded", accept:"application/json" },
    credentials:"omit", redirect:"manual", signal:AbortSignal.timeout(9000)
  });
  check(response.ok);
  return response;
}

async function json(response) {
  check(response.ok && Number(response.headers.get("content-length") || 0) < 65536);
  const reader = response.body.getReader();
  const bytes = new Uint8Array(65536);
  let n = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      check(n + value.byteLength < bytes.byteLength);
      bytes.set(value,n);
      n += value.byteLength;
    }
  } catch (err) {
    await reader.cancel().catch(() => {});
    throw err;
  } finally { reader.releaseLock(); }
  return JSON.parse(decode.decode(bytes.subarray(0,n)));
}

async function subject(env, jwt, state) {
  check(typeof jwt === "string" && jwt.length < 16384);
  const parts = jwt.split(".");
  check(parts.length === 3);
  const [head,body,sig] = parts;
  const header = JSON.parse(decode.decode(binary(head)));
  check(header.alg === "RS256" && typeof header.kid === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(header.kid) && !header.crit);
  // The token cannot supply a discovery URL or verification key.
  let key;
  for (const ttl of [900, 0]) {
    const jwks = await json(await fetch(root + "/auth/keys", {
      headers:{ accept:"application/json" }, credentials:"omit", redirect:"manual",
      signal:AbortSignal.timeout(7000), cf:{ cacheEverything:true, cacheTtl:ttl }
    }));
    check(Array.isArray(jwks.keys));
    key = jwks.keys.find(k => k.kid === header.kid && k.use === "sig" && k.kty === "RSA" && (!k.alg || k.alg === "RS256"));
    if (key) break;
  }
  check(key && binary(key.n).length >= 256);
  const pub = await crypto.subtle.importKey("jwk", key, { name:"RSASSA-PKCS1-v1_5", hash:"SHA-256" }, false, ["verify"]);
  check(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", pub, binary(sig), text.encode(head+"."+body)));
  const claims = JSON.parse(decode.decode(binary(body))), now = seconds();
  check(claims.iss === root && claims.aud === env.APPLE_CLIENT_ID && (!claims.azp || claims.azp === claims.aud));
  check(Number.isSafeInteger(claims.iat) && claims.iat <= now+45 && claims.iat >= now-600);
  check(Number.isSafeInteger(claims.exp) && claims.exp > now && claims.exp > claims.iat);
  check(claims.nbf === undefined || Number.isSafeInteger(claims.nbf) && claims.nbf <= now+15);
  check(claims.nonce === await appleNonce(env, state));
  check(typeof claims.sub === "string" && /^[A-Za-z0-9_.:-]{1,255}$/.test(claims.sub));
  return claims.sub;
}

// A revocation grant stays encrypted in the same D1 database. The associated
// data binds it to one subject and one Services ID even after an account merge.
async function vault(env, sub) {
  const ref = await sha256hex("m365:apple:grant:v1:" + sub);
  const key = await crypto.subtle.importKey("raw", binary(env.APPLE_TOKEN_KEY), "AES-GCM", false, ["encrypt","decrypt"]);
  return { ref, key, params:iv => ({ name:"AES-GCM", iv, additionalData:text.encode(env.APPLE_CLIENT_ID + ":" + ref) }) };
}

export async function appleLogin(env, code, state, redirect) {
  check(appleEnabled(env) && redirect === env.API + "/auth/callback/apple" &&
    new URL(redirect).protocol === "https:" && typeof code === "string" && !!code && code.length <= 4096);
  const token = await json(await post(env, "/auth/token", { grant_type:"authorization_code", code, redirect_uri:redirect }));
  check(!token.error && typeof token.refresh_token === "string" && token.refresh_token.length > 0 && token.refresh_token.length <= 8192);
  const sub = await subject(env,token.id_token,state);
  const { ref, key, params } = await vault(env, sub);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(params(iv), key, text.encode(token.refresh_token));
  return { sub, grant:{ ref, sealed:b64u.enc(iv)+"."+b64u.enc(data) } };
}

async function ensureGrants(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS apple_login_grants (ref TEXT PRIMARY KEY, sealed TEXT NOT NULL)").run();
}
export async function rememberApple(env, grant) {
  await ensureGrants(env);
  await env.DB.prepare("INSERT INTO apple_login_grants(ref,sealed) VALUES(?,?) ON CONFLICT(ref) DO UPDATE SET sealed=excluded.sealed").bind(grant.ref,grant.sealed).run();
}

export async function removeApple(env, sub) {
  await ensureGrants(env);
  const ref = await sha256hex("m365:apple:grant:v1:" + sub);
  const row = await env.DB.prepare("SELECT sealed FROM apple_login_grants WHERE ref=?").bind(ref).first();
  if (!row) return false;
  try {
    const { key, params } = await vault(env, sub);
    const [iv,cipher] = row.sealed.split(".");
    const plain = await crypto.subtle.decrypt(params(binary(iv)), key, binary(cipher));
    const response = await post(env, "/auth/revoke", { token:decode.decode(plain), token_type_hint:"refresh_token" });
    await response.body?.cancel();
    return true;
  } catch {
    // The user can always remove the local account, even if Apple is offline.
    return false;
  } finally {
    await env.DB.prepare("DELETE FROM apple_login_grants WHERE ref=? AND sealed=?").bind(ref,row.sealed).run();
  }
}

export async function removeAppleForUser(env, uid) {
  const rows = (await env.DB.prepare("SELECT sub FROM user_identities WHERE provider='apple' AND user_id=?").bind(uid).all()).results || [];
  let ok = true;
  for (const row of rows) if (!await removeApple(env,row.sub)) ok = false;
  return ok;
}
