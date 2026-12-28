// Geräusche, alle im Gerät erzeugt: Tore, einrastende Spiegelstücke, Laser, Magnete.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .7 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination); const q = (f, art) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; F.type = art; F.frequency.value = f; g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start(); return { F, g }; }, o = f => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = 0; o.connect(g); g.connect(this.m); o.start(); return { o, g }; };
    this.wind = q(420, 'bandpass'); this.tor = q(130, 'lowpass'); this.laser = o(118); this.motor = o(62);
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .7 : 0, this.c.currentTime, .04); }
  lauf(tor, wind, laser) { if (!this.c) return; const t = this.c.currentTime, s = (g, v) => g.gain.setTargetAtTime(v, t, .12); s(this.tor.g, .5 * tor); s(this.motor.g, .12 * tor); s(this.wind.g, .12 * wind); s(this.laser.g, .035 * laser); }
  klick(hoch = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime; if (t - (this.zuletzt || 0) < .045) return; this.zuletzt = t; const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = 520 + 700 * hoch; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.0004, t + .16); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + .18); }
  klang() { if (!this.c || !this.an) return; [523, 784, 1047].forEach((f, i) => { const c = this.c, t = c.currentTime + i * .09, o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0004, t); g.gain.exponentialRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.0004, t + 1.1); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + 1.2); }); }
}
