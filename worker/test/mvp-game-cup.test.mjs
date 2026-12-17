import {test} from 'node:test';
import assert from 'node:assert/strict';
import {act,fresh,RuleError} from '../mvpgame/engine.js';
import {catalog,topicIds} from '../mvpgame/public/world.js';
import {advanceCup,cupAction,cupInfo,maintainCup,sealPlan,withdrawCups} from '../mvpgame/tournament.js';
import {cupSeason,calendar,cupRule,CUP_LIMIT} from '../mvpgame/public/cup-rules.js';
import {gameDb} from './mvp-game-db.mjs';

const profiles=topicIds.flatMap((id,i)=>Array.from({length:4},(_,j)=>({
 id:(i*100+j+1).toString(16).padStart(8,'0')+'-1234-4567-89ab-0123456789ab',name:id+' '+j,
 region:'Test',fields:[id],topics:[id],photo:true
})));
const db=catalog({profiles});
const start=Date.parse('2026-12-18T12:00:00Z')/1000;
const season=cupSeason(start);
const next=Date.parse('2027-01-02T12:00:00Z')/1000;
function firm(d,id,theme='azure'){
 const s=fresh();
 act(s,{type:'starter',topic:theme},db,()=>0);
 act(s,{type:'open'},db,()=>.995);
 act(s,{type:'close'},db);
 s.company='Company '+id;
 const u={state:s,pid:'p'+id,member:{id},rev:1};
 d.prepare('INSERT INTO users(id,name) VALUES(?,?)').bind(id,'Private name '+id).run();
 d.prepare('INSERT INTO mvp_game_players(pid,user_id,rev,state,touched) VALUES(?,?,1,?,1)').bind(u.pid,id,JSON.stringify(s)).run();
 return u;
}
const moves=(u,boosts=[2,2,1])=>u.state.squad.slice(0,3).map((id,i)=>({id,boost:boosts[i],tactic:i,item:null,block:null}));
const request=(u,extra={})=>({type:'cupSave',season,stage:1,version:0,confirm:true,moves:moves(u),...extra});
const join=(d,u,extra={})=>cupAction(d,u,request(u,extra),db,start);
const claim={type:'cupCollect',season,confirm:true};

test('Monthly cup schedule spans leap years and never schedules two elimination rounds for the same day',()=>{
 for(const month of ['2026-12','2027-01','2027-02','2028-02','2028-12','2029-01']){
  for(const count of [0,1,2,3,9,127,128,201,256]){
   const {signup,dates,end}=calendar(month,count);
   assert.equal(cupSeason(signup),month);
   assert.equal(dates.length,Math.ceil(Math.log2(Math.max(1,count))));
   assert.equal(new Set([signup,...dates]).size,dates.length+1);
   if(dates.length)assert.equal(dates.at(-1),end);
   for(const time of dates)assert.equal(new Date(time*1000).getUTCHours(),6);
   assert.notEqual(cupSeason(end+86400),month);
  }
 }
 assert.equal(cupRule(season,1).tactic,2);
 assert.deepEqual(cupRule('2027-01',1).tasks,['azure','azure','azure']);
 assert.equal(cupRule('2027-01',2).tactic,0);
});
test('Only owned permanent cards, legal costs, league and ability caps are sealed. No arbitrary stats or energy from a future refund.',()=>{
 const d=gameDb(),u=firm(d,1),s=u.state;
 const accept=turns=>sealPlan(s,db,turns,cupRule(season,1));
 const legal=moves(u,[1,0,0]);
 const change=(edit,i=0)=>legal.map((m,k)=>k===i?{...m,...edit}:m);
 s.actions={'item-azure-0':1,'item-azure-12':5,'block-data-0':1};
 const strong=change({item:'item-azure-0',block:'block-data-0',lv:10,gear:'bogus',skills:['lesen']});
 const frozen=accept(strong);
 assert.equal(frozen.team.cards[0].lv,1);
 assert.equal(frozen.team.cards[0].product,'azure');
 assert.deepEqual(frozen.team.cards[0].skills,[]);
 assert.ok(frozen.turns.every(m=>m.tactic===2));
 for(const bad of [null,[],legal.slice(1),[...legal,legal[2]],change({tactic:4}),change({boost:3.1}),
   change({id:'__proto__'}),change({id:legal[2].id}),change({id:'p-infra'}),moves(u,[3,3,3]),
   change({item:'item-azure-12'}),change({block:'item-azure-0'}),change({block:'block-dev-0'}),
   [...strong.slice(0,2),{...legal[2],item:'item-azure-0'}]])assert.throws(()=>accept(bad),RuleError);
 s.rep=180;s.division=7;s.cards[legal[0].id].xp=2000;s.items.azure=9;
 s.cards[legal[0].id].skills=['lesen','wissen','spar'];
 assert.equal(frozen.team.cards[0].grade,1);
 const cap=accept(legal).team.cards[0];
 assert.equal(cap.lv,3);assert.equal(cap.grade,3);assert.deepEqual(cap.skills,['lesen','wissen']);
 d.raw.close();
});
test('No solo trophy, no late players, replay or stale edits. Reset does not provide a second attempt.',async()=>{
 const d=gameDb(),a=firm(d,1),b=firm(d,2);
 const twins=await Promise.allSettled([join(d,a),join(d,a)]);
 assert.equal(twins.filter(r=>r.status==='fulfilled').length,1);
 const prev=await cupInfo(d,a,start);
 assert.equal(prev.version,1);assert.equal(prev.count,1);
 assert.ok(!/seed|receipt|Company|Private name|user_id/.test(JSON.stringify(prev)));
 await assert.rejects(join(d,a,{stage:2,version:1}),/geändert/);
 await assert.rejects(join(d,a,{version:0}),/geändert/);
 const {signup}=calendar(season,1);
 const alone=await cupInfo(d,a,signup);
 assert.equal(alone.done,true);assert.equal(alone.place,0);assert.equal(alone.prize,0);
 await assert.rejects(cupAction(d,b,request(b),db,signup),/geschlossen/);
 await assert.rejects(cupAction(d,a,claim,db,signup),/abgeholt/);
 await cupAction(d,b,request(b,{season:'2027-01'}),db,next);
 await withdrawCups(d,b).run();
 assert.equal((await cupInfo(d,b,next)).eliminated,true);
 await assert.rejects(cupAction(d,b,request(b,{season:'2027-01'}),db,next),/ausgeschieden/);
 d.raw.close();
});

