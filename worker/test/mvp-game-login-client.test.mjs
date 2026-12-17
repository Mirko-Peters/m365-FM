import {test} from 'node:test';
import assert from 'node:assert/strict';
import {connect,announceSignIn,listenForSignIn,recentLogin} from '../mvpgame/public/session.js';

const local='/play-data',sso='https://api-dub.m365.fm/api/mvpgame';
const anonymous={loginRequired:true,providers:['linkedin','google','github']};
const player={member:'Test',state:{starter:null}};

function page(t,{hash='',returned=false}={}){
 const changes=[],waits=[],posts=[];
 const loc={origin:'https://mvprush.m365.fm',pathname:'/de/play/',hash,search:'?topic=fabric'};
 const values={
   location:loc,
   history:{replaceState(a,b,target){changes.push(target);loc.hash='';}},
   sessionStorage:{getItem:key=>returned&&key==='rush-return'?JSON.stringify({time:Date.now()}):null}
 };
 for(const [key,value] of Object.entries(values)){
   const old=Object.getOwnPropertyDescriptor(globalThis,key);
   Object.defineProperty(globalThis,key,{configurable:true,value});
   t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key];});
 }
 t.mock.method(globalThis,'setTimeout',(fn,ms)=>{waits.push(ms);queueMicrotask(fn);});
 t.mock.method(globalThis,'fetch',async(url,opts)=>{
   posts.push({url,opts});return Response.json({ok:true});
 });
 return {waits,posts,changes};
}

test('A blocked optional community request leaves the provider list usable and does not retry an ordinary visit',async t=>{
 const {waits,posts}=page(t);
 const seen=[];
 const result=await connect(async url=>{
   seen.push(url);
   if(url===sso)throw new Error('Blocked by the browser');
   return anonymous;
 });
 assert.deepEqual(result,{endpoint:local,next:{...anonymous,loginProblem:false}});
 assert.deepEqual(seen,[local,sso]);assert.deepEqual(waits,[]);assert.deepEqual(posts,[]);
 const unavailable=Object.assign(new Error('initializing'),{initializing:true});
 await assert.rejects(connect(async url=>{if(url===local)return anonymous;throw unavailable;}),unavailable);
});

test('A browser receipt is scrubbed and submitted once even when game cookies become readable only on the third attempt',async t=>{
 const code='a'.repeat(43);
 const {waits,posts,changes}=page(t,{hash:'#rush-login=linkedin.'+code});
 const seen=[];
 const result=await connect(async url=>{
   seen.push(url);
   return seen.length===4?player:anonymous;
 });
 assert.deepEqual(result,{endpoint:local,next:player});
 assert.deepEqual(changes,['/de/play/?topic=fabric']);
 assert.deepEqual(seen,[local,sso,local,local]);
 assert.deepEqual(waits,[220,650]);assert.equal(posts.length,1);
 assert.equal(posts[0].url,local);
 assert.equal(posts[0].opts.method,'POST');
 assert.equal(posts[0].opts.credentials,'same-origin');
 assert.deepEqual(JSON.parse(posts[0].opts.body),{type:'webLogin',provider:'linkedin',code,lang:'de'});
});

test('A tab notification carries no account or credential and cannot sign a player in without server confirmation',async t=>{
 const {waits,posts}=page(t);
 const received=[];
 const stop=listenForSignIn(ready=>received.push(ready));
 assert.equal(typeof stop,'function');t.after(stop);
 const other=new BroadcastChannel('mvprush:session');t.after(()=>other.close());
 const heard=new Promise(resolve=>{other.onmessage=e=>resolve(e.data);});
 other.postMessage({member:'untrusted'});
 announceSignIn();
 assert.equal(await heard,'ready');
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(received,[true]);
 assert.equal(recentLogin(),false);
 const result=await connect(async()=>anonymous,{notified:received[0]});
 assert.deepEqual(result,{endpoint:local,next:{...anonymous,loginProblem:true}});
 assert.deepEqual(waits,[220,650,1350]);assert.deepEqual(posts,[]);
});

test('An existing game session wins and a late, verified community session can also resume play',async t=>{
 const {waits,posts}=page(t,{returned:true});
 assert.equal(recentLogin(),true);
 const calls=[];
 const read=async url=>{calls.push(url);return url===sso&&calls.length>2?player:anonymous;};
 assert.deepEqual(await connect(async url=>{assert.equal(url,local);return player;}),{endpoint:local,next:player});
 assert.deepEqual(await connect(read),{endpoint:sso,next:player});
 assert.deepEqual(calls,[local,sso,local,local,local,sso]);
 assert.deepEqual(waits,[220,650,1350]);assert.deepEqual(posts,[]);
});
