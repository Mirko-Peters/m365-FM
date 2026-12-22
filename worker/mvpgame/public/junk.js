// Collector's shelf only. These cards never occupy a combat slot.
export const TRINKETS=[
 ['HDMI auf Gartenschlauch','WLAN-Verlängerung','Wasserkühlung Basic','Cloud-Bewässerung'],
 ['Meeting ohne Agenda','Termin für die Terminfindung','Freitag 17:59','Gestern war Deadline'],
 ['Lizenz für den Pausenraum','Zertifikat fürs Einschalten','Urkunde für Anwesenheit','Premium-Kaffeerecht'],
 ['Fast volle Patrone','Druckertinte in Weiß','Tonerduft','Drucker offline'],
 ['Büroklammer Deluxe','Aktenbrezel','Papierbeschleuniger','Mitarbeiter des Monats'],
 ['Tasse mit Datenleck','Kaffee von gestern','Halbvoll oder kaputt?','Entkoffeinierter Support'],
 ['Kabelsalat','USB auf USB','Verlängerung zu kurz','Ladekabel für nichts'],
 ['Passwort am Monitor','Klebezettel-Cloud','Analoge Datenbank','Der Backlog'],
 ['Maus ohne Kugel','Doppelklick-Lizenz','Mechanischer Cursor','Maus mit Kabelangst'],
 ['Kaktus im Homeoffice','Grüne IT','Stacheliges Feedback','Der stille Kollege'],
 ['Chef ohne Rollen','Ergonomie im Beta-Test','Konferenzthron','Sitzung vertagt'],
 ['Backup von 1998','1,44 MB Luxus','Cloud zum Mitnehmen','Speichern-Symbol in 3D']
];
export const JUNK=Object.fromEntries(TRINKETS.flatMap((row,art)=>row.map((name,i)=>{
 const number=i*12+art+1,id='junk-'+number;
 return [id,{id,art,name,number,kind:'junk',sheet:'junk',variant:i}];
})));
export const duplicateJunk=s=>Object.values(s.junk).reduce((n,q)=>n+Math.max(0,q-1),0);
export const JUNK_RATE=3;
