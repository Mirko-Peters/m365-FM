import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { b64u, makeSession, randomToken } from "../src/util.js";
import { factoryLegends, isFactoryReturn } from "../src/factory_legends.js";

const issuer = "https://api-dub.m365.fm", path = issuer + "/auth/factory-legends";
const client = { client_id: "factory-legends", redirect_uri: "https://factorylegends.com/auth/callback/m365fm" };
async function sample() {
  const { DatabaseSync } = await import("node:sqlite");
  const raw = new DatabaseSync(":memory:");
  raw.exec("PRAGMA foreign_keys=ON; CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT,banned INTEGER DEFAULT 0); INSERT INTO users(id,name) VALUES(1,'Mein <Profil>'),(2,'Andere Person');");
  raw.exec(readFileSync(new URL("../migrations/0063_factory_legends.sql", import.meta.url), "utf8"));
  const env = {
    API: issuer, SESSION_SECRET: randomToken(),
    DB: { prepare: sql => ({ bind: (...args) => ({ first: async () => raw.prepare(sql).get(...args) }) }) }
  };
  const verifier = randomToken(48);
  const challenge = b64u.enc(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  const params = { ...client, state: randomToken(32), code_challenge: challenge, code_challenge_method: "S256", ui_locales: "de", response_type: "code" };
  const call = (url, init = {}) => factoryLegends(env, new Request(url, init), ["google", "linkedin", "github", "microsoft"]);
  const begin = (over = {}) => call(path + "/authorize?" + new URLSearchParams({ ...params, ...over }));
  const start = await begin();
  assert.equal(start.status, 303);
  assert.equal(start.headers.get("location"), path);
  const ticket = start.headers.get("set-cookie");
  assert.match(ticket, /HttpOnly; Secure; SameSite=Lax/);
  const flow = ticket.split(";")[0];
  const cookie = flow + "; m365s=" + await makeSession(env, 1);
  async function screen(c = cookie) {
    const res = await call(path, { headers: { cookie: c } });
    const html = await res.text();
    return { proof: /name="proof" value="([^"]+)"/.exec(html)?.[1], html, res };
  }
  const { proof } = await screen();
  const decide = (decision="allow", headers={}, value=proof) => call(path, {
    method: "POST", headers: { cookie, origin: issuer, ...headers }, body: new URLSearchParams({ decision, proof: value })
  });
  const redeem = (code, over={}) => call(path + "/token", {
    method: "POST", body: new URLSearchParams({ ...client, grant_type: "authorization_code", code, code_verifier: verifier, ...over })
  });
  return { env, raw, call, params, flow, cookie, begin, screen, decide, redeem };
}

