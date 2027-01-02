// Die vier eigenen Stillleben (gerechnet in Blender, siehe bilder/szenen.py) und ihre zehn Änderungen. Ausgeliefert wird je Bild die Fassung a und je Änderung nur der Ausschnitt, der sich ändert.
import { BILD } from './pfade.js';                                                // von bau.py geschrieben: Name und Adresse jeder Bilddatei
// flick: Ausschnitt (muss zu bilder/alle.sh passen), ziel: wo ein Tipp gilt, beides in Anteilen von links oben
export const AENDERUNG = [
  { b: 'kueche', v: 'c', flick: [.43, .6, .66, .78], ziel: [.43, .62, .65, .78], satz: 'Zitronen wurden zu Tomaten.' },
  { b: 'werkbank', v: 'b', flick: [.12, .14, .54, .32], ziel: [.11, .14, .54, .3], satz: 'Die Säge war weg.' },
  { b: 'garten', v: 'd', flick: [.83, 0, 1, .41], ziel: [.81, 0, 1, .42], satz: 'Der Fensterladen war erst blau, dann grün.' },
  { b: 'schreibtisch', v: 'c', flick: [0, .38, 1, .88], ziel: [0, .37, 1, .56], satz: 'Die Holzwand wurde niedriger.' },
  { b: 'kueche', v: 'b', flick: [.72, .37, 1, .8], ziel: [.74, .38, .95, .7], satz: 'Das große Holzbrett war weg.' },
  { b: 'werkbank', v: 'c', flick: [.55, .53, .95, .83], ziel: [.6, .53, .93, .76], satz: 'Der Kasten war erst rot, dann blau.' },
  { b: 'garten', v: 'b', flick: [.59, .08, .89, .4], ziel: [.59, .08, .8, .33], satz: 'Das Vogelhaus war weg.' },
  { b: 'garten', v: 'c', flick: [0, .33, .58, .85], ziel: [0, .34, .36, .78], satz: 'Im Topf stand eine andere Pflanze.' },
  { b: 'schreibtisch', v: 'b', flick: [.56, .51, .73, .79], ziel: [.51, .5, .82, .76], satz: 'Vier Bücher fehlten.' },
  { b: 'schreibtisch', v: 'd', flick: [.14, .07, .5, .36], ziel: [.13, .05, .52, .39], satz: 'Das Gemälde war ein anderes.' }];
const G = 1080, roh = new Map(), fertig = new Map(), leinwand = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const hole = n => { if (!roh.has(n)) roh.set(n, new Promise((ja, nein) => { const i = new Image(); i.onload = () => ja(i); i.onerror = () => { roh.delete(n); nein(new Error('Bild fehlt: ' + n)); }; i.src = BILD[n]; })); return roh.get(n); };
// Ausschnitt mit weichem Rand, damit keine Naht zu sehen ist. Am Bildrand bleibt er hart
function weich(bild, [x0, y0, x1, y1]) {
  const w = bild.naturalWidth, h = bild.naturalHeight, cv = leinwand(w, h), c = cv.getContext('2d'), r = 30; c.drawImage(bild, 0, 0, w, h); c.globalCompositeOperation = 'destination-in';
  for (const [l, hoch, a, b] of [[w, false, x0 > 0, x1 < 1], [h, true, y0 > 0, y1 < 1]]) { const g = c.createLinearGradient(0, 0, hoch ? 0 : l, hoch ? l : 0); g.addColorStop(0, a ? 'transparent' : '#000'); g.addColorStop(r / l, '#000'); g.addColorStop(1 - r / l, '#000'); g.addColorStop(1, b ? 'transparent' : '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); } return cv;
}
// Paar [a, b] als fertige Flächen oder null, solange noch geladen wird. Höchstens drei Paare bleiben im Speicher
export function paar(i) {
  const q = AENDERUNG[i], da = fertig.get(i); if (da) { if (da.length) { fertig.delete(i); fertig.set(i, da); } return da.length ? da : null; } fertig.set(i, []);
  Promise.all([hole(q.b), hole(`${q.b}-${q.v}`)]).then(([a, f]) => { const A = leinwand(G), B = leinwand(G); A.getContext('2d').drawImage(a, 0, 0, G, G); const c = B.getContext('2d'); c.drawImage(a, 0, 0, G, G); c.drawImage(weich(f, q.flick), Math.floor(q.flick[0] * G + .001), G - Math.floor((1 - q.flick[1]) * G + .001));      // so rundet Blender, geprüft mit bilder/naht.py
    fertig.set(i, [A, B]); const voll = [...fertig].filter(([, v]) => v.length); if (voll.length > 3) fertig.delete(voll[0][0]); }).catch(() => { setTimeout(() => fertig.delete(i), 1500); }); return null;
}
export const vorrat = i => { const q = AENDERUNG[i]; if (q) { hole(q.b).catch(() => { }); hole(`${q.b}-${q.v}`).catch(() => { }); } };
// Bewegungsmelder: helle Karte aus dem Unterschied zweier Flächen (oder einer Fläche und dem Grau des Lidschlags)
const MK = 540; export const GRAU = [112, 109, 105]; let melderFuer = -1, melderKarten = null;
export function melder(i) {
  if (melderFuer === i) return melderKarten; const p = paar(i); if (!p) return null; const lies = b => { const c = leinwand(MK).getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; c.drawImage(b, 0, 0, MK, MK); return c.getImageData(0, 0, MK, MK).data; }, [a, b] = p.map(lies);
  const karte = (u, v) => { const cv = leinwand(MK), c = cv.getContext('2d'), d = c.createImageData(MK, MK), o = d.data; for (let k = 0; k < o.length; k += 4) { const q = Math.max(Math.abs(u[k] - (v ? v[k] : GRAU[0])), Math.abs(u[k + 1] - (v ? v[k + 1] : GRAU[1])), Math.abs(u[k + 2] - (v ? v[k + 2] : GRAU[2]))) / 255; o[k] = 255; o[k + 1] = 228; o[k + 2] = 150; o[k + 3] = 255 * Math.min(1, Math.max(0, q - .05) * 2.3); } c.putImageData(d, 0, 0); return cv; };
  melderKarten = { ab: karte(a, b), a: karte(a), b: karte(b) }; melderFuer = i; return melderKarten;
}
