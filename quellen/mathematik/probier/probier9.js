/* Ausprobieren-Kästen Mathematik 9 – je Station die erste Aufgabe, sofern sie nicht schon selbst einen Regler hat (selbst geschrieben). */
const EX = {
  /* 2 Rechnen mit Wurzeln */
  b01: { t: `Stelle zwei Quadratzahlen ein. Vergleiche ${Z('√<i>a</i> · √<i>b</i>')} mit ${Z('√(<i>a</i> · <i>b</i>)')}.`, b: d => {
    const o = exOut(d); let a = 4, b = 25;
    const zeig = () => { const ra = Math.sqrt(a), rb = Math.sqrt(b);
      o.innerHTML = `${Z(`√${a} · √${b} = ${ra} · ${rb} = ${ra * rb}`)} und ${Z(`√(${a} · ${b}) = √${a * b} = ${ra * rb}`)}: Beide Wege liefern dasselbe.`; };
    exSl(d, Z('<i>a</i>'), [1, 4, 9, 16, 25, 36], 4, v => v, v => { a = v; zeig(); }); exSl(d, Z('<i>b</i>'), [1, 4, 9, 16, 25, 36], 25, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 3 Parabeln */
  c01: { t: `Stelle ${Z('<i>x</i>')} ein. Der Punkt ${Z('(<i>x</i> | <i>x</i>²)')} wandert über die Normalparabel.`, b: d => {
    const s = exSvg(d, 340, 150, 'Normalparabel mit Punkt'), o = exOut(d), K = exKS(340, 150, -4, 4, -1, 10);
    const zeig = x => { s.innerHTML = K.g + K.kurve(v => v * v, EXC.y) + K.pkt(x, x * x, EXC.r, `(${exF(x)} | ${exF(x * x)})`);
      o.innerHTML = `${Z(`${x < 0 ? '(' + exF(x) + ')' : exF(x)}² = ${exF(x * x)}`)}: Das Quadrat ist nie negativ. ${x ? 'Auch ' + Z(exF(-x)) + ' liefert ' + Z(exF(x * x)) + '.' : ''}`; };
    exSl(d, Z('<i>x</i>'), exRange(-3, 3, .5), 1.5, v => exF(v), zeig); zeig(1.5); } },
  /* 5 Quadratische Funktionen anwenden */
  e01: { t: 'Ein Zaun von 16 m umschließt ein rechteckiges Beet. Stelle die Länge ein und beobachte die Breite.', b: d => {
    const s = exSvg(d, 170, 104, 'Rechteckiges Beet'), o = exOut(d);
    const zeig = l => { const br = 8 - l, k = 11, x = 85 - l * k / 2, y = 48 - br * k / 2; s.innerHTML = `<rect x="${x}" y="${y}" width="${l * k}" height="${br * k}" style="fill:${EXC.g};fill-opacity:.25;stroke:${EXC.g};stroke-width:2"/><text x="85" y="${y + br * k + 13}" text-anchor="middle" style="fill:currentColor;font-size:11px">${exF(l)} m</text><text x="${x + l * k + 4}" y="${y + br * k / 2 + 4}" style="fill:currentColor;font-size:11px">${exF(br)} m</text>`;
      o.innerHTML = `Länge und Breite zusammen sind ${ZF(['16 m', 2], ' = 8 m')}. Länge ${exF(l)} m, also Breite ${Z(`8 − ${exF(l)} = ${exF(br)}`)} m.`; };
    exSl(d, 'Länge', exRange(1, 7, .5), 5, v => exF(v) + ' m', zeig); zeig(5); } },
  /* 6 Verknüpfte Ereignisse */
  f01: { t: 'In einer Gruppe treiben einige Sport, manche davon spielen auch ein Instrument. Stelle beides ein.', b: d => {
    const s = exSvg(d, 340, 70, 'Streifen der Sportler'), o = exOut(d); let sp = 14, bd = 5;
    const zeig = () => { if (bd > sp) bd = sp; const w = 300 / 20; let h = '';
      for (let i = 0; i < sp; i++) h += `<rect x="${20 + i * w}" y="14" width="${w - 2}" height="30" rx="3" style="fill:${i < bd ? EXC.v : EXC.y}"/>`;
      s.innerHTML = h + `<text x="20" y="62" style="fill:${EXC.v};font-size:11px">beides</text><text x="${20 + bd * w + 4}" y="62" style="fill:${EXC.y};font-size:11px">nur Sport</text>`;
      o.innerHTML = `${sp} treiben Sport, ${bd} davon spielen auch ein Instrument. Nur Sport: ${Z(`${sp} − ${bd} = ${sp - bd}`)}.`; };
    exSl(d, 'Sport', exRange(4, 20, 1), 14, v => v, v => { sp = v; zeig(); }); exSl(d, 'beides', exRange(0, 12, 1), 5, v => v, v => { bd = v; zeig(); }); zeig(); } },
  /* 8 Potenzfunktionen und allgemeine Wurzel */
  h01: { t: `Stelle Basis und Exponent ein. Wann ist ${Z('<i>a</i><sup><i>n</i></sup>')} negativ?`, b: d => {
    const o = exOut(d); let a = -2, n = 3;
    const zeig = () => { const w = a ** n, f = Array(n).fill(a < 0 ? `(${exF(a)})` : exF(a)).join(' · ');
      o.innerHTML = `${Z(`${f} = ${exF(w)}`)}${a < 0 ? `: ${n} Faktoren mit Minus, ${n % 2 ? 'ungerade Anzahl, also negativ' : 'gerade Anzahl, also positiv'}.` : ': Positive Basis, also positiv.'}`; };
    exSl(d, 'Basis', [-3, -2, -1, 1, 2, 3], -2, v => exF(v), v => { a = v; zeig(); }); exSl(d, 'Exponent', exRange(1, 5, 1), 3, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 11 Einheitskreis, Sinus- und Kosinussatz */
  k01: { t: 'Stelle einen Punkt ein und lies die Vorzeichen seiner Koordinaten ab.', b: d => {
    const s = exSvg(d, 340, 150, 'Koordinatensystem mit Punkt'), o = exOut(d), K = exKS(340, 150, -4, 4, -3, 3); let x = -2, y = 1;
    const zeig = () => { s.innerHTML = K.g + K.pkt(x, y, EXC.r, `(${exF(x)} | ${exF(y)})`);
      const lage = y === 0 ? 'auf der x-Achse' : y > 0 ? 'oberhalb der x-Achse' : 'unterhalb der x-Achse';
      o.innerHTML = `Der Punkt liegt ${lage}${x === 0 ? '' : ', ' + (x > 0 ? 'rechts' : 'links') + ' der y-Achse'}: x ist ${x > 0 ? 'positiv' : x < 0 ? 'negativ' : 'null'}, y ist ${y > 0 ? 'positiv' : y < 0 ? 'negativ' : 'null'}.`; };
    exSl(d, Z('<i>x</i>'), exRange(-3, 3, 1), -2, v => exF(v), v => { x = v; zeig(); }); exSl(d, Z('<i>y</i>'), exRange(-2, 2, 1), 1, v => exF(v), v => { y = v; zeig(); }); zeig(); } }
};
