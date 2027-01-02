// Der Stuhl, nur Rechnung: Körpermaße, Sitzhaltung, Kippen, Bruch, Gewicht. Maße des Stuhls in Zentimetern (Beindicke in Millimetern), Haltung und Bild in Dezimetern.
const { sin, cos, tan, asin, acos, atan2, min, max, sqrt, hypot, PI } = Math, G = PI / 180;
export const klemme = (x, a, b) => min(b, max(a, x));

// h Sitzhöhe, t Sitztiefe, b Breite, l Winkel der Lehne zur Waagrechten, lh Höhe der Lehne, s Stellung der Beine nach außen (Grad), d Beindicke, rund 0 eckig bis 1 rund, mulde/bein/schwung 0 bis 1
export const START = { h: 57, t: 54, b: 44, l: 91, lh: 44, s: 1, d: 17, stoff: 'fichte', strebe: 0, rund: .3, mulde: .35, bein: .45, schwung: .35, farbe: 0 };
export const GRENZE = { h: [30, 62], t: [28, 60], l: [88, 126], s: [-4, 24], d: [12, 45], rund: [0, 1], mulde: [0, 1], bein: [0, 1], schwung: [0, 1], lh: [20, 62], b: [36, 60] };
export const STOFF = { fichte: { name: 'Fichte', dichte: .45, fest: 45 }, buche: { name: 'Buche', dichte: .72, fest: 92 }, stahl: { name: 'Stahlrohr', dichte: 7.85, fest: 235, wand: 1.5 } };
export const BRETT = .26, HINTEN = .35, SOLL_KIPP = 15, SOLL_LAST = 300;

// ---------- Form, die alle brauchen ----------
// Das Brett reicht HINTEN hinter die Lehnenlinie, dort stecken die Stäbe der Lehne, ohne dass man an sie stößt
export const ecke = c => 2 + 7 * (1 - c.rund) ** 2;                              // Exponent der Sitzform: 2 Ellipse, 9 fast Rechteck
export function beine(c) {                                                      // vier Beine: oben im Sitz, unten auf dem Boden. 0 hinten links, 1 hinten rechts, 2 vorn links, 3 vorn rechts
  const k = .7071 ** (2 / ecke(c)) * .86, a = c.t / 20, b = c.b / 20, y = c.h / 10 - BRETT, r = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = a + sx * a * k, z = sz * b * k; r.push({ sx, sz, oben: [x, y, z], unten: [x + sx * tan(c.s * G) * y, 0, z + sz * tan(c.s * .7 * G) * y] }); }
  return r;
}
export const ruecken = c => { const e = (c.l - 90) * G; return { e, u: [-sin(e), cos(e)], n: [cos(e), sin(e)], y: c.h / 10 }; };      // Vorderseite der Lehne: geht durch (0, h), u nach oben, n nach vorn

