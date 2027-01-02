// Was in der Vase steckt: 10 Liter Wasser (10 kg) oder 12,5 Liter Sand (20 kg). Beim Bruch fließt es auseinander, das Volumen bleibt dabei genau gleich.
import * as T from '../saturn-v/lib/three.module.min.js';
import { punktAuf, WAND, BODEN } from './vase.js';
import { rau } from './stoff.js';
const { PI, sin, cos, min, max, sqrt, pow, exp, hypot, log10 } = Math, NE = 36, NW = 72, Y0 = .0195;
export const INHALT = { leer: { m: 0 }, wasser: { m: 10, V: .010 }, sand: { m: 20, V: .0125 } };
const wand = Array.from({ length: 300 }, (_, i) => { const p = punktAuf(BODEN + (1 - BODEN) * i / 299); return [p.r - p.nr * WAND / 2, p.y - p.ny * WAND / 2]; }), innen = y => { for (let i = 1; i < 300; i++) if (wand[i][1] >= y && wand[i][1] > wand[i - 1][1]) { const a = wand[i - 1], b = wand[i], k = min(1, max(0, (y - a[1]) / (b[1] - a[1]))); return a[0] + (b[0] - a[0]) * k; } return wand[299][0]; };
export class Fuellung {
  constructor(art, E = 100, g = 9.81) {
    this.art = art; const V = this.V = INHALT[art].V; let s = 0, y = Y0; while (s < V && y < .6) { s += PI * innen(y) ** 2 * .001; y += .001; } this.voll = y;
    this.A = Array.from({ length: NE + 1 }, (_, i) => innen(Y0 + i / NE * (y - Y0)) - .002); const f = art === 'sand' ? .28 + .055 * log10(max(1, E)) : .86; this.B = Array.from({ length: NE + 1 }, (_, i) => f * (art === 'sand' ? 1 - i / NE : pow(1 - i / NE, .12))); this.tau = (art === 'sand' ? .12 : .2) * sqrt(9.81 / g); this.R = new Float64Array(NE + 1); this.hr = new Float64Array(64); this.mitte = [0, 0]; this.stelle(-1);
  }
  // Form zur Zeit t nach dem Aufprall: R[i] Radius in der Höhe i/NE · H
  stelle(t) { const s = this.s = t <= 0 ? 0 : 1 - exp(-pow(t / this.tau, 1.5)); let q = 0; for (let i = 0; i <= NE; i++) { this.R[i] = this.A[i] + (this.B[i] - this.A[i]) * s; if (i) q += (this.R[i] ** 2 + this.R[i - 1] ** 2 + this.R[i] * this.R[i - 1]) / 3; } this.H = this.V / (PI * q / NE); this.y0 = Y0 * (1 - s); this.weit = max(...this.R); for (let k = 0; k < 64; k++) { const r = (k + .5) / 64 * this.weit; let i = NE; while (i > 0 && this.R[i] < r) i--; this.hr[k] = this.y0 + i / NE * this.H; } return this; }
  radius(y) { const i = (y - this.y0) / this.H * NE; if (i < 0 || i >= NE) return 0; const k = i | 0; return this.R[k] + (this.R[k + 1] - this.R[k]) * (i - k); }
  hoehe(r) { const k = r / this.weit * 64 | 0; return k > 63 ? 0 : this.hr[k]; }
}
export class Inhalt {
  constructor(o) {
    const g = this.geo = new T.BufferGeometry(), I = [], n = (NE + 1) * NW; g.setAttribute('position', new T.BufferAttribute(new Float32Array((n + 1) * 3), 3)); for (let i = 0; i < NE; i++) for (let j = 0; j < NW; j++) { const a = i * NW + j, b = i * NW + (j + 1) % NW; I.push(a, a + NW, b, b, a + NW, b + NW); } for (let j = 0; j < NW; j++) I.push(NE * NW + j, n, NE * NW + (j + 1) % NW); g.setIndex(I);
    this.st = { sand: rau(new T.MeshStandardMaterial({ color: '#c4a46c', roughness: 1 }), { s: 60, f: .35, b: .0012 }), wasser: new T.MeshPhysicalMaterial({ color: '#5f93b8', roughness: .03, transparent: true, opacity: .34, envMapIntensity: 3.5, depthWrite: false }) }; this.n = new T.Mesh(g, this.st.sand); this.n.receiveShadow = true; this.n.frustumCulled = false; this.n.visible = false; o.add(this.n); this.q0 = new T.Quaternion(); this.p0 = new T.Vector3(); this.eins = new T.Quaternion();
  }
  setze(f) { this.f = f; this.n.visible = !!f; if (f) { this.n.material = this.st[f.art]; this.n.castShadow = f.art === 'sand'; this.zeichne(f.stelle(-1)); } }
  zeichne(f) { const P = this.geo.attributes.position, w = f.art === 'sand' ? .07 : .13; let u = 0; for (let i = 0; i <= NE; i++) for (let j = 0; j < NW; j++) { const a = j / NW * 2 * PI, r = f.R[i] * (1 + f.s * w * (.5 * sin(3 * a + 1) + .4 * sin(5 * a + 2.6) + .3 * sin(8 * a))); P.setXYZ(u++, cos(a) * r, f.y0 + i / NE * f.H, sin(a) * r); } P.setXYZ(u, 0, f.y0 + f.H + (f.art === 'sand' ? f.s * -.002 : 0), 0); P.needsUpdate = true; this.geo.computeVertexNormals(); this.ganz = f.s === 0; }
  // Solange die Vase hält: Lage der Vase (x: Schwerpunkt, q: Drehung, C: Höhe des Schwerpunkts)
  mit(x, q, C) { if (!this.f) return; if (!this.ganz) this.zeichne(this.f.stelle(-1)); this.n.quaternion.set(...q); this.n.position.set(0, -C, 0).applyQuaternion(this.n.quaternion).add(new T.Vector3(...x)); this.q0.copy(this.n.quaternion); this.p0.copy(this.n.position); this.f.mitte = [this.p0.x, this.p0.z]; }
  fliesst(t) { if (!this.f) return; const f = this.f.stelle(t); this.zeichne(f); const k = min(1, f.s * 1.6); this.n.quaternion.slerpQuaternions(this.q0, this.eins, k); this.n.position.set(f.mitte[0], this.p0.y * (1 - k), f.mitte[1]); }
}
