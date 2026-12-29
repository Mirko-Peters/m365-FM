import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { handleProfiles, refreshProfilesExport } from "../src/profiles.js";
import { providerInvitations } from "../src/provider_invites.js";
import { directoryItems, ensureDirectoryCols, handleDirectory } from "../src/directory.js";
import { makeSession, sha256hex } from "../src/util.js";
import worker from "../src/index.js";

const route = "/api/org/provider/", root = route + "profile";
const valid = { name:"Beispiel GmbH", website:"https://beispiel.de/", tagline:"Wir helfen bei der Migration.",
  about:"Leistungen aus Hamburg", country:"DE", size:"11-50", services:["migration","training"], products:["m365","teams"],
  clients:["medium"], delivery:["online"], languages:["en","de"], regions:"DACH", contact:"https://www.beispiel.de/kontakt" };
function setup(t) {
  const raw = new DatabaseSync(":memory:"), dir = new URL("../migrations/",import.meta.url);
  raw.exec("PRAGMA foreign_keys=ON");
  for (const f of readdirSync(dir).filter(f => f.endsWith(".sql")).sort()) raw.exec(readFileSync(new URL(f,dir),"utf8"));
  const db = {
    prepare(sql) {
      let args = [];
      return {
        bind(...a) { args = a; return this; },
        all: async () => ({results:raw.prepare(sql).all(...args)}),
        first: async () => raw.prepare(sql).get(...args) ?? null,
        run: async () => {
          const r = raw.prepare(sql).run(...args);
          return {meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}};
        },
      };
    },
    async batch(stmts) {
      const results=[];
      raw.exec("BEGIN");
      try { for (const s of stmts) results.push(await s.run()); raw.exec("COMMIT"); return results; }
      catch (e) { raw.exec("ROLLBACK"); throw e; }
    },
  };
  const registry = [{id:"beispiel",type:"org",name:"Beispiel",web:"https://www.beispiel.de/"}];
  const old = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (!["https://site.test/entities-src.json", "https://site.test/entities.json"].includes(url))
      throw new Error("Unmocked network request");
    return Response.json({entities:registry});
  };
  t.after(() => { globalThis.fetch=old; raw.close(); });
  const mails=[], env={ DB:db, SITE:"https://site.test", API:"https://api.test", SESSION_SECRET:"example",
    MAIL_FROM:"Example <test@example.test>", EMAIL:{send:async m => { mails.push(m);return {messageId:"mock"}; }} };
  raw.exec("INSERT INTO orgs(id,handle,name,website,public,created) VALUES(5,'beispiel','Firma','https://beispiel.de/',1,1)");
  raw.exec("INSERT INTO org_entity(org_id,eid,confirmed) VALUES(5,'beispiel',1)");
  for (const [index,role] of ["owner","admin","editor","member","member","admin","owner"].entries()) {
    const uid = index+1;
    raw.prepare("INSERT INTO users(id,provider,sub,name,created) VALUES(?,'google',?,?,1)").run(uid,"sub"+uid,"Name"+uid);
    if (uid !== 5) raw.prepare("INSERT INTO org_members(org_id,user_id,role,status,created) VALUES(5,?,?,?,1)").run(uid,role,uid===6?"pending":"active");
  }
  raw.exec("UPDATE users SET banned=1 WHERE id=7");
  const call = async (p,uid=1,b,method) => {
    const u = new URL(p,env.API);
    const req = new Request(u,{method:method??(b===undefined?"GET":"POST"),...(b===undefined?{}:{body:JSON.stringify(b)})});
    const r = await handleProfiles(env,req,u,u.pathname,uid ? {id:uid}:null,
      (data,status=200,headers={})=>Response.json(data,{status,headers}));
    if (p.startsWith(route)) assert.match(r.headers.get("cache-control"),/private, no-store/);
    return { status:r.status, ...await r.json() };
  };
  const get = (uid=1) => call(root+"?handle=beispiel",uid);
  const post = (state,action,values,uid=1,consent=false) => call(root,uid,{handle:"beispiel",revision:state.revision,etag:state.etag,action,values,confirm_public:consent});
  const verify = (email="team@beispiel.de",uid=1) => call(route+"verify",uid,{handle:"beispiel",lang:"de",email});
  const confirm = (token,uid=1) => call(route+"confirm",uid,{handle:"beispiel",token});
  const token = () => mails.at(-1).text.match(/#verify=([\w-]+)/)[1];
  return {raw,db,env,registry,mails,call,get,post,verify,confirm,token};
}

