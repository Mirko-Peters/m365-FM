import {readSessionInfo,sign} from '../src/util.js';
import {origin,providersForGame,memberSession,gameLogin,clearGameLogin,clearMobileLogin} from './login.js';

export async function communityHash(env,session){
 const info=await readSessionInfo(env,{headers:new Headers({cookie:'m365s='+session})});
 // v2 identifies a browser session independently of its refreshed expiry.
 // Legacy sessions retain their exact existing hash and logout semantics.
 const binding=info?.sessionId?`v2/${info.uid}/${info.iat}/${info.sessionId}`:session;
 return sign(env.SESSION_SECRET,'mvprush/community/1/'+binding);
}

export async function revokeCommunitySession(env,request){
 if(!origin(env))return;
 const session=await readSessionInfo(env,request);
 if(session)await env.DB.prepare('DELETE FROM mvp_game_web_sessions WHERE community_hash=?')
   .bind(await communityHash(env,session.raw)).run();
}

// A refreshed Firebase ID token keeps auth_time. Move only this browser's
// matching game grants to its new cookie; retain their original expiry.
export async function renewCommunitySession(env,request,{uid,provider,authTime,session}){
 if(!origin(env)||!providersForGame.includes(provider))return false;
 const previous=await readSessionInfo(env,request);
 const next=await readSessionInfo(env,{headers:new Headers({cookie:'m365s='+session})});
 if(!previous||!next||previous.uid!==uid||next.uid!==uid||previous.iat!==authTime||next.iat!==authTime)return false;
 const oldHash=await communityHash(env,previous.raw),newHash=await communityHash(env,next.raw),now=Math.floor(Date.now()/1000);
 await env.DB.batch([
   env.DB.prepare('UPDATE mvp_game_web_sessions SET community_hash=? WHERE community_hash=? AND user_id=? AND provider=? AND expires>?')
     .bind(newHash,oldHash,uid,provider,now),
   // When the cookie is unchanged, retain matching rows. Otherwise remove any
   // old grants that could not be transferred (different provider/user/expiry).
   env.DB.prepare('DELETE FROM mvp_game_web_sessions WHERE community_hash=? AND (user_id<>? OR provider<>? OR expires<=? OR ?<>?)')
     .bind(oldHash,uid,provider,now,oldHash,newHash),
 ]);
 return true;
}

export async function finishFirebaseGameSession(env,request,{user,provider,authTime,session,headers}){
 if(!origin(env))return;
 const hasMobile=request.headers.get('cookie')?.includes('__Host-mvp-app=');
 const mobile=hasMobile?await memberSession(env,request):null;
 const renewed=await renewCommunitySession(env,request,{uid:user.id,provider,authTime,session});
 if(!renewed)await revokeCommunitySession(env,request);
 headers.append('set-cookie',providersForGame.includes(provider)?await gameLogin(env,provider,session):clearGameLogin());
 if(hasMobile&&!(renewed&&mobile?.mobile===true&&mobile.uid===user.id&&mobile.provider===provider))
   headers.append('set-cookie',clearMobileLogin());
}
