// Der frei gestaltete Stuhl, nur Rechnung: alle Maße und Bauarten, Ausgangsformen, Würfeln, Standfläche, Festigkeit, Haltung der Puppe. Maße wie in rechnung.js (Zentimeter, Dicken in Millimetern), im Bild 1 = 10 cm.
import { sitze, passt, schwerpunkt, klemme, ruecken, M } from './rechnung.js';
import { leer, sitzrand, lehnrand, lehnmass, quer, drin, abstand, kreuzt, loecher, HINTEN, K } from './umriss.js';
const { sin, cos, tan, abs, min, max, PI, sqrt, hypot, atan, asin, round, random, floor } = Math, G = PI / 180;

// ---------- Was der Stuhl alles hat ----------
export const FREI = {
  h: 42, t: 39, b: 44, bh: 1, rund: .3, sd: 26, mulde: .35, kante: .4, sitzart: 'brett', pd: 50, naht: 'ohne', sanz: 7, sv: null,
  lehne: 'brett', lh: 44, l: 104, lb: 1, lo: 1, lu: 1, lr: .3, ld: 14, hohl: .34, schwung: .35, spalt: null, anz: 5, loch: 'ohne', lg: 1, lox: 0, loy: 0, lv: null,
  gestell: 'vier', d: 28, kant: 0, form: 'schlank', bp: null, drall: 0, vorn: 8, hinten: 12, seite: 7, lauf: 'gerade', bogen: .5, strebe: 'ohne', sh: .42, weite: .5, fuss: 'kreuz',
  arme: 'ohne', ah: 22, al: 34, ab: 6, aw: 0, as: 16,
  fs: 'buche', fl: 'buche', fg: 'buche', fa: 'buche', stoff: 'cord', f1: '#2f6f8f', f2: '#f0e3c8' };
export const WEITE = { h: [20, 80], t: [26, 62], b: [34, 120], bh: [.55, 1.15], rund: [0, 1], sd: [12, 80], mulde: [0, 1], kante: [0, 1], pd: [25, 130], sanz: [3, 14], lh: [16, 90], l: [90, 130], lb: [.3, 1.3], lo: [.25, 1.3], lu: [.25, 1.2], lr: [0, 1], ld: [8, 40], hohl: [0, .45], schwung: [0, 1], spalt: [0, 30], anz: [2, 13], lg: [.4, 1.8], lox: [-.6, .6], loy: [-.4, .35],
  d: [12, 70], kant: [0, 1], drall: [0, 2], vorn: [-6, 24], hinten: [-4, 26], seite: [-4, 24], bogen: [0, 1], sh: [.14, .78], weite: [0, 1], ah: [16, 29], al: [18, 48], ab: [3, 12], aw: [-.5, 1], as: [8, 30] };
// dichte in kg je Liter, fest: Biegefestigkeit in N/mm², wie in rechnung.js vorsichtig angesetzt und gerundet
export const ART = { fichte: ['Fichte', .45, 45], buche: ['Buche', .72, 92], ahorn: ['Ahorn', .63, 73], esche: ['Esche', .69, 80], eiche: ['Eiche', .71, 73], kirsche: ['Kirschbaum', .61, 72], nuss: ['Nussbaum', .64, 75], schwarz: ['schwarz gebeizt', .72, 92], stahl: ['Stahl, dunkel', 7.85, 235], chrom: ['Chrom', 7.85, 235], messing: ['Messing', 8.5, 200], kupfer: ['Kupfer', 8.9, 150] };
export const metall = a => ['stahl', 'chrom', 'messing', 'kupfer'].includes(a), art = a => ART[a] || ART.buche;      // Lack liegt auf Buche
const WAND = 1.5;

