"""Division als Bruch statt mit Doppelpunkt in Mathe 7–13, Kompass und Vertiefungen (Norbert 12.12.2026).
Doppelpunkt bleibt nur, wo der Lehrplan ihn verlangt: Grundschule, Klasse 5, Bruch als Quotient in Klasse 6,
Verhältnisse und Maßstab, Umformungszeichen „| : v“. Wiederholbar. Aufruf: python3 bruch.py <Ordner>"""
import sys
R = {
'mathe-7.html': [  # Mathe 7 hat kein ZF (das steht erst im Kasten-Block), daher Z(F(…))
 ("${Z('(4 + 10) : 2 = 7')}", "${Z(F('4 + 10', 2) + ' = 7')}"),
 ("${Z('(5 + 8) : 2 = 6,5')}", "${Z(F('5 + 8', 2) + ' = 6,5')}"),
 ("${Z('(180° − 40°) : 2 = 70°')}", "${Z(F('180° − 40°', 2) + ' = 70°')}"),
 ("${Z('180° : 3 = 60°')}", "${Z(F('180°', 3) + ' = 60°')}"),
],
'mathe-8.html': [
 ("${Z('<i>m</i> = 6 : 2 = 3')}", "${ZF('<i>m</i> = ', [6, 2], ' = 3')}"),
 ("Der Quotient ${Z('<i>y</i> : <i>x</i>')} ist", "Der Quotient ${ZF(['<i>y</i>', '<i>x</i>'])} ist"),
 ("fb: '6 : (−2) ist −3.' }", "fb: `${ZF([6, '−2'], ' = −3')}.` }"),
 ("${Z('1 : 0,1 = 10')}", "${ZF([1, '0,1'], ' = 10')}"),
 ("q: `Was ergibt ${Z('3 : 0')}?`", "q: `Was ergibt ${ZF([3, 0])}?`"),
 ("diag: v => v === 1 ? '2 : 1 ist 2. Gesucht ist der Wert 1.' : null,", "diag: v => v === 1 ? `${ZF([2, 1], ' = 2')}. Gesucht ist der Wert 1.` : null,"),
 ("ok: `${Z('24 : 6 = 4')}. Bei doppelter", "ok: `${ZF([24, 6], ' = 4')}. Bei doppelter"),
 ("also ${Z('24 : 48 = 0,5')}.", "also ${ZF([24, 48], ' = 0,5')}."),
 ("fb: 'Der Nenner stimmt. Im Zähler ergibt 6 : 3 aber 2.' }", "fb: `Der Nenner stimmt. Im Zähler ergibt ${ZF([6, 3])} aber 2.` }"),
 ("['(3 · 1 + 6) : (3 · 1) = 9 : 3 = 3', '']", "['(3 · 1 + 6)/(3 · 1) = 9/3 = 3', '']"),
 ("fb: 'Der Zähler stimmt, aber im Nenner bleibt x stehen: 3x : 3 = x.' }", "fb: `Der Zähler stimmt, aber im Nenner bleibt x stehen: ${ZF(['3<i>x</i>', 3], ' = <i>x</i>')}.` }"),
 ("ctx.scene.T[2].textContent = '(1 + 2) : 1 = 3';", "ctx.scene.T[2].textContent = '(1 + 2)/1 = 3';"),
 ("diag: v => v === 20 ? '10 : 20 ist ein halb. Gesucht ist der Teiler, der 2 ergibt.' :", "diag: v => v === 20 ? `${ZF([10, 20])} ist ein halb. Gesucht ist der Teiler, der 2 ergibt.` :"),
 ("ok: `${Z('10 : 5 = 2')}. Eine Bruchgleichung", "ok: `${ZF([10, 5], ' = 2')}. Eine Bruchgleichung"),
 ("Probe: ${Z('6 : 3 = 2')}.", "Probe: ${ZF([6, 3], ' = 2')}."),
 ("${Z('<i>t</i> = 30 : 15 = 2')}", "${ZF('<i>t</i> = ', [30, 15], ' = 2')}"),
 ("{ t: 'v = s : t      | · t' }", "{ t: 'v = s/t        | · t' }"),
 ("{ t: 't = s : v', id: 'r', hide: true, cls: 'y' }", "{ t: 't = s/v', id: 'r', hide: true, cls: 'y' }"),
 ("fb: 'Aus v · t = s folgt nach Division durch v der Quotient s : v.' }", "fb: `Aus v · t = s folgt nach Division durch v der Quotient ${ZF(['<i>s</i>', '<i>v</i>'])}.` }"),
 ("'Für die Augenzahl 1 muss 8 : 60 herauskommen, und beim Ausfüllen darf nur der Bezug auf B8 stehen bleiben.'", "`Für die Augenzahl 1 muss ${ZF([8, 60])} herauskommen, und beim Ausfüllen darf nur der Bezug auf B8 stehen bleiben.`"),
 ("${Z('60 cm² : 6 = 10 cm²')}", "${ZF(['60 cm²', 6], ' = 10 cm²')}"),
],
'mathe-9.html': [
 ("${Z('(1 + 2) : 2 = 1,5')}", "${ZF(['1 + 2', 2], ' = 1,5')}"),
 ("[['1 : 1,41421… ist mühsam', 'dim sm'], ['1,41421… : 2 = 0,70710…', '']]", "[['1/1,41421… ist mühsam', 'dim sm'], ['1,41421…/2 = 0,70710…', '']]"),
 ("{ t: 'x = (−b ± √D) : (2a)', cls: 'y' }", "{ t: 'x = (−b ± √D)/(2a)', cls: 'y' }"),
 ("${Z('(1 + 5) : 2 = 3')}", "${ZF(['1 + 5', 2], ' = 3')}"),
 ("'Die Strecken wachsen nicht um denselben Betrag, sondern mit demselben Faktor: 10 : 4 = 2,5.'", "`Die Strecken wachsen nicht um denselben Betrag, sondern mit demselben Faktor: ${ZF([10, 4], ' = 2,5')}.`"),
 ("doppelt so lang wie sein Gegenstand: 10 m : 2 = 5 m.", "doppelt so lang wie sein Gegenstand: ${ZF(['10 m', 2], ' = 5 m')}."),
],
'mathe-10.html': [
 ("{ t: 'x = lg 2 : lg 1,05', cls: 'y' }", "{ t: 'x = lg 2/lg 1,05', cls: 'y' }"),
 ("ok: `24 : 8 = 3. Die Menge", "ok: `${ZF([24, 8], ' = 3')}. Die Menge"),
 ("P('0,5', '<i>t</i> : 8')", "P('0,5', '<i>t</i>/8')"),
 ("also ${Z('180° : 3 = 60°')}.", "also ${ZF(['180°', 3], ' = 60°')}."),
 ("ok: `180° : 6 = 30°.`", "ok: `${ZF(['180°', 6], ' = 30°')}.`"),
 ("${Z('(2 + 8) : 2 = 5')}", "${ZF(['2 + 8', 2], ' = 5')}"),
 ("'Der Radius wird quadriert: π · 3 · 3 · 4 : 3.'", "`Der Radius wird quadriert: ${ZF(['π · 3 · 3 · 4', 3])}.`"),
],
'mathe-11.html': [
 ("{ t: '(2h + h²) : h' }, { t: '= h · (2 + h) : h', cls: 'dim' }", "{ t: '(2h + h²)/h' }, { t: '= h · (2 + h)/h', cls: 'dim' }"),
 ("'Das ist der Bruch f(2) : f ′(2) = 2 : 4. Er wird von 2 abgezogen.'", "`Das ist der Bruch ${ZF(['<i>f</i>(2)', '<i>f</i> ′(2)'], ' = ', [2, 4])}. Er wird von 2 abgezogen.`"),
],
'mathe-12.html': [
 ("['außen: Wurzel  →  1 : (2 · Wurzel)', 'y']", "['außen: Wurzel  →  1/(2 · Wurzel)', 'y']"),
 ("['Anzahl der Pfade: 5 über 2 = 5 · 4 : 2', 'y']", "['Anzahl der Pfade: 5 über 2 = (5 · 4)/2', 'y']"),
],
'mathe-13.html': [
 ("&nbsp;|&nbsp; Zuwachs : <i>h</i> = <b>", "&nbsp;|&nbsp; ${F('Zuwachs', '<i>h</i>')} = <b>"),
 ("['f(ax + b)  →  F(ax + b) : a', 'y']", "['f(ax + b)  →  F(ax + b)/a', 'y']"),
 ("[\"f ′(x) : f(x)  →  ln |f(x)|\", 'g']", "[\"f ′(x)/f(x)  →  ln |f(x)|\", 'g']"),
],
'grundwissen-mathe.html': [
 ("${M('64 € : 0,8 = 80 €')}", "${M(FRh('64 €', '0,8') + ' = 80 €')}"),
 ("${M('4 · 6 h : 3 = 8 h')}", "${M(FRh('4 · 6 h', 3) + ' = 8 h')}"),
 ("'Prüfe die Quotienten y : x und die Produkte x · y. Bleibt eines davon gleich?'", "`Prüfe die Quotienten ${M(FRh('y', 'x'))} und die Produkte ${M('x · y')}. Bleibt eines davon gleich?`"),
 ("sol: `${M('(180° − ' + sp + '°) : 2 = ' + bw + '°')}.`", "sol: `${M(FRh('180° − ' + sp + '°', 2) + ' = ' + bw + '°')}.`"),
 ("${M('(4 + 7 + 8 + 5) : 4 = 24 : 4 = 6')}", "${M(FRh('4 + 7 + 8 + 5', 4) + ' = ' + FRh(24, 4) + ' = 6')}"),
],
'vertiefung-mathe-6.html': [
 ("${M('A = (a + c) · h : 2')}", "${M('A = ' + FRh('(a + c) · h', 2))}"),
 ("${M(`(${a} + ${c}) · h : 2 = ${A}`)}", "${M(FRh(`(${a} + ${c}) · h`, 2) + ` = ${A}`)}"),
 ("${M(`h = ${2 * A} : ${a + c} = ${h}`)}", "${M('h = ' + FRh(2 * A, a + c) + ` = ${h}`)}"),
 ("${M(`A = g · h : 2 = ${a} · ${2 * h} : 2 = ${a * h}`)}", "${M('A = ' + FRh('g · h', 2) + ' = ' + FRh(`${a} · ${2 * h}`, 2) + ` = ${a * h}`)}"),
 ("${M('360° : 100 = 3,6°')}", "${M(FRh('360°', 100) + ' = 3,6°')}"),
],
'vertiefung-mathe-7.html': [
 ("${M(`${TZ(S_)}° : 180° = ${n - 2}`)}", "${M(FRh(`${TZ(S_)}°`, '180°') + ` = ${n - 2}`)}"),
 ("${M(`${TZ(s)} € : 5 = ${TZ(mit)} €`)}", "${M(FRh(`${TZ(s)} €`, 5) + ` = ${TZ(mit)} €`)}"),
 ("${M(`(180° − ${sp}°) : 2 = ${ba}°`)}", "${M(FRh(`180° − ${sp}°`, 2) + ` = ${ba}°`)}"),
 ("${M(`r = ${c} cm : 2 = ${dz(c / 2)} cm`)}", "${M('r = ' + FRh(`${c} cm`, 2) + ` = ${dz(c / 2)} cm`)}"),
],
'vertiefung-mathe-8.html': [
 ("${M('r = u : (2 · π)')}. ${M(`r = ${dz(u)} m : 6 = ${r} m`)}", "${M('r = ' + FRh('u', '2 · π'))}. ${M('r = ' + FRh(`${dz(u)} m`, 6) + ` = ${r} m`)}"),
],
'vertiefung-mathe-10.html': [
 ("'Das Drittel muss beim Umstellen rückgängig gemacht werden: h = 3 · V : a².'", "`Das Drittel muss beim Umstellen rückgängig gemacht werden: ${M('h = ' + FRh('3 · V', 'a²'))}.`"),
 ("${ML(`h = 3 · V : a² = ${3 * V} : ${a * a} = ${h}`)}", "${M('h = ' + FRh('3 · V', 'a²') + ' = ' + FRh(3 * V, a * a) + ` = ${h}`)}"),
],
'vertiefung-mathe-13.html': [
 ("${M(`μ = (${a} + ${b}) : 2 = ${mu}`)}", "${M('μ = ' + FRh(`${a} + ${b}`, 2) + ` = ${mu}`)}"),
 ("${M(`σ = ${b - a} : ${2 * k} = ${sg}`)}", "${M('σ = ' + FRh(b - a, 2 * k) + ` = ${sg}`)}"),
],
}
for f, L in R.items():
    p = f'{sys.argv[1]}/{f}'; s = open(p, encoding='utf-8').read(); n = 0
    for a, b in L:
        if b in s and a not in s: continue
        assert s.count(a) == 1, (f, a[:70], s.count(a))
        s = s.replace(a, b); n += 1
    open(p, 'w', encoding='utf-8').write(s); print(f, n, 'ersetzt')
