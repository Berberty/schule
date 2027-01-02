// Gemeinsame 3D-Grundlage der Entdeckungs-Stationen: Kamera mit Ansichten, Gruppen, Formen, leuchtende Punkte. Jede Station erbt von Basis.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, einpassen, aufsBild, punkt } from './buehne.js';
export const { sin, cos, PI, min, max, abs, exp, sqrt, hypot, floor, round, pow } = Math, G = PI / 180;
export const V = (x, y, z) => new T.Vector3(x, y, z), glatt = k => k * k * (3 - 2 * k), klemm = (x, a = 0, b = 1) => min(b, max(a, x)), stufe = (a, b, x) => glatt(klemm((x - a) / (b - a)));
export const std = o => new T.MeshStandardMaterial(o), phys = o => new T.MeshPhysicalMaterial(o);
export const wuerfler = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const labor = () => ({
  weiss: phys({ color: '#e9edf2', roughness: .32, clearcoat: .6, clearcoatRoughness: .2 }), stahl: std({ color: '#cfd5de', metalness: 1, roughness: .24 }), matt: std({ color: '#aab2bd', metalness: .9, roughness: .42 }), eisen: std({ color: '#8b95a3', metalness: .85, roughness: .38 }),
  dunkel: std({ color: '#171b22', roughness: .45, metalness: .3 }), schwarz: std({ color: '#0b0d11', roughness: .6, metalness: .2 }), boden: std({ color: '#0d1118', roughness: .6 }), gold: std({ color: '#eec25f', metalness: 1, roughness: .26 }), kupfer: std({ color: '#dd8a52', metalness: .95, roughness: .28 }),
  keramik: phys({ color: '#f6f1e6', roughness: .25, clearcoat: .8 }), blau: std({ color: '#2c58c4', roughness: .5 }), rot: std({ color: '#c3352b', roughness: .5 }),
  glas: phys({ color: '#dff0ff', roughness: .04, metalness: 0, transparent: true, opacity: .14, envMapIntensity: 1.6, side: T.DoubleSide, depthWrite: false }),
});
// Drehkörper aus einem geschlossenen Umriss [Radius, Höhe], nur über einen Teil des Kreises, mit Schnittflächen (wie beim Elektronenmikroskop)
export function sektor(p, von, bis, n = 40) {
  const P = [], N = [], I = [], m = p.length; let fl = 0; for (let i = 0; i < m; i++) { const a = p[i], b = p[(i + 1) % m]; fl += a[0] * b[1] - b[0] * a[1]; } if (fl < 0) p = [...p].reverse();
  for (let i = 0; i < m; i++) { const a = p[i], b = p[(i + 1) % m], l = hypot(b[0] - a[0], b[1] - a[1]), nr = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, o = P.length / 3; for (let j = 0; j <= n; j++) { const f = von + (bis - von) * j / n, s = sin(f), c = cos(f); P.push(a[0] * s, a[1], a[0] * c, b[0] * s, b[1], b[0] * c); N.push(nr * s, ny, nr * c, nr * s, ny, nr * c); if (j < n) { const q = o + j * 2; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } } }
  if (bis - von < 2 * PI - .01) { const D = T.ShapeUtils.triangulateShape(p.map(q => new T.Vector2(...q)), []); for (const [f, v] of [[von, -1], [bis, 1]]) { const o = P.length / 3; for (const q of p) { P.push(q[0] * sin(f), q[1], q[0] * cos(f)); N.push(v * cos(f), 0, -v * sin(f)); } for (const d of D) v > 0 ? I.push(o + d[0], o + d[2], o + d[1]) : I.push(o + d[0], o + d[1], o + d[2]); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
export const kasten = (ri, ra, u, o, f = .04) => [[ri, u], [ra - f, u], [ra, u + f], [ra, o - f], [ra - f, o], [ri, o]];
// Platte in der x-y-Ebene mit runden Ecken und gefasten Kanten, auf Wunsch mit Löchern [x, y, Breite, Höhe]
export function rund(w, h, d, r = .08, loecher = []) {
  const s = new T.Shape(), x = w / 2 - r, y = h / 2 - r; s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.absarc(x, -y, r, -PI / 2, 0); s.lineTo(w / 2, y); s.absarc(x, y, r, 0, PI / 2); s.lineTo(-x, h / 2); s.absarc(-x, y, r, PI / 2, PI); s.lineTo(-w / 2, -y); s.absarc(-x, -y, r, PI, 1.5 * PI);
  for (const [a, b, c, e] of loecher) { const l = new T.Path(); l.moveTo(a - c / 2, b - e / 2); l.lineTo(a - c / 2, b + e / 2); l.lineTo(a + c / 2, b + e / 2); l.lineTo(a + c / 2, b - e / 2); l.closePath(); s.holes.push(l); }
  const b = min(.03, d / 4, r / 2), g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -(d - 2 * b) / 2); return g;
}
export const liegend = g => g.rotateX(-PI / 2);      // Platte hinlegen: y wird zu -z

export class Schwarm {                                // leuchtende Punkte
  constructor(o, n, groesse, farbe = '#62c4ff') { this.n = n; this.p = new Float32Array(n * 3).fill(99); this.f = new Float32Array(n * 3); this.c = new T.Color(farbe); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('color', new T.BufferAttribute(this.f, 3)); const q = this.netz = new T.Points(g, new T.PointsMaterial({ map: punkt(), size: groesse, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); q.frustumCulled = false; q.renderOrder = 5; o.add(q); }
  setz(i, x, y, z, h = 1, c = this.c) { const k = i * 3; this.p[k] = x; this.p[k + 1] = y; this.p[k + 2] = z; this.f[k] = c.r * h; this.f[k + 1] = c.g * h; this.f[k + 2] = c.b * h; }
  fertig() { this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; }
}
export const schein = (o, farbe, x = 0, y = 0, z = 0, g = 1) => { const q = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: farbe, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); q.position.set(x, y, z); q.scale.set(g, g, 1); q.renderOrder = 6; o.add(q); return q; };

export class Basis {
  constructor(canvas, gruppen, ansichten) {
    this.r = zeichner(canvas); this.s = new T.Scene(); licht(this.r, this.s); this.s.environmentIntensity = .95; this.k = new T.PerspectiveCamera(30, 1, .1, 120); this.dreh = { a: 0, b: 0 }; this.dichte = min(2, window.devicePixelRatio || 1); this.t = 0; this.st = labor();
    this.g = {}; for (const n of gruppen) { this.g[n] = new T.Group(); this.s.add(this.g[n]); } this.B = ansichten; const e = Object.values(ansichten)[0]; this.blick = { ...e, m: e.m.clone() }; this.fahrt = null;
  }
  zeig(n) { this.jetzt = n; for (const i in this.g) this.g[i].visible = i === n; }
  fahr(n, d) { const z = this.B[n]; if (!d) { this.blick = { ...z, m: z.m.clone() }; this.fahrt = null; } else this.fahrt = { t: 0, d, von: { ...this.blick, m: this.blick.m.clone() }, zu: z }; }
  kamera(dt) { this.t += dt; const f = this.fahrt; if (!f) return; f.t += dt; const k = glatt(klemm(f.t / f.d)); for (const i of ['w', 'h', 'a', 'b']) this.blick[i] = f.von[i] + (f.zu[i] - f.von[i]) * k; this.blick.m.lerpVectors(f.von.m, f.zu.m, k); if (k >= 1) this.fahrt = null; }
  groesse(w, h) { if (this.w === w && this.h === h && this.dd === this.dichte) return; this.w = w; this.h = h; this.dd = this.dichte; this.r.setPixelRatio(this.dichte); this.r.setSize(w, h, false); this.k.aspect = w / h; }
  setze(frei) { const b = this.blick, e = einpassen({ w: this.w, h: this.h, frei, mitte: b.m, breite: b.w, hoehe: b.h, a: b.a * G + this.dreh.a, b: klemm(b.b * G + this.dreh.b, .03, 1.5) }); this.k.position.copy(e.ort); this.k.lookAt(b.m); this.k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h); this.k.updateProjectionMatrix(); this.k.updateMatrixWorld(); }
  male() { this.r.setClearColor('#0b0806', 1); this.r.render(this.s, this.k); }
  auf3D(p) { return aufsBild(p, this.k, this.w, this.h); }
}
