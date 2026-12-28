// Manual, admin-only preview and one-off delivery. No cron, outbox, arbitrary
// recipient field, partner ads or sign-in/ownership tokens in invitations.
import { cleanEmailAddr } from "./claimverify.js";
import { unsubUrl } from "./mail.js";
import { mailReady, sendMail } from "./mailer.js";
import { esc, rateLimit, sign } from "./util.js";

const now = () => Math.floor(Date.now()/1000);
const validRecipient = `m.status='active' AND m.role='owner' AND o.public=1 AND o.unclaimed=0
  AND u.banned=0 AND a.verified=1
  AND NOT EXISTS(SELECT 1 FROM invite_block b WHERE b.email=lower(trim(a.email)))
  AND NOT EXISTS(SELECT 1 FROM mail_addr other JOIN mail_prefs pref ON pref.user_id=other.user_id
      WHERE lower(trim(other.email))=lower(trim(a.email)) AND pref.kind IN ('weekly','provider_invite') AND pref.on_=0)`;
const joins = `orgs o JOIN org_members m ON m.org_id=o.id JOIN users u ON u.id=m.user_id
  JOIN mail_addr a ON a.user_id=m.user_id`;

function message(site, lang, count) {
  const de = lang === "de";
  const subject = de ? "Firmenprofil auf M365.FM kostenlos pflegen" : "Manage your M365.FM company profile for free";
  const title = count===1 ? (de?"Ihr Firmenprofil":"your company profile") : (de?"Ihre Firmenprofile":"your company profiles");
  const paragraphs = de ? [
    "Guten Tag,",
    "Sie können " + title + " auf M365.FM kostenlos pflegen. Melden Sie sich mit dem hinterlegten Konto an und wählen Sie Ihre Firma aus.",
    "Stimmen Website, Leistungen und Standorte noch? Prüfen Sie die Angaben im Fragebogen. Sie können einen Entwurf speichern und vor der Veröffentlichung die Vorschau ansehen.",
    "Die Einladung vergibt keine Zugriffsrechte. Bitte geben Sie keine Passwörter oder Anmeldecodes weiter.",
    "Viele Grüße vom Team von M365.FM",
  ] : [
    "Hello,",
    "You can manage " + title + " on M365.FM for free. Sign in with the account you already use and select your company.",
    "Are your website, services and locations up to date? Review the questionnaire, save a draft and preview changes before publishing.",
    "This invitation does not grant access. Never share passwords or sign-in codes.",
    "The M365.FM team",
  ];
  const url=site+(de?"/de/anbieter/":"/providers/");
  const button=de?"Firmenprofil pflegen":"Manage company profile";
  const stop=de?"Keine weiteren Einladungen zur Profilpflege erhalten":"Unsubscribe from company profile invitations";
  return {lang,subject,paragraphs,url,button,stop};
}

async function audience(env) {
  const db=env.DB;
  const {n}=await db.prepare("SELECT COUNT(*) n FROM orgs WHERE public=1 AND unclaimed=0").first();
  const used=await db.prepare("SELECT recipient_key,org_ids,status FROM org_provider_invitation").all();
  const done=new Set(), sentTo=new Set();
  for (const r of used.results) {
    sentTo.add(r.recipient_key);
    for (const org of JSON.parse(r.org_ids)) done.add(org);
  }
  const eligible=(await db.prepare(`SELECT o.id,o.name,o.handle,m.user_id,a.email,u.lang FROM `+joins+
    " WHERE "+validRecipient+" ORDER BY o.id,m.created,m.user_id").all()).results;
  const groups=new Map();
  for (const r of eligible) {
    if (done.has(r.id)) continue;
    const email=cleanEmailAddr(r.email);
    if (!email) continue;
    // At most one eligible owner per firm. Multiple firms at the same mailbox
    // receive just one message, containing no firm names or private details.
    done.add(r.id);
    const key=await sign(env.SESSION_SECRET,"provider-welcome-v1:"+email);
    if (sentTo.has(key)) continue;
    if (!groups.has(key)) groups.set(key,{key,email,uid:r.user_id,lang:r.lang==="de"?"de":"en",companies:[]});
    groups.get(key).companies.push({id:r.id,handle:r.handle,name:r.name,uid:r.user_id});
  }
  const list=[];
  for (const g of groups.values()) {
    const mail=message(env.SITE,g.lang,g.companies.length);
    // A changed owner, address, company or template invalidates the preview.
    const id=await sign(env.SESSION_SECRET,JSON.stringify([g.key,g.companies,mail]));
    list.push({...g,id,mail});
  }
  return { total:n,list };
}

