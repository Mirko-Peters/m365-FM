import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {firebaseSession} from '../src/firebase_session.js';
import {FirebaseAuthError} from '../src/firebase_auth.js';
import {makeFirebaseSession,makeSession,readSessionInfo,SESSION_DAYS} from '../src/util.js';

const time=()=>Math.floor(Date.now()/1000);
const cookieRequest=value=>new Request('https://api-dub.m365.fm',{headers:{cookie:'m365s='+value}});
function fixture(t) {
  const raw=new DatabaseSync(':memory:');t.after(()=>raw.close());
  raw.exec(`CREATE TABLE users(id INTEGER PRIMARY KEY,provider TEXT,banned INTEGER DEFAULT 0,merged_into INTEGER);
    CREATE TABLE user_identities(user_id INTEGER,provider TEXT,sub TEXT,UNIQUE(provider,sub));
    CREATE TABLE ratelimit(k TEXT PRIMARY KEY,n INTEGER,win INTEGER);
    INSERT INTO users(id,provider) VALUES(7,'linkedin'),(8,'google');
    INSERT INTO user_identities VALUES(7,'github','12345'),(7,'google','google-sub'),(8,'google','other-sub');`);
  const DB={prepare(sql){return {bind(...args){return {async first(){return raw.prepare(sql).get(...args)||null;},async run(){return raw.prepare(sql).run(...args);}};}};}};
  const env={DB,SESSION_SECRET:'local-fixture',SITE:'https://www.m365.fm',API:'https://api-dub.m365.fm',FIREBASE_AUTH_MODE:'firebase'};
  const identity={uid:'random-firebase-uid',provider:'google',sub:'google-sub',authTime:time()-1200,expiresAt:time()+3500,name:'Unchanged Name'};
  const lookups=[],lookupOptions=[],completions=[],created=[];
  const dependencies={
    async findUserByIdentity(db,provider,sub,options){assert.equal(db,DB);lookups.push({provider,sub});lookupOptions.push(options);
      return raw.prepare('SELECT u.* FROM users u JOIN user_identities i ON i.user_id=u.id WHERE i.provider=? AND i.sub=?').get(provider,sub)||null;},
    async verifyToken(){return identity;},
    async finishSession(value){completions.push(value);},
    async createUser(...args){created.push(args);return {id:9,provider:args[0]};}
  };
  const request=(overrides={})=>new Request(env.API+'/api/auth/firebase/session',{method:overrides.method||'POST',
    headers:{origin:env.SITE,'content-type':'application/json','x-requested-with':'m365','cf-connecting-ip':'192.0.2.1',...overrides.headers},
    ...(overrides.method==='GET'?{}:{body:JSON.stringify(overrides.body||{idToken:'fixture.payload.signature'})})});
  const run=(overrides={})=>firebaseSession(env,request(overrides),dependencies);
  return {raw,env,identity,dependencies,request,run,lookups,lookupOptions,completions,created};
}

test('refresh preserves original auth_time; old cookies remain readable',async()=>{
  const env={SESSION_SECRET:'fixture'},authTime=time()-1200;
  const session=await makeFirebaseSession(env,7,authTime,time()+3500);
  const parsed=await readSessionInfo(env,cookieRequest(session.value));
  assert.equal(parsed.uid,7);assert.equal(parsed.iat,authTime);assert.ok(time()-parsed.iat>600);
  assert.ok(session.maxAge<=3500);assert.ok(session.maxAge>3400);
  const refreshed=await makeFirebaseSession(env,7,authTime,time()+7200);
  assert.equal(refreshed.maxAge,3600);assert.equal((await readSessionInfo(env,cookieRequest(refreshed.value))).iat,authTime);
  assert.equal(await readSessionInfo(env,cookieRequest(session.value.replace('v2.7.','v2.8.'))),null);
  const legacy=await readSessionInfo(env,cookieRequest(await makeSession(env,7)));
  assert.equal(legacy.uid,7);assert.ok(Math.abs(legacy.iat-time())<=1);
});

test('session has bounded token lifetime and original authentication ceiling',async()=>{
  const env={SESSION_SECRET:'fixture'},now=time();
  const cap=await makeFirebaseSession(env,7,now-SESSION_DAYS*86400+30,now+3600);assert.ok(cap.maxAge<=30);
  for(const [auth,exp] of [[now-SESSION_DAYS*86400-1,now+3600],[now+10,now+3600],[now,now-1]])
    await assert.rejects(makeFirebaseSession(env,7,auth,exp));
});

test('exchange is optional, exact-origin CSRF protected and unavailable to staging',async t=>{
  const x=fixture(t);
  for(const extra of [{FIREBASE_AUTH_MODE:undefined},{ENVIRONMENT:'staging'}])
    assert.equal((await firebaseSession({...x.env,...extra},x.request(),x.dependencies)).status,404);
  assert.equal((await x.run({method:'GET'})).status,405);
  for(const headers of [{origin:'https://foreign.invalid'},{'x-requested-with':''},{'content-type':'text/plain'}])
    assert.ok([400,403].includes((await x.run({headers})).status));
  assert.equal(x.lookups.length,0);
});

