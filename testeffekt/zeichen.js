// Zehn selbst erfundene Zeichen, 100 × 100, nur Bögen, Punkte und kurze Striche. Keine Runen, Buchstaben oder bekannten Sinnbilder, und kein Zeichen verrät sein Wort.
// g: die zwei Hälften. Wer „Mond“ ist, fragt Hälfte 0 ab und liest Hälfte 1 nur nach, bei „Berg“ ist es umgekehrt.
const P = (...p) => p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" class="p"/>`).join(''), L = d => `<path d="${d}"/>`, K = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
export const ZEICHEN = [
  { w: 'Regen', g: 0, z: K(32, 34, 14) + K(68, 68, 14) + L('M43 44L57 58') + P([70, 30]) },
  { w: 'Feuer', g: 1, z: L('M18 66A16 16 0 0 1 50 66A16 16 0 0 1 82 66M34 42A16 16 0 0 1 66 42') + P([50, 82]) },
  { w: 'Brücke', g: 0, z: L('M82 50A32 32 0 0 0 18 50A23 23 0 0 0 64 50A15 15 0 0 0 34 50') },
  { w: 'Insel', g: 1, z: L('M22 30H78M22 30V50M41 30V72M60 30V50M78 30V72') },
  { w: 'Schlaf', g: 0, z: L('M22 36H62A14 14 0 0 1 62 64H38') + P([22, 64], [78, 24]) + L('M38 64V80') },
  { w: 'Stimme', g: 1, z: L('M24 78V24H78M43 78V43H78') + P([64, 64]) },
  { w: 'Vogel', g: 0, z: L('M18 62L34 38L50 62L66 38L82 62') + P([34, 78], [66, 78]) + L('M50 20V32') },
  { w: 'Brot', g: 1, z: L('M20 76H39V55H58V34H78') + P([32, 32], [70, 70]) },
  { w: 'Markt', g: 0, z: L('M26 76C20 44 42 22 76 24C80 54 60 80 26 76M44 58L60 42') },
  { w: 'Freund', g: 1, z: L('M18 46A21 21 0 0 1 60 46ZM40 58A21 21 0 0 0 82 58Z') }];
export const svg = i => `<svg class="sign" viewBox="0 0 100 100" aria-hidden="true">${ZEICHEN[i].z}</svg>`;
export const WOERTER = ZEICHEN.map((z, i) => i).sort((a, b) => ZEICHEN[a].w.localeCompare(ZEICHEN[b].w, 'de'));
// Zwei Merkbilder statt Speichern: Wer nach einer Woche wiederkommt, nennt sein Bild, dann weiß die Seite wieder, welche Hälfte abgefragt war
export const MERK = [['Mond', '<path d="M62 16A35 35 0 1 0 84 66A29 29 0 1 1 62 16Z"/>'], ['Berg', '<path d="M10 80L40 24L54 50L64 36L90 80Z"/>']].map(([n, z]) => [n, `<svg viewBox="0 0 100 100" aria-hidden="true">${z}</svg>`]);
export const BEISPIEL = { w: 'Sonne', z: K(50, 50, 24) + P([50, 50]) };
