import {randomToken} from '../src/util.js';
import {book} from './public/firm.js';
import {check,dice} from './rules.js';
import {changed,saveQuery} from './storage.js';
import {LIMIT,MAX_FIRMS,PARTICIPATION,POT,TARGET,deadline,teamCode,weekId,focusOf} from './public/week.js';

const now=()=>Math.floor(Date.now()/1000);
const makeCode=()=>Array.from({length:10},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(dice()*32)]).join('');
const where=`json_extract(state,'$.alliance.code')=?`;
const roster=`SELECT pid, user_id, json_extract(state,'$.company') AS company,
 json_extract(state,'$.alliance.joined') AS joined FROM mvp_game_players WHERE ${where}`;
export const allianceActions=['teamSync','teamCreate','teamJoin','teamLeave','teamCollect'];
const absent='Diese Allianz ist voll oder der Code ist ungültig.';
const locked='Dein Beitrag zählt diese Woche schon für eine andere Allianz.';
const notReady='Der Wochenbonus ist noch nicht verfügbar oder schon abgeholt.';
const current=(d,uid,week)=>d.prepare('SELECT code,points,receipt FROM mvp_game_alliance_work WHERE user_id=? AND week=?')
 .bind(uid,week).first();

// Only private company labels and points are visible to fellow members.
// No account IDs, email addresses, logins, decks or wallet amounts.
export async function allianceInfo(d,u,time=now()){
 const group=u.state.alliance,week=weekId(time),result={week,theme:focusOf(week),end:deadline(week)};
 const uid=u.member.id;
 if(!group){
  const row=await current(d,uid,week);
  return {...result,locked:!!row,claimed:!!row?.receipt};
 }
 const rows=await d.prepare(`SELECT m.company,m.user_id=? AS self,COALESCE(w.points,0) AS points
   FROM (${roster}) m LEFT JOIN mvp_game_alliance_work w ON m.user_id=w.user_id AND w.week=? AND w.code=?
   ORDER BY points DESC,m.joined,m.pid LIMIT ?`).bind(uid,group.code,week,group.code,MAX_FIRMS).all();
 const total=await d.prepare(`SELECT COALESCE(SUM(points),0) AS score,COUNT(*) AS active,
   MAX(CASE WHEN user_id=? AND receipt IS NOT NULL THEN 1 ELSE 0 END) AS claimed
   FROM mvp_game_alliance_work WHERE week=? AND code=?`).bind(uid,week,group.code).first();
 const members=rows.results.map(r=>({company:r.company,self:!!r.self,points:r.points}));
 const score=total.score,mine=members.find(r=>r.self)?.points||0,claimed=!!total.claimed;
 return {...result,members,score,mine,claimed,active:total.active,
   ready:!claimed&&mine>=PARTICIPATION&&score>=TARGET&&total.active>=2};
}

