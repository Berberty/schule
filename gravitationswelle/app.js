// Ablauf in drei Handgriffen: Laser einschalten, Spiegel schieben, Schwarze Löcher zusammenstoßen lassen. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, SPAET, HUB } from './szene.js';
import { Ton } from './ton.js';
import { helligkeit, ringe, zweiWellen } from './interferometer.js';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, exp, hypot } = Math, E_ = '\u00a0', S_ = '\u202f', komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
const LANGSAM = 50, SCHWUNG = .88 * P.LAMBDA / (4 * PI), NM = 1e-9, BILD = .9 / 266, WEIT = 270;      // Zeitlupe; Ausschlag der Welle im Bild als Längenunterschied; Spiegelweg im Bild je nm; so viele nm lässt sich der Spiegel schieben, am Anschlag ist es hell
const RUNDE = 2 / P.frequenz(0);                                    // ein Umlauf der Löcher vor dem Start, in s der Wirklichkeit
const ton = new Ton(), OBEN = ['welle', 'lauf', 'fertig']; let S, z = 'laser', uhr = 0, schieb = 0, versatz = 0, hellGesehen = false, tipp = null, t = -RUNDE, seit = 0, spur = [], gesagt = '', bewegt = false;

// ---------- Text ----------
function satz(x) { if (x === gesagt) return; const s = $('satz'), h = s.offsetHeight; gesagt = x; s.innerHTML = `<p>${x}</p>`; if (s.offsetHeight !== h) platz(); }
const SATZ = {
  laser: 'Zwei gleich lange Arme, am Ende je ein Spiegel. Schalte den Laser ein!',
  l1: 'Der Strahlteiler macht aus einem Lichtstrahl zwei.', l2: 'Jeder läuft durch seinen Arm zum Spiegel und zurück.', l3: 'Hier treffen sie sich wieder. Doch am Ausgang bleibt es dunkel!',
  spiegel: 'Licht ist eine Welle, und hier trifft Berg auf Tal. Schieb den rechten Spiegel!', mehr: 'Schon heller. Schieb bis ans Ende!', halb: 'Halb hell: Berg und Tal treffen sich nur zum Teil.',
  hell: `Hell! Jetzt trifft Berg auf Berg. Nicht einmal <span class="z">0,0003${E_}mm</span> haben genügt!`, wieder: 'Wieder dunkel, denn hier trifft Berg auf Tal.',
  welle: 'Spiegel zurück auf 0, nun hängt er frei. Im All umkreisen sich zwei Schwarze Löcher.',
  w1: 'Die Löcher werden immer schneller. Ihre Wellen verzerren den Raum.', w2: 'Die Welle ist da! Ein Arm wird länger, der andere kürzer.', w3: 'Das Licht flackert im selben Takt. Daraus entsteht die Messkurve.', w4: 'Zusammenstoß! Er schickt die stärksten Wellen los.',
  fertig: `Ja, man kann es messen! Zum ersten Mal gelang das am <span class="z">14.${E_}September 2015.</span>`,
};

// ---------- Bedienteile ----------
function zeige() {
  const b = document.body; b.className = `z-${z}${z === 'laser' ? ' idle' : ''}${$('karte').hidden ? '' : ' tafelauf'}`;
  const l = $('los'); l.textContent = { laser: 'Laser einschalten', spiegel: 'Weiter', welle: 'Zusammenstoßen lassen', fertig: 'Was war das?' }[z] || l.textContent; l.className = z === 'spiegel' ? hellGesehen ? 'gruen' : '' : 'gold'; l.style.visibility = z === 'spiegel' && !hellGesehen || z === 'licht' || z === 'lauf' ? 'hidden' : ''; $('bt').textContent = z === 'spiegel' ? '' : 'Längenunterschied'; platz();
}
let dichte = devicePixelRatio, frei = { x: 0, y: 0, w: innerWidth, h: innerHeight };
function platz() {                                                  // freie Fläche für das Bild: neben oder über dem Bedienfeld, unter dem Titel
  const w = innerWidth, h = innerHeight, k = $('karte'), r = (k.hidden ? $('unten') : k).getBoundingClientRect(), seite = r.left > w * .3 && w > h, ti = $('titel').getBoundingClientRect(), o = z === 'laser' && !seite && k.hidden && r.left < 20 ? ti.bottom + 14 : min(58, h * .1);
  const l = seite && h < 521 && r.left > 250 ? 58 : 0; frei = seite ? { x: l, y: l ? 44 : o, w: max(120, r.left - l), h: h - (l ? 44 : o) } : { x: 0, y: o, w, h: max(130, r.top - o) };
  if (S) S.groesse(w, h, dichte !== devicePixelRatio ? undefined : S.dpr); dichte = devicePixelRatio; for (const c of [$('fleck'), $('bild')]) { const d = min(2.5, devicePixelRatio || 1), b = c.clientWidth, q = c.clientHeight; if (b && (c.width !== round(b * d) || c.height !== round(q * d))) { c.width = round(b * d); c.height = round(q * d); } } blick();
}
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; });

