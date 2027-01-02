// Was man an der Tasse ändern kann: Gruppen, Regler, Auswahlen, Farben, Ausgangsformen, Würfeln, kurze Sätze. Nur Daten und kleine Helfer, kein Bild.
import { GRUND, WEITE, TON, HENKEL, baubar, pruefe } from './masse.js';
import { MUSTER, GETRAENK } from './glasur.js';
const { round, random, floor, min, max, abs } = Math, NB = '\u00a0', komma = (x, n = 1) => x.toFixed(n).replace('.', ','), cm = v => komma(v) + NB + 'cm', mm = v => komma(v, v < 10 ? 1 : 0) + NB + 'mm', pz = v => round(v * 100) + NB + '%', vz = v => (v > .004 ? '+' : '') + round(v * 100) + NB + '%', stufe = (...w) => v => w[min(w.length - 1, floor(v * w.length))];
export const GRUPPE = { vorlage: 'Ideen', probe: 'Probieren', form: 'Form', henkel: 'Henkel', fuss: 'Fuß', farbe: 'Glasur', muster: 'Muster' };
export const FARBEN = { '#f4f1ea': 'Weiß', '#efe3c8': 'Creme', '#b9c9b4': 'Seladon', '#7fb0a3': 'Meergrün', '#2f7f86': 'Türkis', '#2f6b8f': 'Blau', '#1f3566': 'Tiefblau', '#6d84b8': 'Lavendel', '#3c5a3a': 'Moos', '#8a8f45': 'Oliv', '#d9a441': 'Honig', '#e0b92f': 'Gelb', '#d0662f': 'Orange', '#9c2b23': 'Ochsenblut', '#c9808a': 'Rosa', '#6b4028': 'Kastanie', '#2a201c': 'Braunschwarz', '#1d1f24': 'Schwarz', '#8a8f98': 'Grau', '#cfc9bd': 'Stein' };
export const TEILF = {
  vorlage: { n: 'Vorlagen', bild: 1 }, variante: { n: 'Varianten', bild: 1 }, regal: { n: 'Mein Regal', bild: 1 }, hand: { n: 'Anfassen', probe: 1 }, schief: { n: 'Schief stellen', probe: 1, w: v => round(v) + '°' }, warten: { n: 'Abkühlen', probe: 1, w: v => round(v) + NB + 'min' },
  p: { n: 'Umriss ziehen', zieh: 1 }, h: { n: 'Höhe', w: cm }, b: { n: 'Weite', w: cm }, o: { n: 'Öffnung', w: pz }, u: { n: 'Unten', w: pz }, m: { n: 'Bauch', w: vz }, q: { n: 'Querschnitt', bild: 1, k: [['rund', 'rund'], ['oval', 'oval'], ['eckig', 'viereckig'], ['flach', 'Flächen'], ['riefen', 'Riefen'], ['bluete', 'Blüte']] }, qn: { n: 'Anzahl', w: v => round(v) + '' }, qt: { n: 'Stärke', w: pz }, drall: { n: 'Gedreht', w: v => abs(v) < .03 ? 'nein' : vz(v) }, rl: { n: 'Drehrillen', w: v => v < .03 ? 'keine' : pz(v) }, rn: { n: 'Rillenzahl', w: v => round(v) + '' }, w: { n: 'Wand', w: mm }, bd: { n: 'Boden', w: mm }, li: { n: 'Lippe', w: stufe('schmal', 'weich', 'rund') },
  henkel: { n: 'Bauart', bild: 1, k: [['ohr', 'Ohr'], ['ring', 'Ring'], ['eckig', 'eckig'], ['schwung', 'Schwung'], ['winkel', 'Winkel'], ['haken', 'offen'], ['zwei', 'zwei'], ['ohne', 'ohne']] }, hp: { n: 'Henkel ziehen', zieh: 1 }, hw: { n: 'Weite', w: cm }, ha: { n: 'Ansatz oben', w: pz }, hu: { n: 'Ansatz unten', w: pz }, hd: { n: 'Dicke', w: mm }, hb: { n: 'Breite', w: mm }, hk: { n: 'Rundung', w: stufe('kantig', 'weich', 'rund') },
  fuss: { n: 'Fuß', bild: 1, k: [['ring', 'Ring'], ['flach', 'ohne'], ['kugeln', 'Kugeln']] }, fh: { n: 'Fußhöhe', w: mm }, fb: { n: 'Fußbreite', w: pz }, teller: { n: 'Untertasse', bild: 1, k: [['ohne', 'ohne'], ['flach', 'flach'], ['tief', 'tief'], ['eckig', 'eckig']] }, tb: { n: 'Teller groß', w: cm },
  ga: { n: 'Glasur', farbe: 1 }, gi: { n: 'Innen', farbe: 1 }, gh: { n: 'Henkel', farbe: 1 }, th: { n: 'Eintauchen', w: v => v < .02 ? 'nicht' : pz(v) }, gt: { n: 'Zweite Glasur', farbe: 1 }, tl: { n: 'Nasen', w: v => v < .03 ? 'keine' : pz(v) }, gu: { n: 'Ton sichtbar', w: cm }, ton: { n: 'Ton', bild: 1, k: Object.entries(TON).map(([k, [n]]) => [k, n]) }, gm: { n: 'Glanz', w: stufe('matt', 'seidig', 'glänzend') }, rk: { n: 'Rand', bild: 1, k: [['ohne', 'ohne'], ['gold', 'Gold'], ['blau', 'Blau'], ['braun', 'Braun'], ['schwarz', 'Schwarz']] }, drink: { n: 'Getränk', bild: 1, k: Object.entries(GETRAENK).map(([k, [n]]) => [k, n]) },
  muster: { n: 'Muster', bild: 1, k: Object.entries(MUSTER) }, mf: { n: 'Farbe', farbe: 1 }, mg: { n: 'Größe', w: pz }, mz: { n: 'Lage', bild: 1, k: [['ganz', 'überall'], ['oben', 'oben'], ['mitte', 'Mitte'], ['unten', 'unten']] } };
