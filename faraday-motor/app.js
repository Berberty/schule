// Ablauf: erst kreist der Draht um den Magneten, dann im zweiten Becher der Magnet um den Draht. Immer ein Satz und ein gelber Knopf. Danach ist alles frei. Nichts wird gespeichert.
import { MASS } from './mass.js';
import { Motor } from './physik.js';
import { Szene } from './szene.js';
import { beschrifte } from './buehne.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), cv = document.getElementById('gl'), { min, max, abs, round, hypot, exp, PI, sin, cos, sign, atan2 } = Math, B = document.body.classList, RUNDE = 2 * PI, ZIEL = 80, IMAX = MASS.strom.max;
const ton = new Ton(); let K = new Motor('draht'), S = null;
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) B.add('museum');
let schritt = 0, dauer = 0, strom = MASS.strom.anfang, an = false, lauf = null, griff = null, um = null, ab = 0, gefuehrt = 0, tempo = 0, ueber = 0, vermutet = '', frei = false, sperre = 0, tippSatz = '', knopf = '', gezogen = false, zurueck = false, ruht = !!MUSEUM, ohne = 0, kaputt = false, reglerZug = false, ort = 'draht';

// ---------- Handgriffe ----------
function schalte(ein) { if (an === ein || S.faehrt || lauf) return; ton.start(); an = ein; if (ein) ton.klick(); else ton.klick(); if (frei) zeige(); }
// Ein Vorgang läuft von selbst ab und lässt sich durch Tippen weder neu starten noch abbrechen
function vorgang(teile, wohin) { ton.start(); griff = null; K.halt = null; lauf = { t: 0, teile, wohin, war: an }; an = false; if (lauf.war) ton.klick(); }
const tauschen = () => vorgang([[.75, () => { S.tauschZiel = 1 - S.tauschZiel; ton.klick(); }], [2.05, () => ton.klick()], [2.2, () => { if (!frei) K.halt = FEST; }], [2.35, () => { an = true; ton.klick(); }], [2.7]], 'tausch');
const umdrehen = () => vorgang([[.55, () => { if (ort === 'draht') K.halt = atan2(sin(K.phi), cos(K.phi)) > 2.4 || atan2(sin(K.phi), cos(K.phi)) < -1.6 ? 2.4 : .75; }], [.95, () => { S.umZiel = Math.floor(S.umZiel) + 1; }], [3.2, () => { K.halt = frei ? null : FEST; ton.klick(); }], [3.35, () => { an = true; ton.klick(); }], [3.7]], 'um');
const mehr = () => { mehrZiel = 15; }; let mehrZiel = 0, selbst = false;

