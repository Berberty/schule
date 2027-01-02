// Ablauf: Rakete ansehen, Hülle zu Glas, Teile von unten nach oben, danach frei. Jederzeit antippen, zerlegen, drehen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as T from '../saturn-v/lib/three.module.min.js';
import { Szene } from './szene.js';
import { ladeF1 } from './f1.js';
import { stufen } from './stufen.js';
import { TEILE, HUELLEN, FARBE } from './teile.js';
import { finger, versatz, leiste, schalter } from './glas.js';
import { beschrifte, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, exp, abs, PI } = Math, NB = '\u00a0';
// schritt: 0 Start, 1 Überblick in Glas, 2 bis N + 1 Teile, N + 2 Ende
const N = TEILE.length, ENDE = N + 2; let S, schritt = 0, haut = null, offen = false, seit = 0, zeit = 0, frei = null, zoom = 1, lage = null, zk = 0, zerlegt = false;
const DREH = { a: -.35, b: .1 }, WEG = new T.Vector3(); const gerade = () => { zoom = 1; WEG.set(0, 0, 0); };      // WEG: mit zwei Fingern verschoben
 let markiere, zeigGlas, zeigZerlegt; const teil = () => TEILE[schritt - 2];
const farben = `<div class="farben"><span><i style="background:${FARBE.kerosin}"></i>Kerosin</span><span><i style="background:${FARBE.sauer}"></i>Sauerstoff</span><span><i style="background:${FARBE.wasser}"></i>Wasserstoff</span></div>`;
const WER = { 0: 'Entwickelt unter Leitung von Wernher von Braun, erster Flug 1967', 'j2a': 'Die Idee der Stufen berechnete Konstantin Ziolkowski, 1929', faehre: 'Für die kleine Landefähre kämpfte John Houbolt, 1961', kapsel: 'Leiterin der Flugsoftware für Kapsel und Fähre: Margaret Hamilton' };
function geheZu(n) { schritt = n; haut = null; gerade(); seit = performance.now(); if (n) S.G.glas(true); S.G.waehle(teil()?.[0]); const g = teil()?.[0]; if (g === 'f1' || g === 'j2a' || g === 'j2b') DREH.b = -.12; else if (g === 'ring' || g === 'schub') DREH.b = .5; else if (g === 'kapsel') { DREH.b = .42; DREH.a = -.15; } else DREH.b = .1; zeige(); }
function zeige() {
  const t = teil(), c = document.body.classList; c.toggle('idle', !schritt); c.toggle('ende', schritt === ENDE);
  $('satz').innerHTML = haut ? `<p><b class="teil">${HUELLEN[haut][0]}</b>${HUELLEN[haut][1]}</p>` : t ? `<p><b class="teil">${t[1]}<small>${['Erste Stufe', 'Zweite Stufe', 'Dritte Stufe', 'Raumschiff'][t[3]]}</small></b>${t[4]}</p>` : schritt === 0 ? `<p>111${NB}Meter hoch, 2900${NB}Tonnen schwer. Sie brachte 1969 die ersten Menschen zum Mond.</p>` : schritt === 1 ? `<p>Fast alles ist Tank! Mehr als neun Zehntel des Gewichts sind Treibstoff und Sauerstoff.</p>${farben}` : '<p>Tipp auf jedes Teil, das du genauer sehen willst! Mit zwei Fingern verschiebst und vergrößerst du.</p>';
  $('los').textContent = schritt === 0 ? 'Hülle zu Glas machen' : schritt === 1 ? 'Von unten nach oben' : schritt <= N ? 'Nächstes Teil' : schritt === N + 1 ? 'Alles zeigen' : 'Von vorn'; wer(haut ? '' : WER[t ? t[0] : schritt]); markiere(haut ? null : t?.[0]); zeigGlas(S.G.glasZiel); zeigZerlegt(zerlegt); platz();
}
function weiter() { if (performance.now() - seit < 300) return; if (schritt === ENDE) { zerlegt = false; S.G.glas(false); schritt = 0; DREH.a = -.35; const g = S.G; geheZu(0); g.glas(false); return zeige(); } geheZu(schritt + 1); }
function zurueck() { if (performance.now() - seit < 250) return; if (haut) { haut = null; S.G.waehle(teil()?.[0]); return zeige(); } if (schritt === 1) S.G.glas(false); geheZu(max(0, schritt - 1)); }
function waehle(id) {
  if (!id) { gerade(); if (schritt && (teil() || haut)) geheZu(schritt === ENDE ? ENDE : 1); return; }
  if (HUELLEN[id]) { if (!schritt) return; if (teil()) schritt = 1; haut = id; gerade(); S.G.waehle(id); return zeige(); } geheZu(2 + TEILE.findIndex(t => t[0] === id));
}
function stelleGlas(an) { S.G.glas(an); if (!an) { if (teil()) schritt = 1; haut = null; S.G.waehle(null); } else if (haut) { haut = null; S.G.waehle(null); } zeige(); if (!an) { $('satz').innerHTML = '<p>Die Hülle ist zu. Tipp auf eine Stufe!</p>'; platz(); } }
function stelleZerlegt(an) { zerlegt = S.zerlegtZiel = an; gerade(); if (an) DREH.a = -.12; zeige(); }

