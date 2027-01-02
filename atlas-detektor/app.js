// Ablauf: Detektor aufschneiden, Protonen zusammenstoßen lassen, von vorn ansehen, ein Teilchen nach dem anderen, danach Experimente. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Ereignis, G, FARBE } from './physik.js';
import { Szene } from './szene.js';
import { leuchtspur } from './spuren.js';
import * as Q from './physik.js';
import * as D from './diagramme.js';
import { TAFELN } from './tafeln.js';
import { protonen } from './protonen.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, sin, cos, PI } = Math, NB = '\u00a0', ton = new Ton();
const W = w => (180 - w) * G, O = (r, w) => S.ort(0, r, 180 - w);      // Winkel wie auf dem Bildschirm: 0 rechts, 90 oben, 180 links
let S, stufe = 0, uhr = 0, seit = 0, offen = false, blick = null, lage = null, lauf = [], runde = 0, antwort = null, daneben = new Set();
const F = { x: 0, y: 0, w: 1, h: 1 }, z = { auf: 0, ab: 0, k: 0 }; let frei = null;
// ---------- Ereignisse ----------
const E = {
  stoss() { const e = new Ereignis(5, false, 1.15); e.weich(34); e.jet({ w: W(62), laengs: .22 }); e.jet({ w: W(236), laengs: -.3 }); e.elektron({ w: W(20), laengs: -.35 }); e.photon({ w: W(88), laengs: -.5 }); e.myon({ w: W(38), p: 25, laengs: -.75 }); return e; },
  alles() { const e = new Ereignis(5); e.weich(24); e.jet({ w: W(62) }); e.jet({ w: W(236) }); e.elektron({ w: W(160) }); e.photon({ w: W(118) }); e.myon({ w: W(20), p: 14 }); return e; },
  elektron: (w = 74) => new Ereignis(7).elektron({ w: W(w), p: 3.4 }), photon: (w = 52) => new Ereignis(9).photon({ w: W(w), zeige: true }), dunkelphoton: (w = 90) => new Ereignis(12).photon({ w: W(w) }),
  proton: (w = 92) => new Ereignis(4).hadron({ w: W(w), q: 1 }), neutron: (w = 58) => new Ereignis(8).hadron({ w: W(w), zeige: true }), dunkelneutron: (w = 90) => new Ereignis(15).hadron({ w: W(w) }),
  myon: (w = 84) => new Ereignis(2).myon({ w: W(w), p: 9 }), neutrino: (w = -8) => new Ereignis(3).neutrino({ w: W(w), zeige: true }) };
