// Nur Rechnung, ohne Grafik: eine runde Schale mit Plättchen und eine lange Platte mit Feldern verschieden starken Mittels.
const { min, max, exp, log, floor, hypot, PI } = Math;
export const zufall = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---------- Runde Schale: 90 mm breit, Plättchen 6 mm ----------
// Das Penicillin wandert aus dem Plättchen in den Nährboden (Diffusion in der Fläche). Wo es stark genug ist, solange dort erst wenige Bakterien sitzen, sterben sie. So entsteht der Rand des Hofs von selbst.
export const RADIUS = 45, D = 1.4, SCHWELLE = 1, MENGE = 9000, RATE = .95;      // mm, mm²/h, Schwelle = 1, Menge passend zu einem Hof von rund 3 cm gewählt
export const staerke = (r, t) => t <= 0 ? 0 : MENGE / (4 * PI * D * t) * exp(-r * r / (4 * D * t));
export class Schale {
  constructor(n = 300, saat = 7) { this.n = n; this.z = zufall(saat); this.dicht = new Float32Array(n * n); this.nass = new Float32Array(n * n); this.art = new Uint8Array(n * n); this.eigen = new Float32Array(n * n); this.in = new Uint8Array(n * n); this.mm = 2 * RADIUS / n; this.leer(); }
  leer() {
    const n = this.n; this.t = 0; this.platz = []; this.flaeche = 0; this.bedeckt = 0; this.dicht.fill(0); this.nass.fill(0); this.art.fill(0);
    for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i++) { const r = hypot(k - n / 2 + .5, j - n / 2 + .5) * this.mm; this.in[i] = r < RADIUS - 1.2 ? 1 : 0; this.flaeche += this.in[i]; }
    const q = 76, f = Float32Array.from({ length: q * q }, () => this.z()), w = x => x * x * (3 - 2 * x);      // weich verlaufendes Rauschen, sonst franst der Hof pixelig aus
    for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i++) { const x = k / 4, y = j / 4, a = floor(x), b = floor(y), u = w(x - a), v = w(y - b), p = b * q + a; this.eigen[i] = .78 + .44 * ((f[p] * (1 - u) + f[p + 1] * u) * (1 - v) + (f[p + q] * (1 - u) + f[p + q + 1] * u) * v); }
  }
  get anteil() { return this.bedeckt / this.flaeche; }
  // Mit dem Wattestab über den Nährboden: x, y in mm von der Mitte
  wisch(x, y, breit = 5) { const n = this.n, q = this.mm, a = x / q + n / 2, b = y / q + n / 2, r = breit / q; for (let j = max(0, floor(b - r)); j <= min(n - 1, b + r); j++) for (let k = max(0, floor(a - r)); k <= min(n - 1, a + r); k++) { const i = j * n + k; if (!this.in[i] || hypot(k - a, j - b) > r) continue; if (!this.nass[i]) { this.bedeckt++; this.dicht[i] = .0006 * (.7 + .9 * this.z()); } this.nass[i] = 1; } }
  lege(x, y, wirkt) { this.platz.push({ x, y, wirkt }); }
  tropfen(x, y) { const n = this.n, i = floor(y / this.mm + n / 2) * n + floor(x / this.mm + n / 2); this.kol = { x, y, r: .3 }; this.art[i] = 1; this.dicht[i] = .4; }      // ein Bakterium, dem das Mittel nichts anhaben kann
  tick(dt) {                                                                       // dt in Stunden
    this.t += dt; const n = this.n, w = this.platz.filter(p => p.wirkt), g = exp(RATE * dt), tot = exp(-2.2 * dt);
    for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i++) {
      let d = this.dicht[i]; if (!d || this.art[i]) continue; let weg = false;
      if (d < .35) for (const p of w) { const r = hypot((k - n / 2 + .5) * this.mm - p.x, (j - n / 2 + .5) * this.mm - p.y); if (r < 30 && staerke(max(r, 1), this.t) > SCHWELLE * (.97 + .05 * (this.eigen[i] - .78))) { weg = true; break; } }
      this.dicht[i] = weg ? (d < 1e-6 ? 0 : d * tot) : min(1, d * (1 + (g - 1) * (1 - d) * this.eigen[i]));
    }
  }
  // Die unempfindliche Kolonie breitet sich langsam aus
  kolonie(dt) { const K = this.kol, n = this.n; K.r = min(3.1, K.r + dt * .085); for (let j = 0, i = 0; j < n; j++) for (let k = 0; k < n; k++, i++) { const x = (k - n / 2 + .5) * this.mm - K.x, y = (j - n / 2 + .5) * this.mm - K.y, r = hypot(x, y) / K.r / (1 + .05 * Math.sin(3 * Math.atan2(y, x) + 1)); if (r < 1.12) { this.art[i] = 1; this.dicht[i] = max(this.dicht[i], min(1, (1.12 - r) * 4) * (1 - .25 * r * r)); } } }      // wächst als runde, gewölbte Kuppe
}

