import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,rmSync,readFileSync,writeFileSync,existsSync,statSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {readOwner,id,provision,parameters} from '../setup/firebase.mjs'
process.env.MVP_FIREBASE_ACCOUNT='fixture@example.com'
const account=readOwner()
const project='mvp-rush-fixture'
function fixture(t,exists=true,installed=false){
 const folder=mkdtempSync(join(tmpdir(),'rush-test-'))
 t.after(()=>rmSync(folder,{recursive:true,force:true}))
 const android=join(folder,'android/app'),ios=join(folder,'ios/MVPRush')
 for(const dir of [android,ios])mkdirSync(dir,{recursive:true})
 const state={exists,calls:[],platforms:new Set(installed?['android','ios']:[]),
  android:join(android,'google-services.json'),ios:join(ios,'GoogleService-Info.plist'),logs:[]}
 const run=args=>{
  assert.deepEqual(args.slice(-4),['--account',account,'--non-interactive','--json'])
  assert.ok(account.includes('@'))
  const [cmd,platform]=args
  state.calls.push(args)
  if(cmd==='projects:list')return state.exists?[{projectId:project,projectNumber:'123456789012',state:'ACTIVE'}]:[]
  if(cmd==='projects:create'){
   assert.equal(platform,project);assert.equal(state.exists,false);state.exists=true;return
  }
  assert.ok(state.exists)
  assert.deepEqual(args.slice(-6,-4),['--project',project])
  const isApple=platform==='ios',appId='1:123456789012:'+platform+':aa23bcd'
  switch(cmd){
   case 'apps:list':return state.platforms.has(platform)?[{appId,projectId:project,[isApple?'bundleId':'packageName']:id}]:[]
   case 'apps:create':
    assert.equal(args[3],isApple?'--bundle-id':'--package-name');assert.equal(args[4],id)
    assert.ok(!state.platforms.has(platform));state.platforms.add(platform);break
   case 'apps:sdkconfig':
    assert.equal(args[2],appId)
    if(isApple){
     const plist={GOOGLE_APP_ID:appId,PROJECT_ID:state.mismatch?'bad':project,GCM_SENDER_ID:'123456789012',BUNDLE_ID:id,API_KEY:'fixture-no-key'}
     return {fileContents:'<plist><dict>'+Object.entries(plist).map(([k,v])=>'<key>'+k+'</key>\n<string>'+v+'</string>').join('')+'</dict></plist>'}
    }
    return {fileContents:JSON.stringify({project_info:{project_id:project,project_number:'123456789012'},client:[
     {client_info:{mobilesdk_app_id:appId,android_client_info:{package_name:id}},api_key:[{current_key:'fixture-no-key'}]}]})}
   default:throw Error(cmd)
  }
 }
 state.go=(...options)=>provision([project,...options],{folder,run,log:m=>state.logs.push(m)})
 return state
}
test('A preview of a new project cannot create or change anything',async t=>{
 const x=fixture(t,false);await x.go('--create')
 assert.deepEqual(x.calls.map(c=>c[0]),['projects:list'])
 assert.ok(!existsSync(x.android)&&!existsSync(x.ios))
})
test('Provision once with explicit organization, re-use both registrations on rerun',async t=>{
 const x=fixture(t,false)
 await x.go('--create','--organization','12345','--apply')
 assert.deepEqual(x.calls[1].slice(0,6),['projects:create',project,'--display-name','MVP Rush','--organization','12345'])
 assert.deepEqual([...x.platforms],['android','ios'])
 for(const path of [x.android,x.ios]){
  assert.ok(readFileSync(path,'utf8').includes(id))
  if(process.platform!=='win32')assert.equal(statSync(path).mode&0o777,0o600)
 }
 await x.go('--apply')
 assert.equal(x.calls.filter(c=>c[0].endsWith(':create')).length,3)
 assert.ok(!x.logs.join(' ').includes('fixture-no-key'))
})
test('Existing projects never trigger implicit creation',async t=>{
 const x=fixture(t,true,true)
 await x.go()
 assert.ok(!existsSync(x.android));assert.ok(!x.calls.some(c=>c[0].includes('create')))
 await assert.rejects(x.go('--apply','--create'),/bereits/)
 await x.go('--apply');assert.ok(existsSync(x.ios))
})
test('Wrong iOS configuration prevents installing either SDK file',async t=>{
 const x=fixture(t,true,true);x.mismatch=true
 await assert.rejects(x.go('--apply'),/Unerwartete ios/)
 assert.ok(!existsSync(x.android)&&!existsSync(x.ios))
})
test('Unrelated existing file is never overwritten',async t=>{
 const x=fixture(t,true,true);writeFileSync(x.android,'keep')
 await assert.rejects(x.go('--apply'),/Unerwartete android/)
 assert.equal(readFileSync(x.android,'utf8'),'keep');assert.ok(!existsSync(x.ios))
})
test('Missing access fails closed',async t=>{
 const x=fixture(t,false)
 await assert.rejects(x.go('--apply'),/nicht im Konto/);assert.equal(x.calls.length,1)
})
test('CLI rejects shell tokens, unrecognized flags, ambiguous IDs and non-numeric orgs',()=>{
 for(const a of [[],['test'],['abcd--'],['UPPER-case'],['x;exit'],['-pabcde'],[project,'--force'],
  [project,'--organization','42'],[project,'--create','--organization','abc']]){
   assert.throws(()=>parameters(a))
 }
})