const LEUTE = [
  ['1929', 'Konstantin Ziolkowski', 'berechnet in Russland, warum eine Rakete leere Stufen abwerfen muss, um schnell genug zu werden.'],
  ['1961', 'John Houbolt', 'setzt bei der NASA durch, dass nur eine kleine Fähre auf dem Mond landet. Erst dadurch genügt eine einzige Saturn V.'],
  ['1967', 'Wernher von Braun', 'leitet die Entwicklung der Saturn V. Im Zweiten Weltkrieg hatte er die Rakete V2 entwickelt. Zwangsarbeiter mussten sie bauen, im Lager Mittelbau-Dora starben mindestens 12 000 von ihnen.'],
  ['1968', 'Margaret Hamilton', 'leitet die Entwicklung der Flugsoftware für die Kapsel, später für alle Bordprogramme.'],
  ['1960er', 'Tausende Fachleute', 'bauen mit: Boeing die erste Stufe, North American die zweite, Douglas die dritte, IBM den Instrumentenring, Grumman die Landefähre.'],
];
const ECHT = `<ul><li>Maße, Reihenfolge und Lage der Teile folgen der Saturn V von Apollo${NB}11. Höhe: 110,6${NB}Meter.</li><li>Mengen gerundet. Treibstoff und Sauerstoff aller drei Stufen zusammen: rund 2700 von 2900${NB}Tonnen beim Start.</li><li>Die Farben der Flüssigkeiten sind erfunden. Echter Sauerstoff ist blassblau, Kerosin und Wasserstoff sind fast farblos.</li><li>Vereinfacht: Viele Leitungen, Kabel und Streben fehlen. Die Formen in den Triebwerken, im Instrumentenring und im Raumschiff sind frei nachgebaut.</li><li>„Warum drei Stufen?“ ist selbst gerechnet, mit gerundeten Massen und ohne Luft und Schwerkraft. Die nötigen 12${NB}km/s enthalten dafür einen Zuschlag.</li><li>Die Hülle war natürlich nie aus Glas, sondern vor allem aus Aluminium.</li></ul>`;
let tafelVon; function tafel(von, titel, inhalt) { offen = true; tafelVon = von; const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">${titel}</h2>${inhalt}`; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; k.focus({ preventScroll: true }); platz(); }
function zu() { offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); $(tafelVon).focus({ preventScroll: true }); platz(); }

