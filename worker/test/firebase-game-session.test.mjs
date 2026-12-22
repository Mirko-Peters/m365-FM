import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {makeFirebaseSession,makeSession,readSessionInfo,sign,purgeRateLimits} from '../src/util.js';
import {communityHash,renewCommunitySession,finishFirebaseGameSession,revokeCommunitySession} from '../mvpgame/community-session.js';
import {firebaseSession} from '../src/firebase_session.js';

const time=()=>Math.floor(Date.now()/1000);
async function fixture(t){
 const raw=new DatabaseSync(':memory:');t.after(()=>raw.close());
 raw.exec(`CREATE TABLE mvp_game_web_sessions(digest TEXT PRIMARY KEY,challenge TEXT,community_hash TEXT NOT NULL,user_id INTEGER NOT NULL,provider TEXT NOT NULL,expires INTEGER NOT NULL);
   CREATE TABLE ratelimit(k TEXT PRIMARY KEY,n INTEGER,win INTEGER);`);
 const DB={prepare(sql){let args=[];const st={bind(...a){args=a;return st;},runSync(){const r=raw.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}};},async run(){return st.runSync();},async first(){return raw.prepare(sql).get(...args)||null;}};return st;},
   async batch(statements){raw.exec('BEGIN');try{const results=statements.map(st=>st.runSync());raw.exec('COMMIT');return results;}catch(error){raw.exec('ROLLBACK');throw error;}}};
 const env={DB,SESSION_SECRET:'fixture-secret',MVP_GAME_SITE:'https://mvprush.m365.fm'},authTime=time()-1200;
 const old=await makeFirebaseSession(env,7,authTime,time()+1800);
 const oldInfo=await readSessionInfo(env,{headers:new Headers({cookie:'m365s='+old.value})});
 const next=await makeFirebaseSession(env,7,authTime,time()+3500,oldInfo.sessionId);
 const oldHash=await communityHash(env,old.value),nextHash=await communityHash(env,next.value);
 const insert=(name,{hash=oldHash,uid=7,provider='google',expires=time()+2000,challenge=null}={})=>raw.prepare('INSERT INTO mvp_game_web_sessions VALUES(?,?,?,?,?,?)').run(name,challenge,hash,uid,provider,expires);
 const rows=()=>raw.prepare('SELECT * FROM mvp_game_web_sessions ORDER BY digest').all().map(row=>({...row}));
 const request=(session=old.value,extra='')=>new Request('https://api-dub.m365.fm/api/auth/firebase/session',{headers:{cookie:'m365s='+session+(extra?'; '+extra:'')}});
 const details={uid:7,provider:'google',authTime,session:next.value};
 const finish=async(overrides={},req=request())=>{const headers=new Headers();await finishFirebaseGameSession(env,req,{user:{id:7},...details,...overrides,headers});return headers;};
 const mobile=async(uid=7,provider='google')=>{const body=[uid,time()+3600,provider,'abcdefghijklmnop'].join('.');return '__Host-mvp-app='+body+'.'+await sign(env.SESSION_SECRET,'mvp-rush/mobile/v1/'+body);};
 return {raw,env,authTime,old,next,oldHash,nextHash,insert,rows,request,details,finish,mobile};
}

test('refresh transfers only matching live web grants and pending receipts without extending expiry',async t=>{
 const x=await fixture(t),expires=time()+900;
 x.insert('active',{expires});x.insert('pending',{expires:expires-500,challenge:'original-challenge'});
 x.insert('expired',{expires:time()-1});x.insert('wrong-provider',{provider:'github'});x.insert('wrong-user',{uid:8});x.insert('other-device',{hash:'other-hash'});
 const before=x.rows();
 assert.equal(await renewCommunitySession(x.env,x.request(),x.details),true);
 const after=x.rows();assert.deepEqual(after.map(r=>r.digest),['active','other-device','pending']);
 for(const row of after){const previous=before.find(r=>r.digest===row.digest);assert.equal(row.expires,previous.expires);assert.equal(row.challenge,previous.challenge);assert.equal(row.community_hash,row.digest==='other-device'?'other-hash':x.nextHash);}
 assert.equal(x.oldHash,x.nextHash);assert.notEqual(x.old.value,x.next.value);
});

test('same-cookie retry is idempotent and keeps valid grants',async t=>{
 const x=await fixture(t);x.insert('active');x.insert('pending',{challenge:'keep'});x.insert('expired',{expires:time()-1});x.insert('wrong-provider',{provider:'github'});
 const details={...x.details,session:x.old.value};
 assert.equal(await renewCommunitySession(x.env,x.request(),details),true);const first=x.rows();
 assert.deepEqual(first.map(r=>r.digest),['active','pending']);assert.ok(first.every(r=>r.community_hash===x.oldHash));
 assert.equal(await renewCommunitySession(x.env,x.request(),details),true);assert.deepEqual(x.rows(),first);
});

test('renewal requires verified old/new cookies, same user, same auth_time and an allowed game provider',async t=>{
 const x=await fixture(t);x.insert('active');const original=x.rows();
 for(const details of [{...x.details,uid:8},{...x.details,authTime:x.authTime+1},{...x.details,session:'invalid'},{...x.details,provider:'microsoft'}]){
   assert.equal(await renewCommunitySession(x.env,x.request(),details),false);assert.deepEqual(x.rows(),original);
 }
 assert.equal(await renewCommunitySession(x.env,x.request('invalid'),x.details),false);assert.deepEqual(x.rows(),original);
 const other=await makeFirebaseSession(x.env,8,x.authTime,time()+3500);
 assert.equal(await renewCommunitySession(x.env,x.request(),{...x.details,session:other.value}),false);assert.deepEqual(x.rows(),original);
});

