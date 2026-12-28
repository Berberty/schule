// Ablauf: Licht aus, Blitze suchen, auf ein Atom schießen, messen, Absturz. Danach sind alle Kapitel frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Okular, Scheibe } from './okular.js';
import { Atom } from './atom.js';
import { Absturz } from './bohr.js';
import { Ton } from './ton.js';
import { beschrifte, wischfest } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, round, exp, hypot, floor, random } = Math, NB = '\u00a0', SCH = '\u202f', jetzt = () => performance.now();
const komma = (x, n = 1) => String(+x.toFixed(n)).replace('.', ','), tsd = n => String(round(n)).replace(/\B(?=(\d{3})+$)/g, SCH), klemm = (x, a, b) => max(a, min(b, x));
const ton = new Ton(), ok = new Okular(), at = new Atom(), bo = new Absturz(), gl = $('gl'), bild = $('bild'), X = bild.getContext('2d'), mi = $('mi'), M = mi.getContext('2d'); let S, D = 1;

// ---------- Zustand ----------
let kap = 0, offen = false, einmal = false, seit = 0, neuKnopf = 0, seitKap = 0, knopfart = '', tipp = '';                                     // Kapitel, alles frei, Sperre gegen Doppeltipps
const su = {}, sc = {}, me = { werte: new Map() };                                                                // Suchen, Schießen, Messen
function leeren() {
  Object.assign(su, { stufe: 0, bewegt: false, vorn: false, hier: 0, treffer: 0, vermutet: '', gezeigt: false, daneben: 0 }); Object.assign(sc, { schritt: 'neu', winkel: null, eigen: null, um: false, merk: [], hat: null }); clearTimeout(me.uhr); Object.assign(me, { gleich: false, lauf: null, auto: null, letzt: null, neu: null, karte: '', z: 0 }); me.werte.clear(); at.neu(); bo.neu(); ok.b = []; ok.auge = 0; sb.w = 75; sb.durch = false; S?.stelle(75);
}

// ---------- Bedienfeld: Satz, Messwert, Drehscheibe, genau ein gelber Knopf ----------
function satz(t) { if (t === tipp) return; const s = $('satz'), h = s.offsetHeight; tipp = t; s.innerHTML = `<p>${t}</p>`; if (s.offsetHeight !== h) platz(); }
const PFEILZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function knoepfe(...liste) {                                                    // [Text, Tat, 1 = gelb, 1 = gerade gesperrt], links davor ab dem zweiten Schritt „Zurück“
  const mitZur = kap > 0 && !(offen && kap === 1), art = JSON.stringify([mitZur, ...liste.map(k => [k[0], k[2], k[3]])]); if (art === knopfart) return; knopfart = art; neuKnopf = jetzt(); const hatte = $('haupt').contains(document.activeElement);
  $('haupt').replaceChildren(...liste.map(([t, f, gold, zu]) => { const b = document.createElement('button'); b.textContent = t; if (gold) b.className = 'gold'; if (zu) b.setAttribute('aria-disabled', true); b.onclick = () => { if (zu || jetzt() - max(seit, neuKnopf) < 300) return; ton.start(); f(); zeige(); }; return b; })); $('haupt').classList.toggle('allein', !liste.length); if (mitZur) { const b = document.createElement('button'); b.id = 'zur'; b.title = 'Zurück'; b.setAttribute('aria-label', 'Zurück'); b.innerHTML = PFEILZ + '<span>Zurück</span>'; b.onclick = () => { if (jetzt() - max(seit, neuKnopf) < 300) return; ton.start(); zurueck(); }; $('haupt').prepend(b); } if (hatte) $('haupt').querySelector('button:not(#zur)')?.focus(); platz();
}
function wert(name, zahl, teil, art = '') { const w = $('wert'); w.hidden = !name; if (!name) return; w.className = 'lauf ' + art + (teil === undefined ? ' ohne' : ''); const [s, o, d] = w.children; if (s.textContent !== name) s.textContent = name; if (o.innerHTML !== zahl) o.innerHTML = zahl; if (teil !== undefined) d.firstElementChild.style.width = teil * 100 + '%'; }
function zeige() {
  const c = document.body.classList; c.toggle('idle', !kap); $('scheibe').hidden = !(kap === 1 || kap === 3); $('knopf').hidden = !offen || !kap; for (const b of $('knopf').children) b.setAttribute('aria-pressed', +b.dataset.k === kap); $('graph').hidden = $('zahl').hidden = kap !== 3; if (kap !== 3) $('neben').hidden = true; sb.an = !me.lauf && !me.auto; if (kap !== 2 && kap !== 4 && !me.auto) wert('');
  if (!kap) { satz('Teilchen fliegen auf Gold. Treffen sie danach den Leuchtschirm, blitzt es.'); knoepfe(['Licht ausmachen', lichtAus, 1], ...(einmal ? [['Kapitel', () => { offen = true; geh(1); }]] : [])); }
  if (kap === 1) suchen(); if (kap === 2) schiessen(); if (kap === 3) messen(); if (kap === 4) absturz(); platz();
}

