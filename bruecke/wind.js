// Hängebrücke im Wind: 31 Fahrbahnstücke an Hängern, links und rechts je ein Freiheitsgrad. Verdreht sich die Fahrbahn, drückt der Wind sie weiter in dieselbe Richtung (negative Dämpfung). Reißt ein Hänger, müssen die Nachbarn seine Last mittragen.
const { abs, sin, min, max, PI, hypot } = Math, G = 9.81, K = 6.3, KS = 34, N = 31; export const STUECKE = N, B = 2;      // B: halbe Breite
export const FORM = { wand: { name: 'hohe Seitenwände', grenze: 58 }, fluegel: { name: 'flache Flügelform', grenze: 320 } };
export class Haenge {
  constructor(form = 'wand', z = Math.random) {
    this.form = form; this.z = z; this.u = 0; this.t = 0; this.grenze = FORM[form].grenze * (.94 + .12 * z()); this.ereignis = []; this.stoesse = []; this.seite = z() < .5 ? -1 : 1;
    this.s = Array.from({ length: N }, (_, i) => ({ i, x: (i - (N - 1) / 2) * 2, d: [0, 0], v: [0, 0], h: [1, 1], fest: [1.3, 1.3].map(q => q * (.88 + .3 * z())), muede: [0, 0], band: i < N - 1, frei: null, T: [G, G] }));
    this.ruck = .02 + .02 * z();
  }
  schritt(dt) {
    this.t += dt; const S = this.s, u = this.u, ueber = (u - this.grenze) / 58, wuchs = ueber > 0 ? min(.95, .5 + .9 * ueber) : -.35, weite = .62 + .25 * max(0, ueber), M = (N - 1) / 2, welle = this.form === 'wand' ? .0032 : .0005;
    const F = S.map(s => [0, 1].map(j => { if (s.frei) return 0; const d = s.d[j]; let f = s.h[j] ? -K * d : -G; f -= .12 * s.v[j];
      const th = (s.d[1] - s.d[0]) / 2 / B, w = (s.v[1] - s.v[0]) / 2 / B, q = (j ? 1 : -1) * B; f += q * w * wuchs * (1 - (th / weite) ** 2) * (s.h[0] + s.h[1]) / 2;      // Selbsterregung mit Grenze
      f += q * (-26 * th) * Math.exp(-(((s.i - M) / 1.4) ** 2)); f += u * welle * sin(s.i * 1.05) * sin(this.t * 2.9) + q * this.ruck * min(1, u / 40) * sin(s.i / (N - 1) * 2 * PI) * sin(this.t * 2.5); return f; }));
    for (let i = 0; i < N - 1; i++) { const a = S[i], b = S[i + 1]; if (!a.band) continue; for (const j of [0, 1]) { const f = KS * (b.d[j] - a.d[j]); F[i][j] += f; F[i + 1][j] -= f; if (abs(f) > 12.5) { a.band = false; this.stoesse.push({ art: 'riss', i, j }); break; } } }
    for (const s of S) {
      if (s.i === 0 || s.i === N - 1) { s.d = [0, 0]; s.v = [0, 0]; continue; }
      if (s.frei) { const f = s.frei; f.v -= G * dt; f.y += f.v * dt; f.a += f.w * dt; f.b += f.wb * dt; if (f.y < -13 && !f.nass) { f.nass = true; this.stoesse.push({ art: 'platsch', i: s.i, x: s.x }); } if (f.nass) { f.v *= 1 - 3 * dt; f.w *= 1 - 2 * dt; f.wb *= 1 - 2 * dt; } continue; }
      for (const j of [0, 1]) { s.v[j] += F[s.i][j] * dt; s.d[j] += s.v[j] * dt; if (!s.h[j]) { s.T[j] = 0; continue; } const z = -s.d[j]; s.T[j] = G + K * z; if (z > .8) s.muede[j] += dt * (z - .8) * .35; if (z > s.fest[j] * (1 - min(.6, s.muede[j]))) { s.h[j] = 0; const e = { art: 'haenger', i: s.i, j, x: s.x, t: this.t }; this.ereignis.push(e); this.stoesse.push(e); } }
      const l = s.i && S[s.i - 1].band, r = s.band; if (!s.h[0] && !s.h[1] && (!l || !r || hypot(...s.d) > 4.5) ) { s.frei = { y: (s.d[0] + s.d[1]) / 2, a: Math.atan2(s.d[1] - s.d[0], 2 * B), v: (s.v[0] + s.v[1]) / 2, w: (s.v[1] - s.v[0]) / 2 / B + (this.z() - .5), b: 0, wb: (this.z() - .5) * 1.2 }; if (l) S[s.i - 1].band = false; s.band = false; this.stoesse.push({ art: 'fall', i: s.i, x: s.x }); }
    }
  }
  get drehung() { return max(...this.s.map(s => s.frei ? 0 : abs(s.d[1] - s.d[0]) / 2 / B)); }
  get gefallen() { return this.s.filter(s => s.frei).length; }
}
