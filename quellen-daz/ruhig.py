# Ruhige Kopfleiste (zentral, Commit 499a98d): gleich breite Ziffern für Uhr und Punkte
import sys, pathlib
S = '<style id="uhr-ruhig">#time,#pts{font-variant-numeric:tabular-nums}#readout{flex:none;min-width:2.9rem}</style>\n'
n = 0
for f in sys.argv[1:]:
    p = pathlib.Path(f); t = p.read_text(encoding='utf8')
    if 'uhr-ruhig' in t or 'id="time"' not in t: continue
    i = t.index('<style id="npm-stil">'); p.write_text(t[:i] + S + t[i:], encoding='utf8'); n += 1
print('Kopfleiste ruhig:', n)
