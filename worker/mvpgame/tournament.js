import {randomToken} from '../src/util.js';
import {fighter,result,energyLeft} from './public/world.js';
import {ACTIONS,expense,resolveRound} from './public/tactics.js';
import {CON,TREFF} from './public/collectibles.js';
import {book,capFighter,selected,strategy} from './public/firm.js';
import {calendar,cupMonth,cupRule,cupSeason,prizeFor,CUP_ENERGY,CUP_LEVEL,CUP_LIMIT} from './public/cup-rules.js';
import {check,int} from './rules.js';
import {changed,Conflict,saveQuery} from './storage.js';

export const cupActions=['cupSync','cupSave','cupCollect'];
const now=()=>Math.floor(Date.now()/1000);
const stale='Die Runde oder dein Plan hat sich geändert. Aktualisiere den Pokal.';
const closed='Die Anmeldung für diesen Monat ist geschlossen.';
const out='Du bist für diesen Monat ausgeschieden.';
const notReady='Die Pokalprämie ist noch nicht verfügbar oder schon abgeholt.';
const invalid='Plane drei verschiedene eigene Karten und verwende jede dauerhafte Aktion höchstens einmal.';

// Only three card IDs and their intended moves are accepted. Rebuild every
// ability, license, bonus and cost from the authoritative save at submission.
export function sealPlan(s,db,moves,rule){
 check(Array.isArray(moves)&&moves.length===3,invalid);
 check(moves.filter(m=>m?.pitch).length<=1,invalid);
 const league=Math.min(CUP_LEVEL,selected(s));
 const cards=[],seen=new Set();
 let energy=0;
 const turns=moves.map((m,slot)=>{
   check(m&&typeof m.id==='string'&&Object.hasOwn(s.cards,m.id)&&!seen.has(m.id),invalid);
   seen.add(m.id);
   const f=capFighter(fighter(db,s,m.id),league);
   cards.push(f);
   check(int(m.boost,3)&&int(m.tactic,2),invalid);
   check(m.pitch===undefined||typeof m.pitch==='boolean',invalid);
   const turn={slot,tactic:rule.tactic??m.tactic,boost:m.boost,...(m.pitch?{pitch:true}:{})};
   for(const kind of ['item','block']){
    const key=m[kind];
    if(key!==null){
      check(typeof key==='string'&&ACTIONS[key]?.kind===kind&&!ACTIONS[key].single&&s.actions[key]>0&&!seen.has(key),invalid);
      seen.add(key);
    }
    turn[kind]=key;
   }
   energy+=expense(f,turn);
   return turn;
 });
 // Refunds cannot be promised in advance. Even a full block by the opponent
 // must leave enough energy for every step of this plan.
 check(energy<=CUP_ENERGY,'Nicht genug Energie.');
 return {team:{cards,focus:strategy(s.office,league),pin:!!s.keeps?.[TREFF],ticket:!!s.keeps?.[CON]},turns};
}

// No bot, client-supplied opponent, or freshly generated hand can enter a
// match. Each side must have sealed a deck independently in this season.
export function contest(season,stage,entries){
 const rule=cupRule(season,stage);
 const b={mode:'cup',meeting:true,teams:entries.map(e=>e.plan.team),tasks:rule.tasks,rounds:[]};
 for(let i=0;i<3;i++){
  const moves=entries.map(e=>e.plan.turns[i]).map(m=>({...m,tactic:rule.tactic??m.tactic}));
  b.rounds.push(resolveRound(b,moves));
 }
 const {winner,scores,wins}=result(b);
 const remaining=[energyLeft(b,0),energyLeft(b,1)];
 const reason=wins[0]!==wins[1]?'wins':winner!==-1?'score':remaining[0]!==remaining[1]?'energy':'draw';
 // Independent secret random bytes at the end of each ticket break a full
 // tie. The draw itself uses the *start* of each randomly generated ticket.
 const side=winner!==-1?winner:reason==='energy'?Number(remaining[1]>remaining[0]):
    Number(entries[0].seed.slice(-11)>entries[1].seed.slice(-11));
 const rounds=b.rounds.map(r=>({score:r.total,moves:r.moves.map((m,i)=>{
  const {slot,...rest}=m;
  return {...rest,id:b.teams[i].cards[slot].id};
 })}));
 return {seats:entries.map(e=>e.seed),winner:entries[side].seed,scores,wins,remaining,reason,rounds};
}
function resolveStage(season,stage,draw,rows){
 const entries=new Map(rows.filter(e=>e.plan).map(e=>[e.seed,e]));
 const matches=[],next=[];
 // Only the first stage has scheduled byes, to complete the power of two.
 const free=stage===1?2**Math.ceil(Math.log2(draw.length))-draw.length:0;
 for(let i=0;i<draw.length;){
  const count=i<free?1:2,seats=draw.slice(i,i+count);
  i+=count;
  const pair=seats.map(key=>entries.get(key)).filter(Boolean);
  const game=pair.length===2?contest(season,stage,pair):
    {seats,winner:pair[0]?.seed||null,reason:count===1?'bye':'withdrawn'};
  // Preserve bracket positions even if both accounts have been removed.
  next.push(game.winner);
  matches.push(game);
 }
 return {next,matches};
}
const loadTree=async(d,season)=>(await d.prepare('SELECT result FROM mvp_game_cup_rounds WHERE season=? ORDER BY stage')
 .bind(season).all()).results.map(r=>JSON.parse(r.result));
