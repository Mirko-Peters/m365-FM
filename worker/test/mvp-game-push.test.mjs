import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {gameDb} from './mvp-game-db.mjs';
import {b64u} from '../src/util.js';
import {today} from '../mvpgame/public/firm.js';
import {LANGS,home,game} from '../mvpgame/public/lang.js';
import {preference,turnReminder,dailyReminder,prunePush,validEndpoint,present} from '../mvpgame/notifications.js';
import {gameManifest} from '../mvpgame/manifest.js';
import {notices} from '../mvpgame/notices.js';

const endpoint='https://fcm.googleapis.com/fcm/send/no-device-test-abcdefghijklmnop';
const raw=async key=>b64u.enc(await crypto.subtle.exportKey('raw',key));
async function setup(t){
 const DB=gameDb();t.after(()=>DB.raw.close());
 const d=DB.raw;
 d.exec(`INSERT INTO users(id,name) VALUES(1,'Cloud Company'),(2,'Workshop');
 INSERT INTO mvp_game_players(pid,user_id,rev,state,touched)
 VALUES ('p1',1,10,'{"room":"ABCD23"}',1),('p2',2,11,'{"room":"ABCD23"}',1);
 INSERT INTO mvp_game_rooms(code,host,guest,rev,data,expires) VALUES('ABCD23','p1','p2',9,'{}',2147483000);`);
 const sign=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const env={DB,VAPID_PUBLIC:await raw(sign.publicKey),VAPID_SUBJECT:'mailto:test@example.org',
   VAPID_PRIVATE_JWK:JSON.stringify(await crypto.subtle.exportKey('jwk',sign.privateKey))};
 const sub=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
 const subscription={endpoint,keys:{p256dh:await raw(sub.publicKey),auth:b64u.enc(crypto.getRandomValues(new Uint8Array(16)))}};
 const save=(flags={},uid=1)=>preference(env,uid,{type:'pushSave',subscription,lang:'de',turns:false,daily:false,...flags});
 const status=(uid=1)=>preference(env,uid,{type:'pushStatus',subscription});
 const row=d.prepare('SELECT * FROM mvp_game_rooms').get();
 const room=(data={})=>({...row,data:JSON.stringify({teams:[{},{}],rounds:[],pending:[null,null],...data})});
 return {env,d,save,subscription,status,room};
}
test('The game only accepts HTTPS Web Push endpoints from supported browser services and real P-256 public keys',async t=>{
 const {save,subscription}=await setup(t);
 const token='abcDEFGHIJKLMNOPQrstUVWxyz_2-3';
 for(const host of [endpoint,'https://fcm.googleapis.com/wp/'+token,'https://updates.push.services.mozilla.com/wpush/v2/'+token,
    'https://web.push.apple.com/'+token,'https://wns2-hk2p.notify.windows.com/w/?token='+token]){
   assert.equal(validEndpoint(host),true,host);
 }
 for(const url of ['https://example.com/',endpoint+'?url=','http://fcm.googleapis.com/wp/'+token,endpoint+'#hash',
    endpoint.replace('googleapis.com','googleapis.com.example.org'),endpoint.replace('fcm.','name@fcm.'),
    endpoint.replace('.com/', '.com:8000/'),'https://web.push.apple.com/../'+token,'https://fcm.googleapis.com/other/'+token,undefined]){
   assert.equal(validEndpoint(url),false,url);
   await assert.rejects(save({subscription:{...subscription,endpoint:url},daily:true}),/Push/);
 }
 await assert.rejects(save({subscription:{endpoint,keys:{...subscription.keys,p256dh:'x'.repeat(87)}}}),/Push/);
 await assert.rejects(save({daily:'yes'}),/Push/);
 await assert.rejects(save({lang:'constructor'}),/Push/);
});
test('Daily bonus reminders are off by default, encrypted on the wire, and claimed only once for missed UTC logins',async t=>{
 const {env,d,save,status}=await setup(t);
 let count=0;
 const none=async()=>{throw Error('Unexpected external send');};
 assert.deepEqual(await status(),{daily:false,turns:false});
 assert.equal((await dailyReminder(env,none)).due,0);
 await save({daily:true});
 d.prepare("UPDATE mvp_game_players SET state=json_set(state,'$.daily.day',?)").run(today());
 assert.equal((await dailyReminder(env,none)).due,0);
 d.prepare("UPDATE mvp_game_players SET state=json_set(state,'$.daily.day',?)").run(today()-1);
 const original=globalThis.fetch;
 t.after(()=>{globalThis.fetch=original;});
 globalThis.fetch=async(url,init)=>{
  count++;assert.equal(url,endpoint);assert.equal(init.redirect,'manual');
  assert.equal(init.headers['content-encoding'],'aes128gcm');assert.match(init.headers.authorization,/^vapid t=/);
  assert.ok(init.body.length>100);assert.ok(!new TextDecoder().decode(init.body).includes('Tagesbonus'));
  return new Response(null,{status:201});
 };
 const results=await Promise.all([dailyReminder(env),dailyReminder(env)]);
 assert.equal(count,1);assert.equal(results[0].sent+results[1].sent,1);
 assert.deepEqual(await status(),{daily:true,turns:false});
 await save();
 assert.equal(d.prepare('SELECT COUNT(*) n FROM mvp_game_push').get().n,0);
});
test('Only notify the other subscribed player after a reveal. Ignore current tabs, private submissions, stale revisions and repeated sends',async t=>{
 const {env,d,save,room}=await setup(t);
 const sent=[],send=async(e,s,p,o)=>{sent.push({s,p,o});return {ok:true};};
 await save({turns:true});
 await present(env.DB,1);await turnReminder(env,room(),'p2',send);
 d.exec('UPDATE mvp_game_push SET seen=0');
 await turnReminder(env,{...room(),rev:8},'p2',send);
 await turnReminder(env,room({pending:[{slot:2},null]}),'p2',send);
 await turnReminder(env,room(),'p1',send);
 assert.equal(sent.length,0);
 for(let n=0;n<2;n++)await turnReminder(env,room(),'p2',send);
 assert.equal(sent.length,1);assert.equal(sent[0].s.user_id,1);
 assert.deepEqual(sent[0].p,{body:notices.de[1],lang:'de',path:'/de/play/',tag:'rush-duel'});
 assert.equal(sent[0].o.ttl,900);
 d.exec('UPDATE mvp_game_push SET last_turn=0');
 await turnReminder(env,room({rounds:[1,2,3]}),'p2',send);
 assert.equal(sent.at(-1).p.body,notices.de[2]);
});
test('Changing accounts, withdrawal, removal, revocation, and 90 inactive days remove subscriptions',async t=>{
 const {env,d,save,status}=await setup(t);
 await save({daily:true});assert.equal((await status(2)).daily,false);assert.equal((await status(1)).daily,false);
 await save({daily:true});await dailyReminder(env,async()=>({ok:false,gone:true}));
 assert.equal((await status()).daily,false);
 await save({daily:true});await prunePush(env.DB,Math.floor(Date.now()/1000)+91*86400);
 assert.equal((await status()).daily,false);
 await save({daily:true});
 d.exec('DELETE FROM users WHERE id=1');assert.equal((await status()).daily,false);
});
test('All game manifests use one installed app ID. Push clicks only go to the local game',async()=>{
 for(const l of Object.keys(LANGS)){
  const m=gameManifest(home(l)+'manifest.webmanifest');
  assert.equal(m.id,'/play/');assert.equal(m.lang,l);assert.equal(m.start_url,game(l));
  assert.equal(m.scope,'/');assert.equal(m.icons.length,2);assert.equal(notices[l].length,3);
 }
 assert.equal(gameManifest('/zz/manifest.webmanifest'),null);
 const handlers={};let shown,opened,task;
 const self={addEventListener:(k,fn)=>{handlers[k]=fn;},location:{origin:'https://mvprush.m365.fm'},
  registration:{showNotification:(title,options)=>{shown=options;return Promise.resolve();}},
  clients:{matchAll:async()=>[],openWindow:async url=>{opened=url;}}};
 runInNewContext(readFileSync(new URL('../mvpgame/public/sw.js',import.meta.url),'utf8'),{self,URL});
 const waitUntil=p=>{task=p;};
 handlers.push({data:{json:()=>({body:'OK',path:'/ja/play/',tag:'rush-duel'})},waitUntil});
 await task;assert.equal(shown.data.path,'/ja/play/');
 handlers.notificationclick({notification:{close(){},data:{path:'//untrusted.invalid/'}},waitUntil});
 await task;assert.equal(opened,'https://mvprush.m365.fm/play/');
});

