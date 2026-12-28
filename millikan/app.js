// Ablauf: Öl zerstäuben, das Kamerabild ansehen, ein Tröpfchen zum Schweben bringen, Röntgenblitz, viele messen, am Ende die Treppe suchen. Danach ist alles frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Mikroskop, STRECKE, FELD } from './mikroskop.js';
import { Treppe } from './treppe.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { auftritt, beschrifte, wischfest } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, round, exp, log, random, sqrt, hypot } = Math, NB = '\u00a0', E19 = 1e19;
const komma = (x, n = 1) => x.toFixed(n).replace('.', ','), br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, gauss = () => sqrt(-2 * log(1 - random())) * Math.cos(2 * Math.PI * random());
const zehner = (x, n = 1) => { let e = Math.floor(Math.log10(x)), m = x / 10 ** e; if (+m.toFixed(n) >= 10) { m /= 10; e++; } return `${komma(m, n)}${NB}·${NB}10<sup>${String(e).replace('-', '−')}</sup>`; }, ladung = q => `<span class="nb">${komma(q)}${NB}·${NB}10<sup>−19</sup>${NB}C</span>`;
const ton = new Ton(), M = new Mikroskop($('mi')), klein = new Treppe($('streifen').firstElementChild, false); let S;
let ort = 'geraet', z = 'geraet', buch = [], auto = null, tipp = '', hebel = null, ruhe = 0, drin = 0, haelt = 0, gemerkt = 0, bewegt = false, gefunden = false, frei = false, sperre = 0, zuletzt = null, meins = null, vermutet = '', hin = 0, viel = 0, fuell = 0;      // viel: von selbst gemessene Tröpfchen, fuell: Zeit, bis die ersten im Kamerabild auftauchen

// ---------- Spannung: der Regler teilt gleichmäßig nach Verhältnissen, darum lässt sich überall gleich fein einstellen ----------
const FANG = .07, U0 = 150, zuVolt = v => v < 12 ? 0 : U0 * (P.UMAX / U0) ** ((v - 12) / 988), zuRegler = U => U < U0 ? 0 : 12 + 988 * log(U / U0) / log(P.UMAX / U0);
function spanne(U, vonHand) {
  if (!vonHand) $('reg').value = zuRegler(U); M.U = U; $('u').innerHTML = `${round(U < 1000 ? U / 5 : U / 10) * (U < 1000 ? 5 : 10)}${NB}V`; $('reg').setAttribute('aria-valuetext', `${round(U)} Volt`); $('schieb').hidden = U > 0;
}
function gleite(U, dauer = .5) { hebel = { von: M.U, nach: U, t: 0, d: dauer }; }
$('reg').addEventListener('input', () => { if (auto) return; if (z === 'schwebt' || z === 'fertig') return spanne(M.U); hebel = null; const alt = M.U, U = zuVolt(+$('reg').value);        // Was schwebt, bleibt stehen: Der Regler ist gesperrt, bis es weitergeht
  bewegt = true; spanne(U, true); if (!alt !== !M.U) ton.klack(); ruhe = 0; const Us = schwebeU(); if (!(Us && abs(U / Us - 1) < FANG)) { haelt = 0; if (M.wahl) M.wahl.haelt = 0; } });

