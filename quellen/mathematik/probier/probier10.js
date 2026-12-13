/* Ausprobieren-Kästen Mathematik 10 – je Station die erste Aufgabe, sofern sie nicht schon selbst einen Regler oder eine Simulation hat (selbst geschrieben). */
const exGgt = (a, b) => b ? exGgt(b, a % b) : Math.abs(a);
const EX = {
  /* 1 Exponentielles Wachstum */
  a01: { t: 'Stelle Startwert und Wachstumsfaktor ein. Jede Säule entsteht aus der vorigen durch Multiplizieren mit dem Faktor.', b: d => {
    const s = exSvg(d, 340, 120, 'Säulen für sechs Zeitschritte'), o = exOut(d); let a = 2, f = 1.5;
    const zeig = () => { const w = [0, 1, 2, 3, 4, 5].map(n => a * f ** n), m = Math.max(...w); let h = '';
      w.forEach((v, n) => { const hh = Math.max(1, v / m * 82); h += `<rect x="${24 + n * 50}" y="${100 - hh}" width="36" height="${hh}" rx="3" style="fill:${EXC.y}"/><text x="${42 + n * 50}" y="114" text-anchor="middle" style="fill:currentColor;font-size:11px">${n}</text><text x="${42 + n * 50}" y="${95 - hh}" text-anchor="middle" style="fill:currentColor;font-size:10px">${exF(v)}</text>`; });
      s.innerHTML = h;
      const ex = Number.isInteger(a * f ** 5);
      o.innerHTML = `${w.map(v => exF(v)).join(' → ')}. Nach 5 Schritten: ${Z(`${exF(a)} · ${exF(f)}<sup>5</sup> ${ex ? '=' : '≈'} ${exF(a * f ** 5)}`)}.${f > 1 ? ' Der Zuwachs wird bei jedem Schritt größer.' : ''}`; };
    exSl(d, 'Startwert', [1, 2, 3, 4], 2, v => v, v => { a = v; zeig(); }); exSl(d, 'Faktor', [1, 1.2, 1.5, 3], 1.5, v => exF(v), v => { f = v; zeig(); }); zeig(); } },
  /* 2 Logarithmus */
  b01: { t: 'Stelle Basis und Exponent ein. Der Exponent sagt, wie oft die Basis als Faktor vorkommt.', b: d => {
    const o = exOut(d); let a = 3, n = 4;
    const zeig = () => { const f = n ? Array(n).fill(a).join(' · ') : '1';
      o.innerHTML = `${Z(`${a}<sup>${n}</sup> = ${f}${n > 1 ? ' = ' + a ** n : ''}`)}. Umgekehrt gefragt: Mit welchem Exponenten wird aus ${a} die Zahl ${a ** n}? Mit ${n}.`; };
    exSl(d, 'Basis', [3, 4, 5, 10], 3, v => v, v => { a = v; zeig(); }); exSl(d, 'Exponent', exRange(0, 4, 1), 4, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 3 Baumdiagramm und Pfadregeln */
  c01: { t: 'Stelle ein, wie viele rote und blaue Kugeln in der Urne liegen.', b: d => {
    const s = exSvg(d, 340, 60, 'Kugeln in der Urne'), o = exOut(d); let r = 4, bl = 1;
    const zeig = () => { let h = ''; const n = r + bl;
      for (let i = 0; i < n; i++) h += `<circle cx="${170 - (n - 1) * 15 + i * 30}" cy="30" r="12" style="fill:${i < r ? EXC.r : EXC.b}"/>`;
      s.innerHTML = h; const g = exGgt(r, n);
      o.innerHTML = `${r} von ${n} Kugeln sind rot: ${Z(`P(rot) = ${exB(r, n)}${g > 1 ? ' = ' + exB(r / g, n / g) : ''}`)}${r === n ? '' : ' ≈ ' + exF(r / n) + ''}.`; };
    exSl(d, 'rot', exRange(1, 6, 1), 4, v => v, v => { r = v; zeig(); }); exSl(d, 'blau', exRange(1, 4, 1), 1, v => v, v => { bl = v; zeig(); }); zeig(); } },
  /* 4 Stochastische Simulationen */
  d01: { t: 'Stelle die Anzahl der Türen ein. Hinter genau einer steht der Gewinn.', b: d => {
    const s = exSvg(d, 340, 64, 'Türen'), o = exOut(d);
    const zeig = n => { let h = ''; const w = Math.min(30, 300 / n);
      for (let i = 0; i < n; i++) h += `<rect x="${170 - n * w / 2 + i * w + 2}" y="10" width="${w - 4}" height="44" rx="3" style="fill:none;stroke:${i ? 'currentColor' : EXC.g};stroke-width:2"/>`;
      s.innerHTML = h;
      o.innerHTML = `Jede der ${n} Türen ist gleich wahrscheinlich: ${Z(`P(Gewinn) = ${exB(1, n)} ≈ ${exF(1 / n)}`)}. Je mehr Türen, desto kleiner die Chance.`; };
    exSl(d, 'Türen', exRange(4, 12, 1), 5, v => v, zeig); zeig(5); } },
  /* 5 Bogenmaß und Einheitskreis */
  e01: { t: 'Stelle Winkel und Radius ein. Der Bogen ist der Anteil des Winkels am ganzen Umfang.', b: d => {
    const s = exSvg(d, 160, 104, 'Kreisbogen'), o = exOut(d); let al = 90, r = 1;
    const zeig = () => { const R = 20 * r, cx = 80, cy = 56, t = al * Math.PI / 180, x = cx + R * Math.cos(t), y = cy - R * Math.sin(t);
      s.innerHTML = `<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:currentColor;opacity:.35"/><path d="M${cx} ${cy}L${cx + R} ${cy}A${R} ${R} 0 ${al > 180 ? 1 : 0} 0 ${x} ${y}Z" style="fill:${EXC.y};fill-opacity:.2;stroke:none"/><path d="M${cx + R} ${cy}A${R} ${R} 0 ${al > 180 ? 1 : 0} 0 ${x} ${y}" style="fill:none;stroke:${EXC.y};stroke-width:3"/>`;
      const z = al * r, n = 180, g = exGgt(z, n), zz = z / g, nn = n / g;
      const k = nn === 1 ? (zz === 1 ? 'π' : zz + 'π') : `${exB(zz === 1 ? 'π' : zz + 'π', nn)}`;
      o.innerHTML = `${Z(`<i>b</i> = ${exB(al + '°', '360°')} · 2 · π · ${r} = ${k} ≈ ${exF(zz / nn * 3, 1)}`)} (mit ${Z('π ≈ 3')}).`; };
    exSl(d, 'Winkel', [30, 60, 90, 120, 180, 270, 360], 90, v => v + '°', v => { al = v; zeig(); }); exSl(d, 'Radius', [1, 2], 1, v => v, v => { r = v; zeig(); }); zeig(); } },
  /* 7 Ganzrationale Funktionen */
  g01: { t: `Stelle den Exponenten ein und beobachte den Graphen von ${Z('<i>x</i><sup><i>n</i></sup>')} links und rechts.`, b: d => {
    const s = exSvg(d, 340, 150, 'Graph der Potenzfunktion'), o = exOut(d), K = exKS(340, 150, -2.5, 2.5, -6, 6);
    const zeig = n => { s.innerHTML = K.g + K.kurve(x => x ** n, EXC.y) + K.pkt(-2, (-2) ** n, EXC.r, `(−2 | ${exF((-2) ** n)})`);
      o.innerHTML = `${Z(`(−2)<sup>${n}</sup> = ${exF((-2) ** n)}`)}: ${n % 2 ? 'Ungerader Exponent, also negativ. Der Graph kommt von links unten.' : 'Gerader Exponent, also positiv. Der Graph kommt von links oben.'}`; };
    exSl(d, Z('<i>n</i>'), exRange(1, 4, 1), 2, v => v, zeig); zeig(2); } }
};
