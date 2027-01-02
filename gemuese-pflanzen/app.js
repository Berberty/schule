// Ablauf: Tomate und Frost, Möhre und Saattiefe, Möhre und Abstand, Zucchini und Platz, Fruchtfolge, Abschluss. Jederzeit: Nachschlagen.
// Kein Satz wechselt von selbst, die Zeit im Beet läuft nur auf einen Tipp. Ein zweiter Tipp überspringt den Zeitsprung.
import { oeffne, weit, heim } from './schluss.js?v=a9b1be3a';
import * as W from './wachsen.js?v=a9b1be3a';
import { GEMUESE, HUNGER } from './daten.js?v=a9b1be3a';
import { Szene } from './szene.js?v=a9b1be3a';
import { Ton } from './ton.js?v=a9b1be3a';
import { hoehe } from './beet.js?v=a9b1be3a';
import { Saat } from './saat.js?v=a9b1be3a';
import { Geraet } from './geraet.js?v=a9b1be3a';
import { Eigen } from './eigen.js?v=a9b1be3a';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, sin, PI, floor } = Math, NB = '\u00a0', ton = new Ton(), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, { weich, K, tag, datum, FROST } = W;
let S, saat, E, art = 'tomate', i = 0, start = true, t = 0, reise = null;           // t: Zeit im Schritt, 0 bis 1. reise: {von, zu, dauer, s}
const wert = { tomate: tag(4, 15), tief: 6, eng: 1, platz: 5, folge: 'kohl' }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
const FOLGE = ['tomate', 'tief', 'eng', 'platz', 'folge'];

