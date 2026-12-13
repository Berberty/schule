#!/usr/bin/env python3
"""Fachseite Mathematik (mathematik.html): die Ebene zwischen der zentralen Seite „Active Recall“ (index.html) und den Klassenseiten.
Aufruf: python3 fachseite_mathe.py <index.html der zentralen Seite> <Ausgabeordner>
Schriften, Grund-CSS, Kompass-Zeile und ILV-Knopf kommen wörtlich aus der zentralen Seite, Kapitel und Bilder aus klassenseite2_daten.py."""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from klassenseite2_daten import DATEN, BILD

ACC = '#5b8fff'                                    # Blauton der Mathematik (Farbregel der zentralen Seite)
KAPF = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a']   # Kapitelfarben der Klassenseiten
GRUND = ['1-2', '3-4']   # Grundschule: keine eigenen Karten, sondern als Zeile in der Karte der 5. Klasse (Norbert, 02.12.2026)
STUFEN = [('Unter- und Mittelstufe', 'Jahrgangsstufe 5 bis 10', ['5', '6', '7', '8', '9', '10']),
          ('Oberstufe', 'Jahrgangsstufe 11 bis 13', ['11', '12', '13'])]
PIC = {'1-2': 'formen', '3-4': 'wuerfel', '5': 'thermo', '6': 'aquarium', '7': 'streichholz', '8': 'handy',
       '9': 'leiter', '10': 'rad', '11': 'rampe', '12': 'solar', '13': 'schachtel'}   # je Klasse ein Alltagsbild aus einem ihrer Kapitel

CSS = """
.up{display:inline-flex;align-items:center;min-height:2.3rem;margin:-.5rem 0 .1rem;font:600 .9rem/1.2 var(--fd);letter-spacing:.12em;text-transform:uppercase;color:var(--el);text-decoration:none}
.ks-kl{font-style:normal;text-transform:none}
.zwei{display:grid;gap:.6rem;grid-template-columns:minmax(0,1fr);--acc:%(acc)s}
.wahl{margin:.2rem 0 -.45rem}
.kl{--acc:%(acc)s}
.jl{display:grid;gap:.75rem;grid-template-columns:minmax(0,1fr)}
.jg{--acc:%(acc)s;display:flex;flex-direction:column;gap:.6rem;padding:.85rem .9rem .9rem;background:linear-gradient(120deg,rgba(255,197,46,.22),rgba(255,197,46,.05) 62%%),#162147;border:2px solid rgba(255,197,46,.55);border-left:.6rem solid var(--acc);border-radius:.8rem;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.jg .pic{position:relative;width:5.4rem;height:5.4rem;margin:.3rem 0 0 .3rem}
.jn{position:absolute;left:-.6rem;top:-.6rem;min-width:1.95rem;height:1.95rem;padding:0 .4rem;border-radius:1rem;display:grid;place-items:center;background:var(--acc);color:#0a1126;font:700 1.2rem/1 var(--fd);box-shadow:0 0 0 3px var(--paper)}
.jg .tx b{font-size:1.9rem;white-space:nowrap}
.kp{list-style:none;margin:0;padding:0;display:grid;gap:.3rem}
.kp li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.55rem;align-items:center;font:600 .98rem/1.25 var(--fb)}
.kp i{width:1.4rem;height:1.4rem;border-radius:50%%;display:grid;place-items:center;background:var(--c);color:#0a1126;font:700 .9rem/1 var(--fd);font-style:normal}
.go{margin-top:auto;display:flex;align-items:center;justify-content:center;min-height:2.8rem;padding:.3rem 1rem;border-radius:.65rem;background:var(--acc);color:#0a1126;text-decoration:none;font:700 1.12rem/1 var(--fd);letter-spacing:.07em;text-transform:uppercase}
.gs{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .45rem;padding-top:.5rem;border-top:1px solid rgba(255,255,255,.14)}
.gs span{flex:1 0 100%%;color:var(--ink2);font-size:.82rem}
.gs a{display:inline-flex;align-items:center;gap:.4rem;min-height:2.15rem;padding:.25rem .8rem;border:1.5px solid var(--acc);border-radius:1.3rem;background:var(--paper);text-decoration:none;font:600 .9rem/1.2 var(--fb)}
.gs a::after{content:"→";font-weight:700;color:var(--acc)}
.zz{display:flex;flex-wrap:wrap;gap:.4rem}
.zz a{display:inline-flex;align-items:center;gap:.4rem;min-height:2.15rem;padding:.25rem .8rem;border-radius:1.3rem;background:var(--paper);text-decoration:none;font:600 .9rem/1.2 var(--fb)}
.zz a::after{content:"→";font-weight:700;color:var(--z)}
.zz .ex{--z:#3cc8d8;border:1.5px dashed #3cc8d8}
.zz .wg{--z:#ffc52e;border:1.5px solid #ffc52e}
@media (max-width:420px){.jg .tx b{font-size:1.6rem}}
@media (min-width:900px){.zwei{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}.jl{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1180px){.jl{grid-template-columns:repeat(3,minmax(0,1fr))}}
""" % {'acc': ACC}

