#!/usr/bin/env python3
"""Baut das Suchverzeichnis der Lernplattform aus den fertigen Seiten.

    python3 .github/suche/suchindex.py [--wurzel <klon>] [--ausgabe <ordner>] [--stichworte <datei>] [--kerne N]

Liest alle *.html unter der Wurzel (Voreinstellung: zwei Ordner ueber diesem Skript) und schreibt suche-orte.json,
suche-woerter.json und suche-bilder/*.webp in den Ausgabeordner (Voreinstellung: die Wurzel). Nur Standardbibliothek,
fuer neue Vorschaubilder zusaetzlich Pillow, wenn vorhanden. Gleiche Seiten ergeben immer byteweise gleiche Dateien.

Rueckgabe 0 = geschrieben, 1 = Selbstschutz (nichts geschrieben), 2 = falscher Aufruf.
"""
import argparse
import collections
import functools
import json
import multiprocessing
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extrakt
import kodierung
import museum
import taxonomie
import zerleger

# ---------------------------------------------------------------- Stellschrauben
OBERFLAECHE_LANG = 8       # Text mit >= 4 Woertern auf so vielen Seiten: Bedienoberflaeche, zaehlt nicht
OBERFLAECHE_KURZ = 40      # kuerzerer Text auf so vielen Seiten: ebenso
OBERFLAECHE_JS = 4         # Skripttext einer Kursseite, der zu keiner Station gehoert
OBERFLAECHE_ST = 120       # Text in Stationen (Knopfbeschriftungen wie »Pruefen«)
OBERFLAECHE_GEMEINSAM = 40 # Text mit >= 4 Woertern in Stationen, der insgesamt auf so vielen Seiten steht (gemeinsame Bausteine)
OBERFLAECHE_KNOPF = 150    # kuerzerer Text in vielen Stationen, der insgesamt auf so vielen Seiten steht (»Naechste Station«)
OBERFLAECHE_NAME = 12      # kleingeschriebene Einzelwoerter ohne Umlaut (»ink sm«, »sparschwein«): Namen von Stilen und Zeichnungen
OBERFLAECHE_3D = 6         # Text auf so vielen 3D-Seiten: Meldungen der Grafikbibliothek
UEBERALL = 0.40            # Woerter auf mehr als diesem Anteil der Seiten weglassen
STARK_AB = 3               # so oft an einem Ort: Kernwort
KARTE_MAX = 120            # Zeile unter dem Seitennamen; mehr sprengt das Ziel von 130 kB (gesucht wird trotzdem in der ganzen Karte)
SKRIPT_MAX = 400_000       # groessere Skriptdateien neben der Seite sind Bibliotheken
# Selbstschutz
MIN_ORTE = 0.85            # weniger als dieser Anteil der bisherigen Orte: Abbruch
MAX_LEERE_KURSE = 0.05     # mehr Kursseiten ohne erkannte Station: Abbruch
# Hilfetexte der Lernseiten, die leicht abgewandelt vorkommen und deshalb nicht am Zaehlen scheitern
HILFETEXT = re.compile('|'.join((
    'führen ins Thema und zählen', 'Wertung: volle Punktzahl', 'Jede Folie stellt eine Aufgabe', 'Lehrkraft-Modus', 'Lehrkraft-Ansicht',
    '^Prüfansicht', 'Alle (?:Stationen und )?Folien sind frei', 'Du kannst gleich weitermachen', 'halbe Punktzahl', 'volle[rn]? Punktzahl',
    'gelb markierten Stationen', 'noch nicht alle Stationen', 'Noch einmal: ')))
KLEIN = 200                # unter so vielen Seiten (Tests) keine Oberflaechen-Erkennung

MUSEUMSSEITE = 'museum.html'


class Abbruch(Exception):
    """Selbstschutz: Die alten Dateien bleiben, wie sie sind."""


class Meldungen:
    def __init__(self):
        self.warnungen, self.hinweise = [], []

    def warnung(self, t):
        self.warnungen.append(t)

    def hinweis(self, t):
        self.hinweise.append(t)

    def ausgeben(self):
        github = bool(os.environ.get('GITHUB_ACTIONS'))
        for t in self.warnungen:
            print(('::warning::' if github else 'WARNUNG  ') + t)
        for t in self.hinweise:
            print('Hinweis  ' + t)


