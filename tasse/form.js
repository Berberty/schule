// Baut die Tasse als hohlen Körper: außen, Lippe, innen, Boden, Fuß, Henkel, Untertasse, Getränk.
import * as T from '../saturn-v/lib/three.module.min.js';
import { radius, quer, aussen, innen, innenR, sockel, hoeheY, uVon, bodenU, fuellY, henkel, standR, klemme, sanft, mix } from './masse.js';
import { Glasur } from './glasur.js';
const { sin, cos, abs, min, max, PI, hypot, sqrt } = Math, V = (x, y, z) => new T.Vector3(x, y, z);
// Fläche aus Ringen: R[i][j] = [x, y, z], uv [u, v]. Die Naht teilt sich die Normalen
function ringe(R, uv, zu = true) {
  const m = R.length, n = R[0].length, p = new Float32Array(m * n * 3), t = new Float32Array(m * n * 2), ix = []; let o = 0, q = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = R[i][j]; p[o++] = a[0]; p[o++] = a[1]; p[o++] = a[2]; const b = uv(i, j); t[q++] = b[0]; t[q++] = b[1]; }
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + n; ix.push(a, a + 1, b, b, a + 1, b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('uv', new T.BufferAttribute(t, 2)); g.setIndex(ix); g.computeVertexNormals();
  if (zu) { const N = g.attributes.normal; for (let i = 0; i < m; i++) { const a = i * n, b = a + n - 1, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } } return g;
}
const rund = (n, f) => Array.from({ length: n + 1 }, (_, j) => f(j / n * 2 * PI));
export class Tasse {
  constructor(o, schatten = true, ot = o) {
    this.g = new T.Group(); o.add(this.g); this.tg = new T.Group(); ot.add(this.tg); this.gl = new Glasur(); const M = this.gl.M, e = (n, m) => { const x = this[n] = new T.Mesh(new T.BufferGeometry(), m); x.castShadow = x.receiveShadow = schatten; x.userData.teil = { koerper: 'form', kern: 'form', fuss: 'fuss', griff: 'henkel', griff2: 'henkel', teller: 'fuss', tellerfuss: 'fuss', tee: 'form' }[n]; (n.startsWith('teller') ? this.tg : this.g).add(x); return x; };
    e('koerper', M.aussen); e('kern', M.innen); e('fuss', M.ton); e('griff', M.henkel); e('griff2', M.henkel); e('teller', M.teller); e('tellerfuss', M.ton); e('tee', M.tee); this.tee.castShadow = false; this.voll = 1;
  }
  neu(e, g) { e.geometry.dispose(); e.geometry = g; e.visible = true; }
  // fein: 1 ruhig, .5 beim Ziehen
  setze(c, fein = 1, malen = true) {
    this.c = c; const nw = Math.round((c.q === 'rund' || c.q === 'oval' ? 120 : 240) * fein), ny = Math.round(64 * fein), s = sockel(c), hub = this.hub = c.teller === 'ohne' ? 0 : .75;
    // Lippe: halbrund von außen nach innen, auf Wunsch als kleiner Wulst
    const uo = 1, w = c.w / 10, lip = 9, dl = min(.34, w * .5) * (.75 + .5 * c.li), R = [], ut = []; const ring = (f, y) => R.push(rund(nw, a => { const r = f(a); return [r * cos(a), y, -r * sin(a)]; }));
    for (let i = 0; i <= ny; i++) { const u = i / ny, y = hoeheY(c, u) - (i === ny ? 0 : 0), y2 = min(y, c.h - dl); ring(a => { let r = aussen(c, a, u); if (u < .06) r -= min(.35, r * .1) * (1 - sqrt(max(0, 1 - (1 - u / .06) ** 2))); return r; }, u > .9 ? mix(y, y2, sanft(.9, 1, u)) : y); ut.push(u); }
    this.lippe = R.length; for (let i = 1; i <= lip; i++) { const b = i / lip * PI, y = c.h - dl + dl * sin(b); ring(a => { const A = aussen(c, a, 1), I = min(A - .1, innen(c, a, 1)), m = (A + I) / 2, h = (A - I) / 2; return m + h * cos(b) + c.li * .05 * sin(b * 2); }, y); ut.push(1 + i / lip * .03); }
    this.neu(this.koerper, ringe(R, (i, j) => [j / nw, ut[i] / 1.03])); const I = [], ub = bodenU(c), ni = Math.round(46 * fein);
    for (let i = 0; i <= ni; i++) { const u = mix(1, ub + 1e-4, (i / ni) ** .8), y = hoeheY(c, u); I.push(rund(nw, a => { const r = min(aussen(c, a, u) - .1, innen(c, a, u)); return [r * cos(a), u > .9 ? mix(y, min(y, c.h - dl), sanft(.9, 1, u)) : y, -r * sin(a)]; })); } const last = I.at(-1), yb = hoeheY(c, ub); for (const f of [.8, .5, .2, 0]) I.push(last.map(p => [p[0] * f, yb - .05 * (1 - f) * (c.b / 8), p[2] * f])); this.neu(this.kern, ringe(I, (i, j) => [j / nw, 1 - i / (I.length - 1)]));
    // Boden und Fuß
    const r0 = a => aussen(c, a, 0) - min(.35, aussen(c, a, 0) * .1), B = [], rb = (f, y) => B.push(rund(nw, a => { const r = f(a); return [r * cos(a), y, -r * sin(a)]; })); const fr = c.fb * radius(c, 0), eng = min(.97, c.fb), fa = a => c.fuss === 'flach' ? r0(a) : mix(fr, fr * quer(c, a, 0, true), .6), dick = min(.55, fr * .22);
    if (c.fuss === 'flach') { rb(a => r0(a) + .0, s + .0); rb(a => r0(a) - .06, 0); for (const f of [.9, .4, 0]) rb(a => r0(a) * f, .03 * (f < .5)); }
    else if (c.fuss === 'kugeln') { rb(r0, s); for (const f of [.9, .5, 0]) rb(a => r0(a) * f, s - .08); }
    else { rb(r0, s + .0); const hoch = s > 1.2; for (let i = 0; i <= (hoch ? 14 : 4); i++) { const t = i / (hoch ? 14 : 4); rb(a => { const A = fa(a); return hoch ? mix(min(r0(a), A * .62), A, sanft(.35, 1, t)) * (1 + .0 * t) : A - .05 * (i === 4) - .04 * (i === 0); }, i === 0 && !hoch ? s - .02 : mix(s - .02, .05, t)); } rb(a => fa(a) - .09, 0); rb(a => fa(a) - dick + .08, 0); rb(a => fa(a) - dick, .07); const inn = hoch ? .3 : 1; rb(a => (fa(a) - dick - .12) * inn, max(.1, s - (hoch ? .5 : .06))); rb(() => 0, max(.12, s - (hoch ? .45 : 0))); } void eng;
    let F = ringe(B, (i, j) => [j / nw, i / B.length]); if (c.fuss === 'kugeln') F = zusammen([F, ...[PI / 2, PI / 2 + 2 * PI / 3, PI / 2 + 4 * PI / 3].map(a => new T.SphereGeometry(.62, 24, 18).translate(standR(c) * 1.35 * cos(a), .62, standR(c) * 1.35 * sin(a)))]); this.neu(this.fuss, F);
    // Henkel
    this.griff.visible = this.griff2.visible = false; if (c.henkel !== 'ohne') { this.neu(this.griff, this.band(c, 1, fein)); if (c.henkel === 'zwei') this.neu(this.griff2, this.band(c, -1, fein)); }
    this.teller.visible = this.tellerfuss.visible = false; if (c.teller !== 'ohne') this.untertasse(c, nw); this.fuelle(this.voll); for (const n of ['koerper', 'kern', 'fuss', 'griff', 'griff2', 'tee']) this[n].position.y = hub; if (malen) this.gl.setze(c, fein);
  }
  // Der Henkel: eine Wurst, zur Mitte hin flach wie gezogen, an beiden Enden breit an der Wand verstrichen
  band(c, s, fein) {
    const n = Math.round(56 * fein), Q = henkel(c, n, s), m = Math.round(24 * fein), R = [], auf = c.henkel === 'haken', L = Q.length - 1, l = [0]; for (let i = 1; i <= L; i++) l.push(l[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const ges = l[L], e = 2 + 4 * (1 - c.hk) ** 2;
    for (let i = 0; i <= L; i++) { const a = Q[max(0, i - 1)], b = Q[min(L, i + 1)], t = hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / t, ty = (b[1] - a[1]) / t, x = l[i], y = auf ? 9 : ges - x, an = 1 + .55 * Math.exp(-((x / .7) ** 2)) + .55 * Math.exp(-((y / .7) ** 2)), sp = auf ? sqrt(max(.0004, 1 - max(0, 1 - (ges - x) / (c.hd / 20 * 1.1)) ** 2)) : 1, h = c.hd / 20 * (1 + (an - 1) * .6) * sp, w = c.hb / 20 * (1 - .1 * sin(PI * x / ges)) * (1 + (an - 1) * .55) * sp;
      R.push(Array.from({ length: m + 1 }, (_, j) => { const g = j / m * 2 * PI, k = (abs(cos(g)) ** e + abs(sin(g)) ** e) ** (-1 / e), p = cos(g) * k * h, z = sin(g) * k * w; return [s * (Q[i][0] - ty * p), Q[i][1] + tx * p, z * s]; })); } if (auf) R.push(R.at(-1).map(() => [s * Q[L][0], Q[L][1], 0])); return ringe(R, (i, j) => [.02 + j / m * .1, klemme((R[i][0][1] - sockel(c)) / (c.h - sockel(c)), 0, 1) / 1.03]);
  }
  untertasse(c, nw) {
    const r = c.tb / 2, tief = c.teller === 'tief' ? 1.9 : 1.15, mulde = min(r * .6, standR(c) + .35), P = []; const eck = a => c.teller === 'eckig' ? (abs(cos(a)) ** 6 + abs(sin(a)) ** 6) ** (-1 / 6) * .92 : 1, y = t => .75 + (tief) * max(0, (t * r - mulde) / (r - mulde)) ** 1.7;
    const R = [], ring = (q, y) => R.push(rund(nw, a => [q * cos(a) * mix(1, eck(a), sanft(.5, 1, q / r)), y, -q * sin(a) * mix(1, eck(a), sanft(.5, 1, q / r))])); for (const q of [0, .5, .9]) ring(mulde * q, .74); for (let i = 0; i <= 18; i++) { const t = mix(mulde / r, .985, i / 18); ring(t * r, y(t) + .0); } const yr = y(.985); ring(r, yr - .02); ring(r, yr - .14); for (let i = 18; i >= 0; i--) { const t = mix((mulde + .2) / r, .96, i / 18); ring(t * r, y(t) - .42 - .0); } ring(mulde + .1, .3); ring(mulde * .99, .3); this.neu(this.teller, ringe(R, (i, j) => [j / nw, i / R.length])); void P;
    const F = []; for (const [q, h] of [[mulde + .1, .32], [mulde + .06, .03], [mulde, 0], [mulde - .3, 0], [mulde - .36, .06], [mulde - .5, .26], [0, .28]]) F.push(rund(nw, a => [q * cos(a), h, -q * sin(a)])); this.neu(this.tellerfuss, ringe(F, (i, j) => [j / nw, i / 7]));
  }
  // Getränk bis zur Höhe v (0 leer, 1 voll), am Rand ein wenig hochgezogen
fuelle(v, schief = 0) {
    this.voll = v; const c = this.c; this.tee.visible = v > .01; if (v <= .01) return; const yb = hoeheY(c, bodenU(c)) + .06, n = 96, R = [], tn = Math.tan(schief), rand = c.h - .08, r0 = innen(c, 0, .97), y = min(mix(yb, fuellY(c), v), rand - r0 * abs(tn)); this.yTee = y; this.uebergelaufen = y < mix(yb, fuellY(c), v) - .01;
    const W = Array.from({ length: n + 1 }, (_, j) => { const a = j / n * 2 * PI; let r = 1; for (let k = 0; k < (schief ? 9 : 2); k++) { const h = klemme(y - r * cos(a) * tn, yb, c.h), u = uVon(c, h), z = min(aussen(c, a, u) - .1, innen(c, a, u)); r = k ? mix(r, z, .7) : z; } return r + .02; });
    for (const [f, h] of [[0, 0], [.5, 0], [.9, 0], [.97, .012], [1, .05]]) R.push(rund(n, a => { const r = W[Math.round(a / 2 / PI * n)] * f; return [r * cos(a), max(yb, y - r * cos(a) * tn) + h, -r * sin(a)]; })); const g = ringe(R, (i, j) => [j / n, i / 4]); g.index.array.reverse(); g.computeVertexNormals(); this.neu(this.tee, g); this.tee.position.y = this.hub;
  }
}
function zusammen(l) { const p = [], n = [], u = [], ix = []; let o = 0; for (const g of l) { p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); u.push(...g.attributes.uv.array); for (const i of g.index.array) ix.push(i + o); o += g.attributes.position.count; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }
