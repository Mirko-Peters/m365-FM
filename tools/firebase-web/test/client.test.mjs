import test from 'node:test';
import assert from 'node:assert/strict';
import {createFirebaseClient,SDK_VERSION} from '../../../assets/firebase-auth.js';

const now=1800000000000,markerKey='m365.firebase.session.v1';
function fixture(){
  const saved=new Map(),storage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
  const calls=[],timers=new Map(),user={uid:'firebase-random'},auth={currentUser:null,authStateReady:async()=>{}};
  let tokenProvider='google.com',authTime=now/1000-1200,serverUser=7,loads=0,resolveExchange=null;
  const sdk={getApps:()=>[],initializeApp:()=>({}),getAuth:()=>auth,browserSessionPersistence:'session',inMemoryPersistence:'memory',
    setPersistence:async(a,p)=>{calls.push(['persistence',p]);},
    GoogleAuthProvider:class{setCustomParameters(p){calls.push(['params',p]);}},GithubAuthProvider:class{},OAuthProvider:class{setCustomParameters(){}},
    signInWithPopup:async()=>{calls.push(['signin']);auth.currentUser=user;return {user};},
    reauthenticateWithPopup:async()=>{calls.push(['reauth']);authTime=now/1000;return {user};},
    signOut:async()=>{calls.push(['signout']);auth.currentUser=null;},
    getIdTokenResult:async(u,force)=>{calls.push(['token',force]);return {token:'private.fixture.token',claims:{auth_time:authTime,exp:now/1000+3600,firebase:{sign_in_provider:tokenProvider}}};}
  };
  const options={api:'https://api-dub.m365.fm',lang:'de',storage,clock:()=>now,
    loadSdk:async()=>{loads++;return sdk;},later:(fn,delay)=>{const id=timers.size+1;timers.set(id,{fn,delay});return id;},cancel:id=>timers.delete(id),
    send:async(url,init)=>{
      calls.push(['fetch',url,init]);
      if(url.endsWith('/api/me'))return Response.json({user:serverUser?{id:serverUser}:null});
      if(url.endsWith('/api/logout')){serverUser=null;return Response.json({ok:true});}
      if(url.endsWith('/api/auth/firebase/session')){
        if(resolveExchange)await new Promise(r=>{resolveExchange.release=r;});
        return Response.json({ok:true,userId:7});
      }
      throw Error('unexpected URL');
    }
  };
  const client=createFirebaseClient({config:{projectId:'m365-fm'},providers:{google:true,github:false,microsoft:false}},options);
  const marker=()=>JSON.parse(saved.get(markerKey)||'null');
  const seed=()=>{auth.currentUser=user;storage.setItem(markerKey,JSON.stringify({uid:user.uid,userId:7,provider:'google',authTime,expiresAt:now/1000+3600}));};
  return {client,calls,saved,storage,timers,auth,sdk,marker,seed,loads:()=>loads,setServerUser:v=>{serverUser=v;},
    setProvider:v=>{tokenProvider=v;},hold:()=>{resolveExchange={};return resolveExchange;}};
}
const exchangeCalls=x=>x.calls.filter(c=>c[0]==='fetch'&&c[1].endsWith('/api/auth/firebase/session'));

