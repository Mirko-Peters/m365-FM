(function () {
  /* Sidebar scrollt mit: haftet oben, wenn sie hoeher als das Fenster ist, wandert sie beim Runterscrollen mit, bis ihr Ende sichtbar ist, und beim Hochscrollen zurueck, bis ihr Anfang sichtbar ist. Nur top des sticky-Elements aendert sich (kein Layout-Sprung, keine Animation). */
  var bar = document.querySelector("aside.sbar"); if (!bar || !window.matchMedia) return;
  var mq = matchMedia("(min-width:62rem)"), PAD = 16, off = PAD, last = scrollY, tick = false, h = 0;
  function lim() { return Math.min(PAD, innerHeight - h - PAD); }
  function apply(d) {
    tick = false;
    if (!mq.matches) { bar.style.top = ""; return; }
    h = bar.offsetHeight; off = Math.max(lim(), Math.min(PAD, off - d)); bar.style.top = off + "px";
  }
  var pend = 0;
  addEventListener("scroll", function () { var y = scrollY; pend += y - last; last = y; if (!tick) { tick = true; requestAnimationFrame(function () { var d = pend; pend = 0; apply(d); }); } }, { passive: true });
  addEventListener("resize", function () { off = PAD; apply(0); }, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(function () { apply(0); }).observe(bar);
  apply(0);
})();
// A tab may stay open past the end of M365Con in Berlin, or reload
// from an offline cache. Keep the paid creative if one has replaced the ad.
(function () {
  var end = Date.parse("2027-01-23T00:00:00+01:00"), timer;
  function refresh() {
    clearTimeout(timer);
    var left = end - Date.now();
    if (left > 0) {
      timer = setTimeout(refresh, Math.min(left, 2147483647));
      return;
    }
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
    document.querySelectorAll('.mbar, .sb-con, .band[aria-label="M365Con 2027"], .ad-house.ad-con, script[data-con-event]').forEach(function (el) { el.remove(); });
    document.querySelectorAll("[data-after-con]").forEach(function (el) {
      var slot = el.closest("[data-house]");
      if (slot) slot.dataset.house = el.dataset.afterCon;
      el.replaceWith.apply(el, Array.from(el.childNodes));
    });
  }
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
})();
