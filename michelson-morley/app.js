// Ablauf: Lampe einschalten, Fahrtwind dazu, vermuten, Wettlauf der Lichthälften, Tisch drehen mit Ätherwind (Erwartung), Tisch drehen wie 1887 (echte Messwerte), auswerten. Danach ist alles frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, V, HOCH } from './szene.js';
import { kamerabild, kurve, wellen } from './bild.js';
import { beschrifte, auftritt } from './buehne.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, round, floor, ceil, PI, exp, hypot, sign, cos } = Math, G = PI / 180, TAU = P.TAU, NB = '\u00a0', br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
const ton = new Ton(), NAME = ['Orange', 'Blau'], F = 128, LANG = P.ARME[0].l; let S;
let z = 'start', frei = false, art = 'wind', uhr = 0, tipp = '', sperre = 0, wahl = null, fund = null, sieg = null, schon = false, ruecks = false;      // Zustand, alles frei?, mit Ätherwind oder echte Messwerte, Zeit, Satz, Tippsperre, Vermutung, gefundener Ätherwind, letzter Wettlauf, Umdrehung schon geschafft, gerade zurückgegangen
let vorn = -9, zeigBild = 0, sicht = 0, dimmer = 1, stand = 0, betont = 0, lichtweg = null, lauf = null, drehung = null;   // Lichtfront in Metern, Kamerabild (gewachsen, hell), Lage der Streifen, laufende Vorgänge
let basis = 0, soll = null, hand = null, omega = 0, gesagt = 0, ruhe = 0; const spur = new Uint8Array(F), marken = new Array(16).fill(0);      // Regler: Der Tisch steht bei basis + Reglerwert

// ---------- Zustände: Genau ein gelber Knopf oder Griff zeigt den nächsten Schritt ----------
const TEXT = { start: 'Ihr Versuch mit heutigen Geräten: Lampe, Spiegel, Kamera. Schalte die Lampe ein!', streifen: 'Im Kamerabild ist es dort schwarz, wo beide gleichzeitig ankommen: genau in der Mitte. Aber warum?', wind: '1887 denkt man: Licht läuft durch Äther wie Schall durch Luft. Die Erde rast hindurch: Ätherwind!', rennen: 'In Zeitlupe und mit <span class="nb">5000-mal</span> mehr Wind, sonst sähe man nichts.', dreh1: 'Schräg im Wind kommen beide gleichzeitig an. Dreh den Tisch weiter!', erwartung: 'Mal kommt Orange später, mal Blau. Darum wandert der Streifen hin und her. So weit die Theorie.', dreh2: 'Links die Theorie, rechts die echte Messung von 1887. Dreh den Tisch!', gemessen: 'Theorie: Der Streifen wandert. Messung: Er bleibt fast in der Mitte. Wie stark weht der Ätherwind dann?' };
const KNOPF = { start: 'Lampe einschalten', streifen: 'Warum schwarz?', wind: 'Wettlauf im Wind', sieger: 'Tisch drehen', erwartung: 'Wirklich messen', gemessen: 'Auswerten' }, DREH = ['dreh1', 'dreh2', 'frei'], SELBST = ['streifen', 'sieger', 'erwartung', 'gemessen'], OHNE = ['licht', 'wind', 'rennen'], ZEILE = { licht: 'weg', rennen: 'bahnen', dreh1: 'dreh', dreh2: 'dreh', frei: 'dreh' };      // drehbar · kommt von selbst, darum kurz gegen Weitertippen gesperrt · Schritte ohne Kamerabild · wo der Zurück-Knopf steht, wenn der gelbe fehlt
const paar = () => art === 'echt' && ['dreh2', 'gemessen', 'frei'].includes(z), ROLLE = 'Theorie: So müsste es sein';      // zwei Kamerabilder: Theorie neben Messung
function rolle() {
  const an = !['start', 'licht', 'streifen'].includes(z), c = document.body.classList; c.toggle('theorie', an && art === 'wind'); c.toggle('messung', an && art === 'echt'); $('rolle').textContent = an && art === 'wind' ? ROLLE : ''; $('okular').lastElementChild.textContent = !an ? 'Bild der Kamera' : art === 'wind' ? 'Theorie' : 'Messung 1887';
  $('graph').lastElementChild.innerHTML = art === 'wind' ? 'Theorie: Lage des schwarzen Streifens' : '<i class="th"></i>Theorie<i class="me"></i>Messung';
}
function satz(t) { if (t !== tipp) { const s = $('satz'), h = s.offsetHeight; tipp = t; s.innerHTML = `<p>${t}</p>`; if (s.offsetHeight !== h) platz(); } }
function zustand(n) {
  const a = document.activeElement, fokus = n !== 'start' && (!a || a === document.body || $('unten').contains(a)), L = $('los'); if (SELBST.includes(n) && !ruecks) { sperre = max(sperre, performance.now() + 900); auftritt(L); }
  z = n; const c = document.body.classList; for (const s of [...c]) if (s.startsWith('z-')) c.remove(s); c.add('z-' + n); c.toggle('idle', n === 'start'); c.toggle('frei', frei); rolle(); c.toggle('schon', schon && (n === 'dreh1' || n === 'dreh2')); $(!c.contains('schon') && ZEILE[n] || 'haupt').prepend($('zur')); $('los').textContent = KNOPF[n] || 'Weiter'; $('neben').textContent = n === 'erwartung' ? 'Warum?' : 'Noch einmal';
  if (n === 'frei') satz('Dreh und vergleiche!'); else if (TEXT[n]) satz(TEXT[n]); for (const b of $('art').children) b.setAttribute('aria-pressed', b.dataset.a === art); $('reg').classList.toggle('ruft', !schon && (n === 'dreh1' || n === 'dreh2')); wehen(); platz(); if (fokus) { const e = DREH.includes(n) ? $('reg') : L; if (e.offsetParent) e.focus({ preventScroll: true }); }
}
const wehen = () => { const c = document.body.classList; c.toggle('wehen', S?.wind > .5 || art === 'echt' && ['dreh2', 'gemessen', 'frei'].includes(z)); c.toggle('steht', !drehung); };