// ---------- Der rote Faden ----------
// satz: was man sieht und tun soll; los: gelber Knopf; weiter: Bedingung, geprüft in jedem Takt; wink: gelbes Schildchen am Draht
const runden = () => abs(K.weg - ab) / RUNDE;
const FEST = .6;                                                              // Hier steht der Draht fest: Daumen nach oben, Zeigefinger nach rechts, Mittelfinger nach vorn
const VORN = -1.75;                                                           // Hier wartet der Magnet: vorn im Becher, die Kraft zeigt nach links
const FADEN = [
  { ort: 'draht', satz: 'Der Draht hängt lose in flüssigem Metall. Schalte den Strom ein!', los: ['Strom einschalten', () => schalte(true)], namen: true, tipp: () => true, weiter: () => an },
  { ort: 'draht', satz: () => !an ? 'Der Strom ist aus.' : runden() < .7 ? 'Das Netzgerät zeigt 4 Ampere: Jetzt fließt Strom.' : runden() < 3 ? 'Der Draht kreist um den Magneten, Runde um Runde!' : 'Er läuft, solange Strom fließt. Schalte den Strom aus!', los: () => an && runden() >= 3 ? ['Strom ausschalten', () => schalte(false)] : null, wert: 'runden', tipp: () => an && runden() >= 3, weiter: () => !an && !K.w && dauer > 1 },
  { ort: 'draht', satz: 'Ohne Strom bleibt er stehen. Aber warum läuft er im Kreis?', los: ['Nimm deine linke Hand', () => gehe(3)] },
  // Drei-Finger-Regel der linken Hand: Daumen Elektronen, Zeigefinger Magnetfeld, Mittelfinger Kraft. Der Draht steht dabei fest.
  { ort: 'draht', satz: () => dauer < 2.8 ? 'Strom an! Der Draht wird noch festgehalten.' : '<b class="f1">Daumen</b> nach oben: So laufen die Elektronen, von Minus nach Plus.', los: () => dauer > 3.6 ? ['Zeigefinger dazu', () => gehe(4)] : null, hand: () => dauer < 2.6 ? 0 : 1, halt: FEST, nah: true, nord: true, an: () => { an = true; ton.klick(); } },
  { ort: 'draht', satz: '<b class="f2">Zeigefinger</b> nach rechts: So zeigt das Magnetfeld, vom Nordpol weg.', los: () => dauer > 1.4 ? ['Mittelfinger dazu', () => gehe(5)] : null, hand: 2, halt: FEST, nah: true, linien: true, nord: true },
  { ort: 'draht', satz: '<b class="f3">Mittelfinger</b> nach vorn: Dorthin drückt die Kraft den Draht!', los: () => dauer > 1.4 ? ['Draht herumführen', () => gehe(6)] : null, hand: 3, halt: FEST, nah: true, linien: true, kraft: true, nord: true },
  { ort: 'draht', satz: () => griff || selbst ? 'Achte auf die Kraft: Wohin zeigt sie?' : 'Führ den Draht mit dem Finger einmal im Kreis!', los: () => dauer > 9 && !griff && !selbst ? ['Draht herumführen', () => { selbst = true; ton.start(); }] : null, wink: () => griff || selbst ? '' : 'halt', hand: 3, halt: true, nah: true, linien: true, kraft: true, nord: true, fassen: true, an: () => { gefuehrt = 0; selbst = false; }, weiter: () => gefuehrt > 5.6, gut: true },
  { ort: 'draht', satz: () => lauf ? 'Jedes Kabel wandert an die andere Buchse.' : griff ? 'Die Kraft zeigt immer zur Seite, nie zum Magneten. Lass los!' : 'Immer zur Seite, nie zum Magneten hin: Darum kreist er und kommt nie an.', los: () => !lauf && !griff && dauer > 2.2 ? ['Plus und Minus tauschen', tauschen] : null, hand: 3, nah: () => !lauf, linien: () => !lauf, kraft: () => !lauf, pole: () => !!lauf, nord: true, fassen: true, weiter: () => S.tauschZiel === 1 && !lauf },
  // Vorhersagen: erst die eigene Hand drehen, dann loslassen
  { ort: 'draht', satz: 'Die Elektronen laufen jetzt nach unten. <b class="f1">Daumen</b> nach unten: Wohin zeigt dein <b class="f3">Mittelfinger</b>?', los: () => dauer > 1.4 ? ['Draht loslassen', () => gehe(9)] : null, hand: 2, halt: FEST, nah: true, linien: true, nord: true },
  { ort: 'draht', satz: () => lauf ? (S.um < .55 ? 'Der Magnet kommt heraus und wird umgedreht.' : 'Jetzt ist der grüne Südpol oben.') : 'Nach hinten: Die Kraft ist umgekehrt, der Draht kreist andersherum!', los: () => !lauf && runden() >= 1.6 ? ['Magnet umdrehen', umdrehen] : null, hand: 3, nah: () => !lauf, linien: () => !lauf, kraft: () => !lauf, nord: true, fassen: true, weiter: () => S.umZiel === 1 && !lauf },
  { ort: 'draht', satz: 'Das Magnetfeld zeigt jetzt zum Südpol hin. Dreh auch den <b class="f2">Zeigefinger</b> um: Wohin zeigt der <b class="f3">Mittelfinger</b>?', los: () => dauer > 1.4 ? ['Draht loslassen', () => gehe(11)] : null, hand: 2, halt: FEST, nah: true, linien: true, nord: true },
  { ort: 'draht', satz: 'Wieder nach vorn: Er kreist wie am Anfang.', los: () => runden() >= 1.6 ? ['Mach ihn schneller!', () => gehe(12)] : null, hand: 3, nah: true, linien: true, kraft: true, nord: true, fassen: true },
  { ort: 'draht', satz: () => nochmal ? 'Mehr Strom, mehr Kraft: Das hast du schon geschafft.' : mehrZiel || strom > 4.4 && tempo < ZIEL ? 'Mehr Strom, mehr Kraft. Weiter!' : `Mehr Strom, mehr Kraft. Schaffst du ${ZIEL} Runden in der Minute?`, los: () => nochmal ? ['Weiter', () => gehe(13)] : dauer > 16 && !mehrZiel && !lauf ? ['Mehr Strom', mehr] : null, wert: 'tempo', regler: 'eins', an: () => { ueber = 0; }, weiter: () => !nochmal && ueber > .9, gut: true },
  { ort: 'draht', satz: 'Geschafft! Solange Strom fließt, dreht er sich: Das ist ein Motor.', los: ['Zum zweiten Becher', () => gehe(14)], wert: 'tempo' },
  { ort: 'magnet', satz: 'Jetzt ist der Draht fest. Dafür schwimmt der Magnet im Quecksilber.', los: ['Was wird passieren?', () => vermuten()], namen: true, an: () => { an = false; strom = 12; vermutet = ''; }, weiter: () => vermutet },
  { ort: 'magnet', satz: 'Schau auf den Magneten und schalte den Strom ein!', los: ['Strom einschalten', () => schalte(true)], tipp: () => true, nord: true, weiter: () => an },
  { ort: 'magnet', satz: () => runden() < .5 ? 'Der Strom fließt. Achte auf den Magneten!' : 'Der Magnet kreist um den Draht! Aber warum?', los: () => runden() >= 1.4 ? ['Warum kreist er?', () => gehe(17)] : null, nord: true },
  // Die Begründung: Kompassnadeln zeigen das Magnetfeld des Stroms, dann drückt dasselbe Feld den Nordpol des Magneten
  { ort: 'magnet', satz: () => S.probe < .5 ? 'Der Magnet kommt kurz heraus.' : 'Kompassnadeln statt Magnet. Ohne Strom zeigen sie alle nach Norden.', los: () => S.probe === 1 ? ['Strom einschalten', () => schalte(true)] : null, tipp: () => S.probe === 1, probe: true, halt: VORN, nah: true, steil: true, an: () => { an = false; }, weiter: () => an },
  { ort: 'magnet', satz: () => dauer < 2.2 ? 'Schau, wohin sich die roten Nordpole drehen!' : 'Strom macht ein Magnetfeld rund um den Draht. Ihm folgt jeder rote Nordpol.', los: () => dauer > 3.4 ? ['Magnet wieder hinein', () => gehe(19)] : null, probe: true, halt: VORN, nah: true, steil: true, linien: true },
  { ort: 'magnet', satz: () => S.probe ? 'Jetzt kommt der große Magnet zurück, mit dem Nordpol nach oben.' : 'Das Magnetfeld drückt auch seinen Nordpol im Kreis herum.', los: () => !S.probe && dauer > 3 ? ['Magnet loslassen', () => gehe(20)] : null, halt: VORN, nah: true, steil: true, linien: true, kraft: () => !S.probe, nord: () => !S.probe },
  { ort: 'magnet', satz: () => runden() < .8 ? 'Überall drückt ihn das Magnetfeld weiter im Kreis.' : 'Darum kreist er, solange Strom fließt!', los: () => runden() >= 1 ? ['Was heißt das?', () => ergebnis()] : null, nah: true, steil: true, nord: true, linien: true, kraft: true },
];
// Zurück: Jeder Schritt findet das Gerät so vor, wie er es braucht: [Kabel getauscht, Magnet umgedreht, Strom an]. Was schon geschafft ist, muss man nicht noch einmal schaffen, dann hilft „Weiter“.
const LAGE = [[0, 0, 0], [0, 0, 1], [0, 0, 0], [0, 0, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1], [1, 0, 1], [1, 0, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 0, 0], [1, 0, 0], [1, 0, 1], [1, 0, 0], [1, 0, 1], [1, 0, 1], [1, 0, 1]];
let nochmal = false; function zurueck_() {
  if (S.faehrt || lauf || !frei && !schritt) return; ton.klick(); sperre = performance.now() + 350; if (frei) { frei = false; if (ort !== 'magnet') stelle('magnet'); schritt = 20; knopf = tippSatz = ''; S.tausch = S.tauschZiel = 1; S.kabelNeu(); S.um = S.umZiel = 0; strom = 12; an = true; ab = K.weg; return folgen(); }
  const n = schritt - 1, [t, u, e] = LAGE[n]; griff = null; selbst = false; K.halt = null; mehrZiel = 0; if (S.tausch !== t) { S.tausch = S.tauschZiel = t; S.kabelNeu(); } if (FADEN[n].ort === ort) S.um = S.umZiel = u; if (n < 12) strom = MASS.strom.anfang; else if (n < 14) strom = staerke; gehe(n, true); an = !!e; zeige();
}
let staerke = 15;
const freiSatz = n => griff ? 'Der Pfeil zeigt, wohin die Kraft drückt.' : abs(strom) < .3 ? `Ohne Strom steht der ${n} still.` : S.tauschZiel ? 'Plus und Minus sind jetzt vertauscht.' : 'Schieb den Regler nach links über die Mitte: Was passiert?';
const FREI = {
  draht: { ort: 'draht', satz: () => freiSatz('Draht'), los: () => lauf ? null : ['Magnet umdrehen', umdrehen], zwei: ['Anderer Becher', () => stelle('magnet')], wert: 'tempo', regler: 'beide', hand: 3, linien: true, kraft: true, nord: true, pole: true, fassen: true },
  magnet: { ort: 'magnet', satz: () => freiSatz('Magnet'), los: () => lauf ? null : ['Magnet umdrehen', umdrehen], zwei: ['Anderer Becher', () => stelle('draht')], wert: 'tempo', regler: 'beide', linien: true, kraft: true, nord: true, pole: true },
};
const wert = x => typeof x === 'function' ? x() : x, nun = () => frei ? FREI[ort] : FADEN[schritt];
const HALT = 'herumführen<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.500-5.800M18 2v5h-5" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let winkt = '', karteAuf = false;
function zeige() {                                                             // Satz, Knöpfe, Messwert, Regler und Schildchen zum Schritt
  if (kaputt) return;
  const F = nun(), t = wert(F.satz), faehrt = S.faehrt || S.ort !== ort, l = faehrt ? null : wert(F.los), z = F.zwei, L = $('los'); let neu = false;
  if (t !== tippSatz) { tippSatz = t; $('satz').innerHTML = `<p>${t}</p>`; neu = true; }
  const weg = faehrt || !!lauf, k = (l ? l[0] : '') + '|' + (z ? z[0] : '') + weg; if (k !== knopf) { knopf = k; const hatte = [L, $('zwei')].includes(document.activeElement); if (l) L.textContent = l[0]; L.classList.toggle('weg', !l); $('zwei').hidden = !z; $('zwei').classList.toggle('weg', weg); if (z) $('zwei').textContent = z[0]; if (hatte && !l) { zurueck = true; cv.focus({ preventScroll: true }); } else if (l && zurueck && !karteAuf) { zurueck = false; if (document.activeElement === cv) L.focus({ preventScroll: true }); } sperre = performance.now() + 300; neu = true; }      // der zweite Tipp eines Doppeltipps trifft nicht schon den nächsten Schritt
  { const Z = $('zur'), h = !frei && !schritt || kaputt; if (Z.hidden !== h) { Z.hidden = h; neu = true; } Z.classList.toggle('weg', weg); }
  const w = F.wert || ''; if ($('wert').dataset.w !== w) { $('wert').dataset.w = w; $('wert').hidden = !w; neu = true; } messe(w);
  const r = F.regler || ''; if ($('regler').dataset.r !== r) { if (!r && document.activeElement === $('reg')) { if (l) L.focus({ preventScroll: true }); else { zurueck = true; cv.focus({ preventScroll: true }); } } $('regler').dataset.r = r; $('regler').hidden = !r; const R = $('reg'); R.min = r === 'beide' ? -IMAX : 0; R.classList.toggle('beide', r === 'beide'); R.classList.toggle('steigt', r !== 'beide'); R.value = r === 'beide' && S.tauschZiel ? -strom : strom; neu = true; } if (r) stand();
  const h = !karteAuf && !faehrt && wert(F.wink) || ''; if (h !== winkt) { winkt = h; $('wink').hidden = !h; if (h) $('wink').innerHTML = HALT; }
  S.zeigt = !!wert(F.linien); S.pfeilt = !!wert(F.kraft); S.lange = !!F.hand && !frei; S.hand = lauf || karteAuf ? 0 : wert(F.hand) || 0; S.bogenAn = !wert(F.nah) && !karteAuf; S.blickZiel = wert(F.nah) ? 1 : 0; S.probeZiel = !frei && F.probe ? 1 : 0; S.steilZiel = !frei && F.steil ? 1 : 0; if (neu) platz();
}
let letzt = ''; function messe(w) {
  if (!w) return; const n = w === 'runden' ? min(3, Math.floor(runden())) : round(tempo), voll = w === 'runden' ? min(1, runden() / 3) : min(1, tempo / ZIEL), s = w + n + voll.toFixed(2) + frei; if (s === letzt) return; letzt = s; const [a, o, b] = $('wert').children;
  a.textContent = w === 'runden' ? 'Runden' : 'Runden in der Minute'; o.textContent = `${n}`; o.classList.toggle('gut', !frei && voll >= 1); $('wert').classList.toggle('knapp', frei); b.firstElementChild.style.width = `${(voll * 100).toFixed(0)}%`;
}
let standAlt = ''; function stand() { const v = +$('reg').value, s = `${abs(v).toLocaleString('de-DE')}\u00a0Ampere`; if (s !== standAlt) { standAlt = s; $('amp').textContent = s; } $('reg').classList.toggle('ruft', !gezogen); { const h = $('regler').querySelector('.schieb'); h.hidden = gezogen || frei; h.style.left = `calc(${(v - +$('reg').min) / (IMAX - +$('reg').min) * 100}% + ${26 - 38 * v / IMAX}px)`; } }
function gehe(n, wieder = false) {
  if (schritt === 12 && n === 13) staerke = strom; nochmal = wieder; schritt = n; dauer = 0; ab = K.weg; const F = FADEN[n]; if (!F.halt && !griff) K.halt = null; if (F.ort !== ort) stelle(F.ort); F.an?.(); B.toggle('idle', !n); S.heim = true; zeige();
}
function stelle(o) { ort = o; an = false; lauf = griff = null; K.halt = null; S.wechsel(o); S.heim = true; if (frei) an = true; zeige(); }

