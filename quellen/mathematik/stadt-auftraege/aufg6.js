/* Bauaufträge Mathematik 6: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG6 = (() => {
  const { r, rz, pk, mische, ggt, de, eu, kl, fs, fr, tab, Z, W, JN } = AH;
  const E = ['Ergebnis ='], B = { lab: E, bruch: 1 };
  const kgv = (a, b) => a * b / ggt(a, b);
  const glk = (z, n) => fs(z, n) + (fr(z, n) !== fs(z, n) ? ' = ' + fr(z, n) : '');
  const bruch = () => { const n = pk([2, 3, 4, 5, 6, 8, 10, 12]); return [r(1, n - 1), n]; };
  const st = [];

  /* ---------- 1 Bruchteile ---------- */
  st.push([[
    () => { const n = pk([2, 4, 5, 10]), g = n * r(2, 9); return Z(`${g} € werden gerecht an ${n} Kinder verteilt. Wie viel bekommt jedes?`, g / n, `${fs(g, n)} = ${g / n}`, { u: '€' }); },
    () => { const g = 2 * r(2, 20); return Z(`Wie viel ist die Hälfte von ${g}?`, g / 2, `${fs(g, 2)} = ${g / 2}`, { lab: E }); },
    () => { const g = 4 * r(2, 15); return Z(`Wie viel ist ein Viertel von ${g}?`, g / 4, `${fs(g, 4)} = ${g / 4}`, { lab: E }); },
    () => { const n = pk([3, 4, 6, 8]); return Z(`Ein Kreis ist in ${n} gleiche Teile geteilt. Wie viele Teile ergeben das Ganze?`, n, `${fs(n, n)} = 1`, { lab: ['Teile ='] }); },
    () => { const n = pk([2, 3, 4, 5]), k = r(2, 9); return Z(`Berechne ${n * k} geteilt durch ${n}.`, k, `${fs(n * k, n)} = ${k}`, { lab: E }); }
  ], [
    () => { const [z, n] = bruch(), g = n * r(2, 9); return Z(`Wie viel sind ${fs(z, n)} von ${g} €?`, g / n * z, z === 1 ? `${fs(g, n)} = ${g / n}` : `${fs(g, n)} = ${g / n}, mal ${z} = ${g / n * z}`, { u: '€' }); },
    () => { const n = pk([4, 5, 6, 8]), z = r(1, n - 1); return Z(`Ein Streifen hat ${n} gleiche Teile, ${z} sind gefärbt. Welcher Anteil ist gefärbt?`, z / n, `${glk(z, n)}`, B); },
    () => { const n = pk([4, 5, 6, 8]), z = r(1, n - 1); return Z(`Von ${n} gleichen Teilen sind ${z} gefärbt. Welcher Anteil ist nicht gefärbt?`, (n - z) / n, `${glk(n - z, n)}`, B); },
    () => { const n = pk([3, 4, 5]), z = r(1, n - 1), m = pk([60, 120]); return Z(`Wie viele Minuten sind ${fs(z, n)} h?`, m === 60 ? 60 * z / n : 60 * z / n, `${fs(60, n)} · ${z} = ${60 * z / n}`, { u: 'min' }); },
    () => { const n = pk([3, 4, 5]), z = r(1, n - 1), s = n * r(2, 6); return Z(`${fs(z, n)} einer Strecke sind ${z * s / n} m. Wie lang ist die ganze Strecke?`, s, `${fs(1, n)} = ${s / n} m, also ${n} · ${s / n} = ${s}`, { u: 'm' }); }
  ], [
    () => { const n = pk([3, 4, 5, 6]), z = r(1, n - 1), s = n * r(2, 10); return Z(`${fs(z, n)} eines Betrags sind ${z * s / n} €. Wie groß ist der ganze Betrag?`, s, `${fs(z * s / n, z)} · ${n} = ${s}`, { u: '€' }); },
    () => { const k = pk([3, 4, 5]), g = k * 12; return Z(`Eine Klasse hat ${g / 2} Kinder. ${fs(1, k)} davon fahren mit dem Bus, ${fs(1, 2)} gehen zu Fuß. Wie viele kommen anders?`, g / 2 - g / 2 / k - g / 4, `${g / 2} − ${g / 2 / k} − ${g / 4} = ${g / 2 - g / 2 / k - g / 4}`, { lab: ['Anzahl ='] }); },
    () => { const n = pk([3, 4, 5]); return Z(`Wie viele ${fs(1, n)} passen in 2 Ganze?`, 2 * n, `2 · ${n} = ${2 * n}`, { lab: ['Anzahl ='] }); },
    () => { const z = r(1, 3), n = z + r(1, 4); return W(`Was ist mehr: ${fs(z, n)} von 60 € oder ${fs(z, n + 1)} von 60 €?`, `${fs(z, n)} von 60 €`, [`${fs(z, n + 1)} von 60 €`, 'beides gleich viel'], 'Bei gleichem Zähler: kleinerer Nenner, größere Teile.'); },
    () => { const m = pk([[1, 4, 15], [3, 4, 45], [1, 3, 20], [2, 3, 40], [1, 6, 10]]); return Z(`Wie viele Minuten sind ${fs(m[0], m[1])} Stunde?`, m[2], `${fs(60, m[1])} · ${m[0]} = ${m[2]}`, { u: 'min' }); }
  ]]);

  /* ---------- 2 Erweitern, Kürzen, Ordnen ---------- */
  st.push([[
    () => { const a = pk([12, 18, 24, 30, 36]), b = pk([2, 3, 6]); return JN(`Ist ${a} durch ${b} teilbar?`, a % b === 0, `${fs(a, b)} = ${de(a / b)}`); },
    () => { const a = pk([12, 18, 24]), b = pk([8, 16, 20]); return Z(`Größter gemeinsamer Teiler von ${a} und ${b}?`, ggt(a, b), `ggT = ${ggt(a, b)}`, { lab: ['ggT ='] }); },
    () => { const a = pk([4, 6, 8]), b = pk([3, 6, 10]); return Z(`Kleinstes gemeinsames Vielfaches von ${a} und ${b}?`, kgv(a, b), `kgV = ${kgv(a, b)}`, { lab: ['kgV ='] }); },
    () => { const n = r(2, 9); return Z(`Wie viele Zweitel ergeben ${n} Ganze?`, 2 * n, `${2 * n}`, { lab: ['Anzahl ='] }); },
    () => { const k = r(2, 6); return Z(`Ein Drittel wird in ${k} gleiche Teile zerschnitten. Welchen Nenner hat ein Stück?`, 3 * k, `${fs(1, 3)} = ${fs(k, 3 * k)}`, { lab: ['Nenner ='] }); }
  ], [
    () => { const [z, n] = bruch(), k = r(2, 5); return Z(`Erweitere ${fs(z, n)} mit ${k}. Welcher Zähler ergibt sich?`, z * k, `${fs(z + ' · ' + k, n + ' · ' + k)} = ${fs(z * k, n * k)}`, { lab: ['Zähler ='] }); },
    () => { let z, n; do { n = pk([4, 6, 8, 9, 10, 12]); z = r(1, n - 1); } while (ggt(z, n) === 1); const k = r(2, 4); return Z(`Kürze ${fs(z * k, n * k)} vollständig.`, z / n, `${fs(z * k, n * k)} = ${fr(z, n)}`, B); },
    () => { const n = pk([5, 7, 8, 9]), a = r(1, n - 2), b = r(a + 1, n - 1); return W(`Welcher Bruch ist größer?`, fs(b, n), [fs(a, n)], 'Gleicher Nenner: der größere Zähler gewinnt.'); },
    () => { const [z, n] = bruch(), m = n * r(2, 4); return Z(`Erweitere ${fs(z, n)} auf den Nenner ${m}. Zähler?`, z * m / n, `Erweiterungszahl ${m / n}: ${fs(z * m / n, m)}`, { lab: ['Zähler ='] }); },
    () => { const z = r(5, 23), n = pk([2, 3, 4]); return Z(`Zwischen welchen ganzen Zahlen liegt ${fs(z, n)}? Gib die kleinere an.`, Math.floor(z / n), `${fs(z, n)} = ${de(Math.round(z / n * 100) / 100)}`, { lab: ['Zahl ='] }); }
  ], [
    () => { const p = pk([[3, 4, 5, 6], [2, 3, 3, 4], [3, 5, 2, 3], [5, 8, 3, 4]]); const v1 = p[0] / p[1], v2 = p[2] / p[3]; return W(`Welcher Bruch ist größer?`, v1 > v2 ? fs(p[0], p[1]) : fs(p[2], p[3]), [v1 > v2 ? fs(p[2], p[3]) : fs(p[0], p[1])], `Hauptnenner ${kgv(p[1], p[3])}: ${fs(p[0] * kgv(p[1], p[3]) / p[1], kgv(p[1], p[3]))} und ${fs(p[2] * kgv(p[1], p[3]) / p[3], kgv(p[1], p[3]))}`); },
    () => { const a = pk([4, 6, 8]), b = pk([3, 6, 9, 10]); return Z(`Hauptnenner von ${fs(1, a)} und ${fs(1, b)}?`, kgv(a, b), `kgV(${a}, ${b}) = ${kgv(a, b)}`, { lab: ['Hauptnenner ='] }); },
    () => { const n = pk([3, 4, 5]); return Z(`Welcher Bruch mit Nenner ${2 * n} liegt genau zwischen ${fs(1, n)} und ${fs(2, n)}? Gib den Zähler an.`, 3, `${fs(2, 2 * n)} und ${fs(4, 2 * n)}: dazwischen ${fs(3, 2 * n)}`, { lab: ['Zähler ='] }); },
    () => { const z = mische([[1, 2], [2, 3], [3, 4], [1, 3]]).slice(0, 3); const max = z.reduce((a, b) => a[0] / a[1] > b[0] / b[1] ? a : b); return W(`Welcher Bruch ist der größte?`, fs(...max), z.filter(v => v !== max).map(v => fs(...v)), 'Auf gleichen Nenner bringen und vergleichen.'); },
    () => { const z = r(2, 9) * 6, n = r(2, 9) * 6; const g = ggt(z, n); return Z(`Kürze ${fs(z, n)} vollständig. Mit welcher Zahl kürzt du?`, g, `ggT(${z}, ${n}) = ${g}: ${fr(z, n)}`, { lab: ['Kürzungszahl ='] }); }
  ]]);

  /* ---------- 3 Prozent: Hundertstel ---------- */
  st.push([[
    () => { const p = r(1, 99); return Z(`Wie viele Hundertstel sind ${p} %?`, p, `${p} % = ${fs(p, 100)}`, { lab: ['Hundertstel ='] }); },
    () => { const g = r(2, 9) * 100; return Z(`Wie viel ist ein Hundertstel von ${g}?`, g / 100, `${fs(g, 100)} = ${g / 100}`, { lab: E }); },
    () => { const g = r(2, 9) * 10; return Z(`Wie viel ist ein Zehntel von ${g}?`, g / 10, `${fs(g, 10)} = ${g / 10}`, { lab: E }); },
    () => Z('Wie viele Kästchen hat ein Hunderterfeld?', 100, '10 · 10 = 100', { lab: ['Kästchen ='] }),
    () => { const z = r(1, 99); return Z(`Von 100 Kästchen sind ${z} gefärbt. Wie viele sind nicht gefärbt?`, 100 - z, `${100 - z}`, { lab: ['Kästchen ='] }); }
  ], [
    () => { const [p, b] = pk([[50, [1, 2]], [25, [1, 4]], [75, [3, 4]], [20, [1, 5]], [10, [1, 10]]]); return Z(`Schreibe ${p} % als vollständig gekürzten Bruch.`, b[0] / b[1], `${fs(p, 100)} = ${fs(...b)}`, B); },
    () => { const g = r(2, 20) * 10; return Z(`Wie viel sind 10 % von ${g} €?`, g / 10, `${fs(g, 10)} = ${g / 10}`, { u: '€' }); },
    () => { const g = r(2, 20) * 10; return Z(`Wie viel sind 20 % von ${g} €?`, g / 5, `10 % = ${g / 10}, das Doppelte: ${g / 5}`, { u: '€' }); },
    () => { const g = 4 * r(2, 25); return Z(`Wie viel sind 25 % von ${g}?`, g / 4, `${fs(1, 4)} von ${g} = ${g / 4}`, { lab: E }); },
    () => { const g = 2 * r(2, 50); return Z(`Wie viel sind 50 % von ${g}?`, g / 2, `die Hälfte: ${g / 2}`, { lab: E }); }
  ], [
    () => { const g = 4 * r(2, 25); return Z(`Wie viel sind 75 % von ${g}?`, g * 3 / 4, `${fs(3, 4)} von ${g} = ${g * 3 / 4}`, { lab: E }); },
    () => { const [z, n] = pk([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [7, 20]]); return Z(`Wie viel Prozent sind ${fs(z, n)}?`, z / n * 100, `${fs(z, n)} = ${fs(z * 100 / n, 100)} = ${z * 100 / n} %`, { u: '%' }); },
    () => { const g = r(2, 20) * 10; return Z(`Wie viel sind 5 % von ${g} €?`, g / 20, `10 % = ${g / 10}, die Hälfte: ${de(g / 20)}`, { u: '€' }); },
    () => { const k = pk([20, 25, 40, 50]), z = k * r(1, 3); return Z(`${z} von ${k * 4} Kindern fahren Rad. Wie viel Prozent sind das?`, z / (k * 4) * 100, `${fs(z, k * 4)} = ${z / (k * 4) * 100} %`, { u: '%' }); },
    () => { const p = pk([10, 20, 25, 50]), w = r(2, 9) * (100 / p) / (100 / p) * r(1, 5); const g = w * 100 / p; return Z(`${p} % sind ${w} €. Wie groß ist das Ganze?`, g, `${fs(100, p)} · ${w} = ${g}`, { u: '€' }); }
  ]]);

  /* ---------- 4 Dezimalbrüche ---------- */
  st.push([[
    () => { const c = r(1, 99); return Z(`Schreibe ${c} Cent als Kommazahl in Euro.`, c / 100, `${eu(c / 100)} €`, { u: '€' }); },
    () => { const m = r(1, 9), c = r(1, 99); return Z(`Schreibe ${m} m ${c} cm als Kommazahl in Metern.`, m + c / 100, `${de(m + c / 100)} m`, { u: 'm' }); },
    () => { const z = r(1, 9); return Z(`Welche Ziffer steht in ${de(r(1, 9) + z / 10 + r(1, 9) / 100)} an der Zehntelstelle?`, 0, 'Platzhalter', { lab: ['Ziffer ='] }); },
    () => { const a = r(1, 99); return Z(`Wie viele Hundertstel sind ${de(a / 100)}?`, a, `${de(a / 100)} = ${fs(a, 100)}`, { lab: ['Hundertstel ='] }); },
    () => { const k = r(1, 9); return W(`Welche Zahl ist größer?`, de(k / 10), [de(k / 100)], `${de(k / 10)} = ${fs(k * 10, 100)}`); }
  ], [
    () => { const [z, n] = pk([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 20], [7, 25], [1, 8]]); return Z(`Schreibe ${fs(z, n)} als Dezimalbruch.`, z / n, `${fs(z, n)} = ${de(z / n)}`, { lab: E }); },
    () => { const d = pk([0.5, 0.25, 0.75, 0.2, 0.4, 0.6, 0.8]); return Z(`Schreibe ${de(d)} als vollständig gekürzten Bruch.`, d, `${de(d)} = ${fr(Math.round(d * 100), 100)}`, B); },
    () => { const a = r(1, 9) / 10 + r(1, 9) / 100, b = r(1, 9) / 10; return W('Welche Zahl ist größer?', de(Math.max(a, b)), [de(Math.min(a, b))].filter(v => v !== de(Math.max(a, b))).concat(a === b ? ['beide gleich'] : []), 'Stellenweise vergleichen: erst Zehntel, dann Hundertstel.'); },
    () => { const a = r(30, 39) / 100; return Z(`Welche Zahl liegt genau in der Mitte zwischen 0,3 und 0,4?`, 0.35, '0,30 und 0,40: Mitte 0,35', { lab: E }); },
    () => { const n = r(1, 9) + r(1, 999) / 1000; return Z(`Runde ${de(n)} auf zwei Nachkommastellen.`, Math.round(n * 100) / 100, `${de(Math.round(n * 100) / 100)}`, { lab: E }); }
  ], [
    () => { const g = pk([2, 3, 5]), n = pk([4, 8]); return Z(`${g} € werden gerecht an ${n} Kinder verteilt. Wie viel bekommt jedes (in €)?`, g / n, `${fs(g, n)} = ${de(g / n)}`, { u: '€' }); },
    () => Z(`Schreibe ${fs(1, 3)} als Dezimalbruch auf drei Nachkommastellen gerundet.`, 0.333, `0,333…`, { lab: E, tol: .0006 }),
    () => { const n = pk([3, 6, 9]), z = n === 3 ? 2 : n === 6 ? 1 : 4; return W(`Ist ${fs(z, n)} als Dezimalbruch endlich oder periodisch?`, 'periodisch', ['endlich'], 'Der gekürzte Nenner hat den Primfaktor 3.'); },
    () => { const a = r(1, 9) + r(1, 9) / 10; const b = a * 10; return Z(`Berechne ${de(a)} · 10.`, b, `Komma eine Stelle nach rechts: ${de(b)}`, { lab: E }); },
    () => { const a = r(10, 999); return Z(`Berechne ${fs(de(a / 10), 100)}.`, a / 1000, `Komma zwei Stellen nach links: ${de(a / 1000)}`, { lab: E }); }
  ]]);
  st[3][0][2] = () => { const e = r(1, 9), z = r(1, 9), h = r(1, 9); return Z(`Welche Ziffer steht in ${de(e + z / 10 + h / 100)} an der Zehntelstelle?`, z, `${de(e + z / 10 + h / 100)}: erste Stelle nach dem Komma`, { lab: ['Ziffer ='] }); };

  /* ---------- 5 Addieren und Subtrahieren ---------- */
  st.push([[
    () => { const n = pk([5, 7, 8, 9]), a = r(1, n - 2), b = r(1, n - 1 - a); return Z(`Berechne ${fs(a, n)} + ${fs(b, n)}.`, (a + b) / n, `${glk(a + b, n)}`, B); },
    () => { const n = pk([5, 7, 8, 9]), a = r(2, n - 1), b = r(1, a - 1); return Z(`Berechne ${fs(a, n)} − ${fs(b, n)}.`, (a - b) / n, `${glk(a - b, n)}`, B); },
    () => { const a = r(1, 9) + r(1, 9) / 10, b = r(1, 9) + r(1, 9) / 10; return Z(`Berechne ${de(a)} + ${de(b)}.`, a + b, `${de(a + b)}`, { lab: E }); },
    () => { const a = pk([2, 3, 4]), b = pk([6, 8, 10].filter(v => v !== a)); return Z(`Hauptnenner von ${fs(1, a)} und ${fs(1, b)}?`, kgv(a, b), `${kgv(a, b)}`, { lab: ['Hauptnenner ='] }); },
    () => { const z = r(1, 7); return Z(`Was fehlt von ${fs(z, 8)} bis zum Ganzen?`, (8 - z) / 8, `${glk(8 - z, 8)}`, B); }
  ], [
    () => { const p = pk([[1, 2, 1, 3], [1, 2, 1, 4], [3, 4, 1, 6], [2, 3, 1, 4], [1, 3, 1, 6]]); const v = p[0] / p[1] + p[2] / p[3], h = kgv(p[1], p[3]); return Z(`Berechne ${fs(p[0], p[1])} + ${fs(p[2], p[3])}.`, v, `${fs(p[0] * h / p[1], h)} + ${fs(p[2] * h / p[3], h)} = ${glk(p[0] * h / p[1] + p[2] * h / p[3], h)}`, B); },
    () => { const p = pk([[3, 4, 1, 6], [2, 3, 1, 4], [5, 6, 1, 4], [1, 2, 1, 3]]); const h = kgv(p[1], p[3]); return Z(`Berechne ${fs(p[0], p[1])} − ${fs(p[2], p[3])}.`, p[0] / p[1] - p[2] / p[3], `${fs(p[0] * h / p[1], h)} − ${fs(p[2] * h / p[3], h)} = ${glk(p[0] * h / p[1] - p[2] * h / p[3], h)}`, B); },
    () => { const a = r(1, 9) + r(10, 99) / 100, b = r(1, 9) / 10; return Z(`Berechne ${de(a)} + ${de(b)}.`, a + b, `${de(a)} + ${de(b)}0 = ${de(a + b)}`, { lab: E }); },
    () => { const a = r(5, 9) + r(1, 9) / 10, b = r(1, 4) + r(10, 99) / 100; return Z(`Berechne ${de(a)} − ${de(b)}.`, a - b, `${de(a - b)}`, { lab: E }); },
    () => { const g1 = r(1, 3), g2 = r(1, 3), z = pk([[1, 2, 1, 4], [1, 3, 1, 3], [1, 4, 1, 2]]); return Z(`Berechne ${g1} ${fs(z[0], z[1])} + ${g2} ${fs(z[2], z[3])}. Gib das Ergebnis als Dezimalzahl oder Bruch an.`, g1 + g2 + z[0] / z[1] + z[2] / z[3], `${g1 + g2} + ${fr(z[0] * kgv(z[1], z[3]) / z[1] + z[2] * kgv(z[1], z[3]) / z[3], kgv(z[1], z[3]))}`, { lab: E, bruch: 1, tol: .006 }); }
  ], [
    () => { const p = pk([[1, 2, 1, 3, 1, 6], [1, 4, 1, 3, 1, 6], [2, 3, 1, 4, 1, 12]]); const v = p[0] / p[1] + p[2] / p[3] - p[4] / p[5]; return Z(`Berechne ${fs(p[0], p[1])} + ${fs(p[2], p[3])} − ${fs(p[4], p[5])}.`, v, `${fr(Math.round(v * 12), 12)}`, B); },
    () => { const a = r(10, 50) + r(1, 9) / 10, b = r(1, 9) + r(1, 99) / 100, c = r(1, 9) / 10; return Z(`Berechne ${de(a)} − ${de(b)} + ${de(c)}.`, a - b + c, `${de(Math.round((a - b + c) * 100) / 100)}`, { lab: E }); },
    () => { const z = pk([[1, 4], [1, 3], [2, 5]]), t = pk([[1, 3], [1, 4], [1, 5]]); const rest = 1 - z[0] / z[1] - t[0] / t[1]; const h = kgv(z[1], t[1]); return Z(`Eine Pizza: ${fs(...z)} isst Anna, ${fs(...t)} isst Ben. Wie viel bleibt übrig?`, rest, `1 − ${fs(z[0] * h / z[1], h)} − ${fs(t[0] * h / t[1], h)} = ${fr(Math.round(rest * h), h)}`, B); },
    () => { const p = r(2, 9) + r(1, 99) / 100, q = r(2, 9) + r(1, 99) / 100; return Z(`Du kaufst für ${eu(p)} € und ${eu(q)} € ein und zahlst mit 20 €. Rückgeld?`, 20 - p - q, `20 − ${eu(p + q)} = ${eu(20 - p - q)}`, { u: '€' }); },
    () => { const a = pk([[1, 2], [2, 3], [3, 4]]), d = pk([0.25, 0.5, 0.2]); return Z(`Berechne ${fs(...a)} + ${de(d)} als Dezimalzahl (auf zwei Stellen gerundet).`, Math.round((a[0] / a[1] + d) * 100) / 100, `${de(Math.round(a[0] / a[1] * 100) / 100)} + ${de(d)}`, { lab: E, tol: .011 }); }
  ]]);

  /* ---------- 6 Multiplizieren und Dividieren ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne ${a} · ${b}.`, a * b, `${a * b}`, { lab: E }); },
    () => { const n = pk([2, 3, 4, 5]), k = r(2, 9); return Z(`Berechne ${k} · ${fs(1, n)} als Bruch.`, k / n, `${glk(k, n)}`, B); },
    () => { const [z, n] = bruch(); return Z(`Welcher Bruch ist der Kehrbruch von ${fs(z, n)}?`, n / z, `${fs(n, z)}`, B); },
    () => { const n = pk([2, 3, 4]); return Z(`Wie oft passt ${fs(1, n)} in 1 Ganzes?`, n, `${n}`, { lab: ['Anzahl ='] }); },
    () => { const a = r(2, 9) / 10, k = pk([10, 100]); return Z(`Berechne ${de(a)} · ${k}.`, a * k, `${de(a * k)}`, { lab: E }); }
  ], [
    () => { const [a, b] = [bruch(), bruch()]; return Z(`Berechne ${fs(...a)} · ${fs(...b)}.`, a[0] * b[0] / (a[1] * b[1]), `${fs(a[0] * b[0], a[1] * b[1])}${fr(a[0] * b[0], a[1] * b[1]) !== fs(a[0] * b[0], a[1] * b[1]) ? ' = ' + fr(a[0] * b[0], a[1] * b[1]) : ''}`, B); },
    () => { const n = pk([2, 3, 4]), g = r(2, 5); return Z(`Wie oft passt ${fs(1, n)} in ${g} Ganze?`, g * n, `${g} · ${n} = ${g * n}`, { lab: ['Anzahl ='] }); },
    () => { const a = bruch(), b = bruch(); return Z(`Berechne ${fs(...a)} geteilt durch ${fs(...b)}.`, a[0] * b[1] / (a[1] * b[0]), `${fs(...a)} · ${fs(b[1], b[0])} = ${fr(a[0] * b[1], a[1] * b[0])}`, B); },
    () => { const a = r(2, 9) / 10, b = r(2, 9) / 10; return Z(`Berechne ${de(a)} · ${de(b)}.`, a * b, `${a * 10} · ${b * 10} = ${Math.round(a * b * 100)}, zwei Nachkommastellen: ${de(a * b)}`, { lab: E }); },
    () => { const a = r(2, 9), b = pk([0.5, 0.2, 0.25]); return Z(`Berechne ${de(a)} geteilt durch ${de(b)}.`, a / b, `${de(a)} · ${de(1 / b)} = ${de(a / b)}`, { lab: E }); }
  ], [
    () => { const a = r(11, 49) / 10, b = r(2, 9); return Z(`Berechne ${de(a)} · ${b}.`, a * b, `${de(Math.round(a * b * 100) / 100)}`, { lab: E }); },
    () => { const q = r(11, 49) / 10, b = r(2, 9); return Z(`Berechne ${de(Math.round(q * b * 100) / 100)} geteilt durch ${b}.`, q, `${de(q)}`, { lab: E }); },
    () => { const p = pk([[3, 4], [2, 3], [5, 6]]), g = pk([12, 24, 36]); return Z(`Ein Brett ist ${g} dm lang. ${fs(...p)} davon werden abgesägt. Wie lang ist das abgesägte Stück?`, g * p[0] / p[1], `${fs(...p)} · ${g} = ${g * p[0] / p[1]}`, { u: 'dm' }); },
    () => { const l = pk([3, 4, 6]), s = pk([[3, 4], [1, 2], [1, 4]]); return Z(`Wie viele Stücke von ${fs(...s)} m erhält man aus ${l} m Band?`, l * s[1] / s[0], `${l} · ${fs(s[1], s[0])} = ${l * s[1] / s[0]}`, { lab: ['Stücke ='] }); },
    () => { const a = pk([0.4, 0.6, 1.2]), b = pk([0.2, 0.3]); return Z(`Berechne ${de(a)} geteilt durch ${de(b)}.`, a / b, `${fs(de(a), de(b))} = ${fs(Math.round(a * 10), Math.round(b * 10))} = ${de(a / b)}`, { lab: E, tol: .006 }); }
  ]]);

  /* ---------- 7 Potenzen und Terme ---------- */
  st.push([[
    () => { const b = r(2, 5), e = r(2, 3); return Z(`Berechne ${b}<sup>${e}</sup>.`, b ** e, `${b ** e}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} + ${b} · ${c}.`, a + b * c, `${a} + ${b * c} = ${a + b * c}`, { lab: E }); },
    () => { const e = r(2, 5); return Z(`Berechne 10<sup>${e}</sup>.`, 10 ** e, `${10 ** e}`, { lab: E }); },
    () => { const a = r(2, 9); return Z(`Berechne ${a}² − ${a}.`, a * a - a, `${a * a} − ${a} = ${a * a - a}`, { lab: E }); },
    () => W('Was wird in 2 + 3 · 4 zuerst gerechnet?', '3 · 4', ['2 + 3', 'von links nach rechts'], 'Punkt vor Strich.')
  ], [
    () => { const [z, n] = pk([[2, 3], [1, 2], [3, 4], [2, 5]]); return Z(`Berechne (${fs(z, n)})².`, (z / n) ** 2, `${fs(z * z, n * n)}`, B); },
    () => { const e = r(2, 3); return Z(`Berechne 0,1<sup>${e}</sup>.`, 0.1 ** e, `${de(0.1 ** e)}`, { lab: E, tol: 1e-7 }); },
    () => Z(`Berechne ${fs(1, 2)} + ${fs(1, 2)} · ${fs(1, 3)}.`, 2 / 3, `${fs(1, 2)} + ${fs(1, 6)} = ${fs(4, 6)} = ${fs(2, 3)}`, B),
    () => { const p = pk([[1, 2, 1, 3, 1, 4], [1, 3, 1, 4, 1, 6]]); return Z(`Rechne geschickt: ${fs(p[0], p[1])} · (${fs(p[2], p[3])} + ${fs(p[4], p[5])}).`, p[0] / p[1] * (p[2] / p[3] + p[4] / p[5]), `${fs(p[0], p[1])} · ${fr(Math.round((p[2] / p[3] + p[4] / p[5]) * 12), 12)} = ${fr(Math.round(p[0] / p[1] * (p[2] / p[3] + p[4] / p[5]) * 72), 72)}`, B); },
    () => { const [z, n] = pk([[2, 5], [3, 4], [2, 3]]), g = pk([30, 60, 120]); return Z(`Wie viel sind ${fs(z, n)} von ${g}?`, g * z / n, `${g * z / n}`, { lab: E }); }
  ], [
    () => { const a = r(2, 4); return Z(`Berechne (${fs(1, a)})³.`, 1 / a ** 3, `${fs(1, a ** 3)}`, B); },
    () => { const a = pk([0.2, 0.3, 0.5]); return Z(`Berechne ${de(a)}².`, a * a, `${de(a * a)}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne ${fs(a * b + a, a)} als ganze Zahl.`, b + 1, `${fs(a + ' · ' + (b + 1), a)} = ${b + 1}`, { lab: E }); },
    () => Z(`Berechne (${fs(1, 2)} + ${fs(1, 3)}) · 6.`, 5, `${fs(5, 6)} · 6 = 5`, { lab: E }),
    () => { const k = pk([2, 3, 4]); return Z(`In einer Tabelle wird von Zeile zu Zeile durch 10 geteilt: 1000, 100, 10, 1, … Welche Zahl steht ${k} Zeilen nach der 1?`, 10 ** -k, `${de(10 ** -k)}`, { lab: E, tol: 1e-7 }); }
  ]]);

  /* ---------- 8 Parallelogramm, Dreieck, Trapez ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Flächeninhalt eines Rechtecks ${a} cm × ${b} cm?`, a * b, `${a * b}`, { u: 'cm²' }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Ein Rechteck ${a} cm × ${b} cm wird längs der Diagonale geteilt. Flächeninhalt eines Dreiecks?`, a * b / 2, `${fs(a * b, 2)} = ${de(a * b / 2)}`, { u: 'cm²' }); },
    () => { const g = r(2, 9), h = r(2, 9); return Z(`Ein Parallelogramm wird zu einem Rechteck umgelegt. Grundseite ${g} cm, Höhe ${h} cm. Flächeninhalt?`, g * h, `${g} · ${h} = ${g * h}`, { u: 'cm²' }); },
    () => { const a = r(2, 9); return Z(`Ein Quadrat hat die Seitenlänge ${a} cm. Flächeninhalt?`, a * a, `${a * a}`, { u: 'cm²' }); },
    () => W('Was ist die Höhe eines Dreiecks?', 'der senkrechte Abstand einer Ecke von der gegenüberliegenden Seite', ['die längste Seite', 'die Summe der Seiten', 'der Abstand zweier Ecken'], 'Die Höhe steht senkrecht auf der Grundseite.')
  ], [
    () => { const g = r(2, 12), h = r(2, 12); return Z(`Dreieck: Grundseite ${g} cm, Höhe ${h} cm. Flächeninhalt?`, g * h / 2, `${fs(g + ' · ' + h, 2)} = ${de(g * h / 2)}`, { u: 'cm²' }); },
    () => { const g = r(2, 12), h = r(2, 12); return Z(`Parallelogramm: Grundseite ${g} m, Höhe ${h} m. Flächeninhalt?`, g * h, `${g * h}`, { u: 'm²' }); },
    () => { const a = r(3, 9), c = r(1, 6), h = 2 * r(1, 5); return Z(`Trapez: parallele Seiten ${a} cm und ${c} cm, Höhe ${h} cm. Flächeninhalt?`, (a + c) * h / 2, `${fs(`(${a} + ${c}) · ${h}`, 2)} = ${(a + c) * h / 2}`, { u: 'cm²' }); },
    () => { const A = 2 * r(6, 30), g = pk([4, 6, 8, 12].filter(v => (2 * A) % v === 0)) || 4; return Z(`Ein Dreieck hat den Flächeninhalt ${A} cm² und die Grundseite ${g} cm. Höhe?`, 2 * A / g, `${fs('2 · ' + A, g)} = ${de(2 * A / g)}`, { u: 'cm' }); },
    () => W('Bei einem stumpfwinkligen Dreieck kann die Höhe …', '… außerhalb des Dreiecks liegen.', ['… nie gezeichnet werden.', '… länger als jede Seite sein.', '… nur innen liegen.'], 'Man verlängert die Grundseite.')
  ], [
    () => { const g = r(4, 12), h = r(2, 8), g2 = r(2, 6); return Z(`Ein Grundstück besteht aus einem Rechteck ${g} m × ${h} m und einem Dreieck mit Grundseite ${g} m und Höhe ${g2 * 2} m. Gesamtfläche?`, g * h + g * g2, `${g * h} + ${g * g2} = ${g * h + g * g2}`, { u: 'm²' }); },
    () => { const a = r(3, 7), c = r(1, a - 1); return Z(`Ein Trapez hat die parallelen Seiten ${a} cm und ${c} cm und den Flächeninhalt ${de((a + c) * 2)} cm². Höhe?`, 4, `${fs('2 · ' + de((a + c) * 2), a + c)} = 4`, { u: 'cm' }); },
    () => { const g = r(2, 10), h = r(2, 10); return W(`Ein Dreieck und ein Parallelogramm haben dieselbe Grundseite ${g} cm und dieselbe Höhe ${h} cm. Was gilt?`, 'Das Dreieck ist halb so groß.', ['Beide sind gleich groß.', 'Das Dreieck ist doppelt so groß.'], 'Dreieck: Hälfte des Parallelogramms.'); },
    () => { const x = r(2, 6), y = r(2, 6); return Z(`Dreieck mit den Ecken A(0 | 0), B(${2 * x} | 0), C(${x} | ${y}) (Einheit cm). Flächeninhalt?`, x * y, `${fs(2 * x + ' · ' + y, 2)} = ${x * y}`, { u: 'cm²' }); },
    () => { const a = r(4, 10), b = r(4, 10), c = r(1, a - 2), d = r(1, b - 2); return Z(`Aus einem Rechteck ${a} cm × ${b} cm wird ein rechtwinkliges Dreieck mit den Katheten ${c} cm und ${d} cm abgeschnitten. Restfläche?`, a * b - c * d / 2, `${a * b} − ${de(c * d / 2)} = ${de(a * b - c * d / 2)}`, { u: 'cm²' }); }
  ]]);

  /* ---------- 9 Flächen vergleichen, Oberflächen ---------- */
  st.push([[
    () => { const g = r(2, 12), h = r(2, 12); return Z(`Dreieck mit Grundseite ${g} m und Höhe ${h} m. Flächeninhalt?`, g * h / 2, `${de(g * h / 2)}`, { u: 'm²' }); },
    () => { const a = r(2, 12), b = r(2, 12); return Z(`Rechteck ${a} m × ${b} m. Flächeninhalt?`, a * b, `${a * b}`, { u: 'm²' }); },
    () => { const m = r(2, 9); return Z(`Wie viele dm² sind ${m} m²?`, m * 100, `${m * 100}`, { u: 'dm²' }); },
    () => Z('Wie viele Flächen hat ein dreiseitiges Prisma?', 5, '2 Dreiecke und 3 Rechtecke.', { lab: ['Flächen ='] }),
    () => { const a = r(2, 6); return Z(`Oberfläche eines Würfels mit ${a} cm Kantenlänge?`, 6 * a * a, `6 · ${a * a} = ${6 * a * a}`, { u: 'cm²' }); }
  ], [
    () => { const b = r(4, 10), h1 = r(2, 4), h2 = r(1, 3) * 2; return Z(`Giebelwand: unten ein Rechteck ${b} m × ${h1} m, oben ein Dreieck mit Grundseite ${b} m und Höhe ${h2} m. Fläche?`, b * h1 + b * h2 / 2, `${b * h1} + ${de(b * h2 / 2)} = ${de(b * h1 + b * h2 / 2)}`, { u: 'm²' }); },
    () => { const a = r(5, 12), b = r(3, 8), f = r(1, 3), g = r(1, 2); return Z(`Eine Wand ${a} m × ${b} m hat ein Fenster ${f} m × ${g} m. Wie viel m² müssen gestrichen werden?`, a * b - f * g, `${a * b} − ${f * g} = ${a * b - f * g}`, { u: 'm²' }); },
    () => { const a = r(2, 6), b = r(2, 6), c = r(2, 6); return Z(`Oberfläche eines Quaders ${a} cm × ${b} cm × ${c} cm?`, 2 * (a * b + a * c + b * c), `${2 * (a * b + a * c + b * c)}`, { u: 'cm²' }); },
    () => { const a = 2 * r(2, 5), b = r(3, 6); return W(`Welche Figur hat den größeren Flächeninhalt: ein Rechteck ${a} cm × ${b} cm oder ein Dreieck mit Grundseite ${a} cm und Höhe ${2 * b} cm?`, 'beide gleich', ['das Rechteck', 'das Dreieck'], `${a * b} cm² und ${fs(a + ' · ' + 2 * b, 2)} = ${a * b} cm²`); },
    () => { const a = r(2, 9); return Z(`Ein Quadrat und ein Rechteck ${2 * a} cm × ${a} cm. Wie groß ist das Quadrat mit gleichem Flächeninhalt? Gib den Flächeninhalt an.`, 2 * a * a, `${2 * a} · ${a} = ${2 * a * a}`, { u: 'cm²' }); }
  ], [
    () => { const g = 2 * r(1, 3), h = r(2, 4), l = r(3, 6), s = Math.round(Math.sqrt((g / 2) ** 2 + h ** 2) * 10) / 10; return Z(`Ein Zelt (dreiseitiges Prisma) ist ${l} m lang. Giebel: Grundseite ${g} m, Höhe ${h} m. Wie groß sind beide Giebelflächen zusammen?`, g * h, `2 · ${fs(g + ' · ' + h, 2)} = ${g * h}`, { u: 'm²' }); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(2, 5); return Z(`Ein Karton ${a} dm × ${b} dm × ${c} dm wird beklebt (ohne Boden). Wie viel dm² Papier?`, a * b + 2 * (a * c + b * c), `${a * b} + ${2 * (a * c + b * c)} = ${a * b + 2 * (a * c + b * c)}`, { u: 'dm²' }); },
    () => { const a = r(2, 4), k = 2; return Z(`Ein Würfel (${a} cm) wird in jede Richtung doppelt so groß. Wie viel mal so groß wird die Oberfläche?`, 4, '2 · 2 = 4', { lab: ['Faktor ='] }); },
    () => { const A = r(2, 8) * 24; return Z(`Ein Würfel hat die Oberfläche ${A} cm². Wie groß ist eine Seitenfläche?`, A / 6, `${fs(A, 6)} = ${A / 6}`, { u: 'cm²' }); },
    () => { const l = r(3, 8), b = r(2, 5); return Z(`Ein Garten ${l} m × ${b} m soll Rollrasen bekommen. 1 m² kostet 4 €. Kosten?`, l * b * 4, `${l * b} · 4 = ${l * b * 4}`, { u: '€' }); }
  ]]);

  /* ---------- 10 Volumen ---------- */
  st.push([[
    () => { const a = r(2, 5), b = r(2, 5); return Z(`Eine Schicht besteht aus ${a} · ${b} Würfeln. Wie viele Würfel sind es?`, a * b, `${a * b}`, { lab: ['Würfel ='] }); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(2, 5); return Z(`${c} Schichten zu je ${a} · ${b} Würfeln. Wie viele Würfel insgesamt?`, a * b * c, `${a * b} · ${c} = ${a * b * c}`, { lab: ['Würfel ='] }); },
    () => Z('Wie viele cm³ hat ein dm³?', 1000, '10 · 10 · 10 = 1000', { u: 'cm³' }),
    () => Z('Wie viele Liter hat ein dm³?', 1, '1 dm³ = 1 l', { u: 'l' }),
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne ${a} · ${b} · 10.`, a * b * 10, `${a * b * 10}`, { lab: E }); }
  ], [
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Volumen eines Quaders ${a} cm × ${b} cm × ${c} cm?`, a * b * c, `${a * b * c}`, { u: 'cm³' }); },
    () => { const a = r(2, 6); return Z(`Volumen eines Würfels mit ${a} cm Kantenlänge?`, a ** 3, `${a}³ = ${a ** 3}`, { u: 'cm³' }); },
    () => { const v = r(2, 9) * 1000; return Z(`Ein Gefäß fasst ${v} cm³. Wie viele Liter sind das?`, v / 1000, `${fs(v, 1000)} = ${v / 1000}`, { u: 'l' }); },
    () => { const l = r(2, 9); return Z(`Wie viele ml sind ${l} l?`, l * 1000, `${l * 1000}`, { u: 'ml' }); },
    () => { const V = r(2, 9) * 24, a = pk([2, 3, 4]), b = pk([2, 3]); return Z(`Ein Quader hat das Volumen ${a * b * 4} cm³, ist ${a} cm lang und ${b} cm breit. Höhe?`, 4, `${fs(a * b * 4, a + ' · ' + b)} = 4`, { u: 'cm' }); }
  ], [
    () => { const l = r(2, 6) * 10, b = r(2, 5) * 10, h = r(2, 5) * 10; return Z(`Ein Aquarium ist ${l} cm lang, ${b} cm breit, ${h} cm hoch. Wie viele Liter fasst es?`, l * b * h / 1000, `${l * b * h} cm³ = ${de(l * b * h / 1000)} l`, { u: 'l' }); },
    () => { const m = r(2, 9); return Z(`Wie viele dm³ sind ${m} m³?`, m * 1000, `${m * 1000}`, { u: 'dm³' }); },
    () => { const a = r(2, 4); return Z(`Ein Würfel (${a} cm) wird in jede Richtung verdoppelt. Wie viel mal so groß wird das Volumen?`, 8, '2 · 2 · 2 = 8', { lab: ['Faktor ='] }); },
    () => { const l = r(4, 10), b = r(3, 6), t = pk([0.5, 1, 2]); return Z(`Ein Becken ist ${l} m lang, ${b} m breit und ${de(t)} m tief. Wie viele m³ Wasser passen hinein?`, l * b * t, `${l} · ${b} · ${de(t)} = ${de(l * b * t)}`, { u: 'm³' }); },
    () => { const v = pk([250, 500, 750, 1500]); return Z(`Wie viele dm³ sind ${v} cm³ (Kommazahl erlaubt)?`, v / 1000, `${de(v / 1000)}`, { u: 'dm³' }); }
  ]]);

  /* ---------- 11 Prozentrechnung ---------- */
  st.push([[
    () => { const g = r(2, 20) * 10; return Z(`Wie viel sind 10 % von ${g} €?`, g / 10, `${g / 10}`, { u: '€' }); },
    () => { const g = 2 * r(5, 50); return Z(`Wie viel sind 50 % von ${g} €?`, g / 2, `${g / 2}`, { u: '€' }); },
    () => { const p = pk([10, 20, 25, 50, 75]); return Z(`Schreibe ${p} % als Dezimalzahl.`, p / 100, `${de(p / 100)}`, { lab: E }); },
    () => { const g = r(2, 9) * 100, p = r(1, 9); return Z(`Wie viel sind ${p} % von ${g}?`, g * p / 100, `${g / 100} · ${p} = ${g * p / 100}`, { lab: E }); },
    () => { const z = r(1, 9); return Z(`${z} von 10 Kindern haben ein Haustier. Wie viel Prozent sind das?`, z * 10, `${fs(z, 10)} = ${z * 10} %`, { u: '%' }); }
  ], [
    () => { const g = r(2, 20) * 10, p = pk([10, 20, 30]); return Z(`Eine Hose kostet ${g} €. Es gibt ${p} % Rabatt. Wie viel € spart man?`, g * p / 100, `${p} % von ${g} = ${g * p / 100}`, { u: '€' }); },
    () => { const g = r(2, 20) * 10, p = pk([10, 20, 25, 50]); return Z(`Eine Jacke kostet ${g} €. Im Schlussverkauf gibt es ${p} % Rabatt. Neuer Preis?`, g * (100 - p) / 100, `${g} − ${g * p / 100} = ${g * (100 - p) / 100}`, { u: '€' }); },
    () => { const w = r(2, 9), p = pk([10, 20, 25, 50]); return Z(`${p} % eines Betrags sind ${w} €. Wie groß ist der ganze Betrag (Grundwert)?`, w * 100 / p, `${w} · ${100 / p} = ${w * 100 / p}`, { u: '€' }); },
    () => { const g = pk([20, 25, 50]), w = r(1, g - 1); return Z(`${w} von ${g} Losen gewinnen. Wie viel Prozent sind das?`, w / g * 100, `${fs(w, g)} = ${fs(w * 100 / g, 100)} = ${de(w / g * 100)} %`, { u: '%' }); },
    () => W('Prozentwert, Prozentsatz, Grundwert: Was ist bei „30 % von 200 € sind 60 €“ der Grundwert?', '200 €', ['60 €', '30 %'], 'Der Grundwert ist das Ganze (100 %).')
  ], [
    () => { const g = pk([300, 400, 500, 600, 800]), p = pk([30, 35, 40, 45]); return Z(`${p} % der ${g} Kinder einer Schule kommen mit dem Rad. Wie viele sind das?`, g * p / 100, `${g / 100} · ${p} = ${g * p / 100}`, { lab: ['Kinder ='] }); },
    () => { const w = r(2, 9) * 3, p = 30; return Z(`${p} % der Kinder einer Klasse sind ${w}. Wie viele Kinder hat die Klasse?`, w / 0.3, `${fs(w, 3)} · 10 = ${w / 0.3}`, { lab: ['Kinder ='] }); },
    () => { const g = r(4, 20) * 10, n = g * pk([0.6, 0.7, 0.8, 0.9]); return Z(`Ein Preis sinkt von ${g} € auf ${n} €. Um wie viel Prozent?`, (g - n) / g * 100, `${fs(g - n, g)} = ${de((g - n) / g * 100)} %`, { u: '%' }); },
    () => { const g = r(2, 20) * 10, p = pk([10, 20]); return Z(`Ein Preis von ${g} € steigt um ${p} %. Neuer Preis?`, g * (100 + p) / 100, `${g} + ${g * p / 100} = ${g * (100 + p) / 100}`, { u: '€' }); },
    () => { const n = pk([40, 60, 80]), p = pk([20, 25, 50]); return Z(`Nach ${p} % Rabatt kostet ein Spiel ${n * (100 - p) / 100} €. Wie viel kostete es vorher?`, n, `${100 - p} % sind ${n * (100 - p) / 100} €, also 100 % = ${n} €`, { u: '€' }); }
  ]]);

  /* ---------- 12 Prozentangaben prüfen ---------- */
  st.push([[
    () => { const a = r(10, 40), d = r(2, 9); return Z(`Ein Ergebnis steigt von ${a} % auf ${a + d} %. Um wie viele Prozentpunkte?`, d, `${a + d} − ${a} = ${d}`, { lab: ['Prozentpunkte ='] }); },
    () => W('Was bedeutet „jeder Vierte“?', '25 %', ['40 %', '4 %', '75 %'], `${fs(1, 4)} = 25 %`),
    () => W('Was bedeutet „jeder Fünfte“?', '20 %', ['5 %', '50 %', '15 %'], `${fs(1, 5)} = 20 %`),
    () => W('Was bedeutet „die Hälfte“?', '50 %', ['20 %', '2 %', '100 %'], `${fs(1, 2)} = 50 %`),
    () => { const g = r(2, 9) * 100; return Z(`Wie viel sind 100 % von ${g}?`, g, 'Das Ganze.', { lab: E }); }
  ], [
    () => { const a = pk([10, 20, 25]), b = a + pk([5, 10]); return Z(`Eine Partei steigert sich von ${a} % auf ${b} %. Um wie viel Prozent ist ihr Anteil gewachsen?`, (b - a) / a * 100, `${fs(b - a, a)} = ${de((b - a) / a * 100)} %`, { u: '%' }); },
    () => { const g = pk([100, 200, 80]); return Z(`Ein Preis von ${g} € wird um 50 % erhöht. Neuer Preis?`, g * 1.5, `${g} + ${g / 2} = ${g * 1.5}`, { u: '€' }); },
    () => { const g = 100; return Z(`Ein Preis von 100 € wird erst um 50 % erhöht und dann um 50 % gesenkt. Endpreis?`, 75, '150 € − 75 € = 75 €', { u: '€' }); },
    () => W('„In 3 von 12 Haushalten gibt es eine Katze.“ Wie viel Prozent?', '25 %', ['3 %', '12 %', '30 %'], `${fs(3, 12)} = ${fs(1, 4)} = 25 %`),
    () => JN('Ist „30 % mehr“ dasselbe wie „das 1,3-Fache“?', true, '100 % + 30 % = 130 % = 1,3')
  ], [
    () => { const p = pk([10, 20, 25, 50]); return Z(`Ein Preis wird um ${p} % gesenkt und danach um ${p} % erhöht. Wie viel Prozent des alten Preises sind es am Ende?`, (100 - p) * (100 + p) / 100, `${de((100 - p) / 100)} · ${de((100 + p) / 100)} = ${de((100 - p) * (100 + p) / 10000)} → ${de((100 - p) * (100 + p) / 100)} %`, { u: '%' }); },
    () => { const a = pk([20, 40]), b = pk([10, 5]); return W(`Klasse A: ${a} Kinder, ${a / 2} spielen Fußball. Klasse B: ${b * 4} Kinder, ${b * 2} spielen Fußball. Wo ist der Anteil größer?`, 'gleich groß', ['in Klasse A', 'in Klasse B'], 'Beide Male 50 %.'); },
    () => { const p = pk([[1, 3], [2, 3]]); return Z(`Wie viel Prozent sind ${fs(...p)} (auf ganze Prozent gerundet)?`, Math.round(p[0] / p[1] * 100), `${fs(...p)} ≈ ${de(Math.round(p[0] / p[1] * 1000) / 10)} %`, { u: '%', tol: .6 }); },
    () => { const z = pk([[12, 48], [9, 36], [15, 60]]); return Z(`${z[0]} von ${z[1]} Befragten sagen Ja. Wie viel Prozent?`, z[0] / z[1] * 100, `${fs(...z)} = ${fs(1, 4)} = 25 %`, { u: '%' }); },
    () => W('Ein Werbeplakat: „Jetzt 100 % mehr Inhalt!“ Was bedeutet das?', 'doppelt so viel Inhalt', ['der ganze Inhalt', '100 g mehr', '10-mal so viel'], '100 % mehr = das Doppelte.')
  ]]);

  /* ---------- 13 Daten und Diagramme ---------- */
  st.push([[
    () => { const d = [r(1, 9), r(1, 9), r(1, 9)]; return Z(`Bei einer Umfrage nennen ${d[0]}, ${d[1]} und ${d[2]} Kinder ihre Lieblingsfarbe. Wie viele Kinder wurden befragt?`, d[0] + d[1] + d[2], `${d[0] + d[1] + d[2]}`, { lab: ['Kinder ='] }); },
    () => Z('Wie viel Grad hat ein ganzer Kreis?', 360, 'Vollwinkel: 360°', { u: '°' }),
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Ein Säulendiagramm: Säule A ist ${a} Kästchen hoch, Säule B ${b}. Unterschied?`, Math.abs(a - b), `${Math.abs(a - b)}`, { lab: ['Kästchen ='] }); },
    () => { const z = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`Strichliste: ${z.join(', ')}. Welches ist die größte Anzahl?`, Math.max(...z), `${Math.max(...z)}`, { lab: E }); },
    () => W('Welches Diagramm zeigt Anteile am Ganzen besonders gut?', 'Kreisdiagramm', ['Liniendiagramm', 'Strichliste', 'Tabelle mit Uhrzeiten'], 'Der ganze Kreis steht für 100 %.')
  ], [
    () => { const g = pk([20, 24, 30, 36]), a = g / pk([2, 3, 4, 6].filter(v => g % v === 0)); return Z(`${a} von ${g} Befragten wählen Fußball. Wie groß ist der Sektor im Kreisdiagramm?`, a / g * 360, `${fs(a, g)} · 360° = ${a / g * 360}°`, { u: '°' }); },
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; const s = w.reduce((a, b) => a + b); return Z(`Fünf Kinder haben ${w.join(', ')} Punkte. Mittelwert?`, s / 5, `${fs(s, 5)} = ${de(s / 5)}`, { lab: ['Mittelwert ='] }); },
    () => { const p = pk([25, 50, 10, 20]); return Z(`Ein Sektor steht für ${p} %. Wie viel Grad hat er?`, p * 3.6, `${p} · 3,6° = ${de(p * 3.6)}°`, { u: '°' }); },
    () => { const w = pk([90, 180, 120, 72]); return Z(`Ein Sektor hat ${w}°. Wie viel Prozent sind das?`, w / 3.6, `${fs(w, 360)} = ${de(w / 3.6)} %`, { u: '%' }); },
    () => { const a = pk([48, 45]), b = 100 - a; return Z(`Zwei Mannschaften haben ${a} und ${b} Tore erzielt. Wie viel Prozent aller Tore hat die erste?`, a, `${fs(a, 100)} = ${a} %`, { u: '%' }); }
  ], [
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)], s = w.reduce((a, b) => a + b), x = r(1, 9); return Z(`Vier Werte ${w.join(', ')} und ein fünfter Wert. Der Mittelwert aller fünf ist ${de((s + x) / 5)}. Fünfter Wert?`, x, `5 · ${de((s + x) / 5)} − ${s} = ${x}`, { lab: ['Wert ='] }); },
    () => { const g = pk([25, 50]); const a = g * pk([0.2, 0.4]), b = g * pk([0.2, 0.4]); return Z(`Umfrage unter ${g} Kindern: ${a} Bus, ${b} Fahrrad, der Rest geht zu Fuß. Wie viel Prozent gehen zu Fuß?`, (g - a - b) / g * 100, `${fs(g - a - b, g)} = ${de((g - a - b) / g * 100)} %`, { u: '%' }); },
    () => { const w = pk([[3, 7, 5, 9, 6], [2, 8, 4, 6, 10]]); const s = [...w].sort((a, b) => a - b); return Z(`Werte: ${w.join(', ')}. Spannweite (größter minus kleinster Wert)?`, s[4] - s[0], `${s[4]} − ${s[0]} = ${s[4] - s[0]}`, { lab: ['Spannweite ='] }); },
    () => { const g = 360, a = pk([60, 90, 120]); return Z(`Von 360 Befragten gehören ${a} zu einem Sektor. Wie viel Grad hat er?`, a, 'Je Befragter 1°.', { u: '°' }); },
    () => W('Ein Diagramm beginnt die y-Achse nicht bei 0. Was kann passieren?', 'Unterschiede wirken größer, als sie sind.', ['Die Werte werden falsch.', 'Nichts.', 'Das Diagramm wird kleiner.'], 'Achsen genau lesen!')
  ]]);

  return st;
})();
