import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../src/index.js';
import {b64u,makeSession,randomToken,sha256hex,sign} from '../src/util.js';
import {gameLogin,providersForGame} from '../mvpgame/login.js';
import {gameDb} from './mvp-game-db.mjs';
import {refresh,due,directory,profile,search} from '../mvpgame/directory.js';
import {topicIds} from '../mvpgame/public/world.js';
import {NETWORK} from '../mvpgame/public/specials.js';
import {maintain} from '../mvpgame/service.js';

const site='https://mvprush.m365.fm',api='https://api-dub.m365.fm',main='https://www.m365.fm';
const id=n=>n.toString(16).padStart(8,'0')+'-abcd-4567-89ab-0123456789ab';
const sample=(n=1200)=>({schema:1,found:n,updatedAt:new Date().toISOString(),profiles:Array.from({length:n},(_,i)=>({
 id:id(i),name:i?'Player '+i:'Béate',region:'Test',photo:false,fields:[],topics:[topicIds[i%12]]
}))});
const setup=async t=>{
 const DB=gameDb();
 t.after(()=>DB.raw.close());
 const env={DB,API:api,SITE:main,MVP_GAME_SITE:site,SESSION_SECRET:crypto.randomUUID(),
   GOOGLE_CLIENT_ID:'g',GOOGLE_CLIENT_SECRET:'fixture',GH_OAUTH_CLIENT_ID:'gh',GH_OAUTH_CLIENT_SECRET:'fixture',
   LINKEDIN_CLIENT_ID:'li',LINKEDIN_CLIENT_SECRET:'fixture'};
 DB.raw.exec("INSERT INTO users (id,name,provider,sub,role) VALUES (10,'User A','google','1',''), (11,'User B','google','2','admin'), (12,'User C','google','3','')");
 await refresh(env,async()=>sample());
 const request=(url,options)=>worker.fetch(new Request(url,options),env,{waitUntil(){}});
 let uid=10;
 return {env,DB,request,nextId:()=>uid++};
};
function player({env,request,nextId},uid=nextId()){
 const p={cookie:'',data:null,async login(id){
   const session=await makeSession(env,id);
   p.cookie='m365s='+session+'; '+(await gameLogin(env,'google',session)).split(';')[0];
  },
  async call(a,status=200,path=''){
   if(!p.cookie)await p.login(uid);
   const headers={origin:site,cookie:p.cookie,'content-type':'application/json','x-requested-with':'m365'};
   const opts=a?{method:'POST',body:JSON.stringify({rev:p.data.rev,scope:p.data.scope,...a})}:{};
   const r=await request(api+'/api/mvpgame'+path,{...opts,headers});
   const data=await r.json();
   assert.equal(r.status,status,a?.type+': '+data.error);
   assert.equal(r.headers.get('access-control-allow-origin'),site);
   assert.match(r.headers.get('cache-control'),/no-store/);
   if(data.state)p.data=data;
   return data;
  },
  async join(code){
   const {offer}=await p.call({type:'quote',code});
   return p.call({type:'join',...offer,accept:true});
  },
  async starter(topic='azure'){
   await p.call();
   await p.call({type:'starter',topic});
   await p.call({type:'open'});
   await p.call({type:'close'});
  }};
 return p;
}
test('Only the game origin can play. No community endpoint is served on the game domain',async t=>{
 const {request,env}=await setup(t);
 for(const origin of [main,'https://mvprush.m365.fm.example.org','null','']){
  const r=await request(api+'/api/mvpgame',{headers:{origin}});
  assert.equal(r.status,403);assert.equal(r.headers.get('access-control-allow-origin'),null);
 }
 const preflight=await request(api+'/api/mvpgame',{method:'OPTIONS',headers:{origin:site}});
 assert.equal(preflight.status,204);assert.equal(preflight.headers.get('access-control-allow-credentials'),'true');
 for(const url of ['/api/me','/auth/login/google','/api/mvpgame','/portrait/not-a-person','/service.js']){
  const r=await request(site+url);
  assert.equal(r.status,404);
 }
 const post=(body,headers={})=>request(api+'/api/mvpgame',{headers:{origin:site,...headers},body,method:'POST'});
 assert.equal((await post('{}')).status,400);
 assert.equal((await post(' '.repeat(2050),{'content-type':'application/json','x-requested-with':'m365'})).status,413);
 env.RL_GAME={limit:()=>({success:false})};
 assert.equal((await request(api+'/api/mvpgame',{headers:{origin:site}})).status,429);
});
test('OAuth keeps the current game locale, never accepts a foreign return or a custom callback',async t=>{
 const fixtures=await setup(t),p=player(fixtures);
 const {request}=fixtures;
 assert.deepEqual((await p.call()).providers.sort(),['github','google','linkedin']);
 for(const [target,back] of [['https://mvpgame.m365.fm/de/play/',site+'/de/play/'],[site+'/de/play/',site+'/de/play/'],[site+'/play/?x=1#test',site+'/play/'],
    [site+'/zz/play/',site+'/play/'],[site+'/other',site+'/play/'],[main+'/de/foo/',main+'/de/foo/'],
    [site+'.example.org/de/play/',main+'/']]){
  const r=await request(api+'/auth/login/google?return='+encodeURIComponent(target));
  assert.equal(r.status,302);
  assert.equal(new URL(r.headers.get('location')).searchParams.get('redirect_uri'),api+'/auth/callback/google');
  const val=r.headers.get('set-cookie').split('|')[1].split('.')[0];
  assert.equal(new TextDecoder().decode(b64u.dec(val)),back);
 }
});
test('Only a successful allowed sign-in grants play. No new anonymous state is created',async t=>{
 const {env,request,DB}=await setup(t);
 const one=await makeSession(env,10),two=await makeSession(env,11);
 const proof=async(provider,session)=>(await gameLogin(env,provider,session)).split(';')[0];
 const expired='10.1.'+await sign(env.SESSION_SECRET,'10.1');
 await assert.rejects(gameLogin(env,'microsoft',one));
 const valid=await proof('linkedin',one);
 for(const cookie of ['', 'm365s='+one,valid,'__Host-mvprush='+randomToken(),
  'm365s='+two+'; '+valid,'m365s='+one+'; '+valid.replace('linkedin','github'),
  'm365s='+one+'; '+valid+'x','m365s='+expired+'; '+await proof('google',expired)]){
   const headers={origin:site,cookie,'content-type':'application/json','x-requested-with':'m365'};
   const read=await request(api+'/api/mvpgame',{headers});
   assert.deepEqual(await read.json(),{loginRequired:true,providers:providersForGame});
   assert.equal(read.headers.get('set-cookie'),null);
   const write=await request(api+'/api/mvpgame',{method:'POST',headers,body:JSON.stringify({type:'starter',topic:'azure'})});
   assert.equal(write.status,401);assert.equal((await write.json()).loginRequired,true);
 }
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_players').get().n,0);
 for(const provider of providersForGame){
   const headers={origin:site,cookie:'m365s='+one+'; '+await proof(provider,one)};
   const r=await request(api+'/api/mvpgame',{headers});
   const u=await r.json();
   assert.equal(u.member,'User A');assert.equal(u.state.starter,null);
   const out=await request(api+'/api/mvpgame',{headers:{...headers,'content-type':'application/json','x-requested-with':'m365'},
      method:'POST',body:JSON.stringify({type:'logout',rev:u.rev,scope:u.scope})});
   assert.equal(out.status,200);
   assert.ok(out.headers.getSetCookie().some(c=>c.startsWith('__Host-mvp-login=; Max-Age=0')));
   assert.ok(out.headers.getSetCookie().some(c=>c.startsWith('m365s=; Max-Age=0')));
 }
 DB.raw.exec('UPDATE users SET banned=1 WHERE id=10');
 const banned=await request(api+'/api/mvpgame',{headers:{origin:site,cookie:'m365s='+one+'; '+valid}});
 assert.equal((await banned.json()).loginRequired,true);
 Object.assign(env,{MS_CLIENT_ID:'ms',MS_CLIENT_SECRET:'fixture'});
 assert.equal((await request(api+'/auth/login/microsoft?return='+encodeURIComponent(site+'/de/play/'))).status,403);
 assert.equal((await request(api+'/auth/login/microsoft?return='+encodeURIComponent(main+'/de/'))).status,302);
});
test('A legacy guest can only migrate once after login. Existing saves win. Reset and account deletion are guarded',async t=>{
 const f=await setup(t),alice=player(f),other=player(f);
 await alice.starter();
 const old=randomToken(),prev=alice.data;
 f.DB.raw.prepare('UPDATE mvp_game_players SET user_id=NULL,pid=? WHERE user_id=10').run('g:'+await sha256hex(old));
 alice.cookie+='; __Host-mvprush='+old;
 const profile=await alice.call();
 assert.equal(profile.member,'User A');assert.equal(profile.admin,false);
 assert.equal(profile.state.packs,2);assert.notEqual(profile.scope,prev.scope);
 const legacy=player(f);legacy.cookie='__Host-mvprush='+old;
 assert.equal((await legacy.call()).loginRequired,true);
 await legacy.login(12);legacy.cookie+='; __Host-mvprush='+old;
 assert.equal((await legacy.call()).state.starter,null);
 await other.starter('security');await other.login(10);
 assert.equal((await other.call()).state.starter,'azure');
 await alice.call({type:'battle',mode:'local'},400);
 await alice.call({type:'requestProof',special:NETWORK});
 await alice.call({type:'rename',name:'Blue Cloud'});
 assert.equal((await other.call({type:'reset'},409)).current.state.company,'Blue Cloud');
 assert.equal((await alice.call()).proofs.length,1);
 assert.equal((await alice.call({type:'reset'})).reset,true);
 assert.equal((await alice.call()).proofs.length,0);
 assert.equal(alice.data.state.starter,null);
 await alice.call({type:'starter',topic:'ai'});
 await alice.call({type:'requestProof',special:NETWORK});
 f.DB.raw.exec('DELETE FROM users WHERE id=10');
 assert.equal(f.DB.raw.prepare('SELECT count(*) n FROM mvp_game_players WHERE user_id=10').get().n,0);
 assert.equal(f.DB.raw.prepare('SELECT count(*) n FROM mvp_game_proofs').get().n,0);
});
test('Room moves are private, simultaneous writes resolve once and both players collect once',async t=>{
 const f=await setup(t),a=player(f),b=player(f),visitor=player(f);
 await Promise.all([a.starter(),b.starter('apps'),visitor.starter('ai')]);
 const {live:{code}}=await a.call({type:'host',league:1});
 assert.match(code,/^[A-HJ-NP-Z2-9]{6}$/);
 await b.join(code.toLowerCase());
 await visitor.call({type:'join',code},400);
 await a.call();assert.equal(a.data.live.side,0);assert.equal(b.data.live.side,1);
 await b.call({type:'reset'},400);
 assert.deepEqual(await a.call(null,200,`?watch=${code}&version=${a.data.live.rev}&scope=${a.data.scope}`),{unchanged:true});
 const move=(round,tactic,phase='hero')=>({type:'play',code,round,phase,move:{slot:round,tactic,boost:round===2?1:2,item:null,block:null}});
 await a.call(move(0,1));
 await a.call(move(0,2),400);
 await b.call();
 assert.equal(a.data.state.battle.locked,true);
 assert.equal(b.data.state.battle.locked,false);
 assert.equal(b.data.state.battle.pending,undefined);
 assert.deepEqual(b.data.state.battle.rounds,[]);
 await b.call(move(0,0));await a.call();
 assert.equal(a.data.state.battle.phase,'item');
 assert.equal(b.data.state.battle.teams[0].kit,undefined);
 await a.call(move(0,2),400);
 for(let n=0;n<3;n++)for(const phase of ['hero','item','block']){
  if(!n&&phase==='hero')continue;
  await Promise.all([a.call(move(n,2,phase)),b.call(move(n,1,phase))]);
 }
 for(const p of [a,b]){
  await p.call();assert.equal(p.data.state.battle.rounds.length,3);
  assert.deepEqual(p.data.state.battle.rounds[0].moves.map(m=>m.tactic),[1,0]);
  await p.call({type:'leave',code},400);
  const oldRev=p.data.rev;
  await p.call({type:'finish',code});
  assert.equal(p.data.state.room,null);
  assert.equal(p.data.state.report.loot.factor,3);assert.equal(p.data.state.human,1);
  assert.equal(p.data.state.inbox.length,1);
  await p.call({type:'finish',code,rev:oldRev},409);
  await p.call({type:'finish',code},400);
  assert.equal((await p.call()).state.duels,1);
 }
});
test('An abandoned or expired room is recoverable and inactive guest records are purged',async t=>{
 const f=await setup(t),a=player(f),b=player(f);
 await a.starter();await b.starter();
 await a.call({type:'host',league:1});
 await b.join(a.data.live.code);
 await a.call({type:'leave',code:a.data.live.code});
 assert.equal((await b.call()).live,null);
 await a.call({type:'host',league:1});
 f.DB.raw.exec('UPDATE mvp_game_rooms SET expires=0');
 assert.equal((await a.call()).state.room,null);
 await b.login(11);assert.ok((await b.call()).admin);
 f.DB.raw.exec("UPDATE mvp_game_players SET touched=0; INSERT INTO mvp_game_players(pid,rev,state,touched) VALUES('g:old',1,'{}',0)");
 await maintain(f.env);
 assert.equal(f.DB.raw.prepare('SELECT count(*) n FROM mvp_game_players WHERE user_id IS NULL').get().n,0);
 assert.equal((await a.call()).state.starter,'azure');
 assert.equal((await b.call()).state.starter,'azure');
});
test('Public directory listing is paginated, searchable and contains no credentials',async t=>{
 const {request}=await setup(t);
 const list=async q=>(await request(site+'/directory?'+q)).json();
 const a=await list(''),b=await list('page=1');
 assert.equal(a.total,1200);assert.equal(a.profiles.length,16);
 assert.equal(new Set([...a.profiles,...b.profiles].map(p=>p.id)).size,32);
 assert.equal((await list('topic=ai')).found,100);
 assert.equal((await list('q=beate')).profiles[0].id,id(0));
 const source={userProfileIdentifier:id(4),tenants:['MVP'],firstName:'A',lastName:'B',privateEmail:'test@example.test',
  profilePictureUrl:'https://example.test/untrusted.jpg',addressCountryOrRegionName:'New Zealand'};
 assert.equal(profile({...source,isPrivate:true}),undefined);
 assert.equal(profile({...source,tenants:['Other']}),undefined);
 assert.equal(profile(source).photo,false);
 assert.ok(!JSON.stringify(profile(source)).includes('example.test'));
});
test('A complete monthly edition survives duplicate triggers, broken upstream data and unstable page edges',async t=>{
 const {env,DB}=await setup(t);
 assert.equal(due('2026-12-01','2026-12-31'),false);assert.equal(due('2026-12-31','2027-01-01'),true);
 let calls=0;
 const read=async()=>{calls++;return sample(1250);};
 assert.ok((await refresh(env,read)).skipped);assert.equal(calls,0);
 DB.raw.exec("UPDATE mvp_game_directory SET stamp='2001-01-01'");
 await Promise.all([refresh(env,read),refresh(env,read)]);
 assert.equal(calls,1);assert.equal((await directory(env)).size,1250);
 DB.raw.exec("UPDATE mvp_game_directory SET stamp='2001-01-01'");
 await assert.rejects(refresh(env,async()=>sample(12)),/Unvollständig/);
 assert.equal((await directory(env)).size,1250);assert.ok((await refresh(env,read)).skipped);
 const rows=Array.from({length:501},(_,n)=>({userProfileIdentifier:id(n),firstName:'Test',tenants:['MVP']}));
 const result=await search(async(_,q)=>{
   const start=(q.pageIndex-1)*q.pageSize;
   const page=rows.slice(start,start+q.pageSize);
   if(start===250&&q.pageSize===250)page[0]=rows[249];
   return {filteredCount:rows.length,communityLeaderProfiles:page};
 });
 assert.equal(result.size,501);
});

