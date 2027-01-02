// Ablauf: hineinschauen, Luft ansaugen, selbst zusammendrücken, Wärme abgeben, Ventil öffnen, Kreis schließen, Heizwasser heißer stellen, danach frei. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, exp } = Math, NB = '\u00a0', ton = new Ton(), grad = t => `${P.zahl(t)}${NB}°C`, wort = t => `${P.zahl(t)}${NB}Grad`;
let S, stufe = 0, uhr = 0, seit = 0, bereit = true, offen = false, blick = null, frei = null, zeit = 0, geschafft = {}, letzt = null;
const E = { druck: 0, luft: -7, wasser: 35 }, F = { x: 0, y: 0, w: 1, h: 1 };
// Zustand des Bildes, jede Größe läuft weich auf ihr Ziel zu
const z = { glas: 0, fan: 0, verdampf: 0, gas: 0, heiss: 0, fluessig: 0, boden: 0, ventil: 0, tuer: 0, kolben: 0, blasen: 0, grund: 0, los: 0, eng: 0, nah: 0, schnapp: 0, frei: 0, vgl: 0, stab: 0, ausluft: 0, dazu: 0, tausch: 0, pumpe: 0, leer: 0 };
const KREIS = { glas: 1, fan: 1, verdampf: 1, gas: 1, heiss: 1, boden: 1, fluessig: 1, ventil: 1, pumpe: 1 }, bis = (n, mehr) => ({ ...Object.fromEntries(Object.keys(KREIS).slice(0, n).map(k => [k, 1])), ...mehr });
const DAUER = { glas: .8, fan: 1, verdampf: 1.6, gas: 2.4, heiss: 2.4, fluessig: .7, boden: 2.2, ventil: .9, tuer: 1.6, kolben: 1.3, tausch: 1.1, blasen: 1.1, grund: 1.1, los: 6, eng: 2.8, nah: 1, schnapp: 9, frei: 7, vgl: 1.1, stab: 3, ausluft: 2.4, dazu: 4, pumpe: .8, leer: .9 };
const STROM = P.zahl(P.strom(-7, 35), 1), LUFT = P.zahl(10 - +P.strom(-7, 35).toFixed(1), 1);
const STUFEN = [
  { id: 'start', an: {}, satz: `Draußen friert es bei ${wort(-7)}. Diese Maschine holt trotzdem Wärme herein.`, knopf: 'Hineinschauen', sicht: 'ganz' },
  { id: 'mittel', an: bis(1), satz: 'In den blauen Rohren fließt Kältemittel. Das ist ein Stoff, der schon bei Frost kocht.', knopf: 'Luft ansaugen', sicht: 'coil' },
  { id: 'kochen', an: bis(3), satz: 'Die Luft ist wärmer als das Rohr, also fließt Wärme hinein. Was macht das Kältemittel damit?', knopf: 'Ins Rohr schauen', sicht: 'coil', warte: 3.5 },
  { id: 'blasen', an: bis(3, { blasen: 1 }), satz: `Es kocht, und das bei ${wort(-14)}! Die Wärme der Luft macht aus der Flüssigkeit Blasen und Gas.`, knopf: 'Wohin strömt das Gas?', sicht: 'blasen', warte: 5 },
  { id: 'hin', an: bis(4), satz: `Das Kältemittel trägt jetzt Wärme aus der Luft. Doch mit ${wort(-8)} heizt es kein Haus. Darum strömt es in den Verdichter.`, knopf: 'In den Verdichter schauen', sicht: 'hin', warte: 3.4 },
  { id: 'druck', an: bis(4, { kolben: 1 }), satz: 'So geht es im Verdichter zu: Er presst das Kältemittel zusammen. Mach es selbst!', knopf: 'Wohin jetzt?', sicht: 'kolben', druck: 1 },
  { id: 'weiter', an: bis(5, { pumpe: 1 }), satz: 'Das heiße Kältemittel strömt weiter in den Wärmetauscher. Dort trifft es auf das Heizwasser.', knopf: 'Hineinschauen', sicht: 'weiter', warte: 3.4 },
  { id: 'tausch', an: bis(5, { pumpe: 1, tausch: 1 }), satz: 'Nur dünnes Metall trennt die beiden. Die Wärme geht vom heißen Kältemittel ins kühlere Heizwasser.', knopf: 'Ab ins Haus', sicht: 'tausch', warte: 4 },
  { id: 'haus', an: bis(6, { pumpe: 1 }), satz: `Das Heizwasser ist jetzt ${wort(35)} warm und heizt den Fußboden. Das Kältemittel bleibt draußen im Gerät.`, knopf: 'Und das Kältemittel?', sicht: 'haus', warte: 4 },
  { id: 'zu', an: bis(7, { pumpe: 1, leer: 1 }), satz: 'Es wurde wieder flüssig und gab dabei auch die Wärme vom Kochen ab. Noch steht es unter hohem Druck.', knopf: 'Ventil öffnen', sicht: 'ventil' },
  { id: 'auf', an: bis(9), satz: `Der Druck fällt, und das Kältemittel wird eiskalt: ${wort(-14)}. Jetzt kann es wieder Wärme aus der Luft holen.`, knopf: 'Lohnt sich das?', sicht: 'ventil', warte: 3 },
  // Der Grund: Beim Kochen reißen die Teilchen voneinander los, die Energie dafür liefert die Luft. Zusammenschieben kostet weniger. Beim Flüssigwerden wird alles wieder frei. 10 Pakete, 7 aus der Luft, 3 aus Strom (gerundet)
  { id: 'los', an: bis(9, { grund: 1, los: 1 }), satz: 'Flüssig haften die Teilchen aneinander. Beim Kochen reißen sie los. Das braucht viel Energie, und die liefert die Luft!', knopf: 'Und der Verdichter?', sicht: 'grund', warte: 6.6 },
  { id: 'eng', an: bis(9, { grund: 1, los: 1, eng: 1 }), satz: 'Der Verdichter muss nichts mehr losreißen. Er schiebt die Teilchen nur enger zusammen. Dafür reicht wenig Strom.', knopf: 'Und im Haus?', sicht: 'grund', warte: 3.4 },
  { id: 'nah', an: bis(9, { grund: 1, los: 1, eng: 1, nah: 1, schnapp: 1 }), satz: 'Ganz nah: Die Teilchen ziehen sich an. Schnappen sie zusammen, wird die Energie vom Losreißen wieder frei, als Wärme.', knopf: 'Und alle zusammen?', sicht: 'grund', warte: 9.4 },
  { id: 'raus', an: bis(9, { grund: 1, los: 1, eng: 1, frei: 1 }), satz: `So eng wird es schon bei ${wort(38)} wieder flüssig und gibt alles ab: 10 Pakete Wärme für 3 Pakete Strom!`, knopf: 'Heizstab im Vergleich', sicht: 'grund', warte: 7.4 },
  // Gleich viel Wärme mit einem Heizstab und mit der Wärmepumpe, 1 Block = 1 kWh
  { id: 'stab', an: bis(9, { vgl: 1, stab: 1 }), satz: `Ein Heizstab macht aus 10${NB}Kilowattstunden (kWh) Strom genau 10${NB}kWh Wärme. Mehr geht nicht.`, knopf: 'Und die Wärmepumpe?', sicht: 'vgl', warte: 3.6 },
  { id: 'lohnt', an: bis(9, { vgl: 1, stab: 1, ausluft: 1, dazu: 1 }), satz: 'Das Losreißen bezahlt die Luft, nur das Zusammenschieben der Strom. Gleich warm, mit einem Drittel des Stroms!', knopf: 'Alles zusammen', sicht: 'vgl', warte: 4.4 },
  { id: 'kreis', an: bis(9), satz: 'So läuft es im Kreis: Der Strom pumpt, das meiste an Wärme kommt aus der Luft. Die wird draußen dafür etwas kälter.', knopf: 'Heißeres Wasser?', sicht: 'kreis', anteil: 1 },
  { id: 'heisser', an: bis(9), satz: `Mancher Heizkörper braucht heißeres Wasser. Stell es auf ${wort(55)}!`, knopf: 'Zum Schluss', sicht: 'kreis', anteil: 1, wasser: 1 },
  { id: 'schluss', an: bis(9), satz: ' ', sicht: 'kreis', anteil: 1 },
  { id: 'frei', an: bis(9), satz: '', sicht: 'kreis', anteil: 1, wasser: 1, luft: 1, frei: 1 },
  // Vertiefung, freiwillig: Kühlschrank und Grenze der Physik
  { id: 'kuehl', an: bis(9), satz: 'Hier läuft derselbe Kreis: Innen nimmt das kalte Rohr Wärme auf, hinten am Gitter gibt das heiße sie ab.', knopf: 'Tür offen lassen?', sicht: 'kuehl', kuehl: 1 },
  { id: 'tuer', an: bis(9, { tuer: 1 }), satz: 'Jetzt strömt Wärme aus der Küche hinein, und der Verdichter läuft. Wird die Küche kälter?', knopf: 'Nachrechnen', sicht: 'offen', kuehl: 1 },
  { id: 'kueche', an: bis(9, { tuer: 1 }), satz: 'Nein, sogar wärmer! Hinten kommt alles wieder heraus, und der Strom noch dazu.', knopf: 'Zum Abschluss', sicht: 'offen', kuehl: 1, kueche: 1, ende: 1 },
  { id: 'grenze', an: bis(9), satz: 'Ganz ohne Strom geht es nie. Die Physik setzt eine Grenze, und keine Maschine der Welt kommt darunter.', knopf: 'Warum?', sicht: 'kreis', grenze: 1 },
  { id: 'formel', an: bis(9), satz: 'Je größer der Abstand, desto mehr Arbeit, wie beim Pumpen von Wasser auf einen Berg. Probier es aus!', knopf: 'Zum Abschluss', sicht: 'kreis', grenze: 1, formel: 1, wasser: 1, luft: 1, ende: 1 }];
