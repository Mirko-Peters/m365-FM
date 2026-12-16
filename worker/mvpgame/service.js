// D1 ownership and optimistic version checks. All outcomes, rewards, draws
// and private moves are decided here, never accepted from a browser.
import {act,battle,check,dice,displayBattle,displayState,fresh,play,RuleError,settle,team} from './engine.js';
import {landing,localGamePage,pageRoute,robots,sitemap} from './landing.js';
import {directory,GUID,listing,PHOTO,refresh} from './directory.js';
import {SPECIALS} from './public/specials.js';
import {awardBadges} from './public/goals.js';
import {proof,proofList,specialActions} from './rewards.js';
import {isAdmin,readSession,cookie,randomToken,sha256hex} from '../src/util.js';

const seconds=()=>Math.floor(Date.now()/1000);
const guestCookie='__Host-mvprush';
export const origin=env=>env.MVP_GAME_SITE==='https://mvpgame.m365.fm'?env.MVP_GAME_SITE:'';
const roomKey=()=>Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(dice()*32)]).join('');
const json=(value,headers,status=200)=>Response.json(value,{status,headers});
const noIndex={'x-robots-tag':'noindex, nofollow, noarchive','x-content-type-options':'nosniff','referrer-policy':'no-referrer'};
const noCache={...noIndex,'cache-control':'private, no-store'};
const tokenCookie=(token,max)=>cookie(guestCookie,token,max);
class Conflict extends Error {}
function changed(x){if(!x?.meta?.changes)throw new Conflict();}
async function rate(env,key){
  if(!env.RL_GAME)return true;
  return (await env.RL_GAME.limit({key})).success;
}
const playerById=(d,pid)=>d.prepare('SELECT * FROM mvp_game_players WHERE pid=? AND user_id IS NULL').bind(pid).first();
async function account(env,request,headers){
  const d=env.DB;
  const uid=await readSession(env,request);
  const member=uid?await d.prepare('SELECT id,name,provider,sub,role FROM users WHERE id=? AND banned=0 AND merged_into IS NULL').bind(uid).first():null;
  const token=/(?:^|;\s*)__Host-mvprush=([A-Za-z0-9_-]{32})(?:;|$)/.exec(request.headers.get('cookie')||'')?.[1];
  let pid,record;
  if(member){
    record=await d.prepare('SELECT * FROM mvp_game_players WHERE user_id=?').bind(uid).first();
    // An existing account always wins. On its first visit bind the anonymous
    // save to that account, invalidating guest access to it in the same write.
    if(!record&&token){
      const guest='g:'+await sha256hex(token);
      const old=await playerById(d,guest);
      if(old){
        const merged=await d.prepare('UPDATE OR IGNORE mvp_game_players SET user_id=?,rev=rev+1,touched=? WHERE pid=? AND user_id IS NULL')
          .bind(uid,seconds(),guest).run();
        record=await d.prepare('SELECT * FROM mvp_game_players WHERE user_id=?').bind(uid).first();
        if(merged.meta.changes)headers.append('set-cookie',tokenCookie('',0));
      }
    }
    pid=record?.pid||'u:'+await sha256hex('mvprush/account/'+uid);
  }else{
    const key=token||randomToken(24);
    pid='g:'+await sha256hex(key);
    record=token?await playerById(d,pid):null;
    if(!token||request.method==='POST')headers.append('set-cookie',tokenCookie(key,30*86400));
  }
  const scope=(await sha256hex('ui/'+pid+'/'+(member?.id||0))).slice(0,20);
  return {pid,member,admin:!!member&&isAdmin(env,member),scope,rev:record?.rev||0,state:record?JSON.parse(record.state):fresh()};
}
function saveQuery(d,u,extra='',values=[]){
  const state=JSON.stringify(u.state);
  if(!u.rev)return d.prepare('INSERT OR IGNORE INTO mvp_game_players(pid,user_id,rev,state,touched) VALUES(?,?,1,?,?)')
    .bind(u.pid,u.member?.id||null,state,seconds());
  return d.prepare('UPDATE mvp_game_players SET state=?,rev=rev+1,touched=? WHERE pid=? AND rev=? AND user_id IS ? '+extra)
    .bind(state,seconds(),u.pid,u.rev,u.member?.id||null,...values);
}
async function loadRoom(d,code){
  const r=await d.prepare('SELECT * FROM mvp_game_rooms WHERE code=? AND expires>?').bind(code,seconds()).first();
  if(!r||r.host&&r.guest)return r;
  const game=JSON.parse(r.data);
  if(!game.rounds)return r.host?r:null; // The only joinable state.
  // The other save was deleted. Never reopen that seat. A finished game
  // is still payable to the remaining player, with an anonymous opponent.
  if(game.rounds.length!==3||!r.host&&!r.guest)return null;
  const removed=r.host?1:0;
  game.teams[removed].name='Gast Consulting';
  game.teams[removed].emblem=null;
  return {...r,host:r.host||'closed',guest:r.guest||'closed',data:JSON.stringify(game)};
}
const seat=(r,pid)=>r.host===pid?0:r.guest===pid?1:-1;
async function activeRoom(d,u){
  if(!u.state.room)return null;
  const r=await loadRoom(d,u.state.room);
  if(!r||seat(r,u.pid)<0){
    u.state.room=null;
    changed(await saveQuery(d,u).run());u.rev++;
    return null;
  }
  return r;
}
async function createOrJoin(d,u,a,db){
  const s=u.state;
  check(!s.pack&&!s.inbox.length&&!s.report&&!s.battle&&!s.room&&s.starter,'Öffne erst deine Booster.');
  const own=team(s,db);
  const join=a.type==='join';
  const code=join?String(a.code||'').trim().toUpperCase():roomKey();
  check(/^[A-HJ-NP-Z2-9]{6}$/.test(code),'Der Code hat sechs Zeichen.');
  s.room=code;
  if(join){
    const r=await loadRoom(d,code);
    check(r&&!r.guest&&r.host!==u.pid,'Raum nicht gefunden, bereits belegt oder abgelaufen.');
    const game=battle('room',JSON.parse(r.data).host,own,dice,Math.floor(dice()*3));
    const first=saveQuery(d,u,'AND EXISTS(SELECT 1 FROM mvp_game_rooms WHERE code=? AND rev=? AND guest IS NULL)',[code,r.rev]);
    const second=d.prepare("UPDATE mvp_game_rooms SET guest=?,data=?,rev=rev+1,expires=? WHERE code=? AND rev=? AND guest IS NULL AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND json_extract(state,'$.room')=?)")
      .bind(u.pid,JSON.stringify(game),seconds()+3600,code,r.rev,u.pid,u.rev+1,code);
    const writes=await d.batch([first,second]);
    changed(writes[0]);changed(writes[1]);
  }else{
    const writes=await d.batch([saveQuery(d,u),
      d.prepare("INSERT INTO mvp_game_rooms(code,host,rev,data,expires) SELECT ?,?,1,?,? WHERE EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND json_extract(state,'$.room')=?)")
       .bind(code,u.pid,JSON.stringify({host:own}),seconds()+1800,u.pid,u.rev+1,code)]);
    changed(writes[0]);changed(writes[1]);
  }
  u.rev++;
  return loadRoom(d,code);
}
async function roomAction(d,u,a,r,db){
  const side=seat(r,u.pid);
  check(side>=0&&a.code===r.code,'Dein Duell hat sich geändert.');
  if(a.type==='leave'){
    check(!r.guest||JSON.parse(r.data).rounds.length<3,'Bitte hole deine Belohnung ab.');
    u.state.room=null;
    const writes=await d.batch([saveQuery(d,u,'AND EXISTS(SELECT 1 FROM mvp_game_rooms WHERE code=? AND rev=?)',[r.code,r.rev]),
     d.prepare("DELETE FROM mvp_game_rooms WHERE code=? AND rev=? AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND json_extract(state,'$.room') IS NULL)")
     .bind(r.code,r.rev,u.pid,u.rev+1)]);
    changed(writes[0]);u.rev++;
    return null;
  }
  check(r.guest,'Die zweite Firma ist noch nicht da.');
  if(a.type==='finish'){
    settle(u.state,JSON.parse(r.data),side);awardBadges(u.state,db);
    changed(await saveQuery(d,u).run());u.rev++;return null;
  }
  check(a.type==='play');
  // Simultaneous plays: the second writer retries against the first move;
  // an already played card or a repeated round can never be submitted twice.
  for(let n=0;n<3;n++){
    if(!r||seat(r,u.pid)!==side)throw new Conflict();
    const game=JSON.parse(r.data);
    check(a.round===game.rounds.length&&!game.pending[side],'Dein Zug wurde schon gespeichert.');
    play(game,side,a.move);
    const expiry=seconds()+(game.rounds.length===3?7*86400:3600);
    const commit=await d.prepare('UPDATE mvp_game_rooms SET rev=rev+1,data=?,expires=? WHERE code=? AND rev=?')
       .bind(JSON.stringify(game),expiry,r.code,r.rev).run();
    r=await loadRoom(d,r.code);
    if(commit.meta.changes)return r;
  }
  throw new Conflict();
}
function view(u,r,db,providers){
  awardBadges(u.state,db);
  const s=displayState(u.state);
  let live=null;
  if(r){
    const side=seat(r,u.pid);
    live={code:r.code,rev:r.rev,side,expires:r.expires};
    if(r.guest)s.battle=displayBattle(JSON.parse(r.data),side);
  }
  const ids=new Set([...Object.keys(s.cards),s.wish?.id]);
  for(const t of s.battle?.teams||[])for(const c of t.cards)ids.add(c.id);
  return {state:s,admin:u.admin,proofs:u.proofs,scope:u.scope,rev:u.rev,live,providers,member:u.member?.name||null,
    unavailable:Object.values(SPECIALS).filter(p=>p.source&&!db.people[p.source]).map(p=>p.id),
    noPhoto:Object.values(SPECIALS).filter(p=>p.source&&!db.people[p.source]?.photo).map(p=>p.id),
    people:Array.from(ids).map(id=>db.people[id]).filter(Boolean),total:db.size,updatedAt:db.date};
}
export async function playAPI(env,request,providers){
  const allowed=origin(env);
  if(!allowed||request.headers.get('origin')!==allowed)return json({error:'origin'},noCache,403);
  const headers=new Headers({...noCache,vary:'Origin','access-control-allow-origin':allowed,
    'access-control-allow-credentials':'true','access-control-allow-headers':'content-type, x-requested-with',
    'access-control-allow-methods':'GET, POST, OPTIONS','access-control-max-age':'7200'});
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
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
    const u=await account(env,request,headers);
    const query=new URL(request.url).searchParams;
    let r=await activeRoom(d,u);
    if(!action&&r&&query.get('watch')===r.code&&Number(query.get('version'))===r.rev&&query.get('scope')===u.scope)
      return send({unchanged:true});
    const db=await directory(env,['starter','open','buyPack','redeemProof','wish'].includes(action?.type));
    if(!db)return send({error:'Das MVP-Verzeichnis lädt noch. Bitte kurz warten.'},503);
    u.proofs=await proofList(d,u.member?.id);
    if(action){
      if(u.rev!==action.rev||u.scope!==action.scope)return send({error:'Spielstand aktualisiert.',current:view(u,r,db,providers)},409);
      if(action.type==='logout'){
        check(u.member,'Du bist bereits als Gast unterwegs.');
        headers.append('set-cookie',cookie('m365s','',0));
        return send({logout:true});
      }
      if(action.type==='reset'){
        check(!u.state.room,'Verlasse zuerst das Duell.');
        // A stale tab must not erase the proofs of a newer save. All
        // predicates see the same transaction, including a proof-only account.
        const uid=u.member?.id||null;
        const batch=[];
        if(uid){
          for(const [table,column] of [['mvp_game_proofs','user_id'],['mvp_game_attendance','claimed_by']]){
            batch.push(d.prepare(`DELETE FROM ${table} WHERE ${column}=? AND COALESCE((SELECT rev FROM mvp_game_players WHERE user_id=?),0)=?`).bind(uid,uid,u.rev));
          }
        }
        if(u.rev){
          batch.push(d.prepare(`UPDATE mvp_game_rooms SET data=json_set(data,
              CASE WHEN host=? THEN '$.teams[0].name' ELSE '$.teams[1].name' END,'Gast Consulting',
              CASE WHEN host=? THEN '$.teams[0].emblem' ELSE '$.teams[1].emblem' END,NULL)
              WHERE (host=? OR guest=?) AND json_array_length(data,'$.rounds')=3
              AND EXISTS(SELECT 1 FROM mvp_game_players WHERE pid=? AND rev=? AND user_id IS ?)`)
            .bind(u.pid,u.pid,u.pid,u.pid,u.pid,u.rev,uid));
          batch.push(d.prepare('DELETE FROM mvp_game_players WHERE pid=? AND rev=? AND user_id IS ?').bind(u.pid,u.rev,uid));
        }
        if(batch.length){
          const writes=await d.batch(batch);
          if(u.rev)changed(writes.at(-1));
        }
        if(!u.member)headers.append('set-cookie',tokenCookie('',0));
        return send({reset:true});
      }
      if(specialActions.includes(action.type)){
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
        changed(await saveQuery(d,u).run());
        u.rev++;
      }
    }
    return send(view(u,r,db,providers));
  }catch(e){
    if(e instanceof RuleError)return send({error:e.message},400);
    if(e instanceof Conflict)return send({error:'Dieser Spielstand hat sich geändert.'},409);
    console.error('MVP Rush API',String(e).slice(0,180));
    return send({error:'Verbindung zur Liga unterbrochen. Versuche es erneut.'},503);
  }
}

