// Der Mondboden als Höhenfeld: n × n Felder, L km breit, an den Rändern nahtlos wiederholt. Krater werden nacheinander hineingestempelt, jeder neue verwischt die alten.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import { form } from './physik.js';
const { min, max, abs, hypot, floor, ceil, PI, cos, sin, atan2, exp, sqrt, round } = Math, hf = THREE.DataUtils.toHalfFloat;
export const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const weich = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const K = 32;      // Kachel, in der Steigungen neu gerechnet werden
export class Relief {
  constructor(n, L) { this.n = n; this.L = L; this.h = new Float32Array(n * n); this.al = new Float32Array(n * n).fill(.3); this.d = new Uint16Array(n * n * 4); this.k = n / K; this.neu = new Uint8Array(this.k * this.k).fill(1); const t = this.tex = new THREE.DataTexture(this.d, n, n, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; }
  wie(o) { this.h.set(o.h); this.al.set(o.al); this.d.set(o.d); this.neu.fill(0); this.L = o.L; this.tex.needsUpdate = true; for (let i = 0; i < this.neu.length; i++) this.neu[i] = o.neu[i]; return this; }
  an(x, z) { const n = this.n, q = v => ((floor((v / this.L + .5) * n) % n) + n) % n; return this.h[q(z) * n + q(x)]; }
  // sanfte Wellen aus wenigen Schwingungen, nahtlos
  wellen(samen, hoch, von = 1, bis = 5, rau = 1.3) { const r = zufall(samen), n = this.n, W = []; for (let i = 0; i < 26; i++) { const a = round((r() * 2 - 1) * bis), b = round((r() * 2 - 1) * bis), f = hypot(a, b); if (f < von || f > bis) continue; W.push([a, b, r() * 7, f ** -rau]); } let s = 0; for (const w of W) s += w[3] * w[3] / 2; s = hoch / sqrt(s || 1); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let v = 0; for (const [a, b, p, g] of W) v += g * cos((a * i + b * j) / n * 2 * PI + p); this.h[j * n + i] += v * s; } this.neu.fill(1); }
  farbe(v, samen = 5) { const r = zufall(samen), n = this.n; const W = []; for (let i = 0; i < 9; i++) W.push([round((r() * 2 - 1) * 4), round((r() * 2 - 1) * 4), r() * 7]); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let q = 0; for (const [a, b, p] of W) q += cos((a * i + b * j) / n * 2 * PI + p); this.al[j * n + i] = v * (1 + q * .018); } this.neu.fill(1); }
  // D Durchmesser km, hell: Helligkeit des frischen Gesteins, strahl: wie weit die hellen Strahlen reichen (in Halbmessern)
  stempel(x, z, D, samen = 1, { hell = .5, strahl = 2.6, mulde = false } = {}) {
    const { n, L, h, al } = this, R = D / 2, q = form(D), c = L / n, X = (x / L + .5) * n - .5, Z = (z / L + .5) * n - .5, weit = max(2.6, strahl), w = min(ceil(weit * R / c) + 1, n >> 1), r = zufall(samen * 7919 + 13), ph = Array.from({ length: 9 }, () => r() * 6.283), komplex = q.boden > 0, bo = q.boden / D, T = q.tief, RH = q.rand;
    let m = 0; for (let i = 0; i < 16; i++) { const a = i * PI / 8, f = i & 1 ? .95 : .5; m += this.an(x + cos(a) * R * f, z + sin(a) * R * f); } m /= 16; if (D < 4 * c) m = m * .6 + this.an(x, z) * .4;
    const zack = []; for (let i = 0; i < 64; i++) zack.push(r() ** 2.2); const zs = f => { const a = ((f / 6.28318 + 1) % 1) * 64, i = floor(a), t = a - i; return zack[i & 63] * (1 - t) + zack[i + 1 & 63] * t; };
    const iz = round(Z), ix = round(X);
    for (let dj = -w; dj <= w; dj++) { const j = ((iz + dj) % n + n) % n, dz = (iz + dj - Z) * c; for (let di = -w; di <= w; di++) {
      const dx = (ix + di - X) * c, rr = hypot(dx, dz); if (rr > weit * R) continue; const i = ((ix + di) % n + n) % n, a = atan2(dz, dx), u = rr / R / (1 + (komplex ? .035 : .018) * (cos(3 * a + ph[0]) + cos(5 * a + ph[1]) + .7 * cos(8 * a + ph[2]))), o = j * n + i; let y, k;
      if (u < 1) { k = 1; if (!komplex) y = RH - T * (1 - max(0, u - .08) ** 1.55 / .8787); else { const v = (u - bo) / (1 - bo), e = .16 + .03 * cos(7 * a + ph[3]); let s = 0; if (v > 0) { const t = v * 3.2 + .22 * sin(4 * a + ph[4]) + .16 * sin(9 * a + ph[5]), g = floor(t), p = t - g; s = min(1, max(0, (g + weich(.28, 1, p) * .8 + p * .2) / 3.2)); s = s * .55 + v * v * .2 + v * .25; } y = -T + RH + T * min(1, s); if (q.berg) { const px = dx / R, pz = dz / R, g = (x0, z0, b) => { const r = hypot(px - x0, pz - z0) / b / (1 + .22 * cos(3 * a + ph[7]) + .16 * cos(7 * a + ph[8])); return r < 1 ? (1 - r) ** 1.25 : 0; }; y += q.berg * max(g(.05 * cos(ph[6]), .05 * sin(ph[6]), .27), .78 * g(.17 * cos(ph[5]), .17 * sin(ph[5]), .2), .6 * g(.16 * cos(ph[5] + 2.4), .16 * sin(ph[5] + 2.4), .18)); } y += .012 * T * (sin(u * 31 + ph[2]) * sin(a * 6 + ph[1]) + sin(a * 13 + u * 17)); } }
      else { const f = u ** -3, hue = 1 + .55 * (zs(a) - .3) * min(1, (u - 1) * 2) + .2 * sin(a * 11 + u * 9 + ph[3]) * min(1, (u - 1) * 3); y = RH * f * hue * (1 - weich(weit * .7, weit, u)); k = u ** -4; }
      h[o] = mulde ? h[o] + y * .9 : h[o] * (1 - k) + m * k + y;
      const st = u < 1 ? .85 : max(0, 1 - (u - 1) / (strahl - 1)) ** 1.3 * (u < 1.5 ? 1 : .22 + 1.15 * zs(a)) ; al[o] += (hell - al[o]) * min(1, st);
    } }
    this.schmutz(ix, iz, w);
  }
  // altes, weites Becken: R Halbmesser, t Tiefe
  becken(x, z, R, t) { const { n, L, h } = this; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let dx = (i + .5) / n * L - L / 2 - x, dz = (j + .5) / n * L - L / 2 - z; dx -= L * round(dx / L); dz -= L * round(dz / L); const a = atan2(dz, dx), u = hypot(dx, dz) / R / (1 + .07 * cos(3 * a + 1) + .05 * cos(5 * a + 2.2) + .03 * sin(9 * a)); h[j * n + i] += u < 1 ? -t * (1 - u ** 3.4) + t * .16 * u ** 6 : t * .16 * u ** -5; } this.neu.fill(1); }
  fluten(y, al, x, z, R) { const { h, n, L } = this; let k = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let dx = (i + .5) / n * L - L / 2 - x, dz = (j + .5) / n * L - L / 2 - z; dx -= L * round(dx / L); dz -= L * round(dz / L); const s = y - max(0, hypot(dx, dz) - R) * .13, o = j * n + i; if (h[o] < s) { h[o] = s; this.al[o] = al; k++; } } this.neu.fill(1); return k / n / n; }
  schmutz(ix, iz, w) { const k = this.k; for (let b = floor((iz - w - 1) / K); b <= floor((iz + w + 1) / K); b++) for (let a = floor((ix - w - 1) / K); a <= floor((ix + w + 1) / K); a++) this.neu[((b % k + k) % k) * k + (a % k + k) % k] = 1; }
  // winzige Einschläge schleifen alles langsam rund
  schleife(s) { const { n, h } = this, a = this.alt ||= new Float32Array(n * n); a.set(h); for (let j = 0; j < n; j++) { const o = ((j + n - 1) % n) * n, u = ((j + 1) % n) * n, m = j * n; for (let i = 0; i < n; i++) { const l = i ? i - 1 : n - 1, r = i < n - 1 ? i + 1 : 0; h[m + i] += s * (a[o + i] + a[u + i] + a[m + l] + a[m + r] - 4 * a[m + i]); } } this.neu.fill(1); }
  bleiche(s, ziel) { const a = this.al; for (let i = 0; i < a.length; i++) a[i] += (ziel(i) - a[i]) * s; this.neu.fill(1); }
  lade() {      // Steigung, Höhe, Helligkeit in die Karte für die Grafikeinheit
    const { n, h, al, d, k, neu } = this, f = n / this.L / 2; let was = false;
    for (let b = 0; b < k; b++) for (let a = 0; a < k; a++) { if (!neu[b * k + a]) continue; neu[b * k + a] = 0; was = true; for (let j = b * K; j < b * K + K; j++) { const o = ((j + n - 1) % n) * n, u = ((j + 1) % n) * n, m = j * n; for (let i = a * K; i < a * K + K; i++) { const l = i ? i - 1 : n - 1, r = i < n - 1 ? i + 1 : 0, p = (m + i) * 4; d[p] = hf((h[m + r] - h[m + l]) * f); d[p + 1] = hf((h[u + i] - h[o + i]) * f); d[p + 2] = hf(h[m + i]); d[p + 3] = hf(al[m + i]); } } }
    if (was) this.tex.needsUpdate = true; return was;
  }
}