test('The last player keeps an independent reward if the other firm resets after the final move',async t=>{
 for(const first of [0,1]){
  const f=await setup(t),a=player(f),b=player(f),outsider=player(f);
  await a.starter();await b.starter();await outsider.starter();
  const paid=first?a:b,unpaid=first?b:a;
  await paid.call({type:'rename',name:'Temporary Inc'});
  const {live:{code}}=await a.call({type:'host',league:1});
  await b.join(code);
  for(let round=0;round<3;round++)for(const phase of ['hero','item','block'])for(const p of [a,b])await p.call({type:'play',code,round,phase,move:{slot:round,tactic:round,boost:1,item:null,block:null}});
  await paid.call({type:'finish',code});
  await paid.call({type:'reset'});
  const state=f.DB.raw.prepare('SELECT data FROM mvp_game_rooms').get();
  assert.ok(!state.data.includes('Temporary Inc'));
  await outsider.call({type:'join',code},400);
  const remaining=await unpaid.call();
  assert.equal(remaining.state.battle.rounds.length,3);
  assert.equal(remaining.state.battle.teams[first?0:1].name,'Gast Consulting');
  await unpaid.call({type:'finish',code});
  assert.equal(unpaid.data.state.inbox.length,1);
  assert.equal(unpaid.data.state.report.loot.factor,3);
  await unpaid.call({type:'finish',code},400);
 }
});

