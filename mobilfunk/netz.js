// Nur Rechnung, ohne Grafik: Ziffern auf der Welle, Teilen der Sendezeit, Farbmuster der Zellen, Pegel und Übergabe. Prüfen: node test/netz.mjs
const { log10, max, sin, PI, floor } = Math;

// ---------- Ziffern auf der Welle: 0 = Welle wie sie ist, 1 = Welle umgedreht (Zweiphasen-Umtastung) ----------
export const SCHWINGUNGEN = 2;                                                  // Schwingungen je Ziffer im Bild, in Wirklichkeit weit mehr
export const zeichen = bit => bit ? -1 : 1;
export function gesendet(bits, x) { const i = Math.min(bits.length - 1, max(0, floor(x))); return zeichen(bits[i]) * sin(2 * PI * SCHWINGUNGEN * (x - i)); }      // x zählt in Ziffern
// Empfänger: vergleicht jedes Stück mit der Grundwelle. Gleichlauf ergibt etwa +1, Gegenlauf etwa -1
export function empfange(welle, n, N = 200) { const b = []; for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < N; k++) { const q = (k + .5) / N; s += welle(i + q) * sin(2 * PI * SCHWINGUNGEN * q); } b.push(2 * s / N); } return b; }

// ---------- Sendezeit teilen: In jedem Takt vergibt der Mast alle Streifen reihum ----------
export const STREIFEN = 6;
export const werDran = (takt, streifen, n) => (takt * STREIFEN + streifen) % n;

// ---------- Sechseck-Zellen, Ort als [q, r] ----------
const RICHTUNG = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
export function waben(ringe) { const l = []; for (let q = -ringe; q <= ringe; q++) for (let r = -ringe; r <= ringe; r++) if (Math.abs(q + r) <= ringe) l.push([q, r]); return l.sort((a, b) => abstand(a) - abstand(b)); }
export const abstand = ([q, r]) => max(Math.abs(q), Math.abs(r), Math.abs(q + r));
export const wabenOrt = ([q, r]) => [Math.sqrt(3) * (q + r / 2), 1.5 * r];      // Mitte, Seitenlänge 1
export function grenzen(l) { const g = [], n = new Map(l.map((z, i) => [z + '', i])); l.forEach(([q, r], i) => RICHTUNG.forEach(([a, b]) => { const j = n.get([q + a, r + b] + ''); if (j > i) g.push([i, j]); })); return g; }
export const muster = ([q, r]) => (((q - r) % 3) + 3) % 3;                      // die Lösung mit drei Frequenzen, passt für beliebig viele Zellen
export const streit = (farben, gr) => gr.filter(([i, j]) => farben[i] === farben[j]);

// ---------- Fahrt: Pegel in Dezibel und Übergabe ----------
export const pegel = (dx, quer = 1.6) => -35 * log10(Math.hypot(dx, quer) / quer);      // 35 dB je Zehnfaches der Entfernung, üblich für bebautes Gebiet
export const RAND = 3;                                                          // Der neue Mast muss 3 dB (doppelte Leistung) stärker sein
export function wechsel(jetzt, p) { let b = jetzt; p.forEach((v, i) => { if (v > p[b]) b = i; }); return b !== jetzt && p[b] > p[jetzt] + RAND ? b : jetzt; }
export const balken = p => max(1, Math.min(5, Math.round(5 + p / 6)));

// ---------- Schwacher Empfang: Das Rauschen bleibt gleich, die Welle wird mit der Entfernung kleiner ----------
export const RAUSCH = .11, STARK = .62, amplitude = d => STARK * 10 ** (pegelFern(d) / 20), pegelFern = d => -35 * log10(d);      // d als Vielfaches des ersten Kilometers
export function zufallsPaar(z = Math.random) { const r = Math.sqrt(-2 * Math.log(1 - z())), w = 2 * PI * z(); return [r * Math.cos(w), r * sin(w)]; }      // zwei normalverteilte Zahlen
// Stücke mit gleicher Ziffer zusammenzählen, dann entscheiden
export function lies(stuecke, mal) { const b = []; for (let i = 0; i < stuecke.length; i += mal) { const s = stuecke.slice(i, i + mal).reduce((a, v) => a + v, 0); for (let k = 0; k < mal; k++) b.push(s < 0 ? 1 : 0); } return b; }

// ---------- Acht Antennen nebeneinander: Wellen laufen zusammen oder löschen sich aus ----------
export const ANT = 8, LAMBDA = .52, DX = LAMBDA / 2, antX = i => (i - (ANT - 1) / 2) * DX;
export function feld(x, z, sinus, n = ANT) {                                    // Leistung am Ort (x, z) vor der Antenne, verglichen mit einer einzelnen Antenne gleicher Gesamtleistung
  let re = 0, im = 0; const k = 2 * PI / LAMBDA; for (let i = 0; i < n; i++) { const X = n === 1 ? 0 : antX(i), r = Math.hypot(x - X, z), p = k * (r + X * sinus); re += Math.cos(p) / Math.sqrt(r); im += sin(p) / Math.sqrt(r); } return (re * re + im * im) / n * Math.hypot(x, z);
}

// ---------- Strahlung im Körper ----------
export const leistung = k => 200 * 10 ** (-2.3 * k);                            // Milliwatt: k = 0 schwacher Empfang, k = 1 sehr guter
export const elektronenvolt = lambdaNm => 1239.84 / lambdaNm, FUNK_EV = 4.13567e-15 * 3.5e9;      // Energie eines Lichtteilchens
