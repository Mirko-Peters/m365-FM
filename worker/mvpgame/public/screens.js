import {album as sessionAlbum} from './con.js';
import {icon as I} from './icons.js';
import {tr,lang} from './lang.js';
import {btn,ib,tag,card,coin,portrait,sprite,itemCard,trainingCard,styleT,foil,title,esc,fmt,stamp,logo} from './view.js';
import {
  TOPICS,T,topicIds,STAFF,fighter,level,lookup,available,rankName,strength,result,hasPlayed,boostCost,energyLeft,
  signature,TACTICS,odds,TICKET,PRODUCT_PRICE,definition,BOTS,prizes
} from './world.js';
import {achievements,projects,metrics,projectProgress,isMvp,inventory,challenges} from './goals.js';
import {SPECIALS} from './specials.js';
const pageTitle=(h,extra='')=>`<div class="page-title">${title(h)}${extra}</div>`;
const owned=(s,id)=>Object.values(s.cards).some(c=>c.gear===id);
export const medal=(art,cls='')=>sprite('medals',art,'medal '+cls);
const badgeIndex=new Map(achievements.map(a=>[a.id,a]));
const bands=['#ff9755','#c2d4eb','#ffdb36','#52e2ff','#e494ff','#ff6397','#49f5b5','#ffe385'];
const motifs={use:'GalleryVerticalEnd',won:'Trophy',master:'ShieldCheck',duels:'Swords',collection:'Star',projects:'BriefcaseBusiness',special:'Gem'};
export function insignia(a,size=''){
 const index=achievements.indexOf(a),num=String(index+1).padStart(3,'0');
 const t=T[a.stat.split('-')[1]],color=t?.accent||'#3756af';
 const tint=bands[Math.min(a.tier-1,bands.length-1)];
 const mark=motifs[a.stat.split('-')[0]]||motifs[a.category]||'Star';
 const label=esc(tr(a.name)+' · '+a.n);
 return `<span class="insignia ${size} style-${Math.min(4,a.tier)}" style="--metal:${tint};--ribbon:${color}" title="${label}" aria-label="${label}" role="img">
   <i class="rays"></i>${medal(a.art)}<i class="seal">${I(mark,15)}</i>
   <i class="badge-num" dir="ltr">#${num}</i>
  </span>`;
}
const symbol=(side,fallback)=>badgeIndex.has(side.emblem)?insignia(badgeIndex.get(side.emblem),'pin'):fallback;
const count=(a,b)=>`<span class="count">${fmt(a)} / ${fmt(b)}</span>`;
const stat=(icon,n,label,cls='')=>`<span class="stat ${cls}">${I(icon,23)}<span><b>${fmt(n)}</b><small>${label}</small></span></span>`;
export function packScreen({s,db,ui}){
  const p=s.pack,t=T[p.theme],incoming=s.inbox[0];
  const order=[0,1,4,2,3];
  const h=p.kind==='starter'?'Dein erstes Team!':p.rare?'MVP gezogen!':'Neue Karten!';
  return `<section class="reveal page center">
    <div class="pack-caption">${tag(p.theme)}<span><span>Booster</span> #${s.packs}</span></div>
    ${title(h)}
    <p class="subtitle">${p.kind==='starter'?'Die ersten drei Karten sind im Team. Dein MVP trägt bereits das Produkt.':p.rare?'Eine seltene Karte für deine Sammlung.':'Doppelte Karten bringen Erfahrung, Upgrades oder Credits.'}</p>
    <div class="new-cards ${ui.reveal?'dealing':''}">${order.map((i,n)=>{
      const drop=p.opened[i];
      const isRare=drop.type==='hero'&&isMvp(drop.id);
      const html=drop.type==='hero'?card(db,s,drop.id):drop.type==='item'?itemCard(s,drop.id):trainingCard();
      return `<div class="draw ${isRare?'rare-drop':''}" style="--delay:${i*135}ms"><span class="pack-unseal"></span>${html}<span class="gain">${I(isRare?'Star':'Check',16,isRare?'fill':'')}${esc(drop.note.startsWith('Upgrade · ')?tr('Upgrade')+' · '+tr('Stufe')+' '+drop.note.at(-1):drop.note)}</span></div>`;
    }).join('')}</div>
    <div class="pack-cta">
      ${incoming?btn('open',I('Gift',24)+'<span>Bonusbooster öffnen</span>'+I('ChevronRight'),'btn primary big'):btn('closePack','<span>Zur Firma</span>'+I('ArrowRight',23),'btn primary big')}
      <p class="muted-copy">${incoming?I('Dices',19)+' <span>Zufälliges Thema</span> · '+odds(s,incoming.kind)+' % <span>MVP-Chance</span>':I('Pointer',18)+' <span>Tippe auf eine Karte für Details.</span>'}</p>
    </div>
    </section>`;
}
export function inboxScreen({s}){
  const box=s.inbox[0];
  return `<section class="page center"><div class="reward-medal">${medal(4)}</div>
     ${title('Dein Booster wartet!')}
     ${rewardBox(s,box)}
   </section>`;
}
export function lobby({s,db}){
 const countReady=s.squad.filter(id=>available(s.cards[id])>0).length;
 const hero=s.duels%3;
 const nextProject=projects.some(p=>!s.projects[p.id]);
 return `<section class="lobby page">
   <div class="company-row">
     <div class="company-tag">${s.emblem?btn('badge',symbol(s,''),'firm-emblem',s.emblem):I('BriefcaseBusiness',23)}
       ${btn('company','<b class="user-text">'+esc(s.company)+'</b>'+I('Pencil',16),'link','','aria-label="Firma umbenennen"')}
       <span class="rank">${rankName(s.wins)}</span>
     </div>
     <div class="mini-stats">${stat('Swords',s.duels,'Duelle')}${stat('Trophy',s.wins,'Siege')}${stat('Flame',s.streak,'Serie')}</div>
   </div>
   <div class="banner boss-${hero}">
     <div class="banner-ink"></div>
     <div class="brief">
      <span class="sticker">${I('Swords',17)}<span>Duell</span> #${s.duels+1}</span>
      ${title('Wer holt den','Auftrag?')}
      <p>Drei Aufträge, fünf Energiepunkte. Du stellst das Team.</p>
      <div class="join-row">${btn('cpu',I('Monitor',22)+'<span>Gegen Computer</span>','btn primary big')}${btn('pvp',I('UsersRound',22)+'<span>Gegen Spieler</span> <b>3×</b>','btn pink big')}</div>
     </div>
   </div>
   <div class="section-title">
     <h2>Dein Team</h2>
     <div>${btn('nav',I('GalleryVerticalEnd',18)+'<span>Team ändern</span>','small-link','cards')}</div>
   </div>
   <div class="team-row">
     <div class="squad-grid">${s.squad.map(id=>card(db,s,id)).join('')}</div>
     <aside class="management pane">
       <div class="desk-title"><h3>Deine Firma</h3>${ib('stats','ChartNoAxesColumnIncreasing','Statistik','round-mini','',18)}</div>
       ${btn('trainList',I('GraduationCap',22)+'<span>Training</span><strong>'+s.training+'</strong>','desk-row')}
       ${btn('nav',I('Package',22)+'<span>Produkte</span><strong>'+Object.keys(s.items).length+'</strong>','desk-row','items')}
       ${btn('nav',I('Network',22)+'<span>Talentpunkte</span><strong>'+Object.values(s.cards).reduce((a,c)=>a+available(c),0)+'</strong>','desk-row','skills')}
       ${btn('nav',I('Award',22)+'<span>Abzeichen</span><strong>'+Object.keys(s.badges).length+'</strong>','desk-row','badges')}
       ${nextProject?btn('nav','<span><b>Großprojekte</b><small>'+Object.keys(s.projects).length+' / '+projects.length+'</small></span>'+I('ArrowRight',20),'project-link','goals'):''}
     </aside>
   </div>
   <p class="muted-copy tip">${I('Lightbulb',17)} <span>${countReady?'Pfeil an der Karte? Im Talentbaum wartet ein Punkt.':'Tippe auf eine Karte für Talente, Produkte und Training.'}</span></p>
  </section>`;
}
const segments=(act,list,active)=>`<div class="segments">${list.map(([key,label,icon,n])=>btn(act,(icon?I(icon,18):'')+'<span>'+label+'</span>'+(n!==undefined?'<small>'+fmt(n)+'</small>':''),'segment '+(key===active?'selected':''),key,'aria-pressed="'+(key===active)+'"')).join('')}</div>`;
const topics=(value)=>`<select id="topic-filter" aria-label="Thema"><option value="">Alle Themen</option>${TOPICS.map(t=>`<option value="${t.id}" ${value===t.id?'selected':''}>${t.name}</option>`).join('')}</select>`;
function searchTools(ui,placeholder){
 return `<div class="filters"><label class="find">${I('Search',19)}<input id="find" aria-label="${placeholder}" type="search" value="${esc(ui.q)}" placeholder="${placeholder}" maxlength="55" autocomplete="off"></label>${topics(ui.filter)}</div>`;
}
function zero(label='Keine Treffer',action=''){
 return `<div class="empty pane">${I('Search',34)}<h3>${label}</h3>${action}</div>`;
}
function pages(key,i,total){
 return total<2?'':`<div class="pager">${btn(key,I('ChevronLeft'),'icon-btn',i-1,(i===0?'disabled ':'')+'aria-label="Zurück"')}${count(i+1,total)}${btn(key,I('ChevronRight'),'icon-btn',i+1,(i>=total-1?'disabled ':'')+'aria-label="Weiter"')}</div>`;
}
export function collection(ctx){
 const {s,db,ui}=ctx,tab=ui.tab;
 const characters=Object.keys(s.cards);
 const heading=pageTitle('Sammlung',`<div class="narrow-stats">${stat('Star',characters.filter(isMvp).length,'MVPs','gold')}${stat('GraduationCap',s.training,'Training')}</div>`);
 const menu=segments('tab',[
  ['team','Karten','GalleryVerticalEnd',characters.length],['items','Produkte','Package',Object.keys(s.items).length],
  ['directory','MVP-Verzeichnis','Globe',db.size],['specials','Specials','Gem',Object.keys(SPECIALS).length]
 ],tab);
 const wish=s.wish&&db.people[s.wish.id];
 const panel=tab==='directory'?`<div class="directory-note">${I('Star',21,'fill')}<span>${wish?`<b>Wunsch-MVP</b> · <strong class="user-text">${esc(wish.name)}</strong> · ${s.duels>=s.wish.after?'<span>Beim nächsten MVP-Treffer im Duellbooster</span>':'<span>Verbleibende Duelle</span> · '+(s.wish.after-s.duels)}`:'<b>Wunsch-MVP</b> · <span>Wähle ein Profil. Nach fünf Duellen gehört der nächste MVP-Treffer im Duellbooster dieser Person.</span>'}</span>${ib('about','Info','Daten & Quellen','round-mini','',17)}</div>`:'';
 let body='';
 if(tab==='items'){
    const list=Object.keys(s.items);
    body=list.length?`<div class="gallery">${list.map(id=>itemCard(s,id)).join('')}</div>`:zero('Noch keine Produkte',btn('nav','Zum Shop','btn','shop'));
 }else if(tab==='specials')body=specials(ctx);
 else if(tab==='directory'){
    const dir=ui.directory;
    body=searchTools(ui,'Name oder Land');
    if(dir?.error)body+=zero('Verzeichnis nicht erreichbar',btn('directory','Erneut versuchen','btn'));
    else if(!dir)body+='<p class="loading">Profile werden geladen …</p>';
    else{
      body+=`<div class="minor-row"><span>${fmt(dir.found)} <span>Profile</span></span><span><span>Datenstand</span> ${stamp(db.date)}</span></div>`;
      body+=dir.found?`<div class="profile-grid">${dir.profiles.map(p=>btn('detail',portrait({...p,kind:'mvp'},'mini-pic')+'<span class="profile-title"><strong class="user-text">'+esc(p.name)+'</strong><small>'+esc(p.region)+'</small><small>'+esc(p.fields.slice(0,2).join(' · '))+'</small></span>'+I(s.cards[p.id]?'CheckCheck':s.wish?.id===p.id?'Heart':'ChevronRight',18),'profile-row',p.id)).join('')}</div>`+pages('dirPage',dir.page,Math.ceil(dir.found/16)):zero();
    }
 }else{
    const list=Array.from(new Set([...s.squad,...characters])).filter(id=>{
      const c=s.cards[id],p=lookup(db,id,c.topic);
      const match=!ui.q||[p.name,p.region,...p.topics.map(t=>tr(T[t].name))].join(' ').toLowerCase().includes(ui.q.toLowerCase());
      return match&&(!ui.filter||p.topics.includes(ui.filter)||c.origin===ui.filter)&&
       (!ui.only||ui.only==='skills'&&available(c)>0||ui.only==='mvp'&&isMvp(id)||ui.only==='archive'&&p.archived);
    });
    const quick=segments('only',[['','Alle'],['mvp','MVPs'],['skills','Talentpunkte'],['archive','Archiv']],ui.only);
    body=characters.length?'<div class="toolbar">'+quick+searchTools(ui,'Karte suchen')+'</div>':'';
    if(!characters.length)body+=zero('Dein erster Booster wartet!',btn('nav','Starter wählen','btn primary','game'));
    else if(!list.length)body+=zero('Keine Treffer',btn('only','Alle Karten','btn',''));
    else{
      body+=`<div class="gallery">${list.slice(ui.page*12,ui.page*12+12).map(id=>`<div class="owned-card">${card(db,s,id)}<div class="card-action">${s.squad.includes(id)?'<span class="equipped">'+I('Check',15)+'<span>Im Team</span></span>':btn('swap',I('Plus',15)+'<span>Ins Team</span>','small-link',id)}</div></div>`).join('')}</div>`;
      body+=pages('albumPage',ui.page,Math.ceil(list.length/12));
    }
 }
 return `<section class="page album">${heading}${menu}${panel}${body}</section>`;
}
export const specials=ctx=>sessionAlbum(ctx,pages,zero);
export function shop({s,ui}){
 const equipment=ui.shop==='gear';
 const tabs=segments('shop',[['gear','Produkte','Package'],['packs','Booster','GalleryVerticalEnd']],ui.shop);
 return `<section class="page album shop">
   ${pageTitle('Shop',coin(s.credits,26))}${tabs}
   <p class="subtitle">${equipment?'Rüste Produkte aus und verbessere sie bis Stufe 3.':'Wähle das Thema. Jeder Booster enthält fünf Karten.'} <span>Nur Spielcredits.</span></p>
   <div class="gallery shop-grid">${TOPICS.map(t=>{
     const grade=s.items[t.id]||0,price=equipment?PRODUCT_PRICE[grade]:TICKET;
     const action=equipment?'item':'packInfo';
     const visual=equipment?itemCard(s,t.id):btn(action,foil(t),'mini-foil',t.id,'aria-label="'+t.name+'"');
     return `<div class="shop-offer">${visual}
       ${btn(action,'<span>'+(equipment?grade===3?'Maximal':grade?'Upgrade':'Kaufen':'Öffnen')+'</span>'+(price?coin(price,17):I('Check',17)),'buy',t.id)}
     </div>`;
   }).join('')}</div>
 </section>`;
}

