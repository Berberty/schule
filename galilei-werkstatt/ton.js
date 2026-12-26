// Geräusche, alle im Gerät erzeugt: rollende Kugel, Wasser, Anschlag, Gewichte.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .3; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const weg = (typ, f, q) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 3000) / c.sampleRate; const F = c.createBiquadFilter(); F.type = typ; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(0, Math.random()); return { F, g }; };
    this.roll = weg('bandpass', 180, .8); this.sirr = weg('bandpass', 1500, 5); this.nass = weg('bandpass', 2600, 1.1); this.tropf = 0;
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  setze(v, nah, wasser, voll) {                                    // v in m/s, nah 0 bis 1, voll in g
    if (!this.c) return; const t = this.c.currentTime, s = (p, x, k = .05) => p.setTargetAtTime(x, t, k), w = Math.min(1, v / 3);
    s(this.roll.g.gain, w * (.35 + 1.1 * nah)); s(this.roll.F.frequency, 130 + 420 * w); s(this.sirr.g.gain, w * w * .30 * nah); s(this.sirr.F.frequency, 900 + 1500 * w);
    s(this.nass.g.gain, wasser ? .10 : 0, .03); s(this.nass.F.frequency, 1900 + 14 * voll);
    if (wasser && t > this.tropf) { this.tropf = t + .05 + Math.random() * .09; this.ping(500 + 5 * voll + Math.random() * 500, .05, .035, 'sine', 1.5); }
  }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  schlag(v) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(), a = Math.min(1, .35 + v / 4); s.buffer = this.b; F.type = 'lowpass'; F.frequency.setValueAtTime(2600, t); F.frequency.exponentialRampToValueAtTime(140, t + .12); g.gain.setValueAtTime(1.6 * a, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random()); s.stop(t + .25); this.ping(150, .2, .7 * a, 'sine', .45); }
  kling(w) { this.ping(5200 / Math.cbrt(w + 2), .35, .10); this.ping(9100 / Math.cbrt(w + 2), .16, .05); }
  glas() { this.ping(2350, .5, .06); this.ping(3920, .3, .035); }
  klapp() { this.ping(420, .06, .25, 'triangle', .5); }
}
