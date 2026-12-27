// Geräusche, alle im Gerät erzeugt: Zerstäuber, Stoppuhr, Schalter, Röntgenröhre, Treffer.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .8 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .8 : 0, this.c.currentTime, .04); }
  rausch(typ, f0, f1, dauer, laut, q = .8, spaeter = 0, an = .004) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0005, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .3); s.stop(t + dauer + .02); }
  ping(f, dauer, laut, form = 'sine', rauf = 1, spaeter = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  sprueh() { this.rausch('bandpass', 3800, 6200, .42, .30, .7, 0, .05); this.rausch('bandpass', 3600, 6000, .38, .24, .7, .5, .05); }
  tick() { this.ping(2500, .018, .09, 'triangle', .7); }
  klack() { this.rausch('bandpass', 1900, 900, .05, .5, 1.6); this.ping(340, .05, .12, 'square', .6); }
  schwebt() { this.ping(660, .5, .10); this.ping(990, .6, .07, 'sine', 1, .09); }
  punkt(q) { this.ping(260 + q * 62, .35, .16, 'triangle'); }                 // je größer die Ladung, desto höher
  roentgen() { this.ping(100, .7, .16, 'sawtooth', 1.02); this.rausch('highpass', 5000, 3000, .6, .10, .6); this.rausch('bandpass', 2400, 700, .07, .5, 1.4); }
  fertig() { [523, 659, 784, 1047].forEach((f, i) => this.ping(f, .5, .10, 'triangle', 1, i * .11)); }
  nein() { this.ping(230, .18, .10, 'triangle', .8); }
}
