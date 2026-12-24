import {verifyFirebaseToken,boundedJson,FirebaseAuthError} from './firebase_auth.js';
import {json,isOwnSite,makeFirebaseSession,readSessionInfo,cookie,rateLimit,sign} from './util.js';
import {isStaging} from './staging.js';

function testUserIds(value) {
  if(value===undefined||value==='')return null;
  if(typeof value!=='string'||value.length>2048)throw new Error('test_configuration');
  const entries=value.split(',').map(part=>part.trim());
  if(entries.length>100||entries.some(part=>!/^[1-9]\d*$/.test(part)||!Number.isSafeInteger(Number(part))))throw new Error('test_configuration');
  return new Set(entries.map(Number));
}

export async function firebaseSession(env,request,{findUserByIdentity,createUser,finishSession,verifyToken=verifyFirebaseToken}={}) {
  const reply=(data,status)=>json(data,status,env,request,{'cache-control':'private, no-store','referrer-policy':'no-referrer'});
  if(env.FIREBASE_AUTH_MODE!=='firebase'||isStaging(env))return reply({error:'not_found'},404);
  if(request.method!=='POST')return reply({error:'method_not_allowed'},405);
  if(!isOwnSite(env,request.headers.get('origin'))||request.headers.get('x-requested-with')!=='m365')return reply({error:'forbidden'},403);
  if(typeof findUserByIdentity!=='function')return reply({error:'firebase_not_configured'},503);
  if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return reply({error:'bad_request'},400);
  let input;
  try {
    input=await boundedJson(request,12000);
    if(!input||Array.isArray(input)||Object.keys(input).some(k=>!['idToken','renew'].includes(k))||
      typeof input.idToken!=='string'||(Object.hasOwn(input,'renew')&&input.renew!==true))throw new Error();
  }catch{return reply({error:'bad_request'},400);}
  const ipKey=await sign(env.SESSION_SECRET,'firebase/exchange/ip/'+(request.headers.get('cf-connecting-ip')||'unknown'));
  if(!(await rateLimit(env.DB,'firebase-exchange:'+ipKey,30,300)))return reply({error:'rate'},429);
  let identity;
  try{identity=await verifyToken(env,input.idToken);}
  catch(error){
    const code=error instanceof FirebaseAuthError?error.code:'firebase_unavailable';
    return reply({error:code},code==='login'?401:code==='provider_not_enabled'?409:502);
  }
  let testIds;
  try{testIds=testUserIds(env.FIREBASE_AUTH_TEST_USER_IDS);}
  catch{return reply({error:'firebase_test_not_configured'},503);}
  const previous=await readSessionInfo(env,request);
  if(input.renew&&!previous)return reply({error:'fresh'},409);
  // A test login may only read existing identities; no lazy migration/backfill.
  let user=await findUserByIdentity(env.DB,identity.provider,identity.sub,testIds?{readOnly:true}:undefined);
  if(testIds&&(!user||!testIds.has(user.id)))return reply({error:'firebase_test_not_allowed'},403);
  if(input.renew&&(!user||previous.uid!==user.id||previous.iat!==identity.authTime))return reply({error:'fresh'},409);
  if(!user){
    // New users use the same controller as OAuth. Linking and merging remain
    // separate existing operations; neither is inferred from email/Firebase UID.
    if(env.FIREBASE_ALLOW_SIGNUP!=='1'||typeof createUser!=='function')return reply({error:'registration_required'},409);
    if(Math.floor(Date.now()/1000)-identity.authTime>600)return reply({error:'fresh'},401);
    user=await createUser(identity.provider,identity.sub,identity.name);
  }
  if(!user||user.banned||user.merged_into||user.provider==='dev')return reply({error:'forbidden'},403);
  let session;
  try{
    // Another tab may have completed a newer login. An older Firebase refresh
    // must not replace that cookie or downgrade its link/merge authentication time.
    if(previous?.uid===user.id&&previous.iat>identity.authTime)return reply({error:'fresh'},409);
    // Keep a browser-specific family across refreshes, including simultaneous
    // tabs. A legacy upgrade derives the same family from the same signed cookie.
    const sessionId=previous?.uid===user.id&&previous.iat===identity.authTime?
      previous.sessionId||(await sign(env.SESSION_SECRET,'firebase/session-id/'+previous.raw)).slice(0,22):undefined;
    session=await makeFirebaseSession(env,user.id,identity.authTime,identity.expiresAt,sessionId);
  }
  catch{return reply({error:'fresh'},401);}
  const response=reply({ok:true,userId:user.id},200);
  response.headers.append('set-cookie',cookie('m365s',session.value,session.maxAge));
  if(finishSession)await finishSession({user,provider:identity.provider,authTime:identity.authTime,session:session.value,headers:response.headers});
  return response;
}
