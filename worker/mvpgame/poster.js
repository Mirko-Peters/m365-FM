import {T} from './public/world.js';
import {bezel} from './public/frames.js';
import {esc} from './public/view.js';
const host='https://mvprush.m365.fm';
const drawFonts=['boom','boom-ext','condensed','condensed-ext','text-cyr','text-cyr-ext'];
const langFonts={ja:'ja',ko:'ko',ar:'arabic',he:'hebrew'};
const fontCache=new Map();
async function file(env,path){
 const r=await env.MVP_FILES.fetch(new Request(host+path));
 if(!r.ok)throw Error('Print asset unavailable');
 return new Uint8Array(await r.arrayBuffer());
}
async function font(env,id){
 if(fontCache.has(id))return fontCache.get(id);
 const bytes=await file(env,'/fonts/'+id+'.woff2');
 fontCache.set(id,bytes);
 return bytes;
}
function b64(bytes){
 let s='';
 for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));
 return btoa(s);
}
async function picture(env,c,portrait){
 if(c.art)return 'data:image/jpeg;base64,'+b64(await file(env,'/prints/'+c.art[0]+'-'+c.art[1]+'.jpg'));
 if(c.photo){
   try{
    const r=await portrait(),mime=r.headers.get('content-type');
    if(r.ok&&['image/jpeg','image/png'].includes(mime)){
      const bytes=new Uint8Array(await r.arrayBuffer());
      if(bytes.length<=850000)return 'data:'+mime+';base64,'+b64(bytes);
    }
   }catch{}
 }
 return '';
}
const safe=s=>esc(String(s).normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f]/gu,' '));
const width=s=>[...s].reduce((n,c)=>n+(/[\u3000-\u9fff\uac00-\ud7a3]/u.test(c)?1.04:/[A-ZMW%ÄÜ@]/.test(c)?.6:/[ .,'!|liI-]/.test(c)?.28:/[^\x00-\x7f]/.test(c)?.75:.49),0);
function wrap(s,max){
 const words=s.replace(/([.\/_-])(?=[\w\d]{3})/g,'$1\u200b').split(/(?<=\u200b)|\s+/u);
 let row='';const rows=[];
 for(const word of words){
  if(row&&width(row+' '+word)>max){rows.push(row);row='';}
  row+=(!row||row.endsWith('\u200b')?'':' ')+word;
 }
 if(row)rows.push(row);
 return rows.map(r=>r.replaceAll('\u200b',''));
}
function typeset(s,span,largest,lines=3){
 for(let n=largest;n>=16;n-=2){
   const rows=wrap(s,span/n);
   if(rows.length<=lines&&rows.every(line=>width(line)*n<span))return {rows,n};
 }
 return {rows:[s],n:Math.floor(span/width(s))};
}
const family='Barlow Condensed ExtraBold, Barlow Condensed, Nunito Sans, Nunito Sans 12pt, Cairo, Heebo, Noto Sans JP Thin, Noto Sans KR Thin';
const text=(x,y,size,value,fill='#fff',anchor='start',face=family,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="800" font-family="${face}" fill="${fill}" text-anchor="${anchor}" ${extra}>${safe(value)}</text>`;
const graphic=(x,y,size,value,fill='#fff',anchor='start')=>text(x,y,size,value,fill,anchor,'Bangers','font-style="normal"');
const inside=(x,y,max,span,value,fill,anchor)=>text(x,y,Math.min(max,Math.floor(span/width(value))),value,fill,anchor);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function art(data,c){
 if(data)return `<image x="32" y="32" width="566" height="554" preserveAspectRatio="xMidYMid slice" xlink:href="${data}"/>`;
 const letters=c.name.split(' ').slice(0,2).map(k=>[...k][0]).join('');
 return `<rect x="32" y="32" width="566" height="554" fill="#193685"/>${repeat(30,i=>`<path transform="rotate(${i*12} 315 287)" d="M315 287L285 -110H321Z" fill="#49e3ff" opacity=".42"/>`)}${text(315,358,191,letters,'white','middle')}`;
}
const scheme=(c)=>({
 replay:['#fc3d47','#fff1b1','#430c24','#79fff0'],
 ticket:['#ffb635','#fff5b0','#6b1347','#ff41a8'],pin:['#63ebeb','#ebfffa','#01353f','#52ffa9'],
 champion:['#ffc933','#fff7a7','#8a4206','#ff2876'],stage:['#ff4088','#ffeda3','#570a36','#fff654'],
 link:['#67deff','#ccffff','#101457','#ffdf42'],hardware:['#ffb347','#ffefca','#56280a','#ff964c'],
 deflect:['#56d7ff','#dcf9ff','#042358','#85fbee'],enhance:['#ffac48','#fffbbf','#581544','#ffff87']
})[c.frame]||[c.tint,'#effeff','#061830','#fff492'];
const star='M0 -16L5 -5L16 -5L7 3L10 14L0 8L-10 14L-7 3L-16 -5L-5 -5Z';
const bolt='M30 4H56L37 25H53L10 62L23 35H8Z';
function burst(cx,cy,lo,hi,n=23){
 return repeat(n*2,i=>{
  const r=i%2?lo:hi*(.84+i%5*.067),a=i*Math.PI/n;
  return (i?'L':'M')+Math.round(cx+r*Math.cos(a))+' '+Math.round(cy+r*Math.sin(a));
 })+'Z';
}
function cardBack(angle,x){
 return `<g transform="translate(${x} 318) rotate(${angle}) scale(.54) translate(-315 -440)">
  <rect x="0" y="0" width="630" height="880" rx="44" fill="#142970" stroke="#020523" stroke-width="16"/>
  <rect x="9" y="9" width="612" height="862" rx="34" stroke="url(#foil)" stroke-width="16" fill="#0a1646"/>
  <rect x="35" y="35" width="560" height="810" rx="22" stroke="#3974be" stroke-width="6" fill="url(#dot)"/>
  <path d="M50 190L248 50H166L50 122ZM580 690L382 830H464L580 758Z" fill="#3f73ce"/>
  <path d="${burst(315,440,124,246,17)}" fill="#fb3d83" stroke="#03051e" stroke-width="11"/>
  <path d="${bolt}" transform="translate(116 237) scale(6.2)" fill="#ffdb31" stroke="#0a0920" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}
function wordmark(){
 return `<g transform="translate(237 772) scale(.44) rotate(-5 182 83)">
 <path d="M29 111L89 80 62 53 167 75 280 32 267 59 326 49 288 90 331 101 290 119 236 111 157 141 167 117 66 142 86 115Z" fill="#fa347f" stroke="#090820" stroke-width="9"/>
 ${graphic(65,113,74,'MVP RUSH!','#080a28')}
 ${graphic(65,105,74,'MVP')}
 ${graphic(169,105,74,'RUSH!','#ffe52e')}</g>`;
}
function cardShape(c,topic,data){
 const [rail,light,deep,jewel]=scheme(c);
 const rim=bezel(c.frame).replace(/^<svg[^>]*>/,'<g>').replace('</svg>','</g>')
   .replaceAll('var(--jewel)',jewel).replaceAll('var(--deep)',deep).replaceAll('var(--light)',light).replaceAll('var(--rail)',rail);
 const comic=/^[a-z0-9 ,.!°&äöü-]+$/i.test(c.name);
 const {rows,n}=typeset(c.name,490,comic?70:65,2);
 const badgeWidth=Math.max(128,Math.min(212,width(c.kind)*22+50));
 const points=c.points,large=points.length>2;
 return `<g>
 <rect x="6" y="10" width="634" height="882" rx="37" fill="#050519" opacity=".7"/>
 <rect x="1" y="2" width="628" height="876" rx="37" fill="url(#foil)" stroke="#05051f" stroke-width="11"/>
 <rect x="31" y="31" width="568" height="817" rx="22" fill="#070e29" stroke="${deep}" stroke-width="7"/>
 <path d="M35 580H595V754L35 834Z" fill="#112356"/>
 <path d="M35 582H595V689L35 787Z" fill="#0d1a44"/>
 <rect x="35" y="590" width="560" height="228" fill="url(#dot)" opacity=".22"/>
 <g clip-path="url(#art)">${art(data,c)}<rect x="32" y="32" width="566" height="554" fill="url(#dot)" opacity="${c.photo?.28:.08}"/></g>
 <g transform="translate(49 49)">
  <circle cx="54" cy="57" r="55" fill="#070922"/>
  <circle cx="54" cy="53" r="53" fill="#ffde2d" stroke="#080a27" stroke-width="7"/>
  <path d="M13 46A42 42 0 0 1 67 12" fill="none" stroke="#fff6a5" stroke-width="5" stroke-linecap="round"/>
  ${c.won?'<path d="M27 56L46 75L83 33" fill="none" stroke="#07102a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>':graphic(51,large?73:80,large?55:71,points,'#080b24','middle')}
 </g>
 <g transform="translate(${581-badgeWidth} 51)">
  <rect width="${badgeWidth}" height="49" rx="20" fill="#040a24" stroke="${light}" stroke-width="2.4"/>
  <path d="${star}" transform="translate(26 25) scale(.76)" fill="#ffdd3b"/>
  ${inside((badgeWidth+26)/2,34,28,badgeWidth-45,c.kind,'#fff','middle')}
 </g>
 <g transform="rotate(-2 315 564)">
  <path d="M31 534H599L581 602H48Z" fill="#03051d" stroke="#03051d" stroke-width="13" stroke-linejoin="round"/>
  <path d="M23 529H607L584 597H46Z" fill="${c.tint}" stroke="#04071b" stroke-width="7" stroke-linejoin="round"/>
  <path d="M36 537H588" stroke="#fff" stroke-width="4" stroke-opacity=".55"/>
  ${inside(315,579,43,489,topic,'#06112b','middle')}
 </g>
 ${text(315,635,24,c.serial,light,'middle')}
 ${rows.map((s,i)=>(comic?graphic:text)(315,713+(i-(rows.length-1)/2)*n*.96+n*.30,n,s,'white','middle')).join('')}
 <path d="M80 807H223L206 812H80ZM550 807H407L424 812H550Z" fill="${rail}"/>
 ${wordmark()}${rim}</g>`;
}
// LinkedIn takes its link preview from a landscape crop. Leave the entire
// title and portrait inside the central card. Image posts get a 4:5 print.
export function posterSVG(c,t,pic,portrait=false){
 const topic=c.headline||(c.topic?t(T[c.topic].name):c.category);
 const [rail,light,deep]=scheme(c);
 const w=portrait?1080:1200,h=portrait?1350:630;
 const x=w/2,y=h/2,scale=portrait?1.446:.665;
 const rays=repeat(56,i=>`<path transform="rotate(${i*360/56} ${x} ${y})" d="M${x} ${y}l${-95-i%4*25} -1190h${61+i%4*13}Z" fill="${i%4?'#63baff':rail}" opacity=".${i%3+1}5"/>`);
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
 <radialGradient id="halo" r=".68"><stop stop-color="${c.tint}"/><stop offset=".52" stop-color="#163790"/><stop offset="1" stop-color="#050924"/></radialGradient>
 <linearGradient id="foil" x1="0" y1="0" x2=".9" y2="1">
 <stop stop-color="${rail}"/><stop offset=".18" stop-color="${light}"/><stop offset=".33" stop-color="${rail}"/>
 <stop offset=".48" stop-color="${deep}"/><stop offset=".57" stop-color="${rail}"/>
 <stop offset=".72" stop-color="${light}"/><stop offset="1" stop-color="${rail}"/></linearGradient>
 <pattern id="dot" patternUnits="userSpaceOnUse" width="9" height="9"><circle cx="2" cy="2" r="1.95" fill="#02051a"/></pattern>
 <clipPath id="art"><rect x="32" y="32" width="566" height="554" rx="16"/></clipPath>
 </defs>
 <rect width="100%" height="100%" fill="url(#halo)"/>${rays}
 <path d="${burst(x,y,h*.43,h*.76)}" fill="${c.tint}" opacity=".77" stroke="#03051d" stroke-width="10"/>
 <rect width="100%" height="100%" fill="url(#dot)" opacity=".42"/>
 ${portrait?'':cardBack(-14,356)+cardBack(14,844)}
 <g transform="translate(${x} ${y}) scale(${scale}) translate(-315 -440)">${cardShape(c,topic,pic)}</g>
 </svg>`;
}
export async function poster(env,c,l,t,portrait,tall=false){
 const langs=new Set(drawFonts);
 if(langFonts[l])langs.add(langFonts[l]);
 if(/[\u0600-\u06ff]/.test(c.name))langs.add('arabic');
 if(/[\u0590-\u05ff]/.test(c.name))langs.add('hebrew');
 if(/[\u3000-\u9fff]/.test(c.name))langs.add('ja');
 if(/[\uac00-\ud7a3]/.test(c.name))langs.add('ko');
 const [render,fonts,pic]=await Promise.all([env.MVP_RENDER||import('./render-png.js'),Promise.all([...langs].map(k=>font(env,k))),picture(env,c,portrait)]);
 return render.png(posterSVG(c,t,pic,tall),fonts);
}
