// Der Chip Impuls für Impuls (Schritt 7): genaue Rechnung für zwei künstliche Atome (Quantenbits), ohne Fehler. Zustand: vier komplexe Wellenstärken [re, im], Index = Atom 1 mal 2 plus Atom 2.
// Impulse: halb = Anregungsimpuls (Drehung um 90 Grad, vor oder zurück), koppel = Verschränkungsimpuls (dreht die Welle ziel um eine halbe Schwingung zurück), mess = Auslesen. Aufbau wie im Versuch von 2009; Drehung 00 mit Anregung vorwärts ergäbe am Schluss dasselbe wie 11 mit Anregung rückwärts. 
import { NAMEN } from './logik.js';
const { PI, cos, sin, min, max, abs, round } = Math, NB = '\u00a0';
const mal = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], dreher = w => [cos(w), sin(w)];
function wirke(z, s, k) {                                                        // k von 0 bis 1: wie weit der Impuls schon gelaufen ist
  let o = z.map(a => [...a]);
  if (s.art === 'halb') for (const m of s.bits || [1, 2]) { const w = s.w * k / 2, c = cos(w), si = sin(w), n = o.map(a => [...a]); for (let i = 0; i < 4; i++) if (!(i & m)) { const j = i | m, a = o[i], b = o[j]; n[i] = [c * a[0] - si * b[0], c * a[1] - si * b[1]]; n[j] = [si * a[0] + c * b[0], si * a[1] + c * b[1]]; } o = n; }
  if (s.art === 'koppel') o[s.ziel] = mal(o[s.ziel], dreher(-PI * k));
  return o;
}
export const ANFANG = 'Jetzt der ganze Ablauf auf dem Chip. Beide Atome ruhen, es gibt nur die Welle 00. Die blassen Linien sind die Wege, die gleich entstehen.';
export function folge(t) {
  const n = NAMEN[t];
  return [
    { art: 'halb', w: PI / 2, dauer: 4.5, name: 'Anregungsimpuls', knopf: 'Anregungsimpuls', text: 'Er trifft beide Atome, hier nacheinander gezeichnet. Aus einer Welle werden vier. Alle vier Zustände bestehen gleichzeitig: Überlagerung.' },
    { art: 'koppel', ziel: t, name: 'Verschränkungsimpuls', knopf: 'Verschränkungsimpuls', text: `Ein Magnetpuls lässt beide Atome einander spüren. Zum Nachrechnen hat dieser kleine Chip zu wenig Atome. Darum stellt ihn ein Mensch gleich auf ${n} ein.` },
    { art: 'halb', w: PI / 2, dauer: 7, name: 'Anregungsimpuls', knopf: 'Noch ein Anregungsimpuls', text: 'Wie beim einzelnen Atom: Jede Welle teilt sich, Hälften treffen sich, löschen sich aus oder verstärken sich. Am Ende sind alle vier wieder gleich stark.' },
    { art: 'koppel', ziel: 3, name: 'Verschränkungsimpuls', knopf: 'Verschränkungsimpuls', text: 'Diesmal dreht er die Welle 11 um. Ohne ihn würde der nächste Impuls den vorigen nur rückgängig machen.' },
    { art: 'halb', w: -PI / 2, dauer: 7, name: 'Anregungsimpuls', knopf: 'Letzter Anregungsimpuls', text: `Er läuft rückwärts, jetzt dreht der Weg von 0 nach 1 um. Die falschen Wellen löschen sich aus, übrig bleibt nur ${n}.` },
    { art: 'mess', name: 'Messimpuls', knopf: 'Messen', text: `Gemessen: ${n}<sub>2</sub>, das ist die ${t}. Sechs Impulse, und die Lösung steht da.` }];
}
export const dauer = s => s.dauer || { koppel: 3, mess: 1.6 }[s.art];            // Sekunden, die ein Puls im Bild läuft
// Zustand nach n Schritten, der letzte davon erst zum Anteil k gelaufen
export function stand(t, n, k = 1) { const F = folge(t); let z = [[1, 0], [0, 0], [0, 0], [0, 0]]; for (let i = 0; i < n; i++) z = wirke(z, F[i], i === n - 1 ? k : 1); return z; }

// Ein Anregungsimpuls wirkt auf beide Atome zugleich. Gezeichnet wird er nacheinander, erst Atom 2, dann Atom 1; das Ergebnis ist dasselbe. teile[x]: was aus Zustand x selbst und aus dem Partner in x ankommt
export function abschnitte(s, z) {
  return (s.art === 'halb' ? [1, 2] : [0]).map(m => { const p = m ? { ...s, bits: [m] } : s, vor = z, allein = vor.map((v, y) => wirke(vor.map((_, i) => [i === y ? v : 0, 0]), p, 1).map(a => a[0])); z = wirke(vor.map(v => [v, 0]), p, 1).map(a => a[0]); return { m, vor, nach: z, teile: z.map((_, x) => m ? [allein[x][x], allein[x ^ m][x]] : [allein[x][x]]) }; });
}