// ---------- Tafeln ----------
let lebt = null;
function tafel(html, zuTun = () => {}, bewegt = null) { const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; k.zuTun = zuTun; lebt = bewegt; karteAuf = true; griff = um = null; B.add('tafelauf'); $('unten').inert = cv.inert = true; { const h = k.querySelector('h2'); h.id = 'ueber'; h.tabIndex = -1; h.focus({ preventScroll: true }); } sperre = performance.now() + 300; lebt?.(0); zeige(); platz(); return k; }
function zu(nichts) { const f = $('karte').zuTun; $('karte').hidden = true; lebt = null; karteAuf = false; B.remove('tafelauf'); $('unten').inert = cv.inert = false; sperre = performance.now() + 300; if (!nichts) f?.(); zeige(); platz(); if (!karteAuf) { const L = $('los'); if (L.classList.contains('weg')) { zurueck = true; cv.focus({ preventScroll: true }); } else L.focus({ preventScroll: true }); } }
$('karte').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || performance.now() < sperre) return; if (b.classList.contains('zu')) return zu(); TAT[b.dataset.t]?.(b); });
const VON = `<circle cx="60" cy="52" r="42" fill="#59626e"/><circle cx="60" cy="52" r="42" fill="none" stroke="#dfe6ee" stroke-width="2.500"/><circle cx="60" cy="52" r="5" fill="#d98a55"/>`, STAB = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#b8291d"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="14" fill="#fff">N</text>`, bildchen = i => `<svg viewBox="0 0 120 104" aria-hidden="true">${VON}${i}</svg>`;
const vermuten = () => tafel(`<h2>Was glaubst du?</h2><p>Du schaust von oben in den Becher. In der Mitte der Draht, daneben der Magnet. Gleich fließt Strom.</p><div class="bilder drei"><button data-t="klebt">${bildchen(STAB(46, 52) + '<path d="M16 52H30M25 46l6 6-6 6" fill="none" stroke="#ffc52e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')}<b>Er klebt</b>am Draht.</button><button data-t="steht">${bildchen(STAB(34, 52))}<b>Er bleibt</b>einfach stehen.</button><button data-t="kreist">${bildchen('<path d="M34 52A26 26 0 1 0 47 29.500" fill="none" stroke="#ffc52e" stroke-width="3" stroke-linecap="round"/><path d="M56.500 29.900L47 29.500l4.500-8.300" fill="none" stroke="#ffc52e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + STAB(34, 52))}<b>Er kreist</b>um den Draht.</button></div><div class="reihe"><button data-t="offen">Erst ausprobieren</button></div>`);
const PF = (x, y, u, v, f = '#ffc52e', id = '') => { const l = hypot(u, v) || 1, a = u / l, b = v / l; return `<path ${id ? `id="${id}"` : ''} d="M${x} ${y}l${u} ${v}m${-a * 7 - b * 5} ${-b * 7 + a * 5}l${a * 7 + b * 5} ${b * 7 - a * 5}l${-a * 7 + b * 5} ${-b * 7 - a * 5}" fill="none" stroke="${f}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; };
function ergebnis() {                                                          // Links kreist der Draht (1821), rechts bewegt sich der Magnet in der Spule (1831)
  const A = `<svg viewBox="0 0 140 108" aria-hidden="true"><rect x="4" y="26" width="34" height="24" rx="3" fill="#d3dbe6"/><rect x="8" y="30" width="26" height="10" rx="1.5" fill="#0a1a3a"/><text x="21" y="38.500" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="9" fill="#8fe6ff">4,0 A</text><path d="M21 26V12H92v12" fill="none" stroke="#ffb066" stroke-width="2.500"/><path d="M21 50v50h71V84" fill="none" stroke="#ffb066" stroke-width="2.500"/><ellipse cx="92" cy="76" rx="38" ry="13" fill="#8d97a3" stroke="#dfe6ee" stroke-width="2"/><g id="m1"><rect x="87.500" y="50" width="9" height="28" rx="2" fill="#b8291d"/></g><path id="d1" stroke="#ffb27a" stroke-width="4" stroke-linecap="round"/><rect id="m3" x="87.500" y="50" width="9" height="28" rx="2" fill="#b8291d"/></svg>`;
  const Z = `<svg viewBox="0 0 140 108" aria-hidden="true"><path d="M51 84V98H112V46" fill="none" stroke="#e29a63" stroke-width="2.500"/><rect id="m2" x="60" y="66" width="56" height="12" rx="2" fill="#dfe4ec"/><g stroke="#e29a63" stroke-width="4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${16 + i * 7} 60v24"/>`).join('')}</g><path d="M16 60V46H70" fill="none" stroke="#e29a63" stroke-width="2.500"/><path d="M62 46A30 30 0 0 1 122 46z" fill="#0b1c3c" stroke="#d3dae2" stroke-width="1.5"/><g id="z2"><path d="M89.500 45L92 21l2.500 24z" fill="#ff4a35"/></g><circle cx="92" cy="45" r="3" fill="#d3dae2"/></svg>`;
  tafel(`<h2>Aus Strom wird Bewegung</h2><div class="paar"><figure>${A}<figcaption><b>1821</b>Strom macht Bewegung</figcaption></figure><figure>${Z}<figcaption><b>1831</b>Bewegung macht Strom</figcaption></figure></div><p>${{ kreist: 'Du hast richtig vermutet: ', klebt: 'Er klebt nicht, denn die Kraft zeigt nicht zum Draht hin. ', steht: 'Er blieb nicht stehen. ' }[vermutet] || ''}Strom und Magnet drücken einander zur Seite: Mal kreist der Draht, mal der Magnet. Das nutzen Elektromotoren bis heute.</p><p>Zehn Jahre später gelang Faraday auch das Umgekehrte: Er bewegte einen Magneten und bekam Strom.</p><div class="reihe"><button class="gold" data-t="folgen">Was daraus wurde</button><button data-t="vorher">${ZUR}Zurück</button></div>`, folgen, t => {
    const a = -t * 2.6, x = 92 + 24 * cos(a), y = 76 + 8 * sin(a); $('d1').setAttribute('d', `M92 22L${x.toFixed(1)} ${y.toFixed(1)}`); $('m3').style.opacity = sin(a) < 0 ? 1 : 0; const p = t % 2.4, d = p < .5 ? p / .5 : p < 1.2 ? 1 : p < 1.7 ? 1 - (p - 1.2) / .5 : 0, g = p < .5 || p >= 1.2 && p < 1.7 ? (p < .5 ? 1 : -1) * sin((p < .5 ? p : p - 1.2) / .5 * PI) : 0; $('m2').setAttribute('x', (70 - 46 * d).toFixed(1)); $('z2').setAttribute('transform', `rotate(${(-52 * g).toFixed(1)} 92 45)`);
  });
}
const ZUR = '<svg class="zpf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function folgen() {                                                            // Schnitt durch einen einfachen Motor: Dieselbe Kraft drückt die Drähte im Kreis
  const M = `<svg viewBox="0 0 320 150" role="img" aria-label="Schnitt durch einen Motor: Zwischen Nordpol und Südpol dreht sich eine Spule. Der Strom in ihren beiden Seiten fließt entgegengesetzt, darum drückt die Kraft eine Seite nach oben und die andere nach unten."><path d="M20 20h72a70 70 0 0 0 0 110H20z" fill="#b8291d"/><path d="M300 20h-72a70 70 0 0 1 0 110h72z" fill="#1f7a43"/><g font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="30" fill="#fff" text-anchor="middle"><text x="48" y="85">N</text><text x="272" y="85">S</text></g><g stroke="#8fc6ff" stroke-width="1.500" opacity=".55"><path d="M84 52H236M78 75H242M84 98H236"/></g><g id="rot"><rect x="112" y="67" width="96" height="16" rx="8" fill="#7d8794"/></g><circle cx="160" cy="75" r="6" fill="#e2bd74"/><g id="k1"><circle r="12" fill="#d98a55"/><path id="r1" stroke="#3a1c0a" stroke-width="3" stroke-linecap="round"/></g><g id="k2"><circle r="12" fill="#d98a55"/><path id="r2" stroke="#3a1c0a" stroke-width="3" stroke-linecap="round"/></g><path id="p1" fill="none" stroke="#ffc52e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path id="p2" fill="none" stroke="#ffc52e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  tafel(`<h2>Was daraus wurde</h2>${M}<p><b>Ein einfacher Motor.</b> Links laufen die Elektronen von dir weg (Kreuz), rechts auf dich zu (Punkt). Darum drückt die Kraft links nach oben, rechts nach unten: Prüf es mit der linken Hand! So fährt ein Spielzeugauto. Im Elektroauto ist es meist wie im zweiten Becher: Der Magnet dreht sich.</p><p>Faradays Draht konnte noch nichts antreiben. Motoren für echte Arbeit kamen erst nach 1830.</p><div class="reihe"><button class="gold" data-t="frei">Frei weiterprobieren</button><button data-t="belegt">Was ist belegt?</button><button data-t="vor">${ZUR}Zurück</button></div>`, los_, t => {
    const a = t * 1.9, X = 48 * cos(a), Y = 48 * sin(a); $('rot').setAttribute('transform', `rotate(${(a * 180 / PI).toFixed(1)} 160 75)`); for (const [i, s] of [[1, 1], [2, -1]]) { const x = 160 + s * X, y = 75 + s * Y, d = x > 160 ? 1 : -1, l = 30 * min(1, abs(x - 160) / 14); $('k' + i).setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); $('r' + i).setAttribute('d', d > 0 ? 'M0 0h.01' : 'M-5-5L5 5M5-5L-5 5'); $('r' + i).setAttribute('stroke-width', d > 0 ? 7 : 3); $('p' + i).setAttribute('d', l < 4 ? '' : `M${x.toFixed(1)} ${(y + d * 4).toFixed(1)}v${(d * l).toFixed(1)}m-6 ${-d * 7}l6 ${d * 7}l6 ${-d * 7}`); }
  });
}
function los_() { frei = true; knopf = tippSatz = ''; gezogen = true; an = true; zeige(); }
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>So war es.</b> Am 3. September 1821 kreiste in Faradays Labor in London zum ersten Mal ein Draht um einen Magneten. Tags darauf stand der Magnet aufrecht im Quecksilber wie hier, und auch der umgekehrte Versuch gelang: Der Magnet kreiste um den Draht. Dass sich beim Vertauschen der Anschlüsse und beim anderen Pol die Richtung umkehrt, beschreibt Faraday selbst.</li>
<li><b>Das Gerät ist modern nachgestellt.</b> Netzgerät, Anzeige, Stahlsäule und Lochplatte gab es 1821 nicht. Vorbild für den Aufbau ist das Vorführgerät, das der Mechaniker Newman kurz danach für Faraday baute: eine Säule von 15&nbsp;cm, Glas auf hohlem Fuß, Draht mit Kugelgelenk. Es war aus Messing, beide Becher standen nebeneinander. Den Strom lieferte eine Batterie aus zehn Plattenpaaren in Säure. Im September hatte Faraday eine andere mit einem einzigen, sehr großen Plattenpaar.</li>
<li><b>Der erste Elektromotor?</b> So nennen ihn heute viele. Faraday sprach nur von „elektromagnetischer Drehung“, und das Gerät trieb nichts an.</li>
<li><b>Angenommen.</b> Die Form der Gläser und Magnete beschreibt Faraday, ihre Maße sind hier geschätzt. Der Draht ist etwas dicker gezeichnet. Faraday nennt keine Stromstärke und keine Drehzahl. Beide sind hier berechnet, mit angenommener Stärke des Magneten und Bremsen im Quecksilber. Dass mehr Strom den Draht schneller macht, folgt aus dieser Rechnung. Er schrieb nur: Mit der großen Batterie konnte das Auge kaum folgen.</li>
<li><b>Vereinfacht.</b> Pfeile, blaue Linien des Magnetfelds und Lichtpunkte sieht man in Wirklichkeit nicht. Die Punkte sind Elektronen, sie laufen von Minus nach Plus. Faraday kannte sie noch nicht, und auch die Drei-Finger-Regel kam erst später. Wer von Plus nach Minus denkt, nimmt die rechte Hand und findet dieselbe Kraft. Die Wellen im Quecksilber sind nur angedeutet.</li>
<li><b>Warum der Magnet kreist.</b> Dass Strom eine Kompassnadel dreht, entdeckte Hans Christian Ørsted 1820. Die acht Nadeln im Becher sind unsere Zutat, ihre Richtung ist berechnet. Der Südpol des großen Magneten würde andersherum gedrückt. Er steckt aber tief im Quecksilber, wo sich der Strom verteilt und sein Magnetfeld schwächer ist. Darum gewinnt der Nordpol.</li>
<li><b>Nicht nachmachen.</b> Quecksilber und seine Dämpfe sind giftig.</li></ul>
<small>Quellen: Faradays Labortagebuch vom 3. und 4. September 1821. Faraday, Quarterly Journal of Science, Band 12, Aufsatz vom 11. September 1821 und Beschreibungen des Geräts, nachgedruckt in Experimental Researches in Electricity, Band 2. Zu den ersten arbeitenden Motoren: William Sturgeon, Scientific Researches, 1850.</small>`;
const TAT = {
  klebt: () => { vermutet = 'klebt'; zu(); }, offen: () => { vermutet = 'offen'; zu(); }, steht: () => { vermutet = 'steht'; zu(); }, kreist: () => { vermutet = 'kreist'; zu(); }, zu: () => zu(), folgen: () => folgen(), frei: () => zu(), vor: () => ergebnis(), vorher: () => zu(true), belegt: () => tafel(BELEG, folgen),
};