const roster=async(d,season)=>(await d.prepare('SELECT seed,plan,version FROM mvp_game_cup_entries WHERE season=? ORDER BY seed')
 .bind(season).all()).results.map(e=>({...e,plan:e.plan&&JSON.parse(e.plan)}));

// Draws, including the final, can be settled on the daily run or when
// visiting a cup. Each round is append-only. The SQL guard covers any
// concurrent admission, deletion or edit between reading and committing.
export async function advanceCup(d,season,time=now()){
 const {signup}=calendar(season,0);
 if(time<signup)return [];
 const tree=await loadTree(d,season);
 for(let attempts=0;attempts<14;attempts++){
  const stage=tree.length;
  if(stage){
   const deadline=calendar(season,tree[0].next.length).dates[stage-1];
   if(!deadline||time<deadline)return tree;
  }
  const rows=await roster(d,season);
  const stamp=rows.map(e=>e.seed+':'+e.version).join(',');
  const outcome=stage?resolveStage(season,stage,tree.at(-1).next,rows):
    {next:rows.filter(e=>e.plan).map(e=>e.seed)};
  const write=await d.prepare(`INSERT OR IGNORE INTO mvp_game_cup_rounds(season,stage,result)
    SELECT ?,?,? WHERE (SELECT COUNT(*) FROM mvp_game_cup_rounds WHERE season=?)=?
    AND COALESCE((SELECT group_concat(seed||':'||version,',') FROM
       (SELECT seed,version FROM mvp_game_cup_entries WHERE season=? ORDER BY seed)), '')=?`)
    .bind(season,stage,JSON.stringify(outcome),season,stage,season,stamp).run();
  if(write.meta.changes)tree.push(outcome);
  else{
   const other=await d.prepare('SELECT result FROM mvp_game_cup_rounds WHERE season=? AND stage=?')
     .bind(season,stage).first();
   if(other)tree.push(JSON.parse(other.result));
  }
 }
 throw new Conflict();
}

function standings(tree,entry){
 const history=[];
 let place=0,wins=0,played=0,eliminated=!!entry&&!entry.plan;
 if(entry?.plan)for(let stage=1;stage<tree.length;stage++){
   const match=tree[stage].matches.find(m=>m.seats.includes(entry.seed));
   if(!match)break;
   const side=match.seats.indexOf(entry.seed),won=match.winner===entry.seed;
   const record={stage,won,reason:match.reason};
   if(match.rounds){
     const order=values=>[values[side],values[1-side]];
     played++;if(won)wins++;
     record.opponent=match.seats[1-side];
     record.rounds=match.rounds.map(r=>({score:order(r.score),moves:order(r.moves)}));
     record.scores=order(match.scores);record.wins=order(match.wins);record.remaining=order(match.remaining);
   }
   history.push(record);
   if(!won)eliminated=true;
   if(tree[stage].next.length===1){
     if(won&&wins)place=1;
     else if(!won&&match.rounds)place=2;
   }
   if(!won)break;
 }
 return {history,wins,played,place,eliminated};
}
async function opponents(d,season,history){
 const seeds=history.flatMap(m=>m.opponent?[m.opponent]:[]);
 if(!seeds.length)return;
 const companies=(await d.prepare(`SELECT e.seed,json_extract(p.state,'$.company') AS name
   FROM mvp_game_cup_entries e INNER JOIN mvp_game_players p ON p.user_id=e.user_id
   WHERE e.season=? AND e.plan IS NOT NULL AND e.seed IN (SELECT value FROM json_each(?))`)
   .bind(season,JSON.stringify(seeds)).all()).results;
 const names=new Map(companies.map(r=>[r.seed,r.name]));
 for(const m of history)if(m.opponent)m.opponent=names.get(m.opponent)||'Gast Consulting';
}
const mine=(d,season,uid)=>d.prepare('SELECT seed,plan,version,receipt FROM mvp_game_cup_entries WHERE season=? AND user_id=?')
 .bind(season,uid).first();