// ---------- Werte weich verändern ----------
const fahrten = new Map(), fahre = (n, nach, dauer = 1) => fahrten.set(n, { von: S[n], nach, dauer, t: 0 });
function fahrt(dt) { for (const [n, f] of fahrten) { f.t += dt; const k = min(1, f.t / f.dauer); S[n] = f.von + (f.nach - f.von) * k * k * (3 - 2 * k); if (k >= 1) fahrten.delete(n); } }
function schau(w, sofort) {
  if (!S) return; S.heim = true; const q = S.freiZiel && S.freiZiel.w > S.freiZiel.h * 1.2; if (w === 'start') S.blick(.42, -20, 26, 2.3, 1.3, sofort, 1.6); if (w === 'nah') S.blick(q ? .42 : .48, 0, q ? 44 : 40, 2.02, 1.52, sofort, 2); if (w === 'dreh') S.blick(q ? .26 : .36, 0, q ? 46 : 42, 2.3, 1.9, sofort, 2); if (w === 'oben') S.blick(q ? .25 : .34, 0, 62, 2.26, q ? 2.3 : 2.05, sofort, 2);
}

// ---------- Handgriffe ----------
function los() {
  sperre = performance.now() + 350; if (z === 'start') return anzuenden(); if (z === 'streifen') return schwarz(); if (z === 'wind') return vermuten(); if (z === 'sieger') return frei ? zurueck() : drehen(1); if (z === 'erwartung') return drehen(2); if (z === 'gemessen') return heft(); if (schon) { schon = false; ton.ziel(0); fertig(z === 'dreh1' ? 'erwartung' : 'gemessen'); }
}
/** Ein Schritt zurück, auch mitten im Lauf. Was gemessen ist, bleibt stehen. */
function rueck() {
  sperre = performance.now() + 350; const lief = !!lauf; lauf = lichtweg = null; for (const i of [0, 1]) S.puls(i, null); ruecks = true;
  if (frei && z !== 'frei') zurueck();
  else if (z === 'frei') { frei = false; art = 'echt'; fahre('wind', 0, 1); fertig('gemessen'); folge(); }
  else if (z === 'licht' || z === 'streifen') neu(true);
  else if (z === 'wind') { fahre('wind', 0, 1); stelle(0, 1.2); schau('nah'); zustand('streifen'); }
  else if (lief || z === 'sieger') wind();
  else if (z === 'dreh1') { stelle(sieg.w, 1.2); schau('oben'); zustand('sieger'); satz(sieg.satz); }
  else if (z === 'erwartung') drehen(1);
  else if (z === 'dreh2') { art = 'wind'; fahre('wind', 1, 1); schau('dreh'); fertig('erwartung'); }
  else if (z === 'gemessen') drehen(2);
  ruecks = false;
}
function anzuenden() {
  ton.zuend(); fahre('lampe', 1, .5); fahre('hell', .5, 2.2); schau('nah'); zustand('licht'); satz('Die Lampe leuchtet.'); let n = 0; const T = 7.2;
  lichtweg = { t: -.6, T, von: -S.lAn, bis: LANG + S.lAus + .05, je(v) { const m = max(0, min(LANG, v)); $('weg').querySelector('output').innerHTML = `${round(m)}${NB}m`; $('weg').querySelector('i').style.width = m / LANG * 100 + '%'; if (v >= 0 && n < 1) { n = 1; ton.ping(980, .3, .08); satz('Das Glas teilt das Licht in zwei Hälften.'); } if (v > LANG * .4 && n < 2) { n = 2; satz(`Jede läuft ${round(LANG)}${NB}Meter hin und her. Die Farben sind nur zum Unterscheiden.`); } if (v > LANG && n < 3) { n = 3; ton.ziel(0); } }, fertig() { vorn = Infinity; zustand('streifen'); } };
}
function wind() { art = 'wind'; fahre('wind', 1, 1.4); stelle(-45 * G, 1.6); schau('oben'); zustand('wind'); }
/** Tisch von selbst an eine Stellung drehen. Solange das läuft, sind Regler und Finger ohne Wirkung. */
function stelle(nach, dauer, danach) { omega = 0; soll = hand = null; drehung = { von: S.winkel, nach, dauer, t: 0, danach }; }
function wettlauf() {
  if (lauf || drehung?.danach) return; if (art !== 'wind') { merke = art; art = 'wind'; fahre('wind', 1, .8); } schau('oben'); const n = round((S.winkel / G - 45) / 90) * 90 + 45, neu = (z === 'wind' ? -45 : abs(S.winkel / G - n) > 2 ? n : n + 90) * G, erst = z === 'wind', i = abs(cos(P.ARME[0].s[0].w + neu)) > .7 ? 0 : 1;
  lauf = { t: -1.9, an: [0, 0], laengs: i, erst, plan: [0, 1].map(a => P.fahrplan(a, neu, .5)), v: LANG / 7 }; $('bahnen').querySelectorAll('.lauf').forEach((e, k) => { e.querySelector('span').textContent = `${NAME[k]}, ${k === i ? 'längs' : 'quer'} im Wind`; e.querySelector('output').textContent = ''; e.querySelector('i').style.width = 0; }); stelle(neu, abs(neu - S.winkel) > .05 ? 1.5 : .01); zustand('rennen');
}
function rennen(dt) {
  const l = lauf; l.t += dt; const t = max(0, l.t) * l.v, b = $('bahnen').querySelectorAll('.lauf'), ende = l.plan.map(p => p.at(-1)); for (const i of [0, 1]) { const s = P.strecke(i, l.plan[i], t); b[i].querySelector('i').style.width = s / P.ARME[i].l * 100 + '%'; S.puls(i, l.t < 0 ? null : s + max(0, t - ende[i])); if (t >= ende[i] && !l.an[i]) { l.an[i] = 1; ton.ziel(i); b[i].querySelector('output').textContent = l.an[1 - i] ? 'später' : 'zuerst'; } }
  if (t > max(...ende) + 1.4) { lauf = null; for (const i of [0, 1]) S.puls(i, null); const n = NAME[l.laengs]; zustand('sieger'); const wohin = l.laengs ? 'links' : 'rechts', w = S.winkel; satz(l.erst ? `${wahl === l.laengs ? `Stimmt! Gegen den Wind verliert ${n}` : `${n} ist später: Gegen den Wind verliert es`} mehr Zeit, als es mit ihm spart. Der Streifen rückt nach ${wohin}.` : `Jetzt läuft ${n} längs im Wind und kommt später an. Der Streifen rückt nach ${wohin}.`); sieg = { w, satz: tipp }; }
}
/** Drehen: 1 mit Ätherwind (was man erwartet), 2 mit den echten Messwerten. */
function drehen(n) {
  art = n === 1 ? 'wind' : 'echt'; schau('dreh'); fahre('wind', n === 1 ? 1 : 0, 1.4); gesagt = uhr + 2; ruhe = 0; schon = n === 1 ? ganz() : marken.every(Boolean); basis = round(S.winkel / TAU) * TAU; stelle(basis, abs(S.winkel - basis) > .02 ? 1.1 : .01, () => { sieh(basis, basis); }); regler(0); zustand('dreh' + n); if (schon) satz('Das hast du schon gemessen. Dreh noch einmal oder geh weiter.');
}
const ganz = () => spur.reduce((a, b) => a + b, 0) >= F * .97;                     // Kurve mit Ätherwind einmal ganz herum
let merke = null;                                                              // Einstellung vor einem Wettlauf im freien Teil
function leere() { spur.fill(0); marken.fill(0); gesagt = uhr + 2; ruhe = 0; }
function zurueck() { schau('dreh'); gesagt = uhr + 2; ruhe = 0; if (merke) { art = merke; merke = null; fahre('wind', art === 'wind' ? 1 : 0, 1); } basis = floor((S.winkel + 1e-6) / TAU) * TAU; regler((S.winkel - basis) / G); zustand('frei'); }
function nimm(a) { if (z !== 'frei' || a === art) return; art = a; fahre('wind', a === 'wind' ? 1 : 0, 1); sieh(S.winkel, S.winkel); zustand('frei'); }
function neu(behalte) { zu(); lauf = lichtweg = drehung = null; fahrten.clear(); if (!behalte) { leere(); wahl = fund = sieg = null; versatz = 0; hellGesehen = false; } schon = false; Object.assign(S, { wind: 0, lampe: 0, hell: 1, winkel: 0 }); for (const i of [0, 1]) S.puls(i, null); vorn = -9; zeigBild = sicht = stand = omega = 0; soll = hand = merke = null; basis = 0; frei = false; art = 'wind'; regler(0); zustand('start'); schau('start', true); }

