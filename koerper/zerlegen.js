// Den Körper zerlegen: Jedes Stück hat eine Nummer, sein Versatz steht in einem kleinen Bild, das alle Netze lesen. Wohin und in welcher Reihenfolge, steht in lagen.js
import * as T from '../saturn-v/lib/three.module.min.js';
import { ZAHL, KASTEN, STUECKE, LAGEN } from './lagen.js';
const { min, max, exp, abs, ceil } = Math, klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), V = (x, y, z) => new T.Vector3(x, y, z);
export class Zerlegung {
  constructor(netze) {
    this.st = []; this.start = {}; for (const n in netze) { const z = netze[n].userData.zahl || 1; this.start[n] = this.st.length; for (const s of n.endsWith('_l') ? [1, -1] : [1]) for (let k = 0; k < z; k++) this.st.push({ t: n, k, s, lo: V(1e9, 1e9, 1e9), hi: V(-1e9, -1e9, -1e9) }); }
    if (this.st.length !== ZAHL) console.error('Stücke passen nicht', this.st.length, ZAHL); const N = this.N = this.st.length, H = this.H = ceil(N / 64); this.d = new Float32Array(64 * H * 4); this.alt = new Float32Array(N * 3); this.bild = new T.DataTexture(this.d, 64, H, T.RGBAFormat, T.FloatType); this.bild.needsUpdate = true; this.gw = new Float32Array(64 * H * 4); this.gewicht = new T.DataTexture(this.gw, 64, H, T.RGBAFormat, T.FloatType); this.gewicht.needsUpdate = true; this.p = 0; this.ziel = 0; this.an = false; this.experte = false; this.morph = 1; this.wahl = -1; this.glanz = new Float32Array(N); this.tafel = {}; this.auf = null; this.offen = false; this.neu = true;
  }
  async lade() { if (this.auf) return; const u = Uint8Array.from(atob(LAGEN), c => c.charCodeAt(0)), b = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), a = new Int16Array(b), N = this.N; let o = 0; for (const k in KASTEN) { this.tafel[k] = a.subarray(o, o + N * 4); o += N * 4; } this.weg = [a.subarray(o, o + N * 3), a.subarray(o + N * 3, o + N * 6)]; this.auf = true; }
  // Jeder Ecke ihre Stücknummer geben, dabei den Kasten je Stück messen
  nummeriere(n, g) { const s = this.start[n], z = g.userData.zahl || 1, K = g.userData.nummer, P = g.attributes.position.array, v = P.length / 3, h = n.endsWith('_l') ? v / 2 : v, A = new Uint16Array(v); for (let i = 0; i < v; i++) { const r = i >= h, q = s + (r ? z : 0) + (K ? K[r ? i - h : i] : 0), b = this.st[q]; A[i] = q; const x = P[i * 3], y = P[i * 3 + 1], w = P[i * 3 + 2]; if (x < b.lo.x) b.lo.x = x; if (x > b.hi.x) b.hi.x = x; if (y < b.lo.y) b.lo.y = y; if (y > b.hi.y) b.hi.y = y; if (w < b.lo.z) b.lo.z = w; if (w > b.hi.z) b.hi.z = w; } g.setAttribute('stueck', new T.BufferAttribute(A, 1)); return g; }
  schluessel() { return this.ansicht + (this.experte ? 1 : 0); }
  stelle(ansicht, an, experte) { const neu = ansicht !== this.ansicht || experte !== this.experte; if (neu) { for (let i = 0; i < this.N; i++) for (let a = 0; a < 3; a++) this.alt[i * 3 + a] = this.d[i * 4 + a]; this.morph = this.p > .01 ? 0 : 1; } this.ansicht = ansicht; this.experte = experte; this.an = an; this.neu = true; }
  kasten(a) { const k = KASTEN[a + (this.experte ? 1 : 0)]; return { lo: V(k[0], k[1], k[2]), hi: V(k[3], k[4], k[5]) }; }
  finde(n) { return this.start[n] ?? -1; }
  // Sofort wieder ganz
  schliesse() { this.p = this.ziel = 0; this.an = false; this.morph = 1; this.neu = true; }
  anzahl(a) { const t = this.tafel[a + (this.experte ? 1 : 0)], N = this.N, s = new Set(); if (!t) return 0; for (let i = 0; i < N; i++) if (t[i] || t[N + i] || t[2 * N + i] || t[3 * N + i]) s.add([t[i], t[N + i], t[2 * N + i], this.experte ? i : 0].join()); return s.size; }
  ort(i) { return V(this.d[i * 4], this.d[i * 4 + 1], this.d[i * 4 + 2]); }
  endort(i) { const t = this.tafel[this.schluessel()], N = this.N; return t ? V(t[i] / 10, t[N + i] / 10, t[2 * N + i] / 10).multiplyScalar(this.ziel > .98 ? 1 : 0).add(this.ziel > .98 ? V(0, 0, 0) : this.ort(i)) : V(0, 0, 0); }
  kastenStk(i) { if (i < 0) return null; const b = new T.Box3(); for (const k of this.mit(i)) b.union(new T.Box3(this.st[k].lo.clone().add(this.endort(k)), this.st[k].hi.clone().add(this.endort(k)))); return b; }
  // Was leuchtet mit? Experte: nur das Stück. Laie: das ganze Teil auf dieser Seite
  mit(i) { if (i < 0) return []; const a = this.st[i]; if (this.experte || a.t === 'hautteile' || a.t.startsWith('m_')) return [i]; return this.st.map((b, k) => b.t === a.t && b.s === a.s ? k : -1).filter(k => k >= 0); }
  waehle(i) { this.wahl = i; this.hell = new Set(this.an ? this.mit(i) : []); this.neu = true; }
  name(i) { if (i < 0) return ''; const a = this.st[i], n = STUECKE[a.t]?.[a.k]; if (!n) return a.s && a.t.endsWith('_l') ? a.s > 0 ? 'links' : 'rechts' : ''; return n + (a.t.endsWith('_l') ? a.s > 0 ? ' links' : ' rechts' : ''); }
  // p läuft von 0 (ganz) bis 1 (zerlegt). Außen zuerst; jedes Stück geht erst nach vorn oder hinten, dann zur Seite
  schritt(dt) {
    let laeuft = false; if (this.p !== this.ziel) { const v = dt / (this.dauer || 4.2); this.p = this.frei ? this.p + (this.ziel - this.p) * (1 - exp(-dt * 12)) : this.ziel > this.p ? min(this.ziel, this.p + v) : max(this.ziel, this.p - v * 1.5); if (abs(this.p - this.ziel) < .0008) this.p = this.ziel; if (!this.p && !this.frei) setTimeout(() => this.fertig?.()); laeuft = true; } if (this.morph < 1) { this.morph = min(1, this.morph + dt / 1.3); laeuft = true; }
    for (let i = 0; i < this.N; i++) { const z = this.hell?.has(i) ? 1 : 0, g = this.glanz[i]; if (g !== z) { this.glanz[i] = abs(g - z) < .01 ? z : g + (z - g) * (1 - exp(-dt * 9)); laeuft = true; } }
    if (!laeuft && !this.neu) return false; this.neu = false; const t = this.tafel[this.schluessel()], U = this.weg?.[this.experte ? 1 : 0], N = this.N, d = this.d, m = glatt(this.morph), p = this.p; this.offen = p > 0 || this.morph < 1;
    for (let i = 0; i < N; i++) { let x = 0, y = 0, z = 0; if (t && p > 0) { const k = klemm((p * 2.5 - t[3 * N + i] / 100) / 1.05, 0, 1); if (k > 0) { const da = t[i] || t[N + i] || t[2 * N + i] ? glatt(min(1, k * 3)) * (1 - glatt(klemm((k - .5) / .5, 0, 1))) / 10 : 0, a = glatt(min(1, k * 1.7)) / 10, b = glatt(klemm((k - .24) / .76, 0, 1)) / 10; x = t[i] * b + U[i] * da; y = t[N + i] * b + U[N + i] * da; z = t[2 * N + i] * a + U[2 * N + i] * da; } } if (m < 1) { x = this.alt[i * 3] + (x - this.alt[i * 3]) * m; y = this.alt[i * 3 + 1] + (y - this.alt[i * 3 + 1]) * m; z = this.alt[i * 3 + 2] + (z - this.alt[i * 3 + 2]) * m; } d[i * 4] = x; d[i * 4 + 1] = y; d[i * 4 + 2] = z; d[i * 4 + 3] = this.glanz[i]; }
    this.bild.needsUpdate = true; return true;
  }
}
