import {esc,btn} from './view.js';
import {lang,home,tr} from './lang.js';
import {icon as I} from './icons.js';
const base='https://mvprush.m365.fm';
export const cardURL=(id,l=lang)=>base+home(l)+'card/'+encodeURIComponent(id)+'/';
export const inviteURL=(r,l=lang)=>base+home(l)+'challenge/'+r.code+'.'+r.token+'/';
export const linkedin=url=>'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
export const inviteText=url=>tr('Spiel gegen mich in MVP Rush! Drei Aufträge, zwei Firmen. Wer gewinnt den Pitch?')+' '+url;
export function shareButtons(id,room){
 const url=room?inviteURL(room):cardURL(id);
 return `<div class="share-links">
  <a class="share-post" href="${esc(linkedin(url))}" rel="noopener noreferrer" target="_blank"><span class="in-logo">in</span><span>${room?'Spiel gegen mich auf LinkedIn':'Auf LinkedIn posten'}</span>${I('ExternalLink',15)}</a>
  ${room?btn('dm',I('Mail',16)+'<span>Per DM einladen</span>','small-link',url):''}
  ${btn('copyURL',I('Copy',16)+'<span>'+(room?'Einladungslink kopieren':'Kartenlink kopieren')+'</span>','small-link',url)}
  ${room?'':`<a class="small-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${I('Eye',16)}<span>Vorschau</span></a>`}
 </div>`;
}