// ---------- Blick ----------
function blick(sofort) {
  if (!S) return; const hoch = frei.w / frei.h < 1;
  S.richte(OBEN.includes(z) ? { o: [.3, 5.6, -3], b: 12.4, t: 16.4, w: 7, a: 7 } : { o: [.45, .55, 0], b: 12.3, t: 8.6, w: hoch ? 34 : 29, a: 13 }, sofort);
}
const heim = () => { S.heim = true; blick(); };

// ---------- Versuch ----------
const T = [];                                                       // was gleich geschieht: [Zeit, Funktion]
const spaeter = (s, f) => { T.push([uhr + s, f]); T.sort((a, b) => a[0] - b[0]); };
function geh(neu) { z = neu; T.length = 0; zeige(); heim(); if (SATZ[neu]) satz(SATZ[neu]); if (neu === 'fertig') ruhe = performance.now() + 800; if (document.activeElement === document.body || document.activeElement === $('los')) $(neu === 'spiegel' ? 'rs' : 'los').focus({ preventScroll: true }); }
function laser() { if (z !== 'laser') return; ton.start(); ton.klick(); geh('licht'); satz(SATZ.l1); S.bis = .001; }
function schiebe(nm) { if (z !== 'spiegel') return; schieb = max(-WEIT, min(WEIT, nm)); if (!bewegt && abs(schieb) > 5) { bewegt = true; $('rs').classList.remove('ruft'); } const x = komma(abs(schieb) / 1e6, 5) + E_ + 'mm'; $('rs').value = schieb; $('rs').setAttribute('aria-valuetext', x + (schieb < 0 ? ' nach innen' : schieb > 0 ? ' nach außen' : '')); $('om').textContent = x; }
function sieh() { if (S.hell > .93) { if (!hellGesehen) { hellGesehen = true; ton.ping(740, .5, .12); zeige(); } satz(SATZ.hell); } else if (S.hell < .1) satz(hellGesehen ? SATZ.wieder : SATZ.spiegel); else satz(hellGesehen ? SATZ.halb : SATZ.mehr); }      // Der Satz folgt immer dem Licht
function weiter() { if (z !== 'spiegel') return; ton.start(); geh('welle'); }
function frage() { if (z !== 'welle') return; ton.start(); if (tipp) return stoss(); tafel(FRAGE); for (const b of $('karte').querySelectorAll('[data-v]')) b.onclick = () => { tipp = b.dataset.v; zu(); stoss(); }; $('karte').querySelector('[data-t=zu]').onclick = zu; }
function stoss() { if (z !== 'welle' && z !== 'fertig') return; ton.start(); if (z === 'fertig') { t = -RUNDE * .4; blende = 0; } else if (t > -RUNDE * .4) t -= RUNDE; geh('lauf'); spur = []; S.loch.u.ab.value = t; satz(SATZ.w1); }
function vonVorn() { $('karte').hidden = true; ton.begleite(null); spur = []; t = -RUNDE; hellGesehen = bewegt = false; tipp = null; schieb = 0; $('rs').value = 0; $('rs').removeAttribute('aria-valuetext'); $('rs').classList.add('ruft'); $('om').textContent = '0,00000' + E_ + 'mm'; S.bis = 0; S.loch.u.ab.value = 9; geh('laser'); }
// Einen Schritt zurück. Was schon geschafft ist, bleibt: War es einmal hell, steht „Weiter“ gleich bereit.
function zurueck() {
  if (z === 'licht' || z === 'spiegel') { S.bis = 0; schieb = 0; geh('laser'); } else if (z === 'welle') { schieb = versatz = 0; geh('spiegel'); schiebe(0); } else if (z === 'lauf' || z === 'fertig') { ton.begleite(null); t = -RUNDE; S.loch.u.ab.value = 9; geh('welle'); }
}
const los = () => ({ laser, spiegel: weiter, welle: frage, fertig: () => tafel(DAMALS()) })[z]?.();

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); if (alt) tempo(jetzt - alt); alt = jetzt; if (document.hidden || !S) return; bewege(dt); zeichne(); }
function zeichne() { S.male(); schilder(); male2(); }
let mitte = 0, bilder = 0;                                            // Ist das Gerät zu langsam, wird das Bild gröber statt ruckelig
function tempo(ms) { mitte += min(ms, 250); if (++bilder < 50 && !(bilder > 9 && mitte > 2000)) return; if (mitte / bilder > 40 && S.dpr > 1) S.groesse(innerWidth, innerHeight, max(1, S.dpr * .75)); mitte = bilder = 0; }
let blende = 0;                                                       // Löcher weich einblenden, wenn der Blick zu ihnen geht oder es von neuem losgeht
const tDa = () => t - SPAET / LANGSAM;                              // Zeit in der Welle beim Detektor
function bewege(dt) {
  uhr += dt; while (T.length && T[0][0] <= uhr) T.shift()[1](); const weich = 1 - exp(-dt * 7), oben = OBEN.includes(z);
  if (z === 'licht') { const v = S.bis; S.bis = min(4, v + dt * (v < 3 ? .5 : .8)); if (S.bis > 1.5) satz(SATZ.l2); if (S.bis > 3) satz(SATZ.l3); if (v < 4 && S.bis >= 4) spaeter(2.4, () => geh('spiegel')); }      // langsam genug zum Lesen
  if (z !== 'spiegel' && abs(schieb) > .01) { schieb *= exp(-dt * 5); if (abs(schieb) < .5) schieb = 0; }
  t += dt / LANGSAM; if (z !== 'lauf' && z !== 'fertig') while (t > 0) t -= RUNDE;
  let h = 0; if (z === 'lauf') { const d = tDa(); h = P.welle(d); ton.begleite(d); if (d > 0) { spur.push([d, h]); if (d < .075) satz(SATZ.w2); else satz(t < P.VOR - .002 ? SATZ.w3 : SATZ.w4); } if (d > P.DAUER + .012) { ton.begleite(null); geh('fertig'); spaeter(.5, hoeren); } }
  versatz += ((oben ? 1 : 0) - versatz) * (1 - exp(-dt * 4)); if (z === 'laser') versatz = 0;      // Beim Schieben ist die Mitte ganz dunkel, zum Messen der Welle steht der Ruhepunkt wie bei LIGO knapp daneben
  S.h = h; S.schub = schieb * BILD; const dl = P.RUHE * versatz + schieb * NM + h * SCHWUNG; S.dl = dl; S.hell = helligkeit(2 * dl, P.LAMBDA); if (z === 'spiegel') sieh();
  S.all += ((oben ? 1 : 0) - S.all) * (1 - exp(-dt * 2.2)); const u = S.loch.u; blende = max(0, min(1, blende + (oben ? dt : -dt) * 1.4)); u.da.value = blende; u.t.value = t; u.zl.value = 1 / LANGSAM; if (z === 'fertig' && t > P.DAUER + .4) u.ab.value = 9; const g = S.gitter.u; g.h.value = h; g.netz.value += ((z === 'lauf' && tDa() > -.012 ? 1 : 0) - g.netz.value) * (1 - exp(-dt * 2.5));
  S.setze(); if (S.heim) { const k = exp(-dt * 4), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .02) S.heim = false; } for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * weich; S.schritt(dt);
}
const hoeren = () => ton.welle();

