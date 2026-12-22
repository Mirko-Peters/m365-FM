import {requestTimeout} from './browser.js';
// Web browsers exchange an opaque one-use receipt with the game origin.
// Existing community sessions and native apps keep the API on api-dub.
import {installed} from './native.js';
import {game,lang} from './lang.js';

const site='https://mvprush.m365.fm',community='https://api-dub.m365.fm';
const live=()=>location.origin===site;
const browser=()=>live()&&!installed();
const local='/play-data';
const regular=()=>(live()?community:'')+'/api/mvpgame';
export function loginLink(provider){
 return browser()?'/signin/'+provider+'?lang='+lang:
   community+'/auth/login/'+provider+'?return='+encodeURIComponent(site+game(lang));
}
export function signoutLink(proof){
 if(!browser()||proof?.lang!==lang||!/^\d{10}$/.test(proof.until)||!/^[\w-]{43}$/.test(proof.proof))return game(lang);
 return community+'/auth/mvprush/logout?'+new URLSearchParams({lang,until:proof.until,proof:proof.proof});
}

export function endpointOptions(endpoint){
 return endpoint===local?{headers:{'x-requested-with':'m365'},referrerPolicy:'same-origin',redirect:'error'}:{};
}
function receipt(){
 const hash=location.hash;
 if(!hash.startsWith('#rush-login='))return null;
 history.replaceState(null,'',location.pathname+location.search);
 const match=/^#rush-login=(linkedin|github|google)\.([\w-]{43})$/.exec(hash);
 return match?{type:'webLogin',provider:match[1],code:match[2],lang}:false;
}
export function recentLogin(){
 try{
   const at=JSON.parse(sessionStorage.getItem('rush-return'))?.time;
   return Number.isFinite(at)&&Date.now()>=at&&Date.now()-at<=600000;
 }catch{return false;}
}
async function redeem(grant){
 const response=await fetch(local,{...endpointOptions(local),method:'POST',credentials:'same-origin',cache:'no-store',
  headers:{'content-type':'application/json','x-requested-with':'m365'},signal:requestTimeout(15000),body:JSON.stringify(grant)});
 return response.ok&&(await response.json()).ok;
}

// A signal from another tab never carries credentials and never establishes
// identity. Each tab still has to read its own session from the server.
const channelName='mvprush:session';
export function announceSignIn(){
 if(!browser())return;
 try{
   const ch=new BroadcastChannel(channelName);
   ch.postMessage('ready');
   ch.close();
 }catch{} // Focus and visibility events also work in older WebViews.
}
export function listenForSignIn(check){
 if(!browser())return;
 try{
   const ch=new BroadcastChannel(channelName);
   ch.onmessage=e=>{if(e.data==='ready')check(true);};
   return ()=>ch.close();
 }catch{}
}

// A regular SSO read is optional after the game returned its own login
// choices. A blocked cross-origin fetch must not disable those choices.
async function communityAccount(read,timeout){
 try{
   const next=await read(regular(),timeout);
   if(next?.member&&next.state)return {endpoint:regular(),next};
 }catch(error){
   if(error.initializing)throw error;
 }
 return null;
}

// Retry only a read, never the one-time exchange or a game action. Some
// embedded browsers expose cookies to fetch later than to navigation.
export async function connect(read,{notified=false}={}){
 const grant=receipt();
 if(!browser())return {endpoint:regular(),next:await read(regular())};
 const returning=grant!==null||recentLogin()||notified;
 if(grant)await redeem(grant).catch(()=>false);
 const here=await read(local);
 if(!here.loginRequired)return {endpoint:local,next:here};
 const communitySession=await communityAccount(read,returning?2500:5000);
 if(communitySession)return communitySession;
 if(returning){
   for(const ms of [220,650,1350]){
     await new Promise(resolve=>setTimeout(resolve,ms));
     const again=await read(local,4500);
     if(!again.loginRequired)return {endpoint:local,next:again};
   }
   const last=await communityAccount(read,2500);
   if(last)return last;
 }
 return {endpoint:local,next:{...here,loginProblem:returning}};
}
