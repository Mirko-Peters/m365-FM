import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {LANGS,home,rtl} from '../mvpgame/public/lang.js';
import {T,TOPICS} from '../mvpgame/public/world.js';
import {ACTIONS} from '../mvpgame/public/tactics.js';
import {features,selectedMoves,pool,entry,inventory} from '../mvpgame/public/catalog.js';
import {printInfo} from '../mvpgame/prints.js';
import {gameSite} from '../mvpgame/service.js';
import {guideRoute,guideSections} from '../mvpgame/guide.js';
import {activity,universal} from '../mvpgame/app-links.js';
import {copy} from '../mvpgame/landing-copy.js';

const site='https://mvprush.m365.fm';
const env={MVP_GAME_SITE:site,MVP_FILES:{async fetch(req){
 const path=new URL(req.url).pathname;
 return new Response(readFileSync(new URL('../mvpgame/public'+path,import.meta.url)));
}}};
const load=(path,more={},method='GET')=>gameSite({...env,...more},new Request(site+path,{method}));
const urls=xml=>Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),x=>x[1]);
const ld=body=>JSON.parse(body.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
test('The guide lists all impersonal cards exactly once. Each action mechanic has one example in the sitemap',()=>{
 assert.equal(inventory.length,new Set(inventory).size);
 assert.ok(inventory.length>5000);
 const unique=new Set(Object.values(ACTIONS).map(a=>a.name));
 const examples=Object.values(selectedMoves).flat().map(x=>ACTIONS[x].name);
 assert.equal(examples.length,unique.size);
 assert.deepEqual(new Set(examples),unique);
 for(const id of inventory){
  const card=printInfo({people:{}},id,x=>x,false);
  assert.ok(card&&!card.personal,id);
  const x=entry(id,s=>s);
  assert.equal(card.name,x.name);assert.ok(x.info&&x.meta,id);
  if(x.topic)assert.ok(T[x.topic],id);
 }
 assert.equal(features.length,new Set(features).size);
 assert.ok(features.every(x=>inventory.includes(x)));
 assert.ok(pool('azure').includes('item-azure-17'));
 assert.equal(pool('azure').includes('item-bi-17'),false);
});
test('Every localized guide has a crawlable canonical, reciprocal alternates, topic strategy and live entry points',async()=>{
 const maps=await Promise.all(['/sitemap.xml','/sitemap-cards.xml'].map(async path=>{
   const r=await load(path);
   assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/^application\/xml/);
   assert.equal(r.headers.get('x-robots-tag'),null);return urls(await r.text());
 }));
 const robots=await (await load('/robots.txt')).text();
 for(const path of ['/sitemap.xml','/sitemap-cards.xml'])assert.ok(robots.includes('Sitemap: '+site+path));
 const all=new Set(maps.flat()),langs=Object.keys(LANGS);
 assert.equal(all.size,langs.length*(3+guideSections.length+features.length));
 assert.equal(all.size,maps[0].length+maps[1].length);
 for(const u of all)assert.doesNotMatch(u,/\/(play|challenge|win|visit|directory|hero|portrait|auth|api|image|og)\/|special-(?!youtube\/)|[?#]|[a-f0-9]{8}-[a-f0-9]{4}-/);
 for(const l of langs){
  const base=home(l),c=copy[l],reached=new Set();
  assert.ok((await (await load(base)).text()).includes('href="'+base+'cards/"'));
  for(const section of guideSections){
   const path=base+section,url=site+path,r=await load(path);
   assert.ok(all.has(url),path);assert.equal(r.status,200,path);
   assert.equal(r.headers.get('content-language'),l);assert.equal(r.headers.get('x-robots-tag'),null);
   const html=await r.text();
   assert.match(html,/name="robots" content="index,follow,max-image-preview:large"/);
   assert.ok(html.includes('rel="canonical" href="'+url+'"'));
   assert.ok(html.includes('<html lang="'+l+'" dir="'+(rtl(l)?'rtl':'ltr')+'">'));
   assert.ok(!html.includes('undefined'));assert.equal(html.match(/<h1 /g).length,1);
   for(const k of [...langs,'x-default'])assert.ok(html.includes('hreflang="'+k+'" href="'+site+home(k==='x-default'?'en':k)+section+'"'));
   const [page,trail]=ld(html)['@graph'];
   assert.equal(page['@type'],'CollectionPage');assert.equal(page.url,url);
   assert.equal(trail['@type'],'BreadcrumbList');assert.equal(trail.itemListElement.at(-1).item,url);
   const topic=guideRoute(path).topic;
   if(topic){
     assert.ok(html.includes('href="'+base+'play/?topic='+topic+'"'));
     assert.equal(page.description,c.tips[TOPICS.findIndex(x=>x.id===topic)]);
   }else assert.equal(page.mainEntity.itemListElement.length,12);
   for(const m of html.matchAll(/href="([^"]*\/card\/[a-z0-9-]+\/)"/g)){reached.add(site+m[1]);assert.ok(all.has(site+m[1]),m[1]);}
  }
  for(const k of features)assert.ok(reached.has(site+base+'card/'+k+'/'),l+' '+k);
 }
});
test('All recommended editions link back to the guide, render with schema, and have a unique URL and social image',async()=>{
 const map=urls(await (await load('/sitemap-cards.xml')).text());
 assert.equal(map.length,features.length*Object.keys(LANGS).length);
 for(const u of map){
  const path=new URL(u).pathname,r=await load(path);
  assert.equal(r.status,200,u);assert.equal(r.headers.get('x-robots-tag'),null,u);
  const html=await r.text(),data=ld(html),trail=data.mainEntityOfPage.breadcrumb.itemListElement;
  assert.equal(data.url,u);assert.equal(trail.at(-1).item,u);
  assert.equal(trail[1].item,site+home(data.inLanguage)+'cards/');
  assert.ok(html.includes('rel="canonical" href="'+u+'"'));assert.ok(html.includes('class="small-link card-guide"'));
  assert.ok(html.includes('property="og:image" content="'+data.image+'"'));assert.match(data.image,/\/og\/[a-z0-9-]+\.png\?v=5$/);
  assert.equal(html.match(/ rel="alternate"/g).length,16);
 }
});
test('Guide paths redirect to the exact canonical and reject unexpected themes and languages',async()=>{
 for(const path of ['/cards','/de/cards','/ar/cards/bi']){
   const reply=await load(path+'?utm_source=test');
   assert.equal(reply.status,301);assert.equal(reply.headers.get('location'),site+path+'/');
 }
 for(const path of ['/bad/cards/','/de/cards/constructor/','/de/cards/random/','/de/cards/nothing/here/'])assert.equal((await load(path)).status,404);
 assert.equal((await load('/cards/',{},'HEAD')).body,null);
 assert.equal((await load('/sitemap-cards.xml',{},'HEAD')).body,null);
});
test('App and Universal Links never publish fake signing identities, secrets, or authorization routes',async()=>{
 const certs=['first','second'].map(s=>createHash('sha256').update(s).digest('hex').toUpperCase().match(/../g).join(':'));
 for(const path of [activity,universal]){
   for(const extra of [{},{MVP_ANDROID_CERT_SHA256:'bad',MVP_APPLE_APP_ID_PREFIX:'invalid'}])assert.equal((await load(path,extra)).status,404);
 }
 const cfg={MVP_ANDROID_CERT_SHA256:certs.join(',').toLowerCase(),MVP_APPLE_APP_ID_PREFIX:'XY1234ABCD'};
 const android=await load(activity,cfg);
 assert.match(android.headers.get('content-type'),/^application\/json/);
 const [entry]=await android.json();
 assert.equal(entry.target.package_name,'fm.m365.mvprush');
 assert.deepEqual(entry.target.sha256_cert_fingerprints,certs);
 const apple=await load(universal,cfg);
 assert.match(apple.headers.get('content-type'),/^application\/json/);
 const [ios]=(await apple.json()).applinks.details;
 assert.deepEqual(ios.appIDs,['XY1234ABCD.fm.m365.mvprush']);
 for(const l of Object.keys(LANGS))for(const path of ['play/','cards/*','card/*','win/*','challenge/*'])
    assert.ok(ios.components.some(c=>c['/']===home(l)+path));
 assert.doesNotMatch(JSON.stringify(ios),/auth|oauth|visit|api|portrait|directory/);
});