# ---------------------------------------------------------------- 1. Seiten lesen (laeuft auf allen Kernen)
def lies_datei(wurzel, fehlend, name):
    """eigene Skriptdatei neben einer Seite; Bibliotheken nicht, fehlende Dateien kommen in die Liste fehlend"""
    pfad = os.path.join(wurzel, name)
    if '/lib/' in name:
        return ''
    if not os.path.isfile(pfad):
        fehlend.append(name)
        return ''
    if os.path.getsize(pfad) > SKRIPT_MAX:
        return ''
    with open(pfad, encoding='utf-8', errors='replace') as fh:
        t = fh.read()
    return re.sub(r'base64,[A-Za-z0-9+/=]{40,}', '', t)


TEILE = re.compile(rb'<!--teile-->\n(.*?)<!--/teile-->', re.S)
STUECK = re.compile(rb'<script(?: src="gemeinsam/(teil-\w+\.js)")?>(.*?)</script>\n', re.S)


def teile_rein(roh, wurzel, fehlend):
    """Programmteile, die schlank.py --teilen nach gemeinsam/ ausgelagert hat, für das Lesen wieder in die Seite setzen (ein Skript wie vorher)"""
    def block(m):
        aus = []
        for i, s in enumerate(STUECK.finditer(re.sub(rb'<script type="text/plain"[^>]*>[^<]*</script>\n', b'', m.group(1), count=1))):
            x = s.group(2)
            if s.group(1):
                n = 'gemeinsam/' + s.group(1).decode()
                try:
                    with open(os.path.join(wurzel, n), 'rb') as fh:
                        x = fh.read()
                except OSError:
                    fehlend.append(n)
                    continue
            aus.append(x.split(b'/*teil*/', 1)[-1] if s.group(1) or i else x)
        return b'<script>' + b''.join(aus) + b'</script>'
    return TEILE.sub(block, roh) if b'<!--teile-->' in roh else roh


def lies_seite(wurzel, grund, auftrag):
    """eine Seite: (Name, Einordnungsdaten, Inhalt, Museumsraeume, Fehler)"""
    name, pfad = auftrag
    fehler, fehlend = [], []
    try:
        with open(pfad, 'rb') as fh:
            roh = teile_rein(fh.read(), wurzel, fehlend)
    except OSError as e:
        return name, taxonomie.leer(), None, None, [f'{name}: nicht lesbar ({e.strerror})']
    try:
        ein = taxonomie.lies_seite(name, roh, grund)
    except Exception as e:                                    # eine kaputte Seite darf den Lauf nicht stoppen
        ein = taxonomie.leer()
        fehler.append(f'{name}: Einordnung nicht lesbar ({type(e).__name__}: {e})')
    inhalt = raeume = None
    try:
        if name == MUSEUMSSEITE:
            s = extrakt.B64.sub(b'', extrakt.B64A.sub(b'', roh)).decode('utf-8', 'replace')
            js = '\n;\n'.join(m.group(2) for m in extrakt.BLOCK.finditer(s) if m.group(2) is not None and 'json' not in m.group(1) and 'src=' not in m.group(1))
            raeume = museum.lies_museum(js)
        inhalt = extrakt.seite(name, roh, nur_karten=name == MUSEUMSSEITE or name in taxonomie.NEIN or name in taxonomie.NUR_TITEL, lies_datei=functools.partial(lies_datei, wurzel, fehlend))
        fehler += [f'{name}: Skriptdatei {d} fehlt, ihre Texte und Räume auch (im Ablauf unter sparse-checkout ergänzen?)' for d in fehlend]
        inhalt['3d'] = b'WebGLRenderer' in roh
    except museum.MuseumFehler as e:
        raeume = str(e)
    except Exception as e:
        fehler.append(f'{name}: Inhalt nicht lesbar ({type(e).__name__}: {e}); nur der Titel kommt ins Verzeichnis')
    return name, ein, inhalt, raeume, fehler