// ---------- 1 Suchen ----------
function lichtAus() { ton.schalter(); geh(1); }
function suchen() {
  const w = sb.w, s = su.stufe; if (offen) { satz('Jeder Blitz ist ein Teilchen. Zieh das Mikroskop um die Folie!'); return knoepfe(); }
  if (s === 0 && su.vorn) { satz(w > 26 ? 'Hier blitzt es seltener. Die meisten fliegen geradeaus durch das Gold.' : 'Hier blitzt es am meisten: Fast alle fliegen geradeaus durch das Gold.'); return sb.griff || knoepfe(['Kommt auch eines zurück?', () => su.vermutet ? suche() : vermuten(), 1]); }
  if (s === 0) satz(w <= 26 ? 'Viele Blitze! Schau genau hin …' : !su.bewegt || w > 71 && w < 79 ? 'Jeder Blitz ist ein Teilchen. Zieh das Mikroskop: Wo blitzt es am meisten?' : w > 75 ? 'Hier blitzt es seltener. Zieh das Mikroskop nach rechts!' : 'Schon mehr Blitze. Zieh weiter!');
  if (s > 0 && su.treffer > 4) { satz('Fünf Teilchen sind an der Folie umgekehrt!'); return knoepfe(...(su.gezeigt ? [['Wie kann das sein?', () => geh(2), 1]] : [])); }
  if (s > 0) satz(w < 115 ? s === 1 ? 'Such neben dem Strahler. Zieh das Mikroskop dorthin!' : 'Zu weit weg. Zieh zurück neben den Strahler!' : su.daneben > jetzt() ? 'Da war gerade kein Blitz. Warte auf den nächsten!' : su.treffer ? `Umgekehrt! Tippe noch ${5 - su.treffer} Blitz${su.treffer < 4 ? 'e' : ''} an.` : 'Hier blitzt es nur selten. Warte und tippe jeden Blitz an!'); knoepfe();
}
const sb = new Scheibe($('scheibe'), (w, los) => {
  if (los) { if (kap === 1) suchen(); return; } ton.start(); S?.stelle(w); $('scheibe').setAttribute('aria-valuenow', w); $('scheibe').setAttribute('aria-valuetext', `${w} Grad`); me.gedreht = true;
  if (kap === 1) { if (abs(w - 75) > 3) su.bewegt = true; if (su.stufe === 1 && w >= 115) su.stufe = 2; suchen(); } if (kap === 3) messen();
}, () => jetzt() - max(seit, seitKap) > 350);
wischfest($('scheibe'));                                                       // sonst verschluckt Chrome auf Android den Tipp gleich nach einem schnellen Zug
const PFEIL = (x0, y0, x1, y1, f) => { const a = Math.atan2(y1 - y0, x1 - x0), p = d => `${(x1 + 9 * Math.cos(a + d)).toFixed(1)} ${(y1 + 9 * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${x0} ${y0}L${x1} ${y1}M${p(2.6)}L${x1} ${y1}L${p(-2.6)}" fill="none" stroke="${f}" stroke-width="3" stroke-linejoin="round"/>`; };
const FOLIE = '<path d="M60 6V64" stroke="#ffc33a" stroke-width="6"/>', DURCH = `<svg viewBox="0 0 120 70" aria-hidden="true">${FOLIE}${[18, 35, 52].map(y => PFEIL(8, y, 108, y, '#fff')).join('')}</svg>`, UM = `<svg viewBox="0 0 120 70" aria-hidden="true">${FOLIE}${[18, 52].map(y => PFEIL(8, y, 108, y, '#fff')).join('')}<path d="M8 31H48" stroke="#fff" stroke-width="3" fill="none"/>${PFEIL(48, 31, 12, 41, '#fff')}</svg>`;
function vermuten() { karte(`<h2>Was glaubst du?</h2><p>Das Gold ist hauchdünn. Kehrt trotzdem manchmal ein Teilchen um?</p><div class="bilder"><button data-t="nie">${DURCH}<b>Nie</b>Alle fliegen hindurch.</button><button data-t="manchmal">${UM}<b>Manchmal</b>Einzelne kehren um.</button></div><div class="reihe"><button data-t="offen">Überspringen</button></div>`); }
function suche() { if (su.treffer) stelle(140); su.stufe = sb.w >= 115 ? 2 : 1; }                       // wer schon Blitze gefunden hat, steht gleich wieder hinten
function stelle(w) { sb.w = w; S?.stelle(w); }
function gesehen(b) { ok.letzter = b; if (me.lauf) return; ton.blitz(min(1, 6 / max(1, ok.rate))); if (ok.rate < 30 || random() < 20 / ok.rate) sb.treffer(); }
function tippeBlitz() {
  if (kap !== 1) return; const dran = !offen && su.stufe === 2 && su.treffer < 5, b = ok.nimm(dran ? 115 : 0); if (!b) { if (dran) { su.daneben = jetzt() + 1900; suchen(); setTimeout(() => kap === 1 && suchen(), 1950); } return; } ton.strich(); if (!dran) return; su.treffer++; su.daneben = 0; if (su.treffer === 5) { ton.fertig(); setTimeout(() => { if (kap === 1 && su.stufe && !offen && !su.gezeigt) entdeckt(); }, 1200); } suchen();
}
function entdeckt() { su.gezeigt = true; karte(`<h2>Sie kommen zurück!</h2><p>${su.vermutet === 'manchmal' ? 'Du hast richtig vermutet. ' : ''}1909 sahen Hans Geiger und der Student Ernest Marsden das zum ersten Mal. Von etwa 8000 Teilchen kehrte eines um.</p><p>Ernest Rutherford staunte: Es war, als hätte man eine Granate auf Seidenpapier geschossen, und sie wäre zurückgeprallt.</p><div class="reihe"><button class="gold" data-t="2">Wie kann das sein?</button></div>`); zeige(); }

