/* Ausprobieren-Kästen Mathematik 12 – je Station die erste Aufgabe (selbst geschrieben). */
const exGgt = (a, b) => b ? exGgt(b, a % b) : Math.abs(a);
const exBr = (z, n) => { if (n < 0) { z = -z; n = -n; } const g = exGgt(z, n) || 1; z /= g; n /= g; return n === 1 ? exF(z) : (z < 0 ? '−' : '') + exB(Math.abs(z), n); };
const exLn = (K, a, b, c, d, f, s = '') => `<line x1="${K.X(a)}" y1="${K.Y(b)}" x2="${K.X(c)}" y2="${K.Y(d)}" style="stroke:${f};stroke-width:2.2;${s}"/>`;
const exK = v => v < 0 ? '(' + exF(v) + ')' : exF(v);
const EX = {
  /* 1 Stammfunktion */
  a01: { t: `Fahre mit dem Punkt über ${Z('<i>f</i>(<i>x</i>) = <i>x</i>²')}. Die Tangentensteigung ist der Wert der Ableitung.`, b: d => {
    const s = exSvg(d, 340, 130, 'Normalparabel mit Tangente'), o = exOut(d), K = exKS(340, 130, -3, 3, -1, 9);
    const zeig = x => { s.innerHTML = K.g + K.kurve(t => t * t, EXC.y) + K.kurve(t => x * x + 2 * x * (t - x), EXC.b) + K.pkt(x, x * x, EXC.r);
      o.innerHTML = `${Z(`<i>f</i> ′(${exF(x)}) = 2 · ${exK(x)} = ${exF(2 * x)}`)}: So steil ist die Tangente an dieser Stelle.`; };
    exSl(d, Z('<i>x</i>'), [-2, -1, -0.5, 0, 0.5, 1, 2, 2.5], 1, v => exF(v), zeig); zeig(1); } },
  /* 2 Die e-Funktion und ln */
  a21: { t: `Stelle Basis und Exponent ein. Alle Graphen ${Z('<i>a</i><sup><i>x</i></sup>')} gehen durch denselben Punkt.`, b: d => {
    const s = exSvg(d, 340, 130, 'Exponentialfunktion'), o = exOut(d), K = exKS(340, 130, -2.5, 2.5, -1, 8); let a = 4, x = 0;
    const zeig = () => { s.innerHTML = K.g + K.kurve(t => a ** t, EXC.y) + K.pkt(0, 1, EXC.b, '(0 | 1)') + K.pkt(x, a ** x, EXC.r);
      o.innerHTML = `${Z(`${exF(a, 1)}<sup>${exF(x)}</sup> = ${exF(a ** x, 3)}`)}${x === 0 ? ': Hoch 0 ergibt immer 1.' : '.'}`; };
    exSl(d, 'Basis', [0.5, 1.5, 4, 5], 4, v => exF(v, 1), v => { a = v; zeig(); }); exSl(d, 'Exponent', [-2, -1, 0, 1, 1.5], 0, v => exF(v), v => { x = v; zeig(); }); zeig(); } },
  /* 3 Produktregel */
  b01: { t: 'Stelle die beiden Hochzahlen ein. Gezählt werden die Faktoren x.', b: d => {
    const o = exOut(d); let m = 3, n = 4;
    const zeig = () => { o.innerHTML = `${Z(`<i>x</i><sup>${m}</sup> · <i>x</i><sup>${n}</sup> = ${Array(m + n).fill('<i>x</i>').join(' · ')} = <i>x</i><sup>${m + n}</sup>`)}: Die Hochzahlen werden addiert.`; };
    exSl(d, 'erste', exRange(1, 4, 1), 3, v => v, v => { m = v; zeig(); }); exSl(d, 'zweite', [1, 2, 4], 4, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 4 Kettenregel */
  b31: { t: `Stelle den Faktor ${Z('<i>k</i>')} in ${Z('<i>g</i>(<i>x</i>) = <i>f</i>(<i>k</i><i>x</i>)')} ein. Der Graph wird in x-Richtung gestaucht oder gestreckt.`, b: d => {
    const s = exSvg(d, 340, 130, 'Gestauchte Parabel'), o = exOut(d), K = exKS(340, 130, -3, 3, -1, 5), f = x => x * x;
    const zeig = k => { s.innerHTML = K.g + K.kurve(f, 'currentColor') + K.kurve(x => f(k * x), EXC.y) + K.pkt(2, 4, 'currentColor') + K.pkt(2 / k, 4, EXC.r);
      o.innerHTML = `Der Wert ${Z('<i>f</i>(2)')} steht bei ${Z('<i>g</i>')} schon an der Stelle ${Z('<i>x</i> = ')}${exB(2, exF(k))}${Z(` = ${exF(2 / k, 2)}`)}, denn ${Z(`${exF(k)} · ${exF(2 / k, 2)} = 2`)}.`; };
    exSl(d, Z('<i>k</i>'), [0.5, 1, 3, 4], 4, v => exF(v), zeig); zeig(4); } },
  /* 5 Quotientenregel */
  c01: { t: `Stelle die Hochzahlen in ${Z('<i>u</i> = <i>x</i><sup><i>a</i></sup>')} und ${Z('<i>v</i> = <i>x</i><sup><i>b</i></sup>')} ein und vergleiche beide Wege.`, b: d => {
    const o = exOut(d); let a = 2, b = 3;
    const zeig = () => { const p = a + b, w = e => e === 1 ? '<i>x</i>' : `<i>x</i><sup>${e}</sup>`;
      o.innerHTML = `Direkt: ${Z(`(${w(p)})′ = ${p}${w(p - 1)}`)}. Mit der Produktregel: ${Z(`${a}${w(a - 1)} · ${w(b)} + ${w(a)} · ${b}${w(b - 1)} = ${a}${w(p - 1)} + ${b}${w(p - 1)} = ${p}${w(p - 1)}`)}.`; };
    exSl(d, Z('<i>a</i>'), exRange(2, 4, 1), 2, v => v, v => { a = v; zeig(); }); exSl(d, Z('<i>b</i>'), exRange(2, 4, 1), 3, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 6 Umkehrfunktion und Wurzel */
  d01: { t: 'Stelle eine Zahl ein. Quadrieren und Wurzelziehen heben sich auf.', b: d => {
    const s = exSvg(d, 340, 130, 'Parabel und Wurzelgraph'), o = exOut(d), K = exKS(340, 130, 0, 6, 0, 6);
    const zeig = a => { s.innerHTML = K.g + exLn(K, 0, 0, 6, 6, 'currentColor', 'stroke-dasharray:4 4;opacity:.5') + K.kurve(x => x * x, EXC.y) + K.kurve(x => Math.sqrt(x), EXC.b) + (a * a <= 6 ? K.pkt(a, a * a, EXC.y) + K.pkt(a * a, a, EXC.b) : '');
      o.innerHTML = `${Z(`${exF(a, 1)}² = ${exF(a * a, 2)}`)} und ${Z(`√${exF(a * a, 2)} = ${exF(a, 1)}`)}. Die beiden Punkte liegen spiegelbildlich zur gestrichelten Geraden.`; };
    exSl(d, 'Zahl', [0.5, 1, 1.5, 2, 2.4], 2, v => exF(v, 1), zeig); zeig(2); } },
  /* 7 Die Logarithmusfunktion */
  d41: { t: `Stelle eine Zahl ein. ${Z('ln')} fragt nach der Hochzahl zur Basis e, die e-Funktion macht das rückgängig.`, b: d => {
    const o = exOut(d);
    const zeig = y => { const l = Math.log(y); o.innerHTML = `${Z(`ln ${y} ≈ ${exF(l, 3)}`)}, denn ${Z(`e<sup>${exF(l, 3)}</sup> ≈ ${y}`)}. Also ${Z(`e<sup>ln ${y}</sup> = ${y}`)}.`; };
    exSl(d, 'Zahl', [2, 3, 7, 10, 20], 7, v => v, zeig); zeig(7); } },
  /* 8 Zufallsgrößen */
  e01: { t: 'Stelle ein, wie viele gleich wahrscheinliche Seiten der Würfel hat.', b: d => {
    const s = exSvg(d, 340, 46, 'Seiten des Würfels'), o = exOut(d);
    const zeig = n => { let h = ''; const w = 300 / n; for (let i = 0; i < n; i++) h += `<rect x="${20 + i * w + 1}" y="8" width="${w - 2}" height="28" rx="3" style="fill:${i === n - 1 ? EXC.y : 'none'};stroke:currentColor;stroke-opacity:.5"/>`; s.innerHTML = h;
      o.innerHTML = `Eine von ${n} Seiten: ${Z('P(höchste Zahl) = ')}${exB(1, n)}${Z(` ≈ ${exF(1 / n, 3)}`)}.`; };
    exSl(d, 'Seiten', [4, 8, 10, 12, 20], 8, v => v, zeig); zeig(8); } },
  /* 9 Bernoulli-Ketten */
  f01: { t: 'Stelle ein, wie oft die Münze geworfen wird. Jeder Wurf verdoppelt die Zahl der Ergebnisse.', b: d => {
    const o = exOut(d);
    const zeig = n => { const L = n <= 2 ? ` Alle Ergebnisse: ${(n === 1 ? ['K', 'Z'] : ['KK', 'KZ', 'ZK', 'ZZ']).join(', ')}.` : '';
      o.innerHTML = `${Z(`${Array(n).fill(2).join(' · ')} = ${2 ** n}`)} Ergebnisse.${L}`; };
    exSl(d, 'Würfe', [1, 2, 4, 5, 6], 2, v => v, zeig); zeig(2); } },
  /* 10 Binomialverteilung */
  f31: { t: `Stelle Prozentsatz und Anzahl ein. So berechnet man auch den Erwartungswert ${Z('<i>n</i> · <i>p</i>')}.`, b: d => {
    const o = exOut(d); let p = 20, n = 60;
    const zeig = () => { o.innerHTML = `${p} % von ${n}: ${ZF([p, 100], ` · ${n} = ${exF(p * n / 100)}`)}. Bei ${n} Versuchen mit ${Z(`<i>p</i> = ${exF(p / 100)}`)} erwartet man im Mittel ${exF(p * n / 100)} Treffer.`; };
    exSl(d, 'Prozentsatz', [10, 20, 50, 75], 20, v => v + ' %', v => { p = v; zeig(); }); exSl(d, 'Anzahl', [20, 60, 80, 100], 60, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 11 Signifikanztest */
  g01: { t: 'Stelle Wurfzahl und Kopfzahl ein und lies den Anteil als Dezimalzahl ab.', b: d => {
    const o = exOut(d); let k = 18, n = 25;
    const zeig = () => { if (k > n) k = n; o.innerHTML = `${ZF([k, n], ` = ${exF(k / n, 3)}`)}${Math.abs(k / n - 0.5) > 0.15 ? ': deutlich mehr als die Hälfte – ist die Münze fair?' : ': nicht weit von der Hälfte entfernt.'}`; };
    exSl(d, 'Würfe', [10, 25, 50], 25, v => v, v => { n = v; zeig(); }); exSl(d, 'Kopf', [3, 6, 9, 12, 18, 22], 18, v => v, v => { k = v; zeig(); }); zeig(); } },
  /* 12 Fehler beim Testen */
  g31: { t: 'Stelle die Grenze und die Wahrscheinlichkeit links davon ein. Rechts davon liegt das Gegenereignis.', b: d => {
    const s = exSvg(d, 340, 46, 'Zweigeteilter Streifen'), o = exOut(d); let k = 11, a = 0.3;
    const zeig = () => { s.innerHTML = `<rect x="20" y="8" width="${300 * a}" height="28" style="fill:${EXC.b}"/><rect x="${20 + 300 * a}" y="8" width="${300 * (1 - a)}" height="28" style="fill:${EXC.y}"/>`;
      o.innerHTML = `${Z(`P(<i>X</i> ≤ ${k}) = ${exF(a)}`)}, also ${Z(`P(<i>X</i> ≥ ${k + 1}) = 1 − ${exF(a)} = ${exF(1 - a)}`)}. Zusammen ist es sicher.`; };
    exSl(d, 'Grenze', [8, 11, 16], 11, v => v, v => { k = v; zeig(); }); exSl(d, 'links', [0.1, 0.3, 0.65, 0.9], 0.3, v => exF(v), v => { a = v; zeig(); }); zeig(); } },
  /* 13 Punkte und Vektoren */
  h01: { t: 'Stelle die Koordinaten ein. Die erste sagt, wie weit nach rechts, die zweite, wie weit nach oben.', b: d => {
    const s = exSvg(d, 340, 130, 'Punkt im Koordinatensystem'), o = exOut(d), K = exKS(340, 130, -1, 6, -1, 5); let x = 3, y = 1;
    const zeig = () => { s.innerHTML = K.g + exLn(K, 0, 0, x, 0, EXC.b) + exLn(K, x, 0, x, y, EXC.r) + K.pkt(x, y, EXC.y, `P(${x} | ${y})`);
      o.innerHTML = `${x} nach rechts (blau), dann ${y} nach oben (rot). Im Raum kommt eine dritte Koordinate dazu.`; };
    exSl(d, 'rechts', [1, 2, 3, 5], 3, v => v, v => { x = v; zeig(); }); exSl(d, 'oben', [1, 3, 4], 1, v => v, v => { y = v; zeig(); }); zeig(); } },
  /* 14 Skalarprodukt */
  i01: { t: 'Wähle einen zweiten Vektor. Es werden die zusammengehörenden Koordinaten malgenommen und addiert.', b: d => {
    const o = exOut(d), A = [1, 2, 2], L = [[2, 1, 0], [3, 0, 1], [2, -2, 1], [0, 1, -1]];
    const zeig = b => { const t = A.map((a, i) => a * b[i]);
      o.innerHTML = `${VEC(...A)} ${Z('∘')} ${VEC(...b.map(exF))} ${Z(`= ${A.map((a, i) => `${a} · ${exK(b[i])}`).join(' + ')} = ${t.reduce((x, y) => x + y, 0)}`)}.`; };
    exSl(d, 'Vektor', L, L[0], v => '(' + v.map(exF).join(' | ') + ')', zeig); zeig(L[0]); } },
  /* 15 Vektorprodukt */
  i31: { t: 'Drehe den blauen Pfeil. Seine Koordinaten sind auf zwei Dezimalen gerundet. Wann wird das Skalarprodukt null?', b: d => {
    const s = exSvg(d, 200, 110, 'Zwei Pfeile'), o = exOut(d);
    const zeig = w => { const t = w * Math.PI / 180, c = Math.round(Math.cos(t) * 100) / 100, sn = Math.round(Math.sin(t) * 100) / 100, cx = 100, cy = 90, R = 70;
      s.innerHTML = `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" style="stroke:${EXC.y};stroke-width:3"/><line x1="${cx}" y1="${cy}" x2="${cx + R * c}" y2="${cy - R * sn}" style="stroke:${EXC.b};stroke-width:3"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:currentColor"/>`;
      o.innerHTML = `${VEC(1, 0)} ${Z('∘')} ${VEC(exF(c), exF(sn))} ${Z(`= 1 · ${exK(c)} + 0 · ${exK(sn)} = ${exF(c)}`)}${Math.abs(c) < 1e-9 ? ': Die Pfeile stehen senkrecht.' : '.'}`; };
    exSl(d, 'Winkel', [0, 30, 60, 90, 120, 180], 30, v => v + '°', zeig); zeig(30); } }
};
