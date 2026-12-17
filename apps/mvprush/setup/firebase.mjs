// Deliberately local. The OAuth credentials always remain with the Firebase CLI.
import {spawnSync} from 'node:child_process'
import {existsSync, readFileSync, writeFileSync, lstatSync, mkdtempSync, rmSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'

const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'..')
// A local owner lock in the private kit takes precedence over shell defaults.
export function readOwner(directory=here,variables=process.env){
 const local=safeFile(join(directory,'.firebase-owner'))
 const email=(local??variables.MVP_FIREBASE_ACCOUNT??'').trim()
 requireThat(email.length<=254&&/^[a-zA-Z0-9][a-zA-Z0-9.+_-]*@[a-zA-Z0-9-]+(?:[.][a-zA-Z0-9-]+)+$/.test(email),
     'Vor der Einrichtung die Google-Kontoadresse in MVP_FIREBASE_ACCOUNT setzen.')
 return email
}
export const id='fm.m365.mvprush'
const platforms=[
 {platform:'android',label:'Android',field:'packageName',arg:'--package-name',dest:'android/app/google-services.json'},
 {platform:'ios',label:'iOS',field:'bundleId',arg:'--bundle-id',dest:'ios/MVPRush/GoogleService-Info.plist'}
]
const usage='node firebase.mjs PROJEKT-ID [--create [--organization NUMMER]] [--apply]'
function requireThat(condition,message){if(!condition)throw new Error(message)}
export function parameters(argv){
 const [project,...options]=argv
 requireThat(typeof project==='string' && /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(project),usage)
 const params={project,apply:false,create:false,organization:null}
 while(options.length){
  switch(options.shift()){
   case '--create':params.create=true;break
   case '--apply':params.apply=true;break
   case '--organization':params.organization=options.shift();requireThat(/^[1-9]\d{1,20}$/.test(params.organization??''),usage);break
   default:throw new Error(usage)
  }
 }
 requireThat(!params.organization||params.create,usage)
 return params
}
function cli(args){
 const bin=join(here,'node_modules/firebase-tools/lib/bin/firebase.js')
 requireThat(existsSync(bin),'Zuerst im Ordner setup npm ci --ignore-scripts ausführen.')
 requireThat(!process.env.FIREBASE_TOKEN&&!process.env.GOOGLE_APPLICATION_CREDENTIALS,
  'Bitte in einer Shell ohne FIREBASE_TOKEN und GOOGLE_APPLICATION_CREDENTIALS starten.')
 // Running the CLI in a new private directory avoids inherited project aliases,
 // local firebase.json hooks and SDK configuration written to other projects.
 const dir=mkdtempSync(join(tmpdir(),'rush-firebase-'))
 try{
  const result=spawnSync(process.execPath,[bin,...args],{cwd:dir,encoding:'utf8',timeout:240000,maxBuffer:16*1024*1024,
   env:{...process.env,NO_COLOR:'1',CI:'1',FIREBASE_CLI_DISABLE_UPDATE_CHECK:'1'}})
  let response
  try{response=JSON.parse(result.stdout)}catch{}
  requireThat(result.status===0&&response?.status==='success',
   args[0]==='projects:list'?'Anmeldung oder Projektzugriff fehlt. Im Ordner setup npm run login bzw. npm run add-account ausführen und die Firmenadresse wählen.':
    args[0]+' fehlgeschlagen. Berechtigungen und Projekt in der Firebase Console prüfen. Ein erneuter Lauf übernimmt vorhandene Apps.')
  return response.result
 }finally{rmSync(dir,{recursive:true,force:true})}
}
const plistValue=(text,key)=>{
 const matches=[...text.matchAll(new RegExp('<key>\\s*'+key+'\\s*</key>\\s*<string>([^<>]*)</string>','g'))]
 return matches.length===1?matches[0][1].trim():undefined
}
export function checkConfig(platform,text,project,appId){
 const bad='Unerwartete '+platform+'-Konfiguration. Projekt und App-ID prüfen.'
 requireThat(typeof text==='string'&&text.length<1_000_000&&!text.includes('PRIVATE KEY'),bad)
 const number=appId.split(':')[1]
 if(platform==='android'){
  let data
  try{data=JSON.parse(text)}catch{throw new Error(bad)}
  const clients=data?.client
  const rows=Array.isArray(clients)?clients.filter(x=>x?.client_info?.android_client_info?.package_name===id):[]
  requireThat(data?.project_info?.project_id===project&&String(data?.project_info?.project_number)===number&&rows.length===1&&
   rows[0].client_info.mobilesdk_app_id===appId&&rows[0].api_key?.some(x=>x.current_key),bad)
 }else{
  requireThat(platform==='ios'&&plistValue(text,'BUNDLE_ID')===id&&plistValue(text,'PROJECT_ID')===project&&
   plistValue(text,'GOOGLE_APP_ID')===appId&&plistValue(text,'GCM_SENDER_ID')===number&&!!plistValue(text,'API_KEY'),bad)
 }
}
function safeFile(path){
 try{
  const info=lstatSync(path)
  requireThat(info.isFile()&&!info.isSymbolicLink()&&info.size<1_000_000,'Unzulässige Zieldatei.')
  return readFileSync(path,'utf8')
 }catch(e){if(e.code==='ENOENT')return null;throw e}
}
export async function provision(argv,{run=cli,folder=root,log=console.log}={}){
 const {project,apply,create,organization}=parameters(argv)
 const account=readOwner()
 const issue=(...args)=>run([...args,'--account',account,'--non-interactive','--json'])
 const command=(...args)=>issue(...args,'--project',project)
 log((apply?'Einrichtung':'Vorschau')+' · '+account+' · '+project+' · '+id)
 const list=()=>issue('projects:list')
 const find=rows=>{requireThat(Array.isArray(rows),'Firebase-Projektliste nicht verfügbar.');return rows.find(p=>p.projectId===project)}
 let target=find(await list())
 requireThat(!target||!create,'Projekt bereits vorhanden. Für dieses Projekt --create und --organization weglassen.')
 requireThat(target||create,'Projekt nicht im Konto gefunden. Für eine Neuanlage ausdrücklich --create angeben.')
 const files=platforms.map(p=>({...p,path:join(folder,p.dest),old:safeFile(join(folder,p.dest))}))
 if(!target){
  requireThat(files.every(f=>f.old===null),'Vor der Neuanlage vorhandene Konfigurationen prüfen.')
  log('Neues Projekt MVP Rush'+(organization?' in Organisation '+organization:' ohne explizite Google-Cloud-Organisation'))
  if(apply){
   await issue('projects:create',project,'--display-name','MVP Rush',...(organization?['--organization',organization]:[]))
   target=find(await list())
   requireThat(target,'Neues Projekt noch nicht sichtbar. Später ohne --create erneut ausführen.')
  }
 }
 if(target)requireThat(/^\d+$/.test(String(target.projectNumber))&&(!target.state||target.state==='ACTIVE'),'Projekt ist nicht aktiv.')
 const appList=async spec=>{
  if(!target)return null
  const rows=await command('apps:list',spec.platform)
  requireThat(Array.isArray(rows),'App-Liste fehlt.')
  const matches=rows.filter(x=>x[spec.field]===id)
  requireThat(matches.length<2,'Mehrdeutige App-Zuordnung.')
  const x=matches[0]
  if(x)requireThat((!x.state||x.state==='ACTIVE')&&(!x.projectId||x.projectId===project)&&
   typeof x.appId==='string'&&new RegExp('^1:'+target.projectNumber+':'+spec.platform+':[A-Za-z0-9_-]+$').test(x.appId),'App gehört nicht zum gewählten Projekt oder ist inaktiv.')
  return x
 }
 for(const spec of files){
  spec.app=await appList(spec)
  if(spec.old!==null){
   requireThat(spec.app,'Vorhandene SDK-Datei hat keine zugehörige App.')
   checkConfig(spec.platform,spec.old,project,spec.app.appId)
  }
  log(spec.label+' · '+(spec.app?'vorhandene App verwenden':'registrieren')+' · '+spec.dest)
 }
 if(!apply){log('Vorschau abgeschlossen. Keine Änderungen. Mit --apply ausführen, wenn die Auswahl stimmt.');return}
 for(const spec of files){
  if(!spec.app){
   await command('apps:create',spec.platform,'MVP Rush '+spec.label,spec.arg,id)
   spec.app=await appList(spec)
   requireThat(spec.app,'Die neue App ist noch nicht sichtbar. Bitte später ohne --create erneut ausführen.')
  }
  const file=await command('apps:sdkconfig',spec.platform,spec.app.appId)
  checkConfig(spec.platform,file?.fileContents,project,spec.app.appId)
  spec.contents=file.fileContents
  requireThat(spec.old===null||spec.old===spec.contents,'Vorhandene SDK-Datei weicht ab. Die Dateien bleiben unverändert.')
 }
 // Check the pair before installing either config. Never replace user files.
 for(const spec of files)if(spec.old===null)writeFileSync(spec.path,spec.contents,{flag:'wx',mode:0o600})
 log('Android und iOS geprüft. APNs und Cloudflare separat verbinden. Keine Abrechnung eingerichtet.')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 provision(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1})
}
