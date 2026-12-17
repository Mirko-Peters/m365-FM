import test from 'node:test';
import assert from 'node:assert/strict';
import {act,battle,play,fresh,RuleError,settle,team} from '../mvpgame/engine.js';
import {proof} from '../mvpgame/rewards.js';
import {printInfo} from '../mvpgame/prints.js';
import {catalog,topicIds} from '../mvpgame/public/world.js';
import {roleOf,studioTake} from '../mvpgame/public/meeting.js';
import {resolveRound} from '../mvpgame/public/tactics.js';
import {SPECIALS,YOUTUBE,proofCards,showQuest} from '../mvpgame/public/specials.js';
import {achievements,awardBadges} from '../mvpgame/public/goals.js';
import {LANGS} from '../mvpgame/public/lang.js';
import {entry,features,inventory} from '../mvpgame/public/catalog.js';
const db=catalog({profiles:topicIds.map((id,i)=>({
 id:(i+1).toString(16).padStart(8,'0')+'-1234-4567-89ab-0123456789ab',name:id,fields:[id],topics:[id],photo:true
}))});
const rng=()=>.91;
function setup(topic='azure'){
 const s=fresh();
 for(const type of ['starter','open','close'])act(s,{type,...(type==='starter'?{topic}:{})},db,rng);
 return s;
}
const battleFor=(a,b,length=3)=>battle('room',team(a,db),team(b,db),rng,0,0,length);
const move=(slot,pitch=false,extra={})=>({slot,pitch,tactic:1,boost:0,item:null,block:null,...extra});
function turn(b,left,right){
 for(const phase of ['hero','item','block']){
  assert.equal(phase,b.phase);
  play(b,0,left,rng);play(b,1,right,rng);
 }
}
test('Every starter has the support and pitch combination. Server awards the card on completion, even after losing',()=>{
 for(const topic of topicIds){
  const s=setup(topic);
  assert.equal(roleOf(s.squad[2]),'support');assert.equal(roleOf(s.squad[1]),'pitch');
  assert.equal(s.cards[YOUTUBE],undefined);
  const a=setup(topic),b=battleFor(a,s);
  const op=(n,pitch)=>move(n,pitch,{tactic:0,boost:1});
  turn(b,op(0,true),move(2));
  turn(b,op(1,false),move(1,true));
  assert.equal(studioTake(b,1),true);
  assert.throws(()=>settle(s,b,1),RuleError);assert.equal(s.cards[YOUTUBE],undefined);
  turn(b,op(3,false),move(3));
  assert.equal(studioTake(b,0),false);
  settle(s,b,1);settle(a,b,0);
  awardBadges(s,db);awardBadges(a,db);
  assert.equal(s.report.outcome,'loss');assert.equal(s.report.studio,true);
  assert.equal(s.cards[YOUTUBE].pack,0);assert.equal(s.cards[YOUTUBE].origin,null);
  assert.equal(s.badges['studio-1'],true);assert.ok(!a.badges['studio-1']&&!a.cards[YOUTUBE]);
  assert.equal(s.inbox.length,1);
 }
});
test('Settlement is idempotent for the studio prize and preserves training and equipment on repeat wins',()=>{
 const s=setup(),a=setup();
 for(let n=0;n<2;n++){
  const b=battleFor(s,a);
  turn(b,move(2),move(1));turn(b,move(1,true),move(2));turn(b,move(0),move(0));
  settle(s,b,0);
  if(!n){
    assert.ok(s.report.studio);s.cards[YOUTUBE].xp=47;s.cards[YOUTUBE].gear='azure';
  }else{
    assert.ok(!s.report.studio);
    assert.equal(s.cards[YOUTUBE].xp,47);assert.equal(s.cards[YOUTUBE].gear,'azure');
  }
  for(const type of ['open','close'])act(s,{type,topic:s.inbox[0]?.options?.[0]},db,rng);
 }
});
test('No unlock from a muted exit, passing item alone, a skipped contract, the other player or an abandoned duel',()=>{
 const s=setup(),b=battleFor(s,setup());
 const support=move(2),pitch=move(1,true),plain=move(3);
 for(const [first,other,skip] of [
   [support,move(1,false,{block:'block-azure-15'}),false],
   [move(1,false,{item:'item-azure-15'}),plain,false],
   [support,plain,true]
 ]){
  const g=structuredClone(b);
  g.rounds.push(resolveRound(g,[first,other]));
  if(skip)g.rounds.push(resolveRound(g,[move(1),move(2)]));
  g.rounds.push(resolveRound(g,[first.slot===1||skip?move(3,true):pitch,support]));
  assert.equal(studioTake(g,0),false);
 }
 turn(b,support,plain);turn(b,pitch,move(1));
 s.battle=b;act(s,{type:'leave',studio:true},db);
 assert.ok(!s.cards[YOUTUBE]&&!s.badges['studio-1']);
});
test('One-time CPU settlement can be earned entirely by normal legal play with no proof, click or provider data',async()=>{
 const s=setup();
 act(s,{type:'battle',mode:'cpu',length:3,league:1},db,rng);
 for(const slot of [2,1,3])for(const phase of ['hero','item','block']){
   act(s,{type:'play',phase,round:s.battle.rounds.length,move:move(slot,slot===1)},db,rng);
 }
 act(s,{type:'finish'},db,rng);
 assert.ok(s.report.studio&&s.cards[YOUTUBE]&&s.badges['studio-1']);
 assert.throws(()=>act(s,{type:'finish'},db),RuleError);
 assert.deepEqual(proofCards(YOUTUBE),[]);
 for(const type of ['matchFollower','requestProof','grantProof','redeemProof']){
   await assert.rejects(proof({},{member:{id:5},state:setup(),admin:true},{type,special:YOUTUBE},db),RuleError);
 }
});
test('A handoff can cross hands. Replay adds three exactly one contract after the owner’s pitch',()=>{
 const a=setup(),b=setup();
 a.squad[3]=YOUTUBE;
 a.cards[YOUTUBE]={topic:'m365',origin:null,pack:0,xp:0,skills:[],gear:null};
 const g=battleFor(a,b,5);
 turn(g,move(3),move(1,true));
 turn(g,move(1),move(0));
 turn(g,move(2),move(2));
 turn(g,move(1,true),move(3));
 turn(g,move(3),move(1));
 assert.equal(studioTake(g,0),true);
 assert.equal(g.rounds[0].details[0].special,0);
 assert.equal(g.rounds.at(-1).details[0].special,3);
 const h=battleFor(a,b);
 turn(h,move(1,true),move(1));
 turn(h,move(2),move(0,true));
 turn(h,move(3),move(2));
 assert.equal(h.rounds[2].details[0].special,0);
});
test('Only this fictional studio card is public, localized and links to the requested YouTube channel',async()=>{
 const x=SPECIALS[YOUTUBE];
 assert.deepEqual(inventory.filter(k=>SPECIALS[k]),[YOUTUBE]);
 assert.ok(features.includes(YOUTUBE));assert.equal(achievements.at(-1).id,'studio-1');
 for(const l of Object.keys(LANGS)){
   const words=l==='de'?{}:(await import('../mvpgame/public/locales/'+l+'.js')).default;
   const tr=s=>words[s]||s;
   const card=printInfo(db,YOUTUBE,tr);
   assert.equal(card.frame,'replay');assert.equal(card.personal,false);assert.equal(card.cta,'#youtube');
   assert.equal(card.channel,'https://www.youtube.com/@m365-show');
   assert.ok(card.face.includes('pic studio')&&card.face.includes('REC · 001'));
   assert.equal(card.info,tr(showQuest));assert.equal(entry(YOUTUBE,tr).name,card.name);
   if(l!=='de')for(const s of [x.power,x.hint,showQuest,...['Klappe, die Erste!','Captain Replay gesammelt']])assert.ok(words[s],l+' / '+s);
 }
});
