import {hasKey} from './browser.js';
// Progressive enhancement: no account, player session, remote search
// request, analytics or persistent search history is needed.
import {entry,pool} from './catalog.js';
import {LANGS,lang,home,language,tr} from './lang.js';
import {T} from './world.js';
import {esc} from './view.js';
import {icon as I} from './icons.js';
const menu=document.querySelector('.lang-menu');
document.addEventListener('click',e=>{if(menu&&!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary').focus();}});
const normalize=text=>text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
async function start(){
 await language();
 const id=document.querySelector('[data-subject]').dataset.subject,items=pool(id);
 const area=document.querySelector('.lookup'),form=area.querySelector('form'),input=form.querySelector('input'),filter=form.querySelector('select');
 const output=area.querySelector('.found'),status=area.querySelector('[role=status]'),list=area.querySelector('.matches'),more=area.querySelector('[data-more]'),close=area.querySelector('[data-clear]');
 const number=new Intl.NumberFormat(lang);
 const index=items.map(id=>{
  const x=entry(id,tr),topic=x.topic?T[x.topic]:null,subject=topic?tr(topic.name):'';
  return {id,...x,subject,tint:topic?.accent||'#ffcb32',key:normalize(x.name),text:normalize([x.name,subject,x.meta,x.info].join(' '))};
 });
 let shown=[],n=0,timer;
 const next=()=>{
   const slice=shown.slice(n,n+12);n+=slice.length;
   list.insertAdjacentHTML('beforeend',slice.map(x=>`<a class="lookup-card" style="--glow:${x.tint}" href="${home(lang)}card/${x.id}/">
    <span><small>${esc([x.subject,x.meta].filter(Boolean).join(' · '))}</small><b dir="auto">${esc(x.name)}</b>
    <span>${esc(x.info)}</span></span>${I('ChevronRight',18,'flip')}</a>`).join(''));
   more.hidden=n>=shown.length;
 };
 const clear=()=>{clearTimeout(timer);shown=[];n=0;list.replaceChildren();output.hidden=true;more.hidden=true;};
 const refresh=(all=false)=>{
   const query=normalize(input.value),parts=query.split(' '),type=filter.value;
   clear();
   if(!query&&!type&&!all)return;
   shown=index.filter(x=>(!type||x.kind===type)&&parts.every(w=>x.text.includes(w)));
   if(query)shown.sort((a,b)=>Number(b.key===query)-Number(a.key===query)||Number(b.key.startsWith(query))-Number(a.key.startsWith(query)));
   output.hidden=false;
   status.textContent=shown.length?number.format(shown.length)+' '+tr('Karten'):tr('Keine Treffer');
   next();
 };
 input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>refresh(),90);});
 filter.addEventListener('change',()=>refresh(true));
 form.addEventListener('submit',e=>{e.preventDefault();refresh(true);area.scrollIntoView({block:'start'});});
 close.addEventListener('click',()=>{form.reset();clear();input.focus();});
 more.addEventListener('click',()=>{const prior=n;next();list.children[prior]?.focus({preventScroll:true});});
 for(const field of form.elements)field.disabled=false;
 area.removeAttribute('aria-busy');
 if(input.value||filter.value)refresh();
}
if(hasKey(LANGS,lang))start().catch(()=>{document.querySelector('.lookup').hidden=true;});