test('A cached isolate rechecks the edition before issuing a newly archived MVP',async t=>{
 const {env,DB}=await setup(t);
 const db=await directory(env);
 assert.ok(db.people[id(5)]);
 const next=sample();
 next.updatedAt=new Date(Date.parse(next.updatedAt)+3600000).toISOString();
 next.profiles.splice(5,1);
 DB.raw.prepare('UPDATE mvp_game_directory SET stamp=?,snapshot=? WHERE id=1').run(next.updatedAt,JSON.stringify(next));
 assert.ok(!(await directory(env,true)).people[id(5)]);
 assert.ok(!(await directory(env)).people[id(5)]);
});

test('The workerd portrait relay allows current profiles, detects image bytes and rejects redirects',async t=>{
 const {env,DB,request}=await setup(t);
 const data=sample(),p=data.profiles[0];
 p.photo=true;
 DB.raw.exec("UPDATE mvp_game_directory SET stamp='2001-05-01'");
 await refresh(env,async()=>data);
 let response,calls=0;
 t.mock.method(globalThis,'fetch',async(url,options)=>{
   assert.equal(url,'https://images.mvp.microsoft.com/'+p.id);
   assert.equal(options.redirect,'manual');
   assert.equal(options.headers,undefined);
   calls++;
   return response;
 });
 const get=(key=p.id)=>request(site+'/portrait/'+key,{headers:{cookie:'session=fixture',referer:site+'/de/play/'}});
 assert.equal((await get(id(1))).status,404);
 assert.equal((await get(id(2000))).status,404);
 assert.equal(calls,0);
 response=new Response(Uint8Array.from([255,216,255,219,0,10,255,217]),{headers:{'content-type':'application/octet-stream'}});
 const valid=await get();
 assert.equal(valid.status,200);
 assert.equal(valid.headers.get('content-type'),'image/jpeg');
 assert.equal(valid.headers.get('cross-origin-resource-policy'),'same-origin');
 assert.match(valid.headers.get('cache-control'),/private/);
 assert.match(valid.headers.get('x-robots-tag'),/noindex/);
 response=Response.redirect('https://example.test/image',302);
 assert.equal((await get()).status,404);
 response=new Response('<html></html>',{headers:{'content-type':'image/jpeg'}});
 assert.equal((await get()).status,404);
 response=new Response('too big',{headers:{'content-length':'2300000'}});
 assert.equal((await get()).status,404);
 assert.equal(calls,4);
});

