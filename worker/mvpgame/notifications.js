import {sendPush} from '../src/push.js';
import {nativeEnabled,nativeEndpoint,firebaseSender} from './firebase.js';
import {b64u} from '../src/util.js';
import {check} from './engine.js';
import {game,LANGS} from './public/lang.js';
import {notices} from './notices.js';
import {seat} from './rooms.js';
import {today} from './public/firm.js';

const seconds=()=>Math.floor(Date.now()/1000);
const validity=90*86400;
export const subscriptionKey=env=>env.VAPID_PRIVATE_JWK&&env.VAPID_SUBJECT&&env.VAPID_PUBLIC||'';
const disabled=()=>({turns:false,daily:false});
const bad='Diese Push-Anmeldung ist ungültig.';
export function validEndpoint(value){
 if(typeof value!=='string'||value.length>1024||!/^https:\/\/[!-~]+$/.test(value))return false;
 try{
   const u=new URL(value);
   if(u.username||u.password||u.port||u.hash||u.href!==value||u.protocol!=='https:')return false;
   if(u.hostname==='fcm.googleapis.com')return !u.search&&/^\/(?:fcm\/send|wp)\/[a-zA-Z0-9_:.-]{20,}$/.test(u.pathname);
   if(u.hostname==='updates.push.services.mozilla.com')return !u.search&&/^\/wpush\/v[12]\/[a-zA-Z0-9_=-]{20,}$/.test(u.pathname);
   if(u.hostname==='web.push.apple.com')return !u.search&&/^\/[A-Za-z0-9_=-]{20,}$/.test(u.pathname);
   if(/^(?:[a-z0-9-]+\.)?notify\.windows\.com$/.test(u.hostname))return /^\/w(?:ns)?\/?$/.test(u.pathname)&&/^\?token=/.test(u.search);
 }catch{}
 return false;
}
async function validate(sub){
 const {p256dh,auth}=sub?.keys||{};
 check(validEndpoint(sub?.endpoint)&&typeof p256dh==='string'&&typeof auth==='string'&&
   /^[a-zA-Z0-9_-]{87}$/.test(p256dh)&&/^[a-zA-Z0-9_-]{22}$/.test(auth),bad);
 try{await crypto.subtle.importKey('raw',b64u.dec(p256dh),{name:'ECDH',namedCurve:'P-256'},false,[]);}
 catch{check(false,bad);}
 return {p256dh,auth,endpoint:sub.endpoint};
}
export async function preference(env,uid,a){
 const d=env.DB,now=seconds();
 const {endpoint,auth,p256dh}=await validate(a.subscription);
 if(a.type==='pushStatus'){
  const prev=await d.prepare('SELECT user_id,turns,daily,touched FROM mvp_game_push WHERE endpoint=? AND auth=? AND p256dh=?')
    .bind(endpoint,auth,p256dh).first();
  if(!prev)return disabled();
  if(prev.user_id!==uid||prev.touched<now-validity){
   // A shared browser switched accounts. Do not transfer consent.
   await d.prepare('DELETE FROM mvp_game_push WHERE endpoint=? AND user_id=? AND auth=? AND touched=?')
      .bind(endpoint,prev.user_id,auth,prev.touched).run();
   return disabled();
  }
  if(prev.touched<now-86400)await d.prepare('UPDATE mvp_game_push SET touched=? WHERE endpoint=? AND user_id=?').bind(now,endpoint,uid).run();
  return {turns:!!prev.turns,daily:!!prev.daily};
 }
 const {lang,daily,turns}=a;
 check(a.type==='pushSave'&&typeof daily==='boolean'&&typeof turns==='boolean'&&typeof lang==='string'&&Object.hasOwn(LANGS,lang),bad);
 if(!daily&&!turns){
  await forgetDevice(d,uid,endpoint);
  return disabled();
 }
 check(!!subscriptionKey(env),'Push ist gerade nicht verfügbar.');
 // At most six active browser subscriptions per account. Unknown endpoints
 // cannot evict a device by playing a game or sending arbitrary strings.
 const saved=await d.prepare(`INSERT INTO mvp_game_push(endpoint,user_id,auth,p256dh,lang,daily,turns,touched,seen)
   SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM mvp_game_push WHERE user_id=? AND endpoint<>?)<6
   ON CONFLICT(endpoint) DO UPDATE SET user_id=excluded.user_id,auth=excluded.auth,p256dh=excluded.p256dh,
      lang=excluded.lang,daily=excluded.daily,turns=excluded.turns,touched=excluded.touched,seen=excluded.seen
   WHERE mvp_game_push.user_id=excluded.user_id OR (mvp_game_push.auth=excluded.auth AND mvp_game_push.p256dh=excluded.p256dh)`)
  .bind(endpoint,uid,auth,p256dh,lang,Number(daily),Number(turns),now,now,uid,endpoint).run();
 check(saved.meta.changes===1,'Diese Push-Anmeldung ist ungültig.');
 return {turns,daily};
}
export async function forgetDevice(d,uid,endpoint){
 if(validEndpoint(endpoint))await d.prepare('DELETE FROM mvp_game_push WHERE user_id=? AND endpoint=?').bind(uid,endpoint).run();
}
export async function present(d,uid){
 const at=seconds();
 await d.prepare('UPDATE mvp_game_push SET seen=? WHERE user_id=? AND turns=1 AND seen<?').bind(at,uid,at-6).run();
}
async function dispatch(env,sub,kind,send,native){
 const {lang,endpoint}=sub;
 const phone=nativeEndpoint(endpoint);
 if((!phone&&!validEndpoint(endpoint))||!Object.hasOwn(notices,lang))return false;
 try{
  const payload={body:notices[lang][kind],lang,path:game(lang),tag:kind?'rush-duel':'rush-daily'};
  const opts={redirect:'manual',ttl:kind===1?900:21600,urgency:kind?'high':'normal',signal:AbortSignal.timeout(8500)};
  // No DB handle for the general-purpose sender. A revoked game
  // subscription can only remove its own row, never a community topic.
  const answer=phone?await native(sub,payload,opts):await send({VAPID_PRIVATE_JWK:env.VAPID_PRIVATE_JWK,VAPID_SUBJECT:env.VAPID_SUBJECT,VAPID_PUBLIC:env.VAPID_PUBLIC},sub,payload,opts);
  if(answer.gone)await env.DB.prepare('DELETE FROM mvp_game_push WHERE endpoint=? AND user_id=? AND auth=?')
       .bind(endpoint,sub.user_id,sub.auth).run();
  return !!answer.ok;
 }catch{return false;}
}
export async function turnReminder(env,r,pid,send=sendPush,native=firebaseSender(env)){
 const web=!!subscriptionKey(env),phone=nativeEnabled(env);
 if((!web&&!phone)||!r?.guest||!r.host||r.expires<=seconds())return;
 const side=seat(r,pid);
 if(side<0)return;
 const p=JSON.parse(r.data),other=1-side;
 // Only notify when that player can do something. A first secret
 // selection never signals the opponent. Both players see the same reveal.
 if(p.pending?.some(Boolean)||!p.teams)return;
 const target=other===0?r.host:r.guest,at=seconds(),finished=p.rounds.length===(p.tasks?.length||3);
 const rows=await env.DB.prepare(`UPDATE mvp_game_push SET last_turn=?
  WHERE turns=1 AND touched>=? AND seen<? AND last_turn<?
    AND (CASE WHEN endpoint LIKE 'fcm:%' THEN ? ELSE ? END)=1 AND user_id=(
    SELECT u.id FROM mvp_game_players a JOIN users u ON u.id=a.user_id
    JOIN mvp_game_rooms r ON r.code=json_extract(a.state,'$.room')
    WHERE a.pid=? AND r.code=? AND r.rev=? AND u.banned=0 AND u.merged_into IS NULL)
  RETURNING endpoint,user_id,auth,p256dh,lang`).bind(at,at-validity,at-10,at-10,+phone,+web,target,r.code,r.rev).all();
 await Promise.all(rows.results.map(row=>dispatch(env,row,finished?2:1,send,native)));
}
export async function dailyReminder(env,send=sendPush,native=firebaseSender(env)){
 const web=!!subscriptionKey(env),phone=nativeEnabled(env);
 if(!web&&!phone)return {due:0,sent:0};
 const day=today(),at=seconds(),d=env.DB;
 // Atomic per-device claim. Concurrent retries never double-send. Another
 // batch can be delivered by the site's existing quarter-hour maintenance.
 const rows=await d.prepare(`UPDATE mvp_game_push SET last_day=? WHERE endpoint IN (
    SELECT q.endpoint FROM mvp_game_push q JOIN users u ON u.id=q.user_id
    JOIN mvp_game_players a ON a.user_id=q.user_id
    WHERE q.daily=1 AND q.last_day<? AND q.touched>=? AND u.banned=0 AND u.merged_into IS NULL
    AND (CASE WHEN q.endpoint LIKE 'fcm:%' THEN ? ELSE ? END)=1
    AND coalesce(json_extract(a.state,'$.daily.day'),0)<? ORDER BY q.last_day LIMIT 48
  ) RETURNING endpoint,user_id,auth,p256dh,lang`).bind(day,day,at-validity,+phone,+web,day).all();
 let sent=0;
 for(let i=0;i<rows.results.length;i+=6){
   const results=await Promise.all(rows.results.slice(i,i+6).map(row=>dispatch(env,row,0,send,native)));
   sent+=results.filter(Boolean).length;
 }
 return {due:rows.results.length,sent};
}
export async function prunePush(d,at=seconds()){
 await d.prepare(`DELETE FROM mvp_game_push WHERE touched<?
  OR (endpoint LIKE 'fcm:%' AND CAST(substr(endpoint,5,10) AS INTEGER)<=?)`).bind(at-validity,at).run();
}