// ---------- Beine ----------
const cat = (l, u) => { const n = l.length - 1, x = klemme(u, 0, 1) * n, i = min(n - 1, floor(x)), t = x - i, g = k => l[klemme(k, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3); };
export const FORMEN = { gerade: [1, 1, 1, 1, 1, 1, 1], schlank: [.58, .66, .74, .82, .9, .96, 1], keule: [1.5, 1.3, 1.12, .98, .86, .78, .74], bauchig: [.52, .66, .95, 1.22, 1.16, .84, .7], taille: [1.2, .98, .72, .58, .68, .94, 1.2] };
export function profil(c) { const e = c.bp || FORMEN[c.form]; if (e) return u => max(.28, cat(e, u)); if (c.form === 'kugeln') return u => .5 + .62 * abs(sin(PI * (u * 6 + .5))) ** .62; if (c.form === 'ringe') return u => .72 + .5 * max(0, 1 - ((((u * 9) % 1) - .5) / .2) ** 2); return () => 1; }
export const sitzdick = c => c.sitzart === 'polster' ? c.pd / 100 + .16 : c.sitzart === 'brett' ? c.sd / 100 : max(.2, min(.5, c.sd / 100));
export const unterkante = c => c.h / 10 - sitzdick(c);
// Ecke des Sitzes in Richtung sx, sz, so weit innen, dass ein Bein mit Halbmesser r ganz unter dem Holz steht. Liefert [x, z]
export function eckplatz(c, sx, sz, r, P = sitzrand(c)) {
  const B = c.b / 20, H = c.t / 10 + HINTEN, my = c.t / 20 - HINTEN / 2; let best = null, w = -9e9; for (const p of P) { const q = sx * (p[1] - my) / H * 2 + (sz ? sz * p[0] / B : -abs(p[0]) / B * 2); if (q > w) { w = q; best = p; } } const m = [0, my], l = hypot(best[0] - m[0], best[1] - m[1]) || 1; let k = (r + .2) / l; for (let i = 0; i < 30; i++, k += .03) { const q = [best[0] + (m[0] - best[0]) * k, best[1] + (m[1] - best[1]) * k]; if (k > .9) break; if (drin(q, P) && abstand(q, P) >= r + .07) return [q[1], sz ? q[0] : 0]; } return [my, sz * .5];
}
export const mitHolz = c => ['vier', 'drei', 'kufen', 'schaukel', 'kreuz'].includes(c.gestell);
export function beinorte(c) {                                                   // oben am Sitz, unten am Boden
  const r = c.d / 200, P = sitzrand(c), y = unterkante(c), T = w => tan(w * G), l = []; if (!mitHolz(c)) return l; const ro = r * max(1, profil(c)(1));
  const e = c.gestell === 'drei' ? [[-1, -1], [-1, 1], [1, 0]] : [[-1, -1], [-1, 1], [1, -1], [1, 1]]; for (const [sx, sz] of e) { const [x, z] = eckplatz(c, sx, sz, ro, P); l.push({ sx, sz, oben: [x, y, z], unten: [x + (sx < 0 ? -T(c.hinten) : T(c.vorn)) * y, 0, z + sz * T(c.seite) * y] }); }
  if (c.gestell === 'kreuz') { const r2 = r * 1.02 + .01; for (const s of [0, 1]) { const a = l[s], b = l[2 + s], z = b.sz * min(abs(a.oben[2]), abs(b.oben[2])), ua = a.unten, ub = b.unten; l[s] = { ...a, oben: [a.oben[0], y, z - a.sz * r2], unten: [ub[0], 0, z - a.sz * r2], ve: 1 }; l[2 + s] = { ...b, oben: [b.oben[0], y, z + a.sz * r2], unten: [ua[0], 0, z + a.sz * r2] }; } } return l;
}
// Verlauf eines Beins: u 0 am Boden, 1 am Sitz. Gibt [x, y, z]
export function beinlinie(c, b) { const [x0, y0, z0] = b.unten, [x1, y1, z1] = b.oben, n = hypot(b.sx, b.sz), ax = b.sx / n, az = b.sz / n, k = c.bogen * .8; return u => { const q = c.gestell === 'kreuz' || c.lauf === 'gerade' ? 0 : c.lauf === 'aussen' ? k * sin(PI * u) : c.lauf === 'innen' ? -k * sin(PI * u) : c.lauf === 'saebel' ? k * ((1 - u) ** 2.4 - (1 - u) * .55) : k * .62 * sin(2 * PI * u); return [x0 + (x1 - x0) * u + ax * q, y0 + (y1 - y0) * u, z0 + (z1 - z0) * u + az * q]; }; }
export const halbhoch = (L, y) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; L(m)[1] < y ? a = m : b = m; } return (a + b) / 2; };
export const schaukel = c => { const s = schwerpunkt(haltung(c), sitze(haltung(c)), 6); return { x: s[0], R: 8 + 7 * (1 - c.weite) }; }, kufenhoch = (c, x) => { const s = schaukel(c), d = min(s.R * .8, abs(x - s.x)); return s.R - sqrt(s.R ** 2 - d * d); };
export const fussrund = c => c.fuss === 'scheibe' ? min(1.3 + 1.4 * c.weite, c.t / 20 + .18) : 1.5 + 1.6 * c.weite;                              // Mittelfuß: Halbmesser der Standfläche
export const blockweit = c => .72 + .45 * c.weite;
// Seitenwange: Umriss in der Ebene [vor, hoch]
export function wange(c) {
  const P = sitzrand(c), y = unterkante(c) + .06, D = c.d / 100, z = [.3, .5, .7].map(u => { const q = quer(P, c.t / 10 * u, 1); return q ? q[1] : 9; }).reduce((a, b) => min(a, b)) - .12 - D / 2, x = quer(P, z, 0) || [0, c.t / 10], x0 = x[0] + .3, x1 = x[1] - .3, T = w => tan(w * G), a = x0 - T(c.hinten) * y, b = x1 + T(c.vorn) * y, l = [], k = (c.lauf === 'gerade' ? 0 : c.lauf === 'aussen' ? 1 : -1) * c.bogen * .55, f = max(.5, (b - a) * .17), N = 14;
  for (let i = 0; i <= 6; i++) l.push([a + f * i / 6, 0]); const br = b - a - 2 * f, ho = min(y * .6, .25 + c.weite * y * .55); for (let i = 1; i < 24; i++) { const w = PI * i / 24; l.push([a + f + br * (1 - cos(w)) / 2, ho * sin(w) ** .8]); } for (let i = 0; i <= 6; i++) l.push([b - f + f * i / 6, 0]);
  for (let i = 1; i <= N; i++) { const u = i / N; l.push([b + (x1 - b) * u + k * sin(PI * u), y * u]); } for (let i = 1; i < 10; i++) l.push([x1 + (x0 - x1) * i / 10, y]); for (let i = N; i > 0; i--) { const u = i / N; l.push([a + (x0 - a) * u - k * sin(PI * u), y * u]); } return { rand: l, z, D, y, a, b, x0, x1, steil: T(c.seite) };
}
// Punkte, auf denen der Stuhl steht: [x, z]
export function stand(c) {
  const r = c.d / 200; if (c.gestell === 'vier' || c.gestell === 'drei' || c.gestell === 'kreuz') return beinorte(c).map(b => { const p = beinlinie(c, b)(0); return [p[0] + Math.sign(p[0] - c.t / 20) * r * .5, p[2]]; });
  if (c.gestell === 'kufen') { const l = kufen(c); return l.flatMap(k => [k.p[0], k.p[k.p.length - 1]].map(p => [p[0], p[2]])); } if (c.gestell === 'schaukel') { const l = kufen(c); return l.flatMap(k => [[k.p[0][0], k.p[0][2]], [k.p.at(-1)[0], k.p.at(-1)[2]]]); }
  if (c.gestell === 'wangen') { const w = wange(c), z = w.z + w.steil * w.y; return [[w.a, -z], [w.a, z], [w.b, z], [w.b, -z]]; } const m = c.t / 20; if (c.gestell === 'saeule') { const R = fussrund(c); return c.fuss === 'scheibe' ? Array.from({ length: 24 }, (_, i) => [m + R * cos(i * PI / 12), R * sin(i * PI / 12)]) : [0, 1, 2, 3, 4].map(i => { const w = PI + i * PI * .4; return [m + R * cos(w), R * sin(w)]; }); }
  return blockring(c, 0).map(p => [p[1], p[0]]);
}
export function kufen(c) { const B = beinorte(c), s = c.gestell === 'schaukel', r = max(.11, c.d / 200 * .9); return [0, 1].map(i => { const a = beinlinie(c, B[i])(0), b = beinlinie(c, B[2 + i])(0), dx = b[0] - a[0], v = s ? 1.9 : .5, w = s ? 1.1 : .5, x0 = a[0] - v, x1 = b[0] + w, p = []; for (let j = 0; j <= 24; j++) { const x = x0 + (x1 - x0) * j / 24, z = a[2] + (b[2] - a[2]) * klemme((x - a[0]) / dx, 0, 1); p.push([x, (s ? kufenhoch(c, x) : 0) + r, z]); } return { p, r, i }; }); }
export function blockring(c, u) { const P = sitzrand(c), q = .9 * (blockweit(c) + (1 - blockweit(c)) * u) * klemme(.45 + .55 * profil(c)(u), .5, 1.25) + (c.lauf === 'aussen' ? 1 : c.lauf === 'gerade' ? 0 : -1) * c.bogen * .2 * sin(PI * u), xf = max(...P.map(p => p[1])) - .12, my = c.t / 20 - HINTEN / 2; const m = min(my, xf - (Math.max(...P.map(p => p[1])) - my) * q); return P.map(p => [p[0] * q, m + (p[1] - my) * q]); }      // bauchige Formen wachsen nach hinten, vorn sind die Waden