import {pair,apple,google,languages} from '../setup/check.mjs'
import {dirname} from 'node:path'
test('Read-only checks also reject a second project or a single file',async t=>{
 const x=fixture(t,true,true)
 const dir=dirname(dirname(dirname(x.android)))
 assert.equal(pair(dir),null)
 await x.go('--apply')
 assert.equal(pair(dir,project),project)
 assert.throws(()=>pair(dir,'other-project'),/anderen Projekt/)
 writeFileSync(x.ios,readFileSync(x.ios,'utf8').replace(project,'different'))
 assert.throws(()=>pair(dir),/Unerwartete ios/)
 rmSync(x.ios)
 assert.throws(()=>pair(dir),/Nur eine/)
})
test('Each language must have all Apple universal links',()=>{
 const prefix='QWER123456'
 const components=languages.flatMap(l=>['play/','cards/*','card/*','win/*','challenge/*'].map(path=>({'/':(l==='en'?'/':'/'+l+'/')+path})))
 const response={applinks:{details:[{appIDs:[prefix+'.'+id],components}]}}
 assert.equal(components.length,75)
 assert.equal(apple(response,prefix),true)
 assert.equal(apple(response),false)
 assert.throws(()=>apple(response,'NOTTHETEAM'),/Apple/)
 components[0].exclude=true
 assert.throws(()=>apple(response,prefix),/Universal/)
})
test('Only an exact Play signing fingerprint for the game passes',()=>{
 const fp=Array.from({length:32},(_,i)=>i.toString(16).padStart(2,'0')).join(':').toUpperCase()
 const data=[{relation:['delegate_permission/common.handle_all_urls'],target:{
   namespace:'android_app',package_name:id,sha256_cert_fingerprints:[fp]}}]
 assert.equal(google(data,fp.toLowerCase()),true)
 assert.equal(google(data),false)
 assert.throws(()=>google(data,fp.slice(3)),/Play/)
 data[0].target.package_name='fm.m365.another'
 assert.throws(()=>google(data,fp),/Paket/)
})
test('Local owner lock is binding even if the global account changes',t=>{
 const dir=mkdtempSync(join(tmpdir(),'rush-owner-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 assert.throws(()=>readOwner(dir,{}),/Kontoadresse/)
 assert.throws(()=>readOwner(dir,{MVP_FIREBASE_ACCOUNT:'--token=invalid'}),/Kontoadresse/)
 const fallback={MVP_FIREBASE_ACCOUNT:'one@example.org'}
 assert.equal(readOwner(dir,fallback),'one@example.org')
 const file=join(dir,'.firebase-owner')
 writeFileSync(file,'two@example.org\n')
 assert.equal(readOwner(dir,fallback),'two@example.org')
 writeFileSync(file,'')
 assert.throws(()=>readOwner(dir,fallback),/Kontoadresse/)
})
