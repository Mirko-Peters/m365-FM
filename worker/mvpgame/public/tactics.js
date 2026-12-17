import {TOPICS,TACTICS,boostCost,energyLeft,signature,points,duo,sum} from './world.js';
import {currentLeg,finalBrief} from './format.js';
import {productExtra} from './products.js';
import {habit,favorite,isMirko} from './quirks.js';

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
 ['Red Bull',0,'+2 Stärke. Bei Tempo bekommst du 1 Energie zurück.']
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
 ['Backup-Koffer',2,'Verhindert Abzug und Kopie. Bei erfolgreicher Abwehr +2 Stärke.']
];
// A single-use stack is cheaper than a durable card. Cost is the energy
// to play it. Price is the one-off purchase price in game credits.
const offers={
 item:[[165],[195],[18,1],[35,1],[135],[42,1],[190],[175],[32,1],[205],[29,1],[185],[26,1]],
 block:[[180],[42,1],[215],[36,1],[195],[175],[39,1],[48,1],[30,1],[245],[28,1],[140],[295]]
};
export const USE_ONCE='Einmalig';
export const KEEP='Dauerhaft';
export const useLabel=p=>p.single?USE_ONCE:KEEP;
export const useRule=p=>p.single?'Nach dem Ausspielen wird ein Exemplar verbraucht, auch bei Abbruch.':'Kehrt nach je drei Aufträgen und im nächsten Duell zurück.';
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
  const number=art<12?i*12+art+1:145+i;
  ACTIONS[id]={id,name,topic:t.id,art,cost,text,kind,sheet,number,price,single:!!single,
    ...(art===12?{custom:kind==='item'?2:3}:{})};
 }
}
export const poolIds=(kind,topic)=>Object.keys(ACTIONS).filter(id=>ACTIONS[id].kind===kind&&ACTIONS[id].topic===topic);
export const actionArt=a=>a.custom===undefined?[a.sheet,a.art]:['relic',a.custom];
export function actionSpent(b,side,id){
 const used=r=>r.moves[side].item===id||r.moves[side].block===id;
 if(currentLeg(b).some(used))return true;
 if(!ACTIONS[id]?.single)return false;
 return b.rounds.filter(used).length>=(b.teams[side].copies?.[id]||1);
}
export const expense=(f,m)=>boostCost(f,m.boost||0)+(ACTIONS[m.item]?.cost||0)+(ACTIONS[m.block]?.cost||0);
export const sameTopic=(action,f)=>!!action&&f.topics.includes(action.topic);
const different=(f,p)=>!!(p&&f.origin&&p.origin&&f.origin!==p.origin);
const previous=(b,j)=>b.rounds.length?b.teams[j].cards[b.rounds.at(-1).moves[j].slot]:null;

export function itemEffect(b,j,m,op){
 const f=b.teams[j].cards[m.slot],item=ACTIONS[m.item],prev=b.rounds.at(-1),prior=previous(b,j);
 if(!item)return {value:0,combo:false,refund:0,match:false};
 const match=sameTopic(item,f);
 if(item.art===12)return {value:2+Number(match),combo:m.tactic===0||isMirko(f.id),match,refund:Number(m.tactic===0)};
 const goal=[m.tactic===0,!!(f.gear&&f.topics.includes(f.gear)),m.boost===0,duo(op.tactic,m.tactic),
  different(f,prior),prev?.winner===1-j,!f.topics.includes(b.tasks[b.rounds.length]),!!f.gear,
  m.tactic===1,m.boost>0,finalBrief(b),m.tactic===2][item.art];
 const extra=goal?[3,3,0,3,2,3,3,2,3,m.boost,3,3][item.art]:0;
 return {value:(item.art===2?2:1)+extra+Number(match),combo:goal,match,refund:item.art===2&&goal?1:0};
}
function rawPoints(b,j,m,op){
 const f=b.teams[j].cards[m.slot],team=b.teams[j],last=b.rounds.at(-1),task=b.tasks[b.rounds.length];
 const counter=duo(m.tactic,op.tactic),change=different(f,previous(b,j)),knows=k=>f.skills.includes(k);
 const item=itemEffect(b,j,m,op),x=habit(b,j,m,op,energyLeft(b,j)),focus=team.focus;
 const p={...points(f,task,m.boost),taktik:counter?3:0,special:signature(b,j,f),
  item:item.value,quirk:x.value,aura:x.aura,office:0,block:0,loss:0};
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
 return {p,refund:x.refund+item.refund,combo:item.combo,match:item.match,redBull};
}
const score=p=>sum(Object.values(p));
function reaction(g,ally,enemy){
 const art=g?.art;
 const theft=target=>({target,cut:Math.min(enemy[target],target==='boost'?3:4)});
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
  const resisted=fighter[1-j].skills.includes('stand')?1:0;
  const cut=v.cut||0,copy=v.copy||0;
  const prevented=immune?cut+copy:Math.min(cut,protect.absorb||0);
  return {cut:Math.max(0,cut-prevented-resisted),copy:immune?0:copy,prevented};
 });
 const effects=effective.map((v,j)=>{
   const effect=impact[j],defence=impact[1-j],focus=b.teams[j].focus;
   const f=fighter[j],g=guards[j],p=raw[j].p;
   const blocked=effect.cut+effect.copy+defence.prevented+Number(!!(v.veto&&guards[1-j]));
   const affinity=!countered[j]&&sameTopic(g,f)&&!!(blocked||v.value);
   p.block=(v.value||0)+effect.copy+Number(affinity)+(v.backup&&defence.prevented?2:0);
   p.loss=-defence.cut||0;
   if(blocked&&f.skills.includes('reflex'))p.talent++;
   if(g&&f.skills.includes('schild'))p.talent++;
   if(blocked&&focus?.branch===5)p.office=focus.n;
   const refund=raw[j].refund+(v.refund||0)+(g?.art===1&&effect.cut?1:0);
   return {combo:raw[j].combo,match:raw[j].match,...(raw[j].redBull?{bonusXP:2}:{}),blocked,prevented:defence.prevented,refund,countered:countered[j]};
 });
 const details=raw.map(r=>r.p),total=details.map(score);
 return {moves,task:b.tasks[b.rounds.length],total,cost:moves.map((m,j)=>expense(fighter[j],m)),
  refund:effects.map(e=>e.refund),effects,details,winner:total[0]===total[1]?-1:total[0]>total[1]?0:1};
}
