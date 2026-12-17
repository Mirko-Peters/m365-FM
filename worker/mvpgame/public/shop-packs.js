import {afterPurchase} from './arsenal.js';
import {TOPICS,T,SHOP_PACKS,odds} from './world.js';
import {tr} from './lang.js';
import {icon as I} from './icons.js';
import {esc,foil,coin,btn} from './view.js';

const quality=tier=>'<strong class="quality q-'+tier+'">'+SHOP_PACKS[tier].label+'</strong>';
const price=tier=>coin(SHOP_PACKS[tier].price,17);
const wrap=(t,tier)=>`<span class="store-foil grade-${tier}">${foil(t,SHOP_PACKS[tier].count)}${quality(tier)}</span>`;
function choose(s,tier){
 const tile=(o,i)=>{
  const rate=odds(s,'shop',i);
  const bonus=o.second?'<small>50 % · <span>2. MVP</span></small>':'';
  return btn('packTier',`<span class="pt-name">${quality(i)}${I(tier===i?'Check':o.art,19)}</span>
    ${o.only?'':`<bdi>${rate} % <span>MVP</span>${bonus}</bdi>`}
    <span class="pt-foot"><span>${o.count} <span>Karten</span></span>${price(i)}</span>`,
    'pack-choice qt-'+i+(tier===i?' chosen':''),i,'aria-pressed="'+(tier===i)+'"');
 };
 const group=only=>SHOP_PACKS.map((p,i)=>!!p.only===only?tile(p,i):'').join('');
 return `<div class="pack-choices" role="group" aria-label="Booster wählen">${group(false)}</div>
   <div class="pack-choices supplies" role="group" aria-label="Ausrüstung">${group(true)}</div>`;
}
function pity(s){
 return `<div class="pack-pity${s.pity>=4?' gift':''}">
    <span class="pity-meter" dir="ltr" aria-hidden="true">${[1,2,3,4].map(i=>'<i class="'+(s.pity>=i?'on':'')+'"></i>').join('')}${I('Star',16,'fill')}</span>
    <span><span>Booster ohne MVP</span> · <bdi dir="ltr">${s.pity} / 4</bdi></span>
    <span>${s.pity>=4?'1 MVP garantiert':'Nach vier Boostern ohne MVP ist die nächste seltene Karte garantiert.'}</span>
  </div>`;
}
function inside(p){
 if(p.only==='product')return tr('Nur Karten dieser Art aus deinem Thema. Keine MVPs.');
 if(p.only)return tr('4 verschiedene Einwegkarten aus deinem Thema. Mit 12,5 % Chance ist die vierte Karte dauerhaft.');
 if(p.second)return tr('16 Karten mit einem garantierten MVP. 50 % Chance auf einen zweiten MVP, sonst gibt es ein weiteres Produkt.');
 return tr('2 Spezialisten, 1 Produkt, 1 Training, {0} Aktionskarten und 1 MVP oder Bürokram.',p.count-5);
}
function conditions(s,o){
 return o.only||o.second?`<div class="pack-pity steady">${I('ShieldCheck',20)} <span>Der Pechschutz bleibt bei diesem Paket unverändert.</span> <bdi dir="ltr">${s.pity} / 4</bdi></div>`:pity(s);
}
export function packShop(s,tier=0){
 const o=SHOP_PACKS[tier];
 return `${choose(s,tier)}<div class="offer-summary" aria-live="polite">
   <strong>${o.label}</strong><span>${esc(inside(o))}</span></div>
   ${conditions(s,o)}
   <div class="gallery shop-grid">${TOPICS.map(t=>`<div class="shop-offer">
     ${btn('packInfo',wrap(t,tier),'mini-foil',t.id,'aria-label="'+esc(tr(t.name)+' · '+tr(o.label))+'"')}
     ${btn('packInfo','<span>Öffnen</span>'+price(tier),'buy',t.id)}
   </div>`).join('')}</div>`;
}
export function packDetails(s,id,tier=0){
 const t=T[id],o=SHOP_PACKS[tier],total=o.price;
 const can=s.starter&&!s.inbox.length&&!s.pack&&!s.battle&&!s.room&&!s.report&&s.credits>=total;
 return `<div class="purchase">
   <div class="detail-foil">${wrap(t,tier)}</div>
   <div class="purchase-info"><div class="purchase-kind">${quality(tier)} · ${o.count} <span>Karten</span></div>
     <h3>${odds(s,'shop',tier)} % <span>MVP-Chance</span></h3>
     <p>${esc(inside(o))}</p>
     <small>Eventkarten gibt es nur bei Aktionen.</small>
   </div>
   ${conditions(s,o)}
   <div class="purchase-action">
    ${!s.starter?btn('nav','Starter wählen','btn primary','game'):btn('buyPack','<span>Kaufen</span> · '+coin(total),'btn primary',id,can?'':'disabled')}
    ${s.inbox.length||s.pack?btn('nav','Zum Booster','small-link','game'):afterPurchase(s,total,'Mindestens übrig')}
   </div>
  </div>`;
}

export function packReceipt(pack){
 if(pack.kind!=='shop'||!pack.receipt)return '';
 const {price,rebate}=pack.receipt;
 return `<div class="pack-receipt">
  <span><span>Booster</span> ${coin(price,17)}</span>
  <span class="rebate"><span>Doppelte Karten</span> <bdi dir="ltr">+${coin(rebate,17)}</bdi></span>
  <span><span>Gesamtkosten</span> ${coin(price-rebate,17)}</span>
 </div>`;
}
