import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import W from "../src/index.js";
import { randomToken, makeSession, b64u } from "../src/util.js";

const api="https://api-dub.m365.fm", site="https://www.m365.fm", destination=api+"/auth/factory-legends";
const service=generateKeyPairSync("ec",{namedCurve:"prime256v1"});
const issuer=generateKeyPairSync("rsa",{modulusLength:2048});
const key={...issuer.publicKey.export({format:"jwk"}),kid:"test1234",alg:"RS256",use:"sig"};
const env={
  SITE:site, API:api, SESSION_SECRET:randomToken(), APPLE_CLIENT_ID:"test.m365.apple",
  APPLE_ENABLED:"1", APPLE_TEAM_ID:"TEAM123456", APPLE_KEY_ID:"KEY1234567", APPLE_TOKEN_KEY:randomToken(32),
  APPLE_PRIVATE_KEY:service.privateKey.export({type:"pkcs8",format:"pem"}).toString()
};
function database() {
  const raw=new DatabaseSync(":memory:"), dir=new URL("../migrations/",import.meta.url);
  for(const f of readdirSync(dir).filter(f=>f.endsWith(".sql")).sort())raw.exec(readFileSync(new URL(f,dir),"utf8"));
  return {raw,DB:{
    prepare(query) {
      const stmt=raw.prepare(query);let args=[];
      const q={bind(...p){args=p;return q;},
        first:async()=>stmt.get(...args)??null,all:async()=>({results:stmt.all(...args)}),
        run:async()=>{const r=stmt.run(...args);return {meta:{changes:r.changes,last_row_id:r.lastInsertRowid}}}};
      return q;
    },
    batch:async list=>{
      raw.exec("BEGIN");
      try {
        const results=[];
        for(const s of list)results.push(await s.run());
        raw.exec("COMMIT");
        return results;
      } catch(error){raw.exec("ROLLBACK");throw error;}
    },
    exec:async query=>raw.exec(query)
  }};
}
const fetchPath=(settings,path,cookie="")=>W.fetch(new Request(api+path,{headers:{cookie}}),settings);
async function start(context,back=destination) {
  const r=await fetchPath(context,"/auth/login/apple?return="+encodeURIComponent(back));
  assert.equal(r.status,302);
  const u=new URL(r.headers.get("location"));
  const o=r.headers.get("set-cookie");
  assert.match(o,/m365o=[^;]+; Max-Age=600; Path=\/; HttpOnly; Secure; SameSite=Lax/);
  assert.equal(u.origin+u.pathname,"https://appleid.apple.com/auth/authorize");
  assert.equal(u.searchParams.get("redirect_uri"),api+"/auth/callback/apple");
  assert.equal(u.searchParams.get("response_mode"),"query");
  assert.equal(u.searchParams.get("response_type"),"code");
  for(const name of ["scope","client_secret","prompt"])assert.equal(u.searchParams.has(name),false);
  return {cookie:o.split(";")[0],state:u.searchParams.get("state"),nonce:u.searchParams.get("nonce")};
}
test("No Apple account button until configured. Request only an opaque subject",async()=>{
  const {DB}=database(), disabled={...env,DB,APPLE_ENABLED:"0"};
  assert.equal((await fetchPath(disabled,"/auth/login/apple")).status,503);
  assert(!(await (await fetchPath(disabled,"/api/providers")).json()).providers.includes("apple"));
  assert((await (await fetchPath({...env,DB},"/api/providers")).json()).providers.includes("apple"));
  const flow=await start({...env,DB});
  assert.match(flow.nonce,/^[a-zA-Z0-9_-]{43}$/);
  assert.notEqual(flow.nonce,flow.state);
});

test("Cancellation returns to the exact game consent URL. No query, no session, no token exchange",async t=>{
  const {DB}=database(), cfg={...env,DB,GH_OAUTH_CLIENT_ID:"test",GH_OAUTH_CLIENT_SECRET:"test"};
  const flow=await start(cfg);
  const transport=t.mock.method(globalThis,"fetch",async()=>{throw new Error("unexpected call")});
  const path="/auth/callback/apple?error=access_denied&state="+flow.state;
  const r=await fetchPath(cfg,path,flow.cookie);
  assert.equal(r.status,302);
  assert.equal(r.headers.get("location"),destination);
  assert.doesNotMatch(r.headers.get("set-cookie"),/m365s=/);
  assert.equal((await fetchPath(cfg,path.replace("apple","github"),flow.cookie)).status,400);
  assert.equal((await fetchPath(cfg,path+"x",flow.cookie)).status,400);
  assert.equal((await fetchPath(cfg,path,"")).status,400);
  assert.equal(transport.mock.callCount(),0);
});

