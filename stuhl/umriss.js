// Umrisse von Sitz und Lehne, nur Rechnung. Eine Grundform (eckig bis rund, oben und unten verschieden breit), die man an 16 Punkten rundum frei verziehen kann. Maße in Dezimetern.
const { sin, cos, abs, sign, min, max, PI, hypot, floor } = Math;
export const K = 16, HINTEN = .35;
export const leer = () => Array.from({ length: K }, () => [0, 0]);
const cat = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
// eo/eu Exponent oben/unten (2 rund, 9 eckig), vo/vu Breite oben/unten, v Verschiebungen als Anteil von B und H. Beginnt unten in der Mitte und läuft gegen den Uhrzeiger.
export function linie({ eo, eu, vo = 1, vu = 1, v, B, H, y0 = 0 }, N = 128) {
  const p = [], F = 720; for (let i = 0; i <= F; i++) { const w = -PI / 2 + i / F * 2 * PI, C = i % (F / 2) ? cos(w) : 0, S = sin(w), q = 2 / (eu + (eo - eu) * (.5 + .5 * S)), y = .5 + .5 * sign(S) * abs(S) ** q; p.push([sign(C) * abs(C) ** q * (vu + (vo - vu) * y) * B, y * H]); }
  const s = [0]; for (let i = 1; i <= F; i++) s.push(s[i - 1] + hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const r = []; let j = 1;
  for (let i = 0; i < N; i++) { const z = s[F] * i / N; while (s[j] < z) j++; const f = (z - s[j - 1]) / (s[j] - s[j - 1] || 1); r.push([p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f]); }
  if (v) r.forEach((a, i) => { const u = i / N * K, k = floor(u), f = u - k, g = n => v[(n + K) % K]; for (const n of [0, 1]) a[n] += cat(g(k - 1)[n], g(k)[n], g(k + 1)[n], g(k + 2)[n], f) * (n ? H : B); });
  for (const a of r) a[1] += y0; return r;
}
export const drin = ([x, y], P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
export const abstand = ([x, y], P) => { let m = 9e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], dx = P[j][0] - a, dy = P[j][1] - b, t = min(1, max(0, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1))), u = x - a - t * dx, v = y - b - t * dy, d = u * u + v * v; if (d < m) m = d; } return m ** .5; };
// Kreuzt sich die Linie selbst? Dann ist die Form nicht baubar.
export function kreuzt(P) { const n = P.length, o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (!i && j === n - 1) continue; const a = P[i], b = P[i + 1], c = P[j], d = P[(j + 1) % n]; if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return true; } return false; }
// Wo schneidet die Gerade (Achse n = w) die Linie? Liefert kleinste und größte Stelle
export function quer(P, w, n = 1) { let a = 9e9, b = -9e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const p = P[i], q = P[j]; if (p[n] > w !== q[n] > w) { const x = p[1 - n] + (q[1 - n] - p[1 - n]) * (w - p[n]) / (q[n] - p[n]); a = min(a, x); b = max(b, x); } } return a > b ? null : [a, b]; }
// Streifen zwischen a und b (Achse n) aus der Fläche schneiden
export function streifen(P, a, b, n = 1) {
  const halb = (P, w, s) => { const r = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], ip = (p[n] - w) * s >= 0, iq = (q[n] - w) * s >= 0; if (ip) r.push(p); if (ip !== iq) { const f = (w - p[n]) / (q[n] - p[n]); const x = [0, 0]; x[n] = w; x[1 - n] = p[1 - n] + (q[1 - n] - p[1 - n]) * f; r.push(x); } } return r; };
  return sauber(halb(halb(P, a, 1), b, -1));
}
// doppelte Punkte weg, lange Kanten teilen, Ecken etwas runden
export function sauber(P, L = .16) {
  const q = P.filter((p, i) => { const v = P[(i + P.length - 1) % P.length]; return hypot(p[0] - v[0], p[1] - v[1]) > .012; }), r = []; if (q.length < 3) return [];
  for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], v = q[(i + q.length - 1) % q.length], l1 = hypot(a[0] - v[0], a[1] - v[1]), l2 = hypot(b[0] - a[0], b[1] - a[1]), w = ((a[0] - v[0]) * (b[0] - a[0]) + (a[1] - v[1]) * (b[1] - a[1])) / l1 / l2; if (w < .8) { const d = min(.05, l1 * .4, l2 * .4), p = [a[0] + (v[0] - a[0]) * d / l1, a[1] + (v[1] - a[1]) * d / l1], s = [a[0] + (b[0] - a[0]) * d / l2, a[1] + (b[1] - a[1]) * d / l2]; for (const t of [0, .33, .67, 1]) r.push([(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * a[0] + t * t * s[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * a[1] + t * t * s[1]]); } else r.push(a); }
  const o = []; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], n = max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / L)); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o;
}
// gleichmäßig teilen und alle Ecken weich ziehen, damit ein Kissen sich nicht faltet
export function weich(P, n = 24, N = 120) { const q = [...P, P[0]], s = [0]; for (let i = 1; i < q.length; i++) s.push(s[i - 1] + hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); let r = [], j = 1; for (let i = 0; i < N; i++) { const z = s.at(-1) * i / N; while (s[j] < z) j++; const f = (z - s[j - 1]) / (s[j] - s[j - 1] || 1); r.push([q[j - 1][0] + (q[j][0] - q[j - 1][0]) * f, q[j - 1][1] + (q[j][1] - q[j - 1][1]) * f]); } for (let k = 0; k < n; k++) r = r.map((p, i) => { const a = r[(i + N - 1) % N], b = r[(i + 1) % N]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; }); return r; }
export const flaeche = P => { let s = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) s += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return s / 2; };

