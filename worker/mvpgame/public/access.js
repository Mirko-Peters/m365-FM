import {hasKey} from './browser.js';
import {actionCard} from './arsenal.js';
import {shopTarget} from './market.js';
import {COLLECTIBLES} from './collectibles.js';
import {relicCard} from './relics.js';
import {icon as I} from './icons.js';
import {tr,lang,home} from './lang.js';
import {loginLink} from './session.js';
import {btn,ib,logo,card,esc,foil,itemCard} from './view.js';
import {T} from './world.js';
import {NETWORK,FOLLOW,YOUTUBE,showQuest,SESSIONS} from './specials.js';
const providers={
 linkedin:['LinkedIn','<span class="in-logo">in</span>'],
 github:['GitHub','<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor"><path d="M12 .5C5.37.5 0 5.76 0 12.24c0 5.19 3.44 9.59 8.2 11.15.6.1.82-.26.82-.57 0-.28-.02-1.2-.02-2.18-3.34.71-4.04-1.38-4.04-1.38-.55-1.36-1.34-1.72-1.34-1.72-1.09-.73.09-.71.09-.71 1.21.08 1.85 1.21 1.85 1.21 1.07 1.8 2.81 1.28 3.5.98.11-.77.42-1.29.76-1.59-2.66-.29-5.47-1.3-5.47-5.8 0-1.28.47-2.33 1.24-3.16-.13-.29-.54-1.49.11-3.11 0 0 1.01-.31 3.3 1.21a11.81 11.81 0 0 1 6 0c2.28-1.52 3.29-1.21 3.29-1.21.66 1.62.25 2.82.12 3.11.77.83 1.23 1.88 1.23 3.16 0 4.51-2.81 5.5-5.48 5.79.43.37.82 1.08.82 2.18 0 1.58-.02 2.84-.02 3.22 0 .32.22.68.83.57A11.8 11.8 0 0 0 24 12.24C24 5.76 18.62.5 12 .5Z"/></svg>'],
 google:['Google','<svg width="23" height="23" viewBox="0 0 24 24"><path fill="#4285f4" d="M23.5 12c0-.8-.08-1.6-.23-2.3H12v4.7h6.46a5.6 5.6 0 0 1-2.38 3.6v3h3.85c2.25-2.07 3.57-5.12 3.57-9Z"/><path fill="#34a853" d="M12 23.7a11.4 11.4 0 0 0 7.93-2.8l-3.85-3A7 7 0 0 1 5.37 14H1.4v3.08A12 12 0 0 0 12 23.7Z"/><path fill="#fbbc05" d="M5.37 14a7 7 0 0 1 0-4.2V6.72H1.4a12 12 0 0 0 0 10.36Z"/><path fill="#ea4335" d="M12 .1A12 12 0 0 0 1.4 6.72L5.37 9.8A7 7 0 0 1 12 4.77c1.8 0 3.34.62 4.59 1.79l3.44-3.36A11.56 11.56 0 0 0 12 .1Z"/></svg>']
};
export function signInPage(data,selected){
 const session=SESSIONS[location.hash.slice(1).replace('session=','session-')];
 const key=location.hash==='#youtube'?YOUTUBE:location.hash==='#linkedin'?NETWORK:location.hash==='#show'?FOLLOW:session?.cards[0];
 const allowed=Object.keys(providers).filter(k=>data.providers.includes(k));
 const help=data.loginProblem||!navigator.cookieEnabled?'Die Anmeldung wurde nicht gespeichert. Öffne das Spiel in Chrome, Edge oder Safari und erlaube Cookies für M365.FM.':
   /LinkedInApp|LinkedIn\/|\bLinkedIn\b/i.test(navigator.userAgent)?'Falls die Anmeldung in LinkedIn hängen bleibt, öffne das Spiel über das Menü im Browser.':'';
 const gift=Object.values(COLLECTIBLES).find(x=>x.hash===location.hash);
 const offer=shopTarget(location.hash);
 const trial=location.hash==='#practice';
 const preview=trial?card({},{cards:{}},'p-azure',{sample:true}):offer?.id?(offer.tab==='gear'?itemCard({items:{}},offer.id,'',true):actionCard(offer.id,{sample:true})):'';
 const hero=preview?'<div class="entry-edition">'+preview+'</div>':gift?'<div class="entry-edition">'+relicCard(gift.id,tr,null)+'</div>':key?`<div class="entry-edition">${card({},{cards:{}},key,{sample:true,label:key===YOUTUBE?'YouTube':key===NETWORK||key===FOLLOW?'LinkedIn':'M365Con'})}</div>`:
  hasKey(T,selected)?`<div class="entry-foil" dir="ltr">${foil(T[selected])}</div>`:
  '<img src="/art/splash.webp" width="1254" height="1254" alt="" fetchpriority="high">';
 return `<header class="topbar"><div class="top-inner">
   <a class="brand" aria-label="MVP Rush!" href="${home(lang)}">${logo()}</a>
   <div class="utilities">${btn('languages',I('Globe',19)+'<span>'+lang.toUpperCase()+'</span>','lang-switch','','aria-label="Sprache"')}
   ${ib('help','CircleHelp','Spielregeln')}</div>
 </div></header>
 <main class="entry-page"><div class="entry-art" aria-hidden="true">${hero}</div>
   <section class="entry-box">
    <span class="sticker">${I('Gamepad2',18)} M365.FM</span>
    <h1 class="headline">Anmelden</h1>
    ${trial?'<div class="studio-tease"><b>Probeduell</b><p>Leihdeck · Keine Kosten oder Belohnungen</p></div>':''}
    ${key===YOUTUBE?`<div class="studio-tease"><b dir="ltr">Captain Replay · M365 Show</b><p>${showQuest}</p></div>`:''}
    ${help?`<aside class="login-help" role="status"><p><span>${help}</span>${data.loginProblem?' <small dir="ltr">MR-05</small>':''}</p>
      <div>${data.loginProblem?btn('checkLogin',I('RefreshCw',16)+'<span>Erneut prüfen</span>','small-link'):''}
      ${btn('copyGame',I('Copy',16)+'<span>Link kopieren</span>','small-link')}</div></aside>`:
     '<p>Zum Spielen ist eine Anmeldung erforderlich. Deine Sammlung bleibt mit deinem M365.FM-Konto verbunden.</p>'}
    <div class="entry-links">${allowed.map(k=>{
      const [name,image]=providers[k];
      return `<a class="login-choice auth-${k}" href="${esc(loginLink(k))}">
        <b aria-hidden="true">${image}</b><span>${esc(tr('Weiter mit {0}',name))}</span>${I('ArrowRight',20,'flip')}</a>`;
    }).join('')||'<p>Die Anmeldung ist nur auf der Live-Seite verfügbar.</p>'}</div>
    <a class="entry-back" href="${home(lang)}">${I('ChevronLeft',17,'flip')}<span>Zurück</span></a>
   </section>
 </main>`;
}