test("Two Apple logins use one identity. Never assign a profile's hidden email or a provider token to the game",async t=>{
  const {raw,DB}=database(), cfg={...env,DB};
  let nonce;
  const encode=x=>Buffer.from(JSON.stringify(x)).toString("base64url");
  t.mock.method(globalThis,"fetch",async url=>{
    if(url==="https://appleid.apple.com/auth/keys")return Response.json({keys:[key]});
    assert.equal(url,"https://appleid.apple.com/auth/token");
    const iat=Math.floor(Date.now()/1000);
    const msg=encode({kid:key.kid,alg:"RS256"})+"."+encode({
      sub:"001.alpha.beta",iat,exp:iat+300,iss:"https://appleid.apple.com",aud:cfg.APPLE_CLIENT_ID,
      nonce,name:"Do Not Import",email:"do-not-import@example.invalid"
    });
    return Response.json({id_token:msg+"."+sign("RSA-SHA256",Buffer.from(msg),issuer.privateKey).toString("base64url"),refresh_token:randomToken(40)});
  });
  for (let i=0;i<2;i++){
    const flow=await start(cfg);nonce=flow.nonce;
    const r=await fetchPath(cfg,"/auth/callback/apple?code=test-"+i+"&state="+flow.state,flow.cookie);
    assert.equal(r.status,302);
    assert.equal(r.headers.get("location"),destination);
    assert.equal(r.headers.get("referrer-policy"),"no-referrer");
    assert.match(r.headers.get("set-cookie"),/m365s=/);
    assert.doesNotMatch(r.headers.get("set-cookie"),/001\.alpha|example\.invalid/);
  }
  const rows=raw.prepare("SELECT name,sub FROM users WHERE provider='apple'").all();
  assert.equal(rows.length,1);assert.equal(rows[0].name,"User");assert.equal(rows[0].sub,"001.alpha.beta");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM user_identities WHERE provider='apple'").get().n,1);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM apple_login_grants").get().n,1);
});


// Use actual worker routes, fresh test keys and an in-memory database.
function identityService(t) {
  const {raw,DB}=database();
  t.after(()=>raw.close());
  const cfg={...env,DB};
  const sub="001.local.only";
  const model={nonce:null,attempts:0,revocations:0,failRevoke:false};
  const encode=x=>Buffer.from(JSON.stringify(x)).toString("base64url");
  const access=randomToken(48);
  t.mock.method(globalThis,"fetch",async(url,opts)=>{
    assert.equal(opts.redirect,"manual");
    if(url==="https://appleid.apple.com/auth/keys")return Response.json({keys:[key]});
    if(url==="https://appleid.apple.com/auth/revoke"){
      assert.equal(opts.body.get("token"),access);
      model.revocations++;
      return new Response("",{status:model.failRevoke?503:200});
    }
    assert.equal(url,"https://appleid.apple.com/auth/token");
    model.attempts++;
    const iat=Math.floor(Date.now()/1000);
    const msg=encode({kid:key.kid,alg:"RS256"})+"."+encode({
      sub,iat,exp:iat+600,iss:"https://appleid.apple.com",aud:cfg.APPLE_CLIENT_ID,
      nonce:model.nonce,name:"Entry A",email:"unused@example.invalid"
    });
    return Response.json({id_token:msg+"."+sign("RSA-SHA256",Buffer.from(msg),issuer.privateKey).toString("base64url"),refresh_token:access});
  });
  const call=(path,init={})=>W.fetch(new Request(api+path,init),cfg);
  const request=(path,method,cookie,body)=>call(path,{method,headers:{
    cookie,origin:site,"x-requested-with":"m365","content-type":"application/json"
  },...(body?{body:JSON.stringify(body)}:{})});
  const cookieFor=(response,name)=>response.headers.getSetCookie().find(v=>v.startsWith(name+"="))?.split(";")[0];
  const callback=(state,cookie)=>call("/auth/callback/apple?state="+state+"&code="+randomToken(),{headers:{cookie}});
  async function login(back){
    const flow=await start(cfg,back);
    model.nonce=flow.nonce;
    const resp=await callback(flow.state,flow.cookie);
    assert.equal(resp.status,302);
    const session=cookieFor(resp,"m365s");
    assert.ok(session);
    return {session,resp};
  }
  async function attach(session,current=session){
    const r=await request("/api/me/identities/link","POST",session,{provider:"apple",return:site+"/community/"});
    assert.equal(r.status,200);
    const u=new URL((await r.json()).url);
    assert.equal(u.origin,"https://appleid.apple.com");
    model.nonce=u.searchParams.get("nonce");
    const resp=await callback(u.searchParams.get("state"),[current,cookieFor(r,"m365o")].filter(Boolean).join("; "));
    assert.equal(cookieFor(resp,"m365s"),undefined);
    return resp;
  }
  async function member(){
    const id=Number(raw.prepare("INSERT INTO users(provider,sub,name,created) VALUES('google',?,'Display',?)")
      .run(randomToken(),Math.floor(Date.now()/1000)).lastInsertRowid);
    raw.prepare("INSERT INTO user_identities(user_id,provider,sub,created) SELECT id,provider,sub,created FROM users WHERE id=?").run(id);
    return {id,session:"m365s="+await makeSession(cfg,id)};
  }
  const count=table=>raw.prepare("SELECT count(*) n FROM "+table).get().n;
  return {raw,cfg,call,model,request,login,attach,member,cookieFor,count};
}