test('Two simultaneous sign-ins only grant one UTC daily reward',async t=>{
 const f=await setup(t),a=player(f,10),b=player(f,10);
 const views=await Promise.all([a.call(),b.call()]);
 assert.deepEqual(views.map(x=>x.state.credits),[150,150]);
 assert.equal(views[0].dailyBonus+views[1].dailyBonus,30);
 assert.equal((await a.call()).dailyBonus,0);
 f.DB.raw.exec("UPDATE mvp_game_players SET state=json_set(state,'$.daily.day',json_extract(state,'$.daily.day')-1)");
 assert.equal((await a.call()).dailyBonus,35);
 assert.equal((await b.call()).state.credits,185);
});
async function firmsWithFunds(t){
 const f=await setup(t),a=player(f),b=player(f);
 await a.starter();await b.starter('data');
 f.DB.raw.exec("UPDATE mvp_game_players SET state=json_set(state,'$.rep',50,'$.division',5,'$.duels',30,'$.credits',1000)");
 await a.call();await b.call();
 return {f,a,b};
}
test('Stakes need a two-sided agreement. Refund an unanswered invite, pay walkovers once',async t=>{
 const {f,a,b}=await firmsWithFunds(t);
 await a.call({type:'host',league:5,stake:100},400);
 const plan={type:'host',league:5,stake:50};
 const empty=await a.call(plan);
 assert.equal(empty.state.credits,920);
 await a.call({type:'leave',code:empty.live.code});
 assert.equal(a.data.state.credits,1000);
 const {live:{code,token}}=await a.call(plan);
 const q=(await b.call({type:'quote',code})).offer;
 assert.equal(q.token,token);assert.equal(q.prep,30);assert.equal(q.stake,50);
 for(const fields of [{accept:false},{stake:0},{league:2},{token:'bad'}])
   await b.call({type:'join',...q,accept:true,...fields},400);
 assert.equal((await b.call()).state.credits,1000);
 await b.join(code);
 assert.equal(b.data.state.credits,920);
 await a.call({type:'leave',code});
 assert.equal(a.data.state.credits,920);
 assert.equal((await b.call()).state.credits,1020);
 assert.equal((await b.call()).state.credits,1020);
 assert.equal(b.data.state.notice.kind,'forfeit');
 assert.equal(f.DB.raw.prepare('SELECT count(*) n FROM mvp_game_rooms').get().n,0);
});
test('A timed out room pays the side that had already committed. Idle players split the stake',async t=>{
 for(const played of [true,false]){
  const {f,a,b}=await firmsWithFunds(t);
  const {live:{code}}=await a.call({type:'host',league:5,stake:25});
  await b.join(code);
  if(played)await a.call({type:'play',code,phase:'hero',round:0,move:{slot:0,tactic:2}});
  f.DB.raw.exec('UPDATE mvp_game_rooms SET expires=0');
  await maintain(f.env);await maintain(f.env);
  assert.equal((await a.call()).state.credits,played?995:970);
  assert.equal((await b.call()).state.credits,played?945:970);
  assert.equal(a.data.state.room,null);assert.equal(b.data.state.room,null);
 }
});
test('A completed duel awards exactly one stake pool and preserves both prizes after expiry',async t=>{
 const {f,a,b}=await firmsWithFunds(t);
 const {live:{code}}=await a.call({type:'host',league:5,stake:25});
 await b.call({type:'division',league:3});
 await b.join(code);
 assert.equal(b.data.state.battle.league,3);
 assert.equal(b.data.state.reserve.prep,12);
 for(let round=0;round<3;round++)for(const phase of ['hero','item','block'])for(const p of [a,b]){
  await p.call({type:'play',code,round,phase,move:{slot:round,tactic:p===a?0:1,boost:0,item:null,block:null}});
 }
 await a.call({type:'finish',code});
 f.DB.raw.exec('UPDATE mvp_game_rooms SET expires=0');
 await maintain(f.env);
 await a.call();await b.call();
 assert.equal(a.data.state.report.pot+b.data.state.report.pot,50);
 for(const p of [a,b]){
  const s=p.data.state,r=s.report;
  assert.equal(s.credits,1000+r.net+r.extra);
  assert.equal(r.prep,12);assert.equal(s.duels,31);assert.equal(s.inbox.length,1);
  assert.equal(s.room,null);assert.equal(s.reserve,null);
 }
});


