import {test} from 'node:test';
import assert from 'node:assert/strict';
import {act,battle,displayBattle,fresh,play,RuleError,team} from '../mvpgame/engine.js';
import {achievements,projects,metrics,awardBadges,completeProjects,isMvp} from '../mvpgame/public/goals.js';
import {STAFF,boostCost,catalog,duo,energyLeft,fighter,level,odds,points,prizes,signature,strength,topicIds} from '../mvpgame/public/world.js';
import {EVENT,HOST,NETWORK,SPECIALS} from '../mvpgame/public/specials.js';
import {collectorId,edition} from '../mvpgame/public/frames.js';

const profiles=topicIds.flatMap((id,i)=>Array.from({length:12},(_,k)=>({
  id:(i*100+k+1).toString(16).padStart(8,'0')+'-1234-4567-89ab-0123456789ab',name:id+' '+k,
  region:'Test',fields:[id],topics:[id],photo:k>0
})));
const db=catalog({profiles});
const low=()=>0,high=()=>0.99999;
const start=(theme='azure')=>{
 const s=fresh();
 act(s,{type:'starter',topic:theme},db,low);
 act(s,{type:'open'},db,high);
 act(s,{type:'close'},db);
 return s;
};
test('Every starter has the chosen theme, an illustrated MVP and a distinct random bonus',()=>{
 assert.equal(topicIds.length,12);
 for(const topic of topicIds){
   const s=fresh();
   act(s,{type:'starter',topic},db,low);
   assert.equal(s.pack.opened.length,5);assert.equal(s.pack.rare,true);
   assert.equal(s.cards[s.squad[0]].gear,topic);
   assert.equal(s.items[topic],1);assert.equal(s.training,1);
   assert.ok(db.people[s.squad[0]].photo);
   assert.deepEqual(db.people[s.squad[0]].topics,[topic]);
   assert.throws(()=>act(s,{type:'starter',topic},db),RuleError);
   act(s,{type:'open',topic},db,high);
   assert.equal(s.pack.rare,false);assert.notEqual(s.pack.theme,topic);
   assert.equal(s.packs,2);assert.equal(new Set(s.squad).size,4);
   assert.equal(Object.keys(s.cards).filter(isMvp).length,1);
   assert.throws(()=>act(s,{type:'open'},db),RuleError);
   assert.throws(()=>act(s,{type:'buyProduct',topic},db),RuleError);
 }
});
test('Booster rarity is server-assigned and has a hard five-pack backstop',()=>{
 const s=start();
 s.credits=5000;
 assert.equal(odds(s,'shop'),20);assert.equal(odds(s,'cpu'),20);assert.equal(odds(s,'room'),40);
 for(let i=0;i<4;i++){
   act(s,{type:'buyPack',topic:'fabric',rare:true,credits:999999},db,high);
   assert.equal(s.pack.rare,i===3);
   act(s,{type:'close'},db);
 }
 assert.equal(s.pity,0);assert.equal(odds(s,'bonus'),20);
 assert.ok(s.credits<5000);
 assert.equal(s.items.fabric,3);
 assert.throws(()=>act(s,{type:'buyProduct',topic:'fabric'},db),RuleError);
 assert.ok(!Object.keys(s.cards).some(k=>Object.hasOwn(SPECIALS,k)));
});
test('A wish never takes away the winning theme or revives an archived card',()=>{
 const s=start(),id=db.pools.apps[2];
 act(s,{type:'wish',id},db);assert.equal(s.wish.after,5);
 function open(count,db){
   s.inbox.push({kind:'cpu',options:['bi','azure','security']});
   s.duels=count;
   assert.throws(()=>act(s,{type:'open',topic:'apps'},db),RuleError);
   act(s,{type:'open',topic:'bi'},db,low);
   assert.equal(s.pack.theme,'bi');assert.ok(s.pack.rare);
   act(s,{type:'close'},db);
 }
 open(4,db);assert.equal(s.cards[id],undefined);
 open(5,db);assert.equal(s.wish,null);assert.ok(s.stats.wish);
 assert.equal(s.cards[id].topic,'apps');assert.equal(s.cards[id].origin,'bi');
 const retired=db.pools.apps[3],newDB=catalog({profiles:profiles.filter(p=>![id,retired].includes(p.id))});
 act(s,{type:'wish',id:retired},db);
 open(10,newDB);assert.equal(s.cards[retired],undefined);
 act(s,{type:'train',id},newDB);
 assert.equal(fighter(newDB,s,id).lv,2);
 assert.equal(s.cards[id].title,db.people[id].name);
 assert.ok(s.badges['vintage-1']);assert.ok(!newDB.pools.apps.includes(id));
});
test('Training, dependencies, holo, reallocation and product transfers obey limits',()=>{
 const s=start(),id=s.squad[0],other=s.squad[1];
 const F=()=>fighter(db,s,id);
 assert.equal(strength(F(),'azure'),6+3+3);
 assert.throws(()=>act(s,{type:'skill',id,skill:'wissen'},db),RuleError);
 act(s,{type:'train',id},db);assert.equal(F().lv,2);
 assert.throws(()=>act(s,{type:'skill',id,skill:'leitung'},db),RuleError);
 act(s,{type:'skill',id,skill:'wissen'},db);
 assert.equal(strength(F(),'azure'),14);
 s.training=10;for(let i=0;i<9;i++)act(s,{type:'train',id},db);
 assert.equal(level(s.cards[id].xp),5);
 assert.throws(()=>act(s,{type:'train',id},db),RuleError);
 for(const skill of ['leitung','tuning','stack'])act(s,{type:'skill',id,skill},db);
 assert.throws(()=>act(s,{type:'skill',id,skill:'spar'},db),RuleError);
 assert.equal(strength(F(),'azure'),19);
 act(s,{type:'respec',id},db);assert.deepEqual(F().skills,[]);
 for(const skill of ['spar','turbo'])act(s,{type:'skill',id,skill},db);
 assert.equal(boostCost(F(),0),0);assert.equal(boostCost(F(),3),2);
 assert.equal(points(F(),null,3).talent,2);
 act(s,{type:'equip',topic:'azure',id:other},db);
 assert.equal(F().gear,null);assert.equal(s.cards[other].gear,'azure');
 assert.throws(()=>act(s,{type:'buyProduct',topic:'azure'},db),RuleError);
 act(s,{type:'buyProduct',topic:'apps'},db);assert.equal(s.credits,20);
 assert.throws(()=>act(s,{type:'swap',id,index:1},db),RuleError);
 assert.throws(()=>act(s,{type:'train',id:'__proto__'},db),RuleError);
 assert.throws(()=>act(s,{type:'emblem',id:'wins-500'},db),RuleError);
 act(s,{type:'emblem',id:'packs-1'},db);
 assert.equal(team(s,db).emblem,'packs-1');
 act(s,{type:'emblem',id:null},db);assert.equal(s.emblem,null);
});
test('Energy cannot be overspent, moves stay private, tactics form a strict cycle',()=>{
 const s=start(),a=team(s,db),b=battle('local',a,null,low);
 for(let i=0;i<3;i++){
  assert.ok(duo(i,(i+1)%3));assert.ok(!duo(i,i));assert.ok(!duo(i,(i+2)%3));
 }
 const m={slot:0,boost:3,tactic:0};
 for(const move of [{...m,boost:-1},{...m,slot:4},{...m,tactic:3},{...m,boost:2.5}])assert.throws(()=>play(b,0,move),RuleError);
 play(b,0,m);
 assert.equal(displayBattle(b).handover,true);
 assert.equal(displayBattle(b,1).pending,undefined);
 assert.throws(()=>play(b,0,m),RuleError);
 play(b,1,{...m,tactic:1});
 assert.equal(b.rounds[0].winner,0);
 assert.equal(b.rounds[0].total[0]-b.rounds[0].total[1],3);
 assert.equal(energyLeft(b,0),2);
 assert.throws(()=>play(b,0,{...m,boost:0}),RuleError);
 assert.throws(()=>play(b,0,{...m,slot:1}),RuleError);
 assert.equal(new Set(b.tasks).size,3);
 for(const outcome of ['win','draw','loss'])for(const kind of ['local','room']){
   for(const key of ['credits','xp'])assert.equal(prizes(kind,outcome)[key],3*prizes('cpu',outcome)[key]);
 }
});
test('365 unique projects, all possible pairs and triples, 512 unique milestones',()=>{
 assert.equal(projects.length,365);assert.equal(new Set(projects.map(p=>p.id)).size,365);
 assert.equal(achievements.length,512);assert.equal(new Set(achievements.map(a=>a.id)).size,512);
 for(const [kind,count] of [['pair',66],['triple',220]]){
   const keys=projects.filter(p=>p.kind===kind).map(p=>p.topics.slice().sort().join());
   assert.equal(new Set(keys).size,count);
 }
 const s=start(),cards=['azure','bi','fabric'].map((origin,i)=>({pack:i+1,origin,gear:origin}));
 const b={mode:'cpu',rounds:[1,2,2].map(n=>({winner:0,cost:[n,n],details:[{taktik:3,fach:3}]}))};
 s.duels=1;
 const done=completeProjects(s,cards,true,b,0);
 for(const id of ['azure-fabric','tech3','champion','finish:fabric','tool:bi','grand365'])assert.ok(done.includes(id),id);
 assert.ok(!done.includes('rival:bi'));assert.equal(metrics(s,db).trios,1);
 assert.deepEqual(completeProjects(s,cards,true,b,0),[]);
 b.mode='room';assert.ok(completeProjects(s,cards,true,b,0).includes('rival:bi'));
 assert.deepEqual(completeProjects(start(),cards.map(c=>({...c,pack:1})),true,b,0),[]);
 const empty=start();b.rounds[2].cost[0]=1;
 assert.ok(!completeProjects(empty,cards,true,b,0).includes('grand365'));
 empty.founded='2027-01';awardBadges(empty,db);assert.ok(empty.badges['pioneer-1']);
});
test('Specials have different frames, stable IDs and conditional bonuses',()=>{
 const s=start(),b=battle('local',team(s,db),null,low);
 const bonus=id=>signature(b,0,{id});
 assert.equal(bonus(HOST),2);assert.equal(bonus(NETWORK),0);assert.equal(bonus(EVENT),0);
 for(let n=0;n<2;n++)for(const side of [0,1])play(b,side,{slot:n,boost:0,tactic:1});
 assert.equal(bonus(EVENT),2);assert.equal(bonus(HOST),0);assert.equal(bonus(NETWORK),2);
 const items=[...Object.values(STAFF),...Object.values(SPECIALS)];
 assert.equal(new Set(items.map(collectorId)).size,items.length);
 assert.notEqual(edition(SPECIALS[EVENT]),edition(SPECIALS[NETWORK]));
});
test('Long-run solo economy never runs out of duels, gives one booster per match, blocks duplicate payouts',()=>{
 const s=start();
 let seed=5;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const run=(type,body={})=>act(s,{type,...body},db,random);
 for(let i=0;i<120;i++){
   const coins=s.credits;
   run('battle',{mode:'cpu'});
   assert.throws(()=>run('finish'),RuleError);
   for(let round=0;round<3;round++)run('play',{round,move:{slot:round,boost:[2,2,1][round],tactic:(round+i)%3}});
   run('finish');
   assert.equal(s.duels,i+1);assert.ok(s.credits>coins);
   assert.equal(s.inbox.length,1);assert.ok(s.report.played.length===3);
   assert.throws(()=>run('finish'),RuleError);
   run('open',{topic:s.inbox[0].options?.[0]});
   run('close');
   assert.equal(s.packs,i+3);assert.ok(s.pity<5);
 }
 assert.ok(s.badges['duels-100']);assert.ok(s.wins>0&&s.wins<s.duels);
});

test('Veteran CPU rivals can spend four visible talent points and never exceed their level',()=>{
 const s=start();
 const rookie=battle('cpu',team(s,db),null,low,0);
 assert.ok(rookie.teams[1].cards.every(f=>f.skills.length<3));
 for(const [i,topic] of ['apps','ai','data','fabric'].entries()){
  const id=db.pools[topic][0];s.squad[i]=id;
  s.cards[id]={topic,origin:topic,xp:100,skills:['tuning','stack','wissen','leitung'],gear:topic};
  s.items[topic]=3;
 }
 const a=team(s,db);
 for(const [n,count] of [[0,2],[10,3],[20,4],[1000,4]]){
  const cpu=battle('cpu',a,null,high,n).teams[1];
  for(const f of cpu.cards){
    assert.equal(f.skills.length,count);
    assert.ok(f.skills.length<f.lv);
    assert.deepEqual(f.skills,['tuning','stack','wissen','leitung'].slice(0,count));
  }
 }
});
