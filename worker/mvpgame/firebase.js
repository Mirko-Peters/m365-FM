// Firebase Cloud Messaging HTTP v1 for the installed game only. Public app
// config files never enter the Worker. Neither the OAuth target nor the
// project path can be supplied by a client or a subscription record.
import {b64u,sha256hex,sign} from '../src/util.js';
import {check} from './engine.js';
import {LANGS} from './public/lang.js';
const utf8=new TextEncoder(),now=()=>Math.floor(Date.now()/1000);
const bad='Diese Push-Anmeldung ist ungültig.',offline='Push ist gerade nicht verfügbar.';
const google='https://oauth2.googleapis.com/token';
const scope='https://www.googleapis.com/auth/firebase.messaging';
const mobile=/^fcm:(\d{10}):[a-f0-9]{64}$/;
const fidPattern=/^[a-zA-Z0-9_-]{22}$/;
const pem=/^-----BEGIN PRIVATE KEY-----\s+([A-Za-z0-9+/=\r\n]+)\s+-----END PRIVATE KEY-----$/;
function credential(env){
 if(!env.MVP_FCM_SERVICE_ACCOUNT||!env.SESSION_SECRET)return null;
 try{
  const c=JSON.parse(env.MVP_FCM_SERVICE_ACCOUNT);
  if(c.type!=='service_account'||typeof c.project_id!=='string'||!/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(c.project_id)||
   typeof c.client_email!=='string'||!/^[a-z0-9-]+@[a-z0-9-]+\.iam\.gserviceaccount\.com$/.test(c.client_email)||
   !c.client_email.endsWith('@'+c.project_id+'.iam.gserviceaccount.com')||typeof c.private_key!=='string'||
   !pem.test(c.private_key.trim()))return null;
  return c;
 }catch{return null;}
}
export const nativeEnabled=env=>!!credential(env);
export const nativeEndpoint=value=>typeof value==='string'&&mobile.test(value);
export const nativeActions=new Set(['appPushStatus','appPushSave','appPushRefresh']);

// Called only after login.js has verified this precise signed game session.
// Its digest limits changes to this device. The installation ID is never proof
// of account identity, even after a user logs out or a device changes hands.
export async function deviceEndpoint(request){
 const match=/(?:^|;\s*)__Host-mvp-app=(\d+\.(\d{10})\.[a-z]+\.[\w-]{16}\.[\w-]{43})(?:;|$)/.exec(request.headers.get('cookie')||'');
 check(match&&Number(match[2])>now(),bad);
 return 'fcm:'+match[2]+':'+await sha256hex('rush/device/v1/'+match[1]);
}
export async function forgetNative(d,uid,request){
 await d.prepare('DELETE FROM mvp_game_push WHERE endpoint=? AND user_id=?').bind(await deviceEndpoint(request),uid).run();
}

async function deviceKey(env){
 const raw=await sign(env.SESSION_SECRET,'rush/mobile/FCM/aes-gcm/v1');
 return crypto.subtle.importKey('raw',b64u.dec(raw),{name:'AES-GCM'},false,['encrypt','decrypt']);
}
const params=(row,iv)=>({name:'AES-GCM',iv,additionalData:utf8.encode([row.endpoint,row.user_id,row.auth].join('|'))});
async function seal(env,uid,endpoint,fid){
 const auth=await sign(env.SESSION_SECRET,'rush/mobile/fid/v1/'+fid);
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const cipher=await crypto.subtle.encrypt(params({endpoint,user_id:uid,auth},iv),await deviceKey(env),utf8.encode(fid));
 return {auth,p256dh:b64u.enc(iv)+'.'+b64u.enc(cipher)};
}
async function open(env,row){
 const [nonce,box]=row.p256dh.split('.');
 const clear=await crypto.subtle.decrypt(params(row,b64u.dec(nonce)),await deviceKey(env),b64u.dec(box));
 const fid=new TextDecoder().decode(clear);
 if(!fidPattern.test(fid))throw new Error(bad);
 return fid;
}

