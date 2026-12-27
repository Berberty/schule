// Ablauf: Stabmagnete drehen und loslassen, vermuten, Silberatome einzeln, Ofen auf, Platte entwickeln, vergleichen. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORT, V, XP, mikroskop } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, exp, cos } = Math, G = PI / 180, E_ = '\u00a0';
const ton = new Ton(); let S, z = 'intro', art = 'stab', stufe = 0, schuesse = [], zahl = { o: 0, m: 0, u: 0 }, wahl = null, wach = 9, satzT = 0, plan = [], uhr = 0, frei = null, seit = 0, bilder = {}, dicht = 'leer';
// stufe: 0 Stabmagnete einzeln, 1 viele möglich, 2 Fleck gesehen, 3 Silberatome einzeln, 4 Ofen möglich, 5 belichtet, 6 alles frei

// ---------- Bedienteile ----------
$('ton').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="an" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="aus" d="M16 9.5l5 5m0-5l-5 5" hidden/></svg>';
function satz(t, d = 0) { if (t) $('satz').textContent = t; $('satz').classList.toggle('da', !!t); satzT = d; platzSatz(); }
const laeuft = () => !!(S && (S.los || S.strom)) || dicht === 'warten';
function zeige() {
  const st = art === 'stab', L = laeuft(); $('art').hidden = $('mehr').hidden = stufe < 6; $('dreh').hidden = !st || blickAuf === 'platte';
  for (const b of $('art').querySelectorAll('[data-a]')) b.setAttribute('aria-pressed', b.dataset.a === art); $('feld').setAttribute('aria-pressed', S ? S.feldAn : true); $('feld').textContent = !S || S.feldAn ? 'Feld an' : 'Feld aus';
  const e = $('einer'), v = $('viele'); e.textContent = dicht === 'unsichtbar' ? 'Platte entwickeln' : stufe === 5 && dicht === 'fertig' ? 'Was bedeutet das?' : stufe === 2 ? 'Weiter: echte Silberatome' : st ? 'Losschicken' : 'Ein Atom'; v.textContent = st ? 'Viele auf einmal' : 'Ofen auf: 8 Stunden';
  v.hidden = !(stufe === 1 || stufe === 4 || stufe === 6) || dicht === 'unsichtbar'; const g = dicht === 'unsichtbar' || !(stufe === 1 || stufe === 4); e.classList.toggle('gold', g); v.classList.toggle('gold', !g); for (const b of [e, v]) b.setAttribute('aria-disabled', L); document.body.classList.toggle('laeuft', !!(S && S.strom) || dicht === 'warten');
  $('zeiger').firstElementChild.setAttribute('transform', `rotate(${$('rw').value})`); platz();
}
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(50, h * .1), f = { x: 0, y: o, w, h: h - o }, t = !$('karte').hidden ? $('karte') : z === 'intro' ? $('in') : $('unten'), r = t.getBoundingClientRect();
  if (r.height) { if (r.width > w * .72 || (t.id === 'unten' && h > 520)) f.h = max(120, r.top - o - (t.id === 'in' ? -30 : 0)); else if (z !== 'intro') f.w = max(180, r.left); else f.h = max(150, r.top - o); }
  frei = f; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); platzSatz(); wach = 3;
}
function platzSatz() { if (!frei) return; const s = $('satz'); s.style.bottom = innerHeight - frei.y - frei.h + 10 + 'px'; s.style.left = frei.x + frei.w / 2 + 'px'; s.style.maxWidth = min(560, frei.w - 20) + 'px'; }
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; ziel(true); });

// ---------- Blick ----------
let blickAuf = 'magnet'; const M = V(0, 0, 0);
function ziel(sofort) {
  if (!S) return; const b = blickAuf, q = frei.w > frei.h * 1.25;
  if (b === 'intro') S.blick(V(-1.5, 0, 0), 47, 13, q ? 17 : 11.5, 15, sofort, 1.6);
  if (b === 'magnet') S.blick(V(.2, .1, 0), 50, 10, q ? 14 : 10.4, 11.5, sofort, 2.2);
  if (b === 'apparat') S.blick(V(-3, .2, 0), q ? 58 : 42, 12, q ? 20 : 15, 13, sofort, 1.7);
  if (b === 'platte') S.blick(V(XP, 0, 0), 4, 2, 6.0, 5.4, sofort, 1.9);
}
const schau = (w, sofort) => { blickAuf = w; S.heim = true; ziel(sofort); wach = 3; };

