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

// Try the new session on its own host first, without creating an anonymous
// save. A regular SSO read is a fallback only, never a retry of a game move.
export async function connect(read){
 const grant=receipt();
 if(!browser())return {endpoint:regular(),next:await read(regular())};
 const returning=grant!==null||recentLogin();
 if(grant)await redeem(grant).catch(()=>false);
 const here=await read(local);
 if(!here.loginRequired)return {endpoint:local,next:here};
 try{
   const next=await read(regular(),6000);
   if(!next.loginRequired)return {endpoint:regular(),next};
 }catch(error){
   if(!(error instanceof TypeError)&&error.name!=='TimeoutError')throw error;
 }
 // Some embedded browsers commit the callback cookies after first paint.
 if(returning){
   await new Promise(resolve=>setTimeout(resolve,300));
   const again=await read(local);
   if(!again.loginRequired)return {endpoint:local,next:again};
   if(!grant){
     const next=await read(regular(),4000).catch(()=>null);
     if(next?.member)return {endpoint:regular(),next};
   }
 }
 return {endpoint:local,next:{...here,loginProblem:returning}};
}
