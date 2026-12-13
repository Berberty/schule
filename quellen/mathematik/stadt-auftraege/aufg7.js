/* Bauaufträge Mathematik 7: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG7 = (() => {
  const { r, rz, pk, mische, de, eu, kl, fs, fr, X, lin, quad, tab, Z, W, JN } = AH;
  const E = ['Ergebnis ='], lx = ['<i>x</i> ='];
  const Yv = '<i>y</i>', A_ = '<i>a</i>', B_ = '<i>b</i>';
  /* Term a·x + b·y (Koeffizienten ganz) */
  const tm = (a, v) => a === 0 ? '' : (a === 1 ? v : a === -1 ? '−' + v : de(a) + v);
  const sum = (...t) => t.filter(Boolean).join(' + ').replace(/\+ −/g, '− ') || '0';
  const st = [];

  /* ---------- 1 Terme aufstellen und deuten ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} · ${b} + ${c}.`, a * b + c, `${a * b} + ${c} = ${a * b + c}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} · (${b} + ${c}).`, a * (b + c), `${a} · ${b + c} = ${a * (b + c)}`, { lab: E }); },
    () => { const a = rz(-9, 9), b = rz(-9, 9); return Z(`Berechne ${de(a)} · ${kl(b)}.`, a * b, `${de(a * b)}`, { lab: E }); },
    () => { const a = r(2, 9); return Z(`Ein Quadrat hat die Seitenlänge ${a}. Wie groß ist sein Umfang?`, 4 * a, `4 · ${a} = ${4 * a}`, { lab: ['<i>u</i> ='] }); },
    () => W('Wie heißt der Term 2 · 5 + 3?', 'Summe', ['Produkt', 'Differenz', 'Quotient'], 'Zuletzt wird addiert.')
  ], [
    () => { const m = r(2, 6), t = rz(-5, 5), x = rz(-4, 4); return Z(`Welchen Wert hat ${lin(m, t)} für ${X} = ${de(x)}?`, m * x + t, `${m} · ${kl(x)} ${t < 0 ? '−' : '+'} ${Math.abs(t)} = ${de(m * x + t)}`, { lab: E }); },
    () => { const x = rz(-4, 4), b = r(1, 5); return Z(`Welchen Wert hat ${quad(1, -b, 0)} für ${X} = ${de(x)}?`, x * x - b * x, `${kl(x)}² − ${b} · ${kl(x)} = ${de(x * x - b * x)}`, { lab: E }); },
    () => { const n = r(3, 9); return Z(`Aus Streichhölzern wird eine Reihe aus ${n} Quadraten gelegt (3${X} + 1 Hölzer für ${X} Quadrate). Wie viele Hölzer?`, 3 * n + 1, `3 · ${n} + 1 = ${3 * n + 1}`, { lab: ['Hölzer ='] }); },
    () => W(`Welcher Term beschreibt „das Doppelte einer Zahl, vermindert um 3“?`, `2${X} − 3`, [`2(${X} − 3)`, `${X}² − 3`, `3 − 2${X}`], 'Erst verdoppeln, dann 3 abziehen.'),
    () => W(`Welcher Term beschreibt den Umfang eines Rechtecks mit den Seiten ${A_} und ${B_}?`, `2${A_} + 2${B_}`, [`${A_} · ${B_}`, `${A_} + ${B_}`, `4${A_}`], 'Jede Seite kommt zweimal vor.')
  ], [
    () => { const p = r(2, 9), g = r(10, 30), n = r(2, 9); return Z(`Ein Kino verlangt ${g} € Grundgebühr und ${p} € pro Person (Term ${g} + ${p}${X}). Kosten für ${n} Personen?`, g + p * n, `${g} + ${p} · ${n} = ${g + p * n}`, { u: '€' }); },
    () => { const v = pk([[1, 3], [2, 5], [3, 7]]), n = r(4, 10); return Z(`Wie viele Hölzer braucht man für eine Reihe von ${n} Dreiecken, wenn der Term 2${X} + 1 lautet?`, 2 * n + 1, `2 · ${n} + 1 = ${2 * n + 1}`, { lab: ['Hölzer ='] }); },
    () => { const x = rz(-3, 3), y = rz(-3, 3); return Z(`Welchen Wert hat 2${X} − 3${Yv} für ${X} = ${de(x)}, ${Yv} = ${de(y)}?`, 2 * x - 3 * y, `2 · ${kl(x)} − 3 · ${kl(y)} = ${de(2 * x - 3 * y)}`, { lab: E }); },
    () => { const t = r(1, 9), m = r(2, 5); return Z(`Für welches ${X} hat ${lin(m, t)} den Wert ${m * 4 + t}?`, 4, `${m} · 4 + ${t} = ${m * 4 + t}`, { lab: lx }); },
    () => W('Welcher Term ist ein Produkt?', `(${X} + 2) · 3`, [`${X} + 2 · 3`, `${X} · 2 + 3`, `3 − ${X} · 2`], 'Die letzte Rechnung ist das Malnehmen.')
  ]]);

  /* ---------- 2 Terme in der Tabellenkalkulation ---------- */
  st.push([[
    () => { const a = r(1, 9); return Z(`In Zelle A2 steht ${a}. Welchen Wert liefert die Formel =A2*3?`, 3 * a, `${a} · 3 = ${3 * a}`, { lab: E }); },
    () => { const a = r(1, 9), b = r(1, 9); return Z(`A2 enthält ${a}, B2 enthält ${b}. Wert von =A2+B2?`, a + b, `${a + b}`, { lab: E }); },
    () => W('Womit beginnt eine Formel in der Tabellenkalkulation?', 'mit =', ['mit +', 'mit #', 'mit dem Zellnamen'], 'Ein Gleichheitszeichen kennzeichnet eine Formel.'),
    () => W('Welches Zeichen steht in der Tabellenkalkulation für „mal“?', '*', ['x', '·', ':'], 'Der Stern * multipliziert.'),
    () => { const a = r(2, 9); return Z(`A2 enthält ${a}. Wert von =A2^2?`, a * a, `${a}² = ${a * a}`, { lab: E }); }
  ], [
    () => { const a = rz(-3, 3); return Z(`A2 enthält ${de(a)}. In B2 steht =2*A2+1. Wert von B2?`, 2 * a + 1, `2 · ${kl(a)} + 1 = ${de(2 * a + 1)}`, { lab: E }); },
    () => { const s = r(1, 5), d = r(1, 4), k = r(3, 6); return Z(`A2 enthält ${s}, A3 enthält =A2+${d} und wird nach unten ausgefüllt. Welcher Wert steht in A${k + 1}?`, s + d * (k - 1), `${s} + ${k - 1} · ${d} = ${s + d * (k - 1)}`, { lab: E }); },
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`B2 bis B6 enthalten ${w.join(', ')}. Wert von =SUMME(B2:B6)?`, w.reduce((a, b) => a + b), `${w.join(' + ')} = ${w.reduce((a, b) => a + b)}`, { lab: E }); },
    () => W('Die Formel =2*A2+1 aus B2 wird nach B3 kopiert. Was steht dann in B3?', '=2*A3+1', ['=2*A2+1', '=2*B3+1', '=3*A3+1'], 'Der Bezug wandert eine Zeile mit.'),
    () => { const a = rz(-4, 4); return Z(`A2 enthält ${de(a)}. Wert von =A2^2-A2?`, a * a - a, `${a * a} − ${kl(a)} = ${de(a * a - a)}`, { lab: E }); }
  ], [
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`C2 bis C5 enthalten ${w.join(', ')}. Wert von =MITTELWERT(C2:C5)?`, w.reduce((a, b) => a + b) / 4, `${fs(w.reduce((a, b) => a + b), 4)} = ${de(w.reduce((a, b) => a + b) / 4)}`, { lab: E }); },
    () => { const a = rz(-3, 3), b = rz(-3, 3); return Z(`A2 = ${de(a)}, B2 = ${de(b)}. Wert von =(A2+B2)*(A2-B2)?`, (a + b) * (a - b), `${kl(a + b)} · ${kl(a - b)} = ${de((a + b) * (a - b))}`, { lab: E }); },
    () => { const s = r(1, 3), f = 2, k = r(3, 5); return Z(`A2 enthält ${s}, A3 enthält =A2*2 und wird nach unten ausgefüllt. Welcher Wert steht in A${k + 1}?`, s * 2 ** (k - 1), `${s} · 2<sup>${k - 1}</sup> = ${s * 2 ** (k - 1)}`, { lab: E }); },
    () => W('Welche Formel berechnet in B2 den Wert des Terms 3x − 4, wenn x in A2 steht?', '=3*A2-4', ['=3A2-4', '=3*x-4', '3*A2-4'], 'Mit = beginnen und * für mal verwenden.'),
    () => { const n = r(3, 7), a = r(2, 5); return Z(`In A2 bis A${n + 1} stehen die Zahlen 1 bis ${n}, in B steht jeweils =${a}*A. Summe der Spalte B?`, a * n * (n + 1) / 2, `${a} · (1 + … + ${n}) = ${a} · ${n * (n + 1) / 2} = ${a * n * (n + 1) / 2}`, { lab: E }); }
  ]]);

  /* ---------- 3 Potenzgesetze ---------- */
  st.push([[
    () => { const b = r(2, 5), e = r(2, 3); return Z(`Berechne ${b}<sup>${e}</sup>.`, b ** e, `${b ** e}`, { lab: E }); },
    () => { const e = r(2, 6); return Z(`Wie viele Faktoren 2 hat 2<sup>${e}</sup>?`, e, `${Array(e).fill(2).join(' · ')}`, { lab: ['Anzahl ='] }); },
    () => { const a = r(2, 12); return Z(`Ein Quadrat hat die Seitenlänge ${a} cm. Flächeninhalt?`, a * a, `${a}² = ${a * a}`, { u: 'cm²' }); },
    () => { const a = r(2, 5); return Z(`Ein Würfel hat die Kantenlänge ${a} cm. Volumen?`, a ** 3, `${a}³ = ${a ** 3}`, { u: 'cm³' }); },
    () => { const e = r(3, 6); return Z(`Berechne 10<sup>${e}</sup>.`, 10 ** e, `${10 ** e}`, { lab: E }); }
  ], [
    () => { const m = r(2, 5), n = r(2, 5); return Z(`2<sup>${m}</sup> · 2<sup>${n}</sup> = 2<sup>?</sup>`, m + n, `Hochzahlen addieren: ${m + n}`, { lab: ['Hochzahl ='] }); },
    () => { const m = r(5, 9), n = r(2, 4); return Z(`${fs('3<sup>' + m + '</sup>', '3<sup>' + n + '</sup>')} = 3<sup>?</sup>`, m - n, `Hochzahlen subtrahieren: ${m - n}`, { lab: ['Hochzahl ='] }); },
    () => { const m = r(2, 4), n = r(2, 3); return Z(`(5<sup>${m}</sup>)<sup>${n}</sup> = 5<sup>?</sup>`, m * n, `Hochzahlen multiplizieren: ${m * n}`, { lab: ['Hochzahl ='] }); },
    () => W('Richtig oder falsch: 2<sup>3</sup> · 2<sup>4</sup> = 4<sup>7</sup>?', 'falsch', ['richtig'], '2<sup>3</sup> · 2<sup>4</sup> = 2<sup>7</sup> = 128, 4<sup>7</sup> ist viel größer.'),
    () => { const a = r(2, 9); return Z(`Ein Quadrat hat die Seitenlänge ${a} cm. Beide Seiten werden verdoppelt. Neuer Flächeninhalt?`, 4 * a * a, `(${2 * a})² = ${4 * a * a}`, { u: 'cm²' }); }
  ], [
    () => { const a = r(2, 3), b = r(2, 3); return Z(`Berechne ${a}<sup>${b}</sup> · ${5 - a}<sup>${b}</sup> geschickt.`, (a * (5 - a)) ** b, `(${a} · ${5 - a})<sup>${b}</sup> = ${a * (5 - a)}<sup>${b}</sup> = ${(a * (5 - a)) ** b}`, { lab: E }); },
    () => { const m = r(2, 5), n = r(2, 5), k = r(1, 3); return Z(`${fs(`${X}<sup>${m}</sup> · ${X}<sup>${n}</sup>`, `${X}<sup>${k}</sup>`)} = ${X}<sup>?</sup>`, m + n - k, `${m} + ${n} − ${k} = ${m + n - k}`, { lab: ['Hochzahl ='] }); },
    () => { const e = r(2, 5); return Z(`Berechne 0,5<sup>${e}</sup> · 2<sup>${e}</sup>.`, 1, `(0,5 · 2)<sup>${e}</sup> = 1`, { lab: E }); },
    () => { const k = pk([2, 3]); return Z(`Ein Würfel wird in jede Richtung ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. Wie viel mal so groß wird das Volumen?`, k ** 3, `${k}³ = ${k ** 3}`, { lab: ['Faktor ='] }); },
    () => { const e = r(2, 4); return Z(`Berechne (−1)<sup>${e}</sup> + (−1)<sup>${e + 1}</sup>.`, 0, '1 + (−1) = 0 oder −1 + 1 = 0', { lab: E }); }
  ]]);

  /* ---------- 4 Terme umformen ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} · (${b} + ${c}) auf zwei Wegen. Ergebnis?`, a * (b + c), `${a} · ${b} + ${a} · ${c} = ${a * (b + c)}`, { lab: E }); },
    () => { const a = r(5, 15), b = r(1, 4), c = r(1, 4); return Z(`Berechne ${a} − (${b} + ${c}).`, a - b - c, `${a} − ${b} − ${c} = ${a - b - c}`, { lab: E }); },
    () => { const a = r(5, 15), b = r(3, 9), c = r(1, 2); return Z(`Berechne ${a} − (${b} − ${c}).`, a - b + c, `${a} − ${b} + ${c} = ${a - b + c}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Fasse zusammen: ${a}${X} + ${b}${X} = ?${X}`, a + b, `${a + b}${X}`, { lab: ['Faktor ='] }); },
    () => { const a = rz(-9, 9), b = rz(-9, 9); return Z(`Berechne ${de(a)} + ${kl(b)}.`, a + b, `${de(a + b)}`, { lab: E }); }
  ], [
    () => { const a = r(2, 6), b = r(1, 5), c = r(2, 6), d = r(1, 5); return Z(`Fasse zusammen: ${a}${X} + ${b}${Yv} + ${c}${X} − ${d}${Yv} = <i>p</i>${X} + <i>q</i>${Yv}`, [a + c, b - d], `${sum(tm(a + c, X), tm(b - d, Yv))}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const a = r(2, 6), b = rz(-5, 5); return Z(`Multipliziere aus: ${a} · (${lin(1, b)}) = <i>p</i>${X} + <i>q</i>`, [a, a * b], `${lin(a, a * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const a = r(2, 6), b = rz(-5, 5), c = r(2, 9); return Z(`Vereinfache: ${c}${X} − (${lin(a, b)}) = <i>p</i>${X} + <i>q</i>`, [c - a, -b], `${lin(c - a, -b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const a = r(1, 5), b = r(1, 5); return Z(`(${X} + ${a}) · (${X} + ${b}) = ${X}² + <i>p</i>${X} + <i>q</i>`, [a + b, a * b], `${quad(1, a + b, a * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const a = r(2, 9); return Z(`Klammere aus: ${a}${X} + ${a * r(2, 5)} = ${a} · (${X} + ?)`, 0, 'Platzhalter', { lab: ['? ='] }); }
  ], [
    () => { const a = rz(-5, 5), b = rz(-5, 5); return Z(`(${lin(1, a)}) · (${lin(1, b)}) = ${X}² + <i>p</i>${X} + <i>q</i>`, [a + b, a * b], `${quad(1, a + b, a * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const a = r(2, 4), b = rz(-4, 4), c = rz(-4, 4); return Z(`(${lin(a, b)}) · (${lin(1, c)}) = <i>p</i>${X}² + <i>q</i>${X} + <i>s</i>`, [a, a * c + b, b * c], `${quad(a, a * c + b, b * c)}`, { lab: ['<i>p</i> =', '<i>q</i> =', '<i>s</i> ='] }); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(1, 5); return Z(`Vereinfache: ${a}(${X} + ${c}) − ${b}(${X} − ${c}) = <i>p</i>${X} + <i>q</i>`, [a - b, a * c + b * c], `${a}${X} + ${a * c} − ${b}${X} + ${b * c} = ${lin(a - b, a * c + b * c)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const x = rz(-3, 3), a = r(1, 4), b = r(1, 4); return Z(`Setze ${X} = ${de(x)} in (${X} + ${a})(${X} − ${b}) ein.`, (x + a) * (x - b), `${kl(x + a)} · ${kl(x - b)} = ${de((x + a) * (x - b))}`, { lab: E }); },
    () => { const a = r(2, 4), h = r(2, 6); return W(`Ein Rechteck ist ${a} hoch und ${X} + ${h} breit. Welcher Term beschreibt den Flächeninhalt?`, `${a}${X} + ${a * h}`, [`${a}${X} + ${h}`, `${X} + ${a * h}`, `${a + h}${X}`], `${a} · (${X} + ${h}) = ${a}${X} + ${a * h}`); }
  ]]);
  st[3][1][4] = () => { const a = r(2, 9), k = r(2, 5); return Z(`Klammere aus: ${a}${X} + ${a * k} = ${a} · (${X} + ?)`, k, `${a} · (${X} + ${k})`, { lab: ['? ='] }); };

  /* ---------- 5 Binomische Formeln ---------- */
  st.push([[
    () => { const a = r(2, 15); return Z(`Berechne ${a}².`, a * a, `${a * a}`, { lab: E }); },
    () => { const a = -r(2, 9); return Z(`Berechne (${de(a)})².`, a * a, `${a * a}`, { lab: E }); },
    () => { const a = r(1, 5), b = r(1, 5); return Z(`Berechne (${a} + ${b})².`, (a + b) ** 2, `${a + b}² = ${(a + b) ** 2}`, { lab: E }); },
    () => { const a = r(1, 5), b = r(1, 5); return Z(`Berechne ${a}² + ${b}².`, a * a + b * b, `${a * a} + ${b * b} = ${a * a + b * b}`, { lab: E }); },
    () => { const a = r(2, 9); return Z(`Berechne 2 · ${a} · 3.`, 6 * a, `${6 * a}`, { lab: E }); }
  ], [
    () => { const b = r(1, 9); return Z(`(${X} + ${b})² = ${X}² + <i>p</i>${X} + <i>q</i>`, [2 * b, b * b], `${quad(1, 2 * b, b * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const b = r(1, 9); return Z(`(${X} − ${b})² = ${X}² + <i>p</i>${X} + <i>q</i>`, [-2 * b, b * b], `${quad(1, -2 * b, b * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const b = r(1, 9); return Z(`(${X} + ${b})(${X} − ${b}) = ${X}² + <i>q</i>`, -b * b, `${X}² − ${b * b}`, { lab: ['<i>q</i> ='] }); },
    () => { const b = r(2, 9); return W(`Welcher Term ist gleich (${X} + ${b})²?`, quad(1, 2 * b, b * b), [quad(1, 0, b * b), quad(1, b, b * b), quad(1, 2 * b, 2 * b)], `Erste binomische Formel: ${X}² + 2 · ${b}${X} + ${b}²`); },
    () => { const a = pk([21, 31, 41, 51]); return Z(`Rechne geschickt: ${a}² = (${a - 1} + 1)².`, a * a, `${(a - 1) ** 2} + ${2 * (a - 1)} + 1 = ${a * a}`, { lab: E }); }
  ], [
    () => { const a = r(2, 4), b = r(1, 5); return Z(`(${a}${X} + ${b})² = <i>p</i>${X}² + <i>q</i>${X} + <i>s</i>`, [a * a, 2 * a * b, b * b], `${quad(a * a, 2 * a * b, b * b)}`, { lab: ['<i>p</i> =', '<i>q</i> =', '<i>s</i> ='] }); },
    () => { const a = pk([19, 29, 39, 49, 99]); return Z(`Rechne geschickt: ${a}² = (${a + 1} − 1)².`, a * a, `${(a + 1) ** 2} − ${2 * (a + 1)} + 1 = ${a * a}`, { lab: E }); },
    () => { const a = pk([20, 30, 50]), d = r(1, 3); return Z(`Rechne geschickt: ${a + d} · ${a - d}.`, a * a - d * d, `${a}² − ${d}² = ${a * a - d * d}`, { lab: E }); },
    () => { const b = r(2, 9); return Z(`Ergänze: ${X}² + ${2 * b}${X} + ? = (${X} + ${b})²`, b * b, `${b}² = ${b * b}`, { lab: ['? ='] }); },
    () => { const b = r(2, 9); return Z(`Faktorisiere: ${X}² − ${b * b} = (${X} + <i>c</i>)(${X} − <i>c</i>). Bestimme <i>c</i> (positiv).`, b, `${b}² = ${b * b}`, { lab: ['<i>c</i> ='] }); }
  ]]);

  /* ---------- 6 Achsen- und Punktsymmetrie ---------- */
  st.push([[
    () => W('Hat der Großbuchstabe A eine Symmetrieachse?', 'ja, eine senkrechte', ['nein', 'ja, eine waagrechte', 'ja, zwei'], 'Die linke und rechte Hälfte sind Spiegelbilder.'),
    () => { const n = pk([3, 4, 5, 6]); return Z(`Wie viele Symmetrieachsen hat ein regelmäßiges ${n}-Eck?`, n, `${n}`, { lab: ['Achsen ='] }); },
    () => Z('Wie viele Symmetrieachsen hat ein Rechteck (kein Quadrat)?', 2, 'Die beiden Mittelsenkrechten der Seiten.', { lab: ['Achsen ='] }),
    () => { const x = rz(-5, 5), y = rz(-5, 5); return Z(`Spiegle P(${de(x)} | ${de(y)}) an der x-Achse.`, [x, -y], `(${de(x)} | ${de(-y)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => W('Welcher Buchstabe ist punktsymmetrisch?', 'S', ['A', 'E', 'T'], 'Eine halbe Drehung bildet S auf sich ab.')
  ], [
    () => { const x = rz(-4, 4), y = rz(-4, 4), zx = rz(-2, 2), zy = rz(-2, 2); return Z(`Spiegle P(${de(x)} | ${de(y)}) am Punkt Z(${de(zx)} | ${de(zy)}).`, [2 * zx - x, 2 * zy - y], `Z ist die Mitte von P und P′: (${de(2 * zx - x)} | ${de(2 * zy - y)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => { const x = rz(-4, 4), y = rz(-4, 4), a = rz(-3, 3); return Z(`Spiegle P(${de(x)} | ${de(y)}) an der Geraden ${X} = ${de(a)}.`, [2 * a - x, y], `(${de(2 * a - x)} | ${de(y)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => W('Wo liegen alle Punkte, die von zwei Punkten A und B gleich weit entfernt sind?', 'auf der Mittelsenkrechten von [AB]', ['auf der Winkelhalbierenden', 'auf der Strecke [AB]', 'auf einem Kreis um A'], 'Mittelsenkrechte: Ortslinie gleichen Abstands.'),
    () => W('Ein Punkt liegt auf der Winkelhalbierenden. Was gilt?', 'Er ist von beiden Schenkeln gleich weit entfernt.', ['Er liegt auf einem Schenkel.', 'Er ist vom Scheitel 1 cm entfernt.', 'Er liegt außerhalb des Winkels.'], 'Winkelhalbierende: gleicher Abstand zu den Schenkeln.'),
    () => { const n = pk([4, 6, 8]); return JN(`Ist ein regelmäßiges ${n}-Eck punktsymmetrisch?`, true, 'Bei gerader Eckenzahl ja.'); }
  ], [
    () => { const ax = rz(-4, 4), ay = rz(-4, 4), bx = ax + 2 * rz(-2, 2), by = ay + 2 * rz(-2, 2); return Z(`P(${de(ax)} | ${de(ay)}) wird an Z auf P′(${de(bx)} | ${de(by)}) gespiegelt. Bestimme Z.`, [(ax + bx) / 2, (ay + by) / 2], `Mittelpunkt: (${de((ax + bx) / 2)} | ${de((ay + by) / 2)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => { const a = pk([30, 50, 70]); return Z(`Ein Winkel von ${2 * a}° wird halbiert. Wie groß ist jeder Teilwinkel?`, a, `${fs(2 * a, 2)} = ${a}°`, { u: '°' }); },
    () => { const x = rz(-4, 4), y = rz(-4, 4); return Z(`Spiegle P(${de(x)} | ${de(y)}) an der Winkelhalbierenden <i>y</i> = ${X}.`, [y, x], `Koordinaten tauschen: (${de(y)} | ${de(x)})`, { lab: ['<i>x</i> =', '<i>y</i> ='] }); },
    () => W('Eine Haltestelle soll von zwei Dörfern gleich weit entfernt sein und an einer Straße liegen. Wie findet man sie?', 'Mittelsenkrechte der Verbindungsstrecke mit der Straße schneiden', ['Winkelhalbierende zeichnen', 'Kreis um ein Dorf zeichnen', 'Lot auf die Straße fällen'], 'Gleicher Abstand zu zwei Punkten: Mittelsenkrechte.'),
    () => Z('Wie viele Symmetrieachsen hat ein Kreis?', 0, 'Unendlich viele: Gib 0 ein, wenn du „unendlich viele“ meinst? – Nein: Wähle die Auswahl.', { lab: ['Achsen ='] })
  ]]);
  st[5][2][4] = () => W('Wie viele Symmetrieachsen hat ein Kreis?', 'unendlich viele', ['eine', 'zwei', 'vier'], 'Jede Gerade durch den Mittelpunkt ist eine Symmetrieachse.');

  /* ---------- 7 Mit Zirkel und Lineal ---------- */
  st.push([[
    () => W('Welches Werkzeug braucht man, um einen Kreis zu zeichnen?', 'Zirkel', ['Lineal', 'Winkelmesser', 'Geodreieck'], 'Der Zirkel hält den Radius fest.'),
    () => { const d = r(2, 9); return Z(`Ein Kreis hat den Radius ${d} cm. Durchmesser?`, 2 * d, `${2 * d}`, { u: 'cm' }); },
    () => Z('Wie groß ist jeder Winkel im gleichseitigen Dreieck?', 60, `${fs(180, 3)} = 60°`, { u: '°' }),
    () => { const w = pk([40, 60, 80, 100, 120]); return Z(`Ein Winkel von ${w}° wird halbiert. Teilwinkel?`, w / 2, `${w / 2}°`, { u: '°' }); },
    () => { const s = r(2, 9); return Z(`Eine Strecke von ${2 * s} cm wird halbiert. Wie lang ist jede Hälfte?`, s, `${s}`, { u: 'cm' }); }
  ], [
    () => W('Wie konstruiert man über [AB] ein gleichseitiges Dreieck?', 'Kreise um A und B mit Radius |AB| schneiden', ['Lot in A errichten', 'Mittelsenkrechte zeichnen und halbieren', 'Kreis um die Mitte von [AB]'], 'Alle Seiten sind gleich lang.'),
    () => W('Womit beginnt die Konstruktion der Winkelhalbierenden?', 'mit einem Kreisbogen um den Scheitel', ['mit einem Lot auf einen Schenkel', 'mit dem Messen des Winkels', 'mit der Mittelsenkrechten'], 'Der Bogen schneidet beide Schenkel im gleichen Abstand.'),
    () => W('Wie konstruiert man die Mittelsenkrechte von [AB]?', 'Kreise um A und B mit gleichem Radius (größer als die halbe Strecke) schneiden', ['Kreis um A mit Radius |AB|', 'Winkel bei A halbieren', 'Lot in A errichten'], 'Die Schnittpunkte haben von A und B gleichen Abstand.'),
    () => { const w = 60; return Z('Konstruiere einen 30°-Winkel: Welchen Winkel halbierst du?', 60, '60° (aus dem gleichseitigen Dreieck) halbieren.', { u: '°' }); },
    () => Z('Welchen Winkel erhält man, wenn man einen rechten Winkel halbiert?', 45, `${fs(90, 2)} = 45°`, { u: '°' })
  ], [
    () => Z('Welchen Winkel erhält man, wenn man 60° halbiert und das Ergebnis nochmal halbiert?', 15, '60° → 30° → 15°', { u: '°' }),
    () => W('Wie errichtet man in einem Punkt P einer Geraden das Lot nur mit Zirkel und Lineal?', 'Kreis um P, dann Mittelsenkrechte der beiden Schnittpunkte', ['Kreis um P mit Radius 1 cm genügt', 'Winkel von 90° abmessen', 'Mittelpunkt von P und dem Ursprung'], 'Die Mittelsenkrechte geht durch P und steht senkrecht.'),
    () => Z('Konstruierbar: 60° + 45°. Wie groß ist der zusammengesetzte Winkel?', 105, '105°', { u: '°' }),
    () => { const s = r(3, 8); return Z(`Ein gleichseitiges Dreieck hat die Seitenlänge ${s} cm. Umfang?`, 3 * s, `3 · ${s} = ${3 * s}`, { u: 'cm' }); },
    () => JN('Kann man mit Zirkel und Lineal einen Winkel von 75° konstruieren?', true, '60° + 15° oder 45° + 30°.')
  ]]);

  /* ---------- 8 Winkel an Geraden ---------- */
  st.push([[
    () => { const a = pk([30, 50, 70, 110, 130]); return Z(`Ergänze ${a}° zu 180°.`, 180 - a, `${180 - a}°`, { u: '°' }); },
    () => { const a = pk([20, 35, 50, 65]); return Z(`Ergänze ${a}° zu 90°.`, 90 - a, `${90 - a}°`, { u: '°' }); },
    () => Z('Wie viel Grad hat ein gestreckter Winkel?', 180, '180°', { u: '°' }),
    () => W('Zwei Geraden, die sich nie schneiden, heißen …', 'parallel', ['senkrecht', 'schräg', 'gleich'], 'Parallele Geraden.'),
    () => { const a = pk([20, 40, 60]), b = pk([30, 50, 70]); return Z(`Zwei Winkel ${a}° und ${b}°. Summe?`, a + b, `${a + b}°`, { u: '°' }); }
  ], [
    () => { const a = pk([35, 50, 65, 110, 125]); return Z(`Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist der Nebenwinkel?`, 180 - a, `${180 - a}°`, { u: '°' }); },
    () => { const a = pk([35, 50, 65, 110, 125]); return Z(`Zwei Geraden schneiden sich. Ein Winkel ist ${a}°. Wie groß ist der Scheitelwinkel?`, a, 'Scheitelwinkel sind gleich groß.', { u: '°' }); },
    () => { const a = pk([40, 55, 70]); return Z(`Zwei parallele Geraden werden geschnitten. Ein Winkel ist ${a}°. Wie groß ist der Stufenwinkel?`, a, 'Stufenwinkel an Parallelen sind gleich groß.', { u: '°' }); },
    () => { const a = pk([40, 55, 70]); return Z(`An Parallelen ist ein Winkel ${a}°. Wie groß ist der Wechselwinkel?`, a, 'Wechselwinkel an Parallelen sind gleich groß.', { u: '°' }); },
    () => { const a = pk([30, 45, 60]), b = pk([50, 70, 80]); return Z(`Im Dreieck sind zwei Winkel ${a}° und ${b}°. Dritter Winkel?`, 180 - a - b, `180° − ${a}° − ${b}° = ${180 - a - b}°`, { u: '°' }); }
  ], [
    () => { const a = pk([40, 55, 70]); return Z(`An Parallelen ist ein Winkel ${a}°. Wie groß ist sein Nachbarwinkel (Nachbarwinkel an Parallelen)?`, 180 - a, `${180 - a}°`, { u: '°' }); },
    () => { const a = pk([50, 60, 70]), b = pk([40, 50, 60]); return Z(`Durch C verläuft die Parallele zu AB. Im Dreieck ABC ist α = ${a}°, β = ${b}°. γ?`, 180 - a - b, `Wechselwinkel: γ = 180° − ${a}° − ${b}° = ${180 - a - b}°`, { u: '°' }); },
    () => { const n = pk([4, 5, 6]); return Z(`Winkelsumme im ${n}-Eck?`, (n - 2) * 180, `(${n} − 2) · 180° = ${(n - 2) * 180}°`, { u: '°' }); },
    () => { const a = pk([100, 110, 120]), b = pk([60, 70, 80]), c = pk([50, 60]); return Z(`Im Viereck sind drei Winkel ${a}°, ${b}° und ${c}°. Vierter Winkel?`, 360 - a - b - c, `360° − ${a + b + c}° = ${360 - a - b - c}°`, { u: '°' }); },
    () => { const a = pk([2, 3, 4]); return Z(`Zwei Nebenwinkel: einer ist ${a}-mal so groß wie der andere. Kleinerer Winkel?`, 180 / (a + 1), `${fs(180, a + 1)} = ${de(180 / (a + 1))}°`, { u: '°' }); }
  ]]);

  /* ---------- 9 Lineare Gleichungen ---------- */
  const lg = () => { const x = rz(-6, 8), a = r(2, 7); let c; do c = r(-3, 6); while (c === a); const b = rz(-9, 9), d = a * x + b - c * x; return { x, a, b, c, d }; };
  st.push([[
    () => { const x = r(2, 12), a = r(2, 9); return Z(`Löse ${X} + ${a} = ${x + a}.`, x, `${X} = ${x}`, { lab: lx }); },
    () => { const x = r(2, 12), a = r(2, 9); return Z(`Löse ${a}${X} = ${a * x}.`, x, `${X} = ${fs(a * x, a)} = ${x}`, { lab: lx }); },
    () => { const x = r(2, 12), a = r(2, 9); return Z(`Löse ${X} − ${a} = ${x - a}.`, x, `${X} = ${x}`, { lab: lx }); },
    () => { const a = r(2, 6), b = rz(-5, 5); return Z(`Multipliziere aus: ${a} · (${lin(1, b)}) = <i>p</i>${X} + <i>q</i>`, [a, a * b], `${lin(a, a * b)}`, { lab: ['<i>p</i> =', '<i>q</i> ='] }); },
    () => { const x = rz(-5, 5), a = r(2, 5), b = rz(-9, 9); return JN(`Ist ${X} = ${de(x)} eine Lösung von ${lin(a, b)} = ${de(a * x + b)}?`, true, `${a} · ${kl(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${de(a * x + b)}`); }
  ], [
    () => { const x = rz(-6, 8), a = r(2, 7), b = rz(-9, 9); return Z(`Löse ${lin(a, b)} = ${de(a * x + b)}.`, x, `${a}${X} = ${de(a * x)}, ${X} = ${de(x)}`, { lab: lx }); },
    () => { const g = lg(); return Z(`Löse ${lin(g.a, g.b)} = ${lin(g.c, g.d)}.`, g.x, `${lin(g.a - g.c, 0)} = ${de(g.d - g.b)}, ${X} = ${de(g.x)}`, { lab: lx }); },
    () => { const x = rz(-5, 6), a = r(2, 5), b = rz(-4, 4), c = r(1, 3); return Z(`Löse ${a} · (${lin(1, b)}) = ${lin(c, a * x + a * b - c * x)}.`, x, `${lin(a, a * b)} = ${lin(c, a * x + a * b - c * x)}, ${X} = ${de(x)}`, { lab: lx }); },
    () => { const n = r(5, 30); return Z(`Drei aufeinanderfolgende natürliche Zahlen haben die Summe ${3 * n + 3}. Wie heißt die kleinste?`, n, `${X} + (${X} + 1) + (${X} + 2) = ${3 * n + 3} ⇒ ${X} = ${n}`, { lab: ['Zahl ='] }); },
    () => { const x = r(2, 9), a = r(2, 5), b = r(1, 9); return Z(`Ich denke mir eine Zahl, nehme sie mal ${a} und addiere ${b}. Ich erhalte ${a * x + b}. Welche Zahl?`, x, `${a}${X} + ${b} = ${a * x + b} ⇒ ${X} = ${x}`, { lab: ['Zahl ='] }); }
  ], [
    () => { const x = rz(-5, 6), a = r(2, 4), b = rz(-4, 4), c = a + r(1, 2), d = rz(-4, 4); const rr = a * (x + b) - c * (x + d); return Z(`Löse ${a}(${lin(1, b)}) = ${c}(${lin(1, d)}) ${rr < 0 ? '−' : '+'} ${Math.abs(rr)}.`, x, `${lin(a, a * b)} = ${lin(c, c * d + rr)} ⇒ ${X} = ${de(x)}`, { lab: lx }); },
    () => { const x = pk([2, 4, 6, 8]), a = pk([2, 3]); return Z(`Löse ${fs(X, 2)} + ${a} = ${x / 2 + a}.`, x, `${fs(X, 2)} = ${x / 2} ⇒ ${X} = ${x}`, { lab: lx }); },
    () => { const k = r(8, 15), a = r(20, 40); return Z(`Anna ist ${a - k} Jahre älter als Ben. Zusammen sind sie ${a + k - (a - k) + (a - k) * 0 + a + k - 2 * k} Jahre alt? – Ben ist ${k} Jahre alt. Wie alt ist Anna?`, a, 'Platzhalter', { lab: ['Alter ='] }); },
    () => { const b = r(5, 15), d = r(2, 8); return Z(`Ein Rechteck ist ${d} cm länger als breit und hat den Umfang ${4 * b + 2 * d} cm. Wie breit ist es?`, b, `2${X} + 2(${X} + ${d}) = ${4 * b + 2 * d} ⇒ 4${X} = ${4 * b} ⇒ ${X} = ${b}`, { u: 'cm' }); },
    () => W(`Welche Lösung hat ${lin(2, 3)} = 2(${X} + 1) + 1?`, 'Jede Zahl ist Lösung.', ['keine Lösung', `${X} = 0`, `${X} = 1`], `Rechts steht auch ${lin(2, 3)}.`)
  ]]);
  st[8][2][2] = () => { const b = r(8, 15), d = r(2, 9); return Z(`Anna ist ${d} Jahre älter als Ben. Zusammen sind sie ${2 * b + d} Jahre alt. Wie alt ist Ben?`, b, `${X} + (${X} + ${d}) = ${2 * b + d} ⇒ ${X} = ${b}`, { lab: ['Alter ='] }); };

  /* ---------- 10 Prozentrechnung vertieft ---------- */
  st.push([[
    () => { const g = r(2, 20) * 10, p = pk([10, 20, 25, 50]); return Z(`${p} % von ${g} €?`, g * p / 100, `${g * p / 100}`, { u: '€' }); },
    () => { const p = pk([5, 19, 7, 12, 25]); return Z(`Schreibe ${p} % als Dezimalzahl.`, p / 100, `${de(p / 100)}`, { lab: E }); },
    () => { const g = r(2, 9) * 100, w = r(1, 9) * g / 100; return Z(`${w} von ${g} sind wie viel Prozent?`, w / g * 100, `${fs(w, g)} = ${de(w / g * 100)} %`, { u: '%' }); },
    () => { const g = r(2, 9) * 10; return Z(`Ein Preis von ${g * 10} € steigt um 10 %. Neuer Preis?`, g * 11, `${g * 10} + ${g} = ${g * 11}`, { u: '€' }); },
    () => { const p = pk([20, 25, 40]); return Z(`Nach ${p} % Rabatt zahlt man wie viel Prozent des alten Preises?`, 100 - p, `${100 - p} %`, { u: '%' }); }
  ], [
    () => { const g = r(2, 10) * 100; return Z(`Ein Fahrrad kostet ohne Steuer ${g} €. Dazu kommen 19 % Mehrwertsteuer. Endpreis?`, g * 1.19, `${g} · 1,19 = ${eu(g * 1.19)}`, { u: '€' }); },
    () => { const n = r(2, 10) * 119; return Z(`Ein Gerät kostet einschließlich 19 % Mehrwertsteuer ${n} €. Preis ohne Steuer?`, n / 1.19, `${fs(n, '1,19')} = ${n / 1.19}`, { u: '€' }); },
    () => { const p = pk([10, 20, 25]); return Z(`Ein Preis von 100 € steigt um ${p} %, dann noch einmal um ${p} %. Endpreis?`, 100 * (1 + p / 100) ** 2, `100 · ${de(1 + p / 100)}² = ${de(100 * (1 + p / 100) ** 2)}`, { u: '€' }); },
    () => { const p = pk([15, 20, 25]), n = pk([68, 80, 120]); return Z(`Nach ${p} % Rabatt kostet eine Hose ${de(n * (100 - p) / 100)} €. Ursprünglicher Preis?`, n, `${fs(de(n * (100 - p) / 100), de((100 - p) / 100))} = ${n}`, { u: '€' }); },
    () => { const p = pk([15, 20, 30]); return Z(`Ein Preis wird um ${p} % gesenkt. Mit welchem Faktor multiplizierst du?`, (100 - p) / 100, `${de((100 - p) / 100)}`, { lab: ['Faktor ='] }); }
  ], [
    () => { const p = pk([10, 20, 25, 50]); return Z(`Ein Preis steigt um ${p} % und sinkt danach um ${p} %. Um wie viel Prozent hat er sich insgesamt verändert (negativ für weniger)?`, ((1 + p / 100) * (1 - p / 100) - 1) * 100, `${de(1 + p / 100)} · ${de(1 - p / 100)} = ${de((1 + p / 100) * (1 - p / 100))} ⇒ ${de(((1 + p / 100) * (1 - p / 100) - 1) * 100)} %`, { u: '%' }); },
    () => { const k = r(2, 10) * 1000, p = pk([2, 3, 4]); return Z(`${eu(k)} € werden ein Jahr lang zu ${p} % verzinst. Zinsen?`, k * p / 100, `${eu(k)} · ${de(p / 100)} = ${eu(k * p / 100)}`, { u: '€' }); },
    () => { const k = pk([1000, 2000, 5000]), p = pk([2, 5]); return Z(`${eu(k)} € werden zwei Jahre lang zu ${p} % verzinst (Zinseszins). Guthaben?`, k * (1 + p / 100) ** 2, `${eu(k)} · ${de(1 + p / 100)}² = ${eu(k * (1 + p / 100) ** 2)}`, { u: '€' }); },
    () => { const z = pk([60, 90, 120]), p = pk([3, 4, 6]); return Z(`Für ein Guthaben gibt es bei ${p} % Zins ${z} € Zinsen im Jahr. Wie groß ist das Guthaben?`, z / p * 100, `${fs(z, de(p / 100))} = ${eu(z / p * 100)}`, { u: '€' }); },
    () => { const a = pk([80, 120, 200]), b = a * pk([1.25, 1.5, 0.75]); return Z(`Ein Preis ändert sich von ${a} € auf ${b} €. Um wie viel Prozent (negativ für weniger)?`, (b - a) / a * 100, `${fs(de(b - a), a)} = ${de((b - a) / a * 100)} %`, { u: '%' }); }
  ]]);

  /* ---------- 11 Kenngrößen von Daten ---------- */
  const med = w => { const s = [...w].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  st.push([[
    () => { const w = [r(1, 9), r(1, 9), r(1, 9)]; return Z(`Mittelwert von ${w.join(', ')}?`, w.reduce((a, b) => a + b) / 3, `${fs(w.reduce((a, b) => a + b), 3)} = ${de(Math.round(w.reduce((a, b) => a + b) / 3 * 100) / 100)}`, { lab: E, tol: .006 }); },
    () => { const a = r(2, 9), b = a + 2 * r(1, 5); return Z(`Welche Zahl liegt genau in der Mitte zwischen ${a} und ${b}?`, (a + b) / 2, `${(a + b) / 2}`, { lab: E }); },
    () => { const w = mische([r(1, 9), r(1, 9), r(1, 9), r(1, 9), r(1, 9)]); return Z(`Ordne ${w.join(', ')} der Größe nach. Welche Zahl steht in der Mitte?`, med(w), `${[...w].sort((a, b) => a - b).join(', ')}`, { lab: E }); },
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`Größter minus kleinster Wert von ${w.join(', ')}?`, Math.max(...w) - Math.min(...w), `${Math.max(...w)} − ${Math.min(...w)}`, { lab: E }); },
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)]; return Z(`Summe von ${w.join(', ')}?`, w.reduce((a, b) => a + b), `${w.reduce((a, b) => a + b)}`, { lab: E }); }
  ], [
    () => { const w = [0, 1, 1, 2, 3, 4, pk([17, 20, 25])]; return Z(`Sieben Kinder nennen die Zahl ihrer Haustiere: ${w.join(', ')}. Median?`, 2, 'Mittlerer Wert der geordneten Liste: 2', { lab: ['Median ='] }); },
    () => { const w = [0, 1, 1, 2, 3, 4, pk([17, 24])]; const s = w.reduce((a, b) => a + b); return Z(`Daten: ${w.join(', ')}. Arithmetisches Mittel?`, s / 7, `${fs(s, 7)} = ${de(s / 7)}`, { lab: ['Mittel ='], tol: .006 }); },
    () => { const w = mische([r(1, 20), r(1, 20), r(1, 20), r(1, 20)]); return Z(`Bestimme den Median von ${w.join(', ')}.`, med(w), `Geordnet: ${[...w].sort((a, b) => a - b).join(', ')}; Mitte der beiden mittleren Werte: ${de(med(w))}`, { lab: ['Median ='] }); },
    () => { const w = mische([r(1, 20), r(1, 20), r(1, 20), r(1, 20), r(1, 20)]); return Z(`Spannweite von ${w.join(', ')}?`, Math.max(...w) - Math.min(...w), `${Math.max(...w)} − ${Math.min(...w)} = ${Math.max(...w) - Math.min(...w)}`, { lab: ['Spannweite ='] }); },
    () => W('Ein Ausreißer (sehr großer Wert) kommt dazu. Welche Kenngröße ändert sich kaum?', 'der Median', ['das arithmetische Mittel', 'die Spannweite', 'die Summe'], 'Der Median hängt nur von der Reihenfolge ab.')
  ], [
    () => { const w = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)], m = r(3, 8); const x = 5 * m - w.reduce((a, b) => a + b); if (x < 0) return Z(`Vier Werte haben den Mittelwert ${m}. Summe der Werte?`, 4 * m, `4 · ${m} = ${4 * m}`, { lab: ['Summe ='] }); return Z(`Werte ${w.join(', ')} und ein fünfter. Mittelwert aller fünf ist ${m}. Fünfter Wert?`, x, `5 · ${m} − ${w.reduce((a, b) => a + b)} = ${x}`, { lab: ['Wert ='] }); },
    () => { const n = r(20, 30), m = r(2, 4); return Z(`${n} Kinder lesen im Schnitt ${m} Bücher pro Monat. Wie viele Bücher zusammen?`, n * m, `${n} · ${m} = ${n * m}`, { lab: ['Bücher ='] }); },
    () => { const w = mische([r(1, 9), r(1, 9), r(1, 9), r(1, 9), r(1, 9), r(1, 9)]), m = med(w); return Z(`Median der sechs Werte ${w.join(', ')}?`, m, `Geordnet: ${[...w].sort((a, b) => a - b).join(', ')}; Mitte der beiden mittleren Werte: ${de(m)}`, { lab: ['Median ='] }); },
    () => { const w = [2, 4, 4, 5, 6, 9]; return Z(`Daten: ${w.join(', ')}. Wie groß ist der Unterschied zwischen Mittelwert und Median?`, 0.5, `Mittel ${fs(30, 6)} = 5, Median ${fs('4 + 5', 2)} = 4,5: Unterschied 0,5`, { lab: E }); },
    () => W('Welche Kenngröße ist bei „Durchschnittseinkommen“ meist gemeint und kann durch wenige Reiche verzerrt sein?', 'das arithmetische Mittel', ['der Median', 'der Modalwert', 'das Minimum'], 'Wenige sehr große Werte ziehen das Mittel nach oben.')
  ]]);

  /* ---------- 12 Kongruenz ---------- */
  st.push([[
    () => W('Zwei Figuren heißen kongruent, wenn …', '… sie deckungsgleich sind.', ['… sie gleich viele Ecken haben.', '… sie gleich groß aussehen.', '… sie dieselbe Farbe haben.'], 'Deckungsgleich: durch Verschieben, Drehen, Spiegeln aufeinander legbar.'),
    () => { const a = r(2, 6), b = r(2, 6), c = r(2, 6); return Z(`Ein Dreieck hat die Seiten ${a} cm, ${b} cm, ${c} cm. Umfang?`, a + b + c, `${a + b + c}`, { u: 'cm' }); },
    () => Z('Wie groß ist die Winkelsumme im Dreieck?', 180, '180°', { u: '°' }),
    () => { const a = pk([30, 45, 60]), b = pk([50, 70, 80]); return Z(`Zwei Winkel eines Dreiecks: ${a}° und ${b}°. Dritter?`, 180 - a - b, `${180 - a - b}°`, { u: '°' }); },
    () => JN('Sind zwei Quadrate mit gleicher Seitenlänge kongruent?', true, 'Sie sind deckungsgleich.')
  ], [
    () => { const s = mische(['sss', 'sws', 'wsw', 'Ssw']); return W('Welcher Satz ist kein Kongruenzsatz für Dreiecke?', 'www', ['sss', 'sws', 'wsw'], 'Drei Winkel legen nur die Form fest, nicht die Größe.'); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(a + b, a + b + 3); return JN(`Gibt es ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm?`, false, `${a} + ${b} = ${a + b} ist nicht größer als ${c}.`); },
    () => { const a = r(3, 6), b = r(3, 6), c = r(Math.abs(a - b) + 1, a + b - 1); return JN(`Gibt es ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm?`, true, 'Je zwei Seiten zusammen sind länger als die dritte.'); },
    () => W('Zwei Seiten und der eingeschlossene Winkel sind gegeben. Welcher Satz?', 'sws', ['sss', 'wsw', 'SsW'], 'Seite – Winkel – Seite.'),
    () => W('Eine Seite und die beiden anliegenden Winkel sind gegeben. Welcher Satz?', 'wsw', ['sws', 'sss', 'SsW'], 'Winkel – Seite – Winkel.')
  ], [
    () => { const a = r(2, 5), b = r(3, 7); return Z(`Zwei Seiten eines Dreiecks sind ${a} cm und ${b} cm. Wie lang muss die dritte mindestens sein (ganze cm, echtes Dreieck)?`, Math.abs(a - b) + 1, `länger als ${Math.abs(a - b)} cm: ${Math.abs(a - b) + 1} cm`, { u: 'cm' }); },
    () => { const a = r(2, 5), b = r(3, 7); return Z(`Zwei Seiten sind ${a} cm und ${b} cm. Größte ganze Länge der dritten Seite?`, a + b - 1, `kürzer als ${a + b} cm: ${a + b - 1} cm`, { u: 'cm' }); },
    () => W('Bei SsW muss der gegebene Winkel …', '… der größeren der beiden Seiten gegenüberliegen.', ['… zwischen den Seiten liegen.', '… 90° sein.', '… der kleineren Seite gegenüberliegen.'], 'Sonst sind zwei verschiedene Dreiecke möglich.'),
    () => JN('Legen drei Winkel ein Dreieck eindeutig fest?', false, 'Es gibt beliebig viele ähnliche Dreiecke.'),
    () => { const a = 4, b = 3; return W(`Zwei Stäbe von ${a} cm und ${b} cm sind gelenkig verbunden. Was legt das Dreieck eindeutig fest?`, 'der Winkel zwischen den Stäben', ['ein beliebiger Winkel', 'nichts mehr', 'die Farbe der Stäbe'], 'sws: eingeschlossener Winkel.'); }
  ]]);

  /* ---------- 13 Besondere Dreiecke ---------- */
  st.push([[
    () => Z('Winkel im gleichseitigen Dreieck?', 60, `${fs(180, 3)} = 60°`, { u: '°' }),
    () => { const s = r(2, 9); return Z(`Ein gleichseitiges Dreieck hat die Seite ${s} cm. Umfang?`, 3 * s, `${3 * s}`, { u: 'cm' }); },
    () => W('Ein Dreieck mit zwei gleich langen Seiten heißt …', 'gleichschenklig', ['gleichseitig', 'rechtwinklig', 'stumpfwinklig'], 'Die gleichen Seiten heißen Schenkel.'),
    () => { const a = pk([30, 40, 50]); return Z(`Im rechtwinkligen Dreieck ist ein Winkel ${a}°. Der andere spitze Winkel?`, 90 - a, `${90 - a}°`, { u: '°' }); },
    () => W('Ein Dreieck mit einem Winkel von 120° heißt …', 'stumpfwinklig', ['spitzwinklig', 'rechtwinklig', 'gleichseitig'], 'Ein Winkel größer als 90°.')
  ], [
    () => { const g = pk([40, 50, 80, 100]); return Z(`Gleichschenkliges Dreieck: Winkel an der Spitze ${g}°. Basiswinkel?`, (180 - g) / 2, `${fs(180 - g, 2)} = ${(180 - g) / 2}°`, { u: '°' }); },
    () => { const b = pk([40, 50, 65, 70]); return Z(`Gleichschenkliges Dreieck: Basiswinkel ${b}°. Winkel an der Spitze?`, 180 - 2 * b, `180° − 2 · ${b}° = ${180 - 2 * b}°`, { u: '°' }); },
    () => { const s = r(3, 9), b = r(2, 6); return Z(`Gleichschenkliges Dreieck: Schenkel ${s} cm, Basis ${b} cm. Umfang?`, 2 * s + b, `2 · ${s} + ${b} = ${2 * s + b}`, { u: 'cm' }); },
    () => W('„Wenn es regnet, ist die Straße nass.“ Wie lautet die Umkehrung?', 'Wenn die Straße nass ist, regnet es.', ['Wenn es nicht regnet, ist die Straße trocken.', 'Es regnet immer.', 'Die Straße ist nie nass.'], 'Voraussetzung und Folgerung tauschen.'),
    () => JN('Stimmt die Umkehrung von „Wenn ein Viereck ein Quadrat ist, hat es vier gleich lange Seiten“?', false, 'Auch eine Raute hat vier gleich lange Seiten.')
  ], [
    () => { const u = 3 * r(3, 9); return Z(`Ein gleichseitiges Dreieck hat den Umfang ${u} cm. Seitenlänge?`, u / 3, `${fs(u, 3)} = ${u / 3}`, { u: 'cm' }); },
    () => { const u = 2 * r(8, 20), b = 2 * r(2, 5); return Z(`Gleichschenkliges Dreieck: Umfang ${u} cm, Basis ${b} cm. Schenkellänge?`, (u - b) / 2, `${fs(u - b, 2)} = ${(u - b) / 2}`, { u: 'cm' }); },
    () => { const b = pk([30, 36, 45]); return Z(`Gleichschenkliges Dreieck: Der Winkel an der Spitze ist doppelt so groß wie ein Basiswinkel. Basiswinkel?`, 45, `${X} + ${X} + 2${X} = 180° ⇒ ${X} = 45°`, { u: '°' }); },
    () => JN('Kann ein gleichschenkliges Dreieck rechtwinklig sein?', true, 'Basiswinkel je 45°, Spitze 90°.'),
    () => W('Ein Dreieck hat die Winkel 50°, 50° und 80°. Welche Seiten sind gleich lang?', 'die beiden Seiten, die den 50°-Winkeln gegenüberliegen', ['alle drei', 'keine', 'die Seite gegenüber 80° und eine weitere beliebige'], 'Gleiche Winkel liegen gleichen Seiten gegenüber.')
  ]]);

  /* ---------- 14 Satz des Thales, Umkreis ---------- */
  st.push([[
    () => { const d = 2 * r(2, 8); return Z(`Ein Kreis hat den Durchmesser ${d} cm. Radius?`, d / 2, `${d / 2}`, { u: 'cm' }); },
    () => Z('Wie groß ist ein rechter Winkel?', 90, '90°', { u: '°' }),
    () => { const a = pk([25, 35, 40, 55]); return Z(`Im rechtwinkligen Dreieck ist α = ${a}°. Wie groß ist β?`, 90 - a, `${90 - a}°`, { u: '°' }); },
    () => W('Wo liegen alle Punkte, die von A und B gleich weit entfernt sind?', 'auf der Mittelsenkrechten von [AB]', ['auf dem Kreis um A', 'auf der Strecke [AB]', 'auf der Winkelhalbierenden'], 'Mittelsenkrechte.'),
    () => W('Was ist der Mittelpunkt eines Kreises?', 'der Punkt, der von allen Kreispunkten gleich weit entfernt ist', ['ein Punkt auf dem Kreis', 'der höchste Punkt', 'der Schnitt zweier Tangenten'], 'Abstand = Radius.')
  ], [
    () => { const a = pk([20, 35, 50, 65]); return Z(`C liegt auf dem Halbkreis über [AB], α = ${a}°. Wie groß ist β?`, 90 - a, `Thales: γ = 90°, β = ${90 - a}°`, { u: '°' }); },
    () => Z('C liegt auf dem Halbkreis über [AB]. Wie groß ist der Winkel bei C?', 90, 'Satz des Thales: 90°', { u: '°' }),
    () => W('Wo liegt der Umkreismittelpunkt eines Dreiecks?', 'im Schnittpunkt der Mittelsenkrechten', ['im Schnittpunkt der Winkelhalbierenden', 'im Schnittpunkt der Höhen', 'auf der längsten Seite immer in der Mitte'], 'Er ist von allen Ecken gleich weit entfernt.'),
    () => { const c = 2 * r(2, 8); return Z(`Im rechtwinkligen Dreieck ist die Hypotenuse ${c} cm lang. Umkreisradius?`, c / 2, `Thaleskreis: ${fs(c, 2)} = ${c / 2}`, { u: 'cm' }); },
    () => W('Wo liegt der Umkreismittelpunkt eines rechtwinkligen Dreiecks?', 'in der Mitte der Hypotenuse', ['in der rechtwinkligen Ecke', 'außerhalb des Dreiecks', 'im Schwerpunkt'], 'Die Hypotenuse ist Durchmesser des Thaleskreises.')
  ], [
    () => W('C liegt außerhalb des Thaleskreises über [AB]. Der Winkel bei C ist …', 'kleiner als 90°', ['größer als 90°', 'genau 90°'], 'Außerhalb wird der Winkel spitzer.'),
    () => W('C liegt innerhalb des Thaleskreises über [AB]. Der Winkel bei C ist …', 'größer als 90°', ['kleiner als 90°', 'genau 90°'], 'Innerhalb wird der Winkel stumpfer.'),
    () => W('Wo liegt der Umkreismittelpunkt eines stumpfwinkligen Dreiecks?', 'außerhalb des Dreiecks', ['innerhalb des Dreiecks', 'auf einer Seite', 'in einer Ecke'], 'Die Mittelsenkrechten schneiden sich außen.'),
    () => { const a = pk([30, 40]), b = 90 - a; return Z(`Im Thalesdreieck mit Mittelpunkt M ist α = ${a}°. Das Dreieck AMC ist gleichschenklig. Wie groß ist der Winkel AMC?`, 180 - 2 * a, `180° − 2 · ${a}° = ${180 - 2 * a}°`, { u: '°' }); },
    () => { const r0 = r(3, 8); return Z(`Ein Kreis hat den Radius ${r0} cm. Wie lang ist die längste Seite eines rechtwinkligen Dreiecks, dessen Ecken auf dem Kreis liegen?`, 2 * r0, `Hypotenuse = Durchmesser = ${2 * r0}`, { u: 'cm' }); }
  ]]);

  /* ---------- 15 Dreiecke konstruieren ---------- */
  st.push([[
    () => { const a = pk([30, 45, 60]), b = pk([50, 70]); return Z(`Ein Dreieck hat α = ${a}° und β = ${b}°. γ?`, 180 - a - b, `${180 - a - b}°`, { u: '°' }); },
    () => W('Welche Angaben legen ein Dreieck eindeutig fest?', 'drei Seiten (passend)', ['drei Winkel', 'zwei Seiten', 'ein Winkel'], 'sss.'),
    () => { const s = r(2, 9); return Z(`Maßstab 1 : 100. Eine Strecke ist ${s} cm lang gezeichnet. Wirkliche Länge in m?`, s, `${s} cm · 100 = ${s} m`, { u: 'm' }); },
    () => { const a = pk([30, 60]); return Z(`Ein rechtwinkliges Dreieck hat einen Winkel von ${a}°. Dritter Winkel?`, 90 - a, `${90 - a}°`, { u: '°' }); },
    () => W('Womit überträgt man eine Strecke in der Konstruktion?', 'mit dem Zirkel', ['mit dem Winkelmesser', 'mit dem Radiergummi', 'nach Augenmaß'], 'Zirkel auf die Länge einstellen.')
  ], [
    () => W(`Gegeben: c = 6 cm, die Höhe h<sub>c</sub> = 4 cm und b = 5 cm. Womit beginnst du?`, 'mit der Strecke c und einer Parallelen im Abstand 4 cm', ['mit dem Winkel γ', 'mit einem Kreis um C', 'mit der Höhe allein'], 'C liegt auf der Parallelen zu c im Abstand h<sub>c</sub>.'),
    () => { const e = 20, w = pk([45]); return Z(`Ein Baum wird aus ${e} m Entfernung unter 45° angepeilt (Augenhöhe vernachlässigt). Wie hoch ist er?`, e, 'Gleichschenklig-rechtwinklig: Höhe = Entfernung.', { u: 'm' }); },
    () => { const a = r(3, 7), b = r(3, 7), c = r(Math.abs(a - b) + 1, a + b - 1); return JN(`Lässt sich ein Dreieck mit a = ${a} cm, b = ${b} cm, c = ${c} cm konstruieren?`, true, 'Dreiecksungleichung erfüllt.'); },
    () => { const a = pk([1, 2]), b = pk([3, 4]), c = r(a + b + 1, a + b + 3); return JN(`Lässt sich ein Dreieck mit a = ${a} cm, b = ${b} cm, c = ${c} cm konstruieren?`, false, `${a} + ${b} &lt; ${c}`); },
    () => W('Gegeben sind c, α und β. Welcher Kongruenzsatz?', 'wsw', ['sws', 'sss', 'SsW'], 'Eine Seite mit beiden anliegenden Winkeln.')
  ], [
    () => { const a = pk([100, 110]), b = pk([80, 90]); return JN(`Lässt sich ein Dreieck mit α = ${a}° und β = ${b}° konstruieren?`, false, `${a}° + ${b}° ≥ 180°`); },
    () => { const s = pk([2, 4, 5]), k = pk([50, 100, 200]); return Z(`Ein Grundstück wird im Maßstab 1 : ${k * 10} gezeichnet. ${s} cm auf dem Plan sind wie viele m?`, s * k / 10, `${s} · ${k * 10} cm = ${de(s * k / 10)} m`, { u: 'm' }); },
    () => W('Gegeben: a = 5 cm, b = 3 cm, α = 40° (gegenüber a). Wie viele Dreiecke gibt es?', 'genau eines', ['zwei', 'keines', 'unendlich viele'], 'SsW: Der Winkel liegt der größeren Seite gegenüber.'),
    () => W('Gegeben: a = 3 cm, b = 5 cm, α = 30° (gegenüber a). Was kann passieren?', 'Es gibt zwei verschiedene Dreiecke.', ['Es gibt genau eines.', 'Es ist immer rechtwinklig.'], 'Der Winkel liegt der kleineren Seite gegenüber: zwei Lösungen möglich.'),
    () => { const e = pk([10, 20, 30]); return Z(`Ein Turm wird aus ${e} m Entfernung unter 45° angepeilt, die Augenhöhe ist 1,5 m. Wie hoch ist der Turm?`, e + 1.5, `${e} + 1,5 = ${de(e + 1.5)}`, { u: 'm' }); }
  ]]);

  return st;
})();
