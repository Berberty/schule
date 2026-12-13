/* Ausprobieren-Kästen Mathematik 1/2 – Stationen, deren erste Aufgabe noch nichts zum Bedienen hat (selbst geschrieben). Keine Brüche, keine Division mit Bruchstrich. */
const EX = {
  /* 5 Plus und Minus */
  e1: { t: 'Stelle die beiden Zahlen ein. Erst wird der Zehner voll, dann kommt der Rest dazu.', b: d => {
    const s = exSvg(d, 340, 60, 'Plättchen im Zwanzigerfeld'), o = exOut(d); let a = 9, b = 5;
    const zeig = () => { const f = 10 - a, r = b - f; let h = ''; for (let i = 0; i < 20; i++) { const row = Math.floor(i / 10), q = i % 10, c = i < a ? EXC.b : i < a + b ? EXC.y : 'none'; h += `<circle cx="${30 + q * 28 + (q >= 5 ? 8 : 0)}" cy="${16 + row * 28}" r="10" style="fill:${c};stroke:currentColor;stroke-opacity:.35"/>`; } s.innerHTML = h;
      o.innerHTML = `${Z(`${a} + ${b} = ${a} + ${f} + ${r} = 10 + ${r} = ${a + b}`)}: ${f} ${f === 1 ? 'füllt' : 'füllen'} den Zehner auf, ${r} ${r === 1 ? 'kommt' : 'kommen'} dazu.`; };
    exSl(d, 'erste Zahl', [6, 7, 9], 9, v => v, v => { a = v; zeig(); }); exSl(d, 'zweite Zahl', [5, 6, 8, 9], 5, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 6 Mal und Geteilt */
  f1: { t: 'Stelle die Zahl der Reihen und die Zahl der Punkte in jeder Reihe ein.', b: d => {
    const s = exSvg(d, 340, 110, 'Punktefeld'), o = exOut(d); let r = 3, n = 4;
    const zeig = () => { let h = ''; for (let i = 0; i < r; i++) for (let k = 0; k < n; k++) h += `<circle cx="${170 - n * 13 + k * 26 + 13}" cy="${14 + i * 22}" r="8" style="fill:${EXC.b}"/>`; s.innerHTML = h;
      o.innerHTML = `${r} Reihen mit je ${n} Punkten: ${Z(`${r} · ${n} = ${r * n}`)}. Gedreht sind es ${n} Reihen mit je ${r}: ${Z(`${n} · ${r} = ${n * r}`)}.`; };
    exSl(d, 'Reihen', exRange(2, 5, 1), 3, v => v, v => { r = v; zeig(); }); exSl(d, 'je Reihe', exRange(2, 8, 1), 4, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 7 Muster und Sachaufgaben */
  g1: { t: 'Stelle die Startzahl und den Sprung ein. Jede Zahl ist um den Sprung größer als die vorige.', b: d => {
    const o = exOut(d); let a = 2, sp = 5;
    const zeig = () => { o.innerHTML = `${Array.from({ length: 6 }, (_, i) => a + i * sp).join(', ')}, … Der Sprung ist immer ${sp}.`; };
    exSl(d, 'Start', exRange(0, 9, 1), 2, v => v, v => { a = v; zeig(); }); exSl(d, 'Sprung', [2, 3, 5, 6, 10], 5, v => v, v => { sp = v; zeig(); }); zeig(); } },
  /* 11 Fläche und Umfang */
  k1: { t: 'Stelle Länge und Breite des Rechtecks in Kästchen ein. Innen zählt man Kästchen, am Rand Kästchenseiten.', b: d => {
    const s = exSvg(d, 180, 96, 'Rechteck aus Kästchen'), o = exOut(d); let l = 5, h = 3;
    const zeig = () => { const u = Math.min(160 / l, 88 / h, 20); let g = ''; for (let i = 0; i < l; i++) for (let k = 0; k < h; k++) g += `<rect x="${90 - l * u / 2 + i * u}" y="${92 - (k + 1) * u}" width="${u}" height="${u}" style="fill:${EXC.b};fill-opacity:.3;stroke:${EXC.b};stroke-width:1"/>`;
      s.innerHTML = g + `<rect x="${90 - l * u / 2}" y="${92 - h * u}" width="${l * u}" height="${h * u}" style="fill:none;stroke:${EXC.y};stroke-width:3"/>`;
      o.innerHTML = `Fläche: ${Z(`${h} · ${l} = ${l * h}`)} Kästchen. Rand (gelb): ${Z(`${l} + ${h} + ${l} + ${h} = ${2 * (l + h)}`)} Kästchenseiten.`; };
    exSl(d, 'Länge', exRange(2, 8, 1), 5, v => v, v => { l = v; zeig(); }); exSl(d, 'Breite', exRange(1, 5, 1), 3, v => v, v => { h = v; zeig(); }); zeig(); } },
  /* 12 Längen */
  l1: { t: 'Verschiebe Anfang und Ende des Stifts am Lineal. Die Länge ist der Abstand, nicht die Zahl am Ende.', b: d => {
    const s = exSvg(d, 340, 70, 'Stift am Lineal'), o = exOut(d); let a = 2, e = 9;
    const zeig = () => { if (e <= a) e = a + 1; const X = v => 20 + v * 25; let h = `<rect x="15" y="36" width="310" height="26" rx="3" style="fill:none;stroke:currentColor;stroke-opacity:.6"/>`;
      for (let v = 0; v <= 12; v++) h += `<line x1="${X(v)}" y1="36" x2="${X(v)}" y2="46" style="stroke:currentColor"/><text x="${X(v)}" y="58" text-anchor="middle" style="fill:currentColor;font-size:10px">${v}</text>`;
      h += `<rect x="${X(a)}" y="14" width="${X(e) - X(a)}" height="14" rx="4" style="fill:${EXC.y}"/>`; s.innerHTML = h;
      o.innerHTML = `Der Stift liegt von ${a} cm bis ${e} cm: ${Z(`${e} − ${a} = ${e - a}`)} cm lang.`; };
    exSl(d, 'Anfang', exRange(0, 5, 1), 2, v => v + ' cm', v => { a = v; zeig(); }); exSl(d, 'Ende', exRange(6, 12, 1), 9, v => v + ' cm', v => { e = v; zeig(); }); zeig(); } },
  /* 16 Zufall */
  p1: { t: 'Stelle ein, wie viele gelbe und blaue Kugeln im Beutel sind.', b: d => {
    const s = exSvg(d, 340, 40, 'Kugeln im Beutel'), o = exOut(d); let g = 3, b = 5;
    const zeig = () => { let h = ''; const n = g + b; for (let i = 0; i < n; i++) h += `<circle cx="${170 - (n - 1) * 15 + i * 30}" cy="20" r="11" style="fill:${i < g ? EXC.y : EXC.b}"/>`; s.innerHTML = h;
      o.innerHTML = g > b ? `Mehr gelbe als blaue: Gelb ist wahrscheinlicher.` : g < b ? `Mehr blaue als gelbe: Blau ist wahrscheinlicher.` : `Gleich viele: Beide Farben sind gleich wahrscheinlich.`; };
    exSl(d, 'gelb', exRange(1, 5, 1), 3, v => v, v => { g = v; zeig(); }); exSl(d, 'blau', exRange(1, 5, 1), 5, v => v, v => { b = v; zeig(); }); zeig(); } }
};
