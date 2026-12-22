import {topicIds} from './world.js';
export const MAX_FIRMS=8, TARGET=18, LIMIT=12, PARTICIPATION=3, POT=150;
const MONDAY=4*86400, DAYS=7*86400;
export const weekId=seconds=>Math.floor((seconds-MONDAY)/DAYS);
export const deadline=week=>MONDAY+(week+1)*DAYS;
export const focusOf=week=>topicIds[week%topicIds.length];
export const teamCode=/^[A-HJ-NP-Z2-9]{10}$/;
export function contribution(b,side,week){
 const theme=focusOf(week);
 return b.rounds.reduce((v,r)=>{
  const card=b.teams[side].cards[r.moves[side].slot];
  return v+1+Number(b.mode==='room')+Number(card.topics.includes(theme));
 },0);
}
