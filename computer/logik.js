// Nur Rechnung, ohne Grafik. Ein Schalter (Transistor) leitet, wenn an seinem Tor Spannung liegt; ein umgekehrter („um“) leitet, wenn dort keine liegt.
export const leitet = (um, tor) => !!tor !== !!um;
// Wege vom Strom zu den Lampen: je zwei Schalter hintereinander, zuerst einer an A, dann einer an B. Zwei Wege führen zur Lampe 1, einer zur Lampe 2.
export const WEGE = [{ lampe: 2, um: [0, 0] }, { lampe: 1, um: [0, 1] }, { lampe: 1, um: [1, 0] }];
export const offen = (w, a, b) => [leitet(w.um[0], a), leitet(w.um[1], b)];
export const lampen = (a, b) => { const an = n => WEGE.some(w => w.lampe === n && offen(w, a, b).every(Boolean)); return { eins: an(1), zwei: an(2) }; };
export const summe = (a, b) => { const l = lampen(a, b); return (l.zwei ? 2 : 0) + (l.eins ? 1 : 0); };
// Vertiefung 1: zwei Zahlen aus je acht Stellen, Stelle 0 rechts. Jedes Addierwerk nimmt zwei Ziffern und den Übertrag von rechts, wie beim schriftlichen Addieren.
export const STELLEN = 8, ziffern = n => [...Array(STELLEN)].map((_, i) => n >> i & 1), wert = z => z.reduce((s, b, i) => s + (b ? 2 ** i : 0), 0);
export function addiere(a, b) { const s = [], ueber = [0]; for (let i = 0; i < STELLEN; i++) { const t = a[i] + b[i] + ueber[i]; s.push(t & 1); ueber.push(t >> 1); } s.push(ueber[STELLEN]); return { s, ueber }; }      // s: neun Stellen, ueber[i]: Übertrag, der in Stelle i hineinläuft
// Vertiefung 2: zwei Umkehrer im Kreis. Der Ausgang eines Umkehrers ist oben über den umgekehrten Schalter mit Strom verbunden, unten über den normalen mit null.
export const umkehrer = tor => leitet(1, tor) ? 1 : 0;
export const haelt = q => umkehrer(umkehrer(q)) === q;
