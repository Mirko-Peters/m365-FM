import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign, verify } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { appleEnabled, appleLogin, appleFlowMatches, appleNonce, rememberApple, removeApple, removeAppleForUser } from "../src/apple_login.js";
import { randomToken } from "../src/util.js";
import { stagingEnv, blockedHost } from "../src/staging.js";

const auth = "https://appleid.apple.com";
const api = "https://api-dub.m365.fm";
const redirect = api + "/auth/callback/apple";
const clock = () => Math.floor(Date.now()/1000);
const encode = x => Buffer.from(JSON.stringify(x)).toString("base64url");
const decode = x => JSON.parse(Buffer.from(x,"base64url"));
const service = generateKeyPairSync("ec",{ namedCurve:"prime256v1" });
const provider = generateKeyPairSync("rsa",{ modulusLength:2048 });
const appleKey = { ...provider.publicKey.export({format:"jwk"}), kid:"APPLE-SIGN-TEST", use:"sig", alg:"RS256" };

function fixture() {
  const raw = new DatabaseSync(":memory:");
  raw.exec("CREATE TABLE user_identities (user_id INTEGER NOT NULL,provider TEXT NOT NULL, sub TEXT NOT NULL)");
  const DB = { prepare(sql) {
    const stmt=raw.prepare(sql);
    let args=[];
    const q={
      bind(...values) { args=values; return q; },
      first:async()=>stmt.get(...args), all:async()=>({results:stmt.all(...args)}), run:async()=>stmt.run(...args)
    };
    return q;
  }};
  const env = {
    DB, API:api, SESSION_SECRET:randomToken(32), APPLE_ENABLED:"1",
    APPLE_CLIENT_ID:"test.example.web", APPLE_KEY_ID:"TESTABC123", APPLE_TEAM_ID:"TEAM456789",
    APPLE_PRIVATE_KEY:service.privateKey.export({ type:"pkcs8",format:"pem" }).toString(),
    APPLE_TOKEN_KEY:randomToken(32)
  };
  return { raw, env };
}

function signer(env,claims,header) {
  const now=clock();
  const input = encode({alg:"RS256",kid:appleKey.kid,...header})+"."+
    encode({iss:auth,aud:env.APPLE_CLIENT_ID,sub:"123.abc.cba",iat:now,exp:now+240,...claims});
  return input+"."+sign("RSA-SHA256",Buffer.from(input),provider.privateKey).toString("base64url");
}
function checkClient(env,b) {
  const [h,p,s]=b.get("client_secret").split(".");
  assert.deepEqual(decode(h),{alg:"ES256",kid:env.APPLE_KEY_ID,typ:"JWT"});
  const c=decode(p);
  assert.equal(c.iss,env.APPLE_TEAM_ID);
  assert.equal(c.aud,auth);
  assert.equal(c.sub,env.APPLE_CLIENT_ID);
  assert.equal(c.exp-c.iat,300);
  assert(verify("sha256",Buffer.from(h+"."+p),{key:service.publicKey,dsaEncoding:"ieee-p1363"},Buffer.from(s,"base64url")));
  assert.equal(b.get("client_id"),env.APPLE_CLIENT_ID);
}

test("Apple availability, separation of provider callbacks, state lifetime and staging",async()=>{
  const {env}=fixture(), now=clock();
  assert(appleEnabled(env));
  for(const key of Object.keys(env).filter(x=>x.startsWith("APPLE_")))assert(!appleEnabled({...env,[key]:""}));
  assert(!appleEnabled({...env,ENVIRONMENT:"staging"}));
  assert.equal(stagingEnv(env).APPLE_PRIVATE_KEY,undefined);
  assert(blockedHost("appleid.apple.com"));
  assert(appleFlowMatches("google",undefined,"",now));
  assert(appleFlowMatches("apple","apple."+now,"L1.2.3",now));
  for (const [provider,bound,intent] of [
    ["github","apple."+now,""],["apple","",""],["apple","apple."+(now-601),""],
    ["apple","apple."+(now+90),""],["apple","apple."+now,"C01"],["apple","google."+now,""]
  ])assert(!appleFlowMatches(provider,bound,intent,now));
});

