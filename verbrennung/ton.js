// Töne: leise und weich (Norbert, 02.01.2027: „die Geräusche sind etwas unangenehm“). Kein Brummen, keine harten Klänge. Strömen klingt wie Luft. Alles gerechnet, keine Tondateien.
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(); this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    const o = this.o = c.createOscillator(), g = this.g = c.createGain(); o.type = 'sine'; g.gain.value = 0; o.connect(g); g.connect(this.m); o.start();
    const L = c.sampleRate * 3, b = c.createBuffer(1, L, c.sampleRate), d = b.getChannelData(0), q = c.createBufferSource(), f = this.f = c.createBiquadFilter(), h = this.h = c.createGain(); let w = 0; for (let i = 0; i < L; i++) { w = .97 * w + .03 * (Math.random() * 2 - 1); d[i] = w * 5; } for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[L - 4000 + i] * (1 - i / 4000); q.buffer = b; q.loop = true; q.loopEnd = (L - 4000) / c.sampleRate; f.type = 'lowpass'; f.frequency.value = 600; f.Q.value = .3; h.gain.value = 0; q.connect(f); f.connect(h); h.connect(this.m); q.start();
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  summ(f, laut) { if (!this.c) return; const t = this.c.currentTime; this.o.frequency.setTargetAtTime(f, t, .02); this.g.gain.setTargetAtTime(laut, t, .05); }        // laufender Ton
  klopf(f, laut) { if (!this.c) return; const t = this.c.currentTime; if (f) this.f.frequency.setTargetAtTime(450 + 2 * f, t, .3); this.h.gain.setTargetAtTime(laut * .8, t, .25); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), v = Math.min(.05, laut * .4); o.type = 'sine'; rauf = Math.min(1.3, Math.max(.75, rauf)); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setTargetAtTime(0, t + .015, dauer / 4); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer * 1.5 + .1); }
  tock() { this.ping(330, .1, .07); }
  spaeter(t, f) { setTimeout(() => { f(); }, t * 1000); }
  gut() { this.ping(392, .6, .09); this.spaeter(.16, () => this.ping(523, .9, .09)); }
}
