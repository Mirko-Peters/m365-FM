import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../../../assets/community.js',import.meta.url),'utf8');
function fixture(enabled=true){
  const handlers={},calls=[],removed=[],nav=[];
  const C={api:'https://api-dub.m365.fm',lang:'de',...(enabled?{firebase:{module:'https://local.invalid/unavailable.js',providers:{google:true}}}:{})};
  const document={readyState:'complete',documentElement:{lang:'de'},addEventListener:(name,fn)=>{handlers[name]=fn;},getElementById:()=>null};
  const location={href:'https://www.m365.fm/de/community/',origin:'https://www.m365.fm',hash:'',assign:url=>nav.push(url),reload:()=>nav.push('reload')};
  const context=vm.createContext({window:{M365C:C},document,location,navigator:{},URL,URLSearchParams,Promise,setTimeout,clearTimeout,
    sessionStorage:{removeItem:key=>removed.push(key)},localStorage:{removeItem:key=>removed.push(key)},
    fetch:async(url,init)=>{calls.push({url,init});return Response.json({ok:true});}});
  const end=source.lastIndexOf('})();');assert.ok(end>0);
  const instrumented=source.slice(0,end)+'globalThis.testHooks={beforeAccountChange,signOut,firebaseReady};'+source.slice(end);
  new vm.Script(instrumented,{importModuleDynamically:async()=>{throw Error('asset unavailable');}}).runInContext(context);
  return {context,handlers,calls,removed,nav,location};
}
test('failed optional module import preserves legacy OAuth navigation',async()=>{
  const x=fixture();await x.context.testHooks.firebaseReady;
  const href='https://api-dub.m365.fm/auth/login/google?return='+encodeURIComponent(x.location.href);
  const link={href,target:'',getAttribute:()=>null,setAttribute:()=>{},removeAttribute:()=>{},hasAttribute:()=>false};
  let prevented=false;
  x.handlers.click({button:0,target:{closest:()=>link},preventDefault:()=>{prevented=true;}});
  await new Promise(r=>setImmediate(r));
  assert.equal(prevented,true);assert.deepEqual(x.nav,[href]);assert.ok(x.removed.includes('m365.firebase.session.v1'));
});
test('failed optional module import cannot block existing account actions or cookie logout',async()=>{
  const x=fixture();await x.context.testHooks.firebaseReady;let operations=0;
  await x.context.testHooks.beforeAccountChange(async()=>{operations++;return {s:200};});
  await x.context.testHooks.signOut();assert.equal(operations,1);
  assert.equal(x.calls.length,1);assert.equal(x.calls[0].url,'https://api-dub.m365.fm/api/logout');
  assert.equal(x.calls[0].init.credentials,'include');assert.equal(x.calls[0].init.headers['x-requested-with'],'m365');
  assert.deepEqual(x.nav,['reload']);
});
test('disabled Firebase leaves the existing account/logout path operational',async()=>{
  const x=fixture(false);let operations=0;
  await x.context.testHooks.beforeAccountChange(async()=>{operations++;return {s:200};});
  await x.context.testHooks.signOut();assert.equal(operations,1);assert.equal(x.calls.length,1);assert.deepEqual(x.nav,['reload']);
});
