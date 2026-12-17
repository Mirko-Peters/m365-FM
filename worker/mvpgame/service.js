// D1 ownership and optimistic version checks. All outcomes, rewards, draws
// and private moves are decided here, never accepted from a browser.
import {act,check,displayBattle,displayState,fresh,upgradeState,RuleError} from './engine.js';
import {cupActions,cupAction,maintainCup,withdrawCups} from './tournament.js';
import {allianceActions,allianceInfo,allianceAction,cleanupAlliance,saveResult} from './alliance.js';
import {eventActions,eventAction,eventInfo,visit,cleanupEvents} from './events.js';
import {awardDay} from './public/firm.js';
import {changed,Conflict,saveQuery} from './storage.js';
import {seat,activeRoom,createOrJoin,offer,roomAction,closeExpired} from './rooms.js';
import {subscriptionKey,preference,forgetDevice,present,turnReminder,dailyReminder,prunePush} from './notifications.js';
import {nativeEnabled,nativeActions,nativePreference,forgetNative} from './firebase.js';
import {HEROES} from './public/heroes.js';
import {shareWin} from './wins.js';
import {gameManifest} from './manifest.js';
import {socialRoute,social} from './social.js';
import {guide,guideRoute,cardMap} from './guide.js';
import {associations} from './app-links.js';
import {aboutMirko} from './bio.js';
import {landing,updates,localGamePage,pageRoute,robots,sitemap} from './landing.js';
import {directory,featuredEdition,GUID,listing,PHOTO,refresh} from './directory.js';
import {SPECIALS} from './public/specials.js';
import {awardBadges} from './public/goals.js';
import {proof,proofList,specialActions} from './rewards.js';
import {isAdmin,cookie,sha256hex} from '../src/util.js';
import {origin,providersForGame,memberSession,clearGameLogin,clearMobileLogin,mobileExchange,recoverGuest} from './login.js';
import {webSession,exchangeWebLogin,endWebLogin,revokeWebLogin} from './web-login.js';