test('The original host redirects to the same path on MVP Rush without changing the API trust boundary',async t=>{
 const {request}=await setup(t),previous='https://mvpgame.m365.fm';
 for(const path of ['/','/de/play/?topic=bi','/ja/','/sitemap.xml','//example.org','/de/challenge/ABC222.AABBCCDDEEFF0011/']){
  for(const method of ['GET','HEAD']){
   const r=await request(previous+path,{method});
   assert.equal(r.status,301);assert.equal(r.headers.get('location'),site+path);
   assert.equal(new URL(r.headers.get('location')).origin,site);assert.ok(!r.headers.get('set-cookie'));
  }
 }
 assert.equal((await request(previous+'/api/mvpgame',{method:'POST'})).status,405);
 assert.equal((await request(api+'/api/mvpgame',{headers:{origin:previous}})).status,403);
});

test('Only earned milestones get opaque links. Only their owner can revoke them. Reset and account deletion remove shares',async t=>{
 const f=await setup(t),a=player(f),b=player(f),{request,env,DB}=f;
 const {readFileSync}=await import('node:fs');
 env.MVP_FILES={fetch(q){
  return new Response(readFileSync(new URL('../mvpgame/public'+new URL(q.url).pathname,import.meta.url)));
 }};
 env.MVP_RENDER={png(){return new Uint8Array([137,80,78,71]);}};
 await a.starter();await b.starter('apps');
 const award=(kind,id)=>({type:'shareWin',kind,id});
 const packs=award('badge','packs-1'),project=award('project','mix');
 for(const x of [project,award('badge','packs-25'),award('badge','constructor'),award('project','__proto__'),award('badge',['packs-1']),award('other','packs-1')]){
  await a.call({...x,earned:true,award:true},400);
 }
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_awards').get().n,0);
 const {award:token}=await a.call(packs);
 assert.match(token,/^[\w-]{32}$/);
 assert.equal((await a.call(packs)).award,token);
 assert.notEqual((await b.call(packs)).award,token);
 const page=(v,tail='')=>request(site+'/de/win/'+v+'/'+tail);
 const res=await page(token);
 assert.equal(res.status,200);assert.match(res.headers.get('cache-control'),/no-store/);
 const html=await res.text();
 assert.match(html,/Packfieber/);assert.ok(html.includes('/win/'+token+'/image.png'));
 assert.ok(!html.includes(a.data.member)&&!html.includes(a.data.state.company)&&!html.includes(a.data.scope));
 assert.equal((await page(token,'og.png')).headers.get('content-type'),'image/png');
 assert.equal((await page(token,'image.png')).headers.get('content-type'),'image/png');
 const revoke={...packs,type:'revokeWin',token};
 await b.call(revoke);
 assert.equal((await page(token)).status,200);
 await a.call(revoke);
 for(const tail of ['','og.png','image.png'])assert.equal((await page(token,tail)).status,404);
 const {award:replacement}=await a.call(packs);assert.notEqual(replacement,token);
 const u=DB.raw.prepare('SELECT state FROM mvp_game_players WHERE user_id=10').get();
 const state=JSON.parse(u.state);state.projects.mix=3;
 DB.raw.prepare('UPDATE mvp_game_players SET state=? WHERE user_id=10').run(JSON.stringify(state));
 const {award:done}=await a.call(project);assert.match(await (await page(done)).text(),/Bunt gemischt/);
 await b.call(project,400);
 await a.call({type:'reset'});
 assert.equal((await page(replacement)).status,404);
 assert.equal((await page(done)).status,404);
 DB.raw.exec('DELETE FROM users WHERE id=11');
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_awards').get().n,0);
});

