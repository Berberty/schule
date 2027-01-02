// Der Entwurf: alles, was man am Auto wählen kann, in einem Stück. Dazu fertige Entwürfe, Würfeln und die Prüfung, ob sich das Blech noch biegen lässt.
import { NULL, REGLER, ZUEGE, biege, ziehe, mitRad, ort, kern } from './form.js';
import { BAU, GRUND } from './bauformen.js';
import { FARBEN as C, MUSTER, ART, METALL, GLAS, GRUNDFARBE } from './farben.js';
const { min, max, abs, hypot, random, round } = Math, NAMEN = Object.keys(REGLER);
export const neu = (o = {}) => ({ ziel: { ...NULL, ...o.ziel }, zug: (o.zug || []).map(q => [...q]), bau: { ...GRUND, ...o.bau }, farbe: { ...GRUNDFARBE, ...o.farbe } }), kopie = D => JSON.parse(JSON.stringify(D));
export const meter = z => Object.fromEntries(NAMEN.map(n => [n, z[n] / 100])), formVon = (ziel, zug) => { const w = meter(ziel); return { w, Z: zug, R: mitRad(w, zug) }; };
// ---------- Fertige Entwürfe ----------
const K = Object.fromEntries(NAMEN.map(n => [n, 0]));
export const VORLAGEN = {
  original: ['Original', {}],
  klassiker: ['Klassiker', { ziel: K, farbe: { lack: C.tuerkis, zweit: C.creme, muster: 'pfeil', leder: C.creme } }],
  kreuzer: ['Kreuzer', { ziel: { ...K, strom: 20, haube: 24, front: 6, dach: -5, heck: 42, flossen: 24, breite: 14, kabine: 14 }, bau: { leuchte: 'drei', lampe: 'vier' }, farbe: { lack: C.rosa, zweit: C.weiss, muster: 'dach', leder: C.weiss } }],
  keil: ['Keil', { ziel: { haube: 6, front: 20, scheibe: -24, dach: -11, heck: -16, keil: 12, breite: 18, schmal: 14, flossen: -6, rad: 3, strom: 20 }, bau: { lampe: 'klapp', grill: 'zu', stoss: 'lack', leuchte: 'band', felge: 'stern', reifen: 'schwarz', spoiler: 'fluegel', zier: 'ohne', auspuff: 'seite' }, farbe: { lack: C.orange, zweit: C.schwarz, muster: 'unten', felge: 'schwarz', metall: 'schwarz', glas: 'dunkel', leder: C.schwarz } }],
  kombi: ['Kombi', { ziel: { kombi: -56, kabine: 22, dach: 4, heck: -12, strom: 0, scheibe: -6, flossen: -6, tief: 2 }, bau: { dach: 'traeger', felge: 'loch', leuchte: 'saeule' }, farbe: { lack: C.gruen, zweit: C.creme, muster: 'dach', leder: C.braun } }],
  kugel: ['Kugel', { ziel: { haube: -8, front: 14, heck: -18, kabine: -8, dach: 18, strom: 45, breite: 4, flossen: -6, scheibe: 4, tief: 4 }, zug: [[1.5, .9, 0, .04, .12, 0, .9], [-2.1, .95, 0, -.05, .12, 0, .8]], bau: { grill: 'zu', zier: 'wenig', felge: 'scheibe' }, farbe: { lack: C.himmel, zweit: C.weiss, muster: 'punkte', leder: C.creme } }],
  rallye: ['Rallye', { ziel: { haube: 8, heck: -10, tief: 8, rad: 4, dach: 2, strom: 10, flossen: -6 }, bau: { lampe: 'vier', grill: 'rauten', haube: 'nuestern', felge: 'zehn', reifen: 'schwarz', spoiler: 'lippe', stoss: 'lack', zier: 'ohne' }, farbe: { lack: C.weiss, zweit: C.rot, muster: 'streifen', felge: 'gold', leder: C.rot, nummer: 27 } }],
  feuer: ['Feuerstuhl', { ziel: { haube: 40, dach: -12, kabine: -6, heck: -10, tief: -4, rad: 5, taille: 8, strom: 30, scheibe: -10 }, bau: { haube: 'hutze', auspuff: 'seite', grill: 'waben', felge: 'stern', dach: 'offen', zier: 'wenig' }, farbe: { lack: C.schwarz, zweit: C.orange, muster: 'flammen', leder: C.rot } }],
  strom: ['Gleiter', { ziel: { haube: -4, front: 16, kabine: 30, kombi: -30, scheibe: -22, heck: -10, strom: 60, flossen: -6, rad: 4, schmal: 8, dach: 2 }, bau: { lampe: 'schlitz', grill: 'zu', stoss: 'lack', leuchte: 'band', felge: 'scheibe', reifen: 'schwarz', dach: 'glas', zier: 'ohne', spoiler: 'lippe' }, farbe: { lack: C.silber, art: 'metallic', glas: 'dunkel', leder: C.weiss, metall: 'schwarz' } }] };
