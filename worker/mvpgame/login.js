// The community session identifies a member, but linked accounts can have
// several providers. Bind a separate game proof to the actual successful
// OAuth redirect and the exact signed community session. The account's
// mutable primary provider cannot prove which login was used.
import {cookie,readSessionInfo,sign,verify,SESSION_DAYS} from '../src/util.js';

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
export async function memberSession(env,request){
 const stamp=/(?:^|;\s*)__Host-mvp-login=([a-z]+)\.([a-zA-Z0-9_-]{43})(?:;|$)/.exec(request.headers.get('cookie')||'');
 if(!stamp||!providersForGame.includes(stamp[1]))return null;
 const session=await readSessionInfo(env,request);
 if(!session||!await verify(env.SESSION_SECRET,value(stamp[1],session.raw),stamp[2]))return null;
 return {uid:session.uid,provider:stamp[1]};
}