// ---------- Sitzen, Stehen, Halten ----------
// Bei gezogenem Umriss zählt, wie weit der Sitz dort reicht, wo die Beine liegen
const tief = c => { if (!c.sv) return c.t; const P = sitzrand(c); let m = 0; for (const z of [-1.5, -1, -.5, .5, 1, 1.5]) { const q = quer(P, z, 0); if (q) m = max(m, q[1]); } return m ? m * 10 : c.t; };
export const haltung = c => ({ ...c, t: tief(c), l: c.lehne === 'ohne' ? 93 : c.l, lh: c.lehne === 'ohne' ? 30 : c.lh, mulde: c.sitzart === 'brett' ? c.mulde * .75 : c.sitzart === 'polster' ? .5 : .35 });
export function passtFrei(c, H) { const q = passt(haltung(c), H); if (c.lehne === 'ohne' || c.l > 112 && c.l < 123) q.l = 0; if (c.lehne === 'ohne' && q.t < 0 && q.t > -2.4) q.t = 0; q.gut = !q.h && !q.t && !q.l; return q; }
const huelle = P => { const p = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]), o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), h = l => { const r = []; for (const q of l) { while (r.length > 1 && o(r.at(-2), r.at(-1), q) <= 0) r.pop(); r.push(q); } r.pop(); return r; }; return [...h(p), ...h([...p].reverse())]; };
// kleinster Winkel, bei dem er in irgendeine Richtung umfällt
export function kippFrei(c, H, kg = 6) {
  const h = haltung(c), p = sitze(h, H), [x, y] = schwerpunkt(h, p, kg), P = huelle(stand(c)); let m = 9e9; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, d = ((b[0] - a[0]) * (0 - a[1]) - (b[1] - a[1]) * (x - a[0])) / l; m = min(m, d); } let w = atan(m / y) / G;
  if (c.gestell === 'schaukel') { const s = schaukel(c), hinten = s.x - min(...P.map(q => q[0])), e = asin(min(.9, hinten / s.R)); w = min(w < 0 ? w : 90, e / G + atan((s.R - y) * sin(e) / y) / G, atan(abs(P.reduce((a, q) => min(a, abs(q[1])), 9)) / y) / G); } return w;
}
export function traegt(c) {                                                     // Bruchlast in kg
  const A = art(c.fg), F = A[2], st = metall(c.fg), L = c.h / 100, q = c.kant > .5 ? 1.45 : 1, W = d => { const i = st ? max(0, d - 2 * WAND) : 0; return PI / 32 * (d ** 4 - i ** 4) / d * q; }, pr = profil(c), duenn = min(...[.55, .7, .85, .97].map(u => pr(u) / (.55 + .45 * u))), d = c.d * min(1.3, duenn), N = 9.81;
  const quere = (n, w, k = 1) => 100 / (100 * N / n * L * 1000 * (.6 * tan(abs(w) * G) * 1.22 + .15) * k / W(d) / F), schief = max(abs(c.vorn), abs(c.hinten), abs(c.seite) * 1.2), str = c.strebe === 'ohne' ? 1 : .45, kr = c.lauf === 'gerade' ? 1 : 1 + c.bogen * .7;
  if (c.gestell === 'vier') return quere(4, schief, str * kr); if (c.gestell === 'drei') return quere(3, schief, str * kr); if (c.gestell === 'kufen') return quere(4, schief, str * .7 * kr); if (c.gestell === 'schaukel') return quere(4, schief, str * .85 * kr); if (c.gestell === 'kreuz') return quere(4, 26, .6);
  if (c.gestell === 'wangen') { const w = wange(c), D = c.d, br = (w.x1 - w.x0) * 100; return 100 / (100 * N / 2 * L * 1000 * (.6 * abs(w.steil) + .12) * (c.strebe === 'ohne' ? 1 : .4) / (br * D * D / 6) / F); } if (c.gestell === 'saeule') return 100 / (100 * N * 110 / W(c.d * 1.7 * min(1, duenn)) / F); return 2500;
}
// ---------- Ist die Form baubar? ----------
export function baubar(c) {
  const P = sitzrand(c, 96), F = lehnmass(c); if (c.sv && kreuzt(P)) return false; const z0 = quer(P, 0, 0); if (!z0 || z0[1] - z0[0] < 1.8) return false; for (const u of [.15, .5, .85]) { const q = quer(P, c.t / 10 * u, 1); if (!q || q[1] < .75 || q[0] > -.75) return false; }
  if (c.lehne !== 'ohne') { const L = lehnrand(c, 96); if (c.lv && kreuzt(L)) return false; if (max(...L.map(p => p[1])) - min(...L.map(p => p[1])) < .7) return false; for (const u of [.2, .5, .8]) { const q = quer(L, F.unten + (F.o - F.unten) * u, 1); if (!q || q[1] - q[0] < .5) return false; } const s = holmweit(c, P, L); if (!s) return false; } return true;
}
// Abstand der Lehnenstäbe von der Mitte: unten im Sitz hinter der Lehnenlinie, oben hinter dem Brett
export function holmweit(c, P = sitzrand(c), L = lehnrand(c)) { const F = lehnmass(c), wo = [.12, .4, .7].map(u => quer(L, F.unten + (F.o - F.unten) * u, 1)).filter(Boolean), m = min(...wo.map(q => min(q[1], -q[0]))), w = min(F.B * (.56 - .14 * c.lr), m - .2); for (let z = w; z > .1; z -= .05) { const q = quer(P, z, 0), p = quer(P, -z, 0); if (q && p && max(q[0], p[0]) < -.12) return z; } return 0; }
export const sitzbreit = (c, x, P = sitzrand(c)) => { const q = quer(P, x, 1); return q ? q[1] : 0; };
// Wie tief steckt eine Kugel (Mitte x, y, z, Halbmesser r) in der Rückenlehne? Für die Arme der Puppe
function rueck(c) {
  if (c.lehne === 'ohne') return null; const L = lehnmass(c), R = lehnrand(c), e = (c.l - 90) * G, C = cos(e), S = sin(e), N = 48, o = max(...R.map(p => p[1])), w = Array.from({ length: N + 1 }, (_, i) => { const q = quer(R, o * i / N, 1); return q ? max(q[1], -q[0]) : 0; });
  return (x, y, z, r) => { const h = y - c.h / 10, X = x * C + h * S, Y = -x * S + h * C; let b = 0; for (const d of [-r, 0, r]) { const i = round((Y + d) / o * N); if (i >= 0 && i <= N) b = max(b, w[i]); } z = abs(z); if (z - r > b || !b) return 0; return max(0, L.hohl * min(1.3, (min(z, b) / L.B) ** 2) + r - X); };
}
// Haltung auf dem freien Stuhl: Die Waden weichen Beinen, Streben und Kufen aus, die Unterarme liegen auf den Armlehnen. linien: Stäbe des Gestells aus werk.js, arm: Armlehne
export function haltungFrei(c, H, linien = [], arm = null) {
  const p = sitze(haltung(c), H), P = []; for (const l of linien) for (let i = 0; i <= 14; i++) { const u = l.von + (1 - l.von) * i / 14, q = l.f(u); if (q[0] > c.t / 20) P.push([q[0], q[1], abs(q[2]), l.r(u)]); }
  const z0 = M.knieZ * H, K = p.knie, U = M.unter * H, eng = (zk, b) => { let m = 9; const fx = K[0] + U * sin(b), fy = K[1] - U * cos(b); for (const [x, y, z, r] of P) for (let j = 0; j < 7; j++) { const s = j < 5 ? j / 4 : 1, v = j < 5 ? 0 : (j - 4) * .05 * H, w = (v ? .03 : .034 - .012 * s) * H, d = hypot(K[0] + (fx - K[0]) * s + v - x, K[1] + (fy - K[1]) * s - (v ? .018 * H : 0) - y, zk - z) - r - w; if (d < m) m = d; } return m; };
  let best = null; const frei = .04; for (const b of [0, .09, .18, .27, .36, .45]) for (let i = 0; i < 15; i++) { const zk = z0 + (i & 1 ? 1 : -1) * ((i + 1) >> 1) * .012 * H; if (zk < .05 * H || zk > .15 * H) continue; const e = eng(zk, p.beta + b), k = abs(zk - z0) / H * 9 + b * 1.1 + (e < frei ? 5 + (frei - e) * 20 : 0); if (!best || k < best.k) best = { k, zk, b }; }
  p.zk = best.zk; p.beta += best.b; p.ferse = [K[0] + U * sin(p.beta), K[1] - U * cos(p.beta)]; p.arm = arm; p.rueck = rueck(c); return p;
}