test("the Community account can retrieve its own company suggestions through the Worker router", async t => {
  const {env,registry}=setup(t);
  registry.push({id:"unpaired",type:"org",name:"Firma"});
  const suggest=async uid=>worker.fetch(new Request(env.API+"/api/entity/suggest",{
    headers:uid?{cookie:"m365s="+await makeSession(env,uid)}:{}
  }),env,{waitUntil(){}});
  assert.equal((await suggest()).status,401);
  const owner=await suggest(1);
  assert.equal(owner.status,200);
  assert.deepEqual((await owner.json()).suggestions.map(x=>x.eid),["unpaired"]);
  assert.deepEqual((await (await suggest(6)).json()).suggestions,[]);
});

test("login, active roles, firm scope and public consent are separate checks", async t => {
  const {raw,get,call,post,verify} = setup(t);
  assert.equal((await get(null)).status,401);
  for (const i of [1,2,3]) assert.equal((await get(i)).status,200);
  for (const i of [4,5,6,7]) assert.equal((await get(i)).status,403);
  assert.equal((await call(root+"?handle=other")).status,403);
  assert.equal((await call(root,1,null)).status,400);
  assert.equal((await call(route+"confirm?handle=beispiel")).status,405);
  const state = await get();
  assert.equal((await post(state,"publish",valid)).error,"confirm_required");
  assert.equal((await post(state,"hide",null,3,true)).status,403);
  assert.equal((await post(state,"publish",valid,3,true)).status,403);
  assert.equal((await verify("editor@beispiel.de",3)).status,403);
  raw.exec("UPDATE orgs SET unclaimed=1");
  assert.equal((await get()).status,403);
  assert.equal((await post(state,"draft",valid)).status,403);
});

test("shared drafts and unsaved data stay out of public APIs, preserving locations and unrelated fields", async t => {
  const {raw,env,call,get,post} = setup(t);
  raw.exec("INSERT INTO org_locations(org_id,label,city,public) VALUES(5,'Alt','Bremen',1)");
  raw.exec("INSERT INTO org_industry(org_id,eid) VALUES(5,'finance')");
  const state=await get();
  const saved=await post(state,"draft",{...valid,about:"entwurf-vertraulich",secret:"nur-privat",domain_verified:true},3);
  assert.equal(saved.revision,1);
  assert.equal(saved.draft.secret,undefined);
  assert.equal(saved.draft.domain_verified,undefined);
  assert.equal((await get(2)).draft.about,"entwurf-vertraulich");
  assert.equal((await call("/api/org/beispiel",0)).org.provider,undefined);
  assert.doesNotMatch(JSON.stringify(await refreshProfilesExport(env)),/entwurf-vertraulich|nur-privat|draft|token_hash/);
  const pub=await post(saved,"publish",valid,2,true);
  assert.equal(pub.draft,null);
  assert.equal(pub.public,true);
  assert.equal(pub.profile.name,valid.name);
  const exported=await refreshProfilesExport(env), o=exported.orgs[0];
  assert.deepEqual(o.provider.services,valid.services);
  assert.deepEqual(o.provider.languages,["de","en"]);
  assert.equal(o.provider.regions,"DACH");
  assert.equal(o.provider.contact,valid.contact);
  assert.equal(o.provider.domain_verified,false);
  assert.equal(o.locations[0].city,"Bremen");
  assert.equal(raw.prepare("SELECT eid FROM org_industry").get().eid,"finance");
  const draft=await post(pub,"draft",{about:"noch-geheim"});
  assert.equal((await call("/api/org/beispiel",0)).org.about,valid.about);
  assert.doesNotMatch(JSON.stringify(await refreshProfilesExport(env)),/noch-geheim|draft|mutation|etag/);
  assert.equal((await post(draft,"hide")).error,"confirm_required");
  const hidden=await post(draft,"hide",null,1,true);
  assert.equal(hidden.public,false);
  assert.equal(hidden.stale,false);
  assert.equal(hidden.draft.about,"noch-geheim");
  assert.equal((await call("/api/org/beispiel",0)).status,404);
  assert.deepEqual((await refreshProfilesExport(env)).orgs,[]);
  assert.equal((await call("/api/org",3,{handle:"beispiel",name:"Firma",public:true})).status,403);
  assert.equal((await post(hidden,"discard")).draft,null);
});

