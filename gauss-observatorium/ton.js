// Geräusche, alle im Gerät erzeugt: Holz schleift auf Holz, Sekundenschlag der Uhr, heller Klang beim Ablesen.
export class Ton {
  constructor() { this.an = true; this.zuletzt = 0; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate, b = this.b = c.createBuffer(1, n, n), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .94 + w * .14; d[i] = br * .8 + w * .15; }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  stoss(f, q, laut, dauer, wann = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + wann, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(.0004, t); g.gain.exponentialRampToValueAtTime(laut, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random() * .7, dauer + .02); }
  ping(f, dauer, laut) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  schleif() { const t = this.c?.currentTime || 0; if (t - this.zuletzt < .07) return; this.zuletzt = t; this.stoss(520 + Math.random() * 240, 1.2, .16, .13); }
  tick(ende) { this.stoss(2300, 7, .5, .035); this.stoss(900, 5, .35, .05, .012); if (ende) this.kling(); }
  kling() { this.ping(1760, .5, .06); this.ping(2637, .35, .035); }
}
