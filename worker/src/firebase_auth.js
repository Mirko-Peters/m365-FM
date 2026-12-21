import {createRemoteJWKSet, jwtVerify} from 'jose';

const PROJECT = 'm365-fm';
const keys = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'),
  {timeoutDuration:5000, cooldownDuration:30000, cacheMaxAge:300000});

export class FirebaseAuthError extends Error {
  constructor(code) {super(code); this.code=code;}
}
const invalid = () => {throw new FirebaseAuthError('login');};
const unavailable = () => {throw new FirebaseAuthError('firebase_unavailable');};

export async function boundedJson(response, maxBytes) {
  const reader=response.body?.getReader();
  if(!reader) throw new Error('Empty JSON');
  const chunks=[];let size=0;
  for(;;) {
    const {value,done}=await reader.read();if(done)break;
    size+=value.byteLength;
    if(size>maxBytes){await reader.cancel();throw new Error('JSON size');}
    chunks.push(value);
  }
  const bytes=new Uint8Array(size);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  return JSON.parse(new TextDecoder().decode(bytes));
}

// Only public verification keys and the public Firebase API key are needed.
// keySet/send injection is for tests; production always uses the fixed Google URLs.
export async function verifyFirebaseToken(env,idToken,{keySet=keys,send=fetch,now=Math.floor(Date.now()/1000)}={}) {
  if(env.FIREBASE_PROJECT_ID!==PROJECT || !/^[A-Za-z0-9_-]{20,100}$/.test(env.FIREBASE_API_KEY||'')) unavailable();
  if(typeof idToken!=='string'||idToken.length>10000||!/^[-\w]+\.[-\w]+\.[-\w]+$/.test(idToken))invalid();
  let payload;
  try {
    const result=await jwtVerify(idToken,keySet,{algorithms:['RS256'],issuer:'https://securetoken.google.com/'+PROJECT,
      audience:PROJECT,requiredClaims:['sub','iat','exp','auth_time'],currentDate:new Date(now*1000),clockTolerance:0});
    if(typeof result.protectedHeader.kid!=='string'||!result.protectedHeader.kid)invalid();
    payload=result.payload;
  } catch(error) {
    if(error?.code==='ERR_JWKS_TIMEOUT'||error instanceof TypeError)unavailable();
    invalid();
  }
  if(payload.aud!==PROJECT || typeof payload.sub!=='string'||!payload.sub||payload.sub.length>128||payload.firebase?.tenant ||
    !Number.isSafeInteger(payload.iat)||payload.iat>now||payload.iat<1||
    !Number.isSafeInteger(payload.auth_time)||payload.auth_time<1||payload.auth_time>payload.iat||
    !Number.isSafeInteger(payload.exp)||payload.exp<=now)invalid();
  const firebaseProvider=payload.firebase?.sign_in_provider;
  const provider=firebaseProvider==='google.com'?'google':firebaseProvider==='github.com'?'github':
    firebaseProvider==='microsoft.com'&&env.FIREBASE_MICROSOFT_ENABLED==='1'?'microsoft':null;
  if(!provider)throw new FirebaseAuthError('provider_not_enabled');
  const subjects=payload.firebase.identities?.[firebaseProvider];
  if(!Array.isArray(subjects)||subjects.length!==1||typeof subjects[0]!=='string'||!subjects[0]||subjects[0].length>255)invalid();
  const providerSubject=subjects[0];
  // Firebase Microsoft uses oid; legacy Graph sub has a different identity space.
  const sub=provider==='microsoft'?'firebase:'+providerSubject:providerSubject;
  let account;
  try {
    const response=await send('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+encodeURIComponent(env.FIREBASE_API_KEY),{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(7000),headers:{'content-type':'application/json'},body:JSON.stringify({idToken})});
    const data=await boundedJson(response,65536);
    if(!response.ok) {
      if(['INVALID_ID_TOKEN','TOKEN_EXPIRED','USER_DISABLED','USER_NOT_FOUND'].includes(data?.error?.message))invalid();
      unavailable();
    }
    if(!Array.isArray(data.users)||data.users.length!==1)invalid();
    account=data.users[0];
  } catch(error) {if(error instanceof FirebaseAuthError)throw error;unavailable();}
  if(account.localId!==payload.sub||account.disabled===true)invalid();
  // A refresh changes iat, not auth_time. Compare revocation against the latter.
  if(!/^\d{1,12}$/.test(String(account.validSince??'')))unavailable();
  if(payload.auth_time<Number(account.validSince))invalid();
  // Also require that the currently used identity still belongs to this user.
  if(!account.providerUserInfo?.some(p=>p.providerId===firebaseProvider &&
    (p.rawId===providerSubject || p.federatedId===providerSubject)))invalid();
  return {uid:payload.sub,provider,sub,authTime:payload.auth_time,expiresAt:payload.exp,
    name:typeof account.displayName==='string'?account.displayName:''};
}
