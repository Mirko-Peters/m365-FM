import {icon as I} from './icons.js';
import {tr,lang} from './lang.js';
import {PATHS} from './world.js';
import {LENGTHS,limits,bonusCards} from './format.js';
import {companyLevel,RANKS,leagueCost,seats,quote,selected,floors,dailyPrize,departments,researchHints,canStake,STAKES,quotePitch,strategy} from './firm.js';
import {btn,coin,title,esc,fmt} from './view.js';
export const QUALITY=['Standard','Silber','Gold'];
const LABELS=['Zentrale','Akademie','Finanzen'];
const ICONS=['House','GraduationCap','Wallet'];
const bar=(n,max)=>`<span class="mini-progress"><i style="width:${100*Math.min(n/max,1)}%"></i></span>`;
export function career(s){
 const o=s.office,d=s.daily;
 return `<div class="career">
 ${btn('nav',`<span class="office-pic office-${floors(o.hq)}"></span><span><b>Büro</b> <small><span>Stufe</span> ${o.hq}</small></span>`,'quick-office','office')}
 ${btn('leagues',I('Trophy',24)+`<span><b><span>Liga</span> ${selected(s)}</b> <small>${companyLevel(s)>selected(s)?'<span class="league-unlocked">'+I('ChevronUp',14)+' <span>Liga</span> '+companyLevel(s)+'</span>':fmt(s.rep)+' <span>Ruf</span>'}</small></span>`,'quick-office')}
 ${btn('nav',I('SquareStack',25)+`<span><b>Deck</b> <small>${s.kit.item.length} <span>Items</span> · ${s.kit.block.length} <span>Blocks</span></small></span>`,'quick-office','rack')}
 ${btn('nav',I('CalendarClock',24)+`<span><b>Tagesbonus</b> <small>+${coin(d?.credits||0,15)} · <span>Tag</span> ${d?.streak||1}</small></span>`,'quick-office','office')}
 </div>`;
}
function daily(s){
 const n=s.daily?.streak||1;
 return `<section class="daily-box pane">
  <div class="minor-row"><h3>${I('CalendarClock',23)} <span>Tagesbonus</span></h3><b>${n} ×</b></div>
  <p>Einmal pro UTC-Tag beim Einloggen. Nach sieben Tagen beginnt die Reihe von vorn.</p>
  <div class="bonus-sequence">${Array.from({length:7},(_,i)=>{
   const done=i<(n-1)%7,current=i===(n-1)%7;
   return `<div class="day ${done?'claimed':current?'today':''}"><small>${current?tr('Heute'):tr('Tag')+' '+(i+1)}</small>${coin(dailyPrize(i+1),17)}${I(done||current?'Check':'Lock',14)}</div>`;
  }).join('')}</div>
 </section>`;
}
function upgrade(s,id,index){
 const o=s.office,q=quote(s,id),i=q.branch,path=PATHS[i];
 const active=i>=0&&o.focus===i;
 const label=path?path.name:LABELS[index];
 const summary=path?`<b>+${q.lv}</b> <span>${researchHints[i]}</span>`:
 [`<b>+${(o.hq-1)*3}</b> <span>Credits je drei Aufträge</span> · ${seats(o)} <span>Deckplätze je Typ</span>`,
 `<b>+${o.academy*10} %</b> <span>EP pro Karte</span>`,
 `<b>−${o.finance*4} %</b> <span>Honorare</span>`][index];
 const benefit=path?'+1':index===0?'+3 C'+([2,4,7].includes(q.lv+1)?' · +1 '+tr('Deckplatz'):''):index===1?'+10 %':'−4 %';
 return `<article class="dept pane ${active?'active':''}" style="--tint:${path?.color||['#5bd8ff','#cda0ff','#ffdc51'][index]}">
  <h3>${I(path?.icon||ICONS[index],22)} <span>${label}</span> <small>${q.lv} / ${q.max}</small></h3>
  ${bar(q.lv,q.max)}<p>${summary}</p>
  <div class="minor-row">
  ${q.lv===q.max?'<b>'+I('Check',18)+' <span>Maximal</span></b>':btn('build',I(q.have<q.need?'Lock':'ChevronUp',17)+'<span>'+benefit+'</span>'+coin(q.cost,17),'btn upgrade',id,q.ready?'':'disabled')}
  ${path&&q.lv?btn('focus',I(active?'Check':'Target',17)+'<span>'+(active?'Aktiv':'Aktivieren')+'</span>','small-link',i,active?'disabled':''):''}
  </div>
  ${q.need>q.have?`<small>${I('Lock',15)} <span>${id==='hq'?'Firmenstufe':'Zentrale'}</span> ${q.need}</small>`:''}
 </article>`;
}
export function office({s}){
 const o=s.office,lv=companyLevel(s),q=strategy(o,selected(s));
 return `<section class="page firm-page">
  <div class="page-title">${title('Dein Büro')}${btn('nav',I('ArrowLeft',18)+'<span>Zur Firma</span>','btn','game')}</div>
  <div class="headquarters pane">
   <div class="office-pic office-${floors(o.hq)}"><span class="sticker"><span>Zentrale</span> ${o.hq} / 10</span></div>
   <div class="firm-rank"><div><span class="sticker"><span>Firmenstufe</span> ${lv} / 10</span>
     <h2 class="user-text">${esc(s.company)}</h2>
     <b>${I('Trophy',17)} ${fmt(s.rep)} ${lv<10?'/ '+fmt(RANKS[lv]):''} <span>Ruf</span></b>
     ${bar(s.rep-(RANKS[lv-1]||0),lv===10?1:RANKS[lv]-RANKS[lv-1])}
     <p>${lv===10?tr('Maximal'):tr('Noch {0} Ruf bis zur nächsten Liga.',RANKS[lv]-s.rep)}</p>
   </div><div class="btn-row">
    ${btn('leagues',I('Trophy',18)+'<span>Liga wählen</span>','btn primary')}
    ${btn('nav',I('UsersRound',18)+'<span>Allianz</span>','small-link','alliance')}
    ${btn('nav',I('Layers',18)+'<span>Dein Deck</span>','btn','rack')}
   </div></div>
  </div>
  <div class="departments">${departments.map((id,i)=>upgrade(s,id,i)).join('')}</div>
  <div class="section-title"><h2>Forschung</h2>${q?`<span class="sticker">${I(PATHS[q.branch].icon,17)}<span>${PATHS[q.branch].name}</span> +${q.n}</span>`:''}</div>
  <p class="muted-copy">Ein Schwerpunkt gilt für alle Karten. Ausbauen aktiviert ihn sofort. Ab Liga 5 und 9 steigt das Limit auf +2 und +3.</p>
  <div class="departments">${PATHS.map((_,i)=>upgrade(s,'focus-'+i)).join('')}</div>${daily(s)}${cashbook(s)}
 </section>`;
}
export function leagues(s){
 const lv=companyLevel(s);
 return `<p><span>Firmenstufe</span> ${lv} · ${s.rep} <span>Ruf</span></p>
 <p><strong>3 <span>Aufträge</span></strong> · <span>Pro Sieg, Remis oder Niederlage erhältst du 3, 2 oder 1 Ruf. Gegen Menschen zählt der Ruf doppelt.</span></p>
 <p>Die Liga begrenzt Karten, Produkte und Talente. Im Duell gilt die niedrigere Auswahl.</p>
 <div class="league-grid">${RANKS.map((n,i)=>btn('division',I(lv<=i?'Lock':selected(s)===i+1?'Check':'Swords',20)+
 `<b><span>Liga</span> ${i+1}</b><small>${n} <span>Ruf</span></small>${coin(leagueCost(i+1),16)}`,
 'league '+(selected(s)===i+1?'chosen':''),i+1,lv<=i?'disabled':'')).join('')}</div>
 <p>Der Preis ist die Vorbereitung für ein Duell. Liga 1 bleibt kostenlos.</p>`;
}
export function pitch(s,ui,mode='cpu'){
 const joining=mode==='join',room=mode!=='cpu',plan=joining?ui.offer:null;
 const level=plan?.league||selected(s),stake=joining?plan.stake:room?ui.stake||0:0;
 const length=(joining?plan.length:ui.length)||3,extras=bonusCards(length);
 const q=quotePitch(s,room?'room':'cpu',level,stake,length),possible=canStake(s,level,stake);
 const {silver,gold}=limits(length);
 return `<div class="pitch">
  ${joining?`<h3 class="user-text">${esc(plan.name)}</h3>`:''}
  <div class="minor-row"><span class="sticker">${I(room?'UsersRound':'Monitor',18)}<span>Liga</span> ${level}</span>
   ${!joining?btn('leagues',I('Trophy',17)+'<span>Liga wählen</span>','small-link'):''}${coin(s.credits)}</div>
  <div class="pitch-columns ${mode==='room'?'split':''}"><div>
  <div class="pitch-format">
    <div class="pitch-label"><b>Duelllänge</b><strong><bdi dir="ltr">${length}</bdi> <span>Aufträge</span></strong></div>
    ${joining?'':'<div class="length-menu" role="group" aria-label="Duelllänge" dir="ltr">'+LENGTHS.map(n=>btn('length',String(n),'option '+(n===length?'chosen':''),n,'aria-pressed="'+(n===length)+'"')).join('')+'</div>'}
    <div class="length-prize">${I('PackageOpen',21)}
     <b><bdi dir="ltr">${8+extras}–${10+extras}</bdi> <span>Karten</span></b>
     <span><strong class="quality q-1">Silber</strong> ${silver} · <strong class="quality q-2">Gold</strong> ${gold} <span>Punkte</span></span>
    </div>
    <p>${length===3?'Du teilst deine Energie auf drei Aufträge auf.':'Nach je drei Aufträgen sind Team, Energie und dauerhafte Karten wieder einsatzbereit.'}</p>
   </div>
  ${room?'<p>PvP bringt dreifache Credits und EP sowie bis zu 40 % MVP-Chance vor der Garantie.</p>':''}
  ${mode==='room'?`<b>Einsatz</b><div class="stake-menu">${STAKES.map(n=>btn('stake',coin(n,16),'option '+(n===stake?'chosen':''),n,'aria-pressed="'+(n===stake)+'" '+(canStake(s,level,n)?'':'disabled'))).join('')}</div>
   <p>Optional ab Liga 2 und zwei Duellen. Riskiere höchstens ein Viertel deines Guthabens nach Vorbereitung.</p>`:''}
  </div><div>
  <dl class="balance">
    <dt>Vorbereitung</dt><dd>−${coin(q.prep,16)}</dd>
    ${room?`<dt>Einsatz</dt><dd>−${coin(stake,16)}</dd>`:''}
    <dt>Honorare</dt><dd>−${q.max===q.min?'':q.min+' … '}${coin(q.max,16)}</dd>
    <dt>Auszahlung bei Sieg</dt><dd>+${coin(q.gross,16)}</dd>
    <dt>Gewinn bei Sieg</dt><dd>+${q.max===q.min?'':(q.net+q.min-q.max)+' … '}${coin(q.net,16)}</dd>
  </dl>
  <p>Nur Spielcredits. Kein Kauf, Verkauf oder Auszahlen.</p>
  ${stake?'<p>Beide zahlen den Einsatz. Wer gewinnt, bekommt den Topf. Bei Remis gibt es den Einsatz zurück.</p>':''}
  ${possible?'':`<p class="warning">${level>companyLevel(s)?'Diese Liga ist noch gesperrt.':'Einsatz oder Vorbereitung zu hoch.'}</p>`}
  <div class="stack-actions">
    ${btn(joining?'accept':room?'host':'cpu',I(room?'Globe':'Swords',20)+'<span>'+(joining?'Duell annehmen':room?'Raum erstellen':'Pitch starten')+'</span>','btn primary big','',possible?'':'disabled')}
    ${mode==='room'?btn('join',I('LogIn',20)+'<span>Mit Code beitreten</span>','btn'):''}
  </div></div></div>
 </div>`;
}
export function ledger(p){
 if(!p.stars)return '';
 const r=p.stars;
 return `<div class="ledger">
  <p>${I('Trophy',16)} <span>Liga</span> ${p.league} · +${p.rep} <span>Ruf</span> ${p.afterLevel>p.beforeLevel?' · <strong><span>Firmenstufe</span> ↑ '+p.afterLevel+'</strong>':''}</p>
  <p><span>Vorbereitung</span> −${p.prep} · <span>Honorare</span> −${p.fees} ${p.stake?`· <span>Einsatz</span> −${p.stake} · <span>Topf</span> +${p.pot}`:''}
   · <b><span>Netto</span> ${p.net>=0?'+':''}${coin(p.net,17)}</b></p>
  <div class="stars-result"><b>${r.score} <span>Punkte</span></b> · <span>Siege</span> ${r.won} × 2 · <span>Konter</span> ${r.counters} · <span>Kombos</span> ${r.combos} · <span>Blocks</span> ${r.blocks}</div>
  <small><span>Silber</span> ≥ ${limits(p.length||3).silver} · <span>Gold</span> ≥ ${limits(p.length||3).gold} <span>Punkte</span></small>
 </div>`;
}

