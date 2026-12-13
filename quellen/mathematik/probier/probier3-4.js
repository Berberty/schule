/* Ausprobieren-Kästen Mathematik 3/4 – Stationen, deren erste Aufgabe noch nichts zum Bedienen hat (selbst geschrieben). Keine Brüche mit Bruchstrich. */
const EX = {
  /* 1 Tausend und mehr */
  a1: { t: 'Stelle Hunderter, Zehner und Einer ein. Jede Stelle ist zehnmal so viel wert wie die rechts daneben.', b: d => {
    const s = exSvg(d, 340, 70, 'Stellenwerttafel'), o = exOut(d); let H = 3, T = 4, E = 7;
    const zeig = () => { const c = [['H', H, EXC.y], ['Z', T, EXC.b], ['E', E, EXC.g]]; let h = '';
      c.forEach(([n, v, f], i) => { h += `<rect x="${30 + i * 100}" y="4" width="90" height="62" rx="6" style="fill:none;stroke:currentColor;stroke-opacity:.5"/><text x="${75 + i * 100}" y="20" text-anchor="middle" style="fill:currentColor;font-size:12px">${n}</text>`;
        for (let k = 0; k < v; k++) h += `<circle cx="${42 + i * 100 + (k % 5) * 17}" cy="${36 + Math.floor(k / 5) * 17}" r="6" style="fill:${f}"/>`; });
      s.innerHTML = h;
      o.innerHTML = `${Z(`${H} · 100 + ${T} · 10 + ${E} = ${H * 100 + T * 10 + E}`)}.`; };
    exSl(d, 'Hunderter', exRange(0, 9, 1), 3, v => v, v => { H = v; zeig(); }); exSl(d, 'Zehner', exRange(0, 9, 1), 4, v => v, v => { T = v; zeig(); }); exSl(d, 'Einer', exRange(0, 9, 1), 7, v => v, v => { E = v; zeig(); }); zeig(); } },
  /* 2 Ordnen und Runden */
  b1: { t: 'Verschiebe den Pfeil auf dem Zahlenstrahl von 0 bis 1000. Ein kleiner Strich ist 50 wert.', b: d => {
    const s = exSvg(d, 340, 60, 'Zahlenstrahl bis 1000'), o = exOut(d);
    const zeig = z => { const X = v => 20 + v * 0.3; let h = `<line x1="20" y1="34" x2="320" y2="34" style="stroke:currentColor;stroke-width:1.5"/>`;
      for (let v = 0; v <= 1000; v += 50) h += `<line x1="${X(v)}" y1="${v % 100 ? 30 : 26}" x2="${X(v)}" y2="${v % 100 ? 38 : 42}" style="stroke:currentColor;stroke-opacity:.7"/>` + (v % 500 ? '' : `<text x="${X(v)}" y="55" text-anchor="middle" style="fill:currentColor;font-size:11px">${v}</text>`);
      h += `<path d="M${X(z)} 24L${X(z) - 6} 12H${X(z) + 6}Z" style="fill:${EXC.y}"/>`; s.innerHTML = h;
      o.innerHTML = `Der Pfeil zeigt ${z}. Die Nachbarhunderter sind ${Math.floor(z / 100) * 100} und ${Math.floor(z / 100) * 100 + 100}.`; };
    exSl(d, 'Zahl', exRange(50, 950, 50), 650, v => v, zeig); zeig(650); } },
  /* 3 Rechnen im Kopf und mit Notizen */
  c1: { t: 'Wähle eine Einmaleins-Aufgabe und mache einen oder beide Faktoren zehnmal so groß.', b: d => {
    const o = exOut(d); let a = 7, b = 3, z = 1;
    const zeig = () => { const A = z >= 1 ? a * 10 : a, B = z >= 2 ? b * 10 : b;
      o.innerHTML = `${Z(`${a} · ${b} = ${a * b}`)}, also ${Z(`${A} · ${B} = ${A * B}`)}${z ? `: an das Ergebnis ${z === 1 ? 'kommt eine Null' : 'kommen zwei Nullen'}.` : '.'}`; };
    exSl(d, 'erster', [3, 5, 7, 8, 9], 7, v => v, v => { a = v; zeig(); }); exSl(d, 'zweiter', [2, 3, 5, 9], 3, v => v, v => { b = v; zeig(); }); exSl(d, 'mal zehn', [0, 1, 2], 1, v => ['keiner', 'der erste', 'beide'][v], v => { z = v; zeig(); }); zeig(); } },
  /* 4 Schriftlich addieren und subtrahieren */
  d1: { t: 'Wähle zwei Zahlen. Spalte für Spalte wird addiert, von den Einern an. Wird es 10 oder mehr, wandert ein Übertrag weiter.', b: d => {
    const o = exOut(d); let a = 358, b = 274;
    const zeig = () => { const e = a % 10 + b % 10, ue1 = e >= 10 ? 1 : 0, z = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + ue1, ue2 = z >= 10 ? 1 : 0, h = Math.floor(a / 100) + Math.floor(b / 100) + ue2;
      o.innerHTML = `Einer: ${Z(`${a % 10} + ${b % 10} = ${e}`)}${ue1 ? ', schreibe ' + e % 10 + ', Übertrag 1' : ''}. Zehner: ${Z(`${Math.floor(a / 10) % 10} + ${Math.floor(b / 10) % 10}${ue1 ? ' + 1' : ''} = ${z}`)}${ue2 ? ', schreibe ' + z % 10 + ', Übertrag 1' : ''}. Hunderter: ${Z(`${Math.floor(a / 100)} + ${Math.floor(b / 100)}${ue2 ? ' + 1' : ''} = ${h}`)}. Ergebnis ${Z(`${a} + ${b} = ${a + b}`)}.`; };
    exSl(d, 'erste Zahl', [126, 358, 405, 547], 358, v => v, v => { a = v; zeig(); }); exSl(d, 'zweite Zahl', [213, 274, 389, 452], 274, v => v, v => { b = v; zeig(); }); zeig(); } },
  /* 6 Muster entdecken und erklären */
  f1: { t: 'Stelle die Startzahl und den Faktor ein. Jede Zahl ist das Vielfache der vorigen.', b: d => {
    const o = exOut(d); let a = 2, f = 3;
    const zeig = () => { o.innerHTML = `${Array.from({ length: 6 }, (_, i) => a * f ** i).join(', ')}, … Jede Zahl ist ${['', '', 'das Doppelte', 'das Dreifache', 'das Vierfache'][f]} der vorigen.`; };
    exSl(d, 'Start', [1, 2, 4, 5], 2, v => v, v => { a = v; zeig(); }); exSl(d, 'Faktor', [2, 3, 4], 3, v => v, v => { f = v; zeig(); }); zeig(); } },
  /* 7 Sachaufgaben */
  g1: { t: 'Stelle Kinderzahl, Eintritt und Buspreis ein. Der Eintritt zählt für jedes Kind, der Bus nur einmal.', b: d => {
    const o = exOut(d); let n = 20, p = 5, bus = 150;
    const zeig = () => { o.innerHTML = `Eintritt ${Z(`${n} · ${p} € = ${n * p} €`)}, dazu der Bus: ${Z(`${n * p} € + ${bus} € = ${n * p + bus} €`)}.`; };
    exSl(d, 'Kinder', [18, 20, 25, 30], 20, v => v, v => { n = v; zeig(); }); exSl(d, 'Eintritt', [3, 4, 5, 8], 5, v => v + ' €', v => { p = v; zeig(); }); exSl(d, 'Bus', [100, 150, 250], 150, v => v + ' €', v => { bus = v; zeig(); }); zeig(); } },
  /* 11 Rauminhalt */
  k1: { t: 'Stelle Länge, Breite und Höhe in Würfeln ein. Eine Schicht hat Länge mal Breite Würfel.', b: d => {
    const s = exSvg(d, 220, 110, 'Quader aus Würfeln'), o = exOut(d); let l = 4, b = 2, h = 3;
    const zeig = () => { const u = 14, ox = 50, oy = 100, dx = 7, dy = -6; let g = '';
      const cube = (x, y) => `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + u + dx},${y + dy} ${x + u},${y}" style="fill:${EXC.y};stroke:#0b1430;stroke-width:.8"/><polygon points="${x + u},${y} ${x + u + dx},${y + dy} ${x + u + dx},${y + u + dy} ${x + u},${y + u}" style="fill:#b37f00;stroke:#0b1430;stroke-width:.8"/><rect x="${x}" y="${y}" width="${u}" height="${u}" style="fill:#f3c33c;stroke:#0b1430;stroke-width:.8"/>`;
      for (let j = b - 1; j >= 0; j--) for (let k = 0; k < h; k++) for (let i = 0; i < l; i++) g += cube(ox + i * u + j * dx, oy - (k + 1) * u + j * dy);
      s.innerHTML = g;
      o.innerHTML = `Eine Schicht: ${Z(`${l} · ${b} = ${l * b}`)} Würfel. ${h} Schichten: ${Z(`${l * b} · ${h} = ${l * b * h}`)} Würfel.`; };
    exSl(d, 'Länge', exRange(2, 6, 1), 4, v => v, v => { l = v; zeig(); }); exSl(d, 'Breite', exRange(1, 4, 1), 2, v => v, v => { b = v; zeig(); }); exSl(d, 'Höhe', exRange(1, 4, 1), 3, v => v, v => { h = v; zeig(); }); zeig(); } },
  /* 16 Gewinnchancen */
  p1: { t: 'Das Glücksrad hat 8 gleich große Felder. Stelle ein, wie viele davon rot sind.', b: d => {
    const s = exSvg(d, 340, 110, 'Glücksrad'), o = exOut(d);
    const zeig = r => { const cx = 170, cy = 55, R = 50; let h = ''; for (let i = 0; i < 8; i++) { const a0 = i * Math.PI / 4 - Math.PI / 2, a1 = a0 + Math.PI / 4; h += `<path d="M${cx} ${cy}L${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)}A${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}Z" style="fill:${i < r ? EXC.r : EXC.b};stroke:#fff;stroke-width:1.5"/>`; } s.innerHTML = h;
      o.innerHTML = `${r} von 8 Feldern rot, ${8 - r} blau: ${r === 8 ? 'Rot ist sicher, Blau ist unmöglich.' : r > 4 ? 'Rot ist wahrscheinlicher.' : r < 4 ? 'Blau ist wahrscheinlicher.' : 'Beide Farben sind gleich wahrscheinlich.'}`; };
    exSl(d, 'rote Felder', exRange(1, 8, 1), 3, v => v, zeig); zeig(3); } }
};