test('A signed M365.FM session can migrate once from a single known provider, never from ambiguous or unsupported identity history',async t=>{
 const {env,request,DB}=await setup(t);
 const session=await makeSession(env,10),cookie='m365s='+session;
 const read=(extra='')=>request(api+'/api/mvpgame',{headers:{cookie:cookie+extra,origin:site}});
 DB.raw.exec("INSERT INTO user_identities(user_id,provider,sub,created) VALUES (10,'google','1',10)");
 const r=await read();
 assert.equal((await r.json()).member,'User A');
 assert.match(r.headers.get('set-cookie'),/^__Host-mvp-login=google\..*HttpOnly; Secure/);
 const provider=r.headers.get('set-cookie').split(';')[0];
 assert.equal((await (await read('; __Host-mvp-login=bad')).json()).loginRequired,true);
 DB.raw.exec("INSERT INTO user_identities(user_id,provider,sub,created) VALUES (10,'microsoft','extra',12)");
 assert.equal((await (await read()).json()).loginRequired,true);
 assert.equal((await (await read('; '+provider)).json()).member,'User A');
 DB.raw.exec("DELETE FROM user_identities WHERE provider='microsoft'; INSERT INTO audit (user_id,action,created) VALUES(10,'identity-unlink',strftime('%s','now'))");
 assert.equal((await (await read()).json()).loginRequired,true);
 DB.raw.exec("DELETE FROM audit; UPDATE users SET provider='microsoft' WHERE id=10; UPDATE user_identities SET provider='microsoft'");
 assert.equal((await (await read()).json()).loginRequired,true);
});
test('The M365.FM game entry preserves supported languages, ignores arbitrary targets and never hands an app a browser session',async t=>{
 const {env,request}=await setup(t);
 const entry=(q,opts)=>request(api+'/auth/mvprush?'+q,opts);
 const s=await makeSession(env,10);
 const headers={cookie:'m365s='+s+'; '+(await gameLogin(env,'linkedin',s)).split(';')[0]};
 const open=await entry('provider=google&lang=de&return=https://elsewhere.invalid/',{headers});
 assert.equal(open.headers.get('location'),site+'/de/play/');
 assert.match(open.headers.get('cache-control'),/no-store/);
 assert.equal((await entry('lang=zz&return=https://foreign.example')).headers.get('location'),site+'/play/');
 assert.equal((await entry('provider=microsoft')).status,403);
 assert.equal((await entry('provider=google&app_sha256=wrong')).status,400);
 assert.equal((await entry('lang=de',{method:'POST'})).status,405);
 for(const p of providersForGame){
  const hash=randomToken(32);
  const login=await entry('provider='+p+'&lang=fr&app_sha256='+hash,{headers});
  const url=new URL(login.headers.get('location'));
  assert.equal(url.origin+url.pathname,api+'/auth/login/'+p);
  assert.equal(url.searchParams.get('return'),site+'/fr/play/?app_sha256='+hash);
  assert.equal(login.headers.get('set-cookie'),null);
 }
});

