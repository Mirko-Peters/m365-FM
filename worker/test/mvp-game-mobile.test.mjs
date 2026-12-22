import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import worker from '../src/index.js';
import {gameDb} from './mvp-game-db.mjs';
import {b64u,randomToken,readSession} from '../src/util.js';
import {mobileRedirect,memberSession} from '../mvpgame/login.js';
const site='https://mvprush.m365.fm',api='https://api-dub.m365.fm';
const hash=v=>createHash('sha256').update(v).digest('base64url');
const ret=k=>site+'/de/play/?app_sha256='+hash(k);
const fixture=(t,full=false)=>{
 const DB=gameDb(':memory:',full);
 t.after(()=>DB.raw.close());
 const env={DB,SESSION_SECRET:crypto.randomUUID(),API:api,SITE:'https://www.m365.fm',MVP_GAME_SITE:site,
  GOOGLE_CLIENT_ID:'g',GOOGLE_CLIENT_SECRET:'fake',GH_OAUTH_CLIENT_ID:'gh',GH_OAUTH_CLIENT_SECRET:'fake',
  LINKEDIN_CLIENT_ID:'li',LINKEDIN_CLIENT_SECRET:'fake'};
 if(!full)DB.raw.exec("INSERT INTO users (id,name,provider,sub) VALUES (6,'Player','linkedin','feed')");
 const request=(path,options)=>worker.fetch(new Request(api+path,options),env,{waitUntil(){}});
 const post=(a,origin=site,cookie='')=>request('/api/mvpgame',{method:'POST',headers:{
   origin,cookie,'content-type':'application/json','x-requested-with':'m365'
 },body:JSON.stringify(a)});
 const code=async(verifier,provider='linkedin')=>{
  const r=await mobileRedirect(env,ret(verifier),6,provider);
  return new URL(r.headers.get('location')).searchParams.get('code');
 };
 return {env,DB,request,post,code};
};
test('Native OAuth validates the provider callback and exchanges only the proof belonging to this app',async t=>{
 const {env,DB,request,post}=fixture(t,true);
 const secret=randomToken(32);
 const requests=[];
 t.mock.method(globalThis,'fetch',async(url,options)=>{
  requests.push(String(url));
  if(options.method==='POST')return Response.json({access_token:'development-fixture'});
  return Response.json({id:805567,login:'player',name:'Player One',sub:'player1'});
 });
 for(const p of ['github','linkedin','google']){
  const r=await request('/auth/login/'+p+'?return='+encodeURIComponent(ret(secret)));
  const login=new URL(r.headers.get('location'));
  assert.equal(login.searchParams.get('redirect_uri'),api+'/auth/callback/'+p);
  assert.ok(!login.href.includes(hash(secret)));
  const state=login.searchParams.get('state');
  const opt={headers:{cookie:r.headers.get('set-cookie').split(';')[0]}};
  const cb='/auth/callback/'+p+'?code=mock&state=';
  assert.equal((await request(cb+'not-the-state',opt)).status,400);
  const result=await request(cb+state,opt);
  assert.equal(result.status,302);
  assert.deepEqual(result.headers.getSetCookie().map(x=>x.split('=')[0]),['m365o']);
  assert.match(result.headers.get('cache-control'),/no-store/);
  const loc=result.headers.get('location');
  assert.match(loc,/^fm\.m365\.mvprush:\/\/login\/complete\?code=[\w-]{43}$/);
  const code=new URL(loc).searchParams.get('code');
  const row=DB.raw.prepare('SELECT * FROM mvp_game_app_codes').get();
  assert.equal(row.provider,p);
  assert.ok(!JSON.stringify(row).includes(code)&&!JSON.stringify(row).includes(secret));
  const payload={type:'appLogin',code,verifier:secret};
  const accepted=await post(payload);
  assert.equal(accepted.status,200);
  assert.deepEqual(await accepted.json(),{ok:true});
  const cookie=accepted.headers.get('set-cookie');
  assert.match(cookie,/^__Host-mvp-app=.*Path=\/; HttpOnly; Secure; SameSite=Lax$/);
  const ticket=new Request(api,{headers:{cookie:cookie.split(';')[0]}});
  assert.deepEqual(await memberSession(env,ticket),{provider:p,uid:row.user_id,mobile:true});
  assert.equal(await readSession(env,ticket),null);
  assert.equal((await post(payload)).status,401);
  assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_app_codes').get().n,0);
 }
 assert.equal(requests.length,6);
});
test('A mobile handoff cannot change the game host, retain arbitrary values or send a login to another app',async t=>{
 const {request,env}=fixture(t);
 const target=ret(randomToken(32)),base=site+'/de/play/';
 for(const [url,want] of [[target,target],[target+'&next=foo',base],[target+'#abc',base],
  [target.replace('mvprush','mvpgame'),base],[base+'?app_sha256=a',base],
  [target.replace('https://','https://ignored@'),base],[target.replace('play/','game/'),site+'/play/']]){
   const r=await request('/auth/login/google?return='+encodeURIComponent(url));
   const body=r.headers.get('set-cookie').split('|')[1].split('.')[0];
   assert.equal(new TextDecoder().decode(b64u.dec(body)),want);
 }
 assert.equal(await mobileRedirect(env,target,6,'microsoft'),null);
 assert.equal(await mobileRedirect(env,'https://wrong.invalid/de/play/'+new URL(target).search,6,'linkedin'),null);
});
test('One-use app codes survive a mismatched verifier and fail on expiry, a ban, merge or account removal',async t=>{
 const {code,post,DB,env}=fixture(t);
 const k=randomToken(32),action=async()=>({type:'appLogin',code:await code(k),verifier:k});
 const a=await action();
 assert.equal((await post(a,'https://wrong.example')).status,403);
 for(const edit of [{verifier:randomToken(32)},{verifier:null},{code:''},{code:42}]){
  const out=await post({...a,...edit});
  assert.equal(out.status,401);assert.equal(out.headers.get('set-cookie'),null);
 }
 const results=await Promise.all([post(a),post(a)]);
 assert.deepEqual(results.map(r=>r.status).sort(),[200,401]);
 const cookie=results.find(r=>r.ok).headers.get('set-cookie').split(';')[0];
 assert.equal(await memberSession(env,new Request(api,{headers:{cookie:cookie.replace('linkedin','google')}})),null);
 const expired=await action();
 DB.raw.exec('UPDATE mvp_game_app_codes SET expires=1');
 assert.equal((await post(expired)).status,401);
 const banned=await action();
 DB.raw.exec('UPDATE users SET banned=1');
 assert.equal((await post(banned)).status,401);
 DB.raw.exec('UPDATE users SET banned=0,merged_into=8');
 assert.equal((await post(banned)).status,401);
 DB.raw.exec('DELETE FROM users');
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_app_codes').get().n,0);
});

