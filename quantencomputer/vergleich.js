// Drei Bilder auf einer Zeichenfläche: Wettlauf bei vielen Codes (Schritt 8), warum es so schnell geht (9), wofür das nützt (10).
const { PI, min, max, floor, round, sin, cos, sqrt } = Math, NB = '\u00a0';
export const GROESSEN = [4, 100, 10000, 1000000];
export const gewoehnlich = N => N === 4 ? 2.5 : N / 2;                            // Versuche im Mittel, der Reihe nach bis zum Erfolg
export const quanten = N => floor(PI / 4 * sqrt(N));                             // Prüfungen nach Grover, Erfolg über 99 Prozent (bei 4: sicher)
export const zahl = x => x === 2.5 ? '2,5' : String(round(x)).replace(/\B(?=(\d{3})+$)/g, NB);
const INK = '#f4f7ff', LEISE = '#c9d5f7', BLAU = '#5cc8ff', GRAU = '#8fa3da', GUT = '#7ff0a8', FELD = '#101d3c', RAND = '#3b5796';
const schrift = (g, t, x, y, px, f = INK, dick = 600, wo = 'center') => { g.font = `${dick} ${px}px "Barlow Condensed",sans-serif`; g.textAlign = wo; g.textBaseline = 'middle'; g.fillStyle = f; g.fillText(t, x, y); };
// Quadrat mit einem Kästchen je Code, die geprüften sind gefüllt
function feld(g, x, y, s, n, geprueft, farbe) {
  g.fillStyle = FELD; g.strokeStyle = RAND; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - 5, y - 5, s + 10, s + 10, 8); g.fill(); g.stroke(); const c = s / n, l = n <= 10 ? max(1, c * .12) : 0;
  if (l) { for (let i = 0; i < n * n; i++) { g.fillStyle = i < geprueft ? farbe : '#1d2f5e'; g.fillRect(x + i % n * c + l / 2, y + floor(i / n) * c + l / 2, c - l, c - l); } return; }
  g.fillStyle = '#1a2a55'; g.fillRect(x, y, s, s); const r = floor(geprueft / n), h = max(1.6, c); g.fillStyle = farbe; if (r) g.fillRect(x, y, s, r * c); if (geprueft > r * n) g.fillRect(x, y + r * c, s * (geprueft / n - r), h);
}
export function wettlauf(g, w, h, N, t) {                                        // t in Sekunden: beide prüfen gleich schnell, der gewöhnliche braucht 4 Sekunden
  const a = gewoehnlich(N), b = quanten(N), n = sqrt(N), da = min(a, a * t / 4), db = min(b, da), s = min((w - 62) / 2, h - 130, 340), y = (h - s - 118) / 2 + 66, fertig = db >= b;
  schrift(g, `Jedes Feld: ${N === 1000000 ? 'eine Million' : zahl(N)} Codes. Hell: schon geprüft.`, w / 2, max(12, y - 54), 17, LEISE, 500);
  for (const [i, name, k, wert, farbe, ende] of [[-1, 'Gewöhnlicher Computer', da, a, GRAU, da >= a], [1, 'Quantencomputer', db, b, BLAU, fertig]]) {
    const m = w / 2 + i * (s / 2 + 15), x = m - s / 2; schrift(g, name, m, y - 22, min(21, s / 7.6)); feld(g, x, y, s, n, N === 4 && i < 0 ? floor(k + .5) : k, farbe); schrift(g, zahl(ende ? wert : floor(k)), m, y + s + 27, 32, ende ? GUT : INK, 700); schrift(g, wert === 1 ? 'Prüfung, gefunden' : ende ? 'Prüfungen, gefunden' : 'Prüfungen', m, y + s + 52, 16, LEISE, 500);
  }
  if (fertig && N >= 10000) { const x = w / 2 + 15, k = min(1, (t - 4 * b / a) * 2); g.globalAlpha = max(0, k); g.strokeStyle = GUT; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * .39, y + 44); g.lineTo(x + s * .39, y + 9); g.moveTo(x + s * .39 - 7, y + 17); g.lineTo(x + s * .39, y + 9); g.lineTo(x + s * .39 + 7, y + 17); g.stroke(); schrift(g, 'nur dieser Strich!', x + s / 2, y + 60, min(20, s / 7.6), GUT); g.globalAlpha = 1; }
}
const kugel = (g, x, y, r, f) => { const v = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); v.addColorStop(0, '#fff'); v.addColorStop(.35, f); v.addColorStop(1, '#0a1530'); g.fillStyle = v; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const SINN = [['Neue Stoffe berechnen', 'Medikamente, Akkus: Auch Moleküle', 'folgen den Gesetzen der Wellen.', GUT], ['Geheimcodes knacken', 'Woran gewöhnliche Computer scheitern,', 'könnte er in Tagen schaffen.', GUT], ['Filme, Spiele, Texte', 'Hier bringt er keinen Vorteil.', '', '#ff8d7a']];
export function wozu(g, w, h, t) {
  const b = min(w - 20, 560), z = min(h / 3, 150), x0 = (w - b) / 2, y0 = (h - 3 * z) / 2, gr = min(1.25, max(.8, b / 350)); SINN.forEach(([titel, u, v, f], i) => {
    const k = min(1, max(0, t * 1.6 - i * .5)), y = y0 + i * z, m = y + z / 2, x = x0 + 50 * gr; g.globalAlpha = k; g.fillStyle = FELD; g.strokeStyle = f; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0, y + 5, b, z - 10, 12); g.fill(); g.stroke();
    if (i === 0) { const p = [[0, 0, 13, '#ff7a6b'], ...[0, 1, 2, 3].map(j => { const q = j * PI / 2 + .5 + .12 * sin(t * 3 + j * 2), r = 25 + 3 * sin(t * 4 + j * 1.7); return [cos(q) * r, sin(q) * r, 8, BLAU]; })]; g.strokeStyle = '#c9d5f7'; g.lineWidth = 3; for (const q of p.slice(1)) { g.beginPath(); g.moveTo(x, m); g.lineTo(x + q[0], m + q[1]); g.stroke(); } for (const q of [...p.slice(1), p[0]]) kugel(g, x + q[0], m + q[1], q[2], q[3]); }
    if (i === 1) { const auf = min(1, max(0, (t % 5 - 1.6) * 2)); g.strokeStyle = '#d3dae2'; g.lineWidth = 6; g.lineCap = 'round'; g.save(); g.translate(x + 12, m - 6); g.rotate(auf * .6); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -8); g.arc(-12, -8, 12, 0, PI, true); if (auf < .1) g.lineTo(-24, 0); g.stroke(); g.restore(); g.fillStyle = '#e9b85a'; g.beginPath(); g.roundRect(x - 21, m - 6, 42, 32, 6); g.fill(); g.fillStyle = '#0b1534'; g.beginPath(); g.arc(x, m + 8, 5, 0, 7); g.fill(); g.fillRect(x - 2, m + 8, 4, 10); }
    if (i === 2) { g.strokeStyle = LEISE; g.lineWidth = 3; g.fillStyle = '#1d2f5e'; g.beginPath(); g.roundRect(x - 24, m - 20, 48, 31, 4); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 31, m + 19); g.lineTo(x + 31, m + 19); g.stroke(); g.fillStyle = LEISE; g.beginPath(); g.moveTo(x - 6, m - 13); g.lineTo(x + 9, m - 4.500); g.lineTo(x - 6, m + 4); g.fill(); }
    const tx = x0 + 98 * gr; schrift(g, titel, tx, m - (v ? 23 : 12) * gr, 23 * gr, f, 700, 'left'); schrift(g, u, tx, m + (v ? 3 : 14) * gr, 17 * gr, INK, 500, 'left'); if (v) schrift(g, v, tx, m + 24 * gr, 17 * gr, INK, 500, 'left'); g.globalAlpha = 1;
  });
}
// Nach k Runden (prüfen und überlagern) bei einer Million Codes: Stärke der richtigen Welle und jeder einzelnen falschen. Genaue Formel nach Grover.
export const MIO = 1000000, WINKEL = Math.asin(1 / 1000);
export const richtig = k => sin((2 * k + 1) * WINKEL), falsch = k => cos((2 * k + 1) * WINKEL) / sqrt(MIO - 1);
const prozent = p => (p >= .9995 ? '100' : (p * 100).toFixed(1).replace('.', ',')) + NB + '%';
export function wachsen(g, w, h, k, t) {
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 430), y0 = (h - hh) / 2, oben = hh * .56, a = richtig(k), p = a * a; g.lineJoin = 'round';
  const kasten = (y, hoch, titel, f) => { g.fillStyle = FELD; g.strokeStyle = f; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0, y, b, hoch, 12); g.fill(); g.stroke(); schrift(g, titel, x0 + 14, y + 19, 19, f === RAND ? LEISE : f, 600, 'left'); };
  const welle = (m, amp, f) => { g.beginPath(); for (let x = 14; x <= b - 14; x += 2) g.lineTo(x0 + x, m - amp * sin(x / b * 7 * PI - t * 2)); g.save(); g.strokeStyle = f; g.lineWidth = 9; g.globalAlpha = .18; g.stroke(); g.globalAlpha = 1; g.lineWidth = 3.2; g.stroke(); g.restore(); };
  kasten(y0, oben, 'Welle des richtigen Codes', GUT); schrift(g, prozent(p), x0 + b - 14, y0 + 21, 26, p > .99 ? GUT : INK, 700, 'right'); const m = y0 + 34 + (oben - 40) / 2; welle(m, a * ((oben - 40) / 2 - 7), p > .99 ? GUT : BLAU);
  const y1 = y0 + oben + 8, r = (hh - oben - 8 - 8) / 2; kasten(y1, r, `Jede der 999${NB}999 falschen`, RAND); welle(y1 + r - 14, falsch(k) * ((oben - 40) / 2 - 7), BLAU);
  const y2 = y1 + r + 8; kasten(y2, r, `Gewöhnlicher Computer, ${k}${NB}${k === 1 ? 'Prüfung' : 'Prüfungen'}`, RAND); g.fillStyle = '#1d2f5e'; g.fillRect(x0 + 14, y2 + r - 19, b - 110, 8); g.fillStyle = GRAU; g.fillRect(x0 + 14, y2 + r - 19, max(k ? 1.5 : 0, (b - 110) * k / MIO), 8); schrift(g, (k / MIO * 100).toFixed(2).replace('.', ',') + NB + '%', x0 + b - 14, y2 + r - 15, 22, INK, 700, 'right');
}
// Schritt „Ja oder Nein“: derselbe Code geht einmal in den gewöhnlichen Computer und einmal als Welle in den Quantencomputer. t: Sekunden seit dem Einsetzen
const karte = (g, x, y, b, h, titel, f = RAND) => { g.fillStyle = FELD; g.strokeStyle = f; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x, y, b, h, 12); g.fill(); g.stroke(); schrift(g, titel, x + 14, y + 19, 19, LEISE, 600, 'left'); };
const pfeil = (g, x, y, l) => { g.strokeStyle = GRAU; g.lineWidth = 2.5; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.moveTo(x + l - 6, y - 5); g.lineTo(x + l, y); g.lineTo(x + l - 6, y + 5); g.stroke(); };
const VIOLETT = '#e9b8ff';
function kiste(g, x, y, b, h, zeilen, f) { g.fillStyle = '#1b2d5c'; g.strokeStyle = f; g.lineWidth = 2; g.beginPath(); g.roundRect(x - b / 2, y - h / 2, b, h, 10); g.fill(); g.stroke(); zeilen.forEach((z, i) => schrift(g, z, x, y + (i - (zeilen.length - 1) / 2) * 21, min(19, b / 3.7), INK, 600)); }
// Welle von x0 bis x1, die nach rechts läuft und bei „bis“ endet; um: umgedreht
function lauf(g, x0, x1, bis, m, a, t, um, f, anker) { if (bis <= x0) return; g.beginPath(); for (let x = x0; x <= min(x1, bis); x += 2) g.lineTo(x, m - (um ? -1 : 1) * a * sin((x - anker) / 46 * 2 * PI - t * 4)); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = f; g.save(); g.lineWidth = 9; g.globalAlpha *= .18; g.stroke(); g.restore(); g.lineWidth = 3.2; g.stroke(); }
export function jaNein(g, w, h, code, ja, t, uhr) {
  const b = min(w - 20, 560), x0 = (w - b) / 2, hh = min(h - 8, 400), y0 = (h - hh) / 2, h1 = hh * .38, h2 = hh - h1 - 8, m = w / 2, ks = min(104, b * .3), da = min(1, max(0, (t - .9) * 3)), wort = ja ? 'Ja' : 'Nein', f = ja ? GUT : INK;
  karte(g, x0, y0, b, h1, 'Gewöhnlicher Computer'); const y1 = y0 + 14 + h1 / 2 + 2, kh = min(58, h1 - 40); schrift(g, code, x0 + (b - ks) / 4 - 10, y1, 32, INK, 700); pfeil(g, m - ks / 2 - 34, y1, 24); kiste(g, m, y1, ks, kh, kh > 44 ? ['Passt', 'der Code?'] : ['Passt er?'], ja && da ? GUT : RAND); pfeil(g, m + ks / 2 + 10, y1, 24); g.globalAlpha = da; schrift(g, wort, x0 + b - (b - ks) / 4 + 10, y1, b < 320 ? 25 : 32, f, 700); g.globalAlpha = 1;
  const y2 = y0 + h1 + 8; karte(g, x0, y2, b, h2, 'Quantencomputer'); const y3 = y2 + 20 + (h2 - 48) / 2 + 2, a = min(38, (h2 - 62) / 2), vorn = x0 + 14 + t * 260, l = m - ks / 2 - 5, r = m + ks / 2 + 5, e = x0 + b - 14;
  lauf(g, x0 + 14, l, vorn, y3, a, uhr, false, BLAU, l); if (ja) { g.globalAlpha = .35; g.setLineDash([5, 6]); g.strokeStyle = BLAU; g.lineWidth = 2; g.beginPath(); for (let x = r; x <= min(e, vorn); x += 2) g.lineTo(x, y3 - a * sin((x - l) / 46 * 2 * PI - uhr * 4)); if (vorn > r) g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
  lauf(g, r, e, vorn, y3, a, uhr, ja, ja ? VIOLETT : BLAU, l); kiste(g, m, y3, ks, min(58, h2 - 60), min(58, h2 - 60) > 44 ? ['Passt', 'der Code?'] : ['Passt er?'], ja && vorn > m ? VIOLETT : RAND);
  const k = min(1, max(0, (vorn - e) / 60)); g.globalAlpha = k; schrift(g, code, x0 + (b - ks) / 4 + 4, y2 + h2 - 15, 20, LEISE, 600); schrift(g, ja ? 'umgedreht: Ja' : 'unverändert: Nein', e - 2, y2 + h2 - 15, 20, ja ? VIOLETT : LEISE, 600, 'right'); g.globalAlpha = 1;
}
// Schritt „schwierigerer Fall“: Welche Zahl von 0 bis 15 ergibt mit sich selbst malgenommen 169? Vier Quantenbits, genaue Grover-Rechnung.
export const ZIEL = 169, passt = x => x * x === ZIEL;
// Stärken nach s halben Runden: ungerade heißt geprüft (die passende ist umgedreht), gerade heißt überlagert
export function lage(s) { let z = Array(16).fill(.25); for (let k = 0; k < s; k++) if (k % 2) { const m = z.reduce((a, b) => a + b) / 16; z = z.map(a => 2 * m - a); } else z = z.map((a, x) => passt(x) ? -a : a); return z; }
// Was beim Überlagern zusammenkommt: Jede Zahl erhält von jeder anderen Welle ein Achtel, von der eigenen minus sieben Achtel. z: Stärken davor. Liefert Beiträge für die passende und für jede falsche.
export function beitraege(z) { const j = z.findIndex((_, x) => passt(x)), A = z[j], B = z[j ? 0 : 1]; return { gut: [15 * B / 8, -7 * A / 8], schlecht: [14 * B / 8, A / 8, -7 * B / 8] }; }
export const zellen = (w, h) => { const b = min(w - 20, 560), hh = min(h - 8, 420), oben = hh * .52; return { b, x0: (w - b) / 2, y0: (h - hh) / 2, hh, oben, c: b / 8, z: oben / 2 }; };
const komma = a => (a < 0 ? '\u2212' : '') + Math.abs(a).toFixed(2).replace('.', ',');
export function quadrat(g, w, h, wahl, schritt, t, tw, uhr) {                     // Sekunden: t seit dem letzten halben Schritt, tw seit dem Antippen einer Zahl
  const { b, x0, y0, hh, oben, c, z } = zellen(w, h), k = min(1, max(0, t / 1.1)), s = k * k * (3 - 2 * k), neu = lage(schritt), alt = schritt ? lage(schritt - 1) : neu;
  for (let i = 0; i < 16; i++) {
    const x = x0 + i % 8 * c, y = y0 + floor(i / 8) * z, a = alt[i] + (neu[i] - alt[i]) * s, p = neu[i] * neu[i], an = i === wahl, gut = passt(i) && schritt === 6, m = y + 20 + (z - 46) / 2, hub = (z - 50) / 2;
    g.fillStyle = FELD; g.strokeStyle = an ? '#ffffff' : gut ? GUT : schritt % 2 && passt(i) ? VIOLETT : RAND; g.lineWidth = an ? 2.5 : 1.3; g.beginPath(); g.roundRect(x + 2, y + 2, c - 4, z - 4, 7); g.fill(); g.stroke();
    g.beginPath(); for (let u = 6; u <= c - 6; u += 1.5) g.lineTo(x + u, m - a * hub * sin((u - 6) / (c - 12) * 3 * PI - uhr * 3)); g.strokeStyle = gut ? GUT : a < -.001 ? VIOLETT : BLAU; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; g.stroke();
    schrift(g, String(i), x + c / 2, y + z - 14, 20, an ? '#fff' : gut ? GUT : INK, 700); schrift(g, (p < .01 ? '<1' : round(p * 100)) + '%', x + c / 2, y + 14, min(16, c / 2.5), gut ? GUT : LEISE, 600);
  }
  const y2 = y0 + oben + 6, h2 = hh - oben - 6;
  if (wahl < 0 && schritt && schritt % 2 === 0) return summe(g, x0, y2, b, h2, beitraege(alt), neu, t);
  schalter(g, x0, y2, b, h2, wahl < 0 && schritt ? 13 : wahl, wahl < 0 ? t : tw, uhr);
}
// Prüfung als Reihenschaltung (Vergleich): Oben die Ziffern von Zahl mal Zahl, unten die der 169. Gleiche Ziffern schließen ihren Schalter. Nur wenn alle acht zu sind, kommt der Strom bis zur Welle und bremst sie um eine halbe Schwingung.
export const dual = n => n.toString(2).padStart(8, '0');
const ROT = '#ff8d7a', stufen = (t, a, d) => { const k = min(1, max(0, (t - a) / d)); return k * k * (3 - 2 * k); };
function schalter(g, x0, y, b, h, n, t, uhr) {                                   // t: Sekunden seit dem Antippen
  const da = n >= 0, A = da ? dual(n * n) : '????????', Z = dual(ZIEL), zu = [...Z].map((v, i) => A[i] === v), offen = zu.indexOf(false), ja = da && offen < 0, sx = x0 + 60, wb = max(66, b * .2), c = (x0 + b - 12 - wb - 10 - sx) / 8, q = min(c - 4, 24, (h - 72) / 2), y1 = y + 35 + q / 2, y3 = y + h - 9 - q / 2, m = (y1 + y3) / 2;
  const fluss = stufen(t, 1.9, .5), brems = ja ? stufen(t, 2.4, 1.2) : 0, wx = x0 + b - 12 - wb;
  karte(g, x0, y, b, h, 'Gleiche Ziffern schließen den Schalter', ja && fluss === 1 ? GUT : RAND); schrift(g, da ? String(n * n) : '?', x0 + 14, y1, 20, INK, 700, 'left'); schrift(g, String(ZIEL), x0 + 14, y3, 20, LEISE, 700, 'left');
  const ziffer = (v, x, yy, f, grund) => { g.fillStyle = grund; g.strokeStyle = f; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - q / 2, yy - q / 2, q, q, 5); g.fill(); g.stroke(); schrift(g, v, x, yy + 1, q * .78, f, 700); };
  const ende = !da ? sx : offen < 0 ? wx : sx + offen * c + c * .24, draht = (a, e, f, w) => { if (e <= a) return; g.strokeStyle = f; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a, m); g.lineTo(e, m); g.stroke(); };
  draht(x0 + 26, sx + c * .24, GRAU, 2.5); g.fillStyle = FELD; g.strokeStyle = GRAU; g.lineWidth = 2.5; for (const [u, l] of [[x0 + 18, 9], [x0 + 25, 5]]) { g.beginPath(); g.moveTo(u, m - l); g.lineTo(u, m + l); g.stroke(); }      // Batterie
  for (let i = 0; i < 8; i++) {
    const x = sx + i * c, mi = x + c / 2, k = da ? stufen(t, .1 + i * .06, .2) : 1, hebel = da && zu[i] ? stufen(t, .8 + i * .1, .25) : 0, gesetzt = da && t > .8 + i * .1, f = !gesetzt ? LEISE : zu[i] ? GUT : ROT;
    g.globalAlpha = k; ziffer(A[i], mi, y1, f, gesetzt ? zu[i] ? '#17473a' : '#5a2530' : '#1b2d5c'); g.globalAlpha = 1; ziffer(Z[i], mi, y3, LEISE, '#1b2d5c');
    draht(x + c * .76, i < 7 ? x + c * 1.24 : wx, GRAU, 2.5); const w = -.75 * (1 - hebel), l = c * .52; g.strokeStyle = f; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + c * .24, m); g.lineTo(x + c * .24 + l * cos(w), m + l * sin(w)); g.stroke(); g.fillStyle = f; for (const u of [.24, .76]) { g.beginPath(); g.arc(x + c * u, m, 2.6, 0, 7); g.fill(); }
  }
  if (da && fluss > 0) { const e = x0 + 28 + (ende - x0 - 28) * fluss; g.save(); g.globalAlpha = .4; draht(x0 + 28, e, GUT, 7); g.restore(); g.fillStyle = '#fff'; for (let u = x0 + 28 + uhr * (ja ? 60 : 0) % 20; u < e; u += 20) { g.beginPath(); g.arc(u, m, 2.4, 0, 7); g.fill(); } }
  const we = x0 + b - 12, am = min(20, h * .13), kurve = (ph, f, breit) => { g.beginPath(); for (let u = wx + 4; u <= we; u += 1.5) g.lineTo(u, m - am * sin((u - wx - 4) / (we - wx - 4) * 3.4 * PI - uhr * 4 + ph)); g.strokeStyle = f; g.lineWidth = breit; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  if (brems) { g.save(); g.globalAlpha = .45; g.setLineDash([4, 5]); kurve(0, BLAU, 1.8); g.restore(); } g.globalAlpha = da ? 1 : .4; kurve(PI * brems, brems > .5 ? VIOLETT : BLAU, 3.2); g.globalAlpha = da && t > 2.4 ? 1 : 0; schrift(g, ja ? 'umgedreht' : 'bleibt', (wx + we) / 2 + 2, m + am + 16, 17, ja ? VIOLETT : LEISE, 600); g.globalAlpha = 1;
}
// Beiträge als Balken: nach rechts, was dafür schwingt, darunter zurück, was dagegen schwingt. Übrig bleibt die neue Stärke.
function summe(g, x0, y, b, h, teile, neu, t) {
  karte(g, x0, y, b, h, 'Alle Teile zusammengezählt'); const lx = x0 + 14, bx = x0 + 84, br = b - 84 - 66, zh = (h - 32) / 2, dick = min(15, zh * .27);
  [['Die 13', teile.gut, neu[13], GUT], ['Andere', teile.schlecht, neu[0], INK]].forEach(([name, l, erg, f], r) => {
    const m = y + 30 + zh * (r + .5), k = min(1, max(0, (t - .2 - r * .5) * 1.4)), plus = l.filter(v => v > 0), minus = l.filter(v => v < 0); schrift(g, name, lx, m, 18, r ? LEISE : GUT, 600, 'left'); let u = 0;
    for (const v of plus) { g.fillStyle = BLAU; g.fillRect(bx + u * br, m - dick - 1, max(0, v * br * k - 2), dick); u += v; } const ganz = u; for (const v of minus) { g.fillStyle = VIOLETT; g.fillRect(bx + (ganz + (u + v - ganz) * 1) * br + (1 - k) * -v * br, m + 2, max(0, -v * br * k - 2), dick); u += v; }
    g.strokeStyle = GRAU; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx - 1, m - dick - 5); g.lineTo(bx - 1, m + dick + 6); g.stroke(); g.globalAlpha = k; schrift(g, '= ' + komma(erg), x0 + b - 12, m, 22, f, 700, 'right'); g.globalAlpha = 1;
  });
}
