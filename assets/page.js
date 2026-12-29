/* Seitenskripte (fruher je Seite inline): Teilen-Leiste, Plattform-Auswahl, Info-Bloecke, Glossar-Tooltips, Quiz, Player nach Klick (YouTube, Spreaker).
   Wird mit defer geladen und vom Browser gecacht; jeder Teil prueft selbst, ob seine Elemente auf der Seite sind.
   Microsoft Clarity und der Cookie-Hinweis dazu sind seit 5.11.2026 entfernt (keine Analyse-Skripte, kein Banner). */
(function(){try{document.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){var u=b.dataset.url,t=b.dataset.title;if(navigator.share){navigator.share({title:t,url:u}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){var o=b.textContent;b.textContent='✓';setTimeout(function(){b.textContent=o},1500)})}})});}catch(e){}})();
try{localStorage.removeItem('m365-consent')}catch(e){}   // Zustimmung zum frueheren Clarity-Hinweis nicht weiter speichern
try{var iv=localStorage.getItem('m365_ref');if(iv!==null){var ir=null;try{ir=JSON.parse(iv)}catch(e){}if(!ir||!(ir.t>0)||Date.now()/1000-ir.t>2592000)localStorage.removeItem('m365_ref')}}catch(e){}   // Einladungs-Ref (assets/invite-share.js): 30 Tage nach dem Klick loeschen - auf jeder Seite, auch ohne Community-Skript (Datenschutzerklaerung)
(function(){try{var ua=navigator.userAgent||"",pl=navigator.platform||"";var apple=/iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua)||/Mac|iPhone|iPad/.test(pl)||(navigator.maxTouchPoints>1&&/Mac/.test(pl));
var d=document.documentElement;if(apple&&!d.classList.contains("apple-first"))d.classList.add("apple-first");   // setzt normalerweise schon das Kopfskript (A11Y_EARLY) vor dem ersten Bild
var pick=document.querySelector(apple?'[data-p=apple]':'[data-p=spotify]')||document.querySelector('[data-p=spotify]')||document.querySelector('[data-p=apple]')||document.querySelector('[data-p=spreaker]');if(pick)pick.className+=" main"}catch(e){}})();
(function(){try{var f=document.querySelectorAll(".info");if(!f.length)return;var rm=matchMedia("(prefers-reduced-motion:reduce),(max-width:700px)").matches||document.documentElement.classList.contains("a11y-nomo");   // Handy: keine Einblend- und Zaehl-Animationen (weniger Arbeit beim Scrollen)
if(!rm)document.documentElement.classList.add("js");
function cnt(el){var t=el.textContent,m=t.match(/^(\D*)(\d[\d.,]*)(.*)$/);if(!m||rm)return;var n=parseFloat(m[2].replace(/,/g,"")),d=(m[2].split(/[.]/)[1]||"").length;if(!isFinite(n)||n>1e6)return;var s=performance.now();(function st(x){var p=Math.min(1,(x-s)/900),v=n*(1-Math.pow(1-p,3));el.textContent=m[1]+(d?v.toFixed(d):Math.round(v).toLocaleString("en-US").replace(/,/g,m[2].indexOf(",")>-1?",":""))+m[3];if(p<1)requestAnimationFrame(st);else el.textContent=t})(s)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll(".ifacts b").forEach(cnt);io.unobserve(e.target)}})},{threshold:.25});
f.forEach(function(x){io.observe(x);
var fl=x.querySelectorAll(".iflow li");if(fl.length){var tm=null,ci=-1;function hl(i){ci=i;fl.forEach(function(o,j){o.classList.toggle("on",j<=i);o.classList.toggle("cur",j==i)})}fl.forEach(function(o,i){o.addEventListener("click",function(){clearInterval(tm);hl(i)});o.addEventListener("keydown",function(e){if(e.key=="Enter"||e.key==" "){e.preventDefault();clearInterval(tm);hl(i)}})});var pb2=x.querySelector(".iplay button");pb2.addEventListener("click",function(){clearInterval(tm);hl(-1);var k=0;hl(0);tm=setInterval(function(){k++;if(k>=fl.length){clearInterval(tm);return}hl(k)},900)});if(!rm){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){pb2.click();io2.disconnect()}},{threshold:.6});io2.observe(x)}else hl(fl.length-1)}
x.querySelectorAll(".isteps li").forEach(function(li,i,a){function go(){a.forEach(function(o,j){o.classList.toggle("on",j<=i);o.classList.toggle("cur",j==i)})}li.addEventListener("click",go);li.addEventListener("keydown",function(e){if(e.key=="Enter"||e.key==" "){e.preventDefault();go()}})});
var ck=x.querySelectorAll(".ichecks li");function pr(){var n=0;ck.forEach(function(o){if(o.classList.contains("done"))n++});var b=x.querySelector(".iprog");if(b){b.firstChild.style.width=(ck.length?n*100/ck.length:0)+"%";b.setAttribute("data-t",n+" / "+ck.length)}}
if(ck.length){var pb=document.createElement("div");pb.className="iprog";pb.innerHTML="<i></i>";x.querySelector(".ichecks").after(pb);ck.forEach(function(li){var bt=li.querySelector("button");li.addEventListener("click",function(){li.classList.toggle("done");if(bt)bt.setAttribute("aria-pressed",li.classList.contains("done"));pr()})});pr()}
})}catch(e){}})();
(function(){try{var L=[].slice.call(document.querySelectorAll("a.gl[data-gd]"));if(!L.length)return;
var st=document.createElement("style");st.textContent=".glpop{position:absolute;z-index:60;max-width:22em;background:var(--card);color:var(--fg);border:1px solid var(--ac);border-radius:.6em;padding:.7em .9em;box-shadow:0 8px 24px rgba(0,0,0,.2);font-size:.92rem;line-height:1.45}.glpop b{display:block;margin-bottom:.2em}.glpop a{font-weight:700}a.gl{border-bottom:1px dotted var(--ac);text-decoration:none}";document.head.appendChild(st);
var pop=document.createElement("div");pop.className="glpop";pop.id="glpop";pop.setAttribute("role","tooltip");pop.hidden=true;document.body.appendChild(pop);var cur=null,touch=matchMedia("(hover:none)").matches;
function show(a){if(cur&&cur!==a)cur.removeAttribute("aria-describedby");cur=a;pop.textContent="";var b=document.createElement("b");b.textContent=a.dataset.gt;pop.appendChild(b);var p=document.createElement("span");p.textContent=a.dataset.gd;if(a.dataset.gl)p.lang=a.dataset.gl;pop.appendChild(p);
if(touch){var m=document.createElement("a");m.href=a.href;m.textContent=" →";m.setAttribute("aria-label",a.dataset.gt);pop.appendChild(m)}
pop.hidden=false;a.setAttribute("aria-describedby","glpop");var r=a.getBoundingClientRect(),x=Math.max(8,Math.min(r.left+scrollX,scrollX+document.documentElement.clientWidth-pop.offsetWidth-8));pop.style.left=x+"px";pop.style.top=(r.bottom+scrollY+6)+"px"}
function hide(){pop.hidden=true;if(cur)cur.removeAttribute("aria-describedby");cur=null}
var tp=0;   // T29: Tippen fokussiert den Begriff vor dem Klick - dann zeigt erst der Klick die Erklaerung (vorher navigierte der erste Tipp weg)
L.forEach(function(a){a.addEventListener("pointerdown",function(e){if(e.pointerType&&e.pointerType!=="mouse")tp=Date.now()});a.addEventListener("mouseenter",function(){if(!touch)show(a)});a.addEventListener("mouseleave",function(){if(!touch)setTimeout(function(){if(!pop.matches(":hover"))hide()},120)});a.addEventListener("focus",function(){if(Date.now()-tp>700)show(a)});a.addEventListener("blur",function(){setTimeout(function(){if(cur===a&&!pop.contains(document.activeElement))hide()},120)});
a.addEventListener("click",function(e){if(touch&&cur!==a){e.preventDefault();show(a)}})});
pop.addEventListener("mouseleave",function(){if(!touch)hide()});document.addEventListener("keydown",function(e){if(e.key==="Escape")hide()});document.addEventListener("click",function(e){if(cur&&!pop.contains(e.target)&&!cur.contains(e.target))hide()})}catch(e){}})();
(function(){try{var Q=document.getElementById("quiz");if(!Q)return;var C=JSON.parse(Q.querySelector(".qcfg").textContent),T=C.t,qs=[].slice.call(Q.querySelectorAll(".qq")),ctl=Q.querySelector(".qctl"),fb=Q.querySelector(".qfb"),i=0,score=0,done=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(x,f,m){var b=el("button","btn"+(m?" main":""),x);b.type="button";b.onclick=f;return b}
function show(n){qs.forEach(function(q,j){q.hidden=j!==n});ctl.textContent="";fb.textContent="";fb.className="qfb";var q=qs[n];q.disabled=false;var b=btn(T.check,check,1);b.disabled=true;ctl.appendChild(b);q.onchange=function(){b.disabled=false};var f=q.querySelector("input");}
function check(){var q=qs[i],a=+q.dataset.a,sel=q.querySelector("input:checked");if(!sel)return;var ok=+sel.value===a;if(ok)score++;q.disabled=true;[].forEach.call(q.querySelectorAll(".qo"),function(l,j){l.classList.toggle("ok",j===a);if(l.querySelector("input").checked&&!ok)l.classList.add("no")});
fb.className="qfb "+(ok?"ok":"no");fb.textContent=(ok?T.correct:T.wrong+" "+T.right_answer+" "+q.querySelectorAll(".qo span")[a].textContent)+(q.dataset.why?" "+q.dataset.why:"");ctl.textContent="";ctl.appendChild(btn(i<qs.length-1?T.next:T.finish,function(){i++;i<qs.length?show(i):result()},1))}
function result(){qs.forEach(function(q){q.hidden=true});ctl.textContent="";fb.className="qfb";var n=qs.length,pct=score/n;fb.textContent="";var r=el("div","qres");r.appendChild(el("p","qscore",T.score.replace("{s}",score).replace("{n}",n)));r.appendChild(el("p",null,pct>=.75?T.great:pct>=.5?T.good:T.tryagain));
var txt=T.share_text.replace("{s}",score).replace("{n}",n).replace("{t}",C.title);var row=el("div","btns");
row.appendChild(btn(T.share,function(){var u=C.url+"#quiz";if(navigator.share){navigator.share({title:C.title,text:txt,url:u}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+u).then(function(){fb.className="qfb ok";fb.textContent=T.copied})}},1));
var a=el("a","btn","LinkedIn");a.href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(C.url+"#quiz");a.target="_blank";a.rel="noopener nofollow";row.appendChild(a);row.appendChild(btn(T.retry,function(){i=0;score=0;qs.forEach(function(q){q.disabled=false;[].forEach.call(q.querySelectorAll("input"),function(x){x.checked=false});[].forEach.call(q.querySelectorAll(".qo"),function(l){l.classList.remove("ok","no")})});Q.removeChild(r);show(0)}));r.appendChild(row);Q.insertBefore(r,ctl)}
show(0)}catch(e){}})();
/* Player nach Klick (site_player.py): der Platzhalter ist ohne JavaScript ein Link zur Folge bei YouTube/Spreaker. Hier wird daraus ein <button>
   (Tastatur, aria-label bleibt); der Klick setzt das echte iframe mit Autoplay in den reservierten Platz (feste Masse, kein Layoutsprung).
   Nur https-Ziele bei youtube-nocookie.com und widget.spreaker.com. Aeltere Vorschau-Kaesten .yt[data-id] laufen ueber dieselbe Funktion. */
