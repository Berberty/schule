/* Bauaufträge Mathematik 11: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG11 = (() => {
  const { poly, r, rz, pk, mische, de, kl, fs, fr, X, f, lin, quad, xm, tab, Z, W, JN } = AH;
  const lx = ['<i>x</i> ='], l12 = ['<i>x</i>₁ =', '<i>x</i>₂ ='], lxy = ['<i>x</i> =', '<i>y</i> ='], P = '<i>P</i> =';
  const lim = (v = '∞') => `lim<sub><i>x</i>→${v}</sub>`, ab = (n = 'f', v = X) => `<i>${n}</i> ′(${v})`, ab2 = (v = X) => `<i>f</i> ″(${v})`;
  const glk = (z, n) => fs(z, n) + (fr(z, n) !== fs(z, n) ? ' = ' + fr(z, n) : '');
  const pot = (b, e) => `${b}<sup>${e}</sup>`, PA = (a, b) => `<i>P</i><sub>${a}</sub>(${b})`;
  const st = [];

  /* ---------- 1 Grenzwerte und Symmetrie ---------- */
  st.push([[
    () => { const n = r(2, 4); return Z(`Berechne ${fs(1, pot(10, n))} als Dezimalzahl.`, 10 ** -n, `${fs(1, pot(10, n))} = ${de(10 ** -n)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = r(2, 6), e = pk([2, 3]); return Z(`Berechne (−${a})<sup>${e}</sup>.`, (-a) ** e, `(−${a})<sup>${e}</sup> = ${de((-a) ** e)}: ${e === 2 ? 'gerade Hochzahl, positives Ergebnis' : 'ungerade Hochzahl, das Minus bleibt'}.`, { lab: ['Ergebnis ='] }); },
    () => { const c = rz(-5, 5), a = r(1, 4); return Z(`Gegeben ist ${f()} = ${quad(1, 0, c)}. Berechne ${f('f', '−' + a)}.`, a * a + c, `(−${a})² ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${a * a} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${de(a * a + c)}`, { lab: [`${f('f', '−' + a)} =`] }); },
    () => { const x = rz(-6, 6), y = rz(-6, 6); return Z(`Der Punkt (${de(x)} | ${de(y)}) wird an der <i>y</i>-Achse gespiegelt. Gib den Bildpunkt an.`, [-x, y], `Beim Spiegeln an der <i>y</i>-Achse ändert die <i>x</i>-Koordinate ihr Vorzeichen: (${de(-x)} | ${de(y)}).`, { lab: lxy }); },
    () => { const x = rz(-6, 6), y = rz(-6, 6); return Z(`Der Punkt (${de(x)} | ${de(y)}) wird am Ursprung gespiegelt. Gib den Bildpunkt an.`, [-x, -y], `Beide Koordinaten ändern ihr Vorzeichen: (${de(-x)} | ${de(-y)}).`, { lab: lxy }); }
  ], [
    () => { const a = rz(-6, 6), b = rz(-9, 9); return Z(`Bestimme ${lim()} (${de(a)} + ${fs(kl(b), X)}).`, a, `${fs(kl(b), X)} geht gegen 0, also bleibt ${de(a)}.`, { lab: ['Grenzwert ='] }); },
    () => { const a = rz(-6, 6), c = r(2, 5), b = rz(-9, 9); return Z(`Bestimme ${lim()} ${fs(lin(a, b), c + X)}.`, a / c, `Durch ${X} teilen: ${fs(de(a) + ' + ' + fs(kl(b), X), c)} → ${fr(a, c)}`, { lab: ['Grenzwert ='], bruch: 1 }); },
    () => { const a = r(1, 4), c = rz(-5, 5); return W(`Welche Symmetrie hat der Graph von ${f()} = ${poly([a, 4], [c, 2], [r(1, 6), 0])}?`, 'achsensymmetrisch zur <i>y</i>-Achse', ['punktsymmetrisch zum Ursprung', 'keine dieser Symmetrien'], 'Nur gerade Hochzahlen: Es gilt <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>).'); },
    () => { const a = rz(-4, 4), b = rz(-6, 6); return W(`Welche Symmetrie hat der Graph von ${f()} = ${poly([a, 3], [b, 1])}?`, 'punktsymmetrisch zum Ursprung', ['achsensymmetrisch zur <i>y</i>-Achse', 'keine dieser Symmetrien'], 'Nur ungerade Hochzahlen: Es gilt <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>).'); },
    () => { const a = rz(-4, 4), b = rz(-6, 6); return W(`Welche Symmetrie hat der Graph von ${f()} = ${poly([a, 3], [b, 2])}?`, 'keine dieser Symmetrien', ['achsensymmetrisch zur <i>y</i>-Achse', 'punktsymmetrisch zum Ursprung'], 'Gerade und ungerade Hochzahlen gemischt: keine dieser Symmetrien.'); }
  ], [
    () => { const a = rz(-6, 6), c = r(2, 6), b = r(1, 9), d = r(1, 9); return Z(`Bestimme ${lim()} ${fs(quad(a, 0, b), quad(c, 0, d))}.`, a / c, `Durch ${X}² teilen: Es bleibt ${fr(a, c)}.`, { lab: ['Grenzwert ='], bruch: 1 }); },
    () => { const a = rz(-6, 6), b = rz(-9, 9); return Z(`Bestimme ${lim()} ${fs(lin(a, b), quad(1, 0, 1))}.`, 0, 'Der Nenner wächst schneller als der Zähler (Grad 2 gegen Grad 1), der Bruch geht gegen 0.', { lab: ['Grenzwert ='] }); },
    () => { const x = r(2, 5), v = rz(-20, 20); return Z(`Der Graph von <i>f</i> ist punktsymmetrisch zum Ursprung, und ${f('f', x)} = ${de(v)}. Bestimme ${f('f', '−' + x)}.`, -v, `Punktsymmetrie: <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) = ${de(-v)}`, { lab: [`${f('f', '−' + x)} =`] }); },
    () => { const x = r(2, 5), v = rz(-20, 20); return Z(`Der Graph von <i>f</i> ist achsensymmetrisch zur <i>y</i>-Achse, und ${f('f', x)} = ${de(v)}. Bestimme ${f('f', '−' + x)}.`, v, `Achsensymmetrie: <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) = ${de(v)}`, { lab: [`${f('f', '−' + x)} =`] }); },
    () => { const a = rz(-6, 6), b = rz(-9, 9); return Z(`Bestimme ${lim('−∞')} ${fs(lin(a, b), X)}.`, a, `${fs(lin(a, b), X)} = ${de(a)} + ${fs(kl(b), X)}, der zweite Teil geht gegen 0.`, { lab: ['Grenzwert ='] }); }
  ]]);

  /* ---------- 2 Graphen verändern ---------- */
  st.push([[
    () => { const d = rz(-5, 5), e = rz(-5, 5); return Z(`Gib den Scheitel der Parabel ${f()} = (${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)} an.`, [d, e], `Scheitelform: S(${de(d)} | ${de(e)})`, { lab: lxy }); },
    () => { const a = pk([2, 3, 4, 0.5]), x = r(1, 4); return Z(`Berechne ${f()} = ${de(a)}${X}² an der Stelle ${X} = ${x}.`, a * x * x, `${de(a)} · ${x}² = ${de(a * x * x)}`, { lab: [`${f('f', x)} =`] }); },
    () => { const d = rz(-5, 5); return Z(`An welcher Stelle hat ${f()} = (${xm(d)})² ihre Nullstelle?`, d, `(${xm(d)})² = 0 für ${X} = ${de(d)}`, { lab: lx }); },
    () => { const c = rz(-5, 5); return W(`Die Normalparabel wird um ${Math.abs(c)} nach ${c > 0 ? 'oben' : 'unten'} verschoben. Welcher Term gehört dazu?`, `${X}² ${c > 0 ? '+' : '−'} ${Math.abs(c)}`, [`(${X} ${c > 0 ? '+' : '−'} ${Math.abs(c)})²`, `(${X} ${c > 0 ? '−' : '+'} ${Math.abs(c)})²`, `${X}² ${c > 0 ? '−' : '+'} ${Math.abs(c)}`], 'Eine Zahl, die zum Funktionswert addiert wird, verschiebt nach oben oder unten.'); },
    () => { const x = rz(-4, 4); return Z(`Gegeben ist ${f()} = −${X}². Berechne ${f('f', de(x))}.`, -x * x, `−(${de(x)})² = ${de(-x * x)}: Erst quadrieren, dann das Minus.`, { lab: [`${f('f', de(x))} =`] }); }
  ], [
    () => { const p = rz(-4, 4), q = rz(-4, 4), c = rz(-4, 4), d = rz(-4, 4); return Z(`Der Punkt (${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt dann auf dem Graphen von <i>g</i>(${X}) = <i>f</i>(${xm(c)}) ${d < 0 ? '−' : '+'} ${Math.abs(d)}?`, [p + c, q + d], `Verschiebung um ${de(c)} in ${X}-Richtung und um ${de(d)} in <i>y</i>-Richtung: (${de(p + c)} | ${de(q + d)})`, { lab: lxy }); },
    () => { const p = rz(-4, 4), q = rz(-4, 4), a = pk([2, 3, -2, 0.5]); return Z(`Der Punkt (${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt auf dem Graphen von <i>g</i>(${X}) = ${de(a)} · <i>f</i>(${X})?`, [p, a * q], `Streckung in <i>y</i>-Richtung: (${de(p)} | ${de(a)} · ${kl(q)}) = (${de(p)} | ${de(a * q)})`, { lab: lxy }); },
    () => { const p = pk([2, 4, 6, -2, -4]), q = rz(-4, 4), b = 2; return Z(`Der Punkt (${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt auf dem Graphen von <i>g</i>(${X}) = <i>f</i>(${b}${X})?`, [p / b, q], `Stauchung in ${X}-Richtung mit Faktor ${fs(1, b)}: (${de(p / b)} | ${de(q)})`, { lab: lxy }); },
    () => { const p = rz(-4, 4), q = rz(-4, 4); return Z(`Der Punkt (${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt auf dem Graphen von <i>g</i>(${X}) = −<i>f</i>(${X})?`, [p, -q], `Spiegelung an der ${X}-Achse: (${de(p)} | ${de(-q)})`, { lab: lxy }); },
    () => { const p = rz(-4, 4), q = rz(-4, 4); return Z(`Der Punkt (${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt auf dem Graphen von <i>g</i>(${X}) = <i>f</i>(−${X})?`, [-p, q], `Spiegelung an der <i>y</i>-Achse: (${de(-p)} | ${de(q)})`, { lab: lxy }); }
  ], [
    () => { const p = rz(-3, 3), q = rz(-3, 3), a = pk([2, 3, -1, -2]), c = rz(-3, 3), d = rz(-3, 3); return Z(`(${de(p)} | ${de(q)}) liegt auf dem Graphen von <i>f</i>. Welcher Punkt liegt auf dem Graphen von <i>g</i>(${X}) = ${de(a)} · <i>f</i>(${xm(c)}) ${d < 0 ? '−' : '+'} ${Math.abs(d)}?`, [p + c, a * q + d], `${X}: ${de(p)} + ${kl(c)} = ${de(p + c)}; <i>y</i>: ${de(a)} · ${kl(q)} + ${kl(d)} = ${de(a * q + d)}`, { lab: lxy }); },
    () => { const d = rz(-3, 3), e = rz(-3, 3), c = rz(-3, 3), k = rz(-3, 3); return Z(`${f()} = (${xm(d)})² ${e < 0 ? '−' : '+'} ${Math.abs(e)}. Der Graph von <i>g</i>(${X}) = <i>f</i>(${xm(c)}) ${k < 0 ? '−' : '+'} ${Math.abs(k)} hat welchen Scheitel?`, [d + c, e + k], `Scheitel von <i>f</i>: (${de(d)} | ${de(e)}), verschoben um ${de(c)} und ${de(k)}: (${de(d + c)} | ${de(e + k)})`, { lab: lxy }); },
    () => { const k = pk([2, 3, 4, -1, -2]), c = rz(-4, 4); return Z(`Für ${X} &lt; 1 gilt ${f()} = ${lin(1, c)}, für ${X} ≥ 1 gilt ${f()} = <i>k</i>${X}². Für welches <i>k</i> ist <i>f</i> an der Stelle 1 stetig?`, 1 + c, `Beide Teile müssen bei ${X} = 1 denselben Wert haben: 1 ${c < 0 ? '−' : '+'} ${Math.abs(c)} = <i>k</i> · 1², also <i>k</i> = ${de(1 + c)}.`, { lab: ['<i>k</i> ='] }); },
    () => { const c = rz(-4, 4), d = rz(-4, 4); return Z(`Bestimme die Asymptoten von ${f()} = ${fs(1, xm(c))} ${d < 0 ? '−' : '+'} ${Math.abs(d)}.`, [c, d], `${fs(1, X)} um ${de(c)} nach rechts und ${de(d)} nach oben verschoben: senkrecht ${X} = ${de(c)}, waagrecht <i>y</i> = ${de(d)}.`, { lab: ['senkrecht: <i>x</i> =', 'waagrecht: <i>y</i> ='] }); },
    () => { const c = r(1, 4), d = rz(-3, 3); return W(`Wie entsteht der Graph von <i>g</i>(${X}) = √(${X} − ${c}) ${d < 0 ? '−' : '+'} ${Math.abs(d)} aus dem Graphen der Wurzelfunktion?`, `um ${c} nach rechts und um ${Math.abs(d)} nach ${d < 0 ? 'unten' : 'oben'}`, [`um ${c} nach links und um ${Math.abs(d)} nach ${d < 0 ? 'unten' : 'oben'}`, `um ${c} nach rechts und um ${Math.abs(d)} nach ${d < 0 ? 'oben' : 'unten'}`, `um ${Math.abs(d)} nach rechts und um ${c} nach ${d < 0 ? 'unten' : 'oben'}`], `${X} − ${c} unter der Wurzel schiebt nach rechts, die Zahl dahinter nach ${d < 0 ? 'unten' : 'oben'}.`); }
  ]]);

  /* ---------- 3 Definitionslücken und Polstellen ---------- */
  st.push([[
    () => { const a = rz(-6, 6), b = rz(-12, 12); return Z(`Löse ${lin(a, b)} = 0.`, -b / a, `${X} = ${fr(-b, a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = r(2, 9); return Z(`Für welche ${X} ist ${X}² − ${a * a} = 0? (kleinere Lösung zuerst)`, [-a, a], `${X}² = ${a * a}, also ${X} = −${a} oder ${X} = ${a}.`, { lab: l12 }); },
    () => { const a = rz(-6, 6); return Z(`Für welche ${X} ist ${quad(1, -a, 0)} = 0? (kleinere Lösung zuerst)`, [Math.min(0, a), Math.max(0, a)], `Ausklammern: ${X}(${xm(a)}) = 0, also ${X} = 0 oder ${X} = ${de(a)}.`, { lab: l12 }); },
    () => { const a = rz(-5, 5), b = r(1, 5), x = r(1, 5); return Z(`Berechne ${fs(lin(1, a), lin(1, b))} für ${X} = ${x}.`, (x + a) / (x + b), `${fs(de(x + a), de(x + b))} = ${fr(x + a, x + b)}`, { lab: ['Wert ='], bruch: 1 }); },
    () => { const a = r(2, 9); return W(`Welcher Term ist gleich ${X}² − ${a * a}?`, `(${X} − ${a})(${X} + ${a})`, [`(${X} − ${a})²`, `(${X} + ${a})²`, `(${X} − ${a * a})(${X} + 1)`], '3. binomische Formel: <i>a</i>² − <i>b</i>² = (<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>).'); }
  ], [
    () => { const a = rz(-6, 6), b = rz(-6, 6); return Z(`Wo hat ${f()} = ${fs(xm(a), xm(b))} ihre Definitionslücke?`, b, `Der Nenner ${xm(b)} wird null für ${X} = ${de(b)}.`, { lab: lx }); },
    () => { let a = rz(-6, 6), b = rz(-6, 6); if (a === b) b = a + 1; return Z(`Wo hat ${f()} = ${fs(xm(a), xm(b))} ihre Nullstelle?`, a, `Der Zähler wird null für ${X} = ${de(a)}, und dort ist der Nenner nicht null.`, { lab: lx }); },
    () => { const a = rz(-8, 8), b = rz(-4, 4), x = b + pk([1, 2, -1, -2, 4]); return Z(`Gegeben ist ${f()} = ${fs(de(a), xm(b))}. Berechne ${f('f', de(x))}.`, a / (x - b), `${fs(de(a), de(x - b))} = ${fr(a, x - b)}`, { lab: [`${f('f', de(x))} =`], bruch: 1 }); },
    () => { let a = rz(-5, 5), c = rz(-5, 5); if (a === c) c = a + 2; return Z(`Wo hat ${f()} = ${fs(lin(1, 1), `(${xm(a)})(${xm(c)})`)} Definitionslücken? (kleinere zuerst)`, [Math.min(a, c), Math.max(a, c)], `Der Nenner wird null für ${X} = ${de(a)} und ${X} = ${de(c)}.`, { lab: l12 }); },
    () => { const a = rz(-5, 5), q = pk([2, 1]); return W(`Hat ${f()} = ${fs(1, q === 2 ? `(${xm(a)})²` : xm(a))} an der Polstelle ${X} = ${de(a)} einen Vorzeichenwechsel?`, q === 2 ? 'nein, ohne Vorzeichenwechsel' : 'ja, mit Vorzeichenwechsel', [q === 2 ? 'ja, mit Vorzeichenwechsel' : 'nein, ohne Vorzeichenwechsel'], q === 2 ? 'Doppelte Nullstelle des Nenners: Das Quadrat ist auf beiden Seiten positiv.' : 'Einfache Nullstelle des Nenners: Das Vorzeichen wechselt.'); }
  ], [
    () => { const b = r(2, 6), a = pk([0, 1, -1, 7, -7].filter(v => Math.abs(v) !== b)); return Z(`Wo hat ${f()} = ${fs(xm(a), `${X}² − ${b * b}`)} Definitionslücken? (kleinere zuerst)`, [-b, b], `${X}² − ${b * b} = (${X} − ${b})(${X} + ${b}) = 0 für ${X} = −${b} und ${X} = ${b}.`, { lab: l12 }); },
    () => { const a = r(2, 6), c = pk([1, 7, 9, -9].filter(v => Math.abs(v) !== a)); return Z(`Bestimme die Nullstellen von ${f()} = ${fs(`${X}² − ${a * a}`, xm(c))}. (kleinere zuerst)`, [-a, a], `Zähler null: ${X} = ±${a}; der Nenner ist dort nicht null.`, { lab: l12 }); },
    () => { const a = pk([2, 4, 6, 8, 10, -2, -4, 3, 5]), b = rz(-5, 5); return Z(`Bestimme die Nullstelle von ${f()} = ${fs(lin(2, -a), xm(b))}.`, a / 2, `2${X} − ${kl(a)} = 0, also ${X} = ${fr(a, 2)}`, { lab: lx, bruch: 1 }); },
    () => { const a = rz(-4, 4); return W(`Welche Definitionsmenge hat ${f()} = ${fs(3, `${X}² + ${a * a + 1}`)}?`, 'ℝ (alle reellen Zahlen)', [`ℝ \\ {${de(a)}}`, `ℝ \\ {−${a * a + 1}}`, 'ℝ \\ {0}'], `${X}² + ${a * a + 1} ist immer positiv, der Nenner wird nie null.`); },
    () => { const b = rz(-5, 5); let a = rz(-5, 5); if (a === b) a = b + 2; return W(`${f()} = ${fs(xm(a), `(${xm(b)})²`)}. Was liegt an der Stelle ${X} = ${de(b)} vor?`, 'eine Polstelle ohne Vorzeichenwechsel', ['eine Polstelle mit Vorzeichenwechsel', 'eine Nullstelle', 'eine waagrechte Asymptote'], 'Der Nenner hat dort eine doppelte Nullstelle, der Zähler ist dort nicht null.'); }
  ]]);

  /* ---------- 4 Asymptoten ---------- */
  st.push([[
    () => { const a = rz(-9, 9), c = r(2, 9); return Z(`Kürze ${fs(de(a * c), de(c * 2))} vollständig.`, a / 2, `${fs(de(a * c), de(2 * c))} = ${fr(a, 2)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const n = r(1, 4); return Z(`Welchen Wert hat ${fs(1, X)} für ${X} = ${pot(10, n)}?`, 10 ** -n, `${fs(1, pot(10, n))} = ${de(10 ** -n)}; je größer ${X}, desto näher an 0.`, { lab: ['Wert ='] }); },
    () => { const e = r(2, 4), a = rz(-5, 5); return Z(`Welchen Grad hat ${poly([a, e], [r(1, 5), 1], [rz(-9, 9), 0])}?`, e, `Die höchste Hochzahl ist ${e}.`, { lab: ['Grad ='] }); },
    () => { const a = rz(-6, 6), b = rz(-9, 9); return Z(`Schreibe ${fs(lin(a, b), X)} als Summe: ${de(a)} + ${fs('<i>c</i>', X)}. Wie groß ist <i>c</i>?`, b, `${fs(lin(a, b), X)} = ${fs(de(a) + X, X)} + ${fs(kl(b), X)} = ${de(a)} + ${fs(kl(b), X)}`, { lab: ['<i>c</i> ='] }); },
    () => { const m = rz(-4, 4), t = rz(-6, 6), x = r(1, 4); return Z(`Die Gerade <i>y</i> = ${lin(m, t)}: Welchen <i>y</i>-Wert hat sie bei ${X} = ${x}?`, m * x + t, `${de(m)} · ${x} ${t < 0 ? '−' : '+'} ${Math.abs(t)} = ${de(m * x + t)}`, { lab: ['<i>y</i> ='] }); }
  ], [
    () => { const a = rz(-6, 6), c = r(2, 6), b = rz(-9, 9), d = rz(-9, 9); return Z(`Welche waagrechte Asymptote hat ${f()} = ${fs(lin(a, b), lin(c, d))}?`, a / c, `Gleicher Grad: Quotient der Leitkoeffizienten, <i>y</i> = ${fr(a, c)}.`, { lab: ['<i>y</i> ='], bruch: 1 }); },
    () => { const a = rz(-6, 6), b = rz(-4, 4), c = rz(-5, 5); return Z(`Welche waagrechte Asymptote hat ${f()} = ${fs(de(a), xm(b))} ${c < 0 ? '−' : '+'} ${Math.abs(c)}?`, c, `${fs(de(a), xm(b))} geht gegen 0, also <i>y</i> = ${de(c)}.`, { lab: ['<i>y</i> ='] }); },
    () => { const a = rz(-6, 6), b = rz(-9, 9); return Z(`Welche waagrechte Asymptote hat ${f()} = ${fs(lin(a, b), quad(1, 0, r(1, 9)))}?`, 0, 'Zählergrad kleiner als Nennergrad: <i>y</i> = 0.', { lab: ['<i>y</i> ='] }); },
    () => { const a = rz(-6, 6), b = rz(-5, 5); return Z(`Welche senkrechte Asymptote hat ${f()} = ${fs(de(a), lin(1, b))}?`, -b, `Nenner null für ${X} = ${de(-b)}.`, { lab: ['<i>x</i> ='] }); },
    () => { const a = rz(-6, 6), c = r(2, 5); return Z(`Welche waagrechte Asymptote hat ${f()} = ${fs(quad(a, r(1, 5), rz(-5, 5)), quad(c, 0, r(1, 9)))}?`, a / c, `Gleicher Grad 2: <i>y</i> = ${fr(a, c)}.`, { lab: ['<i>y</i> ='], bruch: 1 }); }
  ], [
    () => { const m = rz(-3, 3), t = rz(-5, 5), k = rz(-6, 6), d = rz(-4, 4); return Z(`${f()} = ${lin(m, t)} + ${fs(de(k), xm(d))}. Gib die schräge Asymptote <i>y</i> = <i>m</i>${X} + <i>t</i> an.`, [m, t], `${fs(de(k), xm(d))} geht gegen 0, es bleibt <i>y</i> = ${lin(m, t)}.`, { lab: ['<i>m</i> =', '<i>t</i> ='] }); },
    () => { const a = rz(-4, 4), b = rz(-6, 6), c = rz(-9, 9); return Z(`${f()} = ${fs(quad(a, b, c), X)}. Gib die schräge Asymptote <i>y</i> = <i>m</i>${X} + <i>t</i> an.`, [a, b], `Gliedweise teilen: ${lin(a, b)} + ${fs(kl(c), X)}, also <i>y</i> = ${lin(a, b)}.`, { lab: ['<i>m</i> =', '<i>t</i> ='] }); },
    () => { const e = pk([3, 4]); return W(`Der Zähler von <i>f</i> hat Grad ${e}, der Nenner Grad 1. Welche Asymptote hat <i>f</i> für ${X} → ∞?`, 'keine Gerade als Asymptote', ['eine waagrechte Asymptote', 'eine schräge Asymptote', '<i>y</i> = 0'], `Zählergrad ${e} ist um mehr als 1 größer als der Nennergrad: Der Graph wächst stärker als jede Gerade.`); },
    () => { const c = rz(-4, 4), d = rz(-4, 4); return Z(`Die Asymptoten von ${f()} = ${fs(1, xm(c))} ${d < 0 ? '−' : '+'} ${Math.abs(d)} schneiden sich in einem Punkt. Gib ihn an.`, [c, d], `senkrecht ${X} = ${de(c)}, waagrecht <i>y</i> = ${de(d)}: Schnittpunkt (${de(c)} | ${de(d)})`, { lab: lxy }); },
    () => { const a = r(1, 4), b = rz(-4, 4); return W(`Welche Funktion hat die waagrechte Asymptote <i>y</i> = ${a}?`, `${fs(lin(a, b), lin(1, 1))}`, [`${fs(lin(1, b), lin(a, 1))}`, `${fs(quad(a, 0, 1), lin(1, 1))}`, `${fs(de(a), lin(1, 1))}`], `Gleicher Grad, Leitkoeffizienten ${a} und 1: <i>y</i> = ${a}.`); }
  ]]);

  /* ---------- 5 Bedingte Wahrscheinlichkeit ---------- */
  const vf = () => { const ab = r(4, 20), anb = r(3, 20), nab = r(3, 20), nanb = r(5, 30); return { ab, anb, nab, nanb, a: ab + anb, b: ab + nab, n: ab + anb + nab + nanb }; };
  const vt = v => tab([['', ['<i>B</i>', '<i>B̄</i>', 'Summe']], ['<i>A</i>', [v.ab, v.anb, v.a]], ['<i>Ā</i>', [v.nab, v.nanb, v.nab + v.nanb]], ['Summe', [v.b, v.anb + v.nanb, v.n]]]);
  st.push([[
    () => { const n = pk([20, 25, 40, 50]), k = r(2, n / 2); return Z(`Von ${n} Losen gewinnen ${k}. Wie groß ist die Wahrscheinlichkeit für einen Gewinn?`, k / n, `${glk(k, n)}`, { lab: [P], bruch: 1, tol: .002 }); },
    () => { const p = pk([10, 20, 25, 40, 50]), G = pk([200, 300, 400, 800]); return Z(`Wie viel sind ${p} % von ${G}?`, p * G / 100, `${fs(p, 100)} · ${G} = ${de(p * G / 100)}`, { lab: ['Ergebnis ='] }); },
    () => { const [a, b] = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), [c, d] = pk([[1, 2], [1, 5], [2, 5], [3, 5]]); return Z(`Ein Pfad im Baumdiagramm hat die Wahrscheinlichkeiten ${fs(a, b)} und ${fs(c, d)}. Wie groß ist die Pfadwahrscheinlichkeit?`, a * c / (b * d), `${fs(a, b)} · ${fs(c, d)} = ${fr(a * c, b * d)}`, { lab: [P], bruch: 1, tol: .002 }); },
    () => { const z = r(2, 9), n = z * r(2, 5); return Z(`Kürze ${fs(z, n)} vollständig.`, z / n, `${glk(z, n)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const p = pk([0.1, 0.2, 0.25, 0.3, 0.35, 0.4]); return Z(`<i>P</i>(<i>A</i>) = ${de(p)}. Wie groß ist <i>P</i>(<i>Ā</i>)?`, 1 - p, `1 − ${de(p)} = ${de(1 - p)}`, { lab: ['<i>P</i>(<i>Ā</i>) ='] }); }
  ], [
    () => { const v = vf(); return Z(`Bestimme ${PA('<i>A</i>', '<i>B</i>')} aus der Vierfeldertafel (Anzahlen).${vt(v)}`, v.ab / v.a, `${glk(v.ab, v.a)}: nur die Zeile <i>A</i> zählt.`, { lab: [PA('<i>A</i>', '<i>B</i>') + ' ='], bruch: 1, tol: .002 }); },
    () => { const v = vf(); return Z(`Bestimme ${PA('<i>B</i>', '<i>A</i>')} aus der Vierfeldertafel.${vt(v)}`, v.ab / v.b, `${glk(v.ab, v.b)}: nur die Spalte <i>B</i> zählt.`, { lab: [PA('<i>B</i>', '<i>A</i>') + ' ='], bruch: 1, tol: .002 }); },
    () => { const v = vf(); return Z(`Bestimme <i>P</i>(<i>A</i> ∩ <i>B</i>) aus der Vierfeldertafel.${vt(v)}`, v.ab / v.n, `${glk(v.ab, v.n)}: Bezug ist die Gesamtzahl.`, { lab: ['<i>P</i>(<i>A</i> ∩ <i>B</i>) ='], bruch: 1, tol: .002 }); },
    () => { const pa = pk([0.2, 0.4, 0.5, 0.6]), pb = pk([0.1, 0.3, 0.5, 0.8]); return Z(`<i>P</i>(<i>A</i>) = ${de(pa)} und ${PA('<i>A</i>', '<i>B</i>')} = ${de(pb)}. Berechne <i>P</i>(<i>A</i> ∩ <i>B</i>).`, pa * pb, `${de(pa)} · ${de(pb)} = ${de(pa * pb)}`, { lab: ['<i>P</i>(<i>A</i> ∩ <i>B</i>) ='] }); },
    () => { const pab = pk([0.06, 0.12, 0.1, 0.15, 0.2]), pa = pk([0.3, 0.4, 0.5]); return Z(`<i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(pab)} und <i>P</i>(<i>A</i>) = ${de(pa)}. Berechne ${PA('<i>A</i>', '<i>B</i>')}.`, pab / pa, `${fs(de(pab), de(pa))} = ${de(Math.round(pab / pa * 1e4) / 1e4)}`, { lab: [PA('<i>A</i>', '<i>B</i>') + ' ='], tol: .002, bruch: 1 }); }
  ], [
    () => { const N = 1000, k = pk([10, 20, 50]), se = pk([0.9, 0.95]), fp = pk([0.05, 0.1]), rp = Math.round(k * se), fpz = Math.round((N - k) * fp); return Z(`Von ${N} Personen sind ${k} krank. Der Test erkennt ${de(se * 100)} % der Kranken und schlägt bei ${de(fp * 100)} % der Gesunden fälschlich an. Wie viele positive Tests gibt es insgesamt?`, rp + fpz, `${rp} richtig positiv + ${fpz} falsch positiv = ${rp + fpz}`, { lab: ['Anzahl ='] }); },
    () => { const k = pk([10, 20, 50]), se = .9, fp = .1, rp = Math.round(k * se), fpz = Math.round((1000 - k) * fp); return Z(`1000 Personen, ${k} davon krank. Der Test erkennt 90 % der Kranken und schlägt bei 10 % der Gesunden an. Wie groß ist die Wahrscheinlichkeit, bei positivem Test wirklich krank zu sein?`, rp / (rp + fpz), `${fs(rp, rp + fpz)} = ${de(Math.round(rp / (rp + fpz) * 1000) / 1000)}`, { lab: [P], bruch: 1, tol: .003 }); },
    () => { const v = vf(); return Z(`Bestimme ${PA('<i>Ā</i>', '<i>B̄</i>')} aus der Vierfeldertafel.${vt(v)}`, v.nanb / (v.nab + v.nanb), `${glk(v.nanb, v.nab + v.nanb)}`, { lab: [PA('<i>Ā</i>', '<i>B̄</i>') + ' ='], bruch: 1, tol: .002 }); },
    () => W(`Was beschreibt ${PA('<i>K</i>', '<i>T</i>')}, wenn <i>K</i> = „krank“ und <i>T</i> = „Test positiv“?`, 'die Wahrscheinlichkeit, dass der Test bei einer kranken Person anschlägt', ['die Wahrscheinlichkeit, bei positivem Test krank zu sein', 'die Wahrscheinlichkeit, krank zu sein und positiv getestet', 'die Wahrscheinlichkeit, gesund zu sein'], 'Die Bedingung steht unten: Man schaut nur auf die Kranken.'),
    () => { const pa = pk([0.2, 0.4, 0.5]), p1 = pk([0.5, 0.8, 0.9]), p2 = pk([0.1, 0.2, 0.3]); const pb = pa * p1 + (1 - pa) * p2; return Z(`<i>P</i>(<i>A</i>) = ${de(pa)}, ${PA('<i>A</i>', '<i>B</i>')} = ${de(p1)}, ${PA('<i>Ā</i>', '<i>B</i>')} = ${de(p2)}. Berechne <i>P</i>(<i>B</i>).`, pb, `${de(pa)} · ${de(p1)} + ${de(1 - pa)} · ${de(p2)} = ${de(Math.round(pb * 1e4) / 1e4)}`, { lab: ['<i>P</i>(<i>B</i>) ='] }); }
  ]]);

  /* ---------- 6 Unabhängigkeit und Daten ---------- */
  st.push([[
    () => { const a = pk([0.2, 0.3, 0.5, 0.4]), b = pk([0.5, 0.6, 0.1, 0.25]); return Z(`Berechne ${de(a)} · ${de(b)}.`, a * b, `${de(a * b)}`, { lab: ['Ergebnis ='] }); },
    () => { const [z, n] = pk([[1, 6], [1, 2], [1, 3]]); return Z(`Ein Würfel wird zweimal geworfen. Wie groß ist die Wahrscheinlichkeit für zweimal eine Sechs?`, 1 / 36, `${fs(1, 6)} · ${fs(1, 6)} = ${fs(1, 36)}`, { lab: [P], bruch: 1, tol: .002 }); },
    () => { const w = Array.from({ length: 5 }, () => r(2, 12)); return Z(`Bestimme das arithmetische Mittel von ${w.join('; ')}.`, w.reduce((a, b) => a + b) / 5, `${fs(w.reduce((a, b) => a + b), 5)} = ${de(w.reduce((a, b) => a + b) / 5)}`, { lab: ['Mittel ='] }); },
    () => { const p = pk([10, 20, 30, 40]), n = pk([50, 200, 300]); return Z(`${p} % von ${n} Befragten antworten mit Ja. Wie viele sind das?`, p * n / 100, `${fs(p, 100)} · ${n} = ${p * n / 100}`, { lab: ['Anzahl ='] }); },
    () => { const p = pk([0.2, 0.25, 0.3, 0.5]); return Z(`Eine Münze zeigt „Zahl“ mit Wahrscheinlichkeit ${de(p)}. Sie wird zweimal geworfen. Wie groß ist <i>P</i>(zweimal Zahl)?`, p * p, `${de(p)}² = ${de(p * p)}`, { lab: [P] }); }
  ], [
    () => { const pa = pk([0.2, 0.4, 0.5]), pb = pk([0.3, 0.5, 0.6]), un = r(0, 1), pab = un ? pa * pb : pa * pb + pk([0.05, 0.1]); return JN(`<i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}, <i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(Math.round(pab * 100) / 100)}. Sind <i>A</i> und <i>B</i> unabhängig?`, !!un, `${de(pa)} · ${de(pb)} = ${de(pa * pb)}; ${un ? 'gleich, also unabhängig' : 'nicht gleich, also abhängig'}.`); },
    () => { const pa = pk([0.2, 0.4, 0.5, 0.7]), pb = pk([0.3, 0.5, 0.6]); return Z(`<i>A</i> und <i>B</i> sind unabhängig, <i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}. Berechne <i>P</i>(<i>A</i> ∩ <i>B</i>).`, pa * pb, `Produkt: ${de(pa * pb)}`, { lab: ['<i>P</i>(<i>A</i> ∩ <i>B</i>) ='] }); },
    () => { const pb = pk([0.2, 0.35, 0.5, 0.6]); return Z(`<i>A</i> und <i>B</i> sind unabhängig, <i>P</i>(<i>B</i>) = ${de(pb)}. Wie groß ist ${PA('<i>A</i>', '<i>B</i>')}?`, pb, `Unabhängig heißt: Die Bedingung ändert nichts, ${PA('<i>A</i>', '<i>B</i>')} = <i>P</i>(<i>B</i>) = ${de(pb)}.`, { lab: [PA('<i>A</i>', '<i>B</i>') + ' ='] }); },
    () => W('Im Sommer werden mehr Eis und mehr Sonnencreme verkauft. Was folgt daraus?', 'Beides hängt vom Wetter ab, nicht voneinander.', ['Eis essen führt zum Kauf von Sonnencreme.', 'Sonnencreme macht Lust auf Eis.', 'Die Zahlen sind zufällig gleich.'], 'Korrelation ist keine Kausalität: Eine gemeinsame Ursache erklärt den Zusammenhang.'),
    () => { const n = pk([100, 200, 400]), a = n * pk([0.2, 0.25, 0.5]), b = n * pk([0.4, 0.5]); return Z(`Von ${n} Personen haben ${a} das Merkmal <i>A</i> und ${b} das Merkmal <i>B</i>. Wie viele müssten beides haben, wenn <i>A</i> und <i>B</i> unabhängig sind?`, a * b / n, `${n} · ${fs(a, n)} · ${fs(b, n)} = ${de(a * b / n)}`, { lab: ['Anzahl ='] }); }
  ], [
    () => { const pa = pk([0.2, 0.4, 0.5]), pb = pk([0.3, 0.5]); const pab = pa * pb; return Z(`<i>A</i> und <i>B</i> sind unabhängig mit <i>P</i>(<i>A</i>) = ${de(pa)} und <i>P</i>(<i>B</i>) = ${de(pb)}. Berechne <i>P</i>(<i>A</i> ∪ <i>B</i>).`, pa + pb - pab, `${de(pa)} + ${de(pb)} − ${de(pab)} = ${de(pa + pb - pab)}`, { lab: ['<i>P</i>(<i>A</i> ∪ <i>B</i>) ='] }); },
    () => { const pa = pk([0.2, 0.4, 0.5]), pb = pk([0.3, 0.5, 0.6]); return Z(`<i>A</i> und <i>B</i> sind unabhängig mit <i>P</i>(<i>A</i>) = ${de(pa)}, <i>P</i>(<i>B</i>) = ${de(pb)}. Berechne <i>P</i>(<i>Ā</i> ∩ <i>B̄</i>).`, (1 - pa) * (1 - pb), `Auch die Gegenereignisse sind unabhängig: ${de(1 - pa)} · ${de(1 - pb)} = ${de((1 - pa) * (1 - pb))}`, { lab: ['<i>P</i>(<i>Ā</i> ∩ <i>B̄</i>) ='] }); },
    () => { const pa = pk([0.4, 0.5, 0.8]), pab = pk([0.1, 0.2]); return Z(`<i>P</i>(<i>A</i>) = ${de(pa)} und <i>P</i>(<i>A</i> ∩ <i>B</i>) = ${de(pab)}. Wie groß muss <i>P</i>(<i>B</i>) sein, damit <i>A</i> und <i>B</i> unabhängig sind?`, pab / pa, `<i>P</i>(<i>B</i>) = ${fs(de(pab), de(pa))} = ${de(pab / pa)}`, { lab: ['<i>P</i>(<i>B</i>) ='], bruch: 1 }); },
    () => { const v = { ab: 12, anb: 18, nab: 28, nanb: 42 }; const k = pk([1, 2]); const w = { ab: v.ab * k, anb: v.anb * k, nab: v.nab * k, nanb: v.nanb * k }; w.a = w.ab + w.anb; w.b = w.ab + w.nab; w.n = w.a + w.nab + w.nanb; return JN(`Sind <i>A</i> und <i>B</i> in dieser Vierfeldertafel unabhängig?${vt(w)}`, true, `${PA('<i>A</i>', '<i>B</i>')} = ${fr(w.ab, w.a)} = ${de(w.ab / w.a)} und <i>P</i>(<i>B</i>) = ${fr(w.b, w.n)} = ${de(w.b / w.n)}: gleich, also unabhängig.`); },
    () => W('Eine Umfrage im Fitnessstudio ergibt: 80 % treiben gern Sport. Was ist das Problem?', 'Die Stichprobe ist nicht repräsentativ.', ['Die Stichprobe ist zu groß.', 'Prozentangaben sind bei Umfragen unzulässig.', 'Es gibt kein Problem.'], 'Wer im Fitnessstudio befragt wird, treibt meist gern Sport: Die Auswahl verzerrt das Ergebnis.')
  ]]);

  /* ---------- 7 Von der Sekante zur Tangente ---------- */
  st.push([[
    () => { const x1 = r(-3, 2), y1 = rz(-5, 5), dx = r(1, 4), m = rz(-3, 3); return Z(`Eine Gerade geht durch (${de(x1)} | ${de(y1)}) und (${de(x1 + dx)} | ${de(y1 + m * dx)}). Wie groß ist ihre Steigung?`, m, `${fs(de(m * dx), de(dx))} = ${de(m)}`, { lab: ['<i>m</i> ='] }); },
    () => { const x = rz(-5, 5); return Z(`Berechne ${f()} = ${X}² für ${X} = ${de(x)}.`, x * x, `${kl(x)}² = ${x * x}`, { lab: [`${f('f', de(x))} =`] }); },
    () => { const s = pk([100, 150, 240, 300]), t = pk([2, 3, 4, 5]); return Z(`Ein Zug fährt ${s} km in ${t} Stunden. Wie groß ist seine Durchschnittsgeschwindigkeit?`, s / t, `${fs(s + ' km', t + ' h')} = ${de(s / t)} km/h`, { u: 'km/h' }); },
    () => { const dy = rz(-8, 8), dx = r(1, 4); return Z(`Steigungsdreieck: ${de(dx)} nach rechts, ${de(dy)} nach oben. Wie groß ist die Steigung?`, dy / dx, `${glk(dy, dx)}`, { lab: ['<i>m</i> ='], bruch: 1 }); },
    () => { const x = r(1, 4); return Z(`Berechne ${f()} = ${X}³ für ${X} = ${x}.`, x ** 3, `${x}³ = ${x ** 3}`, { lab: [`${f('f', x)} =`] }); }
  ], [
    () => { const a = r(-3, 2), b = a + r(1, 3); return Z(`Bestimme die mittlere Änderungsrate von ${f()} = ${X}² auf [${de(a)}; ${de(b)}].`, a + b, `${fs(`${f('f', de(b))} − ${f('f', de(a))}`, `${de(b)} − ${kl(a)}`)} = ${fs(de(b * b - a * a), de(b - a))} = ${de(a + b)}`, { lab: ['Änderungsrate ='] }); },
    () => { const m = rz(-4, 4), t = rz(-5, 5), a = r(-3, 1), b = a + r(1, 4); return Z(`Bestimme die mittlere Änderungsrate von ${f()} = ${lin(m, t)} auf [${de(a)}; ${de(b)}].`, m, `Bei einer Geraden ist sie überall gleich der Steigung: ${de(m)}.`, { lab: ['Änderungsrate ='] }); },
    () => { const a = r(1, 4); return Z(`Bestimme die mittlere Änderungsrate von ${f()} = ${X}³ auf [0; ${a}].`, a * a, `${fs(a ** 3 + ' − 0', a + ' − 0')} = ${de(a * a)}`, { lab: ['Änderungsrate ='] }); },
    () => { const c = pk([2, 4, 5]), a = r(1, 3), b = a + r(1, 3); return Z(`Ein Körper legt in <i>t</i> Sekunden <i>s</i>(<i>t</i>) = ${c}<i>t</i>² Meter zurück. Wie groß ist seine mittlere Geschwindigkeit zwischen <i>t</i> = ${a} und <i>t</i> = ${b}?`, c * (a + b), `${fs(`${c * b * b} − ${c * a * a}`, `${b} − ${a}`)} = ${de(c * (a + b))} m/s`, { u: 'm/s' }); },
    () => W('Was gibt die Steigung der Sekante durch zwei Punkte eines Graphen an?', 'die mittlere Änderungsrate zwischen den beiden Stellen', ['die momentane Änderungsrate an der ersten Stelle', 'den Funktionswert in der Mitte', 'die Nullstelle des Graphen'], 'Die Sekante verbindet zwei Punkte: Ihre Steigung ist der Differenzenquotient.')
  ], [
    () => { const h = pk([1, 0.5, 0.1, 0.01, 2]); return Z(`Der Differenzenquotient von ${f()} = ${X}² an der Stelle 1 ist ${fs(`<i>f</i>(1 + <i>h</i>) − <i>f</i>(1)`, '<i>h</i>')} = 2 + <i>h</i>. Welchen Wert hat er für <i>h</i> = ${de(h)}?`, 2 + h, `2 + ${de(h)} = ${de(2 + h)}`, { lab: ['Wert ='] }); },
    () => { const x0 = rz(-4, 4); return Z(`Bestimme mit dem Grenzwert des Differenzenquotienten die momentane Änderungsrate von ${f()} = ${X}² an der Stelle ${de(x0)}.`, 2 * x0, `${fs(`(${de(x0)} + <i>h</i>)² − ${kl(x0)}²`, '<i>h</i>')} = ${de(2 * x0)} + <i>h</i> → ${de(2 * x0)}`, { lab: ['Änderungsrate ='] }); },
    () => { const c = rz(-3, 3), x0 = rz(-3, 3); return Z(`Bestimme die momentane Änderungsrate von ${f()} = ${quad(c, 0, 0)} an der Stelle ${de(x0)}.`, 2 * c * x0, `${de(c)} · 2 · ${kl(x0)} = ${de(2 * c * x0)}`, { lab: ['Änderungsrate ='] }); },
    () => { const c = pk([2, 5]), t0 = r(1, 4); return Z(`<i>s</i>(<i>t</i>) = ${c}<i>t</i>² (in Metern). Wie groß ist die Momentangeschwindigkeit zur Zeit <i>t</i> = ${t0} s?`, 2 * c * t0, `Grenzwert des Differenzenquotienten: 2 · ${c} · ${t0} = ${2 * c * t0} m/s`, { u: 'm/s' }); },
    () => W('Was passiert mit der Sekante, wenn <i>h</i> gegen 0 geht?', 'Sie nähert sich der Tangente.', ['Sie wird zur Senkrechten.', 'Sie verschwindet.', 'Sie wird zur x-Achse.'], 'Der zweite Punkt wandert zum ersten: Aus der Sekante wird die Tangente.')
  ]]);

  /* ---------- 8 Die Ableitung berechnen ---------- */
  st.push([[
    () => { const a = rz(-5, 5); return Z(`Multipliziere aus: (${de(a)} + <i>h</i>)² = ${a * a} + <i>k</i> · <i>h</i> + <i>h</i>². Wie groß ist <i>k</i>?`, 2 * a, `1. binomische Formel: 2 · ${kl(a)} = ${de(2 * a)}`, { lab: ['<i>k</i> ='] }); },
    () => { const a = rz(-6, 6), b = rz(-6, 6); return Z(`Kürze <i>h</i>: ${fs(`${de(a)}<i>h</i> ${b < 0 ? '−' : '+'} ${Math.abs(b)}<i>h</i>²`, '<i>h</i>')} = ${de(a)} + <i>c</i> · <i>h</i>. Wie groß ist <i>c</i>?`, b, `Ausklammern und kürzen: ${de(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}<i>h</i>`, { lab: ['<i>c</i> ='] }); },
    () => { const a = rz(-6, 6); return Z(`Welchen Wert hat ${de(a)} + 3<i>h</i> für <i>h</i> → 0?`, a, `3<i>h</i> geht gegen 0, es bleibt ${de(a)}.`, { lab: ['Grenzwert ='] }); },
    () => { const a = rz(-4, 4); return Z(`Berechne (${de(a)})² und gib das Ergebnis an.`, a * a, `${a * a}`, { lab: ['Ergebnis ='] }); },
    () => { const c = r(2, 5), a = rz(-4, 4); return Z(`Multipliziere aus: ${c}(${de(a)} + <i>h</i>)² = ${c * a * a} + <i>k</i>·<i>h</i> + ${c}<i>h</i>². Wie groß ist <i>k</i>?`, 2 * c * a, `${c} · 2 · ${kl(a)} = ${de(2 * c * a)}`, { lab: ['<i>k</i> ='] }); }
  ], [
    () => { const x0 = rz(-5, 5); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${X}².`, 2 * x0, `${ab()} = 2${X}, also ${ab('f', de(x0))} = ${de(2 * x0)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const c = rz(-9, 9), x0 = rz(-4, 4); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${quad(1, 0, c)}.`, 2 * x0, `Die Konstante fällt weg: ${ab()} = 2${X}, ${ab('f', de(x0))} = ${de(2 * x0)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const x0 = rz(-4, 4); return Z(`(${kl(x0)} + <i>h</i>)² − ${kl(x0)}² = <i>k</i> · <i>h</i> + <i>h</i>². Wie groß ist <i>k</i>?`, 2 * x0, `Ausmultiplizieren: ${de(2 * x0)}<i>h</i> + <i>h</i>²`, { lab: ['<i>k</i> ='] }); },
    () => { const c = r(2, 4), x0 = rz(-3, 3); return Z(`Bestimme mit der <i>h</i>-Methode ${ab('f', de(x0))} für ${f()} = ${c}${X}².`, 2 * c * x0, `${fs(`${c}(${kl(x0)} + <i>h</i>)² − ${c}·${kl(x0)}²`, '<i>h</i>')} = ${de(2 * c * x0)} + ${c}<i>h</i> → ${de(2 * c * x0)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const m = rz(-5, 5), t = rz(-9, 9), x0 = rz(-4, 4); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${lin(m, t)}.`, m, `Eine Gerade hat überall die Steigung ${de(m)}.`, { lab: [`${ab('f', de(x0))} =`] }); }
  ], [
    () => { const x0 = rz(-3, 3); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${X}³.`, 3 * x0 * x0, `${ab()} = 3${X}², also 3 · ${kl(x0)}² = ${3 * x0 * x0}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const h = pk([0.1, 0.01, 0.5]), x0 = r(1, 3); return Z(`Berechne den Differenzenquotienten ${fs(`<i>f</i>(${x0} + <i>h</i>) − <i>f</i>(${x0})`, '<i>h</i>')} von ${f()} = ${X}² für <i>h</i> = ${de(h)}.`, 2 * x0 + h, `= ${2 * x0} + <i>h</i> = ${de(2 * x0 + h)}`, { lab: ['Wert ='] }); },
    () => { const x0 = rz(-3, 3), b = rz(-5, 5); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${quad(1, b, rz(-5, 5))}.`, 2 * x0 + b, `${ab()} = 2${X} ${b < 0 ? '−' : '+'} ${Math.abs(b)}, an der Stelle ${de(x0)}: ${de(2 * x0 + b)}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const k = rz(-8, 8); return Z(`An welcher Stelle hat ${f()} = ${X}² die Steigung ${de(2 * k)}?`, k, `2${X} = ${de(2 * k)}, also ${X} = ${de(k)}`, { lab: lx }); },
    () => W(`Warum kann man im Differenzenquotienten nicht einfach <i>h</i> = 0 einsetzen?`, 'Man würde durch null teilen.', ['Dann wird das Ergebnis immer 0.', 'Dann wird die Sekante zu lang.', 'Weil <i>h</i> immer 1 sein muss.'], `${fs('<i>f</i>(<i>x</i> + <i>h</i>) − <i>f</i>(<i>x</i>)', '<i>h</i>')} hätte den Nenner 0; deshalb erst kürzen, dann <i>h</i> → 0.`)
  ]]);

  /* ---------- 9 Ableitungsfunktion und Regeln ---------- */
  const abl = cs => cs.map(([c, e]) => [c * e, e - 1]).filter(([c, e]) => e >= 0 && c);
  const wert = (cs, x) => cs.reduce((s, [c, e]) => s + c * x ** e, 0);
  st.push([[
    () => { const a = r(2, 5), b = r(2, 4); return Z(`Schreibe ${pot(X, a)} · ${pot(X, b)} als eine Potenz ${pot(X, '<i>n</i>')}. Wie groß ist <i>n</i>?`, a + b, `Hochzahlen addieren: ${a} + ${b} = ${a + b}`, { lab: ['<i>n</i> ='] }); },
    () => { const x = pk([-3, -2, 2, 3]), e = r(2, 4); return Z(`Berechne ${kl(x)}<sup>${e}</sup>.`, x ** e, `${de(x ** e)}`, { lab: ['Ergebnis ='] }); },
    () => { const c = rz(-6, 6), e = r(2, 5); return Z(`Welchen Koeffizienten hat ${pot(X, e)} in ${poly([c, e], [r(1, 5), 1])}?`, c, `Die Zahl vor ${pot(X, e)} ist ${de(c)}.`, { lab: ['Koeffizient ='] }); },
    () => { const a = rz(-5, 5), e = r(2, 4), x = pk([-2, 2]); return Z(`Berechne ${de(a)} · ${kl(x)}<sup>${e}</sup>.`, a * x ** e, `${de(a)} · ${de(x ** e)} = ${de(a * x ** e)}`, { lab: ['Ergebnis ='] }); },
    () => { const m = rz(-5, 5); return Z(`Welche Steigung hat die Gerade <i>y</i> = ${lin(m, rz(-6, 6))}?`, m, `Die Zahl vor ${X}: ${de(m)}`, { lab: ['<i>m</i> ='] }); }
  ], [
    () => { const a = rz(-5, 5), n = r(2, 5), x0 = rz(-2, 2); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${poly([a, n])}.`, a * n * x0 ** (n - 1), `${ab()} = ${poly([a * n, n - 1])}, an der Stelle ${de(x0)}: ${de(a * n * x0 ** (n - 1))}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const cs = [[rz(-3, 3), 3], [rz(-4, 4), 2], [rz(-6, 6), 1], [rz(-9, 9), 0]], x0 = rz(-2, 2), d = abl(cs); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${poly(...cs)}.`, wert(d, x0), `${ab()} = ${poly(...d)}, also ${ab('f', de(x0))} = ${de(wert(d, x0))}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const a = rz(-5, 5), n = r(2, 6); return Z(`${f()} = ${poly([a, n])}. Die Ableitung ist ${ab()} = <i>c</i> · ${pot(X, n - 1 === 1 ? '' : n - 1).replace('<sup></sup>', '')}. Wie groß ist <i>c</i>?`, a * n, `Potenzregel und Faktorregel: ${de(a)} · ${n} = ${de(a * n)}`, { lab: ['<i>c</i> ='] }); },
    () => { const c = rz(-9, 9); return Z(`Welche Ableitung hat die konstante Funktion ${f()} = ${de(c)} an der Stelle ${X} = ${r(1, 5)}?`, 0, 'Konstante Funktionen haben überall die Steigung 0.', { lab: ['Ableitung ='] }); },
    () => { const a = rz(-3, 3), b = rz(-5, 5); return W(`Welche Ableitungsfunktion gehört zu ${f()} = ${poly([a, 3], [b, 1])}?`, `${ab()} = ${poly([3 * a, 2], [b, 0])}`, [`${ab()} = ${poly([a, 2], [b, 0])}`, `${ab()} = ${poly([3 * a, 2], [b, 1])}`, `${ab()} = ${poly([3 * a, 3], [b, 0])}`], 'Potenzregel: Hochzahl nach vorn, Hochzahl um 1 kleiner; die Summe wird gliedweise abgeleitet.'); }
  ], [
    () => { const a = rz(-3, 3), b = rz(-6, 6); const k = b + 2 * a * r(-3, 3); return Z(`An welcher Stelle hat ${f()} = ${quad(a, b, rz(-5, 5))} die Steigung ${de(k)}?`, (k - b) / (2 * a), `${ab()} = ${lin(2 * a, b)} = ${de(k)} ⇒ ${X} = ${fr(k - b, 2 * a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = r(1, 3); return Z(`An welchen Stellen hat ${f()} = ${X}³ die Steigung ${3 * a * a}? (kleinere zuerst)`, [-a, a], `3${X}² = ${3 * a * a} ⇒ ${X}² = ${a * a} ⇒ ${X} = ±${a}`, { lab: l12 }); },
    () => { const cs = [[rz(-2, 2), 4], [rz(-3, 3), 2], [rz(-5, 5), 0]], d = abl(cs), x0 = rz(-2, 2); return Z(`Bestimme ${ab('f', de(x0))} für ${f()} = ${poly(...cs)}.`, wert(d, x0), `${ab()} = ${poly(...d)}, ${ab('f', de(x0))} = ${de(wert(d, x0))}`, { lab: [`${ab('f', de(x0))} =`] }); },
    () => { const c = pk([2, 3, 5]), t0 = r(1, 4); return Z(`Ein Ball fällt <i>s</i>(<i>t</i>) = ${c}<i>t</i>² Meter in <i>t</i> Sekunden. Wie schnell ist er nach ${t0} s?`, 2 * c * t0, `<i>v</i> = <i>s</i> ′(<i>t</i>) = ${2 * c}<i>t</i>, <i>v</i>(${t0}) = ${2 * c * t0} m/s`, { u: 'm/s' }); },
    () => W('Die Funktion |<i>x</i>| hat an der Stelle 0 …', '… keine Ableitung, weil der Graph dort einen Knick hat.', ['… die Ableitung 0.', '… die Ableitung 1.', '… die Ableitung −1.'], 'Von links ist die Steigung −1, von rechts 1: Es gibt keine eindeutige Tangente.')
  ]]);

  /* ---------- 10 Tangente, Winkel, Geschwindigkeit ---------- */
  st.push([[
    () => { const m = rz(-4, 4), x = rz(-3, 3), y = rz(-5, 5); return Z(`Eine Gerade mit Steigung ${de(m)} geht durch (${de(x)} | ${de(y)}). Bestimme den <i>y</i>-Achsenabschnitt <i>t</i>.`, y - m * x, `${de(y)} = ${de(m)} · ${kl(x)} + <i>t</i> ⇒ <i>t</i> = ${de(y - m * x)}`, { lab: ['<i>t</i> ='] }); },
    () => W('Welche Steigung hat eine Gerade, die unter 45° gegen die x-Achse ansteigt?', '1', ['45', '0,5', '2'], 'tan 45° = 1.'),
    () => { const m = rz(-4, 4), t = rz(-6, 6); return Z(`Wo schneidet die Gerade <i>y</i> = ${lin(m, t)} die <i>y</i>-Achse? Gib den <i>y</i>-Wert an.`, t, `bei <i>y</i> = ${de(t)}`, { lab: ['<i>y</i> ='] }); },
    () => { const x0 = rz(-4, 4); return Z(`Welchen Funktionswert hat ${f()} = ${X}² bei ${X} = ${de(x0)}?`, x0 * x0, `${kl(x0)}² = ${x0 * x0}`, { lab: [`${f('f', de(x0))} =`] }); },
    () => { const s = pk([20, 30, 50]), t = pk([2, 4, 5]); return Z(`Ein Radfahrer fährt ${s * t} m in ${t * 10} s gleichmäßig. Wie schnell ist er?`, s * t / (t * 10), `${fs(s * t + ' m', t * 10 + ' s')} = ${de(s / 10)} m/s`, { u: 'm/s' }); }
  ], [
    () => { const x0 = rz(-4, 4); return Z(`Welche Steigung hat die Tangente an ${f()} = ${X}² im Punkt (${de(x0)} | ${x0 * x0})?`, 2 * x0, `${ab('f', de(x0))} = 2 · ${kl(x0)} = ${de(2 * x0)}`, { lab: ['<i>m</i> ='] }); },
    () => { const x0 = rz(-3, 3); return Z(`Die Tangente an ${f()} = ${X}² im Punkt (${de(x0)} | ${x0 * x0}) hat die Gleichung <i>y</i> = ${de(2 * x0)}${X} + <i>t</i>. Bestimme <i>t</i>.`, -x0 * x0, `${x0 * x0} = ${de(2 * x0)} · ${kl(x0)} + <i>t</i> ⇒ <i>t</i> = ${de(-x0 * x0)}`, { lab: ['<i>t</i> ='] }); },
    () => { const c = pk([3, 4, 5]), t0 = r(1, 5); return Z(`<i>s</i>(<i>t</i>) = ${c}<i>t</i>² Meter. Wie groß ist die Momentangeschwindigkeit bei <i>t</i> = ${t0} s?`, 2 * c * t0, `<i>s</i> ′(<i>t</i>) = ${2 * c}<i>t</i> = ${2 * c * t0} m/s`, { u: 'm/s' }); },
    () => { const m = pk([1, -1]); return Z(`Der Graph hat an einer Stelle die Steigung ${de(m)}. Unter welchem Winkel schneidet die Tangente die <i>x</i>-Achse (0° bis 180°)?`, m > 0 ? 45 : 135, `tan α = ${de(m)} ⇒ α = ${m > 0 ? 45 : 135}°`, { u: '°' }); },
    () => { const a = rz(-3, 3), c = rz(-5, 5); return Z(`An welcher Stelle hat ${f()} = ${quad(1, -2 * a, c)} eine waagrechte Tangente?`, a, `${ab()} = 2${X} ${-2 * a < 0 ? '−' : '+'} ${Math.abs(2 * a)} = 0 ⇒ ${X} = ${de(a)}`, { lab: lx }); }
  ], [
    () => { const a = pk([1, 2, -1]), x0 = rz(-2, 2), c = rz(-3, 3), y0 = a * x0 * x0 + c, m = 2 * a * x0; return Z(`Bestimme die Tangente an ${f()} = ${quad(a, 0, c)} an der Stelle ${de(x0)} in der Form <i>y</i> = <i>m</i>${X} + <i>t</i>.`, [m, y0 - m * x0], `<i>m</i> = ${de(m)}, Punkt (${de(x0)} | ${de(y0)}): <i>t</i> = ${de(y0)} − ${kl(m)} · ${kl(x0)} = ${de(y0 - m * x0)}`, { lab: ['<i>m</i> =', '<i>t</i> ='] }); },
    () => { const x0 = pk([0.5, -0.5]); return Z(`Unter welchem Winkel steigt der Graph von ${f()} = ${X}² an der Stelle ${de(x0)} (0° bis 180°)?`, x0 > 0 ? 45 : 135, `${ab('f', de(x0))} = ${de(2 * x0)} ⇒ tan α = ${de(2 * x0)} ⇒ α = ${x0 > 0 ? 45 : 135}°`, { u: '°' }); },
    () => { const k = rz(-3, 3); return Z(`In welchem Punkt hat ${f()} = ${X}² die Tangentensteigung ${de(2 * k)}?`, [k, k * k], `2${X} = ${de(2 * k)} ⇒ ${X} = ${de(k)}, <i>y</i> = ${k * k}`, { lab: lxy }); },
    () => { const c = pk([5]), v = pk([10, 20, 30]); return Z(`Ein Stein fällt <i>s</i>(<i>t</i>) = 5<i>t</i>² Meter. Wann hat er die Geschwindigkeit ${v} m/s?`, v / 10, `<i>s</i> ′(<i>t</i>) = 10<i>t</i> = ${v} ⇒ <i>t</i> = ${de(v / 10)} s`, { u: 's' }); },
    () => { const x0 = rz(-3, 3); return Z(`Die Tangente an ${f()} = ${X}² in (${de(x0)} | ${x0 * x0}) schneidet die <i>x</i>-Achse wo?`, x0 / 2, `<i>y</i> = ${de(2 * x0)}${X} − ${x0 * x0}; null für ${X} = ${fr(x0, 2)}`, { lab: lx, bruch: 1 }); }
  ]]);

  /* ---------- 11 Monotonie und Extrempunkte ---------- */
  st.push([[
    () => { const a = rz(-5, 5), b = rz(-9, 9); return Z(`Löse ${lin(2 * a, b)} = 0.`, -b / (2 * a), `${X} = ${fr(-b, 2 * a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = r(1, 6); return Z(`Für welche ${X} ist 3${X}² − ${3 * a * a} = 0? (kleinere zuerst)`, [-a, a], `${X}² = ${a * a} ⇒ ${X} = ±${a}`, { lab: l12 }); },
    () => { const x = rz(-5, 5); return W(`Welches Vorzeichen hat ${lin(2, -4)} für ${X} = ${de(x)}?`, 2 * x - 4 > 0 ? 'positiv' : 2 * x - 4 < 0 ? 'negativ' : 'null', ['positiv', 'negativ', 'null'], `2 · ${kl(x)} − 4 = ${de(2 * x - 4)}`); },
    () => { const a = rz(-4, 4), c = rz(-5, 5); return Z(`Gib den Scheitel von ${f()} = (${xm(a)})² ${c < 0 ? '−' : '+'} ${Math.abs(c)} an.`, [a, c], `S(${de(a)} | ${de(c)})`, { lab: lxy }); },
    () => { const a = rz(-3, 3), b = rz(-4, 4); return Z(`Bestimme ${ab()} für ${f()} = ${quad(a, b, rz(-6, 6))} an der Stelle 0.`, b, `${ab()} = ${lin(2 * a, b)}, ${ab('f', 0)} = ${de(b)}`, { lab: [`${ab('f', 0)} =`] }); }
  ], [
    () => { const a = rz(-4, 4), c = rz(-5, 5); return Z(`An welcher Stelle hat ${f()} = ${quad(1, -2 * a, c)} ein Extremum?`, a, `${ab()} = 2${X} ${-2 * a < 0 ? '−' : '+'} ${Math.abs(2 * a)} = 0 ⇒ ${X} = ${de(a)}`, { lab: lx }); },
    () => { const a = pk([1, 2, -1, -2]), b = rz(-8, 8); return Z(`An welcher Stelle hat ${f()} = ${quad(a, b, rz(-5, 5))} ein Extremum?`, -b / (2 * a), `${ab()} = ${lin(2 * a, b)} = 0 ⇒ ${X} = ${fr(-b, 2 * a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = pk([1, -1]); return W(`Ist das Extremum von ${f()} = ${quad(a, rz(-4, 4), r(0, 5))} ein Hoch- oder ein Tiefpunkt?`, a > 0 ? 'Tiefpunkt' : 'Hochpunkt', [a > 0 ? 'Hochpunkt' : 'Tiefpunkt'], a > 0 ? 'Nach oben geöffnete Parabel: Tiefpunkt.' : 'Nach unten geöffnete Parabel: Hochpunkt.'); },
    () => W(`${ab()} &gt; 0 auf einem Intervall bedeutet …`, '… <i>f</i> ist dort streng monoton steigend.', ['… <i>f</i> ist dort streng monoton fallend.', '… <i>f</i> ist dort positiv.', '… <i>f</i> hat dort eine Nullstelle.'], 'Positive Steigung: Der Graph steigt.'),
    () => { const a = r(1, 4); return Z(`An welchen Stellen hat ${f()} = ${poly([1, 3], [-3 * a * a, 1])} waagrechte Tangenten? (kleinere zuerst)`, [-a, a], `${ab()} = 3${X}² − ${3 * a * a} = 0 ⇒ ${X} = ±${a}`, { lab: l12 }); }
  ], [
    () => { const a = rz(-4, 4), c = rz(-5, 5); return Z(`Bestimme den Hochpunkt von ${f()} = ${quad(-1, 2 * a, c)}.`, [a, a * a + c], `${ab()} = −2${X} ${2 * a < 0 ? '−' : '+'} ${Math.abs(2 * a)} = 0 ⇒ ${X} = ${de(a)}, ${f('f', de(a))} = ${de(a * a + c)}`, { lab: lxy }); },
    () => { const a = r(1, 3); return Z(`Bestimme den Hochpunkt von ${f()} = ${poly([1, 3], [-3 * a * a, 1])}.`, [-a, 2 * a ** 3], `${X} = ±${a}; bei ${X} = −${a} wechselt ${ab()} von + nach −: H(−${a} | ${2 * a ** 3})`, { lab: lxy }); },
    () => { const a = r(1, 3); return Z(`Bestimme den Tiefpunkt von ${f()} = ${poly([1, 3], [-3 * a * a, 1])}.`, [a, -2 * a ** 3], `Bei ${X} = ${a} wechselt ${ab()} von − nach +: T(${a} | ${de(-2 * a ** 3)})`, { lab: lxy }); },
    () => { const p = pk([20, 30, 40, 50]), k = pk([1, 2]); return Z(`Der Gewinn ist <i>G</i>(${X}) = −${k === 1 ? '' : k}${X}² + ${2 * k * p}${X} (in Euro, ${X} = Stückzahl). Bei welcher Stückzahl ist er am größten?`, p, `<i>G</i> ′(${X}) = −${2 * k}${X} + ${2 * k * p} = 0 ⇒ ${X} = ${p}`, { lab: ['Stückzahl ='] }); },
    () => W(`${ab('f', '2')} = 0. Was folgt daraus sicher?`, 'Der Graph hat bei 2 eine waagrechte Tangente.', ['<i>f</i> hat bei 2 einen Hochpunkt.', '<i>f</i> hat bei 2 einen Tiefpunkt.', '<i>f</i>(2) = 0'], 'Notwendig, aber nicht hinreichend: Auch ein Sattelpunkt wie bei ' + X + '³ ist möglich.')
  ]]);

  /* ---------- 12 Krümmung und Wendepunkte ---------- */
  st.push([[
    () => { const cs = [[rz(-3, 3), 3], [rz(-4, 4), 2], [rz(-5, 5), 1]], d = abl(cs); return Z(`Bestimme ${ab()} für ${f()} = ${poly(...cs)} an der Stelle 1.`, wert(d, 1), `${ab()} = ${poly(...d)}, ${ab('f', 1)} = ${de(wert(d, 1))}`, { lab: [`${ab('f', 1)} =`] }); },
    () => { const a = rz(-5, 5), b = rz(-9, 9); return Z(`Löse ${lin(6 * a, b * 6)} = 0.`, -b / a, `${X} = ${fr(-6 * b, 6 * a)}`, { lab: lx, bruch: 1 }); },
    () => { const a = rz(-3, 3), b = rz(-3, 3); return Z(`Leite zweimal ab: ${f()} = ${poly([a, 3], [b, 2])}. Wie lautet ${ab2()} an der Stelle 0?`, 2 * b, `${ab()} = ${poly([3 * a, 2], [2 * b, 1])}, ${ab2()} = ${poly([6 * a, 1], [2 * b, 0])}, ${ab2(0)} = ${de(2 * b)}`, { lab: [`${ab2(0)} =`] }); },
    () => { const x = rz(-4, 4); return Z(`Berechne ${X}³ − 3${X}² für ${X} = ${de(x)}.`, x ** 3 - 3 * x * x, `${de(x ** 3)} − 3 · ${x * x} = ${de(x ** 3 - 3 * x * x)}`, { lab: ['Wert ='] }); },
    () => W('Ein Auto fährt eine Kurve, das Lenkrad ist nach links eingeschlagen. Wie heißt die Kurve?', 'Linkskurve', ['Rechtskurve', 'Gerade'], 'Vom Graphen aus gesehen: Linkskurve heißt, die Steigung nimmt zu.')
  ], [
    () => { const a = rz(-3, 3), b = rz(-4, 4), x0 = rz(-2, 2); return Z(`Bestimme ${ab2(de(x0))} für ${f()} = ${poly([a, 3], [b, 2], [r(1, 5), 1])}.`, 6 * a * x0 + 2 * b, `${ab2()} = ${lin(6 * a, 2 * b)}, an der Stelle ${de(x0)}: ${de(6 * a * x0 + 2 * b)}`, { lab: [`${ab2(de(x0))} =`] }); },
    () => { const b = 3 * rz(-3, 3); return Z(`Bestimme die Wendestelle von ${f()} = ${poly([1, 3], [b, 2], [r(-5, 5), 1])}.`, -b / 3, `${ab2()} = 6${X} ${2 * b < 0 ? '−' : '+'} ${Math.abs(2 * b)} = 0 ⇒ ${X} = ${de(-b / 3)}`, { lab: lx }); },
    () => { const v = rz(-9, 9); return W(`${ab2('2')} = ${de(v)}. Wie ist der Graph bei 2 gekrümmt?`, v > 0 ? 'linksgekrümmt' : 'rechtsgekrümmt', [v > 0 ? 'rechtsgekrümmt' : 'linksgekrümmt', 'gar nicht'], v > 0 ? `${ab2()} &gt; 0: Linkskurve.` : `${ab2()} &lt; 0: Rechtskurve.`); },
    () => W('Was gilt an einem Wendepunkt?', 'Die Krümmung wechselt.', ['Die Steigung ist 0.', 'Der Funktionswert ist 0.', 'Der Graph ist dort am höchsten.'], 'Am Wendepunkt geht eine Links- in eine Rechtskurve über oder umgekehrt.'),
    () => { const a = rz(-3, 3), b = rz(-3, 3); return Z(`Bestimme die Wendestelle von ${f()} = ${poly([a, 3], [3 * a * b, 2], [r(1, 5), 0])}.`, -b, `${ab2()} = ${lin(6 * a, 6 * a * b)} = 0 ⇒ ${X} = ${de(-b)}`, { lab: lx }); }
  ], [
    () => { const a = rz(-3, 3); return Z(`Bestimme den Wendepunkt von ${f()} = ${poly([1, 3], [-3 * a, 2])}.`, [a, -2 * a ** 3], `${ab2()} = 6${X} ${-6 * a < 0 ? '−' : '+'} ${Math.abs(6 * a)} = 0 ⇒ ${X} = ${de(a)}, ${f('f', de(a))} = ${de(-2 * a ** 3)}`, { lab: lxy }); },
    () => { const a = rz(-2, 2); return Z(`Welche Steigung hat ${f()} = ${poly([1, 3], [-3 * a, 2])} im Wendepunkt?`, -3 * a * a, `Wendestelle ${X} = ${de(a)}; ${ab()} = 3${X}² ${-6 * a < 0 ? '−' : '+'} ${Math.abs(6 * a)}${X}, ${ab('f', de(a))} = ${de(-3 * a * a)}`, { lab: ['<i>m</i> ='] }); },
    () => W(`Für ${f()} = ${X}⁴ gilt ${ab2(0)} = 0. Hat <i>f</i> bei 0 einen Wendepunkt?`, 'Nein, die Krümmung wechselt dort nicht.', ['Ja, weil die zweite Ableitung 0 ist.', 'Ja, weil der Graph dort flach ist.'], `${ab2()} = 12${X}² ist links und rechts von 0 positiv: kein Krümmungswechsel.`),
    () => { const t = pk([2, 3, 4, 5]); return W(`Eine Pflanze wächst nach <i>h</i>(<i>t</i>) mit dem Wendepunkt bei <i>t</i> = ${t} Wochen. Was bedeutet das?`, `Nach ${t} Wochen wächst sie am schnellsten.`, [`Nach ${t} Wochen ist sie am größten.`, `Nach ${t} Wochen hört sie auf zu wachsen.`, `Nach ${t} Wochen ist sie am kleinsten.`], 'Am Wendepunkt ist die Steigung, also die Wachstumsgeschwindigkeit, am größten.'); },
    () => { const a = rz(-3, 3), b = rz(-3, 3), c = 3 * b; return Z(`Für welches <i>c</i> hat ${f()} = ${X}³ + <i>c</i>${X}² + 1 eine Wendestelle bei ${X} = ${de(-b)}?`, c, `${ab2()} = 6${X} + 2<i>c</i> = 0 bei ${X} = ${de(-b)} ⇒ <i>c</i> = ${de(c)}`, { lab: ['<i>c</i> ='] }); }
  ]]);

  /* ---------- 13 Kurvendiskussion und Newton-Verfahren ---------- */
  st.push([[
    () => { const a = rz(-6, 6); return Z(`Bestimme die Nullstellen von ${X}(${xm(a)}). (kleinere zuerst)`, [Math.min(0, a), Math.max(0, a)], `${X} = 0 oder ${X} = ${de(a)}`, { lab: l12 }); },
    () => { const x = pk([1.5, 2, 2.5, 3]), c = pk([2, 3, 5]); return Z(`Berechne ${X}² − ${c} für ${X} = ${de(x)}.`, x * x - c, `${de(x * x)} − ${c} = ${de(x * x - c)}`, { lab: ['Wert ='] }); },
    () => { const a = rz(-4, 4), b = rz(-5, 5); return Z(`Berechne ${fs(de(a), de(b || 2))}.`, a / (b || 2), `${fr(a, b || 2)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const a = r(2, 9); return Z(`Zwischen welchen ganzen Zahlen liegt √${a * a + 1}? Gib die kleinere an.`, a, `${a}² = ${a * a} &lt; ${a * a + 1} &lt; ${(a + 1) ** 2} = ${a + 1}²`, { lab: ['Zahl ='] }); },
    () => { const x0 = rz(-3, 3), m = rz(-3, 3), y = rz(-4, 4); return Z(`Die Gerade durch (${de(x0)} | ${de(y)}) mit Steigung ${de(m || 1)} schneidet die <i>x</i>-Achse bei?`, x0 - y / (m || 1), `0 = ${de(y)} + ${kl(m || 1)} · (${X} − ${kl(x0)}) ⇒ ${X} = ${fr(x0 * (m || 1) - y, m || 1)}`, { lab: lx, bruch: 1 }); }
  ], [
    () => { const a = rz(-5, 5); return Z(`Bestimme die Nullstellen von ${f()} = ${poly([1, 3], [-a, 2])}. (kleinere zuerst)`, [Math.min(0, a), Math.max(0, a)], `${X}²(${xm(a)}) = 0 ⇒ ${X} = 0 (doppelt) oder ${X} = ${de(a)}`, { lab: l12 }); },
    () => { const c = pk([2, 3, 5, 7]), x0 = pk([1, 2, 3]); const x1 = x0 - (x0 * x0 - c) / (2 * x0); return Z(`Newton-Verfahren für ${f()} = ${X}² − ${c} mit Startwert ${X}₀ = ${x0}: Berechne ${X}₁ = ${X}₀ − ${fs(f('f', X + '₀'), ab('f', X + '₀'))}.`, x1, `${x0} − ${fs(de(x0 * x0 - c), de(2 * x0))} = ${de(Math.round(x1 * 1e4) / 1e4)}`, { lab: ['<i>x</i>₁ ='], bruch: 1, tol: .002 }); },
    () => { const a = r(1, 4); return Z(`Wie viele Extrempunkte hat ${f()} = ${poly([1, 3], [-3 * a * a, 1])}?`, 2, `${ab()} = 3${X}² − ${3 * a * a} hat zwei Nullstellen mit Vorzeichenwechsel.`, { lab: ['Anzahl ='] }); },
    () => { const c = pk([1, -1, 2]); return W(`Welche Symmetrie hat ${f()} = ${poly([c, 3], [-r(2, 5), 1])}?`, 'punktsymmetrisch zum Ursprung', ['achsensymmetrisch zur <i>y</i>-Achse', 'keine dieser Symmetrien'], 'Nur ungerade Hochzahlen.'); },
    () => { const a = rz(-4, 4), b = rz(-5, 5); return Z(`Wo schneidet ${f()} = ${poly([1, 3], [a, 2], [r(1, 4), 1], [b, 0])} die <i>y</i>-Achse? Gib den <i>y</i>-Wert an.`, b, `${f('f', 0)} = ${de(b)}`, { lab: ['<i>y</i> ='] }); }
  ], [
    () => Z(`Newton für ${f()} = ${X}² − 2 mit ${X}₀ = 2: Berechne ${X}₁.`, 1.5, `2 − ${fs(2, 4)} = 1,5`, { lab: ['<i>x</i>₁ ='], bruch: 1 }),
    () => { const x1 = 1.5, x2 = x1 - (x1 * x1 - 2) / (2 * x1); return Z(`Newton für ${f()} = ${X}² − 2: Von ${X}₁ = 1,5 aus berechne ${X}₂ (auf vier Nachkommastellen).`, x2, `1,5 − ${fs('0,25', '3')} ≈ ${de(Math.round(x2 * 1e4) / 1e4)}`, { lab: ['<i>x</i>₂ ='], tol: .0006 }); },
    () => { const a = rz(-3, 3); return Z(`${f()} = ${poly([1, 3], [-3 * a, 2])}. Bestimme die <i>x</i>-Koordinate des Wendepunkts.`, a, `${ab2()} = 6${X} − ${kl(6 * a)} = 0 ⇒ ${X} = ${de(a)}`, { lab: lx }); },
    () => { const a = r(1, 3); return Z(`${f()} = ${poly([1, 3], [-3 * a, 2])}. Bestimme die Extremstellen. (kleinere zuerst)`, [0, 2 * a], `${ab()} = 3${X}² − ${6 * a}${X} = 3${X}(${X} − ${2 * a}) = 0 ⇒ ${X} = 0 oder ${X} = ${2 * a}`, { lab: l12 }); },
    () => W(`Das Newton-Verfahren versagt, wenn …`, `… an einer Stelle ${ab('f', X + '<sub>n</sub>')} = 0 ist.`, [`… der Startwert positiv ist.`, `… <i>f</i> eine Parabel ist.`, `… die Nullstelle irrational ist.`], 'Dann ist die Tangente waagrecht und schneidet die x-Achse nicht.')
  ]]);

  return st;
})();