// ---------- Regler und Finger drehen denselben Tisch ----------
function regler(v) { $('reg').value = v; const t = `${round(v)}°`; if ($('gr').textContent !== t) $('gr').textContent = t; $('reg').setAttribute('aria-valuetext', `${round(v)} Grad`); }
const darf = () => DREH.includes(z) && !drehung;
$('reg').addEventListener('input', () => { if (!darf()) return regler((S.winkel - basis) / G); ton.start(); hand = null; omega = 0; let v = +$('reg').value; $('reg').setAttribute('aria-valuetext', `${v} Grad`); if (v > 352) v = 360; soll = basis + v * G; $('reg').classList.remove('ruft'); });
/** Nach jeder Bewegung: Was ist an Stellungen dazugekommen, was ist dazu zu sagen? */
function sieh(alt, neu) {
  const d = neu - alt; if (art === 'wind' && S.wind > .9) { const s = sign(d) || 1, e = floor(neu / TAU * F + 1e-6); for (let i = floor(alt / TAU * F + 1e-6); ; i += s) { spur[(i % F + F) % F] = 1; if (i === e) break; } }
  if (art === 'echt') for (let m = ceil(min(alt, neu) / TAU * 16 - 1e-6); m <= max(alt, neu) / TAU * 16 + 1e-6; m++) { const k = (m % 16 + 16) % 16; if (!marken[k]) { marken[k] = uhr || 1e-6; if (d) ton.marke(); } }
  if (schon) return; if (z === 'dreh1' && ganz()) { fertig('erwartung'); ton.ziel(0); } else if (z === 'dreh2' && marken.every(Boolean)) { fertig('gemessen'); ton.ziel(1); }
}
function fertig(n) { const e = round(S.winkel / TAU) * TAU; stelle(e, max(.3, min(1, abs(e - S.winkel) * 1.5))); zustand(n); }
function rede(dt, w) {                                                         // laufend ein Satz: was die Streifen gerade tun
  if (schon && !w || z !== 'dreh1' && z !== 'dreh2') return; ruhe = abs(w) > .02 ? 0 : ruhe + dt; if (uhr < gesagt) return; const e = P.erwartet(S.winkel), sag = t => { if (t !== tipp) { satz(t); gesagt = uhr + .8; } }, viel = z === 'dreh1' ? spur.reduce((a, b) => a + b, 0) / F : marken.filter(Boolean).length / 16;
  if (ruhe > 4 && viel > .1) return sag('Weiter, einmal ganz herum!'); if (viel < .04) return;
  const wo = e < 0 ? 'links' : 'rechts'; if (z === 'dreh2') { if (abs(e) > .13) sag(`Theorie: Der Streifen rückt nach ${wo}. Messung: Er bleibt fast in der Mitte.`); } else if (abs(e) > .1) sag(`${NAME[e < 0 ? 1 : 0]} läuft längs im Wind und kommt später: Der Streifen rückt nach ${wo}.`); else if (abs(e) < .05) sag('Beide laufen schräg im Wind und kommen gleichzeitig an: Der Streifen ist in der Mitte.');
}

