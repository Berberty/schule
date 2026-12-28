// Ablauf: Lampe einschalten, in den Rubin schauen, ein Atom anregen, aus einem Lichtteilchen zwei machen, sieben Teilchen durch den ganzen Rubin schicken, Spiegel einsetzen, Lampe aufdrehen, bis der Strahl zum Mond schießt. Danach ist alles frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Bild, kurveSvg } from './bild.js';
import { Ton } from './ton.js';
import { Film } from './film.js';
import { Flug } from './mond.js';
import { auftritt } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, cos, sin, atan2, random } = Math, NB = '\u00a0', C = document.body.classList;
const ton = new Ton(), R = new P.Rubin(), E = new P.Einzel(), B = new P.Ziel(), bild = new Bild($('streifen').firstElementChild); let S;
R.gruen = []; let z = 'start', stufe = 0, sperre = 0, soll = 0, tipp = '', wenig = false, viel = false, vermutet = '', pumpt = 0, still = 0, letzte = null, offen = false, mehrfach = 0, weiter = '', geschoben = 0, veraltet = false, neuStellen = false, wunsch = false, bewegt = false, gemessen = null, bildnr = 0, film = null, flug = null;

// ---------- Anzeige: ein Satz, höchstens zwei Knöpfe, genau einer ist gelb ----------
function satz(t) { if (t !== tipp) { tipp = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); } }
function knopf(id, t, geht = true) { const k = $(id); C.toggle(id === 'los' ? 'm-los' : 'm-zwei', !!t); if (t) k.textContent = t; k.setAttribute('aria-disabled', !geht); platz(); }
const geht = id => $(id).getAttribute('aria-disabled') !== 'true';
function zeig({ streifen = '', regler = false, ruft = false }) { C.toggle('m-streifen', !!streifen); C.toggle('m-regler', regler); C.toggle('b-kurve', streifen === 'kurve'); C.toggle('b-balken', streifen === 'hinraus' && !bild.punkte.length); bild.art = streifen; bild.wach = true; rufe(ruft); platz(); }
function rufe(an) { $('reg').classList.toggle('ruft', an); $('schieb').hidden = !an || soll > .42; }
function gestellt() { $('lampe').style.setProperty('--s', `${(soll * 100).toFixed(1)}%`); $('reg').setAttribute('aria-valuetext', `Lampe ${round(soll * 100)} Prozent`); }
function stell(x) { soll = max(0, min(1, x)); $('reg').value = round(soll * 100); gestellt(); prozent(soll); }
function prozent(x) { $('lampe').style.setProperty('--p', `${(x * 100).toFixed(1)}%`); const t = `${round(x * 100)}${NB}%`, d = soll - x, n = d > .03 ? 'wird heller …' : d < -.03 ? 'wird dunkler …' : ''; if ($('u').textContent !== t) $('u').textContent = t; if ($('nach').textContent !== n) $('nach').textContent = n; }
const lupe = t => { $('zeitlupe').textContent = t; };
const sieh = t => $('gl').setAttribute('aria-label', t);

