// Ablauf: Stabmagnete drehen und losschicken, vermuten, Silberatome einzeln, Ofen auf, Platte entwickeln, vergleichen. Nichts wird gespeichert.
import * as P from './physik.js';
import { beschrifte, auftritt } from './buehne.js';
import { Szene, ORT, V, XP, FELD_CM, mikroskop } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, exp, cos } = Math, G = PI / 180, E_ = '\u00a0', C = document.body.classList;
const ton = new Ton(); let S, bereit = false, art = 'stab', stufe = 0, schuesse = [], zahl = { o: 0, m: 0, u: 0 }, wahl = null, wach = 9, tipp = null, satzT = 0, plan = [], uhr = 0, frei = null, seit = 0, bilder = {}, dicht = 'leer', dran = false, fokus = false;
// stufe: 0 Stabmagnete einzeln, 1 viele möglich, 2 Fleck gesehen, 3 Silberatome einzeln, 4 Ofen möglich, 5 belichtet, 6 alles frei
// dicht (die Platte): leer, unsichtbar (belichtet), warten (wird entwickelt), fertig. dran: Jetzt soll der Regler bewegt werden

// ---------- Bedienfeld: Satz, Messwerte, Regler oder Fortschritt, nächster Schritt. Was gerade nicht gebraucht wird, fehlt ganz. ----------
function satz(t, d = 0) { satzT = d; if (t === tipp) return; const s = $('satz'), h = s.offsetHeight; tipp = t; s.innerHTML = '<p></p>'; s.firstChild.textContent = t; if (s.offsetHeight !== h) platz(); }
const laeuft = () => !!(S && (S.los || S.strom)) || dicht === 'warten';
function zeige() {
  const st = art === 'stab', idle = C.contains('idle'), von = !!S?.strom || dicht === 'warten', nah = blickAuf === 'platte', L = laeuft(); if (von && $('unten').contains(document.activeElement)) fokus = true;
  $('art').hidden = $('knopf').hidden = stufe < 6 || von; $('dreh').hidden = idle || !st || nah || von; $('zahl').hidden = st || nah || von || !(zahl.o + zahl.u); $('lauf').hidden = !von; $('her').hidden = !weg.length;
  for (const b of $('art').querySelectorAll('[data-a]')) b.setAttribute('aria-pressed', b.dataset.a === art); $('feld').setAttribute('aria-pressed', S ? S.feldAn : true); $('feld').textContent = !S || S.feldAn ? 'Feld an' : 'Feld aus'; $('zo').textContent = zahl.o; $('zu').textContent = zahl.u;
  const e = $('einer'), v = $('viele'), n = st ? C.contains('idle') ? 'Stabmagnet losschicken' : 'Losschicken' : stufe === 3 && !(zahl.o + zahl.u) ? 'Atom losschicken' : 'Ein Atom'; if (bereit) e.textContent = dicht === 'unsichtbar' ? 'Platte entwickeln' : stufe === 5 && dicht === 'fertig' ? 'Was bedeutet das?' : stufe === 2 ? 'Jetzt echte Silberatome' : n; v.textContent = st ? 'Viele auf einmal' : 'Ofen auf: 8 Stunden';
  e.hidden = von; v.hidden = von || idle || !(stufe === 1 || stufe === 4 || stufe === 6) || dicht === 'unsichtbar'; const g = L || dran ? null : idle ? e : stufe === 1 || stufe === 4 ? v : e; for (const b of [e, v]) { b.classList.toggle('gold', b === g); b.setAttribute('aria-disabled', L); }
  $('rw').classList.toggle('ruft', dran && !L); const s = $('schieb'), w = +$('rw').value / 180; s.hidden = !dran || L; s.classList.toggle('links', w > .5); s.style.left = w > .5 ? 'auto' : `calc(${w * 100}% + ${44 - w * 38}px)`; s.style.right = w > .5 ? `calc(${100 - w * 100}% + ${44 - (1 - w) * 38}px)` : 'auto';
  if (fokus && !von) { fokus = false; if ($('karte').hidden) e.focus({ preventScroll: true }); } platz();
}
function fortschritt() {                                              // Balken, solange etwas von selbst läuft
  const s = S.strom, atom = s?.art === 'atom', k = s ? min(1, s.t / s.dauer) : S.bad, n = !s ? 'Entwickler' : atom ? 'Zeitraffer' : 'Treffer'; let t = '';
  if (atom) { const h = 8 * k; t = `${Math.floor(h + 1e-6)}${E_}h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')}${E_}min`; } else if (s) t = Math.floor(s.getan / 100) * 100 >= 1000 ? `${Math.floor(s.getan / 1000)}${E_}${String(Math.floor(s.getan / 100) * 100 % 1000).padStart(3, '0')}` : String(Math.floor(s.getan / 100) * 100);
  if ($('lname').textContent !== n) $('lname').textContent = n; if ($('uhr').textContent !== t) $('uhr').textContent = t; $('balken').style.width = (k * 100).toFixed(1) + '%';
}
function platz() {                                                  // freie Fläche für das Bild, ohne Titel und Bedienfeld
  const w = innerWidth, h = innerHeight, quer = w > h, ti = $('titel'), fest = C.contains('idle') && getComputedStyle(ti).position === 'fixed', o = fest ? ti.getBoundingClientRect().bottom : quer && h <= 520 ? 6 : 58, r = ($('karte').hidden || blickAuf === 'platte' ? $('unten') : $('karte')).getBoundingClientRect();
  frei = quer ? { x: 0, y: o, w: max(180, r.left), h: h - o } : { x: 0, y: o, w, h: max(120, r.top - o) }; if (S) S.groesse(w, h, S.w ? S.frei : { ...frei }); lupe(); wach = 3;
}
function lupe() { const d = lupenmass(), s = $('lupe').style; s.width = s.height = d + 'px'; s.left = frei.x + (frei.w - d) / 2 + 'px'; s.top = frei.y + (frei.h - d) / 2 + 'px'; }
const lupenmass = () => max(100, round(min(frei.w - 52, frei.h - 44, 600)));
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; ziel(true); });

