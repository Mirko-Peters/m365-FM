#!/usr/bin/env python3
"""Comparable organic windows from existing exports. Never combine AI exposures with visits."""
from collections import Counter
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit
import argparse
import json
import math
import re

ROOT = Path(__file__).resolve().parents[1]
AI_FILE = ROOT / "data/stats/ai_performance.json"
GUIDES = ROOT / "data/guide_answers.json"
TOPICS = {"home": "Startseite", "entra-id": "Entra ID", "teams": "Teams", "sharepoint": "SharePoint",
          "onedrive": "OneDrive", "copilot": "Copilot"}
ASSISTANTS = {"chatgpt", "copilot", "gemini", "perplexity", "claude"}
DAY = timedelta(days=1)


def load(path):
    return json.loads(path.read_bytes()) if path.exists() else {}


def focus_filter():
    """Keep the Console query separate from the top pages, which omit small guides."""
    slugs = [s for s in load(GUIDES) if re.fullmatch(r"[a-z0-9-]+", s)]
    topics = "|".join(t for t in TOPICS if t != "home")
    group = "(entity/(" + topics + ")/|community/u/mirko-p/blog/(" + "|".join(slugs) + ")/)?"
    return r"^https://(www\.)?m365\.fm/(de/)?" + group + "$"


def focus(rows):
    """Roll up only the two home pages, five hubs and reviewed EN/DE guides."""
    guides = load(GUIDES)
    pattern = re.compile(focus_filter())
    counts = {}
    for row in rows:
        page = row.get("page") or ""
        if not pattern.fullmatch(page):
            continue
        path = urlsplit(page).path
        lang = "de" if path.startswith("/de/") else "en"
        slug = path.rstrip("/").rsplit("/", 1)[-1]
        topic = "home" if path in ("/", "/de/") else guides[slug]["topic"] if "/blog/" in path else slug
        key = topic + "/" + lang
        values = counts.setdefault(key, {"clicks": 0, "impressions": 0})
        for field in values:
            values[field] += int(row.get(field) or 0)
    return counts


def focus_report(gsc, bing):
    sources = [("Google", gsc.get("focus")), ("Bing", bing.get("focus"))]
    if not any(data and data.get("current") for _, data in sources):
        return []
    lines = ["", "## Klicks auf die überarbeiteten Seiten", "",
             "Je Thema zählen die Themenseite und die redaktionell überarbeiteten Artikel. "
             "Ein Strich bedeutet, dass der Export keinen entsprechenden Wert enthält.", "",
             "| Suche | Thema | Sprache | Vorher | Aktuell | Änderung | Impressionen | CTR |",
             "|---|---|---|---:|---:|---:|---:|---:|"]
    periods = []
    for name, data in sources:
        if not data or not data.get("current"):
            continue
        periods.append(f"{name} ab {data['start']} gegenüber den 28 Tagen ab {data['previous_start']}")
        for topic, label in TOPICS.items():
            for lang in ("de", "en"):
                key = topic + "/" + lang
                old = data["previous"].get(key, {}).get("clicks")
                now = data["current"].get(key, {})
                clicks, imps = now.get("clicks"), now.get("impressions")
                if old is None and clicks is None:
                    continue
                diff = delta(old, clicks) if old is not None and clicks is not None else "–"
                ctr = f"{100 * clicks / imps:.2f} %".replace(".", ",") if imps else "–"
                values = [name, label, lang.upper(), old, clicks, diff, imps, ctr]
                lines.append("| " + " | ".join("–" if v is None else str(v) for v in values) + " |")
    lines += ["", " · ".join(periods) + ". Die Seitenübersicht verwendet die jüngsten 28 Tage im Export."]
    return lines


def delta(old, new):
    return f"{(new / old - 1) * 100:+.1f} %".replace(".", ",") if old else "ohne Vergleichswert"


def windows(series, end, launch=None, weeks=False):
    """Use only complete periods. A missing day is not an observed zero."""
    days = 7 if weeks else 1
    count = 28 // days
    if weeks:
        end -= (end.weekday() + 1) * DAY if end.weekday() != 6 else 0 * DAY
    start = end - 27 * DAY
    previous = start - 28 * DAY
    if launch:
        if start < launch:
            return None
        previous = launch - 28 * DAY
        if weeks:
            previous -= previous.weekday() * DAY
    rows = {date.fromisoformat(row[0]): int(row[1]) for row in series}
    def total(first):
        values = [rows.get(first + days * n * DAY) for n in range(count)]
        return sum(values) if None not in values else None
    old, new = total(previous), total(start)
    if old is None or new is None:
        return None
    return previous, start, old, new