// ---------- Kleine Bilder: Lichtfleck, Wellen, Messkurve ----------
function male2() {
  const f = $('fleck'); if (!f.clientWidth || !$('karte').hidden) return; const x = f.getContext('2d'), w = f.width, d = f.width / f.clientWidth; x.clearRect(0, 0, w, w); x.fillStyle = '#030409'; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill();
  const b = S.hell; ringe(x, { x: w / 2, y: w / 2, r: w / 2, delta: Math.acos(1 - 2 * min(1, b ** 1.5)) / (2 * PI), ringe: 0 }); x.strokeStyle = '#b9c4d2'; x.lineWidth = 2 * d; x.beginPath(); x.arc(w / 2, w / 2, w / 2 - d, 0, 7); x.stroke();      // im Bild etwas kontrastreicher, damit man das Flackern gut sieht
  const c = $('bild'), y = c.getContext('2d'), B = c.width / d, H = c.height / d; y.setTransform(d, 0, 0, d, 0, 0); y.clearRect(0, 0, B, H);
  if (z === 'spiegel') { y.font = '600 16px "Barlow Condensed",sans-serif'; y.textBaseline = 'middle'; y.textAlign = 'left'; for (const [n, v, f] of [['links', .14, '#ffb9a3'], ['rechts', .40, '#ff8a5c'], ['Summe', .77, '#fff']]) { y.fillStyle = f; y.fillText(n, 0, H * v); } y.textBaseline = 'alphabetic'; zweiWellen(y, { x: 52, y: 0, b: B - 52, h: H - 3, phase: -2 * S.dl / P.LAMBDA, lauf: uhr * .5, wellen: 3, dunkel: true, farben: ['#ffb9a3', '#ff8a5c', '#ffffff'] }); } else kurve(y, B, H);
}
function kurve(y, B, H) {
  const l = 2, r = B - 2, o = 12, m = o + (H - 14 - o) / 2, A = (H - 14 - o) / 2 - 1, X = s => l + (r - l) * s / P.DAUER; y.font = '500 13px Barlow,sans-serif'; y.fillStyle = '#c9d5f7'; y.strokeStyle = '#7f95cf'; y.lineWidth = 1; y.globalAlpha = .6; y.beginPath(); y.moveTo(l, m); y.lineTo(r, m); for (const s of [0, .1, .2]) { y.moveTo(X(s) + .5, H - 16); y.lineTo(X(s) + .5, H - 12); } y.stroke(); y.globalAlpha = 1;
  y.textAlign = 'left'; y.fillText('0', X(0), H - 1); y.textAlign = 'center'; y.fillText('0,1' + E_ + 's', X(.1), H - 1); y.fillText('0,2' + E_ + 's', X(.2), H - 1); if (!spur.length) return;
  y.strokeStyle = z === 'fertig' ? '#7ff0a8' : '#ffc52e'; y.lineWidth = 2.4; y.lineJoin = 'round'; y.beginPath(); spur.forEach(([s, h], i) => { const q = m - A * h; i ? y.lineTo(X(s), q) : y.moveTo(X(s), q); }); y.stroke(); if (z === 'lauf') { const [s, h] = spur[spur.length - 1]; if (s <= P.DAUER) { y.fillStyle = '#fff'; y.beginPath(); y.arc(X(s), m - A * h, 4, 0, 7); y.fill(); } }
}

