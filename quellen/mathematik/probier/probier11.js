/* Ausprobieren-Kästen Mathematik 11 – je Station die erste Aufgabe (selbst geschrieben). */
const exGgt = (a, b) => b ? exGgt(b, a % b) : Math.abs(a);
const exBr = (z, n) => { if (n < 0) { z = -z; n = -n; } const g = exGgt(z, n) || 1; z /= g; n /= g; return n === 1 ? exF(z) : (z < 0 ? '−' : '') + exB(Math.abs(z), n); };
const exLn = (K, a, b, c, d, f, s = '') => `<line x1="${K.X(a)}" y1="${K.Y(b)}" x2="${K.X(c)}" y2="${K.Y(d)}" style="stroke:${f};stroke-width:2.2;${s}"/>`;
const EX = {
  /* 1 Grenzwerte und Symmetrie */
  a01: { t: 'Stelle die Basis und den Exponenten ein. Was geschieht, wenn eine Zahl zwischen 0 und 1 immer wieder mit sich selbst malgenommen wird?', b: d => {
    const s = exSvg(d, 340, 130, 'Graph einer fallenden Exponentialfunktion'), o = exOut(d), K = exKS(340, 130, 0, 7, 0, 1); let a = 0.6, n = 2;
    const zeig = () => { s.innerHTML = K.g + K.kurve(x => a ** x, EXC.y) + K.pkt(n, a ** n, EXC.r);
      o.innerHTML = `${Z(`${exF(a, 1)}<sup>${n}</sup> = ${exF(a ** n, 4)}`)}. Je größer der Exponent, desto näher liegt der Wert an 0.`; };
    exSl(d, 'Basis', [0.2, 0.3, 0.6, 0.8, 0.9], 0.6, v => exF(v, 1), v => { a = v; zeig(); }); exSl(d, 'Exponent', exRange(1, 7, 1), 2, v => v, v => { n = v; zeig(); }); zeig(); } },
  /* 2 Graphen verändern */
  b01: { t: `Stelle ${Z('<i>d</i>')} und ${Z('<i>e</i>')} in ${Z('<i>f</i>(<i>x</i>) = (<i>x</i> − <i>d</i>)² + <i>e</i>')} ein und beobachte den Scheitel.`, b: d => {
    const s = exSvg(d, 340, 130, 'Verschobene Normalparabel'), o = exOut(d), K = exKS(340, 130, -4, 4, -3, 5); let a = 1, e = -1;
    const zeig = () => { s.innerHTML = K.g + K.kurve(x => x * x, 'currentColor') + K.kurve(x => (x - a) ** 2 + e, EXC.y) + K.pkt(a, e, EXC.r, `S(${exF(a)} | ${exF(e)})`);
      o.innerHTML = `${Z(`<i>f</i>(<i>x</i>) = (<i>x</i> ${a < 0 ? '+ ' + exF(-a) : '− ' + exF(a)})² ${e < 0 ? '− ' + exF(-e) : '+ ' + exF(e)}`)}: ${a > 0 ? 'nach rechts' : 'nach links'} um ${exF(Math.abs(a))}, ${e > 0 ? 'nach oben' : 'nach unten'} um ${exF(Math.abs(e))}.`; };
    exSl(d, Z('<i>d</i>'), [-3, -2, -1, 1, 3], 1, v => exF(v), v => { a = v; zeig(); }); exSl(d, Z('<i>e</i>'), [-2, -1, 2, 3], -1, v => exF(v), v => { e = v; zeig(); }); zeig(); } },
  /* 3 Definitionslücken und Polstellen */
  c01: { t: 'Verschiebe die Stelle, an der der Nenner null wird.', b: d => {
    const s = exSvg(d, 340, 130, 'Hyperbel mit Polstelle'), o = exOut(d), K = exKS(340, 130, -4, 4, -4, 4);
    const zeig = a => { s.innerHTML = K.g + exLn(K, a, -4, a, 4, EXC.r, 'stroke-dasharray:4 4') + K.kurve(x => 1 / (x - a), EXC.y);
      o.innerHTML = `${ZF([1, `<i>x</i> ${a < 0 ? '+ ' + exF(-a) : '− ' + exF(a)}`])}: Für ${Z(`<i>x</i> = ${exF(a)}`)} wird der Nenner null. Dort ist der Term nicht definiert, der Graph hat eine Polstelle.`; };
    exSl(d, 'Nennernullstelle', [-2, -1, 1, 3], 1, v => exF(v), zeig); zeig(1); } },
  /* 4 Asymptoten */
  d01: { t: `Stelle ${Z('<i>x</i>')} ein und kürze den Bruch.`, b: d => {
    const s = exSvg(d, 340, 120, 'Waagrechte Gerade mit Loch'), o = exOut(d), K = exKS(340, 120, -3, 3, -1, 4);
    const zeig = x => { s.innerHTML = K.g + exLn(K, -3, 3, 3, 3, EXC.y) + `<circle cx="${K.X(0)}" cy="${K.Y(3)}" r="5" style="fill:#0b1430;stroke:${EXC.y};stroke-width:2"/>` + (x ? K.pkt(x, 3, EXC.r) : '');
      o.innerHTML = x ? `${ZF([`3 · ${x < 0 ? '(' + exF(x) + ')' : exF(x)}`, x < 0 ? '(' + exF(x) + ')' : exF(x)], ' = 3')}: Der Bruch hat überall den Wert 3.` : `Für ${Z('<i>x</i> = 0')} steht im Nenner 0. Dort ist ${ZF(['3<i>x</i>', '<i>x</i>'])} nicht definiert: Der Graph hat ein Loch.`; };
    exSl(d, Z('<i>x</i>'), exRange(-3, 3, 1), 2, v => exF(v), zeig); zeig(2); } },
  /* 5 Bedingte Wahrscheinlichkeit */
  e01: { t: 'Stelle die Gruppengröße und die Zahl der Musiker ein. Der Anteil wird gekürzt.', b: d => {
    const s = exSvg(d, 340, 46, 'Gruppe als Kästchen'), o = exOut(d); let T = 6, G = 24;
    const zeig = () => { if (T > G) T = G; let h = ''; const w = 300 / G; for (let i = 0; i < G; i++) h += `<rect x="${20 + i * w}" y="8" width="${w}" height="28" style="fill:${i < T ? EXC.v : 'none'};stroke:currentColor;stroke-opacity:.5"/>`; s.innerHTML = h;
      const g = exGgt(T, G); o.innerHTML = `${ZF([T, G])}${g > 1 ? ' ' + Z('= ') + exBr(T, G) + `: Zähler und Nenner durch ${g} geteilt.` : ': Der Bruch lässt sich nicht kürzen.'}`; };
    exSl(d, 'Musiker', exRange(2, 12, 1), 6, v => v, v => { T = v; zeig(); }); exSl(d, 'Gruppe', [12, 16, 24, 30], 24, v => v, v => { G = v; zeig(); }); zeig(); } },
  /* 6 Unabhängigkeit und Daten */
  f01: { t: 'Stelle zwei Brüche ein und vergleiche sie über ihre Dezimalzahlen.', b: d => {
    const s = exSvg(d, 340, 70, 'Zwei Streifen'), o = exOut(d); let a = 2, b = 3, c = 3, e = 4;
    const zeig = () => { const p = a / b, q = c / e; s.innerHTML = `<rect x="20" y="6" width="300" height="24" style="fill:none;stroke:currentColor;stroke-opacity:.5"/><rect x="20" y="6" width="${300 * p}" height="24" style="fill:${EXC.y}"/><rect x="20" y="38" width="300" height="24" style="fill:none;stroke:currentColor;stroke-opacity:.5"/><rect x="20" y="38" width="${300 * q}" height="24" style="fill:${EXC.b}"/>`;
      o.innerHTML = `${ZF([a, b], ` ≈ ${exF(p)}`)} und ${ZF([c, e], ` ≈ ${exF(q)}`)}: ${Math.abs(p - q) < 1e-9 ? 'beide gleich groß.' : (p > q ? 'der gelbe' : 'der blaue') + ' Bruch ist größer.'}`; };
    const A = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 8]], B = [[1, 3], [2, 4], [3, 4], [7, 10], [6, 8]];
    exSl(d, 'gelb', A, A[1], v => v[0] + '/' + v[1], v => { [a, b] = v; zeig(); });
    exSl(d, 'blau', B, B[2], v => v[0] + '/' + v[1], v => { [c, e] = v; zeig(); }); zeig(); } },
  /* 7 Von der Sekante zur Tangente */
  g01: { t: `Der Punkt P(1 | 1) bleibt fest. Verschiebe Q und lies die Steigung am Steigungsdreieck ab.`, b: d => {
    const s = exSvg(d, 340, 130, 'Gerade mit Steigungsdreieck'), o = exOut(d), K = exKS(340, 130, -1, 6, -1, 6); let x = 4, y = 3;
    const zeig = () => { const m = (y - 1) / (x - 1), f = t => 1 + m * (t - 1);
      s.innerHTML = K.g + K.kurve(f, EXC.y) + exLn(K, 1, 1, x, 1, EXC.b) + exLn(K, x, 1, x, y, EXC.r) + K.pkt(1, 1, EXC.y, 'P') + K.pkt(x, y, EXC.y, 'Q');
      o.innerHTML = `${Z('<i>m</i> = ')}${ZF([`${exF(y)} − 1`, `${exF(x)} − 1`], ' = ')}${exBr(y - 1, x - 1)}: Höhenunterschied (rot) durch Längenunterschied (blau).`; };
    exSl(d, 'Q nach rechts', [2, 4, 5], 4, v => v, v => { x = v; zeig(); }); exSl(d, 'Q nach oben', [-1, 0, 2, 3, 5], 3, v => exF(v), v => { y = v; zeig(); }); zeig(); } },
  /* 8 Die Ableitung berechnen */
  g21: { t: `Stelle ${Z('<i>a</i>')} und ${Z('<i>h</i>')} ein und prüfe die binomische Formel mit Zahlen.`, b: d => {
    const o = exOut(d); let a = 3, h = 0.5;
    const zeig = () => { o.innerHTML = `${Z(`(${a} + ${exF(h, 1)})² = ${exF((a + h) ** 2, 2)}`)} und ${Z(`${a}² + 2 · ${a} · ${exF(h, 1)} + ${exF(h, 1)}² = ${a * a} + ${exF(2 * a * h, 1)} + ${exF(h * h, 2)} = ${exF((a + h) ** 2, 2)}`)}.`; };
    exSl(d, Z('<i>a</i>'), [2, 3, 4, 5], 3, v => v, v => { a = v; zeig(); }); exSl(d, Z('<i>h</i>'), [0.1, 0.2, 0.5, 2], 0.5, v => exF(v, 1), v => { h = v; zeig(); }); zeig(); } },
  /* 9 Ableitungsfunktion und Regeln */
  h01: { t: 'Fahre mit dem Punkt über die Parabel. Die Gerade berührt den Graphen dort.', b: d => {
    const s = exSvg(d, 340, 130, 'Parabel mit Tangente'), o = exOut(d), K = exKS(340, 130, -2, 4, -1, 6), f = x => (x - 1) ** 2;
    const zeig = x => { const m = 2 * (x - 1); s.innerHTML = K.g + K.kurve(f, EXC.y) + K.kurve(t => f(x) + m * (t - x), EXC.b) + K.pkt(x, f(x), EXC.r);
      o.innerHTML = `Tangentensteigung ${Z(`<i>m</i> = ${exF(m)}`)}: ${m > 0 ? 'Die Tangente steigt.' : m < 0 ? 'Die Tangente fällt.' : 'Die Tangente ist waagrecht.'}`; };
    exSl(d, Z('<i>x</i>'), exRange(-1, 3, 0.5), 2.5, v => exF(v), zeig); zeig(2.5); } },
  /* 10 Tangente, Winkel, Geschwindigkeit */
  h31: { t: `Die Gerade ${Z('<i>y</i> = <i>m</i><i>x</i> + <i>t</i>')} soll durch P(1 | 4) gehen. Stelle die Steigung ein, ${Z('<i>t</i>')} folgt aus der Punktprobe.`, b: d => {
    const s = exSvg(d, 340, 130, 'Gerade durch einen festen Punkt'), o = exOut(d), K = exKS(340, 130, -2, 4, -2, 8);
    const zeig = m => { const t = 4 - m; s.innerHTML = K.g + K.kurve(x => m * x + t, EXC.y) + K.pkt(0, t, EXC.b, `t = ${exF(t)}`) + K.pkt(1, 4, EXC.r, 'P');
      o.innerHTML = `Punktprobe: ${Z(`4 = ${exF(m)} · 1 + <i>t</i>`)}, also ${Z(`<i>t</i> = 4 − ${m < 0 ? '(' + exF(m) + ')' : exF(m)} = ${exF(t)}`)}.`; };
    exSl(d, Z('<i>m</i>'), [-2, -1, 0, 1, 2, 4], 2, v => exF(v), zeig); zeig(2); } },
  /* 11 Monotonie und Extrempunkte */
  i01: { t: 'Fahre mit dem Punkt über den Graphen und beobachte, ob er steigt oder fällt.', b: d => {
    const s = exSvg(d, 340, 130, 'Nach unten geöffnete Parabel'), o = exOut(d), K = exKS(340, 130, -1, 5, -1, 5), f = x => 4 - (x - 2) ** 2;
    const zeig = x => { s.innerHTML = K.g + K.kurve(f, EXC.y) + K.pkt(x, f(x), EXC.r);
      o.innerHTML = x < 2 ? `Bei ${Z(`<i>x</i> = ${exF(x)}`)} steigt der Graph noch.` : x > 2 ? `Bei ${Z(`<i>x</i> = ${exF(x)}`)} fällt der Graph schon.` : `Bei ${Z('<i>x</i> = 2')} hört das Steigen auf, danach fällt der Graph. Kein Punkt liegt höher.`; };
    exSl(d, Z('<i>x</i>'), exRange(0, 4, 0.5), 0.5, v => exF(v), zeig); zeig(0.5); } },
  /* 12 Krümmung und Wendepunkte */
  j01: { t: 'Fahre die Kurve von links nach rechts ab und achte darauf, in welche Richtung du lenkst.', b: d => {
    const s = exSvg(d, 340, 130, 'Kurve mit Rechts- und Linkskurve'), o = exOut(d), K = exKS(340, 130, -2.5, 2.5, -3, 3), f = x => x ** 3 / 2 - 1.5 * x;
    const zeig = x => { s.innerHTML = K.g + K.kurve(f, EXC.y) + K.pkt(x, f(x), EXC.r);
      o.innerHTML = x < 0 ? 'Hier lenkst du nach rechts: Rechtskurve.' : x > 0 ? 'Hier lenkst du nach links: Linkskurve.' : 'Hier stehst du kurz geradeaus: Die Krümmung wechselt.'; };
    exSl(d, Z('<i>x</i>'), exRange(-2, 2, 0.5), -1.5, v => exF(v), zeig); zeig(-1.5); } },
  /* 13 Kurvendiskussion und Newton-Verfahren */
  j41: { t: `Stelle ${Z('<i>x</i>')} ein und berechne den Funktionswert von ${Z('<i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i>²')}.`, b: d => {
    const s = exSvg(d, 340, 130, 'Graph von x hoch 3 minus 3 x Quadrat'), o = exOut(d), K = exKS(340, 130, -1.5, 4, -6, 4), f = x => x ** 3 - 3 * x * x;
    const zeig = x => { const k = x < 0 ? '(' + exF(x) + ')' : exF(x); s.innerHTML = K.g + K.kurve(f, EXC.y) + K.pkt(x, f(x), EXC.r);
      o.innerHTML = `${Z(`<i>f</i>(${exF(x)}) = ${k}³ − 3 · ${k}² = ${exF(x ** 3, 3)} − ${exF(3 * x * x, 2)} = ${exF(f(x), 3)}`)}.`; };
    exSl(d, Z('<i>x</i>'), [-1, -0.5, 0, 1, 1.5, 2.5, 3, 3.5], 3, v => exF(v), zeig); zeig(3); } }
};
