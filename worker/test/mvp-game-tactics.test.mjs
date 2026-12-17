import {test} from 'node:test';
import assert from 'node:assert/strict';
import {act,battle,team,play,displayBattle,fresh,upgradeState,RuleError} from '../mvpgame/engine.js';
import {catalog,topicIds,level,MAX_XP,XP_MARKS,SKILLS,available,fighter,points,hasPlayed,energyLeft,odds,PRODUCT_PRICE,productPrice} from '../mvpgame/public/world.js';
import {quirkId,QUIRKS,revive} from '../mvpgame/public/quirks.js';
import {ask,affordable} from '../mvpgame/public/market.js';
import {ACTIONS,resolveRound,expense,actionSpent} from '../mvpgame/public/tactics.js';
import {GEAR,GEAR_LIST,GEAR_EFFECTS,CATEGORIES,documentation,gearArt,productPools} from '../mvpgame/public/products.js';
import {JUNK,duplicateJunk} from '../mvpgame/public/junk.js';
import {RANKS,companyLevel,quote,quotePitch,seats,rating,selected,strategy,awardDay,dailyPrize,money,salary} from '../mvpgame/public/firm.js';

const db=catalog({profiles:topicIds.map((t,i)=>({
 id:'01234567-890a-4bcd-efed-0000000000'+String(i).padStart(2,'0'),name:t,photo:true,topics:[t],fields:[t]
}))});
const rand=()=>.33;
function start(){
 const s=fresh();
 for(const type of ['starter','open','close'])act(s,{type,topic:'azure'},db,rand);
 return s;
}
test('Catalogue entries are addressable, with working equipment, level 10 caps and a real source for each family',()=>{
 assert.ok(GEAR_LIST.length>=4400);
 assert.equal(Object.keys(GEAR).length,GEAR_LIST.length);
 assert.equal(new Set(GEAR_LIST.map(p=>p.short)).size,GEAR_LIST.length);
 for(const t of topicIds){
  const {all,core}=productPools(t);
  assert.ok(core.length&&all.includes(GEAR[t]),t);
 }
 for(const name of ['Azure Functions','Azure Monitor','Azure SQL Database','Azure DevOps','Microsoft Teams','GitHub Copilot','Microsoft Fabric','Microsoft.Graph.Teams','Az.Compute','pac auth','az vm','CMD · xcopy','gh repo']){
  assert.ok(GEAR_LIST.some(p=>p.name===name),name);
 }
 const s=start(),id=s.squad[0];
 assert.deepEqual([...new Set(GEAR_LIST.map(p=>productPrice(p.id)))].sort((a,b)=>a-b),[100,140,180]);
 for(const p of GEAR_LIST){
  assert.ok(CATEGORIES[p.category]);assert.ok(GEAR_EFFECTS[p.effect]);assert.ok(topicIds.includes(p.topic));
  assert.match(documentation(p),/^https:\/\//);assert.ok(gearArt(p,2)[1]<12);
  assert.equal(productPrice(p.id),60+40*p.license);
  assert.equal(productPrice(p.id,10),0);
  const cost=PRODUCT_PRICE.reduce((sum,v,n)=>sum+productPrice(p.id,n),0);
  s.credits=cost;s.items={};
  for(let grade=1;grade<=10;grade++){
    const quoted=ask(s,p.id),prior=s.credits;
    assert.ok(quoted>0&&affordable(s,p.id));
    act(s,{type:'buyProduct',topic:p.id},db,rand);assert.equal(s.items[p.id],grade);
    assert.equal(prior-s.credits,quoted,p.id);
  }
  assert.equal(ask(s,p.id),0);
  assert.equal(affordable({...s,credits:100000},p.id),false);
  assert.equal(s.credits,0);
  act(s,{type:'equip',id,topic:p.id},db);
  const f=fighter(db,s,id);
  assert.equal(f.grade,10);assert.equal(f.product,p.id);
  assert.ok(points(f,p.topic).produkt>=11);
  assert.throws(()=>act(s,{type:'buyProduct',topic:p.id},db),/höchste Stufe/);
 }
});
test('All equal-level fusions, nine ordered skill slots and the level 10 cap are exact',()=>{
 const s=start(),id=s.squad[0],c=s.cards[id];s.training=1000;
 for(let lv=1;lv<10;lv++){
   assert.equal(level(c.xp),lv);
   act(s,{type:'train',id,n:2**(lv-1)},db);
   assert.equal(c.xp,XP_MARKS[lv]);assert.equal(available(c),1);
   act(s,{type:'skill',id,skill:SKILLS[lv-1].id},db);
   assert.equal(available(c),0);
 }
 assert.equal(c.xp,MAX_XP);assert.equal(c.xp,5110);assert.equal(c.skills.length,9);
 assert.throws(()=>act(s,{type:'train',id},db),RuleError);
 assert.throws(()=>act(s,{type:'skill',id,skill:SKILLS[9].id},db),RuleError);
 act(s,{type:'respec',id},db);
 assert.equal(available(c),9);
 for(const [i,skill] of SKILLS.entries()){
   if(i%4===0&&c.skills.length)act(s,{type:'respec',id},db);
   act(s,{type:'skill',id,skill:skill.id},db);
 }
 assert.equal(SKILLS.length,24);
});
test('Migration keeps older hero ranks, limits, cards and previous profile titles',()=>{
 const s=start();s.version=1;s.duels=10;s.wins=7;s.draws=1;
 const values=[0,60,99,100];
 for(const [j,id] of s.squad.entries())s.cards[id].xp=values[j];
 const names=Object.keys(s.cards);
 upgradeState(s);
 assert.deepEqual(s.squad.map(id=>level(s.cards[id].xp)),[1,4,4,5]);
 assert.deepEqual(Object.keys(s.cards),names);assert.equal(s.rep,25);
 const v=JSON.stringify(s);
 upgradeState(s);assert.equal(JSON.stringify(s),v);
 assert.equal(s.kit.block.length,3);assert.equal(s.kit.item.length,3);
});
test('Every action uses its own phase and energy. A move is private until both sides lock',()=>{
 const s=start(),b=battle('room',team(s,db),team(s,db),rand);
 const go=(x,i=0)=>play(b,i,x,rand);
 go({slot:0,tactic:0});
 const shown=displayBattle(b,1);assert.deepEqual(shown.picks,[{},{}]);
 assert.equal(shown.teams[0].kit,undefined);assert.equal(shown.pending,undefined);
 go({slot:1,tactic:1},1);assert.equal(b.phase,'item');
 const [item]=b.teams[0].kit.item,[block]=b.teams[0].kit.block;
 assert.throws(()=>go({item:block,boost:0}),RuleError);
 go({item,boost:3});assert.equal(displayBattle(b,1).picks[0].item,undefined);
 go({item:null,boost:0},1);assert.equal(b.phase,'block');
 go({block});go({block:null},1);
 assert.equal(b.phase,'hero');assert.ok(actionSpent(b,0,item));assert.ok(actionSpent(b,0,block));
 assert.equal(energyLeft(b,0),1);
 go({slot:2,tactic:1});go({slot:2,tactic:0},1);
 assert.throws(()=>go({item,boost:0}),RuleError);
 assert.throws(()=>go({item:null,boost:2}),RuleError);
 go({item:null,boost:1});go({item:null,boost:0},1);
 go({block:null});go({block:null},1);assert.equal(energyLeft(b,0),1);
});
test('Office research has one live focus. League, team, gear and tactic slots cap independently',()=>{
 const s=start();
 s.credits=100000;
 assert.throws(()=>act(s,{type:'division',league:2},db),RuleError);
 assert.throws(()=>act(s,{type:'build',dept:'hq'},db),RuleError);
 for(const [index,rep] of RANKS.entries()){
   s.rep=rep;assert.equal(companyLevel(s),index+1);
   act(s,{type:'division',league:index+1},db);
   if(index)act(s,{type:'build',dept:'hq'},db);
 }
 for(const dept of ['academy','finance','focus-0','focus-1','focus-2','focus-3','focus-4','focus-5']){
   while(quote(s,dept).ready)act(s,{type:'build',dept},db);
   assert.equal(quote(s,dept).max,quote(s,dept).lv);
 }
 assert.equal(seats(s.office),6);assert.deepEqual(strategy(s.office,10),{branch:5,n:3});
 act(s,{type:'focus',index:1},db);assert.deepEqual(strategy(s.office,4),{branch:1,n:1});
 const id=s.squad[0];s.cards[id].xp=MAX_XP;s.cards[id].skills=SKILLS.slice(0,9).map(x=>x.id);
 s.items.azure=10;
 for(const v of [3,4,5]){const id='item-azure-'+v;s.actions[id]=true;act(s,{type:'deck',id},db);}
 const rival=team(s,db);rival.league=2;
 const b=battle('room',team(s,db),rival,rand);
 assert.equal(b.teams[0].kit.item.length,4);assert.equal(b.teams[0].cards[0].lv,2);
 assert.equal(b.teams[0].cards[0].grade,2);assert.equal(b.teams[0].cards[0].skills.length,1);
 assert.equal(b.teams[0].focus.n,1);
 assert.equal(selected(s),10);assert.equal(s.items.azure,10);assert.equal(s.kit.item.length,6);
 assert.ok(salary(b.teams[0].cards[0],2,s.office)<salary(b.teams[0].cards[0],2));
 assert.equal(money('room','win',10,s.office).credits,3*money('cpu','win',10,s.office).credits);
 assert.ok(quotePitch(s,'room',10,50).net>0);
});
test('Reward tiers and the seven-day UTC cycle never pay twice for the same event',()=>{
 const s=start(),b={rounds:[]};
 const round={details:[{taktik:3}],effects:[{blocked:1,combo:true}],winner:0};
 b.rounds.push(round);assert.equal(rating(b,0).tier,1);
 b.rounds.push(round);assert.equal(rating(b,0).tier,2);
 assert.deepEqual([0,1,2].map(i=>odds(s,'cpu',i)),[10,15,20]);
 assert.deepEqual([0,1,2].map(i=>odds(s,'room',i)),[20,30,40]);
 for(let day=1;day<=10;day++){
  const prev=s.credits,ms=day*86400000;
  assert.ok(awardDay(s,ms));assert.ok(!awardDay(s,ms+86399999));
  assert.equal(s.credits-prev,dailyPrize(day));assert.equal(s.daily.streak,day);
 }
 assert.ok(awardDay(s,12*86400000));assert.equal(s.daily.streak,1);
 for(const tier of [0,1,2]){
   s.inbox.push({kind:'cpu',tier,league:10});
   act(s,{type:'open'},db,rand);
   assert.equal(s.pack.opened.length,8+tier);assert.equal(s.pack.opened[3].quantity,4);
   act(s,{type:'close'},db);
 }
});
test('Duplicate clutter converts to an undiscovered playable action without consuming originals',()=>{
 const s=start(),ids=Object.keys(JUNK);
 assert.equal(ids.length,48);assert.equal(Object.keys(ACTIONS).length,456);
 s.junk={[ids[0]]:3,[ids[1]]:2};
 assert.equal(duplicateJunk(s),3);act(s,{type:'recycle'},db,rand);
 assert.equal(duplicateJunk(s),0);assert.equal(s.junk[ids[0]],1);assert.equal(s.junk[ids[1]],1);
 assert.ok(s.actions[s.salvage]);assert.throws(()=>act(s,{type:'recycle'},db),RuleError);
});
function idWithTrait(n){
 for(let i=0;i<5000;i++){const id='fixture-'+i;if(quirkId(id)===n)return id;}
 throw Error('Fixture missing');
}
test('Quirks include a one-use revival, a team aura and a Power BI penalty',()=>{
 const s=start(),b=battle('room',team(s,db),team(s,db),rand);
 assert.equal(QUIRKS.length,25);
 const cards=b.teams[0].cards;
 cards[0].id=idWithTrait(2);cards[1].id=idWithTrait(0);cards[2].id=idWithTrait(1);
 const move=slot=>({slot,tactic:1,boost:0,item:null,block:null});
 b.tasks[2]='bi';
 b.rounds.push({moves:[move(0),move(0)],cost:[0,0],winner:1});
 assert.equal(revive(b,0,0),true);assert.equal(hasPlayed(b,0,0),false);
 b.rounds.push({moves:[move(1),move(1)],cost:[0,0],winner:0});
 const x=resolveRound(b,[move(2),move(2)]);
 assert.equal(x.details[0].aura,1);assert.equal(x.details[0].quirk,-Math.ceil(cards[2].base/2));
 b.rounds.push({moves:[move(0),move(2)],winner:1});assert.equal(hasPlayed(b,0,0),true);
});
test('No first-seat advantage in simultaneous reactions, including mirrors, vetoes and shields',()=>{
 const s=start(),b=battle('room',team(s,db),team(s,db),rand);
 const move=(item,block)=>({slot:1,tactic:item%3,boost:2,item:'item-azure-'+item,block:block===12?null:'block-azure-'+block});
 for(let item=0;item<12;item++)for(let x=0;x<=12;x++)for(let y=0;y<=12;y++){
   const a=move(item,x),c=move(11-item,y);
   const r=resolveRound(b,[a,c]),mirror=resolveRound(b,[c,a]);
   assert.deepEqual(r.total,mirror.total.reverse());assert.deepEqual(r.effects,mirror.effects.reverse());
   assert.equal(expense(b.teams[0].cards[1],a),r.cost[0]);
   assert.ok(r.total.every(Number.isSafeInteger));
 }
 const combo=move(0,0),protect=move(0,4);
 const locked=resolveRound(b,[combo,protect]);assert.equal(locked.details[1].loss,0);
 assert.equal(locked.effects[1].prevented,4);
 const veto=resolveRound(b,[move(1,9),move(3,9)]);
 assert.ok(veto.effects.every(e=>e.countered));
});

test('The cashbook reconciles fees, refunds, stakes, duplicates, office and shop charges and is bounded',async()=>{
 const {reserve,refund,spend}=await import('../mvpgame/engine.js');
 const s=start();s.rep=4;s.credits=600;
 const before=s.credits;
 assert.equal(awardDay(s,4*86400000),true);
 act(s,{type:'build',dept:'hq'},db,rand);
 reserve(s,2,10);refund(s);
 assert.deepEqual(s.cashbook.map(e=>[e.reason,e.amount]),[['refund',16],['stake',-10],['prep',-6],['office',-180],['daily',30]]);
 for(const id of Object.keys(ACTIONS))s.actions[id]=1;
 act(s,{type:'buyPack',topic:'azure'},db,rand);
 assert.ok(s.cashbook.some(r=>r.reason==='pack'));
 assert.ok(s.cashbook.some(r=>r.reason==='duplicate'));
 assert.equal(s.cashbook.reduce((sum,row)=>sum+row.amount,before),s.credits);
 const recent=s.cashbook[0];
 assert.throws(()=>spend(s,9999));
 assert.equal(recent,s.cashbook[0]);
 for(let i=0;i<40;i++)spend(s,1);
 assert.equal(s.cashbook.length,18);
 assert.equal(s.cashbook[0].balance,s.credits);
 for(let i=1;i<s.cashbook.length;i++)assert.equal(s.cashbook[i-1].balance,s.cashbook[i].balance+s.cashbook[i-1].amount);
});

import {MIRKO,HOST,NETWORK} from '../mvpgame/public/specials.js';
import {favorite,quirk} from '../mvpgame/public/quirks.js';
test('All item and block quotes are payable at the displayed price, for each topic and each restock',()=>{
 const s=start(),variants=new Map();
 s.kit={item:[],block:[]};s.actions={};
 for(const {id,name,price,single} of Object.values(ACTIONS)){
   const purchase={type:'buyAction',id,price:0,quantity:10};
   if(variants.has(name))assert.equal(price,variants.get(name),name);
   variants.set(name,price);
   for(let count=0;count<(single?2:1);count++){
     s.credits=price-1;
     assert.equal(ask(s,id),price,id);
     assert.ok(!affordable(s,id));
     assert.throws(()=>act(s,purchase,db),RuleError);
     assert.equal(s.credits,price-1);assert.equal(s.actions[id]||0,count);
     s.credits=price;assert.ok(affordable(s,id));
     act(s,purchase,db);
     assert.equal(s.credits,0);assert.equal(s.actions[id],count+1);
   }
   if(!single){
     s.credits=1000;
     assert.equal(ask(s,id),0);assert.ok(!affordable(s,id));
     assert.throws(()=>act(s,purchase,db),RuleError);assert.equal(s.credits,1000);
   }
 }
});

test('Action shop prices and quantities are authoritative. Consumables are committed once, durable cards stay',()=>{
 const s=start();s.credits=5000;
 const coffee='item-azure-2',laptop='item-azure-0',lasting='block-azure-12';
 for(const x of Object.values(ACTIONS)){
  assert.ok(Number.isInteger(x.price)&&x.price>=18);
  assert.ok(x.single?x.price<=50:x.price>=100);
 }
 assert.equal(new Set(Object.values(ACTIONS).map(p=>p.kind+p.number)).size,456);
 const run=(type,args={})=>act(s,{type,...args},db,rand);
 assert.throws(()=>run('buyAction',{id:laptop}),RuleError);
 assert.throws(()=>run('buyAction',{id:'__proto__'}),RuleError);
 assert.throws(()=>run('buyAction',{id:'junk-1'}),RuleError);
 run('buyAction',{id:coffee,price:0,quantity:100});
 assert.equal(s.credits,4982);assert.equal(s.actions[coffee],2);
 run('buyAction',{id:lasting,price:2});
 assert.equal(s.credits,4687);assert.equal(s.actions[lasting],1);
 const match=id=>{
   run('battle',{mode:'cpu',league:1});
   run('play',{round:0,phase:'hero',move:{slot:0,tactic:0}});
   assert.throws(()=>run('play',{round:0,phase:'item',move:{item:id,boost:4}}));
   run('play',{round:0,phase:'item',move:{item:id,boost:0}});
   assert.throws(()=>run('play',{round:0,phase:'item',move:{item:id,boost:0}}));
   run('leave');
 };
 match(coffee);
 assert.equal(s.actions[coffee],1);assert.ok(s.kit.item.includes(coffee));
 match(coffee);
 assert.ok(!s.actions[coffee]);assert.ok(!s.kit.item.includes(coffee));
 match(laptop);
 assert.equal(s.actions[laptop],1);assert.ok(s.kit.item.includes(laptop));
 run('buyAction',{id:coffee});
 assert.equal(s.actions[coffee],1);assert.ok(s.kit.item.includes(coffee));
 s.credits=17;assert.throws(()=>run('buyAction',{id:coffee}),RuleError);
});
test('Red Bull gives all Mirko editions the printed energy refund, experience only on finish. The case resists copies and cuts',()=>{
 for(const id of [MIRKO,NETWORK,HOST]){
  const s=start(),prior=s.squad[0];s.cards[id]={...s.cards[prior],xp:0};s.squad[0]=id;
  const can='item-azure-12';s.actions[can]=1;s.kit.item[0]=can;
  const run=(type,a={})=>act(s,{type,...a},db,rand);
  assert.equal(quirk(id)[0],'Red Bull vor dem Call');assert.equal(favorite(id),null);
  run('battle',{mode:'cpu',league:1});
  for(let round=0;round<3;round++){
   for(const phase of ['hero','item','block'])run('play',{phase,round,move:{slot:round,tactic:1,boost:0,item:round===0?can:null,block:null}});
  }
  assert.equal(s.battle.rounds[0].effects[0].bonusXP,2);
  assert.equal(s.battle.rounds[0].effects[0].refund,2);
  assert.equal(s.cards[id].xp,0);
  run('finish');
  assert.equal(s.cards[id].xp,s.report.loot.xp+2);
 }
 const s=start(),b=battle('room',team(s,db),team(s,db),rand);
 const move={slot:0,tactic:1,boost:0,item:'item-azure-8',block:'block-azure-12'};
 for(const art of [0,2]){
   const r=resolveRound(b,[move,{...move,item:null,block:'block-bi-'+art}]);
   assert.ok(r.details[0].block>=2);assert.ok(r.effects[0].prevented>0);
   assert.equal(r.details[0].loss,0);
   assert.equal(r.details[1].block,0);
 }
 const key=favorite(b.teams[0].cards[0].id);
 const actMove={...move,item:'item-azure-'+key.item,tactic:key.tactic};
 assert.equal(resolveRound(b,[actMove,move]).details[0].favorite,1);
 assert.ok(!resolveRound(b,[{...actMove,tactic:(key.tactic+1)%3},move]).details[0].favorite);
});

test('Price depends on the conditional license. A forged discount cannot buy a stronger product',()=>{
 const s=start(),a=team(s,db),b=battle('local',a,null,rand);
 const move={slot:0,tactic:0,item:null,block:null,boost:0};
 for(const [id,price,bonus] of [['apps',100,1],['m365',140,2],['data',180,3]]){
   assert.equal(productPrice(id),price);
   const f=b.teams[0].cards[0];
   f.gear=GEAR[id].topic;f.product=id;f.grade=1;
   const r=resolveRound(b,[move,{...move,tactic:1}]);
   assert.equal(r.details[0].license,bonus);
   const after=resolveRound(b,[{...move,tactic:2},{...move,tactic:1}]);
   if(id!=='m365')assert.equal(after.details[0].license,0);
 }
 delete s.items.data;
 s.credits=179;
 const purchase={type:'buyProduct',topic:'data',price:0,grade:0};
 assert.throws(()=>act(s,purchase,db),RuleError);
 assert.equal(s.credits,179);
 s.credits=180;act(s,purchase,db);
 assert.equal(s.items.data,1);assert.equal(s.credits,0);
});

import {LENGTHS,finished,currentLeg,legStart,bonusCards,prizeCount,limits,finalBrief} from '../mvpgame/public/format.js';
test('All seven formats keep the quoted fees, guaranteed payout, fair hands and exact bonus count',()=>{
 assert.deepEqual(LENGTHS,[3,5,7,9,12,15,18]);
 let prior=0;
 for(const length of LENGTHS){
  const s=start();s.keeps={'event-con27':{stamp:1}};
  const original=s.credits;
  const q=quotePitch(s,'cpu',1,0,length);
  assert.equal(q.min,length*3);assert.equal(q.max,q.min);
  assert.equal(q.gross,30*length);assert.ok(q.net>prior);prior=q.net;
  const run=(type,a={})=>act(s,{type,...a},db,rand);
  run('battle',{league:1,mode:'cpu',length});
  const b=s.battle;
  assert.equal(b.tasks.length,length);
  assert.ok(b.tasks.every((t,n)=>!n||t!==b.tasks[n-1]));
  const laptop='item-azure-0',coffee='item-azure-2';
  for(let round=0;round<length;round++){
   assert.equal(legStart(b),Math.floor(round/3)*3);
   assert.equal(currentLeg(b).length,round%3);
   assert.equal(finalBrief(b),round===length-1);
   if(round%3===0){
     assert.equal(energyLeft(b,0),5);
     assert.equal(actionSpent(b,0,laptop),false);
     assert.equal(actionSpent(b,0,coffee),round>0);
     assert.equal(hasPlayed(b,0,0),false);
   }
   assert.equal(finished(b),false);
   assert.throws(()=>run('finish'),RuleError);
   const move={slot:round%3,tactic:0,item:round%3===0?laptop:round===1?coffee:null,block:null,boost:round%3===0?3:0};
   for(const phase of ['hero','item','block'])run('play',{phase,round,move});
   assert.equal(b.rounds.at(-1).details[0].applause||0,Number(round===length-1));
  }
  assert.equal(finished(b),true);
  assert.throws(()=>run('leave'),RuleError);
  assert.throws(()=>run('play',{round:length,phase:'hero',move:{slot:1,tactic:1}}),RuleError);
  run('finish');
  assert.equal(s.report.fees,q.min);assert.equal(s.report.length,length);
  assert.equal(s.report.played.length,length);
  assert.equal(s.report.net+s.report.extra,s.credits-original);
  assert.equal(s.report.loot.credits,money('cpu',s.report.outcome,1,s.office,length).credits);
  assert.equal(s.actions[coffee],undefined);assert.equal(s.actions[laptop],1);
  const box=s.inbox[0],amt=prizeCount(box);
  assert.equal(amt,8+s.report.stars.tier+LENGTHS.indexOf(length));
  run('open',{topic:box.options?.[0]});
  assert.equal(s.pack.opened.length,amt);
  assert.equal(new Set(s.pack.opened.map(v=>v.id)).size,amt);
  assert.equal(s.duels,1);
 }
});
test('Length and league budgets stay solvent and the PvP multiplier rounds consistently',()=>{
 for(const length of LENGTHS){
  const {gold,silver}=limits(length);
  assert.equal(gold,Math.ceil(length*8/3));assert.equal(silver,Math.ceil(length*4/3));
  for(let lv=1;lv<=10;lv++){
   const s=start();s.rep=800;s.division=lv;
   for(const c of Object.values(s.cards))c.xp=MAX_XP;
   const q=quotePitch(s,'cpu',lv,0,length);
   assert.ok(money('cpu','loss',lv,s.office,length).credits>=q.max);
   for(const outcome of ['win','draw','loss']){
     const regular=money('cpu',outcome,lv,s.office,length);
     assert.equal(money('room',outcome,lv,s.office,length).credits,3*regular.credits);
   }
  }
 }
 for(const length of [0,1,2,4,6,8,10,13,14,17,19,99,null,'18',5.5,true,{}]){
   const s=start();
   assert.throws(()=>act(s,{type:'battle',league:1,mode:'cpu',length},db),RuleError);
   assert.equal(s.reserve,null);assert.equal(s.credits,120);
 }
});