// ---------- Was steht wann da: [Satz, gelb, blau] ----------
const erfriert = () => wert.tomate < FROST;
function inhalt() {
  const w = wert[art]; if (art === 'eigen') return E.inhalt();
  if (art === 'tomate') return [
    [start ? 'Drei junge Tomaten warten im Topf. Wann pflanzt du sie ins Beet?' : 'Wann pflanzt du die Tomaten ins Beet?', 'Einpflanzen', start ? 'Nachschlagen' : ''],
    [`Gepflanzt am ${datum(w)}. ` + (w < FROST ? 'Tagsüber scheint schon die Sonne.' : 'Die Nächte sind jetzt mild.'), 'Zeit vorspulen'],
    erfriert() ? ['Nacht zum 6.' + NB + 'Mai. Der Himmel ist klar, es kühlt auf −2' + NB + '°C ab. Reif legt sich auf die Erde.', 'Bis zum Morgen'] : ['Sie blüht. Aus jeder Blüte kann eine Tomate werden.', 'Zeit vorspulen'],
    erfriert() ? ['Erfroren! Das Wasser in den Blättern wurde zu Eis und hat sie zerstört. Tomaten vertragen keinen Frost.', 'Später pflanzen']
      : w < tag(5, 14) ? [`Reif ab ${datum(W.ersteReife(w))}. Aber das war Glück: In manchen Jahren friert es bis Mitte Mai.`, 'Weiter', 'Nochmal']
        : w <= tag(6, 15) ? [`Reif ab ${datum(W.ersteReife(w))}! Ab Mitte Mai friert es nur noch sehr selten. Das ist die richtige Zeit.`, 'Weiter', 'Nochmal']
          : [`Sie tragen, aber erst ab ${datum(W.ersteReife(w))}. Bis zum Herbst bleibt wenig Zeit zum Ernten.`, 'Weiter', 'Nochmal']][i];
  if (art === 'tief') return [['Fünf Möhrensamen, jeder nur drei Millimeter groß. Wie tief legst du sie in die Erde?', 'Angießen'], ['Drei Wochen vergehen. Wer schafft es ans Licht?', 'Warum?'],
    w > 5 ? ['Zu tief! Im kleinen Samen steckt wenig Vorrat. Er war verbraucht, bevor der Keim das Licht erreichte.', 'Nochmal säen'] : w > 3 ? ['Nur manche schaffen es. Ihr Vorrat reicht nicht weit. Besser sind ein bis drei Zentimeter.', 'Nochmal säen', 'Weiter'] : w < .5 ? ['Obenauf trocknet der Samen aus, bevor er Wurzeln hat. Etwas Erde hält ihn feucht.', 'Nochmal säen'] : w < 1 ? ['Fast obenauf. Da trocknen manche aus. Besser sind ein bis drei Zentimeter.', 'Nochmal säen', 'Weiter'] : ['Genau richtig! Tief genug, um feucht zu bleiben, und flach genug für den kleinen Vorrat.', 'Weiter', 'Nochmal']][i];
  if (art === 'eng') return [['Hier steht jeden Zentimeter ein Pflänzchen. Wie viel Platz lässt du jeder Möhre?', 'Wachsen lassen'], ['Mitte August. Schau in die Erde!', 'Warum?'],
    { eng: ['Zu eng! Sie nehmen sich gegenseitig Licht, Wasser und Nährstoffe weg. So bleiben alle dünn.', 'Mehr Platz lassen', 'Weiter'], gut: [`Gut! Mit ${w}${NB}Zentimetern Platz wird jede dick, und keine Erde bleibt ungenutzt.`, 'Weiter', 'Nochmal'], weit: ['Jede wird dick, aber es sind wenige. Zwischen ihnen bleibt viel Erde leer.', 'Weiter', 'Nochmal'] }[W.platzurteil(w)]][i];
  if (art === 'platz') return [['So klein ist eine Zucchini im Mai. Wie viele setzt du auf zwei Quadratmeter?', 'Einpflanzen'], ['Mitte Juli. So groß sind sie jetzt!', 'Weiter'],
    w > 2 ? [w > 4 ? 'Ein Dschungel! Die Blätter nehmen sich das Licht und trocknen nach Regen kaum. Das mögen Pilze.' : 'Es wird eng. Die Blätter liegen übereinander, und jede Pflanze trägt weniger.', 'Weniger pflanzen', 'Weiter'] : ['Passt! Jede braucht rund einen Quadratmeter. Solange sie klein ist, hat Salat daneben Platz.', 'Weiter', 'Nochmal']][i];
  return [['Ein anderes Beet, voriges Jahr. Der Weißkohl welkt, obwohl er genug Wasser hat. Schau auf die Wurzeln!', 'Warum?'], ['Kohlhernie: Ein winziger Erreger lässt die Wurzeln wuchern. Seine Sporen bleiben viele Jahre in der Erde.', 'Nächstes Jahr'], ['Ein Jahr später. Die Sporen sind noch da. Was pflanzt du jetzt hierhin?', 'Pflanzen'], ['Später im Jahr. Schau auf die Wurzeln!', 'Warum?'],
    { kohl: ['Wieder krank! Die Sporen haben auf den nächsten Kohl gewartet.', 'Etwas anderes pflanzen'], radies: ['Auch krank! Radieschen sind mit Kohl verwandt, beide sind Kreuzblütler. Der Erreger befällt die ganze Familie.', 'Etwas anderes pflanzen'], bohnen: ['Gesund! Bohnen gehören zu einer anderen Familie. In ihren Knöllchen binden Bakterien sogar Stickstoff aus der Luft.', 'Zum Schluss', 'Nochmal'] }[w]][i];
}
// Regler je Schritt: [Name, von, bis, Schritt, Anzeige]
const REGLER = { tomate: ['Pflanztag', tag(4, 1), tag(6, 30), 1, datum], tief: ['Saattiefe', 0, 10, .5, w => String(w).replace('.', ',') + NB + 'cm'], eng: ['Platz je Möhre', 1, 10, 1, w => w + NB + 'cm'], platz: ['Pflanzen', 1, 8, 1, w => w] };
const regler = () => { if (art !== 'eigen') return i === 0 && REGLER[art]; const r = E.regler(); return r && [r[1], r[2], r[3], r[4], r[5], r[0]]; };
const WAHL = [['kohl', 'Weißkohl'], ['radies', 'Radieschen'], ['bohnen', 'Buschbohnen']];
let satz = '';
function zeige() {
  const [a, gold, blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (a !== satz) { satz = a; $('satz').innerHTML = `<p>${a}</p>`; } e.textContent = gold; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', start); $('zurueck').hidden = start;
  const r = regler(), eig = art === 'eigen', v = r && (eig ? E.f[r[5]] : wert[art]); $('stell').hidden = !r; if (r) { const g = $('reg'), sorte = r.join(); $('stell').querySelector('label').textContent = r[0]; if (g.dataset.art !== sorte) { g.min = r[1]; g.max = r[2]; g.step = r[3]; g.dataset.art = sorte; } g.value = v; g.setAttribute('aria-valuetext', r[4](v)); $('u').textContent = r[4](v); }
  { const [form, L] = eig ? E.knoepfe() : ['', []], e = $('felder'), neu = JSON.stringify(L); e.hidden = !L.length; e.className = form; if (e.dataset.l !== neu) { e.dataset.l = neu; const wo = document.activeElement?.dataset?.f; e.replaceChildren(...L.map(([id, name, an, zu, k = '']) => { const b = document.createElement('button'); b.innerHTML = name; b.dataset.f = id; b.disabled = !!zu; b.className = k; b.setAttribute('aria-pressed', !!an); b.onclick = () => { ton.start(); E.tipp(id); }; return b; })); if (wo) e.querySelector(`[data-f="${wo}"]`)?.focus({ preventScroll: true }); } }
  $('wahl').hidden = !(art === 'folge' && i === 2); for (const b of $('wahl').children) b.setAttribute('aria-pressed', b.dataset.w === wert.folge);
  weit($('unten'), eig ? null : (FOLGE.indexOf(art) + i / 4.4) / 5); werte(); platz();
}
const setze = (k, v) => { if ($(k).textContent !== String(v)) $(k).textContent = v; };
function werte() {
  let l = []; const w = wert[art], d = heute(); if (art === 'tomate') l = i === 0 ? [['Nächte', `um ${W.nacht(w)}${NB}°C`], ['Boden', `${W.boden(w)}${NB}°C`]] : [['Datum', datum(d)], ['Nacht', `${erfriert() && i === 2 ? '−2' : W.nacht(d)}${NB}°C`], ['Boden', `${W.boden(d)}${NB}°C`]];
  if (art === 'eng') l = [['Möhren je Meter', round(100 / w)], ...(i ? [['Dicke oben', (W.dicke(w) * 3.3 * max(.06, t)).toFixed(1).replace('.', ',') + NB + 'cm']] : [])]; if (art === 'platz' && i) l = [['Datum', datum(d)], ['Platz für jede', (2 / w).toFixed(1).replace('.', ',') + NB + 'm²']]; if (art === 'tief' && i) l = [['Saattiefe', REGLER.tief[4](w)], ['Seit der Saat', round(t * 21) + NB + 'Tage']];
  if (art === 'eigen') l = E.werte(t); $('werte').hidden = !l.length; for (let k = 0; k < 3; k++) { $('n' + (k + 1)).parentNode.hidden = !l[k]; if (l[k]) { setze('n' + (k + 1), l[k][0]); setze('w' + (k + 1), l[k][1]); } } $('w2').classList.toggle('kalt', /^−/.test($('w2').textContent));
}
function platz() {
  const w = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && H <= 520, l = flach ? 60 : 0, o = start && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, d = quer ? H - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, d - o), boden: d };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
