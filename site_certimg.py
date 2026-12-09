"""Titelbild der Kurse mit dem Zertifikat (Mirko 8.12.2026: "alle Kurse sollten ein Titelbild bekommen mit dem Zertifikat").
Inline-SVG 1200x420 im Seitendesign (dunkle Tafel, Raster, Barlow Condensed): links Kursname, rechts das Zertifikat im Stil der
Certopus-Vorlage (weiss, dunkelblaue Ecken mit Goldstreifen, "CERTIFICATE", Kursname, Platzhalter-Name, Unterschrift, QR, Datum).
Kein Bilddatei-Upload noetig: die Seite bettet das SVG ein, das Teilen-Bild (generate_og.py) nimmt es als Cover (OG_COVER)."""
import html

INK, FG, MUT, AC = "#1d2126", "#eef0f3", "#98a0ab", "#82a7d4"
NAVY, GOLD, PAPER, TXT = "#1c2b4b", "#c9a54c", "#ffffff", "#2a2f36"

TX = {
    "en": {"kicker": "M365.FM · PREP COURSE", "sub": "Free video course · final test · certificate", "cert": "CERTIFICATE",
           "pres": "THIS CERTIFICATE IS PROUDLY PRESENTED TO", "name": "Your Name", "for": "FOR SUCCESSFULLY COMPLETING THE COURSE",
           "date": "DATE", "alt": "Certificate of the prep course {n} from M365.FM"},
    "de": {"kicker": "M365.FM · VORBEREITUNGSKURS", "sub": "Kostenloser Videokurs · Abschlusstest · Zertifikat", "cert": "CERTIFICATE",
           "pres": "THIS CERTIFICATE IS PROUDLY PRESENTED TO", "name": "Ihr Name", "for": "FOR SUCCESSFULLY COMPLETING THE COURSE",
           "date": "DATE", "alt": "Zertifikat des Vorbereitungskurses {n} von M365.FM"},
}
PATH_TX = {"en": ("M365.FM · LEARNING PATH", "Free learning path · final test · certificate"),
           "de": ("M365.FM · LERNPFAD", "Kostenloser Lernpfad · Abschlusstest · Zertifikat")}


def _wrap(text, width):
    """Zeilen mit hoechstens width Zeichen (an Leerzeichen getrennt)."""
    lines, cur = [], ""
    for w in text.split():
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = f"{cur} {w}" if cur else w
    if cur: lines.append(cur)
    return lines


def _qr(x, y, s):
    """Angedeuteter QR-Code (feste Muster, kein echter Code)."""
    pat = ["1111101", "1000101", "1011101", "1010001", "1011101", "1000101", "1111101"]
    c = s / 7
    out = [f'<rect x="{x - 2}" y="{y - 2}" width="{s + 4}" height="{s + 4}" fill="{PAPER}"/>']
    for r, row in enumerate(pat):
        for k, b in enumerate(row):
            if b == "1": out.append(f'<rect x="{x + k * c:.1f}" y="{y + r * c:.1f}" width="{c:.1f}" height="{c:.1f}" fill="{TXT}"/>')
    return "".join(out)


