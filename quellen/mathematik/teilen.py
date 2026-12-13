#!/usr/bin/env python3
"""Teilt lange Stationen in Mathematik 11–13 in zwei (Norbert 12.12.2026: „überschaubare Anzahl an Aufgaben“).
Schnitt jeweils vor einer Einstiegsaufgabe; Aufgaben und ihre Kennungen bleiben unverändert. Wiederholbar.
Aufruf: python3 teilen.py <Ordner>"""
import sys, re
# Klasse: [(alter Titel, neuer Titel Teil 1, Schnitt vor id, Titel Teil 2)]
TEIL = {
 11: [("Von der Sekante zur Tangente", "Von der Sekante zur Tangente", "g21", "Die Ableitung berechnen"),
      ("Ableitungsfunktion und Regeln", "Ableitungsfunktion und Regeln", "h31", "Tangente, Winkel, Geschwindigkeit"),
      ("Krümmung, Wendepunkte, Newton", "Krümmung und Wendepunkte", "j41", "Kurvendiskussion und Newton-Verfahren")],
 12: [("Stammfunktion und e-Funktion", "Stammfunktion", "a21", "Die e-Funktion und ln"),
      ("Produkt- und Kettenregel", "Produktregel", "b31", "Kettenregel"),
      ("Umkehrfunktion, Wurzel, Logarithmus", "Umkehrfunktion und Wurzel", "d41", "Die Logarithmusfunktion"),
      ("Binomialverteilung", "Bernoulli-Ketten", "f31", "Binomialverteilung"),
      ("Signifikanztest", "Signifikanztest", "g31", "Fehler beim Testen"),
      ("Skalarprodukt und Vektorprodukt", "Skalarprodukt", "i31", "Vektorprodukt")],
 13: [("Fläche und Integral", "Fläche und Integral", "a31", "Integralfunktion und Hauptsatz"),
      ("Integrieren und anwenden", "Integrieren und Flächen", "b41", "Integrale anwenden"),
      ("Normalverteilung", "Normalverteilung", "c31", "Sigma-Regeln und Verteilungsfunktion"),
      ("Ebenen", "Ebenen", "e31", "Ebenen: Lage und Winkel")]}
ordner = sys.argv[1].rstrip('/') + '/'
for k, L in TEIL.items():
    p = f'{ordner}mathe-{k}.html'; s = open(p, encoding='utf-8').read()
    c0 = s.index('const COURSE = [')
    for alt, t1, cut, t2 in L:
        if f"steps: [\n      {{\n        id: '{cut}'," in s[c0:]: continue   # schon geteilt
        m = re.search(r"\n    block: (\d+), title: '" + re.escape(alt) + r"', sub: '([^']*)',\n    steps: \[\n", s[c0:])
        assert m, (k, alt)
        a = c0 + m.start(); blk, sub = m.group(1), m.group(2)
        ende = s.index("\n    ]\n  }", a)   # Ende der Station
        schnitt = s.index(f"\n      }},\n      {{\n        id: '{cut}',", a); assert schnitt < ende, (k, cut)
        neu = f"\n      }}\n    ]\n  }},\n  {{\n    block: {blk}, title: '{t2}', sub: '{sub}',\n    steps: [\n      {{\n        id: '{cut}',"
        s = s[:schnitt] + neu + s[schnitt + len(f"\n      }},\n      {{\n        id: '{cut}',"):]
        s = s[:a] + s[a:].replace(f"title: '{alt}'", f"title: '{t1}'", 1)
    assert 'localStorage.setItem' not in s and 'window.__' not in s
    open(p, 'w', encoding='utf-8').write(s); print(p, len(s))
