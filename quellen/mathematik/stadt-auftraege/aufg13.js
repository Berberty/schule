/* Bauaufträge Mathematik 13: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG13 = (() => {
  const { poly, r, rz, pk, de, kl, fs, fr, X, f, lin, quad, xm, tab, Z, W, JN } = AH;
  const lx = ['<i>x</i> ='], l3 = ['<i>x</i>₁ =', '<i>x</i>₂ =', '<i>x</i>₃ ='], k3 = ['1. Koordinate =', '2. Koordinate =', '3. Koordinate ='], P = '<i>P</i> =';
  const ab = (n = 'f', v = X) => `<i>${n}</i> ′(${v})`, pot = (b, e) => `${b}<sup>${e}</sup>`;
  const dn = v => typeof v === 'number' ? de(v) : v, kla = t => { t = String(t); return / [+−] /.test(t.replace(/<[^>]+>/g, '')) && t[0] !== '(' ? '(' + t + ')' : t; }, I = (a, b, t) => `∫<sub>${dn(a)}</sub><sup>${dn(b)}</sup> ${kla(t)} d${X}`;
  const glk = (z, n) => fs(de(z), de(n)) + (fr(z, n) !== fs(de(z), de(n)) ? ' = ' + fr(z, n) : '');
  const vk = (...c) => `<span class="vk">${c.map(v => `<span>${typeof v === 'number' ? de(v) : v}</span>`).join('')}</span>`;
  const pt = (n, a) => `<span style="white-space:nowrap">${n}(${a.map(de).join(' | ')})</span>`;
  const sk = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const p3 = () => [rz(-4, 4), rz(-4, 4), rz(-4, 4)];
  const gl = (A, u, par = 'λ') => `<i>g</i>: <i>X</i> = ${vk(...A)} + ${par} · ${vk(...u)}`;
  const kol = n => { const t = n.map((v, i) => v ? `${v === 1 ? '' : v === -1 ? '−' : de(v)}<i>x</i>${'₁₂₃'[i]}` : '').filter(Boolean); return t.join(' + ').replace(/\+ −/g, '− '); };
  const ko = (n, d) => kol(n) + ' = ' + de(d);
  const pyth = () => pk([[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9]]);
  const st = [];

  /* ---------- 1 Fläche und Integral ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Ein Rechteck ist ${a} cm breit und ${b} cm hoch. Flächeninhalt?`, a * b, `${a} · ${b} = ${a * b}`, { u: 'cm²' }); },
    () => { const g = 2 * r(1, 6), h = r(2, 9); return Z(`Flächeninhalt eines Dreiecks mit Grundseite ${g} und Höhe ${h}?`, g * h / 2, `${fs(g + ' · ' + h, 2)} = ${g * h / 2}`, { lab: ['<i>A</i> ='] }); },
    () => { const a = r(1, 5), c = r(1, 5), h = r(1, 4) * 2; return Z(`Trapez mit den parallelen Seiten ${a} und ${c} und der Höhe ${h}. Flächeninhalt?`, (a + c) * h / 2, `${fs(`(${a} + ${c}) · ${h}`, 2)} = ${(a + c) * h / 2}`, { lab: ['<i>A</i> ='] }); },
    () => { const v = r(2, 8), t = r(2, 9); return Z(`Ein Hahn liefert gleichmäßig ${v} Liter pro Minute. Wie viel Liter fließen in ${t} Minuten?`, v * t, `${v} · ${t} = ${v * t}`, { u: 'l' }); },
    () => { const a = rz(-5, 5); return Z(`Wo hat ${lin(1, -a)} seine Nullstelle?`, a, `${X} = ${de(a)}`, { lab: lx }); }
  ], [
    () => { const c = r(2, 6), a = r(0, 3), b = a + r(1, 4); return Z(`Berechne ${I(a, b, c)} als Rechtecksfläche.`, c * (b - a), `${c} · (${b} − ${a}) = ${c * (b - a)}`, { lab: ['Wert ='] }); },
    () => { const b = 2 * r(1, 4); return Z(`Berechne ${I(0, b, X)} als Dreiecksfläche.`, b * b / 2, `${fs(b + ' · ' + b, 2)} = ${b * b / 2}`, { lab: ['Wert ='] }); },
    () => { const b = r(1, 4); return Z(`Berechne ${I(-b, b, X)}.`, 0, 'Die Flächen über und unter der x-Achse heben sich auf.', { lab: ['Wert ='] }); },
    () => { const c = r(2, 5), b = r(1, 4); return Z(`Berechne ${I(0, b, '(−' + c + ')')}.`, -c * b, `Das Rechteck liegt unter der x-Achse: ${de(-c * b)}`, { lab: ['Wert ='] }); },
    () => W('Was bedeutet ein negativer Wert eines Integrals?', 'Unterhalb der x-Achse liegt mehr Fläche als oberhalb.', ['Die Fläche ist negativ.', 'Man hat sich verrechnet.', 'Der Graph ist fallend.'], 'Das Integral ist eine Flächenbilanz.')
  ], [
    () => { const m = r(1, 3), b = r(1, 4) * 2; return Z(`Berechne ${I(0, b, lin(m, 1))} als Trapezfläche.`, (1 + m * b + 1) * b / 2, `${fs(`(1 + ${m * b + 1}) · ${b}`, 2)} = ${(m * b + 2) * b / 2}`, { lab: ['Wert ='] }); },
    () => { const b = r(2, 4), a = r(1, b - 1); return Z(`Berechne ${I(0, b, lin(1, -a))} als Flächenbilanz.`, (b - a) ** 2 / 2 - a * a / 2, `${fs((b - a) ** 2, 2)} − ${fs(a * a, 2)} = ${de((b - a) ** 2 / 2 - a * a / 2)}`, { lab: ['Wert ='] }); },
    () => { const b = r(2, 4), a = r(1, b - 1); return Z(`Wie groß ist die gesamte Fläche zwischen dem Graphen von ${lin(1, -a)} und der x-Achse für 0 ≤ ${X} ≤ ${b}?`, (b - a) ** 2 / 2 + a * a / 2, `${fs(a * a, 2)} + ${fs((b - a) ** 2, 2)} = ${de((b - a) ** 2 / 2 + a * a / 2)}`, { lab: ['<i>A</i> ='] }); },
    () => Z(`Streifenmethode für ${I(0, 2, X + '²')}: zwei Streifen der Breite 1, Höhe jeweils am rechten Rand. Welche Obersumme ergibt sich?`, 5, '1 · 1 + 1 · 4 = 5', { lab: ['Obersumme ='] }),
    () => Z(`Streifenmethode für ${I(0, 2, X + '²')}: zwei Streifen der Breite 1, Höhe jeweils am linken Rand. Welche Untersumme ergibt sich?`, 1, '1 · 0 + 1 · 1 = 1', { lab: ['Untersumme ='] })
  ]]);

  /* ---------- 2 Integralfunktion und Hauptsatz ---------- */
  st.push([[
    () => { const n = r(1, 4), a = (n + 1) * rz(-2, 2); return Z(`Eine Stammfunktion von ${poly([a, n])} ist <i>c</i> · ${pot(X, n + 1)}. Bestimme <i>c</i>.`, a / (n + 1), `${fs(de(a), n + 1)} = ${de(a / (n + 1))}`, { lab: ['<i>c</i> ='] }); },
    () => { const b = r(1, 4); return Z(`<i>F</i>(${X}) = ${X}². Berechne <i>F</i>(${b}) − <i>F</i>(0).`, b * b, `${b * b} − 0 = ${b * b}`, { lab: ['Ergebnis ='] }); },
    () => { const x = r(1, 5); return Z(`Wie groß ist das Dreieck unter <i>y</i> = ${X} von 0 bis ${x}?`, x * x / 2, `${fs(x + ' · ' + x, 2)} = ${de(x * x / 2)}`, { lab: ['<i>A</i> ='] }); },
    () => { const a = r(1, 3), b = a + r(1, 3); return Z(`<i>F</i>(${X}) = ${X}³. Berechne <i>F</i>(${b}) − <i>F</i>(${a}).`, b ** 3 - a ** 3, `${b ** 3} − ${a ** 3} = ${b ** 3 - a ** 3}`, { lab: ['Ergebnis ='] }); },
    () => { const c = rz(-6, 6); return Z(`Welche Ableitung hat <i>F</i>(${X}) = ${X}³ ${c < 0 ? '−' : '+'} ${Math.abs(c)} an der Stelle 1?`, 3, '3 · 1² = 3', { lab: ['<i>F</i> ′(1) ='] }); }
  ], [
    () => { const x = 2 * r(1, 3); return Z(`<i>I</i>(${X}) = ∫<sub>0</sub><sup>${X}</sup> <i>t</i> d<i>t</i>. Berechne <i>I</i>(${x}).`, x * x / 2, `<i>I</i>(${X}) = ${fs(X + '²', 2)}, <i>I</i>(${x}) = ${x * x / 2}`, { lab: [`<i>I</i>(${x}) =`] }); },
    () => { const b = r(1, 3); return Z(`Berechne ${I(0, b, '3' + X + '²')} mit dem Hauptsatz.`, b ** 3, `[${X}³]<sub>0</sub><sup>${b}</sup> = ${b ** 3}`, { lab: ['Wert ='] }); },
    () => { const a = r(0, 2), b = a + r(1, 2); return Z(`Berechne ${I(a, b, '2' + X)}.`, b * b - a * a, `[${X}²]<sub>${a}</sub><sup>${b}</sup> = ${b * b} − ${a * a} = ${b * b - a * a}`, { lab: ['Wert ='] }); },
    () => W(`Was ist die Ableitung der Integralfunktion <i>I</i>(${X}) = ∫<sub>0</sub><sup>${X}</sup> <i>f</i>(<i>t</i>) d<i>t</i>?`, `<i>f</i>(${X})`, [`<i>F</i>(${X})`, `${ab()}`, '0'], 'Hauptsatz: Integrieren und Ableiten heben sich auf.'),
    () => { const a = rz(-4, 4); return Z(`<i>I</i>(${X}) = ∫<sub>${de(a)}</sub><sup>${X}</sup> <i>f</i>(<i>t</i>) d<i>t</i>. Welchen Wert hat <i>I</i>(${de(a)})?`, 0, 'Gleiche Grenzen: Die Fläche ist 0.', { lab: [`<i>I</i>(${de(a)}) =`] }); }
  ], [
    () => { const a = r(1, 2), b = a + r(1, 2), c = r(1, 4); return Z(`Berechne ${I(a, b, lin(2, c))}.`, b * b - a * a + c * (b - a), `[${X}² + ${c}${X}]<sub>${a}</sub><sup>${b}</sup> = ${b * b + c * b} − ${a * a + c * a} = ${b * b - a * a + c * (b - a)}`, { lab: ['Wert ='] }); },
    () => { const b = r(1, 3); return Z(`Berechne ${I(-b, b, X + '³')}.`, 0, 'Punktsymmetrischer Graph: Die Flächen heben sich auf.', { lab: ['Wert ='] }); },
    () => { const a = pk([2, 3]); return Z(`Welche Nullstelle außer 0 hat <i>I</i>(${X}) = ∫<sub>0</sub><sup>${X}</sup> (2<i>t</i> − ${2 * a}) d<i>t</i>?`, 2 * a, `<i>I</i>(${X}) = ${X}² − ${2 * a}${X} = ${X}(${X} − ${2 * a})`, { lab: lx }); },
    () => { const b = r(1, 3); return Z(`Berechne ${I(1, b + 1, fs(1, X + '²'))}.`, 1 - 1 / (b + 1), `[−${fs(1, X)}]<sub>1</sub><sup>${b + 1}</sup> = 1 − ${fs(1, b + 1)} = ${fr(b, b + 1)}`, { lab: ['Wert ='], bruch: 1 }); },
    () => W(`<i>I</i>(${X}) = ∫<sub>0</sub><sup>${X}</sup> <i>f</i>(<i>t</i>) d<i>t</i> hat bei 2 ein Maximum. Was gilt für <i>f</i>?`, '<i>f</i> wechselt bei 2 das Vorzeichen von + nach −.', ['<i>f</i>(2) ist maximal.', '<i>f</i> hat bei 2 einen Hochpunkt.', '<i>f</i>(2) = 1'], '<i>I</i> ′ = <i>f</i>: Ein Maximum von <i>I</i> ist ein Vorzeichenwechsel von <i>f</i>.')
  ]]);

  /* ---------- 3 Integrieren und Flächen ---------- */
  st.push([[
    () => { const a = rz(-5, 5); return Z(`Nullstellen von ${X}² − ${a * a || 1}: Gib die positive an.`, Math.abs(a) || 1, `${X} = ±${Math.abs(a) || 1}`, { lab: lx }); },
    () => { const b = r(1, 3); return Z(`Berechne ${I(0, b, '3' + X + '² + 1')}.`, b ** 3 + b, `[${X}³ + ${X}]<sub>0</sub><sup>${b}</sup> = ${b ** 3 + b}`, { lab: ['Wert ='] }); },
    () => { const k = pk([2, 3]); return Z(`Welche Ableitung hat (${k}${X} + 1)² an der Stelle 0?`, 2 * k, `2(${k}${X} + 1) · ${k}, bei 0: ${2 * k}`, { lab: ['Ableitung ='] }); },
    () => { const n = r(2, 5); return Z(`Welche Hochzahl hat eine Stammfunktion von ${pot(X, n)}?`, n + 1, `${fs(1, n + 1)}${pot(X, n + 1)}`, { lab: ['Hochzahl ='] }); },
    () => W(`Welche Stammfunktion hat ${pot('e', X)}?`, pot('e', X), [`${X} · ${pot('e', X)}`, `${pot('e', X + ' + 1')}`, `${fs(1, X)}`], 'Die e-Funktion ist ihre eigene Stammfunktion.')
  ], [
    () => Z(`Welchen Flächeninhalt schließt der Graph von ${f()} = ${X}² − 1 zwischen −1 und 1 mit der x-Achse ein?`, 4 / 3, `|∫<sub>−1</sub><sup>1</sup> (${X}² − 1) d${X}| = |${fs(2, 3)} − 2| = ${fs(4, 3)}`, { lab: ['<i>A</i> ='], bruch: 1 }),
    () => { const a = pk([1, 2, 3]); return Z(`Wo schneiden sich <i>y</i> = ${X}² und <i>y</i> = ${a}${X} außer bei 0?`, a, `${X}² = ${a}${X} ⇒ ${X} = ${a}`, { lab: lx }); },
    () => Z(`Fläche zwischen <i>y</i> = ${X} und <i>y</i> = ${X}² für 0 ≤ ${X} ≤ 1?`, 1 / 6, `∫<sub>0</sub><sup>1</sup> (${X} − ${X}²) d${X} = ${fs(1, 2)} − ${fs(1, 3)} = ${fs(1, 6)}`, { lab: ['<i>A</i> ='], bruch: 1 }),
    () => { const k = pk([2, 3]); return Z(`Bestimme ${I(0, 1, k + '(' + k + X + ' + 1)<sup>2</sup>')} mit der Stammfunktion ${fs(1, 3)}(${k}${X} + 1)³.`, ((k + 1) ** 3 - 1) / 3, `${fs(1, 3)}(${(k + 1) ** 3} − 1) = ${glk((k + 1) ** 3 - 1, 3)}`, { lab: ['Wert ='], bruch: 1 }); },
    () => { const b = r(1, 3); return Z(`Berechne ${I(0, b, '4' + X + '³')}.`, b ** 4, `[${X}⁴]<sub>0</sub><sup>${b}</sup> = ${b ** 4}`, { lab: ['Wert ='] }); }
  ], [
    () => { const a = pk([1, 2, 3]); return Z(`Fläche zwischen <i>y</i> = ${a}${X} und <i>y</i> = ${X}² (von 0 bis ${a})?`, a ** 3 / 6, `∫<sub>0</sub><sup>${a}</sup> (${a}${X} − ${X}²) d${X} = ${fs(a ** 3, 2)} − ${fs(a ** 3, 3)} = ${glk(a ** 3, 6)}`, { lab: ['<i>A</i> ='], bruch: 1 }); },
    () => Z(`Fläche zwischen dem Graphen von ${f()} = ${X}² − 1 und der x-Achse für 0 ≤ ${X} ≤ 2?`, 2, `|∫<sub>0</sub><sup>1</sup>| + ∫<sub>1</sub><sup>2</sup> = ${fs(2, 3)} + ${fs(4, 3)} = 2`, { lab: ['<i>A</i> ='] }),
    () => Z(`Berechne ${I(0, 2, X + ' · (' + X + ' − 2)')}.`, -4 / 3, `∫<sub>0</sub><sup>2</sup> (${X}² − 2${X}) d${X} = ${fs(8, 3)} − 4 = −${fs(4, 3)}`, { lab: ['Wert ='], bruch: 1 }),
    () => { const b = r(2, 4); return Z(`Fläche unter ${f()} = ${fs(1, X + '²')} von 1 bis ${b}?`, 1 - 1 / b, `1 − ${fs(1, b)} = ${fr(b - 1, b)}`, { lab: ['<i>A</i> ='], bruch: 1 }); },
    () => W('Wie berechnet man die Fläche zwischen zwei Graphen?', 'Integral über (obere − untere Funktion) zwischen den Schnittstellen', ['Integral über das Produkt beider Funktionen', 'Summe der beiden Integrale', 'Differenz der Funktionswerte an den Grenzen'], 'Die Differenzfunktion misst den Abstand der Graphen.')
  ]]);

  /* ---------- 4 Integrale anwenden ---------- */
  st.push([[
    () => { const v = r(2, 9), t = r(2, 9); return Z(`Ein Auto fährt ${v * 10} km/h. Welche Strecke legt es in ${t} Stunden zurück?`, v * 10 * t, `${v * 10} · ${t} = ${v * 10 * t}`, { u: 'km' }); },
    () => { const r0 = r(1, 5); return Z(`Flächeninhalt eines Kreises mit Radius ${r0} (π ≈ 3)?`, 3 * r0 * r0, `π · ${r0}² ≈ ${3 * r0 * r0}`, { lab: ['<i>A</i> ='], alt: [[Math.PI * r0 * r0], [3.14 * r0 * r0]], tol: .01 }); },
    () => { const b = pk([10, 100, 1000]); return Z(`Welchen Wert hat 1 − ${fs(1, b)}? Gib ihn als Dezimalzahl an.`, 1 - 1 / b, `${de(1 - 1 / b)}`, { lab: ['Ergebnis ='] }); },
    () => { const r0 = r(1, 4), h = r(1, 5); return Z(`Volumen eines Zylinders mit Radius ${r0} und Höhe ${h} (π ≈ 3)?`, 3 * r0 * r0 * h, `π · ${r0}² · ${h} ≈ ${3 * r0 * r0 * h}`, { lab: ['<i>V</i> ='], alt: [[Math.PI * r0 * r0 * h], [3.14 * r0 * r0 * h]], tol: .01 }); },
    () => { const v = r(2, 6); return W(`Die Geschwindigkeit eines Körpers ist konstant ${v} m/s. Was beschreibt die Fläche unter dem v-t-Graphen?`, 'den zurückgelegten Weg', ['die Beschleunigung', 'die Zeit', 'die Masse'], `Weg = ${v} m/s · Zeit.`); }
  ], [
    () => { const t = r(1, 3); return Z(`Ein Stein fällt mit <i>v</i>(<i>t</i>) = 10<i>t</i> (m/s). Welchen Weg legt er in den ersten ${t} s zurück?`, 5 * t * t, `∫<sub>0</sub><sup>${t}</sup> 10<i>t</i> d<i>t</i> = 5 · ${t * t} = ${5 * t * t}`, { u: 'm' }); },
    () => { const b = pk([10, 100]); return Z(`Berechne ${I(1, b, fs(1, X + '²'))} als Dezimalzahl.`, 1 - 1 / b, `1 − ${fs(1, b)} = ${de(1 - 1 / b)}`, { lab: ['Wert ='] }); },
    () => Z(`Gegen welchen Wert strebt ${I(1, '<i>b</i>', fs(1, X + '²'))} für <i>b</i> → ∞?`, 1, `1 − ${fs(1, '<i>b</i>')} → 1`, { lab: ['Grenzwert ='] }),
    () => { const z = pk([2, 4, 6]), t = r(2, 5); return Z(`In ein Becken fließen <i>z</i>(<i>t</i>) = ${z}<i>t</i> Liter pro Minute. Wie viel Liter sind nach ${t} min zugeflossen?`, z * t * t / 2, `∫<sub>0</sub><sup>${t}</sup> ${z}<i>t</i> d<i>t</i> = ${fs(z, 2)} · ${t * t} = ${z * t * t / 2}`, { u: 'l' }); },
    () => W('Was berechnet ∫ von a bis b der Zuflussrate?', 'die Änderung der Menge zwischen a und b', ['die Zuflussrate bei b', 'die mittlere Zuflussrate', 'die Menge zu Beginn'], 'Das Integral einer Änderungsrate ist die Gesamtänderung.')
  ], [
    () => Z(`Der Graph von ${f()} = √${X} rotiert zwischen 0 und 4 um die x-Achse. Volumen (π ≈ 3)?`, 24, `π ∫<sub>0</sub><sup>4</sup> ${X} d${X} = π · 8 ≈ 24`, { lab: ['<i>V</i> ='], alt: [[8 * Math.PI], [25.12]], tol: .01 }),
    () => { const h = r(1, 3); return Z(`Die Gerade <i>y</i> = ${X} rotiert zwischen 0 und ${h * 3} um die x-Achse (Kegel). Volumen (π ≈ 3)?`, 27 * h ** 3, `π ∫<sub>0</sub><sup>${3 * h}</sup> ${X}² d${X} = π · ${9 * h ** 3} ≈ ${27 * h ** 3}`, { lab: ['<i>V</i> ='], alt: [[9 * h ** 3 * Math.PI], [9 * h ** 3 * 3.14]], tol: .01 }); },
    () => { const a = 0, b = pk([2, 4, 6]); return Z(`Mittelwert von ${f()} = ${X} auf [0; ${b}]: ${fs(1, b)} · ${I(0, b, X)} = ?`, b / 2, `${fs(1, b)} · ${b * b / 2} = ${b / 2}`, { lab: ['Mittelwert ='] }); },
    () => { const t = r(2, 4), z = 6; return Z(`Ein Tank enthält 100 Liter. Es fließen <i>a</i>(<i>t</i>) = 6<i>t</i> Liter pro Minute ab. Wie viel Liter sind nach ${t} min noch drin?`, 100 - 3 * t * t, `100 − ∫<sub>0</sub><sup>${t}</sup> 6<i>t</i> d<i>t</i> = 100 − ${3 * t * t} = ${100 - 3 * t * t}`, { u: 'l' }); },
    () => JN(`Hat die Fläche unter ${f()} = ${fs(1, X + '²')} ab ${X} = 1 bis ins Unendliche einen endlichen Inhalt?`, true, `${I(1, '∞', fs(1, X + '²'))} = 1`)
  ]]);

  /* ---------- 5 Normalverteilung ---------- */
  st.push([[
    () => { const n = pk([100, 400]), p = 0.5; return Z(`Binomialverteilung mit <i>n</i> = ${n}, <i>p</i> = 0,5. Erwartungswert?`, n / 2, `${n} · 0,5 = ${n / 2}`, { lab: ['μ ='] }); },
    () => { const n = pk([100, 400, 1600]); return Z(`<i>n</i> = ${n}, <i>p</i> = 0,5. Standardabweichung?`, Math.sqrt(n) / 2, `√(${n} · 0,25) = ${Math.sqrt(n) / 2}`, { lab: ['σ ='] }); },
    () => { const m = pk([50, 100, 170]), s = pk([5, 10, 15]); return Z(`μ = ${m}, σ = ${s}. Welcher Wert liegt eine Standardabweichung über μ?`, m + s, `${m} + ${s} = ${m + s}`, { lab: ['Wert ='] }); },
    () => { const a = pk([0.3, 0.45, 0.2]); return Z(`<i>P</i>(<i>X</i> ≤ <i>a</i>) = ${de(a)}. Wie groß ist <i>P</i>(<i>X</i> &gt; <i>a</i>)?`, 1 - a, `1 − ${de(a)} = ${de(1 - a)}`, { lab: [P] }); },
    () => W('Welche Form hat das Histogramm einer Binomialverteilung mit großem <i>n</i>?', 'glockenförmig', ['dreieckig', 'gerade', 'U-förmig'], 'Für großes <i>n</i> nähert es sich der Glockenkurve.')
  ], [
    () => W('Wo liegt das Maximum der Glockenkurve?', 'beim Erwartungswert μ', ['bei μ + σ', 'bei 0', 'bei σ'], 'Die Dichte ist symmetrisch zu μ und dort am größten.'),
    () => W('Was passiert mit der Glockenkurve, wenn σ größer wird?', 'Sie wird breiter und flacher.', ['Sie wird schmaler und höher.', 'Sie verschiebt sich nach rechts.', 'Sie bleibt gleich.'], 'Die Gesamtfläche bleibt 1.'),
    () => Z('Welchen Inhalt hat die gesamte Fläche unter einer Dichtefunktion?', 1, 'Die Gesamtwahrscheinlichkeit ist 1.', { lab: ['Fläche ='] }),
    () => { const m = pk([10, 50, 100]); return Z(`<i>X</i> ist normalverteilt mit μ = ${m}. Wie groß ist <i>P</i>(<i>X</i> ≤ ${m})?`, 0.5, 'Symmetrie: Die Hälfte der Fläche liegt links von μ.', { lab: [P] }); },
    () => { const m = pk([4, 5, 6]), s = pk([0.1, 0.2]); return W(`Schrauben haben die Solllänge ${m} cm, σ = ${de(s)} cm. Was ist wahrscheinlicher?`, `eine Länge zwischen ${de(m - s)} und ${de(m + s)} cm`, [`eine Länge zwischen ${de(m + s)} und ${de(m + 3 * s)} cm`, 'beide gleich wahrscheinlich'], 'Nahe μ ist die Dichte am größten.'); }
  ], [
    () => { const p = pk([0.2, 0.3, 0.35]); return Z(`<i>X</i> normalverteilt, <i>P</i>(μ ≤ <i>X</i> ≤ <i>a</i>) = ${de(p)}. Wie groß ist <i>P</i>(<i>X</i> ≤ <i>a</i>)?`, 0.5 + p, `0,5 + ${de(p)} = ${de(0.5 + p)}`, { lab: [P] }); },
    () => { const p = pk([0.2, 0.3, 0.35]); return Z(`<i>P</i>(μ ≤ <i>X</i> ≤ μ + <i>d</i>) = ${de(p)}. Wie groß ist <i>P</i>(μ − <i>d</i> ≤ <i>X</i> ≤ μ + <i>d</i>)?`, 2 * p, `Symmetrie: 2 · ${de(p)} = ${de(2 * p)}`, { lab: [P] }); },
    () => { const m = pk([100, 200]), s = pk([5, 10]), x = pk([1, 2, -1]); return Z(`μ = ${m}, σ = ${s}. Wie viele Standardabweichungen liegt ${m + x * s} von μ entfernt (mit Vorzeichen)?`, x, `${fs(`${m + x * s} − ${m}`, s)} = ${de(x)}`, { lab: ['<i>z</i> ='] }); },
    () => { const p = pk([0.1, 0.05, 0.2]); return Z(`<i>P</i>(<i>X</i> ≥ μ + <i>d</i>) = ${de(p)}. Wie groß ist <i>P</i>(<i>X</i> ≤ μ − <i>d</i>)?`, p, `Symmetrie: ebenfalls ${de(p)}`, { lab: [P] }); },
    () => JN('Ist bei einer stetigen Zufallsgröße P(X = 3) = 0?', true, 'Ein einzelner Punkt hat keine Fläche unter der Dichte.')
  ]]);

  /* ---------- 6 Sigma-Regeln und Verteilungsfunktion ---------- */
  st.push([[
    () => { const m = pk([100, 170, 50]), s = pk([15, 10, 5]); return Z(`μ = ${m}, σ = ${s}. Welcher Wert liegt zwei Standardabweichungen unter μ?`, m - 2 * s, `${m} − 2 · ${s} = ${m - 2 * s}`, { lab: ['Wert ='] }); },
    () => { const p = pk([95.4, 68.3, 99.7]); return Z(`Wie viel Prozent liegen außerhalb, wenn ${de(p)} % innerhalb liegen?`, 100 - p, `100 − ${de(p)} = ${de(Math.round((100 - p) * 10) / 10)}`, { u: '%' }); },
    () => { const p = pk([4.6, 31.7]); return Z(`${de(p)} % liegen außerhalb eines symmetrischen Intervalls. Wie viel Prozent liegen auf einer Seite außerhalb?`, p / 2, `${fs(de(p), 2)} = ${de(p / 2)}`, { u: '%' }); },
    () => { const n = pk([200, 500, 1000]), p = pk([5, 10, 20]); return Z(`Wie viele sind ${p} % von ${n}?`, n * p / 100, `${n * p / 100}`, { lab: ['Anzahl ='] }); },
    () => { const m = pk([20, 30]), s = pk([2, 4]); return Z(`Intervall [μ − σ; μ + σ] für μ = ${m}, σ = ${s}?`, [m - s, m + s], `[${m - s}; ${m + s}]`, { lab: ['von', 'bis'] }); }
  ], [
    () => W('Wie viel Prozent der Werte liegen etwa im Intervall [μ − σ; μ + σ]?', 'etwa 68 %', ['etwa 50 %', 'etwa 95 %', 'etwa 99,7 %'], 'Sigma-Regel: 68,3 %.'),
    () => W('Wie viel Prozent der Werte liegen etwa im Intervall [μ − 2σ; μ + 2σ]?', 'etwa 95 %', ['etwa 68 %', 'etwa 90 %', 'etwa 99,7 %'], 'Sigma-Regel: 95,4 %.'),
    () => { const m = 100, s = 15; return Z(`IQ: μ = 100, σ = 15. Etwa wie viel Prozent liegen zwischen 70 und 130?`, 95.4, '[μ − 2σ; μ + 2σ]: etwa 95,4 %', { u: '%', alt: [[95]], tol: .5 }); },
    () => Z('IQ: μ = 100, σ = 15. Etwa wie viel Prozent haben einen IQ über 115?', 15.85, `${fs('100 − 68,3', 2)} ≈ 15,9 %`, { u: '%', alt: [[16]], tol: .6 }),
    () => { const n = pk([1000, 2000]); return Z(`Bei ${n} Schrauben: Wie viele liegen etwa außerhalb von [μ − 2σ; μ + 2σ]? (95,4 % innerhalb)`, n * 0.046, `4,6 % von ${n} = ${de(n * 0.046)}`, { lab: ['Anzahl ='], alt: [[n * 0.05]], tol: .5 }); }
  ], [
    () => Z('Etwa wie viel Prozent liegen unter μ − 2σ?', 2.3, `${fs('100 − 95,4', 2)} = 2,3 %`, { u: '%', alt: [[2.5]], tol: .3 }),
    () => Z('Etwa wie viel Prozent liegen zwischen μ und μ + σ?', 34.15, `${fs('68,3', 2)} ≈ 34,2 %`, { u: '%', alt: [[34]], tol: .3 }),
    () => { const a = pk([0.8413, 0.9772, 0.6915]); return Z(`<i>F</i>(<i>a</i>) = <i>P</i>(<i>X</i> ≤ <i>a</i>) = ${de(a)}. Wie groß ist <i>P</i>(<i>X</i> &gt; <i>a</i>)?`, Math.round((1 - a) * 1e4) / 1e4, `1 − ${de(a)} = ${de(Math.round((1 - a) * 1e4) / 1e4)}`, { lab: [P] }); },
    () => { const [a, b] = pk([[0.9772, 0.8413], [0.8413, 0.5], [0.9772, 0.5]]); return Z(`<i>F</i>(<i>b</i>) = ${de(a)}, <i>F</i>(<i>a</i>) = ${de(b)}. Wie groß ist <i>P</i>(<i>a</i> &lt; <i>X</i> ≤ <i>b</i>)?`, Math.round((a - b) * 1e4) / 1e4, `${de(a)} − ${de(b)} = ${de(Math.round((a - b) * 1e4) / 1e4)}`, { lab: [P] }); },
    () => W('Was gibt die Verteilungsfunktion F(x) einer Normalverteilung an?', 'die Fläche unter der Glockenkurve links von x', ['die Höhe der Glockenkurve bei x', 'den Erwartungswert', 'die Steigung bei x'], 'F(x) = P(X ≤ x) ist die Integralfunktion der Dichte.')
  ]]);

  /* ---------- 7 Geraden im Raum ---------- */
  st.push([[
    () => { const A = p3(), B = p3(); return Z(`Verbindungsvektor von ${pt('A', A)} nach ${pt('B', B)}?`, B.map((v, i) => v - A[i]), `${vk(...B.map((v, i) => v - A[i]))}`, { lab: k3 }); },
    () => { const a = rz(-4, 4), u = rz(1, 3) * pk([1, -1]), l = rz(-3, 3); return Z(`Für welches λ ist ${de(a)} + λ · ${kl(u)} = ${de(a + l * u)}?`, l, `λ · ${kl(u)} = ${de(l * u)} ⇒ λ = ${de(l)}`, { lab: ['λ ='] }); },
    () => { const a = [r(1, 3), r(1, 3), r(1, 3)], k = pk([2, 3, -1]); return JN(`Sind ${vk(...a)} und ${vk(...a.map(v => v * k))} Vielfache voneinander?`, true, `Faktor ${de(k)}`); },
    () => { const a = [1, 2, 3], b = [2, 4, 5]; return JN(`Sind ${vk(...a)} und ${vk(...b)} Vielfache voneinander?`, false, 'Der Faktor müsste 2 sein, aber 2 · 3 ≠ 5.'); },
    () => { const x = rz(-4, 4), y = rz(-4, 4), a = r(1, 3); return Z(`Löse: ${X} + <i>y</i> = ${de(x + y)} und ${X} − <i>y</i> = ${de(x - y)}.`, [x, y], `${X} = ${de(x)}, <i>y</i> = ${de(y)}`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); }
  ], [
    () => { const A = p3(), u = p3(), l = rz(-2, 2); return Z(`${gl(A, u)}. Welcher Punkt gehört zu λ = ${de(l)}?`, A.map((a, i) => a + l * u[i]), `(${A.map((a, i) => de(a + l * u[i])).join(' | ')})`, { lab: l3 }); },
    () => { const A = p3(), u = [r(1, 2), r(1, 2), r(1, 2)], l = rz(-2, 3), ok = r(0, 1); const Pp = A.map((a, i) => a + l * u[i] + (!ok && i === 2 ? 1 : 0)); return JN(`Liegt ${pt('P', Pp)} auf ${gl(A, u)}?`, !!ok, ok ? `λ = ${de(l)} passt in allen drei Zeilen.` : 'Aus den ersten beiden Zeilen folgt dasselbe λ, die dritte Zeile passt nicht.'); },
    () => { const A = p3(), B = p3(); return Z(`Gerade durch ${pt('A', A)} und ${pt('B', B)}: Gib einen Richtungsvektor an (B − A).`, B.map((v, i) => v - A[i]), `${vk(...B.map((v, i) => v - A[i]))}`, { lab: k3 }); },
    () => W('Zwei Geraden haben parallele Richtungsvektoren und keinen gemeinsamen Punkt. Wie liegen sie?', 'echt parallel', ['identisch', 'windschief', 'schneidend'], 'Parallele Richtungen, aber verschiedene Geraden.'),
    () => W('Zwei Geraden haben nicht parallele Richtungsvektoren und keinen gemeinsamen Punkt. Wie liegen sie?', 'windschief', ['echt parallel', 'identisch', 'schneidend'], 'Im Raum können Geraden aneinander vorbeilaufen.')
  ], [
    () => { const S = p3(), u = [1, 0, 1], v = [0, 1, r(1, 2)], l = rz(-2, 2), m = rz(-2, 2); const A = S.map((s, i) => s - l * u[i]), B = S.map((s, i) => s - m * v[i]); return Z(`Schnittpunkt von ${gl(A, u)} und <i>h</i>: <i>X</i> = ${vk(...B)} + μ · ${vk(...v)}?`, S, `λ = ${de(l)}, μ = ${de(m)}: S(${S.map(de).join(' | ')})`, { lab: l3 }); },
    () => { const A = p3(), u = [r(1, 2), r(1, 2), r(1, 2)], k = pk([2, -1, 3]); const B = A.map((a, i) => a + u[i]); return W(`${gl(A, u)} und <i>h</i>: <i>X</i> = ${vk(...B)} + μ · ${vk(...u.map(v => v * k))}. Lage?`, 'identisch', ['echt parallel', 'windschief', 'schneidend'], 'Richtungen parallel, und der Aufpunkt von h liegt auf g (λ = 1).'); },
    () => { const A = p3(), u = [r(1, 2), r(1, 2), r(1, 2)], k = pk([2, -1, 3]); const B = A.map((a, i) => a + (i === 0 ? 1 : 0)); return W(`${gl(A, u)} und <i>h</i>: <i>X</i> = ${vk(...B)} + μ · ${vk(...u.map(v => v * k))}. Lage?`, u[1] === u[2] && u[0] !== u[1] ? 'echt parallel' : 'echt parallel', ['identisch', 'windschief', 'schneidend'], 'Richtungen parallel; der Aufpunkt von h liegt nicht auf g.'); },
    () => Z(`Spurpunkt von ${gl([1, 2, 2], [1, 1, -1])} mit der <i>x</i>₁<i>x</i>₂-Ebene (<i>x</i>₃ = 0)?`, [3, 4, 0], 'Aus 2 − λ = 0 folgt λ = 2: (3 | 4 | 0)', { lab: l3 }),
    () => { const A = p3(), u = [r(1, 2), r(1, 2), r(1, 2)]; return Z(`${gl(A, u)}. Für welches λ ist die 1. Koordinate ${de(A[0] + 2 * u[0])}?`, 2, `${de(A[0])} + λ · ${u[0]} = ${de(A[0] + 2 * u[0])} ⇒ λ = 2`, { lab: ['λ ='] }); }
  ]]);

  /* ---------- 8 Ebenen ---------- */
  const kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  st.push([[
    () => { const a = p3(), b = p3(); return Z(`Berechne ${vk(...a)} ∘ ${vk(...b)}.`, sk(a, b), a.map((v, i) => `${i ? kl(v) : de(v)} · ${kl(b[i])}`).join(' + ') + ` = ${de(sk(a, b))}`, { lab: ['Ergebnis ='] }); },
    () => { const a = [r(-2, 2), r(-2, 2), r(1, 2)], b = [r(1, 2), r(-2, 2), r(-1, 2)]; return Z(`Berechne ${vk(...a)} × ${vk(...b)}.`, kr(a, b), `${vk(...kr(a, b))}`, { lab: k3 }); },
    () => { const A = p3(), v = p3(); return Z(`Von ${pt('A', A)} wird ${vk(...v)} angetragen. Endpunkt?`, A.map((a, i) => a + v[i]), `(${A.map((a, i) => de(a + v[i])).join(' | ')})`, { lab: k3 }); },
    () => W('Wozu dient das Vektorprodukt zweier Vektoren?', 'Es liefert einen Vektor, der auf beiden senkrecht steht.', ['Es liefert den Winkel zwischen ihnen.', 'Es liefert ihre Summe.', 'Es prüft, ob sie gleich lang sind.'], 'So findet man einen Normalenvektor.'),
    () => { const a = [r(1, 3), r(1, 3), 0]; return JN(`Steht ${vk(...a)} senkrecht auf ${vk(0, 0, 1)}?`, true, 'Skalarprodukt 0.'); }
  ], [
    () => { const n = [r(1, 3), rz(-2, 2), r(1, 3)], A = p3(); return Z(`Ebene mit Normalenvektor ${vk(...n)} durch ${pt('A', A)}: ${kol(n)} = <i>d</i>. Bestimme <i>d</i>.`, sk(n, A), `<i>d</i> = ${vk(...n)} ∘ ${vk(...A)} = ${de(sk(n, A))}`, { lab: ['<i>d</i> ='] }); },
    () => { const n = [r(1, 3), rz(-2, 2), r(1, 3)], A = p3(), ok = r(0, 1); const Pp = ok ? A : A.map((a, i) => a + (i === 2 ? 1 : 0)); return JN(`Liegt ${pt('P', Pp)} in <i>E</i>: ${ko(n, sk(n, A))}?`, !!ok, `Einsetzen ergibt ${de(sk(n, Pp))}${ok ? '' : ' ≠ ' + de(sk(n, A))}.`); },
    () => { const n = [r(1, 4), rz(-3, 3) || 1, r(1, 4)], d = rz(-9, 9); return Z(`Gib einen Normalenvektor von <i>E</i>: ${ko(n, d)} an.`, n, `Die Koeffizienten: ${vk(...n)}`, { lab: k3 }); },
    () => W('Was braucht eine Ebene in Parameterform?', 'einen Aufpunkt und zwei nicht parallele Richtungsvektoren', ['einen Punkt und einen Richtungsvektor', 'zwei Punkte', 'nur einen Normalenvektor'], '<i>X</i> = <i>A</i> + λ · <i>u</i> + μ · <i>v</i>.'),
    () => { const n = [r(1, 3), r(1, 3), r(1, 3)], d = r(2, 9); return Z(`Wo schneidet <i>E</i>: ${ko([n[0], n[1], n[2]], n[0] * d)} die <i>x</i>₁-Achse?`, d, `<i>x</i>₂ = <i>x</i>₃ = 0 ⇒ <i>x</i>₁ = ${d}`, { lab: ['<i>x</i>₁ ='] }); }
  ], [
    () => { const u = [1, 0, r(1, 2)], v = [0, 1, r(1, 2)]; return Z(`<i>E</i>: <i>X</i> = ${vk(0, 0, 0)} + λ · ${vk(...u)} + μ · ${vk(...v)}. Normalenvektor mit dem Vektorprodukt?`, kr(u, v), `${vk(...kr(u, v))}`, { lab: k3 }); },
    () => { const u = [1, 0, r(1, 2)], v = [0, 1, r(1, 2)], A = p3(), n = kr(u, v); return Z(`<i>E</i>: <i>X</i> = ${vk(...A)} + λ · ${vk(...u)} + μ · ${vk(...v)}. Koordinatenform ${kol(n)} = <i>d</i>. Bestimme <i>d</i>.`, sk(n, A), `<i>d</i> = ${vk(...n)} ∘ ${vk(...A)} = ${de(sk(n, A))}`, { lab: ['<i>d</i> ='] }); },
    () => { const a = pk([2, 3, 6]), b = pk([2, 3, 6]), c = pk([2, 3, 6]), L = a * b * c / (a === b && b === c ? a * a : 1); const d = 6; return Z(`<i>E</i> schneidet die Achsen in (${a} | 0 | 0), (0 | ${b} | 0), (0 | 0 | ${c}). Koordinatenform ${fs('<i>x</i>₁', a)} + ${fs('<i>x</i>₂', b)} + ${fs('<i>x</i>₃', c)} = <i>d</i>. Bestimme <i>d</i>.`, 1, 'Achsenabschnittsform: <i>d</i> = 1', { lab: ['<i>d</i> ='] }); },
    () => { const A = [r(0, 2), 0, 0], B = [0, r(1, 2), 0], C = [0, 0, r(1, 2)]; const n = kr(B.map((v, i) => v - A[i]), C.map((v, i) => v - A[i])); return Z(`Ebene durch ${pt('A', A.map(v => v || 0))}, ${pt('B', B)}, ${pt('C', C)}: Normalenvektor (B − A) × (C − A)?`, n, `${vk(...n)}`, { lab: k3 }); },
    () => W('Welche Ebene ist zur <i>x</i>₁<i>x</i>₂-Ebene parallel?', '<i>x</i>₃ = 4', ['<i>x</i>₁ = 4', '<i>x</i>₁ + <i>x</i>₂ = 4', '<i>x</i>₂ = 4'], 'Normalenvektor in <i>x</i>₃-Richtung.')
  ]]);

  /* ---------- 9 Ebenen: Lage und Winkel ---------- */
  st.push([[
    () => { const n = [r(1, 3), r(1, 3), r(1, 3)], Pp = p3(); return Z(`Setze ${pt('P', Pp)} in ${kol(n)} ein.`, sk(n, Pp), `${de(sk(n, Pp))}`, { lab: ['Ergebnis ='] }); },
    () => W('Welcher Winkel hat den Kosinus 0,5?', '60°', ['30°', '45°', '90°'], 'cos 60° = 0,5.'),
    () => W('Welcher Winkel hat den Sinus 0,5?', '30°', ['60°', '45°', '90°'], 'sin 30° = 0,5.'),
    () => { const [x, y, z, l] = pyth(); return Z(`Betrag von ${vk(x, y, z)}?`, l, `√${l * l} = ${l}`, { lab: ['Betrag ='] }); },
    () => W(`In der Ebenengleichung <i>x</i>₃ = 2 fehlen <i>x</i>₁ und <i>x</i>₂. Wie liegt die Ebene?`, 'parallel zur <i>x</i>₁<i>x</i>₂-Ebene', ['senkrecht zur <i>x</i>₁<i>x</i>₂-Ebene', 'durch den Ursprung', 'parallel zur <i>x</i>₃-Achse'], 'Alle Punkte haben die Höhe 2.')
  ], [
    () => { const t = rz(-3, 3), A = [1, 1, 0], u = [1, 0, 1], d = A[0] + A[1] + A[2] + 2 * t; return Z(`Wo durchstößt ${gl(A, u)} die Ebene <i>E</i>: <i>x</i>₁ + <i>x</i>₂ + <i>x</i>₃ = ${de(d)}?`, A.map((a, i) => a + t * u[i]), `2 + 2λ = ${de(d)} ⇒ λ = ${de(t)}: (${A.map((a, i) => de(a + t * u[i])).join(' | ')})`, { lab: l3 }); },
    () => { const n = [r(1, 2), r(1, 2), r(1, 2)], u = [n[1], -n[0], 0]; return W(`<i>g</i> hat den Richtungsvektor ${vk(...u)}, <i>E</i> den Normalenvektor ${vk(...n)}. Was gilt?`, '<i>g</i> ist parallel zu <i>E</i> oder liegt in <i>E</i>.', ['<i>g</i> steht senkrecht auf <i>E</i>.', '<i>g</i> schneidet <i>E</i> in einem Punkt.'], 'Richtungsvektor ⊥ Normalenvektor (Skalarprodukt 0).'); },
    () => { const n = [r(1, 3), r(1, 3), r(1, 3)], k = pk([2, -1]); return W(`<i>E</i>: ${ko(n, 1)} und <i>F</i>: ${ko(n.map(v => v * k), 5)}. Lage?`, 'parallel', ['schneiden sich', 'identisch', 'senkrecht'], 'Normalenvektoren parallel, Gleichungen keine Vielfachen.'); },
    () => W(`Winkel zwischen den Ebenen <i>x</i>₁ = 1 und <i>x</i>₂ = 1?`, '90°', ['0°', '45°', '60°'], `${vk(1, 0, 0)} ∘ ${vk(0, 1, 0)} = 0`),
    () => W('Fehlt in der Koordinatenform <i>x</i>₃, dann liegt die Ebene …', 'parallel zur <i>x</i>₃-Achse.', ['parallel zur <i>x</i>₁<i>x</i>₂-Ebene.', 'durch den Ursprung.', 'senkrecht zur <i>x</i>₃-Achse.'], 'Der Normalenvektor hat keinen <i>x</i>₃-Anteil.')
  ], [
    () => Z(`Schnittwinkel der Ebenen <i>x</i>₁ + <i>x</i>₂ = 0 und <i>x</i>₂ + <i>x</i>₃ = 0?`, 60, `cos φ = ${fs(1, '√2 · √2')} = 0,5 ⇒ 60°`, { u: '°' }),
    () => Z(`Schnittwinkel zwischen der Geraden mit Richtung ${vk(0, 0, 1)} und der Ebene <i>x</i>₃ = 0?`, 90, 'Richtungsvektor parallel zum Normalenvektor: 90°', { u: '°' }),
    () => Z(`Schnittwinkel zwischen der Geraden mit Richtung ${vk(1, 0, 1)} und der Ebene <i>x</i>₃ = 0? (sin φ = …)`, 45, `sin φ = ${fs(1, '√2')} ⇒ 45°`, { u: '°' }),
    () => { const t = rz(-2, 2), A = [0, 0, 1], u = [1, 2, 2]; return Z(`Wo durchstößt ${gl(A, u)} die Ebene <i>x</i>₃ = ${1 + 2 * t}?`, A.map((a, i) => a + t * u[i]), `1 + 2λ = ${1 + 2 * t} ⇒ λ = ${de(t)}`, { lab: l3 }); },
    () => { const n = [1, 2, 2]; return W(`Unter welchem Winkel schneidet die Ebene ${ko(n, 4)} die <i>x</i>₁<i>x</i>₂-Ebene? Kosinus?`, `cos φ = ${fs(2, 3)}`, [`cos φ = ${fs(1, 3)}`, 'cos φ = 0', 'cos φ = 1'], `Normalenvektoren (1 | 2 | 2) und (0 | 0 | 1): cos φ = ${fs(2, '3 · 1')} = ${fs(2, 3)}`); }
  ]]);

  /* ---------- 10 Abstände und Kugel ---------- */
  st.push([[
    () => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); return Z(`Rechtwinkliges Dreieck mit den Katheten ${a} und ${b}. Hypotenuse?`, c, `√(${a * a} + ${b * b}) = ${c}`, { lab: ['<i>c</i> ='] }); },
    () => { const [x, y, z, l] = pyth(); return Z(`Wie lang ist ${vk(x, -y, z)}?`, l, `√${l * l} = ${l}`, { lab: ['Länge ='] }); },
    () => { const A = p3(), [x, y, z, l] = pyth(); const B = [A[0] + x, A[1] - y, A[2] + z]; return Z(`Abstand von ${pt('A', A)} und ${pt('B', B)}?`, l, `|${vk(x, -y, z)}| = ${l}`, { lab: ['<i>d</i> ='] }); },
    () => { const a = p3(); const b = [a[1], -a[0], 0]; return Z(`Skalarprodukt ${vk(...a)} ∘ ${vk(...b)}?`, 0, 'Die Vektoren stehen senkrecht.', { lab: ['Ergebnis ='] }); },
    () => W('Was ist der Abstand eines Punktes von einer Ebene?', 'die Länge des Lotes vom Punkt auf die Ebene', ['der Abstand zum Ursprung', 'der Abstand zum Aufpunkt', 'die Länge des Normalenvektors'], 'Kürzeste Verbindung: senkrecht.')
  ], [
    () => { const [a, b, c, l] = pyth(), Pp = p3(), d0 = sk([a, b, c], Pp) - l * r(1, 3); return Z(`Abstand von ${pt('P', Pp)} zu <i>E</i>: ${ko([a, b, c], d0)} (Hesse: durch |<i>n</i>| = ${l} teilen)?`, Math.abs(sk([a, b, c], Pp) - d0) / l, `${fs('|' + de(sk([a, b, c], Pp)) + ' − ' + kl(d0) + '|', l)} = ${de(Math.abs(sk([a, b, c], Pp) - d0) / l)}`, { lab: ['<i>d</i> ='] }); },
    () => { const M = p3(), r0 = r(1, 5); return Z(`Kugel um ${pt('M', M)} mit Radius ${r0}. Welche Zahl steht rechts in (<i>x</i>₁ − …)² + (<i>x</i>₂ − …)² + (<i>x</i>₃ − …)² = …?`, r0 * r0, `<i>r</i>² = ${r0 * r0}`, { lab: ['<i>r</i>² ='] }); },
    () => { const M = p3(), [x, y, z, l] = pyth(); const Pp = [M[0] + x, M[1] + y, M[2] - z], rr = l + pk([-1, 0, 1]); return W(`Kugel um ${pt('M', M)} mit Radius ${rr}. Wo liegt ${pt('P', Pp)}?`, rr > l ? 'innerhalb der Kugel' : rr === l ? 'auf der Kugel' : 'außerhalb der Kugel', ['innerhalb der Kugel', 'auf der Kugel', 'außerhalb der Kugel'].filter(t => t !== (rr > l ? 'innerhalb der Kugel' : rr === l ? 'auf der Kugel' : 'außerhalb der Kugel')), `|MP| = ${l}, Radius ${rr}`); },
    () => { const d = r(1, 9), k = pk([1, 2, 3]); return Z(`Abstand des Ursprungs von <i>E</i>: <i>x</i>₃ = ${d}?`, d, `Die Ebene liegt in Höhe ${d}.`, { lab: ['<i>d</i> ='] }); },
    () => { const M = p3(), r0 = r(2, 5), d = r0 + rz(-1, 1); return W(`Kugel um ${pt('M', M)}, Radius ${r0}. Eine Ebene hat von M den Abstand ${d}. Was gilt?`, d < r0 ? 'Sie schneidet die Kugel in einem Kreis.' : d === r0 ? 'Sie berührt die Kugel.' : 'Sie hat keinen Punkt mit der Kugel gemeinsam.', ['Sie schneidet die Kugel in einem Kreis.', 'Sie berührt die Kugel.', 'Sie hat keinen Punkt mit der Kugel gemeinsam.'].filter(t => t !== (d < r0 ? 'Sie schneidet die Kugel in einem Kreis.' : d === r0 ? 'Sie berührt die Kugel.' : 'Sie hat keinen Punkt mit der Kugel gemeinsam.')), `Abstand ${d} ${d < r0 ? '&lt;' : d === r0 ? '=' : '&gt;'} Radius ${r0}`); }
  ], [
    () => { const r0 = pk([5, 10, 13]), d = r0 === 5 ? 3 : r0 === 10 ? 6 : 5; return Z(`Kugel mit Radius ${r0}, Ebene im Abstand ${d} vom Mittelpunkt. Radius des Schnittkreises?`, Math.sqrt(r0 * r0 - d * d), `√(${r0 * r0} − ${d * d}) = ${Math.sqrt(r0 * r0 - d * d)}`, { lab: ['ρ ='] }); },
    () => { const [a, b, c, l] = pyth(); const M = p3(), d0 = sk([a, b, c], M) + l * r(1, 3); return Z(`Kugel um ${pt('M', M)} berührt <i>E</i>: ${ko([a, b, c], d0)}. Radius?`, (d0 - sk([a, b, c], M)) / l, `Abstand M–E: ${fs('|' + de(sk([a, b, c], M)) + ' − ' + kl(d0) + '|', l)} = ${de((d0 - sk([a, b, c], M)) / l)}`, { lab: ['<i>r</i> ='] }); },
    () => Z(`Abstand von P(3 | 1 | −1) zur Geraden ${gl([0, 0, 0], [1, 0, 1])}?`, 3, `Lotfuß F(1 | 0 | 1) (λ = 1, denn ${vk(2, 1, -2)} ⊥ ${vk(1, 0, 1)}), |FP| = |${vk(2, 1, -2)}| = 3`, { lab: ['<i>d</i> ='] }),
    () => Z(`Abstand von P(0 | 2 | 0) zur Geraden ${gl([0, 0, 0], [1, 0, 0])}?`, 2, `Lotfuß F(0 | 0 | 0), |FP| = 2`, { lab: ['<i>d</i> ='] }),
    () => { const [a, b, c, l] = pyth(), d1 = r(1, 5) * l, d2 = d1 + r(1, 3) * l; return Z(`Abstand der parallelen Ebenen ${ko([a, b, c], d1)} und ${ko([a, b, c], d2)}?`, (d2 - d1) / l, `${fs(d2 - d1, l)} = ${(d2 - d1) / l}`, { lab: ['<i>d</i> ='] }); }
  ]]);

  /* ---------- 11 Anwendungen der Analysis ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 6); return Z(`Volumen eines Quaders ${a} × ${b} × ${c}?`, a * b * c, `${a * b * c}`, { lab: ['<i>V</i> ='] }); },
    () => { const a = rz(-5, 5); return Z(`An welcher Stelle hat ${f()} = ${quad(1, -2 * a, 0)} seinen Tiefpunkt?`, a, `${ab()} = ${lin(2, -2 * a)} = 0 ⇒ ${X} = ${de(a)}`, { lab: lx }); },
    () => { const a = rz(-4, 4), b = rz(-6, 6); return Z(`Die Parabel <i>y</i> = <i>a</i>${X}² geht durch (2 | ${de(4 * a)}). Bestimme <i>a</i>.`, a, `<i>a</i> · 4 = ${de(4 * a)}`, { lab: ['<i>a</i> ='] }); },
    () => { const s = 2 * r(2, 6); return Z(`Ein Rechteck hat den Umfang ${2 * s}. Wie lang ist die zweite Seite, wenn die erste ${X} ist? Gib sie für ${X} = 1 an.`, s - 1, `${s} − ${X}, bei 1: ${s - 1}`, { lab: ['Seite ='] }); },
    () => { const x = rz(-4, 4), y = rz(-4, 4); return Z(`Löse: <i>a</i> + <i>b</i> = ${de(x + y)}, <i>a</i> − <i>b</i> = ${de(x - y)}.`, [x, y], `<i>a</i> = ${de(x)}, <i>b</i> = ${de(y)}`, { lab: ['<i>a</i> =', '<i>b</i> ='] }); }
  ], [
    () => { const u = 4 * r(2, 6); return Z(`Ein Rechteck hat den Umfang ${u}. Bei welcher Seitenlänge ${X} ist der Flächeninhalt maximal?`, u / 4, `<i>A</i>(${X}) = ${X}(${u / 2} − ${X}), <i>A</i> ′ = ${u / 2} − 2${X} = 0 ⇒ ${X} = ${u / 4}`, { lab: lx }); },
    () => { const a = rz(-3, 3) || 1, b = rz(-3, 3); return Z(`Die Parabel <i>f</i>(${X}) = <i>a</i>${X}² + <i>b</i>${X} geht durch (1 | ${de(a + b)}) und (2 | ${de(4 * a + 2 * b)}). Bestimme <i>a</i> und <i>b</i>.`, [a, b], `<i>a</i> + <i>b</i> = ${de(a + b)}, 4<i>a</i> + 2<i>b</i> = ${de(4 * a + 2 * b)} ⇒ <i>a</i> = ${de(a)}, <i>b</i> = ${de(b)}`, { lab: ['<i>a</i> =', '<i>b</i> ='] }); },
    () => { const h = rz(1, 4), y = rz(-4, 4) || 2; return Z(`Die Parabel <i>f</i>(${X}) = <i>a</i>${X}² + <i>b</i>${X} hat den Scheitel H(${h} | ${de(-y * h * h)}). Bestimme <i>a</i> und <i>b</i>.`, [y, -2 * y * h], `${ab('f', h)} = 2<i>a</i> · ${h} + <i>b</i> = 0 und <i>f</i>(${h}) = ${de(-y * h * h)} ⇒ <i>a</i> = ${de(y)}, <i>b</i> = ${de(-2 * y * h)}`, { lab: ['<i>a</i> =', '<i>b</i> ='] }); },
    () => { const s = pk([12, 18, 24]); return Z(`Aus einem quadratischen Karton mit ${s} cm Seitenlänge werden an den Ecken Quadrate der Seite ${X} herausgeschnitten. Wie lautet die Bodenseite für ${X} = 2?`, s - 4, `${s} − 2 · 2 = ${s - 4}`, { u: 'cm' }); },
    () => W('Wie findet man das Maximum einer Zielfunktion auf einem Intervall?', 'Extremstellen im Inneren und die Randwerte vergleichen', ['nur die Nullstellen bestimmen', 'nur den linken Rand nehmen', 'nur den Wendepunkt bestimmen'], 'Das Maximum kann auch am Rand liegen.')
  ], [
    () => { const s = pk([12, 18, 24]); return Z(`Karton mit ${s} cm Seitenlänge, Schachtel <i>V</i>(${X}) = ${X}(${s} − 2${X})². Bei welchem ${X} ist das Volumen maximal?`, s / 6, `<i>V</i> ′(${X}) = (${s} − 2${X})(${s} − 6${X}) = 0 ⇒ ${X} = ${s / 6} (${X} = ${s / 2} ergibt kein Volumen)`, { u: 'cm' }); },
    () => { const s = pk([12, 18]); return Z(`Karton ${s} cm, <i>V</i>(${X}) = ${X}(${s} − 2${X})². Wie groß ist das maximale Volumen?`, (s / 6) * (s - s / 3) ** 2, `<i>V</i>(${s / 6}) = ${s / 6} · ${(2 * s / 3) ** 2} = ${(s / 6) * (2 * s / 3) ** 2}`, { u: 'cm³' }); },
    () => { const A = pk([16, 36, 64]); return Z(`Ein Rechteck hat den Flächeninhalt ${A}. Bei welcher Seitenlänge ${X} ist der Umfang minimal?`, Math.sqrt(A), `<i>U</i>(${X}) = 2${X} + ${fs(2 * A, X)}, <i>U</i> ′ = 2 − ${fs(2 * A, X + '²')} = 0 ⇒ ${X} = ${Math.sqrt(A)}`, { lab: lx }); },
    () => { const a = pk([1, 2, -1]); return Z(`Gesucht ist <i>f</i>(${X}) = <i>a</i>${X}³ + <i>b</i>${X} mit <i>f</i>(1) = ${de(a + 3 * a * -1 + 0)} und ${ab('f', 1)} = 0. Bestimme <i>a</i> und <i>b</i>.`, [a, -3 * a], `<i>a</i> + <i>b</i> = ${de(-2 * a)}, 3<i>a</i> + <i>b</i> = 0 ⇒ <i>a</i> = ${de(a)}, <i>b</i> = ${de(-3 * a)}`, { lab: ['<i>a</i> =', '<i>b</i> ='] }); },
    () => { const k = pk([2, 4, 6]); return Z(`Unter der Parabel <i>y</i> = ${k * k} − ${X}² steht ein Rechteck mit Ecken (±<i>u</i> | 0) und (±<i>u</i> | ${k * k} − <i>u</i>²). Für welches <i>u</i> ist die Fläche <i>A</i>(<i>u</i>) = 2<i>u</i>(${k * k} − <i>u</i>²) maximal? (Wert auf zwei Dezimalen)`, k / Math.sqrt(3), `<i>A</i> ′ = ${2 * k * k} − 6<i>u</i>² = 0 ⇒ <i>u</i> = ${fs(k, '√3')} ≈ ${de(Math.round(k / Math.sqrt(3) * 100) / 100)}`, { lab: ['<i>u</i> ='], tol: .006 }); }
  ]]);

  return st;
})();
