import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,verify as verifySignature,createHash} from 'node:crypto';
import {b64u,makeSession,randomToken} from '../src/util.js';
import {gameDb} from './mvp-game-db.mjs';
import {gameLogin,mobileRedirect} from '../mvpgame/login.js';
import {playAPI} from '../mvpgame/service.js';
import {firebaseSender,nativeEnabled,nativeEndpoint} from '../mvpgame/firebase.js';
import {dailyReminder,turnReminder,prunePush,validEndpoint} from '../mvpgame/notifications.js';
import {notices} from '../mvpgame/notices.js';
import {LANGS} from '../mvpgame/public/lang.js';

const site='https://mvprush.m365.fm',api='https://api-dub.m365.fm';
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const service={project_id:'mvp-rush-fixture',client_email:'test@mvp-rush-fixture.iam.gserviceaccount.com',type:'service_account',
 private_key:privateKey.export({format:'pem',type:'pkcs8'}),token_uri:'https://ignored.invalid/'};
const device=()=>'c'+randomToken(16).slice(1);
const save=(token,extra={})=>({type:'appPushSave',fid:token,lang:'de',daily:true,turns:true,...extra});
const status={type:'appPushStatus'};
const fixture=t=>{
 const DB=gameDb(':memory:',true),d=DB.raw;
 t.after(()=>d.close());
 const env={DB,SESSION_SECRET:crypto.randomUUID(),MVP_GAME_SITE:site,MVP_FCM_SERVICE_ACCOUNT:JSON.stringify(service),API:api};
 d.exec("INSERT INTO users (id,name,provider,sub,role,created) VALUES(1,'One','google','subject-1','user',1),(2,'Two','google','subject-2','user',1)");
 const stamp=new Date().toISOString();
 d.prepare('INSERT INTO mvp_game_directory(id,stamp,snapshot) VALUES(1,?,?)').run(stamp,JSON.stringify({updatedAt:stamp,profiles:[]}));
 async function request(cookie='',action,expected=200,origin=site){
  const init={headers:{origin,cookie,'content-type':'application/json','x-requested-with':'m365'}};
  if(action)Object.assign(init,{method:'POST',body:JSON.stringify(action)});
  const res=await playAPI(env,new Request(api+'/api/mvpgame',init),['google'],{waitUntil(){}});
  const data=await res.json();
  assert.equal(res.status,expected,action?.type+' '+(data.error||''));
  return {data,cookie:res.headers.get('set-cookie')?.split(';')[0]};
 }
 async function install(uid=1){
  const verifier=randomToken(32),challenge=createHash('sha256').update(verifier).digest('base64url');
  const redirect=await mobileRedirect(env,site+'/de/play/?app_sha256='+challenge,uid,'google');
  const code=new URL(redirect.headers.get('location')).searchParams.get('code');
  const {cookie}=await request('',{type:'appLogin',verifier,code});
  assert.ok(cookie.startsWith('__Host-mvp-app='));
  return async(a,expected,origin)=>(await request(cookie,a,expected,origin)).data;
 }
 const rows=()=>d.prepare('SELECT * FROM mvp_game_push').all();
 return {d,env,request,install,rows};
};
test('Firebase requires a signed game app session, never a browser user agent or installation ID',async t=>{
 const {env,install,request,rows}=fixture(t),phone=await install();
 const secret=device();
 const session=await makeSession(env,1);
 const browser='m365s='+session+'; '+(await gameLogin(env,'google',session)).split(';')[0];
 await request('',save(secret),401);
 await request(browser,save(secret),403);
 await phone(save(secret),403,'https://other.invalid');
 assert.equal((await phone()).nativeAlerts,true);
 assert.equal((await request(browser)).data.nativeAlerts,undefined);
 assert.deepEqual((await phone(status)).notifications,{available:true,turns:false,daily:false});
 for(const token of ['https://untrusted.invalid/'+'a'.repeat(50),null,'a'.repeat(1401),42,'tiny'])await phone(save(token),400);
 for(const wrong of [{daily:'1'},{lang:'__proto__'},{turns:null}])await phone(save(secret,wrong),400);
 assert.equal(rows().length,0);
 env.MVP_FCM_SERVICE_ACCOUNT=undefined;
 assert.equal((await phone(status)).notifications.available,false);
 await phone(save(secret),400);
 assert.equal(nativeEnabled({...env,MVP_FCM_SERVICE_ACCOUNT:JSON.stringify({...service,project_id:'../../test'})}),false);
});
test('Installation ID is encrypted at rest. Refresh cannot create a registration, restore opt-in or change toggles',async t=>{
 const {install,rows}=fixture(t),a=await install(),b=await install(2),token=device();
 const rotate={type:'appPushRefresh',fid:device(),lang:'fr'};
 await a(rotate);assert.equal(rows().length,0);
 const config=await a(save(token,{turns:false}));
 assert.deepEqual(config.notifications,{available:true,turns:false,daily:true});
 const first=rows()[0];assert.ok(nativeEndpoint(first.endpoint));assert.ok(!validEndpoint(first.endpoint));
 assert.ok(!JSON.stringify([first,config]).includes(token));
 assert.equal((await b(status)).notifications.daily,false);
 await b(rotate);assert.equal(rows()[0].auth,first.auth);
 await a(rotate);
 assert.notEqual(rows()[0].auth,first.auth);
 assert.equal(rows()[0].turns,0);
 await a(save(null,{turns:false,daily:false}));await a(rotate);
 assert.equal(rows().length,0);
});
test('An explicit choice on a shared device revokes the old subscription. Logout affects one installation',async t=>{
 const {install,rows}=fixture(t),first=await install(),second=await install(2),third=await install(2);
 const token=device();
 await first(save(token));await second(save(token,{daily:false}));await third(save(device()));
 assert.equal(rows().length,2);assert.equal((await first(status)).notifications.daily,false);
 const {rev,scope}=await second();
 assert.equal((await second({type:'logout',scope,rev})).logout,true);
 assert.equal(rows().length,1);assert.equal((await third(status)).notifications.daily,true);
});
test('Six-device limit and expiry are enforced independently of the web channel',async t=>{
 const {env,install,rows}=fixture(t);
 for(let i=0;i<6;i++)await (await install())(save(device()));
 await (await install())(save(device()),400);
 assert.equal(rows().length,6);
 await prunePush(env.DB,Math.floor(Date.now()/1000)+61*86400);
 assert.equal(rows().length,0);
});
test('FCM HTTP v1 signs only the messaging scope and delivers generic translated alerts once per day',async t=>{
 const {env,install,rows,d}=fixture(t),a=await install(),b=await install(2);
 await a();await b();
 const tokens=[device(),device()];
 await a(save(tokens[0]));await b(save(tokens[1],{lang:'ja'}));
 d.exec("UPDATE mvp_game_players SET state=json_set(state,'$.daily.day',1)");
 let oauth=0;const deliveries=[];
 const send=firebaseSender(env,async(url,init)=>{
  assert.equal(init.redirect,'error');
  if(url==='https://oauth2.googleapis.com/token'){
   const [head,payload,sig]=new URLSearchParams(init.body).get('assertion').split('.');
   assert.ok(verifySignature('RSA-SHA256',Buffer.from(head+'.'+payload),publicKey,b64u.dec(sig)));
   const jwt=JSON.parse(Buffer.from(payload,'base64url'));
   assert.equal(jwt.aud,url);assert.equal(jwt.scope,'https://www.googleapis.com/auth/firebase.messaging');
   assert.equal(jwt.iss,service.client_email);assert.equal(jwt.exp-jwt.iat,600);
   oauth++;return Response.json({access_token:'fixture-access'});
  }
  assert.equal(url,'https://fcm.googleapis.com/v1/projects/mvp-rush-fixture/messages:send');
  assert.equal(init.headers.authorization,'Bearer fixture-access');
  deliveries.push(JSON.parse(init.body).message);
  return Response.json({name:'fixture'});
 });
 const result=await dailyReminder(env,undefined,send);
 assert.deepEqual(result,{due:2,sent:2});
 assert.deepEqual(await dailyReminder(env,undefined,send),{due:0,sent:0});
 assert.equal(oauth,1);assert.equal(deliveries.length,2);
 for(const row of deliveries){
   const index=tokens.indexOf(row.fid);assert.ok(index>=0);
   const body=notices[index?'ja':'de'][0];
   assert.deepEqual(row.android.data,{kind:'daily',body});assert.equal(row.android.ttl,'21600s');
   assert.equal(row.apns.payload.aps.alert.body,body);assert.equal(row.apns.headers['apns-push-type'],'alert');
   assert.equal(row.notification,undefined);assert.equal(row.token,undefined);
   assert.equal(row.android.priority,'NORMAL');assert.equal(row.android.collapseKey,'rush-daily');
 }
 const altered={...rows()[0],user_id:12};
 assert.equal((await send(altered,{body:'ignored'},{ttl:100})).ok,false);
 assert.equal(deliveries.length,2);
});
test('Firebase never learns a secret move. Revoked installations alone are deleted, project errors preserve consent',async t=>{
 const {env,install,d,rows}=fixture(t);
 const first=await install();
 await first(save(device()));
 d.exec(`INSERT INTO mvp_game_players(pid,user_id,rev,state,touched)
  VALUES ('p1',1,10,'{"room":"ABCD23"}',1),('p2',2,11,'{"room":"ABCD23"}',1);
  INSERT INTO mvp_game_rooms(code,host,guest,rev,data,expires) VALUES('ABCD23','p1','p2',9,'{}',2147483000);
  UPDATE mvp_game_push SET seen=0;`);
 const room=d.prepare('SELECT * FROM mvp_game_rooms').get();
 let unregistered=false,count=0;
 const send=firebaseSender(env,async(url,init)=>{
  if(url.startsWith('https://oauth2.'))return Response.json({access_token:'fixture'});
  const data=JSON.parse(init.body).message;
  assert.equal(data.android.ttl,'900s');
  assert.deepEqual(data.android.data,{kind:'turns',body:notices.de[1]});
  assert.ok(!init.body.includes(room.code));count++;
  const details=unregistered?[{'@type':'type.googleapis.com/google.firebase.fcm.v1.FcmError',errorCode:'UNREGISTERED'}]:[];
  return Response.json({error:{details}},{status:404});
 });
 const reveal=pending=>turnReminder(env,{...room,data:JSON.stringify({pending,teams:[{},{}],rounds:[]})},'p2',undefined,send);
 await reveal([{slot:8},null]);assert.equal(count,0);
 await reveal([null,null]);assert.equal(count,1);assert.equal(rows().length,1);
 d.exec('UPDATE mvp_game_push SET last_turn=0');unregistered=true;
 await reveal([null,null]);assert.equal(count,2);assert.equal(rows().length,0);
});
test('Native reminder controls appear in all locales only for an FCM client with a verified native session',async t=>{
 const prior=Object.getOwnPropertyDescriptor(globalThis,'navigator');
 Object.defineProperty(globalThis,'navigator',{value:{userAgent:'MvpRushNative/11 MvpRushFCM/1'},configurable:true});
 t.after(()=>Object.defineProperty(globalThis,'navigator',prior));
 const mod=await import('../mvpgame/public/reminders.js?native-app');
 mod.startReminders({nativeAlerts:true});
 const html=mod.reminders();
 assert.match(html,/fm\.m365\.mvprush:\/\/push\/manage/);
 assert.equal(mod.advertisePresence(),true);
 for(const lang in LANGS)if(lang!=='de'){
  const strings=(await import('../mvpgame/public/locales/'+lang+'.js')).default;
  for(const key of html.matchAll(/>([^<>]+)</g))if(key[1].trim()&&/[A-Za-z]/.test(key[1]))assert.ok(strings[key[1]],lang+' '+key[1]);
 }
 mod.startReminders({});
 assert.equal(mod.advertisePresence(),false);
});
