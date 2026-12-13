#!/usr/bin/env python3
"""π ≈ 3 statt 3,1 in den Mathe-Seiten (Norbert, 11.12.2026: „wie in Physik … Pi einfach 3 setzen“; Ergebnisse mit 3,1, 3,14 oder der π-Taste gelten weiter).
Aufruf: python3 pi3.py <Ordner mit den Seiten>. Bricht ab, wenn eine Stelle nicht genau einmal (bzw. wie angegeben) vorkommt."""
import sys, re
D = sys.argv[1].rstrip('/') + '/'
def bearbeite(f, paare):
    s = open(D + f).read()
    for p in paare:
        a, b = p[0], p[1]; n = p[2] if len(p) > 2 else 1
        c = s.count(a); assert c == n, (f, a[:80], c, n); s = s.replace(a, b)
    open(D + f, 'w').write(s); print(f, len(paare), 'Ersetzungen')
HIT = ("const hit = (Math.abs(v - o.v) <= tol)", "const hit = [o.v].concat(o.alt || []).some(w => Math.abs(v - w) <= tol)")
# ---------- Mathematik 8 ----------
bearbeite('mathe-8.html', [HIT,
  ("Rechne mit π ≈ 3,1.", "Rechne mit π ≈ 3.", 8),
  ("Zum Rechnen genügt hier ${Z('π ≈ 3,1')}.", "Zum Rechnen genügt ${Z('π ≈ 3')}."),
  ("v: 31.2, tol: 0.25, show: '31', units: ['cm', 'cm²'], unit: 'cm', diag: v => Math.abs(v - 15.6) < 0.2 ?", "v: 30, alt: [31, 31.4], tol: 0.25, show: '30', units: ['cm', 'cm²'], unit: 'cm', diag: v => Math.abs(v - 15.3) < 0.6 ?"),
  ("Math.abs(v - 78) < 0.7 ? 'Das ist der Flächeninhalt.'", "Math.abs(v - 76.5) < 2.3 ? 'Das ist der Flächeninhalt.'"),
  ("≈ 2 · 3,1 · 5 cm = 31 cm')}.", "≈ 2 · 3 · 5 cm = 30 cm')}. Mit der π-Taste sind es 31,4 cm."),
  ("v: 28.1, tol: 0.25, show: '27,9', units: ['cm²', 'cm'], unit: 'cm²', diag: v => Math.abs(v - 18.7) < 0.2 ?", "v: 27, alt: [27.9, 28.3], tol: 0.25, show: '27', units: ['cm²', 'cm'], unit: 'cm²', diag: v => Math.abs(v - 18.4) < 0.6 ?"),
  ("Math.abs(v - 9.36) < 0.1 ?", "Math.abs(v - 9.2) < 0.3 ?"),
  ("≈ 3,1 · 9 cm² = 27,9 cm²')}. Das umschließende", "≈ 3 · 9 cm² = 27 cm²')}. Mit der π-Taste sind es 28,3 cm². Das umschließende"),
  ("v: 117, tol: 1.1, show: '116', units: ['cm²', 'cm'], unit: 'cm²', diag: v => Math.abs(v - 702) < 6 ?", "v: 112.5, alt: [116.3, 117.8], tol: 0.6, show: '113', units: ['cm²', 'cm'], unit: 'cm²', diag: v => Math.abs(v - 690) < 18 ?"),
  ("Math.abs(v - 15.6) < 0.3 ? 'Das ist die Länge des Randbogens.", "Math.abs(v - 15.3) < 0.5 ? 'Das ist die Länge des Randbogens."),
  ("≈ 3,1 · 225 cm² = 697,5 cm²')}. Ein Sektor mit 60° ist ${ZF([60, 360], ' = ', [1, 6])} davon: etwa 116 cm².", "≈ 3 · 225 cm² = 675 cm²')}. Ein Sektor mit 60° ist ${ZF([60, 360], ' = ', [1, 6])} davon: 112,5 cm², gerundet 113 cm²."),
  ("v: 12.4, tol: 0.2, show: '12,4', diag: v => Math.abs(v - 6.2) < 0.15 ?", "v: 12, alt: [12.4, 12.6], tol: 0.15, show: '12', diag: v => Math.abs(v - 6.15) < 0.2 ?"),
  ("≈ 3,1 · 4 = 12,4')}, also 12,4 cm².", "≈ 3 · 4 = 12')}, also 12 cm²."),
  ("v: 62.4, tol: 0.5, show: '62', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 31.2) < 0.3 ?", "v: 60, alt: [62, 62.8], tol: 0.5, show: '60', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 30.7) < 0.8 ?"),
  ("Math.abs(v - 12.5) < 0.15 ? 'Das ist die Grundfläche. Sie wird noch mit der Höhe multipliziert.'", "Math.abs(v - 12.3) < 0.4 ? 'Das ist die Grundfläche. Sie wird noch mit der Höhe multipliziert.'"),
  ("ok: `Grundfläche ${Z('π · ' + P(2, 2) + ' cm² ≈ 3,1 · 4 cm² = 12,4 cm²')}, mal Höhe: ${Z('<i>V</i> ≈ 12,4 cm² · 5 cm = 62 cm³')}.`", "ok: `Grundfläche ${Z('π · ' + P(2, 2) + ' cm² ≈ 3 · 4 cm² = 12 cm²')}, mal Höhe: ${Z('<i>V</i> ≈ 12 cm² · 5 cm = 60 cm³')}. Mit der π-Taste sind es 62,8 cm³.`"),
  ("v: 93.6, tol: 0.7, show: '93',", "v: 90, alt: [93, 94.2], tol: 0.6, show: '90',"),
  ("Math.abs(v - 46.8) < 0.4 ? 'Der Umfang ist 2 · π · r, nicht π · r.'", "Math.abs(v - 46) < 1.2 ? 'Der Umfang ist 2 · π · r, nicht π · r.'"),
  ("${Z('2 · π · 3 cm ≈ 18,6 cm')}. Mal Höhe: ${Z('<i>M</i> = 2 · π · <i>r</i> · <i>h</i> ≈ 18,6 cm · 5 cm = 93 cm²')}.", "${Z('2 · π · 3 cm ≈ 18 cm')}. Mal Höhe: ${Z('<i>M</i> = 2 · π · <i>r</i> · <i>h</i> ≈ 18 cm · 5 cm = 90 cm²')}. Mit der π-Taste sind es 94,2 cm²."),
  ("v: 149.8, tol: 1.3, show: '149', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 121.7) < 1 ?", "v: 144, alt: [148.8, 150.8], tol: 0.6, show: '144', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 119.7) < 3.4 ?"),
  ("Math.abs(v - 56.2) < 0.5 ? 'Das sind nur die beiden Kreise.", "Math.abs(v - 55.3) < 1.4 ? 'Das sind nur die beiden Kreise."),
  ("${Z('π · 9 cm² ≈ 27,9 cm²')}, zwei also 55,8 cm². Mit dem Mantel von 93 cm²:", "${Z('π · 9 cm² ≈ 27 cm²')}, zwei also 54 cm². Mit dem Mantel von 90 cm²:"),
  ("≈ 148,8 cm² ≈ 149 cm²')}.", "≈ 144 cm²')}. Mit der π-Taste sind es 151 cm²."),
  ("v: 281, tol: 2.2, show: '279', units: ['l', 'cm³'], unit: 'l', diag: v => Math.abs(v - 1123) < 9 ?", "v: 270, alt: [279, 282.7], tol: 0.6, show: '270', units: ['l', 'cm³'], unit: 'l', diag: v => Math.abs(v - 1105) < 30 ?"),
  ("Math.abs(v - 281000) < 2500 ?", "Math.abs(v - 276000) < 7000 ?"),
  ("≈ 3,1 · 90 dm³ = 279 dm³ = 279 l')}.", "≈ 3 · 90 dm³ = 270 dm³ = 270 l')}. Mit der π-Taste sind es 283 l."),
])
# ---------- Mathematik 10 ----------
bearbeite('mathe-10.html', [HIT,
  ('Rechne mit π ≈ 3,1.', 'Rechne mit π ≈ 3.', 6),
  ("v: 27.9, tol: 0.4, nopm: true, show: '27,9', diag: v => Math.abs(v - 18.6) < 0.3 ?", "v: 27, alt: [27.9, 28.3], tol: 0.15, nopm: true, show: '27', diag: v => Math.abs(v - 18.4) < 0.6 ?"),
  ("Math.abs(v - 9.3) < 0.2 ? 'Der Radius wird quadriert: π · 3 · 3.'", "Math.abs(v - 9.2) < 0.3 ? 'Der Radius wird quadriert: π · 3 · 3.'"),
  ("≈ 3,1 · 9 = 27,9')}, also 27,9 cm².", "≈ 3 · 9 = 27')}, also 27 cm²."),
  ("v: 37.45, tol: 0.4, show: '37,2', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 112.3) < 1.2 ?", "v: 36, alt: [37.2, 37.7], tol: 0.15, show: '36', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 110.5) < 3.2 ?"),
  ("Math.abs(v - 12.5) < 0.2 ? 'Der Radius wird quadriert: π · 3 · 3 · 4 : 3.'", "Math.abs(v - 12.3) < 0.4 ? 'Der Radius wird quadriert: π · 3 · 3 · 4 : 3.'"),
  ("= 12π ≈ 37,2 cm³')}.", "= 12π ≈ 12 · 3 = 36 cm³')}. Mit der π-Taste sind es 37,7 cm³."),
  ("v: 46.8, tol: 0.45, show: '46,5', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 37.45) < 0.4 ?", "v: 45, alt: [46.5, 47.1], tol: 0.15, show: '45', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 36.85) < 1 ?"),
  ("Math.abs(v - 93.6) < 0.9 ? 'Die Formel ist π · r · m, ohne den Faktor 2.'", "Math.abs(v - 92.1) < 2.4 ? 'Die Formel ist π · r · m, ohne den Faktor 2.'"),
  ("= 15π ≈ 46,5 cm²')}.", "= 15π ≈ 45 cm²')}. Mit der π-Taste sind es 47,1 cm²."),
  ("v: 112.35, tol: 0.95, show: '111,6', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 37.45) < 0.4 ?", "v: 108, alt: [111.6, 113.1], tol: 0.15, show: '108', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 36.85) < 1 ?"),
  ("Math.abs(v - 84.3) < 0.8 ? 'Der Vorfaktor ist vier Drittel, nicht eins.'", "Math.abs(v - 82.9) < 2 ? 'Der Vorfaktor ist vier Drittel, nicht eins.'"),
  ("= 36π ≈ 111,6 cm³')}.", "= 36π ≈ 108 cm³')}. Mit der π-Taste sind es 113,1 cm³."),
  ("v: 312.1, tol: 2.3, show: '310', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 78) < 1 ?", "v: 300, alt: [310, 314.2], tol: 0.6, show: '300', units: ['cm²', 'cm³'], unit: 'cm²', diag: v => Math.abs(v - 76.8) < 2 ?"),
  ("Math.abs(v - 520) < 5 ? 'Das ist das Volumen.", "Math.abs(v - 512) < 13 ? 'Das ist das Volumen."),
  ("= 100π ≈ 310 cm²')}.", "= 100π ≈ 300 cm²')}. Mit der π-Taste sind es 314 cm²."),
  ("v: 149.8, tol: 1.3, show: '149', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 205.6) < 2 ?", "v: 144, alt: [148.8, 150.8], tol: 0.6, show: '144', units: ['cm³', 'cm²'], unit: 'cm³', diag: v => Math.abs(v - 203) < 5 ?"),
  ("Math.abs(v - 93.6) < 1 ? 'Das ist nur der Kegel.", "Math.abs(v - 92.1) < 2.4 ? 'Das ist nur der Kegel."),
  ("${Z('48π ≈ 149 cm³')}.", "${Z('48π ≈ 144 cm³')} (mit der π-Taste 151 cm³)."),
])
# ---------- Mathematik 13 ----------
bearbeite('mathe-13.html', [HIT,
  ('Rechne mit π ≈ 3,1.', 'Rechne mit π ≈ 3.', 2),
  ("v: 12.4, tol: 0.05, nopm: true, diag: v => Math.abs(v - 6.2) < 1e-9 ?", "v: 12, alt: [12.4, 12.57], tol: 0.06, nopm: true, diag: v => Math.abs(v - 6.15) < 0.2 ?"),
  ("π · 2² ≈ 3,1 · 4 = 12,4.", "π · 2² ≈ 3 · 4 = 12."),
  ("v: 24.97, tol: .2, show: '24,8', diag: v => v === 8 ?", "v: 24, alt: [24.8, 25.13], tol: .1, show: '24', diag: v => v === 8 ?"),
  ("Math.abs(v - 16.6) < .3 ?", "Math.abs(v - 16.4) < .5 ?"),
  ("= π · 8 ≈ 24,8')}.", "= π · 8 ≈ 24')} (mit der π-Taste 25,1)."),
])
# ---------- Experimente 8 ----------
bearbeite('experimente-mathe-8.html', [
  ("Die Zahl heißt π. In Mathematik rechnen wir mit ${M('π ≈ 3,1')}.`", "Die Zahl heißt π. Zum Rechnen genügt ${M('π ≈ 3')}.`"),
  ("Wie weit rollt das Rad bei einer Umdrehung? Rechne mit ${M('π ≈ 3,1')}.`, num: 217, tol: 3,", "Wie weit rollt das Rad bei einer Umdrehung? Rechne mit ${M('π ≈ 3')}.`, num: 215, tol: 5.5,"),
  ("ok: `${M('U = 3,1 · 70 cm = 217 cm')}.", "ok: `${M('U = 3 · 70 cm = 210 cm')}, mit der π-Taste 220 cm."),
  ("no: [[22.6, 'Du hast geteilt.", "no: [[23.3, 'Du hast geteilt."),
  ("[108.5, 'Du hast mit dem Radius gerechnet.", "[105, 'Du hast mit dem Radius gerechnet."),
  ("Das passt gut zu ${M('π ≈ 3,1')}.` : 'Erwartet ist rund 3,1.", "Das passt gut zu ${M('π = 3,14…')}.` : 'Erwartet ist rund 3,14."),
  ("Es gilt ${M('U = π · d')}; in Mathematik rechnen wir mit ${M('π ≈ 3,1')}.`", "Es gilt ${M('U = π · d')}; zum Rechnen genügt ${M('π ≈ 3')}.`"),
  ("const ROHR_G = { H: 400 / 12.4, B: 900 / 12.4 };", "const ROHR_G = { H: 400 / 12, B: 900 / 12 };"),
  ("20 / 6.2 * k", "20 / 6 * k", 3), ("30 / 6.2 * k", "30 / 6 * k", 2),
  ("Die breite Röhre fasst 1452 cm³, die hohe nur 968 cm³.", "Die breite Röhre fasst 1500 cm³, die hohe nur 1000 cm³."),
  ("Teile die beiden Volumina: ${M('1452 : 968')}.`, ok: `${M('1452 : 968 = 1,5')}.", "Teile die beiden Volumina: ${M('1500 : 1000')}.`, ok: `${M('1500 : 1000 = 1,5')}."),
  ("Wie groß ist ihr Radius? Rechne mit ${M('π ≈ 3,1')} und runde auf eine Dezimale.`, num: 3.2, tol: 0.06,", "Wie groß ist ihr Radius? Rechne mit ${M('π ≈ 3')} und runde auf eine Dezimale.`, num: 3.25, tol: 0.11,"),
  ("also ${M('r = 20 : 6,2')}.`, ok: `${M('r = 20 cm : 6,2 ≈ 3,2 cm')}. Damit ist ${M('G = 3,1 · 3,2² ≈ 32 cm²')}, wie in deiner Tabelle.`, no: [[6.45,", "also ${M('r = 20 : 6')}.`, ok: `${M('r = 20 cm : 6 ≈ 3,3 cm')}. Damit ist ${M('G = 3 · 3,3² ≈ 33 cm²')}, wie in deiner Tabelle.`, no: [[6.67,"),
  ("Math.sqrt(12.4 * g)", "Math.sqrt(12 * g)"),
])
# ---------- Experimente 10 ----------
bearbeite('experimente-mathe-10.html', [
  ("Y: Math.round(3.1 * st.x * st.x * 10) / 10", "Y: 3 * st.x * st.x"),
  ("f: (d, o) => o / (3.1 * d * d / 4)", "f: (d, o) => o / (3 * d * d / 4)"),
  ("Von 77,5 cm² auf 310 cm²:", "Von 75 cm² auf 300 cm²:"),
  ("Rechne mit ${M('π ≈ 3,1')}.`, num: 310, tol: 5,", "Rechne mit ${M('π ≈ 3')}.`, num: 307, tol: 7.5,"),
  ("ok: `${M('4 · 3,1 · 25 cm² = 310 cm²')}.`, no: [[77.5,", "ok: `${M('4 · 3 · 25 cm² = 300 cm²')}, mit der π-Taste 314 cm².`, no: [[75,"),
  ("[155, 'Du hast mit zwei Kreisen gerechnet.", "[150, 'Du hast mit zwei Kreisen gerechnet."),
  ("Die Werte am Bildschirm sind mit ${M('π ≈ 3,1')} gerechnet.", "Die Werte am Bildschirm sind mit ${M('π ≈ 3')} gerechnet."),
])
# ---------- Weiter gedacht 8 und 10 ----------
PIH = ("const PI = o => { const a = Math.round(o.f(3.1) * 1e4) / 1e4, b = Math.round(o.f(3.14) * 1e4) / 1e4, d0 = o.diag; return NUM(Object.assign({}, o, { ans: a, alt: [b], tol: .5, diag: v => Math.abs(v - a) <= .5 || Math.abs(v - b) <= .5 ? null : d0(v) })); };",
       "const PI = o => { const a = Math.round(o.f(3) * 1e4) / 1e4, al = [3.1, 3.14, Math.PI].map(p => Math.round(o.f(p) * 1e4) / 1e4), d0 = o.diag; return NUM(Object.assign({}, o, { ans: a, alt: al, tol: .5, diag: v => [a].concat(al).some(w => Math.abs(v - w) <= .5) ? null : d0(v) })); };")
