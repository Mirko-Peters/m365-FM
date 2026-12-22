import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
import {gameDb} from './mvp-game-db.mjs';
import {refresh} from '../mvpgame/directory.js';
import {providersForGame,memberSession} from '../mvpgame/login.js';
import {game,LANGS} from '../mvpgame/public/lang.js';
import {topicIds} from '../mvpgame/public/world.js';
import {randomToken,sha256hex,readSession,makeSession} from '../src/util.js';

const site='https://mvprush.m365.fm',api='https://api-dub.m365.fm',community='https://www.m365.fm';
const cookie=(r,key)=>r.headers.getSetCookie().find(s=>s.startsWith(key+'='))?.split(';')[0];
const protectedHeaders={origin:site,'sec-fetch-site':'same-origin','x-requested-with':'m365'};
const approved=/^#rush-login=(linkedin|github|google)\.([\w-]{43})$/;

async function fixture(t){
 const DB=gameDb(':memory:',true);
 t.after(()=>DB.raw.close());
 const env={DB,API:api,SITE:community,MVP_GAME_SITE:site,SESSION_SECRET:crypto.randomUUID(),
   LINKEDIN_CLIENT_ID:'test-li',LINKEDIN_CLIENT_SECRET:'fixture',GOOGLE_CLIENT_ID:'test-g',GOOGLE_CLIENT_SECRET:'fixture',
   GH_OAUTH_CLIENT_ID:'test-gh',GH_OAUTH_CLIENT_SECRET:'fixture',MS_CLIENT_ID:'test-ms',MS_CLIENT_SECRET:'fixture'};
 const profiles=Array.from({length:1050},(_,i)=>({id:i.toString(16).padStart(8,'0')+'-aabb-4567-89ab-0123456789ab',
   name:'Player '+i,region:'Test',photo:false,fields:[],topics:[topicIds[i%topicIds.length]]}));
 await refresh(env,async()=>({schema:1,found:profiles.length,updatedAt:new Date().toISOString(),profiles}));
 const request=(url,opts={})=>worker.fetch(new Request(url,opts),env,{waitUntil(){}});
 const read=(cookie='',extra={})=>request(site+'/play-data',{headers:{cookie,'x-requested-with':'m365',...extra}});
 const post=(cookie,action,headers={},url=site+'/play-data')=>request(url,{method:'POST',
  headers:{...protectedHeaders,cookie,'content-type':'application/json',...headers},body:JSON.stringify(action)});
 const calls=[];
 let subject='new-person';
 t.mock.method(globalThis,'fetch',async(url,init)=>{
   calls.push(String(url));
   if(init.method==='POST')return Response.json({access_token:'test-only'});
   return Response.json({id:7544,sub:subject,name:'Kai Muster'});
 });
 async function login(provider='linkedin',lang='de',extra='',navigate=false){
   const start=await request(site+'/signin/'+provider+'?lang='+lang);
   assert.equal(start.status,303);
   assert.match(start.headers.get('cache-control'),/no-store/);
   assert.match(start.headers.get('set-cookie'),/^__Host-mvp-flow=[\w-]{43}; Max-Age=600; Path=\/; HttpOnly; Secure; SameSite=Lax$/);
   const flow=cookie(start,'__Host-mvp-flow');
   const go=new URL(start.headers.get('location'));
   assert.equal(go.origin+go.pathname,api+'/auth/login/'+provider);
   const back=new URL(go.searchParams.get('return'));
   assert.equal(back.origin+back.pathname,site+game(lang));
   assert.match(back.search,/^\?web_sha256=[\w-]{43}$/);
   assert.ok(!go.href.includes(flow.slice(flow.indexOf('=')+1)));
   const oauth=await request(go);
   const providerURL=new URL(oauth.headers.get('location'));
   assert.equal(providerURL.searchParams.get('redirect_uri'),api+'/auth/callback/'+provider);
   assert.ok(!providerURL.href.includes(back.searchParams.get('web_sha256')));
   const state=providerURL.searchParams.get('state');
   assert.match(state,new RegExp('^mr1_'+lang+'_'+provider+'_[\\w-]{22}$'));
   const name='__Host-mvp-o-'+state.slice(-22),oauthCookie=cookie(oauth,name);
   assert.ok(oauthCookie);
   assert.match(oauth.headers.get('set-cookie'),/; Max-Age=600; Path=\/; HttpOnly; Secure; SameSite=Lax$/);
   assert.equal(cookie(oauth,'m365o'),undefined);
   const headers={cookie:[oauthCookie,extra].filter(Boolean).join('; '),accept:navigate?'text/html,application/xhtml+xml':'*/*'};
   const cb=api+'/auth/callback/'+provider+'?code=test&state=';
   const before=calls.length;
   assert.equal((await request(cb+'bad',{headers})).status,400);
   assert.equal((await request(cb+state)).status,400);
   assert.equal(calls.length,before);
   const done=await request(cb+state,{headers});
   assert.equal(cookie(done,name),name+'=');
   assert.equal(cookie(done,'m365o'),undefined);
   assert.match(done.headers.get('cache-control'),/no-store/);
   const identity=cookie(done,'m365s')+'; '+cookie(done,'__Host-mvp-login');
   if(navigate)return {flow,identity,done};
   assert.equal(done.status,302);
   assert.equal(done.headers.get('referrer-policy'),'no-referrer');
   const target=new URL(done.headers.get('location'));
   assert.equal(target.origin+target.pathname+target.search,site+game(lang));
   const parts=target.hash.match(approved);
   assert.equal(parts[1],provider);
   assert.ok(!target.href.includes('test-only'));
   return {flow,identity,done,action:{type:'webLogin',provider,lang,code:parts[2]}};
 }
 const exchange=async a=>{
   const r=await post(a.flow,a.action);
   assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true});
   const web=cookie(r,'__Host-mvp-web');
   assert.ok(web);
   assert.ok(r.headers.getSetCookie().some(c=>/^__Host-mvp-web=[\w-]{43}; Max-Age=5184000; Path=\/; HttpOnly; Secure; SameSite=Lax$/.test(c)));
   assert.equal(cookie(r,'__Host-mvp-flow'),'__Host-mvp-flow=');
   assert.equal(cookie(r,'m365s'),undefined);
   return web;
 };
 return {env,DB,request,read,post,login,exchange,calls,change:()=>{subject='another-person'}};
}
async function transferFields(response,target){
 assert.equal(response.status,200);
 assert.match(response.headers.get('cache-control'),/private, no-store/);
 assert.equal(response.headers.get('referrer-policy'),'origin');
 assert.equal(response.headers.get('location'),null);
 const html=await response.text();
 assert.ok(html.includes('method="post" action="'+target+'"'));
 const nonce=html.match(/<script nonce="([\w-]+)">document\.forms\[0\]\.submit/)[1];
 const policy=response.headers.get('content-security-policy');
 assert.ok(policy.includes("script-src 'nonce-"+nonce+"'")&&policy.includes("frame-ancestors 'none'"));
 assert.doesNotMatch(html,/test-only|__Host-|m365s=|state=|#rush-login|\?code=/);
 const fields=Object.fromEntries([...html.matchAll(/type="hidden" name="(\w+)" value="([\w-]+)"/g)].map(([,k,v])=>[k,v]));
 assert.match(fields.code,/^[\w-]{43}$/);
 return fields;
}
const finish=site+'/signin/finish',resume=api+'/auth/mvprush/continue';
const submit=(request,dest,fields,jar='',extra={})=>request(dest,{
 method:'POST',headers:{cookie:jar,origin:dest===finish?api:site,'content-type':'application/x-www-form-urlencoded',...extra},body:new URLSearchParams(fields)
});
async function attempt(request,{lang='de',provider='linkedin',flow='',jar=''}={}){
 const start=await request(site+'/signin/'+provider+'?lang='+lang,{headers:{cookie:flow}});
 const oauth=await request(start.headers.get('location'),{headers:{cookie:jar}});
 const target=new URL(oauth.headers.get('location'));
 const state=target.searchParams.get('state'),name='__Host-mvp-o-'+state.slice(-22);
 return {state,name,flow:cookie(start,'__Host-mvp-flow'),jar:cookie(oauth,name),oauth,
   callback:target.searchParams.get('redirect_uri')+'?state='+state};
}
test('Two browser starts can finish independently without replacing an unrelated M365.FM sign-in',async t=>{
 const {request,read,calls}=await fixture(t);
 const other=await request(api+'/auth/login/linkedin?return='+encodeURIComponent(community+'/'));
 const ordinary=cookie(other,'m365o');assert.ok(ordinary);
 const a=await attempt(request,{jar:ordinary});
 const b=await attempt(request,{flow:a.flow,jar:ordinary+'; '+a.jar});
 assert.equal(a.flow,b.flow);assert.notEqual(a.name,b.name);
 const jar=[ordinary,b.jar,a.jar].join('; ');
 const approve=(url,cookie)=>request(url+'&code=mock',{headers:{cookie,accept:'text/html'}});
 for(const [url,wrong] of [[a.callback,b.jar],[b.callback,a.jar],[a.callback.replace('/linkedin?','/github?'),jar],
   [a.callback,a.jar+'bad'],[a.callback,a.name+'='+b.jar.slice(b.name.length+1)]]){
   const failed=await approve(url,wrong);
   assert.equal(failed.status,400);assert.equal(failed.headers.get('set-cookie'),null);
 }
 assert.equal(calls.length,0);
 const first=await approve(a.callback,jar);
 assert.equal(cookie(first,a.name),a.name+'=');
 for(const key of ['m365o',b.name])assert.equal(cookie(first,key),undefined);
 const fields=await transferFields(first,finish);
 const web=cookie(await submit(request,finish,fields,b.flow),'__Host-mvp-web');
 assert.equal((await (await read(web)).json()).member,'Kai M.');
 const remaining=[ordinary,cookie(first,'m365s'),b.jar].join('; ');
 assert.equal((await approve(a.callback,remaining)).status,400);
 const second=await approve(b.callback,remaining);
 assert.equal(cookie(second,b.name),b.name+'=');
 assert.equal(cookie(second,'m365o'),undefined);
 const recover=await submit(request,finish,await transferFields(second,finish),web);
 const retry=await submit(request,resume,await transferFields(recover,resume),cookie(second,'m365s'));
 const completed=await submit(request,finish,await transferFields(retry,finish),cookie(recover,'__Host-mvp-flow'));
 assert.equal((await (await read(cookie(completed,'__Host-mvp-web'))).json()).member,'Kai M.');
 assert.equal((await (await read(web)).json()).loginRequired,true);
 const state=new URL(other.headers.get('location')).searchParams.get('state');
 const normal=await approve(api+'/auth/callback/linkedin?state='+state,ordinary);
 assert.equal(normal.headers.get('location'),community+'/');
 assert.equal(cookie(normal,'m365o'),'m365o=');
 assert.equal(calls.length,6);
});
test('Abandoned attempts are bounded and only the oldest game cookies are removed',async t=>{
 const {request}=await fixture(t);
 const prior=Array.from({length:5},()=>'__Host-mvp-o-'+randomToken(16));
 const jar=[...prior,'m365o','__Host-mvp-o-other','__Host-mvp-login'].map(k=>k+'=value').join('; ');
 const {oauth,name}=await attempt(request,{jar});
 assert.deepEqual(oauth.headers.getSetCookie().map(s=>s.split('=')[0]),[name,...prior.slice(0,2)]);
 for(const old of prior.slice(0,2))assert.equal(cookie(oauth,old),old+'=');
});
test('Simultaneous starts without a shared cookie require the exact verified SSO session to recover a different proof',async t=>{
 const {login,request,read,env}=await fixture(t);
 const [{flow,identity,done},other]=await Promise.all([login('linkedin','de','',true),attempt(request)]);
 assert.notEqual(other.flow,flow);
 const fields=await transferFields(done,finish);
 const recover=await submit(request,finish,fields,other.flow);
 assert.equal(recover.headers.get('set-cookie'),null);
 const proof=await transferFields(recover,resume);
 const uid=await readSession(env,new Request(api,{headers:{cookie:identity}}));
 // M365.FM sessions issued for the same account in one second have the
 // same expiry. Model a valid earlier session for that account.
 const wrong='m365s='+await makeSession(env,uid,59);
 assert.notEqual(wrong,identity.split(';')[0]);
 for(const jar of ['',wrong,other.jar]){
   const denied=await submit(request,resume,proof,jar);
   assert.equal(denied.status,303);assert.equal(denied.headers.get('set-cookie'),null);
   assert.ok(denied.headers.get('location').endsWith('#rush-login=unavailable'));
 }
 const verified=await transferFields(await submit(request,resume,proof,identity),finish);
 assert.notEqual(verified.code,fields.code);
 const stale=await submit(request,finish,fields,flow);
 assert.equal(stale.status,303);assert.equal(stale.headers.get('set-cookie'),null);
 const again=await submit(request,finish,verified,flow);
 assert.equal(again.status,303);assert.equal(again.headers.get('set-cookie'),null);
 const good=await submit(request,finish,verified,other.flow);
 assert.equal((await (await read(cookie(good,'__Host-mvp-web'))).json()).member,'Kai M.');
});
test('A provider outage does not retry the token request or mint a game session',async t=>{
 const {request,DB}=await fixture(t);
 for(const step of ['token','profile']){
   const a=await attempt(request);
   const calls=[];
   t.mock.method(globalThis,'fetch',async(url,init)=>{
     calls.push(init.method==='POST'?'token':'profile');
     if(calls.at(-1)===step)throw new Error('test network outage');
     return Response.json({access_token:'test-only'});
   });
   const r=await request(a.callback+'&code=test',{headers:{cookie:a.jar,accept:'text/html'}});
   assert.equal(r.status,400);
   assert.match(await r.text(),/MR-03/);
   assert.deepEqual(calls,step==='token'?['token']:['token','profile']);
   assert.deepEqual(r.headers.getSetCookie().map(s=>s.split(';')[0]),[a.name+'=']);
 }
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_web_sessions').get().n,0);
});
test('A lost browser context and a cancelled login offer a clean restart in every game language, without granting a session',async t=>{
 const {request,calls}=await fixture(t);
 for(const lang in LANGS){
   const provider=lang==='fr'?'google':lang==='ja'?'github':'linkedin';
   const a=await attempt(request,{lang,provider});
   for(const [details,jar,tag] of [['code=unverified','', 'MR-01'],['error=access_denied',a.jar,'MR-02'],['error=server_error',a.jar,'MR-03']]){
     const r=await request(a.callback+'&'+details+'&error_description=private_value&return=https://elsewhere.test/',{headers:{cookie:jar,accept:'text/html'}});
     assert.equal(r.status,400);assert.equal(r.headers.get('location'),null);
     assert.equal(r.headers.get('referrer-policy'),'no-referrer');
     assert.match(r.headers.get('cache-control'),/no-store/);
     assert.match(r.headers.get('content-security-policy'),/frame-ancestors 'none'/);
     assert.deepEqual(r.headers.getSetCookie().map(s=>s.split(';')[0]),jar?[a.name+'=']:[]);
     const html=await r.text();
     assert.ok(html.includes('<html lang="'+lang+'" dir="'+(['ar','he'].includes(lang)?'rtl':'ltr')+'">'));
     assert.ok(html.includes(tag)&&!html.includes(a.state));
     assert.doesNotMatch(html,/elsewhere|private_value|unverified|undefined|<script|__Host-|[?&]code=/);
     assert.deepEqual([...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[site+'/signin/'+provider+'?lang='+lang,site+game(lang)]);
   }
 }
 assert.equal(calls.length,0);
});
test('A blocked HTML form gets a safe game link without accepting the transfer or disclosing the receipt',async t=>{
 const {login,request}=await fixture(t);
 const {flow,done}=await login('linkedin','de','',true);
 const fields=await transferFields(done,finish);
 const r=await submit(request,finish,fields,flow,{accept:'text/html',origin:'null','accept-language':'de-DE,de;q=0.9'});
 assert.equal(r.status,403);assert.equal(r.headers.get('set-cookie'),null);
 const page=await r.text();
 assert.match(page,/MR-04/);assert.ok(page.includes('href="'+site+'/de/play/"'));
 assert.ok(!page.includes(fields.code));
 assert.ok(cookie(await submit(request,finish,fields,flow),'__Host-mvp-web'));
});
test('Mobile browsers complete the handoff before /play/ loads, without depending on the address fragment',async t=>{
 const {login,request,read}=await fixture(t);
 for(const [provider,lang] of [['linkedin','de'],['google','en'],['github','ar']]){
   const {flow,identity,done}=await login(provider,lang,'',true);
   assert.ok(identity.startsWith('m365s=')&&identity.includes('__Host-mvp-login='));
   const fields=await transferFields(done,finish);
   assert.equal(fields.lang,lang);assert.equal(fields.provider,provider);
   for(const headers of [{origin:'null'},{origin:site},{origin:'https://example.net'},{'content-type':'text/plain'}])
     assert.equal((await submit(request,finish,fields,flow,headers)).status,403);
   assert.equal((await request(finish)).status,403);
   const r=await submit(request,finish,fields,flow);
   assert.equal(r.status,303);assert.equal(r.headers.get('location'),site+game(lang));
   const web=cookie(r,'__Host-mvp-web');assert.ok(web);
   assert.equal((await (await read(web)).json()).member,'Kai M.');
   assert.equal(cookie(await submit(request,finish,fields,flow),'__Host-mvp-web'),undefined);
 }
});
test('Switching browser before consent requires the same signed community session and allows exactly one recovery',async t=>{
 const {login,request,read,post,env}=await fixture(t);
 const {flow,identity,done}=await login('linkedin','de','',true);
 const first=await transferFields(done,finish);
 const missing=await submit(request,finish,first);
 const newFlow=cookie(missing,'__Host-mvp-flow');assert.ok(newFlow&&newFlow!==flow);
 assert.equal(cookie(missing,'__Host-mvp-web'),undefined);
 const challenge=await transferFields(missing,resume);
 assert.equal(first.code,challenge.code);
 assert.match(challenge.binding,/^[\w-]{43}$/);
 for(const jar of ['',flow,'m365s='+await makeSession(env,42)]){
   const r=await submit(request,resume,challenge,jar);
   assert.equal(r.status,303);assert.equal(r.headers.get('location'),site+'/de/play/#rush-login=unavailable');
   assert.equal(r.headers.get('set-cookie'),null);
 }
 assert.equal((await submit(request,resume,challenge,identity,{origin:api})).status,403);
 const second=await transferFields(await submit(request,resume,challenge,identity),finish);
 assert.notEqual(first.code,second.code);assert.equal(second.retry,'1');
 assert.equal((await submit(request,resume,challenge,identity)).status,303);
 assert.equal((await post(flow,{...first,type:'webLogin'})).status,401);
 const noLoop=await submit(request,finish,second);
 assert.equal(noLoop.status,303);assert.equal(noLoop.headers.get('set-cookie'),null);
 const r=await submit(request,finish,second,newFlow);
 assert.equal(r.headers.get('location'),site+'/de/play/');
 assert.equal((await (await read(cookie(r,'__Host-mvp-web'))).json()).member,'Kai M.');
});
test('Web OAuth works when no api-dub cookies reach the first game request, across all three providers',async t=>{
 const {DB,env,request,read,post,login,exchange,calls}=await fixture(t);
 for(const provider of providersForGame){
   const a=await login(provider,provider==='linkedin'?'de':'en');
   assert.equal((await (await request(api+'/api/mvpgame',{headers:{origin:site}})).json()).loginRequired,true);
   const row=DB.raw.prepare('SELECT * FROM mvp_game_web_sessions WHERE challenge IS NOT NULL').get();
   const saved=JSON.stringify(row);
   for(const secret of [a.flow.split('=')[1],a.action.code,a.identity.split(';')[0].split('=')[1]])assert.ok(!saved.includes(secret));
   const web=await exchange(a);
   assert.equal(await memberSession(env,new Request(api,{headers:{cookie:web}})),null);
   assert.equal(await readSession(env,new Request(api,{headers:{cookie:web}})),null);
   assert.equal((await (await read(a.identity)).json()).loginRequired,true);
   assert.equal((await (await request(api+'/api/mvpgame',{headers:{origin:site,cookie:web}})).json()).loginRequired,true);
   const r=await read(web);
   assert.equal(r.headers.get('access-control-allow-origin'),null);assert.match(r.headers.get('cache-control'),/no-store/);
   const data=await r.json();
   assert.equal(data.member,'Kai M.');assert.equal(data.state.starter,null);assert.ok(!data.nativeAlerts);
   const started=await post(web,{type:'starter',topic:'azure',rev:data.rev,scope:data.scope});
   assert.equal(started.status,200);
   const next=await (await read(web)).json();
   assert.equal(next.state.starter,'azure');
   const sso=await (await request(api+'/api/mvpgame',{headers:{origin:site,cookie:a.identity}})).json();
   assert.equal(sso.scope,next.scope);assert.equal(sso.state.starter,'azure');
 }
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_players').get().n,3);
 assert.equal(calls.length,6);
});
test('Receipts are one-use, short-lived, origin, provider, language and browser bound. No native exchange or arbitrary callback',async t=>{
 const {DB,read,post,login,request}=await fixture(t);
 const a=await login(),other=await request(site+'/signin/linkedin?lang=de');
 assert.equal((await post(cookie(other,'__Host-mvp-flow'),a.action)).status,401);
 for(const headers of [{origin:'https://other.m365.fm'},{origin:'null'},{'sec-fetch-site':'same-site'},{'sec-fetch-site':'cross-site'},{'x-requested-with':'wrong'}]){
   assert.equal((await post(a.flow,a.action,headers)).status,403);
   assert.equal((await read(a.flow,headers)).status,403);
 }
 assert.equal((await request(site+'/play-data')).status,403);
 assert.equal((await request(site+'/play-data',{method:'OPTIONS',headers:protectedHeaders})).status,405);
 for(const edit of [{lang:'en'},{lang:['de']},{provider:'github'},{provider:'microsoft'},{code:'bad'},{code:randomToken(32)},{type:'appLogin'}]){
   const r=await post(a.flow,{...a.action,...edit});assert.equal(r.status,401);assert.equal(r.headers.get('set-cookie'),null);
 }
 assert.equal((await post(a.flow,a.action,{},api+'/api/mvpgame')).status,401);
 const outcomes=await Promise.all([post(a.flow,a.action),post(a.flow,a.action)]);
 assert.deepEqual(outcomes.map(r=>r.status).sort(),[200,401]);
 const web=cookie(outcomes.find(r=>r.ok),'__Host-mvp-web');
 const active=DB.raw.prepare('SELECT * FROM mvp_game_web_sessions').get();
 assert.equal(active.challenge,null);
 assert.ok(!JSON.stringify(active).includes(web.split('=')[1]));
 assert.equal((await post(a.flow,a.action)).status,401);
 assert.equal((await (await read(web+'x')).json()).loginRequired,true);
 DB.raw.exec('UPDATE mvp_game_web_sessions SET expires=1');
 const expired=await read(web);assert.equal((await expired.json()).loginRequired,true);
 assert.equal(cookie(expired,'__Host-mvp-web'),'__Host-mvp-web=');
 const b=await login();
 DB.raw.exec('UPDATE mvp_game_web_sessions SET expires=1');
 assert.equal((await post(b.flow,b.action)).status,401);
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_players').get().n,0);
});
test('The web session is revoked on game sign-out and can only clear its matching community account',async t=>{
 const {DB,env,login,exchange,read,post,request}=await fixture(t);
 const a=await login(),web=await exchange(a),data=await (await read(web)).json();
 const out=await post(web,{type:'logout',lang:'de',scope:data.scope,rev:data.rev});
 const result=await out.json();
 assert.equal(result.logout,true);assert.equal(cookie(out,'__Host-mvp-web'),'__Host-mvp-web=');
 assert.equal((await (await read(web)).json()).loginRequired,true);
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_web_sessions').get().n,0);
 const leave=(cookie,q)=>request(api+'/auth/mvprush/logout?'+new URLSearchParams(q),{headers:{cookie}});
 const other='m365s='+await makeSession(env,350);
 assert.equal((await leave(other,result.signout)).headers.get('set-cookie'),null);
 assert.equal((await leave(a.identity,{...result.signout,proof:randomToken(32)})).headers.get('set-cookie'),null);
 assert.equal((await leave(a.identity,{...result.signout,lang:'en'})).headers.get('set-cookie'),null);
 assert.equal((await leave(a.identity,{...result.signout,until:'1111111111'})).status,400);
 const cleared=await leave(a.identity,result.signout);
 assert.equal(cleared.status,303);assert.equal(cleared.headers.get('location'),site+'/de/play/');
 assert.equal(cookie(cleared,'m365s'),'m365s=');assert.equal(cookie(cleared,'__Host-mvp-login'),'__Host-mvp-login=');
});
test('Account changes, community logout, bans, merges and deletion cannot reopen an old browser game',async t=>{
 const {DB,login,exchange,request,read,post,change}=await fixture(t);
 const a=await login(),web=await exchange(a),b=await login('linkedin','de',a.identity);
 assert.equal((await (await read(web)).json()).loginRequired,true);
 const newer=await exchange(b);
 const quit=await request(api+'/api/logout',{method:'POST',headers:{cookie:b.identity,origin:community,'x-requested-with':'m365'}});
 assert.equal(quit.status,200);
 assert.equal((await (await read(newer)).json()).loginRequired,true);
 const c=await login(),current=await exchange(c);
 change();
 const d=await login('linkedin','de',c.identity);
 assert.equal((await (await read(current)).json()).loginRequired,true);
 const after=await exchange(d),pending=await login();
 DB.raw.exec('UPDATE users SET banned=1');
 assert.equal((await post(pending.flow,pending.action)).status,401);
 assert.equal((await (await read(after)).json()).loginRequired,true);
 DB.raw.exec('UPDATE users SET banned=0,merged_into=999');
 assert.equal((await post(pending.flow,pending.action)).status,401);
 assert.equal((await (await read(after)).json()).loginRequired,true);
 DB.raw.exec('DELETE FROM users');
 assert.equal(DB.raw.prepare('SELECT COUNT(*) n FROM mvp_game_web_sessions').get().n,0);
});
test('Only the approved game URL is used in each language. Legacy saves are recovered on the callback host',async t=>{
 const {DB,request,env,login,exchange,read}=await fixture(t);
 for(const lang in LANGS){
   const start=await request(api+'/auth/mvprush?provider=linkedin&lang='+lang);
   assert.equal(start.headers.get('location'),site+'/signin/linkedin?lang='+lang);
   const redirect=await request(start.headers.get('location'));
   const url=new URL(redirect.headers.get('location'));
   assert.equal(url.origin+url.pathname,api+'/auth/login/linkedin');
   const ret=new URL(url.searchParams.get('return'));
   assert.equal(ret.origin+ret.pathname,site+game(lang));
   assert.deepEqual([...ret.searchParams.keys()],['web_sha256']);
 }
 for(const p of ['microsoft?lang=de','linkedin?lang=de&return=https://elsewhere.test/','linkedin?lang=de&lang=en','linkedin?lang=zz','linkedin/extra?lang=de','apple?lang=de'])
   assert.equal((await request(site+'/signin/'+p)).status,404);
 assert.equal((await request(site+'/signin/linkedin?lang=de',{method:'POST'})).status,404);
 const a=await login(),first=await exchange(a),data=await (await read(first)).json();
 const token=randomToken(24),pid='g:'+await sha256hex(token);
 DB.raw.prepare('UPDATE mvp_game_players SET pid=?,user_id=NULL').run(pid);
 const b=await login('linkedin','de','__Host-mvprush='+token);
 assert.equal(cookie(b.done,'__Host-mvprush'),'__Host-mvprush=');
 const next=await (await read(await exchange(b))).json();
 assert.equal(next.rev,data.rev+1);
 assert.ok(DB.raw.prepare('SELECT user_id FROM mvp_game_players WHERE pid=?').get(pid).user_id);
 delete env.LINKEDIN_CLIENT_SECRET;
 assert.equal((await request(site+'/signin/linkedin?lang=de')).status,404);
});