test('linked Google/GitHub logins use same D1 account without a Firebase UID constraint or profile/link changes',async t=>{
  const x=fixture(t);
  for(const [provider,sub] of [['google','google-sub'],['github','12345']]){
    Object.assign(x.identity,{provider,sub});
    const res=await x.run();assert.equal(res.status,200);assert.deepEqual(await res.json(),{ok:true,userId:7});
    assert.deepEqual(x.lookups.at(-1),{provider,sub});assert.equal(x.completions.at(-1).provider,provider);
    const parsed=await readSessionInfo(x.env,new Request(x.env.API,{headers:{cookie:res.headers.get('set-cookie')}}));
    assert.equal(parsed.uid,7);assert.equal(parsed.iat,x.identity.authTime);
    assert.equal(res.headers.get('cache-control'),'private, no-store');assert.match(res.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Lax/);
  }
  assert.equal(x.created.length,0);assert.equal(x.raw.prepare('SELECT COUNT(*) n FROM users').get().n,2);
  assert.equal(x.raw.prepare('SELECT COUNT(*) n FROM user_identities').get().n,3);
});

test('D1 identity moves after a merge resolve survivor; banned and merged records cannot sign in',async t=>{
  const x=fixture(t);x.raw.exec("UPDATE user_identities SET user_id=8 WHERE provider='google' AND sub='google-sub'; UPDATE users SET merged_into=8 WHERE id=7");
  const moved=await x.run();assert.equal(moved.status,200);assert.equal((await moved.json()).userId,8);
  x.raw.exec('UPDATE users SET banned=1 WHERE id=8');assert.equal((await x.run()).status,403);
  Object.assign(x.identity,{provider:'github',sub:'12345'});assert.equal((await x.run()).status,403);
});

test('new identities need explicit signup configuration and fresh auth; creation uses existing controller only',async t=>{
  const x=fixture(t);x.identity.sub='new-google-sub';
  assert.equal((await x.run()).status,409);assert.equal(x.created.length,0);
  x.env.FIREBASE_ALLOW_SIGNUP='1';assert.equal((await x.run()).status,401);assert.equal(x.created.length,0);
  x.identity.authTime=time();const res=await x.run();assert.equal(res.status,200);
  assert.deepEqual(x.created,[['google','new-google-sub','Unchanged Name']]);
  assert.equal((await res.json()).userId,9);
});

test('client cannot nominate UID, email, roles, provider or create/link intent',async t=>{
  const x=fixture(t);
  for(const extra of [{uid:'7'},{email:'existing@example.com'},{admin:true},{provider:'google'},{link:true},{renew:false}])
    assert.equal((await x.run({body:{idToken:'fixture.payload.signature',...extra}})).status,400);
  assert.equal(x.lookups.length,0);assert.equal(x.created.length,0);
});

test('verification denial, upstream failure and expired credentials never issue application cookies',async t=>{
  const x=fixture(t);
  for(const [code,status] of [['login',401],['provider_not_enabled',409],['firebase_unavailable',502]]){
    x.dependencies.verifyToken=async()=>{throw new FirebaseAuthError(code);};
    const res=await x.run();assert.equal(res.status,status);assert.equal(res.headers.get('set-cookie'),null);
  }
  x.dependencies.verifyToken=async()=>({...x.identity,expiresAt:time()-1});
  assert.equal((await x.run()).status,401);assert.equal(x.completions.length,0);
});

test('older Firebase refresh cannot replace a newer login for the same D1 account',async t=>{
  const x=fixture(t),newer=await makeSession(x.env,7);
  const denied=await x.run({headers:{cookie:'m365s='+newer}});
  assert.equal(denied.status,409);assert.deepEqual(await denied.json(),{error:'fresh'});
  assert.equal(denied.headers.get('set-cookie'),null);assert.equal(x.completions.length,0);
  x.identity.authTime=time();
  const fresh=await x.run({headers:{cookie:'m365s='+newer}});assert.equal(fresh.status,200);assert.equal(x.completions.length,1);
});

test('automatic renewal requires the current same-account cookie and cannot create or switch an account',async t=>{
  const x=fixture(t),body={idToken:'fixture.payload.signature',renew:true};
  const current=await makeFirebaseSession(x.env,7,x.identity.authTime,time()+1800);
  const other=await makeFirebaseSession(x.env,8,x.identity.authTime,time()+1800);
  for(const cookie of ['', 'm365s='+other.value, 'm365s='+await makeSession(x.env,7)]){
    const res=await x.run({body,headers:{cookie}});assert.equal(res.status,409);assert.equal(res.headers.get('set-cookie'),null);
  }
  assert.equal((await x.run({body,headers:{cookie:'m365s='+current.value}})).status,200);
  x.env.FIREBASE_ALLOW_SIGNUP='1';x.identity.sub='new-google-sub';x.identity.authTime=time();
  const refused=await x.run({body,headers:{cookie:'m365s='+current.value}});
  assert.equal(refused.status,409);assert.equal(x.created.length,0);assert.equal(x.completions.length,1);
});

