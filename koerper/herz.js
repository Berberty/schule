// Das aufgeschnittene Herz in Aktion: Die Wände ziehen sich zusammen, vier Klappen öffnen und schließen, Blut fließt in zwei getrennten Strömen hindurch. Form: herz.bin, Bahnen und Klappenringe: herzwege.js, beides aus modell/herzschnitt.py
import * as T from '../saturn-v/lib/three.module.min.js';
import { gewebe, WELT } from './gewebe.js';
import { BLAU, ROT, KLAPPEN } from './herzwege.js';
const { min, max, sin, cos, exp, abs, floor, PI, random, sqrt } = Math, V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a, b) => max(a, min(b, x)), st = (x, a, b) => { const t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, misch = (a, b, t) => a + (b - a) * t, glocke = (x, m, s) => exp(-((x - m) ** 2) / (s * s)), OZ = 2.2;
// Ein Herzschlag, x von 0 bis 1: Vorhöfe drücken nach, Kammern drücken, Kammern springen auf und saugen
export const TAKT = {
  kammer: x => x < .12 ? 0 : x < .44 ? st(x, .12, .36) : 1 - st(x, .46, .60) + .10 * glocke(x, .60, .05) * -1,
  vorhof: x => st(x, 0, .05) * (1 - st(x, .10, .17)) - .55 * st(x, .18, .44) * (1 - st(x, .48, .60)),
  segel: x => x < .10 ? 1 : x < .14 ? 1 - st(x, .10, .14) : x < .46 ? 0 : st(x, .46, .50) * (1 - .35 * glocke(x, .76, .12)),
  tasche: x => st(x, .15, .19) * (1 - st(x, .41, .45)),
  sog: x => 1.35 * glocke(x, .535, .050) + .5 * glocke(x, .065, .035) + .10 * st(x, .6, .7) * (1 - st(x, .95, 1)),
  druck: x => x > .15 && x < .46 ? sin(PI * klemm((x - .15) / .30, 0, 1) ** .7) : 0,
};
export class Herz {
  constructor(A, geo) {
    this.A = A; this.x = .62; this.puls = 70; const g = geo; if (!g.attributes.zv) { const w = g.attributes.wert.array, n = w.length / 10, teil = (a, k) => { const q = new Uint8Array(n * k); for (let i = 0; i < n; i++) for (let b = 0; b < k; b++) q[i * k + b] = w[i * 10 + a + b]; return new T.BufferAttribute(q, k, true); }; g.setAttribute('zv', teil(4, 3)); g.setAttribute('za', teil(7, 3)); g.setAttribute('wert', teil(0, 4)); }
    const m = gewebe({ a: 'herzschnitt', f: '#ffffff', t: '#3a0a08' }, true); this.u = m.userData.u; const e = new T.Mesh(g, m); e.frustumCulled = false; A.g.add(e); this.k = gewebe({ a: 'klappe2', f: '#f6dfcd', t: '#a05a48' });
    this.segel(); this.blut(); this.schilder(); this.stell();
  }
  // ---------- Klappen ----------
  segel() {
    this.kl = []; KLAPPEN.forEach((K, q) => { const a = V(...K.a), e1 = V(1, 0, 0).addScaledVector(a, -a.x).normalize(), e2 = new T.Vector3().crossVectors(a, e1); if (e2.z < 0) e2.negate(); const segel = K.art === 'segel', n = 22, k = 9; for (const i of [0, 1]) { const g = new T.BufferGeometry(), I = [], w = new Uint8Array((n + 1) * (k + 1) * 4), t = new Uint8Array((n + 1) * (k + 1)).fill(255); g.setAttribute('position', new T.BufferAttribute(new Float32Array((n + 1) * (k + 1) * 3), 3)); for (let a = 0; a < n; a++) for (let b = 0; b < k; b++) { const q = a * (k + 1) + b, r = q + k + 1; I.push(q, r, q + 1, q + 1, r, r + 1); } for (let a = 0, o = 0; a <= n; a++) for (let b = 0; b <= k; b++) { w[o++] = b / k * 255; w[o++] = (a / n + i * .3) / 1.5 * 255; w[o++] = 0; w[o++] = 0; } g.setIndex(I); g.setAttribute('wert', new T.BufferAttribute(w, 4, true)); g.setAttribute('tief', new T.BufferAttribute(t, 1, true)); const e = new T.Mesh(g, this.k); e.frustumCulled = false; this.A.g.add(e); this.kl.push({ e, K, c: V(...K.c), v: V(...K.v), a, e1, e2, i, n, k, segel, q }); } });
    this.fa = new T.InstancedMesh(new T.CylinderGeometry(.017, .024, 1, 5), new T.MeshPhysicalMaterial({ color: '#f4e4d2', roughness: .35, clearcoat: .6, emissive: '#7a5a48', emissiveIntensity: .5 }), 24); this.fa.frustumCulled = false; this.A.g.add(this.fa); this.M = new T.Matrix4(); this.Q = new T.Quaternion();
  }
  stellSegel(ka, seg, ta) {
    const P = V(), B = V(), E = V(), C = V(), D = V(); let f = 0;
    for (const L of this.kl) {
      const p = L.e.geometry.attributes.position.array, R = L.K.r; C.copy(L.c).addScaledVector(L.v, ka); let o = 0; const ort = (r, w, h, z) => z.copy(C).addScaledVector(L.e1, r * cos(w)).addScaledVector(L.e2, r * sin(w)).addScaledVector(L.a, h), enden = [];
      // Das hintere Stück des Rings bleibt nach dem Schnitt stehen
      const von = L.segel ? [-PI - .42, -PI / 2][L.i] : [-7 * PI / 6, -PI / 2][L.i] + (L.q === 2 ? [.34, 0][L.i] : 0), bis = L.segel ? [-PI / 2, .42][L.i] : [-PI / 2, PI / 6][L.i] - (L.q === 2 ? [0, .34][L.i] : 0);
      for (let i = 0; i <= L.n; i++) { const t = i / L.n, w = misch(von, bis, t), y = 2 * t - 1; for (let j = 0; j <= L.k; j++) { const v = j / L.k;
        if (L.segel) {      // Segel: am Ring angewachsen, geschlossen treffen sie sich in der Mitte, offen hängen sie in die Kammer
          const bog = sqrt(max(0, 1 - y * y * .92)), auf = seg, lang = R * (1.02 - .34 * auf * (1 - bog)) * (L.i ^ (L.q === 1) ? 1 : 1.12); const th = misch(1.30 - .55 * v * v, .16 + .10 * sin(w * 3) * v, auf), wel = .05 * auf * v * sin(t * 11 + L.i * 2 + this.zeit * 9); ort(R, w, 0, P); const re = lang * v * sin(th), ab = lang * v * cos(th) - .20 * (1 - auf) * sin(PI * v) + .10 * (1 - auf) * v; P.addScaledVector(L.a, ab + wel); const k = -re; P.addScaledVector(L.e1, k * cos(w)).addScaledVector(L.e2, k * sin(w)); if (j === L.k && i % 4 === 3) enden.push(P.clone());
        } else {            // Tasche: geschlossen füllt sie sich von oben mit Blut, offen liegt sie an der Wand
          const h0 = R * (-.35 + 1.0 * y * y); ort(R, w, h0, B); ort(R * abs(y) * .98 + .01, y < 0 ? von : bis, R * (.34 + .30 * abs(y)), E); P.copy(B).lerp(E, v).addScaledVector(L.a, -.34 * R * sin(PI * v) * (1 - y * y)); ort(R * (1 - .10 * v), w, misch(h0, R * .66, v) + .03 * sin(t * 9 + this.zeit * 11) * v, E); P.lerp(E, ta);
        } p[o++] = P.x; p[o++] = P.y; p[o++] = P.z; } }
      L.e.geometry.attributes.position.needsUpdate = true; L.e.geometry.computeVertexNormals();
      if (L.segel) { const z = L.K.zu, zi = L.i < z.length ? z.slice().sort((a, b) => a[0] - b[0])[L.i] : z[0]; D.set(zi[0] + zi[3] * ka, zi[1] + zi[4] * ka, zi[2] + zi[5] * ka); for (const e of enden) { if (f >= 24) break; const d = E.copy(e).sub(D), l = d.length(); this.Q.setFromUnitVectors(B.set(0, 1, 0), d.normalize()); this.M.compose(P.copy(D).add(e).multiplyScalar(.5), this.Q, B.set(1, l, 1)); this.fa.setMatrixAt(f++, this.M); } }
    } this.fa.count = f; this.fa.instanceMatrix.needsUpdate = true;
  }
  // ---------- Blut ----------
  blut() {
    const N = this.N = 3000, farbe = new T.Color(); this.W = [...BLAU.map(b => ({ ...b, f: '#2c5cff' })), ...ROT.map(b => ({ ...b, f: '#ff2a1e' }))]; for (const w of this.W) { const n = w.p.length; w.a = new Float32Array(n * 10); w.p.forEach((z, i) => w.a.set(z, i * 10)); w.L = w.l / (n - 1); }
    const m = this.m = new T.InstancedMesh(new T.SphereGeometry(1, 9, 6).scale(1, .42, 1), new T.MeshStandardMaterial({ color: '#fff', roughness: .34, envMapIntensity: 1 }), N); m.material.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*.55;\n#include <opaque_fragment>'); }; m.frustumCulled = false; this.A.g.add(m); this.T = [];
    for (let i = 0; i < N; i++) { const blau = i % 2, k = blau ? (i >> 1) % 2 : 2 + (i >> 1) % 4, w = this.W[k]; let x, y, z; do { x = random() * 2 - 1; y = random() * 2 - 1; z = random() * 2 - 1; } while (x * x + y * y + z * z > 1); this.T.push({ w, s: random() * w.l, x, y, z, q: new T.Quaternion().random(), e: .8 + .4 * random(), g: .082 + .034 * random() }); farbe.set(w.f).offsetHSL((random() - .5) * .03, 0, (random() - .5) * .10); m.setColorAt(i, farbe); } this.D = new T.Quaternion().setFromAxisAngle(V(.4, .8, .3).normalize(), .05); this.zeit = 0;
  }
  // dx: wie viel vom Herzschlag vergeht, x: Stelle im Herzschlag
  fliesse(dx, x, ka, vo) {
    const sog = TAKT.sog(x), druck = TAKT.druck(x), auf = TAKT.segel(x), P = V(), S = V(), M = this.M; this.T.forEach((t, i) => {
      const w = t.w, [a, b] = w.s; let v; const s = t.s; if (s < a) { const d = a - s; v = 30 * sog * klemm(1.45 - d / 6, .35, 1.45) + 3.4 * st(d, auf > .4 ? -1 : .5, 2.2); } else if (s < b) { const q = (s - a) / (b - a); v = 38 * sog * (1 - q) ** 1.1 + 44 * druck * (.22 + q ** 1.4) + .5; if (druck < .02 && q > .80) v = .4 * (1 - q); } else v = 42 * druck * klemm(1.15 - (s - b) / 30, .6, 1.15) + 2.2 + 6 * (1 - st(x, .44, .9)) * (x > .44 ? 1 : 0);
      t.s += v * t.e * dx; if (t.s >= w.l) { t.s %= w.l; } const u = min(t.s / w.L, w.p.length - 1.001), k = floor(u), f = u - k, A = w.a, o = k * 10, g = j => A[o + j] + (A[o + 10 + j] - A[o + j]) * f, drin = st(t.s, a - .3, a + .6) * (1 - st(t.s, b - .9, b)), r = g(3) * (1 - .44 * ka * drin) * (1 - .25 * vo * (t.s < a ? 1 : 0)), pz = g(2) - OZ, gr = max(.10, .30 - pz);
      P.set(g(0) + g(4) * ka + g(7) * vo + t.x * r, g(1) + g(5) * ka + g(8) * vo + t.y * r, g(2) + g(6) * ka + g(9) * vo + min(t.z * r, gr)); if (v * dx > .02) t.q.premultiply(this.D); S.setScalar(t.g * st(t.s, 0, .8) * (1 - st(t.s, w.l - .8, w.l))); M.compose(P, t.q, S); this.m.setMatrixAt(i, M);
    }); this.m.instanceMatrix.needsUpdate = true;
  }
  // ---------- Namen ----------
  schilder() {
    for (const [t, x, y, z, b = 2.6] of [['Rechter\nVorhof', -3.95, 1.75, .5], ['Rechte\nKammer', -1.75, -2.3, .5], ['Linker\nVorhof', 3.5, 2.5, .5], ['Linke\nKammer', 2.55, -2.3, .5], ['Aorta', 1.1, 7.0, 0, 2], ['Lungen-\narterie', 4.9, 6.15, 0, 2.7], ['Hohlvene', -4.9, 6.2, 0, 2.9]]) {
      const c = document.createElement('canvas'), q = c.getContext('2d'), Z = t.split('\n'); c.width = 320; c.height = 84 * Z.length; q.font = '600 72px "Barlow Condensed",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; Z.forEach((l, i) => { q.lineWidth = 16; q.strokeStyle = 'rgba(6,10,28,.85)'; q.strokeText(l, 160, 44 + i * 78); q.fillStyle = '#fff'; q.fillText(l, 160, 44 + i * 78); });
      const k = new T.CanvasTexture(c); k.colorSpace = T.SRGBColorSpace; k.anisotropy = 4; const s = new T.Sprite(new T.SpriteMaterial({ map: k, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); s.scale.set(3.3, 3.3 * c.height / 320, 1); s.position.set(1.2 + x, 129.6 + y, OZ + z); s.renderOrder = 20; this.A.g.add(s);
    }
  }
  stell() { const x = this.x, ka = TAKT.kammer(x), vo = TAKT.vorhof(x); this.u.uKa.value = ka; this.u.uVo.value = vo; this.stellSegel(ka, TAKT.segel(x), TAKT.tasche(x)); this.fliesse(0, x, ka, vo); }
  schritt(dt) {
    dt = min(dt, .1); this.zeit += dt; const dx = dt * this.puls / 60, n = max(1, Math.ceil(dx / .03)), alt = this.x; for (let i = 0; i < n; i++) { this.x += dx / n; const x = this.x % 1; this.fliesse(dx / n, x, TAKT.kammer(x), TAKT.vorhof(x)); } const ueber = p => floor(this.x - p) > floor(alt - p); if (ueber(.12)) this.A.laut?.('zu'); if (ueber(.43)) this.A.laut?.('auf'); if (ueber(.48)) this.A.laut?.('sog'); this.x %= 1;
    const x = this.x, ka = TAKT.kammer(x), vo = TAKT.vorhof(x); this.u.uKa.value = ka; this.u.uVo.value = vo; this.stellSegel(ka, TAKT.segel(x), TAKT.tasche(x));
  }
}
