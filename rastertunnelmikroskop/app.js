// Ablauf: Spitze annähern, Tunneln verstehen, Piezokristall dehnen, eine Zeile abtasten, ein ganzes Bild, ein Atom schieben, einen Ring bauen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as T from '../saturn-v/lib/three.module.min.js';
import { auftritt, wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import * as R from './rechnung.js';
import { Ton } from './ton.js';
import { Szene, M, FELD, N1, ZEILEN, XA, XE, RINGFELD, farbe, ring, vieleck } from './szene.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, floor, sqrt, pow, sin, PI } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => min(b, max(a, x)), komma = (x, n) => x.toFixed(n).replace('.', ','), V = (x, y, z) => new T.Vector3(x, y, z);
const nm = (x, n = 1) => komma(x, n) + NB + 'nm';
// Was die Szene zeigt. v: Regler 0 bis 1, p: Abschnitt innerhalb eines Schritts, t: Zeit darin. Längen in nm
const Z = { v: 0, p: 0, t: 0, d: 1.5, volt: 0, x: 0, z: 0, zeile: false, ax: 0, gap: .6, feld: 1, kipp: 0, rund: 0 };
const KA = {}, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, S, st = 0, uhr = 0, plan = [], bereit = true, seit = 0, geschafft = false, satzJetzt = '', modus = 0, blende = 0, blendeZu = 0, teil = 0, ringP = [], bauAn = -1;
const SCAN = 24, BAU = 24, EIN = '<span style="color:#9fc6ff">', VOLT = .2;
const viele = n => n < 1000 ? round(n) + '' : n < 1e6 ? (n < 1e5 ? komma(n / 1e3, 1) : round(n / 1e3)) + NB + 'Tausend' : n < 1e9 ? (n < 1e8 ? komma(n / 1e6, 1) : round(n / 1e6)) + NB + 'Millionen' : komma(n / 1e9, 1) + NB + 'Milliarden';
const dAn = v => 1.5 - .9 * v, dWelle = v => .9 - .3 * v;

// ---------- Die Schritte ----------
// bau: 3D-Gruppe oder leer. sicht: Kamera. flach: gezeichnetes Bild (1 Welle, 2 Aufnahme). ab: letzter Abschnitt. dauer: so lange läuft er
const SCHRITTE = [
  { bau: 'geraet', sicht: 'vorn', ein() { }, text: () => 'Ein Rastertunnelmikroskop. Es hat keine Linse: Eine feine Spitze tastet die Probe ab.', knopf: () => 'Ganz nah an die Spitze', wer: 'Das erste: Gerd Binnig und Heinrich Rohrer, IBM bei Zürich, 1981' },
  { bau: 'nah', sicht: 'nah', regler: ['Lücke', () => nm(dAn(Z.v)), 'Spitze senken'], ein() { }, ziel: v => v > .985,
    werte: () => [['Elektronen in jeder Sekunde', viele(R.jeSekunde(dAn(Z.v)))]],
    text: () => geschafft ? 'Milliarden Elektronen gehen hinüber, und doch berührt sich nichts. Hier bleibt die Spitze stehen.' : Z.v < .04 ? 'Jede Kugel ist ein Atom. Unten liegt Kupfer, ganz vorn an der Spitze sitzt ein einziges Atom. Senk sie ab!' : 'Die Lücke ist leer. Trotzdem kommen einzelne Elektronen hinüber. Noch näher!', knopf: () => geschafft && 'Wie kommen sie über die Lücke?' },
  { flach: 1, regler: ['Lücke', () => nm(dWelle(Z.v)), 'kleiner machen'], ein() { }, ziel: v => v > .985,
    werte: () => [['Strom', round(pow(10, Z.v * 3)) + '-fach']],
    text: () => geschafft ? 'Das ist der Tunneleffekt: Schon 0,1 Nanometer näher, und der Strom wird zehnmal so stark.' : Z.v < .04 ? 'Ein Elektron ist auch eine Welle. Am Ende der Spitze hört sie nicht schlagartig auf, sie klingt in der Lücke aus.' : 'Je kleiner die Lücke, desto mehr Welle kommt drüben an. So groß ist die Chance, dass ein Elektron dort landet.', knopf: () => geschafft && 'Wie hält man sie so genau?', wer: 'Teilchen sind Wellen: Louis de Broglie, 1924' },
  { bau: 'piezo', sicht: 'piezo', regler: ['Spannung', () => komma(VOLT * Z.v, 2) + NB + 'Volt', 'mehr'], ein() { }, ziel: v => v > .985,
    werte: () => [['Der Kristall wird länger um', nm(VOLT * Z.v * R.PIEZO, 2)]],
    text: () => geschafft ? 'Ein Nanometer, das sind nur vier Atome nebeneinander. So fein lässt sich die Spitze steuern.' : Z.v < .04 ? 'Die Spitze hängt an einem Piezokristall, geformt wie ein Rohr. Gib Spannung auf die goldenen Flächen!' : 'Der Kristall dehnt sich und senkt die Spitze. Hier siehst du es stark vergrößert.', knopf: () => geschafft && 'Jetzt abtasten' },
  { bau: 'tast', sicht: 'zeile', regler: ['Spitze', () => geschafft ? 'am Ziel' : 'unterwegs', 'nach rechts'], ein() { Z.zeile = true; }, ziel: v => v > .975,
    werte: () => [['Strom', 'bleibt gleich'], ['Höhe der Spitze', nm(max(0, S.hoehe(Z.x, S.zeileZ) - S.hoehe(XA, S.zeileZ)), 2)]],
    text: () => geschafft ? `Die gelbe Linie zeigt den Weg der Spitze: ein Buckel über dem ${EIN}Eisenatom</span>, dann die Stufe im Kupfer.` : Z.v < .04 ? `Fahr über das ${EIN}Eisenatom</span>! Die Elektronik hält den Strom gleich, also auch die Lücke.` : 'Kommt etwas Hohes, wächst der Strom. Sofort zieht die Elektronik die Spitze hoch.', knopf: () => geschafft && 'Zeile für Zeile', wer: 'Tastbild mit Spitze: Russell Young und Kollegen, USA, 1972' },
  { bau: 'tast', sicht: 'tast', flach: 2, halb: true, ab: 1, dauer: SCAN, lauf: 'Spitze in Zeile', ein() { Z.zeile = false; rasterOrt(); },
    text: () => !Z.p ? 'Eine Zeile ist noch kein Bild. Darum tastet die Spitze viele Zeilen nebeneinander ab.' : Z.t < 12 ? 'Die gelbe Linie zeigt die Zeile, in der die Spitze gerade fährt. Ihre Höhe wird gespeichert, Punkt für Punkt.' : Z.t < SCAN ? 'Ein Computer malt daraus das Bild: hohe Stellen hell, tiefe dunkel.' : 'Fertig! Die Farben sind erfunden, die Höhen hat die Spitze ertastet.', knopf: () => !Z.p ? 'Abtasten' : Z.t >= SCAN && 'Das Bild groß ansehen' },
  { bau: 'relief', sicht: 'oben', regler: ['Blick', () => Z.v < .1 ? 'von oben' : Z.v > .9 ? 'schräg' : 'kippt', 'kippen'], ein() { Z.feld = 1; }, ziel: v => v > .95,
    text: () => geschafft ? 'Jeder kleine Hügel ist ein Kupferatom. Rechts liegt eine Stufe, und an einer Stelle fehlt ein Atom.' : Z.v < .04 ? 'Das sind einzelne Atome! Kippe das Bild und sieh es als Landschaft.' : 'Die großen Buckel sind Eisenatome auf dem Kupfer.', knopf: () => geschafft && 'Kann man ein Atom verschieben?', wer: 'Atome in der obersten Lage von Silizium: Binnig, Rohrer, Gerber und Weibel, 1983' },
  { bau: 'zieh', sicht: 'zieh', ab: 1, regler: ['Spitze', () => 'zieht', 'nach rechts ziehen'], ein() { }, ziel: v => v > .985,
    text: () => geschafft ? 'Geschafft, die Reihe ist voll! Die Spitze geht wieder hoch, und das Atom bleibt liegen.' : !Z.p ? `Ja! In der Reihe fehlt ein ${EIN}Eisenatom</span>. Links liegt eins. Geht die Spitze tiefer, zieht sie es an.` : Z.v < .04 ? 'Jetzt hält die Spitze das Atom fest, ohne es zu berühren. Zieh es in die Lücke!' : 'Es springt von Mulde zu Mulde, immer der Spitze nach.', knopf: () => geschafft ? 'Und mit ganz vielen?' : !Z.p && 'Spitze tiefer', wer: 'Atome gezielt verschoben: Don Eigler und Erhard Schweizer, IBM, 1990' },
  { bau: 'relief', sicht: 'schraeg', ab: 1, dauer: BAU, lauf: 'Eisenatome', ein() { Z.feld = 2; },
    text: () => !Z.p ? 'Forscher haben so 48 Eisenatome zu einem Ring gezogen, bei 269 Grad unter null. Bau ihn nach!' : Z.t < 9 ? 'Atom für Atom, hier im Zeitraffer. Nach jedem Atom siehst du ein neues Bild.' : Z.t < BAU ? 'Im Ring tauchen Wellen auf. Das sind keine Atome!' : 'Es sind Elektronen: Der Ring wirft ihre Wellen zurück, wie ein Beckenrand das Wasser.', knopf: () => !Z.p ? 'Ring bauen' : Z.t >= BAU && 'Zum Schluss', wer: 'Ring aus 48 Atomen: Crommie, Lutz und Eigler, IBM, 1993' },
  { freiTeil: true, bau: 'relief', sicht: 'schraeg', ein() { Z.feld = 2; }, text: () => 'Zieh ein Atom mit dem Finger weg: Die Wellen ändern sich sofort. Daneben drehst du das Bild.', knopf: () => 'Zum Abschluss' },
];
const FREI = SCHRITTE.length - 1, LETZT = FREI - 1, s = () => SCHRITTE[st];
const ENDE = { 1: 1, 2: 1, 3: 1, 4: 1, 6: 1, 7: 1 };
const FORM = [() => ring(), () => vieleck(4, 48, 8.9, PI / 4), () => vieleck(3, 42, 8.6, PI / 2)];
const mitRegler = () => !!s().regler && (!s().ab || Z.p > 0) && !(st === 7 && geschafft);

// ---------- Anzeige ----------
function satz(t) { if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } }
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
const setze2 = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function zeige() {
  const q = s(), k = bereit && q.knopf(); document.body.classList.toggle('idle', st === 0); document.body.classList.toggle('ruhig', !!q.regler || !!q.lauf); $('zurueck').hidden = st === 0; $('eins').hidden = false; $('eins').style.visibility = k ? 'visible' : 'hidden'; if (k) setze('eins', k);
  satz(q.text()); wer(q.wer || ''); $('regler').hidden = !mitRegler(); $('art').hidden = !q.freiTeil; $('werte').hidden = !q.werte; $('lauf').hidden = !q.lauf || !Z.p; werte(); weit($('unten'), q.freiTeil ? null : (st + (q.ab ? Z.p * .5 : 0)) / LETZT); for (const b of $('art').children) b.setAttribute('aria-pressed', +b.dataset.a === modus); platz();
}
function werte() {
  const q = s(); if (q.regler) { setze('rl', q.regler[0]); setze('wert', q.regler[1]()); }
  if (q.werte) { const w = q.werte(); $('werte').classList.toggle('eins', w.length < 2); $('n2').parentNode.hidden = w.length < 2; w.forEach(([n, w], i) => { setze('n' + (i + 1), n); setze('w' + (i + 1), w); }); }
  if (q.lauf) { const a = klemm(Z.t / q.dauer); setze2($('lauf').children[0], q.lauf); setze2($('lauf').children[1], st === 8 ? S.P.length + ' von 48' : min(ZEILEN, Z.reihe + 1) + ' von ' + ZEILEN); $('lauf').querySelector('i').style.width = a * 100 + '%'; }
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? (s().flach === 1 ? 104 : 66) : 0, o = st === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 60; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 8;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function ruf(wort) { $('schieb').hidden = !wort; $('rw').classList.toggle('ruft', !!wort); if (wort) $('schieb').firstChild.textContent = wort; }

// ---------- von Schritt zu Schritt ----------
function richte(n, zurueck) {                                                   // stellt einen Schritt vollständig her, rückwärts seinen Endzustand
  st = n; const q = s(); Z.p = zurueck ? q.ab || 0 : 0; Z.t = zurueck ? 99 : 0; geschafft = zurueck && !!q.ziel; Z.v = geschafft ? ENDE[n] : 0; $('rw').value = Z.v; ruf(q.regler && !geschafft ? q.regler[2] : ''); reglerWirkt(); q.ein(); if (n === 8) { bauAn = -1; stelleRing(Z.p ? 48 : 0); } if (n === FREI) S.stelle(FORM[modus]()); if (q.bau) S.zeig(q.bau); S.sofort(); S.dreh.a = S.dreh.b = 0; Z.rund = 0; teil = 0;
}
function geh(n, zurueck) {
  if (!bereit) return; bereit = false; const b = SCHRITTE[n]; seit = performance.now(); ton.ping(zurueck ? 480 : 260, .9, .05, 'sine', zurueck ? .5 : 2);
  blendeZu = 1; spaeter(.34, () => { richte(n, zurueck); if (b.bau) S.fahr(b.sicht, 0); zeige(); platz(); Object.assign(F, frei); blendeZu = 0; }); spaeter(.7, () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); });
}
function los() {
  const q = s(); if (!bereit || !q.knopf()) return; ton.start(); if (q.freiTeil) return abschluss(); if (q.ab && Z.p < q.ab) { Z.p++; Z.t = 0; seit = performance.now(); if (st === 7) { ton.ping(420, .5, .05, 'sine', .6); reglerWirkt(); } return zeige(); }
  if (st >= LETZT) return abschluss(); geh(st + 1);
}
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (!st || !bereit) return; const q = s(); if (q.freiTeil) return abschluss(); if (q.ab && Z.p) { richte(st); return zeige(); } geh(st - 1, true); }
function reglerWirkt() { const v = Z.v; Z.d = dAn(st === 1 ? v : 0); Z.volt = st === 3 ? v : 0; if (st === 4) Z.x = XA + (XE - XA) * v; if (st === 6) Z.kipp = v; if (st === 7) { Z.ax = S.zx0 + (S.zx1 - S.zx0) * v; Z.gap = geschafft || !Z.p ? .6 : .22; } if (st >= 8) Z.kipp = 1; }
function schiebe() {
  const q = s(); if (st === 7 && geschafft) return; ton.start(); ruf(''); Z.v = +$('rw').value; if (q.ziel(Z.v) && !geschafft) { Z.v = st === 7 ? 1 : Z.v; } reglerWirkt(); if (st === 7) { const k = round(Z.v * 9); if (k !== teil) { teil = k; ton.ping(700, .05, .05, 'square', .7); } }
  if (!geschafft && bereit && q.ziel(Z.v)) { geschafft = true; reglerWirkt(); ton.gut(); zeige(); auftritt($('eins')); } else { satz(q.text()); werte(); }
}
function stelleRing(n) { if (n === bauAn) return; bauAn = n; ringP.length || (ringP = ring()); S.stelle(ringP.slice(0, n)); }
function rasterOrt() {                                                          // eine Zeile nach rechts, die nächste zurück
  const e = Z.p && Z.t >= SCAN, u = Z.p ? min(ZEILEN - .0001, Z.t / SCAN * ZEILEN) : 0, k = floor(u), f = klemm((u - k) / .88), vor = k % 2 ? 1 - f : f; Z.reihe = k; Z.anteil = e ? 1 : f; Z.q = vor; Z.x = (vor - .5) * FELD; const w = klemm((u - k - .88) / .12); Z.z = ((k + .5 + (k < ZEILEN - 1 ? w : 0)) / ZEILEN - .5) * FELD; Z.spur = !Z.p ? 0 : e ? 2 : 1;
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
const SCHLUSS = { frage: 'Wie sieht man ein einzelnes Atom?', antwort: 'Man ertastet es, ohne es zu berühren.', punkte: [['<path d="M12 4h24l-9 20h-6z"/><path d="M6 42h36"/><path d="M24 27v11" stroke="#ffc52e" stroke-dasharray="3 3"/>', 'Elektronen überwinden eine winzige Lücke: Sie tunneln.'], ['<path d="M5 34q7 0 10-12t9-12 9 12 10 12" stroke="#ffc52e"/><path d="M5 43h38"/>', 'Die Spitze hält den Strom gleich und fährt so jede Höhe nach.'], ['<circle cx="24" cy="24" r="17" stroke-dasharray="4 5"/><circle cx="24" cy="24" r="9" stroke="#ffc52e"/><circle cx="24" cy="24" r="2"/>', 'Mit der Spitze kann man Atome sogar verschieben.']], mehr: [['frei', 'Selbst Atome verschieben'], ['namen', 'Wer hat es erfunden?'], ['belegt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(st === FREI ? () => geh(LETZT, true) : null), fertig: heim, frei: () => raus(() => { modus = 0; if (st === FREI) return zeige(); geh(FREI); }), namen, belegt }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
function namen() { tafel('Wer hat es erfunden?', liste([['1924', 'Louis de Broglie', 'vermutet, dass auch Teilchen wie Elektronen Wellen sind.'], ['1972', 'Russell Young, John Ward und Fredric Scire', 'tasten in den USA Oberflächen mit einer Metallspitze ab. Einzelne Atome zeigt ihr Gerät noch nicht.'], ['1981', 'Gerd Binnig und Heinrich Rohrer', 'weisen bei IBM in Rüschlikon bei Zürich nach, dass der Strom durch die leere Lücke so stark vom Abstand abhängt. Christoph Gerber und Edmund Weibel bauen mit.'], ['1983', 'dieselben vier', 'zeigen das Muster der Atome auf Silizium. Damit wird das Gerät weithin bekannt.'], ['1986', 'Nobelpreis', 'für Binnig und Rohrer, zusammen mit Ernst Ruska, dem Erfinder des Elektronenmikroskops.'], ['1990', 'Don Eigler und Erhard Schweizer', 'schreiben bei IBM in Kalifornien mit 35 Xenonatomen den Namen ihrer Firma.'], ['1993', 'Michael Crommie, Christopher Lutz und Don Eigler', 'ziehen 48 Eisenatome auf Kupfer zu einem Ring und machen Elektronenwellen sichtbar.']])); }
function belegt() { tafel('Was ist belegt?', `<ul><li><b>Alle Bilder sind selbst gezeichnet und gerechnet</b>, keine echten Aufnahmen. 1 Nanometer ist ein Millionstel Millimeter. Kupferatome liegen 0,256 Nanometer auseinander.</li><li>Atome sind keine festen Kugeln. Die Kugeln zeigen nur, wo sie sitzen. Farben haben einzelne Atome nicht.</li><li>Strom: Je 0,1 Nanometer ändert er sich rund zehnfach. Mit 1 Nanoampere bei 0,6 Nanometern gerechnet, das sind gut 6 Milliarden Elektronen in der Sekunde. Übliche Abstände sind 0,4 bis 1 Nanometer.</li><li>Auf dem Weg durch die Lücke ist ein Elektron kein fliegendes Kügelchen. Die Punkte zeigen nur, wie viele hinüberkommen. Im Wellenbild klingt die Welle in Wirklichkeit noch viel schneller ab.</li><li>Piezokristall: Genau genommen ist das Rohr eine Keramik aus vielen winzigen Kristallen. Rund 5 Nanometer je Volt sind ein üblicher Wert. Die Dehnung ist hier stark übertrieben.</li><li>Federn und Kupferplatten halten Erschütterungen fern. Das Gerät ist ein eigener Entwurf nach üblicher Bauart. Das erste Gerät sah anders aus.</li><li>Echte Aufnahmen dauern meist länger und haben mehr Zeilen. Auf Kupfer sind die Atomhügel viel flacher als hier im Bild, wir haben sie überhöht.</li><li>Genau genommen misst die Spitze nicht die Höhe der Atome, sondern wo Elektronen sind. Darum sieht man im Ring auch die Wellen.</li><li>Ring: 48 Eisenatome, Radius 7,13 Nanometer, 4 Grad über dem absoluten Nullpunkt (Science 262, 1993, Seite 218). Die Wellen sind für genau diese Atome gerechnet, mit 2,95 Nanometern Wellenlänge. Ihre Höhe ist übertrieben.</li></ul>`); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += Math.sign(blendeZu - blende) * min(abs(blendeZu - blende), dt * 3.4); $('schwarz').style.opacity = blende;
  const q = s(); if (q.lauf && Z.p && bereit) { const vor = Z.t < q.dauer; Z.t += dt; if (vor && Z.t >= q.dauer) { ton.gut(); zeige(); auftritt($('eins')); } satz(q.text()); werte(); }
  if (st === 5) { rasterOrt(); const n = Z.reihe; if (Z.p && Z.t < SCAN && n !== teil) { teil = n; ton.ping(900, .04, .016, 'sine', 1.2); } }
  if (st === 8 && Z.p) { const n = min(48, floor(klemm(Z.t / (BAU - 3)) * 48)); if (n !== bauAn) { stelleRing(n); ton.ping(520 + n * 8, .06, .04, 'sine', 1.3); } }
  if (Z.neu) { Z.neu = false; S.stelle(S.P); }
  S.groesse(innerWidth, innerHeight); S.stell(Z, dt);
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n.replace(/#.*/, '') }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = o ? 'visible' : 'hidden'; l.style.visibility = o && !o.ohne ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 6, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)); let y = max(F.y + h, min(F.y + F.h - h, o.ty)); for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 8 && abs(q.y - y) < q.h + h) y = q.y + (y >= q.y ? 1 : -1) * (q.h + h + 1); da.push({ x, y, b, h }); const dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function orte() {
  const o = {}, w = F.w * .22, g = KA.r, d3 = (n, x, y, z, dx, dy, ohne) => { const p = S.auf3D(V(x, y, z)); o[n] = { ...p, tx: p.x + dx, ty: p.y + dy, ohne }; }, a3 = (n, x, y, z, ...r) => d3(n, x * M, y * M, z * M, ...r), fest = (n, x, y) => { o[n] = { x, y, tx: x, ty: y, ohne: 1 }; };
  if (st === 0) { d3('Federn', -1.52, 2.2, -.88, -w * .9, -10); d3('Piezokristall', .2, -.35, .28, w * 1.7, -26); d3('Spitze', 0, -1.66, 0, -w * 1.5, 0); d3('Probe', .45, -2.03, .4, w * 1.6, 8); }
  else if (st === 1) { const y = S.nsp.position.y; a3('Spitze aus Wolfram', -.5, y + 1.1, .3, -w * .9, -10); a3('letztes Atom', -.1, y, .1, -w * 1.1, 8); a3('Kupfer', .9, .05, 1.1, 20, 40); if (geschafft) a3('Elektronen', .08, .4, .1, w * 1.1, -6); }
  else if (st === 2 && g) { fest('Spitze#2', KA.sp / 2 + g.x, g.y + 20); fest('Lücke', g.x + (KA.sp + KA.cu) / 2, g.y + 44); fest('Kupfer#2', g.x + (KA.cu + g.w) / 2, g.y + 20); }
  else if (st === 3) { d3('Piezokristall#2', .3, 1.1, .55, w * 1.3, -30); d3('Spitze#3', 0, S.pz.unten.position.y - 1.3, .05, -w * 1.2, -10); d3('Kupfer#3', .9, -2.65, 1, w * .6, 30); if (Z.volt > .3) d3('hier war sie vorher', .6, -1.83, 0, w, -22); }
  else if (st === 4) { const p = S.tsp.position; a3('Spitze#4', p.x + .2, p.y + .8, .2, w * (p.x > 0 ? -1.3 : 1.1), -14); a3('Eisenatom', S.atomX, .22, S.zeileZ + .12, -16, 62); a3('Stufe', .78, .15, 2.3, 10, 34); }
  else if (st === 5) { if (g) fest('Bild', g.x + g.w / 2, g.y - 12); const p = S.tsp.position; a3('Spitze#5', p.x, p.y + .9, p.z, p.x > 0 ? -w : w, -10); }
  else if (st === 6) { const q = (x, z, h) => [x / FELD * 6, h, z / FELD * 6]; if (geschafft) { d3('Eisenatom#2', ...q(S.atomX, S.zeileZ, .55), -20, -50); d3('Stufe#2', ...q(.85, 1.7, .2), 10, 44); d3('hier fehlt ein Atom', ...q(.13, .82, .05), -w * .8, 70); } }
  else if (st === 7) { const p = S.tsp && S.zsp.position; a3('Spitze#6', p.x + .15, p.y + .8, .2, p.x > 0 ? -w * 1.3 : w * 1.3, -10); if (!geschafft) a3('Lücke in der Reihe', S.zx1, .2, S.zz, -8, 84); const a = S.zatom.position; if (Z.v < .5) a3('Eisenatom#3', a.x, a.y, a.z + .1, -6, 60); }
  else if (st === 8 && Z.p && Z.t >= BAU) { d3('Eisenatom#4', 0, .5, -7.13 / RINGFELD * 6, w, -24); d3('Elektronenwelle', 0, .12, 0, -w * .6, -70); }
  return o;
}
// ---------- gezeichnete Bilder: Welle in der Lücke, Aufnahme ----------
const bi = $('bild'), cx = bi.getContext('2d'); let fertig1 = null;
function bilder() {
  const q = s(); bi.hidden = !q.flach; KA.drei = F; if (!q.flach) { KA.r = null; return; } const hoch = F.h > F.w * .9; let g;
  if (q.halb) { if (hoch) { const a = min(F.h * .48, F.w - 16); g = { x: F.x + (F.w - a) / 2, y: F.y + F.h - a, w: a, h: a }; KA.drei = { x: F.x, y: F.y, w: F.w, h: F.h - a - 26 }; } else { const a = min(F.w * .47 - 8, F.h - 30, 620); g = { x: F.x + F.w - a - 8, y: F.y + (F.h - a) / 2 + 8, w: a, h: a }; KA.drei = { x: F.x, y: F.y, w: F.w - a - 16, h: F.h }; } }
  else { const h = min(F.h, F.w * .95); g = { x: F.x + 8, y: F.y + (F.h - h) / 2, w: F.w - 16, h }; } KA.r = g; const D = min(2, devicePixelRatio || 1), W = round(g.w * D), H = round(g.h * D); if (bi.width !== W || bi.height !== H) { bi.width = W; bi.height = H; } bi.style.cssText = `left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px`; cx.setTransform(D, 0, 0, D, 0, 0); q.flach === 1 ? welle(g.w, g.h) : aufnahme(g.w, g.h);
}
function welle(w, h) {
  KA.dw = (KA.dw ?? dWelle(Z.v)) + (dWelle(Z.v) - (KA.dw ?? dWelle(Z.v))) * .3; const e = w / 2.5, d = KA.dw * e, cu = w * .66, sp = cu - d, y0 = h * .55, r = .137 * e, r2 = .128 * e; KA.sp = sp; KA.cu = cu; cx.fillStyle = '#070b1c'; cx.fillRect(0, 0, w, h);
  const kugel = (x, y, r, a, b) => { const v = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); v.addColorStop(0, a); v.addColorStop(1, b); cx.fillStyle = v; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); };
  for (let k = 0; sp - r - k * 1.63 * r > -r * 2; k++) { const n = k + 1, x = sp - r - k * 1.63 * r; for (let i = 0; i < n; i++) { const y = y0 + (i - k / 2) * 2 * r; if (y > -r && y < h + r) kugel(x, y, r, '#8d9bb1', '#2b3444'); } }
  for (let k = 0; cu + r2 + k * 1.73 * r2 < w + r2; k++) for (let i = -30; i < 30; i++) { const y = y0 + (i + (k & 1) * .5) * 2 * r2; if (y > -r2 && y < h + r2) kugel(cu + r2 + k * 1.73 * r2, y, r2, '#b8683b', '#49240f'); }
  const K = 2 * PI / (.42 * e), A = min(h * .24, 90), huelle = x => x < sp ? 1 : x < cu ? exp(-(x - sp) / e * 3.1) : exp(-(cu - sp) / e * 3.1), ph = uhr * 3.4;
  cx.beginPath(); for (let x = 0; x <= w; x += 2) cx.lineTo(x, y0 - A * huelle(x)); for (let x = w; x >= 0; x -= 2) cx.lineTo(x, y0 + A * huelle(x)); cx.closePath(); cx.fillStyle = 'rgba(98,196,255,.2)'; cx.fill();
  cx.beginPath(); for (let x = 0; x <= w; x += 1.5) { const u = x < sp ? x : x < cu ? sp : sp + x - cu; cx.lineTo(x, y0 - A * huelle(x) * sin(K * (u - sp) - ph)); } cx.lineWidth = 3.5; cx.lineJoin = 'round'; cx.strokeStyle = '#9fdcff'; cx.shadowColor = '#3aa7ff'; cx.shadowBlur = 12; cx.stroke(); cx.shadowBlur = 0;
  cx.strokeStyle = '#ffffff80'; cx.lineWidth = 1.5; cx.setLineDash([5, 5]); for (const x of [sp, cu]) { cx.beginPath(); cx.moveTo(x, 58); cx.lineTo(x, h - 12); cx.stroke(); } cx.setLineDash([]);
}
function aufnahme(w, h) {
  if (!fertig1) { fertig1 = document.createElement('canvas'); fertig1.width = fertig1.height = N1; const c = fertig1.getContext('2d'), d = c.createImageData(N1, N1), f = S.feld1; for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const k = j * N1 + i, l = i && i < N1 - 1 ? (f[k + 1] - f[k - 1]) * 9 : 0, c = farbe(f[k]); for (let b = 0; b < 3; b++) d.data[k * 4 + b] = c[b] * (1 + l); d.data[k * 4 + 3] = 255; } c.putImageData(d, 0, 0); }
  cx.fillStyle = '#070b1c'; cx.fillRect(0, 0, w, h); if (!Z.p) return; cx.imageSmoothingQuality = 'high'; const b = N1 / ZEILEN, H = h / ZEILEN, k = Z.reihe, y = k * H; if (Z.t >= SCAN) { cx.drawImage(fertig1, 0, 0, w, h); return; }
  if (k) cx.drawImage(fertig1, 0, 0, N1, k * b, 0, 0, w, y); const l = k % 2 ? 1 - Z.anteil : 0, br = max(.005, Z.anteil); cx.fillStyle = '#2a3460'; cx.fillRect(0, y, w, H); cx.drawImage(fertig1, l * N1, k * b, br * N1, b, l * w, y, br * w, H);
  cx.strokeStyle = '#ffd84a'; cx.lineWidth = 2; cx.strokeRect(1, y - 1, w - 2, H + 2); cx.fillStyle = '#ffd84a'; cx.beginPath(); cx.arc(Z.q * (w - 14) + 7, y + H / 2, 6.5, 0, 7); cx.fill(); cx.strokeStyle = '#3a2a00'; cx.stroke();
}
function balken() {                                                             // Maßstab
  const e = $('balken'), q = s(), an = bereit && blende < .1 && $('karte').hidden && (st === 6 && Z.v < .1 || st === 5 && Z.p && Z.t >= SCAN), g = KA.r; e.hidden = !an; if (!an) return; let b, x, y; if (g) { b = g.w / FELD; x = g.x + b + 26; y = g.y + g.h - 8; } else { b = (S.auf3D(V(3, .2, 2)).x - S.auf3D(V(-3, .2, 2)).x) / FELD; x = F.x + F.w - 10; y = F.y + F.h - 6; } e.firstChild.style.width = b + 'px'; setze2(e.lastChild, '1' + NB + 'nm'); e.style.transform = `translate(${x}px,${y}px) translate(-100%,-100%)`;
}
function male() { S.groesse(innerWidth, innerHeight); bilder(); const q = s(); if (q.bau) S.setze(KA.drei); S.male(!!q.bau); schilder(bereit && $('karte').hidden && !S.fahrt && blende < .1 ? orte() : {}); balken(); }

// ---------- Bedienung ----------
$('rw').oninput = schiebe; $('eins').onclick = los; $('zurueck').onclick = zurueck; for (const b of $('art').children) b.onclick = () => { ton.start(); modus = +b.dataset.a; S.stelle(FORM[modus]()); zeige(); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
// Wer beim Warten weitertippt, überspringt nichts
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true); addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);
{ const g = $('gl'), f = new Map(); let nimm = -1; g.addEventListener('pointerdown', e => { f.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); nimm = -1; if (st === FREI && f.size === 1) { const p = S.aufFlaeche(e.clientX, e.clientY); let d = 1.3; if (p) S.P.forEach((q, i) => { const a = hypot(q[0] - p[0], q[1] - p[1]); if (a < d) { d = a; nimm = i; } }); } });
  g.addEventListener('pointermove', e => { const a = f.get(e.pointerId); if (!a || !bereit || f.size > 1) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a[0] = e.clientX; a[1] = e.clientY;
    if (nimm >= 0) { const p = S.aufFlaeche(e.clientX, e.clientY); if (!p) return; const r = RINGFELD / 2 - .6, m = R.mulde(klemm(p[0], -r, r), klemm(p[1], -r, r)); if (S.P.some((q, i) => i !== nimm && hypot(q[0] - m[0], q[1] - m[1]) < .4)) return; if (S.P[nimm][0] !== m[0] || S.P[nimm][1] !== m[1]) { S.P[nimm] = m; Z.neu = true; } return; }
    if (s().bau === 'relief') Z.rund += dx * .006; else if (s().bau) { S.dreh.a = klemm(S.dreh.a - dx * .006, -.9, .9); S.dreh.b = klemm(S.dreh.b + dy * .005, -.1, .7); } });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { f.delete(e.pointerId); nimm = -1; }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
