import {showcase} from './showcase.js';
import {copy} from './landing-copy.js';
import {LANGS,rtl,game,home} from './public/lang.js';
import {T,TOPICS} from './public/world.js';
import {achievements,projects} from './public/goals.js';
import {icon as I} from './public/icons.js';
import {esc,logo,card,foil} from './public/view.js';
import {SPECIALS,EVENT,NETWORK,YOUTUBE} from './public/specials.js';
const locales=Object.keys(LANGS);
const host='https://mvprush.m365.fm';
const site='https://www.m365.fm';
export const region={de:'de_DE',en:'en_US',es:'es_ES',fr:'fr_FR',it:'it_IT',pt:'pt_PT',nl:'nl_NL',pl:'pl_PL',id:'id_ID',ru:'ru_RU',uk:'uk_UA',ar:'ar_SA',he:'he_IL',ja:'ja_JP',ko:'ko_KR'};
const localized=l=>copy[l]||copy.en;
const url=l=>host+home(l);
const langs=[...locales,'x-default'];
export const altLinks=(tag='link',section='')=>langs.map(l=>`<${tag} rel="alternate" hreflang="${l}" href="${url(l==='x-default'?'en':l)}${section}" />`).join('\n');
export const robots=`User-agent: *
Allow: /
Disallow: /visit/
Disallow: /portrait/
Disallow: /hero/
Disallow: /directory
Sitemap: ${host}/sitemap.xml
Sitemap: ${host}/sitemap-cards.xml
`;
export const sitemap=()=>`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['','updates/','about/mirko-peters/','cards/',...TOPICS.map(a=>'cards/'+a.id+'/')].flatMap(section=>locales.map(l=>`<url><loc>${url(l)}${section}</loc>${altLinks('xhtml:link',section)}</url>`)).join('\n')}
</urlset>`;
export function pageRoute(path){
 const m=path.match(/^\/(?:(\w{2})(?:\/|$))?(play|updates|about\/mirko-peters)?\/?$/);
 if(!m||m[1]&&!Object.hasOwn(LANGS,m[1]))return null;
 const l=m[1]||'en',play=m[2]==='play',news=m[2]==='updates',bio=m[2]==='about/mirko-peters';
 return {l,play,news,bio,target:play?game(l):home(l)+(news?'updates/':bio?'about/mirko-peters/':'')};
}
export function localGamePage(html,l){
 const t=localized(l);
 return html.replace('<html lang="de">',`<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">`)
   .replace(/<title>.*?<\/title>/,()=>`<title>${esc(t.title)}</title>`)
   .replace(/<meta name="description" content=".*?">/,()=>`<meta name="description" content="${esc(t.meta)}">`)
   .replace('Die Liga wird geladen …',()=>esc(t.load)).replace('Für dieses Spiel brauchst du JavaScript.',()=>esc(t.js))
   .replace('</head>',()=>`<link rel="manifest" href="${home(l)}manifest.webmanifest"><link rel="apple-touch-icon" href="/art/icon-180.png">${l!=='de'?'<link rel="modulepreload" href="/locales/'+l+'.js">':''}</head>`);
}
function schema(l,t,qa){
 return JSON.stringify({'@context':'https://schema.org','@graph':[
   {'@type':['VideoGame','WebApplication'],'@id':url(l)+'#game',name:'MVP Rush!',description:t.meta,
     genre:t.tag,url:url(l),image:host+'/art/share.webp',
     author:{'@type':'Organization','@id':site+'/#org',name:'M365.FM',url:site+'/'},
     creator:{'@type':'Person','@id':site+'/entity/mirko-peters/#entity',name:'Mirko Peters',url:url(l)+'about/mirko-peters/'},
     applicationCategory:'GameApplication',operatingSystem:'Web',gamePlatform:'Web browser',browserRequirements:'JavaScript',softwareVersion:releases[0][2],
     inLanguage:locales,isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'EUR',url:host+game(l)},
     playMode:['https://schema.org/SinglePlayer','https://schema.org/MultiPlayer'],
     numberOfPlayers:{'@type':'QuantitativeValue',minValue:1,maxValue:2}},
   {'@type':'WebPage','@id':url(l),name:t.title,inLanguage:l,description:t.meta,
     url:url(l),isPartOf:{'@id':host+'/#site'},mainEntity:{'@id':url(l)+'#game'},hasPart:[{'@id':url(l)+'#faq'},{'@id':url(l)+'cards/'}]},
   {'@type':'FAQPage','@id':url(l)+'#faq',inLanguage:l,mainEntity:qa.map(([q,a])=>({
     '@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},
   {'@type':'WebSite','@id':host+'/#site',url:host+'/',name:'MVP Rush!',alternateName:'MVP Rush',
     inLanguage:locales,publisher:{'@id':site+'/#org'}}
 ]}).replace(/</g,'\\u003c');
}
export function languages(l,section=''){
 return `<details class="lang-menu"><summary>${I('Globe',19)}<span>${l.toUpperCase()}</span>${I('ChevronDown',15)}</summary>
  <div>${locales.map(k=>`<a lang="${k}" hreflang="${k}" dir="${rtl(k)?'rtl':'ltr'}" href="${home(k)}${section}"${l===k?' aria-current="true"':''}>${LANGS[k]}${l===k?I('Check',16):''}</a>`).join('')}</div></details>`;
}
export function landing(l,db,ownerToken){
 // Search Console looks for a property owner's public meta token on the canonical root.
 // Only the deployment binding can supply it. Never take a token from the request.
 const verified=l==='en'&&typeof ownerToken==='string'&&/^[A-Za-z0-9_-]{20,128}$/.test(ownerToken);
 const t=localized(l),lineup=showcase(db,l,t);
 const qa=[1,2,3,4,5,6].map(n=>[t['q'+n],t['a'+n]]);
 const link=(cls='',icon='Gamepad2')=>`<a class="btn primary launch ${cls}" href="${game(l)}">${I(icon,23)}<span>${esc(t.play)}</span>${I('ArrowRight',22,'flip')}</a>`;
 const metrics=[['GalleryVerticalEnd',TOPICS.length,t.statsPacks],['BriefcaseBusiness',projects.length,t.statsProjects],['Medal',achievements.length,t.statsBadges],['Globe',locales.length,t.statsLanguage]];
 const localPack=a=>foil(a).replace('8 Karten',()=>esc(t.five)).replace('KI &amp; Foundry',l==='de'?'KI &amp; Foundry':'AI &amp; Foundry');
 return `<!doctype html>
<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.meta)}">
${verified?`<meta name="google-site-verification" content="${ownerToken}">`:''}
<meta name="theme-color" content="#070c23">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url(l)}">
${altLinks()}
<meta property="og:type" content="website"><meta property="og:site_name" content="MVP Rush! · M365.FM">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.meta)}">
<meta property="og:url" content="${url(l)}"><meta property="og:locale" content="${region[l]}">
<meta property="og:image" content="${host}/art/share.webp"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="MVP Rush! · M365.FM">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.meta)}"><meta name="twitter:image" content="${host}/art/share.webp">
<link rel="icon" href="/bolt.svg">
<link rel="manifest" href="${home(l)}manifest.webmanifest"><link rel="apple-touch-icon" href="/art/icon-180.png">
<link rel="preload" href="/fonts/boom.woff2" as="font" type="font/woff2" crossorigin>
${lineup?'<link rel="modulepreload" href="/ink.js">':'<link rel="preload" href="/art/splash.webp" as="image" fetchpriority="high">'}
<link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/home.css">
<script type="application/ld+json">${schema(l,t,qa)}</script>
<script defer src="/home.js"></script>
</head>
<body class="welcome">
<header class="topbar"><div class="top-inner">
 <a href="${home(l)}" aria-label="MVP Rush!" class="brand">${logo()}</a>
 <nav><a href="${home(l)}cards/">${esc(t.guide)}</a>${['packs','rules','faq'].map(k=>`<a href="#${k}">${esc(t[k])}</a>`).join('')}</nav>
 <div class="utilities">${languages(l)}${link('tiny')}</div>
</div></header>
<main>
<section class="hero">
 <div class="hero-bg"></div>
 <div class="hero-copy">
  <span class="overline">${I('GalleryVerticalEnd',18)}<span>${esc(t.tag)}</span><b class="beta" lang="en" dir="ltr">Beta</b></span>
  <h1 class="headline"><span>${esc(t.h)}</span> <em>${esc(t.white)}</em></h1>
  <p>${esc(t.intro)}</p>
  <div class="hero-links">${link('big','Gamepad2')}<a class="watch-link" href="#rules">${I('CircleHelp',20)}${esc(t.rules)}</a></div>
  <small>${I('Check',16)}${esc(t.guest)}</small>
 </div>
 ${lineup||`<div class="hero-art" aria-hidden="true">
   <div class="flare"></div><img src="/art/splash.webp" alt="" width="1254" height="1254" fetchpriority="high" decoding="async">
   <i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i>
 </div>`}
</section>
<div class="fact-band"><div class="facts">${metrics.map(([i,n,key])=>`<div>${I(i,29)}<b>${n}</b><span>${esc(key)}</span></div>`).join('')}</div></div>
<section class="block packs-section" id="packs">
 <div class="block-heading"><div><h2>${esc(t.pick)}</h2><p>${esc(t.pickSub)}</p></div>
 <div class="scroll-buttons"><button data-dir="-1" type="button" aria-label="${esc(t.prev)}">${I('ChevronLeft',25,'flip')}</button><button type="button" data-dir="1" aria-label="${esc(t.next)}">${I('ChevronRight',25,'flip')}</button></div></div>
 <div class="pack-rack">${TOPICS.map(a=>`<a class="mini-foil" href="${game(l)}?topic=${a.id}" aria-label="${esc(l!=='de'&&a.id==='ai'?'AI & Foundry':a.name)}" dir="ltr">${localPack(a)}</a>`).join('')}</div>
 <a class="small-link guide-entry" href="${home(l)}cards/">${I('GalleryVerticalEnd',18)}${esc(t.guide)} ${I('ArrowRight',17,'flip')}</a>
</section>
<section class="block" id="rules">
 <h2>${esc(t.rules)}</h2><div class="comic-panels">
 ${[1,2,3].map((n)=>`<article><div class="scene scene-${n}"><span>0${n}</span></div><h3>${esc(t['r'+n])}</h3><p>${esc(t['r'+n+'Body'])}</p></article>`).join('')}
 </div>
 <a class="small-link guide-entry" href="${game(l)}#practice">${I('GraduationCap',19)}${esc(t.practiceRelease)} ${I('ArrowRight',17,'flip')}</a>
</section>
<section class="block rare-section">
 <h2>${esc(t.exclusives)}</h2>
 <article class="home-studio">
   <a href="${home(l)}card/${YOUTUBE}/" aria-label="Captain Replay">${card({},{cards:{}},YOUTUBE,{sample:true,label:'YouTube'})}</a>
   <div><h3 dir="ltr">${esc(t.studioRelease)}</h3>
   <p>${esc(t.studioReleaseText)}</p>
   <a class="small-link card-preview" href="${home(l)}card/${YOUTUBE}/">${esc(t.see)} ${I('ArrowRight',16,'flip')}</a>
   <a class="small-link" href="${SPECIALS[YOUTUBE].link}" rel="noopener noreferrer" target="_blank" dir="ltr">@m365-show · YouTube ${I('ExternalLink',16)}</a></div>
 </article>
 <div>${[EVENT,NETWORK].map((k,i)=>`<article><a href="${game(l)}#${i?'linkedin':'session=917909'}" aria-label="${i?'Mirko Peters':'Marcel Broschk'}">${card({},{cards:{}},k,{sample:true,label:i?'LinkedIn':'M365Con',name:i?'Mirko Peters':'Marcel Broschk'})}</a><div><h3 dir="ltr">${i?'LinkedIn · 1°':'M365Con 2027'}</h3><p>${esc(i?t.net:t.con)}</p><a class="small-link card-preview" href="${home(l)}card/${k}/">${esc(t.see)} ${I('ArrowRight',16)}</a> <a class="small-link" href="${SPECIALS[k].link}" rel="noopener noreferrer" target="_blank">${i?'LinkedIn':'M365Con.net'} ${I('ExternalLink',16)}</a></div></article>`).join('')}</div>
</section>
<section class="block faq" id="faq"><h2>${esc(t.faq)}</h2>
 ${qa.map(([q,a])=>`<details><summary>${esc(q)}${I('Plus',24)}</summary><p>${esc(a)}</p></details>`).join('')}
 <a href="https://mvp.microsoft.com/${l==='de'?'de-DE':'en-US'}/search?target=Profile&amp;program=MVP" class="small-link" rel="noopener noreferrer" target="_blank">Microsoft MVP ${I('ExternalLink',16)}</a>
</section>
<div class="final-call"><h2>${esc(t.last)}</h2>${link('big')}</div>
</main>
<footer><span><a href="${site}/">M365.FM</a>${esc(t.fan)}</span>
<span><a href="${home(l)}cards/">${esc(t.guide)}</a><a class="host-link" href="${home(l)}about/mirko-peters/">${esc(t.aboutMirko)}</a><a class="release-link" href="${home(l)}updates/">${esc(t.updates)}</a><a href="${site}/impressum/">${esc(t.legal)}</a><a href="${site}/datenschutz/">${esc(t.privacy)}</a></span></footer>
</body></html>`;
}

// One entry per shipped player-facing release, newest first. The localized
// changelog, direct links and metadata share these stable slugs.
export const releases=[
 ['practice','2026-12-17','0.14','GraduationCap','practiceRelease','play/#practice'],
 ['youtube','2026-12-17','0.13','Play','studioRelease','card/special-youtube/'],
 ['guide','2026-12-17','0.12','GalleryVerticalEnd','guideRelease','cards/'],
 ['meeting','2026-12-17','0.11','Target','meetingRelease','play/#items'],
 ['budget','2026-12-17','0.10','Wallet','budgetRelease','play/#items'],
 ['cup','2026-12-17','0.9','Trophy','cupRelease','play/#cup'],
 ['alliance','2026-12-17','0.8','Network','allianceRelease','play/#alliance'],
 ['formats','2026-12-17','0.7','Swords','formatsRelease','play/'],
 ['supplies','2026-12-17','0.6','ShoppingBag','shopRelease','play/#packs'],
 ['events','2026-12-17','0.5','Gift','eventRelease','play/#treff'],
 ['squad','2026-12-17','0.4','UsersRound','teamRelease',''],
 ['sharing','2026-12-17','0.3','Share2','socialRelease','card/special-link/'],
 ['league','2026-12-17','0.2','Gamepad2','leagueRelease','#rules'],
 ['boosters','2026-12-16','0.1','PackageOpen','launchRelease','#packs']
];
export function updates(l){
 const t=localized(l),path='updates/',canonical=url(l)+path;
 const title=esc(t.updates+' · MVP Rush! | M365.FM'),desc=esc(t.aboutReleases);
 const ld=JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:t.updates+' · MVP Rush!',
   url:canonical,inLanguage:l,dateModified:releases[0][1],about:{'@id':url(l)+'#game'},
   description:t.aboutReleases,image:host+'/art/share.webp',isPartOf:{'@id':host+'/#site'},
   breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
     {'@type':'ListItem',position:1,name:'MVP Rush!',item:url(l)},
     {'@type':'ListItem',position:2,name:t.updates,item:canonical}
   ]},
   mainEntity:{'@type':'ItemList',itemListElement:releases.map(([id,date,v,icon,key],i)=>({
     '@type':'ListItem',position:i+1,item:{'@type':'CreativeWork',name:t[key],datePublished:date,version:v,url:canonical+'#'+id,description:t[key+'Text']}
    }))}}).replaceAll('<','\\u003c');
 return `<!doctype html><html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#070c23">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">${altLinks('link',path)}
<meta property="og:site_name" content="MVP Rush! · M365.FM"><meta property="og:image:alt" content="${title}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${host}/art/share.webp"><meta property="og:locale" content="${region[l]}">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/bolt.svg"><link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/home.css">
<script type="application/ld+json">${ld}</script></head>
<body class="welcome patch-notes">
<header class="topbar"><div class="top-inner"><a href="${home(l)}" aria-label="MVP Rush!" class="brand">${logo()}</a>
<div class="utilities">${languages(l,path)}<a class="btn primary launch tiny" href="${game(l)}">${I('Gamepad2',21)} ${esc(t.play)}</a></div></div></header>
<main>
 <div class="release-head"><a class="small-link" href="${home(l)}">${I('ChevronLeft',17,'flip')} MVP Rush!</a>
 <h1 class="headline">${esc(t.updates)}</h1><p>${desc}</p></div>
 <div class="release-log">${releases.map(([id,date,v,icon,key,link])=>`<article id="${id}">
  <div class="release-id"><span dir="ltr">Beta ${v}</span>
   <time datetime="${date}">${new Date(date).toLocaleDateString(l,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}</time></div>
  <div class="release-copy"><span class="stamp">${I(icon,25)}</span>
   <h2><a href="#${id}">${esc(t[key])}</a></h2>
   <p>${esc(t[key+'Text'])}</p>
   <a class="small-link" href="${home(l)+link}">${esc(link==='#rules'?t.rules:link==='#packs'?t.packs:link.startsWith('card/')?t.see:link.startsWith('play/')?t.play:'MVP Rush!')} ${I('ArrowRight',16,'flip')}</a>
  </div></article>`).join('')}</div>
</main>
<footer><span><a href="${site}/">M365.FM</a>${esc(t.fan)}</span><span><a href="${home(l)}cards/">${esc(t.guide)}</a><a class="host-link" href="${home(l)}about/mirko-peters/">${esc(t.aboutMirko)}</a><a href="${site}/impressum/">${esc(t.legal)}</a><a href="${site}/datenschutz/">${esc(t.privacy)}</a></span></footer>
</body></html>`;
}
