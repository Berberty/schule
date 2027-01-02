// Geräusche, alle im Gerät erzeugt: Rollen, Aufprall, Blech, Glas, Airbag.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .6 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const q = (typ, f, g) => { const s = c.createBufferSource(), F = c.createBiquadFilter(), G = c.createGain(); s.buffer = b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = g; G.gain.value = 0; s.connect(F); F.connect(G); G.connect(this.m); s.start(); return [G.gain, F.frequency]; };
    this.wind = q('bandpass', 380, .9); this.rollen = q('lowpass', 170, .6); this.o = c.createOscillator(); this.g = c.createGain(); this.o.type = 'sawtooth'; this.o.frequency.value = 46; this.g.gain.value = 0; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 210; this.o.connect(f); f.connect(this.g); this.g.connect(this.m); this.o.start();
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .6 : 0, this.c.currentTime, .04); }
  lauf(motor, wind) { if (!this.c) return; const t = this.c.currentTime, s = (p, v) => p.setTargetAtTime(v, t, .12); s(this.g.gain, .22 * motor); s(this.rollen[0], .35 * motor); s(this.wind[0], .5 * wind); s(this.wind[1], 260 + 500 * wind); }
  ping(f = 400, d = .5, laut = .1, typ = 'sine', zu = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * zu, t + d); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + d + .02); }
  rausch(art, von, bis, d, laut) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.b; f.type = art; f.frequency.setValueAtTime(von, t); f.frequency.exponentialRampToValueAtTime(bis, t + d); h.gain.setValueAtTime(laut, t); h.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(h); h.connect(this.m); s.start(t, Math.random()); s.stop(t + d + .05); }
  stoss(art, k = .6) {
    if (art === 'wucht') { this.ping(70, 1.6, .9, 'sine', .4); this.rausch('lowpass', 1400, 60, 2.2, .9); this.rausch('bandpass', 900, 140, 1.5, .7); }
    if (art === 'blech') { this.ping(90 + Math.random() * 120, .7, .16 * k, 'sawtooth', .5); this.rausch('bandpass', 500 + Math.random() * 500, 160, .6, .5 * k); }
    if (art === 'glas') { this.rausch('highpass', 2600, 5200, .5, .45 * k); for (const f of [2100, 2900, 3700, 4600]) this.ping(f * (.9 + Math.random() * .2), .5 + Math.random() * .5, .04 * k, 'triangle', .97); }
    if (art === 'sack') { this.rausch('lowpass', 3200, 200, .5, .8 * k); this.ping(120, .25, .5 * k, 'sine', .4); } if (art === 'dumpf') { this.ping(105, .45, .8 * k, 'sine', .45); this.rausch('lowpass', 500, 90, .3, .6 * k); }
  }
  gut() { this.ping(523, .3, .1); setTimeout(() => this.ping(784, .6, .1), 130); }
}
