// Rebuild with Node 22+ and npm ci in this directory. The optional argument
// is a directory containing previously saved <key>.src snapshots for review.
import {parseHTML} from 'linkedom';
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {TOPICS} from '../public/world.js';
const sources={
 azure:'https://azure.microsoft.com/en-us/products/',
 docs:'https://learn.microsoft.com/en-us/azure/',
 region:'https://azure.status.microsoft/en-us/status',
 providers:'https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-services-resource-providers',
 learn:'https://learn.microsoft.com/api/catalog/?type=products&locale=en-us',
 apps:'https://support.microsoft.com/en-us/all-products',
 365:'https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-service-descriptions-technet-library',
 it:'https://learn.microsoft.com/en-us/sysinternals/downloads/',
 tools2:'https://learn.microsoft.com/en-us/windows/powertoys/',
 cli:'https://learn.microsoft.com/en-us/cli/azure/reference-index?view=azure-cli-latest',
 pricingpage:'https://azure.microsoft.com/en-us/pricing/',
 azgallery:'https://www.powershellgallery.com/packages/Az',
 graphgallery:'https://www.powershellgallery.com/packages/Microsoft.Graph',
 powerplatform:'https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/',
 sqltools:'https://learn.microsoft.com/en-us/sql/tools/overview-sql-tools?view=sql-server-ver17',
 winget:'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands',
 ghcli:'https://cli.github.com/manual/gh',
 toolkit:'https://learn.microsoft.com/en-us/azure/developer/',
 azsdk:'https://azure.github.io/azure-sdk/releases/latest/'
};
const clean=s=>(s||'').replace(/\s+/g,' ').trim();
const text=el=>clean(el?.textContent);
const db=new Map(),kits=[],cmd=[],extraSets=new Map();
const counts={};
const read=async key=>{
 if(process.argv[2])return readFile(join(process.argv[2],key+'.src'),'utf8');
 const r=await fetch(sources[key],{signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error(key+' HTTP '+r.status);
 return r.text();
};
const parse=async key=>parseHTML(await read(key)).document;
const alias={
 'cosmodb':'cosmosdb','sqlservermanagementstudiossms':'sqlservermanagementstudio','sqlserverdatatoolsssdt':'sqlserverdatatools',
 'msftentra':'entraid','azurevisionfoundrytools':'visioninfoundrytools','visionfoundrytools':'visioninfoundrytools',
 'azuredatafactory':'datafactory','resourcemanagertemplates':'armtemplates','azureportal':'portal',
 'entraidformerlyazuread':'entraid','entraidb2c':'activedirectoryb2c','azureattestation':'attestationservice',
 'attestation':'attestationservice','datamanagerforenergypreview':'datamanagerforenergy',
 'azureattestationservice':'attestationservice','blueprintspreview':'blueprints','playwrighttestingpreview':'playwrighttesting',
 'azurecacheforredisretirementfaq':'cacheforredis','costmanagementbilling':'costmanagementandbilling',
 'machinelearningservice':'machinelearning','purview':'purview',
 'openaiservice':'openaiinfoundrymodels','sqlserveronazurevirtualmachines':'sqlserveronvirtualmachines',
 'aiimmersivereader':'immersivereader','faceapi':'aiface','face':'aiface','languageinfoundrytools':'ailanguage',
 'languageservice':'ailanguage','documentintelligence':'aidocumentintelligence','documentintelligenceinfoundrytools':'aidocumentintelligence',
 'customvision':'aicustomvision','aispeech':'speech','speechinfoundrytools':'speech',
 'contentsafety':'aicontentsafety','aivisionfoundrytools':'visioninfoundrytools','vision':'visioninfoundrytools',
 'defenderendpoint':'defenderforendpoint','defendereasm':'defenderexternalattacksurfacemanagement',
 'defenderforexternalattacksurfacemanagement':'defenderexternalattacksurfacemanagement',
 'dynamicscontactcenter':'dynamics365contactcenter',
 'vscode':'vscode','visualstudioide':'visualstudio','azuredevopsservices':'azuredevops',
 'microsoftteams':'teams', 'powerbipro':'powerbi','visualstudiocode':'vscode','azurekubernetesserviceaks':'kubernetesservice',
 'kubernetesserviceaks':'kubernetesservice','microsoftfoundry':'foundry','microsoftdefender':'defender',
 'cognitivesearch':'aisearch','botservice':'aibotservice','activeDirectory':'entraid','activedirectory':'entraid',
 'activeDirectorydomainservices':'entradomainservices','appservices':'appservice','virtualnetworknat':'natgateway',
 'azurefunctions':'functions','sql':'sql','azurevirtualdesktop':'virtualdesktop',
 'microsoftcopilotstudio':'copilotstudio','microsoftfabric':'fabric','virtualnetworks':'virtualnetwork',
 'search':'aisearch','aivision':'visioninfoundrytools','azureaivision':'visioninfoundrytools',
 'microsoft365office':'microsoft365','microsoft365apps':'microsoft365apps',
 'contentdeliverynetworkcdn':'contentdeliverynetwork','storageaccounts':'storage',
 'virtualmachinesvms':'virtualmachines','virtualmachine':'virtualmachines','sqlmanagedinstances':'sqlmanagedinstance',
 'azureaistudio':'foundry','aifoundry':'foundry','aifoundrytools':'foundrytools',
 'activedirectoryb2c':'activedirectoryb2c','aad':'entraid','msfabric':'fabric','securitycopilot':'copilotforsecurity',
 'securitycopilotforsecurity':'copilotforsecurity','mscopilot':'copilot','openai':'openaiinfoundrymodels',
 'devopsservices':'devops','frontdoorservice':'frontdoor','keyvaults':'keyvault','microsoft365copilotchat':'microsoft365copilotchat'
};
const token=s=>s.toLowerCase().replace(/^(?:microsoft\s+)?azure\s+(?!devops)/,'').replace(/^microsoft\s+(?!365)/,'').replace(/^(?:microsoft )?(365|office 365) /,'m365 ').replace(/[^a-z0-9]+/g,'');
const keyFor=s=>alias[token(s)]||token(s);
const declared=new Map(TOPICS.map(t=>[keyFor(t.product),t]));
const replacements={
 'dotnet-maui':'.NET MAUI','azure-documentdb':'Azure DocumentDB','github-copilot':'GitHub Copilot',
 'm365-ems-advanced-threat-analytics':'Advanced Threat Analytics','mdeasm':'Microsoft Defender EASM',
 'microsoft-365-copilot':'Microsoft 365 Copilot','microsoft-365-copilot-chat':'Microsoft 365 Copilot Chat',
 'microsoft-copilot-studio':'Microsoft Copilot Studio','agent-365':'Microsoft Agent 365','agent-framework':'Microsoft Agent Framework',
 'entra-id':'Microsoft Entra ID','entra-id-protection':'Microsoft Entra ID Protection','ms-copilot':'Microsoft Copilot',
 'azure-openai':'Azure OpenAI','mscloud-sovereignty':'Microsoft Cloud for Sovereignty','mscloud-sustainability':'Microsoft Cloud for Sustainability',
 'm365-agents':'Microsoft 365 Agents','m365-education':'Microsoft 365 Education','m365-apps':'Microsoft 365 Apps',
 'entra':'Microsoft Entra','hololens':'HoloLens','intune':'Microsoft Intune','azure-us-government':'Azure Government',
 'github':'GitHub','onedrive':'OneDrive','onenote':'OneNote','microsoft-whiteboard':'Microsoft Whiteboard',
 'xbox':'Xbox','sysinternals':'Sysinternals','configuration-manager':'Configuration Manager','appsource':'AppSource',
 'security-copilot':'Microsoft Security Copilot','office-exchange':'Exchange','microsoft-defender':'Microsoft Defender',
 'defender-xdr':'Microsoft Defender XDR','ms-website':'Microsoft Websites'
};
function entry(title,key,category=''){
 const name=clean(title).replace(/[®™Â]/g,'');
 if(name.toLowerCase()==='changing directories'||name.toLowerCase()==='signing in')return;
 if(/^(Safety checks that|Continuous improvement in|Azure Cache for Redis retirement FAQ|azure\.microsoft\.com$|core$|License$|Token$)/i.test(name))return;
 if(!name||/^(All networking services|Consumer|Microsoft Websites|Accessibility|Account and billing|Devices service & repair|Security|PC Gaming|Microsoft Store & billing|Microsoft PC accessories|Examples|Microsoft 365 guidance for security & compliance|Microsoft 365 Small and Medium-sized Businesses|Azure)$/.test(name))return;
 const id=keyFor(name);
 if(!id)return;
 const first=db.get(id)||{name:declared.get(id)?.product||name,keys:[],category};
 if(!first.keys.includes(key))first.keys.push(key);
 db.set(id,first);
}
for(const t of TOPICS)entry(t.product,'base');
{
 const d=await parse('azure');let cat='';
 for(const n of d.querySelectorAll('main h2,main h3')){
   if(n.localName==='h2')cat=text(n);
   else entry(text(n),'azure',cat);
 }
}
{
 const d=await parse('docs');
 for(const n of d.querySelectorAll('[data-bi-name="product-card"] a.card-title'))entry(text(n),'docs',n.closest('[data-categories]')?.getAttribute('data-categories'));
}
{
 const d=await parse('region');let cat='';
 for(const n of d.querySelectorAll('tr')){
   if(n.classList.contains('status-category'))cat=text(n.querySelector('td'));
   else if(n.querySelector('.status-cell'))entry(text(n.querySelector('td')),'region',cat);
 }
}
{
 const d=await parse('providers');let category='';
 for(const n of d.querySelectorAll('main tr td:first-child')){
   const m=/^Microsoft\.[a-z0-9.]+/i.exec(text(n));
   if(m)extraSets.set('ARM · '+m[0],['azure','arm','providers']);
 }
 for(const n of d.querySelectorAll('main h2,main tr')){
   if(n.localName==='h2')category=text(n).replace(/ resource providers/i,'');
   else{
    const cell=n.querySelector('td:nth-child(2)');
    if(cell)for(const t of cell.querySelectorAll('a').length?cell.querySelectorAll('a'):[cell])entry(text(t),'providers',category);
   }
 }
}
for(const p of JSON.parse(await read('learn')).products)for(const x of [p,...p.children]){
 const name=replacements[x.id]||(x.id===x.name?x.name.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase()):x.name);
 entry(p.id==='dynamics-365'&&x!==p&&!name.includes('Dynamics')?'Dynamics 365 '+name:name,'learn',p.id);
}
for(const a of (await parse('apps')).querySelectorAll('main a'))if(text(a).length>1)entry(text(a),'apps','m365');
for(const a of (await parse('365')).querySelectorAll('main a')){
 const m=text(a).match(/^(.+) service descriptions?$/i);
 if(m)entry(m[1],'365','m365');
}
for(const a of (await parse('it')).querySelectorAll('main p a')){
 if(/^(?:\.\/)?[a-z0-9\-]+$/i.test(a.getAttribute('href'))&&text(a))entry(text(a),'it','tools');
}
for(const a of (await parse('tools2')).querySelectorAll('main strong a')){
 if(/^[a-z0-9\-]+$/i.test(a.getAttribute('href'))&&text(a))entry(text(a),'tools2','tools');
}
for(const n of (await parse('cli')).querySelectorAll('main tr td:first-child a')){
 const name=text(n);if(/^az [a-z][\w-]+$/i.test(name))cmd.push(name);
}
{
 const d=await parse('azsdk');let lang;
 for(const n of d.querySelectorAll('h2,tr[scope=row]')){
   if(n.localName==='h2'){lang=text(n);continue;}
   const name=n.querySelector('td[title]')?.getAttribute('title');
   if(name&&lang)kits.push([lang,name]);
 }
}
for(const a of (await parse('pricingpage')).querySelectorAll('main a[href*="/pricing/details/"]')){
 const name=text(a.closest('.card__content')?.querySelector('h3'));
 if(name)entry(name,'pricingpage');
}
for(const a of (await parse('sqltools')).querySelectorAll('main table a')){
 if(text(a)!=='Feedback')entry(text(a),'sqltools','data');
}
for(const a of (await parse('toolkit')).querySelectorAll('main a')){
 if(/^(?:Azure (?:SDK for|Toolkit for)|TypeSpec|Dev Proxy|Maven plugins for Azure|Visual Studio Code Azure extensions)/.test(text(a)))entry(text(a),'toolkit','dev');
}
for(const [key,sel,re,theme,category,prefix] of [
 ['azgallery','a[href^="/packages/Az."]',/^Az\.[\w.]+$/,'azure','azps',''],
 ['graphgallery','a[href^="/packages/Microsoft.Graph."]',/^Microsoft\.Graph\.[\w.]+$/,'m365','graph',''],
 ['powerplatform','main table a',/^pac [\w-]+$/,'apps','pac',''],
 ['winget','main li a code',/^[a-z0-9._ ()-]+$/i,'infra','win','CMD · '],
 ['ghcli','main a',/^gh [\w-]+$/,'dev','gh','']
]){
 for(const a of (await parse(key)).querySelectorAll(sel)){
  const name=text(a);
  if(re.test(name))extraSets.set(prefix+name,[theme,category,key]);
 }
}
const curated={
 azure:['Azure Service Operator','Azure Verified Modules','Azure Arc Jumpstart','Azure Deployment Stacks','Azure Resource Explorer','Azure Advisor Score','AzCopy','Azure Storage Browser','Azure Developer CLI Extensions','Azure CLI','Azure PowerShell','Azure Portal','Azure Cloud Shell','Azure Resource Graph','Azure Resource Manager','Bicep','Azure Developer CLI','Azure Lighthouse','Azure Data Box','Azure SignalR Service','Azure SDK','Azure Monitor Workbooks','Azure Load Testing','Azure Quotas','Azure Cost Management'],
 m365:['Teams Admin Center','Exchange Admin Center','SharePoint Admin Center','Microsoft Entra Admin Center','Microsoft 365 Lighthouse','Microsoft 365 Copilot Control System','Microsoft 365 Copilot Search','Microsoft 365 Admin Center','Microsoft Teams Rooms','Microsoft Stream','Microsoft Loop','Microsoft Planner','Microsoft Lists','Microsoft Project','Microsoft Places','Microsoft Bookings','Microsoft Viva Connections','Microsoft Viva Learning','Microsoft SharePoint Premium','Microsoft Teams Premium','Yammer','Microsoft Graph PowerShell','Microsoft Sway','Microsoft 365 Backup','SharePoint Framework'],
 business:['Dynamics 365 Sales','Dynamics 365 Customer Service','Dynamics 365 Field Service','Dynamics 365 Marketing','Dynamics 365 Business Central','Dynamics 365 Finance','Dynamics 365 Supply Chain Management','Dynamics 365 Commerce','Dynamics 365 Human Resources','Dynamics 365 Project Operations','Dynamics 365 Customer Insights','Dynamics 365 Contact Center'],
 apps:['Power Automate','Power Automate Desktop','Power Pages','Power Fx','Power Platform CLI','AI Builder','Microsoft Dataverse','Power Platform Admin Center','Power Apps Studio','Power Platform Pipelines','Power Platform Connectors'],
 bi:['Power BI Desktop','Power BI Report Builder','Power BI Report Server','Power Query','Power Pivot','DAX','Power BI Embedded','Power BI Mobile','Power BI Premium','Microsoft Purview Data Catalog'],
 data:['SQL Server Management Studio','Azure Data Studio','SQL Server Data Tools','Azure Cosmos DB','Azure SQL Database','SQL Server Integration Services','SQL Server Reporting Services','Azure Data Factory'],
 fabric:['OneLake','Fabric Lakehouse','Fabric Warehouse','Fabric Data Factory','Fabric Real-Time Intelligence','Fabric Data Science','Fabric Data Engineering','Fabric Activator','Fabric Data Agents','Fabric Notebooks','Fabric IQ','Fabric Eventhouse','Fabric Eventstream','Fabric Dataflow Gen2','Fabric SQL Database','Fabric Mirroring','OneLake Catalog','Microsoft Fabric CLI'],
 dev:['Azure MCP Server','GitHub MCP Server','Azure Skills','GitHub Copilot for Azure','GitHub Copilot modernization','Microsoft Dev Home','Dev Drive','PowerShell ISE','Microsoft Edge DevTools','TypeScript','NuGet','NuGet CLI','Windows Terminal','PowerShell','Windows Subsystem for Linux','Windows Package Manager','Microsoft Dev Box','Visual Studio Code','Visual Studio Code Insiders','GitHub Actions','GitHub Codespaces','GitHub Desktop','GitHub CLI','GitHub Issues','GitHub Projects','GitHub Packages','GitHub Pages','Windows App SDK','Microsoft Graph Explorer','Azure Repos','Azure Boards','Azure Test Plans','Azure Pipelines','Azure Artifacts','Azure Storage Explorer','.NET Aspire','Microsoft Build of OpenJDK','TypeScript','Microsoft PowerToys'],
 infra:['Windows Admin Center','Windows Autopilot','Windows Autopatch','Windows Update for Business','Windows Server Update Services','Windows Server Backup','Remote Desktop Services','Microsoft Configuration Manager','Hyper-V','System Center','Azure Local','Windows Sandbox'],
 security:['Microsoft Entra Connect','Microsoft Entra Private Access','Microsoft Entra Internet Access','Microsoft Defender for Cloud Apps','Microsoft Defender for Cloud','Microsoft Defender for Identity','Microsoft Defender for Endpoint','Microsoft Defender for Business','Microsoft Defender for Office 365','Microsoft Entra Permissions Management','Microsoft Intune Suite','Microsoft Purview Compliance Manager','Microsoft Purview Data Loss Prevention','Microsoft Purview eDiscovery','Microsoft Purview Insider Risk Management'],
 copilot:['Microsoft Copilot','GitHub Copilot','Microsoft 365 Copilot','Microsoft 365 Copilot Chat','Microsoft Copilot Studio','Copilot for Sales','Copilot for Service','Copilot for Finance','Copilot in Power BI','Copilot in Excel','Copilot in Word','Copilot in PowerPoint','Copilot in Teams','Copilot in Outlook','Copilot in OneDrive','Copilot in Azure','Microsoft 365 Agents Toolkit','Microsoft 365 Agents SDK'],
 ai:['Microsoft Foundry','Foundry Agent Service','Foundry IQ','Azure AI Search','Azure OpenAI','Azure AI Speech','Azure Machine Learning','Microsoft AI Toolkit','Semantic Kernel','Microsoft Agent Framework','Azure AI Document Intelligence','Azure AI Language','Azure AI Content Safety','Microsoft 365 Copilot Notebooks','Azure AI Vision','ONNX Runtime']
};
for(const [topic,list] of Object.entries(curated))for(const name of list)entry(name,'extra',topic);


const group=t=>{
 if(t.keys.includes('it'))return 'it';
 if(t.keys.includes('tools2'))return 'toys';
 if(t.keys.some(k=>['region','azure','docs','providers','pricingpage'].includes(k)))return 'cloud';
 return 'apps';
};
function topic(t){
 const s=t.name+' '+t.category;
 if(TOPICS.some(x=>x.id===t.category))return t.category;
 if(/service fabric|image builder|classic deployment model|iot hub device|iot central|azure bandwidth/i.test(t.name))return 'infra';
 if(/cost management|chaos studio|resource notifications|microsoft azure portal/i.test(t.name))return 'azure';
 if(/github enterprise/i.test(t.name))return 'dev';
 if(/copilot|agent.?365|agents sdk/i.test(t.name))return 'copilot';
 if(/entra|defender|sentinel|security|protection|purview|firewall|identity|information guard|active directory|key vault|intune|crypt|password|authentication|safety|attestation|private access|trust|ddos/i.test(s))return 'security';
 if(/fabric|onelake|eventhouse|notebook/i.test(s))return 'fabric';
 if(/power bi|report|^dax|excel|power query|power pivot|visualization/i.test(s))return 'bi';
 if(/dynamics|business|commerce|industr|finance|erp|customer/i.test(s))return 'business';
 if(/power app|power pages|power auto|platform cli|power platform|dataverse|power fx|low.code/i.test(s))return 'apps';
 if(/data|analytics|sql|kusto|cosmos|hdinsight|postgres|stream|spark|maria|redis|cache|mongodb|synapse|mysql|hadoop|orcacle/i.test(s))return 'data';
 if(/machine learn|ai |foundry|cognitive|openai|speech|model|intelli|vision|lingui|translator|neural|bot|language|image|gpt/i.test(s))return 'ai';
 if(/windows|server|edge|vmware|network|vm |virtual|storage|hybrid|iot|internet of things|mobile|kubernetes|disks|dns|hci|device|endpoint|bastion|vpn|ethernet|backup|expressroute|connectivity|peering|desktop|router|migration/i.test(s))return 'infra';
 if(/develop|devops|github|tool|sdk|\.net|asp\.|pipeline|repository|repos|visual|testing|test |cli|bash|powershell|code|dev |functions|web |java|react|app.center|container|python|playwright|api /i.test(s))return 'dev';
 return group(t)==='cloud'||/azure/i.test(s)?'azure':'m365';
}
const list=[];
for(const [id,t] of db){
 const g=group(t);
 const key=t.keys.find(k=>k!=='base'&&k!=='extra')||'extra';
 const fixed=declared.get(id);
 for(const k of t.keys)counts[k]=(counts[k]||0)+1;
 list.push([t.name,fixed?.id||topic(t),g,key,fixed?.id||'']);
}
for(const [name,row] of extraSets){
 if(list.some(r=>name===r[0]))continue;
 list.push([name,...row,'']);
 counts[row[1]]=(counts[row[1]]||0)+1;
}
if(!(counts.win>=680&&counts.azps>=85&&counts.graph>=30&&counts.arm>=155&&counts.pac>=25&&counts.gh>=24&&counts.pricingpage>60))throw Error('Incomplete tool sets');
list.sort((a,b)=>a[0].localeCompare(b[0],'en'));
const sdk=[...new Map(kits.map(p=>[p.join(':'),p])).values()].sort((a,b)=>(a[0]+a[1]).localeCompare(b[0]+b[1],'en'));
const cli=[...new Set(cmd)].sort();
console.log(counts, 'unique products',list.length,'cloud',list.filter(r=>r[2]==='cloud').length,'SDK',sdk.length,'CLI',cli.length);
if(list.length<430||sdk.length<1850||cli.length<200||counts.azure<190||counts.it<55||counts.tools2<25)throw Error('Incomplete catalogue. Keep last edition.');
const lines=['// Generated by tools/catalogue.mjs. Product names only. Names remain in their original language.'];
for(const [name,data] of Object.entries({sources,counts,products:list,kits:sdk,cli})){
 const value=Array.isArray(data)?'[\n'+data.map(v=>' '+JSON.stringify(v)).join(',\n')+'\n]':JSON.stringify(data,null,1);
 lines.push('export const '+name+'='+value+';');
}
await writeFile(new URL('../public/product-data.js',import.meta.url),lines.join('\n')+'\n');
