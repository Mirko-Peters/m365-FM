import {finalBrief} from './format.js';
import {products,kits,cli,sources} from './product-data.js';
export const GEAR=Object.create(null);
export const CATEGORIES={cloud:'Azure-Kataloge',apps:'Microsoft-Tools',toys:'PowerToys',it:'Sysinternals',cli:'Azure CLI',sdk:'Azure SDK',arm:'Azure Resource Manager',azps:'Azure PowerShell',graph:'Microsoft Graph PowerShell',pac:'Power Platform CLI',win:'Windows CMD',gh:'GitHub CLI'};
export const GEAR_LIMIT=10;
export const GEAR_EFFECTS=['Tempo','Planung','Qualität','Erster Auftrag','Zweiter Auftrag','Letzter Auftrag','Ohne Boost','Volle Ladung','Item-Kombo','Fachbonus','Taktikkonter','Themenwechsel'];
// Easy, player-controlled triggers give +1. More specific windows grant
// +2. Full charge, item combos and counters require extra commitment.
const LICENSE=[1,1,1,2,2,2,1,3,3,2,3,2];
const hash=s=>{
 let n=2166136261;
 for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;
 return n;
};
const inventory=[];
function register(name,topic,category,source,key='',language=''){
 const token=hash(language+'|'+name);
 const id=key||'svc-'+token.toString(36);
 if(GEAR[id])throw Error('Duplicate product ID '+id);
 const label=language?name+' · '+language:name;
 const p={id,name:label,product:label,topic,category,source,language,effect:token%12,license:LICENSE[token%12],
   short:token.toString(36).toUpperCase().padStart(7,'0'),hue:key?0:token%115-57,alt:Math.floor(token/12)%3};
 GEAR[id]=p;
 inventory.push(p);
}
for(const row of products)register(...row);
for(const name of cli)register(name,'azure','cli','cli');
for(const [language,name] of kits)register(name,'dev','sdk','azsdk','',language);
const weight=p=>!p.id.startsWith('svc-')?0:p.category==='cloud'?1:p.category==='apps'?2:3;
export const GEAR_LIST=inventory.sort((a,b)=>weight(a)-weight(b)||a.name.localeCompare(b.name,'en'));
const mainSets=new Set(['cloud','apps','toys','it']);
export function productPools(topic){
 const all=GEAR_LIST.filter(p=>p.topic===topic);
 const core=all.filter(p=>mainSets.has(p.category));
 return {all,core};
}
export const productGroup=Object.fromEntries(Object.keys(CATEGORIES).map(key=>[key,GEAR_LIST.filter(p=>p.category===key).length]));
export function documentation(p){
 if(['azgallery','graphgallery'].includes(p.source))return 'https://www.powershellgallery.com/packages/'+encodeURIComponent(p.name);
 if(['it','tools2','cli','azsdk','winget','ghcli','powerplatform','providers'].includes(p.source))return sources[p.source];
 return 'https://learn.microsoft.com/search/?terms='+encodeURIComponent(p.name);
}
export function productExtra(b,side,m,f,counter,different,combo){
 const p=GEAR[f.product||f.gear];
 if(!p)return 0;
 const n=b.rounds.length;
 return p.license*Number([m.tactic===0,m.tactic===1,m.tactic===2,n===0,n===1,finalBrief(b),m.boost===0,m.boost===3,combo,
   f.topics.includes(b.tasks[n]),counter,different][p.effect]);
}

// Artwork is chosen by function. The seed only supplies variations for
// unclassified tools, keeping the visual stable across clients and editions.
const cloudMotifs=[
 /storage|file|cloud|archive|vault/i,/database|cosmos|redis|postgres|sql|warehouse|mongo|kusto|data/i,
 /container|kubernetes|registry|openshift|aks\b/i,/network|dns|route|vpn|relay|express|front door|internet|\bip /i,
 /function|serverless|event|logic|trigger/i,/foundry|cognitive|ai\b|speech|machine learn|intelli/i,
 /security|key vault|sentinel|defender|policy|firewall|identit|entra|protection|access/i,
 /machine|scale|hci|replicat|desktop|\bvm/i,/pipeline|devops|deploy|test|migration|move/i,
 /message|mail|communication|notification|bus|hub/i,/monitor|analy|dashboard|insight|metric|grafana|alert|advisor/i,
 /iot|satellite|edge|orbital|map|signal/i
];
export function gearArt(p,index){
 if(!p.id.startsWith('svc-'))return ['gear',index];
 const n=p.name,c=p.category,variant=parseInt(p.short,36)%12;
 if(c==='cloud'||c==='arm'){
  const motif=[2,4,6,9,11,10,1,5,3,8,7,0].find(i=>cloudMotifs[i].test(n));
  return ['cloudkit',motif??variant];
 }
 if(c==='apps'&&p.alt<2&&!/^(?:Azure|Microsoft Graph|PowerShell|Windows)/.test(n))return ['gear',index];
 if(c==='graph'||/graph|node|branch/i.test(n))return ['toolkit',7];
 if(c==='pac'||/studio|site|app |page/i.test(n))return ['toolkit',6];
 if(/shell|terminal|cli\b|console|command/i.test(n))return ['toolkit',0];
 if(/network|connect|port|socket|http/i.test(n))return ['toolkit',4];
 if(/storage|file|folder|disk|copy/i.test(n))return ['toolkit',8];
 if(/package|\bsdk\b|artifact|bundle/i.test(n))return ['toolkit',1];
 return ['toolkit',variant];
}
