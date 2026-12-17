// The LinkedIn in-app browser and privacy-restricted browsers can complete
// top-level OAuth while omitting api-dub cookies on the game's fetch(). Keep
// the signed community session on its own host. Only this game can exchange
// a receipt, with a second secret that never leaves its HttpOnly cookie.
import {b64u,cookie,randomToken,readSessionInfo,SESSION_DAYS,sha256hex,sign,verify} from '../src/util.js';
import {clearGameLogin,clearMobileLogin,origin,providersForGame} from './login.js';
import {blockedTransfer} from './web-oauth.js';
import {game,LANGS,rtl} from './public/lang.js';
import {copy} from './landing-copy.js';
import {esc} from './public/view.js';

const now=()=>Math.floor(Date.now()/1000);
const duration=SESSION_DAYS*86400;
const opaque=value=>typeof value==='string'&&/^[\w-]{43}$/.test(value);
const flowName='__Host-mvp-flow', sessionName='__Host-mvp-web';
const take=(request,name)=>new RegExp('(?:^|;\\s*)'+name+'=([\\w-]{43})(?:;|$)').exec(request.headers.get('cookie')||'')?.[1];
const noCache={'cache-control':'private, no-store','referrer-policy':'no-referrer','x-robots-tag':'noindex, nofollow, noarchive'};
const challenge=async (secret,provider,path)=>b64u.enc(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mvprush/web/1/'+provider+path+'/'+secret)));
const receiptHash=code=>sha256hex('mvprush/receipt/1/'+code);
const sessionHash=(env,secret)=>sign(env.SESSION_SECRET,'mvprush/browser/1/'+secret);
const communityHash=(env,session)=>sign(env.SESSION_SECRET,'mvprush/community/1/'+session);
const logoutMessage=(hash,until,lang)=>'mvprush/logout/1/'+hash+'/'+until+'/'+lang;

export async function beginWebLogin(env,request,providers){
 const u=new URL(request.url),provider=u.pathname.slice('/signin/'.length),lang=u.searchParams.get('lang');
 if(u.origin!==origin(env)||request.method!=='GET'||!providersForGame.includes(provider)||!providers.includes(provider)||
    !Object.hasOwn(LANGS,lang)||u.search!=='?lang='+lang)return new Response(null,{status:404,headers:noCache});
 // Bind concurrent attempts to the same browser. Each still gets its own
 // signed OAuth state, and each approved receipt can be consumed only once.
 const secret=take(request,flowName)||randomToken(32),path=game(lang);
 const ret=u.origin+path+'?web_sha256='+await challenge(secret,provider,path);
 return new Response(null,{status:303,headers:{...noCache,location:env.API+'/auth/login/'+provider+'?return='+encodeURIComponent(ret),
   'set-cookie':cookie(flowName,secret,600)}});
}

// Only called following a verified, successful provider callback. This is
// not an account-link, a native-app grant or a way to log in with Microsoft.
export async function webApproval(env,ret,uid,provider,session){
 const u=new URL(ret),binding=u.searchParams.get('web_sha256');
 if(!origin(env)||u.origin!==origin(env)||!opaque(binding)||!providersForGame.includes(provider)||
    u.href!==origin(env)+u.pathname+'?web_sha256='+binding||!/^\/(?:[a-z]{2}\/)?play\/$/.test(u.pathname))return ret;
 const code=randomToken(32);
 await env.DB.prepare('INSERT INTO mvp_game_web_sessions(digest,challenge,community_hash,user_id,provider,expires) VALUES (?,?,?,?,?,?)')
  .bind(await receiptHash(code),binding,await communityHash(env,session),uid,provider,now()+90).run();
 // Fragment transport for clients that do not request an HTML document.
 // Navigating browsers use a form post before loading the game.
 return u.origin+u.pathname+'#rush-login='+provider+'.'+code;
}

// Keep one-use codes out of HTTP URLs. In-app browsers can drop fragments
// or reopen /play/ while scripts are loading. Complete the exchange before
// the first game request, using only two fixed destinations.
function transfer(env,fields,headers=new Headers()){
 const {lang}=fields,t=copy[lang],nonce=randomToken(18);
 const toAPI=Boolean(fields.binding);
 const host=toAPI?env.API:origin(env);
 const path=toAPI?'/auth/mvprush/continue':'/signin/finish';
 headers.delete('location');
 for(const [k,v] of Object.entries(noCache))headers.set(k,v);
 headers.set('referrer-policy','origin');
 headers.set('content-type','text/html; charset=utf-8');
 headers.set('x-content-type-options','nosniff');
 headers.set('content-security-policy',"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; form-action "+host+" "+origin(env)+"; base-uri 'none'; frame-ancestors 'none'");
 const hidden=Object.entries(fields).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+esc(v)+'">').join('');
 return new Response(`<!doctype html><html lang="${lang}" dir="${rtl(lang)?'rtl':'ltr'}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>MVP Rush!</title>
  <style nonce="${nonce}">body{background:#070e28;color:#fff;text-align:center;padding:18vh 1rem;font:1rem/1.5 system-ui}button{background:#ffdc36;border:0;border-radius:8px;font:bold 1rem system-ui;padding:1rem 2rem;cursor:pointer}</style></head>
  <body><h1>MVP Rush!</h1><p>${esc(t.load)}</p><form method="post" action="${host+path}" autocomplete="off">${hidden}<button>${esc(t.play)}</button></form>
  <script nonce="${nonce}">document.forms[0].submit()</script></body></html>`,{headers});
}

