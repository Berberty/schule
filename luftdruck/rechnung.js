// Nur Rechnung: Gewicht der Luft, Quecksilbersäule, Berg, Halbkugeln
export const LUFT = 1.2, VOL = 10, P0 = 101325, HG = 76, D = .42, A = Math.PI * D * D / 4, GE = 9.81, LAST = 1000;
export const gramm = leer => LUFT * VOL * leer;                                 // g, die fehlen, wenn der Anteil „leer“ abgepumpt ist
export const haelt = leer => P0 * leer * A / GE;                                // kg, die an den Halbkugeln hängen können
export const TAL = 71.2, GIPFEL = 62.7, AUFSTIEG = 975;                         // cm und m: Périers Messung 1648
export const berg = h => TAL * Math.exp(-h / AUFSTIEG * Math.log(TAL / GIPFEL));
// Säule nach dem Öffnen: fällt und pendelt sich ein (cm)
export const saeule = t => HG + (100 - HG) * Math.exp(-t * .95) * (Math.cos(t * 3.1) + .31 * Math.sin(t * 3.1));
