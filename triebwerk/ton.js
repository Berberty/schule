// Geräusche, alle im Gerät erzeugt: Rauschen der Luft, Pfeifen der Räder, Fauchen der Flamme.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .7 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const quelle = (typ, f, q) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(); return { F, g }; }, pfeife = typ => { const o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.value = 60; g.gain.value = 0; o.connect(g); g.connect(this.m); o.start(); return { o, g }; };
    this.luft = quelle('lowpass', 300, .4); this.fauch = quelle('bandpass', 160, .7); this.rad = pfeife('triangle'); this.klein = pfeife('sine');
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .7 : 0, this.c.currentTime, .04); }
  lauf(n1, n2, f) { if (!this.c) return; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .08); s(this.luft.g.gain, .34 * n1 * n1 + .03 * n2); s(this.luft.F.frequency, 200 + 1500 * n1); s(this.fauch.g.gain, .3 * f * (.4 + .6 * n2)); s(this.rad.o.frequency, 50 + 330 * n1); s(this.rad.g.gain, .05 * n1); s(this.klein.o.frequency, 120 + 1500 * n2); s(this.klein.g.gain, .016 * n2); }
  wurf() { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = 'bandpass'; F.Q.value = .8; F.frequency.setValueAtTime(180, t); F.frequency.exponentialRampToValueAtTime(900, t + 2); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(.6, t + .5); g.gain.exponentialRampToValueAtTime(.0005, t + 2.8); s.connect(F); F.connect(g); g.connect(this.m); s.start(t); s.stop(t + 2.9); }
  zuend() { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = 'lowpass'; F.frequency.setValueAtTime(1400, t); F.frequency.exponentialRampToValueAtTime(90, t + .7); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(.8, t + .05); g.gain.exponentialRampToValueAtTime(.0005, t + .8); s.connect(F); F.connect(g); g.connect(this.m); s.start(t); s.stop(t + .85); }
}
