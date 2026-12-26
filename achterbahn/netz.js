// Kleiner Baukasten für Netze: Rohre, Kästen, Drehkörper, Platten. Jeder Punkt trägt Farbe, Metall und Rauheit.
import * as THREE from '../saturn-v/lib/three.module.min.js';
export const F = {rot: [.52, .030, .016, 0, .44], weiss: [.66, .68, .69, 0, .40], grau: [.30, .32, .34, 0, .5], dunkel: [.045, .05, .056, 0, .55], blank: [.62, .61, .59, 1, .30], zink: [.50, .52, .53, .75, .50], beton: [.36, .345, .32, 0, .92], gelb: [.78, .50, .03, 0, .45], schwarz: [.018, .019, .021, 0, .62], blau: [.02, .055, .17, 0, .35], holz: [.24, .14, .07, 0, .75], leder: [.028, .030, .034, 0, .58], alu: [.70, .71, .72, .9, .36]};
const kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], no = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, ad = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], su = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const vek = {kr, no, ad, su};
export const TEIL = {k: 1};       // Feinheit runder Teile: 1 nah, kleiner für die Ferne und die Schattenkarte
export const ecken = n => Math.max(5, Math.round(n * TEIL.k));
export class Netz {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.w = []; this.i = []; }
  punkt(p, n, f, u = 0, v = 0) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(f[0], f[1], f[2]); this.m.push(f[3], f[4]); this.w.push(u, v); return this.p.length / 3 - 1; }
  viereck(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  // Rohr entlang von Punkten P mit Achsen A, B; r Radius (Zahl oder Funktion), f Farbe oder Funktion(Winkel, i)
  schlauch(P, A, B, r, n, f, S) {
    n = ecken(n); const z = this.p.length / 3; for (let i = 0; i < P.length; i++) for (let k = 0; k <= n; k++) { const w = k / n * 2 * Math.PI, c = Math.cos(w), s = Math.sin(w), N = [A[i][0] * c + B[i][0] * s, A[i][1] * c + B[i][1] * s, A[i][2] * c + B[i][2] * s], q = typeof r === 'function' ? r(i) : r; this.punkt(ad(P[i], N, q), N, typeof f === 'function' ? f(w, i) : f, S ? S[i] : i, w * q); }
    const d = su(P[1], P[0]), c = kr(A[0], B[0]), um = c[0] * d[0] + c[1] * d[1] + c[2] * d[2] < 0;      // Umlaufsinn: Die Außenseite muss vorn sein, sonst stimmt das Licht nicht
    for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < n; k++) { const a = z + i * (n + 1) + k, b = a + n + 1; um ? this.viereck(a, b, b + 1, a + 1) : this.viereck(a, a + 1, b + 1, b); }
  }
  rohr(p, q, r, n, f, o = {}) {       // gerades Rohr, auf Wunsch mit Deckeln und Kegel (r2)
    n = ecken(n); const d = su(q, p), l = Math.hypot(...d), t = no(d), a = no(kr(Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0], t)), b = kr(t, a), z = this.p.length / 3, r2 = o.r2 ?? r; if (l < 1e-4) return;
    for (const [e, R] of [[p, r], [q, r2]]) for (let k = 0; k <= n; k++) { const w = k / n * 2 * Math.PI, N = no(ad(ad([0, 0, 0], a, Math.cos(w)), b, Math.sin(w))); this.punkt(ad(e, N, R), N, f, e === p ? 0 : l, w * R); }
    for (let k = 0; k < n; k++) this.viereck(z + k, z + k + 1, z + k + n + 2, z + k + n + 1);
    if (o.deckel !== false) for (const [e, R, s] of [[p, r, -1], [q, r2, 1]]) { const N = t.map(x => x * s), m = this.punkt(e, N, f), y = this.p.length / 3; for (let k = 0; k <= n; k++) { const w = k / n * 2 * Math.PI; this.punkt(ad(ad(e, a, Math.cos(w) * R), b, Math.sin(w) * R), N, f); } for (let k = 0; k < n; k++) s > 0 ? this.i.push(m, y + k, y + k + 1) : this.i.push(m, y + k + 1, y + k); }
  }
  // Kasten: Mitte m, Achsen x, y, z (Einheit), halbe Maße h; fase: gebrochene Kanten
  kasten(m, x, y, z, h, f, fase = 0) {
    const E = [x, y, z], P = (a, b, c) => ad(ad(ad(m, x, a), y, b), z, c);
    for (let e = 0; e < 3; e++) for (const s of [-1, 1]) { const u = (e + 1) % 3, v = (e + 2) % 3, N = E[e].map(q => q * s), K = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const q = [0, 0, 0]; q[e] = s * h[e]; q[u] = a * (h[u] - fase); q[v] = b * (h[v] - fase); return this.punkt(P(...q), N, f, q[u], q[v]); }); s > 0 ? this.viereck(...K) : this.viereck(K[3], K[2], K[1], K[0]); }
    if (fase) for (let e = 0; e < 3; e++) for (const s of [-1, 1]) for (const t of [-1, 1]) { const u = (e + 1) % 3, v = (e + 2) % 3, N = no(ad(E[u].map(q => q * s), E[v], t)), K = [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([a, b]) => { const q = [0, 0, 0]; q[e] = a * (h[e] - fase); q[u] = s * (b ? h[u] - fase : h[u]); q[v] = t * (b ? h[v] : h[v] - fase); return this.punkt(P(...q), N, f, 0, 0); }); s * t > 0 ? this.viereck(...K) : this.viereck(K[3], K[2], K[1], K[0]); }
  }
  // Platte: Vieleck in der Ebene (a, b) um m, Dicke d entlang n
  platte(m, a, b, n, V, d, f) {
    const z = V.length; for (const s of [-1, 1]) { const N = n.map(q => q * s), y = this.p.length / 3; for (const [u, v] of V) this.punkt(ad(ad(ad(m, a, u), b, v), n, s * d / 2), N, f, u, v); for (let k = 1; k < z - 1; k++) s > 0 ? this.i.push(y, y + k, y + k + 1) : this.i.push(y, y + k + 1, y + k); }
    for (let k = 0; k < z; k++) { const p = V[k], q = V[(k + 1) % z], e = no(ad(a.map(w => w * (q[1] - p[1])), b, -(q[0] - p[0]))), y = this.p.length / 3; for (const [w, s] of [[p, -1], [q, -1], [q, 1], [p, 1]]) this.punkt(ad(ad(ad(m, a, w[0]), b, w[1]), n, s * d / 2), e, f); this.viereck(y, y + 1, y + 2, y + 3); }
  }
  // Fläche aus Querschnitten: Q[i] Liste von Punkten; glatt, geschlossen in Umfangsrichtung, wenn zu
  haut(Q, f, zu = false, um = false) {
    const z = this.p.length / 3, n = Q[0].length, m = Q.length, g = (i, k) => Q[Math.max(0, Math.min(m - 1, i))][zu ? (k + n) % n : Math.max(0, Math.min(n - 1, k))];
    for (let i = 0; i < m; i++) for (let k = 0; k < n + (zu ? 1 : 0); k++) { let N = no(kr(su(g(i, k + 1), g(i, k - 1)), su(g(i + 1, k), g(i - 1, k)))); if (!um) N = N.map(q => -q); this.punkt(g(i, k), N, typeof f === 'function' ? f(i, k) : f, i, k); }
    const w = n + (zu ? 1 : 0); for (let i = 0; i < m - 1; i++) for (let k = 0; k < w - 1; k++) { const a = z + i * w + k, b = a + w; um ? this.viereck(a, a + 1, b + 1, b) : this.viereck(a, b, b + 1, a + 1); }
  }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.p.length / 3; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3)); const N = new Int8Array(n * 4), C = new Uint8Array(n * 4), M = new Uint8Array(n * 4), sq = x => Math.round(255 * Math.sqrt(Math.min(1, Math.max(0, x))));
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { N[4 * i + k] = Math.round(this.n[3 * i + k] * 127); C[4 * i + k] = sq(this.c[3 * i + k]); } C[4 * i + 3] = 255; M[4 * i] = Math.round(this.m[2 * i] * 255); M[4 * i + 1] = Math.round(this.m[2 * i + 1] * 255); }
    g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('fa', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('mr', new THREE.BufferAttribute(M, 4, true)); g.setAttribute('wo', new THREE.BufferAttribute(new Float32Array(this.w), 2)); g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}
// Zusatz für stoff(): Farbe, Metall und Rauheit aus den Punkten, leichte Verschmutzung und Kratzer aus der Nähe
export const PUNKT = {vk: 'attribute vec4 fa,mr;attribute vec2 wo;varying vec3 vF;varying vec2 vM,vO;', vm: 'vF=fa.rgb*fa.rgb;vM=mr.xy;vO=wo;', fk: 'varying vec3 vF;varying vec2 vM,vO;',
  fc: `float ab=length(vWP-cameraPosition),na=1.-smoothstep(6.,38.,ab);vec3 fw=vWP*.37;float sm=texture2D(fein,vO*vec2(.31,.9)).b*.5+texture2D(fein,fw.xz+fw.y*.7).b*.5,kz=texture2D(fein,vO*vec2(1.9,.23)+.2).r;diffuseColor.rgb=vF*mix(1.,.72+.56*sm,.75)*mix(1.,.93+.14*kz,na*.6);`,
  fn: 'metalnessFactor=vM.x;roughnessFactor=clamp(vM.y+(sm-.5)*.22+(kz-.5)*.06*na,.08,1.);'};
