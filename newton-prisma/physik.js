// Newtons Prismenversuch in Zahlen. Maße aus dem Brief von 1672: Loch ¼ Zoll, brechender Winkel 63°12′, 22 Fuß bis zur Wand, Bild 13¼ Zoll lang und 2⅝ Zoll breit.
const { sin, cos, tan, asin, atan2, sqrt, PI, max, min, abs } = Math, G = PI / 180;
export const LOCH = .00635, KEIL = 63.2 * G, SONNE = 31 / 60 * G, HOEHE = 42 * G, WAND = 6.706;     // Loch in m, brechender Winkel, Durchmesser der Sonne, Sonnenhöhe (Annahme), Abstand der Wand in m
export const ROT = .68, VIOLETT = .41;                              // Enden des sichtbaren Farbbands in µm
// Brechzahl des alten Glases: Mitte aus der gemessenen Ablenkung 44°56′, Spanne aus der gemessenen Länge
export const NM = 1.5453, B_ = .00595, KM = 4.056, n = l => NM + B_ * (1 / (l * l) - KM), farbK = k => 1 / sqrt(k), kVon = l => 1 / (l * l), KR = kVon(ROT), KV = kVon(VIOLETT);
/** Ablenkung des Prismas beim Einfallswinkel e (rad) für die Brechzahl m; dazu, wie stark die Sonnenscheibe in Richtung der Ablenkung gestreckt wird. */
export function prisma(e, m = NM) { const r = asin(sin(e) / m), s = KEIL - r, q = m * sin(s); if (q >= 1) return null; const a = asin(q); return { d: e + a - KEIL, r, s, a, streck: cos(e) * cos(s) / (cos(r) * cos(a)) }; }
export const EMIN = asin(NM * sin(KEIL / 2));                       // Einfall bei kleinster Ablenkung
export const DMIN = 2 * EMIN - KEIL;
/** Farbband hinter dem Prisma: Steigung (rad, nach oben) je Farbe k = 1/λ². */
export const steig = (e, k) => { const p = prisma(e, NM + B_ * (k - KM)); return p ? p.d - HOEHE : null; };
/** Länge und Breite des Bildes im Abstand D (m), Schirm senkrecht zum Strahl. */
export function bild(D, e = EMIN) { const u = prisma(e, NM + B_ * (KR - KM)), o = prisma(e, NM + B_ * (KV - KM)), m = prisma(e).streck; return { l: LOCH + D * (o.d - u.d + SONNE * m), b: LOCH + D * SONNE, u: u.d - HOEHE, o: o.d - HOEHE, m }; }
/** Einfallswinkel, bei dem die Farbe k genau um d abgelenkt wird (flacher Ast: Bild steigt beim Drehen). */
export function einfallFuer(k, d) { let a = EMIN - 14 * G, b = EMIN - .0001, f = e => (prisma(e, NM + B_ * (k - KM))?.d ?? 9) - d; if (f(b) > 0) return b; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; f(m) > 0 ? a = m : b = m; } return (a + b) / 2; }
// Farben: Normalbeobachter in der Näherung von Wyman, Sloan und Shirley (2013), umgerechnet nach linearem sRGB
const g = (x, m, a, b) => Math.exp(-.5 * ((x - m) * (x < m ? a : b)) ** 2);
export function rgb(l) { const x = l * 1000, X = 1.056 * g(x, 599.8, .0264, .0323) + .362 * g(x, 442, .0624, .0374) - .065 * g(x, 501.1, .049, .0382), Y = .821 * g(x, 568.8, .0213, .0247) + .286 * g(x, 530.9, .0613, .0322), Z = 1.217 * g(x, 437, .0845, .0278) + .681 * g(x, 459, .0385, .0725); return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z]; }
/** Stützstellen des Farbbands: k gleichmäßig verteilt, Farben in den Umfang des Bildschirms geholt, Enden für das ans Dunkle gewöhnte Auge angehoben, Summe weiß. */
export const N = 28; export const BAND = (() => {
  const a = Array.from({ length: N }, (_, i) => { const k = KR + (KV - KR) * (i + .5) / N, l = farbK(k), r = rgb(l), m = min(...r, 0), c = r.map(v => max(0, v - m * .30)), y = max(...c, .001), h = Math.pow(y + .01, -.6); return { k, l, c: c.map(v => v * h) }; });
  const s = [0, 1, 2].map(j => a.reduce((q, x) => q + x.c[j], 0)); for (const x of a) x.c = x.c.map((v, j) => v / s[j]); return a;
})();
export const FARBEN = [['Rot', .640], ['Gelb', .578], ['Grün', .530], ['Blau', .470], ['Violett', .425]];     // die fünf Grundfarben, die Newton 1672 nennt; Wellenlängen kannte er nicht
