"""Spiegel der veroeffentlichten Website (docs/ = Inhalt des GitHub-Pages-Artefakts) im R2-Bucket: Grundlage fuer R2 als Ursprung
(sitewrk/index.js, R2_PRIMARY=1). Laeuft im Deploy-Job NACH deploy-pages (nur main, Umgebung github-pages): R2 ist nie neuer als GitHub Pages.

Ablauf (Aufruf: python tools/r2_site_sync.py <docs>):
 1. Liste aller Schluessel unter pages/ direkt aus dem Bucket (unabhaengig von Caches) und Entfernt-Liste meta/gone.json.
 2. Hochladen: neu, geaendert (MD5-Manifest R2_MANIFEST), im Bucket fehlend oder als entfernt markiert. Erst Dateien, dann Seiten,
    Fehlschlaege werden wiederholt. Metadaten src=docs: der alte R2-Rueckfall nach einem 404 liefert diese Spiegel-Objekte nie aus (ausser mit
    R2_ALL oder PAGES_FALLBACK im Site-Worker - dann spiegelt site.yml im Build-Job vor dem Deploy und blockierend, s. u.).
 3. Entfernt markieren - nichts wird geloescht: Schluessel im Bucket, die weder in docs/ noch in r2out/ (R2_KEEP_KEYS, Liste aus dem Bau)
    vorkommen, bekommen Metadaten gone=1, der Inhalt bleibt. So verhaelt sich R2 wie GitHub Pages nach einem Deploy (Umbenennungen,
    geloeschte Entitaeten). Sicherung: mehr Markierungen als Dateien im Bau -> Abbruch (ausser R2_TOMBSTONE_FORCE=1).
 4. Ende 0 nur ohne jeden Fehler. Die Bau-Kennung setzt danach ein eigener Aufruf (--marker <docs>), nach dem Purge (seit 17.11.2026 auch
    nach dem Purge des R2-Kanten-Caches, tools/purge_changed.py --r2; scheitert er, bleibt die alte Kennung).
    Der Site-Worker nutzt R2 nur, wenn pages/r2-build.txt mit /r2-build.txt auf GitHub Pages uebereinstimmt: bei jedem Fehler liefert
    automatisch GitHub Pages, nie ein veralteter Stand aus R2.
Nie markiert (seit 27.11.2026): gehashte Stylesheets und Skripte pages/assets/<name>.<hash>.<css|js> (r2_common.HASHED_KEY, site_assets.py).
Markierung (seit 27.11.2026): zusaetzlich Cache-Control GONE_CC (Direktive m365-gone, r2_common), damit der Zonen-Cache des Site-Workers sie erkennt.
Bestehende Markierungen ohne diese Direktive bekommen sie mit:  python tools/r2_site_sync.py --remark-gone
(liest meta/gone.json, je Schluessel head_object; nur Objekte mit gone=1 und ohne Direktive: copy_object an Ort und Stelle mit denselben Metadaten und
demselben Content-Type, nur Cache-Control neu; nichts geloescht, Inhalt unveraendert). Vor dem Umschalten von R2_ZONE_CACHE auf "1" (sitewrk/wrangler.toml).
R2-Vollumzug (16.12.2026): im Modus PAGES_MODE=fallback laeuft dieser Spiegel im Build-Job VOR dem Deploy, auf dem vollen docs/ (GitHub Pages bekommt
nur den Rueckfall-Satz, tools/pages_fallback.py). Drei Sicherungen gegen eine Massenmarkierung aus dem kleinen Satz: (1) liegt dessen Merker
pages-fallback.json in der Quelle, Abbruch ohne jede Aenderung; (2) Schranke: mehr Markierungen als Dateien in der Quelle (docs/) -> Abbruch
(vorher: als docs/ und r2out/ zusammen); (3) site.yml spiegelt im Rueckfall-Modus nicht im Deploy-Job. Bewusster Ausweg: R2_TOMBSTONE_FORCE=1.
Seit der Gegenpruefung 15.12.2026 ebenso im Modus full, sobald R2 massgeblich ist (Merker x-m365-r2all oder x-m365-pages-fallback, site.yml r2auth):
ohne passende Bau-Kennung liefert der Worker sofort, was im Bucket liegt - der Spiegel muss vor dem Deploy fertig und fehlerfrei sein.
Umgebung: R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY (GitHub-Secrets); R2_MANIFEST, R2_KEEP_KEYS, R2_CHANGED_OUT, R2_TOMBSTONE_FORCE."""
import hashlib, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from r2_common import GONE_CC, GONE_KEY, GONE_MARK, HASHED_KEY, IMG, client, ctype, read_gone, upload, url_of, THREADS   # noqa: E402

