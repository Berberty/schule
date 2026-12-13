/* Bauaufträge Mathematik 12: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG12 = (() => {
  const { poly, r, rz, pk, de, kl, fs, fr, X, f, lin, quad, xm, tab, Z, W, JN } = AH;
  const lx = ['<i>x</i> ='], l12 = ['<i>x</i>₁ =', '<i>x</i>₂ ='], l3 = ['1. Koordinate', '2. Koordinate', '3. Koordinate'].map(t => t + ' ='), P = '<i>P</i> =';
  const ab = (n = 'f', v = X) => `<i>${n}</i> ′(${v})`, pot = (b, e) => `${b}<sup>${e}</sup>`, ex = e => `e<sup>${e}</sup>`;
  const glk = (z, n) => fs(de(z), de(n)) + (fr(z, n) !== fs(de(z), de(n)) ? ' = ' + fr(z, n) : '');
  const vk = (...c) => `<span class="vk">${c.map(v => `<span>${de(v)}</span>`).join('')}</span>`, va = n => `<i>${n}</i>⃗`;
  const nk = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); };
  const st = [];

  /* ---------- 1 Stammfunktion ---------- */
  st.push([[
    () => { const a = rz(-5, 5), n = r(2, 5), x0 = pk([-2, -1, 1, 2]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${poly([a, n])}.`, a * n * x0 ** (n - 1), `${ab()} = ${poly([a * n, n - 1])}, an der Stelle ${de(x0)}: ${de(a * n * x0 ** (n - 1))}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const a = rz(-6, 6), b = rz(-6, 6); return Z(`Bestimme die Ableitung von ${f()} = ${quad(a, b, rz(-9, 9))} an der Stelle 1.`, 2 * a + b, `${ab()} = ${lin(2 * a, b)}, ${ab('f', 1)} = ${de(2 * a + b)}`, { lab: [`${ab('f', 1)} =`] }); },
    () => { const n = r(2, 6); return Z(`Welche Hochzahl hat die Ableitung von ${pot(X, n)}?`, n - 1, `${ab()} = ${n}${n - 1 === 1 ? X : pot(X, n - 1)}`, { lab: ['Hochzahl ='] }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne ${fs(a * b, b)}.`, a, `${a}`, { lab: ['Ergebnis ='] }); },
    () => { const c = rz(-9, 9); return Z(`Welche Ableitung hat ${f()} = ${de(c)}?`, 0, 'Konstanten fallen beim Ableiten weg.', { lab: [`${ab()} =`] }); }
  ], [
    () => { const n = r(1, 4), a = (n + 1) * rz(-3, 3); return Z(`Eine Stammfunktion von ${f()} = ${poly([a, n])} ist <i>F</i>(${X}) = <i>c</i> · ${pot(X, n + 1)}. Bestimme <i>c</i>.`, a / (n + 1), `${fs(de(a), n + 1)} = ${de(a / (n + 1))}: Hochzahl um 1 erhöhen und durch die neue Hochzahl teilen.`, { lab: ['<i>c</i> ='], bruch: 1 }); },
    () => { const a = 3 * rz(-2, 2), b = 2 * rz(-3, 3), c = rz(-5, 5); return Z(`Bestimme eine Stammfunktion von ${f()} = ${quad(a, b, c)}. Wie lautet <i>F</i>(1), wenn <i>F</i>(0) = 0?`, a / 3 + b / 2 + c, `<i>F</i>(${X}) = ${poly([a / 3, 3], [b / 2, 2], [c, 1])}, <i>F</i>(1) = ${de(a / 3 + b / 2 + c)}`, { lab: ['<i>F</i>(1) ='] }); },
    () => { const c = rz(-9, 9); return W(`Welche Funktion ist eine Stammfunktion von ${f()} = 2${X}?`, `<i>F</i>(${X}) = ${quad(1, 0, c)}`, [`<i>F</i>(${X}) = 2`, `<i>F</i>(${X}) = 2${X}²`, `<i>F</i>(${X}) = ${X}`], `Probe: (${quad(1, 0, c)})′ = 2${X}; die Konstante darf beliebig sein.`); },
    () => { const k = rz(-6, 6); return Z(`<i>F</i>(${X}) = ${X}² + <i>k</i> ist eine Stammfunktion von 2${X} mit <i>F</i>(0) = ${de(k)}. Wie groß ist <i>F</i>(2)?`, 4 + k, `<i>k</i> = ${de(k)}, <i>F</i>(2) = 4 ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${de(4 + k)}`, { lab: ['<i>F</i>(2) ='] }); },
    () => JN(`Ist <i>F</i>(${X}) = ${X}³ + 5 eine Stammfunktion von ${f()} = 3${X}²?`, true, `<i>F</i> ′(${X}) = 3${X}² = ${f()}`)
  ], [
    () => { const k = rz(-6, 6); return Z(`Bestimme die Stammfunktion <i>F</i> von ${f()} = 3${X}² mit <i>F</i>(1) = ${de(k)}. Wie groß ist <i>F</i>(0)?`, k - 1, `<i>F</i>(${X}) = ${X}³ + <i>C</i>, 1 + <i>C</i> = ${de(k)} ⇒ <i>C</i> = ${de(k - 1)}, <i>F</i>(0) = ${de(k - 1)}`, { lab: ['<i>F</i>(0) ='] }); },
    () => { const a = pk([2, 4, 6]), b = rz(-5, 5); return Z(`Eine Stammfunktion von ${f()} = ${lin(a, b)} hat die Form <i>F</i>(${X}) = <i>p</i>${X}² + <i>q</i>${X}. Bestimme <i>p</i> und <i>q</i>.`, [a / 2, b], `<i>F</i>(${X}) = ${poly([a / 2, 2], [b, 1])}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const n = r(2, 4), c = rz(-3, 3) * (n + 1); return Z(`<i>F</i>(${X}) = ${fs(de(c), n + 1)} · ${pot(X, n + 1)}. Welche Funktion <i>f</i> = <i>F</i> ′ gehört dazu? Gib den Faktor vor ${pot(X, n)} an.`, c, `<i>F</i> ′(${X}) = ${fs(de(c), n + 1)} · ${n + 1} · ${pot(X, n)} = ${poly([c, n])}`, { lab: ['Faktor ='] }); },
    () => W('Zwei Stammfunktionen derselben Funktion …', '… unterscheiden sich nur um eine Konstante.', ['… sind immer gleich.', '… unterscheiden sich um einen Faktor.', '… schneiden sich immer im Ursprung.'], 'Ihre Graphen gehen durch Verschieben in y-Richtung auseinander hervor.'),
    () => { const t = pk([2, 3, 4]); return Z(`Ein Becken füllt sich mit der Zuflussrate <i>z</i>(<i>t</i>) = 2<i>t</i> Liter pro Minute. Die Wassermenge ist eine Stammfunktion mit <i>W</i>(0) = 0. Wie viel Liter sind nach ${t} Minuten im Becken?`, t * t, `<i>W</i>(<i>t</i>) = <i>t</i>², <i>W</i>(${t}) = ${t * t} Liter`, { u: 'l' }); }
  ]]);

  /* ---------- 2 Die e-Funktion und ln ---------- */
  st.push([[
    () => { const a = r(2, 5), b = r(2, 5); return Z(`Schreibe ${pot(2, a)} · ${pot(2, b)} als eine Potenz von 2. Wie lautet die Hochzahl?`, a + b, `Hochzahlen addieren: ${a + b}`, { lab: ['Hochzahl ='] }); },
    () => { const a = r(2, 6); return Z(`Berechne ${pot(a, 0)}.`, 1, 'Jede Zahl (außer 0) hoch 0 ergibt 1.', { lab: ['Ergebnis ='] }); },
    () => { const n = r(1, 3); return Z(`Schreibe ${fs(1, pot(10, n))} als Potenz von 10. Wie lautet die Hochzahl?`, -n, `${pot(10, '−' + n)}`, { lab: ['Hochzahl ='] }); },
    () => { const a = pk([2, 3, 5, 10]), e = r(2, 4); return Z(`Für welches ${X} gilt ${pot(a, X)} = ${a ** e}?`, e, `${pot(a, e)} = ${a ** e}`, { lab: lx }); },
    () => W('Welcher Wert liegt am nächsten an der Eulerschen Zahl e?', '2,718', ['3,14', '1,414', '2,5'], 'e ≈ 2,71828 …')
  ], [
    () => Z(`Welche Steigung hat der Graph von ${f()} = ${ex(X)} an der Stelle 0?`, 1, `${ab()} = ${ex(X)}, ${ab('f', 0)} = ${ex(0)} = 1`, { lab: ['<i>m</i> ='] }),
    () => { const k = rz(-5, 5); return Z(`Berechne ln(${ex(de(k))}).`, k, `ln und e heben sich auf: ${de(k)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 9); return Z(`Berechne ${ex('ln ' + a)}.`, a, `e<sup>ln <i>a</i></sup> = <i>a</i> = ${a}`, { lab: ['Ergebnis ='] }); },
    () => { const k = rz(-6, 6), a = pk([2, 3]); return Z(`Löse ${ex(a + X)} = ${ex(de(a * k))}.`, k, `${a}${X} = ${de(a * k)} ⇒ ${X} = ${de(k)}`, { lab: lx }); },
    () => Z('Berechne ln(1).', 0, `${ex(0)} = 1, also ln(1) = 0.`, { lab: ['ln(1) ='] })
  ], [
    () => W(`Welche Gleichung hat die Tangente an ${f()} = ${ex(X)} im Punkt (0 | 1)?`, `<i>y</i> = ${X} + 1`, [`<i>y</i> = ${X}`, `<i>y</i> = e${X} + 1`, `<i>y</i> = 2${X} + 1`], `Steigung ${ab('f', 0)} = 1, <i>y</i>-Achsenabschnitt 1.`),
    () => { const k = pk([0.1, 0.2, 0.05]); return Z(`<i>N</i>(<i>t</i>) = 100 · ${ex(de(k) + '<i>t</i>')}. Nach welcher Zeit hat sich der Bestand verdoppelt? Nutze ln 2 ≈ 0,693.`, 0.693 / k, `${ex(de(k) + '<i>t</i>')} = 2 ⇒ <i>t</i> = ${fs('ln 2', de(k))} ≈ ${de(Math.round(0.693 / k * 100) / 100)}`, { lab: ['<i>t</i> ='], tol: .05 }); },
    () => { const b = r(1, 4); return Z(`Löse ${ex(X + ' − ' + b)} = 1.`, b, `${X} − ${b} = ln 1 = 0 ⇒ ${X} = ${b}`, { lab: lx }); },
    () => { const a = pk([2, 3, 5]); return Z(`Welche Steigung hat ${f()} = ${ex(X)} an der Stelle ln ${a}?`, a, `${ab()} = ${ex(X)}, ${ex('ln ' + a)} = ${a}`, { lab: ['<i>m</i> ='] }); },
    () => { const a = pk([2, 3, 4, 5]); return Z(`Für welches ${X} gilt ${ex(X)} = ${a}? Gib den Wert auf zwei Dezimalen an.`, Math.log(a), `${X} = ln ${a} ≈ ${de(Math.round(Math.log(a) * 100) / 100)}`, { lab: lx, tol: .006 }); }
  ]]);

  /* ---------- 3 Produktregel ---------- */
  st.push([[
    () => { const a = rz(-6, 6), b = rz(-6, 6); return Z(`Berechne ${de(a)} · ${kl(b)} + ${kl(b)} · ${kl(a)}.`, 2 * a * b, `${de(a * b)} + ${de(a * b)} = ${de(2 * a * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const n = r(2, 5), x0 = pk([-1, 1, 2]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${pot(X, n)}.`, n * x0 ** (n - 1), `${n} · ${kl(x0)}<sup>${n - 1}</sup> = ${de(n * x0 ** (n - 1))}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const a = r(2, 4), b = r(2, 4); return Z(`Schreibe ${pot(X, a)} · ${pot(X, b)} als Potenz. Wie lautet die Hochzahl?`, a + b, `${a} + ${b} = ${a + b}`, { lab: ['Hochzahl ='] }); },
    () => { const a = rz(-5, 5), b = rz(-5, 5); return Z(`Multipliziere aus: (${xm(-a)})(${xm(-b)}) = ${X}² + <i>p</i>${X} + <i>q</i>. Bestimme <i>p</i> und <i>q</i>.`, [a + b, a * b], `${quad(1, a + b, a * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => Z(`Welchen Wert hat ${ex(0)}?`, 1, 'Jede Zahl hoch 0 ergibt 1.', { lab: ['Ergebnis ='] })
  ], [
    () => W(`Wie lautet die Produktregel für <i>f</i> = <i>u</i> · <i>v</i>?`, `${ab()} = <i>u</i> ′ · <i>v</i> + <i>u</i> · <i>v</i> ′`, [`${ab()} = <i>u</i> ′ · <i>v</i> ′`, `${ab()} = <i>u</i> ′ · <i>v</i> − <i>u</i> · <i>v</i> ′`, `${ab()} = <i>u</i> ′ + <i>v</i> ′`], 'Abwechselnd ein Faktor abgeleitet, dann addieren.'),
    () => Z(`Bestimme ${ab('f', 0)} für ${f()} = ${X} · ${ex(X)}.`, 1, `${ab()} = 1 · ${ex(X)} + ${X} · ${ex(X)}, ${ab('f', 0)} = 1 + 0 = 1`, { lab: [`${ab('f', 0)} =`] }),
    () => { const a = rz(-4, 4), b = rz(-4, 4), x0 = rz(-3, 3); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = (${xm(-a)})(${xm(-b)}) mit der Produktregel.`, 2 * x0 + a + b, `${ab()} = 1 · (${xm(-b)}) + (${xm(-a)}) · 1 = ${lin(2, a + b)}, Wert ${de(2 * x0 + a + b)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const x0 = pk([-1, 1, 2]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${X}² · ${X}³ mit der Produktregel.`, 5 * x0 ** 4, `2${X} · ${X}³ + ${X}² · 3${X}² = 5${X}⁴, Wert ${5 * x0 ** 4}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const a = rz(-5, 5); return Z(`${f()} = ${lin(a, 0) || '0'} · ${ex(X)}. Es gilt ${ab()} = (<i>p</i>${X} + <i>q</i>) · ${ex(X)}. Bestimme <i>p</i> und <i>q</i>.`, [a, a], `${de(a)} · ${ex(X)} + ${lin(a, 0)} · ${ex(X)} = (${lin(a, a)}) · ${ex(X)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); }
  ], [
    () => Z(`Bestimme ${ab('f', 0)} für ${f()} = ${X}² · ${ex(X)}.`, 0, `${ab()} = (2${X} + ${X}²) · ${ex(X)}, bei 0: 0`, { lab: [`${ab('f', 0)} =`] }),
    () => Z(`An welcher Stelle hat ${f()} = ${X} · ${ex(X)} eine waagrechte Tangente?`, -1, `${ab()} = (1 + ${X}) · ${ex(X)} = 0 ⇒ ${X} = −1 (${ex(X)} ist nie 0)`, { lab: lx }),
    () => { const a = rz(-4, 4); return Z(`An welcher Stelle hat ${f()} = (${xm(a)}) · ${ex(X)} eine waagrechte Tangente?`, a - 1, `${ab()} = (${X} ${-a + 1 < 0 ? '−' : '+'} ${Math.abs(-a + 1)}) · ${ex(X)} = 0 ⇒ ${X} = ${de(a - 1)}`, { lab: lx }); },
    () => { const x0 = pk([1, 2, -1]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${X}³ · (${X} + 1).`, 4 * x0 ** 3 + 3 * x0 * x0, `3${X}²(${X} + 1) + ${X}³ = 4${X}³ + 3${X}², Wert ${de(4 * x0 ** 3 + 3 * x0 * x0)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => W(`${f()} = ${X} · ${ex('−' + X)}. Wo hat der Graph seinen Hochpunkt?`, `bei ${X} = 1`, [`bei ${X} = 0`, `bei ${X} = −1`, 'er hat keinen'], `${ab()} = (1 − ${X}) · ${ex('−' + X)} = 0 ⇒ ${X} = 1, Vorzeichenwechsel von + nach −.`)
  ]]);

  /* ---------- 4 Kettenregel ---------- */
  st.push([[
    () => { const a = rz(-5, 5), b = rz(-5, 5), x0 = rz(-3, 3); return Z(`Berechne ${lin(a, b)} für ${X} = ${de(x0)}.`, a * x0 + b, `${de(a * x0 + b)}`, { lab: ['Wert ='] }); },
    () => { const n = r(2, 5); return Z(`Welche Ableitung hat ${pot(X, n)} an der Stelle 1?`, n, `${n} · 1 = ${n}`, { lab: ['Ableitung ='] }); },
    () => { const a = r(2, 4), n = r(2, 3); return Z(`Berechne (${a} · 1 + 1)<sup>${n}</sup>.`, (a + 1) ** n, `${a + 1}<sup>${n}</sup> = ${(a + 1) ** n}`, { lab: ['Ergebnis ='] }); },
    () => W(`Was ist bei ${f()} = (3${X} + 1)⁴ die innere Funktion?`, `3${X} + 1`, [`${X}⁴`, `(3${X})⁴`, `4${X}`], 'Zuerst wird 3x + 1 gerechnet, dann hoch 4.'),
    () => { const k = pk([2, 3, -2, 5]); return Z(`Berechne ${ex(de(k) + ' · 0')}.`, 1, `${ex(0)} = 1`, { lab: ['Ergebnis ='] }); }
  ], [
    () => { const a = r(2, 4), b = rz(-3, 3), n = r(2, 4); return Z(`Bestimme ${ab('f', 0)} für ${f()} = (${lin(a, b)})<sup>${n}</sup>.`, n * a * b ** (n - 1), `${ab()} = ${n} · (${lin(a, b)})<sup>${n - 1}</sup> · ${a}, bei 0: ${n} · ${kl(b)}<sup>${n - 1}</sup> · ${a} = ${de(n * a * b ** (n - 1))}`, { lab: [`${ab('f', 0)} =`] }); },
    () => { const k = rz(-5, 5); return Z(`Bestimme ${ab('f', 0)} für ${f()} = ${ex(lin(k, 0))}.`, k, `${ab()} = ${de(k)} · ${ex(lin(k, 0))}, bei 0: ${de(k)}`, { lab: [`${ab('f', 0)} =`] }); },
    () => Z(`Bestimme ${ab('f', 0)} für ${f()} = ${ex('−' + X)}.`, -1, `${ab()} = −${ex('−' + X)}, bei 0: −1`, { lab: [`${ab('f', 0)} =`] }),
    () => { const a = r(2, 4); return W(`Welche Ableitung hat ${f()} = (${a}${X} + 1)²?`, `${2 * a}(${a}${X} + 1)`, [`2(${a}${X} + 1)`, `${a}(${a}${X} + 1)`, `2${X}`], `Äußere Ableitung 2(${a}${X} + 1) mal innere Ableitung ${a}.`); },
    () => { const a = pk([2, 3]), x0 = pk([0, 1]); return Z(`Bestimme ${ab('f', x0)} für ${f()} = (${X}² + 1)<sup>${a}</sup>.`, a * (x0 * x0 + 1) ** (a - 1) * 2 * x0, `${ab()} = ${a}(${X}² + 1)<sup>${a - 1}</sup> · 2${X}, Wert ${de(a * (x0 * x0 + 1) ** (a - 1) * 2 * x0)}`, { lab: [`${ab('f', x0)} =`] }); }
  ], [
    () => Z(`Bestimme ${ab('f', 1)} für ${f()} = (${X}² + 1)³.`, 24, `3(${X}² + 1)² · 2${X}, bei 1: 3 · 4 · 2 = 24`, { lab: [`${ab('f', 1)} =`] }),
    () => { const k = pk([2, 3]); return Z(`${f()} = ${X} · ${ex(k + X)}. Bestimme ${ab('f', 0)}.`, 1, `${ab()} = ${ex(k + X)} + ${X} · ${k}${ex(k + X)}, bei 0: 1`, { lab: [`${ab('f', 0)} =`] }); },
    () => { const a = r(2, 3), b = rz(-3, 3); return Z(`An welcher Stelle hat ${f()} = (${lin(a, b)})² die Steigung 0?`, -b / a, `${ab()} = 2(${lin(a, b)}) · ${a} = 0 ⇒ ${X} = ${fr(-b, a)}`, { lab: lx, bruch: 1 }); },
    () => { const k = pk([0.5, 2, 3]); return Z(`Der Graph von ${f()} = ${ex(de(k) + X)} entsteht aus ${ex(X)} durch Stauchen oder Strecken in ${X}-Richtung. Welche Steigung hat er an der Stelle 0?`, k, `${ab()} = ${de(k)} · ${ex(de(k) + X)}, bei 0: ${de(k)}`, { lab: ['<i>m</i> ='] }); },
    () => W(`Welche Ableitung hat ${f()} = √(2${X} + 1)?`, `${fs(1, '√(2' + X + ' + 1)')}`, [`${fs(1, '2√(2' + X + ' + 1)')}`, `${fs(2, '√(2' + X + ' + 1)')}`, `√2`], `${fs(1, '2√(…)')} · 2 = ${fs(1, '√(2' + X + ' + 1)')}`)
  ]]);

  /* ---------- 5 Quotientenregel ---------- */
  st.push([[
    () => { const a = r(2, 9); return Z(`Berechne ${fs(1, a * a)} und gib den Bruch an.`, 1 / (a * a), `${fs(1, a * a)}`, { lab: ['Ergebnis ='], bruch: 1, tol: .001 }); },
    () => { const x = pk([2, 3, 4, 5]); return Z(`Schreibe ${fs(1, X)} als Potenz ${pot(X, '<i>n</i>')}. Wie groß ist <i>n</i>?`, -1, `${fs(1, X)} = ${pot(X, '−1')}`, { lab: ['<i>n</i> ='] }); },
    () => { const a = rz(-5, 5), b = r(1, 4); return Z(`Für welches ${X} ist der Nenner ${lin(1, b)} null?`, -b, `${X} = ${de(-b)}`, { lab: lx }); },
    () => { const a = rz(-5, 5), b = rz(-5, 5); return Z(`Berechne (${de(a)})² − ${kl(b)}².`, a * a - b * b, `${a * a} − ${b * b} = ${de(a * a - b * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const z = r(1, 6), n = r(2, 7); return Z(`Berechne ${fs(z, n)} − ${fs(1, n)}.`, (z - 1) / n, `${glk(z - 1, n)}`, { lab: ['Ergebnis ='], bruch: 1 }); }
  ], [
    () => W(`Wie lautet die Quotientenregel für <i>f</i> = ${fs('<i>u</i>', '<i>v</i>')}?`, `${ab()} = ${fs('<i>u</i> ′<i>v</i> − <i>u</i><i>v</i> ′', '<i>v</i>²')}`, [`${ab()} = ${fs('<i>u</i> ′', '<i>v</i> ′')}`, `${ab()} = ${fs('<i>u</i> ′<i>v</i> + <i>u</i><i>v</i> ′', '<i>v</i>²')}`, `${ab()} = ${fs('<i>u</i><i>v</i> ′ − <i>u</i> ′<i>v</i>', '<i>v</i>')}`], '„NAZ minus ZAN durch N²“.'),
    () => { const x0 = pk([1, 2, -1, -2, 3]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${fs(1, X)}.`, -1 / (x0 * x0), `${ab()} = −${fs(1, X + '²')}, Wert ${glk(-1, x0 * x0)}`, { lab: [`${ab('f', de(x0))} =`], bruch: 1 }); },
    () => Z(`Bestimme ${ab('f', 0)} für ${f()} = ${fs(X, X + ' + 1')}.`, 1, `${ab()} = ${fs(`1 · (${X} + 1) − ${X} · 1`, `(${X} + 1)²`)} = ${fs(1, `(${X} + 1)²`)}, bei 0: 1`, { lab: [`${ab('f', 0)} =`] }),
    () => { const a = rz(-6, 6), x0 = pk([1, 2, -1]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${fs(de(a), X)}.`, -a / (x0 * x0), `${ab()} = ${fs(de(-a), X + '²')}, Wert ${glk(-a, x0 * x0)}`, { lab: [`${ab('f', de(x0))} =`], bruch: 1 }); },
    () => { const b = rz(-4, 4); return Z(`${f()} = ${fs(X, lin(1, b))}. Der Zähler der Ableitung ist konstant. Welchen Wert hat er?`, b, `1 · (${lin(1, b)}) − ${X} · 1 = ${de(b)}`, { lab: ['Zähler ='] }); }
  ], [
    () => Z(`An welcher Stelle hat ${f()} = ${fs(X + '²', X + ' + 1')} außer bei 0 eine waagrechte Tangente?`, -2, `${ab()} = ${fs(`2${X}(${X} + 1) − ${X}²`, `(${X} + 1)²`)} = ${fs(`${X}(${X} + 2)`, `(${X} + 1)²`)} = 0 ⇒ ${X} = 0 oder ${X} = −2`, { lab: lx }),
    () => { const a = pk([1, 2, 3]); return Z(`${f()} = ${X} + ${fs(a * a, X)}. Bei welchem positiven ${X} hat <i>f</i> einen Tiefpunkt?`, a, `${ab()} = 1 − ${fs(a * a, X + '²')} = 0 ⇒ ${X}² = ${a * a} ⇒ ${X} = ${a}`, { lab: lx }); },
    () => { const x0 = pk([1, 2]); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${fs(X + ' − 1', X + ' + 1')}.`, 2 / (x0 + 1) ** 2, `${ab()} = ${fs(2, `(${X} + 1)²`)}, Wert ${glk(2, (x0 + 1) ** 2)}`, { lab: [`${ab('f', de(x0))} =`], bruch: 1 }); },
    () => W(`Welche Ableitung hat ${f()} = ${fs(1, X + '²')}?`, `−${fs(2, X + '³')}`, [`${fs(1, '2' + X)}`, `−${fs(1, X + '³')}`, `${fs(2, X + '³')}`], `${pot(X, '−2')} abgeleitet: −2 · ${pot(X, '−3')}.`),
    () => JN(`Ist ${f()} = ${fs(X, X + '² + 1')} an der Stelle 0 streng monoton steigend?`, true, `${ab()} = ${fs('1 − ' + X + '²', `(${X}² + 1)²`)}, ${ab('f', 0)} = 1 &gt; 0`)
  ]]);

  /* ---------- 6 Umkehrfunktion und Wurzel ---------- */
  st.push([[
    () => { const a = rz(-5, 5), b = rz(-9, 9), y = rz(-9, 9); return Z(`Löse ${de(y)} = ${lin(a, b)} nach ${X} auf.`, (y - b) / a, `${X} = ${fr(y - b, a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = r(2, 12); return Z(`Berechne √${a * a}.`, a, `${a}`, { lab: ['Ergebnis ='] }); },
    () => { const n = pk([2, 3]); return Z(`Schreibe √${X} als Potenz ${pot(X, '<i>q</i>')}. Wie groß ist <i>q</i>?`, 1 / 2, `√${X} = ${pot(X, fs(1, 2))}`, { lab: ['<i>q</i> ='], bruch: 1 }); },
    () => { const x = rz(-5, 5), y = rz(-5, 5); return Z(`Der Punkt (${de(x)} | ${de(y)}) wird an der Geraden <i>y</i> = ${X} gespiegelt. Gib den Bildpunkt an.`, [y, x], `Die Koordinaten werden vertauscht: (${de(y)} | ${de(x)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => { const a = r(1, 4); return Z(`Für welches ${X} ≥ 0 gilt ${X}² = ${a * a}?`, a, `${X} = ${a}`, { lab: lx }); }
  ], [
    () => { const a = rz(-4, 4), b = rz(-6, 6), v = rz(-6, 6); return Z(`${f()} = ${lin(a, b)}. Bestimme <i>f</i><sup>−1</sup>(${de(v)}).`, (v - b) / a, `${de(v)} = ${lin(a, b)} ⇒ ${X} = ${fr(v - b, a)}`, { lab: ['Wert ='], bruch: 1 }); },
    () => { const a = pk([1, 4, 9, 16, 25]); return Z(`Bestimme ${ab('f', a)} für ${f()} = √${X}.`, 1 / (2 * Math.sqrt(a)), `${ab()} = ${fs(1, '2√' + X)}, Wert ${glk(1, 2 * Math.sqrt(a))}`, { lab: [`${ab('f', a)} =`], bruch: 1 }); },
    () => W('Welche Funktion ist auf ganz ℝ umkehrbar?', `${f()} = ${X}³`, [`${f()} = ${X}²`, `${f()} = |${X}|`, `${f()} = ${X}⁴`], 'Streng monoton: Jeder Funktionswert kommt genau einmal vor.'),
    () => { const a = r(1, 5); return Z(`${f()} = ${X}² für ${X} ≥ 0. Bestimme <i>f</i><sup>−1</sup>(${a * a}).`, a, `√${a * a} = ${a}`, { lab: ['Wert ='] }); },
    () => { const q = pk([[1, 3], [2, 3], [3, 2]]); return Z(`Bestimme ${ab('f', 1)} für ${f()} = ${pot(X, fs(q[0], q[1]))}.`, q[0] / q[1], `${ab()} = ${fs(q[0], q[1])} · ${pot(X, fs(q[0] - q[1], q[1]))}, bei 1: ${fr(q[0], q[1])}`, { lab: [`${ab('f', 1)} =`], bruch: 1 }); },
  ], [
    () => { const a = pk([4, 5]), b = a * a - 16; return Z(`Bestimme ${ab('f', 4)} für ${f()} = √(${X}² + ${b}).`, 4 / a, `${ab()} = ${fs(X, '√(' + X + '² + ' + b + ')')}, bei 4: ${glk(4, a)}`, { lab: [`${ab('f', 4)} =`], bruch: 1 }); },
    () => { const a = pk([2, 3]), b = rz(-5, 5); return W(`Welche Umkehrfunktion hat ${f()} = ${lin(a, b)}?`, `<i>f</i><sup>−1</sup>(${X}) = ${fs(X + (b < 0 ? ' + ' : ' − ') + Math.abs(b), a)}`, [`<i>f</i><sup>−1</sup>(${X}) = ${fs(X + (b < 0 ? ' − ' : ' + ') + Math.abs(b), a)}`, `<i>f</i><sup>−1</sup>(${X}) = ${a}${X} ${b < 0 ? '+' : '−'} ${Math.abs(b)}`, `<i>f</i><sup>−1</sup>(${X}) = ${fs(1, lin(a, b))}`], `${X} und <i>y</i> tauschen, dann nach <i>y</i> auflösen.`); },
    () => { const a = pk([1, 4, 9]); return Z(`An welcher Stelle hat ${f()} = √${X} die Steigung ${fs(1, 2 * Math.sqrt(a))}?`, a, `${fs(1, '2√' + X)} = ${fs(1, 2 * Math.sqrt(a))} ⇒ √${X} = ${Math.sqrt(a)} ⇒ ${X} = ${a}`, { lab: lx }); },
    () => { const p = pk([1, 4, 9]); return Z(`Der Graph von <i>f</i> geht durch (${Math.sqrt(p)} | ${p}) und hat dort die Steigung ${2 * Math.sqrt(p)}. Welche Steigung hat <i>f</i><sup>−1</sup> im Punkt (${p} | ${Math.sqrt(p)})?`, 1 / (2 * Math.sqrt(p)), `Kehrwert: ${glk(1, 2 * Math.sqrt(p))}`, { lab: ['<i>m</i> ='], bruch: 1 }); },
    () => W('Wie entsteht der Graph der Umkehrfunktion?', 'durch Spiegeln an der Geraden <i>y</i> = <i>x</i>', ['durch Spiegeln an der x-Achse', 'durch Spiegeln an der y-Achse', 'durch Verschieben um 1'], 'Umkehren vertauscht x und y.')
  ]]);

  /* ---------- 7 Die Logarithmusfunktion ---------- */
  st.push([[
    () => { const k = rz(-4, 4); return Z(`Für welches ${X} gilt ${ex(X)} = ${ex(de(k))}?`, k, `${X} = ${de(k)}`, { lab: lx }); },
    () => { const a = pk([2, 10]), e = r(1, 4); return Z(`Berechne log<sub>${a}</sub>(${a ** e}).`, e, `${pot(a, e)} = ${a ** e}`, { lab: ['Ergebnis ='] }); },
    () => { const x0 = pk([1, 2, 4, 5]); return Z(`Bestimme ${ab('f', x0)} für ${f()} = ${fs(x0 * x0, X)}.`, -1, `${ab()} = −${fs(x0 * x0, X + '²')}, bei ${x0}: −1`, { lab: [`${ab('f', x0)} =`] }); },
    () => W(`Welcher Ausdruck ist gleich ${pot('e', 'ln ' + X)} für ${X} &gt; 0?`, X, [`e${X}`, `ln ${X}`, `${fs(1, X)}`], 'e und ln heben sich gegenseitig auf.'),
    () => Z('Berechne ln(e).', 1, `${ex(1)} = e`, { lab: ['ln(e) ='] })
  ], [
    () => { const x0 = pk([1, 2, 4, 5, 10]); return Z(`Bestimme ${ab('f', x0)} für ${f()} = ln ${X}.`, 1 / x0, `${ab()} = ${fs(1, X)}, Wert ${glk(1, x0)}`, { lab: [`${ab('f', x0)} =`], bruch: 1 }); },
    () => Z('Für welches x gilt ln x = 0?', 1, `${ex(0)} = 1`, { lab: lx }),
    () => { const k = pk([1, 2, 3]); return Z(`Löse ln ${X} = ${k}. Gib ${X} als Potenz von e an: ${X} = ${pot('e', '<i>n</i>')}. Wie groß ist <i>n</i>?`, k, `${X} = ${ex(k)}`, { lab: ['<i>n</i> ='] }); },
    () => { const a = pk([2, 3]), b = pk([4, 5]); return W(`Welcher Ausdruck ist gleich ln ${a} + ln ${b}?`, `ln ${a * b}`, [`ln ${a + b}`, `ln ${a} · ln ${b}`, `${a * b}`], 'ln(<i>a</i>) + ln(<i>b</i>) = ln(<i>a</i> · <i>b</i>).'); },
    () => { const a = pk([2, 3, 5]), n = r(2, 4); return Z(`ln(${pot(a, n)}) = <i>k</i> · ln ${a}. Wie groß ist <i>k</i>?`, n, `Potenzregel: ${n} · ln ${a}`, { lab: ['<i>k</i> ='] }); }
  ], [
    () => Z(`An welcher Stelle hat ${f()} = ${X} · ln ${X} ein Extremum? Gib ${X} als Potenz von e an: ${X} = ${pot('e', '<i>n</i>')}, <i>n</i> = ?`, -1, `${ab()} = ln ${X} + 1 = 0 ⇒ ln ${X} = −1 ⇒ ${X} = ${ex('−1')}`, { lab: ['<i>n</i> ='] }),
    () => { const a = pk([2, 3, 4]); return Z(`Bestimme ${ab('f', 1)} für ${f()} = ln(${a}${X}).`, 1, `${ab()} = ${fs(a, a + X)} = ${fs(1, X)}, bei 1: 1`, { lab: [`${ab('f', 1)} =`] }); },
    () => { const x0 = pk([1, 2]); return Z(`Bestimme ${ab('f', x0)} für ${f()} = ln(${X}² + 1).`, 2 * x0 / (x0 * x0 + 1), `${ab()} = ${fs('2' + X, X + '² + 1')}, Wert ${glk(2 * x0, x0 * x0 + 1)}`, { lab: [`${ab('f', x0)} =`], bruch: 1 }); },
    () => W(`Welche Definitionsmenge hat ${f()} = ln ${X}?`, `${X} &gt; 0`, [`alle reellen Zahlen`, `${X} ≥ 0`, `${X} ≠ 0`], 'ln ist nur für positive Zahlen erklärt.'),
    () => Z(`Welche Steigung hat die Tangente an ${f()} = ln ${X} im Punkt (1 | 0)?`, 1, `${ab('f', 1)} = 1`, { lab: ['<i>m</i> ='] })
  ]]);

  /* ---------- 8 Zufallsgrößen ---------- */
  const vert = () => { const x = [0, r(1, 3), r(4, 6)], p = pk([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.4, 0.4, 0.2], [0.2, 0.5, 0.3]]); return { x, p, E: x.reduce((s, v, i) => s + v * p[i], 0) }; };
  const vtab = v => tab([['<i>x</i>', v.x.map(de)], ['<i>P</i>(<i>X</i> = <i>x</i>)', v.p.map(de)]]);
  st.push([[
    () => { const a = pk([0.2, 0.3, 0.5]), b = r(2, 9); return Z(`Berechne ${de(a)} · ${b}.`, a * b, `${de(a * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = pk([0.1, 0.25, 0.3]), b = pk([0.2, 0.4]); return Z(`Die Wahrscheinlichkeiten einer Verteilung sind ${de(a)}, ${de(b)} und <i>p</i>. Wie groß ist <i>p</i>?`, 1 - a - b, `1 − ${de(a)} − ${de(b)} = ${de(1 - a - b)}`, { lab: ['<i>p</i> ='] }); },
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`Bestimme den Mittelwert von ${w.join('; ')}.`, w.reduce((a, b) => a + b) / 4, `${fs(w.reduce((a, b) => a + b), 4)} = ${de(w.reduce((a, b) => a + b) / 4)}`, { lab: ['Mittel ='] }); },
    () => { const x = rz(-5, 5); return Z(`Berechne ${kl(x)}².`, x * x, `${x * x}`, { lab: ['Ergebnis ='] }); },
    () => Z(`Ein Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl?`, 0.5, `${fs(3, 6)} = ${fs(1, 2)}`, { lab: [P], bruch: 1 })
  ], [
    () => { const v = vert(); return Z(`Bestimme den Erwartungswert von <i>X</i>.${vtab(v)}`, v.E, v.x.map((x, i) => `${de(x)} · ${de(v.p[i])}`).join(' + ') + ` = ${de(v.E)}`, { lab: ['<i>E</i>(<i>X</i>) ='] }); },
    () => { const v = vert(); return Z(`Bestimme <i>P</i>(<i>X</i> ≥ ${de(v.x[1])}).${vtab(v)}`, v.p[1] + v.p[2], `${de(v.p[1])} + ${de(v.p[2])} = ${de(v.p[1] + v.p[2])}`, { lab: [P] }); },
    () => { const e = pk([1, 2, 3]), g = pk([4, 6, 12]), p = pk([1 / 6, 1 / 4, 1 / 3]); const pf = p === 1 / 6 ? fs(1, 6) : p === 1 / 4 ? fs(1, 4) : fs(1, 3); return Z(`Ein Spiel kostet ${e} € Einsatz. Mit Wahrscheinlichkeit ${pf} gewinnt man ${g} € (Auszahlung). Welchen Gewinn erwartet man pro Spiel?`, g * p - e, `${g} · ${pf} − ${e} = ${de(Math.round((g * p - e) * 100) / 100)} €`, { u: '€', tol: .011 }); },
    () => { const p = pk([[0.5, 0.5], [0.25, 0.75]]), a = pk([2, 4]), b = -a; return Z(`<i>X</i> nimmt ${de(a)} und ${de(b)} mit den Wahrscheinlichkeiten ${de(p[0])} und ${de(p[1])} an. Bestimme <i>E</i>(<i>X</i>).`, a * p[0] + b * p[1], `${de(a)} · ${de(p[0])} + ${kl(b)} · ${de(p[1])} = ${de(a * p[0] + b * p[1])}`, { lab: ['<i>E</i>(<i>X</i>) ='] }); },
    () => W('Ein Spiel heißt fair, wenn …', '… der erwartete Gewinn 0 ist.', ['… man immer gewinnt.', '… die Gewinnwahrscheinlichkeit 0,5 ist.', '… der Einsatz klein ist.'], 'Auf lange Sicht gewinnt weder Spieler noch Anbieter.')
  ], [
    () => { const a = pk([2, 4, 6]); return Z(`<i>X</i> nimmt ${de(-a)} und ${de(a)} je mit Wahrscheinlichkeit 0,5 an. Bestimme die Varianz.`, a * a, `<i>E</i>(<i>X</i>) = 0, Var = 0,5 · ${a * a} + 0,5 · ${a * a} = ${a * a}`, { lab: ['Var(<i>X</i>) ='] }); },
    () => { const a = pk([2, 4, 6]); return Z(`<i>X</i> nimmt ${de(-a)} und ${de(a)} je mit Wahrscheinlichkeit 0,5 an. Bestimme die Standardabweichung.`, a, `σ = √${a * a} = ${a}`, { lab: ['σ ='] }); },
    () => { const p = pk([0.1, 0.2, 0.25]), e = pk([1, 2]); return Z(`Ein Los kostet ${e} €. Mit Wahrscheinlichkeit ${de(p)} gewinnt es die Auszahlung <i>A</i>. Wie groß muss <i>A</i> sein, damit das Spiel fair ist?`, e / p, `<i>A</i> · ${de(p)} − ${e} = 0 ⇒ <i>A</i> = ${de(e / p)} €`, { u: '€' }); },
    () => { const v = vert(); const V = v.x.reduce((s, x, i) => s + (x - v.E) ** 2 * v.p[i], 0); return Z(`Bestimme die Varianz von <i>X</i> (<i>E</i>(<i>X</i>) = ${de(v.E)}).${vtab(v)}`, V, v.x.map((x, i) => `(${de(x)} − ${de(v.E)})² · ${de(v.p[i])}`).join(' + ') + ` = ${de(Math.round(V * 1e4) / 1e4)}`, { lab: ['Var(<i>X</i>) ='], tol: .01 }); },
    () => { const v = vert(); return Z(`Ein Spieler zahlt pro Spiel 3 € Einsatz und erhält <i>X</i> € ausgezahlt. Wie groß ist sein erwarteter Gewinn?${vtab(v)}`, v.E - 3, `<i>E</i>(<i>X</i>) − 3 = ${de(v.E)} − 3 = ${de(v.E - 3)} €`, { u: '€' }); }
  ]]);

  /* ---------- 9 Bernoulli-Ketten ---------- */
  st.push([[
    () => { const n = r(3, 6); return Z(`Berechne ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' · ')}.`, [1, 2, 6, 24, 120, 720][n - 1], `${[1, 2, 6, 24, 120, 720][n - 1]}`, { lab: [`${n}! =`] }); },
    () => { const p = pk([0.2, 0.3, 0.5, 0.6]), n = r(2, 3); return Z(`Berechne ${de(p)}<sup>${n}</sup>.`, p ** n, `${de(Math.round(p ** n * 1e4) / 1e4)}`, { lab: ['Ergebnis ='] }); },
    () => { const p = pk([0.1, 0.2, 0.25, 0.4]); return Z(`Trefferwahrscheinlichkeit ${de(p)}. Wie groß ist die Wahrscheinlichkeit für eine Niete?`, 1 - p, `1 − ${de(p)} = ${de(1 - p)}`, { lab: [P] }); },
    () => Z(`Eine Münze wird dreimal geworfen. Wie viele verschiedene Ergebnisfolgen (z. B. KZK) gibt es?`, 8, '2 · 2 · 2 = 8', { lab: ['Anzahl ='] }),
    () => { const p = pk([0.5, 0.2, 0.3]); return Z(`Ein Pfad hat die Wahrscheinlichkeiten ${de(p)}, ${de(1 - p)} und ${de(p)}. Wie groß ist die Pfadwahrscheinlichkeit?`, p * p * (1 - p), `${de(p)} · ${de(1 - p)} · ${de(p)} = ${de(Math.round(p * p * (1 - p) * 1e4) / 1e4)}`, { lab: [P] }); }
  ], [
    () => { const n = r(3, 6), k = r(1, n - 1); return Z(`Auf wie viele Arten lassen sich ${k} Treffer auf ${n} Versuche verteilen?`, nk(n, k), `(${n} über ${k}) = ${nk(n, k)}`, { lab: ['Anzahl ='] }); },
    () => { const n = pk([3, 4]); return Z(`Eine faire Münze wird ${n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für ${n}-mal Kopf?`, 0.5 ** n, `(${fs(1, 2)})<sup>${n}</sup> = ${fs(1, 2 ** n)}`, { lab: [P], bruch: 1 }); },
    () => { const n = 4, k = pk([1, 2, 3]); return Z(`Eine faire Münze wird 4-mal geworfen. Wie groß ist die Wahrscheinlichkeit für genau ${k}-mal Kopf?`, nk(4, k) / 16, `(4 über ${k}) · (${fs(1, 2)})⁴ = ${nk(4, k)} · ${fs(1, 16)} = ${fr(nk(4, k), 16)}`, { lab: [P], bruch: 1 }); },
    () => { const p = pk([0.1, 0.2, 0.5]), n = r(2, 4); return Z(`Trefferwahrscheinlichkeit ${de(p)}, ${n} Versuche. Wie groß ist <i>P</i>(kein Treffer)?`, (1 - p) ** n, `${de(1 - p)}<sup>${n}</sup> = ${de(Math.round((1 - p) ** n * 1e4) / 1e4)}`, { lab: [P] }); },
    () => W('Was gehört nicht zu einer Bernoulli-Kette?', 'Die Trefferwahrscheinlichkeit ändert sich von Versuch zu Versuch.', ['Jeder Versuch hat nur Treffer oder Niete.', 'Die Versuche sind unabhängig.', 'Die Trefferwahrscheinlichkeit bleibt gleich.'], 'Bei einer Bernoulli-Kette bleibt <i>p</i> gleich.')
  ], [
    () => { const p = pk([0.2, 0.3]); return Z(`<i>n</i> = 3, <i>p</i> = ${de(p)}. Berechne <i>P</i>(<i>X</i> = 1).`, 3 * p * (1 - p) ** 2, `3 · ${de(p)} · ${de(1 - p)}² = ${de(Math.round(3 * p * (1 - p) ** 2 * 1e4) / 1e4)}`, { lab: [P], tol: .0006 }); },
    () => { const p = pk([0.1, 0.2, 0.5]), n = r(2, 4); return Z(`Trefferwahrscheinlichkeit ${de(p)}, ${n} Versuche. Wie groß ist <i>P</i>(mindestens ein Treffer)?`, 1 - (1 - p) ** n, `1 − ${de(1 - p)}<sup>${n}</sup> = ${de(Math.round((1 - (1 - p) ** n) * 1e4) / 1e4)}`, { lab: [P], tol: .0006 }); },
    () => { const n = r(5, 8); return Z(`Berechne (${n} über 2).`, nk(n, 2), `${fs(n + ' · ' + (n - 1), 2)} = ${nk(n, 2)}`, { lab: ['Ergebnis ='] }); },
    () => { const p = 0.2, n = 5; return Z(`<i>n</i> = 5, <i>p</i> = 0,2. Berechne <i>P</i>(<i>X</i> = 2).`, nk(5, 2) * 0.04 * 0.512, `10 · 0,2² · 0,8³ = ${de(Math.round(10 * 0.04 * 0.512 * 1e4) / 1e4)}`, { lab: [P], tol: .0006 }); },
    () => { const n = pk([4, 5, 6]); return JN(`Ist (${n} über 1) = (${n} über ${n - 1})?`, true, `Beide sind ${n}: Einen Treffer oder eine Niete zu platzieren geht gleich oft.`); }
  ]]);

  /* ---------- 10 Binomialverteilung ---------- */
  st.push([[
    () => { const n = pk([10, 20, 50, 100]), p = pk([0.1, 0.2, 0.5]); return Z(`Berechne ${n} · ${de(p)}.`, n * p, `${de(n * p)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = pk([4, 9, 16, 25, 36]); return Z(`Berechne √${a}.`, Math.sqrt(a), `${Math.sqrt(a)}`, { lab: ['Ergebnis ='] }); },
    () => { const p = pk([0.2, 0.3, 0.4]); return Z(`Berechne ${de(p)} · ${de(1 - p)}.`, p * (1 - p), `${de(p * (1 - p))}`, { lab: ['Ergebnis ='] }); },
    () => { const n = r(3, 6); return Z(`Ein Glücksrad hat Trefferwahrscheinlichkeit 0,5 und wird ${n}-mal gedreht. Wie viele Treffer erwartet man?`, n / 2, `${n} · 0,5 = ${de(n / 2)}`, { lab: ['Anzahl ='] }); },
    () => { const n = r(3, 5); return Z(`Wie groß ist (${n} über 0)?`, 1, 'Es gibt genau eine Möglichkeit, keinen Treffer zu verteilen.', { lab: ['Ergebnis ='] }); }
  ], [
    () => { const n = pk([20, 50, 100, 200]), p = pk([0.1, 0.2, 0.25, 0.5]); return Z(`<i>X</i> ist binomialverteilt mit <i>n</i> = ${n} und <i>p</i> = ${de(p)}. Bestimme den Erwartungswert.`, n * p, `μ = <i>n</i> · <i>p</i> = ${de(n * p)}`, { lab: ['μ ='] }); },
    () => { const [n, p] = pk([[100, 0.5], [25, 0.2], [400, 0.5], [16, 0.5], [100, 0.1]]); return Z(`<i>n</i> = ${n}, <i>p</i> = ${de(p)}. Bestimme die Standardabweichung.`, Math.sqrt(n * p * (1 - p)), `σ = √(${n} · ${de(p)} · ${de(1 - p)}) = √${de(n * p * (1 - p))} = ${de(Math.sqrt(n * p * (1 - p)))}`, { lab: ['σ ='] }); },
    () => { const p = pk([0.1, 0.2, 0.5]), n = r(3, 5); return Z(`<i>n</i> = ${n}, <i>p</i> = ${de(p)}. Berechne <i>P</i>(<i>X</i> = ${n}).`, p ** n, `${de(p)}<sup>${n}</sup> = ${de(Math.round(p ** n * 1e5) / 1e5)}`, { lab: [P], tol: .00006 }); },
    () => W('Wo liegt der höchste Balken im Histogramm einer Binomialverteilung?', 'in der Nähe des Erwartungswerts <i>n</i> · <i>p</i>', ['immer bei 0', 'immer bei <i>n</i>', 'immer in der Mitte zwischen 0 und <i>n</i>'], 'Die Verteilung ist um μ = <i>n</i> · <i>p</i> konzentriert.'),
    () => { const n = pk([50, 100]), mu = pk([10, 20, 25]); return Z(`Bei <i>n</i> = ${n} Versuchen ist der Erwartungswert ${mu}. Wie groß ist <i>p</i>?`, mu / n, `<i>p</i> = ${fs(mu, n)} = ${de(mu / n)}`, { lab: ['<i>p</i> ='], bruch: 1 }); }
  ], [
    () => { const [n, p] = pk([[100, 0.5], [400, 0.5], [100, 0.1], [25, 0.2]]); const s = Math.sqrt(n * p * (1 - p)), m = n * p; return Z(`<i>n</i> = ${n}, <i>p</i> = ${de(p)}. Gib das Intervall [μ − σ; μ + σ] an.`, [m - s, m + s], `μ = ${de(m)}, σ = ${de(s)}: [${de(m - s)}; ${de(m + s)}]`, { lab: ['von', 'bis'] }); },
    () => { const p = pk([0.1, 0.2]), n = r(3, 5); return Z(`<i>n</i> = ${n}, <i>p</i> = ${de(p)}. Berechne <i>P</i>(<i>X</i> ≤ 1).`, (1 - p) ** n + n * p * (1 - p) ** (n - 1), `${de(1 - p)}<sup>${n}</sup> + ${n} · ${de(p)} · ${de(1 - p)}<sup>${n - 1}</sup> ≈ ${de(Math.round(((1 - p) ** n + n * p * (1 - p) ** (n - 1)) * 1e4) / 1e4)}`, { lab: [P], tol: .0006 }); },
    () => { const n = pk([100, 400]); return Z(`<i>n</i> = ${n}, <i>p</i> = 0,5. Wie groß muss <i>n</i> mindestens werden, damit σ doppelt so groß ist?`, 4 * n, `σ wächst mit √<i>n</i>: doppeltes σ braucht 4-faches <i>n</i> = ${4 * n}.`, { lab: ['<i>n</i> ='] }); },
    () => { const p = pk([0.5, 0.2]); return W(`Bei welcher Trefferwahrscheinlichkeit ist das Histogramm (<i>n</i> = 20) symmetrisch?`, '<i>p</i> = 0,5', ['<i>p</i> = 0,2', '<i>p</i> = 0,9', '<i>p</i> = 0,1'], 'Nur bei 0,5 sind Treffer und Nieten gleich wahrscheinlich.'); },
    () => { const n = pk([10, 20]), p = pk([0.3, 0.4]); return Z(`<i>n</i> = ${n}, <i>p</i> = ${de(p)}. Bestimme die Varianz.`, n * p * (1 - p), `<i>n</i> · <i>p</i> · (1 − <i>p</i>) = ${de(n * p * (1 - p))}`, { lab: ['Var ='] }); }
  ]]);

  /* ---------- 11 Signifikanztest ---------- */
  const kum = (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += nk(n, i) * p ** i * (1 - p) ** (n - i); return s; };
  st.push([[
    () => { const a = pk([0.95, 0.9, 0.99]); return Z(`Berechne 1 − ${de(a)}.`, 1 - a, `${de(Math.round((1 - a) * 100) / 100)}`, { lab: ['Ergebnis ='] }); },
    () => { const p = pk([5, 10, 1]); return Z(`Wie viel sind ${p} % als Dezimalzahl?`, p / 100, `${de(p / 100)}`, { lab: ['Ergebnis ='] }); },
    () => { const n = pk([20, 50, 100]); return Z(`Eine faire Münze wird ${n}-mal geworfen. Wie oft erwartet man Kopf?`, n / 2, `${n} · 0,5 = ${n / 2}`, { lab: ['Anzahl ='] }); },
    () => { const a = pk([0.03, 0.04, 0.06, 0.08]); return W(`Ist ${de(a)} kleiner als 5 %?`, a < 0.05 ? 'ja' : 'nein', [a < 0.05 ? 'nein' : 'ja'], `5 % = 0,05`); },
    () => { const v = [0.94, 0.97, 0.99].map(x => x); return Z(`<i>P</i>(<i>X</i> ≤ 12) = 0,94. Wie groß ist <i>P</i>(<i>X</i> ≥ 13)?`, 0.06, '1 − 0,94 = 0,06', { lab: [P] }); }
  ], [
    () => W('Was ist die Nullhypothese beim Test „Die Münze zeigt zu oft Kopf“?', '<i>p</i> = 0,5 (die Münze ist fair)', ['<i>p</i> &gt; 0,5', '<i>p</i> = 1', '<i>p</i> &lt; 0,5'], 'H₀ ist die Annahme, die man widerlegen möchte.'),
    () => { const k = pk([14, 15, 16]); const a = 1 - kum(20, 0.5, k - 1); return Z(`H₀: <i>p</i> = 0,5, <i>n</i> = 20. Man verwirft H₀ bei mindestens ${k}-mal Kopf. Es gilt <i>P</i>(<i>X</i> ≤ ${k - 1}) = ${de(Math.round(kum(20, 0.5, k - 1) * 1e4) / 1e4)}. Wie groß ist die Irrtumswahrscheinlichkeit?`, Math.round(a * 1e4) / 1e4, `1 − ${de(Math.round(kum(20, 0.5, k - 1) * 1e4) / 1e4)} = ${de(Math.round(a * 1e4) / 1e4)}`, { lab: ['α ='], tol: .0002 }); },
    () => { const x = pk([13, 16, 17]); return W(`H₀: <i>p</i> = 0,5 wird bei mindestens 15-mal Kopf (von 20) verworfen. Es fällt ${x}-mal Kopf. Was folgt?`, x >= 15 ? 'H₀ wird verworfen.' : 'H₀ wird nicht verworfen.', [x >= 15 ? 'H₀ wird nicht verworfen.' : 'H₀ wird verworfen.', 'H₀ ist bewiesen.'], x >= 15 ? `${x} liegt im Ablehnungsbereich.` : `${x} liegt nicht im Ablehnungsbereich.`); },
    () => W('Das Signifikanzniveau 5 % bedeutet …', '… H₀ wird höchstens mit 5 % Wahrscheinlichkeit irrtümlich verworfen.', ['… H₀ ist mit 95 % richtig.', '… 5 % der Würfe sind Kopf.', '… der Test irrt nie.'], 'Es begrenzt den Fehler 1. Art.'),
    () => { const n = 20; const ks = [13, 14, 15, 16]; const t = ks.map(k => [k, Math.round((1 - kum(20, 0.5, k - 1)) * 1e4) / 1e4]); return Z(`H₀: <i>p</i> = 0,5, <i>n</i> = 20, Niveau 5 %. Ab wie vielen Kopfwürfen wird H₀ verworfen?${tab([['<i>k</i>', t.map(x => x[0])], ['<i>P</i>(<i>X</i> ≥ <i>k</i>)', t.map(x => de(x[1]))]])}`, 15, '<i>P</i>(<i>X</i> ≥ 15) ≈ 0,0207 ≤ 0,05, aber <i>P</i>(<i>X</i> ≥ 14) ≈ 0,0577 &gt; 0,05: ab 15.', { lab: ['<i>k</i> ='] }); }
  ], [
    () => { const t = [6, 7, 8, 9].map(k => [k, Math.round(kum(50, 0.05, k - 1) * 1e4) / 1e4]); return Z(`H₀: <i>p</i> ≤ 0,05 (Ausschuss), <i>n</i> = 50, Niveau 5 %. Man verwirft H₀ bei vielen Fehlern. Ab welchem <i>k</i>?${tab([['<i>k</i>', t.map(x => x[0])], ['<i>P</i>(<i>X</i> ≤ <i>k</i> − 1)', t.map(x => de(x[1]))]])}`, 6, `<i>P</i>(<i>X</i> ≥ 6) = 1 − ${de(t[0][1])} ≈ ${de(Math.round((1 - t[0][1]) * 1e4) / 1e4)} ≤ 0,05, bei 5 wäre es mehr: ab 6.`, { lab: ['<i>k</i> ='] }); },
    () => W('Ein Kunde will zeigen, dass mehr als 5 % der Teile fehlerhaft sind. Welche Hypothesen wählt er?', 'H₀: <i>p</i> ≤ 0,05, H₁: <i>p</i> &gt; 0,05', ['H₀: <i>p</i> &gt; 0,05, H₁: <i>p</i> ≤ 0,05', 'H₀: <i>p</i> = 0,5, H₁: <i>p</i> ≠ 0,5', 'H₀: <i>p</i> ≥ 0,05, H₁: <i>p</i> &lt; 0,05'], 'Was man zeigen will, kommt in die Gegenhypothese.'),
    () => { const k = 15; const b = Math.round(kum(20, 0.7, 14) * 1e4) / 1e4; return Z(`H₀: <i>p</i> = 0,5 wird ab 15-mal Kopf (von 20) verworfen. In Wahrheit ist <i>p</i> = 0,7, und <i>P</i>(<i>X</i> ≤ 14) = ${de(b)}. Wie groß ist der Fehler 2. Art?`, b, `H₀ bleibt fälschlich stehen, wenn höchstens 14-mal Kopf fällt: ${de(b)}`, { lab: ['β ='], tol: .0002 }); },
    () => W('Ein Test verwirft H₀ auf dem 5-%-Niveau. Welche Aussage stimmt?', 'Das Ergebnis wäre unter H₀ sehr unwahrscheinlich.', ['H₀ ist mit 95 % falsch.', 'H₁ ist bewiesen.', 'H₀ ist mit 5 % richtig.'], 'Der Test sagt etwas über die Daten unter H₀, nicht über die Wahrscheinlichkeit von H₀.'),
    () => W('Wie ändert sich der Fehler 2. Art, wenn man das Signifikanzniveau verkleinert?', 'Er wird größer.', ['Er wird kleiner.', 'Er bleibt gleich.', 'Er wird 0.'], 'Ein kleinerer Ablehnungsbereich lässt H₀ öfter stehen, auch wenn sie falsch ist.')
  ]]);

  /* ---------- 12 Fehler beim Testen ---------- */
  st.push([[
    () => { const a = pk([0.02, 0.05, 0.08]); return Z(`<i>P</i>(<i>X</i> ≥ 15) = ${de(a)}. Wie groß ist <i>P</i>(<i>X</i> ≤ 14)?`, 1 - a, `1 − ${de(a)} = ${de(1 - a)}`, { lab: [P] }); },
    () => { const p = pk([0.03, 0.06]); return W(`Liegt ${de(p)} unter dem Niveau 0,05?`, p < .05 ? 'ja' : 'nein', [p < .05 ? 'nein' : 'ja'], `${de(p)} ${p < .05 ? '&lt;' : '&gt;'} 0,05`); },
    () => { const n = pk([10, 20]); return Z(`Eine Münze mit <i>p</i> = 0,7 wird ${n}-mal geworfen. Wie viele Treffer erwartet man?`, 0.7 * n, `0,7 · ${n} = ${de(0.7 * n)}`, { lab: ['Anzahl ='] }); },
    () => { const a = pk([0.0207, 0.0577, 0.0059]); return Z(`Runde ${de(a)} auf Prozent mit einer Nachkommastelle.`, Math.round(a * 1000) / 10, `${de(Math.round(a * 1000) / 10)} %`, { u: '%' }); },
    () => W('Was ist der Ablehnungsbereich eines Tests?', 'die Ergebnisse, bei denen man H₀ verwirft', ['die Ergebnisse, bei denen man H₀ annimmt', 'alle möglichen Ergebnisse', 'der Erwartungswert'], 'Fällt das Ergebnis hinein, wird H₀ verworfen.')
  ], [
    () => W('Was ist ein Fehler 1. Art?', 'H₀ wird verworfen, obwohl sie wahr ist.', ['H₀ wird beibehalten, obwohl sie falsch ist.', 'Man rechnet falsch.', 'Die Stichprobe ist zu klein.'], 'Fehler 1. Art: falscher Alarm.'),
    () => W('Was ist ein Fehler 2. Art?', 'H₀ wird beibehalten, obwohl sie falsch ist.', ['H₀ wird verworfen, obwohl sie wahr ist.', 'Man wählt das falsche Niveau.', 'H₁ ist falsch.'], 'Fehler 2. Art: Ein echter Unterschied wird übersehen.'),
    () => { const a = pk([0.0207, 0.0577]); return Z(`Ablehnungsbereich {15, …, 20} für H₀: <i>p</i> = 0,5, <i>n</i> = 20. Unter H₀ ist <i>P</i>(<i>X</i> ≥ 15) = 0,0207. Wie groß ist die Wahrscheinlichkeit für einen Fehler 1. Art?`, 0.0207, 'α = <i>P</i>(<i>X</i> ≥ 15 | <i>p</i> = 0,5) = 0,0207', { lab: ['α ='] }); },
    () => { const b = pk([0.584, 0.416]); return Z(`Unter <i>p</i> = 0,7 gilt <i>P</i>(<i>X</i> ≤ 14) = ${de(b)}. H₀: <i>p</i> = 0,5 wird ab 15 verworfen. Wie wahrscheinlich übersieht der Test <i>p</i> = 0,7?`, b, `β = ${de(b)}`, { lab: ['β ='] }); },
    () => W('Eine Feuermeldeanlage schlägt an, obwohl es nicht brennt. H₀: „Es brennt nicht.“ Welcher Fehler ist das?', 'Fehler 1. Art', ['Fehler 2. Art', 'kein Fehler'], 'H₀ ist wahr, wird aber verworfen.')
  ], [
    () => W('Wie kann man beide Fehler gleichzeitig kleiner machen?', 'durch einen größeren Stichprobenumfang', ['durch ein kleineres Niveau', 'durch einen größeren Ablehnungsbereich', 'gar nicht'], 'Mehr Daten trennen H₀ und H₁ besser.'),
    () => { const b = pk([0.584, 0.416, 0.238]); return Z(`Der Fehler 2. Art ist ${de(b)}. Mit welcher Wahrscheinlichkeit erkennt der Test den Unterschied (Güte)?`, 1 - b, `1 − ${de(b)} = ${de(1 - b)}`, { lab: ['Güte ='] }); },
    () => W('Ein Medikament ist in Wahrheit wirksam, der Test verwirft „unwirksam“ aber nicht. Welcher Fehler?', 'Fehler 2. Art', ['Fehler 1. Art', 'kein Fehler'], 'H₀ („unwirksam“) ist falsch, wird aber beibehalten.'),
    () => { const t = [[14, 0.0577], [15, 0.0207], [16, 0.0059]]; const lvl = pk([0.01, 0.05]); return Z(`<i>n</i> = 20, H₀: <i>p</i> = 0,5, rechtsseitig. Ab welchem <i>k</i> wird auf dem Niveau ${de(lvl * 100)} % verworfen?${tab([['<i>k</i>', t.map(x => x[0])], ['<i>P</i>(<i>X</i> ≥ <i>k</i>)', t.map(x => de(x[1]))]])}`, lvl === 0.01 ? 16 : 15, lvl === 0.01 ? '0,0059 ≤ 0,01, 0,0207 nicht: ab 16.' : '0,0207 ≤ 0,05, 0,0577 nicht: ab 15.', { lab: ['<i>k</i> ='] }); },
    () => W(`Was gilt für α + β?`, 'Die Summe ist im Allgemeinen nicht 1.', ['Sie ist immer 1.', 'Sie ist immer 0,05.', 'Sie ist immer 0.'], 'α und β gehören zu verschiedenen Annahmen über <i>p</i>.')
  ]]);

  /* ---------- 13 Punkte und Vektoren ---------- */
  const p3 = () => [rz(-5, 5), rz(-5, 5), rz(-5, 5)];
  const pt = (n, a) => `<span style="white-space:nowrap">${n}(${a.map(de).join(' | ')})</span>`;
  st.push([[
    () => { const a = rz(-6, 6), b = rz(-6, 6); return Z(`Berechne ${de(b)} − ${kl(a)}.`, b - a, `${de(b - a)}`, { lab: ['Ergebnis ='] }); },
    () => { const [a, b] = pk([[3, 4], [6, 8], [5, 12], [8, 15]]); return Z(`Berechne √(${a}² + ${b}²).`, Math.sqrt(a * a + b * b), `√${a * a + b * b} = ${Math.sqrt(a * a + b * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const A = [rz(-5, 5), rz(-5, 5)], B = [A[0] + 2 * rz(-3, 3), A[1] + 2 * rz(-3, 3)]; return Z(`Bestimme den Mittelpunkt von A(${A.map(de).join(' | ')}) und B(${B.map(de).join(' | ')}) in der Ebene.`, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], `(${de((A[0] + B[0]) / 2)} | ${de((A[1] + B[1]) / 2)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => { const x = rz(-5, 5), y = rz(-5, 5); return Z(`Wie lang ist die Strecke vom Ursprung zu (${3 * (x || 1)} | ${4 * (x || 1)})?`, 5 * Math.abs(x || 1), `√(${(3 * (x || 1)) ** 2} + ${(4 * (x || 1)) ** 2}) = ${5 * Math.abs(x || 1)}`, { lab: ['Länge ='] }); },
    () => { const a = rz(-5, 5), b = rz(-5, 5); return Z(`Berechne ${de(a)} + ${kl(b)}.`, a + b, `${de(a + b)}`, { lab: ['Ergebnis ='] }); }
  ], [
    () => { const A = p3(), B = p3(); return Z(`Bestimme den Verbindungsvektor von ${pt('A', A)} nach ${pt('B', B)}.`, B.map((v, i) => v - A[i]), `Spitze minus Fuß: ${vk(...B.map((v, i) => v - A[i]))}`, { lab: l3 }); },
    () => { const a = p3(), b = p3(); return Z(`Berechne ${vk(...a)} + ${vk(...b)}.`, a.map((v, i) => v + b[i]), `${vk(...a.map((v, i) => v + b[i]))}`, { lab: l3 }); },
    () => { const [x, y, z, l] = pk([[1, 2, 2, 3], [2, 3, 6, 7], [2, 1, 2, 3], [4, 4, 2, 6], [1, 4, 8, 9]]); return Z(`Berechne den Betrag von ${vk(x, -y, z)}.`, l, `√(${x * x} + ${y * y} + ${z * z}) = √${l * l} = ${l}`, { lab: ['Betrag ='] }); },
    () => { const A = p3(), B = A.map(v => v + 2 * rz(-3, 3)); return Z(`Bestimme den Mittelpunkt von ${pt('A', A)} und ${pt('B', B)}.`, A.map((v, i) => (v + B[i]) / 2), `(${A.map((v, i) => de((v + B[i]) / 2)).join(' | ')})`, { lab: l3 }); },
    () => { const a = p3(), k = pk([2, 3, -1, -2]); return Z(`Berechne ${de(k)} · ${vk(...a)}.`, a.map(v => k * v), `${vk(...a.map(v => k * v))}`, { lab: l3 }); }
  ], [
    () => { const [x, y, z, l] = pk([[1, 2, 2, 3], [2, 3, 6, 7], [2, 1, 2, 3], [1, 4, 8, 9]]); const A = p3(); const B = [A[0] + x, A[1] + y, A[2] + z]; return Z(`Wie lang ist die Strecke [AB] mit ${pt('A', A)} und ${pt('B', B)}?`, l, `${vk(x, y, z)}, Betrag √${l * l} = ${l}`, { lab: ['Länge ='] }); },
    () => { const A = p3(), v = p3(); return Z(`Von ${pt('A', A)} aus wird der Vektor ${vk(...v)} angetragen. In welchem Punkt endet er?`, A.map((a, i) => a + v[i]), `(${A.map((a, i) => de(a + v[i])).join(' | ')})`, { lab: l3 }); },
    () => { const A = p3(), B = p3(), C = p3(); return Z(`ABCD ist ein Parallelogramm mit ${pt('A', A)}, ${pt('B', B)}, ${pt('C', C)}. Bestimme D.`, A.map((a, i) => a + C[i] - B[i]), `D = A + ${vk(...C.map((c, i) => c - B[i]))} = (${A.map((a, i) => de(a + C[i] - B[i])).join(' | ')})`, { lab: l3 }); },
    () => { const A = p3(); return Z(`Spiegle ${pt('A', A)} am Ursprung.`, A.map(v => -v), `(${A.map(v => de(-v)).join(' | ')})`, { lab: l3 }); },
    () => { const a = [r(1, 3), r(1, 3), r(1, 3)], k = pk([2, 3, -2]); return JN(`Sind ${vk(...a)} und ${vk(...a.map(v => v * k))} parallel?`, true, `Der zweite ist das ${de(k)}-Fache des ersten.`); }
  ]]);

  /* ---------- 14 Skalarprodukt ---------- */
  const sk = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  st.push([[
    () => { const a = rz(-5, 5), b = rz(-5, 5), c = rz(-5, 5), d = rz(-5, 5); return Z(`Berechne ${de(a)} · ${kl(b)} + ${de(c)} · ${kl(d)}.`, a * b + c * d, `${de(a * b)} + ${kl(c * d)} = ${de(a * b + c * d)}`, { lab: ['Ergebnis ='] }); },
    () => W('Welchen Wert hat cos 90°?', '0', ['1', '−1', '0,5'], 'Senkrechte: cos 90° = 0.'),
    () => W('Welchen Wert hat cos 60°?', '0,5', ['0', '1', '−0,5'], 'cos 60° = 0,5.'),
    () => { const [x, y, z, l] = pk([[1, 2, 2, 3], [2, 3, 6, 7], [2, 1, 2, 3]]); return Z(`Betrag von ${vk(x, y, z)}?`, l, `√${l * l} = ${l}`, { lab: ['Betrag ='] }); },
    () => { const a = pk([0.5, 1, 0]); return Z(`Für welchen Winkel zwischen 0° und 180° ist cos φ = ${de(a)}?`, a === 0.5 ? 60 : a === 1 ? 0 : 90, `cos ${a === 0.5 ? 60 : a === 1 ? 0 : 90}° = ${de(a)}`, { u: '°' }); }
  ], [
    () => { const a = p3(), b = p3(); return Z(`Berechne das Skalarprodukt ${vk(...a)} ∘ ${vk(...b)}.`, sk(a, b), a.map((v, i) => `${i ? kl(v) : de(v)} · ${kl(b[i])}`).join(' + ') + ` = ${de(sk(a, b))}`, { lab: ['Ergebnis ='] }); },
    () => { const a = p3(); const b = [a[1], -a[0], 0], ok = r(0, 1); const c = ok ? b : [b[0] + 1, b[1], 1]; return JN(`Stehen ${vk(...a)} und ${vk(...c)} senkrecht aufeinander?`, sk(a, c) === 0, `Skalarprodukt ${de(sk(a, c))}: ${sk(a, c) === 0 ? 'null, also senkrecht' : 'nicht null, also nicht senkrecht'}.`); },
    () => { const p = rz(-3, 3), sv = rz(-3, 3), c = rz(-3, 3); return Z(`Für welches <i>t</i> steht ${vk(p, 1, c)} senkrecht auf <span class="vk"><span>${de(sv)}</span><span><i>t</i></span><span>0</span></span>?`, -p * sv, `${de(p)} · ${kl(sv)} + 1 · <i>t</i> + 0 = 0 ⇒ <i>t</i> = ${de(-p * sv)}`, { lab: ['<i>t</i> ='] }); },
    () => { const a = p3(); return Z(`Berechne ${vk(...a)} ∘ ${vk(...a)}.`, sk(a, a), `Das ist der Betrag zum Quadrat: ${sk(a, a)}`, { lab: ['Ergebnis ='] }); },
    () => W(`Was bedeutet <i>a</i>⃗ ∘ <i>b</i>⃗ = 0 (beide nicht der Nullvektor)?`, 'Die Vektoren stehen senkrecht aufeinander.', ['Die Vektoren sind parallel.', 'Die Vektoren sind gleich lang.', 'Ein Vektor ist null.'], 'cos φ = 0 ⇒ φ = 90°.')
  ], [
    () => Z(`Bestimme den Winkel zwischen ${vk(1, 1, 0)} und ${vk(0, 1, 1)}.`, 60, `cos φ = ${fs(1, '√2 · √2')} = 0,5 ⇒ φ = 60°`, { u: '°' }),
    () => Z(`Bestimme den Winkel zwischen ${vk(1, 0, 0)} und ${vk(0, 2, 0)}.`, 90, 'Skalarprodukt 0 ⇒ 90°', { u: '°' }),
    () => { const a = [r(1, 3), r(1, 3), r(1, 3)], k = pk([2, 3]); return Z(`Bestimme den Winkel zwischen ${vk(...a)} und ${vk(...a.map(v => v * k))}.`, 0, 'Gleiche Richtung ⇒ 0°', { u: '°' }); },
    () => { const [x, y, z, l] = pk([[1, 2, 2, 3], [2, 1, 2, 3]]); const b = [1, 0, 0]; return Z(`Berechne cos φ zwischen ${vk(x, y, z)} und ${vk(...b)}.`, x / l, `${fs(x, `${l} · 1`)} = ${fr(x, l)}`, { lab: ['cos φ ='], bruch: 1 }); },
    () => { const k = rz(-3, 3), m = k % 2 === 0 ? pk([2, -2, 4]) : pk([1, -1, 3]); return Z(`Für welches <i>t</i> steht <span class="vk"><span>1</span><span>${de(k)}</span><span><i>t</i></span></span> senkrecht auf ${vk(m, 1, 2)}?`, -(m + k) / 2, `${de(m)} + ${kl(k)} + 2<i>t</i> = 0 ⇒ <i>t</i> = ${de(-(m + k) / 2)}`, { lab: ['<i>t</i> ='] }); }
  ]]);

  /* ---------- 15 Vektorprodukt ---------- */
  const kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  st.push([[
    () => { const a = rz(-5, 5), b = rz(-5, 5), c = rz(-5, 5), d = rz(-5, 5); return Z(`Berechne ${de(a)} · ${kl(d)} − ${de(b)} · ${kl(c)}.`, a * d - b * c, `${de(a * d)} − ${kl(b * c)} = ${de(a * d - b * c)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Flächeninhalt eines Rechtecks mit den Seiten ${a} und ${b}?`, a * b, `${a * b}`, { lab: ['<i>A</i> ='] }); },
    () => { const g = r(2, 9) * 2, h = r(2, 9); return Z(`Flächeninhalt eines Dreiecks mit Grundseite ${g} und Höhe ${h}?`, g * h / 2, `${fs(g + ' · ' + h, 2)} = ${g * h / 2}`, { lab: ['<i>A</i> ='] }); },
    () => { const G = r(2, 9) * 3, h = r(2, 6); return Z(`Volumen einer Pyramide mit Grundfläche ${G} und Höhe ${h}?`, G * h / 3, `${fs(1, 3)} · ${G} · ${h} = ${G * h / 3}`, { lab: ['<i>V</i> ='] }); },
    () => { const a = p3(), b = p3(); return Z(`Skalarprodukt ${vk(...a)} ∘ ${vk(...b)}?`, sk(a, b), `${de(sk(a, b))}`, { lab: ['Ergebnis ='] }); }
  ], [
    () => { const a = [r(-2, 3), r(-2, 3), r(-2, 3)], b = [r(-2, 3), r(-2, 3), r(-2, 3)]; return Z(`Berechne ${vk(...a)} × ${vk(...b)}.`, kr(a, b), `${vk(...kr(a, b))}`, { lab: l3 }); },
    () => W(`Was gilt für <i>a</i>⃗ × <i>b</i>⃗?`, 'Er steht senkrecht auf <i>a</i>⃗ und auf <i>b</i>⃗.', ['Er ist eine Zahl.', 'Er ist parallel zu <i>a</i>⃗.', 'Er ist immer der Nullvektor.'], 'Das Vektorprodukt liefert einen Normalenvektor.'),
    () => { const p = r(1, 5), q = r(1, 5); return Z(`Flächeninhalt des Parallelogramms aus ${vk(p, 0, 0)} und ${vk(0, q, 0)}?`, p * q, `${vk(p, 0, 0)} × ${vk(0, q, 0)} = ${vk(0, 0, p * q)}, Betrag ${p * q}`, { lab: ['<i>A</i> ='] }); },
    () => { const a = p3(); return Z(`Welchen Betrag hat ${vk(...a)} × ${vk(...a)}?`, 0, 'Parallele Vektoren spannen keine Fläche auf.', { lab: ['Betrag ='] }); },
    () => { const p = r(1, 6), q = r(1, 6); return Z(`Flächeninhalt des Dreiecks aus ${vk(p, 0, 0)} und ${vk(0, q, 0)}?`, p * q / 2, `Halbes Parallelogramm: ${fs(p * q, 2)} = ${de(p * q / 2)}`, { lab: ['<i>A</i> ='] }); }
  ], [
    () => { const a = [1, 2, 0], b = [0, 1, 2]; return Z(`Bestimme einen Normalenvektor von ${vk(...a)} und ${vk(...b)} mit dem Vektorprodukt.`, kr(a, b), `${vk(...kr(a, b))}`, { lab: l3 }); },
    () => { const [x, y, z, l] = pk([[1, 2, 2, 3], [2, 1, 2, 3], [2, 3, 6, 7]]); return Z(`<i>a</i>⃗ × <i>b</i>⃗ = ${vk(x, y, z)}. Wie groß ist die Fläche des Parallelogramms?`, l, `Betrag √${l * l} = ${l}`, { lab: ['<i>A</i> ='] }); },
    () => { const [x, y, z, l] = pk([[2, 4, 4, 6], [4, 2, 4, 6], [4, 6, 12, 14]]); return Z(`<i>a</i>⃗ × <i>b</i>⃗ = ${vk(x, y, z)}. Wie groß ist das Dreieck aus <i>a</i>⃗ und <i>b</i>⃗?`, l / 2, `${fs(l, 2)} = ${l / 2}`, { lab: ['<i>A</i> ='] }); },
    () => { const p = r(1, 4), q = r(1, 4), s = r(1, 4) * 2; return Z(`Volumen des Spats aus ${vk(p, 0, 0)}, ${vk(0, q, 0)} und ${vk(0, 0, s)}?`, p * q * s, `|(${vk(p, 0, 0)} × ${vk(0, q, 0)}) ∘ ${vk(0, 0, s)}| = ${p * q * s}`, { lab: ['<i>V</i> ='] }); },
    () => { const p = r(1, 4), q = r(1, 4), s = 6; return Z(`Eine dreiseitige Pyramide wird von ${vk(p, 0, 0)}, ${vk(0, q, 0)} und ${vk(0, 0, s)} aufgespannt. Volumen?`, p * q * s / 6, `${fs(1, 6)} des Spats: ${fs(p * q * s, 6)} = ${de(p * q * s / 6)}`, { lab: ['<i>V</i> ='] }); }
  ]]);

  return st;
})();
