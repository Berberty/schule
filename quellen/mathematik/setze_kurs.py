# Setzt course<n>p.js in die zuletzt gebaute Seite ein → /tmp/ek/mathe-<n>p.html (zum Prüfen) und /tmp/ek/mathe-<n>.html (zum Hochladen)
import sys
for n in sys.argv[1:]:
    s = open(f'/home/claude/mathe-basis/mathe-{n}.html', encoding='utf-8').read(); alt = open(f'course{n}p.vor_einstieg.js', encoding='utf-8').read(); neu = open(f'course{n}p.js', encoding='utf-8').read()
    assert s.count(alt) == 1, n; t = s.replace(alt, neu)
    for z in (f'/tmp/ek/mathe-{n}p.html', f'/tmp/ek/mathe-{n}.html'): open(z, 'w', encoding='utf-8').write(t)
    print(n, len(t))
