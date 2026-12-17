import {T,topicIds,STAFF,SKILLS,level,available,fighter,result,odds,SHOP_PACKS,productPrice,MAX_XP,squadSize,fusion} from './public/world.js';
import {completeProjects,awardBadges,recordMilestones,achievements} from './public/goals.js';
import {book,companyLevel,leagueCost,money,newOffice,quote,rating,salary,seats,selected,strategy,upgrades} from './public/firm.js';
import {weekId,contribution,LIMIT} from './public/week.js';
import {bonusCards,finished,validLength,scale} from './public/format.js';
import {GEAR,GEAR_LIMIT,productPools} from './public/products.js';
import {YOUTUBE,SPECIALS} from './public/specials.js';
import {studioTake} from './public/meeting.js';
import {TREFF,CON} from './public/collectibles.js';
import {ACTIONS,poolIds,stock} from './public/tactics.js';
import {JUNK_RATE,duplicateJunk} from './public/junk.js';
import {RuleError,check,dice,int,pick,shuffled} from './rules.js';
import {battle,play,displayBattle,prepareBattle} from './duel.js';
export {battle,play,displayBattle,prepareBattle,validateMove} from './duel.js';
export {RuleError,check,dice} from './rules.js';
const isTopic=t=>typeof t==='string'&&Object.hasOwn(T,t);
const tacticalState=()=>({office:newOffice(),rep:0,division:1,actions:{},junk:{},kit:{item:[],block:[]},daily:null,reserve:null});
export function fresh(){
  return {...tacticalState(),version:2,company:'Pixel Consulting',starter:null,cards:{},items:{},squad:[],
   founded:null,emblem:null,projects:{},badges:{},stats:{},packs:0,pity:0,credits:120,training:0,inbox:[],pack:null,battle:null,room:null,
   report:null,wins:0,draws:0,duels:0,human:0,streak:0,best:0,wish:null,history:[]};
}
// Existing collections are upgraded in place and retain all earlier levels,
// including their earned talent points. No migration mints person cards.
export function upgradeState(s){
 if(s.version===1){
   Object.assign(s,tacticalState(),{version:2,rep:s.duels+2*s.wins+s.draws});
   for(const c of Object.values(s.cards)){
     const old=c.xp;
     c.xp=old>=100?150:old>=60?70+(old-60)*2:old>=30?30+Math.round((old-30)*4/3):old;
   }
   if(s.starter){
    const t=s.starter;
    for(const id of ['item-'+t+'-2','item-'+t+'-0','item-'+t+'-7','block-'+t+'-0','block-'+t+'-4','block-'+t+'-8'])giveAction(s,id);
   }
   if(s.battle)prepareBattle(s.battle);
 }
 return s;
}
export function spend(s,price,reason='shop'){
  check(Number.isInteger(price)&&price>=0&&s.credits>=price,'Dir fehlen noch Credits. Spiele ein Duell.');
  book(s,reason,-price);
}
export function reserve(s,league,stake=0){
 check(!s.reserve&&Number.isInteger(league)&&league>0&&league<=companyLevel(s));
 const prep=leagueCost(league);
 check(s.credits>=prep+stake,'Dir fehlen noch Credits. Spiele ein Duell.');
 spend(s,prep,'prep');
 spend(s,stake,'stake');
 s.reserve={prep,stake};
}
export function refund(s){
 if(s.reserve)book(s,'refund',s.reserve.stake+s.reserve.prep);
 s.reserve=null;
}
function train(c,xp){
  const before=level(c.xp);
  c.xp=Math.min(MAX_XP,c.xp+xp);
  return level(c.xp)-before;
}
function giveItem(s,topic){
  const old=s.items[topic]||0;
  if(old>=GEAR_LIMIT){book(s,'duplicate',30);return {type:'item',id:topic,note:'+30 Credits'};}
  s.items[topic]=old+1;
  return {type:'item',id:topic,note:old?'Upgrade · Stufe '+(old+1):'Neu'};
}
function recruit(s,id,topic,theme,person){
  const old=s.cards[id];
  if(old){
    if(old.xp===MAX_XP){book(s,'duplicate',25);return {type:'hero',id,note:'+25 Credits'};}
    const xp=Math.min(10,MAX_XP-old.xp);
    const up=train(old,xp);
    return {type:'hero',id,note:up?'Stufe '+level(old.xp)+' ↑':'+'+xp+' EP'};
  }
  s.cards[id]={topic,origin:theme,pack:s.packs+1,stamp:new Date().toISOString().slice(0,7),
    ...(person?{title:person.name}:{}),xp:0,skills:[],gear:null};
  return {type:'hero',id,note:'Neu'};
}
function giveAction(s,id){
  const {kind,single}=ACTIONS[id];
  if(s.actions[id]&&single){
    s.actions[id]=stock(s,id)+1;
    return {type:'action',id,note:'×'+s.actions[id]};
  }
  if(s.actions[id]){book(s,'duplicate',12);return {type:'action',id,note:'+12 Credits'};}
  s.actions[id]=1;
  if(s.kit[kind].length<seats(s.office))s.kit[kind].push(id);
  return {type:'action',id,note:'Neu'};
}
// Commit only an accepted item or block. The equipped snapshot in the
// match remains available for the opponent's reveal and score breakdown.
export function consumeAction(s,action){
  const id=action.move[action.phase],p=ACTIONS[id];
  if(!p?.single||p.kind!==action.phase)return false;
  const n=stock(s,id);
  check(n>0&&s.kit[p.kind].includes(id),'Diese Karte gehört dir noch nicht.');
  if(n===1){
    delete s.actions[id];
    s.kit[p.kind]=s.kit[p.kind].filter(k=>k!==id);
  }else s.actions[id]=n-1;
  return true;
}
function giveJunk(s,rng){
  const n=rng(),variant=n<.5?0:n<.78?1:n<.94?2:3;
  const id='junk-'+(variant*12+1+Math.floor(rng()*12));
  s.junk[id]=(s.junk[id]||0)+1;
  return {type:'junk',id,note:s.junk[id]===1?'Neu':'×'+s.junk[id]};
}
function drawPack(s,db,kind,theme,rng,tier=0,league=1,length=3){
  const isStart=kind==='starter',free=kind==='bonus',offer=kind==='shop'?SHOP_PACKS[tier]:null;
  if(offer?.only){
    const product=offer.only==='product';
    const options=product?productPools(theme).all.map(p=>p.id):
     poolIds(offer.only,theme);
    check(options.length>=offer.count);
    // Budget refills contain distinct consumables. In one out of eight
    // refills, the fourth slot upgrades to a random permanent instead.
    const pool=product?options:options.filter(id=>ACTIONS[id].single);
    const picks=shuffled(pool,rng).slice(0,offer.count);
    if(!product&&rng()<.125)picks[offer.count-1]=pick(options.filter(id=>!ACTIONS[id].single),rng);
    const opened=picks.map(id=>product?giveItem(s,id):giveAction(s,id));
    s.packs++;
    s.pack={kind,tier,theme,opened,rare:false,chance:0};
    return;
  }
  const chance=odds(s,kind,tier);
  const rare=chance===100||rng()*100<chance;
  const wish=s.wish&&db.people[s.wish.id];
  const target=rare&&wish&&s.wish.after<=s.duels&&['room','cpu'].includes(kind)?wish:null;
  if(!isTopic(theme))theme=pick(topicIds.filter(t=>!free||t!==s.starter),rng);
  check(isTopic(theme)&&db.pools[theme].length,'Dieses Thema ist noch nicht verfügbar.');
  let mvp;
  if(rare){
    const all=db.pools[theme],newOnes=all.filter(id=>!s.cards[id]);
    const pool=newOnes.length?newOnes:all;
    const portraits=isStart?pool.filter(id=>db.people[id].photo):[];
    mvp=target?.id||pick(portraits.length?portraits:pool,rng);
    if(mvp===s.wish?.id){s.stats.wish=1;s.wish=null;}
  }
  const allow=['h-','p-','x-','a-'].map(p=>p+theme);
  const [first,second]=isStart?allow:shuffled(allow,rng);
  const training=1+Math.floor((league-1)/3);
  const {all,core}=productPools(theme);
  const product=isStart||free||rng()<.15?theme:pick(core.length&&rng()<.6?core:all,rng).id;
  const opened=[recruit(s,first,theme,theme),recruit(s,second,theme,theme),giveItem(s,product),
     {type:'training',id:'training',note:'+'+training+' Training',quantity:training}];
  const slot=(role,n)=>role+'-'+theme+'-'+n;
  const pool=(role)=>shuffled(poolIds(role,theme),rng);
  const candidates=isStart?[slot('item',2),slot('item',0),slot('block',0)]:
      free?[slot('item',17),slot('block',4),slot('block',13)]:
      [pool('item')[0],pool('block')[0]];
  const extras=shuffled([...pool('item'),...pool('block')],rng).filter(id=>!candidates.includes(id));
  // Merit slots favour discoveries over repeats in the selected theme.
  if(!free&&!isStart)candidates.push(extras.shift());
  const extraCount=offer?offer.count-8-Number(!!offer.second):tier+bonusCards(length);
  for(let n=0;n<extraCount;n++){
    const index=extras.findIndex(id=>!s.actions[id]);
    candidates.push(extras.splice(Math.max(0,index),1)[0]);
  }
  for(const id of candidates)opened.push(giveAction(s,id));
  if(offer?.second){
    const rest=db.pools[theme].filter(id=>id!==mvp),fresh=rest.filter(id=>!s.cards[id]);
    const another=rest.length&&rng()*100<offer.second?pick(fresh.length?fresh:rest,rng):null;
    if(another&&another===s.wish?.id){s.stats.wish=1;s.wish=null;}
    opened.push(another?recruit(s,another,theme,theme,db.people[another]):giveItem(s,pick(all.filter(p=>p.id!==product),rng).id));
  }
  opened.push(mvp?recruit(s,mvp,target&&!target.topics.includes(theme)?target.topics[0]:theme,theme,db.people[mvp]):giveJunk(s,rng));
  s.training+=training;
  s.packs++;
  if(!offer?.second)s.pity=rare?0:s.pity+1;
  if(isStart){
    s.founded=new Date().toISOString().slice(0,7);s.starter=theme;
    s.squad=[mvp,first,second];
    s.cards[mvp].gear=theme;
    s.inbox.push({kind:'bonus'});
  }
  if(free){
    const select=[mvp,first,second].find(id=>id&&s.cards[id]&&!s.squad.includes(id));
    s.squad.push(select);
    if(!Object.values(s.cards).some(c=>c.gear===theme))s.cards[select].gear=theme;
  }
  s.pack={kind,tier,theme,opened,rare,chance};
}
export function team(s,db){
  check(s.squad.length===squadSize&&new Set(s.squad).size===squadSize,'Dein Team braucht vier verschiedene Karten.');
  return {name:s.company,emblem:s.emblem||null,cards:s.squad.map(id=>fighter(db,s,id)),
   pin:!!s.keeps?.[TREFF],ticket:!!s.keeps?.[CON],
   copies:Object.fromEntries([...s.kit.item,...s.kit.block].filter(id=>ACTIONS[id].single).map(id=>[id,stock(s,id)])),
   kit:structuredClone(s.kit),league:selected(s),focus:strategy(s.office,selected(s))};
}
export function settle(s,b,side){
  check(b?.mode!=='practice');
  check(finished(b),'Das Duell läuft noch.');
  const tally=result(b);
  const outcome=tally.winner===-1?'draw':tally.winner===side?'win':'loss';
  const beforeLevel=companyLevel(s),league=b.league||1;
  const length=b.tasks.length;
  const loot=money(b.mode,outcome,league,s.office,length);
  const stars=rating(b,side),stake=b.stake||0;
  const prep=s.reserve?leagueCost(league):0;
  const paid=s.reserve?.prep||0,rebate=paid-prep;
  const pot=stake*(outcome==='win'?2:outcome==='draw'?1:0);
  const rep=scale(({win:3,draw:2,loss:1})[outcome],length)*(b.mode==='room'?2:1);
  const role=b.teams[side];
  s.rep+=rep;
  const afterLevel=companyLevel(s);
  let fees=0;
  const played=b.rounds.map(r=>{
    const id=b.teams[side].cards[r.moves[side].slot].id;
    const c=s.cards[id],before=c.xp;
    const up=train(c,loot.xp+(r.effects?.[side]?.bonusXP||0));
    const fee=b.legacy?0:salary(role.cards[r.moves[side].slot],league,s.office);
    fees+=fee;
    return {id,up,delta:c.xp-before,fee};
  });
  const net=loot.credits-fees-prep+pot-stake;
  book(s,'refund',rebate);
  book(s,'duel',loot.credits);
  book(s,'wage',-fees);
  book(s,outcome==='win'?'pot':'refund',pot);
  check(s.credits>=0);
  s.reserve=null;
  // Promotions unlock an option. Moving up also raises costs and requires a new opt-in.
  const add=(key,v=1)=>s.stats[key]=(s.stats[key]||0)+v;
  if(stars.tier===2)add('gold');
  if(stars.tier===1)add('silver');
  add('combos',stars.combos);add('blocks',stars.blocks);
  if(outcome==='win'&&stake)add('pitch');
  if(outcome==='win'&&league===10)add('elite');
  s.duels++;
  if(b.mode!=='cpu')s.human++;
  if(outcome==='win'){s.wins++;s.streak++;}
  else {if(outcome==='draw')s.draws++;s.streak=0;}
  s.best=Math.max(s.best,s.streak);
  if(tally.wins[side]===length)s.stats.perfect=(s.stats.perfect||0)+1;
  for(const r of b.rounds){
    const c=b.teams[side].cards[r.moves[side].slot],stat='use-'+c.origin;
    if(c.origin)s.stats[stat]=(s.stats[stat]||0)+1;
    if(r.details[side].taktik)s.stats.counters=(s.stats.counters||0)+1;
  }
  recordMilestones(s,b,side,outcome==='win');
  const done=completeProjects(s,played.map(p=>s.cards[p.id]),outcome==='win',b,side);
  const extra=done.length*30;
  book(s,'project',extra);
  s.report={length,done,extra,mode:b.mode,outcome,loot,played,stars,league,fees,prep,stake,pot,net,rep,beforeLevel,afterLevel,opponent:b.teams[1-side].name,
    scores:[tally.scores[side],tally.scores[1-side]],wins:[tally.wins[side],tally.wins[1-side]]};
  if(!s.cards[YOUTUBE]&&studioTake(b,side)){
    s.cards[YOUTUBE]={topic:SPECIALS[YOUTUBE].topics[0],origin:null,pack:0,
      stamp:new Date().toISOString().slice(0,7),xp:0,skills:[],gear:null};
    s.report.studio=true;
  }
  if(s.alliance){
    const group=s.alliance,week=weekId(Math.floor(Date.now()/1000));
    const before=group.week===week?group.points:0;
    const delta=Math.min(LIMIT-before,contribution(b,side,week));
    group.week=week;group.points=before+delta;
    s.report.teamWork={week,delta,total:group.points};
    if(delta)add('effort',delta);
  }
  if(length>=9)add('marathon');
  if(length===18&&outcome==='win')add('fullwin');
  s.history.unshift({length,mode:b.mode,outcome,wins:s.report.wins,league,tier:stars.tier,net:net+extra});
  s.history.length=Math.min(8,s.history.length);
  s.inbox.push({length,kind:b.mode,tier:stars.tier,league,options:outcome==='win'?shuffled(topicIds,dice).slice(0,3):null});
  s.room=null;
  s.battle=null;
}


