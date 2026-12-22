// The web game and the installed clients share one UI. A user-agent marker
// only changes presentation. It never authorizes any action on the server.
export const installed=()=>typeof navigator!=='undefined'&&/\bMvpRushNative\/\d+/i.test(navigator.userAgent);
export function feedback(kind,quiet){
 if(quiet||!installed()||!['strike','up','rare','win'].includes(kind))return;
 try{
  if(window.webkit?.messageHandlers?.rushFeedback)window.webkit.messageHandlers.rushFeedback.postMessage(kind);
  else if(navigator.vibrate)navigator.vibrate(kind==='win'||kind==='rare'?[24,50,32]:18);
 }catch{}
}
export function nativeNavigation(back){
 if(!installed())return;
 document.documentElement.classList.add('native');
 Object.defineProperty(window,'rushBack',{value:back});
}