export function liste(c, g) {                                                   // nur was bei dieser Bauart etwas bewirkt
  // Norbert, 02.01.2027: „Möglichst viele (aber nicht zu viele) Variationen“. Darum nur Regler, die man sofort sieht. Unten, Bauch und Ansatz zieht man direkt an den Punkten
  if (g === 'vorlage') return ['vorlage', 'variante', 'regal']; if (g === 'probe') return ['hand', 'schief', 'warten', 'drink'];
  if (g === 'form') return ['p', 'q', ['flach', 'riefen', 'bluete'].includes(c.q) && 'qn', ['eckig', 'flach', 'riefen', 'bluete'].includes(c.q) && 'drall', 'h', 'b', 'o', 'w', 'rl'].filter(Boolean);
  if (g === 'henkel') return c.henkel === 'ohne' ? ['henkel'] : ['henkel', 'hp', 'hw', 'hd', 'hb'];
  if (g === 'fuss') return ['fuss', c.fuss === 'ring' && 'fh', c.fuss !== 'flach' && 'fb', 'teller', c.teller !== 'ohne' && 'tb'].filter(Boolean);
  if (g === 'farbe') return ['ga', 'gi', c.henkel !== 'ohne' && 'gh', 'th', c.th > .01 && 'gt', 'rk', 'gm', 'ton', 'gu'].filter(Boolean);
  return ['muster', ...(c.muster === 'ohne' ? [] : ['mf', 'mg', 'mz'])];
}
export const weite = k => ({ schief: [0, 50], warten: [0, 60] }[k] || WEITE[k]), GANZ = ['qn', 'rn'];
export const punkteHenkel = c => (c.hp || HENKEL[c.henkel === 'zwei' ? 'ohr' : c.henkel]).map(p => [...p]);

