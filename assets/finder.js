/* Loaded on first interaction. Full-page search and this preview share query parameters
   and the same hybrid /api/search endpoint. Preview requests never increment analytics. */
const C = /*CONFIG*/{};
const keys = ["type", "entity", "lang", "year"];
const patterns = { type: /^[a-z_]{1,30}$/, entity: /^[a-z0-9-]{1,100}$/, lang: /^[a-z]{2}$/, year: /^\d{4}$/ };
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
function button(cls, text, run) {
  const node = el("button", cls, text);
  node.type = "button";
  node.addEventListener("click", run);
  return node;
}
function name(key, value) {
  const names = { type: C.types, lang: C.langs, entity: C.topics };
  const labels = names[key];
  if (labels && Object.hasOwn(labels, value)) return labels[value];
  return key === "entity" ? value.replace(/-/g, " ").replace(/\b\w/g, x => x.toUpperCase()) : value;
}
function result(row, origin) {
  if (!row?.title || typeof row.url !== "string" || !row.url) return null;
  let url;
  try { url = new URL(row.url, origin); } catch { return null; }
  if (url.origin !== origin || url.username || url.password) return null;
  const a = el("a", "find-hit");
  a.href = url.href;
  if (row.lang) a.hreflang = row.lang;
  if (typeof row.image === "string" && row.image.startsWith("https://img.m365.fm/")) {
    const img = el("img", "result-pic");
    img.alt = "";
    img.width = 108;
    img.height = 57;
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.src = row.image;
    a.append(img);
  }
  const body = el("span", "find-text");
  const title = el("strong", null, row.title);
  title.dir = "auto";
  if (row.lang) title.lang = row.lang;
  const meta = [name("type", row.type), row.lang && name("lang", row.lang), row.date?.slice(0, 4)];
  body.append(title, el("small", null, meta.filter(Boolean).join(" · ")));
  a.append(body);
  return a;
}