const reasons={cup:'Monatspokal',alliance:'Wochenauftrag',item:'Item',block:'Block','event-treff':'MVP-Treff','event-con27':'M365Con 2027',daily:'Tagesbonus',duel:'Duell',project:'Großprojekte',duplicate:'Doppelte Karten',pack:'Booster',product:'Produkt',
 shop:'Shop',office:'Büro',prep:'Vorbereitung',stake:'Einsatz',pot:'Topf',wage:'Honorare',refund:'Rückerstattung'};
export const noticeText={cancel:'Raum geschlossen',forfeit:'Duell kampflos gewonnen',left:'Duell abgebrochen',expired:'Duell abgelaufen'};
function cashbook(s){
 const rows=s.cashbook||[];
 if(!rows.length)return '';
 const date=new Intl.DateTimeFormat(lang,{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
 return `<details class="cashbook pane"><summary>${I('Wallet',23)}<strong>Abrechnung</strong>${coin(s.credits,20)}${I('ChevronDown',17)}</summary>
   <div class="transactions">${rows.map(e=>`<div><div><b>${reasons[e.reason]||'Credits'}</b><small>${date.format(e.at*1000)}</small></div>
    <strong class="${e.amount>0?'credit-in':'fee'}" dir="ltr">${e.amount>0?'+':'−'}${fmt(Math.abs(e.amount))}</strong>${coin(e.balance,15)}</div>`).join('')}</div></details>`;
}