// ---------- Zustände: genau ein gelber Knopf zeigt den nächsten Schritt ----------
const w = () => M.wahl, schwebeU = () => w() && w().n > 0 ? P.schwebe(w().r, w().n) : 0;
function satz(t) { if (t !== tipp) { const S = $('satz'), h = S.offsetHeight; tipp = t; S.innerHTML = `<p>${t}</p>`; if (S.offsetHeight !== h) platz(); } }
function zustand(n) {
  z = n; const L = $('los'), c = document.body.classList, viele = n === 'fertig' && !frei && buch.length > 1;
  const t = { geraet: 'Öl zerstäuben', nebel: 'Kamerabild ansehen', schwebt: 'Ladung messen', leer: !frei && buch.length > 1 ? viel >= 24 ? 'Rampe oder Treppe?' : 'Viele Tröpfchen messen' : '', fertig: frei ? 'Neues Tröpfchen' : viele ? 'Viele Tröpfchen messen' : 'Röntgenblitz', falsch: 'Anderes Tröpfchen', suche: 'Rampe oder Treppe?' }[n] || '';
  if (t) L.textContent = t; L.classList.toggle('weg', !t); L.classList.toggle('gruen', n === 'schwebt'); $('xr').hidden = !frei; $('xr').disabled = !(w()?.fall && w().n > 0 && ['fang', 'schwebt', 'fertig'].includes(n));
  for (const s of ['geraet', 'nebel', 'leer', 'fall', 'fang', 'schwebt', 'fertig', 'falsch', 'auto', 'suche']) c.toggle('z-' + s, s === n); $('zur').hidden = frei || n === 'geraet'; c.toggle('idle', n === 'geraet'); c.toggle('frei', frei); c.toggle('daten', buch.length > 0 || n === 'auto'); c.toggle('genug', !frei && buch.length > 1); $('reg').disabled = n === 'schwebt' || n === 'fertig'; $('reg').classList.toggle('ruft', n === 'fang' && buch.length < 2); for (const i of ['auto', 'aus', 'neu']) $(i).disabled = !!auto;
  if (n === 'geraet') satz('Zwei Stahlplatten, darüber eine Kammer. Zerstäube Öl hinein!'); if (n === 'nebel') satz('Einige Tröpfchen fallen durch ein Loch zwischen die Platten. Im Licht leuchten sie.');
  if (n === 'leer') satz(buch.length ? 'Tippe ein Tröpfchen an.' : 'Jeder Lichtpunkt ist ein winziges Öltröpfchen. Tippe eines an.'); if (n === 'fall') satz(buch.length > 1 ? 'Die Stoppuhr misst, wie schnell es sinkt.' : 'Schau zu: Es sinkt. Je schneller, desto schwerer ist es.'); platz();
}
function waehle(t) {
  if (auto || !t || ['geraet', 'nebel', 'suche'].includes(z) || w() && (z === 'fall' || z === 'schwebt' || !frei)) return;                                        // Läuft die Stoppuhr, zählt nur das erste Tröpfchen: Weitertippen darf sie nicht neu starten
  if (!buch.length && !t.gewaehlt) t.r = 1.14e-6; M.nimm(t, !frei); ton.tick(); haelt = 0; if (t.fall) return zustand('fang'); if (M.U) ton.klack(); if (M.U || hebel) gleite(0, .25); zustand('fall');
}
M.gestoppt = t => { if (auto) return; ton.tick(); zustand('fang'); satz(buch.length ? 'Fang es mit der Spannung auf.' : 'Jetzt kennen wir sein Gewicht. Schiebe die Spannung hoch und fang es auf!'); gemerkt = 3; bewegt = false; };
M.verloren = unten => { if (auto) return; ton.nein(); zustand('leer'); satz(unten ? 'Es ist auf der unteren Platte gelandet. Tippe ein anderes an.' : 'Es klebt an der oberen Platte. Tippe ein anderes an.'); gleite(0, .3); };
function pruefeSchweben(dt) {
  const t = w(); if (!t || auto) return; if (z === 'fall') { const u = M.uhr; $('uhr').innerHTML = `${komma(u ? u.t : 0)}${NB}s`; $('weg').firstElementChild.style.width = `${u ? max(0, min(1, (t.y - u.y) / STRECKE)) * 100 : 0}%`; if (M.U && !hebel) satz('Stell die Spannung zuerst auf 0. Erst wiegen, dann auffangen.'); return; }
  if (z !== 'fang') return; gemerkt -= dt; const U = M.U; ruhe += dt;
  if (t.n <= 0 && U > 900 && ruhe > .5) { zustand('falsch'); auftritt($('los')); satz(t.n ? 'Es fällt sogar schneller: Dieses Tröpfchen ist positiv geladen.' : 'Die Spannung ändert nichts: Dieses Tröpfchen ist nicht geladen.'); ton.nein(); return; }
  const Us = schwebeU(), d = Us ? U / Us - 1 : -1;
  drin = Us && abs(d) < FANG ? drin + dt : 0; if (drin > .28) {                                     // nah genug: Der Regler rastet sanft ein, ein kleiner Messfehler bleibt
    if (!haelt) { haelt = Us * (1 + .007 * gauss()); t.haelt = 1; } spanne(U + (haelt - U) * (1 - exp(-dt * 9))); if (drin > .8) { t.Us = haelt; spanne(haelt); drin = 0; zustand('schwebt'); auftritt($('los')); satz(buch.length > 1 ? 'Es schwebt!' : 'Es schwebt! Die elektrische Kraft hält genau sein Gewicht.'); ton.schwebt(); } return;
  }
  if (gemerkt > 0 && (!bewegt || d < 0 && ruhe < .3)) return; if (!U) satz('Schiebe die Spannung hoch, bis das Tröpfchen schwebt.'); else satz(d < -.25 ? 'Es sinkt noch. Mehr Spannung!' : d < 0 ? 'Fast. Noch etwas mehr.' : d < .3 ? 'Fast. Etwas weniger.' : 'Es steigt. Weniger Spannung!');
}
function trage(e) {                                                            // Messwert: Fallzeit und Schwebespannung → Ladung in 1e-19 C
  const r = P.radius(STRECKE * 1e-3 / e.t); e.q = P.ladung(STRECKE * 1e-3, e.t, e.U) * E19; e.G = P.gewicht(r); buch.push(e); klein.setze(buch.map(b => b.q), buch.length - 1); ton.punkt(e.q); zuletzt = e; if (!auto) meins = e; if (frei) klein.s = P.ausgleich(buch.map(b => b.q), 1.6);
}
function los() {
  sperre = performance.now() + 350;
  if (z === 'geraet') { ton.sprueh(); S?.spruehe(); fuell = 1.3; return zustand('nebel'); }
  if (z === 'nebel') return insRohr(); if (z === 'suche') return heft(); if (z === 'leer') return viel >= 24 ? automatisch() : vermuten();
  if (z === 'schwebt') {
    sperre = performance.now() + 700; const t = w(); if (!derselbe()) { trage({ t: t.fall, U: t.Us, n: t.n }); zuletzt.tr = t; } const n = buch.length, vor = n > 1 ? buch[n - 2] : null; zustand('fertig');
    satz(n === 1 ? `Ladung: ${ladung(zuletzt.q)} (Coulomb). Ein Röntgenblitz ändert sie.` : n === 2 && !frei ? `Vorher ${komma(vor.q)}, jetzt ${komma(zuletzt.q)}. Welche Werte sind möglich?` : `Ladung: ${ladung(zuletzt.q)}${gefunden && P.passt(zuletzt.q, klein.s) ? `, also ${round(zuletzt.q / klein.s)}${NB}e.` : ''}`); return;
  }
  if (z === 'fertig' && !frei) return buch.length < 2 ? roentgen() : vermuten();
  if (z === 'fertig' || z === 'falsch') { M.nimm(null); M.frisch(); gleite(0, .3); ton.klack(); zustand('leer'); }
}
const derselbe = () => zuletzt && !auto && zuletzt.tr === w() && zuletzt.n === w().n;                    // schon gemessen: Wer zurückgeht und wieder misst, bekommt keinen zweiten Punkt
// ---------- Zurück: ein Schritt nach dem anderen, alles Gemessene bleibt stehen ----------
function halte(e) { const t = w(); t.n = e.n; t.Us = haelt = e.U; t.haelt = 1; hebel = null; spanne(e.U); }
function zurueck() {
  sperre = performance.now() + 350; ton.klack(); const t = w(); drin = 0;
  if (z === 'auto') { auto = null; M.nimm(null); gleite(0, .3); zustand('leer'); return satz(`${viel} von 24 Tröpfchen gemessen. Weiter?`); }
  if (z === 'suche') return zustand('leer'); if (z === 'nebel') return anfang();
  if (z === 'fertig') { zustand('schwebt'); return satz('Es schwebt! Die elektrische Kraft hält genau sein Gewicht.'); }
  if (z === 'schwebt') { t.haelt = haelt = 0; gleite(0, .3); zustand('fang'); gemerkt = 0; return satz('Schiebe die Spannung hoch, bis das Tröpfchen schwebt.'); }
  if (z === 'fang' && t && zuletzt?.tr === t) { halte(zuletzt); zustand('fertig'); return satz(`Ladung: ${ladung(zuletzt.q)} (Coulomb). ${buch.length > 1 ? 'Und viele Tröpfchen?' : 'Ein Röntgenblitz ändert sie.'}`); }
  if (['fall', 'fang', 'falsch'].includes(z)) { M.nimm(null); M.frisch(); gleite(0, .3); return zustand('leer'); }
  if (z === 'leer') { M.nimm(null); ort = 'geraet'; klasse(); S?.vomBild(); if (!S) hin = 0; gleite(0, .3); zustand('nebel'); }
}
function roentgen() {                                                          // Röntgenstrahlen laden die Luft auf: Das Tröpfchen fängt Ladung ein oder verliert welche
  const t = w(); if (!t || !t.fall || auto) return; const alt = t.n, wahl = [1, 2, 3, 4, 5, 6].filter(n => n !== alt && P.schwebe(t.r, n) < P.UMAX * .95).sort((a, b) => abs(a - alt) - abs(b - alt)); t.n = wahl[random() < .7 || !frei ? 0 : min(1 + Math.floor(random() * 2), wahl.length - 1)]; t.haelt = 0; haelt = 0; ruhe = 0; M.blitz = 1; ton.roentgen(); zustand('fang'); satz(!M.U ? 'Die Ladung ist gesprungen. Schiebe die Spannung hoch.' : `Die Ladung ist gesprungen, es ${M.U > schwebeU() ? 'steigt' : 'sinkt'}! Bring es wieder zum Schweben.`); gemerkt = 3; bewegt = false;
}
// ---------- Viele Tröpfchen von selbst messen: erst gemächlich, dann schneller ----------
function automatisch() { if (auto) return; $('karte').hidden = true; heftZu(); hebel = null; if (frei) viel = 0; if (viel >= 24) { zustand('suche'); return satz('Nach der Größe geordnet: Was siehst du?'); } auto = { i: viel, n: 24, t: 0, phase: 0 }; zustand('auto'); satz('24 Tröpfchen im Zeitraffer'); }
function autoSchritt(dt) {
  const a = auto, takt = a.i < 3 ? 1 : a.i < 7 ? .68 : .46; a.t += dt / takt;
  if (!a.phase) { let t = M.tr.filter(t => abs(t.y - M.cam) < FELD * .6 && abs(t.x) < FELD * .6 && !t.fertig).sort((p, q) => p.z - q.z)[0]; if (!t) { t = M.neu(M.cam + (random() - .5) * FELD); t.x *= .5; M.tr.push(t); } t.frei = false; M.nimm(t); t.fertig = true; do t.n = 1 + Math.floor(random() * 6); while (P.schwebe(t.r, t.n) > P.UMAX * .97); t.fall = STRECKE * 1e-3 / P.fallen(t.r) * (1 + .008 * gauss()); hebel = { von: M.U, nach: P.schwebe(t.r, t.n) * (1 + .005 * gauss()), t: 0, d: .34 * takt }; a.phase = 1; a.t = 0; ton.tick(); }
  else if (a.phase === 1 && a.t > .52) { const t = w(); if (t) trage({ t: t.fall, U: hebel ? hebel.nach : M.U, n: t.n }); a.phase = 2; viel = ++a.i; satz(`${a.i} von ${a.n} Tröpfchen gemessen`); }
  else if (a.phase === 2 && a.t > .74) { a.phase = 0; if (a.i >= a.n) { auto = null; M.nimm(null); gleite(0, .3); ton.fertig(); if (frei) { zustand('leer'); satz('24 neue Werte, wieder auf der Treppe.'); } else { zustand('suche'); auftritt($('los')); satz('Nach der Größe geordnet: Was siehst du?'); } } }
}

