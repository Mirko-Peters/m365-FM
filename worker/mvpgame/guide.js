// Public strategy pages always render their links, text and tactical examples
// without JS. Search loads the same impersonal catalog as the paid-with-credits shop.
import {LANGS,rtl,game,home} from './public/lang.js';
import {T,TOPICS} from './public/world.js';
import {features,selectedMoves,staffFor,extras,pool,publicTypes} from './public/catalog.js';
import {icon as I} from './public/icons.js';
import {esc,logo,sprite} from './public/view.js';
import {printInfo} from './prints.js';
import {translate} from './social.js';
import {altLinks,languages,region} from './landing.js';
import {copy} from './landing-copy.js';

const site='https://mvprush.m365.fm';
export const guideSections=['cards/',...TOPICS.map(t=>'cards/'+t.id+'/')];
export function guideRoute(path){
 const m=/^\/(?:([a-z]{2})\/)?cards(?:\/([a-z0-9]+))?\/?$/.exec(path);
 if(!m||(m[1]&&!Object.hasOwn(LANGS,m[1]))||(m[2]&&!Object.hasOwn(T,m[2])))return null;
 const l=m[1]||'en',topic=m[2]||'',section='cards/'+(topic?topic+'/':'');
 return {l,topic,section,target:home(l)+section};
}
// These canonical pages provide reciprocal HTML hreflang, so the secondary
// sitemap can remain compact and be served without touching D1.
export const cardMap=()=>`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${features.flatMap(id=>Object.keys(LANGS).map(l=>'<url><loc>'+site+home(l)+'card/'+id+'/</loc></url>')).join('\n')}
</urlset>`;