// ---------- Ausgangsformen, alle selbst entworfen ----------
const form = o => ({ ...GRUND, ...o, ...(o.ga && !o.gh ? { gh: o.ga } : {}) });
export const VORLAGEN = {
  becher: ['Becher', form({})],
  morgen: ['Morgentasse', form({ h: 7.4, b: 11.4, p: [.5, .72, .86, .94, .98, 1, 1, 1], o: 1.02, henkel: 'ohr', ha: .94, hu: .15, hw: 3.6, ga: '#e0b92f', gi: '#f4f1ea', teller: 'flach', tb: 16, gu: 0, fb: .9 })],
  bauch: ['Bauchtasse', form({ h: 9, b: 9.6, p: [.74, .92, 1, 1.02, .98, .9, .82, .84], ga: '#3c5a3a', gi: '#efe3c8', th: .32, gt: '#efe3c8', tl: .7, hw: 3.2, ha: .88, hu: .2, gu: 1, hd: 12 })],
  espresso: ['Espresso', form({ h: 5.8, b: 6.2, p: [.62, .8, .9, .96, 1, 1.02, 1.03, 1.04], w: 4.6, henkel: 'ring', ha: .82, hu: .3, hw: 2.4, hd: 7, hb: 9, ga: '#9c2b23', gi: '#f4f1ea', teller: 'flach', tb: 11.5, drink: 'kaffee', gu: 0 })],
  schale: ['Teeschale', form({ h: 6.2, b: 9.5, p: [.46, .68, .82, .91, .96, .99, 1, 1.01], henkel: 'ohne', ga: '#b9c9b4', gi: '#b9c9b4', drink: 'gruen', fh: 7, fb: .84, gu: 1.1, rl: .5, rn: 6 })],
  becher6: ['Sechseck', form({ h: 9.6, b: 8.4, q: 'flach', qn: 6, qt: 1, p: [.82, .9, .95, .98, 1, 1, 1, 1], henkel: 'eckig', hb: 14, hk: .2, hw: 3, ga: '#d0662f', gi: '#2a201c', gm: .3, gu: .5 })],
  bluete: ['Blütenkelch', form({ h: 7.6, b: 10.2, q: 'bluete', qn: 8, qt: .6, p: [.42, .6, .74, .85, .93, .99, 1.05, 1.12], drall: .35, henkel: 'ring', ha: .84, hu: .22, hd: 7, hb: 9, hw: 3.3, ga: '#c9808a', gi: '#f4f1ea', rk: 'gold', fh: 12, fb: .95, gu: 0, ton: 'porzellan', w: 2.6, teller: 'flach', tb: 15.5 })],
  laub: ['Laubtasse', form({ h: 8.8, b: 8.8, ga: '#f4f1ea', gi: '#f4f1ea', muster: 'blaetter', mf: '#1f3566', rk: 'blau', ton: 'porzellan', gu: 0, w: 2.8, hw: 3.1, mg: 1.1 })],
  lauf: ['Glasurläufer', form({ h: 10, b: 8.6, p: [.9, 1, 1.02, 1, .97, .94, .93, .95], ton: 'schwarz', ga: '#2f7f86', gi: '#1d1f24', th: .55, gt: '#efe3c8', tl: 1, gu: 1.6, rl: .7, rn: 9, gm: 1, hd: 11 })],
  suppe: ['Suppentasse', form({ h: 6.6, b: 12.4, p: [.56, .78, .92, .99, 1.01, 1, .98, .99], henkel: 'zwei', ha: .88, hu: .3, hw: 3.1, hd: 9, hb: 18, ga: '#6b4028', gi: '#d9a441', gu: .9, ton: 'rot', drink: 'kakao' })],
  quadrat: ['Vierkant', form({ h: 9.2, b: 8, q: 'eckig', qt: .75, henkel: 'winkel', hu: .19, hw: 3.6, hb: 13, hk: .1, ga: '#1d1f24', gi: '#e0b92f', gm: .1, gu: 0, muster: 'zickzack', mf: '#f4f1ea', mz: 'mitte' })],
  kugel: ['Kugeltasse', form({ h: 9, b: 10, p: [.68, .88, .97, 1.02, 1.02, .97, .87, .76], fuss: 'kugeln', fb: .9, henkel: 'ring', hw: 2.9, ga: '#6d84b8', gi: '#f4f1ea', gu: 0, muster: 'punkte', mf: '#f4f1ea', mz: 'mitte', mg: .8 })] };
