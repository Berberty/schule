// Spannbeton: 10 Stahlseile im Beton reißen über die Jahre, jedes an einer gewürfelten Stelle. Fehlen zu viele, bricht der Träger am Pfeiler. Sturz als Kette aus starren Stücken (Verlet).
const { min, max, abs, hypot, sign } = Math; export const FELDW = 22, NASS = -8, SOHLE = -9.6, SEILE = 10, ANFANG = 1971, ENDE = 2024;
export const dicke = x => 2.2 + 2 * min(1, abs(abs(x) < FELDW ? x / FELDW : (44 - abs(x)) / 22)) ** 3;      // über den Pfeilern höher
export class Spann {
  constructor(z = Math.random) {
    this.z = z; this.jahr = ANFANG; this.seite = z() < .5 ? -1 : 1; this.faellt = false; this.t = 0; this.stoesse = []; this.neu = [];
    const r = Array.from({ length: SEILE }, () => z()).sort((a, b) => a - b); this.seile = r.map((q, i) => ({ nr: i, jahr: i < 7 ? 1984 + (i + q * .9) / 7 * 39.2 : 9999, x: this.seite * (FELDW - 2.8 - 6.5 * z()), ab: 0 })); for (let i = SEILE - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [this.seile[i].nr, this.seile[j].nr] = [this.seile[j].nr, this.seile[i].nr]; }
    this.k = [-22, -11, 0, 11, 22].map(x => ({ x, y: 0, px: x, py: 0 })); this.knick = 1 + Math.floor(z() * 3);
  }
  stelle(jahr) { this.jahr = jahr; for (const s of this.seile) { const ab = jahr >= s.jahr; if (ab && !s.ab) { s.ab = .001; this.neu.push(s); } if (!ab) s.ab = 0; } }
  get gerissen() { return this.seile.filter(s => s.ab).length; }
  brich() { this.faellt = true; this.t = 0; this.stoesse.push({ art: 'riss', x: this.seite * FELDW, y: 0, kraft: 1 }); }
  schritt(dt) {
    for (const s of this.seile) if (s.ab) s.ab = min(1, s.ab + dt * 3); if (!this.faellt) return; this.t += dt; const fest = this.seite < 0 ? 4 : 0, los = 4 - fest; if (!this.ab) { this.ab = 1; this.knick = 2; }
    this.k.forEach((p, i) => { if (i === fest) return; const vx = (p.x - p.px) * .999, vy = (p.y - p.py) * (p.y < NASS ? .97 : .9995); p.px = p.x; p.py = p.y; p.x += vx; p.y += vy - 9.81 * dt * dt * (i === los ? 1 : .9); });
    const halt = (a, b, l, n) => { const p = this.k[a], q = this.k[b], dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy) || 1e-6, f = (d - l) / d, wa = a === fest ? 0 : 1, wb = b === fest ? 0 : 1, w = wa + wb;  p.x += dx * f * wa / w; p.y += dy * f * wa / w; q.x -= dx * f * wb / w; q.y -= dy * f * wb / w; };
    for (let n = 0; n < 12; n++) { for (let i = 0; i < 4; i++) halt(i, i + 1, 11); for (let i = 1; i < 4; i++) if (i !== this.knick) halt(i - 1, i + 1, 22); { const f = this.k[fest], m = this.k[2]; if (m.y > -.02 * this.t && m.y > 0) m.y = 0; for (const p of this.k) if (p.y > .05) { p.y = .05; p.py = .05; } void f; } this.k.forEach((p, i) => { const g = SOHLE + (abs(p.x) > 17 ? 1.2 : 0); if (p.y < g) { if (!p.auf) { p.auf = true; this.stoesse.push({ art: 'schlag', x: p.x, y: g, kraft: .8 }); } p.y = g; p.px = p.x - (p.x - p.px) * .6; p.py = p.y; } if (p.y < NASS && !p.nass) { p.nass = true; this.stoesse.push({ art: 'platsch', x: p.x, y: NASS, kraft: 1.5 }); } if (i === los && abs(p.x) > FELDW - 1.6 && this.t > .25) { const X = sign(p.x) * (FELDW - 1.6); p.px += X - p.x; p.x = X; } }); }
  }
  // Lage eines Punktes der Achse: x entlang des Trägers, liefert Ort und Neigung
  ort(x) { const u = (x + 22) / 11, i = max(0, min(3, Math.floor(u))), f = u - i, a = this.k[i], b = this.k[i + 1]; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, a: Math.atan2(b.y - a.y, b.x - a.x) }; }
}