const seconds=()=>Math.floor(Date.now()/1000);
const json=(value,headers,status=200)=>Response.json(value,{status,headers});
const noIndex={'x-robots-tag':'noindex, nofollow, noarchive','x-content-type-options':'nosniff','referrer-policy':'no-referrer'};
const noCache={...noIndex,'cache-control':'private, no-store'};
async function rate(env,key){
  if(!env.RL_GAME)return true;
  return (await env.RL_GAME.limit({key})).success;
}
async function account(env,request,headers,local){
  const session=local?await webSession(env,request,headers):await memberSession(env,request,headers);
  if(!session)return null;
  const d=env.DB,uid=session.uid;
  const member=session.member||await d.prepare('SELECT id,name,provider,sub,role FROM users WHERE id=? AND banned=0 AND merged_into IS NULL').bind(uid).first();
  if(!member)return null;
  if(!local)await recoverGuest(env,request,headers,uid);
  const record=await d.prepare('SELECT * FROM mvp_game_players WHERE user_id=?').bind(uid).first();
  const pid=record?.pid||'u:'+await sha256hex('mvprush/account/'+uid);
  const scope=(await sha256hex('ui/'+pid+'/'+uid)).slice(0,20);
  return {pid,member,mobile:!!session.mobile,admin:isAdmin(env,member),scope,rev:record?.rev||0,state:record?upgradeState(JSON.parse(record.state)):fresh()};
}
function view(u,r,db,providers){
  awardBadges(u.state,db);
  const s=displayState(u.state);
  let live=null;
  if(r){
    const side=seat(r,u.pid);
    live={code:r.code,rev:r.rev,side,expires:r.expires};
    const room=JSON.parse(r.data);
    if(r.guest)s.battle=displayBattle(room,side);
    else{live.token=room.token;live.length=room.length||3;live.stake=room.stake||0;live.league=room.host.league||1;}
  }
  const ids=new Set([...Object.keys(s.cards),s.wish?.id]);
  for(const season of [u.cup,u.cup?.previous])for(const match of season?.history||[])
    for(const round of match.rounds||[])for(const move of round.moves)ids.add(move.id);
  for(const t of s.battle?.teams||[])for(const c of t.cards)ids.add(c.id);
  return {state:s,cup:u.cup,week:u.week,events:u.events,visit:u.visit,admin:u.admin,dailyBonus:u.dailyBonus||0,proofs:u.proofs,scope:u.scope,rev:u.rev,live,providers,member:u.member.name||'M365.FM',
    unavailable:Object.values(SPECIALS).filter(p=>p.source&&!db.people[p.source]).map(p=>p.id),
    noPhoto:Object.values(SPECIALS).filter(p=>p.source&&!db.people[p.source]?.photo).map(p=>p.id),
    people:Array.from(ids).map(id=>db.people[id]).filter(Boolean),total:db.size,updatedAt:db.date};
}
export async function playAPI(env,request,providers,ctx){
  const allowed=origin(env),url=new URL(request.url),incoming=request.headers.get('origin');
  const local=url.origin===allowed&&url.pathname==='/play-data';
  // Same-origin GETs often omit Origin. Require a custom header even then.
  // No CORS, native exchange, or community cookies on the game host.
  if(!allowed||(local?(
      request.headers.get('x-requested-with')!=='m365'||
      ![null,'same-origin'].includes(request.headers.get('sec-fetch-site'))||
      (incoming!==allowed&&!(request.method==='GET'&&incoming===null))
    ):incoming!==allowed))return json({error:'origin'},noCache,403);
  const headers=new Headers(local?noCache:{...noCache,vary:'Origin','access-control-allow-origin':allowed,
    'access-control-allow-credentials':'true','access-control-allow-headers':'content-type, x-requested-with',
    'access-control-allow-methods':'GET, POST, OPTIONS','access-control-max-age':'7200'});
  if(!local&&request.method==='OPTIONS')return new Response(null,{status:204,headers});
  const send=(value,status)=>json(value,headers,status);
  if(!['GET','POST'].includes(request.method))return send({error:'Methode nicht erlaubt.'},405);
  const ip=request.headers.get('cf-connecting-ip')||'local';
  if(!await rate(env,'play/'+ip))return send({error:'Kurze Pause. Bitte gleich erneut versuchen.'},429);
  try{
    let action=null;
    if(request.method==='POST'){
      if(request.headers.get('x-requested-with')!=='m365'||!request.headers.get('content-type')?.startsWith('application/json'))
        return send({error:'Ungültige Spielanfrage.'},400);
      if(Number(request.headers.get('content-length'))>2048)return send({error:'Anfrage zu groß.'},413);
      const raw=await request.text();
      if(raw.length>2048)return send({error:'Anfrage zu groß.'},413);
      try{action=JSON.parse(raw);}catch{}
      check(action&&typeof action.type==='string','Leere Aktion.');
    }
    const d=env.DB;
    if(action?.type==='webLogin'){
      const ok=local&&await exchangeWebLogin(env,request,action,headers,providers);
      return send({ok},ok?200:401);
    }
    if(action?.type==='appLogin'){
      const ok=!local&&await mobileExchange(env,action,headers,providers);
      return send({ok},ok?200:401);
    }
    let u=await account(env,request,headers,local);
    if(!u){
      const login={loginRequired:true,providers:providersForGame.filter(k=>providers.includes(k))};
      return action?send({...login,error:'Melde dich zuerst mit M365.FM an.'},401):send(login,200);
    }
    const query=new URL(request.url).searchParams;
    const pushKey=subscriptionKey(env);
    if(nativeActions.has(action?.type)){
      if(!u.mobile)return send({error:'Diese Push-Anmeldung ist ungültig.'},403);
      return send({notifications:await nativePreference(env,u,request,action)});
    }
    if(action?.type==='pushSave'||action?.type==='pushStatus'){
      check(u.scope===action.scope,'Dieser Spielstand hat sich geändert.');
      return send({notifications:await preference(env,u.member.id,action)});
    }
    if(!action&&query.has('watch')&&query.get('present')==='1'&&query.get('scope')===u.scope&&(pushKey||nativeEnabled(env))&&u.state.room)
      ctx?.waitUntil(present(d,u.member.id).catch(()=>{}));
    if(!action&&!query.has('watch')&&awardDay(u.state)){
      const write=await saveQuery(d,u).run();
      if(write.meta.changes){u.rev++;u.dailyBonus=u.state.daily.credits;}
      else{
        u=await account(env,request,headers,local);
        if(!u)throw new Conflict();
      }
    }
    let r=await activeRoom(d,u);
    if(!action&&r&&query.get('watch')===r.code&&Number(query.get('version'))===r.rev&&query.get('scope')===u.scope)
      return send({unchanged:true});
    const db=await directory(env,['starter','open','buyPack','redeemProof','wish'].includes(action?.type));
    if(!db)return send({error:'Das MVP-Verzeichnis lädt noch. Bitte kurz warten.'},503);
    u.proofs=await proofList(d,u.member?.id);
    if(!action&&!query.has('watch'))u.events=await eventInfo(d,u.member.id);
    if(action){
      if(u.rev!==action.rev||u.scope!==action.scope)return send({error:'Spielstand aktualisiert.',current:view(u,r,db,providers)},409);
      if(action.type==='shareWin'||action.type==='revokeWin')return send(await shareWin(d,u,action,db));
      if(action.type==='quote'){
        check(!r&&!u.state.battle);
        return send({offer:await offer(d,u,action)});
      }
      if(action.type==='logout'){
        if(u.mobile)await forgetNative(d,u.member.id,request);
        else await forgetDevice(d,u.member.id,action.endpoint);
        if(local)return send({logout:true,signout:await endWebLogin(env,request,headers,action.lang)});
        await revokeWebLogin(env,request);
        headers.append('set-cookie',cookie('m365s','',0));
        headers.append('set-cookie',clearGameLogin());
        headers.append('set-cookie',clearMobileLogin());
        return send({logout:true});
      }
      if(action.type==='reset'){
        check(!u.state.room,'Verlasse zuerst das Duell.');
        // A stale tab must not erase the proofs of a newer save. All
        // predicates see the same transaction, including a proof-only account.
        const uid=u.member.id;
        const batch=[];
        if(uid){
          batch.push(d.prepare('DELETE FROM mvp_game_collectibles WHERE user_id=? AND collected IS NULL AND COALESCE((SELECT rev FROM mvp_game_players WHERE user_id=?),0)=?').bind(uid,uid,u.rev));
          for(const [table,column] of [['mvp_game_proofs','user_id'],['mvp_game_attendance','claimed_by'],['mvp_game_push','user_id']]){
            batch.push(d.prepare(`DELETE FROM ${table} WHERE ${column}=? AND COALESCE((SELECT rev FROM mvp_game_players WHERE user_id=?),0)=?`).bind(uid,uid,u.rev));
          }
        }
        if(u.rev){
          batch.push(withdrawCups(d,u));
          batch.push(d.prepare(`UPDATE mvp_game_rooms SET data=json_set(data,
              CASE WHEN host=? THEN '$.teams[0].name' ELSE '$.teams[1].name' END,'Gast Consulting',
              CASE WHEN host=? THEN '$.teams[0].emblem' ELSE '$.teams[1].emblem' END,NULL)
              WHERE (host=? OR guest=?) AND json_array_length(data,'$.rounds')=json_array_length(data,'$.tasks')
              AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND user_id IS ?)`)
            .bind(u.pid,u.pid,u.pid,u.pid,u.pid,u.rev,uid));
          batch.push(d.prepare('DELETE FROM mvp_game_players WHERE pid=? AND rev=? AND user_id IS ?').bind(u.pid,u.rev,uid));
        }
        if(batch.length){
          const writes=await d.batch(batch);
          if(u.rev)changed(writes.at(-1));
        }
        return send({reset:true});
      }
      if(cupActions.includes(action.type)){
        u.cup=await cupAction(d,u,action,db);
      }
      else if(allianceActions.includes(action.type)){
        await allianceAction(d,u,action);
      }
      else if(eventActions.includes(action.type)){
        u.visit=await eventAction(env,u,action);
        if(action.type!=='recordRegistrations')u.events=await eventInfo(d,u.member.id);
      }
      else if(specialActions.includes(action.type)){
        if(await proof(env,u,action,db)){
          changed(await saveQuery(d,u).run());u.rev++;
        }
        u.proofs=await proofList(d,u.member?.id);
      }
      else if(r)r=await roomAction(d,u,action,r,db);
      else if(action.type==='host'||action.type==='join')r=await createOrJoin(d,u,action,db);
      else{
        check(!action.code,'Dieser Raum wurde geschlossen.');
        act(u.state,action,db);
        if(action.type==='finish')await saveResult(d,u);
        else{changed(await saveQuery(d,u).run());u.rev++;}
      }
    }
    if((pushKey||nativeEnabled(env))&&r?.guest&&['join','play'].includes(action?.type))
      ctx?.waitUntil(turnReminder(env,r,u.pid).catch(()=>{}));
    if(u.state.starter&&!query.has('watch')&&(!action||allianceActions.includes(action.type)||['finish','close','rename'].includes(action.type)))
      u.week=await allianceInfo(d,u);
    const state=view(u,r,db,providers);
    if(!action&&!query.has('watch')){
      if(pushKey)state.pushKey=pushKey;
      if(u.mobile)state.nativeAlerts=true;
    }
    return send(state);
  }catch(e){
    if(e instanceof RuleError)return send({error:e.message},400);
    if(e instanceof Conflict)return send({error:'Dieser Spielstand hat sich geändert.'},409);
    console.error('MVP Rush API',String(e).slice(0,180));
    return send({error:'Verbindung zur Liga unterbrochen. Versuche es erneut.'},503);
  }
}