// ---------- Auswertung: die Treppe ----------
let g = null, rast = 0, finger = false, halt = false;                          // halt: Nach dem Treffer bleibt der Regler stehen, bis der Finger losgelassen hat
for (const n of ['pointerup', 'pointercancel', 'touchend']) addEventListener(n, () => { finger = halt = false; });
function heftZu() { $('heft').hidden = true; g = null; tafel(); }
function heft() {
  $('karte').hidden = true; const H = $('heft'); H.hidden = false; H.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><div class="links"><h2>Rampe oder Treppe?</h2><canvas id="hk"></canvas></div><div class="rechts"><div class="regler"><label for="stufe">Höhe einer Stufe</label><output id="hw"></output><input id="stufe" type="range" min="100" max="300" value="${gefunden ? 160 : 260}" step="1"><span class="schieb" id="links" aria-hidden="true" hidden><svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>nach links</span></div><p id="hs"></p><div class="reihe" id="hb"></div></div>`;
  g = new Treppe($('hk'), true); g.zeigStufe = true; g.setze(buch.map(b => b.q)); platzHeft(); g.p.forEach(p => p.px = g.ort(p).x); $('stufe').addEventListener('pointerdown', () => { finger = true; halt = false; }); $('stufe').addEventListener('input', () => { const t = performance.now(); if (halt || t - rast < 300) { rast = t; $('stufe').value = round(g.s * 100); return; } gefunden = false; stufe(); }); H.querySelector('.zu').onclick = heftZu; $('hb').onclick = tat; tafel(); if (gefunden) treffer(true); else stufe(true);
}
function platzHeft() { if (!g) return; const r = $('hk').getBoundingClientRect(); g.groesse(r.width, r.height, min(2, devicePixelRatio || 1)); g.p.forEach(p => { if (p.px === null) p.px = g.ort(p).x; }); }
const VON = 1.5, BIS = 1.71;                                                    // in diesem Bereich rastet die Stufe ein
function stufe(start) {
  const s = +$('stufe').value / 100, q = buch.map(b => b.q), rot = q.filter(x => !P.passt(x, s)).length, vor = g.s; g.s = s; g.fertig = false; g.wach = 1; $('hw').innerHTML = `${komma(s, 2)}${NB}·${NB}10<sup>−19</sup>${NB}C`; if (!frei) $('hb').innerHTML = ''; $('links').hidden = !start;
  if (start) return $('hs').textContent = 'Rote Punkte liegen daneben. Mach die Stufen niedriger, bis alle weiß sind.', 0;
  if (s >= VON && s <= BIS || vor && (vor > BIS && s < VON || vor < VON && s > BIS)) { rast = performance.now(); halt = finger; return treffer(); }       // auch wer schnell darüber wischt, bleibt hier hängen
  $('hs').textContent = s > BIS ? `Noch ${rot} rote Punkte. Die Stufen sind zu hoch: weiter nach links!` : 'Jetzt sind die Stufen zu niedrig: ein Stück nach rechts!';
}
function treffer(schon) {
  const q = buch.map(b => b.q), s = P.ausgleich(q, 1.6); g.s = klein.s = s; g.fertig = klein.fertig = klein.zeigStufe = true; g.wach = klein.wach = 1; $('stufe').value = round(s * 100); $('hw').innerHTML = `${komma(s, 2)}${NB}·${NB}10<sup>−19</sup>${NB}C`; if (!gefunden && !schon) ton.fertig(); gefunden = true; frei = true; if (z === 'suche') zustand('leer');
  $('hs').textContent = `Eine Treppe! Alle Ladungen sind Vielfache derselben kleinsten Ladung e.`; $('hb').innerHTML = '<button class="gold" data-t="warum">Warum Stufen?</button><button data-t="rechnen">So wird gerechnet</button>';
}

// ---------- Karten ----------
function tafel() { document.body.classList.toggle('tafelauf', !$('karte').hidden || !$('heft').hidden); sperre = performance.now() + 260; }
function zu() { $('karte').hidden = true; heftZu(); }
function karte(h, ohne) { const K = $('karte'); K.innerHTML = (ohne ? '' : '<button class="zu" aria-label="Schließen">✕</button>') + h; K.hidden = false; $('heft').hidden = true; g = null; K.scrollTop = 0; tafel(); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); tat(e); });
function tat(e) {
  const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; const t = b.dataset.t;
  if (t === 'zu') return zu(); if (t === 'auto') { $('karte').hidden = true; return automatisch(); } if (t === 'heft') return heft(); if (t === 'rampe' || t === 'treppe') { vermutet = t; return automatisch(); } if (t === 'ohne') { vermutet = ''; return automatisch(); } if (t === 'warum') return warum(); if (t === 'rechnen') return rechnen(); if (t === 'wirklich') return wirklich(); if (t === 'neu') return neu();
}
const HER = t => `<button class="her" data-t="${t}" aria-label="Zurück"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const RAMPE = '<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M6 64 114 64 114 10z" fill="#2a3f80" stroke="#8fa8ee" stroke-width="2" stroke-linejoin="round"/>' + [[22, 52], [37, 44.500], [49, 38.500], [58, 34], [74, 26], [83, 21.500], [101, 12.500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff"/>`).join('') + '</svg>';
const TREPPE = '<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M6 64V52H33V39H60V26H87V13H114V64z" fill="#2a3f80" stroke="#8fa8ee" stroke-width="2" stroke-linejoin="round"/>' + [[13, 47.500], [24, 47.500], [40, 34.500], [52, 34.500], [73, 21.500], [93, 8.500], [106, 8.500]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff"/>`).join('') + '</svg>';
function vermuten() { karte(`<h2>Was glaubst du?</h2><p>Wir messen 24 weitere und ordnen alle nach der Größe ihrer Ladung. Was kommt heraus?</p><div class="bilder"><button data-t="rampe">${RAMPE}<b>Rampe</b>Jeder Wert ist möglich.</button><button data-t="treppe">${TREPPE}<b>Treppe</b>Es gibt nur feste Stufen.</button></div><div class="reihe" style="margin-top:12px"><button data-t="ohne">Ohne Vermutung messen</button></div>`); sperre = performance.now() + 700; }
// Tröpfchen mit überzähligen Elektronen auf den ersten Stufen
const kugel = (x, y, r, n) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#oel)" stroke="#e9c46a" stroke-width="1.500"/>` + [...Array(n)].map((_, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2, d = n > 1 ? r * .52 : 0; return `<g transform="translate(${x + d * Math.cos(a)} ${y + d * Math.sin(a)})"><circle r="5.500" fill="#2f7bff" stroke="#dbe8ff" stroke-width="1.200"/><path d="M-3 0H3" stroke="#fff" stroke-width="1.700"/></g>`; }).join('');
function warum() {
  karte(`<h2>Warum Stufen?</h2><svg viewBox="0 0 320 128" role="img" aria-label="Treppe: Tröpfchen mit einem, zwei und drei überzähligen Elektronen"><defs><radialGradient id="oel" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#d9a441" stop-opacity=".75"/><stop offset="1" stop-color="#7a5418" stop-opacity=".8"/></radialGradient></defs><path d="M4 124V104H108V80H212V56H316V124z" fill="#2a3f80" stroke="#8fa8ee" stroke-width="2" stroke-linejoin="round"/>${kugel(56, 84, 18, 1)}${kugel(160, 60, 18, 2)}${kugel(264, 36, 18, 3)}<g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="17" fill="#fff" text-anchor="middle"><text x="56" y="120">1 e</text><text x="160" y="108">2 e</text><text x="264" y="96">3 e</text></g></svg><p>Ladung gibt es nur in ganzen Portionen. Ein Tröpfchen trägt ein Elektron zu viel, oder zwei, oder drei, aber nie ein halbes. Eine Portion heißt Elementarladung:</p><p class="gross">e = 1,602${NB}·${NB}10<sup>−19</sup>${NB}C</p><p>${vermutet ? vermutet === 'treppe' ? 'Du hast richtig vermutet. ' : 'Statt der Rampe kam eine Treppe heraus. ' : ''}Dein Messwert: ${komma(klein.s || 1.6, 2)}${NB}·${NB}10<sup>−19</sup>${NB}C.</p><p><small>Quarks tragen Drittel davon, kommen aber nie einzeln vor.</small></p><div class="reihe">${HER('heft')}<button class="gold" data-t="zu">Frei messen</button><button data-t="wirklich">Was ist belegt?</button></div>`);
}
function rechnen() {
  const e = meins || zuletzt; if (!e) return; karte(`<h2>So wird gerechnet</h2><p>Dein letztes Tröpfchen sank ${komma(STRECKE)}${NB}mm in ${komma(e.t)}${NB}s. Daraus folgt sein Gewicht: <span class="nb">G = ${zehner(e.G)}${NB}N.</span></p><p>Beim Schweben zieht die elektrische Kraft genau so stark nach oben. Sie ist Ladung q mal Feldstärke, also Spannung U durch Plattenabstand d:</p><p class="formel"><span class="nb">q · ${br('U', 'd')} = G</span> &nbsp;→&nbsp; <span class="nb">q = ${br('G · d', 'U')}</span><br><span class="nb">q = ${br(`${zehner(e.G)}${NB}N · 0,016${NB}m`, `${round(e.U)}${NB}V`)}</span><br><span class="nb"><b>q = ${zehner(e.q / E19)}${NB}C</b></span></p><div class="reihe"><button class="gold" data-t="heft">Zurück zur Treppe</button></div>`);
}
function wirklich() { karte(TEXT + `<div class="reihe">${HER('warum')}<button class="gold" data-t="zu">Frei messen</button></div>`); }
const TEXT = `<h2>Was ist belegt?</h2><ul>
<li><b>So war es.</b> Robert Millikan und sein Doktorand Harvey Fletcher maßen ab Dezember 1909 gemeinsam in Chicago: zwei Messingplatten, 16${NB}mm voneinander entfernt, mehrere Tausend Volt und Öl aus einem Zerstäuber. Im Fernrohr leuchtete ein Tröpfchen wie ein Stern.</li>
<li><b>Fletchers Anteil.</b> Über der großen Arbeit von 1910 steht nur Millikans Name, erst im Text nennt er Fletcher. Den Nobelpreis bekam 1923 Millikan allein.</li>
<li><b>Der Wert.</b> 1913 kam Millikan auf <span class="nb">1,592${NB}·${NB}10<sup>−19</sup>${NB}C,</span> das sind 0,6${NB}% zu wenig. Er hatte vor allem mit einem zu kleinen Wert für die Zähigkeit der Luft gerechnet.</li>
<li><b>Die Auswahl.</b> Millikan schrieb, seine 58 Tröpfchen seien alle gewesen, die er in 60 Tagen untersuchte. In seinen Notizbüchern stehen mehr. Sein Ergebnis hätten sie kaum verändert.</li>
<li><b>Das Gerät ist modern nachgestellt.</b> So würde man es heute bauen: Edelstahl statt Messing, Leuchte statt Bogenlampe, Kamera und Bildschirm statt Fernrohr. Die Kammer ist hier aus Glas, damit man den Ölnebel sieht.</li>
<li><b>Hier vereinfacht.</b> Bei Öl stoppte man meist, wie schnell ein Tröpfchen sinkt und steigt, statt es schweben zu lassen. Röntgenstrahlen kamen erst später dazu, vorher half Radium. Die Messwerte berechnet der Computer, mit kleinen Messfehlern.</li></ul>
<small>Quellen: Millikan, Science 32 (1910) 436, Physical Review 32 (1911) 349 und 2 (1913) 109. Bearden, Physical Review 56 (1939) 1023. Franklin, Historical Studies in the Physical Sciences 11 (1981) 185.</small>`;

// ---------- Gerät und Kamerabild ----------
function klasse() { const c = document.body.classList; for (const o of ['geraet', 'rohr']) c.toggle(o, o === ort); }
function insRohr() { ort = 'rohr'; klasse(); hin = 0; fuell = 0; if (!M.da) M.fuelle(); S?.zumBild(); zustand('leer'); }
function anfang() { ort = 'geraet'; klasse(); fuell = 0; M.nimm(null); M.da = false; M.tr = []; S?.zumGeraet(); zustand('geraet'); }
function neu() { auto = null; buch = []; gefunden = frei = false; zuletzt = meins = null; vermutet = ''; viel = 0; klein.zeigStufe = klein.fertig = false; klein.setze([]); klein.p = []; klein.wach = 1; M.nimm(null); M.nr = 0; hebel = null; spanne(0); $('karte').hidden = true; heftZu(); anfang(); }
const frisch = f => () => { if (performance.now() < sperre) return; ton.start(); f(); };
$('los').onclick = frisch(los); $('zur').onclick = frisch(zurueck); $('xr').onclick = frisch(roentgen); $('auto').onclick = frisch(automatisch); $('aus').onclick = frisch(heft); $('neu').onclick = frisch(neu); $('streifen').onclick = frisch(() => { if (!auto && (frei || z === 'suche')) heft(); });
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && (!$('karte').hidden || !$('heft').hidden)) zu(); });
wischfest($('rohr')); $('mi').addEventListener('pointerdown', e => { if (ort !== 'rohr' || performance.now() < sperre) return; if (!$('karte').hidden || !$('heft').hidden) return zu(); const r = $('mi').getBoundingClientRect(), t = M.waehle(e.clientX - r.left, e.clientY - r.top); if (t && t !== w()) waehle(t); });
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (ort === 'geraet' && S) { p = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); } }); g.addEventListener('pointermove', e => { if (p) { S.dreh.a = max(-.9, min(.9, p.a - (e.clientX - p.x) * .006)); S.dreh.b = max(-.2, min(.7, p.b + (e.clientY - p.y) * .005)); } }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => p = null); }