def bereich(f, a, z):
    """ersetzt 3,1 → 3 und 3.1 → 3 (nicht 3,14 / 3.14) zwischen den Marken a und z"""
    s = open(D + f).read(); i = s.index(a); j = s.index(z, i); t = s[i:j]
    t = re.sub(r'(?<![\d.])3\.1(?![\d])', '3', t); t = re.sub(r'(?<![\d,])3,1(?![\d])', '3', t)
    open(D + f, 'w').write(s[:i] + t + s[j:])
bearbeite('vertiefung-mathe-8.html', [PIH,
  ("const PIW = 'Rechne mit π ≈ 3,1.';", "const PIW = 'Rechne mit π ≈ 3.';"),
  ("/* π ≈ 3,1, mit 3,14 gilt auch; Runden auf Ganze erlaubt */", "/* π ≈ 3, mit 3,1, 3,14 oder der π-Taste gilt auch; Runden auf Ganze erlaubt */"),
  ("Vorgaben: π ≈ 3,1 (Ergebnisse mit 3,14 gelten auch)", "Vorgaben: π ≈ 3 (Ergebnisse mit 3,1, 3,14 oder der π-Taste gelten auch)"),
  ("u = Math.round(6.2 * r * 10) / 10;", "u = 6 * r;"),
  ("alt: [Math.round(u / 6.28 * 100) / 100], tol: .1,", "alt: [Math.round(u / 6.2 * 100) / 100, Math.round(u / 6.28 * 100) / 100], tol: .1,"),
  ("${M(`r = ${dz(u)} m : 6,2 = ${r} m`)}", "${M(`r = ${dz(u)} m : 6 = ${r} m`)}"),
])
bereich('vertiefung-mathe-8.html', "{ id: '4a'", "{ id: '4d'"); bereich('vertiefung-mathe-8.html', "{ id: '4e'", "const BEREICHE")
bearbeite('vertiefung-mathe-10.html', [PIH,
  ("const PIW = 'Rechne mit π ≈ 3,1.';", "const PIW = 'Rechne mit π ≈ 3.';"),
  ("π ≈ 3,1 (Ergebnisse mit 3,14 gelten auch)", "π ≈ 3 (Ergebnisse mit 3,1, 3,14 oder der π-Taste gelten auch)"),
])
bereich('vertiefung-mathe-10.html', "const r = R(2, 6), h = pick([3, 6, 9]), V1", "} },")
# ---------- Mathe-Kompass: Kreis, Zylinder, Kugel ----------
s = open(D + 'grundwissen-mathe.html').read()
for a, z, alt in (("K8(8, () => { const r = R(2, 9), ans = 3.1 * r * r;", "K8(8, () => { const r = R(2, 9), dm =", "alt: [3.1 * r * r, "),
                  ("K8(8, () => { const r = R(2, 9), dm =", "{ id: 'D5'", "alt: [2 * 3.1 * r, "),
                  ("K8(8, () => { const r = R(2, 5), h = R(2, 10), ans = Math.round(3.1", "K8(8, () => { const G = R(4, 20)", "alt: [3.1 * r * r * h, "),
                  ("K8(10, () => { const r = pick([3, 6]), ans = Math.round(4 / 3 * 3.1", "{ id: 'D6'", "alt: [4 / 3 * 3.1 * r * r * r, ")):
    i = s.index(a); j = s.index(z, i + 5); t = s[i:j]
    t = re.sub(r'(?<![\d.])3\.1(?![\d])', '3', t); t = re.sub(r'(?<![\d,])3,1(?![\d])', '3', t)
    assert t.count('alt: [') == 1; t = t.replace('alt: [', alt, 1)
    s = s[:i] + t + s[j:]
assert s.count("π ≈ 3,1") == 0, s.count("π ≈ 3,1")
open(D + 'grundwissen-mathe.html', 'w').write(s); print('grundwissen-mathe.html: 4 Aufgabensorten')
