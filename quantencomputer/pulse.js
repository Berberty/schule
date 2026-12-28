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
    { art: 'koppel', ziel: t, name: 'Verschränkungsimpuls', knopf: 'Verschränkungsimpuls', text: `Ein Magnetpuls lässt beide Atome einander spüren. ${t === 3 ? 'Er dreht nur die Welle 11 um' : `Er ist so eingestellt, dass er nur die Welle ${n} umdreht`}. Jetzt sind sie verschränkt.` },
    { art: 'halb', w: PI / 2, dauer: 7, name: 'Anregungsimpuls', knopf: 'Noch ein Anregungsimpuls', text: 'Wie beim einzelnen Atom: Jede Welle teilt sich, Hälften treffen sich, löschen sich aus oder verstärken sich. Am Ende sind alle vier wieder gleich stark.' },
    { art: 'koppel', ziel: 3, name: 'Verschränkungsimpuls', knopf: 'Verschränkungsimpuls', text: 'Diesmal dreht er die Welle 11 um. Ohne ihn würde der nächste Impuls den vorigen nur rückgängig machen.' },
    { art: 'halb', w: -PI / 2, dauer: 7, name: 'Anregungsimpuls', knopf: 'Letzter Anregungsimpuls', text: `Er läuft rückwärts, jetzt dreht der Weg von 0 nach 1 um. Die falschen Wellen löschen sich aus, übrig bleibt nur ${n}.` },
    { art: 'mess', name: 'Messimpuls', knopf: 'Messen', text: `Gemessen: ${n}. Sechs Impulse, und der richtige Code steht da.` }];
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
export const VOR = [
  { knopf: 'Und die Wellen?', bild: 'atome', text: 'Auf dem Chip sitzen zwei künstliche Atome. Jedes kann ruhen (0) oder angeregt sein (1). Das ergibt vier Zustände.' },
  { knopf: 'Wie entstehen vier Wellen?', bild: 'wellen', text: 'Jeder Zustand hat eine Welle. Je höher sie ist, desto eher misst man ihn. Am Anfang gibt es nur die Welle 00.' },
  { knopf: 'Anregungsimpuls', s: 0, text: 'Zuerst ein Atom allein. Es hat zwei Wellen, eine für 0 und eine für 1. Am Anfang gibt es nur die Welle 0.' },
  { knopf: 'Noch ein Anregungsimpuls', s: 1, dauer: 2.5, text: 'Der Anregungsimpuls wirkt wie der Strahlteiler im Interferometer: Eine Hälfte der Welle bleibt bei 0, die andere geht zu 1.' },
  { knopf: 'Und bei zwei Atomen?', s: 2, dauer: 2.5, text: 'Der zweite teilt beide Wellen. Der Weg von 1 nach 0 dreht um, wie bei der Spiegelung am dichteren Stoff. Oben löscht es sich aus, unten verstärkt es sich.' },
  { knopf: 'Was bringt das Umdrehen?', bild: 'koppeln', dauer: 3.1, text: 'Der Verschränkungsimpuls ist ein Magnetpuls. Angeregte Atome stören dabei einander. Dazu braucht es zwei, also trifft es nur 11: Diese Welle wird umgedreht.' },
  { knopf: 'Und der ganze Plan?', bild: 'vergleich', text: 'Allein merkt man das Umdrehen nicht, die Welle ist gleich hoch. Erst wenn Wellen zusammentreffen, zählt es.' },
  { knopf: 'Jetzt auf dem Chip', bild: 'plan', text: 'Das ist der ganze Plan: aufteilen, die richtige Welle umdrehen, wieder zusammenführen.' }];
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
// Zwei Atome: vier Bahnen, eine je Zustand, gezeichnet wie beim einzelnen Atom. s: Impuls, z: Wellenstärken davor, k: Fortschritt, tr: richtiger Zustand oder -1, schritt von: Zählung der Impulse, -1 ohne
// Treffen sich zwei Hälften, sieht man erst beide, dann ihre Summe. Ausgelöschte Hälften bleiben blass stehen.
export function wegebild(g, w, h, { s, z, k, tr, uhr, schritt, von }) {
  const erst = schritt >= 0 && schritt < 2, A = abschnitte(s, z), n = A.length, b = min(w - 20, 600), x0 = (w - b) / 2, hh = min(h - 4, 480), y0 = (h - hh) / 2, kopf = 52, yk = y0 + 41, rh = (hh - kopf - 4) / 4, hub = min(rh / 2 - 5, 34), ya = [0, 1, 2, 3].map(i => y0 + kopf + (i + .5) * rh), xa = x0 + 56, xe = x0 + b - 54, L = xe - xa, lam = max(22, b * .07), mess = s.art === 'mess' ? min(1, k * 1.4) : 0; g.lineJoin = g.lineCap = 'round';
  const X = n > 1 ? [0, .14, .39, .56, .81, 1] : [0, .5, .5, 1], x = X.map(v => xa + v * L), klein = min(17, max(14, b * .043)), t = q => min(1, max(0, q));
  feld(g, x0, y0, b, hh);
  { const f = s.art === 'mess' ? GUT : s.art === 'koppel' ? VIOLETT : '#ffb27a', dabei = schritt ? s.name : 'Alles ruht'; schrift(g, dabei, x0 + 14, y0 + 17, 19, schritt ? f : LEISE, 700, 'left'); if (schritt >= 0) for (let i = 0; i < von; i++) { g.fillStyle = i < schritt ? f : '#33478a'; g.beginPath(); g.arc(x0 + b - 18 - (von - 1 - i) * 14, y0 + 17, 4, 0, 7); g.fill(); } }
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
  const da = k > .95, Z = da ? A[n - 1].nach : z; ya.forEach((y, i) => { const q = round(Z[i] * Z[i] * 100), mr = min(8, rh * .13), yu = y + rh * .2; schrift(g, NAMEN[i], x0 + 30, y - rh * .15, min(24, rh * .36), INK, 700);
    if (s.art === 'koppel') { const hier = i === s.ziel && k > 0; g.strokeStyle = hier ? VIOLETT : '#4a61a3'; g.lineWidth = hier ? 4 : 1.5; g.beginPath(); g.moveTo(x0 + 20, yu); g.lineTo(x0 + 40, yu); g.stroke(); } atom(g, x0 + 30 - mr * 1.35, yu, mr, i >> 1); atom(g, x0 + 30 + mr * 1.35, yu, mr, i & 1); if (i === tr) schrift(g, 'richtig', x0 + b - 12, y + rh * .27, 13, GUT, 600, 'right'); g.globalAlpha = da || !k ? 1 : .35; schrift(g, q + NB + '%', x0 + b - 12, y, 18, q > 90 && !erst ? GUT : LEISE, 700, 'right'); g.globalAlpha = 1; });
}

