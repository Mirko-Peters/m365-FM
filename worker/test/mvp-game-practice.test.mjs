import test from 'node:test';
import assert from 'node:assert/strict';
import {practiceTable,playPractice,practiceMarks,suggestion} from '../mvpgame/public/practice.js';
import {check,RuleError} from '../mvpgame/rules.js';
import {play} from '../mvpgame/duel.js';
import {result,catalog,topicIds,STAFF,energyLeft,hasPlayed} from '../mvpgame/public/world.js';
import {ACTIONS,actionSpent,expense} from '../mvpgame/public/tactics.js';
import {canPitch} from '../mvpgame/public/meeting.js';
import {finished} from '../mvpgame/public/format.js';
import {coach,practiceScore} from '../mvpgame/public/coach.js';
import {LANGS} from '../mvpgame/public/lang.js';
import {field} from '../mvpgame/public/screens.js';
import {act,fresh,settle} from '../mvpgame/engine.js';
import {YOUTUBE} from '../mvpgame/public/specials.js';
import {readFileSync} from 'node:fs';
const practice=()=>practiceTable('Test');
test('A complete guided lesson plays like the same locked moves at the multiplayer table',()=>{
 const s=practice(),b=s.battle;
 const ordinary=structuredClone(b);
 ordinary.mode='room';
 const ui={lastRound:null,slot:null,boost:0,item:null,block:null,tactic:0};
 for(let i=0;i<9;i++){
   const before=structuredClone(b),{move}=suggestion(b);
   assert.deepEqual(b,before);
   assert.ok(coach(b,ui).includes((i+1)+' / 9'));
   assert.ok(field({s,db:{},ui}).includes('phase-'+b.phase));
   playPractice(b,move);
   const other=(b.phase==='hero'?b.rounds.at(-1).moves:b.picks)[1];
   play(ordinary,0,move);
   play(ordinary,1,other);
   assert.deepEqual(ordinary.rounds,b.rounds);
   assert.deepEqual(ordinary.picks,b.picks);
 }
 assert.equal(finished(b),true);
 assert.deepEqual(result(b).wins,[2,1]);
 assert.equal(b.rounds[1].details[0].handoff,2);
 assert.equal(b.rounds[1].details[0].pitch,4);
 assert.equal(b.rounds[2].details[0].hardware,1);
 assert.equal(b.rounds[2].details[1].loss,-3);
 assert.deepEqual(practiceMarks(b).map(x=>x[2]),[true,true,true,true]);
 assert.ok(!s.cards[YOUTUBE]&&!s.report&&!s.badges);
 assert.ok(practiceScore({s,db:{},data:{state:{starter:null}}}).includes('Themenbooster'));
 assert.throws(()=>playPractice(b,{slot:3,tactic:0}),RuleError);
 assert.throws(()=>suggestion(b),RuleError);
});
test('Practice cannot spend, claim, or share state between games',()=>{
 const a=practice(),b=practice(),raw=structuredClone(b);
 for(const f of a.battle.teams.flatMap(t=>t.cards))assert.ok(Object.hasOwn(STAFF,f.id));
 a.battle.teams[0].cards[0].topics.push('dev');
 a.battle.teams[0].copies['item-bi-14']=9;
 assert.deepEqual(b,raw);
 assert.deepEqual(practice(),raw);
 assert.throws(()=>playPractice({...b.battle,mode:'room'},{slot:1,tactic:1}),RuleError);
 assert.throws(()=>playPractice(b.battle,{slot:5,tactic:1}),RuleError);
 playPractice(b.battle,{slot:2,tactic:1});
 assert.throws(()=>playPractice(b.battle,{item:'item-bi-8',boost:0}),RuleError);
 assert.throws(()=>playPractice(b.battle,{item:null,boost:4}),RuleError);
 assert.deepEqual(b.battle.pending,[null,null]);
 assert.throws(()=>check(false),RuleError);
 const code=readFileSync(new URL('../mvpgame/public/practice.js',import.meta.url),'utf8');
 assert.doesNotMatch(code,/fetch\(|localStorage|sessionStorage|document\.|\/api\/|setTimeout/);
 const auth=readFileSync(new URL('../mvpgame/public/app.js',import.meta.url),'utf8');
 assert.match(auth,/if\(trial\|\|busy\)return;/);
 assert.match(auth,/if\(data.loginRequired.*return;/);
});
test('Tips stay legal after unscripted cards, premature pitches, low energy and used blocks',()=>{
 let seed=365;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pick=xs=>xs[Math.floor(rand()*xs.length)];
 const states=new Set();
 for(let game=0;game<750;game++){
   const b=practice().battle;
   for(let p=0;p<9;p++){
     const hint=suggestion(b);
     const test=structuredClone(b);
     playPractice(test,hint.move);
     let move;
     if(b.phase==='hero'){
       const slot=pick([0,1,2,3].filter(n=>!hasPlayed(b,0,n)));
       move={slot,tactic:pick([0,1,2]),pitch:canPitch(b,0,b.teams[0].cards[slot])&&rand()<.6};
     }else{
       const f=b.teams[0].cards[b.picks[0].slot];
       const choices=[null,...b.teams[0].kit[b.phase]].filter(k=>!k||ACTIONS[k]&&!actionSpent(b,0,k)).flatMap(k=>
        b.phase==='item'?[0,1,2,3].map(boost=>({item:k,boost})):[{block:k}]);
       move=pick(choices.filter(m=>expense(f,{...b.picks[0],...m})<=energyLeft(b,0)));
     }
     playPractice(b,move);
     states.add(b.phase+energyLeft(b,0));
     assert.ok(energyLeft(b,0)>=0&&energyLeft(b,1)>=0);
   }
   assert.equal(finished(b),true);
 }
 assert.ok(states.has('hero0')&&states.has('item5'));
});
test('The company API rejects practice starts and cannot settle a finished loaner deck',()=>{
 const db=catalog({profiles:topicIds.map((topic,i)=>({
   id:(i+1).toString(16).padStart(8,'0')+'-1234-4567-89ab-0123456789ab',name:topic,fields:[topic],topics:[topic],photo:true
 }))});
 const s=fresh();
 for(const type of ['starter','open','close'])act(s,{type,...(type==='starter'?{topic:'azure'}:{})},db,()=>.91);
 const before=structuredClone(s);
 const b=practice().battle;
 for(let i=0;i<9;i++)playPractice(b,suggestion(b).move);
 assert.throws(()=>act(s,{type:'battle',mode:'practice',league:1,length:3},db),RuleError);
 assert.throws(()=>act(s,{type:'finish',battle:b},db),RuleError);
 assert.throws(()=>settle(s,b,0),RuleError);
 assert.deepEqual(s,before);
});
test('Every tip, the loaner notice, and the score summary are translated',async()=>{
 const labels=new Set(['Leihdeck · Keine Kosten oder Belohnungen','Probeduell','Tipp übernehmen','Ausgewählt','Erneut üben',
 'Die Kombi sitzt! Im regulären Duell kannst du damit die Karte verdienen.',
 'Spiele zuerst Support und dann den großen Pitch mit einer anderen Karte.']);
 const b=practice().battle;
 for(let i=0;i<9;i++){
   const {move,text,extra}=suggestion(b);
   labels.add(text);if(extra)labels.add(extra);
   playPractice(b,move);
 }
 for(const l in LANGS)if(l!=='de'){
   const dict=(await import('../mvpgame/public/locales/'+l+'.js')).default;
   for(const text of labels)assert.ok(dict[text],l+' / '+text);
 }
});
