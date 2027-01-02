// Zierrat nur für das schwarze Auto im Crashtest: Turbinenfelgen und mehr Chrom. Eigener Entwurf. Alles liegt auf der Oberfläche auf, an der Türfuge geteilt.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher } from './buehne.js';
import { MASS as M, flaeche, linieOben, linieUnten, OBEN } from './koerper.js';
const { sin, cos, PI, abs, min, max, asin } = Math, z = flaeche.seiteZ, V = q => new T.Vector3(...q), reihe = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), quer = g => g.rotateX(PI / 2), laengs = g => g.rotateZ(PI / 2);
const rohr = (p, d, n = 40, k = 8) => new T.TubeGeometry(new T.CatmullRomCurve3(p.map(V), false, 'centripetal'), n, d, k);
function gitter(f, n, k, um) {      // Fläche aus f(u, v), um: Umlaufsinn tauschen
  const p = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { p.push(...f(i / n, j / k)); if (i < n && j < k) { const a = i * (k + 1) + j, b = a + k + 1; um ? ix.push(a, a + 1, b, a + 1, b + 1, b) : ix.push(a, b, a + 1, a + 1, b, b + 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
// ---------- Felge: 20 geschwungene Schaufeln zwischen Nabe und poliertem Ring, Ring mit Nieten, Flügelmutter ----------
export function felge(r, s, st, m) {
  const dr = (k, mat) => m(r, quer(dreher(s > 0 ? k : k.map(([a, b]) => [a, -b]).reverse(), 72)), mat), N = 20;
  for (let i = 0; i < N; i++) { const w0 = i / N * 2 * PI, n = 10, ecke = t => { const q = .060 + .134 * t, w = w0 + s * .62 * t * t, d = .0032 / q * (1 + .8 * t), h = .060 + .022 * t - .030 * sin(t * PI) * .6, tief = .034 + .010 * t, kipp = s * .10 * (1 - .5 * t); return [[w - d, h], [w + d, h], [w + d + kipp, h - tief], [w - d + kipp, h - tief]].map(([a, b]) => [q * cos(a), q * sin(a), s * b]); };
    for (let e = 0; e < 4; e++) m(r, gitter((u, v) => { const k = ecke(u), a = k[e], b = k[(e + 1) % 4]; return a.map((q, i) => q + (b[i] - q) * v); }, n, 1, s > 0), st.chrom); }
  dr([[.188, .046], [.188, .084], [.192, .092], [.208, .096], [.220, .094], [.224, .086], [.216, .070]], st.chrom); dr([[.186, .082], [.190, .0905], [.194, .0935], [.196, .0915]], st.lack);
  for (let i = 0; i < 30; i++) { const w = i / 30 * 2 * PI; m(r, new T.SphereGeometry(.0042, 8, 6), st.stahl, .207 * cos(w), .207 * sin(w), s * .0955); }
  dr([[.066, .020], [.068, .062], [.064, .074], [.056, .078], [.050, .078]], st.chrom); dr([[.052, .076], [.050, .083], [.036, .085], [.032, .083]], st.lack); dr([[.034, .080], [.033, .096], [.026, .108], [.014, .116], [0, .118]], st.chrom);
  for (let i = 0; i < 3; i++) { const g = new T.Shape(); g.moveTo(.018, -.011); g.quadraticCurveTo(.040, -.014, .060, -.007); g.quadraticCurveTo(.068, 0, .060, .007); g.quadraticCurveTo(.040, .008, .018, .011); g.closePath(); const e = m(r, new T.ExtrudeGeometry(g, { depth: .007, bevelEnabled: true, bevelSize: .0025, bevelThickness: .0025, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -.0035), st.chrom, 0, 0, s * .098); e.rotation.z = i / 3 * 2 * PI + PI / 2; }
}
// ---------- Chrom: Gruppen wie in chrom.js, dazu Dach und Auspuff ----------
export function mehrChrom(st, m) {
  const G = {}; for (const n of ['blech', 'haube', 'klappe', 'tuerR', 'tuerL', 'dach', 'auspuff']) { G[n] = new T.Group(); G[n].userData.teil = n === 'auspuff' ? n : 'an_' + n; } const C = st.chrom, blech = G.blech;
  const kante = x => { let b = [0, 0]; for (let a = .55; a < .85; a += .004) { const p = flaeche.flanke(x, a); if (p[1] > b[0]) b = [p[1], p[2]]; } return b; }, ende = (y, c) => { let lo = 1.7, hi = -M.heck; for (let i = 0; i < 24; i++) { const x = (lo + hi) / 2; z(-x, y) > abs(c) ? lo = x : hi = x; } return -lo; };
  for (const s of [1, -1]) {
    const tuer = s > 0 ? G.tuerR : G.tuerL, auf = (x, y, h = .004) => [x, y, s * (z(x, y) + h)], blatt = (o, f, n, k) => m(o, gitter(f, n, k, s > 0), C);
    // Gürtellinie: vom Scheinwerfer unter den Fenstern entlang bis zur Flosse
    const sanft = (a, b, x) => { const k = max(0, min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, guertel = x => { const k = max(sanft(.95, 1.7, x), sanft(-.9, -1.7, x)); let a = .5, b = .846; for (let i = 0; i < 22; i++) { const q = (a + b) / 2; flaeche.flanke(x, q)[1] < .905 ? a = q : b = q; } let c = [0, 0]; for (let q = .55; q < .85; q += .004) { const y = flaeche.flanke(x, q)[1]; if (y > c[0]) c = [y, q]; } const p = flaeche.flanke(x, a + (c[1] - a) * k); return [x, p[1] + .002 + .001 * k, s * (p[2] + .002)]; };
    for (const [o, a, b] of [[blech, -1.72, -.475], [tuer, -.46, .795], [blech, .822, 2.04]]) m(o, rohr(reihe(a, b, 22).map(guertel), .009, 70), C);
    // Schweller: gerippter Kasten unter der Tür, deckt den Längsträger ab
    { const p = [[.77, .180]]; for (let i = 0; i <= 36; i++) p.push([.847 + .010 * abs(sin(i / 12 * PI)) ** .7, .182 + .088 * i / 36]); p.push([.77, .274]); const f = new T.Shape((s > 0 ? p : p.map(([a, b]) => [-a, b]).reverse()).map(q => new T.Vector2(...q))); m(blech, new T.ExtrudeGeometry(f, { depth: 1.970, bevelEnabled: false }).rotateY(-PI / 2).translate(.992, 0, 0), C); }
    // Steinschlagblech vor dem Hinterrad, der Rundung nach
    blatt(blech, (u, v) => { const y = .272 + .298 * v, r = .412 + (.150 * (1 - v) ** .8 + .012) * (1 - u), w = asin((y - M.rad) / .412); return auf(M.hinten + r * cos(w), y, .005 + .004 * abs(sin(v * 7 * PI)) * min(1, u * 12, (1 - u) * 12)); }, 24, 56);
    // Ringe um die Radausschnitte
    m(blech, rohr(reihe(-.16, PI + .16, 40).map(w => auf(M.vorn + .398 * cos(w), M.rad + .398 * sin(w), .001)), .0085, 120), C); { const w = asin(.235 / .404); m(blech, rohr([...reihe(-.16, w, 12).map(a => auf(M.hinten + .404 * cos(a), M.rad + .404 * sin(a), .001)), ...reihe(.9, -.9, 10).map(q => auf(M.hinten + q * .404 * cos(w), M.rad + .235, .001)), ...reihe(PI - w, PI + .16, 12).map(a => auf(M.hinten + .404 * cos(a), M.rad + .404 * sin(a), .001))], .0085, 140), C); }
    // Gerippter Pfeil zwischen den Zierleisten, öffnet sich zum Heck
    blatt(blech, (u, v) => { const x = -1.06 - 1.27 * u, o = linieOben(x) - .012, n = linieUnten(x) + .012, q = min(1, u * 5) ** .7, c = (o + n) / 2; return auf(x, c + (v - .5) * (o - n) * q, .003 + .005 * abs(sin(v * 5 * PI)) * q); }, 50, 30);
    // Streben auf der Haube, Regenleiste am Dach, Ring um den Scheinwerfer, Auspuffblende
    m(G.haube, rohr(reihe(1.10, 2.06, 12).map(x => { const q = .30 + .10 * (x - 1.1); return [x, flaeche.deckHoehe(x, q) + .003, s * q]; }), .0075, 50), C);
    m(G.dach, rohr(reihe(-1.0, .27, 24).map(x => { const o = flaeche.haus(x, 1)[1], y = min(OBEN + .018, .85 + (o - .85) * .955); let a = .2, b = 1; for (let i = 0; i < 24; i++) { const k = (a + b) / 2; flaeche.haus(x, k)[1] < y ? a = k : b = k; } const p = flaeche.haus(x, a); return [x, p[1] + .002, s * (p[2] + .003)]; }), .0085, 70), C);
    m(blech, laengs(new T.TorusGeometry(.149, .0095, 12, 64).rotateX(PI / 2)), C, 2.268, .715, s * .655); 
    // Heck: drei Leisten zwischen den Leuchten, an der Klappe geteilt
    for (const y of [.715, .745, .775]) m(blech, rohr(reihe(.535, .60, 3).map(c => [ende(y, c) - .003, y, s * c]), .0075, 8), C);
  }
  for (const y of [.715, .745, .775]) m(G.klappe, rohr(reihe(-.512, .512, 20).map(c => [ende(y, c) - .003, y, c]), .0075, 50), C);
  m(G.auspuff, laengs(dreher([[.032, -.11], [.040, -.10], [.042, .0], [.046, .10], [.042, .104], [.036, .10], [.034, .0], [.032, -.11]], 36)), C, -2.49, .27, .46);
  return G;
}
