// Nur Rechnung, ohne Bild: Wanderung der Ionen und Elektronen, Wärme im Akkupack. Prüfen: node test/physik.mjs
export const N = 24, FEST = [3, 8, 14, 17, 21];                                  // gezeigte Lithium-Ionen; diese fünf werden beim zu schnellen Laden in der Kälte zu Metall
const glatt = k => k * k * (3 - 2 * k), klemm = x => Math.max(0, Math.min(1, x));
// Weg jedes Ions: 0 im Metalloxid, 1 im Kohlenstoff. q ist der Ladestand 0 bis 1. Außen ist das Elektron genauso weit, darum gehört zu jedem Ion eines.
const FENSTER = .24;
export const weg = (i, q) => glatt(klemm((q - i / N * (1 - FENSTER)) / FENSTER));
// Kälte: Die Ionen kommen schnell an, stauen sich aber vor dem Kohlenstoff (Weg .72) und schlüpfen nur langsam hinein. Einige bleiben außen und werden Metall.
export const STAU = .72;
export function wegKalt(i, q) { const an = klemm(q / .34 - i / N * .55) , hin = STAU * glatt(klemm(an / .45)); if (FEST.includes(i)) return hin; return hin + (1 - STAU) * glatt(klemm((q - .42 - i / N * .42) / .16)); }
export const ionen = (q, kalt) => Array.from({ length: N }, (_, i) => kalt ? wegKalt(i, q) : weg(i, q));
export const metall = q => glatt(klemm((q - .4) / .3));                          // wie weit die fünf schon Metall sind

// ---------- Akkupack: 19 Zellen im Sechseck. Jede Zelle hat eine Temperatur, gibt Wärme an Nachbarn und Umgebung ab und heizt sich ab rund 140 °C selbst weiter auf, bis ihr Vorrat verbraucht ist ----------
export const ZELLEN = []; for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (Math.abs(r + c) <= 2) ZELLEN.push([c + r / 2, r * Math.sqrt(3) / 2]);
export const NACHBARN = ZELLEN.map(a => ZELLEN.flatMap((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); return d > .1 && d < 1.1 ? [j] : []; }));
export const MITTE = ZELLEN.findIndex(z => !z[0] && !z[1]);
const LUFT = 20, KRITISCH = 137, streu = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); }, KONTAKT = NACHBARN.map((n, i) => n.map(j => .35 + 1.3 * streu(Math.min(i, j) + 1, Math.max(i, j) + 1))),      // keine zwei Berührungen leiten gleich gut, darum springt es einzeln über
  HUB = 800, DAUER = 14, LEIT = .0045, KUEHL = .0002, WASSER = .02;      // je Sekunde; Annahmen, damit die Kettenreaktion wie in Berichten Minuten dauert
export const schmelze = T => klemm((T - 121) / 16);                                // Trennfolie: 0 heil, 1 geschmolzen
export class Pack {
  constructor() { this.neu(); }
  neu() { this.T = ZELLEN.map(() => LUFT); this.vorrat = ZELLEN.map(() => 1); this.t = 0; this.defekt = false; this.wasser = false; }
  schritt(dt) {
    for (let rest = dt; rest > 1e-6;) {
      const d = Math.min(.5, rest); rest -= d; this.t += d; const alt = this.T.slice();
      for (let i = 0; i < alt.length; i++) {
        let v = (LUFT - alt[i]) * (this.wasser ? WASSER : KUEHL);
         NACHBARN[i].forEach((j, n) => { v += (alt[j] - alt[i]) * LEIT * KONTAKT[i][n]; });
        if (this.defekt && i === MITTE && alt[i] < KRITISCH + 5 && this.vorrat[i] === 1) v += 3.4;                      // die beschädigte Zelle wird von selbst warm
        if (this.vorrat[i] > 0 && (alt[i] > KRITISCH || this.vorrat[i] < 1)) { const p = Math.min(this.vorrat[i], d / DAUER); this.vorrat[i] -= p; v += p * HUB / d; }
        this.T[i] = alt[i] + v * d;
      }
    }
  }
  get brennt() { return this.vorrat.map(v => v < 1 && v > 0); }
  get durch() { return this.vorrat.filter(v => v < 1).length; }                 // so viele Zellen hat es schon erfasst
  get heiss() { return Math.max(...this.T); }
}