export function projectLabel(p){
 if(p.name)return tr(p.name);
 if(challenges[p.kind])return tr(challenges[p.kind][0])+' · '+tr(T[p.topics[0]].name);
 if(p.id==='azure-fabric')return tr('Datenumzug');
 return p.topics.map(t=>tr(T[t].name)).join(' + ');
}
export function projectText(p){
 if(challenges[p.kind])return tr(challenges[p.kind][1]);
 if(p.kind==='grand365')return tr('Gewinne alle drei Aufträge mit Karten aus drei Boostern und verbrauche genau fünf Energiepunkte.');
 if(p.kind==='win')return tr('Gewinne mit Karten aus {0} verschiedenen Boostern.',p.n);
 if(p.kind==='gear')return tr('Spiele ausgerüstete Karten aus {0} Boostern.',p.n);
 if(p.kind==='mix')return tr('Spiele Karten aus {0} verschiedenen Boostern.',p.n);
 return tr('Setze Karten aus diesen Boostern im selben Duell ein.');
}
export function goals({s,db,ui}){
 const album=ui.goal==='badges';
 const heading=pageTitle('Erfolge',album?count(Object.keys(s.badges).length,achievements.length):count(Object.keys(s.projects).length,projects.length));
 const tabs=segments('goal',[['projects','Großprojekte','BriefcaseBusiness',projects.length],['badges','Abzeichen','Medal',achievements.length]],ui.goal);
 let html;
 if(album){
   const filters=segments('goalCat',[['','Alle'],['duels','Duelle'],['collection','Sammlung'],['projects','Großprojekte'],['tech','Themen'],['special','Specials']],ui.goalCat);
   const nums=metrics(s,db);
   const list=achievements.filter(a=>!ui.goalCat||a.category===ui.goalCat)
     .sort((a,b)=>(s.badges[b.id]?1:0)-(s.badges[a.id]?1:0)||(nums[b.stat]||0)/b.n-(nums[a.stat]||0)/a.n);
   html=filters+`<div class="badges-grid">${list.slice(ui.goalPage*24,ui.goalPage*24+24).map(a=>{
     const has=!!s.badges[a.id],progress=has?a.n:nums[a.stat]||0;
     return btn('badge',`<span class="medal-frame">${insignia(a)}<span>${a.n}</span>${has?s.emblem===a.id?I('Check',15,'pinned'):'' :I('Lock',15)}</span>
       <b>${a.name}</b><small>${a.tip}</small><span class="mini-progress"><i style="width:${Math.min(100,progress*100/a.n)}%"></i></span>
       <span class="card-count">${progress} / ${a.n}</span>`,'achievement '+(has?'earned':''),a.id);
   }).join('')}</div>`+pages('goalPage',ui.goalPage,Math.ceil(list.length/24));
 }else{
   const filters=segments('goalCat',[['','Alle'],['possible','Spielbar'],['open','Offen'],['done','Geschafft']],ui.goalCat);
   const inv=inventory(s), state=p=>projectProgress(s,p,inv);
   const list=projects.filter(p=>!ui.filter||p.topics?.includes(ui.filter))
    .filter(p=>!ui.kind||(ui.kind==='special'?!!challenges[p.kind]:ui.kind==='general'?!p.topics:p.kind===ui.kind)).filter(p=>{
    if(ui.goalCat==='possible')return !s.projects[p.id]&&state(p)===p.n;
    return !ui.goalCat||(ui.goalCat==='done')===!!s.projects[p.id];
   }).sort((a,b)=>Number(!!s.projects[a.id])-Number(!!s.projects[b.id])||(a.name?0:1)-(b.name?0:1)||state(b)/b.n-state(a)/a.n);
   html=`<p class="subtitle">Die Karten zählen für ihren ersten Booster. Alle Großprojekte laufen gleichzeitig.</p>
     <div class="toolbar">${filters}<div class="filters"><select id="mission-kind" aria-label="Projektart">${[['','Alle Projektarten'],['general','Grundlagen'],['pair','Zweierkombinationen'],['triple','Dreierkombinationen'],['special','Themenaufgaben']].map(([k,name])=>`<option value="${k}" ${k===ui.kind?'selected':''}>${name}</option>`).join('')}</select>${topics(ui.filter)}</div></div>`;
   if(list.length)html+=`<div class="projects-grid">${list.slice(ui.goalPage*9,ui.goalPage*9+9).map(p=>{
     const done=s.projects[p.id];
     const chips=p.topics?p.topics.map(t=>`<span class="topic-wrap">${tag(t)}${inv.themes.has(t)?I('Check',14):''}</span>`).join(''):'';
     return `<article class="mission pane ${done?'done':''}"><div>${medal(p.art)}<h3>${esc(projectLabel(p))}</h3></div>
        <p>${projectText(p)}</p><div class="requirements">${chips||I('GalleryVerticalEnd',18)+' × '+p.n}</div>
        <div class="mission-foot">${done?'<span class="equipped">'+I('Check',14)+' <span>Geschafft</span></span>':btn('track',I('Target',16)+'<span>'+(ui.tracked===p.id?'Markiert':'Verfolgen')+'</span>','small-link',p.id)} <strong>+${coin(30,18)}</strong></div>
      </article>`;
   }).join('')}</div>`+pages('goalPage',ui.goalPage,Math.ceil(list.length/9));
   else html+=zero('Keine Treffer',btn('goalCat','Alle','btn',''));
 }
 return `<section class="page album goals">${heading}${tabs}${html}</section>`;
}
export function waiting({s,data}){
 return `<section class="page center waiting">
   ${medal(3)}${title('Privatduell')}
   <p class="subtitle">Teile diesen Code mit der zweiten Firma. Das Duell startet, sobald sie beitritt.</p>
   <div class="invite-code pane"><b class="room-code" dir="ltr">${esc(data.live.code)}</b>${ib('copy','Copy','Code kopieren','icon-btn',data.live.code)}</div>
   <p class="loading">Warte auf die zweite Firma …</p>
   <p class="muted-copy">Der Raum bleibt 30 Minuten offen.</p>
   <div class="btn-row">${btn('copyLink',I('Link')+'<span>Einladungslink kopieren</span>','btn primary',data.live.code)}${btn('leave','Abbrechen','btn')}</div>
  </section>`;
}
export const sideOf=b=>b.mode==='local'&&b.handover?1:b.side;
function firmLabel(b,j){
 const name=b.teams[j].name;
 if(b.mode==='local'&&j===1)return tr(name);
 if(b.mode==='room'&&j===b.side&&name===b.teams[1-j].name)return tr('Deine Firma');
 return name;
}
function scorebar(b,side){
 const summary=result(b);
 return `<div class="scoreboard">
  <span class="name left-side">${symbol(b.teams[side],I('BriefcaseBusiness',19))}<span class="user-text">${esc(firmLabel(b,side))}</span></span>
  <span class="score" dir="ltr"><b>${summary.wins[side]}</b><span>VS</span><b>${summary.wins[1-side]}</b></span>
  <span class="name right-side"><span class="user-text">${esc(firmLabel(b,1-side))}</span>${symbol(b.teams[1-side],I(b.mode==='cpu'?'Bot':'UsersRound',20))}</span>
 </div>`;
}
export function field(ctx){
 const {s,db,ui}=ctx,b=s.battle;
 if(b.mode==='local'&&b.handover&&!ui.ready)return `<section class="page center waiting">${medal(3)}
    ${title('Gerät weitergeben')}
   <h3>${esc(b.teams[1].name)}</h3><p class="subtitle">Der erste Zug ist verdeckt. Die zweite Firma ist dran.</p>
   ${btn('ready','Bereit!','btn primary big')}${btn('leave','Duell verlassen','btn plain')}</section>`;
 let i=sideOf(b);
 if(b.rounds.length===3||ui.lastRound!==null&&ui.lastRound<b.rounds.length)return roundSummary(ctx);
 const t=b.tasks[b.rounds.length], hand=b.teams[i].cards;
 const c=hand[ui.slot],energy=energyLeft(b,i),boost=ui.boost;
 const price=c?boostCost(c,boost):0;
 const locked=b.mode==='room'&&b.locked;
 const value=c?strength(c,t,boost)+signature(b,i,c):0;
 const control=locked?`<aside class="pane console wait-move">${I('CheckCheck',48)}<h3>Zug gespeichert</h3><p class="loading">Warte auf den Gegenzug …</p></aside>`:
   `<aside class="pane console">
    <div class="console-label"><b>Taktik</b>${ib('duelHelp','CircleHelp','Spielregeln','round-mini','',17)}</div>
    <div class="tactics">${TACTICS.map((tactic,j)=>btn('tactic',I(tactic.icon,19)+'<span>'+tactic.name+'</span>','option '+(ui.tactic===j?'chosen':''),j,'style="--tone:'+tactic.color+'" aria-pressed="'+(ui.tactic===j)+'"')).join('')}</div>
    <p class="counter-hint">${TACTICS[ui.tactic].tip} <strong>+3</strong></p>
    <div class="energy-label"><b>Boost</b><span>${I('Zap',16,'fill')} <bdi dir="ltr">${energy} / 5</bdi> <span>Energie</span></span></div>
    <div class="boost">${[0,1,2,3].map(n=>btn('boost','+'+n,'option '+(boost===n?'chosen':''),n,'aria-pressed="'+(boost===n)+'" '+(boostCost(c,n)>energy?'disabled':''))).join('')}</div>
    <div class="preview"><span>${I('Zap',18,'fill')} <bdi dir="ltr">${c?'-'+price:'–'}</bdi></span><b><span>Stärke</span> ${value||'–'}</b></div>
    ${btn('play',I('Swords',22)+'<span>'+(c?'Karte spielen':'Karte wählen')+'</span>','btn primary commit','',!c||price>energy?'disabled':'')}
   </aside>`;
 const activeProject=projects.find(p=>p.id===ui.tracked&&!s.projects[p.id]);
 return `<section class="page battle">
    <div class="round-top">${ib('leave','X','Duell verlassen','round-mini')}${scorebar(b,i)}${ib('duelHelp','CircleHelp','Spielregeln','round-mini')}</div>
    <div class="banner contract boss-${(b.art+b.rounds.length)%3}">
     <div class="banner-ink"></div>
     <div class="brief"><div class="contract-info"><span class="sticker"><span>Auftrag</span> <bdi dir="ltr">${b.rounds.length+1} / 3</bdi></span>${tag(t,tr(T[t].name)+' +3')}</div>
      ${title(T[t].job)}<p>${definition(t)}</p>
     </div>
    </div>
    <div class="next-tasks"><span>${I('CalendarClock',16)} <span>Aufträge</span></span>
      ${b.tasks.map((t,n)=>`<span class="${n===b.rounds.length?'is-next':n<b.rounds.length?'past':''}"><b>${n+1}</b>${T[t].name}</span>`).join('')}
    </div>
    <div class="battle-lower">
      <div class="hand-side"><div class="hand-title"><h3>${i===1&&b.mode==='local'?'Gast Consulting':'Deine Karten'}</h3>
        ${activeProject?`<span class="project-tracked">${I('Target',15)} ${esc(projectLabel(activeProject))}</span>`:btn('opponent',I('Eye',16)+'<span>Gegner ansehen</span>','small-link')}
      </div>
      <div class="squad-grid hand">${hand.map((f,n)=>{
       const used=hasPlayed(b,i,n),selection=ui.slot===n&&!locked,power=strength(f,t,selection?boost:0)+signature(b,i,f);
       return `<div class="hand-card ${used?'used':''} ${selection?'in-play':''}">
          ${card(db,s,f.id,{f,action:'slot',value:n,power,hint:false,attrs:'aria-pressed="'+selection+'" '+(used||locked?'disabled':'')})}
          <span class="hand-notice">${used?I('Check',17)+'<span>Gespielt</span>':f.topics.includes(t)?I('Star',14,'fill')+' <span>Fachbonus</span> <bdi dir="ltr">+3</bdi>':esc(T[f.origin]?.name||'Special')}</span>
          ${selection?'<span class="selected-mark">'+I('Check',20)+'</span>':''}
       </div>`;
      }).join('')}</div>
      </div>${control}
    </div>
    <p class="tip muted-copy">${I('Lightbulb',16)} <span>Jede Karte spielt einmal. Die Energie reicht für alle drei Aufträge zusammen.</span></p>
   </section>`;
}
function roundSummary({s,db}){
 const b=s.battle,i=b.side||0,r=b.rounds.at(-1),n=b.rounds.length;
 const won=r.winner===i,tie=r.winner===-1;
 function entry(j){
  const m=r.moves[j], f=b.teams[j].cards[m.slot], mark=TACTICS[m.tactic],p=r.details[j];
  const rows=[['Basis',p.basis],['Fachbonus',p.fach],['Produkt',p.produkt],['Talente',p.talent],['Holo',p.holo],['Special',p.special],['Boost',p.boost]];
  return `<div class="played-card ${j===r.winner?'round-winner':''}">
    <span class="user-text">${esc(firmLabel(b,j))}</span>
    ${card(db,s,f.id,{f,power:r.total[j],action:'inspect',value:j,hint:false})}
    <span class="move-type" style="color:${mark.color}">${I(mark.icon,18)}<span>${mark.name}</span>${p.taktik?' <small>+3</small>':''}</span>
    <b class="huge-score">${r.total[j]}</b>
    <p class="score-details">${rows.filter(([,v])=>v).map(([k,v])=>'<span><span>'+k+'</span> '+v+'</span>').join('')}</p>
    </div>`;
 }
 return `<section class="page center round-result">
    ${scorebar(b,i)}
    ${title(tie?'Gleichstand!':won?'Auftrag gewonnen!':'Auftrag verpasst!')}
    <div class="clash">${entry(i)}<div class="vs-burst">${I('Zap',44,'fill')}<b>VS</b></div>${entry(1-i)}</div>
    ${btn(n===3?'finish':'nextRound','<span>'+(n===3?'Duell auswerten':'Nächster Auftrag')+'</span>'+I('ChevronRight'),'btn primary big')}
    </section>`;
}
function rewardBox(s,box){
 return `<div class="reward-box"><p>${box.options?'Wähle deinen Siegbooster.':'Dein zufälliger Booster ist bereit.'} <b>${odds(s,box.kind)} % <span>MVP-Chance</span></b></p>
  ${box.options?`<div class="prize-options">${box.options.map(id=>btn('open',foil(T[id]),'mini-foil',id,'aria-label="'+T[id].name+'"')).join('')}</div>`:
   btn('open',I('PackageOpen',24)+'<span>Booster öffnen</span>','btn primary big')}
 </div>`;
}
export function report({s,db}){
 const p=s.report;
 return `<section class="page center report">
  <span class="sticker">${I('Swords',18)}<span>Duell</span> #${s.duels} <b>·</b>${p.wins.join(' – ')}</span>
  ${title(p.outcome==='win'?'Sieg!':p.outcome==='draw'?'Unentschieden!':'Kopf hoch!')}
  <p class="subtitle"><span>Aufträge</span> ${p.wins.join(' – ')} · <span>Stärke</span> ${p.scores.join(' – ')}</p>
  <div class="loot-bar pane"><b>+${coin(p.loot.credits,24)}</b><b>${I('GraduationCap',23)} +${p.loot.xp} <span>EP pro Karte</span></b>${p.loot.factor===3?'<strong>3× PvP</strong>':''}</div>
  <div class="progress-list">${p.played.map(c=>`<span>${portrait(lookup(db,c.id),'mini-pic')} <span> ${c.up?'<em>↑ '+tr('Stufe')+' '+level(s.cards[c.id].xp)+'</em>':c.delta?'+'+c.delta+' '+tr('EP'):'Holo'}</span></span>`).join('')}</div>
  ${p.extra?`<div class="project-bonus">${I('Trophy',18)}<b>Großprojekte</b> +${coin(p.extra,17)}<small>${p.done.map(id=>esc(projectLabel(projects.find(x=>x.id===id)))).join(' · ')}</small></div>`:''}
  ${rewardBox(s,s.inbox[0])}
 </section>`;
}
