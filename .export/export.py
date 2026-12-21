"""Einmaliger Export: Subscribr-Skripte lesen (nur GET) und als JSON nach out/ schreiben. Kein Skripttext im Log."""
import json, os, sys, time, urllib.error, urllib.request
T = os.environ["SUBSCRIBR_API_TOKEN"].strip()
os.makedirs("out", exist_ok=True)
bad = 0
for sid in open(".export/ids.txt").read().split():
    for i in range(5):
        rq = urllib.request.Request(f"https://subscribr.ai/api/v1/scripts/{sid}/content", headers={"Authorization": "Bearer " + T, "Accept": "application/json", "User-Agent": "m365fm-subscribr-queue/1.0 (+https://www.m365.fm)"})
        try:
            raw = urllib.request.urlopen(rq, timeout=60).read(); json.loads(raw)
            open(f"out/{sid}.json", "wb").write(raw); print(sid, len(raw)); break
        except urllib.error.HTTPError as e:
            code = e.code
            if code != 429: print(sid, "HTTP", code); bad += 1; break
            time.sleep(30)
        except Exception as e:
            print(sid, type(e).__name__); time.sleep(5)
    else: bad += 1
    time.sleep(2)
print("Fehler:", bad)