const INK = '#f4f7ff', LEISE = '#c9d5f7', BLAU = '#5cc8ff', GUT = '#7ff0a8', FELD = '#101d3c', RAND = '#3b5796', VIOLETT = '#e9b8ff', GELB = '#ffc52e', HELL = '#dfe8ff';
const schrift = (g, t, x, y, px, f = INK, dick = 600, wo = 'center') => { g.font = `${dick} ${px}px "Barlow Condensed",sans-serif`; g.textAlign = wo; g.textBaseline = 'middle'; g.fillStyle = f; g.fillText(t, x, y); };
function feld(g, x, y, b, h) { const v = g.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, '#13234a'); v.addColorStop(1, '#0a1430'); g.fillStyle = v; g.strokeStyle = RAND; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x, y, b, h, 14); g.fill(); g.stroke(); }
// Weg einer Hälfte von (x1, y1) nach (x2, y2). plus: kommt als Berg (blau) oder Tal (violett) los, um: dreht unterwegs um, dort steht ein Doppelpfeil
function weg(g, x1, y1, x2, y2, da, plus, um) {
  const t = .27, xm = x1 + (x2 - x1) * t, ym = y1 + (y2 - y1) * t, teil = (a, b, c, d, f) => { g.strokeStyle = f; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }; g.lineWidth = da ? 3 : 1.5;
  if (!da) return teil(x1, y1, x2, y2, '#2b4174'); const f = plus ? BLAU : VIOLETT, f2 = plus === um ? VIOLETT : BLAU; teil(x1, y1, xm, ym, f); teil(xm, ym, x2, y2, f2); if (um) wende(g, xm, ym);
}
function wende(g, x, y) { g.fillStyle = GELB; g.beginPath(); g.arc(x, y, 7.5, 0, 7); g.fill(); g.fillStyle = '#101d3c'; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x - 3.4, y + d * 1.2); g.lineTo(x + 3.4, y + d * 1.2); g.lineTo(x, y + d * 5.6); g.fill(); } }
// Davor: ein einziges Quantenbit als aufgeklapptes Interferometer. Zwei Wege (Welle 0 oben, Welle 1 unten), jeder Anregungsimpuls ist ein Strahlteiler: Er teilt jede Welle in zwei Hälften, nur der Weg von 1 nach 0 dreht um.
// Schritt 0: nur Welle 0, 1: nach einem Impuls, 2: nach zweien.
// Malnehmen einer Zahl aus zwei Bits (a vorn, b hinten) mit sich selbst: drei Regeln, jede kippt eine Stelle des Ergebnisses, wenn ihre Bedingung stimmt
export const VIER = q => q.toString(2).padStart(4, '0');
export const REGELN = [{ wort: 'hinten 1: Einer kippen', wenn: (a, b) => b, stelle: 0 }, { wort: 'vorn 1, hinten 0: Vierer kippen', wenn: (a, b) => a && !b, stelle: 2 }, { wort: 'vorn 1, hinten 1: Achter kippen', wenn: (a, b) => a && b, stelle: 3 }];
export const quadrat = (n, bis = 3) => REGELN.slice(0, bis).reduce((q, r) => r.wenn(n >> 1, n & 1) ? q ^ 1 << r.stelle : q, 0);
export const VOR = [
  { knopf: 'Und die Wellen?', bild: 'atome', text: 'Auf dem Chip sitzen zwei künstliche Atome. Jedes kann ruhen (0) oder angeregt sein (1). Das ergibt vier Zustände.' },
  { knopf: 'Wie entstehen vier Wellen?', bild: 'wellen', text: 'Jeder Zustand hat eine Welle. Je höher sie ist, desto eher misst man ihn. Am Anfang gibt es nur die Welle 00.' },
  { knopf: 'Anregungsimpuls', s: 0, text: 'Zuerst ein Atom allein. Es hat zwei Wellen, eine für 0 und eine für 1. Am Anfang gibt es nur die Welle 0.' },
  { knopf: 'Noch ein Anregungsimpuls', s: 1, dauer: 2.5, text: 'Der Anregungsimpuls wirkt wie der Strahlteiler im Interferometer: Eine Hälfte der Welle bleibt bei 0, die andere geht zu 1.' },
  { knopf: 'Und bei zwei Atomen?', s: 2, dauer: 2.5, text: 'Der zweite teilt beide Wellen. Der Weg von 1 nach 0 dreht um, wie bei der Spiegelung am dichteren Stoff. Oben löscht es sich aus, unten verstärkt es sich.' },
  { knopf: 'Wie geht das Umdrehen?', bild: 'koppeln', dauer: 3.1, text: 'Der Verschränkungsimpuls ist ein Magnetpuls. Angeregte Atome stören dabei einander. Dazu braucht es zwei, also trifft es nur 11: Diese Welle wird umgedreht.' },
  { knopf: 'Und unsere Aufgabe?', bild: 'takt', dauer: 7, text: 'Solange der Magnetpuls an ist, schwingt die Welle 11 etwas langsamer. Man schaltet ihn ab, wenn sie genau eine halbe Schwingung nachhinkt. Aus ½ ist −½ geworden.' },
  { knopf: 'Rechnen lassen', bild: 'gegeben', text: 'Das hat man schon: Die Zahlen 0 bis 3 stecken durch die Überlagerung alle als Wellen im System. Dazu kommt eine Bedingung.' },
  { knopf: 'Woher weiß er, welche?', bild: 'aufgabe', dauer: 5, text: t => `Eingegeben wird nur die Aufgabe, nicht die Lösung. Dieselbe Rechnung läuft in allen vier Wellen. Wo ${t * t} herauskommt, dreht die Welle um.` },
  { knopf: 'Damit malnehmen', bild: 'baustein', dauer: 7, text: 'Ein Atom kippt nur bei genau passender Frequenz. Ist der Nachbar A angeregt, verschiebt sie sich. So wirkt ein Impuls auf B nur, wenn A angeregt ist.' },
  { knopf: 'Jetzt die Aufgabe', bild: 'malnehmen', dauer: 11, text: 'Vier weitere Atome nehmen das Ergebnis auf. Drei Regeln mit Bedingung genügen zum Malnehmen. Sie sind immer gleich, egal wie die Aufgabe lautet.' },
  { knopf: 'Jetzt schon messen?', bild: 'marke', dauer: 5.5, text: t => `Erst jetzt kommt die Aufgabe dazu: Drehe um, wo ${VIER(t * t)} steht, das ist die ${t * t}. Welche Zahl dazu gehört, hat niemand eingegeben. Das ergibt sich beim Rechnen.` },
  { knopf: 'Trotzdem messen', bild: 'hoehe', dauer: 5, text: 'Beim Messen zählt nur die Höhe mal sich selbst. Dabei verschwindet das Minus, −½ mal −½ ist auch ¼. Die Lösung ist markiert, aber nicht zu sehen.' },
  { knopf: 'Was hilft das Umdrehen?', bild: 'messen', dauer: 7, text: 'Die Lösung steckt schon in den Wellen. Aber alle sind gleich hoch, darum kommt bei jedem Versuch eine zufällige Zahl heraus.' },
  { knopf: 'Und bei allen vieren?', bild: 'vergleich', text: 'Allein merkt man das Umdrehen nicht, die Welle ist gleich hoch. Erst wenn Wellen zusammentreffen, zählt es.' },
  { knopf: 'Und der ganze Plan?', bild: 'loesen', dauer: 4.5, text: t => `Interferenz macht die Lösung lesbar: Die drei falschen Wellen löschen sich aus, die ${t} wird groß. Erst jetzt lohnt sich das Messen.` },
  { knopf: 'Jetzt auf dem Chip', bild: 'plan', text: 'Das ist der ganze Plan: aufteilen, die richtige Welle umdrehen, wieder zusammenführen.' }];
