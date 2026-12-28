// Ablauf: Flamme, Pumpe, einem Liter Wasser folgen, Luft im Zimmer, Warum Wasser, Thermostat, Wettlauf, Ausdehnung, Entlüften, danach frei. Erst lesen, dann läuft der Vorgang. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { auftritt, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, round } = Math, NB = '\u00a0', ton = new Ton(), z0 = P.zahl, grad = (t, n = 0) => `${z0(t, n)}${NB}°C`, wort = t => `${z0(t)}${NB}Grad`, klemme = (x, a = 0, b = 1) => max(a, min(b, x));
const LESE = 2.4;                                                                  // Sekunden zum Lesen, bevor der Vorgang beginnt
let S, stufe = 0, uhr = 0, seit = 0, bereit = true, offen = false, blick = null, frei = null, geschafft = {}, letzt = null, z;
const F = { x: 0, y: 0, w: 1, h: 1 }, E = { tVentil: 16, gefT: 10, rueck: 60, drossel: 0, tank: 40, aussen: 0, stufe: 3 };      // E: was die Regler einstellen
// Zahlen, die weich auf ihr Ziel laufen: [Startwert, Sekunden für 1]. Die mit L warten, bis der Satz gelesen ist
const GROESSE = { flamme: [0, 2.5, 'L'], pumpe: [0, 1.6, 'L'], perle: [0, .7], waerme: [0, 1.5, 'L'], luftkreis: [0, 1.4], wuerfel: [0, 1.4], wuchs: [0, 5, 'L'], ventil: [0, 1.6], stufe: [3, 1.6, 'L'], luft: [0, .05], entl: [0, 9, 'L'], schraube: [0, 1.2, 'L'], ohne: [0, 6, 'L'], wp: [0, 1.8, 'L'], speicher: [0, 1.4], keime: [0, 1.2], warm: [0, 9, 'L'], renn: [0, 14, 'L'], gross: [0, 1.4], front: [0, .16, 'L'] };
const VOLL = 60;                                                                   // Front weit hinter dem Ende: überall ist heißes Wasser angekommen
const STUFEN = [
  { id: 'start', an: {}, satz: `Draußen friert es, im Haus sind es nur noch ${wort(P.KALT)}. Unten im Keller steht der Heizkessel.`, knopf: 'Flamme zünden', sicht: 'ganz' },
  { id: 'flamme', an: { flamme: 1 }, satz: `Hier verbrennt Erdgas. Die heißen Abgase strömen um das Rohr und erhitzen das Wasser darin auf ${wort(P.VOR)}.`, knopf: 'Und die Zimmer?', sicht: 'kessel', warte: 7 },
  { id: 'steht', an: {}, satz: 'Sie bleiben kalt. Das Wasser steht still, und die Wärme bleibt im Keller.', knopf: 'Pumpe einschalten', sicht: 'haus', warte: 2.5 },
  { id: 'pumpe', an: { pumpe: 1, front: 2.2 }, satz: 'In der Pumpe dreht sich ein Schaufelrad. Es schleudert das Wasser nach außen und drückt es ins Rohr.', knopf: 'Einem Liter Wasser folgen', sicht: 'pumpe', warte: 7 },
  { id: 'folgen', an: { perle: 1 }, satz: `Die helle Kugel ist ein Liter Wasser, ${wort(P.VOR)} heiß. Die Pumpe schiebt ihn hinauf ins Wohnzimmer.`, knopf: 'In den Heizkörper schauen', sicht: 'folgen', perl: ['wo0', 'ein', 13] },
  { id: 'abgeben', an: { waerme: 1 }, satz: 'Hier gibt er seine Wärme an das Metall ab, und das Metall gibt sie an die Luft. Achte auf seine Temperatur!', knopf: 'Wie wird der ganze Raum warm?', sicht: 'hk', perl: ['ein', 'aus', 13] },
  { id: 'luft', an: { perle: 0, luftkreis: 1, warm: 1, front: VOLL }, satz: 'Warme Luft dehnt sich aus, wird leichter und steigt auf. Beim Abkühlen sinkt sie wieder. So kreist sie durchs Zimmer.', knopf: 'Wo ist unser Liter Wasser?', sicht: 'raum', warte: 11 },
  { id: 'kreis1', an: { luftkreis: 0, perle: 1 }, satz: 'Abgekühlt fließt er zurück und wird im Kessel wieder heiß. Es ist immer dasselbe Wasser, ein geschlossener Kreis.', knopf: 'Warum gerade Wasser?', sicht: 'haus', warte: 9, perl: ['aus', 'rund', 0] },
  { id: 'wasser', an: { perle: 0, wuerfel: 1, wuchs: 1 }, satz: `Der kleine blaue Würfel ist ein Liter Wasser. Kühlt er um 1${NB}Grad ab, gibt er so viel Wärme ab wie der ganze große Würfel Luft.`, knopf: 'Und wenn es warm genug ist?', sicht: 'wuerfel', warte: 8 },
  { id: 'ventil', an: { wuerfel: 0, ventil: 1 }, satz: 'Dann greift das Thermostat am Heizkörper ein. In seinem Kopf steckt eine Flüssigkeit. Mach das Zimmer wärmer!', knopf: 'Und auf Stufe 5?', sicht: 'ventil', regler: ['tVentil'], ziel: () => E.tVentil >= 21 },
  { id: 'fuenf', an: { stufe: 5 }, satz: `Der Griff zieht die Flüssigkeit nach oben, weg vom Stift. Jetzt geht das Ventil erst bei rund ${wort(P.soll(5))} zu.`, knopf: 'Heizt Stufe 5 schneller?', sicht: 'ventil', regler: ['tVentil'], warte: 5 },
  { id: 'rennen', an: { ventil: 0, stufe: 3, gross: 1 }, satz: `Zwei gleiche Zimmer, beide ${wort(16)} kalt. Links steht das Thermostat auf 3, rechts auf 5. Welches ist zuerst ${wort(20)} warm?`, knopf: 'Aufheizen', sicht: 'oben' },
  { id: 'sieger', an: { renn: 1 }, satz: 'Achte auf die beiden Thermometer!', nachher: `Bis knapp ${wort(20)} liegen beide gleichauf. Stufe${NB}5 heizt nicht schneller, sie hört nur später auf.`, knopf: 'Was macht Hitze mit Wasser?', sicht: 'oben', warte: 16.6 },
  { id: 'gefaess', an: { gross: 0 }, satz: `Heißes Wasser braucht mehr Platz. In allen Rohren zusammen sind hier 150${NB}Liter. Erhitze sie und schau in das rote Gefäß!`, knopf: 'Und ohne dieses Gefäß?', sicht: 'gefaess', regler: ['gefT'], ziel: () => E.gefT >= 54 },
  { id: 'ohne', an: { ohne: 1 }, satz: `Wasser lässt sich kaum zusammendrücken, darum steigt der Druck steil an. Bei 3${NB}bar lässt das Sicherheitsventil Wasser ab.`, knopf: 'Warum gluckert ein Heizkörper?', sicht: 'gefaess', warte: 9 },
  { id: 'blase', an: { ohne: 0, luft: 1 }, satz: 'Weil Luft darin steckt. Sie sammelt sich oben, und dort kommt kein heißes Wasser mehr hin. Oben bleibt er kalt.', knopf: 'Entlüften', sicht: 'hkoben', warte: 2.5 },
  { id: 'entl', an: { entl: 1, schraube: 1 }, satz: 'Eine kleine Schraube auf: Die Luft zischt hinaus, das Wasser steigt nach.', nachher: 'Jetzt kommen Tropfen. Die Luft ist draußen, also Schraube zu. Der Heizkörper wird wieder ganz warm.', knopf: 'Alles zusammen', sicht: 'hkoben', warte: 12.5 },
  { id: 'kreis', an: { luft: 0, entl: 0, schraube: 0, perle: 1 }, satz: 'Die Flamme heizt, die Pumpe treibt das Wasser im Kreis, und jedes Thermostat lässt nur so viel durch, wie sein Zimmer braucht.', knopf: 'Selbst ausprobieren', sicht: 'haus', perl: ['aus', 'rund', 0] },
  { id: 'frei', an: {}, satz: '', sicht: 'haus', regler: ['aussen', 'stufe'], frei: 1, perl: ['aus', 'rund', 0] },
  // Vertiefung, freiwillig
  { id: 'brenn', an: { perle: 0 }, satz: 'Im Abgas steckt Wasserdampf. Er trägt Wärme durch den Schornstein davon. Lass das Heizwasser kühler zurückkommen!', knopf: 'Fertig', sicht: 'brenn', regler: ['rueck'], balken: 'nutz', ziel: () => E.rueck <= 35, ende: 1 },
  { id: 'abgleich', an: { perle: 0 }, satz: 'Durch den nahen Heizkörper rauscht zu viel Wasser, die oberen bekommen zu wenig. Drossle den nahen!', knopf: 'Fertig', sicht: 'verteil', regler: ['drossel'], ziel: () => E.drossel >= .95, ende: 1 },
  { id: 'dusche', an: { perle: 0, speicher: 1 }, satz: 'Auch das Duschwasser wird hier warm. Das Heizwasser bleibt dabei in seinem Rohr. Die beiden mischen sich nie.', knopf: 'Wie heiß muss es sein?', sicht: 'tank', warte: 4 },
  { id: 'keime', an: { keime: 1 }, satz: 'In lauwarmem Wasser vermehren sich Legionellen. Beim Duschen eingeatmet, können sie krank machen. Was hilft?', knopf: 'Fertig', sicht: 'tank', regler: ['tank'], ziel: () => E.tank >= 60 && keimZahl < 2, ende: 1 },
  { id: 'wp', an: { perle: 0, wp: 1 }, satz: 'Eine Wärmepumpe kann denselben Kreis heizen. Pumpe, Rohre und Heizkörper bleiben, nur die Flamme fällt weg.', knopf: 'Vergleichen', sicht: 'wp', warte: 4.5 },
  { id: 'co2', an: {}, satz: 'Mit deutschem Strom entsteht hier rund halb so viel CO₂. So sparsam ist sie aber nur, wenn lauwarmes Heizwasser reicht.', knopf: 'Fertig', sicht: 'wp', balken: 'co2', ende: 1 }];