// ---------- Schilder im Bild ----------
const schild = (n, x, dy, dx, wann) => { const d = document.createElement('div'); d.className = 'sch'; d.textContent = x; $('schilder').append(d); return { n, d, dy, dx, wann }; };
const START = ['laser', 'licht'], SCH = [schild('laser', 'Laser', 38, 0, START), schild('teiler', 'Strahlteiler', -42, 0, START), schild('l', 'Spiegel', -52, 6, START), schild('r', 'Spiegel', -52, -4, START), schild('aus', 'Ausgang', 44, 0, [...START, 'spiegel']), schild('r', 'rechter Spiegel', 42, 0, ['spiegel']), schild('raum', 'Raumnetz', 0, 0, ['lauf'])], LANG = [schild('pr', 'länger', 0, 0), schild('pl', 'länger', 0, 0)], LUPE = schild('', LANGSAM + '-mal verlangsamt', 0, 0); SCH[1].d.classList.add('strich');
function setz(s, an, x, y) { const e = s.d; if (s.an !== an) { s.an = an; e.style.visibility = an ? 'visible' : 'hidden'; s.b = 0; } if (!an) return; const b = (s.b ||= e.offsetWidth) / 2 + 6; e.style.transform = `translate(${max(frei.x + b, min(frei.x + frei.w - b, x)).toFixed(1)}px,${max(frei.y + 12, min(frei.y + frei.h - 18, y)).toFixed(1)}px) translate(-50%,-50%)`; }
function schilder() {
  const auf = $('karte').hidden, gr = min(3, max(.8, massstab() / 130)); for (const s of SCH) { const an = auf && s.wann.includes(z) && !(s.n === 'raum' && !(tDa() > .004 && tDa() < .075)), p = an && S.punkt(S.ort(s.n)); setz(s, an && p.da && p.x > frei.x - 40 && p.x < frei.x + frei.w + 40 && p.y > frei.y - 40 && p.y < frei.y + frei.h + 40, p && p.x + s.dx * gr, p && p.y + s.dy * gr); }
  LANG.forEach((l, i) => { const h = (i ? -1 : 1) * S.h, an = auf && z === 'lauf' && abs(h) > .12 && tDa() < .075, x = h > 0 ? 'länger' : 'kürzer'; if (an && l.x !== x) { l.d.textContent = l.x = x; l.d.className = 'sch ' + (h > 0 ? 'lang' : 'kurz'); l.b = 0; } const p = an && S.punkt(S.ort(l.n)); setz(l, an, p && p.x, p && p.y); });
  setz(LUPE, auf && z === 'lauf', frei.x + frei.w / 2, 0); if (LUPE.an) LUPE.d.style.transform = `translate(${(frei.x + frei.w / 2 + (innerWidth < 760 ? 24 : 0)).toFixed(1)}px,31px) translate(-50%,-50%)`;
}
const massstab = () => { const a = S.punkt(S.ort('teiler')), b = S.punkt(S.ort('r')); return hypot(a.x - b.x, a.y - b.y); }, weite = o => o === 'loch' ? max(60, massstab() * .55) : max(48, massstab() * .3);      // Tippfläche wächst mit dem Bild

