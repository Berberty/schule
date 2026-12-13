/* Ausprobieren-Kästen Mathematik 5 – je Station die erste Aufgabe, sofern die Station nicht schon mit einem Regler oder einer Zeichnung zum Bedienen beginnt (selbst geschrieben).
   In Klasse 5 gibt es noch keine Brüche: Division hier mit Doppelpunkt wie beim schriftlichen Dividieren. */
const exTs = n => { const a = Math.abs(n), s = a >= 10000 ? String(a).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(a); return (n < 0 ? '−' : '') + s; };
const EX = {
  /* 1 Große Zahlen */
  a01: { t: 'Wähle eine Stelle. Jede Stelle ist das Zehnfache der Stelle rechts daneben.', b: d => {
    const o = exOut(d), N = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Million'], S = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Million'];
    const zeig = k => { const r = []; for (let j = k - 1; j >= 0; j--) r.push(`${exTs(10 ** (k - j))} ${N[j]}`);
      o.innerHTML = `1 ${S[k]} = ${r.join(' = ')}.`; };
    exSl(d, 'Stelle', [1, 2, 4, 5, 6], 4, v => S[v], zeig); zeig(4); } },
  /* 2 Zahlenstrahl und Runden */
  b01: { t: 'Stelle das Ende des Zahlenstrahls und die Zahl der Abschnitte ein.', b: d => {
    const s = exSvg(d, 340, 54, 'Zahlenstrahl'), o = exOut(d); let E = 200, n = 4;
    const zeig = () => { let h = `<line x1="20" y1="22" x2="320" y2="22" style="stroke:currentColor;stroke-width:2"/>`;
      for (let i = 0; i <= n; i++) { const x = 20 + 300 * i / n; h += `<line x1="${x}" y1="14" x2="${x}" y2="30" style="stroke:${EXC.y};stroke-width:2"/><text x="${x}" y="46" text-anchor="middle" style="fill:currentColor;font-size:${n > 5 ? 9 : 11}px">${E * i / n}</text>`; }
      s.innerHTML = h;
      o.innerHTML = `Ein Abschnitt ist ${Z(`${E} : ${n} = ${E / n}`)} wert.`; };
    exSl(d, 'Ende', [20, 40, 200, 1000], 200, v => v, v => { E = v; zeig(); }); exSl(d, 'Abschnitte', [2, 4, 5, 10], 4, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 4 Plus und minus mit ganzen Zahlen */
  d01: { t: 'Stelle dein Guthaben und den Preis ein. Was bleibt, kann auch unter null liegen.', b: d => {
    const s = exSvg(d, 340, 54, 'Zahlengerade'), o = exOut(d); let G = 3, P = 8;
    const zeig = () => { const X = v => 170 + v * 14, r = G - P; let h = `<line x1="16" y1="22" x2="324" y2="22" style="stroke:currentColor;stroke-width:1.5"/>`;
      for (let v = -10; v <= 10; v += 1) h += `<line x1="${X(v)}" y1="${v % 5 ? 18 : 14}" x2="${X(v)}" y2="${v % 5 ? 26 : 30}" style="stroke:currentColor;stroke-opacity:.6"/>` + (v % 5 ? '' : `<text x="${X(v)}" y="46" text-anchor="middle" style="fill:currentColor;font-size:11px">${exTs(v)}</text>`);
      h += `<line x1="${X(G)}" y1="10" x2="${X(r)}" y2="10" style="stroke:${EXC.r};stroke-width:3"/><circle cx="${X(G)}" cy="22" r="5" style="fill:${EXC.y}"/><circle cx="${X(r)}" cy="22" r="5" style="fill:${r < 0 ? EXC.r : EXC.g}"/>`;
      s.innerHTML = h;
      o.innerHTML = `${Z(`${G} − ${P} = ${exTs(r)}`)}: ${r < 0 ? `Es fehlen ${-r} €.` : r ? `Es bleiben ${r} €.` : 'Es bleibt nichts übrig.'}`; };
    exSl(d, 'Guthaben', exRange(0, 9, 1), 3, v => v + ' €', v => { G = v; zeig(); }); exSl(d, 'Preis', exRange(1, 9, 1), 8, v => v + ' €', v => { P = v; zeig(); }); zeig(); } },
  /* 5 Geschickt rechnen und Gleichungen */
  e01: { t: 'Wähle eine Zahl und runde sie auf Hunderter.', b: d => {
    const s = exSvg(d, 340, 54, 'Zahlenstrahl zwischen zwei Hundertern'), o = exOut(d);
    const zeig = z => { const u = Math.floor(z / 100) * 100, r = Math.round(z / 100) * 100, X = v => 30 + (v - u) * 2.8;
      s.innerHTML = `<line x1="30" y1="22" x2="310" y2="22" style="stroke:currentColor;stroke-width:1.5"/><line x1="${X(u + 50)}" y1="14" x2="${X(u + 50)}" y2="30" style="stroke:currentColor;stroke-opacity:.5;stroke-dasharray:3 3"/>${[u, u + 100].map(v => `<line x1="${X(v)}" y1="12" x2="${X(v)}" y2="32" style="stroke:${v === r ? EXC.g : 'currentColor'};stroke-width:2.5"/><text x="${X(v)}" y="47" text-anchor="middle" style="fill:${v === r ? EXC.g : 'currentColor'};font-size:12px">${v}</text>`).join('')}<circle cx="${X(z)}" cy="22" r="5" style="fill:${EXC.y}"/><text x="${X(z)}" y="9" text-anchor="middle" style="fill:${EXC.y};font-size:11px">${z}</text>`;
      o.innerHTML = `${z} liegt zwischen ${u} und ${u + 100}. Die Zehnerziffer ist ${Math.floor(z / 10) % 10}: ${Math.floor(z / 10) % 10 >= 5 ? 'ab 5 wird aufgerundet' : 'unter 5 wird abgerundet'}. Also ${Z(`${z} ≈ ${r}`)}.`; };
    exSl(d, 'Zahl', [212, 249, 250, 286, 437, 551, 649, 750, 862], 286, v => v, zeig); zeig(286); } },
  /* 8 Winkel */
  h01: { t: 'Drehe den Schenkel und lies die Winkelart ab.', b: d => {
    const s = exSvg(d, 120, 100, 'Winkel'), o = exOut(d);
    const art = w => w < 90 ? 'spitzer Winkel' : w === 90 ? 'rechter Winkel' : w < 180 ? 'stumpfer Winkel' : w === 180 ? 'gestreckter Winkel' : w < 360 ? 'überstumpfer Winkel' : 'Vollwinkel';
    const zeig = w => { const cx = 60, cy = 50, R = 44, t = w * Math.PI / 180, x = cx + R * Math.cos(t), y = cy - R * Math.sin(t), r = 16;
      s.innerHTML = `<path d="M${cx + r} ${cy}A${r} ${r} 0 ${w > 180 ? 1 : 0} 0 ${cx + r * Math.cos(t)} ${cy - r * Math.sin(t)}" style="fill:none;stroke:${EXC.y};stroke-width:3"/><line x1="${cx}" y1="${cy}" x2="${cx + R + 6}" y2="${cy}" style="stroke:currentColor;stroke-width:2.5"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" style="stroke:${EXC.b};stroke-width:2.5"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:currentColor"/>`;
      o.innerHTML = `${Z(`α = ${w}°`)}: ${art(w)}.`; };
    exSl(d, Z('α'), exRange(30, 360, 15), 45, v => v + '°', zeig); zeig(45); } },
  /* 10 Schriftlich rechnen, Teiler und Primzahlen */
  j01: { t: 'Wähle eine Zahl und einen Faktor. Jede Stelle wird einzeln malgenommen.', b: d => {
    const o = exOut(d); let a = 352, f = 3;
    const zeig = () => { const h = Math.floor(a / 100) * 100, z = Math.floor(a / 10) % 10 * 10, e = a % 10;
      o.innerHTML = `${Z(`${a} · ${f} = ${h} · ${f} + ${z} · ${f} + ${e} · ${f}`)} ${Z(`= ${h * f} + ${z * f} + ${e * f} = ${exTs(a * f)}`)}.`; };
    exSl(d, 'Zahl', [123, 214, 352, 418, 536], 352, v => v, v => { a = v; zeig(); }); exSl(d, 'Faktor', exRange(3, 9, 1), 3, v => v, v => { f = v; zeig(); }); zeig(); } },
  /* 11 Zählprinzip, Vorzeichen und Potenzen */
  k01: { t: 'Stelle ein, wie viele Rädchen das Schloss hat und wie viele Zeichen auf jedem Rädchen stehen.', b: d => {
    const s = exSvg(d, 340, 56, 'Rädchen eines Zahlenschlosses'), o = exOut(d); let r = 3, z = 4;
    const zeig = () => { let h = ''; for (let i = 0; i < r; i++) h += `<rect x="${170 - r * 26 + i * 52 + 6}" y="6" width="40" height="44" rx="8" style="fill:none;stroke:${EXC.y};stroke-width:2"/><text x="${170 - r * 26 + i * 52 + 26}" y="34" text-anchor="middle" style="fill:currentColor;font-size:13px">${z}</text>`;
      s.innerHTML = h;
      o.innerHTML = `Jedes Rädchen hat ${z} Möglichkeiten: ${Z(`${Array(r).fill(z).join(' · ')} = ${exTs(z ** r)}`)} Codes.`; };
    exSl(d, 'Rädchen', exRange(1, 4, 1), 3, v => v, v => { r = v; zeig(); }); exSl(d, 'Zeichen', exRange(2, 6, 1), 4, v => v, v => { z = v; zeig(); }); zeig(); } },
  /* 14 Mit Größen rechnen */
  n01: { t: 'Stelle Meter und Zentimeter ein. 1 m sind 100 cm.', b: d => {
    const s = exSvg(d, 340, 40, 'Längenstreifen'), o = exOut(d); let m = 3, c = 20;
    const zeig = () => { const k = 300 / 600; let h = '';
      for (let i = 0; i < m; i++) h += `<rect x="${20 + i * 100 * k}" y="8" width="${100 * k - 2}" height="22" style="fill:${EXC.b};fill-opacity:.8"/>`;
      h += `<rect x="${20 + m * 100 * k}" y="8" width="${Math.max(1, c * k)}" height="22" style="fill:${EXC.y}"/>`;
      s.innerHTML = h;
      o.innerHTML = `${m} m ${c} cm = ${Z(`${m * 100} cm + ${c} cm = ${m * 100 + c} cm`)}, als Kommazahl ${Z(`${m},${String(c).padStart(2, '0')} m`)}.`; };
    exSl(d, 'Meter', exRange(1, 5, 1), 3, v => v + ' m', v => { m = v; zeig(); }); exSl(d, 'Zentimeter', exRange(5, 95, 5), 20, v => v + ' cm', v => { c = v; zeig(); }); zeig(); } }
};
