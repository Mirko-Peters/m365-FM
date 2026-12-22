import {battle,check,dice,play,settle,team,upgradeState,prepareBattle,reserve,refund,consumeAction} from './engine.js';
import {saveResult,settlementWrites} from './alliance.js';
import {finished,validLength} from './public/format.js';
import {awardBadges} from './public/goals.js';
import {book,selected,canStake,leagueCost} from './public/firm.js';
import {randomToken} from '../src/util.js';
import {saveQuery,changed,Conflict} from './storage.js';
const seconds=()=>Math.floor(Date.now()/1000);
const roomKey=()=>Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(dice()*32)]).join('');
const rawRoom=(d,code)=>d.prepare('SELECT * FROM mvp_game_rooms WHERE code=?').bind(code).first();
export const seat=(r,pid)=>r.host===pid?0:r.guest===pid?1:-1;
const usable=r=>r&&r.expires>seconds();
const absent='Raum nicht gefunden, bereits belegt oder abgelaufen.';
async function loadRoom(d,code){
 const r=await rawRoom(d,code);
 if(!usable(r))return null;
 if(r.host&&r.guest)return r;
 const game=JSON.parse(r.data);
 if(!game.rounds)return r.host?r:null;
 if(!finished(game)||!r.host&&!r.guest)return null;
 const removed=r.host?1:0;
 game.teams[removed].name='Gast Consulting';game.teams[removed].emblem=null;
 return {...r,host:r.host||'closed',guest:r.guest||'closed',data:JSON.stringify(game)};
}
function reload(u,row){
 if(!row)throw new Conflict();
 u.state=upgradeState(JSON.parse(row.state));u.rev=row.rev;
}
const latest=(d,u)=>d.prepare('SELECT state,rev FROM mvp_game_players WHERE pid=? AND user_id=?').bind(u.pid,u.member.id).first();
// Claim the room and every still interested save in one D1 transaction.
// If either player moved, reset or left meanwhile, no part of the settlement
// is written. A waiting seat gets everything back. An active walkover costs
// the quitter the stake. Two inactive players split it.
export async function closeRoom(d,r,quitter=null){
 const g=JSON.parse(r.data),joined=!!g.rounds,complete=finished(g);
 check(!complete||quitter===null,'Bitte hole deine Belohnung ab.');
 const rows=await d.prepare("SELECT pid,user_id,rev,state FROM mvp_game_players WHERE pid IN (?,?) AND json_extract(state,'$.room')=?").bind(r.host,r.guest,r.code).all();
 const entries=rows.results.map(row=>({pid:row.pid,member:{id:row.user_id},rev:row.rev,state:upgradeState(JSON.parse(row.state))}));
 const nonce=randomToken(12);
 const condition=entries.map(()=>' AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=?)').join('');
 const first=d.prepare("UPDATE mvp_game_rooms SET data=json_set(data,'$.closing',?) WHERE code=? AND rev=?"+condition)
   .bind(nonce,r.code,r.rev,...entries.flatMap(x=>[x.pid,x.rev]));
 const guard="code=? AND rev=? AND json_extract(data,'$.closing')=?";
 const keys=[r.code,r.rev,nonce];
 const batch=[first];
 const winner=quitter!==null?1-quitter:!r.host?1:!r.guest?0:
  !g.pending?.some(Boolean)?-1:g.pending[0]?0:1;
 for(const u of entries){
  const s=u.state,i=seat(r,u.pid),start=s.credits;
  if(complete)settle(s,prepareBattle(g),i);
  else{
   if(!joined)refund(s);
   else if(s.reserve){
     const pot=(winner===-1?1:winner===i?2:0)*s.reserve.stake;
     book(s,winner===i?'pot':'refund',pot);
     book(s,'refund',Math.max(0,s.reserve.prep-leagueCost(g.league||1)));
   }
   s.notice={key:nonce,kind:!joined?'cancel':winner===i?'forfeit':winner<0?'expired':'left',amount:s.credits-start};
   s.room=null;s.reserve=null;
  }
  const extra='AND EXISTS(SELECT 1 FROM mvp_game_rooms WHERE '+guard+')';
  if(complete)batch.push(...settlementWrites(d,u,extra,keys));
  else batch.push(saveQuery(d,u,extra,keys));
 }
 batch.push(d.prepare('DELETE FROM mvp_game_rooms WHERE '+guard).bind(...keys));
 const writes=await d.batch(batch);
 for(const w of writes)changed(w);
}
export async function activeRoom(d,u){
 if(!u.state.room)return null;
 const code=u.state.room,r=await rawRoom(d,code);
 if(r&&seat(r,u.pid)>=0){
  if(usable(r)){
   if(r.host&&r.guest)return r;
   const g=JSON.parse(r.data);
   if(!g.rounds&&r.host)return r;
   if(finished(g))return loadRoom(d,r.code);
  }
  await closeRoom(d,r);
  reload(u,await latest(d,u));
  return null;
 }
 // Usually another request closed the room. Check the latest revision
 // before recovering a genuinely orphaned reservation.
 reload(u,await latest(d,u));
 if(u.state.room===code){
   refund(u.state);u.state.room=null;
   changed(await saveQuery(d,u).run());u.rev++;
 }
 return null;
}
export async function offer(d,u,a){
 const code=String(a.code||'').trim().toUpperCase();
 check(/^[A-HJ-NP-Z2-9]{6}$/.test(code),'Der Code hat sechs Zeichen.');
 const r=await loadRoom(d,code);
 check(r&&!r.guest&&r.host!==u.pid,absent);
 const {host,stake=0,length=3,token=''}=JSON.parse(r.data);
 check(!Object.hasOwn(a,'token')||a.token===token,absent);
 const league=Math.min(selected(u.state),host.league||1);
 return {code,token,name:host.name,length,league,stake,prep:leagueCost(league),expires:r.expires};
}
export async function createOrJoin(d,u,a,db){
 const s=u.state;
 check(!s.pack&&!s.inbox.length&&!s.report&&!s.battle&&!s.room&&s.starter,'Öffne erst deine Booster.');
 const own=team(s,db);
 const join=a.type==='join';
 const plan=join?await offer(d,u,a):null;
 const code=plan?.code||roomKey();
 const stake=plan?.stake??a.stake??0,league=plan?.league||own.league;
 check(!join||a.accept===true&&a.stake===stake&&a.token===plan.token,'Bitte bestätige den Einsatz.');
 const length=a.length===undefined?3:a.length;
 check(validLength(length)&&(!join||length===plan.length),'Bitte bestätige die Anzahl der Aufträge.');
 check(a.league===league,'Bitte bestätige die Liga.');
 check(canStake(s,league,stake),'Einsatz oder Pitch zu teuer.');
 reserve(s,league,stake);s.room=code;
 if(join){
   const r=await loadRoom(d,code);
   check(r&&!r.guest&&r.host!==u.pid,absent);
   const saved=JSON.parse(r.data);
   check((saved.token||'')===plan.token,absent);
   const game=battle('room',saved.host,own,dice,Math.floor(dice()*3),stake,length);
   const first=saveQuery(d,u,'AND EXISTS(SELECT 1 FROM mvp_game_rooms WHERE code=? AND rev=? AND guest IS NULL AND expires>?)',[code,r.rev,seconds()]);
   const second=d.prepare("UPDATE mvp_game_rooms SET guest=?,data=?,rev=rev+1,expires=? WHERE code=? AND rev=? AND guest IS NULL AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND json_extract(state,'$.room')=?)")
     .bind(u.pid,JSON.stringify(game),seconds()+3600,code,r.rev,u.pid,u.rev+1,code);
   const writes=await d.batch([first,second]);
   changed(writes[0]);changed(writes[1]);
 }else{
   const writes=await d.batch([saveQuery(d,u),
    d.prepare("INSERT INTO mvp_game_rooms(code,host,rev,data,expires) SELECT ?,?,1,?,? WHERE EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND json_extract(state,'$.room')=?)")
    .bind(code,u.pid,JSON.stringify({host:own,stake,length,token:randomToken(12)}),seconds()+1800,u.pid,u.rev+1,code)]);
   changed(writes[0]);changed(writes[1]);
 }
 u.rev++;
 return loadRoom(d,code);
}
export async function roomAction(d,u,a,r,db){
 const side=seat(r,u.pid);
 check(side>=0&&a.code===r.code,'Dein Duell hat sich geändert.');
 if(a.type==='leave'){
   await closeRoom(d,r,side);reload(u,await latest(d,u));return null;
 }
 check(r.guest,'Die zweite Firma ist noch nicht da.');
 if(a.type==='finish'){
   settle(u.state,prepareBattle(JSON.parse(r.data)),side);awardBadges(u.state,db);
   await saveResult(d,u);return null;
 }
 check(a.type==='play');
 for(let n=0;n<3;n++){
   if(!r||seat(r,u.pid)!==side)throw new Conflict();
   const game=prepareBattle(JSON.parse(r.data));
   check(a.round===game.rounds.length&&a.phase===game.phase&&!game.pending[side],'Dein Zug wurde schon gespeichert.');
   play(game,side,a.move);
   const expiry=seconds()+(finished(game)?7*86400:3600);
   const state=game.consumables&&a.phase!=='hero'?structuredClone(u.state):null;
   let commit;
   if(state&&consumeAction(state,a)){
     // Charge the submitter even if a later move is abandoned. A stale
     // room revision can never debit a second copy or reveal a hidden move.
     game.debit=randomToken(12);
     const [room,account]=await d.batch([
       d.prepare(`UPDATE mvp_game_rooms SET rev=rev+1,data=?,expires=? WHERE code=? AND rev=? AND expires>?
           AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND user_id=? AND rev=? AND json_extract(state,'$.room')=?)`)
        .bind(JSON.stringify(game),expiry,r.code,r.rev,seconds(),u.pid,u.member.id,u.rev,r.code),
       saveQuery(d,{...u,state},`AND EXISTS(SELECT 1 FROM mvp_game_rooms WHERE code=? AND rev=? AND json_extract(data,'$.debit')=?)`,
        [r.code,r.rev+1,game.debit])
     ]);
     commit=room;
     if(room.meta.changes){changed(account);u.rev++;u.state=state;}
   }else{
     delete game.debit;
     commit=await d.prepare('UPDATE mvp_game_rooms SET rev=rev+1,data=?,expires=? WHERE code=? AND rev=? AND expires>?')
      .bind(JSON.stringify(game),expiry,r.code,r.rev,seconds()).run();
   }
   r=await loadRoom(d,r.code);
   if(commit.meta.changes){
     if(!r)throw new Conflict();
     return r;
   }
 }
 throw new Conflict();
}
export async function closeExpired(d,time){
 // Empty finished rooms are cheap to discard. Any outstanding claim, fee
 // or stake is settled first, including when neither player revisits.
 await d.prepare("DELETE FROM mvp_game_rooms WHERE (expires<=? OR (host IS NULL AND guest IS NULL)) AND NOT EXISTS (SELECT 1 FROM mvp_game_players WHERE pid IN (host,guest) AND json_extract(state,'$.room')=code)").bind(time).run();
 const expired=await d.prepare('SELECT * FROM mvp_game_rooms WHERE expires<=? ORDER BY expires LIMIT 60').bind(time).all();
 for(const r of expired.results)try{await closeRoom(d,r);}catch(e){if(!(e instanceof Conflict))throw e;}
}