MARKER = "r2-build.txt"
FALLBACK_MARK = "pages-fallback.json"   # Merker des Rueckfall-Satzes (tools/pages_fallback.py): dieses Verzeichnis ist NICHT die ganze Website
META = {"src": "docs"}
# Seiten aus r2out/ (site_size.write_r2: Sprachseiten ausser en/de seit 11.11.2026, dazu Entitaetsseiten ALLER Sprachen einschliesslich en/de,
# Blog-Sprachfassungen und Lernseiten - auch pages/entity/<id>/index.html und pages/community/u/<h>/blog/<slug>/index.html). Sie tragen keine
# Metadaten (tools/r2_pages_upload.py). Fehlt eine davon im Bau (Profil privat oder geloescht, Bann, Blog, Event, Firma entfernt), wird sie wie
# eine docs-Seite als entfernt markiert - sonst lieferte der Site-Worker sie weiter mit 200 aus (Sicherheitspruefung K25/K41, DSGVO). Deshalb
# zaehlt jede Seite (index.html) und jeder Feed (feed.xml) ohne Metadaten, nicht nur die mit Sprachpraefix.
R2OUT_PAGE = re.compile(r"^pages/.+/(?:index\.html|feed\.xml)$")


def fail(msg):
    print("::error::R2-Spiegel: " + msg + " - R2 bleibt aus, GitHub Pages liefert weiter"); return 1


def list_keys(s3, bucket):
    keys, tok = set(), None
    while True:
        kw = {"Bucket": bucket, "Prefix": "pages/", "MaxKeys": 1000}
        if tok: kw["ContinuationToken"] = tok
        r = s3.list_objects_v2(**kw)
        keys |= {o["Key"] for o in r.get("Contents", [])}
        if not r.get("IsTruncated"): return keys
        tok = r["NextContinuationToken"]


def marker(src):
    # Auch aus dem Rueckfall-Satz (Modus fallback, Deploy-Job): er enthaelt r2-build.txt; die Kennung schreibt nur diese eine Datei, markiert nichts.
    s3, bucket = client()
    if not s3: return fail("Zugangsdaten fehlen")
    f = src / MARKER
    if not f.exists(): return fail(f"{MARKER} fehlt im Artefakt")
    s3.put_object(Bucket=bucket, Key="pages/" + MARKER, Body=f.read_bytes(), ContentType="text/plain; charset=utf-8", CacheControl="no-store", Metadata=META)
    print("Bau-Kennung gesetzt:", f.read_text("utf-8").strip()); return 0


