import {copy} from './landing-copy.js';
import {printFor} from './prints.js';
import {esc,logo} from './public/view.js';
import {T} from './public/world.js';
import {home,game,rtl,LANGS} from './public/lang.js';
import {cardURL,inviteURL,linkedin} from './public/share.js';
import {icon as I} from './public/icons.js';
import {poster} from './poster.js';
import {sharedWin} from './wins.js';
const site='https://mvprush.m365.fm';
const words=new Map();
export async function translate(env,l){
 if(l==='de')return k=>k;
 if(!words.has(l)){
  const file=await env.MVP_FILES.fetch(new Request(site+'/locales/'+l+'.js'));
  if(!file.ok)throw Error('Missing translation');
  const text=await file.text();
  // The deployment contains a JSON object with a single ESM export header.
  const entries=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));
  words.set(l,entries);
 }
 const data=words.get(l);
 return k=>Object.hasOwn(data,k)?data[k]:k;
}
export function socialRoute(path){
 const win=/^\/(?:([a-z]{2})\/)?win\/([\w-]{32})\/(?:(image|og)\.png)?$/.exec(path);
 if(win&&(!win[1]||Object.hasOwn(LANGS,win[1])))return {l:win[1]||'en',token:win[2],type:win[3]||'win',award:true};
 const m=/^\/(?:([a-z]{2})\/)?(?:(card)\/([a-z0-9-]{2,58})\/?|(challenge)\/([A-HJ-NP-Z2-9]{6})\.([\w-]{16})\/?|(og|image)\/([a-z0-9-]{2,58})\.png)$/.exec(path);
 if(!m||m[1]&&!Object.hasOwn(LANGS,m[1]))return null;
 return {l:m[1]||'en',type:m[2]||m[4]||m[7],id:m[3]||m[8],code:m[5],token:m[6]};
}
const imgURL=(id,l,tall=false)=>site+home(l)+(tall?'image':'og')+'/'+id+'.png?v=5';
function document(l,{title,description,url,img,main,schema,langs,crawl,ogTitle=title,ogDescription=description}){
 const t=copy[l];
 return `<!doctype html>
<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#07152f">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${crawl?'index,follow,max-image-preview:large':'noindex,follow,noarchive'}">
<link rel="canonical" href="${esc(url)}">
${langs?Object.keys(LANGS).concat('x-default').map(k=>`<link rel="alternate" hreflang="${k}" href="${esc(langs(k==='x-default'?'en':k))}">`).join('\n'):''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="MVP Rush! · M365.FM">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDescription)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:secure_url" content="${esc(img)}">
<meta property="og:image:type" content="${img.includes('.png')?'image/png':'image/webp'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(img)}">
<link rel="icon" href="/art/icon-96.png" type="image/png">
<link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/rush.css">
${schema?`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`:''}
<script type="module" src="/social-page.js"></script>
</head><body class="public-edition">
<div id="app"><header class="topbar"><div class="top-inner">
 <a class="brand" aria-label="MVP Rush!" href="${home(l)}">${logo()}</a>
 <a href="${home(l)}#rules" class="small-link">${esc(t.rules)}${I('ChevronRight',18)}</a>
</div></header>
<main>${main}</main>
<footer><span><a href="https://www.m365.fm/">M365.FM</a>${esc(t.fan)}</span>
<span><a class="host-link" href="${home(l)}about/mirko-peters/">${esc(t.aboutMirko)}</a><a class="release-link" href="${home(l)}updates/">${esc(t.updates)}</a><a href="https://www.m365.fm/impressum/">${esc(t.legal)}</a><a href="https://www.m365.fm/datenschutz/">${esc(t.privacy)}</a></span></footer>
</div></body></html>`;
}
function cardPage(c,l,t){
 const name=c.name,topic=c.topic?t(T[c.topic].name):c.category;
 const title=name+' · '+c.kind+(c.sale&&c.topic?' · '+topic:'')+' | MVP Rush!';
 const url=cardURL(c.id,l),img=imgURL(c.id,l);
 const description=[topic,c.role,c.info,c.perk+' · '+c.rule].filter(Boolean).join(' – ').slice(0,265);
 const schema={'@context':'https://schema.org','@type':'CreativeWork',name,description,image:img,url,inLanguage:l,
  identifier:c.serial,genre:copy[l].tag,isPartOf:{'@type':'VideoGame',name:'MVP Rush!',url:site+home(l)},about:topic};
 const guide=home(l)+'cards/',themeLink=guide+(c.topic?c.topic+'/':'');
 const trail=[['MVP Rush!',site+home(l)],[copy[l].guide,site+guide],...(c.topic?[[topic,site+themeLink]]:[]),[name,url]];
 if(!c.personal)schema.mainEntityOfPage={'@type':'WebPage',url,breadcrumb:{'@type':'BreadcrumbList',
   itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}};
 const main=`<div class="public-print" style="--tint:${c.tint}">
 <div class="exhibit">${c.face}</div>
 <article>
   <a class="small-link card-guide" href="${themeLink}">${I('ChevronLeft',18,'flip')}${esc(copy[l].guide+(c.topic?' · '+topic:''))}</a>
   <div class="print-label"><span class="sticker">${esc(c.kind)}</span><bdi dir="ltr">${esc(c.serial)}</bdi></div>
   <h1 class="headline${name.length>32||name.split(/\s/).some(k=>k.length>16)?' long':''}" dir="auto">${esc(name)}</h1>
   <h2>${esc([...new Set([topic,...c.category.split(' · ')])].join(' · '))}</h2>
   <p>${esc(c.info)}</p>${c.channel?`<a class="small-link" href="${esc(c.channel)}" target="_blank" rel="noopener noreferrer" dir="ltr">@m365-show · YouTube ${I('ExternalLink',15)}</a>`:''}
   <div class="habit-box"><b>${I('Sparkles',19)} ${esc(c.perk)}</b>${esc(c.rule)}</div>
   ${c.role?`<div class="share-role"><b>${I('UsersRound',17)} ${esc(c.role)}</b> ${esc(c.roleText)}
    ${c.levels.length?`<details><summary>${esc(t('MVP-Fähigkeiten'))} · 3 / 5 / 8 / 10</summary>
     <ol>${c.levels.map(([n,key,desc])=>`<li><strong>${n} · ${esc(key)}</strong> ${esc(desc)}</li>`).join('')}</ol></details>`:''}</div>`:''}
   <div class="public-cta">
    <a href="${game(l)+c.cta}" class="btn primary big">${I('Gamepad2',21)} ${esc(c.sale?t('Zum Shop'):c.cta.startsWith('#')?t('Karte freischalten'):copy[l].play)} ${I('ArrowRight',21)}</a>
    ${imageActions(t,imgURL(c.id,l,true),url)}
   </div><small>${esc(copy[l].guest)}</small>
 </article></div>`;
 return document(l,{title,url,img,description,main,schema,ogTitle:name,ogDescription:'MVP Rush!',langs:k=>cardURL(c.id,k),crawl:!c.personal});
}
function imageActions(t,src,url){
 return `<button class="share-post" type="button" data-print="${esc(src)}">
   <span class="in-logo">in</span>${esc(t('Bild für LinkedIn'))} ${I('Share2',16)}</button>
   <a class="small-link" href="${esc(linkedin(url+'?art=4'))}" rel="noopener noreferrer" target="_blank">${esc(t('Als Link teilen'))} ${I('ExternalLink',14)}</a>`;
}
function winPage(r,t,c,page){
 const {l,token}=r,url=site+home(l)+'win/'+token+'/',img=url+'og.png',src=url+'image.png';
 const title=c.name+' · MVP Rush!',description=(c.count?c.count+' · ':'')+c.info;
 const main=`<div class="public-print win-print" style="--tint:${c.tint}">
 <div class="exhibit"><img src="${src}" width="1080" height="1350" alt="${esc(c.name)}"></div>
 <article><div class="print-label"><span class="sticker">${I('Check',16)} ${esc(t('Geschafft'))}</span>${esc(c.kind)} · ${c.serial}</div>
 <h1 class="headline${c.name.length>23?' long':''}" dir="auto">${esc(c.name)}</h1>
 <p>${esc(description)}</p><div class="public-cta">
  <a href="${game(l)}" class="btn primary big">${I('Gamepad2',19)} ${esc(copy[l].play)} ${I('ArrowRight',19)}</a>
  ${imageActions(t,src,url)}
 </div><small>${esc(copy[l].guest)}</small></article></div>`;
 const res=page(document(l,{title,url,img,description,main,ogTitle:c.name,ogDescription:'MVP Rush!'}),'text/html',l,false);
 res.headers.set('cache-control','private,no-store');
 return res;
}
async function challenge(env,r,t,page){
 const {l,code,token}=r,now=Math.floor(Date.now()/1000);
 const row=await env.DB.prepare('SELECT data,expires FROM mvp_game_rooms WHERE code=? AND guest IS NULL AND host IS NOT NULL AND expires>?').bind(code,now).first();
 const details=row&&JSON.parse(row.data);
 const open=!!(details&&details.token===token&&!details.rounds);
 const url=inviteURL(r,l);
 const title=t(open?'Spiel gegen mich!':'Dieser Raum wurde geschlossen.')+' · MVP Rush!';
 const description=open?t('Spiel gegen mich in MVP Rush! {0} Aufträge, zwei Firmen. Wer gewinnt den Pitch?').replace('{0}',details.length||3):copy[l].meta;
 const href=game(l)+(open?'#join='+code+'.'+token:'');
 const main=`<div class="public-print public-challenge"><div class="exhibit"><img width="720" height="720" src="/art/splash.webp" alt=""></div>
   <article><span class="sticker">${I('Swords',18)} MVP Rush!</span>
   <h1 class="headline">${esc(t(open?'Spiel gegen mich!':'Dieser Raum wurde geschlossen.'))}</h1>
   <p>${esc(description)}</p>
   ${open?`<div class="habit-box"><b>${esc(t('Liga'))} ${details.host.league||1} · ${esc(t('Einsatz'))} ${details.stake||0} C</b>
    ${esc(t('Nur Spielcredits. Kein Kauf, Verkauf oder Auszahlen.'))}
    <span>${esc(t('Der Raum bleibt 30 Minuten offen.'))}</span></div>`:''}
   <div class="public-cta"><a class="btn primary big" href="${href}">${I('Gamepad2',22)} ${esc(open?t('Zum Duell'):copy[l].play)} ${I('ArrowRight',20)}</a></div>
   <small>${esc(copy[l].guest)}</small>
   </article></div>`;
 const res=page(document(l,{title,description,url,img:site+'/art/share.webp',main}),'text/html',l,false);
 res.headers.set('cache-control','private,no-store');
 return open?res:new Response(res.body,{status:410,headers:res.headers});
}
export async function social(env,req,ctx,r,page,missing,portrait){
 const t=await translate(env,r.l);
 if(r.type==='challenge')return challenge(env,r,t,page);
 const c=r.award?await sharedWin(env.DB,r.token,t):await printFor(env,r.id,t,r.type==='card');
 if(!c)return missing();
 if(r.type==='win')return winPage(r,t,c,page);
 if(r.type==='card'){
   const url=cardURL(r.id,r.l);
   if(new URL(req.url).pathname!==new URL(url).pathname)return Response.redirect(url,301);
   const res=page(cardPage(c,r.l,t),'text/html',r.l,!c.personal);
   if(c.personal)res.headers.set('cache-control','public,max-age=300,no-transform');
   return res;
 }
 // Always re-check the edition before returning a cached public preview.
 const tall=r.type==='image',cache=r.award?null:globalThis.caches?.default;
 const key=cache?new Request(imgURL(r.id,r.l,tall)):null;
 const prior=cache&&await cache.match(key);
 if(prior)return req.method==='HEAD'?new Response(null,{headers:prior.headers}):prior;
 try{
  const bytes=await poster(env,c,r.l,t,()=>portrait(c.photo,env,req),tall);
  const headers={'content-type':'image/png','content-length':String(bytes.length),'content-language':r.l,
    'cache-control':'public,max-age='+(c.personal?'600':'86400')+',no-transform','x-content-type-options':'nosniff',
    'x-robots-tag':'noindex, noarchive','content-security-policy':"default-src 'none'; sandbox"};
  if(tall)headers['content-disposition']='inline; filename="MVP-Rush-'+(r.award?'Award':r.id)+'.png"';
  if(r.award)headers['cache-control']='private,no-store';
  const res=new Response(bytes,{headers});
  if(cache&&ctx)ctx.waitUntil(cache.put(key,res.clone()).catch(()=>{}));
  return req.method==='HEAD'?new Response(null,{headers}):res;
 }catch(error){
  console.error('MVP Rush social image',String(error?.message||'render').slice(0,110));
  if(tall||r.award)return new Response(null,{status:503,headers:{'cache-control':'no-store'}});
  return Response.redirect(site+'/art/share.webp',302);
 }
}