// Wer hatte die Idee? Zeile unter dem Satz, sobald der Vorgang zu sehen war
const WER = { pumpe: 'Pumpe im Heizungsrohr: Wilhelm Opländer, 1928', abgeben: 'Früher Heizkörper: Franz San Galli, 1857', kreis1: 'Geschlossener Kreis: Angier Perkins, 1831', ventil: 'Thermostatventil: Mads Clausen, 1943', brenn: 'Früher Brennwertkessel: Richard Vetter, um 1980', keime: 'Entdeckt: Joseph McDade, Charles Shepard, 1977' };
const werZeigen = () => wer(bereit && WER[st().id] || '');
const N = Object.fromEntries(STUFEN.map((s, i) => [s.id, i])), st = () => STUFEN[stufe], ist = (...a) => a.includes(st().id);
// Zustand am Ende jedes Schritts. Die Vertiefungen gehen alle vom fertigen Kreis aus
const ENDE = []; { const start = Object.fromEntries(Object.entries(GROESSE).map(([k, v]) => [k, v[0]])); STUFEN.forEach((s, i) => { const vor = !i ? start : ['brenn', 'abgleich', 'dusche', 'wp'].includes(s.id) ? ENDE[N.frei] : ENDE[i - 1]; ENDE.push({ ...vor, ...(s.id === 'gefaess' ? { renn: 0 } : {}), ...s.an }); }); }
const vorher = n => !n ? ENDE[0] : ['brenn', 'abgleich', 'dusche', 'wp'].includes(STUFEN[n].id) ? ENDE[N.frei] : ENDE[n - 1];
let g = { ...ENDE[0] }, perlS = 0, keimZahl = 30, zi = [16, 16, 16], fl = [1, 1, 1], rt = [40, 40, 40];
const RZ = { t: 0, a: 16, b: 16 };