if (window.ResizeObserver) new ResizeObserver(() => platz()).observe($('unten'));      // auch wenn die Schrift später kommt oder größer eingestellt ist

// ---------- Zeit ----------
const TAGE = () => art === 'tomate' ? [wert.tomate, wert.tomate, erfriert() ? FROST - .02 : wert.tomate + 48, erfriert() ? FROST + 1.3 : wert.tomate + 85] : art === 'platz' ? [tag(5, 20), tag(7, 15), tag(7, 15)] : [0, 0, 0, 0, 0];
const heute = () => art === 'tomate' || art === 'eigen' ? t : art === 'platz' ? tag(5, 20) + t * (tag(7, 15) - tag(5, 20)) : 0;
function fahre(zu, dauer, f) { reise = { von: t, zu, dauer: ruhig ? dauer * .8 : dauer, s: 0, f }; }
function halt() { if (!reise) return false; t = reise.zu; reise = null; guss = 9; return true; }

// ---------- Bild je Schritt ----------
const MN = max(innerWidth, innerHeight) > 1000 ? 89 : 55, MM = (MN - 1) / 2, XP = x => x * .56 + 1.35, XT = [-5.6, 0, 5.6], ZT = -.7, ZP = -8.6, SICHT = { tomate: { x: 0, y: 6.9, z: -1, breit: 15.4, hoch: 20, b: 11 }, nah: { x: 0, y: .9, z: -2.5, breit: 14.6, hoch: 8.6, b: 15 }, tief: { x: 0, y: -.36, z: 0, breit: 1.78, hoch: 1.95, b: 4 }, eng: { x: 0, y: -.15, z: 0, breit: 5, hoch: 5.2, b: 8 }, jung: { x: 0, y: .12, z: 0, breit: 3.1, hoch: 2.3, b: 12 }, platz: { x: 0, y: .6, z: -5.2, breit: 22.5, hoch: 15, b: 33 }, folge: { x: 0, y: .05, z: 0, breit: 12, hoch: 7.6, b: 12 } };
const beete = n => n <= 2 ? [[-5, -5.2], [5, -5.2]].slice(0, n).map(p => n === 1 ? [0, -5.2] : p) : n === 3 ? [[-6.7, -5.2], [0, -5.2], [6.7, -5.2]] : Array.from({ length: n }, (_, k) => { const h = Math.ceil(n / 2), r = k < h ? 0 : 1, m = r ? n - h : h, j = r ? k - h : k; return [(j + .5) / m * 20 - 10, r ? -2.6 : -7.8]; });
let guss = 9, geraet, pflanzung = 1, lebt = [], sporen;
function bild() {
  const b = S.b, kl = art === 'tief' || art === 'eng'; b.staebe(art === 'tomate' ? XT.map(x => [x, ZT - .74]) : []); b.toepfe(art === 'tomate' ? XT.map(x => [XP(x), ZP]) : []); b.zollstock(kl && art === 'tief', -.72); b.schnur(art === 'platz'); b.sporen(art === 'folge' && i > 0); saat.g.visible = art === 'tief';
  S.nur(...(art === 'tomate' ? [S.satz('tomaten', 3)] : art === 'eng' ? [S.satz('moehren', MN)] : art === 'platz' ? [S.satz('zucchinis', 8)] : art === 'folge' ? [S.satz(i < 2 ? 'kohl' : wert.folge, { kohl: 3, radies: 13, bohnen: 7 }[i < 2 ? 'kohl' : wert.folge])] : []));
}
function male3d(dt) {
  if (art === 'eigen') { saat.g.visible = false; for (const e of geraet.ballen) e.visible = false; geraet.giessen(9, hoehe); return E.lauf(dt, t); }
  const w = wert[art], b = S.b; let n = 0, frost = 0;
  if (art === 'tomate') {
    const s = S.satz('tomaten', 3), d = i ? t : w; pflanzung = i ? min(1, pflanzung + dt / (ruhig ? 1.6 : 2.8)) : 0; const q = W.tomate(w, d); if (erfriert() && i >= 2) { n = weich(FROST - 3, FROST - .6, d) * (1 - weich(FROST + .1, FROST + .6, d)); frost = weich(FROST - 1.2, FROST - .1, d) * (1 - weich(FROST + .6, FROST + 1.3, d)); q.frost = weich(FROST - .1, FROST + .5, d); }
    XT.forEach((x, k) => { const u = K(pflanzung * 1.9 - k * .45), c = weich(.22, .72, u), seite = (k < 2 ? .78 : -.78) * (1 - weich(.72, .86, u)), X = XP(x) * (1 - c) + (x + seite) * c, Y = 1.40 * (1 - c) + (hoehe(x, ZT) - .03) * c + 2.1 * weich(0, .32, u) * (1 - weich(.84, 1, u)), Z = ZP * (1 - c) + ZT * c, e = geraet.ballen[k]; e.visible = u > 0 && u < .995; e.position.set(X, Y - .42, Z); s.setze(k, { x: X, y: Y, z: Z, dreh: [.05, 5.95, .38][k], mass: [.97, 1, .94][k] * (.66 + .34 * weich(.24, .8, q.w)), w: q.w, frost: q.frost, bluete: q.bluet, frucht: q.frucht, reif: q.reif * [1, .86, .94][k], teile: { wurzel: i && u > .97 ? .3 + .7 * weich(.2, .9, q.w) : 0 } }); });
  }
  if (art !== 'tomate') for (const e of geraet.ballen) e.visible = false; const giesst = geraet.giessen(art === 'tief' ? guss : 9, hoehe); if (art === 'tief') saat.lauf(w, i ? t : 0, i);
  if (art === 'eng') { const s = S.satz('moehren', MN); for (let k = 0; k < MN; k++) { const da = (k - MM) % w === 0; lebt[k] = lebt[k] === undefined ? +da : lebt[k] + (da - lebt[k]) * (1 - exp(-dt * 5)); const z = sin(k * 12.9898) * 43758.5453, r = z - floor(z), g = i ? t : 0, di = W.dicke(w) * (.9 + .2 * r), laub = .30 + .70 * g * min(1, .30 + .70 * di); const weg = 1 - lebt[k], da1 = weg < .97 ? 1 : 0; s.setze(k, { x: (k - MM) * .1, y: 2.6 * weg * weg, z: .045, dreh: r * 6, mass: da1 * laub, w: .36 + .64 * weich(0, .6, g), teile: { ruebe: [da1 * max(.02, di * g ** 1.3), da1 * max(.05, (.55 + .45 * min(1, di)) * (.9 + .2 * r) * weich(0, .7, g)), da1 * max(.02, di * g ** 1.3)] } }); } }
  if (art === 'platz') { const s = S.satz('zucchinis', 8), o = W.zucchini(w), p = beete(w), g = i ? weich(0, 1, t) : 0; for (let k = 0; k < 8; k++) { const [x, z] = p[k] || [0, 0], m = p[k] ? (.3 + .7 * g) * (o.gross * g + 1 - g) : 0; s.setze(k, { x, y: p[k] ? hoehe(x, z) : -50, z, dreh: k * 2.1 + .5, mass: m, w: .2 + .8 * g, frucht: weich(.6, 1, g) * (k % 4 < 4 * o.frucht ? 1 : .5), reif: weich(.7, 1, g), bluete: weich(.5, .8, g) }); } }
  if (art === 'folge') {
    const wer = i < 2 ? 'kohl' : w, N = { kohl: 3, radies: 13, bohnen: 7 }[wer], s = S.satz(wer, N), krank = W.krank(wer), g = i < 2 ? 1 : i === 2 ? 0 : weich(0, 1, t); for (let k = 0; k < N; k++) { const x = wer === 'kohl' ? (k - 1) * 4.3 : wer === 'radies' ? (k - 6) * .8 : (k - 3) * 1.6, c = krank ? weich(.45, 1, g) : 0, m = (wer === 'radies' ? 1.5 : 1) * (.22 + .78 * g) * (1 - (wer === 'kohl' ? .30 : .2) * c); s.setze(k, { x, y: hoehe(x, 0) - .02, z: wer === 'radies' ? -.02 : -.22, dreh: k * 1.9 + .3, mass: m, w: (.25 + .75 * g) * (1 - (wer === 'kohl' ? .30 : 0) * c), blass: .92 * c, frucht: weich(.6, 1, g), reif: weich(.7, 1, g), teile: { galle: c * (wer === 'radies' ? 1.15 : 1), wurzel: m * (krank ? 1 - .45 * c : 1), knoten: wer === 'bohnen' ? weich(.4, .9, g) : 0 } }); }
  }
  if (art !== 'tomate') n = 0; b.licht(n); b.U.frost.value = frost; b.U.nass.value = art === 'tief' && i ? max(giesst || guss > 2 ? min(1, b.U.nass.value + dt * (guss > 2 ? 3 : .75)) : 0, b.U.nass.value) : b.U.nass.value * exp(-dt * 3);
}

