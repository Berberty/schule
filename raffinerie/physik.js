// Nur Rechnung, ohne Grafik. Mengen in Litern aus 100 Litern Rohöl, Temperaturen in Grad Celsius.
const { min, max } = Math;
export const HEISS = 370;                                                          // so heiß verlässt das Öl den Ofen; darüber zerfallen Ketten schon im Rohr
// Von jeder Sorte eine typische Kette ohne Verzweigung: Zahl der Kohlenstoff-Atome und ihr Siedepunkt
export const SORTEN = [
  { id: 'gas', name: 'Gas', c: 4, siedet: -1, von: 0, bis: 15, roh: 2 }, { id: 'benzin', name: 'Benzin', c: 8, siedet: 126, von: 15, bis: 175, roh: 29 },
  { id: 'kerosin', name: 'Kerosin', c: 12, siedet: 216, von: 175, bis: 225, roh: 9 }, { id: 'diesel', name: 'Diesel', c: 16, siedet: 287, von: 225, bis: 375, roh: 27 },
  { id: 'schwer', name: 'Schweres', c: 24, siedet: 391, von: 375, bis: 700, roh: 33 }];
export const ZUGEWINN = [1, 14, 0, 5, -21], KOKS = 1;                               // was das Cracken verschiebt, gerundet; 1 Liter wird Koks und verbrennt im Regenerator
// Wie viel von jeder Sorte bei dieser Ofentemperatur verdampft (0 bis 1). Bei 370 Grad gilt alles bis Diesel als verdampft, der letzte Rest kommt mit eingeblasenem Wasserdampf.
export const anteil = (i, t) => { const s = SORTEN[i]; return i === 4 ? 0 : i === 0 ? 1 : max(0, min(1, (t - s.von) / (min(s.bis, HEISS) - s.von))); };
export const dampf = t => SORTEN.reduce((a, s, i) => a + s.roh * anteil(i, t), 0);
export function tanks(t, crack = 0) { const m = SORTEN.map((s, i) => s.roh * anteil(i, t)); m[4] = 100 - dampf(t); return m.map((x, i) => x + ZUGEWINN[i] * crack); }
export const zahl = (x, n = 0) => x.toFixed(n).replace('.', ',').replace('-', '−');