// ---------- Mensch ----------
// Anteile der Körpergröße (übliche Mittelwerte aus Körpermaß-Tabellen, gerundet)
export const M = { knoechel: .039, unter: .246, ober: .245, rumpf: .288, hals: .06, kopf: .066, oberarm: .172, unterarm: .15, hand: .1, fuss: .15, sitz: .052, po: .066, knie: .035, schulter: .058, huefteZ: .052, knieZ: .062, schulterZ: .118 };
export function sitze(c, H = 16.5) {
  const m = k => M[k] * H, R = ruecken(c), h = c.h / 10, t = c.t / 10, hy = h - c.mulde * .1 + m('sitz'), hx0 = (m('po') - (hy - h) * sin(R.e)) / cos(R.e), ver = m('knoechel') + m('unter');
  let ky = h + m('knie'), spalt = ky - ver, beta = 0; if (spalt < 0) { beta = min(14 * G, -spalt * .12); ky = m('knoechel') + m('unter') * cos(beta); spalt = 0; }
  const phi = asin(klemme((ky - hy) / m('ober'), -.3, .95)), weg = m('ober') * cos(phi), frei0 = hx0 + weg - m('knie') - t, vor = max(0, .12 - frei0), hx = hx0 + vor, frei = frei0 + vor;
  const huefte = [hx, hy], knie = [hx + weg, hy + m('ober') * sin(phi)], ferse = [knie[0] + m('unter') * sin(beta), knie[1] - m('unter') * cos(beta)];
  const stuetze = min(m('rumpf'), c.lh / 10 + .1), rund = asin(klemme((vor * cos(R.e) + .008 * H) / stuetze, 0, .62)), neig = R.e + rund, schulter = [hx - m('rumpf') * sin(neig), hy + m('rumpf') * cos(neig)];
  const mitte = [hx - m('rumpf') * .42 * sin(neig) - min(.55, vor * .35) * cos(neig), hy + m('rumpf') * .42 * cos(neig) - min(.5, vor * .3) * sin(neig)];
  return { H, huefte, knie, ferse, mitte, schulter, neig, rund, hals: neig * .5, kopf: klemme(neig * .28, -10 * G, 20 * G), spalt, phi, vor, frei, beta };
}
// Passt der Stuhl? Jeder Wert: 0 gut, negativ zu wenig, positiv zu viel
export function passt(c, H = 16.5) {
  const p = sitze(c, H), e = c.l, r = { p, h: 0, t: 0, l: 0 };
  if (p.spalt > .1) r.h = p.spalt / .1; else if (p.phi > 4 * G) r.h = -(p.phi / G - 4) / 2;
  if (p.vor > 0 || p.frei < .2) r.t = max(.6, (.2 - p.frei + p.vor) * 4); else if (p.frei > .95) r.t = -(p.frei - .95) * 4;
  if (e < 98) r.l = (e - 98) / 3; else if (e > 112) r.l = (e - 112) / 3;
  r.gut = !r.h && !r.t && !r.l; return r;
}
export const biege = (x, y, px, py, w) => { const C = cos(w), S = sin(w); return [px + (x - px) * C - (y - py) * S, py + (x - px) * S + (y - py) * C]; };
// Schwerpunkt von Mensch und Stuhl, Massenanteile der Körperteile nach üblichen Tabellen
export function schwerpunkt(c, p, kg0 = gewicht(c)) {
  const z = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], H = p.H, kg = 22 * (H / 10) ** 2, kopf = [p.schulter[0] - sin(p.hals) * .12 * H, p.schulter[1] + cos(p.hals) * .12 * H];
  const l = [[kopf, .081], [z(p.huefte, p.schulter, .5), .497], [z(p.schulter, p.knie, .45), .1], [z(p.huefte, p.knie, .43), .2], [z(p.knie, p.ferse, .55), .122], [[c.t / 20, c.h / 10], kg0 / kg]];
  let s = 0, x = 0, y = 0; for (const [q, m] of l) { s += m; x += q[0] * m; y += q[1] * m; } return [x / s, y / s];
}
export function kippen(c, p = sitze(c)) {                                        // Ab welchem Winkel liegt das Gewicht hinter den Hinterbeinen?
  const b = beine(c)[0].unten[0], [x, y] = schwerpunkt(c, p); return { dreh: b, x, y, winkel: atan2(x - b, y) / G };
}
export const kopfVor = w => klemme((w - 45 * G) * 1.3, 0, 55 * G);                // Im Fallen zieht sie den Kopf ein
export function liegt(c, p) {                                                    // größter Winkel, bei dem noch nichts im Boden steckt
  const D = beine(c)[0].unten[0], R = ruecken(c), o = c.lh / 10, H = p.H; let w = 20 * G;
  for (; w < 130 * G; w += .25 * G) {
    const f = p.hals - kopfVor(w), hals = [p.schulter[0] - sin(f) * M.hals * H, p.schulter[1] + cos(f) * M.hals * H], g = f - .2 * kopfVor(w), kopf = [hals[0] - sin(g) * M.kopf * H, hals[1] + cos(g) * M.kopf * H];
    const ps = [[R.u[0] * o - .36, R.y + R.u[1] * o, .02], [...kopf, .062 * H], [...p.schulter, .066 * H], [...p.huefte, .068 * H]]; if (ps.some(([x, y, r]) => biege(x, y, D, 0, w)[1] < r)) break;
  } return w - .25 * G;
}

// ---------- Hält er? ----------
// Spannung oben im Bein: Die Beine wollen auseinander, der Boden hält sie zum Teil durch Reibung, dazu drückt die Last etwas zur Seite. Streben verkürzen das Stück, das sich biegt.
export function spannung(c, kg) {
  const S = STOFF[c.stoff], N = kg * 9.81 / 4, L = c.h / 100, dr = tan(Math.abs(c.s) * G) * 1.22, hebel = (.6 * dr + .15) * (c.strebe ? .45 : 1), d = c.d, i = S.wand ? max(0, d - 2 * S.wand) : 0, W = PI / 32 * (d ** 4 - i ** 4) / d, A = PI / 4 * (d * d - i * i);
  return (N * L * 1000 * hebel / W + N / A) / S.fest;                           // 1 heißt: bricht
}
export const bruchlast = c => 100 / spannung(c, 100);
export function gestell(c) { const S = STOFF[c.stoff], d = c.d / 10, i = S.wand ? max(0, d - .2 * S.wand) : 0, A = PI / 4 * (d * d - i * i) * (1 - .25 * c.bein * (S.wand ? 0 : 1)), L = 4 * c.h / cos(c.s * G) + 2 * c.lh + (c.strebe ? 2 * c.t * .8 + c.b * .7 : 0); return A * L * S.dichte / 1000; }
export const gewicht = c => gestell(c) + (c.t + 10 * HINTEN) * c.b * (1 - .2 * c.rund) * 2.2 * .72 / 1000 + c.b * .9 * max(6, c.lh - 10) * 1.1 * .72 / 1000;