def lies_alle(wurzel, kerne=None, start=None):
    pfade = taxonomie.verzeichnis(wurzel)
    if 'index.html' not in pfade:
        raise Abbruch(f'In {wurzel} liegt keine index.html – ist das der Ordner mit den Lernseiten?')
    with open(pfade['index.html'], 'rb') as fh:
        try:
            grund = taxonomie.grunddaten(fh.read(), set(pfade))
        except KeyError as e:
            raise Abbruch(f'Startseite nicht auswertbar: Feld {e} fehlt im Datenblock <script id="daten">') from e
        except (ValueError, TypeError, AttributeError) as e:
            raise Abbruch(f'Startseite nicht auswertbar: {e}') from e
    auftraege = [(n, p) for n, p in pfade.items() if not taxonomie.ist_lehrkraft(n)]
    # grosse Seiten zuerst, damit am Ende nicht ein Kern allein weiterrechnet; das Ergebnis haengt nicht von der Reihenfolge ab
    auftraege.sort(key=lambda a: (-os.path.getsize(a[1]), a[0]))
    lies = functools.partial(lies_seite, wurzel, grund)
    kerne = kerne or len(os.sched_getaffinity(0)) if hasattr(os, 'sched_getaffinity') else kerne or os.cpu_count() or 1
    if kerne > 1 and len(auftraege) > 20:
        with multiprocessing.get_context(start).Pool(kerne) as pool:
            gelesen = list(pool.imap_unordered(lies, auftraege, chunksize=2))
    else:
        gelesen = [lies(a) for a in auftraege]
    gelesen.sort(key=lambda x: x[0])
    return grund, gelesen


# ---------------------------------------------------------------- 2. Texte aussortieren, die nur Oberflaeche sind
def oberflaeche(inhalte):
    """-> Funktion (Text, Einheit, ist 3D-Seite) -> gehoert zur Oberflaeche?"""
    if len(inhalte) < KLEIN:
        return lambda t, k, d: t.startswith('THREE.') or bool(HILFETEXT.search(t))
    df, st, dd, alle = (collections.Counter() for _ in range(4))
    ist_name = re.compile(r'[a-z][a-z0-9\-]*(?: [a-z0-9\-]+){0,2}').fullmatch
    for x in inhalte:
        alle.update({t for t, _, _ in x['texte']})
        df.update({(t, k == -2) for t, k, _ in x['texte'] if k < 0})
        st.update({t for t, k, _ in x['texte'] if k >= 0})
        if x['3d']:
            dd.update({t for t, k, _ in x['texte'] if k < 0})
    namen = {t for t, n in alle.items() if n >= OBERFLAECHE_NAME and ist_name(t) or HILFETEXT.search(t)}
    seite = namen | {t for (t, js), n in df.items() if not js and (n >= OBERFLAECHE_KURZ or n >= OBERFLAECHE_LANG and len(t.split()) >= 4)}
    skript = {t for (t, js), n in df.items() if js and n >= OBERFLAECHE_JS} | seite

    def gemeinsam(t, n):
        # Zeichnungen und Bausteine liegen als Vorrat auf allen Seiten eines Fachs. Gehoert ein Text dort nur zu den Stationen
        # weniger Seiten (»Ein Stall in einer Felshöhle bei Betlehem …«), ist er Inhalt, sonst Bedienung.
        a = alle[t]
        if len(t.split()) >= 4:
            return a >= OBERFLAECHE_GEMEINSAM and (a >= OBERFLAECHE_KNOPF or n >= 0.08 * a or zerleger.MARK in t)
        return a >= OBERFLAECHE_KNOPF and n >= OBERFLAECHE_ST / 6
    station = namen | {t for t, n in st.items() if n >= OBERFLAECHE_ST or gemeinsam(t, n)}
    grafik = {t for t, n in dd.items() if n >= OBERFLAECHE_3D}
    return lambda t, k, d: t in (station if k >= 0 else skript if k == -2 else seite) or k < 0 and d and (t in grafik or t.startswith('THREE.'))


