// Zwei Graphen mit umschaltbarer Rechtsachse. Beim Umschalten wandern die Punkte (m läuft von 0 nach 1), und aus der Kurve wird eine Gerade.
import * as P from './physik.js';
const { max, min, abs, sqrt, cbrt, PI } = Math, G = 180 / PI;
export const FARBE = { punkt: '#fff', linie: '#ffc52e', gauss: '#9fb4ea' };
const zahl = (x, n) => x.toFixed(n).replace('.', ',');
// Gauß’ eigene Ablenkungen vom 24. bis 28. Juni 1832, Magnet nördlich und südlich der Nadel (Abstand in m; Grad, Minuten, Sekunden), Intensitas Art. 21
export const GAUSS = [[1.1, 1, 57, 24.8], [1.2, 1, 29, 40.5], [1.3, 1, 10, 19.3], [1.4, 0, 55, 58.9], [1.5, 0, 45, 14.3], [1.6, 0, 37, 12.2], [1.7, 0, 30, 57.9], [1.8, 0, 25, 59.5], [1.9, 0, 22, 9.2], [2.0, 0, 19, 1.6], [2.1, 0, 16, 24.7], [2.5, 0, 9, 36.1]].map(([R, g, m, s]) => [R, g + m / 60 + s / 3600]);
const ART = {
  ab: { y: 'Drehwinkel φ in Grad', x: ['Abstand R in m'], ym: 2.8, yt: [0, .5, 1, 1.5, 2, 2.5], x0: [1, 0], x1: [2.72, 1.06], t: [[1, 1.5, 2, 2.5], [0, .2, .4, .6, .8, 1]], n: [1, 1], um: R => 1 / R ** 3, zu: u => 1 / cbrt(max(u, 1e-6)) },
  sch: { y: ['Dauer T in s', 'T² in s²'], x: ['Abstand r von der Mitte in cm', 'r² in cm²'], ym: [30, 800], yt: [[0, 10, 20, 30], [0, 200, 400, 600, 800]], x0: [0, 0], x1: [20, 360], t: [[0, 5, 10, 15, 20], [0, 100, 200, 300]], n: [0, 0], um: r => r * r, zu: u => sqrt(max(u, 0)) },
};
// Steigungsdreieck an der Geraden: glatte Strecke nach rechts, dazu der Anstieg der Ausgleichsgeraden
export const DREIECK = { ab: [.35, .75], sch: [100, 300] };
export function steigung(art, punkte) { const [a, b] = DREIECK[art], [k, c] = art === 'ab' ? [P.ursprung(punkte.map(([R, y]) => [1 / R ** 3, y])), 0] : P.gerade(punkte.map(([x, y]) => [x * x, y * y])); return { k, c, dx: b - a, dy: k * (b - a) }; }
export function graph(w, h, art, m, punkte, { neu, gauss, dreieck, eins, vergl } = {}) {
  const A = ART[art], l = 40, r = w - 10, u = h - (art === 'ab' ? 51 : 40), o = 20, q = m > .5, i = q ? 1 : 0, d = abs(2 * m - 1), F = FARBE.linie;
  const lage = (v, j) => (v - A.x0[j]) / (A.x1[j] - A.x0[j]), X = v => l + (r - l) * ((1 - m) * lage(v, 0) + m * lage(A.um(v), 1));
  const ys = art === 'sch' ? (y => (1 - m) * y / A.ym[0] + m * y * y / A.ym[1]) : (y => y / A.ym), Y = y => u - (u - o) * ys(y), yt = art === 'sch' ? A.yt[i].map(v => [v, q ? sqrt(v) : v]) : A.yt.map(v => [v, v]);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${art === 'ab' ? 'Winkel φ über ' + (q ? '1 durch R hoch 3' : 'dem Abstand R') : q ? 'T² über r²' : 'T über r'}"><g stroke="#2b3c78" opacity="${d.toFixed(2)}">`;
  for (const [, y] of yt.slice(1)) s += `<path d="M${l} ${Y(y).toFixed(1)}H${r}"/>`; s += '</g>';
  s += `<path d="M${l} ${o - 7}V${u}H${r}" fill="none" stroke="#c9d5f7" stroke-width="1.5"/><g opacity="${d.toFixed(2)}">`;
  for (const [t, y] of yt) s += `<text x="${l - 7}" y="${(Y(y) + 5).toFixed(1)}" text-anchor="end">${String(t).replace('.', ',')}</text>`;
  for (const t of A.t[i]) { const v = q ? A.zu(t) : t, x = q ? l + (r - l) * lage(t, 1) : X(v); if (x > r + 1) continue; s += `<path d="M${x.toFixed(1)} ${u}v4" stroke="#c9d5f7"/><text x="${min(x, r - 6).toFixed(1)}" y="${u + 17}" text-anchor="middle">${t === 0 ? 0 : zahl(t, art === 'ab' ? 1 : 0)}</text>`; }
  const bruch = (x, a, b) => `<text x="${x}" y="${h - 19}" text-anchor="middle" class="ax">${a}</text><path d="M${x - 11} ${h - 15.5}h22" stroke="#fff" stroke-width="1.3"/><text x="${x}" y="${h - 2.5}" text-anchor="middle" class="ax">${b}</text>`;
  s += '</g>' + (art === 'ab' && q ? bruch(r - 61, 1, 'R³') + `<text x="${r - 36.5}" y="${h - 11}" text-anchor="middle" class="ax">in</text>` + bruch(r - 12, 1, 'm³') : `<text x="${r}" y="${h - (art === 'ab' ? 11 : 4)}" text-anchor="end" class="ax">${A.x[i]}</text>`) + `<text x="${l + 7}" y="${o - 5}" class="ax">${art === 'sch' ? A.y[i] : A.y}</text>`;
  const n = new Set(punkte.map(p => p[0])).size;
  if (n > 1) { let p = ''; const N = 60; if (art === 'ab') { const k = P.ursprung(punkte.map(([R, y]) => [1 / R ** 3, y])); for (let j = 0; j <= N; j++) { const v = m < 1 ? 1.05 + (2.68 - 1.05) * j / N : A.zu(max(1e-5, .78 * j / N)), y = k / v ** 3; if (y > A.ym) continue; p += (p ? 'L' : 'M') + (q && m === 1 ? l + (r - l) * lage(.78 * j / N, 1) : X(v)).toFixed(1) + ' ' + Y(y).toFixed(1); } }
    else { const [k, b] = P.gerade(punkte.map(([x, y]) => [x * x, y * y]));
      if (vergl && m === 1) for (const [f, x, y, a, t] of [[2, 126, 770, 'start', 'schwächer gedreht'], [.5, 352, 205, 'end', 'kräftiger gedreht']]) { const X1 = v => l + (r - l) * lage(v, 1), Y1 = v => u - (u - o) * v / A.ym[1], e = min(350, (A.ym[1] / f - b) / k); s += `<path d="M${l} ${Y1(f * b).toFixed(1)}L${X1(e).toFixed(1)} ${Y1(f * (k * e + b)).toFixed(1)}" stroke="#9fb4ea" stroke-width="2" stroke-dasharray="5 5"/><text x="${X1(x).toFixed(1)}" y="${(Y1(y) + 5).toFixed(1)}" text-anchor="${a}">${w < 300 ? t.split(' ')[0] : t}</text>`; }      // so läge die Gerade, wenn die Erde den Magneten halb oder doppelt so kräftig drehte
      for (let j = 0; j <= N; j++) { const v = 18.7 * j / N, y = sqrt(max(0, k * v * v + b)); p += (p ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(y).toFixed(1); } }
    s += `<path d="${p}" fill="none" stroke="${F}" stroke-width="2.4"/>`; }
  const klein = (x, y, a, b) => `<text class="ax" x="${x}" y="${y - 4}" text-anchor="middle" style="font-size:12px">${a}</text><path d="M${x - 9} ${y - 1}h18" stroke="#fff" stroke-width="1.2"/><text class="ax" x="${x}" y="${y + 10}" text-anchor="middle" style="font-size:12px">${b}</text>`;
  if (dreieck) { const D = steigung(art, punkte), [a, b] = DREIECK[art], x = v => (l + (r - l) * lage(v, 1)), y = v => u - (u - o) * (D.k * v + D.c) / (art === 'sch' ? A.ym[1] : A.ym), x1 = x(a), x2 = x(b), y1 = y(a), y2 = y(b);
    s += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}H${x2.toFixed(1)}V${y2.toFixed(1)}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>` +
      `<text class="ax" x="${((x1 + x2) / 2 - (art === 'ab' ? 12 : 0)).toFixed(1)}" y="${(y1 + (art === 'ab' ? 22 : 17)).toFixed(1)}" text-anchor="middle">${art === 'ab' ? '0,4' : '200\u00a0cm²'}</text>` + (art === 'ab' ? klein(+((x1 + x2) / 2 + 11).toFixed(1), +(y1 + 18).toFixed(1), 1, 'm³') : '') + (art === 'ab' ? `<text class="ax" x="${(x2 + 6).toFixed(1)}" y="${((y1 + y2) / 2 + 5).toFixed(1)}">${zahl(D.dy, 3)}°</text>` : `<text class="ax" x="${(x2 + 6).toFixed(1)}" y="${((y1 + y2) / 2 + 12).toFixed(1)}">${zahl(D.dy, 0)}</text><text class="ax" x="${(x2 + 6).toFixed(1)}" y="${((y1 + y2) / 2 + 27).toFixed(1)}">s²</text>`); }
  if (eins && m === 1) { const k = P.ursprung(punkte.map(([R, y]) => [1 / R ** 3, y])), x = v => l + (r - l) * lage(v, 1);      // Gerade bis 1 m Abstand verlängert
    s += `<path d="M${x(.8).toFixed(1)} ${Y(.8 * k).toFixed(1)}L${x(1).toFixed(1)} ${Y(k).toFixed(1)}" stroke="${F}" stroke-width="2.4" stroke-dasharray="5 5"/><path d="M${x(1).toFixed(1)} ${(Y(k) - 6).toFixed(1)}l6 6l-6 6l-6 -6z" fill="${F}"/><text class="ax" x="${(x(1) - 11).toFixed(1)}" y="${(Y(k) + 5).toFixed(1)}" text-anchor="end" style="paint-order:stroke;stroke:#0d1a3a;stroke-width:5px">in 1\u00a0m: ${eins}°</text>`; }
  if (gauss) for (const [R, y] of GAUSS) s += `<circle cx="${X(R).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="7" fill="none" stroke="${FARBE.gauss}" stroke-width="1.8"/>`;
  for (const [x, y] of punkte) s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" fill="${FARBE.punkt}" stroke="#0d1a3a" stroke-width="1.5"/>`;
  if (neu) s += `<circle cx="${X(neu[0]).toFixed(1)}" cy="${Y(neu[1]).toFixed(1)}" r="9.5" fill="none" stroke="#fff" stroke-width="2"/>`;
  return s + '</svg>';
}