async function reserve(env,g) {
  const ids=g.companies.map(c=>c.id), db=env.DB;
  const members=JSON.stringify(g.companies.map(c=>({id:c.id,uid:c.uid})));
  // A concurrent request or a last-second opt-out must win over the send.
  const result=await db.prepare(`INSERT OR IGNORE INTO org_provider_invitation(recipient_key,user_id,org_ids,status,created)
    SELECT ?,?,?,'reserved',? WHERE
      (SELECT COUNT(*) FROM `+joins+` JOIN json_each(?) j ON o.id=json_extract(j.value,'$.id')
        AND m.user_id=json_extract(j.value,'$.uid') WHERE `+validRecipient+` AND lower(trim(a.email))=?)=?
      AND NOT EXISTS(SELECT 1 FROM org_provider_invitation i, json_each(i.org_ids) t
        WHERE t.value IN (SELECT value FROM json_each(?)))`)
    .bind(g.key,g.uid,JSON.stringify(ids),now(),members,g.email,ids.length,JSON.stringify(ids)).run();
  return Number(result.meta?.changes)===1;
}

export async function providerInvitations(env,request,user,J,asToken=false) {
  const reply=(data,s=200)=>J(data,s,{"cache-control":"private, no-store"});
  if (asToken || !user?.admin || user.banned) return reply({error:"forbidden"},403);
  if (!["GET","POST"].includes(request.method)) return reply({error:"method"},405);
  const {total,list}=await audience(env);
  if (request.method==="GET") {
    const groups=list.map(g=>({id:g.id,names:g.companies.map(c=>c.name),mail:g.mail}));
    const eligible=groups.reduce((a,g)=>a+g.names.length,0);
    return reply({total,eligible,groups,configured:mailReady(env)});
  }
  const body=await request.json().catch(()=>null);
  if (body?.confirm_send!==true || !Array.isArray(body.selection) || !body.selection.length)
    return reply({error:"confirm_required"},400);
  const selected=list.filter(g=>body.selection.includes(g.id));
  if (selected.length!==body.selection.length) return reply({error:"conflict"},409);
  if (!mailReady(env)) return reply({error:"mail_off"},503);
  if (!await rateLimit(env.DB,"provider_invite:"+user.id,5,3600)) return reply({error:"rate_limit"},429);
  // A Worker deployment can precede the static site release. Never send
  // anyone into a redirect, a missing route or a login that isn't published.
  for (const target of new Set(selected.map(g=>g.mail.url))) {
    try {
      // workerd supports only "manual" and "follow". Check the original
      // response so a redirect can never count as a working sign-in page.
      const r=await fetch(target,{redirect:"manual",cache:"no-store"});
      if (r.status!==200 || !(await r.text()).includes('id="provider-portal"')) return reply({error:"portal_offline"},409);
    } catch { return reply({error:"portal_offline"},409); }
  }
  const result={sent:0,companies:0,skipped:0,unconfirmed:0};
  for (const g of selected) {
    const un=await unsubUrl(env,g.uid,"provider_invite");
    if (!await reserve(env,g)) {result.skipped++;continue;}
    const {lang,subject,paragraphs,url,button,stop}=g.mail;
    const lines=paragraphs.map(x=>"<p>"+esc(x)+"</p>");
    lines.splice(3,0,'<p><a href="'+esc(url)+'">'+esc(button)+'</a></p>');
    const parts=[...paragraphs];
    parts.splice(3,0,url);
    // Leave even an ambiguous transport failure reserved for manual review.
    // Retrying automatically could deliver a duplicate to a real owner.
    const sent=await sendMail(env,{to:g.email,subject,lang,banner:false,
      html:lines.join("")+'<p><a href="'+esc(un)+'">'+esc(stop)+'</a></p>',
      text:parts.join("\n\n")+"\n\n"+stop+"\n"+un,
      headers:{"List-Unsubscribe":"<"+un+">","List-Unsubscribe-Post":"List-Unsubscribe=One-Click"}}).catch(()=>({ok:false}));
    await env.DB.prepare("UPDATE org_provider_invitation SET status=? WHERE recipient_key=?")
      .bind(sent.ok?"sent":"unconfirmed",g.key).run();
    if (sent.ok) { result.sent++; result.companies+=g.companies.length; } else result.unconfirmed++;
  }
  return reply(result);
}