test("answer allowlist, HTTPS same-site contact and required fields",async t=>{
  const {get,post}=setup(t),state=await get();
  for (const [key,x,error] of [
    ["name","A","required"],["tagline","  ","required"],["about","a".repeat(1501),"bad_text"],
    ["size",false,"bad_size"],["size","large","bad_size"],["country",{},"bad_text"],
    ["services",["sneaky"],"bad_choice"],["clients",[],"required"],["products","m365","bad_choice"],
    ["languages",["de","xx"],"bad_choice"],["delivery",[],"required"],
    ["website","javascript:alert(1)","bad_url"],["contact","https://beispiel.de.evil.test/","bad_contact"],
    ["contact","https://beispiel.de/?token=privat","bad_contact"],["contact","https://user@beispiel.de/","bad_url"],
  ]) {
    const bad=await post(state,"publish",{...valid,[key]:x},1,true);
    assert.deepEqual([bad.status,bad.error,bad.field],[422,error,key]);
  }
  const ok=await post(state,"draft",{name:"<Firma> https://invalid.example",languages:["en","en"]});
  assert.equal(ok.draft.name,"Firma");
  assert.deepEqual(ok.draft.languages,["en"]);
});

test("concurrent team changes and external profile edits cannot silently replace each other",async t=>{
  const {raw,get,post,db}=setup(t),state=await get();
  const draft=await post(state,"draft",valid);
  assert.equal((await post(state,"draft",{name:"Zweite Person"},2)).error,"conflict");
  raw.exec("UPDATE orgs SET name='Extern'");
  assert.equal((await post(draft,"publish",valid,1,true)).error,"conflict");
  const latest=await get();
  assert.equal(latest.stale,true);
  assert.equal((await post(latest,"publish",valid,1,true)).error,"stale_draft");
  const fresh=await post(latest,"discard");
  assert.equal(fresh.profile.name,"Extern");
  const batch=db.batch.bind(db);
  db.batch=async ops=>{raw.exec("UPDATE org_provider SET revision=revision+1");return batch(ops);};
  assert.equal((await post(fresh,"publish",valid,1,true)).error,"conflict");
  assert.equal(raw.prepare("SELECT name FROM orgs").get().name,"Extern");
  db.batch=async ops=>{raw.exec("DELETE FROM org_members WHERE user_id=1");return batch(ops);};
  assert.equal((await post(await get(),"publish",valid,1,true)).error,"conflict");
  assert.equal(raw.prepare("SELECT name FROM orgs").get().name,"Extern");
});

test("a new-company request never overwrites an existing handle and unconfirmed links cannot publish",async t=>{
  const {get,post,call,raw}=setup(t);
  assert.equal((await call("/api/org",1,{handle:"beispiel",create_only:true,name:"Neu"})).error,"handle_taken");
  raw.exec("UPDATE org_entity SET confirmed=0");
  assert.equal((await post(await get(),"publish",valid,1,true)).error,"not_linked");
  assert.equal((await post(await get(),"draft",valid)).status,200);
  assert.equal(raw.prepare("SELECT name FROM orgs").get().name,"Firma");
});