async function status(d,season,uid,time,entry){
 const tree=await advanceCup(d,season,time);
 const count=tree.length?tree[0].next.length:
  (await d.prepare('SELECT COUNT(*) AS n FROM mvp_game_cup_entries WHERE season=? AND plan IS NOT NULL').bind(season).first()).n;
 const {signup,dates,end}=calendar(season,count);
 const done=tree.length>dates.length;
 const stage=Math.min(Math.max(1,tree.length),dates.length||1);
 const standing=standings(tree,entry);
 const {history,eliminated}=standing;
 const {played,place,wins}=standing;
 const prize=prizeFor(standing);
 const claimed=!!entry?.receipt;
 const open=time<signup&&count<CUP_LIMIT;
 const canPlan=entry?!eliminated&&!done:open;
 const ready=!!prize&&(eliminated||done)&&!claimed;
 await opponents(d,season,history);
 return {season,stage,signup,end,count,dates,done,canPlan,open,ready,claimed,prize,played,place,wins,eliminated,
   drawn:!!tree.length,remaining:tree.at(-1)?.next.filter(Boolean).length??count,history,
   plan:entry?.plan?JSON.parse(entry.plan):null,version:entry?.version||0};
}
export async function cupInfo(d,u,time=now()){
 const uid=u.member.id,season=cupSeason(time),last=cupMonth(season,-1);
 const entry=await mine(d,season,uid);
 const summary=await status(d,season,uid,time,entry);
 // The previous season's result and award remain available for a full
 // additional month, even if the player missed the day of the final.
 const previous=await mine(d,last,uid);
 if(previous?.plan)summary.previous=await status(d,last,uid,time,previous);
 return summary;
}
const playerGuard='EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND user_id=? AND rev=?)';
const roundGuard='(SELECT COUNT(*) FROM mvp_game_cup_rounds WHERE season=?)=?';
async function persistPlan(d,u,a,db,info){
 const {season,stage,eliminated,canPlan,drawn}=info;
 check(!eliminated,out);
 check(canPlan,closed);
 check(a.confirm===true&&a.season===season&&a.stage===stage&&a.version===info.version,stale);
 const plan=JSON.stringify(sealPlan(u.state,db,a.moves,cupRule(season,stage)));
 const uid=u.member.id;
 const locks=[u.pid,uid,u.rev,season,drawn?stage:0];
 const write=info.version?
  d.prepare(`UPDATE mvp_game_cup_entries SET version=version+1,plan=?
   WHERE season=? AND user_id=? AND version=? AND plan IS NOT NULL AND receipt IS NULL
   AND ${playerGuard} AND ${roundGuard}`)
   .bind(plan,season,uid,info.version,...locks):
  d.prepare(`INSERT OR IGNORE INTO mvp_game_cup_entries(season,user_id,seed,plan)
   SELECT ?,?,?,? WHERE ${playerGuard} AND ${roundGuard}
   AND (SELECT COUNT(*) FROM mvp_game_cup_entries WHERE season=? AND plan IS NOT NULL)<?`)
   .bind(season,uid,randomToken(24),plan,...locks,season,CUP_LIMIT);
 check((await write.run()).meta.changes,stale);
}

async function reward(d,u,info,time){
 check(info?.ready,notReady);
 const uid=u.member.id,token=randomToken(12);
 const s=u.state,stats={...s.stats};
 for(const [key,n] of [['cups',1],['cupWins',info.wins],['finals',Number(!!info.place)],['titles',Number(info.place===1)]]){
   stats[key]=(stats[key]||0)+n;
 }
 const state={...s,stats,cashbook:[...(s.cashbook||[])]};
 book(state,'cup',info.prize,time*1000);
 const [claim,save]=await d.batch([
   d.prepare(`UPDATE mvp_game_cup_entries SET receipt=? WHERE season=? AND user_id=? AND version=?
     AND receipt IS NULL AND plan IS NOT NULL AND ${playerGuard}`)
    .bind(token,info.season,uid,info.version,u.pid,uid,u.rev),
   saveQuery(d,{...u,state},'AND EXISTS(SELECT 1 FROM mvp_game_cup_entries WHERE season=? AND user_id=? AND receipt=?)',
    [info.season,uid,token])
 ]);
 check(claim.meta.changes,notReady);changed(save);
 u.state=state;u.rev++;
}
export async function cupAction(d,u,a,db,time=now()){
 const s=u.state;
 check(s.starter&&u.rev&&!s.inbox.length,'Öffne erst beide Startbooster.');
 check(!s.room&&!s.battle&&!s.pack&&!s.report,'Beende zuerst dein Duell oder deinen Booster.');
 const info=await cupInfo(d,u,time);
 if(a.type==='cupSync')return info;
 if(a.type==='cupSave')await persistPlan(d,u,a,db,info);
 else{
   check(a.type==='cupCollect'&&a.confirm===true);
   const target=[info,info.previous].find(x=>x&&x.season===a.season);
   await reward(d,u,target,time);
 }
 return cupInfo(d,u,time);
}
export const withdrawCups=(d,u)=>d.prepare(`UPDATE mvp_game_cup_entries SET plan=NULL,version=version+1
 WHERE user_id=? AND plan IS NOT NULL AND ${playerGuard}`).bind(u.member.id,u.pid,u.member.id,u.rev);
export async function maintainCup(d,time=now()){
 const season=cupSeason(time),last=cupMonth(season,-1);
 await advanceCup(d,season,time);
 await advanceCup(d,last,time);
 await d.batch(['entries','rounds'].map(name=>d.prepare(`DELETE FROM mvp_game_cup_${name} WHERE season<?`).bind(last)));
}
