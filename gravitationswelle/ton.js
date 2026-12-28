// Töne, alle im Gerät erzeugt. Die Welle klingt viermal so hoch wie gemessen, weil kleine Lautsprecher 35 bis 250 Hz kaum schaffen.
import { tabelle, frequenz, staerke, DAUER } from './physik.js';
export const HOCH = 4;
export class Ton {
  constructor() { this.an = true; }
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(); this.m = c.createGain(); this.m.gain.value = this.an ? .9 : 0; const k = c.createDynamicsCompressor(); this.m.connect(k); k.connect(c.destination);
    this.o = c.createOscillator(); this.o.type = 'sine'; this.og = c.createGain(); this.og.gain.value = 0; this.o.connect(this.og); this.og.connect(this.m); this.o.start();
  }
  schalte(an) { this.an = an; if (this.m) this.m.gain.setTargetAtTime(an ? .9 : 0, this.c.currentTime, .04); }
  ping(f, dauer, laut, form = 'sine', rauf = 1) { if (!this.c || !this.an) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = form; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * rauf, t + dauer); g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(this.m); o.start(t); o.stop(t + dauer + .02); }
  klick() { this.ping(900, .05, .16, 'triangle', .5); this.ping(180, .5, .10, 'triangle', 1.3); }
  /** Zeitlupe: t = Zeit in der Welle in s, null = aus */
  begleite(t) { if (!this.c) return; const n = this.c.currentTime, da = t !== null && t > 0 && t < DAUER; if (da) this.o.frequency.setTargetAtTime(HOCH * frequenz(t), n, .02); this.og.gain.setTargetAtTime(da ? .34 * staerke(t) * Math.min(1, t / .03) : 0, n, .03); }
  /** In echter Dauer, die letzte Sekunde vor dem Zusammenstoß */
  welle() {
    if (!this.c || !this.an) return 0; const c = this.c, von = -.8, r = c.sampleRate, n = Math.ceil((DAUER - von) * r);
    if (!this.wb) { const T = tabelle(von, DAUER, 6000), b = this.wb = c.createBuffer(1, n, r), d = b.getChannelData(0); for (let i = 0; i < n; i++) { const x = Math.min(5999.99, i / n * 6000), j = x | 0, k = x - j; d[i] = .8 * (T.a[j] + (T.a[j + 1] - T.a[j]) * k) * Math.cos(HOCH * (T.p[j] + (T.p[j + 1] - T.p[j]) * k)) * Math.min(1, i / (r * .15), (n - i) / 200); } }
    this.ws?.stop(); const s = this.ws = c.createBufferSource(); s.buffer = this.wb; s.connect(this.m); s.start(); return DAUER - von;
  }
}
