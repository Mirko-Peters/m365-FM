// Passive album prints. These are never part of a random booster, an
// auction, a speaker proof or a four-person consulting lineup.
export const TREFF='event-treff',CON='event-con27';
export const CON_ID=229506;
export const OPENS=Date.parse('2027-01-11T00:00:00+01:00')/1000;
export const CLOSES=Date.parse('2027-01-23T00:00:00+01:00')/1000;
export const windowAt=time=>time<OPENS?'soon':time<CLOSES?'live':'past';
export const COLLECTIBLES={
 [TREFF]:{id:TREFF,art:1,frame:'pin',serial:'EV · 001',edition:'MVP-Treff',name:'Community-Pin',
   url:'https://mvptreff.de/',hash:'#treff',credits:100,tint:'#5effda',base:'#0b8c91',
   perk:'Teamwork',rule:'+1 Stärke beim ersten Wechsel des Boosterthemas in einem Duell.',
   entry:'Öffne mvptreff.de über das Spiel. Bei deiner Rückkehr erhältst du einmalig die Karte und 100 Credits.'},
 [CON]:{id:CON,art:0,frame:'ticket',serial:'EV · 002',edition:'M365Con 2027',name:'Goldenes Ticket',
   url:'https://m365con.net/',hash:'#conbonus',credits:300,tint:'#ffdb4a',base:'#a51777',
   perk:'Schlussapplaus',rule:'+1 Stärke im letzten Auftrag jedes Duells.',
   entry:'Registriere dich für die M365Con 2027. Hole dir vom 11. bis 22. Januar 2027 einmalig die Karte und 300 Credits.'}
};