const REGLER = {
  tVentil: { n: 'Luft im Zimmer', a: 16, b: 22, s: .1, wie: v => grad(v, 1), ruf: 'wärmer', ziel: () => E.tVentil < 17 },
  gefT: { n: 'Wasser in den Rohren', a: 10, b: 55, s: 1, wie: v => grad(v), ruf: 'erhitzen', ziel: () => E.gefT < 13 },
  rueck: { n: 'Wasser kommt zurück mit', a: 60, b: 30, s: 1, wie: v => grad(v), ruf: 'kühler', ziel: () => E.rueck > 57 },
  drossel: { n: 'Nahen Heizkörper drosseln', a: 0, b: 1, s: .01, wie: v => `${round(v * 100)}${NB}%`, ruf: 'drosseln', ziel: () => E.drossel < .05 },
  tank: { n: 'Duschwasser im Speicher', a: 30, b: 65, s: 1, wie: v => grad(v), ruf: 'heißer', ziel: () => E.tank < 43 && !geschafft.keimreg },
  aussen: { n: 'Draußen', a: -15, b: 15, s: 1, wie: v => grad(v) }, stufe: { n: 'Thermostate', a: 1, b: 5, s: .5, wie: v => `Stufe ${z0(v, v % 1 ? 1 : 0)}` } };
const PFEIL = '<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', slot = [];
// rueck läuft auf der Schiene umgekehrt: nach rechts wird es kühler
const roh = (k, v) => { const r = REGLER[k]; return r.a < r.b ? v : r.a + r.b - v; };
function reglerZeigen() { const l = st().regler || []; [1, 2].forEach((n, i) => { const k = l[i], f = $('r' + n), e = $('s' + n); f.hidden = !k; slot[i] = k; if (!k) return; const r = REGLER[k]; f.querySelector('label').textContent = r.n; e.min = min(r.a, r.b); e.max = max(r.a, r.b); e.step = r.s; e.value = roh(k, E[k]); e.className = r.ziel ? 'steigt' : ''; f.querySelector('.schieb').innerHTML = (r.ruf || '') + PFEIL; }); rufe(); }
function rufe() { slot.forEach((k, i) => { if (!k) return; const r = REGLER[k], an = !!r.ziel?.() && !geschafft[stufe], f = $('r' + (i + 1)); f.querySelector('.schieb').hidden = !an; $('s' + (i + 1)).classList.toggle('ruft', an); f.querySelector('output').textContent = r.wie(E[k]); $('s' + (i + 1)).setAttribute('aria-valuetext', r.wie(E[k])); }); }
[0, 1].forEach(i => { const e = $('s' + (i + 1)); e.oninput = () => { const k = slot[i]; if (!k) return; let v = roh(k, +e.value); if (k === 'drossel' && v > .93) v = 1; if (k === 'gefT' && v >= 53) v = 55; if (k === 'tank') geschafft.keimreg = 1; E[k] = v; rufe(); sag(); pruefe(); }; e.onchange = () => { if (slot[i]) e.value = roh(slot[i], E[slot[i]]); }; });
function pruefe() { const s = st(); if (s.ziel && !geschafft[stufe] && s.ziel()) { geschafft[stufe] = 1; sag(); da(); } }