// Womit die Seite beginnt: voll, heiß, und durch den Henkel passt kein Finger
export const ANFANG = form({ h: 9.8, b: 8.6, hw: 1.35, ha: .78, hu: .29, hd: 8, hb: 11, p: [.72, .86, .95, 1, 1.01, 1, 1, 1.01] });

// ---------- Würfeln ----------
const aus = l => l[floor(random() * l.length)], zw = (a, b) => a + (b - a) * random();
const PROFILE = Object.values(VORLAGEN).map(v => v[1].p);
export function wuerfeln() {
  for (let i = 0; i < 60; i++) {
    const F = Object.keys(FARBEN), ga = aus(F), hell = aus(['#f4f1ea', '#efe3c8', '#cfc9bd']), A = aus(PROFILE), B = aus(PROFILE), t = random(), q = aus(['rund', 'rund', 'rund', 'oval', 'eckig', 'flach', 'riefen', 'bluete']), m = aus(['ohne', 'ohne', 'ohne', ...Object.keys(MUSTER).slice(1)]), th = random() < .35 ? zw(.15, .6) : 0;
    const c = form({ p: A.map((a, j) => a + (B[j] - a) * t), h: zw(6, 12), b: zw(7, 11.5), o: zw(.9, 1.12), u: zw(.85, 1.1), q, qn: round(q === 'flach' ? zw(5, 12) : q === 'riefen' ? zw(12, 24) : zw(5, 10)), qt: zw(.45, 1), drall: random() < .3 ? zw(-.8, .8) : 0, rl: random() < .25 ? zw(.3, .9) : 0, rn: round(zw(4, 12)), w: zw(2.6, 5), li: random(), fuss: aus(['ring', 'ring', 'ring', 'flach', 'kugeln']), fh: random() < .2 ? zw(12, 34) : zw(2, 6), fb: zw(.78, .98), henkel: aus(['ohr', 'ohr', 'ring', 'eckig', 'schwung', 'winkel', 'haken', 'zwei', 'ohne']), ha: zw(.74, .9), hu: zw(.14, .34), hw: zw(2.7, 3.7), hd: zw(7, 12), hb: zw(9, 20), hk: random(), teller: aus(['ohne', 'ohne', 'flach', 'tief', 'eckig']), tb: zw(14.5, 17),
      ton: aus(Object.keys(TON)), ga, gh: random() < .8 ? ga : aus(F), gi: random() < .7 ? hell : aus(F), gt: random() < .6 ? hell : aus(F), th, tl: random(), gu: random() < .5 ? 0 : zw(.3, 2), gm: random(), rk: aus(['ohne', 'ohne', 'ohne', 'gold', 'blau', 'braun', 'schwarz']), muster: m, mf: aus(['#f4f1ea', '#f4f1ea', '#1f3566', '#1d1f24', '#d9a441', '#9c2b23']), mg: zw(.7, 1.4), mz: aus(['ganz', 'ganz', 'oben', 'mitte', 'unten']), drink: aus(Object.keys(GETRAENK)) });
    if (c.mf === c.ga || !baubar(c)) continue; const r = pruefe(c); if (r.gut && r.steht) return c;
  } return form({});
}
// Varianten: dieselbe Tasse, an drei bis fünf Stellen anders. Immer so, dass sie gut liegt und fest steht
export function varianten(c, anzahl = 8) {
  const L = []; for (let n = 0; n < anzahl; n++) { let gut = null; for (let i = 0; i < 40 && !gut; i++) {
    const d = JSON.parse(JSON.stringify(c)), w = wuerfeln(), stark = zw(.25, .6), tu = { form: () => { d.p = c.p.map((a, j) => a + (w.p[j] - a) * stark); }, mass: () => { const k = zw(.84, 1.18); d.h = min(WEITE.h[1], max(WEITE.h[0], c.h * k)); d.b = min(WEITE.b[1], max(WEITE.b[0], c.b * zw(.88, 1.14))); }, quer: () => { d.q = w.q; d.qn = w.qn; d.qt = w.qt; d.drall = w.drall; }, henkel: () => { d.henkel = w.henkel; d.hp = null; d.hw = max(c.hw, 2.8); d.hd = w.hd; d.hb = w.hb; }, farbe: () => { d.ga = w.ga; d.gh = c.gh === c.ga ? w.ga : c.gh; }, innen: () => { d.gi = w.gi; }, tauch: () => { d.th = c.th > .02 && random() < .5 ? 0 : zw(.2, .6); d.gt = w.gt; d.tl = w.tl; }, muster: () => { d.muster = w.muster; d.mf = w.mf; d.mg = w.mg; d.mz = w.mz; }, rand: () => { d.rk = aus(['ohne', 'gold', 'blau', 'braun', 'schwarz']); }, fuss: () => { d.fuss = w.fuss; d.fh = w.fh; d.fb = w.fb; }, teller: () => { d.teller = w.teller; d.tb = max(w.tb, c.b + 4.5); }, rillen: () => { d.rl = c.rl > .03 ? 0 : zw(.3, .9); d.rn = w.rn; } }, K = Object.keys(tu).sort(() => random() - .5).slice(0, 3 + floor(random() * 3)); if (!K.includes('form') && !K.includes('henkel') && !K.includes('quer')) K.push(aus(['form', 'henkel', 'quer']));
    for (const k of K) tu[k](); if (d.mf === d.ga) d.mf = d.ga === '#f4f1ea' ? '#1f3566' : '#f4f1ea'; if (!baubar(d)) continue; const r = pruefe(d); if (r.gut && r.steht) gut = d; } L.push(gut || wuerfeln()); } return L;
}
export function satz(c, r, k) {
  if (k === 'variante') return 'Acht Ideen aus deiner Tasse. Welche ist besser?';
  const n = r.finger.length, P = ['Kein Finger passt', 'Ein Finger passt', 'Zwei Finger passen', 'Drei Finger passen', 'Vier Finger passen'][n]; if (k === 'p') return 'Zieh an den Punkten am Rand.'; if (k === 'hp') return r.gut ? P + ' hindurch. Liegt gut!' : P + ' hindurch. Zieh an den Punkten!';
  if (c.henkel === 'ohne') { if (!r.gut) return 'Zu weit, um sie mit einer Hand zu halten.'; } else if (!r.gut) return n ? 'Ein Finger allein trägt ' + round(r.voll) + NB + 'Gramm. Mehr Platz!' : 'Durch den Henkel passt kein Finger.'; if (!r.steht) return 'Sie kippt zu leicht. Unten breiter!';
  return { w: 'Dicker Ton macht sie schwer: leer ' + round(r.leer) + NB + 'g.', h: 'Hoch und schmal hält der Tee länger warm.', o: 'Oben verliert der Tee die meiste Wärme.', b: 'Weite Tassen kühlen schneller aus.', hw: P + ' hindurch.', gu: 'Unten bleibt der Ton frei, sonst klebt er im Ofen fest.', tl: 'Dicke Glasur läuft im Ofen nach unten.' }[k] || 'Forme sie, bis sie dir gefällt.';
}