export function browserApproval(env,request,headers){
 if(!request.headers.get('accept')?.includes('text/html'))return null;
 const u=new URL(headers.get('location'));
 const grant=/^#rush-login=(linkedin|github|google)\.([\w-]{43})$/.exec(u.hash);
 const lang=u.pathname==='/play/'?'en':u.pathname.split('/')[1];
 if(!grant||u.origin!==origin(env)||!Object.hasOwn(LANGS,lang)||u.pathname!==game(lang)||u.search)return null;
 return transfer(env,{lang,provider:grant[1],code:grant[2]},headers);
}

// Switching browsers before OAuth can lose the start cookie. Two requests
// started before either response arrived can also leave the other cookie.
// Only the API host, after proving the matching signed session, may rotate
// a pending receipt to the current challenge. At most one retry.
export async function finishWebNavigation(env,request,providers){
 const u=new URL(request.url),api=u.origin===env.API;
 const fail=()=>blockedTransfer(env,request)||new Response(null,{status:403,headers:noCache});
 if(!origin(env)||request.method!=='POST'||u.search||
    u.href!==(api?env.API+'/auth/mvprush/continue':origin(env)+'/signin/finish')||
    request.headers.get('origin')!==(api?origin(env):env.API)||
    !/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get('content-type')||'')||
    Number(request.headers.get('content-length'))>512)return fail();
 const data=await request.text();
 if(data.length>512)return fail();
 const body=new URLSearchParams(data),lang=body.get('lang'),provider=body.get('provider'),code=body.get('code');
 if(!Object.hasOwn(LANGS,lang)||!providersForGame.includes(provider)||!providers.includes(provider)||!opaque(code))return fail();
 const back=new Headers({...noCache,location:origin(env)+game(lang)+'#rush-login=unavailable'});
 const end=()=>new Response(null,{status:303,headers:back});
 if(api){
   const binding=body.get('binding');
   if(!opaque(binding))return fail();
   const session=await readSessionInfo(env,request);
   if(!session)return end();
   const next=randomToken(32);
   const row=await env.DB.prepare(`UPDATE mvp_game_web_sessions SET digest=?,challenge=?
     WHERE digest=? AND challenge IS NOT NULL AND provider=? AND community_hash=? AND user_id=? AND expires>?
     AND EXISTS (SELECT 1 FROM users WHERE id=user_id AND banned=0 AND merged_into IS NULL) RETURNING user_id`)
     .bind(await receiptHash(next),binding,await receiptHash(code),provider,await communityHash(env,session.raw),session.uid,now()).first();
   return row?transfer(env,{lang,provider,code:next,retry:'1'}):end();
 }
 if(await exchangeWebLogin(env,request,{lang,provider,code},back,providers)){
   back.set('location',origin(env)+game(lang));
   return end();
 }
 if(body.has('retry'))return end();
 const pending=await env.DB.prepare('SELECT 1 FROM mvp_game_web_sessions WHERE digest=? AND challenge IS NOT NULL AND provider=? AND expires>?')
   .bind(await receiptHash(code),provider,now()).first();
 if(!pending)return end();
 const current=take(request,flowName),secret=current||randomToken(32);
 const binding=await challenge(secret,provider,game(lang));
 const headers=new Headers();
 if(!current)headers.append('set-cookie',cookie(flowName,secret,90));
 return transfer(env,{lang,provider,code,binding},headers);
}

