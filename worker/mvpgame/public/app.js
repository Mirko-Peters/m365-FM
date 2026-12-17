import {hasKey,lastOf,prepareDialog,requestTimeout} from './browser.js';
import {shopTarget} from './market.js';
import {cup,createDraft,changePlan} from './cup.js';
import {club} from './clubs.js';
import {practiceTable,suggestion,playPractice} from './practice.js';
import {practiceHeader,practiceScore} from './coach.js';
import {choose as battleChoice} from './arena.js';
import {office,noticeText} from './enterprise.js';
import {selected} from './firm.js';
import {finished} from './format.js';
import {startReminders,toggleReminder,advertisePresence,pushEndpoint,forget} from './reminders.js';
import {printClicks,closePost,awardPost} from './photo-post.js';
import {inviteText} from './share.js';
import {feedback,nativeNavigation} from './native.js';
import {ink} from './ink.js';
import {signInPage} from './access.js';
import {connect,endpointOptions,signoutLink,recentLogin,announceSignIn,listenForSignIn} from './session.js';
import {TOPICS,T,topicIds,boostCost,energyLeft,hasPlayed,level,lookup,fusion} from './world.js';
import {LEVELS,isMvp,ROLES,roleOf} from './meeting.js';
import {achievements,projects,metrics} from './goals.js';
import {NETWORK,FOLLOW,YOUTUBE,SPECIALS,SESSIONS} from './specials.js';
import {COLLECTIBLES,TREFF,CON,CON_ID} from './collectibles.js';
import {attendees,fingerprint,followers,followerHash,registrations} from './attendance.js';
import {language,lang,localize,tr,game,home} from './lang.js';
import {topbar,footer,starter,btn,esc,stamp,ib} from './view.js';
import {packScreen,lobby,collection,shop,goals,inboxScreen,field,report,waiting,medal,sideOf,projectLabel} from './screens.js';
import {dialog} from './dialogs.js';
import {sound,sparkle} from './effects.js';
const app=document.getElementById('app'),modal=prepareDialog(document.getElementById('modal')),status=document.getElementById('live');
let api;
const getPref=(k,d='')=>{try{return localStorage.getItem('rush-'+k)??d;}catch{return d;}};
const pref=(k,v)=>{try{localStorage.setItem('rush-'+k,v);}catch{}};
const initial=new URLSearchParams(location.search).get('topic');
const ui={
 topic:Math.max(0,topicIds.indexOf(initial)),nav:'game',tab:'team',only:'',filter:'',q:'',directory:null,dirPage:0,page:0,
 group:'',tier:0,stockType:'',affordable:false,sort:'catalog',length:3,stake:0,item:null,block:null,showMissing:false,actionKind:'item',shop:'gear',kind:'',goal:'projects',goalCat:'',goalPage:0,
 sound:getPref('sound','1')==='1',reduced:getPref('motion')==='0',
 tracked:getPref('tracked'),ready:false,slot:null,tactic:0,boost:0,lastRound:null,reveal:false
};
let data=null,db={people:Object.create(null),size:0,date:null};
let dialogs=[],busy=false,watching=false,loadId=0,timer,toastTimer,showcase=0,requestSerial=0;
let trial=null;
const ctx=()=>({s:trial||data.state||{cards:{}},db,ui,data});
const active=()=>lastOf(dialogs);
const S=()=>trial||data.state;
function hear(kind){sound(kind,ui.sound);feedback(kind,ui.reduced);}
function notify(text,art){
 clearTimeout(toastTimer);
 status.innerHTML=(art===undefined?'':medal(art))+'<span>'+esc(text)+'</span>';
 status.classList.toggle('practice-error',!!trial);
 status.classList.add('visible');
 toastTimer=setTimeout(()=>status.classList.remove('visible'),3800);
}
function apply(next){
 if(!next.cup&&next.scope===data?.scope)next.cup=data?.cup;
 if(!next.week&&next.scope===data?.scope&&next.state?.alliance?.code===data?.state?.alliance?.code)next.week=data.week;
 if(next.events)next.events.received=Date.now();
 if(!next.events&&next.scope===data?.scope)next.events=data.events;
 if(db.date&&db.date!==next.updatedAt){db.people=Object.create(null);ui.directory=null;}
 data=next;db.noPhoto=new Set(next.noPhoto||[]);db.unavailable=new Set(next.unavailable||[]);db.date=next.updatedAt;db.size=next.total;db.archive=next.state.cards;
 for(const p of next.people)db.people[p.id]=p;
 if(ui.tracked&&next.state.projects[ui.tracked]){ui.tracked='';pref('tracked','');}
}
function announceBalance(){
 const note=S().notice;
 const messages=[];
 if(S().starter&&data.dailyBonus)messages.push(tr('Tagesbonus')+' +'+data.dailyBonus+' C');
 if(note?.key&&getPref('room-note')!==note.key&&noticeText[note.kind]){
   pref('room-note',note.key);
   messages.push(tr(noticeText[note.kind])+(note.amount?' · +'+note.amount+' C':''));
 }
 if(messages.length)notify(messages.join(' · '),4);
}
function moveReset(){
 ui.ready=false;ui.item=null;ui.block=null;ui.slot=null;ui.boost=0;ui.tactic=0;ui.spotlight=false;ui.lastRound=null;
}
function showPage(){
 const state=S();
 if(trial?.done)return practiceScore(ctx());
 if(state.battle)return field(ctx());
 if(state.room)return waiting(ctx());
 if(ui.nav==='cup'&&state.starter)return cup(ctx());
 if(ui.nav==='alliance'&&state.starter)return club(ctx());
 if(ui.nav==='cards')return collection(ctx());
 if(ui.nav==='office'&&state.starter)return office(ctx());
 if(ui.nav==='shop')return shop(ctx());
 if(ui.nav==='goals')return goals(ctx());
 if(!state.starter)return starter(ui.topic,data.dailyBonus);
 if(state.pack)return packScreen(ctx());
 if(state.report)return report(ctx());
 if(state.inbox.length)return inboxScreen(ctx());
 return lobby(ctx());
}
function draw({top=false}={}){
 if(data.loginRequired){
   document.body.className='sign-in';
   app.innerHTML=signInPage(data,initial)+footer();localize(app);ink(app);return;
 }
 const state=S(),intro=!trial&&!state.starter&&ui.nav==='game';
 document.body.classList.toggle('intro',intro);
 document.body.classList.toggle('reduced',ui.reduced);
 document.body.classList.toggle('in-battle',!!(state.room||state.battle));
 const page=showPage();
 document.body.classList.toggle('practice',!!trial);
 const header=trial?practiceHeader(ui.sound):topbar(data,ui.nav,ui.sound);
 app.innerHTML=header+'<main id="game">'+page+'</main>'+(trial?'':footer());
 localize(app);ink(app);
 if(top)window.scrollTo(0,0);
 if(!modal.open&&active())dialogs=[];
 if(active())redrawDialog(true);
 ui.reveal=false;
}
function redrawDialog(keep=false){
 const scroll=keep?modal.scrollTop:0;
 const old=modal.querySelector('.dialog-body')?.scrollTop||0;
 modal.innerHTML=dialog(ctx(),active());
 localize(modal);ink(modal);
 const draft=modal.querySelector('#rush-idea');
 if(draft&&active().draft){
   draft.value=active().draft;
   modal.querySelector('[data-a=ideaCopy]').disabled=!draft.value.trim();
 }
 if(!modal.open){modal.showModal();document.documentElement.classList.add('showing');}
 modal.scrollTop=scroll;
 if(keep&&old)modal.querySelector('.dialog-body').scrollTop=old;
}
function open(key,id='',replace=false){
 if(replace)dialogs=[];
 dialogs.push({key,id});redrawDialog();
}
function dismiss(all=true){
 if(!all&&dialogs.length>1){dialogs.pop();redrawDialog();return;}
 dialogs=[];
 modal.close();
 document.documentElement.classList.remove('showing');
}
function navigate(target){
 if((S().battle||S().room)&&target!=='game'){
   notify(tr('Beende zuerst dein Duell.'));return;
 }
 dismiss();ui.page=0;ui.goalPage=0;ui.goalCat='';ui.kind='';ui.q='';ui.day='';ui.filter='';ui.only='';ui.role='';ui.family='';ui.tab='team';ui.group='';ui.showMissing=false;
 if(['items','skills','specials','rack','junk'].includes(target)){ui.tab=target==='skills'?'team':target;ui.only=target==='skills'?'skills':'';target='cards';}
 if(target==='goals'||target==='badges'){ui.goal=target==='badges'?'badges':'projects';target='goals';}
 ui.nav=target;
 if(target==='cup'&&S().starter&&!S().inbox.length&&!S().report&&!S().pack){
   data.cup=null;ui.draft=null;
   queueMicrotask(()=>action('cupSync',{},()=>createDraft(ctx())));
 }
 draw({top:true});
}
async function request(action=null,query='',signal=null,endpoint=api){
 const options={...endpointOptions(endpoint),credentials:'include',cache:'no-store',signal:signal||requestTimeout(80000)};
 if(action){
    options.method='POST';
    options.headers={'content-type':'application/json','x-requested-with':'m365'};
    options.body=JSON.stringify({...action,rev:data.rev,scope:data.scope});
 }
 const response=await fetch(endpoint+query,options);
 let json={};try{json=await response.json();}catch{}
 if(json.loginRequired&&data?.member){
    dismiss();data=json;db={people:Object.create(null)};draw();
    throw new Error('Mit M365.FM anmelden');
 }
 if(!response.ok){
    if(response.status===409){
      apply(json.current||await request());dismiss();moveReset();ui.nav='game';draw();
    }
    const error=new Error(json.error||'Verbindung unterbrochen.');
    error.initializing=response.status===503&&json.error==='Das MVP-Verzeichnis lädt noch. Bitte kurz warten.';
    throw error;
 }
 return json;
}
function revealPhase(b){
 if(b.phase==='hero')return;
 hear(b.phase==='item'?'shuffle':'up');
 requestAnimationFrame(()=>{
  const el=app.querySelector('.phase-line .current');
  if(!el)return;
  const r=el.getBoundingClientRect();
  sparkle('small',{x:r.x+r.width/2,y:r.y+r.height/2});
 });
}
function hit(b){
 if(!b||!b.rounds.length)return;
 const r=lastOf(b.rounds),i=b.side||0;
 sparkle(r.details[i].taktik?'counter':'hit');
 hear('strike');
}
async function action(type,args={},after){
 if(trial||busy)return;
 busy=true;requestSerial++;
 document.body.classList.add('busy');
 const old=S(),before=old.battle?.rounds.length||0;
 try{
   const next=await request({type,...args});
   if(next.reset||next.logout){await forget();location.replace(signoutLink(next.signout));return;}
   apply(next);
   const s=S();
   const freshBadge=Object.keys(s.badges).find(k=>!old.badges[k]);
   if(s.battle||s.room||s.pack||s.report)ui.nav='game';
   const opened=s.pack&&(!old.pack||old.packs!==s.packs);
   if(opened){
     dismiss();ui.nav='game';ui.reveal=true;
     hear(s.pack.rare?'rare':'pack');
     if(s.pack.rare)setTimeout(()=>sparkle('win'),570);
   }
   if(s.battle&&s.battle.rounds.length>before){
     dismiss();moveReset();ui.lastRound=before;hit(s.battle);
   }else if(type==='play'){moveReset();if(!s.battle.locked)revealPhase(s.battle);}
   if(type==='finish'){dismiss();ui.nav='game';hear(s.report.outcome==='win'?'win':'loss');if(s.report.studio){hear('rare');sparkle('win');}else if(s.report.outcome==='win')sparkle('win');}
   if(after)after();
   if(s.pack||s.report||s.battle||s.room||type==='close'||type==='leave')window.scrollTo(0,0);
   draw();
   if(freshBadge&&!opened&&type!=='play'&&type!=='finish'&&!modal.open){
     const a=achievements.find(e=>e.id===freshBadge);
     if(a)notify(tr('Neues Abzeichen')+' · '+tr(a.name)+' '+a.n,a.art);
   }
   if(type==='close')invite();
   if(type==='leave')announceBalance();
 }catch(e){showError(e);}
 finally{busy=false;document.body.classList.remove('busy');}
}
function showError(e){
 const message=e instanceof TypeError||e.name==='TimeoutError'?'Verbindung unterbrochen.':e.message;
 if(modal.open){
   let p=modal.querySelector('.form-error');
   if(!p){p=document.createElement('p');p.className='form-error';p.role='alert';modal.querySelector('.dialog-body')?.append(p);}
   p.textContent=tr(message);p.scrollIntoView({block:'nearest'});
 }else notify(tr(message));
}
async function watch(){
 if(watching||busy||!data?.live||document.hidden||finished(S().battle))return;
 const r=data.live;
 const serial=requestSerial;
 watching=true;
 try{
   const next=await request(null,'?watch='+r.code+'&version='+r.rev+'&scope='+data.scope+(advertisePresence()?'&present=1':''),requestTimeout(12000));
   if(next.unchanged||serial!==requestSerial||busy||r.code!==data?.live?.code)return;
   const phase=S().battle?.phase,before=S().battle?.rounds.length||0;
   apply(next);
   if(!data.live){dismiss();moveReset();if(S().notice)announceBalance();else notify(tr('Dieser Raum wurde geschlossen.'));}
   else if(S().battle&&S().battle.rounds.length>before){dismiss();moveReset();ui.lastRound=before;hit(S().battle);}
   else if(S().battle&&S().battle.phase!==phase){dismiss();moveReset();window.scrollTo(0,0);if(!phase)hear('shuffle');else revealPhase(S().battle);}
   draw();
 }catch(e){if(!busy&&data?.live)notify(tr('Verbinde erneut …'));}
 finally{watching=false;}
}
// An invitation never goes to an identity provider. Only a local, temporary
// hint in the same tab survives the login round trip. Joining still takes a click.
const safeFragment=value=>(shopTarget(value)||/^#(?:join=[A-HJ-NP-Z2-9]{6}(?:\.[\w-]{16})?|session=[0-9]{1,14}|linkedin|show|youtube|practice|treff|conbonus|cup|alliance|team=[A-HJ-NP-Z2-9]{10})$/i.test(value))?value:'';
function rememberChoice(){
 const proof=dialogs.find(d=>d.key==='proof');
 const hash=dialogs.some(d=>d.key==='studio'||d.id===YOUTUBE)?'#youtube':proof?.id===FOLLOW?'#show':proof?.id===NETWORK?'#linkedin':proof?.session?'#session='+SESSIONS[proof.session]?.id:location.hash;
 try{
   sessionStorage.setItem('rush-return',JSON.stringify({time:Date.now(),hash:safeFragment(hash),topic:topicIds[ui.topic]}));
 }catch{}
}
function resumeChoice(){
 try{
   const hint=JSON.parse(sessionStorage.getItem('rush-return'));
   sessionStorage.removeItem('rush-return');
   if(!hint||Date.now()-hint.time>600000||!data.member)return;
   if(!initial&&topicIds.includes(hint.topic)&&!S().starter)ui.topic=topicIds.indexOf(hint.topic);
   if(!location.hash&&safeFragment(hint.hash))history.replaceState(null,'',location.pathname+location.search+hint.hash);
 }catch{}
}
function invite(){
 if(trial)return;
 if(data.loginRequired){draw();return;}
 if(location.hash==='#practice'&&canPractice()){
   history.replaceState(null,'',location.pathname+location.search);
   return startPractice();
 }
 const group=location.hash.match(/^#team=([A-HJ-NP-Z2-9]{10})$/i);
 if(location.hash==='#cup'&&S().starter&&!S().room&&!S().battle&&!S().pack&&!S().report&&!S().inbox.length){
   history.replaceState(null,'',location.pathname);
   navigate('cup');return;
 }
 if((group||location.hash==='#alliance')&&S().starter&&!S().room&&!S().battle&&!S().pack&&!S().report&&!S().inbox.length){
   ui.teamInvite=group?.[1].toUpperCase()||'';
   history.replaceState(null,'',location.pathname);
   navigate('alliance');return;
 }
 const offer=shopTarget(location.hash);
 if(offer&&S().starter&&!S().room&&!S().battle&&!S().pack&&!S().report&&!S().inbox.length){
   history.replaceState(null,'',location.pathname);
   ui.shop=offer.tab;ui.affordable=false;ui.stockType='';ui.family='';ui.sort='catalog';
   navigate('shop');
   if(offer.id){
     ui.filter=offer.topic;draw();open(offer.modal,offer.id);
   }
   return;
 }
 const souvenir=Object.values(COLLECTIBLES).find(x=>x.hash===location.hash);
 if(souvenir&&S().starter&&!S().room&&!S().battle&&!S().pack&&!S().report&&!S().inbox.length){
   history.replaceState(null,'',location.pathname);
   navigate('specials');open('relic',souvenir.id);
   if(souvenir.id===TREFF&&data.events?.[TREFF]==='ready')return collectVisit();
   return;
 }
 if(location.hash==='#youtube'&&S().starter&&!S().room&&!S().battle&&!S().pack&&!S().report&&!S().inbox.length){
   history.replaceState(null,'',location.pathname);
   navigate('specials');open(S().cards[YOUTUBE]?'detail':'studio',YOUTUBE);return;
 }
 if(['#linkedin','#show'].includes(location.hash)&&!S().room&&!S().battle&&!S().pack&&!S().inbox.length){
   const special=location.hash==='#show'?FOLLOW:NETWORK;
   history.replaceState(null,'',location.pathname);
   navigate('specials');open(S().cards[special]?'detail':'proof',special);return;
 }
 const session=location.hash.match(/^#session=(\d+)$/);
 if(session&&!S().room&&!S().battle&&!S().pack&&!S().inbox.length){
   const key='session-'+session[1],x=SESSIONS[key];
   if(x){
     history.replaceState(null,'',location.pathname);
     navigate('specials');dialogs=[{key:'proof',id:x.cards[0],session:key}];redrawDialog();return;
   }
 }
 const inv=location.hash.match(/^#join=([A-HJ-NP-Z2-9]{6})(?:\.([\w-]{16}))?$/i);
 if(!inv||S().room||S().battle||S().pack||S().inbox.length||!S().starter)return;
 history.replaceState(null,'',location.pathname);
 open('join',inv[1].toUpperCase());
 if(inv[2])active().linked={code:inv[1].toUpperCase(),token:inv[2]};
}
async function loadDirectory(){
 const token=++loadId;
 const params=new URLSearchParams({q:ui.q,topic:ui.filter,role:ui.role||'',page:ui.dirPage});
 try{
   const res=await fetch('/directory?'+params,{signal:requestTimeout(15000)});
   if(!res.ok)throw new Error();
   const dir=await res.json();
   if(token!==loadId)return;
   for(const p of dir.profiles)db.people[p.id]=p;
   ui.directory=dir;
 }catch{if(token===loadId)ui.directory={error:true};}
 if(token===loadId&&ui.nav==='cards'&&ui.tab==='directory')keepInput();
}
function keepInput(){
 const ref=document.activeElement;
 const editing=ref?.id==='find',pos=editing?ref.selectionStart:0;
 draw();
 if(editing){
  const el=document.getElementById('find');
  el?.focus({preventScroll:true});el?.setSelectionRange(pos,pos);
 }
}
function filter(){
 ui.dirPage=0;ui.page=0;ui.goalPage=0;
 if(ui.nav==='cards'&&ui.tab==='directory'){
  ++loadId;clearTimeout(timer);timer=setTimeout(loadDirectory,240);
 }else keepInput();
}
function choose(n){
 ui.topic=(n+TOPICS.length)%TOPICS.length;
 draw();
 if(!ui.reduced&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  app.querySelector('.current')?.animate([{translate:'0 6px',scale:.94},{translate:'0 -5px',scale:1.02},{translate:'0 0',scale:1}],{duration:270,easing:'ease-out'});
 }
 hear('shuffle');
}
async function copy(value,localOutput=null){
 try{await navigator.clipboard.writeText(value);}
 catch{
   const tmp=document.createElement('textarea');tmp.value=value;(modal.open?modal:document.body).append(tmp);tmp.select();
   const ok=document.execCommand('copy');tmp.remove();if(!ok){showError(new Error('Bitte kopiere den Code manuell.'));return;}
 }
 if(localOutput){localOutput.textContent=tr('Kopiert!');return;}
 if(modal.open){
  const el=modal.querySelector('[data-a="copy"]')||modal.querySelector('[data-a="copyURL"]');
  if(el)el.textContent='✓ '+tr('Kopiert!');
 }else notify(tr('Kopiert!'));
}
function canPractice(){
 const s=data.state;
 return !!(data.member&&s&&!s.battle&&!s.room&&!s.pack&&!s.report&&!s.inbox.length&&!data.live&&!busy);
}
function startPractice(){
 if(!canPractice())return;
 dismiss();moveReset();ui.nav='game';
 clearTimeout(toastTimer);status.classList.remove('visible');
 trial=practiceTable(tr('Du'));
 draw({top:true});
}
function endPractice(){
 dismiss();moveReset();trial=null;ui.nav='game';draw({top:true});
 if(location.hash)invite();
}
function trialMove(){
 const b=trial.battle,before=b.rounds.length;
 playPractice(b,battleChoice(b,ui));
 moveReset();
 if(b.rounds.length>before){ui.lastRound=before;hit(b);}
 else revealPhase(b);
 draw({top:true});
}
function takeTip(){
 const b=trial.battle,{move}=suggestion(b);
 if(b.phase==='hero'){ui.slot=move.slot;ui.tactic=move.tactic;ui.spotlight=!!move.pitch;}
 if(b.phase==='item'){ui.item=move.item;ui.boost=move.boost;}
 if(b.phase==='block')ui.block=move.block;
 draw();
 const button=app.querySelector('.commit');
 button?.focus({preventScroll:true});
 button?.scrollIntoView({block:'nearest'});
}
const practiceControls=new Set(['sound','help','duelHelp','opponent','inspect','inspectOwn','inspectOpp','effect','dismiss','back','slot','tactic','spotlight','pickAction','boost','nextRound']);
const modalKeys=new Set(['leaveTeam','catalogInfo','pitch','leagues','inspectOwn','effect','replaceAction','help','duelHelp','account','about','privacy','company','stats','pvp','leave','themes','languages','join','detail','item','badge','studio','proof','relic','zoomEvent','trainingInfo','trainList','artZoom','swap','equipList','equipTo','packInfo','opponent','inspect','inspectOpp','verify','reset']);
async function handle(a,v,el){
 if(busy&&a!=='dismiss')return;
 if(a!=='sound'&&!['pick','prev','next'].includes(a))hear('click');
 if(data.loginRequired&&a==='checkLogin'){
   const label=el.querySelector('span');
   el.disabled=true;label.textContent=tr('Verbinde erneut …');
   try{await checkSignIn(true);}
   finally{el.disabled=false;label.textContent=tr('Erneut prüfen');}
   return;
 }
 if(data.loginRequired&&a==='copyGame'){
   const topic=topicIds.includes(initial)?'?topic='+encodeURIComponent(initial):'';
   const hash=/^#(?:linkedin|show|youtube|practice|treff|conbonus|cup|alliance)$/.test(location.hash)?location.hash:'';
   return copy('https://mvprush.m365.fm'+game(lang)+topic+hash);
 }
 if(data.loginRequired&&!['languages','help','privacy','about','dismiss','back'].includes(a))return;
 if(a==='practice')return startPractice();
 if(trial){
   if(a==='practiceEnd'||a==='leave')return endPractice();
   if(a==='practiceTip')return takeTip();
   if(a==='play')return trialMove();
   if(a==='finish'&&finished(trial.battle)){trial.done=true;draw({top:true});return;}
   if(!practiceControls.has(a))return;
 }
 if(modalKeys.has(a)){if(a==='pvp')ui.stake=0;if(a==='detail'&&SPECIALS[v]&&!S().cards[v])a=v===YOUTUBE?'studio':'proof';open(a,v);return;}
 switch(a){
  case 'nav':
    navigate(v);
    if(v==='alliance'&&ui.nav===v&&(S().alliance||!data.week||Date.now()>=data.week.end*1000)&&!S().inbox.length&&!S().report&&!S().pack)return action('teamSync');
    return;
  case 'cupSync':return action('cupSync',{},()=>createDraft(ctx()));
  case 'cupEdit':case 'cupCancel':createDraft(ctx(),a==='cupEdit');draw();return;
  case 'cupSave':{
    const {season,stage,version}=data.cup;
    return action('cupSave',{season,stage,version,moves:ui.draft.moves,confirm:true},()=>{
      createDraft(ctx());hear('up');notify(tr('Plan gespeichert.'));
      requestAnimationFrame(()=>app.querySelector('.cup-heading')?.scrollIntoView({block:'center'}));
    });
  }
  case 'cupCollect':return action('cupCollect',{season:v,confirm:true},()=>{
   createDraft(ctx());hear('win');sparkle('win');
  });
  case 'teamSync':return action('teamSync');
  case 'teamCollect':return action('teamCollect',{alliance:S().alliance.code,week:data.week.week},()=>{hear('win');sparkle('win');});
  case 'teamLeave':return action('teamLeave',{alliance:S().alliance.code,confirm:true},()=>{ui.teamInvite='';dismiss();});
  case 'dismiss':return dismiss();
  case 'back':return dismiss(false);
  case 'sound':ui.sound=!ui.sound;pref('sound',ui.sound?'1':'0');hear('shuffle');draw();break;
  case 'reduce':ui.reduced=!ui.reduced;pref('motion',ui.reduced?'0':'1');draw();break;
  case 'prev':return choose(ui.topic-1);
  case 'next':return choose(ui.topic+1);
  case 'pick':return choose(Number(v));
  case 'pickTheme':dismiss();return choose(Number(v));
  case 'starter':return action('starter',{topic:topicIds[ui.topic]});
  case 'open':return action('open',{topic:v});
  case 'closePack':return action('close',{},()=>{ui.nav='game';dismiss();});
  case 'host':return action('host',{league:selected(S()),stake:ui.stake,length:ui.length},()=>{dismiss();moveReset();});
  case 'cpu':return action('battle',{mode:a,league:selected(S()),length:ui.length},()=>{dismiss();moveReset();});
  case 'leaveConfirm':return action('leave',{code:data.live?.code},()=>{dismiss();moveReset();});
  case 'length':ui.length=Number(v);redrawDialog(true);break;
  case 'stake':ui.stake=Number(v);redrawDialog(true);break;
  case 'accept':{
    const {code,league,stake,token,length}=ui.offer;
    return action('join',{code,league,stake,token,length,accept:true},()=>{dismiss();moveReset();});
  }
  case 'build':return action('build',{dept:v},()=>{hear('up');sparkle('small');});
  case 'focus':return action('focus',{index:Number(v)},()=>hear('up'));
  case 'division':return action('division',{league:Number(v)},()=>{ui.stake=0;dismiss(false);});
  case 'deck':return action('deck',{id:v},()=>{hear('shuffle');dismiss();});
  case 'swapAction':return action('deck',{id:active().id,replace:v},()=>{hear('shuffle');dismiss();});
  case 'role':ui.role=v;filter();break;
  case 'family':ui.family=v;ui.page=0;ui.stockType='';draw();break;
  case 'actionKind':ui.family='';ui.actionKind=v;ui.page=0;draw();break;
  case 'showMissing':ui.showMissing=!ui.showMissing;ui.page=0;draw();break;
  case 'affordable':ui.affordable=!ui.affordable;ui.page=0;draw();break;
  case 'stockType':ui.family='';ui.stockType=v;ui.page=0;draw();break;
  case 'buyAction':return action('buyAction',{id:v},()=>{hear('up');requestAnimationFrame(()=>sparkle('small'));});
  case 'clearCatalog':ui.affordable=false;ui.stockType='';ui.family='';ui.q='';ui.group='';ui.filter='';filter();break;
  case 'recycle':return action('recycle',{},()=>{hear('up');open(S().salvage==='training'?'trainingInfo':'effect',S().salvage);});
  case 'pickAction':{const k=S().battle.phase;ui[k]=ui[k]===v?null:v||null;draw();break;}
  case 'spotlight':ui.spotlight=!ui.spotlight;draw();break;
  case 'slot':if(ui.slot!==Number(v))ui.spotlight=false;ui.slot=Number(v);ui.boost=Math.min(ui.boost,energyLeft(S().battle,sideOf(S().battle))+(S().battle.teams[sideOf(S().battle)].cards[ui.slot].skills.includes('spar')?1:0));draw();break;
  case 'tactic':case 'boost':ui[a]=Number(v);draw();break;
  case 'play':{const b=S().battle;return action('play',{code:data.live?.code,phase:b.phase,round:b.rounds.length,move:battleChoice(b,ui)});}
  case 'nextRound':moveReset();draw({top:true});break;
  case 'finish':return action('finish',{code:data.live?.code},moveReset);
  case 'ideaCopy':{
   const idea=modal.querySelector('#rush-idea')?.value.trim(),output=modal.querySelector('.idea-output');
   const proof=data.proofs.find(p=>p.special===NETWORK);
   if(!idea||!proof||!output)return;
   const code=proof.ticket.match(/.{4}/g).join('-');
   return copy(tr('Hallo Mirko! Meine Idee für MVP Rush')+'\n'+idea+'\n\nMVP Rush · '+code,output);
  }
  case 'dm':{
   const text=inviteText(v,data.live?.length);
   const done=copy(text);
   window.open('https://www.linkedin.com/messaging/','_blank','noopener,noreferrer');
   return done;
  }
  case 'shareBadge':case 'shareProject':{
   const kind=a==='shareBadge'?'badge':'project',id=v;
   if(!hasKey(kind==='badge'?S().badges:S().projects,id))return;
   el.disabled=true;
   try{
     const {award}=await request({type:'shareWin',kind,id});
     return awardPost(award,async()=>{
       await request({type:'revokeWin',kind,id,token:award});
       notify(tr('Link deaktiviert.'));
     });
   }finally{el.disabled=false;}
  }
  case 'deviceShare':{
   try{await navigator.share({title:'MVP Rush!',url:v});}
   catch(error){if(error.name!=='AbortError')return copy(v);}
   return;
  }
  case 'qr':{
   const prior=active(),room=data.live?.token;
   const {renderSVG}=await import('./uqr.js');
   if(prior!==active()||room!==data.live?.token)return;
   dialogs.push({key:'qr',id:v,qr:renderSVG(v,{ecc:'M',border:4,pixelSize:1})});
   redrawDialog();return;
  }
  case 'copyURL':return copy(v);
  case 'copy':return copy(v);
  case 'shop':ui.shop=v;ui.affordable=false;ui.stockType='';ui.family='';ui.sort='catalog';ui.q='';ui.group='';ui.filter='';ui.page=0;draw();break;
  case 'tab':ui.role='';ui.family='';ui.group='';ui.showMissing=false;ui.tab=v;ui.day='';ui.only='';ui.q='';ui.filter='';ui.page=0;ui.dirPage=0;ui.directory=null;draw();if(v==='directory')loadDirectory();break;
  case 'only':ui.only=v;ui.page=0;if(!v){ui.role='';ui.filter='';ui.q='';ui.day='';}draw();break;
  case 'albumPage':ui.page=Number(v);draw({top:true});break;
  case 'directory':case 'dirPage':ui.dirPage=Number(v||0);ui.directory=null;draw({top:true});return loadDirectory();
  case 'emblem':return action('emblem',{id:v||null},()=>{dismiss();hear('up');});
  case 'goal':ui.goal=v;ui.goalCat='';ui.filter='';ui.goalPage=0;draw();break;
  case 'goalCat':ui.goalCat=v;ui.goalPage=0;if(!v){ui.filter='';ui.kind='';}draw();break;
  case 'goalPage':ui.goalPage=Number(v);draw({top:true});break;
  case 'track':ui.tracked=ui.tracked===v?'':v;pref('tracked',ui.tracked);draw();return notify(tr(ui.tracked?'Im Duell markiert':'Markierung entfernt'));
  case 'wish':return action('wish',{id:v||null},()=>{dismiss();notify(tr(v?'Wunsch gespeichert':'Wunsch entfernt'));});
  case 'trainMany':case 'train':{
   const lv=level(S().cards[v].xp);
   return action('train',{id:v,n:a==='trainMany'?Math.min(S().training,fusion(S().cards[v]).training):1},()=>{hear('up');if(level(S().cards[v].xp)>lv){
      const unlocked=LEVELS.indexOf(level(S().cards[v].xp));
      if(unlocked!==-1&&isMvp(v))notify(tr('Fähigkeit')+' · '+tr(ROLES[roleOf(v)].abilities[unlocked][0]),4);
      requestAnimationFrame(()=>{
       const bar=modal.querySelector('.xp-block');if(!bar)return;
       modal.querySelector('.dialog-body')?.classList.add('level-up');
       const box=bar.getBoundingClientRect();
       sparkle('small',{x:box.x+box.width/2,y:box.y+box.height/2});
      });
   }});
  }
  case 'branch':ui.branch=Number(v);redrawDialog(true);break;
  case 'skill':return action('skill',{id:active().id,skill:v},()=>hear('up'));
  case 'respec':return action('respec',{id:active().id});
  case 'swapConfirm':return action('swap',{id:active().id,index:Number(v)},()=>{dismiss();notify(tr('Team geändert'));});
  case 'equip':case 'assign':{
    const id=a==='equip'?active().id:v;
    return action('equip',{id,topic:a==='equip'?v||null:active().id},()=>{dialogs=[{key:'detail',id}];hear('up');});
  }
  case 'buyProduct':return action('buyProduct',{topic:v},()=>hear('up'));
  case 'packTier':{
    ui.tier=Number(v);draw();
    (modal.open?modal:app).querySelector('.pack-choice.chosen')?.focus({preventScroll:true});
    break;
  }
  case 'buyPack':return action('buyPack',{topic:v,tier:ui.tier});
  case 'remind':return toggleReminder(v,request,refreshAccount,showError);
  case 'logout':return action('logout',{endpoint:pushEndpoint(),lang});
  case 'resetConfirm':return action('reset');
  case 'startVisit':return goToTreff();
  case 'checkRegistration':return action('checkRegistration',{confirm:true},()=>hear('up'));
  case 'collectEvent':return action('collectEvent',{prize:v},showCollectible);
  case 'matchFollower':case 'matchAttendance':return action(a,{special:v},()=>hear('up'));
  case 'requestProof':return action('requestProof',{special:v});
  case 'redeemProof':return action('redeemProof',{special:v},()=>{dialogs=[{key:'detail',id:active()?.id||NETWORK}];hear('rare');requestAnimationFrame(()=>sparkle('win'));});
  case 'checkProof':return updateProof(v);
 }
}
async function confirmOffer(code){
 if(busy)return;
 busy=true;
 try{
   const linked=active()?.linked;
   const {offer}=await request({type:'quote',code,...(linked?.code===code?{token:linked.token}:{})});
   if(active()?.key==='join'){ui.offer=offer;open('accept');}
 }catch(e){showError(e);}
 finally{busy=false;}
}
function showCollectible(){
 hear('rare');
 requestAnimationFrame(()=>sparkle('win'));
}
let pendingVisit=false;
async function goToTreff(){
 const tab=window.open('about:blank','_blank');
 if(tab)tab.opener=null;
 let left=false;
 await action('startVisit',{},()=>{
   if(data.state.keeps?.[TREFF])return showCollectible();
   if(!/^\/visit\/[A-Za-z0-9_-]{32}$/.test(data.visit))return;
   left=true;
   if(tab&&!tab.closed){
     pendingVisit=true;
     tab.location.replace(data.visit);
   }else{
     history.replaceState(null,'',location.pathname+'#treff');
     location.assign(data.visit);
   }
 });
 if(!left&&tab)tab.close();
}
async function collectVisit(){
 pendingVisit=false;
 if(busy||active()?.id!==TREFF||data.state?.keeps?.[TREFF])return;
 await action('collectEvent',{prize:TREFF},showCollectible);
}
function backFromTreff(){
 if(pendingVisit&&!document.hidden&&!busy)void collectVisit();
}
window.addEventListener('focus',backFromTreff);
document.addEventListener('visibilitychange',backFromTreff);

async function updateProof(v){
 try{
   const next=await request();apply(next);draw();
   if(!data.proofs.find(p=>p.special===v)?.verified)showError(new Error('Die Bestätigung steht noch aus.'));
 }catch(e){showError(e);}
}

async function importReport(form,d){
 if(busy||!data.admin||!d.confirm||(!SESSIONS[d.special]&&![FOLLOW,CON].includes(d.special))||d.report.size>8_000_000)throw Error('Ungültige CSV-Datei.');
 const follow=d.special===FOLLOW,registration=d.special===CON;
 const rows=registration?registrations(await d.report.text(),CON_ID):follow?followers(await d.report.text()):attendees(await d.report.text(),SESSIONS[d.special].id);
 if(!rows.length)throw Error(registration?'Keine abgeschlossene Anmeldung für diese E-Mail gefunden.':follow?'Kein bestätigter Follower-Eintrag. Nutze deine Kennung.':'Noch kein Teilnahmenachweis für diese Session gefunden.');
 if(!form.isConnected||busy)return;
 busy=true;requestSerial++;
 const output=form.querySelector('output'),submit=form.querySelector('button[type=submit]');
 submit.disabled=true;
 try{
  for(let n=0;n<rows.length;n+=24){
   if(!form.isConnected)throw Error('Abgebrochen');
   const hashes=await Promise.all(rows.slice(n,n+24).map(a=>follow?followerHash(a):fingerprint(d.special,a)));
   const next=await request({type:registration?'recordRegistrations':follow?'recordFollowers':'recordAttendance',special:d.special,hashes,confirm:true});
   apply(next);
   output.textContent=Math.min(n+24,rows.length)+' / '+rows.length;
  }
  dismiss();draw();notify(tr('Bestätigt!')+' · '+rows.length);
 }finally{busy=false;submit.disabled=false;}
}
async function reportPreview(form){
 const load=form.querySelector('#proof-csv'),key=form.elements.special.value,t=SESSIONS[key],follow=key===FOLLOW;
 const file=load.files[0],entry=form.querySelector('#entry-code'),output=form.querySelector('output');
 const network=key===NETWORK,registration=key===CON;
 for(const field of [form.elements.confirm,form.elements.ideaReceived]){
   const visible=network===(field.name==='ideaReceived');
   field.closest('label').hidden=!visible;
   field.required=visible;field.disabled=!visible;field.checked=false;
 }
 form.querySelector('.proof-summary').textContent=registration?'M365Con 2027 · '+CON_ID:follow?'Page, LinkedIn Sub, Following':t?t.title:'';
 form.querySelector('.import-report').hidden=!t&&!follow&&!registration;
 form.querySelector('.import-report').open=registration;
 form.querySelector('.registration-hint').hidden=!registration;
 form.querySelector('[for="entry-code"]').hidden=registration;
 load.required=registration;entry.hidden=registration;
 form.querySelector('.csv-hint').hidden=follow||registration;
 form.querySelector('.follow-hint').hidden=!follow;
 if(!t&&!follow&&!registration)load.value='';
 entry.disabled=registration||!!(file&&(t||follow));entry.required=!entry.disabled;
 output.textContent='';
 if(file&&(t||follow||registration)){
   if(file.size>8_000_000)throw Error('Anfrage zu groß.');
   const matches=registration?registrations(await file.text(),CON_ID):follow?followers(await file.text()):attendees(await file.text(),t.id);
   output.textContent=tr(registration?'Anmeldung bestätigt':follow?'Bestätigte Follower':'Live-Teilnahmen')+' · '+matches.length;
 }
}
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.pick&&ui.nav==='cup'&&!busy){
   const id=el.id;
   changePlan(ui.draft,el);draw();
   document.getElementById(id)?.focus({preventScroll:true});return;
 }
 if(el.id==='order-supplies'){ui.sort=el.value;ui.page=0;draw();}
 if(el.id==='product-group'){ui.group=el.value;filter();}
 if(el.id==='mission-kind'){ui.kind=el.value;filter();}
 if(el.id==='con-day'){ui.day=el.value;filter();}
 if(el.id==='choose-session'&&active()?.key==='proof'){
   active().session=el.value;redrawDialog();
 }
 if(el.id==='paper'||el.id==='proof-csv'){
   if(el.id==='paper')el.form.querySelector('#proof-csv').value='';
   reportPreview(el.form).catch(showError);
 }
});
document.addEventListener('submit',e=>{
 const form=e.target;if(!form.dataset.form)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 switch(form.dataset.form){
 case 'teamJoin':action('teamJoin',{alliance:d.code,confirm:true},()=>{ui.teamInvite='';hear('up');sparkle('small');});break;
 case 'teamCreate':action('teamCreate',{name:d.name,confirm:true},()=>{hear('up');sparkle('small');});break;
 case 'rename':action('rename',{name:d.name},dismiss);break;
 case 'join':confirmOffer(d.code.trim().toUpperCase());break;
 case 'verify':if(d.report?.size){importReport(form,d).catch(showError);break;}action('grantProof',{special:d.special,ticket:d.ticket,confirm:d.special===NETWORK?d.ideaReceived==='on':d.confirm==='on',ideaReceived:d.ideaReceived==='on'},()=>{dismiss();notify(tr('Bestätigt!'));});break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||modal.open||document.querySelector('dialog.image-post[open]')||busy||!data||data.loginRequired||e.target.matches('input,select,textarea'))return;
 if(document.body.classList.contains('intro')){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose(ui.topic+(e.key==='ArrowRight'?1:-1));}
    if(e.key==='Enter'&&e.target===document.body)handle('starter','');
 }
 if(S().battle&&document.querySelector('.hand,.action-hand')&&/^[1-6]$/.test(e.key)){
    e.preventDefault();app.querySelectorAll('.hand .card-button,.action-hand .card-button')[+e.key-1]?.click();
 }
});
let swipe,skipClick=0;
app.addEventListener('touchstart',e=>{
 if(e.touches.length===1&&e.target.closest('.carousel'))swipe=e.touches[0];
},{passive:true});
app.addEventListener('touchend',e=>{
 if(!swipe)return;
 const t=e.changedTouches[0],x=t.clientX-swipe.clientX,y=t.clientY-swipe.clientY;
 if(Math.abs(x)>38&&Math.abs(x)>Math.abs(y)*1.3){skipClick=performance.now()+360;choose(ui.topic+(x>0?-1:1));}
 swipe=null;
},{passive:true});
app.addEventListener('touchcancel',()=>{swipe=null;});
document.addEventListener('click',e=>{
 if(e.target.closest('a.login-choice')){rememberChoice();return;}
 const el=e.target.closest('button[data-a]');
 if(!el||el.disabled||performance.now()<skipClick||!data)return;
 const a=el.dataset.a;
 try{const p=handle(a,el.dataset.v,el);if(p?.catch)p.catch(showError);}catch(error){showError(error);}
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const b=modal.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dismiss();
});
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss(false);});
document.addEventListener('input',e=>{
 if(e.target.id==='rush-idea'){
    active().draft=e.target.value;
    modal.querySelector('.idea-output').textContent='';
    modal.querySelector('[data-a=ideaCopy]').disabled=!e.target.value.trim();
 }
 if(e.target.id==='find'){ui.q=e.target.value;filter();}});