test('actual finish handler keeps refresh grants, but account switch or reauthentication revokes the old browser only',async t=>{
 const x=await fixture(t);x.insert('active');x.insert('other-device',{hash:'other-device'});
 await x.finish();assert.equal(x.rows().find(r=>r.digest==='active').community_hash,x.nextHash);
 const newerAuth=time(),reauth=await makeFirebaseSession(x.env,7,newerAuth,time()+3500);
 await x.finish({authTime:newerAuth,session:reauth.value},x.request(x.next.value));
 assert.deepEqual(x.rows().map(r=>r.digest),['other-device']);
 x.insert('active');const switched=await makeFirebaseSession(x.env,8,x.authTime,time()+3500);
 await x.finish({user:{id:8},session:switched.value});assert.deepEqual(x.rows().map(r=>r.digest),['other-device']);
});

test('refresh preserves a verified matching native cookie; provider/user mismatch clears it',async t=>{
 const x=await fixture(t);x.insert('active');
 const headers=await x.finish({},x.request(x.old.value,await x.mobile()));
 assert.ok(headers.getSetCookie().some(c=>c.startsWith('__Host-mvp-login=google.')));
 assert.ok(!headers.getSetCookie().some(c=>c.startsWith('__Host-mvp-app=')));
 for(const native of [await x.mobile(8),await x.mobile(7,'github'),'__Host-mvp-app=invalid']){
   const result=await x.finish({},x.request(x.old.value,native));assert.ok(result.getSetCookie().some(c=>c.startsWith('__Host-mvp-app=; Max-Age=0;')));
 }
 const changed=await x.finish({provider:'github'},x.request(x.old.value,await x.mobile()));
 assert.ok(changed.getSetCookie().some(c=>c.startsWith('__Host-mvp-app=; Max-Age=0;')));
});

test('logout still revokes renewed grants using the new community cookie',async t=>{
 const x=await fixture(t);x.insert('active');x.insert('other-device',{hash:'other-device'});
 await x.finish();await revokeCommunitySession(x.env,x.request(x.next.value));
 assert.deepEqual(x.rows().map(r=>r.digest),['other-device']);
});

for(const legacy of [false,true])test(`parallel tab refreshes preserve logout binding (${legacy?'legacy upgrade':'v2'}) and isolate other browsers`,async t=>{
 const x=await fixture(t),env={...x.env,SITE:'https://www.m365.fm',FIREBASE_AUTH_MODE:'firebase'};
 const old=legacy?await makeSession(env,7):x.old.value;
 const before=await readSessionInfo(env,x.request(old)),hash=await communityHash(env,old);
 x.insert('active',{hash});x.insert('pending',{hash,challenge:'pending-challenge'});
 const other=await makeFirebaseSession(env,7,before.iat,time()+3500);
 const otherHash=await communityHash(env,other.value);x.insert('other-browser',{hash:otherHash});
 let exchanges=0;
 const exchange=async()=>{
   const req=new Request('https://api-dub.m365.fm/api/auth/firebase/session',{method:'POST',headers:{origin:env.SITE,'content-type':'application/json','x-requested-with':'m365',cookie:'m365s='+old},body:JSON.stringify({idToken:'fixture.payload.signature',renew:true})});
   return firebaseSession(env,req,{findUserByIdentity:async()=>({id:7,provider:'google'}),
     verifyToken:async()=>({provider:'google',sub:'google-sub',authTime:before.iat,expiresAt:time()+(++exchanges===1?1500:3500)}),
     finishSession:details=>finishFirebaseGameSession(env,req,details)});
 };
 const responses=await Promise.all([exchange(),exchange()]);
 const sessions=[];
 for(const response of responses){assert.equal(response.status,200);sessions.push(await readSessionInfo(env,{headers:new Headers({cookie:response.headers.getSetCookie().find(c=>c.startsWith('m365s='))})}));}
 assert.equal(sessions[0].sessionId,sessions[1].sessionId);assert.notEqual(sessions[0].raw,sessions[1].raw);
 const hashes=await Promise.all(sessions.map(s=>communityHash(env,s.raw)));assert.equal(hashes[0],hashes[1]);assert.notEqual(hashes[0],otherHash);
 assert.ok(x.rows().filter(r=>r.digest!=='other-browser').every(r=>r.community_hash===hashes[0]));
 await revokeCommunitySession(env,x.request(sessions[1].raw));assert.deepEqual(x.rows().map(r=>r.digest),['other-browser']);
});

test('five-minute Firebase rate limits use existing two-day cleanup, not yearly retention',async t=>{
 const x=await fixture(t),now=time(),insert=x.raw.prepare('INSERT INTO ratelimit VALUES(?,?,?)');
 insert.run('firebase-exchange:old',1,now-3*86400);insert.run('firebase-exchange:recent',1,now-3600);insert.run('unrelated:old',1,now-3*86400);
 assert.deepEqual(await purgeRateLimits(x.env.DB,now*1000),{deleted:1});
 assert.deepEqual(x.raw.prepare('SELECT k FROM ratelimit ORDER BY k').all().map(r=>r.k),['firebase-exchange:recent','unrelated:old']);
});
