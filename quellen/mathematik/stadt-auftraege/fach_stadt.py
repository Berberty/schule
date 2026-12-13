#!/usr/bin/env python3
"""Setzt die Kachel „Mathe-Stadt“ in mathematik.html ein (wiederholbar). Aufruf: python3 fach_stadt.py <mathematik.html>"""
import sys, re
p = sys.argv[1]; s = open(p).read()
s = re.sub(r'<style id="stadt-stil">.*?</style>\n?', '', s, flags=re.S); s = re.sub(r'<a class="stadt" id="mathe-stadt".*?</a>\n?', '', s, flags=re.S)
ICON = open('/home/claude/spiel/fach/icon.svg').read()   # fertige Brücke aus auf_bau.js (bauBild('bruecke', 18))
CSS = """<style id="stadt-stil">
.stadt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.35rem .9rem;align-items:center;padding:.7rem .85rem;border:2px solid var(--wg);border-radius:.9rem;background:linear-gradient(135deg,#1b2650,#121a36 60%);text-decoration:none;box-shadow:0 0 0 1px rgba(255,197,46,.15),0 6px 22px rgba(255,197,46,.12)}
.stadt .si{grid-row:span 2;width:6.4rem;height:auto;border-radius:.6rem;display:block}
.stadt b{font:700 1.35rem/1 var(--fd);letter-spacing:.08em;text-transform:uppercase;color:var(--wg)}
.stadt small{display:block;margin-top:.25rem;color:var(--ink);font-size:.92rem;line-height:1.3}
.stadt .sk{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .9rem;margin-top:.2rem}
.stadt .sk i{flex:0 0 100%;font-style:normal;color:var(--ink2);font-size:.82rem;line-height:1}
.stadt .kl{flex:1 1 19rem;display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:.3rem;max-width:26rem}
.stadt .kl span{display:flex;align-items:center;justify-content:center;height:2.1rem;border:1.5px solid var(--wg);border-radius:.55rem;color:var(--wg);font:700 1rem/1 var(--fd);font-variant-numeric:tabular-nums}
.stadt .los{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:2.3rem;padding:0 1.1rem;border-radius:1.2rem;background:var(--wg);color:#0a1126;font:700 .95rem/1 var(--fd);letter-spacing:.06em;text-transform:uppercase}
@media (max-width:420px){.stadt{gap:.35rem .7rem;padding:.6rem .7rem}.stadt .si{grid-row:auto;width:5.2rem}.stadt b{font-size:1.2rem}.stadt .kl{flex-basis:100%;max-width:none}.stadt .los{flex-basis:100%}}
</style>"""
# Die Kachel ist ein einziger Link zur Stadt; die Klassen wählt man dort (die Zahlen zeigen nur, für wen sie gedacht ist)
KACHEL = ('<a class="stadt" id="mathe-stadt" href="mathe-stadt.html">' + ICON +
  '<span><b>Mathe-Stadt</b><small>Schnitzeljagd zur Schulaufgabe: Wähle deine Stationen, ziehe durch die Stadt und bau an jeder Station eine Baustelle fertig.</small></span>'
  '<span class="sk"><i>Für die Klassen</i><span class="kl">' + ''.join(f'<span>{k}</span>' for k in range(5, 14)) + '</span><span class="los">Losziehen →</span></span></a>\n')
anker = '<section class="zwei" aria-label="Kompass und ILV">'
assert s.count(anker) == 1, 'Kompass-Abschnitt nicht gefunden'
s = s.replace(anker, KACHEL + anker, 1)
assert s.count('</head>') == 1
s = s.replace('</head>', CSS + '\n</head>', 1)
open(p, 'w').write(s); print(p, len(s))
