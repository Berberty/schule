/* Bauaufträge der Mathe-Stadt: Hilfen für die Aufgabenvorlagen (selbst geschrieben, Zahlen wechseln bei jedem Aufruf).
   Eine Aufgabe ist { q: Frage (HTML), t: 'z' (Zahlen eintippen) | 'w' (Auswahl), a: Lösung(en), lab: Beschriftung der Felder, u: Einheit,
   o: Auswahlmöglichkeiten, l: Lösungsweg (HTML), alt: weitere richtige Lösungssätze (π ≈ 3,14 oder π-Taste), bruch: Eingabe als Bruch erlaubt }. */
const AH = (() => {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rz = (a, b) => { let v; do v = r(a, b); while (v === 0); return v; };
  const pk = a => a[Math.floor(Math.random() * a.length)];
  const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ggt = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const rund = x => Math.round(x * 1e6) / 1e6;
  /* Zahl deutsch: Komma, echtes Minus */
  const de = x => { const v = rund(x); return (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ','); };
  const eu = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2).replace('.', ',');
  const kl = x => x < 0 ? `(${de(x)})` : de(x);
  /* Bruch als Bruchstrich: fs ungekürzt (beliebige Inhalte), fr gekürzt aus Zähler und Nenner */
  const fs = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const fr = (z, n) => { if (n < 0) { z = -z; n = -n; } const g = ggt(z, n); z /= g; n /= g; return n === 1 ? de(z) : (z < 0 ? '−' : '') + fs(Math.abs(z), n); };
  const X = '<i>x</i>', Y = '<i>y</i>';
  const f = (n = 'f', v = X) => `<i>${n}</i>(${v})`;
  /* Terme: m·x + t, a·x² + b·x + c */
  const koef = (m, v) => m === 1 ? v : m === -1 ? '−' + v : de(m) + v;
  const plus = (s, t) => !t ? s : s ? s + (t < 0 ? ' − ' : ' + ') + de(Math.abs(t)) : de(t);
  const lin = (m, t, v = X) => plus(m ? koef(m, v) : '', t) || '0';
  const quad = (a, b, c) => { let s = a ? koef(a, X + '²') : ''; if (b) s = s ? s + (b < 0 ? ' − ' : ' + ') + koef(Math.abs(b), X) : koef(b, X); return plus(s, c) || '0'; };
  const xm = (b, v = X) => b === 0 ? v : `${v} ${b > 0 ? '−' : '+'} ${de(Math.abs(b))}`;   // x − b
  const tab = (zeilen) => `<table class="wt">${zeilen.map(([k, w]) => `<tr><th>${k}</th>${w.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
  /* Koordinatensystem −5 … 5 mit Geraden [m, t, Farbe] und Punkten [x, y, Name] */
  const ks = ({ g = [], p = [], q = [] } = {}) => { const s = 20, o = 120, X0 = v => o + v * s, Y0 = v => o - v * s; let h = `<svg class="ks" viewBox="0 0 240 240" role="img" aria-label="Koordinatensystem">`;
    for (let i = -5; i <= 5; i++) h += `<line x1="${X0(i)}" y1="${Y0(-5.5)}" x2="${X0(i)}" y2="${Y0(5.5)}" class="gl"/><line x1="${X0(-5.5)}" y1="${Y0(i)}" x2="${X0(5.5)}" y2="${Y0(i)}" class="gl"/>`;
    h += `<line x1="${X0(-5.6)}" y1="${o}" x2="${X0(5.7)}" y2="${o}" class="ax"/><line x1="${o}" y1="${Y0(-5.6)}" x2="${o}" y2="${Y0(5.7)}" class="ax"/>`
      + `<path d="M${X0(5.7)} ${o}l-6 -3v6z M${o} ${Y0(5.7)}l-3 6h6z" class="axp"/><text x="${X0(5.6)}" y="${o + 14}" class="axt">x</text><text x="${o - 13}" y="${Y0(5.5)}" class="axt">y</text>`;
    for (let i = -4; i <= 4; i += 2) if (i) h += `<text x="${X0(i)}" y="${o + 13}" class="tk" text-anchor="middle">${de(i)}</text><text x="${o - 5}" y="${Y0(i) + 4}" class="tk" text-anchor="end">${de(i)}</text>`;
    h += `<clipPath id="ksc"><rect x="${X0(-5.5)}" y="${Y0(5.5)}" width="${11 * s}" height="${11 * s}"/></clipPath><g clip-path="url(#ksc)">`;
    q.forEach(([a, d, e, c]) => { const P = []; for (let x = -6; x <= 6.001; x += .1) P.push(`${X0(x).toFixed(1)},${Y0(a * (x - d) ** 2 + e).toFixed(1)}`); h += `<polyline points="${P.join(' ')}" class="gr" style="stroke:${c || '#1d57d6'}"/>`; });
    g.forEach(([m, t, c]) => { h += `<line x1="${X0(-6)}" y1="${Y0(m * -6 + t)}" x2="${X0(6)}" y2="${Y0(m * 6 + t)}" class="gr" style="stroke:${c || '#1d57d6'}"/>`; });
    h += '</g>'; p.forEach(([x, y, n]) => { h += `<circle cx="${X0(x)}" cy="${Y0(y)}" r="4.5" class="pt"/>` + (n ? `<text x="${X0(x) + 7}" y="${Y0(y) - 7}" class="ptn">${n}</text>` : ''); });
    return h + '</svg>'; };
  const wz = (x, n) => (n ? `<sup class="wn">${n}</sup>` : '') + `√<span class="wz">${x}</span>`;
  const poly = (...t) => t.filter(([c]) => c).map(([c, e], i) => { const v = e === 0 ? de(Math.abs(c)) : (Math.abs(c) === 1 ? '' : de(Math.abs(c))) + X + (e === 1 ? '' : e === 2 ? '²' : e === 3 ? '³' : `<sup>${e}</sup>`); return (i === 0 ? (c < 0 ? '−' : '') : (c < 0 ? ' − ' : ' + ')) + v; }).join('') || '0';
  /* Aufgaben bauen */
  const Z = (q, a, l, m = {}) => Object.assign({ q, t: 'z', a: [].concat(a), l }, m);
  const W = (q, richtig, falsch, l, m = {}) => { falsch = falsch.filter((v, i, a) => v !== richtig && a.indexOf(v) === i); const o = mische([richtig].concat(falsch)); return Object.assign({ q, t: 'w', o, a: o.indexOf(richtig), l }, m); };
  const JN = (q, ja, l) => ({ q, t: 'w', o: ['Ja', 'Nein'], a: ja ? 0 : 1, l });
  /* π ≈ 3: Lösung mit 3, daneben gelten die Ergebnisse mit 3,14 und mit der π-Taste */
  const PI = (q, fn, l, m = {}) => Z(q, fn(3), l, Object.assign({ alt: [[fn(3.14)], [fn(Math.PI)]] }, m));
  return { poly, wz, r, rz, pk, mische, ggt, rund, de, eu, kl, fs, fr, X, Y, f, lin, quad, xm, tab, ks, Z, W, JN, PI, koef };
})();