let LOS = []; export function lose() { LOS = Array.from({ length: 8 }, () => Math.floor(Math.random() * 4)); } lose();      // acht zu frühe Messungen: Alle vier Wellen sind gleich hoch, also entscheidet der Zufall
const ZUSTAND = ['beide ruhen', 'nur Atom 2 angeregt', 'nur Atom 1 angeregt', 'beide angeregt'];
const ROT = '#ff8d7a', W2 = Math.SQRT1_2;
export function einbild(g, w, h, s, zeit, uhr) {
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 400), y0 = (h - hh) / 2, k = s ? min(1, max(0, zeit / 2.4)) : 1, ya = [y0 + 30 + (hh - 30) * .3, y0 + 30 + (hh - 30) * .7], hub = min((hh - 30) * .11, 34), lam = max(26, b * .085), xa = x0 + 40, xe = x0 + b - 12, cw = min(40, b * .075), S = [x0 + b * .3, x0 + b * .6], mix = b * .15; g.lineJoin = g.lineCap = 'round';
  feld(g, x0, y0, b, hh); schrift(g, 'Ein Atom allein, wie im Interferometer', x0 + 14, y0 + 16, 17, LEISE, 600, 'left');
  const welle = (x1, x2, y, am, f, dreh) => { if (x2 <= x1 || am < .01) return; g.beginPath(); for (let x = x1; x <= x2; x += 1.5) g.lineTo(x, y - am * hub * sin((x - xa) / lam * 2 * PI - uhr * 3 + (dreh ? PI : 0))); g.strokeStyle = f; g.save(); g.lineWidth = 8; g.globalAlpha *= .18; g.stroke(); g.restore(); g.lineWidth = 3; g.stroke(); };
  const teiler = (x, an, aktiv) => {                                             // Strahlteiler: gerade Wege bleiben, schräge wechseln. an: 0 bis 1 eingeblendet
    g.save(); g.globalAlpha = an; for (const [von, zu] of [[0, 0], [1, 1], [0, 1], [1, 0]]) weg(g, x - cw, ya[von], x + cw, ya[zu], aktiv[von], true, von === 1 && zu === 0);
    g.fillStyle = 'rgba(160,205,255,.2)'; g.strokeStyle = HELL; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - 5, ya[0] - hub - 4, 10, ya[1] - ya[0] + 2 * hub + 8, 4); g.fill(); g.stroke(); schrift(g, 'Anregungsimpuls', x, ya[0] - hub - 16, min(15, b * .041), HELL, 600);
    if (aktiv[1]) { schrift(g, 'dreht um', x + 6, ya[1] + hub + 17, 15, GELB, 700); wende(g, x - 30, ya[1] + hub + 16); }; g.restore(); };
  const zahl = (i, a, an, wort) => { g.save(); g.globalAlpha = an; const gut = a > .9, weg = a < .01; schrift(g, (wort ? (weg ? 'löschen sich aus: ' : 'verstärken sich: ') : '') + round(a * a * 100) + NB + '%', xe - 2, wort ? (i ? ya[1] + hub + 38 : ya[0] - hub - 38) : i ? ya[1] + hub + 17 : ya[0] - hub - 16, wort ? 15 : 18, wort ? (weg ? ROT : GUT) : gut ? GUT : LEISE, 700, 'right'); g.restore(); };
  ya.forEach((y, i) => { schrift(g, '' + i, x0 + 20, y, 28, INK, 700); g.strokeStyle = '#2b4174'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, y); g.lineTo(xe, y); g.stroke(); });
  if (!s) { welle(xa, xe, ya[0], 1, BLAU); zahl(0, 1, 1); zahl(1, 0, 1); return; }
  const k1 = s === 1 ? k : 1, bis1 = S[0] + cw + (xe - S[0] - cw) * min(1, max(0, k1 * 1.5 - .25));      // erster Strahlteiler
  welle(xa, S[0] - cw, ya[0], 1, BLAU); teiler(S[0], 1, [min(1, k1 * 4) > .5, false]);
  for (const y of ya) welle(S[0] + cw, min(bis1, s === 2 ? S[1] - cw : xe), y, W2, BLAU);
  if (s === 1) { const an = min(1, max(0, (k - .7) / .25)); zahl(0, W2, an); zahl(1, W2, an); return; }
  const m1 = S[1] + cw, m2 = m1 + mix, bis2 = m1 + (xe - m1) * min(1, max(0, k * 1.5 - .25)); teiler(S[1], min(1, k * 4), [k > .12, k > .12]);
  welle(m1, min(bis2, m2), ya[0], .5, BLAU); welle(m1, min(bis2, m2), ya[0], .5, VIOLETT, true); g.save(); g.translate(0, -3); welle(m1, min(bis2, m2), ya[1], .5, BLAU); g.restore(); g.save(); g.translate(0, 3); welle(m1, min(bis2, m2), ya[1], .5, BLAU); g.restore();
  welle(m2, bis2, ya[1], 1, GUT); const an = min(1, max(0, (k - .75) / .2)); zahl(0, 0, an, true); zahl(1, 1, an, true);
}

