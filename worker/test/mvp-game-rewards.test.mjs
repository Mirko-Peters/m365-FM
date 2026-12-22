import assert from 'node:assert/strict';
import test from 'node:test';
import {gameDb} from './mvp-game-db.mjs';
import {fresh,RuleError} from '../mvpgame/engine.js';
import {proof,proofList} from '../mvpgame/rewards.js';
import {MIRKO,NETWORK,FOLLOW,SPECIALS,EVENT,HOST,SESSIONS,SPEAKERS,PROGRAM} from '../mvpgame/public/specials.js';
import {attendees,fingerprint,followers,followerHash} from '../mvpgame/public/attendance.js';
import {readFileSync} from 'node:fs';
import {catalog} from '../mvpgame/public/world.js';

const opening='session-917909',closing='session-1105812';
const start=Date.parse(SESSIONS[opening].start)/1000;
const end=Date.parse(SESSIONS[closing].start)/1000+3600;
const people=catalog({profiles:Object.values(SPECIALS).filter(s=>s.source).map(s=>({id:s.source,topics:s.topics}))});
function setup(t){
 const DB=gameDb();
 t.after(()=>DB.raw.close());
 DB.raw.exec(`INSERT INTO users(id,name) VALUES (10,'Test A'), (11,'Test B'), (12,'Organiser');
   INSERT INTO mail_addr(user_id,email,verified) VALUES (10,'a@example.test',1), (11,'a@example.test',0);`);
 const env={DB,SESSION_SECRET:crypto.randomUUID()};
 const account=(id,admin=false)=>({admin,member:{id},state:{...fresh(),starter:'azure',packs:2}});
 const alice=account(10),bob=account(11),operator=account(12,true);
 function call(user,type,special,fields={},when=end,db=people){
   return proof(env,user,{type,special,...fields},db,when);
 }
 return {DB,env,alice,bob,operator,call};
}
test('All M365Con presenters have one speaker edition and the exact programme talks',()=>{
 const source=JSON.parse(readFileSync(new URL('../../data/m365con_program.json',import.meta.url)));
 assert.equal(PROGRAM.length,source.sessions.length);
 assert.equal(Object.keys(SPEAKERS).length,Object.keys(source.speakers).length);
 assert.equal(new Set(PROGRAM.map(s=>s.id)).size,PROGRAM.length);
 assert.equal(SPEAKERS[EVENT].name,'Marcel Broschk');
 assert.equal(SPEAKERS[EVENT].source,null);
 assert.equal(SPECIALS[NETWORK].source,MIRKO);
 for(const person of Object.values(SPEAKERS)){
  assert.equal(person.name,source.speakers[person.person].name);
  assert.ok(person.sessions.length);
  assert.ok(person.topics.length);
  assert.equal(person.kind,'event');
 }
 for(const s of source.sessions){
  const x=SESSIONS['session-'+s.id];
  assert.equal(x.title,s.title.trim().replace(/\s+/g,' '));
  assert.deepEqual(x.cards.map(k=>Number(SPEAKERS[k].person)),s.speaker_ids.map(Number));
  assert.equal(Date.parse(x.start),Date.parse(s.start+':00+01:00'));
  assert.ok(!x.cards.includes(NETWORK));
 }
});
test('Attendance requires both the correct session and positive live evidence',()=>{
 const source='\ufeffTalk ID;Email;Attended Live;Live Minutes;Replay;Full Name\r\n'+[
  '917909; A@example.test ;Yes;32;No;"A; B"',
  '917909; a@example.test ;Yes;1;Yes;"New\nline"',
  '1105812;b@example.test;Yes;41;No;B',
  '917909;c@example.test;No;0;Yes;C',
  '917909;d@example.test;Yes;0;No;D',
  '917909;e@example.test;No;1;No;E',
  '917909;wrong;Yes;12;No;F'
 ].join('\n');
 assert.deepEqual(attendees(source,917909),['a@example.test']);
 assert.deepEqual(attendees(source,1105812),['b@example.test']);
 assert.deepEqual(attendees('Talk ID,Email,Live Minutes\n917909,z@example.test,1.5',917909),['z@example.test']);
 assert.throws(()=>attendees('Talk ID,Email,Registered,Replay\n917909,a@example.test,yes,yes',917909));
 assert.throws(()=>attendees('Email,Attended Live\na@example.test,yes',917909));
 assert.throws(()=>attendees('Talk ID,Email,Live Minutes\n"oops',917909));
});
test('A direct connection and a game idea need independent approval, bound to the signed-in user',async t=>{
 const {alice,bob,operator,DB,call}=setup(t);
 await assert.rejects(call({state:fresh()},'requestProof',NETWORK),RuleError);
 await call(alice,'requestProof',NETWORK);
 const [p]=await proofList(DB,alice.member.id);
 assert.equal(p.verified,false);assert.equal(p.ticket.length,16);
 const grant={ticket:p.ticket,confirm:true,ideaReceived:true};
 await assert.rejects(call(operator,'grantProof',NETWORK,{...grant,ideaReceived:false}),/Spielidee/);
 await assert.rejects(call(operator,'grantProof',NETWORK,{ticket:p.ticket,confirm:true}),/Spielidee/);
 await assert.rejects(call(alice,'redeemProof',NETWORK),RuleError);
 await assert.rejects(call(alice,'grantProof',NETWORK,grant),RuleError);
 await assert.rejects(call({...alice,admin:true},'grantProof',NETWORK,grant),RuleError);
 await assert.rejects(call(operator,'grantProof',opening,grant),RuleError);
 await assert.rejects(call(operator,'grantProof',NETWORK,{...grant,confirm:false}),RuleError);
 await call(operator,'grantProof',NETWORK,grant);
 await assert.rejects(call(operator,'grantProof',NETWORK,grant),RuleError);
 await assert.rejects(call(bob,'redeemProof',NETWORK),RuleError);
 await assert.rejects(call(alice,'redeemProof',NETWORK,{},end,{people:{}}),RuleError);
 assert.equal(await call(alice,'redeemProof',NETWORK),true);
 assert.ok(alice.state.cards[NETWORK]);
 assert.ok(alice.state.badges['network-1']);
 await assert.rejects(call(alice,'redeemProof',NETWORK),RuleError);
});
test('One live session grants both cards, never a different talk or a LinkedIn edition',async t=>{
 const {alice,operator,DB,call}=setup(t);
 await call(alice,'requestProof',closing,{},start-1);
 const [p]=await proofList(DB,alice.member.id);
 const grant={ticket:p.ticket,confirm:true};
 await assert.rejects(call(operator,'grantProof',closing,grant,start-1),RuleError);
 await call(operator,'grantProof',closing,grant);
 await assert.rejects(call(alice,'redeemProof',opening),RuleError);
 await assert.rejects(call(alice,'redeemProof',NETWORK),RuleError);
 await call(alice,'redeemProof',closing);
 assert.deepEqual(Object.keys(alice.state.cards).sort(),[EVENT,HOST].sort());
 assert.ok(alice.state.badges['con27-1']);
 await assert.rejects(call(alice,'redeemProof',closing),RuleError);
});
test('Session matching binds one verified email to one account and expires',async t=>{
 const {alice,bob,operator,DB,call}=setup(t);
 const hash=await fingerprint(opening,' A@EXAMPLE.TEST ');
 assert.notEqual(hash,await fingerprint(closing,'a@example.test'));
 const upload={hashes:[hash],confirm:true};
 await assert.rejects(call(alice,'recordAttendance',opening,upload),RuleError);
 await assert.rejects(call(operator,'recordAttendance',opening,upload,start-1),RuleError);
 await assert.rejects(call(operator,'recordAttendance',opening,{...upload,hashes:['a@example.test']}),RuleError);
 await call(operator,'recordAttendance',opening,upload);
 await call(operator,'recordAttendance',opening,upload);
 const rows=DB.raw.prepare('SELECT * FROM mvp_game_attendance').all();
 assert.equal(rows.length,1);
 assert.ok(!JSON.stringify(rows).includes('example.test'));
 assert.ok(!JSON.stringify(rows).includes(hash));
 await assert.rejects(call(alice,'matchAttendance',closing),RuleError);
 await assert.rejects(call(bob,'matchAttendance',opening),RuleError);
 await call(alice,'matchAttendance',opening);
 DB.raw.exec('UPDATE mail_addr SET verified=1');
 await assert.rejects(call(bob,'matchAttendance',opening),RuleError);
 await call(alice,'redeemProof',opening);
 assert.deepEqual(Object.keys(alice.state.cards),[EVENT]);
 await assert.rejects(call(alice,'matchAttendance',opening,{},start+180*86400),RuleError);
});
test('Page following requires a verified source, linked subject and unexpired positive proof',async t=>{
 const {DB,alice,bob,operator,call}=setup(t);
 assert.deepEqual(followers('Page,LinkedIn Sub,Following\nm365-show,Id-A,yes\nother,Id-B,yes\nm365-show,Id-D,no\nm365-show,Id-D,true\nm365-show,ID-c,0'),['Id-A']);
 assert.throws(()=>followers('Name,Followers\nM365,3000'));
 assert.notEqual(await followerHash('Id-A'),await followerHash('id-a'));
 const hashes=[await followerHash('Id-A'),await followerHash('Id-B')];
 await assert.rejects(call(alice,'recordFollowers',FOLLOW,{hashes,confirm:true}),RuleError);
 await assert.rejects(call(operator,'recordFollowers',NETWORK,{hashes,confirm:true}),RuleError);
 await assert.rejects(call(alice,'matchFollower',FOLLOW),/LinkedIn/);
 DB.raw.exec("INSERT INTO user_identities(user_id,provider,sub) VALUES(10,'linkedin','Id-A'), (11,'linkedin','Id-B')");
 await assert.rejects(call(alice,'matchFollower',FOLLOW),RuleError);
 await assert.rejects(call(alice,'redeemProof',FOLLOW),RuleError);
 await call(operator,'recordFollowers',FOLLOW,{hashes,confirm:true});
 assert.equal((await call(alice,'matchFollower',FOLLOW)),false);
 assert.ok(!(await proofList(DB,alice.member.id)).some(x=>x.special===NETWORK));
 assert.equal(await call(alice,'redeemProof',FOLLOW),true);
 assert.ok(alice.state.cards[FOLLOW]);assert.ok(!alice.state.cards[NETWORK]);
 await assert.rejects(call(alice,'redeemProof',FOLLOW),RuleError);
 await assert.rejects(call(bob,'matchFollower',FOLLOW,{},end+7*86400),RuleError);
 assert.ok(!JSON.stringify(DB.raw.prepare('SELECT * FROM mvp_game_attendance').all()).includes('Id-A'));
});
