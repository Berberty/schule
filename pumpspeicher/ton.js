// Töne: kurze Klänge beim Wandern der Ionen und Fliegen. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .2; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  spaeter(t, f) { setTimeout(() => { f(); }, t * 1000); }
  gut() { this.ping(660, .5, .12); this.spaeter(.13, () => this.ping(990, .8, .12)); }
  zisch() {                                                        // eine Zelle bläst ab
    if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), g = c.createGain(), F = c.createBiquadFilter(); s.buffer = this.b; s.loop = true; F.type = 'bandpass'; F.frequency.setValueAtTime(2600, t); F.frequency.exponentialRampToValueAtTime(700, t + .9); g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.35, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + 1); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random()); s.stop(t + 1.05);
  }
  knall(laut = .8) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(38, t + .3); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + .52); const s = c.createBufferSource(), f = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.b; f.type = 'lowpass'; f.frequency.setValueAtTime(2200, t); f.frequency.exponentialRampToValueAtTime(120, t + .5); h.gain.setValueAtTime(laut * .5, t); h.gain.exponentialRampToValueAtTime(.001, t + .55); s.connect(f); f.connect(h); h.connect(this.m); s.start(t, Math.random()); s.stop(t + .6); }
}