// Zwei flache Folien vor der Impulsfolge: blau = normale Welle, violett = umgedreht, grün = Ergebnis
function wellchen(g, x1, x2, y, a, f, ph, lam, uhr, strich) { g.beginPath(); for (let x = x1; x <= x2; x += 1.5) g.lineTo(x, y - a * sin((x - x1) / lam * 2 * PI - uhr * 3 + (typeof ph === 'function' ? ph(x) : ph))); g.save(); g.strokeStyle = f; if (strich) { g.setLineDash([4, 6]); g.globalAlpha = .55; g.lineWidth = 2; } else { g.save(); g.lineWidth = 8; g.globalAlpha = .18; g.stroke(); g.restore(); g.lineWidth = 3; } g.stroke(); g.restore(); }
export function vorbild(g, w, h, i, t, zeit, uhr) {
  const V = VOR[i]; if (!V.bild) return einbild(g, w, h, V.s, zeit, uhr);
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 430), y0 = (h - hh) / 2, kopf = 30, rh = (hh - kopf - 6) / 4, y = n => y0 + kopf + (n + .5) * rh; g.lineJoin = g.lineCap = 'round';
  feld(g, x0, y0, b, hh);
  const linie = n => { g.strokeStyle = '#2b4174'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 10, y(n) - rh / 2); g.lineTo(x0 + b - 10, y(n) - rh / 2); g.stroke(); }, lam = max(26, b * .085), hub = min(rh / 2 - 7, 30);
  if (V.bild === 'atome' || V.bild === 'wellen') {
    const wl = V.bild === 'wellen', r = min(rh * .28, 19), a1 = x0 + 78, a2 = a1 + max(54, 3 * r), xa = a2 + r + 18, xe = x0 + b - 62; schrift(g, 'Zustand', x0 + 32, y0 + 17, 15, LEISE); schrift(g, 'Atom 1', a1, y0 + 17, 15, LEISE); schrift(g, 'Atom 2', a2, y0 + 17, 15, LEISE); if (wl) schrift(g, 'Welle', (xa + xe) / 2, y0 + 17, 15, LEISE);
    for (let n = 0; n < 4; n++) { linie(n); const yy = y(n); schrift(g, NAMEN[n], x0 + 32, yy, 24, INK, 700); atom(g, a1, yy, r, n >> 1); atom(g, a2, yy, r, n & 1); if (!wl) { schrift(g, ZUSTAND[n], xa, yy, min(19, b * .05), INK, 600, 'left'); continue; }
      if (n) { g.strokeStyle = '#4a61a3'; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, yy); g.lineTo(xe, yy); g.stroke(); } else wellchen(g, xa, xe, yy, hub, BLAU, 0, lam, uhr); schrift(g, (n ? 0 : 100) + NB + '%', x0 + b - 12, yy, 18, LEISE, 700, 'right'); }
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

