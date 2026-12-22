// M365.FM's press pages use the same Person identifier. The headshot
// identifies the creator. Fictional cards are separate from the biography.
import {copy} from './landing-copy.js';
import {altLinks,languages,region} from './landing.js';
import {home,game,rtl} from './public/lang.js';
import {esc,logo,card} from './public/view.js';
import {MIRKO,HOST,SPECIALS,NETWORK} from './public/specials.js';
import {icon as I} from './public/icons.js';
const base='https://mvprush.m365.fm',site='https://www.m365.fm';
const author=site+'/entity/mirko-peters/#entity',member=site+'/community/u/mirko-p/';
const ticket='https://m365con.net/',profile='https://mvp.microsoft.com/de-DE/mvp/profile/'+MIRKO;
const linkedin=SPECIALS[NETWORK].link,youtube='https://www.youtube.com/channel/UCIdo4tN3khKldHP3733E9JA';
const section='about/mirko-peters/',published='2026-12-17',person='Mirko Peters',portrait='/art/mirko-peters.jpg';
const out=(url,label,me=false)=>`<a class="small-link" href="${esc(url)}" rel="${me?'me ':''}noopener noreferrer" target="_blank">${esc(label)} ${I('ExternalLink',15)}</a>`;
export function aboutMirko(l,db){
 const t=copy[l],root=home(l),canonical=base+root+section,play=game(l),host=!!db?.people[MIRKO];
 const press=site+(l==='de'?'/de':'')+'/press/';
 const title=t.aboutMirko+' · Microsoft MVP, M365.FM & MVP Rush!';
 const shows=SPECIALS[HOST].sessions;
 const intro=[[t.mirkoWho,t.mirkoBio],[t.rushWhat,t.rushStory],[t.mirkoGet,t.net]];
 const talkDate=iso=>new Intl.DateTimeFormat(l,{timeZone:'UTC',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(Date.parse(iso))+' UTC';
 const editions=[
    [MIRKO,'Microsoft MVP',t.mirkoBase,play+'?topic=copilot','Copilot', 'MVP'],
    [NETWORK,t.mirkoGet,t.net,play+'#linkedin','LinkedIn · 1°','LinkedIn'],
    [HOST,'M365Con 2027',t.mirkoStage,play+'#session='+shows[0].id,'M365Con','M365Con']
 ];
 const details=editions.map(([id,heading,body,href,action,label])=>{
   const preview=host?`<a class="bio-print" aria-label="${esc(t.see+' · '+heading)}" href="${root}card/${id}/">${card(db,{cards:{}},id,{sample:true,label,name:person}).replace('title="Stärke"','').replace('decoding="async"','decoding="sync"').replace('KI &amp; Foundry',l==='de'?'KI &amp; Foundry':'AI &amp; Foundry')}</a>`:'';
   return `<article>${preview}<div><h3 dir="auto">${esc(heading)}</h3><p>${esc(body)}</p><a class="small-link" href="${href}">${action} ${I('ArrowRight',16,'flip')}</a></div></article>`;
 }).join('');
 const authorRef={'@id':author},gameId=base+root+'#game';
 const ld=JSON.stringify({'@context':'https://schema.org','@graph':[
   {'@type':'ProfilePage','@id':canonical+'#profile',url:canonical,name:t.aboutMirko+' | MVP Rush!',description:t.mirkoBio,
    inLanguage:l,datePublished:published,dateModified:published,mainEntity:authorRef,primaryImageOfPage:{'@id':canonical+'#photo'},
    hasPart:[{'@id':canonical+'#faq'}],isPartOf:{'@id':base+'/#site'},breadcrumb:{'@id':canonical+'#crumb'}},
   {'@type':'Person','@id':author,name:person,givenName:'Mirko',familyName:'Peters',url:member,description:t.mirkoBio,
    image:{'@id':canonical+'#photo'},award:'Microsoft Most Valuable Professional (MVP)',
    knowsAbout:['Microsoft 365','Microsoft Copilot','Azure','Power Platform','Microsoft Fabric'],
    sameAs:[profile,linkedin,youtube,member],mainEntityOfPage:{'@id':canonical+'#profile'}},
   {'@type':'ImageObject','@id':canonical+'#photo',contentUrl:base+portrait,width:800,height:800,caption:person,creditText:'Mirko Peters / M365.FM'},
   {'@type':'Organization','@id':site+'/#org',url:site+'/',name:'M365.FM'},
   {'@type':'WebSite','@id':base+'/#site',url:base+'/',name:'MVP Rush!',publisher:{'@id':site+'/#org'}},
   {'@type':'VideoGame','@id':gameId,name:'MVP Rush!',url:base+root,creator:authorRef,description:t.rushStory},
   {'@type':'PodcastSeries','@id':site+'/#series',url:site+'/',name:'M365.FM',author:authorRef},
   {'@type':'FAQPage','@id':canonical+'#faq',inLanguage:l,mainEntity:intro.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},
   {'@type':'BreadcrumbList','@id':canonical+'#crumb',itemListElement:[{'@type':'ListItem',position:1,name:'MVP Rush!',item:base+root},{'@type':'ListItem',position:2,name:person,item:canonical}]}
 ]}).replaceAll('<','\\u003c');
 return `<!doctype html><html lang="${l}" dir="${rtl(l)?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(t.mirkoBio)}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#070c23">
<link rel="canonical" href="${canonical}">${altLinks('link',section)}
<meta property="og:type" content="profile"><meta property="profile:first_name" content="Mirko"><meta property="profile:last_name" content="Peters">
<meta property="og:site_name" content="MVP Rush! · M365.FM"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(t.mirkoBio)}"><meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${region[l]}"><meta property="og:image" content="${base+portrait}">
<meta property="og:image:alt" content="Mirko Peters · M365.FM"><meta property="og:image:width" content="800"><meta property="og:image:height" content="800">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:image" content="${base+portrait}">
<link rel="icon" href="/bolt.svg"><link rel="stylesheet" href="/game.css"><link rel="stylesheet" href="/home.css"><link rel="stylesheet" href="/bio.css">
<script type="application/ld+json">${ld}</script></head>
<body class="welcome author-page">
<header class="topbar"><div class="top-inner"><a class="brand" href="${root}" aria-label="MVP Rush!">${logo()}</a>
 <nav><a href="#cards">${esc(t.myCards)}</a><a href="#lineup">M365Con</a></nav>
 <div class="utilities">${languages(l,section)}<a class="btn primary launch tiny" href="${play}">${I('Gamepad2',21)} ${esc(t.play)}</a></div></div></header>
<main>
 <section class="byline">
  <div class="hero-bg"></div>
  <div class="byline-body"><a class="small-link" href="${root}">${I('ChevronLeft',17,'flip')} MVP Rush!</a>
    <h1 dir="ltr" class="headline">Mirko <em>Peters</em></h1>
    <h2>${esc(t.mirkoWho)}</h2><p>${esc(t.mirkoBio)}</p>
    <div class="byline-links">${out(profile,'Microsoft MVP',true)}${out(linkedin,'LinkedIn',true)}${out(member,'M365.FM',true)}</div>
  </div>
  <figure><img src="${portrait}" width="800" height="800" alt="Mirko Peters · Microsoft MVP" fetchpriority="high">
    <figcaption>Mirko Peters / M365.FM</figcaption></figure>
 </section>
 <section class="block story" id="faq">
  <div><h2>${esc(t.rushWhat)}</h2><p>${esc(t.rushStory)}</p><a href="${root}#rules" class="small-link">${esc(t.rules)} ${I('ArrowRight',18,'flip')}</a></div>
  <div><h2 dir="ltr">M365.FM &amp; m365 Show</h2><p>${esc(t.mirkoShow)}</p><div class="byline-links">${out(site+root,'M365.FM')}${out(youtube,'YouTube · m365 Show')}</div></div>
 </section>
 <section class="block bio-editions" id="cards"><h2>${esc(t.mirkoDeck)}</h2><div class="bio-grid">${details}</div></section>
 <section id="lineup" class="block bio-talks"><h2 dir="ltr">Mirko Peters &amp; M365Con 2027</h2>
 ${shows.map(s=>`<a href="${play}#session=${s.id}"><time datetime="${s.start}">${esc(talkDate(s.start))}</time><strong lang="en" dir="ltr">${esc(s.title)}</strong>${I('ChevronRight',23,'flip')}</a>`).join('')}
 ${out(ticket,'M365Con.net')}</section>
 <aside class="block bio-sources"><h2>${esc(t.mirkoPress)}</h2>
 <div class="byline-links">${out(member,'M365.FM',true)}${out(press,t.pressKit)}${out(profile,'Microsoft MVP',true)}${out(youtube,'m365 Show') }${out(linkedin,'LinkedIn',true)}</div></aside>
</main>
<footer><span><a href="${site}/">M365.FM</a>${esc(t.fan)}</span><span><a class="release-link" href="${root}updates/">${esc(t.updates)}</a><a href="${site}/impressum/">${esc(t.legal)}</a><a href="${site}/datenschutz/">${esc(t.privacy)}</a></span></footer>
</body></html>`;
}
