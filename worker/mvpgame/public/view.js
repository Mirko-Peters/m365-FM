import {ROLES,roleOf,roleIDs} from './meeting.js';
import {HEROES} from './heroes.js';
import {edition,bezel,collectorId} from './frames.js';
import {GEAR,gearArt} from './products.js';
import {MIRKO,NETWORK,EVENT,HOST,FOLLOW,YOUTUBE} from './specials.js';
import {lang,tr,home} from './lang.js';
import {icon as I} from './icons.js';
import {T,TOPICS,STAFF,level,XP_MARKS,available,fighter,strength,lookup,odds} from './world.js';
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const fmt=n=>Number(n).toLocaleString(lang);
export const stamp=s=>s?new Date(s).toLocaleDateString(lang,{day:'2-digit',month:'2-digit',year:'numeric'}):'–';
export function btn(action,label,cls='btn',value='',attrs=''){
  return `<button type="button" class="${cls}" data-a="${action}" data-v="${esc(value)}" ${attrs}>${label}</button>`;
}
export function ib(action,icon,title,cls='icon-btn',value='',size=22){
  return btn(action,I(icon,size),cls,value,`title="${esc(title)}" aria-label="${esc(title)}"`);
}
export function logo(){
  return `<span dir="ltr" class="logo" aria-label="MVP Rush!"><svg viewBox="0 0 225 90" preserveAspectRatio="none" aria-hidden="true"><path d="M9 35 33 33 25 11 67 21 84 1 98 18 153 3 143 23 216 12 193 35 223 42 195 53 198 72 153 63 125 86 110 67 52 86 59 65 6 76 21 56 1 52 27 44Z" fill="#09081c" stroke="#07071a" stroke-width="5"/><path d="M12 37 40 33 31 16 69 26 85 5 97 22 145 8 136 25 211 16 182 38 216 42 189 52 195 69 151 60 124 81 110 64 57 81 63 62 12 72 28 54 8 51 35 44Z" fill="#ff3d77" stroke="#ff6a90" stroke-width="1"/><path d="M1 63 63 40 40 27 148 34 174 23 164 46 220 50 131 55 59 72 81 59Z" fill="#790e63"/><path d="M113 1 77 45 97 42 77 89 128 34 106 39 134 1Z" fill="#ffe04a" stroke="#100c25" stroke-width="4"/></svg><span class="l-mvp" aria-hidden="true">MVP</span><span class="l-rush" aria-hidden="true">Rush!</span></span>`;
}
export const styleT=t=>`--accent:${t.accent};--base:${t.base}`;
export function sprite(sheet,num,cls=''){
  const pos=num%4*100/3+'% '+Math.floor(num/4)*50+'%';
  return `<span aria-hidden="true" class="pic ${sheet} ${cls}" style="--at:${pos}"></span>`;
}
export function portrait(info,cls=''){
  if(info.kind==='mvp'&&!info.archived&&info.photo&&HEROES.has(info.id))
    return `<span class="pic hero-pic ${cls}"><img src="/hero/${info.id}.jpg" alt="${esc(info.name)}" loading="eager" decoding="async" referrerpolicy="no-referrer"></span>`;
  if(info.id===YOUTUBE)return sprite('studio',0,cls);
  if(info.id===FOLLOW)return sprite('audience',0,cls);
  if(info.id===EVENT||info.id===HOST&&!info.archived)return sprite('stage-art',info.id===EVENT?0:3,cls);
  if(info.id===NETWORK&&!info.archived||info.id===MIRKO&&!info.archived&&cls!=='mini-pic')return sprite('mirko',info.id===NETWORK?3:0,cls);
  if(info.kind==='crew')return sprite(info.sheet,info.art,cls);
  const initials=info.name.split(' ').map(s=>[...s][0]).slice(0,2).join('');
  return `<span class="pic mvp-photo ${cls} ${info.kind==='event'?'live-art':''}"><span class="initials">${esc(initials)}</span>${info.kind==='event'&&info.source&&!info.noPhoto?'<img src="/portrait/'+info.source+'" alt="'+esc(info.name)+'" loading="eager" referrerpolicy="no-referrer">':info.photo?`<img src="/portrait/${info.id}" alt="${esc(info.name)}" loading="eager" decoding="async" referrerpolicy="no-referrer">`:''}</span>`;
}
export function tag(topic,label=false){
  const t=T[topic];
  return `<span class="topic" style="${styleT(t)}">${I(t.icon,16)}${esc(label||t.name)}</span>`;
}
export const coin=(number,size=20)=>`<span class="money"><span aria-hidden="true" class="coin" style="--coin:${size}px">C</span>${fmt(number)}<span class="sr"> Credits</span></span>`;
export function foil(t,n=8){
  return `<span class="wrapper" style="${styleT(t)}">
    <span class="crimp"></span><span class="crimp bottom"></span>
    <span class="foilprint">
      <span class="foil-bg"></span>${sprite('crew',t.art,'coverart')}
      <span class="boldslant"></span>
      <span class="foil-brand">${logo()}</span>
      <span class="pack-bottom">
        <span class="pack-title" style="--letters:${t.name.length}">${esc(t.name)}</span>
        <span class="pack-count"><i></i>${n} Karten<i></i></span>
      </span>
      <span class="gloss"></span>
    </span>
  </span>`;
}
export function boosterFan(idx){
  const t=TOPICS[idx];
  let fan='';
  for(const offset of [-2,-1,0,1,2]){
    const i=(idx+offset+TOPICS.length)%TOPICS.length;
    const topic=TOPICS[i];
    fan+=btn('pick',foil(topic),'bundle pos'+(offset+2)+(offset===0?' current':''),i,
     `aria-label="${esc(tr('{0} auswählen',tr(topic.name)))}" aria-pressed="${offset===0}"`);
  }
  return `<div dir="ltr" class="carousel" aria-label="Themenbooster" aria-roledescription="Karussell">
    ${ib('prev','ChevronLeft','Voriger Booster','round-arrow prev','',32)}
    <div class="fan" style="${styleT(t)}"><span class="shine"></span>${fan}</div>
    ${ib('next','ChevronRight','Nächster Booster','round-arrow next','',32)}
  </div>`;
}
export function starter(idx,bonus=0){
  return `<section class="start">
    <div class="start-title">
      <h1 class="headline"><span>Wähle deinen</span> <em>Booster!</em></h1>
      <p>Starte deine Consulting-Firma mit deinem ersten Microsoft MVP.</p>
    </div>
    ${boosterFan(idx)}
    <div class="selection">
      <span class="sr" aria-live="polite">${esc(tr('{0} · {1} von {2}',tr(TOPICS[idx].name),idx+1,TOPICS.length))}</span>
      <div class="pagination">${TOPICS.map((t,i)=>btn('pick','<span></span>','dot'+(i===idx?' active':''),i,`aria-label="${esc(t.name)}" aria-current="${i===idx}"`)).join('')}</div>
      ${btn('themes',I('LayoutGrid',16)+'Alle Themen','all-topics')}
    </div>
    <div class="start-actions">
      ${btn('starter',I('PackageOpen',28)+'<span>Booster öffnen</span>'+I('ChevronRight',25),'btn primary huge','',`aria-label="${esc(tr('{0}-Booster öffnen',tr(TOPICS[idx].name)))}"`)}
      <p class="guarantee"><span>${I('Star',17,'fill')}1 MVP garantiert</span><i></i><span>${I('Gift',18)}1 Zufallsbooster gratis</span></p>
      <div class="starter-options">${bonus?`<span class="start-bonus">${I('Gift',16)} <span>Tagesbonus</span> <bdi dir="ltr">+${bonus} C</bdi></span>`:''}
      ${btn('practice',I('GraduationCap',18)+'<span>Probeduell</span>'+I('ChevronRight',16,'flip'),'small-link starter-trial')}</div>
    </div></section>`;
}
export function topbar(data,page,sound){
  const s=data.state;
  const nav=(target,icon,name)=>btn('nav',I(icon,21)+'<span>'+name+'</span>','nav-link '+(page===target?'on':''),target,
    page===target?'aria-current="page"':'');
  return `<header class="topbar"><div class="top-inner">
    ${btn('nav',logo(),'brand','game','aria-label="MVP Rush – Startseite"')}
    <nav aria-label="Hauptmenü">${nav('game','Gamepad2','Spielen')}${nav('cards','GalleryVerticalEnd','Sammlung')}${nav('goals','Trophy','Erfolge')}${nav('shop','ShoppingBag','Shop')}</nav>
    <div class="utilities">
     ${s.starter?btn('nav',coin(s.credits,22),'balance','shop','title="Credits ausgeben"'):''}
     ${btn('languages',I('Globe',18)+'<span>'+lang.toUpperCase()+'</span>','lang-switch','','aria-label="Sprache"')}
     ${ib('sound',sound?'Volume2':'VolumeX',sound?'Ton ausschalten':'Ton einschalten','icon-btn volume')}
     ${ib('help','CircleHelp','Spielregeln')}
     ${btn('account',I(data.member?'UserRoundCheck':'UserRound',20)+'<span'+(data.member?' class="user-text"':'')+'>'+esc(data.member||'Anmelden')+'</span>','login','','aria-label="Konto und Anmeldung"')}
    </div></div></header>`;
}
export function footer(){
  return `<footer><span><a href="https://www.m365.fm/" rel="noopener noreferrer" target="_blank">M365.FM</a> <i></i> Inoffizielles Fan-Spiel</span>
    <span><a class="host-link" href="${home(lang)}about/mirko-peters/">Über Mirko Peters</a><a class="release-link" href="${home(lang)}updates/">Updates</a>${btn('about','Daten &amp; Quellen','link')}
      <a href="https://www.m365.fm/impressum/" rel="noopener noreferrer" target="_blank">Impressum</a>
      ${btn('privacy','Datenschutz','link')}</span></footer>`;
}
export const title=(white,gold='')=>`<h1 class="headline small">${white} <em>${gold}</em></h1>`;
export function xp(c){
  const lv=level(c.xp);
  return `<span class="xp"><i style="width:${lv===10?100:Math.round((c.xp-XP_MARKS[lv-1])/(XP_MARKS[lv]-XP_MARKS[lv-1])*100)}%"></i></span>`;
}
export const typeName=info=>info.kind==='event'?'Special':info.archived?'Archiv':info.kind==='mvp'?'MVP':info.sheet==='pets'?'Sidekick':'Spezialist';
export function roleLabel(role,medallion=false){
 const r=ROLES[role],symbol={pitch:'Target',support:'UsersRound',flex:'Layers'}[role];
 return `<span class="role-badge role-${role}${medallion?' medallion':''}" title="${esc(tr(r.name)+' · '+tr(r.base))}">${I(symbol,15)}${medallion?'':'<span>'+r.name+'</span>'}</span>`;
}
export function roleMenu(ui){
 return `<div class="role-menu">${btn('role','<span>Alle Rollen</span>','role-choice','',`aria-pressed="${!ui.role}"`)}${roleIDs.map(r=>btn('role',roleLabel(r),'role-choice',r,`aria-pressed="${ui.role===r}"`)).join('')}</div>`;
}
export function card(db,s,id,opts={}){
  const c=s.cards[id], f=opts.f||c&&fighter(db,s,id);
  const raw=lookup(db,id,f?.topic||opts.topic);
  const info=raw.kind==='event'?{...raw,archived:db.unavailable?.has(id),noPhoto:db.noPhoto?.has(id)}:raw;
  const t=T[info.topics[0]],lv=f?.lv||1, rare=info.kind!=='crew', gear=GEAR[f?.product||f?.gear];
  const power=opts.power??(f?strength(f,null):6);
  const nm=opts.name??([NETWORK,FOLLOW].includes(info.id)?tr(info.name):info.name),word=Math.max(...nm.split(' ').map(w=>w.length));
  const size=Math.max(5.3,Math.min(11.5,131/word,( /[\u0400-\u04ff]/u.test(nm)?195:281)/nm.length));
  const label=opts.label??typeName(info),frame=edition(info);
  const content=`<span class="card edition-${frame} ${rare?'rare':''} ${lv>=5?'holo':''} ${lv===10?'legend':''} ${c?'':'unowned'}" style="${styleT(t)}">
     ${opts.plainFrame?'':bezel(frame)}<span class="card-frame">
       <span class="card-art">${portrait(info)}
        <span class="grade" title="Stärke">${I('Zap',16,'fill')}${power}</span>
        <span class="rank-tag">${rare?I('Star',15,'fill'):''}${esc(label)}</span>
        ${opts.sample?'':roleLabel(roleOf(info.id),true)}
        ${c&&available(c)>0&&opts.hint!==false?'<span class="skill-hint" title="Talentpunkt verfügbar">'+I('ArrowUp',15)+'</span>':''}
       </span>
       <span class="card-strip">${I(t.icon,16)}${t.name}${info.topics.length>1?' +'+(info.topics.length-1):''}</span>
       <span class="mint" translate="no">${collectorId(info)}</span>
       <span class="card-name" dir="auto" style="--name-size:${size}cqi">${esc(nm)}</span>
       <span class="card-meta">
          <span class="level">${tr('Stufe')} ${lv}</span>
          ${gear?`<span class="gear-mark" title="${esc(gear.product)}">${I(T[gear.topic].icon,15)} +${f.grade+(info.topics.includes(gear.topic)?1:0)}</span>`:c&&!opts.f?xp(c):I(rare?'Star':'Bolt',16)}
       </span>
     </span>
    </span>`;
  if(opts.sample)return `<span aria-hidden="true" dir="ltr" class="card-button">${content.replace('Stufe 1','★ 1')}</span>`;
  return btn(opts.action||'detail',content,'card-button '+(opts.cls||''),opts.value??id,
    `aria-label="${esc(nm)}, ${esc(tr(label))}, ${esc(tr(ROLES[roleOf(info.id)].name))}, ${esc(tr(t.name))}, ${esc(tr('Stufe'))} ${lv}, ${esc(tr('Stärke'))} ${power}" ${opts.attrs||''}`);
}
export function nameSize(name){
 const words=Array.from(name),length=words.length,longest=Math.max(...name.split(/\s+/).map(k=>k.length));
 return Math.max(4.6,Math.min(11.3,Math.floor(133/longest*10)/10,Math.sqrt(2180/Math.max(length,1))));
}
export function itemCard(s,id,cls='',sample=false){
  const p=GEAR[id],t=T[p.topic],grade=s.items[id]||0,level=grade||1;
  const name=p.name;
  const inner=`<span class="card edition-hardware ${level===10?'legend':''}" style="${styleT(t)};--product-hue:${p.hue}deg">${bezel("hardware")}<span class="card-frame">
    <span class="card-art">${sprite(...gearArt(p,t.art))}<span class="grade">+${level}</span><span class="rank-tag">${p.category==='sdk'?'SDK':['cli','pac','gh'].includes(p.category)?'CLI':p.category==='arm'?'ARM':p.category==='win'?'CMD':['azps','graph'].includes(p.category)?'PS':'Produkt'}</span></span>
    <span class="card-strip">${I(t.icon,16)}${t.name}</span>
    <span class="mint" translate="no">${esc(p.short)}</span>
    <span dir="auto" class="card-name gear-name" style="--name-size:${nameSize(name)}cqi">${esc(name)}</span>
    <span class="card-meta"><span>${tr('Stufe')} ${level}</span><span class="stars">${I('Star',14,'fill')} ${level} / 10</span></span>
    </span></span>`;
  if(sample)return `<span class="card-button" dir="ltr">${inner}</span>`;
  return btn('item',inner,'card-button '+cls,id,'aria-label="'+esc(name)+'"');
}
export function trainingCard(quantity=1){
  return btn('trainingInfo',`<span class="card train-card edition-academy" style="--accent:#ffd94d;--base:#ff5431">${bezel("academy")}<span class="card-frame">
    <span class="card-art"><span class="book">${I('GraduationCap',92)}</span><span class="grade">+${quantity*10}</span><span class="rank-tag">Training</span></span>
    <span class="card-strip">${I('BookOpen',16)}Erfahrung</span>
    <span class="card-name">Bootcamp</span>
    <span class="card-meta">+${quantity*10} ${tr('EP')} ${I('ArrowUp',17)}</span>
    </span></span>`,'card-button');
}
