#!/usr/bin/env python3
"""Pflege der Video-Vorbereitungskurse (data/courses.json, site_courses.py, COURSES.md). Laeuft jeden Dienstag (Routine in der Projektablage).

  python3 tools/courses.py sync data/course_playlists.json [--write]

Eingabe (von Hand bzw. per Browser erzeugt, YouTube ist aus Actions/Container gesperrt):
  {"sticky": [Video-IDs der Sticky-Man-Playlist], "podcast": [Video-IDs der Podcast-Playlist],
   "playlists": {"<Playlist-ID>": {"title": "...", "videos": [{"id": "...", "t": "Titel", "d": "MM:SS"}]}}}

sync:
  - Fuer jeden Kurs (auch "hold"): Videos seiner Playlist, die Sticky Man sind (nicht Podcast) und noch in keinem Modul stehen, kommen ans Modul,
    dessen Videotitel am meisten Woerter mit dem neuen Titel teilen (Vorschlag, bitte pruefen). Titel und Dauer gehen nach data/course_videos.json.
  - Videos, die nicht mehr in der Playlist stehen, werden nur gemeldet (nie automatisch entfernt).
  - Playlists mit mindestens min_videos Sticky-Man-Videos ohne Kurs werden gemeldet (neuer Kurs nur nach Mirkos OK zum Namen).
  Ohne --write nur Bericht. Rueckgabe 0."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSES = ROOT / "data" / "courses.json"
VIDEOS = ROOT / "data" / "course_videos.json"
STOP = set("the a an and or of to in on for with your you is are how what why it its this that from at by be not do does dont don't vs microsoft 365 m365".split())


def words(t):
    return {w for w in re.findall(r"[a-z0-9]+", (t or "").lower()) if w not in STOP and len(w) > 2}


def best_module(c, title, vt):
    tw = words(title)
    score = []
    for i, m in enumerate(c["modules"]):
        mw = words(m["title"]["en"]) | set().union(*[words(vt.get(v, {}).get("t", "")) for v in m["videos"]] or [set()])
        score.append((len(tw & mw), -i))
    return -max(score)[1] if score else 0


def sync(data, reg, vids):
    sticky, pod = set(data.get("sticky") or []), set(data.get("podcast") or [])
    ok = lambda v: v in sticky and v not in pod
    vt = vids["videos"]
    rep = {"added": [], "gone": [], "new_playlists": []}
    have = {c["playlist"] for c in reg["courses"]}
    for c in reg["courses"]:
        pl = (data.get("playlists") or {}).get(c["playlist"])
        if not pl: rep["gone"].append(f"{c['id']}: Playlist {c['playlist']} fehlt in der Eingabe"); continue
        inmod = {v for m in c["modules"] for v in m["videos"]}
        ids = [x["id"] for x in pl["videos"]]
        for x in pl["videos"]:
            if x["id"] in inmod or not ok(x["id"]): continue
            vt[x["id"]] = {"t": x.get("t", ""), "d": x.get("d", "")}
            i = best_module(c, x.get("t", ""), vt)
            c["modules"][i]["videos"].append(x["id"]); inmod.add(x["id"])
            rep["added"].append(f"{c['id']} Modul {i + 1}: {x['id']} {x.get('t', '')}")
        for v in sorted(inmod - set(ids)): rep["gone"].append(f"{c['id']}: {v} steht nicht mehr in der Playlist")
    for pid, pl in sorted((data.get("playlists") or {}).items()):
        n = sum(1 for x in pl["videos"] if ok(x["id"]))
        if pid not in have and n >= reg.get("min_videos", 30): rep["new_playlists"].append(f"{pid} ({n} Sticky-Man-Videos): {pl.get('title', '')}")
    return rep


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    if len(argv) < 2 or argv[0] != "sync": print(__doc__); return 0
    data = json.loads(Path(argv[1]).read_text("utf-8"))
    reg, vids = json.loads(COURSES.read_text("utf-8")), json.loads(VIDEOS.read_text("utf-8"))
    rep = sync(data, reg, vids)
    for k, title in (("added", "Neu in Kursen"), ("gone", "Hinweise"), ("new_playlists", "Playlists ab 30 Videos ohne Kurs")):
        print(f"{title}: {len(rep[k])}"); [print("  -", x) for x in rep[k]]
    if "--write" in argv and rep["added"]:
        COURSES.write_text(json.dumps(reg, ensure_ascii=False, indent=1) + "\n", "utf-8")
        VIDEOS.write_text(json.dumps(vids, ensure_ascii=False, indent=1) + "\n", "utf-8")
        print("data/courses.json und data/course_videos.json geschrieben")
    return 0


if __name__ == "__main__":
    sys.exit(main())
