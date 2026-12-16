import {SPECIALS,stageBonus} from './specials.js';
// The art belongs to fictional crew and items only. An MVP portrait comes from
// the matching Microsoft profile, never from an illustration or a name match.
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
export const STAFF=Object.fromEntries(TOPICS.flatMap(t=>[
  ['h-'+t.id,{id:'h-'+t.id,name:t.hero,art:t.art,sheet:'crew',topics:[t.id],kind:'crew'}],
  ['p-'+t.id,{id:'p-'+t.id,name:t.pet,art:t.art,sheet:'pets',topics:[t.id],kind:'crew'}],
]));
export function catalog(edition) {
  const people=Object.create(null), pools=Object.fromEntries(topicIds.map(t=>[t,[]]));
  for(const p of edition.profiles){
    people[p.id]={...p,kind:'mvp'};
    for(const t of p.topics)if(pools[t])pools[t].push(p.id);
  }
  return {people,pools,date:edition.updatedAt,size:edition.profiles.length};
}
export function lookup(db,id,primary){
  if(Object.hasOwn(STAFF,id)) return STAFF[id];
  if(Object.hasOwn(SPECIALS,id))return SPECIALS[id];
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
 {name:'Energie',icon:'Zap',color:'#ffdc51'}
];
export const SKILLS=[
 ['wissen','Tiefenwissen','+2 Stärke bei einem passenden Auftrag.','BookOpen'],
 ['leitung','Projektleitung','+1 Stärke bei jedem Einsatz.','Crown'],
 ['tuning','Feinschliff','+1 Stärke mit ausgerüstetem Produkt.','Wrench'],
 ['stack','Tech-Stack','+2, wenn Produkt und Karte ein Fachgebiet teilen.','Layers'],
 ['spar','Energiesparen','Der erste Boostpunkt dieser Karte ist kostenlos.','BatteryCharging'],
 ['turbo','Vollgas','+2 Stärke, wenn du den Boost auf 3 setzt.','Rocket']
].map(([id,name,text,icon],i)=>({id,name,text,icon,branch:Math.floor(i/2),requires:i%2?i-1:null}));
export const XP_MARKS=[0,10,30,60,100];
export const level=xp=>XP_MARKS.filter(v=>xp>=v).length;
export const available=c=>level(c.xp)-1-c.skills.length;
export const cap=c=>level(c.xp)===5;
export const boostCost=(card,n)=>Math.max(0,n-(card?.skills.includes('spar')?1:0));
export const rankName=n=>['Start-up','Agentur','Beratungshaus','Tech-Pioniere','Cloud-Legenden'][Math.min(4,Math.floor(n/5))];
export const energyLeft=(battle,i)=>5-battle.rounds.reduce((sum,r)=>sum+r.cost[i],0);
export const hasPlayed=(battle,i,slot)=>battle.rounds.some(r=>r.moves[i].slot===slot);
export const duo=(i,j)=>((i+1)%3)===j;
export const squadSize=4;
export const TICKET=180;
export const PRODUCT_PRICE=[100,160,240];
export const CREDIT_PRICE=90;
export const MAX_XP=100;
export const CHANCE={starter:100,bonus:20,shop:20,cpu:20,room:40,local:40};
export function odds(s,kind){return s.pity>=4?100:CHANCE[kind];}
export const isHuman=mode=>['room','local'].includes(mode);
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
   gear:c.gear,grade:s.items[c.gear]||0,base:info.kind!=='crew'?6:(id.startsWith('h-')?5:4)};
}
// No score, rarity or skill is inferred from individual reputation.
export function points(f,task,boost=0){
  const match=f.topics.includes(task), affinity=f.gear&&f.topics.includes(f.gear), knows=k=>f.skills.includes(k);
  return {
    basis:f.base,
    fach:match?3:0,
    produkt:f.gear?(f.grade+(affinity?1:0)+(f.gear===task?1:0)):0,
    talent:(knows('wissen')&&match?2:0)+(knows('leitung')?1:0)+(knows('tuning')&&f.gear?1:0)+(knows('stack')&&affinity?2:0)+(knows('turbo')&&boost===3?2:0),
    holo:f.lv===5?1:0,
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