export async function mount(link, home, api) {
  const style = el("link");
  style.rel = "stylesheet";
  style.href = new URL(C.css, import.meta.url).href;
  await new Promise((resolve, reject) => {
    style.onload = resolve;
    style.onerror = reject;
    document.head.append(style);
  });

  const page = new URL(link.href);
  const strip = home ? null : el("section", "find-strip");
  const form = home?.form || el("form", "help-search");
  const input = home || el("input");
  if (strip) {
    strip.hidden = true;
    strip.id = "find-strip";
    strip.setAttribute("aria-label", C.title);
    const wrap = el("div", "wrap");
    form.action = page.href;
    form.method = "get";
    form.setAttribute("role", "search");
    const line = el("div", "help-input");
    Object.assign(input, { name: "q", type: "search", dir: "auto", required: true,
      minLength: 2, maxLength: 100, enterKeyHint: "search", autocomplete: "off", placeholder: C.prompt });
    input.setAttribute("aria-label", C.prompt);
    const submit = el("button", null, C.submit);
    submit.type = "submit";
    const close = button("find-close", "×", () => toggle());
    close.setAttribute("aria-label", C.close);
    const glass = link.querySelector("svg")?.cloneNode(true);
    if (glass) line.append(glass);
    line.append(input, submit);
    const facets = el("div", "find-facets");
    facets.setAttribute("role", "group");
    facets.setAttribute("aria-label", C.filters);
    for (const key of keys) {
      const label = el("label", "find-filter");
      const select = el("select");
      select.name = key;
      select.setAttribute("aria-label", C.h[key]);
      label.append(select);
      facets.append(label);
    }
    form.append(line, facets);
    wrap.append(form, close);
    strip.append(wrap);
    link.closest(".sh").after(strip);
    link.setAttribute("aria-expanded", "false");
    link.setAttribute("aria-controls", strip.id);
  }

  // Results take their own space between the search area and the page content.
  const panel = el("section", "wrap find-output");
  panel.id = "find-results";
  panel.hidden = true;
  panel.setAttribute("aria-label", C.title);
  (strip || home.closest(".help")).after(panel);
  const status = el("div", "find-meta");
  const message = el("h2");
  message.setAttribute("aria-live", "polite");
  message.setAttribute("aria-atomic", "true");
  const reset = button("find-reset", C.clear, () => {
    for (const select of Object.values(selects)) select.value = "";
    input.focus({ preventScroll: true });
    update(0);
  });
  const list = el("div", "find-list");
  const all = el("a", "find-all", C.view);
  status.append(message, reset, all);
  panel.append(status, list);
  input.setAttribute("aria-controls", panel.id);

  let timer, controller, seq = 0, composing = false, counted = "";
  const selects = {};
  const defaults = {
    type: Object.keys(C.types), lang: Object.keys(C.langs), entity: Object.keys(C.topics), year: C.years,
  };
  for (const key of keys) {
    const select = selects[key] = form.elements.namedItem(key);
    select.addEventListener("change", () => update(0));
  }
  function options(counts) {
    for (const key of keys) {
      const select = selects[key], current = select.value;
      const data = counts?.[key];
      const choices = data ? Object.keys(data).filter(v => patterns[key].test(v) && data[v] > 0)
        .sort((a, b) => key === "year" ? b.localeCompare(a) : data[b] - data[a]) : [...defaults[key]];
      if (current && !choices.includes(current)) choices.unshift(current);
      select.replaceChildren(new Option(C.h[key], ""));
      for (const value of choices) {
        const n = data?.[value];
        const suffix = Number.isInteger(n) ? " (" + n.toLocaleString(C.lang) + ")" : "";
        select.add(new Option(name(key, value) + suffix, value));
      }
      select.disabled = !choices.length;
      select.value = current;
      select.title = C.h[key] + (current ? " · " + name(key, current) : "");
    }
  }
  function cancel() {
    seq++;
    clearTimeout(timer);
    controller?.abort();
    controller = null;
  }
  function update(delay = 320) {
    cancel();
    const id = seq;
    const dest = new URL(page);
    const q = input.value.trim().slice(0, 100);
    dest.search = "";
    dest.searchParams.set("q", q);
    let active = false;
    for (const [key, select] of Object.entries(selects)) {
      select.parentElement.toggleAttribute("data-active", !!select.value);
      if (select.value) {
        active = true;
        dest.searchParams.set(key, select.value);
      }
    }
    reset.hidden = !active;
    const short = Array.from(q).length < 2;
    all.hidden = true;
    panel.hidden = short && !active;
    list.replaceChildren();
    list.setAttribute("aria-busy", String(!short));
    message.textContent = short ? "" : C.busy;
    if (short) {
      options();
      return;
    }
    all.href = dest.href;
    const params = dest.searchParams;
    params.set("pref", C.lang);
    params.set("size", "5");
    params.set("faceted", "1");
    timer = setTimeout(async () => {
      const request = controller = new AbortController();
      const timeout = setTimeout(() => request.abort(), 12000);
      try {
        const response = await fetch(api + "/api/search?" + params, {
          credentials: "omit", referrerPolicy: "no-referrer", signal: request.signal,
        });
        if (!response.ok) throw new Error("search");
        const data = await response.json();
        if (id !== seq) return;
        if (!Array.isArray(data.results) || !Number.isInteger(data.total)) throw new Error("results");
        const hits = data.results.slice(0, 5).map(row => result(row, page.origin)).filter(Boolean);
        // Opening a result confirms the search. Keystrokes, filter changes and
        // previews never increment demand. The full page counts its own visits.
        function confirm(event) {
          if (!event.isTrusted || event.button > 1 || id !== seq || counted === q) return;
          counted = q;
          const confirmed = new URLSearchParams(params);
          confirmed.set("c", "1");
          fetch(api + "/api/search?" + confirmed, {
            credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
          }).catch(() => {});
        }
        for (const hit of hits) {
          hit.addEventListener("click", confirm);
          hit.addEventListener("auxclick", confirm);
        }
        options(data.facets || {});
        message.textContent = hits.length ? C.count.replace("{n}", data.total.toLocaleString(C.lang)) : C.none;
        list.replaceChildren(...hits);
        all.hidden = !hits.length;
      } catch {
        if (id !== seq) return;
        message.textContent = C.err;
        list.replaceChildren(button("find-retry", "↻ " + C.submit, () => {
          input.focus({ preventScroll: true });
          update(0);
        }));
      } finally {
        clearTimeout(timeout);
        if (id === seq) list.setAttribute("aria-busy", "false");
      }
    }, delay);
  }
  function toggle() {
    if (!strip) return;
    strip.hidden = !strip.hidden;
    link.setAttribute("aria-expanded", String(!strip.hidden));
    if (strip.hidden) {
      cancel();
      panel.hidden = true;
      link.focus();
    } else {
      input.focus();
      update(0);
    }
  }
  function navigate(event) {
    if (event.isComposing || composing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      if (strip) toggle();
      else {
        cancel();
        panel.hidden = true;
        input.focus();
      }
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (event.target !== input && !event.target.matches(".find-hit")) return;
    if (panel.hidden) return;
    const hits = [...list.querySelectorAll(".find-hit")];
    if (!hits.length) return;
    event.preventDefault();
    const pos = hits.indexOf(event.target);
    const next = event.key === "ArrowDown" ? hits[pos + 1] : pos < 0 ? hits.at(-1) : hits[pos - 1];
    (next || input).focus();
  }
  input.addEventListener("compositionstart", () => { composing = true; cancel(); });
  input.addEventListener("compositionend", () => { composing = false; update(); });
  input.addEventListener("input", event => { if (!composing && !event.isComposing) update(); });
  form.addEventListener("formdata", event => {
    for (const key of keys) if (!event.formData.get(key)) event.formData.delete(key);
  });
  form.addEventListener("submit", cancel);
  (strip || form).addEventListener("keydown", navigate);
  panel.addEventListener("keydown", navigate);
  if (strip) options();
  else if (input.value || Object.values(selects).some(select => select.value)) update();
  return { toggle };
}
