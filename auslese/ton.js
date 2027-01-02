// Geräusche, alle im Gerät erzeugt. Eine Eule fliegt fast lautlos, darum ist der Anflug nur ein Hauch.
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
  hauch() { this.rausch("lowpass", 240, 420, .7, .16, .6, 0, .3); this.rausch("bandpass", 1800, 900, .09, .10, 1.2, .42); }
  trippel() { for (let i = 0; i < 9; i++) this.rausch("highpass", 2600, 1800, .03, .035, 1, i * .13 + Math.random() * .05); }
  fertig() { [523, 659, 784, 1047].forEach((f, i) => this.ping(f, .5, .10, 'triangle', 1, i * .11)); }
}
