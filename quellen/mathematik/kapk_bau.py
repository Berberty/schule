# Erzeugt die Tabelle KAPK (Kompass je Kapitel) in gw.js aus der Zuordnung unten, den Stationstiteln (kurse.json) und den Kapitelnamen der Klassenseiten.
import json, re, sys, pathlib
sys.path.insert(0, '/home/claude/tools'); import klassenseite2_daten as d
K = json.load(open('/home/claude/design/alle/kurse.json', encoding='utf-8'))
# je Kapitel: (Fundament, [Fertigkeit, Station, nur Aufgabensorten dieser Klasse (0 = nur die ohne Klassenbindung), Name im Kapitel]) oder None
Z = {
 5: [([], [['Z1', 1], ['Z2', 3], ['Z3', 4], ['G0', 5]]),
     (['Z2'], [['F1', 6], ['D1', 8]]),
     (['E1', 'E2', 'Z3'], [['Z7', 10], ['Z6', 10], ['W1', 11], ['Z4', 11], ['Z5', 12], ['Z8', 12]]),
     (['E1', 'E2', 'Z5'], [['V1', 13], ['V2', 14], ['V3', 14], ['D2', 15], ['D3', 16]])],
 6: [(['E1', 'E2', 'Z3'], [['B1', 1], ['B2', 2], ['B3', 2], ['B7', 3], ['B8', 4], ['B4', 5], ['B5', 6], ['B6', 6], ['B9', 7]]),
     (['E1', 'Z5', 'B5'], [['D4', 8, 0, 'Flächeninhalt: Dreieck, Parallelogramm, Trapez'], ['D5', 10, 0, 'Volumen des Quaders']]),
     (['E2', 'V2', 'B2', 'B5'], [['V4', 11], ['W3', 13], ['W2', 13], ['W4', 13]])],
 7: [(['E1', 'Z4', 'Z5'], [['T1', 1], ['T2', 1], ['T7', 3], ['T3', 4], ['T4', 4], ['T6', 4], ['T5', 5]]),
     (['D1', 'Z3'], [['D6', 8]]),
     (['Z4', 'T3', 'T4'], [['G1', 9], ['G2', 9], ['G4', 9], ['V5', 10]]),
     None],
 8: [(['V2', 'Z3', 'Z4', 'G1'], [['F2', 1], ['F3', 2], ['F4', 2], ['F5', 3], ['G5', 3], ['V6', 4]]),
     (['B2', 'B4', 'T6'], [['T8', 5], ['G7', 6], ['G3', 6]]),
     (['B2', 'G1', 'G2'], [['W5', 7], ['W1', 8], ['G6', 9]]),
     (['E1', 'Z5', 'G3'], [['D4', 10, 8, 'Kreis: Umfang und Flächeninhalt'], ['D5', 11, 8, 'Prisma und Zylinder: Volumen']])],
 9: [(['E1', 'Z5', 'T3'], [['P2', 1]]),
     (['T4', 'T6', 'G1'], [['F6', 3], ['G8', 4], ['F7', 5]]),
     (['B2', 'G2', 'G3'], [['D8', 7], ['P3', 8]]),
     (['E1', 'G1', 'G3'], [['D7', 9], ['D9', 10]])],
 10: [(['T7', 'V5', 'G1'], [['F8', 1], ['P4', 2]]),
      (['B2', 'B4', 'B5'], [['W6', 3]]),
      (['T6', 'G1', 'D9'], [['F10', 6], ['F11', 7]]),
      (['E1', 'Z5', 'G3'], [['D5', 8, 10, 'Pyramide und Kugel: Volumen']])],
}
gw = pathlib.Path('gw.js'); s = gw.read_text(encoding='utf-8')
ids = set(re.findall(r"\{ id: '([A-Z]\d+)', name:", s))
kl = eval(re.search(r"const KL = (\{[^}]+\})", s).group(1).replace(' ', '').replace('{', "{'").replace(':', "':").replace(',', ",'"))
out = []
for k, kaps in Z.items():
    c = K[str(k)]['course']; D = d.DATEN['mathe-%d' % k]; assert len(kaps) == len(D['kap']), k
    rows = []
    for bi, kp in enumerate(kaps):
        if kp is None: rows.append('    null'); continue
        fund, sk = kp; sts = [i + 1 for i, st in enumerate(c) if st.get('b', st.get('block')) == bi]
        for x in fund + [e[0] for e in sk]: assert x in ids and kl[x] <= k, (k, bi, x, kl.get(x))
        for e in sk: assert e[1] in sts, (k, bi, e, sts)
        assert not set(fund) & {e[0] for e in sk}, (k, bi)
        rows.append("    { name: %s, fund: %s, sk: %s }" % (json.dumps(D['kap'][bi]['name'], ensure_ascii=False), json.dumps(fund), json.dumps(sk, ensure_ascii=False)))
    out.append("  %d: { seite: 'mathe-%d.html', fach: 'Mathematik %d',\n    st: %s,\n    kap: [\n%s] }" % (k, k, k, json.dumps([st['t'] for st in c], ensure_ascii=False), ',\n'.join(r for r in rows)))
neu = "const KAPK = {\n" + ",\n".join(out) + " };\n"
a = s.index("const KAPK = {"); b = s.index("const kapP = ")
s = s[:a] + neu + s[b:]
gw.write_text(s, encoding='utf-8')
json.dump({('mathe-%d' % k): [k, [i + 1 for i, kp in enumerate(v) if kp]] for k, v in Z.items()}, open('/home/claude/tools/kompass_kapitel.json', 'w'))
print('KAPK geschrieben:', {k: [len(kp[1]) + len(kp[0]) if kp else 0 for kp in v] for k, v in Z.items()})
