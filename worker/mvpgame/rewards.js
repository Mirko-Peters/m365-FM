import {check} from './engine.js';
import {NETWORK,issuable,SPECIALS,SESSIONS,proofCards} from './public/specials.js';
import {fingerprint} from './public/attendance.js';
import {awardBadges} from './public/goals.js';
import {sign} from '../src/util.js';

export const specialActions=['requestProof','grantProof','redeemProof','recordAttendance','matchAttendance'];
const ticket=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),
  b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');
const opaque=(secret,digest)=>sign(secret,'mvp-rush/attendance/v1/'+digest);
const confirmation=(d,uid,key,time)=>d.prepare('INSERT OR IGNORE INTO mvp_game_proofs(user_id,special,ticket,issued) VALUES(?,?,?,?)')
  .bind(uid,key,ticket(),time);
export async function proofList(db,uid){
 if(!uid)return [];
 const rows=await db.prepare('SELECT special,ticket,verified FROM mvp_game_proofs WHERE user_id=?').bind(uid).all();
 return rows.results.map(({special,ticket,verified})=>({special,ticket,verified:!!verified}));
}
export async function proof(env,user,action,people,time=Math.floor(Date.now()/1000)){
  const uid=user.member?.id,key=action.special,d=env.DB;
  check(uid,'Melde dich zuerst mit M365.FM an.');
  check(typeof key==='string'&&(key===NETWORK||Object.hasOwn(SESSIONS,key)));
  const talk=SESSIONS[key],start=talk?Date.parse(talk.start)/1000:0;
  if(action.type==='requestProof'){
    await confirmation(d,uid,key,time).run();
    return false;
  }
  check(!talk||time>=start,'Diese Session hat noch nicht begonnen.');
  if(action.type==='grantProof'||action.type==='recordAttendance'){
    check(user.admin===true,'Nur die Eventleitung kann die Teilnahme bestätigen.');
    check(action.confirm===true,'Bestätige die Prüfung.');
    if(action.type==='recordAttendance'){
      check(talk&&time<start+180*86400&&env.SESSION_SECRET);
      const hashes=action.hashes;
      check(Array.isArray(hashes)&&hashes.length>0&&hashes.length<=24&&hashes.every(x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x)));
      const values=await Promise.all(hashes.map(x=>opaque(env.SESSION_SECRET,x)));
      await d.batch(values.map(v=>d.prepare('INSERT OR IGNORE INTO mvp_game_attendance(session_key,proof,expires) VALUES(?,?,?)').bind(key,v,start+180*86400)));
      return false;
    }
    const code=String(action.ticket||'').replace(/[\s-]/g,'').toUpperCase();
    check(/^[A-HJ-NP-Z2-9]{16}$/.test(code),'Ungültige Kennung.');
    const res=await d.prepare('UPDATE mvp_game_proofs SET verified=?,verified_by=? WHERE ticket=? AND special=? AND user_id<>? AND verified IS NULL')
      .bind(time,uid,code,key,uid).run();
    check(res.meta.changes===1,'Diese Kennung ist falsch oder bereits bestätigt.');
    return false;
  }
  if(action.type==='matchAttendance'){
    check(talk&&env.SESSION_SECRET);
    const mail=await d.prepare('SELECT email FROM mail_addr WHERE user_id=? AND verified=1').bind(uid).first();
    check(mail?.email,'Bestätige zuerst deine E-Mail bei M365.FM.');
    const marker=await opaque(env.SESSION_SECRET,await fingerprint(key,mail.email));
    const [claim]=await d.batch([
      d.prepare('UPDATE mvp_game_attendance SET claimed_by=? WHERE session_key=? AND proof=? AND expires>? AND (claimed_by IS NULL OR claimed_by=?)')
        .bind(uid,key,marker,time,uid),
      confirmation(d,uid,key,time),
      d.prepare('UPDATE mvp_game_proofs SET verified=? WHERE user_id=? AND special=? AND verified IS NULL AND EXISTS (SELECT 1 FROM mvp_game_attendance WHERE session_key=? AND proof=? AND expires>? AND claimed_by=?)')
        .bind(time,uid,key,key,marker,time,uid)
    ]);
    check(claim.meta.changes,'Noch kein Teilnahmenachweis für diese Session gefunden.');
    return false;
  }
  check(action.type==='redeemProof'&&user.state.starter&&!user.state.inbox.length,'Öffne erst beide Startbooster.');
  check(!user.state.room&&!user.state.battle&&!user.state.pack&&!user.state.report,'Beende zuerst dein Duell oder deinen Booster.');
  const ok=await d.prepare('SELECT verified FROM mvp_game_proofs WHERE user_id=? AND special=? AND verified IS NOT NULL').bind(uid,key).first();
  check(ok&&ok.verified>=start,'Die Bestätigung steht noch aus.');
  // A verified talk entitles a player to every speaker on that talk, once.
  const cards=proofCards(key).filter(id=>!user.state.cards[id]);
  check(cards.length,'Diese Sonderkarte gehört dir schon.');
  const active=cards.filter(id=>issuable(people,id));
  check(active.length,'Diese Edition ist nicht mehr verfügbar.');
  for(const id of active)user.state.cards[id]={topic:SPECIALS[id].topics[0],origin:null,pack:0,
     stamp:new Date(time*1000).toISOString().slice(0,7),xp:0,skills:[],gear:null};
  awardBadges(user.state,people);
  return true;
}
