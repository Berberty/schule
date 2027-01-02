// Die Regel hinter dem Schloss und naheliegende, aber zu enge Vermutungen. Jede falsche ist eine Teilmenge der echten (sonst stimmt das Bild mit den zwei Kreisen nicht), prüft test/regeln.mjs.
export const ECHT = { name: 'Jede Zahl ist größer als die davor', kurz: 'jede Zahl größer als die davor', gilt: ([a, b, c]) => a < b && b < c };
export const FALSCH = [
  { name: 'Immer 2 mehr', gilt: ([a, b, c]) => b - a === 2 && c - b === 2 },
  { name: 'Gerade Zahlen, die größer werden', gilt: ([a, b, c]) => a < b && b < c && ![a, b, c].some(x => x % 2) },
  { name: 'Immer gleich viel mehr', gilt: ([a, b, c]) => b > a && b - a === c - b },
  { name: 'Die erste Zahl, ihr Doppeltes, ihr Dreifaches', gilt: ([a, b, c]) => a > 0 && b === 2 * a && c === 3 * a }];
export const REGELN = [FALSCH[0], FALSCH[3], ECHT, FALSCH[1], FALSCH[2]];      // Reihenfolge der Knöpfe
export const MEHR = [
  { start: [3, 9, 5], gilt: ([a, b, c]) => b > a && b > c, name: 'Die mittlere Zahl ist die größte.' },
  { start: [10, 20, 30], gilt: ([a, b, c]) => a !== b && b !== c && a !== c, name: 'Alle drei Zahlen sind verschieden.' }];
