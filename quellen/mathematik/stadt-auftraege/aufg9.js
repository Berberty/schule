/* Bauaufträge Mathematik 9: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG9 = (() => {
  const { wz, r, rz, pk, mische, ggt, de, kl, fs, fr, X, f, lin, quad, xm, tab, ks, Z, W, JN } = AH;
  const lx = ['<i>x</i> ='], l12 = ['<i>x</i>₁ =', '<i>x</i>₂ ='], lxy = ['<i>x</i> =', '<i>y</i> ='];
  const sq = n => n * n, TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
  const kf = m => m === 1 ? '' : m === -1 ? '−' : de(m);
  const sch = (a, d, e) => `${a === 1 ? '' : a === -1 ? '−' : de(a)}${d ? `(${xm(d)})²` : X + '²'}${e ? (e < 0 ? ' − ' : ' + ') + de(Math.abs(e)) : ''}`;   // a(x − d)² + e
  const st = [];

  /* ---------- 1 Quadratwurzeln und irrationale Zahlen ---------- */
  st.push([[
    () => { const a = rz(-12, 12); return Z(`Berechne ${kl(a)}².`, a * a, `${kl(a)} · ${kl(a)} = ${a * a}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(3, 15); return Z(`Ein Quadrat hat den Flächeninhalt ${a * a} cm². Wie lang ist eine Seite?`, a, `${a} cm · ${a} cm = ${a * a} cm²`, { u: 'cm' }); },
    () => { const a = pk([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2]); return Z(`Berechne ${de(a)}².`, a * a, `${de(a)} · ${de(a)} = ${de(a * a)}`, { lab: ['Ergebnis ='] }); },
    () => { const z = r(1, 7), n = r(z + 1, 9); return Z(`Berechne (${fs(z, n)})².`, z * z / (n * n), `${fs(z + '²', n + '²')} = ${fr(z * z, n * n)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const q = sq(r(4, 15)), fl = mische([q + 1, q + 2, q - 1, q + 3, q - 2].filter(v => !Number.isInteger(Math.sqrt(v)))).slice(0, 3).map(String); return W('Welche Zahl ist eine Quadratzahl?', String(q), fl, `${q} = ${Math.sqrt(q)}²`); }
  ], [
    () => { const a = r(2, 20); return Z(`Berechne ${wz(a * a)}.`, a, `${a}² = ${a * a}, also ${wz(a * a)} = ${a}`, { lab: ['Ergebnis ='] }); },
    () => { const a = pk([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.2, 1.5]); return Z(`Berechne ${wz(de(a * a))}.`, a, `${de(a)}² = ${de(a * a)}`, { lab: ['Ergebnis ='] }); },
    () => { const z = r(1, 9), n = r(z + 1, 12); return Z(`Berechne ${wz(fs(z * z, n * n))}.`, z / n, `${fs(wz(z * z), wz(n * n))} = ${fr(z, n)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { let n; do n = r(5, 150); while (Number.isInteger(Math.sqrt(n))); const u = Math.floor(Math.sqrt(n)); return Z(`Zwischen welchen aufeinanderfolgenden ganzen Zahlen liegt ${wz(n)}?`, [u, u + 1], `${u}² = ${u * u} &lt; ${n} &lt; ${(u + 1) ** 2} = ${u + 1}²`, { lab: ['zwischen', 'und'] }); },
    () => { const ir = pk([wz(2), wz(3), wz(5), 'π', wz(10)]), fl = mische([wz(16), '0,25', fs(2, 3), wz(49), '−3', '0,3̅']).slice(0, 3); return W('Welche Zahl ist irrational?', ir, fl, `${ir} lässt sich nicht als Bruch schreiben; die anderen schon.`); }
  ], [
    () => { const a = -r(2, 15); return Z(`Berechne ${wz(`(${de(a)})²`)}.`, -a, `${wz(`(${de(a)})²`)} = ${wz(a * a)} = ${-a} – die Wurzel ist nie negativ.`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 14); return Z(`Löse die Gleichung ${X}² = ${a * a}. Gib beide Lösungen an.`, [-a, a], `${X} = −${a} oder ${X} = ${a}`, { lab: l12 }); },
    () => { let n; do n = r(10, 120); while (Number.isInteger(Math.sqrt(n))); return Z(`Ein Quadrat hat den Flächeninhalt ${n} m². Gib die Seitenlänge auf eine Dezimale gerundet an.`, Math.round(Math.sqrt(n) * 10) / 10, `${wz(n)} ≈ ${de(Math.round(Math.sqrt(n) * 1000) / 1000)}`, { u: 'm', tol: .051 }); },
    () => { const [a, x0] = pk([[10, 3], [5, 2], [20, 4], [30, 5], [50, 7], [2, 1]]), x1 = (x0 + a / x0) / 2; return Z(`Heron-Verfahren für ${wz(a)}: Berechne aus dem Startwert ${x0} den nächsten Näherungswert ${fs(`<i>x</i> + ${fs(a, '<i>x</i>')}`, 2)}.`, x1, `${fs(`${x0} + ${fs(a, x0)}`, 2)} = ${fr(x0 * x0 + a, 2 * x0)} ≈ ${de(Math.round(x1 * 1000) / 1000)}`, { lab: ['Ergebnis ='], bruch: 1, tol: .006 }); },
    () => W(`Welche Aussage gilt für alle positiven Zahlen <i>a</i> und <i>b</i>?`, `${wz('<i>a</i>')} · ${wz('<i>b</i>')} = ${wz('<i>a</i> · <i>b</i>')}`, [`${wz('<i>a</i>')} + ${wz('<i>b</i>')} = ${wz('<i>a</i> + <i>b</i>')}`, `${wz('<i>a</i>² + <i>b</i>²')} = <i>a</i> + <i>b</i>`, `${wz('<i>a</i> − <i>b</i>')} = ${wz('<i>a</i>')} − ${wz('<i>b</i>')}`], `Gegenbeispiel für die Summe: ${wz(9)} + ${wz(16)} = 7, aber ${wz(25)} = 5.`)
  ]]);

  /* ---------- 2 Rechnen mit Wurzeln ---------- */
  st.push([[
    () => { const [n, q] = pk([[72, 36], [50, 25], [48, 16], [45, 9], [98, 49], [75, 25], [200, 100], [12, 4], [18, 9], [80, 16]]); return Z(`Welche ist die größte Quadratzahl, durch die ${n} teilbar ist?`, q, `${n} = ${q} · ${n / q}`); },
    () => { const a = r(11, 20); return Z(`Berechne ${a}².`, a * a, `${a} · ${a} = ${a * a}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne (${a} + ${b})² mit einer binomischen Formel.`, (a + b) ** 2, `${a}² + 2 · ${a} · ${b} + ${b}² = ${a * a} + ${2 * a * b} + ${b * b} = ${(a + b) ** 2}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne (${a} + ${b}) · (${a} − ${b}).`, a * a - b * b, `${a}² − ${b}² = ${de(a * a - b * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 9), b = r(2, 9); return W(`Fasse zusammen: ${a}<i>a</i> + ${b}<i>a</i>`, `${a + b}<i>a</i>`, [`${a * b}<i>a</i>`, `${a + b}<i>a</i>²`, `${a}<i>a</i>${b}`], 'Gleichartige Summanden werden addiert.'); }
  ], [
    () => { const [a, b] = pk([[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [6, 24], [2, 50], [3, 48]]); return Z(`Berechne ${wz(a)} · ${wz(b)}.`, Math.sqrt(a * b), `${wz(a * b)} = ${Math.sqrt(a * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const [a, b] = pk([[50, 2], [27, 3], [72, 2], [48, 3], [80, 5], [98, 2], [75, 3], [200, 2]]); return Z(`Berechne ${fs(wz(a), wz(b))}.`, Math.sqrt(a / b), `${wz(fs(a, b))} = ${wz(a / b)} = ${Math.sqrt(a / b)}`, { lab: ['Ergebnis ='] }); },
    () => { const k = r(2, 7), m = pk([2, 3, 5, 6, 7]); return Z(`Ziehe teilweise die Wurzel: ${wz(k * k * m)} = □ · ${wz(m)}`, k, `${wz(k * k * m)} = ${wz(`${k * k} · ${m}`)} = ${k}${wz(m)}`, { lab: ['□ ='] }); },
    () => { const a = rz(-6, 9), b = rz(-6, 9), m = pk([2, 3, 5, 7]); return Z(`Fasse zusammen: ${de(a)}${wz(m)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}${wz(m)} = □${wz(m)}`, a + b, `(${de(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)})${wz(m)} = ${de(a + b)}${wz(m)}`, { lab: ['□ ='] }); },
    () => { const a = pk([2, 3, 5, 7, 11, 13, 17]); return Z(`Berechne (${wz(a)})² · 2.`, 2 * a, `(${wz(a)})² = ${a}, also ${2 * a}`, { lab: ['Ergebnis ='] }); }
  ], [
    () => { const m = pk([2, 3, 5, 6, 7]), k = r(1, 5); return Z(`Mache den Nenner rational: ${fs(k * m, wz(m))} = □ · ${wz(m)}`, k, `Mit ${wz(m)} erweitern: ${fs(k * m + wz(m), m)} = ${k}${wz(m)}`, { lab: ['□ ='] }); },
    () => { const m = pk([2, 3, 5]), a = r(2, 4), b = r(2, 5); return Z(`Fasse zusammen: ${wz(a * a * m)} + ${wz(b * b * m)} = □ · ${wz(m)}`, a + b, `${a}${wz(m)} + ${b}${wz(m)} = ${a + b}${wz(m)}`, { lab: ['□ ='] }); },
    () => { const a = pk([2, 3, 5, 6, 7, 10, 11]), b = pk([2, 3, 5, 7].filter(v => v !== a)); return Z(`Berechne (${wz(a)} + ${wz(b)}) · (${wz(a)} − ${wz(b)}).`, a - b, `(${wz(a)})² − (${wz(b)})² = ${a} − ${b} = ${de(a - b)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(1, 5), m = pk([2, 3, 5]); return Z(`Berechne (${a} + ${wz(m)})² = □ + □ · ${wz(m)}.`, [a * a + m, 2 * a], `${a}² + 2 · ${a} · ${wz(m)} + ${m} = ${a * a + m} + ${2 * a}${wz(m)}`, { lab: ['Zahl =', 'Faktor vor der Wurzel ='] }); },
    () => { const k = r(2, 9); return W(`Vereinfache ${wz(`${k * k}<i>x</i>²`)} für <i>x</i> ≥ 0.`, `${k}<i>x</i>`, [`${k * k}<i>x</i>`, `${k}<i>x</i>²`, `${wz(k)}<i>x</i>`], `${wz(k * k)} = ${k} und ${wz('<i>x</i>²')} = <i>x</i> für <i>x</i> ≥ 0`); }
  ]]);

  /* ---------- 3 Parabeln ---------- */
  st.push([[
    () => { const x0 = rz(-9, 9); return Z(`Berechne ${f()} = ${X}² für ${X} = ${de(x0)}.`, x0 * x0, `${kl(x0)}² = ${x0 * x0}`, { lab: [`${f('f', de(x0))} =`] }); },
    () => { const px = rz(-4, 4), py = rz(-4, 4); return Z(`Welche Koordinaten hat der Punkt S?${ks({ p: [[px, py, 'S']] })}`, [px, py], `S(${de(px)} | ${de(py)})`, { lab: lxy }); },
    () => { const d = rz(-5, 5), x0 = rz(-5, 6); return Z(`Berechne (${xm(d)})² für ${X} = ${de(x0)}.`, (x0 - d) ** 2, `(${de(x0 - d)})² = ${(x0 - d) ** 2}`, { lab: ['Wert ='] }); },
    () => { const a = pk([2, 3, -1, -2, 0.5]), e = rz(-6, 6), x0 = rz(-4, 4); return Z(`Berechne ${quad(a, 0, e)} für ${X} = ${de(x0)}.`, a * x0 * x0 + e, `${de(a)} · ${x0 * x0} ${e < 0 ? '−' : '+'} ${Math.abs(e)} = ${de(a * x0 * x0 + e)}`, { lab: ['Wert ='] }); },
    () => W('Welche Symmetrie hat der Graph von <i>f</i>(<i>x</i>) = <i>x</i>²?', 'Er ist achsensymmetrisch zur y-Achse.', ['Er ist punktsymmetrisch zum Ursprung.', 'Er ist achsensymmetrisch zur x-Achse.', 'Er hat keine Symmetrie.'], `<i>f</i>(−<i>x</i>) = (−<i>x</i>)² = <i>x</i>² = <i>f</i>(<i>x</i>)`)
  ], [
    () => { const d = rz(-6, 6), e = rz(-8, 8); return Z(`Gib den Scheitel der Parabel ${f()} = ${sch(1, d, e)} an.`, [d, e], `S(${de(d)} | ${de(e)})`, { lab: lxy }); },
    () => { const x0 = pk([-3, -2, -1, 1, 2, 3]), a = pk([2, 3, -1, -2, 0.5, -0.5]); return Z(`Die Parabel ${f()} = <i>a</i>${X}² geht durch P(${de(x0)} | ${de(a * x0 * x0)}). Bestimme <i>a</i>.`, a, `<i>a</i> · ${x0 * x0} = ${de(a * x0 * x0)}, also <i>a</i> = ${de(a)}`, { lab: ['<i>a</i> ='], bruch: 1 }); },
    () => { const a = pk([3, 2, 0.5, 0.25, -2, -0.5, -3]); const t = (a > 0 ? 'nach oben geöffnet' : 'nach unten geöffnet') + ', ' + (Math.abs(a) > 1 ? 'gestreckt' : 'gestaucht'), alle = ['nach oben geöffnet, gestreckt', 'nach oben geöffnet, gestaucht', 'nach unten geöffnet, gestreckt', 'nach unten geöffnet, gestaucht'];
      return W(`Wie sieht die Parabel ${f()} = ${de(a)}${X}² im Vergleich zur Normalparabel aus?`, t, alle.filter(v => v !== t), `<i>a</i> = ${de(a)} ist ${a > 0 ? 'positiv' : 'negativ'}, und sein Betrag ist ${Math.abs(a) > 1 ? 'größer' : 'kleiner'} als 1.`); },
    () => { const a = pk([1, 2, -1, -2, 0.5]), d = rz(-4, 4), e = rz(-6, 6), x0 = rz(-4, 4); return Z(`Gegeben ist ${f()} = ${sch(a, d, e)}. Berechne ${f('f', de(x0))}.`, a * (x0 - d) ** 2 + e, `${de(a)} · ${kl(x0 - d)}² ${e < 0 ? '−' : '+'} ${Math.abs(e)} = ${de(a * (x0 - d) ** 2 + e)}`, { lab: [`${f('f', de(x0))} =`] }); },
    () => { const a = pk([1, -1, 0.5, -0.5, 2]), d = r(-3, 3), e = r(-3, 3); return Z(`Lies den Scheitel der Parabel ab.${ks({ q: [[a, d, e]] })}`, [d, e], `S(${de(d)} | ${de(e)})`, { lab: lxy }); }
  ], [
    () => { const d = rz(-5, 5), e = rz(-9, 9), b = -2 * d, c = d * d + e; return Z(`Bestimme mit quadratischer Ergänzung den Scheitel von ${f()} = ${quad(1, b, c)}.`, [d, e], `${quad(1, b, c)} = (${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)}, also S(${de(d)} | ${de(e)})`, { lab: lxy }); },
    () => { const d = rz(-4, 4), e = rz(-5, 5), a = pk([1, 2, -1, 3, -2, 0.5]), x0 = d + pk([-2, -1, 1, 2]), y0 = a * (x0 - d) ** 2 + e; return Z(`Eine Parabel hat den Scheitel S(${de(d)} | ${de(e)}) und geht durch P(${de(x0)} | ${de(y0)}). Bestimme <i>a</i> in ${f()} = <i>a</i>(${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)}.`, a, `${de(y0)} = <i>a</i> · ${(x0 - d) ** 2} ${e < 0 ? '−' : '+'} ${Math.abs(e)}, also <i>a</i> = ${de(a)}`, { lab: ['<i>a</i> ='], bruch: 1 }); },
    () => { const d = rz(-4, 4), k = r(1, 5); return Z(`Bestimme die Nullstellen von ${f()} = (${xm(d)})² − ${k * k}.`, [d - k, d + k], `(${xm(d)})² = ${k * k}, also ${xm(d)} = ±${k}`, { lab: l12 }); },
    () => { const d = rz(-4, 4), e = rz(-5, 5), ri = d > 0 ? 'rechts' : 'links', ob = e > 0 ? 'oben' : 'unten';
      return W(`Die Normalparabel wird um ${Math.abs(d)} nach ${ri} und um ${Math.abs(e)} nach ${ob} verschoben. Welche Gleichung hat sie?`, `${Y()} = ${sch(1, d, e)}`, [`${Y()} = ${sch(1, -d, e)}`, `${Y()} = ${sch(1, d, -e)}`, `${Y()} = ${sch(1, -d, -e)}`], `Um ${Math.abs(d)} nach ${ri}: (${xm(d)})²; um ${Math.abs(e)} nach ${ob}: ${e < 0 ? '−' : '+'} ${Math.abs(e)}`); },
    () => { const d = rz(-5, 5), e = rz(-6, 9); return Z(`Welchen größten Funktionswert hat ${f()} = −(${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)}?`, e, `Die Parabel ist nach unten geöffnet; der Scheitel S(${de(d)} | ${de(e)}) ist der höchste Punkt.`, { lab: ['größter Wert ='] }); }
  ]]);
  function Y() { return '<i>y</i>'; }

  /* ---------- 4 Quadratische Gleichungen ---------- */
  st.push([[
    () => { const a = r(2, 15); return Z(`Gib die positive Lösung von ${X}² = ${a * a} an.`, a, `${a}² = ${a * a}`, { lab: lx }); },
    () => { const a = r(1, 9); return W(`Multipliziere aus: (${lin(1, a)})²`, quad(1, 2 * a, a * a), [quad(1, 0, a * a), quad(1, a, a * a), quad(1, 2 * a, 2 * a)], `(<i>a</i> + <i>b</i>)² = <i>a</i>² + 2<i>ab</i> + <i>b</i>²`); },
    () => { const a = r(2, 12); return W(`Schreibe ${quad(1, 0, -a * a)} als Produkt.`, `(${lin(1, a)})(${lin(1, -a)})`, [`(${lin(1, -a)})²`, `(${lin(1, a)})²`, `${X}(${lin(1, -a * a)})`], `Dritte binomische Formel: <i>a</i>² − <i>b</i>² = (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>)`); },
    () => { const a = rz(-6, 6); let b; do b = rz(-6, 6); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Löse (${xm(a)})(${xm(b)}) = 0.`, [p, q], `Ein Produkt ist null, wenn ein Faktor null ist: ${X} = ${de(a)} oder ${X} = ${de(b)}`, { lab: l12 }); },
    () => { const b = rz(-7, 7), c = rz(-9, 9), x0 = rz(-4, 4); return Z(`Berechne ${quad(1, b, c)} für ${X} = ${de(x0)}.`, x0 * x0 + b * x0 + c, `${x0 * x0} ${b * x0 < 0 ? '−' : '+'} ${Math.abs(b * x0)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${de(x0 * x0 + b * x0 + c)}`, { lab: ['Wert ='] }); }
  ], [
    () => { const a = r(1, 12); return Z(`Löse ${quad(1, 0, -a * a)} = 0.`, [-a, a], `${X}² = ${a * a}, also ${X} = ±${a}`, { lab: l12 }); },
    () => { const b = rz(-9, 9), [p, q] = [0, -b].sort((u, v) => u - v); return Z(`Löse ${quad(1, b, 0)} = 0.`, [p, q], `Ausklammern: ${X}(${lin(1, b)}) = 0, also ${X} = 0 oder ${X} = ${de(-b)}`, { lab: l12 }); },
    () => { const a = rz(-7, 7); let b; do b = rz(-7, 7); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Löse ${quad(1, -(a + b), a * b)} = 0. Tipp: Die Gleichung lässt sich als (${X} − …)(${X} − …) = 0 schreiben.`, [p, q], `(${xm(a)})(${xm(b)}) = 0`, { lab: l12 }); },
    () => { const a = pk([1, 2, -1, 3]), b = rz(-8, 8), c = rz(-9, 9); return Z(`Berechne die Diskriminante <i>D</i> = <i>b</i>² − 4<i>ac</i> von ${quad(a, b, c)} = 0.`, b * b - 4 * a * c, `${kl(b)}² − 4 · ${kl(a)} · ${kl(c)} = ${b * b} ${-4 * a * c < 0 ? '−' : '+'} ${Math.abs(4 * a * c)} = ${de(b * b - 4 * a * c)}`, { lab: ['<i>D</i> ='] }); },
    () => { const b = rz(-6, 6); const typ = r(0, 2), c = typ === 0 ? b * b / 4 + 0 : typ === 1 ? Math.floor(b * b / 4) - r(1, 5) : Math.ceil(b * b / 4) + r(1, 5); const D = b * b - 4 * c, n = D > 0 ? 2 : D === 0 ? 1 : 0;
      if (!Number.isInteger(c)) return st[3][1][4](); const o = { 2: 'zwei Lösungen', 1: 'genau eine Lösung', 0: 'keine Lösung' }; return W(`Wie viele Lösungen hat ${quad(1, b, c)} = 0?`, o[n], [0, 1, 2].filter(v => v !== n).map(v => o[v]), `<i>D</i> = ${b * b} − ${kl(4 * c)} = ${de(D)}${D > 0 ? ' &gt; 0' : D < 0 ? ' &lt; 0' : ''}`); }
  ], [
    () => { const a = rz(-8, 8); let b; do b = rz(-8, 8); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Löse mit der Lösungsformel: ${quad(1, -(a + b), a * b)} = 0`, [p, q], `<i>D</i> = ${(a - b) ** 2}, ${X} = ${fs(`${de(a + b)} ± ${Math.abs(a - b)}`, 2)}`, { lab: l12 }); },
    () => { const k = pk([2, 3, -2]), a = rz(-5, 5); let b; do b = rz(-5, 5); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Löse ${quad(k, -k * (a + b), k * a * b)} = 0.`, [p, q], `Durch ${kl(k)} teilen: ${quad(1, -(a + b), a * b)} = 0, also ${X} = ${de(a)} oder ${X} = ${de(b)}`, { lab: l12 }); },
    () => { const d = rz(-4, 4), k = r(1, 4), b = -2 * d, c = d * d - k * k; return Z(`Bestimme die Nullstellen von ${f()} = ${quad(1, b, c)}.`, [d - k, d + k], `Quadratische Ergänzung: (${xm(d)})² = ${k * k}`, { lab: l12 }); },
    () => { const b = 2 * rz(-6, 6); return Z(`Für welches <i>c</i> hat ${quad(1, b, 0).replace(/$/, '')} + <i>c</i> = 0 genau eine Lösung?`, b * b / 4, `<i>D</i> = ${b * b} − 4<i>c</i> = 0, also <i>c</i> = ${b * b / 4}`, { lab: ['<i>c</i> ='] }); },
    () => { const x = r(3, 12), d = r(1, 6); return Z(`Ein Rechteck ist ${d} cm länger als breit und hat den Flächeninhalt ${x * (x + d)} cm². Wie breit ist es?`, x, `<i>x</i>(<i>x</i> + ${d}) = ${x * (x + d)}; positive Lösung <i>x</i> = ${x}`, { u: 'cm' }); }
  ]]);

  /* ---------- 5 Quadratische Funktionen anwenden ---------- */
  st.push([[
    () => { const a = r(3, 15), b = r(2, 12); return Z(`Ein Rechteck ist ${a} m lang und ${b} m breit. Berechne den Flächeninhalt.`, a * b, `${a} · ${b} = ${a * b}`, { u: 'm²' }); },
    () => { const U = 2 * r(10, 30), a = r(2, U / 2 - 2); return Z(`Ein Rechteck hat den Umfang ${U} m und ist ${a} m lang. Wie breit ist es?`, U / 2 - a, `${fs(U, 2)} − ${a} = ${U / 2 - a}`, { u: 'm' }); },
    () => { const a = pk([5, -5, 2, -2, 0.5]), t = r(1, 6); return Z(`Berechne ${de(a)}<i>t</i>² für <i>t</i> = ${t}.`, a * t * t, `${de(a)} · ${t * t} = ${de(a * t * t)}`, { lab: ['Wert ='] }); },
    () => { const d = rz(-6, 6), e = rz(-9, 9), a = pk([1, -1, 2, -2]); return Z(`Gib den Scheitel von ${f()} = ${sch(a, d, e)} an.`, [d, e], `S(${de(d)} | ${de(e)})`, { lab: lxy }); },
    () => { const x0 = rz(-6, 9), a = r(2, 7), b = rz(-9, 9); return Z(`Löse ${lin(a, b)} = ${de(a * x0 + b)}.`, x0, `${X} = ${de(x0)}`, { lab: lx }); }
  ], [
    () => { const U = 4 * r(5, 20); return Z(`Ein Rechteck hat den Umfang ${U} m. Wie groß kann sein Flächeninhalt höchstens sein?`, (U / 4) ** 2, `Am größten ist er beim Quadrat mit der Seite ${U / 4} m: ${(U / 4) ** 2} m²`, { u: 'm²' }); },
    () => { const v = pk([10, 15, 20, 25]), t = pk([1, 2, 0.5]); return Z(`Ein Ball wird hochgeworfen: <i>h</i>(<i>t</i>) = −5<i>t</i>² + ${v}<i>t</i> (<i>h</i> in m, <i>t</i> in s). Wie hoch ist er nach ${de(t)} s?`, -5 * t * t + v * t, `−5 · ${de(t * t)} + ${v} · ${de(t)} = ${de(-5 * t * t + v * t)}`, { u: 'm' }); },
    () => { const a = r(1, 9); return Z(`Wo schneidet die Parabel ${Y()} = ${X}² die Gerade ${Y()} = ${a * a}? Gib beide x-Werte an.`, [-a, a], `${X}² = ${a * a}, also ${X} = ±${a}`, { lab: l12 }); },
    () => { const H = r(8, 30), a = pk([0.1, 0.2, 0.05]); return Z(`Ein Brückenbogen hat die Form <i>h</i>(${X}) = −${de(a)}${X}² + ${H} (in m). Wie hoch ist der Bogen in der Mitte?`, H, `In der Mitte ist ${X} = 0: <i>h</i>(0) = ${H}`, { u: 'm' }); },
    () => { const b = r(10, 30), c = r(20, 90), x0 = r(2, b - 2); return Z(`Der Gewinn einer Firma ist <i>G</i>(${X}) = ${quad(-1, b, -c)} (in Tausend €). Berechne <i>G</i>(${x0}).`, -x0 * x0 + b * x0 - c, `−${x0 * x0} + ${b * x0} − ${c} = ${de(-x0 * x0 + b * x0 - c)}`, { u: 'Tausend €' }); }
  ], [
    () => { const d = rz(-6, 6), e = rz(-9, 12); return Z(`Bestimme den größten Funktionswert von ${f()} = ${quad(-1, 2 * d, e - d * d)}.`, e, `${quad(-1, 2 * d, e - d * d)} = −(${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)}; höchster Punkt S(${de(d)} | ${de(e)})`, { lab: ['größter Wert ='] }); },
    () => { const v = pk([10, 20, 30]); return Z(`Ein Ball wird hochgeworfen: <i>h</i>(<i>t</i>) = −5<i>t</i>² + ${v}<i>t</i>. Wie hoch steigt er höchstens?`, v * v / 20, `Scheitel bei <i>t</i> = ${fs(v, 10)} = ${v / 10} s: <i>h</i> = ${de(v * v / 20)} m`, { u: 'm' }); },
    () => { const a = rz(-4, 4); let b; do b = rz(-4, 4); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Berechne die x-Werte der Schnittpunkte von ${Y()} = ${X}² und ${Y()} = ${lin(a + b, -a * b)}.`, [p, q], `${quad(1, -(a + b), a * b)} = 0, also ${X} = ${de(a)} oder ${X} = ${de(b)}`, { lab: l12 }); },
    () => { const a = rz(-3, 3), b = rz(-4, 4), c = rz(-5, 5), f1 = a + b + c, fm = a - b + c; return Z(`Eine Parabel ${Y()} = <i>a</i>${X}² + <i>b</i>${X} + <i>c</i> geht durch (0 | ${de(c)}), (1 | ${de(f1)}) und (−1 | ${de(fm)}). Bestimme <i>a</i> und <i>b</i>.`, [a, b], `<i>c</i> = ${de(c)}; <i>a</i> + <i>b</i> = ${de(f1 - c)} und <i>a</i> − <i>b</i> = ${de(fm - c)}`, { lab: ['<i>a</i> =', '<i>b</i> ='] }); },
    () => { const L = 4 * r(5, 25); return Z(`Mit ${L} m Zaun wird an einer Mauer ein Rechteck eingezäunt (drei Seiten). Wie groß ist die Fläche höchstens?`, L * L / 8, `<i>A</i>(<i>x</i>) = <i>x</i>(${L} − 2<i>x</i>), Scheitel bei <i>x</i> = ${L / 4}: <i>A</i> = ${L / 4} · ${L / 2} = ${L * L / 8}`, { u: 'm²' }); }
  ]]);

  /* ---------- 6 Verknüpfte Ereignisse ---------- */
  const vft = (a, b, c, d) => tab([['', ['B', 'B̄', 'Summe']], ['A', [a, b, a + b].map(String)], ['Ā', [c, d, c + d].map(String)], ['Summe', [a + c, b + d, a + b + c + d].map(String)]]);
  st.push([[
    () => { const n = pk([20, 25, 40, 50]), k = r(1, n - 1); return Z(`Von ${n} Schülern fahren ${k} mit dem Bus. Gib den Anteil als Dezimalzahl an.`, k / n, `${fs(k, n)} = ${de(k / n)}`, { lab: ['Anteil ='], bruch: 1 }); },
    () => { const p = pk([10, 20, 25, 30, 40, 60, 75]), G = pk([40, 80, 120, 200, 300]); return Z(`Wie viel sind ${p} % von ${G}?`, p * G / 100, `${fs(p, 100)} · ${G} = ${p * G / 100}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(1, 5), b = r(1, 5), n = pk([6, 8, 10, 12]); return Z(`Berechne ${fs(a, n)} + ${fs(b, n)}.`, (a + b) / n, `${fr(a + b, n)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const [t, z] = pk([['eine Zahl größer als 2', 4], ['eine ungerade Zahl', 3], ['eine 5 oder 6', 2], ['keine 1', 5]]); return Z(`Ein Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, z / 6, `<i>P</i> = ${fr(z, 6)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const p = pk([0.1, 0.25, 0.3, 0.45, 0.6, 0.85]); return Z(`<i>P</i>(<i>A</i>) = ${de(p)}. Wie groß ist <i>P</i>(<i>Ā</i>)?`, 1 - p, `1 − ${de(p)} = ${de(1 - p)}`, { lab: ['<i>P</i>(<i>Ā</i>) ='], bruch: 1 }); }
  ], [
    () => { const a = r(3, 20), b = r(3, 20), c = r(3, 20), d = r(3, 20); return Z(`Ergänze die Vierfeldertafel: Was steht im Feld „?“?${vft(a, b, c, d).replace(`<td>${a + b}</td>`, '<td>?</td>')}`, a + b, `${a} + ${b} = ${a + b}`, { lab: ['? ='] }); },
    () => { const a = r(3, 20), b = r(3, 20), c = r(3, 20), d = r(3, 20), n = a + b + c + d; return Z(`Wie groß ist <i>P</i>(<i>A</i> ∩ <i>B</i>)?${vft(a, b, c, d)}`, a / n, `${fs(a, n)}${fr(a, n) !== fs(a, n) ? ' = ' + fr(a, n) : ''}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const pa = pk([0.3, 0.4, 0.5, 0.6]), pb = pk([0.2, 0.3, 0.4, 0.5]), pab = pk([0.1, 0.15, 0.2].filter(v => v <= Math.min(pa, pb))); return Z(`<i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}, <i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(pab)}. Berechne <i>P</i>(<i>A</i> ∪ <i>B</i>).`, Math.round((pa + pb - pab) * 100) / 100, `${de(pa)} + ${de(pb)} − ${de(pab)} = ${de(Math.round((pa + pb - pab) * 100) / 100)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const a = r(3, 20), b = r(3, 20), c = r(3, 20), d = r(3, 20), n = a + b + c + d; return Z(`Wie groß ist <i>P</i>(<i>Ā</i>)?${vft(a, b, c, d)}`, (c + d) / n, `${fs(c + d, n)}${fr(c + d, n) !== fs(c + d, n) ? ' = ' + fr(c + d, n) : ''}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => W('Was bedeutet das Ereignis <i>A</i> ∩ <i>B</i>?', '<i>A</i> und <i>B</i> treten beide ein.', ['<i>A</i> oder <i>B</i> tritt ein (oder beide).', 'Weder <i>A</i> noch <i>B</i> tritt ein.', 'Nur <i>A</i> tritt ein.'], '∩ heißt „und“, ∪ heißt „oder“.')
  ], [
    () => { const pa = pk([0.3, 0.4, 0.5]), pb = pk([0.2, 0.3, 0.4]), pab = pk([0.1, 0.15]), v = Math.round((1 - pa - pb + pab) * 100) / 100; return Z(`<i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}, <i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(pab)}. Wie groß ist die Wahrscheinlichkeit, dass weder <i>A</i> noch <i>B</i> eintritt?`, v, `1 − <i>P</i>(<i>A</i> ∪ <i>B</i>) = 1 − ${de(Math.round((pa + pb - pab) * 100) / 100)} = ${de(v)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const pa = pk([0.4, 0.5, 0.6]), pb = pk([0.3, 0.4, 0.5]), pab = pk([0.1, 0.2, 0.25]), pu = Math.round((pa + pb - pab) * 100) / 100; return Z(`<i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}, <i>P</i>(<i>A</i> ∪ <i>B</i>) = ${de(pu)}. Berechne <i>P</i>(<i>A</i> ∩ <i>B</i>).`, pab, `${de(pa)} + ${de(pb)} − ${de(pu)} = ${de(pab)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const a = r(3, 15), b = r(3, 15), c = r(3, 15), d = r(3, 15), n = a + b + c + d; return Z(`Wie groß ist <i>P</i>(<i>A</i> ∪ <i>B</i>)?${vft(a, b, c, d)}`, (a + b + c) / n, `${fs(`${a} + ${b} + ${c}`, n)} ${fr(a + b + c, n) !== fs(a + b + c, n) ? ' = ' + fr(a + b + c, n) : ''}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const [ta, A] = pk([['eine gerade Zahl', [2, 4, 6]], ['eine Primzahl', [2, 3, 5]], ['eine Zahl kleiner als 3', [1, 2]]]), [tb, B] = pk([['eine Zahl größer als 3', [4, 5, 6]], ['eine 1', [1]], ['eine Zahl größer als 4', [5, 6]]]), u = new Set(A.concat(B)).size;
      return Z(`Ein Würfel wird geworfen. <i>A</i>: ${ta}, <i>B</i>: ${tb}. Berechne <i>P</i>(<i>A</i> ∪ <i>B</i>).`, u / 6, `<i>A</i> ∪ <i>B</i> = {${[...new Set(A.concat(B))].sort().join('; ')}}: ${fr(u, 6)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const pa = pk([0.2, 0.3, 0.4]), pb = pk([0.1, 0.2, 0.3]), un = Math.random() < .5, pab = un ? 0 : pk([0.05, 0.1]); return W(`<i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}, <i>P</i>(<i>A</i> ∪ <i>B</i>) = ${de(Math.round((pa + pb - pab) * 100) / 100)}. Was folgt daraus?`, un ? '<i>A</i> und <i>B</i> sind unvereinbar.' : '<i>A</i> und <i>B</i> können gemeinsam eintreten.', [un ? '<i>A</i> und <i>B</i> können gemeinsam eintreten.' : '<i>A</i> und <i>B</i> sind unvereinbar.', '<i>A</i> ist das Gegenereignis von <i>B</i>.'], `<i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(pa)} + ${de(pb)} − <i>P</i>(<i>A</i> ∪ <i>B</i>) = ${de(pab)}`); }
  ]]);

  /* ---------- 7 Ähnlichkeit und Strahlensatz ---------- */
  st.push([[
    () => { const k = pk([1000, 5000, 10000, 25000, 50000]), c = pk([2, 3, 4, 5, 8]); return Z(`Auf einer Karte im Maßstab 1 : ${k} ist ein Weg ${c} cm lang. Wie lang ist er in Wirklichkeit (in m)?`, c * k / 100, `${c} cm · ${k} = ${c * k} cm = ${de(c * k / 100)} m`, { u: 'm' }); },
    () => { const a = r(2, 9), b = r(2, 9), k = r(2, 5); return Z(`Schreibe das Verhältnis ${a * k} : ${b * k} als vollständig gekürzten Bruch.`, a / b, `${fs(a * k, b * k)} = ${fr(a, b)}`, { lab: ['Bruch ='], bruch: 1 }); },
    () => { const p = pk([2, 3, 4, 5]), n = r(3, 8), m = r(9, 15); return Z(`${n} Pakete wiegen ${n * p} kg. Wie viel wiegen ${m} Pakete?`, m * p, `Ein Paket: ${p} kg, also ${m * p} kg`, { u: 'kg' }); },
    () => { const a = r(2, 9), b = r(2, 9), m = r(2, 5); return Z(`Löse ${fs(X, a * m)} = ${fs(b, a)}.`, b * m, `${X} = ${fs(b, a)} · ${a * m} = ${b * m}`, { lab: lx }); },
    () => { const a = r(3, 12), b = r(2, 9); return Z(`Berechne den Flächeninhalt eines Rechtecks mit den Seiten ${a} cm und ${b} cm.`, a * b, `${a * b} cm²`, { u: 'cm²' }); }
  ], [
    () => { const k = pk([2, 3, 1.5, 0.5, 2.5]), a = pk([2, 4, 6, 8]); return Z(`Eine Figur wird mit dem Faktor <i>k</i> = ${de(k)} vergrößert. Eine Seite ist ${a} cm lang. Wie lang ist die Bildseite?`, k * a, `${de(k)} · ${a} cm = ${de(k * a)} cm`, { u: 'cm' }); },
    () => { const a = pk([2, 3, 4, 5, 6]), k = pk([2, 3, 1.5, 2.5, 4]); return Z(`Eine Seite ist ${a} cm lang, die entsprechende Bildseite ${de(a * k)} cm. Bestimme den Streckfaktor.`, k, `<i>k</i> = ${fs(de(a * k), a)} = ${de(k)}`, { lab: ['<i>k</i> ='], bruch: 1 }); },
    () => { const sa = r(2, 6), k = r(2, 4), ab = r(2, 7); return Z(`Strahlensatz: Zwei parallele Strecken schneiden zwei Strahlen aus S. Es gilt SA = ${sa} cm, SA′ = ${sa * k} cm und AB = ${ab} cm. Wie lang ist A′B′?`, ab * k, `${fs("A′B′", 'AB')} = ${fs("SA′", 'SA')} = ${k}, also A′B′ = ${ab * k} cm`, { u: 'cm' }); },
    () => { const k = pk([2, 3, 4, 0.5]), A = pk([6, 8, 10, 12]); return Z(`Eine Figur mit dem Flächeninhalt ${A} cm² wird mit dem Faktor ${de(k)} gestreckt. Wie groß ist der neue Flächeninhalt?`, A * k * k, `Fläche mal <i>k</i>² = ${de(k * k)}: ${de(A * k * k)} cm²`, { u: 'cm²' }); },
    () => { const [a, b, c] = pk(TR), k = pk([2, 3, 0.5]), ja = Math.random() < .5, s2 = ja ? [a * k, b * k, c * k] : [a * k, b * k + 1, c * k]; return JN(`Ein Dreieck hat die Seiten ${a}, ${b} und ${c} cm, ein anderes ${s2.map(de).join(', ')} cm. Sind die Dreiecke ähnlich?`, ja, ja ? `Alle Seiten sind mit ${de(k)} multipliziert.` : 'Die Seitenverhältnisse stimmen nicht überein.'); }
  ], [
    () => { const a = r(2, 6), b = r(1, 6), c = r(2, 8), v = c * (a + b) / a; if (!Number.isInteger(v * 2)) return st[6][2][0](); return Z(`Strahlensatz: SA = ${a} cm, AA′ = ${b} cm (A′ liegt weiter außen), AB = ${c} cm, AB ∥ A′B′. Wie lang ist A′B′?`, v, `A′B′ = ${c} · ${fs(a + b, a)} = ${de(v)} cm`, { u: 'cm' }); },
    () => { const h = pk([1, 1.5, 2]), s = pk([0.5, 1, 1.5, 2]), S = pk([6, 8, 9, 12, 15]), H = h * S / s; if (!Number.isInteger(H * 2)) return st[6][2][1](); return Z(`Ein ${de(h)} m hoher Stab wirft einen ${de(s)} m langen Schatten. Ein Baum wirft zur selben Zeit einen ${S} m langen Schatten. Wie hoch ist der Baum?`, H, `<i>H</i> = ${de(h)} · ${fs(S, de(s))} = ${de(H)} m`, { u: 'm' }); },
    () => { const k = pk([2, 3, 0.5]), V = pk([8, 10, 20, 27]); return Z(`Ein Körper mit dem Volumen ${V} cm³ wird mit dem Faktor ${de(k)} gestreckt. Wie groß ist das neue Volumen?`, V * k ** 3, `Volumen mal <i>k</i>³ = ${de(k ** 3)}: ${de(V * k ** 3)} cm³`, { u: 'cm³' }); },
    () => { const k = pk([2, 3, 4, 5]), A = pk([2, 3, 5, 6]); return Z(`Eine Figur hat ${A} cm² Flächeninhalt, ihr Bild ${A * k * k} cm². Mit welchem Faktor wurde gestreckt?`, k, `<i>k</i>² = ${k * k}, also <i>k</i> = ${k}`, { lab: ['<i>k</i> ='] }); },
    () => { const m = pk([10000, 20000, 25000, 50000]), km = pk([1, 2, 5, 10]); return Z(`Wie viele cm sind ${km} km auf einer Karte im Maßstab 1 : ${m}?`, km * 100000 / m, `${km} km = ${km * 100000} cm; ${fs(km * 100000, m)} = ${de(km * 100000 / m)} cm`, { u: 'cm' }); }
  ]]);

  /* ---------- 8 Potenzfunktionen und allgemeine Wurzel ---------- */
  st.push([[
    () => { const [a, n] = pk([[2, 5], [2, 7], [3, 4], [5, 3], [2, 10], [4, 3], [10, 5]]); return Z(`Berechne ${a}<sup>${n}</sup>.`, a ** n, `${a ** n}`, { lab: ['Ergebnis ='] }); },
    () => { const a = -r(2, 5), n = pk([2, 3, 4]); return Z(`Berechne (${de(a)})<sup>${n}</sup>.`, a ** n, `${n % 2 ? 'Ungerader' : 'Gerader'} Exponent: ${de(a ** n)}`, { lab: ['Ergebnis ='] }); },
    () => { const n = r(1, 4); return Z(`Berechne 10<sup>−${n}</sup> als Dezimalzahl.`, 10 ** -n, `${fs(1, 10 ** n)} = ${de(10 ** -n)}`, { lab: ['Ergebnis ='] }); },
    () => { const m = r(2, 9), n = r(2, 9); return Z(`Ergänze den Exponenten: <i>a</i><sup>${m}</sup> · <i>a</i><sup>${n}</sup> = <i>a</i><sup>□</sup>`, m + n, `Exponenten addieren: ${m + n}`, { lab: ['□ ='] }); },
    () => { const m = r(2, 6), n = r(2, 5); return Z(`Ergänze den Exponenten: (<i>a</i><sup>${m}</sup>)<sup>${n}</sup> = <i>a</i><sup>□</sup>`, m * n, `Exponenten multiplizieren: ${m * n}`, { lab: ['□ ='] }); }
  ], [
    () => { const a = r(2, 6); return Z(`Berechne ${wz(a ** 3, 3)}.`, a, `${a}³ = ${a ** 3}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 15); return Z(`Berechne ${a * a}<sup>${fs(1, 2)}</sup>.`, a, `${a * a}<sup>½</sup> = ${wz(a * a)} = ${a}`, { lab: ['Ergebnis ='] }); },
    () => { const [b, z, n, v] = pk([[8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 4, 8], [4, 3, 2, 8], [9, 3, 2, 27], [32, 2, 5, 4], [64, 2, 3, 16]]); return Z(`Berechne ${b}<sup>${fs(z, n)}</sup>.`, v, `(${wz(b, n === 2 ? '' : n)})<sup>${z}</sup> = ${Math.round(b ** (1 / n))}<sup>${z}</sup> = ${v}`, { lab: ['Ergebnis ='] }); },
    () => { const a = rz(-5, 5), n = pk([3, 5]); return Z(`Löse ${X}<sup>${n}</sup> = ${de(a ** n)}.`, a, `${kl(a)}<sup>${n}</sup> = ${de(a ** n)} – bei ungeradem Exponenten gibt es genau eine Lösung.`, { lab: lx }); },
    () => { const n = pk([2, 4, 6, 3, 5]), g = n % 2 === 0; return W(`Welche Symmetrie hat der Graph von ${f()} = ${X}<sup>${n}</sup>?`, g ? 'achsensymmetrisch zur y-Achse' : 'punktsymmetrisch zum Ursprung', [g ? 'punktsymmetrisch zum Ursprung' : 'achsensymmetrisch zur y-Achse', 'achsensymmetrisch zur x-Achse', 'keine Symmetrie'], `${g ? 'Gerader' : 'Ungerader'} Exponent`); }
  ], [
    () => { const a = r(1, 4); return Z(`Löse ${X}<sup>4</sup> = ${a ** 4}. Gib beide Lösungen an.`, [-a, a], `${X} = ±${wz(a ** 4, 4)} = ±${a}`, { lab: l12 }); },
    () => { const a = pk([2, 3, 4, 5]), n = pk([1, 2, 3].filter(e => a ** e <= 125)); return Z(`Berechne ${a}<sup>−${n}</sup>.`, a ** -n, `${fs(1, a ** n)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const [b, z, n, v] = pk([[16, 3, 4, 8], [81, 3, 4, 27], [32, 3, 5, 8], [125, 2, 3, 25], [8, 4, 3, 16], [27, 4, 3, 81]]); return Z(`Berechne ${b}<sup>${fs(z, n)}</sup>.`, v, `${wz(b, n)} = ${Math.round(b ** (1 / n))}, hoch ${z}: ${v}`, { lab: ['Ergebnis ='] }); },
    () => { const m = r(2, 6), n = r(1, m - 1); return W(`Vereinfache ${X}<sup>${m}</sup> · ${X}<sup>−${n}</sup>.`, m - n === 1 ? X : `${X}<sup>${m - n}</sup>`, [`${X}<sup>${m + n}</sup>`, `${X}<sup>${de(-m * n)}</sup>`, `${X}<sup>${m}</sup>`].filter(v => v !== `${X}<sup>${m - n}</sup>`), `${m} + (−${n}) = ${m - n}`); },
    () => { const n = pk([2, 3, 4, 5]), c = pk([-8, -1, 16, 0]), o = n % 2 ? 1 : c > 0 ? 2 : c === 0 ? 1 : 0, t = { 0: 'keine Lösung', 1: 'genau eine Lösung', 2: 'zwei Lösungen' };
      return W(`Wie viele Lösungen hat ${X}<sup>${n}</sup> = ${de(c)}?`, t[o], [0, 1, 2].filter(v => v !== o).map(v => t[v]), n % 2 ? 'Ungerader Exponent: immer genau eine Lösung.' : c > 0 ? 'Gerader Exponent und positive Zahl: zwei Lösungen.' : c === 0 ? 'Nur ' + X + ' = 0.' : 'Eine gerade Potenz ist nie negativ.'); }
  ]]);

  /* ---------- 9 Satz des Pythagoras ---------- */
  st.push([[
    () => { const a = r(2, 12), b = r(2, 12); return Z(`Berechne ${a}² + ${b}².`, a * a + b * b, `${a * a} + ${b * b} = ${a * a + b * b}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(4, 25); return Z(`Berechne ${wz(a * a)}.`, a, `${a}² = ${a * a}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(3, 15); return Z(`Wie groß ist der Flächeninhalt eines Quadrats mit der Seite ${a} cm?`, a * a, `${a}² = ${a * a}`, { u: 'cm²' }); },
    () => { const w = pk([[90, 30, 60], [90, 45, 45], [80, 50, 50], [70, 60, 50], [90, 20, 70], [100, 40, 40]]), ja = w[0] === 90; return JN(`Ein Dreieck hat die Winkel ${w.join('°, ')}°. Ist es rechtwinklig?`, ja, ja ? 'Ein Winkel ist 90°.' : 'Kein Winkel ist 90°.'); },
    () => { const g = r(3, 12), h = r(2, 10); return Z(`Ein rechtwinkliges Dreieck hat die Katheten ${g} cm und ${h} cm. Berechne seinen Flächeninhalt.`, g * h / 2, `${fs(1, 2)} · ${g} · ${h} = ${de(g * h / 2)}`, { u: 'cm²' }); }
  ], [
    () => { const [a, b, c] = pk(TR); return Z(`Die Katheten eines rechtwinkligen Dreiecks sind ${a} cm und ${b} cm lang. Berechne die Hypotenuse.`, c, `<i>c</i> = ${wz(`${a * a} + ${b * b}`)} = ${wz(c * c)} = ${c}`, { u: 'cm' }); },
    () => { const [a, b, c] = pk(TR); return Z(`Ein rechtwinkliges Dreieck hat die Hypotenuse ${c} cm und eine Kathete ${a} cm. Wie lang ist die andere Kathete?`, b, `${wz(`${c * c} − ${a * a}`)} = ${wz(b * b)} = ${b}`, { u: 'cm' }); },
    () => { const [a, b, c] = pk(TR), ja = Math.random() < .5, cc = ja ? c : c + 1; return JN(`Ein Dreieck hat die Seiten ${a} cm, ${b} cm und ${cc} cm. Ist es rechtwinklig?`, ja, `${a}² + ${b}² = ${a * a + b * b}, ${cc}² = ${cc * cc}`); },
    () => { const [a, b, c] = pk(TR); return Z(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist seine Diagonale?`, c, `${wz(`${a * a} + ${b * b}`)} = ${c}`, { u: 'cm' }); },
    () => { const [a, b, c] = pk(TR.slice(0, 5)), x1 = rz(-3, 3), y1 = rz(-3, 3), sx = pk([1, -1]), sy = pk([1, -1]); return Z(`Berechne den Abstand der Punkte P(${de(x1)} | ${de(y1)}) und Q(${de(x1 + sx * a)} | ${de(y1 + sy * b)}).`, c, `${wz(`${a}² + ${b}²`)} = ${c}`, { lab: ['Abstand ='] }); }
  ], [
    () => { const a = pk([2, 4, 6, 8, 10]), h = a * Math.sqrt(3) / 2; return Z(`Berechne die Höhe eines gleichseitigen Dreiecks mit der Seite ${a} cm, auf eine Dezimale gerundet.`, Math.round(h * 10) / 10, `<i>h</i> = ${wz(`${a}² − ${a / 2}²`)} = ${wz(a * a * 3 / 4)} ≈ ${de(Math.round(h * 100) / 100)}`, { u: 'cm', tol: .051 }); },
    () => { const [a, b, c, d] = pk([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [2, 10, 11, 15]]); return Z(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie lang ist seine Raumdiagonale?`, d, `${wz(`${a * a} + ${b * b} + ${c * c}`)} = ${wz(d * d)} = ${d}`, { u: 'cm' }); },
    () => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [2.5, 6, 6.5]]); return Z(`Eine ${de(c)} m lange Leiter steht ${de(a)} m von der Wand entfernt. In welcher Höhe lehnt sie an der Wand?`, b, `${wz(`${de(c)}² − ${de(a)}²`)} = ${de(b)}`, { u: 'm' }); },
    () => { const a = pk([3, 4, 5, 6, 7, 10]); return Z(`Wie lang ist die Diagonale eines Quadrats mit der Seite ${a} cm? Auf eine Dezimale runden.`, Math.round(a * Math.SQRT2 * 10) / 10, `<i>d</i> = ${a}${wz(2)} ≈ ${de(Math.round(a * Math.SQRT2 * 100) / 100)}`, { u: 'cm', tol: .051 }); },
    () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]); return Z(`Ein gleichschenkliges Dreieck hat die Basis ${2 * a} cm und die Schenkel ${c} cm. Wie hoch ist es?`, b, `Halbe Basis ${a}: ${wz(`${c}² − ${a}²`)} = ${b}`, { u: 'cm' }); }
  ]]);

  /* ---------- 10 Sinus, Kosinus, Tangens ---------- */
  const SIN = { 30: [0.5, 0.87, 0.58], 60: [0.87, 0.5, 1.73], 45: [0.71, 0.71, 1], 20: [0.34, 0.94, 0.36], 40: [0.64, 0.77, 0.84], 50: [0.77, 0.64, 1.19], 70: [0.94, 0.34, 2.75], 35: [0.57, 0.82, 0.7] };
  st.push([[
    () => { const a = r(25, 80), b = r(20, 150 - a); return Z(`In einem Dreieck sind zwei Winkel ${a}° und ${b}°. Wie groß ist der dritte?`, 180 - a - b, `180° − ${a}° − ${b}° = ${180 - a - b}°`, { u: '°' }); },
    () => { const [a, b] = pk([[3, 4], [1, 4], [3, 5], [7, 10], [2, 5], [9, 20]]); return Z(`Berechne ${fs(a, b)} als Dezimalzahl.`, a / b, `${de(a / b)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const [a, b, c] = pk(TR); return Z(`Rechtwinkliges Dreieck mit den Katheten ${a} und ${b}: Wie lang ist die Hypotenuse?`, c, `${wz(a * a + b * b)} = ${c}`, { lab: ['Hypotenuse ='] }); },
    () => { const a = r(20, 70); return Z(`In einem rechtwinkligen Dreieck ist ein spitzer Winkel ${a}°. Wie groß ist der andere?`, 90 - a, `90° − ${a}° = ${90 - a}°`, { u: '°' }); },
    () => { const a = r(2, 9), b = r(2, 9), m = r(2, 5); return Z(`Löse ${fs(a, X)} = ${fs(a * m, b * m)}.`, b, `${X} = ${b}`, { lab: lx }); }
  ], [
    () => { const [a, b, c] = pk(TR); return Z(`In einem rechtwinkligen Dreieck ist die Gegenkathete von α ${a} cm und die Hypotenuse ${c} cm lang. Berechne sin α.`, a / c, `sin α = ${fs('Gegenkathete', 'Hypotenuse')} = ${fs(a, c)} = ${de(Math.round(a / c * 1000) / 1000)}`, { lab: ['sin α ='], bruch: 1 }); },
    () => { const [a, b, c] = pk(TR); return Z(`Die Ankathete von α ist ${b} cm, die Hypotenuse ${c} cm lang. Berechne cos α.`, b / c, `cos α = ${fs(b, c)} = ${de(Math.round(b / c * 1000) / 1000)}`, { lab: ['cos α ='], bruch: 1 }); },
    () => { const [a, b] = pk(TR); return Z(`Die Gegenkathete von α ist ${a} cm, die Ankathete ${b} cm lang. Berechne tan α.`, a / b, `tan α = ${fs(a, b)} = ${de(Math.round(a / b * 1000) / 1000)}`, { lab: ['tan α ='], bruch: 1 }); },
    () => { const c = pk([4, 6, 8, 10, 12, 14]); return Z(`Die Hypotenuse ist ${c} cm lang, α = 30° (sin 30° = 0,5). Wie lang ist die Gegenkathete von α?`, c / 2, `${c} · 0,5 = ${de(c / 2)}`, { u: 'cm' }); },
    () => W('Welche Gleichung gilt im rechtwinkligen Dreieck?', `sin α = ${fs('Gegenkathete', 'Hypotenuse')}`, [`sin α = ${fs('Ankathete', 'Hypotenuse')}`, `sin α = ${fs('Gegenkathete', 'Ankathete')}`, `sin α = ${fs('Hypotenuse', 'Gegenkathete')}`], 'Gegenkathete durch Hypotenuse.')
  ], [
    () => { const a = pk([20, 30, 40, 35]), L = pk([5, 8, 10, 12, 20]), s = SIN[a][0]; return Z(`Eine ${L} m lange Rampe steigt unter ${a}° an (sin ${a}° ≈ ${de(s)}). Welche Höhe erreicht sie?`, L * s, `${L} · ${de(s)} = ${de(Math.round(L * s * 100) / 100)}`, { u: 'm', tol: .051 }); },
    () => { const [w, s] = pk([[30, '0,5'], [45, '0,71'], [60, '0,87']]); return Z(`Für einen spitzen Winkel gilt sin α ≈ ${s}. Wie groß ist α? (sin 30° = 0,5; sin 45° ≈ 0,71; sin 60° ≈ 0,87)`, w, `α = ${w}°`, { u: '°' }); },
    () => { const a = pk([30, 40, 50, 45, 35]), d = pk([10, 15, 20, 25, 30]), t = SIN[a][2]; return Z(`Von einem Punkt ${d} m vor einem Turm sieht man die Spitze unter ${a}° (tan ${a}° ≈ ${de(t)}). Wie hoch ist der Turm (ohne Augenhöhe)?`, d * t, `${d} · ${de(t)} = ${de(Math.round(d * t * 100) / 100)}`, { u: 'm', tol: .051 }); },
    () => { const [s, c] = pk([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]]); return Z(`Für einen spitzen Winkel α gilt sin α = ${de(s)}. Berechne cos α.`, c, `sin² α + cos² α = 1: cos α = ${wz(`1 − ${de(s * s)}`)} = ${de(c)}`, { lab: ['cos α ='] }); },
    () => { const h = pk([2, 3, 4, 5, 6, 8, 10, 12]), l = pk([25, 40, 50, 100]); return Z(`Eine Straße steigt auf ${l} m waagrechter Strecke um ${h} m. Wie viel Prozent Steigung sind das?`, 100 * h / l, `tan α = ${fs(h, l)} = ${de(h / l)} = ${de(100 * h / l)} %`, { u: '%' }); }
  ]]);

  /* ---------- 11 Einheitskreis, Sinus- und Kosinussatz ---------- */
  st.push([[
    () => { const [a, b, c] = pk(TR); return Z(`Rechtwinkliges Dreieck mit Hypotenuse ${c} und Kathete ${b}: Wie lang ist die andere Kathete?`, a, `${wz(c * c - b * b)} = ${a}`, { lab: ['Kathete ='] }); },
    () => { const a = r(10, 80); return Z(`Ergänze ${a}° zu 180°.`, 180 - a, `${180 - a}°`, { u: '°' }); },
    () => W('Wie groß ist sin 30°?', '0,5', ['0,3', '1', '0,87'], 'Im halben gleichseitigen Dreieck ist die Gegenkathete halb so lang wie die Hypotenuse.'),
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Löse ${fs(X, a)} = ${fs(b * c, c)}.`, a * b, `${X} = ${a} · ${b} = ${a * b}`, { lab: lx }); },
    () => { const a = r(20, 90), b = r(20, 160 - a); return Z(`Ein Dreieck hat die Winkel α = ${a}° und β = ${b}°. Wie groß ist γ?`, 180 - a - b, `${180 - a - b}°`, { u: '°' }); }
  ], [
    () => { const [a, s] = pk([[40, 0.64], [20, 0.34], [70, 0.94], [35, 0.57], [50, 0.77]]); return Z(`Es gilt sin ${a}° ≈ ${de(s)}. Wie groß ist sin ${180 - a}°?`, s, `sin(180° − α) = sin α ≈ ${de(s)}`, { lab: [`sin ${180 - a}° ≈`] }); },
    () => { const [a, c] = pk([[40, 0.77], [20, 0.94], [70, 0.34], [60, 0.5], [30, 0.87]]); return Z(`Es gilt cos ${a}° ≈ ${de(c)}. Wie groß ist cos ${180 - a}°?`, -c, `cos(180° − α) = −cos α ≈ ${de(-c)}`, { lab: [`cos ${180 - a}° ≈`] }); },
    () => { const q = r(1, 4), o = { 1: 'sin α > 0, cos α > 0', 2: 'sin α > 0, cos α < 0', 3: 'sin α < 0, cos α < 0', 4: 'sin α < 0, cos α > 0' }, w = { 1: 'zwischen 0° und 90°', 2: 'zwischen 90° und 180°', 3: 'zwischen 180° und 270°', 4: 'zwischen 270° und 360°' }, e = s => s.replace(/>/g, '&gt;').replace(/</g, '&lt;');
      return W(`Welche Vorzeichen haben sin α und cos α für α ${w[q]}?`, e(o[q]), [1, 2, 3, 4].filter(v => v !== q).map(v => e(o[v])).slice(0, 3), `Am Einheitskreis: cos α ist die x-, sin α die y-Koordinate des Punktes.`); },
    () => { const [a, x, y] = pk([[30, 0.87, 0.5], [60, 0.5, 0.87], [45, 0.71, 0.71], [90, 0, 1], [180, -1, 0], [120, -0.5, 0.87], [150, -0.87, 0.5]]); return Z(`Ein Punkt P liegt auf dem Einheitskreis unter dem Winkel ${a}° (Werte auf zwei Stellen gerundet). Gib seine Koordinaten an. Hinweis: sin 30° = 0,5, cos 30° ≈ 0,87.`, [x, y], `P(cos ${a}° | sin ${a}°) ≈ (${de(x)} | ${de(y)})`, { lab: lxy, tol: .011 }); },
    () => { const [w, s] = pk([[30, '0,5'], [45, '0,71'], [60, '0,87']]); return Z(`Für welche zwei Winkel zwischen 0° und 180° gilt sin α ≈ ${s}? (sin ${w}° ≈ ${s})`, [w, 180 - w], `α = ${w}° und α = 180° − ${w}° = ${180 - w}°`, { lab: ['α₁ =', 'α₂ ='] }); }
  ], [
    () => { const [a, sa, b, sb] = pk([[30, 0.5, 90, 1], [30, 0.5, 60, 0.87], [45, 0.71, 30, 0.5], [60, 0.87, 30, 0.5]]), sA = pk([4, 6, 8, 10]); return Z(`Im Dreieck gilt <i>a</i> = ${sA} cm, α = ${a}°, β = ${b}° (sin ${a}° ≈ ${de(sa)}, sin ${b}° ≈ ${de(sb)}). Berechne <i>b</i> mit dem Sinussatz.`, sA * sb / sa, `<i>b</i> = <i>a</i> · ${fs('sin β', 'sin α')} ≈ ${sA} · ${fs(de(sb), de(sa))} ≈ ${de(Math.round(sA * sb / sa * 100) / 100)}`, { u: 'cm', tol: .06 }); },
    () => { const [a, b, g, c] = pk([[3, 8, 60, 7], [5, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19]]); return Z(`Im Dreieck gilt <i>a</i> = ${a} cm, <i>b</i> = ${b} cm, γ = ${g}° (cos ${g}° = ${g === 60 ? '0,5' : '−0,5'}). Berechne <i>c</i>.`, c, `<i>c</i>² = ${a * a} + ${b * b} − 2 · ${a} · ${b} · ${g === 60 ? '0,5' : '(−0,5)'} = ${c * c}, <i>c</i> = ${c}`, { u: 'cm' }); },
    () => { const [a, b, c, k] = pk([[3, 5, 7, -0.5], [7, 8, 13, -0.5], [3, 8, 7, 0.5], [5, 8, 7, 0.5], [8, 15, 13, 0.5]]); return Z(`Ein Dreieck hat die Seiten <i>a</i> = ${a}, <i>b</i> = ${b}, <i>c</i> = ${c}. Berechne cos γ.`, k, `cos γ = ${fs(`${a * a} + ${b * b} − ${c * c}`, `2 · ${a} · ${b}`)} = ${fs(de(a * a + b * b - c * c), 2 * a * b)} = ${de(k)}`, { lab: ['cos γ ='], bruch: 1 }); },
    () => { const [sa, a, b] = pk([[0.5, 6, 3], [0.5, 8, 4], [0.5, 10, 5], [0.8, 10, 5], [0.6, 5, 4]]); return Z(`Im Dreieck gilt <i>a</i> = ${a}, <i>b</i> = ${b} und sin α = ${de(sa)}. Berechne sin β.`, b * sa / a, `sin β = ${fs('<i>b</i> · sin α', '<i>a</i>')} = ${fs(`${b} · ${de(sa)}`, a)} = ${de(b * sa / a)}`, { lab: ['sin β ='], bruch: 1 }); },
    () => { const a = pk([4, 6, 8, 10]), b = pk([5, 6, 7, 9]); return Z(`Zwei Seiten eines Dreiecks sind ${a} cm und ${b} cm lang und schließen den Winkel 30° ein (sin 30° = 0,5). Berechne den Flächeninhalt.`, a * b / 4, `<i>A</i> = ${fs(1, 2)} · ${a} · ${b} · 0,5 = ${de(a * b / 4)}`, { u: 'cm²' }); }
  ]]);
  return st;
})();
