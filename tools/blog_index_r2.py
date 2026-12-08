#!/usr/bin/env python3
"""Taeglicher Blog-Index in R2 (blog-index/index.json).

Bisher kam ein freigegebener Artikel erst mit dem Seitenbau in den Index (SITE/blog-content/index.json), den der Worker-Cron importContentBlog
in die Datenbank uebernimmt; der Seitenbau rendert die Beitragsseiten erst danach aus der Datenbank. Seit 26.11.2026 baut die Seite nur noch
mittwochs - ein Artikel brauchte so bis zu zwei Bauten (bis ~14 Tage). Dieses Skript schreibt denselben Index (Format wie
site_content_blog.publish, plus "built") nach jeder Freigabe (Workflow blog-index.yml) in den Bucket; der Worker nimmt den frischeren von beiden
(worker/src/contentblog.js), der naechste Bau findet die Artikel schon in der Datenbank (hoechstens ~7 Tage).

Sicherungen: kein Upload, wenn der D1-Export der Entitaeten fehlt (sonst fielen Pakete mit Themen aus D1 als "unbekannt" heraus), wenn der neue
Index weniger Pakete hat als der gespeicherte (nichts wird geloescht; --force nur bewusst) oder wenn sich gegenueber dem gespeicherten Index
nichts geaendert hat. Zugang nur ueber GitHub-Secrets (R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY).
Aufruf: python tools/blog_index_r2.py [--dry] [--force]   (--dry: nur bauen und pruefen, nichts hochladen)"""
import hashlib, json, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(HERE.parent))
KEY = "blog-index/index.json"


def sig(items):
    """Inhalt der Pakete ohne Zeitstempel: gleiche Pakete -> gleiche Signatur (jedes Paket traegt schon seinen hash)."""
    return hashlib.sha1(json.dumps([[i.get("lang"), i.get("slug"), i.get("hash")] for i in items], sort_keys=True).encode("utf-8")).hexdigest()


def stored(s3, bucket):
    """Gespeicherter Index oder None (noch keiner); jeder andere Fehler bricht ab."""
    try:
        return json.loads(s3.get_object(Bucket=bucket, Key=KEY)["Body"].read().decode("utf-8"))
    except Exception as e:
        code = str(((getattr(e, "response", None) or {}).get("Error") or {}).get("Code", ""))
        if code in ("NoSuchKey", "404", "NotFound") or "NoSuchKey" in type(e).__name__: return None
        raise


def publish(s3, bucket, items, force=False, dry=False, now=time.time):
    """-> (Status, Meldung); Status: 'hochgeladen' | 'unveraendert' | 'trocken' | 'abgelehnt'."""
    old = stored(s3, bucket) if s3 else None
    old_items = (old or {}).get("items") or []
    if len(items) < len(old_items) and not force:
        return "abgelehnt", f"neuer Index hat {len(items)} Pakete, gespeicherter {len(old_items)}: nichts hochgeladen (--force nur bewusst)"
    if old and sig(old_items) == sig(items):
        return "unveraendert", f"{len(items)} Pakete, gleich dem gespeicherten Index"
    if dry: return "trocken", f"{len(items)} Pakete wuerden hochgeladen (gespeichert: {len(old_items)})"
    body = json.dumps({"version": 1, "built": int(now()), "items": items}, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    s3.put_object(Bucket=bucket, Key=KEY, Body=body, ContentType="application/json; charset=utf-8", CacheControl="no-cache")
    return "hochgeladen", f"{len(items)} Pakete, {len(body) // 1024} KB (gespeichert war: {len(old_items)})"


def main(argv=None, ents=None):
    args = set(sys.argv[1:] if argv is None else argv)
    if ents is None:
        import site_learn as L
        if not L.ENTITY_EXPORT_OK:
            print("D1-Export der Entitaeten nicht erreichbar: kein Index (Themen koennten fehlen)"); return 1
        ents = L.ENTS
    import site_content_blog as CB
    items, rep = CB.collect(ents)
    print(f"Content-Pakete Blog: {rep['approved']} freigegeben, {rep['review']} in Pruefung, {len(rep['errors'])} mit Fehlern")
    for e in rep["errors"][:20]: print("  FEHLER", e["file"], "; ".join(e["errors"]))
    s3 = bucket = None
    if "--dry" not in args:
        from r2_common import client
        s3, bucket = client()
        if not s3: return 1
    st, msg = publish(s3, bucket, items, force="--force" in args, dry="--dry" in args)
    print(f"Blog-Index in R2 ({KEY}): {st} - {msg}")
    return 1 if st == "abgelehnt" else 0


if __name__ == "__main__":
    sys.exit(main())
