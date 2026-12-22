import {hasKey,lastOf} from './browser.js';
import {GEAR} from './products.js';
import {currentLeg} from './format.js';
import {revive} from './quirks.js';
import {SPECIALS,stageBonus} from './specials.js';
// Each MVP print and its source portrait are keyed by exact profile ID.
export const TOPICS = [
  // id, title, art index, accent, inked colour, icon, product, crew, sidekick, project
  ["azure","Azure",0,"#40deff","#075cca","Cloud","Azure Monitor","Volt Vega","Captain Cloud","Gewitter im Rechenzentrum"],
  ["apps","Power Apps",1,"#fa87ff","#9021cd","Blocks","Power Apps","Pixel Pixie","Patch Panda","Die App für gestern"],
  ["bi","Power BI",5,"#ffe055","#e67709","ChartColumn","Power BI Pro","Goldie Graph","KPI-Krähe","Das Dashboard-Debakel"],
  ["fabric","Fabric",3,"#44ffbe","#007b6e","Layers","Microsoft Fabric","Flow Flora","Delta Frog","Das Datenlabyrinth"],
  ["data","Data Platform",8,"#57eeff","#07699b","Database","Azure SQL","Dr. Delta","Query Bunny","Die endlose Abfrage"],
  ["dev","Developer",9,"#d1a2ff","#5724c2","CodeXml","Visual Studio","Code Merlin","Debug Owl","Release am Freitag"],
  ["business","Business Apps",10,"#ffc077","#d3570a","BriefcaseBusiness","Dynamics 365","Leo Ledger","Boris Budget","Das Angebot mit Anhang"],
  ["infra","Cloud & Edge",7,"#76ffef","#0b8699","Server","Windows Server","Edge Everest","Byte Bär","Die letzte Leitung"],
  ["m365","Microsoft 365",4,"#ff839c","#ca1656","Mail","Microsoft Teams","Max Inbox","Milo Mail","Antwort an alle!"],
  ["copilot","Copilot",11,"#c0ff62","#359314","Sparkles","Copilot Studio","Neo Prompt","Pilot Fox","Der eigenwillige Agent"],
  ["ai","KI & Foundry",6,"#a4acff","#3037cc","Bot","Microsoft Foundry","Nova Neural","Otto Bot","Die KI mit Lampenfieber"],
  ["security","Cybersecurity",2,"#ff9952","#dd3623","ShieldCheck","Microsoft Defender","Firewall Finn","Rhino Root","Alarm im Posteingang"]
].map(([id,name,art,accent,base,icon,product,hero,pet,job])=>({id,name,art,accent,base,icon,product,hero,pet,job}));
export const T = Object.fromEntries(TOPICS.map(t=>[t.id,t]));
export const topicIds=TOPICS.map(t=>t.id);
const experts=['Asha Sky','Eli Prism','Rana Ruby','Ivy Stream','Roger Relay','Tia Trend','Ravi Ray','Nika North','Kaito Key','Aya Array','Tom Titan','Luz Link'];
const analysts=['Gala Glide','Zuri Zoom','Victor Vault','Jo Jade','Mina Memo','Theo Trace','Ella Echo','Paco Peak','Mei Matrix','Kai Kernel','Olivia Orbit','Sam Spark'];
export const STAFF=Object.fromEntries(TOPICS.flatMap((t,i)=>[
  ['h-'+t.id,{id:'h-'+t.id,name:t.hero,art:t.art,sheet:'crew',topics:[t.id],kind:'crew'}],
  ['p-'+t.id,{id:'p-'+t.id,name:t.pet,art:t.art,sheet:'pets',topics:[t.id],kind:'crew'}],
  ['x-'+t.id,{id:'x-'+t.id,name:experts[t.art],art:t.art,sheet:'expert',topics:[t.id,topicIds[(i+5)%12]],kind:'crew'}],
  ['a-'+t.id,{id:'a-'+t.id,name:analysts[t.art],art:t.art,sheet:'analyst',topics:[t.id],kind:'crew'}]
]));
export const basePower=id=>['p-','x-'].includes(id.slice(0,2))?4:STAFF[id]?5:6;
export function catalog(edition) {
  const people=Object.create(null), pools=Object.fromEntries(topicIds.map(t=>[t,[]]));
  for(const p of edition.profiles){
    people[p.id]={...p,kind:'mvp'};
    for(const t of p.topics)if(pools[t])pools[t].push(p.id);
  }
  return {people,pools,date:edition.updatedAt,size:edition.profiles.length};
}
export function lookup(db,id,primary){
  if(hasKey(STAFF,id)) return STAFF[id];
  if(hasKey(SPECIALS,id))return SPECIALS[id];
  const p=db.people[id];
  // Retired profiles are no longer in loot pools. A private, dated edition
  // keeps its previous title. Their photos are not loaded after retirement.
  if(!p) return {id,kind:'mvp',name:db.archive?.[id]?.title||'MVP im Archiv',topics:[T[primary]?primary:'azure'],fields:[],archived:true};
  if(primary && p.topics.includes(primary)&&primary!==p.topics[0]){
    return {...p,topics:[primary,...p.topics.filter(t=>t!==primary)]};
  }
  return p;
}
export const TACTICS=[
 {name:'Tempo',icon:'Rocket',color:'#ff9973',tip:'Schlägt Planung'},
 {name:'Planung',icon:'Lightbulb',color:'#c6a9ff',tip:'Schlägt Qualität'},
 {name:'Qualität',icon:'ShieldCheck',color:'#65e2ff',tip:'Schlägt Tempo'}
];
export const PATHS=[
 {name:'Expertise',icon:'GraduationCap',color:'#5bd8ff'},
 {name:'Produkte',icon:'Blocks',color:'#cda0ff'},
 {name:'Energie',icon:'Zap',color:'#ffdc51'},
 {name:'Teamwork',icon:'UsersRound',color:'#56efbc'},
 {name:'Kombos',icon:'Sparkles',color:'#ff8ad0'},
 {name:'Abwehr',icon:'ShieldCheck',color:'#ff9464'}
];
export const SKILLS=[
 ['wissen','Tiefenwissen','+2 Stärke bei einem passenden Auftrag.','BookOpen'],
 ['leitung','Projektleitung','+1 Stärke bei jedem Einsatz.','Crown'],
 ['lesen','Menschenkenntnis','+1 bei einem Taktikkonter.','Eye'],
 ['mentor','Mentoring','+2 nach einem anderen Boosterthema.','UsersRound'],
 ['tuning','Feinschliff','+1 Stärke mit ausgerüstetem Produkt.','Wrench'],
 ['stack','Tech-Stack','+2, wenn Produkt und Karte ein Fachgebiet teilen.','Layers'],
 ['modul','Modulbau','+1 mit einem fachlich passenden Item.','Blocks'],
 ['gold','Pro-Lizenz','+1 mit einem Produkt ab Stufe 2.','Gem'],
 ['spar','Energiesparen','Der erste Boostpunkt dieser Karte ist kostenlos.','BatteryCharging'],
 ['turbo','Vollgas','+2 Stärke, wenn du den Boost auf 3 setzt.','Rocket'],
 ['fokus','Fokus','+1 ohne Boost.','Lightbulb'],
 ['reflex','Reflex','+1 für einen erfolgreichen Block.','ShieldCheck'],
 ['auftakt','Auftakt','+1 im ersten Auftrag.','Rocket'],
 ['rettung','Krisenteam','+2 nach einer Niederlage im letzten Auftrag.','UsersRound'],
 ['wechsel','Stabwechsel','+1 nach einem Taktikwechsel.','ArrowRight'],
 ['finale','Schlussspurt','+2 im letzten Auftrag.','Trophy'],
 ['plan','Plan B','+1 mit Planung.','Lightbulb'],
 ['prototyp','Prototyp','+1 mit einem kostenlosen Item.','Wrench'],
 ['tempo','Express','+1 mit Tempo.','Rocket'],
 ['kette','Kettenreaktion','+2 bei zwei Item-Kombos in Folge.','Sparkles'],
 ['siegel','Gütesiegel','+1 mit Qualität.','ShieldCheck'],
 ['schild','Deckung','+1 beim Spielen einer Blockkarte.','ShieldCheck'],
 ['stand','Standfest','Mindert gegnerische Abzüge um 1.','ShieldCheck'],
 ['revue','Revanche','+2, wenn deine Taktik gekontert wird.','RotateCcw']
].map(([id,name,text,icon],i)=>({id,name,text,icon,branch:Math.floor(i/4),requires:i%4?i-1:null}));
// Automatic pairwise fusion. The owned original is the first unit, ten
// points from play, a duplicate or a training card supply one further unit.
// Fractions carry over. Sums are exact even when several levels fuse at once.
export const MAX_LEVEL=10;
export const XP_MARKS=Array.from({length:MAX_LEVEL},(_,i)=>(2**i-1)*10);
export const MAX_XP=lastOf(XP_MARKS);
export const level=xp=>XP_MARKS.filter(v=>xp>=v).length;
export const available=c=>level(c.xp)-1-c.skills.length;
export const cap=c=>level(c.xp)===MAX_LEVEL;
export function fusion(c){
 const lv=level(c.xp),need=2**(lv-1),have=Math.floor(c.xp/10)+1;
 const progress=cap(c)?100:Math.floor((c.xp-XP_MARKS[lv-1])*100/(need*10));
 return {lv,have,need,target:cap(c)?need:need*2,progress,training:cap(c)?0:need*2-have};
}
export const boostCost=(card,n)=>Math.max(0,n-(card?.skills.includes('spar')?1:0));
export const rankName=n=>['Start-up','Agentur','Beratungshaus','Tech-Pioniere','Cloud-Legenden'][Math.min(4,Math.floor(n/5))];
export const energyLeft=(battle,i)=>currentLeg(battle).reduce((v,r)=>Math.min(5,v-r.cost[i]+(r.refund?.[i]||0)),5);
export const hasPlayed=(battle,i,slot)=>currentLeg(battle).some(r=>r.moves[i].slot===slot)&&!revive(battle,i,slot);
export const duo=(i,j)=>((i+1)%3)===j;
export const squadSize=4;
export const SHOP_PACKS=[
 {label:'Standard',price:180,chance:10,count:8,art:'Package'},
 {label:'Silber',price:320,chance:20,count:10,art:'Star'},
 {label:'Gold',price:580,chance:35,count:12,art:'Trophy'},
 {label:'Legende',price:1200,chance:100,count:16,second:50,art:'Crown'},
 {label:'Nur Items',price:60,chance:0,count:4,only:'item',art:'Zap'},
 {label:'Nur Blocks',price:60,chance:0,count:4,only:'block',art:'ShieldCheck'},
 {label:'Nur Produkte',price:240,chance:0,count:3,only:'product',art:'Package'}
];
export const TICKET=SHOP_PACKS[0].price;
export const PRODUCT_PRICE=[100,160,240,360,540,810,1220,1830,2750,4120];
export function productPrice(id,grade=0){
 const amount=PRODUCT_PRICE[grade],p=GEAR[id];
 if(!amount||!p)return 0;
 return 5*Math.round(amount*(100+40*(p.license-1))/500);
}
export const CREDIT_PRICE=90;
export const isHuman=mode=>mode==='room';
export const CHANCE={starter:100,bonus:10,shop:10,cpu:10,room:20};
export const QUALITY=['Standard','Silber','Gold'];
export function odds(s,kind,tier=0){
 if(kind==='shop'&&SHOP_PACKS[tier]?.only)return 0;
 if(s.pity>=4||kind==='starter')return 100;
 if(kind==='shop')return SHOP_PACKS[tier]?.chance??SHOP_PACKS[0].chance;
 return (CHANCE[kind]||10)+tier*(isHuman(kind)?10:5);
}
export const BOTS=['Stack Attack','Inbox Inferno','Robo Consulting'];
export const GOALS=[
 ['Cloud','Das Backup ist weg. Hole die Daten vor der Demo zurück.'],
 ['Postfach','Eine Mail setzt die halbe Firma in CC. Stoppe die Flut.'],
 ['Automatisierung','Der Büro-Bot streikt. Bring den Ablauf wieder in Gang.']
];
export function definition(topic) {
  const get = {
    apps:'Im Lager fehlen 80 Scans. Baue eine App, die auch offline zählt.',
    security:'Jemand hat den Link zum Gehaltsordner geteilt. Prüfe die Zugriffe.',
    azure:'Die Server glühen. Hol den Shop vor dem Mittagsansturm zurück.',
    ai:'Der Chatbot erfindet Preise. Gib ihm verlässliche Quellen.',
    bi:'Zwei Berichte, drei Umsätze. Finde die richtige Kennzahl.',
    data:'Der Monatsabschluss hängt. Beschleunige die Abfrage.',
    fabric:'Verknüpfe drei Datensilos, bevor der Vorstand anruft.',
    copilot:'Der Agent bucht jede Reise doppelt. Korrigiere seinen Auftrag.',
    m365:'Die ganze Firma antwortet auf dieselbe Mail. Stoppe die Flut.',
    business:'Die Angebote kommen nicht im CRM an. Rette den Großauftrag.',
    infra:'Die Filiale ist offline. Bring die Kasse zurück ins Netz.',
    dev:'Der Build ist rot. Die Demo beginnt in fünf Minuten.'
  };
  return get[topic];
}
export function fighter(db,s,id){
  const c=s.cards[id], info=lookup(db,id,c.topic);
  return {id,origin:c.origin,topic:info.topics[0],topics:info.topics,lv:level(c.xp),skills:[...c.skills],
   gear:GEAR[c.gear]?.topic||null,product:c.gear,grade:s.items[c.gear]||0,base:basePower(id)};
}
// No score, rarity or skill is inferred from individual reputation.
export function points(f,task,boost=0){
  const match=f.topics.includes(task), affinity=f.gear&&f.topics.includes(f.gear), knows=k=>f.skills.includes(k);
  return {
    basis:f.base,
    fach:match?3:0,
    produkt:f.gear?(f.grade+(affinity?1:0)+(f.gear===task?1:0)):0,
    talent:(knows('wissen')&&match?2:0)+(knows('leitung')?1:0)+(knows('tuning')&&f.gear?1:0)+(knows('stack')&&affinity?2:0)+(knows('turbo')&&boost===3?2:0)+
      (knows('gold')&&f.grade>=2?1:0)+(knows('fokus')&&!boost?1:0),
    holo:f.lv===10?2:f.lv>=5?1:0,
    boost:boost+(f.id.startsWith('p-')&&boost>=2?2:0)
  };
}
export const signature=stageBonus;
export const sum=values=>values.reduce((n,k)=>n+k,0);
export const strength=(card,task,boost=0)=>sum(Object.values(points(card,task,boost)));
export function result(b){
  const scores=[0,1].map(i=>sum(b.rounds.map(r=>r.total[i])));
  const wins=[0,1].map(i=>b.rounds.filter(r=>r.winner===i).length);
  const delta=wins[0]-wins[1]||scores[0]-scores[1];
  return {scores,wins,winner:delta===0?-1:delta>0?0:1};
}
export const prizes=(mode,outcome)=>{
  const k=isHuman(mode)?3:1;
  return {credits:k*({win:90,draw:60,loss:35})[outcome],
    xp:k*({win:10,draw:8,loss:5})[outcome],factor:k};
};
