// Setzt alles zusammen: Körper und Kopf aus demselben Ton, in groben und feinen Stücken. Dazu Gewicht, Schwerpunkt und Standfläche.
import { Vector3, Quaternion, Matrix4 } from '../saturn-v/lib/three.module.min.js';
import { massen } from './masse.js';
import { kopfmassen } from './kopf.js';
import { haut, huelle, bewege } from './haut.js';
import { V } from './skelett.js';
import { bekleide } from './kleidung.js';
const { min, max, hypot, abs } = Math, Q0 = new Quaternion();
const nahe = (p, c, r) => { const q = p.t ? p.c : [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2, (p.a[2] + p.b[2]) / 2], R = p.t ? max(...p.r) : hypot(p.a[0] - p.b[0], p.a[1] - p.b[1], p.a[2] - p.b[2]) / 2 + max(p.ra, p.rb); return hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]) < r + R + p.s * 5; }, nahD = (d, c, r) => hypot(d.c[0] - c[0], d.c[1] - c[1], d.c[2] - c[2]) < r + d.r, wuerfel = (c, r, h) => [...c.map(x => x - r - h * 2), ...c.map(x => x + r + h * 2)];
// Der Kopf richtet sich nach dem Körper: gleiche Kopfhöhe, gleicher Hals
export const kopfmass = (k, g) => ({ ...g, kh: k.kopf, halsb: k.halsu / Math.PI, hals: k.hals * 1.4 });
export const kopfkugel = g => [[0, g.kh * .05, .01], g.kh * .0632 + .02];
// Alles wird in Stücken gerechnet: Ein Erzeuger hält nach jedem Stück an, damit die Seite beim feinen Modellieren nicht stockt
export const ganz = e => { let r; do r = e.next(); while (!r.done); return r.value; };
// Kopf für sich, in eigenem Achsenkreuz. koerper: Massen des Körpers in Kopfnähe, damit der Hals ohne Naht weitergeht
export const kopf = (...a) => ganz(kopfG(...a));
export function* kopfG(g, K, koerper, { grob = 0, beulen = [] } = {}) {
  const [c, r] = kopfkugel(g), P = K.P.concat(koerper.filter(p => nahe(p, c, r))), D = K.D.concat(beulen), teile = [], o = K.orte, u = .1, gr = K.gr, ez = o.zA * u + .05 * gr, st = grob ? [] : [[[o.ax * u, g.auge * u + .03 * gr, ez], .1 * g.ab + .03 * gr, .0105], [[-o.ax * u, g.auge * u + .03 * gr, ez], .1 * g.ab + .03 * gr, .0105], [[0, ((g.nase + g.mund) / 2 - .55 * gr) * u, o.zl * u + .02], max(.5 * gr, (g.nase - g.mund) * .05 + .36 * gr, g.mb * .05 + .17 * gr), .0135], [[(g.jb / 2 + .2) * u, g.oy * u, -.13 * gr], .034 * g.oh + .2 * gr, .0155], [[-(g.jb / 2 + .2) * u, g.oy * u, -.13 * gr], .034 * g.oh + .2 * gr, .0155]], h = [.034, .05, .085][grob] * gr, opt = { schnitte: K.C, linsen: K.LI };
  const KA = huelle(P); for (let i = 0; i < 3; i++) { KA[i] = max(KA[i], c[i] - r - h * 2); KA[i + 3] = min(KA[i + 3], c[i] + r + h * 2); } teile.push(haut(P, D, KA, h, { ...opt, innen: [...c, r], aussen: st.map(([a, b]) => [...a, b - h * 2.3, b - .006]) })); for (let [a, b, f] of st) { yield; f *= gr; teile.push(haut(P.filter(p => nahe(p, a, b)), D.filter(d => nahD(d, a, b)), wuerfel(a, b, f), f, { ...opt, innen: [...a, b] })); } return teile;
}
export const haare = (K, grob = 0) => [...(K.Hb.length ? [haut(K.Hb, [], K.Hk, [.031, .05, .08][grob] * K.gr, { form: K.Hf })] : []), ...(K.Hr.length ? [haut(K.Hr, [], huelle(K.Hr), [.03, .05, .08][grob] * K.gr)] : [])];
export function feine(k, J) { const l = []; for (const n of ['l', 'r']) { const A = J.arm[n], B = J.bein[n], h = k.hand * .1, f = k.fuss * .1; l.push(['hand' + n, A.W.clone().addScaledVector(A.hy, .5 * h), .66 * h]); l.push(['fuss' + n, V(0, -J.l.knoech * .04, .25 * f).applyQuaternion(B.fq).add(B.F), .66 * f]); } return l; }
// Körper ohne Kopf
export const koerper = (...a) => ganz(koerperG(...a));
export function* koerperG(k, h, g, K, { grob = 0, block = null, beulen = [], haende = true } = {}) {
  const { J, P, e } = massen(k, h), KP = bewege(K.P, J.kq, J.kinn), [kc, kr] = kopfkugel(g), kw = V(...kc).applyQuaternion(J.kq).add(J.kinn), alle = P.concat(KP), D = beulen.map(b => heften(J, b)), m = J.l.m, H = [.115, .17, .26][grob] * max(.55, min(1.15, m)), fh = [.055, .08, .14][grob] * max(.5, min(1.1, m)), K2 = haende ? feine(k, J) : [], teile = [], opt = { block, boden: 0 };
  const box = huelle(alle); box[1] = max(box[1], -H * 2.2); const aussen = K2.map(([, c, r]) => [c.x, c.y, c.z, r - H * 1.8, r - .01]); aussen.push([kw.x, kw.y, kw.z, kr - H * 1.8, kr - .01]); const haupt = haut(alle, D, box, H, { ...opt, aussen, messen: true }); teile.push(haupt);
  for (const [n, c, r] of K2) { yield; const q = n[0] === 'f' ? fh * 1.15 : fh, a = [c.x, c.y, c.z], w = wuerfel(a, r, q); w[1] = max(w[1], -q * 2.2); teile.push(haut(alle.filter(p => nahe(p, a, r)), D.filter(d => nahD(d, a, r)), w, q, { ...opt, innen: [...a, r] })); }
  const boden = [], an = (x, y, z) => { if (y < .06 || block && abs(y - block.y) < .05 && abs(x - block.x) <= block.a + .05 && abs(z - block.z) <= block.c + .05) boden.push([x, z]); }; for (const t of teile) for (let i = 0; i < t.P.length; i += 3) an(t.P[i], t.P[i + 1], t.P[i + 2]);
  yield; for (let i = 0; i < teile.length; i++) if (!i || K2[i - 1][0][0] === 'h') bekleide(k, J, P, teile[i], kw, kr);
  const F = umhuelle(boden), M = haupt.mitte || [0, 0, 0], kv = .46 * g.kb * g.kt * g.kh / 1000, km = V(0, g.kh * .055, 0).applyQuaternion(J.kq).add(J.kinn).toArray(), sp = M.map((x, i) => (x * haupt.vol + km[i] * kv) / (haupt.vol + kv)); return { J, P, e, teile, vol: haupt.vol + kv, sp, flaeche: F, rand: abstandInnen(F, [sp[0], sp[2]]), hals: bewege(P.filter(p => nahe(p, [kw.x, kw.y, kw.z], kr)), J.kq, J.kinn, true) };
}
// Achsenkreuz jedes Glieds, damit aufgetragener Ton mitwandert
export function rahmen(J, n) { const x = (o, y, z) => { y = y.clone().normalize(); const X = y.clone().cross(z).normalize(); return { o, q: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(X, y, X.clone().cross(y))) }; }; const s = n[1], A = s && J.arm[s], B = s && J.bein[s]; switch (n[0]) { case 'P': return { o: J.P, q: J.pq }; case 'T': return { o: J.T, q: J.tq }; case 'B': return { o: J.B, q: J.bq }; case 'N': return { o: J.N, q: J.nq }; case 'K': return { o: J.kinn, q: J.kq }; case 'o': return x(A.S, A.E.clone().sub(A.S), A.pol); case 'u': return x(A.E, A.W.clone().sub(A.E), A.hn); case 'h': return x(A.W, A.hy, A.hn); case 'O': return x(B.H, B.K.clone().sub(B.H), B.pol); case 'U': return x(B.K, B.F.clone().sub(B.K), B.pol); case 'F': return { o: B.F, q: B.fq }; } }
export const laenge = (J, g) => J.k.rumpf && .1 * ({ o: J.l.oberarm, u: J.l.unterarm, O: J.l.ober, U: J.l.unter }[g[0]] || J.k.rumpf), heften = (J, b) => { const R = rahmen(J, b.g), m = J.l.m, c = new Vector3(b.p[0] * m, b.p[1] * laenge(J, b.g), b.p[2] * m).applyQuaternion(R.q).add(R.o); return { c: [c.x, c.y, c.z], r: b.r * m, a: b.a * m }; };
export function umhuelle(p) { if (p.length < 3) return p; p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const q = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), h = l => { const o = []; for (const x of l) { while (o.length > 1 && q(o.at(-2), o.at(-1), x) <= 0) o.pop(); o.push(x); } o.pop(); return o; }; return h(p).concat(h(p.reverse())); }
// wie weit liegt der Punkt innerhalb (positiv) oder außerhalb (negativ) der Standfläche
export function abstandInnen(F, p) { if (F.length < 3) return -9; let m = 9e9; for (let i = 0; i < F.length; i++) { const a = F[i], b = F[(i + 1) % F.length], l = hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; m = min(m, ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l); } return m; }