test("Factory Legends receives a pseudonymous subject only after explicit consent and single-use PKCE redemption", async t=>{
  const {cfg,call,model,login,cookieFor,count}=identityService(t);
  const path="/auth/factory-legends";
  const verifier=randomToken(48),state=randomToken(32);
  const client={client_id:"factory-legends",redirect_uri:"https://factorylegends.com/auth/callback/m365fm"};
  const code_challenge=b64u.enc(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const begin=await call(path+"/authorize?"+new URLSearchParams({
    ...client,state,code_challenge,code_challenge_method:"S256",response_type:"code",ui_locales:"de"
  }));
  assert.equal(begin.status,303);
  const flow=cookieFor(begin,"__Host-m365-factory");
  const guest=await (await fetchPath(cfg,path,flow)).text();
  assert.match(guest,/\/auth\/login\/apple\?return=/);
  assert.doesNotMatch(guest,/value="allow"/);
  const {session,resp}=await login(destination);
  assert.equal(resp.headers.get("location"),destination);
  assert.equal(count("factory_legends_identity"),0);
  assert.equal(model.attempts,1);
  const cookie=flow+"; "+session;
  const page=await (await fetchPath(cfg,path,cookie)).text();
  const proof=page.match(/name="proof" value="([^"]+)"/)?.[1];
  assert(proof);assert.doesNotMatch(page,/001\.local\.only|unused@example\.invalid/);
  const decide=()=>call(path,{method:"POST",headers:{cookie,origin:api},body:new URLSearchParams({decision:"allow",proof})});
  const allow=await decide();assert.equal(allow.status,303);
  const target=new URL(allow.headers.get("location"));
  assert.equal(target.origin+target.pathname,client.redirect_uri);
  assert.equal(target.searchParams.get("state"),state);
  const code=target.searchParams.get("code");
  assert(code);assert.equal((await decide()).status,409);
  const token=key=>call(path+"/token",{method:"POST",body:new URLSearchParams({...client,grant_type:"authorization_code",code,code_verifier:key})});
  assert.equal((await token(randomToken(48))).status,400);
  const answer=await token(verifier);
  assert.equal(answer.status,200);
  const result=await answer.json();
  assert.deepEqual(Object.keys(result).sort(),["aud","iss","sub"]);
  assert.equal(result.aud,"factory-legends");assert.equal(result.iss,api);
  assert.match(result.sub,/^[\w-]{43}$/);
  assert.equal((await token(verifier)).status,400);
  assert.equal(count("factory_legends_identity"),1);
});

test("Apple sign-in from the profile links only the current session. The original sign-in survives removal",async t=>{
  const {raw,request,model,member,attach,count,login}=identityService(t);
  const first=await member(),other=await member();
  assert.equal((await attach(first.session,other.session)).status,400);
  assert.equal(model.attempts,0);
  assert.equal(count("user_identities"),2);
  const linked=await attach(first.session);
  assert.equal(linked.status,302);
  assert.equal(new URL(linked.headers.get("location")).searchParams.get("link"),"ok");
  assert.equal(count("users"),2);
  const apple=raw.prepare("SELECT id,user_id FROM user_identities WHERE provider='apple'").get();
  assert.equal(apple.user_id,first.id);
  const throughApple=await login(site+"/community/");
  assert.equal(Number(throughApple.session.split("=")[1].split(".")[0]),first.id);
  const response=await request("/api/me/identities","GET",throughApple.session);
  const list=await response.json();
  assert.deepEqual(list.identities.map(i=>[i.provider,i.primary]),[["google",true],["apple",false]]);
  assert(!JSON.stringify(list).includes("001.local.only"));
  const remove=await request("/api/me/identities/"+apple.id,"DELETE",first.session);
  assert.equal(remove.status,200);
  assert.deepEqual(await remove.json(),{ok:true});
  assert.equal(model.revocations,1);
  assert.equal(count("apple_login_grants"),0);
  const remaining=raw.prepare("SELECT id,provider FROM user_identities WHERE user_id=?").get(first.id);
  assert.equal(remaining.provider,"google");
  assert.equal((await request("/api/me/identities/"+remaining.id,"DELETE",first.session)).status,400);
  assert.equal(count("user_identities"),2);
});

