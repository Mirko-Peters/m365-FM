import {
 T,topicIds,signature,STAFF,SKILLS,level,available,lookup,fighter,strength,points,energyLeft,boostCost,
 hasPlayed,duo,result,prizes,odds,TICKET,PRODUCT_PRICE,MAX_XP,BOTS,squadSize
} from './public/world.js';

import {completeProjects,awardBadges,recordMilestones,achievements} from './public/goals.js';
export class RuleError extends Error {}
export function check(value,message='Dieser Zug ist nicht möglich.'){
  if(!value)throw new RuleError(message);
}
const isTopic=t=>typeof t==='string'&&Object.hasOwn(T,t);
const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
export function dice(){
  return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
}
const pick=(arr,rng)=>arr[Math.floor(rng()*arr.length)];
function shuffled(arr,rng){
  const copy=arr.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
export function fresh(){
  return {version:1,company:'Pixel Consulting',starter:null,cards:{},items:{},squad:[],
   founded:null,emblem:null,projects:{},badges:{},stats:{},packs:0,pity:0,credits:120,training:0,inbox:[],pack:null,battle:null,room:null,
   report:null,wins:0,draws:0,duels:0,human:0,streak:0,best:0,wish:null,history:[]};
}
function spend(s,price){
  check(Number.isInteger(price)&&s.credits>=price,'Dir fehlen noch Credits. Spiele ein Duell.');
  s.credits-=price;
}
function train(c,xp){
  const before=level(c.xp);
  c.xp=Math.min(MAX_XP,c.xp+xp);
  return level(c.xp)-before;
}
function giveItem(s,topic){
  const old=s.items[topic]||0;
  if(old>=3){s.credits+=30;return {type:'item',id:topic,note:'+30 Credits'};}
  s.items[topic]=old+1;
  return {type:'item',id:topic,note:old?'Upgrade · Stufe '+(old+1):'Neu'};
}
function recruit(s,id,topic,theme,person){
  const old=s.cards[id];
  if(old){
    if(old.xp===MAX_XP){s.credits+=25;return {type:'hero',id,note:'+25 Credits'};}
    const xp=Math.min(10,MAX_XP-old.xp);
    const up=train(old,xp);
    return {type:'hero',id,note:up?'Stufe '+level(old.xp)+' ↑':'+'+xp+' EP'};
  }
  s.cards[id]={topic,origin:theme,pack:s.packs+1,stamp:new Date().toISOString().slice(0,7),
    ...(person?{title:person.name}:{}),xp:0,skills:[],gear:null};
  return {type:'hero',id,note:'Neu'};
}
function drawPack(s,db,kind,theme,rng){
  const isStart=kind==='starter',free=kind==='bonus';
  const chance=odds(s,kind);
  const rare=chance===100||rng()*100<chance;
  const wish=s.wish&&db.people[s.wish.id];
  const target=rare&&wish&&s.wish.after<=s.duels&&['room','local','cpu'].includes(kind)?wish:null;
  if(!isTopic(theme))theme=pick(topicIds.filter(t=>!free||t!==s.starter),rng);
  check(isTopic(theme)&&db.pools[theme].length,'Dieses Thema ist noch nicht verfügbar.');
  let mvp;
  if(rare){
    // Avoid duplicates while that theme still contains new profiles.
    const all=db.pools[theme], newOnes=all.filter(id=>!s.cards[id]);
    const pool=newOnes.length?newOnes:all;
    const portraits=isStart?pool.filter(id=>db.people[id].photo):[];
    mvp=target?.id||pick(portraits.length?portraits:pool,rng);
    if(mvp===s.wish?.id){s.stats.wish=1;s.wish=null;}
  }
  const first='h-'+theme, second='p-'+theme;
  const extra=pick(Object.keys(STAFF).filter(id=>id!==first&&id!==second),rng);
  const opened=[recruit(s,first,theme,theme),recruit(s,second,theme,theme),giveItem(s,theme),
      {type:'training',id:'training',note:'+1 Training'},
      mvp?recruit(s,mvp,target&&!target.topics.includes(theme)?target.topics[0]:theme,theme,db.people[mvp]):recruit(s,extra,STAFF[extra].topics[0],theme)];
  s.training++;
  s.packs++;
  s.pity=rare?0:s.pity+1;
  if(isStart){
    s.founded=new Date().toISOString().slice(0,7);s.starter=theme;
    s.squad=[mvp,first,second];
    s.cards[mvp].gear=theme;
    s.inbox.push({kind:'bonus'});
  }
  if(free){
    const select=[mvp,first,second,extra].find(id=>id&&s.cards[id]&&!s.squad.includes(id));
    s.squad.push(select);
    if(!Object.values(s.cards).some(c=>c.gear===theme))s.cards[select].gear=theme;
  }
  s.pack={kind,theme,opened,rare,chance};
}
export function team(s,db){
  check(s.squad.length===squadSize&&new Set(s.squad).size===squadSize,'Dein Team braucht vier verschiedene Karten.');
  return {name:s.company,emblem:s.emblem||null,cards:s.squad.map(id=>fighter(db,s,id))};
}
function aiTeam(a,rng,n){
  const avg=Math.round(a.cards.reduce((v,c)=>v+strength(c,null),0)/4);
  const all=shuffled(Object.keys(STAFF),rng);
  const cards=all.slice(0,4).map((id,i)=>{
    const t=STAFF[id].topics[0],base=id.startsWith('h-')?5:4;
    const extra=Math.max(0,avg-base-1+(i===0?1:0)+(n<2?-1:0));
    const grade=Math.min(3,Math.max(0,extra-1));
    const skills=extra>4?['tuning','stack']:extra===4?['tuning']:[];
    // Experienced teams can field four fully developed cards. Give their
    // rivals the same two legal expertise talents, without changing the
    // introduction, inspecting a move or adding hidden score multipliers.
    if(n>=10&&avg>=13)skills.push('wissen');
    if(n>=20&&avg>=14)skills.push('leitung');
    return {id,topic:t,topics:[t],lv:extra>=6?5:Math.min(4,skills.length+1),skills,
        gear:grade?t:null,grade,base};
  });
  return {name:BOTS[n%3],cards};
}
export function battle(mode,a,b,rng=dice,n=0){
  if(mode==='cpu')b=aiTeam(a,rng,n);
  if(mode==='local')b={name:'Gast Consulting',cards:structuredClone(a.cards)};
  const themes=t=>[...new Set(t.cards.flatMap(c=>c.topics))];
  const own=themes(a),other=themes(b);
  const one=pick(own,rng),two=pick(other.filter(t=>t!==one),rng)||pick(topicIds.filter(t=>t!==one),rng);
  const rest=[...new Set([...own,...other])].filter(t=>t!==one&&t!==two);
  const third=pick(rest.length?rest:topicIds.filter(t=>t!==one&&t!==two),rng);
  const tasks=mode==='cpu'?[one,two,third]:shuffled([one,two,third],rng);
  return {mode,teams:[a,b],tasks,art:n%3,rounds:[],pending:[null,null]};
}
export function validateMove(b,i,m){
  check(b&&b.teams.length===2&&b.rounds.length<3&&!b.pending[i],'Du hast bereits gespielt.');
  check(int(m?.slot,3)&&int(m.tactic,2)&&int(m.boost,3));
  check(!hasPlayed(b,i,m.slot),'Diese Karte war schon im Einsatz.');
  const c=b.teams[i].cards[m.slot];
  check(c&&boostCost(c,m.boost)<=energyLeft(b,i),'Nicht genug Energie.');
  return {slot:m.slot,tactic:m.tactic,boost:m.boost};
}
function cpuMove(b,rng){
  // The opponent only sees resolved rounds and the public contract schedule.
  const available=b.teams[1].cards.map((_,i)=>i).filter(i=>!hasPlayed(b,1,i));
  const n=b.rounds.length,task=b.tasks[n],energy=energyLeft(b,1);
  const boost=n===2?Math.min(3,energy):Math.min(energy,Math.max(0,Math.round(energy/(3-n)+rng()*2-1)));
  const choices=available.map(slot=>{
    const f=b.teams[1].cards[slot];
    const reserve=b.tasks.slice(n+1).some(t=>f.topics.includes(t))?1.7:0;
    return {slot,priority:strength(f,task,boost)-reserve+rng()*2.2};
  }).sort((a,b)=>b.priority-a.priority);
  const previous=b.rounds.at(-1)?.moves[0].tactic;
  const tactic=previous!==undefined&&rng()<.28?(previous+2)%3:Math.floor(rng()*3);
  return {slot:choices[0].slot,tactic,boost};
}
export function play(b,i,move,rng=dice){
  const outgoing=validateMove(b,i,move);
  if(b.mode==='cpu') b.pending[1]=validateMove(b,1,cpuMove(b,rng));
  b.pending[i]=outgoing;
  if(!b.pending.every(Boolean))return;
  const moves=b.pending,task=b.tasks[b.rounds.length],total=[],cost=[],details=[];
  for(const [j,m] of moves.entries()){
    const f=b.teams[j].cards[m.slot];
    const bonus=duo(m.tactic,moves[1-j].tactic)?3:0;
    const p={...points(f,task,m.boost),taktik:bonus,special:signature(b,j,f)};
    details.push(p);
    total.push(strength(f,task,m.boost)+bonus+p.special);
    cost.push(boostCost(f,m.boost));
  }
  b.rounds.push({moves,task,total,cost,details,winner:total[0]===total[1]?-1:total[0]>total[1]?0:1});
  b.pending=[null,null];
}
export function settle(s,b,side){
  check(b.rounds.length===3,'Das Duell läuft noch.');
  const tally=result(b);
  const outcome=tally.winner===-1?'draw':tally.winner===side?'win':'loss';
  const loot=prizes(b.mode,outcome);
  const played=b.rounds.map(r=>{
    const id=b.teams[side].cards[r.moves[side].slot].id;
    const c=s.cards[id],before=c.xp;
    const up=train(c,loot.xp);
    return {id,up,delta:c.xp-before};
  });
  s.credits+=loot.credits;
  s.duels++;
  if(b.mode!=='cpu')s.human++;
  if(outcome==='win'){s.wins++;s.streak++;}
  else {if(outcome==='draw')s.draws++;s.streak=0;}
  s.best=Math.max(s.best,s.streak);
  if(tally.wins[side]===3)s.stats.perfect=(s.stats.perfect||0)+1;
  for(const r of b.rounds){
    const c=b.teams[side].cards[r.moves[side].slot],stat='use-'+c.origin;
    if(c.origin)s.stats[stat]=(s.stats[stat]||0)+1;
    if(r.details[side].taktik)s.stats.counters=(s.stats.counters||0)+1;
  }
  recordMilestones(s,b,side,outcome==='win');
  const done=completeProjects(s,played.map(p=>s.cards[p.id]),outcome==='win',b,side);
  const extra=done.length*30;
  s.credits+=extra;
  s.report={done,extra,mode:b.mode,outcome,loot,played,opponent:b.teams[1-side].name,
    scores:[tally.scores[side],tally.scores[1-side]],wins:[tally.wins[side],tally.wins[1-side]]};
  s.history.unshift({mode:b.mode,outcome,wins:s.report.wins});
  s.history.length=Math.min(8,s.history.length);
  s.inbox.push({kind:b.mode,options:outcome==='win'?shuffled(topicIds,dice).slice(0,3):null});
  s.room=null;
  s.battle=null;
}


// This is the only writer for solo play and the collection. Clients send an
// intent, never a balance, score, rarity, item, opponent or modified save.
export function act(s,a,db,rng=dice){
  applyAction(s,a,db,rng);
  awardBadges(s,db);
}
function applyAction(s,a,db,rng){
  check(a && typeof a.type==='string');
  check(!s.room,'Du bist in einem Duellraum.');
  if(s.battle){
    const b=s.battle;
    if(a.type==='finish'){settle(s,b,0);return;}
    if(a.type==='leave'){
      check(b.rounds.length<3,'Bitte hole deine Belohnung ab.');
      s.battle=null;return;
    }
    check(a.type==='play'&&a.round===b.rounds.length,'Der Auftrag hat sich geändert.');
    play(b,b.pending[0]?1:0,a.move,rng);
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
    const {kind,options}=s.inbox[0];
    if(options)check(options.includes(a.topic),'Wähle ein Boosterthema.');
    s.inbox.shift();
    const theme=options?a.topic:null;
    s.report=null;
    drawPack(s,db,kind,theme,rng);return;
  }
  check(!s.pack&&!s.report,'Schließe zuerst die Kartenansicht.');
  if(a.type==='emblem'){
    awardBadges(s,db);
    check(a.id===null||typeof a.id==='string'&&s.badges[a.id]===true&&achievements.some(e=>e.id===a.id));
    s.emblem=a.id;return;
  }
  if(a.type==='buyPack'){
    check(isTopic(a.topic)&&!s.inbox.length);
    spend(s,TICKET);drawPack(s,db,'shop',a.topic,rng);return;
  }
  if(a.type==='buyProduct'){
    check(isTopic(a.topic));
    const lv=s.items[a.topic]||0;
    check(lv<3,'Das Produkt hat die höchste Stufe.');
    spend(s,PRODUCT_PRICE[lv]);giveItem(s,a.topic);return;
  }
  if(a.type==='battle'){
    check(!s.inbox.length&&a.mode==='cpu');
    s.battle=battle(a.mode,team(s,db),null,rng,s.duels);return;
  }
  const c=typeof a.id==='string'&&Object.hasOwn(s.cards,a.id)?s.cards[a.id]:null;
  check(c,'Diese Karte gehört dir noch nicht.');
  switch(a.type){
    case 'train':
      check(c.xp<MAX_XP&&s.training>0,'Kein Training verfügbar.');
      s.training--;s.stats.training=(s.stats.training||0)+1;train(c,10);break;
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
      check(a.topic===null||(isTopic(a.topic)&&s.items[a.topic]),'Dieses Produkt hast du noch nicht.');
      if(a.topic)for(const card of Object.values(s.cards))if(card.gear===a.topic)card.gear=null;
      c.gear=a.topic;break;
    case 'swap':
      check(int(a.index,3)&&a.index<s.squad.length&&!s.squad.includes(a.id));
      s.squad[a.index]=a.id;break;
    default:throw new RuleError('Unbekannte Aktion.');
  }
}
export function displayBattle(b,side=0){
  if(!b)return null;
  const {pending,...rest}=b;
  // No early disclosure, including on reload or reconnect.
  return {...rest,side,locked:!!pending[side],handover:b.mode==='local'&&!!pending[0]};
}
export function displayState(s){
  return {...s,battle:displayBattle(s.battle)};
}
