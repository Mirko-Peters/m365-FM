// Read-only launch checks for the two app configurations and both public HTTPS associations.
import {existsSync, readFileSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {checkConfig,id} from './firebase.mjs'

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
export const origin='https://mvprush.m365.fm'
export const languages=['en','ar','de','es','fr','he','id','it','ja','ko','nl','pl','pt','ru','uk']
function assert(value,message) {if(!value)throw new Error(message)}
const configFiles=['android/app/google-services.json','ios/MVPRush/GoogleService-Info.plist']

export function pair(dir=root,expected=null){
 const [android,ios]=configFiles.map(f=>join(dir,f))
 if(!existsSync(android)&&!existsSync(ios))return null
 assert(existsSync(android)&&existsSync(ios),'Nur eine SDK-Datei vorhanden.')
 let target,number,app
 const data=readFileSync(android,'utf8')
 try{
  const {project_info,client}=JSON.parse(data)
  target=project_info.project_id
  number=String(project_info.project_number)
  app=client.find(c=>c.client_info?.android_client_info?.package_name===id).client_info.mobilesdk_app_id
 }catch{throw new Error('Android-Konfiguration ungültig.')}
 assert(typeof target==='string'&&/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(target)&&/^\d+$/.test(number),'Projektkennung fehlt.')
 assert(!expected||expected===target,'Die SDK-Dateien gehören zu einem anderen Projekt.')
 assert(typeof app==='string'&&app.startsWith('1:'+number+':android:'),'Paket und Firebase-App passen nicht zusammen.')
 checkConfig('android',data,target,app)
 const plist=readFileSync(ios,'utf8')
 const iosApp=/<key>\s*GOOGLE_APP_ID\s*<\/key>\s*<string>([^<>]+)<\/string>/.exec(plist)?.[1]?.trim()
 assert(iosApp&&iosApp.startsWith('1:'+number+':ios:'),'Die Apps haben unterschiedliche Projektnummern.')
 checkConfig('ios',plist,target,iosApp)
 return target
}

export function google(data,certificate){
 const entry=Array.isArray(data)&&data.find(row=>row.relation?.includes('delegate_permission/common.handle_all_urls')&&
     row.target?.namespace==='android_app'&&row.target?.package_name===id)
 assert(entry,'Verknüpfung für das Android-Paket fehlt.')
 const certs=entry.target.sha256_cert_fingerprints
 assert(Array.isArray(certs)&&certs.length>0&&certs.every(v=>/^([A-F0-9]{2}:){31}[A-F0-9]{2}$/.test(v)&&new Set(v.split(':')).size>=2),
    'Ungültiger SHA-256-Fingerabdruck.')
 if(certificate)assert(certs.includes(certificate.toUpperCase()),'Play-App-Signing-Fingerabdruck fehlt.')
 return !!certificate
}
export function apple(data,team){
 const items=data?.applinks?.details
 const entry=Array.isArray(items)&&items.find(d=>Array.isArray(d?.appIDs)&&d.appIDs.some(v=>typeof v==='string'&&
    /^[A-Z0-9]{10}[.]/.test(v)&&v.slice(11)===id&&(!team||v.slice(0,10)===team)))
 assert(entry,'Zugehörige Apple-App-ID fehlt.')
 const routes=new Set(entry.components?.filter(x=>!x.exclude).map(x=>x['/']))
 for(const lang of languages)for(const path of ['play/','cards/*','card/*','win/*','challenge/*']){
  const start=lang==='en'?'/':'/'+lang+'/'
  assert(routes.has(start+path),'Universal Link fehlt für '+start+path)
 }
 return !!team
}

async function remote(name,validate,expected,log){
 const url=origin+'/.well-known/'+name
 const reply=await fetch(url,{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)})
 if(reply.status===404){log(name+' · noch nicht freigeschaltet');return false}
 assert(reply.ok&&/^application\/json(?:$|;)/i.test(reply.headers.get('content-type')||''),name+' hat kein abrufbares JSON.')
 const json=await reply.text()
 assert(json.length<=128*1024,'Zu große Verknüpfungsdatei.')
 const match=validate(JSON.parse(json),expected)
 log(name+' · '+(match?'Kennung stimmt überein':'Struktur korrekt, keine Vergleichskennung angegeben'))
 return match
}

export async function inspect(argv,{log=console.log,env=process.env,dir=root}={}){
 const options=new Set(argv)
 for(const value of options)assert(['--live','--strict'].includes(value),'Erlaubte Optionen sind --live und --strict.')
 const project=pair(dir,env.MVP_FIREBASE_PROJECT_ID)
 log(project?'Android und iOS · identisches Projekt '+project:'Vorschau · keine Firebase-Konfiguration')
 const flags=[!!project]
 if(options.has('--live')||options.has('--strict')){
  for(const [name,fn,expected] of [
   ['assetlinks.json',google,env.MVP_ANDROID_CERT_SHA256],
   ['apple-app-site-association',apple,env.MVP_APPLE_APP_ID_PREFIX]
  ]){
   try{flags.push(await remote(name,fn,expected,log))}
   catch(error){flags.push(false);log(name+' · Prüfung fehlgeschlagen')}
  }
 }
 if(options.has('--strict'))assert(flags.every(Boolean)&&!!env.MVP_FIREBASE_PROJECT_ID,
     'Vor der Freigabe müssen Projekt, beide Apps, App-ID-Präfix und Play-Zertifikat übereinstimmen.')
 return flags
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 inspect(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1})
}
