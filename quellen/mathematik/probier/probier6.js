/* Ausprobieren-Kästen Mathematik 6 – je Station die erste Aufgabe, sofern die Station nicht schon mit einem Regler oder einer Zeichnung zum Bedienen beginnt (selbst geschrieben). */
const exGgt = (a, b) => b ? exGgt(b, a % b) : Math.abs(a);
const exKz = (z, n) => { const g = exGgt(z, n); return g === n ? ' = ' + z / n : g > 1 ? ' = ' + exB(z / g, n / g) : ''; };
const exEu = x => Number.isInteger(x) ? String(x) : exF(x).replace(/,(\d)$/, ',$10');
const exStr = (n, bunt, w = 300, h = 30, y = 8) => { let s = ''; const b = w / n;
  for (let i = 0; i < n; i++) s += `<rect x="${20 + i * b}" y="${y}" width="${b}" height="${h}" style="fill:${bunt(i) || 'none'};stroke:currentColor;stroke-opacity:.5;stroke-width:1.2"/>`;
  return s; };
const EX = {
  /* 5 Addieren und Subtrahieren */
  e01: { t: 'Stelle den Nenner und die beiden Zähler ein. Beide Brüche haben gleich große Teile.', b: d => {
    const s = exSvg(d, 340, 46, 'Streifen mit zwei gefärbten Teilen'), o = exOut(d); let n = 7, a = 2, b = 3;
    const zeig = () => { if (a + b > n) b = n - a; s.innerHTML = exStr(n, i => i < a ? EXC.y : i < a + b ? EXC.b : null);
      o.innerHTML = `${ZF([a, n], ' + ', [b, n], ' = ', [a + b, n])}${exKz(a + b, n)}: Gleich große Teile werden gezählt, der Nenner bleibt.`; };
    exSl(d, 'Nenner', [4, 6, 7, 8, 9, 10], 7, v => v, v => { n = v; if (a > n - 1) a = n - 1; zeig(); });
    exSl(d, 'gelb', exRange(1, 5, 1), 2, v => v, v => { a = Math.min(v, n - 1); zeig(); }); exSl(d, 'blau', exRange(1, 5, 1), 3, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 7 Potenzen und Terme */
  g01: { t: 'Ein Teil des Rechtecks wird gelb, davon wieder ein Teil dunkel. Stelle die beiden Nenner ein.', b: d => {
    const s = exSvg(d, 340, 110, 'Anteil vom Anteil im Rechteck'), o = exOut(d); let m = 3, n = 4;
    const zeig = () => { const W = 240, H = 96, x0 = 50, y0 = 6; let h = '';
      for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) h += `<rect x="${x0 + i * W / m}" y="${y0 + k * H / n}" width="${W / m}" height="${H / n}" style="fill:${i === 0 ? (k === 0 ? EXC.v : EXC.y) : 'none'};fill-opacity:${i === 0 && k > 0 ? .45 : .9};stroke:currentColor;stroke-opacity:.45;stroke-width:1"/>`;
      s.innerHTML = h;
      o.innerHTML = `Gelb ist ${ZF([1, m])} des Rechtecks, dunkel ist ${ZF([1, n])} davon: ${ZF([1, n], ' · ', [1, m], ' = ', [1, m * n])}. Das Rechteck hat ${m * n} gleiche Teile.`; };
    exSl(d, 'gelb', [2, 3, 4, 5], 3, v => '1/' + v, v => { m = v; zeig(); }); exSl(d, 'dunkel', [2, 3, 4, 5], 4, v => '1/' + v, v => { n = v; zeig(); }); zeig(); } },
  /* 8 Parallelogramm, Dreieck, Trapez */
  h01: { t: 'Stelle Länge und Höhe des Rechtecks in Kästchen ein.', b: d => {
    const s = exSvg(d, 180, 96, 'Rechteck aus Kästchen'), o = exOut(d); let l = 6, h = 4;
    const zeig = () => { const u = Math.min(160 / l, 88 / h, 22); let g = '';
      for (let i = 0; i < l; i++) for (let k = 0; k < h; k++) g += `<rect x="${90 - l * u / 2 + i * u}" y="${92 - (k + 1) * u}" width="${u}" height="${u}" style="fill:${EXC.b};fill-opacity:.35;stroke:${EXC.b};stroke-width:1"/>`;
      s.innerHTML = g;
      o.innerHTML = `${h} Reihen mit je ${l} Kästchen: ${Z(`${l} · ${h} = ${l * h}`)} Kästchen. Der Umfang ist ${Z(`2 · (${l} + ${h}) = ${2 * (l + h)}`)} Kästchenseiten.`; };
    exSl(d, 'Länge', exRange(2, 8, 1), 6, v => v, v => { l = v; zeig(); }); exSl(d, 'Höhe', exRange(1, 7, 1), 4, v => v, v => { h = v; zeig(); }); zeig(); } },
  /* 11 Prozentrechnung */
  k01: { t: 'Stelle Grundwert und Prozentsatz ein. Der ganze Streifen sind 100 %.', b: d => {
    const s = exSvg(d, 340, 60, 'Prozentstreifen'), o = exOut(d); let G = 120, p = 25;
    const zeig = () => { const W = G * p / 100; s.innerHTML = `<rect x="20" y="8" width="300" height="28" style="fill:none;stroke:currentColor;stroke-opacity:.5"/><rect x="20" y="8" width="${3 * p}" height="28" style="fill:${EXC.y}"/><text x="20" y="52" style="fill:currentColor;font-size:11px">0 %</text><text x="320" y="52" text-anchor="end" style="fill:currentColor;font-size:11px">100 % = ${G} €</text>`;
      o.innerHTML = `${p} % von ${G} €: ${ZF([p, 100], ` · ${G} € = ${exEu(W)} €`)}. Grundwert ${G} €, Prozentsatz ${p} %, Prozentwert ${exEu(W)} €.`; };
    exSl(d, 'Grundwert', [60, 100, 120, 200], 120, v => v + ' €', v => { G = v; zeig(); }); exSl(d, 'Prozentsatz', [10, 20, 25, 50, 75, 100], 25, v => v + ' %', v => { p = v; zeig(); }); zeig(); } },
  /* 12 Prozentangaben prüfen */
  l01: { t: 'Stelle den Teil und das Ganze ein. Der Prozentsatz ist der Anteil des Teils am Ganzen.', b: d => {
    const s = exSvg(d, 340, 46, 'Streifen mit gefärbtem Teil'), o = exOut(d); let T = 3, G = 10;
    const zeig = () => { if (T > G) T = G; s.innerHTML = exStr(G, i => i < T ? EXC.y : null);
      o.innerHTML = `${ZF([T, G])}${exKz(T, G)} ${Z(`= ${exF(T / G * 100, 1)} %`)}. Geteilt wird der Teil durch das Ganze, nicht umgekehrt.`; };
    exSl(d, 'Teil', exRange(1, 5, 1), 3, v => v, v => { T = v; zeig(); }); exSl(d, 'Ganzes', [5, 8, 10, 25], 10, v => v, v => { G = v; zeig(); }); zeig(); } },
  /* 13 Daten und Diagramme */
  m01: { t: 'Von 20 Kindern haben einige ein Haustier. Stelle die Anzahl ein und vergleiche die drei Schreibweisen.', b: d => {
    const s = exSvg(d, 340, 46, '20 Kinder als Kästchen'), o = exOut(d);
    const zeig = k => { s.innerHTML = exStr(20, i => i < k ? EXC.g : null);
      o.innerHTML = `${ZF([k, 20])}${exKz(k, 20)} ${Z(`= ${exF(k / 20)} = ${k * 5} %`)}.`; };
    exSl(d, 'mit Haustier', exRange(1, 19, 1), 7, v => v, zeig); zeig(7); } }
};
