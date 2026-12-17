import {keepsakes} from './relics.js';
import {CON} from './collectibles.js';
import {icon as I} from './icons.js';
import {lang,tr} from './lang.js';
import {NETWORK,FOLLOW,YOUTUBE,showQuest,SPECIALS,SPEAKERS,SESSIONS,PROGRAM,proofCards,eventTime} from './specials.js';
import {shareButtons} from './share.js';
import {btn,ib,esc,card,tag,fmt} from './view.js';
import {T} from './world.js';

export const sessionTitle=x=>x.cards.map(id=>SPECIALS[id].name).join(' & ');
export const proofKey=(id,session)=>[NETWORK,FOLLOW].includes(id)?id:session||SPEAKERS[id]?.sessions[0].key;
export const selection=(m,data)=>{
 const talks=SPEAKERS[m.id]?.sessions||[];
 if(!m.session)m.session=talks.find(t=>data.proofs?.find(p=>p.special===t.key&&p.verified))?.key||proofKey(m.id);
 return m.session;
};
const dates=[...new Set(PROGRAM.map(t=>t.start.slice(0,10)))];
export function channel(){
 return `<a class="small-link studio-channel" href="${SPECIALS[YOUTUBE].link}" target="_blank" rel="noopener noreferrer" dir="ltr">${I('Play',15,'fill')} @m365-show · YouTube ${I('ExternalLink',14)}</a>`;
}
export function studio({s,db},kind){
 const info=SPECIALS[YOUTUBE],owned=!!s.cards[YOUTUBE],dialog=kind==='dialog',prize=kind==='prize';
 const text=owned?info.hint:showQuest;
 return `<article class="shoot pane shoot-${kind}">
   <div class="shoot-card">${card(db,s,YOUTUBE,{action:owned?'detail':'studio',sample:dialog,label:'YouTube'})}</div>
   <div class="shoot-copy">
     <strong class="studio-label">${I(owned?'Check':'Play',15,'fill')} <span>${prize?'Klappe, die Erste!':info.edition}</span></strong>
     <h3 dir="ltr">${info.name}</h3>
     ${dialog||owned?`<b>${info.power}</b>`:''}
     ${dialog?`<p>${info.hint}</p>`:''}
     <p>${text}</p>
     ${dialog?`<small>Die Karte gibt es nur im Duell. Ein YouTube-Abo ist freiwillig.</small>`:''}
     <div class="shoot-cta">
       ${dialog?btn('nav',I('Swords',20)+'<span>Zum Duell</span>','btn primary','game'):btn(owned?'detail':'studio','<span>'+(prize?'Details':owned?'Gesammelt':'So geht’s')+'</span>'+I('ArrowRight',17,'flip'),'btn '+(owned?'':'primary'),YOUTUBE)}
       ${dialog&&!s.room&&!s.battle&&!s.pack&&!s.report&&!s.inbox.length?btn('practice',I('GraduationCap',18)+'<span>Probeduell</span>','btn'):''}
       ${prize?'':channel()}
     </div>
   </div>
  </article>`;
}
export function album({s,db,ui,data},pages,zero){
 const term=(ui.q||'').trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const wish=Object.values(SPEAKERS).sort((a,b)=>a.sessions[0].start.localeCompare(b.sessions[0].start)||a.name.localeCompare(b.name));
 const list=wish.filter(x=>!ui.day||x.sessions.some(t=>t.start.startsWith(ui.day))).filter(x=>{
   const full=[x.name,x.company,x.person,...x.topics.map(k=>T[k].name),...x.sessions.map(t=>t.title)].join(' ').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
   return !term||full.includes(term);
 });
 const collection=wish.filter(p=>s.cards[p.id]).length;
 const dir=ui.page*12;
 return `${keepsakes(s,data)}${studio({s,db},'album')}<div class="specials-head">
   <h2>M365Con 2027</h2> <span class="count">${collection} / ${wish.length}</span>
   ${data.admin?btn('verify',I('BadgeCheck')+'<span>Kennung prüfen</span>','btn'):''}
   <a class="small-link external" rel="noopener noreferrer" target="_blank" href="https://m365con.net/">M365Con.net ${I('ExternalLink',16)}</a>
  </div>
  <p class="subtitle">${tr('{0} Speaker in {1} Sessions. Sammle die Karten deiner besuchten Live-Sessions.',wish.length,PROGRAM.length)}</p>
  <div class="toolbar special-search">
    <div class="filters"><label class="find">${I('Search',19)}<input id="find" aria-label="Speaker oder Vortrag" type="search" value="${esc(ui.q)}" placeholder="Speaker oder Vortrag" maxlength="55" autocomplete="off"></label>
     <select id="con-day" aria-label="Veranstaltungstag"><option value="">Alle Tage</option>${dates.map(x=>`<option value="${x}" ${x===ui.day?'selected':''}>${new Date(x+'T10:00Z').toLocaleDateString(lang,{day:'2-digit',month:'short',timeZone:'Europe/Berlin'})}</option>`).join('')}</select>
    </div>${btn(s.cards[NETWORK]?'detail':'proof',I('Link',16)+'<span>LinkedIn-Sonderkarte</span>'+I('ArrowRight',15),'small-link',NETWORK)}
    ${btn(s.cards[FOLLOW]?'detail':'proof',I('Users',16)+'<span>M365 Show</span>'+I('ArrowRight',15),'small-link',FOLLOW)}
   </div>
   ${list.length?`<div class="gallery con-gallery">${list.slice(dir,dir+12).map(x=>{
    const present=!!s.cards[x.id],pending=x.sessions.find(t=>data.proofs?.some(p=>p.special===t.key&&p.verified));
    const label=present?'Gesammelt':db.unavailable?.has(x.id)?'Archiv':pending?'Karte abholen':'Zur Session';
    const action=present?'detail':'proof';
    const talk=x.sessions.find(t=>ui.day&&t.start.startsWith(ui.day))||x.sessions[0];
    return `<div class="owned-card">${card(db,s,x.id,{action})}
      <small>${eventTime(talk,lang)}${x.sessions.length>1?' · +'+(x.sessions.length-1):''}</small>
      ${btn(action,I(present?'Check':pending?'Gift':'CalendarClock',16)+'<span>'+label+'</span>','small-link '+(present?'equipped':pending?'gold':''),x.id)}
     </div>`;
    }).join('')}</div>`+pages('albumPage',ui.page,Math.ceil(list.length/12)):zero('Keine Treffer',btn('only','Alle Karten','btn',''))}
   ${[NETWORK,FOLLOW].map(id=>{const link=SPECIALS[id];return `<article class="special-promo pane linkedin-offer">${card(db,s,id,{action:s.cards[id]?'detail':'proof'})}
   <div><span class="mini-label">${link.edition}</span><h3>${link.name}</h3><b>${link.power}</b><p>${link.hint}</p>
   ${s.cards[id]?btn('detail',I('Check')+'<span>Gesammelt</span>','btn',id):btn('proof','<span>So geht’s</span>'+I('ArrowRight',18),'btn primary',id)}
   </div></article>`;}).join('')}`;
}

