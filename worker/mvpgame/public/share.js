import {esc,btn} from './view.js';
import {installed} from './native.js';
import {lang,home,tr} from './lang.js';
import {icon as I} from './icons.js';
const base='https://mvprush.m365.fm';
export const cardURL=(id,l=lang)=>base+home(l)+'card/'+encodeURIComponent(id)+'/';
export const inviteURL=(r,l=lang)=>base+home(l)+'challenge/'+r.code+'.'+r.token+'/';
export const linkedin=url=>'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
export const inviteText=(url,length=3)=>tr('Spiel gegen mich in MVP Rush! {0} Aufträge, zwei Firmen. Wer gewinnt den Pitch?',length)+' '+url;
const qr='<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 2h7v7H2zM15 2h7v7h-7zM2 15h7v7H2zM12 2v5M2 12h5m3 0h5v3h-3v4h4v3h-3m6-10h3v4h-3v3h3v3M5 5h1v1H5zM18 5h1v1h-1zM5 18h1v1H5z"/></svg>';
function deviceShare(url){
 const label=I('Share2',16)+'<span>Teilen</span>';
 if(installed())return '<a class="small-link" href="fm.m365.mvprush://share'+esc(new URL(url).pathname)+'">'+label+'</a>';
 if(typeof navigator!=='undefined'&&typeof navigator.share==='function')return btn('deviceShare',label,'small-link',url);
 return '';
}
export function shareButtons(id,room){
 const url=room?inviteURL(room):cardURL(id);
 return `<div class="share-links">
  ${room?'<a class="share-post" href="'+esc(linkedin(url))+'" rel="noopener noreferrer" target="_blank"><span class="in-logo">in</span><span>Spiel gegen mich auf LinkedIn</span>'+I('ExternalLink',15)+'</a>':
    '<button type="button" class="share-post" data-print="'+esc(base+home(lang)+'image/'+id+'.png?v=5')+'"><span class="in-logo">in</span><span>Bild für LinkedIn</span>'+I('Share2',16)+'</button>'}
  ${room?btn('dm',I('Mail',16)+'<span>Per DM einladen</span>','small-link',url):''}
  ${deviceShare(url)}
  ${btn('qr',qr+'<span>QR-Code</span>','small-link',url)}
  ${btn('copyURL',I('Copy',16)+'<span>'+(room?'Einladungslink kopieren':'Kartenlink kopieren')+'</span>','small-link',url)}
  ${room?'':`<a class="small-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${I('Eye',16)}<span>Vorschau</span></a>`}
 </div>`;
}
