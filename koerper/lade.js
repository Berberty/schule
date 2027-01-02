// Packt koerper.bin aus (gepackt von modell/packe.py): je Teil ein Netz mit Orten in cm, Richtungen und Werten je Punkt
import * as T from '../saturn-v/lib/three.module.min.js';
export async function packung(daten) {       // daten: ArrayBuffer, mit gzip gepackt
  const s = new Response(new Blob([daten]).stream().pipeThrough(new DecompressionStream('gzip'))); return zerlege(new Uint8Array(await s.arrayBuffer()));
}
export function zerlege(u) {
  const n = new DataView(u.buffer, u.byteOffset).getUint32(0, true), kopf = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), teile = {}; let o = 4 + n;
  for (const k of kopf) {
    const P = new Float32Array(k.v * 3), N = new Int8Array(k.v * 4), q = k.g / 65535;
    for (let a = 0; a < 3; a++) { let s = 0; for (let i = 0; i < k.v; i++) { const z = u[o + i] | u[o + k.v + i] << 8; s = (s + (z & 1 ? -(z + 1 >> 1) : z >> 1)) & 65535; P[i * 3 + a] = k.lo[a] + s * q; } o += k.v * 2; }
    const A = new Int8Array(k.v), B = new Int8Array(k.v); for (const R of [A, B]) { let s = 0; for (let i = 0; i < k.v; i++) { s = (s + u[o + i]) & 255; R[i] = s << 24 >> 24; } o += k.v; }
    for (let i = 0; i < k.v; i++) { let x = A[i] / 127, y = B[i] / 127, z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = x; x = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(a)) * (y >= 0 ? 1 : -1); } const l = 127 / Math.hypot(x, y, z); N[i * 4] = Math.round(x * l); N[i * 4 + 1] = Math.round(y * l); N[i * 4 + 2] = Math.round(z * l); }
    const g = new T.BufferGeometry(); if (k.c) { const C = new Uint8Array(k.v * k.c); for (let a = 0; a < k.c; a++) { let s = 0; for (let i = 0; i < k.v; i++) { s = (s + u[o + i]) & 255; C[i * k.c + a] = s; } o += k.v; } g.setAttribute('wert', new T.BufferAttribute(C, k.c, true)); }
    if (k.a) { const C = new Uint8Array(k.v); let s = 0; for (let i = 0; i < k.v; i++) { s = (s + u[o + i]) & 255; C[i] = s; } o += k.v; g.setAttribute('tief', new T.BufferAttribute(C, 1, true)); }
    if (k.f) { const C = new Uint16Array(k.v * k.f); for (let a = 0; a < k.f; a++) { let s = 0; for (let i = 0; i < k.v; i++) { const z = u[o + i] | u[o + k.v + i] << 8; s = (s + (z & 1 ? -(z + 1 >> 1) : z >> 1)) & 65535; C[i * k.f + a] = s; } o += k.v * 2; } g.setAttribute('faser', new T.BufferAttribute(C, k.f, true)); }
    if (k.s) { const C = new Uint8Array(k.v); let s = 0; for (let i = 0; i < k.v; i++) { s = (s + u[o + i]) & 255; C[i] = s; } o += k.v; g.userData.nummer = C; g.userData.zahl = k.s; }
    const m = k.t * 3, I = k.v > 65535 ? new Uint32Array(m) : new Uint16Array(m); let hoch = 0; for (let i = 0; i < m; i++) { const d = u[o + i] | u[o + m + i] << 8 | (k.b > 2 ? u[o + 2 * m + i] << 16 : 0); I[i] = hoch - d; if (!d) hoch++; } o += m * k.b;
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setIndex(new T.BufferAttribute(I, 1)); g.computeBoundingBox(); g.computeBoundingSphere(); teile[k.n] = g;
  } return teile;
}
// Aus der rechten Seite die linke machen (und umgekehrt)
export function gespiegelt(g) { const s = new T.BufferGeometry(), p = g.attributes.position.array.slice(), n = g.attributes.normal.array.slice(), i = g.index.array.slice(); for (let a = 0; a < p.length; a += 3) p[a] = -p[a]; for (let a = 0; a < n.length; a += 4) n[a] = -n[a]; for (let a = 0; a < i.length; a += 3) { const t = i[a]; i[a] = i[a + 1]; i[a + 1] = t; } s.setAttribute('position', new T.BufferAttribute(p, 3)); s.setAttribute('normal', new T.BufferAttribute(n, 4, true)); for (const a of ['wert', 'tief', 'faser']) if (g.attributes[a]) s.setAttribute(a, g.attributes[a]); s.setIndex(new T.BufferAttribute(i, 1)); s.computeBoundingBox(); s.computeBoundingSphere(); return s; }

// Datei holen. Steckt sie in der Seite selbst (Vorschau), wird sie hier entpackt, denn dort ist fetch auf data: gesperrt
export async function hol(u) { if (u.startsWith('data:')) { const t = atob(u.slice(u.indexOf(',') + 1)), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a.buffer; } const r = await fetch(u); if (!r.ok) throw Error('Daten fehlen'); return r.arrayBuffer(); }