// Warum zurückrechnen (16 Zahlen, nach der ersten Prüfung): Die Wellen von 7 und 13 treffen sich. n 1: Ihre Ergebnisse 49 und 169 hängen noch daran, beide laufen weiter. n 2: Ergebnisse gelöscht, sie löschen sich aus.
export function rueckbild(g, w, h, n, zeit, uhr) {
  const t = q => min(1, max(0, q)), weg_ = n === 2 ? t(zeit / 1.1) : 0, k = t((zeit - (n === 2 ? 1.1 : .2)) / 1.1), treff = t((zeit - (n === 2 ? 2.1 : 1.1)) / .5), aus = n === 2 ? t((zeit - 2.6) / .5) : 0;
  const b = min(w - 20, 600), x0 = (w - b) / 2, hh = min(h - 8, 380), y0 = (h - hh) / 2, ya = [y0 + 34 + (hh - 34) * .24, y0 + 34 + (hh - 34) * .76], ym = (ya[0] + ya[1]) / 2, hub = min(hh * .075, 26), xa = x0 + 48, xb = x0 + b * .46, xc = x0 + b * .62, xe = x0 + b - 14, lam = max(24, b * .08); g.lineJoin = g.lineCap = 'round';
  feld(g, x0, y0, b, hh); schrift(g, n === 1 ? 'Ergebnisse hängen noch daran' : 'Ergebnisse gelöscht', x0 + 14, y0 + 18, 18, n === 1 ? '#ffb27a' : LEISE, 700, 'left');
  const welle = (x1, x2, y, f, dreh, an) => { if (x2 <= x1 || an < .01) return; g.save(); g.globalAlpha = an; g.strokeStyle = f; g.beginPath(); for (let x = x1; x <= x2; x += 1.5) g.lineTo(x, y - hub * sin((x - xa) / lam * 2 * PI - uhr * 3 + (dreh ? PI : 0))); g.lineWidth = 3; g.stroke(); g.globalAlpha = an * .18; g.lineWidth = 9; g.stroke(); g.restore(); };
  const zettel = (x, y, zahl, an) => { if (an < .01) return; g.save(); g.globalAlpha = an; g.fillStyle = '#ff9d5c'; g.beginPath(); g.roundRect(x - 22, y - 12, 44, 24, 6); g.fill(); schrift(g, zahl, x, y + 1, 18, '#2a1405', 700); g.restore(); };
  [['7', '49', BLAU, false], ['13', '169', VIOLETT, true]].forEach(([zahl, erg, f, dreh], i) => {
    schrift(g, zahl, x0 + 26, ya[i], 28, INK, 700); welle(xa, xb, ya[i], f, dreh, 1); g.strokeStyle = '#2b4174'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xb, ya[i]); g.lineTo(xc, ym); g.stroke();
    if (k > 0) { g.strokeStyle = f; g.lineWidth = 3; g.beginPath(); g.moveTo(xb, ya[i]); g.lineTo(xb + (xc - xb) * k, ya[i] + (ym - ya[i]) * k); g.stroke(); }
    const xm = (xa + xb) / 2, yz = ya[i] + (i ? 1 : -1) * (hub + 19); zettel(xm, yz, erg, 1 - weg_); if (dreh) schrift(g, 'umgedreht', xm, ya[i] - hub - 14, 15, VIOLETT, 600);
    welle(xc, xc + (xe - xc) * treff, ym, f, dreh, 1 - .75 * aus); if (n === 1) zettel((xc + xe) / 2, ym + (i ? 1 : -1) * (hub + 19), erg, treff); });
  if (n === 1) schrift(g, 'beide bleiben', (xc + xe) / 2, ym + hub + 48, 17, LEISE, 700); g.save(); g.globalAlpha = aus; schrift(g, 'löschen sich aus', (xc + xe) / 2, ym + hub + 24, 17, ROT, 700); g.restore();
}
