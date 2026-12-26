// Gemeinsame Maße für Blender (raum/*.py liest diese Datei) und die Seite. Meter, Augpunkt über dem Ursprung,
// x nach rechts (Westen), y nach vorn (Süden), z hoch. Herleitung im README.
export const MASS = {
  "auge": 1.62,
  "raum": { "x0": -3.245, "x1": 1.625, "y0": -0.769, "y1": 9.621, "h": 3.3, "wand": 0.3 },
  "decl": 18.5,
  "M": [-0.71, 3.66, 0.97],
  "D": 4.84, "spiegel": 0.17,
  "F": [-2.3, 8.411, 1.14],
  "skala": 0.80, "skalaLang": 1.0,
  "schiene": { "halb": 2.75, "abstand": 0.5, "oben": 0.93, "breit": 0.06, "dick": 0.028 },
  "kasten": { "r": 0.4, "unten": 0.69, "oben": 0.99 },
  "stab": { "lang": 0.3, "breit": 0.022, "dick": 0.009 },
  "strich": [0.771, -0.769, 1.14],
  "fenster": { "O": [1.05, 7.82], "W": [1.05, 7.81], "S": [-0.78], "N": [-0.81] },
  "vorbau": { "mitte": 4.53, "breit": 2.07, "innen": 2.8, "tief": 1.1 }
};
