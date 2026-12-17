// WebViews can lag behind the system browser. Avoid mutating built-ins or
// requiring ES2022 features before the first sign-in screen can render.
export const hasKey=(value,key)=>Object.prototype.hasOwnProperty.call(value,key);
export const lastOf=list=>list[list.length-1];
export function requestTimeout(ms){
 if(typeof AbortSignal.timeout==='function')return AbortSignal.timeout(ms);
 const controller=new AbortController();
 setTimeout(()=>controller.abort(new DOMException('Timeout','TimeoutError')),ms);
 return controller.signal;
}

// Older iOS browsers render <dialog> as an ordinary element. Keep the
// fallback local to these two dialogs and leave native implementations alone.
export function prepareDialog(node){
 if(typeof node.showModal==='function')return node;
 const root=node.ownerDocument;
 node.classList.add('dialog-fallback');
 node.setAttribute('role','dialog');
 node.setAttribute('aria-modal','true');
 node.tabIndex=-1;
 let previous;
 const focusable=()=>[...node.querySelectorAll('button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]')].filter(el=>el.getClientRects().length);
 const trap=e=>{
   const open=root.querySelectorAll('.dialog-fallback[open]');
   if(lastOf(open)!==node)return;
   if(e.key==='Escape'){
     e.preventDefault();
     if(node.dispatchEvent(new Event('cancel',{cancelable:true})))node.close();
   }else if(e.key==='Tab'){
     const list=focusable();
     if(!list.length){e.preventDefault();node.focus();return;}
     const index=list.indexOf(root.activeElement);
     if(index<0||index===(e.shiftKey?0:list.length-1)){
       e.preventDefault();(e.shiftKey?lastOf(list):list[0]).focus();
     }
   }
 };
 node.showModal=()=>{
   if(node.open)return;
   previous=root.activeElement;
   node.setAttribute('open','');
   node.open=true;
   root.addEventListener('keydown',trap);
   (focusable()[0]||node).focus();
 };
 node.close=()=>{
   if(!node.open)return;
   node.open=false;node.removeAttribute('open');
   root.removeEventListener('keydown',trap);
   previous?.focus();
   node.dispatchEvent(new Event('close'));
 };
 return node;
}
