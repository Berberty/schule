// Nur Rechnung, ohne Grafik. Energien in Elektronenvolt.
export const LUECKE = 1.12;                                                     // so viel braucht Silizium, um ein Elektron zu lösen
export const LICHT = { infrarot: { nm: 1400, farbe: '#d2405e', lang: 1.5 }, rot: { nm: 650, farbe: '#ff4b38', lang: .8 }, blau: { nm: 450, farbe: '#5b8dff', lang: .5 }, gelb: { nm: 580, farbe: '#ffd45e', lang: .68 } };
export const energie = nm => 1239.842 / nm;                                     // Energie eines Lichtteilchens
export const vielfach = art => energie(LICHT[art].nm) / LUECKE;                 // wie oft die nötige Energie darin steckt
export const loest = art => vielfach(art) >= 1;
export const rest = art => loest(art) ? 1 - 1 / vielfach(art) : 0;              // Anteil, der zu Wärme wird
// Aufteilung der Sonnenenergie in Hundertsteln, gerechnet mit test/grenze.py aus dem Normspektrum ASTM G173 (AM1,5 global), Zelle 25 °C, nur unvermeidliche Verluste
export const SAEULEN = ['Strom', 'Wärme', 'Restverlust', 'zu schwach'];
export const EINFACH = [33, 32, 16, 19], TANDEM = [45, 19, 17, 19];             // eine Schicht 1,12 eV; zwei Schichten 1,73 und 1,12 eV
