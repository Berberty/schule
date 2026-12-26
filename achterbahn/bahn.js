// Die Achterbahn aus Stahl: zwei Schienenrohre, Tragrohr, Schwellen, Stützen mit Fundamenten, Aufzug, Bremse, Bahnhof.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {Netz, F, PUNKT, vek} from './netz.js?v=41f00d09';
import {stoff} from './licht.js?v=41f00d09';
export const SPUR = .575, RS = .068, TIEF = .62, RT = .215; const {ad, no, kr, su} = vek;
export const stahl = o => stoff(new THREE.MeshStandardMaterial({envMapIntensity: o?.zug ? 1 : .8}), {...PUNKT, ...o});
export function baueBahn(B, st, hoehe, klein) {
  const T = B.tropfen, K = B.kreis, m = B.m, mat = stahl(), aus = {gemeinsam: new THREE.Group(), tropfen: new THREE.Group(), kreis: new THREE.Group()}, nR = klein ? 8 : 12, nT = klein ? 10 : 16;
  aus.stuecke = []; aus.sicht = (ort, weit = 60) => { for (const {nah, fern, k} of aus.stuecke) { fern.visible = k.center.distanceTo(ort) - k.radius > weit; nah.visible = !fern.visible; } };
  const s0 = T.s(m.drop) - 6, e = {tropfen: T.s(T.ende) + 4, kreis: K.s(K.ende) + 4};
  const schienenfarbe = w => { const c = Math.cos(w), s = Math.sin(w); return s > .82 || s < -.86 || c > .82 ? F.blank : F.rot; };      // blank, wo die Räder laufen: oben, unten, außen
  function abschnitt(W, a, b, gr) {        // ein Stück Bahn von a bis b
    const N = new Netz(), n = Math.max(2, Math.round((b - a) / (klein ? .75 : .5))), L = []; for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, q = W.bei(s); q.x = s; L.push(q); } const S = L.map(q => q.x);
    for (const sg of [-1, 1]) N.schlauch(L.map(q => ad(q.p, q.r, sg * SPUR)), L.map(q => q.r.map(x => x * sg)), L.map(q => q.u), RS, nR, schienenfarbe, S);
    N.schlauch(L.map(q => ad(q.p, q.u, -TIEF)), L.map(q => q.r), L.map(q => q.u), RT, nT, F.rot, S);
    // Schwellen: Querrohr unter den Schienen, zwei Streben und Knotenbleche zum Tragrohr
    for (let s = Math.ceil(a); s < b - .01; s++) {
      const q = W.bei(s), {p, u, r, t} = q, P = (x, y, z = 0) => ad(ad(ad(p, r, x), u, y), t, z);
      N.kasten(P(0, -.155), r, u, t, [SPUR - .17, .035, .05], F.rot, .006);
      for (const sg of [-1, 1]) {
        N.platte(P(sg * SPUR, 0), r.map(x => x * sg), u, t, [[-.24, -.19], [-.13, -.19], [-.045, -.05], [-.066, .012], [-.10, .0], [-.24, -.12]], .022, F.rot);
        N.platte(P(0, 0), r.map(x => x * sg), u, t.map(x => x * sg), [[.085, -.435], [.19, -.56], [.40, -.185], [.30, -.185]], .026, F.rot);
      }
      N.platte(P(0, 0), r, u, t, [[-.11, -.42], [.11, -.42], [.055, -.185], [-.055, -.185]], .02, F.rot);
    }
    // geschraubte Stöße alle 12 m
    for (let s = Math.ceil(a / 12) * 12; s < b - .3; s += 12) { const q = W.bei(s + .5), c = ad(q.p, q.u, -TIEF); for (const z of [-.022, .022]) N.rohr(ad(c, q.t, z - .017), ad(c, q.t, z + .017), RT + .085, 24, F.rot); if (!klein) for (let k = 0; k < 14; k++) { const w = k / 14 * 6.2832, o = ad(ad(c, q.r, Math.cos(w) * (RT + .045)), q.u, Math.sin(w) * (RT + .045)); N.rohr(ad(o, q.t, -.066), ad(o, q.t, .066), .017, 6, F.zink); } for (const sg of [-1, 1]) { const o = ad(q.p, q.r, sg * SPUR); N.rohr(ad(o, q.t, -.05), ad(o, q.t, .05), RS + .006, nR, F.rot); } }
    // dasselbe Stück für die Ferne: weniger Ecken, Schwellen vereinfacht, keine Schrauben
    const E = new Netz(), g = L.filter((q, i) => { if (!i) L.w = 0; const v = L[i - 1]; if (v) L.w += .035 + Math.hypot(...[0, 1, 2].map(c => q.t[c] - v.t[c])) / .13; if (i && i < n && L.w < .5) return false; L.w = 0; return true; }), sg_ = g.map(q => q.x); for (const sg of [-1, 1]) E.schlauch(g.map(q => ad(q.p, q.r, sg * SPUR)), g.map(q => q.r.map(x => x * sg)), g.map(q => q.u), RS, 6, w => Math.abs(Math.sin(w)) > .8 || Math.cos(w) > .8 ? F.blank : F.rot, sg_); E.schlauch(g.map(q => ad(q.p, q.u, -TIEF)), g.map(q => q.r), g.map(q => q.u), RT, 8, F.rot, sg_);
    for (let s = Math.ceil(a); s < b - .01; s++) { const {p, u, r, t} = W.bei(s); E.kasten(ad(p, u, -.155), r, u, t, [SPUR - .06, .035, .05], F.rot); for (const sg of [-1, 1]) E.platte(p, r.map(x => x * sg), u, t.map(x => x * sg), [[.0, -.42], [.17, -.52], [.40, -.185], [.24, -.185]], .03, F.rot); }
    const nah = new THREE.Mesh(N.geo(), mat), fern = new THREE.Mesh(E.geo(), mat); fern.visible = false; gr.add(nah, fern); aus.stuecke.push({nah, fern, k: nah.geometry.boundingSphere});
  }
  const stueck = (W, a, b, gr, l = 26) => { const n = Math.max(1, Math.round((b - a) / l)); for (let i = 0; i < n; i++) abschnitt(W, a + (b - a) * i / n, a + (b - a) * (i + 1) / n, gr); };
  stueck(T, e.tropfen, T.L + s0, aus.gemeinsam); stueck(T, s0, e.tropfen, aus.tropfen); stueck(K, s0, e.kreis, aus.kreis);
  // ---- Stützen ----
  const stuetzen = (n, grob) => {
    const fach = {}, hol = (x, z) => fach[Math.round(x / 45) + '_' + Math.round(z / 45)] ||= new Netz(), schlicht = klein || grob;
    for (const [x, y, z, x2, y2, z2, r, art] of st[n].rohre) {
      const N = hol(x, z), p = [x, y, z], q = [x2, y2, z2], d = su(q, p), l = Math.hypot(...d), t = no(d), seg = r > .2 ? 20 : 12; N.rohr(p, q, r, grob ? (r > .2 ? 9 : 5) : klein ? Math.ceil(seg * .6) : seg, F.weiss, {deckel: art !== 1 && !grob});
      if (art === 0) { for (let k = 9; k < l - 2; k += 9.5) { const c = ad(p, t, k); for (const w of [-.02, .02]) N.rohr(ad(c, t, w - .016), ad(c, t, w + .016), r + .075, grob ? 9 : 20, F.weiss); if (!schlicht) { const a = no(kr(Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0], t)), b = kr(t, a); for (let i = 0; i < 12; i++) { const w = i / 12 * 6.2832, o = ad(ad(c, a, Math.cos(w) * (r + .04)), b, Math.sin(w) * (r + .04)); N.rohr(ad(o, t, -.06), ad(o, t, .06), .015, 6, F.zink); } } } }
      if (art === 2 && !grob) { N.rohr(ad(p, t, -.02), ad(p, t, .10), r + .06, 16, F.weiss); N.rohr(ad(q, t, -.05), ad(q, t, 0), r + .07, 16, F.weiss); }
    }
    for (const [x, g, z, o, r] of st[n].fuesse) {
      const N = hol(x, z), y = g + o, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], b = Math.max(.62, r * 3.1);
      if (g > -.05) N.kasten([x, y - .10 - .45, z], X, Y, Z, [b, .45, b], F.beton, .035); else { N.rohr([x, g - 2, z], [x, y - .55, z], b * .85, grob ? 8 : 20, F.beton); N.rohr([x, y - .55, z], [x, y - .08, z], b * 1.5, grob ? 12 : 28, F.beton); } if (grob) continue;
      N.kasten([x, y - .075, z], X, Y, Z, [r + .20, .025, r + .20], F.zink); for (let k = 0; k < 8; k++) { const w = (k + .5) / 8 * 6.2832, a = [Math.cos(w), 0, Math.sin(w)]; if (!klein) N.platte([x, y - .05, z], a, Y, [a[2], 0, -a[0]], [[r * .9, 0], [r + .17, 0], [r + .17, .05], [r * .97, .30]], .018, F.weiss); const c = Math.cos(w + .3927) * (r + .13), s = Math.sin(w + .3927) * (r + .13); N.rohr([x + c, y - .05, z + s], [x + c, y + .03, z + s], .022, 6, F.zink); }
    }
    return fach;
  };
  for (const n of ['gemeinsam', 'tropfen', 'kreis']) { const A = stuetzen(n), B = stuetzen(n, true); for (const k in A) { const nah = new THREE.Mesh(A[k].geo(), mat), fern = new THREE.Mesh(B[k].geo(), mat); fern.visible = false; aus[n].add(nah, fern); aus.stuecke.push({nah, fern, k: nah.geometry.boundingSphere}); } }
  // ---- Aufzug: Kettenkanal zwischen den Schienen, Treppe mit Geländer auf beiden Seiten ----
  const treppe = (W, a, b, seiten, kette) => { for (let x = a; x < b; x += 24) { const N = new Netz(), y = Math.min(b, x + 24);
    if (kette) { for (let s = x; s < y; s += 1) { const q = W.bei(s + .5), {p, u, r, t} = q; N.kasten(ad(p, u, -.13), r, u, t, [.105, .012, .5], F.dunkel); for (const sg of [-1, 1]) N.kasten(ad(ad(p, u, -.095), r, sg * .1), r, u, t, [.008, .045, .5], F.dunkel); if (!klein) for (let k = 0; k < 10; k++) N.kasten(ad(ad(p, u, -.085), t, k * .1 - .45), r, u, t, [k % 2 ? .034 : .022, .02, .042], F.zink); N.kasten(ad(ad(p, u, -.10), r, .2), r, u, t, [.03, .02, .5], F.zink); for (let k = 0; k < (klein ? 1 : 3); k++) N.platte(ad(ad(ad(p, u, -.08), r, .2), t, k * .33 - .33), t, u, r, [[-.12, 0], [.12, 0], [.12, .055]], .05, F.zink); } }
    for (const sg of seiten) { for (let s = x; s < y - .01; s += 1.5) { const q = W.bei(s), q2 = W.bei(Math.min(y, s + 1.5)), Y = [0, 1, 0], h = no([q.t[0], 0, q.t[2]]), re = kr(h, Y), o = 1.05 * sg, bo = (z, w) => ad(ad(z.p, re, o + w), Y, -.42), steil = Math.abs(q.t[1]) > .2;
      // Stufen aus Gitterrost
      const st_ = steil ? 6 : 1; for (let k = 0; k < st_; k++) { const f = (k + .5) / st_, c = [0, 1, 2].map(i => bo(q, 0)[i] * (1 - f) + bo(q2, 0)[i] * f); N.kasten(c, re, Y, h, [.30, .014, steil ? .115 : .75], F.zink); }
      for (const w of [-.31, .31]) { N.rohr(ad(bo(q, w), Y, -.05), ad(bo(q2, w), Y, -.05), .035, 6, F.zink, {deckel: false}); }
      { const a_ = bo(q, .33 * sg), b_ = bo(q2, .33 * sg); N.rohr(ad(a_, Y, -.05), ad(a_, Y, 1.06), .021, 6, F.gelb); for (const z of [1.06, .56]) N.rohr(ad(a_, Y, z), ad(b_, Y, z), .021, 7, F.gelb, {deckel: false}); }
      N.rohr(ad(bo(q, -.3 * sg), Y, -.06), ad(q.p, q.u, -TIEF), .035, 6, F.zink, {deckel: false}); } }
    aus.gemeinsam.add(new THREE.Mesh(N.geo(), mat)); } };
  const kuppe = T.s(m.kuppe); treppe(T, 14, kuppe - 3, [-1, 1], true);
  // ---- Bremse: Magnetleisten beidseits der Mitte, dazu Laufsteg ----
  const b0 = T.s(T.ende + m.brems) + 26, b1 = b0 + 54; { const N = new Netz(); for (let s = b0; s < b1; s += 1.5) { const {p, u, r, t} = T.bei(s + .6); for (const sg of [-1, 1]) { N.kasten(ad(ad(p, u, -.03), r, sg * .075), r, u, t, [.03, .10, .55], F.dunkel, .008); N.kasten(ad(ad(p, u, -.10), r, sg * .125), r, u, t, [.02, .05, .55], F.zink); } } aus.gemeinsam.add(new THREE.Mesh(N.geo(), mat)); } treppe(T, b0 - 2, b1 + 40, [1], false);
  // ---- Bahnhof: Bahnsteige, Stahlrahmen, Holzdach ----
  { const N = new Netz(), Y = [0, 1, 0]; for (let s = b1 + 44; s < b1 + 44 + 32; s += 4) { const q = T.bei(s + 2), h = no([q.t[0], 0, q.t[2]]), re = kr(h, Y), P = (x, y, z = 0) => ad(ad(ad(q.p, re, x), Y, y), h, z); for (const sg of [-1, 1]) { N.kasten(P(sg * 2.6, -.06), re, Y, h, [1.55, .07, 2], F.holz); N.kasten(P(sg * 2.6, -.24), re, Y, h, [1.5, .1, 2], F.weiss); N.rohr(P(sg * 3.9, -hoehe(...P(sg * 3.9, 0).filter((_, i) => i !== 1)) * 0 - 7.6, -2), P(sg * 3.9, 3.4, -2), .10, 12, F.weiss); N.rohr(P(sg * 3.9, 1.0, -2), P(sg * 3.9, 1.0, 2), .025, 8, F.zink); N.rohr(P(sg * 3.9, .5, -2), P(sg * 3.9, .5, 2), .02, 8, F.zink); N.rohr(P(sg * 3.9, 3.4, -2), P(0, 5.0, -2), .08, 10, F.weiss); N.platte(P(sg * 2.35, 4.2), no(ad(re.map(x => x * sg), Y, -.41)), h, no(ad(Y, re, sg * .41)), [[-2.55, -2], [2.55, -2], [2.55, 2], [-2.55, 2]], .12, F.holz); N.platte(ad(P(sg * 2.35, 4.2), no(ad(Y, re, sg * .41)), .10), no(ad(re.map(x => x * sg), Y, -.41)), h, no(ad(Y, re, sg * .41)), [[-2.6, -2], [2.6, -2], [2.6, 2], [-2.6, 2]], .05, F.dunkel); } N.rohr(P(-3.9, 3.4, -2), P(3.9, 3.4, -2), .06, 10, F.weiss); } aus.gemeinsam.add(new THREE.Mesh(N.geo(), mat)); }
  // ---- Rahmen dicht über der Bahn: Kabelbrücken und Schutzportale, an denen man knapp vorbeifährt ----
  aus.tore = []; const tor = (W, s, gr) => { const q = W.bei(s), Y = [0, 1, 0], h = no([q.t[0], 0, q.t[2]]), re = kr(h, Y), y0 = x => hoehe(ad(q.p, re, x)[0], ad(q.p, re, x)[2]), N = new Netz(), P = (x, y) => ad([ad(q.p, re, x)[0], 0, ad(q.p, re, x)[2]], Y, y), o = q.p[1] + 2.95; if (Math.min(y0(-2.1), y0(2.1)) < .3) return; for (const sg of [-1, 1]) { N.rohr(P(sg * 2.1, y0(sg * 2.1) - .1), P(sg * 2.1, o), .085, 14, F.weiss); N.kasten(P(sg * 2.1, y0(sg * 2.1)), re, Y, h, [.32, .16, .32], F.beton, .02); N.rohr(P(sg * 2.1, o - .75), P(sg * 1.35, o), .05, 10, F.weiss); } N.rohr(P(-2.2, o), P(2.2, o), .085, 14, F.weiss); N.rohr(P(-2.1, o + .36), P(2.1, o + .36), .05, 10, F.weiss); for (let k = -4; k < 4; k++) N.rohr(P(k * .525, o + (k % 2 ? .36 : 0)), P(k * .525 + .525, o + (k % 2 ? 0 : .36)), .025, 6, F.weiss); gr.add(new THREE.Mesh(N.geo(), mat)); aus.tore.push([gr, s]); };
  const flach = (a, b) => { for (let s = a; s <= b; s += 4) { let gut = true; for (let d = -2; d <= 2; d++) { const q = T.bei(s + d); if (q.u[1] < .992 || q.p[1] > 9.5) gut = false; } if (gut) tor(T, s, aus.gemeinsam); } }, E = m.el.map(x => [T.s(T.ende + x[1]), T.s(T.ende + x[x.length - 1])]);
  flach(s0 - 15, s0 - 1); flach(E[0][1] - 9, E[1][0] + 12); flach(E[1][1] - 12, E[2][0] + 6); flach(E[3][1] - 7, E[4][0] + 8); flach(E[4][1] - 7, E[5][0] + 5);
  return {...aus, mat, b0, b1, kuppe};
}