// ---------- Größe, Bildschleife ----------
let feld = { x: 0, y: 0, d: 300 }, ziel = 0, hoechst = 0, masse = '';
function platz() {
  const W = innerWidth, H = innerHeight, U = $('unten'), c = document.body.classList, u = U.getBoundingClientRect(), quer = u.left > W * .3, dicht = min(2, devicePixelRatio || 1), o = quer ? 14 : 58;
  c.add('voll'); if (masse !== `${W}x${H}${frei}`) { masse = `${W}x${H}${frei}`; hoechst = 0; } const hoch = hoechst = max(hoechst, U.getBoundingClientRect().height); c.remove('voll'); const L = quer ? { x: 14, r: u.left - 14, u: H - 14 } : { x: 14, r: W - 14, u: H - hoch - 4 };
  const links = quer && H < 521 ? 60 : 0, d = max(150, min(L.r - L.x - links, L.u - o) - 26), y = (o + (quer ? L.u : u.top - 4)) / 2 - d / 2; if (d !== feld.d || quer || ort !== 'rohr') feld.y = y; ziel = y; feld.x = (L.x + links + L.r) / 2 - d / 2; feld.d = d;
  const R = $('rohr'); R.style.width = R.style.height = d + 'px'; M.groesse(d, dicht); const s = $('streifen').getBoundingClientRect(); if (s.width) klein.groesse(s.width, s.height, dicht); platzHeft();
  const t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 50 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 40, w: u.left, h: H - 50 } : { x: 0, y: a, w: W, h: max(200, u.top - a - 4) }, feld);
}
let alt = 0;
function bewege(dt) {
  if (fuell > 0 && (fuell -= dt) <= 0) { M.fuelle(); for (const t of M.tr) t.an = -4 * random(); }
  if (hebel) { hebel.t = min(hebel.d, hebel.t + dt); const k = hebel.t / hebel.d, e = k * k * (3 - 2 * k); spanne(hebel.von + (hebel.nach - hebel.von) * e); if (k === 1) hebel = null; }
  if (ort === 'rohr') { hin = min(1, hin + dt / 1.25); const o = ziel - feld.y; if (abs(o) > .3) { feld.y += o * (1 - exp(-dt * 8)); if (S?.fahrt === 1) { S.setze(); S.wach = true; } } else feld.y = ziel; } if (ort === 'geraet' && M.da) M.schritt(dt); else if (ort === 'rohr' && $('karte').hidden && !g || auto) { M.schritt(dt); if (auto) autoSchritt(dt); else pruefeSchweben(dt); } else M.zeit += dt; klein.schritt(dt); g?.schritt(dt); if (S && (ort !== 'rohr' || S.fahrt < 1)) { S.schritt(dt); S.wach = true; }
}
function zeichne() {
  const R = $('rohr'), f = S ? S.fahrt : ort === 'rohr' ? hin : 0, k = max(0, min(1, (f - .6) / .3)), a = S && f < 1 ? S.auge() : { x: feld.x + feld.d / 2, y: feld.y + feld.d / 2, d: feld.d };       // Das Bild leuchtet erst auf dem Bildschirm im Gerät und wächst mit ihm
  R.style.visibility = k > .01 ? 'visible' : 'hidden'; R.style.opacity = k; R.style.transform = `translate(${a.x - feld.d / 2}px,${a.y - feld.d / 2}px) scale(${a.d / feld.d})`;
  if (k > .01 || S && S.wach) M.male({ schwebt: z === 'schwebt' || z === 'fertig' }); if (S?.wach && f < 1) S.neuesBild(); klein.male(); g?.male(); if (S?.wach) { S.male(); S.wach = false; $('schilder').style.visibility = f > 0 ? 'hidden' : ''; if (ort === 'geraet') schilder(); }
}
function schilder() { const U = $('unten').getBoundingClientRect(), quer = U.left > 20; beschrifte($('schilder'), S.schilder(), { r: quer && U.top < 60 ? U.left : innerWidth, u: quer ? innerHeight : U.top }); }
function frame(t) { requestAnimationFrame(frame); const dt = min(.2, max(0, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(); }
addEventListener('resize', () => { platz(); if (S) S.wach = true; });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl'), $('mi')); } catch (e) { console.warn('ohne 3D', e); }
klein.setze([]); spanne(0); anfang(); document.fonts?.ready.then(platz); requestAnimationFrame(frame); $('los').disabled = false;