// ---------- Schritte ----------
function zustand(n) { z = n; geschoben = 0; veraltet = wunsch = false; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); mehrfach = 0; }
function start(fokus) {
  zustand('start'); C.remove('m-zwei'); R.leer(); R.spiegel = R.rot = false; R.lampe = 0; R.gruen = []; E.neu(); B.neu(); landen(); stell(0); wenig = viel = false; vermutet = ''; gemessen = null; weiter = ''; bild.punkte = []; bild.kurven = []; bild.n = 0; S?.blick('start'); S?.schliess(); lupe(''); knopf('zwei', ''); zeig({}); sieh('Ein weißes Gehäuse öffnet sich: Darin steckt ein rosa Rubin in einer Glaswendel, darüber steht der Mond');
  satz('Ein Rubin in einer Lampe. Schalte sie ein!'); knopf('los', 'Lampe einschalten'); if (fokus) $('los').focus({ preventScroll: true });
}
function glimmt() { zustand('glimmt'); ton.lampe(); R.lampe = .3; satz('Rotes Licht, aber in alle Richtungen.'); knopf('los', 'In den Rubin schauen'); }
function atom() { zustand('atom'); stufe = 0; R.leer(); R.lampe = 0; E.neu(); S?.blick('atom'); lupe('riesig vergrößert'); zeig({ streifen: 'stufen' }); knopf('zwei', ''); sieh('Ein einzelnes Atom im Rubin, riesig vergrößert'); satz('Ein Atom. Schick ihm grünes Lampenlicht!'); knopf('los', 'Grünes Licht schicken'); }
E.ereignis = e => {
  if (z !== 'atom') return;
  if (e === 'wartet') { if (stufe < 2) satz(stufe ? 'Wohin fliegt es diesmal?' : 'Jetzt wartet es: Es ist angeregt.'); else if (E.halten) { satz('Angeregt! Und jetzt kommt rotes Licht.'); knopf('los', 'Rotes Licht schicken'); } return; }
  bild.pfeil = { art: e === 'angeregt' ? 'gruen' : 'rot', hoch: e === 'schluck', t: 0 }; ton[e === 'selbst' ? 'rot' : e]();
  if (e === 'angeregt') satz(stufe ? 'Wieder voller Energie.' : 'Verschluckt! Das Atom ist voller Energie.');
  if (e === 'selbst') { if (++stufe < 2) { satz('Von selbst kommt ein rotes Lichtteilchen.'); knopf('los', 'Noch einmal'); } else { satz('Andere Richtung! Wohin, ist Zufall.'); knopf('los', 'Atom wieder anregen'); } }
  if (e === 'doppelt') { if (stufe < 4) { stufe = 3; satz('Zwei rote, genau im gleichen Takt!'); knopf('los', 'Noch einmal schicken'); } else { satz('Das Atom war angeregt: Aus eins mach zwei!'); knopf('zwei', 'Noch einmal'); } }
  if (e === 'schluck') { satz('Das Atom ruhte: Licht verschluckt.'); stufe = 4; knopf('los', 'Zum ganzen Rubin'); knopf('zwei', 'Noch einmal'); }
};
function kette() { zustand('kette'); R.leer(); R.spiegel = false; R.gruen = []; E.neu(); S?.blick('kette'); lupe('vergrößert, verlangsamt'); if (!(viel && wenig)) { bild.punkte = []; bild.mitHaelfte = wenig = viel = false; } zeig({ streifen: 'hinraus' }); stell(.12); pumpt = .9; sieh('56 Atome im Rubin, die angeregten leuchten golden'); knopf('zwei', ''); satz(viel && wenig ? 'Weiter geht es mit zwei Spiegeln.' : 'Golden heißt angeregt. Schick Licht hindurch!'); knopf('los', viel && wenig ? 'Spiegel einsetzen' : '7 Lichtteilchen schicken'); if (viel && wenig) { zeig({ streifen: 'hinraus', regler: true }); knopf('zwei', '7 schicken'); } }
function schicke() { if (R.lauf) return; if (pumpt > 0) { wunsch = true; return; } wunsch = false; geschoben = 0; R.stelle(round(P.angeregt(soll))); R.schicke(); letzte = { n: R.voll }; mehrfach = 0; ton.rot(); rufe(false); knopf('los', 'Unterwegs …', false); if (C.contains('m-zwei')) knopf('zwei', 'Noch einmal', false); }
function angekommen(raus) {
  const schon = viel && wenig;
  bild.punkte.push({ n: letzte.n, raus }); if (bild.punkte.length > 9) bild.punkte.shift(); ton.zahl(raus > P.HINEIN); veraltet = false; neuStellen = true; const n = letzte.n, H = P.ATOME / 2; if (raus < P.HINEIN) wenig = true; if (raus > P.HINEIN + 2) viel = true; pumpt = .55; const erst = !C.contains('m-regler');
  if (viel && wenig) { satz(n > H ? `${raus} statt 7! Über die Hälfte war angeregt.` : n === H ? '7 bleiben 7, bei genau der Hälfte.' : `${raus ? `Nur ${raus}` : 'Keines'} von 7: Zu wenige waren angeregt.`); knopf('los', 'Spiegel einsetzen'); if (!schon) auftritt($('los')); knopf('zwei', '7 schicken'); return; }
  knopf('los', '7 Lichtteilchen schicken'); const w = raus ? `Nur ${raus} von 7 ${raus > 1 ? 'kommen' : 'kommt'} oben an.` : 'Keines kommt oben an.';
  if (raus < P.HINEIN) satz(erst ? `${raus ? `Nur ${raus} von 7 ${raus > 1 ? 'kommen' : 'kommt'} an` : 'Keines kommt an'}. Dreh die Lampe auf!` : `${w} Mehr Lampe!`); else satz(viel ? `7 hinein, ${raus} heraus! Und bei schwacher Lampe?` : raus > P.HINEIN ? `${raus} statt 7, etwas mehr! Mehr Lampe!` : '7 bleiben 7. Mehr Lampe!');
  if (erst) zeig({ streifen: 'hinraus', regler: true }); rufe(true);
}
function spiegel() { zustand('spiegel'); R.leer(); R.gruen = []; R.spiegel = true; R.lampe = .33; R.stelle(P.ATOME / 2); R.N = P.ATOME / 2; stell(0); sieh('Über und unter dem Rubin sitzt jetzt je ein Spiegel. Rotes Licht pendelt zwischen ihnen, schräges fliegt seitlich hinaus.'); B.neu(); landen(); S?.blick('lauf'); zeig({}); knopf('zwei', ''); ton.spiegel(); satz('Nur gerades Licht pendelt zwischen den Spiegeln.'); knopf('los', 'Lampe aufdrehen'); }
function lauf() { zustand('lauf'); R.leer(); R.lampe = 0; bewegt = false; $('karte').hidden = true; tafel(); const alt = bild.kurven.filter(k => k.p.length > 20 && /^(mit Spiegeln|vorhin)$/.test(k.name)).slice(-1).map(k => ({ name: 'vorhin', p: k.p })); bild.kurven = [...alt, { name: 'mit Spiegeln', p: [[0, 0]] }]; zeig({ streifen: 'kurve', regler: true, ruft: true }); knopf('los', ''); knopf('zwei', ''); still = 0; satz('Schieb die Lampe hoch!'); $('reg').focus({ preventScroll: true }); }
function landen() { flug?.aus(); flug = null; $('schilder').hidden = false; }
function blitz() {                                                              // der Strahl ist kräftig genug: ein Lichtblitz fliegt zum Mond und zurück
  ton.knall(); sieh('Ein roter Lichtblitz fliegt von der Erde zum Mond, trifft dort einen Spiegel und kommt zurück.'); lupe(''); $('schilder').hidden = true; const erst = z === 'lauf'; if (erst) { zustand('mond'); rufe(false); zeig({}); knopf('los', ''); } satz('Nur eine Richtung: hinauf zum Mond!');
  flug = new Flug($('flug'), n => { if (n === 1) { satz('Ein Blitz fliegt los, in echter Zeit.'); ton.rot(); } if (n === 2) { satz('Treffer! Den Spiegel ließ Apollo 11 dort.'); ton.doppelt(); } if (n === 3) { satz('1969 ist das wirklich gelungen!'); ton.zahl(true); if (erst) { knopf('los', 'Wie entsteht der Strahl?'); auftritt($('los')); } else schalter(); } });
}
function frei() { film = null; $('karte').hidden = true; tafel(); zustand('frei'); knopf('los', ''); knopf('zwei', ''); zeig({ streifen: 'kurve', regler: true }); stell(0); R.leer(); R.lampe = 0; neuerBlitz(true); if (bild.kurven.at(-1)?.p.length > 20) bild.kurven = bild.kurven.slice(-1); else { bild.kurven = []; neueKurve(); } weiter = 'spiegel'; schalter(); sieh('Der Rubin zwischen den Spiegeln, darüber der Mond'); satz('Geht es auch ohne Spiegel? Nimm sie weg!'); $('spiegel').focus({ preventScroll: true }); }