test('Eight firms plan ahead. A loss is final and the final uses the semifinals’ edited plans without the players being online.',async()=>{
 const d=gameDb();
 const players=Array.from({length:8},(_,i)=>firm(d,i+1));
 for(const u of players)await join(d,u);
 const {dates,signup}=calendar(season,8);
 const states=time=>Promise.all(players.map(u=>cupInfo(d,u,time)));
 const drawn=await states(signup);
 assert.ok(drawn.every(c=>c.count===8&&c.drawn&&c.canPlan&&c.stage===1&&!c.history.length));
 const after=await states(dates[0]);
 assert.equal(after.filter(c=>c.ready).length,4);
 for(const [i,u] of players.entries()){
  const seat=after[i];
  const record=seat.history[0];
  assert.equal(record.rounds.length,3);
  assert.ok(record.rounds.every(r=>r.moves.every(m=>m.tactic===2)));
  assert.match(record.opponent,/^Company [1-8]$/);
  assert.notEqual(record.opponent,u.state.company);
  assert.ok(!/seed|receipt|Private name|user_id|pid/.test(JSON.stringify(seat)));
  if(seat.eliminated){
   assert.equal(seat.prize,60);assert.equal(seat.canPlan,false);
   await assert.rejects(cupAction(d,u,request(u,{version:1,stage:2}),db,dates[0]+1),/ausgeschieden/);
  }else{
   await assert.rejects(cupAction(d,u,request(u,{version:1}),db,dates[0]+1),/geändert/);
   const edit=moves(u).reverse();
   const changed=await cupAction(d,u,request(u,{moves:edit,stage:2,version:1}),db,dates[0]+2);
   assert.equal(changed.version,2);assert.equal(changed.plan.team.cards[0].id,edit[0].id);
   assert.ok(!changed.ready);
   await assert.rejects(cupAction(d,u,claim,db,dates[0]+3),/abgeholt/);
  }
 }
 const last=dates[2]+1;
 const [tree,second]=await Promise.all([advanceCup(d,season,last),advanceCup(d,season,last)]);
 assert.deepEqual(tree,second);
 assert.equal(tree.length,4);
 const done=await states(last);
 const champ=done.findIndex(c=>c.place===1);
 assert.ok(champ>=0);
 assert.equal(done.filter(r=>r.place===1).length,1);
 assert.equal(done.filter(r=>r.place===2).length,1);
 assert.equal(done.filter(r=>r.eliminated).length,7);
 for(const [i,seat] of done.entries()){
  if(!seat.place)continue;
  assert.ok(seat.done&&seat.ready&&!seat.canPlan);
  assert.equal(seat.prize,seat.place===1?1650:860);
  assert.equal(seat.history.length,3);
  for(const m of seat.history.slice(1)){
   assert.deepEqual(m.rounds.map(r=>r.moves[0].id),moves(players[i]).reverse().map(x=>x.id));
  }
  assert.deepEqual(seat.history[1].rounds.map(r=>r.moves[0].tactic),[2,1,0]);
  assert.deepEqual(seat.history[2].rounds.map(r=>r.moves[0].tactic),[0,0,0]);
 }
 const winner=players[champ],before=winner.state.credits;
 const jan=await cupInfo(d,winner,next);
 assert.ok(jan.previous.ready&&jan.open&&jan.canPlan);
 const dup=await Promise.allSettled([winner,structuredClone(winner)].map(u=>cupAction(d,u,claim,db,next)));
 assert.equal(dup.filter(r=>r.status==='fulfilled').length,1);
 const settled=JSON.parse(d.prepare('SELECT state FROM mvp_game_players WHERE pid=?').bind(winner.pid).first().state);
 assert.equal(settled.credits,before+1650);assert.equal(settled.stats.titles,1);
 assert.equal(settled.stats.cupWins,3);assert.equal(settled.stats.finals,1);
 assert.ok((await cupInfo(d,winner,next)).previous.claimed);
 await assert.rejects(cupAction(d,winner,claim,db,next),/abgeholt/);
 await maintainCup(d,Date.parse('2027-02-01T17:00:00Z')/1000);
 for(const table of ['entries','rounds']){
  assert.equal(d.prepare('SELECT count(*) n FROM mvp_game_cup_'+table+' WHERE season=?').bind(season).first().n,0);
 }
 d.raw.close();
});

