// The organiser selects one session and its LIVE attendance report.
// Registration, reservation, link opening and replay columns are ignored.
// No rows, addresses or names are sent to the server. Digest is session-bound.
export function readRows(text){
 if(text.length>8_000_000)throw Error('Anfrage zu groß.');
 text=text.replace(/^\uFEFF/,'');
 const first=text.split(/\r?\n/,1)[0],sep=[';',',','\t'].sort((a,b)=>first.split(b).length-first.split(a).length)[0];
 const rows=[];
 let row=[],cell='',quote=false;
 for(let i=0;i<text.length;i++){
   const ch=text[i];
   if(quote&&ch==='"'&&text[i+1]==='"'){cell+='"';i++;continue;}
   if(ch==='"'){quote=!quote;continue;}
   if(quote){cell+=ch;continue;}
   if(ch===sep||ch==='\n'||ch==='\r'){
     row.push(cell.trim());cell='';
     if(ch!==sep){if(row.some(Boolean))rows.push(row);row=[];}
   }else cell+=ch;
 }
 if(quote)throw Error('Ungültige CSV-Datei.');
 if(cell||row.length){row.push(cell.trim());rows.push(row);}
 return rows;
}
const normalize=s=>s.toLowerCase().trim().replace(/[-_ ]+/g,' ');
export function attendees(text,id){
 const [head,...rows]=readRows(text);
 const title=(head||[]).map(normalize);
 const column=labels=>title.findIndex(k=>labels.includes(k));
 const email=column(['email','e mail','email address','attendee email','e mail adresse']);
 const session=column(['talk id','session id','vortrags id','talk','session']);
 const live=column(['attended live','watched live','live attendance','live attended','live teilgenommen']);
 const duration=column(['live minutes','live seconds','live watch time (seconds)','live watch time (minutes)','live watch seconds','live watch minutes','live minuten','live sekunden']);
 if(email<0||session<0||live<0&&duration<0)throw Error('Erforderliche Spalten fehlen.');
 const addresses=new Set();
 for(const r of rows){
   if(r.length!==title.length||r[session]!==String(id))continue;
   if(duration>=0&&(!/^\d+([.,]\d+)?$/.test(r[duration])||!(Number(r[duration].replace(',','.'))>0)))continue;
   if(live>=0&&!['yes','ja','true','1','attended','live'].includes(normalize(r[live])))continue;
   if(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(r[email])&&r[email].length<=254)addresses.add(r[email].trim().toLowerCase());
 }
 return [...addresses];
}
export const attendanceInput=(key,address)=>'MVP Rush · M365Con · '+key+'\n'+address.trim().toLowerCase();
export async function fingerprint(key,address){
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(attendanceInput(key,address)));
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
}