// ---------- Frei: Spiegel, Lampenlicht, Blitz ----------
const NAME = () => (R.spiegel ? R.rot ? 'rote Lampe' : 'mit Spiegeln' : R.rot ? 'rot, ohne Spiegel' : 'ohne Spiegel');
function neueKurve() { const k = bild.kurven.at(-1); if (k && k.p.length < 4) bild.kurven.pop(); bild.kurven = bild.kurven.filter(k => k.name !== NAME()).slice(-2); if (bild.kurven.length) bild.kurven.at(-1).jetzt = null; bild.kurven.push({ name: NAME(), p: [[0, 0]] }); }
function schalter() { for (const [i, an] of [['spiegel', R.spiegel], ['rotlicht', R.rot]]) { $(i).setAttribute('aria-pressed', an); $(i).classList.toggle('gold', B.ganz && weiter === i); } $('blitz').classList.toggle('gold', !B.ganz); $('blitz').hidden = B.ganz || (flug && !flug.fertig); $('erklaer').hidden = !B.ganz; platz(); }
function neuerBlitz(leise) { if (!B.ganz) { landen(); if (!leise) { satz(soll > .42 ? 'Gleich kommt der nächste Blitz.' : 'Dreh die Lampe auf!'); } } B.neu(); schalter(); }
function schalte(was) { if (was === 'rot') weiter = ''; else if (weiter === 'spiegel') weiter = 'dann'; if (was === 'spiegel') { R.spiegel = !R.spiegel; ton.spiegel(); } else { R.rot = !R.rot; ton.lampe(); } R.leer(); R.lampe = 0; neuerBlitz(true); neueKurve(); schalter(); still = 0; const hell = soll > .3; satz(R.rot ? (was === 'rot' ? 'Jetzt leuchtet die Lampe rot. ' : R.spiegel ? 'Rote Lampe, mit Spiegeln. ' : 'Rote Lampe, ohne Spiegel. ') + (hell ? 'Schau auf den Balken!' : 'Dreh sie auf!').replace('sie', was === 'rot' ? 'sie' : 'die Lampe') : R.spiegel ? 'Weiße Lampe und Spiegel. ' + (hell ? 'Pass auf!' : 'Dreh die Lampe auf!') : 'Die Spiegel sind weg. ' + (hell ? 'Schau nach oben!' : 'Dreh die Lampe auf!')); rufe(soll < .05); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h, breit) { film = null; const K = $('karte'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.className = 'tafel' + (breit ? ' breit' : ''); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
function zu() { if ($('karte').querySelector('.echt')) return ergebnis(6); film = null; $('karte').hidden = true; tafel(); if (z === 'mond') frei(); else $(z === 'frei' ? 'erklaer' : 'los').focus({ preventScroll: true }); }
const KURVEN = { rampe: [[0, 0], [1, 44]], knick: [[0, 0], [.42, .6], [.5, 4], [1, 45]], bogen: [...Array(21)].map((_, i) => [i / 20, 45 * (1 - Math.exp(-i / 4.2))]) };
function vermuten() { karte(`<h2>Was glaubst du?</h2><p>Die Lampe wird heller. Wie wächst das Licht nach oben?</p><div class="bilder drei">${[['rampe', 'Rampe', 'gleich&shy;mäßig mehr'], ['knick', 'Knick', 'lange fast nichts, dann viel'], ['bogen', 'Bogen', 'schnell viel, dann kaum mehr']].map(([k, n, t]) => `<button data-t="${k}" aria-label="${n}: ${t.replace('&shy;', '')}">${kurveSvg(KURVEN[k])}<b>${n}</b></button>`).join('')}</div>`); }
// Die Erklärung ist ein kleiner Film mit je einer kurzen Zeile. Die Punkte darunter springen zu einer Szene.
function ergebnis(ab = 0) {
  gemessen ||= bild.kurven.at(-1)?.p.length > 3 ? bild.kurven.at(-1).p.map(q => [...q]) : KURVEN.knick; const n = { rampe: 'Vermutet: Rampe. Es kam ein Knick!', bogen: 'Vermutet: Bogen. Es kam ein Knick!', knick: 'Der Knick stimmt!' }[vermutet] || 'Es kam ein Knick!';
  const Z = [n, 'Die Lampe regt über die Hälfte an.', 'Ein rotes löst ein zweites aus.', 'Eins wird zwei, zwei wird vier.', 'Schräges Licht ist gleich draußen.', 'Alle im gleichen Takt: der Strahl!', 'Daher der Name.'];
  karte(`<h2>So entsteht der Strahl</h2><canvas id="film" role="img" aria-label="Film zur Erklärung. LASER heißt: Light Amplification by Stimulated Emission of Radiation, auf Deutsch Licht-Verstärkung durch ausgelöste Aussendung von Strahlung."></canvas><p id="zeile" role="status"></p><div id="punkte">${Z.map((t, i) => `<button data-s="${i}" aria-label="Szene ${i + 1}: ${t}"><i></i></button>`).join('')}</div><div class="reihe"><button class="gold" data-t="frei">${z === 'frei' ? 'Weiter ausprobieren' : 'Selbst ausprobieren'}</button><button data-t="echt">Was ist echt?</button></div>`, true);
  film = new Film($('film'), [KURVEN[vermutet], gemessen], i => { $('zeile').textContent = Z[i]; document.querySelectorAll('#punkte button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }, ab);
}
const TEXT = `<h2>Was ist echt?</h2><ul class="echt">
<li><b>Der erste Laser</b> lief am 16. Mai 1960 in Kalifornien. Theodore Maimans Gerät ist unser Vorbild. Es lag waagrecht, der Rubin war nur etwa 2 cm lang und seine Enden selbst waren die Spiegel.</li>
<li><b>Die Idee</b>, Licht durch Licht auszulösen, hatte Albert Einstein schon 1916. Wie man daraus einen Strahl macht, schrieben Arthur Schawlow und Charles Townes 1958 auf. Gordon Gould hatte 1957 Ähnliches notiert, auch das Wort Laser. Nach langem Streit bekam er 1977 ein Patent.</li>
<li><b>Zwei Bedingungen</b> hat der Rubin: Über die Hälfte der Atome ist angeregt, sonst schluckt er mehr Licht, als dazukommt. Und zwei Spiegel schicken es hin und her. Manche Laser brauchen weniger.</li>
<li><b>Zum Mond</b> schoss am 1. August 1969 ein viel stärkerer Rubinlaser durch ein großes Fernrohr in Kalifornien. Der Strahl war am Mond nur etwa 3 km breit, zurück kamen einzelne Lichtteilchen.</li>
<li><b>Vereinfacht:</b> 56 Atome statt Trillionen, ruhiges Licht statt vieler kurzer Blitze. Schiebetüren sind ausgedacht, alle Zahlen sind berechnet.</li>
<li><b>Vorsicht:</b> Schau nie in einen Laserstrahl!</li></ul>
<small>Quellen: Maiman, Nature 187 (1960) 493. Einstein, Verh. Dt. Phys. Ges. 18 (1916) 318 und Phys. Z. 18 (1917) 121. IEEE Milestones „First Working Laser, 1960“ und „Apollo 11 Lunar Laser Ranging Experiment, 1969“.</small><div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>`;
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const p = e.target.closest('[data-s]'); if (p) return film?.geh(+p.dataset.s); const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; const t = b.dataset.t; if (KURVEN[t]) { vermutet = t; lauf(); } else if (t === 'frei') z === 'frei' ? zu() : frei(); else if (t === 'echt') karte(TEXT, true); else if (t === 'zurueck') zu(); });

// ---------- Bedienung ----------
const frisch = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || !geht(id) || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
frisch('los', () => {
  if (z === 'start') return glimmt(); if (z === 'glimmt') return atom(); if (z === 'spiegel') return vermuten(); if (z === 'mond') return ergebnis();
  if (z === 'atom') { if (stufe >= 4) return kette(); if (stufe < 2) { E.halten = false; if (E.gruen()) { ton.gruen(); knopf('los', stufe ? 'Noch einmal' : 'Grünes Licht schicken', false); } } else if (stufe === 2 && !E.halten) { E.halten = true; if (E.gruen()) { ton.gruen(); knopf('los', 'Atom wieder anregen', false); } } else if (E.stufe === 1 || stufe > 2) rotSchicken(); return; }
  if (z === 'kette') return viel && wenig ? spiegel() : schicke();
});
function rotSchicken() { if (E.rot()) { ton.rot(); if (stufe < 4) knopf('los', stufe === 3 ? 'Noch einmal schicken' : 'Rotes Licht schicken', false); else knopf('zwei', 'Noch einmal', false); } }
// Ein Schritt zurück. Was schon gemessen ist, bleibt stehen.
function zurueck() {
  if (z === 'glimmt') return start(); if (z === 'atom') return glimmt2(); if (z === 'kette') return atomFertig(); if (z === 'spiegel') return kette(); if (z === 'lauf') return spiegel(); if (z === 'mond') { landen(); B.neu(); return lauf(); } if (z === 'frei') { landen(); B.neu(); lauf(); }
}
function glimmt2() { E.neu(); S?.blick('start'); lupe(''); zeig({}); knopf('zwei', ''); glimmt(); }
function atomFertig() { atom(); stufe = 4; satz('Schick noch einmal rotes Licht, oder weiter!'); knopf('los', 'Zum ganzen Rubin'); knopf('zwei', 'Rotes Licht'); }
for (const id of ['back', 'back2']) frisch(id, zurueck);
frisch('zwei', () => { if (z === 'atom') rotSchicken(); else if (z === 'kette') schicke(); });
frisch('spiegel', () => schalte('spiegel')); frisch('rotlicht', () => schalte('rot')); frisch('blitz', () => neuerBlitz()); frisch('erklaer', () => ergebnis(1)); frisch('neu', () => start(true));
$('reg').addEventListener('input', () => { soll = +$('reg').value / 100; gestellt(); if (z === 'kette') { prozent(soll); geschoben = .3; veraltet = true; if (bild.punkte.length) bild.mitHaelfte = true; } rufe(false); still = 0; ton.start(); });
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); });
{ const p = new Map(), g = $('gl'); g.addEventListener('pointerdown', e => { if (offen) return; if (S) { p.set(e.pointerId, { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }); g.setPointerCapture(e.pointerId); } }); g.addEventListener('pointermove', e => { const q = p.get(e.pointerId); if (q && p.size === 1) { S.dreh.a = max(-1.1, min(1.1, q.a - (e.clientX - q.x) * .006)); S.dreh.b = max(-.1, min(.55, q.b + (e.clientY - q.y) * .005)); } }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => p.delete(e.pointerId)); }

