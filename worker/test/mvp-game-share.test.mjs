import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {gameDb} from './mvp-game-db.mjs';
import {catalog,STAFF} from '../mvpgame/public/world.js';
import {GEAR} from '../mvpgame/public/products.js';
import {SPECIALS,NETWORK,MIRKO} from '../mvpgame/public/specials.js';
import {COLLECTIBLES} from '../mvpgame/public/collectibles.js';
import {affordable,ask,bounds,shopTarget} from '../mvpgame/public/market.js';
import {ACTIONS} from '../mvpgame/public/tactics.js';
import {JUNK} from '../mvpgame/public/junk.js';
import {LANGS,home} from '../mvpgame/public/lang.js';
import {inviteURL,cardURL,linkedin} from '../mvpgame/public/share.js';
import {gameSite} from '../mvpgame/service.js';
import {socialRoute} from '../mvpgame/social.js';
import {printInfo} from '../mvpgame/prints.js';
import {posterSVG} from '../mvpgame/poster.js';

const pub=new URL('../mvpgame/public/',import.meta.url);
const site='https://mvprush.m365.fm';
const model={id:MIRKO,name:'<María & Amir>',photo:false,topics:['m365','azure'],fields:['Cloud & Edge']};
function fixture(t){
 const DB=gameDb();
 t.after(()=>DB.raw.close());
 const edition=(stamp,profiles)=>DB.prepare('INSERT OR REPLACE INTO mvp_game_directory(id,stamp,snapshot) VALUES(1,?,?)')
  .bind(stamp,JSON.stringify({updatedAt:stamp,profiles})).run();
 edition('2027-01',[model]);
 const env={DB,MVP_GAME_SITE:site,MVP_FILES:{fetch(req){
  return new Response(readFileSync(new URL(new URL(req.url).pathname.slice(1),pub)));
 }},MVP_RENDER:{png(svg,fonts){
  assert.ok(/width="1200" height="630"|width="1080" height="1350"/.test(svg));assert.ok(fonts.length>=6);
  return new Uint8Array([137,80,78,71]);
 }}};
 return {DB,edition,load:(path,options)=>gameSite(env,new Request(site+path,options),{waitUntil(){}})};
}
test('Every card, tool, action, training and event has a unique post URL and a valid printable face or portrait source',()=>{
 const people=new Set([MIRKO,...Object.values(SPECIALS).map(k=>k.source).filter(Boolean)]);
 const db=catalog({profiles:[...people].map(id=>({...model,id}))});
 const types=[...Object.keys(COLLECTIBLES),...Object.keys(STAFF),...Object.keys(SPECIALS),...Object.keys(GEAR),...Object.keys(ACTIONS),...Object.keys(JUNK),'training',MIRKO];
 assert.equal(types.length,new Set(types).size);
 const pictures=new Set();
 for(const id of types){
   const card=printInfo(db,id,k=>k,false);
   assert.ok(card&&card.id===id&&card.name&&card.kind&&card.serial&&card.rule&&card.info,id);
   const destination=shopTarget(new URL(card.cta,site).hash);
   if(ACTIONS[id]||GEAR[id]){
     assert.ok(card.sale);
     assert.equal(destination.id,id);
     assert.equal(destination.tab,ACTIONS[id]?.kind||'gear');
     assert.equal(destination.modal,ACTIONS[id]?'effect':'item');
   }else assert.equal(destination,null,id);
   const url=cardURL(id,'de');
   assert.equal(socialRoute(new URL(url).pathname).id,id);
   assert.equal(new URL(linkedin(url)).searchParams.get('url'),url);
   if(card.art)pictures.add('prints/'+card.art.join('-')+'.jpg');
   else assert.ok(card.personal);
 }
 for(const tile of pictures)assert.ok(existsSync(new URL(tile,pub)),tile);
 const svg=posterSVG(printInfo(db,MIRKO,k=>k),k=>k,'');
 assert.ok(!svg.includes('<María'));
 assert.ok(!svg.includes('undefined'));
});
test('A card is a localized public base edition with a PNG, schema and safe return. Retirement ends both routes',async t=>{
 const {load,edition}=fixture(t);
 for(const l of Object.keys(LANGS)){
   const path=home(l)+'card/'+NETWORK+'/';
   const r=await load(path);assert.equal(r.status,200);
   const html=await r.text(),img=home(l)+'og/'+NETWORK+'.png?v=5';
   assert.equal(r.headers.get('content-language'),l);
   assert.ok(html.includes('href="'+home(l)+'play/#linkedin"'));
   assert.ok(html.includes('property="og:image" content="'+site+img+'"'));
   assert.ok(html.includes('property="og:url" content="'+site+path+'"'));
   assert.equal(html.match(/ rel="alternate"/g).length,16);
   assert.ok(!html.includes('undefined'));
   const ld=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
   assert.equal(ld.url,site+path);assert.equal(ld.image,site+img);
   assert.equal(ld.inLanguage,l);
   const png=await load(img);
   assert.equal(png.headers.get('content-type'),'image/png');
   const tall=await load(home(l)+'image/'+NETWORK+'.png?v=5');
   assert.equal(tall.headers.get('content-type'),'image/png');
   assert.match(tall.headers.get('content-disposition'),/MVP-Rush-special-link.png/);
   assert.ok(html.includes('property="og:description" content="MVP Rush!"'));
   assert.ok(html.includes('data-print="'+site+home(l)+'image/'+NETWORK+'.png?v=5"'));
   assert.equal((await load(img,{method:'HEAD'})).body,null);
 }
 const profile=await load('/de/card/'+MIRKO+'/');
 assert.match(profile.headers.get('x-robots-tag'),/noindex/);
 const html=await profile.text();assert.ok(!html.includes('<María'));assert.ok(html.includes('&lt;María &amp; Amir&gt;'));
 assert.ok(!html.includes('Microsoft 365 · Microsoft 365'));
 edition('2027-02',[]);
 for(const id of [MIRKO,NETWORK,'constructor','bad','not-a-product']){
  assert.equal((await load('/de/card/'+id+'/')).status,404,id);
  assert.equal((await load('/de/og/'+id+'.png')).status,404,id);
 }
 assert.equal((await load('/card/azure')).status,301);
 assert.equal((await load('/card/azure/')).status,200);
});
test('Public challenges expose the cost without revealing the host or joining a room, and disappear once accepted or expired',async t=>{
 const {DB,load}=fixture(t);
 const key={code:'ABCD23',token:'a-Bc_DF1234567XY'};
 const url=new URL(inviteURL(key,'de'));
 const data={token:key.token,stake:20,host:{name:'Private consulting',league:4,cards:[MIRKO]}};
 DB.raw.exec("INSERT INTO mvp_game_players(pid,rev,state,touched) VALUES('one',1,'{}',0),('two',1,'{}',0)");
 DB.prepare("INSERT INTO mvp_game_rooms(code,host,rev,data,expires) VALUES(?,'one',1,?,?)")
  .bind(key.code,JSON.stringify(data),Math.floor(Date.now()/1000)+1800).run();
 const page=await load(url.pathname);
 assert.equal(page.status,200);
 assert.equal(page.headers.get('cache-control'),'private,no-store');
 assert.match(page.headers.get('x-robots-tag'),/noindex/);
 const html=await page.text();
 assert.ok(html.includes('#join='+key.code+'.'+key.token));assert.match(html,/Liga 4 · Einsatz 20 C/);
 assert.ok(!html.includes(MIRKO)&&!html.includes('Private consulting'));
 assert.equal((await load(url.pathname.replace('XY/','X2/'))).status,410);
 assert.equal(DB.prepare('SELECT guest FROM mvp_game_rooms').first().guest,null);
 DB.raw.exec("UPDATE mvp_game_rooms SET guest='two'");
 assert.equal((await load(url.pathname)).status,410);
 DB.raw.exec('UPDATE mvp_game_rooms SET guest=NULL,expires=1');
 assert.equal((await load(url.pathname)).status,410);
 assert.equal((await load('/challenge/'+key.code+'/')).status,404);
});

