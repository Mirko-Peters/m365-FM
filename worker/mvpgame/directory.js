// Public MVP search only. Never fetch private profiles, bios or contacts.
// A complete UTC edition replaces the previous one in a single D1 write.
import {roleOf} from './public/meeting.js';
import {catalog,topicIds} from './public/world.js';
const BASE='https://mavenapi-prod.microsoft.com/api/';
const SEARCH=BASE+'CommunityLeaders/search/';
const FILTERS=BASE+'SiteContent/SearchFilters/';
export const PHOTO='https://images.mvp.microsoft.com/';
export const GUID=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const PAGE=250;
export const groups={
 'Microsoft Azure':'azure','M365':'m365','Security':'security',
 'Microsoft Foundry':'ai','Data Platform':'data','Business Applications':'business',
 'Developer Technologies':'dev','Cloud and Datacenter Management':'infra',
 'Windows and Devices':'infra','Windows Development':'dev','Internet of Things':'infra',
};
export const areas={apps:['Power Apps'],bi:['Power BI'],fabric:['Microsoft Fabric'],
 copilot:['M365 Copilot','M365 Copilot Extensibility','Copilot Studio','Microsoft Security Copilot']};
const names=s=>String(s||'').normalize('NFC').replace(/[\p{C}]/gu,'').replace(/\s+/g,' ').replace(/^[ -]+|[ -]+$/g,'').slice(0,125);
function ensure(ok,msg){if(!ok)throw new Error('MVP-Verzeichnis: '+msg);}
export function profile(p){
  const id=String(p.userProfileIdentifier||'').toLowerCase();
  if(!GUID.test(id)||p.isPrivate||!p.tenants?.includes('MVP'))return;
  const regular=names([p.firstName,p.lastName].join(' '));
  const local=names([p.localizedFirstName,p.localizedLastName].join(' '));
  const name=p.screenNameLocalized?(local||regular):(regular||local);
  if(!name||/@|:\/\//.test(name))return;
  return {id,name,region:names(p.addressCountryOrRegionName),
    photo:String(p.profilePictureUrl||'').split('?')[0].toLowerCase()===PHOTO+id,topics:[],fields:[]};
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function request(url,body){
  for(let n=0;n<3;n++){
    const response=await fetch(url,{headers:{'accept':'application/json','content-type':'application/json',
        'user-agent':'MVP-Rush/1.0 (public MVP directory, monthly)'},signal:AbortSignal.timeout(20000),
      ...(body?{method:'POST',body:JSON.stringify(body)}:{})});
    if(response.ok)return response.json();
    const header=response.headers.get('retry-after');
    if(response.status<500&&response.status!==429||n===2||header&&(!/^\d+$/.test(header)||+header>45))
      throw new Error('MVP-Verzeichnis HTTP '+response.status);
    await response.body?.cancel();
    await wait(Math.max(1000*3**n,1000*Number(header)));
  }
}
export async function search(client,group,focus){
  const data={searchKey:'',academicInstitution:'',program:['MVP'],countryRegionList:[],
    stateProvinceList:[],languagesList:[],milestonesList:[],academicCountryRegionList:[],
    technologyFocusAreaList:focus||[],industryFocusList:[],technicalExpertiseList:[],
    technologyFocusAreaGroupList:group?[group]:[]};
  const seen=new Map(),edges=[];
  let count;
  async function page(index,size){
    const res=await client(SEARCH,{...data,pageIndex:index,pageSize:size});
    const rows=res.communityLeaderProfiles;
    count??=res.filteredCount;
    ensure(count===res.filteredCount&&Number.isInteger(count)&&count>0&&count<=20000&&
      Array.isArray(rows)&&rows.length===Math.min(size,count-size*(index-1)),'Unvollständige Suchseite');
    let overlap=false;
    for(const row of rows){
      const id=String(row.userProfileIdentifier).toLowerCase();
      if(seen.has(id))overlap=true;
      seen.set(id,profile(row));
    }
    return overlap;
  }
  for(let i=1;i===1||(i-1)*PAGE<count;i++){
    if(await page(i,PAGE))edges.push((i-1)*PAGE);
  }
  // Sorting by first name isn't stable across pages. Re-read only a small
  // window straddling a boundary where a result appeared on both pages.
  for(const pos of edges){
    if(seen.size===count)break;
    const distance=n=>Math.min(pos%n,n-pos%n);
    let width=50;
    for(let n=51;n<=120;n++)if(distance(n)>distance(width))width=n;
    await page(Math.floor(pos/width)+1,width);
  }
  ensure(seen.size===count,'Trefferzahl stimmt nicht');
  return seen;
}
export async function assemble(client=request){
  const fields=(await client(FILTERS)).data.technologyFocusAreas.filter(x=>x.tenantName==='MVP');
  ensure(Object.keys(groups).every(g=>fields.some(f=>f.technologyFocusAreaGroupName===g))&&
    Object.values(areas).flat().every(a=>fields.some(f=>f.technologyName===a)),'Technologiefilter haben sich geändert');
  const people=await search(client);
  const jobs=[...Object.entries(groups).map(([g,t])=>[t,g,null,g]),
    ...Object.entries(areas).map(([t,list])=>[t,null,list,list.length===1?list[0]:'Copilot'])];
  // Two independent searches at most. Keep only the allowlisted fields.
  for(let k=0;k<jobs.length;k+=2){
    const batch=jobs.slice(k,k+2);
    const answers=await Promise.all(batch.map(([,g,a])=>search(client,g,a)));
    for(let j=0;j<batch.length;j++){
      const [topic,,,field]=batch[j];
      for(const [id,found] of answers[j]){
        const p=people.get(id);
        if(!p||!found)continue;
        if(!p.topics.includes(topic))p.topics.push(topic);
        if(!p.fields.includes(field))p.fields.push(field);
      }
    }
  }
  const profiles=Array.from(people.values()).filter(p=>p&&p.topics.length);
  profiles.sort((a,b)=>a.id.localeCompare(b.id));
  return {schema:1,updatedAt:new Date().toISOString(),found:people.size,profiles};
}
export function validate(data,before){
  const db=catalog(data);
  ensure(data.schema===1&&db.size>=1000&&Object.keys(db.people).length===db.size&&db.size>=data.found*.95,'Unvollständig');
  ensure(!before||db.size>=before.size*.80,'Starker Rückgang');
  for(const t of topicIds)ensure(db.pools[t].length>=5&&(!before||db.pools[t].length>=before.pools[t].length*.6),'Lücke bei '+t);
  return db;
}
let memory;
const cache=(env,db)=>{memory={env:env.DB,db,until:Date.now()+15*60*1000};return db;};
const now=()=>Math.floor(Date.now()/1000);
export const due=(stamp,at=new Date().toISOString())=>!stamp||stamp.slice(0,7)<at.slice(0,7);
async function read(env){
  const row=await env.DB.prepare('SELECT snapshot FROM mvp_game_directory WHERE id=1').first();
  return row?.snapshot?cache(env,catalog(JSON.parse(row.snapshot))):null;
}
// A public landing request may use the published edition. If the first
// sync hasn't completed yet, render the illustrated cover without starting
// a remote crawl in the critical path.
export async function featuredEdition(env){
  if(!env.DB)return null;
  if(memory?.env===env.DB&&Date.now()<memory.until)return memory.db;
  return read(env);
}
export async function directory(env,checkVersion=false){
  const cached=memory;
  if(cached&&cached.env===env.DB&&Date.now()<cached.until){
    // Other Cloudflare isolates may have published a new edition. Check the
    // small timestamp before issuing an MVP, even during the cache window.
    if(!checkVersion)return cached.db;
    const meta=await env.DB.prepare('SELECT stamp FROM mvp_game_directory WHERE id=1').first();
    if(meta?.stamp===cached.db.date)return cached.db;
  }
  const previous=await read(env);
  if(previous)return previous;
  await refresh(env);
  return read(env);
}
export async function refresh(env,reader=assemble){
  const d=env.DB;
  const meta=await d.prepare('SELECT stamp,lease FROM mvp_game_directory WHERE id=1').first();
  if(!due(meta?.stamp)||meta?.lease>now())return {skipped:'aktuell oder in Arbeit'};
  const lease=now()+360;
  const claimed=await d.prepare("INSERT INTO mvp_game_directory(id,stamp,lease) VALUES(1,'',?) ON CONFLICT(id) DO UPDATE SET lease=excluded.lease WHERE lease<=? AND stamp=?")
    .bind(lease,now(),meta?.stamp||'').run();
  if(!claimed.meta.changes)return {skipped:'in Arbeit'};
  try{
    const previous=await read(env),data=await reader();
    const db=validate(data,previous);
    const changed=await d.prepare('UPDATE mvp_game_directory SET snapshot=?,stamp=?,lease=0 WHERE id=1 AND lease=?')
      .bind(JSON.stringify(data),data.updatedAt,lease).run();
    if(changed.meta.changes)cache(env,db);
    return {profiles:db.size,stamp:db.date};
  }catch(error){
    await d.prepare('UPDATE mvp_game_directory SET lease=? WHERE id=1 AND lease=?').bind(now()+90,lease).run();
    throw error;
  }
}
const lower=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
export function listing(db,url,excluded=new Set()){
  const term=lower((url.searchParams.get('q')||'').trim().slice(0,55));
  const topic=url.searchParams.get('topic'),role=url.searchParams.get('role');
  const page=Math.min(1000,Math.max(0,parseInt(url.searchParams.get('page'),10)||0));
  const list=Object.values(db.people).filter(p=>!excluded.has(p.id)&&(!role||roleOf(p.id)===role)&&(!topic||p.topics.includes(topic))&&
      (!term||lower([p.name,p.region,...p.fields].join(' ')).includes(term)));
  list.sort((a,b)=>a.name.localeCompare(b.name,'de'));
  return {updatedAt:db.date,total:db.size,found:list.length,page,profiles:list.slice(page*16,page*16+16)};
}