# ---------------------------------------------------------------- 3. Stichworte von Hand
def lies_stichworte(pfad, melde):
    leer = {'museum': {}, 'experimente': {}, 'seiten': {}, 'gleich': []}
    if not os.path.exists(pfad):
        melde.hinweis(f'{os.path.basename(pfad)} fehlt – Verzeichnis ohne Hand-Stichwörter')
        return leer
    try:
        with open(pfad, encoding='utf-8') as fh:
            d = json.load(fh)
        if not isinstance(d, dict):
            raise ValueError('kein Objekt')
    except (OSError, ValueError) as e:
        melde.warnung(f'{os.path.basename(pfad)} nicht lesbar ({e}) – Verzeichnis ohne Hand-Stichwörter')
        return leer
    for k in sorted(d.keys() - leer.keys()):
        if not k.startswith('_'):
            melde.warnung(f'stichworte.json: unbekannter Abschnitt „{k}“')

    def liste(x, wo):
        if not isinstance(x, list):
            melde.warnung(f'stichworte.json, {wo}: Liste erwartet')
            return []
        aus = []
        for w in x:
            if not isinstance(w, str):
                melde.warnung(f'stichworte.json, {wo}: Text erwartet, nicht {w!r}')
                continue
            w = re.sub(r'\s+', ' ', w.replace('|', ' ').replace('¦', ' ')).strip()
            if w and w not in aus:
                aus.append(w)
        return aus
    for k in ('museum', 'experimente', 'seiten'):
        x = d.get(k) or {}
        if not isinstance(x, dict):
            melde.warnung(f'stichworte.json: Abschnitt „{k}“ muss ein Objekt sein')
            x = {}
        leer[k] = {s: liste(v, f'{k} „{s}“') for s, v in x.items() if not s.startswith('_')}
    for i, g in enumerate(liste_oder_leer(d.get('gleich')), 1):
        g = list(dict.fromkeys(w.lower() for w in liste(g, f'gleich, Zeile {i}')))
        if len(g) > 1:
            leer['gleich'].append(g)
        else:
            melde.warnung(f'stichworte.json, gleich, Zeile {i}: braucht mindestens zwei Wörter')
    leer['gleich'].sort(key=lambda g: [kodierung.ordnung(w) for w in g])
    return leer


def liste_oder_leer(x):
    return x if isinstance(x, list) else []


# ---------------------------------------------------------------- 4. Orte zusammenstellen
class Ort:
    __slots__ = ('seite', 'nr', 'titel', 'ziel', 'zusatz', 'bild', 'hand', 'tafeln', 'stark', 'texte')

    def __init__(self, seite, nr=0, titel='', ziel='', zusatz='', bild='', tafeln=()):
        self.seite, self.nr, self.titel, self.ziel, self.zusatz, self.bild = seite, nr, titel, ziel, zusatz, bild
        self.hand, self.tafeln = [], list(dict.fromkeys(tafeln))
        self.stark = [titel, *self.tafeln]                    # Texte, deren Woerter hier Kernwoerter sind
        self.texte = []                                       # [(Text, Anzahl)]


