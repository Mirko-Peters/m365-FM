import {lastOf} from './browser.js';
import {relicInfo,relicCard} from './relics.js';
import {COLLECTIBLES} from './collectibles.js';
import {packDetails} from './shop-packs.js';
import {LENGTHS,limits,bonusCards} from './format.js';
import {leagues,pitch} from './enterprise.js';
import {gearArt,GEAR,CATEGORIES,GEAR_LIST,GEAR_EFFECTS,productGroup,documentation} from './products.js';
import {sources} from './product-data.js';
import {LEVELS,isMvp,ROLES,roleOf,roleIDs} from './meeting.js';
import {selected} from './firm.js';
import {quirk} from './quirks.js';
import {shareButtons} from './share.js';
import {ACTIONS,signatureHint} from './tactics.js';
import {JUNK} from './junk.js';
import {afterPurchase,effectDetail,swapAction} from './arsenal.js';
import {evidence,verify,studio,channel} from './con.js';
import {icon as I} from './icons.js';
import {tr,lang,LANGS,game,home} from './lang.js';
import {roleLabel,btn,ib,tag,card,coin,portrait,sprite,itemCard,trainingCard,styleT,foil,title,esc,fmt,stamp,logo,xp} from './view.js';
import {TOPICS,T,lookup,level,fusion,MAX_XP,XP_MARKS,available,SKILLS,PATHS,productPrice,odds,TACTICS,prizes,STAFF} from './world.js';
import {achievements,projects,metrics} from './goals.js';
import {SPECIALS,EVENT,NETWORK,YOUTUBE} from './specials.js';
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
function skillTree(c,ui){
 const can=available(c),i=ui.branch||0,path=PATHS[i];
 return `<div class="skill-area">
    <div class="mini-heading"><h3>Talentbaum</h3><span class="pt-count ${can?'ready':''}">${I('Network',16)} <span>Talentpunkte</span> ${can}</span></div>
    <div class="path-tabs">${PATHS.map((p,j)=>btn('branch',I(p.icon,17)+'<span>'+p.name+'</span><small>'+SKILLS.filter(k=>k.branch===j&&c.skills.includes(k.id)).length+' / 4</small>','option '+(i===j?'chosen':''),j,'style="--tone:'+p.color+'" aria-pressed="'+(i===j)+'"')).join('')}</div>
    <div class="branch trained" style="--tone:${path.color}">
       ${SKILLS.filter(k=>k.branch===i).map(k=>{
         const active=c.skills.includes(k.id),ok=!active&&can>0&&(k.requires===null||c.skills.includes(SKILLS[k.requires].id));
         return btn('skill',I(active?'Check':ok?'Plus':'Lock',15)+'<b>'+k.name+'</b><small>'+k.text+'</small>','node '+(active?'active':ok?'can':''),k.id,ok?'':'disabled');
       }).join('')}
    </div>
    <div class="talent-foot"><span>${I('Gem',16)} <span>Holo ab Stufe 5 (+1), Legende ab Stufe 10 (+2).</span></span>${c.skills.length?btn('respec',I('RotateCcw',14)+'<span>Neu verteilen</span>','small-link'):''}</div>
   </div>`;
}
function roadmap(id,lv,league){
 const role=roleOf(id),r=ROLES[role],steps=isMvp(id);
 return `<section class="roadmap role-${role}">
   <div>${roleLabel(role)}${steps?' <span class="rank-count">'+LEVELS.filter(n=>n<=lv&&n<=league).length+' / 4</span>':''}</div>
   <p>${r.base}</p>
   ${steps?`<ol>${r.abilities.map(([name,desc],k)=>{
     const n=LEVELS[k],status=n>lv?'locked':n>league?'limited':'unlocked';
     return `<li class="${status}"><b dir="ltr">${n}</b><div><strong>${name}</strong><span>${desc}</span></div>${I(status==='unlocked'?'Check':status==='limited'?'Scale':'Lock',15)}</li>`;
   }).join('')}</ol><small>${lv>league?'Deine Liga begrenzt die aktiven Fähigkeiten.':'MVP-Fähigkeiten werden automatisch freigeschaltet.'}</small>`:''}
 </section>`;
}
const ability=id=>`<div class="habit-box"><b>${I('Sparkles',16)} ${esc(tr(quirk(id)[0]))}</b><span>${quirk(id)[1]}</span>${signatureHint(id,tr)?'<small>'+esc(signatureHint(id,tr))+'</small>':''}</div>`;
function detail({s,db,ui},id){
 const c=s.cards[id],p=lookup(db,id,c?.topic),busy=!!(s.pack||s.room||s.battle||s.report);
 const spec=SPECIALS[id];
 const inTeam=s.squad.includes(id);
 const gear=c&&GEAR[c.gear],canTrain=c&&c.xp<MAX_XP&&s.training>0&&!busy;
 const meter=c&&fusion(c),batch=canTrain?Math.min(meter.training,s.training):0;
 const pInfo=p.kind==='mvp'?p.archived?`<p>Diese Karte ist im Archiv. Du kannst sie weiter einsetzen und trainieren. Sie erscheint in keinem Booster mehr.</p>`:
 `<div class="profile-info"><b>${esc(p.region)}</b><span>${esc(p.fields.join(' · '))}</span>
   ${ext('https://mvp.microsoft.com/'+(lang==='de'?'de-DE':'en-US')+'/mvp/profile/'+id,'Microsoft-Profil')}
   <small>Spielwerte sind fiktiv.</small></div>`:spec?`<div class="profile-info"><strong>${spec.edition}</strong><b>${spec.power}</b><span>${spec.hint}</span>${id===YOUTUBE?channel():''}${spec.sessions?btn('proof',I('CalendarClock',17)+'<span>Zur Session</span>','small-link',id):''}</div>`:
   `<p>${p.sheet==='pets'?'Dieser Sidekick bekommt bei mindestens zwei Boostpunkten zusätzlich +2 Stärke.':id.startsWith('x-')?'Zwei Fachgebiete, 4 Basisstärke und +1 mit Qualität.':id.startsWith('a-')?'5 Basisstärke und +2 bei einem Taktikkonter.':'Spezialist mit 5 Basisstärke und Fachbonus im eigenen Themengebiet.'}</p>`;
 const left=`<div class="detail-left">${card(db,s,id,{action:'artZoom',hint:false})}${pInfo}${ability(id)}${p.archived||db.unavailable?.has(id)?'':shareButtons(id)}</div>`;
 if(!c){
  const wanted=s.wish?.id===id;
  return shell(esc(p.name),`<div class="detail-view locked-detail">${left}<div><h3>${wanted?'Dein Wunsch-MVP':'Noch nicht gesammelt'}</h3>${roadmap(id,0,selected(s))}
   <div class="tag-list">${p.topics.map(t=>tag(t)).join('')}</div><p>Wähle ein Profil. Nach fünf Duellen gehört der nächste MVP-Treffer im Duellbooster dieser Person.</p>
   <p>Ein Wechsel startet die fünf Duelle von vorn.</p>${!busy?btn('wish',I('Heart',19,wanted?'fill':'')+'<span>'+(wanted?'Wunsch entfernen':'Als Wunsch wählen')+'</span>','btn primary',wanted?'':id):''}
  </div></div>`,'medium');
 }
 const actions=busy?'':`<div class="char-actions">
   ${inTeam?'<span class="equipped">'+I('Check',18)+'<span>Im Team</span></span>':btn('swap',I('UsersRound',18)+'<span>Ins Team</span>','btn primary',id)}
   ${btn('equipList',I(T[gear?.topic]?.icon||'Plus',18)+'<span>'+(gear?esc(gear.product):'Produkt ausrüsten')+'</span>','btn',id)}
  </div>`;
 return shell(esc(p.name),`<div class="detail-view">${left}
   <div class="detail-right">
    <div class="tag-list">${p.topics.map(t=>tag(t)).join('')}</div>
    <p class="source-row">${c.pack?'<span>Booster</span> #'+c.pack+' · '+T[c.origin].name:spec?.edition||''} · <span>Edition</span> ${esc(c.stamp)}</p>
    <div class="xp-block"><div><div class="xp-label"><b><span>Stufe</span> ${level(c.xp)}</b><span><bdi dir="ltr">${c.xp} / ${XP_MARKS[level(c.xp)]||MAX_XP}</bdi> <span>EP</span></span></div>${xp(c)}</div>
     ${!busy?btn('train',I('GraduationCap',17)+' <span>+10 EP</span> · '+s.training,'training-btn',id,(canTrain?'':'disabled ' )+'title="Training"'):''}</div>
    <div class="fusion-label"><span>${I('Layers',15)} <span>Fusion</span> ${meter.have} / ${meter.target}</span>
    ${batch>1?btn('trainMany',I('GraduationCap',16)+'<span>Training</span> × '+batch,'small-link',id):''}
    ${meter.lv<10?'<small>2 × <span>Stufe</span> '+meter.lv+' → <span>Stufe</span> '+(meter.lv+1)+'</small>':'<b>Maximal</b>'}
    </div>
    ${actions}${roadmap(id,level(c.xp),s.battle?.league||selected(s))}${busy?'<p>Du kannst dein Team zwischen den Duellen und nach der Boosteransicht anpassen.</p>':skillTree(c,ui)}
   </div></div>`,'wide');
}
function product({s,db},id){
 const t=GEAR[id],grade=s.items[id]||0,price=productPrice(id,grade);
 const owner=Object.keys(s.cards).find(k=>s.cards[k].gear===id);
 const editable=s.starter&&!s.battle&&!s.pack&&!s.room&&!s.report&&!s.inbox.length;
 return shell(esc(t.product),`<div class="detail-view item-detail">
   <div class="detail-left">${itemCard(s,id,'',true)}${shareButtons(id)}</div>
   <div><h3><span>Stufe</span> <bdi dir="ltr">${grade} / 10</bdi></h3>
   <p>+1 Stärke je Stufe. Je ein weiterer Punkt, wenn das Thema zur Karte oder zum Auftrag passt.</p>${tag(t.topic)}
   <div class="habit-box"><b>${I('Zap',17)} <span>Lizenz</span> +${t.license}</b><span>${GEAR_EFFECTS[t.effect]}</span></div>
   <p>${ext(documentation(t),CATEGORIES[t.category])}</p>
   ${price?'<p><span>Produktbonus</span> <bdi dir="ltr">+'+grade+' → +'+(grade+1)+'</bdi></p>':'<p>Maximal</p>'}
   <small>Die Liga begrenzt die wirksame Produktstufe.</small>
   ${owner?'<p><span>Ausgerüstet von</span> <b class="user-text">'+esc(lookup(db,owner,s.cards[owner].topic).name)+'</b></p>':''}
   ${editable?`<div class="stack-actions">
      ${grade?btn('equipTo',I('Package',18)+'<span>Ausrüsten</span>','btn',id):''}
      ${price?btn('buyProduct','<span>'+(grade?'Upgrade':'Kaufen')+'</span> · '+coin(price),'btn primary',id,price>s.credits?'disabled':''):''}</div>
      ${afterPurchase(s,price)}`:!s.starter?btn('nav','Starter wählen','btn primary','game'):''}
   </div></div>`,'medium');
}
function help(){
 return `<div class="rules">
   ${section('1. Team aufbauen','<p>Dein Themenbooster enthält einen MVP, zwei Spezialisten, ein Produkt, ein Training und drei Aktionskarten. Der zweite Booster hat ein zufälliges Thema.</p>')}
   ${section('2. Duelllänge','<p>3 bis 18 Aufträge. Längere Duelle bringen mehr Credits und Karten.</p><p>Vier Karten bilden ein Team. Spiele pro Auftrag eine andere Karte. Die höhere Stärke gewinnt den Auftrag. Bei gleich vielen Aufträgen entscheidet die Gesamtstärke.</p><p>Passendes Fachgebiet +3. Verteile fünf Energiepunkte auf drei Aufträge. Jeder Boostpunkt bringt +1 Stärke.</p><p>Nach je drei Aufträgen sind Team, Energie und dauerhafte Karten wieder einsatzbereit.</p>')}
   ${section('3. Taktik wählen','<div class="rule-tactics">'+TACTICS.map(t=>'<span style="color:'+t.color+'">'+I(t.icon,19)+'<b>'+t.name+'</b><small>'+t.tip+'</small></span>').join('')+'</div><p>Ein erfolgreicher Konter bringt +3. Beide Firmen wählen verdeckt.</p><p>Erst Consulting mit Karte und Taktik, dann Item und Boost, zuletzt Block oder Passen. Nach jeder Phase werden beide Züge aufgedeckt. Passen beim Block lädt 1 Energie.</p>')}
   ${section('Meetingraum',`<div class="role-primer">${roleIDs.map(r=>roleLabel(r)+'<span>'+ROLES[r].base+'</span>').join('')}</div>
    <p>Wähle einmal pro Duell den großen Pitch beim Consulting. Beide Firmen decken ihn gleichzeitig auf.</p>
    <p>Die Übergabe gilt nur im nächsten Auftrag für eine andere Karte, auch nach dem Handwechsel.</p>
    <p>Soft Skills wirken einen Auftrag. Hardware bleibt im Raum. Ein neues Gerät ersetzt das vorige.</p>
    <p>Auf Stufe 3, 5, 8 und 10 erhalten MVPs zusätzliche Fähigkeiten. Die Liga begrenzt die aktive Stufe.</p>`)}
   ${section('4. Belohnung sichern',`<p>Ein Sieg im Auftrag zählt zwei Punkte. Konter, Item-Kombo und erfolgreicher Block bringen je einen Punkt.</p>
    <div class="format-help"><table><thead><tr><th>Aufträge</th><th>Karten</th><th>Silber</th><th>Gold</th></tr></thead>
     <tbody>${LENGTHS.map(n=>'<tr><th>'+n+'</th><td><bdi dir="ltr">'+(8+bonusCards(n))+'–'+(10+bonusCards(n))+'</bdi></td><td>'+limits(n).silver+' <span>Punkte</span></td><td>'+limits(n).gold+' <span>Punkte</span></td></tr>').join('')}</tbody>
    </table></div>
    <p><b>3 <span>Aufträge</span></b></p>
    <p>Bei Sieg wählst du aus drei Themen. Die Tabelle zeigt die Basisprämie vor Kosten.</p><table><thead><tr><th></th><th>Sieg</th><th>Remis</th><th>Niederlage</th></tr></thead><tbody>${['cpu','room'].map(m=>'<tr><th>'+(m==='cpu'?'Computer':'PvP')+'</th>'+['win','draw','loss'].map(o=>{const p=prizes(m,o);return '<td>'+coin(p.credits,16)+'<br>'+p.xp+' '+tr('EP')+'</td>';}).join('')+'</tr>').join('')}</tbody></table>
    <p>Zwei Karten derselben Stufe ergeben die nächste Stufe. Je 10 EP zählen wie ein Exemplar. Stufe 10 entspricht 512 Exemplaren und gibt insgesamt neun Talentpunkte.</p>`)}
   ${section('5. Seltene Karten','<p>Im Duellbooster liegt die MVP-Chance bei 10, 15 oder 20 Prozent. Gegen Menschen ist sie doppelt so hoch. Nach vier Boostern ohne MVP ist der nächste Treffer garantiert.</p><p>Doppelte Teamkarten erhalten bis zu 10 EP. Doppelte Produkte steigen eine Stufe auf. Für Karten auf Höchststufe bekommst du Credits.</p>')}
   ${section('6. Großprojekte','<p>Spiele Karten aus verschiedenen Boostern im selben Duell. Die Herkunft findest du auf der Karte. Alle Großprojekte laufen gleichzeitig und bringen je 30 Credits.</p>')}
   ${section('7. Büro und Liga','<p>Mit Ruf steigen Firmenstufe und Liga. Die Liga begrenzt die nutzbare Stufe. Es gelten die zuerst erlernten Talente und die ersten Deckplätze.</p><p>Die Vorbereitung zahlst du vor dem Pitch. Für jeden Einsatz wird nach dem Duell ein Honorar fällig. Beim Abbruch nach dem Start verfällt der Einsatz, nach einer Stunde ohne Gegenzug gewinnt die wartende Firma den Topf.</p>')}
 </div>`;
}
import {reminders} from './reminders.js';
function account(ctx){
 const {s,data}=ctx;
 const loggedIn=`<h3 class="user-text">${esc(data.member)}</h3><p>Deine Firma ist mit M365.FM verbunden.</p>${btn('logout',I('LogOut')+'<span>Bei M365.FM abmelden</span>','btn')}`;
 return shell('Konto',`<div class="account signed">${loggedIn}${reminders()}
   <hr><div class="account-links">${btn('languages',I('Globe',17)+'<span>Sprache</span>','small-link')}
   ${btn('reduce',I('Sparkles',17)+'<span>'+(ctx.ui.reduced?'Animationen einschalten':'Animationen reduzieren')+'</span>','small-link','','aria-pressed="'+ctx.ui.reduced+'"')}
   ${btn('privacy','Datenschutz','small-link')}${s.starter||data.proofs?.length||s.wish?btn('reset','Spielstand löschen','small-link red'):''}</div></div>`);
}