// ---------- Auswertung: Welcher Ätherwind passt zu den Messwerten? ----------
let g = null, rast = 0; const REIN = 6;                                         // unter 6 km/s liegen alle Punkte auf der Kurve, dort rastet der Regler ein
function heft() {
  karte(`<div class="links"><h2>Wie stark weht der Wind?</h2><canvas id="hk" aria-label="Messwerte vom Juli 1887 und die Kurve für den eingestellten Ätherwind"></canvas></div><div class="rechts"><div class="regler"><label for="v">Ätherwind</label><output id="hw"></output><input id="v" class="steigt ruft" type="range" min="0" max="30" value="30" step="0.5"><span class="schieb links" id="hin" aria-hidden="true"><svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>schwächer</span></div><p id="hs" role="status"></p><div class="reihe" id="hb"></div></div>`, 'heft');
  g = { v: P.BAHN, ok: false }; $('v').addEventListener('input', () => { const t = performance.now(); if (t - rast < 300) { rast = t; $('v').value = 0; return; } staerke(+$('v').value); }); if (fund !== null) treffer(true); else staerke(P.BAHN, true);
}
function staerke(v, erst) {
  g.v = v; g.ok = false; const rot = P.PUNKTE.filter(p => !P.passt(p.y, p.t, v)).length; if (v <= REIN) { rast = performance.now(); return treffer(); } $('hw').innerHTML = `${round(v)}${NB}km/s`; $('v').setAttribute('aria-valuetext', `${round(v)} Kilometer je Sekunde`); $('hb').innerHTML = ZUR(); $('hin').hidden = !erst; $('v').classList.toggle('ruft', !!erst);
  $('hs').textContent = erst ? 'So schnell fliegt die Erde. Theorie und Messung passen nicht zusammen. Mach den Wind schwächer, bis alle Punkte weiß sind!' : rot > 1 ? `Noch ${rot} rote Punkte. Der Wind ist zu stark: weiter nach links!` : rot ? 'Fast. Noch ein roter Punkt: weiter nach links!' : 'Fast. Noch ein kleines Stück!'; bild();
}
function treffer(schon) {
  g.v = 0; g.ok = true; $('v').value = 0; $('v').classList.remove('ruft'); $('hin').hidden = true; $('hw').innerHTML = `0${NB}km/s`; if (!schon) ton.fertig(); fund = 0; $('hs').textContent = `Unter ${REIN}${NB}km/s passen alle Punkte. Von einem Ätherwind ist nichts zu sehen.`; $('hb').innerHTML = ZUR() + '<button class="gold" data-t="folge">Was heißt das?</button><button data-t="rechnen">So wird gerechnet</button>'; bild();
}
function bild() { if (g && $('hk')) kurve($('hk'), { gross: true, v: g.v, punkte: P.PUNKTE, pruefe: true, fertig: g.ok }); }

