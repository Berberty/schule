// Fallrinne und Wasseruhr: Zahlen und Formeln. Ellen und Gramm für die Seite, Meter und Sekunden zum Rechnen.
export const ELLE = .5836, ELLEN = 12, L = ELLE * ELLEN;          // Florentiner Elle; Rinne 12 Ellen lang (Discorsi, 1638)
export const R = .025, RILLE = .022, G = 9.81;                    // Kugel 5 cm, Rinne 2,2 cm breit (Annahme; belegt ist nur „wenig breiter als ein Finger“)
export const TIEF = Math.sqrt(R * R - RILLE * RILLE / 4);         // so hoch liegt die Kugelmitte über den Kanten der Rinne
export const ROLL = 1 / (1 + .4 * R * R / (TIEF * TIEF));         // Vollkugel, rollt auf zwei Kanten
export const beschl = hub => G * hub / ELLEN * ROLL;              // hub in Ellen, Rinne 12 Ellen lang: Sinus der Neigung = hub/12
export const zeit = (ellen, hub) => Math.sqrt(2 * ellen * ELLE / beschl(hub));
export const FLUSS = 100 / zeit(12, 1);                           // g/s: Bei 1 Elle Anhebung laufen auf dem ganzen Weg 100 g Wasser ins Glas (rund 20 g/s wie bei Settle 1961)
export const wasser = (ellen, hub) => FLUSS * zeit(ellen, hub);
export const AUFSATZ = [50, 50, 20, 20, 10, 5, 2, 2, 1];
export function gewichte(g) { let r = Math.round(g); return AUFSATZ.filter(w => w <= r ? (r -= w, true) : false); }
