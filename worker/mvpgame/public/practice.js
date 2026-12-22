// A disposable tutorial with printed specialists. No account data, random
// draws or reward actions ever enter the practice table.
import {STAFF,basePower,energyLeft,hasPlayed,TACTICS} from './world.js';
import {ACTIONS,actionSpent,expense} from './tactics.js';
import {canPitch,studioTake,room} from './meeting.js';
import {finished} from './format.js';
import {check} from './check.js';
import {validateMove,revealTurn} from './turn.js';

const lesson=['azure','bi','security'];
const gear=['item-azure-17','item-bi-14','item-security-10'];
const guards=['block-azure-0','block-bi-13','block-security-1'];
// Announced tactics are deliberate. The rival plan cannot change in reaction
// to the learner's input. Normal computer matches never read this plan.
const rival=[
 {slot:0,tactic:1,item:'item-azure-8',boost:0,block:null},
 {slot:1,tactic:2,pitch:true,item:'item-bi-11',boost:1,block:null},
 {slot:2,tactic:0,item:'item-security-12',boost:3,block:null}
];
function starter(id){
 const topics=[...STAFF[id].topics],topic=topics[0];
 return {id,topic,origin:topic,topics,gear:null,product:null,grade:0,base:basePower(id),skills:[],lv:1};
}
function team(name,ids,item,block){
 const kit={item:[...item],block:[...block]},copies=Object.fromEntries([...item,...block].map(id=>[id,1]));
 return {name,cards:ids.map(starter),kit,copies};
}
export function practiceTable(name){
 const own=team(name,['p-azure','h-bi','a-security','x-fabric'],gear,guards);
 const other=team('Robo Consulting',['h-azure','x-bi','h-security','p-dev'],rival.map(m=>m.item),[]);
 const cards=Object.fromEntries(own.cards.map(f=>[f.id,{xp:0,topic:f.topic,skills:[],gear:null}]));
 const battle={mode:'practice',side:0,league:1,art:0,meeting:true,consumables:true,teams:[own,other],tasks:[...lesson],rounds:[],phase:'hero',picks:[{},{}],pending:[null,null]};
 return {battle,cards,actions:own.copies,kit:own.kit,items:{},projects:{},practice:true};
}
export function playPractice(b,move){
 check(b?.mode==='practice'&&!finished(b));
 const mine=validateMove(b,0,move);
 const opponent=validateMove(b,1,rival[b.rounds.length]);
 b.pending=[mine,opponent];
 revealTurn(b);
}
export function practiceMarks(b){
 return [
  ['Rocket','Taktikkonter',b.rounds.some(r=>r.details[0].taktik>0)],
  ['Cpu','Hardware',b.rounds.some(r=>r.details[0].hardware>0)],
  ['Target','Captain Replay',studioTake(b,0)],
  ['ShieldCheck','Erfolgreicher Block',b.rounds.some(r=>r.effects[0].blocked>0)]
 ];
}
export function suggestion(b){
 check(b?.mode==='practice'&&!finished(b));
 const n=b.rounds.length,phase=b.phase,hand=b.teams[0].cards,pick=b.picks[0],energy=energyLeft(b,0);
 const propose=(text,move,extra='')=>({text,move:validateMove(b,0,move),extra});
 if(phase==='hero'){
   const tactic=(rival[n].tactic+2)%3;
   const slot=[n,0,1,2,3].find(s=>!hasPlayed(b,0,s)),c=hand[slot];
   const pitch=(n===2||n>0&&room(b,0)?.sent)&&canPitch(b,0,c);
   const extra=TACTICS[tactic].tip;
   if(n===0)return propose('Captain Cloud gibt der nächsten Karte +2. Heb den großen Pitch dafür auf.',{slot,tactic},extra);
   if(pitch&&room(b,0)?.sent)return propose('Nimm die Übergabe mit einer anderen Karte an und aktiviere den großen Pitch.',{slot,tactic,pitch},extra);
   return propose('Die passende Taktik bringt dir drei Extrapunkte.',{slot,tactic,...(pitch?{pitch:true}:{})},extra);
 }
 const f=hand[pick.slot];
 if(phase==='item'){
   const id=gear[n],ok=!actionSpent(b,0,id)&&ACTIONS[id].cost<=energy;
   const item=ok?id:null;
   const boost=Math.min(n===0?1:n===1?0:3,energy-expense(f,{item}));
   const hint=ok&&n===0?'Das Mikrofon bleibt im Raum und gibt dir in jedem Auftrag +1.':
    ok&&n===1&&pick.pitch?'Storytelling bringt beim großen Pitch zwei zusätzliche Punkte.':
    n===2?(energy?'Nutze im Finale deine restliche Energie für den Boost.':'Energie fehlt'):'Du kannst Energie für den nächsten Auftrag sparen.';
   return propose(hint,{item,boost});
 }
 const block=n===0||actionSpent(b,0,guards[n])?null:guards[n];
 return propose(!block?(n===2?'Passen':'Ohne Block lädst du 1 Energie für den nächsten Auftrag.'):n===1?'Die Zwischenfrage nimmt dem gegnerischen Pitch bis zu vier Punkte.':'Der Stromdieb zieht bis zu drei Boostpunkte ab.',{block});
}
