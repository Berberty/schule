// Ablauf: Krater ansehen, stillen Ort suchen, Netz spannen, Brennpunkt finden, Welle dehnen, lauschen, Abschluss. Nichts läuft auf Zeit: Alles geschieht unter dem Finger. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, UNTEN, WINKEL, ANFANG } from './szene.js';
import * as B from './blatt.js';
import * as Ton from './ton.js';
import { wer } from './buehne.js';
import { schluss, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, sin, cos, exp, round, hypot, atan2, floor, PI, log, sqrt } = Math, NB = '\u00a0', zahl = (v, n = 1) => v.toFixed(n).replace('.', ','), tsd = v => round(v).toString().replace(/\B(?=(\d{3})+$)/g, NB);
let S, stufe = 0, seit = 0, offen = false, letzt = null, F = { x: 0, y: 0, w: 1, h: 1 }, traeg = 16, satz = '', puls = 0, wink = 0, geschafft = {}, fp = null, zieht = false, frei = false;
let w = .5;                                                    // Ort: Winkel um den Mond (0 = die Erde steht genau darüber)
let p = [0, 0, 0], auf = 0, paar = 0;                          // Netz: wie weit ist jedes Roboterpaar
let h = 62;                                                    // Empfänger über dem tiefsten Punkt des Netzes
let u = 0;                                                     // Welle: 0 damals, 1 heute
let n = 0, summe = [], werte = [], erde = false, erdzeit = 0, zz = P.wuerfel(Date.now() | 0); const gauss = () => sqrt(-2 * log(1 - zz())) * cos(2 * PI * zz());      // Lauschen
const db = () => P.laerm(abs(w) * 180 / PI), still = () => db() <= 0, bahn = () => p.map(v => v), alle = () => p.every(v => v >= 1);
const T = [
  { s: () => `Ein Ohr aus Draht, 350${NB}Meter breit, in einem Krater auf der Rückseite des Mondes. Noch ist es ein Plan.`, k: 'Platz suchen', wer: 'Idee: Saptarshi Bandyopadhyay und Team, NASA' },
  { m: 'werte hoeren', s: () => geschafft[1] ? `Stille! Hier steht die Erde nie am Himmel. 3475${NB}Kilometer Mond halten ihren Funk ab.` : 'Die Erde lärmt: Radio, Funk, Gewitter. Zieh den Empfänger um den Mond, bis nichts mehr ankommt!', k: 'Netz spannen', muss: () => geschafft[1] },
  { s: () => geschafft[2] ? 'Gespannt! Roboter und Seile genügen, den Rest macht der Krater. Er hat schon die Form einer Schüssel.' : 'Zieh die Roboter zum Kraterrand! Immer zwei fahren zugleich, sonst verrutscht das Netz.', k: 'Empfänger einstellen', muss: () => geschafft[2] },
  { m: 'werte', s: () => geschafft[3] ? 'Hier treffen sich alle Wellen! Das Netz darf Löcher haben, denn die Wellen sind viel länger als die Maschen.' : 'Wellen aus dem All prallen am Netz ab. Zieh den Empfänger dorthin, wo sie sich treffen!', k: 'Was hört man damit?', muss: () => geschafft[3] },
  { m: 'werte', s: () => geschafft[4] ? 'So lange Wellen prallen an der Lufthülle der Erde ab. Auf dem Mond kommen sie an: Er hat keine.' : u > .36 ? 'Die ersten Sterne leuchten, Galaxien entstehen. Zieh weiter bis heute!' : 'Vor den ersten Sternen gab es fast nur Wasserstoff. Er funkte leise. Zieh die Welle durch die Zeit, das All dehnt sie!', k: 'Danach lauschen', muss: () => geschafft[4] },
  { m: 'werte lauschen', s: () => erde ? 'Radiosender und Gewitter übertönen alles. Auf der Erde hilft auch langes Warten nicht.' : geschafft[5] ? 'Da ist sie, die kleine Delle! So müsste der Wasserstoff klingen. Berechnet ist das, gehört hat es noch niemand.' : n ? 'Es rauscht noch stark. Halte weiter: Je länger man lauscht, desto ruhiger wird es.' : 'Halte den Finger auf die Kurve! Nacht für Nacht sammelt das Netz, was ankommt.', k: 'Zum Schluss', muss: () => geschafft[5] }];
