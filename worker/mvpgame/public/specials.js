import {lastOf} from './browser.js';
import {links} from './links.js';
import {roster,agenda} from './program.js';
export const MIRKO='9b0ca797-db5a-493a-a845-8b9158046cf5';
export const NETWORK='special-link';
export const FOLLOW='special-show';
export const YOUTUBE='special-youtube';
export const showQuest='Spiele eine Support-Karte. Nimm ihre Übergabe im nächsten Auftrag mit einer anderen Karte an und halte dabei den großen Pitch. Schließe das Duell ab. Ein Sieg ist nicht nötig.';
export const conCard=k=>'special-con27-'+k;
export const EVENT=conCard('987949');
export const HOST=conCard('1124701');
export const SPEAKERS=Object.create(null),SESSIONS=Object.create(null);
const effects=[
 ['Bühnenpräsenz','+2 im letzten Auftrag.'],
 ['Opening-Act','+2 im ersten Auftrag.'],
 ['Kaffeepause','+2 im zweiten Auftrag.'],
 ['Live-Demo','+2 mit einem Produkt aus dem Fachgebiet des Auftrags.'],
 ['Fragerunde','+2 nach einem verlorenen Auftrag.'],
 ['Zugabe','+2 nach einem gewonnenen Auftrag.']
];
export const PROGRAM=agenda.map(([id,start,duration,title,people,topics])=>{
 const key='session-'+id;
 const x={key,id,start,duration,title,cards:people.map(conCard),topics};
 SESSIONS[key]=x;return x;
});
for(const [k,name,company] of roster){
 const id=conCard(k),sessions=PROGRAM.filter(x=>x.cards.includes(id));
 const topics=[...new Set(sessions.flatMap(x=>x.topics))].slice(0,2);
 const effect=id===EVENT?0:id===HOST?1:Number(k)%effects.length;
 const [power,hint]=effects[effect];
 const index=Number(k)%12;
 SPEAKERS[id]={id,name,company,source:links[k]||null,kind:'event',topics,sheet:'medals',art:index,
   edition:'M365Con 2027',link:'https://m365con.net/',power,hint,effect,sessions,person:k};
}
export const SPECIALS={
 [YOUTUBE]:{id:YOUTUBE,name:'Captain Replay',kind:'event',topics:['m365','ai'],sheet:'studio',art:0,
  edition:'M365 Show · YouTube',link:'https://www.youtube.com/@m365-show',power:'Noch mal in Zeitlupe!',hint:'+3 im Auftrag direkt nach deinem großen Pitch.'},
 [FOLLOW]:{id:FOLLOW,name:'Stammgast der M365 Show',kind:'event',topics:['m365','bi'],sheet:'audience',art:0,
  edition:'M365 Show · LinkedIn',link:'https://www.linkedin.com/company/m365-show/',power:'Bitte abonnieren!',hint:'+2 nach einem erfolgreichen Block.'},
 [NETWORK]:{id:NETWORK,source:MIRKO,name:'Mirko, der Vernetzer',kind:'event',topics:['m365','copilot'],sheet:'mirko',art:3,
  edition:'LinkedIn · 1°',link:'https://www.linkedin.com/in/m365showpodcast/',power:'Lass uns kurz syncen',hint:'+2 nach einer Karte aus einem anderen Booster.'},
 ...SPEAKERS
};
import {finalBrief} from './format.js';
export function stageBonus(b,side,f){
 const prev=lastOf(b.rounds),effect=SPEAKERS[f.id]?.effect;
 if(f.id===YOUTUBE&&prev?.moves[side]?.pitch)return 3;
 if(f.id===FOLLOW&&prev?.effects?.[side]?.blocked)return 2;
 if(f.id===NETWORK&&prev&&b.teams[side].cards[prev.moves[side].slot].origin)return 2;
 if(effect===undefined)return 0;
 const trigger=[finalBrief(b),b.rounds.length===0,b.rounds.length===1,f.gear===b.tasks[b.rounds.length],
  prev?.winner===1-side,prev?.winner===side];
 return trigger[effect]?2:0;
}
export function eventTime(session,locale){
 return new Date(session.start).toLocaleString(locale,{timeZone:'Europe/Berlin',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})+' CET';
}
export const proofCards=k=>[NETWORK,FOLLOW].includes(k)?[k]:SESSIONS[k]?.cards||[];
export const memberOfSession=(sku,key)=>proofCards(key).includes(sku);

export const issuable=(db,id)=>!SPECIALS[id]?.source||!!db.people[SPECIALS[id].source];
