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
 if(data)return `<image x="38" y="39" width="554" height="478" preserveAspectRatio="xMidYMid slice" xlink:href="${data}"/>`;
 const letters=c.name.split(' ').slice(0,2).map(k=>[...k][0]).join('');
 return `<rect x="38" y="39" width="554" height="477" fill="#193685"/>${repeat(30,i=>`<path transform="rotate(${i*12} 315 270)" d="M315 270L285 -110H321Z" fill="#49e3ff" opacity=".42"/>`)}${text(315,343,191,letters,'white','middle')}`;
}
const scheme=(c)=>({
 champion:['#ffc933','#fff7a7','#8a4206','#ff2876'],stage:['#ff4088','#ffeda3','#570a36','#fff654'],
 link:['#67deff','#ccffff','#101457','#ffdf42'],hardware:['#ffb347','#ffefca','#56280a','#ff964c'],
 deflect:['#56d7ff','#dcf9ff','#042358','#85fbee'],enhance:['#ffac48','#fffbbf','#581544','#ffff87']
})[c.frame]||[c.tint,'#effeff','#061830','#fff492'];
function cardShape(c,topic,data){
 const [rail,light,deep,jewel]=scheme(c);
 const rim=bezel(c.frame).replace(/^<svg[^>]*>/,'<g>').replace('</svg>','</g>')
   .replaceAll('var(--jewel)',jewel).replaceAll('var(--deep)',deep).replaceAll('var(--light)',light).replaceAll('var(--rail)',rail);
 const {rows,n}=typeset(c.name,484,67);
 return `<g transform="translate(805 69) rotate(6 178 247) scale(.556)">
 <rect x="9" y="22" width="634" height="881" rx="38" fill="#020317" opacity=".72"/>
 <rect x="1" y="2" width="628" height="876" rx="37" fill="${rail}" stroke="#07091f" stroke-width="11"/>
 <rect x="31" y="31" width="568" height="817" rx="22" fill="#0a1331" stroke="${deep}" stroke-width="7"/>
 <g clip-path="url(#art)">${art(data,c)}<rect x="38" y="39" width="554" height="478" fill="url(#dot)" opacity=".16"/></g>
 <rect x="47" y="49" width="109" height="98" rx="46" fill="#ffdb33" stroke="#04071b" stroke-width="9"/>
 ${graphic(101,126,71,c.points,'#080b24','middle')}
 <g transform="rotate(-3 310 521)"><rect x="28" y="478" width="575" height="72" fill="${c.tint}" stroke="#04071b" stroke-width="7"/>
 ${inside(315,531,45,510,topic,'#06112b','middle')}</g>
 ${text(315,603,32,c.serial,light,'middle')}
 ${rows.map((s,i)=>text(315,710+(i-(rows.length-1)/2)*n+n*.23,n,s,'white','middle')).join('')}
 ${inside(315,817,33,460,c.kind,c.tint,'middle')}
 ${rim}</g>`;
}
export function posterSVG(c,t,pic){
 const topic=c.topic?t(T[c.topic].name):c.category;
 let header=typeset(c.name,635,87);
 if(header.rows.length>2&&header.n>68)header=typeset(c.name,635,68);
 const badge=c.kind.split(' · ')[0]+'   /   '+c.serial;
 const y=327-((header.rows.length-1)*header.n)*.48+header.n*.24;
 const rays=repeat(53,i=>`<path transform="rotate(${i*360/53} 966 309)" d="M966 309L${897-i%5*20} -820H941Z" fill="${i%4?'#3ec4ff':c.tint}" opacity=".${i%3+1}4"/>`);
 const star=repeat(38,i=>{
  const r=i%2?227:338+i%7*18,ang=i*Math.PI/19;
  return `${i?'L':'M'}${Math.round(959+r*Math.cos(ang))} ${Math.round(316+r*Math.sin(ang))}`;
 });
 return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
 <radialGradient id="halo" cx=".79" cy=".47" r=".78"><stop stop-color="#305cd4"/><stop offset="1" stop-color="#070e30"/></radialGradient>
 <linearGradient id="shade"><stop stop-color="#060d2a"/><stop offset=".55" stop-color="#090d2e" stop-opacity=".88"/><stop offset="1" stop-color="#06071b" stop-opacity="0"/></linearGradient>
 <pattern id="dot" patternUnits="userSpaceOnUse" width="9" height="9"><circle cx="2" cy="2" r="1.95" fill="#02051a"/></pattern>
 <clipPath id="art"><rect x="38" y="39" width="554" height="478" rx="16"/></clipPath>
 </defs>
 <rect width="1200" height="630" fill="url(#halo)"/>${rays}
 <path d="${star}Z" fill="${c.tint}" opacity=".83" stroke="#02051b" stroke-width="9"/>
 <rect width="1200" height="630" fill="url(#dot)" opacity=".5"/>
 <rect width="817" height="630" fill="url(#shade)"/>
 <path d="M0 0H629L589 11H232L179 20H0Z" fill="${c.tint}"/>
 <path d="M0 630V609H97L163 621H460L490 630Z" fill="#ff3c88"/>
 <g transform="rotate(-4 180 87)">
 <path d="M29 111L89 80 62 53 167 75 280 32 267 59 326 49 288 90 331 101 290 119 236 111 157 141 167 117 66 142 86 115Z" fill="#fa347f" stroke="#090820" stroke-width="9"/>
 ${graphic(65,113,74,'MVP RUSH!','#080a28') }
 ${graphic(65,105,74,'MVP')}
 ${graphic(169,105,74,'RUSH!','#ffe52e')}
 </g>
 ${inside(61,211,33,627,badge,c.tint)}
 ${header.rows.map((s,i)=>(c.name.length<=30&&/^[a-z0-9 ,.!°&ßäöü-]+$/i.test(c.name)?graphic:text)(60,y+i*header.n,header.n,s)).join('')}
 <path d="M62 449H694L683 455H62Z" fill="${c.tint}"/>
 ${inside(62,509,39,626,topic+'   ·   '+c.perk,'#ffe461')}
 ${text(62,583,28,'MVPRUSH.M365.FM','#b8d7ff')}
 ${cardShape(c,topic,pic)}
 </svg>`;
}
export async function poster(env,c,l,t,portrait){
 const langs=new Set(drawFonts);
 if(langFonts[l])langs.add(langFonts[l]);
 if(/[\u0600-\u06ff]/.test(c.name))langs.add('arabic');
 if(/[\u0590-\u05ff]/.test(c.name))langs.add('hebrew');
 if(/[\u3000-\u9fff]/.test(c.name))langs.add('ja');
 if(/[\uac00-\ud7a3]/.test(c.name))langs.add('ko');
 const [render,fonts,pic]=await Promise.all([env.MVP_RENDER||import('./render-png.js'),Promise.all([...langs].map(k=>font(env,k))),picture(env,c,portrait)]);
 return render.png(posterSVG(c,t,pic),fonts);
}
