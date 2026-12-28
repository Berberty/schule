// Geräusche, alle im Gerät erzeugt: Öffnen, Zusammenstoß, Treffer in den Schichten, Klang bei Erfolg.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .7 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const s = c.createBufferSource(), F = c.createBiquadFilter(), g = this.motor = c.createGain(); s.buffer = b; s.loop = true; F.type = 'lowpass'; F.frequency.value = 150; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start();
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .7 : 0, this.c.currentTime, .04); }
  lauf(v) { if (this.c) this.motor.gain.setTargetAtTime(.5 * v, this.c.currentTime, .12); }
  piep(f, laut = .08, lang = .16, art = 'triangle') { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = art; o.frequency.value = f; g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + lang); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + lang + .02); }
  stoss(hoch = 900, laut = .5, lang = .5) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = 'lowpass'; F.frequency.setValueAtTime(hoch, t); F.frequency.exponentialRampToValueAtTime(90, t + lang); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + lang); s.connect(F); F.connect(g); g.connect(this.m); s.start(t); s.stop(t + lang); }
  klang() { [523, 784, 1047].forEach((f, i) => setTimeout(() => this.piep(f, .09, 1.1, 'sine'), i * 90)); }
}
