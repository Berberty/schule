#!/usr/bin/env python3
"""Ergänzt die Mathe-Stadt um die Klassen 5, 6, 7 und 11, 12, 13 (wiederholbar).
Die Stationen der neuen Klassen liegen an Orten, die schon Stationen der Klassen 8 bis 10 sind (REF: [Klasse, Index]),
so gelten Ort und Viertel in beiden Bildgrößen. Titel und Kapitel stammen aus mathe-5/6/7.html."""
import re, json
d = '/home/claude/spiel/'
REF = {5: [[8, 0], [8, 2], [10, 0], [9, 0], [9, 1], [8, 4], [8, 5], [10, 8], [9, 3], [9, 4], [8, 7], [9, 5], [10, 6], [9, 6], [9, 7], [9, 9]],
       6: [[9, 10], [8, 1], [10, 1], [8, 3], [8, 4], [10, 2], [9, 8], [10, 3], [8, 6], [10, 7], [8, 7], [8, 8], [8, 10]],
       7: [[9, 0], [10, 0], [8, 2], [8, 0], [9, 9], [9, 8], [10, 2], [8, 4], [9, 2], [10, 8], [8, 6], [9, 3], [8, 7], [9, 5], [10, 5]],
       11: [[9, 0], [9, 1], [8, 4], [8, 5], [9, 3], [9, 4], [8, 7], [10, 6], [9, 5], [10, 5], [9, 6], [8, 10], [8, 8]],
       12: [[8, 0], [9, 10], [8, 1], [9, 9], [10, 1], [8, 3], [8, 4], [10, 2], [10, 3], [10, 4], [8, 8], [9, 6], [10, 6], [10, 5], [8, 10]],
       13: [[10, 0], [9, 0], [8, 2], [8, 1], [9, 9], [9, 8], [9, 7], [8, 9], [8, 8], [8, 6], [10, 7]]}
FARBE = {5: ('#ff9a3c', '#7a3a00'), 6: ('#b88cff', '#3e1f7a'), 7: ('#b5e655', '#3d5a00'), 11: ('#ff5c4d', '#7a120a'), 12: ('#2ec4a6', '#0b4d40'), 13: ('#8c9bff', '#1d2a8a')}
KURZ = {5: ['Große Zahlen', 'Zahlenstrahl', 'Unter null', 'Plus und minus', 'Geschickt rechnen', 'Koordinaten', 'Abstand und Lot', 'Winkel', 'Vierecke', 'Teiler und Primzahlen', 'Zählprinzip, Potenzen', 'Rechengesetze', 'Einheiten', 'Mit Größen rechnen', 'Flächeninhalt', 'Oberfläche'],
        6: ['Bruchteile', 'Erweitern und Kürzen', 'Prozent', 'Dezimalbrüche', 'Plus und minus', 'Mal und geteilt', 'Potenzen und Terme', 'Dreieck und Trapez', 'Oberflächen', 'Volumen', 'Prozentrechnung', 'Prozente prüfen', 'Diagramme'],
        11: ["Grenzwerte", "Graphen verändern", "Polstellen", "Asymptoten", "Bedingte Wahrscheinlichkeit", "Unabhängigkeit", "Sekante und Tangente", "Ableitung berechnen", "Ableitungsregeln", "Tangente und Winkel", "Extrempunkte", "Wendepunkte", "Newton-Verfahren"],
        12: ["Stammfunktion", "e-Funktion", "Produktregel", "Kettenregel", "Quotientenregel", "Umkehrfunktion", "Logarithmus", "Zufallsgrößen", "Bernoulli-Ketten", "Binomialverteilung", "Signifikanztest", "Fehler beim Testen", "Vektoren", "Skalarprodukt", "Vektorprodukt"],
        13: ["Integral", "Hauptsatz", "Flächen berechnen", "Integrale anwenden", "Normalverteilung", "Sigma-Regeln", "Geraden", "Ebenen", "Lage und Winkel", "Abstände", "Anwendungen"],
        7: ['Terme', 'Tabellenkalkulation', 'Potenzgesetze', 'Terme umformen', 'Binomische Formeln', 'Symmetrie', 'Zirkel und Lineal', 'Winkel an Geraden', 'Lineare Gleichungen', 'Prozent vertieft', 'Kenngrößen', 'Kongruenz', 'Besondere Dreiecke', 'Thales', 'Konstruieren']}
src = open(d + 'm_kopf.js').read()
src = re.sub(r"  /\* ==57-ANFANG== \*/.*?/\* ==57-ENDE== \*/\n", '', src, flags=re.S)
st_alt = {}
# robuster: Ort und Viertel = die letzten beiden Strings jeder Stationszeile
for k in (8, 9, 10):
    a = src.index(f"  {k}: {{ kap:"); b = src.index(']] }', a)
    st_alt[k] = [re.findall(r"'((?:[^'\\]|\\.)*)'", z)[-2:] for z in src[a:b].split('\n') if z.strip().startswith('[')]
    assert all(len(x) == 2 for x in st_alt[k]), k
KURS = json.load(open(d + 'kurs57.json')); KURS.update(json.load(open(d + 'kurs1113.json')))   # erzeugt aus COURSE im Browser
neu = []
for k in (5, 6, 7, 11, 12, 13):
    s = open(f'/home/claude/schule/mathe-{k}.html').read()
    st = [tuple(x) for x in KURS[str(k)]]   # Stationen wie im Browser (COURSE zur Laufzeit; Mathematik 7 ergänzt zwei Stationen erst beim Laden)
    D = json.loads(re.search(r'const D = (\{"eye".*?\});', s).group(1)); kapn = [x['name'].replace('­', '') for x in D['kap']]
    assert len(st) == len(REF[k]) == len(KURZ[k]), (k, len(st))
    zeilen = []
    for n, (b, t, sub) in enumerate(st):
        ort, vt = st_alt[REF[k][n][0]][REF[k][n][1]]
        zeilen.append('    ' + json.dumps([t, sub, [], '', KURZ[k][n], ort, vt], ensure_ascii=False).replace('"', "'"))
    neu.append(f"  {k}: {{ kap: {json.dumps([b for b, _, _ in st])}, kapn: {json.dumps(kapn, ensure_ascii=False).replace(chr(34), chr(39))}, farbe: '{FARBE[k][0]}', dunkel: '{FARBE[k][1]}', st: [\n" + ',\n'.join(zeilen) + ']},')
src = src.replace("const KL = {\n", "const KL = {\n  /* ==57-ANFANG== */\n" + '\n'.join(neu) + "\n  /* ==57-ENDE== */\n", 1)
open(d + 'm_kopf.js', 'w').write(src)
t = open(d + 'teil_stadt.js').read()
t = re.sub(r"/\* ==57-ANFANG==.*?==57-ENDE== \*/\n", '', t, flags=re.S)
t += "/* ==57-ANFANG== Klassen 5 bis 7: Stationen an Orten der Klassen 8 bis 10 */\n[WIDE, TALL].forEach(L => { const R = " + json.dumps(REF) + "; Object.keys(R).forEach(k => { L.lin[k] = R[k].map(([c, i]) => L.lin[c][i]); }); });\n/* ==57-ENDE== */\n"
open(d + 'teil_stadt.js', 'w').write(t)
print('ok')
