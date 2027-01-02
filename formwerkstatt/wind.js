// Wie stark bremst der Wind? Ausgleichsrechnung durch 20 Formen, die werkzeug/stroemung.c durchströmt hat (Zahlen: README.md). Anteil gegenüber der alten Form des gläsernen Autos, je cm (Stromlinie und Windkanal je %), links für kleinere, rechts für größere Werte
const JE = { strom: [-.00053, -.00055], wind: [-.00057, -.00062], haube: [.00041, .00117], front: [.00020, -.00017], dach: [.00736, .00949], kabine: [.00003, 0], heck: [-.00084, -.00047], flossen: [.00115, .00143], breite: [.00407, .00729], tief: [.00881, .00950] };      // gerechnet mit werkzeug/wind.py
const anteil = (n, v) => v * JE[n][v > 0 ? 1 : 0];
export const widerstand = () => null; export const altW = c => 1 + Object.keys(JE).reduce((s, n) => s + anteil(n, c[n] || 0), 0);
// Was macht wie viel aus? [Regler, Anteil, Änderung], das Hilfreichste zuerst
export const gruende = (c, von) => Object.keys(JE).filter(n => c[n] !== von[n]).map(n => [n, anteil(n, c[n]) - anteil(n, von[n]), c[n] - von[n]]).sort((a, b) => a[1] - b[1]);
// Je Regler ein Satzteil: kleiner, größer
export const WARUM = {
  strom: ['die kantigere Form.', 'die glattere Form, die Luft bleibt länger am Blech.'], wind: ['Lampen, Spiegel und Kanten, die im Wind stehen.', 'die geglätteten Lampen und Kanten.'],
  haube: ['die kürzere Haube.', 'die längere Haube.'], front: ['die flachere Nase.', 'die spitzere Nase, sie teilt die Luft früher.'], dach: ['das flachere Dach, weniger Fläche steht im Wind.', 'das höhere Dach, mehr Fläche steht im Wind.'],
  kabine: ['das kürzere Dach.', 'das längere Dach.'], heck: ['das kürzere Heck.', 'das längere Heck, die Luft schließt sich ruhiger.'], flossen: ['die kleineren Flossen.', 'die größeren Flossen.'],
  breite: ['das schmalere Auto, weniger Fläche steht im Wind.', 'das breitere Auto, mehr Fläche steht im Wind.'], tief: ['das tiefere Fahrwerk, weniger Luft gerät unter das Auto.', 'das höhere Fahrwerk, mehr Luft gerät unter das Auto.'] };
