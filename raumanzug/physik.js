// Raumanzug: Luftdruck und Beweglichkeit, Körperwärme und Kühlwasser
const { min, max, abs } = Math;
export const DRUCK = [.24, .36];                       // bar, reiner Sauerstoff: hier kann man greifen und atmen. Darunter fehlt Sauerstoff (Wasserdampf und Kohlendioxid in der Lunge nehmen rund 0,12 bar weg)
// Wie weit die Hand sich schließt (0 offen, 1 fest). Annahme: Der Widerstand wächst mit dem Druck, ab 0,34 bar fehlt Kraft
export const griff = p => min(1, (.36 / max(.05, p)) ** 1.55);
export const prall = p => max(0, min(1, (p - .05) / .6));       // wie prall der Stoff steht
// Körper: Wärme in Watt beim Stehen und beim Schleppen, Kühlung bis 600 Watt. Abweichung von 37 Grad als ruhiger Endwert, nicht als Zeitverlauf
export const WATT = [150, 400], KUEHL = 600, koerper = (watt, hahn) => 37 + max(-2.4, min(2.4, (watt - KUEHL * hahn) / 110)), gut = t => abs(t - 37) < .45;
export const SCHICHT = [
  ['Außenstoff', 'Der Außenstoff ist reißfest und hitzefest. Er hält Sonne, scharfe Steine und Mondstaub ab.'],
  ['Silberfolien', 'Viele dünne Folien werfen Wärme zurück wie Spiegel. So bleibt Hitze draußen und Kälte auch.'],
  ['Haltehülle', 'Diese Hülle dehnt sich nicht. Ohne sie würde der Anzug aufgehen wie ein Luftballon.'],
  ['Druckhülle', 'Diese Gummihaut ist luftdicht. Sie hält den Sauerstoff am Körper fest.'],
  ['Kühlwäsche', 'Unterwäsche mit Wasserschläuchen! Wozu muss man auf dem Mond kühlen? Das siehst du gleich.']];
// Das Korn: 0,3 mm, Gestein (2,7 g/cm³), 15 km/s (übliche Geschwindigkeit von Meteoroiden am Mond 13 bis 20 km/s)
export const KORN = { masse: 2700 * Math.PI / 6 * 2.7e-11, v: 15000 }, energie = (m, v) => m * v * v / 2;
