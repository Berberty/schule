// Zahlen zur Radioaktivität
export const PROBEN = [['Uran', 1], ['Torbernit', 2], ['Pechblende', 4]];      // so stark strahlt es, Uran gleich 1 (Curie, 1898)
export const schwarz = tage => 1 - Math.exp(-tage / 1.6);                      // Schwärzung der Platte, Annahme: nach drei bis vier Tagen kräftig
// Abstand zum Rand der Form (innen positiv), Form passt in -1..1
export const FORMEN = {
  kreuz(x, y) { x = Math.abs(x); y = Math.abs(y); if (y > x) [x, y] = [y, x]; return Math.min((.92 - .26 * (1 - Math.min(1, y / .43)) - x) * .86, (.1 + .36 * x - y) * .94); },
  ring(x, y) { const r = Math.hypot(x, y); return Math.min(.78 - r, r - .4); },
  schluessel(x, y) { const r = Math.hypot(x, y - .58), b = Math.min(.34 - r, r - .17), s = Math.min(.09 - Math.abs(x), y + .92, .36 - y), z = Math.max(Math.min(x, .36 - x, .1 - Math.abs(y + .78)), Math.min(x, .29 - x, .08 - Math.abs(y + .47))); return Math.max(b, s, z); },
};