// ---------- 2 Schießen ----------
function schiessen() {
  const viele = zu => ['20 Teilchen', () => { at.salve(20); ton.schuss(); }, 0, zu], los = zu => ['Zusammendrücken', drueck, 1, zu], s = at.s, w = sc.winkel, grad = v => v === null ? '…' : `${komma(v, v < 2 ? 2 : 0)}°`; at.fang = sc.schritt === 'kern'; at.ruft = sc.schritt === 'neu' || sc.schritt === 'kern' && sc.um;
  if (['weich', 'druck'].includes(sc.schritt)) wert('Stärkste Ablenkung', grad(w)); else if (['kern', 'treffer'].includes(sc.schritt)) wert('Dein Teilchen', sc.eigen === null ? '…' : grad(sc.eigen)); else wert('');
  if (sc.schritt === 'neu') { satz('So dachte man sich ein Atom: Plusladung, überall verteilt. Sie stößt dein Plus-Teilchen ab.'); knoepfe(); }
  if (sc.schritt === 'weich') { satz(w === null ? 'Von Nahem sieht die Kugel wieder groß aus. Kommt jetzt eines zurück?' : !s ? 'Fast ohne Ablenkung. So kommt nie eines zurück! Drück die Ladung enger zusammen.' : 'Etwas stärker abgelenkt, aber keines kommt zurück. Drück weiter!'); knoepfe(los(), viele()); }
  if (sc.schritt === 'druck') { satz(`Gleiche Ladung, Kugel ${s > 1 ? 'noch einmal ' : ''}<span class="nb">10-mal</span> kleiner. ${s > 3 ? '' : 'Jetzt gehen wir näher heran …'}`); knoepfe(los(1), viele(1)); }
  if (sc.schritt === 'kern') { satz(!sc.um ? 'Die Kugel ist winzig, die Ladung so groß wie vorher. Kommt eines zurück?' : sc.eigen === null ? 'Eines kehrt um! Schaffst du es auch? Ziele genau auf die Mitte!' : 'Knapp vorbei. Zieh dein Teilchen näher an die Mitte!'); knoepfe(viele()); }
  if (sc.schritt === 'treffer') { satz('Umgekehrt! Nur so eng geballte Ladung stößt es zurück: der Atomkern. Und der Rest?'); knoepfe(['Ganzes Atom', fern, 1], viele()); }
  if (sc.schritt === 'fern') { satz('Wir gehen zurück, bis das ganze Atom zu sehen ist …'); knoepfe(['Nachmessen', () => 0, 1, 1], viele(1)); }
  if (sc.schritt === 'leer') { satz(`Der echte Kern ist sogar <span class="nb">20${SCH}000-mal</span> kleiner als das Atom. Fast alles ist leerer Raum!`); knoepfe(['Nachmessen', () => geh(3), 1], viele()); }
}
function drueck() { if (!at.drueck()) return; sc.schritt = 'druck'; sc.winkel = sc.merk[at.s] ?? null; sc.eigen = null; ton.druck(); }
function fern() { sc.schritt = 'fern'; at.fern(); }
at.feuer = () => ton.schuss();
at.bereit = art => { if (art === 'druck') { sc.schritt = at.s < 4 ? 'weich' : sc.hat === null ? 'kern' : 'treffer'; if (sc.schritt === 'treffer') sc.eigen = sc.hat; at.salve(at.s > 3 ? 15 : 12); } else { sc.schritt = 'leer'; at.salve(40); } zeige(); };
at.ende = s => { if (s.w > 90) ton.zurueck(); if (sc.schritt === 'kern' && s.w > 90) sc.um = true; if (sc.schritt === 'neu') sc.schritt = 'weich'; if (sc.schritt === 'weich') sc.winkel = sc.merk[at.s] = max(sc.winkel ?? 0, s.w); if (s.hand) sc.eigen = s.w; if (sc.schritt === 'kern' && s.hand && s.w > 90) { sc.schritt = 'treffer'; sc.hat = s.w; ton.fertig(); } zeige(); };

