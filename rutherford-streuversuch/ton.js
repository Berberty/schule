// Geräusche, alle im Gerät erzeugt.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .8 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .8 : 0, this.c.currentTime, .04); }
  rausch(typ, f0, f1, dauer, laut, q = .8) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.001, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .5); s.stop(t + dauer + .02); }
  klang(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  blitz(l = 1) { const t = performance.now(); if (t - (this.z || 0) < 45) return; this.z = t; this.klang(1900 + Math.random() * 500, .09, .10 * l); }
  strich() { this.rausch('bandpass', 3200, 2200, .09, .35, 1.4); }
  schalter() { this.rausch('bandpass', 2600, 900, .03, .9, 1.6); this.klang(170, .07, .25, 'triangle', .6); }
  schuss() { this.klang(620, .22, .10, 'sine', .55); }
  zurueck() { this.klang(260, .45, .35, 'sine', 1.9); this.rausch('lowpass', 900, 200, .15, .4); }
  druck() { this.klang(110, .7, .35, 'sine', 2.4); }
  sturz() { this.klang(180, .5, .5, 'sine', .3); this.rausch('lowpass', 2400, 80, .5, .8); }
  licht(n) { this.klang([0, 0, 0, 440, 594, 660][n] || 880, .9, .16); this.klang(([0, 0, 0, 440, 594, 660][n] || 880) * 2, .5, .05); }
  fertig() { this.klang(660, .5, .12); this.klang(990, .7, .08); }
}
