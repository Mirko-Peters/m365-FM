import {randomToken,sha256hex,sign} from '../src/util.js';
import {check} from './rules.js';
import {changed,saveQuery} from './storage.js';
import {book} from './public/firm.js';
import {fingerprint,registered} from './public/attendance.js';
import {TREFF,CON,CON_ID,COLLECTIBLES,OPENS,CLOSES,windowAt} from './public/collectibles.js';

export const eventActions=['startVisit','checkRegistration','collectEvent','recordRegistrations'];
const clock=()=>Math.floor(Date.now()/1000);
const ttl=15*60;
const marker=(secret,digest)=>sign(secret,'mvp-rush/m365con-27/registration/'+digest);
const notRegistered='Keine abgeschlossene Anmeldung für diese E-Mail gefunden.';
const unavailable='Der Anmeldeabgleich ist gerade nicht verfügbar.';
const already='Diese Eventprämie wurde schon abgeholt.';
const headers={'cache-control':'private, no-store','referrer-policy':'no-referrer',
 'x-robots-tag':'noindex, nofollow, noarchive','x-content-type-options':'nosniff',
 'content-security-policy':"default-src 'none'; frame-ancestors 'none'"};
const fail=()=>new Response(null,{status:404,headers});

// A tenable visit is the navigation from the game. The destination receives
// no account data. GET can record the handoff but can never credit a wallet.
export async function visit(env,req,time=clock()){
 const token=new URL(req.url).pathname.match(/^\/visit\/([A-Za-z0-9_-]{32})$/)?.[1];
 const h=req.headers,allowed=(k,v)=>!h.has(k)||h.get(k)===v;
 if(!token||req.method!=='GET'||!allowed('sec-fetch-mode','navigate')||!allowed('sec-fetch-dest','document')||
    !allowed('sec-fetch-site','same-origin')||/prefetch|prerender/i.test([h.get('purpose'),h.get('sec-purpose')].join(' ')))return fail();
 const r=await env.DB.prepare(`UPDATE mvp_game_collectibles SET verified=?,token=NULL
   WHERE token=? AND prize=? AND issued>? AND collected IS NULL AND verified IS NULL`)
   .bind(time,await sha256hex(token),TREFF,time-ttl).run();
 if(!r.meta.changes)return fail();
 return new Response(null,{status:303,headers:{...headers,location:COLLECTIBLES[TREFF].url}});
}

export async function eventInfo(db,uid,time=clock()){
 const rows=await db.prepare('SELECT prize,verified,collected FROM mvp_game_collectibles WHERE user_id=?').bind(uid).all();
 const events={phase:windowAt(time),now:time};
 for(const x of rows.results){
   if(!Object.hasOwn(COLLECTIBLES,x.prize))continue;
   if(x.collected)events[x.prize]='claimed';
   else if(x.verified)events[x.prize]=x.prize===CON&&time>=OPENS&&x.verified<OPENS?'recheck':'ready';
 }
 return events;
}

// Reference https://app.heysummit.com/api/v2/schema/ (v2). Exact event,
// verified email AND registered status. A talk booking is not live attendance.
// Only called on explicit user request. No logs of URL, response or address.
export async function checkHeySummit(key,email,fetcher=fetch){
 if(!key)return null;
 const u=new URL('https://app.heysummit.com/api/v2/events/'+CON_ID+'/attendees/');
 u.searchParams.set('email',email);
 u.searchParams.set('registration_status','4');
 try{
   const r=await fetcher(u.href,{method:'GET',redirect:'manual',cache:'no-store',
     headers:{authorization:'Token '+key,accept:'application/json'},signal:AbortSignal.timeout(9000)});
   if(r.status!==200||Number(r.headers.get('content-length'))>256000){
     await r.body?.cancel();return null;
   }
   const s=await r.text();
   if(s.length>256000)return null;
   const data=JSON.parse(s);
   const list=Array.isArray(data)?data:Array.isArray(data?.results)?data.results:data?.id?[data]:null;
   if(!list)return null;
   return list.some(a=>a&&String(a.event_id)===String(CON_ID)&&typeof a.email==='string'&&
     a.email.trim().toLowerCase()===email&&registered(a.registration_status));
 }catch{return null;}
}

// A host can also import an event-scoped, verified list if the event key is
// unavailable. Only browser-side hashes arrive and only HMACs are persisted.
async function record(env,u,a,time){
 check(u.admin===true&&a.special===CON&&a.confirm===true&&time<CLOSES&&env.SESSION_SECRET);
 const hashes=a.hashes;
 check(Array.isArray(hashes)&&hashes.length>0&&hashes.length<=24&&hashes.every(h=>typeof h==='string'&&/^[0-9a-f]{64}$/.test(h)));
 const rows=await Promise.all(hashes.map(h=>marker(env.SESSION_SECRET,h)));
 const expires=Math.min(CLOSES,time+7*86400);
 await env.DB.batch(rows.map(h=>env.DB.prepare(`INSERT INTO mvp_game_attendance(session_key,proof,expires) VALUES(?,?,?)
   ON CONFLICT(session_key,proof) DO UPDATE SET expires=excluded.expires`).bind(CON,h,expires)));
}

