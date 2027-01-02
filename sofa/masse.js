// Das Sofa, nur Rechnung: Grundriss, Polster, Sitzen, Liegen, um die Ecke tragen. Maße in Zentimetern, Rechnung und Bild in Dezimetern.
// Weg s läuft an der Lehne entlang von links nach rechts, d misst von der Lehne nach vorn, y nach oben.
import { passt, M } from './rechnung.js';
const { sin, cos, tan, min, max, abs, PI, floor, round, hypot } = Math, G = PI / 180;
export const klemme = (x, a, b) => min(b, max(a, x)), mix = (a, b, t) => a + (b - a) * t, sanft = (a, b, x) => { const t = klemme((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const N = 8;
export const GRUND = { plan: 'gerade', b: 212, t: 58, h: 43, bo: .5, el: 180, tl: 145, seite: 'rechts', v: Array(N).fill(1), lh: 42, l: 104, bd: 17, rr: .6, art: 'kissen', an: 3, sd: 16, wei: .35, ba: .4, tk: .5, rn: 9, kd: 14, arm: 'block', ab: 14, ah: 18, ar: .5, af: 0, fuss: 'kegel', fh: 14, fd: 4, fs: 8, holz: 'eiche', muster: 'glatt', fa: '#2f5d62', fb: '#e8dcc0', wk: 2, wf: 'eckig', fk: '#d9a441', keder: 'ohne', fz: '#e8dcc0' };
export const WEITE = { b: [110, 340], t: [40, 95], h: [26, 60], bo: [0, 1], el: [150, 280], tl: [100, 180], lh: [14, 95], l: [92, 128], bd: [9, 32], rr: [0, 1], an: [1, 6], sd: [7, 30], wei: [0, 1], ba: [0, 1], tk: [0, 1], rn: [4, 24], kd: [8, 24], ab: [7, 40], ah: [4, 42], ar: [0, 1], af: [-.3, 1], fh: [0, 26], fd: [2, 9], fs: [0, 22], wk: [0, 6] };
// ---------- Grundriss ----------
export const armweit = c => c.arm === 'ohne' ? 0 : c.arm === 'holz' ? .7 : c.ab / 10;
// So weit ragen die Armlehnen oben über ihre Breite hinaus (Schwung, Rolle)
export const ragt = c => c.arm === 'rolle' ? c.ab / 10 * .12 + .04 : ['block', 'rund', 'steg'].includes(c.arm) ? .02 + max(0, c.af) * .34 * max(0, (c.h * .4 + c.ah) / 10) ** 1.25 + (c.arm === 'steg' ? 0 : c.ba * .1) : .02;
export function weg(c) {
  const ab = armweit(c), t = c.t / 10, bd = c.bd / 10; let L, f, schenkel = null, R0 = 0;
  if (c.plan === 'bogen') { L = c.b / 10 - 2 * ab; const R = R0 = t + mix(34, 3.2, c.bo); L = min(L, R * 1.5 * PI); f = s => { const u = s - L / 2, w = klemme(u, -L / 2, L / 2) / R, r = u - w * R, C = cos(w), Z = sin(w); return [R - R * C + r * Z, R * Z + r * C, C, -Z]; }; }
  else if (c.plan === 'ecke') { const R = t + .7, a = max(.6, c.b / 10 - ab - R - bd), e = max(.4, c.el / 10 - bd - R - ab), B = R * PI / 2; L = a + B + e; schenkel = [a, e]; f = s => { if (s <= a) return [0, s - a, 1, 0]; if (s < a + B) { const w = (s - a) / R; return [R - R * cos(w), R * sin(w), cos(w), -sin(w)]; } return [R + s - a - B, R, 0, -1]; }; }
  else { L = max(.8, c.b / 10 - 2 * ab); f = s => [0, s - L / 2, 1, 0]; }
  const rechts = c.seite !== 'links'; let g = f; if (!rechts && c.plan === 'ecke') g = s => { const [x, z, nx, nz] = f(L - s); return [x, -z, nx, -nz]; };
  // in die Mitte rücken
  let x0 = 99, x1 = -99, z0 = 99, z1 = -99; for (let i = 0; i <= 40; i++) for (const d of [-bd, t]) { const s = mix(-ab, L + ab, i / 40), [x, z, nx, nz] = g(s), X = x + nx * d, Z = z + nz * d; x0 = min(x0, X); x1 = max(x1, X); z0 = min(z0, Z); z1 = max(z1, Z); } const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
  if (schenkel && !rechts) schenkel.reverse(); return { L, ab, t, bd, schenkel, R: R0, mitte: [mx, mz], weite: [x1 - x0, z1 - z0], at: s => { const q = g(s); return [q[0] - mx, q[1] - mz, q[2], q[3]]; } };
}
export const ort = (W, s, d, y) => { const [x, z, nx, nz] = W.at(s); return [x + nx * d, y, z + nz * d]; };
export const felder = (c, W = weg(c)) => { const n = ['kissen'].includes(c.art) ? round(c.an) : 1, l = []; for (let i = 0; i < n; i++) l.push([W.L * i / n, W.L * (i + 1) / n]); if (c.plan === 'liege' && n === 1) { const k = W.L - min(W.L * .45, 8); return c.seite === 'links' ? [[0, W.L - k], [W.L - k, W.L]] : [[0, k], [k, W.L]]; } return l; };
export const liegt = (c, i, n) => c.plan === 'liege' && (c.seite === 'links' ? i === 0 : i === n - 1);
// Rückenlinie: Höhe der Lehne über dem Sitz an der Stelle u (0 links, 1 rechts)
export function oben(c, u) { const x = klemme(u, 0, 1) * (N - 1), i = min(N - 2, floor(x)), t = x - i, p = k => c.v[klemme(k, 0, N - 1)], a = p(i - 1), b = p(i), d = p(i + 1), e = p(i + 2); return c.lh / 10 * .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t ** 3); }
export const rueck = c => c.art === 'kissen' ? c.kd / 10 : 0;                          // so weit stehen die Rückenkissen vor
// ---------- Sitzen ----------
// Einsinken: weicher Schaum gibt nach, dünner Schaum liegt schnell auf dem Brett auf
export function sinken(c, kg = 68) { const frei = mix(1.2, 17, c.wei ** 1.15) * kg / 68, platz = c.sd * .72; return { tief: platz * (1 - Math.exp(-frei / platz)), hart: frei > platz * 1.15 }; }
export function sitzen(c, H = 17) {
  const e = sinken(c, 22 * (H / 10) ** 2), er = c.art === 'kissen' ? mix(.1, .45, c.wei) : mix(.04, .25, c.wei), q = { h: c.h - e.tief, t: c.t - rueck(c) * 10 + er * 10, l: c.l, lh: c.lh * min(...c.v) + e.tief, mulde: 0, b: 60, s: 0, rund: .3 }, r = passt(q, H), p = r.p;
  // Aufstehen: je tiefer das Becken unter den Knien sitzt, desto schwerer
  const auf = (p.huefte[1] - p.knie[1]) * 10; const g = { p, q, er, e, auf, h: r.h, t: r.t, l: c.l < 97 ? (c.l - 97) / 3 : c.l > 118 ? (c.l - 118) / 3 : 0, schwer: auf < -11 }; if (r.h < 0 && !g.schwer) g.h = 0; if (g.t > 0 && g.t < 1.45) g.t = 0; /* die runde, weiche Vorderkante verzeiht ein paar Zentimeter */ g.hart = e.hart; g.gut = !g.h && !g.t && !g.l && !g.schwer && !g.hart; return g;
}
// ---------- Wohin mit der Puppe? ----------
// Mitte zwischen den Armlehnen, auf einem ganzen Platz
export function sitzplatz(c, W = weg(c)) { const F = felder(c, W), L = W.L; let s = L / 2; if (c.plan === 'ecke') { const [a, e] = W.schenkel; s = a >= e ? max(a * .5, min(3.4, a)) : L - max(e * .5, min(3.4, e)); } else { const l = F.map((f, i) => liegt(c, i, F.length) ? null : (f[0] + f[1]) / 2).filter(x => x != null); s = l.sort((a, b) => abs(a - L / 2) - abs(b - L / 2))[0] ?? L / 2; } return L < 7 ? L / 2 : klemme(s, 3.4, L - 3.4); }
export const polsterdick = c => rueck(c) + (c.art === 'kissen' ? c.ba * .31 + .03 : .05);        // Vorderseite der Lehne, so wie man sie spürt
// Liegen: lang ausgestreckt, mit angezogenen Beinen, auf der Liege mit dem Rücken an der Lehne. Sonst null
export function liegeplatz(c, W = weg(c), H = 17) {
  const rk = polsterdick(c), t = W.t, F = felder(c, W); if (c.plan === 'liege') { const k = c.seite === 'links' ? 0 : F.length - 1; return { art: 'bein', s: klemme((F[k][0] + F[k][1]) / 2, 2.9, W.L - 2.9), lang: c.tl / 10 - rk, gut: c.tl / 10 - rk > H * .56 }; }
  let A = W.L - .5, s = W.L / 2, sag = 0; if (c.plan === 'ecke') { const [a, e] = W.schenkel, b = max(a, e) + 2.8; A = b - .5; s = a >= e ? b / 2 : W.L - b / 2; } if (c.plan === 'bogen') { const R = W.R; A = W.L * (R - rk - 3) / R - .5; sag = (min(A, H) / 2) ** 2 / 2 / (R - 3); }
  const frei = t - rk - sag, d = rk + sag + max(2.75, min(3.1, frei - 1.6)), lang = A >= H * 1.04; if (frei < 4.1) return { art: null, warum: 'schmal', lang: A }; if (A < H * .7) return { art: null, warum: 'kurz', lang: A }; return { art: lang ? 'lang' : 'krumm', s, d, rk, lang: A, gut: lang };
}
// Haltung im Liegen, im Raum der Puppe: x zu den Füßen, y nach oben, Ursprung unter der Hüfte auf der Sitzhöhe 0
export function haltung(c, P, H = 17) {
  const m = k => M[k] * H, tief = sinken(c, 22 * (H / 10) ** 2).tief / 10 * .5, y = -tief + .062 * H, D = P.art === 'lang' ? (M.ober + M.unter) * H * .999 : min((M.ober + M.unter) * H * .97, max(.1 * H, P.lang - .62 * H)), phi = Math.acos(klemme(D / ((M.ober + M.unter) * H), 0, 1)) * (P.art === 'lang' ? 0 : 1), w = PI / 2 - phi, huefte = [0, y];
  return { H, huefte, knie: [m('ober') * cos(phi), y + m('ober') * sin(phi)], beta: w, phi, schulter: [-m('rumpf'), y], mitte: [-m('rumpf') * .42, y], neig: PI / 2, rund: 0, hals: PI / 2 - .12, kopf: PI / 2 - .25, arm: { x1: 99, y: 0, z: .14 * H, vor: .3 }, zeh: P.art === 'lang' ? -PI / 2 + .25 : 0, kopfende: .5 * H, fussende: D + (P.art === 'lang' ? .035 : .12) * H, rueck: (x, y, z, r) => max(0, z + r - (P.d - P.rk)) + max(0, r - .01 * H - y) };
}
// Ausgestreckt auf der Liege: Oberkörper wie im Sitzen, Beine lang
export function strecken(c, p) { const H = p.H, hy = p.huefte[1]; return { ...p, knie: [p.huefte[0] + M.ober * H, hy - .002 * H], beta: PI / 2, phi: 0, zeh: -PI / 2 + .3 }; }
export function liegen(c, H = 17) { const P = liegeplatz(c, weg(c), H); return { ...P, passt: !!P.gut }; }
// Was das Polster eindrückt: [Anfang, Ende, Tiefe, Tiefe, halbe Breite, halbe Breite] im Raum der Puppe
export function druckstellen(p, liegt_) {
  const H = p.H, sitz = [], lehne = [], h = p.huefte, k = p.knie, kz = M.knieZ * H, hz = M.huefteZ * H, fx = k[0] + M.unter * H * sin(p.beta), fy = k[1] - M.unter * H * cos(p.beta), bein = p.beta > 1.2 || liegt_;
  for (const v of [-1, 1]) { sitz.push([[h[0], h[1], v * hz], [k[0], k[1], v * kz], .048 * H, .034 * H, .05 * H, .036 * H]); if (bein) sitz.push([[k[0], k[1], v * kz], [fx, fy, v * kz * 1.02], .036 * H, .03 * H, .038 * H, .032 * H]); if (bein && p.zeh < -.1) sitz.push([[fx - .01 * H, fy, v * kz * 1.02], [fx + .02 * H, fy, v * kz * 1.02], .048 * H, .048 * H, .044 * H, .044 * H]); if (liegt_ && p.zeh > -.1) sitz.push([[fx - .01 * H, fy, v * kz], [fx + .1 * H, fy, v * kz * 1.4], .042 * H, .042 * H, .04 * H, .04 * H]); }
  { const q = .06 * H, z = .05 * H; if (liegt_) sitz.push([[h[0] - .036 * H, h[1] - .001 * H, 0], [h[0] + .03 * H, h[1] - .001 * H, 0], .079 * H, .079 * H, .118 * H, .118 * H]); sitz.push([[h[0] - .004 * H, h[1] + .006 * H, -z], [h[0] - .004 * H, h[1] + .006 * H, z], q, q, .07 * H, .07 * H]); } const s = p.schulter, ko = [s[0] - sin(p.hals) * .06 * H - sin(p.kopf) * .057 * H, s[1] + cos(p.hals) * .06 * H + cos(p.kopf) * .057 * H];
  if (liegt_) { sitz.push([[s[0], s[1], 0], [h[0], h[1], 0], .066 * H, .066 * H, .125 * H, .11 * H], [[ko[0] - .03 * H, ko[1], 0], [ko[0] + .03 * H, ko[1], 0], .062 * H, .062 * H, .06 * H, .06 * H]); for (const v of [-1, 1]) sitz.push([[s[0], s[1], v * M.schulterZ * H], [s[0] + .17 * H, s[1], v * .17 * H], .034 * H, .028 * H, .04 * H, .035 * H], [[s[0] + .17 * H, s[1] - .01 * H, v * .17 * H], [s[0] + .3 * H, .0175 * H, v * .145 * H], .026 * H, .022 * H, .03 * H, .03 * H]); }
  else lehne.push([[h[0], h[1]], [s[0], s[1]], .068 * H, .064 * H, .105 * H, .13 * H], [[s[0], s[1]], [ko[0], ko[1] + .05 * H], .05 * H, .06 * H, .12 * H, .055 * H]);
  return { sitz, lehne };
}
// ---------- Um die Ecke ----------
export function umriss(c, W = weg(c)) {
  const hinten = -(W.bd + max(0, tan((c.l - 90) * G)) * c.lh / 10 * max(...c.v)), F = felder(c, W), P = [], n = c.plan === 'gerade' || c.plan === 'liege' ? 14 : 40, a = -W.ab - ragt(c), b = W.L + W.ab + ragt(c); for (let i = 0; i <= n; i++) { const q = ort(W, mix(a, b, i / n), hinten, 0); P.push([q[0], -q[2]]); } const front = s => { const k = F.findIndex(f => s >= f[0] && s <= f[1]); return k >= 0 && liegt(c, k, F.length) ? c.tl / 10 : c.t / 10 + .1; }; for (let i = n; i >= 0; i--) { const s = mix(a, b, i / n), q = ort(W, s, front(klemme(s, .01, W.L - .01)), 0); P.push([q[0], -q[2]]); }
  const D = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = hypot(q[0] - p[0], q[1] - p[1]), m = max(1, Math.ceil(l / .8)); for (let k = 0; k < m; k++) D.push([mix(p[0], q[0], k / m), mix(p[1], q[1], k / m)]); }); return D;
}
const drin = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const LUFT = .12; export const VOR = 9;                                          // bei zu breiten Sofas beginnt der Flur hier (dm vor der Ecke)
// Das Sofa liegt an beiden Außenwänden an (X = g und Y = g). Frei bleibt, was die Innenecke (0, 0) nicht berührt
function lage(P, w, g) { const C = cos(w), Z = sin(w); let x1 = -99, y1 = -99, x0 = 99, y0 = 99; const Q = P.map(([x, y]) => { const X = x * C - y * Z, Y = x * Z + y * C; x1 = max(x1, X); y1 = max(y1, Y); x0 = min(x0, X); y0 = min(y0, Y); return [X, Y]; }), tx = g - LUFT - x1, ty = g - LUFT - y1; let eng = 9; for (const q of Q) { q[0] += tx; q[1] += ty; if (q[0] < 0 && q[1] < 0) eng = min(eng, max(q[0], q[1])); else eng = min(eng, hypot(max(0, q[0]), max(0, q[1]))); } if (eng > 0 && drin(0, 0, Q)) eng = -eng - .01; return { tx, ty, eng, hoch: y1 - y0, breit: x1 - x0 }; }
export const DECKE = 250;
export const laenge = (c, W = weg(c)) => max(...W.weite) * 10 + 20 * ragt(c), hoehe = c => c.h + c.lh * max(...c.v);
export const hochkantGeht = c => (c.plan === 'gerade' || c.plan === 'bogen') && hypot(laenge(c), min(hoehe(c), 90)) < DECKE;                     // zum Aufrichten braucht es die Diagonale
// Hochkant steht es auf einer Armlehne. Von oben sieht man sein Seitenprofil
export function profil(c, W = weg(c)) { const h = c.h / 10, H = hoehe(c) / 10, x0 = -W.weite[0] / 2 - max(0, tan((c.l - 90) * G)) * c.lh / 10 * max(...c.v), x1 = W.weite[0] / 2 + .12, r = c.plan === 'bogen' ? x1 : W.bd - W.weite[0] / 2 + polsterdick(c) + .2, a = c.arm === 'ohne' ? h : h + c.ah / 10, P = [[x0, 0], [x1, 0], [x1, max(h, a)], [r, max(h, a)], [r, H], [x0, H]], D = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = hypot(q[0] - p[0], q[1] - p[1]), m = max(1, Math.ceil(l / .8)); for (let k = 0; k < m; k++) D.push([mix(p[0], q[0], k / m), mix(p[1], q[1], k / m) - H / 2]); }); return D; }
export function umsEck(c, gang = 120, hoch = false) {
  const P = hoch ? profil(c) : umriss(c), g = gang / 10; let best = null; for (let a = 0; a < 360; a += 6) { const l0 = lage(P, a * G, g); if (l0.hoch > g - 2 * LUFT) continue; const l1 = lage(P, (a - 90) * G, g); if (l1.breit > g - 2 * LUFT) continue; let eng = 9, halt = 90; for (let w = 0; w <= 90; w += 3) { const l = lage(P, (a - w) * G, g); if (l.eng < eng) eng = l.eng; if (l.eng < .03 && halt === 90) halt = w; } if (!best || eng > best.eng) best = { a, eng, halt: eng < .03 ? halt : 90 }; }
  if (!best) return { passt: false, zubreit: true, gang, P, a: null }; if (best.eng < .03) for (let w = max(0, best.halt - 3); w <= best.halt; w += .25) if (lage(P, (best.a - w) * G, g).eng < .03) { best.halt = max(0, w - .25); break; }
  return { passt: best.eng >= .03, spiel: best.eng * 10, a: best.a, halt: best.halt, gang, P };
}
// u: 0 im ersten Gang, 1 im zweiten. Ergebnis: Ort und Drehung, und ob es feststeckt
export function trag(E, u) {
  const g = E.gang / 10, weit = 15; if (E.a == null) { const [x0, x1] = E.P.reduce(([a, b], [x]) => [min(a, x), max(b, x)], [99, -99]), [y0, y1] = E.P.reduce(([a, b], [, y]) => [min(a, y), max(b, y)], [99, -99]); return { x: -VOR - .2 - x1 - (1 - min(1, u * 2.5)) * 6, y: g / 2 - (y0 + y1) / 2, w: 0, fest: u > .4 }; } const A = .36, B = .7; let w = klemme((u - A) / (B - A), 0, 1) * 90, fest = false; if (w > E.halt) { w = E.halt; fest = true; } const l = lage(E.P, (E.a - w) * G, g), q = { x: l.tx, y: l.ty, w: (E.a - w) * G, fest, grad: w }; if (fest) return q; if (u < A) q.x -= (1 - sanft(0, A, u)) * weit; if (u > B) q.y -= sanft(B, 1, u) * weit; return q;
}
// alt: das letzte Ergebnis. Solange man zieht, wird die Ecke nicht neu gerechnet
export function pruefe(c, alt = null, gang = 120) { const s = sitzen(c), hoch = hochkantGeht(c), ecke = alt?.ecke || umsEck(c, gang), auf = alt?.auf || (hoch ? umsEck(c, gang, true) : null); return { s, liegen: liegen(c), ecke, hoch, auf, flur: ecke.passt || !!auf?.passt, gut: s.gut }; }
export const baubar = c => { for (let i = 0; i <= 20; i++) if (oben(c, i / 20) < .8) return false; return c.t / 10 - rueck(c) > 2.6 && c.h > c.sd + c.fh * .4 + 5 && weg(c).L > 4; };
// ---------- Punkte zum Ziehen ----------
// je Punkt: welches Maß, und wo er am Sofa sitzt (dm)
export const lehnpunkt = (c, i) => { const W = weg(c), u = i / (N - 1), y = c.h / 10 + oben(c, u); return ort(W, mix(-W.ab + .3, W.L + W.ab - .3, u), -W.bd / 2 - tan((c.l - 90) * G) * (y - c.h / 10), y); };
export function groessen(c) { const W = weg(c), h = c.h / 10, F = felder(c, W), vorn = c.seite === 'links' ? 0 : F.length - 1, l = [['b', c => { const W = weg(c); return ort(W, c.plan === 'ecke' && c.seite === 'links' ? W.L + W.ab : c.plan === 'ecke' ? -W.ab : c.plan === 'liege' && c.seite !== 'links' ? -W.ab : W.L + W.ab, W.t * .5, h * .6); }], ['t', c => { const W = weg(c); return ort(W, c.plan === 'ecke' ? W.L * (c.seite === 'links' ? .8 : .2) : c.plan === 'liege' ? W.L * (c.seite === 'links' ? .7 : .3) : W.L * .5, W.t + .1, h * .6); }], ['lh', c => { const W = weg(c); return ort(W, W.L * .5, -W.bd / 2, h + oben(c, .5)); }]]; if (c.plan === 'ecke') l.push(['el', c => { const W = weg(c); return ort(W, c.seite === 'links' ? -W.ab : W.L + W.ab, W.t * .5, h * .6); }]); if (c.plan === 'liege') l.push(['tl', c => { const W = weg(c), f = felder(c, W)[vorn]; return ort(W, (f[0] + f[1]) / 2, c.tl / 10, h * .6); }]); return l; }