def svg(name, lang="en", kind="course"):
    """SVG-Titelbild fuer einen Kurs (kind="course") oder den Lernpfad (kind="path"). name: Kurs-/Zertifikatsname."""
    T = TX.get(lang, TX["en"])
    kicker, sub = (T["kicker"], T["sub"]) if kind == "course" else PATH_TX.get(lang, PATH_TX["en"])
    e = html.escape
    # links: Kursname
    big = _wrap(name.upper(), 20 if len(name) < 40 else 26)[:4]
    fs = 66 if len(big) <= 2 else 56 if len(big) == 3 else 46
    fs = min(fs, int(580 / (0.5 * max(len(l) for l in big))))   # Barlow Condensed 700, Versalien ~0,5 em je Zeichen: hoechstens 580 px breit
    y0 = 210 - (len(big) - 1) * fs * 0.5
    left = (f'<text x="64" y="{y0 - fs - 18:.0f}" fill="{AC}" font-size="22" font-weight="600" letter-spacing="5">{e(kicker)}</text>'
            + "".join(f'<text x="64" y="{y0 + i * fs * 1.02:.0f}" fill="{FG}" font-size="{fs}" font-weight="700">{e(l)}</text>' for i, l in enumerate(big))
            + f'<text x="64" y="{y0 + (len(big) - 1) * fs * 1.02 + 50:.0f}" fill="{MUT}" font-size="24" font-weight="500" letter-spacing="1">{e(sub)}</text>')
    # rechts: Zertifikat 470x332 (Seitenverhaeltnis A4 quer), leicht gedreht
    W, H = 470, 332
    cn = _wrap(name, 34)[:2]
    cny = 118 if len(cn) == 1 else 110
    cert = (f'<rect width="{W}" height="{H}" rx="6" fill="{PAPER}"/>'
            f'<path d="M0 6 Q0 0 6 0 H96 L0 78 Z" fill="{NAVY}"/><path d="M96 0 H108 L0 88 V78 Z" fill="{GOLD}"/>'
            f'<path d="M{W} {H - 6} Q{W} {H} {W - 6} {H} H{W - 96} L{W} {H - 78} Z" fill="{NAVY}"/><path d="M{W - 96} {H} H{W - 108} L{W} {H - 88} V{H - 78} Z" fill="{GOLD}"/>'
            + "".join(f'<circle cx="{W - 70 + (i * 37) % 60}" cy="{18 + (i * 23) % 50}" r="{1.2 + (i % 3) * .5}" fill="{GOLD}" opacity=".7"/>' for i in range(14))
            + f'<text x="{W / 2}" y="62" text-anchor="middle" fill="{TXT}" font-size="34" font-weight="600" letter-spacing="9">{T["cert"]}</text>'
            + "".join(f'<text x="{W / 2}" y="{cny - 18 + i * 20}" text-anchor="middle" fill="{TXT}" font-size="17" font-weight="500">{e(l)}</text>' for i, l in enumerate(cn))
            + f'<text x="{W / 2}" y="{cny + 30}" text-anchor="middle" fill="{MUT}" font-size="10" letter-spacing="1.5">{T["pres"]}</text>'
            f'<text x="{W / 2}" y="{cny + 72}" text-anchor="middle" fill="{NAVY}" font-size="36" font-style="italic" font-family="Georgia,\'Times New Roman\',serif">{e(T["name"])}</text>'
            f'<path d="M{W / 2 - 120} {cny + 84} H{W / 2 + 120}" stroke="{GOLD}" stroke-width="1.2"/>'
            f'<text x="{W / 2}" y="{cny + 104}" text-anchor="middle" fill="{MUT}" font-size="10" letter-spacing="1.5">{T["for"]}</text>'
            f'<path d="M70 {H - 62} c12 -18 22 8 34 -6 s14 -14 26 2 s18 4 30 -4" fill="none" stroke="{NAVY}" stroke-width="1.6"/>'
            f'<path d="M60 {H - 52} H180" stroke="{TXT}" stroke-width=".8"/><text x="120" y="{H - 38}" text-anchor="middle" fill="{TXT}" font-size="11" letter-spacing="1">MIRKO PETERS · M365.FM</text>'
            + _qr(W / 2 - 18, H - 86, 36)
            + f'<path d="M{W - 200} {H - 52} H{W - 90}" stroke="{TXT}" stroke-width=".8"/><text x="{W - 145}" y="{H - 38}" text-anchor="middle" fill="{TXT}" font-size="11" letter-spacing="1">{T["date"]}</text>')
    alt = e(T["alt"].format(n=name))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" role="img" aria-label="{alt}" '
            f'font-family="\'Barlow Condensed\',\'Noto Sans\',sans-serif"><title>{alt}</title>'
            f'<defs><pattern id="cg" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="#e9ecef" stroke-opacity=".06"/></pattern>'
            f'<filter id="cs" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".45"/></filter></defs>'
            f'<rect width="1200" height="420" fill="{INK}"/><rect width="1200" height="420" fill="url(#cg)"/>{left}'
            f'<g transform="translate(680 44) rotate(-3 {W / 2} {H / 2})" filter="url(#cs)">{cert}</g></svg>')


def figure(name, lang="en", kind="course"):
    return f'<figure class="cover cr-cert" style="margin-inline:0">{svg(name, lang, kind)}</figure>'
