import {hasKey} from './browser.js';
export const LANGS={en:'English',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano',pt:'Português',nl:'Nederlands',pl:'Polski',id:'Bahasa Indonesia',ru:'Русский',uk:'Українська',ar:'العربية',he:'עברית',ja:'日本語',ko:'한국어'};
export const rtl=l=>l==='ar'||l==='he';
export const home=l=>l==='en'?'/':'/'+l+'/';
export const game=l=>home(l)+'play/';
export const lang=typeof location!=='undefined'?(hasKey(LANGS,location.pathname.split('/')[1])?location.pathname.split('/')[1]:'en'):'de';
let words={};
export async function language(){
 document.documentElement.lang=lang;
 document.documentElement.dir=rtl(lang)?'rtl':'ltr';
 if(lang!=='de')words=(await import('/locales/'+lang+'.js')).default;
}
export function tr(key,...args){
 const value=hasKey(words,key)?words[key]:key;
 return value.replace(/\{(\d+)\}/g,(_,n)=>args[n]??'{'+n+'}');
}
function local(text){
 const raw=text.trim();
 if(!raw)return text;
 if(hasKey(words,raw))return text.replace(raw,()=>words[raw]);
 const mixed=raw.match(/^([+×\-↑ \d.,/%·★]*)(.+?)([ ·\d/%:↑!+.,…]*)$/u);
 if(mixed&&hasKey(words,mixed[2]))return text.replace(mixed[2],()=>words[mixed[2]]);
 return text;
}
export function localize(root){
 if(lang==='de')return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(w.nextNode())if(!w.currentNode.parentElement?.closest('[translate="no"],.card-name,.logo,.user-text,.mvp-photo,.room-code,.code,.no-tr'))nodes.push(w.currentNode);
 for(const n of nodes)n.nodeValue=local(n.nodeValue);
 for(const el of root.querySelectorAll('[title],[placeholder],[aria-label],[aria-roledescription]')){
  for(const name of ['title','placeholder','aria-label','aria-roledescription']){
   const value=el.getAttribute(name);
   if(value)el.setAttribute(name,local(value));
  }
 }
}