document.addEventListener('change',e=>{if(e.target.id==='topic-filter'){ui.filter=e.target.value;filter();}});
document.addEventListener('error',e=>{
 if(e.target instanceof HTMLImageElement&&e.target.closest('.mvp-photo'))e.target.hidden=true;
},true);
// Returning to a mobile webview can fire only focus (no visibilitychange).
// Coalesce duplicate events. If completion happens during a read, recheck
// once afterwards. A broadcast is only a hint, never a source of player data.
let rechecking=false,checkAgain=false,lastCheck=-Infinity,stopListening,gameStarted=false;
async function checkSignIn(notified=false){
 if(!data?.loginRequired)return;
 if(notified)checkAgain=true;
 if(document.hidden||rechecking||(!checkAgain&&performance.now()-lastCheck<900))return;
 rechecking=true;
 try{
   do{
     const confirmed=checkAgain;checkAgain=false;
     const result=await connect(startRequest,{notified:confirmed}).catch(()=>null);
     if(!result)continue;
     if(!data.loginRequired)return;
     if(result.next.member){
       // An expired game has its own timers and account-specific state.
       if(gameStarted){location.reload();return;}
       if(modal.open)dismiss();
       startGame(result);
       return;
     }
     if(recentLogin()&&!data.loginProblem){data.loginProblem=true;draw();}
   }while(checkAgain&&!document.hidden);
 }finally{lastCheck=performance.now();rechecking=false;}
}
window.addEventListener('focus',()=>checkSignIn());
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){if(data?.loginRequired)checkSignIn();else watch();}
});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#rush-login='))location.reload();else if(data)invite();});
async function startRequest(endpoint,timeout){
 for(let n=0;;n++){
   try{return await request(null,'',timeout?requestTimeout(timeout):null,endpoint);}
   catch(e){
     if(!e.initializing||n>=12)throw e;
     const boot=app.querySelector('.boot p');
     if(boot)boot.textContent=tr(e.message);
     await new Promise(resolve=>setTimeout(resolve,Math.min(8000,1600*(n+1))));
   }
 }
}
function refreshAccount(){if(active()?.key==='account'&&modal.open)redrawDialog(true);}
function startGame({endpoint,next}){
 gameStarted=true;
 stopListening?.();stopListening=null;
 document.body.classList.remove('sign-in');
 api=endpoint;
 apply(next);resumeChoice();moveReset();draw();invite();setInterval(watch,1650);
 startReminders(next,request,refreshAccount,watch);
 if(!trial)announceBalance();
 if(S().battle?.phase==='hero'&&S().battle.rounds.length&&!finished(S().battle)&&!S().battle.locked){
   ui.lastRound=S().battle.rounds.length-1;draw();
 }
 announceSignIn();
}
async function start(){
 try{
   stopListening=listenForSignIn(()=>{if(!data)checkAgain=true;else checkSignIn(true);});
   const [,result]=await Promise.all([language(),connect(startRequest)]);
   if(result.next.loginRequired){
     api=result.endpoint;data=result.next;draw();
     if(checkAgain)checkSignIn(true);
     return;
   }
   startGame(result);
 }catch(e){
   console.error(e);
   app.innerHTML=`<main class="boot"><img src="/bolt.svg" alt="" width="68" height="68"><h1>MVP Rush!</h1>
   <p>${esc(tr('Die Liga ist gerade nicht erreichbar.'))}</p><a class="btn primary" href="${game(lang)}">${tr('Erneut versuchen')}</a></main>`;
 }
}
printClicks();
nativeNavigation(()=>{
 if(closePost())return true;
 if(modal.open){dismiss(false);return true;}
 if(trial){endPractice();return true;}
 if(data?.state&&ui.nav!=='game'){navigate('game');return true;}
 return false;
});
start();