// ---------- Umrisse des Stuhls ----------
export const ecke = r => 2 + 7 * (1 - r) ** 2;                                  // 2 Ellipse, 9 fast Rechteck
// Sitz von oben: [quer, nach vorn]. Das Brett reicht HINTEN hinter die Lehnenlinie, dort stecken die Stäbe der Lehne, ohne dass man an sie stößt
export const sitzrand = (c, N) => linie({ eo: ecke(c.rund), eu: ecke(c.rund), vo: 1, vu: c.bh ?? 1, v: c.sv, B: c.b / 20, H: c.t / 10 + HINTEN, y0: -HINTEN }, N);
export const lehnmass = c => { const o = c.lh / 10, unten = c.spalt == null ? min(.9, o * .25) : min(c.spalt / 10, o - .6); const B = c.b / 20 * .9 * (c.lb ?? 1); return { o, unten, B, hohl: (c.hohl ?? .34) * min(1, B / 1.98) }; };      // schmale Lehnen sind flacher gewölbt
// Lehne von vorn: [quer, hoch über dem Sitz]
export const lehnrand = (c, N) => { const F = lehnmass(c), e = 2 + 5.6 * (1 - (c.lr ?? c.rund)) ** 1.4; return linie({ eo: e, eu: e, vo: c.lo ?? 1, vu: c.lu ?? 1, v: c.lv, B: F.B, H: F.o - F.unten, y0: F.unten }, N); };
// Ausschnitte in der Lehne, jeder mit Abstand zum Rand
export const LOECHER = ['ohne', 'griff', 'kreis', 'herz', 'stern', 'schlitze', 'punkte', 'rauten'];
export function loecher(c, rand = lehnrand(c)) {
  if (!c.loch || c.loch === 'ohne') return []; const F = lehnmass(c), h = F.o - F.unten, g = c.lg ?? 1, mx = (c.lox || 0) * F.B, my = F.unten + h * ((c.loch === 'griff' ? .82 : .55) + (c.loy || 0)), l = [], n = max(2, c.anz || 5);
  const kr = (x, y, f, N = 40) => l.push(Array.from({ length: N }, (_, i) => { const w = -i / N * 2 * PI, [a, b] = f(w); return [x + a, y + b]; })), steg = (x, y, a, b) => kr(x, y, w => [sign(cos(w)) * max(0, a - min(a, b)) + cos(w) * min(a, b), sign(sin(w)) * max(0, b - min(a, b)) + sin(w) * min(a, b)], 44);
  if (c.loch === 'griff') steg(mx, my, .62 * g, .15 * g ** .5); if (c.loch === 'kreis') kr(mx, my, w => [cos(w) * .62 * g, sin(w) * .62 * g], 56);
  if (c.loch === 'herz') kr(mx, my, w => [.047 * g * 16 * sin(w) ** 3, .047 * g * (13 * cos(w) - 5 * cos(2 * w) - 2 * cos(3 * w) - cos(4 * w))], 72); if (c.loch === 'stern') { const e = Array.from({ length: 10 }, (_, i) => { const w = PI / 2 - i * PI / 5, r = (i & 1 ? .36 : .78) * g; return [mx + cos(w) * r, my + sin(w) * r]; }); l.push(sauber(e, .1)); }
  if (c.loch === 'schlitze') for (let i = 0; i < n; i++) steg(mx + (i - (n - 1) / 2) * F.B * 1.5 / n, my, .085 * g ** .5, h * .27 * g); if (c.loch === 'punkte') for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) kr(mx + (x + (y & 1) / 2) * .46, my + y * .4, w => [cos(w) * .12 * g, sin(w) * .12 * g], 18);
  if (c.loch === 'rauten') for (let y = -2; y <= 2; y++) for (let x = -3; x <= 3; x++) kr(mx + (x + (y & 1) / 2) * .78, my + y * .62, w => { const r = .25 * g / (abs(cos(w)) ** 1.1 + abs(sin(w)) ** 1.1) ** (1 / 1.1); return [cos(w) * r, sin(w) * r * 1.5]; }, 36);
  const ok = []; for (const q of l) { const P = flaeche(q) > 0 ? q.reverse() : q; if (P.every(p => drin(p, rand) && abstand(p, rand) > .17) && ok.every(o => P.every(p => !drin(p, o) && abstand(p, o) > .1))) ok.push(P); } return ok;
}
