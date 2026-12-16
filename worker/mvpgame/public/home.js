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