// ---------- Blick ----------
let blickAuf = 'start';
function ziel(sofort) {
  if (!S) return; const b = blickAuf, q = frei.w > frei.h * 1.25; S.wiegt = b === 'platte' ? 0 : 1;
  if (b === 'start' || b === 'magnet' && q) S.blick(V(-.3, .35, 0), 50, 9.5, 11, 12.9, sofort, 1.6);
  else if (b === 'magnet') S.blick(V(0, -.5, 0), 50, 9.5, 11, 11.6, sofort, 2.2);
  if (b === 'apparat') S.blick(V(-2.1, -.5, 0), q ? 60 : 44, 12, q ? 19 : 16.6, 13, sofort, 1.7);
  if (b === 'bad') S.blick(V(5.7, -1.1, 0), 40, 13, 14.5, 15.5, sofort, 2);
  if (b === 'platte') { const d = lupenmass(); S.blick(V(XP, 0, 0), 0, 0, FELD_CM * frei.w / d, FELD_CM * frei.h / d, sofort, 2.6); }      // im Kreis stehen genau 1,3 mm Platte
}
const schau = (w, sofort) => { blickAuf = w; if (w !== 'platte') { C.remove('lupe'); fahre('flach', 0, .5); } else { fahre('flach', 1, 1); spaeter(.75, () => blickAuf === 'platte' && C.add('lupe')); } S.heim = true; S.dreh.a = ((S.dreh.a + 180) % 360 + 360) % 360 - 180; platz(); ziel(sofort); wach = 3; };

