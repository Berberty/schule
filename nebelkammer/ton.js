// Geräusche, alle im Gerät erzeugt: der fallende Kolben, das Zischen der Luft, ein leises Klingen je Teilchen, die Bleiplatte.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { if (this.an && this.c.state !== 'running') this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
  }
  schalte(an) { this.an = an; if (!this.m) return; this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); if (an) this.c.resume(); else setTimeout(() => this.an || this.c.suspend(), 300); }
  ruh(ja) { if (this.c) { if (ja) this.c.suspend(); else if (this.an) this.c.resume(); } }      // Seite verdeckt: Tonausgabe ausschalten
  rausch(t0, dauer, f0, f1, laut, q = .8, art = 'bandpass') { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + t0, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; s.loop = true; F.type = art; F.Q.value = q; F.frequency.setValueAtTime(f0, t); F.frequency.exponentialRampToValueAtTime(f1, t + dauer); g.gain.setValueAtTime(.0004, t); g.gain.exponentialRampToValueAtTime(laut, t + dauer * .12); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); s.connect(F); F.connect(g); g.connect(this.m); s.start(t, Math.random()); s.stop(t + dauer + .05); }
  ping(f, dauer, laut, form = 'sine', rauf = 1, t0 = 0) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  kolben() { this.ping(95, .32, .55, 'sine', .42); this.rausch(0, .75, 2600, 380, .30); this.rausch(.05, .10, 240, 120, .5, .7, 'lowpass'); }
  zurueck() { this.rausch(0, .6, 300, 900, .08); }
  spur(art, t0) { if (art === 'alpha') this.ping(330 + 60 * Math.random(), .5, .05, 'triangle', .97, t0); else this.ping(1250 + 500 * Math.random(), .45, .028, 'sine', 1.01, t0); }
  metall() { this.ping(180, .16, .30, 'triangle', .6, .05); this.ping(1240, .30, .05, 'sine', .98, .42); this.rausch(0, .45, 700, 420, .10, 2); }
  strom(an) { this.ping(an ? 100 : 130, .5, .20, 'sawtooth', an ? 1.3 : .6); this.ping(2100, .03, .08, 'square', .8); }
  gut() { this.ping(660, .35, .10); this.ping(990, .5, .09, 'sine', 1, .12); }
  schlecht() { this.ping(300, .25, .10, 'triangle', .8); }
}
