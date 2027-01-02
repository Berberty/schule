// Rechnung zum Kristallziehen, ohne Grafik (test/rechnung.mjs). Je Zeit erstarrt etwa gleich viel Silizium: Querschnitt mal Tempo bleibt gleich
export const ZIEL = 30, RUHIG = .8;                                             // cm Durchmesser; Tempo in mm je Minute, bei dem es hier genau passt (Größenordnung echter Anlagen)
export const dick = v => ZIEL * Math.sqrt(RUHIG / v);
export const GUT = [28.5, 31.5];
export const SCHEIBEN = (2000 / (.775 + .2)) | 0;                               // Scheiben aus 2 m Kristall bei rund 0,2 mm Verlust je Schnitt