let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
// Was gerade zu sehen ist, in höchstens zwei Sätzen
function sag() {
  const s = st(), f = geschafft[stufe]; let t = s.satz;
  if (s.nachher && f) t = s.nachher;
  if (ist('ventil') && (E.tVentil > 16.4 || f)) { const a = P.offen(E.tVentil, 3); t = a >= 1 ? 'Die Flüssigkeit wird warm und dehnt sich aus. Sie schiebt den Kolben nach unten.' : a > .02 ? 'Der Kolben drückt jetzt auf den Stift. Der verengt den Weg, und weniger heißes Wasser kommt durch.' : `Zu! Das Zimmer hat gut ${wort(20)}. Kühlt es ab, zieht sich die Flüssigkeit zusammen, und die Feder öffnet das Ventil wieder.`; }
  if (ist('gefaess') && (E.gefT > 12 || f)) t = E.gefT < 54 ? 'Das Wasser dehnt sich aus und strömt ins Gefäß. Dort drückt es über eine Gummihaut ein Gaspolster zusammen.' : `Aus 150${NB}Litern sind rund 152 geworden. Das Gas gibt nach wie eine Feder, darum steigt der Druck nur wenig.`;
  if (ist('brenn') && (E.rueck < 58 || f)) { const b = P.brennwert(E.rueck); t = b.kondens < .01 ? 'Noch ist das Rohr zu warm, der Dampf zieht ungenutzt davon. Kühler!' : E.rueck > 35 ? 'Am kühlen Rohr wird der Dampf zu Tropfen. Dabei gibt er die Wärme ab, die beim Verdampfen hineinging.' : 'Diese Wärme bleibt jetzt im Haus. Darum heißt es Brennwertkessel, und darum lohnt sich lauwarmes Heizwasser.'; }
  if (ist('abgleich') && (E.drossel > .05 || f)) t = E.drossel < .95 ? 'Was der nahe Heizkörper nicht mehr durchlässt, fließt nach oben. Noch etwas mehr!' : 'Jetzt bekommen alle drei etwa gleich viel, und alle Zimmer sind ähnlich warm. Das heißt hydraulischer Abgleich.';
  if (ist('keime') && geschafft.keimreg) { const k = P.keime(E.tank); t = f && E.tank >= 60 ? `Ab ${wort(60)} sterben sie ab. Darum heizt man den Speicher so heiß, obwohl man viel kühler duscht.` : k > .5 ? `Zwischen 25 und ${wort(45)} fühlen sie sich wohl und werden immer mehr. Heißer!` : k > 0 ? 'Hier vermehren sie sich nur noch langsam. Heißer!' : E.tank < 60 ? 'Sie vermehren sich nicht mehr, sterben aber nur langsam. Noch etwas heißer!' : 'Jetzt sterben sie ab. Warte kurz!'; }
  if (s.frei) { const h = P.haus(E.aussen, E.stufe); t = h.q < 5 ? 'So warm ist es draußen, dass niemand heizen muss. Der Kessel ist aus.' : P.soll(E.stufe) - h.t > 1.6 ? 'Mehr gibt das Heizwasser nicht her: Die Ventile sind ganz offen, wärmer wird es trotzdem nicht.' : E.aussen <= -8 ? 'Je kälter es draußen ist, desto mehr Wärme verliert das Haus, und desto heißer muss das Wasser sein.' : E.stufe >= 3.5 ? 'Wärmere Zimmer verlieren mehr Wärme nach draußen. Das kostet jeden Tag mehr Gas.' : E.stufe <= 2.5 ? 'Kühlere Zimmer verlieren weniger Wärme nach draußen. Das spart jeden Tag Gas.' : 'Stell Kälte und Thermostate ein. Wie viel Gas braucht das Haus an einem Tag?'; }
  satz(t);
}
function gehe(n, zurueck) {
  const sprung = zurueck || abs(n - stufe) > 1; stufe = n; uhr = 0; seit = performance.now(); if (S?.gw) blick = { ...letzt, k: 0 }; if (S) S.dreh.a = S.dreh.b = 0; const s = st(); if (!n) geschafft = {}; if (sprung) g = { ...vorher(n) };
  if (sprung && n && s.id !== 'frei') { g.ventil = ENDE[n].ventil; } if (s.id === 'ventil') E.tVentil = geschafft[n] ? 21 : 16; if (s.id === 'fuenf') { E.tVentil = 21; g.stufe = 3; } if (s.id === 'gefaess') E.gefT = geschafft[n] ? 55 : 10; if (s.id === 'brenn') { E.rueck = 60; geschafft[n] = 0; } if (s.id === 'abgleich') { E.drossel = 0; geschafft[n] = 0; } if (s.id === 'keime') { E.tank = 40; keimZahl = 30; geschafft[n] = geschafft.keimreg = 0; } if (s.id === 'dusche') E.tank = 50; if (s.id === 'frei' && !zurueck) { E.aussen = 0; E.stufe = 3; }
  if (s.id === 'rennen' || s.id === 'sieger') { g.renn = 0; if (s.id === 'sieger') geschafft[n] = 0; } if (s.id === 'entl') { g.entl = g.schraube = 0; geschafft[n] = 0; } if (s.id === 'ohne') g.ohne = 0; if (s.id === 'wasser') g.wuchs = 0; if (s.id === 'luft') g.warm = 0;
  if (S && s.perl) { const w = marken()[s.perl[0]]; if (!(s.id === 'frei' && !sprung)) perlS = w; if (s.id === 'abgeben') g.front = max(g.front, w - S.netz.sKessel); }
  bereit = !((s.warte || s.perl?.[2] || s.ziel) && !geschafft[n]); sag(); zeige();
}
const marken = () => { const k = S.netz; return { wo0: k.sKessel - 1.0, ein: k.sEin - .12, aus: k.sAus + .05 }; };
function zeige() { const s = st(), c = document.body.classList; c.toggle('idle', !stufe); c.toggle('frei', !!s.frei); c.toggle('m-los', bereit); $('los').textContent = s.knopf || ''; $('los').setAttribute('aria-disabled', !bereit); reglerZeigen(); werte(); werZeigen(); platz(); }
function da() { if (bereit) return; bereit = true; $('los').setAttribute('aria-disabled', false); document.body.classList.add('m-los'); rufe(); werZeigen(); platz(); auftritt($('los')); }
function weiter() { if (!bereit || performance.now() - seit < 400 || st().frei) return; ton.start(); gehe(st().ende ? N.frei : stufe + 1); }
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (stufe) gehe(ist('brenn', 'abgleich', 'dusche', 'wp') ? N.frei : stufe - 1, true); }