const BELEGT = `<h2 id="karte-titel">Was ist belegt?</h2><ul><li><b>Der Plan:</b> Das „Lunar Crater Radio Telescope“ wird bei der NASA untersucht, ist aber noch keine beschlossene Mission. Geplant sind 350${NB}Meter Durchmesser in einem Krater von 1,3${NB}Kilometern, gespannt von Robotern mit Seilen.</li><li><b>Der Lärm:</b> Der Satellit RAE-1 maß, dass die Erde oft 10${NB}000-mal stärker funkt, als der Himmel rauscht. RAE-2 kreiste ab 1973 um den Mond: Hinter dem Mond war der Lärm weg.</li><li><b>Die Lufthülle:</b> Wellen ab etwa 10${NB}Metern Länge lässt die oberste, elektrisch geladene Luftschicht der Erde kaum durch.</li><li><b>Das Signal:</b> Wasserstoff sendet mit 21${NB}Zentimetern Wellenlänge. Forscher haben berechnet, dass bei rund 18${NB}Megahertz eine Delle von etwa 40${NB}Tausendstel Grad zu finden sein müsste.</li></ul><p><small>Unsere Annahmen: Der Empfänger hängt 140${NB}Meter über dem Netz. Die Milchstraße rauscht mehr als 100${NB}000-mal stärker als das Signal, wir haben sie weggerechnet. Das ist in Wirklichkeit das Schwerste. Die Zahl der Mondnächte folgt aus einer einfachen Rechnung. Erde und Mond sind nicht im richtigen Abstand gezeichnet. Der Mond schwankt ein wenig, am äußersten Rand geht die Erde darum manchmal auf. Krater, Roboter, Sterne und Funkgeräusche sind ausgedacht.</small></p><p><small>Gelesen: NASA und JPL zum Lunar Crater Radio Telescope (2021), Bericht zu RAE-2 (1975), Wikipedia (Lunar Crater Radio Telescope, Chang’e${NB}4, Hydrogen line), Stand Januar 2027. Nur als Auszug: Bassett und andere (2020) zum Funkschatten, Rechnungen zur Delle bei 18${NB}Megahertz.</small></p>`;
const HORCHT = `<h2 id="karte-titel">Wer horcht dort schon?</h2><ul><li><b>1973:</b> Der NASA-Satellit RAE-2 kreist um den Mond und hört, wie die Erde hinter dem Rand verstummt.</li><li><b>2019:</b> Chang’e${NB}4 aus China landet als erste Sonde auf der Rückseite. Mit an Bord: ein Empfänger für lange Wellen. Ein zweiter, aus den Niederlanden, fliegt auf dem Funksatelliten Queqiao mit.</li><li><b>Geplant für 2027:</b> LuSEE-Night, ein kleines Radioteleskop der USA, soll auf der Rückseite landen und bis zu zwei Jahre lauschen.</li></ul><p>Das große Netz im Krater wäre der nächste Schritt.</p>`;
const SCHLUSS = { frage: 'Warum ein Radioteleskop hinter dem Mond?', antwort: 'Nur dort ist es still genug.', punkte: [
  ['<circle cx="30" cy="24" r="13"/><path d="M4 12q8 12 0 24M11 15q6 9 0 18" stroke="#ff8d7a"/><path d="M43 17v14" stroke="#7ff0a8"/>', 'Der Mond hält den Funk der Erde ab.'],
  ['<path d="M5 14q19 30 38 0"/><path d="M13 5v15M24 5v24M35 5v15" stroke="#ffc52e"/><circle cx="24" cy="13" r="3.500" fill="#7ff0a8" stroke="none"/>', 'Ein Krater und ein Drahtnetz bündeln lange Wellen.'],
  ['<path d="M3 24q3-10 6 0t6 0q5-14 10 0t10 0q5-12 10-2"/><path d="M30 41h13M38 36l5 5-5 5" stroke="#ffc52e"/>', 'Das All hat die Wellen gedehnt. Sie sind älter als alle Sterne.']], mehr: [['laut', 'Auf der Erde lauschen'], ['horcht', 'Wer horcht schon?'], ['belegt', 'Was ist belegt?']] };
