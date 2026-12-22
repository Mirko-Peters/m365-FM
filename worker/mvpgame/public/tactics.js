import {lastOf} from './browser.js';
import {TOPICS,TACTICS,boostCost,energyLeft,signature,points,duo,sum} from './world.js';
import {currentLeg,finalBrief} from './format.js';
import {productExtra} from './products.js';
import {habit,favorite,isMirko} from './quirks.js';

import {meetingEffect,room,hardwarePower} from './meeting.js';

export const PHASES=['hero','item','block'];
export const LABELS={hero:'Consulting',item:'Verstärken',block:'Blocken'};
const itemTypes=[
 ['Turbo-Laptop',1,'+1 und bei Tempo weitere +3.'],
 ['Universaladapter',1,'+1 und mit passendem Produkt weitere +3.'],
 ['Doppelter Espresso',0,'+2. Ohne Boost bekommst du 1 Energie zurück.'],
 ['Scan-Drohne',0,'+1 und gegen einen Taktikkonter weitere +3.'],
 ['Teamkabel',0,'+1 und nach einem Themenwechsel weitere +2.'],
 ['Zeit zurück!',0,'+1 und nach einer Niederlage weitere +3.'],
 ['Datenportal',1,'+1 und außerhalb des Fachgebiets weitere +3.'],
 ['Power-Dock',0,'+1 und mit Produkt weitere +2.'],
 ['Bauplan',1,'+1 und bei Planung weitere +3.'],
 ['Doppel-CPU',1,'+1 und zusätzlich dein Boostwert.'],
 ['Eskalationsglocke',0,'+1 und im Finale weitere +3.'],
 ['Pufferzelle',1,'+1 und bei Qualität weitere +3.'],
 ['Red Bull',0,'+2 Stärke. Bei Tempo bekommst du 1 Energie zurück.'],
 ['Aktives Zuhören',0,'+2 und bei gleicher Taktik weitere +2.'],
 ['Storytelling',1,'+2 und beim großen Pitch weitere +2.'],
 ['Coaching',0,'+1 jetzt und +2 für die nächste andere Karte.'],
 ['Improvisation',0,'+2 und außerhalb des Fachgebiets weitere +2.'],
 ['Konferenzmikrofon',1,'+1 für jeden Auftrag.'],
 ['Smartboard',1,'+2 bei jeder Planung.'],
 ['Dokumentenkamera',1,'+2 bei jeder Qualitätsrunde.'],
 ['Turbo-Router',1,'+2 bei jeder Temporunde.']
];
const blockTypes=[
 ['Firewall',1,'Entfernt bis zu 4 gegnerische Item-Punkte.'],
 ['Stromdieb',0,'Entfernt bis zu 3 Boostpunkte und lädt bei Erfolg 1 Energie.'],
 ['Spieglein',1,'Kopiert bis zu 4 gegnerische Item-Punkte.'],
 ['Einspruch!',0,'Stoppt den Taktikbonus des Gegners.'],
 ['Tresor',0,'+1. Schützt Item und Boost vor Abzug oder Kopie.'],
 ['Schutzschirm',1,'+1. Verhindert bis zu 3 Punkte Abzug.'],
 ['Wartungsfenster',1,'Entfernt bis zu 4 gegnerische Produktpunkte.'],
 ['Werksreset',1,'Entfernt bis zu 4 gegnerische Talentpunkte.'],
 ['Rettungsschirm',0,'+3 bei Rückstand vor der Blockphase.'],
 ['Abgelehnt!',1,'Stoppt den gegnerischen Block. Zwei Stempel heben sich auf.'],
 ['Ruhemodus',0,'Stoppt den gegnerischen Fachbonus.'],
 ['Powerbank',0,'+1 und 2 Energie für den nächsten Auftrag.'],
 ['Backup-Koffer',2,'Verhindert Abzug und Kopie. Bei erfolgreicher Abwehr +2 Stärke.'],
 ['Zwischenfrage',0,'Entfernt bis zu 4 Punkte des großen Pitchs.'],
 ['Stecker raus',1,'Trennt die gegnerische Hardware und stoppt ihren Bonus.'],
 ['Tür zu!',0,'Stoppt die gegnerische Übergabe samt Energie beim Verlassen.'],
 ['Empfangskomitee',1,'+1 und beim Empfang einer Übergabe weitere +3.']
];
// A single-use stack is cheaper than a durable card. Cost is the energy
// to play it. Price is the one-off purchase price in game credits.
const offers={
 item:[[165],[195],[18,1],[35,1],[135],[42,1],[190],[175],[32,1],[205],[29,1],[185],[26,1],[24,1],[39,1],[31,1],[35,1],[195],[185],[185],[185]],
 block:[[180],[42,1],[215],[36,1],[195],[175],[39,1],[48,1],[30,1],[245],[28,1],[140],[295],[41,1],[43,1],[36,1],[210]]
};
export const USE_ONCE='Einmalig';
export const KEEP='Dauerhaft';
export const useLabel=p=>p.single?USE_ONCE:KEEP;
export const familyNames={soft:'Soft Skill',hardware:'Hardware',item:'Item',block:'Block'};
export const useRule=p=>p.family==='hardware'?'Bleibt bis zum Austausch, zum Abstecken oder bis zum Duellende im Raum. Du behältst die Karte.':p.single?'Nach dem Ausspielen wird ein Exemplar verbraucht, auch bei Abbruch.':'Kehrt nach je drei Aufträgen und im nächsten Duell zurück.';
export const stock=(s,id)=>Number(s.actions?.[id]||0);
export function signatureHint(id,t){
 const which=favorite(id);
 if(!which)return '';
 return t('+1 mit {0} und {1}.',t(itemTypes[which.item][0]),t(TACTICS[which.tactic].name));
}
// An effect comes in twelve subjects. Its printed subject changes which
// specialists and contracts can trigger the additional synergy.
export const ACTIONS=Object.create(null);
for(const [kind,list] of Object.entries({item:itemTypes,block:blockTypes})){
 for(const [i,t] of TOPICS.entries())for(const [art,[name,cost,text]] of list.entries()){
  const id=kind+'-'+t.id+'-'+art,sheet=kind==='item'?'enhance':'deflect';
  const [price,single]=offers[kind][art];
  // The original 144 serials per set never change.
  const number=art<12?i*12+art+1:145+(art-12)*TOPICS.length+i;
  const family=kind==='block'?'block':art>=17?'hardware':art>=13?'soft':'item';
  ACTIONS[id]={id,name,topic:t.id,art,cost,text,kind,sheet,family,number,price,single:!!single,
    ...(art===12?{custom:kind==='item'?2:3}:{})};
 }
}
export const poolIds=(kind,topic)=>Object.keys(ACTIONS).filter(id=>ACTIONS[id].kind===kind&&ACTIONS[id].topic===topic);
export const actionArt=a=>a.art>=13&&(a.kind==='item'||a.kind==='block')?['meeting',a.art-13+(a.kind==='block'?8:0)]:a.custom===undefined?[a.sheet,a.art]:['relic',a.custom];
export function actionSpent(b,side,id){
 const used=r=>r.moves[side].item===id||r.moves[side].block===id;
 if(room(b,side)?.desk===id||currentLeg(b).some(used))return true;
 if(!ACTIONS[id]?.single)return false;
 return b.rounds.filter(used).length>=(b.teams[side].copies?.[id]||1);
}
export const expense=(f,m)=>boostCost(f,m.boost||0)+(ACTIONS[m.item]?.cost||0)+(ACTIONS[m.block]?.cost||0);
export const sameTopic=(action,f)=>!!action&&f.topics.includes(action.topic);
const different=(f,p)=>!!(p&&f.origin&&p.origin&&f.origin!==p.origin);
const previous=(b,j)=>b.rounds.length?b.teams[j].cards[lastOf(b.rounds).moves[j].slot]:null;

