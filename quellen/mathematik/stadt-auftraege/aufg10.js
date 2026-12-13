/* Bauaufträge Mathematik 10: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. π ≈ 3. */
const AUFG10 = (() => {
  const { poly, wz, r, rz, pk, mische, de, kl, fs, fr, X, f, lin, quad, xm, tab, Z, W, JN, PI } = AH;
  const lx = ['<i>x</i> ='], l12 = ['<i>x</i>₁ =', '<i>x</i>₂ ='], pi3 = 'Mit π ≈ 3 rechnen.', P = '<i>P</i> =';
  const glk = (z, n) => fs(z, n) + (fr(z, n) !== fs(z, n) ? ' = ' + fr(z, n) : '');
  const pot = (b, e) => `${b}<sup>${e}</sup>`, lg = (b, x) => `log<sub>${b}</sub>(${x})`;
  const st = [];

  /* ---------- 1 Exponentielles Wachstum ---------- */
  st.push([[
    () => { const p = pk([2, 3, 5, 8, 10, 12, 20, 25]); return Z(`Ein Bestand wächst jedes Jahr um ${p} %. Mit welchem Faktor wird jedes Jahr multipliziert?`, 1 + p / 100, `100 % + ${p} % = ${100 + p} % = ${de(1 + p / 100)}`, { lab: ['Faktor ='] }); },
    () => { const p = pk([5, 10, 15, 20, 25, 30, 40]); return Z(`Ein Wert nimmt jedes Jahr um ${p} % ab. Mit welchem Faktor wird jedes Jahr multipliziert?`, 1 - p / 100, `100 % − ${p} % = ${100 - p} % = ${de(1 - p / 100)}`, { lab: ['Faktor ='] }); },
    () => { const [b, e] = pk([[2, 6], [2, 8], [3, 4], [5, 3], [2, 10], [10, 4]]); return Z(`Berechne ${pot(b, e)}.`, b ** e, `${b ** e}`, { lab: ['Ergebnis ='] }); },
    () => { const p = pk([4, 5, 8, 15, 30]), G = pk([200, 400, 500, 1200, 2000]); return Z(`Wie viel sind ${p} % von ${G} €?`, p * G / 100, `${fs(p, 100)} · ${G} € = ${de(p * G / 100)} €`, { u: '€' }); },
    () => { const K = pk([100, 200, 500, 1000, 2000]), p = pk([2, 3, 4, 5]); return Z(`${K} € werden ein Jahr lang mit ${p} % verzinst. Wie viel Geld ist es danach?`, K * (1 + p / 100), `${K} · ${de(1 + p / 100)} = ${de(K * (1 + p / 100))} €`, { u: '€' }); }
  ], [
    () => { const b = pk([2, 3, 5, 10, 100]), a = pk([2, 3, 0.5]), x0 = pk([0, 1, 2, 3, -1]); return Z(`Gegeben ist ${f()} = ${b} · ${de(a)}<sup><i>x</i></sup>. Berechne ${f('f', de(x0))}.`, b * a ** x0, `${b} · ${de(a)}<sup>${de(x0)}</sup> = ${de(b * a ** x0)}`, { lab: [`${f('f', de(x0))} =`], bruch: 1 }); },
    () => { const N = pk([50, 100, 200, 300]), n = r(2, 6); return Z(`Eine Bakterienkultur mit ${N} Bakterien verdoppelt sich jede Stunde. Wie viele sind es nach ${n} Stunden?`, N * 2 ** n, `${N} · ${pot(2, n)} = ${N * 2 ** n}`); },
    () => { const m = pk([64, 80, 96, 160, 200, 320]), n = r(1, 4), T = pk([5, 8, 12, 30]); return Z(`Ein Stoff hat die Halbwertszeit ${T} Tage. Von ${m} g sind nach ${n * T} Tagen noch wie viele Gramm übrig?`, m / 2 ** n, `${n} Halbwertszeiten: ${m} · (${fs(1, 2)})<sup>${n}</sup> = ${de(m / 2 ** n)} g`, { u: 'g' }); },
    () => { const a = pk([2, 3, 1.5, 0.5, 1.2]), b = pk([10, 20, 40, 80]); return Z(`Die Tabelle beschreibt exponentielles Wachstum. Bestimme den Wachstumsfaktor.${tab([[X, ['0', '1', '2']], ['<i>y</i>', [b, b * a, b * a * a].map(de)]])}`, a, `${fs(de(b * a), b)} = ${de(a)}`, { lab: ['Faktor ='], bruch: 1 }); },
    () => { const p = pk([3, 4, 6, 8, 12, 15]), z = pk([-1, 1]); return Z(`Ein Wert wird jedes Jahr mit ${de(1 + z * p / 100)} multipliziert. Um wie viel Prozent ${z > 0 ? 'wächst' : 'sinkt'} er jährlich?`, p, `${de(1 + z * p / 100)} = ${100 + z * p} %`, { u: '%' }); }
  ], [
    () => { const K = pk([1000, 2000, 5000, 10000]), p = pk([2, 5, 10]); return Z(`${K} € werden zwei Jahre mit ${p} % Zinseszins angelegt. Wie hoch ist das Guthaben danach?`, K * (1 + p / 100) ** 2, `${K} · ${de(1 + p / 100)}² = ${de(Math.round(K * (1 + p / 100) ** 2 * 100) / 100)} €`, { u: '€', tol: .011 }); },
    () => { const b = pk([2, 3, 4, 5, 10]), a = pk([2, 3, 0.5, 1.5]); return Z(`Ein exponentielles Wachstum ${f()} = <i>b</i> · <i>a</i><sup><i>x</i></sup> hat ${f('f', 0)} = ${b} und ${f('f', 1)} = ${de(a * b)}. Bestimme <i>a</i> und <i>b</i>.`, [a, b], `<i>b</i> = ${f('f', 0)} = ${b}, <i>a</i> = ${fs(de(a * b), b)} = ${de(a)}`, { lab: ['<i>a</i> =', '<i>b</i> ='], bruch: 1 }); },
    () => { const p = pk([10, 20, 30, 40, 50]), q = (1 - p / 100) ** 2; return Z(`Ein Bestand nimmt jedes Jahr um ${p} % ab. Wie viel Prozent sind nach zwei Jahren noch übrig?`, 100 * q, `${de(1 - p / 100)}² = ${de(q)} = ${de(100 * q)} %`, { u: '%' }); },
    () => { const b = r(2, 5), a = 2, s = b * 2; return W('Welche Tabelle beschreibt exponentielles Wachstum?', [b, b * 2, b * 4, b * 8].map(de).join(' · '), [[b, b + s, b + 2 * s, b + 3 * s].map(de).join(' · '), [b, b + 1, b + 3, b + 6].map(de).join(' · '), [b * 8, b * 6, b * 4, b * 2].map(de).join(' · ')], `Bei exponentiellem Wachstum wird mit jedem Schritt mit demselben Faktor multipliziert (hier ${a}).`); },
    () => { const a = pk([2, 3, 1.5, 0.5, 1.1, 4]), b = pk([5, 10, 20]); return Z(`Für ${f()} = <i>b</i> · <i>a</i><sup><i>x</i></sup> gilt ${f('f', 0)} = ${b} und ${f('f', 2)} = ${de(b * a * a)}. Bestimme <i>a</i> (<i>a</i> &gt; 0).`, a, `<i>a</i>² = ${fs(de(b * a * a), b)} = ${de(a * a)}, also <i>a</i> = ${de(a)}`, { lab: ['<i>a</i> ='], bruch: 1 }); }
  ]]);

  /* ---------- 2 Logarithmus ---------- */
  st.push([[
    () => { const n = r(2, 7); return Z(`Löse ${pot(2, X)} = ${2 ** n}.`, n, `${pot(2, n)} = ${2 ** n}`, { lab: lx }); },
    () => { const n = r(1, 6); return Z(`Löse ${pot(10, X)} = ${10 ** n}.`, n, `${pot(10, n)} = ${10 ** n}`, { lab: lx }); },
    () => { const [b, e] = pk([[3, 4], [4, 3], [5, 4], [2, 9], [6, 3]]); return Z(`Berechne ${pot(b, e)}.`, b ** e, `${b ** e}`, { lab: ['Ergebnis ='] }); },
    () => { const b = pk([2, 3, 4, 10]), e = pk([1, 2, 3].filter(v => b ** v <= 100)); return Z(`Berechne ${pot(b, '−' + e)}.`, b ** -e, fs(1, b ** e), { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const b = pk([4, 9, 16, 25, 36, 49, 64, 81, 100]); return Z(`Berechne ${pot(b, fs(1, 2))}.`, Math.sqrt(b), `${wz(b)} = ${Math.sqrt(b)}`, { lab: ['Ergebnis ='] }); }
  ], [
    () => { const n = r(1, 8); return Z(`Berechne ${lg(2, 2 ** n)}.`, n, `${pot(2, n)} = ${2 ** n}`, { lab: ['Ergebnis ='] }); },
    () => { const n = r(1, 6); return Z(`Berechne lg(${10 ** n}).`, n, `lg ist der Logarithmus zur Basis 10: ${pot(10, n)} = ${10 ** n}`, { lab: ['Ergebnis ='] }); },
    () => { const [b, n] = pk([[3, 2], [2, 3], [5, 2], [2, 4], [10, 2], [4, 1]]); return Z(`Berechne ${lg(b, fs(1, b ** n))}.`, -n, `${pot(b, '−' + n)} = ${fs(1, b ** n)}`, { lab: ['Ergebnis ='] }); },
    () => { const b = pk([2, 3, 5, 7, 10]), w = pk([1, b]); return Z(`Berechne ${lg(b, w)}.`, w === 1 ? 0 : 1, w === 1 ? `${pot(b, 0)} = 1` : `${pot(b, 1)} = ${b}`, { lab: ['Ergebnis ='] }); },
    () => { const b = pk([2, 3, 5, 7]); return Z(`Berechne ${lg(b, wz(b))}.`, .5, `${wz(b)} = ${pot(b, fs(1, 2))}`, { lab: ['Ergebnis ='], bruch: 1 }); }
  ], [
    () => { let c; do c = r(3, 100); while (Number.isInteger(Math.log2(c))); const u = Math.floor(Math.log2(c)); return Z(`Zwischen welchen ganzen Zahlen liegt die Lösung von ${pot(2, X)} = ${c}?`, [u, u + 1], `${pot(2, u)} = ${2 ** u} &lt; ${c} &lt; ${2 ** (u + 1)} = ${pot(2, u + 1)}`, { lab: ['zwischen', 'und'] }); },
    () => { const k = r(2, 5), [b, m] = pk([[8, 3], [4, 2], [16, 4], [32, 5]]); return Z(`Berechne ${lg(2, pot(b, k))}.`, m * k, `${b} = ${pot(2, m)}, also ${pot(b, k)} = ${pot(2, m * k)}`, { lab: ['Ergebnis ='] }); },
    () => { const [p, l, t] = pk([[5, 0.0212, 14.2], [10, 0.0414, 7.27], [2, 0.0086, 35]]); return Z(`Ein Guthaben wächst jährlich um ${p} %. Nach wie vielen Jahren hat es sich verdoppelt? (lg 2 ≈ 0,301, lg ${de(1 + p / 100)} ≈ ${de(l)}) Auf eine Dezimale.`, Math.round(0.301 / l * 10) / 10, `${pot(de(1 + p / 100), X)} = 2, also ${X} = ${fs('lg 2', `lg ${de(1 + p / 100)}`)} ≈ ${de(Math.round(0.301 / l * 10) / 10)}`, { u: 'Jahre', tol: .25 }); },
    () => { const T = pk([3, 5, 8, 12, 25]), n = r(2, 5); return Z(`Ein Stoff hat die Halbwertszeit ${T} Jahre. Nach wie vielen Jahren ist nur noch ${fs(1, 2 ** n)} übrig?`, n * T, `${fs(1, 2 ** n)} = (${fs(1, 2)})<sup>${n}</sup>: ${n} Halbwertszeiten = ${n * T} Jahre`, { u: 'Jahre' }); },
    () => { const c = pk([2, 3, 5]), n = r(2, 6), b = pk([2, 3].filter(v => v ** n * c <= 2000)); return Z(`Löse ${c} · ${pot(b, X)} = ${c * b ** n}.`, n, `${pot(b, X)} = ${b ** n} = ${pot(b, n)}`, { lab: lx }); }
  ]]);

  /* ---------- 3 Baumdiagramm und Pfadregeln ---------- */
  st.push([[
    () => { const a = r(1, 4), b = r(a + 1, 6), c = r(1, 4), d = r(c + 1, 6); return Z(`Berechne ${fs(a, b)} · ${fs(c, d)}.`, a * c / (b * d), glk(a * c, b * d), { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const n = pk([6, 8, 10, 12]), a = r(1, 4), b = r(1, 4); return Z(`Berechne ${fs(a, n)} + ${fs(b, n)}.`, (a + b) / n, glk(a + b, n), { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const ro = r(2, 6), bl = r(2, 6); return Z(`In einer Urne liegen ${ro} rote und ${bl} blaue Kugeln. Wie groß ist <i>P</i>(rot) beim einmaligen Ziehen?`, ro / (ro + bl), glk(ro, ro + bl), { lab: [P], bruch: 1 }); },
    () => { const z = r(1, 7), n = r(z + 1, 10); return Z(`<i>P</i>(<i>A</i>) = ${fs(z, n)}. Wie groß ist <i>P</i>(<i>Ā</i>)?`, 1 - z / n, glk(n - z, n), { lab: [P], bruch: 1 }); },
    () => { const a = r(2, 4), b = r(2, 4); return Z(`Ein Experiment hat ${a} Ergebnisse auf der ersten und ${b} auf der zweiten Stufe. Wie viele Pfade hat das Baumdiagramm?`, a * b, `${a} · ${b} = ${a * b}`); }
  ], [
    () => { const ro = r(2, 5), bl = r(2, 5), n = ro + bl; return Z(`Urne: ${ro} rote, ${bl} blaue Kugeln. Zweimal ziehen mit Zurücklegen. <i>P</i>(beide rot)?`, ro * ro / (n * n), `${fs(ro, n)} · ${fs(ro, n)} = ${glk(ro * ro, n * n)}`, { lab: [P], bruch: 1 }); },
    () => { const ro = r(2, 5), bl = r(2, 5), n = ro + bl; return Z(`Urne: ${ro} rote, ${bl} blaue Kugeln. Zweimal ziehen ohne Zurücklegen. <i>P</i>(beide rot)?`, ro * (ro - 1) / (n * (n - 1)), `${fs(ro, n)} · ${fs(ro - 1, n - 1)} = ${glk(ro * (ro - 1), n * (n - 1))}`, { lab: [P], bruch: 1 }); },
    () => { const ro = r(1, 5), bl = r(1, 5), n = ro + bl; return Z(`Urne: ${ro} rote, ${bl} blaue Kugeln. Zweimal ziehen mit Zurücklegen. <i>P</i>(zwei verschiedene Farben)?`, 2 * ro * bl / (n * n), `rb + br: 2 · ${fs(ro, n)} · ${fs(bl, n)} = ${glk(2 * ro * bl, n * n)}`, { lab: [P], bruch: 1 }); },
    () => { const k = r(2, 4); return Z(`Eine Münze wird ${k}-mal geworfen. Wie groß ist <i>P</i>(jedes Mal Zahl)?`, 1 / 2 ** k, `(${fs(1, 2)})<sup>${k}</sup> = ${fs(1, 2 ** k)}`, { lab: [P], bruch: 1 }); },
    () => { const a = pk([0.2, 0.3, 0.4, 0.6, 0.7]), b = pk([0.5, 0.6, 0.8, 0.9]); return Z(`Auf einem Pfad stehen die Wahrscheinlichkeiten ${de(a)} und ${de(b)}. Wie groß ist die Wahrscheinlichkeit des Pfades?`, Math.round(a * b * 100) / 100, `${de(a)} · ${de(b)} = ${de(Math.round(a * b * 100) / 100)}`, { lab: [P] }); }
  ], [
    () => { const k = r(2, 3); return Z(`Ein Würfel wird ${k}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für mindestens eine Sechs?`, 1 - (5 / 6) ** k, `1 − (${fs(5, 6)})<sup>${k}</sup> = ${glk(6 ** k - 5 ** k, 6 ** k)}`, { lab: [P], bruch: 1 }); },
    () => { const ro = r(2, 5), bl = r(2, 5), n = ro + bl; return Z(`Urne: ${ro} rote, ${bl} blaue Kugeln. Zweimal ziehen ohne Zurücklegen. <i>P</i>(zwei verschiedene Farben)?`, 2 * ro * bl / (n * (n - 1)), `2 · ${fs(ro, n)} · ${fs(bl, n - 1)} = ${glk(2 * ro * bl, n * (n - 1))}`, { lab: [P], bruch: 1 }); },
    () => { const a = pk([0.2, 0.3, 0.4]), b = pk([0.5, 0.6, 0.9]), c = pk([0.1, 0.2, 0.3]), v = Math.round((a * b + (1 - a) * c) * 1000) / 1000; return Z(`Eine Maschine ist mit Wahrscheinlichkeit ${de(a)} im Sondermodus; dann gelingt ein Teil mit ${de(b)}, sonst mit ${de(c)}. Wie groß ist die Wahrscheinlichkeit, dass ein Teil gelingt?`, v, `${de(a)} · ${de(b)} + ${de(1 - a)} · ${de(c)} = ${de(v)}`, { lab: [P] }); },
    () => { const ro = r(1, 3), bl = r(2, 5), n = ro + bl; return Z(`Urne: ${ro} rote, ${bl} blaue Kugeln. Zweimal ziehen ohne Zurücklegen. <i>P</i>(mindestens eine rote)?`, 1 - bl * (bl - 1) / (n * (n - 1)), `1 − <i>P</i>(keine rote) = 1 − ${fs(bl, n)} · ${fs(bl - 1, n - 1)} = ${glk(n * (n - 1) - bl * (bl - 1), n * (n - 1))}`, { lab: [P], bruch: 1 }); },
    () => { const [a, b] = pk([[1, 3], [1, 2], [1, 4], [2, 3]]), p = a / (a + b); return Z(`Ein Glücksrad ist zu ${fs(a, a + b)} rot und sonst grün. Es wird zweimal gedreht. Wie groß ist <i>P</i>(zweimal dieselbe Farbe)?`, p * p + (1 - p) ** 2, `${fs(a * a, (a + b) ** 2)} + ${fs(b * b, (a + b) ** 2)} = ${glk(a * a + b * b, (a + b) ** 2)}`, { lab: [P], bruch: 1 }); }
  ]]);

  /* ---------- 4 Stochastische Simulationen ---------- */
  st.push([[
    () => { const n = pk([50, 100, 200, 500]), k = r(Math.round(n / 10), Math.round(n / 2)); return Z(`Bei ${n} Versuchen gab es ${k} Treffer. Gib die relative Häufigkeit an.`, k / n, `${fs(k, n)} = ${de(k / n)}`, { lab: ['<i>h</i> ='], bruch: 1 }); },
    () => { const [n, z, nn] = pk([[600, 1, 6], [300, 1, 3], [200, 1, 4], [500, 1, 2], [900, 2, 3]]); return Z(`Ein Ereignis hat die Wahrscheinlichkeit ${fs(z, nn)}. Wie oft erwartest du es bei ${n} Versuchen?`, n * z / nn, `${n} · ${fs(z, nn)} = ${n * z / nn}`, { u: 'mal' }); },
    () => { const z = pk([1, 3, 7, 9, 13, 17]), n = pk([20, 25, 50]); return Z(`Schreibe ${fs(z, n)} in Prozent.`, 100 * z / n, `${de(100 * z / n)} %`, { u: '%' }); },
    () => { const v = mische([r(1, 6), r(1, 6), r(1, 6), r(1, 6), r(1, 6)]), s = v.reduce((a, b) => a + b, 0); return Z(`Fünf Würfe ergaben ${v.join(', ')}. Berechne den Mittelwert.`, s / 5, `${fs(s, 5)} = ${de(s / 5)}`, { lab: ['Mittelwert ='] }); },
    () => { const n = pk([8, 10, 12, 20]), k = r(2, n - 1); return Z(`Ein Glücksrad hat ${n} gleich große Felder, ${k} davon gewinnen. Wie groß ist <i>P</i>(Gewinn)?`, k / n, glk(k, n), { lab: [P], bruch: 1 }); }
  ], [
    () => W('Mit welchen Zufallszahlen kann man einen Münzwurf simulieren?', 'Zufallsziffern 0–9: gerade = Wappen, ungerade = Zahl', ['Zufallsziffern 0–9: 0 = Wappen, sonst Zahl', 'Zufallszahlen 1–6: 6 = Wappen, sonst Zahl', 'Zufallsziffern 0–9: 0–6 = Wappen, 7–9 = Zahl'], 'Beide Ergebnisse brauchen gleich viele Ziffern: fünf gerade, fünf ungerade.'),
    () => { const n = pk([200, 400, 500, 1000]), p = pk([0.1, 0.2, 0.25, 0.3, 0.4]); const k = Math.round(n * p); return Z(`In ${n} Simulationen trat das Ereignis ${k}-mal ein. Schätze seine Wahrscheinlichkeit.`, k / n, `${fs(k, n)} = ${de(k / n)}`, { lab: [P], bruch: 1 }); },
    () => { const n = pk([100, 200, 400, 1000]), q = pk([0.77, 0.78, 0.79]), k = Math.round(n * q); return Z(`Von ${n} Zufallspunkten im Einheitsquadrat liegen ${k} im Viertelkreis. Schätze π mit π ≈ 4 · ${fs('Treffer', 'Punkte')}.`, 4 * k / n, `4 · ${fs(k, n)} = ${de(4 * k / n)}`, { lab: ['π ≈'], tol: .011 }); },
    () => W('Was besagt das empirische Gesetz der großen Zahlen?', 'Bei vielen Versuchen stabilisiert sich die relative Häufigkeit in der Nähe der Wahrscheinlichkeit.', ['Nach vielen Fehlversuchen wird ein Treffer wahrscheinlicher.', 'Bei vielen Versuchen tritt jedes Ergebnis genau gleich oft auf.', 'Die absolute Häufigkeit nähert sich der Wahrscheinlichkeit.'], 'Die Abweichungen werden relativ kleiner, verschwinden aber nicht; der Zufall hat kein Gedächtnis.'),
    () => W('Ziegenproblem: Du hast eine von drei Türen gewählt, der Moderator öffnet eine Ziegentür. Wie groß ist die Gewinnchance, wenn du wechselst?', fs(2, 3), [fs(1, 2), fs(1, 3), '1'], `Ohne Wechsel gewinnt man nur, wenn man anfangs richtig lag (${fs(1, 3)}); mit Wechsel in allen anderen Fällen (${fs(2, 3)}).`)
  ], [
    () => { const t = pk([7, 10, 12]); return Z(`Drei Personen nennen zufällig eine Zahl von 1 bis ${t}. Wie groß ist die Wahrscheinlichkeit, dass alle verschieden sind?`, t * (t - 1) * (t - 2) / t ** 3, `${fs(`${t} · ${t - 1} · ${t - 2}`, t + '³')} = ${glk(t * (t - 1) * (t - 2), t ** 3)}`, { lab: [P], bruch: 1 }); },
    () => { const A = pk([4, 9, 16, 25]), n = pk([200, 400, 500]), q = pk([0.3, 0.4, 0.45, 0.6]), k = Math.round(n * q); return Z(`In ein Quadrat mit ${A} cm² fallen ${n} Zufallspunkte, ${k} davon in eine Figur. Schätze den Flächeninhalt der Figur.`, A * k / n, `${A} · ${fs(k, n)} = ${de(A * k / n)} cm²`, { u: 'cm²', tol: .011 }); },
    () => { const [t, n] = pk([['eine Sechs', 6], ['eine gerade Zahl', 2], ['eine Eins oder Zwei', 3]]); return Z(`Man würfelt so lange, bis man ${t} erhält. Wie viele Würfe braucht man im Mittel?`, n, `Bei der Wahrscheinlichkeit ${fs(1, n)} braucht man im Mittel ${n} Versuche.`, { u: 'Würfe' }); },
    () => { const g = pk([3, 4, 5, 10]), p = pk([0.1, 0.2, 0.25]), e = pk([0.5, 1, 2]); const E = Math.round((g * p - e) * 100) / 100; return Z(`Ein Spiel kostet ${de(e)} € Einsatz. Mit Wahrscheinlichkeit ${de(p)} gewinnt man ${g} €, sonst nichts. Wie hoch ist der mittlere Gewinn pro Spiel (Gewinn minus Einsatz)?`, E, `${g} · ${de(p)} − ${de(e)} = ${de(E)} €`, { u: '€' }); },
    () => { const a = pk([30, 45, 60, 25]); return Z(`Zufallszahlen von 00 bis 99 simulieren ein Ereignis mit ${a} % Wahrscheinlichkeit. Wie viele der 100 Zahlen müssen als Treffer gelten?`, a, `${a} % von 100 Zahlen, z. B. 00 bis ${de(a - 1).padStart(2, '0')}`, { u: 'Zahlen' }); }
  ]]);

  /* ---------- 5 Bogenmaß und Einheitskreis ---------- */
  const PIM = [[30, 1, 6], [45, 1, 4], [60, 1, 3], [90, 1, 2], [120, 2, 3], [135, 3, 4], [150, 5, 6], [180, 1, 1], [270, 3, 2], [360, 2, 1]];
  st.push([[
    () => { const rr = pk([2, 3, 4, 5, 10]); return PI(`Berechne den Umfang eines Kreises mit dem Radius ${rr} cm. ${pi3}`, p => 2 * p * rr, `2 · 3 · ${rr} = ${6 * rr}`, { u: 'cm' }); },
    () => { const a = pk([30, 45, 60, 90, 120, 180, 270]); return Z(`Welcher Bruchteil des Vollwinkels sind ${a}°?`, a / 360, `${fs(a, 360)} = ${fr(a, 360)}`, { lab: ['Anteil ='], bruch: 1 }); },
    () => W('Wie groß ist sin 90°?', '1', ['0', '0,5', '−1'], 'Am Einheitskreis liegt der Punkt bei 90° ganz oben: (0 | 1).'),
    () => { const a = r(10, 170); return Z(`Ergänze ${a}° zu 360°.`, 360 - a, `${360 - a}°`, { u: '°' }); },
    () => { const a = pk([45, 60, 90, 120]); return Z(`Wie viele ${a}°-Winkel ergeben einen Vollwinkel?`, 360 / a, `${fs(360, a)} = ${360 / a}`); }
  ], [
    () => { const [g, z, n] = pk(PIM); return Z(`Schreibe ${g}° im Bogenmaß als Vielfaches von π: ${g}° = □ · π`, z / n, `${fs(g, 180)} = ${fr(z, n)}`, { lab: ['□ ='], bruch: 1 }); },
    () => { const [g, z, n] = pk(PIM); return Z(`Wie viel Grad sind ${n === 1 ? (z === 1 ? '' : z) + 'π' : fs((z === 1 ? '' : z) + 'π', n)}?`, g, `π entspricht 180°: ${fr(z, n)} · 180° = ${g}°`, { u: '°' }); },
    () => { const [g, rr] = pk([[60, 3], [90, 2], [180, 5], [120, 6], [30, 4], [45, 8]]); return PI(`Wie lang ist der Kreisbogen zum Winkel ${g}° bei <i>r</i> = ${rr} cm? ${pi3}`, p => g / 360 * 2 * p * rr, `${fr(g, 360)} · 2 · 3 · ${rr} = ${de(g / 360 * 6 * rr)} cm`, { u: 'cm' }); },
    () => { const [x, v, t] = pk([['π/2', 1, 'sin'], ['π', 0, 'sin'], ['3π/2', -1, 'sin'], ['0', 1, 'cos'], ['π', -1, 'cos'], ['π/2', 0, 'cos'], ['2π', 1, 'cos']]); return Z(`Berechne ${t}(${x.replace(/(\d)?π\/(\d)/, (m, a, b) => fs((a || '') + 'π', b))}).`, v, `Punkt auf dem Einheitskreis ablesen: ${de(v)}`, { lab: ['Ergebnis ='] }); },
    () => W(`Welcher Punkt des Einheitskreises gehört zum Winkel π?`, '(−1 | 0)', ['(1 | 0)', '(0 | −1)', '(0 | 1)'], 'π = 180°: halbe Umdrehung, also cos π = −1, sin π = 0.')
  ], [
    () => { const a = pk([30, 45, 90, 120, 180]), k = r(1, 2); return Z(`Welcher Winkel zwischen 0° und 360° hat denselben Punkt am Einheitskreis wie ${a + 360 * k}°?`, a, `${a + 360 * k}° − ${360 * k}° = ${a}°`, { u: '°' }); },
    () => { const a = pk([30, 60, 90, 120, 150]); return Z(`Welcher Winkel zwischen 0° und 360° gehört zu −${a}°?`, 360 - a, `360° − ${a}° = ${360 - a}°`, { u: '°' }); },
    () => Z(`Für welche ${X} zwischen 0 und 2π gilt cos ${X} = 0? Gib sie als Vielfache von π an.`, [.5, 1.5], `${X} = ${fs('π', 2)} und ${X} = ${fs('3π', 2)}`, { lab: ['<i>x</i>₁ = □ · π, □ =', '<i>x</i>₂ = □ · π, □ ='], bruch: 1 }),
    () => { const [v, a, b] = pk([['sin', 1 / 6, 5 / 6], ['cos', 1 / 3, 5 / 3]]); return Z(`Für welche ${X} zwischen 0 und 2π gilt ${v} ${X} = ${fs(1, 2)}? Gib sie als Vielfache von π an.`, [a, b], v === 'sin' ? `${X} = ${fs('π', 6)} (30°) und ${X} = ${fs('5π', 6)} (150°)` : `${X} = ${fs('π', 3)} (60°) und ${X} = ${fs('5π', 3)} (300°)`, { lab: ['<i>x</i>₁ = □ · π, □ =', '<i>x</i>₂ = □ · π, □ ='], bruch: 1 }); },
    () => { const [g, s, c] = pk([[150, 0.5, -0.87], [210, -0.5, -0.87], [330, -0.5, 0.87], [120, 0.87, -0.5], [240, -0.87, -0.5], [300, -0.87, 0.5]]); return Z(`Bestimme mit sin 30° = 0,5 und cos 30° ≈ 0,87 die Werte für ${g}° (gerundet).`, [s, c], `Bezugswinkel 30° oder 60°, Vorzeichen aus dem Quadranten: sin ≈ ${de(s)}, cos ≈ ${de(c)}`, { lab: [`sin ${g}° ≈`, `cos ${g}° ≈`], tol: .011 }); }
  ]]);

  /* ---------- 6 Sinus- und Kosinusfunktion ---------- */
  const sinT = (a, b, d) => `${a === 1 ? '' : a === -1 ? '−' : de(a) + ' · '}sin(${b === 1 ? X : de(b) + X})${d ? (d < 0 ? ' − ' : ' + ') + de(Math.abs(d)) : ''}`;
  st.push([[
    () => W('Wie groß ist cos 0°?', '1', ['0', '−1', '0,5'], 'Bei 0° liegt der Punkt (1 | 0) auf dem Einheitskreis.'),
    () => W('Welche Werte kann sin x annehmen?', 'alle Zahlen von −1 bis 1', ['alle Zahlen von 0 bis 1', 'alle Zahlen von −π bis π', 'alle reellen Zahlen'], 'sin x ist die y-Koordinate eines Punktes auf dem Einheitskreis.'),
    () => Z('Wie viel Grad hat ein Vollwinkel?', 360, '360°', { u: '°' }),
    () => { const k = pk([1, 2, 3, 4]); return Z(`Wie viel Grad sind ${k === 1 ? '2π' : 2 * k + 'π'}, also ${k} volle Umdrehung${k > 1 ? 'en' : ''}?`, 360 * k, `${k} · 360° = ${360 * k}°`, { u: '°' }); },
    () => { const [g, v] = pk([[270, -1], [180, 0], [90, 1], [0, 0]]), t = pk(['sin']); return Z(`Lies am Einheitskreis ab: ${t} ${g}° = ?`, v, `Der Punkt zu ${g}° hat die y-Koordinate ${de(v)}.`, { lab: [`${t} ${g}° =`] }); }
  ], [
    () => { const a = pk([2, 3, 0.5, -2, 4, 1.5]); return Z(`Welche Amplitude hat ${f()} = ${sinT(a, 1, 0)}?`, Math.abs(a), `Die Amplitude ist |<i>a</i>| = ${de(Math.abs(a))}.`, { lab: ['Amplitude ='] }); },
    () => { const b = pk([2, 3, 4, 0.5]); return Z(`Welche Periode hat ${f()} = ${sinT(1, b, 0)}? Gib sie als Vielfaches von π an: □ · π`, 2 / b, `Periode ${fs('2π', de(b))} = ${fr(2 * (b === .5 ? 2 : 1), b === .5 ? 1 : b)}π`, { lab: ['□ ='], bruch: 1 }); },
    () => { const a = pk([1, 2, 3]), d = rz(-3, 4); return Z(`Welchen größten Wert hat ${f()} = ${sinT(a, 1, d)}?`, a + d, `${a} + ${kl(d)} = ${de(a + d)}`, { lab: ['größter Wert ='] }); },
    () => { const a = pk([1, 2, 3]), d = rz(-3, 4); return Z(`Welchen kleinsten Wert hat ${f()} = ${sinT(a, 1, d)}?`, -a + d, `−${a} + ${kl(d)} = ${de(-a + d)}`, { lab: ['kleinster Wert ='] }); },
    () => { const a = pk([1, 2, 3, -2]), d = rz(-3, 3); return Z(`Berechne ${f('f', fs('π', 2))} für ${f()} = ${sinT(a, 1, d)}.`, a + d, `sin ${fs('π', 2)} = 1: ${de(a)} + ${kl(d)} = ${de(a + d)}`, { lab: ['Wert ='] }); }
  ], [
    () => { const k = pk([2, 3, 4, 6]); return Z(`Welche Periode hat ${f()} = sin(${fs('π', k)}${X})?`, 2 * k, `${fs('2π', fs('π', k))} = ${2 * k}`, { lab: ['Periode ='] }); },
    () => { const a = pk([1, 2, 3, 4]), d = rz(-3, 4); return Z(`Eine Sinuskurve schwankt zwischen ${de(d - a)} und ${de(d + a)}. Bestimme Amplitude <i>a</i> und Verschiebung <i>d</i> in ${f()} = <i>a</i> · sin ${X} + <i>d</i>.`, [a, d], `<i>a</i> = ${fs(`${de(d + a)} − ${kl(d - a)}`, 2)} = ${a}, <i>d</i> = ${fs(`${de(d + a)} + ${kl(d - a)}`, 2)} = ${de(d)}`, { lab: ['<i>a</i> =', '<i>d</i> ='] }); },
    () => { const k = pk([1, 2, 3]); const e = k === 1 ? '2π' : 2 * k + 'π'; return Z(`Wie viele Nullstellen hat sin ${X} im Intervall [0; ${e}]?`, 2 * k + 1, `0, π, 2π, … bis ${e}: ${2 * k + 1} Stück`); },
    () => W(`Welcher Term hat denselben Graphen wie sin ${X}?`, `cos(${xm(0)} − ${fs('π', 2)})`, [`cos(${X} + ${fs('π', 2)})`, `−cos ${X}`, `cos(${X} − π)`], `Die Kosinuskurve um ${fs('π', 2)} nach rechts verschoben ist die Sinuskurve.`),
    () => { const m = pk([20, 25, 30, 40]), rr = pk([15, 18, 20, 25].filter(v => v < m)); return Z(`Die Höhe einer Gondel am Riesenrad ist <i>h</i>(<i>t</i>) = ${m} − ${rr} · cos(<i>t</i>) (in m). Wie hoch kommt die Gondel höchstens?`, m + rr, `cos <i>t</i> = −1: ${m} + ${rr} = ${m + rr} m`, { u: 'm' }); }
  ]]);

  /* ---------- 7 Ganzrationale Funktionen ---------- */
  st.push([[
    () => { const x0 = rz(-4, 4); return Z(`Berechne ${kl(x0)}³.`, x0 ** 3, `${de(x0 ** 3)}`, { lab: ['Ergebnis ='] }); },
    () => { const a = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]); return W(`Klammere ${X}² aus: ${poly([1, 3], [a, 2])}`, `${X}²(${lin(1, a)})`, [`${X}(${quad(1, a, 0)})`, `${X}²(${lin(1, -a)})`, `${X}²(${lin(a, 1)})`], 'Beide Summanden enthalten ' + X + '².'); },
    () => { const a = rz(-6, 6); let b; do b = rz(-6, 6); while (b === a); const [p, q] = [a, b].sort((u, v) => u - v); return Z(`Löse (${xm(a)})(${xm(b)}) = 0.`, [p, q], `${X} = ${de(a)} oder ${X} = ${de(b)}`, { lab: l12 }); },
    () => { const a = -r(1, 3), n = pk([2, 3, 4]); return Z(`Berechne (${de(a)})<sup>${n}</sup>.`, a ** n, de(a ** n), { lab: ['Ergebnis ='] }); },
    () => { const n = r(2, 5); return W(`Welchen Grad hat ${f()} = ${n === 2 ? '' : '2'}${X}<sup>${n}</sup> − ${X} + 1?`, String(n), [String(n + 1), '1', String(n - 1 || 3)], 'Der Grad ist der höchste Exponent.'); }
  ], [
    () => { const n = r(3, 6), m = r(1, n - 1); return Z(`Welchen Grad hat ${f()} = ${X}<sup>${m}</sup> − 3${X}<sup>${n}</sup> + 7?`, n, `Höchster Exponent: ${n}`, { lab: ['Grad ='] }); },
    () => { const a = pk([1, 2, -1]), b = rz(-4, 4), c = rz(-5, 5), x0 = rz(-2, 2); return Z(`Berechne ${f('f', de(x0))} für ${f()} = ${poly([a, 3], [b, 1], [c, 0])}.`, a * x0 ** 3 + b * x0 + c, `${de(a * x0 ** 3)} ${b * x0 < 0 ? '−' : '+'} ${Math.abs(b * x0)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${de(a * x0 ** 3 + b * x0 + c)}`, { lab: ['Wert ='] }); },
    () => { const a = r(1, 5), b = r(1, 5); return Z(`Bestimme die Nullstellen von ${f()} = ${X}(${xm(a)})(${xm(-b)}), der Größe nach.`, [-b, 0, a], `${X} = 0, ${X} = ${a}, ${X} = −${b}`, { lab: ['<i>x</i>₁ =', '<i>x</i>₂ =', '<i>x</i>₃ ='] }); },
    () => { const n = pk([3, 4, 5]), s = pk([1, -1]), g = n % 2 === 0, o = g ? (s > 0 ? 'links und rechts nach oben' : 'links und rechts nach unten') : (s > 0 ? 'links nach unten, rechts nach oben' : 'links nach oben, rechts nach unten'), alle = ['links und rechts nach oben', 'links und rechts nach unten', 'links nach unten, rechts nach oben', 'links nach oben, rechts nach unten'];
      return W(`Wie verläuft der Graph von ${f()} = ${s < 0 ? '−' : ''}${X}<sup>${n}</sup> + ${X} für sehr große |${X}|?`, o, alle.filter(v => v !== o), `Entscheidend ist der Summand mit dem höchsten Exponenten: ${s < 0 ? '−' : ''}${X}<sup>${n}</sup>.`); },
    () => { const g = Math.random() < .5, t = g ? `${X}<sup>4</sup> − 3${X}² + 1` : `${X}³ − 2${X}`; return W(`Welche Symmetrie hat der Graph von ${f()} = ${t}?`, g ? 'achsensymmetrisch zur y-Achse' : 'punktsymmetrisch zum Ursprung', [g ? 'punktsymmetrisch zum Ursprung' : 'achsensymmetrisch zur y-Achse', 'keine Symmetrie'], g ? 'Nur gerade Exponenten.' : 'Nur ungerade Exponenten.'); }
  ], [
    () => { const [a, b] = pk([[1, 2], [1, 3], [2, 3], [1, 4]]); return Z(`Löse ${X}<sup>4</sup> − ${a * a + b * b}${X}² + ${a * a * b * b} = 0 mit der Substitution <i>z</i> = ${X}². Gib die beiden positiven Lösungen an.`, [a, b], `<i>z</i>² − ${a * a + b * b}<i>z</i> + ${a * a * b * b} = 0 ergibt <i>z</i> = ${a * a} oder <i>z</i> = ${b * b}; ${X} = ±${a}, ±${b}`, { lab: l12 }); },
    () => { const a = rz(-4, 4); let b; do b = rz(-4, 4); while (b === a); return W(`Wie verhält sich der Graph von ${f()} = (${xm(a)})²(${xm(b)}) an der Stelle ${X} = ${de(a)}?`, 'Er berührt die x-Achse (ohne Vorzeichenwechsel).', ['Er schneidet die x-Achse mit Vorzeichenwechsel.', 'Er hat dort keine Nullstelle.'], 'Doppelte Nullstelle: Der Faktor (' + xm(a) + ')² wechselt sein Vorzeichen nicht.'); },
    () => { const m = r(1, 6); return Z(`Bestimme die Nullstellen von ${f()} = ${X}³ − ${m * m}${X}, der Größe nach.`, [-m, 0, m], `${X}(${X}² − ${m * m}) = 0: ${X} = 0 oder ${X} = ±${m}`, { lab: ['<i>x</i>₁ =', '<i>x</i>₂ =', '<i>x</i>₃ ='] }); },
    () => { const a = rz(-5, 5), b = rz(-5, 5), k = pk([1, 2, -1]); return Z(`${f()} = ${k === 1 ? '' : k === -1 ? '−' : k}(${xm(a)})(${xm(b)})(${xm(0)} − 1). Wo schneidet der Graph die y-Achse?`, k * (-a) * (-b) * (-1), `${f('f', 0)} = ${de(k)} · ${kl(-a)} · ${kl(-b)} · (−1) = ${de(k * a * b * -1)}`, { lab: ['<i>y</i> ='] }); },
    () => { const a = rz(-4, 4), b = rz(-4, 4), c = rz(-5, 5); const x0 = r(1, 2); return Z(`${f()} = ${poly([1, 3], [a, 2], [b, 1], [c, 0])}. Berechne ${f('f', '−' + x0)}.`, -(x0 ** 3) + a * x0 * x0 - b * x0 + c, `${de(-(x0 ** 3))} ${a * x0 * x0 < 0 ? '−' : '+'} ${Math.abs(a * x0 * x0)} ${-b * x0 < 0 ? '−' : '+'} ${Math.abs(b * x0)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${de(-(x0 ** 3) + a * x0 * x0 - b * x0 + c)}`, { lab: ['Wert ='] }); }
  ]]);

  /* ---------- 8 Pyramide und Kegel ---------- */
  st.push([[
    () => { const a = r(3, 12); return Z(`Ein Quadrat hat die Seite ${a} cm. Berechne seinen Flächeninhalt.`, a * a, `${a * a} cm²`, { u: 'cm²' }); },
    () => { const a = r(3, 12), b = r(2, 9); return Z(`Rechteck ${a} cm × ${b} cm: Flächeninhalt?`, a * b, `${a * b} cm²`, { u: 'cm²' }); },
    () => { const g = 2 * r(2, 8), h = r(3, 10); return Z(`Dreieck mit Grundseite ${g} cm und Höhe ${h} cm: Flächeninhalt?`, g * h / 2, `${fs(1, 2)} · ${g} · ${h} = ${g * h / 2}`, { u: 'cm²' }); },
    () => { const rr = r(2, 10); return PI(`Kreis mit dem Radius ${rr} cm: Flächeninhalt? ${pi3}`, p => p * rr * rr, `3 · ${rr * rr} = ${3 * rr * rr}`, { u: 'cm²' }); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Quader ${a} cm × ${b} cm × ${c} cm: Volumen?`, a * b * c, `${a * b * c} cm³`, { u: 'cm³' }); }
  ], [
    () => { const a = pk([3, 6, 9, 4, 5]), h = pk([3, 6, 9, 12].filter(v => (a * a * v) % 3 === 0)); return Z(`Eine Pyramide hat eine quadratische Grundfläche mit der Seite ${a} cm und die Höhe ${h} cm. Berechne ihr Volumen.`, a * a * h / 3, `${fs(1, 3)} · ${a * a} · ${h} = ${a * a * h / 3}`, { u: 'cm³' }); },
    () => { const rr = r(2, 6), h = r(2, 10); return PI(`Ein Kegel hat den Radius ${rr} cm und die Höhe ${h} cm. Berechne sein Volumen. ${pi3}`, p => p * rr * rr * h / 3, `${fs(1, 3)} · 3 · ${rr * rr} · ${h} = ${rr * rr * h}`, { u: 'cm³' }); },
    () => { const a = 2 * r(2, 6), hs = r(3, 10); return Z(`Eine quadratische Pyramide hat die Grundseite ${a} cm und die Seitenhöhe ${hs} cm. Berechne die Mantelfläche (vier Dreiecke).`, 2 * a * hs, `4 · ${fs(1, 2)} · ${a} · ${hs} = ${2 * a * hs}`, { u: 'cm²' }); },
    () => { const rr = r(2, 6), s = rr + r(2, 6); return PI(`Ein Kegel hat den Radius ${rr} cm und die Mantellinie ${s} cm. Berechne die Mantelfläche π<i>rs</i>. ${pi3}`, p => p * rr * s, `3 · ${rr} · ${s} = ${3 * rr * s}`, { u: 'cm²' }); },
    () => { const V = pk([30, 60, 90, 120, 150]); return Z(`Ein Prisma und eine Pyramide haben dieselbe Grundfläche und Höhe. Das Prisma fasst ${V} cm³. Wie viel fasst die Pyramide?`, V / 3, `${fs(1, 3)} von ${V} = ${V / 3}`, { u: 'cm³' }); }
  ], [
    () => { const a = pk([3, 6, 9]), h = r(2, 10), V = a * a * h / 3; return Z(`Eine quadratische Pyramide mit der Grundseite ${a} cm hat das Volumen ${V} cm³. Wie hoch ist sie?`, h, `<i>h</i> = ${fs(`3 · ${V}`, a * a)} = ${h}`, { u: 'cm' }); },
    () => { const [b, h, hs] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [8, 15, 17]]); return Z(`Eine quadratische Pyramide hat die Grundseite ${2 * b} cm und die Höhe ${h} cm. Wie lang ist die Seitenhöhe?`, hs, `${wz(`${b}² + ${h}²`)} = ${hs}`, { u: 'cm' }); },
    () => { const [rr, h, s] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]); return PI(`Ein Kegel hat den Radius ${rr} cm und die Höhe ${h} cm. Berechne die Mantelfläche. ${pi3}`, p => p * rr * s, `<i>s</i> = ${wz(`${rr}² + ${h}²`)} = ${s}; 3 · ${rr} · ${s} = ${3 * rr * s}`, { u: 'cm²' }); },
    () => { const [b, h, hs] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), a = 2 * b; return Z(`Eine quadratische Pyramide hat die Grundseite ${a} cm und die Seitenhöhe ${hs} cm. Berechne ihre Oberfläche.`, a * a + 2 * a * hs, `${a}² + 4 · ${fs(1, 2)} · ${a} · ${hs} = ${a * a + 2 * a * hs}`, { u: 'cm²' }); },
    () => { const [rr, h] = pk([[10, 30], [10, 15], [5, 24], [20, 15]]); return PI(`Ein kegelförmiger Trichter hat innen den Radius ${rr} cm und die Höhe ${h} cm. Wie viele Liter fasst er? ${pi3}`, p => p * rr * rr * h / 3000, `${fs(1, 3)} · 3 · ${rr * rr} · ${h} = ${rr * rr * h} cm³ = ${de(rr * rr * h / 1000)} l`, { u: 'l' }); }
  ]]);

  /* ---------- 9 Kugel und Anwendungen ---------- */
  st.push([[
    () => { const a = r(1, 6); return Z(`Berechne ${a}³.`, a ** 3, `${a ** 3}`, { lab: ['Ergebnis ='] }); },
    () => { const rr = r(2, 10); return PI(`Kreis mit <i>r</i> = ${rr} cm: Flächeninhalt? ${pi3}`, p => p * rr * rr, `3 · ${rr * rr} = ${3 * rr * rr}`, { u: 'cm²' }); },
    () => { const rr = r(2, 5), h = r(2, 10); return PI(`Zylinder mit <i>r</i> = ${rr} cm und <i>h</i> = ${h} cm: Volumen? ${pi3}`, p => p * rr * rr * h, `3 · ${rr * rr} · ${h} = ${3 * rr * rr * h}`, { u: 'cm³' }); },
    () => { const v = pk([500, 1500, 2500, 4000, 750]); return Z(`Wie viele Liter sind ${v} cm³?`, v / 1000, `${de(v / 1000)} l`, { u: 'l' }); },
    () => { const d = pk([4, 6, 9, 10, 15, 20]); return Z(`Eine Kugel hat den Durchmesser ${d} cm. Wie groß ist ihr Radius?`, d / 2, `${de(d / 2)} cm`, { u: 'cm' }); }
  ], [
    () => { const rr = r(1, 6); return PI(`Berechne das Volumen einer Kugel mit dem Radius ${rr} cm. ${pi3}`, p => 4 / 3 * p * rr ** 3, `<i>V</i> = ${fs(4, 3)}π<i>r</i>³ ≈ 4 · ${rr ** 3} = ${4 * rr ** 3}`, { u: 'cm³' }); },
    () => { const rr = r(1, 8); return PI(`Berechne die Oberfläche einer Kugel mit dem Radius ${rr} cm. ${pi3}`, p => 4 * p * rr * rr, `<i>O</i> = 4π<i>r</i>² ≈ 12 · ${rr * rr} = ${12 * rr * rr}`, { u: 'cm²' }); },
    () => { const rr = r(1, 6); return PI(`Wie groß ist das Volumen einer Halbkugel mit dem Radius ${rr} cm? ${pi3}`, p => 2 / 3 * p * rr ** 3, `${fs(1, 2)} · 4 · ${rr ** 3} = ${2 * rr ** 3}`, { u: 'cm³' }); },
    () => { const k = pk([2, 3, 0.5]); return Z(`Der Radius einer Kugel wird mit ${de(k)} multipliziert. Mit welchem Faktor ändert sich ihr Volumen?`, k ** 3, `${de(k)}³ = ${de(k ** 3)}`, { lab: ['Faktor ='] }); },
    () => { const d = pk([2, 4, 6, 10]); return PI(`Eine Kugel hat den Durchmesser ${d} cm. Berechne ihr Volumen. ${pi3}`, p => 4 / 3 * p * (d / 2) ** 3, `<i>r</i> = ${d / 2}; 4 · ${(d / 2) ** 3} = ${4 * (d / 2) ** 3}`, { u: 'cm³' }); }
  ], [
    () => { const rr = r(1, 5); return PI(`Eine Kugel hat das Volumen ${4 * rr ** 3} cm³. Wie groß ist ihr Radius? ${pi3}`, p => Math.cbrt(4 * rr ** 3 * 3 / (4 * p)), `<i>r</i>³ = ${fs(4 * rr ** 3, 4)} = ${rr ** 3}, also <i>r</i> = ${rr}`, { u: 'cm' }); },
    () => { const rr = pk([2, 3]), h = pk([6, 8, 10, 12]); return PI(`Eine Eistüte ist ein Kegel (<i>r</i> = ${rr} cm, <i>h</i> = ${h} cm) mit einer Halbkugel Eis obendrauf. Wie groß ist das Gesamtvolumen? ${pi3}`, p => p * rr * rr * h / 3 + 2 / 3 * p * rr ** 3, `Kegel ${rr * rr * h} cm³ + Halbkugel ${2 * rr ** 3} cm³ = ${rr * rr * h + 2 * rr ** 3} cm³`, { u: 'cm³' }); },
    () => { const rr = pk([1, 2, 3, 5]); return PI(`Eine Kugel mit dem Radius ${rr} cm liegt genau in einem Würfel (Kante ${2 * rr} cm). Welchen Anteil des Würfelvolumens füllt sie aus? ${pi3}`, p => (4 / 3 * p * rr ** 3) / (8 * rr ** 3), `${fs(4 * rr ** 3, 8 * rr ** 3)} = ${fs(1, 2)}`, { lab: ['Anteil ='], bruch: 1 }); },
    () => { const rr = r(1, 5); return PI(`Eine Kugel hat die Oberfläche ${12 * rr * rr} cm². Wie groß ist ihr Radius? ${pi3}`, p => Math.sqrt(12 * rr * rr / (4 * p)), `<i>r</i>² = ${fs(12 * rr * rr, 12)} = ${rr * rr}`, { u: 'cm' }); },
    () => { const rr = pk([1, 2]), n = pk([10, 20, 25, 50]); return PI(`Aus ${4 * rr ** 3 * n} cm³ Wachs werden Kugeln mit dem Radius ${rr} cm gegossen. Wie viele Kugeln werden es? ${pi3}`, p => 4 * rr ** 3 * n / (4 / 3 * p * rr ** 3), `Eine Kugel: 4 · ${rr ** 3} = ${4 * rr ** 3} cm³; ${fs(4 * rr ** 3 * n, 4 * rr ** 3)} = ${n}`, { u: 'Kugeln' }); }
  ]]);
  return st;
})();