// ---------- Fahrten: Werte der Szene weich verändern ----------
const fahrten = new Map(); const fahre = (n, nach, dauer = 1, warte = 0, gerade = false) => fahrten.set(n, { von: null, nach, dauer, t: -warte, gerade });
function fahrt(dt) { for (const [n, f] of fahrten) { f.t += dt; if (f.t < 0) continue; f.von ??= S[n]; const k = min(1, f.t / f.dauer); S[n] = f.von + (f.nach - f.von) * (f.gerade ? k : k * k * (3 - 2 * k)); if (k >= 1) fahrten.delete(n); } }
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Versuch ----------
function dreh(g, hand) { S.winkel = g * G; $('rw').value = round(g); $('grad').textContent = round(g) + '°'; $('rw').setAttribute('aria-valuetext', `${round(g)} Grad, ${g < 75 ? 'Nordpol oben' : g > 105 ? 'Südpol oben' : 'fast quer'}`); if (hand && dran) { dran = false; zeige(); } wach = 3; }
// Zurück: Vor jedem Schritt wird der Stand gemerkt. Das Gemessene (Treffer, Zählerstand, Platte) gehört dazu.
const weg = [], REIHE = ['apparat', 'ofen', 'zeigStart', 'licht', 'entw', 'feld']; let merke = null;
const stand = () => ({ stufe, art, dicht, zahl: { ...zahl }, schuesse: [...schuesse], satz: tipp || $('satz').textContent, blick: blickAuf, idle: C.contains('idle'), spur: C.contains('spur'), dran, winkel: S.winkel / G, feldAn: S.feldAn, unsichtbar: !!S.unsichtbar, d: S.platte.d.slice(), w: REIHE.map(n => fahrten.get(n)?.nach ?? S[n]) });
const schritt = () => { weg.push(stand()); if (weg.length > 30) weg.shift(); };
function stelle(z) {
  S.halt(); ton.stille(); plan = []; fahrten.clear(); S.bad = 0; fahre('becken', 0, .4); C.remove('hell'); ({ stufe, art, dicht, dran } = z); zahl = { ...z.zahl }; schuesse = [...z.schuesse]; S.feldAn = z.feldAn; S.unsichtbar = z.unsichtbar; S.platte.d.set(z.d); S.platte.neu = true; REIHE.forEach((n, i) => fahre(n, z.w[i], .7)); dreh(z.winkel); C.toggle('idle', z.idle); C.toggle('spur', z.spur); satz(z.satz); schau(z.blick); if (z.blick === 'platte') spaeter(1.1, () => blickAuf === 'platte' && C.add('hell')); zeige();
}
function zurueck() {
  const z = weg.pop(); if (!z) return; const j = stand(); if (z.stufe === 2 && j.art === 'atom') merke = !S.los && !S.strom && j.dicht === 'leer' ? j : null; if (z.idle) { z.stufe = j.stufe; z.schuesse = j.schuesse; } stelle(z);
}
function einer() {
  if (!bereit || laeuft()) return; ton.start(); if (dicht === 'unsichtbar') return entwickle(); if (stufe === 5 && dicht === 'fertig') { schritt(); stufe = 6; zeige(); return ergebnis(true); } if (stufe === 2) return vermuten(); if (dicht === 'fertig') platteNeu();
  if (C.contains('idle')) schritt(); C.remove('idle'); if (blickAuf === 'start') schau('magnet'); ton.wurf(); dran = false;
  if (art === 'stab') { satz(!S.feldAn ? 'Ohne Feld wirkt keine Kraft auf ihn.' : 'Der gelbe Pfeil zeigt die Kraft auf den Stabmagneten.'); S.einer('stab', l => { S.zeigStart = 0; fahre('zeigStart', 1, .5, .25); angekommen(l); }); } else { satz('Ein einzelnes Silberatom fliegt zur Platte.'); S.einer('atom', angekommen); } zeige();
}
function angekommen(l) {
  const neu = $('viele').hidden;
  const h = l.e.z - P.ZSTRAHL; rechneVor(); ton.ping(520 + 1500 * (h + .2), .35, .12);
  if (l.art === 'stab') {
    const c = cos(l.th), gleich = schuesse.length && abs(schuesse.at(-1) - c) < .12, wo = !S.feldAn ? 'Ohne Feld fliegt er geradeaus.' : c > .25 ? 'Die Schneide zieht den Nordpol stärker an als die Rinne den Südpol.' : c < -.25 ? 'Die Schneide stößt den Südpol stärker ab als die Rinne den Nordpol.' : 'Fast quer: Er landet in der Mitte.'; schuesse.push(c); if (stufe === 0 && schuesse.length >= 3 && max(...schuesse) - min(...schuesse) > .5) stufe = 1;
    dran = stufe === 0; satz(stufe === 1 ? 'Je nach Neigung landet er woanders. Und viele, zufällig gedreht?' : stufe === 0 && gleich ? 'Dieselbe Stelle wie eben. Dreh ihn jetzt anders!' : wo);
  } else {
    if (!S.feldAn) satz('Ohne Feld fliegt es geradeaus.'); else { zahl[h > 0 ? 'o' : 'u']++; const n = zahl.o + zahl.u; if (stufe === 3 && n >= 5 && zahl.o && zahl.u) stufe = 4; satz(stufe === 4 ? `${n} Atome: nur oben oder unten, keines in der Mitte. Bleibt das so?` : (h > 0 ? 'Oben.' : 'Unten.') + (stufe === 3 ? n < 2 ? ' Und das nächste?' : ' Noch eins!' : '')); }
  }
  zeige(); if (neu && !$('viele').hidden) auftritt($('viele'));      // der gelbe Knopf erscheint von selbst
}
function viele() {
  if (!bereit || laeuft()) return; ton.start(); schritt(); plan = []; platteNeu(true);
  if (art === 'stab') { satz('Tausende Stabmagnete, jeder zufällig gedreht.'); fahre('zeigStart', 0, .3); schau('magnet'); S.viel('stab', 50000, 7, () => { if (stufe < 2) stufe = 2; dicht = 'fertig'; hell(); fahre('entw', 1, 1.2, .9); satz(S.feldAn ? 'Ein verschmierter Fleck ohne Lücke, denn jede Neigung kommt vor.' : 'Ohne Feld: ein einziger Strich.'); zeige(); auftritt($('einer')); }); ton.rausch(7); }
  else { satz('Der Ofen ist offen. Atom um Atom setzt sich auf das Glas.'); S.unsichtbar = true; ton.rausch(9); schau('apparat'); S.viel('atom', 56000, 9, () => { dicht = 'unsichtbar'; if (stufe < 5) stufe = 5; hell(); satz('Das Silber ist zu dünn zum Sehen. Erst der Entwickler macht es schwarz.'); zeige(); auftritt($('einer')); }); fahre('entw', 0, .01); }
  zeige();
}
function hell() { schau('platte'); fahre('licht', 1, .9, .3); spaeter(1.1, () => blickAuf === 'platte' && C.add('hell')); }      // zur Platte fahren, Licht von hinten an
function entwickle() {                                                // Platte aus dem Halter ins Becken, dort wird das Silber schwarz, dann zurück unter das Mikroskop
  schritt(); dicht = 'warten'; satz('Die Platte kommt in den Entwickler. Er macht das Silber schwarz.'); schau('bad'); C.remove('hell'); fahre('becken', 1, .8); fahre('bad', 1, 5.4, .7, true); fahre('entw', 1, 1.6, 2.9); spaeter(2.5, () => ton.tropf()); zeige(); const ohne = !S.feldAn;
  spaeter(6.1, () => { schau('platte'); fahre('becken', 0, .6, .5); spaeter(1.1, () => { C.add('hell'); C.toggle('spur', !ohne); }); });
  spaeter(7.3, () => { dicht = 'fertig'; satz(ohne ? 'Ohne Feld: ein einziger Strich.' : 'Zwei Spuren, und in der Mitte nichts! Außen laufen sie zusammen.'); zeige(); auftritt($('einer')); });
}
function platteNeu(still) { S.platte.leer(); S.unsichtbar = false; S.setze(); dicht = 'leer'; zahl = { o: 0, m: 0, u: 0 }; C.remove('hell', 'spur'); fahre('licht', 0, .4); for (const n of ['entw', 'bad', 'becken']) { fahrten.delete(n); S[n] = 0; } if (art === 'stab') fahre('zeigStart', 1, .5, .2); if (!still) schau(art === 'stab' ? 'magnet' : 'apparat'); }
const frage = () => satz(art === 'stab' ? 'Dreh ihn und schick ihn los.' : 'Schick ein Atom los oder öffne den Ofen.');
function nimm(a, still) {
  if (a === art && !still) return; S.halt(); plan = []; art = a; dran = false; platteNeu(true); fahre('apparat', a === 'atom' ? 1 : 0, 1.5); fahre('ofen', a === 'atom' ? 1 : 0, 1.4, a === 'atom' ? .9 : 0); fahre('zeigStart', a === 'stab' ? 1 : 0, .5, a === 'stab' ? .9 : 0); schau(a === 'stab' ? 'magnet' : 'apparat'); if (!still) frage(); zeige();
}
function feld() { if (laeuft()) return; schritt(); S.feldAn = !S.feldAn; fahre('feld', S.feldAn ? 1 : 0, .6); platteNeu(); ton.ping(S.feldAn ? 240 : 160, .4, .14, 'triangle'); satz(S.feldAn ? 'Das Magnetfeld ist an.' : 'Das Magnetfeld ist aus.', 2.6); zeige(); }

