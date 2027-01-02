// Zierrat im Stil der 1950er-Jahre, selbst entworfen: Stoßstangen, Grill, Scheinwerfer, Rücklichter, Zierleisten, Spiegel, Haubenfigur. Jede Gruppe hängt an einem Teil der Hülle.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher } from './buehne.js';
import { MASS as M, flaeche, linieOben, linieUnten } from './koerper.js';
const { sin, cos, PI, abs, min, max, sqrt } = Math;
export function chrom(st, m, { paar, rohr, kasten, platte, quer, laengs, walze }) {
  const G = {}; for (const n of ['blech', 'haube', 'klappe', 'tuerR', 'tuerL']) G[n] = new T.Group(); const z = flaeche.seiteZ, reihe = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const aussen = l => { let v = 0; for (let i = 1; i < l.length; i++) v += (l[i][0] + l[i - 1][0]) * (l[i][1] - l[i - 1][1]); return v < 0 ? [...l].reverse() : l; }, vorn = l => laengs(dreher(aussen(l.map(([r, h]) => [r, -h])), 56)), kugel = (o, mat, x, y, zz, a, b, c) => { const e = m(o, new T.SphereGeometry(1, 40, 28), mat, x, y, zz); e.scale.set(a, b, c); return e; };      // vorn(): Drehkörper um die Fahrtrichtung, [Radius, x]
  // Stoßstangen: breites Band, das um die Ecken läuft, mit runden Hörnern
  const band = (p, h, d) => gezogen(new T.CatmullRomCurve3(p.map(q => new T.Vector3(...q)), false, 'centripetal'), 110, h, d);
  const B = [[1.83, .40, -.945], [2.04, .40, -.930], [2.27, .40, -.80], [2.385, .40, -.45], [2.41, .40, 0], [2.385, .40, .45], [2.27, .40, .80], [2.04, .40, .930], [1.83, .40, .945]]; m(G.blech, band(B, .062, .028), st.chrom); m(G.blech, band(B.slice(2, 7).map(([x, , c]) => [x + .012, .435, c]), .012, .014), st.chrom);
  const H = [[-1.92, .42, -.93], [-2.2, .42, -.91], [-2.47, .42, -.74], [-2.545, .42, -.40], [-2.56, .42, 0], [-2.545, .42, .40], [-2.47, .42, .74], [-2.2, .42, .91], [-1.92, .42, .93]]; m(G.blech, band(H, .062, .028), st.chrom);
  paar(s => { m(G.blech, vorn([[0, .078], [.022, .076], [.042, .066], [.056, .046], [.062, .018], [.062, -.04], [.05, -.06]]), st.chrom, 2.36, .425, s * .36); const e = m(G.blech, kasten(.05, .19, .062, .024), st.chrom, -2.575, .44, s * .36); e.rotation.z = .02;
    // Scheinwerfer in runden Töpfen mit Schirm
    const y = .715, c = .655; m(G.blech, vorn([[.128, -.34], [.140, -.15], [.146, .0], [.148, .045], [.140, .055], [.128, .040]]), st.lack, 2.235, y, s * c); m(G.blech, vorn([[.140, .036], [.143, .055], [.134, .070], [.120, .066], [.114, .050]]), st.chrom, 2.235, y, s * c); m(G.blech, streuglas(.119), st.linse, 2.281, y, s * c); m(G.blech, vorn([[0, .097], [.014, .096], [.017, .092], [.017, .080]]), st.chrom, 2.235, y, s * c);
    { const t = 28, p = [], f = (i, k) => { const w = (.12 + .76 * i / t) * PI, l = .055 + .075 * sin(w) ** 2 * k; return [2.235 + (k ? l : .03), y + .150 * sin(w) + (k ? .004 : 0), s * c + .150 * cos(w)]; }; for (let i = 0; i < t; i++) { const [a, b, d, e] = [f(i, 0), f(i + 1, 0), f(i + 1, 1), f(i, 1)]; p.push(...a, ...b, ...d, ...a, ...d, ...e); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); m(G.blech, g, st.lack2); m(G.blech, rohr(reihe(0, t, 14).map(i => f(i, 1)), .006, 40, 8), st.chrom); }
    kugel(G.blech, st.blink, 2.262, .505, s * .655, .035, .036, .058); m(G.blech, vorn([[.052, -.02], [.058, .0], [.054, .014], [.045, .010]]), st.chrom, 2.245, .505, s * .655).scale.set(1, .85, 1.25);
    // Rücklichter in den Flossen: runde rote Gläser im Chromring, darunter Blinker und Rückstrahler
    const hy = .905, hz = .735, hinten = l => laengs(dreher(aussen(l), 48)); m(G.blech, vorn([[.060, .30], [.074, .10], [.078, .0], [.074, -.02]].reverse()), st.lack, -2.44, hy, s * hz); m(G.blech, hinten([[.052, -.02], [.072, -.02], [.080, .0], [.080, .025], [.070, .035], [.055, .03]]), st.chrom, -2.455, hy, s * hz); m(G.blech, hinten([[.066, .02], [.063, .035], [.052, .052], [.030, .063], [0, .067]]), st.rot, -2.455, hy, s * hz);
    for (const [y, r, mat] of [[.735, .036, st.blink], [.655, .030, st.rot2]]) { m(G.blech, hinten([[r - .004, -.02], [r + .008, -.02], [r + .010, 0], [r + .004, .008], [r - .004, .004]]), st.chrom, -2.452, y, s * .655); m(G.blech, hinten([[r, 0], [r * .8, .010], [r * .4, .015], [0, .016]]), mat, -2.452, y, s * .655); }
    kugel(G.blech, st.blink, 1.02, .80, s * (z(1.02, .80) + .001), .024, .010, .008);      // Blinker an der Seite
    // Chromkante auf der Flosse
    m(G.blech, rohr(reihe(-2.40, -1.0, 16).map(x => { let best = [0, 0]; for (let a = .55; a < .85; a += .004) { const p = flaeche.flanke(x, a); if (p[1] > best[0]) best = [p[1], p[2]]; } return [x, best[0] + .002, s * best[1]]; }), .0075, 60, 8), st.chrom);
    // Zierleisten: vorn eine Spitze, nach hinten zwei Linien. An der Türfuge geteilt
    const tuer = G[s > 0 ? 'tuerR' : 'tuerL'], leiste = (o, f, a, b) => m(o, rohr(reihe(a, b, 14).map(x => [x, f(x), s * (z(x, f(x)) + .003)]), .0095, 50, 8), st.chrom); for (const f of [linieOben, linieUnten]) { leiste(G.blech, f, -2.38, -.475); leiste(tuer, f, -.46, .845); leiste(G.blech, f, .86, 1.30); } m(G.blech, rohr([[1.29, .714, s * (z(1.29, .714) + .003)], [1.38, .714, s * (z(1.38, .714) + .003)], [1.47, .714, s * (z(1.47, .714) + .002)], [1.53, .714, s * (z(1.53, .714) - .014)]], .0115, 24, 10), st.chrom);
    for (const [o, a, b] of [[G.blech, -.96, -.48], [tuer, -.42, .76], [G.blech, .87, .98]]) m(o, rohr(reihe(a, b, 6).map(x => [x, .235, s * (z(x, .235) + .002)]), .012, 20, 8), st.chrom);
    m(tuer, kasten(.17, .020, .018, .008), st.chrom, -.29, .845, s * (z(-.29, .845) + .022)); for (const x of [-.36, -.22]) m(tuer, kasten(.022, .018, .03, .006), st.chrom, x, .845, s * (z(x, .845) + .008));
    // Runder Spiegel auf schlankem Fuß
    m(tuer, rohr([[.62, .965, s * .85], [.625, 1.02, s * .89], [.63, 1.06, s * .915]], .008, 14, 10), st.chrom); m(tuer, vorn([[0, .075], [.03, .066], [.055, .04], [.066, .0], [.063, -.006], [0, -.004]]), st.chrom, .625, 1.075, s * .925); m(tuer, vorn([[0, -.004], [.058, -.004], [.058, -.007], [0, -.008]]), st.spiegel, .625, 1.075, s * .925); });
  // Grill: ovaler Rahmen, senkrechte Stäbe, in der Mitte eine Kugel
  const nase = (y, c) => { let lo = 1.7, hi = M.bug; for (let i = 0; i < 26; i++) { const x = (lo + hi) / 2; z(x, y) > abs(c) ? lo = x : hi = x; } return lo; };
  m(G.blech, new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 44 }, (_, i) => { const w = i / 44 * 2 * PI, c = .56 * Math.sign(cos(w)) * abs(cos(w)) ** .7, y = .53 + .108 * Math.sign(sin(w)) * abs(sin(w)) ** .7; return new T.Vector3(nase(y, c) + .008, y, c); }), true), 140, .015, 10, true), st.chrom);
  for (let i = -9; i <= 9; i++) { const c = i * .055, h = .098 * (1 - (c / .57) ** 4); m(G.blech, rohr([[nase(.53, c) + .004, .53 - h, c], [nase(.53, c) + .022, .53, c], [nase(.53, c) + .004, .53 + h, c]], .0085, 12, 10), st.chrom); } m(G.blech, rohr([[nase(.53, .54), .53, -.54], [nase(.53, .3) + .02, .53, -.3], [M.bug + .025, .53, 0], [nase(.53, .3) + .02, .53, .3], [nase(.53, .54), .53, .54]], .013, 50, 10), st.chrom);
  // Leiste und flaches Zeichen auf der Haube: Eine Figur mit Spitze wäre heute für Fußgänger zu gefährlich
  const hy = x => flaeche.deckHoehe(x, .001); m(G.haube, rohr(reihe(1.04, 2.05, 10).map(x => [x, hy(x) + .003, 0]), .007, 40, 8), st.chrom); kugel(G.blech, st.chrom, 2.262, .735, 0, .014, .034, .034); kugel(G.blech, st.rot, 2.272, .735, 0, .010, .020, .020); m(G.blech, kasten(.012, .10, .44, .004), st.schild, 2.448, .40, 0);
  // Scheibenwischer
  for (const [z0, z1] of [[-.52, -.06], [.06, .52]]) { const q = (z, a) => { const y = .935 + a, x = .985 - a * .82; return [x + .02 - .10 * (z / .6) ** 2, y, z]; }; m(G.blech, rohr([q(z0, .0), q((z0 + z1) / 2, .025), q(z1, .035)], .006, 14, 8), st.gummi2); }
  m(G.klappe, kasten(.012, .10, .44, .004), st.schild, -2.458, .60, 0); m(G.klappe, rohr([[-2.462, .665, -.24], [-2.468, .68, 0], [-2.462, .665, .24]], .008, 20, 8), st.chrom); m(G.klappe, platte([[-.03, -.012], [.03, 0], [-.03, .012]], .20, .004), st.chrom, -2.465, .80, 0); m(G.klappe, kasten(.012, .035, .10, .005), st.linse2, -2.462, .505, 0);
  return G;
}
// Glas eines runden Scheinwerfers: gewölbt, mit senkrechten Rillen, die das Licht nach links und rechts verteilen
function streuglas(R, n = 72, k = 22) {
  const hoehe = (y, z) => { const q = min(1, (y * y + z * z) / (R * R)); return .048 * sqrt(max(0, 1 - q * .92)) - .012 + .0022 * abs(cos(z / .0125 * PI / 2)) * (1 - q ** 6); }, p = [], ix = []; for (let i = 0; i <= k; i++) for (let j = 0; j < n; j++) { const w = j / n * 2 * PI, r = R * i / k, y = r * sin(w), z = r * cos(w); p.push(hoehe(y, z), y, z); if (i < k) { const a = i * n + j, b = i * n + (j + 1) % n; ix.push(a, b, b + n, a, b + n, a + n); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getX(n * 3) < 0) { ix.reverse(); g.setIndex(ix); g.computeVertexNormals(); } return g;
}
// Band mit elliptischem Querschnitt: h hoch, d tief, immer senkrecht stehend
function gezogen(k, n, h, d, q = 20) {
  const p = [], nn = [], ix = [], hoch = new T.Vector3(0, 1, 0); for (let i = 0; i <= n; i++) { const u = i / n, o = k.getPointAt(u), t = k.getTangentAt(u), s = t.clone().cross(hoch).normalize(), e = sqrt(max(.0004, 1 - (1 - min(1, min(u, 1 - u) * n / 4)) ** 2)); for (let j = 0; j <= q; j++) { const w = j / q * 2 * PI, a = Math.sign(cos(w)) * abs(cos(w)) ** .8, b = Math.sign(sin(w)) * abs(sin(w)) ** .8; p.push(o.x + s.x * d * a * e, o.y + h * b * e, o.z + s.z * d * a * e); const v = new T.Vector3(s.x * cos(w) / d, sin(w) / h, s.z * cos(w) / d).normalize(); nn.push(v.x, v.y, v.z); if (i < n && j < q) { const c = i * (q + 1) + j; ix.push(c, c + q + 1, c + 1, c + 1, c + q + 1, c + q + 2); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setIndex(ix); return g;
}