// ---------- Fahrten: Werte der Szene weich verändern ----------
const fahrten = new Map(); const fahre = (n, nach, dauer = 1, warte = 0) => fahrten.set(n, { von: null, nach, dauer, t: -warte });
function fahrt(dt) { for (const [n, f] of fahrten) { f.t += dt; if (f.t < 0) continue; f.von ??= S[n]; const k = min(1, f.t / f.dauer); S[n] = f.von + (f.nach - f.von) * k * k * (3 - 2 * k); if (k >= 1) fahrten.delete(n); } }
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Versuch ----------
function dreh(g) { S.winkel = g * G; $('rw').value = round(g); $('zeiger').firstElementChild.setAttribute('transform', `rotate(${round(g)})`); wach = 3; }
function einer() {
  if (z !== 'bereit' || laeuft()) return; ton.start(); if (dicht === 'unsichtbar') return entwickle(); if (stufe === 5 && dicht === 'fertig') { stufe = 6; zeige(); return ergebnis(); } if (dicht === 'fertig' && stufe !== 2) platteNeu(); if (stufe === 2) return vermuten();
  ton.wurf(); if (art === 'stab') { satz(''); S.einer('stab', l => { S.zeigStart = 0; fahre('zeigStart', 1, .5, .25); angekommen(l); }); } else { satz(''); S.einer('atom', angekommen); } zeige();
}
function angekommen(l) {
  const h = l.e.z - P.ZSTRAHL; rechneVor(); ton.ping(520 + 1500 * (h + .2), .35, .12);
  if (l.art === 'stab') {
    let gleich; const c = cos(l.th), wo = !S.feldAn ? 'Ohne Feld fliegt er geradeaus.' : c > .25 ? 'Nordpol oben: Die Schneide zieht stärker als die Rinne. Er landet oben.' : c < -.25 ? 'Südpol oben: Die Schneide stößt stärker ab als die Rinne. Er landet unten.' : 'Fast quer: Er landet in der Mitte.'; gleich = schuesse.length && abs(schuesse.at(-1) - c) < .12; schuesse.push(c); if (stufe === 0 && schuesse.length >= 3 && max(...schuesse) - min(...schuesse) > .5) stufe = 1;
    satz(stufe === 1 ? 'Je nach Neigung landet er an einer anderen Stelle. Und wenn viele kommen, zufällig gedreht?' : stufe === 0 ? (gleich ? 'Dieselbe Stelle wie eben.' : wo) + ' Dreh ihn jetzt anders.' : wo);
  } else {
    if (!S.feldAn) satz('Ohne Feld fliegt es geradeaus.'); else { zahl[h > 0 ? 'o' : 'u']++; const n = zahl.o + zahl.u; if (stufe === 3 && n >= 5 && zahl.o && zahl.u) stufe = 4; satz(stufe === 4 ? `${n} Atome: nur oben oder unten, keines in der Mitte. Bleibt das so? Lass den Ofen acht Stunden offen.` : (h > 0 ? 'Oben.' : 'Unten.') + (stufe === 3 ? n < 2 ? ' Und das nächste?' : ' Noch eins!' : '')); }
  }
  zeige();
}
function viele() {
  if (z !== 'bereit' || laeuft()) return; ton.start(); plan = []; platteNeu(true); satz('');
  if (art === 'stab') { fahre('zeigStart', 0, .3); schau('magnet'); S.viel('stab', 50000, 7, () => { schau('platte'); if (stufe < 2) stufe = 2; dicht = 'fertig'; fahre('licht', 1, 1.2, .5); fahre('entw', 1, 1.2, .5); satz(S.feldAn ? 'Ein verschmierter Fleck ohne Lücke, denn jede Neigung kommt vor.' : 'Ohne Feld: ein einziger Strich.'); zeige(); }); ton.rausch(7); }
  else { S.unsichtbar = true; ton.rausch(9); schau('apparat'); S.viel('atom', 56000, 9, () => { dicht = 'unsichtbar'; if (stufe < 5) stufe = 5; schau('platte'); fahre('licht', 1, 1.6, .5); satz('Acht Stunden sind um, doch das Silber ist zu dünn zum Sehen. Der Entwickler macht es schwarz.'); zeige(); }); fahre('entw', 0, .01); }
  zeige();
}
function entwickle() {
  dicht = 'warten'; satz(''); fahre('entw', 1, 3.6, .2); ton.tropf(); zeige(); const ohne = !S.feldAn;
  spaeter(4.1, () => { dicht = 'fertig'; satz(ohne ? 'Ohne Feld: ein einziger Strich.' : 'Zwei Spuren, und in der Mitte nichts! Außen, weit weg von der Schneide, laufen sie zusammen.'); zeige(); });
}
function platteNeu(still) { S.platte.leer(); S.unsichtbar = false; S.setze(); dicht = 'leer'; zahl = { o: 0, m: 0, u: 0 }; fahre('licht', 0, .5); fahrten.delete('entw'); S.entw = 0; if (art === 'stab') fahre('zeigStart', 1, .5, .2); if (!still) { satz(''); schau(art === 'stab' ? 'magnet' : 'apparat'); } }
function nimm(a, still) {
  if (a === art && !still) return; S.halt(); plan = []; art = a; platteNeu(true); fahre('apparat', a === 'atom' ? 1 : 0, 1.5); fahre('ofen', a === 'atom' ? 1 : 0, 1.4, a === 'atom' ? .9 : 0); fahre('zeigStart', a === 'stab' ? 1 : 0, .5, a === 'stab' ? .9 : 0); schau(a === 'stab' ? 'magnet' : 'apparat'); if (!still) satz(''); zeige();
}
function feld() { if (laeuft()) return; S.feldAn = !S.feldAn; fahre('feld', S.feldAn ? 1 : 0, .6); platteNeu(); ton.ping(S.feldAn ? 240 : 160, .4, .14, 'triangle'); satz(S.feldAn ? 'Das Magnetfeld ist an.' : 'Das Magnetfeld ist aus.', 2.6); zeige(); }