export function dialog(ctx,m){
 const {s,db,ui,data}=ctx;
 const {key:k,id}=m, c=s.cards[id];
 switch(k){
 case 'languages':return shell('Sprache',`<div class="langs">${Object.entries(LANGS).map(([l,name])=>`<a translate="no" lang="${l}" class="language ${l===lang?'active':''}" href="${game(l)}${esc(location.search+location.hash)}">${name}${l===lang?I('Check',18):''}</a>`).join('')}</div>`);
 case 'themes':return shell('Alle Themen',`<div class="themes-grid">${TOPICS.map((t,i)=>btn('pickTheme',foil(t),'mini-foil '+(i===ui.topic?'selected':''),i,'aria-label="'+t.name+'"')).join('')}</div>`,'wide');
 case 'account':return account(ctx);
 case 'qr':{
   const room=id.includes('/challenge/');
   return shell('QR-Code','<div class="scan-code"><p>'+(room?'Scanne den Code, um die Einladung zu öffnen.':'Scanne den Code für die öffentliche Kartenansicht.')+
    '</p><div class="code-image" aria-hidden="true">'+m.qr+'</div><span dir="ltr">mvprush.m365.fm</span>'+
    btn('copyURL',I('Copy',17)+'<span>'+(room?'Einladungslink kopieren':'Kartenlink kopieren')+'</span>','btn',id)+
    btn('back',I('ChevronLeft',17)+'<span>Zurück</span>','small-link')+'</div>');
 }
 case 'help':case 'duelHelp':return shell('Spielregeln',help(),'medium');
 case 'relic':return shell(COLLECTIBLES[id].edition,relicInfo(ctx,id),'medium');
 case 'zoomEvent':return shell(esc(tr(COLLECTIBLES[id].name)),'<div class="zoomed">'+relicCard(id,tr,'back')+'</div>');
 case 'studio':return shell(SPECIALS[YOUTUBE].edition,studio(ctx,'dialog'),'medium');
 case 'proof':return shell(SPECIALS[id].edition,evidence(ctx,m),'medium');
 case 'verify':return shell('Kennung prüfen',verify(),'medium');
 case 'leaveTeam':return shell('Allianz verlassen',`<p class="user-text">${esc(s.alliance?.name)}</p>
   <p>Deine Punkte bleiben beim Team. Nach einem Beitrag kannst du erst ab Montag für eine andere Allianz spielen. Hole offene Prämien vorher ab.</p>
   <div class="stack-actions">${btn('dismiss','Abbrechen','btn')}${btn('teamLeave','Allianz verlassen','btn danger')}</div>`);
 case 'company':return shell('Firma umbenennen',`<form data-form="rename" class="form"><label for="company">Firmenname</label>
    <input autofocus id="company" name="name" maxlength="24" minlength="2" required value="${esc(s.company)}">
    <button type="submit" class="btn primary">Speichern</button></form>`);
 case 'detail':return detail(ctx,id);
 case 'artZoom':return shell(esc(lookup(db,id).name),`<div class="zoomed">${card(db,s,id,{action:'back'})}</div>`);
 case 'item':return product(ctx,id);
 case 'trainingInfo':return shell('Bootcamp','<p>Jedes Training bringt einer Karte deiner Wahl 10 EP. Tippe auf die Karte und wähle das Training.</p>'+shareButtons('training'));
 case 'trainList':return shell('Training',`<p><span>Verfügbar</span> · ${s.training} × 10 <span>EP</span></p>`+rows(s,db,Object.keys(s.cards),'detail'));
 case 'swap':return shell('Wen ersetzt du?',`<p><span>Neuzugang</span> · <strong class="user-text">${esc(lookup(db,id,c.topic).name)}</strong></p>`+rows(s,db,s.squad,'swapConfirm',{index:true}));
 case 'equipList':{
   const items=Object.keys(s.items).filter(id=>GEAR[id]).sort((a,b)=>Number(b===c.gear)-Number(a===c.gear)||Number(GEAR[b].topic===c.topic)-Number(GEAR[a].topic===c.topic)||s.items[b]-s.items[a]);
   return shell('Produkt ausrüsten',`<p>Ein Produkt kann jeweils nur eine Karte verstärken. Du kannst es kostenlos wechseln.</p><div class="list-rows">${items.map(t=>{
     const held=Object.keys(s.cards).find(cid=>s.cards[cid].gear===t);
     return btn('equip',sprite(...gearArt(GEAR[t],T[GEAR[t].topic].art),'mini-pic')+'<span><b>'+esc(GEAR[t].product)+'</b><small>'+tr('Stufe')+' '+s.items[t]+(held?' · '+esc(lookup(db,held).name):'')+'</small></span>'+I(c.gear===t?'Check':'ArrowLeftRight',18),'list-row',t);
   }).join('')}</div><div class="btn-row">${c.gear?btn('equip','Ablegen','btn',''):''}${btn('nav','Zum Shop','btn','shop')}</div>`);
 }
 case 'equipTo':return shell(esc(GEAR[id].product), '<p>Wem gibst du dieses Produkt?</p>'+rows(s,db,Object.keys(s.cards),'assign'));
 case 'packInfo':return shell(T[id].name,packDetails(s,id,ui.tier),'medium');
 case 'stats':return shell('Deine Firma',`<div class="company-stats">${[['Duelle',s.duels],['Siege',s.wins],['Remis',s.draws],['Beste Serie',s.best],['PvP',s.human],['Booster',s.packs],['Großprojekte',Object.keys(s.projects).length],['Abzeichen',Object.keys(s.badges).length]]
    .map(([key,n])=>'<span><span>'+key+'</span><b>'+fmt(n)+'</b></span>').join('')}</div><p><span>Booster ohne MVP</span> · <bdi dir="ltr">${s.pity} / 4</bdi></p><p>Nach vier Boostern ohne MVP ist die nächste seltene Karte garantiert.</p>`);
 case 'badge':{
   const a=achievements.find(e=>e.id===id);
   if(!a)return '';
   const value=s.badges[id]?a.n:metrics(s,db)[a.stat]||0;
   return shell(a.name,`<div class="badge-detail ${s.badges[id]?'':'unearned'}">${insignia(a,'display')}<h3>${a.tip}</h3>
    <span dir="ltr">${value} / ${a.n}</span>${s.badges[id]?'<b class="equipped">'+I('Check')+'<span>Gesammelt</span></b>':''}
    ${s.badges[id]?btn('shareBadge',I('Share2',18)+'<span>Erfolg teilen</span>','btn inky',id):''}
    ${s.badges[id]&&!s.pack&&!s.report&&!s.battle&&!s.room?btn('emblem',I('Award',20)+'<span>'+(s.emblem===id?'Abzeichen ablegen':'Als Firmenabzeichen zeigen')+'</span>','btn primary',s.emblem===id?'':id):''}</div>`);
 }
 case 'leagues':return shell('Liga wählen',leagues(s),'medium');
 case 'pitch':return shell('Gegen Computer',pitch(s,ui));
 case 'pvp':return shell('Gegen Spieler',pitch(s,ui,'room'),'wide');
 case 'accept':return shell('Duell annehmen',pitch(s,ui,'join'));
 case 'effect':return shell(esc(tr((ACTIONS[id]||JUNK[id]).name)),effectDetail(s,id),'medium');
 case 'replaceAction':return shell('Wen ersetzt du?',swapAction(s,id));
 case 'catalogInfo':return shell('Daten &amp; Quellen',`<div class="rules">
  <p>${fmt(GEAR_LIST.length)} <span>Produkte</span></p><p>Diese Spielausgabe erfasst auch ältere Namen und ausgewählte Werkzeuge. Der Katalog ist keine Verfügbarkeitsliste von Microsoft.</p>
  <div class="company-stats">${Object.keys(CATEGORIES).map(k=>`<span><span>${CATEGORIES[k]}</span><b>${fmt(productGroup[k])}</b></span>`).join('')}</div>
  <div class="legal-links">${Object.entries(sources).map(([k,url])=>ext(url,({365:'Microsoft 365',azure:'Azure',docs:'Microsoft Learn',region:'Azure Status',providers:'Resource Providers',learn:'Learn API',apps:'Microsoft',it:'Sysinternals',tools2:'PowerToys',cli:'Azure CLI',azsdk:'Azure SDK',pricingpage:'Azure Pricing',azgallery:'Azure PowerShell',graphgallery:'Microsoft Graph PowerShell',powerplatform:'Power Platform CLI',sqltools:'SQL Tools',winget:'Windows CMD',ghcli:'GitHub CLI',toolkit:'Azure Developer'})[k])).join('')}</div>
 </div>`,'medium');
 case 'join':return shell('Mit Code beitreten',`<form data-form="join" class="form"><label for="join">Raumcode</label>
   <input id="join" name="code" class="code" autocomplete="off" placeholder="ABC234" autofocus maxlength="6" minlength="6" required value="${esc(id||'')}">
   <button type="submit" class="btn primary">Beitreten</button></form>`);
 case 'opponent':{
   const b=s.battle,i=b.mode==='local'&&b.handover?0:1-b.side;
   return shell(esc(b.teams[i].name),`<div class="squad-grid">${b.teams[i].cards.map((f,n)=>card(db,s,f.id,{f,hint:false,action:'inspectOpp',value:n})).join('')}</div>`,'wide');
 }
 case 'inspectOwn':case 'inspectOpp':
 case 'inspect':{
  const b=s.battle,which=k==='inspect'?Number(id):k==='inspectOwn'?b.side:1-b.side;
  const f=b.teams[which].cards[k==='inspect'?lastOf(b.rounds).moves[which].slot:Number(id)];
  return shell(esc(lookup(db,f.id).name),`<div class="inspect"><div>${card(db,s,f.id,{f,hint:false,action:'dismiss'})}</div>
    <div class="tag-list">${f.topics.map(t=>tag(t)).join('')}</div>
    <p><span>Basis</span> ${f.base}${f.gear?' · '+esc(GEAR[f.product||f.gear]?.product)+' +'+f.grade:''}</p>
    ${ability(f.id)}${b.meeting?roadmap(f.id,f.lv,b.league):''}${f.skills.map(k=>'<div class="node active">'+SKILLS.find(x=>x.id===k).text+'</div>').join('')}</div>`);
 }
 case 'leave':return shell('Duell verlassen?',`<p>Beim Abbruch nach dem Start verlierst du Vorbereitung und Einsatz. Ein wartender Raum wird vollständig erstattet.</p><p>Gespielte Einwegkarten bleiben verbraucht.</p><div class="btn-row">${btn('dismiss','Weiterspielen','btn primary')}${btn('leaveConfirm','Verlassen','btn')}</div>`);
 case 'reset':return shell('Spielstand löschen?',`<p>Du verlierst alle Karten, Talente, Erfolge und Eventbestätigungen. Diese Aktion ist endgültig.</p><p>Du scheidest aus dem laufenden Monatspokal aus.</p><p>Bereits abgeholte Eventprämien kannst du nicht erneut erhalten.</p><div class="btn-row">${btn('dismiss','Abbrechen','btn')}${btn('resetConfirm','Endgültig löschen','btn danger')}</div>`);
 case 'privacy':return shell('Datenschutz',`<div class="rules">
   <p>Deine Firma, Karten und Duelle liegen in Cloudflare D1. Geschützte Cookies halten dich bis zu 60 Tage angemeldet. Du kannst dich jederzeit im Konto abmelden.</p>
   <p>Mit Login wird die Sammlung mit deinem M365.FM-Konto verknüpft. Im Privatduell sieht die andere Firma deinen Firmennamen und dein Team. Abgeschlossene Räume verfallen nach sieben Tagen.</p>
   <p>Im Monatspokal sieht dein Gegenüber nach der Auswertung deinen Firmennamen und deine Züge. Wir speichern die Turnierdaten bis zum Ende des Folgemonats.</p>
   <p>In deiner Allianz sehen die Mitglieder deinen Firmennamen und deinen Beitrag. Die Wochenpunkte werden bis zum Ende der Folgewoche gespeichert.</p>
   <p>Die Sonderkartenprüfung speichert eine persönliche Kennung und die Bestätigung. Beim freiwilligen Session-Abgleich verwenden wir die bestätigte E-Mail und speichern geschützte Prüfsummen für bis zu 180 Tage nach der Session. Das Spiel liest weder Chats noch Kontaktlisten. Den Spielstand kannst du im Konto löschen.</p>
   <p>Für Eventkarten speichern wir den Aufruf aus dem Spiel oder einen geschützten Anmeldenachweis. Der Nachweis zur M365Con verfällt nach der Aktion. Ein Einlösevermerk bleibt bis zur Kontolöschung.</p>
   <p>Beim freiwilligen Follower-Abgleich nutzt das Spiel die Kennung deines verbundenen LinkedIn-Kontos. Bestätigte Einträge werden als geschützte Prüfsumme bis zu sieben Tage abgeglichen.</p>
   <p>Bei aktivem Push speichern wir die Geräteadresse und Schlüssel für verschlüsselte Nachrichten. Abschalten, Abmelden oder 90 Tage Inaktivität entfernen die Registrierung.</p>
   <p>Ton, Bewegung und markierte Projekte werden in diesem Browser gespeichert.</p>${ext('https://www.m365.fm/datenschutz/','Datenschutz bei M365.FM')}</div>`);
 case 'about':return shell('Daten & Quellen',`<div class="rules">
   <p>MVP Rush ist ein unabhängiges Fan-Spiel von M365.FM. Microsoft und die dargestellten Personen sind keine Sponsoren des Spiels.</p>
   <p><b>${db.size?fmt(db.size)+' <span>Profile</span> · '+stamp(db.date):''}</b></p>
   <p>Name, Region, Fachgebiete und verfügbare Profilbilder stammen aus der öffentlichen Microsoft-MVP-Suche. Aktualisierung monatlich. Spielwerte und Talente sind frei erfunden.</p>
   ${ext('https://mvp.microsoft.com/'+(lang==='de'?'de-DE':'en-US')+'/search?target=Profile&program=MVP','Microsoft MVP')}
   <p>Ist ein Profil nicht mehr gelistet, bleibt die gewonnene Edition im privaten Archiv. Das allein sagt nichts über den Grund des Wegfalls aus.</p>
   ${ext('https://www.m365.fm/impressum/','Korrektur oder Entfernung')}
   <div class="legal-links">${['Bangers','Barlow-Condensed','Nunito-Sans','Lucide','uqr','MediaPipe','cairo','heebo','russo-one','noto-sans-jp','noto-sans-kr'].map(x=>ext('/licenses/'+x+'.txt',x)).join('')}</div></div>`);
 case 'motion':return shell('Bewegung',btn('reduce','Animationen umschalten','btn'));
 default:return '';
 }
}
