// No offline copies of profiles, invitations, signed API responses or proofs.
// Installation never requests permission to send a notification.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
const playPath=s=>typeof s==='string'&&/^\/(?:[a-z]{2}\/)?play\/$/.test(s)?s:'/play/';
self.addEventListener('push',event=>{
 let item={};
 try{item=event.data?.json()||{};}catch{}
 const path=playPath(item.path),tag=item.tag==='rush-daily'?'rush-daily':'rush-duel';
 event.waitUntil(self.registration.showNotification('MVP Rush!',{
  body:String(item.body||'MVP Rush!').slice(0,160),tag,lang:/^[a-z]{2}$/.test(item.lang)?item.lang:'en',
  icon:'/art/icon-192.png',badge:'/art/icon-96.png',data:{path}
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const path=playPath(event.notification.data?.path);
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const win of windows){
   const u=new URL(win.url);
   if(u.origin===self.location.origin&&playPath(u.pathname)===u.pathname){
    await win.focus();win.postMessage({type:'refresh-duel'});return;
   }
  }
  await self.clients.openWindow(new URL(path,self.location.origin).href);
 })());
});