test("Two profiles stay distinct until the owner confirms. The Apple grant follows the completed merge, then is revoked",async t=>{
  const {raw,request,model,member,attach,login,cookieFor,count}=identityService(t);
  const google=await member();
  const first=await login(site+"/community/");
  assert.notEqual(first.session,google.session);
  const appleId=raw.prepare("SELECT id FROM users WHERE provider='apple'").get().id;
  assert.notEqual(appleId,google.id);
  const link=await attach(google.session);
  assert.equal(new URL(link.headers.get("location")).searchParams.get("link"),"merge");
  assert.equal(raw.prepare("SELECT user_id FROM user_identities WHERE provider='apple'").get().user_id,appleId);
  const proof=cookieFor(link,"m365m");assert.ok(proof);
  const cookie=google.session+"; "+proof;
  const summary=await (await request("/api/me/merge","GET",cookie)).json();
  assert.ok(summary.pending && summary.fresh);
  const cancel=await request("/api/me/merge","POST",cookie,{confirm:false});
  assert.equal(cancel.status,400);
  assert.equal(raw.prepare("SELECT user_id FROM user_identities WHERE provider='apple'").get().user_id,appleId);
  const confirm=await request("/api/me/merge","POST",cookie,{confirm:true});
  assert.equal(confirm.status,200);
  assert.equal(raw.prepare("SELECT merged_into FROM users WHERE id=?").get(appleId).merged_into,google.id);
  assert.equal(raw.prepare("SELECT user_id FROM user_identities WHERE provider='apple'").get().user_id,google.id);
  assert.equal(count("apple_login_grants"),1);
  const result=await request("/api/me","DELETE",google.session);
  assert.equal(result.status,200);assert.deepEqual(await result.json(),{ok:true});
  assert.equal(model.revocations,1);
  assert.equal(count("users"),0);assert.equal(count("user_identities"),0);
  assert.equal(count("apple_login_grants"),0);
});

test("Removing a local account works during an Apple outage, with explicit manual revocation advice",async t=>{
  const {raw,request,model,login,count}=identityService(t);
  const {session}=await login(site+"/community/");
  const id=raw.prepare("SELECT id FROM user_identities WHERE provider='apple'").get().id;
  const blocked=await request("/api/me/identities/"+id,"DELETE",session);
  assert.equal(blocked.status,400);assert.equal((await blocked.json()).error,"last");
  assert.equal(model.revocations,0);assert.equal(count("apple_login_grants"),1);
  model.failRevoke=true;
  const result=await request("/api/me","DELETE",session);
  assert.equal(result.status,200);
  assert.deepEqual(await result.json(),{ok:true,apple_manual_revoke:true});
  assert.equal(model.revocations,1);assert.equal(count("apple_login_grants"),0);
  assert.equal(count("users"),0);assert.equal(count("user_identities"),0);
});

test("Apple grant migration is repeatable before and after the first login",async t=>{
  const script=readFileSync(new URL("../migrations/0068_apple_login_grants.sql",import.meta.url),"utf8");
  const { rememberApple }=await import("../src/apple_login.js");
  for(const migrated of [false,true]){
    const {raw,DB}=database();
    t.after(()=>raw.close());
    if(!migrated)raw.exec("DROP TABLE apple_login_grants");
    await rememberApple({DB},{ref:"test-reference",sealed:"first"});
    raw.exec(script);
    raw.exec(script);
    const value=()=>raw.prepare("SELECT sealed FROM apple_login_grants WHERE ref=?").get("test-reference").sealed;
    assert.equal(value(),"first");
    await rememberApple({DB},{ref:"test-reference",sealed:"updated"});
    assert.equal(value(),"updated");
    assert.equal(raw.prepare("SELECT count(*) n FROM apple_login_grants").get().n,1);
  }
});