function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = offen ? $('karte').getBoundingClientRect() : null, quer = u.left > w * .3, kopf = document.querySelector('.npm-zeile'), ti = $('titel').getBoundingClientRect(); let o = !schritt && kopf ? kopf.getBoundingClientRect().bottom + 6 : 14; if (schritt && zerlegt && !quer && !teil() && !haut) o = 60; if (!schritt && !quer && ti.height && ti.bottom < h * .4) o = ti.bottom + 4;
  let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 8; if (k) { if (quer) r = min(r, k.left); else b = max(k.top, o + 140); } frei = { x: 0, y: o, w: max(160, r), h: max(120, b - o) };
}
addEventListener('resize', platz);
function ziel() {
  const w = innerWidth, h = innerHeight, t = teil(), id = haut || t?.[0], ganz = !id; let k = S.kasten(id); const n = ['kerosin', 'sauer1', 'sauer2', 'wasser2', 'sauer3', 'wasser3', 'schub'].includes(id);
  const q = S.sicht(k, frei, w, h, DREH.a, DREH.b, zoom, ganz ? 1.04 : id === 'boden' || id === 'ring' ? 1.5 : n || haut ? 1.3 : 1.2, ganz && !zerlegt ? 38 : 30); q.m.add(WEG); return q;
}
function bewege(dt) {
  zeit += dt; const z = zerlegt ? 1 : 0; if (zk !== z) { zk = z > zk ? min(1, zk + dt / 1.9) : max(0, zk - dt / 1.9); S.lege(zk); } S.G.schritt(dt); const q = ziel(), e = 1 - exp(-dt / .3), s = 1 - exp(-dt / .09); if (!lage) lage = q;
  lage.m.lerp(q.m, e); lage.d *= (q.d / lage.d) ** e; lage.fov += (q.fov - lage.fov) * e; lage.x += (q.x - lage.x) * e; lage.y += (q.y - lage.y) * e; lage.a += (q.a - lage.a) * s; lage.b += (q.b - lage.b) * (1 - exp(-dt / .2));
}
// Schilder im Überblick: [x, y, Baugruppe, Versatz in Bildpunkten]
const SCHILD = { 'erste Stufe': [4.9, 22, 0, 74], 'zweite Stufe': [4.9, 56, 1, 74], 'dritte Stufe': [3.2, 78, 2, 74], Raumschiff: [2, 96, 3, 74] };
function zeichne() {
  S.groesse(innerWidth, innerHeight); S.setze(lage, innerWidth, innerHeight); S.male(); const an = !offen && frei.h > 150 && !teil() && !haut && !zerlegt && zk === 0 && zoom === 1 && !WEG.lengthSq(), o = {}; let l = '';
  if (an) for (const n in SCHILD) { const [x, y, g, dx] = SCHILD[n], a = S.ort(x * Math.cos(DREH.a), y, -x * Math.sin(DREH.a), g), X = a.x + dx; o[n] = { x: X, y: a.y }; l += `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}H${X.toFixed(1)}"/><circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="3"/>`; }
  $('linien').innerHTML = l; beschrifte($('schilder'), o, { l: 0, r: frei.x + frei.w, o: frei.y + 8, u: frei.y + frei.h }); for (const e of $('schilder').children) e.style.visibility = e.textContent in o ? 'visible' : 'hidden';
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.1, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; bewege(ganz); zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = max(1, S.dichte - .5); traege = 0; } }

// Verschieben und Zoomen folgen dem Finger sofort, die Kamera läuft nicht hinterher. Der Blickpunkt bleibt an der Rakete, damit man sie nicht verliert
function schieb(x, y) { if (offen || !lage) return; const alt = WEG.clone(), m = ziel().m.sub(WEG); WEG.add(versatz(S.k, lage.d, x, y, innerHeight)); S.kasten().clampPoint(WEG.add(m), WEG).sub(m); lage.m.add(WEG).sub(alt); }
function zoome(f, x, y) { if (offen || !lage) return; const d = lage.d, z = ziel().d; zoom = max(.6, min(teil() || haut ? 6 : 16, zoom * f)); lage.d *= ziel().d / z; const q = 1 - d / lage.d; schieb((x - innerWidth / 2 - lage.x) * q, (y - innerHeight / 2 - lage.y) * q); }
finger($('gl'), { dreh: (x, y) => { DREH.a -= x * .009; DREH.b = max(-.6, min(1.25, DREH.b + y * .006)); }, zoom: zoome, schieb, tipp: (x, y) => { if (offen || !schritt) return; waehle(S.G.treffer(x, y, innerWidth, innerHeight, S.k)); } });
$('los').onclick = weiter; $('back').onclick = zurueck; $('warum').onclick = () => { tafel('warum', 'Warum drei Stufen?', '<div id="wett"></div>'); stufen($('wett')); }; $('erf').onclick = () => tafel('erf', 'Wer hat sie gebaut?', namen(LEUTE)); $('echt').onclick = () => tafel('echt', 'Was ist echt?', ECHT); addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); });
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { S = new Szene($('gl'), await ladeF1(new URL('f1.glb', import.meta.url).href).catch(e => (console.warn(e), null))); markiere = leiste($('leiste'), TEILE.map(t => [t[0], t[1], t[2]]), waehle); zeigGlas = schalter($('glas'), 'Hülle', 'Glas', stelleGlas); zeigZerlegt = schalter($('zerlegt'), 'Zusammen', 'Zerlegt', stelleZerlegt); $('los').disabled = false; zeige(); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