// ---------- Größe ----------
function platz() {
  if (!S) return; const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), t = $('titel').getBoundingClientRect(), k = karteAuf ? $('karte').getBoundingClientRect() : null, quer = u.left > W * .3, tief = H < 521;
  if (quer) { const l = k ? min(k.left, u.left) : u.left, x = tief ? 62 : 0; S.groesse(W, H, l - x > 200 ? { x, y: tief ? 6 : 40, w: l - x, h: H - (tief ? 12 : 56) } : S.freiZiel); return; }
  const a = t.height ? t.bottom + 2 : 54, b = k ? k.top : u.top; if (b - a > 150) S.groesse(W, H, { x: 0, y: a, w: W, h: b - a - 4 }); else S.groesse(W, H, S.freiZiel || { x: 0, y: a, w: W, h: 200 });
}
addEventListener('resize', () => { griff = null; K.halt = null; platz(); });

// ---------- Takt ----------
let alt = 0, kt = 0;
function frame(t) {
  requestAnimationFrame(frame); if (ruht) { alt = t; return; } if (ohne) { ohne += min(.05, (t - alt) / 1000); alt = t; if (ohne > 4 && !kaputt && !karteAuf) stoerung('Das Bild ist verschwunden. Lade die Seite neu.'); return; }
  const dt = min(.05, max(.001, (t - alt) / 1000)); alt = t; bewege(dt); S.male(); schilder();
}
const stoerung = t => { kaputt = true; $('zwei').hidden = $('zur').hidden = $('regler').hidden = $('wert').hidden = $('wink').hidden = true; $('satz').innerHTML = `<p>${t}</p>`; const L = $('los'); L.textContent = 'Neu laden'; L.classList.remove('weg'); L.disabled = false; };
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ohne = 1; ton.kreisen(0, 0); griff = um = null; K.halt = null; }); cv.addEventListener('webglcontextrestored', () => { ohne = 0; if (kaputt) { kaputt = false; knopf = tippSatz = winkt = letzt = ''; $('wert').dataset.w = $('regler').dataset.r = 'neu'; zeige(); } requestAnimationFrame(() => S.heile()); });      // erst wenn three.js wieder steht
function bewege(dt) {
  if (lauf) { const v = lauf.t; lauf.t += dt; for (const [z, f] of lauf.teile) if (z > v && z <= lauf.t) f?.(); if (lauf.t >= lauf.teile.at(-1)[0]) { lauf = null; ab = K.weg; knopf = ''; } }
  if (mehrZiel) { strom = min(mehrZiel, strom + dt * 6); $('reg').value = strom; if (strom >= mehrZiel) mehrZiel = 0; }
  if (frei) { const s = $('reg').value < 0 ? 1 : 0; strom = abs(+$('reg').value); if (!lauf && strom >= .5 && s !== S.tauschZiel) { S.tauschZiel = s; ton.klick(); } }      // links vom Strich: Kabel vertauscht
  const ein = an && strom >= .25 && S.tausch === S.tauschZiel, tief = ein ? 1 : 0; S.hubZiel = 1 - tief; const fluss = ein && !S.faehrt ? min(1, S.taucht) : 0;
  K.I = (S.tausch < .5 ? 1 : -1) * strom * (fluss > .12 ? fluss : 0); K.pol = S.umZiel % 2 ? -1 : 1; if (S.um !== S.umZiel) K.I = 0;
  if (selbst && nun().fassen && !griff) { K.halt = K.phi + .12; } else if (nun().halt && !griff && !lauf && !karteAuf && S.ort === ort) K.halt = nun().halt === true ? K.halt ?? K.phi : nun().halt;
  if (S.ort === ort && K.art !== ort) { K = new Motor(ort); ab = 0; if (!frei) S.um = S.umZiel = LAGE[schritt][1]; S.phi = K.phi; }      // erst wenn der neue Becher da ist
  const war = K.phi; K.schritt(dt); if (griff || selbst) gefuehrt += abs(K.phi - war);
  tempo += (K.jeMinute - tempo) * (1 - exp(-dt * 5)); if (tempo < .4) tempo = 0; ueber = tempo >= ZIEL - .5 ? ueber + dt : 0;
  S.soll = strom; S.phi = K.phi; S.w = K.w || (griff || selbst ? (K.phi - war) / dt : 0); S.I = K.I; ton.kreisen(S.w, K.phi); S.schritt(dt); if (lebt) lebt(kt += dt);
  if (!karteAuf && !S.faehrt) { dauer += dt; const F = nun(); if (!frei && F.weiter?.()) { if (F.gut) ton.gut(); if (selbst) { selbst = false; K.halt = null; } gehe(schritt + 1); } else zeige(); }
}
let schildAlt = ''; const FINGER = [['f1', 'Daumen'], ['f2', 'Zeigefinger'], ['f3', 'Mittelfinger']];
function schilder() {
  const U = $('unten').getBoundingClientRect(), quer = U.left > innerWidth * .3, orte = S.schilder(), F = nun(), da = {}, ok = !S.faehrt && !karteAuf; if (F.namen && ok) for (const n in orte) da[n] = orte[n];
  const gr = max(1, (parseFloat(getComputedStyle($('schilder').firstElementChild || document.body).fontSize) || 16) / 16); const oben = Math.floor(S.um) % 2 ? 'S' : 'N'; if ((wert(F.nord) || frei) && ok && S.um === S.umZiel) da[oben] = S.polOben(); if (wert(F.pole) && ok) { const [p, m] = S.pole(); da['+'] = p; da['−'] = m; }
  if (S.pf > .5 && ok) { const k = da.Kraft = S.kraftOrt(gr), o = da[oben]; if (o && abs(k.x - o.x) < 56 * gr && abs(k.y - o.y) < 38 * gr) { if (k.y - 40 * gr > 70) o.y = k.y - 40 * gr; else k.y = o.y + 40 * gr; } }
  if (S.unsicht > .5 && ok && wert(F.nah) || F.kraft && !frei && ort === 'magnet' && ok) { const m = S.feldOrt(), k = da.Kraft; if (!k || abs(k.x - m.x) > 90 * gr || abs(k.y - m.y) > 36 * gr) da.Magnetfeld = m; }
  // Steht der Draht oder hält ihn der Finger, stehen die drei Finger an ihren Pfeilen (im freien Spiel ist dafür zu wenig Platz)
  if (ok && !frei && F.hand && ort === 'draht' && !lauf && K.halt !== null) { ['Daumen', 'Zeigefinger'].forEach((n, i) => { if (S.finger[i].k > .5) da[n] = S.fingerOrt(i, gr); }); if (da.Kraft) { da.Mittelfinger = da.Kraft; delete da.Kraft; } } if (F.hand && !frei) delete da.Magnetfeld;
  const feld = $('schilder'); beschrifte(feld, da, { r: quer ? (U.top < 60 || innerHeight < 521 ? U.left : innerWidth) : innerWidth, u: quer ? innerHeight : U.top }); for (const e of feld.children) { const n = e.textContent; e.classList.toggle('weg', !(n in da)); e.classList.toggle('pol', 'NS+−'.includes(n)); e.classList.toggle('nord', n === 'N'); e.classList.toggle('sued', n === 'S'); e.classList.toggle('kraft', n === 'Kraft'); e.classList.toggle('feld', n === 'Magnetfeld'); for (const [k, w] of FINGER) e.classList.toggle(k, n === w); } const da2 = Object.keys(da).join(); if (da2 !== schildAlt) { schildAlt = da2; beschrifte(feld, da, { r: quer ? (U.top < 60 || innerHeight < 521 ? U.left : innerWidth) : innerWidth, u: quer ? innerHeight : U.top }); }
  if (winkt) { const w = $('wink'), m = S.bild(S.fuss()); const k = da.Kraft || da.Mittelfinger; if (k && abs(k.y - m.y - 34) < 44 && abs(k.x - m.x) < 130) m.y = k.y + 12; const b = w.offsetWidth / 2 + 8, re = (quer ? U.left : innerWidth) - b; w.style.transform = `translate(${max(b, min(re, m.x))}px,${min((quer ? innerHeight : U.top) - 22, m.y + 34)}px) translate(-50%,-50%)`; }
}

