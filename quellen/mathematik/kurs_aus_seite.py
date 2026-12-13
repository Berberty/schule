#!/usr/bin/env python3
"""Holt die Kursdatei (course….js) aus einer veröffentlichten Mathe-Seite zurück.

Seit dem 01.12.2026 sind die veröffentlichten Seiten mathe-5.html bis mathe-10.html die
maßgebliche Quelle ihrer Kurse: Sie enthalten die Einstiegsaufgaben (pts: 1, ein: 1) und die
auf 2 BE angehobenen Kapitelaufgaben, die in den älteren course….js der Lernpfad-Quellen fehlen.
Die Kursdatei steht wörtlich in der Seite, zwischen dem Kommentar „Die Stationen: Mathematik …“
und dem Kommentar „App: Zustand, Ablauf, Auswertung“.

Aufruf:
    python3 kurs_aus_seite.py mathe-8.html            # schreibt course8.js in den aktuellen Ordner
    python3 kurs_aus_seite.py mathe-8.html ziel.js    # schreibt in die genannte Datei

Danach: die Datei an die Stelle der bisherigen course….js der Lernpfad-Quellen legen, wie gewohnt
bauen und anschließend klassenseite2_mathe.py über die frisch gebaute Seite laufen lassen.
"""
import re
import sys

ANFANG = '/* ===================== Die Stationen: Mathematik'
ENDE = '/* ===== App: Zustand, Ablauf, Auswertung ===== */'


def kurs(seite):
    """Gibt den Text der Kursdatei zurück, wie er in der Seite steht."""
    assert seite.count(ANFANG) == 1, 'Anfang der Kursdatei nicht eindeutig gefunden'
    a = seite.index(ANFANG)
    assert seite.count(ENDE) == 1 and seite.index(ENDE) > a, 'Ende der Kursdatei nicht eindeutig gefunden'
    return seite[a:seite.index(ENDE)]


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    quelle = sys.argv[1]
    text = kurs(open(quelle, encoding='utf-8').read())
    m = re.search(r'mathe-([\d-]+)\.html$', quelle)
    ziel = sys.argv[2] if len(sys.argv) > 2 else 'course%s.js' % (m.group(1).replace('-', '') if m else '')
    open(ziel, 'w', encoding='utf-8').write(text)
    folien = len(re.findall(r"\n\s+id: '\w+', pts: \d", text))
    einstieg = len(re.findall(r"\n\s+id: '\w+', pts: 1, ein: 1", text))
    print('%s: %d Zeichen, %d Folien, davon %d Einstiegsaufgaben' % (ziel, len(text), folien, einstieg))
