"""Raeume, Infotafeln und Raetselfragen des 360°-Museums aus der fertigen museum.html; Raeume der einzelnen Rundgaenge;
Vorschaubilder.

Gelesen wird das gebuendelte, verkleinerte Skript. Verlass ist nur auf die Eigenschaftsnamen (id, name, bild, zu, leiste,
kurz, blick, ziele, art, titel, text, …) und den Aufbau der Listen, nicht auf die Kurznamen der Variablen.
"""
import collections
import hashlib
import html
import io
import os
import re

from jswert import Quelle

PW, PH = 1408, 704                                            # Raster, in dem das Museum Stellen im Rundbild angibt


class MuseumFehler(Exception):
    pass


def rein(t):
    """Tafeltext ohne HTML; Bilder und Knoepfe weg, Brueche als a/b"""
    if not isinstance(t, str):
        return ''
    t = re.sub(r'<svg.*?</svg>|<button.*?</button>', ' ', t, flags=re.S)
    t = re.sub(r'<span class="bruch"><span>(.*?)</span><span>(.*?)</span></span>', r'\1/\2', t, flags=re.S)
    t = re.sub(r'<sup>(.*?)</sup>', r'^\1', t)
    t = html.unescape(re.sub(r'<[^>]+>', '', re.sub(r'<br\s*/?>', ' ', t))).replace('\xad', '').replace('\u200b', '')
    return re.sub(r'\s+', ' ', re.sub(r'\s+([.,;:!?])', r'\1', t)).strip()


def _texte(x, weg=('href', 'bild', 'ziel', 'id', 'art', 'stufe', 'farbe', 'ton', 'film', 'mehr', 'wer')):
    """alle Texte in einem gelesenen Wert (fuer Eintraege, deren Art das Skript nicht kennt)"""
    if isinstance(x, str):
        return [] if re.search(r'\.\w{2,5}(?:[#?]|$)', x) else [x]
    if isinstance(x, dict):
        return [t for k, v in x.items() if k not in weg for t in _texte(v)]
    if isinstance(x, list):
        return [t for y in x for t in _texte(y)]
    return []


def tafel(s):
    """ein Eintrag unter ziele -> (Titel, Text, Art) oder None (Tuer in einen anderen Raum)"""
    a = s.get('art') or 'link'
    if a == 'geh':
        return None
    if a == 'wort':
        t = [s.get('de'), s.get('satz')]
    elif a == 'dialog':                                       # [Sprecher, Satz] oder ['?', [Antworten], Nummer der richtigen]
        t = []
        for z in s.get('zeilen') or []:
            t.append(z[1][z[2]] if z[0] == '?' and isinstance(z[1], list) else z[1])
    elif a == 'lesen':
        t = [s.get('text'), s['frage'][0] if s.get('frage') else None]
    elif a in ('karte', 'bald', 'link'):
        t = [s.get('text')]
    else:
        t = _texte({k: v for k, v in s.items() if k != 'titel'})
    return rein(s.get('titel')), rein(' '.join(x for x in t if isinstance(x, str) and x)), a


def _raumlisten(q):
    for _, p in q.definitionen(r'\[\s*\{\s*["\']?id["\']?\s*:'):
        w = q.lies(p)
        if isinstance(w, list):
            yield [x for x in w if isinstance(x, dict) and isinstance(x.get('id'), str)]


