// This intentionally contains no names or identifiers from the MVP directory,
// session speakers, personal achievements, accounts or invitations.
import {TOPICS,STAFF} from './world.js';
import {GEAR_LIST,GEAR,GEAR_EFFECTS} from './products.js';
import {ACTIONS,familyNames} from './tactics.js';
import {JUNK} from './junk.js';
import {COLLECTIBLES} from './collectibles.js';
import {roleOf,ROLES} from './meeting.js';
import {SPECIALS,YOUTUBE} from './specials.js';
import {quirk} from './quirks.js';

// One illustrated example for each distinct action, paired with a subject
// where the guide explains its use. Variants remain available in search.
const picks={
 azure:['i17','b14','i3'],apps:['i15','b15','i4'],bi:['i14','b13','i11'],
 fabric:['i6','b5','i8'],data:['i18','b11','i2'],dev:['i9','b1','i12'],
 business:['i13','b3','i10'],infra:['b6','b4','i7'],m365:['i20','b2','i1'],
 copilot:['b16','b9','i5'],ai:['b7','i16','b8','i19'],security:['b0','b12','i0','b10']
};
export const selectedMoves=Object.fromEntries(TOPICS.map(({id})=>[id,picks[id].map(key=>
 (key[0]==='i'?'item-':'block-')+id+'-'+key.slice(1))]));
export const staffFor=id=>['h-','p-','x-','a-'].map(prefix=>prefix+id);
export const extras=[YOUTUBE,'training',...Object.keys(COLLECTIBLES)];
export const features=TOPICS.flatMap(({id})=>[...staffFor(id),id,...selectedMoves[id]]).concat(extras);
export const publicTypes={staff:'Spezialisten',gear:'Produkte',item:'Item',soft:'Soft Skill',hardware:'Hardware',block:'Block',junk:'Bürokram',extras:'Eventkarten'};
export const inventory=[...Object.keys(STAFF),...Object.keys(ACTIONS),...GEAR_LIST.map(p=>p.id),...Object.keys(JUNK),...extras];
export const pool=id=>!id?inventory:inventory.filter(k=>STAFF[k]?.topics[0]===id||GEAR[k]?.topic===id||ACTIONS[k]?.topic===id);

export function entry(id,t){
 const a=ACTIONS[id],p=GEAR[id],s=STAFF[id],x=COLLECTIBLES[id];
 if(a)return {name:t(a.name),kind:a.family,topic:a.topic,info:t(a.text),meta:t(familyNames[a.family])+' · '+a.price+' C'};
 if(p)return {name:p.name,kind:'gear',topic:p.topic,info:t('Lizenz')+' +'+p.license+' · '+t(GEAR_EFFECTS[p.effect]),meta:t('Produkt')};
 if(s){
   const [key,rule]=quirk(id);
   return {name:s.name,kind:'staff',topic:s.topics[0],info:t(key)+' · '+t(rule),meta:t(ROLES[roleOf(id)].name)};
 }
 if(id===YOUTUBE){
   const c=SPECIALS[YOUTUBE];
   return {name:c.name,kind:'extras',info:t(c.power)+' · '+t(c.hint),meta:c.edition};
 }
 if(x)return {name:t(x.name),kind:'extras',info:t(x.rule),meta:t('Eventkarte')};
 if(id==='training')return {name:'Bootcamp',kind:'training',info:'+10 '+t('EP'),meta:t('Training')};
 return {name:t(JUNK[id].name),kind:'junk',info:t('Kein Effekt'),meta:t('Bürokram')};
}