test('pinned real SDK adapter stays lazy; disabled providers cannot initiate sign-in',async()=>{
  const x=fixture();assert.equal(SDK_VERSION,'13.5.1');await x.client.restore();assert.equal(x.loads(),0);
  await assert.rejects(x.client.signIn('github'),{code:'provider_not_enabled'});
  assert.equal(x.loads(),0);assert.equal(x.calls.length,0);
});
test('explicit Google login exchanges only ID token with CSRF and stores no credential',async()=>{
  const x=fixture(),result=await x.client.signIn('google');assert.equal(result.userId,7);
  assert.equal(x.loads(),1);assert.equal(x.calls.filter(c=>c[0]==='signin').length,1);
  const call=exchangeCalls(x)[0];assert.equal(call[2].credentials,'include');assert.equal(call[2].headers['x-requested-with'],'m365');
  assert.deepEqual(JSON.parse(call[2].body),{idToken:'private.fixture.token'});
  assert.equal(x.marker().uid,'firebase-random');assert.equal(x.marker().userId,7);
  assert.equal([...x.saved.values()].join('').includes('private.fixture.token'),false);assert.equal(x.timers.size,1);
});
test('same account refresh preserves original auth time and uses no popup',async()=>{
  const x=fixture();x.seed();await x.client.restore();assert.equal(x.timers.size,1);
  const old=x.marker().authTime;assert.equal(await x.client.renew(),true);
  assert.equal(x.marker().authTime,old);assert.equal(x.calls.some(c=>c[0]==='signin'||c[0]==='reauth'),false);
  assert.equal(exchangeCalls(x).length,1);
  assert.deepEqual(JSON.parse(exchangeCalls(x)[0][2].body),{idToken:'private.fixture.token',renew:true});
});
test('missing or changed backend session is never silently recreated',async()=>{
  for(const id of [null,8]){
    const x=fixture();x.seed();x.setServerUser(id);await x.client.restore();
    assert.equal(exchangeCalls(x).length,0);assert.equal(x.marker(),null);assert.equal(x.auth.currentUser,null);
  }
});
test('reauth uses Firebase reauthentication only for the existing verified session',async()=>{
  const x=fixture();x.seed();assert.equal(await x.client.reauthenticate('google'),true);
  assert.equal(x.calls.filter(c=>c[0]==='reauth').length,1);assert.equal(x.calls.some(c=>c[0]==='signin'),false);
  assert.equal(x.marker().authTime,now/1000);
  assert.equal(await x.client.reauthenticate('github'),false);
});
test('pause preserves reauth state while detach before legacy/link operations preserves D1 cookie',async()=>{
  const x=fixture();x.seed();await x.client.restore();await x.client.pause();
  assert.equal(x.timers.size,0);assert.ok(x.marker());assert.equal(x.auth.currentUser.uid,'firebase-random');
  await x.client.detach();assert.equal(x.marker(),null);assert.equal(x.auth.currentUser,null);
  assert.equal(x.calls.some(c=>c[0]==='fetch'&&c[1].endsWith('/api/logout')),false);
});
test('logout waits for in-flight exchange, clears Firebase, then clears server cookie last',async()=>{
  const x=fixture();x.seed();const held=x.hold();
  const renewal=x.client.renew().catch(e=>e);
  while(!held.release)await new Promise(r=>setImmediate(r));
  const ending=x.client.logout();assert.equal(x.timers.size,0);
  held.release();await renewal;await ending;
  const urls=x.calls.filter(c=>c[0]==='fetch').map(c=>c[1]);assert.ok(urls.at(-1).endsWith('/api/logout'));
  assert.equal(x.marker(),null);assert.equal(x.auth.currentUser,null);assert.equal(x.timers.size,0);
});
test('provider change in persisted Firebase state cannot reuse a former D1 session',async()=>{
  const x=fixture();x.seed();x.setProvider('github.com');assert.equal(await x.client.renew(),false);
  assert.equal(exchangeCalls(x).length,0);assert.equal(x.marker(),null);
});
test('cancelled reauthentication restores refresh only for the unchanged session',async()=>{
  const x=fixture();x.seed();await x.client.restore();
  x.sdk.reauthenticateWithPopup=async()=>{throw Object.assign(Error('cancelled'),{code:'auth/popup-closed-by-user'});};
  await assert.rejects(x.client.reauthenticate('google'),{code:'auth/popup-closed-by-user'});
  assert.equal(x.timers.size,1);assert.equal(x.marker().userId,7);assert.equal(exchangeCalls(x).length,0);
});
test('failed account operation can resume; a stale resume cannot undo detach/logout',async()=>{
  const x=fixture();x.seed();await x.client.restore();
  const epoch=await x.client.pause();assert.equal(x.timers.size,0);
  await x.client.resume(epoch);assert.equal(x.timers.size,1);
  const old=await x.client.pause();await x.client.detach();await x.client.resume(old);
  assert.equal(x.timers.size,0);assert.equal(x.marker(),null);
});
test('SDK sign-out failure does not block server logout or restore a marker',async()=>{
  const x=fixture();x.seed();await x.client.restore();x.sdk.signOut=async()=>{throw Error('storage unavailable');};
  await x.client.logout();assert.equal(x.marker(),null);assert.equal(x.timers.size,0);
  assert.ok(x.calls.filter(c=>c[0]==='fetch').at(-1)[1].endsWith('/api/logout'));
});
test('parallel account pauses keep distinct leases while awaiting one pending refresh',async()=>{
  const x=fixture();x.seed();await x.client.restore();const held=x.hold();
  const renewal=x.client.renew().catch(e=>e);
  while(!held.release)await new Promise(r=>setImmediate(r));
  const first=x.client.pause(),second=x.client.pause();assert.equal(x.timers.size,0);
  held.release();await renewal;const [firstEpoch,secondEpoch]=await Promise.all([first,second]);
  assert.notEqual(firstEpoch,secondEpoch);
  await x.client.resume(firstEpoch);assert.equal(x.timers.size,0);
  await x.client.resume(secondEpoch);assert.equal(x.timers.size,1);
});
test('concurrent provider clicks cannot run two popups that sign each other out',async()=>{
  const x=fixture();let release;
  x.sdk.signInWithPopup=()=>new Promise(r=>{release=r;});
  const first=x.client.signIn('google');while(!release)await new Promise(r=>setImmediate(r));
  await assert.rejects(x.client.signIn('google'),{code:'auth/popup-request-in-progress'});
  x.auth.currentUser={uid:'firebase-random'};release({user:x.auth.currentUser});await first;
  assert.equal(exchangeCalls(x).length,1);assert.equal(x.marker().userId,7);
});