export async function nativePreference(env,user,request,action){
 check(user.mobile===true&&nativeActions.has(action.type),bad);
 const d=env.DB,uid=user.member.id,endpoint=await deviceEndpoint(request),at=now();
 const available=nativeEnabled(env);
 const status=async()=>{
  const row=await d.prepare('SELECT turns,daily FROM mvp_game_push WHERE endpoint=? AND user_id=?').bind(endpoint,uid).first();
  return {available,turns:!!row?.turns,daily:!!row?.daily};
 };
 if(action.type==='appPushStatus')return status();
 const {turns,daily,lang,fid}=action;
 if(action.type==='appPushSave'){
  check(typeof turns==='boolean'&&typeof daily==='boolean',bad);
  if(!daily&&!turns){
   await d.prepare('DELETE FROM mvp_game_push WHERE endpoint=? AND user_id=?').bind(endpoint,uid).run();
   return {available,turns:false,daily:false};
  }
 }
 check(available,offline);
 check(typeof lang==='string'&&Object.hasOwn(LANGS,lang)&&typeof fid==='string'&&fidPattern.test(fid),bad);
 const {auth,p256dh}=await seal(env,uid,endpoint,fid);
 if(action.type==='appPushRefresh'){
  // A delayed ID rotation can never re-enable a disabled preference or
  // silently move another installation's subscription to this session.
  await d.prepare(`UPDATE mvp_game_push SET auth=?,p256dh=?,lang=?,touched=?
   WHERE user_id=? AND endpoint=? AND NOT EXISTS (
   SELECT 1 FROM mvp_game_push WHERE auth=? AND endpoint<>? AND endpoint LIKE 'fcm:%')`)
    .bind(auth,p256dh,lang,at,uid,endpoint,auth,endpoint).run();
  return status();
 }
 // Keep the existing six-device limit. Moving the same device requires
 // explicit, new opt-in. The delete is conditional on a successful insert.
 const result=await d.batch([
  d.prepare(`INSERT INTO mvp_game_push(endpoint,user_id,auth,p256dh,lang,daily,turns,touched,seen)
   SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM mvp_game_push WHERE user_id=? AND endpoint<>?
    AND NOT (endpoint LIKE 'fcm:%' AND auth=?))<6
   ON CONFLICT(endpoint) DO UPDATE SET auth=excluded.auth,p256dh=excluded.p256dh,
     lang=excluded.lang,daily=excluded.daily,turns=excluded.turns,touched=excluded.touched,seen=excluded.seen
   WHERE mvp_game_push.user_id=excluded.user_id`).bind(endpoint,uid,auth,p256dh,lang,+daily,+turns,at,at,uid,endpoint,auth),
  d.prepare(`DELETE FROM mvp_game_push WHERE endpoint LIKE 'fcm:%' AND endpoint<>? AND auth=?
   AND EXISTS(SELECT 1 FROM mvp_game_push WHERE endpoint=? AND user_id=? AND auth=? AND p256dh=?)`)
    .bind(endpoint,auth,endpoint,uid,auth,p256dh)
 ]);
 check(result[0].meta.changes===1,bad);
 return {available,turns,daily};
}
const encoded=x=>b64u.enc(utf8.encode(JSON.stringify(x)));
const post=(body,headers)=>({method:'POST',body,headers,redirect:'error',signal:AbortSignal.timeout(8500)});
async function accessToken(service,request){
 const der=b64u.dec(pem.exec(service.private_key.trim())[1].replace(/\s/g,''));
 const key=await crypto.subtle.importKey('pkcs8',der,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
 const iat=now();
 const jwt=encoded({alg:'RS256',typ:'JWT'})+'.'+encoded({iss:service.client_email,scope,aud:google,iat,exp:iat+600});
 const signature=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,utf8.encode(jwt));
 const form=new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:jwt+'.'+b64u.enc(signature)});
 const result=await request(google,post(form.toString(),{'content-type':'application/x-www-form-urlencoded'}));
 if(!result.ok)throw new Error(offline);
 const token=(await result.json()).access_token;
 if(typeof token!=='string'||!token||/[\r\n]/.test(token))throw new Error(offline);
 return token;
}
// A batch shares one short-lived access token. No credential, decrypted
// registration or unresolved fetch promise crosses a Worker request.
export function firebaseSender(env,request=fetch){
 let authorization;
 return async(row,payload,opts)=>{
  try{
   const expiry=mobile.exec(row.endpoint)?.[1];
   if(!expiry)return {ok:false};
   if(Number(expiry)<=now())return {ok:false,gone:true};
   const service=credential(env);
   if(!service)return {ok:false};
   const fid=await open(env,row);
   const bearer=await (authorization??=accessToken(service,request));
   const high=opts.urgency==='high',kind=payload.tag==='rush-daily'?'daily':'turns';
   const ttl=Math.min(opts.ttl,Number(expiry)-now());
   if(ttl<=0)return {ok:false,gone:true};
   // Android receives data-only messages so that withdrawn local consent
   // can suppress a delivery already queued by FCM. No links or game IDs.
   const message={fid,
    android:{priority:high?'HIGH':'NORMAL',collapseKey:payload.tag,ttl:ttl+'s',data:{kind,body:payload.body}},
    apns:{headers:{'apns-priority':'10','apns-push-type':'alert','apns-collapse-id':payload.tag,
      'apns-expiration':String(now()+ttl)},payload:{aps:{alert:{title:'MVP Rush!',body:payload.body},
       sound:'default','thread-id':payload.tag},kind}}
   };
   const reply=await request('https://fcm.googleapis.com/v1/projects/'+service.project_id+'/messages:send',
     post(JSON.stringify({message}),{'content-type':'application/json',authorization:'Bearer '+bearer}));
   if(reply.ok)return {ok:true};
   const details=(await reply.json())?.error?.details;
   const gone=reply.status===404&&Array.isArray(details)&&details.some(e=>e?.['@type']==='type.googleapis.com/google.firebase.fcm.v1.FcmError'&&e.errorCode==='UNREGISTERED');
   return {ok:false,gone};
  }catch{return {ok:false};}
 };
}
