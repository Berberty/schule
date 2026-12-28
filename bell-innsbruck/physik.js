// Das Spiel und der Versuch von 1998 in Zahlen (Weihs, Jennewein, Simon, Weinfurter, Zeilinger, Phys. Rev. Lett. 81, 5039). Herleitung im README.
// Zwei verschränkte Photonen im Zustand (HV − VH)/√2. Gemessen wird die Schwingungsrichtung, je Seite mit zwei Stellungen.
export const WINKEL = { A: [45, 0], B: [22.5, 67.5] };             // Grad: Frage 1, Frage 2 bei Alice und Bob (die vier Stellungen von Innsbruck)
export const S_GEMESSEN = 2.73, SICHT = S_GEMESSEN / (2 * Math.SQRT2);   // die gemessene Summe entspricht 96,5 % Kontrast
export const PAARE = 14700, SEKUNDEN = 10;                         // so viele Paare zählte man in Innsbruck in zehn Sekunden
export const korrelation = (i, j) => -SICHT * Math.cos(2 * (WINKEL.B[j] - WINKEL.A[i]) * Math.PI / 180);    // E = −cos 2(β − α)
// Antwort „Ja“: bei Alice Ausgang +, bei Bob Ausgang −. (Bei gleicher Stellung kommen entgegengesetzte Ausgänge heraus.)
export function licht(i, j, z = Math.random) { const a = z() < .5, plusB = z() < (1 + korrelation(i, j)) / 2 ? a : !a; return [a, !plusB]; }
export const fest = (A, B) => (i, j) => [A[i], B[j]];              // Absprache: Jede Antwort hängt nur von der eigenen Frage ab
export const ZIEL = (i, j) => !(i === 1 && j === 1);               // true: gleiche Antworten verlangt
export const richtig = (i, j, a, b) => (a === b) === ZIEL(i, j);
export const BESTE = []; for (let n = 0; n < 16; n++) { const A = [!!(n & 1), !!(n & 2)], B = [!!(n & 4), !!(n & 8)]; let k = 0; for (const i of [0, 1]) for (const j of [0, 1]) k += richtig(i, j, A[i], B[j]); if (k === 3) BESTE.push([A, B]); }     // acht Absprachen mit drei richtigen Fällen
export const misch = (z = Math.random) => { const [A, B] = BESTE[Math.floor(z() * BESTE.length)]; return (i, j) => [A[i], B[j]]; };      // jedes Paar mit einer anderen Absprache
export const verraten = (i, j, z = Math.random) => { const a = z() < .5; return [a, ZIEL(i, j) ? a : !a]; };      // Fragen vorher bekannt: Beide Antworten hängen von beiden Fragen ab
export const leer = () => ({ n: [[0, 0], [0, 0]], w: [[0, 0], [0, 0]], jaA: [[0, 0], [0, 0]], jaB: [[0, 0], [0, 0]], alle: 0 });
export function zaehle(t, i, j, a, b) { t.n[i][j]++; t.w[i][j] += richtig(i, j, a, b); t.jaA[i][j] += a; t.jaB[i][j] += b; t.alle++; }
export const anteil = (t, i, j) => t.n[i][j] ? t.w[i][j] / t.n[i][j] : null;
export function quote(t) { let s = 0, k = 0; for (const i of [0, 1]) for (const j of [0, 1]) { const q = anteil(t, i, j); if (q !== null) { s += q; k++; } } return k === 4 ? s / 4 : null; }    // Mittel der vier Fälle, wie in Innsbruck ausgewertet; Bellsche Summe S = 8 · quote − 4
export const GRENZE = .75;
