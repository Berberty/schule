// Zeichnungen als SVG: Zifferblätter, Reste nach langer Zeit, Kristallbild, Uhrenvergleich, Vesuv, Blei-Gerade. Alles selbst gezeichnet.
import * as P from './physik.js';
import { FARBE } from './szene.js';
const { PI, sin, cos, round, min, max, abs } = Math, z = P.zahl, E = '\u00a0', GRAU = '#9fb0da', INK = '#f4f7ff', ARGON = '#c79bff';
const t = (x, y, s, o = {}) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${o.f || INK}" font-size="${o.g || 16}" font-weight="${o.b || 500}" text-anchor="${o.a || 'start'}"${o.k ? ` class="${o.k}"` : ''}>${s}</text>`;
const li = (a, b, c, d, f = '#33478a', w = 1.5, m = '') => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" ${m}/>`;
const pu = (x, y, r, f, m = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${f}" ${m}/>`;
const rahmen = (w, h, s, l) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${l}">${s}</svg>`;

/** Zifferblatt: eine Umdrehung ist voll (Ma), der Zeiger steht bei t. */
export function uhrbild(a, voll, farbe, mitte = '') {
  const w = min(.999, a / voll) * 2 * PI, p = (r, v) => `${(r * sin(v)).toFixed(2)} ${(-r * cos(v)).toFixed(2)}`; let s = `<circle r="46" fill="#0d1a3a" stroke="${farbe}" stroke-width="3"/>`;
  if (w > .01) s += `<path d="M0 0L${p(41, 0)}A41 41 0 ${w > PI ? 1 : 0} 1 ${p(41, w)}Z" fill="${farbe}" opacity=".28"/>`; for (let i = 0; i < 12; i++) s += `<path d="M${p(i % 3 ? 39 : 35, i * PI / 6)}L${p(43, i * PI / 6)}" stroke="${INK}" stroke-width="${i % 3 ? 1.6 : 3}" opacity=".8"/>`;
  return `<svg class="zb" viewBox="-50 -50 100 100" aria-hidden="true">${s}<path d="M${p(-7, w)}L${p(34, w)}" stroke="${farbe}" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="${INK}"/>${mitte}</svg>`;
}
/** Was bleibt übrig? Kreise für C14 und Uran-238 nach drei Zeiten. */
export function reste() {
  const sp = [['5700 Jahre', 5700], ['50\u202f000 Jahre', 5e4], ['100 Mio. Jahre', 1e8]], k = (x, y, a, f) => { const w = a * 2 * PI, r = 34; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#0b1534" stroke="${f}" stroke-width="2"/>` + (a > .9999 ? pu(x, y, r, f) : a < .0001 ? '' : `<path d="M${x} ${y}v${-r}A${r} ${r} 0 ${w > PI ? 1 : 0} 1 ${(x + r * sin(w)).toFixed(2)} ${(y - r * cos(w)).toFixed(2)}Z" fill="${f}"/>`); };
  let s = ''; sp.forEach(([n, j], i) => { const x = 98 + i * 92, c = 2 ** (-j / 5700), u = 2 ** (-j / 4.4683e9); s += t(x, 16, n, { a: 'middle', g: 15 }) + k(x, 62, c, '#8fb4ff') + t(x, 114, c < 1e-6 ? 'nichts' : c < .01 ? '0,2' + E + '%' : '50' + E + '%', { a: 'middle', b: 700 }) + k(x, 164, u, FARBE.a) + t(x, 216, u > .9999 ? '100' + E + '%' : z(100 * u, 1) + E + '%', { a: 'middle', b: 700 }); });
  s += t(0, 67, 'C14', { b: 700, f: '#8fb4ff', g: 18 }) + t(0, 160, 'Uran-', { b: 700, f: FARBE.a, g: 18 }) + t(0, 180, '238', { b: 700, f: FARBE.a, g: 18 });
  return `<svg class="breit" viewBox="0 0 326 224" role="img" aria-label="Von C14 ist nach 5700 Jahren die Hälfte da, nach 50000 Jahren 0,2 Prozent, nach 100 Millionen Jahren nichts. Von Uran-238 sind dann noch 98,5 Prozent da.">${s}</svg>`;
}
/** Zwölf Kristalle: waagrecht das Alter, je Zeile ein Kristall. n: wie viele schon da sind. */
export function kristallbild(w, h, n) {
  const K = P.UNTEN, l = 30, r = w - 58, o = 26, z0 = (h - o - 6) / 12, x = a => l + (r - l) * a / 1550; let s = t(8, 15, 'Millionen Jahre. Punkt: Uhr 1, Ring: Uhr 2', { f: GRAU, g: 15 }) + t(w - 6, 15, w < 380 ? '2022' : 'Ramezani 2022', { f: GRAU, g: 15, a: 'end' }); const kr = (y, k) => { const q = min(1, z0 / 30) * 11.5, c = ['#d9a070', '#c98f5e', '#b97c55', '#e0b080'][k % 4]; return `<g transform="translate(15 ${y.toFixed(1)}) rotate(${(k * 47) % 30 - 12}) scale(${q.toFixed(2)})"><path d="M-.42-.62L0-1.05L.42-.62V.62L0 1.05L-.42.62Z" fill="${c}"/><path d="M.1-.62L0-1.05L.42-.62V.62L0 1.05L.1.62Z" fill="#7d4f30" opacity=".55"/></g>`; };
  K.forEach((k, i) => { if (i >= n) return; const y = o + z0 * (i + .5), xx = x(k.a); s += '<g>' + kr(y, i) + li(l, y, xx, y, '#5d74bd', min(9, z0 * .34)) + pu(xx, y, min(8, z0 * .33), FARBE.a) + `<circle cx="${x(k.b).toFixed(1)}" cy="${y.toFixed(1)}" r="${min(11, z0 * .44).toFixed(1)}" fill="none" stroke="${FARBE.b}" stroke-width="2.5"/>` + t(xx + 16, y + 5.5, z(k.a, k.a < 100 ? 1 : 0), { g: 17, b: 700 }) + '</g>'; });
  return rahmen(w, h, s, 'Zwölf Kristalle nach Alter: drei jüngste bei 76,4 Millionen Jahren, die älteren bis 1545 Millionen Jahre');
}
/** Die jüngsten Kristalle einer Asche, vergrößert und mit Messfehler. n: so viele sind im Mittelwert (weiße Linie), da: so viele sind schon zu sehen, unten: Vergleichslinie [Alter, Name]. */
export function gruppenbild(w, h, K, { n, da = K.length, von, bis, marken, unten }) {
  const l = 12, r = w - 12, o = unten ? 48 : 30, u = h - 28, zz = (u - o) / K.length, x = a => l + (r - l) * (a - von) / (bis - von); let s = t(l, 15, 'Millionen Jahre', { f: GRAU, g: 15 }) + t(r, 15, 'Ramezani 2022', { f: GRAU, g: 15, a: 'end' });
  marken.forEach((a, i) => s += li(x(a), o, x(a), u, '#26386f', 1) + t(x(a), h - 8, z(a, a % 1 ? 1 : 0), { a: i ? i === marken.length - 1 && x(a) > r - 16 ? 'end' : 'middle' : x(a) < l + 16 ? 'start' : 'middle', f: GRAU, g: 15 })); s += li(l, u, r, u, '#7f93cf', 2);
  if (unten) s += li(x(unten[0]), o - 10, x(unten[0]), u, '#ffd9a8', 2.5, 'stroke-dasharray="3 6"') + t(x(unten[0]), o - 16, unten[1], { a: x(unten[0]) > w * .6 ? 'end' : 'middle', f: '#ffd9a8', g: 16, b: 600 });
  if (!da) s += t(w / 2, (o + u) / 2, 'obere Asche: ?', { a: 'middle', g: 24, b: 700 });
  if (n && da >= n) { const m = x(P.mittel(K.slice(0, n))); s += li(m, o, m, u, INK, 3); }
  K.forEach((k, i) => { if (i >= da) return; const y = o + zz * (i + .5), an = i < n; if (k.a > bis) { s += t(r, y + 6, `${z(k.a, 2)}${E}±${E}${z(k.da, 2)}${E}→`, { a: 'end', g: 17, b: 700, f: an ? INK : '#8fa0cf' }); return; } const f = an ? FARBE.a : '#8a6a5c', re = x(k.a + k.da) + 10 + 86 < r + 4; s += li(x(k.a - k.da), y, x(k.a + k.da), y, f, 4) + pu(x(k.a), y, 6.5, f, `stroke="#091130" stroke-width="1.5"`) + t(re ? x(k.a + k.da) + 10 : x(k.a - k.da) - 10, y + 6, `${z(k.a, 2)}${E}±${E}${z(k.da, 2)}`, { a: re ? 'start' : 'end', g: 17, b: 700, f: an ? INK : '#8fa0cf', k: 'rand' }); });
  return rahmen(w, h, s, 'Einzelne Kristalle mit Messfehler: ' + K.slice(0, da).map(k => z(k.a, 2)).join(', ') + ' Millionen Jahre');
}
/** Sieben Aschen, je mit Argon und Uran gemessen. an: angetippte Zeile. */
const AO = 58, AU = 30;
export const argonZeile = (h, y) => { const i = Math.floor((y - AO) / ((h - AO - AU) / 7)); return i >= 0 && i < 7 ? i : -1; };
export function argonbild(w, h, an = -1) {
  const l = 14, r = w - 14, x = a => l + (r - l) * (a - 73) / 4, o = AO, zz = (h - o - AU) / 7; let s = (an < 0 ? '' : `<rect x="2" y="${(o + zz * an).toFixed(1)}" width="${w - 4}" height="${zz.toFixed(1)}" rx="8" fill="#22356f"/>`) + t(r, 18.5, w < 300 ? '2022' : 'Ramezani 2022', { f: GRAU, g: 15, a: 'end' }) + pu(l + 7, 13, 7, ARGON) + t(l + 21, 18.5, 'Kalium-Argon', { g: 16 }) + pu(l + 135, 13, 7, FARBE.a) + t(l + 149, 18.5, 'Uran-Blei', { g: 16 });
  for (let a = 73; a <= 77; a++) s += li(x(a), o - 10, x(a), h - 24, '#26386f', 1) + t(x(a), h - 6, a, { a: a === 73 ? 'start' : a === 77 ? 'end' : 'middle', f: GRAU, g: 15 }); s += t(l, o - 18, 'Millionen Jahre', { f: GRAU, g: 15 }) + t(r, o - 18, 'Strich: Unsicherheit', { f: GRAU, g: 15, a: 'end' });
  P.PAARE.forEach(([n, a, da, u, du], i) => { const y = o + zz * (i + .5), d = min(6, zz * .2); s += li(x(a - da), y - d, x(a + da), y - d, ARGON, 3, 'opacity=".55"') + pu(x(a), y - d, 6, ARGON) + li(x(u - du), y + d, x(u + du), y + d, FARBE.a, 3) + pu(x(u), y + d, 6, FARBE.a) + t(a < 74.6 ? x(a + da) + 12 : x(a - da) - 12, y + 5, `Asche ${i + 1}`, { a: a < 74.6 ? 'start' : 'end', g: 15, f: '#cfd9f7' }); });
  return rahmen(w, h, s, 'Sieben Aschen, jede mit der Argon-Uhr und der Uran-Uhr gemessen. Die Punkte liegen fast übereinander, bei Asche 6 etwas weiter auseinander.');
}
/** Argon-Uhr gegen eine Zeit, die man ohne Radioaktivität kennt: oben der bekannte Wert, unten der gemessene, beide mit Fehlerbalken. */
function strahl(w, y, { von, bis, marken, unter, k, m }) {
  const l = 22, r = w - 22, x = a => l + (r - l) * (a - von) / (bis - von), kl = y - 62, me = y - 22; let s = li(l, y, r, y, '#7f93cf', 2); if (w < 300) marken = marken.filter((_, i) => i % 2 === 0); marken.forEach((a, i) => s += li(x(a), y - 5, x(a), y + 5, '#7f93cf', 2) + t(x(a), y + 23, z(a), { a: i ? i === marken.length - 1 ? 'end' : 'middle' : 'start', f: GRAU, g: 15 })); s += t(w / 2, y + 44, unter, { a: 'middle', f: GRAU, g: 15 });
  const zeile = (q, h, f) => (q.pm ? li(x(q.t - q.pm), h, x(q.t + q.pm), h, f, 4) + li(x(q.t - q.pm), h - 7, x(q.t - q.pm), h + 7, f, 3) + li(x(q.t + q.pm), h - 7, x(q.t + q.pm), h + 7, f, 3) : '') + pu(x(q.t), h, 8, f) + t(w / 2, h - 13, q.n, { a: 'middle', b: 700, g: 17, f, k: 'rand' }); return s + li(x(k.t), kl, x(k.t), y, INK, 1.5, 'stroke-dasharray="3 5" opacity=".6"') + zeile(k, kl, INK) + (m ? zeile(m, me, ARGON) : '');
}
export function vesuvbild(w, h, an) { return rahmen(w, h, strahl(w, h - 56, { von: 1700, bis: 2150, marken: [1700, 1800, 1900, 2000, 2100], unter: 'Alter in Jahren (Renne 1997)', k: { t: 1918, n: 'wirklich, 1997: 1918' + E + 'Jahre' }, m: an && { t: 1925, pm: 94, n: 'Argon-Uhr 1997: 1925' + E + '±' + E + '94' + E + 'Jahre' } }), 'Vesuv: wirklich 1918 Jahre, Argon-Uhr 1925 plus minus 94 Jahre'); }
/** Eisbohrkern mit Jahresschichten und dunkler Aschelage, darunter Zählung gegen Argon-Uhr. */
export function eisbild(w, h, an) {
  const y = 34, H = min(74, h * .2), l = 10, r = w - 10; let s = `<defs><linearGradient id="ei" x2="0" y2="1"><stop offset="0" stop-color="#7fa8c9"/><stop offset=".28" stop-color="#eaf6ff"/><stop offset=".6" stop-color="#b9d6ea"/><stop offset="1" stop-color="#4d7391"/></linearGradient><clipPath id="ek"><rect x="${l}" y="${y}" width="${r - l}" height="${H}" rx="10"/></clipPath></defs><g clip-path="url(#ek)"><rect x="${l}" y="${y}" width="${r - l}" height="${H}" fill="url(#ei)"/>`;
  for (let i = 0, x = l; x < r; i++) { const d = 7 + 4 * sin(i * 2.3) + 2 * sin(i * 5.1); s += `<rect x="${x.toFixed(1)}" y="${y}" width="${(d * .42).toFixed(1)}" height="${H}" fill="#2f5f86" opacity="${(.16 + .1 * sin(i * 3.7)).toFixed(2)}"/>`; x += d; } const a = l + (r - l) * .7; s += `<rect x="${a}" y="${y}" width="9" height="${H}" fill="#2a2a2e" opacity=".85"/></g>` + t(l, 20, h < 262 ? 'gezeichnet' : 'jede Schicht ein Jahr (gezeichnet)', { g: 16, b: 600 }) + t(a + 4, h < 262 ? 20 : y + H + 20, 'Asche aus Island', { g: 16, b: 600, a: 'middle' });
  return rahmen(w, h, s + strahl(w, min(h - 56, y + H + 190), { von: 52000, bis: 60000, marken: [52000, 54000, 56000, 58000, 60000], unter: 'Alter in Jahren', k: { t: 55380, pm: 2368, n: 'gezählt 2008: 55\u202f400' + E + '±' + E + '2400' }, m: an && { t: 56140, pm: 440, n: 'Argon-Uhr 2022: 56\u202f100' + E + '±' + E + '400' } }), 'Grönlandeis: 55400 Jahresschichten gezählt, Argon-Uhr 56100 Jahre');
}
export const METEORITEN = { canyon: ['Canyon Diablo', 9.46, 10.34], henbury: ['Henbury', 9.55, 10.38], forest: ['Forest City', 19.27, 15.95], modoc: ['Modoc', 19.48, 15.76], nuevo: ['Nuevo Laredo', 50.28, 34.86] }, ERDE = [19.0, 15.8];
const LW = w => max(134, min(200, w * .4));                                 // Breite der Lupe
/** Blei-Bild: gemessene Punkte. paar: zwei gewählte Steine, dazu Dreieck oder (gerade) die Linie durch beide. soll: hier müsste die Erde liegen. erde: gemessener Punkt vom Meeresgrund. Mit gerade kommt unten rechts eine Lupe dazu. */
export function bleibild(w, h, an, { paar = [], gerade, erde } = {}) {
  const l = 46, u = h - 40, r = w - 12, o = 12, x = a => l + (r - l) * a / 56, y = b => u - (u - o) * (b - 5) / 33, M = METEORITEN, BLAU = '#4aa3ff'; let s = `<defs><clipPath id="cl"><rect x="${l}" y="${o}" width="${r - l}" height="${u - o}"/></clipPath></defs>`;
  for (let a = 10; a <= 50; a += 10) s += li(x(a), o, x(a), u, '#26386f', 1) + t(x(a), u + 17, a, { a: 'middle', f: GRAU, g: 14 }); for (let b = 10; b <= 35; b += 5) s += li(l, y(b), r, y(b), '#26386f', 1) + (b % 10 ? '' : t(l - 6, y(b) + 5, b, { a: 'end', f: GRAU, g: 14 }));
  s += li(l, u, r, u, '#7f93cf', 2) + li(l, u, l, o, '#7f93cf', 2) + t(r, u + 35, 'Blei-206 je Blei-204 →', { a: 'end', f: FARBE.a, g: 15, b: 600 }) + t(l, u + 35, w < 330 ? '1956' : 'Patterson 1956', { f: GRAU, g: 14 }) + `<g transform="translate(14 ${o + 2}) rotate(-90)">${t(0, 0, h < 190 ? 'Blei-207' : 'Blei-207 je Blei-204 →', { a: 'end', f: FARBE.b, g: 15, b: 600 })}</g>`;
  const zwei = paar.length === 2, [p, q] = zwei ? [...paar].sort((a, b) => M[a][1] - M[b][1]).map(n => M[n]) : [], m = zwei ? (q[2] - p[2]) / (q[1] - p[1]) : 0, L = a => p[2] + m * (a - p[1]);
  if (zwei && !gerade && q[1] - p[1] > 5) s += `<path d="M${x(p[1]).toFixed(1)} ${y(p[2]).toFixed(1)}H${x(q[1]).toFixed(1)}V${y(q[2]).toFixed(1)}Z" fill="#ffffff" opacity=".1"/>` + li(x(p[1]), y(p[2]), x(q[1]), y(p[2]), FARBE.a, 4) + li(x(q[1]), y(p[2]), x(q[1]), y(q[2]), FARBE.b, 4) + t(q[1] < 25 ? (x(p[1]) + x(q[1])) / 2 : max((x(p[1]) + x(q[1])) / 2, x(p[1]) + 18 + 7 * p[0].length), y(p[2]) + 19, z(q[1] - p[1], 2), { a: 'middle', b: 700, g: 18, f: FARBE.a, k: 'rand' }) + (x(q[1]) + 52 < r ? t(x(q[1]) + 9, (y(p[2]) + y(q[2])) / 2 + 6, z(q[2] - p[2], 2), { b: 700, g: 18, f: FARBE.b, k: 'rand' }) : t(x(q[1]) - 9, (y(p[2]) + y(q[2])) / 2 + 22, z(q[2] - p[2], 2), { a: 'end', b: 700, g: 18, f: FARBE.b, k: 'rand' }));
  if (gerade) s += `<g clip-path="url(#cl)">${li(x(0), y(L(0)), x(60), y(L(60)), '#ffffff', 2.5)}</g>`;
  for (const n of an) s += pu(x(M[n][1]), y(M[n][2]), paar.includes(n) ? 8 : 6, paar.includes(n) ? '#7ff0a8' : '#ffffff', 'stroke="#0b1534" stroke-width="2"');
  const da = n => an.includes(n), name = (n, dx, dy, a, s1) => { s += t(x(M[n][1]) + dx, y(M[n][2]) + dy, s1, { a, g: 15, k: 'rand' }); }, beide = (a, b) => [a, b].filter(da).map(n => M[n][0]).join(', '), eng = h < 230;      // zwei Steine liegen je fast auf demselben Punkt
  const nenne = (k, dx, dy, a) => { s += t(x(k[1]) + dx, y(k[2]) + dy, k[0], { a, g: 15, b: 600, k: 'rand' }); };
  if (zwei && !gerade && q[1] - p[1] > 5) { const tief = q[1] < 25; if (tief && u - y(p[2]) < 44) nenne(p, l + 4 - x(p[1]), -12, 'start'); else nenne(p, -4, tief ? 38 : 19, 'start'); if (tief) nenne(q, 12, -4, 'start'); else nenne(q, -13, 4, 'end'); }
  else { if (da('canyon') || da('henbury')) name('canyon', 12, eng ? 5 : 18, 'start', beide('canyon', 'henbury')); if (da('forest') || da('modoc')) name('modoc', 12, eng ? 5 : 20, 'start', beide('forest', 'modoc')); if (da('nuevo') && (!gerade || x(50.28) - 105 > l + 7 + LW(w))) name('nuevo', -13, 4, 'end', M.nuevo[0]); }
  if (gerade) {                                                     // Lupe: hier liegen Erde, Forest City und Modoc dicht beisammen
    const W = LW(w), X = l + 7, Y = o + 4, H = min(150, y(L(56 * (X + W - l) / (r - l))) - 14 - Y), a0 = 17.9, a1 = 20.9, b0 = 15.2, b1 = 16.5, X_ = a => X + W * (a - a0) / (a1 - a0), Y_ = b => Y + H - H * (b - b0) / (b1 - b0), so = L(ERDE[0]); s += `<defs><clipPath id="lu"><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="9"/></clipPath></defs><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="9" fill="#101d47" stroke="#7f93cf" stroke-width="2"/><rect x="${x(a0).toFixed(1)}" y="${y(b1).toFixed(1)}" width="${(x(a1) - x(a0)).toFixed(1)}" height="${(y(b0) - y(b1)).toFixed(1)}" fill="none" stroke="#7f93cf" stroke-width="1.5"/>` + li(x(a0), y(b1), X + 6, Y + H, '#7f93cf', 1, 'opacity=".55"') + li(x(a1), y(b1), X + W - 6, Y + H, '#7f93cf', 1, 'opacity=".55"');
    s += `<g clip-path="url(#lu)">${li(X_(a0), Y_(L(a0)), X_(a1), Y_(L(a1)), '#ffffff', 2.5)}${li(X_(19), Y, X_(19), Y + H, BLAU, 1.5, 'stroke-dasharray="3 5"')}</g>`;
    for (const n of ['forest', 'modoc']) s += pu(X_(M[n][1]), Y_(M[n][2]), 5, paar.includes(n) ? '#7ff0a8' : '#ffffff') + t(X_(M[n][1]) + 9, Y_(M[n][2]) + (n === 'forest' ? 0 : 10), M[n][0], { g: 14, k: 'rand' });
    const d = Y_(ERDE[1]) - Y_(so), v = erde ? max(0, 19 - abs(d)) / 2 * (d < 0 ? -1 : 1) : 0; s += (H > 84 ? t(X + 8, Y + 19, 'Erde', { b: 700, g: 17, f: '#8fcbff' }) : '') + `<circle cx="${X_(19).toFixed(1)}" cy="${Y_(so).toFixed(1)}" r="8" fill="none" stroke="${BLAU}" stroke-width="3"/>` + t(X_(19) - 13, Y_(so) + 5 - v, z(so, 1), { a: 'end', b: 700, g: 17, f: '#8fcbff', k: 'rand' });
    if (erde) s += pu(X_(19), Y_(ERDE[1]), 6, BLAU, 'stroke="#fff" stroke-width="2"') + t(X_(19) - 13, Y_(ERDE[1]) + 5 + v, z(ERDE[1], 1), { a: 'end', b: 700, g: 17, f: INK, k: 'rand' }) + pu(x(ERDE[0]), y(ERDE[1]), 5, BLAU, 'stroke="#fff" stroke-width="1.5"');
  }
  return rahmen(w, h, s, 'Zwei Sorten Blei in fünf Meteoriten. ' + an.map(n => `${M[n][0]}: ${z(M[n][1], 2)} und ${z(M[n][2], 2)}`).join('. '));
}
/** Welcher Stein liegt im Blei-Bild an dieser Stelle (höchstens 34 Punkte entfernt)? */
export function bleiPunkt(w, h, px, py) { const a = Object.keys(METEORITEN).map(n => { const [, a, b] = METEORITEN[n]; return [Math.hypot(46 + (w - 58) * a / 56 - px, h - 40 - (h - 52) * (b - 5) / 33 - py), n]; }).sort((a, b) => a[0] - b[0]); return a[0][0] < 34 ? a[0][1] : null; }
/** Verdopplungstabelle: reihen aus P.zeile, r: gemessenes Verhältnis. Grün: noch zu wenig, rot: schon zu viel. */
export function tabelle(w, h, reihen, r, fertig) {
  const sp = [max(.13, 52 / w), .315, .465, .635, .80, .975].map(a => a * w), kopf = [['vor Mrd.', 'Jahren'], ['Uran-', '235'], ['Blei-', '207'], ['Uran-', '238'], ['Blei-', '206'], ['geteilt', '']], zz = min(34, (h - 84) / 8.1), o = 78; let s = t(w / 2, 19, `gemessen: ${z(r, 3)}`, { a: 'middle', b: 700, g: 20, f: '#ffc52e' });
  kopf.forEach(([a, b], i) => s += t(sp[i], 46, a, { a: 'end', f: i === 2 ? FARBE.b : i === 4 ? FARBE.a : GRAU, g: 15 }) + t(sp[i], 63, b, { a: 'end', f: i === 2 ? FARBE.b : i === 4 ? FARBE.a : GRAU, g: 15 })); s += li(4, 71, w - 4, 71, '#33478a', 1.5);
  const zeile = (q, i) => { const y = o + zz * (i + .5) + 6, zuviel = q && q.q > r, f = zuviel ? '#ff8d7a' : '#7ff0a8', n = q ? [z(q.t / 1000, 2), z(q.u, Number.isInteger(+q.u.toFixed(6)) ? 0 : 1), z(q.b7, Number.isInteger(+q.u.toFixed(6)) ? 0 : 1), z(q.u8), z(q.b6), z(q.q, q.q < .1 ? 3 : 3)] : ['0', '1', '0', '138', '0', '']; return n.map((v, k) => t(sp[k], y, v, { a: 'end', g: 18, b: k === 5 ? 700 : 500, f: k === 5 ? f : INK })).join(''); };
  s += zeile(null, 0).replace(/>0<\/text>/, '>heute</text>'); reihen.forEach((q, i) => s += zeile(q, i + 1)); if (fertig) { const i = reihen.length - 1; s += `<rect x="3" y="${(o + zz * i + 1).toFixed(1)}" width="${w - 6}" height="${(2 * zz - 2).toFixed(1)}" rx="8" fill="none" stroke="#ffffff" stroke-width="2"/>`; }
  return rahmen(w, h, s, 'Tabelle: ' + reihen.map(q => `vor ${z(q.t / 1000, 2)} Milliarden Jahren Verhältnis ${z(q.q, 3)}`).join(', '));
}
/** Weitere Uhren in Meteoriten, Alter in Milliarden Jahren mit Fehlerbalken. */
export function weitere() {
  const D = [['Uran → Blei', 4.5673, .0002, FARBE.a], ['Samarium → Neodym', 4.567, .024, '#8fd46a'], ['Rubidium → Strontium', 4.548, .058, '#ff9fc8'], ['Rhenium → Osmium', 4.580, .210, '#8fb4ff'], ['Kalium → Argon', 4.480, .030, ARGON]], x = a => 8 + 304 * (a - 4.3) / .5; let s = '';
  for (const a of [4.3, 4.4, 4.5, 4.6, 4.7, 4.8]) s += li(x(a), 4, x(a), 212, '#26386f', 1) + t(x(a), 230, z(a, 1), { a: a < 4.35 ? 'start' : a > 4.75 ? 'end' : 'middle', f: GRAU, g: 14 });
  D.forEach(([n, a, d, f], i) => { const y = 32 + i * 41; s += t(8, y - 12, n, { g: 15, f }) + t(312, y - 12, i ? `${z(a, 2)}${E}±${E}${z(d, 2)}` : z(a, 3), { g: 15, f, a: 'end', b: 700 }) + li(x(a - d), y, x(a + d), y, f, 4) + pu(x(a), y, 6.5, f); });
  return `<svg class="breit" viewBox="0 0 320 236" role="img" aria-label="Fünf verschiedene Uhren in Meteoriten: alle zwischen 4,48 und 4,58 Milliarden Jahren">${s}</svg>`;
}
