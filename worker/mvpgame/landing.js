import {copy} from './landing-copy.js';
import {LANGS,rtl,game,home} from './public/lang.js';
import {T,TOPICS} from './public/world.js';
import {achievements,projects} from './public/goals.js';
import {icon as I} from './public/icons.js';
import {esc,logo,card,foil} from './public/view.js';
import {SPECIALS,EVENT,NETWORK} from './public/specials.js';
const locales=Object.keys(LANGS);
const host='https://mvprush.m365.fm';
const site='https://www.m365.fm';
const region={de:'de_DE',en:'en_US',es:'es_ES',fr:'fr_FR',it:'it_IT',pt:'pt_PT',nl:'nl_NL',pl:'pl_PL',id:'id_ID',ru:'ru_RU',uk:'uk_UA',ar:'ar_SA',he:'he_IL',ja:'ja_JP',ko:'ko_KR'};
const localized=l=>copy[l]||copy.en;
const url=l=>host+home(l);
const langs=[...locales,'x-default'];
const altLinks=(tag='link')=>langs.map(l=>`<${tag} rel="alternate" hreflang="${l}" href="${url(l==='x-default'?'en':l)}" />`).join('\n');
export const robots=`User-agent: *
Allow: /
Disallow: /portrait/
Disallow: /directory
Sitemap: ${host}/sitemap.xml
`;
export const sitemap=()=>`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${locales.map(l=>`<url><loc>${url(l)}</loc>${altLinks('xhtml:link')}</url>`).join('\n')}
</urlset>`;
export function pageRoute(path){
 const m=path.match(/^\/(?:(\w{2})(?:\/|$))?(play)?\/?$/);
 if(!m||m[1]&&!Object.hasOwn(LANGS,m[1]))return null;
 const l=m[1]||'en',play=!!m[2];
 return {l,play,target:play?game(l):home(l)};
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
   {'@type':'VideoGame','@id':url(l)+'#game',name:'MVP Rush!',description:t.meta,
     genre:t.tag,url:url(l),image:host+'/art/share.webp',
     author:{'@type':'Organization',name:'M365.FM',url:site+'/'},
     applicationCategory:'GameApplication',operatingSystem:'Web',gamePlatform:'Web browser',
     inLanguage:locales,isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'EUR',url:host+game(l)},
     playMode:['https://schema.org/SinglePlayer','https://schema.org/MultiPlayer'],
     numberOfPlayers:{'@type':'QuantitativeValue',minValue:1,maxValue:2}},
   {'@type':'WebPage','@id':url(l),name:t.title,inLanguage:l,description:t.meta,
     url:url(l),mainEntity:{'@id':url(l)+'#game'},hasPart:{'@id':url(l)+'#faq'}},
   {'@type':'FAQPage','@id':url(l)+'#faq',inLanguage:l,mainEntity:qa.map(([q,a])=>({
     '@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
 ]}).replace(/</g,'\\u003c');
}
function languages(l){
 return `<details class="lang-menu"><summary>${I('Globe',19)}<span>${l.toUpperCase()}</span>${I('ChevronDown',15)}</summary>
  <div>${locales.map(k=>`<a lang="${k}" hreflang="${k}" dir="${rtl(k)?'rtl':'ltr'}" href="${home(k)}"${l===k?' aria-current="true"':''}>${LANGS[k]}${l===k?I('Check',16):''}</a>`).join('')}</div></details>`;
}
export function landing(l){
 const t=localized(l);
 const qa=[1,2,3,4,5,6].map(n=>[t['q'+n],t['a'+n]]);
 const link=(cls='',icon='Gamepad2')=>`<a class="btn primary launch ${cls}" href="${game(l)}">${I(icon,23)}<span>${esc(t.play)}</span>${I('ArrowRight',22,'flip')}</a>`;
 const metrics=[['GalleryVerticalEnd',TOPICS.length,t.statsPacks],['BriefcaseBusiness',projects.length,t.statsProjects],['Medal',achievements.length,t.statsBadges],['Globe',locales.length,t.statsLanguage]];
 const localPack=a=>foil(a).replace('8 Karten',()=>esc(t.five)).replace('KI &amp; Foundry',l==='de'?'KI &amp; Foundry':'AI &amp; Foundry');
 return `<!doctype html>
<html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.meta)}">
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
<link rel="preload" href="/art/splash.webp" as="image" fetchpriority="high">
<link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/home.css">
<script type="application/ld+json">${schema(l,t,qa)}</script>
<script defer src="/home.js"></script>
</head>
<body class="welcome">
<header class="topbar"><div class="top-inner">
 <a href="${home(l)}" aria-label="MVP Rush!" class="brand">${logo()}</a>
 <nav>${['packs','rules','faq'].map(k=>`<a href="#${k}">${esc(t[k])}</a>`).join('')}</nav>
 <div class="utilities">${languages(l)}${link('tiny')}</div>
</div></header>
<main>
<section class="hero">
 <div class="hero-bg"></div>
 <div class="hero-copy">
  <span class="overline">${I('GalleryVerticalEnd',18)}<span>${esc(t.tag)}</span></span>
  <h1 class="headline"><span>${esc(t.h)}</span> <em>${esc(t.white)}</em></h1>
  <p>${esc(t.intro)}</p>
  <div class="hero-links">${link('big','Gamepad2')}<a class="watch-link" href="#rules">${I('CircleHelp',20)}${esc(t.rules)}</a></div>
  <small>${I('Check',16)}${esc(t.guest)}</small>
 </div>
 <div class="hero-art" aria-hidden="true">
   <div class="flare"></div><img src="/art/splash.webp" alt="" width="1254" height="1254" fetchpriority="high" decoding="async">
   <i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i><i class="glow-star"></i>
 </div>
</section>
<div class="fact-band"><div class="facts">${metrics.map(([i,n,key])=>`<div>${I(i,29)}<b>${n}</b><span>${esc(key)}</span></div>`).join('')}</div></div>
<section class="block packs-section" id="packs">
 <div class="block-heading"><div><h2>${esc(t.pick)}</h2><p>${esc(t.pickSub)}</p></div>
 <div class="scroll-buttons"><button data-dir="-1" type="button" aria-label="${esc(t.prev)}">${I('ChevronLeft',25,'flip')}</button><button type="button" data-dir="1" aria-label="${esc(t.next)}">${I('ChevronRight',25,'flip')}</button></div></div>
 <div class="pack-rack">${TOPICS.map(a=>`<a class="mini-foil" href="${game(l)}?topic=${a.id}" aria-label="${esc(l!=='de'&&a.id==='ai'?'AI & Foundry':a.name)}" dir="ltr">${localPack(a)}</a>`).join('')}</div>
</section>
<section class="block" id="rules">
 <h2>${esc(t.rules)}</h2><div class="comic-panels">
 ${[1,2,3].map((n)=>`<article><div class="scene scene-${n}"><span>0${n}</span></div><h3>${esc(t['r'+n])}</h3><p>${esc(t['r'+n+'Body'])}</p></article>`).join('')}
 </div>
</section>
<section class="block rare-section">
 <h2>${esc(t.exclusives)}</h2>
 <div>${[EVENT,NETWORK].map((k,i)=>`<article><a href="${game(l)}#${i?'linkedin':'session=917909'}" aria-label="${i?'Mirko Peters':'Marcel Broschk'}">${card({},{cards:{}},k,{sample:true,label:i?'LinkedIn':'M365Con',name:i?'Mirko Peters':'Marcel Broschk'})}</a><div><h3 dir="ltr">${i?'LinkedIn · 1°':'M365Con 2027'}</h3><p>${esc(i?t.net:t.con)}</p><a class="small-link card-preview" href="${home(l)}card/${k}/">${esc(t.see)} ${I('ArrowRight',16)}</a> <a class="small-link" href="${SPECIALS[k].link}" rel="noopener noreferrer" target="_blank">${i?'LinkedIn':'M365Con.net'} ${I('ExternalLink',16)}</a></div></article>`).join('')}</div>
</section>
<section class="block faq" id="faq"><h2>${esc(t.faq)}</h2>
 ${qa.map(([q,a])=>`<details><summary>${esc(q)}${I('Plus',24)}</summary><p>${esc(a)}</p></details>`).join('')}
 <a href="https://mvp.microsoft.com/${l==='de'?'de-DE':'en-US'}/search?target=Profile&amp;program=MVP" class="small-link" rel="noopener noreferrer" target="_blank">Microsoft MVP ${I('ExternalLink',16)}</a>
</section>
<div class="final-call"><h2>${esc(t.last)}</h2>${link('big')}</div>
</main>
<footer><span><a href="${site}/">M365.FM</a>${esc(t.fan)}</span>
<span><a href="${site}/impressum/">${esc(t.legal)}</a><a href="${site}/datenschutz/">${esc(t.privacy)}</a></span></footer>
</body></html>`;
}