def ai_visits(logs):
    """Input is the existing Workers Logs JSONL export. Only service names survive."""
    result = Counter()
    for line in logs:
        try:
            row = json.loads(line)
            for _ in range(3):
                if not isinstance(row, dict) or "message" not in row:
                    break
                row = row["message"]
                if isinstance(row, str):
                    row = json.loads(row)
            if (isinstance(row, dict) and row.get("m") in ("r2page", "page") and row.get("st") == 200 and
                    row.get("ai") in ASSISTANTS):
                result[row["ai"]] += 1
        except (TypeError, ValueError):
            continue
    return result


def p95(seconds):
    latencies = sorted(s for s in seconds if isinstance(s, (float, int)) and math.isfinite(s) and s >= 0)
    return latencies[math.ceil(.95 * len(latencies)) - 1] if latencies else None


def report(gsc, bing, ai, launch=None, logs=None, latencies=()):
    lines = ["# Organische Suche und KI", "",
             "Jeder Vergleich umfasst zwei vollständige Zeiträume von 28 Tagen. Eine fehlende Messung bleibt offen.", "",
             "| Messung | Vergleich ab | Aktuell ab | Vorher | Aktuell | Änderung |",
             "|---|---|---|---:|---:|---:|"]
    def add(label, comparison):
        if not comparison:
            lines.append(f"| {label} | – | – | – | offen | – |")
            return
        before, now, old, current = comparison
        lines.append(f"| {label} | {before} | {now} | {old} | {current} | {delta(old, current)} |")
    # Use the same days for Google and Bing when both exports are complete.
    dates = [max(row[0] for row in source["daily"]) for source in (gsc, bing) if source.get("daily")]
    end = date.fromisoformat(min(dates)) if dates else None
    if launch and end:
        end = min(end, launch + 89 * DAY)
    total = []
    for label, src in (("Google Search Console · Webklicks", gsc), ("Bing Webmaster Tools · Webklicks", bing)):
        comparison = windows(src.get("daily", []), end, launch) if end else None
        add(label, comparison)
        if comparison:
            total.append(comparison)
    if len(total) == 2:
        add("Suchklicks gesamt", (*total[0][:2], sum(c[2] for c in total), sum(c[3] for c in total)))
    for key, label in (("google_ai", "Google · KI-Impressionen"), ("bing_ai", "Bing · KI-Zitate")):
        src = ai.get(key, {})
        until = src.get("period", {}).get("to")
        current = date.fromisoformat(until) if until else None
        if launch and current:
            current = min(current, launch + 89 * DAY)
        add(label, windows(src.get("weekly", []), current, launch, weeks=True) if current else None)
    if launch:
        lines.extend(["", f"Start am {launch}. Ziel bis Tag 90 sind 25 % mehr Suchklicks gegenüber den 28 Tagen vor dem Start."])
    else:
        lines.extend(["", "Ohne bestätigten Starttermin beziehen sich die Werte auf die beiden letzten vollständigen Zeiträume."])
    lines.extend(focus_report(gsc, bing))
    lines.extend(["", "## Aufrufe über KI-Assistenten", ""])
    if logs is None:
        lines.append("Es liegt kein Export der Website-Aufrufe vor.")
    else:
        counted = ai_visits(logs)
        lines.extend([f"- {name} · {counted[name]}" for name in sorted(ASSISTANTS)])
    lines.extend(["", "Gezählt werden zuordenbare Einstiegsaufrufe im gelieferten Protokoll. Ein Aufruf entspricht keiner eindeutigen Person. "
                  "Apps können die Herkunft unterdrücken. Allgemeine Suchergebnisse lassen keinen sicheren Rückschluss auf KI-Nutzung zu.",
                  "", "## Zeit bis zur Veröffentlichung", ""])
    delay = p95(latencies)
    lines.append(f"95. Perzentil von {len(latencies)} gemessenen Freigabepaketen bis zum Versionswechsel in R2 · "
                 f"{delay:.0f} Sekunden. Ziel ≤ 300 Sekunden. Die Messung beginnt beim letzten gebündelten Warteschlangeneintrag. "
                 "Reine Git-Änderungen und die anschließende Verteilung an Besucher sind nicht erfasst."
                 if delay is not None else "Für das 95. Perzentil liegen noch keine Laufzeiten vor.")
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("directory", type=Path, help="Local team-analytics export")
    cli.add_argument("--launch", type=date.fromisoformat)
    cli.add_argument("--logs", type=Path, help="Site Worker JSONL")
    cli.add_argument("--latencies", type=Path, help="Release timings, JSON list of seconds")
    args = cli.parse_args()
    file = args.directory / "ai_performance.json"
    print(report(load(args.directory / "gsc.json"), load(args.directory / "bing.json"), load(file if file.is_file() else AI_FILE),
                 args.launch, args.logs.read_text().splitlines() if args.logs else None, load(args.latencies) if args.latencies else []))
