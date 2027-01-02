// Leise Geräusche, alle im Gerät erzeugt: Schere, Säge, fallender Ast, Vogel im Frühling
export class Ton {
  constructor() { this.an = true; }
  start() { if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.m = c.createGain(); this.m.gain.value = this.an ? .5 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .5 : 0, this.c.currentTime, .04); }
  rausch(typ, f0, f1, dauer, laut, q = .8, spaeter = 0, an = .006) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0005, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .3); s.stop(t + dauer + .02); }
  ping(f, dauer, laut, form = 'sine', rauf = 1, spaeter = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + spaeter, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(.0004, t); g.gain.exponentialRampToValueAtTime(laut, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  schnipp() { this.rausch('bandpass', 2400, 1500, .05, .16, 1.4); this.rausch('bandpass', 900, 500, .07, .2, 1, .05); }
  strich() { this.rausch('bandpass', 1100, 1900, .17, .07, 1.1, 0, .05); }
  rascheln(gross = 0) { this.rausch('highpass', 2200, 1400, .5 + .4 * gross, .05 + .03 * gross, .6, 0, .12); }
  auf(gross = 0) { this.rausch('lowpass', 260, 90, .2 + .15 * gross, .16 + .14 * gross, .7); this.rausch('highpass', 2600, 1500, .28, .04, .6, .02); }
  vogel() { for (const [f, r, s] of [[3100, 1.18, 0], [3600, .86, .16], [3300, 1.22, .3], [3900, .8, .44]]) this.ping(f, .11, .022, 'sine', r, s); }
  fertig() { [523, 659, 784, 1047].forEach((f, i) => this.ping(f, .5, .08, 'triangle', 1, i * .11)); }
}