function los(name, { ab = 0, w, dehn = true, hell = 1, fertig = false, dick = 1 } = {}) { const e = typeof name === 'string' ? E[name](w) : name, o = S.zeig(leuchtspur(e, { dehn, tiefe: !dehn, dick })); const l = { o, t: fertig ? 99 : -ab, ende: e.ende, hell, a: 1 }; o.material.uniforms.uA.value = hell; lauf.push(l); return l; }
function raeume() { for (const l of lauf) l.weg = true; }
// ---------- Schritte ----------
const VORN = { auf: 1, ab: 1, k: 1 }, L = 2.2;                                   // L: Sekunden zum Lesen, bevor das Teilchen losfliegt
const SCHICHT = { Spurkammer: '#5db4f2', 'Blei-Schicht': '#a68cf6', 'Stahl-Schicht': '#ff8d55', Myonkammern: '#48c9b5' };
const STUFEN = [
  { satz: `46${NB}Meter lang, 25${NB}Meter hoch, 100${NB}Meter tief unter der Erde bei Genf. Schneiden wir ihn auf!`, knopf: 'Aufschneiden', sicht: 'aussen', z: {} },
  { satz: 'Vier Schichten liegen ineinander wie bei einer Zwiebel. Jede verrät etwas anderes.', knopf: 'Protonen losschicken', sicht: 'auf', z: { auf: 1 } },
  { satz: 'Mitten im Rohr fliegen Protonen aufeinander zu, fast so schnell wie das Licht. Hier sind sie riesig vergrößert.', knopf: 'Zusammenstoßen lassen', sicht: 'nahe', z: { auf: 1 } },
  { satz: 'So viel Wucht! Aus der Energie werden neue Teilchen, und die fliegen in alle Richtungen davon.', wer: 'Masse ist Energie, E = mc²: Albert Einstein, 1905', knopf: 'Von vorn ansehen', sicht: 'stoss', z: { auf: 1 }, an: () => los('stoss', { dehn: false, dick: .42, ab: 1.2 }) },
  { satz: 'Jetzt blicken wir genau am Strahl entlang. Alles auf einmal ist ein Durcheinander. Nehmen wir die Teilchen einzeln!', knopf: 'Elektron losschicken', sicht: 'ganz', z: VORN, an: () => los('alles', { ab: 3.6 }) },
  { satz: 'Ein Elektron ist geladen, darum biegt ein Magnet seine Bahn. Im Blei löst es eine Lawine aus und bleibt stecken.', wer: 'Elektron entdeckt: Joseph John Thomson, 1897', knopf: 'Photon losschicken', sicht: 'keil', z: VORN, an: () => los('elektron', { ab: L }), namen: { Elektron: 90 } },
  { satz: 'Ein Photon ist ein Lichtteilchen ohne Ladung. Also keine Spur (gestrichelt), aber im Blei die gleiche Lawine.', wer: 'Licht kommt in Portionen: Albert Einstein, 1905', knopf: 'Schwerere Teilchen', sicht: 'keil', z: VORN, an: () => { los('elektron', { fertig: true, hell: .45 }); los('photon', { ab: L }); }, namen: { Elektron: 90, Photon: 48 } },
  { satz: 'Proton und Neutron sind rund 1800-mal so schwer wie ein Elektron. Sie kommen durchs Blei und zerplatzen erst im Stahl.', wer: 'Proton: Ernest Rutherford, 1919. Neutron: James Chadwick, 1932', knopf: 'Myon losschicken', sicht: 'keil', z: VORN, an: () => { los('proton', { ab: L, w: 108 }); los('neutron', { ab: L, w: 52 }); }, namen: { 'Proton, geladen': 84, 'Neutron, ungeladen': 46 } },
  { satz: 'Ein Myon ist ein schwerer Bruder des Elektrons. Es fliegt durch alles hindurch, darum liegen seine Kammern ganz außen.', wer: 'Entdeckt: Carl Anderson und Seth Neddermeyer, 1936', knopf: 'Und das Neutrino?', sicht: 'keil', z: VORN, an: () => los('myon', { ab: L }), namen: { Myon: 78 } },
  { satz: 'Vor dem Stoß flog nichts zur Seite, also muss sich danach alles ausgleichen. Fliegt nur links etwas weg, ging rechts etwas Unsichtbares: ein Neutrino.', wer: 'Aus fehlender Energie erschlossen: Wolfgang Pauli, 1930', knopf: 'Jetzt du: Wer war das?', sicht: 'ganz', z: VORN, an: () => { los(new Ereignis(7).elektron({ w: W(172) }), { ab: L + 1 }); los('neutrino', { ab: L + 4.2 }); }, fehlt: L + 4.2 },
  { quiz: true, sicht: 'keil', z: VORN, knopf: 'Auflösen' },
  { satz: 'Zwei Myonen, genau in entgegengesetzter Richtung. Sind das die Bruchstücke eines schweren Teilchens? Dann können wir es wiegen!', knopf: 'Erste Spur messen', sicht: 'ganz', z: VORN, an: () => zweiMyonen(1), namen: { Myon: 35, 'Myon ': 217 } },
  { mess: 0, sicht: 'ganz', z: VORN, regler: 'Wucht (Impuls)' }, { mess: 1, sicht: 'ganz', z: VORN, regler: 'Wucht (Impuls)' },
  { satz: `Beide zusammen: 45${NB}+${NB}46${NB}=${NB}91${NB}GeV. So schwer war das Teilchen, aus dem sie entstanden sind. Ein Proton wiegt nur 1${NB}GeV!`, wer: 'Masse wird zu Bewegung: E = mc², diesmal rückwärts', knopf: 'War das Zufall?', sicht: 'ganz', z: VORN, an: () => zweiMyonen(-99), namen: { [`45${NB}GeV`]: 35, [`46${NB}GeV`]: 217 } },
  { regler: 'Ereignisse', sicht: 'ganz', z: VORN, bild: 'balken', knopf: 'Woher so viele Daten?', werSpaeter: 'Z-Teilchen: Carlo Rubbia, Simon van der Meer und ihre Teams, CERN, 1983' },
  { regler: 'Mindestenergie', sicht: 'ganz', z: VORN, bild: 'sieb', knopf: 'Auf zum Higgs-Teilchen!' },
  { satz: `Zwei Photonen. In der Blei-Schicht leuchten Messzellen auf, zähl sie zusammen: 62${NB}+${NB}63${NB}=${NB}125${NB}GeV. War das ein Higgs-Teilchen?`, wer: 'Vorhergesagt 1964: Peter Higgs, François Englert, Robert Brout und andere', knopf: 'Viele Paare sammeln', sicht: 'ganz', z: VORN, an: () => { los(new Ereignis(41).photon({ w: W(128), zeige: true }), { ab: L }); los(new Ereignis(44).photon({ w: W(-52), zeige: true }), { ab: L }); }, zellen: L + 2.2 },
  { regler: 'Daten', sicht: 'ganz', z: VORN, bild: 'higgs', neben: true, knopf: 'Und was ist offen?', wer: 'Entdeckt am 4. Juli 2012 von den Teams ATLAS und CMS' },
  { offen: true, sicht: 'ganz', z: VORN, knopf: 'Zum Schluss' },
  { satz: 'Der Detektor gehört jetzt dir. Such dir ein Experiment aus oder dreh ihn mit dem Finger.', sicht: 'auf', z: { auf: 1 }, menue: true, knopf: 'Zum Abschluss' }];
