// Geräusche, alle im Gerät erzeugt: Wellen, einströmendes Wasser, dumpfes Knarren, Schlag auf Stahl, Blech, Blubbern.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 3, n), d = b.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { v = .82 * v + .18 * (Math.random() * 2 - 1); d[i] = v * 2.2; }
    this.m = c.createGain(); this.m.gain.value = this.an ? .55 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const q = (typ, f, g) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), G = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = g; G.gain.value = 0; s.connect(F); F.connect(G); G.connect(this.m); s.start(0, Math.random() * 2); return [G.gain, F.frequency]; };
    this.meer = q('lowpass', 420, .4); this.strom = q('bandpass', 620, .5); this.tief = q('lowpass', 130, .8); this.regen = q('highpass', 2600, .3); this.t = 0;
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .55 : 0, this.c.currentTime, .05); }
  lauf(dt, fluss, roll, regen, unter) { if (!this.c) return; this.t += dt; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .25); s(this.meer[0], (.10 + .05 * Math.sin(this.t * .8)) * (1 - .6 * unter)); s(this.strom[0], .5 * Math.min(1, fluss / 9)); s(this.strom[1], 480 + 260 * Math.min(1, fluss / 9) - 200 * unter); s(this.tief[0], Math.min(.8, .5 * roll + .25 * unter)); s(this.regen[0], regen * .14); }
  ping(f, d, laut, typ = 'sine', zu = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * zu, t + d); g.gain.setValueAtTime(.0005, t); g.gain.exponentialRampToValueAtTime(laut, t + .012); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + d + .02); }
  rausch(art, von, bis, d, laut) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.b; f.type = art; f.frequency.setValueAtTime(von, t); f.frequency.exponentialRampToValueAtTime(bis, t + d); h.gain.setValueAtTime(laut, t); h.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(h); h.connect(this.m); s.start(t, Math.random() * 2); s.stop(t + d + .05); }
  leck() { this.ping(88, .9, .6, 'sine', .55); this.ping(176, .5, .2, 'triangle', .7); this.rausch('bandpass', 1400, 260, .7, .7); }
  blech(k) { this.ping(150 + 90 * Math.random(), .28, .18 * k, 'triangle', .6); this.rausch('bandpass', 1100, 300, .25, .4 * k); }
  grund() { this.ping(52, 1.6, .7, 'sine', .7); this.rausch('lowpass', 420, 70, 1.8, .8); }
  knarr() { const f = 70 + Math.random() * 60; this.ping(f, 1.1 + Math.random(), .10, 'triangle', .75 + Math.random() * .4); }
  tuer() { this.ping(120, .25, .25, 'triangle', .6); this.rausch('bandpass', 500, 220, .5, .25); }
  gut() { this.ping(523, .35, .1); setTimeout(() => this.ping(784, .7, .1), 140); }
}
