// No save data, user names, access proofs or challenge metadata are read
// when describing a card. Public links always show the same base edition.
import {shopURL} from './public/market.js';
import {COLLECTIBLES} from './public/collectibles.js';
import {relicCard} from './public/relics.js';
import {HEROES} from './public/heroes.js';
import {GEAR,gearArt,GEAR_EFFECTS,CATEGORIES} from './public/products.js';
import {ROLES,roleOf,LEVELS,isMvp} from './public/meeting.js';
import {ACTIONS,actionArt,familyNames,useRule,useLabel} from './public/tactics.js';
import {JUNK} from './public/junk.js';
import {STAFF,T,lookup,basePower} from './public/world.js';
import {SPECIALS,NETWORK,MIRKO,HOST,EVENT,FOLLOW,YOUTUBE,showQuest,issuable} from './public/specials.js';
import {quirk} from './public/quirks.js';
import {collectorId,edition} from './public/frames.js';
import {card,itemCard,trainingCard,typeName} from './public/view.js';
import {actionCard} from './public/arsenal.js';
import {GUID,directory} from './directory.js';
const blank={cards:{},items:{}};
const prefix={item:'I',block:'B',junk:'404'};
const labels=new Set(['Erfahrung','Training','Produkt','Ausrüstung','Block','Item','Bürokram','Kein Effekt','Einmalig','Dauerhaft','Verstärken','Blocken','EP','Stufe','Spezialist','Sidekick',...Object.values(T).map(x=>x.name)]);
function staticAttrs(html,t){
 return html.replace(/>([^<>]+)</g,(all,v)=>{
   const key=v.trim().replace(/^\+\d+ | \+?\d+$/g,'');
   if(!labels.has(key))return all;
   return all.replace(key,()=>t(key).replaceAll('&','&amp;').replaceAll('<','&lt;'));
 }).replace('title="Stärke"','title="'+t('Stärke').replaceAll('"','&quot;')+'"');
}
export function printInfo(db,id,t,face=true){
 if(Object.hasOwn(COLLECTIBLES,id)){
    const x=COLLECTIBLES[id];
    return {id,kind:t('Eventkarte'),name:t(x.name),category:x.edition,serial:x.serial,points:'+1',tint:x.tint,frame:x.frame,art:['relic',x.art],
      info:t(x.entry),perk:t(x.perk),rule:t(x.rule),cta:x.hash,face:face?relicCard(id,t,null):''};
 }
 const item=GEAR[id],act=ACTIONS[id]||(Object.hasOwn(JUNK,id)?JUNK[id]:null);
 if(item){
   const theme=T[item.topic];
   return {id,topic:theme.id,tint:theme.accent,name:item.name,kind:t('Produkt'),category:t(CATEGORIES[item.category]),serial:item.short,
    info:t('+1 Stärke je Stufe. Je ein weiterer Punkt, wenn das Thema zur Karte oder zum Auftrag passt.'),
    perk:t('Lizenz')+' +'+item.license,rule:t(GEAR_EFFECTS[item.effect]),art:gearArt(item,theme.art),frame:'hardware',points:'+1',cta:shopURL(item),sale:true,
    face:face?staticAttrs(itemCard(blank,id,'',true),t):''};
 }
 if(act){
   const k=act.kind,junk=k==='junk',theme=T[act.topic];
   const kind=t(familyNames[act.family]||'Bürokram'),name=t(act.name);
   return {id,name,topic:act.topic,tint:theme?.accent||'#ffbf76',kind,category:junk?t('Kein Effekt'):t(k==='item'?'Verstärken':'Blocken'),
     serial:prefix[k]+' · '+String(act.number).padStart(3,'0'),info:t(junk?'Hat exakt null Einfluss auf dein Duell. Sieht dafür im Regal gut aus.':act.text),
     perk:junk?t('Recyceln'):t(useLabel(act))+' · '+act.price+' C',rule:t(junk?'Drei doppelte Karten ergeben eine neue Aktionskarte. Das erste Exemplar bleibt im Regal.':useRule(act)),
     art:actionArt(act),points:junk?'0':String(act.cost),frame:act.sheet,cta:junk?'':shopURL(act),sale:!junk,
     face:face?staticAttrs(actionCard(id,{sample:true,name}),t):''};
 }
 if(id==='training'){
   return {id,name:'Bootcamp',kind:t('Training'),category:t('Erfahrung'),points:'+10',serial:'XP · 010',tint:'#ffce35',art:['toolkit',10],frame:'academy',cta:'',
    info:t('Jedes Training bringt einer Karte deiner Wahl 10 EP. Tippe auf die Karte und wähle das Training.'),
    perk:'+10 '+t('EP'),rule:t('Holo ab Stufe 5 (+1), Legende ab Stufe 10 (+2).'),
    face:face?staticAttrs(trainingCard().replace(/^<button[^>]*>/,'<span class="card-button">').replace(/<\/button>$/,'</span>'),t):''};
 }
 if(!Object.hasOwn(STAFF,id)&&!Object.hasOwn(SPECIALS,id)&&!Object.hasOwn(db?.people||{},id))return null;
 if(!issuable(db,id))return null;
 const p=lookup(db,id),topic=p.topics[0],theme=T[topic],personal=p.kind==='mvp'||p.kind==='event'&&id!==YOUTUBE;
 const name=[FOLLOW,NETWORK].includes(id)?t(p.name):p.name;
 const role=ROLES[roleOf(id)];
 const descriptor=personal||id===YOUTUBE?p.edition||'Microsoft MVP':t(typeName(p));
 const [perk,rule]=p.power?[p.power,p.hint]:quirk(id);
 const visual=p.kind==='mvp'&&p.photo&&HEROES.has(id)?['hero',HEROES.get(id)]:id===MIRKO?['mirko',0]:id===NETWORK?['mirko',1]:id===EVENT?['stage',0]:id===HOST?['stage',1]:
  id===FOLLOW?['audience',0]:!personal?[p.sheet,p.art]:null;
 const pid=p.kind==='event'?p.source:id;
 const photo=personal&&!visual&&db?.people?.[pid]?.photo?pid:null;
 const profile=p.kind==='mvp'?p.fields.slice(0,3).join(' · '):p.sessions?p.sessions[0].title:null;
 const route=id===YOUTUBE?'#youtube':id===NETWORK?'#linkedin':id===FOLLOW?'#show':p.sessions?'#session='+p.sessions[0].id:'?topic='+topic;
 return {id,name,personal,photo,topic,points:String(basePower(id)),tint:theme.accent,kind:descriptor,category:p.topics.map(k=>t(T[k].name)).join(' · '),
  serial:collectorId(p),channel:id===YOUTUBE?p.link:null,info:id===YOUTUBE?t(showQuest):profile||([NETWORK,FOLLOW].includes(id)?t(id===NETWORK?'Vernetze dich direkt mit Mirko Peters auf LinkedIn. Schick ihm eine Spielidee und deine Kennung per Nachricht. Er bestätigt beides und du erhältst seine Karte.':'Folgst du der M365 Show auf LinkedIn? Der Abgleich nutzt bestätigte Einträge der Seite und dein verknüpftes LinkedIn-Konto. Alternativ sende der Seitenleitung deine Kennung zur Prüfung.'):t('Basis')+' · '+basePower(id)),
  role:t(role.name),roleText:t(role.base),levels:isMvp(id)?role.abilities.map(([name,desc],k)=>[LEVELS[k],t(name),t(desc)]):[],
  perk:t(perk),rule:t(rule),art:visual,frame:edition(p),cta:route,
  face:face?staticAttrs(card({...db,noPhoto:new Set(!photo&&!visual?[id]:[])},blank,id,{name,label:t(typeName(p)),sample:true,power:basePower(id)}),t):''};
}
export async function printFor(env,id,t,face){
 const db=GUID.test(id)||SPECIALS[id]?.source?await directory(env,true):{people:{}};
 if(!db)return null;
 return printInfo(db,id,t,face);
}
