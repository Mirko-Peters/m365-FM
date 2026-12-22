import {test} from 'node:test';
import assert from 'node:assert/strict';
import {battle,play,displayBattle,validateMove} from '../mvpgame/duel.js';
import {act,fresh,RuleError} from '../mvpgame/engine.js';
import {catalog,energyLeft,topicIds,MAX_XP} from '../mvpgame/public/world.js';
import {LEVELS,roleOf,roleIDs,meetingEffect,canPitch,hardwarePower,mastery} from '../mvpgame/public/meeting.js';
import {ACTIONS,actionArt,actionSpent,resolveRound,poolIds} from '../mvpgame/public/tactics.js';
import {MIRKO,NETWORK} from '../mvpgame/public/specials.js';
import {listing} from '../mvpgame/directory.js';
import {cupRule} from '../mvpgame/public/cup-rules.js';
import {contest,sealPlan} from '../mvpgame/tournament.js';

const guid=n=>n.toString(16).padStart(8,'0')+'-1234-4567-89ab-0123456789ab';
const profiles=Array.from({length:48},(_,i)=>({id:guid(i+1),name:'Test '+i,topics:['azure'],fields:['azure'],photo:true}));
const db=catalog({profiles:[...profiles,...topicIds.map((id,i)=>({id:guid(101+i),name:id,topics:[id],fields:[id],photo:true}))]});
const idFor=role=>profiles.find(p=>roleOf(p.id)===role).id;
const staff=(id,lv=10)=>({id,lv,base:6,skills:[],topics:['azure'],topic:'azure',origin:'azure',grade:0,gear:null,product:null});
const team=(lv=10)=>({name:'Test',league:10,cards:roleIDs.map(r=>staff(idFor(r),lv)).concat(staff('h-azure',1)),kit:{item:[],block:[]}});
const game=(lv=10,length=5)=>({...battle('pvp',team(lv),team(lv),()=>.51,0,0,length),tasks:Array(length).fill('azure')});
const item=n=>'item-azure-'+n,block=n=>'block-azure-'+n;
const move=(slot,extra={})=>({slot,tactic:1,boost:0,item:null,block:null,...extra});
const go=(b,m,op=move(3))=>{const r=resolveRound(b,[m,op]);b.rounds.push(r);return r;};
const flat=b=>b.rounds.map(r=>r.total);
test('Meeting expansion adds 144 illustrated actions without renumbering a single original print',()=>{
 const all=Object.values(ACTIONS);
 assert.equal(all.length,456);
 assert.equal(new Set(all.map(a=>a.kind+a.number)).size,456);
 for(const [i,t] of topicIds.entries()){
  for(const kind of ['item','block']){
   const pool=poolIds(kind,t).map(id=>ACTIONS[id]);
   assert.equal(pool.length,kind==='item'?21:17);
   for(const a of pool){
    if(a.art<12)assert.equal(a.number,i*12+a.art+1);
    else if(a.art===12)assert.equal(a.number,145+i);
    else{
     assert.ok(a.number>156);assert.deepEqual(actionArt(a),['meeting',a.art-13+(kind==='block'?8:0)]);
     if(kind==='item')assert.equal(a.single,a.family==='soft');
    }
   }
  }
 }
 assert.equal(roleOf(MIRKO),'pitch');assert.equal(roleOf(NETWORK),'support');
 assert.equal(mastery(staff(NETWORK)),0);
 assert.deepEqual([roleOf('x-azure'),roleOf('h-azure'),roleOf('p-azure')],roleIDs);
 assert.deepEqual(LEVELS,[3,5,8,10]);
});
test('Meeting effects unlock at the four effective thresholds, including the first off-topic job per MVP',()=>{
 for(let lv=1;lv<=10;lv++){
  const b=game(lv);
  const a=meetingEffect(b,0,move(0));
  assert.equal(a.points.role,0);assert.equal(a.exit?.send||0,lv>=8?2:0);
  const p=meetingEffect(b,0,move(1,{pitch:true}));
  assert.equal(p.points.pitch,4);assert.equal(p.points.mastery,+(lv>=3));assert.equal(p.energy,+(lv>=5));
  const x=meetingEffect(b,0,move(2,{pitch:true}));
  assert.equal(x.points.pitch,2);assert.equal(x.exit.send,lv>=3?3:2);assert.equal(x.exit.exitEnergy,+(lv>=5));
  assert.equal(x.exit.cover,lv===10?2:0);
  const r=go(b,move(2),move(1,{pitch:true,boost:3}));
  assert.equal(r.winner,1);
  assert.equal(r.effects[0].sent,2+Number(lv>=3)+2*Number(lv>=8));
  assert.equal(meetingEffect(b,0,move(2)).points.handoff,0);
  const receive=meetingEffect(b,0,move(1));
  assert.equal(receive.points.handoff,r.effects[0].sent);
  assert.equal(receive.points.mastery,Number(lv>=3)+2*Number(lv>=8));
  assert.equal(receive.protection,lv===10?2:0);
  b.tasks[1]=b.tasks[2]='fabric';
  const swap=meetingEffect(b,0,move(0,{tactic:2}));
  assert.equal(swap.points.mastery,Number(lv>=3)+3*Number(lv===10));
  assert.equal(swap.points.role,1);assert.equal(swap.energy,+(lv>=5));
  go(b,move(0,{tactic:2}));
  const repeat=meetingEffect(b,0,move(0,{tactic:2}));
  assert.equal(repeat.points.mastery,0);assert.equal(repeat.points.handoff,0);
 }
});
test('The chosen league caps mastery and never grants MVP milestones to a standard card',()=>{
 const a=team(),other=team();other.league=2;
 const b=battle('pvp',a,other,()=>.52);b.tasks=['azure','bi','fabric'];
 assert.equal(b.teams[0].cards[2].lv,2);
 assert.equal(meetingEffect(b,0,move(2)).exit.send,2);
 assert.equal(meetingEffect(b,0,move(1)).points.mastery,0);
 b.teams[0].cards[2]=staff('p-data',10);
 assert.equal(meetingEffect(b,0,move(2)).exit.send,2);
 assert.equal(meetingEffect(b,0,move(2)).exit.cover,0);
});
test('One hidden big pitch, a second only for a level 10 pitch MVP, never a third or a forged turn',()=>{
 const b=game();
 const m={slot:3,tactic:1,pitch:true};
 assert.throws(()=>validateMove(b,0,{...m,pitch:1}),RuleError);
 assert.deepEqual(validateMove(b,0,{...m,role:'pitch',mastery:99}),m);
 play(b,0,m);
 const other=displayBattle(b,1);
 assert.ok(!JSON.stringify(other).includes('"pitch":true'));assert.equal(other.locked,false);
 play(b,1,{slot:3,tactic:0});
 assert.equal(displayBattle(b,1).picks[0].pitch,true);
 for(const choice of [{item:null,boost:0,pitch:false},{block:null,pitch:false}])for(let i=0;i<2;i++)play(b,i,choice);
 assert.equal(b.rounds[0].details[0].pitch,4);
 assert.throws(()=>validateMove(b,0,{...m,slot:0}),RuleError);
 b.teams[0].cards[1].lv=9;
 assert.throws(()=>validateMove(b,0,{...m,slot:1}),RuleError);
 b.teams[0].cards[1].lv=10;
 assert.equal(validateMove(b,0,{...m,slot:1}).pitch,true);
 go(b,move(1,{pitch:true}));
 assert.ok(!canPitch(b,0,b.teams[0].cards[1]));
 assert.ok(canPitch(b,1,b.teams[1].cards[1]));
});
test('Hardware lives in one slot, charges once, stacks with a skill, spans refreshes and can be replaced or disconnected',()=>{
 for(const [art,powers] of [[17,[1,1,1]],[18,[0,2,0]],[19,[0,0,2]],[20,[2,0,0]]]){
   assert.deepEqual([0,1,2].map(t=>hardwarePower(ACTIONS[item(art)],t)),powers);
 }
 const b=game(5,7);
 const preview=structuredClone(b);
 const install=move(0,{item:item(18)});
 const first=resolveRound(b,[install,move(3)]);
 assert.deepEqual(b,preview);
 assert.equal(first.cost[0],1);assert.equal(first.details[0].hardware,2);
 assert.equal(first.details[0].item,1);
 go(b,install);
 const next=go(b,move(1,{pitch:true,item:item(14)}));
 assert.equal(next.cost[0],1);
 assert.equal(next.details[0].item,5);assert.equal(next.details[0].hardware,2);
 const last=go(b,move(2,{tactic:2}));
 assert.equal(last.details[0].hardware,0);assert.equal(last.cost[0],0);
 assert.equal(energyLeft(b,0),5);assert.ok(actionSpent(b,0,item(18)));
 const fresh=go(b,move(3));
 assert.equal(fresh.details[0].hardware,2);assert.equal(fresh.details[0].handoff,3);
 assert.equal(fresh.details[0].item,0);assert.equal(fresh.cost[0],0);
 const replaced=go(b,move(1,{item:item(17)}));
 assert.equal(replaced.effects[0].desk,item(17));assert.equal(replaced.details[0].hardware,1);
 const ejected=go(b,move(2),move(3,{block:block(14)}));
 assert.equal(ejected.effects[0].desk,null);assert.equal(ejected.effects[0].unplugged,item(17));
 assert.equal(ejected.details[0].loss,-1);assert.equal(ejected.effects[1].blocked,1);
 assert.ok(!actionSpent(b,0,item(17)));
 const final=go(b,move(0));assert.equal(final.details[0].hardware,0);assert.equal(final.effects[0].sent,undefined);
});
test('Door, veto, handoff protection and reception use settled exits only and do not leak across turns',()=>{
 const b=game();
 const cut=go(b,move(2,{item:item(15),block:block(0)}),move(3,{block:block(15)}));
 assert.equal(cut.effects[0].muted,true);assert.equal(cut.effects[0].sent,undefined);
 const allowed=go(b,move(2,{item:item(15),block:block(9)}),move(3,{block:block(15)}));
 assert.ok(allowed.effects[1].countered);assert.equal(allowed.details[0].handoff,0);
 assert.equal(allowed.effects[0].refund,cut.effects[0].refund+1);
 assert.equal(allowed.effects[0].sent,5+(allowed.winner===1?2:0));assert.equal(allowed.effects[0].cover,2);
 const receive=go(b,move(1,{pitch:true,block:block(16)}),move(3,{block:block(13)}));
 assert.equal(receive.details[0].handoff,allowed.effects[0].sent);
 assert.equal(receive.details[0].block,5);assert.equal(receive.details[0].loss,-2);
 const vacated=go(b,move(3,{pitch:true,block:block(16)}),move(3,{block:block(13)}));
 assert.equal(vacated.details[0].block,2);assert.equal(vacated.details[0].loss,-4);
 const final=go(b,move(2,{item:item(15)}),move(3,{block:block(15)}));
 assert.equal(final.effects[0].sent,undefined);assert.equal(final.effects[1].blocked,0);
 assert.equal(final.effects[0].combo,false);
});
test('A veto saves installed equipment, even an idle device can be removed, a points shield only shields points',()=>{
 const b=game();
 const install=move(1,{item:item(18),block:block(9)}),unplug=move(3,{block:block(14)});
 const r=go(b,install,unplug);
 assert.equal(r.effects[0].desk,item(18));assert.equal(r.details[0].loss,0);
 const idle=go(b,move(0,{tactic:2}),unplug);
 assert.equal(idle.effects[0].unplugged,item(18));assert.equal(idle.effects[1].blocked,1);
 const shield=go(b,move(2,{item:item(17),block:block(5)}),unplug);
 assert.equal(shield.details[0].loss,0);assert.equal(shield.effects[0].desk,null);
 assert.equal(go(b,move(3)).details[0].hardware,0);
});
test('One-shot soft skills require the advertised conditions and no duplicate in the same hand',()=>{
 const b=game(2);
 for(const [n,bonus,other] of [[13,{},{tactic:0}],[14,{pitch:true},{}],[16,{},{}]]){
   const play=extra=>move(0,{item:item(n),...extra});
   b.tasks[0]=n===16?'bi':'azure';
   const yes=resolveRound(b,[play(bonus),move(3)]);
   assert.equal(yes.details[0].item,5);assert.ok(yes.effects[0].combo);
   b.tasks[0]='azure';
   const no=resolveRound(b,[play({}),move(3,other)]);
   assert.equal(no.details[0].item,3);assert.equal(no.effects[0].combo,false);
 }
 b.teams[0].copies[item(15)]=2;
 const coach=go(b,move(0,{item:item(15)}));
 assert.equal(coach.details[0].item,2);assert.ok(actionSpent(b,0,item(15)));
 assert.equal(go(b,move(1)).details[0].handoff,2);
 assert.equal(go(b,move(2)).details[0].handoff,0);
 assert.ok(!actionSpent(b,0,item(15)));
});
test('Frozen reactions are symmetric, including double veto and every pair of new blocks',()=>{
 for(const a of [0,5,9,12,13,14,15,16])for(const z of [0,5,9,12,13,14,15,16]){
   const b=game();
   const moves=[move(2,{block:block(a),item:item(17)}),move(1,{pitch:true,block:block(z),item:item(15)})];
   const r=resolveRound(b,moves),rev=resolveRound(b,[...moves].reverse());
   for(const k of ['details','effects','refund','total','cost'])assert.deepEqual(r[k],rev[k].reverse(),k);
 }
});
test('Earlier duels retain their original resolution and hidden choices, with no new pitch or role scoring',()=>{
 const legacy=game();delete legacy.meeting;
 assert.throws(()=>validateMove(legacy,0,{slot:0,tactic:2,pitch:true}),RuleError);
 const r=go(legacy,move(2),move(1));
 assert.equal('role' in r.details[0],false);assert.equal('desk' in r.effects[0],false);
 assert.equal('sent' in r.effects[0],false);assert.equal(flat(legacy).length,1);
});
test('Cup accepts one big pitch in a sealed plan, preserves it on replay and refuses single-use cards',()=>{
 const s=fresh();
 for(const type of ['starter','open','close'])act(s,{type,topic:'azure'},db,()=>.46);
 const ids=roleIDs.map(idFor);
 for(const id of ids)s.cards[id]={skills:[],xp:MAX_XP,topic:'azure',origin:'azure'};
 s.actions={[item(17)]:1,[item(13)]:1};
 const moves=ids.map((id,i)=>({id,boost:0,item:i?null:item(17),block:null,tactic:1,pitch:i===1}));
 const seal=ms=>sealPlan(s,db,ms,cupRule('2027-01',1));
 const plan=seal(moves);
 assert.ok(plan.team.cards.every(c=>c.lv<=3));
 assert.throws(()=>seal(moves.map(m=>({...m,pitch:true}))),RuleError);
 assert.throws(()=>seal(moves.map(m=>({...m,pitch:'yes'}))),RuleError);
 assert.throws(()=>seal(moves.map((m,i)=>i?m:{...m,item:item(13)})),RuleError);
 const other=seal(moves.map(m=>({...m,pitch:false})));
 const entries=[{seed:'1',plan},{seed:'2',plan:other}];
 const result=contest('2027-01',1,entries);
 assert.equal(result.rounds[1].moves[0].pitch,true);assert.equal(result.winner,'1');
 assert.equal(result.rounds[1].score[0]-result.rounds[1].score[1],4);
 assert.deepEqual(result,contest('2027-01',1,entries));
});
test('Directory filters the full edition before paginating, while respecting removal requests and topic filters',()=>{
 const hidden=new Set([idFor('support')]);
 for(const role of roleIDs){
   const sample=Object.values(db.people).filter(p=>roleOf(p.id)===role&&p.topics.includes('azure')&&!hidden.has(p.id));
   const page=listing(db,new URL('https://example.test/directory?topic=azure&role='+role),hidden);
   assert.equal(page.found,sample.length);
   assert.equal(page.profiles.length,Math.min(16,sample.length));
   assert.ok(page.profiles.every(p=>sample.includes(p)));
 }
 assert.equal(listing(db,new URL('https://example.test/directory?role=__proto__')).found,0);
});
test('Two free packs put a durable room device and a pitch counter into the starting deck in every theme',()=>{
 for(const topic of topicIds){
  const s=fresh();
  for(const type of ['starter','open','close'])act(s,{type,topic},db,()=>.46);
  assert.ok(s.kit.item.some(id=>ACTIONS[id].family==='hardware'));
  assert.ok(s.kit.block.some(id=>ACTIONS[id].art===13));
  assert.equal(s.kit.item.length,3);assert.equal(s.kit.block.length,3);
  assert.equal(s.squad.length,4);
 }
});