// Append to the same transaction as duel settlement. The save contains an
// absolute, capped score. Optimistic revisions and the fresh receipt prevent
// a failed write or replay from ever increasing it a second time.
export function settlementWrites(d,u,extra='',values=[]){
 const s=u.state,g=s.alliance,progress=s.report?.teamWork;
 if(!g||!progress?.delta)return [saveQuery(d,u,extra,values)];
 const stamp=randomToken(12);
 g.stamp=stamp;
 return [
  saveQuery(d,u,extra,values),
  d.prepare(`INSERT INTO mvp_game_alliance_work(user_id,week,code,points)
    SELECT user_id,?,?,? FROM mvp_game_players WHERE pid=? AND user_id=? AND rev=? AND json_extract(state,'$.alliance.stamp')=?
    ON CONFLICT(user_id,week) DO UPDATE SET points=MAX(points,excluded.points) WHERE code=excluded.code`)
    .bind(g.week,g.code,g.points,u.pid,u.member.id,u.rev+1,stamp)
 ];
}
export async function saveResult(d,u){
 const results=await d.batch(settlementWrites(d,u));
 for(const r of results)changed(r);
 u.rev++;
}
export async function allianceAction(d,u,a,time=now()){
 const s=u.state,uid=u.member.id,week=weekId(time);
 check(s.starter&&u.rev&&!s.inbox.length,'Öffne erst beide Startbooster.');
 check(!s.room&&!s.battle&&!s.pack&&!s.report,'Beende zuerst dein Duell oder deinen Booster.');
 if(a.type==='teamSync')return;
 if(a.type==='teamCollect'){
  const group=s.alliance;
  check(group&&a.week===week&&a.alliance===group.code,notReady);
  const token=randomToken(12);
  const snapshot={...s,stats:{...s.stats,cooperation:(s.stats.cooperation||0)+1},cashbook:[...(s.cashbook||[])]};
  book(snapshot,'alliance',POT,time*1000);
  const [claim,save]=await d.batch([
   d.prepare(`UPDATE mvp_game_alliance_work SET receipt=? WHERE user_id=? AND week=? AND code=?
    AND points>=? AND receipt IS NULL
    AND EXISTS(SELECT 1 FROM mvp_game_alliance_work WHERE week=? AND code=? GROUP BY code HAVING SUM(points)>=? AND COUNT(*)>=2)
    AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND user_id=? AND rev=? AND ${where})`)
    .bind(token,uid,week,group.code,PARTICIPATION,week,group.code,TARGET,u.pid,uid,u.rev,group.code),
   saveQuery(d,{...u,state:snapshot},'AND EXISTS(SELECT 1 FROM mvp_game_alliance_work WHERE user_id=? AND week=? AND receipt=?)',[uid,week,token])
  ]);
  check(claim.meta.changes,notReady);changed(save);
  u.state=snapshot;u.rev++;return;
 }
 let guard='',args=[],snapshot={...s};
 if(a.type==='teamLeave'){
   check(s.alliance&&a.alliance===s.alliance.code&&a.confirm===true);
   delete snapshot.alliance;
 }else{
   check(!s.alliance&&a.confirm===true);
   const row=await current(d,uid,week);
   let code,name;
   if(a.type==='teamCreate'){
     check(!row,locked);
     check(typeof a.name==='string');
     name=a.name.normalize('NFC').replace(/[\p{C}<>]/gu,'').trim().replace(/\s+/g,' ');
     check(name.length>=2&&name.length<=24,'Wähle einen Namen mit 2 bis 24 Zeichen.');
     code=makeCode();
     guard=`AND NOT EXISTS(SELECT 1 FROM mvp_game_players WHERE ${where}) AND NOT EXISTS(SELECT 1 FROM mvp_game_alliance_work WHERE code=?)`;
     args=[code,code];
   }else{
     check(a.type==='teamJoin'&&typeof a.alliance==='string');
     code=a.alliance.trim().toUpperCase();
     check(teamCode.test(code),absent);
     check(!row||row.code===code,locked);
     const found=await d.prepare(`SELECT json_extract(state,'$.alliance.name') AS name FROM mvp_game_players WHERE ${where} LIMIT 1`)
       .bind(code).first();
     check(found?.name,absent);
     name=found.name;
     // Re-check capacity in the write, including two callers for the last seat.
     guard=`AND (SELECT COUNT(*) FROM mvp_game_players WHERE ${where}) BETWEEN 1 AND ?`;
     args=[code,MAX_FIRMS-1];
   }
   snapshot.alliance={name,code,joined:time,week,points:row?.points||0};
 }
 const save=await saveQuery(d,{...u,state:snapshot},guard,args).run();
 if(a.type==='teamJoin')check(save.meta.changes,absent);
 changed(save);u.state=snapshot;u.rev++;
}
export const cleanupAlliance=(d,time)=>d.prepare('DELETE FROM mvp_game_alliance_work WHERE week<?').bind(weekId(time)-1);
