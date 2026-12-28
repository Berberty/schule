// Nur Rechnung: zwei Quantenbits, vier Antworten, Suche mit einer einzigen Prüfung (Grover). Ein Zustand ist eine Liste aus vier Wellenstärken mit Vorzeichen. Hier reichen reelle Zahlen.
export const NAMEN = ['00', '01', '10', '11'];
const W = Math.SQRT1_2;
const mische1 = (z, bit) => z.map((_, i) => W * (z[i & ~bit] + (i & bit ? -1 : 1) * z[i | bit]));      // Hadamard-Gatter auf einem Quantenbit
const beide = z => mische1(mische1(z, 1), 2);
export const start = () => beide([1, 0, 0, 0]);                                 // alle vier Wellen gleich stark
export const pruefe = (z, treffer) => z.map((a, i) => i === treffer ? -a : a);   // Prüfung: dreht nur die Welle des Treffers um
export const mische = z => beide(beide(z).map((a, i) => i ? -a : a));            // Wellen überlagern, wieder nur aus Gattern
export const teile = z => { const m = z.map((_, y) => mische(z.map((_, i) => i === y ? z[y] : 0))); return z.map((_, x) => m.map(s => s[x])); };      // teile(z)[x][y]: was Welle y zum Platz x beiträgt
export const chance = z => z.map(a => a * a);
export function miss(z, zufall = Math.random()) { const p = chance(z); let s = 0; for (let i = 0; i < 4; i++) if (zufall < (s += p[i])) return i; return p.indexOf(Math.max(...p)); }      // eine Messung: genau eine Antwort
