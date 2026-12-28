// Töne: Rauschen des Empfängers, lauter je wärmer die Quelle, dazu kleine Geräusche. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 3, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination); const s = c.createBufferSource(), h = c.createBiquadFilter(), t = c.createBiquadFilter(); s.buffer = b; s.loop = true; h.type = 'highpass'; h.frequency.value = 300; t.type = 'lowpass'; t.frequency.value = 5200; this.r = c.createGain(); this.r.gain.value = 0; s.connect(h); h.connect(t); t.connect(this.r); this.r.connect(this.m); s.start();
  }
  pegel(T, zu) { if (this.r) this.r.gain.setTargetAtTime(Math.min(.24, .017 * (T / 7) ** .72) * (1 - zu), this.c.currentTime, .08); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  ruhe(weg) { if (this.c) weg ? this.c.suspend() : this.c.resume(); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  stoss(wann, dauer, f, laut, q = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + wann, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + dauer * .25); g.gain.linearRampToValueAtTime(0, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * 2); s.stop(t + dauer + .02); }
  klack() { this.ping(190, .09, .3, 'square', .6); this.stoss(0, .05, 1800, .5); }
  fluegel() { for (let i = 0; i < 14; i++) this.stoss(i * .085, .07, 700 + 200 * (i % 2), .7 * (1 - i / 16), .8); }
  wisch() { const j = performance.now(); if (j - (this.jw || 0) < 150) return; this.jw = j; this.stoss(0, .16, 2400, .10, .7); }
  band() { for (let i = 0; i < 5; i++) this.stoss(.08 + i * .52, .40, 3200, .16, 2); }
}
