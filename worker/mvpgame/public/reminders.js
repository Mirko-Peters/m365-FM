import {lang} from './lang.js';
import {icon as I} from './icons.js';
import {btn} from './view.js';

const ready=()=>typeof Notification!=='undefined'&&'serviceWorker' in navigator&&'PushManager' in window&&isSecureContext;
const full=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const apple=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const status=()=>({turns:false,daily:false});
let registration,sub,key,pc;
let appAlerts=false;
// A first visit does not need a service worker. Wait for the player to
// request reminders. Existing subscriptions can resume without a prompt.
function register(){
 return registration??=navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'})
   .then(()=>navigator.serviceWorker.ready).catch(()=>{registration=null;return null;});
}
export function startReminders(state,request,refresh,wake){
 appAlerts=!!state.nativeAlerts&&/\bMvpRushNative\/\d+/i.test(navigator.userAgent)&&/\bMvpRushFCM\/1\b/i.test(navigator.userAgent);
 if(!('serviceWorker' in navigator))return;
 if(/MvpRushNative\//i.test(navigator.userAgent))return;
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.type==='refresh-duel')wake();});
 key=state.pushKey;
 if(!key||!ready())return;
 pc=status();
 if(Notification.permission!=='granted')return;
 pc.loading=true;
 navigator.serviceWorker.getRegistration('/').then(async reg=>{
   if(!reg?.active){pc=status();return;}
   registration=Promise.resolve(reg);
   sub=await reg.pushManager.getSubscription();
   if(sub){
    const result=await request({type:'pushStatus',subscription:sub.toJSON()});
    pc=result.notifications;
    if(!pc.turns&&!pc.daily)await forget();
   }else pc=status();
 }).catch(()=>{pc=status();}).finally(refresh);
}
export const pushEndpoint=()=>sub?.endpoint;
export const advertisePresence=()=>appAlerts||!!pc?.turns;
export async function forget(){
 const old=sub;
 sub=null;pc=status();
 try{if(old)await old.unsubscribe();}catch{}
}
export async function toggleReminder(what,request,refresh,fail){
 if(!pc||pc.loading||!['daily','turns'].includes(what))return;
 const next={daily:pc.daily,turns:pc.turns,[what]:!pc[what]};
 pc.loading=true;
 refresh();
 let created=false;
 try{
   if(next.daily||next.turns){
     // The permission prompt must be inside this button's user activation.
     if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')throw Error('Benachrichtigungen sind im Browser gesperrt.');
     const reg=await register();
     if(!reg)throw Error('Push ist gerade nicht verfügbar.');
     if(!sub){
       const raw=atob(key.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(key.length/4)*4,'='));
       sub=await reg.pushManager.subscribe({applicationServerKey:Uint8Array.from(raw,c=>c.charCodeAt(0)),userVisibleOnly:true});
       created=true;
     }
   }
   const result=await request({type:'pushSave',subscription:sub.toJSON(),...next,lang});
   pc=result.notifications;
   if(!pc.daily&&!pc.turns)await forget();
 }catch(e){
   if(created)await forget();
   pc.loading=false;refresh();
   fail(e.message==='Benachrichtigungen sind im Browser gesperrt.'?e:new Error('Push ist gerade nicht verfügbar.'));
   return;
 }
 refresh();
}
export function reminders(){
 if(appAlerts)return `<div class="reminders"><h3>Benachrichtigungen</h3>
   <a class="switch-alert" href="fm.m365.mvprush://push/manage">${I('Settings',20)}<span>Push in der App verwalten</span></a>
   <p class="fine">Mit deiner Zustimmung sendet Firebase Cloud Messaging die gewählten Hinweise. Wir speichern die Installations-ID verschlüsselt, bis du Push abschaltest, dich abmeldest oder die App-Sitzung endet.</p></div>`;
 const install=apple()&&!full();
 const native=/MvpRushNative\//i.test(navigator.userAgent);
 const hint=native||install?'Für Push öffne MVP Rush im Browser. Auf iPhone und iPad füge das Spiel zuerst zum Home-Bildschirm hinzu.':
   !ready()||!key||!pc?'Push ist gerade nicht verfügbar.':Notification.permission==='denied'?'Benachrichtigungen sind im Browser gesperrt.':'';
 const button=(name,icon,label)=>btn('remind',I(icon,20)+'<span>'+label+'</span><i></i>','switch-alert',name,
   'role="switch" aria-checked="'+pc[name]+'" '+(pc.loading?'disabled':''));
 return `<div class="reminders"><h3>Benachrichtigungen</h3>${hint?'<p class="fine">'+hint+'</p>':
   button('turns','Swords','Duellzüge und Ergebnisse')+button('daily','CalendarClock','Tagesbonus')+
   '<p class="fine">Nur für dieses Gerät. Jeder Schalter lässt sich einzeln wieder ausschalten.</p>'}</div>`;
}