// ---------- Lässt sich das biegen? ----------
// Messpunkte im ganzen Auto und dicht um die Räder. Wird das Blech irgendwo fast flach gedrückt, geht es nicht weiter: So schiebt sich nie ein Teil durch ein anderes
let PUNKTE = []; export const messe = P => { PUNKTE = P; for (const x of [1.40, -1.36]) for (const r of [.43, .48, .53, .58, .63]) for (let i = 0; i < 12; i++) for (const q of [.50, .70, .88]) { const w = -.3 + (Math.PI + .6) * i / 11; PUNKTE.push([x + r * Math.cos(w), .345 + r * Math.sin(w), q]); } };
const E = .012, dets = f => PUNKTE.map(p => { const a = ort(p, f.w, f.Z, f.R), b = ort([p[0] + E, p[1], p[2]], f.w, f.Z, f.R), c = ort([p[0], p[1] + E, p[2]], f.w, f.Z, f.R), d = ort([p[0], p[1], p[2] + E], f.w, f.Z, f.R), u = b.map((v, i) => (v - a[i]) / E), v = c.map((q, i) => (q - a[i]) / E), w = d.map((q, i) => (q - a[i]) / E); return u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]); });
let merk = null; export function baubar(ziel, zug, hart = .16) {
  const k = JSON.stringify(ziel); if (merk?.k !== k) merk = { k, d: dets(formVon(ziel, [])) }; const f = formVon(ziel, zug); for (const d of merk.d) if (d < .06) return false; if (!zug.length) return true; for (const p of PUNKTE) { const o = ort(p, f.w, f.Z, f.R); if (abs(o[2]) > 1.45 || o[1] > 2.3 || abs(o[0]) > 3.9) return false; } const d = dets(f); return d.every((v, i) => v > hart * min(1, merk.d[i]));
}
// Ein Zug von c um d (Meter) mit Halbmesser R, in so viele Schritte geteilt, dass sich nichts faltet. Gibt die neue Liste oder null, wenn sie voll ist
export function zugVon(alt, c, d, R) {
  const n = max(1, Math.ceil(hypot(...d) / (.40 * R))), b = kern(0, 0, 2 * c[2], R), s = [d[0] / (1 + b), d[1] / (1 + b), d[2] * (1 - b) ** .5]; const Z = alt.map(q => q); for (let i = 0; i < n; i++) Z.push([...c.map((v, k) => v + d[k] * i / n), ...s.map(v => v / n), R].map(v => round(v * 1e3) / 1e3)); return Z.length > ZUEGE ? fasse(Z) : Z;
}
// Platz schaffen: benachbarte Züge mit gleicher Größe zusammenlegen
function fasse(Z) { Z = Z.map(q => [...q]); while (Z.length > ZUEGE) { let best = 9, a = -1; for (let i = 0; i + 1 < Z.length - 4; i++) { const p = Z[i], q = Z[i + 1], k = hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / min(p[6], q[6]) + abs(p[6] / q[6] - 1); if (k < best) { best = k; a = i; } } const p = Z[a], q = Z[a + 1]; if (a < 0 || best > .9) return null; Z.splice(a, 2, [0, 1, 2].map(i => (p[i] + q[i]) / 2).concat([3, 4, 5].map(i => p[i] + q[i]), (p[6] + q[6]) / 2)); } return Z; }
// ---------- Würfeln ----------
const aus = l => l[random() * l.length | 0], hsl = (h, s, l) => { const f = n => { const k = (n + h * 12) % 12; return round(255 * (l - s * min(l, 1 - l) * max(-1, min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return `#${f(0)}${f(8)}${f(4)}`; };
const GRIFF = [[1.7, .95, 0], [.1, 1.5, 0], [-1.0, 1.35, 0], [-2.0, .95, 0], [2.2, .7, 0], [.1, .6, .92], [1.4, .9, .8], [-1.6, .95, .8], [-2.3, .8, .5], [.9, 1.0, .6]];
export function wuerfle() {
  for (let v = 0; v < 40; v++) {
    const D = neu(); for (const n of NAMEN) if (n !== 'wind') { const [, a, b] = REGLER[n], k = random() < .25 ? 0 : (random() + random() - 1) * .95, m = n === 'strom' ? 35 : NULL[n]; D.ziel[n] = round(k > 0 ? m + (b - m) * k : m + (m - a) * k); }
    for (let i = random() * 4 | 0; i > 0; i--) { const c = ziehe(biege(aus(GRIFF), meter(D.ziel)), D.zug), R = .45 + random() * .6, d = [0, 1, 2].map(() => (random() - .5) * .42 * R); D.zug = zugVon(D.zug, c, d, R); }
    for (const n in BAU) D.bau[n] = aus(Object.keys(BAU[n][1])); const h = random(), bunt = random(), F = D.farbe; F.lack = bunt < .2 ? aus([C.schwarz, C.weiss, C.silber, C.grau]) : hsl(h, .55 + random() * .4, .18 + random() * .4); F.zweit = random() < .5 ? aus([C.creme, C.weiss, C.schwarz, C.silber]) : hsl((h + aus([.08, .42, .5, .58])) % 1, .7, .3 + random() * .35); F.muster = random() < .3 ? 'ohne' : aus(Object.keys(MUSTER)); F.art = aus(Object.keys(ART)); F.leder = random() < .5 ? F.zweit : hsl(random(), .6, .25 + random() * .3); F.felge = aus(Object.keys(METALL)); F.metall = random() < .6 ? 'chrom' : aus(Object.keys(METALL)); F.glas = aus(Object.keys(GLAS)); F.nummer = random() < .12 ? 1 + (random() * 99 | 0) : 0;
    if (baubar(D.ziel, D.zug, .3)) return D;
  } return neu();
}
// ---------- Entwurf als kurzer Text für die Adresse. Beim Lesen wird jeder Wert geprüft ----------
export const packe = D => { const z = NAMEN.map(n => D.ziel[n]), b = Object.keys(BAU).map(s => Object.keys(BAU[s][1]).indexOf(D.bau[s])), F = D.farbe, f = [F.lack, F.zweit, F.leder].map(c => c.slice(1)).concat([MUSTER, ART, METALL, METALL, GLAS].map((l, i) => Object.keys(l).indexOf(F[['muster', 'art', 'felge', 'metall', 'glas'][i]])), F.nummer); return [z.join('.'), b.join('.'), f.join('.'), D.zug.map(q => q.map(v => round(v * 1e3)).join('.')).join('_')].join('~'); };
export function entpacke(s) {
  const [z, b, f, g] = decodeURIComponent(s).split('~').map(q => q || ''), D = neu(), zahl = (v, a, o) => { const n = +v; return Number.isFinite(n) ? max(a, min(o, n)) : null; }; if (f === undefined) return null; const Z = z.split('.'), B = b.split('.'), F = f.split('.');
  NAMEN.forEach((n, i) => { const v = zahl(Z[i], REGLER[n][1], REGLER[n][2]); if (v !== null && Z[i] !== '' && Z[i] !== undefined) D.ziel[n] = v; }); Object.keys(BAU).forEach((n, i) => { D.bau[n] = Object.keys(BAU[n][1])[B[i]] || D.bau[n]; }); ['lack', 'zweit', 'leder'].forEach((n, i) => { if (/^[0-9a-f]{6}$/i.test(F[i])) D.farbe[n] = '#' + F[i]; }); [['muster', MUSTER], ['art', ART], ['felge', METALL], ['metall', METALL], ['glas', GLAS]].forEach(([n, l], i) => { D.farbe[n] = Object.keys(l)[F[3 + i]] || D.farbe[n]; }); D.farbe.nummer = round(zahl(F[8], 0, 99) || 0);
  D.zug = (g || '').split('_').filter(Boolean).slice(0, ZUEGE).map(q => q.split('.').map(v => zahl(v, -4000, 4000) / 1e3)).filter(q => q.length === 7 && q.every(Number.isFinite) && q[6] >= .1); return baubar(D.ziel, D.zug, .05) ? D : null;
}