// ---------- Ablauf in der Zeit ----------
R.ereignis = (art, a) => {
  if (art === 'pumpe' && R.gruen.length < 40) { const l = Math.hypot(a.x, a.z), w = (l > .3 ? atan2(a.z, a.x) : random() * 2 * PI) + (random() - .5) * 1.2; R.gruen.push({ x0: 2.15 * cos(w), z0: 2.15 * sin(w), x: a.x, y: a.y, z: a.z, t: 0 }); }
  if (z === 'kette' && art === 'doppelt') ton.viele(++mehrfach);
};
addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
function lampeNach(dt, rauf) { const d = soll - R.lampe; R.lampe += max(-dt * .9, min(dt * rauf, d)); }
function bewege(dt) {
  film?.schritt(dt); if (!offen || z === 'mond') flug?.schritt(dt);
  for (const p of R.gruen) p.t += dt; R.gruen = R.gruen.filter(p => p.t < .32); const steht = offen && z !== 'mond';
  if (z === 'atom') E.schritt(dt);
  else if (z === 'kette') {
    for (const p of R.licht) if (p.ab) { p.y += dt * 2.6; if (p.y > 8) p.tot = true; } R.licht = R.licht.filter(p => !p.tot);
    const raus = R.laufe(dt); if (raus !== null) angekommen(raus); if (pumpt > 0) pumpt -= dt; if (!R.lauf && pumpt < .25) { const n = round(P.angeregt(soll)); if (neuStellen || n !== R.voll) R.stelle(n); neuStellen = false; if (geschoben > 0 && (geschoben -= dt) <= 0) satz(`${n > P.ATOME / 2 ? 'Mehr als die Hälfte ist angeregt.' : n === P.ATOME / 2 ? 'Genau die Hälfte ist angeregt.' : `Jetzt ${n === 1 ? 'ist' : 'sind'} ${n} von 56 angeregt.`} Schick wieder 7!`); } if (wunsch && pumpt <= 0) schicke(); R.N = R.voll; bild.n = R.voll;
  } else if (z === 'spiegel') { if (!S || S.sp > .96) R.wege(dt); }
  else if (!steht) {
    if (z !== 'glimmt' && z !== 'start') lampeNach(dt, z !== 'frei' && R.lampe > .3 ? .05 + .2 * max(0, R.lampe - .6) : .13);      // rund um den Umschlag langsamer, damit man es sieht und lesen kann
    R.schritt(dt); if (['lauf', 'mond', 'frei'].includes(z)) prozent(R.lampe); if (['lauf', 'mond', 'frei'].includes(z)) { bild.nimm(R.lampe, R.aus, abs(soll - R.lampe) < .002); bild.n = R.N; if (B.schritt(dt, R.aus)) { blitz(); if (z === 'frei') schalter(); } if (z === 'lauf') sage(dt); if (z === 'frei') sageFrei(dt); }
  }
  ton.strahl(offen ? 0 : z === 'lauf' || z === 'mond' || z === 'frei' ? max(0, R.aus - 3) / 30 : 0);
  if (S) { S.schritt(dt, { lampe: z === 'kette' ? .25 + soll * .75 : z === 'atom' ? .12 : R.lampe ? .3 + .7 * R.lampe : 0, rotlampe: R.rot, schein: z === 'atom' ? 0 : z === 'kette' || z === 'spiegel' ? R.voll / P.ATOME * .3 : R.N / 42, strahl: R.aus / 34, einzeln: z === 'atom', warm: B.ganz ? B.warm : 0, spiegel: R.spiegel }); S.wach = true; }
}
function sage(dt) {                                                             // ein Satz zu dem, was der Balken gerade zeigt
  const n = round(R.N), H = P.ATOME / 2, ruhe = still > 1.2; still = abs(soll - R.lampe) < .005 ? still + dt : 0; if (still > 2.5 && still - dt <= 2.5 && soll > .02) rufe(true);
  if (soll > .02) bewegt = true; if (R.lampe < .02) { if (bewegt && soll < .02) { bewegt = false; satz('Die Lampe ist aus. Schieb sie wieder hoch!'); rufe(true); } return; }
  S?.blick(R.aus > 6 || (S.nach === 'takt' && R.aus > 3) ? 'takt' : 'lauf');
  if (R.aus > 6) return satz(still > 6 ? 'Der Strahl ist noch schwach. Mehr Lampe!' : 'Alle im gleichen Takt: der Strahl!');
  if (n < H) return satz((n < H - 5 ? 'Licht in alle Richtungen.' : 'Fast die Hälfte ist angeregt.') + (ruhe ? ' Mehr Lampe!' : ''));
  if (n === H) return satz('Die Hälfte ist angeregt.' + (ruhe ? ' Noch mehr Lampe!' : ''));
  if (R.N < P.schwelle().anteil * P.ATOME) return satz(ruhe ? 'Mehr als die Hälfte. Noch mehr Lampe!' : 'Mehr als die Hälfte ist angeregt!');
  satz(ruhe ? 'Ganz knapp! Noch etwas mehr Lampe.' : 'Mehr als die Hälfte: Das Licht wächst!');
}
function sageFrei(dt) {
  still = abs(soll - R.lampe) < .005 && soll > .04 ? still + dt : 0; if (R.spiegel && !R.rot && B.ganz && R.aus > 6) return satz('Alle im gleichen Takt: der Strahl!');
  if (still <= 1.2 || still - dt > 1.2 || !B.ganz) return; if (soll < .7) return satz('Noch kein Strahl. Dreh die Lampe ' + (R.spiegel && !R.rot ? 'weiter auf!' : 'ganz auf!'));
  if (R.rot) satz('Kein Strahl: Über die Hälfte geht es nie.');
  else if (!R.spiegel) { satz('Kein Strahl!' + (weiter === 'dann' ? ' Und mit roter Lampe?' : '')); if (weiter === 'dann') { weiter = 'rotlicht'; schalter(); } }
}

