import {btn,esc,title,coin,tag} from './view.js';
import {icon as I} from './icons.js';
import {lang,game,tr} from './lang.js';
import {TARGET,MAX_FIRMS,LIMIT,PARTICIPATION,POT} from './week.js';

const total=n=>'<bdi dir="ltr">'+(n||0)+' / '+TARGET+'</bdi>';
const meter=(amount,max)=>`<div class="coop-meter" role="progressbar" aria-label="Punkte" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.min(amount,max)}"><i style="width:${Math.min(100,100*amount/max)}%"></i></div>`;
export const allianceLink=code=>'https://mvprush.m365.fm'+game(lang)+'#team='+code;
export function allianceButton(s,w){
 const text=s.alliance?'<bdi class="user-text">'+esc(s.alliance.name)+'</bdi> · '+total(w?.score):'<span>Wochenauftrag</span> · +'+coin(POT,16);
 return btn('nav',`<span class="mode-title"><span>Allianz</span> ${I('ArrowRight',26,'flip')}</span>
   <span class="mode-note">${w?.ready?I('Gift',18)+' <span>Bonus abholen</span>':text}</span>`,'season-link team-banner','alliance');
}

function choices(w,code){
 return `<article class="pane form-sheet">
    <form data-form="teamJoin" class="form">
     <h2>${I('UsersRound',24)} <span>Allianz beitreten</span></h2>
     <label for="team-code">Einladungscode</label>
     <input id="team-code" type="text" required autocomplete="off" autocapitalize="characters" spellcheck="false" minlength="10" maxlength="10" pattern="[a-hj-np-zA-HJ-NP-Z2-9]{10}" name="code" dir="ltr" value="${esc(code)}">
     <button type="submit" class="btn primary">Beitreten</button>
    </form>
    ${w.locked?'<p class="week-warning">Dein Beitrag zählt diese Woche schon für eine andere Allianz.</p>':
     `<form data-form="teamCreate" class="form">
      <h2>${I('BriefcaseBusiness',23)} <span>Allianz gründen</span></h2>
      <label for="club-name">Name der Allianz</label>
      <input type="text" name="name" id="club-name" minlength="2" maxlength="24" required autocomplete="off">
      <button type="submit" class="btn">Gründen</button>
     </form>`}
    <p class="fine">Die Mitglieder sehen deinen Firmennamen und deinen Beitrag. Karten und Credits bleiben bei dir.</p>
   </article>`;
}
function roster(s,w){
 const group=s.alliance;
 const people=w.members||[];
 return `<article class="pane form-sheet">
   <div class="crew-title"><h2>${I('UsersRound',24)} <span>Firmen</span></h2><bdi dir="ltr">${people.length} / ${MAX_FIRMS}</bdi></div>
   <div class="crew-list">${people.map((p,n)=>`<div class="crew-member${p.self?' mine':''}">
     <span class="member-no">${n+1}</span>
     <div><span class="user-text" dir="auto">${esc(p.company)}</span> ${p.self?'<small>('+tr('Du')+')</small>':''}${meter(p.points,LIMIT)}</div>
     <bdi dir="ltr">${p.points} / ${LIMIT}</bdi>
    </div>`).join('')}</div>
   <div class="private-code">
     <span>Einladungscode</span>
     <div dir="ltr"><strong class="code">${esc(group.code)}</strong> ${btn('copy',I('Copy',16),'icon-btn',group.code,'aria-label="Code kopieren"')}</div>
     ${btn('copyURL',I('Copy',18)+'<span>Einladungslink kopieren</span>','small-link',allianceLink(group.code))}
   </div>
   ${btn('leaveTeam',I('LogOut',17)+'<span>Allianz verlassen</span>','small-link red')}
 </article>`;
}
export function club({s,data,ui}){
 const w=data.week,group=s.alliance;
 const end=w&&new Date(w.end*1000).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'});
 return `<section class="page club-page">
  <div class="contest-top">${btn('nav',I('ChevronLeft',17,'flip')+' <span>Spielen</span>','small-link','game')}
    ${btn('teamSync',I('RefreshCw',17)+' <span>Aktualisieren</span>','small-link')}</div>
  <div class="season-main team-banner"><div>
    <span class="sticker">${I('Network',17)} <span>Wochenauftrag</span></span>
    ${title('Allianz')}
    ${group?'<b class="user-text" dir="auto">'+esc(group.name)+'</b>':'<span class="team-limit"><span>Firmen</span> · 2 – 8</span>'}
  </div></div>
  ${!w?'<p class="loading">Die Liga wird geladen …</p>':`<div class="club-layout">
   <article class="pane weekly-job">
    <div class="crew-title">${tag(w.theme)} <strong>+${coin(POT,22)}</strong></div>
    <h2 class="headline"><span>Gemeinsam stark</span></h2>
    <div class="coop-score"><span>${total(w.score)} <span>Punkte</span></span><span>${w.active||0} <span>Firmen</span></span></div>
    ${meter(w.score||0,TARGET)}
    <p>Erreicht gemeinsam 18 Punkte. Bis zu acht Firmen können mitmachen. Pro Firma zählen höchstens zwölf Punkte.</p>
    <ol class="coop-points">
     <li><b>+1</b> <span>Je Auftrag im abgeschlossenen Duell</span></li>
     <li><b>+1</b> <span>Mit einer Teamkarte zum Wochenthema</span></li>
     <li><b>+1</b> <span>Gegen einen Menschen</span></li>
    </ol>
    <p>Ab drei eigenen Punkten kannst du die Prämie einmal pro Woche abholen.</p>
    ${group?`<div class="my-earnings">
      <span><span>Dein Beitrag</span> <bdi dir="ltr">${w.mine||0} / ${LIMIT}</bdi>${w.mine>=PARTICIPATION?I('Check',18):''}</span>
      ${w.claimed?'<span class="earned-stamp">'+I('CheckCheck',19)+' <span>Abgeholt</span></span>':
       w.ready?btn('teamCollect',I('Gift',19)+'<span>Bonus abholen</span>','btn primary'):
         btn('nav',I('Swords',18)+'<span>Zum Duell</span>','btn','game')}
    </div>`:''}
    <div class="week-deadline">${I('CalendarClock',17)} <span>Frist</span> · <bdi>${esc(end)}</bdi></div>
   </article>
   ${group?roster(s,w):choices(w,ui.teamInvite||'')}
  </div>`}
 </section>`;
}
