import {achievements,projects,awardBadges,titleFor,missionFor} from './public/goals.js';
import {randomToken} from '../src/util.js';
import {Conflict} from './storage.js';
import {check} from './engine.js';

const collections={badge:achievements,project:projects};
const number=(kind,item)=>String(collections[kind].indexOf(item)+1).padStart(3,'0');
function find(kind,id){
 if(kind!=='badge'&&kind!=='project')return;
 return collections[kind].find(x=>x.id===id);
}
// Badge stamps derived during rendering may be newer than the last save.
// Compute them again from the authenticated server state. Project stamps
// are written exclusively when settling a duel.
export async function shareWin(d,u,a,db){
 const {kind,id}=a,entry=find(kind,id);
 check(entry&&u.member&&u.rev>0,'Dieser Erfolg ist noch nicht freigeschaltet.');
 if(a.type==='revokeWin'){
  check(typeof a.token==='string'&&/^[\w-]{32}$/.test(a.token));
  await d.prepare('DELETE FROM mvp_game_awards WHERE pid=? AND user_id=? AND kind=? AND milestone=? AND token=?')
    .bind(u.pid,u.member.id,kind,id,a.token).run();
  return {revoked:true};
 }
 awardBadges(u.state,db);
 const has=kind==='badge'?u.state.badges[id]===true:!!u.state.projects[id];
 check(has,'Dieser Erfolg ist noch nicht freigeschaltet.');
 const row=await d.prepare(`INSERT INTO mvp_game_awards(token,pid,user_id,kind,milestone)
   SELECT ?,pid,user_id,?,? FROM mvp_game_players WHERE pid=? AND user_id=? AND rev=?
   ON CONFLICT(pid,kind,milestone) DO UPDATE SET milestone=excluded.milestone
   RETURNING token`).bind(randomToken(24),kind,id,u.pid,u.member.id,u.rev).first();
 if(!row)throw new Conflict();
 return {award:row.token};
}
export async function sharedWin(d,token,t){
 const row=await d.prepare(`SELECT a.kind,a.milestone FROM mvp_game_awards a
   JOIN mvp_game_players p ON p.pid=a.pid AND p.user_id=a.user_id
   JOIN users u ON u.id=p.user_id AND u.banned=0 AND u.merged_into IS NULL
   WHERE a.token=?`).bind(token).first();
 return row?winInfo(row.kind,row.milestone,t):null;
}
export function winInfo(kind,id,t){
 const item=find(kind,id);
 if(!item)return null;
 const badge=kind==='badge',name=badge?t(item.name):titleFor(item,t);
 const label=t(badge?'Abzeichen':'Großprojekt');
 const detail=badge?t(item.tip):missionFor(item,t);
 const colors=['#ffaf55','#c7e5fe','#ffdc42','#58e9ff','#e49bff','#ff79b1','#49f5b5','#ffe385'];
 const tint=badge?colors[Math.min(item.tier-1,colors.length-1)]:'#63efff';
 return {won:true,art:['medals',item.art],kind:label,name,serial:'#'+number(kind,item),frame:badge?'champion':'stage',points:'',tint,
  info:detail,headline:badge&&item.n>1?item.n+' × '+detail:t('Geschafft'),count:badge?item.n:null};
}