test('Purchasable actions and products use real wallet balance, remaining copies and next upgrade costs',()=>{
 const s={items:{},actions:{},credits:26};
 const single='item-azure-12',durable='block-azure-12';
 assert.deepEqual(bounds('item'),[[18,42],[135,205]]);
 assert.deepEqual(bounds('block','azure'),[[28,48],[140,295]]);
 assert.equal(ask(s,single),26);assert.ok(affordable(s,single));
 s.actions[single]=3;assert.ok(affordable(s,single));
 assert.equal(ask(s,durable),295);assert.ok(!affordable(s,durable));
 s.credits=295;assert.ok(affordable(s,durable));
 s.actions[durable]=1;
 assert.equal(ask(s,durable),0);assert.ok(!affordable(s,durable));
 s.credits=180;assert.ok(affordable(s,'data'));s.items.data=1;
 assert.equal(ask(s,'data'),290);assert.ok(!affordable(s,'data'));
 s.items.data=10;s.credits=10000;assert.ok(!affordable(s,'data'));
 for(const [fragment,tab] of [['#items','item'],['#products','gear'],['#blocks','block'],['#packs','packs']]){
   assert.deepEqual(shopTarget(fragment),{tab});
 }
 for(const fragment of ['#offer=__proto__','#offer=constructor','#offer=event-treff','#offer=item-azure-12&buy=1','#offer=bad','#offer=//test'])assert.equal(shopTarget(fragment),null);
});
test('Shared merchandise opens the exact offer in each language. No click on a public card makes a purchase.',async t=>{
 const {load}=fixture(t);
 for(const l of Object.keys(LANGS))for(const id of ['item-azure-12','block-azure-12','data']){
   const r=await load(home(l)+'card/'+id+'/');
   assert.equal(r.status,200);
   const html=await r.text();
   const product=ACTIONS[id]||GEAR[id];
   const path=home(l)+'play/?topic='+product.topic+'#offer='+id;
   assert.ok(html.includes('href="'+path+'"'));
   assert.ok(!html.includes('buyAction')&&!html.includes('buyProduct'));
 }
});
