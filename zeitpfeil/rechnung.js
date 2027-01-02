// Nur Rechnung: Teilchen, die aneinander und an den Wänden abprallen. Die Orte sind ganze Zahlen, darum lässt sich jeder Lauf auf den letzten Schritt genau umkehren.
const { sqrt, round, random, cos, sin, PI, log, log2, log10, floor } = Math, E = 2 ** 34;
export class Stoesse {                                                         // Kasten 0..b mal 0..h, Radius r, Schritt dt, Härte k
  constructor({ b, h, r, dt = 1 / 800, k = 120000 }) { Object.assign(this, { b, h, r, dt, k }); this.x = []; this.a = []; this.bis = b; this.n = 0; }
  dazu(x, y, vx, vy) { this.x.push(round(x * E), round(y * E)); this.a.push(round((x - vx * this.dt) * E), round((y - vy * this.dt) * E)); this.n++; }
  kraefte(x) {
    const { n, r, b, h, k } = this, K = this.K ||= new Float64Array(n * 2), d = 2 * r, dd = d * d * E * E, S = k * this.dt * this.dt, W = this.bis * E; K.fill(0); let st = 0;
    for (let i = 0; i < n; i++) { const X = x[2 * i], Y = x[2 * i + 1], R = r * E; if (X < R) K[2 * i] += 2 * (R - X); if (X > W - R) K[2 * i] -= 2 * (X - W + R); if (Y < R) K[2 * i + 1] += 2 * (R - Y); if (Y > h * E - R) K[2 * i + 1] -= 2 * (Y - h * E + R);
      for (let j = 0; j < i; j++) { const u = X - x[2 * j]; if (u > d * E || u < -d * E) continue; const v = Y - x[2 * j + 1], q = u * u + v * v; if (q < dd) { const l = sqrt(q), f = (d * E - l) / l, fx = round(f * u * S), fy = round(f * v * S); K[2 * i] += fx / S; K[2 * i + 1] += fy / S; K[2 * j] -= fx / S; K[2 * j + 1] -= fy / S; st++; } } }
    for (let i = 0; i < 2 * n; i++) K[i] = round(K[i] * S); return K;
  }
  schritt() { const { x, a, n } = this, K = this.kraefte(x); for (let i = 0; i < 2 * n; i++) { const z = 2 * x[i] - a[i] + K[i]; a[i] = x[i]; x[i] = z; } }
  umkehren() { const t = this.x; this.x = this.a; this.a = t; }
  ort(i) { return [this.x[2 * i] / E, this.x[2 * i + 1] / E]; }
  stupsen(i, d) { this.x[2 * i] += round(d * E); this.a[2 * i] += round(d * E); }
  merke() { return [this.x.slice(), this.a.slice()]; } hole([x, a]) { this.x = x.slice(); this.a = a.slice(); }
  links(n = this.n) { let s = 0; for (let i = 0; i < n; i++) if (this.x[2 * i] < this.b / 2 * E) s++; return s; }
}
export function gas(n, { b = 4, h = 2, r = .055, v = 1.5, bis = b / 2 } = {}) {   // n Teilchen ohne Überschneidung im linken Teil
  const g = new Stoesse({ b, h, r }), P = []; while (P.length < n) { const x = r * 1.2 + random() * (bis - 2.4 * r), y = r * 1.2 + random() * (h - 2.4 * r); if (P.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > (2.15 * r) ** 2)) P.push([x, y]); } for (const [x, y] of P) { const w = random() * 2 * PI, s = v * (.75 + random() * .5); g.dazu(x, y, s * cos(w), s * sin(w)); } return g;
}
// Wie lange muss man warten, bis n Teilchen zufällig alle links sind? Annahme: jede Sekunde ist neu gemischt
export const ZAHLEN = [2, 4, 10, 20, 50, 100], MENGEN = [4, 10, 20, 50, 100, 1000];
export function warten(n) { const s = 2 ** n, j = s / 31557600; if (s < 60) return s + '\u00a0Sekunden'; if (s < 7200) return round(s / 60) + '\u00a0Minuten'; if (j < 1) return round(s / 86400) + '\u00a0Tage'; if (j < 1e9) return round(j / 1e6) + '\u00a0Mio. Jahre'; return 'fast ewig'; }
// Möglichkeiten, k von n Teilchen links zu haben
export const logC = (n, k) => { let s = 0; for (let i = 1; i <= k; i++) s += log10((n - k + i) / i); return s; };
export const haelfte = n => { const l = logC(n, n / 2); return l < 6 ? '' + round(10 ** l) : (floor(l) + 1) + ' Stellen'; };
export const verteilung = (n, f = 41) => { const B = new Array(f).fill(0), A = new Array(f).fill(0), m = logC(n, n / 2); for (let k = 0; k <= n; k++) { const i = Math.min(f - 1, floor(k / n * (f - 1) + .5)); A[i]++; B[i] += 10 ** (logC(n, k) - m); } for (let i = 0; i < f; i++) if (A[i]) B[i] /= A[i]; const g = Math.max(...B); return B.map(x => x / g); };
