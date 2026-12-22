import {ask,affordable,bounds} from './market.js';
import {icon as I} from './icons.js';
import {tr} from './lang.js';
import {T,productPrice} from './world.js';
import {ACTIONS,actionArt,familyNames,useRule,useLabel,stock} from './tactics.js';
import {GEAR_LIST,GEAR,GEAR_EFFECTS,productGroup,CATEGORIES} from './products.js';
import {btn,sprite,esc,tag,fmt,coin,styleT,nameSize,itemCard} from './view.js';
import {bezel} from './frames.js';
import {shareButtons} from './share.js';
import {JUNK,JUNK_RATE,duplicateJunk} from './junk.js';
import {seats} from './firm.js';
const actionPic=(p,cls='')=>p.custom===undefined?sprite(...actionArt(p),cls):'<span class="pic custom-action '+cls+'"><img width="560" height="560" src="/art/relic-'+p.custom+'.webp" alt=""></span>';
const types={item:'Item',block:'Block',junk:'Bürokram'};
export function actionCard(id,opts={}){
 const p=ACTIONS[id]||JUNK[id],isJunk=p.kind==='junk',name=opts.name||tr(p.name),t=T[p.topic];
 const label=familyNames[p.family]||types[p.kind];
 const style=t?styleT(t):'--accent:#ffce9b;--base:#8d3a3c;--hue:'+(p.variant*47)+'deg';
 const face=`<span class="card edition-${p.sheet} family-${p.family||p.kind}" style="${style}">${bezel(p.sheet)}<span class="card-frame">
    <span class="card-art">${actionPic(p)}<span class="grade">${isJunk?'0':I('Zap',13,'fill')+p.cost}</span>
      <span class="rank-tag">${label}</span></span>
    <span class="card-strip">${t?I(t.icon,16)+t.name:I('Trash2',16)+'<span>Kein Effekt</span>'}</span>
    <span class="mint" translate="no">${p.kind==='block'?'B':p.kind==='item'?'I':'404'} · ${String(p.number).padStart(3,'0')}</span>
    <span class="card-name" dir="auto" style="--name-size:${nameSize(name)}cqi">${esc(name)}</span>
    <span class="card-meta"><span>${isJunk?'Bürokram':useLabel(p)}</span>${I(isJunk?'Frown':p.kind==='item'?'Zap':'ShieldCheck',16)}</span>
   </span></span>`;
 if(opts.sample)return `<span class="card-button" dir="ltr">${face}</span>`;
 return btn(opts.action||'effect',face,'card-button '+(opts.cls||''),id,`aria-label="${esc(name)}, ${esc(tr(label))}${t?', '+esc(tr(t.name)):''}" ${opts.attrs||''}`);
}
const inUse=(s,p)=>s.kit[p.kind]?.includes(p.id);
const editable=s=>s.starter&&!s.battle&&!s.room&&!s.pack&&!s.inbox.length&&!s.report;
function deckButton(s,p){
 const active=inUse(s,p),full=s.kit[p.kind].length>=seats(s.office);
 const text=active?'Aus dem Deck':full?'Tauschen':'Ins Deck';
 return btn(!active&&full?'replaceAction':'deck',I(active?'Minus':full?'ArrowLeftRight':'Plus',16)+'<span>'+text+'</span>','small-link '+(active?'equipped':''),p.id);
}
export function swapAction(s,id){
 const p=ACTIONS[id];
 return `<p>${esc(tr(p.name))} · ${tag(p.topic)}</p><div class="list-rows">${s.kit[p.kind].map(code=>{
   const x=ACTIONS[code];
   return btn('swapAction',actionPic(x,'mini-pic')+'<span><b>'+esc(tr(x.name))+' · '+tr(T[x.topic].name)+'</b><small>'+x.text+'</small></span>'+I('ArrowLeftRight',16),'list-row',code);
 }).join('')}</div>`;
}
export function effectDetail(s,id){
 const p=ACTIONS[id]||JUNK[id],junk=p.kind==='junk',owned=junk?s.junk[id]:s.actions[id];
 return `<div class="detail-view item-detail"><div class="detail-left">${actionCard(id,{action:'dismiss'})}${s.practice?'':shareButtons(id)}</div><div>
   ${junk?`<span class="sticker">${I('Frown',16)} Error 404</span>
    <h3>Bürokram</h3><p>Hat exakt null Einfluss auf dein Duell. Sieht dafür im Regal gut aus.</p>
    <p><span>Exemplare</span> × ${owned||0}</p><p>Drei doppelte Karten ergeben eine neue Aktionskarte. Das erste Exemplar bleibt im Regal.</p>`:
    `${tag(p.topic)}<h3><span>${familyNames[p.family]||types[p.kind]}</span> · ${I('Zap',19,'fill')} ${p.cost} <span>Energie</span></h3>
     <p>${p.text}</p><p>${p.kind==='item'?'+1 mit einer Teamkarte des gleichen Themas.':'+1 bei einem wirksamen Block mit passendem Thema.'}</p>
     <div class="stock-line">${durability(s,p)}</div>
     <p>${useRule(p)}</p>
     ${p.family==='hardware'?'<p>Du zahlst nur beim Aufstellen. Der Fachbonus gilt einmalig.</p>':p.family==='soft'?'<p>Wirkt nur für diesen Auftrag.</p>':''}
     <div class="restock-buttons">${owned&&editable(s)?deckButton(s,p):''}${purchase(s,p)}</div>`}
    ${!owned&&!s.practice?'<p>Noch nicht gesammelt</p>':''}
   </div></div>`;
}
function familyMenu(ui,kind){
 if(kind!=='item')return '';
 return `<div class="role-menu family-menu">${[['','Alle','SquareStack'],['item','Items','Zap'],['soft','Soft Skills','Sparkles'],['hardware','Hardware','Cpu']].map(([key,title,icon])=>btn('family',I(icon,15)+'<span>'+title+'</span>','role-choice',key,`aria-pressed="${key===(ui.family||'')}"`)).join('')}</div>
  ${ui.family==='soft'?'<p class="family-hint">Wirkt nur für diesen Auftrag.</p>':ui.family==='hardware'?'<p class="family-hint">'+useRule({family:'hardware'})+'</p>':''}`;
}
const matchesFamily=(ui,p)=>p.kind!=='item'||!ui.family||p.family===ui.family;
export function rack(ctx,{pages,segments,searchTools,zero}){
 const {s,ui}=ctx,n=seats(s.office),kind=ui.actionKind||'item',list=Object.values(ACTIONS);
 const owned=k=>list.filter(p=>p.kind===k&&s.actions[p.id]).length;
 const ids=s.kit[kind],query=ui.q.toLowerCase();
 const cards=list.filter(p=>p.kind===kind&&matchesFamily(ui,p)&&(ui.showMissing||s.actions[p.id])&&(!ui.filter||p.topic===ui.filter)&&
   (!query||[tr(p.name),tr(familyNames[p.family]),tr(T[p.topic].name),tr(p.text)].join(' ').toLowerCase().includes(query)));
 cards.sort((a,b)=>Number(inUse(s,b))-Number(inUse(s,a))||Number(!!s.actions[b.id])-Number(!!s.actions[a.id]));
 return `<div class="deck-pane pane">
  <div><span class="sticker">${I('SquareStack',17)} <span>Dein Deck</span></span>
   <h3>${ids.length} / ${n} <span>${kind==='item'?'Items':'Blocks'}</span></h3>
   <p>Jede Karte kannst du einmal je drei Aufträge spielen. Mehr Plätze gibt es im Büro.</p>
   ${editable(s)?btn('nav',I('House',16)+'<span>Büro ausbauen</span>','small-link','office'):''}</div>
   <div class="deck-shelf" style="--slots:${n}">${Array.from({length:n},(_,i)=>ids[i]?actionCard(ids[i]):'<span class="free-slot">'+I('Plus',19)+'</span>').join('')}</div>
 </div>
 <div class="toolbar">${segments('actionKind',[['item','Items','Zap',owned('item')],['block','Blocks','ShieldCheck',owned('block')]],kind)}
   ${searchTools(ui,'Karte suchen')}</div>
 ${familyMenu(ui,kind)}
 <div class="minor-row"><b>${owned(kind)} / ${list.filter(p=>p.kind===kind).length}</b>${btn('showMissing',I(ui.showMissing?'EyeOff':'Eye',16)+'<span>'+(ui.showMissing?'Nur gesammelt':'Alle Karten')+'</span>','small-link')}</div>
 ${cards.length?
   `<div class="gallery rack-grid">${cards.slice(ui.page*12,ui.page*12+12).map(p=>`<div class="owned-card ${!s.actions[p.id]?'not-yet':''}">
    ${actionCard(p.id)}${durability(s,p)}<p class="effect-brief">${esc(tr(p.text))}</p><div class="card-action">${s.actions[p.id]?editable(s)?deckButton(s,p):'<span>Gesammelt</span>':I('Lock',17)}</div>
   </div>`).join('')}</div>`+pages('albumPage',ui.page,Math.ceil(cards.length/12)):zero()}`;
}
export function drawer(s,ui,{pages,zero}){
 const ids=Object.keys(JUNK).filter(id=>ui.showMissing||s.junk[id]);
 const dupes=duplicateJunk(s);
 return `<div class="recycler pane">
   ${sprite('junk',0)}
   <div><h3><span>Bürokram</span> · ${Object.keys(s.junk).length} / ${Object.keys(JUNK).length}</h3>
   <p>Drei doppelte Karten ergeben eine neue Aktionskarte. Das erste Exemplar bleibt im Regal.</p></div>
   ${btn('recycle',I('RefreshCw',18)+'<span>Recyceln</span> · '+dupes+' / '+JUNK_RATE,'btn primary','',dupes<JUNK_RATE||!editable(s)?'disabled':'')}
  </div>
  <div class="minor-row"><span>Kein Effekt</span>${btn('showMissing',I(ui.showMissing?'EyeOff':'Eye',16)+'<span>'+(ui.showMissing?'Nur gesammelt':'Alle Karten')+'</span>','small-link')}</div>
  ${ids.length?`<div class="gallery">${ids.slice(ui.page*12,ui.page*12+12).map(id=>`<div class="owned-card ${!s.junk[id]?'not-yet':''}">${actionCard(id)}<small>${s.junk[id]?'× '+s.junk[id]:I('Lock',17)}</small></div>`).join('')}</div>`+pages('albumPage',ui.page,Math.ceil(ids.length/12)):zero('Noch nicht gesammelt')}`;
}
export function afterPurchase(s,cost,label='Nach dem Kauf'){
 if(!cost||!editable(s))return '';
 const left=s.credits-cost;
 return `<div class="after-purchase ${left<0?'short':''}"><span>${I('Wallet',17)} <span>${left<0?'Dir fehlen':label}</span></span> ${coin(Math.abs(left),17)}</div>`;
}
function buyingGuide(s,ui){
 const item=ui.shop!=='gear';
 const labels=item?['Einmalig','Dauerhaft']:['+1','+2','+3'];
 const prices=item?bounds(ui.shop,ui.filter):[1,2,3].map(n=>{
    const p=GEAR_LIST.find(g=>g.license===n);
    return [productPrice(p.id)];
 });
 return `<div class="price-guide">
  <div class="price-labels">
   ${item?'':'<span><span>Lizenz</span> · <span>Stufe</span> 1</span>'}
   ${prices.map((range,i)=>`<span class="price-chip"><b>${labels[i]}</b>
      ${item?'<bdi dir="ltr">'+range.map(fmt).join('–')+' C</bdi>':coin(range[0],15)}</span>`).join('')}
  </div>
  ${s.starter?btn('affordable',I(ui.affordable?'Check':'Wallet',17)+' <span>Jetzt bezahlbar</span>','budget-filter','','aria-pressed="'+!!ui.affordable+'"'):''}
 </div>`;
}
const sortMenu=sort=>`<select id="order-supplies" aria-label="Sortierung">
  ${[['catalog','Nach Thema'],['price','Preis aufsteigend'],['premium','Preis absteigend']].map(([key,t])=>`<option value="${key}" ${key===sort?'selected':''}>${t}</option>`).join('')}
 </select>`;
