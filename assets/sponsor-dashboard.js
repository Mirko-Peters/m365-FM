(function () {
  var C = window.M365SP, root = document.getElementById("sdb");
  if (!C || !root) return;
  var Q = C.copy, metricKeys = ["people_reached", "podcast_plays", "video_views", "page_views", "link_clicks", "project_requests", "ai_citations", "search_impressions"];
  var sourceCatalog = [
    ["source_reach", "people_reached", "source_desc_reach", "daily", "people_reached", "setup"],
    ["source_spreaker", "podcast_plays", "source_desc_spreaker", "daily", "spreaker", "setup"],
    ["source_youtube", "video_views", "source_desc_youtube", "daily", "youtube", "setup"],
    ["source_cloudflare_rum", "page_views", "source_desc_cloudflare_rum", "daily", "cloudflare_rum", "setup"],
    ["source_cloudflare", "page_views", "source_desc_cloudflare", "daily", "cloudflare", "setup"],
    ["source_counter", "link_clicks", "source_desc_counter", "live", "sponsor_links", "setup"],
    ["source_gsc", "search_impressions", "source_desc_gsc", "daily", "gsc", "setup"],
    ["source_bing_webmaster", "search_impressions", "source_desc_bing_webmaster", "daily", "bing_webmaster", "setup"],
    ["source_bing", "ai_citations", "source_desc_bing", "monthly", "bing_ai", "source_manual"],
    ["source_press", "page_views", "source_desc_press", "daily", "press_ranger", "setup"],
    ["source_directory", "project_requests", "source_desc_directory", "live", "project_requests", "build"],
    ["source_app", "podcast_plays", "source_desc_app", "live", "app", "later"]
  ];
  function node(tag, attrs, children) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (child) {
      if (child != null) e.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return e;
  }
  function api(path, options) {
    options = options || {};
    options.credentials = "include";
    options.headers = Object.assign(/^(GET)?$/i.test(options.method || "") ? {} : { "x-requested-with": "m365" }, options.headers || {});   // nur schreibend: GET ohne CORS-Preflight
    if (options.body) {
      options.headers["content-type"] = "application/json";
      options.body = JSON.stringify(options.body);
    }
    return fetch(C.api + path, options).then(function (response) {
      return response.json().then(function (json) { return { status: response.status, json: json }; });
    });
  }
  function text(key) { return Q[key] || key; }
  function metricLabel(key) {
    return text(({ people_reached: "people_reached", podcast_plays: "podcast_plays", video_views: "video_views",
      page_views: "page_views", link_clicks: "link_clicks", project_requests: "project_requests",
      ai_citations: "ai_citations", search_impressions: "search_impressions", gsc_impressions: "search_impressions",
      gsc_clicks: "clicks", bing_impressions: "impressions", bing_clicks: "clicks", press_views: "views",
      video_watch_minutes: "video_watch_minutes", video_retention: "video_retention", ai_visibility: "ai_visibility",
      impressions: "impressions", clicks: "clicks", attendees: "attendees" })[key] || key);
  }
  function sourceLabel(source) {
    return text(({
      "Cross-channel estimate": "source_reach", "Spreaker API": "source_spreaker", "YouTube Analytics API": "source_youtube",
      "Cloudflare Analytics": "source_cloudflare", "Cloudflare Web Analytics": "source_cloudflare_rum", "M365.FM-Linkzähler": "source_counter", "M365.FM lead form": "source_leads",
      "D1-Projektanfragen (#232)": "source_directory", "Bing AI Performance": "source_bing",
      "Google Search Console": "source_gsc", "Bing Webmaster API": "source_bing_webmaster",
      "Press Ranger": "source_press", "bing_ai": "source_bing", "press_portal": "source_press",
      spreaker: "source_spreaker", youtube: "source_youtube", cloudflare: "source_cloudflare", cloudflare_rum: "source_cloudflare_rum",
      gsc: "source_gsc", bing_webmaster: "source_bing_webmaster",
      press_ranger: "source_press", sponsor_links: "source_counter"
    })[source] || source || "source_no_data");
  }
  // Quelle einer Summe: nur wenn alle Werte aus derselben Quelle stammen (z. B. nur Web Analytics); gemischt mit der
  // ungefilterten Zonen-Statistik gilt deren Kennzeichnung, damit nichts als gefiltert erscheint, was es nicht ist.
  function commonSource(records, fallback) {
    var sources = records.map(function (record) { return record.source; }).filter(Boolean);
    if (!sources.length) return fallback;
    if (sources.every(function (source) { return source === sources[0]; })) return sources[0];
    return sources.indexOf("cloudflare") >= 0 ? "cloudflare" : fallback;
  }
  function formatDate(value) {
    if (!value) return text("unavailable");
    var date = new Date(value.slice(0, 10) + "T00:00:00Z");
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(C.lang).format(date);
  }
  // Status Stand heute (Worker sponsorPhase): laeuft, Karenzzeit bis TT.MM.JJJJ (end + 182 Tage), danach beendet - die Zahlen bleiben sichtbar.
  // Event-Partner (bestaetigt/offen) und alte Antworten ohne grace_end behalten die bisherige Beschriftung.
  function statusText(item) {
    if (item.status === "upcoming") return text("upcoming");
    if (item.status === "grace" && item.grace_end) {
      var day = new Date(item.grace_end + "T00:00:00Z");
      return text("grace_until") + " " + (Number.isNaN(day.getTime()) ? item.grace_end :
        new Intl.DateTimeFormat(C.lang, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }).format(day));
    }
    if (item.status === "ended") return text("ended_visible");
    if (item.status === "active" && item.type !== "event_partner") return text("running");
    return text(item.start ? "active" : "planned");
  }
  function csvCell(value) {
    var text = String(value == null ? "" : value);
    if (/^[\s]*[=+\-@]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""').replace(/[\r\n]+/g, " ") + '"';
  }
  function allPlacements(org) {
    return (org.placements || []).map(function (placement) {
      return Object.assign({}, placement, {
        manual: (org.manual || []).filter(function (metric) { return metric.placement_id === placement.id; })
      });
    }).concat((org.event_partners || []).map(function (event) {
      return Object.assign({ type: "event_partner", manual: [], metrics: [], clicks: [] }, event);
    }));
  }
  var currentPeriod = null, currentOrgs = [], currentCompanies = [], currentAdmin = false;
  // Eigene Herkunft: nur Pfad und Abfrage. Liegt das Ziel woanders (PARTNER_BASE gesetzt, Seite noch auf www.m365.fm), die volle Adresse, sonst entstuenden tote Links wie www.m365.fm/placement/.
  function linkTo(url) {
    return url.origin === location.origin ? url.pathname + url.search : url.href;
  }
  function detailUrl(org, placement) {
    var url = new URL(C.urls.placement, location.origin);
    url.searchParams.set("org", org.handle);
    url.searchParams.set("placement", placement.id || placement.ref || "");
    if (currentPeriod) {
      url.searchParams.set("from", currentPeriod.from);
      url.searchParams.set("to", currentPeriod.to);
    }
    return linkTo(url);
  }
  function nav(admin) {
    var links = [["overview", "dashboard"], ["placement", "placement_view"], ["report", "report_view"]];
    if (admin) links.push(["sources", "sources_view"]);
    return node("nav", { class: "sdb-nav", "aria-label": text("dashboard") }, links.map(function (entry) {
      var url = new URL(C.urls[entry[0]], location.origin);
      var selected = currentOrgs.length === 1 ? currentOrgs[0].handle : new URLSearchParams(location.search).get("org");
      if (selected) url.searchParams.set("org", selected);
      return node("a", { class: "btn", href: linkTo(url), text: text(entry[1]) });
    }));
  }
  function metricValue(value) {
    return value == null ? text("unavailable") : typeof value === "number" ? new Intl.NumberFormat(C.lang).format(value) : value;
  }
  function kindLabel(kind) { return text(kind === "estimated" ? "estimated" : kind === "manual" ? "manual" : "measured"); }
  function sourceLine(metric) {
    var lines = [
      node("span", {}, [text("source") + ": ", sourceLabel(metric.source)]),
      node("span", {}, [text("type") + ": ", node("b", { class: "sdb-badge sdb-kind-" + metric.kind, text: kindLabel(metric.kind) })])
    ];
    if (metric.value != null && metric.as_of) lines.push(node("span", {}, [text("as_of") + ": ", formatDate(metric.as_of)]));
    return node("p", { class: "sdb-source" }, lines);
  }
  function metricCard(metric, label) {
    var children = [
      node("h3", { text: label }),
      node("strong", { text: metricValue(metric.value) }),
      sourceLine(metric)
    ];
    if (metric.key === "people_reached" && metric.value == null) children.push(node("p", { class: "mut", text: text("method_follows") }));
    return node("article", { class: "tile sdb-card" }, children);
  }
  function metricsFor(org) {
    var records = Object.create(null);
    (org.metrics || []).forEach(function (metric) { if (metric && metric.key) records[metric.key] = metric; });
    return metricKeys.map(function (key) {
      return records[key] || { key: key, value: null, source: sourceFor(key), kind: kindFor(key), as_of: null };
    });
  }
  function sourceFor(key) {
    return ({
      people_reached: text("source_reach"), podcast_plays: text("source_spreaker"), video_views: text("source_youtube"),
      page_views: text("source_cloudflare"), link_clicks: text("source_counter"), project_requests: text("source_directory"),
      ai_citations: text("source_bing"), search_impressions: text("source_gsc")
    })[key] || text("source_no_data");
  }
  function kindFor(key) { return key === "people_reached" ? "estimated" : key === "ai_citations" ? "manual" : "measured"; }
  function weeklyChart(org) {
    var today = new Date((currentPeriod && currentPeriod.to || C.today) + "T00:00:00Z");
    var monday = new Date(today);
    monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
    monday.setUTCDate(monday.getUTCDate() - 7 * 7);
    var weeks = [];
    for (var i = 0; i < 8; i++) {
      var start = new Date(monday);
      start.setUTCDate(start.getUTCDate() + i * 7);
      weeks.push({ day: start.toISOString().slice(0, 10), podcast: 0, video: 0, website: 0 });
    }
    var byWeek = Object.create(null);
    (org.weekly || []).forEach(function (week) { byWeek[week.week] = week; });
    weeks.forEach(function (week) {
      var source = byWeek[week.day];
      if (source) {
        week.podcast = Number(source.podcast) || 0;
        week.video = Number(source.video) || 0;
        week.website = Number(source.website) || 0;
      }
    });
    var hasValues = (org.weekly || []).length > 0;
    if (!hasValues) return node("div", { class: "sdb-chart", role: "img", "aria-label": text("weekly_no_data") },
      [node("p", { class: "mut", text: text("weekly_no_data") })]);
    var max = Math.max.apply(null, weeks.map(function (week) { return week.podcast + week.video + week.website; })) || 1;
    var bars = node("div", { class: "sdb-bars", role: "img" });
    bars.setAttribute("aria-label", text("reach_week") + ": " + weeks.map(function (week) {
      return formatDate(week.day) + " " + [text("podcast"), metricValue(week.podcast), text("video_tab"), metricValue(week.video),
        text("website_tab"), metricValue(week.website)].join(" ");
    }).join("; "));
    weeks.forEach(function (week) {
      var bar = node("div", { class: "sdb-bar-group", "aria-hidden": "true" });
      [["podcast", week.podcast], ["video", week.video], ["website", week.website]].forEach(function (entry) {
        if (!entry[1]) return;
        bar.appendChild(node("span", { class: "sdb-bar sdb-bar-" + entry[0],
          style: "--bar-height:" + Math.max(2, entry[1] / max * 100) + "%" }));
      });
      bar.appendChild(node("small", { text: formatDate(week.day) }));
      bars.appendChild(bar);
    });
    var table = node("table", { class: "sr-only" }, [
      node("caption", { text: text("reach_week") }),
      node("thead", {}, [node("tr", {}, ["week", "podcast", "video_tab", "website_tab"].map(function (key) {
        return node("th", { scope: "col", text: text(key) });
      }))]),
      node("tbody", {}, weeks.map(function (week) {
        return node("tr", {}, [week.day, week.podcast, week.video, week.website].map(function (value) {
          return node("td", { text: value });
        }));
      }))
    ]);
    return node("div", { class: "sdb-chart" }, [bars, node("p", { class: "sdb-legend", text:
      text("podcast") + " · " + text("video_tab") + " · " + text("website_tab") }), table]);
  }
  function exportCsv(orgs) {
    var rows = [[text("company"), text("placement"), text("metric"), text("value"), text("source"), text("type"), text("as_of"), text("period"), text("link")]];
    var period = currentPeriod ? currentPeriod.from + " – " + currentPeriod.to : "";
    orgs.forEach(function (org) {
      metricsFor(org).forEach(function (metric) {
        if (metric.value != null) rows.push([org.name, text("company_total"), metricLabel(metric.key), metric.value,
          sourceLabel(metric.source), kindLabel(metric.kind), metric.as_of, period, ""]);
      });
      if (org.click_quality && (org.click_quality.as_of || org.click_quality.real || org.click_quality.filtered)) {
        rows.push([org.name, text("company_total"), text("clicks_real"), org.click_quality.real, text("source_counter"), kindLabel("measured"), org.click_quality.as_of, period, ""]);
        rows.push([org.name, text("company_total"), text("clicks_filtered"), org.click_quality.filtered, text("source_counter"), kindLabel("estimated"), org.click_quality.as_of, period, ""]);
      }
      (org.queries || []).forEach(function (query) {
        rows.push([org.name, query.query + " · " + query.page, text("search_impressions"), query.impressions, text("source_gsc"), kindLabel("measured"), query.as_of, period, ""]);
        rows.push([org.name, query.query + " · " + query.page, text("position"), query.position, text("source_gsc"), kindLabel("measured"), query.as_of, period, ""]);
      });
      allPlacements(org).forEach(function (placement) {
        var link = placement.refs && placement.refs.press_release || "";
        (placement.metrics || []).forEach(function (metric) {
          rows.push([org.name, placement.title, metricLabel(metric.metric), metric.value, sourceLabel(metric.source),
            kindLabel(metric.kind), metric.day, period, link]);
        });
        (placement.clicks || []).forEach(function (click) {
          rows.push([org.name, placement.title + " · " + click.surface + " · " + (click.country || "XX"), metricLabel("link_clicks"), click.clicks,
            text("source_counter"), kindLabel("measured"), click.as_of, period, ""]);
          if (click.clicks_filtered) rows.push([org.name, placement.title + " · " + click.surface + " · " + (click.country || "XX"), text("clicks_filtered"), click.clicks_filtered,
            text("source_counter"), kindLabel("estimated"), click.as_of, period, ""]);
        });
        placement.manual.forEach(function (manual) {
          rows.push([org.name, placement.title, metricLabel(manual.metric), manual.value, sourceLabel(manual.source),
            kindLabel("manual"), manual.as_of, manual.period, manual.link]);
        });
      });
    });
    var content = "\ufeff" + rows.map(function (row) { return row.map(csvCell).join(","); }).join("\r\n");
    var link = node("a", { href: URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" })), download: "sponsorships.csv" });
    link.click();
    URL.revokeObjectURL(link.href);
  }
  function login() {
    root.textContent = "";
    root.appendChild(node("p", { class: "mut", text: text("login") }));
    fetch(C.api + "/api/providers").then(function (r) { return r.json(); }).then(function (data) {
      var actions = node("div", { class: "sdb-actions" });
      (data.providers || []).forEach(function (provider) {
        var link = new URL("/auth/login/" + provider, C.api);
        link.searchParams.set("return", location.href);
        actions.appendChild(node("a", { class: "btn", href: link.href, text: text("signin") + " · " + (provider === "apple" ? "Apple" : provider) }));
      });
      if (!actions.childNodes.length) {
        actions.appendChild(node("a", { class: "btn", href: C.base + "/" + (C.lang === "en" ? "" : C.lang + "/") + "community/", text: text("signin") }));
      }
      root.appendChild(actions);
    }).catch(function () {});
  }
  function header(orgs, admin) {
    root.textContent = "";
    root.appendChild(nav(admin));
    var company = orgs.length === 1 ? orgs[0].name : "";
    var companies = admin && currentCompanies.length ? currentCompanies : orgs;
    if (admin && companies.length > 1) {
      var selected = orgs.length === 1 ? orgs[0].handle : new URLSearchParams(location.search).get("org") || companies[0].handle;
      var select = node("select", { "aria-label": text("company") });
      companies.forEach(function (org) { select.appendChild(node("option", { value: org.handle, text: org.name })); });
      select.value = selected;
      select.addEventListener("change", function () { loadDashboard(select.value, currentPreset); });
      root.appendChild(node("label", { class: "sdb-company" }, [text("company") + " · ", select, " · Sponsor"]));
    } else if (company) root.appendChild(node("p", { class: "kicker", text: company + " · Sponsor" }));
  }
  function rangeFor(period, org) {
    var today = C.today || new Date().toISOString().slice(0, 10);
    if (period === "year") return [today.slice(0, 4) + "-01-01", today];
    if (period === "campaign") {
      var placements = (org.placements || []).filter(function (item) { return item.start || item.end; });
      var starts = placements.map(function (item) { return item.start; }).filter(Boolean).sort();
      var ends = placements.map(function (item) { return item.end; }).filter(Boolean).sort();
      var last = ends[ends.length - 1];   // Zahlen laufen nach dem Ende weiter ein: Kampagnenzeitraum reicht mindestens bis heute
      return [starts[0] || today, last && last > today ? last : today];
    }
    var from = new Date(today + "T00:00:00Z");
    from.setUTCDate(from.getUTCDate() - 29);
    return [from.toISOString().slice(0, 10), today];
  }
  function placementRow(org, item) {
    var channel = item.type === "event_partner" ? text("event_partner") :
      item.channel === "podcast_video" ? text("podcast") : item.channel === "website" ? text("page_banner") :
      item.channel === "press" ? text("source_press") : item.channel === "event" ? text("event_partner") : text("source_app");
    var value = item.type === "event_partner" ? "–" : text("unavailable");
    var figure = null;
    if (item.type !== "event_partner") {
      var preferred = item.channel === "website" ? ["page_views"] : item.channel === "press" ? ["gsc_impressions", "bing_impressions", "press_views"] :
        item.channel === "podcast_video" ? ["podcast_plays", "video_views"] : [];
      for (var i = 0; i < preferred.length && !figure; i++) {
        var records = (item.metrics || []).filter(function (metric) { return metric.metric === preferred[i]; });
        if (records.length) figure = { metric: preferred[i], value: records.reduce(function (sum, metric) { return sum + Number(metric.value || 0); }, 0),
          source: commonSource(records, records[0].source), kind: records[0].kind, as_of: records.reduce(function (latest, metric) { return metric.day > latest ? metric.day : latest; }, "") };
      }
      var manual = (item.manual || []).slice().sort(function (a, b) { return b.period.localeCompare(a.period); })[0];
      if (!figure && manual) figure = { metric: manual.metric, value: manual.value, source: manual.source, kind: "manual", as_of: manual.as_of };
      if (figure) value = metricValue(figure.value);
    }
    var key = figure ? metricLabel(figure.metric) : text("key_figure");
    var href = detailUrl(org, item);
    var link = function (content) { return node("a", { href: href, class: "sdb-row-link" }, [content]); };
    var status = node("span", { class: "sdb-badge sdb-status", text: statusText(item) });
    var pressLink = item.channel === "press" && item.refs && item.refs.press_release;
    var pressAnchor = pressLink && /^https:\/\//.test(pressLink) ?
      node("a", { href: pressLink, rel: "noopener nofollow sponsored", target: "_blank", text: text("link") }) : null;
    return node("tr", {}, [
      node("td", {}, [link(node("b", { text: item.title })), pressAnchor]),
      node("td", {}, [link(channel)]),
      node("td", {}, [link(item.langs || "–")]),
      node("td", {}, [link([formatDate(item.start), formatDate(item.end)].join(" – "))]),
      node("td", {}, [link(status)]),
      node("td", {}, [link(key + ": " + value), figure ? node("div", { class: "sdb-source-inline" }, [sourceLine(figure)]) : null])
    ]);
  }
  // ---- Klicks (echt/gefiltert), Leads, Seiten je Entitaet und Beitrag, Suche und KI. Nichts wird erfunden: ohne Quelle steht "noch nicht angebunden".
  var SITE_LANGS = ["de", "es", "fr", "it", "pt", "nl", "pl", "id", "ru", "uk", "ar", "he", "ja", "ko"];
  function pagePath(dim) {   // /de/entity/x/, https://www.m365.fm/entity/x/ -> /entity/x/ (Sprachfassungen zaehlen zur selben Seite)
    var p = String(dim || "");
    try { p = new URL(p, "https://www.m365.fm").pathname; } catch (e) { /* Pfad bleibt wie geliefert */ }
    var m = /^\/([a-z]{2})(\/.*)?$/.exec(p);
    if (m && SITE_LANGS.indexOf(m[1]) >= 0) p = m[2] || "/";
    return p.replace(/\/+$/, "") + "/";
  }
  function pct(part, total) { return total > 0 ? Math.round(part / total * 1000) / 10 : null; }
  function numberCell(value) { return value == null ? "–" : new Intl.NumberFormat(C.lang).format(value); }
  function panel(title, children) { return node("section", { class: "sdb-panel" }, [node("h2", { text: title })].concat(children)); }
  function table(heads, rows, empty) {
    var body = node("tbody");
    if (!rows.length) body.appendChild(node("tr", {}, [node("td", { colspan: String(heads.length), class: "mut", text: empty })]));
    rows.forEach(function (cells) {
      body.appendChild(node("tr", {}, cells.map(function (cell) { return node("td", {}, [cell == null ? "–" : cell]); })));
    });
    return node("div", { class: "sdb-table" }, [node("table", {}, [node("thead", {}, [node("tr", {}, heads.map(function (key) {
      return node("th", { scope: "col", text: text(key) });
    }))]), body])]);
  }
  function regionName(code) {
    if (!/^[A-Z]{2}$/.test(code) || code === "XX") return text("country_unknown");
    try { return new Intl.DisplayNames([C.lang], { type: "region" }).of(code) + " (" + code + ")"; } catch (e) { return code; }
  }
  function statusBadge(connected, asOf) {
    return connected ? text("connected") + (asOf ? " · " + text("as_of") + " " + formatDate(asOf) : "") : text("not_connected_yet");
  }
  function clickSection(org) {
    var q = org.click_quality || {};
    var real = Number(q.real) || 0, filtered = Number(q.filtered) || 0, total = real + filtered;
    var has = !!q.as_of || total > 0;
    var cards = node("div", { class: "cols" }, [
      metricCard({ key: "link_clicks", value: has ? real : null, source: "M365.FM-Linkzähler", kind: "measured", as_of: q.as_of }, text("clicks_real")),
      metricCard({ key: "link_clicks", value: has ? filtered : null, source: "M365.FM-Linkzähler", kind: "estimated", as_of: q.as_of }, text("clicks_filtered")),
      metricCard({ key: "link_clicks", value: has && total > 0 ? pct(filtered, total) + " %" : null, source: "M365.FM-Linkzähler", kind: "estimated", as_of: q.as_of }, text("filtered_share"))
    ]);
    var byCountry = {}, bySurface = {};
    (org.placements || []).forEach(function (placement) {
      (placement.clicks || []).forEach(function (click) {
        [[byCountry, click.country || "XX"], [bySurface, click.surface || "other"]].forEach(function (pair) {
          var slot = pair[0][pair[1]] = pair[0][pair[1]] || { real: 0, filtered: 0 };
          slot.real += Number(click.clicks) || 0; slot.filtered += Number(click.clicks_filtered) || 0;
        });
      });
    });
    function rowsOf(map, label) {
      return Object.keys(map).sort(function (a, b) { return (map[b].real + map[b].filtered) - (map[a].real + map[a].filtered); })
        .map(function (key) { return [label(key), numberCell(map[key].real), numberCell(map[key].filtered)]; });
    }
    return panel(text("clicks_title"), [cards,
      node("p", { class: "mut", text: text("filter_note") }),
      node("h3", { text: text("country_title") }),
      table(["country", "clicks_real", "clicks_filtered"], rowsOf(byCountry, regionName), text("unavailable")),
      node("h3", { text: text("surface_title") }),
      table(["surface", "clicks_real", "clicks_filtered"], rowsOf(bySurface, function (key) { return key; }), text("unavailable")),
      node("p", { class: "mut", text: text("country_note") })]);
  }
  function leadsSection(org) {
    var ads = org.ads || [], leads = ads.reduce(function (sum, ad) { return sum + (Number(ad.leads) || 0); }, 0);
    var has = ads.some(function (ad) { return ad.product === "lead_form"; });   // nur wenn ein Lead-Formular gebucht ist, sonst steht dort keine Null
    return panel(text("leads_title"), [
      node("div", { class: "cols" }, [metricCard({ key: "leads", value: has ? leads : null, source: "M365.FM lead form", kind: "measured", as_of: null }, text("leads_title"))]),
      node("p", { class: "mut", text: has ? text("leads_note") : text("leads_none") })]);
  }
  // Seitenzahlen je Pfad aus allen Platzierungen der Firma
  function pageFigures(org) {
    var pages = {}, sources = {};
    (org.placements || []).forEach(function (placement) {
      (placement.metrics || []).forEach(function (m) {
        var column = ({ page_views: "pv", gsc_impressions: "gi", gsc_clicks: "gc", bing_impressions: "bi", bing_clicks: "bc" })[m.metric];
        if (!column) return;
        var key = pagePath(m.dim), slot = pages[key] = pages[key] || {};
        slot[column] = (slot[column] || 0) + (Number(m.value) || 0);
        var s = sources[column] = sources[column] || { day: "" };
        if (m.day && m.day > s.day) s.day = m.day;
      });
    });
    return { pages: pages, sources: sources };
  }
  function sponsorInfo(org) {
    var info = { entities: {}, posts: {} };
    (org.placements || []).forEach(function (placement) {
      var sp = (C.sp || {})[placement.id];
      if (!sp) return;
      (sp.entities || []).forEach(function (e) { info.entities["/entity/" + e.id + "/"] = e; });
      (sp.posts || []).forEach(function (p) { info.posts[pagePath(p.path)] = p; });
    });
    return info;
  }
  function kindName(kind) { return text("kind_" + (kind || "other")); }
  function entitiesSection(org, figures, info) {
    var rows = [], seen = {};
    function add(path, name, kind) {
      var f = figures.pages[path] || {}; seen[path] = true;
      rows.push({ cells: [name, kindName(kind), numberCell(f.pv), numberCell(f.gi), numberCell(f.gc), numberCell(f.bi), numberCell(f.bc)], pv: f.pv || 0, gi: f.gi || 0 });
    }
    Object.keys(info.entities).forEach(function (path) { add(path, info.entities[path].name, info.entities[path].kind); });
    Object.keys(figures.pages).forEach(function (path) {
      if (seen[path] || info.posts[path]) return;
      var m = /^\/entity\/([a-z0-9-]+)\/$/.exec(path);
      add(path, m ? m[1] : path, m ? "entity" : /^\/show\/episodes\//.test(path) ? "episode" : "other");
    });
    rows.sort(function (a, b) { return b.pv - a.pv || b.gi - a.gi; });
    return panel(text("entities_title"), [
      table(["name", "type", "page_views", "search_impressions", "search_clicks", "bing_impressions", "bing_clicks"], rows.map(function (r) { return r.cells; }), text("unavailable")),
      node("p", { class: "mut", text: text("entities_note") })]);
  }
  function postsSection(org, figures, info) {
    var posts = Object.keys(info.posts).map(function (path) { return info.posts[path]; });
    if (!posts.length) return null;
    posts.sort(function (a, b) { return (a.nr || 0) - (b.nr || 0) || String(a.date || "").localeCompare(String(b.date || "")); });
    var rows = posts.map(function (post) {
      var f = figures.pages[pagePath(post.path)] || {}, published = post.status === "published";
      return [post.nr == null ? "" : String(post.nr), post.title, post.date ? formatDate(post.date) : "–",
        published ? text("post_published") : text("post_planned"), post.sponsored ? text("post_sponsored") : "–",
        published ? numberCell(f.pv) : "–", published ? numberCell(f.gi) : "–"];
    });
    return panel(text("posts_title"), [
      table(["post_nr", "post_title", "post_date", "status", "post_sponsored_col", "page_views", "search_impressions"], rows, text("unavailable")),
      node("p", { class: "mut", text: text("posts_note") })]);
  }
  function searchSection(org, figures) {
    var q = org.queries || [], hasGsc = !!(figures.sources.gi || figures.sources.gc), hasBing = !!(figures.sources.bi || figures.sources.bc);
    var statusRows = [
      [text("source_gsc") + " · " + text("search_pages"), statusBadge(hasGsc, hasGsc && (figures.sources.gi || figures.sources.gc).day), text("measured")],
      [text("source_gsc") + " · " + text("search_queries"), statusBadge(q.length > 0, q.length ? q.reduce(function (d, r) { return r.as_of > d ? r.as_of : d; }, "") : ""), text("measured")],
      [text("source_bing_webmaster") + " · " + text("search_pages"), statusBadge(hasBing, hasBing && (figures.sources.bi || figures.sources.bc).day), text("measured")],
      [text("source_bing_webmaster") + " · " + text("search_queries"), text("not_connected_yet"), "–"]
    ];
    var rows = q.slice(0, 50).map(function (r) {
      return [r.query, pagePath(r.page), numberCell(r.impressions), numberCell(r.clicks), r.position == null ? "–" : new Intl.NumberFormat(C.lang, { maximumFractionDigits: 1 }).format(r.position)];
    });
    return panel(text("search_title"), [
      table(["source", "status", "type"], statusRows, text("unavailable")),
      node("h3", { text: text("rankings_title") }),
      table(["search_query", "search_page", "search_impressions", "search_clicks", "position"], rows, text("not_connected_yet")),
      node("p", { class: "mut", text: text("rankings_note") })]);
  }
  function aiSection(org) {
    var own = (org.metrics || []).filter(function (m) { return m.key === "ai_citations"; })[0];
    var site = (C.siteAi || []).map(function (e) {
      return [e.label, numberCell(e.value) + " " + e.unit, e.period, kindLabel(e.kind) + " · " + (e.kind === "manual" ? text("source_manual") : e.source), e.retrieved ? formatDate(e.retrieved) : "–"];
    });
    return panel(text("ai_title"), [
      node("div", { class: "cols" }, [metricCard(own || { key: "ai_citations", value: null, source: "bing_ai", kind: "manual", as_of: null }, text("ai_citations"))]),
      own && own.value != null ? node("p", { class: "mut", text: text("ai_manual_note") }) : node("p", { class: "mut", text: text("not_connected_yet") }),
      node("h3", { text: text("ai_site_title") }),
      table(["source", "value", "period", "type", "as_of"], site, text("not_connected_yet")),
      node("p", { class: "mut", text: text("ai_site_note") })]);
  }
  function insights(org) {
    var figures = pageFigures(org), info = sponsorInfo(org);
    return [clickSection(org), leadsSection(org), entitiesSection(org, figures, info), postsSection(org, figures, info), searchSection(org, figures), aiSection(org)]
      .filter(Boolean);
  }
  function renderOverview(orgs, admin) {
    header(orgs, admin);
    var selected = currentPreset || "30";
    var controls = node("div", { class: "sdb-periods", role: "group", "aria-label": text("period") });
    [["30", "period_30"], ["campaign", "period_campaign"], ["year", "period_year"]].forEach(function (entry) {
      var button = node("button", { class: "btn" + (entry[0] === selected ? " main" : ""), type: "button",
        "aria-pressed": String(entry[0] === selected), text: text(entry[1]) });
      button.addEventListener("click", function () {
        loadDashboard(new URLSearchParams(location.search).get("org") || "", entry[0]);
      });
      controls.appendChild(button);
    });
    root.appendChild(controls);
    orgs.forEach(function (org) {
      var period = currentPeriod || (function () {
        var range = rangeFor(selected, org);
        return { from: range[0], to: range[1] };
      })();
      // Kein Filter auf das Ende: beendete Platzierungen bleiben in jedem spaeteren Zeitraum mit ihren Zahlen sichtbar (Mirko 11.11.2026)
      var items = allPlacements(org).filter(function (item) { return !item.start || item.start <= period.to; });
      var section = node("section", { class: "sdb-org" }, [node("h2", { text: org.name }), node("h3", { text: text("key_figures") })]);
      var cards = node("div", { class: "cols" });
      metricsFor(org).forEach(function (metric) { cards.appendChild(metricCard(metric, metricLabel(metric.key))); });
      section.appendChild(cards);
      insights(org).forEach(function (part) { section.appendChild(part); });
      var highlights = [];
      items.forEach(function (item) {
        (item.metrics || []).forEach(function (metric) {
          if (Number.isFinite(Number(metric.value)) && Number(metric.value) > 0) {
            highlights.push({ placement: item.title, metric: Object.assign({}, metric, {
              as_of: metric.day || (metric.fetched_at ? new Date(metric.fetched_at * 1000).toISOString().slice(0, 10) : null)
            }) });
          }
        });
      });
      highlights.sort(function (a, b) { return Number(b.metric.value) - Number(a.metric.value); });
      if (highlights.length) {
        var highlight = highlights[0];
        section.appendChild(node("section", { class: "sdb-panel" }, [
          node("h2", { text: text("highlight") }),
          node("p", { text: highlight.placement + " · " + metricLabel(highlight.metric.metric) + ": " + metricValue(highlight.metric.value) }),
          sourceLine(highlight.metric)
        ]));
      }
      section.appendChild(node("section", { class: "sdb-panel" }, [
        node("h2", { text: text("reach_week") }), weeklyChart(org)
      ]));
      var placements = node("section", { class: "sdb-panel" });
      placements.appendChild(node("h2", { text: text("placements") }));
      var list = node("div", { class: "sdb-table" });
      var table = node("table");
      table.appendChild(node("thead", {}, [node("tr", {}, ["placement", "channel", "languages", "period", "status", "key_figure"]
        .map(function (key) { return node("th", { scope: "col", text: text(key) }); }))]));
      var rows = node("tbody");
      table.appendChild(rows);
      list.appendChild(table);
      placements.appendChild(list);
      section.appendChild(placements);
      root.appendChild(section);
      if (!items.length) rows.appendChild(node("tr", {}, [node("td", { colspan: "6", class: "mut", text: text("no_placements") })]));
      items.forEach(function (item) { rows.appendChild(placementRow(org, item)); });
      if ((org.ads || []).length) {   // #281: gebuchte Werbeplaetze mit Einblendungen, Klicks, Klickrate, Leads
        var adRows = node("tbody");
        org.ads.forEach(function (ad) {
          adRows.appendChild(node("tr", {}, [ad.code + " · " + ad.product, metricValue(ad.impressions), metricValue(ad.clicks),
            ad.ctr == null ? "–" : ad.ctr + " %", metricValue(ad.leads), ad.delivered + " / " + ad.quantity,
            text(ad.status === "active" ? "active" : ad.status === "ended" ? "ended" : "pending")].map(function (value) { return node("td", { text: String(value) }); })));
        });
        section.appendChild(node("section", { class: "sdb-panel" }, [node("h2", { text: text("ads_title") }),
          node("div", { class: "sdb-table" }, [node("table", {}, [node("thead", {}, [node("tr", {}, ["placement", "ads_impressions", "clicks", "ads_ctr", "ads_leads", "ads_volume", "status"]
            .map(function (key) { return node("th", { scope: "col", text: text(key) }); }))]), adRows])]),
          node("p", { class: "mut", text: text("ads_note") })]));
      }
    });
    var actions = node("div", { class: "sdb-actions" }, [
      node("a", { class: "btn main", href: C.urls.report, text: text("report_view") }),
      node("button", { type: "button", class: "btn", text: text("csv") })
    ]);
    var reportUrl = new URL(C.urls.report, location.origin);
    if (admin && orgs.length === 1) reportUrl.searchParams.set("org", orgs[0].handle);
    actions.children[0].href = linkTo(reportUrl);
    actions.children[1].addEventListener("click", function () { exportCsv(orgs); });
    root.insertBefore(actions, root.children[1] || null);
    root.appendChild(node("section", { class: "sdb-panel" }, [
      node("h2", { text: text("how_count") }),
      node("p", { text: text("measured") + " = " + text("measured_desc") }),
      node("p", { text: text("estimated") + " = " + text("estimated_desc") }),
      node("p", { text: text("manual") + " = " + text("manual_desc") }),
      node("p", { text: text("privacy_note") })
    ]));
  }
  function renderDetail(orgs, admin) {
    header(orgs, admin);
    var params = new URLSearchParams(location.search), org = orgs.find(function (item) { return item.handle === params.get("org"); }) || orgs[0];
    if (!org) { root.appendChild(node("p", { class: "mut", text: text("no_orgs") })); return; }
    var items = allPlacements(org), placement = items.find(function (item) { return item.id === params.get("placement"); }) || items[0];
    if (!placement) { root.appendChild(node("p", { class: "mut", text: text("no_placements") })); return; }
    root.appendChild(node("nav", { class: "sdb-meta", "aria-label": text("breadcrumbs") }, [
      node("a", { href: C.urls.overview, text: text("dashboard") }), " / ",
      node("span", { "aria-current": "page", text: placement.title })
    ]));
    root.appendChild(node("p", { class: "kicker", text: statusText(placement) +
      " · " + formatDate(placement.start) + " – " + formatDate(placement.end) + " · " + (placement.langs || text("unavailable")) }));
    var title = document.getElementById("sdb-title");
    if (title) title.textContent = placement.title;
    root.appendChild(node("p", { class: "lede", text: text("detail_intro") }));
    if (placement.type === "event_partner") {
      root.appendChild(node("p", { class: "mut", text: text("unavailable") }));
      return;
    }
    var records = placement.metrics || [], clicks = placement.clicks || [], reportMonth = currentPeriod ? currentPeriod.to.slice(0, 7) : "";
    var manual = (placement.manual || []).filter(function (item) { return item.period === reportMonth; });
    var refs = placement.refs || {};
    function aggregate(metric, source, kind) {
      var selected = records.filter(function (record) { return record.metric === metric; });
      var values = selected.map(function (record) { return Number(record.value); }).filter(Number.isFinite);
      var value = values.length ? (metric === "video_retention" ? values.reduce(function (a, b) { return a + b; }, 0) / values.length :
        values.reduce(function (a, b) { return a + b; }, 0)) : null;
      var latest = selected.reduce(function (date, record) {
        return Math.max(date, Number(record.fetched_at) || 0, Date.parse((record.day || "") + "T00:00:00Z") / 1000 || 0);
      }, 0);
      return { value: value, source: commonSource(selected, source), kind: selected.length ? selected[0].kind : kind,
        as_of: latest ? new Date(latest * 1000).toISOString().slice(0, 10) : null };
    }
    function clickAggregate(surfaces) {
      var selected = clicks.filter(function (click) { return surfaces.indexOf(click.surface) >= 0; });
      return { value: selected.length ? selected.reduce(function (sum, click) { return sum + Number(click.clicks || 0); }, 0) : null,
        source: "M365.FM-Linkzähler", kind: "measured",
        as_of: selected.reduce(function (latest, click) { return click.as_of > latest ? click.as_of : latest; }, null) };
    }
    var available = {
      podcast: placement.channel === "podcast_video",
      video: placement.channel === "podcast_video" && ((refs.video_ids || []).length || records.some(function (r) { return r.metric.indexOf("video_") === 0; })),
      website: placement.channel === "website" || records.some(function (r) { return r.metric === "page_views"; }),
      search: placement.channel === "press" || records.some(function (r) { return /^gsc_|^bing_/.test(r.metric); }) || manual.some(function (r) { return r.source === "bing_ai" || r.source === "press_portal"; })
    };
    var channels = [
      ["podcast_tab", available.podcast, [["podcast_plays", "podcast_plays", "Spreaker API"],
        ["clicks", "clicks", "M365.FM-Linkzähler"]]],
      ["video_tab", available.video, [["video_views", "video_views", "YouTube Analytics API"],
        ["video_watch_minutes", "video_watch_minutes", "YouTube Analytics API"], ["video_retention", "video_retention", "YouTube Analytics API"],
        ["video_clicks", "clicks", "M365.FM-Linkzähler"]]],
      ["website_tab", available.website, [["page_views", "page_views", "Cloudflare Analytics"],
        ["logo_clicks", "clicks", "M365.FM-Linkzähler"]]],
      ["search_ai_tab", available.search, [["gsc_impressions", "search_impressions", "Google Search Console"],
        ["gsc_clicks", "clicks", "Google Search Console"], ["bing_impressions", "impressions", "Bing Webmaster API"],
        ["bing_clicks", "clicks", "Bing Webmaster API"], ["ai_citations", "ai_citations", "Bing AI Performance"],
        ["press_views", "page_views", "Press Ranger"], ["ai_visibility", "ai_visibility", "Press Ranger"]]]
    ].filter(function (tab) { return tab[1]; });
    if (!channels.length) channels = [["podcast_tab", true, [["podcast_plays", "podcast_plays", "Spreaker API"]]]];
    var active = 0, tabs = node("div", { class: "sdb-tabs", role: "tablist", "aria-label": text("channel") });
    var content = node("section", { class: "cols", role: "tabpanel", id: "sdb-detail-panel", tabindex: "0" });
    function showTab(index) {
      active = index;
      tabs.querySelectorAll('[role="tab"]').forEach(function (button, i) {
        button.setAttribute("aria-selected", String(i === active));
        button.setAttribute("tabindex", i === active ? "0" : "-1");
      });
      content.textContent = "";
      channels[active][2].forEach(function (entry) {
        var metric;
        if (entry[0] === "clicks") metric = clickAggregate(["episode"]);
        else if (entry[0] === "video_clicks") metric = clickAggregate(["video-desc"]);
        else if (entry[0] === "logo_clicks") metric = clickAggregate(["topic", "entity", "sponsor-page"]);
        else if (entry[0] === "ai_citations") {
          var citation = manual.filter(function (item) { return item.source === "bing_ai" && item.metric === "ai_citations"; });
          metric = citation.length ? { value: citation.reduce(function (sum, item) { return sum + Number(item.value); }, 0),
            source: "Bing AI Performance", kind: "manual", as_of: citation.reduce(function (latest, item) { return item.as_of > latest ? item.as_of : latest; }, null) } :
            { value: null, source: "Bing AI Performance", kind: "manual", as_of: null };
        } else metric = aggregate(entry[0], entry[2], entry[0] === "ai_visibility" ? "estimated" : "measured");
        content.appendChild(metricCard(metric, text(entry[1])));
      });
        if (channels[active][0] === "website_tab") {
          var supported = (placement.langs || "en").split(",").map(function (lang) { return lang.trim(); }).filter(Boolean);
          var pageRecords = records.filter(function (record) { return record.metric === "page_views"; });
          var totals = Object.create(null);
          pageRecords.forEach(function (record) {
            var path = String(record.dim || "");
            var lang = supported.find(function (code) { return path.indexOf("/" + code + "/") === 0; }) || "en";
            totals[lang] = (totals[lang] || 0) + Number(record.value || 0);
          });
          var observed = Object.keys(totals);
          content.appendChild(metricCard({ value: pageRecords.length ? observed.length + " of " + supported.length : null,
            source: "Cloudflare Analytics", kind: "measured",
            as_of: aggregate("page_views", "Cloudflare Analytics", "measured").as_of }, text("languages_viewed")));
          if (pageRecords.length) {
            var maxLang = Math.max.apply(null, Object.keys(totals).map(function (lang) { return totals[lang]; })) || 1;
            content.appendChild(node("div", { class: "sdb-lang-bars" }, Object.keys(totals).sort().map(function (lang) {
              return node("div", { class: "sdb-lang-row" }, [
                node("span", { text: lang.toUpperCase() }),
                node("span", { class: "sdb-lang-track", "aria-hidden": "true" }, [
                  node("span", { class: "sdb-lang-bar", style: "--bar-width:" + (totals[lang] / maxLang * 100) + "%" })
                ]),
                node("b", { text: metricValue(totals[lang]) })
              ]);
            })));
          }
        }
        if (channels[active][0] === "podcast_tab") {
          var episodes = Object.create(null);
          records.filter(function (record) { return record.metric === "podcast_plays" && /^episode:/.test(record.dim || ""); }).forEach(function (record) {
            var episode = record.dim.slice(8), item = episodes[episode] || (episodes[episode] = { plays: 0, day: record.day });
            item.plays += Number(record.value) || 0;
            if (record.day > item.day) item.day = record.day;
          });
          var mentioned = Object.keys(episodes);
          content.appendChild(metricCard({ key: "episodes_with_mention", value: mentioned.length || null,
            source: "Spreaker API", kind: "measured",
            as_of: mentioned.length ? aggregate("podcast_plays", "Spreaker API", "measured").as_of : null },
          text("episodes_with_mention")));
        var rows = Object.keys(episodes).map(function (episode) {
          return node("tr", {}, [episode, formatDate(episodes[episode].day), placement.langs || "–",
            metricValue(episodes[episode].plays), "–"].map(function (value) { return node("td", { text: value }); }));
        });
        if (rows.length) content.appendChild(node("div", { class: "sdb-table" }, [node("table", {}, [
          node("thead", {}, [node("tr", {}, ["episode", "date", "languages", "podcast_plays", "clicks"].map(function (key) {
            return node("th", { scope: "col", text: text(key) });
          }))]), node("tbody", {}, rows)
        ])]));
      }
      content.appendChild(node("p", { class: "sdb-source", text: text("source_note") }));
    }
    channels.forEach(function (channel, i) {
      var button = node("button", { class: "btn", id: "sdb-tab-" + i, type: "button", role: "tab",
        "aria-controls": "sdb-detail-panel", "aria-selected": String(i === active), tabindex: i === active ? "0" : "-1", text: text(channel[0]) });
      button.addEventListener("click", function () { showTab(i); });
      tabs.appendChild(button);
    });
    tabs.addEventListener("keydown", function (event) {
      var next = event.key === "ArrowRight" ? (active + 1) % channels.length :
        event.key === "ArrowLeft" ? (active + channels.length - 1) % channels.length :
        event.key === "Home" ? 0 : event.key === "End" ? channels.length - 1 : active;
      if (next !== active) { event.preventDefault(); showTab(next); tabs.children[next].focus(); }
    });
    root.appendChild(tabs);
    root.appendChild(content);
    showTab(0);
    manual.filter(function (item) { return item.link; }).forEach(function (item) {
      root.appendChild(node("a", { href: item.link, rel: "noopener nofollow sponsored", target: "_blank", text: text("link") }));
    });
  }
  function renderReport(orgs, admin) {
    header(orgs, admin);
    var params = new URLSearchParams(location.search), org = orgs.find(function (item) { return item.handle === params.get("org"); }) || orgs[0];
    if (!org) { root.appendChild(node("p", { class: "mut", text: text("no_orgs") })); return; }
    var monthInput = node("input", { type: "month", value: params.get("month") || (currentPeriod && currentPeriod.from.slice(0, 7)) || new Date().toISOString().slice(0, 7), "aria-label": text("month") });
    monthInput.addEventListener("change", function () {
      var target = new URL(C.urls.report, location.origin);
      target.searchParams.set("org", org.handle);
      target.searchParams.set("month", monthInput.value);
      location.href = linkTo(target);
    });
    var month = /^\d{4}-(0[1-9]|1[0-2])$/.test(monthInput.value) ? monthInput.value : new Date().toISOString().slice(0, 7);
    monthInput.value = month;
    root.appendChild(node("label", {}, [text("month"), monthInput]));
    if (orgs.length > 1) {
      var orgSelect = node("select", { "aria-label": text("company") });
      orgs.forEach(function (item) { orgSelect.appendChild(node("option", { value: item.handle, text: item.name })); });
      orgSelect.value = org.handle;
      orgSelect.addEventListener("change", function () {
        var target = new URL(C.urls.report, location.origin);
        target.searchParams.set("org", orgSelect.value);
        target.searchParams.set("month", month);
        location.href = linkTo(target);
      });
      root.appendChild(node("label", {}, [text("company"), orgSelect]));
    }
    var report = node("article", { class: "sdb-report sdb-report-page" });
    report.appendChild(node("header", { class: "sdb-report-head" }, [
      node("p", { class: "brand", text: "M365.FM / " + text("report_title") }),
      node("p", {}, [org.name, " · ", new Intl.DateTimeFormat(C.lang, { month: "long", year: "numeric" }).format(new Date(month + "-01T00:00:00Z"))])
    ]));
    var reportMetrics = metricsFor(org).filter(function (metric) { return metric.key !== "people_reached" && metric.value != null; });
    var measuredSentences = reportMetrics
      .map(function (metric) { return metricLabel(metric.key) + ": " + metricValue(metric.value); });
    if (measuredSentences.length) {
      report.appendChild(node("h1", { text: text("report_sentence") }));
      report.appendChild(node("p", { class: "sdb-report-intro", text: measuredSentences.slice(0, 3).join(" · ") }));
    }
    var reportPlacementNames = (org.placements || []).map(function (placement) { return placement.title; });
    if (reportPlacementNames.length) report.appendChild(node("p", { class: "sdb-report-placement", text: reportPlacementNames.join(", ") }));
    report.appendChild(node("p", { text: text("sponsored_label") }));
    var cards = node("div", { class: "cols" });
    reportMetrics.forEach(function (metric) { cards.appendChild(metricCard(metric, metricLabel(metric.key))); });
    if (reportMetrics.length) report.appendChild(cards);
    var highlights = Object.create(null);
    (org.placements || []).forEach(function (placement) {
      (placement.metrics || []).forEach(function (metric) {
        var amount = Number(metric.value);
        if (!(amount > 0)) return;
        var summary = highlights[metric.metric] || (highlights[metric.metric] = {
          metric: Object.assign({}, metric, { value: 0 }), placement: placement.title
        });
        summary.metric.value += amount;
        if (metric.day > (summary.metric.as_of || "")) summary.metric.as_of = metric.day;
      });
    });
    var bestMetrics = Object.keys(highlights).map(function (key) { return highlights[key]; })
      .sort(function (a, b) { return Number(b.metric.value) - Number(a.metric.value); });
    if (bestMetrics.length) {
      var highlightBox = node("section", { class: "sdb-panel" }, [node("h2", { text: text("highlights") })]);
      bestMetrics.slice(0, 3).forEach(function (item) {
        highlightBox.appendChild(node("p", { text: item.placement + " · " + metricLabel(item.metric.metric) + ": " + metricValue(item.metric.value) }));
      });
      report.appendChild(highlightBox);
    }
    var next = (org.next_placements || []).filter(function (placement) {
      return placement.start && placement.start.slice(0, 7) === nextMonth(month);
    });
    if (next.length) report.appendChild(node("section", { class: "sdb-panel" }, [
      node("h2", { text: text("next_month") }),
      node("ul", {}, next.map(function (placement) { return node("li", { text: placement.title + " · " + formatDate(placement.start) }); }))
    ]));
    report.appendChild(node("section", { class: "sdb-panel" }, [
      node("h2", { text: text("how_count") }),
      node("p", { text: text("measured") + " = " + text("measured_desc") }),
      node("p", { text: text("estimated") + " = " + text("estimated_desc") }),
      node("p", { text: text("manual") + " = " + text("manual_desc") }),
      node("p", { text: text("privacy_note") }),
      node("p", { text: text("sponsored_label") })
    ]));
    var print = node("button", { class: "btn main sdb-actions", type: "button", text: text("print_report") });
    print.addEventListener("click", function () { window.print(); });
    root.appendChild(print);
    root.appendChild(report);
  }

  function nextMonth(month) {
    var date = new Date(month + "-01T00:00:00Z");
    date.setUTCMonth(date.getUTCMonth() + 1);
    return date.toISOString().slice(0, 7);
  }
  function renderSources(data, admin) {
    var orgs = data.orgs || [], placements = data.placements || [], sourceRows = data.sources || [];
    header(orgs, admin);
    if (!admin) { root.appendChild(node("p", { class: "mut", text: text("admin_only") })); return; }
    var table = node("div", { class: "sdb-table" }), rows = node("table");
    var head = node("tr", {}, ["source", "figures", "method", "frequency", "status"].map(function (key) { return node("th", { scope: "col", text: text(key) }); }));
    rows.appendChild(node("thead", {}, [head]));
    var body = node("tbody");
    var lastFetch = Object.create(null);
    sourceRows.forEach(function (source) {
      lastFetch[source.source] = Math.max(lastFetch[source.source] || 0, Number(source.fetched_at) || 0);
    });
    lastFetch.press_ranger = Math.max(lastFetch.press_ranger || 0, lastFetch.press_portal || 0);
    sourceCatalog.forEach(function (record) {
      var sourceId = record[4], fetched = lastFetch[sourceId];
      var statusKey = fetched ? "ready" : record[5];
      var status = text(statusKey) + (fetched ? " · " + formatDate(new Date(fetched * 1000).toISOString().slice(0, 10)) : "");
      var cells = [text(record[0]), text(record[1]), text(record[2]), text(record[3])];
      body.appendChild(node("tr", {}, cells.map(function (value) { return node("td", { text: value }); })
        .concat(node("td", {}, [node("span", { class: "sdb-badge sdb-source-status sdb-status-" + statusKey, text: status })]))));
    });
    rows.appendChild(body);
    table.appendChild(rows);
    root.appendChild(node("h2", { text: text("source_status") }));
    root.appendChild(table);
    var form = node("form", { class: "sdb-form" }, [
      node("h2", { text: text("enter_manual") }), node("p", { class: "mut", text: text("manual_help") })
    ]);
    var sourceSelect = node("select", { name: "source", required: "" }, [
      node("option", { value: "bing_ai", text: text("source_bing") }),
      node("option", { value: "press_portal", text: text("source_press") })
    ]);
    var placementSelect = node("select", { name: "placement_id", required: "" });
    placements.forEach(function (placement) {
      var org = orgs.find(function (item) { return item.id === placement.org_id; });
      placementSelect.appendChild(node("option", { value: placement.id, text: (org ? org.name + " · " : "") + placement.title }));
    });
    var periodInput = node("input", { name: "period", type: "month", required: "" });
    var citationsInput = node("input", { name: "ai_citations", type: "number", min: "0", step: "1" });
    var viewsInput = node("input", { name: "views", type: "number", min: "0", step: "1" });
    var clicksInput = node("input", { name: "clicks", type: "number", min: "0", step: "1" });
    var linkInput = node("input", { name: "link", type: "url", placeholder: "https://…", required: "" });
    var proofInput = node("input", { name: "proof_key", maxlength: "200", required: "" });
    function updateManualFields() {
      var bing = sourceSelect.value === "bing_ai";
      citationsInput.disabled = !bing; citationsInput.required = bing;
      viewsInput.disabled = bing; viewsInput.required = !bing;
      clicksInput.disabled = bing; clicksInput.required = !bing;
    }
    sourceSelect.addEventListener("change", updateManualFields); updateManualFields();
    [[text("source_select"), sourceSelect], [text("placement"), placementSelect], [text("month"), periodInput],
      [text("ai_citations"), citationsInput], [text("views"), viewsInput], [text("clicks"), clicksInput],
      [text("link"), linkInput], [text("proof"), proofInput]].forEach(function (entry) {
      form.appendChild(node("label", {}, [entry[0], entry[1]]));
    });
    var submit = node("button", { type: "submit", class: "btn main", text: text("save") });
    var message = node("p", { role: "status", "aria-live": "polite" });
    form.appendChild(submit); form.appendChild(message);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submit.disabled = true;
      var values = sourceSelect.value === "bing_ai" ? [{ metric: "ai_citations", value: Number(citationsInput.value) }] :
        [["views", viewsInput], ["clicks", clicksInput]].filter(function (entry) { return entry[1].value !== ""; })
          .map(function (entry) { return { metric: entry[0], value: Number(entry[1].value) }; });
      api("/api/sponsor/manual-metric", { method: "POST", body: {
        source: sourceSelect.value, placement_id: placementSelect.value, period: periodInput.value, values: values,
        link: linkInput.value, proof_key: proofInput.value
      } }).then(function (result) {
        message.textContent = result.status === 200 ? text("saved") : text("invalid");
        if (result.status === 200) form.reset();
      }).catch(function () { message.textContent = text("invalid"); }).finally(function () { submit.disabled = false; });
    });
    root.appendChild(form);
    var assignment = node("form", { class: "sdb-form" }, [
      node("h2", { text: text("assign_placement") }), node("p", { class: "mut", text: text("placement_help") })
    ]);
    var company = node("select", { name: "org_id", required: "" });
    orgs.forEach(function (org) { company.appendChild(node("option", { value: org.id, text: org.name })); });
    var placementId = node("input", { name: "id", maxlength: "64", pattern: "[a-z0-9][a-z0-9-]{1,63}", required: "" });
    var title = node("input", { name: "title", maxlength: "160", required: "" });
    var channel = node("select", { name: "channel" }, ["podcast_video", "website", "press", "event", "app"].map(function (value) {
      return node("option", { value: value, text: text(value) });
    }));
    var languages = node("input", { name: "langs", maxlength: "120", placeholder: "en,de" });
    var start = node("input", { name: "start", type: "date" });
    var end = node("input", { name: "end", type: "date" });
    var refs = node("textarea", { name: "refs", maxlength: "4000", rows: "4", placeholder: '{"video_ids":[],"mention_sec":0,"press_release":""}' });
    [[text("company"), company], [text("placement_id"), placementId], [text("placement_name"), title],
      [text("channel"), channel], [text("languages"), languages], [text("start"), start], [text("end"), end], [text("refs"), refs]]
      .forEach(function (entry) { assignment.appendChild(node("label", {}, [entry[0], entry[1]])); });
    var assignSubmit = node("button", { type: "submit", class: "btn main", text: text("save") });
    var assignStatus = node("p", { role: "status", "aria-live": "polite" });
    assignment.appendChild(assignSubmit); assignment.appendChild(assignStatus);
    assignment.addEventListener("submit", function (event) {
      event.preventDefault();
      var parsed = {};
      try { parsed = refs.value ? JSON.parse(refs.value) : {}; } catch (_) {
        assignStatus.textContent = text("invalid"); return;
      }
      assignSubmit.disabled = true;
      api("/api/sponsor/placement", { method: "POST", body: {
        org_id: Number(company.value), id: placementId.value, title: title.value,
        channel: channel.value, langs: languages.value, start: start.value || null, end: end.value || null, refs: parsed
      } }).then(function (result) {
        assignStatus.textContent = result.status === 200 ? text("saved") : text("invalid");
        if (result.status === 200) assignment.reset();
      }).catch(function () { assignStatus.textContent = text("invalid"); }).finally(function () { assignSubmit.disabled = false; });
    });
    root.appendChild(assignment);
    root.appendChild(node("aside", { class: "sdb-panel sdb-rule-box" }, [
      node("h2", { text: text("rules") }),
      node("p", { text: text("rule_aggregate") }),
      node("p", { text: text("rule_clicks") }),
      node("p", { text: text("rule_leads") }),
      node("p", { text: text("rule_source") })
    ]));
  }
  var currentPreset = "30";
  function loadDashboard(orgHandle, preset) {
    var explicitPreset = !!preset;
    var params = new URLSearchParams(location.search);
    var month = params.get("month") || (C.view === "report" ? new Date().toISOString().slice(0, 7) : null);   // Bericht ohne ?month= = laufender Monat, nicht 30 Tage
    var from, to;
    if (C.view === "report" && month && /^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      from = month + "-01";
      var end = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0));
      to = end.toISOString().slice(0, 10);
    } else if (params.get("from") && params.get("to") && !explicitPreset) {
      from = params.get("from"); to = params.get("to");
    } else if ((preset || currentPreset) === "campaign" || (preset || currentPreset) === "year") {
      var known = currentOrgs.find(function (item) { return item.handle === (orgHandle || params.get("org")); }) || currentOrgs[0];
      var range = rangeFor(preset || currentPreset, known || { placements: [] });
      from = range[0]; to = range[1];
    } else {
      var defaultRange = rangeFor("30", { placements: [] });
      from = defaultRange[0]; to = defaultRange[1];
    }
    if (preset) currentPreset = preset;
    var query = new URLSearchParams({ from: from, to: to });
    var selectedOrg = orgHandle || params.get("org");
    if (selectedOrg) query.set("org", selectedOrg);
    root.setAttribute("aria-busy", "true");
    api("/api/sponsor/dashboard?" + query.toString()).then(function (result) {
      if (result.status === 401) { login(); return; }
      if (result.status !== 200) { root.textContent = text("error"); return; }
      var orgs = result.json.orgs || [], admin = !!result.json.admin;
      currentPeriod = result.json.period;
      currentOrgs = orgs;
      currentCompanies = result.json.companies || orgs;
      currentAdmin = admin;
      if (C.view === "sources") {
        if (!admin) { header(orgs, admin); root.appendChild(node("p", { class: "mut", text: text("admin_only") })); return; }
        api("/api/sponsor/sources").then(function (data) {
          if (data.status !== 200) { root.textContent = text("admin_only"); return; }
          renderSources(data.json, true);
        }).catch(function () { root.textContent = text("error"); });
        return;
      }
      if (!orgs.length) { root.textContent = text("no_orgs"); return; }
      if (C.view === "placement") renderDetail(orgs, admin);
      else if (C.view === "report") renderReport(orgs, admin);
      else renderOverview(orgs, admin);
    }).catch(function () { root.textContent = text("error"); }).finally(function () {
      root.removeAttribute("aria-busy");
    });
  }
  var requestedPreset = new URLSearchParams(location.search).get("period");
  loadDashboard("", ["30", "campaign", "year"].indexOf(requestedPreset) >= 0 ? requestedPreset : "");
})();