// ---------- Tafeln ----------
const ZUR = (t = 'zu') => `<button class="zur" data-t="${t}" aria-label="Zurück" title="Zurück">${$('zur').innerHTML}</button>`;                     // Tafeln: zurück zum Schritt davor
function karte(h, art = '') { const K = $('karte'); K.className = 'tafel ' + art; K.innerHTML = '<button class="zu" data-t="zu" aria-label="Schließen">✕</button>' + h; K.hidden = false; K.scrollTop = 0; K.setAttribute('aria-label', K.querySelector('h2').textContent); K.focus({ preventScroll: true }); g = null; document.body.classList.add('tafelauf'); sperre = performance.now() + 260; }
function zu() { if ($('karte').hidden) return; $('karte').hidden = true; g = null; document.body.classList.remove('tafelauf'); (z === 'frei' ? $('reg') : $('los')).focus({ preventScroll: true }); sperre = performance.now() + 260; }
$('karte').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; const t = b.dataset.t; ton.start(); if (t === 'zu') return zu(); if (t === 'frei') { zu(); frei = true; return zurueck(); } if (t === 'folge') return folge(); if (t === 'rechnen') return rechnen(); if (t === 'heft') return heft(); if (t === 'belegt') return belegt(); if (t === 'wind') { zu(); return wind(); } if (t === 'weiter') { zu(); return drehen(2); } if (t.startsWith('w')) { wahl = +t[1]; zu(); wettlauf(); } });
const PFEIL = (x1, y1, x2, y2, f) => { const l = hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, v = (y2 - y1) / l; return `<path d="M${x1} ${y1}L${x2} ${y2}M${x2 - 8 * u - 5 * v} ${y2 - 8 * v + 5 * u}L${x2} ${y2}L${x2 - 8 * u + 5 * v} ${y2 - 8 * v - 5 * u}" fill="none" stroke="${f}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`; }, WEHT = [12, 26, 40, 54].map((y, i) => `<path d="M${6 + i % 2 * 26} ${y}h34M${62 + i % 2 * 18} ${y}h34" stroke="#cfe0ff" stroke-opacity=".38" stroke-width="2" stroke-linecap="round"/>`).join('');
function vermuten() {
  karte(`<h2>Was glaubst du?</h2><p>Auf dem Tisch sind beide Wege gleich lang. Wer kommt im Wind später an?</p><div class="bilder"><button class="o" data-t="w0"><svg viewBox="0 0 120 66" aria-hidden="true">${WEHT}${PFEIL(16, 27, 104, 27, '#ff9b3d')}${PFEIL(104, 40, 16, 40, '#ff9b3d')}</svg><b>Orange</b>mit dem Wind und gegen ihn</button><button class="b" data-t="w1"><svg viewBox="0 0 120 66" aria-hidden="true">${WEHT}${PFEIL(53, 60, 53, 6, '#6fbfff')}${PFEIL(67, 6, 67, 60, '#6fbfff')}</svg><b>Blau</b>quer zum Wind</button><div class="reihe breit">${ZUR()}<button data-t="w2"><b>Beide gleichzeitig</b></button></div></div>`);
}
/** Warum es in der Mitte schwarz ist: zwei Wellen, eine davon umgedreht. Der Regler verspätet Orange bis zu einer halben Welle. */
let versatz = 0, hellGesehen = false;
function schwarz() {
  karte(`<div class="links"><h2>Warum ist es schwarz?</h2><canvas id="wk" role="img" aria-label="Oben die orange Welle, darunter die blaue, die das Glas umgedreht hat, unten beide zusammen und der Lichtfleck dazu"></canvas></div><div class="rechts"><div class="regler"><label for="sp">Orange kommt</label><output id="wo"></output><input id="sp" type="range" min="0" max="100" step="1"><span class="schieb" id="spin" aria-hidden="true">später<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><p id="ws" role="status"></p><div class="reihe" id="wb"></div></div>`, 'heft wellen');
  $('sp').value = versatz * 200; $('sp').addEventListener('input', () => { versatz = $('sp').value / 200; if (versatz > .46) versatz = .5; if (versatz < .03) versatz = 0; wellig(); }); wellig();
}
function wellig() {
  const v = versatz, hell = v === .5; if (hell && !hellGesehen) { hellGesehen = true; ton.ziel(0); } const wo = hell ? '½ Welle später' : v ? 'etwas später' : 'gleichzeitig'; $('wo').textContent = wo; $('sp').setAttribute('aria-valuetext', wo); $('sp').classList.toggle('ruft', !hellGesehen); $('spin').hidden = hellGesehen || v > 0;
  $('ws').textContent = hell ? 'Berg trifft auf Berg: hell! Ganz schwarz ist es also nur, wo beide gleichzeitig ankommen.' : v ? 'Berg und Tal treffen sich nicht mehr genau. Es wird heller. Weiter!' : `Das Glas hat eine Hälfte umgedreht. Gleichzeitig trifft Berg auf Tal, beide löschen sich aus: schwarz!${hellGesehen ? '' : ' Lass Orange später kommen!'}`;
  if (hellGesehen !== !!$('wb').querySelector('.gold') || !$('wb').firstChild) $('wb').innerHTML = ZUR() + (hellGesehen ? '<button class="gold" data-t="wind">Fahrtwind dazu</button>' : '');
}
/** Warum der Streifen wandert: Ankunft der beiden Hälften über der Stelle im Kamerabild. Wo sich die Linien kreuzen, ist es schwarz. Läuft von selbst hin und her. */
function warum() {
  karte(`<h2>Warum wandert der Streifen?</h2><svg id="kreuz" viewBox="0 0 320 196" role="img" aria-label="Die Linien zeigen, wann Orange und Blau an jeder Stelle im Kamerabild ankommen. Wo sie sich kreuzen, ist der schwarze Streifen. Kommt Orange später, wandert die Kreuzung nach rechts, kommt Blau später, nach links."><defs><linearGradient id="sw"><stop offset="0" stop-opacity="0"/><stop offset=".35"/><stop offset=".65"/><stop offset="1" stop-opacity="0"/></linearGradient></defs><path d="M40 28V134H302" fill="none" stroke="#7f95cf" stroke-width="1.5"/><path class="b" stroke="#6fbfff" stroke-width="4" stroke-linecap="round"/><path class="o" stroke="#ff9b3d" stroke-width="4" stroke-linecap="round"/><path class="lot" stroke="#fff" stroke-width="1.8" stroke-dasharray="4 4"/><circle r="6" fill="#fff"/><rect x="40" y="144" width="260" height="30" rx="7" fill="#d9dde6"/><rect class="sw" y="144" width="34" height="30" fill="url(#sw)"/><g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="16" fill="#c9d5f7"><text x="34" y="40" text-anchor="end">später</text><text x="34" y="132" text-anchor="end">früher</text><text x="40" y="192">links im Kamerabild</text><text x="300" y="192" text-anchor="end">rechts</text><text class="wer" x="170" y="18" text-anchor="middle" font-size="22"></text></g></svg><p>Schwarz ist es, wo beide gleichzeitig ankommen. Die Spiegel stehen ein winziges Stück schräg, darum trifft Orange links etwas später ein als rechts.</p><p>Verspätet sich Orange im Wind, passt es erst weiter rechts. Verspätet sich Blau, passt es weiter links.</p><div class="reihe">${ZUR()}<button class="gold" data-t="weiter">Wirklich messen</button></div>`); kreuz.t = uhr; kreuz();
}
function kreuz() {
  const K = $('kreuz'); if (!K) return; const t = (uhr - kreuz.t) % 10, weich = x => { x = max(0, min(1, x)); return x * x * (3 - 2 * x); }, o = 17 * (weich(t - .8) - weich(t - 3.6)), b = 17 * (weich(t - 5.6) - weich(t - 8.4)), X = 40 + (30 + o - b) * 260 / 60, Y = 84 - b, q = n => K.querySelector(n);      // Orange verspätet sich, holt auf, dann Blau
  q('.b').setAttribute('d', `M40 ${Y}H300`); q('.o').setAttribute('d', `M40 ${54 - o}L300 ${114 - o}`); q('.lot').setAttribute('d', `M${X} ${Y}V144`); q('circle').setAttribute('cx', X); q('circle').setAttribute('cy', Y); q('.sw').setAttribute('x', X - 17); const w = q('.wer'), n = o > 3 ? 'Orange später' : b > 3 ? 'Blau später' : 'gleichzeitig'; if (w.textContent !== n) { w.textContent = n; w.setAttribute('fill', o > 3 ? '#ff9b3d' : b > 3 ? '#6fbfff' : '#fff'); }
}
const RAKETE = (y, flug) => `<g transform="translate(212 ${y})">${flug ? '<path d="M66 -9h26M70 0h34M66 9h26" stroke="#cfe0ff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/><path d="M54 -7L70 0L54 7z" fill="#ff9b3d"/>' : ''}<path d="M0 0C10 -13 26 -14 54 -11V11C26 14 10 13 0 0z" fill="#c9d5f7"/><path d="M40 -11L56 -20V-10zM40 11L56 20V10z" fill="#8fa8ee"/><circle cx="21" r="5.5" fill="#1b2c5e" stroke="#fff" stroke-width="1.6"/></g>`;
function folge() {
  karte(`<h2>Das wichtigste Nullresultat der Physik</h2><svg viewBox="0 0 320 122" role="img" aria-label="Licht trifft auf eine ruhende und auf eine entgegenfliegende Rakete. Beide messen dieselbe Geschwindigkeit."><defs><radialGradient id="l"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffe3a8"/><stop offset="1" stop-color="#ffc52e" stop-opacity="0"/></radialGradient></defs><circle cx="26" cy="60" r="26" fill="url(#l)"/>${PFEIL(46, 52, 196, 31, '#fff0cc')}${PFEIL(46, 68, 196, 89, '#fff0cc')}${RAKETE(30, false)}${RAKETE(90, true)}<g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="16" fill="#7ff0a8" text-anchor="middle"><text x="116" y="28" transform="rotate(-8 116 28)">300${NB}000 km/s</text><text x="116" y="103" transform="rotate(8 116 103)">300${NB}000 km/s</text></g></svg><p>Null heißt: Vom Ätherwind fehlt jede Spur. Viele hielten trotzdem am Äther fest. Erst Albert Einstein kam 1905 ohne ihn aus: Licht ist für jeden gleich schnell, egal wie schnell man selbst fliegt. Darum kommen Orange und Blau immer gleichzeitig an.</p><p>In vielen Büchern steht, der Versuch habe Einstein darauf gebracht. Das stimmt wohl nur zum kleinen Teil: 1954 schrieb er, der Einfluss sei nicht wesentlich gewesen.</p><div class="reihe">${ZUR('heft')}<button class="gold" data-t="frei">Frei weiterdrehen</button><button data-t="belegt">Was ist belegt?</button></div>`);
}
function rechnen() {
  karte(`<h2>So wird gerechnet</h2><p>So weit rückt der schwarze Streifen, wenn Orange und Blau die Rollen tauschen. Eins wäre der Abstand zum nächsten.</p><p class="formel"><span class="nb">${br('2 · D · v²', 'λ · c²')} = ${br(`2 · 11${NB}m · (30${NB}km/s)²`, `590${NB}nm · (300${NB}000${NB}km/s)²`)}</span> <b class="nb">≈ 0,4</b></p><dl><dt>D</dt><dd>Lichtweg in einem Arm, einfache Strecke</dd><dt>v</dt><dd>Tempo der Erde, also des Ätherwinds</dd><dt>c</dt><dd>Tempo des Lichts</dd><dt>λ</dt><dd>Wellenlänge von gelbem Licht</dd></dl><p>Die 2 kommt vom Rollentausch. Auch quer kostet der Wind Zeit, aber nur halb so viel wie längs.</p><p>Michelson und Morley schlossen: Falls ein Ätherwind weht, dann sicher unter 7,5${NB}km/s, wahrscheinlich unter 5${NB}km/s.</p><div class="reihe"><button class="gold" data-t="heft">Zurück zur Kurve</button></div>`);
}
function belegt() {
  karte(`<h2>Was ist belegt?</h2><ul><li><b>Das Gerät ist nachgestellt.</b> Tisch, Luftlager, Kipphalter, LED, Kamera und Bildschirm sind von heute. 1887 sah es ganz anders aus: ein Sandstein auf Quecksilber, eine Öllampe und ein Fernrohr, in das man mit dem Auge schaute. Größe, Lichtweg, Zahl der Spiegel und Messwerte sind die von damals.</li><li><b>So war es.</b> Albert Michelson und Edward Morley maßen im Juli 1887 in einem Keller in Cleveland. Der Stein war 1,5${NB}m breit und schwamm auf Quecksilber. 16 Spiegel machten aus jedem Arm einen Lichtweg von 11${NB}m hin und 11${NB}m zurück.</li><li><b>Die Punkte.</b> Das sind ihre veröffentlichten Messwerte, mittags und abends je drei Tage gemittelt. Das Kamerabild zeigt die Mittagswerte. Durch die Wärme wanderten die Streifen außerdem langsam in eine Richtung, um 0,2 bis 0,6 Streifenabstände je Umdrehung. Das ist hier abgezogen, auch im Kamerabild.</li><li><b>Rot oder weiß.</b> Weiße Punkte liegen höchstens 0,04 Streifenabstände neben der Kurve. So stark schwanken die Messwerte von selbst.</li><li><b>Hier vereinfacht.</b> Eine Umdrehung dauerte sechs Minuten. Abends drehte sich der Stein andersherum, am Ergebnis ändert das nichts. Beim Messen lag eine Holzhaube über den Spiegeln. Die Lampe ist weiß, weil bei einem Laser alle Streifen gleich aussähen.</li><li><b>Annahmen.</b> Woher der Wind weht, die genaue Lage der Spiegel. Orange und Blau dienen nur der Unterscheidung. Welche Hälfte das Glas umdreht, ist angenommen, und versilbertes Glas dreht sie nur ungefähr um. Ob die Mitte 1887 genau schwarz war, ist hier angenommen.</li><li><b>Einstein.</b> Seine Arbeit von 1905 erwähnt nur die „mißlungenen Versuche“, eine Bewegung der Erde gegen das „Lichtmedium“ zu finden. Michelson nennt sie nicht. Andere Äußerungen von ihm klingen nach etwas mehr Einfluss, die Forschung ist sich nicht ganz einig.</li></ul><small>Quellen: Michelson und Morley, American Journal of Science 34 (1887) 333. Einstein, Annalen der Physik 17 (1905) 891. Van Dongen, Archive for History of Exact Sciences 63 (2009) 655.</small><div class="reihe">${ZUR('folge')}<button class="gold" data-t="frei">Frei weiterdrehen</button></div>`);
}

