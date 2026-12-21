import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPair,exportJWK,createLocalJWKSet,SignJWT} from 'jose';
import {verifyFirebaseToken,FirebaseAuthError} from '../src/firebase_auth.js';

const now=Math.floor(Date.now()/1000),env={FIREBASE_PROJECT_ID:'m365-fm',FIREBASE_API_KEY:'public-fixture-api-key-0000'};
const pair=await generateKeyPair('RS256');
const keySet=createLocalJWKSet({keys:[{...await exportJWK(pair.publicKey),kid:'fixture',alg:'RS256',use:'sig'}]});
async function token(extra={},header={alg:'RS256',kid:'fixture'}) {
  return new SignJWT({aud:'m365-fm',iss:'https://securetoken.google.com/m365-fm',sub:'random-firebase-uid',iat:now,exp:now+3600,
    auth_time:now-1200,firebase:{sign_in_provider:'google.com',identities:{'google.com':['google-sub'],'github.com':['12345']}},...extra})
    .setProtectedHeader(header).sign(pair.privateKey);
}
function fixture() {
  const account={localId:'random-firebase-uid',displayName:'Existing Member',disabled:false,validSince:String(now-3600),
    providerUserInfo:[{providerId:'google.com',rawId:'google-sub'},{providerId:'github.com',rawId:'12345'}]};
  const calls=[];
  const options={keySet,now,send:async(url,init)=>{calls.push({url,init});return Response.json({users:[account]});}};
  return {account,options,calls};
}
const failure=code=>error=>error instanceof FirebaseAuthError&&error.code===code;

test('real jose verification accepts only current provider and keeps original auth_time',async()=>{
  const x=fixture(),jwt=await token({email:'ignored@example.com',admin:true});
  assert.deepEqual(await verifyFirebaseToken(env,jwt,x.options),{uid:'random-firebase-uid',provider:'google',sub:'google-sub',
    authTime:now-1200,expiresAt:now+3600,name:'Existing Member'});
  assert.equal(x.calls.length,1);
  assert.equal(x.calls[0].url,'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+env.FIREBASE_API_KEY);
  assert.equal(x.calls[0].init.redirect,'error');assert.deepEqual(JSON.parse(x.calls[0].init.body),{idToken:jwt});
});

test('wrong project, issuer, expired/future/missing time claims and tenants never reach account lookup',async()=>{
  const x=fixture();
  for(const extra of [{aud:'other'},{aud:['m365-fm','other']},{iss:'https://invalid.example'},
    {exp:now-1},{iat:now+1},{auth_time:now+1},{auth_time:undefined},{iat:undefined},{sub:''},
    {firebase:{sign_in_provider:'google.com',tenant:'tenant',identities:{'google.com':['google-sub']}}}])
    await assert.rejects(verifyFirebaseToken(env,await token(extra),x.options),failure('login'));
  assert.equal(x.calls.length,0);
});

test('wrong signing key, missing kid and unsigned input are rejected by established verifier',async()=>{
  const x=fixture(),jwt=await token(),other=await generateKeyPair('RS256');
  const wrongKeys=createLocalJWKSet({keys:[{...await exportJWK(other.publicKey),kid:'fixture',alg:'RS256'}]});
  await assert.rejects(verifyFirebaseToken(env,jwt,{...x.options,keySet:wrongKeys}),failure('login'));
  await assert.rejects(verifyFirebaseToken(env,await token({},{alg:'RS256'}),x.options),failure('login'));
  await assert.rejects(verifyFirebaseToken(env,'eyJhbGciOiJub25lIn0.e30.',x.options),failure('login'));
  assert.equal(x.calls.length,0);
});

test('linked identities do not authorize a different current provider or ambiguous subject',async()=>{
  const x=fixture();
  for(const firebase of [{sign_in_provider:'custom',identities:{'google.com':['google-sub']}},
    {sign_in_provider:'password',identities:{'google.com':['google-sub']}}])
    await assert.rejects(verifyFirebaseToken(env,await token({firebase}),x.options),failure('provider_not_enabled'));
  for(const identities of [{'google.com':['a','b']},{'github.com':['12345']},{'google.com':[]}])
    await assert.rejects(verifyFirebaseToken(env,await token({firebase:{sign_in_provider:'google.com',identities}}),x.options),failure('login'));
  assert.equal(x.calls.length,0);
});

test('lookup checks exact UID, disabled state, provider ownership and revocation against auth_time',async()=>{
  const jwt=await token();
  for(const change of [{localId:'other-user'},{disabled:true},{validSince:String(now-600)},
    {providerUserInfo:[{providerId:'github.com',rawId:'12345'}]}]){
    const x=fixture();Object.assign(x.account,change);
    await assert.rejects(verifyFirebaseToken(env,jwt,x.options),failure('login'));
  }
  const x=fixture();delete x.account.validSince;
  await assert.rejects(verifyFirebaseToken(env,jwt,x.options),failure('firebase_unavailable'));
});

test('Google/GitHub IDs are stable; Microsoft is gated and cannot collide with legacy Graph sub',async()=>{
  const x=fixture();
  const github=await verifyFirebaseToken(env,await token({firebase:{sign_in_provider:'github.com',identities:{'github.com':['12345']}}}),x.options);
  assert.equal(github.provider,'github');assert.equal(github.sub,'12345');
  const msToken=await token({firebase:{sign_in_provider:'microsoft.com',identities:{'microsoft.com':['tenant-oid']}}});
  await assert.rejects(verifyFirebaseToken(env,msToken,x.options),failure('provider_not_enabled'));
  x.account.providerUserInfo=[{providerId:'microsoft.com',rawId:'tenant-oid'}];
  const ms=await verifyFirebaseToken({...env,FIREBASE_MICROSOFT_ENABLED:'1'},msToken,x.options);
  assert.equal(ms.provider,'microsoft');assert.equal(ms.sub,'firebase:tenant-oid');
});

test('upstream deletion and operational errors expose no credentials and fail closed',async()=>{
  const x=fixture(),jwt=await token();
  for(const message of ['INVALID_ID_TOKEN','USER_DISABLED','USER_NOT_FOUND','TOKEN_EXPIRED'])
    await assert.rejects(verifyFirebaseToken(env,jwt,{...x.options,send:async()=>Response.json({error:{message}},{status:400})}),failure('login'));
  for(const send of [async()=>{throw Error('private-detail');},async()=>Response.json({error:{message:'API_KEY_INVALID'}},{status:403}),
    async()=>new Response('x'.repeat(70000))])
    await assert.rejects(verifyFirebaseToken(env,jwt,{...x.options,send}),failure('firebase_unavailable'));
});
