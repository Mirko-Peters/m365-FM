import {prepareDialog} from './browser.js';
import {tr,lang,home,localize} from './lang.js';
import {esc} from './view.js';
import {icon as I} from './icons.js';
import {installed} from './native.js';
import {linkedin} from './share.js';
const site='https://mvprush.m365.fm';
const button=(key,label,icon,cls='small-link')=>`<button type="button" class="${cls}" data-post="${key}">${I(icon,17)}<span>${label}</span></button>`;
let current;
export function closePost(){
 if(!current?.open)return false;
 current.close();return true;
}
export function printClicks(){
 document.addEventListener('click',e=>{
  const src=e.target.closest('[data-print]')?.dataset.print;
  if(src)imagePost(src);
 });
}
export function awardPost(token,revoke){
 if(!/^[\w-]{32}$/.test(token))return;
 return imagePost(site+home(lang)+'win/'+token+'/image.png',revoke);
}
// Legacy LinkedIn share URLs only accept links. Image shares intentionally
// hand off one PNG, with no accompanying text, URL or automatic posting.
export async function imagePost(src,revoke){
 const url=new URL(src);
 if(url.origin!==site||!/^\/(?:[a-z]{2}\/)?(?:image\/[a-z0-9-]{2,58}|win\/[\w-]{32}\/image)\.png$/.test(url.pathname))return;
 const award=url.pathname.includes('/win/');
 const path=url.pathname,asset=path+(award?'':'?v=5');
 const link=site+(award?path.replace(/image\.png$/,''):path.replace('/image/','/card/').replace(/\.png$/,'/'));
 const filename='MVP-Rush-'+(award?'Award':path.split('/').pop().slice(0,-4))+'.png';
 closePost();
 const dialog=prepareDialog(document.createElement('dialog'));
 const native=installed();
 current=dialog;
 dialog.className='image-post';
 dialog.setAttribute('aria-labelledby','print-heading');
 dialog.innerHTML=`<div class="post-board">
 <div class="post-heading"><h2 id="print-heading"><span class="in-logo">in</span><span>${award?'Erfolg teilen':'Bild für LinkedIn'}</span></h2>
   <button type="button" class="round-mini" data-post="dismiss" aria-label="Schließen">${I('X',21)}</button></div>
 <div class="photo-stage"><div class="print-spinner"></div><img hidden width="1080" height="1350" alt="${esc(tr(award?'Erfolge':'Karten'))}"></div>
 <div class="post-buttons" hidden>
   ${native?`<a class="btn primary" href="fm.m365.mvprush://image${esc(path)}">${I('Share2',19)}<span>Bild teilen</span></a>`:
    button('share','Bild teilen','Share2','btn primary')+button('copy','Bild kopieren','Copy','btn')}
   ${native?'':`<a download="${esc(filename)}" class="btn save-png">${I('ArrowDownToLine',17)}<span>PNG speichern</span></a>`}
 </div>
 <div class="post-info" role="status">1080 × 1350 · PNG</div>
 <div class="post-links">
   <a class="share-post" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer"><span class="in-logo">in</span><span>LinkedIn öffnen</span> ${I('ExternalLink',15)}</a>
   <a class="small-link post-link" href="${esc(linkedin(link+'?art=4'))}" target="_blank" rel="noopener noreferrer"><span>Als Link teilen</span> ${I('ExternalLink',15)}</a>
 </div>
 ${revoke?`<div class="post-manage"><span>Freigabelink ohne Namen oder Kontodaten.</span><div>${button('link','Link kopieren','Copy')}${button('remove','Link deaktivieren','Trash2','small-link red')}</div></div>`:''}
 </div>`;
 localize(dialog);
 document.body.append(dialog);
 dialog.showModal();
 const img=dialog.querySelector('img'),actions=dialog.querySelector('.post-buttons');
 const notice=dialog.querySelector('.post-info'),spinner=dialog.querySelector('.print-spinner');
 const signal=new AbortController();
 let objectURL,file;
 dialog.addEventListener('close',()=>{
  signal.abort();
  if(objectURL)URL.revokeObjectURL(objectURL);
  if(current===dialog)current=null;
  dialog.remove();
 },{once:true});
 dialog.addEventListener('click',async e=>{
  if(e.target===dialog){dialog.close();return;}
  const target=e.target.closest('[data-post]');
  if(!target)return;
  const key=target.dataset.post;
  try{
    if(key==='dismiss')dialog.close();
    if(key==='share'&&file)await navigator.share({files:[file]});
    if(key==='copy'&&file){
      await navigator.clipboard.write([new ClipboardItem({'image/png':file})]);
      notice.textContent=tr('Bild kopiert. Füge es jetzt in deinen LinkedIn-Beitrag ein.');
    }
    if(key==='link'){
      await navigator.clipboard.writeText(link);
      notice.textContent=tr('Kopiert!');
    }
    if(key==='remove'&&revoke){
      target.dataset.post='confirm-remove';
      target.querySelector('span').textContent=tr('Wirklich deaktivieren?');
    }
    if(key==='confirm-remove'&&revoke){
      target.disabled=true;
      try{await revoke();dialog.close();}finally{target.disabled=false;}
    }
  }catch(err){
    if(err.name==='AbortError')return;
    notice.textContent=tr(key==='copy'||key==='share'?'Speichere das PNG und lade es bei LinkedIn hoch.':'Verbindung unterbrochen.');
  }
 });
 try{
   const response=await fetch(asset,{credentials:'omit',referrerPolicy:'no-referrer',signal:signal.signal});
   if(!response.ok||response.headers.get('content-type')!=='image/png')throw Error();
   const blob=await response.blob();
   if(!dialog.open)return;
   file=new File([blob],filename,{type:'image/png'});
   objectURL=URL.createObjectURL(file);
   img.src=objectURL;await img.decode();
   if(img.naturalWidth!==1080||img.naturalHeight!==1350)throw Error();
   if(!native){
     const share=actions.querySelector('[data-post=share]'),copy=actions.querySelector('[data-post=copy]');
     share.hidden=!navigator.canShare?.({files:[file]});
     copy.hidden=!navigator.clipboard?.write||!window.ClipboardItem;
     const dl=actions.querySelector('a.save-png');
     dl.href=objectURL;
     if(share.hidden)(copy.hidden?dl:copy).classList.add('primary');
   }
   spinner.remove();img.hidden=false;actions.hidden=false;
 }catch{
   spinner.remove();
   notice.textContent=tr('Verbindung unterbrochen.');
   if(dialog.open){
     const retry=document.createElement('button');retry.type='button';
     retry.className='btn';retry.textContent=tr('Erneut versuchen');
     retry.addEventListener('click',()=>imagePost(src,revoke));
     img.after(retry);
   }
 }
}