const N = Object.fromEntries(STUFEN.map((s, i) => [s.id, i])), ist = (...ids) => ids.some(i => stufe === N[i]);
const st = () => STUFEN[stufe], welt = () => !!st().kuehl; let wechsel = 0;
let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function gehe(n, zurueck) {
  const warK = welt(); stufe = n; uhr = 0; seit = performance.now(); if (S?.gw && warK !== welt()) { blick = null; wechsel = 1; } else if (S?.gw) blick = { ...letzt, k: 0 }; if (S) S.dreh.a = S.dreh.b = 0; const s = st();
  if (n < N.druck) E.druck = 0; if (n === N.druck) E.druck = geschafft.druck ? 1 : 0; if (n > N.druck) E.druck = 1; if (n < N.heisser) { E.wasser = 35; E.luft = -7; } if (n === N.heisser) { E.luft = -7; E.wasser = geschafft.wasser ? 55 : 35; } if (n === N.grenze) { E.luft = -7; E.wasser = 35; } if (n === 0) geschafft = {};
  if (zurueck) for (const i in z) if (!s.an[i]) z[i] = 0;
  bereit = !(s.warte && !geschafft[n]) && !(n === N.druck && !geschafft.druck) && !(n === N.heisser && !geschafft.wasser); satz(s.satz || deutung()); werte(); zeige(); if (n === N.druck && geschafft.druck) druckSatz(); if (n === N.heisser && geschafft.wasser) wasserSatz(); if (n === N.schluss) abschluss();
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { start: 'Wärmepumpe erdacht: William Thomson, 1852', mittel: 'Kreis mit Kältemittel: Jacob Perkins, 1834', kreis: 'Kreis mit Kältemittel: Jacob Perkins, 1834', kuehl: 'Kühlen mit diesem Kreis: Jacob Perkins, 1834', grenze: 'Grenze gefunden: Sadi Carnot, 1824' };
function zeige() {
  const s = st(), c = document.body.classList; c.toggle('idle', !stufe); c.toggle('frei', !!s.frei); c.toggle('m-druck', !!s.druck); c.toggle('m-wasser', !!s.wasser); c.toggle('m-anteil', !!s.anteil); c.toggle('m-luft', !!s.luft); for (const i of ['grenze', 'formel', 'kueche']) c.toggle('m-' + i, !!s[i]); c.toggle('m-los', bereit); $('los').textContent = s.knopf || ''; $('los').setAttribute('aria-disabled', !bereit); rufe(); wer(WER[st().id]); weit($('unten'), stufe <= N.schluss ? stufe / N.schluss : null); platz();
}
function rufe() { const a = ist('druck') && E.druck < .03, b = ist('heisser') && E.wasser < 37; $('s1').hidden = !a; $('druck').classList.toggle('ruft', a); $('s2').hidden = !b; $('wasser').classList.toggle('ruft', b); }
function da() { if (bereit) return; bereit = true; zeige(); auftritt($('los')); }
function weiter() { if (!bereit || performance.now() - seit < 400 || st().frei) return; ton.start(); gehe(st().ende ? N.schluss : stufe + 1); }
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (stufe) gehe(ist('grenze', 'kuehl') ? N.schluss : stufe - 1, true); }
const setz = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() {
  const d = P.druecken(E.druck), s = P.strom(E.luft, E.wasser); setz('wp', `${P.zahl(d.p, 1)}${NB}bar`); setz('wt', grad(d.t)); setz('uw', grad(E.wasser)); setz('ul', grad(E.luft)); $('bs').style.width = s * 10 + '%'; setz('zs', `${P.zahl(s, 1)}${NB}kWh`); setz('zl', `${P.zahl(10 - +(s.toFixed(1)), 1)}${NB}kWh`);
  const g = P.mindest(E.luft, E.wasser), W = P.KUEHL; setz('g1', `${P.zahl(s, 1)}${NB}kWh Strom`); setz('g2', `${P.zahl(g, 1)}${NB}kWh Strom`); $('gb1').style.width = s * 15 + '%'; $('gb2').style.width = g * 15 + '%'; const f = `10${NB}kWh · <span class="br"><i>${E.wasser - E.luft}</i><i>${E.wasser + 273}</i></span> = ${P.zahl(g, 1)}${NB}kWh`; if ($('formel').innerHTML !== f) $('formel').innerHTML = f;
  setz('k1', `${W.weg}${NB}W`); setz('k2', `${W.weg + W.strom}${NB}W`); $('kb1').style.width = $('kb2').style.width = W.weg / 3 + '%'; $('kb3').style.flex = 1;
  $('druck').value = E.druck * 100; $('wasser').value = E.wasser; $('luft').value = E.luft; $('druck').setAttribute('aria-valuetext', `${P.zahl(d.p, 1)} bar, ${wort(d.t)}`); for (const i of ['wasser', 'luft']) $(i).setAttribute('aria-valuetext', wort(E[i]));
}
function druckSatz() { const d = P.druecken(E.druck); satz(E.druck < .03 && !geschafft.druck ? st().satz : E.druck < 1 ? d.t < 35 ? 'Seine Teilchen werden schneller, das Kältemittel wird wärmer. Fester!' : `Schon heißer als das Heizwasser mit ${wort(35)}. Noch etwas!` : `Das Kältemittel ist jetzt ${wort(d.t)} heiß, nur durch Zusammendrücken! Dafür braucht der Verdichter Strom.`); }
$('druck').oninput = () => { let v = +$('druck').value / 100; if (v > .95) v = 1; E.druck = v; werte(); rufe(); druckSatz(); if (v === 1 && !geschafft.druck) { geschafft.druck = 1; da(); } }; $('druck').onchange = werte;
function wasserSatz() { const w = E.wasser, m = P.strom(-7, w) / P.strom(-7, 35) - 1; satz(w < 37 ? st().satz : w < 55 ? 'Der Verdichter muss stärker pressen und braucht mehr Strom. Weiter bis 55!' : `Rund ${Math.round(m * 20) * 5}${NB}Prozent mehr Strom für dieselbe Wärme! Darum spart es, mit lauwarmem Wasser zu heizen.`); }
function deutung() { const a = E.wasser - E.luft; return `Die Pumpe hebt die Wärme um ${wort(a)}. ` + (a < 32 ? 'Das ist wenig, sie braucht wenig Strom.' : a < 50 ? 'Je kleiner der Abstand, desto weniger Strom.' : a < 62 ? 'Das kostet schon viel Strom.' : 'Das ist harte Arbeit, sie braucht viel Strom.'); }
$('wasser').oninput = () => { let v = +$('wasser').value; if (ist('heisser')) { if (v > 52) v = 55; } E.wasser = v; werte(); rufe(); if (ist('heisser')) { wasserSatz(); if (v === 55 && !geschafft.wasser) { geschafft.wasser = 1; da(); } } else satz(ist('formel') ? grenzSatz() : deutung()); }; $('wasser').onchange = werte;
const grenzSatz = () => `Im Bruch oben: der Abstand. Unten: das Heizwasser, gezählt ab dem absoluten Nullpunkt.`;
$('luft').oninput = () => { E.luft = +$('luft').value; werte(); satz(ist('formel') ? grenzSatz() : deutung()); };
const BELEGT = `<h2 id="karte-titel">Was ist belegt?</h2><ul><li><b>Es entsteht keine Energie aus dem Nichts.</b> Die Wärme im Haus ist genau die Summe aus Strom und Wärme aus der Luft. Die Luft draußen wird dabei etwas kälter.</li><li><b>Kältemittel:</b> Propan, wie in vielen neuen Geräten. Bei 3${NB}bar kocht es schon bei ${wort(-14)}, bei 13${NB}bar erst bei ${wort(38)}. Drücke und Temperaturen sind mit Stoffdaten von Propan gerechnet.</li><li><b>Strom:</b> angepasst an Prüfwerte von 210 zertifizierten Propan-Wärmepumpen (Daten bis Anfang 2024). Das Abtauen von Eis ist darin enthalten. Die Hälfte der Geräte liegt höchstens rund 6${NB}Prozent daneben, die übrigen mehr.</li><li><b>Im Alltag:</b> Das Fraunhofer-Institut ISE hat Luft-Wärmepumpen in älteren Wohnhäusern vermessen (Bericht 2025). Im Mittel gaben sie übers Jahr 3,4-mal so viel Wärme ab, wie sie Strom brauchten.</li><li><b>Grenze:</b> Sie folgt aus einer Überlegung von Sadi Carnot (1824). Temperaturen zählen dabei ab dem absoluten Nullpunkt, minus 273${NB}Grad.</li><li><b>Kühlschrank:</b> 100${NB}Watt Strom und 200${NB}Watt Wärme sind Beispielwerte.</li><li><b>Vereinfacht:</b> Die 10 Pakete sind gerundet, genauer sind es 6,7 aus der Luft und 3,3 aus Strom, der Ventilator eingerechnet. Echte Verdichter pressen meist mit zwei ineinandergreifenden Spiralen statt mit einem Kolben. Farben und Teilchen sind gedacht. Die Geräte sind frei entworfen.</li></ul>`;
const ERFINDER = [
  ['1824', 'Sadi Carnot', 'findet die Grenze, die keine Wärmemaschine überschreiten kann.'],
  ['1834', 'Jacob Perkins', 'lässt sich den Kreis aus Kochen, Verdichten und Verflüssigen patentieren, um Eis zu machen.'],
  ['1852', 'William Thomson', 'schlägt vor, mit so einer Maschine Häuser zu heizen. Später heißt er Lord Kelvin.'],
  ['1856', 'Peter von Rittinger', 'arbeitet in der Saline Ebensee in Österreich an einer der ersten Wärmepumpen. Sie soll Salzwasser eindampfen.'],
];
const WAHL = `<h2 id="karte-titel">Tiefer gehen</h2><div id="wahl"><button data-n="${N.kuehl}"><b>Der Kühlschrank</b><span>Derselbe Kreis. Kühlt eine offene Tür die Küche?</span></button><button data-n="${N.grenze}"><b>Die Grenze der Physik</b><span>Wie wenig Strom wäre überhaupt möglich?</span></button><button data-n="e"><b>Wer hat es erfunden?</b><span>Die Namen hinter der Wärmepumpe</span></button><button data-n="b"><b>Was ist belegt?</b><span>Quellen, Annahmen, Vereinfachungen</span></button><button data-n="0"><b>Von vorn</b></button></div>`;
function tafel(inhalt) {
  offen = true; const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + inhalt; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; seit = performance.now();
  for (const b of k.querySelectorAll('[data-n]')) b.onclick = () => { if (performance.now() - seit < 350) return; if (b.dataset.n === 'b') return tafel(BELEGT); if (b.dataset.n === 'e') return tafel(`<h2 id="karte-titel">Wer hat es erfunden?</h2>${namen(ERFINDER)}`); weg(); gehe(+b.dataset.n, b.dataset.n === '0'); }; k.focus({ preventScroll: true }); platz();
}
function weg() { offen = false; $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); seit = performance.now(); platz(); }
function zu() { weg(); if (ist('schluss')) return abschluss(); $('tief').focus({ preventScroll: true }); }
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie heizt man mit eiskalter Luft?', antwort: 'Mit einem Stoff, der bei Frost kocht.', punkte: [['luft', 'Beim Kochen holt das Kältemittel Wärme aus der Luft.'], ['druck', 'Zusammengepresst wird es heiß und wärmt das Haus.'], ['anteil', 'Von 10 Teilen Wärme kommen 7 aus der Luft und nur 3 aus Strom.']], mehr: [['frei', 'Selbst ausprobieren'], ['mehr', 'Mehr dazu']] };
function abschluss() { offen = true; const geh = (n, r) => { weg(); gehe(n, r); }; oeffne($('karte'), SCHLUSS, { zurueck: () => geh(N.schluss - 1, true), fertig: heim, frei: () => geh(N.frei), mehr: () => tafel(WAHL) }); platz(); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = offen ? $('karte').getBoundingClientRect() : null, quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), o = !stufe && !quer && ti.height ? ti.bottom + 4 : quer && h <= 520 ? 10 : 52; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4; if (k) { if (quer) r = min(r, k.left); else b = max(k.top, o + 140); } const l = quer && h <= 520 ? 62 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) }; if (F.w === 1) Object.assign(F, frei);
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); if (S) S.ruck = true; });
function bewege(dt) {
  uhr += dt; zeit += dt; const s = st(), a = s.an; if (s.warte && uhr > s.warte && !geschafft[stufe]) { geschafft[stufe] = 1; da(); }
  for (const i in z) { const ziel = a[i] || 0, d = dt / DAUER[i]; z[i] = z[i] < ziel ? min(ziel, z[i] + d) : max(ziel, z[i] - d); }
  const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (blick) { blick.k = min(1, blick.k + dt / 1.6); if (blick.k === 1) blick = null; }
  if (wechsel) { wechsel = max(0, wechsel - dt / .8); if (wechsel < .5 && S.kuehl !== welt()) { S.zeige(welt()); } } $('gl').style.opacity = wechsel ? abs(wechsel * 2 - 1).toFixed(3) : 1;
  { const q = P.kreis(E.luft, E.wasser); S.stell({ ...z, ...E, kalt: q.kalt, gasT: q.gas, heissT: q.heiss, d: P.druecken(E.druck), last: P.strom(E.luft, E.wasser) / 3 }, dt); } ton.lauf(S.kuehl ? 0 : z.fan, max(z.pumpe, z.kolben * E.druck), z.ventil * (ist('auf') ? 1 : .15), E.wasser / 60);
}
function schilder() {
  const k = P.kreis(E.luft, E.wasser), t = (x, art, ort) => [x, art, ort], o = S.punkte; switch (st().id) {
    case 'start': return [t(`draußen ${grad(-7)}`, 'kalt', o.draussen), t('Fußbodenheizung', '', o.bodenvorn), t('Wärmepumpe', '', o.geraet)];
    case 'mittel': return [t(`Kältemittel, flüssig ${grad(k.kalt)}`, 'kalt', o.coilunten), t(`Luft ${grad(-7)}`, '', o.hinten)];
    case 'kochen': return [t(`Kältemittel ${grad(k.kalt)}`, 'kalt', o.coilunten), t(`Luft ${grad(-7)}`, 'heiss', o.hinten)];
    case 'blasen': return [t('im Rohr, vergrößert', '', o.bloben), t(`flüssig ${grad(k.kalt)}`, 'kalt', o.blfl), t('Gas', 'kalt', o.blgas), t('Wärme aus der Luft', 'heiss', o.blunten)];
    case 'hin': return [t(`Kältemittel, Gas ${grad(k.gas)}`, 'kalt', o.saug), t('Verdichter', '', o.verdichter)];
    case 'druck': return [t('im Verdichter, vergrößert', '', o.kolbenoben), t(`Kältemittel ${grad(P.druecken(E.druck).t)}`, E.druck > .5 ? 'heiss' : 'kalt', o.kolbenunten)];
    case 'weiter': return [t(`Kältemittel ${grad(k.heiss)}`, 'heiss', o.heissrohr), t('Verdichter', '', o.verdichter), t('Wärmetauscher', '', o.tauscher)];
    case 'tausch': return [t(`Kältemittel ${grad(k.heiss)}`, 'heiss', o.tkm), t(`Heizwasser ${grad(E.wasser)}`, 'warm', o.twarm), t(`Heizwasser ${grad(E.wasser - 7)}`, 'wasser', o.tkuehl), t('Wärme →', 'waerme', o.twaerme), t(`Kältemittel ${grad(k.fluessig)}`, 'heiss', o.tfl)];
    case 'haus': return [t('Kältemittel', '', o.hxoben), t(`Heizwasser ${grad(E.wasser)}`, 'warm', o.wasser)];
    case 'zu': return [t(`Kältemittel ${grad(k.fluessig)}, 13${NB}bar`, 'heiss', o.vorventil), t('Ventil', '', o.ventil)];
    case 'auf': return [t(`13${NB}bar, ${grad(k.fluessig)}`, 'heiss', o.vorventil), t(`3${NB}bar, ${grad(k.kalt)}`, 'kalt', o.nachventil)];
    case 'stab': return [t('Heizstab', '', o.vstab), t('1 Block = 1 kWh', '', o.voben), t(`10${NB}kWh Strom`, 'strom', o.vs)];
    case 'los': return [t('Luft: 7 Pakete Wärme', 'kalt', o.gluft), t(`${z.los < .25 ? 'flüssig' : z.los < .92 ? 'kocht' : 'Gas'}, ${grad(-14)}`, 'kalt', o.gtopf)];
    case 'eng': return [t('Strom: 3 Pakete', 'strom', o.gstrom), t(`Gas, ${grad(-8 + 73 * z.eng)}`, z.eng > .5 ? 'heiss' : 'kalt', o.gtopf)];
    case 'nah': return [t('Teilchen des Kältemittels', '', o.nteil), t('Heizwasser', 'warm', o.gwasser), t('Wärme', 'warm', o.ghaus)];
    case 'raus': return [t('10 Pakete Wärme', 'warm', o.ghaus), t(`${z.frei < .2 ? 'Gas, ' : z.frei < .85 ? '' : 'flüssig, '}${grad(65 - 27 * min(1, z.frei * 5))}`, 'heiss', o.gtopf), t('Heizwasser', 'warm', o.gwasser)];
    case 'lohnt': return [t('Heizstab', '', o.vstab), t('Wärmepumpe', '', o.vpumpe), t(`10${NB}kWh Strom`, 'strom', o.vs), t(`${LUFT}${NB}kWh aus der Luft`, 'kalt', o.vl), t(`${STROM}${NB}kWh Strom`, 'strom', o.vd)];
    case 'kuehl': return [t(`innen ${grad(5)}`, 'kalt', o.kinnen), t(`Gitter, etwa ${grad(40)}`, 'heiss', o.kgitter), t('Verdichter', '', o.kverd)];
    case 'tuer': return [t('Küche', '', o.kraum), t('Gitter', 'heiss', o.kgitter)];
    case 'kueche': return [t(`hinein ${P.KUEHL.weg}${NB}W`, '', o.kraum), t(`heraus ${P.KUEHL.weg + P.KUEHL.strom}${NB}W`, 'heiss', o.kgitter)];
    default: return [t(grad(k.kalt), 'kalt', o.coillinks), t(grad(k.heiss), 'heiss', o.hxoben), t(grad(E.wasser), 'heiss', o.bodenvorn)]; } }
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); let b = S.sicht(S.kuehl === welt() ? st().sicht : S.kuehl ? 'offen' : 'kreis', w, h, F);
  if (blick) { const k = blick.k * blick.k * (3 - 2 * blick.k); b = { ort: blick.ort.clone().lerp(b.ort, k), ziel: blick.ziel.clone().lerp(b.ziel, k), x: blick.x + (b.x - blick.x) * k, y: blick.y + (b.y - blick.y) * k }; }
  letzt = b; S.setze(b, w, h); S.male(); const feld = $('schilder'), da = !offen && wechsel < .3 && (!blick || blick.k > .8) ? schilder() : [];
  while (feld.children.length < 5) feld.append(Object.assign(document.createElement('div'), { className: 'sch' })); [...feld.children].forEach((e, i) => { const q = da[i]; e.style.visibility = q ? 'visible' : 'hidden'; if (!q) return; if (e.textContent !== q[0]) e.textContent = q[0]; e.className = 'sch ' + q[1]; const p = S.ort(q[2]), r = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(F.x + r, min(F.x + F.w - r, p.x))}px,${max(F.y + 14, min(F.y + F.h - 18, p.y))}px) translate(-50%,-50%)`; });
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = max(1, S.dichte - .5); traege = 0; } }

// ---------- Bedienung ----------
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p || !S) return; S.dreh.a -= (e.clientX - p[0]) * .008; S.dreh.b = max(-.25, min(1, S.dreh.b + (e.clientY - p[1]) * .006)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('back').onclick = $('back2').onclick = zurueck; $('tief').onclick = () => { if (performance.now() - seit > 300) gehe(N.schluss, true); };
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { S = new Szene($('gl')); $('los').disabled = false; satz(STUFEN[0].satz); werte(); zeige(); platz(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
