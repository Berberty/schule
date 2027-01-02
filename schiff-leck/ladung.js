// Autos und Laster auf dem Autodeck. Sie halten durch Reibung und rutschen, sobald das Deck zu schräg ist. Ihr Gewicht wandert mit, und sie schieben sich nie ineinander.
import { DECK, OBEN, halb } from './rumpf.js';
const { max, min, abs, sign, random, floor } = Math, G = 9.81, FARBEN = ['#c8352b', '#e9ecee', '#2b5fa8', '#1d2226', '#9aa3a9', '#e3a92f', '#2f7a58', '#7d2338', '#5c7fa6', '#d9d3c4'];
export const HAFT = .46, GLEIT = .34;                                           // Reifen auf nassem, gestrichenem Stahl (Annahme): rutscht ab rund 25 Grad
export class Ladung {
  constructor(mitte = false, rnd = random, seite = 0) {
    this.reihen = []; this.stoesse = []; this.mitte = mitte; const lkw = 2 + floor(rnd() * 5); let f = floor(rnd() * 10);
    for (let i = 0; i < 10; i++) { const gross = i === lkw, x = -28 + 5.3 * i + (gross ? 2.65 : 0), l = gross ? 9.4 : 4.4, w = min(...[x - l / 2, x, x + l / 2].map(q => halb(q, DECK + .2))) - .25, r = []; const neu = (z, art) => { const b = art ? 2.5 : 1.82; if (abs(z) + b / 2 > w) return; r.push({ art, x, l, b, h: art ? 3.7 : 1.5, m: art ? 15 : 1.7, zk: z, yk: DECK, v: 0, u: 0, farbe: FARBEN[f++ % 10], dreh: rnd() < .12 ? Math.PI : 0, get z() { return this.zk; }, get y() { return this.yk + (this.art ? 1.5 : .55); } }); };
      const sp = seite ? [1.5, 3.75, 6].map(z => z * seite) : [1.5, 3.75, 6]; if (gross) { for (const z of seite ? [2 * seite, 5 * seite] : [-2.1, 2.1]) neu(z, 1); if (!seite) for (const s of [-1, 1]) neu(s * 5.6, 0); } else if (seite) { for (const z of sp) neu(z, 0); } else for (const z of sp) if (rnd() < .78) { neu(z, 0); neu(-z, 0); }
      r.sort((a, b) => a.zk - b.zk); this.reihen.push({ r, w, x }); if (gross) i++; }
    this.alle = this.reihen.flatMap(q => q.r); this.rutscht = false;
  }
  schritt(dt, n) {                                                              // n = Lot im Schiff
    const hang = -n[2], druck = abs(n[1]); this.rutscht = false;
    for (const { r, w } of this.reihen) {
      for (const c of r) { const a = G * hang; if (abs(c.v) < .02 && abs(hang) < HAFT * druck) c.v = 0; else { c.v += a * dt; const b = GLEIT * G * druck * dt; c.v = abs(c.v) <= b && abs(hang) < GLEIT * druck ? 0 : c.v - sign(c.v) * min(abs(c.v), b); } c.v *= 1 - .25 * dt; c.zk += c.v * dt; const oben = OBEN - .15 - c.h; c.u -= G * n[1] * dt; c.yk += c.u * dt; if (c.yk < DECK) { c.yk = DECK; c.u = 0; } if (c.yk > oben) { if (c.u > 1) this.stoesse.push({ art: 'blech', c, kraft: min(1, c.u / 6) }); c.yk = oben; c.u = 0; } if (abs(c.v) > .1) this.rutscht = true; }
      // Wände und Nachbarn: von der tiefen Seite her aufstapeln, danach ist nichts mehr ineinander
      const grenze = c => this.mitte ? (c.zk < 0 ? [-w, -.2] : [.2, w]) : [-w, w], s = hang >= 0 ? [...r].reverse() : r, d = hang >= 0 ? 1 : -1; for (const c of r) c.seite ??= sign(c.zk) || 1;
      let vor = null; for (const c of s) { const [u, o] = this.mitte ? (c.seite < 0 ? [-w, -.2] : [.2, w]) : [-w, w]; let g = d > 0 ? o - c.b / 2 : u + c.b / 2, vg = 0; if (vor && (!this.mitte || vor.seite === c.seite)) { const q = vor.zk - d * (vor.b + c.b) / 2 - d * .04; if (d * q < d * g) { g = q; vg = vor.v; } } if (d * c.zk > d * g) { const st = d * (c.v - vg); if (st > .9) this.stoesse.push({ art: 'blech', c, kraft: min(1, st / 5) }); c.zk = g; c.v = vg - .12 * (c.v - vg); } const h = d > 0 ? u + c.b / 2 : o - c.b / 2; if (d * c.zk < d * h) { c.zk = h; c.v = max(0, d * c.v) * d; } vor = c; }
    }
  }
}
