// Vector foil stamping, kept separate from the still portrait. Every edition
// has a shape of its own so that rarity remains legible without colour.
import {SPEAKERS,NETWORK,FOLLOW,YOUTUBE} from './specials.js';
export function edition(p){
  if(SPEAKERS[p.id])return 'stage';
  if(p.id===YOUTUBE)return 'replay';
  if(p.id===FOLLOW)return 'stage';
  if(p.id===NETWORK)return 'link';
  if(p.archived)return 'vintage';
  if(p.kind==='mvp')return 'champion';
  if(p.sheet==='expert'||p.sheet==='analyst')return p.sheet;
  if(p.sheet==='crew')return 'tech';
  return 'sidekick';
}
const star='M0-15 4-5 15-3 7 4 9 15 0 9-9 15-7 4-15-3-4-5Z';
const gem='<path d="M0-15 13 0 0 15-13 0Z" fill="var(--jewel)" stroke="var(--deep)" stroke-width="3"/><path d="M0-11 0 0-9 0Z" fill="white"/><path d="M0 0H9L0 11Z" fill="#030728" opacity=".6"/>';
const bolt='<path d="M5-15 -12 3H-3L-6 15 12-4H3Z" fill="var(--jewel)" stroke="var(--deep)" stroke-width="2.5"/>';
const cog='<circle r="10" fill="var(--rail)" stroke="var(--deep)" stroke-width="5"/><path d="M-5 5 5-5" stroke="var(--deep)" stroke-width="3"/>';
const link='<g fill="none" stroke="var(--deep)" stroke-width="4" transform="rotate(32)"><rect x="-6" y="-15" width="12" height="19" rx="6"/><rect x="-6" y="-4" width="12" height="19" rx="6"/></g>';
const symbol={replay:'<path d="M0 -12V12L-14 0ZM14 -12V12L0 0Z" fill="var(--jewel)" stroke="var(--deep)" stroke-width="2.7" stroke-linejoin="round"/>',pin:link,ticket:'<path d="'+star+'" fill="var(--jewel)" stroke="var(--deep)" stroke-width="2"/>',champion:gem,vintage:'<path d="'+star+'" fill="var(--deep)"/>',stage:'<path d="'+star+'" fill="var(--jewel)" stroke="var(--deep)" stroke-width="2"/>',link,tech:bolt,sidekick:gem,hardware:cog,academy:bolt,expert:gem,analyst:cog,enhance:bolt,deflect:gem,junk:cog};
const frames={};
export function bezel(code){
 if(frames[code])return frames[code];
 const elite=['champion','vintage','stage','link','pin','ticket','replay'].includes(code);
 const s=symbol[code],chain=code==='link';
 const pin=elite?'M4 93V40Q4 4 40 4H97L73 15H50L15 51V73ZM7 127V100L20 75V97Z':'M4 103V40Q4 4 40 4H108L78 15H50L15 50V78Z';
 const corner=`<path d="${pin}" stroke="var(--deep)" stroke-width="2.5" fill="var(--light)"/>
  <path d="M8 57V34Q8 8 34 8H56L42 19 20 41Z" fill="var(--rail)"/>
  <g transform="translate(24 24)">${s}</g>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const edge=code==='replay'?repeat(18,i=>`<rect x="7" y="${109+i*38}" rx="2" width="12" height="22" fill="var(--deep)" stroke="var(--light)" stroke-width="1.5"/>`):
   code==='pin'?repeat(10,i=>`<g transform="translate(13 ${133+i*68})"><path d="M0-23 7-11 0 0-7-11Z" fill="var(--light)"/><circle cy="16" r="5" fill="var(--deep)"/></g>`):
   code==='ticket'?repeat(14,i=>`<g transform="translate(13 ${130+i*48})"><path d="M-4-12H4V6H-4Z" fill="var(--light)"/><circle cy="21" r="4.5" fill="var(--deep)"/></g>`):
   chain?repeat(10,i=>`<g transform="translate(14 ${105+i*72})"><rect y="-27" x="-7" width="14" height="54" rx="7" stroke="var(--light)" stroke-width="4" fill="var(--deep)"/><path d="M0 23V49" stroke="var(--light)" stroke-width="6" stroke-linecap="round"/></g>`):
  code==='stage'?repeat(18,i=>`<circle cx="13" cy="${114+i*38}" r="6.5" stroke="var(--deep)" stroke-width="2" fill="var(--light)"/>`):
  code==='champion'||code==='vintage'?repeat(6,i=>`<g transform="translate(13 ${129+i*116})"><path d="M0 1-7 21 0 28 7 21ZM0 56-7 41 0 33 7 41Z" fill="var(--light)"/><path d="M0 60V104" stroke="var(--deep)" stroke-width="4"/></g>`):
  code==='tech'?'<path d="M6 140V289L16 306V369M17 500V560L7 580V725" stroke="var(--deep)" stroke-width="4" fill="none"/><circle cx="16" cy="371" r="6" fill="var(--light)"/><circle cx="17" cy="498" r="6" fill="var(--light)"/>':
  repeat(10,i=>`<path d="M4 ${112+i*68}l16 16v20L4 ${133+i*68}Z" fill="var(--deep)" opacity=".72"/>`);
 const center=elite?`<path d="M124 3H506L483 14H365L345 27H285L265 14H147Z" fill="var(--light)" stroke="var(--deep)" stroke-width="3"/>
   <path d="M260 4H370L347 18H283Z" fill="var(--rail)"/><g transform="translate(315 17) scale(1.05)">${s}</g>`:
   '<path d="M188 3H442L418 13H212Z" fill="var(--light)" opacity=".86"/>';
 return frames[code]=`<svg class="bezel" viewBox="0 0 630 880" preserveAspectRatio="none" aria-hidden="true">
   <rect x="3" y="3" width="624" height="874" rx="39" fill="none" stroke="var(--deep)" stroke-width="6"/>
   <rect x="22" y="22" width="586" height="836" rx="25" fill="none" stroke="var(--deep)" stroke-width="4"/>
   <rect x="29" y="29" width="572" height="822" rx="22" fill="none" stroke="var(--light)" stroke-width="3"/>
   ${center}<g transform="translate(630 880) rotate(180)">${center}</g>
   ${edge}<g transform="translate(630 880) rotate(180)">${edge}</g>
   ${corner}<g transform="translate(630 0) scale(-1 1)">${corner}</g>
   <g transform="translate(630 880) rotate(180)">${corner}</g>
   <g transform="translate(0 880) scale(1 -1)">${corner}</g>
   </svg>`;
}
export function collectorId(p){
 if(p.person)return 'CON 27 · '+p.person;
 if(p.id===YOUTUBE)return 'REC · 001';
 if(p.id===FOLLOW)return 'FM · 365';
 if(p.id===NETWORK)return '1° · 001';
 if(p.kind==='mvp')return 'MR · '+p.id.slice(0,7).toUpperCase();
 return 'MR · '+String(p.art+({crew:1,pets:13,expert:25,analyst:37}[p.sheet]||1)).padStart(3,'0');
}
