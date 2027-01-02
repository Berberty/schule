// Mondboden: wie viel Sauerstoff darin steckt, bei welcher Spannung welches Metall ihn loslässt, wie viel ein Mensch braucht. Dazu der Bau eines Olivinkristalls.
// Oxide in Gewichtsprozent, Mittel aus Mondmeer und Hochland: [Metall, Mondmeer, Hochland, Gewichtsanteil Sauerstoff im Oxid, Volt]
// Volt: Energie, die das reine Oxid bei 950 Grad zum Zerlegen braucht, als Spannung; gerundet aus Tafelwerten (Annahme: alles rein, ohne Verluste)
export const OXIDE = [['Eisen', 14.1, 5.9, 16 / 71.85, 1.0], ['Silizium', 45.4, 45.5, 32 / 60.08, 1.8], ['Aluminium', 14.9, 24, 48 / 101.96, 2.2], ['Magnesium', 9.2, 7.5, 16 / 40.3, 2.4], ['Calcium', 11.8, 15.9, 16 / 56.08, 2.6]], TITAN = (3.9 + .6) / 2 * 32 / 79.87 / 100, CHLOR = 3.2, VMAX = 3.6;
export const TEIL = OXIDE.map(([, a, b, o], i) => (a + b) / 200 * o + (i === 1 ? TITAN : 0)), ANTEIL = TEIL.reduce((a, b) => a + b, 0);      // Titan lässt fast bei der gleichen Spannung los wie Silizium
const { min, max } = Math, AUSBEUTE = .96, TAG = .84;
// Anteil des Sauerstoffs, den eine Spannung holt (0 bis 1), und die Zahl der Metalle, die loslassen
export const holt = v => OXIDE.reduce((s, o, i) => s + (v >= o[4] - .005 ? TEIL[i] : 0), 0) / ANTEIL, stufen = v => OXIDE.filter(o => v >= o[4] - .005).length;
export const sauerstoff = m => m * ANTEIL * AUSBEUTE, tage = kg => sauerstoff(kg) / TAG, staubProTag = TAG / ANTEIL / AUSBEUTE, liter = g => g / 32 * 24.06;      // Gas bei 20 Grad und normalem Druck
// Glühfarbe nach Temperatur (Grad Celsius): dunkelrot ab 550, orange ab 950, fast weiß ab 1400
export const glut = t => { const k = max(0, min(1, (t - 520) / 900)); return { r: min(1, k * 2.6), g: k * k * .17, b: k ** 4 * .012, kraft: k ** 1.5 * 2.6 }; };
// Olivin Mg2SiO4 (Forsterit), Raumgruppe Pbnm, Maße in Ångström
const Z = [4.754, 10.194, 5.981], A = [['Mg', 0, 0, 0], ['Mg', .9915, .2774, .25], ['Si', .4262, .094, .25], ['O', .7657, .0913, .25], ['O', .2215, .4474, .25], ['O', .2777, .1628, .0331]];
const OP = [(x, y, z) => [x, y, z], (x, y, z) => [-x, -y, z + .5], (x, y, z) => [x + .5, .5 - y, -z], (x, y, z) => [.5 - x, y + .5, .5 - z], (x, y, z) => [-x, -y, -z], (x, y, z) => [x, y, .5 - z], (x, y, z) => [.5 - x, y + .5, z], (x, y, z) => [x + .5, .5 - y, z + .5]];
export function olivin(nx, ny, nz) {
  const zelle = []; for (const [n, ...p] of A) for (const o of OP) { const q = o(...p).map(v => ((v % 1) + 1.00001) % 1); if (!zelle.some(a => a[0] === n && [1, 2, 3].every(i => Math.abs(a[i] - q[i - 1]) < .01))) zelle.push([n, ...q]); }
  const l = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) for (const [n, x, y, z] of zelle) l.push([n, (x + i - nx / 2) * Z[0], (y + j - ny / 2) * Z[1], (z + k - nz / 2) * Z[2]]); return { l, zelle };
}
export const bindungen = l => { const b = []; for (let i = 0; i < l.length; i++) if (l[i][0] !== 'O') for (let j = 0; j < l.length; j++) if (l[j][0] === 'O') { const d = Math.hypot(l[i][1] - l[j][1], l[i][2] - l[j][2], l[i][3] - l[j][3]); if (d < (l[i][0] === 'Si' ? 1.75 : 2.3)) b.push([i, j, d]); } return b; };
export const ATOM = { O: ['Sauerstoff', '4 von 7', 45], Mg: ['Magnesium', '2 von 7', 35], Si: ['Silizium', '1 von 7', 20] };
