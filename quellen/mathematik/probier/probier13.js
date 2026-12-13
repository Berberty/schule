/* Ausprobieren-Kästen Mathematik 13 – je Station die erste Aufgabe (selbst geschrieben). */
const exLn = (K, a, b, c, d, f, s = '') => `<line x1="${K.X(a)}" y1="${K.Y(b)}" x2="${K.X(c)}" y2="${K.Y(d)}" style="stroke:${f};stroke-width:2.2;${s}"/>`;
const exPg = (K, P, f, o = .3) => `<polygon points="${P.map(([x, y]) => K.X(x) + ',' + K.Y(y)).join(' ')}" style="fill:${f};fill-opacity:${o};stroke:${f};stroke-width:2"/>`;
const exK = v => v < 0 ? '(' + exF(v) + ')' : exF(v);
const exBi = (n, k, p) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c * p ** k * (1 - p) ** (n - k); };
const EX = {
  /* 1 Fläche und Integral */
  a01: { t: 'Stelle die beiden Katheten ein. Das Dreieck ist ein halbes Rechteck.', b: d => {
    const s = exSvg(d, 340, 120, 'Rechtwinkliges Dreieck im Rechteck'), o = exOut(d), K = exKS(340, 120, -0.5, 7, -0.5, 6); let a = 6, b = 3;
    const zeig = () => { s.innerHTML = K.g + exPg(K, [[0, 0], [a, 0], [a, b], [0, b]], 'currentColor', .06) + exPg(K, [[0, 0], [a, 0], [0, b]], EXC.y, .45);
      o.innerHTML = `${ZF([`${a} · ${b}`, 2], ` = ${exF(a * b / 2)}`)}: die Hälfte des Rechtecks mit ${a * b} Kästchen.`; };
    exSl(d, '1. Kathete', [2, 3, 6, 7], 6, v => v, v => { a = v; zeig(); }); exSl(d, '2. Kathete', [1, 2, 3, 6], 3, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 2 Integralfunktion und Hauptsatz */
  a31: { t: `Schiebe die obere Grenze. Die Fläche unter ${Z('<i>y</i> = <i>t</i>')} ist ein Dreieck.`, b: d => {
    const s = exSvg(d, 340, 120, 'Dreieck unter der Winkelhalbierenden'), o = exOut(d), K = exKS(340, 120, -0.5, 6, -0.5, 6);
    const zeig = x => { s.innerHTML = K.g + exPg(K, [[0, 0], [x, 0], [x, x]], EXC.y, .45) + K.kurve(t => t, EXC.y, 0, 6);
      o.innerHTML = `Fläche von 0 bis ${exF(x)}: ${ZF([`${exF(x)} · ${exF(x)}`, 2], ` = ${exF(x * x / 2, 3)}`)}. Allgemein ${ZF(['<i>x</i>²', 2])}.`; };
    exSl(d, 'obere Grenze', [1, 2, 3, 5, 6], 3, v => exF(v), zeig); zeig(3); } },
  /* 3 Integrieren und Flächen */
  b01: { t: `Stelle die Hochzahl ein. Leite die vermutete Stammfunktion ab und vergleiche.`, b: d => {
    const o = exOut(d), w = e => e === 1 ? '<i>x</i>' : `<i>x</i><sup>${e}</sup>`;
    const zeig = n => { o.innerHTML = `${Z(`<i>f</i>(<i>x</i>) = ${n + 1}${w(n)}`)} hat die Stammfunktion ${Z(`<i>F</i>(<i>x</i>) = ${w(n + 1)}`)}, denn ${Z(`<i>F</i> ′(<i>x</i>) = ${n + 1}${w(n)}`)}.`; };
    exSl(d, 'Hochzahl', [1, 3, 4, 5], 3, v => v, zeig); zeig(3); } },
  /* 4 Integrale anwenden */
  b41: { t: 'Stelle Geschwindigkeit und Fahrzeit ein. Die Strecke ist die Fläche unter der Geschwindigkeit.', b: d => {
    const s = exSvg(d, 340, 120, 'Rechteck im Zeit-Geschwindigkeit-Diagramm'), o = exOut(d), K = exKS(340, 120, -0.2, 3.5, -10, 100); let v = 60, t = 1.5;
    const zeig = () => { s.innerHTML = exPg(K, [[0, 0], [t, 0], [t, v], [0, v]], EXC.b, .35) + exLn(K, 0, 0, 3.5, 0, 'currentColor') + exLn(K, 0, -10, 0, 100, 'currentColor');
      o.innerHTML = `${Z(`${v} ${F('km', 'h')} · ${exF(t)} h = ${exF(v * t)} km`)}: Breite mal Höhe des Rechtecks.`; };
    exSl(d, 'Geschwindigkeit', [30, 60, 80, 90], 60, v => v + ' km/h', x => { v = x; zeig(); }); exSl(d, 'Zeit', [0.5, 1, 1.5, 3], 1.5, v => exF(v) + ' h', x => { t = x; zeig(); }); zeig(); } },
  /* 5 Normalverteilung */
  c01: { t: `Stelle die Zahl der Würfe ${Z('<i>n</i>')} einer fairen Münze ein und beobachte die Form des Histogramms.`, b: d => {
    const s = exSvg(d, 340, 110, 'Histogramm der Binomialverteilung'), o = exOut(d);
    const zeig = n => { const P = []; for (let k = 0; k <= n; k++) P.push(exBi(n, k, 0.5)); const m = Math.max(...P), w = 300 / (n + 1); let h = '';
      P.forEach((q, k) => { const hh = q / m * 88; h += `<rect x="${20 + k * w}" y="${96 - hh}" width="${Math.max(1, w - 1)}" height="${hh}" style="fill:${EXC.y}"/>`; });
      s.innerHTML = h + `<line x1="20" y1="96" x2="320" y2="96" style="stroke:currentColor"/>`;
      o.innerHTML = `${Z(`<i>n</i> = ${n}`)}: Die Säulen bilden ${n < 8 ? 'noch eine grobe Treppe' : 'eine symmetrische Glocke'} um ${Z(`<i>n</i> · 0,5 = ${exF(n / 2)}`)}.`; };
    exSl(d, Z('<i>n</i>'), [4, 10, 20, 40, 60], 10, v => v, zeig); zeig(10); } },
  /* 6 Sigma-Regeln und Verteilungsfunktion */
  c31: { t: `Stelle Erwartungswert ${Z('μ')} und Standardabweichung ${Z('σ')} ein. Eine Standardabweichung links und rechts von ${Z('μ')} ist markiert.`, b: d => {
    const s = exSvg(d, 340, 110, 'Glockenkurve mit markiertem Bereich'), o = exOut(d); let m = 50, sg = 5;
    const zeig = () => { const K = exKS(340, 110, m - 4 * sg, m + 4 * sg, 0, 1.1), g = x => Math.exp(-((x - m) ** 2) / (2 * sg * sg));
      s.innerHTML = exPg(K, [[m - sg, 0], ...Array.from({ length: 41 }, (_, i) => { const x = m - sg + i * sg / 20; return [x, g(x)]; }), [m + sg, 0]], EXC.b, .35) + K.kurve(g, EXC.y) + exLn(K, m - 4 * sg, 0, m + 4 * sg, 0, 'currentColor') + `<text x="${K.X(m - sg)}" y="106" text-anchor="middle" style="fill:currentColor;font-size:11px">${exF(m - sg)}</text><text x="${K.X(m + sg)}" y="106" text-anchor="middle" style="fill:currentColor;font-size:11px">${exF(m + sg)}</text>`;
      o.innerHTML = `${Z(`μ − σ = ${m} − ${sg} = ${m - sg}`)} und ${Z(`μ + σ = ${m} + ${sg} = ${m + sg}`)}. Dazwischen liegen etwa 68 % der Werte.`; };
    exSl(d, Z('μ'), [50, 80, 170, 500], 50, v => v, v => { m = v; zeig(); }); exSl(d, Z('σ'), [2, 5, 10, 20], 5, v => v, v => { sg = v; zeig(); }); zeig(); } },
  /* 7 Geraden im Raum */
  d01: { t: `Stelle den Parameter ${Z('λ')} ein. Jede Koordinate wird einzeln berechnet.`, b: d => {
    const o = exOut(d), A = [2, 1, 0], U = [1, 3, -1];
    const zeig = l => { const X = A.map((a, i) => a + l * U[i]);
      o.innerHTML = `${VEC(...A)} ${Z(`+ ${exK(l)} ·`)} ${VEC(...U.map(exF))} ${Z('=')} ${VEC(...A.map((a, i) => `${a} + ${exK(l)} · ${exK(U[i])}`))} ${Z("=")} ${VEC(...X.map(exF))}.`; };
    exSl(d, Z('λ'), [-1, 0, 1, 3], 1, v => exF(v), zeig); zeig(1); } },
  /* 8 Ebenen */
  e01: { t: `Stelle die Parameter ${Z('λ')} und ${Z('μ')} ein und lies die erste Koordinate ab.`, b: d => {
    const o = exOut(d); let l = 1, m = 1;
    const zeig = () => { const x = 2 + 3 * l - 1 * m;
      o.innerHTML = `Erste Koordinate von ${VEC(2, 0, 1)} ${Z(`+ ${exK(l)} ·`)} ${VEC(3, 1, 0)} ${Z(`+ ${exK(m)} ·`)} ${VEC(-1, 0, 2)}: ${Z(`2 + ${exK(l)} · 3 + ${exK(m)} · (−1) = ${exF(x)}`)}.`; };
    exSl(d, Z('λ'), [-1, 0, 1, 2], 1, v => exF(v), v => { l = v; zeig(); }); exSl(d, Z('μ'), [-2, 0, 1, 4], 1, v => exF(v), v => { m = v; zeig(); }); zeig(); } },
  /* 9 Ebenen: Lage und Winkel */
  e31: { t: `Stelle ${Z('<i>c</i>')} in ${Z('<i>x</i><sub>1</sub> = <i>c</i>')} ein. Seitenansicht: ${Z('<i>x</i><sub>1</sub>')} nach rechts, ${Z('<i>x</i><sub>3</sub>')} nach oben.`, b: d => {
    const s = exSvg(d, 340, 120, 'Seitenansicht einer Ebene'), o = exOut(d), K = exKS(340, 120, -1, 6, -1, 5);
    const zeig = c => { s.innerHTML = K.g + exLn(K, c, -1, c, 5, EXC.y) + `<text x="${K.X(c) + 6}" y="${K.Y(4.4)}" style="fill:${EXC.y};font-size:12px">x₁ = ${exF(c)}</text>`;
      o.innerHTML = `Alle Punkte mit ${Z(`<i>x</i><sub>1</sub> = ${exF(c)}`)}, ${Z('<i>x</i><sub>2</sub>')} und ${Z('<i>x</i><sub>3</sub>')} beliebig: Die Ebene steht senkrecht auf der ${Z('<i>x</i><sub>1</sub>')}-Achse, parallel zur ${Z('<i>x</i><sub>2</sub><i>x</i><sub>3</sub>')}-Ebene.`; };
    exSl(d, Z('<i>c</i>'), [0, 1, 3, 5], 3, v => exF(v), zeig); zeig(3); } },
  /* 10 Abstände und Kugel */
  f01: { t: 'Verschiebe den Punkt. Der kürzeste Weg zur x-Achse führt senkrecht nach unten oder oben.', b: d => {
    const s = exSvg(d, 340, 120, 'Punkt mit Lot auf die x-Achse'), o = exOut(d), K = exKS(340, 120, -1, 6, -3, 5); let x = 2, y = 3;
    const zeig = () => { s.innerHTML = K.g + exLn(K, x, 0, x, y, EXC.r) + K.pkt(x, 0, EXC.b) + K.pkt(x, y, EXC.y, `P(${exF(x)} | ${exF(y)})`);
      o.innerHTML = `Abstand von der x-Achse: ${Z(`|${exF(y)}| = ${exF(Math.abs(y))}`)}. Die erste Koordinate spielt keine Rolle.`; };
    exSl(d, Z('<i>x</i>'), [1, 2, 4, 5], 2, v => exF(v), v => { x = v; zeig(); }); exSl(d, Z('<i>y</i>'), [-2, -1, 1, 2, 3], 3, v => exF(v), v => { y = v; zeig(); }); zeig(); } },
  /* 11 Anwendungen der Analysis */
  g01: { t: 'Stelle Länge, Breite und Höhe des Quaders ein.', b: d => {
    const o = exOut(d); let l = 10, b = 6, h = 3;
    const zeig = () => { o.innerHTML = `${Z(`<i>V</i> = ${l} cm · ${b} cm · ${h} cm = ${l * b * h} cm³`)}: Grundfläche ${l * b} cm² mal Höhe.`; };
    exSl(d, 'Länge', [4, 6, 10], 10, v => v + ' cm', v => { l = v; zeig(); }); exSl(d, 'Breite', [3, 6, 10], 6, v => v + ' cm', v => { b = v; zeig(); }); exSl(d, 'Höhe', [1, 3, 4], 3, v => v + ' cm', v => { h = v; zeig(); }); zeig(); } }
};