// ---------- Tafeln ----------
let vorher = null, tippOrt = [0, 0];                                               // Der zweite Tipp eines Doppeltipps gilt nicht dem, was gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(html, beimZu) { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); if ($('unten').contains(document.activeElement)) vorher = document.activeElement; k.focus({ preventScroll: true }); seit = performance.now(); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = () => { zu(); beimZu?.(); }; platz(); ziel(); return k; }
function zu() { const war = $('karte').contains(document.activeElement); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); ziel(); if (war) (vorher?.getClientRects().length ? vorher : $('einer')).focus({ preventScroll: true }); }
const mm = (b, t, u) => `<figure><span><img src="${b}" alt="${t}"><i>0,2${E_}mm</i></span><figcaption>${u}</figcaption></figure>`;
const vorrat = a => bilder[a] ||= mikroskop(a, 300).toDataURL('image/png'), ARTEN = ['ohne', 'klassisch', 'silber'], muster = () => { ARTEN.forEach(vorrat); return bilder; };
const rechneVor = () => setTimeout(() => { const a = ARTEN.find(a => !bilder[a]); if (a && !laeuft()) vorrat(a); }, 500);      // je Landung ein Bild, damit die Frage später sofort da ist
const NAMEN = { ohne: 'ein Strich', klassisch: 'ein ver\u00adschmier\u00adter Fleck', silber: 'zwei Bögen mit Lücke' }, KURZ = { ohne: ['Strich', 'alle in der Mitte'], klassisch: ['Fleck', 'überall verteilt'], silber: ['Bögen', 'oben und unten, mit Lücke'] };
function vermuten() {
  const b = muster(), k = tafel(`<h2>Was glaubst du?</h2><p>Jetzt fliegen Silberatome aus einem heißen Ofen, auch sie zufällig gedreht. Was zeigt danach die Glasplatte? Tipp es an oder sieh gleich nach.</p><div class="bilder">${['ohne', 'klassisch', 'silber'].map(a => `<button data-w="${a}"><img src="${b[a]}" alt=""><b>${KURZ[a][0]}</b>${KURZ[a][1]}</button>`).join('')}</div><div class="reihe"><button class="her">‹ Zurück</button><button class="ohne">Gleich nachsehen</button></div>`), los = w => { wahl = w; zu(); schritt(); if (merke) { const m = merke; merke = null; return stelle(m); } stufe = 3; nimm('atom', true); satz('Im Ofen verdampft Silber. Schick zuerst ein einzelnes Atom los!'); };
  for (const x of k.querySelectorAll('[data-w]')) x.onclick = () => los(x.dataset.w); k.querySelector('.ohne').onclick = () => los(null); k.querySelector('.her').onclick = zu;
}
function ergebnis(frisch) {
  const b = muster(), v = wahl ? wahl === 'silber' ? 'Du hast richtig vermutet.' : `Deine Vermutung war: ${NAMEN[wahl]}.` : '';
  const k = tafel(`<h2>Zwei Spuren statt eines Flecks</h2><div class="zwei">${mm(b.klassisch, 'Ein verschmierter Fleck', 'Stabmagnete')}${mm(b.silber, 'Zwei Bögen mit einer Lücke dazwischen', 'Silberatome')}</div><p>${v} Stabmagnete landen in jeder Höhe, Silberatome nur oben oder unten, nichts dazwischen. Gibt es nur bestimmte Werte, nennt man das <b>Quantisierung</b>. Hier sieht man sie direkt.</p><div class="reihe"><button class="her">‹ Zurück</button><button class="gold">Was steckt dahinter?</button></div>`);
  k.querySelector('.gold').onclick = () => dahinter(frisch); k.querySelector('.her').onclick = () => { zu(); if (frisch) zurueck(); };
}
const WEG = `<svg class="weg" viewBox="0 0 340 130" role="img" aria-label="Silberatome fliegen durch den Magneten und landen entweder oben oder unten"><path d="M112 8h96l-10 30h-76z" fill="#1f8f4d"/><path d="M112 122h96v-24h-96z" fill="#c9302c"/><rect x="292" y="14" width="5" height="102" rx="2" fill="#a9dcd8"/><rect x="8" y="50" width="30" height="30" rx="6" fill="#aeb7c1"/><circle cx="36" cy="65" r="5" fill="#ff9a4a"/>${[1, 0, 0, 1, 0, 1].map((o, i) => `<circle r="5" cx="-20" cy="0" fill="#f5f3ee"><animateMotion dur="4.8s" begin="${(i * .8 - 4.8).toFixed(1)}s" repeatCount="indefinite" calcMode="linear" path="M58 65H132Q190 65 310 ${o ? 34 : 96}"/></circle>`).join('')}<ellipse cx="294" cy="35" rx="3.500" ry="8" fill="#111"/><ellipse cx="294" cy="95" rx="3.500" ry="8" fill="#111"/><text x="304" y="40">oben</text><text x="304" y="100">unten</text></svg>`;
function dahinter(frisch) {
  const k = tafel(`<h2>Was steckt dahinter?</h2>${WEG}<p>Jedes Silberatom trägt einen winzigen Magneten: den <b>Spin</b> seines äußersten Elektrons. Misst man ihn, gibt es nur zwei Ergebnisse, oben oder unten.</p><p>Das verstand man erst nach 1925. Stern und Gerlach hatten den Spin 1922 gesehen, ohne es zu wissen.</p><div class="reihe"><button class="her">‹ Zurück</button><button class="gold">Weiterprobieren</button><button class="b">Was ist belegt?</button></div>`);
  k.querySelector('.gold').onclick = zu; k.querySelector('.b').onclick = () => belegt(frisch); k.querySelector('.her').onclick = () => ergebnis(frisch);
}
function belegt(frisch) {
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li>Gerlach und Stern beschreiben den Versuch 1922 in der Zeitschrift für Physik: Ofen aus Schamotte, zwei Blenden aus Platin, 3,5${E_}cm lange Schneide, Glasplatte direkt dahinter, acht Stunden Belichtung. Danach musste die Platte entwickelt werden.</li><li>Die zwei Spuren entstanden in der Nacht vom 7. auf den 8.${E_}Februar 1922. Gerlach war allein in Frankfurt, Stern lehrte schon in Rostock.</li><li>Die Spuren liegen rund 0,2${E_}mm auseinander. Nur dicht unter der Schneide ist die Kraft groß, außen laufen sie zusammen.</li><li>Alle Plattenbilder sind gerechnet, keine Fotos von 1922. Längen und Abstände stammen aus der Arbeit. Angepasst sind der Abstand des Strahls von der Schneide (0,22${E_}mm, er steht dort nicht), etwas engere Blenden und das Tempo der Atome (625 bis 750${E_}m/s, im echten Strahl war es breiter verteilt).</li><li>Die runden Bilder sind maßstäblich. Beim Apparat ist alles quer zum Strahl stark vergrößert, die Höhe 1,6-mal so stark wie die Breite. Acht Stunden dauern neun Sekunden, und einzelne Treffer leuchten nur hier.</li><li>Eine Kompassnadel würde sich im Feld aufrichten. Ein Atom ist zugleich ein Kreisel, nach der klassischen Physik behält es seine Neigung. So sind die Stabmagnete hier gerechnet.</li><li>Gehäuse, Pumpen und Kühlung sind weggelassen. Zu sehen ist ein Nachbau mit heutigen Laborgeräten, den wir selbst entworfen haben. 1922 sah der Apparat ganz anders aus, nur Schneide und Rinne hatten diese Form.</li></ul><div class="reihe"><button class="her">‹ Zurück</button></div>`); k.querySelector('.her').onclick = () => dahinter(frisch);
}

// ---------- Schilder ----------
const F = $('schilder');
function schilder() {
  const f = S.frei, o = {}, at = art === 'atom', da = (n, p) => o[n] = S.punkt(ORT[p]); if (blickAuf === 'bad') { if (S.becken > .9) da('Entwickler', 'bad'); } else if ($('karte').hidden && blickAuf !== 'platte' && !S.strom && !S.los) { if (!at) { da('Schneide: Südpol', 'schneide'); da('Rinne: Nordpol', 'rinne'); if (C.contains('idle')) da('Stabmagnet', 'stab'); } if (!at || !(zahl.o + zahl.u)) da('Glasplatte', 'platte'); else { da('oben', 'oben'); da('unten', 'unten'); } if (at && S.apparat > .9) da('Ofen mit Silber', 'ofen'); }
  for (const e of F.children) e.hidden = !(e.textContent in o); const n = F.children.length; beschrifte(F, o, { l: innerHeight <= 520 && innerWidth > innerHeight ? 60 : 0, r: f.x + f.w, o: f.y + 14, u: f.y + f.h }); if (F.children.length > n) for (const e of F.children) { if (/^Sch/.test(e.textContent)) e.classList.add('s'); if (/^Ri/.test(e.textContent)) e.classList.add('n'); }
}

// ---------- Takt ----------
let alt = 0, takt = 0, rest = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (fahrten.size || plan.length || S?.rege || !S?.ruhig) wach = max(wach, .5); const still = wach < .2; if (S && (S.ofen > 0 || S.feld > 0) && $('karte').hidden) wach = max(wach, .1); wach -= dt; if (wach < 0 || !S) return; if (still && (takt ^= 1)) { rest = dt; return; } bewege(min(.05, dt + rest)); rest = 0; if (S.strom || dicht === 'warten') fortschritt(); S.male(); schilder(); }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); fahrt(dt); if (S.heim) { const k = exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k; S.platte.k = S.strom || dicht !== 'leer' ? .17 : .16; S.schritt(dt); if ((blickAuf !== 'platte' || !ptr.size) && (S.schub[0] || S.schub[1])) for (const i of [0, 1]) { S.schub[i] *= exp(-dt * 5); if (abs(S.schub[i]) < .002) S.schub[i] = 0; else wach = max(wach, .5); } S.kamera(dt); if (satzT > 0 && (satzT -= dt) <= 0) frage();
}

// ---------- Umschauen und Drehen mit Fingern oder Maus ----------
const ptr = new Map(); let pz = 0, greift = false, tippte = null; const cv = $('gl');
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; greift = false; tippte = null; if (ptr.size === 1 && bereit && art === 'stab' && !laeuft() && S.stab.visible && blickAuf !== 'platte') { const p = S.punkt(S.stab.position); greift = Math.hypot(p.x - e.clientX, p.y - e.clientY) < 46; if (greift) tippte = [e.clientX, e.clientY]; } });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; ptr.set(e.pointerId, n); wach = 3;
  if (tippte && Math.hypot(n[0] - tippte[0], n[1] - tippte[1]) > 8) tippte = null; if (blickAuf === 'platte') { const m = FELD_CM / lupenmass(), z = S.schub; if (ptr.size === 1) { z[0] = max(-1.4, min(1.4, z[0] + (n[0] - p[0]) * m)); z[1] = max(-.7, min(.7, z[1] + (n[1] - p[1]) * m)); } return; } if (greift) { if (tippte) return; const m = S.punkt(S.stab.position), w = Math.atan2(n[0] - m.x, m.y - n[1]) / G; if (Math.hypot(n[0] - m.x, n[1] - m.y) > 10) dreh(w >= 0 ? w : w > -90 ? 0 : 180, true); return; }
  if (ptr.size === 1) { S.dreh.a += (n[0] - p[0]) * .3; S.dreh.b = max(-40, min(70, S.dreh.b + (n[1] - p[1]) * .25)); S.heim = false; }
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.5, min(4, S.dreh.z * d / pz)); S.heim = false; } pz = d; }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; if (greift && tippte && n === 'pointerup') einer(); greift = false; tippte = null; });      // Antippen des Stabmagneten schickt ihn los
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S || blickAuf === 'platte') return; S.dreh.z = max(.5, min(4, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Knöpfe ----------
$('rw').oninput = e => { if (S) dreh(+e.target.value, true); }; $('einer').onclick = einer; $('viele').onclick = viele; $('feld').onclick = feld; $('neu').onclick = () => { if (!laeuft()) { schritt(); platteNeu(); frage(); zeige(); } }; $('erg').onclick = () => { if (!laeuft()) ergebnis(); };
for (const b of $('art').querySelectorAll('[data-a]')) b.onclick = () => { if (!laeuft() && art !== b.dataset.a) { schritt(); nimm(b.dataset.a); } }; $('her').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').querySelector('.zu').click(); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '400 17px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); S.feldAn = true; bereit = true; $('einer').disabled = false; dreh(60); zeige(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
$('gl').addEventListener('webglcontextlost', e => e.preventDefault()); $('gl').addEventListener('webglcontextrestored', () => { S.umgebung(); wach = 9; });
