import {btn,coin,nameSize,esc} from './view.js';
import {bezel} from './frames.js';
import {lang,tr,home} from './lang.js';
import {shareButtons} from './share.js';
import {icon as I} from './icons.js';
import {COLLECTIBLES,TREFF,CON,OPENS,CLOSES,windowAt} from './collectibles.js';

const glint=v=>`--accent:${v.tint};--base:${v.base}`;
export function relicCard(id,t=tr,action='relic'){
 const x=COLLECTIBLES[id],name=t(x.name);
 const inner=`<span class="card edition-${x.frame} souvenir" style="${glint(x)}">${bezel(x.frame)}
   <span class="card-frame">
    <span class="card-art">
      <img src="/art/relic-${x.art}.webp" width="560" height="560" alt="">
      <span class="grade">+1</span><span class="rank-tag" translate="no">${I('Star',16,'fill')} Event</span>
    </span>
    <span class="card-strip" translate="no">${I(id===CON?'Ticket':'UsersRound',16)} ${x.edition}</span>
    <span class="mint" translate="no">${x.serial}</span>
    <span class="card-name" dir="auto" style="--name-size:${nameSize(name)}cqi">${esc(name)}</span>
    <span class="card-meta">${I('Star',16,'fill')}<span dir="auto">${esc(t(x.perk))}</span>${I('Star',16,'fill')}</span>
   </span></span>`;
 if(!action)return `<span class="card-button" dir="ltr">${inner}</span>`;
 return btn(action,inner,'card-button',id,'dir="ltr" aria-label="'+esc(name+' · '+x.edition)+'"');
}

const dates=(start,end)=>{
 const formatter=new Intl.DateTimeFormat(lang,{timeZone:'Europe/Berlin',month:'short',day:'numeric',year:'numeric'});
 return formatter.formatRange(new Date(start*1000),new Date(end*1000-1));
};
// Don't leave an already-open tab stuck before opening day.
const phase=data=>windowAt(data.events?.now?data.events.now+(Date.now()-data.events.received)/1000:Date.now()/1000);
const isReady=(data,id)=>data.events?.[id]==='ready'&&!(id===CON&&data.events.phase==='soon'&&phase(data)==='live');
function hint(s,data,id){
 if(s.keeps?.[id])return 'Gesammelt';
 if(data.events?.[id]==='claimed'||id===CON&&phase(data)==='past')return 'Archiv';
 if(isReady(data,id))return id===CON&&phase(data)==='soon'?'Anmeldung bestätigt':'Karte abholen';
 return id===TREFF?'Zum MVP-Treff':'Zur M365Con';
}
export function keepsakes(s,data){
 const all=Object.values(COLLECTIBLES),amount=all.filter(x=>s.keeps?.[x.id]).length;
 return `<section class="relic-shelf"><div class="specials-head">
  <h2>Eventkarten</h2><span class="count">${amount} / ${all.length}</span></div>
   <p class="subtitle">Sammlerstücke mit dauerhaftem Bonus. Kein Platz im Deck nötig.</p>
   <div class="relics">${all.map(x=>{
    const have=!!s.keeps?.[x.id];
    return `<article class="relic-promo pane${have?' complete':''}" style="${glint(x)}">
      ${relicCard(x.id)}
      <div class="relic-copy">
        <div class="relic-stamp"><span dir="ltr">${x.edition}</span> ${have?I('CheckCheck',18):coin(x.credits,16)}</div>
        <h3>${tr(x.name)}</h3>
        <b>+1 ${tr(x.perk)}</b><p>${tr(x.rule)}</p>
        ${btn('relic','<span>'+hint(s,data,x.id)+'</span>'+I(have?'Check':'ArrowRight',17,'flip'),'btn '+(have?'quiet':'primary'),x.id)}
      </div></article>`;
   }).join('')}</div></section>`;
}

function controls(ctx,id){
 const {data,s}=ctx,x=COLLECTIBLES[id],ready=isReady(data,id);
 const button=(a,label,i='Gift',style='primary')=>btn(a,I(i,19)+'<span>'+label+'</span>','btn '+style,id);
 if(s.keeps?.[id]){
   const v=s.keeps[id];
   const stamp=new Date(v.stamp*1000).toLocaleDateString(lang,{day:'numeric',month:'short',year:'numeric'});
   return `<div class="receipt">
     <strong>${I('CheckCheck',20)} <span>Gesammelt</span> · ${stamp}</strong>
     <span dir="ltr">${x.serial} / ${esc(v.serial)}</span>
     <b>+${coin(x.credits,18)} · <span>Bonus aktiv</span></b>
    </div>`;
 }
 if(data.events?.[id]==='claimed')return '<p>Diese Eventprämie wurde schon abgeholt.</p>';
 if(id===CON&&phase(data)==='past')return '<p>Die Aktion ist beendet.</p>';
 if(!s.starter)return btn('nav','Starter wählen','btn primary','game');
 if(s.inbox.length||s.pack||s.report)return btn('nav','Zum Booster','btn primary','game');
 if(ready&&(id===TREFF||phase(data)==='live'))return button('collectEvent','Karte abholen');
 if(id===TREFF)return `${button('startVisit','Zum MVP-Treff','ExternalLink')}
    ${data.visit?button('collectEvent','Karte abholen','RefreshCw','quiet'):''}`;
 if(ready)return '<div class="receipt"><strong>'+I('CheckCheck',20)+' <span>Anmeldung bestätigt</span></strong><p>Prüfe deine Anmeldung während der Konferenz noch einmal, um den Bonus abzuholen.</p></div>';
 return `<p class="fine">Beim Prüfen wird deine bestätigte M365.FM-E-Mail mit der Anmeldeliste abgeglichen und bei Bedarf an HeySummit gesendet.</p>
   ${button('checkRegistration','Anmeldung prüfen','BadgeCheck')}
   <a href="https://www.m365.fm${home(lang)}community/#c-mail" target="_blank" rel="noopener noreferrer" class="small-link">M365.FM · <span>E-Mail</span> ${I('ExternalLink',16)}</a>
   <a href="https://m365con.net/" target="_blank" rel="noopener noreferrer" class="small-link">M365Con.net ${I('ExternalLink',16)}</a>`;
}
export function relicInfo(ctx,id){
 const x=COLLECTIBLES[id],have=ctx.s.keeps?.[id];
 return `<div class="relic-info" style="${glint(x)}">
    <div class="relic-image">${relicCard(id,tr,'zoomEvent')}</div>
    <div>
     ${id===CON?'<small class="session-date">'+I('CalendarClock',17)+' '+esc(dates(OPENS,CLOSES))+' CET</small>':''}
     <h3>${tr(x.name)}</h3>
     <strong class="relic-perk">${I('Sparkles',20)} <span>${tr(x.perk)}</span> +1</strong>
     <p>${tr(x.rule)}</p>
     ${have?'':`<p>${tr(x.entry)}</p>`}
     <div class="relic-controls">${controls(ctx,id)}</div>
    </div>
    <div class="relic-share">${shareButtons(id)}</div>
   </div>`;
}
