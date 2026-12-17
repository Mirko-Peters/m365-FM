// Factory Legends sign-in. Standalone copy of the game brand and entry styles.
// Account entry and OAuth consent deliberately use the same visual vocabulary.
// No identifying details are used to construct an image URL.
const FLAccess=(()=>{
 const key=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><circle cx="8" cy="7" r="4"/><path d="M2 20v-1a6 6 0 0 1 10-4.5M18 13v7l2-2-2-2 2-2-1-1"/><circle cx="18" cy="10" r="3"/></svg>`;
 const google='<path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12V14h5.4a4.6 4.6 0 0 1-2 3.1v2.6h3.2c1.9-1.8 3-4.3 3-7.5"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.8 19.8 8.1 22 12 22"/><path fill="#FBBC05" d="M6.4 14a6.3 6.3 0 0 1 0-4V7.4H3.1a10 10 0 0 0 0 9.2z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.8-2.8A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.9 5.4L6.4 10a6 6 0 0 1 5.6-4.1"/>';
 const linkedin='<rect width="22" height="22" x="1" y="1" rx="3" fill="#0a66c2"/><circle cx="6.4" cy="6.4" r="1.91" fill="white"/><path fill="white" d="M4.8 9.5H8v10H4.8zm5 0h3V11h.1a3.5 3.5 0 0 1 3.1-1.7c3.3 0 3.8 2 3.8 4.8v5.4h-3.2v-4.9c0-1.2 0-2.6-1.7-2.6s-1.9 1.3-1.9 2.6v4.9H9.8z"/>';
 const github='<path fill="currentColor" d="M12 .75a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.55l-.02-2.15c-3.2.69-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.69.08-.69 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.69 1.25 3.34.95.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.3-.52-1.47.11-3.05 0 0 .97-.3 3.17 1.18a10.94 10.94 0 0 1 5.77 0c2.2-1.48 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.05a4.44 4.44 0 0 1 1.18 3.09c0 4.42-2.69 5.39-5.25 5.67.42.36.78 1.05.78 2.13v3.18c0 .31.21.67.79.55A11.5 11.5 0 0 0 12 .75Z"/>';
 const microsoft='<path fill="#f25022" d="M2 2h9v9H2z"/><path fill="#7fba00" d="M13 2h9v9h-9z"/><path fill="#00a4ef" d="M2 13h9v9H2z"/><path fill="#ffb900" d="M13 13h9v9h-9z"/>';
 const arrow='<svg viewBox="0 0 24 24" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="currentColor" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
 const logo=`<div class="fa-logo" lang="en"><svg viewBox="0 0 46 36" fill="currentColor" aria-hidden="true"><path d="M7 3h25l-4 7H14l-1 5h12l-4 7h-9l-3 11H0z M33 8h8l-5 18h10l-4 7H26z"/></svg><span>FACTORY <b>LEGENDS</b></span></div>`;
 const symbol=k=>k==='passkey'?key:'<svg viewBox="0 0 24 24" aria-hidden="true">'+({google,linkedin,github,microsoft}[k]||'')+'</svg>';
 const row=(k,label)=>symbol(k)+'<span>'+label+'</span>'+arrow;
 function photo(day,caption,cdn=''){
  return `<div class="fa-hero"><img alt="" src="${cdn}/media/${day?'werk':'nacht'}.webp" referrerpolicy="no-referrer">${logo}<div class="fa-site"><i></i>${caption}</div></div>`
 }
 return {row,photo,arrow}
})();

export const theme = `@font-face{font-display:swap;font-family:Inter;src:url(https://factorylegends.com/assets/2cce4fc7589299d1.woff)}
@font-face{font-display:swap;font-family:Inter;src:url(https://factorylegends.com/assets/8ad02ab6747a3f4c.woff);font-weight:700}
@font-face{font-display:swap;font-family:Barlow;src:url(https://factorylegends.com/assets/10610aa9aaa690d2.woff);font-weight:700}
.fa-frame{color:#f8fafc;background:#10202d;display:grid;grid-template-columns:minmax(0,1fr) minmax(405px,48%);font:14px/1.45 Inter,system-ui,sans-serif;min-height:516px;text-align:left}
.fa-frame,.fa-frame *{box-sizing:border-box}
.fa-hero{position:relative;background:#1f3943;display:flex;align-items:flex-start;justify-content:space-between;flex-direction:column;padding:36px 32px;isolation:isolate;overflow:hidden}
.fa-hero img,.fa-hero:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:47% 48%;z-index:-2}
.fa-hero:after{content:"";z-index:-1;background:linear-gradient(165deg,#06141ff0 3%,#06141f91 21%,transparent 42%),linear-gradient(to top,#06141fcb,transparent 26%)}
.fa-logo,.fa-site,.fa-action,.fa-tabs,.fa-quick,.fa-quick button,.fa-rule,.fa-notes{display:flex;align-items:center}
.fa-logo{gap:9px;color:#fff;letter-spacing:-.65px;font:700 30px/1 Barlow,system-ui,sans-serif;transform:skewX(-6deg);white-space:nowrap;text-shadow:0 2px 8px #08172566}
.fa-logo b,.fa-logo svg,.fa-frame .fa-title em{color:#ffbd35;font-style:normal;font-weight:700}
.fa-logo svg{width:36px}
.fa-site{font-size:13px;gap:10px;font-weight:700;color:white;text-shadow:0 2px 5px #071827}
.fa-site i,.fa-pill i{background:#6ce4bb;width:8px;height:8px;border-radius:50%;box-shadow:0 0 0 4px #7cf3cc29}
.fa-main{align-self:center;min-width:0;padding:36px 38px 27px;overflow-wrap:anywhere}
.fa-frame .fa-title{font:700 clamp(34px,4.2vw,43px)/1.04 Barlow,system-ui,sans-serif;color:#f9fcff;margin:0;letter-spacing:-.65px;overflow-wrap:break-word}
.fa-frame .fa-lead{font:400 14px/1.49 Inter,system-ui,sans-serif;color:#c3d3dd;margin:10px 0 22px}
.fa-frame button,.fa-frame a{cursor:pointer}
.fa-frame button{color:inherit;border:0;padding:0;background:none;appearance:none}
.fa-frame :is(a,button,summary):focus-visible{outline:3px solid #52d9ff;outline-offset:2px}
.fa-frame :is(a,button,summary):hover{filter:brightness(1.10)}
.fa-tabs{border-bottom:1px solid #405260;gap:20px;margin:0 18px 23px 0}
.fa-frame .fa-tabs button{position:relative;line-height:1.25;font-size:14px;font-weight:700;color:#bbcbd5;padding:10px 0 14px;flex-shrink:1;min-height:42px}
.fa-frame .fa-tabs button[aria-pressed=true]{color:#ffc454}
.fa-tabs [aria-pressed=true]:after{content:"";position:absolute;height:3px;background:#ffbd35;border-radius:2px 2px 0 0;bottom:-1px;left:0;right:0}
.fa-actions{display:grid;gap:9px}
.fa-frame .fa-action{color:#eef6f9;text-decoration:none;display:flex;justify-content:space-between;background:#1e3242;border:1px solid #496071;border-radius:9px;min-height:46px;gap:13px;padding:10px 15px;font-size:14px;line-height:1.28;font-weight:700;width:100%;text-align:left;transition:background-color .14s}
.fa-action svg{width:20px;height:20px;flex-shrink:0}
.fa-action svg:last-child{margin-left:auto;width:16px;color:#b9cbd5}
.fa-frame .fa-action:hover{background:#263e50}
.fa-frame .fa-action.fa-gold{color:#0b1b29;background:linear-gradient(103deg,#ffcb59,#ffb424);border:1px solid #ffcc59;min-height:49px}
.fa-gold svg:last-child{color:inherit}
.fa-action[data-method=google]{background:#fbfdff;border-color:#dae3ed;color:#172634}
.fa-action[data-method=google]:hover{background:#fff}
.fa-action[data-method=google] svg:last-child{color:#384857}
.fa-rule{gap:12px;font-size:12px;color:#b8c7d1;margin:0}
.fa-rule:before,.fa-rule:after{content:"";height:1px;background:#324857;flex:auto}
.fa-frame .fa-note,.fa-frame .fa-note p,.fa-frame .fa-note summary{font:400 12px/1.5 Inter,system-ui,sans-serif;color:#b8c8d3}
.fa-note{margin-top:17px}
.fa-frame .fa-note p{margin:7px 0 0}
.fa-frame .fa-note a,.fa-frame .fa-note button,.fa-frame .fa-note summary{color:#d1dde6;text-decoration:underline;text-decoration-color:#8c9eab;text-underline-offset:3px;cursor:pointer;font-size:12px}
.fa-frame .fa-note summary{display:list-item;text-underline-offset:3px}
.fa-notes{justify-content:space-between;gap:5px;flex-wrap:wrap}
.fa-frame .fa-publisher{display:block;font-weight:400;font-size:11px;letter-spacing:-.05px;line-height:1.5;color:#a6b8c6;margin-top:14px}
@media(max-width:815px){.fa-frame{grid-template-columns:minmax(0,1fr) minmax(377px,52%)}.fa-main{padding:34px 26px 22px}.fa-hero{padding:24px}.fa-logo{font-size:26px}}
@media(max-width:685px){
 .fa-frame{display:block;min-height:0}
 .fa-hero{height:clamp(116px,19dvh,190px);padding:20px}
 .fa-logo{font-size:24px;gap:6px}.fa-logo svg{width:30px}.fa-site{font-size:12px}
 .fa-hero img{object-position:46% 47%}
 .fa-main{padding:9px clamp(17px,5.8vw,33px) 20px}
 .fa-frame .fa-title{font-size:35px}
 .fa-frame .fa-lead{font-size:13px;margin:7px 0 16px}
 .fa-tabs{margin:0 0 18px;gap:23px}
 .fa-frame .fa-tabs button{padding:11px 0 12px;font-size:14px}
 .fa-frame .fa-notes{gap:6px 14px}
 .fa-frame .fa-action{min-height:45px}
 .fa-frame .fa-publisher{margin-top:12px}
}
@media(max-height:745px) and (max-width:685px){.fa-hero{height:clamp(78px,14dvh,105px);padding:17px 20px}.fa-site{display:none}.fa-frame .fa-title{font-size:31px}.fa-main{padding-top:5px}.fa-tabs{margin-bottom:14px}.fa-note{margin-top:13px}.fa-actions{gap:7px}}
@media(max-width:355px){.fa-tabs{gap:15px}.fa-logo{font-size:21px}.fa-frame .fa-title{font-size:30px}.fa-frame .fa-action{font-size:13px}.fa-frame .fa-notes{gap:5px;align-items:flex-start}.fa-frame .fa-tabs button{font-size:13px}}

`;
export const brand = FLAccess;