const strongHeaders={...noIndex,
  'content-security-policy':"default-src 'none'; script-src 'self'; worker-src 'self'; manifest-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https://img.m365.fm; connect-src 'self' https://api-dub.m365.fm; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
  'x-frame-options':'DENY','permissions-policy':'camera=(), microphone=(), geolocation=()'};
const missing=()=>new Response('Nicht gefunden',{status:404,headers:noCache});
async function portrait(id,env,request){
  if(!GUID.test(id))return missing();
  const db=await directory(env);
  if(!db?.people[id]?.photo)return missing();
  if(!await rate(env,'photo/'+(request.headers.get('cf-connecting-ip')||'local')))return new Response(null,{status:429});
  // Fixed host and fixed UUID path. Never forward cookies, refs or addresses.
  // workerd accepts only manual or follow. Reject redirects here so a
  // response from the approved photo host cannot select a different host.
  const source=await fetch(PHOTO+id,{redirect:'manual',signal:AbortSignal.timeout(8000)});
  if(source.status!==200||Number(source.headers.get('content-length'))>2000000){
    await source.body?.cancel();
    return missing();
  }
  const bytes=new Uint8Array(await source.arrayBuffer());
  const mime=bytes[0]===137&&bytes[1]===80&&bytes[2]===78?'image/png':
    bytes[0]===255&&bytes[1]===216?'image/jpeg':
    bytes[0]===82&&bytes[1]===73&&bytes[8]===87?'image/webp':'';
  if(!mime||bytes.length>2000000)return missing();
  return new Response(bytes,{headers:{...noIndex,'content-type':mime,'cache-control':'private,max-age=7200',
    'cross-origin-resource-policy':'same-origin','content-security-policy':"default-src 'none'; sandbox"}});
}
export async function gameSite(env,request,ctx){
  if(!['GET','HEAD'].includes(request.method))return missing();
  const url=new URL(request.url);
  const path=url.pathname;
  if(path.startsWith('/visit/')){
    if(!await rate(env,'visit/'+(request.headers.get('cf-connecting-ip')||'local')))return missing();
    return visit(env,request);
  }
  const route=pageRoute(path);
  const page=(body,type,language,publicPage=true)=>{
    const headers=new Headers(strongHeaders);
    headers.set('content-type',type+'; charset=utf-8');
    headers.set('cache-control',publicPage?'public,max-age=600,no-transform':'no-cache,no-transform');
    if(language)headers.set('content-language',language);
    if(publicPage)headers.delete('x-robots-tag');
    return new Response(request.method==='HEAD'?null:body,{headers});
  };
  const manifest=gameManifest(path);
  if(manifest)return page(JSON.stringify(manifest),'application/manifest+json',manifest.lang);
  if(path==='/robots.txt')return page(robots,'text/plain');
  if(path==='/sitemap.xml')return page(sitemap(),'application/xml');
  if(path==='/sitemap-cards.xml')return page(cardMap(),'application/xml');
  if(path.startsWith('/.well-known/')){
    const association=associations(env,path);
    if(!association)return missing();
    const res=page(JSON.stringify(association),'application/json');
    res.headers.set('x-robots-tag','noindex');
    return res;
  }
  const book=guideRoute(path);
  if(book){
    if(book.target!==path)return Response.redirect(origin(env)+book.target,301);
    return page(await guide(env,book),'text/html',book.l);
  }
  if(path==='/index.html')return Response.redirect(origin(env)+'/',301);
  if(route){
    const {l,play,target}=route;
    if(path!==target)return Response.redirect(origin(env)+target+url.search,301);
    if(route.bio)return page(aboutMirko(l,await featuredEdition(env).catch(()=>null)),'text/html',l);
    if(route.news)return page(updates(l),'text/html',l);
    if(!play)return page(landing(l,await featuredEdition(env).catch(()=>null),env.MVP_GOOGLE_SITE_VERIFICATION),'text/html',l);
    if(!env.MVP_FILES)return missing();
    const file=await env.MVP_FILES.fetch(new Request(new URL('/',request.url)));
    if(!file.ok)return missing();
    return page(localGamePage(await file.text(),l),'text/html',l,false);
  }
  const shared=socialRoute(path);
  if(shared){
    if(!env.MVP_FILES||!await rate(env,'social/'+(request.headers.get('cf-connecting-ip')||'local')))return new Response(null,{status:429,headers:noCache});
    return social(env,request,ctx,shared,page,missing,portrait);
  }
  if(path.startsWith('/hero/')){
    const id=path.match(/^\/hero\/([a-f0-9-]{36})\.jpg$/)?.[1];
    if(!env.MVP_FILES||!HEROES.has(id))return missing();
    const db=await featuredEdition(env);
    if(!db?.people[id]?.photo)return missing();
    const pic=await env.MVP_FILES.fetch(new Request(new URL('/prints/hero-'+HEROES.get(id)+'.jpg',request.url)));
    if(!pic.ok)return missing();
    return new Response(request.method==='HEAD'?null:pic.body,{headers:{...noIndex,
      'content-type':'image/jpeg','cache-control':'private, max-age=3600',
      'cross-origin-resource-policy':'same-origin','content-security-policy':"default-src 'none'; sandbox"}});
  }
  if(path.startsWith('/portrait/'))return portrait(path.slice(10),env,request).catch(missing);
  if(path==='/directory'){
    if(!await rate(env,'catalog/'+(request.headers.get('cf-connecting-ip')||'local')))return json({error:'Bitte kurz warten.'},noCache,429);
    const db=await directory(env);
    return db?json(listing(db,url),noCache):json({error:'Verzeichnis lädt.'},noCache,503);
  }
  if(!env.MVP_FILES||!/^\/(?:locales\/[a-z]{2}\.js|silhouette\.tflite|[a-z][a-z0-9._-]*\.(?:css|js|svg)|(?:art|fonts|licenses)\/[a-zA-Z0-9._-]+\.(?:webp|jpg|png|woff2|txt))?$/.test(path))return missing();
  const art=path.startsWith('/art/');
  const asset=await env.MVP_FILES.fetch(request);
  const headers=new Headers(asset.headers);
  for(const [key,value] of Object.entries(strongHeaders))headers.set(key,value);
  headers.set('cache-control',art||path.endsWith('.tflite')||path.startsWith('/fonts/')?'public,max-age=604800':'no-cache');
  if(path==='/art/share.webp'||path==='/art/mirko-peters.jpg')headers.delete('x-robots-tag');
  if(path==='/silhouette.tflite')headers.set('content-type','application/octet-stream');
  return new Response(request.method==='HEAD'?null:asset.body,{status:asset.status,headers});
}
// Plug into the community worker's existing morning maintenance pass. There
// is no separate scheduler and a successful edition is only loaded once/month.
export async function maintain(env){
  const time=seconds();
  await closeExpired(env.DB,time);
  await prunePush(env.DB,time);
  await maintainCup(env.DB,time);
  if(subscriptionKey(env)||nativeEnabled(env))await dailyReminder(env).catch(()=>console.error('MVP Rush daily reminder unavailable'));
  await env.DB.batch([
    ...cleanupEvents(env.DB,time),
    cleanupAlliance(env.DB,time),
    env.DB.prepare("DELETE FROM mvp_game_app_codes WHERE expires<=?").bind(time),
    env.DB.prepare("DELETE FROM mvp_game_web_sessions WHERE expires<=?").bind(time),
    env.DB.prepare("DELETE FROM mvp_game_attendance WHERE expires<?").bind(time),
    env.DB.prepare('DELETE FROM mvp_game_players WHERE user_id IS NULL AND touched<?').bind(time-30*86400)
  ]);
  return refresh(env);
}
