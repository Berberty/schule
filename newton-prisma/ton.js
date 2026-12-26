// Geräusche, alle im Gerät erzeugt: Schieber, Holz auf Dielen, Töne beim Messen.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .2; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const s = c.createBufferSource(), F = c.createBiquadFilter(); s.buffer = b; s.loop = true; s.loopEnd = (n - 3000) / c.sampleRate; F.type = 'bandpass'; F.frequency.value = 260; F.Q.value = .7; this.reib = c.createGain(); this.reib.gain.value = 0; s.connect(F); F.connect(this.reib); this.reib.connect(this.m); s.start();
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  schieb(dauer) { if (!this.c) return; const t = this.c.currentTime, g = this.reib.gain; g.cancelScheduledValues(t); g.setTargetAtTime(.38, t, .06); g.setTargetAtTime(0, t + dauer * .8, .08); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  holz() { this.ping(210, .09, .30, 'triangle', .5); this.ping(520, .04, .10, 'triangle', .6); }
  klapp() { this.ping(1500, .05, .14, 'triangle', .6); this.ping(320, .07, .25, 'triangle', .5); }
}
