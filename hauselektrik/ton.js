// Geräusche, alle im Gerät erzeugt: Klacken der Schalter, Knistern des Lichtbogens, leises Netzbrummen (50 Hz und Obertöne).
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { if (!document.hidden) this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .7 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination); this.br = c.createGain(); this.br.gain.value = 0; this.br.connect(this.m); for (const [f, g] of [[100, .5], [200, .22], [300, .1]]) { const o = c.createOscillator(), v = c.createGain(); o.frequency.value = f; v.gain.value = g; o.connect(v); v.connect(this.br); o.start(); }
  }
  ruhe(still) { if (this.c) still ? this.c.suspend() : this.c.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .7 : 0, this.c.currentTime, .04); }
  brumm(k) { if (this.c) this.br.gain.setTargetAtTime(.05 * k, this.c.currentTime, .1); }
  rausch(typ, f, q, laut, dauer, spaet = 0) { if (!this.c) return; const c = this.c, t = c.currentTime + spaet, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; s.loop = true; F.type = typ; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .5); s.stop(t + dauer + .02); }
  klack() { this.rausch('bandpass', 2300, 1.4, .9, .035); this.rausch('bandpass', 850, 2, 1, .07, .012); this.rausch('lowpass', 260, 1, .9, .12, .014); }
  klick() { this.rausch('bandpass', 3100, 2, .3, .025); }
  knall() { this.rausch('highpass', 1500, .7, .7, .22); this.rausch('lowpass', 420, .8, .9, .3); }
  knister() { for (let i = 0; i < 9; i++) this.rausch('highpass', 2600 + 300 * (i % 4), 1, .22, .04, i * .11 + Math.random() * .06); }
}