const tafel = t => { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>${t}<div class="reihe"><button class="gold" data-n="ende">Zum Abschluss</button></div>`; k.classList.remove('ende'); k.hidden = false; k.scrollTop = 0; offen = true; document.body.classList.add('tafelauf'); for (const q of k.querySelectorAll('.zu,[data-n]')) q.onclick = abschluss; k.focus({ preventScroll: true }); };
function abschluss() { const k = $('karte'), ab = performance.now(), TU = { zurueck: zu, fertig: heim, laut: () => { zu(); frei = true; erde = true; zeige(); }, horcht: () => tafel(HORCHT), belegt: () => tafel(BELEGT) }; frei = false; Ton.stopp(); if (erde) { erde = false; zeige(); } k.innerHTML = schluss(SCHLUSS); k.hidden = false; k.scrollTop = 0; k.classList.add('ende'); offen = true; document.body.classList.add('tafelauf'); for (const q of k.querySelectorAll('[data-s]')) q.onclick = () => { if (performance.now() - ab > 350) TU[q.dataset.s](); }; k.focus({ preventScroll: true }); }
function zu() { $('karte').hidden = true; offen = false; document.body.classList.remove('tafelauf'); seit = performance.now(); $('los').focus({ preventScroll: true }); }

const zeit = a => a < 1e9 ? `${round(a / 1e6)}${NB}Mio.${NB}Jahre` : `${zahl(a / 1e9)}${NB}Mrd.${NB}Jahre`;
const WERT = { 1: () => { const g = 90 - abs(w) * 180 / PI; return [['Erde am Himmel', g > 1 ? round(g) + NB + 'Grad hoch' : g > -1 ? 'am Rand' : 'nie', g > -1 ? '' : 'gut'], ['Lärm', still() ? 'still' : `${tsd(10 ** (db() / 10) > 1000 ? round(10 ** (db() / 10) / 1000) * 1000 : 10 ** (db() / 10))}-fach`, still() ? 'gut' : 'gelb']]; }, 3: () => [['Höhe über dem Netz', round(h) + NB + 'm'], ['Signal', round(P.signal(h) * 100) + NB + '%', geschafft[3] ? 'gut' : 'gelb']], 4: () => [['Alter des Alls', zeit(u >= 1 ? P.HEUTE : P.alter(P.DEHN / P.DEHN ** u))], ['Frequenz', round(P.RUHEF / P.DEHN ** u) + NB + 'MHz', 'gelb']], 5: () => erde ? [['Gelauscht', erdzeit >= 1 ? floor(erdzeit) + (erdzeit < 2 ? NB + 'Nacht' : NB + 'Nächte') : '–'], ['Lärm', '10' + NB + '000-fach', 'rot']] : [['Gelauscht', n ? n + (n === 1 ? NB + 'Mondnacht' : NB + 'Mondnächte') : '–'], ['Zeit auf der Erde', n ? n < 12 ? round(n * .97) + NB + (round(n * .97) === 1 ? 'Monat' : 'Monate') : zahl(n * 29.53 / 365.25) + NB + 'Jahre' : '–', 'gelb']] };
let wm = ''; function zeigeWerte() { const q = WERT[stufe]; if (!q) return; const t = q().map(([l, v, c]) => `<div><span>${l}</span><b class="${c || ''}">${v}</b></div>`).join(''); if (t !== wm) $('werte').innerHTML = wm = t; }
function zeige() {
  const t = T[stufe]; const neu = t.s(); if (neu !== satz) { $('satz').innerHTML = `<p>${satz = neu}</p>`; $('satz').classList.remove('hin'); } wer(t.wer || ''); const k = $('los'); k.textContent = frei ? 'Zum Abschluss' : t.k; k.className = geschafft[stufe] && t.muss ? 'gruen' : 'gold'; k.setAttribute('aria-disabled', !(frei || !t.muss || t.muss()));
  $('ohr').textContent = Ton.an() ? 'Ton aus' : 'Mithören'; $('ohr').setAttribute('aria-pressed', Ton.an()); $('mond').setAttribute('aria-pressed', !erde); $('welt').setAttribute('aria-pressed', erde);
  document.body.className = `${stufe ? '' : 'idle'} ${offen ? 'tafelauf' : ''} ${(t.m || '').split(' ').filter(Boolean).map(x => 'm-' + x).join(' ')}`.trim(); weit($('unten'), stufe / T.length); zeigeWerte(); platz();
}
function gehe(z) {
  stufe = z; seit = performance.now(); zieht = false; frei = false; Ton.stopp(); S.dreh = S.neig = 0; geschafft[z] = false;
  if (z === 1) w = .42; if (z === 2) { p = [ANFANG, ANFANG, ANFANG]; auf = 0; paar = 0; } else if (z === 3) h = 62; else if (z === 4) u = 0; else if (z === 5) { n = 0; summe = B.PUNKTE.map(() => 0); werte = B.PUNKTE.map(() => 0); erde = false; erdzeit = 0; }
  if (z !== 2) { p = [1, 1, 1]; auf = 1; } S.nacht = z === 5 ? 1 : 0; netz(); zeige();
}
const netz = () => S.netz.stelle(WINKEL.map((_, i) => p[i % 3]), auf, stufe === 3 ? h : P.BRENN);
function platz() { const W = innerWidth, H = innerHeight, k = $('unten').getBoundingClientRect(), tt = $('titel').getBoundingClientRect(), q = W > H && H <= 520, breit = W >= 760 && H > 520, oben = stufe ? 56 : (q || breit ? 62 : tt.bottom + 4); F = q || breit ? { x: 8, y: 54, w: k.left - 20, h: H - 62 } : { x: 4, y: oben, w: W - 8, h: k.top - oben - 6 }; F.h = max(90, F.h); }

// ---------- Ort ----------
function drehe(v) { if (v > PI) v -= 2 * PI; if (v < -PI) v += 2 * PI; w = v; Ton.pegel(db()); if (!geschafft[1] && abs(w) * 180 / PI > 95) { geschafft[1] = true; zeige(); } }
const winkel = (x, y) => { const q = B.mondmass(F); return atan2(-(y - q.y), -(x - q.x)); };

// ---------- Netz ----------
const orte = () => WINKEL.map((a, i) => { const r = S.netz.robo(i), A = S.netz.anker[i], [x, y] = S.punkt(r.x, r.y, r.z), [X, Y] = S.punkt(A.x, A.y, A.z); return [x, y, X, Y]; });
const innen = i => { const r = 24, a = WINKEL[i], x = cos(a) * r, z = sin(a) * r; return S.punkt(x, S.b.hoehe(x, z) + 4, z); };
function fahre(i, x, y) { const k = i % 3, [a, b] = innen(i), A = S.netz.anker[i], [X, Y] = S.punkt(A.x, A.y, A.z), l = (X - a) ** 2 + (Y - b) ** 2, t = ((x - a) * (X - a) + (y - b) * (Y - b)) / l; if (p[k] >= 1) return; p[k] = max(ANFANG, min(1, t)); if (p[k] > .95) { p[k] = 1; zieht = false; paar = p.findIndex(v => v < 1); } netz(); }

// ---------- Empfänger ----------
function hebe(v) { if (geschafft[3]) return; h = max(50, min(235, v)); if (abs(h - P.BRENN) < 3) { h = P.BRENN; geschafft[3] = true; zieht = false; netz(); zeige(); return; } netz(); }
const jeMeter = () => { const a = S.punkt(0, UNTEN + 60, 0), b = S.punkt(0, UNTEN + 220, 0); return (b[1] - a[1]) / 160; };

// ---------- Welle ----------
function dehne(v) { if (geschafft[4]) return; const a = u > .36; u = max(0, min(1, v)); if (u > .985) { u = 1; geschafft[4] = true; zieht = false; zeige(); } else if (a !== u > .36) zeige(); }
const uAus = x => ((x - F.x - 34) / (F.w - 70) - .2) / .8;

// ---------- Lauschen ----------
function nacht() { n++; B.PUNKTE.forEach((f, i) => { summe[i] += P.streu(f, 1) * gauss(); werte[i] = P.delle(f) + summe[i] / n; }); if (n >= P.GENUG && !geschafft[5]) { geschafft[5] = true; zeige(); } else if (n === 1) zeige(); }
let rest = 0; function lausche(dt) { if (erde) { erdzeit = min(999, erdzeit + dt * 5); return; } if (n >= 60) return; rest += dt * 5; while (rest >= 1) { rest--; nacht(); } }

// Wer auf den noch grauen Knopf tippt, sieht, wo es weitergeht: Der Satz leuchtet auf und an der richtigen Stelle laufen Ringe
function hier() { if (stufe === 1) { const q = B.mondmass(F); return B.amRand(q, w, 13); } if (stufe === 2) { const o = orte()[max(0, paar)]; return [o[0], o[1]]; } if (stufe === 3) return S.punkt(0, UNTEN + h, 0); if (stufe === 4) return [F.x + 34 + (F.w - 70) * (.2 + .8 * u), F.y + F.h * .3]; const q = B.kurvenmass(F); return [q.x + q.w / 2, q.y + q.h * .4]; }
function zeigeHier(c) { const [x, y] = hier(); c.save(); c.lineWidth = 5; for (const v of [0, .33, .66]) { const k = (wink * 1.1 + v) % 1; c.globalAlpha = (1 - k) * min(1, wink * 2); c.strokeStyle = '#000'; c.beginPath(); c.arc(x, y, 18 + k * 62, 0, 7); c.stroke(); c.strokeStyle = '#ffc52e'; c.lineWidth = 3.5; c.stroke(); c.lineWidth = 5; } c.restore(); }

let KAM = null; const kameras = () => { const A = S.netz.anker[1], a = S.b.hoehe(A.x, A.z); return { 0: { fest: 1, von: [A.x + .9, a + 4.3, A.z + 5.3], auf: [A.x + .9, a + 1.85, A.z - .5], fov: 51 }, 2: { von: [0, 1080, 760], auf: [0, -90, 10], b: 1.42 }, '2b': { von: [0, 250, 560], auf: [0, -150, 0], b: 1.1 }, 3: { von: [0, 10, 470], auf: [0, -62, 0], b: .98 }, 5: { von: [30, -70, 420], auf: [0, -30, 0], b: 1.2 } }; };
function bewege(dt) {
  puls += dt; KAM ||= kameras(); let e; if (stufe === 0) e = { welt: 'krater', F, kam: KAM[0] };
  else if (stufe === 1) { const q = B.mondmass(F); e = { welt: 'mond', F, x: q.x, y: q.y, radius: q.R, drueber: c => B.ort(c, F, { w, puls, zieht, fertig: geschafft[1], W: innerWidth, H: innerHeight }) }; }
  else if (stufe === 2) { if (alle() && auf < 1) { auf = min(1, auf + dt / 2.4); netz(); if (auf >= 1) { geschafft[2] = true; zeige(); } } e = { welt: 'krater', F, kam: auf > .25 ? KAM['2b'] : KAM[2], drueber: auf > 0 ? null : c => B.griffe(c, orte(), { p, puls, zieht, aktiv: paar }) }; }
  else if (stufe === 3) e = { welt: 'krater', F, kam: KAM[3], drueber: c => { B.strahlen(c, (x, y, z) => S.punkt(x, y, z), UNTEN, { h, puls, zieht, fertig: geschafft[3], stark: P.signal(h) }); B.messer(c, F, P.signal(h), geschafft[3]); } };
  else if (stufe === 4) e = { welt: 'blatt', F, drueber: c => B.dehnen(c, F, { u, puls, zieht, fertig: geschafft[4], W: innerWidth, H: innerHeight }) };
  else { if (zieht) lausche(dt); const q = B.kurvenmass(F); e = { welt: erde ? 'blatt' : 'krater', F: { ...F, h: max(60, q.y - F.y - 2) }, kam: KAM[5], drueber: c => { if (erde) B.abend(c, innerWidth, q.y + 12, puls); B.spektrum(c, F, { werte, n, erde, puls, fertig: geschafft[5] }); } }; }
  if (wink > 0) { wink = max(0, wink - dt); const d = e.drueber; if (d && !T[stufe].muss?.()) e.drueber = c => { d(c); zeigeHier(c); }; } zeigeWerte(); S.male(e, dt);
}
function frame(t) { requestAnimationFrame(frame); const dt = letzt == null ? .016 : max(.001, min(.05, (t - letzt) / 1000)); if (letzt && t - letzt < 400) { traeg += ((t - letzt) - traeg) * .05; if (traeg > 42 && S.dicht > .8) { S.dicht = max(.75, S.dicht * .75); S.groesse(innerWidth, innerHeight); traeg = 16; } } letzt = t; bewege(dt); }      // langsame Geräte rechnen mit weniger Bildpunkten
function start() {
  const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss); try { S = new Szene($('gl'), $('ueber')); } catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Kein 3D-Bild'; return; }
  const mass = () => { S.groesse(innerWidth, innerHeight); platz(); S.cam = null; }; addEventListener('resize', mass); $('los').disabled = false; $('los').onclick = () => { if (performance.now() - seit < 350) return; if ($('los').getAttribute('aria-disabled') === 'true') { wink = 2.6; const z = $('satz'); z.classList.remove('hin'); void z.offsetWidth; z.classList.add('hin'); return; } seit = performance.now(); if (frei || stufe === T.length - 1) return abschluss(); gehe(stufe + 1); }; $('back').onclick = () => { if (performance.now() - seit < 250 || !stufe) return; frei ? abschluss() : gehe(stufe - 1); };
  $('ohr').onclick = () => { Ton.an() ? Ton.stopp() : Ton.start(db()); zeige(); }; const wo = v => () => { erde = v; erdzeit = 0; zeige(); }; $('mond').onclick = wo(false); $('welt').onclick = wo(true);
  const c = $('gl'); c.onpointerdown = e => {
    if (fp) return; fp = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { c.setPointerCapture(e.pointerId); } catch { } const X = e.clientX, Y = e.clientY;
    if (stufe === 1) { const q = B.mondmass(F); if (Y > q.sy) return; if (hypot(X - q.x, Y - q.y) > q.R * .35) { zieht = true; fp.ab = winkel(X, Y); const [a, b] = B.amRand(q, w, 13); fp.nah = hypot(a - X, b - Y) < 52; if (!fp.nah) drehe(fp.ab); } }
    else if (stufe === 2 && !alle()) { let b = 64; fp.i = -1; orte().forEach(([x, y], i) => { if (p[i % 3] >= 1) return; const d = hypot(x - X, y - Y) + (i % 3 === paar ? -6 : 0); if (d < b) { b = d; fp.i = i; } }); if (fp.i >= 0) { zieht = true; paar = fp.i % 3; } }
    else if (stufe === 3 && !geschafft[3]) { zieht = true; fp.h = h; fp.y0 = Y; } else if (stufe === 4 && !geschafft[4]) { zieht = true; fp.u = u; fp.x0 = X; } else if (stufe === 5) { const q = B.kurvenmass(F); if (Y > q.y - 20) zieht = true; }
  }; c.onpointermove = e => {
    if (!fp || fp.id !== e.pointerId) return; const X = e.clientX, Y = e.clientY; if (stufe === 0) S.blick(X - fp.x, Y - fp.y); else if (zieht && stufe === 1) { const a = winkel(X, Y); let d = a - winkel(fp.x, fp.y); d = atan2(sin(d), cos(d)); drehe(w + d); } else if (zieht && stufe === 2) fahre(fp.i, X, Y); else if (zieht && stufe === 3) hebe(fp.h + (Y - fp.y0) / jeMeter()); else if (zieht && stufe === 4) dehne(fp.u + (X - fp.x0) / ((F.w - 70) * .8)); fp.x = X; fp.y = Y;
  }; c.onpointerup = c.onpointercancel = c.onlostpointercapture = e => { if (fp && fp.id === e.pointerId) { fp = null; zieht = false; } };
  addEventListener('keydown', e => { if (e.key === 'Escape' && offen) { $('karte').classList.contains('ende') ? zu() : abschluss(); return; } if (offen || document.activeElement?.tagName === 'BUTTON' && e.key === ' ') return; const r = /Right|Up/.test(e.key) ? 1 : /Left|Down/.test(e.key) ? -1 : 0; if (!r && e.key !== ' ') return; if (stufe) e.preventDefault(); if (stufe === 1 && r) drehe(w + r * .05); else if (stufe === 2 && r && !alle()) { p[paar] = max(ANFANG, min(1, p[paar] + r * .1)); if (p[paar] > .95) { p[paar] = 1; paar = p.findIndex(v => v < 1); } netz(); } else if (stufe === 3 && r) hebe(h + r * 3); else if (stufe === 4 && r) dehne(u + r * .04); else if (stufe === 5) { erde ? erdzeit++ : n < 60 && nacht(); } });
  addEventListener('blur', () => { zieht = false; fp = null; }); document.addEventListener('visibilitychange', () => { if (document.hidden && Ton.an()) { Ton.stopp(); zeige(); } });
  gehe(0); mass(); document.fonts?.ready.then(() => platz()); requestAnimationFrame(frame);
}
requestAnimationFrame(() => setTimeout(start, 30));      // erst „Lädt …“ zeigen, dann rechnen
