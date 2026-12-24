import test from 'node:test';
import assert from 'node:assert/strict';
import {mountFirebaseCheck} from '../../../assets/firebase-check.js';

function fixture(){
  const account={textContent:'initial'},status={textContent:'ready'},calls=[],buttons=['account','google','github','renew','logout'].map(action=>({
    dataset:{action},disabled:false,addEventListener(type,fn){this.click=fn;}
  }));
  const root={querySelector:s=>s==='#firebase-check-account'?account:status,querySelectorAll:()=>buttons,setAttribute(k,v){this[k]=v;}};
  let user={id:7,name:'Test person',email:'private@example.invalid',token:'never show'},failure=null,hold=null;
  const client={async signIn(provider){calls.push(['signin',provider]);if(hold)await hold;if(failure)throw failure;},
    async renew(){calls.push(['renew']);return false;},async logout(){calls.push(['logout']);user=null;}};
  const config={api:'https://api-dub.m365.fm',lang:'de',firebase:{module:'/assets/firebase-auth.js?v=fixture',providers:{google:true,github:false}}};
  const controller=mountFirebaseCheck(root,config,{loadClient:async()=>{calls.push(['load']);return {createFirebaseClient(settings,options){
    assert.equal(settings,config.firebase);assert.deepEqual(options,{api:config.api,lang:'de'});return client;}};},
    send:async(url,options)=>{calls.push(['fetch',url,options]);assert.equal(url,config.api+'/api/me');return Response.json({user});}});
  return {controller,root,buttons,account,status,calls,client,setFailure:e=>failure=e,hold:p=>hold=p};
}

test('opening the test page performs no requests, SDK imports or authentication',async()=>{
  const x=fixture();assert.deepEqual(x.calls,[]);assert.equal(x.account.textContent,'initial');
  assert.equal(x.buttons.find(b=>b.dataset.action==='github').disabled,true);
  await x.controller.run('github');await x.controller.run('link');assert.deepEqual(x.calls,[]);
});

test('account read uses the existing cookie and displays only ID/name without loading auth',async()=>{
  const x=fixture();await x.controller.run('account');assert.equal(x.calls.length,1);
  assert.equal(x.calls[0][2].credentials,'include');assert.equal(x.calls[0][2].cache,'no-store');
  assert.equal(x.account.textContent,'Community-Konto: Test person · ID 7');
  assert.doesNotMatch(x.account.textContent,/private@|never show/);assert.equal(x.root['aria-busy'],'false');
});

test('explicit login, renewal and logout reuse the final client without extra mutation APIs',async()=>{
  const x=fixture();await x.controller.run('google');assert.deepEqual(x.calls.slice(0,2),[['load'],['signin','google']]);
  assert.equal(x.status.textContent,'Anmeldung erfolgreich.');
  await x.controller.run('renew');assert.match(x.status.textContent,/Keine erneuerbare/);
  await x.controller.run('logout');assert.equal(x.account.textContent,'Aktuell nicht angemeldet.');
  assert.equal(x.calls.filter(c=>c[0]==='load').length,1);
  assert.deepEqual(x.calls.filter(c=>['signin','renew','logout'].includes(c[0])),[['signin','google'],['renew'],['logout']]);
});

test('allowlist denial is explained; raw provider errors and credentials are never displayed',async()=>{
  const x=fixture();x.setFailure(Object.assign(Error('private credential'),{code:'firebase_test_not_allowed'}));
  await x.controller.run('google');assert.match(x.status.textContent,/nicht für den Test freigegeben/);
  assert.doesNotMatch(x.status.textContent,/private credential/);assert.equal(x.root['aria-busy'],'false');
  x.setFailure(Error('secret upstream response'));await x.controller.run('google');
  assert.doesNotMatch(x.status.textContent,/secret upstream/);assert.match(x.status.textContent,/erneut versuchen/);
});

test('one pending action prevents a second popup or logout from racing it',async()=>{
  const x=fixture();let release;x.hold(new Promise(r=>{release=r;}));
  const first=x.controller.run('google');await Promise.resolve();await Promise.resolve();
  await x.controller.run('google');await x.controller.run('logout');
  release();await first;assert.equal(x.calls.filter(c=>c[0]==='signin').length,1);
  assert.equal(x.calls.filter(c=>c[0]==='logout').length,0);assert.equal(x.root['aria-busy'],'false');
});