def karte(k):
    d = DATEN['mathe-' + k]; z = d['zahl']; alt, pic = BILD[PIC[k]]
    h = f'<div class="jg"><div class="kopf"><span class="pic"><svg viewBox="0 0 96 96" role="img" aria-label="{alt}">{pic}</svg><span class="jn">{z}</span></span>'
    h += f'<span class="tx"><b>Mathematik {z}</b><small>{len(d["kap"])} Lernbereiche des Lehrplans</small></span></div><ol class="kp">'
    for i, kap in enumerate(d['kap']):
        h += f'<li style="--c:{KAPF[i % len(KAPF)]}"><i>{i + 1}</i><span>{kap["name"]}</span></li>'
    h += '</ol>'
    if k == '5': h += '<div class="gs"><span>Aus der Grundschule</span>' + ''.join(f'<a href="mathe-{g}.html" aria-label="Mathematik {DATEN["mathe-" + g]["zahl"]}">Klasse {DATEN["mathe-" + g]["zahl"]}</a>' for g in GRUND) + '</div>'
    h += f'<a class="go" href="mathe-{k}.html">Mathematik {z} öffnen&nbsp;→</a>'
    zus = ''
    if d['exp']: zus += f'<a class="ex" href="{d["exp"]["href"]}">Experimente</a>'
    if d['wg']: zus += f'<a class="wg" href="{d["wg"]["href"]}">Weiter gedacht</a>'
    return h + (f'<div class="zz">{zus}</div>' if zus else '') + '</div>'

def baue(index, ziel):
    s = pathlib.Path(index).read_text(encoding='utf-8')
    stil = s[s.index('<style>') + 7:s.index('</style>')]
    i = s.index('<div class="fach" style="--acc:' + ACC); j = s.index('<div class="fach"', i + 10)
    fach = s[i:j]
    kom = re.search(r'<a class="kom" href="grundwissen-mathe\.html">.*?</a>', fach, re.S).group(0)
    ilv = re.search(r'<details class="zus">.*?</details>', fach, re.S).group(0)
    kl = re.search(r'<nav class="kl".*?</nav>', fach, re.S).group(0)
    for k in GRUND: kl = re.sub(r'<a href="mathe-%s\.html"[^>]*>[^<]*</a>' % k, '', kl)   # seit PR #102 zeigt die zentrale Seite die Grundschule nicht mehr
    assert kl.count('<a ') == len(DATEN) - len(GRUND) == 9, kl.count('<a ')
    h = ('<!DOCTYPE html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
         '<title>Mathematik · Active Recall</title><meta name="description" content="Mathematik am bayerischen Gymnasium von der 5. bis zur 13. Jahrgangsstufe: alle Klassen und ihre Lernbereiche.">'
         f'<style>{stil}{CSS}</style></head>\n<body><main>\n'
         '<header><a class="up" href="index.html">← Active Recall</a><div class="eye">Gymnasium Bayern · LehrplanPLUS</div><h1>Mathematik</h1>'
         '<p class="lead">Von den negativen Zahlen bis zum Integral: der Lehrplan des bayerischen Gymnasiums von der 5. bis zur 13. Jahrgangsstufe. Wähle deine Klasse. Darunter steht, was in welchem Jahr dran ist.</p></header>\n'
         f'<p class="wahl" style="--acc:{ACC}">Jahrgangsstufe wählen</p>{kl}\n<section class="zwei" aria-label="Kompass und ILV">{kom}{ilv}</section>\n')
    for name, klein, ks in STUFEN:
        h += f'<div class="h2"><b>{name}</b><span>{klein}</span></div>\n<section class="jl" aria-label="{name}">' + ''.join(karte(k) for k in ks) + '</section>\n'
    h += '<footer>Alles läuft im Browser, ohne Anmeldung; gespeichert wird nichts.</footer>\n</main></body></html>\n'
    assert 'http://' not in h.replace('http://www.w3.org', '') and 'https://' not in h, 'nichts von außen laden'
    p = pathlib.Path(ziel) / 'mathematik.html'; p.write_text(h, encoding='utf-8'); print(p, len(h.encode('utf-8')), 'B')

if __name__ == '__main__':
    baue(sys.argv[1], sys.argv[2])
