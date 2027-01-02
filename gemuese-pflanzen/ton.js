// Sanfte Geräusche, alle im Gerät erzeugt: leiser Wind, Erde, Wasser, ferne Vögel, ein freundlicher Zweiklang.
export class Ton {
  constructor() { this.an = true; this.v = 4; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 3, n), d = b.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { v = .85 * v + .15 * (Math.random() * 2 - 1); d[i] = v * 2.2; }
    this.m = c.createGain(); this.m.gain.value = this.an ? .4 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const s = c.createBufferSource(), f = c.createBiquadFilter(); this.w = c.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = 380; this.w.gain.value = 0; s.connect(f); f.connect(this.w); this.w.connect(this.m); s.start();
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .4 : 0, this.c.currentTime, .05); }
  lauf(dt, nacht) { if (!this.c) return; this.w.gain.setTargetAtTime(.07 + .05 * nacht, this.c.currentTime, .5); this.v -= dt; if (this.v < 0) { this.v = 5 + Math.random() * 8; if (nacht < .3) this.vogel(); } }
  ping(f, d, laut, typ = 'sine', zu = 1, ab = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + ab, o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * zu, t + d); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(laut, t + d * .25); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + d + .02); }
  rausch(art, von, bis, d, laut, ab = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + ab, s = c.createBufferSource(), f = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.b; f.type = art; f.frequency.setValueAtTime(von, t); f.frequency.exponentialRampToValueAtTime(bis, t + d); h.gain.setValueAtTime(.001, t); h.gain.exponentialRampToValueAtTime(laut, t + .04); h.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(h); h.connect(this.m); s.start(t, Math.random() * 2); s.stop(t + d + .05); }
  vogel() { const f = 2300 + Math.random() * 900, n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) this.ping(f * (1 + .1 * (i % 2)), .13, .018, 'sine', i % 2 ? .86 : 1.15, i * .19); }
  erde(ab = 0) { this.rausch('bandpass', 620, 240, .34, .5, ab); }
  wasser() { for (let i = 0; i < 5; i++) this.rausch('bandpass', 1500 + 500 * Math.random(), 900, .4, .13, i * .17); }
  kalt() { this.ping(1180, 1.8, .025, 'sine', .97); this.ping(1770, 1.6, .016, 'sine', .97, .25); }
  gut() { this.ping(523, .5, .06); this.ping(784, .8, .06, 'sine', 1, .16); }
}
