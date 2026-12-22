// Shared, deterministic price quotes. Only the Worker mutates balances.
import {limits,scale} from './format.js';
import {quirkId} from './quirks.js';
import {prizes,PATHS,level} from './world.js';
export const RANKS=[0,4,12,25,50,90,150,240,375,560];
export const levelFor=rep=>RANKS.filter(n=>rep>=n).length;
export const companyLevel=s=>levelFor(s.rep||0);
export const selected=s=>Math.min(s.division||companyLevel(s),companyLevel(s));
export const leagueCost=lv=>[0,0,6,12,20,30,43,58,76,97,120][lv];
export const wages=[0,3,5,8,12,17,23,30,38,47,57];
export const STAKES=[0,10,25,50,100,150,200,250];
export const canStake=(s,lv,n)=>STAKES.includes(n)&&n<=([0,0,10,25,50,50,100,100,150,200,250][lv])&&
 n+leagueCost(lv)<=s.credits&&(!n||s.duels>=2&&n*4<=s.credits-leagueCost(lv));
export const salary=(f,lv,office)=>Math.ceil(wages[Math.min(f.lv,lv)]*(100-4*(office?.finance||0))/100);
export const dailyPrize=streak=>[30,35,40,45,50,60,100][(Math.max(1,streak)-1)%7];
export const today=(ms=Date.now())=>Math.floor(ms/86400000);
export const newOffice=()=>({hq:1,finance:0,academy:0,research:[0,0,0,0,0,0],focus:null});
export const seats=office=>3+[2,4,7].filter(n=>office.hq>=n).length;
export const floors=hq=>[3,6,9].filter(n=>n<=hq).length;
export const researchHints=['Passendes Fachgebiet','Passendes Produkt','Ohne Boost','Anderes Boosterthema','Item-Kombo','Erfolgreicher Block'];
export const departments=['hq','academy','finance'];
export const upgrades=[...departments,...PATHS.map((_,i)=>'focus-'+i)];
export function quote(s,dept){
 const o=s.office,branch=dept.startsWith('focus-')?Number(dept.slice(6)):-1;
 const lv=branch<0?o[dept]:o.research[branch];
 const max=dept==='hq'?10:branch>=0?3:5;
 const cost=dept==='hq'?[0,180,330,520,780,1120,1540,2050,2680,3480][lv]:
   branch>=0?[140,550,1250][lv]:[140,360,640,960,1440][lv];
 const need=lv===max?null:dept==='hq'?lv+1:branch>=0?[1,4,7][lv]:1+2*lv;
 const have=dept==='hq'?companyLevel(s):o.hq;
 return {branch,lv,max,cost,need,have,ready:lv<max&&have>=need&&s.credits>=cost};
}
export function strategy(o,lv){
 if(o?.focus==null)return null;
 return {branch:o.focus,n:Math.min(o.research[o.focus],Math.ceil(lv/4))};
}
export function capFighter(f,league){
 // The selected ability order matters. All prerequisites precede their children.
 const lv=Math.min(f.lv,league),grade=Math.min(f.grade,league);
 return {...f,lv,grade,skills:f.skills.slice(0,lv-1)};
}
export function quotePitch(s,mode,league,stake=0,length=3){
 const prep=leagueCost(league),fees=s.squad.flatMap(id=>{
   const fee=salary({lv:level(s.cards[id].xp)},league,s.office);
   return quirkId(id)===2?[fee,fee]:[fee];
 }).sort((a,b)=>a-b);
 const total=a=>a.reduce((n,x)=>n+x,0);
 const full=Math.floor(length/3),tail=length%3;
 const min=full*total(fees.slice(0,3))+total(fees.slice(0,tail));
 const max=full*total(fees.slice(-3))+(tail?total(fees.slice(-tail)):0);
 const income=money(mode,'win',league,s.office,length);
 return {prep,stake,min,max,win:income.credits,gross:income.credits+stake*2,net:income.credits+stake-prep-min};
}
export function money(mode,outcome,league,office,length=3){
 const p=prizes(mode,outcome);
 // Charge preparation and stake once per duel, wages per appearance.
 // Round the base credits before the human multiplier to preserve exact 3×.
 const growth=[0,0,12,27,46,69,96,127,162,201,245][league];
 return {...p,credits:p.factor*scale(p.credits/p.factor+growth+(office.hq-1)*3,length),
  xp:Math.round((p.xp+(league-1)*p.factor)*(1+office.academy/10))};
}
export function rating(b,side){
 const count=predicate=>b.rounds.filter(r=>predicate(r,r.details[side])).length;
 const won=count(r=>r.winner===side);
 const counters=count((r,p)=>p.taktik>0);
 const combos=count(r=>r.effects?.[side]?.combo);
 const blocks=count(r=>r.effects?.[side]?.blocked>0);
 const score=won*2+counters+combos+blocks;
 const {gold,silver}=limits(b.tasks?.length||3);
 return {won,counters,combos,blocks,score,tier:score>=gold?2:score>=silver?1:0};
}
export function awardDay(s,ms=Date.now()){
 const day=today(ms),last=s.daily||{};
 if(last.day>=day)return false;
 const streak=last.day===day-1?last.streak+1:1;
 const credits=dailyPrize(streak);
 s.daily={day,streak,credits,days:(last.days||0)+1};
 book(s,'daily',credits,ms);
 return true;
}

// The ledger belongs to the save transaction. No independent debit, no
// player identity and no copy of private moves. Keep just the latest entries.
export function book(s,reason,amount,ms=Date.now()){
 if(!amount)return;
 s.credits+=amount;
 const entries=s.cashbook??=[];
 entries.unshift({at:Math.floor(ms/1000),reason,amount,balance:s.credits});
 entries.length=Math.min(entries.length,18);
}
