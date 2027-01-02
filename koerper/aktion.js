// „In Aktion“: Jeder Körperteil zeigt, wozu er da ist. Gelenke bewegen sich (BEW in gewebe.js), Ströme und Signale laufen auf den Mittellinien aus wege.js. Was welcher Teil tut, steht in tun.js
import * as T from '../saturn-v/lib/three.module.min.js';
import { BEW } from './gewebe.js';
import { ORGANE } from './organe.js';
import { STUECKE } from './lagen.js';
import { ZAHLEN, WEGE } from './wege.js';
import { TUN } from './tun.js';
import { Herz } from './herz.js';
const { min, max, sin, cos, exp, abs, floor, PI, hypot, random, sqrt } = Math, V = (x, y, z) => new T.Vector3(x, y, z), klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), G = PI / 180;
let LINIEN = null;
async function linien() {
  if (LINIEN) return LINIEN; const u = Uint8Array.from(atob(WEGE), c => c.charCodeAt(0)), a = new Int16Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = a.length / 4, P = new Float32Array(n * 4);
  for (let k = 0; k < 4; k++) { let s = 0; for (let i = 0; i < n; i++) { s = (s + a[k * n + i]) << 16 >> 16; P[i * 4 + k] = s / (k < 3 ? 100 : 1000); } } const L = {}; let o = 0;
  for (const k in ZAHLEN) { L[k] = ZAHLEN[k].map(z => { const p = P.slice(o * 4, (o + z) * 4); o += z; return p; }); } for (const k in L) if (k.endsWith('_l')) L[k].push(...L[k].map(p => { const q = p.slice(); for (let i = 0; i < q.length; i += 4) q[i] = -q[i]; return q; })); return LINIEN = L;
}
const dreh_ = p => { const n = p.length / 4, q = new Float32Array(p.length); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) q[i * 4 + k] = p[(n - 1 - i) * 4 + k]; return q; };
const laenge = p => { const n = p.length / 4, s = new Float32Array(n); for (let i = 1; i < n; i++) s[i] = s[i - 1] + hypot(p[i * 4] - p[i * 4 - 4], p[i * 4 + 1] - p[i * 4 - 3], p[i * 4 + 2] - p[i * 4 - 2]); return s; };
const dicke = p => p[3] - p[p.length - 1];
const hole = (L, w) => w.flatMap(x => typeof x === 'string' ? L[x] || [] : [x]);

