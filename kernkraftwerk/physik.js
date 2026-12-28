// Rechnung zum Kernkraftwerk, ohne Grafik, einzeln prüfbar (test/physik.mjs).
const { log, min, max, exp, cos, PI } = Math;
export const WAERME = 3950, STROM = 1410;                                       // Megawatt, Größe wie Isar 2
// Massen in u: Uran-235 + n -> Barium-141 + Krypton-92 + 3 n
export const MASSE = { U235: 235.04393, n: 1.008665, Ba141: 140.914411, Kr92: 91.926156 };
export const vorher = MASSE.U235 + MASSE.n, nachher = MASSE.Ba141 + MASSE.Kr92 + 3 * MASSE.n, MEV = (vorher - nachher) * 931.494;
// Neutron: 13,83 km/s mal Wurzel aus der Energie in eV
export const tempo = eV => 13.83 * Math.sqrt(eV), SCHNELL = 2e6, WARM = .05, STOESSE = Math.round(log(SCHNELL / WARM));      // im Mittel verliert es je Stoß mit Wasserstoff den Faktor e an Energie
// Nachwärme nach Way und Wigner (1946), Anteil der vollen Leistung. t in Sekunden, elf Monate Betrieb
export const nachwaerme = t => .062 * ((max(1, t)) ** -.2 - (max(1, t) + 28.9e6) ** -.2);
// Eine Tablette: 7 g Uranoxid, davon 88 % Uran, 50 Megawatttage je Kilogramm. Steinkohle 29,3 MJ je Kilogramm
export const KOHLE = 7e-3 * .8815 * 50e6 * 86400 / 29.3e6;                      // kg
// Reaktor als einfaches Modell: h = wie weit die Stäbe herausgezogen sind (0 bis 1). Ab .35 trägt sich die Kette selbst. Heißes Wasser bremst Neutronen schlechter, darum stellt sich von selbst eine feste Leistung ein
export const KRIT = .35, ZIEL = .8, soll = h => (h - KRIT) / (ZIEL - KRIT);
export function schritt(P, h, dt) { const a = soll(h); return min(3, max(.002, P + dt * (a > 0 ? P * (a - P) * 1.1 + .006 : P * a * 1.6 + .003))); }
export const vermehrung = (P, h) => { const a = soll(h); return max(.2, min(1.4, 1 + (a > 0 ? (a - P) * .45 : a * .55))); };
// Was nach t Jahren noch übrig ist
export const HALB = { Cs: 30.1, Pu: 24110 }, rest = (t, h) => 2 ** (-t / h);
void cos; void PI; void exp;

// Drehstromwicklung des Kraftwerksgenerators: je Pol drei Zonen zu vier Nuten. Oberlage in Nut i und Unterlage in Nut i + SCHRITT bilden eine Spule. sinn: hin oder zurück
export const NUTEN = 48, POLE = 4, SCHRITT = 10, zone = i => Math.floor((((i % NUTEN) + NUTEN) % NUTEN) / (NUTEN / POLE / 3)), strang = i => [0, 2, 1][zone(i) % 3], sinn = i => zone(i) % 2 ? -1 : 1;