(function(){try{var OK={"www.youtube-nocookie.com":1,"widget.spreaker.com":1};
function play(box,src){var u;try{u=new URL(src)}catch(e){return}if(u.protocol!=="https:"||!OK[u.hostname])return;
u.searchParams.set("autoplay",u.hostname==="widget.spreaker.com"?"true":"1");
var f=document.createElement("iframe");f.src=u.href;f.title=box.getAttribute("data-title")||"Player";f.allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
box.textContent="";box.appendChild(f);box.classList.add("on");try{f.focus({preventScroll:true})}catch(e){}}
document.querySelectorAll(".mp[data-src]").forEach(function(box){var a=box.querySelector("a.mp-l");if(!a)return;var b=document.createElement("button");b.type="button";b.className="mp-l";b.setAttribute("aria-label",a.getAttribute("aria-label")||"");
while(a.firstChild)b.appendChild(a.firstChild);a.replaceWith(b);b.addEventListener("click",function(){play(box,box.getAttribute("data-src"))},{once:true})});
document.querySelectorAll(".yt[data-id]").forEach(function(b){b.addEventListener("click",function(){play(b,"https://www.youtube-nocookie.com/embed/"+encodeURIComponent(b.getAttribute("data-id"))+"?rel=0")},{once:true})});
}catch(e){}})();
;(function(){   // T10: Menues (Sprachwahl, Menuegruppen, Burger) schliessen mit Escape, Klick daneben oder wenn der Fokus sie verlaesst
  var SEL = "details.lsw[open],details.mg[open],details.mm[open]", MENU = "details.lsw,details.mg,details.mm";
  // T29: offene Menues ueber das toggle-Ereignis merken statt bei jedem Klick und Fokuswechsel den ganzen DOM zu durchsuchen (6-15 ms auf grossen Seiten)
  var OPEN = [].slice.call(document.querySelectorAll(SEL));
  document.addEventListener("toggle", function(e){ var d = e.target; if (!d || !d.matches || !d.matches(MENU)) return; var i = OPEN.indexOf(d); if (d.open) { if (i < 0) OPEN.push(d); } else if (i >= 0) OPEN.splice(i, 1); }, true);
  document.addEventListener("click", function(e){ var m = e.target.closest && e.target.closest("summary"); m = m && m.parentNode; if (m && m.matches && m.matches(MENU) && OPEN.indexOf(m) < 0) OPEN.push(m); }, true);   // vor closeAll; ein schon geschlossener Eintrag schadet nicht
  function closeAll(except){ if (!OPEN.length) return; OPEN.slice().forEach(function(d){ if (d !== except && !d.contains(except)) d.removeAttribute("open"); }); }
  document.addEventListener("keydown", function(e){
    if (e.key !== "Escape") return;
    var d = document.activeElement && document.activeElement.closest && document.activeElement.closest(SEL);
    if (d) d.removeAttribute("open");   // auch ein Menue, dessen toggle-Ereignis noch aussteht
    closeAll(null); if (d) { var s = d.querySelector("summary"); if (s) s.focus(); }
  });
  document.addEventListener("click", function(e){ closeAll(e.target.closest ? e.target.closest("details") : null); });
  document.addEventListener("focusin", function(e){ closeAll(e.target.closest ? e.target.closest("details") : null); });
})();
// Sprachwahl merken (6.11.2026): wer im Sprachmenue (Flaggen) oder bei den Sprach-Kacheln eine Sprache waehlt, bekommt das funktionale Cookie
// m365_lang=<code> (1 Jahr). Der Site-Worker leitet "/" dann nicht mehr nach der Browsersprache um (Englisch bleibt auf "/", sonst /<code>/).
(function(){
  var L = ["en","de","fr","es","it","nl","pt","pl","id","ru","uk","ar","he","ja","ko"];
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("details.lsw a[hreflang], a.lt[hreflang], a[data-setlang]");
    if (!a) return;
    var l = String(a.getAttribute("data-setlang") || a.getAttribute("hreflang") || "").toLowerCase().split("-")[0];
    if (L.indexOf(l) < 0) return;
    // Domain=m365.fm: auch m365.fm und dub.m365.fm (alte Adressen, leiten "/" selbst nach Sprache weiter) muessen die Wahl kennen
    var d = /(^|\.)m365\.fm$/.test(location.hostname) ? "; Domain=m365.fm" : "";
    try { document.cookie = "m365_lang=" + l + "; Max-Age=31536000; Path=/; SameSite=Lax" + d + (location.protocol === "https:" ? "; Secure" : ""); } catch (x) {}
  }, true);
})();
/* Formulare (gemeinsames Design assets/forms.css, Mirko 6.11.2026): Zeichenzaehler "123 / 600" fuer Textfelder mit maxlength (sitzt im unteren
   Innenrand des Felds, verschiebt nichts; per aria-describedby vorgelesen, nicht bei jedem Tastendruck) und mitwachsende Textfelder in Browsern
   ohne CSS field-sizing. Ein Listener fuer alle Formulare, auch fuer spaeter per Skript gebaute; der Blog-Editor (.ed-ta) hat einen eigenen Zaehler. */