// ---------- Tafeln ----------
let vorher = null, tippOrt = [0, 0];                                               // Der zweite Tipp eines Doppeltipps gilt nicht dem, was gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(html, beimZu) { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2,.f').textContent); if ($('unten').contains(document.activeElement)) vorher = document.activeElement; k.focus({ preventScroll: true }); seit = performance.now(); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = () => { zu(); beimZu?.(); }; platz(); ziel(); return k; }
function zu() { const war = $('karte').contains(document.activeElement); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); ziel(); if (war) (vorher?.getClientRects().length ? vorher : $('einer')).focus({ preventScroll: true }); }
const vorrat = a => bilder[a] ||= mikroskop(a, 300).toDataURL('image/png'), ARTEN = ['ohne', 'klassisch', 'silber'], muster = () => { ARTEN.forEach(vorrat); return bilder; };
const rechneVor = () => setTimeout(() => { const a = ARTEN.find(a => !bilder[a]); if (a && !laeuft()) vorrat(a); }, 500);      // je Landung ein Bild, damit die Frage später sofort da ist
const NAMEN = { ohne: 'ein Strich', klassisch: 'ein ver\u00adschmier\u00adter Fleck', silber: 'zwei Bögen mit Lücke' };
function vermuten() {
  const b = muster(), k = tafel(`<p class="f">Jetzt echte Silberatome aus einem heißen Ofen, auch sie zufällig gedreht. Was erwartest du auf der Glasplatte?</p><div class="bilder">${['ohne', 'klassisch', 'silber'].map(a => `<button data-w="${a}"><img src="${b[a]}" alt="">${NAMEN[a]}</button>`).join('')}</div>`);
  for (const x of k.querySelectorAll('[data-w]')) x.onclick = () => { wahl = x.dataset.w; stufe = 3; zu(); nimm('atom', true); satz('Probier es aus. Schick zuerst ein einzelnes Atom los.'); };
}
function ergebnis() {
  const b = muster(), v = wahl ? wahl === 'silber' ? 'Du hast richtig vermutet.' : `Deine Vermutung war: ${NAMEN[wahl]}.` : ''; satz('');
  const k = tafel(`<h2>Zwei Spuren statt eines Flecks</h2><div class="zwei"><figure><img src="${b.klassisch}" alt="Ein verschmierter Fleck"><i>0,2${E_}mm</i><figcaption>Stabmagnete</figcaption></figure><figure><img src="${b.silber}" alt="Zwei Bögen mit einer Lücke dazwischen"><i>0,2${E_}mm</i><figcaption>Silberatome</figcaption></figure></div><p>${v} Stabmagnete landen in jeder Höhe. So müsste es nach der klassischen Physik auch beim Silber sein. Silberatome kennen aber nur zwei Möglichkeiten: hinauf oder hinunter, nichts dazwischen. Gibt es nur bestimmte Werte, nennt man das <b>Quantisierung</b>. Hier sieht man sie direkt.</p><div class="weiter"><button class="gold">Was steckt dahinter?</button></div>`);
  k.querySelector('.gold').onclick = dahinter;
}
function dahinter() {
  const k = tafel(`<h2>Was steckt dahinter?</h2><p>Ein Silberatom hat 47 Elektronen. Ihre magnetischen Wirkungen heben sich auf, nur die des äußersten bleibt übrig. Jedes Elektron hat einen <b>Spin</b>, der es zu einem winzigen Magneten macht. Misst man ihn, gibt es nur zwei Ergebnisse: oben oder unten.</p><p>Das verstand man erst nach 1925. Stern und Gerlach hatten den Spin 1922 gesehen, ohne es zu wissen. Sie hielten die zwei Spuren für eine Bestätigung von Bohrs Atommodell.</p><div class="weiter"><button class="gold">Selbst weiterprobieren</button><button class="b">Was ist belegt?</button></div>`);
  k.querySelector('.gold').onclick = zu; k.querySelector('.b').onclick = belegt;
}
function belegt() {
  tafel(`<h2>Was ist belegt?</h2><ul><li>Gerlach und Stern beschreiben den Versuch 1922 in der Zeitschrift für Physik: Ofen aus Schamotte, zwei Blenden aus Platin, 3,5${E_}cm lange Schneide, Glasplatte direkt dahinter, acht Stunden Belichtung. Danach musste die Platte entwickelt werden.</li><li>Die zwei Spuren entstanden in der Nacht vom 7. auf den 8.${E_}Februar 1922. Gerlach war allein in Frankfurt, Stern lehrte schon in Rostock.</li><li>Die Spuren liegen rund 0,2${E_}mm auseinander. Nur dicht unter der Schneide ist die Kraft groß, außen laufen sie zusammen.</li><li>Alle Plattenbilder sind gerechnet, keine Fotos von 1922. Längen und Abstände stammen aus der Arbeit. Angepasst sind der Abstand des Strahls von der Schneide (0,22${E_}mm, er steht dort nicht), etwas engere Blenden und das Tempo der Atome (625 bis 750${E_}m/s, im echten Strahl war es breiter verteilt).</li><li>Die runden Bilder sind maßstäblich. Im großen Bild ist alles quer zum Strahl stark vergrößert, die Höhe 1,6-mal so stark wie die Breite. Acht Stunden dauern neun Sekunden, und einzelne Treffer leuchten nur hier.</li><li>Eine Kompassnadel würde sich im Feld aufrichten. Ein Atom ist zugleich ein Kreisel, nach der klassischen Physik behält es seine Neigung. So sind die Stabmagnete hier gerechnet.</li><li>Gehäuse, Pumpen und Kühlung sind weggelassen. Farben und Formen der Teile sind Annahmen.</li></ul>`);
}