// ---------- 3 Messen ----------
const SCHWACH = 'So viele Blitze kann keiner zählen. Darum ein schwächerer Strahler!';
const REIHE = P.DAMALS.map(d => d[0]), fertig = () => me.werte.size >= 9;
function messen() {
  const n = me.werte.size, w = sb.w, zu = !!me.lauf; if (me.auto) { const i = REIHE.filter(w => me.werte.has(w)).length; wert(' ', '', i / REIHE.length, 'schmal'); satz(me.schwach ? SCHWACH : 'Das Mikroskop fährt alle Winkel ab und zählt.'); return knoepfe(['Anhalten', halt]); }
  if (fertig()) { satz('Großer Winkel, wenige Blitze. Passt das zu Rutherfords Rechnung?'); const g = zu || me.gleich; return knoepfe(['Auswerten', auswerten, 1, g], ['Neu messen', neuMessen, 0, g]); }
  satz(zu ? me.lauf.k > 1 ? SCHWACH : 'Jeder Blitz zählt …' : !n ? 'Rutherford hat berechnet, wie oft es bei einem Kern blitzen muss. Zähl nach!' : me.werte.has(w) ? n > 2 ? 'Das reicht von Hand. Den Rest misst das Gerät für dich.' : 'Dreh das Mikroskop weiter und zähl noch einmal!' : 'Wie viele Blitze sind es hier?'); knoepfe(...(n > 2 ? [['Rest automatisch', automatisch, 1, zu], ['Zählen', zaehle, 0, zu]] : [['Zählen', zaehle, 1, zu], ['Automatisch', automatisch, 0, zu]]));
}
function zaehle(leise, d = 2.6) { if (me.lauf) return; const w = sb.w, E = P.FAKTOR * P.ruth(w); let k = 1; while (E / k > 1500) k *= 10; if (k > 1 !== me.schwach) { me.schwach = k > 1; setTimeout(() => kap === 3 && messen()); } me.lauf = { w, k, n: P.wuerfle(E / k), z: 0, u: 0, d, leise: leise === 1 }; me.lauf.zt = Array.from({ length: me.lauf.n }, random).sort((a, b) => a - b); ok.auge = max(ok.auge, .8); }
function messe(dt) {
  const l = me.lauf; l.u = min(1, l.u + dt / l.d); while (l.z < l.n && l.zt[l.z] <= l.u) { if (l.z++ % max(1, floor(l.n / 200)) === 0) ok.neu(); if (l.z % max(1, floor(l.n / 60)) === 0) { sb.treffer(); if (!l.leise || l.z % 7 === 0) ton.blitz(l.leise ? .4 : .8); } }
  if (l.u < 1) return; me.werte.set(l.w, { n: l.n * l.k, k: l.k }); me.neu = { w: l.w, t: 0 }; me.letzt = { ...l }; me.lauf = null; me.gedreht = false; if (me.auto) weiter(); else ton.fertig(); zeige();
}
function automatisch() { if (me.lauf) return; me.schwach = false; me.auto = { i: -1, w: null }; weiter(); }
function weiter() { const a = me.auto; do a.i++; while (me.werte.has(REIHE[a.i])); if (a.i >= REIHE.length) { me.auto = null; me.gleich = true; ton.fertig(); clearTimeout(me.uhr); me.uhr = setTimeout(() => { me.gleich = false; if (kap === 3 && fertig() && !me.auto && !me.lauf && $('karte').hidden) auswerten(); else if (kap === 3) zeige(); }, 900); return; } a.w = REIHE[a.i]; }
function fahre(dt) { const a = me.auto; if (a.w === null) return; const d = a.w - sb.w, v = 260 * dt; if (abs(d) <= v) { sb.w = a.w; a.w = null; zaehle(1, .5); } else sb.w += Math.sign(d) * v; S?.stelle(sb.w); }
function halt() { clearTimeout(me.uhr); me.gleich = false; me.auto = null; me.lauf = null; sb.w = round(sb.w); }
function neuMessen() { me.werte.clear(); me.letzt = me.neu = null; ok.b = []; }
function auswerten() { me.z = 0; kurve(); }
// Diagramm: weiße Punkte sind gemessen, die Linie ist gerechnet. Beides aus denselben Zahlen, einmal über dem Winkel, einmal über 1/sin⁴(θ/2).
function graph(w, h, art, { linie, steht, z = 0 } = {}) {
  const l = 58, r = w - 14, u = h - (art ? 48 : 38), o = 30, XM = art ? 3700 / 10 ** z : 158, YM = art ? 41 * XM : 5.45, px = v => l + (r - l) * v / XM, py = v => art ? u - (u - o) * v / YM : u - (u - o) * (Math.log10(v) - 1) / (YM - 1), f = v => v.toFixed(1), strich = (a, b, c, d, k, q = 1) => `<path d="M${f(a)} ${f(b)}L${f(c)} ${f(d)}" stroke="${k}" stroke-width="${q}" fill="none"/>`; const kennung = linie ? 'gk' : 'gm'; let s = `<svg class="g${steht ? ' steht' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Zahl der Blitze über ${art ? '1 durch sin hoch 4 des halben Winkels' : 'dem Winkel'}"><clipPath id="${kennung}"><path d="M${l} ${o - 12}H${r + 12}V${u + 6}H${l - 6}z"/></clipPath>`;
  if (!art) { for (let e = 1; e <= 5; e++) s += strich(l, py(10 ** e), r, py(10 ** e), '#24366f') + (h > 170 || e % 2 ? `<text x="${l - 7}" y="${f(py(10 ** e) + 5)}" text-anchor="end">${tsd(10 ** e)}</text>` : ''); for (let a = 0; a <= 150; a += 30) s += strich(px(a), o, px(a), u, '#24366f') + `<text x="${f(px(a))}" y="${u + 18}" text-anchor="middle">${a}°</text>`; }
  else { const nett = m => { const e = 10 ** floor(Math.log10(m)), q = m / e; return (q > 5 ? 2 : q > 2 ? 1 : .5) * e; }, sy = nett(YM), sx = nett(XM); for (let v = 0; v <= YM; v += sy) s += strich(l, py(v), r, py(v), '#24366f') + `<text x="${l - 7}" y="${f(py(v) + 5)}" text-anchor="end">${tsd(v)}</text>`; for (let v = 0; v <= XM * 1.001; v += sx) s += strich(px(v), o, px(v), u, '#24366f') + `<text x="${f(px(v))}" y="${u + 18}" text-anchor="middle">${v < 10 ? komma(v) : tsd(v)}</text>`; }
  s += strich(l, u, r + 6, u, '#7f95cf', 1.6) + strich(l, u, l, o - 6, '#7f95cf', 1.6); if (linie) { let p = ''; if (art) p = `M${px(0)} ${py(0)}L${px(XM)} ${f(py(P.FAKTOR * XM))}`; else for (let a = 12; a <= 156; a += 2) p += (p ? 'L' : 'M') + f(px(a)) + ' ' + f(py(P.FAKTOR * P.ruth(a))); s += `<path class="kurve" pathLength="1" d="${p}" clip-path="url(#${kennung})"/>`; }
  const xw = a => art ? P.ruth(a) : a, drin = (a, n) => !art || xw(a) <= XM && n <= YM * 1.04; if (linie) for (const [a, n] of P.DAMALS) if (drin(a, n)) { const x = px(xw(a)), y = py(n); s += `<path d="M${f(x)} ${f(y - 8)}l8 8-8 8-8-8z" fill="none" stroke="#8fa8ee" stroke-width="2"/>`; }
  for (const [a, m] of me.werte) if (m.n > 0 && drin(a, m.n)) { const neu = me.neu?.w === a && !linie; s += `<circle cx="${f(px(xw(a)))}" cy="${f(py(m.n))}" r="${neu ? 7 : 4.6}" fill="${neu ? '#ffc52e' : '#fff'}"/>`; }
  s += `<text class="w" x="6" y="16">${art ? 'N' : 'Zahl der Blitze N'}</text>`; if (!art) s += `<text x="${r}" y="16" text-anchor="end">jede Linie: 10-mal mehr</text>`; s += art ? `<text class="w" x="${r - 34}" y="${h - 17}" text-anchor="middle">1</text><path d="M${r - 72} ${h - 13.500}H${r + 4}" stroke="#fff" stroke-width="1.500"/><text class="w" x="${r - 34}" y="${h - 1}" text-anchor="middle">sin⁴(θ/2)</text>` : `<text class="w" x="${r}" y="${h - 4}" text-anchor="end">Winkel θ</text>`;
  if (linie) { const x = art ? l + 14 : r - 146, y = art ? o + 2 : o + 12; s += `<circle cx="${x}" cy="${y}" r="4.600" fill="#fff"/><text x="${x + 13}" y="${y + 5}">deine Messung</text><path d="M${x} ${y + 13}l7 7-7 7-7-7z" fill="none" stroke="#8fa8ee" stroke-width="2"/><text x="${x + 13}" y="${y + 25}">Geiger und Marsden</text><g class="gut"><path d="M${x - 8} ${y + 40}h16" stroke="currentColor" stroke-width="2.600"/><text class="gut" x="${x + 13}" y="${y + 45}">Rechnung mit Kern</text></g>`; }
  return s + '</svg>';
}
function einsetzen(art, opt) { const s = $('karte').querySelector('svg.g'), w = round(s.getBoundingClientRect().width) || 328; s.outerHTML = graph(w, round(min(w * .78, max(190, innerHeight * .41))), art, { linie: 1, ...opt }); }
function kurve() { me.karte = 'kurve'; karte(`<h2>Passt die Rechnung?</h2><svg class="g" viewBox="0 0 328 250"></svg><p>Die Linie hat Rutherford berechnet, mit einem winzigen Kern im Atom. Die echten Werte von Geiger und Marsden (Rauten) liegen dicht daran!</p><div class="reihe"><button class="gold" data-t="gerade">Als Gerade</button><button data-t="4">Weiter zum Atom</button></div>`); einsetzen(0); me.karte = 'kurve'; }
function gerade() { karte(`<h2>Eine Gerade durch null</h2><svg class="g" viewBox="0 0 328 250"></svg><p>Nach Rutherford ist N direkt proportional zu ${br('1', 'sin⁴(θ/2)')}. Dann wird aus der Kurve eine Gerade durch null.</p><p><small>θ ist der Winkel. Bei kleinen Winkeln lagen die Werte von 1912 bis zu ein Drittel darüber, wohl durch Messfehler.</small></p><div class="reihe"><button class="gold" data-t="4">Und das Atom?</button><button data-t="naeher">Näher heran</button></div>`, kurve); einsetzen(1, { z: me.z }); me.karte = 'gerade'; }
function br(a, b) { return `<span class="br"><i>${a}</i><i>${b}</i></span>`; }

