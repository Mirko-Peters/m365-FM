import {icon as I} from './icons.js';
import {lang,tr} from './lang.js';
import {NETWORK,SPECIALS,SPEAKERS,SESSIONS,PROGRAM,proofCards,eventTime} from './specials.js';
import {btn,ib,esc,card,tag,fmt} from './view.js';
import {T} from './world.js';

export const sessionTitle=x=>x.cards.map(id=>SPECIALS[id].name).join(' & ');
export const proofKey=(id,session)=>id===NETWORK?NETWORK:session||SPEAKERS[id]?.sessions[0].key;
export const selection=(m,data)=>{
 const talks=SPEAKERS[m.id]?.sessions||[];
 if(!m.session)m.session=talks.find(t=>data.proofs?.find(p=>p.special===t.key&&p.verified))?.key||proofKey(m.id);
 return m.session;
};
const dates=[...new Set(PROGRAM.map(t=>t.start.slice(0,10)))];
export function album({s,db,ui,data},pages,zero){
 const term=(ui.q||'').trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const wish=Object.values(SPEAKERS).sort((a,b)=>a.sessions[0].start.localeCompare(b.sessions[0].start)||a.name.localeCompare(b.name));
 const list=wish.filter(x=>!ui.day||x.sessions.some(t=>t.start.startsWith(ui.day))).filter(x=>{
   const full=[x.name,x.company,x.person,...x.topics.map(k=>T[k].name),...x.sessions.map(t=>t.title)].join(' ').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
   return !term||full.includes(term);
 });
 const collection=wish.filter(p=>s.cards[p.id]).length;
 const link=SPECIALS[NETWORK];
 const dir=ui.page*12;
 return `<div class="specials-head">
   <h2>M365Con 2027</h2> <span class="count">${collection} / ${wish.length}</span>
   ${data.admin?btn('verify',I('BadgeCheck')+'<span>Kennung prüfen</span>','btn'):''}
   <a class="small-link external" rel="noopener noreferrer" target="_blank" href="https://m365con.net/">M365Con.net ${I('ExternalLink',16)}</a>
  </div>
  <p class="subtitle">${tr('{0} Speaker in {1} Sessions. Sammle die Karten deiner besuchten Live-Sessions.',wish.length,PROGRAM.length)}</p>
  <div class="toolbar special-search">
    <div class="filters"><label class="find">${I('Search',19)}<input id="find" aria-label="Speaker oder Vortrag" type="search" value="${esc(ui.q)}" placeholder="Speaker oder Vortrag" maxlength="55" autocomplete="off"></label>
     <select id="con-day" aria-label="Veranstaltungstag"><option value="">Alle Tage</option>${dates.map(x=>`<option value="${x}" ${x===ui.day?'selected':''}>${new Date(x+'T10:00Z').toLocaleDateString(lang,{day:'2-digit',month:'short',timeZone:'Europe/Berlin'})}</option>`).join('')}</select>
    </div>${btn(s.cards[NETWORK]?'detail':'proof',I('Link',16)+'<span>LinkedIn-Sonderkarte</span>'+I('ArrowRight',15),'small-link',NETWORK)}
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
   <article class="special-promo pane linkedin-offer">${card(db,s,NETWORK,{action:s.cards[NETWORK]?'detail':'proof'})}
   <div><span class="mini-label">${link.edition}</span><h3>${link.name}</h3><b>${link.power}</b><p>${link.hint}</p>
   ${s.cards[NETWORK]?btn('detail',I('Check')+'<span>Gesammelt</span>','btn',NETWORK):btn('proof','<span>So geht’s</span>'+I('ArrowRight',18),'btn primary',NETWORK)}
   </div></article>`;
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
     '<p>Du bist mit Mirko Peters auf LinkedIn direkt vernetzt? Teile ihm deine persönliche Kennung im bestehenden LinkedIn-Chat mit. Nach der Prüfung kannst du die Karte abholen.</p><p class="fine">Folgen oder Anmelden allein genügt nicht.</p>'}
   ${db.unavailable?.has(m.id)&&!s.cards[m.id]?'<p>Diese Edition ist nicht mehr verfügbar.</p>':!data.member?btn('account',I('LogIn')+'<span>Mit M365.FM anmelden</span>','btn primary'):
    !required.length?'<b class="equipped">'+I('Check',18)+' <span>Gesammelt</span></b>':
    pass?.verified?btn('redeemProof',I('Gift')+'<span>'+(required.length>1?'Beide Karten abholen':'Karte abholen')+'</span>','btn primary',key):
    `${x?`<p class="fine">Der Abgleich nutzt deine bei M365.FM bestätigte E-Mail und den Live-Bericht der Session.</p>
         ${btn('matchAttendance',I('BadgeCheck',19)+'<span>Teilnahme abgleichen</span>','btn primary',key)}
         <p class="fine">Alternativ prüft die Eventleitung deine Teilnahme mit deiner persönlichen Kennung.</p>`:''}
      ${pass?`<div class="proof-key"><b class="code" dir="ltr">${pass.ticket.match(/.{4}/g).join('-')}</b>${ib('copy','Copy','Code kopieren','icon-btn',pass.ticket)}</div>
       <p>Bestätigung offen</p>${btn('checkProof',I('RefreshCw',19)+'<span>Erneut prüfen</span>','btn',key)}`:
       btn('requestProof','Kennung erstellen','btn '+(x?'':'primary'),key)}`}
  </div>
 </div>`;
}
export function verify(){
 return `<form data-form="verify" class="form">
   <label for="paper">Sonderkarte</label>
   <select id="paper" name="special"><option value="${NETWORK}">LinkedIn · 1°</option>
    ${PROGRAM.map(x=>`<option value="${x.key}">#${x.id} · ${eventTime(x,lang)} · ${esc(sessionTitle(x))}</option>`).join('')}</select>
   <p class="proof-summary user-text"></p>
   <label for="entry-code">Kennung</label><input id="entry-code" name="ticket" required minlength="16" maxlength="24" autocomplete="off">
   <details class="import-report" hidden><summary>Live-Bericht importieren</summary>
    <p>CSV mit Talk ID, Email und Attended Live oder Live Minutes. Es zählen nur positive Live-Nachweise dieser Session. Die Datei bleibt im Browser.</p>
    <input type="file" name="report" id="proof-csv" accept=".csv,text/csv">
    <output id="row-count" aria-live="polite"></output>
   </details>
   <label class="confirm"><input type="checkbox" name="confirm" required> <span>Ich habe die Teilnahme oder die direkte Verbindung persönlich geprüft.</span></label>
   <button class="btn primary" type="submit">Bestätigen</button></form>`;
}
