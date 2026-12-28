// Geräusche, alle im Gerät erzeugt: Feuer im Ofen, Blubbern, Strömen, Knacken der Ketten.
export class Ton {
  constructor() { this.an = true; this.b = 0; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .6 : 0; this.m.connect(c.destination);
    const quelle = (typ, f, q) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(); return g; };
    this.feuer = quelle('lowpass', 190, .5); this.fluss = quelle('bandpass', 950, .7);
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .6 : 0, this.c.currentTime, .04); }
  piep(von, bis, dauer, laut, typ = 'sine') { const c = this.c; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = typ; o.frequency.setValueAtTime(von, t); o.frequency.exponentialRampToValueAtTime(bis, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0001, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer); }
  los() { this.piep(420, 900, .16, .1); }
  knack() { this.piep(1500, 120, .09, .35, 'triangle'); }
  lauf(dt, feuer, fluss, blubber) { if (!this.c) return; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .1); s(this.feuer.gain, .5 * feuer); s(this.fluss.gain, .035 * fluss); this.b -= dt * blubber; if (this.b < 0) { this.b = .12 + Math.random() * .3; const f = 180 + Math.random() * 220; this.piep(f, f * 2, .07, .05); } }
}
