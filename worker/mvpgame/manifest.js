import {game,rtl,LANGS} from './public/lang.js';
import {copy} from './landing-copy.js';
export function gameManifest(path){
 const match=path.match(/^\/(?:([a-z]{2})\/)?manifest\.webmanifest$/);
 if(!match)return null;
 const l=match[1]||'en';
 if(!Object.hasOwn(LANGS,l))return null;
 return {id:'/play/',name:'MVP Rush!',short_name:'MVP Rush!',description:copy[l].meta,lang:l,dir:rtl(l)?'rtl':'ltr',
  start_url:game(l),scope:'/',display:'standalone',background_color:'#06091e',theme_color:'#090e29',
  categories:['games','entertainment','education'],
  icons:[192,512].map(n=>({src:'/art/icon-'+n+'.png',sizes:n+'x'+n,type:'image/png',purpose:'any'}))};
}