def main(src):
    if not src.exists() or not any(src.iterdir()): return fail(f"{src} fehlt oder ist leer")
    if (src / FALLBACK_MARK).exists():   # vor jedem Zugriff auf den Bucket: nichts laden, nichts markieren, keine Kennung
        return fail(f"{src} ist der Rueckfall-Satz fuer GitHub Pages ({FALLBACK_MARK}), nicht die ganze Website - Spiegel aus docs/ starten")
    s3, bucket = client()
    if not s3: return fail("Zugangsdaten fehlen")
    kf = os.environ.get("R2_KEEP_KEYS", "")
    try: keep = set(json.loads(Path(kf).read_text("utf-8")))
    except Exception: return fail(f"Liste der r2out-Schluessel fehlt oder ist unlesbar ({kf or 'R2_KEEP_KEYS leer'})")
    if not keep: return fail("Liste der r2out-Schluessel ist leer - ohne sie koennten Sprachfassungen als entfernt markiert werden")
    MAN = Path(os.environ.get("R2_MANIFEST", "r2_docs.json"))
    try: man = json.loads(MAN.read_text("utf-8")) if MAN.exists() else {}
    except Exception: man = {}
    files = {"pages/" + f.relative_to(src).as_posix(): f for f in src.rglob("*") if f.is_file() and f.relative_to(src).as_posix() != MARKER}
    man = {k: v for k, v in man.items() if k in files}   # nur aktuelle Schluessel (wandert eine Datei zwischen docs/ und r2out/, wird sie neu geladen)
    in_bucket = list_keys(s3, bucket)
    gone = read_gone(s3, bucket)
    todo = []
    for key, f in files.items():
        h = hashlib.md5(f.read_bytes()).hexdigest()
        if man.get(key) != h or key not in in_bucket or key in gone: todo.append((key, f, h))
    print(f"{len(files)} Dateien im Bau, {len(in_bucket)} Schluessel im Bucket, {len(todo)} zu laden, {len(gone)} als entfernt markiert")
    def save_man():
        MAN.parent.mkdir(parents=True, exist_ok=True); tmp = MAN.with_suffix(".tmp")
        tmp.write_text(json.dumps(man, sort_keys=True), encoding="utf-8"); tmp.replace(MAN)
    n = [0]
    def on_ok(item):
        man[item[0]] = item[2]; n[0] += 1
        if n[0] % 5000 == 0: save_man()
    try:
        ok, failed = upload(s3, bucket, todo, meta=META, retries=2, on_ok=on_ok, strict=True)
    finally:
        save_man()
    loaded = {k for k, _f, _h in ok}
    changed = {url_of(k) for k in loaded if not IMG.search(k)}
    out = Path(os.environ.get("R2_CHANGED_OUT", "r2-changed-docs.json"))
    def write_changed(): out.write_text(json.dumps(sorted(changed)), encoding="utf-8")
    write_changed()
    print(f"hochgeladen: {len(ok)}, Fehler: {len(failed)}")
    if failed: return fail(f"{len(failed)} Dateien nicht geladen (z. B. {failed[0][0]})")
    # Entfernt markieren: eigene Spiegel-Objekte (Metadaten src=docs) und Seiten aus r2out/ (R2OUT_PAGE), die der Bau nicht mehr erzeugt;
    # andere Objekte ohne Metadaten bleiben unberuehrt
    # Gehashte Stylesheets/Skripte (HASHED_KEY) nie: alte Seiten verlangen den alten Namen weiter (site_assets.py), der Inhalt darunter aendert sich nie
    cand = sorted(k for k in in_bucket if k not in files and k not in keep and k not in gone and k != "pages/" + MARKER and not HASHED_KEY.match(k))
    def head(k):
        try: return k, (s3.head_object(Bucket=bucket, Key=k).get("Metadata") or {}), None
        except Exception as e: return k, None, str(e)[:120]
    def mark(k):
        try:
            s3.copy_object(Bucket=bucket, Key=k, CopySource={"Bucket": bucket, "Key": k}, MetadataDirective="REPLACE", ContentType=ctype(k), CacheControl=GONE_CC, Metadata={**META, "gone": "1"})
            return k, None
        except Exception as e: return k, str(e)[:120]
    own, foreign, bad = [], 0, []
    with ThreadPoolExecutor(THREADS) as ex:
        for k, md, e in ex.map(head, cand):
            if e: bad.append(k)
            elif md.get("src") == "docs" or (not md.get("src") and R2OUT_PAGE.match(k)): own.append(k)
            else: foreign += 1
    if bad: return fail(f"{len(bad)} Schluessel nicht pruefbar (z. B. {bad[0]})")
    # Teilen-Bilder (pages/og/) zaehlen nicht mit: sie sind am 4.11.2026 bewusst aus docs/ in den Bucket unter og/ umgezogen (img.m365.fm/og/,
    # tools/r2_og_upload.py) - ihr einmaliges Markieren ist kein Zeichen fuer ein falsches Verzeichnis
    # Schranke (seit 16.12.2026 enger): mehr Markierungen als Dateien in der Quelle (docs/), nicht mehr docs/ plus r2out/ - mit dem grossen r2out/ (heute
    # ~15.600 Dateien in docs/, ~700 Markierungen je Bau) haette ein kleiner Satz von wenigen hundert Dateien die alte Schranke unterlaufen.
    n_guard = sum(1 for k in own if not k.startswith("pages/og/"))
    if n_guard > len(files) and os.environ.get("R2_TOMBSTONE_FORCE") != "1":
        return fail(f"{n_guard} Dateien waeren als entfernt zu markieren, mehr als die Quelle enthaelt ({len(files)} Dateien) - vermutlich falsches Verzeichnis "
                    f"(z. B. der Rueckfall-Satz statt docs/). Bei Absicht einmal mit R2_TOMBSTONE_FORCE=1 laufen lassen")
    marked = []
    with ThreadPoolExecutor(THREADS) as ex:
        for k, e in ex.map(mark, own):
            if e:
                bad.append(k)
                if len(bad) <= 5: print("Markieren fehlgeschlagen", k, e)
            else: marked.append(k)
    # Liste aktualisieren: neu markiert dazu; was der Bau wieder erzeugt (eben neu geladen, Markierung weg) raus; r2out-Schluessel nur raus,
    # wenn das Objekt nicht mehr markiert ist (der r2out-Upload im Bau-Job laedt sie neu, siehe tools/r2_pages_upload.py)
    still = set()
    for k in sorted(gone & keep):
        try:
            if (s3.head_object(Bucket=bucket, Key=k).get("Metadata") or {}).get("gone") == "1": still.add(k)
        except Exception: still.add(k)
    new_gone = (gone - loaded - keep) | still | set(marked)
    s3.put_object(Bucket=bucket, Key=GONE_KEY, Body=json.dumps(sorted(new_gone)).encode("utf-8"), ContentType="application/json; charset=utf-8", CacheControl="no-store")
    changed |= {url_of(k) for k in marked if not IMG.search(k)}; write_changed()
    print(f"als entfernt markiert (Inhalt bleibt im Bucket): {len(marked)}, Liste: {len(new_gone)}, nicht vom Spiegel angelegt (unberuehrt): {foreign}")
    if bad: return fail(f"{len(bad)} Dateien nicht als entfernt markiert")
    return 0