// This is the only writer for solo play and the collection. Clients send an
// intent, never a balance, score, rarity, item, opponent or modified save.
export function act(s,a,db,rng=dice){
  upgradeState(s);applyAction(s,a,db,rng);
  awardBadges(s,db);
}
function applyAction(s,a,db,rng){
  check(a && typeof a.type==='string');
  check(!s.room,'Du bist in einem Duellraum.');
  if(s.battle){
    const b=s.battle;
    if(a.type==='finish'){settle(s,b,0);return;}
    if(a.type==='leave'){
      check(!finished(b),'Bitte hole deine Belohnung ab.');
      s.reserve=null;s.battle=null;return;
    }
    check(a.type==='play'&&a.phase===b.phase&&a.round===b.rounds.length,'Der Auftrag hat sich geändert.');
    play(b,0,a.move,rng);
    if(b.consumables)consumeAction(s,a);
    return;
  }
  if(a.type==='rename'){
    check(typeof a.name==='string');
    const name=a.name.normalize('NFC').replace(/[\p{C}<>]/gu,'').trim().replace(/\s+/g,' ');
    check(name.length>=2&&name.length<=24,'Wähle einen Firmennamen mit 2 bis 24 Zeichen.');
    s.company=name;return;
  }
  if(a.type==='starter'){
    check(!s.starter&&isTopic(a.topic));
    drawPack(s,db,'starter',a.topic,rng);return;
  }
  if(a.type==='wish'){
    check(a.id===null||typeof a.id==='string'&&db.people[a.id]&&!s.cards[a.id]);
    if(a.id!==s.wish?.id)s.wish=a.id?{id:a.id,after:s.duels+5}:null;
    return;
  }
  check(s.starter,'Öffne zuerst deinen Starter-Booster.');
  if(a.type==='close'){
    check(s.pack||s.report);
    s.pack=null;s.report=null;return;
  }
  if(a.type==='open'){
    check(s.inbox.length,'Kein Booster übrig.');
    const {kind,options,tier,league,length}=s.inbox[0];
    if(options)check(options.includes(a.topic),'Wähle ein Boosterthema.');
    s.inbox.shift();
    const theme=options?a.topic:null;
    s.report=null;
    drawPack(s,db,kind,theme,rng,tier,league,length);return;
  }
  check(!s.pack&&!s.report,'Schließe zuerst die Kartenansicht.');
  if(a.type==='division'){
    check(Number.isInteger(a.league)&&a.league>=1&&a.league<=companyLevel(s),'Diese Liga ist noch gesperrt.');
    s.division=a.league;return;
  }
  if(a.type==='build'){
    check(upgrades.includes(a.dept));
    const q=quote(s,a.dept);
    check(q.ready,'Diese Ausbaustufe ist noch gesperrt.');
    spend(s,q.cost,'office');
    if(q.branch<0)s.office[a.dept]++;
    else{s.office.research[q.branch]++;s.office.focus=q.branch;}
    for(const id of Object.keys(s.actions)){
      const list=s.kit[ACTIONS[id].kind];
      if(list.length<seats(s.office)&&!list.includes(id))list.push(id);
    }
    return;
  }
  if(a.type==='focus'){
    check(a.index===null||int(a.index,5)&&s.office.research[a.index]>0);
    s.office.focus=a.index;return;
  }
  if(a.type==='buyAction'){
    const p=typeof a.id==='string'&&ACTIONS[a.id];
    check(p&&!s.inbox.length&&(p.single||!s.actions[p.id]));
    spend(s,p.price,p.kind);
    giveAction(s,p.id);
    return;
  }
  if(a.type==='deck'){
    const t=typeof a.id==='string'&&ACTIONS[a.id];
    check(t&&s.actions[a.id]);
    const list=s.kit[t.kind],idx=list.indexOf(t.id);
    if(idx>=0)list.splice(idx,1);
    else if(a.replace!==undefined){
      check(typeof a.replace==='string'&&list.includes(a.replace));
      list[list.indexOf(a.replace)]=t.id;
    }else{
      check(list.length<seats(s.office),'Das Deck ist voll.');
      list.push(t.id);
    }
    return;
  }
  if(a.type==='recycle'){
    check(duplicateJunk(s)>=JUNK_RATE);
    let remaining=JUNK_RATE;
    for(const [id,q] of Object.entries(s.junk)){
      const count=Math.min(remaining,q-1);
      s.junk[id]-=count;remaining-=count;
      if(!remaining)break;
    }
    const unseen=Object.keys(ACTIONS).filter(id=>!s.actions[id]);
    s.stats.recycled=(s.stats.recycled||0)+1;
    s.salvage=unseen.length?giveAction(s,pick(unseen,rng)).id:'training';
    if(!unseen.length)s.training+=3;
    return;
  }
  if(a.type==='emblem'){
    awardBadges(s,db);
    check(a.id===null||typeof a.id==='string'&&s.badges[a.id]===true&&achievements.some(e=>e.id===a.id));
    s.emblem=a.id;return;
  }
  if(a.type==='buyPack'){
    check(isTopic(a.topic)&&!s.inbox.length);
    const tier=a.tier===undefined?0:a.tier;
    check(int(tier,SHOP_PACKS.length-1));
    const price=SHOP_PACKS[tier].price;
    spend(s,price,'pack');
    const afterPayment=s.credits;
    drawPack(s,db,'shop',a.topic,rng,tier);
    // Store only the duplicate credits from this draw, before other rewards.
    const rebate=s.credits-afterPayment;
    if(rebate>0)s.pack.receipt={price,rebate};
    return;
  }
  if(a.type==='buyProduct'){
    check(typeof a.topic==='string'&&GEAR[a.topic]);
    const lv=s.items[a.topic]||0;
    check(lv<GEAR_LIMIT,'Das Produkt hat die höchste Stufe.');
    spend(s,productPrice(a.topic,lv),'product');giveItem(s,a.topic);return;
  }
  if(a.type==='battle'){
    check(!s.inbox.length&&a.mode==='cpu');
    check(a.league===selected(s),'Bitte bestätige die Liga.');
    const length=a.length===undefined?3:a.length;
    check(validLength(length),'Wähle die Anzahl der Aufträge.');
    const own=team(s,db);
    reserve(s,own.league);
    s.battle=battle(a.mode,own,null,rng,s.duels,0,length);return;
  }
  const c=typeof a.id==='string'&&Object.hasOwn(s.cards,a.id)?s.cards[a.id]:null;
  check(c,'Diese Karte gehört dir noch nicht.');
  switch(a.type){
    case 'train':{
      const n=a.n??1;
      check(Number.isInteger(n)&&n>0&&n<=fusion(c).training&&s.training>=n,'Kein Training verfügbar.');
      s.training-=n;s.stats.training=(s.stats.training||0)+n;train(c,10*n);break;
    }
    case 'skill':{
      const k=SKILLS.find(t=>t.id===a.skill);
      check(k&&available(c)>0&&!c.skills.includes(k.id),'Kein Talentpunkt verfügbar.');
      check(k.requires===null||c.skills.includes(SKILLS[k.requires].id),'Schalte zuerst das vorherige Talent frei.');
      c.skills.push(k.id);break;
    }
    case 'respec':
      check(c.skills.length);
      c.skills=[];break;
    case 'equip':
      check(a.topic===null||(typeof a.topic==='string'&&GEAR[a.topic]&&s.items[a.topic]),'Dieses Produkt hast du noch nicht.');
      if(a.topic)for(const card of Object.values(s.cards))if(card.gear===a.topic)card.gear=null;
      c.gear=a.topic;break;
    case 'swap':
      check(int(a.index,3)&&a.index<s.squad.length&&!s.squad.includes(a.id));
      s.squad[a.index]=a.id;break;
    default:throw new RuleError('Unbekannte Aktion.');
  }
}
export function displayState(s){
  const {alliance,...state}=s;
  const team=alliance?{name:alliance.name,code:alliance.code,joined:alliance.joined}:undefined;
  return {...state,alliance:team,battle:displayBattle(s.battle)};
}