export function productsPanel(s,ui,{pages,searchTools,zero},shop){
 const query=ui.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const list=GEAR_LIST.filter(p=>{
   if(shop&&ui.affordable&&!affordable(s,p.id))return false;
   if(!shop&&!s.items[p.id]||ui.filter&&ui.filter!==p.topic||ui.group&&ui.group!==p.category)return false;
   return query.every(word=>(p.name+' '+T[p.topic].name+' '+tr(CATEGORIES[p.category])+' '+p.short).toLowerCase().includes(word));
 });
 if(!shop&&!Object.keys(s.items).length)return zero('Noch keine Produkte',btn('nav','Zum Shop','btn','shop'));
 const cost=p=>ask(s,p.id);
 if(shop)ui.page=Math.min(ui.page,Math.max(0,Math.ceil(list.length/12)-1));
 if(shop&&['price','premium'].includes(ui.sort))list.sort((a,b)=>{
   const x=cost(a),y=cost(b);
   return !x||!y?Number(!x)-Number(!y):ui.sort==='price'?x-y:y-x;
 });
 const groups=Object.entries(CATEGORIES).map(([key,name])=>`<option value="${key}" ${ui.group===key?'selected':''}>${tr(name)} · ${fmt(shop?productGroup[key]:Object.keys(s.items).filter(id=>GEAR[id]?.category===key).length)}</option>`).join('');
 return `${shop?buyingGuide(s,ui):''}<div class="toolbar"><select id="product-group" aria-label="Kategorie"><option value="">Alle Kategorien</option>${groups}</select>
 ${searchTools(ui,'Produkt suchen')}</div>
 <div class="minor-row"><strong>${fmt(list.length)} <span>Produkte</span></strong>
 ${shop?sortMenu(ui.sort):''}
 ${btn('catalogInfo',I('Info',16)+'<span>Daten &amp; Quellen</span>','small-link')}</div>
 ${list.length?`<div class="gallery shop-grid">${list.slice(ui.page*12,ui.page*12+12).map(p=>{
   const grade=s.items[p.id]||0,price=cost(p);
   return `<div class="shop-offer">${itemCard(s,p.id)}
      <span class="supply-perk lic-${p.license}">${I('Zap',14,'fill')} <bdi dir="ltr">+${p.license}</bdi> <span>${GEAR_EFFECTS[p.effect]}</span></span>
      ${shop?btn('item','<span>'+(!price?'Maximal':grade?'Upgrade':'Kaufen')+'</span>'+(price?coin(price,17):I('Check',17)),'buy',p.id):
       btn('item',I('Package',15)+'<span>Ausrüsten</span>','small-link',p.id)}
     </div>`;
 }).join('')}</div>`+pages('albumPage',ui.page,Math.ceil(list.length/12)):zero('Keine Treffer',btn('clearCatalog','Alle','btn'))}`;
}