export function itemEffect(b,j,m,op){
 const f=b.teams[j].cards[m.slot],item=ACTIONS[m.item],prev=lastOf(b.rounds),prior=previous(b,j);
 if(!item)return {value:0,combo:false,refund:0,match:false};
 const match=sameTopic(item,f);
 if(item.family==='hardware')return {value:Number(match),combo:hardwarePower(item,m.tactic)>0,match,refund:0};
 if(item.family==='soft'){
  const combo=[m.tactic===op.tactic,!!m.pitch,!finalBrief(b),!f.topics.includes(b.tasks[b.rounds.length])][item.art-13];
  return {value:(item.art===15?1:combo?4:2)+Number(match),combo,match,refund:0};
 }
 if(item.art===12)return {value:2+Number(match),combo:m.tactic===0||isMirko(f.id),match,refund:Number(m.tactic===0)};
 const goal=[m.tactic===0,!!(f.gear&&f.topics.includes(f.gear)),m.boost===0,duo(op.tactic,m.tactic),
  different(f,prior),prev?.winner===1-j,!f.topics.includes(b.tasks[b.rounds.length]),!!f.gear,
  m.tactic===1,m.boost>0,finalBrief(b),m.tactic===2][item.art];
 const extra=goal?[3,3,0,3,2,3,3,2,3,m.boost,3,3][item.art]:0;
 return {value:(item.art===2?2:1)+extra+Number(match),combo:goal,match,refund:item.art===2&&goal?1:0};
}
function rawPoints(b,j,m,op){
 const f=b.teams[j].cards[m.slot],team=b.teams[j],last=lastOf(b.rounds),task=b.tasks[b.rounds.length];
 const counter=duo(m.tactic,op.tactic),change=different(f,previous(b,j)),knows=k=>f.skills.includes(k);
 const item=itemEffect(b,j,m,op),x=habit(b,j,m,op,energyLeft(b,j)),focus=team.focus;
 const p={...points(f,task,m.boost),taktik:counter?3:0,special:signature(b,j,f),
  item:item.value,quirk:x.value,aura:x.aura,office:0,block:0,loss:0};
 let meeting;
 if(b.meeting){
  const played=ACTIONS[m.item];
  meeting=meetingEffect(b,j,m,played);
  meeting.desk=played?.family==='hardware'?played.id:room(b,j)?.desk||null;
  Object.assign(p,meeting.points,{hardware:hardwarePower(ACTIONS[meeting.desk],m.tactic)});
  x.refund+=meeting.energy;
 }
 const fav=favorite(f.id),redBull=isMirko(f.id)&&ACTIONS[m.item]?.art===12;
 if(fav&&fav.item===ACTIONS[m.item]?.art&&fav.tactic===m.tactic)p.favorite=1;
 if(redBull)x.refund++;
 // Album perks are locked at match start. A switch must connect two real
 // pack origins. No duplicated benefit in the later legs of a long match.
 if(team.pin&&change&&!b.rounds.some(r=>r.details?.[j]?.teamwork))p.teamwork=1;
 if(team.ticket&&finalBrief(b))p.applause=1;
 p.license=productExtra(b,j,m,f,counter,change,item.combo);
 if(f.id.startsWith('x-')&&m.tactic===2)p.special+=1;
 if(f.id.startsWith('a-')&&counter)p.special+=2;
 if(focus&&[p.fach,f.gear&&f.topics.includes(f.gear),!m.boost,change,item.combo,false][focus.branch])p.office=focus.n;
 p.talent+=(knows('lesen')&&counter?1:0)+(knows('mentor')&&change?2:0)+(knows('modul')&&item.match?1:0)+
   (knows('auftakt')&&!last?1:0)+(knows('rettung')&&last?.winner===1-j?2:0)+
   (knows('wechsel')&&last&&last.moves[j].tactic!==m.tactic?1:0)+(knows('finale')&&finalBrief(b)?2:0)+
   (knows('plan')&&m.tactic===1?1:0)+(knows('prototyp')&&ACTIONS[m.item]?.cost===0?1:0)+
   (knows('tempo')&&m.tactic===0?1:0)+(knows('kette')&&item.combo&&last?.effects?.[j]?.combo?2:0)+
   (knows('siegel')&&m.tactic===2?1:0)+(knows('revue')&&duo(op.tactic,m.tactic)?2:0);
 return {p,meeting,refund:x.refund+item.refund,combo:item.combo,match:item.match,redBull};
}
const score=p=>sum(Object.values(p));
function reaction(g,ally,enemy){
 const art=g?.art;
 const theft=target=>({target,cut:Math.min(enemy[target]||0,target==='boost'?3:4)});
 switch(art){
 case 0:return theft('item');
 case 1:return theft('boost');
 case 2:return {copy:Math.min(4,enemy.item)};
 case 3:return theft('taktik');
 case 4:return {value:1,vault:true};
 case 5:return {value:1,absorb:3};
 case 6:return theft('produkt');
 case 7:return theft('talent');
 case 8:return {value:score(ally)<score(enemy)?3:0};
 case 9:return {veto:true};
 case 10:return theft('fach');
 case 11:return {value:1,refund:2};
 case 12:return {backup:true};
 case 13:return theft('pitch');
 case 14:return {...theft('hardware'),unplug:true};
 case 15:return {mute:true};
 case 16:return {value:ally.handoff?4:1};
 default:return {refund:1};
 }
}
// Both reactions read the same frozen pre-block scores. No seat has
// priority. Inventory is debited only by a committed play, never a preview.
export function resolveRound(b,moves){
 const raw=moves.map((m,j)=>rawPoints(b,j,m,moves[1-j]));
 const guards=moves.map(m=>ACTIONS[m.block]),fighter=moves.map((m,j)=>b.teams[j].cards[m.slot]);
 const plans=guards.map((g,j)=>reaction(g,raw[j].p,raw[1-j].p));
 const countered=plans.map((_,j)=>!!(guards[j]&&plans[1-j].veto));
 const effective=plans.map((p,j)=>countered[j]?{}:p);
 const impact=effective.map((v,j)=>{
  const protect=effective[1-j],immune=protect.backup||protect.vault&&(v.target==='item'||v.target==='boost'||v.copy);
  const resisted=Number(fighter[1-j].skills.includes('stand'))+(raw[1-j].meeting?.protection||0);
  const cut=v.cut||0,copy=v.copy||0;
  const prevented=immune?cut+copy:Math.min(cut,protect.absorb||0);
  const foe=raw[1-j].meeting;
  return {cut:Math.max(0,cut-prevented-resisted),copy:immune?0:copy,prevented,
    unplugged:v.unplug&&foe?.desk||null,muted:!!(v.mute&&foe?.exit)};
 });
 const effects=effective.map((v,j)=>{
   const effect=impact[j],defence=impact[1-j],focus=b.teams[j].focus;
   const f=fighter[j],g=guards[j],p=raw[j].p;
   const blocked=effect.cut+effect.copy+defence.prevented+Number(!!(v.veto&&guards[1-j]))+
     Number(effect.muted||!!(effect.unplugged&&!effect.cut));
   const affinity=!countered[j]&&sameTopic(g,f)&&!!(blocked||v.value);
   p.block=(v.value||0)+effect.copy+Number(affinity)+(v.backup&&defence.prevented?2:0);
   p.loss=-defence.cut||0;
   if(blocked&&f.skills.includes('reflex'))p.talent++;
   if(g&&f.skills.includes('schild'))p.talent++;
   if(blocked&&focus?.branch===5)p.office=focus.n;
   const refund=raw[j].refund+(v.refund||0)+(g?.art===1&&effect.cut?1:0);
   const desk=defence.unplugged?null:raw[j].meeting?.desk||null;
   const state=b.meeting?{desk,...(defence.unplugged?{unplugged:defence.unplugged}:{}),...(defence.muted?{muted:true}:{})}:{};
   return {...state,combo:raw[j].combo,match:raw[j].match,...(raw[j].redBull?{bonusXP:2}:{}),blocked,prevented:defence.prevented,refund,countered:countered[j]};
 });
 const details=raw.map(r=>r.p),total=details.map(score);
 const winner=total[0]===total[1]?-1:total[0]>total[1]?0:1;
 // Resolve exits only after the winner is known. A pass never scores on
 // the sender's turn. A veto can stop the door or the unplug action.
 for(const [j,e] of effects.entries()){
   const exit=raw[j].meeting?.exit;
   if(!exit||e.muted)continue;
   e.sent=exit.send+(winner===1-j?exit.comeback:0);
   if(exit.cover)e.cover=exit.cover;
   e.refund+=exit.exitEnergy;
 }
 return {moves,task:b.tasks[b.rounds.length],total,cost:moves.map((m,j)=>expense(fighter[j],m)),
  refund:effects.map(e=>e.refund),effects,details,winner};
}
