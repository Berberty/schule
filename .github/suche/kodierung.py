"""Schreibweise des Suchverzeichnisses: Falten, Zahlen, Wort- und Fundstellenbloecke, die zwei JSON-Dateien.

Das Gegenstueck im Browser (Suchseite) muss genau dieselben Regeln benutzen. Wer hier etwas aendert,
zaehlt VERSION hoch und aendert die Suchseite mit.
"""
import hashlib
import json
import unicodedata

VERSION = 1
BLOCK = 256                                                   # Woerter je Block
AL = [chr(c) for c in range(35, 127) if chr(c) != '\\']       # 91 Zeichen, alle ohne Umschreibung in JSON
N = len(AL)
NR = {c: i for i, c in enumerate(AL)}
EINS, ZWEI = 60, 29 * N                                       # Zahlenbereich mit einem bzw. zwei Zeichen
GRENZE = EINS + ZWEI + 2 * N * N                              # ab hier reichen drei Zeichen nicht mehr
VORN_MAX = 60


def falte(wort):
    """Suchschluessel: klein, ss statt Eszett, ohne Akzente und Umlautpunkte, ohne weiche Trennzeichen."""
    w = wort.lower().replace('ß', 'ss').replace('æ', 'ae').replace('œ', 'oe').replace('\xad', '')
    if w.isascii():
        return w
    return ''.join(c for c in unicodedata.normalize('NFD', w) if not unicodedata.combining(c))


def zahl(x):
    if x < EINS:
        return AL[x]
    x -= EINS
    if x < ZWEI:
        return AL[60 + x // N] + AL[x % N]
    x -= ZWEI
    if x >= 2 * N * N:
        raise ValueError('Fundstelle zu gross fuer Format 1 – zu viele Orte, das Format muss erweitert werden')
    return AL[89 + x // (N * N)] + AL[x // N % N] + AL[x % N]


def zahlen(s):
    i = 0
    while i < len(s):
        a = NR[s[i]]
        if a < 60:
            yield a
            i += 1
        elif a < 89:
            yield EINS + (a - 60) * N + NR[s[i + 1]]
            i += 2
        else:
            yield EINS + ZWEI + (a - 89) * N * N + NR[s[i + 1]] * N + NR[s[i + 2]]
            i += 3


def stellen_schreiben(orte):
    """[(ort, stark), …] aufsteigend nach ort -> Zeichenkette"""
    aus, vor = [], -1
    for o, stark in orte:
        aus.append(zahl(2 * (o - vor - 1) + (1 if stark else 0)))
        vor = o
    return ''.join(aus)


def stellen_lesen(s):
    aus, vor = [], -1
    for x in zahlen(s):
        vor += x // 2 + 1
        aus.append((vor, x & 1))
    return aus


def bloecke_schreiben(eintraege):
    """[(wort, [(ort, stark), …]), …] in Dateireihenfolge -> (w-Bloecke, f-Bloecke)"""
    wb, fb = [], []
    for i in range(0, len(eintraege), BLOCK):
        w, f, vor = [], [], ''
        for wort, orte in eintraege[i:i + BLOCK]:
            k = 0
            while k < VORN_MAX and k < len(wort) and k < len(vor) and wort[k] == vor[k]:
                k += 1
            w.append(AL[k] + wort[k:])
            f.append(stellen_schreiben(orte))
            vor = wort
        wb.append(' '.join(w))
        fb.append(' '.join(f))
    return wb, fb


def bloecke_lesen(wb, fb):
    aus = []
    for w, f in zip(wb, fb, strict=True):
        vor = ''
        for a, b in zip(w.split(' '), f.split(' '), strict=True):
            vor = vor[:NR[a[0]]] + a[1:]
            aus.append((vor, stellen_lesen(b)))
    return aus


def ordnung(wort):
    return falte(wort), wort


def _j(x):
    return json.dumps(x, ensure_ascii=False, separators=(',', ':'))


def _zeilen(liste):
    return '[\n' + ',\n'.join(_j(x) for x in liste) + '\n]' if liste else '[]'


def dateien(arten, seiten, orte, gleich, eintraege, ueberall=()):
    """ueberall: Woerter, die auf zu vielen Seiten stehen und deshalb kein Verzeichnis haben (die Suche laesst sie beiseite)
    -> (Text suche-orte.json, Text suche-woerter.json); ein Datensatz je Zeile, beide mit demselben Stand"""
    wb, fb = bloecke_schreiben(eintraege)
    ueberall = sorted({falte(w) for w in ueberall})

    def bau(stand):
        s = f'"stand":"{stand}",\n' if stand else ''
        return (f'{{"v":{VERSION},\n{s}"arten":{_j(arten)},\n"seiten":{_zeilen(seiten)},\n"orte":{_zeilen(orte)},\n"gleich":{_zeilen(gleich)}}}\n',
                f'{{"v":{VERSION},\n{s}"n":{len(orte)},\n"w":{_zeilen(wb)},\n"f":{_zeilen(fb)},\n"u":{_j(ueberall)}}}\n')
    stand = hashlib.sha256('\0'.join(bau('')).encode()).hexdigest()[:12]
    return bau(stand)
