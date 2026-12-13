/* Ausprobieren-Kästen Mathematik 7 – je Station die erste Aufgabe, sofern sie nicht schon selbst einen Regler oder eine Zeichnung zum Bedienen hat (selbst geschrieben). */
const ZF = (...p) => `<span class="mx">${p.map(x => Array.isArray(x) ? F(x[0], x[1]) : String(x).replace(/-/g, '−')).join('')}</span>`;
const exEu = x => Number.isInteger(x) ? String(x) : exF(x).replace(/,(\d)$/, ',$10');
const exTs = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);
const EX = {
  /* 3 Potenzgesetze */
  b01: { t: 'Stelle Basis und Exponent ein. Der Exponent zählt die gleichen Faktoren.', b: d => {
    const s = exSvg(d, 340, 56, 'Gleiche Faktoren als Kästchen'), o = exOut(d); let a = 4, n = 3;
    const zeig = () => { let h = ''; for (let i = 0; i < n; i++) h += `<rect x="${170 - n * 27 + i * 54 + 4}" y="8" width="46" height="40" rx="8" style="fill:${EXC.y};fill-opacity:.25;stroke:${EXC.y};stroke-width:2"/><text x="${170 - n * 27 + i * 54 + 27}" y="34" text-anchor="middle" style="fill:currentColor;font-size:16px">${a}</text>`;
      s.innerHTML = h;
      o.innerHTML = `${Z(`${a}<sup>${n}</sup> = ${n ? Array(n).fill(a).join(' · ') : '1'} = ${exTs(a ** n)}`)}${n > 1 ? `, nicht ${Z(`${a} · ${n} = ${a * n}`)}` : ''}.`; };
    exSl(d, 'Basis', [3, 4, 5, 10], 4, v => v, v => { a = v; zeig(); }); exSl(d, 'Exponent', exRange(1, 4, 1), 3, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 4 Terme umformen */
  c01: { t: `Stelle ein, wie oft ${Z('<i>x</i>')} links und rechts vorkommt. Jedes Kästchen ist ein ${Z('<i>x</i>')}.`, b: d => {
    const s = exSvg(d, 340, 50, 'Kästchen für x'), o = exOut(d); let a = 2, b = 5;
    const zeig = () => { let h = ''; const n = a + b, w = Math.min(34, 300 / (n + 1));
      for (let i = 0; i < n; i++) { const x = 170 - (n + 1) * w / 2 + i * w + (i >= a ? w : 0); h += `<rect x="${x + 2}" y="8" width="${w - 4}" height="32" rx="5" style="fill:${i < a ? EXC.y : EXC.b};fill-opacity:.85"/>`; }
      s.innerHTML = h + `<text x="${170 - (n + 1) * w / 2 + a * w + w / 2}" y="30" text-anchor="middle" style="fill:currentColor;font-size:16px">+</text>`;
      o.innerHTML = `${Z(`${a}<i>x</i> + ${b}<i>x</i> = (${a} + ${b}) · <i>x</i> = ${a + b}<i>x</i>`)}: Man zählt die Kästchen zusammen.`; };
    exSl(d, 'links', exRange(1, 6, 1), 2, v => v, v => { a = v; zeig(); }); exSl(d, 'rechts', exRange(1, 6, 1), 5, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 5 Binomische Formeln */
  d01: { t: 'Stelle die beiden Summanden ein. Vergleiche das Quadrat der Summe mit der Summe der Quadrate.', b: d => {
    const o = exOut(d); let a = 2, b = 3;
    const zeig = () => { o.innerHTML = `${Z(`(${a} + ${b})<sup>2</sup> = ${a + b}<sup>2</sup> = ${(a + b) ** 2}`)}, aber ${Z(`${a}<sup>2</sup> + ${b}<sup>2</sup> = ${a * a + b * b}`)}. Es fehlen ${Z(`2 · ${a} · ${b} = ${2 * a * b}`)}.`; };
    exSl(d, 'erster', exRange(1, 6, 1), 2, v => v, v => { a = v; zeig(); }); exSl(d, 'zweiter', exRange(1, 6, 1), 3, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 8 Winkel an Geraden */
  f01: { t: 'Drehe den Schenkel und lies die Winkelart ab.', b: d => {
    const s = exSvg(d, 120, 100, 'Winkel'), o = exOut(d);
    const art = w => w < 90 ? 'spitzer Winkel' : w === 90 ? 'rechter Winkel' : w < 180 ? 'stumpfer Winkel' : w === 180 ? 'gestreckter Winkel' : w < 360 ? 'überstumpfer Winkel' : 'Vollwinkel';
    const zeig = w => { const cx = 60, cy = 50, R = 44, t = w * Math.PI / 180, x = cx + R * Math.cos(t), y = cy - R * Math.sin(t), r = 16;
      s.innerHTML = `<path d="M${cx + r} ${cy}A${r} ${r} 0 ${w > 180 ? 1 : 0} 0 ${cx + r * Math.cos(t)} ${cy - r * Math.sin(t)}" style="fill:none;stroke:${EXC.y};stroke-width:3"/><line x1="${cx}" y1="${cy}" x2="${cx + R + 6}" y2="${cy}" style="stroke:currentColor;stroke-width:2.5"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" style="stroke:${EXC.b};stroke-width:2.5"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:currentColor"/>`;
      o.innerHTML = `${Z(`α = ${w}°`)}: ${art(w)}.`; };
    exSl(d, Z('α'), exRange(30, 360, 15), 120, v => v + '°', zeig); zeig(120); } },
  /* 10 Prozentrechnung vertieft */
  h01: { t: 'Stelle Grundwert und Prozentsatz ein. Der Prozentwert kommt zum Grundwert dazu.', b: d => {
    const s = exSvg(d, 340, 64, 'Streifen aus Grundwert und Aufschlag'), o = exOut(d); let G = 50, p = 10;
    const zeig = () => { const W = G * p / 100, k = 320 / (G + W); s.innerHTML = `<rect x="10" y="10" width="${G * k}" height="28" rx="4" style="fill:${EXC.b};fill-opacity:.8"/><rect x="${10 + G * k}" y="10" width="${Math.max(2, W * k)}" height="28" rx="4" style="fill:${EXC.y}"/><text x="${10 + G * k / 2}" y="54" text-anchor="middle" style="fill:currentColor;font-size:11px">100 %</text><text x="330" y="54" text-anchor="end" style="fill:${EXC.y};font-size:11px">+ ${p} %</text>`;
      o.innerHTML = `Prozentwert: ${Z(`${exB(p, 100)} · ${G} € = ${exEu(W)} €`)}. Neuer Wert: ${Z(`${G} € + ${exEu(W)} € = ${exEu(G + W)} €`)}, das sind ${100 + p} % des Grundwerts.`; };
    exSl(d, 'Grundwert', [50, 150, 200, 250], 50, v => v + ' €', v => { G = v; zeig(); }); exSl(d, 'Prozentsatz', [5, 10, 20, 25], 10, v => v + ' %', v => { p = v; zeig(); }); zeig(); } },
  /* 11 Kenngrößen von Daten */
  i01: { t: 'Stelle ein, wie viele Kinder in der Reihe stehen. Gelb ist die Mitte.', b: d => {
    const s = exSvg(d, 340, 60, 'Kinder in einer Reihe'), o = exOut(d);
    const zeig = n => { let h = ''; const w = 300 / 10, m = (n + 1) / 2;
      for (let i = 1; i <= n; i++) { const x = 170 - n * w / 2 + (i - 0.5) * w, hh = 18 + i * 3, mi = Math.abs(i - m) < 0.6; h += `<rect x="${x - 9}" y="${54 - hh}" width="18" height="${hh}" rx="6" style="fill:${mi ? EXC.y : EXC.b}"/>`; }
      s.innerHTML = h;
      o.innerHTML = n % 2 ? `Bei ${n} Kindern steht das ${m}. Kind in der Mitte: ${Z(`${exB(n + ' + 1', 2)} = ${m}`)}.` : `Bei ${n} Kindern gibt es zwei mittlere: das ${n / 2}. und das ${n / 2 + 1}. Kind.`; };
    exSl(d, 'Kinder', [4, 6, 7, 8, 9, 10, 11], 7, v => v, zeig); zeig(7); } },
  /* 13 Besondere Dreiecke */
  k01: { t: 'Stelle den Winkel an der Spitze eines gleichschenkligen Dreiecks ein.', b: d => {
    const s = exSvg(d, 200, 104, 'Gleichschenkliges Dreieck'), o = exOut(d);
    const zeig = g => { const L = 80, h = L * Math.cos(g * Math.PI / 360), hb = L * Math.sin(g * Math.PI / 360), sc = Math.min(1, 84 / h, 90 / hb), cx = 100, top = 98 - h * sc;
      s.innerHTML = `<polygon points="${cx},${top} ${cx - hb * sc},98 ${cx + hb * sc},98" style="fill:${EXC.y};fill-opacity:.2;stroke:${EXC.y};stroke-width:2.5"/><text x="${cx + 8}" y="${top + 6}" style="fill:currentColor;font-size:11px">${g}°</text>`;
      const b = (180 - g) / 2;
      o.innerHTML = `Für die beiden Basiswinkel bleiben ${Z(`180° − ${g}° = ${180 - g}°`)}, jeder ist ${Z(`${exB(180 - g + '°', 2)} = ${exF(b)}°`)}.`; };
    exSl(d, 'Spitze', [20, 30, 40, 50, 60, 70, 80, 90, 110, 120, 130, 140, 150, 160], 60, v => v + '°', zeig); zeig(60); } }
};