def lies_museum(js):
    """-> (Raeume in Reihenfolge der Seite, Hinweise). Raum: id, titel, start, lernpfad, thema, reise, bild, blick, tafeln, links, raetsel, mitmachen"""
    q = Quelle(js)
    raeume, themen = [], []
    for liste in _raumlisten(q):
        r = [x for x in liste if isinstance(x.get('ziele'), list) and x.get('name')]
        if len(r) > len(raeume):
            raeume = r
        t = [x for x in liste if isinstance(x.get('pfade'), list)]
        if len(t) > len(themen):
            themen = t
    if not raeume:
        raise MuseumFehler('museum.html: keine Räume gefunden – der Aufbau der Raumdaten hat sich geändert')
    if not themen:
        raise MuseumFehler('museum.html: keine Themen mit Lernpfaden gefunden')
    hinweise = []
    nach_id = {r['id']: r for r in raeume}
    fragen, eine, mitmachen = {}, {}, {}
    ids = '|'.join(re.escape(i) for i in sorted(nach_id, key=len, reverse=True))
    for _, p in q.definitionen(r'\{\s*["\']?(?:' + ids + r')["\']?\s*:\s*\['):
        w = q.lies(p)
        for k, v in w.items() if isinstance(w, dict) else ():
            if k not in nach_id or not isinstance(v, list) or not v:
                continue
            if all(isinstance(f, list) and len(f) > 1 and isinstance(f[0], str) and isinstance(f[1], list) for f in v):
                fragen.setdefault(k, v)
            elif isinstance(v[0], str) and len(v) > 1 and isinstance(v[1], list):
                eine.setdefault(k, [v])
            elif isinstance(v[0], str) and '.html' in v[0]:
                mitmachen.setdefault(k, (v[0], rein(v[1]) if len(v) > 1 else ''))
    pfad_thema = {p[0]: t for t in themen for p in t['pfade'] if isinstance(p, list) and p}
    aus = []
    for r in raeume:
        hub = r if r.get('leiste') else nach_id.get(r.get('zu'))
        if hub is None:
            hinweise.append(f'Museumsraum „{r["id"]}“: kein Startraum ({r.get("zu")}), Lernpfad bleibt leer')
        kurz = rein((hub.get('kurz') or hub.get('name')) if hub else '')
        thema = pfad_thema.get((hub.get('kurz') or hub.get('name')) if hub else '')
        if hub is not None and thema is None:
            hinweise.append(f'Museumsraum „{r["id"]}“: Lernpfad „{kurz}“ gehört zu keinem Thema')
        tafeln, links = [], []
        for z in r['ziele']:
            for s in (z[2] if isinstance(z, list) and len(z) > 2 and isinstance(z[2], list) else []):
                t = tafel(s) if isinstance(s, dict) else None
                if t:
                    (links if t[2] == 'link' else tafeln).append(t)
        for s in r.get('sterne') or []:
            tafeln.append((rein(s[0]), rein(s[1]), 'stern'))
        for t in tafeln:
            if not t[0] or not t[1]:
                hinweise.append(f'Museumsraum „{r["id"]}“: Infotafel ohne lesbaren {"Titel" if not t[0] else "Text"} („{t[0] or t[1][:40]}“)')
        aus.append({'id': r['id'], 'titel': rein(r['name']), 'start': bool(r.get('leiste')), 'lernpfad': kurz, 'thema': rein(thema['name']) if thema else '',
                    'reise': rein(r.get('reise')), 'bild': r.get('bild') if isinstance(r.get('bild'), str) else '', 'blick': r.get('blick') if isinstance(r.get('blick'), (int, float)) else PW / 2,
                    'tafeln': tafeln, 'links': links, 'raetsel': [rein(f[0]) for f in fragen.get(r['id']) or eine.get(r['id']) or []], 'mitmachen': mitmachen.get(r['id'])})
    doppelt = [k for k, n in collections.Counter(r['id'] for r in aus).items() if n > 1]
    if doppelt:
        raise MuseumFehler('museum.html: Raumkennung doppelt: ' + ', '.join(sorted(doppelt)))
    ohne = [r['id'] for r in aus if not r['raetsel']]
    if ohne:
        hinweise.append('Museumsräume ohne Rätselfrage: ' + ', '.join(ohne))
    return aus, hinweise