// ---------- 4 Absturz und Bohr ----------
function absturz() {
  const zeit = () => wert('Zeit', `${(bo.t * 15.6).toFixed(1).replace('.', ',')}${NB}Billionstel${NB}s`, bo.t, 'zeit'); if (bo.art !== 'sturz' && bo.art !== 'weg') wert('');
  if (bo.art === 'kreis') { satz('Jetzt Wasserstoff: ein Kern, ein Elektron. Es muss kreisen, sonst zieht der Kern es hinein.'); knoepfe(['Was passiert dann?', () => bo.sturz(), 1]); }
  if (bo.art === 'sturz') { zeit(); satz('Nach der alten Physik sendet es dabei Licht aus. So verliert es Energie und kommt näher …'); knoepfe(); }
  if (bo.art === 'weg') { zeit(); satz('Nach der alten Physik stürzt jedes Atom sofort zusammen. Warum gibt es dich trotzdem?'); knoepfe(['Bohrs Idee', () => bo.bohr(), 1], ['Noch einmal', () => bo.sturz()]); }
  if (bo.art === 'bohr') {
    const g = bo.gesehen, w = bo.weg, f = { 3: 'rotes', 4: 'blaugrünes', 5: 'violettes' }, n = bo.naechste = [3, 4, 5].find(n => !g.has(n)) || 0;
    satz(w ? w.ph < 2 ? `Energie von außen hebt das Elektron auf Bahn ${w.n} …` : w.ph < 4 ? `Beim Sprung auf Bahn 2 entsteht ${f[w.n]} Licht. So leuchtet Wasserstoff.` : 'Der letzte Sprung sendet Ultraviolett. Das sieht man nicht.' : !g.size ? 'Niels Bohr nimmt 1913 an: Es gibt nur bestimmte Bahnen. Dort strahlt das Elektron nicht.' : g.size === 1 ? 'Das Elektron ist auf Bahn 1. Tiefer geht es nicht, das Atom stürzt nicht ab!' : g.size === 2 ? 'Jeder Sprung hat seine eigene Farbe.' : 'Von Bahn 3, 4 und 5 auf Bahn 2: drei Farben. Und das Atom bleibt heil!');
    if (w && !n) knoepfe(['Fertig', () => 0, 1, 1]); else if (n || w) knoepfe([`Auf Bahn ${w ? w.n : n} heben`, () => heb(n), 1, !!w]); else knoepfe(['Fertig', schluss, 1]);
  }
}
function heb(n) { if (bo.heb(n)) ton.klang(200, .8, .16, 'sine', 1 + .35 * n); }
bo.ende = () => { ton.sturz(); zeige(); }; bo.licht = n => { ton.licht(n); zeige(); }; bo.uv = () => { ton.klang(1500, .5, .05); zeige(); }; bo.unten = () => zeige();
function schluss() { einmal = true; karte(`<h2>Ein Blitz verändert das Weltbild</h2><p>Einige Teilchen kommen zurück. Also hat das Atom einen winzigen Kern, der Rest ist fast leerer Raum.</p><p>Mit Kern müsste jedes Atom sofort zusammenstürzen. Das tut es nicht. Also gelten im Atom andere Gesetze. Bohr machte 1913 den Anfang, mit einer kühnen Annahme.</p><p><small>Heute weiß man: Das Elektron läuft auf keiner Bahn. Man kann nur angeben, wo es sich wahrscheinlich aufhält. Bohrs Energiestufen für Wasserstoff stimmen trotzdem.</small></p><div class="reihe"><button class="gold" data-t="frei">Frei weiterprobieren</button><button data-t="belege">Was ist belegt?</button></div>`); }

// ---------- Tafeln ----------
const BELEG = `<h2>Was ist belegt?</h2><ul><li><b>Belegt:</b> das Gerät mit drehbarem Kasten, Mikroskop und Leuchtschirm, die Winkel von 5° bis 150° und die Messwerte. Hans Geiger und Ernest Marsden veröffentlichten sie 1912 in Wien und 1913 in London. Sie zählten über 100${SCH}000 Blitze.</li><li><b>1909</b> sahen sie die ersten umgekehrten Teilchen mit einem einfacheren Aufbau. „Eines von 8000“ maßen sie an Platin. Der Vergleich mit der Granate stammt aus einem Vortrag Rutherfords von 1936.</li><li><b>1911</b> schloss Ernest Rutherford daraus auf eine Ladung in einem winzigen Bereich in der Mitte des Atoms. Ob sie positiv ist und ob ein solches Atom stabil sein kann, ließ er noch offen. Den Absturz des Elektrons beschrieb Niels Bohr 1913. Dass es auf seinen Bahnen nicht strahlt, nahm er an, ohne es zu erklären.</li><li><b>Vereinfacht:</b> Das Zählen läuft im Zeitraffer, Schießen und Absturz laufen in extremer Zeitlupe. Kern und Elektron sind viel zu groß gezeichnet, die Lichtwelle beim Absturz viel zu eng. Beim Schießen rechnet der Computer mit einem einzigen Goldatom und nur mit der Plusladung, denn die leichten Elektronen lenken ein Teilchen kaum ab. Die Kammer war aus Metall, hier ist sie aus Glas, damit man hineinsieht. Auch der Strahl ist sonst unsichtbar. Der Computer würfelt jeden Blitz neu, und zwar nach Rutherfords Formel. Die Höhe der Linie ist an die alten Werte bei großen Winkeln angepasst. Beweisen können die Formel nur die Messwerte von damals. Für kleine Winkel nimmt er wie damals einen schwächeren Strahler und rechnet um. Die Zeit bis zum Absturz gilt für Wasserstoff, das wären rund 200${SCH}000 Umläufe (eigene Rechnung).</li><li><b>Angenommen:</b> Farben und Einzelteile des Geräts. <b>Das Gerät ist modern nachgestellt:</b> So würde man es heute bauen, mit Edelstahl statt Messing, Drehtisch mit Motor und Turbopumpe. Der Weg der Teilchen und die Winkel bleiben wie damals. Gemessen wird hier am Computer, nicht an echtem Gold.</li></ul><div class="reihe"></div>`;
let davor = null;                                                             // Tafel, zu der „Zurück“ führt, sonst schließt es
function karte(h, vor = null) { const K = $('karte'); davor = vor; K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<div class="reihe">', `<div class="reihe"><button class="zur" data-t="zur" title="Zurück" aria-label="Zurück">${PFEILZ}</button>`); K.hidden = false; K.scrollTop = 0; document.body.classList.add('tafelauf'); seit = jetzt(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); me.karte = ''; seit = jetzt(); zeige(); }
$('karte').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || jetzt() - seit < 300) return; ton.start(); const t = b.dataset.t; if (t === 'naeher') { me.z = (me.z + 1) % 4; b.textContent = me.z < 3 ? 'Näher heran' : 'Alles zeigen'; seit = jetzt(); return einsetzen(1, { z: me.z, steht: 1 }); } if (t === 'gerade') return gerade(); if (t === 'belege') return karte(BELEG, schluss); if (t === 'zur' && davor) return davor();
  zu(); if (['nie', 'manchmal', 'offen'].includes(t)) { su.vermutet = t; suche(); } if (t === 'frei') { offen = true; geh(1); } if (+t) geh(+t); zeige();
});

