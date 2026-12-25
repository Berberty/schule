// Geräusche, alle im Gerät erzeugt: Fahrtwind, Fluss, Herzschlag, das Ächzen des Gummis, Platschen.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 3, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .985 + w * .06; d[i] = br * .8 + w * .25; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); }
    const m = this.m = c.createGain(); m.gain.value = this.an ? 1 : 0; const k = c.createDynamicsCompressor(); m.connect(k); k.connect(c.destination);
    const weg = (typ, f, q) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / c.sampleRate; const F = c.createBiquadFilter(); F.type = typ; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(m); s.start(0, Math.random() * 2); return {s, F, g}; };
    this.wind = weg('bandpass', 300, .5); this.pfeif = weg('bandpass', 900, 3); this.fluss = weg('lowpass', 900, .3); this.zug = weg('bandpass', 120, 9);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? 1 : 0, this.c.currentTime, .05); }
  setze({v = 0, hoehe = 100, kraft = 0, dk = 0, ich = true, laeuft = true, tempo = 1}) {
    if (!this.c) return; const t = this.c.currentTime, s = (p, x, k = .06) => p.setTargetAtTime(x, t, k), nah = ich ? 1 : .55, w = laeuft ? Math.min(1.2, v / 27) : 0, tk = tempo < 1 ? .6 : 1;
    s(this.wind.g.gain, w * w * 1.15 * nah + .012); s(this.wind.F.frequency, (180 + 760 * w) * tk); s(this.pfeif.g.gain, w * w * w * .22 * nah); s(this.pfeif.F.frequency, (500 + 900 * w) * tk);
    s(this.fluss.g.gain, .035 + .42 * Math.exp(-Math.max(0, hoehe) / 26)); s(this.zug.g.gain, laeuft ? Math.min(.9, Math.abs(dk) * kraft * .28) * nah : 0); s(this.zug.F.frequency, 70 + 70 * kraft);
  }
  herz(st = 1) { if (!this.c || !this.an) return; for (const [d, a] of [[0, 1], [.16, .7]]) { const o = this.c.createOscillator(), g = this.c.createGain(), t = this.c.currentTime + d; o.frequency.setValueAtTime(74, t); o.frequency.exponentialRampToValueAtTime(38, t + .13); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.55 * a * st, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .2); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + .25); } }
  platsch() { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(); s.buffer = this.wind.s.buffer; const F = c.createBiquadFilter(), g = c.createGain(); F.type = 'lowpass'; F.frequency.setValueAtTime(3800, t); F.frequency.exponentialRampToValueAtTime(260, t + 1.3); g.gain.setValueAtTime(1.6, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.5); s.connect(F); F.connect(g); g.connect(this.m); s.start(t); s.stop(t + 1.6); }
}
