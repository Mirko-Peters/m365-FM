import {evidence,verify} from './con.js';
import {icon as I} from './icons.js';
import {tr,lang,LANGS,game,home} from './lang.js';
import {btn,ib,tag,card,coin,portrait,sprite,itemCard,trainingCard,styleT,foil,title,esc,fmt,stamp,logo,xp} from './view.js';
import {TOPICS,T,lookup,level,XP_MARKS,available,SKILLS,PATHS,TICKET,PRODUCT_PRICE,odds,TACTICS,prizes,STAFF} from './world.js';
import {achievements,projects,metrics,isMvp} from './goals.js';
import {SPECIALS,EVENT,NETWORK} from './specials.js';
import {medal,insignia} from './screens.js';

const ext=(url,title)=>`<a class="small-link" target="_blank" rel="noopener noreferrer" href="${esc(url)}"><span>${esc(title)}</span>${I('ExternalLink',15)}</a>`;
const section=(name,body)=>`<section class="info-section"><h3>${name}</h3>${body}</section>`;
function shell(heading,body,size=''){
 return `<div class="dialog-body ${size}"><div class="modal-head"><h2 id="modal-heading">${heading}</h2>${ib('dismiss','X','Schließen','round-mini','',22)}</div>${body}</div>`;
}
const rows=(s,db,ids,action,options={})=>`<div class="list-rows">${ids.map((id,i)=>{
 const c=s.cards[id], info=lookup(db,id,c.topic);
 return btn(action,portrait(info,'mini-pic')+'<span><b class="user-text">'+esc(info.name)+'</b><small>'+tr('Stufe')+' '+level(c.xp)+' · '+T[c.topic].name+'</small></span>'+(options.extra?.(c,id)||I('ChevronRight',18)),'list-row',options.index?i:id,options.disabled?.(c,id)?'disabled':'');
}).join('')}</div>`;
function skillTree(c){
 const can=available(c);
 return `<div class="skill-area">
    <div class="mini-heading"><h3>Talentbaum</h3><span class="pt-count ${can?'ready':''}">${I('Network',16)} <span>Talentpunkte</span> ${can}</span></div>
    <div class="branches">${PATHS.map((path,i)=>`<div class="branch" style="--tone:${path.color}">
      <strong>${I(path.icon,19)}<span>${path.name}</span></strong>
      ${SKILLS.filter(k=>k.branch===i).map(k=>{
         const active=c.skills.includes(k.id),ok=!active&&can>0&&(k.requires===null||c.skills.includes(SKILLS[k.requires].id));
         return btn('skill',I(active?'Check':ok?'Plus':'Lock',15)+'<b>'+k.name+'</b><small>'+k.text+'</small>','node '+(active?'active':ok?'can':''),k.id,ok?'':'disabled');
      }).join('')}
     </div>`).join('')}</div>
    <div class="talent-foot"><span>${I('Gem',16)} <span>Stufe 5 bringt Holo und +1 Stärke.</span></span>${c.skills.length?btn('respec',I('RotateCcw',14)+'<span>Neu verteilen</span>','small-link'):''}</div>
   </div>`;
}
function detail({s,db},id){
 const c=s.cards[id],p=lookup(db,id,c?.topic),busy=!!(s.pack||s.room||s.battle||s.report);
 const spec=SPECIALS[id];
 const inTeam=s.squad.includes(id);
 const gear=c&&T[c.gear],canTrain=c&&c.xp<100&&s.training>0&&!busy;
 const pInfo=p.kind==='mvp'?p.archived?`<p>Diese Karte ist im Archiv. Du kannst sie weiter einsetzen und trainieren. Sie erscheint in keinem Booster mehr.</p>`:
 `<div class="profile-info"><b>${esc(p.region)}</b><span>${esc(p.fields.join(' · '))}</span>
   ${ext('https://mvp.microsoft.com/'+(lang==='de'?'de-DE':'en-US')+'/mvp/profile/'+id,'Microsoft-Profil')}
   <small>Spielwerte sind fiktiv.</small></div>`:spec?`<div class="profile-info"><strong>${spec.edition}</strong><b>${spec.power}</b><span>${spec.hint}</span>${spec.sessions?btn('proof',I('CalendarClock',17)+'<span>Zur Session</span>','small-link',id):''}</div>`:
   `<p>${p.sheet==='pets'?'Dieser Sidekick bekommt bei mindestens zwei Boostpunkten zusätzlich +2 Stärke.':'Spezialist mit 5 Basisstärke und Fachbonus im eigenen Themengebiet.'}</p>`;
 const left=`<div class="detail-left">${card(db,s,id,{action:'artZoom',hint:false})}${pInfo}</div>`;
 if(!c){
  const wanted=s.wish?.id===id;
  return shell(esc(p.name),`<div class="detail-view locked-detail">${left}<div><h3>${wanted?'Dein Wunsch-MVP':'Noch nicht gesammelt'}</h3>
   <div class="tag-list">${p.topics.map(t=>tag(t)).join('')}</div><p>Wähle ein Profil. Nach fünf Duellen gehört der nächste MVP-Treffer im Duellbooster dieser Person.</p>
   <p>Ein Wechsel startet die fünf Duelle von vorn.</p>${!busy?btn('wish',I('Heart',19,wanted?'fill':'')+'<span>'+(wanted?'Wunsch entfernen':'Als Wunsch wählen')+'</span>','btn primary',wanted?'':id):''}
  </div></div>`,'medium');
 }
 const actions=busy?'':`<div class="char-actions">
   ${inTeam?'<span class="equipped">'+I('Check',18)+'<span>Im Team</span></span>':btn('swap',I('UsersRound',18)+'<span>Ins Team</span>','btn primary',id)}
   ${btn('equipList',I(gear?.icon||'Plus',18)+'<span>'+(gear?gear.product:'Produkt ausrüsten')+'</span>','btn',id)}
  </div>`;
 return shell(esc(p.name),`<div class="detail-view">${left}
   <div class="detail-right">
    <div class="tag-list">${p.topics.map(t=>tag(t)).join('')}</div>
    <p class="source-row">${c.pack?'<span>Booster</span> #'+c.pack+' · '+T[c.origin].name:spec?.edition||''} · <span>Edition</span> ${esc(c.stamp)}</p>
    <div class="xp-block"><div><div class="xp-label"><b><span>Stufe</span> ${level(c.xp)}</b><span><bdi dir="ltr">${c.xp} / ${XP_MARKS[level(c.xp)]||100}</bdi> <span>EP</span></span></div>${xp(c)}</div>
     ${!busy?btn('train',I('GraduationCap',17)+' <span>+10 EP</span> · '+s.training,'training-btn',id,(canTrain?'':'disabled ' )+'title="Training"'):''}</div>
    ${actions}${busy?'<p>Du kannst dein Team zwischen den Duellen und nach der Boosteransicht anpassen.</p>':skillTree(c)}
   </div></div>`,'wide');
}
function product({s,db},id){
 const t=T[id],grade=s.items[id]||0,price=PRODUCT_PRICE[grade];
 const owner=Object.keys(s.cards).find(k=>s.cards[k].gear===id);
 const editable=s.starter&&!s.battle&&!s.pack&&!s.room&&!s.report;
 return shell(t.product,`<div class="detail-view item-detail">
   <div class="detail-left">${itemCard(s,id)}</div>
   <div><h3><span>Stufe</span> <bdi dir="ltr">${grade} / 3</bdi></h3>
   <p>+1 Stärke je Stufe. Je ein weiterer Punkt, wenn das Thema zur Karte oder zum Auftrag passt.</p>${tag(id)}
   ${owner?'<p><span>Ausgerüstet von</span> <b class="user-text">'+esc(lookup(db,owner,s.cards[owner].topic).name)+'</b></p>':''}
   ${editable?`<div class="stack-actions">
      ${grade?btn('equipTo',I('Package',18)+'<span>Ausrüsten</span>','btn',id):''}
      ${price?btn('buyProduct','<span>'+(grade?'Upgrade':'Kaufen')+'</span> · '+coin(price),'btn primary',id,price>s.credits?'disabled':''):''}</div>
      ${price>s.credits?'<small>Dir fehlen noch Credits. Spiele ein Duell.</small>':''}`:!s.starter?btn('nav','Starter wählen','btn primary','game'):''}
   </div></div>`,'medium');
}
function help(){
 return `<div class="rules">
   ${section('1. Team aufbauen','<p>Wähle deinen ersten Booster. Er enthält einen Microsoft MVP, zwei Spezialisten, ein Produkt und ein Training. Danach bekommst du ein zufälliges Bonuspack.</p>')}
   ${section('2. Drei Aufträge','<p>Vier Karten bilden ein Team. Spiele pro Auftrag eine andere Karte. Die höhere Stärke gewinnt den Auftrag. Bei gleich vielen Aufträgen entscheidet die Gesamtstärke.</p><p>Passendes Fachgebiet +3. Verteile fünf Energiepunkte auf drei Aufträge. Jeder Boostpunkt bringt +1 Stärke.</p>')}
   ${section('3. Taktik wählen','<div class="rule-tactics">'+TACTICS.map(t=>'<span style="color:'+t.color+'">'+I(t.icon,19)+'<b>'+t.name+'</b><small>'+t.tip+'</small></span>').join('')+'</div><p>Ein erfolgreicher Konter bringt +3. Beide Firmen wählen verdeckt.</p>')}
   ${section('4. Belohnung sichern',`<p>Jedes beendete Duell bringt fünf Karten. Bei einem Sieg wählst du eines von drei Themen. Gegen Menschen gibt es dreifache Credits und Erfahrung.</p>
    <table><thead><tr><th></th><th>Sieg</th><th>Remis</th><th>Niederlage</th></tr></thead><tbody>${['cpu','room'].map(m=>'<tr><th>'+(m==='cpu'?'Computer':'PvP')+'</th>'+['win','draw','loss'].map(o=>{const p=prizes(m,o);return '<td>'+coin(p.credits,16)+'<br>'+p.xp+' '+tr('EP')+'</td>';}).join('')+'</tr>').join('')}</tbody></table>
    <p>Jede eingesetzte Karte erhält Erfahrung. Mit jeder neuen Stufe kommt ein Talentpunkt dazu. Stufe 5 bringt Holo und +1 Stärke.</p>`)}
   ${section('5. Seltene Karten','<p>20 % MVP-Chance in normalen Boostern, 40 % nach Duellen gegen Menschen. Nach vier Boostern ohne MVP ist der nächste Treffer garantiert.</p><p>Doppelte Teamkarten erhalten bis zu 10 EP. Doppelte Produkte steigen eine Stufe auf. Für Karten auf Höchststufe bekommst du Credits.</p>')}
   ${section('6. Großprojekte','<p>Spiele Karten aus verschiedenen Boostern im selben Duell. Die Herkunft findest du auf der Karte. Alle Großprojekte laufen gleichzeitig und bringen je 30 Credits.</p>')}
 </div>`;
}
function account(ctx){
 const {s,data}=ctx;
 const login=`<p>Als Gast bleibt deine Firma auf diesem Gerät. Mit einem M365.FM-Konto spielst du auf mehreren Geräten weiter.</p>
   <p class="fine">Beim ersten Login übernimmt ein neues Konto den Gastspielstand. Hat das Konto bereits eine Firma, wird sie geladen.</p>
   <div class="stack-actions">${data.providers.map(p=>`<a class="login-choice" href="https://api-dub.m365.fm/auth/login/${p}?return=${encodeURIComponent('https://mvpgame.m365.fm'+game(lang))}">
     <b class="provider ${p}">${({google:'G',linkedin:'in',github:'GH',microsoft:'M'})[p]}</b>
     <span>${tr('Weiter mit {0}',({google:'Google',linkedin:'LinkedIn',github:'GitHub',microsoft:'Microsoft'})[p])}</span>${I('ChevronRight',17)}</a>`).join('')}
    ${!data.providers.length?'<p>Die Anmeldung ist nur auf der Live-Seite verfügbar.</p>':''}</div>`;
 const loggedIn=`<h3 class="user-text">${esc(data.member)}</h3><p>Deine Firma ist mit M365.FM verbunden.</p>${btn('logout',I('LogOut')+'<span>Bei M365.FM abmelden</span>','btn')}`;
 return shell('Konto',`<div class="account ${data.member?'signed':''}">${data.member?loggedIn:login}
   <hr><div class="account-links">${btn('languages',I('Globe',17)+'<span>Sprache</span>','small-link')}
   ${btn('reduce',I('Sparkles',17)+'<span>'+(ctx.ui.reduced?'Animationen einschalten':'Animationen reduzieren')+'</span>','small-link','','aria-pressed="'+ctx.ui.reduced+'"')}
   ${btn('privacy','Datenschutz','small-link')}${s.starter||data.proofs?.length||s.wish?btn('reset','Spielstand löschen','small-link red'):''}</div></div>`);
}