// ---------- Kapitel ----------
function geh(k, zurueck) {
  if (me.auto || me.lauf) halt(); const alt = kap; kap = k; seitKap = jetzt(); if (k === 1 || k === 3) { if (S) { S.hellZiel = 0; if (alt === 2 || alt === 4) { S.sofort('okular'); S.hell = 0; } else if (S.wo !== 'okular') S.zu('okular', 1.7); } if (alt !== k) { ok.b = []; ok.auge = 0; } }
  if (k === 1 && offen) sb.durch = true; if (k === 3) { sb.durch = true; me.gedreht = true; } if (k === 2 && S && buehne < 1 && S.wo === 'okular') { S.hellZiel = .65; S.zu('folie', 1.5); } if (k === 4 && offen && (bo.art === 'weg' || bo.gesehen.size > 2)) bo.neu(); if (k === 2 && !zurueck && ['fern', 'leer'].includes(sc.schritt)) neuSchiessen(); platzNeu = true; zeige();
}
function neuSchiessen() { at.neu(); Object.assign(sc, { schritt: 'neu', winkel: null, eigen: null, um: false, merk: [], hat: null }); }
// ---------- Zurück: ein Schritt in der Geschichte, Gefundenes und Gemessenes bleibt ----------
function zurueck() {
  seit = jetzt(); const s = at.s;
  if (kap === 1) {
    if (su.stufe) { if (su.treffer > 4) su.gezeigt = true; su.stufe = su.daneben = 0; su.vorn = true; stelle(20); }                 // vor die Vermutung
    else if (su.vorn) { su.vorn = su.bewegt = sb.durch = false; su.hier = 0; stelle(75); }
    else { su.bewegt = false; stelle(75); return zumGeraet(); }
  } else if (kap === 2) {
    if (sc.schritt === 'fern' || sc.schritt === 'leer') { at.stelle(4); sc.schritt = 'treffer'; sc.eigen = sc.hat; at.salve(15); }
    else if (s > 0) { at.stelle(s - 1); sc.schritt = 'weich'; sc.eigen = null; sc.um = false; sc.winkel = sc.merk[s - 1] ?? null; at.salve(12); }
    else { if (!offen) stelle(140); return geh(1); }
  } else if (kap === 3) return geh(2, 1);
  else if (bo.art === 'kreis') return geh(3); else bo.zurueck();
  zeige();
}
function zumGeraet() { kap = 0; if (S) { S.sofort('geraet'); S.hell = 0; S.hellZiel = 1; S.dreh = { a: 0, b: 0 }; } blende = 0; platzNeu = true; zeige(); }
function vonVorn() { offen = false; leeren(); zumGeraet(); }
$('knopf').onclick = e => { const b = e.target.closest('button'); if (!b || jetzt() - seit < 300) return; seit = jetzt(); ton.start(); const k = +b.dataset.k; if (!k) return vonVorn(); if (k === kap) { if (k === 2) neuSchiessen(); if (k === 4) bo.neu(); } geh(k); };

