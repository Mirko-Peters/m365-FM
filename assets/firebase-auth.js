// Official modular SDK; fetched only for a configured sign-in or an existing tab session.
export const SDK_VERSION = '13.5.1';
const PROVIDERS = {google:'google.com', github:'github.com', microsoft:'microsoft.com'};
const MARKER = 'm365.firebase.session.v1';
export async function loadFirebaseSdk() {
  const [app,auth] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
  ]);
  return {...app,...auth};
}
export function createFirebaseClient(settings, options={}) {
  const send=options.send||fetch, loadSdk=options.loadSdk||loadFirebaseSdk;
  const clock=options.clock||(()=>Date.now()), later=options.later||setTimeout, cancel=options.cancel||clearTimeout;
  let storage;try{storage=options.storage||globalThis.sessionStorage;}catch{storage=null;}
  const api=options.api,lang=options.lang||'en';
  let loaded=null,timer=null,generation=0,pending=null,popupBusy=false;
  const enabled=provider=>settings?.providers?.[provider]===true&&Object.hasOwn(PROVIDERS,provider);
  function read(){try{const m=JSON.parse(storage.getItem(MARKER));return m&&enabled(m.provider)&&typeof m.uid==='string'&&m.uid.length>0&&m.uid.length<=128&&Number.isSafeInteger(m.userId)&&m.userId>0&&Number.isSafeInteger(m.authTime)&&m.authTime>0&&Number.isSafeInteger(m.expiresAt)&&m.expiresAt>m.authTime?m:null;}catch{return null;}}
  function write(m){try{if(m)storage.setItem(MARKER,JSON.stringify(m));else storage.removeItem(MARKER);}catch{}}
  function stop(){generation++;if(timer!==null)cancel(timer);timer=null;write(null);}
  function fail(code){throw Object.assign(new Error(code),{code});}
  async function request(path,body) {
    const r=await send(api+path,{method:body===undefined?'GET':'POST',credentials:'include',cache:'no-store',signal:AbortSignal.timeout(15000),
      ...(body===undefined?{}:{headers:{'content-type':'application/json','x-requested-with':'m365'},body:JSON.stringify(body)})});
    const j=await r.json();return {status:r.status,...j};
  }
  function prepare(){
    if(!loaded)loaded=loadSdk().then(async sdk=>{
      const app=sdk.getApps().find(x=>x.name==='m365-web-auth')||sdk.initializeApp(settings.config,'m365-web-auth');
      const auth=sdk.getAuth(app);auth.languageCode=lang;
      try{await sdk.setPersistence(auth,sdk.browserSessionPersistence);}
      catch{await sdk.setPersistence(auth,sdk.inMemoryPersistence);}
      await auth.authStateReady();
      if(!read()&&auth.currentUser)await sdk.signOut(auth);
      return {sdk,auth};
    }).catch(error=>{loaded=null;throw error;});
    return loaded;
  }
  function provider(sdk,name){
    if(!enabled(name))fail('provider_not_enabled');
    const p=name==='google'?new sdk.GoogleAuthProvider():name==='github'?new sdk.GithubAuthProvider():new sdk.OAuthProvider('microsoft.com');
    if(name!=='github')p.setCustomParameters({prompt:'select_account'});
    return p;
  }
  async function detach(){
    const had=!!read()||!!loaded;stop();
    if(pending)await pending.catch(()=>{}); // A later logout clears the cookie after the last exchange response.
    if(had){const {sdk,auth}=await prepare();await sdk.signOut(auth);}
  }
  async function pause(){
    const epoch=++generation;if(timer!==null)cancel(timer);timer=null;
    if(pending)await pending.catch(()=>{});
    return epoch;
  }
  async function resume(epoch){
    if(epoch===generation&&read())await restore();
  }
  async function logout(){
    try{await detach();}catch{} // Marker/timer are already cleared; cookie logout must still complete.
    const result=await request('/api/logout',{});
    if(result.status!==200)fail(result.error||'logout_failed');
  }
  function schedule(marker){
    if(timer!==null)cancel(timer);
    const delay=Math.max(1000,Math.min(marker.expiresAt*1000-clock()-60000,50*60*1000));
    timer=later(()=>{timer=null;renew().catch(()=>{stop();});},delay);
  }
  async function exchange(user,name,epoch,expectedUserId,renewal=false) {
    const {sdk}=await prepare(),result=await sdk.getIdTokenResult(user,true);
    if(epoch!==generation)fail('cancelled');
    if(result.claims.firebase?.sign_in_provider!==PROVIDERS[name])fail('provider_mismatch');
    const response=await request('/api/auth/firebase/session',{idToken:result.token,...(renewal?{renew:true}:{})});
    if(response.status!==200)fail(response.error||'login_failed');
    if(epoch!==generation)fail('cancelled');
    if(expectedUserId!==undefined&&response.userId!==expectedUserId){await request('/api/logout',{});fail('account_changed');}
    const marker={uid:user.uid,userId:response.userId,provider:name,authTime:result.claims.auth_time,expiresAt:result.claims.exp};
    write(marker);schedule(marker);return response;
  }
  function runExchange(user,name,epoch,expectedUserId,renewal=false){
    if(pending)return pending;
    pending=exchange(user,name,epoch,expectedUserId,renewal).finally(()=>{pending=null;});return pending;
  }
  async function signIn(name){
    if(!enabled(name))fail('provider_not_enabled');
    const epoch=++generation;if(timer!==null)cancel(timer);timer=null;
    if(pending)await pending.catch(()=>{});
    const {sdk,auth}=await prepare();
    try{
      const result=await sdk.signInWithPopup(auth,provider(sdk,name));
      if(epoch!==generation){await sdk.signOut(auth);fail('cancelled');}
      return await runExchange(result.user,name,epoch);
    }catch(error){if(epoch===generation){stop();await sdk.signOut(auth).catch(()=>{});}throw error;}
  }
  async function reauthenticate(name){
    const marker=read();if(!marker||marker.provider!==name)return false;
    const current=await request('/api/me');if(current.status!==200||current.user?.id!==marker.userId)return false;
    const {sdk,auth}=await prepare();if(auth.currentUser?.uid!==marker.uid)return false;
    const epoch=++generation;if(timer!==null)cancel(timer);timer=null;
    if(pending)await pending.catch(()=>{});
    try{
      const result=await sdk.reauthenticateWithPopup(auth.currentUser,provider(sdk,name));
      if(epoch!==generation)fail('cancelled');
      await runExchange(result.user,name,epoch,marker.userId);return true;
    }catch(error){await resume(epoch).catch(()=>{});throw error;}
  }
  async function renew(){
    const marker=read();if(!marker)return false;
    const epoch=generation,current=await request('/api/me');
    // Missing/changed M365 session is never silently recreated from Firebase.
    if(current.status!==200||current.user?.id!==marker.userId){await detach();return false;}
    const {sdk,auth}=await prepare();if(auth.currentUser?.uid!==marker.uid){await detach();return false;}
    const token=await sdk.getIdTokenResult(auth.currentUser,false);
    if(token.claims.auth_time!==marker.authTime||token.claims.firebase?.sign_in_provider!==PROVIDERS[marker.provider]){await detach();return false;}
    if(epoch!==generation)return false;
    await runExchange(auth.currentUser,marker.provider,epoch,marker.userId,true);return true;
  }
  async function restore(){
    const marker=read(),epoch=generation;if(!marker)return;
    const current=await request('/api/me');
    if(epoch!==generation)return;
    if(current.status!==200||current.user?.id!==marker.userId){await detach();return;}
    const {auth}=await prepare();if(auth.currentUser?.uid!==marker.uid){await detach();return;}
    if(epoch!==generation)return;
    schedule(marker);
  }
  async function popup(action){
    if(popupBusy)fail('auth/popup-request-in-progress');popupBusy=true;
    try{return await action();}finally{popupBusy=false;}
  }
  return {enabled,prepare,signIn:name=>popup(()=>signIn(name)),reauthenticate:name=>popup(()=>reauthenticate(name)),pause,resume,detach,logout,restore,renew};
}
