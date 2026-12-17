import {lastOf} from './browser.js';
import {currentLeg,finalBrief} from './format.js';
import {MIRKO,NETWORK,HOST} from './specials.js';
export const isMirko=id=>id===MIRKO||id===NETWORK||id===HOST;
// Fictional rules of this edition. Assignment is stable and independent
// of the person's name, region, biography, photo, popularity or reputation.
export const QUIRKS=[
 ['Kaffee für alle','Alle weiteren Teamkarten bis zur nächsten Energieauffrischung erhalten +1.'],
 ['Excel reicht doch','+1, aber bei Power BI zählt nur die halbe Basis.'],
 ['Bin wieder da!','Nach einer Niederlage einmal erneut spielbar.'],
 ['Kamera aus','+2 ohne Produkt.'],
 ['Ist das schon live?','+2 im ersten Auftrag.'],
 ['Nur noch eine Folie','+2 im letzten Auftrag.'],
 ['Kurze Rückfrage','+2 nach einem Unentschieden.'],
 ['Du bist stumm','+2 gegen Tempo.'],
 ['Copy & Paste','+2 bei derselben Taktik wie dein Gegenüber.'],
 ['Einmal neu starten','+2 nach einer Niederlage.'],
 ['Postfach voll','+2 mit Microsoft 365 als Produkt oder Auftrag.'],
 ['Läuft bei mir','+2 außerhalb des eigenen Fachgebiets.'],
 ['Plan B bis Z','+2 bei Planung ohne Boost.'],
 ['Chef ist im Call','+2, wenn du vorne liegst.'],
 ['Die Demo war gestern','+2, wenn du hinten liegst.'],
 ['Letzter Keks','+2 bei genau einem übrigen Energiepunkt vor dem Zug.'],
 ['Doppelklick','+2 mit genau zwei Boostpunkten.'],
 ['Keine Zeit','+2 mit Tempo ohne Item.'],
 ['Passwort vergessen','+2, aber bei Cybersecurity −1.'],
 ['Fensterplatz','+2 von Platz 4 im Team.'],
 ['Noch im Support','+2 mit einem Produkt der Stufe 1.'],
 ['Meeting abgesagt','Ohne Boost gibt es 1 Energie für später.'],
 ['Bitte nicht stören','+2 mit Qualität und einer Blockkarte.'],
 ['Antwort an alle','+2 nach einer Karte aus demselben Booster-Thema.'],
 ['Red Bull vor dem Call','Mit Red Bull bekommt Mirko 1 Energie zurück und beim Abschluss 2 zusätzliche EP.']
];
function seed(id){
 let hash=2166136261;
 for(const c of id)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
 return hash;
}
export function quirkId(id){
 // Never reshuffle the original print run when adding a specific ability.
 return isMirko(id)?24:seed(id)%24;
}
export function favorite(id){
 if(isMirko(id)||!/^[a-f0-9]{8}-/.test(id))return null;
 const value=seed('rush/favorite/'+id);
 return {item:value%13,tactic:Math.floor(value/13)%3};
}
export const quirk=id=>QUIRKS[quirkId(id)];
export function revive(b,side,slot){
 const c=b.teams[side].cards[slot];
 if(!c||quirkId(c.id)!==2)return false;
 const used=currentLeg(b).filter(r=>r.moves[side].slot===slot);
 return used.length===1&&used[0].winner===1-side;
}
export function habit(b,j,m,other,energy){
 const f=b.teams[j].cards[m.slot],n=b.rounds.length,task=b.tasks[n];
 const last=lastOf(b.rounds),previous=last&&b.teams[j].cards[last.moves[j].slot];
 const aura=currentLeg(b).filter(r=>quirkId(b.teams[j].cards[r.moves[j].slot].id)===0).length;
 const lead=b.rounds.reduce((v,r)=>v+(r.winner===j?1:r.winner===1-j?-1:0),0);
 let value=0, refund=0;
 const k=quirkId(f.id);
 if(k===1)value=task==='bi'?-Math.ceil(f.base/2):1;
 else if(k===18)value=task==='security'?-1:2;
 else if(k===21)refund=m.boost===0?1:0;
 else if([
   false,false,false,!f.gear,n===0,finalBrief(b),last?.winner===-1,other?.tactic===0,m.tactic===other?.tactic,
   last?.winner===1-j,task==='m365'||f.gear==='m365',!f.topics.includes(task),m.tactic===1&&m.boost===0,
   lead>0,lead<0,energy===1,m.boost===2,m.tactic===0&&m.item===null,false,m.slot===3,
   f.grade===1,false,m.tactic===2&&m.block,previous&&f.origin&&previous.origin===f.origin
 ][k])value=2;
 return {value,aura,refund};
}
