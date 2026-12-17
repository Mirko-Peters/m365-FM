// The community session identifies a member, but linked accounts can have
// several providers. Bind a separate game proof to the actual successful
// OAuth redirect and the exact signed community session. The account's
// mutable primary provider cannot prove which login was used.
import {b64u,cookie,randomToken,readSessionInfo,sha256hex,sign,verify,SESSION_DAYS} from '../src/util.js';

export const providersForGame=Object.freeze(['linkedin','github','google']);
export const previousGameOrigin='https://mvpgame.m365.fm';
export const origin=env=>env.MVP_GAME_SITE==='https://mvprush.m365.fm'?env.MVP_GAME_SITE:'';
const proofName='__Host-mvp-login';
const value=(provider,session)=>'mvp-rush/authorized/v1/'+provider+'/'+session;
export const clearGameLogin=()=>cookie(proofName,'',0);
export async function gameLogin(env,provider,session){
 if(!providersForGame.includes(provider)||!session)throw new Error('Invalid game sign-in');
 const proof=await sign(env.SESSION_SECRET,value(provider,session));
 return cookie(proofName,provider+'.'+proof,SESSION_DAYS*86400);
}
export async function memberSession(env,request,upgrade=null){
 if(request.headers.get('cookie')?.includes(appName+'=')){
   const session=await mobileSession(env,request);
   if(session)return session;
 }
 const stamp=/(?:^|;\s*)__Host-mvp-login=([a-z]+)\.([a-zA-Z0-9_-]{43})(?:;|$)/.exec(request.headers.get('cookie')||'');
 if(!stamp){
   if(!upgrade||request.method!=='GET'||request.headers.get('cookie')?.includes(proofName+'='))return null;
   const session=await readSessionInfo(env,request);
   if(!session)return null;
   // Older community sessions contained no provider tag. Reuse one only for
   // a single original identity, present before login and never relinked.
   // Missing history or ambiguous identities require fresh OAuth.
   const row=await env.DB.prepare(`SELECT i.provider FROM user_identities i JOIN users u ON u.id=i.user_id
    WHERE u.id=? AND u.banned=0 AND u.merged_into IS NULL AND i.provider=u.provider AND i.sub=u.sub
    AND i.created>0 AND i.created<=?
    AND NOT EXISTS(SELECT 1 FROM user_identities other WHERE other.user_id=u.id AND other.id<>i.id)
    AND NOT EXISTS(SELECT 1 FROM audit a WHERE a.user_id=u.id AND a.created>=?
      AND a.action IN ('identity-link','identity-unlink','account-merge'))`)
     .bind(session.uid,session.iat,session.iat).first();
   if(!row||!providersForGame.includes(row.provider))return null;
   upgrade.append('set-cookie',await gameLogin(env,row.provider,session.raw));
   return {uid:session.uid,provider:row.provider};
 }
 if(!providersForGame.includes(stamp[1]))return null;
 const session=await readSessionInfo(env,request);
 if(!session||!await verify(env.SESSION_SECRET,value(stamp[1],session.raw),stamp[2]))return null;
 return {uid:session.uid,provider:stamp[1]};
}

// Native apps start OAuth in the system browser. Only the exact game
// target can opt in, with a SHA-256 proof. The callback is fixed in code.
const appName='__Host-mvp-app';
const clock=()=>Math.floor(Date.now()/1000);
// Only the first edition had guest saves. The guest cookie is host-only
// on api-dub, so migrate there before handing a browser back to the game.
export async function recoverGuest(env,request,headers,uid){
 const token=/(?:^|;\s*)__Host-mvprush=([A-Za-z0-9_-]{32})(?:;|$)/.exec(request.headers.get('cookie')||'')?.[1];
 if(!token)return;
 const t=clock();
 await env.DB.prepare('UPDATE OR IGNORE mvp_game_players SET user_id=?,rev=rev+1,touched=? WHERE pid=? AND user_id IS NULL AND touched>=? AND NOT EXISTS (SELECT 1 FROM mvp_game_players WHERE user_id=?)')
   .bind(uid,t,'g:'+await sha256hex(token),t-30*86400,uid).run();
 headers.append('set-cookie',cookie('__Host-mvprush','',0));
}
const valid=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(v);
export const clearMobileLogin=()=>cookie(appName,'',0);
export function gameReturn(x,base){
 for(const name of ['app_sha256','web_sha256']){
   const tag=x.searchParams.get(name);
   if(valid(tag)&&x.href===base+'?'+name+'='+tag)return x.href;
 }
 return base;
}
export async function mobileRedirect(env,ret,user,provider){
 const x=new URL(ret),challenge=x.searchParams.get('app_sha256');
 if(!origin(env)||x.origin!==origin(env)||!providersForGame.includes(provider)||
    !valid(challenge)||x.href!==origin(env)+x.pathname+'?app_sha256='+challenge||
    !/^\/(?:[a-z]{2}\/)?play\/$/.test(x.pathname))return null;
 const code=randomToken(32);
 await env.DB.prepare('INSERT INTO mvp_game_app_codes(digest,challenge,user_id,provider,expires) VALUES (?,?,?,?,?)')
   .bind(await sha256hex(code),challenge,user,provider,clock()+90).run();
 return new Response(null,{status:302,headers:{
   location:'fm.m365.mvprush://login/complete?code='+code,'set-cookie':cookie('m365o','',0),
   'cache-control':'private, no-store','referrer-policy':'no-referrer','x-robots-tag':'noindex, noarchive'
 }});
}
export async function mobileExchange(env,{code,verifier},headers,providers){
 if(!valid(code)||!valid(verifier))return false;
 const challenge=b64u.enc(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
 // Consume and read in a single statement. A wrong proof cannot burn a code.
 const ticket=await env.DB.prepare('DELETE FROM mvp_game_app_codes WHERE digest=? AND challenge=? AND expires>? AND EXISTS (SELECT 1 FROM users WHERE id=user_id AND banned=0 AND merged_into IS NULL) RETURNING user_id,provider')
   .bind(await sha256hex(code),challenge,clock()).first();
 if(!ticket||!providersForGame.includes(ticket.provider)||!providers.includes(ticket.provider))return false;
 // Deliberately issue a game-only cookie, never a general community session.
 const age=SESSION_DAYS*86400;
 const value=[ticket.user_id,clock()+age,ticket.provider,randomToken(12)].join('.');
 const sig=await sign(env.SESSION_SECRET,'mvp-rush/mobile/v1/'+value);
 headers.append('set-cookie',cookie(appName,value+'.'+sig,age));
 return true;
}
async function mobileSession(env,request){
 const match=/(?:^|;\s*)__Host-mvp-app=((\d+)\.(\d+)\.([a-z]+)\.[\w-]{16})\.([\w-]{43})(?:;|$)/.exec(request.headers.get('cookie')||'');
 if(!match||+match[3]<=clock()||!providersForGame.includes(match[4]))return null;
 if(!await verify(env.SESSION_SECRET,'mvp-rush/mobile/v1/'+match[1],match[5]))return null;
 return {uid:+match[2],provider:match[4],mobile:true};
}