(function(){try{
  var FS=!!(window.CSS&&CSS.supports&&CSS.supports("field-sizing","content"));
  function ok(t){return t&&t.tagName==="TEXTAREA"&&!(t.classList&&t.classList.contains("ed-ta"))&&!t.hasAttribute("data-nocount")}
  function upd(t){
    if(!ok(t))return;var m=t.maxLength;
    if(m>0){var c=t._fcnt;if(!c){c=document.createElement("span");c.className="f-cnt";c.id="fcnt-"+Math.random().toString(36).slice(2,9);
      t.insertAdjacentElement("afterend",c);t._fcnt=c;var d=t.getAttribute("aria-describedby");t.setAttribute("aria-describedby",(d?d+" ":"")+c.id)}
      var n=t.value.length;c.textContent=n+" / "+m;c.classList.toggle("near",n>=m*.9)}
    if(!FS&&t.scrollHeight>t.clientHeight){t.style.height="auto";t.style.height=(t.scrollHeight+2)+"px"}
  }
  document.addEventListener("focusin",function(e){upd(e.target)});
  document.addEventListener("input",function(e){upd(e.target)});
}catch(e){}})();
// Keep native search links and GET forms usable while the locale module loads.
(function (script) {
  function discard(img) {
    if (img.matches?.("img.hub-pic,img.result-pic")) img.remove();
  }
  document.addEventListener("error", event => discard(event.target), true);
  document.querySelectorAll("img.hub-pic,img.result-pic").forEach(img => {
    if (img.complete && !img.naturalWidth) discard(img);
  });
  const link = document.querySelector(".sh .srch-l");
  if (!link || !script?.dataset.finder) return;
  const home = document.getElementById("help-q");
  const field = home || document.getElementById("srch-q");
  let ready;
  function load() {
    if (!ready) ready = import(new URL(script.dataset.finder, script.src).href)
      .then(module => module.mount(link, home, script.dataset.api || ""))
      .catch(() => null);
    return ready;
  }
  function launch() {
    if (field) {
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center" });
      return;
    }
    load().then(search => search ? search.toggle() : location.assign(link.href));
  }
  link.setAttribute("aria-keyshortcuts", "/ Control+k Meta+k");
  if (!field) {
    link.addEventListener("pointerenter", load, { once: true });
    link.addEventListener("focus", load, { once: true });
  }
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    launch();
  });
  if (home) {
    home.form.addEventListener("focusin", load, { once: true });
    home.form.addEventListener("pointerenter", load, { once: true });
    home.form.addEventListener("input", load, { once: true });
    if (home.value || home.form.contains(document.activeElement)) load();
  }
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey || event.shiftKey ||
        event.target.isContentEditable || event.target.closest("input,textarea,select,[role=textbox]") ||
        document.querySelector("dialog[open]")) return;
    const mod = event.ctrlKey || event.metaKey;
    if (mod ? event.key.toLowerCase() !== "k" : event.key !== "/") return;
    event.preventDefault();
    launch();
  });
})(document.currentScript);