test("owner proves a domain with the same account, one-time fragment and no address in storage or export",async t=>{
  const {raw,get,env,mails,token,verify,confirm}=setup(t);
  assert.equal((await get()).verify_domain,"beispiel.de");
  assert.equal((await verify("someone@gmail.com")).error,"free_mail");
  assert.equal((await verify("foreign@beispiel.de.evil.test")).error,"domain_mismatch");
  assert.equal((await verify("team@beispiel.de")).mask,"t***@beispiel.de");
  assert.equal(mails.length,1);
  assert.match(mails[0].text,/https:\/\/site\.test\/de\/anbieter\/\?company=beispiel#verify=/);
  assert.doesNotMatch(mails[0].html,/M365Con/);
  const once=token();
  const stored=raw.prepare("SELECT * FROM org_provider_check").get();
  assert.equal(stored.token_hash,await sha256hex(once));
  assert.ok(stored.expires-Math.floor(Date.now()/1000)>86360);
  assert.ok(!JSON.stringify(stored).includes(once));
  assert.ok(!JSON.stringify(stored).includes("team@"));
  assert.equal((await confirm(once,2)).error,"invalid_token");
  assert.equal((await confirm(once,3)).status,403);
  assert.equal((await confirm(once.slice(1))).error,"invalid_token");
  assert.equal((await get()).domain_verified,false);
  assert.equal((await confirm(once)).ok,true);
  assert.equal((await confirm(once)).error,"invalid_token");
  assert.equal((await verify()).error,"already_verified");
  assert.equal(raw.prepare("SELECT token_hash FROM org_provider_check").get().token_hash,"");
  assert.equal((await get(3)).domain_verified,true);
  const out=await refreshProfilesExport(env);
  assert.deepEqual(out.orgs[0].provider,{domain_verified:true});
  assert.doesNotMatch(JSON.stringify(out),/token_hash|confirmed_at|team@/);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM entity_claims").get().n,0);
  raw.exec("UPDATE org_members SET role='member' WHERE user_id=1");
  assert.equal((await get(2)).domain_verified,false);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider_check").get().n,0);
});

test("publishing normalised URLs preserves domain proof and revoking a manager refreshes public output",async t=>{
  const {raw,get,post,verify,token,confirm}=setup(t);
  raw.exec("UPDATE orgs SET website='https://beispiel.de'");
  await verify();
  assert.equal((await confirm(token())).ok,true);
  const saved=await post(await get(),"publish",{...valid,services:["events","media","software"],clients:["professionals"]},1,true);
  assert.equal(saved.domain_verified,true);
  assert.equal((await get()).domain_verified,true);
  raw.exec("CREATE TABLE public_changes (org_id INTEGER); CREATE TRIGGER count_public AFTER UPDATE ON orgs BEGIN INSERT INTO public_changes VALUES (NEW.id); END");
  raw.exec("DELETE FROM org_members WHERE user_id=1 AND org_id=5");
  assert.equal((await get(2)).domain_verified,false);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM public_changes WHERE org_id=5").get().n,1);
});

test("source, website, expiry, identity, revoked and high-use shared domains are rechecked",async t=>{
  const {raw,get,verify,token,confirm,registry,mails}=setup(t);
  await verify();
  const first=token();
  registry[0].web="https://anders.de";
  assert.equal((await confirm(first)).error,"review");
  assert.equal((await verify()).error,"review");
  registry[0].web=valid.website;
  raw.exec("UPDATE org_provider_check SET expires=1");
  assert.equal((await confirm(first)).error,"invalid_token");
  await verify();
  const second=token();
  assert.notEqual(first,second);
  assert.equal((await confirm(first)).error,"invalid_token");
  raw.exec("INSERT INTO entity_claims(eid,user_id,status,via,created,verified_via) VALUES('beispiel',1,'rejected','manual',1,'revoked')");
  assert.equal((await confirm(second)).error,"review");
  raw.exec("DELETE FROM entity_claims");
  for (let i=0;i<30;i++) registry.push({...registry[0],id:"another-"+i});
  assert.equal((await confirm(second)).error,"review");
  registry.splice(1);
  raw.exec("UPDATE orgs SET website='https://freier-eintrag.de/'");
  assert.equal((await get()).verify_domain,"");
  assert.equal((await verify("admin@freier-eintrag.de")).error,"review");
  raw.exec("UPDATE orgs SET website='https://beispiel.de/'");
  assert.equal((await confirm(second)).error,"invalid_token");
  assert.equal(mails.length,2);
  registry.length=0;
  assert.equal((await verify()).status,503);
  assert.equal((await get()).verification_unavailable,true);
});

test("a new link replaces the previous one, request caps and send failure leave no usable failed token",async t=>{
  const {raw,verify,confirm,token,env,mails}=setup(t);
  await verify();
  const first=token();
  await verify();
  assert.equal((await confirm(first)).error,"invalid_token");
  env.EMAIL.send=async()=>{throw new Error("unavailable");};
  assert.equal((await verify()).error,"mail_failed");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider_check").get().n,0);
  assert.equal((await verify()).status,429);
  assert.equal(mails.length,2);
  delete env.EMAIL;
  assert.equal((await verify()).error,"mail_off");
});

test("reassignment and removal clear verification, public answers and old drafts as appropriate", async t=>{
  const {raw,get,env,post,verify,token,confirm}=setup(t);
  await post(await get(),"publish",valid,1,true);
  await verify();
  await confirm(token());
  assert.equal((await get()).domain_verified,true);
  raw.exec("UPDATE org_entity SET eid='neu'");
  assert.equal((await get()).domain_verified,false);
  assert.equal((await get()).published,null);
  assert.equal((await refreshProfilesExport(env)).orgs[0].provider,undefined);
  await post(await get(),"draft",{...valid,about:"intern"});
  raw.exec("UPDATE orgs SET unclaimed=1");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider").get().n,0);
  assert.equal((await get()).status,403);
});

test("static domain bindings require the exact handle and confirmed entity, including listings with a media type", async t=>{
  const {raw,call}=setup(t);
  raw.exec("UPDATE orgs SET handle='m365fm', website='https://www.m365.fm/'");
  const check=()=>call(root+"?handle=m365fm",1);
  assert.equal((await check()).verify_domain,"");
  raw.exec("UPDATE org_entity SET eid='m365fm'");
  assert.equal((await check()).verify_domain,"m365.fm");
  raw.exec("UPDATE orgs SET website='https://freier-eintrag.de/'");
  assert.equal((await check()).verify_domain,"");
});

test("a new directory firm can verify its reviewed domain before the next static entity export",async t=>{
  const {raw,call}=setup(t);
  raw.exec("UPDATE orgs SET handle='nemoura', website='https://nemoura.com/'");
  const check=()=>call(root+"?handle=nemoura",1);
  assert.equal((await check()).verify_domain,"");
  raw.exec("UPDATE org_entity SET eid='nemoura', confirmed=1");
  assert.equal((await check()).verify_domain,"nemoura.com");
  raw.exec("UPDATE orgs SET website='https://example.org/'");
  assert.equal((await check()).verify_domain,"");
  raw.exec("UPDATE orgs SET website='https://nemoura.com/'; UPDATE org_entity SET confirmed=0");
  assert.equal((await check()).verify_domain,"");
});

test("the provider migration can be retried on an active database without losing rows",async t=>{
  const {raw,get,post,verify}=setup(t);
  await post(await get(),"draft",valid);
  await verify();
  raw.exec(readFileSync(new URL("../migrations/0069_provider_profiles.sql",import.meta.url),"utf8"));
  assert.equal((await get()).draft.name,valid.name);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider_check").get().n,1);
  raw.exec("DELETE FROM users WHERE id=1");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider_check").get().n,0);
  raw.exec("DELETE FROM orgs WHERE id=5");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider").get().n,0);
});


test("provider search exposes active public firms and the names of unpaired entities, never private memberships", async t=>{
  const {call,registry,raw}=setup(t);
  registry.push({id:"beratung",type:"org",name:"Beratung"},{id:"person",type:"person",name:"Beispiel"});
  const url="/api/orgs/search?provider=1&q=be";
  assert.equal((await call(url,null)).status,401);
  const hits=await call(url);
  assert.deepEqual(hits.items,[{name:"Firma",handle:"beispiel",eid:"beispiel"}]);
  assert.deepEqual(hits.entities,[{name:"Beratung",eid:"beratung"}]);
  raw.exec("UPDATE orgs SET public=0");
  assert.deepEqual((await call("/api/orgs/search?provider=1&eid=beispiel")).items,[]);
});

function invitations(t) {
  const {raw,env,mails}=setup(t);
  const addr=raw.prepare("INSERT INTO mail_addr(user_id,email,verified,created) VALUES(?,?,?,1)");
  addr.run(1,"account@example.test",1);addr.run(2,"admin@example.test",1);
  addr.run(3,"other@example.test",1);addr.run(4,"unverified@example.test",0);addr.run(5,"declined@example.test",1);
  addr.run(6,"blocked@example.test",1);addr.run(7,"banned@example.test",1);
  raw.exec("INSERT INTO mail_prefs(user_id,kind,on_) VALUES(5,'weekly',0)");
  raw.exec("INSERT INTO invite_block(email,created) VALUES('blocked@example.test',1)");
  const add=raw.prepare("INSERT INTO orgs(id,handle,name,public,unclaimed,created) VALUES(?,?,?,?,?,1)");
  const own=raw.prepare("INSERT INTO org_members(org_id,user_id,role,status,created) VALUES(?,?,'owner','active',1)");
  for (const [id,uid] of [[6,1],[7,3],[8,4],[9,5],[10,6],[11,7],[12,3],[13,3]]) {
    add.run(id,"org"+id,"Company "+id,id===12?0:1,id===13?1:0); own.run(id,uid);
  }
  // Verified admin addresses are not invitation recipients.
  raw.exec("UPDATE users SET lang='de' WHERE id=1");
  const admin={id:1,admin:true};
  const action=(body,user=admin,token=false)=>providerInvitations(env,
    new Request("https://api.test/api/admin/provider-invitations",body?{method:"POST",body:JSON.stringify(body)}:{}),
    user,(v,status=200,headers)=>({status,headers,...v}),token);
  const site=(ok=true,status=200)=>{globalThis.fetch=async (url,opts)=>{
    assert.match(url,/^https:\/\/site\.test\/(de\/anbieter|providers)\/$/);
    assert.equal(opts.redirect,"manual");
    assert.equal(opts.cache,"no-store");
    return new Response(ok?'<div id="provider-portal"></div>':"<html>not online</html>",
      {status,headers:status===302?{Location:"https://site.test/moved/"}:{}});
  };};
  site();
  return {raw,env,mails,action,site,admin};
}
const choose=(r)=>({selection:r.groups.map(g=>g.id),confirm_send:true});

test("invitations require an interactive admin and exact reviewed selection, suppress opt-outs and deduplicate all firms per mailbox",async t=>{
  const {raw,env,mails,action,admin}=invitations(t);
  assert.equal((await action(null,{id:1})).status,403);
  assert.equal((await action(null,admin,true)).status,403);
  const preview=await action();
  assert.equal(preview.headers["cache-control"],"private, no-store");
  assert.equal(preview.total,7);
  assert.equal(preview.eligible,3);
  assert.equal(preview.groups.length,2);
  assert.deepEqual(preview.groups[0].names,["Firma","Company 6"]);
  assert.match(preview.groups[0].mail.url,/de\/anbieter\/$/);
  assert.doesNotMatch(JSON.stringify(preview),/@example\.test/);
  assert.equal(mails.length,0);
  assert.equal((await action({selection:choose(preview).selection})).status,400);
  assert.equal((await action({selection:["invalid"],confirm_send:true})).status,409);
  assert.equal((await action({...choose(preview),selection:[preview.groups[1].id,preview.groups[1].id]})).status,409);
  assert.equal(mails.length,0);
  const result=await action({...choose(preview),to:"someone@example.test"});
  assert.equal(result.sent,2);
  assert.equal(result.companies,3);
  assert.deepEqual(mails.map(m=>m.to),["account@example.test","other@example.test"]);
  assert.match(mails[0].text,/kostenlos/);
  for (const mail of mails) {
    assert.ok(mail.headers["List-Unsubscribe"].includes("/api/mail/unsub?t="));
    assert.equal(mail.headers["List-Unsubscribe-Post"],"List-Unsubscribe=One-Click");
    assert.doesNotMatch(mail.text,/M365Con|#verify|claimverify|@example\.test/);
  }
  assert.equal((await action(choose(preview))).status,409);
  assert.equal((await action()).eligible,0);
  const audit=raw.prepare("SELECT * FROM org_provider_invitation").all();
  assert.equal(audit.length,2);
  assert.doesNotMatch(JSON.stringify(audit),/@example\.test|Company|Firma/);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM mail_outbox").get().n,0);
  assert.equal((await env.DB.prepare("SELECT COUNT(*) n FROM org_provider_invitation WHERE status='sent'").first()).n,2);
});

test("invitations fail closed when the portal is unavailable, an owner opts out, an address changes or staging suppresses mail",async t=>{
  const {raw,env,mails,action,site}=invitations(t);
  const selection=choose(await action());
  site(false);
  assert.equal((await action(selection)).error,"portal_offline");
  site(true,302);
  assert.equal((await action(selection)).error,"portal_offline");
  site();
  raw.exec("INSERT INTO mail_prefs(user_id,kind,on_) VALUES(1,'provider_invite',0)");
  assert.equal((await action(selection)).error,"conflict");
  assert.equal((await action()).eligible,1);
  raw.exec("DELETE FROM mail_prefs WHERE user_id=1");
  raw.exec("UPDATE mail_addr SET email='new@example.test' WHERE user_id=1");
  assert.equal((await action(selection)).error,"conflict");
  delete env.EMAIL;
  assert.equal((await action(choose(await action()))).error,"mail_off");
  assert.equal(mails.length,0);
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider_invitation").get().n,0);
});

test("an ambiguous delivery cannot cause duplicates and inactive ownership blocks delivery after preview",async t=>{
  const {raw,env,action}=invitations(t);
  const one=await action();
  const choice={selection:[one.groups[0].id],confirm_send:true};
  let attempts=0;
  env.EMAIL.send=async()=>{attempts++;throw new Error("transport");};
  const res=await Promise.all([action(choice),action(choice)]);
  assert.equal(attempts,1);
  assert.ok(res.some(r=>r.unconfirmed===1));
  assert.equal(raw.prepare("SELECT status FROM org_provider_invitation").get().status,"unconfirmed");
  assert.equal((await action(choice)).error,"conflict");
  const other=choose(await action());
  raw.exec("DELETE FROM org_members WHERE user_id=3");
  assert.equal((await action(other)).error,"conflict");
  assert.equal(attempts,1);
});


test("preview returns the exact normalised publish values without creating a draft or changing a public profile",async t=>{
  const {raw,get,post}=setup(t);
  const state=await get();
  const values={...valid,name:"  Neue   Firma   ",website:"https://beispiel.de",about:"Text https://beispiel.de/geheim"};
  const preview=await post(state,"preview",values);
  assert.equal(preview.status,200);
  assert.equal(preview.values.name,"Neue Firma");
  assert.equal(preview.values.website,"https://beispiel.de/");
  assert.equal(preview.values.about,"Text");
  assert.equal(raw.prepare("SELECT COUNT(*) n FROM org_provider").get().n,0);
  assert.equal((await get()).profile.name,"Firma");
  const released=await post(state,"publish",preview.values,1,true);
  assert.deepEqual({...released.profile,...released.published},preview.values);
});


test("company search accepts names typed without accents and in decomposed form",async t=>{
  const {env,raw}=setup(t);
  await ensureDirectoryCols(env.DB);
  raw.exec("UPDATE orgs SET name='Némoura'");
  const results=q=>directoryItems(env,{type:"company",q});
  for (const q of ["Némoura","nemoura","NE\u0301MOURA"]) {
    assert.deepEqual((await results(q)).map(i=>i.name),["Némoura"]);
  }
  assert.deepEqual(await results("\u0301"),[]);
  assert.deepEqual(await results("nemourax"),[]);
  raw.exec("UPDATE orgs SET public=0");
  assert.deepEqual(await results("nemoura"),[]);
});

test("public directory filters see released services and languages only, including after a draft, unlink and withdrawal",async t=>{
  const {env,get,post,raw}=setup(t);
  const hits=(q,lang,mode)=>directoryItems(env,{type:"company",q,lang,mode});
  const first=await post(await get(),"draft",{...valid,regions:"not public"});
  assert.equal((await hits("Teams Schulung","de")).length,0);
  const released=await post(first,"publish",valid,1,true);
  const result=await hits("Teams Schulung","de","online");
  assert.equal(result.length,1);
  assert.match(result[0].provider.summary[0],/Schulungen/);
  assert.deepEqual(result[0].provider.languages,["de","en"]);
  assert.equal((await hits("teams training","fr")).length,0);
  assert.equal((await hits("teams training","en","onsite")).length,0);
  assert.equal((await hits("teams training","en")).length,1);
  assert.equal((await hits("DACH")).length,1);
  const next=await post(released,"draft",{regions:"nur intern",languages:["fr"],services:["consulting"]});
  assert.equal((await hits("nur intern")).length,0);
  assert.equal((await hits("Beratung","fr")).length,0);
  const url=new URL("https://api.test/api/directory?facets=1");
  const response=await handleDirectory(env,new Request(url),url,v=>v);
  assert.deepEqual(response.facets.lang,["de","en"]);
  assert.doesNotMatch(JSON.stringify(response),/nur intern|draft|internal|@beispiel|token_hash|contact/);
  await post(next,"hide",null,1,true);
  assert.equal((await hits("Teams")).length,0);
  raw.exec("UPDATE orgs SET public=1");
  raw.exec("DELETE FROM org_entity");
  assert.equal((await hits("Teams")).length,0);
});
