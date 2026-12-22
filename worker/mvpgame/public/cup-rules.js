import {topicIds} from './world.js';

export const CUP_LIMIT=256, CUP_LEVEL=3, CUP_ENERGY=5;
export const CUP_PRIZES={played:60,won:90,second:500,first:1200};
const day=86400;
export const cupSeason=seconds=>new Date(seconds*1000).toISOString().slice(0,7);
const monthParts=season=>season.split('-').map(Number);
export function cupMonth(season,offset){
 const [y,m]=monthParts(season);
 return cupSeason(Date.UTC(y,m-1+offset,1)/1000);
}
// The first edition starts mid-month. Later editions have a full week
// for sign-up. Draw and scoring align with the existing 06:00 UTC run.
export function calendar(season,count){
 const [y,m]=monthParts(season);
 const signup=Date.UTC(y,m-1,season==='2026-12'?22:8,6)/1000;
 const end=Date.UTC(y,m,0,6)/1000;
 const stages=Math.ceil(Math.log2(Math.max(1,count)));
 const dates=Array.from({length:stages},(_,i)=>signup+day*Math.floor((end-signup)*(i+1)/(stages*day)));
 return {signup,end,dates};
}
// Topic rounds have three contracts in one discipline. Tactical rounds
// have a compulsory tactic and three different disciplines. A carried
// plan keeps its choices; a compulsory tactic applies only for this stage.
export function cupRule(season,stage){
 const [y,m]=monthParts(season),serial=(y-2026)*12+m-12+stage-1;
 const n=Math.floor(serial/2);
 if(serial%2){
  const topic=topicIds[n%topicIds.length];
  return {topic,tactic:null,tasks:[topic,topic,topic]};
 }
 const tactic=[2,0,1][n%3];
 const tasks=[0,5,10].map(offset=>topicIds[(n+offset)%topicIds.length]);
 return {topic:null,tactic,tasks};
}
export function prizeFor({played,wins,place}){
 return played*CUP_PRIZES.played+wins*CUP_PRIZES.won+(place===1?CUP_PRIZES.first:place===2?CUP_PRIZES.second:0);
}