test('PvP consumes a single-use card atomically on commitment even on forfeit and concurrent play',async t=>{
 const f=await setup(t),a=player(f),b=player(f);
 await a.starter();await b.starter('bi');
 const left='item-azure-2',right='item-bi-2';
 await a.call({type:'buyAction',id:left,price:0});
 assert.equal(a.data.state.actions[left],2);
 const {live:{code}}=await a.call({type:'host',league:1});await b.join(code);await a.call();
 const hero={type:'play',code,round:0,phase:'hero',move:{slot:0,tactic:0}};
 await Promise.all([a.call(hero),b.call(hero)]);
 const item=id=>({type:'play',code,round:0,phase:'item',move:{item:id,boost:0}});
 const old=a.data.rev;
 await a.call(item('item-apps-2'),400);
 await Promise.all([a.call(item(left)),b.call(item(right))]);
 await a.call();await b.call();
 assert.equal(a.data.state.actions[left],1);
 assert.ok(a.data.state.kit.item.includes(left));
 assert.equal(b.data.state.actions[right],undefined);
 assert.ok(!b.data.state.kit.item.includes(right));
 assert.equal(a.data.state.battle.debit,undefined);
 assert.equal(b.data.state.battle.teams[0].kit,undefined);
 assert.equal(a.data.state.battle.picks[0].item,left);
 await a.call({...item(left),rev:old},409);
 await a.call({type:'leave',code});await b.call();
 assert.equal(a.data.state.actions[left],1);
 assert.equal(b.data.state.actions[right],undefined);
 assert.equal(b.data.state.actions['item-bi-0'],1);
});
test('Event click, verified handoff, account-bound claim and replay after a reset',async t=>{
 const f=await setup(t),a=player(f),b=player(f);
 await a.starter();await b.starter();
 const prize='event-treff',credits=a.data.state.credits;
 const {visit}=await a.call({type:'startVisit'});
 assert.match(visit,/^\/visit\/[\w-]{32}$/);
 const nav=await f.request(site+visit,{headers:{'sec-fetch-mode':'navigate','sec-fetch-dest':'document','sec-fetch-site':'same-origin'}});
 assert.equal(nav.status,303);assert.equal(nav.headers.get('location'),'https://mvptreff.de/');
 await b.call({type:'collectEvent',prize,token:visit},400);
 await a.call({type:'collectEvent',prize,amount:5000});
 assert.equal(a.data.state.credits,credits+100);
 await a.call({type:'reset'});
 await a.starter('bi');
 assert.equal((await a.call()).events[prize],'claimed');
 await a.call({type:'startVisit'},400);
 await a.call({type:'collectEvent',prize},400);
});

test('18-contract challenge requires explicit consent, keeps stock private and settles both accounts just once',async t=>{
 const f=await setup(t),a=player(f),b=player(f);
 await a.starter();await b.starter('apps');
 await a.call({type:'host',length:4,league:1},400);
 await a.call({type:'buyAction',id:'item-azure-2'});
 await a.call({type:'host',length:18,league:1});
 const {code,length}=a.data.live;
 assert.equal(length,18);
 const {offer}=await b.call({type:'quote',code});
 assert.equal(offer.length,18);
 for(const wrong of [undefined,3,9,'18'])await b.call({type:'join',...offer,length:wrong,accept:true},400);
 await b.join(code);await a.call();
 assert.equal(a.data.state.battle.teams[0].copies['item-azure-2'],2);
 assert.equal(b.data.state.battle.teams[0].copies,undefined);
 assert.equal(b.data.state.battle.tasks.length,18);
 for(let round=0;round<18;round++){
   if(round===3)await a.call({type:'finish',code},400);
   for(const phase of ['hero','item','block']){
    const move={slot:round%3,tactic:round%3,boost:0,item:null,block:null};
    const item=round===0||round===3?'item-azure-2':null;
    if(round===6&&phase==='item')await a.call({type:'play',code,round,phase,move:{...move,item:'item-azure-2'}},400);
    await Promise.all([a.call({type:'play',code,round,phase,move:{...move,item}}),
      b.call({type:'play',code,round,phase,move})]);
   }
 }
 for(const p of [a,b]){
   await p.call();
   assert.equal(p.data.state.battle.rounds.length,18);
   assert.ok(p.data.live.expires>Date.now()/1000+6*86400);
   await p.call({type:'leave',code},400);
   await p.call({type:'finish',code});
   const s=p.data.state;
   assert.equal(s.duels,1);assert.equal(s.human,1);assert.equal(s.report.fees,54);
   assert.equal(s.report.loot.factor,3);assert.equal(s.report.played.length,18);
   assert.equal(s.inbox[0].length,18);
   await p.call({type:'finish',code},400);
   await p.call({type:'open',topic:s.inbox[0].options?.[0]});
   assert.equal(p.data.state.pack.opened.length,14+s.report.stars.tier);
 }
});


