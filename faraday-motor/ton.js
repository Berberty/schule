// Geräusche, alle im Gerät erzeugt: Der Draht rauscht leise durchs Quecksilber, Netzgerät und Kabel klicken, dazu ein leiser Klang bei Erfolg.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let br = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; br = br * .97 + w * .1; d[i] = br * .9 + w * .3; } for (let i = 0; i < 3000; i++) { const k = i / 3000; d[i] = d[i] * k + d[n - 3000 + i] * (1 - k); }
    this.m = c.createGain(); this.m.gain.value = this.an ? .8 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 3000) / c.sampleRate; const F = this.F = c.createBiquadFilter(); F.type = 'bandpass'; F.frequency.value = 400; F.Q.value = 1.2; const g = this.g = c.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(this.m); s.start();
  }
  ruhe() { this.kreisen(0, 0); if (this.c) setTimeout(() => { if (this.still) this.c.suspend(); }, 300); this.still = true; }
  weiter() { this.still = false; this.c?.resume(); }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .8 : 0, this.c.currentTime, .04); }
  kreisen(w, phi) { if (!this.c) return; const t = this.c.currentTime, k = Math.min(1, Math.abs(w) / 11); this.g.gain.setTargetAtTime(k < .02 ? 0 : (.03 + .13 * k) * (1 + .45 * Math.sin(phi)), t, .04); this.F.frequency.setTargetAtTime(300 + 520 * k + 60 * Math.sin(phi), t, .05); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  klick() { this.ping(2100, .05, .15, 'triangle', .6); this.ping(420, .04, .15, 'triangle', .6); }
  gut() { this.ping(784, .35, .10); setTimeout(() => this.ping(1175, .5, .10), 110); }
}
