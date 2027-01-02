// Geräusche, alle im Gerät erzeugt: Brenner, Pumpe, strömendes Wasser, Zischen beim Entlüften und am Sicherheitsventil.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .6 : 0; this.m.connect(c.destination);
    const q = (typ, f, g) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), G = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = g; G.gain.value = 0; s.connect(F); F.connect(G); G.connect(this.m); s.start(); return G; };
    this.feuer = q('lowpass', 240, .5); this.wasser = q('bandpass', 700, 1.4); this.zisch = q('bandpass', 5200, .8); this.o = c.createOscillator(); this.s = c.createGain(); this.o.type = 'triangle'; this.o.frequency.value = 100; this.s.gain.value = 0; this.o.connect(this.s); this.s.connect(this.m); this.o.start();
  }
  knall(laut = .8, hoch = 2200) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(38, t + .3); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + .52); const s = c.createBufferSource(), f = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.b; f.type = 'lowpass'; f.frequency.setValueAtTime(hoch, t); f.frequency.exponentialRampToValueAtTime(120, t + .5); h.gain.setValueAtTime(laut * .5, t); h.gain.exponentialRampToValueAtTime(.001, t + .55); s.connect(f); f.connect(h); h.connect(this.m); s.start(t, Math.random()); s.stop(t + .6); }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .6 : 0, this.c.currentTime, .04); }
  lauf(feuer, pumpe, wasser, zisch) { if (!this.c) return; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .1); s(this.feuer.gain, .5 * feuer); s(this.s.gain, .035 * pumpe); s(this.wasser.gain, .05 * wasser); s(this.zisch.gain, .07 * zisch); }
}