export async function exchangeWebLogin(env,request,{code,lang,provider},headers,providers){
 const flow=take(request,flowName);
 if(!flow||!opaque(code)||typeof lang!=='string'||!Object.hasOwn(LANGS,lang)||!providersForGame.includes(provider)||!providers.includes(provider))return false;
 const next=randomToken(32),t=now();
 // Compare the challenge and rotate the primary key in the same statement.
 // A different browser cannot redeem or consume another browser's receipt.
 const row=await env.DB.prepare('UPDATE mvp_game_web_sessions SET digest=?,challenge=NULL,expires=? WHERE digest=? AND challenge=? AND provider=? AND expires>? AND EXISTS (SELECT 1 FROM users WHERE id=user_id AND banned=0 AND merged_into IS NULL) RETURNING user_id')
  .bind(await sessionHash(env,next),t+duration,await receiptHash(code),await challenge(flow,provider,game(lang)),provider,t).first();
 if(!row)return false;
 const prior=take(request,sessionName);
 if(prior)await env.DB.prepare('DELETE FROM mvp_game_web_sessions WHERE digest=?').bind(await sessionHash(env,prior)).run();
 headers.append('set-cookie',cookie(flowName,'',0));
 headers.append('set-cookie',cookie(sessionName,next,duration));
 return true;
}

export async function webSession(env,request,headers){
 const secret=take(request,sessionName);
 if(!secret)return null;
 const digest=await sessionHash(env,secret);
 const row=await env.DB.prepare(`SELECT u.id,u.name,u.provider,u.sub,u.role,w.provider AS via
   FROM mvp_game_web_sessions w JOIN users u ON u.id=w.user_id
   WHERE w.digest=? AND w.challenge IS NULL AND w.expires>? AND u.banned=0 AND u.merged_into IS NULL`)
  .bind(digest,now()).first();
 if(!row||!providersForGame.includes(row.via)){
   headers.append('set-cookie',cookie(sessionName,'',0));
   return null;
 }
 return {uid:row.id,provider:row.via,member:row};
}

// A community sign-out or account switch revokes exactly its game session,
// including a receipt still in flight. No logout on a second device.
export async function revokeWebLogin(env,request){
 if(!origin(env))return;
 const session=await readSessionInfo(env,request);
 if(session)await env.DB.prepare('DELETE FROM mvp_game_web_sessions WHERE community_hash=?')
   .bind(await communityHash(env,session.raw)).run();
}

export async function endWebLogin(env,request,headers,lang){
 const secret=take(request,sessionName);
 if(!secret)return null;
 const row=await env.DB.prepare('DELETE FROM mvp_game_web_sessions WHERE digest=? AND challenge IS NULL RETURNING community_hash')
   .bind(await sessionHash(env,secret)).first();
 headers.append('set-cookie',cookie(sessionName,'',0));
 if(!row)return null;
 // Only a top-level navigation can reliably clear the other host's cookies
 // on an affected device. This proof authorizes sign-out, never sign-in.
 if(typeof lang!=='string'||!Object.hasOwn(LANGS,lang))lang='en';
 const until=now()+90;
 const proof=await sign(env.SESSION_SECRET,logoutMessage(row.community_hash,until,lang));
 return {until,proof,lang};
}

export async function endCommunityLogin(env,request){
 const u=new URL(request.url);
 const lang=u.searchParams.get('lang'),until=u.searchParams.get('until'),proof=u.searchParams.get('proof');
 if(!origin(env)||u.origin!==env.API||request.method!=='GET'||!Object.hasOwn(LANGS,lang)||!opaque(proof)||
    !/^\d{10}$/.test(until)||+until<now()||+until>now()+90)return new Response(null,{status:400,headers:noCache});
 const session=await readSessionInfo(env,request);
 const h=new Headers({...noCache,location:origin(env)+game(lang)});
 if(session&&await verify(env.SESSION_SECRET,logoutMessage(await communityHash(env,session.raw),until,lang),proof)){
   h.append('set-cookie',cookie('m365s','',0));
   h.append('set-cookie',clearGameLogin());
   h.append('set-cookie',clearMobileLogin());
 }
 return new Response(null,{status:303,headers:h});
}