const zweiMyonen = ab => { const o = ab < 0 ? { fertig: true } : { ab }; los(new Ereignis(2).myon({ w: W(35), p: 45 }), o); los(new Ereignis(3).myon({ w: W(215), p: 46, q: 1 }), o); };
const SOLL = [45, 46]; let impuls = 100, passt = [false, false], mengeZ = 1, zGesehen = false, grenze = 0, siebGut = false, siebWeg = false, daten = 0, hGesehen = false, los_ = null, quelle = 0, thema = 0, geschaut = 1;
const KOPF = {                                                                   // Regler je Schritt: Stellung (0 bis 1) und zurück, Anzeige, Hinweis
  'Wucht (Impuls)': { zu: v => { impuls = 12 / (.09 + .91 * (1 - v)); }, von: () => 1 - (12 / impuls - .09) / .91, zeig: () => `${Math.round(impuls)}${NB}GeV`, ruf: () => impuls > 95, wort: 'mehr Biegung', links: true },
  Ereignisse: { zu: v => { mengeZ = Math.round(10000 ** v); }, von: () => Math.log(mengeZ) / Math.log(10000), zeig: () => D.zahl(mengeZ), ruf: () => mengeZ < 4, wort: 'mehr sammeln' },
  Mindestenergie: { zu: v => { grenze = 100 * v; }, von: () => grenze / 100, zeig: () => `${D.zahl(Q.bleibt(grenze))}/s`, ruf: () => grenze < 7, wort: 'höher' },
  Daten: { zu: v => { daten = v; }, von: () => daten, zeig: () => `${D.zahl(Q.H.alle * daten)} Paare`, ruf: () => daten < .04, wort: 'mehr sammeln' } };
const OFFEN = [
  ['Dunkle Materie', () => { los(new Ereignis(52).jet({ w: W(100) }, 9), { ab: L }); }, 'Dunkle Materie hält Galaxien zusammen, doch niemand weiß, woraus sie besteht. Entstünde sie hier, fehlte unten etwas. Bisher genügen Neutrinos als Erklärung.'],
  ['Noch kleiner?', () => { los(new Ereignis(61).jet({ w: W(172) }, 9), { ab: L }); los(new Ereignis(64).jet({ w: W(-8) }, 9), { ab: L }); }, 'Zwei Quarks prallen ab, jedes wird zu einem Schwarm. Stecken in Quarks noch kleinere Teile? Dann flögen mehr quer zur Seite, wie einst bei Rutherford. Bisher nicht.'],
  ['Antimaterie', () => { los(new Ereignis(71).elektron({ w: W(140), p: 2.6 }), { ab: L }); los(new Ereignis(72).elektron({ w: W(40), p: 2.6, q: 1 }), { ab: L }); }, 'Teilchen und Antiteilchen entstehen immer zu zweit, hier Elektron und Positron. Warum blieb nach dem Urknall trotzdem mehr Materie übrig?']];
const RATEN = [
  { art: 'Photon', an: () => los('dunkelphoton', { ab: .8, w: 80 }), gut: 'Richtig! Keine Spur, also keine Ladung. Und Schluss im Blei: ein Photon.' },
  { art: 'Myon', an: () => los('myon', { ab: .8, w: 104 }), gut: 'Richtig! Nur ein Myon kommt bis ganz nach außen und hinterlässt dabei eine Spur.' },
  { art: 'Neutron', an: () => los('dunkelneutron', { ab: .8, w: 97 }), gut: 'Richtig! Keine Spur, aber eine breite Lawine im Stahl: ein Neutron.' },
  { art: 'Elektron', an: () => los(new Ereignis(21).elektron({ w: W(76) }), { ab: .8 }), gut: 'Richtig! Eine gebogene Spur und dann Schluss im Blei: ein Elektron.' },
  { art: 'Neutrino', sicht: 'ganz', an: () => los(new Ereignis(6).myon({ w: W(158), p: 11 }), { ab: .8 }), frage: 'Links ein Myon. Aber was flog nach rechts?', gut: 'Richtig! Rechts fehlt etwas, sonst wäre es nicht ausgeglichen: ein Neutrino.' },
  { art: 'Proton', an: () => los(new Ereignis(31).hadron({ w: W(84), q: 1 }), { ab: .8 }), gut: 'Richtig! Eine Spur und die Lawine erst im Stahl: ein Proton.' }];