// ---------- Größe, Schilder, Bildschleife ----------
let feld = { x: 0, y: 0, d: 150 }, hoechst = 0, masse = '', mittig = false;
function platz() {
  const W = innerWidth, H = innerHeight, U = $('unten'), c = document.body.classList, kopf = document.querySelector('.npm-mus')?.getBoundingClientRect().right || 118; let u = U.getBoundingClientRect(); const seite = u.left > W * .3, quer = seite && H < 521;
  if (masse !== `${W}x${H}${frei}`) { masse = `${W}x${H}${frei}`; c.add('voll'); hoechst = quer ? $(frei ? 'graph' : 'satz').getBoundingClientRect().top + (frei ? 18 : 0) : U.getBoundingClientRect().top; c.remove('voll'); u = U.getBoundingClientRect(); }
  if (seite) { feld.d = quer ? frei ? 70 : max(76, min(170, hoechst - 52)) : max(140, min(300, hoechst - 78)); feld.x = u.left + u.width / 2 - feld.d / 2; feld.y = quer ? frei ? 14 : 17 : 26; } else { const r = W - 58 - env(), l = min(kopf, W * .4); feld.d = max(118, min(230, r - l - 34)); feld.x = (l + r) / 2 - feld.d / 2; feld.y = 19; }
  if (paar()) { const l = seite ? u.left : 0, b = seite ? u.width : W; feld.d = min(feld.d, (b - (quer ? 46 : 60)) / 2, quer ? frei ? 60 : 1e3 : seite ? hoechst - 112 : max(118, H * .235)); feld.x = l + b * .75 - feld.d / 2 - 2; feld.x2 = l + b * .25 - feld.d / 2 + 2; if (!quer) feld.y = 64; }      // Theorie links, Messung rechts
  $('okular2').style.width = $('okular2').style.height = feld.d + 'px'; const R = $('okular'); R.style.width = R.style.height = feld.d + 'px'; const t = $('titel').getBoundingClientRect(), a = seite ? 44 : z === 'start' && t.height ? t.bottom + 8 : OHNE.includes(z) ? 62 : feld.y + feld.d + 24; let f = seite ? { x: 0, y: a, w: u.left, h: H - a - 6 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 4) };
  if (seite && H > W) { const y = OHNE.includes(z) || z === 'start' ? 62 : feld.y + feld.d + 34, m = { x: 0, y, w: W, h: u.top - y - 6 }, wert = q => min(q.w / 2.3, q.h / 1.75); mittig = wert(m) > wert(f); if (mittig) f = m; } else mittig = false; S?.groesse(W, H, f); bild();      // Tablet hochkant: die größere von zwei freien Flächen
}
const env = () => 0;
function schilder() {
  const U = $('unten').getBoundingClientRect(), seite = U.left > innerWidth * .3, um = { r: seite && !mittig ? U.left : innerWidth, u: seite && !mittig ? innerHeight : U.top }; if (z === 'start') return beschrifte($('schilder'), S.schilder(), { ...um, o: seite ? 60 : $('titel').getBoundingClientRect().bottom + 14 });
  beschrifte($('wehen'), { Ätherwind: { x: 0, y: seite ? 128 : OHNE.includes(z) ? 92 : feld.y + feld.d + 23 + ($('wehen').firstChild?.offsetHeight || 24) / 2 } }, um); { const e = $('wehen').firstChild, n = art === 'echt' ? 'Ätherwind?' : 'Ätherwind'; if (e.textContent !== n) e.textContent = n; }
  if (z === 'wind' && !drehung) { beschrifte($('paar'), { 'Orange, längs im Wind': S.ort(V(.72, HOCH, -.40)), 'Blau, quer zum Wind': S.ort(V(.58, HOCH, .66)) }, { ...um, o: 70 }); }
}
function graph() {
  const t = ((S.winkel - basis) / TAU + 1e-9) % 1.0000001, jetzt = max(0, t) * TAU; if (art === 'wind' || z === 'erwartung') kurve($('graph').firstElementChild, { spur, jetzt, stand }); else kurve($('graph').firstElementChild, { v: P.BAHN, punkte: marken.flatMap((m, i) => m ? (i ? [i] : [0, 16]).filter(k => k < 16 || marken[15]).map(k => ({ t: k / 16 * TAU, y: P.mittags[k], jung: max(0, 1 - (uhr - m) / .7) })) : []), jetzt, stand });
}
let alt = 0;
function bewege(dt) {
  uhr += dt; fahrt(dt); wehen(); if (lichtweg) { const l = lichtweg; l.t += dt; const k = max(0, l.t) / l.T; vorn = l.t < 0 ? -9 : l.von + (l.bis - l.von) * min(1, k); if (l.t >= 0) l.je(vorn); if (k >= 1) { lichtweg = null; l.fertig(); } }
  const vorher = S.winkel, selbst = !drehung; if (drehung) { const d = drehung; d.t += dt; const k = min(1, d.t / d.dauer); S.winkel = d.von + (d.nach - d.von) * k * k * (3 - 2 * k); if (k >= 1) { drehung = null; d.danach?.(); } }
  else if (hand) { const d = hand.soll - S.winkel, w = d * (1 - exp(-dt * 9)); S.winkel += max(-3 * dt, min(3 * dt, w)); omega += (max(-2, min(2, w / dt)) - omega) * .3; }
  else if (soll !== null) { const d = soll - S.winkel; if (abs(d) < .0008) { S.winkel = soll; soll = null; } else S.winkel += max(-2.1 * dt, min(2.1 * dt, d * (1 - exp(-dt * 8)))); }
  else if (omega) { omega *= exp(-dt * .9); if (abs(omega) < .012) omega = 0; S.winkel += omega * dt; }
  const w = (S.winkel - vorher) / dt; if (DREH.includes(z) && selbst) { if (hand || omega) { let r = (S.winkel - basis) / G; while (r < 0) { basis -= TAU; r += 360; } while (r > 360) { basis += TAU; r -= 360; } regler(r); if (abs(w) > .02) $('reg').classList.remove('ruft'); } else if (soll !== null || w) { const t = `${round((S.winkel - basis) / G)}°`; if ($('gr').textContent !== t) $('gr').textContent = t; } if (S.winkel !== vorher) sieh(vorher, S.winkel); rede(dt, w); }
  const ziel = art === 'echt' ? P.gemessen(S.winkel) * (1 - S.wind) + P.erwartet(S.winkel) * S.wind : P.erwartet(S.winkel) * S.wind, rennt = lauf && lauf.t > -.6, da = vorn === Infinity, blick = da && !OHNE.includes(z); stand += ((zeigBild > .97 ? ziel : 0) - stand) * (1 - exp(-dt * (z === 'sieger' ? 2.4 : 14)));      // Nach dem Wettlauf rückt der Streifen sichtbar aus der Mitte
  dimmer += ((rennt ? .22 : 1) - dimmer) * (1 - exp(-dt * 5)); zeigBild = max(0, min(1, zeigBild + (blick ? dt : -dt) / .9)); sicht += ((da ? 1 : 0) - sicht) * (1 - exp(-dt * 5)); betont += ((DREH.includes(z) || z === 'erwartung' ? stand * 5 : 0) - betont) * (1 - exp(-dt * 6));
  S.buendel(vorn, dimmer, betont); if (lauf) rennen(dt); ton.stand(abs(w), S.wind); S.schritt(dt);
}
function zeichne() {
  S.zeige(stand, z === 'start' ? 0 : sicht); const R = $('okular'), k = zeigBild * zeigBild * (3 - 2 * zeigBild); if (k > .001) { const a = S.bildschirm(), x = a.x + (feld.x + feld.d / 2 - a.x) * k, y = a.y + (feld.y + feld.d / 2 - a.y) * k, m = a.d / feld.d + (1 - a.d / feld.d) * k; R.style.transform = `translate(${x - feld.d / 2}px,${y - feld.d / 2}px) scale(${m})`; R.style.opacity = min(1, k * 4); kamerabild($('ok'), feld.d, { stand, sicht }); }      // Das Bild wächst aus dem Bildschirm heraus
  const Q = $('okular2'); Q.style.visibility = paar() && k > .5 ? 'visible' : 'hidden'; if (paar() && k > .5) { Q.style.transform = `translate(${feld.x2}px,${feld.y}px)`; Q.style.opacity = 2 * k - 1; kamerabild($('ok2'), feld.d, { stand: P.erwartet(S.winkel), sicht }); }
  R.style.visibility = k > .001 ? 'visible' : 'hidden'; if ($('graph').offsetParent) graph(); kreuz(); if ($('wk')) wellen($('wk'), { spaet: versatz, lauf: uhr * (S.ruhig ? .12 : .35) }); S.male(); schilder();
}
function frame(t) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (t - alt) / 1000)); alt = t; if (document.hidden) return; bewege(dt); zeichne(); }
addEventListener('resize', () => platz());

