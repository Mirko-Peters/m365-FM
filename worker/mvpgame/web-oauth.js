// Concurrent game starts must not replace the central sign-in/linking cookie.
// Only a canonical browser game return gets this namespace. Each attempt
// still requires its own signed HttpOnly cookie and a matching state.
import {cookie,esc,randomToken} from '../src/util.js';
import {origin,providersForGame} from './login.js';
import {game,LANGS,rtl} from './public/lang.js';
import {messages} from './web-oauth-copy.js';

const prefix='__Host-mvp-o-';
export function webAttempt(env,ret,provider,nonce){
 if(!origin(env)||!providersForGame.includes(provider))return null;
 const u=new URL(ret),lang=u.pathname==='/play/'?'en':u.pathname.split('/')[1];
 const binding=u.searchParams.get('web_sha256');
 if(!Object.hasOwn(LANGS,lang)||!/^[\w-]{43}$/.test(binding)||
    u.href!==origin(env)+game(lang)+'?web_sha256='+binding)return null;
 return {state:'mr1_'+lang+'_'+provider+'_'+nonce,name:prefix+nonce};
}

// The public part of state selects a cookie, a locale and fixed retry links.
// It cannot authorize a callback or supply a return address.
export function readWebAttempt(env,state,provider){
 if(!origin(env)||!providersForGame.includes(provider))return null;
 const match=/^mr1_([a-z]{2})_([a-z]+)_([\w-]{22})$/.exec(state);
 if(!match||!Object.hasOwn(LANGS,match[1])||provider!==match[2])return null;
 return {lang:match[1],provider,name:prefix+match[3]};
}

export function pruneAttempts(request,headers){
 // The browser sends same-path cookies oldest first. Limit abandoned
 // attempts to three plus the new one during the ten-minute lifetime.
 const pending=(request.headers.get('cookie')||'').split(/;\s*/).map(s=>s.split('=',1)[0])
   .filter(name=>/^__Host-mvp-o-[\w-]{22}$/.test(name));
 for(const name of pending.slice(0,-3))headers.append('set-cookie',cookie(name,'',0));
}

export function signInHelp(env,attempt,reason){
 const {lang,provider}=attempt,site=origin(env),nonce=randomToken(18);
 const [title,tip,cancelled,failed,retry,back]=messages[lang];
 const summary=reason==='MR-02'?cancelled:reason==='MR-03'?failed:title;
 const target=site+game(lang);
 const headers=new Headers({
   'content-type':'text/html; charset=utf-8','cache-control':'private, no-store','referrer-policy':'no-referrer',
   'x-robots-tag':'noindex, nofollow, noarchive','x-content-type-options':'nosniff',
   'content-security-policy':"default-src 'none'; style-src 'nonce-"+nonce+"'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
 });
 if(reason==='MR-02'||reason==='MR-03')headers.append('set-cookie',cookie(attempt.name,'',0));
 const link=provider?site+'/signin/'+provider+'?lang='+lang:target;
 return new Response(`<!doctype html><html lang="${lang}" dir="${rtl(lang)?'rtl':'ltr'}"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(summary)} · MVP Rush!</title>
 <style nonce="${nonce}">
 *{box-sizing:border-box}body{margin:0;background:#080e29;color:#f8fbff;font:1rem/1.5 system-ui,sans-serif}
 main{max-width:28rem;margin:auto;padding:clamp(2rem,14vh,9rem) 1.4rem 2rem}strong{font:bold italic 1.3rem system-ui;color:#ffdc36}
 h1{font-size:clamp(1.6rem,6vw,2.1rem);line-height:1.16;text-wrap:balance;margin:1.1rem 0}
 p{color:#dbe4ff;margin:0 0 1.6rem}a{display:block;color:#fff;text-align:center;padding:1rem;overflow-wrap:anywhere}
 a:first-of-type{background:#ffdc36;color:#080e29;font-weight:800;border-radius:.65rem;text-decoration:none}
 a:focus-visible{outline:3px solid #6be6ff;outline-offset:3px}small{display:block;text-align:center;color:#acbad6;margin-top:1.2rem}
 </style></head><body><main><strong dir="ltr">MVP RUSH!</strong><h1>${esc(summary)}</h1>
 ${reason==='MR-01'||reason==='MR-04'?'<p>'+esc(tip)+'</p>':''}
 <a data-signin-retry href="${link}">${esc(provider?retry:back)}</a>
 ${provider?'<a href="'+target+'">'+esc(back)+'</a>':''}
 <small dir="ltr">${reason}</small></main></body></html>`,{status:reason==='MR-04'?403:400,headers});
}

export function blockedTransfer(env,request){
 if(origin(env)&&request.headers.get('accept')?.includes('text/html')){
   const preferred=(request.headers.get('accept-language')||'').toLowerCase().split(/[-,;]/,1)[0];
   return signInHelp(env,{lang:Object.hasOwn(LANGS,preferred)?preferred:'en'},'MR-04');
 }
 return null;
}