function durability(s,p){
 return `<span class="durability ${p.single?'disposable':'permanent'}">
    ${I(p.single?'Zap':'RotateCcw',15)} <span>${useLabel(p)}</span>
    ${p.single?' <bdi dir="ltr">× '+stock(s,p.id)+'</bdi>':stock(s,p.id)?I('Check',15):''}</span>`;
}
function purchase(s,p){
 if(!editable(s)||(!p.single&&s.actions[p.id]))return '';
 const enough=p.price<=s.credits;
 return `<div class="buy-one">
  ${btn('buyAction','<span>'+(s.actions[p.id]?'Nachkaufen':'Kaufen')+'</span> '+coin(p.price,18),'btn primary',p.id,enough?'':'disabled')}
  ${afterPurchase(s,p.price)}</div>`;
}
export function actionShop(s,ui,{pages,segments,searchTools,zero}){
 const kind=ui.shop,query=ui.q.toLowerCase().trim();
 const matches=Object.values(ACTIONS).filter(p=>p.kind===kind&&matchesFamily(ui,p)&&(!ui.affordable||affordable(s,p.id))&&(!ui.filter||ui.filter===p.topic)
   &&(!ui.stockType||(ui.stockType==='single')===p.single)
   &&(!query||[tr(p.name),tr(familyNames[p.family]),tr(T[p.topic].name),tr(p.text),tr(useLabel(p))].join(' ').toLowerCase().includes(query)));
 // Give each theme one complete row of choices before the next one. Default
 // sorting features a new card and both ends of the price range.
 const sort=ui.sort||'catalog';
 const theme=p=>Object.keys(T).indexOf(p.topic);
 const rank=p=>p.art===12?-6:p.art===2?-5:p.art===0?-4:p.art===17||p.kind==='block'&&p.art===14?-3:p.art===15?-2:p.art===13?-1:p.price;
 matches.sort((a,b)=>sort==='price'?a.price-b.price:sort==='premium'?b.price-a.price:
     theme(a)-theme(b)||rank(a)-rank(b));
 ui.page=Math.min(ui.page,Math.max(0,Math.ceil(matches.length/12)-1));
 return `${buyingGuide(s,ui)}<div class="toolbar supplier-tools">
   ${segments('stockType',[['','Alle'],['single','Einmalig','Zap'],['keep','Dauerhaft','RotateCcw']],ui.stockType)}
   ${searchTools(ui,'Karte suchen')}
   </div>
   ${familyMenu(ui,kind)}
   <div class="minor-row">
     <b>${matches.length} <span>${kind==='item'?'Items':'Blocks'}</span></b>
     ${sortMenu(sort)}
   </div>
   ${matches.length?
    `<div class="gallery rack-grid supplier-grid">${matches.slice(ui.page*12,ui.page*12+12).map(p=>{
     const have=!!s.actions[p.id];
     return `<div class="owned-card">
       ${actionCard(p.id)}${durability(s,p)}
       <p class="effect-brief">${esc(tr(p.text))}</p>
       ${btn('effect','<span>'+(!have?'Kaufen':p.single?'Nachkaufen':'Gesammelt')+'</span>'+(have&&!p.single?I('Check',17):coin(p.price,17)),'buy',p.id)}
     </div>`;
    }).join('')}</div>`+pages('albumPage',ui.page,Math.ceil(matches.length/12)):zero('Keine Treffer',btn('clearCatalog','Alle','btn'))}`;
}