# ---------------------------------------------------------------- Rundgaenge ausserhalb des Museums
def _stichworttexte(q, schluessel):
    """Rundgang mit Woerterbuch (ziele: [x, y, 'statua']): die Eintraege {statua: {lat: …, de: …}} dazu holen"""
    beste = {}
    if schluessel:
        k = '|'.join(re.escape(x) for x in sorted(schluessel, key=lambda x: (-len(x), x)))
        for _, p in q.definitionen(r'\{\s*["\']?(?:' + k + r')["\']?\s*:'):
            w = q.lies(p)
            if isinstance(w, dict) and len(schluessel & w.keys()) > len(schluessel & beste.keys()):
                beste = w
    return {k: [rein(t) for t in _texte(v)] for k, v in beste.items()}


def lies_rundgang(q):
    """Raeume einer Rundgangseite -> (Raeume, {id: [weitere Spannen]}, [Spannen, die die Seite nicht benutzt]).
    Raum: id, titel, von, bis (Spanne im Skript), knoepfe (Titel der Knoepfe und Tafeln), texte (nur aus Woerterbuechern)"""
    beste = []
    for liste in _raumlisten(q):
        r = [x for x in liste if isinstance(x.get('ziele'), list) and x.get('name') and getattr(x, 'von', -1) >= 0]
        if len(r) > len(beste):
            beste = r
    if not beste:
        return _lies_orte(q)
    ziele = {r['id']: [z[2] for k in ('ziele', 'tafeln') for z in (r.get(k) or []) if isinstance(z, list) and len(z) > 2] for r in beste}
    buch = _stichworttexte(q, {z for L in ziele.values() for z in L if isinstance(z, str)})
    aus = []
    for r in beste:
        knoepfe = [rein(s['titel']) for z in ziele[r['id']] if isinstance(z, list) for s in z if isinstance(s, dict) and isinstance(s.get('titel'), str)]
        aus.append({'id': r['id'], 'titel': rein(r.get('titel') or r['name']), 'von': r.von, 'bis': r.bis, 'knoepfe': [k for k in knoepfe if k],
                    'texte': [t for z in ziele[r['id']] if isinstance(z, str) for t in buch.get(z, ())]})
    return aus, {}, []


def _lies_orte(q):
    """latein-rom.html: const ORTE = {curia: {n: 'Curia: …', …}}, Gespraeche in einer zweiten Tabelle mit denselben Schluesseln"""
    orte, name = {}, ''
    for n, p in q.definitionen(r'\{\s*["\']?\w+["\']?\s*:\s*\{\s*n\s*:'):
        w = q.lies(p)
        if isinstance(w, dict) and len(w) > len(orte) and all(isinstance(x, dict) and isinstance(x.get('n'), str) for x in w.values()):
            orte, name = w, n
    weitere, unbenutzt = {}, []
    ids = '|'.join(re.escape(k) for k in orte)
    for n, p in q.definitionen(r'\{\s*["\']?(?:' + ids + r')["\']?\s*:') if orte else ():
        w = q.lies(p)
        if n == name or not isinstance(w, dict) or not w.keys() <= orte.keys():
            continue
        if len(re.findall(r'(?<![\w$.])' + re.escape(n) + r'(?=[.\[])', q.js)) == 0:      # nur weitergereicht, hier nicht angezeigt
            unbenutzt.append((p, q.klammern[p][1]))
            continue
        for k, x in w.items():
            if getattr(x, 'von', -1) >= 0:
                weitere.setdefault(k, []).append((x.von, x.bis))
    return [{'id': k, 'titel': rein(x['n']), 'von': x.von, 'bis': x.bis, 'knoepfe': [], 'texte': []} for k, x in orte.items() if x.von >= 0], weitere, unbenutzt