// ---------- Lange Platte: unten aussäen, nach oben immer neue Felder ----------
// Nur die Front teilt sich. Jede Teilung kann zufällig eine Veränderung bringen, egal ob sie nützt. Wer eine Stufe mehr verträgt, kann in ein stärkeres Feld hinein. Niemand steuert das.
export const DOSEN = [0, 3, 30, 300, 3000], MUT = .0005, TAG = 125;          // Vielfache der Menge, die das ursprüngliche Bakterium gerade stoppt; Rechenschritte je Tag
export const noetig = d => d <= 0 ? 0 : DOSEN.indexOf(d);                          // so viele Veränderungen nacheinander braucht es
export class Platte {
  constructor(w = 150, h = 300) { this.w = w; this.h = h; this.was = new Int8Array(w * h); this.alter = new Uint16Array(w * h); this.stamm = new Uint8Array(w * h); this.neu(); }
  neu(felder = [0, 0, 0, 0, 0], saat = Math.random() * 1e9 | 0) {
    this.z = zufall(saat); this.felder = felder.slice(); this.was.fill(-1); this.alter.fill(0); this.stamm.fill(0); this.t = 0; this.front = []; this.hoch = 0; this.ereignis = []; this.erste = Array(5).fill(false); this.namen = 1; this.geaendert = null;
    const { w } = this; for (let k = 0; k < w; k++) for (let j = 0; j < 3; j++) if (this.z() < .8) { this.was[j * w + k] = 0; this.front.push(j * w + k); }
  }
  feld(j) { return min(4, floor(j / this.h * 5)); }
  tick() {
    this.t++; const { w, h, was, front, z } = this;
    for (let n = front.length, a = 0; a < n; a++) {
      const i = front[a]; if (z() > .55) continue; const k = i % w, j = (i - k) / w, r = z() * 8 | 0, dx = [1, -1, 0, 0, 1, -1, 1, -1][r], dy = [0, 0, 1, -1, 1, 1, -1, -1][r]; if (r > 3 && z() > .6) continue;
      const K = k + dx, J = j + dy; if (K < 0 || K >= w || J < 0 || J >= h) continue; const q = J * w + K; if (was[q] >= 0) continue;
      let s = was[i], st = this.stamm[i]; if (z() < MUT && s < 4) { s++; st = this.namen++ % 250 + 1; }
      const f = this.feld(J); if (noetig(this.felder[f]) > s) continue;
      was[q] = s; this.stamm[q] = st; this.alter[q] = this.t; front.push(q);
      if (J > this.hoch) this.hoch = J;
      if (!this.erste[f] && f > 0) { this.erste[f] = true; this.ereignis.push({ feld: f, k: K, j: J, stufe: s }); }
    }
    if (this.t % 12 === 0) this.front = front.filter(i => { const k = i % w, j = (i - k) / w; for (let y = max(0, j - 1); y <= min(h - 1, j + 1); y++) for (let x = max(0, k - 1); x <= min(w - 1, k + 1); x++) if (was[y * w + x] < 0) return true; return false; });
  }
  get oben() { return this.hoch >= this.h - 4; }
  get tag() { return this.t / TAG; }
}