test("Apple code exchange, no names or email, encrypted grant, account merge, revoke and rotation",async t=>{
  const {raw,env}=fixture();
  const state=randomToken(), nonce=await appleNonce(env,state), refresh=randomToken(72);
  let calls=0,revocations=0;
  t.mock.method(globalThis,"fetch",async(url,init)=>{
    calls++;
    assert.equal(init.redirect,"manual");assert.equal(init.credentials,"omit");
    if (url === auth+"/auth/keys") return Response.json({keys:[appleKey]});
    assert.equal(init.method,"POST");
    checkClient(env,init.body);
    if (url === auth+"/auth/revoke") {
      assert.equal(init.body.get("token_type_hint"),"refresh_token");
      assert.equal(init.body.get("token"),refresh);
      revocations++;
      return new Response("");
    }
    assert.equal(url,auth+"/auth/token");
    assert.equal(init.body.get("grant_type"),"authorization_code");
    assert.equal(init.body.get("redirect_uri"),redirect);
    return Response.json({id_token:signer(env,{nonce,email:"unused@example.invalid",name:"Never returned"}),refresh_token:refresh});
  });
  const info = await appleLogin(env,"one-use",state,redirect);
  assert.equal(info.sub,"123.abc.cba");
  assert.equal(info.name,undefined);
  assert.equal(info.email,undefined);
  assert(!JSON.stringify(info).includes(refresh));
  await rememberApple(env,info.grant);
  const rotate=await appleLogin(env,"second-use",state,redirect);
  assert.notEqual(rotate.grant.sealed,info.grant.sealed);
  await rememberApple(env,rotate.grant);
  const saved=raw.prepare("SELECT * FROM apple_login_grants").all();
  assert.equal(saved.length,1);
  for(const key of [refresh,info.sub,"unused@example.invalid"])assert(!JSON.stringify(saved).includes(key));
  raw.prepare("INSERT INTO user_identities VALUES(7,'apple',?)").run(info.sub);
  raw.exec("UPDATE user_identities SET user_id=9 WHERE user_id=7");
  assert(await removeAppleForUser(env,7));
  assert.equal(revocations,0);
  assert(await removeAppleForUser(env,9));
  assert.equal(revocations,1);
  assert.equal(calls,5);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM apple_login_grants").get().n,0);
});

test("Only signed and current Apple responses for the correct Services ID and browser nonce are accepted", async t=>{
  const {env}=fixture(),state=randomToken(),nonce=await appleNonce(env,state);
  let jwt,keys=[appleKey];
  t.mock.method(globalThis,"fetch",async url=>{
    if (url===auth+"/auth/keys") return Response.json({keys});
    assert.equal(url,auth+"/auth/token");
    return Response.json({id_token:jwt,refresh_token:randomToken()});
  });
  const run=()=>appleLogin(env,"test",state,redirect);
  for (const claims of [{iss:"https://other.invalid"},{aud:"other.client"},{aud:[env.APPLE_CLIENT_ID]},
    {azp:"other"},{nonce:"other"},{exp:clock()-1},{iat:clock()+100},{iat:clock()-660},{sub:""},{nbf:clock()+99}]){
    jwt=signer(env,{nonce,...claims});await assert.rejects(run);
  }
  jwt=signer(env,{nonce},{alg:"none"});await assert.rejects(run);
  jwt=signer(env,{nonce},{kid:"unrelated"});await assert.rejects(run);
  jwt=signer(env,{nonce}).split(".").slice(0,2).join(".")+"."+randomToken(256);await assert.rejects(run);
  jwt=signer(env,{nonce});keys=[{...appleKey,use:"enc"}];await assert.rejects(run);
  await assert.rejects(appleLogin(env,"test",state,"https://other.invalid/auth/callback/apple"));
});

test("When remote revocation is unavailable, remove the local grant and flag manual review", async t=>{
  const {raw,env}=fixture(), state=randomToken(), nonce=await appleNonce(env,state);
  t.mock.method(globalThis,"fetch",async url=>{
    if(url===auth+"/auth/keys")return Response.json({keys:[appleKey]});
    if(url===auth+"/auth/revoke")return new Response("",{status:503});
    return Response.json({id_token:signer(env,{nonce}),refresh_token:randomToken()});
  });
  const info=await appleLogin(env,"test",state,redirect);
  await rememberApple(env,info.grant);
  assert.equal(await removeApple(env,info.sub),false);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM apple_login_grants").get().n,0);
});


test("Malformed vault keys, staging origins and missing secrets keep Apple out of the provider list",()=>{
  const {env}=fixture();
  assert(!appleEnabled({...env,APPLE_TOKEN_KEY:"Z".repeat(43)}));
  assert(!appleEnabled({...env,API:"https://api-staging.m365.fm"}));
  assert(!appleEnabled({...env,SESSION_SECRET:""}));
  assert(!appleEnabled({...env,APPLE_TOKEN_KEY:randomToken(31)}));
});

test("The token endpoint and key discovery cannot redirect the browser or receive an unbounded response",async t=>{
  const {env}=fixture(),state=randomToken(),nonce=await appleNonce(env,state);
  const expected=["/auth/token","/auth/keys"];
  let mode,paths=[];
  t.mock.method(globalThis,"fetch",async(url,init)=>{
    assert.equal(init.redirect,"manual");
    const path=new URL(url).pathname;
    paths.push(path);
    if(path===mode)return Response.redirect("https://invalid.example/cancel",307);
    if(mode==="size")return new Response(" ".repeat(66000));
    if(path==="/auth/keys")return Response.json({keys:[appleKey]});
    return Response.json({id_token:signer(env,{nonce}),refresh_token:randomToken()});
  });
  for(mode of [...expected,"size"]) {
    paths=[];
    await assert.rejects(appleLogin(env,"exchange",state,redirect));
    assert.deepEqual(paths,mode==="/auth/keys"?expected:expected.slice(0,1));
  }
});
