// Maße in Metern. Vorbild ist das Vorführgerät, das der Mechaniker Newman für Faraday baute (Quarterly Journal of Science 12, Januar 1822). Belegt sind: Brett rund 8 × 15 cm, Messingsäule rund 15 cm hoch, Trog mit zehn Plattenpaaren.
// Die Form der Gläser und Magnete beschreibt Faraday, ihre Maße sind hier geschätzt. Messingsäule und Batterie sind hier durch Stahl und ein Netzgerät ersetzt.
export const MASS = {
  einheit: .015,                                   // eine Einheit im 3D-Bild
  draht: { r: .0005, kreis: .0185, hoehe: .050, tief: .004 },                  // Kupferdraht: Dicke, Radius der Kreisbahn, Höhe des Gelenks über dem Quecksilber, Eintauchtiefe
  magnet: { r: .0033, l: .039, ueber: .017 },      // Stabmagnet: ragt so weit aus dem Quecksilber
  schwimmer: { r: .0033, l: .052, kreis: .0185, ueber: .017 },                  // zweiter Becher: der Magnet schwimmt, unten angebunden
  strom: { max: 20, anfang: 4 },                   // Ampere
};