# ---------------------------------------------------------------- Vorschaubilder
KANTE, BREITE, GUETE = 420, 112, 60
KONTRAST = 8                                                  # darunter ist ein Ausschnitt (fast) einfarbig
# Raeume, bei denen der uebliche Ausschnitt (um die Anfangsblickrichtung) nichts oder zu wenig zeigt:
# Raum -> (Spalte, Zeile, Kantenlaenge) im Raster 1408 × 704, dahinter wahlweise ein anderer Raum, aus dessen Rundbild
# geschnitten wird. Die Raeume lw_… haben nur einen schwarzen Hintergrund, die Tiere stehen im Rundbild von lebewesen.
AUSSCHNITT = {
    'lebewesen': (722, 345, 370),
    'lw_ameise': (88, 350, 200, 'lebewesen'), 'lw_blaumeise': (268, 360, 200, 'lebewesen'), 'lw_floh': (440, 360, 175, 'lebewesen'),
    'lw_kaefer': (620, 342, 185, 'lebewesen'), 'lw_loewe': (782, 350, 190, 'lebewesen'), 'lw_milbe': (972, 355, 165, 'lebewesen'),
    'lw_habicht': (1150, 350, 200, 'lebewesen'),
    'pantoffel': (812, 352, 210), 'amoebe': (830, 352, 215), 'strahlen': (829, 352, 215), 'kiesel': (829, 352, 200), 'euglena': (803, 358, 165),
}


def vorschau(raum, nach_id, wurzel):
    """-> (Name ohne Endung, Pfad des Rundbilds, Ausschnitt) oder None.
    Der Name enthaelt die Kennung des Quellbilds und ein Kuerzel des Ausschnitts: Aendert sich eines, entsteht ein neues Bild."""
    u, v, k = raum['blick'], PH / 2, KANTE
    if raum['id'] in AUSSCHNITT and (len(AUSSCHNITT[raum['id']]) < 4 or AUSSCHNITT[raum['id']][3] in nach_id):
        u, v, k, *quelle = AUSSCHNITT[raum['id']]
        b = nach_id[quelle[0]]['bild'] if quelle else raum['bild']
    else:
        b = raum['bild']
    if not b or b.startswith('data:'):
        return None
    pfad = os.path.normpath(os.path.join(wurzel, b.split('?')[0]))
    m = re.search(r'-([A-Z0-9]{6,12})\.\w+$', b)
    if m:
        kennung = m.group(1)
    elif os.path.exists(pfad):
        with open(pfad, 'rb') as fh:
            kennung = hashlib.sha256(fh.read()).hexdigest()[:8]
    else:
        return None
    schnitt = hashlib.sha256(f'{u:g} {v:g} {k:g} {BREITE} {GUETE}'.encode()).hexdigest()[:3]
    return f'{raum["id"]}-{kennung}-{schnitt}', pfad, (u, v, k)


def schneide(pfad, schnitt):
    """quadratischer Ausschnitt aus dem Rundbild (waagrecht umlaufend) -> (kleines WebP als Bytes, zeigt es etwas?)"""
    from PIL import Image, ImageStat
    u, v, k = schnitt
    with Image.open(pfad) as im:
        im = im.convert('RGB')
        f = im.width / PW
        kante = min(round(k * f), im.height)
        x = round(u * f - kante / 2) % im.width
        y = min(max(0, round(v * im.height / PH - kante / 2)), im.height - kante)
        if x + kante > im.width:                              # ueber den Rand: rechts das linke Stueck anfuegen
            neu = Image.new('RGB', (kante, kante))
            r = im.width - x
            neu.paste(im.crop((x, y, im.width, y + kante)), (0, 0))
            neu.paste(im.crop((0, y, kante - r, y + kante)), (r, 0))
        else:
            neu = im.crop((x, y, x + kante, y + kante))
        neu = neu.resize((BREITE, BREITE), Image.LANCZOS)
        puffer = io.BytesIO()
        neu.save(puffer, 'WEBP', quality=GUETE, method=6)
        return puffer.getvalue(), ImageStat.Stat(neu.convert('L')).stddev[0] >= KONTRAST