// Schema der Atome: leerer Kreis ruht, orange gefüllt ist angeregt
const AN = '#ff9d5c';
function atom(g, x, y, r, an) { g.save(); g.fillStyle = an ? AN : '#1b2d5c'; g.strokeStyle = an ? '#ffd0a8' : '#8fa3dc'; g.lineWidth = r > 10 ? 2 : 1.5; if (an) { g.shadowColor = AN; g.shadowBlur = r * .8; } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.shadowBlur = 0; g.stroke(); g.restore(); }
// Zwei Atome: vier Bahnen, eine je Zustand, gezeichnet wie beim einzelnen Atom. s: Impuls, z: Wellenstärken davor, k: Fortschritt, tr: richtiger Zustand oder -1, schritt: begonnene Impulse, -1 ohne, F: alle Impulse für die Leiste darunter
// Treffen sich zwei Hälften, sieht man erst beide, dann ihre Summe. Ausgelöschte Hälften bleiben blass stehen.
export function wegebild(g, w, h, { s, z, k, tr, uhr, schritt, F }) {
  const erst = schritt >= 0 && schritt < 2, A = abschnitte(s, z), n = A.length, b = min(w - 20, 600), x0 = (w - b) / 2, ganz = min(h - 4, schritt < 0 ? 480 : 600), y0 = (h - ganz) / 2, unten = schritt < 0 ? 0 : max(88, min(140, ganz * .27)), hh = ganz - (unten && unten + 6), kopf = 52, yk = y0 + 41, rh = (hh - kopf - 4) / 4, hub = min(rh / 2 - 5, 34), ya = [0, 1, 2, 3].map(i => y0 + kopf + (i + .5) * rh), xa = x0 + 56, xe = x0 + b - 54, L = xe - xa, lam = max(22, b * .07), mess = s.art === 'mess' ? min(1, k * 1.4) : 0; g.lineJoin = g.lineCap = 'round';
  const X = n > 1 ? [0, .14, .39, .56, .81, 1] : [0, .5, .5, 1], x = X.map(v => xa + v * L), klein = min(17, max(14, b * .043)), t = q => min(1, max(0, q));
  feld(g, x0, y0, b, hh);
  { const f = s.art === 'mess' ? GUT : s.art === 'koppel' ? VIOLETT : '#ffb27a', dabei = schritt ? s.name : 'Alles ruht'; schrift(g, dabei, x0 + 14, y0 + 17, 19, schritt ? f : LEISE, 700, 'left'); }
  if (tr >= 0) { g.strokeStyle = GUT; g.fillStyle = `rgba(127,240,168,${.05 + .25 * mess})`; g.beginPath(); g.roundRect(x0 + 5, ya[tr] - rh / 2 + 2, b - 10, rh - 4, 9); g.fill(); g.globalAlpha = .5 + .5 * mess; g.stroke(); g.globalAlpha = 1; }
  const welle = (x1, x2, i, a, an, f, dy = 0, strich) => { if (x2 <= x1 || abs(a) < .01 || an < .01) return; g.save(); g.globalAlpha = an; g.strokeStyle = f || (a < 0 ? VIOLETT : BLAU); g.beginPath(); for (let q = x1; q <= x2; q += 1.5) g.lineTo(q, ya[i] + dy - a * hub * sin((q - xa) / lam * 2 * PI - uhr * 3)); if (strich) { g.setLineDash([3, 6]); g.lineWidth = 2; g.stroke(); } else { g.lineWidth = 3; g.stroke(); g.globalAlpha = an * .18; g.lineWidth = 9; g.stroke(); } g.restore(); };
  const farbe = a => abs(a) > .95 && !erst ? GUT : null, bahn = (x1, x2, i) => { g.strokeStyle = '#2b4174'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x1, ya[i]); g.lineTo(x2, ya[i]); g.stroke(); };
  for (let i = 0; i < 4; i++) { for (let e = 0; e < X.length; e += 2) bahn(x[e], x[e + 1], i); welle(x[0], x[1], i, z[i], 1, erst ? BLAU : farbe(z[i])); }
  let dreht = false;
  A.forEach(({ m, vor, nach, teile }, e) => {
    const x1 = x[2 * e + 1], x2 = x[2 * e + 2], x3 = x[2 * e + 3], xm = (x1 + x2) / 2, u = t(k * n - e), an = u > 0, weit = m ? t(u / .4) : 1, ein = m ? t((u - .36) / .16) : t((u - .3) / .55), summe = t((u - .74) / .16);
    const wege = (nur, voll) => { for (let i = 0; i < 4; i++) for (const zu of [i, i ^ m]) if (!voll || nur(i)) weg(g, x1, ya[i], x2, ya[zu], voll, vor[i] >= 0, zu !== i && (s.w > 0 ? !!(i & m) : !(i & m))); };
    if (m) wege(null, false);
    g.save(); g.globalAlpha = an ? 1 : .55; const f = s.art === 'mess' ? GUT : m ? HELL : VIOLETT; g.fillStyle = f; g.save(); g.globalAlpha *= .16; g.beginPath(); g.roundRect(xm - 5, ya[0] - rh / 2 + 3, 10, 4 * rh - 6, 5); g.fill(); g.restore(); g.strokeStyle = f; g.lineWidth = 1.5; g.stroke(); schrift(g, m ? (m === 1 ? 'Atom 2' : 'Atom 1') : s.art === 'mess' ? 'Messimpuls' : `dreht nur ${NAMEN[s.ziel]} um`, xm, yk, klein, f, 600); g.restore();
    if (m && an) { g.save(); g.beginPath(); g.rect(x1 - 4, y0, (x2 - x1 + 8) * weit, hh); g.clip(); wege(i => abs(vor[i]) > .01, true); g.restore(); dreht ||= vor.some((v, i) => abs(v) > .01 && (s.w > 0 ? i & m : !(i & m))); }
    if (s.art === 'koppel' && an) wende(g, xm, ya[s.ziel]);
    const bis = x2 + (x3 - x2) * ein; for (let i = 0; i < 4; i++) {
      const T = teile[i].filter(a => abs(a) > .01); if (T.length < 2) { if (s.art === 'koppel' && i === s.ziel) welle(x2, bis, i, vor[i], .6, LEISE, 0, true); welle(x2, bis, i, nach[i], 1, farbe(nach[i])); continue; }
      const weg0 = abs(nach[i]) < .01, gleich = !weg0; T.forEach((a, q) => welle(x2, bis, i, a, weg0 ? 1 - .72 * summe : 1 - summe, null, gleich ? (q ? 3 : -3) : 0)); welle(x2, bis, i, nach[i], summe, farbe(nach[i])); }
  });
  if (dreht) { schrift(g, 'dreht um', x0 + b - 10, yk, klein - 1, GELB, 700, 'right'); wende(g, x0 + b - 23 - g.measureText('dreht um').width, yk); }
  if (unten) leiste(g, x0, y0 + hh + 6, b, unten, F, schritt, k);
  const da = k > .95, Z = da ? A[n - 1].nach : z; ya.forEach((y, i) => { const q = round(Z[i] * Z[i] * 100), mr = min(8, rh * .13), yu = y + rh * .2; schrift(g, NAMEN[i], x0 + 30, y - rh * .15, min(24, rh * .36), INK, 700);
    if (s.art === 'koppel') { const hier = i === s.ziel && k > 0; g.strokeStyle = hier ? VIOLETT : '#4a61a3'; g.lineWidth = hier ? 4 : 1.5; g.beginPath(); g.moveTo(x0 + 20, yu); g.lineTo(x0 + 40, yu); g.stroke(); } atom(g, x0 + 30 - mr * 1.35, yu, mr, i >> 1); atom(g, x0 + 30 + mr * 1.35, yu, mr, i & 1); if (i === tr) schrift(g, 'richtig', x0 + b - 12, y + rh * .27, 13, GUT, 600, 'right'); g.globalAlpha = da || !k ? 1 : .35; schrift(g, q + NB + '%', x0 + b - 12, y, 18, q > 90 && !erst ? GUT : LEISE, 700, 'right'); g.globalAlpha = 1; });
}

// Impulsfolge unter den Wegen: zwei Leitungen, eine je Atom. ½ Anregungsimpuls (90 Grad), −½ rückwärts, Bügel = Verschränkungsimpuls, M = Messimpuls. Der gelbe Strich läuft mit.
function leiste(g, x0, y, b, h, F, schritt, k) {
  const lx = x0 + 60, sw = (b - 68) / F.length, la = y + 26 + (h - 32) * .27, lb = y + 26 + (h - 32) * .76, r = min(sw * .38, (lb - la) * .4, 15); feld(g, x0, y, b, h); schrift(g, '½ regt halb an    −½ rückwärts    ●–● verschränkt    M misst', x0 + b / 2, y + 15, min(15, b / 24.5), LEISE, 600);
  for (const [yy, name] of [[la, 'Atom 1'], [lb, 'Atom 2']]) { schrift(g, name, x0 + 12, yy, 16, LEISE, 600, 'left'); g.strokeStyle = '#33478a'; g.lineWidth = 2; g.beginPath(); g.moveTo(lx - 4, yy); g.lineTo(x0 + b - 8, yy); g.stroke(); }
  F.forEach((s, i) => {
    const x = lx + (i + .5) * sw, jetzt = i === schritt - 1; g.globalAlpha = i < schritt ? 1 : .4;
    if (s.art === 'koppel') { g.strokeStyle = g.fillStyle = VIOLETT; g.lineWidth = jetzt ? 4 : 3; g.beginPath(); g.moveTo(x, la); g.lineTo(x, lb); g.stroke(); for (const yy of [la, lb]) { g.beginPath(); g.arc(x, yy, r * .5, 0, 7); g.fill(); } }
    else for (const yy of [la, lb]) { const f = s.art === 'mess' ? GUT : '#ffb27a'; g.fillStyle = '#1b2d5c'; g.strokeStyle = f; g.lineWidth = jetzt ? 3 : 1.6; g.beginPath(); g.roundRect(x - r, yy - r, 2 * r, 2 * r, 5); g.fill(); g.stroke(); schrift(g, s.art === 'mess' ? 'M' : s.w < 0 ? '−½' : '½', x, yy + 1, r * 1.2, f, 700); }
  }); g.globalAlpha = 1;
  if (schritt) { const x = lx + (schritt - 1 + k) * sw; g.strokeStyle = GELB; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x, y + h - 6); g.stroke(); }
}

