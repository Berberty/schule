// Geräusche, alle im Gerät erzeugt: Fahrtwind, Rollen der Räder auf den Schienen, Klacken der Rücklaufsperre, Zischen an nahen Stützen, Bremse.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 3, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .985 + w * .06; d[i] = br * .8 + w * .25; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); }
    const m = this.m = c.createGain(); m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); m.connect(k); k.connect(c.destination);
    const weg = (typ, f, q) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / c.sampleRate; const F = c.createBiquadFilter(); F.type = typ; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(m); s.start(0, Math.random() * 2); return {s, F, g}; };
    this.wind = weg('bandpass', 400, .5); this.pfeif = weg('bandpass', 1100, 2.5); this.roll = weg('lowpass', 160, 1.2); this.rau = weg('bandpass', 520, 1.6); this.brems = weg('bandpass', 2100, 1.2); this.ruhe = weg('lowpass', 500, .3);
    // Stahlbahn brummt: zwei Töne, deren Höhe mit dem Tempo steigt
    this.brumm = [1, 1.51].map(f => { const o = c.createOscillator(), g = c.createGain(), F = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 40 * f; F.type = 'lowpass'; F.frequency.value = 260; g.gain.value = 0; o.connect(F); F.connect(g); g.connect(m); o.start(); return {o, g, F, f}; });
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .05); }
  setze({v = 0, n = 1, laeuft = true, nah = 1, tempo = 1, bremst = 0}) {
    if (!this.c) return; const t = this.c.currentTime, s = (p, x, k = .05) => p.setTargetAtTime(x, t, k), w = laeuft ? Math.min(1.15, v / 29.5) : 0, tk = tempo < 1 ? .55 : 1, last = Math.min(2.2, .45 + .35 * Math.abs(n));
    s(this.wind.g.gain, w * w * 1.25 * nah); s(this.wind.F.frequency, (220 + 900 * w) * tk); s(this.pfeif.g.gain, w * w * w * .20 * nah); s(this.pfeif.F.frequency, (600 + 1000 * w) * tk);
    s(this.roll.g.gain, w * last * .85 * nah); s(this.roll.F.frequency, (90 + 190 * w) * tk); s(this.rau.g.gain, w * last * .34 * nah); s(this.rau.F.frequency, (260 + 640 * w) * tk); s(this.brems.g.gain, laeuft ? bremst * .16 * nah : 0); s(this.ruhe.g.gain, .03);
    for (const b of this.brumm) { s(b.g.gain, w * last * .035 * nah); s(b.o.frequency, (34 + 112 * w) * b.f * tk); }
  }
  _stoss(f1, f2, laut, dauer, typ = 'bandpass', q = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = typ; F.Q.value = q; F.frequency.setValueAtTime(f1, t); F.frequency.exponentialRampToValueAtTime(f2, t + dauer); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + dauer * .25); g.gain.exponentialRampToValueAtTime(.0001, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * 2); s.stop(t + dauer + .05); }
  vorbei(staerke, v) { this._stoss(900 + 25 * v, 260, .9 * staerke, Math.max(.07, 3.4 / v), 'bandpass', .8); }
  klack() { this._stoss(2600, 700, .75, .045, 'bandpass', 3); this._stoss(300, 120, .8, .06, 'lowpass', 1); }
}
