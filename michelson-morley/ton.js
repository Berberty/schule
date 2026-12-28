// Töne: Ziehen des schwimmenden Steins, Ankunft des Lichts, Ablesen an einer Marke, leiser Ätherwind. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .2; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const band = (f, q) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopEnd = (n - 3000) / c.sampleRate; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(); return g.gain; }; this.stein = band(150, .8); this.luft = band(900, .5);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  stand(dreh, wind) { if (!this.c) return; const t = this.c.currentTime; this.stein.setTargetAtTime(Math.min(.5, dreh * .6), t, .12); this.luft.setTargetAtTime(wind * .045, t, .4); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  zuend() { this.ping(180, .35, .1, 'triangle', 2.4); }
  marke() { this.ping(1250, .09, .07); }
  fertig() { [523, 659, 784].forEach((f, i) => setTimeout(() => this.ping(f, .5, .1), i * 110)); }
  ziel(i) { this.ping(i ? 660 : 880, .5, .16); }
}