// Zwei flache Folien vor der Impulsfolge: blau = normale Welle, violett = umgedreht, grün = Ergebnis
function wellchen(g, x1, x2, y, a, f, ph, lam, uhr, strich) { g.beginPath(); for (let x = x1; x <= x2; x += 1.5) g.lineTo(x, y - a * sin((x - x1) / lam * 2 * PI - uhr * 3 + (typeof ph === 'function' ? ph(x) : ph))); g.save(); g.strokeStyle = f; if (strich) { g.setLineDash([4, 6]); g.globalAlpha = .55; g.lineWidth = 2; } else { g.save(); g.lineWidth = 8; g.globalAlpha = .18; g.stroke(); g.restore(); g.lineWidth = 3; } g.stroke(); g.restore(); }
// Zwischen erstem und zweitem Impuls: Wozu verschränken? Ein Impuls auf ein Atom allein fragt nur dieses Atom, er dreht immer zwei der vier Wellen um. Beide nacheinander drehen die gesuchte zweimal, übrig bleiben zwei falsche. Erst gekoppelt trifft es genau eine.
const lage = (t, m) => t & m ? 'ist angeregt' : 'ruht';
export const EINZELN = { knopf: 'Nur eine umdrehen', dauer: 7, text: t => `Ein Impuls auf ein Atom allein trifft immer zwei Wellen. Nur ${NAMEN[t]} heißt: Atom 1 ${lage(t, 2)} und Atom 2 ${lage(t, 1)}. Dafür müssen sie einander spüren.` };
export const versuche = t => [[2], [1], [2, 1], null].map(m => [0, 1, 2, 3].map(i => m ? m.filter(b => (i & b) === (t & b)).length : +(i === t)));      // wie oft jede Welle umgedreht wird
export function einzeln(g, w, h, t, zeit, uhr) {
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 430), y0 = (h - hh) / 2, kopf = 84, rh = (hh - kopf - 4) / 4, lb = min(108, b * .3), rb = 42, sw = (b - lb - rb) / 4, X = i => x0 + lb + (i + .5) * sw, k = zeit / (EINZELN.dauer - .4) * 4.4; g.lineJoin = g.lineCap = 'round';
  feld(g, x0, y0, b, hh); schrift(g, `Wie dreht man nur ${NAMEN[t]} um?`, x0 + 14, y0 + 17, 18, GELB, 700, 'left'); g.strokeStyle = GUT; g.fillStyle = 'rgba(127,240,168,.07)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(X(t) - sw / 2 + 1, y0 + 33, sw - 2, hh - 38, 8); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { schrift(g, NAMEN[i], X(i), y0 + 48, 21, i === t ? GUT : INK, 700); atom(g, X(i) - 9, y0 + 69, 6.5, i >> 1); atom(g, X(i) + 9, y0 + 69, 6.5, i & 1); }
  const wort = m => t & m ? 'wo angeregt' : 'wo in Ruhe', L = [['Atom 1 allein', wort(2)], ['Atom 2 allein', wort(1)], ['erst 1, dann 2', 'beide einzeln'], ['verschränkt', 'beide zugleich']];
  versuche(t).forEach((z, n) => {
    const y = y0 + kopf + (n + .5) * rh, u = min(1, max(0, k - n)), da = min(1, max(0, (u - .3) / .25)), gut = n === 3, zahl = z.filter(q => q % 2).length; g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, y - rh / 2); g.lineTo(x0 + b - 10, y - rh / 2); g.stroke(); if (!u) return;
    g.save(); g.globalAlpha = min(1, u * 5); schrift(g, L[n][0], x0 + 12, y - 9, min(17, lb * .165), gut ? VIOLETT : INK, 700, 'left'); schrift(g, L[n][1], x0 + 12, y + 10, 14, LEISE, 600, 'left');
    const a = min(rh * .26, 16), l = sw * .7, welle = (i, c) => wellchen(g, X(i) - l / 2, X(i) + l / 2, y, a * c, c < 0 ? VIOLETT : BLAU, 0, l / 2, uhr);
    for (let i = 0; i < 4; i++) { welle(i, cos(PI * z[i] * da)); if (z[i] === 2 && da) { g.save(); g.globalAlpha = da; schrift(g, '2-mal', X(i), y + a + 9, 13, GELB, 600); g.restore(); } }
    g.globalAlpha = min(1, max(0, (u - .6) / .2)); schrift(g, zahl + ' ' + (gut ? '✓' : '✗'), x0 + b - rb / 2 - 3, y, 20, gut ? GUT : ROT, 700); g.restore();
  });
}
// Zustand als Binärzahl gleich Dezimalzahl, mit tiefgestellter Basis: 10₂ = 2₁₀
function gleichung(g, n, x, y) { for (const [t, tief] of [[NAMEN[n]], ['2', 1], [' = '], ['' + n], ['10', 1]]) { schrift(g, t, x, y + (tief ? 7 : 0), tief ? 13 : 20, tief ? LEISE : INK, 700, 'left'); x += g.measureText(t).width + (tief ? 0 : 1); } }
export function vorbild(g, w, h, i, t, zeit, uhr) {
  const V = VOR[i]; if (!V.bild) return einbild(g, w, h, V.s, zeit, uhr);
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 430), y0 = (h - hh) / 2, kopf = V.bild === 'malnehmen' ? 82 : 30, fuss = ['aufgabe', 'messen', 'loesen', 'malnehmen', 'marke', 'hoehe'].includes(V.bild) ? 22 : 0, rh = (hh - kopf - 6 - fuss) / 4, y = n => y0 + kopf + (n + .5) * rh; g.lineJoin = g.lineCap = 'round';
  feld(g, x0, y0, b, hh);
  const hinweis = () => { g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, y0 + hh - 25); g.lineTo(x0 + b - 10, y0 + hh - 25); g.stroke(); schrift(g, 'kleine 2: Binärsystem,  kleine 10: Dezimalsystem', x0 + b / 2, y0 + hh - 12, 15, LEISE, 600); };
  const linie = n => { g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, y(n) - rh / 2); g.lineTo(x0 + b - 10, y(n) - rh / 2); g.stroke(); }, lam = max(26, b * .085), hub = min(rh / 2 - 7, 30);
  if (V.bild === 'atome' || V.bild === 'wellen') {
    const wl = V.bild === 'wellen', r = min(rh * .28, 19), a1 = x0 + 78, a2 = a1 + max(54, 3 * r), xa = a2 + r + 18, xe = x0 + b - 62; schrift(g, 'Zustand', x0 + 32, y0 + 17, 15, LEISE); schrift(g, 'Atom 1', a1, y0 + 17, 15, LEISE); schrift(g, 'Atom 2', a2, y0 + 17, 15, LEISE); if (wl) schrift(g, 'Welle', (xa + xe) / 2, y0 + 17, 15, LEISE);
    for (let n = 0; n < 4; n++) { linie(n); const yy = y(n); schrift(g, NAMEN[n], x0 + 32, yy, 24, INK, 700); atom(g, a1, yy, r, n >> 1); atom(g, a2, yy, r, n & 1); if (!wl) { schrift(g, ZUSTAND[n], xa, yy, min(19, b * .05), INK, 600, 'left'); continue; }
      if (n) { g.strokeStyle = '#4a61a3'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, yy); g.lineTo(xe, yy); g.stroke(); } else wellchen(g, xa, xe, yy, hub, BLAU, 0, lam, uhr); schrift(g, (n ? 0 : 100) + NB + '%', x0 + b - 12, yy, 18, LEISE, 700, 'right'); }
  } else if (V.bild === 'takt') {                                                 // Zeitbild: Beide Wellen im Takt, während des Magnetpulses schwingt 11 langsamer (hier 3,5 statt 4 Schwingungen), danach gegenläufig
    const k = min(1, zeit / (V.dauer - .3)), xa = x0 + 14, xe = x0 + b - 34, L = xe - xa, p1 = xa + L * .22, p2 = xa + L * .7, T = (p2 - p1) / 4, X = xa + L * k, ya = [y0 + hh * .33, y0 + hh * .7], a = min(hh * .12, 40), ph = (x, langsam) => 2 * PI * ((x - p1) / T - (langsam ? .125 * min(4, max(0, (x - p1) / T)) : 0));
    schrift(g, 'Magnetpuls an', (p1 + p2) / 2, y0 + 17, 17, VIOLETT, 700); g.fillStyle = 'rgba(233,184,255,.13)'; g.strokeStyle = VIOLETT; g.lineWidth = 1.5; g.beginPath(); g.roundRect(p1, y0 + 30, p2 - p1, hh - 62, 6); g.fill(); g.stroke();
    [['Welle 00, 01 und 10', 0], ['Welle 11', 1]].forEach(([wort, l], i) => { const y = ya[i]; g.strokeStyle = '#2b4174'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xa, y); g.lineTo(xe, y); g.stroke(); schrift(g, wort, xa, y - a - 14, 17, INK, 700, 'left'); const lw = g.measureText(wort).width; g.fillStyle = '#12214a'; g.fillRect(xa - 3, y - a - 24, lw + 8, 19); schrift(g, wort, xa, y - a - 14, 17, INK, 700, 'left');
      const teil = (von, bis, f) => { if (bis <= von) return; g.beginPath(); for (let x = von; x <= bis; x += 1.5) g.lineTo(x, y - a * sin(ph(x, l))); g.strokeStyle = f; g.lineWidth = 3; g.stroke(); g.save(); g.globalAlpha = .18; g.lineWidth = 9; g.stroke(); g.restore(); }; teil(xa, min(X, l ? p2 : xe), BLAU); if (l) teil(p2, X, VIOLETT); if (k < 1) { g.fillStyle = GELB; g.beginPath(); g.arc(X, y - a * sin(ph(X, l)), 5, 0, 7); g.fill(); }
      if (k > .97) schrift(g, l ? '−½' : '½', x0 + b - 18, y, 22, l ? VIOLETT : BLAU, 700); });
    if (X > p2 + T * .3) { const x = p2 + T * .25; g.save(); g.setLineDash([4, 5]); g.strokeStyle = GELB; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, ya[0] - a); g.lineTo(x, ya[1] + a); g.stroke(); g.restore(); schrift(g, 'Berg', x + 6, ya[0] - a - 11, 15, GELB, 700, 'left'); schrift(g, 'Tal', x + 6, ya[1] + a + 11, 15, GELB, 700, 'left'); }
    schrift(g, 'Dauer im Versuch von 2009: 30 Milliardstel Sekunden', x0 + b / 2, y0 + hh - 14, min(15, b * .044), LEISE, 600);
  } else if (V.bild === 'baustein') {                                             // Bedingter Impuls: Die passende Frequenz von B hängt davon ab, ob A angeregt ist
    const k = min(1, zeit / (V.dauer - .3)), dr = (hh - 34) / 2, xs = x0 + min(150, b * .42), xe = x0 + b - 22, f1 = xs + (xe - xs) * .24, f2 = xs + (xe - xs) * .76; schrift(g, 'Ein Impuls mit Bedingung', x0 + 14, y0 + 17, 18, GELB, 700, 'left');
    [0, 1].forEach(an => { const y1 = y0 + 34 + an * dr, m = y1 + dr * .56, u = min(1, max(0, (k - an * .5) / .5)), f = an ? f1 + (f2 - f1) * min(1, u / .3) : f1, trifft = min(1, max(0, (u - .4) / .25)), fertig = u > .72, r = min(17, dr * .12), xA = x0 + 34, xB = xs - 36;
      g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, y1); g.lineTo(x0 + b - 10, y1); g.stroke(); if (!u && an) return;
      schrift(g, an ? 'A ist angeregt' : 'A ruht', x0 + 14, y1 + 18, 18, INK, 700, 'left'); g.strokeStyle = an ? VIOLETT : '#4a61a3'; g.lineWidth = an ? 4 : 1.5; g.beginPath(); g.moveTo(xA + r, m); g.lineTo(xB - r, m); g.stroke(); atom(g, xA, m, r, an); atom(g, xB, m, r, an && fertig); schrift(g, 'A', xA, m + r + 14, 17, LEISE, 700); schrift(g, 'B', xB, m + r + 14, 17, LEISE, 700);
      g.strokeStyle = LEISE; g.lineWidth = 2; g.beginPath(); g.moveTo(xs, m); g.lineTo(xe, m); g.lineTo(xe - 6, m - 4); g.moveTo(xe, m); g.lineTo(xe - 6, m + 4); g.stroke(); schrift(g, 'Frequenz', (xs + xe) / 2, m + 48, 14, LEISE, 600);
      g.strokeStyle = BLAU; g.lineWidth = 3; g.beginPath(); for (let x = -34; x <= 34; x++) g.lineTo(f + x, m - 30 * Math.exp(-x * x / 90)); g.stroke(); schrift(g, 'passt zu B', f, m - 42, 15, BLAU, 700);
      if (trifft) { g.save(); g.globalAlpha = trifft; g.strokeStyle = g.fillStyle = AN; g.lineWidth = 3; const y2 = m + 34 - 26 * trifft; g.beginPath(); g.moveTo(f2, m + 34); g.lineTo(f2, y2); g.stroke(); g.beginPath(); g.moveTo(f2 - 6, y2 + 4); g.lineTo(f2 + 6, y2 + 4); g.lineTo(f2, y2 - 6); g.fill(); schrift(g, 'Impuls', f2 + 9, m + 20, 15, AN, 700, 'left'); g.restore(); }
      if (fertig) schrift(g, an ? 'trifft: B kippt' : 'daneben: B bleibt', x0 + b - 14, y1 + 18, 18, an ? GUT : LEISE, 700, 'right'); });
  } else if (V.bild === 'malnehmen') {                                            // Drei Regeln nacheinander, jede in allen vier Wellen zugleich
    const k = min(1, zeit / (V.dauer - .3)), u = k * 3.3, nr = min(2, Math.floor(u)), teil = u - nr, R = REGELN[nr], xs = x0 + 104, sp = min(40, (b - 104 - 84) / 3.6), r = min(12, rh * .2), P = i => xs + (3 - i) * sp;
    schrift(g, 'Zahl mal Zahl, in jeder Welle zugleich', x0 + 14, y0 + 17, min(18, b * .053), LEISE, 700, 'left'); g.fillStyle = '#1b2d5c'; g.strokeStyle = GELB; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0 + 10, y0 + 31, b - 20, 28, 7); g.fill(); g.stroke(); schrift(g, `Regel ${nr + 1}: Wenn ${R.wort}`, x0 + b / 2, y0 + 46, min(17, b * .05), GELB, 700);
    [1, 2, 4, 8].forEach((w, i) => schrift(g, '' + w, P(i), y0 + 71, 16, i === R.stelle ? GELB : LEISE, 700)); schrift(g, 'Ergebnis', x0 + b - 12, y0 + 71, 15, LEISE, 600, 'right');
    for (let n = 0; n < 4; n++) { const yy = y(n), trifft = !!R.wenn(n >> 1, n & 1), q = quadrat(n, nr + (teil > .6)); if (trifft && k < 1) { g.fillStyle = 'rgba(255,197,46,.13)'; g.beginPath(); g.roundRect(x0 + 5, yy - rh / 2 + 2, b - 10, rh - 4, 8); g.fill(); } linie(n); gleichung(g, n, x0 + 10, yy);
      for (let i = 0; i < 4; i++) { const an = q >> i & 1; atom(g, P(i), yy, r, an); if (r > 7) schrift(g, '' + an, P(i), yy + 1, r * 1.35, an ? '#1d0b03' : LEISE, 700); if (trifft && i === R.stelle && teil > .4 && k < 1) { g.strokeStyle = GELB; g.lineWidth = 2; g.beginPath(); g.arc(P(i), yy, r + 4, 0, 7); g.stroke(); } }
      if (k > .95) schrift(g, `${n} · ${n} = ${q}`, x0 + b - 12, yy, 19, INK, 700, 'right'); }
    hinweis();
  } else if (V.bild === 'marke' || V.bild === 'hoehe') {                          // marke: Das Ergebnis entscheidet, welche Welle umdreht. hoehe: Beim Messen zählt die Höhe mal sich selbst, das Minus fällt weg
    const k = min(1, zeit / (V.dauer - .3)), ma = V.bild === 'marke', xa = x0 + (ma ? 146 : 82), xe = x0 + b - (ma ? 14 : 170), xr = x0 + b - 12; schrift(g, ma ? `Drehe um, wenn das Ergebnis ${VIER(t * t)} ist` : 'Höhe mal Höhe = Chance beim Messen', x0 + 14, y0 + 17, min(18, b * .053), GELB, 700, 'left');
    for (let n = 0; n < 4; n++) { const yy = y(n), ziel = n === t, u = min(1, max(0, (k - .45) / .25)), a = hub * .6; linie(n); gleichung(g, n, x0 + 10, yy);
      if (ma) { const an = ziel && k > .3; g.fillStyle = an ? '#3a2a58' : '#1b2d5c'; g.strokeStyle = an ? VIOLETT : '#4a61a3'; g.lineWidth = an ? 2.5 : 1.5; g.beginPath(); g.roundRect(x0 + 84, yy - 15, 50, 30, 6); g.fill(); g.stroke(); schrift(g, VIER(quadrat(n)), x0 + 109, yy + 1, 19, an ? GELB : INK, 700);
        const c = ziel ? cos(PI * u) : 1; wellchen(g, xa, xe, yy, a * c, c < 0 ? VIOLETT : BLAU, 0, lam, uhr); if (k > .72) schrift(g, ziel ? 'dreht um' : 'bleibt', (xa + xe) / 2, yy + a + 12, 15, ziel ? GELB : LEISE, ziel ? 700 : 600); }
      else { const h = ziel ? '−½' : '½', f = ziel ? VIOLETT : BLAU, e1 = min(1, max(0, (k - .15) / .15)), e2 = min(1, max(0, (k - .45) / .15)); wellchen(g, xa, xe, yy, a, f, ziel ? PI : 0, lam, uhr); g.save(); g.globalAlpha = e1; schrift(g, `${h} · ${h}`, xe + 9, yy, 21, f, 700, 'left'); g.globalAlpha = e2; schrift(g, '= ¼', xr - 48, yy, 21, INK, 700, 'right'); schrift(g, 25 + NB + '%', xr, yy, 19, GUT, 700, 'right'); g.restore(); } }
    hinweis();
  } else if (V.bild === 'gegeben') {                                              // Voraussetzung vor der Rechnung: vier Zahlen als Wellen, eine Bedingung, eine Frage
    const r = (hh - 30 - 50 - 46 - 26) / 4, xa = x0 + 82, xe = x0 + b - 14, ya = y0 + 30 + 4 * r, strich = yy => { g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, yy); g.lineTo(x0 + b - 10, yy); g.stroke(); }, links = (t, yy, f) => schrift(g, t, x0 + 14, yy, 18, f, 700, 'left');
    links('Gegeben: vier Zahlen, jede als Welle', y0 + 17, GUT); for (let n = 0; n < 4; n++) { const yy = y0 + 30 + (n + .5) * r; gleichung(g, n, x0 + 10, yy); wellchen(g, xa, xe, yy, min(r / 2 - 6, 20), BLAU, 0, lam, uhr); }
    strich(ya); links('Bedingung:', ya + 25, GUT); g.fillStyle = '#1b2d5c'; g.strokeStyle = GUT; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0 + b - 152, ya + 8, 138, 34, 8); g.fill(); g.stroke(); schrift(g, `Zahl · Zahl = ${t * t}`, x0 + b - 83, ya + 26, 20, INK, 700);
    strich(ya + 50); links('Gesucht:', ya + 74, GELB); schrift(g, 'Welche der vier erfüllt sie?', x0 + b - 14, ya + 74, 19, INK, 700, 'right'); strich(y0 + hh - 25); schrift(g, 'kleine 2: Binärsystem,  kleine 10: Dezimalsystem', x0 + b / 2, y0 + hh - 12, 15, LEISE, 600);
  } else if (V.bild === 'aufgabe' || V.bild === 'messen' || V.bild === 'loesen') {
    // Die vier Zustände stehen für die Zahlen 0 bis 3. aufgabe: Alle vier Wellen laufen durch dieselbe Rechnung, nur wo das Gesuchte herauskommt, dreht die Welle um. messen: acht zu frühe Messungen, jede ausgelost. loesen: Interferenz.
    const q = V.bild, k = min(1, zeit / (V.dauer - .3)), auf = q === 'aufgabe', mb = 76, xa = x0 + 82, xe = x0 + b - (auf ? 50 : 60), xm = auf ? xa + (xe - xa) * .5 : xa + (xe - xa) * .42, um = auf ? [xm - mb / 2, xm + mb / 2] : [xm - 6, xm + 6], stufen = t => min(1, max(0, t));
    schrift(g, auf ? `Welche Zahl mal sich selbst ergibt ${t * t}?` : q === 'messen' ? 'Achtmal zu früh gemessen' : 'Erst Interferenz, dann messen', x0 + 14, y0 + 17, min(18, b * .053), auf ? GELB : LEISE, 700, 'left');
    if (q === 'messen') schrift(g, '● = gemessen', x0 + b - 12, y0 + 17, 15, GELB, 600, 'right');
    const nr = q === 'messen' ? min(8, Math.floor(k * 8.4)) : 0, jetzt = nr && k < 1 ? LOS[nr - 1] : -1, frisch = q === 'messen' ? k * 8.4 - nr : 0;
    for (let n = 0; n < 4; n++) {
      linie(n); const yy = y(n), ziel = n === t, a = hub * .62; gleichung(g, n, x0 + 10, yy);
      if (q === 'messen') {
        const x2 = xa + (xe - xa) * .5, da = k >= 1 || frisch > .55 || !nr; if (jetzt === n) { g.fillStyle = 'rgba(255,197,46,.16)'; g.beginPath(); g.roundRect(x0 + 5, yy - rh / 2 + 3, b - 10, rh - 6, 9); g.fill(); }
        if (da) wellchen(g, xa, x2, yy, a, ziel ? VIOLETT : BLAU, ziel ? PI : 0, lam, uhr); else { g.strokeStyle = '#2b4174'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, yy); g.lineTo(x2, yy); g.stroke(); }
        const treffer = LOS.slice(0, nr).filter(l => l === n).length, sp = min(15, (x0 + b - 14 - x2 - 20) / 8); g.fillStyle = GELB; for (let i = 0; i < treffer; i++) { g.beginPath(); g.arc(x2 + 22 + i * sp, yy, sp * .36, 0, 7); g.fill(); }
        continue;
      }
      const lauf = auf ? stufen(k / .3) : 1, rechne = auf ? stufen((k - .3) / .15) : 1, raus = auf ? stufen((k - .6) / .3) : stufen((k - .15) / .45); wellchen(g, xa, xa + (um[0] - xa) * lauf, yy, a, !auf && ziel ? VIOLETT : BLAU, !auf && ziel ? PI : 0, lam, uhr);
      if (auf) {
        const an = k > .55 && ziel; g.fillStyle = an ? '#3a2a58' : '#1b2d5c'; g.strokeStyle = an ? VIOLETT : '#4a61a3'; g.lineWidth = an ? 2.5 : 1.5; g.beginPath(); g.roundRect(um[0], yy - 16, mb, 32, 7); g.fill(); g.stroke(); schrift(g, `${n} · ${n}`, xm - 14, yy + 1, 19, INK, 700); g.save(); g.globalAlpha = rechne; schrift(g, `= ${n * n}`, xm + 17, yy + 1, 19, ziel ? GELB : INK, 700); g.restore();
        if (raus) wellchen(g, um[1], um[1] + (xe - um[1]) * raus, yy, a, ziel ? VIOLETT : BLAU, ph(um[1]) + (ziel ? PI : 0), lam, uhr); if (an) { wende(g, um[1], yy); schrift(g, 'dreht um', (um[1] + xe) / 2, yy + a + 12, 15, GELB, 700); } else if (k > .55) schrift(g, 'bleibt', (um[1] + xe) / 2, yy + a + 12, 15, LEISE, 600);
        g.save(); g.globalAlpha = stufen((k - .85) / .1); schrift(g, 25 + NB + '%', x0 + b - 10, yy, 18, LEISE, 700, 'right'); g.restore();
      } else {
        const x2 = um[1] + (xe - um[1]) * raus, fertig = stufen((k - .5) / .4); if (raus) { const st = ziel ? a + (hub - a) * fertig : a * (1 - fertig); if (st > .5) wellchen(g, um[1], x2, yy, st, ziel ? (fertig > .6 ? GUT : VIOLETT) : BLAU, ph(um[1]) + (ziel ? PI : 0), lam, uhr); else { g.strokeStyle = '#4a61a3'; g.lineWidth = 2; g.beginPath(); g.moveTo(um[1], yy); g.lineTo(x2, yy); g.stroke(); } }
        g.save(); g.globalAlpha = fertig > .9 ? 1 : 0; schrift(g, (ziel ? 100 : 0) + NB + '%', x0 + b - 10, yy, 18, ziel ? GUT : LEISE, 700, 'right'); if (!ziel) schrift(g, 'löscht sich aus', (um[1] + xe) / 2, yy + 14, 14, LEISE, 600); g.restore();
      }
    }
    hinweis();
    function ph(x) { return (x - xa) / lam * 2 * PI; }
    if (q === 'loesen') { g.fillStyle = 'rgba(223,232,255,.2)'; g.strokeStyle = HELL; g.lineWidth = 1.5; g.beginPath(); g.roundRect(um[0], y(0) - rh / 2 + 4, 12, 4 * rh - 8, 5); g.fill(); g.stroke(); }
  } else if (V.bild === 'vergleich') {
    const xa = x0 + 14, L = b - 28, l = L * .24, Z = [[0, null, 'gleich hoch'], [1, null, 'gleich hoch'], [0, 0, 'verstärkt'], [0, 1, 'ausgelöscht']]; schrift(g, 'allein', xa, y0 + 16, 17, LEISE, 700, 'left');
    Z.forEach(([a, c, wort], n) => { const oben = n < 2 ? 0 : 10, yy = y(n) + oben, hu = min(rh * .16, 15), f = a => a ? VIOLETT : BLAU; if (n === 2) { linie(n); schrift(g, 'zusammen', xa, y(n) - rh / 2 + 13, 17, LEISE, 700, 'left'); }
      wellchen(g, xa, xa + l, yy, hu, f(a), a * PI, l / 2.2, uhr); if (c !== null) { schrift(g, '+', xa + l + L * .045, yy, 22); wellchen(g, xa + l + L * .09, xa + 2 * l + L * .09, yy, hu, f(c), c * PI, l / 2.2, uhr); schrift(g, '=', xa + 2 * l + L * .135, yy, 22); const x1 = xa + 2 * l + L * .18; if (!c) wellchen(g, x1, x1 + l * .72, yy, 2 * hu, GUT, 0, l / 2.2, uhr); else { g.strokeStyle = ROT; g.lineWidth = 3; g.beginPath(); g.moveTo(x1, yy); g.lineTo(x1 + l * .72, yy); g.stroke(); } }
      schrift(g, wort, c === null ? xa + l + 18 : xa + 2 * l + L * .18 + l * .36, c === null ? yy : yy + (c ? 16 : 2 * hu + 11), 16, c === null ? INK : c ? ROT : GUT, 700, c === null ? 'left' : 'center'); });
  } else {
    const dr = (hh - 12) / 3, W = [['Aufteilen', 'Anregungsimpuls'], ['Umdrehen', 'Verschränkungsimpuls'], ['Zusammenführen', 'Anregungsimpuls']]; W.forEach(([a, c], n) => { const yy = y0 + 6 + (n + .5) * dr, xa = x0 + b * .57, xe = x0 + b - 14; if (n) { g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, yy - dr / 2); g.lineTo(x0 + b - 10, yy - dr / 2); g.stroke(); }
      schrift(g, `${n + 1}. ${a}`, x0 + 14, yy - 10, min(21, b * .054), INK, 700, 'left'); schrift(g, c, x0 + 14, yy + 14, min(16, b * .043), LEISE, 600, 'left');
      for (let m = 0; m < 4; m++) { const ym = yy + (m - 1.5) * dr * .22, ziel = m === t; schrift(g, NAMEN[m], xa - 14, ym, 14, ziel ? GUT : LEISE, 700); if (n === 2 && !ziel) { g.strokeStyle = '#4a61a3'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, ym); g.lineTo(xe, ym); g.stroke(); } else wellchen(g, xa, xe, ym, dr * (n === 2 ? .1 : .065), n === 2 ? GUT : n && ziel ? VIOLETT : BLAU, n && ziel ? PI : 0, lam, uhr); } });
  }
}
