// Nur Rechnung: Wanderung der Körner (Einstein 1905), Zahl der Körner in der Höhe (Perrin 1908), Vergleich mit der Luft
const { sqrt, exp, log, PI, cos, random, floor, min, max } = Math;
export const KT = 1.380649e-23 * 293, ETA = 1.0e-3, RK = .53e-6, D = KT / (6 * PI * ETA * RK) * 1e12;       // µm²/s für Mastixkörner von 0,53 µm Radius in Wasser bei 20 °C
export const einstein = t => sqrt(4 * D * t);                                   // µm in der Bildebene nach t Sekunden, quadratisches Mittel
export const KOERNER = 400, DAUER = 600;
const normal = () => sqrt(-2 * log(1 - random())) * cos(2 * PI * random());
export function wanderung() { const W = Array.from({ length: KOERNER }, () => { const p = new Float32Array((DAUER + 1) * 2), s = sqrt(2 * D); for (let i = 1; i <= DAUER; i++) { p[i * 2] = p[i * 2 - 2] + s * normal(); p[i * 2 + 1] = p[i * 2 - 1] + s * normal(); } return p; }); return W; }
export const gemessen = (W, t) => { const i = min(DAUER, max(0, floor(t))); let s = 0; for (const p of W) s += p[i * 2] ** 2 + p[i * 2 + 1] ** 2; return sqrt(s / W.length); };
// Perrins Zählung: 5, 35, 65, 95 µm über dem Boden
export const HOEHEN = [5, 35, 65, 95], ZAHL = [100, 47, 22.6, 12];
export const zahl = h => { let i = 0; while (i < 2 && h > HOEHEN[i + 1]) i++; const k = (h - HOEHEN[i]) / 30; return ZAHL[i] * (ZAHL[i + 1] / ZAHL[i]) ** k; };
export const M_O2 = 31.998 / 6.02214e23, HALB_LUFT = log(2) * KT / (M_O2 / 1000 * 9.81), HALB_KORN = 30e-6, VERH = HALB_LUFT / HALB_KORN;      // g; m; rund 180 Millionen