export async function guide(env,{l,topic:id,section,target}){
 const c=copy[l],t=await translate(env,l);
 const topic=T[id],idx=TOPICS.findIndex(a=>a.id===id),base=home(l),href=base+'cards/';
 const canonical=site+target,book=site+href;
 const name=topic?t(topic.name):c.guide;
 const title=topic?name+' · '+c.guide+' | MVP Rush!':c.guide+' · MVP Rush! | M365.FM';
 const desc=topic?c.tips[idx]:c.guideIntro,parts=pool(id);
 const tint=topic?.accent||'#41edff';
 const moves=topic?selectedMoves[id]:extras,team=topic?staffFor(id):[];
 const img=topic?site+base+'og/h-'+id+'.png?v=5':site+'/art/share.webp';
 const attr=id=>base+'card/'+id+'/';
 const cache=new Map();
 function card(k){
   if(!cache.has(k)){
     const c=printInfo({people:{}},k,t,true);
     if(!c||c.personal)throw Error('Unknown reference card');
     cache.set(k,c);
   }
   return cache.get(k);
 }
 const entries=topic?[...team,id,...moves].map(key=>({name:card(key).name,url:site+attr(key)})):
    TOPICS.map(a=>({name:t(a.name),url:book+a.id+'/'}));
 const crumbs=[['MVP Rush!',site+base],[c.guide,book],...(topic?[[name,canonical]]:[])];
 const meta={'@context':'https://schema.org','@graph':[
   {'@type':'CollectionPage','@id':canonical,name:title,description:desc,url:canonical,inLanguage:l,
    image:img,isPartOf:{'@id':site+base+'#game'},breadcrumb:{'@id':canonical+'#breadcrumb'},
    mainEntity:{'@type':'ItemList',numberOfItems:entries.length,itemListElement:entries.map((x,i)=>({
      '@type':'ListItem',position:i+1,name:x.name,url:x.url}))}},
   {'@type':'BreadcrumbList','@id':canonical+'#breadcrumb',itemListElement:crumbs.map(([k,v],i)=>({'@type':'ListItem',position:i+1,name:k,item:v}))}
 ]};
 const format=n=>new Intl.NumberFormat(l).format(n);
 const play=game(l)+(id?'?topic='+id:'');
 const start=`<a class="btn primary launch tiny" href="${play}">${I('Gamepad2',21)}${esc(c.play)}</a>`;
 const feature=topic?[id,'h-'+id,moves[0]]:['p-fabric','h-azure','item-bi-14'];
 const fan=feature.map(k=>`<a href="${attr(k)}" aria-label="${esc(card(k).name)}">${card(k).face}</a>`).join('');
 const tile=k=>{
   const x=card(k);
   return `<a class="reference" href="${attr(k)}" style="--glow:${x.tint}">
    <div aria-hidden="true">${x.face}</div>
    <div><small>${esc(x.role||x.kind)}</small><h3 dir="auto">${esc(x.name)}</h3>
    <p>${esc(x.role?x.perk+' · '+x.rule:x.info)}</p>
    <strong>${x.sale?esc(x.perk):esc(x.role?x.roleText:x.rule)} ${I('ArrowRight',17,'flip')}</strong></div></a>`;
 };
 const deck=topics=>topics.map(a=>`<a class="subject" href="${href+a.id}/" style="--glow:${a.accent};--ink-color:${a.base}">
    <span class="subject-art" aria-hidden="true">${sprite('crew',a.art,'subject-img')}</span>
    <span><b>${esc(t(a.name))}</b><small dir="auto">${esc(a.product)}</small></span>${I('ChevronRight',18,'flip')}</a>`).join('');
 const filters=Object.entries(publicTypes).filter(([k])=>!topic||!['junk','extras'].includes(k));
 return `<!doctype html>
<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#070c23">
<link rel="canonical" href="${canonical}">${altLinks('link',section)}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:locale" content="${region[l]}">
<meta property="og:site_name" content="MVP Rush! · M365.FM"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="${img}"><meta property="og:image:alt" content="${esc(name)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${img}">
<link rel="icon" href="/bolt.svg"><link rel="preload" href="/fonts/boom.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/rush.css"><link rel="stylesheet" href="/home.css"><link rel="stylesheet" href="/guide.css">
<script type="application/ld+json">${JSON.stringify(meta).replaceAll('<','\\u003c')}</script>
<script type="module" src="/guide-search.js"></script>
</head><body class="welcome guide" style="--glow:${tint}">
<header class="topbar"><div class="top-inner">
 <a class="brand" aria-label="MVP Rush!" href="${base}">${logo()}</a>
 <nav><a href="${href}" aria-current="page">${esc(c.guide)}</a><a href="${base}#rules">${esc(c.rules)}</a><a href="${base}updates/">${esc(c.updates)}</a></nav>
 <div class="utilities">${languages(l,section)}${start}</div></div></header>
<main data-subject="${id}">
<section class="guide-head"><div class="guide-in">
 <div class="guide-top">
   <a class="guide-back" href="${topic?href:base}">${I('ChevronLeft',17,'flip')}${esc(topic?c.guide:'MVP Rush!')}</a>
   <div class="guide-count">${I('GalleryVerticalEnd',18)}<b>${format(parts.length)} ${esc(t('Karten'))}</b>
    <i></i>${topic?esc(topic.product):format(TOPICS.length)+' '+esc(t('Themenbooster'))}</div>
   <h1 class="headline">${esc(name)}</h1>
   ${topic?`<div class="guide-tip">${I('Zap',18)}${esc(c.guideMove)} <span>·</span> ${esc(card(moves[0]).name)}</div>`:''}
   <p>${esc(desc)}</p>
   <div class="guide-links">${topic?start:`<a class="btn primary" href="#topics">${I('PackageOpen',21)}${esc(t('Themenbooster'))}</a>`}
   <a class="guide-browse" href="${topic?'#team':'#extra'}">${esc(topic?t('Spezialisten'):t('Eventkarten'))} ${I('ArrowDown',18)}</a></div>
 </div>
 <div class="guide-fan" dir="ltr">${fan}</div>
</div></section>
<noscript><style>.guide .lookup{display:none}</style></noscript>
<section class="lookup" id="search" aria-busy="true">
 <form role="search" autocomplete="off">
 <label>${I('Search',23)}<input disabled type="search" maxlength="80" placeholder="${esc(c.searchHint)}" aria-label="${esc(c.searchHint)}"></label>
 <select disabled aria-label="${esc(t('Karten'))}"><option value="">${esc(t('Alle'))}</option>
 ${filters.map(([k,v])=>`<option value="${k}">${esc(t(v))}</option>`).join('')}
 ${topic?'':`<option value="training">${esc(t('Training'))}</option>`}</select>
 <button disabled type="submit" class="btn primary" aria-label="${esc(c.searchHint)}">${I('ArrowRight',23,'flip')}</button>
 </form>
 <div class="found" hidden>
  <div class="found-top"><p role="status" aria-live="polite"></p><button class="small-link" type="button" data-clear>${I('X',17)}${esc(t('Schließen'))}</button></div>
  <div class="matches"></div><button hidden class="btn" type="button" data-more>${esc(c.moreCards)}${I('ChevronDown',19)}</button>
 </div>
</section>
${topic?`<section class="guide-shelf" id="team"><h2>${esc(t('Dein Team'))}</h2><div class="card-grid">${team.map(tile).join('')}</div></section>
<section class="guide-shelf" id="actions"><h2>${esc(t('Produkte'))} · ${esc(t('Verstärken'))} · ${esc(t('Blocken'))}</h2>
<div class="card-grid">${[id,...moves].map(tile).join('')}</div></section>`:''}
<section class="guide-shelf" id="topics">
 <h2>${esc(topic?c.allTopics:t('Themenbooster'))}</h2>
 <div class="subject-grid">${deck(TOPICS.filter(a=>a.id!==id))}</div>
</section>
${topic?'':`<section class="guide-shelf" id="extra"><h2>${esc(t('Eventkarten'))} &amp; ${esc(t('Training'))}</h2>
 <div class="card-grid extra">${extras.map(tile).join('')}</div></section>`}
<section class="guide-call"><h2>${esc(c.rules)}</h2><p>${esc(topic?c.r2Body:c.r1Body)}</p>
<a class="small-link" href="${base}#rules">${esc(t('Spielregeln'))} ${I('ChevronRight',18,'flip')}</a> ${start}</section>
</main>
<footer><span><a href="https://www.m365.fm/">M365.FM</a>${esc(c.fan)}</span>
<span><a href="${base}about/mirko-peters/">${esc(c.aboutMirko)}</a><a href="${base}updates/">${esc(c.updates)}</a><a href="https://www.m365.fm/impressum/">${esc(c.legal)}</a><a href="https://www.m365.fm/datenschutz/">${esc(c.privacy)}</a></span></footer>
</body></html>`;
}
