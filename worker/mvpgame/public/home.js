const shelf=document.querySelector('.pack-rack');
const buttons=document.querySelectorAll('.scroll-buttons button');
const lang=document.querySelector('.lang-menu');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const dir=document.documentElement.dir==='rtl'?-1:1;
function ends(){
 const x=Math.abs(shelf.scrollLeft);
 buttons[0].disabled=x<3;buttons[1].disabled=x+shelf.clientWidth>shelf.scrollWidth-3;
}
for(const button of buttons)button.addEventListener('click',()=>{
 const stride=Math.abs(shelf.children[1].offsetLeft-shelf.children[0].offsetLeft);
 const n=Math.max(1,Math.floor(shelf.clientWidth/stride));
 shelf.scrollBy({left:Number(button.dataset.dir)*dir*stride*n,behavior:reduce.matches?'instant':'smooth'});
});
ends();shelf.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);
document.addEventListener('click',e=>{if(!lang.contains(e.target))lang.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lang.open){lang.open=false;lang.querySelector('summary').focus();}});
if('IntersectionObserver' in window&&!reduce.matches){
 const watch=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('in-view');watch.unobserve(e.target);
   }
 },{rootMargin:'0px 0px -5% 0px'});
 for(const el of document.querySelectorAll('.block-heading,.comic-panels article,.faq details,.final-call h2'))watch.observe(el);
}
for(const faq of document.querySelectorAll('.faq details'))faq.addEventListener('toggle',()=>{
 if(faq.open)for(const d of document.querySelectorAll('.faq details[open]'))if(faq!==d)d.open=false;
});

// Only the visible team and, briefly, its successor request portraits.
// Keep the cards still. Energy flashes and ink streaks mark a lineup change.
const podium=document.querySelector('.lineup');
if(podium)setupLineup(podium);
async function setupLineup(root){
 const hand=root.querySelector('.lineup-hand');
 const ink=async node=>{
   if(node.querySelector('.mvp-photo'))(await import('/ink.js')).ink(node);
 };
 void ink(hand);
 const controls=root.querySelector('.lineup-tools');
 if(!controls)return;
 const slides=[...hand.children].map(a=>a.cloneNode(true));
 const gold=slides[0].querySelector('.bezel');
 for(const a of root.querySelector('template').content.children){
   a.querySelector('.card').prepend(gold.cloneNode(true));slides.push(a);
 }
 const teams=slides.length/3,play=controls.querySelector('.lineup-pause');
 let shown=0,next=0,moving=!reduce.matches&&!navigator.connection?.saveData;
 let visible=true,hover=false,job=0,timer=null,preload=null;
 const status=controls.querySelector('b');
 function setMode(){
   root.classList.toggle('cycling',moving);
   const title=moving?play.dataset.stop:play.dataset.run;
   play.setAttribute('aria-label',title);play.title=title;
   hand.setAttribute('aria-live',moving?'off':'polite');
 }
 function cards(i){return slides.slice(3*i,3*(i+1));}
 async function prepare(index){
   const els=cards(index).map(n=>document.importNode(n,true));
   const jobs=els.map(el=>el.querySelector('img')).filter(Boolean).map(img=>img.decode().catch(()=>null));
   if(jobs.length)await Promise.all(jobs);
   return els;
 }
 function allowed(){return moving&&visible&&!document.hidden&&!hover&&!hand.contains(document.activeElement);}
 function schedule(){
   clearTimeout(timer);clearTimeout(preload);
   if(!allowed())return;
   preload=setTimeout(()=>{if(allowed())void prepare((shown+1)%teams);},5400);
   timer=setTimeout(()=>change(1,true),7300);
 }
 async function change(dir,auto=false){
   if(auto&&!allowed())return;
   if(!auto){moving=false;setMode();}
   clearTimeout(timer);clearTimeout(preload);
   const stamp=++job;
   next=((auto?shown:next)+teams+dir)%teams;
   const els=await prepare(next);
   if(job!==stamp)return;
   if(auto&&!allowed()){next=shown;return;}
   shown=next;
   // Replace every panel in one paint, after its artwork has decoded.
   hand.replaceChildren(...els);
   void ink(hand);
   status.textContent=String(shown+1).padStart(2,'0');
   if(!reduce.matches){
      root.classList.remove('team-change');
      void root.offsetHeight;
      root.classList.add('team-change');
   }
   schedule();
 }
 controls.querySelector('.lineup-next').onclick=()=>change(1);
 controls.querySelector('.lineup-prev').onclick=()=>change(-1);
 play.onclick=()=>{moving=!moving;setMode();schedule();};
 hand.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule();}});
 hand.addEventListener('pointerleave',()=>{hover=false;schedule();});
 hand.addEventListener('focusin',schedule);
 hand.addEventListener('focusout',()=>queueMicrotask(schedule));
 let touch;
 hand.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;},{passive:true});
 hand.addEventListener('touchend',e=>{
    const p=e.changedTouches[0];
    if(!touch||!p)return;
    const dx=touch.clientX-p.clientX,dy=touch.clientY-p.clientY;
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.5)change(Math.sign(dx)*dir);
    touch=null;
 },{passive:true});
 if('IntersectionObserver' in window){
  const watch=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;schedule();},{threshold:.08});
  watch.observe(hand);
 }
 document.addEventListener('visibilitychange',schedule);
 reduce.addEventListener?.('change',()=>{if(reduce.matches){moving=false;setMode();schedule();}});
 controls.hidden=false;
 setMode();schedule();
}
