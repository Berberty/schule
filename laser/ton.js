// Geräusche, alle im Gerät erzeugt: Lampe, Lichtteilchen, Spiegel, Strahl, Ballon.
export class Ton {
  constructor() { this.an = true; this.zuletzt = 0; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .8 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    this.s = c.createGain(); this.s.gain.value = 0; this.s.connect(this.m); for (const [f, l] of [[220, .5], [440, .3], [660, .12]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = l; o.connect(g); g.connect(this.s); o.start(); }      // der Strahl: ein reiner, ruhiger Klang
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }                // Registerkarte verdeckt
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .8 : 0, this.c.currentTime, .04); }
  strahl(x) { if (this.s) this.s.gain.setTargetAtTime(.11 * Math.min(1, x), this.c.currentTime, .12); }
  rausch(typ, f0, f1, dauer, laut, q = .8, spaeter = 0, an = .004) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0005, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .3); s.stop(t + dauer + .02); }
  ping(f, dauer, laut, form = 'sine', rauf = 1, spaeter = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  lampe() { this.rausch('bandpass', 1900, 900, .05, .5, 1.6); this.ping(120, .5, .10, 'sawtooth', 1.8); }
  gruen() { this.ping(700, .22, .08, 'sine', 1.5); }
  angeregt() { this.ping(520, .28, .12, 'triangle', 1.5); }
  rot() { this.ping(440, .5, .10); }
  doppelt() { this.ping(440, .9, .16); this.ping(880, .9, .10); }
  schluck() { this.ping(300, .22, .14, 'sine', .5); }
  viele(n) { this.ping(440 * 2 ** (Math.min(24, n) / 12), .16, .07); }
  zahl(gut) { gut ? [523, 659, 784].forEach((f, i) => this.ping(f, .4, .10, 'triangle', 1, i * .09)) : this.ping(230, .22, .10, 'triangle', .8); }
  spiegel() { this.rausch('bandpass', 2600, 1500, .06, .35, 3, .85); this.ping(1250, .5, .06, 'sine', 1, .86); }
  knall() { this.rausch('lowpass', 7000, 500, .22, 1.1, .5, 0, .001); this.ping(150, .16, .5, 'triangle', .4); }
  luft() { this.rausch('bandpass', 900, 2200, .6, .16, .8, 0, .1); }
}
