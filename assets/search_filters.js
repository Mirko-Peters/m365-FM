/* Shared between the inline preview and the full results page. The native
   selects remain the source of truth for GET, mobile, and keyboard input. */
function createSearchFilters(C, form, root, changed) {
  const keys = ["type", "lang", "entity", "year"];
  const patterns = { type: /^[a-z_]{1,30}$/, entity: /^[a-z0-9-]{1,100}$/, lang: /^[a-z]{2}$/, year: /^\d{4}$/ };
  const labels = { type: C.types, lang: C.langs, entity: C.topics };
  const fields = Object.fromEntries(keys.map(k => [k, form.elements.namedItem(k)]));
  const rail = root.querySelector(".filter-rail");
  const active = root.querySelector(".filter-active");
  const input = form.elements.namedItem("q");
  const expanded = new Set();
  const number = n => n.toLocaleString(C.lang);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const action = (cls, text, click) => {
    const b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", click);
    return b;
  };
  function name(k, v) {
    if (labels[k] && Object.hasOwn(labels[k], v)) return labels[k][v];
    return k === "entity" ? v.replace(/-/g, " ").replace(/\b\w/g, x => x.toUpperCase()) : v;
  }
  function count(n, all) {
    const showBoth = Number.isInteger(all) && all >= n && Object.keys(values()).length;
    return (showBoth ? C.narrowed.replace("{total}", number(all)) : C.count).replace("{n}", number(n));
  }
  function values() {
    return Object.fromEntries(keys.filter(k => fields[k].value).map(k => [k, fields[k].value]));
  }
  let last;
  function change(k, v) {
    // A second fast click may overtake a request. Only predict from the
    // response that produced these controls, never from earlier totals.
    const expected = !k ? last?.unfilteredTotal : v ? last?.facets?.[k]?.[v] : last?.withoutFacet?.[k];
    if (k) fields[k].value = v;
    else for (const field of Object.values(fields)) field.value = "";
    const hint = Number.isInteger(expected) ? count(expected, last.unfilteredTotal) : "";
    last = null;
    changed(values(), hint);
  }
  for (const k of keys) fields[k].addEventListener("change", () => change(k, fields[k].value));

  function choices(k, current, data) {
    const amounts = data?.facets?.[k];
    const list = data ? Object.keys(amounts || {}).filter(v => patterns[k].test(v) && amounts[v] > 0) :
      k === "year" ? [...C.years] : Object.keys(labels[k]);
    if (data) list.sort((a, b) => {
      if (k === "year") return b.localeCompare(a);
      if (k === "lang") {
        const priority = x => x === C.lang ? 2 : x === "en" ? 1 : 0;
        if (priority(a) !== priority(b)) return priority(b) - priority(a);
      }
      return amounts[b] - amounts[a] || a.localeCompare(b);
    });
    if (current && !list.includes(current)) list.unshift(current);
    const select = fields[k];
    const option = (title, value, n) => new Option(title + (Number.isInteger(n) ? " (" + number(n) + ")" : ""), value);
    select.replaceChildren(option(C.h[k], "", data?.withoutFacet?.[k]),
      ...list.map(v => option(name(k, v), v, data ? amounts?.[v] || 0 : null)));
    select.value = current;
    select.disabled = !list.length;
    select.title = C.h[k] + (current ? " · " + name(k, current) : "");
    select.parentElement.toggleAttribute("data-active", !!current);
    return list;
  }
  function group(k, list, selected, amounts) {
    const section = el("div", "filter-group");
    const line = el("div", "filter-label");
    const label = el("h3", "", C.h[k]);
    const options = el("div", "filter-options");
    label.id = root.id + "-label-" + k;
    options.id = root.id + "-options-" + k;
    options.setAttribute("role", "group");
    options.setAttribute("aria-labelledby", label.id);
    line.append(label);
    const limit = k === "type" ? 4 : 3;
    const visible = new Set(list.slice(0, limit));
    if (selected && !visible.has(selected)) {
      visible.delete(list[limit - 1]);
      visible.add(selected);
    }
    const rows = list.map(v => {
      const current = v === selected;
      const b = action("filter-choice", "", () => change(k, fields[k].value === v ? "" : v));
      b.dataset.k = k;
      b.dataset.v = v;
      b.setAttribute("aria-pressed", String(current));
      const n = amounts?.[v] || 0;
      const text = el("bdi", "", name(k, v));
      b.append(text, el("span", "filter-number", number(n)));
      b.setAttribute("aria-label", text.textContent + " · " + C.count.replace("{n}", number(n)));
      return b;
    });
    options.append(...rows);
    if (list.length > limit) {
      const more = action("filter-expand", "", () => {
        if (expanded.has(k)) expanded.delete(k);
        else expanded.add(k);
        disclose();
      });
      more.setAttribute("aria-controls", options.id);
      function disclose() {
        const open = expanded.has(k);
        more.setAttribute("aria-expanded", String(open));
        more.textContent = open ? C.fewer : C.expand.replace("{n}", number(list.length - limit));
        more.setAttribute("aria-label", C.h[k] + " · " + more.textContent);
        rows.forEach(b => { b.hidden = !open && !visible.has(b.dataset.v); });
      }
      disclose();
      line.append(more);
    }
    section.append(line, options);
    return section;
  }
  function render(data, filters = values()) {
    last = data;
    const focused = document.activeElement;
    const restore = rail.contains(focused) || active.contains(focused);
    const groups = [], chips = [];
    for (const k of keys) {
      const v = patterns[k].test(filters[k] || "") ? filters[k] : "";
      const list = choices(k, v, data);
      if (data && list.length) groups.push(group(k, list, v, data.facets?.[k]));
      if (v) {
        const chip = action("filter-chip", "", () => change(k, ""));
        chip.dataset.k = k;
        chip.dataset.v = v;
        chip.append(el("bdi", "", name(k, v)), el("span", "", "×"));
        const after = data?.withoutFacet?.[k];
        chip.title = C.h[k] + " · " + name(k, v) + " ×" +
          (Number.isInteger(after) ? " · " + C.count.replace("{n}", number(after)) : "");
        chip.setAttribute("aria-label", chip.title);
        chips.push(chip);
      }
    }
    if (chips.length) chips.push(action("find-reset", C.clear, () => change()));
    active.replaceChildren(...chips);
    rail.replaceChildren(el("h2", "filter-title", C.filters), ...groups);
    rail.hidden = !groups.length;
    form.classList.toggle("has-facets", groups.length > 0);
    rail.removeAttribute("aria-busy");
    if (restore || (form.classList.contains("has-facets") && focused?.tagName === "SELECT" && form.contains(focused))) {
      const k = focused.dataset.k || focused.name;
      const v = focused.dataset.v || focused.value;
      const sameChoice = b => b.dataset.k === k && b.dataset.v === v && !b.hidden;
      const next = [...rail.querySelectorAll(".filter-choice")].find(sameChoice);
      if (next?.getClientRects().length) next.focus({ preventScroll: true });
      else if (fields[k]?.getClientRects().length) fields[k].focus({ preventScroll: true });
      else input.focus({ preventScroll: true });
    }
  }
  function pending() {
    last = null;
    rail.setAttribute("aria-busy", "true");
  }
  function reset() {
    expanded.clear();
    render(null);
  }
  return { values, count, render, reset, pending, name };
}