// ---------- Finger und Maus: Spiegel ziehen, Dinge antippen, umschauen ----------
const ptr = new Map(), cv = $('gl'); let pz = 0, weg = 0, zieht = null, sperre = false;
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; weg = 0; sperre = ptr.size > 1; zieht = null; if (z === 'spiegel' && ptr.size === 1) { const p = S.punkt(S.ort('r')); if (hypot(p.x - e.clientX, p.y - e.clientY) < weite('r')) { const a = S.punkt(S.ort('teiler')), l = hypot(p.x - a.x, p.y - a.y); zieht = { x: (p.x - a.x) / l, y: (p.y - a.y) / l, von: [e.clientX, e.clientY], s: schieb, m: 9.2 / l }; } } });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; weg += abs(n[0] - p[0]) + abs(n[1] - p[1]); ptr.set(e.pointerId, n); if (zieht && ptr.size === 1) { ton.start(); schiebe(zieht.s + ((n[0] - zieht.von[0]) * zieht.x + (n[1] - zieht.von[1]) * zieht.y) * zieht.m / BILD * .5); return; }
  if (ptr.size === 1 && !sperre) { S.dreh.a = max(-70, min(70, S.dreh.a - (n[0] - p[0]) * .28)); S.dreh.b = max(-28, min(48, S.dreh.b + (n[1] - p[1]) * .2)); S.heim = false; } if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.6, min(4, S.dreh.z * d / pz)); S.heim = false; } pz = d; } });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; zieht = null; if (n === 'pointerup' && weg < 8 && !sperre && $('karte').hidden && performance.now() - seit > 300) { tippOrt = [e.clientX, e.clientY]; const nah = o => { const p = S.punkt(S.ort(o)); return p.da && hypot(p.x - e.clientX, p.y - e.clientY) < weite(o); }; if (z === 'laser' && nah('laser')) laser(); else if (z === 'welle' && nah('loch')) frage(); } });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.6, min(4, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Tafeln ----------
let tippOrt = [0, 0], tippZeit = 0, ruhe = 0;                         // Wer schnell weitertippt, trifft sonst, was gerade erst an derselben Stelle erschienen ist
addEventListener('click', e => { const n = performance.now(), frei = e.target.closest?.('#ton,#rs,[data-t=hoer]'), zweiter = e.detail && !frei && (n < ruhe && e.target.closest?.('#haupt') || n - max(seit, tippZeit) < 800 && hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30); tippZeit = n; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } else if (e.target.closest?.('button')) seit = performance.now(); }, true);
function tafel(html) {
  const k = $('karte'); k.innerHTML = (html === FRAGE ? '' : `<button class="zu" aria-label="Schließen">✕</button>`) + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); if (html !== FRAGE) k.querySelector('.zu').onclick = zu; const an = (n, f) => { const b = k.querySelector(`[data-t=${n}]`); if (b) b.onclick = f; };
  an('vorn', vonVorn); an('echt', () => tafel(BELEG)); an('zurueck', () => tafel(DAMALS())); an('hoer', () => { ton.start(); if (!ton.an) $('ton').click(); hoeren(); }); zeige(); k.setAttribute('aria-label', k.querySelector('h2').textContent); k.focus({ preventScroll: true });
}
function zu() { $('karte').hidden = true; seit = performance.now(); zeige(); $('los').focus({ preventScroll: true }); }
const ARME = (l, r) => { const pf = (x, y, s, aus) => { const f = aus ? '#ffc52e' : '#9fd0ff', d = aus ? 1 : -1, u = s * .74, v = -.67; return `<path d="M${x - u * 9 * d} ${y - v * 9 * d}L${x + u * 9 * d} ${y + v * 9 * d}" stroke="${f}" stroke-width="4" stroke-linecap="round"/><path d="M${x + d * (u * 17)} ${y + d * (v * 17)}l${-d * u * 13 - v * 7} ${-d * v * 13 + u * 7}l${v * 14} ${-u * 14}z" fill="${f}"/>`; }; return `<svg viewBox="0 0 150 92" aria-hidden="true"><path d="M75 80L28 37M75 80L122 37" stroke="#8fa8ee" stroke-width="7" stroke-linecap="round"/><circle cx="75" cy="80" r="7" fill="#d9b066"/><path d="M19 46L37 27M131 46L113 27" stroke="#f4f7ff" stroke-width="6" stroke-linecap="round"/>${pf(17, 19, -1, l)}${pf(133, 19, 1, r)}</svg>`; };
const FRAGE = `<h2>Was glaubst du? Tippe an!</h2><p>Gleich kommt eine Welle an, die den Raum verzerrt. Was macht sie mit den beiden Armen?</p><div class="bilder"><button data-v="gleich">${ARME(true, true)}<b>Gemeinsam</b>Beide werden länger, dann beide kürzer.</button><button data-v="gegen">${ARME(true, false)}<b>Im Wechsel</b>Einer wird länger, der andere kürzer, dann umgekehrt.</button></div><div class="reihe frei"><button data-t="zu">Zurück</button><button data-v="offen">Ohne Vermutung ansehen</button></div>`;
const DAMALS = () => `<h2>14.${E_}September 2015</h2><p>${{ gegen: 'Richtig vermutet: ', gleich: 'Anders als vermutet: ' }[tipp] || ''}Ein Arm wurde länger, der andere kürzer. Nur darum flackert das Licht.</p>
<p>Zwei Schwarze Löcher, <span class="z">36-mal</span> und <span class="z">29-mal</span> so schwer wie die Sonne, waren zusammengestoßen. Ihre Gravitationswelle war <span class="z">1,3 Milliarden Jahre</span> unterwegs. So wenig unterschieden sich die 4${E_}km langen Arme:</p>
<p class="gross">4 · 10<sup>−18</sup>${E_}m</p><p>Das ist 400-mal kleiner als ein Proton. Und wenn nur ein Lastwagen vorbeifuhr? Zwei Detektoren, <span class="z">3000${E_}km</span> voneinander entfernt, zeichneten fast gleichzeitig das gleiche Zittern auf.</p>
<div class="reihe"><button data-t="hoer" class="gold">Welle anhören</button><button data-t="echt">Was ist echt?</button><button data-t="vorn">Von vorn</button></div>`;
const BELEG = `<h2>Was ist echt?</h2><ul>
<li><b>Die Menschen dahinter:</b> Albert Einstein sagte die Wellen 1916 voraus. Rainer Weiss, Kip Thorne und Ronald Drever gründeten LIGO, Barry Barish führte den Bau zum Erfolg. Weiss, Thorne und Barish erhielten 2017 den Nobelpreis, Drever war kurz vorher gestorben. Gemessen haben über tausend Menschen gemeinsam.</li>
<li><b>Echt:</b> Der Aufbau heißt LIGO und steht zweimal in den USA. Datum, Massen und Längen stammen aus der Veröffentlichung von 2016.</li>
<li><b>Selbst gerechnet:</b> Die Kurve folgt vereinfachten Formeln nach Einstein. Die echten Messdaten waren verrauscht und mussten gefiltert werden.</li>
<li><b>Zeit:</b> Der Zusammenstoß ist <span class="z">50-mal</span> verlangsamt, der Ton viermal so hoch. Die Reise der Welle ist auf Sekunden verkürzt.</li>
<li><b>Übertrieben:</b> Die Spiegelwege sind im Bild riesig: beim Schieben rund <span class="z">1 Milliarde Mal</span> zu groß, bei der Welle <span class="z">200 Trillionen Mal</span>. Auch das Licht flackert zu stark. Am Himmel sieht man weder die Löcher noch ihre Wellen.</li>
<li><b>Vereinfacht:</b> Das Laserlicht ist unsichtbar, wir malen es rot. In Wirklichkeit wird es rund <span class="z">300-mal</span> zurückgeworfen, das verstärkt die winzige Änderung. Kammern und Rohre sind geschlossen und luftleer, wir haben sie aufgeschnitten. Die Arme sind stark verkürzt, und eine Regelung hält die Spiegel fast still.</li>
<li><b>Hell und dunkel:</b> Der Strahlteiler kehrt eine der beiden Wellen um. Darum ist es bei gleich langen Armen dunkel. Zum Messen steht der Ausgang knapp neben Dunkel, so zeigt er, welcher Arm länger ist.</li></ul>
<div class="reihe"><button data-t="zurueck" class="gold">Zurück</button></div>`;

// ---------- Anschlüsse ----------
$('los').onclick = los; $('zwei').onclick = stoss; $('back').onclick = zurueck; $('rs').oninput = e => { ton.start(); schiebe(+e.target.value); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.code === 'Escape' && !$('karte').hidden) zu(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) ton.begleite(null); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
let kaputt; cv.addEventListener('webglcontextlost', () => { kaputt = setTimeout(() => satz('Das Bild ist weg. Lade die Seite neu!'), 3000); }); cv.addEventListener('webglcontextrestored', () => clearTimeout(kaputt));
S = new Szene(cv); cv.addEventListener('webglcontextrestored', () => S.umgebung()); S.groesse(innerWidth, innerHeight); zeige(); S.frei = { ...frei }; blick(true); S.setze(); $('los').disabled = false; platz(); S.frei = { ...frei }; document.fonts?.ready.then(() => { for (const s of [...SCH, ...LANG, LUPE]) s.b = 0; platz(); S.frei = { ...frei }; }); requestAnimationFrame(frame);
