// Kleine Bilder im Bedienfeld (Canvas 2D): Spannung entlang des Turms und Voltas Arm.
import { FARBE } from './buehne.js';
const { min, max, abs, sin, random, PI } = Math;
export function flaeche(c) { const r = c.getBoundingClientRect(), d = min(2, devicePixelRatio || 1), w = r.width, h = r.height; if (!w || !h) return null; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g, w, h }; }
const komma = x => String(x).replace('.', ',');
// Spannung über der Höhe im Turm. Gezeichnet wird nur, wo die Messspitze schon war.
export function verlauf(c, { u, war, i, gut, falsch }) {
  const f = flaeche(c); if (!f || !u.length) return; const { g, w, h } = f, L = 40, R = w - 14, O = 16, U = h - 20, z = u.map(x => x ?? 0), hi = max(1, ...z), lo = min(0, ...z), n = max(1, u.length - 1), X = k => L + (R - L) * k / n, Y = v => U - (U - O) * (v - lo) / (hi - lo);
  g.font = '600 14px "Barlow Condensed",sans-serif'; g.textBaseline = 'middle'; g.strokeStyle = '#33478a'; g.lineWidth = 1; const schritt = [1, 2, 3, 6, 9, 10, 20].find(s => (hi - lo) / s <= (h < 85 ? 2.2 : 3.2)) || 20;
  g.textAlign = 'right'; for (let v = Math.ceil(lo / schritt) * schritt; v <= hi + .01; v += schritt) { g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(R, Y(v)); g.stroke(); g.fillStyle = FARBE.zahl; g.fillText(`${komma(v)} V`, L - 6, Y(v)); }
  g.textAlign = 'left'; g.fillText('unten', L, h - 8); g.textAlign = 'right'; g.fillText('oben', R, h - 8);
  if (falsch) { g.fillStyle = '#ff8d7a22'; g.fillRect(X(falsch[0]), O - 6, X(falsch[1]) - X(falsch[0]), U - O + 6); }
  g.strokeStyle = gut ? FARBE.gut : FARBE.kraft; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath(); let auf = false; for (let k = 0; k < u.length; k++) { if (!war[k]) { auf = false; continue; } if (!auf) g.moveTo(X(k), Y(z[k])); else g.lineTo(X(k), Y(z[k])); auf = true; } g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(X(i), Y(z[i]), 5.5, 0, 2 * PI); g.fill();
}
// Voltas Arm: links die Hand in der Schale, rechts die Schulter. k: wie weit der Schlag reicht (0 bis 5), t: 0 bis 1 Ablauf
const WEITE = [0, .13, .24, .40, .64, .93];
export function arm(c, { k, t }) {
  const f = flaeche(c); if (!f) return; const { g, w, h } = f, B = min(w, 460), x0 = (w - B) / 2, p = (a, b) => [x0 + a * B, b * h], linie = [p(.10, .72), p(.13, .60), p(.20, .43), p(.28, .36), p(.40, .37), p(.64, .47), p(.80, .36), p(.95, .27)], breit = [.05, .06, .115, .20, .15, .23, .28, .34].map(b => b * h);
  g.lineCap = g.lineJoin = 'round'; const form = (dazu, farbe) => { g.strokeStyle = g.fillStyle = farbe;
    for (const [a, b, d, e] of [[.215, .36, .125, .78], [.21, .42, .098, .77], [.215, .47, .15, .80]]) { g.lineWidth = .085 * h + dazu; g.beginPath(); g.moveTo(...p(a, b)); g.quadraticCurveTo(...p(d + .012, b + .04), ...p(d, e)); g.stroke(); } g.lineWidth = .085 * h + dazu; g.beginPath(); g.moveTo(...p(.27, .47)); g.quadraticCurveTo(...p(.215, .60), ...p(.19, .72)); g.stroke();
    const oben = [], unten = []; for (let i = 2; i < linie.length; i++) { const [x, y] = linie[i], q = breit[i] / 2 + dazu / 2; oben.push([x, y - q]); unten.unshift([x, y + q]); } g.beginPath(); g.moveTo(...oben[0]); const zug = a => { for (let i = 1; i < a.length; i++) { const [x1, y1] = a[i - 1], [x2, y2] = a[i], m = (x1 + x2) / 2; g.bezierCurveTo(m, y1, m, y2, x2, y2); } }; zug(oben); g.lineTo(...unten[0]); zug(unten); g.quadraticCurveTo(linie[2][0] - .03 * B, linie[2][1], ...oben[0]); g.fill(); };
  form(3, FARBE.kante); form(0, '#24366f');
  g.fillStyle = '#0b1534'; g.strokeStyle = '#e9e0cf'; g.lineWidth = 2.4; g.fillStyle = '#7fa6b866'; g.beginPath(); g.moveTo(...p(.045, .69)); g.quadraticCurveTo(...p(.06, .97), ...p(.125, .97)); g.quadraticCurveTo(...p(.195, .97), ...p(.21, .69)); g.closePath(); g.fill(); g.beginPath(); g.moveTo(...p(.035, .62)); g.quadraticCurveTo(...p(.055, .97), ...p(.125, .97)); g.quadraticCurveTo(...p(.2, .97), ...p(.22, .62)); g.stroke();
  const ziel = WEITE[k], bis = ziel * min(1, t * 3.5), hell = k ? max(.42, 1 - max(0, t - .35) * 1.2) : 0;
  if (k) for (const [d, a] of [[9, .22], [4.5, .5], [2, 1]]) { g.globalAlpha = a * hell; g.strokeStyle = d === 2 ? '#fff' : FARBE.kraft; g.lineWidth = d; g.beginPath(); for (let s = 0; s <= 60; s++) { const a = .115 + (max(.13, bis) - .115) * s / 60, j = linie.findIndex(q => q[0] >= x0 + a * B), i = max(1, j < 0 ? linie.length - 1 : j), [x1, y1] = linie[i - 1], [x2, y2] = linie[i], q = (x0 + a * B - x1) / (x2 - x1), zack = t < .75 ? (random() - .5) * 7 : 3 * sin(s * 2.4); const X = x0 + a * B, Y = y1 + (y2 - y1) * q + zack; s ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } g.globalAlpha = 1;
  g.font = '600 15px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; [['Finger', .275, 1], ['Handgelenk', .445, 3], ['Ellbogen', .665, 4], ['Schulter', .90, 5]].forEach(([n, a, s]) => { g.fillStyle = k >= s && t > .25 ? FARBE.kraft : FARBE.zahl; g.fillText(n, x0 + a * B, h * .87); });
}
