/* Ausprobieren-Kästen Mathematik 8 – je Station die erste Aufgabe (selbst geschrieben). */
const EX = {
  /* 2 Lineare Funktionen */
  b01: { t: `Stelle ${Z('<i>m</i>')} und ${Z('<i>t</i>')} ein und beobachte die Gerade ${Z('<i>y</i> = <i>m</i> · <i>x</i> + <i>t</i>')}.`, b: d => {
    const s = exSvg(d, 340, 150, 'Gerade mit Steigungsdreieck'), o = exOut(d), K = exKS(340, 150, -4, 4, -4, 5); let m = 1, t = 2;
    const zeig = () => { const a = [1, 0, -1, 2, -2, -3].find(a => [a, a + 1].every(x => m * x + t >= -3.6 && m * x + t <= 4.6)) ?? 0, y1 = m * a + t, y2 = m * (a + 1) + t; s.innerHTML = K.g + K.kurve(x => m * x + t, EXC.y)
        + `<path d="M${K.X(a)} ${K.Y(y1)}H${K.X(a + 1)}V${K.Y(y2)}" style="fill:none;stroke:${EXC.b};stroke-width:2"/><text x="${(K.X(a) + K.X(a + 1)) / 2}" y="${m < 0 ? K.Y(y1) - 6 : K.Y(y1) + 14}" text-anchor="middle" style="fill:${EXC.b};font-size:11px">1</text><text x="${K.X(a + 1) + 6}" y="${(K.Y(y1) + K.Y(y2)) / 2 + 4}" style="fill:${EXC.b};font-size:11px">${exF(m)}</text>` + K.pkt(0, t, EXC.r);
      o.innerHTML = `${Z(`<i>y</i> = ${exF(m)} · <i>x</i> ${t < 0 ? '−' : '+'} ${exF(Math.abs(t))}`)}: Die Gerade schneidet die y-Achse bei ${exF(t)}. Je 1 nach rechts ändert sich ${Z('<i>y</i>')} um ${exF(m)}.`; };
    exSl(d, Z('<i>m</i>'), exRange(-2, 3, .5), 1, v => exF(v), v => { m = v; zeig(); }); exSl(d, Z('<i>t</i>'), exRange(-3, 3, 1), 2, v => exF(v), v => { t = v; zeig(); }); zeig(); } },
  /* 3 Geraden schneiden, Ungleichungen */
  c01: { t: 'Stelle einen Handytarif ein: Grundgebühr, Preis je Minute und die Gesprächsminuten.', b: d => {
    const o = exOut(d); let g = 6, p = 0.3, x = 15;
    const zeig = () => { o.innerHTML = `Kosten: ${Z(`${exF(g)} € + ${exF(p)} € · ${x} = ${exF(g + p * x)} €`)}. Die Grundgebühr zahlt man einmal, der Minutenpreis wächst mit jeder Minute.`; };
    exSl(d, 'Grundgebühr', exRange(2, 12, 1), 6, v => exF(v) + ' €', v => { g = v; zeig(); }); exSl(d, 'je Minute', exRange(.1, .6, .05), .3, v => exF(v) + ' €', v => { p = v; zeig(); });
    exSl(d, 'Minuten', exRange(0, 60, 5), 15, v => v + ' min', v => { x = v; zeig(); }); zeig(); } },
  /* 4 Gebrochen-rationale Funktionen */
  d01: { t: 'Wie viele Münzen ergeben 2 €? Stelle den Münzwert ein.', b: d => {
    const o = exOut(d), zeig = w => { o.innerHTML = `${ZF(['2 €', exF(w) + ' €'], ' = ' + exF(2 / w, 0))} Münzen. Je kleiner der Teiler, desto größer das Ergebnis.`; };
    exSl(d, 'Münzwert', [1, .5, .2, .1, .05, .02], 1, v => v >= 1 ? exF(v) + ' €' : exF(v * 100, 0) + ' ct', zeig); zeig(1); } },
  /* 5 Bruchterme */
  e01: { t: 'Stelle Zähler und Nenner ein. Der Streifen zeigt den Bruch, darunter steht er vollständig gekürzt.', b: d => {
    const s = exSvg(d, 340, 76, 'Bruchstreifen und gekürzter Streifen'), o = exOut(d); let z = 4, n = 10;
    const ggt = (a, b) => b ? ggt(b, a % b) : a, bar = (y, zz, nn, c) => { let h = ''; const w = 300 / nn; for (let i = 0; i < nn; i++) h += `<rect x="${20 + i * w}" y="${y}" width="${w}" height="26" style="fill:${i < zz ? c : 'transparent'};stroke:currentColor;stroke-width:1.2"/>`; return h; };
    const zeig = () => { const g = ggt(z, n), zz = Math.min(z, n); s.innerHTML = bar(6, zz, n, EXC.y) + bar(44, Math.min(z / g, n / g), n / g, EXC.b);
      o.innerHTML = g > 1 ? `${exB(z, n)} = ${ZF([`${z / g} · ${g}`, `${n / g} · ${g}`])} = ${exB(z / g, n / g)}: Zähler und Nenner enthalten den Faktor ${g}. Beide Streifen sind gleich weit gefüllt.` : `${exB(z, n)} lässt sich nicht kürzen: Zähler und Nenner haben keinen gemeinsamen Teiler außer 1.`; };
    exSl(d, 'Zähler', exRange(1, 12, 1), 4, v => v, v => { z = v; zeig(); }); exSl(d, 'Nenner', exRange(2, 12, 1), 10, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 6 Bruchgleichungen und Formeln */
  f01: { t: 'Hier steht die Unbekannte im Nenner. Stelle den Nenner ein und beobachte den Wert des Bruchs.', b: d => {
    const o = exOut(d), zeig = x => { o.innerHTML = `${ZF([12, x], ' = ' + exF(12 / x))}. Großer Nenner, kleiner Wert; kleiner Nenner, großer Wert.`; };
    exSl(d, 'Nenner', [1, 2, 3, 4, 6, 8, 12, 24], 2, v => v, zeig); zeig(2); } },
  /* 7 Zufallsexperimente */
  /* 8 Zählen und Baumdiagramm */
  h1: { t: 'Zwei vierseitige Würfel zeigen je 1 bis 4. Stelle eine Augensumme ein: Welche Paare ergeben sie?', b: d => {
    const o = exOut(d), zeig = sm => { const P = []; for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) if (a + b === sm) P.push(`(${a} | ${b})`);
      o.innerHTML = `${P.join(', ')}: ${P.length} von 16 Paaren, also ${Z('<i>P</i> = ')}${exB(P.length, 16)}. (1 | 3) und (3 | 1) zählen einzeln.`; };
    exSl(d, 'Augensumme', exRange(2, 8, 1), 3, v => v, zeig); zeig(3); } },
  /* 9 Lineare Gleichungssysteme */
  i01: { t: `Stelle ein Zahlenpaar ein. Erfüllt es ${Z('<i>y</i> = <i>x</i> − 1')}, ${Z('<i>y</i> = −2<i>x</i> + 8')} oder beide?`, b: d => {
    const s = exSvg(d, 340, 150, 'Zwei Geraden und ein verschiebbarer Punkt'), o = exOut(d), K = exKS(340, 150, -1, 5, -2, 7); let x = 1, y = 4;
    const zeig = () => { const a = y === x - 1, b = y === -2 * x + 8; s.innerHTML = K.g + K.kurve(v => v - 1, EXC.y) + K.kurve(v => -2 * v + 8, EXC.b) + K.pkt(x, y, EXC.r, `(${x} | ${y})`);
      o.innerHTML = `Gelb ${Z('<i>y</i> = <i>x</i> − 1')}: ${Z(`${y} = ${x - 1}`.replace(/-/g, '−'))} ${a ? '✓' : '✗'} · Blau ${Z('<i>y</i> = −2<i>x</i> + 8')}: ${Z(`${y} = ${-2 * x + 8}`.replace(/-/g, '−'))} ${b ? '✓' : '✗'}${a && b ? ' – beide: der Schnittpunkt.' : ''}`; };
    exSl(d, Z('<i>x</i>'), exRange(0, 5, 1), 1, v => v, v => { x = v; zeig(); }); exSl(d, Z('<i>y</i>'), exRange(-1, 6, 1), 4, v => exF(v), v => { y = v; zeig(); }); zeig(); } },
  /* 10 Kreis */
  /* 11 Prisma und Zylinder */
  k01: { t: 'Stelle die Grundfläche einer Schicht und die Zahl der Schichten ein. Jede Schicht ist 1 cm dick.', b: d => {
    const s = exSvg(d, 340, 110, 'Stapel aus Schichten'), o = exOut(d); let G = 4, h = 3;
    const zeig = () => { let g = ''; const w = 60 + G * 10; for (let i = 0; i < h; i++) g += `<polygon points="${170 - w / 2},${100 - i * 11} ${170 + w / 2},${100 - i * 11} ${190 + w / 2},${90 - i * 11} ${190 - w / 2},${90 - i * 11}" style="fill:${i % 2 ? EXC.y : '#f6c14a'};stroke:currentColor;stroke-width:1"/>`; s.innerHTML = g;
      o.innerHTML = `${Z(`<i>V</i> = ${G} cm² · ${h} cm = ${G * h} cm³`)}: Jede Schicht bringt ${G} cm³ dazu.`; };
    exSl(d, 'Grundfläche', exRange(2, 12, 1), 4, v => v + ' cm²', v => { G = v; zeig(); }); exSl(d, 'Schichten', exRange(1, 8, 1), 3, v => v, v => { h = v; zeig(); }); zeig(); } }
};