let wAlt = '', bAlt = ''; const paar = (n, v) => `<span>${n}<b>${v}</b></span>`, strich = (n, v, b, f) => `<span>${n}</span><b>${v}</b><div><i style="width:${b}%;background:${f}"></i></div>`;
function werte() {
  let w = '', b = ''; const s = st(); if (s.frei) { const h = P.haus(E.aussen, E.stufe); w = paar('Zimmer', grad(h.t)) + paar('Heizwasser', h.q < 5 ? 'aus' : grad(h.vor)) + paar('Gas am Tag', `${z0(h.q < 5 ? 0 : h.gas)}${NB}kWh`); }
  if (ist('gefaess', 'ohne') && z) w = (ist('ohne') ? paar('Wasser', grad(10 + 6 * g.ohne)) : paar('Mehr Wasser', `${z0(P.mehr(E.gefT), 1)}${NB}Liter`)) + paar('Druck', `${z0(z.druck, 1)}${NB}bar`);
  if (ist('sieger', 'rennen')) { const m = round(RZ.t * 60 / 5) * 5; w = paar('Zeit', `${Math.floor(m / 60)}${NB}h ${String(m % 60).padStart(2, '0')}${NB}min`) + paar('Stufe 3', grad(RZ.a, 1)) + paar('Stufe 5', grad(RZ.b, 1)); }
  if (s.balken === 'nutz') { const q = P.brennwert(E.rueck).nutz * 100; b = strich('Vom Gas kommt im Heizwasser an', `${z0(q)}${NB}%`, q, '#ff9d4a'); }
  if (s.balken === 'co2') { const v = P.vergleich(); b = `<p>Für 10${NB}kWh Wärme im Haus:</p>` + strich(`Gaskessel: ${z0(v.gas, 1)}${NB}kWh Gas`, `${z0(v.cg, 1)}${NB}kg CO₂`, v.cg * 45, '#ff9d4a') + strich(`Wärmepumpe: ${z0(v.strom, 1)}${NB}kWh Strom`, `${z0(v.cs, 1)}${NB}kg CO₂`, v.cs * 45, '#6db4ff'); }
  if (w !== wAlt) { const neu = !w !== !wAlt; $('werte').innerHTML = wAlt = w; $('werte').hidden = !w; if (neu) platz(); } if (b !== bAlt) { const neu = !b !== !bAlt; $('balken').innerHTML = bAlt = b; $('balken').hidden = !b; if (neu) platz(); }
}
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const BELEGT = `<h2 id="karte-titel">Was ist belegt?</h2>` + li([`<b>Wasser und Luft:</b> 1${NB}Liter Wasser gibt je Grad 4,2${NB}Kilojoule ab. Dafür braucht es knapp 3500${NB}Liter Luft (bei ${wort(20)}).`, `<b>Thermostat:</b> Stufe${NB}3 entspricht rund ${wort(20)}, Stufe${NB}5 rund ${wort(28)}, jede Stufe etwa 4${NB}Grad (Verbraucherzentrale). Dass Stufe${NB}5 nicht schneller heizt, schreibt sie ebenso.`, `<b>Wettlauf:</b> gerechnet für ein Zimmer mit 1500-Watt-Heizkörper bei ${wort(0)} draußen. Wie lange es wirklich dauert, hängt vom Haus ab.`, `<b>Ausdehnung:</b> aus der gemessenen Dichte von Wasser. Von 10 auf ${wort(55)} sind es 1,4${NB}Prozent. Das Gefäß fasst 18${NB}Liter, der Wasserstand darin ist übertrieben gezeichnet.`, `<b>Brennwert:</b> gerechnet für Methan mit 20${NB}Prozent mehr Luft als nötig. Dampf kondensiert dann unter rund ${wort(P.taupunkt())}. Angenommen: Das Abgas ist 5${NB}Grad wärmer als das zurückkommende Wasser. Die Prozentzahl zählt die ganze Energie des Gases samt Wasserdampf (Brennwert). Verluste des Geräts an den Keller fehlen.`, `<b>Legionellen:</b> Sie vermehren sich am besten zwischen 25 und ${wort(45)}, kaum noch über ${wort(55)}, und sterben über ${wort(60)} ab (Robert-Koch-Institut, Gesundheitsämter). Die Stäbchen sind stark vergrößert, ihre Zahl ist nur ein Bild.`, `<b>CO₂:</b> Erdgas 182${NB}Gramm je Kilowattstunde Brennwert, deutscher Strom 344${NB}Gramm (Umweltbundesamt, 2025 geschätzt). Wärmepumpe: 3,4-mal so viel Wärme wie Strom (Fraunhofer ISE, Mittel in älteren Häusern). Förderung und Transport von Gas und Kohle sowie der Bau der Geräte sind nicht enthalten. Billiger im Betrieb ist die Wärmepumpe hier, solange Strom weniger als etwa 3,6-mal so viel kostet wie Gas.`, `<b>Vereinfacht:</b> Rohre dicker als in Wirklichkeit, Farben und Punkte gedacht. Heizkörper wärmen auch durch Strahlung, das ist nicht gezeigt. Echte Kessel starten die Pumpe vor der Flamme. Haus und Geräte sind frei entworfen.`]);
const ERFINDER = [['um 1762', 'Joseph Black', 'fand in Schottland heraus, dass Dampf verborgene Wärme enthält. Darauf beruht der Brennwertkessel.'], ['1831', 'Angier March Perkins', 'meldete in London ein Patent für heißes Wasser in einem geschlossenen Rohrkreis an.'], ['1857', 'Franz San Galli', 'bekam in St. Petersburg ein Patent auf einen Heizkörper. Ob er der Erste war, ist umstritten.'], ['1928', 'Wilhelm Opländer', 'baute in Dortmund eine elektrische Pumpe ins Heizungsrohr ein. Vorher stieg das warme Wasser meist von selbst auf, in dicken Rohren und langsam.'], ['1943', 'Mads Clausen', 'entwickelte in Dänemark das Thermostatventil für Heizkörper. Ab 1952 wurde es verkauft. Manche Quellen nennen erst 1946.'], ['1977', 'Joseph McDade und Charles Shepard', 'entdeckten in den USA die Legionellen, nach vielen Erkrankungen in Philadelphia.'], ['um 1980', 'Richard Vetter', 'entwickelte in Peine einen frühen Brennwertkessel und kämpfte jahrelang um die Zulassung.']];
const LEUTE = `<h2 id="karte-titel">Wer hat es erfunden?</h2>${namen(ERFINDER)}<small>An der Heizung haben viele gearbeitet, hier stehen nur einige. Die Jahre stammen aus Lexika, Museumstexten und Firmengeschichten.</small>`;
const WAHL = `<h2 id="karte-titel">Tiefer gehen</h2><div id="wahl">` + [['brenn', 'Wärme aus dem Abgas', 'Was ein Brennwertkessel besser macht'], ['abgleich', 'Ein Zimmer heiß, eines kalt', 'Der hydraulische Abgleich'], ['dusche', 'Warmes Wasser zum Duschen', 'Speicher und Legionellen'], ['wp', 'Flamme oder Wärmepumpe?', 'Derselbe Kreis, andere Quelle, CO₂']].map(([n, a, b]) => `<button data-n="${N[n]}"><b>${a}</b><span>${b}</span></button>`).join('') + `<button data-n="w"><b>Wer hat es erfunden?</b><span>Namen und Jahre</span></button><button data-n="b"><b>Was ist belegt?</b><span>Quellen, Annahmen, Vereinfachungen</span></button><button data-n="0"><b>Von vorn</b></button></div>`;
function tafel(inhalt) {
  offen = true; const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + inhalt; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; seit = performance.now();
  for (const b of k.querySelectorAll('[data-n]')) b.onclick = () => { if (performance.now() - seit < 350) return; if (b.dataset.n === 'b') return tafel(BELEGT); if (b.dataset.n === 'w') return tafel(LEUTE); zu(); gehe(+b.dataset.n, b.dataset.n === '0'); }; k.focus({ preventScroll: true }); platz();
}
function zu() { offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); $('tief').focus({ preventScroll: true }); platz(); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = offen ? $('karte').getBoundingClientRect() : null, quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), o = !stufe && !quer && ti.height ? ti.bottom + 4 : quer && h <= 520 ? 10 : 52; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4; if (k) { if (quer) r = min(r, k.left); else b = max(k.top, o + 140); } const l = quer && h <= 520 ? 62 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) }; if (F.w === 1) Object.assign(F, frei);
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); if (S) S.ruck = 3; });