// ---------- Finger, Maus, Tasten: Draht führen, sonst umschauen ----------
const amDraht = (x, y) => { if (!nun().fassen || S.faehrt || lauf) return null; const q = S.winkel(x, y), f = S.bild(S.fuss()); return q && (q.r < 2.5 || hypot(x - f.x, y - f.y) < 60) ? q : null; };
const amTrog = (x, y) => { const [a, b] = S.kasten(), t = max(0, min(1, ((x - b.x) * (a.x - b.x) + (y - b.y) * (a.y - b.y)) / ((a.x - b.x) ** 2 + (a.y - b.y) ** 2))); return hypot(x - b.x - t * (a.x - b.x), y - b.y - t * (a.y - b.y)) < 58; };
cv.addEventListener('pointerdown', e => {
  if (griff?.taste) griff = null; if (e.button || griff) return; ton.start(); if (karteAuf) return; const q = amDraht(e.clientX, e.clientY); if (um && !q) return; cv.setPointerCapture(e.pointerId);      // ein ruhender Daumen am Rand stört nicht
  if (q) { um = null; selbst = false; gezogen = true; griff = { id: e.pointerId, ab: K.phi - q.a }; K.halt = K.phi; zeige(); } else um = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, a: S.dreh.a, b: S.dreh.b, t: performance.now() };
});
cv.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && !e.buttons && (um || griff && !griff.taste)) { um = griff = null; K.halt = null; }
  if (griff?.id === e.pointerId) { const q = S.winkel(e.clientX, e.clientY); if (q && q.r > .3) K.halt = q.a + griff.ab; }
  else if (um?.id === e.pointerId) { if (hypot(e.clientX - um.sx, e.clientY - um.sy) > 6) { S.heim = false; S.dreh.a = max(-.9, min(.9, um.a - (e.clientX - um.x) * .006)); S.dreh.b = max(-.3, min(.8, um.b + (e.clientY - um.y) * .005)); } }
  else if (e.pointerType === 'mouse') cv.classList.toggle('tipp', !!nun().tipp?.() && amTrog(e.clientX, e.clientY));
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => {
  if (griff?.id === e.pointerId) { griff = null; K.halt = null; } if (um?.id !== e.pointerId) return; const p = um; um = null; if (n === 'pointerup' && hypot(e.clientX - p.sx, e.clientY - p.sy) < 9 && performance.now() - p.t < 600 && p.t > sperre && nun().tipp?.() && amTrog(e.clientX, e.clientY)) schalte(!an);
});
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
$('reg').addEventListener('pointerdown', () => { reglerZug = true; }); $('reg').addEventListener('keydown', () => { reglerZug = false; });
addEventListener('blur', () => { griff = um = null; K.halt = null; });
$('reg').addEventListener('input', () => { ton.start(); mehrZiel = 0; gezogen = true; if (!frei) strom = +$('reg').value; else if (reglerZug && abs(+$('reg').value) < 1.3) $('reg').value = 0; stand(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (e.repeat) return; if (karteAuf) zu(); else if (MUSEUM) MUSEUM.postMessage({ versuch: 'zu' }, '*'); return; }
  if (karteAuf || document.activeElement === $('reg') || !nun().fassen || S.faehrt || lauf || e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); ton.start(); selbst = false; griff = { taste: true }; K.halt = K.phi + (e.key === 'ArrowLeft' ? -.5 : .5); zeige();
});
addEventListener('keyup', e => { if (griff?.taste && e.key.startsWith('Arrow')) { griff = null; K.halt = null; } });
const druck = f => () => { if (performance.now() < sperre) return; ton.start(); f(); };
$('los').onclick = druck(() => kaputt ? location.reload() : wert(nun().los)?.[1]()); $('zur').onclick = druck(zurueck_); $('zwei').onclick = druck(() => { if (!S.faehrt && !lauf) nun().zwei?.[1](); });
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { ton.ruhe(); griff = um = null; K.halt = null; } else if (!ruht) ton.weiter(); });
// Im Museum läuft die Seite mit #museum unsichtbar über dem Raum und wird eingeblendet, sobald man den Versuch beginnt
let laut = true; if (MUSEUM) addEventListener('message', e => { const m = e.data; if (e.source !== MUSEUM || !m) return; if (m.versuch === 'an') { ruht = false; ton.weiter(); if (!laut) { laut = true; ton.schalte(true); } sperre = performance.now() + 300; platz(); focus(); } if (m.versuch === 'aus') { ruht = true; ton.ruhe(); griff = um = null; K.halt = null; if (ton.an) { laut = false; ton.schalte(false); } } });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene(cv); gehe(0); bewege(.001); platz(); S.frei = { ...S.freiZiel }; document.fonts?.ready.then(platz); $('los').disabled = false; $('los').textContent = 'Strom einschalten'; S.male(); schilder(); requestAnimationFrame(frame); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