test('Odd rosters use real decks, a bye is unpaid, and a deleted account cannot supply a ghost opponent',async()=>{
 const d=gameDb(),participants=[1,2,3,4,5].map(i=>firm(d,i));
 for(const u of participants)await join(d,u);
 const {signup,dates}=calendar(season,participants.length);
 const tree=await advanceCup(d,season,signup);
 const [bye]=tree[0].next;
 const player=d.prepare('SELECT user_id FROM mvp_game_cup_entries WHERE seed=?').bind(bye).first().user_id;
 const score=await cupInfo(d,participants[player-1],dates[0]);
 assert.equal(score.played,0);assert.equal(score.prize,0);
 assert.equal(score.history[0].reason,'bye');
 assert.ok(!score.eliminated&&score.canPlan);
 d.prepare('DELETE FROM users WHERE id=?').bind(player).run();
 const semifinal=await advanceCup(d,season,dates[1]);
 assert.equal(semifinal[2].matches[0].reason,'withdrawn');
 assert.equal(semifinal[2].matches[0].rounds,undefined);
 assert.notEqual(semifinal[2].matches[0].winner,bye);
 const full=await advanceCup(d,season,dates[2]);
 assert.equal(full.at(-1).next.length,1);
 d.raw.close();
});

test('Full 256-seat field resolves all 255 matches exactly once within D1 row size limits',async()=>{
 const d=gameDb(),players=Array.from({length:CUP_LIMIT+1},(_,i)=>firm(d,i+1,topicIds[i%12]));
 for(const p of players.slice(0,-1))await join(d,p);
 await assert.rejects(join(d,players.at(-1)),/geschlossen/);
 const time=calendar(season,CUP_LIMIT).end;
 await maintainCup(d,time);
 const bracket=await advanceCup(d,season,time);
 assert.equal(bracket.length,9);
 let n=0;
 for(const [i,row] of bracket.entries()){
  assert.ok(Buffer.byteLength(JSON.stringify(row))<1800000);
  if(i){
   n+=row.matches.length;
   assert.ok(row.matches.every(x=>x.seats[0]!==x.seats[1]&&x.rounds.length===3));
   assert.equal(new Set(row.next).size,row.next.length);
  }
 }
 assert.equal(n,255);assert.equal(bracket.at(-1).next.length,1);
 d.raw.close();
});
