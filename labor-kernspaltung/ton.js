// Geräusche, alle im Gerät erzeugt: Knacken des Zählwerks, Blei auf Blei, Uhr, der reißende Tropfen.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .3; }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  stoss(typ, f0, f1, dauer, laut, q = .8) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.001, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .5); s.stop(t + dauer + .02); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  klick(l = 1) { this.stoss('bandpass', 2900, 2100, .018, .9 * l, 2.2); this.ping(1700 + Math.random() * 160, .012, .10 * l, 'square', .6); }
  blei() { this.stoss('lowpass', 1500, 160, .16, .9); this.ping(210, .12, .28, 'triangle', .6); }
  schieb() { this.stoss('bandpass', 700, 420, .30, .30, .7); }
  tick() { this.ping(2300, .02, .10, 'triangle', .7); }
  fertig() { this.ping(880, .5, .12); this.ping(1320, .35, .05); }
  treffer() { this.ping(300, .5, .5, 'sine', .45); this.stoss('lowpass', 900, 200, .3, .5); }
  riss() { this.stoss('lowpass', 2600, 60, .9, 1.7); this.ping(120, .9, .9, 'sine', .35); this.ping(520, .3, .25, 'sine', 2.4); }
}
