#!/usr/bin/env python3
"""Setzt die Ausprobieren-Kästen und die Rückmeldung zu typischen Fehlern in mathe-<k>.html ein (wiederholbar).
Aufruf: python3 probier_patch.py <Ordner> 8 [9 …]
Der Block steht in geschweiften Klammern, damit Namen wie EX nicht mit Namen der Seite kollidieren (Mathe 12/13: EX = e-Funktion)."""
import sys, re, pathlib
d = pathlib.Path(__file__).parent
CSS = '<style id="erk-stil">' + (d / 'probier.css').read_text() + '</style>\n'
LIB, TYP = (d / 'probier_lib.js').read_text(), (d / 'probier_typ.js').read_text()
ordner = pathlib.Path(sys.argv[1])
for k in sys.argv[2:]:
    p = ordner / f'mathe-{k}.html'; s = p.read_text()
    s = re.sub(r'<style id="erk-stil">.*?</style>\n?', '', s, flags=re.S)
    s = re.sub(r'/\* ==PROBIER-TYP-A==.*?/\* ==PROBIER-TYP-Z== \*/\n?', '', s, flags=re.S)
    s = re.sub(r'/\* ==PROBIER-A== \*/.*?/\* ==PROBIER-Z== \*/\n?', '', s, flags=re.S)
    assert s.count('</head>') == 1 and s.count('\nconst COURSE = [') == 1 and s.count('\nstart();\n') == 1, k
    s = s.replace('</head>', CSS + '</head>', 1)
    typ = TYP
    if k in ('1-2', '3-4', '5'):  # Grundschule und Klasse 5: kein Bruchstrich, also auch kein Hinweis auf Zähler und Nenner
        typ = '\n'.join(z for z in TYP.split('\n') if 'Kehrwert' not in z) + '\n'
    s = s.replace('\nconst COURSE = [', '\n' + typ + 'const COURSE = [', 1)
    s = s.replace('\nstart();\n', '\n/* ==PROBIER-A== */\n{\n' + LIB + (d / f'probier{k}.js').read_text() + 'exAttach();\n}\n/* ==PROBIER-Z== */\nstart();\n', 1)
    for bad in ('localStorage.setItem', 'window.__'): assert bad not in s, (k, bad)
    p.write_text(s); print(p.name, len(s))