const TIPP = { Elektron: 'Ein Elektron macht eine Spur und bleibt im Blei stecken.', Photon: 'Ein Photon macht keine Spur und bleibt im Blei stecken.', Proton: 'Ein Proton macht eine Spur und kommt bis in den Stahl.', Neutron: 'Ein Neutron macht keine Spur und kommt bis in den Stahl.', Myon: 'Ein Myon macht eine Spur bis ganz nach außen.', Neutrino: 'Ein Neutrino sieht man gar nicht. Hier sieht man aber etwas.' };
const st = () => STUFEN[stufe], sichtJetzt = () => st().quiz && RATEN[runde]?.sicht || st().sicht;

let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function wer(t = '') { $('wer').textContent = t; $('wer').hidden = !t; }
function fahrt() { if (lage) blick = { von: { ...lage, ziel: lage.ziel.clone() }, k: 0 }; }
function gehe(k) { if (k >= STUFEN.length) k = 0; fahrt(); stufe = k; uhr = 0; seit = performance.now(); S.dreh.a = S.dreh.b = 0; raeume(); if (st().quiz) { runde = 0; frage(); } else if (st().mess >= 0) { impuls = passt[st().mess] ? SOLL[st().mess] : 100; messSatz(); } else if (st().bild) { holeDaten(); reglerSatz(); } else if (st().offen) { thema = 0; geschaut = 1; offenZeigen(); } else { satz(st().satz); st().an?.(); } if (!st().werSpaeter) wer(st().wer); if (k === 3) blitz = 1.2; zeige(); }
let blitz = 0;
const nr = () => st().mess;
function messSatz() { const f = passt[nr()] ? 0 : impuls / SOLL[nr()]; satz(!f ? nr() ? `Auch hier passt es: 46${NB}GeV. Und jetzt zählen wir zusammen.` : `Passt! Dieses Myon hatte 45${NB}GeV. GeV ist das Maß für Energie.` : f > 2 ? 'Je mehr Wucht ein Myon hat, desto weniger biegt der Magnet seine Bahn. Leg die gelbe Linie auf die Punkte!' : f > 1 ? 'Noch etwas mehr Biegung!' : 'Zu stark gebogen, wieder etwas zurück!'); }
function reglerSatz() {
  const b = st().bild, d = daten;
  if (b === 'balken') { if (mengeZ > 3000) zGesehen = true; wer(zGesehen ? st().werSpaeter : ''); satz(mengeZ < 4 ? 'Ein einzelnes Paar beweist nichts. Sammle mehr davon!' : mengeZ < 60 ? 'Mal kommt 45 heraus, mal 110. Aber auffallend oft etwas um 91.' : mengeZ < 1500 ? 'Um 91 herum stapelt sich etwas. Weiter!' : 'Ein Berg bei 91! So oft trifft kein Zufall dieselbe Stelle. Das ist das Z-Teilchen, so schwer wie ein ganzes Molybdän-Atom.'); }
  if (b === 'sieb') { const r = Q.bleibt(grenze); satz(grenze < 7 ? 'Jeder Balken ist ein Zusammenstoß. Schieb die gelbe Linie hoch: Was darunter bleibt, wird weggeworfen.' : r > Q.SPEICHER ? 'Das sind immer noch zu viele für den Speicher. Schieb die Linie höher!' : grenze <= Q.HIGGS_PHOTON ? `Geschafft! Von ${D.zahl(Math.round(Q.RATE / r / 1000) * 1000)} Zusammenstößen bleibt nur einer, und das Higgs-Teilchen ist noch da.` : 'Zu hoch: Jetzt ist auch das Higgs-Teilchen weg, und zwar für immer.'); }
  if (b === 'higgs') { if (d > .97) hGesehen = true; satz(d < .04 ? `Ein Paar mit 125${NB}GeV entsteht meist auch ohne Higgs. Sammle Daten!` : d < .5 ? 'Es zappelt überall. Das ist Zufall, grau hinterlegt.' : d < .97 ? 'Eine Stelle ragt immer deutlicher heraus. Weiter bis zum Ende!' : ['Ein Buckel bei 125! Oder doch Zufall? Frag den zweiten Detektor, CMS. Er zählt ganz unabhängig.', 'Bei CMS sitzen die kleinen Zacken woanders, der Buckel aber an derselben Stelle. Das ist das Higgs-Teilchen!', 'So sähe es aus, wenn es kein Higgs-Teilchen gäbe: überall kleine Zacken, nirgends ein Buckel.'][quelle]); }
}
const QUELLE = [['ATLAS', 5, true, 'Was sagt CMS?'], ['CMS', 8, true, 'Und ohne Higgs?'], ['ohne Higgs', 3, false, 'Wieder ATLAS']];
function holeDaten() { los_ = Q.lose(QUELLE[quelle][1], QUELLE[quelle][2]); }
function offenZeigen() { raeume(); uhr = 0; OFFEN[thema][1](); satz(OFFEN[thema][2]); }
function regler() { const r = KOPF[st().regler]; if (!r) return; const v = max(0, min(1, r.von())); if (document.activeElement !== $('reg') || abs($('reg').value / 1000 - v) > .02) $('reg').value = v * 1000; $('reg').style.setProperty('--p', v * 100 + '%'); $('rl').textContent = st().bild === 'sieb' ? 'gespeichert' : st().regler; $('u').textContent = r.zeig(); $('reg').setAttribute('aria-valuetext', r.zeig()); $('reg').setAttribute('aria-label', st().regler); const ruf = r.ruf(); $('schieb').hidden = !ruf; $('schieb').firstChild.textContent = r.wort; $('schieb').classList.toggle('links', !!r.links); $('reg').classList.toggle('ruft', ruf); }
function schiebe() {
  if (performance.now() - seit < 300) return regler(); const v = $('reg').value / 1000, r = KOPF[st().regler]; ton.start();
  if (nr() >= 0) { const war = passt[nr()]; r.zu(v); if (abs(impuls - SOLL[nr()]) < 1.6) { impuls = SOLL[nr()]; if (!war) { passt[nr()] = true; ton.klang(); zeige(); } } else if (war) { passt[nr()] = false; zeige(); } messSatz(); return regler(); }
  const h = zGesehen + 2 * hGesehen; r.zu(v > .985 ? 1 : v); reglerSatz(); if (zGesehen + 2 * hGesehen !== h) ton.klang(); regler();
}
function frage() { antwort = null; daneben = new Set(); uhr = 0; raeume(); const r = RATEN[runde]; r.an(); satz(r.frage || `Spur ${runde + 1} von ${RATEN.length}: Welches Teilchen war das?`); }
function rate(n) {
  if (antwort || performance.now() - seit < 250) return; ton.start(); const r = RATEN[runde]; if (n === r.art) { antwort = n; ton.klang(); satz(r.gut); } else { daneben.add(n); ton.piep(170, .12, .3); satz(n === 'Neutrino' || r.art !== 'Neutrino' ? TIPP[n] : `${TIPP[n]} Rechts ist aber alles dunkel.`); } zeige();
}
function zeige() {
  const s = st(), c = document.body.classList; c.toggle('idle', stufe === 0); c.toggle('m-regler', !!s.regler); c.toggle('m-wahl', !!s.quiz || !!s.offen || !!s.menue); c.toggle('breit', !!s.menue || !!s.offen); c.toggle('m-noch', !!s.an || !!s.quiz || !!s.offen); let t = s.knopf;
  if (s.quiz) { t = antwort ? runde + 1 < RATEN.length ? 'Nächste Spur' : LETZTER : 'Auflösen'; $('wahl').innerHTML = ''; for (const n in TIPP) { const b = document.createElement('button'); b.textContent = n; b.className = n === antwort ? 'richtig' : daneben.has(n) ? 'falsch' : ''; b.setAttribute('aria-disabled', !!antwort || daneben.has(n)); b.onclick = () => daneben.has(n) || rate(n); $('wahl').append(b); } }
  if (nr() >= 0) t = passt[nr()] ? nr() ? 'Zusammenzählen' : 'Zweite Spur messen' : 'Für mich einstellen';
  if (s.offen) { t = thema < 2 ? 'Nächste Frage' : s.knopf; knoepfe(OFFEN.map((o, i) => [o[0], () => { thema = i; offenZeigen(); zeige(); }, i === thema])); }
  if (s.menue) knoepfe([...ZIELE.map(([n, k]) => [n, () => gehe(k)]), ['Was ist echt?', () => tafel('echt')], ['Wer steckt dahinter?', () => tafel('wer')]]);
  const ne = stufe === 0 ? 'Experimente' : s.neben && QUELLE[quelle][3]; $('neben').hidden = !ne; $('neben').textContent = ne || ''; $('los').textContent = t; weit($('unten'), s.menue ? null : stufe / FREI); regler(); platz();
}
const FREI = STUFEN.length - 1;
const ZIELE = [['Protonen', 2], ['Schichten', 5], ['Wer war das?', 10], ['Z wiegen', 11], ['Aussortieren', 16], ['Higgs finden', 17], ['Offene Fragen', 19]];
function knoepfe(l) { $('wahl').innerHTML = ''; for (const [n, tu, an] of l) { const b = document.createElement('button'); b.textContent = n; if (an !== undefined) b.setAttribute('aria-pressed', an); b.onclick = () => { if (performance.now() - seit < 300) return; ton.start(); seit = performance.now(); tu(); }; $('wahl').append(b); } }
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie macht man so winzige Teilchen sichtbar?', antwort: 'Man fängt ihre Spuren auf.', punkte: [['schichten', 'Vier Schichten halten verschiedene Teilchen auf. Daran erkennt man sie.'], ['faser', 'Der Magnet biegt ihre Bahnen. So kann man Teilchen wiegen.'], ['hinauf', 'Das Higgs-Teilchen zeigte sich erst in sehr vielen Zusammenstößen.']], mehr: [['frei', 'Experimente'], ['echt', 'Was ist echt?'], ['wer', 'Wer steckt dahinter?']] };
let amEnde = false; const raus = f => { amEnde = false; zu(); f?.(); };
function abschluss() { amEnde = offen = true; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(stufe === FREI ? () => gehe(FREI - 1) : null), fertig: heim, frei: () => raus(stufe === FREI ? null : () => gehe(FREI)), echt: () => tafel('echt'), wer: () => tafel('wer') }); seit = performance.now(); platz(); }
function tafel(n) { offen = true; const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>${TAFELN[n]}`; k.querySelectorAll('[data-ziel]').forEach(b => { b.onclick = () => { zu(); gehe(+b.dataset.ziel); }; }); k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; k.focus({ preventScroll: true }); seit = performance.now(); platz(); }
function nebenbei() { if (performance.now() - seit < 250) return; seit = performance.now(); ton.start(); if (stufe === 0) return tafel('ziele'); quelle = (quelle + 1) % 3; holeDaten(); daten = 1; hGesehen = true; ton.piep(500, .06, .2); reglerSatz(); zeige(); }
const LETZTER = 'Ein Teilchen wiegen';
function weiter() { if (performance.now() - seit < 400) return; ton.start(); seit = performance.now(); if (st().quiz) { if (!antwort) { const r = RATEN[runde]; antwort = r.art; ton.klang(); satz(r.gut.replace('Richtig! ', '')); return zeige(); } if (runde + 1 < RATEN.length) { const a = sichtJetzt(); runde++; if (sichtJetzt() !== a) fahrt(); frage(); return zeige(); } } if (nr() >= 0 && !passt[nr()]) { impuls = SOLL[nr()]; passt[nr()] = true; ton.klang(); messSatz(); return zeige(); } if (st().offen && thema < 2) { thema++; offenZeigen(); return zeige(); } if (stufe >= FREI - 1) return abschluss(); if (stufe === 0) ton.stoss(300, .3, 1.2); gehe(stufe + 1); }
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (offen) return $('karte').classList.contains('ende') ? raus() : zu(); if (st().quiz && runde) { seit = performance.now(); fahrt(); runde--; frage(); return zeige(); } if (st().offen && thema) { seit = performance.now(); thema--; offenZeigen(); return zeige(); } if (stufe) gehe(stufe - 1); }
function nochmal() { ton.start(); if (st().quiz) { raeume(); RATEN[runde].an(); return; } if (st().offen) return offenZeigen(); raeume(); uhr = 0; st().an?.(); if (stufe === 3) blitz = 1.2; }
function zu() { if (amEnde) return abschluss(); const w = stufe === 0 ? 'neben' : 'wahl'; offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); platz(); ($(w).querySelector?.('button') || $(w)).focus?.({ preventScroll: true }); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > w * .3, niedrig = quer && h <= 520, ti = $('titel').getBoundingClientRect(), o = stufe === 0 && !quer && ti.height ? ti.bottom + 4 : niedrig ? 10 : quer ? 14 : 58; const r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6, l = niedrig ? 62 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
// ---------- Bewegung ----------
let dtLetzt = .016; const glatt = k => k * k * (3 - 2 * k);
function bewege(dt) {
  uhr += dt; dtLetzt = dt; const s = st(), soll = { auf: 0, ab: 0, k: 0, ...s.z }, alt = z.auf + z.ab; const zu_ = (n, d) => { z[n] = z[n] < soll[n] ? min(soll[n], z[n] + d) : max(soll[n], z[n] - d); };
  if (soll.auf && z.auf < 1 || !soll.ab && z.ab === 0) zu_('auf', dt / 2.6); if (z.k === 0 || soll.ab) zu_('ab', z.auf >= 1 || !soll.ab ? dt / 2.4 : 0); if (z.ab >= 1 || !soll.k) zu_('k', dt / 1.4); ton.lauf(z.auf + z.ab !== alt ? 1 : 0);
  if (blitz > 0) { blitz -= dt; if (blitz <= 0) ton.stoss(2400, .6, 1.1); }
  for (const l of lauf) { const t0 = l.t; l.t += dt; l.o.material.uniforms.uT.value = l.t; if (l.weg) l.a -= dt * 3.5; else if (t0 < 0 && l.t >= 0 && stufe > 3) ton.piep(620, .05, .1); l.o.material.uniforms.uA.value = max(0, l.a) * l.hell * (stufe > 3 ? glatt(z.k) : 1); } for (const l of lauf.filter(l => l.a <= 0)) S.weg(l.o); lauf = lauf.filter(l => l.a > 0);
  const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (blick) { blick.k = min(1, blick.k + dt / (stufe === 4 ? 2.6 : 1.9)); if (blick.k === 1) blick = null; }
  S.stell({ auf: glatt(z.auf), ab: z.ab, k: glatt(z.k), dunkel: stufe === 2 ? .5 : stufe === 3 ? .72 : z.ab > .5 ? .6 : 1.08 }, dt); S.protonen.stell(stufe, uhr, blitz, z);
}
// ---------- Schilder und Zeichnung ----------
function orte() {
  const o = {}, da = !blick || blick.k > .85; if (!da || offen) return o;
  if (stufe === 0) { o['Mensch'] = S.punkt([-9, -9.6, 13]); o['Mensch'].x += 4; }
  if (stufe === 1 && z.auf > .95) { o.Spurkammer = S.punkt([.4, -.6, .8]); o['Blei-Schicht'] = S.punkt([-4.6, 1.75, 0]); o['Stahl-Schicht'] = S.punkt([4.6, 3.3, 0]); o.Myonkammern = S.punkt([3.5, 9.9, 0]); o.Magnetspule = S.punkt([-6.5, 6.6, -2]); }
  if (stufe === 2) { const [a, b] = S.protonen.orte(); o.Proton = S.punkt([a, .25, 0]); o['Proton '] = S.punkt([b, .25, 0]); }
  if (z.k > .95 && (stufe >= 5 && stufe <= 8 || st().quiz && sichtJetzt() === 'keil')) { const w = 90, x = 1e4; for (const [n, r] of [['Spurkammer', .62], ['Blei-Schicht', 1.7], ['Stahl-Schicht', 3.2], ['Myonkammern', 7.5]]) { o[n] = { x: 0, y: O(r, w).y }; } }
  if (z.k > .95 && st().namen) for (const n in st().namen) if (uhr > 1.2) o[n] = O(n[0] === 'M' && stufe < 11 ? 6 : stufe > 10 ? 6.4 : 8.6, st().namen[n]);
  if (stufe === 9 && z.k > .95) { if (uhr > L + 1) o.Elektron = O(3.2, 172); if (uhr > st().fehlt) o['Hier fehlt etwas'] = O(3.2, -8); }
  if (st().quiz && RATEN[runde].art === 'Neutrino' && z.k > .95) { o.Myon = O(4.6, 158); o[antwort ? 'Neutrino' : '?'] = O(4.6, -22); }
  if (st().offen && z.k > .95 && uhr > L + 2.6) { if (thema === 0) o['Hier fehlt etwas'] = O(3.4, -80); if (thema === 1) { o['Schwarm aus Quark 1'] = O(7.4, 164); o['Schwarm aus Quark 2'] = O(7.4, -16); } if (thema === 2) { o.Elektron = O(5.4, 160); o.Positron = O(5.4, 20); } }
  if (stufe === 17 && z.k > .95 && uhr > 1) { o.Photon = O(.75, 100); o['Photon '] = O(.75, -80); }
  return o;
}
function pfeil2(x, a, b, f, k = 1, strich = false) { b = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; const w = Math.atan2(b.y - a.y, b.x - a.x), d = Math.hypot(b.x - a.x, b.y - a.y); if (d < 6) return; x.strokeStyle = x.fillStyle = f; x.lineWidth = 6; x.setLineDash(strich ? [9, 7] : []); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x - cos(w) * 12, b.y - sin(w) * 12); x.stroke(); x.setLineDash([]); x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(b.x - cos(w - .5) * 19, b.y - sin(w - .5) * 19); x.lineTo(b.x - cos(w + .5) * 19, b.y - sin(w + .5) * 19); x.fill(); }
function blatt(w, h) {
  const c = $('blatt'), d = min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); if (offen) return;
  if (stufe === 9 && z.k > .95) { const m = O(0, 0), t = uhr - st().fehlt + 1.4; if (t > 0) { pfeil2(x, m, O(2.2, 172), '#ffffff', glatt(min(1, t))); if (t > 1.4) pfeil2(x, m, O(2.2, -8), '#ff8d7a', glatt(min(1, t - 1.4)), true); } }
  if (st().offen && thema === 0 && z.k > .95 && uhr > L + 2.2) pfeil2(x, O(0, 0), O(2.4, -80), '#ff8d7a', glatt(min(1, uhr - L - 2.2)), true);
  if (stufe === 14 && z.k > .95) { pfeil2(x, O(0, 0), O(1.9, 35), '#ffc52e', glatt(min(1, max(0, uhr - 1)))); pfeil2(x, O(0, 0), O(1.9, 215), '#ffc52e', glatt(min(1, max(0, uhr - 1)))); }
  if (stufe === 17 && z.k > .95 && uhr > st().zellen) { const k = glatt(min(1, (uhr - st().zellen) * 1.5)), a = O(1.75, 128), b = O(1.75, -52); D.zellen(x, max(F.x + 48, O(9, 145).x), max(100, F.y + 52), [1, 4, 1, 5, 40, 6, 1, 3, 1], a, k); D.zellen(x, min(F.x + F.w - 48, O(9, -35).x), F.y + F.h - 72, [1, 5, 1, 6, 38, 7, 1, 3, 1], b, k); }
  const da = !blick || blick.k > .5, B = { x: F.x + 8, y: F.y + 2, w: min(F.w - 16, 760), h: F.h - 8 }; B.x = F.x + (F.w - B.w) / 2; { const o = max(0, 48 - B.y); B.y += o; B.h -= o; } if (!da) return;
  if (nr() >= 0) D.lupe(x, B, { p: impuls, soll: SOLL[nr()], passt: passt[nr()], nr: nr() + 1 }); const b = st().bild; if (b === 'balken') D.balken(x, B, { n: mengeZ, dt: dtLetzt }); if (b === 'sieb') D.sieb(x, B, { g: grenze, dt: dtLetzt }); if (b === 'higgs') D.higgs(x, B, { los: los_, k: daten, fertig: hGesehen && quelle < 2, wer: QUELLE[quelle][0] });
}
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); let b = S.sicht(sichtJetzt(), w, h, F); if (blick) { const k = glatt(blick.k), v = blick.von, m = (a, c) => a + (c - a) * k; b = { weit: exp(m(Math.log(v.weit), Math.log(b.weit))), a: m(v.a, b.a), b: m(v.b, b.b), ziel: v.ziel.clone().lerp(b.ziel, k), x: m(v.x, b.x), y: m(v.y, b.y) }; } lage = b; S.setze(b, w, h); if (!offen) S.male(); blatt(w, h);
  const o = orte(); beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 14, u: F.y + F.h }); for (const e of $('schilder').children) { const n = e.textContent; e.style.visibility = n in o ? 'visible' : 'hidden'; if (SCHICHT[n] && !e.dataset.f) { e.dataset.f = 1; e.style.setProperty('--f', SCHICHT[n]); } }
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.1, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = max(1, S.dichte - .5); traege = 0; } }
// ---------- Bedienung ----------
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p || !S) return; S.dreh.a -= (e.clientX - p[0]) * .008; S.dreh.b = max(-1, min(1.3, S.dreh.b + (e.clientY - p[1]) * .006)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('back').onclick = zurueck; $('noch').onclick = nochmal; $('neben').onclick = nebenbei; $('reg').oninput = schiebe;
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { S = new Szene($('gl')); S.protonen = protonen(S.welt); $('los').disabled = false; satz(STUFEN[0].satz); zeige(); platz(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
