// Töne: Radioton, Signal der Kerne, Klopfen der Feldspule. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(); this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const o = this.o = c.createOscillator(), g = this.g = c.createGain(); o.type = 'sine'; g.gain.value = 0; o.connect(g); g.connect(this.m); o.start();
    const q = this.q = c.createOscillator(), f = c.createBiquadFilter(), h = this.h = c.createGain(); q.type = 'square'; f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 3; h.gain.value = 0; q.connect(f); f.connect(h); h.connect(this.m); q.start();
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  summ(f, laut) { if (!this.c) return; const t = this.c.currentTime; this.o.frequency.setTargetAtTime(f, t, .02); this.g.gain.setTargetAtTime(laut, t, .05); }        // laufender Ton
  klopf(f, laut) { if (!this.c) return; const t = this.c.currentTime; if (f) this.q.frequency.setTargetAtTime(f, t, .02); this.h.gain.setTargetAtTime(laut, t, .03); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  tock() { this.ping(150, .09, .16, 'square', .6); }
  spaeter(t, f) { setTimeout(() => { f(); }, t * 1000); }
  gut() { this.ping(660, .5, .12); this.spaeter(.13, () => this.ping(990, .8, .12)); }
}