// ---------- Umschauen, Tisch mit dem Finger drehen, näher holen ----------
{ const cv = $('gl'), ptr = new Map(); let pz = 0, greift = false;                 // greift: Diese Geste gilt dem Tisch, auch wenn er gerade von selbst läuft
  cv.addEventListener('pointerdown', e => { if (!S) return; if (!$('karte').hidden) return performance.now() > sperre && zu(); cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; hand = null; greift = false; if (ptr.size === 1 && (DREH.includes(z))) { const p = S.trifft(e.clientX, e.clientY); greift = !!p && p.r < 1.1; if (greift && darf()) { hand = { w: p.w, soll: S.winkel }; soll = null; omega = 0; ton.start(); } } });
  cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const n = [e.clientX, e.clientY], d = S.dreh; ptr.set(e.pointerId, n); if (greift && ptr.size === 1) { const q = S.trifft(...n); if (!hand && q && darf()) { hand = { w: q.w, soll: S.winkel }; soll = null; omega = 0; } if (hand && q && q.r > .08) { let a = q.w - hand.w; a -= TAU * round(a / TAU); hand.w = q.w; hand.soll += max(-.5, min(.5, a)); } return; } if (ptr.size === 1) { d.a = max(-170, min(170, d.a - (n[0] - p[0]) * .3)); d.b = max(-50, min(45, d.b + (n[1] - p[1]) * .25)); S.heim = false; } if (ptr.size === 2) { hand = null; const [a, b] = [...ptr.values()], l = hypot(a[0] - b[0], a[1] - b[1]); if (pz) { d.z = max(.6, min(4, d.z * l / pz)); S.heim = false; } pz = l; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; hand = null; }); cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.6, min(4, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; }, { passive: false }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); }

// ---------- Knöpfe ----------
const frisch = f => () => { if (performance.now() < sperre || !S) return; ton.start(); f(); }; $('los').onclick = frisch(los); $('zur').onclick = frisch(rueck); $('neben').onclick = frisch(() => { sperre = performance.now() + 350; if (z === 'sieger') wettlauf(); else if (z === 'erwartung') warum(); }); $('rennen').onclick = frisch(() => { if (z === 'frei') wettlauf(); }); $('aus').onclick = frisch(() => { if (z === 'frei') heft(); }); $('neu').onclick = frisch(() => { if (z === 'frei') { neu(); sperre = performance.now() + 350; } }); for (const b of $('art').children) b.onclick = frisch(() => nimm(b.dataset.a));
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape') zu(); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene($('gl')); S.buendel(-9); schau('start', true); zustand('start'); schau('start', true); document.fonts?.ready.then(() => { masse = ''; platz(); }); $('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { S.schatten = true; }); document.addEventListener('visibilitychange', () => ton.c && (document.hidden ? ton.c.suspend() : ton.c.resume())); $('los').textContent = KNOPF.start; $('los').disabled = false; requestAnimationFrame(frame);
