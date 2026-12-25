// Greifvogel, Feder fuer Feder gebaut. Koerperkoordinaten in Metern: x rechts, y oben, z nach hinten (Schnabel bei -z).
// Alles folgt aus der Haltung (Faltung, Schlag, Last, Schwanz, Kopf); nichts wird von Bild zu Bild weitergezaehlt.
import * as T from 'three';
const {sin, cos, abs, min, max, PI, sqrt, floor, exp, hypot, atan2, pow} = Math;
const kl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mi = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const G = PI / 180;
function zufall(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// Kurve durch Stuetzstellen (monoton, ohne Ueberschwingen)
function kurve(X, Y) {
  const n = X.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d[i] = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return x => { x = kl(x, X[0], X[n - 1]); let i = 0; while (i < n - 2 && x > X[i + 1]) i++; const h = X[i + 1] - X[i], t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * Y[i + 1] + (t3 - t2) * h * m[i + 1]; };
}
export const FALKE = {
  // z, Mitte y, halbe Breite, Hoehe oben, Hoehe unten
  rumpf: [[-.1905, -.0005, .0052, .0060, .0050], [-.186, .0005, .0085, .0095, .0080], [-.178, .0025, .0142, .0148, .0128], [-.167, .0045, .0210, .0182, .0175], [-.152, .0055, .0268, .0207, .0222], [-.136, .0045, .0296, .0225, .0252],
    [-.120, .0025, .0325, .0252, .0290], [-.100, .0000, .0405, .0315, .0358], [-.080, -.0010, .0475, .0372, .0415], [-.055, -.0020, .0515, .0395, .0455], [-.025, -.0025, .0505, .0385, .0455],
    [.010, -.0015, .0445, .0345, .0400], [.045, .0000, .0355, .0280, .0312], [.080, .0020, .0255, .0205, .0220], [.110, .0030, .0175, .0135, .0140], [.140, .0030, .0110, .0070, .0075], [.30, .0030, .0110, .0050, .0050]],
  schulter: [.034, .018, -.082], Lh: .070, Lu: .086, Lm: .078,
  hand: [.139, .143, .148, .155, .164, .177, .193, .211, .224, .214], arm: [.136, .134, .133, .132, .131, .130, .129, .127, .124, .119], schirm: [.111, .100, .085, .066],
  schwanz: [.162, .163, .162, .160, .157, .152], schwanzwurzel: [0, .004, .088]
};
export function baueVogel(A = FALKE, o = {}) {
  const fein = o.fein ?? 1, R = zufall(11), Z = A.rumpf.map(r => r[0]), k = [1, 2, 3, 4].map(i => kurve(Z, A.rumpf.map(r => r[i])));
  // Rumpfoberflaeche: w Winkel, 0 oben, +-PI unten, + rechts; h Hoehe ueber der Haut
  const P = [0, 0, 0];
  function haut(z, w, h, out) { const c = k[0](z), b = k[1](z) + h, u = (cos(w) > 0 ? k[2](z) : k[3](z)) + h, s = sin(w), q = cos(w), e = .90; out[0] = b * Math.sign(s) * pow(abs(s), e); out[1] = c + u * Math.sign(q) * pow(abs(q), e); out[2] = z; return out; }
  const umf = z => (k[1](z) + (k[2](z) + k[3](z)) / 2) / 2;
  // ---------- Sammler
  class Netz { constructor() { this.p = []; this.n = []; this.t = []; this.uv = []; this.g = []; this.d = []; this.s = []; this.x = []; this.i = []; } get v() { return this.p.length / 3; } }
  const N = new Netz();
  function zelle(sp, ze) { return ze < 0 ? [sp / 8, 1, 1 / 8, -.5] : [sp / 8, .5 - ze * (341 / 2048), 1 / 8, -341 / 2048]; } // u0, v oben, du, dv
  function gitter(net, nq, nl, zel, G_, D_, S_, extra) { // Gitter anlegen (Punkte folgen spaeter), gibt Startindex
    const a = net.v, [u0, v0, du, dv] = zel; for (let j = 0; j <= nl; j++) for (let i = 0; i <= nq; i++) {
      net.p.push(0, 0, 0); net.n.push(0, 1, 0); net.t.push(0, 0, 1); const m = .012; net.uv.push(u0 + du * mi(m, 1 - m, i / nq), v0 + dv * (1 - mi(.004, .996, j / nl)));
      net.g.push(...G_); net.d.push(...D_); net.s.push(...S_); net.x.push(extra[0], extra[1] * pow(j / nl, 2), extra[2], extra[3]); }
    for (let j = 0; j < nl; j++) for (let i = 0; i < nq; i++) { const q = a + j * (nq + 1) + i; net.i.push(q, q + 1, q + nq + 1, q + 1, q + nq + 2, q + nq + 1); } return a; }
  function normalen(p, n, t, a, nq, nl, sg) { // aus dem Gitter; sg Vorzeichen, damit die Normale nach aussen zeigt
    const w = nq + 1; for (let j = 0; j <= nl; j++) for (let i = 0; i <= nq; i++) {
      const j0 = max(j - 1, 0), j1 = min(j + 1, nl), i0 = max(i - 1, 0), i1 = min(i + 1, nq), A1 = 3 * (a + j1 * w + i), A0 = 3 * (a + j0 * w + i), B1 = 3 * (a + j * w + i1), B0 = 3 * (a + j * w + i0), c = 3 * (a + j * w + i);
      const ax = p[A1] - p[A0], ay = p[A1 + 1] - p[A0 + 1], az = p[A1 + 2] - p[A0 + 2], bx = p[B1] - p[B0], by = p[B1 + 1] - p[B0 + 1], bz = p[B1 + 2] - p[B0 + 2];
      let x = by * az - bz * ay, y = bz * ax - bx * az, z = bx * ay - by * ax; const l = sg / (hypot(x, y, z) || 1), la = 1 / (hypot(ax, ay, az) || 1); n[c] = x * l; n[c + 1] = y * l; n[c + 2] = z * l; t[c] = ax * la; t[c + 1] = ay * la; t[c + 2] = az * la; } }
  // ---------- Farben (linear)
  const F = o.farben ?? {};
  const kappe = [.040, .046, .056], schwarz = [.018, .019, .022], schiefer = [.118, .150, .190], schieferD = [.040, .048, .060], saumR = [.185, .215, .25], buerzel = [.165, .215, .270], weiss = [.80, .76, .68], rahm = [.78, .665, .52], binde = [.050, .046, .046], schwinge = [.070, .080, .098], schwingeD = [.036, .040, .049];
  const fmix = (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)], fmal = (a, m) => [a[0] * m, a[1] * m, a[2] * m];
  // ---------- Kleingefieder des Rumpfs: von hinten nach vorn, jede Reihe liegt auf der folgenden
  const kl_ = z => kurve([-.19, -.180, -.165, -.14, -.12, -.10, -.07, -.03, .02, .06, .10, .13], [2.6, 3.6, 5.0, 8, 11, 15, 20, 25, 30, 34, 36, 30])(z) * .001;
  const laenge = kurve([-.19, -.180, -.165, -.14, -.12, -.10, -.07, -.03, .02, .06, .10, .13], [.0024, .0030, .0043, .0062, .0088, .013, .020, .026, .031, .035, .036, .030]);
  let z = .122, reihe = 0; const setzen = [];
  while (z > -.189) { const L = laenge(z), abst = L * .30, U = 2 * PI * umf(z) * 1.02, B = L * .80, n = max(8, Math.round(U / (B * .50))); for (let i = 0; i < n; i++) setzen.push([z + (R() - .5) * abst * .9, ((i + (reihe % 2) * .5 + (R() - .5) * .45) / n) * 2 * PI - PI, L, B]); z -= abst; reihe++; }
  function regel(z, w) { // Faerbung und Zeichnung nach Ort
    const a = abs(w) / G, r = R(), h = .88 + .24 * R(), kopf = z < -.108; let g, d = schieferD, s = saumR, zel, lang = 1, breit = 1;
    if (kopf || (a > 100 && z < -.10)) {
      const auge = z + .168, kante = z < -.176 ? 102 : z < -.150 ? 88 : z < -.128 ? mi(88, 78, (z + .150) / .022) : 74, bart = z > -.176 && z < -.148 && a < mi(138, 122, (z + .176) / .028) + 6 * (R() - .5) && a > 80;
      if (a < kante + 5 * (R() - .5) || bart) { const nack = ss(-.125, -.108, z); g = fmix(fmal(kappe, h), fmal(schiefer, h * .8), nack); d = schwarz; s = fmix(kappe, saumR, .12 + .5 * nack); zel = [6 + (r > .5), r > .8 ? 2 : 0]; if (bart && a > 95) g = fmal(kappe, .85 * h); }
      else { g = fmal(fmix(weiss, rahm, .12), .97 * h); d = fmal(binde, 2); s = weiss; zel = [r > .5 ? 4 : 5, 0]; if (z > -.125 && r > .72) zel = [6, 1], d = binde; }
    } else if (a < 84) { // Oberseite
      const bz = ss(.03, .085, z), v = R(); g = fmal(fmix(schiefer, buerzel, bz), h * (.86 + .28 * v)); d = fmal(schieferD, mi(.9, 1.25, v)); s = fmix(saumR, buerzel, bz);
      zel = bz > .5 ? (r > .5 ? [0, 2] : [1, 2]) : [[0, 0], [1, 0], [2, 0], [3, 0], [2, 2], [1, 2]][floor(r * 6)];
    } else { // Unterseite
      const brust = 1 - ss(-.075, -.030, z + (R() - .5) * .02), seite = ss(120, 92, a); g = fmal(fmix(weiss, rahm, brust * .75 + .10), h); d = fmal(binde, .9 + .5 * R()); s = weiss;
      if (brust > .5) zel = r < .45 ? [4 + (r > .22), 0] : r < .8 ? [6, 1] : r < .93 ? [5, 1] : [4, 1]; else if (seite > .5) zel = [[2, 1], [3, 1], [0, 1], [3, 1]][floor(r * 4)]; else zel = [[0, 1], [1, 1], [7, 1], [3, 2], [4, 2]][floor(r * 5)];
      if (z > .075) zel = r > .5 ? [7, 1] : [1, 1]; }
    return {g, d, s, zel, lang, breit}; }
  const q = [0, 0, 0];
  function rumpffeder(z0, w0, L, B, f, dreh, h0, h1, nq = 2, nl = 3, lose = 1, wl = 0) {
    const a = gitter(N, nq, nl, zelle(...f.zel), f.g, f.d, f.s, [0, lose * L * .07, R(), 0]); const um = max(umf(z0), .004), cd = cos(dreh), sd = sin(dreh);
    for (let j = 0; j <= nl; j++) for (let i = 0; i <= nq; i++) { const t = j / nl, s = (i / nq - .5) * B, l = t * L, zz = z0 - .12 * L + l * cd - s * sd, um2 = max(umf(min(zz, .16)), .006), wv = w0 + (l * sd + s * cd) / mi(um, um2, .5) + wl * t * t;
      const h = h0 + h1 * t * (1.25 - .25 * t) - .10 * h1 * pow(2 * (i / nq - .5), 2) * 2.2; haut(zz, wv, h, q); const c = 3 * (a + j * (nq + 1) + i); N.p[c] = q[0]; N.p[c + 1] = q[1]; N.p[c + 2] = q[2];
      N.x[4 * (a + j * (nq + 1) + i) + 3] = mi(.40, 1, ss(.15, .75, t)); }
    normalen(N.p, N.n, N.t, a, nq, nl, -1); }
  for (const [z0, w0, L, B] of setzen) { if (z0 < -.187) continue; const f = regel(z0 + L * .5, w0); if (abs(hypot(z0 + .1685, 0)) < .0062 && abs(abs(w0) - 72 * G) < .30) continue; // Platz fuer das Auge
    rumpffeder(z0, w0, L * f.lang * (.92 + .16 * R()), B * f.breit, f, (R() - .5) * .22 + Math.sign(w0) * -.04, .0004, L * .060, 2, L > .012 ? 3 : 2); }
  // Schulterfedern, decken den Fluegelansatz
  for (let r = 0; r < 12; r++) for (const sg of [1, -1]) for (let i = 0; i < 7; i++) { const zz = mi(.040, -.094, r / 11) + (R() - .5) * .006, ww = sg * (mi(16, mi(44, 84, r / 11), i / 6) + (R() - .5) * 5) * G, L = mi(.060, .020, r / 11) * (.9 + .2 * R()), v = R(); const f = {g: fmal(schiefer, .8 + .35 * v), d: fmal(schieferD, 1), s: saumR, zel: [[0, 0], [1, 0], [3, 0], [2, 0], [0, 2], [1, 2]][floor(R() * 6)]}; rumpffeder(zz, ww, L, L * .66, f, sg * -.10, .0032 + .00025 * r, mi(.0050, .0022, r / 11), 2, 4, .8); }
  // Ober- und Unterschwanzdecken; ihre Enden legen sich von oben und unten an den Schwanz
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const zz = .100 - r * .010, ww = mi(-80, 80, i / 8) * G, L = .060 - r * .005; rumpffeder(zz, ww, L, .026, {g: fmal(buerzel, .85 + .3 * R()), d: schieferD, s: buerzel, zel: [R() > .5 ? 0 : 1, 2]}, 0, .0012 + r * .0004, .002, 2, 4, .5); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const zz = .098 - r * .011, ww = PI + mi(-80, 80, i / 8) * G, L = .066 - r * .005; rumpffeder(zz, ww, L, .028, {g: fmal(weiss, .85 + .2 * R()), d: binde, s: weiss, zel: [[7, 1], [1, 1], [3, 2]][floor(R() * 3)]}, 0, .0012 + r * .0004, .002, 2, 4, .5); }
  for (let r = 0; r < 7; r++) for (const w of [-.16, .16, 0]) rumpffeder(-.030 - r * .0085, PI * 0 + w + (R() - .5) * .08, .034, .021, {g: fmal(schiefer, .95 + .3 * R()), d: fmal(schieferD, 1.1), s: saumR, zel: [[0, 1, 2, 3][floor(R() * 4)], 0]}, 0, .0020, .0022, 2, 3);
  // Rumpfende laeuft flach auf den Schwanz zu: von oben und unten zusammendruecken
  const keil = (p, n) => { for (let i = 0; i < n; i++) { const z = p[3 * i + 2]; if (z < .06) continue; const w = ss(.055, .138, z), y = p[3 * i + 1] - .004; p[3 * i + 1] = .004 + y * mi(1, y > 0 ? .06 : .16, w) + (y > 0 ? .0011 : -.0024) * w - Math.abs(p[3 * i]) * .07 * w; p[3 * i] *= mi(1, .88, w); } };
  keil(N.p, N.v);
  const nRumpf = N.i.length, vRumpf = N.v;
  // ---------- Haut darunter (schliesst Luecken)
  const H = {p: [], c: [], i: []}; { const nz = 60, nw = 36; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nw; i++) { const zz = mi(-.1895, .13, j / nz), ww = i / nw * 2 * PI - PI, a = abs(ww) / G; haut(zz, ww, -.0010, q); H.p.push(...q); const c = zz < -.112 ? (a < 82 || (zz > -.176 && zz < -.148 && a < 130) ? kappe : fmal(weiss, .7)) : a < 84 ? fmal(schiefer, .6) : fmal(weiss, .6); H.c.push(...c); if (j < nz && i < nw) { const b = j * (nw + 1) + i; H.i.push(b, b + 1, b + nw + 1, b + 1, b + nw + 2, b + nw + 1); } } }
  keil(H.p, H.p.length / 3);
  // ---------- Fluegel: Liste der Federn (beide Seiten), Punkte rechnet stelle()
  const FL = []; const nH = A.hand.length, nA = A.arm.length, nS = A.schirm.length, nF = nH + nA + nS;
  // u: 0 Schulter, .25 Ellbogen, .55 Handgelenk, 1 Fingerspitze. Schwingen von aussen (Lage unten) nach innen
  const schw = []; for (let i = nH - 1; i >= 0; i--) schw.push({u: mi(.57, 1, pow(i / (nH - 1), .9)), L: A.hand[i], typ: i > 7 ? 0 : i > 3 ? 1 : 2, B: i > 7 ? .030 : i > 3 ? .034 : .037, nr: i});
  for (let i = 0; i < nA; i++) schw.push({u: mi(.54, .27, i / (nA - 1)), L: A.arm[i], typ: 3, B: .040, nr: -1 - i}); for (let i = 0; i < nS; i++) schw.push({u: mi(.245, .16, i / (nS - 1)), L: A.schirm[i], typ: 4, B: .042, nr: -20 - i});
  const Lvon = kurve(schw.map(s => s.u).reverse(), schw.map(s => s.L).reverse());
  const UR = [.24, .25, .30, .33, .42, .5, .38, .27];
  for (const sg of [1, -1]) {
    schw.forEach((s, i) => { const v = .9 + .2 * R(), arm = s.typ >= 3, innen = ss(.5, .2, s.u); FL.push({art: 0, sg, u: s.u, lage: i / nF, L: s.L, B: s.B * 1.12, ur: UR[s.typ], nq: 3, nl: 9, zel: zelle(s.typ, -1), g: fmal(fmix(schwinge, schiefer, .15 + .45 * innen), 1.05 * v), d: fmal(fmix(schwinge, schiefer, .45 * innen), .66 * v), s: [.22, .23, .24], unten: 1, r: R(), nr: s.nr}); });
    // Oberfluegeldecken: grosse, mittlere, kleine
    const reihen = [[.000, .46, 1], [.004, .35, 1], [.0085, .25, 1], [.0135, .024], [.018, .021], [.022, .019], [.0258, .017], [.0293, .015], [.0325, .013], [.0355, .011], [.0385, .0095], [.041, .0085]];
    reihen.forEach(([off, l, rel], r) => { const n = r < 1 ? 27 : r < 3 ? 32 : r < 7 ? 42 : 54; for (let i = 0; i < n; i++) { const u = mi(.985, .015, (i + (r % 2) * .5) / n), hand = ss(.52, .62, u), v = R(), L = (rel ? l * Lvon(u) * mi(1, .74, hand) : l * mi(1, .72, hand)) * (.94 + .12 * R()); const B = rel ? [.029, .026, .024][r] : L * .84;
      FL.push({art: 1, sg, u: kl(u + (R() - .5) * .006), off, lage: 1 - u, reihe: r, L, B, ur: .5, nq: 2, nl: rel ? 5 : 3, zel: zelle(...[[0, 0], [1, 0], [2, 0], [3, 0], [2, 2], [0, 2]][floor(R() * 6)]), g: fmal(fmix(schiefer, schwinge, hand * .75), .82 + .36 * v), d: fmal(schieferD, .9), s: fmix(saumR, schwinge, hand * .6), r: R(), dreh: (R() - .5) * .12}); } });
    // Unterfluegeldecken
    [[0, .38], [.005, .27], [.0105, .021], [.0155, .019], [.020, .017], [.0245, .015], [.0285, .013], [.032, .011], [.035, .009]].forEach(([off, l], r) => { const n = r < 1 ? 26 : 38; for (let i = 0; i < n; i++) { const u = mi(.985, .015, (i + (r % 2) * .5) / n), L = (r < 2 ? l * Lvon(u) : l * mi(1, .75, ss(.52, .62, u))) * (.94 + .12 * R()), v = R();
      FL.push({art: 2, sg, u: u + (R() - .5) * .006, off, lage: 1 - u, reihe: r, L, B: r < 2 ? .026 : L * .84, ur: .5, nq: 2, nl: r < 2 ? 5 : 3, zel: zelle(...[[0, 1], [1, 1], [2, 1], [3, 2], [4, 2]][floor(R() * 5)]), g: fmal(fmix(weiss, rahm, .15), .85 + .2 * v), d: fmal(binde, 1.3), s: weiss, r: R(), dreh: (R() - .5) * .12}); } });
  }
  // Schwanz: 12 Federn, Mitte oben
  for (let i = 0; i < 6; i++) for (const sg of [1, -1]) FL.push({art: 3, sg, i, L: A.schwanz[i], B: .034, ur: i < 1 ? .5 : i < 4 ? .38 : .27, nq: 3, nl: 8, zel: zelle(i < 1 ? 5 : i < 4 ? 6 : 7, -1), g: fmal(fmix(buerzel, schiefer, .8), .72 + .12 * R()), d: fmal(schieferD, .75), s: [.40, .39, .37], unten: 1, r: R()});
  for (const f of FL) f.a = gitter(N, f.nq, f.nl, f.zel, f.g, f.d, f.s, [f.unten ?? 0, f.art ? f.L * .05 : 0, f.r, 1]);
  for (const f of FL) for (let j = 0; j <= f.nl; j++) for (let i = 0; i <= f.nq; i++) N.x[4 * (f.a + j * (f.nq + 1) + i) + 3] = f.art === 0 || f.art === 3 ? mi(.45, 1, ss(.25, .6, j / f.nl)) : mi(.42, 1, ss(.1, .7, j / f.nl));
  // ---------- Geometrie
  const geo = new T.BufferGeometry(), b = (n, a, s) => geo.setAttribute(n, new T.BufferAttribute(new Float32Array(a), s)); b('position', N.p, 3); b('normal', N.n, 3); b('tang', N.t, 3); b('uv', N.uv, 2); b('fg', N.g, 3); b('fd', N.d, 3); b('fs', N.s, 3); b('fx', N.x, 4); geo.setIndex(N.i);
  for (const n of ['position', 'normal', 'tang']) geo.attributes[n].setUsage(T.DynamicDrawUsage);
  const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(H.p, 3)); hg.setAttribute('color', new T.Float32BufferAttribute(H.c, 3)); hg.setIndex(H.i.map((x, i, a) => a[i - i % 3 + [0, 2, 1][i % 3]])); hg.computeVertexNormals();
  // Haut des Fluegels
  const nu = 30, nc = 7, fh = new T.BufferGeometry(); { const n = (nu + 1) * (nc + 1) * 4, id = [], c = new Float32Array(n * 3); for (let s = 0; s < 4; s++) for (let j = 0; j < nu; j++) for (let i = 0; i < nc; i++) { const a = s * (nu + 1) * (nc + 1) + j * (nc + 1) + i; id.push(a, a + 1, a + nc + 1, a + 1, a + nc + 2, a + nc + 1); } for (let i = 0; i < n; i++) { const un = floor(i / ((nu + 1) * (nc + 1))) % 2, f = un ? fmal(weiss, .55) : fmal(schiefer, .6); c.set(f, i * 3); } fh.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); fh.setAttribute('color', new T.BufferAttribute(c, 3)); fh.setIndex(id); }
  // ---------- Haltung
  const PO = geo.attributes.position.array, NO = geo.attributes.normal.array, TA = geo.attributes.tang.array, S = A.schulter;
  const Vsp = kurve([0, .16, .25, .54, .57, .70, .85, 1], [-97, -96, -94, -87, -83, -67, -49, -33]); // Richtung der Schwingen, ausgebreitet
  function stelle(h) { // h: falt 0..1, vform (Grad), schlag, last (Vielfaches des Gewichts), faecher 0..1, sneig, anstell, schwanzdreh
    const lastB = kl(h.last ?? 1, -1, 12);
    for (const sg of [1, -1]) {
      const f = kl((h.falt ?? 0) + (sg > 0 ? h.faltR ?? 0 : h.faltL ?? 0)), f2 = ss(0, 1, f), wickel = ss(.55, .98, f);
      const ph = mi(-8, -98, f2) * G, pu = mi(20, 66, f) * G, pm = mi(-12, -96, ss(0, .95, f)) * G, vf = ((h.vform ?? 4) + (h.schlag ?? 0) * 34) * (1 - f) * G, vfH = ((h.vform ?? 4) * .5 + (h.schlagH ?? h.schlag ?? 0) * 30 + min(lastB, 6) * 1.6) * (1 - f) * G;
      const E = [A.Lh * cos(ph), A.Lh * sin(ph)], W = [E[0] + A.Lu * cos(pu), E[1] + A.Lu * sin(pu)], D = [W[0] + A.Lm * cos(pm), W[1] + A.Lm * sin(pm)];
      const wrist = W[0], tw = ((h.anstell ?? 3) * (1 - f)) * G;
      const knochen = u => u < .25 ? [E[0] * u / .25, E[1] * u / .25] : u < .55 ? [mi(E[0], W[0], (u - .25) / .3), mi(E[1], W[1], (u - .25) / .3)] : [mi(W[0], D[0], (u - .55) / .45), mi(W[1], D[1], (u - .55) / .45)];
      const winkelK = u => mi(mi(ph, pu, ss(.19, .31, u)), pm, ss(.49, .61, u));
      const richtung = u => mi(Vsp(u), -93 - 3 * u - (u < .3 ? 2 : 0), ss(0, 1, f)) * G;
      const tief = u => { // Abstand der Vorderkante von der Knochenlinie (Flughaut spannt sich von der Schulter zum Handgelenk)
        const kn = knochen(u); if (u >= .55) return mi(.010, .004, (u - .55) / .45); const t = kn[0] / (wrist || 1e-3), vk = mi(.016, W[1] + .010, kl(t)); return mi(max(.008, vk - kn[1]), .026, f2); };
      const kn = (u) => { const a = knochen(u); return a; };
      const dick = u => mi(.0115, .0035, ss(.0, 1, u)) * mi(1, .75, f), chord = u => tief(u) + Lvon(kl(u, .16, 1)) * .98;
      // Punkt der Fluegelebene -> Raum. o aussen, v vorn, n Hoehe
      const raum = (o, v, n, out, u) => { // Ausgebreitet: V-Form im Arm, zusaetzlich in der Hand
        const oa = min(o, wrist), oh = max(o - wrist, 0), ca = cos(vf), sa = sin(vf), ch = cos(vf + vfH), sh = sin(vf + vfH); let x = S[0] + oa * ca + oh * ch, y = S[1] + oa * sa + oh * sh, m = kl(oh / .05), nx = -mi(sa, sh, m), ny = mi(ca, ch, m); const vt = v - .01, y2 = n + sin(tw) * vt; x += nx * y2; y += ny * y2; let zz = S[2] - vt * cos(tw) - .01;
        if (wickel > 0) { const z2 = S[2] - .004 - v, zk = min(z2, .125), rr = max(umf(kl(zk, -.10, .3)), .026), w = (mi(62, 74, ss(-.05, .15, z2)) * G + (o - .004) / rr); haut(max(zk, -.105), w, mi(-.0035, .0050, ss(26 * G, 52 * G, w)) + n * .5 + .010 * ss(.06, .16, z2), q); const xx = q[0], yy = q[1] + .002; x = mi(x, xx, wickel); y = mi(y, yy, wickel); zz = mi(zz, z2, wickel); }
        out[0] = sg * x; out[1] = y; out[2] = zz; };
      const woelb = (xi, u) => 4 * mi(.016, .006, u) * xi * (1 - xi) * (1 - .6 * f) - .003 * xi, dk = xi => xi < .16 ? sqrt(max(xi, 0) / .16) * (1.2 - .2 * xi / .16) : 1 - ss(.16, .50, xi);
      for (const e of FL) { if (e.sg !== sg || e.art === 3) continue; const {u, nq, nl, L} = e, base = knochen(u), wk = winkelK(u), al = richtung(u) + (e.dreh ?? 0), dx = cos(al), dy = sin(al), cl = chord(u), tf = tief(u);
        let ro, rv, xi0, of2 = 0; if (e.art === 0) { ro = base[0]; rv = base[1]; xi0 = tf / cl; } else { of2 = e.off * tf / .036; ro = base[0] - sin(wk) * of2; rv = base[1] + cos(wk) * of2; xi0 = (tf - of2) / cl; }
        const verb = e.art && u < .27 ? 1 - .5 * ss(.45, .8, f) * ss(.27, .2, u) : 1; // Decken am Oberarm verschwinden beim Anlegen unter den Schulterfedern
        const LL = L * verb, w0 = e.a, handA = kl((u - .55) / .45), bieg = e.art === 0 ? (lastB * .0045 + (h.schlagV ?? 0) * -.01) * handA * (1 - f) : 0, flat = (h.zittern ?? 0) * sin((h.zeit ?? 0) * (31 + 23 * e.r) + e.r * 40) * .004;
        for (let j = 0; j <= nl; j++) for (let i = 0; i <= nq; i++) { const t = j / nl, x = (i / nq - e.ur) * e.B * (e.art ? verb : 1), l = t * LL; // x<0: Vorderseite
          const kr = e.art === 0 ? .10 * handA * (1 - f) * t * t * L : 0, ueber = e.art ? max(0, of2 - l * max(.2, dx * sin(wk) - dy * cos(wk)) - tf) : 0; let o = ro + dx * l + dy * x, v = rv + dy * l - dx * x - kr * .35;
          o += sin(wk) * 2 * ueber; v -= cos(wk) * 2 * ueber; // was vor der Vorderkante laege, schlaegt um sie herum
          const xi = ueber > 0 ? ueber / cl : xi0 + l / cl; let n;
          if (e.art === 0) n = woelb(kl(xi), u) + (e.lage - .5) * mi(.0050, .0065, f) + bieg * t * t * 1.0 + flat * t * t + (x < 0 ? .10 * x : -.10 * x * (1 + .4 * t)) * (1 - .5 * f);
          else { const lift = .0003 + L * (e.L > .03 ? .008 : .045) * t - (i / nq - .5) ** 2 * e.B * .12, oben = (e.art === 1) !== (ueber > 0); n = oben ? woelb(kl(xi), u) + dick(u) * dk(kl(xi)) + lift + (e.lage - .5) * mi(.004, .0065, f) + .0006 : woelb(kl(xi), u) - dick(u) * .62 * dk(kl(xi)) - lift + (e.lage - .5) * mi(.004, .003, f) - .0006; }
          raum(o, v, n, P, u); const c = 3 * (w0 + j * (nq + 1) + i); PO[c] = P[0]; PO[c + 1] = P[1]; PO[c + 2] = P[2]; }
        normalen(PO, NO, TA, w0, nq, nl, e.art === 2 ? -sg : sg); }
      // Haut
      const HP = fh.attributes.position.array; for (let un = 0; un < 2; un++) { const s0 = ((sg > 0 ? 0 : 2) + un) * (nu + 1) * (nc + 1); for (let j = 0; j <= nu; j++) { const u = mi(.0, .985, j / nu), kn2 = knochen(u), wk = winkelK(u), tf = tief(u), cl = chord(u), al = richtung(u); for (let i = 0; i <= nc; i++) { const c = i / nc, d = tf * (1 - c * 1.0) , l = max(0, c - .55) * .06; const xi = (tf - d + l) / cl, oo = kn2[0] - sin(wk) * d + cos(al) * l, vv = kn2[1] + cos(wk) * d + sin(al) * l; const n = woelb(xi, u) + (un ? -.62 : 1) * dick(u) * dk(xi) * mi(.90, .1, f) + (un ? .0004 : -.0004) * (1 + 3 * f); raum(oo, vv, n, P, u); HP.set(P, 3 * (s0 + j * (nc + 1) + i)); } } }
    }
    stelleSchwanz(h, lastB);
    for (const n of ['position', 'normal', 'tang']) { const a = geo.attributes[n]; a.clearUpdateRanges(); a.addUpdateRange(vRumpf * 3, (N.v - vRumpf) * 3); a.needsUpdate = true; } fh.attributes.position.needsUpdate = true; fh.computeVertexNormals();
  }
  function stelleSchwanz(h, lastB) {
    // Schwanz
    const W0 = A.schwanzwurzel, fa = h.faecher ?? .2, sn = (h.sneig ?? 0) * G, sr = (h.schwanzdreh ?? 0) * G; for (const e of FL) { if (e.art !== 3) continue; const {sg, i: k_, L, nq, nl, B} = e, al = sg * (k_ + .35) * mi(.9, 8.5, fa) * G, sa = sin(al), ca = cos(al); for (let j = 0; j <= nl; j++) for (let i = 0; i <= nq; i++) { const t = j / nl, l = t * L, xs = (i / nq - e.ur) * B, x = sg * -xs; // schmale Fahne aussen
        let X = sg * (.0012 + k_ * .0014) + sa * l + ca * x, z_ = ca * l - sa * x, y = -k_ * .00055 - abs(X) * mi(.10, .03, fa) - (h.last ?? 1) * -.0 + .004 * t * t * kl(lastB / 3, -1, 2) - pow((i / nq - e.ur), 2) * .004 + (h.zittern ?? 0) * .0025 * t * t * sin((h.zeit ?? 0) * (37 + 11 * e.r) + e.r * 30);
        const y1 = y * cos(sn) - z_ * sin(sn) * -1 * -1, z1 = z_ * cos(sn) + y * sin(sn), X1 = X * cos(sr) - y1 * sin(sr), y3 = X * sin(sr) + y1 * cos(sr); const c = 3 * (e.a + j * (nq + 1) + i); PO[c] = W0[0] + X1; PO[c + 1] = W0[1] + y3; PO[c + 2] = W0[2] + z1; } normalen(PO, NO, TA, e.a, nq, nl, sg); }
  }
  // ---------- Schnelle Fassung fuer die Grafikkarte: Haltungen beim Anlegen einmal ausrechnen, danach nur noch mischen
  const vS = FL.find(e => e.art === 3).a, vL = FL.find(e => e.sg === -1).a;
  function schwanz(h) { const la = kl(h.last ?? 1, -1, 12); stelleSchwanz(h, la); for (const n of ['position', 'normal']) { const a = geo.attributes[n]; a.clearUpdateRanges(); a.addUpdateRange(vS * 3, (N.v - vS) * 3); a.needsUpdate = true; } }
  function backen(stufen = 20) {
    const nF = vS - vRumpf, nH = fh.attributes.position.count, B = 2048, okt = (n, i) => { let x = n[i], y = n[i + 1], z = n[i + 2]; const l = abs(x) + abs(y) + abs(z) || 1; x /= l; y /= l; if (z < 0) { const a = (1 - abs(y)) * (x < 0 ? -1 : 1), b = (1 - abs(x)) * (y < 0 ? -1 : 1); x = a; y = b; } return Math.round((x * .5 + .5) * 4095) * 4096 + Math.round((y * .5 + .5) * 4095); };
    const tex = n => { const r = Math.ceil(n * stufen / B), d = new Float32Array(B * r * 4), t = new T.DataTexture(d, B, r, T.RGBAFormat, T.FloatType); t.needsUpdate = true; return t; }, tF = tex(nF), tH = tex(nH), kn = [];
    for (let k = 0; k < stufen; k++) { stelle({falt: k / (stufen - 1), vform: 4, last: 1}); let o = k * nF * 4, D = tF.image.data; for (let i = vRumpf; i < vS; i++, o += 4) { D[o] = PO[3 * i]; D[o + 1] = PO[3 * i + 1]; D[o + 2] = PO[3 * i + 2]; D[o + 3] = okt(NO, 3 * i); } const HP = fh.attributes.position.array, HN = fh.attributes.normal.array; o = k * nH * 4; D = tH.image.data; for (let i = 0; i < nH; i++, o += 4) { D[o] = HP[3 * i]; D[o + 1] = HP[3 * i + 1]; D[o + 2] = HP[3 * i + 2]; D[o + 3] = okt(HN, 3 * i); } }
    const gelenk = f => { const f2 = ss(0, 1, f), ph = mi(-8, -98, f2) * G, pu = mi(20, 66, f) * G; return A.Lh * cos(ph) + A.Lu * cos(pu); };
    const W = {seite: {value: [new T.Vector4, new T.Vector4]}, gel: {value: new T.Vector4(S[0], S[1], 0, 0)}, spitze: {value: 0}, kopf: {value: new T.Vector2}, heck: {value: 0}, stufen: {value: stufen}};
    const teil = (tx, von, n, mitte) => ({...W, pose: {value: tx}, bereich: {value: new T.Vector3(von, n, mitte)}});
    function haltung(h) { const la = kl(h.last ?? 1, -1, 12); [1, -1].forEach((sg, i) => { const f = kl((h.falt ?? 0) + (sg > 0 ? h.faltR ?? 0 : h.faltL ?? 0)); W.seite.value[i].set(f * (stufen - 1), (((h.vform ?? 4) - 4) + (h.schlag ?? 0) * 34) * (1 - f) * G, (((h.vform ?? 4) - 4) * .5 + (h.schlagH ?? h.schlag ?? 0) * 30 + (min(la, 6) - 1) * 1.6) * (1 - f) * G, gelenk(f)); }); W.spitze.value = (la - 1) * .0045 + (h.schlagV ?? 0) * -.01; W.heck.value = (h.sneig ?? 0) * G; W.kopf.value.set((h.kopfG ?? 0) * G, (h.kopfN ?? 0) * G); schwanz(h); }
    return {feder: teil(tF, vRumpf, nF, vL), flaut: teil(tH, 0, nH, 2 * (nu + 1) * (nc + 1)), rumpf: teil(tF, 1e9, 1, 0), haltung}; }
  return {geo, haut: hg, fluegelhaut: fh, stelle, backen, haut_: haut, dreiecke: N.i.length / 3, federn: setzen.length + FL.length, k, nRumpf, vRumpf};
}
