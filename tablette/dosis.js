// Wie viel Mittel ist im Blut? Aufnahme aus dem Darm und Abbau: in gleichen Zeiten immer derselbe Anteil (erdachtes Mittel, Menge in Anteilen einer Dosis)
export const AUF = 1.1, HALB = 3, GRENZE = { wirkt: .42, zuviel: 1.35 }, STD = 24, ALLE = 10;      // je Stunde, Stunden, Schwellen
export class Blut { constructor() { this.darm = 0; this.c = 0; this.t = 0; this.kurve = [[0, 0]]; this.gut = 0; this.schaden = 0; this.gaben = []; }
  gib(n = 1) { this.darm += n; this.gaben.push(this.t); }
  vor(h) { const n = Math.ceil(h / .02), d = h / n; for (let i = 0; i < n; i++) { const a = this.darm * AUF * d; this.darm -= a; this.c += a - this.c * Math.LN2 / HALB * d; this.t += d; if (this.c > GRENZE.zuviel) this.schaden += d; else if (this.c > GRENZE.wirkt) this.gut += d; } this.kurve.push([this.t, this.c]); } }