// ---------- Schritte ----------
function geh(a, j = 0) {
  if (art === 'eigen' && a !== 'eigen') E.aus(); if (a === 'eigen') { art = a; i = 0; reise = null; start = false; S.b.toepfe([]); S.b.sporen(false); return E.rein(); }
  const neuArt = a !== art || (a === 'folge' && (j < 2) !== (i < 2)); art = a; i = j; reise = null; guss = 9; if (a !== 'tomate') start = false; if (neuArt || j === 0) lebt = []; t = a === 'tomate' ? TAGE()[j] : a === 'folge' ? (j > 3 ? 1 : 0) : j > 1 ? 1 : 0; if (a === 'tomate' && j === 0) pflanzung = 0; if (a === 'tomate' && j > 1) pflanzung = 1;
  blick(); bild(); zeige();
}
const blick = sofort => S.sicht(SICHT[art === 'tomate' && (i < 2 || erfriert()) ? 'nah' : art === 'eng' && !i ? 'jung' : art], sofort);      // die Kamera fährt erst zurück, wenn die Tomaten hoch werden
const naechster = () => { const k = FOLGE.indexOf(art); ton.gut(); k < 4 ? geh(FOLGE[k + 1]) : abschluss(); };
function los() {
  ton.start(); const gold = inhalt()[1]; if (halt()) { zeige(); return; } if (art === 'eigen') return E.los();
  if (gold === 'Weiter' && i && (art === 'platz' ? i > 1 : true)) return naechster(); if (gold === 'Zum Schluss') return abschluss();
  if (art === 'tomate') { if (i === 3) return geh('tomate'); if (i === 0) { start = false; i = 1; t = wert.tomate; for (const k of [1.3, 1.95, 2.6]) ton.erde(k); return zeige(); } pflanzung = 1; i++; fahre(TAGE()[i], i === 2 ? 3.2 : erfriert() ? 2.6 : 3.2); if (erfriert()) { if (i === 2) ton.kalt(); } else if (i === 2) blick(); return zeige(); }
  if (art === 'folge') { if (i === 4) return geh('folge', 2); if (i === 1) return geh('folge', 2); i++; if (i === 3) { ton.erde(); fahre(1, 3.4); } bild(); return zeige(); }
  if (i === 2) return geh(art); if (i === 0) { art === 'tief' ? setTimeout(() => ton.wasser(), 380) : ton.erde(); i = 1; blick(); fahre(1, art === 'tief' ? 4.5 : 3.6); if (art === 'tief') { guss = 0; reise.s = -2 / reise.dauer; } return zeige(); } i = 2; zeige();
}
function noch() { ton.start(); const b = $('noch').textContent; if (art === 'eigen') { halt(); return E.noch(); } if (b === 'Nachschlagen') return kalender(); halt(); b === 'Weiter' ? naechster() : art === 'folge' ? geh('folge', 2) : geh(art); }
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (art === 'eigen') { reise = null; return E.zurueck(); } if (i) { if (art === 'folge' && i === 4) return geh('folge', 2); if (art !== 'folge') return geh(art); return geh(art, i - 1); } const k = FOLGE.indexOf(art); if (k) return geh(FOLGE[k - 1]); start = true; geh('tomate'); }
$('reg').oninput = e => { ton.start(); const w = +e.target.value; art === 'eigen' ? E.stell(w) : wert[art] = w; $('u').textContent = regler()[4](w); e.target.setAttribute('aria-valuetext', $('u').textContent); if (art === 'tomate') t = wert.tomate; werte(); };
for (const [w, n] of WAHL) { const b = Object.assign(document.createElement('button'), { textContent: n }); b.dataset.w = w; $('wahl').append(b); b.onclick = () => { ton.start(); ton.erde(); wert.folge = w; bild(); zeige(); }; }

