// Nur Rechnung, ohne Bild: Jede Erbse trägt zwei Anlagen für die Farbe, 1 = gelb, 0 = grün. Gelb setzt sich durch. Der Zufall wählt aus jedem Elternteil eine davon.
export const gelb = e => e[0] + e[1] > 0, rein = e => e[0] === e[1];
export const kind = (a, b = a, z = Math.random) => [a[z() < .5 ? 0 : 1], b[z() < .5 ? 0 : 1]];
export const huelse = (a, b = a, z = Math.random) => Array.from({ length: 6 + Math.floor(z() * 4) }, () => kind(a, b, z));       // Mendel, S. 13: gut ausgebildete Hülsen mit durchschnittlich 6 bis 9 Samen
export const zaehle = L => { const g = L.filter(gelb).length; return { g, r: L.length - g }; };
// Ernte einer ganzen Pflanze. Mendels 258 Pflanzen gaben 8023 Samen, im Schnitt 31.
export function pflanze(a, z = Math.random) { const n = Math.max(8, Math.round(31.1 + 9 * (z() + z() + z() + z() - 2) * 1.7)); return Array.from({ length: n }, () => kind(a, a, z)); }
export const MENDEL = { pflanzen: 258, gelb: 6022, gruen: 2001, geprueft: 519, gemischt: 353, rein: 166 };
