"""Mathe 5–13: Schulaufgabentrainer-Knopf auf der Startseite über die ganze Breite (Norbert 12.12.2026). Wiederholbar."""
import sys
T = '<style id="sat-breit-stil">.sat-k{max-width:none!important}.ks-kopf>.sat-k{grid-column:1/-1}</style>'
for k in ['5','6','7','8','9','10','11','12','13']:
    p = f'{sys.argv[1]}/mathe-{k}.html'; s = open(p, encoding='utf-8').read()
    if 'id="sat-breit-stil"' in s: continue
    a = '<style id="sat-knopf-stil">'
    assert s.count(a) == 1, p
    s = s.replace(a, T + a); open(p, 'w', encoding='utf-8').write(s); print('ok', p)