function bewege(dt) {
  const s = st(); uhr += dt; const los = uhr > LESE, ziel = ENDE[stufe];
  for (const k in g) { const [, d, art] = GROESSE[k]; if (art && !los && ziel[k] !== vorher(stufe)[k] && !geschafft[stufe]) continue; let v = dt / d; if (k === 'front') v = ziel[k] === VOLL ? dt * 9 : dt * .75; g[k] = g[k] < ziel[k] ? min(ziel[k], g[k] + v) : max(ziel[k], g[k] - v); }
  // Weg des einen Liters
  if (s.perl) { const m = marken(), [, bis, d] = s.perl; if (bis === 'rund') perlS += dt * .95 * (s.frei && P.haus(E.aussen, E.stufe).q < 5 ? 0 : 1); else if (los) { const a = m[s.perl[0]], e = m[bis]; perlS = min(e, perlS + dt * (e - a) / d); g.front = max(g.front, perlS - S.netz.sKessel + .02); if (perlS >= e && !geschafft[stufe]) { geschafft[stufe] = 1; da(); } } }
  if (s.warte && uhr > s.warte && !geschafft[stufe]) { geschafft[stufe] = 1; sag(); da(); }
  if (ist('keime')) { const k = P.keime(E.tank); keimZahl = klemme(keimZahl * exp(dt * k * (k < 0 ? 1.1 : .28)), 0, 150); pruefe(); }
  // Zimmer, Wassertemperaturen, Strömung
  RZ.t = 4 * g.renn; RZ.a = P.wettlauf(RZ.t, 3); RZ.b = P.wettlauf(RZ.t, 5); const h = P.haus(E.aussen, E.stufe), an = s.frei && h.q < 5 ? 0 : 1, vz = [16 + 4 * g.warm, 16 + 4 * g.warm, 16 + 4 * g.warm]; let vor = P.VOR, rueck = P.RUECK, f = [1, 1, 1], r = null, t = vz, kalt = P.KALT;
  if (ist('rennen', 'sieger')) { t = [20, RZ.a, RZ.b]; f = [.6, max(.02, P.offen(RZ.a, 3)), P.offen(RZ.b, 5)]; } if (s.frei) { t = [h.t, h.t, h.t]; vor = max(h.vor, 20); rueck = max(h.rueck, 18); f = f.map(() => an * klemme(h.q / 5000, .3, 1.3)); }
  if (ist('brenn')) { rueck = E.rueck; vor = E.rueck + 15; } if (ist('abgleich')) { const a = P.abgleich(E.drossel); f = a.map(q => q.f); r = a.map(q => q.rueck); t = a.map(q => q.t); } if (ist('gefaess', 'ohne')) { kalt = ist('ohne') ? 10 + 6 * g.ohne : E.gefT; } if (ist('wp', 'co2')) { vor = P.VOR + (45 - P.VOR) * g.wp; rueck = P.RUECK + (35 - P.RUECK) * g.wp; }
  const k = 1 - exp(-dt * 4); for (let i = 0; i < 3; i++) { zi[i] += (t[i] - zi[i]) * (ist('sieger') ? 1 : k); fl[i] += (f[i] - fl[i]) * k; rt[i] += ((r ? r[i] : rueck) - rt[i]) * k; }
  const alt = z, gT = ist('gefaess', 'ohne') ? kalt : rueck, G = P.gefaess(ist('ohne') ? 10 : ist('gefaess') ? E.gefT : 47), S1 = klemme((g.ohne - .5) * 8), dr = G.p + (g.ohne > 0 ? (3.02 - G.p) * klemme(g.ohne / .55) ** 1.4 + S1 * .06 * Math.sin(uhr * 7) : 0), weich = (n, v) => alt ? alt[n] + (v - alt[n]) * k : v, b = P.brennwert(rueck), leer = ist('gefaess', 'ohne');
  z = { ...g, pumpe: g.pumpe * an * (leer ? 0 : 1), flamme: g.flamme * an * (1 - g.wp) * (leer ? 0 : 1), stark: weich('stark', s.frei ? klemme(h.q / 5000, .35, 1.15) : 1), front: leer ? 0 : g.front, kalt, vor: weich('vor', vor), rueck: weich('rueck', rueck), rueckT: rt, fluss: fl, zimmer: zi, luft: g.luft * (1 - klemme((g.entl) * 1.12)), zischt: g.schraube * klemme((1 - g.entl) * 12) * (g.entl > 0 ? 1 : 0), nass: g.entl > .88 && g.entl < 1 ? 1 : 0, schraube: g.schraube * klemme((1 - g.entl) * 12), luftTempo: 1, tVentil: weich('tVentil', E.tVentil), abgas: 1, dampf: weich('dampf', 1 - b.kondens), kondens: weich('kondens', ist('brenn') ? b.kondens : 0), gefT: gT, gefStand: weich('gefStand', .09 + 2.2 * (G.wasser - 1.64) / 18 + .02), druck: g.ohne > 0 ? dr : weich('druck', dr), spritz: S1, tank: weich('tank', E.tank), keimZahl, pumpeT: leer ? kalt : g.front > 1.3 ? vor : kalt, frost: s.frei ? E.aussen < 2 : true, perlS };
  z.keime = g.keime; S.stell(z, dt); werte();
  const kk = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * kk; if (blick) { blick.k = min(1, blick.k + dt / 1.8); if (blick.k === 1) blick = null; }
  ton.lauf(z.flamme * (ist('flamme', 'brenn') ? 1 : .3), z.pumpe * (ist('pumpe') ? 1 : .3), z.pumpe * (ist('pumpe', 'folgen', 'abgeben') ? 1 : .2), max(z.zischt, z.spritz));
}
function schilder() {
  const o = S.P, t = (x, art, ort) => [x, art, ort], T = S.netz.perlT, p = S.netz.perle.position, perle = () => t(`1${NB}Liter, ${grad(T)}`, T > 47 ? 'heiss' : 'kalt', { x: p.x, y: p.y + (ist('folgen') ? .28 : ist('abgeben') ? .13 : .34), z: p.z }); switch (st().id) {
    case 'start': return [t(`draußen ${grad(0)}`, 'kalt', o.draussen), t('Heizkörper', '', o.heizk), t(`innen ${grad(16)}`, 'kalt', o.links), t('Heizkessel', '', o.kessel)];
    case 'flamme': return [t('Flamme', 'heiss', o.brenner), t(`Wasser ${grad(16 + 39 * g.flamme)}`, g.flamme > .8 ? 'heiss' : 'kalt', o.raus), t('Abgas', '', o.abg)];
    case 'steht': return [t('Pumpe, noch aus', '', o.pumpe), t(grad(16), 'kalt', o.wohn), t(grad(16), 'kalt', o.links), t(grad(16), 'kalt', o.rechts)];
    case 'pumpe': return [t('Motor', '', o.motor), t('Schaufelrad', '', o.rad)];
    case 'folgen': return [perle()];
    case 'abgeben': return [perle(), t(`hinaus ${grad(P.RUECK)}`, 'kalt', o.her)];
    case 'luft': return [t('warme Luft, größer gezeichnet', 'heiss', o.decke), t('abgekühlte Luft', 'kalt', o.boden)];
    case 'kreis1': return [perle(), t('Kessel', '', o.kes)];
    case 'wasser': return [t(`${z0(round((1 + 3454 * g.wuchs) / 50) * 50 || 1)}${NB}Liter Luft`, '', o.wuerfel), t(`1${NB}Liter Wasser`, '', o.tropf)];
    case 'ventil': case 'fuenf': return [t('Flüssigkeit', '', o.vfl), t('Stift', '', o.vstift), t(P.offen(z.tVentil, z.stufe) < .03 ? 'Ventil zu' : 'heißes Wasser', 'heiss', o.vwasser), t(`Stufe ${round(z.stufe)}`, 'weiss', o.vkopf)];
    case 'rennen': case 'sieger': return [t('Stufe 3', 'weiss', o.h2), t('Stufe 5', 'weiss', o.h3)];
    case 'gefaess': return [t('Ausdehnungsgefäß', '', o.gef), t('Gas', '', o.gas), t('Wasser', 'kalt', o.wass), t('Druck', '', o.man)];
    case 'ohne': return [t('Gefäß abgesperrt', '', o.gef), t('Druck', '', o.man), t('Sicherheitsventil', 'heiss', o.siv)];
    case 'blase': return [t('Luft', '', o.luftb), t('Wasser', 'heiss', o.unten)];
    case 'entl': return [t('Entlüftungsschraube', '', o.entl), t('Wasser', 'heiss', o.unten)];
    case 'brenn': return [t(z.kondens > .02 ? 'Kondenswasser' : 'kein Kondenswasser', 'kalt', o.kond), t(`${E.rueck > 50 ? 'Dampf im ' : ''}Abgas ${grad(E.rueck + 5)}`, E.rueck > 47 ? 'heiss' : 'kalt', o.abg)];
    case 'abgleich': return ['h1', 'h2', 'h3'].map((n, i) => t(grad(zi[i], 0), zi[i] > 21.6 ? 'heiss' : zi[i] < 18.7 ? 'kalt' : 'gut', [o.wohn, o.links, o.rechts][i]));
    case 'dusche': return [t('Duschwasser', 'kalt', o.tank), t('Heizwasser', 'heiss', o.wendel2), t('zur Dusche', '', o.dusch), t('Kaltwasser', 'kalt', o.kaltw)];
    case 'keime': return [t('Legionellen, stark vergrößert', 'gut', o.tank)];
    case 'wp': case 'co2': return [t('Wärmepumpe', '', o.wp), t('Flamme aus', '', o.kfrei)];
    case 'frei': return [t(`draußen ${grad(E.aussen)}`, E.aussen < 8 ? 'kalt' : '', o.draussen), t(grad(P.haus(E.aussen, E.stufe).t), '', o.wohn)];
    default: return [t('Thermostat', '', o.thermo), t('Pumpe', '', o.pumpu), t('Flamme', 'heiss', o.kes)]; } }
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); let b = S.sicht(st().sicht, w, h, F);
  if (blick) { const k = blick.k * blick.k * (3 - 2 * blick.k); b = { ...b, ort: blick.ort.clone().lerp(b.ort, k), ziel: blick.ziel.clone().lerp(b.ziel, k), x: blick.x + (b.x - blick.x) * k, y: blick.y + (b.y - blick.y) * k, b: blick.b + (b.b - blick.b) * k, u: blick.u + (b.u - blick.u) * k }; }
  letzt = b; S.setze(b, w, h); S.male(); const feld = $('schilder'), da = !offen && (!blick || blick.k > .8) ? schilder() : [];
  while (feld.children.length < 5) feld.append(Object.assign(document.createElement('div'), { className: 'sch' })); [...feld.children].forEach((e, i) => { const q = da[i]; e.style.visibility = q ? 'visible' : 'hidden'; if (!q) return; if (e.textContent !== q[0]) e.textContent = q[0]; e.className = 'sch ' + q[1]; const p = S.ort(q[2].isVector3 ? q[2] : S.P.thermo.clone().set(q[2].x, q[2].y, q[2].z)), r = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(F.x + r, min(F.x + F.w - r, p.x))}px,${max(F.y + 14, min(F.y + F.h - 18, p.y))}px) translate(-50%,-50%)`; });
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && (S.dichte > 1 || S.nach.guete)) { if (S.nach.guete) S.nach.guete = 0; else S.dichte = max(1, S.dichte - .5); traege = 0; } }

// ---------- Bedienung ----------
{ let p = null; const c = $('gl'); c.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (!p || !S) return; S.dreh.a = klemme(S.dreh.a - (e.clientX - p[0]) * .006, -1.1, 1.1); S.dreh.b = max(-.2, min(.9, S.dreh.b + (e.clientY - p[1]) * .005)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('back').onclick = $('back2').onclick = zurueck; $('tief').onclick = () => { if (performance.now() - seit > 300) tafel(WAHL); };
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss); $('werte').hidden = $('balken').hidden = true;
try { S = new Szene($('gl')); $('los').disabled = false; gehe(0); platz(); Object.assign(F, frei); bewege(.001); S.groesse(innerWidth, innerHeight); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
