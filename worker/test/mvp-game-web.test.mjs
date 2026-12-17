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
import {ACTIONS,LABELS} from '../mvpgame/public/tactics.js';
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
 assert.equal(map.match(/<loc>/g).length,15);
 assert.equal(map.match(/<xhtml:link/g).length,15*16);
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
  assert.equal(ld[0]['@type'],'VideoGame');assert.equal(ld[0].url,canonical);
  assert.equal(ld[1].inLanguage,l);assert.equal(ld[2]['@type'],'FAQPage');
  assert.equal(ld[2].mainEntity.length,6);
  assert.deepEqual(ld[0].inLanguage,langs);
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
 for(const page of ['home.css','game.css']){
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
