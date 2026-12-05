#!/usr/bin/env python3
"""Nach jedem Bau, vor dem Hochladen – für alle Fach-Chats (Leitstelle, 05.12.2026); Abschrift von claude/zentrale-quellen/nachbau.py.
  python3 nachbau.py <seite.html> …   (etappen_streifen.py und marke.py liegen daneben)"""
import sys, pathlib, io, contextlib
W = pathlib.Path(__file__).parent

def laden(name):
    src = (W / name).read_text(encoding='utf8')
    src = src.split('\nfor f in sys.argv[1:]: patch(f)')[0].split("\nif __name__ == '__main__':")[0]
    ns = {'__name__': name}; exec(src, ns); return ns

ST, MA = laden('etappen_streifen.py'), laden('marke.py')
streifen = marke = 0
for d in sys.argv[1:]:
    p = pathlib.Path(d); t = p.read_text(encoding='utf8')
    if 'COURSE' in t and 'function folRest' not in t and 'function renderTop' in t:
        try:
            with contextlib.redirect_stdout(io.StringIO()): ST['patch'](str(p))
            streifen += 1
        except AssertionError as e:
            print('Leuchtstreifen passt nicht, bitte prüfen:', p.name, e.args[0][1:] if e.args else '')
    t = p.read_text(encoding='utf8'); t2, neu = MA['setzen'](t)
    if neu: p.write_text(t2, encoding='utf8'); marke += 1
print(f'Leuchtstreifen neu: {streifen} · Marke neu: {marke} · Seiten: {len(sys.argv) - 1}')
