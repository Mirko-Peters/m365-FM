import {lastOf} from './browser.js';
import {MIRKO,NETWORK,HOST} from './specials.js';
import {finalBrief} from './format.js';

export const isMvp=id=>/^[a-f0-9]{8}-/.test(id);
export const LEVELS=[3,5,8,10];
export const ROLES={
 flex:{name:'Allrounder',base:'+1 außerhalb des Fachgebiets.',abilities:[
  ['Perspektivwechsel','+1 beim Wechsel der eigenen Taktik.'],
  ['Neugier','+1 Energie außerhalb des Fachgebiets.'],
  ['Wissen teilen','Nach einem Fachauftrag gehen +2 an die nächste andere Karte.'],
  ['Neuland','Einmal im Duell +3 beim ersten fachfremden Auftrag dieser Karte.']
 ]},
 pitch:{name:'Pitch-Profi',base:'Der große Pitch bringt +4 statt +2.',abilities:[
  ['Punktlandung','+1 im eigenen Fachgebiet.'],
  ['Rückenwind','+1 Energie nach dem großen Pitch.'],
  ['Steilvorlage','+2 beim Empfang einer Übergabe.'],
  ['Zugabe','Diese Karte darf den zweiten großen Pitch des Teams halten.']
 ]},
 support:{name:'Support',base:'Beim Verlassen gehen +2 an die nächste andere Karte.',abilities:[
  ['Starthilfe','Die Übergabe bringt einen weiteren Punkt.'],
  ['Powerpause','+1 Energie beim Verlassen des Meetingraums.'],
  ['Trotzdem stark','Nach einer Niederlage wächst die Übergabe um +2.'],
  ['Rückendeckung','Die Übergabe schützt zusätzlich vor 2 Punkten Abzug.']
 ]}
};
export const roleIDs=Object.keys(ROLES);
// Role assignment belongs to the fictional card, regardless of the person's
// profile, native language, changing topics or current award status.
export function roleOf(id){
 if(id===MIRKO||id===HOST||id.startsWith('h-'))return 'pitch';
 if(id===NETWORK||id.startsWith('p-'))return 'support';
 if(id.startsWith('a-')||id.startsWith('x-'))return 'flex';
 let h=2166136261;
 for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);
 return roleIDs[(h>>>0)%3];
}
export const mastery=f=>isMvp(f.id)?f.lv:0;
// Only a resolved handoff qualifies. An item-only pass or a muted exit
// cannot count. No external account or channel activity is read.
export function studioTake(b,j){
 return !!b.meeting&&b.rounds.some((r,i)=>{
  if(!i||!r.moves[j].pitch||!(r.details?.[j]?.handoff>0))return false;
  const from=b.teams[j].cards[b.rounds[i-1].moves[j].slot];
  return roleOf(from.id)==='support'&&from.id!==b.teams[j].cards[r.moves[j].slot].id;
 });
}
export const pitchPower=f=>roleOf(f.id)==='pitch'?4:2;
export const pitchCount=(b,j)=>b.rounds.reduce((n,r)=>n+Number(!!r.moves[j].pitch),0);
export const canHoldEncore=f=>roleOf(f.id)==='pitch'&&mastery(f)>=10;
export function canPitch(b,j,f){
 if(!b.meeting||!f)return false;
 const n=pitchCount(b,j);
 return !n||n===1&&canHoldEncore(f);
}
export const room=(b,j)=>b.meeting?lastOf(b.rounds)?.effects?.[j]:null;
export function previousCard(b,j){
 const slot=lastOf(b.rounds)?.moves[j].slot;
 return slot==null?null:b.teams[j].cards[slot];
}
export function incoming(b,j,f){
 const last=room(b,j);
 return last?.sent&&previousCard(b,j)?.id!==f.id?last:null;
}
export const hardwarePower=(item,tactic)=>item?.family!=='hardware'?0:item.art===17?1:tactic===[1,2,0][item.art-18]?2:0;
// Reconstruct the room from settled jobs, including across hand refreshes.
// A revived specialist cannot catch their own pass. Unclaimed passes expire.
export function meetingEffect(b,j,m,item){
 const f=b.teams[j].cards[m.slot],level=mastery(f),role=roleOf(f.id);
 const onTopic=f.topics.includes(b.tasks[b.rounds.length]),last=lastOf(b.rounds);
 const firstOff=()=>!b.rounds.some(r=>b.teams[j].cards[r.moves[j].slot].id===f.id&&!f.topics.includes(r.task));
 const pass=incoming(b,j,f);
 const points={role:0,mastery:0,handoff:pass?.sent||0,pitch:m.pitch?pitchPower(f):0};
 let energy=0,send=0,cover=0,exitEnergy=0,comeback=0;
 if(role==='flex'){
  if(!onTopic){
   points.role=1;
   if(level>=5)energy++;
   if(level>=10&&firstOff())points.mastery+=3;
  }else if(level>=8)send+=2;
  if(level>=3&&last&&last.moves[j].tactic!==m.tactic)points.mastery++;
 }else if(role==='pitch'){
  if(level>=3&&onTopic)points.mastery++;
  if(level>=5&&m.pitch)energy++;
  if(level>=8&&pass)points.mastery+=2;
 }else{
  send=level>=3?3:2;
  if(level>=5)exitEnergy=1;
  if(level>=8)comeback=2;
  if(level>=10)cover=2;
 }
 if(item?.art===15)send+=2;
 // Never create a turn beyond the final contract or charge future energy.
 const exit=finalBrief(b)?null:send?{send,cover,exitEnergy,comeback}:null;
 return {points,energy,protection:pass?.cover||0,exit};
}
