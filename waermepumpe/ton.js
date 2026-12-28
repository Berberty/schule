// Geräusche, alle im Gerät erzeugt: Ventilator, Summen des Verdichters, Zischen am Ventil.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .6 : 0; this.m.connect(c.destination);
    const quelle = (typ, f, q) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(); return g; };
    this.luft = quelle('lowpass', 380, .4); this.zisch = quelle('bandpass', 4200, .8); this.o = c.createOscillator(); this.s = c.createGain(); this.o.type = 'triangle'; this.o.frequency.value = 95; this.s.gain.value = 0; this.o.connect(this.s); this.s.connect(this.m); this.o.start();
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .6 : 0, this.c.currentTime, .04); }
  lauf(fan, pumpe, ventil, hoehe) { if (!this.c) return; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .1); s(this.luft.gain, .2 * fan); s(this.s.gain, .05 * pumpe); s(this.o.frequency, 80 + 90 * hoehe); s(this.zisch.gain, .05 * ventil); }
}
