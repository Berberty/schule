// Geräusche, alle im Gerät erzeugt: Pinzette, Hülse, fallende Erbsen, Treffer.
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
  tick() { this.ping(2300, .02, .10, 'triangle', .7); }
  tupf() { this.rausch('lowpass', 900, 400, .08, .25); this.ping(520, .10, .05); }
  knack() { this.rausch('bandpass', 2600, 1100, .06, .6, 1.4); this.rausch('bandpass', 1700, 800, .09, .35, 1.2, .05); }
  plopp(g) { this.ping(g ? 620 : 390, .09, .16, 'triangle', .75); this.rausch('bandpass', 1500, 700, .03, .16, 1.5); }
  wachsen() { this.rausch('bandpass', 380, 900, 2.2, .07, .6, 0, 1); }
  prassel(n = 1) { for (let i = 0; i < n; i++) this.rausch('bandpass', 1300 + Math.random() * 1500, 800, .035, .10, 1.6, Math.random() * .1); }
  fertig() { [523, 659, 784, 1047].forEach((f, i) => this.ping(f, .5, .10, 'triangle', 1, i * .11)); }
  nein() { this.ping(230, .18, .10, 'triangle', .8); }
}
