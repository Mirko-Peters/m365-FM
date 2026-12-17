import {topicIds,STAFF,BOTS,strength,energyLeft,hasPlayed,basePower} from './public/world.js';
import {ACTIONS,PHASES,actionSpent,poolIds,expense,resolveRound} from './public/tactics.js';
import {canPitch,roleOf,meetingEffect} from './public/meeting.js';
import {finished,validLength,legStart} from './public/format.js';
import {capFighter} from './public/firm.js';
import {check,dice,int,pick,shuffled} from './rules.js';

function fit(team,league){
 const focus=team.focus?{branch:team.focus.branch,n:Math.min(team.focus.n,Math.ceil(league/4))}:null;
 // Low leagues also cap deployable deck size and product grades.
 const size=3+[2,4,7].filter(l=>l<=league).length;
 const kit={};
 for(const kind of ['item','block'])kit[kind]=(team.kit?.[kind]||[]).slice(0,size);
 const copies={};
 for(const id of [...kit.item,...kit.block])if(ACTIONS[id]?.single)copies[id]=Math.min(team.copies?.[id]||1,6);
 return {name:team.name,emblem:team.emblem,copies,pin:!!team.pin,ticket:!!team.ticket,cards:team.cards.map(c=>capFighter(c,league)),kit,focus};
}
function rival(a,rng,n,league){
 const all=shuffled(Object.keys(STAFF),rng),avg=a.cards.reduce((v,c)=>v+strength(c,null),0)/4;
 const orders=[
  ['tuning','stack','wissen','leitung','spar','turbo','modul','gold','lesen'],
  ['wissen','leitung','spar','tuning','stack','lesen','mentor','turbo','fokus'],
  ['spar','turbo','tuning','stack','wissen','leitung','siegel','schild','stand']
 ];
 const cards=all.slice(0,4).map((id,i)=>{
   const topics=STAFF[id].topics,topic=topics[0];
   const lv=Math.max(1,Math.min(league,Math.round(a.cards.reduce((v,f)=>v+f.lv,0)/4)+(i===3?-1:0)+(league>=5?1:0)));
   const skills=orders[(n+i)%orders.length].slice(0,lv-1);
   const equipped=league===1?i<(n<3?0:1):league<=3?i<Math.max(1,a.cards.filter(f=>f.product).length-1):i<3||avg>=10;
   const mean=a.cards.reduce((sum,f)=>sum+f.grade,0)/4;
   const grade=equipped?Math.min(league,Math.max(1,Math.round(mean)+(i===0&&league>=4||i===1&&league>=8?1:0))):0;
   return {id,topic,topics,origin:topic,lv,skills,product:grade?topic:null,gear:grade?topic:null,grade,base:basePower(id)};
 });
 const kit={};
 for(const kind of ['item','block']){
   const ids=shuffled(poolIds(kind,cards[0].topic).map(id=>ACTIONS[id].art),rng);
   kit[kind]=ids.slice(0,league===1&&n<3?2:league<=3?3:3+[2,4,7].filter(l=>l<=league).length).map((x,i)=>kind+'-'+cards[i%4].topic+'-'+x);
 }
 let focus=null;
 if(league>=4||league>=2&&a.focus){
  const branch=league>=9&&rng()<.56?1:league>=6&&rng()<.35?1:Math.floor(rng()*6);
  focus={branch,n:Math.ceil(league/4)};
 }
 const copies={};
 for(const id of [...kit.item,...kit.block])if(ACTIONS[id]?.single)copies[id]=league<=3?1:league<=6?2:3;
 return {name:BOTS[n%3],cards,kit,focus,copies};
}
export function battle(mode,a,b,rng=dice,n=0,stake=0,length=3){
 check(validLength(length));
 const league=Math.min(a.league||1,b?.league||a.league||1);
 a=fit(a,league);
 if(mode==='cpu')b=rival(a,rng,n,league);
 else if(mode==='local')b={...structuredClone(a),name:'Gast Consulting'};
 else b=fit(b,league);
 const themes=t=>[...new Set(t.cards.flatMap(c=>c.topics))];
 const own=themes(a),other=themes(b);
 const tasks=[];
 // Give both companies one theme before drawing a third. Rotate the first
 // pick and alternate the short last leg's advantage across seats.
 const starts=mode==='cpu'||mode==='local'?0:Number(rng()<.5);
 for(let leg=0;tasks.length<length;leg++){
   const [first,second]=(starts+leg)%2?[other,own]:[own,other];
   const one=pick(first,rng),two=pick(second.filter(t=>t!==one),rng)||pick(topicIds.filter(t=>t!==one),rng);
   const remaining=list=>list.filter(t=>t!==one&&t!==two);
   const extra=remaining(rng()<.5?own:other);
   const neutral=topicIds.filter(t=>!own.includes(t)&&!other.includes(t));
   const third=pick(extra.length?extra:neutral.length?neutral:remaining(topicIds),rng);
   const group=mode==='cpu'?[one,two,third]:shuffled([one,two,third],rng);
   if(group[0]===tasks.at(-1))[group[0],group[1]]=[group[1],group[0]];
   tasks.push(...group.slice(0,length-tasks.length));
 }
 return {mode,league,stake,meeting:true,consumables:true,teams:[a,b],tasks,art:n%3,rounds:[],phase:'hero',picks:[{},{}],pending:[null,null]};
}
// A player may still have an unfinished pre-expansion match. Keep resolved
// scores and hidden opening choices. Old hands have no tactics to spend.
export function prepareBattle(b){
 if(b&&!b.phase){
  b.phase='hero';b.league=1;b.stake=0;b.picks=[{},{}];b.legacy=true;
  for(const team of b.teams)team.kit||={item:[],block:[]};
  b.pending=b.pending.map(m=>m?{slot:m.slot,tactic:m.tactic}:null);
  if(b.mode==='local'){b.mode='cpu';b.pending=[null,null];}
 }
 return b;
}
export function validateMove(b,i,m){
 check(b&&b.teams.length===2&&!finished(b)&&!b.pending[i],'Du hast bereits gespielt.');
 check(m&&typeof m==='object'&&!Array.isArray(m));
 if(b.phase==='hero'){
   check(int(m.slot,3)&&int(m.tactic,2));
   check(!hasPlayed(b,i,m.slot),'Diese Karte war schon im Einsatz.');
   check(m.pitch===undefined||typeof m.pitch==='boolean');
   if(m.pitch)check(canPitch(b,i,b.teams[i].cards[m.slot]));
   return {slot:m.slot,tactic:m.tactic,...(m.pitch?{pitch:true}:{})};
 }
 const phase=b.phase,id=m[phase],team=b.teams[i];
 check(id===null||typeof id==='string'&&ACTIONS[id]?.kind===phase&&team.kit[phase].includes(id)&&!actionSpent(b,i,id));
 const f=team.cards[b.picks[i].slot],move={[phase]:id};
 if(phase==='item'){
   check(int(m.boost,3));move.boost=m.boost;
 }
 check(expense(f,{...b.picks[i],...move})<=energyLeft(b,i),'Nicht genug Energie.');
 return move;
}
function cpuMove(b,rng){
 // Only resolved information. The human move has not entered b.pending.
 const n=b.rounds.length,task=b.tasks[n],energy=energyLeft(b,1),hand=b.teams[1],lv=b.league;
 const end=Math.min(b.tasks.length,legStart(b)+3);
 const jitter=lv<=2?2.6:lv<=5?1.45:.7;
 if(b.phase==='hero'){
  const choices=hand.cards.flatMap((c,slot)=>{
    if(hasPlayed(b,1,slot))return [];
    const reserve=b.tasks.slice(n+1,end).some(t=>c.topics.includes(t))?(lv>=5?3.5:2.3):0;
    const room=b.meeting?meetingEffect(b,1,{slot,tactic:0}):null;
    const value=room?room.points.role+room.points.handoff+(room.exit?.send||0)*.62:0;
    return [{slot,priority:strength(c,task)+value-reserve+rng()*jitter}];
  });
  const prev=b.rounds.at(-1)?.moves[0].tactic;
  const tactic=prev!==undefined&&rng()<.12+.035*lv?(prev+2)%3:Math.floor(rng()*3);
  const slot=choices.sort((a,c)=>c.priority-a.priority)[0].slot,c=hand.cards[slot];
  const pitch=canPitch(b,1,c)&&(n===b.tasks.length-1||rng()<(roleOf(c.id)==='pitch'?.65:.54/(b.tasks.length-n)));
  return {slot,tactic,...(pitch?{pitch:true}:{})};
 }
 const phase=b.phase,items=hand.kit[phase].filter(id=>!actionSpent(b,1,id));
 const f=hand.cards[b.picks[1].slot],choices=[];
 const foe={boost:0,item:null,block:null,...b.picks[0]};
 for(const id of [null,...items])for(const boost of (phase==='item'?[0,1,2,3]:[b.picks[1].boost])){
   const move={...b.picks[1],boost,[phase]:id},price=expense(f,move);
   if(price>energy)continue;
   const r=resolveRound(b,[foe,move]),delta=r.total[1]-r.total[0];
   const saved=n===end-1?0:Math.min(5,energy-price+r.refund[1]);
   const reserve=phase==='item'&&!saved&&n<end-1?.86:0;
   const useful=delta>0?Math.min(1.8,delta*.26)+2:delta===0?0:Math.max(-3,delta*.43)-1;
   let priority=useful+delta*.27+saved*(.65+lv*.045)-reserve+rng()*jitter;
   if(phase==='block'&&id&&ACTIONS[id].art===9)priority+=lv*.09;
   if(b.meeting){
     const effect=r.effects[1],later=b.tasks.length-n-1;
     if(phase==='item'&&ACTIONS[id]?.family==='hardware'&&later)
       priority+=Math.min(3,later)*(ACTIONS[id].art===17?.86:.5);
     if(effect.sent)priority+=effect.sent*.36;
     if(r.effects[0].muted||r.effects[0].unplugged&&later)priority+=.75;
   }
   choices.push({move,priority});
 }
 choices.sort((a,c)=>c.priority-a.priority);
 return (lv===1&&rng()<.24?pick(choices,rng):choices[0]).move;
}
export function play(b,i,move,rng=dice){
 const outgoing=validateMove(b,i,move);
 if(b.mode==='cpu')b.pending[1]=validateMove(b,1,cpuMove(b,rng));
 b.pending[i]=outgoing;
 if(!b.pending.every(Boolean))return;
 b.picks=b.picks.map((m,j)=>({...m,...b.pending[j]}));
 b.pending=[null,null];
 if(b.phase==='block'){
  b.rounds.push(resolveRound(b,b.picks));
  b.picks=[{},{}];
 }
 b.phase=PHASES[(PHASES.indexOf(b.phase)+1)%3];
}
export function displayBattle(b,side=0){
 if(!b)return null;
 const {pending,teams,debit,...rest}=prepareBattle(b);
 return {...rest,teams:teams.map((t,j)=>{
  if(j===side)return t;
  const {kit,copies,...visible}=t;
  return visible;
 }),side,locked:!!pending[side]};
}
