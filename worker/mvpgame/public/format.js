// Three contracts share one hand and one energy pool. The final hand
// may be shorter. Keep its remaining energy readable for the report.
export const LENGTHS=[3,5,7,9,12,15,18];
export const validLength=n=>LENGTHS.includes(n);
export const finished=b=>!!b?.rounds&&b.rounds.length===(b.tasks?.length||3);
export const legStart=b=>Math.floor(Math.max(0,b.rounds.length-Number(finished(b)))/3)*3;
export const currentLeg=b=>b.rounds.slice(legStart(b));
export const finalBrief=b=>b.rounds.length===(b.tasks?.length||3)-1;
export const limits=n=>({silver:Math.ceil(n*4/3),gold:Math.ceil(n*8/3)});
export const bonusCards=n=>Math.max(0,LENGTHS.indexOf(n));
export const prizeCount=box=>8+(box.tier||0)+bonusCards(box.length);
export const scale=(amount,n)=>Math.round(amount*n/3);
