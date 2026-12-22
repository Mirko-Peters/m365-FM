// A still card print, built once in the browser. The player list can use an
// ordinary thumbnail without paying the cost of rendering a full card.
let artist,next=0;
const pending=new Map(), ready=new Map();
function brush(){
 if(artist)return artist;
 artist=new Worker('/artist.js',{type:'module',name:'MVP Rush · Ink'});
 artist.onmessage=e=>{
   const job=pending.get(e.data.key);
   if(e.data.bitmap)job?.resolve(e.data);
   else job?.reject(new Error('Card render'));
 };
 artist.onerror=()=>{
   for(const job of pending.values())job.reject(new Error('Renderer'));
   artist.terminate();artist=null;
 };
 return artist;
}
function paint(img,path){
 if(pending.has(path))return pending.get(path).promise;
 const promise=new Promise((resolve,reject)=>{
  const task={resolve,reject,n:++next};
  pending.set(path,task);
  img.decode().then(()=>createImageBitmap(img)).then(bitmap=>{
    brush().postMessage({bitmap,key:path},[bitmap]);
  }).catch(reject);
 }).then(result=>{
  ready.set(path,result);
  while(ready.size>24){const k=ready.keys().next().value;ready.get(k).bitmap.close();ready.delete(k);}
  return result;
 }).finally(()=>pending.delete(path));
 pending.get(path).promise=promise;
 return promise;
}
export function ink(root){
 for(const img of root.querySelectorAll('.card-art .mvp-photo img')){
   const p=img.parentElement;
   if(p.dataset.ink)continue;
   p.dataset.ink='1';
   const put=({bitmap,tight})=>{
     if(!p.isConnected)return;
     const canvas=document.createElement('canvas');
     canvas.width=bitmap.width;canvas.height=bitmap.height;
     if(tight>0)canvas.style.top=(-2.6-16*tight)+'%';
     canvas.setAttribute('role','img');canvas.setAttribute('aria-label',img.alt);
     canvas.getContext('2d').drawImage(bitmap,0,0);
     p.replaceChildren(canvas);p.classList.add('printed');
   };
   if(ready.has(img.src)){put(ready.get(img.src));continue;}
   if(!globalThis.createImageBitmap||!globalThis.OffscreenCanvas||!globalThis.Worker){p.classList.add('no-print');continue;}
   paint(img,img.src).then(put).catch(()=>p.classList.add('no-print'));
 }
}