// ---------- Schilder ----------
const sch = {}; for (const [n, t, c] of [['schneide', 'Schneide: Südpol', 's'], ['rinne', 'Rinne: Nordpol', 'n'], ['platte', 'Glasplatte', ''], ['ofen', 'Ofen mit Silber', ''], ['oben', '', ''], ['unten', '', '']]) { const d = document.createElement('div'); d.className = 'sch ' + c; d.textContent = t; d.hidden = true; $('schilder').append(d); sch[n] = d; }
function beschrifte() {
  const an = z === 'bereit' && $('karte').hidden, nah = blickAuf === 'platte', at = art === 'atom', f = S.frei, su = $('satz').classList.contains('da') ? $('satz').offsetHeight + 24 : 0;
  const setz = (n, da, my = -50, mx = -50) => { const d = sch[n], p = S.punkt(ORT[n]); da &&= p.da && p.y > 20 && p.y < f.y + f.h - 14 - su; if (d.hidden === da) d.hidden = !da; if (!da) return; const b = d.offsetWidth / 2 + 6, x = max(b, min(f.x + f.w - b, p.x + (mx + 50) / 50 * b)); d.style.transform = `translate(${x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
  const ruhe = an && !nah && !S.strom; setz('schneide', ruhe && !at); setz('rinne', ruhe && !at); setz('platte', ruhe && !(at && zahl.o + zahl.u), -120); setz('ofen', ruhe && at && S.apparat > .9, -130);
  const zz = an && !nah && at && !S.strom && zahl.o + zahl.u > 0; if (zz) { sch.oben.innerHTML = `oben <b>${zahl.o}</b>`; sch.unten.innerHTML = `unten <b>${zahl.u}</b>`; } setz('oben', zz, -110); setz('unten', zz, 10);
  const u = $('uhr'), ofen = S.strom?.art === 'atom'; u.hidden = !(an && ofen); if (ofen) { const h = min(8, S.strom.t / S.strom.dauer * 8), t = `${Math.floor(h)}${E_}h ${String(Math.floor(h % 1 * 60)).padStart(2, '0')}${E_}min`; if (u.textContent !== t) u.textContent = t; u.style.left = f.x + f.w / 2 + 'px'; u.style.top = f.y + f.h - 54 + 'px'; }
}

// ---------- Takt ----------
let alt = 0, takt = 0, rest = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (fahrten.size || plan.length || S?.rege || !S?.ruhig) wach = max(wach, .5); const still = wach < .2; if (S && (S.ofen > 0 || S.feld > 0) && $('karte').hidden) wach = max(wach, .1); wach -= dt; if (wach < 0 || !S) return; if (still && (takt ^= 1)) { rest = dt; return; } bewege(min(.05, dt + rest)); rest = 0; S.male(); beschrifte(); }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); fahrt(dt); if (S.heim) { const k = exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k; S.platte.k = S.strom || dicht !== 'leer' ? .17 : .16; S.schritt(dt); S.kamera(dt); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Umschauen und Drehen mit Fingern oder Maus ----------
const ptr = new Map(); let pz = 0, greift = false; const cv = $('gl');
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; greift = false; if (ptr.size === 1 && S && z === 'bereit' && art === 'stab' && !laeuft() && S.stab.visible && blickAuf === 'magnet') { const p = S.punkt(S.stab.position); greift = Math.hypot(p.x - e.clientX, p.y - e.clientY) < 46; } });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; ptr.set(e.pointerId, n); wach = 3;
  if (greift) { const m = S.punkt(S.stab.position), w = Math.atan2(n[0] - m.x, m.y - n[1]) / G; if (Math.hypot(n[0] - m.x, n[1] - m.y) > 10) dreh(w >= 0 ? w : w > -90 ? 0 : 180); return; }
  if (ptr.size === 1) { S.dreh.a += (n[0] - p[0]) * .3; S.dreh.a = max(-150, min(150, S.dreh.a)); S.dreh.b = max(-40, min(70, S.dreh.b + (n[1] - p[1]) * .25)); S.heim = false; }
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.5, min(4, S.dreh.z * d / pz)); S.heim = false; } pz = d; }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; greift = false; });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.5, min(4, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Knöpfe ----------
$('rw').oninput = e => { if (S) dreh(+e.target.value); }; $('einer').onclick = einer; $('viele').onclick = viele; $('feld').onclick = feld; $('neu').onclick = () => { if (!laeuft()) { platteNeu(); zeige(); } }; $('erg').onclick = () => { if (!laeuft()) ergebnis(); };
for (const b of $('art').querySelectorAll('[data-a]')) b.onclick = () => { if (!laeuft()) nimm(b.dataset.a); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); $('ton').querySelector('.an').toggleAttribute('hidden', !ton.an); $('ton').querySelector('.aus').toggleAttribute('hidden', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').querySelector('.zu').click(); });
$('go').onclick = () => { if (!S || z !== 'intro') return; ton.start(); z = 'bereit'; $('intro').hidden = true; document.body.classList.remove('idle'); seit = performance.now(); $('ton').hidden = false; nimm('stab', true); zeige(); satz('Stell dir ein Silberatom als winzigen Stabmagneten vor. Dreh ihn und schick ihn los.'); $('einer').focus({ preventScroll: true }); };

// ---------- Start ----------
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '400 17px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht
S = new Szene($('gl')); S.feldAn = true; S.apparat = 1; S.ofen = 1; S.zeigStart = 0; dreh(60); platz(); S.frei = { ...frei }; blickAuf = 'intro'; ziel(true); zeige(); S.setze(); requestAnimationFrame(frame); $('go').disabled = false; $('go').textContent = 'Ausprobieren';
$('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { S.umgebung(); wach = 9; });