const owns=`EXISTS (SELECT 1 FROM mvp_game_players WHERE user_id=? AND rev=? AND pid=?)`;
async function verifyRegistration(env,u,a,time,fetcher){
 check(time<CLOSES,'Die Aktion ist beendet.');
 check(a.confirm===true&&env.SESSION_SECRET);
 const uid=u.member.id,d=env.DB;
 const mail=await d.prepare('SELECT email FROM mail_addr WHERE user_id=? AND verified=1').bind(uid).first();
 const email=mail?.email?.trim().toLowerCase();
 check(email&&email.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email),'Bestätige zuerst deine E-Mail bei M365.FM.');
 const hash=await marker(env.SESSION_SECRET,await fingerprint(CON,email));
 const byHost=await d.prepare('SELECT 1 AS ok FROM mvp_game_attendance WHERE session_key=? AND proof=? AND expires>?')
   .bind(CON,hash,time).first();
 // A second check is required at the event if the first was in advance.
 const start=await d.prepare(`INSERT INTO mvp_game_collectibles(user_id,prize,issued)
   SELECT ?,?,? WHERE ${owns}
   ON CONFLICT(user_id,prize) DO UPDATE SET issued=excluded.issued
    WHERE collected IS NULL AND (issued<=? OR (issued<? AND ?>=?) OR ?=1)`)
   .bind(uid,CON,time,uid,u.rev,u.pid,time-60,OPENS,time,OPENS,byHost?1:0).run();
 check(start.meta.changes,'Bitte warte eine Minute und prüfe erneut.');
 const found=byHost?true:await checkHeySummit(env.HEYSUMMIT_API_KEY,email,fetcher);
 check(found!==null,unavailable);
 check(found,notRegistered);
 const r=await d.prepare(`UPDATE OR IGNORE mvp_game_collectibles SET verified=?,proof=?
    WHERE user_id=? AND prize=? AND collected IS NULL AND issued=? AND ${owns}
    AND EXISTS(SELECT 1 FROM mail_addr WHERE user_id=? AND verified=1 AND email=?)`)
   .bind(time,hash,uid,CON,time,uid,u.rev,u.pid,uid,mail.email).run();
 check(r.meta.changes,'Diese Anmeldung ist bereits einem anderen Konto zugeordnet oder hat sich geändert.');
}

async function collect(d,u,prize,time){
 const uid=u.member.id,serial=randomToken(12),begin=prize===CON?OPENS:0;
 check(prize===TREFF||windowAt(time)==='live','Diese Karte gibt es nur während der M365Con 2027.');
 check(!u.state.keeps?.[prize],already);
 const eligible=await d.prepare('SELECT verified,collected FROM mvp_game_collectibles WHERE user_id=? AND prize=?').bind(uid,prize).first();
 check(!eligible?.collected,already);
 check(eligible?.verified&&eligible.verified>=begin,'Die Bestätigung steht noch aus.');
 const snapshot={...u.state,keeps:{...u.state.keeps,[prize]:{stamp:time,serial}},
   cashbook:[...(u.state.cashbook||[])]};
 book(snapshot,prize,COLLECTIBLES[prize].credits,time*1000);
 // The second statement only matches the fresh, unpredictable receipt from
 // this transaction. Concurrent tabs can't spend a visit twice or lose a win.
 const [receipt,save]=await d.batch([
  d.prepare(`UPDATE mvp_game_collectibles SET collected=?,serial=?,token=NULL
    WHERE user_id=? AND prize=? AND verified>=? AND collected IS NULL AND ${owns}`)
   .bind(time,serial,uid,prize,begin,uid,u.rev,u.pid),
  saveQuery(d,{...u,state:snapshot},'AND EXISTS(SELECT 1 FROM mvp_game_collectibles WHERE user_id=? AND prize=? AND serial=?)',[uid,prize,serial])
 ]);
 changed(receipt);changed(save);
 u.state=snapshot;u.rev++;
}

export async function eventAction(env,u,a,time=clock(),fetcher=fetch){
 const uid=u.member.id,d=env.DB,s=u.state;
 if(a.type==='recordRegistrations')return record(env,u,a,time);
 check(u.rev&&s.starter&&!s.inbox.length,'Öffne erst beide Startbooster.');
 check(!s.room&&!s.battle&&!s.pack&&!s.report,'Beende zuerst dein Duell oder deinen Booster.');
 if(a.type==='collectEvent'){
   check([TREFF,CON].includes(a.prize));
   return collect(d,u,a.prize,time);
 }
 if(a.type==='checkRegistration'){
   check(!s.keeps?.[CON],already);
   return verifyRegistration(env,u,a,time,fetcher);
 }
 check(a.type==='startVisit'&&!s.keeps?.[TREFF],already);
 const token=randomToken(24);
 const r=await d.prepare(`INSERT INTO mvp_game_collectibles(user_id,prize,token,issued)
   SELECT ?,?,?,? WHERE ${owns}
   ON CONFLICT(user_id,prize) DO UPDATE SET token=excluded.token,issued=excluded.issued
   WHERE collected IS NULL AND verified IS NULL`)
   .bind(uid,TREFF,await sha256hex(token),time,uid,u.rev,u.pid).run();
 if(!r.meta.changes){
   const info=await eventInfo(d,uid,time);
   check(info[TREFF]==='ready',already);
   return collect(d,u,TREFF,time);
 }
 return '/visit/'+token;
}

export function cleanupEvents(db,time){
 return [
  db.prepare(`DELETE FROM mvp_game_collectibles WHERE collected IS NULL AND
     ((prize=? AND (verified IS NULL AND issued<=? OR issued<=?)) OR (prize=? AND ? >= ?))`)
     .bind(TREFF,time-ttl,time-7*86400,CON,time,CLOSES),
  db.prepare('UPDATE mvp_game_collectibles SET proof=NULL WHERE prize=? AND proof IS NOT NULL AND ?>=?').bind(CON,time,CLOSES)
 ];
}