// Viele kleine Kugeln, die auf Linien laufen. f: Farbe oder zwei Farben (Verlauf), rein: von dünn nach dick (Venen), kette: von Linie zu Linie weiter
class Strom {
  constructor(A, { w, n = 400, r = .12, f = '#d8251c', v = 9, puls = 0, rein = false, rueck = false, kette = false, breit = .6, leucht = .35, form = 'kugel', ab = 0, filter }) {
    let L = hole(A.L, w); if (filter) L = L.filter(filter); if (rein) L = L.map(p => dicke(p) > .002 ? dreh_(p) : p); if (rueck) L = L.map(dreh_); this.L = L; this.S = L.map(laenge); this.kette = kette; this.v = v; this.puls = puls; this.r = r; this.breit = breit; this.n = n; this.an = 1; this.f = [].concat(f).map(c => new T.Color(c)); const g = L.map((p, i) => this.S[i].at(-1) * max(.25, p[3]) ** .6); let s = 0; this.sum = g.map(x => s += x);
    const geo = form === 'zelle' ? new T.SphereGeometry(1, 10, 8).scale(1, .38, 1) : new T.IcosahedronGeometry(1, 2), m = this.m = new T.InstancedMesh(geo, new T.MeshStandardMaterial({ color: '#fff', roughness: .35, emissive: '#fff', emissiveIntensity: 0, envMapIntensity: 1 }), n); m.material.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight+=diffuseColor.rgb*${leucht.toFixed(2)};\n#include <opaque_fragment>`); }; m.frustumCulled = false; m.renderOrder = 2; A.g.add(m);
    this.q = Array.from({ length: n }, () => { const e = { l: 0, s: 0, o: V(random() - .5, random() - .5, random() - .5).normalize().multiplyScalar(sqrt(random())), v: .75 + random() * .5, g: .8 + random() * .4, d: V(random() * 6, random() * 6, random() * 6) }; this.neu(e); e.s = random() * this.S[e.l].at(-1) * (ab ? 0 : 1) - ab * random(); return e; }); this.M = new T.Matrix4(); this.Q = new T.Quaternion(); this.E = new T.Euler(); this.P = V(); this.c = new T.Color(); this.q.forEach((e, i) => m.setColorAt(i, this.f[0])); this.schritt(0, 0);
  }
  neu(e) { if (this.kette) { e.l = 0; e.s = 0; return; } const x = random() * this.sum.at(-1); let i = this.sum.findIndex(s => s > x); e.l = max(0, i); e.s = 0; }
  ort(e, aus) { const p = this.L[e.l], S = this.S[e.l], s = e.s; let i = e.i || 1; if (i >= S.length || S[i - 1] > s) i = 1; while (i < S.length - 1 && S[i] < s) i++; e.i = i; const a = (i - 1) * 4, k = klemm((s - S[i - 1]) / (S[i] - S[i - 1] + 1e-6), 0, 1), r = (p[a + 3] + (p[a + 7] - p[a + 3]) * k) * this.breit; aus.set(p[a] + (p[a + 4] - p[a]) * k + e.o.x * r, p[a + 1] + (p[a + 5] - p[a + 1]) * k + e.o.y * r, p[a + 2] + (p[a + 6] - p[a + 2]) * k + e.o.z * r); return r; }
  schritt(dt, t, schlag = 0) {
    const v = this.v * this.an * (this.puls ? 1 - this.puls + this.puls * 2.6 * schlag : 1), zwei = this.f.length > 1; let i = 0; for (const e of this.q) { e.s += v * e.v * dt; if (e.s > this.S[e.l].at(-1)) { if (this.kette && e.l < this.L.length - 1) { e.s -= this.S[e.l].at(-1); e.l++; e.i = 1; } else { this.neu(e); e.i = 1; } } else if (e.s < 0 && v < 0) { e.s = this.S[e.l].at(-1); } const da = e.s < 0 ? 0 : 1, g = this.r * e.g * da * (this.gr || 1); this.ort(e, this.P); this.E.set(e.d.x + t * .8, e.d.y + t * .6, e.d.z); this.Q.setFromEuler(this.E); this.M.compose(this.P, this.Q, this.sk ||= V()); this.M.scale(V(g, g, g)); this.m.setMatrixAt(i, this.M); if (zwei) { const u = this.kette ? (e.l + e.s / this.S[e.l].at(-1)) / this.L.length : e.s / this.S[e.l].at(-1), k = u * (this.f.length - 1), a = min(this.f.length - 2, floor(k)); this.c.copy(this.f[a]).lerp(this.f[a + 1], k - a); this.m.setColorAt(i, this.c); } i++; } this.m.instanceMatrix.needsUpdate = true; if (zwei) this.m.instanceColor.needsUpdate = true;
  }
}
Strom.prototype.sk = V(1, 1, 1);
// Ein Signal läuft als heller Abschnitt über die Linien, von der Wurzel zu den Spitzen (oder zurück). einmal: nur ein Durchlauf, k steuert von außen
class Signal {
  constructor(A, { w, f = '#ffd34a', v = 60, r = .11, l = 90, rein = false, wurzel = [0, 158, -3], dicht = .55, grund = .0, breit = 9, filter }) {
    let L = hole(A.L, w); if (filter) L = L.filter(filter); this.v = v; this.l = l; this.rein = rein; this.breit = breit; this.k = null; const W = V(...wurzel), S = L.map(laenge), E = L.map(p => [V(p[0], p[1], p[2]), V(...p.slice(-4, -1))]); this.B = []; const ab = L.map(() => Infinity), um = L.map(() => false), offen = new Set(L.keys());
    // Entfernung jeder Linie von der Wurzel: immer die Linie anhängen, deren Ende am nächsten liegt
    const nah = E.map(e => e.map(P => [P.distanceToSquared(W), sqrt(P.distanceToSquared(W))])); while (offen.size) { let i = -1, e = 0, bd = Infinity; for (const j of offen) for (const k of [0, 1]) if (nah[j][k][0] < bd) { bd = nah[j][k][0]; i = j; e = k; } if (i < 0) break; offen.delete(i); ab[i] = nah[i][e][1]; um[i] = e === 1; const p = L[i], n = p.length / 4; for (let k = 0; k < n; k++) { const s = ab[i] + (e ? S[i][n - 1] - S[i][k] : S[i][k]); for (const j of offen) for (const q of [0, 1]) { const P = E[j][q], h = (P.x - p[k * 4]) ** 2 + (P.y - p[k * 4 + 1]) ** 2 + (P.z - p[k * 4 + 2]) ** 2; if (h < nah[j][q][0]) nah[j][q] = [h, s + sqrt(h)]; } } }
    L.forEach((p, i) => { const s = S[i], ges = s.at(-1); for (let x = 0; x < ges; x += dicht) { let k = 1; while (s[k] < x) k++; const u = (x - s[k - 1]) / (s[k] - s[k - 1] + 1e-6), a = (k - 1) * 4, g = j => p[a + j] + (p[a + 4 + j] - p[a + j]) * u; this.B.push([g(0), g(1), g(2), min(max(r, g(3) * 1.15), r * 1.7), ab[i] + (um[i] ? ges - x : x)]); } }); this.weit = max(...this.B.map(b => b[4])); const n = this.B.length;
    this.m = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(.55), toneMapped: false, transparent: true, blending: T.AdditiveBlending, depthWrite: false }), n); this.m.frustumCulled = false; this.m.renderOrder = 7; A.g.add(this.m); this.M = new T.Matrix4(); this.grund = grund; this.t = 0; this.schritt(0, 0);
  }
  schritt(dt) { this.t += dt; const x = this.k !== null ? this.k * (this.weit + this.breit * 2) - this.breit : this.v * this.t; this.B.forEach((b, i) => { const d = this.rein ? this.weit - b[4] : b[4]; let q = this.k !== null ? (x - d) / this.breit : ((x - d) % this.l + this.l) % this.l / this.breit; if (this.k === null && x < d) q = 9; const h = q > 0 && q < 1 ? sin(PI * (1 - q) ** 1.6) : 0, g = b[3] * (this.grund + 1.7 * h); this.M.makeScale(g, g, g).setPosition(b[0], b[1], b[2]); this.m.setMatrixAt(i, this.M); }); this.m.instanceMatrix.needsUpdate = true; }
}
// Ringe, die sich ausbreiten (Schall)
class Wellen {
  constructor(A, { von, zu, r0 = .4, r1 = 3, n = 6, v = 1, f = '#9fd0ff', wand = false }) { this.a = V(...von); this.b = V(...zu); this.r0 = r0; this.r1 = r1; this.v = v; this.R = []; const g = new T.TorusGeometry(1, .035, 8, 48), q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), this.b.clone().sub(this.a).normalize()); for (let i = 0; i < n; i++) { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: f, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); m.quaternion.copy(q); m.renderOrder = 8; A.g.add(m); this.R.push(m); } this.t = 0; this.an = 1; this.schritt(0); }
  schritt(dt) { this.t += dt * this.v; this.R.forEach((m, i) => { const k = (this.t + i / this.R.length) % 1, r = this.r0 + (this.r1 - this.r0) * k; m.position.lerpVectors(this.a, this.b, k); m.scale.setScalar(r); m.material.opacity = this.an * .9 * sin(PI * k); }); }
}
export class Aktion {
  constructor(S) { this.S = S; this.g = new T.Group(); S.s.add(this.g); this.an = false; }
  kann(id) { return !!TUN(id); }
  async bereit(id) { this.L = await linien(); if (id === 'herz') this.herzform ||= await this.holHerz(); }
  herz() { return this.hz = new Herz(this, this.herzform); }
  // Anfangen. Ergebnis: { satz, regler, gold }
  beginne(id) {
    this.leer(); const S = this.S, o = ORGANE[id], d = TUN(id, this), T_ = this.d = typeof d === 'function' ? d(this) : d; this.id = id; this.an = true; this.t = 0; this.zk = 0; S.fertig(); const ist = (m, t) => m && (m === true || (typeof m === 'function' ? m(t.n) : m instanceof RegExp ? m.test(t.n) : m.includes(t.n)));
    const eigen = t => o.t.includes(t.n); for (const t of S.teile.values()) { t.war = t.soll; const e = eigen(t); t.soll = ist(T_.weg, t) ? 0 : ist(T_.fest, t) || e && T_.selbst !== 'glas' && T_.selbst !== 'weg' ? 2 : ist(T_.glas, t) || e && T_.selbst === 'glas' || t.n === 'haut' && T_.haut !== false ? 1 : 0; t.u.uAkt.value = t.g.uAkt.value = e || ist(T_.wirk, t) ? 1 : 0; t.akt = e; t.u.uGold.value = e && T_.gold !== false ? T_.gold ?? .5 : 0; } S.wahl = null; S.stelle(); S.glanz = T_.gold === false ? null : id; S.akt = this;
    const Z = S.Z; Z.gw.fill(-1); if (T_.gew) for (let i = 0; i < Z.N; i++) { const s = Z.st[i], n = STUECKE[s.t]?.[s.k] || '', g = T_.gew(s.t, n, s.s, s, i); for (let k = 0; k < 4; k++) Z.gw[i * 4 + k] = Array.isArray(g) ? g[k] ?? 0 : g; } Z.gewicht.needsUpdate = true;
    this.S_ = (T_.strom || []).map(x => new Strom(this, x)); this.N_ = (T_.signal || []).map(x => new Signal(this, x)); this.W_ = (T_.wellen || []).map(x => new Wellen(this, x)); T_.start?.(this); this.k = T_.regler ? T_.regler.wert ?? 0 : 0; this.ziel = T_.einmal ? 1 : null; if (T_.einmal) { this.k = 0; } this.stell();
    const b = T_.blick || (() => { const B = S.kasten(id), P = B.getCenter(V()), s = B.getSize(V()), f = T_.nah || 1.5; return [P.x, P.y, P.z, max(s.x, s.z) * f + 2, s.y * f + 2, 20, 6]; })(); S.fliege(V(b[0], b[1], b[2]), b[3], b[4], b[5] * G, (b[6] || 0) * G); return T_;
  }
  noch() { this.ziel = 1; this.k = 0; this.t = 0; this.N_.forEach(s => s.t = 0); this.d.start?.(this); }
  setze(k) { this.ziel = null; this.k = k; this.stell(); }
  leer() { this.an = false; for (const m of [...this.g.children]) { this.g.remove(m); m.geometry?.dispose(); m.material?.dispose(); m.dispose?.(); } this.S_ = []; this.N_ = []; this.W_ = []; this.hz = null; BEW.uGn.value = BEW.uZn.value = BEW.uBn.value = BEW.uKorb.value = 0; BEW.uZnur.value = 0; this.S.akt = null; for (const t of this.S.teile.values()) { t.u.uAkt.value = t.g.uAkt.value = 0; t.u.uBauch.value = t.u.uGold.value = 0; } }
  ende() { this.leer(); this.S.glanz = null; }
  gelenke(l) { BEW.uGn.value = l.length; l.forEach(([p, a, w, b = 1, d = V(0, 1, 0), e = [0, 0, 0, -99], s = [0, 0, 0, 0]], i) => { BEW.uGA.value[i].set(p.x, p.y, p.z, w); BEW.uGX.value[i].set(a.x, a.y, a.z, b); BEW.uGD.value[i].set(d.x, d.y, d.z, 0); BEW.uGE.value[i].set(...e); BEW.uGT.value[i].set(s[0], s[1], s[2], s[3] || 0); }); }
  zug(l, nur = 0) { BEW.uZn.value = l.length; BEW.uZnur.value = nur; l.forEach(([c, r, v, sp = 0], i) => { BEW.uZc.value[i].set(c[0], c[1], c[2], r); BEW.uZv.value[i].set(v[0], v[1], v[2], sp); }); }
  korb(a) { BEW.uKorb.value = a; }
  zugWeich(l) { this.zug(l); BEW.uGn.value = 0; }
  zugAlle(l) { this.zug(l); }
  beulen(l, r = 2) { BEW.uBn.value = l.length; BEW.uBr.value = r; l.forEach((b, i) => BEW.uBl.value[i].set(...b)); }
  punkt(name, s, i = 0) { const p = this.L[name][i], S = laenge(p), x = klemm(s, 0, 1) * S.at(-1); let k = 1; while (k < S.length - 1 && S[k] < x) k++; const u = (x - S[k - 1]) / (S[k] - S[k - 1] + 1e-6), a = (k - 1) * 4; return [0, 1, 2].map(j => p[a + j] + (p[a + 4 + j] - p[a + j]) * u); }
  ding(geo, farbe, o = {}) { const m = new T.Mesh(geo, new T.MeshPhysicalMaterial({ color: farbe, roughness: .45, clearcoat: .4, ...o })); m.frustumCulled = false; this.g.add(m); return m; }
  leuchte(geo, farbe, da = 1) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: farbe, transparent: true, opacity: da, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, side: T.DoubleSide })); m.renderOrder = 8; m.frustumCulled = false; this.g.add(m); return m; }
  stell() { const d = this.d, k = this.k; if (d.tu) d.tu(this, k, this.t); if (d.bauch) for (const t of this.S.teile.values()) if (t.akt || d.mitbauch?.test(t.n)) t.u.uBauch.value = d.bauch * k * (t.akt ? 1 : .6); }
  schritt(dt, puls) {
    if (!this.an) return; this.t += dt; if (this.ziel !== null && this.d.einmal) { this.zk = min(1, this.k_ ?? 0); const s = this.d.einmal; this.k = min(1, this.k + dt / s); if (this.k >= 1) this.ziel = null; this.amRegler?.(this.k); this.stellK(); } else if (this.d.lauft) this.stell(); for (const s of this.S_) s.schritt(dt, this.t, puls); for (const s of this.N_) s.schritt(dt); for (const s of this.W_) s.schritt(dt); this.hz?.schritt(dt);
  }
  stellK() { const k = this.k; this.k = glatt(k); this.stell(); this.k = k; }
}