def kuerze(s, n):
    if len(s) <= n:
        return s
    s = s[:n]
    return re.sub(r'[\s,;:·–(„-]+$', '', s[:s.rindex(' ')] if ' ' in s[n // 2:] else s) + ' …'


def kartentext(name, e, karte):
    """kurze Zeile unter dem Seitennamen: Karte der Klassenseite, sonst Kapitel und Stichworte des Lehrplans, sonst Beschreibung"""
    teile = [*(karte[:1] if karte else []), *e['kapitel'], *(karte[1:] if karte else []), *([] if karte and len(karte) > 1 else e['stichworte'])]
    if not any(teile):
        teile = [e['beschreibung']]
    aus = []
    for t in teile:
        t = ' · '.join(x for x in re.split(r'\s+·\s+', t) if not re.search(r'^(?:Lernbereich [\d.]+|ca\. \d+ Std\.?|\d+ (?:Stationen|Std\.?|Aufgaben|Folien)|Lernpfad „.*“)$', x))
        t = re.sub(r'\s+([,;.:!?])', r'\1', t).strip()
        if t and t != name and not any(t in x for x in aus):
            aus.append(t)
    return ' · '.join(aus)


def lernpfade(raeume):
    """Mitmachen-Seite (und Experiment) -> Lernpfad, aus den Verweisen der Museumsraeume"""
    einzeln, seiten = {}, collections.defaultdict(collections.Counter)
    for r in raeume:
        if r['mitmachen'] and r['lernpfad']:
            einzeln.setdefault(r['mitmachen'][0], r['lernpfad'])
            seiten[r['mitmachen'][0].split('#')[0]][r['lernpfad']] += 1
    return einzeln, {s: min(c, key=lambda k: (-c[k], k)) for s, c in seiten.items()}


def baue_orte(gelesen, einordnung, raeume, stich, bilder, melde, reihe=()):
    """-> (Seitenzeilen, Orte). reihe: Dateinamen des vorigen Verzeichnisses. Sie behalten ihren Platz, neue Seiten kommen hinten dran,
    sonst verschoebe jede neue Seite alle Ortsnummern dahinter und das Repo wuechse unnoetig."""
    inhalt = {n: x for n, _, x, _, _ in gelesen}
    karten = {}
    for n in sorted(inhalt):                                  # beste Karte: die laengste mit Leitfrage und Themen
        for z, t, rest in (inhalt[n] or {}).get('karten', ()):
            if t and '${' not in t and (z not in karten or len(' '.join(rest)) > len(' '.join(karten[z][1:]))):
                karten[z] = [t, *rest]
    ist_ui = oberflaeche([x for n, x in inhalt.items() if x and x['texte'] and einordnung[n]['aufnehmen']])
    pfad_exp, pfad_seite = lernpfade(raeume)
    seiten, orte = [], []
    platz = {n: i for i, n in enumerate(reihe)}
    for datei in sorted((n for n, e in einordnung.items() if e['aufnehmen']), key=lambda n: (platz.get(n, len(platz)), n)):
        e, x, s = einordnung[datei], inhalt[datei], len(seiten)
        name = e['name'] or e['title'] or datei[:-5]
        k = kartentext(name, e, karten.get(datei))
        kl = {'Museum': 'M', 'Allgemein': 'A'}.get(e['bereich'], 'S')
        seiten.append([datei, name, e['anzeige'] or ('Allgemein' if kl == 'A' else ''), kl, e['art'], '+'.join(f for f in e['fach_kurz'] if f), e['klasse_min'], e['klasse_max'], kuerze(k, KARTE_MAX)])
        haupt = Ort(s)
        haupt.stark += [name, e['title'], e['h1'], k, *karten.get(datei, ()), *e['kapitel'], *e['stichworte']]
        art = {'AR-Experiment': 'AR-Experiment · Augmented Reality', 'Kapitel': '', 'Klassenseite': '', 'Fachseite': '', 'Themenseite': ''}.get(e['art'], e['art'])
        haupt.texte.append((f"{art} · {e['beschreibung']}", 1))
        orte.append(haupt)
        if datei == MUSEUMSSEITE:
            haupt.texte.append((' · '.join(dict.fromkeys(t for r in raeume for t in (r['thema'], r['lernpfad']))), 1))
            for i, r in enumerate(raeume, 1):
                doppelt = r['reise'] and sum(q['titel'] == r['titel'] and q['lernpfad'] == r['lernpfad'] for q in raeume) > 1
                o = Ort(s, i, r['titel'], '#' + r['id'], r['lernpfad'] + (' · ' + r['reise'] if doppelt else ''), bilder.get(r['id'], ''), [t for t, _, _ in r['tafeln']])
                o.texte = [(' · '.join([r['lernpfad'], r['thema'], r['reise']]), 1)] + [(t, 1) for _, t, _ in r['tafeln']] + [(f'{a}. {b}', 1) for a, b, _ in r['links']] + [(t, 1) for t in r['raetsel']]
                orte.append(o)
            continue
        if not x:
            continue
        eigene = []
        for i, (t, ziel, knoepfe, *unter) in enumerate(x['einheiten'], 1):
            zusatz = pfad_exp.get(datei + ziel) or pfad_seite.get(datei, '') if e['art'] == 'Mitmachen' else ''
            eigene.append(Ort(s, i, t, ziel, zusatz, '', knoepfe))
            eigene[-1].hand += [y for u in unter for y in dict.fromkeys(z.strip() for z in re.split(r'[,;·]| und ', u)) if len(y) > 2]
            if zusatz:
                eigene[-1].texte.append((zusatz, 1))
        orte += eigene
        if e['art'] == 'Mitmachen' and pfad_seite.get(datei):
            haupt.texte.append((pfad_seite[datei], 1))
        for t, z in x['heads']:
            if not ist_ui(t, -1, x['3d']) and not eigene:
                haupt.stark.append(t)
        for t, k, n in x['texte']:
            if not ist_ui(t, k, x['3d']):
                (eigene[k] if k >= 0 else haupt).texte.append((t, n))
    # Hand-Stichwoerter
    benutzt = set()
    for o in orte:
        d = seiten[o.seite][0]
        schluessel = [('seiten', d)] if not o.nr else [('seiten', f'{d}#{o.titel}'), ('seiten', f'{d}#st={o.nr}')]
        if o.ziel:
            schluessel += [('museum', o.ziel[1:])] if d == MUSEUMSSEITE else [('experimente', d + o.ziel), ('seiten', d + o.ziel)]
        for a in dict.fromkeys(schluessel):
            if a[1] in stich[a[0]] and a not in benutzt:
                benutzt.add(a)
                o.hand += [w for w in stich[a[0]][a[1]] if w not in o.hand]
        o.stark += o.hand
    for a in ('museum', 'experimente', 'seiten'):
        for k in stich[a]:
            if (a, k) not in benutzt:
                d = k.split('#')[0]
                melde.warnung(f'stichworte.json, {a}: „{k}“ gibt es nicht' + (f' ({einordnung[d]["grund"]})' if a != 'museum' and d in einordnung and einordnung[d]['grund'] else ''))
    if stich['museum']:
        ohne = [r['id'] for r in raeume if not stich['museum'].get(r['id'])]
        if ohne:
            melde.hinweis('Museumsräume ohne Hand-Stichwörter: ' + ', '.join(ohne))
    return seiten, orte


# ---------------------------------------------------------------- 5. Woerter
def anzeigeform(formen):
    """formen: Schreibung -> [mitten im Satz, am Satzanfang]. Substantivform bevorzugen, wenn sie nicht nur am Satzanfang steht."""
    klein = gross = mitten = 0
    rest = collections.Counter()
    for w, (m, a) in formen.items():
        if w.islower():
            klein += m + a
        elif w[:1].isupper() and w[1:].islower():
            gross += m + a
            mitten += m
        else:
            rest[w] += m + a
    if rest and max(rest.values()) >= max(klein, gross):       # DNA, pH, NaCl
        return min(rest, key=lambda w: (-rest[w], w))
    w = next(iter(formen)).lower()
    if not klein or mitten and mitten * 4 >= klein:
        return w[:1].upper() + w[1:]
    return w


def baue_woerter(orte, zahl_seiten):
    """-> [(Wort, [(Ort, stark)])] in Dateireihenfolge"""
    zerlegt = {}

    def woerter(t):
        r = zerlegt.get(t)
        if r is None:
            r = zerlegt[t] = extrakt.woerter(t)
        return r
    stellen = collections.defaultdict(list)
    formen = collections.defaultdict(dict)
    auf_seite = collections.defaultdict(set)
    for nr, o in enumerate(orte):
        zahl = collections.Counter()
        for t, n in [*o.texte, *((t, STARK_AB) for t in o.stark if t)]:
            for w, anfang in woerter(t):
                k = w.lower()
                zahl[k] += n
                formen[k].setdefault(w, [0, 0])[anfang] += 1
        for k in zahl:
            stellen[k].append((nr, zahl[k] >= STARK_AB))
            auf_seite[k].add(o.seite)
    grenze = max(UEBERALL * zahl_seiten, 5)
    aus = [(anzeigeform(formen[k]), s) for k, s in stellen.items() if len(auf_seite[k]) <= grenze]
    weg = sorted(k for k in stellen if len(auf_seite[k]) > grenze)
    aus.sort(key=lambda x: kodierung.ordnung(x[0]))
    return aus, weg


# ---------------------------------------------------------------- 6. Pruefen und schreiben
def pruefe_rueckweg(text_orte, text_woerter, eintraege, zahl_orte):
    try:
        a, b = json.loads(text_orte), json.loads(text_woerter)
        gut = a['stand'] == b['stand'] and b['n'] == len(a['orte']) == zahl_orte and all(o[0] < len(a['seiten']) for o in a['orte']) \
            and all(s[4] < len(a['arten']) for s in a['seiten']) \
            and kodierung.bloecke_lesen(b['w'], b['f']) == [(w, [(o, int(s)) for o, s in L]) for w, L in eintraege]
    except (ValueError, KeyError, IndexError, TypeError) as e:
        raise Abbruch(f'Rücklesen: Das eigene Verzeichnis ist nicht lesbar ({type(e).__name__}: {e}).') from e
    if not gut:
        raise Abbruch('Rücklesen: Das Verzeichnis enthält nicht, was hineingeschrieben wurde.')


def altes_verzeichnis(ausgabe, melde):
    """-> (Dateinamen in ihrer Reihenfolge, Zahl der Orte)"""
    pfad = os.path.join(ausgabe, 'suche-orte.json')
    if not os.path.exists(pfad):
        return [], 0
    try:
        with open(pfad, encoding='utf-8') as fh:
            d = json.load(fh)
        return [str(s[0]) for s in d['seiten']], len(d['orte'])
    except (OSError, ValueError, KeyError, TypeError, IndexError) as e:
        melde.warnung(f'altes suche-orte.json nicht lesbar ({type(e).__name__}) – kein Vergleich möglich')
        return [], 0


def schreibe(pfad, inhalt):
    with open(pfad + '.tmp', 'wb') as fh:
        fh.write(inhalt if isinstance(inhalt, bytes) else inhalt.encode('utf-8'))
    os.replace(pfad + '.tmp', pfad)


def vorschaubilder(raeume, wurzel, ausgabe, melde):
    """-> ({Raum: Name ohne Endung}, {Name: WebP-Bytes} der neuen Bilder). Schreibt noch nichts."""
    try:
        import PIL.Image  # noqa: F401
        from PIL import features
        kann = features.check('webp')
    except ImportError:
        kann = False
    ordner = os.path.join(ausgabe, 'suche-bilder')
    da = sorted(f[:-5] for f in os.listdir(ordner) if f.endswith('.webp')) if os.path.isdir(ordner) else []
    namen, neu, ausgelassen, nach_id = {}, {}, [], {r['id']: r for r in raeume}
    for r in raeume:
        alt = [n for n in da if n.rsplit('-', 2)[0] == r['id']]        # im Zweifel lieber das bisherige Bild als keines
        v = museum.vorschau(r, nach_id, wurzel)
        if not v:
            melde.warnung(f'Museumsraum „{r["id"]}“: kein Rundbild gefunden ({r["bild"] or "ohne Angabe"})')
            if alt:
                namen[r['id']] = alt[-1]
            continue
        name, pfad, schnitt = v
        if name not in da:
            try:
                if not kann:
                    raise ImportError
                neu[name], zeigt_etwas = museum.schneide(pfad, schnitt)
                if not zeigt_etwas:
                    melde.warnung(f'Museumsraum „{r["id"]}“: Vorschaubild ist fast einfarbig – in museum.py, AUSSCHNITT, eine bessere Stelle eintragen')
            except (ImportError, OSError, ValueError) as e:
                name = alt[-1] if alt else ''
                if isinstance(e, ImportError):
                    ausgelassen.append(r['id'])
                else:
                    melde.warnung(f'Museumsraum „{r["id"]}“: Rundbild {r["bild"]} fehlt oder ist nicht lesbar')
        if name:
            namen[r['id']] = name
    if ausgelassen:
        melde.hinweis(f'Pillow (mit WebP) fehlt – {len(ausgelassen)} Vorschaubilder nicht erneuert: {", ".join(ausgelassen)}')
    return namen, neu


def baue(wurzel, ausgabe, stichworte, kerne=None, start=None, melde=None):
    melde = melde or Meldungen()
    grund, gelesen = lies_alle(wurzel, kerne, start)
    for *_, fehler in gelesen:
        for f in fehler:
            melde.warnung(f)
    raeume = next((r for n, _, _, r, _ in gelesen if n == MUSEUMSSEITE), None)
    if not isinstance(raeume, tuple):
        raise Abbruch(raeume or 'museum.html fehlt oder ist nicht lesbar')
    raeume, hinweise = raeume
    for t in hinweise:
        melde.warnung(t)
    kurse = [(n, x) for n, _, x, _, _ in gelesen if x and x['kurs']]
    leer = [n for n, x in kurse if not x['einheiten']]
    for n in leer:
        melde.warnung(f'{n}: Kursseite, aber keine Station erkannt')
    if len(leer) > MAX_LEERE_KURSE * len(kurse):
        raise Abbruch(f'{len(leer)} von {len(kurse)} Kursseiten liefern keine Station – das Baumuster der Seiten hat sich wohl geändert (extrakt.py, stationen())')
    einordnung, warnungen = taxonomie.ordne(grund, {n: e for n, e, _, _, _ in gelesen})
    for d, t in warnungen:
        melde.warnung(f'{d}: {t}')
    einordnung = {e['datei']: e for e in einordnung}
    for d, e in einordnung.items():
        for w in e['widerspruch']:
            melde.hinweis(f'{d}: Einordnung widersprüchlich – {w}')
    for n, *_ in gelesen:                                     # Seite ohne lesbaren Titel
        if einordnung[n]['aufnehmen'] and not einordnung[n]['title']:
            melde.warnung(f'{n}: kein <title>')
    stich = lies_stichworte(stichworte, melde)
    bilder, neue_bilder = vorschaubilder(raeume, wurzel, ausgabe, melde)
    reihe, vorher = altes_verzeichnis(ausgabe, melde)
    seiten, orte = baue_orte(gelesen, einordnung, raeume, stich, bilder, melde, reihe)
    if len(orte) < MIN_ORTE * vorher:
        raise Abbruch(f'Nur {len(orte)} Orte statt bisher {vorher} – zu wenig, da ist wohl etwas kaputt. Ist es Absicht, die alte suche-orte.json löschen und neu starten.')
    eintraege, weg = baue_woerter(orte, len(seiten))
    arten = sorted({s[4] for s in seiten})
    seiten = [[*s[:4], arten.index(s[4]), *s[5:]] for s in seiten]
    zeilen = [[o.seite, o.titel, o.ziel, o.zusatz, o.bild, '|'.join(o.hand) + ('¦' + '|'.join(t.replace('|', '/') for t in o.tafeln) if o.tafeln else '')] for o in orte]
    try:
        text_orte, text_woerter = kodierung.dateien(arten, seiten, zeilen, stich['gleich'], eintraege, weg)
    except ValueError as e:
        raise Abbruch(str(e)) from e
    pruefe_rueckweg(text_orte, text_woerter, eintraege, len(orte))
    # ab hier wird geschrieben
    os.makedirs(ausgabe, exist_ok=True)
    ordner, soll = os.path.join(ausgabe, 'suche-bilder'), {n + '.webp' for n in bilder.values()}
    for name, daten in neue_bilder.items():
        os.makedirs(ordner, exist_ok=True)
        schreibe(os.path.join(ordner, name + '.webp'), daten)
    weg_bilder = [f for f in sorted(os.listdir(ordner)) if f.endswith(('.webp', '.tmp')) and f not in soll] if os.path.isdir(ordner) else []
    for f in weg_bilder:
        os.remove(os.path.join(ordner, f))
    schreibe(os.path.join(ausgabe, 'suche-woerter.json'), text_woerter)
    schreibe(os.path.join(ausgabe, 'suche-orte.json'), text_orte)
    return dict(seiten=len(seiten), orte=len(orte), woerter=len(eintraege), ueberall=weg, bilder_neu=len(neue_bilder), bilder_weg=len(weg_bilder), raeume=len(raeume),
                ausgeschlossen=sum(not e['aufnehmen'] for e in einordnung.values()), melde=melde)


def main(argv=None):
    hier = os.path.dirname(os.path.abspath(__file__))
    p = argparse.ArgumentParser(description='Baut das Suchverzeichnis der Lernplattform.')
    p.add_argument('--wurzel', default=os.path.dirname(os.path.dirname(hier)), help='Ordner mit den fertigen Seiten')
    p.add_argument('--ausgabe', help='Zielordner (Voreinstellung: die Wurzel)')
    p.add_argument('--stichworte', default=os.path.join(hier, 'stichworte.json'))
    p.add_argument('--kerne', type=int, help='Zahl der Prozesse (Voreinstellung: alle Kerne)')
    p.add_argument('--start', choices=['fork', 'spawn', 'forkserver'], help=argparse.SUPPRESS)
    a = p.parse_args(argv)
    t0 = time.time()
    melde = Meldungen()
    try:
        r = baue(os.path.abspath(a.wurzel), os.path.abspath(a.ausgabe or a.wurzel), a.stichworte, a.kerne, a.start, melde)
    except Abbruch as e:
        melde.ausgeben()
        print(('::error::' if os.environ.get('GITHUB_ACTIONS') else 'ABBRUCH  ') + str(e).rstrip('.') + '. Die bisherigen Dateien sind unverändert.', file=sys.stderr)
        return 1
    melde.ausgeben()
    print(f'{r["seiten"]} Seiten, {r["orte"]} Orte ({r["raeume"]} Museumsräume), {r["woerter"]} Wörter; {r["ausgeschlossen"]} Seiten nicht aufgenommen; '
          f'{r["bilder_neu"]} Vorschaubilder neu, {r["bilder_weg"]} gelöscht; {time.time() - t0:.1f} s')
    return 0


if __name__ == '__main__':
    sys.exit(main())
