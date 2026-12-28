// Töne: Klang bei Frage und Antwort, leises Rauschen bei vielen Runden. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; document.addEventListener('visibilitychange', () => this.ruhe(document.hidden)); }
  ruhe(still) { if (still || !this.an) this.c?.suspend(); else this.c?.resume(); }
  start() {
    if (this.c) { this.ruhe(false); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .2; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const s = c.createBufferSource(), F = c.createBiquadFilter(); s.buffer = b; s.loop = true; s.loopEnd = (n - 3000) / c.sampleRate; F.type = 'bandpass'; F.frequency.value = 260; F.Q.value = .7; this.reib = c.createGain(); this.reib.gain.value = 0; s.connect(F); F.connect(this.reib); this.reib.connect(this.m); s.start();
  }
  schalte(an) { this.an = an; if (!this.m) return; if (an) this.c.resume(); this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); if (!an) setTimeout(() => this.ruhe(false), 200); }
  rausch(dauer) { if (!this.c) return; const t = this.c.currentTime, g = this.reib.gain; g.cancelScheduledValues(t); g.setTargetAtTime(.16, t, .5); g.setTargetAtTime(0, t + dauer, .4); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  wurf() { this.ping(260, .22, .10, 'triangle', 1.7); }
  tropf() { for (let i = 0; i < 3; i++) setTimeout(() => this.ping(900 - 160 * i, .16, .07, 'sine', 1.5), 260 * i); }
}