def remark_gone():
    """Bestehende Markierungen (meta/gone.json) mit Cache-Control GONE_CC versehen. Ende 0 nur ohne Fehler; nichts geloescht, nur copy_object an Ort und Stelle."""
    s3, bucket = client()
    if not s3: return fail("Zugangsdaten fehlen")
    gone = read_gone(s3, bucket)
    def one(k):
        try:
            h = s3.head_object(Bucket=bucket, Key=k)
            md = h.get("Metadata") or {}
            if md.get("gone") != "1": return k, "revived", None   # inzwischen neu geladen: nicht anfassen
            if GONE_MARK in (h.get("CacheControl") or ""): return k, "ok", None
            s3.copy_object(Bucket=bucket, Key=k, CopySource={"Bucket": bucket, "Key": k}, MetadataDirective="REPLACE", ContentType=h.get("ContentType") or ctype(k), CacheControl=GONE_CC, Metadata=md)
            return k, "marked", None
        except Exception as e: return k, "", str(e)[:120]
    n = {"marked": 0, "ok": 0, "revived": 0}; bad = []
    with ThreadPoolExecutor(THREADS) as ex:
        for k, what, e in ex.map(one, sorted(gone)):
            if e:
                bad.append(k)
                if len(bad) <= 5: print("Nachmarkieren fehlgeschlagen", k, e)
            else: n[what] += 1
    print(f"Entfernt-Liste: {len(gone)}, nachmarkiert: {n['marked']}, schon markiert: {n['ok']}, inzwischen wieder geladen (unberuehrt): {n['revived']}, Fehler: {len(bad)}")
    return fail(f"{len(bad)} Schluessel nicht nachmarkiert") if bad else 0


if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["--remark-gone"]: sys.exit(remark_gone())
    if a[:1] == ["--marker"] and len(a) == 2: sys.exit(marker(Path(a[1])))
    if len(a) == 1: sys.exit(main(Path(a[0])))
    print(__doc__); sys.exit(2)
