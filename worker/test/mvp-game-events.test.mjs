import test from 'node:test';
import assert from 'node:assert/strict';
import {gameDb} from './mvp-game-db.mjs';
import {act,fresh,team,RuleError,battle} from '../mvpgame/engine.js';
import {catalog,topicIds} from '../mvpgame/public/world.js';
import {saveQuery,Conflict} from '../mvpgame/storage.js';
import {checkHeySummit,eventAction,eventInfo,cleanupEvents,visit} from '../mvpgame/events.js';
import {TREFF,CON,CON_ID,OPENS,CLOSES,windowAt} from '../mvpgame/public/collectibles.js';
import {registrations,fingerprint} from '../mvpgame/public/attendance.js';
import {resolveRound} from '../mvpgame/public/tactics.js';
import {proof} from '../mvpgame/rewards.js';
import {gameSite} from '../mvpgame/service.js';

const site='https://mvprush.m365.fm',now=OPENS-7200;
const address='al+test@example.test';
const data={id:12,email:address,registration_status:'Registered',event_id:CON_ID};
const positive=async()=>Response.json({results:[data]});
const reg={type:'checkRegistration',confirm:true};
const go={type:'startVisit'};
const collect=prize=>({type:'collectEvent',prize,credits:999999,verified:true});
const people=catalog({profiles:topicIds.map((k,i)=>({id:'00000000-0000-0000-0000-'+String(i).padStart(12,'0'),name:k,topics:[k]}))});
function setup(t){
 const DB=gameDb();
 t.after(()=>DB.raw.close());
 DB.raw.exec(`INSERT INTO users(id,name) VALUES (1,'A'),(2,'B'),(3,'Host');
  INSERT INTO mail_addr(user_id,email,verified) VALUES(1,'AL+test@example.test',1),(2,'al+test@example.test',0);`);
 const env={DB,HEYSUMMIT_API_KEY:'unit-test',SESSION_SECRET:crypto.randomUUID()};
 function account(id){
   const state=fresh(),u={pid:'u:'+id,member:{id},state,rev:0,admin:id===3};
   act(state,{type:'starter',topic:'azure'},people,()=>0);
   act(state,{type:'open'},people,()=>.99);
   act(state,{type:'close'},people);
   saveQuery(DB,u).run();u.rev=1;
   return u;
 }
 return {DB,env,a:account(1),b:account(2),host:account(3)};
}
test('Only an actual navigation on a fresh single-use visit can unlock 100 credits',async t=>{
 const {DB,env,a,b}=setup(t),before=a.state.credits;
 await assert.rejects(eventAction(env,a,collect(TREFF),now),RuleError);
 const path=await eventAction(env,a,go,now);
 assert.match(path,/^\/visit\/[\w-]{32}$/);
 const headers={'sec-fetch-mode':'navigate','sec-fetch-dest':'document','sec-fetch-site':'same-origin'};
 const req=options=>new Request(site+path,options);
 for(const extra of [{'sec-fetch-site':'cross-site'},{'sec-fetch-mode':'cors'},{'sec-fetch-dest':'image'},{'sec-purpose':'prefetch;prerender'}])
  assert.equal((await visit(env,req({headers:{...headers,...extra}}),now)).status,404);
 assert.equal((await visit(env,req({method:'HEAD'}),now)).status,404);
 assert.equal((await visit(env,req(),now+900)).status,404);
 const out=await visit(env,new Request(site+path+'?to=https://example.test/',{headers}),now+8);
 assert.equal(out.status,303);assert.equal(out.headers.get('location'),'https://mvptreff.de/');
 assert.equal(out.headers.get('referrer-policy'),'no-referrer');assert.match(out.headers.get('cache-control'),/no-store/);
 assert.equal((await visit(env,req({headers}),now+10)).status,404);
 assert.equal(a.state.credits,before);
 assert.equal((await eventInfo(DB,1,now+8))[TREFF],'ready');
 await assert.rejects(eventAction(env,b,collect(TREFF),now+8),RuleError);
 const tabs=[a,structuredClone(a)];
 const result=await Promise.allSettled(tabs.map(tab=>eventAction(env,tab,collect(TREFF),now+9)));
 assert.equal(result.filter(r=>r.status==='fulfilled').length,1);
 const row=DB.prepare('SELECT state FROM mvp_game_players WHERE user_id=1').first();
 const s=JSON.parse(row.state);
 assert.equal(s.credits,before+100);assert.equal(s.cashbook[0].reason,TREFF);
 assert.ok(s.keeps[TREFF].serial);assert.equal(s.cards[TREFF],undefined);
 assert.equal((await eventInfo(DB,1,now+10))[TREFF],'claimed');
 const reset={...a,state:{...fresh(),starter:'azure'},rev:1};
 await assert.rejects(eventAction(env,reset,go,now+11),RuleError);
 await assert.rejects(eventAction(env,reset,collect(TREFF),now+12),RuleError);
 const url=await eventAction(env,b,go);
 assert.equal((await gameSite(env,new Request(site+url,{headers}))).status,303);
});
test('Stale revision cannot burn an earned pin, deleting the account removes the receipt',async t=>{
 const {DB,env,a}=setup(t),old=structuredClone(a);
 const path=await eventAction(env,a,go,now);
 await visit(env,new Request(site+path),now+1);
 saveQuery(DB,a).run();a.rev++;
 await assert.rejects(eventAction(env,old,collect(TREFF),now+2),Conflict);
 assert.equal((await eventInfo(DB,1,now+2))[TREFF],'ready');
 await eventAction(env,a,collect(TREFF),now+2);
 DB.raw.exec('DELETE FROM users WHERE id=1');
 assert.equal((await eventInfo(DB,1,now+2))[TREFF],undefined);
});
test('HeySummit v2 checks an exact email, event and completed registration without forwarding the token',async()=>{
 assert.equal(await checkHeySummit('',address),null);
 let query;
 assert.ok(await checkHeySummit('unit',address,async(url,opts)=>{
  query=[url,opts];
  return Response.json([data]);
 }));
 const [url,options]=query,u=new URL(url);
 assert.equal(u.origin+u.pathname,'https://app.heysummit.com/api/v2/events/229506/attendees/');
 assert.equal(u.searchParams.get('email'),address);assert.equal(u.searchParams.get('registration_status'),'4');
 assert.equal(options.headers.authorization,'Token unit');assert.equal(options.redirect,'manual');
 assert.equal(options.method,'GET');assert.equal(options.cache,'no-store');
 for(const invalid of [{registration_status:3},{registration_status:'Not registered'},{email:'x@example.test'},{event_id:229505},{event_id:undefined}]){
   assert.equal(await checkHeySummit('unit',address,async()=>Response.json([{...data,...invalid}])),false);
 }
 assert.equal(await checkHeySummit('unit',address,async()=>Response.redirect('https://example.test')),null);
 assert.equal(await checkHeySummit('unit',address,async()=>Response.json({message:'no'})),null);
 assert.equal(await checkHeySummit('unit',address,async()=>{throw Error('no');}),null);
});
test('Registration is separate from attendance, requires consent, recheck, Berlin dates and one reward per confirmed address',async t=>{
 const {DB,env,a,b}=setup(t),before=a.state.credits;
 assert.equal(windowAt(OPENS-1),'soon');assert.equal(windowAt(OPENS),'live');
 assert.equal(windowAt(CLOSES-1),'live');assert.equal(windowAt(CLOSES),'past');
 assert.equal(new Date(OPENS*1000).toISOString(),'2027-01-10T23:00:00.000Z');
 assert.equal(new Date(CLOSES*1000).toISOString(),'2027-01-22T23:00:00.000Z');
 await assert.rejects(eventAction(env,b,reg,now,positive),RuleError);
 await assert.rejects(eventAction(env,a,{...reg,confirm:false},now,positive),RuleError);
 await eventAction(env,a,reg,now,positive);
 assert.equal((await eventInfo(DB,1,now))[CON],'ready');
 assert.equal((await eventInfo(DB,1,OPENS))[CON],'recheck');
 await assert.rejects(eventAction(env,a,collect(CON),OPENS-1),RuleError);
 await assert.rejects(eventAction(env,a,collect(CON),OPENS),RuleError);
 await eventAction(env,a,reg,OPENS,positive);
 await assert.rejects(eventAction(env,a,collect(CON),CLOSES),RuleError);
 await eventAction(env,a,collect(CON),CLOSES-1);
 assert.equal(a.state.credits,before+300);assert.ok(a.state.keeps[CON]);
 DB.raw.exec('UPDATE mail_addr SET verified=1 WHERE user_id=2');
 await assert.rejects(eventAction(env,b,reg,CLOSES-1,positive),RuleError);
 await assert.rejects(eventAction(env,b,collect(CON),CLOSES-1),RuleError);
 await assert.rejects(proof(env,a,{type:'redeemProof',special:'session-917909'},people,CLOSES-1),RuleError);
 const rows=()=>DB.prepare('SELECT * FROM mvp_game_collectibles').all().results;
 assert.ok(!JSON.stringify(rows()).toLowerCase().includes('@example.test'));
 await DB.batch(cleanupEvents(DB,CLOSES));
 assert.equal(rows().length,1);assert.equal(rows()[0].proof,null);
});
test('CSV registrations require the event, a positive status, admin rights and a verified matching address',async t=>{
 const {DB,env,a,b,host}=setup(t);
 assert.throws(()=>registrations('Talk ID,Email,Attended Live\n1,a@example.test,yes',CON_ID));
 const csv='Event ID,Email,Registration Status\\n229506,AL+test@example.test,Registered\\n229506,c@example.test,4\\n229506,c@example.test,Cancelled\\n229505,b@example.test,4'.replaceAll('\\n','\n');
 assert.deepEqual(registrations(csv,CON_ID),[address]);
 const hashes=[await fingerprint(CON,address)],upload={type:'recordRegistrations',special:CON,hashes,confirm:true};
 await assert.rejects(eventAction(env,a,upload,OPENS));
 await eventAction(env,host,upload,OPENS);
 const row=DB.prepare('SELECT * FROM mvp_game_attendance WHERE session_key=?').bind(CON).first();
 assert.notEqual(row.proof,hashes[0]);assert.equal(row.expires,OPENS+7*86400);
 env.HEYSUMMIT_API_KEY='';
 await eventAction(env,a,reg,OPENS);
 await assert.rejects(eventAction(env,b,reg,OPENS),RuleError);
 await eventAction(env,a,collect(CON),OPENS);
 assert.ok(a.state.keeps[CON]);
});
test('Retained collectibles grant each passive once, no squad position and no extra player information',t=>{
 const {a}=setup(t);
 a.state.keeps={[CON]:{serial:'hidden'},[TREFF]:{serial:'hidden'}};
 const t1=team(a.state,people),t2=structuredClone(t1);
 t2.pin=false;t2.ticket=false;
 const b=battle('room',t1,t2,()=>.05);
 b.teams.forEach(team=>team.cards.forEach((c,i)=>c.origin=i%2?'apps':'azure'));
 assert.ok(!JSON.stringify(b).includes('hidden'));
 for(let n=0;n<3;n++){
   const r=resolveRound(b,[0,1].map(()=>({slot:n,tactic:0,boost:0,item:null,block:null})));
   assert.equal(r.details[0].teamwork||0,Number(n===1));
   assert.equal(r.details[0].applause||0,Number(n===2));
   assert.equal(r.total[0]-r.total[1],n===0?0:1);
   b.rounds.push(r);
 }
});
