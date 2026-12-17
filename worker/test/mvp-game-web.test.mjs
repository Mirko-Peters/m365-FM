import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {LANGS,rtl,home,game} from '../mvpgame/public/lang.js';
import {LANGS as community} from '../src/util.js';
import {copy} from '../mvpgame/landing-copy.js';
import {gameSite} from '../mvpgame/service.js';
import {TOPICS,SKILLS,PATHS,TACTICS,QUALITY} from '../mvpgame/public/world.js';
import {QUIRKS} from '../mvpgame/public/quirks.js';
import {ROLES} from '../mvpgame/public/meeting.js';
import {ACTIONS,LABELS,familyNames,useRule} from '../mvpgame/public/tactics.js';
import {JUNK} from '../mvpgame/public/junk.js';
import {researchHints} from '../mvpgame/public/firm.js';
import {GEAR_EFFECTS} from '../mvpgame/public/products.js';

const site='https://mvprush.m365.fm';
const publicDir=new URL('../mvpgame/public/',import.meta.url);
const file=name=>readFileSync(new URL(name,publicDir));
const load=(url,options)=>gameSite({MVP_GAME_SITE:site,MVP_FILES:{fetch(req){
 const path=new URL(req.url).pathname;
 return new Response(file(path==='/'?'index.html':path.slice(1)));
}}},new Request(site+url,options));
test('Search engines get 15 unique complete landing pages and reciprocal translations. The game stays out of search',async()=>{
 const langs=Object.keys(LANGS),titles=new Set(),descriptions=new Set();
 assert.deepEqual(langs,['en',...community]);
 const map=await (await load('/sitemap.xml')).text();
 assert.equal(map.match(/<loc>/g).length,240);
 assert.equal(map.match(/<xhtml:link/g).length,240*16);
 assert.match(await (await load('/robots.txt')).text(),/Disallow: \/portrait\/[\s\S]+sitemap\.xml/);
 for(const l of langs){
  const r=await load(home(l));
  assert.equal(r.status,200);assert.equal(r.headers.get('content-language'),l);
  assert.equal(r.headers.get('x-robots-tag'),null);
  const html=await r.text();
  assert.ok(html.includes(`<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">`));
  const canonical=site+home(l);
  assert.ok(map.includes('<loc>'+canonical+'</loc>'));
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
  assert.equal(html.match(/<h1 /g).length,1);assert.equal(html.match(/ rel="alternate"/g).length,16);
  assert.ok(!html.includes('undefined'));
  const ld=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  assert.deepEqual(ld[0]['@type'],['VideoGame','WebApplication']);assert.equal(ld[0].url,canonical);
  assert.equal(ld[1].inLanguage,l);assert.equal(ld[2]['@type'],'FAQPage');
  assert.equal(ld[2].mainEntity.length,6);
  assert.deepEqual(ld[0].inLanguage,langs);
  const website=ld.find(x=>x['@type']==='WebSite');
  assert.equal(website.name,'MVP Rush!');assert.equal(website.url,site+'/');
  assert.equal(ld[1].isPartOf['@id'],website['@id']);
  assert.deepEqual(website.inLanguage,langs);
  assert.ok(!html.includes('google-site-verification'));
  for(const lang of langs)assert.ok(html.includes(`hreflang="${lang}" href="${site+home(lang)}"`));
  for(const t of TOPICS)assert.ok(html.includes(`href="${game(l)}?topic=${t.id}"`));
  titles.add(copy[l].title);descriptions.add(copy[l].meta);
  const app=await load(game(l));
  assert.match(app.headers.get('x-robots-tag'),/noindex/);
  const shell=await app.text();
  assert.ok(shell.includes(`<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">`));
  assert.ok(shell.includes('src="/app.js"'));
  if(l!=='de')assert.ok(shell.includes(`href="/locales/${l}.js"`));
 }
 assert.equal(titles.size,15);assert.equal(descriptions.size,15);
 assert.equal((await load('/en')).headers.get('location'),site+'/');
 assert.equal((await load('/de/play?topic=bi')).headers.get('location'),site+'/de/play/?topic=bi');
 assert.equal((await load('/de/',{method:'HEAD'})).body,null);
 assert.equal((await load('/zz/')).status,404);
 assert.equal((await load('/../secrets.txt')).status,404);
});
test('Translated text and interpolations have complete key parity',async()=>{
 const expected=Object.keys((await import('../mvpgame/public/locales/en.js')).default).sort();
 assert.ok(expected.length>500);
 const tokens=s=>(s.match(/\{\d+\}/g)||[]).sort();
 for(const l in LANGS){
  assert.deepEqual(Object.keys(copy[l]).sort(),Object.keys(copy.de).sort());
  if(l==='de')continue;
  const dict=(await import('../mvpgame/public/locales/'+l+'.js')).default;
  assert.deepEqual(Object.keys(dict).sort(),expected);
  for(const key of expected){
   assert.ok(dict[key].trim(),l+' / '+key);
   assert.deepEqual(tokens(dict[key]),tokens(key),l+' / '+key);
  }
 }
});
test('Every playable talent, tactic, card effect and collectible has translated text',async()=>{
 const keys=new Set([
  ...Object.values(ROLES).flatMap(r=>[r.name,r.base,...r.abilities.flat()]),
  ...Object.values(familyNames),...Object.values(ACTIONS).map(useRule),
  'Meetingraum','Großer Pitch','Übergabe','MVP-Fähigkeiten','Alle Rollen',
  ...QUIRKS.flat(),...researchHints,...GEAR_EFFECTS,...QUALITY,...Object.values(LABELS),
  ...Object.values(JUNK).map(v=>v.name),...PATHS.map(p=>p.name),
  ...TACTICS.flatMap(t=>[t.name,t.tip]),
  ...[...SKILLS,...Object.values(ACTIONS)].flatMap(v=>[v.name,v.text]),
 ]);
 for(const l in LANGS){
  if(l==='de')continue;
  const dict=(await import('../mvpgame/public/locales/'+l+'.js')).default;
  assert.deepEqual([...keys].filter(k=>!Object.hasOwn(dict,k)||!dict[k].trim()),[],l);
 }
});
test('Local fonts, images and models are present. Only allowlisted static assets are served',async()=>{
 for(const page of ['home.css','game.css','rush.css','contests.css']){
  const css=file(page).toString();
  for(const m of css.matchAll(/url\(['"]?\/([^"')]+)/g)){
   assert.ok(existsSync(new URL(m[1],publicDir)),m[1]);
  }
 }
 const model=await load('/silhouette.tflite');
 assert.equal(model.status,200);
 const digest=createHash('sha256').update(new Uint8Array(await model.arrayBuffer())).digest('base64');
 assert.ok(file('silhouette.js').toString().includes(digest));
 const asset=await load('/art/share.webp');
 assert.ok(asset.ok);
 assert.equal(asset.headers.get('x-robots-tag'),null);
 assert.equal((await load('/app.js')).headers.get('x-content-type-options'),'nosniff');
 assert.equal((await load('/index.html')).headers.get('location'),site+'/');
});