// ---------- Größe, Schilder, Bildschleife ----------
function platz() {
  const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = z === 'start' && !quer ? $('titel').getBoundingClientRect().bottom + 14 : 48; bildmass();
  S?.groesse(W, H, quer ? { x: 0, y: H < 521 ? 8 : 46, w: u.left, h: H - (H < 521 ? 16 : 60) } : { x: 0, y: t, w: W, h: max(120, u.top - t - 4) });
}
function bildmass() { const s = $('streifen'), w = s.clientWidth, h = s.clientHeight; if (w) bild.groesse(w, h, min(2.5, devicePixelRatio || 1)); }
const alle = {};
function schild(id, t, x, y, an = true) { const s = alle[id] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); s.hidden = !an; if (!an) return; if (s.textContent !== t) s.textContent = t; const b = s.offsetWidth / 2 + 6, L = $('zeitlupe').getBoundingClientRect(), U = $('unten').getBoundingClientRect(), quer = U.left > innerWidth * .3, r = quer ? U.left : innerWidth; s.style.transform = `translate(${max(b, min(r - b, x))}px,${max(72, L.top < 100 ? L.bottom + s.offsetHeight / 2 + 3 : 0, min((quer ? innerHeight : U.top) - 16, y))}px) translate(-50%,-50%)`; }
function schilder() {
  const o = (x, y, zz = 0) => { const p = S.ort(x, y, zz); return [p.x, p.y]; }, da = S.fahrt > .85, a = z === 'start', k = z === 'kette' && da, sp = z === 'spiegel' && da && S.sp > .8;
  schild('lampe', 'Lampe', ...o(-2.6, .75, 1), a && S.tor > .8); schild('rubin', 'Rubin', ...o(2.75, 2.9, 1), a && S.tor > .8); schild('ziel', 'Mond', ...o(1.75, 8.5), a);
  schild('hin', 'hinein: 7', ...o(2.15, -.75), k); const n = R.lauf ? R.lauf.y > P.HOCH ? R.lauf.p.length : null : veraltet ? null : bild.punkte.at(-1)?.raus; schild('her', `heraus: ${n ?? ''}`, ...o(2.15, 5.95), k && n !== undefined && n !== null);
  const pa = z === 'atom' && E.paar; schild('takt', 'gleicher Takt', ...o(1.02, 2.8 + (pa ? pa.y : 0) + .314), !!pa && pa.k > .8);
  const L = R.lauf; schild('zug', 'gleicher Takt', ...o(-2.4, L ? L.y : 0), !!L && L.y > .2 && L.y < 5.4 && !offen); schild('wellen', 'gleicher Takt', ...o(1.9, 3.1), (z === 'lauf' || z === 'frei') && S.strahl > .16);
  schild('s1', 'Spiegel', ...o(2.6, -.36), sp); schild('s2', 'halb durchlässig', ...o(2.9, P.HOCH + .3), sp);
}
function vorlesen() { const p = bild.punkte.at(-1), t = bild.art === 'stufen' ? `Energie des Atoms: ${['es ruht', 'angeregt', 'ganz oben'][E.stufe]}` : `${round(bild.n)} von 56 Atomen angeregt` + (bild.art === 'hinraus' && p ? `, zuletzt 7 Lichtteilchen hinein und ${p.raus} heraus` : ''); if ($('streifen').ariaLabel !== t) $('streifen').setAttribute('aria-label', t); }
function zeichne() { film?.male(); if (flug && !offen) flug.male(S?.ziel || { x: 0, y: 0, w: innerWidth, h: $('unten').getBoundingClientRect().top }); if (S?.wach && (!flug || flug.t < .6)) { S.male(R, E); S.wach = false; schilder(); } if (bild.art) { bild.male(E); vorlesen(); } }
let alt = 0;
const spar = () => (offen ? 6 : z === 'start' ? 2 : 1);                         // Hinter einer Tafel und auf dem ruhigen Startbild genügt weniger
function frame(t) { requestAnimationFrame(frame); const dt = min(.1, max(0, (t - alt) / 1000)); alt = t; bewege(dt); if (++bildnr % spar() === 0) zeichne(); else film?.male(); }
addEventListener('resize', platz); if (window.ResizeObserver) new ResizeObserver(() => platz()).observe($('unten'));

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { S = new Szene($('gl')); } catch (e) { console.warn('ohne 3D', e); $('ohne3d').hidden = false; }
$('los').disabled = false; start(); platz(); document.fonts?.ready.then(platz); requestAnimationFrame(frame);
