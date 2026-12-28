// Maße in Metern nach Faradays Angaben: Spule 6½ Zoll lang, Magnet 8½ Zoll lang und ¾ Zoll dick, Eisenring 6 Zoll außen und ⅞ Zoll dick
export const MASS = {
  spule: { l: .165, ri: .0106, ra: .0190 },
  magnet: { l: .216, r: .00953, aussen: .215, ende: .232 },              // aussen: Ruhelage neben der Spule (Mitte zu Mitte), ende: weiter reicht die Schiene nicht
  ring: { R: .065, r: .011, w: .0185 },
};