test('Alliances validate commitments, count completed hands, pay active partners once and keep membership private',async t=>{
 const f=await setup(t),a=player(f),b=player(f),c=player(f);
 for(const p of [a,b,c])await p.starter('azure');
 const create={type:'teamCreate',name:'A & B',confirm:true};
 await a.call({...create,name:'   <>'},400);
 await a.call({...create,confirm:false},400);
 await a.call(create);
 const alliance=a.data.state.alliance.code;
 assert.match(alliance,/^[A-HJ-NP-Z2-9]{10}$/);
 const join={type:'teamJoin',alliance,confirm:true};
 await a.call(join,400);
 await b.call({...join,alliance:"' OR 1=1"},400);
 await b.call({...join,alliance:alliance.toLowerCase()});
 await c.call(join);
 const week=c.data.week.week;
 assert.equal(c.data.week.members.length,3);
 assert.equal(c.data.week.members.filter(m=>m.self).length,1);
 for(const m of c.data.week.members)assert.deepEqual(Object.keys(m).sort(),['company','points','self']);
 assert.ok(!JSON.stringify(c.data.week).includes('User A'));
 const claim={type:'teamCollect',alliance,week};
 await b.call(claim,400);
 await a.call({type:'battle',mode:'cpu',league:1,length:12});
 await a.call({type:'teamLeave',alliance,confirm:true},400);
 await a.call({type:'leave'});
 await b.call({type:'teamSync'});assert.equal(b.data.week.score,0);
 const complete=async(p,n)=>{
   await p.call({type:'battle',mode:'cpu',league:1,length:n});
   for(let round=0;round<n;round++)for(const phase of ['hero','item','block']){
     await p.call({type:'play',round,phase,move:{slot:round%3,tactic:0,item:null,block:null,boost:0}});
   }
   await p.call({type:'finish'});
   const delta=p.data.state.report.teamWork.delta;
   await p.call({type:'finish'},400);
   await p.call({type:'open',topic:p.data.state.inbox[0].options?.[0]});
   await p.call({type:'close'});
   return delta;
 };
 assert.equal(await complete(a,12),12);
 assert.equal(await complete(a,3),0);
 assert.equal(a.data.week.mine,12);assert.ok(!a.data.week.ready);
 await a.call(claim,400);
 assert.ok(await complete(b,7)>=7);
 await c.call({type:'teamSync'});assert.ok(c.data.week.score>=19);
 assert.equal(c.data.week.mine,0);assert.equal(c.data.week.ready,false);
 await c.call(claim,400);
 const old=a.data.state.credits;
 const second=player(f,10);await second.call();
 const dup=await Promise.allSettled([a.call(claim),second.call(claim)]);
 assert.equal(dup.filter(x=>x.status==='fulfilled').length,1);
 await a.call();assert.equal(a.data.state.credits,old+150);assert.equal(a.data.week.claimed,true);
 await a.call(claim,400);
 await a.call({type:'teamLeave',alliance,confirm:true});assert.ok(!a.data.state.alliance);
 await a.call(create,400);
 await a.call(join);
 assert.equal(a.data.week.mine,12);assert.equal(a.data.week.claimed,true);
 const oldB=b.data.state.credits;
 await b.call({...claim,week:week-1},400);
 await b.call(claim);assert.equal(b.data.state.credits,oldB+150);
 assert.equal(b.data.state.stats.cooperation,1);
 assert.equal(b.data.state.cashbook[0].amount,150);
 await a.call({type:'reset'});
 await a.starter();await a.call(join);await a.call(claim,400);
 assert.equal(a.data.week.claimed,true);
 assert.equal(f.DB.prepare("SELECT count(*) n FROM mvp_game_alliance_work WHERE receipt IS NOT NULL").first().n,2);
});

test('Private rosters cannot overbook the last seat, and linked PvP contributes even with a delayed claim',async t=>{
 const f=await setup(t);
 for(let id=13;id<=18;id++)
   f.DB.prepare("INSERT INTO users(id,name,provider,sub,role) VALUES(?,'Another','google',?,'')").bind(id,''+id).run();
 const pilots=Array.from({length:9},()=>player(f));
 for(const p of pilots)await p.starter('bi');
 const [a,b]=pilots;
 await a.call({type:'teamCreate',name:'The Eight',confirm:true});
 const alliance=a.data.state.alliance.code;
 const join={type:'teamJoin',alliance,confirm:true};
 for(const p of pilots.slice(1,7))await p.call(join);
 const last=await Promise.allSettled(pilots.slice(7).map(p=>p.call(join)));
 assert.equal(last.filter(x=>x.status==='fulfilled').length,1);
 await a.call({type:'teamSync'});assert.equal(a.data.week.members.length,8);
 await a.call({type:'host',league:1});
 const {code}=a.data.live;
 await b.join(code);
 for(let round=0;round<3;round++)for(const phase of ['hero','item','block'])for(const p of [a,b]){
   await p.call({type:'play',code,round,phase,move:{slot:round,tactic:0,boost:0,item:null,block:null}});
 }
 await a.call({type:'finish',code});
 assert.ok(a.data.week.mine>=6);
 f.DB.prepare('UPDATE mvp_game_rooms SET expires=0 WHERE code=?').bind(code).run();
 await b.call();
 assert.ok(b.data.week.mine>=6);assert.equal(b.data.week.active,2);
 assert.equal(b.data.week.score,a.data.week.mine+b.data.week.mine);
 await b.call();
 assert.equal(b.data.state.duels,1);
});
