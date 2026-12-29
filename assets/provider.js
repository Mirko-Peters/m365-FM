/* M365.FM company self-service. Never write form values to local storage or a URL. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const root = $("provider-portal");
  if (!root) return;
  const cfg = JSON.parse($("pv-config").textContent), de = cfg.lang === "de";
  const t = (a,b) => de ? a : b;
  const path = "/api/org/provider/", query = new URLSearchParams(location.search);
  const requested = /^[a-z0-9][a-z0-9-]{2,29}$/.test(query.get("company") || "") ? query.get("company") : "";
  const entity = /^[a-z0-9][a-z0-9-]{1,47}$/.test(query.get("entity") || "") ? query.get("entity") : "";
  const managers = ["admin","owner"], roles = {
    owner:t("Inhaber","Owner"), admin:t("Administrator","Administrator"), editor:t("Redaktion","Editor"),
    member:t("Mitglied","Member"), events:t("Events","Events")
  };
  const labels = {
    name:t("Firmenname","Company name"), tagline:t("Kurzbeschreibung","Short description"),
    website:t("Website","Website"), country:t("Land","Country"), about:t("Über die Firma","About the company"),
    size:t("Teamgröße","Team size"), regions:t("Regionen","Regions"), contact:t("Kontaktseite","Contact page"), ...cfg.labels
  };
  const sections = [
    ["name","website","tagline","country","size","about"],
    ["services","products","clients"],
    ["delivery","languages","regions","contact"]
  ];
  const required = ["name","website","tagline",...Object.keys(cfg.fields)];
  const steps = [t("Firma","Company"),t("Angebot","Services"),t("Zusammenarbeit","Delivery"),t("Vorschau","Preview")];
  const titles = [t("Wie stellt sich deine Firma vor?","Introduce your company"),
    t("Was bietet ihr an?","What do you offer?"),t("Wie erreicht man euch?","How can clients reach you?"),
    t("Profil vor der Freigabe prüfen","Review your profile")];
  const route = (name,value) => location.origin + location.pathname + (value ? "?" + new URLSearchParams({[name]:value}) : "");
  const contact = () => link(t("Redaktion kontaktieren","Contact the editors"),"mailto:"+cfg.support);
  const advanced = () => link(t("Logo, Standorte und Team verwalten","Manage logo, locations and team"),
    cfg.community+"#c-orgs"+(state?.handle?"/"+encodeURIComponent(state.handle):""));
  let firms=[], state, data, step=0, dirty=false, busy=false;
  const el = (tag,attrs,...items) => {
    const node=document.createElement(tag);
    for (const [k,v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) node.addEventListener(k.slice(2),v);
      else if (k === "value") node.value=v;
      else node.setAttribute(k,v===true && !k.startsWith("aria-")?"":String(v));
    }
    for (const x of items.flat(Infinity)) if (x != null && x!==false) node.append(x);
    return node;
  };
  const block=(cls,...kids)=>el("div",{class:cls},...kids);
  const text=(...kids)=>el("p",{},...kids);
  const hint=(...kids)=>el("p",{class:"pv-muted"},...kids);
  const heading=(level,title)=>el("h"+level,{tabindex:"-1"},title);
  const link=(title,href,cls)=>el("a",{href,class:cls},title);
  const btn=(title,action,cls="")=>el("button",{type:"button",class:"pv-btn "+cls,onclick:e=>run(action,e.currentTarget)},title);
  const submit=title=>el("button",{type:"submit",class:"pv-btn pv-primary"},title);
  const ask=(onSubmit,...kids)=>el("form",{onsubmit:e=>{e.preventDefault();run(()=>onSubmit(e.target),e.submitter);}},...kids);
  const field=(title,input,help)=>el("label",{class:"pv-field"},el("span",{},title),input,help && el("small",{},help));
  const input=(name,attrs={})=>el("input",{name,...attrs});
  const details=(title,...kids)=>el("details",{},el("summary",{},title),...kids);
  const badge=(title,ok)=>el("span",{class:"pv-tag"+(ok?" pv-ok":"")},title);
  const messages = {
    forbidden:t("Dein Konto darf dieses Profil nicht bearbeiten. Bitte frage beim Inhaber nach.","Ask the company owner for editing access."),
    login:t("Deine Sitzung ist abgelaufen. Melde dich erneut an.","Your session has expired. Sign in again."),
    conflict:t("Jemand hat das Profil inzwischen geändert. Deine Eingaben stehen noch im Formular. Sichere sie, bevor du neu lädst.","The profile changed elsewhere. Copy your edits before reloading."),
    stale_draft:t("Die Firmendaten wurden nach dem Entwurf geändert. Prüfe die Unterschiede vor dem Fortfahren.","Company details changed after this draft. Review both versions before continuing."),
    confirm_required:t("Bitte bestätige die Änderung der Sichtbarkeit.","Please confirm the change in visibility."),
    not_linked:t("Die Zuordnung zur Firma ist noch offen. Bitte bestätige sie zuerst.","Confirm your company link first."),
    review:t("Für diese Domain ist eine Prüfung durch die Redaktion nötig.","This domain requires editorial review."),
    rate_limit:t("Zu viele Anfragen. Bitte versuche es später erneut.","Too many requests. Please try again later."),
    unavailable:t("Der Dienst ist gerade nicht erreichbar. Bitte versuche es erneut.","Service unavailable. Please try again."),
    required:t("Diese Angabe fehlt oder ist zu kurz.","This field is missing or too short."),
    bad_url:t("Bitte gib eine vollständige HTTPS-Adresse ohne Zugangsdaten ein.","Use a complete HTTPS address without credentials."),
    bad_contact:t("Die Kontaktseite muss zur Firmenwebsite gehören. Entferne alle URL-Parameter.","Use a contact page on your company site with no query parameters."),
    bad_text:t("Bitte prüfe Text und Länge.","Check the text and its length."),
    bad_choice:t("Bitte wähle eine der angegebenen Optionen.","Choose one of the listed options."),
    domain_mismatch:t("Nutze eine E-Mail-Adresse der angezeigten Firmendomain.","Use an email address on the company domain shown."),
    bad_email:t("Bitte prüfe die E-Mail-Adresse.","Check the email address."),
    free_mail:t("Nutze bitte dein Firmenpostfach.","Please use your business email."),
    mail_off:t("Der E-Mail-Versand ist derzeit deaktiviert.","Email is currently unavailable."),
    mail_failed:t("Der Link konnte nicht versendet werden. Bitte versuche es später erneut.","We could not send the link. Try again later."),
    portal_offline:t("Der Anbieterbereich ist noch nicht öffentlich erreichbar. Keine Einladung wurde verschickt.","The public provider portal is not available yet. No invitations were sent."),
    invalid_token:t("Dieser Link ist abgelaufen, bereits verwendet oder gehört zu einem anderen Konto. Fordere bei Bedarf einen neuen Link an.","This link has expired, was already used or belongs to another account. Request another if needed."),
    already_verified:t("Die Domain wurde bereits bestätigt. Lade die Seite neu.","This domain is already verified. Reload the page."),
    claimed:t("Diese Firma hat bereits eine zuständige Person. Suche die Firma und frage den Teamzugang an.","This company already has an owner. Find it and request team access."),
    need_profile:t("Für die Übernahme brauchst du zuerst ein öffentliches Community-Profil.","Claiming a company requires a public community profile first."),
    handle_taken:t("Diese Profiladresse ist belegt. Suche nach der Firma oder wähle eine andere Adresse.","This profile address is taken. Look up the company or choose another address."),
    limit:t("Dein Konto hat die Höchstzahl an Firmen erreicht.","You reached the company limit for this account."),
    bad_handle:t("Die Profiladresse muss 3 bis 30 Kleinbuchstaben, Ziffern oder Bindestriche enthalten.","Use 3 to 30 lowercase letters, digits or hyphens."),
    bad_address:t("Bitte überprüfe die Geschäftsadresse.","Please check the business address."),
    bad_link:t("Bitte prüfe den HTTPS-Link zum Nachweis.","Check the HTTPS link to your evidence."),
    not_found:t("Für diese Adresse ist kein öffentliches Firmenprofil verfügbar.","No public profile is available for this address."),
  };
  function announce(message="",error=false,focus=false) {
    const node=$(error?"pv-alert":"pv-status");
    $(error?"pv-status":"pv-alert").replaceChildren();
    node.replaceChildren(...(Array.isArray(message)?message:message?[message]:[]));
    if (focus && message) node.focus();
  }
  function report(e) {
    if (e.field && state && !state.stale) {
      const n=sections.findIndex(list=>list.includes(e.field));
      if (n>=0) { step=n; editor(); }
    }
    const parts=[(e.field && labels[e.field]?labels[e.field]+" · ":"")+(messages[e.error] || messages.unavailable)];
    if (["conflict","stale_draft","already_verified","login","unavailable"].includes(e.error || "unavailable"))
      parts.push(" ",link(t("Neu laden","Reload"),location.href));
    if (e.error==="need_profile") parts.push(" ",link(t("Zum Community-Profil","Open community profile"),cfg.community+"#c-expert"));
    if (["review","not_linked","forbidden","claimed","limit","mail_off"].includes(e.error)) parts.push(" ",contact());
    announce(parts,true,true);
    const bad=$("pv-"+e.field);
    if (bad) {
      bad.setAttribute("aria-invalid","true");
      bad.setAttribute("aria-describedby","pv-alert");
      bad.focus();
    }
  }
  async function run(action,source) {
    if (busy) return;
    busy=true; announce();
    root.setAttribute("aria-busy","true");
    if (source) source.disabled=true;
    try { await action(); }
    catch (e) { report(e); }
    finally { if (source) source.disabled=false; root.removeAttribute("aria-busy"); busy=false; }
  }
  async function api(endpoint,body) {
    const opts={credentials:"include",cache:"no-store",referrerPolicy:"no-referrer"};
    if (body!==undefined) Object.assign(opts,{
      method:"POST", headers:{"content-type":"application/json","x-requested-with":"m365"},
      body:JSON.stringify(body)
    });
    if (window.AbortSignal && AbortSignal.timeout) opts.signal=AbortSignal.timeout(25000);
    const response=await fetch(cfg.api+endpoint,opts);
    const payload=await response.json();
    if (!response.ok) throw {...payload,error:payload.error || "unavailable"};
    return payload;
  }
  function proof(handle,remove=false) {
    const key="pv.proof."+handle;
    try {
      const item=JSON.parse(sessionStorage.getItem(key));
      if (remove || !item || Date.now()-item[1]>86400000) {sessionStorage.removeItem(key);return "";}
      return /^[\w-]{43}$/.test(item[0])?item[0]:"";
    } catch {return "";}
  }
  function login(providers) {
    const dest=route(requested?"company":"entity",requested||entity);
    const icons={microsoft:"",google:"G",linkedin:"in",github:"GH"};
    const names={microsoft:"Microsoft",google:"Google",linkedin:"LinkedIn",github:"GitHub"};
    const choices=Object.keys(names).filter(k=>providers.includes(k)).map(k=>{
      const c=link("",cfg.api+"/auth/login/"+k+"?return="+encodeURIComponent(dest),"pv-login-button");
      c.setAttribute("rel","nofollow");
      c.replaceChildren(el("span",{"aria-hidden":true,class:"pv-icon pv-"+k},icons[k]),t("Mit "+names[k]+" anmelden","Continue with "+names[k]));
      return c;
    });
    const main=block("pv-intro",el("span",{class:"pv-kicker"},t("Anbieterbereich","Provider portal")),
      el("h1",{},t("Firmenprofil ","Manage your "),el("span",{},t("kostenlos","free")),t(" pflegen"," company profile")),
      text(t("Zeige, welche Microsoft-Produkte ihr betreut, wen ihr unterstützt und wie man euch erreicht.",
        "Show which Microsoft products you work with, who you help and how to get in touch.")),
      $("pv-art").content.cloneNode(true));
    const box=el("section",{class:"pv-panel pv-login"},heading(2,t("Bei M365.FM anmelden","Sign in to M365.FM")),
      hint(proof(requested)?t("Verwende das Konto, mit dem du den Bestätigungslink angefordert hast.","Use the same account that requested the verification link."):
        t("Nutze das Konto, mit dem du deine Firma verwaltest.","Use the account you manage your company with.")),
      choices.length?block("pv-stack",choices):text(t("Derzeit ist keine Anmeldung verfügbar. ","Sign-in is currently unavailable. "),contact()),
      hint(t("Neu dabei? Beim ersten Anmelden entsteht dein kostenloses Konto. ","New here? Your first sign-in creates your free account. "),
        link(t("Datenschutz","Privacy"),cfg.privacy)));
    root.replaceChildren(block("pv-splash",main,box),block("pv-help",
      details(t("Noch kein Firmenprofil?","No company profile yet?"),text(t("Melde dich an und suche nach dem Firmennamen. Du kannst einen vorhandenen Eintrag übernehmen, den Teamzugang anfragen oder ein neues Profil anlegen.",
        "Sign in and search for your business. Claim an existing listing, request team access or create a new profile."))),
      details(t("Wie läuft die Prüfung ab?","How does verification work?"),text(t("Für eine bestätigte Firmendomain brauchst du Zugriff auf ein passendes Firmenpostfach. Die Redaktion kann die Zuständigkeit auch anhand einer Geschäftsadresse und eines Belegs prüfen.",
        "Use an email address on the company domain to verify it. Editors can also review a claim with a business address and evidence."))),
      details(t("Wer sieht meine Angaben?","Who can see my information?"),text(t("Den Entwurf sieht nur das berechtigte Team. Inhaber und Administratoren prüfen die Vorschau und entscheiden, was öffentlich wird.",
        "Only the editing team can read the draft. Owners and administrators review the preview and decide what to publish."))),
      text(t("Hilfe beim Zugang? ","Need help signing in? "),contact())));
  }

  function pending(firm) {
    return firm.status==="active" ? roles[firm.role] || roles.member : t("Anfrage offen","Access requested");
  }
  function mayEdit(firm) {
    return firm.status==="active" && [...managers,"editor"].includes(firm.role);
  }
  function owned(firm) {
    return block("pv-row",block("",el("strong",{},firm.name),hint(pending(firm))),
      mayEdit(firm)?btn(t("Profil bearbeiten","Edit profile"),()=>select(firm.handle),"pv-primary"):
        firm.status==="active"?hint(t("Bitte den Inhaber um Bearbeitungsrechte.","Ask the owner for editing access.")):null);
  }
  function access(company) {
    const mine=firms.find(f=>f.handle===company.handle);
    if (mine) return owned(mine);
    return block("pv-row",block("",el("strong",{},company.name),hint("@"+company.handle)),
      btn(t("Teamzugang anfragen","Request team access"),async()=>{
        await api("/api/org/"+encodeURIComponent(company.handle)+"/join",{});
        await dashboard();
        announce(t("Anfrage gesendet. Die Firma kann dir eine Rolle zuweisen.","Request sent. The company can assign you a role."),false,true);
      }));
  }
  function newCompany() {
    return details(t("Noch kein Eintrag? Firma anlegen","No listing yet? Create a company"),
      hint(t("Suche zuerst nach dem Firmennamen. Eine neue Firma startet als privates Profil.","Search by company name first. A new company starts with a private profile.")),
      ask(async f=>{
        const values=Object.fromEntries(new FormData(f));
        const r=await api("/api/org",{...values,handle:values.handle.toLowerCase(),create_only:true,public:false});
        if (r.claim_required && r.eid) return claim(r.eid,values.name);
        firms=(await api("/api/org/mine")).orgs;
        await select(r.handle || values.handle.toLowerCase());
      },field(labels.name,input("name",{required:true,minlength:2,maxlength:80,autocomplete:"organization"})),
      field(t("Profiladresse","Profile address"),input("handle",{required:true,minlength:3,maxlength:30,pattern:"[a-z0-9][a-z0-9\\-]{2,29}",placeholder:"musterfirma"}),
        t("3 bis 30 Kleinbuchstaben, Ziffern oder Bindestriche. Die Adresse bleibt dauerhaft.","3 to 30 lowercase letters, digits or hyphens. This address is permanent.")),
      field(labels.website,input("website",{required:true,type:"url",pattern:"https://.+",placeholder:"https://",maxlength:300})),
      submit(t("Privates Profil anlegen","Create private profile"))));
  }
  function directory() {
    const results=block("pv-results");
    const find=ask(async f=>{
      const q=f.elements.q.value.trim();
      if (q.length<2) return;
      const r=await api("/api/orgs/search?provider=1&q="+encodeURIComponent(q));
      const rows=searchResults(r);
      results.replaceChildren(...(rows.length?rows:[hint(t("Keine passende Firma gefunden. Du kannst einen neuen Eintrag anlegen.",
        "No matches found. You can create a new listing."))]));
      results.setAttribute("tabindex","-1");results.focus();
    },field(t("Firmenname oder Domain","Company name or domain"),input("q",{required:true,minlength:2,maxlength:80,type:"search",placeholder:t("z. B. musterfirma.de","e.g. example.com")})),
      submit(t("Suchen","Search")));
    find.className="pv-search";
    return block("pv-panel",heading(2,t("Firma finden","Find a company")),find,results,newCompany());
  }
  // A freshly adopted listing is private. The public search knows only its
  // entity, while the signed-in member's company list has the confirmed pair.
  function editablePairs(eid) {
    return firms.filter(f=>mayEdit(f) && f.org?.eid_ok && f.org.eid===eid);
  }
  function searchResults(r) {
    return [...r.items.map(access), ...r.entities.flatMap(f=>{
      const mine=editablePairs(f.eid);
      if (mine.length) return mine.map(owned);
      return [block("pv-row",el("strong",{},f.name),
        btn(t("Zuständigkeit nachweisen","Verify authority"),()=>claim(f.eid,f.name)))];
    })];
  }
  async function dashboard(special=false) {
    state=null; data=null; dirty=false;
    firms=(await api("/api/org/mine")).orgs;
    const known=firms.find(f=>f.handle===requested);
    if (special && requested && known && mayEdit(known)) return select(known.handle);
    const top=[];
    if (special && requested && !known) {
      if (proof(requested)) top.push(text(t("Melde dich mit dem Konto an, das die Prüfung angefordert hat.","Sign in with the account that requested verification.")));
      else {
        try {
          const r=await api("/api/org/"+encodeURIComponent(requested));
          top.push(access(r.org));
        } catch { top.push(hint(messages.not_found)); }
      }
    } else if (special && entity) {
      const mine=editablePairs(entity);
      if (mine.length===1) return select(mine[0].handle);
      const match=await api("/api/orgs/search?provider=1&eid="+encodeURIComponent(entity));
      const connected=match.items.find(i=>firms.some(f=>f.handle===i.handle && mayEdit(f)));
      if (connected) return select(connected.handle);
      top.push(...searchResults(match));
    }
    if (!special) history.replaceState(null,"",location.pathname);
    if (special && !requested && !entity && firms.length===1 && mayEdit(firms[0])) return select(firms[0].handle);
    root.replaceChildren(block("pv-heading",el("span",{class:"pv-kicker"},t("Anbieterbereich","Provider portal")),
      heading(1,t("Firmenprofile verwalten","Manage company profiles")),
      hint(t("Wähle deine Firma aus oder suche einen bestehenden Eintrag.","Select your company or find an existing listing."))),
      block("pv-narrow",top.length?block("pv-panel",top):null,
        firms.length?block("pv-panel",heading(2,t("Meine Firmen","My companies")),firms.map(owned)):null,
        directory(),text(advanced()," · ",contact())));
  }
  function mailForm(domains,send) {
    const result=el("p",{role:"status",class:"pv-muted"});
    const address=input("email",{type:"email",required:true,maxlength:254,autocomplete:"email",placeholder:"name@"+domains[0]});
    const form=ask(async()=>{
      const sent=await send(address.value.trim());
      address.value="";
      result.textContent=t("Link gesendet an ","Link sent to ")+sent.mask+t(". Er gilt 24 Stunden. Prüfe auch den Spamordner.",". It expires in 24 hours. Check your spam folder too.");
      result.focus();
    },field(t("Firmen-E-Mail","Work email"),address,domains.map(d=>"@"+d).join(" · ")),
      submit(t("Bestätigungslink senden","Send verification link")),result);
    result.tabIndex=-1;
    return form;
  }
  async function claim(eid,name) {
    const r=await api("/api/entity/claim/domains?eid="+encodeURIComponent(eid));
    const started=["pending","email_sent","forwarded"].includes(r.status);
    const account=link(t("Community-Profil öffnen","Open community profile"),cfg.community+"#c-expert");
    let inner;
    if (r.status==="verified") inner=block("",text(t("Deine Zuständigkeit ist bestätigt. Öffne deine Firmen, um das Profil zu bearbeiten.",
      "Your authority is confirmed. Open your companies to edit the profile.")),advanced());
    else if (!r.company) inner=block("",text(messages.review),contact());
    else if (!started) inner=block("",hint(t("Bestätige, dass du diese Firma vertreten darfst. Für den Antrag brauchst du ein öffentliches Community-Profil.",
      "Confirm that you can represent this company. A public community profile is required for a claim.")),
      btn(t("Übernahme beantragen","Request ownership"),async()=>{
        await api("/api/entity/claim",{eid});await claim(eid,name);
      },"pv-primary"),text(account));
    else if (r.review || r.evidence) inner=text(t("Dein Nachweis liegt der Redaktion vor. Du kannst den Stand unter „Firmen“ prüfen.",
      "The editors have your evidence. View the status under Companies.")," ",advanced());
    else {
      const canSend=r.mail && r.domains.length;
      const evidence=ask(async f=>{
        await api("/api/entity/claim/evidence",{eid,...Object.fromEntries(new FormData(f))});
        await claim(eid,name);
      },hint(t("Nur die Redaktion erhält diesen Nachweis zur Prüfung. Nenne die Geschäftsadresse und sende keine persönlichen Dokumente.",
        "Only editors receive this evidence for review. Use the business address and do not send personal documents.")),
      ...[["street",t("Straße und Hausnummer","Street and number"),120],["zip",t("Postleitzahl","Postal code"),12],
        ["city",t("Ort","City"),80],["country",labels.country,60]].map(([k,title,len])=>field(title,input(k,{required:true,maxlength:len,value:r.biz?.[k]||""}))),
      field(t("Link zum Impressum (optional)","Link to legal notice (optional)"),input("link",{type:"url",pattern:"https://.+",maxlength:300})),
      field(t("Nachricht an die Redaktion (optional)","Note to editors (optional)"),el("textarea",{name:"note",rows:3,maxlength:500})),
      submit(t("Zur Prüfung senden","Submit for review")));
      inner=block("",canSend?mailForm(r.domains,email=>api("/api/entity/claim/domain",{email,eid,lang:cfg.lang})):null,
        canSend?details(t("Alternativ die Geschäftsadresse nachweisen","Verify your business address instead"),evidence):evidence);
    }
    root.replaceChildren(block("pv-narrow",btn(t("← Meine Firmen","← My companies"),()=>dashboard(),"pv-plain"),
      block("pv-panel",el("span",{class:"pv-kicker"},t("Zuständigkeit nachweisen","Verify authority")),heading(1,name),inner)));
    root.querySelector("h1").focus();
  }
  function verifyCard() {
    const manager=managers.includes(state.role);
    const token=proof(state.handle);
    let form;
    if (!state.linked) form=block("",hint(messages.not_linked),
      state.eid && manager?btn(t("Zuständigkeit prüfen","Check authority"),()=>dirtyCheck() && claim(state.eid,state.profile.name)):advanced());
    else if (state.domain_verified) {
      proof(state.handle,true);
      form=hint(t("Die Firmenadresse ist bestätigt. Die Angaben zum Angebot stammen von deiner Firma.",
        "Your domain is verified. Service details are supplied by your company."));
    } else if (!manager) form=hint(t("Nur Inhaber und Administratoren können die Domain bestätigen.","Only owners and administrators can verify the domain."));
    else if (token) form=block("",hint(t("Bestätige deine Firmenadresse für ","Confirm your work email for ")+state.profile.name+"."),
      btn(t("Adresse jetzt bestätigen","Confirm email now"),async()=>{
        try {
          await api(path+"confirm",{handle:state.handle,token});
          state.domain_verified=true;
          proof(state.handle,true);
          editor();
          announce(t("Firmendomain bestätigt.","Company domain verified."),false,true);
        } catch(e) {
          if (e.error==="invalid_token") {proof(state.handle,true);editor();}
          throw e;
        }
      },"pv-primary"));
    else if (state.verification_unavailable) form=hint(messages.unavailable);
    else if (!state.verify_domain) form=block("",hint(messages.review),contact());
    else if (!state.mail) form=hint(messages.mail_off);
    else form=details(t("Firmenadresse bestätigen","Verify company email"),
      hint(t("Der Link gilt für die gespeicherte Website. Die Adresse bleibt privat.",
        "We use the saved company website. Your address stays private.")),
      mailForm([state.verify_domain],email=>api(path+"verify",{handle:state.handle,email,lang:cfg.lang})));
    return block("pv-proof",badge(state.domain_verified?t("✓ Domain bestätigt","✓ Verified domain"):t("Domain offen","Unverified domain"),state.domain_verified), form);
  }
  function dirtyCheck() {
    return !dirty || window.confirm(t("Ungespeicherte Eingaben verwerfen?","Discard unsaved changes?"));
  }
  function values(row) {
    return {...row.profile,...row.published,...row.draft};
  }
  async function select(handle) {
    const result=await api(path+"profile?handle="+encodeURIComponent(handle));
    state=result; step=0; dirty=false; data=values(state);
    history.replaceState(null,"",route("company",state.handle));
    editor();
  }


  function edit(key,value) {
    data[key]=value;
    dirty=true;
    const target=$("pv-"+key);
    target?.removeAttribute("aria-invalid");target?.removeAttribute("aria-describedby");
    const save=$("pv-saved");
    if (save) save.textContent=t("Ungespeicherte Eingaben","Unsaved changes");
  }
  function entry(key) {
    const id="pv-"+key, title=labels[key]+(required.includes(key)?" *":"");
    if (cfg.fields[key]) {
      const field=cfg.fields[key], chosen=data[key] || [];
      return el("fieldset",{id,tabindex:"-1"},
        el("legend",{},field[cfg.lang]+" *"),
        block("pv-options", Object.entries(field.options).map(([v,captions])=>{
          const box=input(key,{type:"checkbox",value:v,checked:chosen.includes(v),
            onchange:()=>edit(key,[...$(id).querySelectorAll(":checked")].map(c=>c.value))});
          return el("label",{},box,el("span",{},captions[de?0:1]));
        })));
    }
    const value=data[key] || "";
    const attrs={id,name:key,value,maxlength:({name:80,website:300,country:60,tagline:120,about:1500,regions:180,contact:300})[key],
      "aria-required":required.includes(key)?"true":null,oninput:e=>edit(key,e.target.value)};
    if (key==="size") {
      const list=el("select",{id,name:key,onchange:attrs.oninput},el("option",{value:""},t("Keine Angabe","Prefer not to say")),
        ["1","2-10","11-50","51-200","201-1000","1000+"].map(v=>el("option",{value:v},v.replace("-","–"))));
      list.value=value;
      return field(title,list);
    }
    if (key==="about") return field(title,el("textarea",{...attrs,rows:4}),t("Beschreibe typische Projekte. Lass private Kontaktdaten weg.","Describe typical projects. Leave out personal contact details."));
    if (key==="website" || key==="contact") return field(title,input(key,{...attrs,type:"url",placeholder:key==="website"?"https://…":t("https://…/kontakt","https://…/contact")}),
      key==="contact"?t("Nutze eine HTTPS-Seite deiner Firma ohne URL-Parameter.","Use an HTTPS page on your company site with no query parameters."):null);
    if (key==="tagline") return field(title,input(key,{...attrs,placeholder:t("Wir unterstützen … bei …","We help … with …")}),t("Ein Satz mit höchstens 120 Zeichen.","One sentence, up to 120 characters."));
    if (key==="regions") return field(title,input(key,{...attrs,placeholder:t("z. B. DACH, Benelux","e.g. Germany, Benelux")}));
    return field(title,input(key,attrs));
  }
  function preview(record) {
    const display=k=>cfg.fields[k]?(record[k]||[]).map(v=>cfg.fields[k].options[v]?.[de?0:1]).filter(Boolean).join(", "):record[k];
    const rows=["website","country","size",...Object.keys(cfg.fields),"regions","contact"].filter(k=>display(k));
    return block("pv-summary",heading(3,record.name || t("Deine Firma","Your company")),
      record.tagline && text(record.tagline),record.about && text(record.about),
      el("dl",{},rows.map(k=>[el("dt",{},labels[k]),el("dd",{},display(k))])));
  }
  function validate(keys) {
    for (const k of keys) {
      const v=Array.isArray(data[k])?data[k]:String(data[k] || "").trim();
      if (required.includes(k) && (!v.length || k==="name" && v.length<2)) throw {error:"required",field:k};
      if (v && ["website","contact"].includes(k)) {
        let u;
        try { u=new URL(v); } catch { throw {error:"bad_url",field:k}; }
        if (u.protocol!=="https:" || !u.hostname.includes(".") || u.username || u.password) throw {error:"bad_url",field:k};
        if (k==="contact") {
          const base=new URL(data.website).hostname.replace(/^www\./,"");
          if (u.search || (u.hostname!==base && !u.hostname.endsWith("."+base))) throw {error:"bad_contact",field:k};
        }
      }
    }
  }
  async function jump(index,check=false) {
    if (check && index>step) validate(sections.slice(0,index).flat());
    if (index===3 && index!==step) {
      const panel=$("pv-edit");
      panel.inert=true;
      try {
        const checked=await api(path+"profile",{action:"preview",handle:state.handle,
          revision:state.revision,etag:state.etag,values:data});
        data=checked.values;
      } finally {panel.inert=false;}
    }
    step=index;
    editor();
    $("pv-step").focus();
  }
  async function save(action) {
    const publish=action==="publish";
    if (publish) {
      validate(sections.flat());
      if (!$("pv-consent")?.checked) throw {error:"confirm_required"};
    }
    if (action==="discard" && !window.confirm(t("Den gemeinsamen Entwurf für das ganze Team löschen? Das öffentliche Profil bleibt erhalten.",
       "Delete the shared draft for the whole team? This leaves the public profile unchanged."))) return;
    if (action==="hide" && !window.confirm(t("Das gesamte Firmenprofil aus dem Verzeichnis entfernen? Die gespeicherten Angaben bleiben für das Team erhalten.",
       "Remove the entire company profile from the public directory? Your team keeps the saved data."))) return;
    const panel=$("pv-edit");
    if (panel) panel.inert=true;
    const edited=action==="draft" || publish;
    const before=data, retain=action==="hide" && dirty;
    try {
      state=await api(path+"profile",{action,handle:state.handle,revision:state.revision,etag:state.etag,
        values:edited?data:undefined,confirm_public:publish || action==="hide"});
    } finally { if (panel) panel.inert=false; }
    data=retain?before:values(state);dirty=retain;
    if (action==="discard" || publish) step=0;
    editor();
    const status={
      draft:t("Entwurf für dein Team gespeichert. Öffentlich hat sich nichts geändert.","Team draft saved. Public information is unchanged."),
      publish:t("Freigegeben. Die Verzeichnisse zeigen deine Änderungen nach der nächsten Aktualisierung.","Approved for publication. The directories will show changes at their next update."),
      hide:t("Profil auf privat gestellt. Bereits erzeugte Seiten verschwinden bei der nächsten Aktualisierung.","Profile set to private. Generated pages disappear at the next update."),
      discard:t("Der gemeinsame Entwurf wurde gelöscht.","Shared draft deleted.")
    };
    announce(status[action],false,true);
  }
  function editor() {
    const manager=managers.includes(state.role), last=step===3;
    const company=block("pv-heading",el("span",{class:"pv-kicker"},t("Anbieterbereich","Provider portal")),
      block("pv-title",heading(1,state.profile.name),badge(state.public?t("Öffentlich","Public"):t("Privat","Private"),state.public)),
      block("pv-row",hint(roles[state.role]," · @"+state.handle),
        btn(t("Firma wechseln oder hinzufügen","Switch or add company"),()=>dirtyCheck() && dashboard(),"pv-plain")));
    const nav=el("nav",{"aria-label":t("Fragebogen","Questionnaire"),class:"pv-steps"},
      steps.map((label,i)=>{
        const b=btn("",()=>jump(i,i===3),"pv-step");
        if (i===step) b.setAttribute("aria-current","step");
        b.replaceChildren(el("span",{"aria-hidden":"true"},String(i+1)),label);
        return b;
      }));
    const proofBox=verifyCard();
    const side=el("aside",{"aria-label":t("Firmenkonto","Company account")},
      nav,proofBox,block("pv-more",advanced(),link(t("Datenschutz","Privacy"),cfg.privacy),
        state.draft?btn(t("Entwurf verwerfen","Discard draft"),()=>save("discard"),"pv-plain"):null,
        state.public && manager?btn(t("Profil ausblenden","Hide profile"),()=>save("hide"),"pv-plain pv-danger"):null));
    const section=el("section",{class:"pv-panel pv-main",id:"pv-edit","aria-labelledby":"pv-step"});
    if (state.stale) {
      section.append(el("h2",{id:"pv-step",tabindex:"-1"},t("Entwurf prüfen","Review draft")),
        text(messages.stale_draft),heading(3,t("Aktuelle Angaben","Current details")),preview({...state.profile,...state.published}),
        heading(3,t("Bisheriger Entwurf","Earlier draft")),preview(state.draft),
        hint(t("Sichere die Angaben, die du behalten möchtest, bevor du den alten Entwurf verwirfst.",
          "Copy any changes you want to keep before discarding the old draft.")),
        btn(t("Alten Entwurf verwerfen","Discard old draft"),()=>save("discard")));
    } else {
      section.append(el("span",{class:"pv-kicker"},t("Schritt ","Step ")+(step+1)+t(" von 4"," of 4")),
        el("h2",{tabindex:"-1",id:"pv-step"},titles[step]));
      if (last) {
        section.append(preview(data));
        if (manager && state.linked) {
          section.append(el("label",{class:"pv-consent"},input("consent",{type:"checkbox",id:"pv-consent"}),
            t("Ich darf diese Firma vertreten und gebe das Firmenprofil mit den gezeigten Angaben öffentlich frei.",
              "I represent this company and approve publication of the profile with the information shown.")));
          section.append(hint(t("Die Verzeichnisse werden bei der nächsten Aktualisierung angepasst.","The directories will reflect changes at the next update.")));
        } else section.append(text(manager?messages.not_linked:t("Ein Inhaber oder Administrator muss den Entwurf freigeben.",
          "An owner or administrator must approve your draft.")));
      } else {
        section.append(hint(step===0?t("* Pflichtfelder zur Freigabe. Ein Entwurf darf unvollständig sein.","* Required to publish. Drafts can be incomplete."):
          t("* Wähle je Pflichtfrage mindestens eine Antwort. Mehrfachauswahl ist möglich.","* Choose one or more answers for each required question.")));
        for (const key of sections[step]) {
          if (key==="country") section.append(block("pv-pair",entry(key),entry("size")));
          else if (key!=="size") section.append(entry(key));
        }
      }
      const saved=hint(dirty?t("Ungespeicherte Eingaben","Unsaved changes"):state.draft?t("Entwurf gespeichert","Draft saved"):t("Entwürfe sind nur für dein Team sichtbar.","Drafts are visible to your team only."));
      saved.id="pv-saved"; saved.setAttribute("role","status");
      const actions=block("pv-actions",
        step?btn(t("Zurück","Back"),()=>jump(step-1),"pv-plain"):null,
        btn(t("Entwurf speichern","Save draft"),()=>save("draft")),
        last ? (manager && state.linked?btn(t("Profil veröffentlichen","Publish profile"),()=>save("publish"),"pv-primary"):null)
          :btn(step===2?t("Zur Vorschau","Preview"):t("Weiter","Next"),()=>jump(step+1,true),"pv-primary"));
      section.append(actions,saved);
    }
    root.replaceChildren(company,block("pv-grid",side,section));
  }
  // Only a human site administrator can fetch this one-off preview or send.
  // The client receives company names and opaque group IDs, never addresses.
  function invitations() {
    const host=block("pv-panel pv-invitations");
    const endpoint="/api/admin/provider-invitations";
    const note=hint(t("Eine Einladung je bestätigter Inhaberadresse. Abmeldungen und bisherige Versandversuche werden berücksichtigt. Bitte bereits separat kontaktierte Firmen abwählen.",
      "One invitation per verified owner address. Opt-outs and earlier attempts are excluded. Deselect companies you have already contacted separately."));
    const result=block("pv-results");
    const load=btn(t("Empfänger und Text prüfen","Check recipients and message"),async()=>{
      const {groups,total,eligible,configured}=await api(endpoint);
      const summary=text(t(eligible+" von "+total+" Firmen · "+groups.length+" Einzelmails",
        eligible+" of "+total+" companies · "+groups.length+" individual emails"));
      result.replaceChildren(summary);
      if (!configured) result.append(hint(messages.mail_off));
      if (!groups.length) return;
      const controls=groups.map(g=>input("selection",{type:"checkbox",value:g.id,checked:true}));
      const list=groups.map(({names,mail},i)=>block("pv-recipient",
        el("label",{class:"pv-consent"},controls[i],names.join(" · ")),
        details(t("Mailvorschau","Message preview")+" · "+mail.lang.toUpperCase(),
          el("strong",{},mail.subject),mail.paragraphs.slice(0,3).map(p=>text(p)),text(mail.url),
          mail.paragraphs.slice(3).map(p=>text(p)),hint(mail.stop))));
      const consent=input("confirm",{type:"checkbox",required:true});
      const form=ask(async()=>{
        const selection=controls.filter(c=>c.checked).map(c=>c.value);
        if (!selection.length || !consent.checked) return;
        if (!window.confirm(t(selection.length+" Einladungsmail(s) jetzt senden?","Send "+selection.length+" invitation email(s) now?"))) return;
        // Never reuse a preview after an interrupted or ambiguous request.
        result.replaceChildren();
        const r=await api(endpoint,{selection,confirm_send:true});
        announce(t(r.sent+" E-Mails für "+r.companies+" Firmen versendet. "+r.skipped+" übersprungen. "+r.unconfirmed+" ohne Versandbestätigung.",
          r.sent+" messages sent for "+r.companies+" companies. "+r.skipped+" skipped. "+r.unconfirmed+" unconfirmed."),false,true);
      },list,el("label",{class:"pv-consent"},consent,t("Ich habe Empfänger und Einladung geprüft.","I have reviewed the recipients and message.")),
        submit(t("Ausgewählte Einladungen senden","Send selected invitations")));
      if (!configured) form.querySelector('button[type="submit"]').disabled=true;
      result.append(form);
    });
    host.append(details(t("Administration · Firmen einmalig einladen","Administration · One-time company invitations"),note,load,result));
    root.after(host);
  }
  async function init() {
    const account=root.account;
    if (!account) throw {error:"unavailable"};
    const me=await account.me();
    if (!me) {
      let list=[];
      try {list=(await api("/api/providers")).providers;} catch {announce(messages.unavailable,true);}
      login(list || []);
    } else {
      $("pv-account").replaceChildren(el("span",{},me.name || ""),btn(t("Abmelden","Sign out"),async()=>{
        if (!dirtyCheck()) return;
        dirty=false;
        if (state) proof(state.handle,true);
        await account.signOut();
      },"pv-plain"));
      await dashboard(true);
      if (me.admin===true) invitations();
    }
    linkError();
  }
  function linkError() {
    if (window.pvLinkError==="storage") announce(t("Öffne den Link erneut in einem Browser, der Sitzungsspeicher erlaubt.",
      "Open the link again in a browser with session storage enabled."),true);
    if (window.pvLinkError==="invalid_token") announce(messages.invalid_token,true);
  }
  // Pasting a link into an already open company changes only the fragment.
  // Keep the form and unsaved edits intact. A separate click is still required.
  window.addEventListener("pv-proof-change",()=>{
    const old=root.querySelector(".pv-proof");
    if (state && old) {
      const card=verifyCard();
      old.replaceWith(card);
      if (!window.pvLinkError) {
        announce();
        card.querySelector("button.pv-primary:not(details *)")?.focus();
      }
    }
    linkError();
  });
  window.addEventListener("beforeunload",e=>{ if (dirty) { e.preventDefault(); e.returnValue=""; }});
  window.addEventListener("pageshow",e=>{ if (e.persisted) { dirty=false; location.reload(); } });
  run(async()=>{
    try { await init(); }
    catch (e) {
      root.replaceChildren(heading(1,t("Anbieterbereich","Provider portal")),text(advanced()," · ",contact()));
      throw e;
    }
  });
})();
