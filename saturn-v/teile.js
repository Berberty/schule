// Was in der Rakete steckt: Reihenfolge von unten nach oben, Texte, Maße. Höhen in Metern über der Düsenkante, wie in physik/saturn-v/modell3.py. Belege: README.md
export const FARBE = { kerosin: '#f0902e', sauer: '#3f8cff', wasser: '#c9a8ff' };
const NB = '\u00a0';
// kennung, Name, Farbe des Inhalts, Stufe (0 bis 3), Text
export const TEILE = [
  ['f1', 'Triebwerke F-1', 0, 0, `Fünf Triebwerke, jedes fast sechs Meter hoch. Zusammen verbrennen sie rund 13${NB}Tonnen in jeder Sekunde.`],
  ['schub', 'Schubgerüst', 0, 0, 'Hier drücken die fünf Triebwerke nach oben. Das Gerüst verteilt ihre Kraft auf die Außenwand.'],
  ['kerosin', 'Kerosin', FARBE.kerosin, 0, `Rund 650${NB}Tonnen Kerosin. Etwas Ähnliches tanken Düsenflugzeuge.`],
  ['rohre', 'Sauerstoffrohre', 0, 0, 'Fünf Rohre führen den Sauerstoff mitten durch das Kerosin nach unten. Sie sind isoliert, sonst würde es daran festfrieren.'],
  ['sauer1', 'Sauerstoff', FARBE.sauer, 0, `1500${NB}Tonnen flüssiger Sauerstoff, minus 183${NB}Grad kalt. Ohne ihn brennt nichts, und Luft ansaugen kann die Rakete nicht.`],
  ['helium', 'Heliumflaschen', 0, 0, 'Vier Flaschen voll Helium unter hohem Druck. Das Gas füllt den Kerosintank nach, wenn er leer läuft. Sonst würde er eingedrückt.'],
  ['j2a', 'Triebwerke J-2', 0, 1, 'Zweite Stufe, fünf kleinere Triebwerke. Sie verbrennen Wasserstoff mit Sauerstoff, heraus kommt heißer Wasserdampf.'],
  ['sauer2', 'Sauerstoff', FARBE.sauer, 1, `370${NB}Tonnen Sauerstoff. Er ist schwer und braucht trotzdem nur einen flachen Tank.`],
  ['boden', 'Gemeinsamer Boden', 0, 1, `Eine einzige Wand trennt zwei Tanks. Oben ist es 70${NB}Grad kälter als unten. Das spart über drei Tonnen Gewicht.`],
  ['wasser2', 'Wasserstoff', FARBE.wasser, 1, `Nur 72${NB}Tonnen, aber der größte Tank der Stufe: Flüssiger Wasserstoff ist federleicht. Er ist minus 253${NB}Grad kalt.`],
  ['j2b', 'Triebwerk J-2', 0, 2, 'Dritte Stufe, ein einziges Triebwerk. Es zündet zweimal: erst in die Bahn um die Erde, dann zum Mond.'],
  ['sauer3', 'Sauerstoff', FARBE.sauer, 2, `87${NB}Tonnen Sauerstoff, wieder unten, unter einem gemeinsamen Boden.`],
  ['wasser3', 'Wasserstoff', FARBE.wasser, 2, `20${NB}Tonnen Wasserstoff. Damit fliegt der Rest der Rakete in Richtung Mond.`],
  ['ring', 'Instrumentenring', 0, 2, `Das Gehirn: Computer, Kreisel und Batterien in einem Ring, nur 91${NB}Zentimeter hoch. Er steuert die ganze Rakete.`],
  ['faehre', 'Mondlandefähre', 0, 3, 'Sie reist mit angeklappten Beinen mit. Zwei Menschen landen damit, nur der obere Teil fliegt vom Mond wieder ab.'],
  ['modul', 'Versorgungsmodul', 0, 3, 'Es liefert der Kapsel Strom, Wasser und Sauerstoff. Sein Triebwerk bringt sie vom Mond zurück.'],
  ['kapsel', 'Kommandokapsel', 0, 3, 'Platz für drei Menschen. Von der ganzen Rakete kommt nur dieses Stück zur Erde zurück.'],
  ['turm', 'Rettungsturm', 0, 3, 'Geht beim Start etwas schief, reißt diese kleine Rakete die Kapsel mit den drei Menschen weg.'],
];
export const HUELLEN = {
  h0: ['Erste Stufe', `42${NB}Meter hoch. Sie hebt alles vom Boden und fällt nach gut zweieinhalb Minuten ab.`], h1: ['Zweite Stufe', 'Sie zündet, wenn die erste abgefallen ist, und brennt rund sechs Minuten.'],
  h2: ['Dritte Stufe', 'Sie bringt das Raumschiff in die Bahn um die Erde und dann auf den Weg zum Mond.'], h3: ['Raumschiff', 'Hier oben sitzen die drei Menschen. Alles darunter bringt sie auf den Weg.'],
};