test("Factory Legends displays a specific opt-in, with no default session sharing", async () => {
  const { env, raw, begin, screen, flow, params, decide } = await sample();
  assert.equal(isFactoryReturn(env, new URL(path)), true);
  for (const v of [path + "?return=/", path + "#extra", path + "/token", "https://factorylegends.com/"])
    assert.equal(isFactoryReturn(env, new URL(v)), false);
  assert.equal(isFactoryReturn({ ...env, ENVIRONMENT: "staging" }, new URL(path)), false);
  const noUser = await screen(flow);
  for (const provider of ["google","linkedin","github","microsoft"]) assert.ok(noUser.html.includes("/auth/login/" + provider + "?return="));
  assert.doesNotMatch(noUser.html, /value="allow"/);
  const { html, res } = await screen();
  assert.match(html, /Mein &lt;Profil&gt;/);
  assert.match(res.headers.get("cache-control"), /no-store/);
  assert.match(res.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  assert.equal(res.headers.get("referrer-policy"), "same-origin");
  assert.equal((await begin({ redirect_uri: client.redirect_uri + "?other" })).status, 400);
  assert.equal((await begin({ code_challenge_method: "plain" })).status, 400);
  assert.equal((await decide("allow", {origin:"https://factorylegends.com"})).status,403);
  assert.equal((await decide("allow", {cookie:flow})).status,403);
  assert.equal((await decide("allow", {}, noUser.proof)).status,403);
  assert.equal((await decide("allow", {cookie:flow+"; m365s="+await makeSession(env,2)})).status,403);
  const cancel = new URL((await decide("cancel")).headers.get("location"));
  assert.equal(cancel.searchParams.get("state"), params.state);
  assert.equal(cancel.searchParams.get("error"), "access_denied");
  assert(!cancel.searchParams.has("code"));
  assert.equal(raw.prepare("SELECT COUNT(*) AS n FROM factory_legends_identity").get().n, 0);
  raw.close();
});
test("Factory Legends grants one pairwise identity after approval, PKCE and single use", async () => {
  const { raw, params, decide, redeem } = await sample();
  const result = await decide();
  assert.equal(result.status, 303);
  const back = new URL(result.headers.get("location"));
  assert.equal(back.origin + back.pathname, client.redirect_uri);
  assert.equal(back.searchParams.get("state"), params.state);
  const code = back.searchParams.get("code");
  assert.match(code, /^[\w-]{43}$/);
  assert.equal((await decide()).status,409);
  assert.equal((await redeem(code, { code_verifier: randomToken(48) })).status,400);
  assert.equal((await redeem(code, { client_id:"other" })).status,400);
  const pair = await Promise.all([redeem(code),redeem(code)]);
  assert.deepEqual(pair.map(r=>r.status).sort(), [200,400]);
  const data = await pair.find(r=>r.ok).json();
  assert.match(data.sub,/^[\w-]{43}$/);
  assert.deepEqual(data,{iss:issuer,aud:client.client_id,sub:data.sub});
  assert.equal((await redeem(code)).status,400);
  assert.equal(raw.prepare("SELECT code_hash FROM factory_legends_identity").get().code_hash,null);
  raw.exec("DELETE FROM users WHERE id=1");
  assert.equal(raw.prepare("SELECT COUNT(*) AS n FROM factory_legends_identity").get().n,0);
  raw.close();
});
test("Factory Legends requires valid time and active membership on redemption", async () => {
  for(const change of ["UPDATE factory_legends_identity SET expires=0", "UPDATE users SET banned=1"]) {
    const { raw, decide, redeem } = await sample();
    const code = new URL((await decide()).headers.get("location")).searchParams.get("code");
    raw.exec(change);
    assert.equal((await redeem(code)).status,400);
    raw.close();
  }
});

test("Factory Legends supports direct provider selection, sign-up and Spanish without bypassing consent", async () => {
  const { begin, screen, cookie, raw, call, params, env } = await sample();
  for (const change of [{idp:"not-available"},{idp:"__proto__"},{idp:"https://example.org"},{idp:"google/.."},{screen:"approve"},{screen:""},{ui_locales:"html"}])
    assert.equal((await begin(change)).status,400);
  assert.equal((await call(path + "/authorize?" + new URLSearchParams(params) + "&idp=google&idp=github")).status,400);
  assert.equal((await factoryLegends(env, new Request(path+"/authorize?"+new URLSearchParams({...params,idp:"google"})),["github"])).status,400);
  for (const [idp, screenName, lang, title] of [["google","signup","es","Crear cuenta"],["linkedin","signin","en","Sign in and play"],["github","link","de","Zugang bestätigen"]]) {
    const first = await begin({idp,screen:screenName,ui_locales:lang});
    assert.equal(first.status,303);
    assert.equal(first.headers.get("location"),issuer+"/auth/login/"+idp+"?return="+encodeURIComponent(path));
    const ticket = first.headers.get("set-cookie").split(";")[0];
    const {html,res} = await screen(ticket+"; "+cookie.split("; ")[1]);
    assert.equal(res.status,200);
    assert.ok(html.includes(title));
    assert.ok(html.includes('lang="'+lang+'"'));
    assert.ok(html.includes("Mein &lt;Profil&gt;"));
    assert.ok(!html.includes(params.state));
    assert.ok(!html.includes(params.code_challenge));
    assert.doesNotMatch((await screen(ticket)).html,/value="allow"/);
    assert.equal((await screen(ticket.replace("."+screenName+".",".tamper."))).res.status,400);
  }
  assert.equal(raw.prepare("SELECT COUNT(*) AS n FROM factory_legends_identity").get().n, 0);
  raw.close();
});

