// Die Tasse in Zahlen: Umriss, Wand, Henkel, Inhalt, Gewicht, Kippen, Abkühlen, Finger. Nur Rechnung, kein Bild. Längen in Zentimetern, der Tisch ist y = 0, der Henkel zeigt nach +x.
const { sin, cos, abs, min, max, PI, hypot, sqrt, exp, atan2, floor } = Math;
export const klemme = (x, a, b) => min(b, max(a, x)), sanft = (a, b, x) => { x = klemme((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
export const N = 8;                                                             // so viele Punkte hat der Umriss
const cat = (P, t) => { const n = P.length - 1, x = klemme(t, 0, 1) * n, i = min(n - 1, floor(x)), f = x - i, a = P[i - 1] ?? 2 * P[i] - P[i + 1], b = P[i], c = P[i + 1], d = P[i + 2] ?? 2 * P[i + 1] - P[i]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3); };
export const GRUND = { p: [.84, .95, .98, .99, 1, 1, 1, 1], h: 9.4, b: 8.2, o: 1, u: 1, m: 0, q: 'rund', qn: 8, qt: .5, drall: 0, rl: 0, rn: 7, w: 3.6, bd: 6, li: .4, fuss: 'ring', fh: 2.5, fb: .82,
  henkel: 'ohr', hp: null, ha: .84, hu: .24, hw: 3.3, hd: 10, hb: 15, hk: .55, teller: 'ohne', tb: 14.5, deckel: 0,
  ton: 'steinzeug', ga: '#2f6b8f', gi: '#efe9dc', gh: '#2f6b8f', gt: '#efe9dc', th: 0, tl: .4, gu: .6, gm: .8, rk: 'ohne', muster: 'ohne', mf: '#f4f1ea', mg: 1, mz: 'ganz', drink: 'tee' };
export const WEITE = { h: [4.5, 16], b: [5, 14], o: [.6, 1.45], u: [.55, 1.4], m: [-.25, .45], qn: [3, 24], qt: [0, 1], drall: [-1, 1], rl: [0, 1], rn: [2, 16], w: [1.8, 9], bd: [3, 18], li: [0, 1], fh: [1, 45], fb: [.45, 1.1], ha: [.5, .96], hu: [.04, .6], hw: [1.2, 6], hd: [5, 18], hb: [6, 30], hk: [0, 1], tb: [11, 20], th: [0, 1], tl: [0, 1], gu: [0, 5], gm: [0, 1], mg: [.5, 2] };
export const TON = { porzellan: ['Porzellan', '#f3efe6', 2.4], steinzeug: ['Steinzeug', '#a98e6d', 2.25], rot: ['roter Ton', '#b4603a', 2.0], schwarz: ['schwarzer Ton', '#3b3532', 2.1] };
export const sockel = c => c.fuss === 'flach' ? 0 : c.fuss === 'kugeln' ? .9 : c.fh / 10;
// Halbmesser außen, rund gedacht, u von 0 (unten) bis 1 (Rand)
export function radius(c, u) { const s = u * u, t = (1 - u) ** 2; return max(1.1, c.b / 2 * cat(c.p, u) * (1 + (c.o - 1) * s) * (1 + (c.u - 1) * t) * (1 + c.m * sin(PI * u) ** 1.5) + (c.rl ? .07 * c.rl * cos(2 * PI * c.rn * u) * sanft(1, .93, u) * sanft(0, .06, u) : 0)); }
// Querschnitt: Faktor auf den Halbmesser, w ist der Winkel um die Achse
export function quer(c, w, u, grob = false) {
  if (c.q === 'rund') return 1; const t = c.qt, n = Math.round(c.qn), d = w + c.drall * 1.6 * u;
  if (c.q === 'oval') { const k = 1 - .38 * t; return 1 / sqrt(cos(w) ** 2 + (sin(w) / k) ** 2); }
  if (c.q === 'eckig') { const e = 2 + 7 * t ** 1.5; return (abs(cos(d)) ** e + abs(sin(d)) ** e) ** (-1 / e) * (1 - .1 * t); }
  if (c.q === 'flach') { const s = 2 * PI / n, a = ((d % s) + s * 1.5) % s - s / 2, h = cos(PI / n) / cos(a), e = 22; return mix(1, -Math.log(exp(-e * 1) + exp(-e * h)) / e + .03, t); }
  const f = sanft(1, .9, u) * sanft(0, .05, u); if (c.q === 'bluete') return 1 - .16 * t * (1 - abs(cos(n * d / 2)) ** .75) * (grob ? 1 : mix(.55, 1, u));
  return grob ? 1 - .07 * t : 1 - .07 * t * (1 - sqrt(max(0, 1 - (((d / (2 * PI) * n % 1) + 1) % 1 * 2 - 1) ** 2))) * f;      // Riefen
}
const fein = c => c.q === 'riefen';
export const aussen = (c, w, u) => radius(c, u) * quer(c, w, u);
const steil = (c, u) => { const H = c.h - sockel(c), d = .01; return (radius(c, min(1, u + d)) - radius(c, max(0, u - d))) / ((min(1, u + d) - max(0, u - d)) * H); };
// innen: Wandstärke senkrecht zur Wand gemessen, unten rund in den Boden
export function innenR(c, u) { const H = c.h - sockel(c), y = u * H, yb = c.bd / 10, rc = min(1.5, c.b * .16); let r = radius(c, u) - c.w / 10 * sqrt(1 + min(4, steil(c, u) ** 2)) - (c.rl ? .07 * c.rl : 0) * sanft(1, .93, u); if (y < yb + rc) r -= rc * (1 - sqrt(max(0, 1 - ((yb + rc - y) / rc) ** 2))); return max(.3, r); }
export const innen = (c, w, u) => innenR(c, u) * (fein(c) ? 1 - .07 * c.qt : quer(c, w, u));
export const bodenU = c => c.bd / 10 / (c.h - sockel(c)), hoeheY = (c, u) => sockel(c) + u * (c.h - sockel(c)), uVon = (c, y) => (y - sockel(c)) / (c.h - sockel(c));
const flaecheQ = (c, u, f = innen) => { let s = 0; const n = 48; for (let i = 0; i < n; i++) s += f(c, i / n * 2 * PI, u) ** 2; return s / n * PI; };
// Der Henkel als Linie in der Ebene z = 0, fünf Stellgrößen je Bauart: [nach außen 0..1, Höhe 1 oben .. 0 unten]
export const HENKEL = { ohr: [[.72, 1.02], [1, .7], [.78, .3]], ring: [[.8, 1.08], [1.02, .5], [.8, -.08]], eckig: [[.98, 1.0], [1.0, .5], [.98, 0]], schwung: [[.66, 1.24], [1.02, .82], [.5, .2]], haken: [[.72, 1.04], [1, .74], [.9, .3]], winkel: [[.6, 1.12], [1.05, .96], [.56, .4]] };
export function henkel(c, n = 60, s = 1) {
  if (c.henkel === 'ohne') return []; const R = y => { const u = uVon(c, y); return u < 0 ? c.fuss === 'flach' ? 0 : radius(c, 0) * c.fb : aussen(c, s > 0 ? 0 : PI, klemme(u, 0, 1)); }, yo = hoeheY(c, max(c.ha, c.hu + .22)), yu = hoeheY(c, min(c.hu, c.ha - .22)), H = yo - yu, d = c.hd / 20, tief = c.w / 10 * .55, P = (c.hp || HENKEL[c.henkel === 'zwei' ? 'ohr' : c.henkel]).map(([a, b]) => { const y = yu + b * H; return [mix(R(yu), R(yo), klemme(b, 0, 1)) + a * c.hw, max(d + .15, y)]; });
  const auf = c.henkel === 'haken', A = [R(yo) - tief, yo], E = [R(yu) - tief, yu], ecke = c.henkel === 'eckig', K = auf ? [A, ...P] : [A, ...P, E]; let Q = [];
  if (ecke) { const r = min(.9, c.hw * .35, H * .3), L = K.length; for (let i = 0; i < L - 1; i++) { const a = K[i], b = K[i + 1], m = i && i < L - 1 ? r : 0, l = hypot(b[0] - a[0], b[1] - a[1]), t0 = i === 0 || i === 2 ? 0 : min(.45, r / l), t1 = i + 1 === L - 1 || i + 1 === 2 ? 1 : 1 - min(.45, r / l); for (let j = 0; j <= 8; j++) { const t = mix(t0, t1, j / 8); Q.push([mix(a[0], b[0], t), mix(a[1], b[1], t)]); } if ((i === 0 || i === 2) && K[i + 2]) { const e = K[i + 2], p = Q.at(-1), l2 = hypot(e[0] - b[0], e[1] - b[1]), t2 = min(.45, r / l2), q = [mix(b[0], e[0], t2), mix(b[1], e[1], t2)]; for (let j = 1; j < 8; j++) { const t = j / 8; Q.push([(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * b[0] + t * t * q[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * b[1] + t * t * q[1]]); } } void m; } }
  else { const L = K.length, g = i => K[klemme(i, 0, L - 1)], vor = [A[0] - (P[0][0] - A[0]) * .6, A[1] - (P[0][1] - A[1]) * .2], nach = auf ? [2 * P.at(-1)[0] - P.at(-2)[0], 2 * P.at(-1)[1] - P.at(-2)[1]] : [E[0] - (P.at(-1)[0] - E[0]) * .6, E[1]]; for (let i = 0; i < L - 1; i++) for (let j = 0; j < 14; j++) { const a = i ? g(i - 1) : vor, b = g(i), e = g(i + 1), f = i + 2 < L ? g(i + 2) : nach, t = j / 14, k = m => .5 * (2 * b[m] + (e[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * e[m] - f[m]) * t * t + (3 * b[m] - a[m] - 3 * e[m] + f[m]) * t ** 3); Q.push([k(0), k(1)]); } Q.push(K.at(-1)); }
  // gleichmäßig verteilen, dann nirgends in den Bauch der Tasse geraten
  const l = [0]; for (let i = 1; i < Q.length; i++) l.push(l[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const O = []; for (let i = 0, j = 1; i <= n; i++) { const z = i / n * l.at(-1); while (j < Q.length - 1 && l[j] < z) j++; const t = (z - l[j - 1]) / (l[j] - l[j - 1] || 1); O.push([mix(Q[j - 1][0], Q[j][0], t), mix(Q[j - 1][1], Q[j][1], t)]); }
  return O.map(([x, y], i) => { const t = i / n, rampe = min(sanft(0, .2, t), auf ? 1 : sanft(0, .2, 1 - t)); y = max(y, d + .12); return [max(x, mix(x, R(y) + d + .12, rampe)), y]; });
}
// Wie viele Finger passen durch den Henkel? Ein Finger ist 1,7 cm dick
export const FINGER = .85;
// Wand beim Henkel, auch ein Stück seitlich davon (Riefen, Blüte)
const wand = (c, u) => c.q === 'rund' ? aussen(c, 0, u) : max(...[-.16, -.08, 0, .08, .16].map(a => aussen(c, a, u) * cos(a)));
export function finger(c) {
  const Q = henkel(c), l = []; if (!Q.length) return l; const d = c.hd / 20, r = FINGER, oben = max(...Q.map(q => q[1])), R = []; for (let i = 0; i <= 40; i++) R.push([wand(c, i / 40), hoeheY(c, i / 40)]);
  const frei = (x, y) => Q.every(q => hypot(q[0] - x, q[1] - y) > d + r + .02) && R.every(q => hypot(q[0] - x, q[1] - y) > r + .05) && x - r > wand(c, klemme(uVon(c, y), 0, 1)), aus = y => { let m = -9; for (let i = 1; i < Q.length; i++) { const a = Q[i - 1], b = Q[i]; if ((a[1] - y) * (b[1] - y) <= 0) m = max(m, mix(a[0], b[0], (y - a[1]) / (b[1] - a[1] || 1))); } return m; };
  for (let y = oben; y > r * .7; y -= .04) { const x1 = aus(y); if (x1 < 0) continue; for (let g = 0; g < .5; g += .06) { const x = x1 - d - r - .04 - g; if (frei(x, y)) { l.push({ x, y, bar: x1 }); y -= 2 * r + .02; break; } } if (l.length > 3) break; } return l;
}
// Inhalt bis einen Zentimeter unter den Rand
export function inhalt(c, yf = fuellY(c)) { const a = bodenU(c), b = uVon(c, yf), H = c.h - sockel(c), n = 40; let v = 0; for (let i = 0; i < n; i++) v += flaecheQ(c, mix(a, b, (i + .5) / n)) * (b - a) / n * H; return max(0, v); }
export const fuellY = c => c.h - max(.7, min(1.1, c.h * .1));
// Masse des Tons und Höhe des Schwerpunkts, dazu der Henkel
export function masse(c) {
  const H = c.h - sockel(c), s = sockel(c), ro = TON[c.ton][2], a = bodenU(c), n = 40; let m = 0, my = 0; for (let i = 0; i < n; i++) { const u = (i + .5) / n, A = flaecheQ(c, u, aussen) - (u > a ? flaecheQ(c, u) : 0), q = A * H / n * ro; m += q; my += q * (s + u * H); }
  if (c.fuss === 'kugeln') { m += 3 * 4; my += 12 * .5; } else if (s) { const r = radius(c, 0) * c.fb, q = PI * (r * r - max(0, r - .55) ** 2) * s * ro * (s > 1 ? 1.6 : 1); m += q; my += q * s / 2; }
  const Q = henkel(c); let L = 0, hx = 0, hy = 0; for (let i = 1; i < Q.length; i++) { const l = hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); L += l; hx += l * Q[i][0]; hy += l * Q[i][1]; } const mh = L * PI / 4 * c.hd * c.hb / 100 * ro; let mx = 0; if (L) { const z = c.henkel === 'zwei' ? 2 : 1; m += mh * z; my += mh * hy / L * z; if (z === 1) mx = mh * hx / L; } return { m, y: my / m, x: mx / m };
}
export const standR = c => c.fuss === 'flach' ? radius(c, 0) * .93 * quer(c, PI / 2, 0, true) : c.fuss === 'kugeln' ? radius(c, 0) * c.fb * .5 : radius(c, 0) * c.fb;
// Kippwinkel der vollen Tasse, zur Seite gegenüber vom Henkel
export function kippen(c, voll = 1) { const t = masse(c), v = voll ? inhalt(c) : 0, a = bodenU(c), b = uVon(c, fuellY(c)), yv = hoeheY(c, (a + b) / 2 + .02), M = t.m + v, y = (t.m * t.y + v * yv) / M, x = t.m * t.x / M; return { winkel: atan2(standR(c) + x, y) * 180 / PI, y, x, M, leer: t.m, v }; }
// Umfallen zur Seite gegenüber vom Henkel: Die Tasse rollt auf ihrem Umriss ab, bis auch der Rand (oder der zweite Henkel) aufliegt. Ergebnis: Weg der Bodenmitte [Winkel, x, y], auf dem Brett oder auf der Untertasse
export function falle(c) {
  const R = standR(c), h = c.teller === 'ohne' ? 0 : .75, rt = c.tb / 2, P = [[-R, 0, 0]]; for (let i = 0; i <= 40; i++) P.push([-aussen(c, PI, i / 40), hoeheY(c, i / 40), i > 38 ? 1 : 0]); if (c.henkel === 'zwei') for (const q of henkel(c, 40, -1)) P.push([-abs(q[0]) - c.hd / 20, q[1], 2]);
  const s = X => !h ? 0 : X < -rt ? -h : (c.teller === 'tief' ? 1.9 : 1.15) * max(0, (-X - R) / (rt - R)) ** 1.7, W = [[0, 0, 0]]; let x = 0, y = 0, k = P[0];
  for (let a = .02; a < 2; a += .02) { const X = k[0] * cos(a - .02) - k[1] * sin(a - .02) + x, Y = k[0] * sin(a - .02) + k[1] * cos(a - .02) + y; x = X - (k[0] * cos(a) - k[1] * sin(a)); y = Y - (k[0] * sin(a) + k[1] * cos(a)); let m = 99; for (const p of P) { const px = p[0] * cos(a) - p[1] * sin(a) + x, q = p[0] * sin(a) + p[1] * cos(a) + y - s(px); if (q < m - 1e-4) { m = q; k = p; } } y -= m; W.push([a, x, y]); if (k[2]) break; } return W;
}
// Abkühlen: Dampf und Wärme nach oben, Wärme durch die Wand. Minute für Minute, mit dem Dampfdruck des Wassers
const pd = T => .61078 * exp(17.27 * T / (T + 237.3));
export function kuehlen(c, minuten = 90) {
  const k = kippen(c), V = k.v, yf = fuellY(c), uf = uVon(c, yf), a = bodenU(c), H = c.h - sockel(c), oben = flaecheQ(c, uf) / 1e4; let seite = 0; for (let i = 0; i < 24; i++) { const u = mix(a, uf, (i + .5) / 24); seite += 2 * PI * radius(c, u) * sqrt(1 + min(9, steil(c, u) ** 2)) * (uf - a) / 24 * H / 1e4; } const boden = PI * radius(c, 0) ** 2 / 1e4, CT = 4.19 * V, CC = .85 * k.leer, U = 1 / (1 / 10.5 + c.w / 1000 / 1.5);
  let T = (CT * 92 + CC * 20) / (CT + CC); const l = [T]; for (let m = 1; m <= minuten; m++) { for (let i = 0; i < 6; i++) { const d = T - 20, P = oben * (c.deckel ? 7 * d : 12 * d + 41 * max(0, pd(T) - .5 * pd(20))) + seite * U * d + boden * 6 * d; T -= P * 10 / (CT + CC); } l.push(T); } return l;
}
export const bis = (l, T) => { const i = l.findIndex(x => x < T); return i < 0 ? l.length : i; };
export function pruefe(c) { const f = finger(c), k = kippen(c), l = kuehlen(c, 60); const gut = f.length >= 2 || f.length === 1 && (k.M < 260 || c.henkel === 'zwei') || c.henkel === 'ohne' && c.b < 9.6; return { finger: f, gut, kipp: k.winkel, y: k.y, x: k.x, steht: k.winkel > 20, ml: k.v, leer: k.leer, voll: k.M, T: l, warm: bis(l, 50) - bis(l, 65), trink: bis(l, 65), kalt: bis(l, 50) }; }
// Lässt sich das so töpfern? Wand nirgends nach innen verschwunden, Hals weit genug
export const baubar = c => { for (let i = 0; i <= 20; i++) { const u = i / 20; if (radius(c, u) < 1.25) return false; if (u > bodenU(c) + .15 && innenR(c, u) < .8) return false; } return bodenU(c) < .5 && inhalt(c) > 20; };