// ---------- Karten ----------
const MEHR = [['beet', 'Dein Beet anlegen'], ['kalender', 'Nachschlagen'], ['echt', 'Was ist belegt?']];
const beet = () => { const k = $('karte'); k.hidden = true; k.dataset.art = ''; k.classList.remove('ende'); document.body.classList.remove('tafelauf'); ausSchluss = woher === 'schluss'; woher = ''; geh('eigen'); }; let ausSchluss = false;
const SCHLUSS = { frage: 'Wann, wie tief und wie weit auseinander?', antwort: 'Warm genug, flach genug, weit genug.', punkte: [['thermometer', 'Tomaten, Zucchini und Bohnen kommen erst ab Mitte Mai ins Beet.'], ['<path d="M4 20h40"/><path d="M24 34V20M24 20q-9-1-11-9 9 0 11 9 2-9 11-9-2 8-11 9z" stroke="#7ff0a8"/><circle cx="24" cy="37" r="3" stroke="#ffc52e"/>', 'Kleine Samen liegen flach. Jede Pflanze braucht genug Platz.'], ['kreislauf', 'Jedes Jahr kommt eine andere Pflanzenfamilie an die Stelle.']], mehr: MEHR };
let woher = '';
function abschluss() { woher = 'schluss'; halt(); ton.gut(); oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, kalender, beet, echt }); platz(); }
function zu() { const k = $('karte'), steckbrief = k.dataset.art === 'brief', rest = k.dataset.art; k.dataset.art = ''; if (steckbrief && art !== 'eigen') return kalender(); if (rest === 'nachbarn') return kalender(); if (rest && woher === 'schluss') return abschluss(); k.hidden = true; k.classList.remove('ende'); document.body.classList.remove('tafelauf'); woher = ''; zeige(); }
function tafel(name, titel, html) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', titel); k.dataset.art = name; k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${name === 'brief' && art !== 'eigen' || name === 'nachbarn' ? 'Alle Gemüse' : woher === 'schluss' ? 'Zum Abschluss' : 'Zum Beet'}</button></div>`; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = k.querySelector('.reihe .gold').onclick = zu; k.focus({ preventScroll: true }); platz(); return k; }
const M1 = 'JFMAMJJASOND'.split(''), jetzt = new Date().getMonth();
const balken = g => { const l = (k, a) => (a || []).map(([x, y]) => `<i class="${k}${g.v && (g.s || g.p) && k === 'v' && g.p && g.p.some(q => q[0] < g.v[0][1]) ? ' zwei' : ''}${k === 'p' && ((g.v && g.v.some(q => q[1] > g.p[0][0])) || g.s) ? ' zwei' : ''}" style="left:${((x - 1) / 12 * 100).toFixed(1)}%;width:${((min(13, y) - x) / 12 * 100).toFixed(1)}%"></i>`).join(''); return `<div class="zeit"><u style="left:${jetzt / 12 * 100}%;width:${100 / 12}%"></u>${l('v', g.v)}${l('s', g.s)}${l('p', g.p)}${l('e', g.e)}</div>`; };
const LEGENDE = '<p class="leg"><span><i class="v"></i>drinnen vorziehen</span><span><i class="s"></i>ins Beet säen</span><span><i class="p"></i>pflanzen, stecken</span><span><i class="e"></i>ernten</span></p>';
function kalender() { ton.start(); const k = tafel('kalender', 'Wann kommt was ins Beet?', `${LEGENDE}<div class="kal"><div class="kopf"><span></span><div>${M1.map((m, j) => j === jetzt ? `<b>${m}</b>` : `<span>${m}</span>`).join('')}</div></div>${GEMUESE.map((g, j) => `<button data-g="${j}"><span>${g.n}</span>${balken(g)}</button>`).join('')}</div><p><small>Tippe auf ein Gemüse. Die Zeiten gelten für milde und mittlere Lagen in Deutschland. Im Bergland beginnt alles zwei bis drei Wochen später. Hell hinterlegt ist der jetzige Monat.</small></p><div class="reihe auch"><button data-n>Gute Nachbarn?</button><button data-b>Dein Beet anlegen</button></div>`); k.querySelector('[data-n]').onclick = nachbarn; k.querySelector('[data-b]').onclick = beet; for (const b of k.querySelectorAll('[data-g]')) b.onclick = () => brief(+b.dataset.g); }
function brief(j) { const g = GEMUESE[j]; tafel('brief', g.n, `<p class="fam">Familie: ${g.f}</p>${LEGENDE}${balken(g)}<div class="monate">${M1.map(m => `<span>${m}</span>`).join('')}</div><dl class="brief"><dt>Tiefe</dt><dd>${g.tief}</dd><dt>Abstand</dt><dd>${g.weit}</dd><dt>Licht</dt><dd>${g.licht}</dd><dt>Wasser</dt><dd>${g.wasser}</dd><dt>Nährstoffe</dt><dd>${HUNGER[g.hunger]}</dd><dt>Pause</dt><dd>${g.pause} an derselben Stelle</dd></dl><p class="rat">${g.rat}</p>`); }
function nachbarn() { tafel('nachbarn', 'Gibt es gute Nachbarn?', `<h3>Im Versuch gemessen</h3><p>Möhren zwischen <b>jungen Zwiebeln</b> hatten weniger Möhrenfliegen. Sobald die Zwiebeln dick wurden, half es kaum noch. In Finnland war der Schaden in sieben Jahren nur etwas kleiner. <b>Studentenblumen</b> halfen den Möhren nicht.</p><h3>Umstritten</h3><p>Die Bayerische Gartenakademie rät von Möhren und Zwiebeln sogar ab: Sie brauchen verschieden viel Wasser und Nährstoffe.</p><h3>Nur überliefert</h3><p>Lange Listen mit guten und schlechten Nachbarn beruhen meist auf Erfahrung. Oft widersprechen sie sich.</p><h3>Das hilft sicherer</h3><p>Ein feines Netz, rundum dicht, gegen Fliegen. Genug Abstand. Jedes Jahr ein anderer Platz.</p><p><small>Uvah und Coaker, Entomologia Experimentalis et Applicata 36 (1984) 159. Varis, Agricultural and Food Science (1991). Bayerische Gartenakademie, Infoschrift 2104.</small></p>`); }
const ZEICHEN = ['<path d="M7 7l10 10M17 7L7 17"/>', '<path d="M5 14q3.500-5 7-2t7-2"/>', '<path d="M5 12.500l4.600 4.700L19 7.400"/>'];
function ergebnis() {
  const L = E.ergebnis(), gut = L.filter(q => q.note === 2).length, alles = gut === L.length, k = tafel('jahr', 'Dein Gartenjahr', `<ul class="erg">${L.map(q => `<li class="g${q.note}"><svg viewBox="0 0 24 24" aria-label="${['nichts geerntet', 'teilweise gelungen', 'gelungen'][q.note]}" role="img">${ZEICHEN[q.note]}</svg><div><b>Feld ${q.k + 1}: ${q.name}</b><span>${q.text}</span></div></li>`).join('')}</ul>`);
  const r = k.querySelector('.reihe'); r.innerHTML = `<button>${alles ? 'Beet ändern' : 'Nächstes Jahr'}</button><button class="gold">${alles ? 'Nächstes Jahr' : 'Beet ändern'}</button>`; const tu = [() => { zuKarte(); E.aendern(); }, () => { zuKarte(); E.naechstes(); }]; r.children[0].onclick = tu[alles ? 0 : 1]; r.children[1].onclick = tu[alles ? 1 : 0]; if (gut) ton.gut();
}
const zuKarte = () => { const k = $('karte'); k.hidden = true; k.dataset.art = ''; document.body.classList.remove('tafelauf'); platz(); };
function echt() { tafel('echt', 'Was ist belegt?', `<ul><li><b>Zeiten, Tiefen, Abstände:</b> Merkblätter der Bayerischen Gartenakademie, des Bundesinformationszentrums Landwirtschaft und der Gartenakademie Rheinland-Pfalz. Wo sie sich unterscheiden, steht hier ein Bereich.</li><li><b>Spätfrost:</b> In milden Lagen friert es ab Anfang Mai in weniger als einem von zehn Jahren. Die Eisheiligen (11. bis 15. Mai) sind im Durchschnitt nicht kälter als die Tage davor. Mitte Mai ist trotzdem ein guter Merktag. Schau vorher in den Wetterbericht.</li><li><b>Kohlhernie:</b> Kreuzblütler nur alle vier Jahre an dieselbe Stelle, nach einem Befall mindestens sieben Jahre Pause (Landwirtschaftskammer Schleswig-Holstein). Sporen überleben zehn Jahre und länger.</li><li><b>Ausgedacht:</b> die Frostnächte am 6.&nbsp;Mai und am 20.&nbsp;Oktober, das Wetter dieses Jahres und wie genau die Pflanzen hier wachsen. In „Dein Beet“ wachsen sie umso schneller, je wärmer die Erde ist. Schnecken, Trockenheit und Krankheiten fehlen. Das Bild zeigt die Richtung, keine Messwerte. Samen und Sporen sind vergrößert.</li></ul>`); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; bewege(min(.06, ganz)); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) { const k = 1 - exp(-dt * 6); for (const n of ['x', 'y', 'w', 'h']) F[n] += (frei[n] - F[n]) * k; if (reise) { reise.s += dt / reise.dauer; const u = min(1, reise.s); t = reise.f ? reise.f(u) : reise.von + (reise.zu - reise.von) * (u < 0 ? 0 : art === 'tomate' || art === 'platz' || art === 'eigen' ? u : weich(0, 1, u) * .5 + u * .5); if (u >= 1) halt(); werte(); } guss += dt; male3d(dt); S.lauf(dt, ruhig); ton.lauf(dt, S.b.nacht); }
const sch = {};
function schilder() {
  const o = {}, p = (...a) => S.ort(...a); if ($('karte').hidden && !reise) {
    if (art === 'eigen') E.schilder(o, p); if (start) { if (frei.h > 190) o['junge Tomaten'] = [p(XP(0), -.1, ZP + 1.2), '']; o['Hier kommen sie hin'] = [p(0, -1.5, 0), 'ruf']; }
    if (art === 'tomate' && i === 2 && erfriert()) o['−2' + NB + '°C'] = [p(0, 9.5, -1), 'kalt']; if (art === 'tief' && !i) o.Samen = [p(.15, -wert.tief / 10 - .13, .05), ''];
    if (art === 'folge' && i === 2) o['Sporen, stark vergrößert'] = [p(0, -3.1, 0), '']; if (art === 'folge' && i === 1) o['Wucherungen'] = [p(0, -2.6, 0), '']; if (art === 'folge' && i === 4 && wert.folge === 'bohnen') o['Knöllchen'] = [p(0, -2.9, 0), 'gut']; if (art === 'platz' && !i) { o['2' + NB + 'Meter'] = [p(0, 0, .6), '']; o['1' + NB + 'Meter'] = [p(10, .2, -5), '']; }
  }
  for (const n in o) sch[n] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch', textContent: n })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q; if (!q) continue; e.className = 'sch ' + q[1]; const b = e.offsetWidth / 2 + 6, h = e.offsetHeight / 2 + 3; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, q[0].x))}px,${max(F.y + h, min(min(F.y + F.h, frei.boden) - h, q[0].y))}px) translate(-50%,-50%)`; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.male(); schilder(); }
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
{ const g = $('gl'), P = new Map(); let ab = null; g.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); ab = P.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (P.size === 2) { const q = [...P.entries()].find(([n]) => n !== e.pointerId)[1], v = hypot(p[0] - q[0], p[1] - q[1]), n = hypot(e.clientX - q[0], e.clientY - q[1]); if (v > 5) S.zoomen(n / v, (e.clientX + q[0]) / 2, (e.clientY + q[1]) / 2); S.schiebe(dx / 2, dy / 2); } else S.drehe(-dx * .25, dy * .16); P.set(e.pointerId, [e.clientX, e.clientY]); });
  const aus = e => P.delete(e.pointerId); g.addEventListener('pointerup', e => { aus(e); if (art === 'eigen' && ab && !reise && hypot(e.clientX - ab[0], e.clientY - ab[1]) < 9 && performance.now() - ab[2] < 450) { const k = E.treffer(e.clientX); if (k >= 0) { ton.start(); E.tipp(String(k)); } } }); g.addEventListener('pointercancel', aus); g.addEventListener('wheel', e => { e.preventDefault(); S.zoomen(exp(-e.deltaY * .0012), e.clientX, e.clientY); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); saat = new Saat(S.s); geraet = new Geraet(S.s); E = new Eigen(S, { ton, zeige, fahre, ballen: geraet.ballen[0].children[0].geometry, stelle: d => { t = d; reise = null; }, ergebnis, brief: n => brief(GEMUESE.findIndex(g => g.n === n)), raus: () => { if (ausSchluss) { geh('folge', 4); return abschluss(); } start = true; geh('tomate'); } }); $('los').disabled = false; geh('tomate'); blick(true); Object.assign(F, frei); if (location.hash === '#kalender') kalender(); if (location.hash === '#beet') { geh('eigen'); E.blick(true); } requestAnimationFrame(frame);