const strongHeaders={...noIndex,
  'content-security-policy':"default-src 'none'; script-src 'self'; worker-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://img.m365.fm; connect-src 'self' https://api-dub.m365.fm; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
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
  const route=pageRoute(path);
  const page=(body,type,language,publicPage=true)=>{
    const headers=new Headers(strongHeaders);
    headers.set('content-type',type+'; charset=utf-8');
    headers.set('cache-control',publicPage?'public,max-age=600,no-transform':'no-cache,no-transform');
    if(language)headers.set('content-language',language);
    if(publicPage)headers.delete('x-robots-tag');
    return new Response(request.method==='HEAD'?null:body,{headers});
  };
  if(path==='/robots.txt')return page(robots,'text/plain');
  if(path==='/sitemap.xml')return page(sitemap(),'application/xml');
  if(path==='/index.html')return Response.redirect(origin(env)+'/',301);
  if(route){
    const {l,play,target}=route;
    if(path!==target)return Response.redirect(origin(env)+target+url.search,301);
    if(!play)return page(landing(l),'text/html',l);
    if(!env.MVP_FILES)return missing();
    const file=await env.MVP_FILES.fetch(new Request(new URL('/',request.url)));
    if(!file.ok)return missing();
    return page(localGamePage(await file.text(),l),'text/html',l,false);
  }
  if(path.startsWith('/portrait/'))return portrait(path.slice(10),env,request).catch(missing);
  if(path==='/directory'){
    if(!await rate(env,'catalog/'+(request.headers.get('cf-connecting-ip')||'local')))return json({error:'Bitte kurz warten.'},noCache,429);
    const db=await directory(env);
    return db?json(listing(db,url),noCache):json({error:'Verzeichnis lädt.'},noCache,503);
  }
  if(!env.MVP_FILES||!/^\/(?:locales\/[a-z]{2}\.js|silhouette\.tflite|[a-z][a-z0-9._-]*\.(?:css|js|svg)|(?:art|fonts|licenses)\/[a-zA-Z0-9._-]+\.(?:webp|woff2|txt))?$/.test(path))return missing();
  const art=path.startsWith('/art/');
  const asset=await env.MVP_FILES.fetch(request);
  const headers=new Headers(asset.headers);
  for(const [key,value] of Object.entries(strongHeaders))headers.set(key,value);
  headers.set('cache-control',art||path.endsWith('.tflite')||path.startsWith('/fonts/')?'public,max-age=604800':'no-cache');
  if(path==='/art/share.webp')headers.delete('x-robots-tag');
  if(path==='/silhouette.tflite')headers.set('content-type','application/octet-stream');
  return new Response(request.method==='HEAD'?null:asset.body,{status:asset.status,headers});
}
// Plug into the community worker's existing morning maintenance pass. There
// is no separate scheduler and a successful edition is only loaded once/month.
export async function maintain(env){
  const time=seconds();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM mvp_game_rooms WHERE expires<? OR (host IS NULL AND guest IS NULL)').bind(time),
    env.DB.prepare("DELETE FROM mvp_game_attendance WHERE expires<?").bind(time),
    env.DB.prepare('DELETE FROM mvp_game_players WHERE user_id IS NULL AND touched<?').bind(time-30*86400)
  ]);
  return refresh(env);
}
