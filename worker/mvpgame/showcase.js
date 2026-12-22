import {HEROES} from './public/heroes.js';
import {home} from './public/lang.js';
import {icon as I} from './public/icons.js';
import {T} from './public/world.js';
import {esc,card} from './public/view.js';

// Picks are public profile identifiers, never name matches. Each month the
// published edition is authoritative for eligibility, portrait and topics.
const picks=[
  ['f46060e2-b009-e911-815e-3863bb35ed38','copilot'], // Vesa Nopanen
  ['9b0ca797-db5a-493a-a845-8b9158046cf5','m365'], // Mirko Peters
  ['c13009b6-2510-ea11-a811-000d3a8cc689','m365'], // Edyta Gorzon
  ['3ffa5125-c726-4dd1-aa4d-59c9ffcf236b','azure'], // Florian Lenz
  ['aeb306a4-6c60-eb11-a812-000d3a8ccaf5','ai'], // Smita Nachan
  ['f8dbc2ed-ff3e-ed11-bba3-000d3a197333','fabric'], // Amit Chandak
  ['a235cc0c-1e9e-ed11-83ff-000d3a5600fa','security'], // Jannik Reinhard
  ['4a76426f-95fb-ed11-8f6d-000d3a560942','apps'], // Angeliki Patsiavou
  ['ee4b84ea-e6d3-e711-80fd-3863bb2bca60','copilot'], // Giuliano De Luca
  ['a14ac502-4a14-4570-b426-06ff12494dd9','m365'], // Nishkalank Bezawada
  ['28bd55cb-ebf2-e811-8173-3863bb2e0320','apps'], // Luise Freese
  ['b18e7276-64ea-e511-8125-c4346bad1228','infra'], // Marcel Meurer
  ['c961a86a-355e-4e26-ac02-20b45956d824','bi'], // Jasmin Simader
  ['62afe338-a446-4b01-862e-cac0582b4ec2','azure'], // Habeeb Yakubu
  ['44c68199-95fb-ed11-8f6d-000d3a560942','apps'], // Nathalie Leenders
  ['f0965772-fa36-ec11-b6e6-00224825194e','m365'], // Sandra Kiel
  ['ff058eb0-554a-4103-8d78-f446e346b141','ai'], // Shubhangi Goyal
  ['e2e93563-95fb-ed11-8f6d-000d3a560942','apps'], // Keith Atherton
  ['4d544df0-aeec-4ffc-90d8-84fbe83b510c','m365'], // Nsikan Ikpe
  ['6607aa19-38e8-ea11-a813-000d3a8ccaf5','m365'], // Nicole Enders
  ['93b51cc3-63ea-e511-8125-c4346bad1228','azure'], // Tiago Costa
  ['1cbd5209-a4f1-4814-bbd1-585801499ff9','copilot'], // Evi van der Velden
  ['bdf4f3d1-d755-4467-85f5-1a9284d01d2f','m365'], // Mark Kashman
  ['d398d4cc-e5f9-4a0d-b253-9ad58e36d566','bi'], // Leslie Welch
  ['fd9af9d8-ce1a-4052-988a-5fc7faf35b67','business'], // Buelent Altinsoy
  ['668d9878-ace5-4972-a5ab-6047da37825f','dev'], // Ramona Schwering
  ['19293d33-661b-e811-8106-3863bb2e0320','azure'], // Karthikeyan V K
  ['3267c3e4-9bcf-4fc2-ab5c-50ac830f1d8e','ai'], // Matthias Liebeck
  ['eab9a5e4-396f-ed11-81ab-000d3a5600fa','bi'], // Paula Garcia Esteban
  ['f2630ff3-3c9a-e411-93f2-9cb65495d3c4','security'], // Raphael Koellner
];

const shortlist=new Set(picks.map(([id])=>id));
const substitutes=[...HEROES.keys()].filter(id=>!shortlist.has(id));
export function examples(db){
 if(!db)return [];
 const chosen=new Set();
 const valid=p=>p&&p.photo&&p.topics.some(k=>Object.hasOwn(T,k))&&!chosen.has(p.id);
 const reserve=substitutes.map(id=>db.people[id]).filter(valid);
 let extra;
 const rows=[];
 for(const [id,topic] of picks){
   let p=db.people[id];
   if(!valid(p)){
     const match=q=>valid(q)&&q.topics.includes(topic);
     p=reserve.find(match)||reserve.find(valid);
     if(!p){
       extra??=Object.values(db.people).filter(q=>!shortlist.has(q.id)&&valid(q));
       p=extra.find(match)||extra.find(valid);
     }
   }
   if(!p)continue;
   chosen.add(p.id);
   rows.push({id:p.id,topic:p.topics.includes(topic)?topic:p.topics[0],name:p.name});
 }
 return rows.slice(0,rows.length-rows.length%3);
}
export function showcase(db,l,t){
 const rows=examples(db);
 if(!rows.length)return '';
 const sample=({id,name,topic},i)=>{
   const tech=l!=='de'&&topic==='ai'?'AI & Foundry':T[topic].name;
   const a=card(db,{cards:{}},id,{sample:true,topic,plainFrame:i>=3})
    .replace('KI &amp; Foundry',()=>esc(tech)).replace('title="Stärke"','')
    .replace('<img ',i<3?'<img fetchpriority="high" ':'<img fetchpriority="low" ');
   return `<a class="rush-pick" href="${home(l)}card/${id}/" aria-label="${esc(t.see)} · ${esc(name)} · ${esc(tech)}">${a}</a>`;
 };
 const more=rows.length>3;
 const control=(name,arrow,label,extra='')=>`<button type="button" class="lineup-${name}" aria-label="${esc(label)}" title="${esc(label)}" ${extra}>${I(arrow,21,'flip')}</button>`;
 return `<div class="hero-art lineup" role="group" aria-label="${esc(t.team)}">
   <div class="flare"></div><div class="kapow" aria-hidden="true"></div>
   <div class="lineup-hand" dir="ltr">${rows.slice(0,3).map(sample).join('')}</div>
   <i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i>
   <div class="lineup-dash">
     <strong>${esc(t.team)}</strong>
     ${more?`<div class="lineup-tools" hidden>
       ${control('prev','ChevronLeft',t.prevTeam)}
       <span class="lineup-num" dir="ltr"><b>01</b> / ${String(rows.length/3).padStart(2,'0')}</span>
       ${control('next','ChevronRight',t.nextTeam)}
       ${control('pause','Play',t.pauseTeam,`data-stop="${esc(t.pauseTeam)}" data-run="${esc(t.runTeam)}"`)}
      </div>`:''}
   </div>
   ${more?`<template id="more-teams">${rows.slice(3).map((p,i)=>sample(p,i+3)).join('')}</template>`:''}
 </div>`;
}