// ---------- Aufteilung: freie Fläche neben dem Bedienfeld, Ort des runden Bildes ----------
let F = { x: 0, y: 58, w: 360, h: 300 }, Fz = { ...F }, K = { x: 0, y: 0, d: 200 }, Kz = { ...K }, buehne = 0, blende = 0, platzNeu = true, masse = '';
function platz() {
  const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3 && W > H, flach = quer && H < 521, o = flach ? 10 : 58, li = flach ? $('ton').getBoundingClientRect().right + 4 : 16;
  Fz = quer ? { x: li, y: o, w: u.left - li - 12, h: H - o - (flach ? 10 : 18) } : { x: 0, y: o, w: W, h: max(170, u.top - o - 6) };
  if (kap === 3) { if (quer) Kz = { x: Fz.x + (flach ? 62 : 14), y: Fz.y + 14, d: min(Fz.w * .32, Fz.h * .32, 230) }; else { const [a, b] = platzbedarf(), l = 14 + a[0] + 21, r = W - 14 - b[0] - 19, d = max(56, min(r - l, Fz.w * .28, Fz.h * .38, 170)); Kz = { x: (l + r) / 2 - d / 2, y: 26, d }; } }
  else { const d = max(130, min(Fz.w - 34, Fz.h - 30)); Kz = { x: Fz.x + Fz.w / 2 - d / 2, y: Fz.y + Fz.h / 2 - d / 2, d }; }
  if (masse !== `${W}x${H}` || platzNeu) { const alles = masse !== `${W}x${H}` || buehne >= 1 || blende <= 0; masse = `${W}x${H}`; platzNeu = false; if (alles) { F = { ...Fz }; K = { ...Kz }; } }
  const d = min(2.5, devicePixelRatio || 1); if (bild.width !== round(W * d) || bild.height !== round(H * d)) { D = d; bild.width = round(W * d); bild.height = round(H * d); } const m = round(Kz.d * min(2, devicePixelRatio || 1)); if (mi.width !== m) mi.width = mi.height = m; $('rohr').style.width = $('rohr').style.height = Kz.d + 'px';
  const t = $('titel').getBoundingClientRect(), a = quer || !t.height || t.top > u.top ? 50 : t.bottom + 4; S?.groesse(W, H, quer ? { x: 0, y: flach ? 20 : 50, w: u.left, h: H - (flach ? 30 : 70) } : { x: 0, y: a, w: W, h: max(180, u.top - a - 4) }, K); sb.groesse(); if (kap === 3) tafelbild(); if (!$('karte').hidden && me.karte && masse !== me.masse) einsetzen(+(me.karte === 'gerade'), { z: me.z, steht: 1 }); me.masse = masse;
}
let grafik = '', bedarf = [[0, 0], [0, 0]];
function platzbedarf() {                                                        // Breite und Höhe der größten Zahl und des längsten Hinweises, auch bei großer Schrift
  return bedarf = [`<b>100${SCH}000</b>Blitze<br>bei 150°`, `1${SCH}500 gezählt,<br>dann mal 100<br>gerechnet`].map(t => { const e = document.createElement('div'); e.className = 'zahl'; e.style.visibility = 'hidden'; e.innerHTML = t; document.body.append(e); const r = [e.offsetWidth, e.offsetHeight]; e.remove(); return r; });
}
function tafelbild() {                                                          // kleines Diagramm und Zahlen beim Messen
  const quer = Fz.x > 0, y = max(Kz.y + Kz.d + 22, quer ? 0 : 68 + max(bedarf[0][1], bedarf[1][1])), w = floor(Fz.w - (quer ? 0 : 20)), h = floor(Fz.y + Fz.h - y), g = $('graph'), x = Fz.x + (quer ? 0 : 10), art = [w, h, x, y, me.werte.size, me.neu?.w].join(); g.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${max(0, h)}px;opacity:${blende}${h > 70 ? '' : ';visibility:hidden'}`; if (art !== grafik && h > 70) { grafik = art; g.innerHTML = graph(w - 3, h - 3, 0); }
}
function zahlen() {
  const l = me.lauf || me.letzt, da = kap === 3, a = $('zahl'), b = $('neben'); if (!da) return; const quer = Fz.x > 0, flach = quer && innerHeight < 521, t = l ? `<b>${tsd(l.z * (me.lauf ? 1 : l.k))}</b>${me.lauf ? 'Blitze' : `Blitze${flach ? ' ' : '<br>'}bei ${komma(l.w)}°`}` : `<b>0</b>Blitze`, u = l && l.k > 1 ? me.lauf ? `Strahler<br>${tsd(l.k)}-mal<br>schwächer` : `${tsd(l.z)} gezählt,<br>dann mal ${tsd(l.k)}<br>gerechnet` : ''; if (a.innerHTML !== t) a.innerHTML = t; if (b.innerHTML !== u) b.innerHTML = u; b.hidden = !u; a.style.opacity = b.style.opacity = blende;
  if (quer) { const x = Kz.x + Kz.d + 34; a.style.cssText += `;left:${x}px;top:${Kz.y + 4}px`; b.style.cssText += `;left:${flach ? x : x + 190}px;right:auto;top:${flach ? a.getBoundingClientRect().bottom + 6 : Kz.y + 8}px;text-align:left`; } else { a.style.cssText += `;left:14px;top:64px`; b.style.cssText += `;left:auto;right:14px;top:62px;text-align:right`; }
}
addEventListener('resize', () => { platz(); if (S) S.wach = true; });

// ---------- Gelbes Schildchen am Griff ----------
const HIN = '<svg viewBox="0 0 34 16"><path d="M4 8H30M23 2l8 6-8 6M11 2L3 8l8 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>', LINKS = '<svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function wink() {
  const w = $('wink'); let t = '', p; sb.ruft = false; sb.schild = null; if ($('karte').hidden && !offen) {
    if (kap === 1 && su.stufe === 0 && !su.bewegt) { t = 'ziehen' + HIN; p = sb.ort(sb.w); sb.ruft = true; p = [p[0] + 28, p[1] - 11]; }
    if (kap === 1 && su.stufe > 0 && su.treffer < 5 && sb.w < 115 && !sb.griff) { t = LINKS + 'hierher'; p = sb.ort(140); sb.ruft = true; p = [p[0] - 14, p[1] - 11]; }
    if (kap === 3 && !me.auto && !me.lauf && me.werte.size && me.werte.size < 3 && !me.gedreht) { t = 'weiter' + HIN; p = sb.ort(sb.w); sb.ruft = true; p = [p[0] + 28, p[1] - 11]; }
    if (kap === 2 && buehne >= 1 && at.hand && at.ruft && !at.griff && !at.lauf && !at.schuesse.some(s => s.hand && !s.fertig)) { t = sc.schritt === 'neu' ? 'ziehen und loslassen' : 'zur Mitte ziehen'; p = [at.hand[0] - 20, at.hand[1] + 30]; }
  } w.hidden = !t; if (!t) return; if (w.dataset.t !== t) { w.innerHTML = t; w.dataset.t = t; w.b = w.offsetWidth; } const u = $('unten').getBoundingClientRect(), r = kap === 2 ? 9e9 : u.right - 6; let [x, y] = p; if (x + w.b > r) { x -= 56 + w.b; if (kap !== 2 && x < u.left + 80) { x = r - w.b; y -= 34; } } w.style.transform = `translate(${round(max(6, x))}px,${round(y)}px)`; if (kap !== 2) sb.schild = w.getBoundingClientRect();
}

// ---------- Takt ----------
let alt = 0;
function frame(t) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(dt); }
function bewege(dt) {
  const k = 1 - exp(-dt * 8), zu = $('karte').hidden, rund = kap === 1 || kap === 3, stufe = kap === 2 || kap === 4, geh1 = (a, b, t) => a + klemm(b - a, -dt / t, dt / t); for (const n of 'xywh') F[n] += (Fz[n] - F[n]) * k; for (const n of ['x', 'y', 'd']) { const u = Kz[n] - K[n]; if (abs(u) > .2) { K[n] += u * k; if (S) S.wach = true; } else K[n] = Kz[n]; }
  S?.schritt(dt); blende = geh1(blende, rund && buehne < .6 && (!S || S.wo !== 'okular' || S.f > .5) ? 1 : 0, .5); buehne = geh1(buehne, stufe && (!S || S.wo !== 'folie' || S.f > .72 || kap === 4) ? 1 : 0, .55);
  if (kap === 1 && !offen && !su.stufe && !su.vorn) { su.hier = blende > .9 && zu && sb.w <= 26 ? su.hier + dt : 0; if (su.hier > .5) { su.vorn = sb.durch = true; ton.fertig(); suchen(); } }
  if (kap === 1 && blende > .4 && zu) ok.schritt(dt, sb.w, 1, gesehen); else if (kap === 3) { ok.schritt(dt, sb.w, 0); if (me.auto && zu) fahre(dt); if (me.lauf && blende > .6) messe(dt); } if (me.neu && (me.neu.t += dt) > 1.2 && !me.auto) { me.neu = null; if (kap === 3) tafelbild(); }
  if (kap === 2 && buehne > .6 && zu) at.schritt(dt, F); if (kap === 4 && zu) { const a = bo.weg?.ph; bo.schritt(dt); if (bo.weg?.ph !== a) zeige(); if (bo.art === 'sturz') absturz(); }
}
function zeichne(dt) {
  if (S?.wach && buehne < 1) { S.male(); if (!kap) schilder(); } const R = $('rohr'), a = S && S.f < 1 && S.wo !== 'geraet' ? S.auge() : { x: K.x + K.d / 2, y: K.y + K.d / 2, d: K.d }; R.style.visibility = blende > .01 ? 'visible' : 'hidden'; if (blende > .01) { R.style.opacity = blende; R.style.transform = `translate(${a.x - Kz.d / 2}px,${a.y - Kz.d / 2}px) scale(${a.d / Kz.d})`; const q = mi.width / Kz.d; M.setTransform(q, 0, 0, q, 0, 0); ok.male(M, Kz.d); }
  bild.style.opacity = buehne; if (buehne > 0) { X.setTransform(D, 0, 0, D, 0, 0); const g = X.createRadialGradient(F.x + F.w / 2, F.y + F.h / 2, 0, F.x + F.w / 2, F.y + F.h / 2, max(F.w, F.h) * .8); g.addColorStop(0, '#1b2f57'); g.addColorStop(1, '#070c18'); X.fillStyle = g; X.fillRect(0, 0, innerWidth, innerHeight); if (kap === 2) at.male(X, F, !at.lauf && $('karte').hidden && !['fern', 'leer'].includes(sc.schritt)); if (kap === 4) bo.male(X, F); }
  if (kap === 1 && su.stufe === 2 && !offen) striche(); else $('striche')?.remove(); if (kap === 3) { zahlen(); $('graph').style.opacity = blende; } if (!$('scheibe').hidden) sb.male(dt); wink();
}
function striche() {                                                            // Strichliste oben links, wird grün, wenn alle fünf da sind
  let e = $('striche'); if (!e) { e = document.createElement('div'); e.id = 'striche'; $('rohr').after(e); } const n = su.treffer; if (e.dataset.n === String(n)) return; e.dataset.n = n; e.innerHTML = `<svg viewBox="0 0 62 40" width="62" height="40" fill="none" stroke-linecap="round">${[0, 1, 2, 3, 4].map(i => `<path d="${i < 4 ? `M${11 + i * 12} 5L${8 + i * 12} 35` : 'M3 31L57 9'}" stroke="${i < n ? n > 4 ? '#7ff0a8' : '#ffc52e' : 'rgba(201,213,247,.28)'}" stroke-width="${i < n ? 4 : 2}"/>`).join('')}</svg>`;
}
function schilder() { const u = $('unten').getBoundingClientRect(), quer = u.left > 20 && innerWidth > innerHeight; beschrifte($('schilder'), S.schilder(), { r: quer && u.top < 60 ? u.left : innerWidth, u: quer ? innerHeight : u.top }); }

// ---------- Finger und Tasten im Bild ----------
let dreht = null;
gl.addEventListener('pointerdown', e => { if (!$('karte').hidden || jetzt() - seit < 250) return; gl.setPointerCapture(e.pointerId); ton.start(); if (!kap && S) dreht = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; if (kap === 1 && blende > .5) tippeBlitz(); if (kap === 2 && !at.griff && !at.lauf && at.m && buehne >= 1 && !['fern', 'leer'].includes(sc.schritt)) { at.griff = e.pointerId || 1; at.ziele(e.clientY); } if (kap === 4 && bo.art === 'bohr' && bo.m) { const n = bo.bahnBei(e.clientX, e.clientY); if (n > 2) { heb(n); zeige(); } } });
gl.addEventListener('pointermove', e => { if (dreht) { S.dreh.a = klemm(dreht.a - (e.clientX - dreht.x) * .006, -.8, 1.1); S.dreh.b = klemm(dreht.b + (e.clientY - dreht.y) * .005, -.2, .9); } if (at.griff === (e.pointerId || 1)) at.ziele(e.clientY); });
for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, e => { dreht = null; if (at.griff === (e.pointerId || 1)) { at.griff = null; if (n === 'pointerup' && kap === 2) schiess(); } });
function schiess() { if (!at.lauf && $('karte').hidden && at.plan.filter(p => p.hand).length < 3) at.plan.push({ y: at.y, verz: 0, hand: 1 }); }
gl.addEventListener('keydown', e => { const v = { ArrowUp: 1, ArrowDown: -1 }[e.key], los = e.key === 'Enter' || e.key === ' '; if (!v && !los) return; if (kap === 2 && at.m && buehne >= 1 && !['fern', 'leer'].includes(sc.schritt)) { e.preventDefault(); if (v) at.ziele(at.m.cy - (at.y + v * (at.fang ? .12 : .05)) * at.m.e); else schiess(); } if (kap === 1 && los) { e.preventDefault(); tippeBlitz(); } });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && me.auto) { halt(); zeige(); } });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
leeren(); try { S = new Szene(gl); S.stelle(sb.w); } catch (e) { console.warn('ohne 3D', e); }
zeige(); document.fonts?.ready.then(() => { platz(); if (S) S.wach = true; }); requestAnimationFrame(frame);