import {gameDb} from './mvp-game-db.mjs';
import {HEROES} from '../mvpgame/public/heroes.js';
import {catalog} from '../mvpgame/public/world.js';
import {esc} from '../mvpgame/public/view.js';
import {examples} from '../mvpgame/showcase.js';
import {releases} from '../mvpgame/landing.js';
import {MIRKO} from '../mvpgame/public/specials.js';

function withProfiles(profiles){
 const DB=gameDb(),stamp='2026-12-17T00:00:00Z';
 DB.prepare('INSERT INTO mvp_game_directory(id,stamp,snapshot) VALUES(1,?,?)')
   .bind(stamp,JSON.stringify({updatedAt:stamp,profiles})).run();
 const env={DB,MVP_GAME_SITE:site,MVP_FILES:{fetch(req){
   const path=new URL(req.url).pathname;
   return new Response(file(path.slice(1)));
 }}};
 return (url,options)=>gameSite(env,new Request(site+url,options));
}
const demoProfiles=Array.from(HEROES,([id,index])=>({
 id,name:index===0?'One & "Two"':id===MIRKO?'Mirko Peters':'Demo '+index,topics:['azure','m365'],photo:true,fields:[]
}));
test('10 different trios of 32 distinct static prints respect the current MVP edition',async()=>{
 const local=withProfiles(demoProfiles),hashes=new Set();
 for(const [id,index] of HEROES){
   const pic=await local('/hero/'+id+'.jpg');
   assert.equal(pic.status,200);
   assert.equal(pic.headers.get('content-type'),'image/jpeg');
   assert.match(pic.headers.get('x-robots-tag'),/noindex/);
   const bytes=Buffer.from(await pic.arrayBuffer());
   assert.equal(bytes.readUInt16BE(0),0xffd8);
   assert.deepEqual(bytes,file('prints/hero-'+index+'.jpg'));
   hashes.add(createHash('sha256').update(bytes).digest('hex'));
 }
 assert.equal(hashes.size,32);
 const html=await (await local('/de/')).text();
 assert.match(html,/One &amp; &quot;Two&quot;/);
 assert.match(html,/class="beta"/);
 const ids=[...html.matchAll(/class="rush-pick" href="\/de\/card\/([a-f0-9-]{36})\//g)].map(m=>m[1]);
 assert.equal(ids.length,30);assert.equal(new Set(ids).size,30);
 for(const id of ids)assert.ok(html.includes('src="/hero/'+id+'.jpg"'));
 assert.equal((await local('/prints/hero-1.jpg')).status,404);
 const reduced=demoProfiles.slice(1).map(p=>p.id===MIRKO?{...p,photo:false}:p);
 const next=withProfiles(reduced);
 const examplesNow=examples(catalog({profiles:reduced}));
 assert.equal(new Set(examplesNow.map(p=>p.id)).size,30);
 for(const id of [ids[0],MIRKO]){
   assert.equal((await next('/hero/'+id+'.jpg')).status,404);
   assert.ok(!examplesNow.some(p=>p.id===id));
 }
 assert.equal(examples(catalog({profiles:demoProfiles.slice(0,5)})).length,3);
 assert.equal(examples(catalog({profiles:demoProfiles.slice(0,2)})).length,0);
});
test('Creator profile and change log are localized and linked, visible answers agree with structured data',async()=>{
 const local=withProfiles(demoProfiles);
 for(const l in LANGS){
   const root=home(l),homeHtml=await (await local(root)).text();
   for(const path of ['updates/','about/mirko-peters/']){
     assert.ok(homeHtml.includes('href="'+root+path+'"'));
     assert.equal((await local(root+path.slice(0,-1))).headers.get('location'),site+root+path);
     const r=await local(root+path);
     assert.equal(r.status,200);assert.equal(r.headers.get('content-language'),l);
     const html=await r.text();
     assert.ok(html.includes('<link rel="canonical" href="'+site+root+path+'">'));
     assert.equal(html.match(/ rel="alternate"/g).length,16);
     assert.equal(html.match(/<h1 /g).length,1);
     assert.ok(!html.includes('undefined'));
     const ld=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
     if(path==='updates/'){
       assert.equal(ld['@type'],'CollectionPage');
       assert.equal(ld.breadcrumb.itemListElement[1].item,site+root+path);
       assert.equal(ld.isPartOf['@id'],site+'/#site');
       assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'));
       assert.ok(html.includes('property="og:image:width" content="1200"'));
       assert.equal(ld.mainEntity.itemListElement.length,releases.length);
       for(const [id,,,icon,key] of releases){
         assert.ok(html.includes('id="'+id+'"')&&copy[l][key]&&copy[l][key+'Text'],id+' / '+l);
       }
     }else{
       const g=ld['@graph'];
       assert.equal(g[0]['@type'],'ProfilePage');assert.equal(g[0].mainEntity['@id'],g[1]['@id']);
       assert.equal(g[1].name,'Mirko Peters');assert.ok(g[1].sameAs.some(x=>x.endsWith(MIRKO)));
       assert.equal(html.match(/class="bio-print"/g).length,3);
       for(const q of g.find(v=>v['@type']==='FAQPage').mainEntity){
         assert.ok(html.includes(esc(q.name))&&html.includes(esc(q.acceptedAnswer.text)),q.name);
       }
     }
   }
 }
});
test('Only an explicit deployment token on the domain root can confirm Search Console ownership',async()=>{
 const token='Probe_token-for-local-tests_1-2-3-4';
 const tag='<meta name="google-site-verification" content="'+token+'">';
 const check=async (path,owner)=> {
   const env={MVP_GAME_SITE:site,MVP_GOOGLE_SITE_VERIFICATION:owner};
   return (await gameSite(env,new Request(site+path))).text();
 };
 const homepage=await check('/',token);
 assert.ok(homepage.split('</head>')[0].includes(tag));
 assert.equal(homepage.split(tag).length,2);
 for(const value of [undefined,5,{token},[token],'tiny',token.repeat(8),token+'"><script>',token+' ',token+'\n']){
  const html=await check('/?google-site-verification='+token,value);
  assert.ok(!html.includes('google-site-verification'));
 }
 for(const path of ['/de/','/updates/','/de/about/mirko-peters/','/robots.txt','/sitemap.xml','/sitemap-cards.xml']){
   assert.ok(!(await check(path,token)).includes(token));
 }
});
