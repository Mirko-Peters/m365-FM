// Shared by the authoritative Worker and the isolated practice table.
// Neither player can see the other choice until both have committed.
import {energyLeft,hasPlayed} from './world.js';
import {ACTIONS,PHASES,actionSpent,expense,resolveRound} from './tactics.js';
import {canPitch} from './meeting.js';
import {finished} from './format.js';
import {check,int} from './check.js';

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
export function revealTurn(b){
 if(!b.pending.every(Boolean))return;
 b.picks=b.picks.map((m,j)=>({...m,...b.pending[j]}));
 b.pending=[null,null];
 if(b.phase==='block'){
  b.rounds.push(resolveRound(b,b.picks));
  b.picks=[{},{}];
 }
 b.phase=PHASES[(PHASES.indexOf(b.phase)+1)%3];
}