test('First play does not register a worker. Explicit consent enables push and a later visit reuses its registration.',async t=>{
 const calls=[];
 let granted=false,existing=false;
 const sub={endpoint,toJSON:()=>({endpoint}),unsubscribe:async()=>{existing=false;}};
 const reg={active:{},pushManager:{
   subscribe:async()=>{existing=true;calls.push('subscribe');return sub;},
   getSubscription:async()=>existing?sub:null
 }};
 const mock={
   navigator:{userAgent:'browser',serviceWorker:{
     addEventListener(){},getRegistration:async()=>{calls.push('lookup');return reg;},
     register:async path=>{calls.push(path);return reg;},ready:Promise.resolve(reg)
   }},
   window:{PushManager:{}},isSecureContext:true,
   Notification:{get permission(){return granted?'granted':'default';},
     async requestPermission(){calls.push('prompt');granted=true;return 'granted';}}
 };
 for(const [name,value] of Object.entries(mock)){
  const prior=Object.getOwnPropertyDescriptor(globalThis,name);
  Object.defineProperty(globalThis,name,{value,configurable:true});
  t.after(()=>{if(prior)Object.defineProperty(globalThis,name,prior);else delete globalThis[name];});
 }
 const first=await import('../mvpgame/public/reminders.js?first');
 const state={pushKey:'AQ'};
 const request=async a=>{calls.push(a.type);return {notifications:{turns:true,daily:false}};};
 first.startReminders(state,request,()=>{},()=>{});
 assert.deepEqual(calls,[]);
 await first.toggleReminder('turns',request,()=>{},e=>{throw e;});
 assert.deepEqual(calls,['prompt','/sw.js','subscribe','pushSave']);
 const next=await import('../mvpgame/public/reminders.js?returning');
 await new Promise(resolve=>next.startReminders(state,request,resolve,()=>{}));
 assert.deepEqual(calls.slice(4),['lookup','pushStatus']);
 assert.equal(next.pushEndpoint(),endpoint);
 await next.forget();assert.equal(existing,false);
});
