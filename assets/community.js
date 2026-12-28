/* M365.FM Community: Kommentare, Abos, Kurator, Profil. Nutzt window.M365C = {api, lang, vid} und die Texte aus assets/cm-<sprache>.js (window.M365CT). Texte nur per textContent. */
(function () {
  var C = window.M365C; if (!C || !C.api) return;
  var T = C.t || window.M365CT || {}, API = C.api, LANG = C.lang, ICON = { editor: "✏️", wiki_author: "📖", author: "✍️", podcaster: "🎙️", videomaker: "🎬", newcomer: "🌱", first_comment: "💬", commentator: "🗣️", voice: "📣", helpful: "🤝", early_bird: "🐦", polyglot: "🌍", streak: "🔥", curator: "🏆", notified: "🔔", guardian: "🛡️", li_follower: "🔗", founder: "🏢", team_member: "👥", organizer: "📅", speaker: "🎤", recommender: "💌", recommended: "⭐", endorsed: "✅", endorser: "👍", connector: "💬", profile_pro: "🪪", entity_owner: "🧬", sponsor_open: "💼" };
  var BADGES = ["editor", "wiki_author", "author", "podcaster", "videomaker", "newcomer", "first_comment", "commentator", "voice", "helpful", "early_bird", "polyglot", "streak", "curator", "notified", "guardian", "li_follower", "founder", "team_member", "organizer", "speaker", "recommender", "recommended", "endorsed", "endorser", "connector", "profile_pro", "entity_owner", "sponsor_open"];
  var tt = function (k) { return T[k] || k; };
  function h(tag, a, kids) {
    var e = document.createElement(tag);
    for (var k in (a || {})) { if (k === "class") e.className = a[k]; else if (k === "text") e.textContent = a[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), a[k]); else e.setAttribute(k, a[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  /* x-requested-with nur bei schreibenden Anfragen: der Worker prueft ihn nur dort (CSRF, worker/src/index.js); bei GET wuerde er einen
     CORS-Preflight (OPTIONS) vor jede Abfrage setzen, z. B. vor /api/me beim Laden der Community-Seite */
  function api(path, o) {
    o = o || {}; o.credentials = "include"; o.headers = Object.assign(/^(GET)?$/i.test(o.method || "") ? {} : { "x-requested-with": "m365" }, o.headers || {});
    if (o.body && typeof o.body !== "string") { o.body = JSON.stringify(o.body); o.headers["content-type"] = "application/json"; }
    return fetch(API + path, o).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); });
  }
  var mePromise = null;
  // Optional Firebase client: no import or SDK request while the build flag is off.
  var firebaseReady = C.firebase ? import(C.firebase.module).then(function (m) {
    return m.createFirebaseClient(C.firebase, {api: API, lang: LANG});
  }).catch(function () { try { sessionStorage.removeItem("m365.firebase.session.v1"); } catch (e) {} return null; }) : Promise.resolve(null);
  var firebaseRestore = firebaseReady.then(function (client) { if (client) return client.restore(); }).catch(function () {});
  function beforeAccountChange(action) { return firebaseReady.then(async function (client) {
    var epoch=client?await client.pause():null;
    try { var result=await action();if(client){if(result.s===200)await client.detach().catch(function(){});else await client.resume(epoch).catch(function(){});}return result; }
    catch(error){if(client)await client.resume(epoch).catch(function(){});throw error;}
  }); }
  function signOut() { return firebaseReady.then(function (client) { return client ? client.logout() : api("/api/logout", {method:"POST"}).then(function (r) { if(r.s!==200)throw new Error(); }); }).then(function () { authHint(false); location.reload(); }); }
  function firebaseMessage(error) {
    var de = LANG === "de", code = error && error.code;
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || code === "cancelled") return de ? "Anmeldung abgebrochen." : "Sign-in cancelled.";
    if (code === "auth/popup-blocked") return de ? "Bitte das Anmeldefenster erlauben und erneut versuchen." : "Please allow the sign-in popup and try again.";
    if (code === "auth/account-exists-with-different-credential") return de ? "Bitte mit einer bisherigen Anmeldung einloggen und den Anbieter im Konto verknüpfen." : "Sign in with an existing method, then link the provider in your account.";
    if (code === "auth/user-mismatch" || code === "account_changed") return de ? "Bitte dieselbe Anmeldung wie für dieses Konto verwenden." : "Please use the same sign-in as this account.";
    if (code === "registration_required") return de ? "Dieser Anbieter ist noch nicht mit deinem Konto verknüpft. Bitte eine bisherige Anmeldung verwenden." : "This provider is not linked to your account yet. Please use an existing sign-in.";
    return de ? "Anmeldung derzeit nicht möglich. Bitte erneut versuchen." : "Sign-in is currently unavailable. Please try again.";
  }
  function loginStatus(link, error) {
    var parent = link.closest(".clogin,.cids,.cprof") || link.parentElement;
    var message = parent.querySelector("[data-firebase-status]");
    if (!message) { message = h("p", {class:"cmsg", role:"status", "aria-live":"polite", "data-firebase-status":"1"}); parent.appendChild(message); }
    message.textContent = firebaseMessage(error);
  }
  // Plain login/re-auth links only. Certificate, linking and game handoffs keep their established server flows.
  document.addEventListener("click", function (event) {
    if (!C.firebase || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest && event.target.closest("a[href]"); if (!link || (link.target && link.target !== "_self")) return;
    var url = new URL(link.href, location.href), match = /^\/auth\/login\/(google|github|microsoft|linkedin)$/.exec(url.pathname);
    if (url.origin !== new URL(API).origin || !match) return;
    var name = match[1], ret = new URL(url.searchParams.get("return") || location.href, location.href);
    var useFirebase = C.firebase.providers[name] === true && Array.from(url.searchParams.keys()).every(function (key) { return key === "return"; }) && ret.origin === location.origin &&
      !ret.searchParams.has("app_sha256") && !ret.searchParams.has("web_sha256");
    event.preventDefault(); if (link.getAttribute("aria-busy") === "true") return; link.setAttribute("aria-busy", "true");
    firebaseReady.then(async function (client) {
      if (!client) { location.assign(url.href); return; }
      if (!useFirebase) { await client.detach(); location.assign(url.href); return; }
      if (link.hasAttribute("data-m365-reauth")) {
        if (!await client.reauthenticate(name)) { await client.detach(); location.assign(url.href); return; }
      } else await client.signIn(name);
      authHint(true); location.assign(ret.href);
    }).catch(function (error) { loginStatus(link, error); }).finally(function () { link.removeAttribute("aria-busy"); });
  });
  /* Einladungslink: ?ref=<handle> 30 Tage im Browser merken (nur localStorage dieser Website). Der Server bestaetigt den Klick sofort mit einem
     signierten Beleg (Kuerzel + Serverzeit); nach der Anmeldung loest ihn der Browser einmal ein, zugerechnet wird allein nach dem Beleg (inviter.js). */
  var SH = window.M365Share;
  try {
    if (SH) {
      var clean = SH.takeRef(location); if (clean) history.replaceState(null, "", clean);   // ohne ref in der Adresse: sie ist das Ruecksprungziel der Anmeldung
      var ref0 = SH.readRef();   // raeumt abgelaufene Eintraege auf, auch ohne Anmeldung
      if (ref0 && !ref0.token) api("/api/invite/click", { method: "POST", body: { ref: ref0.ref } }).then(function (x) { if (x.s !== 200) return; if (x.j.token) SH.setToken(ref0.ref, x.j.token); else SH.clearRef(); }).catch(function () {});   // leerer Beleg: schon angemeldet, nichts zuzurechnen
    }
  } catch (e) { /* ignore */ }
  function attributeRef(u) {
    var r = SH && u ? SH.readRef() : null; if (!r || !r.token) return;
    api("/api/invite/ref", { method: "POST", body: { token: r.token } }).then(function (x) { if (x.s === 200 || x.s === 400) SH.clearRef(); }).catch(function () {});   // 200 = entschieden oder beim Server vorgemerkt (Tagesgrenze: er holt es nach), 400 = Beleg ungueltig/abgelaufen; 429 (zu viele Versuche dieses Kontos): spaeter erneut
  }
  /* Hinweis fuer das erste Bild der Community-Seite (site_community_page.py, Skript im <head>): "1" = angemeldet, dann ist der statische
     Anmeldekasten von Anfang an ausgeblendet. Nur eine Merkhilfe, keine Anmeldung: entscheidend bleibt /api/me. */
  var AUTH_KEY = "m365_auth";
  function authHint(on) { try { if (on) localStorage.setItem(AUTH_KEY, "1"); else localStorage.removeItem(AUTH_KEY); } catch (e) { /* ignore */ } }
  function me(force) { if (!mePromise || force) mePromise = firebaseRestore.then(function () { return api("/api/me"); }).then(function (r) { var u = r.j.user || null; if (r.s === 200 || r.s === 401) authHint(!!u); attributeRef(u); return u; }); return mePromise; }
  // The provider page shares the existing account, including optional
  // client-side session restoration, sign-in interception and sign-out.
  var providerPortal = document.getElementById("provider-portal");
  if (providerPortal) providerPortal.account = { me: me, signOut: signOut };
  function hideAll(sel) { document.querySelectorAll(sel).forEach(function (e) { e.hidden = true; }); }
  function date(ts) { try { return new Date(ts * 1000).toLocaleDateString(LANG); } catch (e) { return ""; } }

  function SPN(d, n, e) { return (document.documentElement.lang || "en").slice(0, 2) === "de" ? "Speaker " + d + " (" + n + " bestätigte Sessions)" : "Speaker " + (e || d) + " (" + n + " confirmed sessions)"; }
  var PGI = { speaker_bronze: "🥉", speaker_silver: "🥈", speaker_gold: "🥇", speaker_platinum: "💎", mvp: "🏆", mct: "🎓", rd: "🧭", msa: "🌟", ms_employee: "🪟", partner: "🤝" }, PGN = { speaker_bronze: SPN("Bronze", "1+"), speaker_silver: SPN("Silber", "3+", "Silver"), speaker_gold: SPN("Gold", "7+"), speaker_platinum: SPN("Platin", "15+", "Platinum"), mvp: "Microsoft MVP", mct: "Microsoft Certified Trainer", rd: "Microsoft Regional Director", msa: "Microsoft Student Ambassador", ms_employee: "Microsoft", partner: "Microsoft Partner" };
  /* Rollen-Chip (Editor/Moderator) wie auf den statischen Seiten (site_roles.py): Tooltip und Link zur Erklaerung, Symbol als Inline-SVG per DOM */
  var ROLE_PATH = { editor: "M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z", moderator: "M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3zm-1 14-3.5-3.5 1.4-1.4L11 13.2l4.1-4.1 1.4 1.4L11 16z" };
  function roleChip(role, scope) {
    var R = C.roles; if (!R || !ROLE_PATH[role]) return null;
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), path = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", "12"); svg.setAttribute("height", "12"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    path.setAttribute("fill", "currentColor"); path.setAttribute("d", ROLE_PATH[role]); svg.appendChild(path);
    var a = h("a", { class: "rchip rchip-" + role, href: R.url + "#" + role, title: role === "editor" && scope && scope.length ? R.subject + " " + scope.join(", ") : R[role], "data-role": role });
    a.appendChild(svg); a.appendChild(h("span", { text: role === "editor" ? "Editor" : "Moderator" })); return a;
  }
  var INV = { 1: ["🥉", "Bronze", "Bronze"], 5: ["🥈", "Silber", "Silver"], 10: ["🥇", "Gold", "Gold"], 50: ["💎", "Platin", "Platinum"], 100: ["💠", "Diamant", "Diamond"], 1000: ["👑", "Legende", "Legend"] };
  function invBadge(b) { var n = +b.slice(8), d = INV[n], de = (document.documentElement.lang || "en").slice(0, 2) === "de"; return d ? { icon: d[0], title: (de ? "Einlader " + d[1] + " (" + n + " erfolgreiche Einladungen)" : "Inviter " + d[2] + " (" + n + " successful invitations)") } : null; }
  /* Freunde und Kollegen einladen: persoenlicher Link, Teilen-Links (reine Links, kein SDK) und Zaehler */
  function inviteCard() {
    var box = h("div", { class: "ccard cinvite" }), SHR = window.M365Share; if (!SHR) return box;
    box.appendChild(h("h2", { text: tt("inv_title") }));
    api("/api/invite/me").then(function (r) {
      if (r.s !== 200) return;
      var j = r.j; box.appendChild(h("p", { class: "cmut", text: j.count + " " + tt(j.count === 1 ? "inv_count_1" : "inv_count") }));
      if (!j.link) { box.appendChild(h("p", { class: "cmut", text: tt("inv_need_profile") })); return; }
      var inp = h("input", { type: "text", readonly: "readonly", value: j.link, "aria-label": tt("inv_title"), style: "width:100%" }), ok = h("span", { class: "cmut" });
      function copy() { var done = function () { ok.textContent = "✓ " + tt("inv_copied"); }; if (navigator.clipboard) navigator.clipboard.writeText(j.link).then(done, function () { inp.select(); document.execCommand("copy"); done(); }); else { inp.select(); document.execCommand("copy"); done(); } }
      var urls = SHR.shareUrls(j.link, LANG), names = { linkedin: "LinkedIn", facebook: "Facebook", x: "X", whatsapp: "WhatsApp", mail: "E-Mail" };
      var row = h("div", { class: "btns" }, [h("button", { type: "button", class: "btn main", text: tt("inv_copy"), onclick: copy })]);
      Object.keys(urls).forEach(function (k) { var a = h("a", { class: "btn", href: urls[k], target: k === "mail" ? "_self" : "_blank", rel: "noopener noreferrer", title: names[k], "aria-label": names[k] }); a.appendChild(SHR.icon(k)); row.appendChild(a); });
      if (navigator.share) row.appendChild(h("button", { type: "button", class: "btn", text: tt("inv_share"), onclick: function () { navigator.share({ title: SHR.texts(LANG).subject, text: SHR.texts(LANG).text, url: j.link }).catch(function () {}); } }));
      box.appendChild(inp); box.appendChild(row); box.appendChild(ok);
      if (j.preview === false) box.appendChild(h("p", { class: "cmut", text: tt("inv_private") }));   // Profil nicht oeffentlich: schlichter Link /community/?ref=<kuerzel>, keine Seite mit Name und Vorschau
      if (j.pending > 0) box.appendChild(h("p", { class: "cmut", text: tt("inv_pending").replace("{n}", j.pending) }));   // ueber der Tagesgrenze: der Server holt sie an den folgenden Tagen nach
      if (j.next) box.appendChild(h("p", { class: "cmut", text: tt("inv_next").replace("{n}", j.next - j.count) }));
    });
    return box;
  }
  function badgeEls(list, big) {
    return h("span", { class: "cbs" }, (list || []).map(function (b) { var iv = /^inviter_\d+$/.test(b) ? invBadge(b) : null; if (iv) return h("span", { class: "cb" + (big ? " big" : ""), title: iv.title, text: iv.icon }); return h("span", { class: "cb" + (big ? " big" : ""), title: /^prog_/.test(b) ? PGN[b.slice(5)] : tt("b_" + b) + " – " + tt("b_" + b + "_d"), text: PGI[b.slice(5)] && /^prog_/.test(b) ? PGI[b.slice(5)] : (ICON[b] || "★") }); }));
  }
  /* keep: statischer Kasten der Community-Seite - Knoepfe nicht entfernen (der Kasten wuerde schrumpfen und alles darunter verschieben),
     sondern nur abschalten, damit sie nicht auf die Seite "Login not configured" (503) fuehren */
  function pruneLogin(box, keep){var P=window.__m365p=window.__m365p||fetch(API+"/api/providers").then(function(r){return r.json()}).catch(function(){return null});P.then(function(j){if(!j||!j.providers)return;var available=j.providers.slice();if(C.firebase)Object.keys(C.firebase.providers).forEach(function(p){if(C.firebase.providers[p]&&available.indexOf(p)<0)available.push(p)});[].slice.call(box.querySelectorAll("a[href*=\"/auth/login/\"]")).forEach(function(a){var m=/login\/(\w+)/.exec(a.href);if(m&&available.indexOf(m[1])<0){if(keep){a.removeAttribute("href");a.setAttribute("aria-disabled","true");}else a.remove()}});if(C.firebase)firebaseReady.then(function(client){return client&&client.prepare()}).catch(function(){})})}
  function loginRet() { return encodeURIComponent(location.href.split("#")[0]); }
  function loginBox() {
    var ret = loginRet();
    var lb = h("div", { class: "clogin" }, [
      h("p", { text: tt("login_to_comment") }),
      h("div", { class: "btns" }, [
        h("a", { class: "btn main", href: API + "/auth/login/google?return=" + ret, rel: "nofollow", text: tt("signin_google") }),
        h("a", { class: "btn", href: API + "/auth/login/microsoft?return=" + ret, rel: "nofollow", text: tt("signin_ms") }),
        h("a", { class: "btn", href: API + "/auth/login/linkedin?return=" + ret, rel: "nofollow", text: tt("signin_li") }),
        h("a", { class: "btn", href: API + "/auth/login/github?return=" + ret, rel: "nofollow", text: tt("signin_gh") })]),
      h("small", {}, [tt("signin_note") + " ", h("a", { href: C.privacy, text: tt("privacy") })])]);
    pruneLogin(lb); return lb;
  }


  /* ---------- Team (nur Admin): Editoren ernennen ---------- */
  function teamPanel() {
    var res = h("ul", { class: "cteam-list" }), q = h("input", { type: "text", placeholder: "Name", "aria-label": "Name", maxlength: 40 });
    function load() {
      api("/api/admin/users?q=" + encodeURIComponent(q.value)).then(function (r) {
        res.textContent = "";
        (r.j.users || []).forEach(function (x) {
          var ed = x.role === "editor";
          res.appendChild(h("li", {}, [h("span", { text: "#" + x.id + " " + x.name + (ed ? " ✏️" : "") + " " }),
            h("button", { type: "button", class: "btn", text: ed ? "Editor entfernen / Remove editor" : "Zum Editor machen / Make editor", onclick: function () { api("/api/admin/role/" + x.id, { method: "POST", body: { role: ed ? "user" : "editor" } }).then(load); } })]));
        });
      });
    }
    q.addEventListener("input", function () { clearTimeout(q._t); q._t = setTimeout(load, 300); });
    load();
    var seedMsg = h("span", { class: "cmut" }), seedBtn = h("button", { type: "button", class: "btn", text: "M365Con 2027 als Event anlegen", onclick: function () { api("/api/events/seed-m365con", { method: "POST", body: {} }).then(function (r) { seedMsg.textContent = r.s === 200 ? (r.j.existed ? " bereits vorhanden" : " angelegt (nicht öffentlich) – Daten im Bereich Events pflegen") : " Fehler"; }); } });
    var cq = h("div"), cqh = h("h3", { text: "Zertifikat-Nachweise prüfen / Verify certificates" });
    api("/api/admin/cert-queue").then(function (r) {
      var items = (r.j && r.j.items) || []; if (r.s !== 200 || !items.length) { cqh.hidden = true; return; }
      items.forEach(function (it) {
        var row = h("p", {}, [h("b", { text: (it.name || it.handle || "?") + " · " + it.e.toUpperCase() + (it.year ? " (" + it.year + ")" : "") + " " })]);
        if (it.url) { var a = h("a", { href: it.url, target: "_blank", rel: "noopener nofollow", text: "Nachweis ↗ " }); row.appendChild(a); }
        function dec(v) { return function () { api("/api/admin/verify", { method: "POST", body: { owner: "u:" + it.handle, kind: "cert", key: it.e, value: v } }).then(function (x) { if (x.s === 200) row.remove(); }); }; }
        if (it.handle) { row.appendChild(h("button", { type: "button", class: "btn main", text: "Bestätigen", onclick: dec(true) })); row.appendChild(h("button", { type: "button", class: "btn", text: "Ablehnen", onclick: function () { row.remove(); } })); }
        cq.appendChild(row);
      });
    });
    return h("section", { class: "ccard" }, [h("h2", { text: "Team" }), h("p", {}, [seedBtn, seedMsg]), cqh, cq, h("p", { class: "cmut", text: "Editoren veröffentlichen Wiki-Beiträge direkt und prüfen fremde Beiträge. / Editors publish wiki notes directly and review others." }), h("label", {}, [q]), res]);
  }

  /* ---------- Kommentare ---------- */
  function mountComments(root) {
    var list = h("div", { class: "clist" }), form = h("div", { class: "cform" });
    root.appendChild(h("h2", { text: tt("comments") })); root.appendChild(list); root.appendChild(form);
    var user = null, replyTo = null;
    function load() {
      return api("/api/comments?vid=" + encodeURIComponent(C.vid) + "&lang=" + LANG).then(function (r) {
        if (r.s !== 200) throw 0;
        list.textContent = "";
        var cs = r.j.comments, top = cs.filter(function (c) { return !c.parent; });
        if (!top.length) list.appendChild(h("p", { class: "cmut", text: tt("no_comments") }));
        top.forEach(function (c) { list.appendChild(item(c, false)); cs.filter(function (x) { return x.parent === c.id; }).forEach(function (x) { list.appendChild(item(x, true)); }); });
      });
    }
    function item(c, isReply) {
      var u = h("a", { href: C.communityUrl + "?u=" + c.user.id, text: c.user.name, class: "cuser" });
      var act = h("div", { class: "cact" });
      if (!c.hidden) {
        if (user && !c.mine) act.appendChild(h("button", { type: "button", class: "cbtn" + (c.liked ? " on" : ""), text: "👍 " + tt("like") + (c.likes ? " (" + c.likes + ")" : ""), onclick: function () { act1("/api/comments/" + c.id + "/like"); } }));
        else if (c.likes) act.appendChild(h("span", { class: "cmut", text: "👍 " + c.likes }));
        if (user && !isReply) act.appendChild(h("button", { type: "button", class: "cbtn", text: tt("reply"), onclick: function () { replyTo = c.id; box.focus(); box.placeholder = "↪ " + c.user.name; } }));
        if (user && !c.mine) act.appendChild(h("button", { type: "button", class: "cbtn", text: tt("report"), onclick: function () { act1("/api/comments/" + c.id + "/report", tt("reported")); } }));
        if (c.canDelete) act.appendChild(h("button", { type: "button", class: "cbtn", text: tt("delete"), onclick: function () { api("/api/comments/" + c.id, { method: "DELETE" }).then(load); } }));
      }
      return h("article", { class: "citem" + (isReply ? " reply" : "") }, [
        h("header", {}, [u, roleChip(c.user.role, c.user.scope), badgeEls(c.user.badges), h("time", { class: "cmut", text: date(c.created) })]),
        h("p", { class: "cbody", text: c.hidden ? "—" : c.body }), act]);
    }
    function act1(p, msg) { api(p, { method: "POST" }).then(function (r) { if (msg) note(msg); load(); }); }
    var box = h("textarea", { rows: 4, maxlength: 1500, placeholder: tt("comment_ph"), "aria-label": tt("comment_ph") }), msg = h("p", { class: "cmsg", role: "status" });
    function note(t) { msg.textContent = t; }
    var btn = h("button", { type: "button", class: "btn main", text: tt("post"), onclick: function () {
      btn.disabled = true;
      api("/api/comments", { method: "POST", body: { vid: C.vid, lang: LANG, body: box.value, parent: replyTo } }).then(function (r) {
        btn.disabled = false;
        if (r.s === 200) { box.value = ""; replyTo = null; box.placeholder = tt("comment_ph"); note(""); (r.j.earned || []).forEach(function (b) { note((ICON[b] || "★") + " " + tt("b_" + b) + "!"); }); load(); }
        else note(r.s === 429 ? tt("rate_limit") : r.j.error === "bad_request" ? tt("too_short") : tt("error"));
      }).catch(function () { btn.disabled = false; note(tt("error")); });
    } });
    me().then(function (u) { user = u; form.appendChild(u ? h("div", {}, [box, h("div", { class: "btns" }, [btn]), msg]) : loginBox()); return load(); })
      .catch(function () { root.hidden = true; });
  }

  /* ---------- Abo (Push + E-Mail) ---------- */
  var pushOK = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  function b64(s) { s = (s + "====".slice(s.length % 4 || 4)).replace(/-/g, "+").replace(/_/g, "/"); var r = atob(s), o = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; }
  function mountSub(root) {
    var st = h("p", { class: "cmsg", role: "status" }), push = h("div", { class: "csub" }), mail = h("form", { class: "csub" });
    function setPush() {
      push.textContent = "";
      if (!pushOK) { push.appendChild(h("p", { class: "cmut", text: tt("push_unsupported") })); return Promise.resolve(); }
      return navigator.serviceWorker.getRegistration("/").then(function (reg) { return reg ? reg.pushManager.getSubscription() : null; }).then(function (sub) {
        if (!sub) {
          push.appendChild(h("button", { type: "button", class: "btn main", text: "🔔 " + tt("push_btn"), onclick: enable }));
          return;
        }
        return api("/api/push/status?endpoint=" + encodeURIComponent(sub.endpoint)).then(function (r) {
          var state = r.j || {};
          if (state.digest) {
          push.appendChild(h("span", { class: "cok", text: "✓ " + tt("push_on") + " " }));
          push.appendChild(h("button", { type: "button", class: "btn", text: tt("push_off"), onclick: function () {
            if (state.topics) api("/api/push/digest", { method: "POST", body: { endpoint: sub.endpoint, on: false } }).then(setPush);
            else sub.unsubscribe().then(function () { return api("/api/push/unsubscribe", { method: "POST", body: { endpoint: sub.endpoint } }); }).then(setPush);
          } }));
          } else push.appendChild(h("button", { type: "button", class: "btn main", text: "🔔 " + tt("push_btn"), onclick: function () {
            var j = sub.toJSON();
            api("/api/push/subscribe", { method: "POST", body: { endpoint: j.endpoint, keys: j.keys, lang: LANG, digest: 1 } }).then(setPush);
          } }));
        });
      });
    }
    function enable() {
      if (Notification.permission === "denied") { st.textContent = tt("push_denied"); return; }
      Notification.requestPermission().then(function (p) {
        if (p !== "granted") { st.textContent = tt("push_denied"); return; }
        return navigator.serviceWorker.register("/sw.js").then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
          return api("/api/push/key").then(function (k) { return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k.j.key) }); });
        }).then(function (sub) { var j = sub.toJSON(); return api("/api/push/subscribe", { method: "POST", body: { endpoint: j.endpoint, keys: j.keys, lang: LANG } }); }).then(setPush);
      }).catch(function () { st.textContent = tt("error"); });
    }
    var em = h("input", { type: "email", required: "required", placeholder: tt("email_ph"), "aria-label": tt("email_ph"), autocomplete: "email" });
    mail.appendChild(em); mail.appendChild(h("button", { type: "submit", class: "btn", text: "✉ " + tt("email_btn") }));
    mail.addEventListener("submit", function (e) { e.preventDefault(); api("/api/email/subscribe", { method: "POST", body: { email: em.value, lang: LANG } }).then(function (r) { st.textContent = r.s === 200 ? tt("email_sent") : r.s === 429 ? tt("rate_limit") : tt("error"); if (r.s === 200) em.value = ""; }); });
    root.appendChild(h("h2", { text: tt("sub_title") })); root.appendChild(h("p", { class: "cmut", text: tt("sub_text") }));
    root.appendChild(push); root.appendChild(mail); root.appendChild(st); var ready = setPush();
    api("/api/push/key").catch(function () { root.hidden = true; });
    return ready;   // erster Stand der Push-Zeile steht (mountPage haengt den Kasten erst dann ein)
  }

  /* ---------- Kurator / Bestenliste ---------- */
  function memberRow(u, i) {
    return h("li", {}, [h("span", { class: "cr", text: String(i + 1) }), h("a", { href: C.communityUrl + "?u=" + u.id, text: u.name }), roleChip(u.role, u.scope), badgeEls(u.badges), h("span", { class: "cmut", text: u.points + " " + tt("points") })]);
  }
  function mountCurator(root, full) {
    // The monthly curator table covers the 14 dubbed languages. Returning
    // from an English ownership email must not request an unsupported board.
    if (LANG === "en") { root.hidden = true; return Promise.resolve(); }
    return api("/api/curator?lang=" + LANG).then(function (r) {
      if (r.s !== 200) throw 0;
      root.appendChild(h("h2", { text: "🏆 " + tt(full ? "leaderboard" : "curator_title") }));
      var j = r.j;
      if (j.last) root.appendChild(h("p", { class: "ccur" }, ["🏆 " + j.last.month + ": ", h("a", { href: C.communityUrl + "?u=" + j.last.id, text: j.last.name }), " – " + j.last.points + " " + tt("points")]));
      if (!j.top.length) root.appendChild(h("p", { class: "cmut", text: tt("curator_none") }));
      else root.appendChild(h("ol", { class: "clb" }, j.top.map(memberRow)));
      if (!full) root.appendChild(h("p", {}, [h("a", { href: C.communityUrl, text: tt("community") + " →" })]));
    }).catch(function () { root.hidden = true; });
  }

  /* ---------- Community-Seite: Konto, Profil, Abzeichen ---------- */
  var LI_URL = "https://www.linkedin.com/school/m365-show";
  function liCard(u, onDone, always) {
    var seen = false; try { seen = localStorage.getItem("m365li") === "1"; } catch (e) {}
    var has = u.badges.indexOf("li_follower") > -1;
    if (has || (!always && seen)) return null;
    var box = h("div", { class: "clogin" }), msg = h("span", { class: "cok" });
    box.appendChild(h("b", { text: tt("li_title") })); box.appendChild(h("p", { class: "cmut", text: tt("li_text") }));
    box.appendChild(h("div", { class: "btns" }, [
      h("a", { class: "btn main", href: LI_URL, target: "_blank", rel: "noopener", text: tt("li_open") }),
      h("button", { type: "button", class: "btn", text: tt("li_done"), onclick: function () { api("/api/me/li-follow", { method: "POST", body: {} }).then(function () { msg.textContent = tt("li_thanks"); try { localStorage.setItem("m365li", "1"); } catch (e) {} if (onDone) onDone(); }); } }),
      h("button", { type: "button", class: "btn", text: tt("li_later"), onclick: function () { try { localStorage.setItem("m365li", "1"); } catch (e) {} box.hidden = true; } }), msg]));
    return box;
  }
  /* ---------- Anmeldungen (#279): weitere Anbieter verknuepfen, entfernen, doppelte Konten zusammenfuehren ---------- */
  var PNAME = { google: "Google", microsoft: "Microsoft", linkedin: "LinkedIn", github: "GitHub" };
  function signinsCard() {
    var box = h("section", { class: "ccard cids", id: "c-signins" }), list = h("ul", { class: "cids-list" }), add = h("div", { class: "btns" }),
      msg = h("p", { class: "cmsg", role: "status", "aria-live": "polite" }), mg = h("div"), U = new URL(location.href), st = U.searchParams.get("link");
    U.searchParams.delete("link"); U.hash = "c-page"; var ret = U.href;
    if (st) { try { history.replaceState(null, "", ret); } catch (e) {} if (["ok", "already", "banned"].indexOf(st) > -1) msg.textContent = (st === "ok" ? "✓ " : "") + tt("ids_" + st); }
    [h("h2", { text: tt("ids_t") }), h("p", { class: "cmut", text: tt("ids_d") }), list, add, msg, mg].forEach(function (x) { box.appendChild(x); });
    var pn = function (p) { return PNAME[p] || p; };
    function needFresh(r) {   // Verknuepfen/Entfernen nur mit frischer Anmeldung (Schutz bei einer alten oder entwendeten Sitzung)
      if (!(r.j && r.j.error === "fresh")) return false;
      msg.textContent = tt("ids_fresh_one") + " ";
      if (r.j.relogin) msg.appendChild(h("a", { class: "btn", rel: "nofollow", "data-m365-reauth":"1", href: API + "/auth/login/" + encodeURIComponent(r.j.relogin) + "?return=" + encodeURIComponent(ret), text: tt("ids_relogin").replace("{p}", pn(r.j.relogin)) }));
      return true;
    }
    function load() {
      var P = window.__m365p = window.__m365p || fetch(API + "/api/providers").then(function (r) { return r.json(); }).catch(function () { return null; });
      Promise.all([api("/api/me/identities"), P]).then(function (x) {
        var ids = (x[0].j && x[0].j.identities) || [], prov = (x[1] && x[1].providers) || [];
        list.textContent = ""; add.textContent = "";
        ids.forEach(function (i) {
          var rm = h("button", { type: "button", class: "btn", text: tt("ids_remove"), "aria-label": tt("ids_remove") + " – " + pn(i.provider), onclick: function () {
            if (!confirm(tt("ids_remove_q").replace("{p}", pn(i.provider)))) return;
            beforeAccountChange(function () { return api("/api/me/identities/" + i.id, { method: "DELETE" }); }).then(function (r) { if (needFresh(r)) return; msg.textContent = r.s === 200 ? "✓ " + tt("saved") : r.s === 429 ? tt("ids_rate") : r.j && r.j.error === "last" ? tt("ids_last") : tt("error"); load(); }).catch(function () { msg.textContent=tt("error"); });
          } });
          if (ids.length < 2) rm.disabled = true;
          list.appendChild(h("li", {}, [h("b", { text: pn(i.provider) }), h("span", { class: "cmut", text: tt("ids_since").replace("{d}", date(i.created)) }), rm]));
        });
        if (ids.length === 1) list.appendChild(h("li", { class: "cmut", text: tt("ids_last") }));
        prov.filter(function (p) { return !ids.some(function (i) { return i.provider === p; }); }).forEach(function (p) {
          add.appendChild(h("button", { type: "button", class: "btn", text: tt("ids_link").replace("{p}", pn(p)), onclick: function (e) {
            var b = e.currentTarget; b.disabled = true;
            beforeAccountChange(function () { return api("/api/me/identities/link", { method: "POST", body: { provider: p, return: ret } }); }).then(function (r) {
              if (r.s === 200 && r.j.url) location.href = r.j.url; else { b.disabled = false; if (!needFresh(r)) msg.textContent = r.s === 429 ? tt("ids_rate") : tt("error"); }
            }).catch(function () { b.disabled = false; msg.textContent = tt("error"); });
          } }));
        });
      });
    }
    function merge() {
      api("/api/me/merge").then(function (r) {
        var j = r.j || {}; mg.textContent = "";
        if (j.error === "banned") { msg.textContent = tt("ids_banned"); return; }
        if (j.error === "admin_source") { msg.textContent = tt("ids_admin_source"); return; }
        if (!j.pending) { if (st === "merge") msg.textContent = tt("ids_expired"); return; }
        var c = j.counts || {}, ul = h("ul");
        ["comments", "likes", "badges", "posts", "contributions", "library", "media", "events", "orgs", "edits", "signins"].forEach(function (k) { if (c[k]) ul.appendChild(h("li", { text: tt("mc_" + k) + ": " + c[k] })); });
        var card = h("div", { class: "clogin cids-merge", role: "region", "aria-label": tt("ids_merge_t") }, [h("b", { text: tt("ids_merge_t") }),
          h("p", { class: "cmut", text: tt("ids_merge_d").replace("{n}", j.source.name).replace("{d}", date(j.source.created)) }), ul]);
        if (j.source.role_dropped) card.appendChild(h("p", { class: "cmut", text: tt("ids_merge_role") }));
        var btns = h("div", { class: "btns" });
        if (!j.fresh) {
          card.appendChild(h("p", { text: tt("ids_fresh") }));
          btns.appendChild(h("a", { class: "btn main", rel: "nofollow", "data-m365-reauth":"1", href: API + "/auth/login/" + encodeURIComponent(j.relogin) + "?return=" + encodeURIComponent(ret), text: tt("ids_relogin").replace("{p}", pn(j.relogin)) }));
        } else btns.appendChild(h("button", { type: "button", class: "btn main", text: tt("ids_merge_btn"), onclick: function (e) {
          var b = e.currentTarget; b.disabled = true;
          beforeAccountChange(function () { return api("/api/me/merge", { method: "POST", body: { confirm: true } }); }).then(function (x) {
            if (x.s === 200) { mg.textContent = ""; msg.textContent = "✓ " + tt("ids_merged"); setTimeout(function () { location.reload(); }, 1200); }
            else { b.disabled = false; msg.textContent = x.s === 429 ? tt("ids_rate") : x.j && x.j.error === "fresh" ? tt("ids_fresh") : tt("error"); merge(); }
          }).catch(function () { b.disabled=false;msg.textContent=tt("error"); });
        } }));
        btns.appendChild(h("button", { type: "button", class: "btn", text: tt("ids_cancel"), onclick: function () { api("/api/me/merge", { method: "DELETE" }).then(function () { mg.textContent = ""; msg.textContent = ""; }); } }));
        card.appendChild(btns); mg.appendChild(card);
        if (st === "merge") try { box.scrollIntoView({ block: "start" }); } catch (e) {}
      });
    }
    load(); merge();
    return box;
  }
  /* Mitglieder-Karten (Aenderungsvorschlaege, eigene Events, KI-Zugang, Punkte): nur fuer Angemeldete. Abgemeldet blieben sie leere
     Karten bzw. zeigten einen Token-Knopf, dessen Aufruf mit 401 endet, und rueckten beim Fuellen des Kastens darueber nach (CLS div.ccard) */
  function memberCards(root) {
    var ibox = h("div", { class: "ccard" }); root.appendChild(ibox);
    api("/api/edits/inbox").then(function (r) { if (r.s !== 200) return; var n = (r.j.entity || []).length + (r.j.wiki || []).length; if (!n) return;
      ibox.appendChild(h("h2", { text: "✏️ " + n + " offene Änderungsvorschläge" }));
      (r.j.entity || []).forEach(function (x) { ibox.appendChild(h("p", {}, [h("a", { href: "/entity/" + x.eid + "/", text: x.eid }), " – " + x.name + (x.summary ? ": " + x.summary : "")])); });
      (r.j.wiki || []).forEach(function (x) { ibox.appendChild(h("p", { class: "cmut", text: "Wiki: " + x.term + " (" + x.lang + ") – " + x.name })); }); });
    var ebox = h("div", { class: "ccard" }); root.appendChild(ebox);
    api("/api/events/mine").then(function (r) { var l = (r.j && r.j.events) || []; if (r.s !== 200 || !l.length) return; var de = (document.documentElement.lang || "en").slice(0, 2) === "de";
      ebox.appendChild(h("h2", { text: de ? "Meine Events" : "My events" }));
      l.forEach(function (e) { ebox.appendChild(h("p", {}, [h("b", { text: e.title }), " · " + e.start + (e.public ? "" : (de ? " · nicht öffentlich" : " · not public")) + " ", h("a", { class: "btn", href: "#c-events", text: de ? "Bearbeiten" : "Edit" }), " ", h("a", { href: (de ? "/de" : "") + "/community/events/" + e.handle + "/", text: de ? "Öffentliche Seite" : "Public page" })])); }); });
    var kbox = h("div", { class: "ccard" }); root.appendChild(kbox);
    (function aiTokens() { var de = (document.documentElement.lang || "en").slice(0, 2) === "de", msg = h("p", { class: "cok", role: "status", "aria-live": "polite" }), list = h("ul");
      kbox.appendChild(h("h2", { text: de ? "KI-Zugang (MCP)" : "AI access (MCP)" }));
      kbox.appendChild(h("p", { class: "cmut" }, [de ? "Verbinde Claude oder ChatGPT mit deinem Konto, damit deine KI dein Profil ausfüllt und Vorschläge macht. " : "Connect Claude or ChatGPT to your account so your AI can fill in your profile and make suggestions. ", h("a", { href: (de ? "/de" : "") + "/community/mcp/", text: de ? "Anleitung" : "How-to" })]));
      kbox.appendChild(h("p", { class: "cmut" }, [h("a", { href: "/m365-fm-skill/SKILL.md", download: "SKILL.md", text: de ? "Skill-Datei herunterladen (Anleitung für deine KI, was man hier anlegen kann)" : "Download skill file (guide for your AI on what can be created here)" })]));
      function load() { api("/api/ai-token").then(function (r) { list.textContent = ""; ((r.j && r.j.tokens) || []).forEach(function (t) { list.appendChild(h("li", {}, [t.label + " · " + new Date(t.created * 1000).toLocaleDateString() + (t.last_used ? " · " + (de ? "zuletzt genutzt " : "last used ") + new Date(t.last_used * 1000).toLocaleDateString() : "") + " ", h("button", { type: "button", class: "btn", text: de ? "Widerrufen" : "Revoke", onclick: function () { api("/api/ai-token/" + t.id, { method: "DELETE" }).then(load); } })])); }); }); }
      kbox.appendChild(list); kbox.appendChild(h("button", { type: "button", class: "btn main", text: de ? "Neuen Zugangstoken erzeugen" : "Create new access token", onclick: function () {
        api("/api/ai-token", { method: "POST", body: { label: "KI-Zugang" } }).then(function (r) { if (r.s !== 200) { msg.textContent = de ? "Nicht möglich (max. 5 Tokens)." : "Not possible (max. 5 tokens)."; return; } msg.textContent = ""; var box = h("p", {}, [h("code", { text: r.j.token }), " ", h("button", { type: "button", class: "btn", text: de ? "Kopieren" : "Copy", onclick: function (e) { try { navigator.clipboard.writeText(r.j.token); e.target.textContent = "✓"; } catch (x) {} } })]); kbox.appendChild(h("p", { class: "cmut", text: de ? "Wird nur einmal angezeigt. Wie ein Passwort behandeln." : "Shown only once. Treat it like a password." })); kbox.appendChild(box); load(); }); } }));
      kbox.appendChild(msg); load(); })();
    var pbox = h("div", { class: "ccard" }, [h("h2", { text: tt("points_t") })]); root.appendChild(pbox);
    api("/api/points").then(function (pr) { if (pr.s !== 200) return; var d = pr.j, msg = h("p", { class: "cok", role: "status", "aria-live": "polite" });
      pbox.appendChild(h("p", { text: tt("points_bal").replace("{b}", d.balance).replace("{e}", d.earned) }));
      d.catalog.forEach(function (it) { pbox.appendChild(h("div", { class: "btns" }, [h("span", { text: tt("it_" + it.id) + " – " + it.cost }), h("button", { type: "button", class: "btn", text: tt("redeem"), disabled: d.balance < it.cost ? "disabled" : null, onclick: function () {
        api("/api/points/redeem", { method: "POST", body: { item: it.id } }).then(function (r) { msg.textContent = r.s === 200 ? (r.j.status === "pending" ? tt("ok_pending") : tt("ok_done")) : tt("not_enough"); if (r.s === 200) setTimeout(function () { location.reload(); }, 1200); }); } })])); });
      pbox.appendChild(msg); });
  }
  function mountPage(root) {
    var uid = new URLSearchParams(location.search).get("u"), st = document.getElementById("c-login"), D = document.documentElement;   // st: Anmeldekasten aus dem HTML
    if (st && st.parentNode !== root) st = null;
    if (uid) {
      if (st) st.remove();
      api("/api/u/" + encodeURIComponent(uid)).then(function (r) {
        if (r.s !== 200) { root.appendChild(h("p", { text: tt("error") })); return; }
        var j = r.j;
        var H=document.getElementById("c-h1");if(H)H.textContent=j.user.name;
        root.appendChild(badgeEls(j.badges, true));
        if (j.user.bio) root.appendChild(h("p", { text: j.user.bio }));
        root.appendChild(h("p", { class: "cmut", text: j.points + " " + tt("points") + " · " + j.comments + " " + tt("comments_count") + " · " + j.likes + " " + tt("likes_count") + " · " + tt("members_since") + " " + date(j.user.created) }));
        (j.curator || []).forEach(function (c) { root.appendChild(h("p", { text: "🏆 " + tt("curator_title") + ": " + c.month + " (" + c.lang + ")" })); });
      }).catch(function () { root.hidden = true; });
      return;
    }
    me().then(function (u) {
      if (!u) {
        if (st) {   // stehen lassen (erstes Bild, LCP); nur der Ruecksprung auf die aktuelle Adresse, ohne Wirkung aufs Layout
          [].forEach.call(st.querySelectorAll("a[href*=\"/auth/login/\"]"), function (a) { a.href = a.href.split("?")[0] + "?return=" + loginRet(); });
          pruneLogin(st, true);
        } else root.appendChild(loginBox());
        D.classList.remove("c-in");   // veralteter Hinweis: Kasten wieder zeigen
      } else {
        if (st) st.remove();
        D.classList.remove("c-in");
        var name = h("input", { type: "text", maxlength: 40, value: u.name, "aria-label": tt("your_name") }), mode = h("select", { "aria-label": tt("nm_label") }), opts = u.name_opts || {};
        [["short", "nm_short"], ["full", "nm_full"], ["first", "nm_first"], ["handle", "nm_handle"], ["custom", "nm_custom"]].forEach(function (x) { if (x[0] !== "custom" && !opts[x[0]]) return; mode.appendChild(h("option", { value: x[0], text: tt(x[1]) + (opts[x[0]] ? " – " + opts[x[0]] : "") })); });
        mode.value = u.name_mode || "short"; if (mode.value !== (u.name_mode || "short")) mode.value = "custom";
        function syncName() { var c = mode.value === "custom"; name.hidden = !c; nlab.hidden = !c; if (!c) name.value = opts[mode.value] || name.value; }
        var nlab = h("label", { text: tt("your_name") }); mode.addEventListener("change", syncName);
        var ok = h("span", { class: "cok" });
        var lic = liCard(u, function () { setTimeout(function () { location.reload(); }, 800); }, true) || (u.badges.indexOf("li_follower") < 0 ? null : h("a", { class: "btn", href: LI_URL, target: "_blank", rel: "noopener", text: tt("li_follow") }));
        if (lic) root.appendChild(lic);
        setTimeout(syncName, 0);
        root.appendChild(h("div", { class: "cprof" }, [
          h("h2", { text: tt("profile") }), h("p", { class: "cmut", text: u.points + " " + tt("points") + " · " + u.comments + " " + tt("comments_count") + " · " + u.likes + " " + tt("likes_count") }),
          h("label", { text: tt("nm_label") }), mode, nlab, name, h("p", { class: "cmut", text: tt("nm_hint") }),
          h("div", { class: "btns" }, [h("button", { type: "button", class: "btn main", text: tt("save"), onclick: function () { api("/api/me", { method: "POST", body: { name: name.value, name_mode: mode.value, lang: LANG } }).then(function (r) { ok.textContent = r.s === 200 ? "✓ " + tt("saved") : tt("error"); }); } }),
            h("button", { type: "button", class: "btn", text: tt("signout"), onclick: function () { signOut().catch(function () { ok.textContent=tt("error"); }); } }), ok]),
          h("details", { class: "cdel" }, [h("summary", { text: tt("delete_account") }), h("p", { class: "cmut", text: tt("delete_account_d") }), h("p", { class: "cmut" }, [h("a", { href: (document.documentElement.lang || "en").slice(0, 2) === "de" ? "/nutzungsbedingungen/" : "/terms/", text: ((document.documentElement.lang || "en").slice(0, 2) === "de" ? "Community-Bedingungen" : "Community terms") + (C.terms ? "" : ((document.documentElement.lang || "en").slice(0, 2) === "de" ? " (Entwurf)" : " (draft)")) })]), h("button", { type: "button", class: "btn", text: tt("delete_account_btn"), onclick: function () { if (confirm(tt("delete_account_d"))) beforeAccountChange(function () { return api("/api/me", { method: "DELETE" }); }).then(function (r) { if(r.s!==200)throw new Error(); authHint(false); location.reload(); }).catch(function () { ok.textContent=tt("error"); }); } })])]));
        root.appendChild(signinsCard());
        root.appendChild(inviteCard());
      }
      var gotL = BADGES.filter(function (b) { return u && u.badges.indexOf(b) > -1; }), bd = h("div", { class: "cbadges" }, gotL.map(function (b) { return h("div", { class: "cbadge got" }, [h("span", { class: "cb big", text: ICON[b] }), h("div", {}, [h("b", { text: tt("b_" + b) }), h("span", { class: "cmut", text: tt("b_" + b + "_d") })])]); }));
      if (BADGES.length > gotL.length) bd.appendChild(h("div", { class: "cbadge" }, [h("span", { class: "cb big", text: "❔" }), h("div", {}, [h("b", { text: tt("hid").replace("{n}", BADGES.length - gotL.length) })])]));
      if (u) memberCards(root);
      root.appendChild(h("h2", { text: tt("badges") })); root.appendChild(bd);
      if (u && u.admin) root.appendChild(teamPanel());
      // Bestenliste und Abo erst einhaengen, wenn sie gefuellt sind (beide stehen zuletzt): kein leerer Kasten, der beim Fuellen waechst und
      // das darunter verschiebt. Spaetestens nach 4 s trotzdem (langsame API).
      var cur = h("section", { class: "ccard" }), sub = h("section", { class: "ccard" }), done = false;
      function add() { if (done) return; done = true; root.appendChild(cur); root.appendChild(sub); }
      Promise.all([mountCurator(cur, true), mountSub(sub)]).then(add, add); setTimeout(add, 4000);
    }).catch(function () { D.classList.remove("c-in"); root.hidden = false; root.appendChild(h("p", { class: "cmut", role: "status", text: tt("error") })); });   // Zustand unbekannt: Kasten zeigen
  }

  // T9: Widgets erst laden, wenn sie in die Naehe des sichtbaren Bereichs kommen (spart API-Aufrufe und Verbindungsaufbau beim ersten Laden)
  function lazy(el, fn) {
    if (!el) return;
    if (!("IntersectionObserver" in window) || location.hash) return fn(el);
    var o = new IntersectionObserver(function (x) { if (x.some(function (y) { return y.isIntersecting; })) { o.disconnect(); fn(el); } }, { rootMargin: "800px" });
    o.observe(el);
  }
  function init() {
    lazy(document.getElementById("c-comments"), mountComments);
    lazy(document.getElementById("c-sub"), mountSub);
    lazy(document.getElementById("c-curator"), function (el) { mountCurator(el, false); });
    var el;
    if ((el = document.getElementById("c-page"))) mountPage(el);   // Community-Seite: Inhalt ist der Hauptteil, sofort laden
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