test('test mode permits only resolved allowed accounts for Google, GitHub and renewal',async t=>{
  const x=fixture(t);x.env.FIREBASE_AUTH_TEST_USER_IDS=' 7, 12 ';
  for(const [provider,sub] of [['google','google-sub'],['github','12345']]){
    Object.assign(x.identity,{provider,sub});
    const login=await x.run();assert.equal(login.status,200);assert.equal((await login.json()).userId,7);
    assert.deepEqual(x.lookupOptions.at(-1),{readOnly:true});
    const renewal=await x.run({body:{idToken:'fixture.payload.signature',renew:true},headers:{cookie:login.headers.get('set-cookie')}});
    assert.equal(renewal.status,200);assert.equal((await renewal.json()).userId,7);
  }
  assert.equal(x.created.length,0);
  assert.equal(x.raw.prepare('SELECT COUNT(*) n FROM users').get().n,2);
  assert.equal(x.raw.prepare('SELECT COUNT(*) n FROM user_identities').get().n,3);
});

test('test mode rejects another D1 account and removed access before cookies or completion',async t=>{
  const x=fixture(t);x.env.FIREBASE_AUTH_TEST_USER_IDS='7';x.identity.sub='other-sub';
  const foreign=await x.run();assert.equal(foreign.status,403);
  assert.deepEqual(await foreign.json(),{error:'firebase_test_not_allowed'});assert.equal(foreign.headers.get('set-cookie'),null);
  x.identity.sub='google-sub';const current=await makeFirebaseSession(x.env,7,x.identity.authTime,time()+1800);
  x.env.FIREBASE_AUTH_TEST_USER_IDS='8';
  const removed=await x.run({body:{idToken:'fixture.payload.signature',renew:true},headers:{cookie:'m365s='+current.value}});
  assert.equal(removed.status,403);assert.deepEqual(await removed.json(),{error:'firebase_test_not_allowed'});
  assert.equal(removed.headers.get('set-cookie'),null);assert.equal(x.completions.length,0);assert.equal(x.created.length,0);
});

test('test mode never registers an unknown identity even when signup is enabled',async t=>{
  const x=fixture(t);Object.assign(x.env,{FIREBASE_AUTH_TEST_USER_IDS:'7,9',FIREBASE_ALLOW_SIGNUP:'1'});
  Object.assign(x.identity,{sub:'unknown-google-sub',uid:'7',authTime:time()});
  const res=await x.run();assert.equal(res.status,403);assert.deepEqual(await res.json(),{error:'firebase_test_not_allowed'});
  assert.equal(res.headers.get('set-cookie'),null);assert.equal(x.created.length,0);assert.equal(x.completions.length,0);
  assert.deepEqual(x.lookupOptions,[{readOnly:true}]);
});

test('invalid configured test lists fail closed after token verification',async t=>{
  const x=fixture(t);let verified=0;x.dependencies.verifyToken=async()=>{verified++;return x.identity;};
  const invalid=[' ', '0', '-7', '07', '7.0', '7e0', '7,', ',7', '7,,8', '7;8', 'NaN', '9007199254740992',
    Array.from({length:101},(_,i)=>String(i+1)).join(','),'7'.repeat(2049),null,7,['7']];
  for(const value of invalid){
    x.env.FIREBASE_AUTH_TEST_USER_IDS=value;
    const res=await x.run();assert.equal(res.status,503);assert.deepEqual(await res.json(),{error:'firebase_test_not_configured'});
    assert.equal(res.headers.get('set-cookie'),null);
  }
  assert.equal(verified,invalid.length);assert.equal(x.lookups.length,0);assert.equal(x.created.length,0);assert.equal(x.completions.length,0);
});

test('absent or exactly empty test list preserves the ordinary signup and lookup behavior',async t=>{
  const x=fixture(t);x.env.FIREBASE_ALLOW_SIGNUP='1';Object.assign(x.identity,{sub:'new-google-sub',authTime:time()});
  for(const value of [undefined,'']){
    x.env.FIREBASE_AUTH_TEST_USER_IDS=value;const res=await x.run();assert.equal(res.status,200);
    assert.equal((await res.json()).userId,9);assert.equal(x.lookupOptions.at(-1),undefined);
  }
  assert.equal(x.created.length,2);
});

test('test permission does not override invalid provider proof or D1 bans',async t=>{
  const x=fixture(t);x.env.FIREBASE_AUTH_TEST_USER_IDS='7';
  x.dependencies.verifyToken=async()=>{throw new FirebaseAuthError('login');};
  const invalid=await x.run();assert.equal(invalid.status,401);assert.equal(x.lookups.length,0);
  x.dependencies.verifyToken=async()=>x.identity;x.raw.exec('UPDATE users SET banned=1 WHERE id=7');
  const banned=await x.run();assert.equal(banned.status,403);assert.deepEqual(await banned.json(),{error:'forbidden'});
  assert.equal(invalid.headers.get('set-cookie'),null);assert.equal(banned.headers.get('set-cookie'),null);assert.equal(x.completions.length,0);
});