export function dialog(ctx,m){
 const {s,db,ui,data}=ctx;
 const {key:k,id}=m, c=s.cards[id];
 switch(k){
 case 'languages':return shell('Sprache',`<div class="langs">${Object.entries(LANGS).map(([l,name])=>`<a translate="no" lang="${l}" class="language ${l===lang?'active':''}" href="${game(l)}${location.hash.startsWith('#join=')?'#join='+encodeURIComponent(location.hash.slice(6)):''}">${name}${l===lang?I('Check',18):''}</a>`).join('')}</div>`);
 case 'themes':return shell('Alle Themen',`<div class="themes-grid">${TOPICS.map((t,i)=>btn('pickTheme',foil(t),'mini-foil '+(i===ui.topic?'selected':''),i,'aria-label="'+t.name+'"')).join('')}</div>`,'wide');
 case 'account':return account(ctx);
 case 'help':case 'duelHelp':return shell('Spielregeln',help(),'medium');
 case 'proof':return shell(SPECIALS[id].edition,evidence(ctx,m),'medium');
 case 'verify':return shell('Kennung prüfen',verify(),'medium');
 case 'company':return shell('Firma umbenennen',`<form data-form="rename" class="form"><label for="company">Firmenname</label>
    <input autofocus id="company" name="name" maxlength="24" minlength="2" required value="${esc(s.company)}">
    <button type="submit" class="btn primary">Speichern</button></form>`);
 case 'detail':return detail(ctx,id);
 case 'artZoom':return shell(esc(lookup(db,id).name),`<div class="zoomed">${card(db,s,id,{action:'back'})}</div>`);
 case 'item':return product(ctx,id);
 case 'trainingInfo':return shell('Bootcamp','<p>Jedes Training bringt einer Karte deiner Wahl 10 EP. Tippe auf die Karte und wähle das Training.</p>');
 case 'trainList':return shell('Training',`<p><span>Verfügbar</span> · ${s.training} × 10 <span>EP</span></p>`+rows(s,db,Object.keys(s.cards),'detail'));
 case 'swap':return shell('Wen ersetzt du?',`<p><span>Neuzugang</span> · <strong class="user-text">${esc(lookup(db,id,c.topic).name)}</strong></p>`+rows(s,db,s.squad,'swapConfirm',{index:true}));
 case 'equipList':{
   const items=Object.keys(s.items);
   return shell('Produkt ausrüsten',`<p>Ein Produkt kann jeweils nur eine Karte verstärken. Du kannst es kostenlos wechseln.</p><div class="list-rows">${items.map(t=>{
     const held=Object.keys(s.cards).find(cid=>s.cards[cid].gear===t);
     return btn('equip',sprite('gear',T[t].art,'mini-pic')+'<span><b>'+T[t].product+'</b><small>'+tr('Stufe')+' '+s.items[t]+(held?' · '+esc(lookup(db,held).name):'')+'</small></span>'+I(c.gear===t?'Check':'ArrowLeftRight',18),'list-row',t);
   }).join('')}</div><div class="btn-row">${c.gear?btn('equip','Ablegen','btn',''):''}${btn('nav','Zum Shop','btn','shop')}</div>`);
 }
 case 'equipTo':return shell(T[id].product, '<p>Wem gibst du dieses Produkt?</p>'+rows(s,db,Object.keys(s.cards),'assign'));
 case 'packInfo':return shell(T[id].name,`<div class="detail-view item-detail"><div class="detail-left"><div class="detail-foil">${foil(T[id])}</div></div><div>
    <h3>${odds(s,'shop')} % <span>MVP-Chance</span></h3>
    <p>Fünf Karten mit zwei Spezialisten, einem Produkt, einem Training und einer Überraschung.</p>
    <p><span>Booster ohne MVP</span> · <bdi dir="ltr">${s.pity} / 4</bdi></p>
    ${!s.starter?btn('nav','Starter wählen','btn primary','game'):btn('buyPack','<span>Kaufen</span> · '+coin(TICKET),'btn primary',id,(!s.inbox.length&&!s.pack&&!s.battle&&!s.room&&s.credits>=TICKET)?'':'disabled')}
    ${s.starter&&s.credits<TICKET?'<small>Dir fehlen noch Credits. Spiele ein Duell.</small>':''}
   </div></div>`,'medium');
 case 'stats':return shell('Deine Firma',`<div class="company-stats">${[['Duelle',s.duels],['Siege',s.wins],['Remis',s.draws],['Beste Serie',s.best],['PvP',s.human],['Booster',s.packs],['Großprojekte',Object.keys(s.projects).length],['Abzeichen',Object.keys(s.badges).length]]
    .map(([key,n])=>'<span><span>'+key+'</span><b>'+fmt(n)+'</b></span>').join('')}</div><p><span>Booster ohne MVP</span> · <bdi dir="ltr">${s.pity} / 4</bdi></p><p>Nach vier Boostern ohne MVP ist die nächste seltene Karte garantiert.</p>`);
 case 'badge':{
   const a=achievements.find(e=>e.id===id);
   if(!a)return '';
   const value=s.badges[id]?a.n:metrics(s,db)[a.stat]||0;
   return shell(a.name,`<div class="badge-detail ${s.badges[id]?'':'unearned'}">${insignia(a,'display')}<h3>${a.tip}</h3>
    <span dir="ltr">${value} / ${a.n}</span>${s.badges[id]?'<b class="equipped">'+I('Check')+'<span>Gesammelt</span></b>':''}
    ${s.badges[id]&&!s.pack&&!s.report&&!s.battle&&!s.room?btn('emblem',I('Award',20)+'<span>'+(s.emblem===id?'Abzeichen ablegen':'Als Firmenabzeichen zeigen')+'</span>','btn primary',s.emblem===id?'':id):''}</div>`);
 }
 case 'pvp':return shell('Gegen Spieler',`<p>Beide Firmen erhalten dreifache Credits und Erfahrung sowie 40 % MVP-Chance.</p>
  <div class="stack-actions">${btn('host',I('Globe',21)+'<span>Privaten Raum erstellen</span>','btn primary big')}
   ${btn('join',I('LogIn')+'<span>Mit Code beitreten</span>','btn')}
   ${btn('local',I('UsersRound')+'<span>An einem Gerät spielen</span>','btn')}
  </div><p class="fine">An einem Gerät spielen beide mit dem gleichen Team. Die Belohnung geht an die aktive Firma.</p>`);
 case 'join':return shell('Mit Code beitreten',`<form data-form="join" class="form"><label for="join">Raumcode</label>
   <input id="join" name="code" class="code" autocomplete="off" placeholder="ABC234" autofocus maxlength="6" minlength="6" required value="${esc(id||'')}">
   <button type="submit" class="btn primary">Beitreten</button></form>`);
 case 'opponent':{
   const b=s.battle,i=b.mode==='local'&&b.handover?0:1-b.side;
   return shell(esc(b.teams[i].name),`<div class="squad-grid">${b.teams[i].cards.map((f,n)=>card(db,s,f.id,{f,hint:false,action:'inspectOpp',value:n})).join('')}</div>`,'wide');
 }
 case 'inspectOpp':
 case 'inspect':{
  const b=s.battle,which=k==='inspect'?Number(id):b.mode==='local'&&b.handover?0:1-b.side;
  const f=b.teams[which].cards[k==='inspect'?b.rounds.at(-1).moves[which].slot:Number(id)];
  return shell(esc(lookup(db,f.id).name),`<div class="inspect"><div>${card(db,s,f.id,{f,hint:false,action:'dismiss'})}</div>
    <div class="tag-list">${f.topics.map(t=>tag(t)).join('')}</div>
    <p><span>Basis</span> ${f.base}${f.gear?' · '+T[f.gear].product+' +'+f.grade:''}</p>
    ${f.skills.map(k=>'<div class="node active">'+SKILLS.find(x=>x.id===k).text+'</div>').join('')}</div>`);
 }
 case 'leave':return shell('Duell verlassen?',`<p>Abgebrochene Duelle bringen keine Belohnung. Deine Karten bleiben erhalten.</p><div class="btn-row">${btn('dismiss','Weiterspielen','btn primary')}${btn('leaveConfirm','Verlassen','btn')}</div>`);
 case 'reset':return shell('Spielstand löschen?',`<p>Du verlierst alle Karten, Talente, Erfolge und Eventbestätigungen. Diese Aktion ist endgültig.</p><div class="btn-row">${btn('dismiss','Abbrechen','btn')}${btn('resetConfirm','Endgültig löschen','btn danger')}</div>`);
 case 'privacy':return shell('Datenschutz',`<div class="rules">
   <p>Deine Firma, Karten und Duelle liegen in Cloudflare D1. Gäste erhalten ein zufälliges Sitzungscookie. Gastspielstände werden nach 30 Tagen ohne Spielaktion gelöscht.</p>
   <p>Mit Login wird die Sammlung mit deinem M365.FM-Konto verknüpft. Im Privatduell sieht die andere Firma deinen Firmennamen und dein Team. Abgeschlossene Räume verfallen nach sieben Tagen.</p>
   <p>Die Sonderkartenprüfung speichert eine persönliche Kennung und die Bestätigung. Beim freiwilligen Session-Abgleich verwenden wir die bestätigte E-Mail und speichern geschützte Prüfsummen für bis zu 180 Tage nach der Session. Das Spiel liest weder Chats noch Kontaktlisten. Den Spielstand kannst du im Konto löschen.</p>
   <p>Ton, Bewegung und markierte Projekte werden in diesem Browser gespeichert.</p>${ext('https://www.m365.fm/datenschutz/','Datenschutz bei M365.FM')}</div>`);
 case 'about':return shell('Daten & Quellen',`<div class="rules">
   <p>MVP Rush ist ein unabhängiges Fan-Spiel von M365.FM. Microsoft und die dargestellten Personen sind keine Sponsoren des Spiels.</p>
   <p><b>${fmt(db.size)} <span>Profile</span> · ${stamp(db.date)}</b></p>
   <p>Name, Region, Fachgebiete und verfügbare Profilbilder stammen aus der öffentlichen Microsoft-MVP-Suche. Aktualisierung monatlich. Spielwerte und Talente sind frei erfunden.</p>
   ${ext('https://mvp.microsoft.com/'+(lang==='de'?'de-DE':'en-US')+'/search?target=Profile&program=MVP','Microsoft MVP')}
   <p>Ist ein Profil nicht mehr gelistet, bleibt die gewonnene Edition im privaten Archiv. Das allein sagt nichts über den Grund des Wegfalls aus.</p>
   ${ext('https://www.m365.fm/impressum/','Korrektur oder Entfernung')}
   <div class="legal-links">${['Bangers','Barlow-Condensed','Nunito-Sans','Lucide','MediaPipe','cairo','heebo','russo-one','noto-sans-jp','noto-sans-kr'].map(x=>ext('/licenses/'+x+'.txt',x)).join('')}</div></div>`);
 case 'motion':return shell('Bewegung',btn('reduce','Animationen umschalten','btn'));
 default:return '';
 }
}