test('A community OAuth callback also signs the game proof, without creating a company. Logout clears both',async t=>{
 const {env,DB,request}=fixture(t,true);
 t.mock.method(globalThis,'fetch',async(url,opts)=>Response.json(opts.method==='POST'?{access_token:'fixture'}:{id:1234,sub:'fixture',name:'Test Member'}));
 for(const provider of ['google','github','linkedin']){
  const ret=env.SITE+'/de/';
  const r=await request('/auth/login/'+provider+'?return='+encodeURIComponent(ret));
  const state=new URL(r.headers.get('location')).searchParams.get('state');
  const headers={cookie:r.headers.get('set-cookie').split(';')[0]};
  const cb=await request('/auth/callback/'+provider+'?state='+state+'&code=mock',{headers});
  assert.equal(cb.headers.get('location'),ret);
  const cookie=cb.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');
  const http=new Request(api,{headers:{cookie}});
  const game=await memberSession(env,http);
  assert.equal(game.uid,await readSession(env,http));
  assert.equal(game.provider,provider);
  const r2=await request('/api/logout',{method:'POST',headers:{cookie,'x-requested-with':'m365',origin:env.SITE}});
  assert.equal(r2.status,200);
  const cleared=r2.headers.getSetCookie().join(' ');
  assert.match(cleared,/m365s=; Max-Age=0/);
  assert.match(cleared,/__Host-mvp-login=; Max-Age=0/);
 }
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_players').get().n,0);
});