export function evidence({s,data,db},m){
 const spec=SPECIALS[m.id],key=selection(m,data),x=SESSIONS[key],pass=data.proofs?.find(p=>p.special===key);
 const required=proofCards(key).filter(id=>!s.cards[id]&&!db.unavailable?.has(id));
 return `<div class="proof-layout">
  <div class="proof-feature">${card(db,s,spec.id,{action:'artZoom',hint:false})}
  <div><h3>${esc(spec.name)}</h3>${spec.company?' <p class="user-text">'+esc(spec.company)+'</p>':''}
   <b>${spec.power}</b><p>${spec.hint}</p>
   <a class="small-link" href="${esc(spec.link)}" target="_blank" rel="noopener noreferrer">${x?'M365Con.net':'LinkedIn'} ${I('ExternalLink',16)}</a></div>
  </div><div class="ticket-panel">
   ${x?`${spec.sessions.length>1?`<label for="choose-session">Session wählen</label>
       <select id="choose-session">${spec.sessions.map(t=>`<option value="${t.key}" ${key===t.key?'selected':''}>${eventTime(t,lang)} · #${t.id}</option>`).join('')}</select>`:''}
     <span class="session-date">${I('CalendarClock',17)} ${eventTime(x,lang)} · #${x.id}</span>
     <h4 class="session-name user-text">${esc(x.title)}</h4><strong class="user-text">${esc(sessionTitle(x))}</strong>
     <p>Nur eine bestätigte Live-Teilnahme an dieser Session schaltet die Speakerkarten frei.</p>`:
     key===FOLLOW?'<p>Folgst du der M365 Show auf LinkedIn? Der Abgleich nutzt bestätigte Einträge der Seite und dein verknüpftes LinkedIn-Konto. Alternativ sende der Seitenleitung deine Kennung zur Prüfung.</p>':
     '<p>Vernetze dich direkt mit Mirko Peters auf LinkedIn. Schick ihm eine Spielidee und deine Kennung per Nachricht. Er bestätigt beides und du erhältst seine Karte.</p>'}
   ${db.unavailable?.has(m.id)&&!s.cards[m.id]?'<p>Diese Edition ist nicht mehr verfügbar.</p>':!data.member?btn('account',I('LogIn')+'<span>Mit M365.FM anmelden</span>','btn primary'):
    !required.length?'<b class="equipped">'+I('Check',18)+' <span>Gesammelt</span></b>':
    pass?.verified?btn('redeemProof',I('Gift')+'<span>'+(required.length>1?'Beide Karten abholen':'Karte abholen')+'</span>','btn primary',key):
    `${x?`<p class="fine">Der Abgleich nutzt deine bei M365.FM bestätigte E-Mail und den Live-Bericht der Session.</p>
         ${btn('matchAttendance',I('BadgeCheck',19)+'<span>Teilnahme abgleichen</span>','btn primary',key)}
         <p class="fine">Alternativ prüft die Eventleitung deine Teilnahme mit deiner persönlichen Kennung.</p>`:key===FOLLOW?btn('matchFollower',I('BadgeCheck',19)+'<span>Follower prüfen</span>','btn primary',key):''}
      ${pass?`<div class="proof-key"><b class="code" dir="ltr">${pass.ticket.match(/.{4}/g).join('-')}</b>${ib('copy','Copy','Code kopieren','icon-btn',pass.ticket)}</div>
       ${key===NETWORK?ideaBox(spec):''}
       <p>Bestätigung offen</p>${btn('checkProof',I('RefreshCw',19)+'<span>Erneut prüfen</span>','btn',key)}`:
       btn('requestProof','Kennung erstellen','btn '+(x||key===FOLLOW?'':'primary'),key)}`}
  </div>
  ${db.unavailable?.has(spec.id)?'':`<details class="proof-share"><summary>${I('ExternalLink',16)} <span>Kartenvorschau teilen</span></summary>${shareButtons(spec.id)}</details>`}
 </div>`;
}
function ideaBox(spec){
 return `<div class="idea-panel">
  <label for="rush-idea">Deine Idee für MVP Rush</label>
  <textarea id="rush-idea" autocomplete="off" dir="auto" maxlength="900" rows="3" placeholder="Welche Karte, Kombo oder Büroidee fehlt noch?"></textarea>
  <p class="fine">Deine Idee bleibt in diesem Tab. Kopiere den Text und sende ihn selbst auf LinkedIn.</p>
  ${btn('ideaCopy',I('Copy',18)+'<span>Idee mit Kennung kopieren</span>','btn','', 'disabled')}
  <a class="share-post" href="${esc(spec.link)}" target="_blank" rel="noopener noreferrer"><span class="in-logo">in</span><span>Zu Mirkos LinkedIn-Profil</span>${I('ExternalLink',15)}</a>
  <output class="idea-output" aria-live="polite"></output>
 </div>`;
}
export function verify(){
 return `<form data-form="verify" class="form">
   <label for="paper">Sonderkarte</label>
   <select id="paper" name="special"><option value="${NETWORK}">LinkedIn · 1°</option><option value="${FOLLOW}">M365 Show · LinkedIn</option><option value="${CON}">M365Con 2027 · ${tr('Goldenes Ticket')}</option>
    ${PROGRAM.map(x=>`<option value="${x.key}">#${x.id} · ${eventTime(x,lang)} · ${esc(sessionTitle(x))}</option>`).join('')}</select>
   <p class="proof-summary user-text"></p>
   <label for="entry-code">Kennung</label><input id="entry-code" name="ticket" required minlength="16" maxlength="24" autocomplete="off">
   <details class="import-report" hidden><summary>CSV importieren</summary>
    <p class="registration-hint" hidden>Event ID, Email, Registration Status. Nur bestätigte Anmeldungen für 229506. Die Datei bleibt im Browser.</p>
    <p class="follow-hint" hidden>Page, LinkedIn Sub, Following. Nur bestätigte Einträge für m365-show mit der Kennung derselben LinkedIn-App. Gültig für sieben Tage.</p>
    <p class="csv-hint">CSV mit Talk ID, Email und Attended Live oder Live Minutes. Es zählen nur positive Live-Nachweise dieser Session. Die Datei bleibt im Browser.</p>
    <input type="file" name="report" id="proof-csv" accept=".csv,text/csv">
    <output id="row-count" aria-live="polite"></output>
   </details>
   <label class="confirm" id="confirm-evidence" hidden><input type="checkbox" name="confirm" disabled> <span>Ich habe die Teilnahme, die Verbindung oder den Follower-Status persönlich geprüft.</span></label>
   <label class="confirm" id="confirm-idea"><input type="checkbox" name="ideaReceived" required> <span>Ich habe die direkte Verbindung geprüft und eine Spielidee mit dieser Kennung auf LinkedIn erhalten.</span></label>
   <button class="btn primary" type="submit">Bestätigen</button></form>`;
}
