// Ablauf: anlassen, zünden, der Welle nach vorn folgen, ein Päckchen Luft wegstoßen (Rückstoß), Gas geben, vergleichen, außen und innen mitfliegen, danach frei. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, round, hypot } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, uhr = 0, seit = 0, flug = null, rueck = 0, hebel = 0, warVoll = false, offen = false, bereit = true, blick = null, gezeigt = '';
const M = P.neu(), z = { auf: 0, welle: 0, klar: 0, pfeil: 0, kalt: 1, warm: 1, korn: 0, dunkel: 0, paket: null, stoss: null, rolle: 0, faktor: 100 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
// stufe: 0 Start, 1 Anlasser dreht, 2 Feuer, 3 Welle und Fan, 4 ein Stoß, 5 Gas geben, 6 Vergleich, 7 außen mitfliegen, 8 Verdichter, 9 innen mitfliegen, 10 frei
const STUFEN = [
  { satz: 'Ein Triebwerk, aufgeschnitten. Ganz innen sitzt der Ofen. Wirf ihn an!', knopf: 'Triebwerk anlassen', sicht: 'ganz' },
  { satz: 'Der Anlasser dreht die kleinen Schaufelräder. Sie pressen Luft in die Brennkammer.', knopf: 'Kerosin zünden', sicht: 'innen', warte: 3.2 },
  { satz: 'Es brennt! Heißes Gas schießt nach hinten und dreht die Turbine, wie Wind ein Windrad.', knopf: 'Wohin geht die Kraft?', sicht: 'feuer', warte: 3.6 },
  { satz: 'Eine lange Welle verbindet die Turbine mit dem Fan. So heißt das große Schaufelrad vorn.', knopf: 'Warum schiebt der Fan?', sicht: 'welle', warte: 4.2 },
  { satz: 'Wirfst du auf einem Skateboard einen schweren Ball weg, rollst du rückwärts. Der Fan wirft Luft!', knopf: 'Luft wegwerfen', sicht: 'stoss' },
  { satz: 'Jetzt ohne Pause: Schieb den Hebel ganz nach rechts!', knopf: 'Wer schiebt mehr?', sicht: 'schub', regler: 1 },
  { satz: 'Die kalte Luft! Das Feuer dreht den Fan, und der Fan wirft die Luft nach hinten.', knopf: 'Mit der Luft mitfliegen', sicht: 'schub', anteil: 1 },
  { satz: '', knopf: 'Und die Luft innen?', flug: 'aussen' },
  { satz: 'Acht Schaufelräder pressen die Luft zusammen. Beide Kreise zeigen gleich viel Raum.', knopf: 'Jetzt durch das Feuer', sicht: 'verdichter', regler: 1 },
  { satz: '', knopf: 'Zum Schluss', flug: 'innen' },
  { satz: 'Schieb den Hebel, dreh das Triebwerk mit dem Finger oder flieg noch einmal mit!', sicht: 'schub', regler: 1, anteil: 1, frei: 1 }];
const WEG = { aussen: { dauer: 14, saetze: [[0, 'Verfolge ein Päckchen kalte Luft. Der Fan saugt es an.'], [.24, 'Der Fan gibt ihm Schwung!'], [.42, 'Am Feuer fliegt es außen vorbei. Zehn von elf Teilen Luft nehmen diesen Weg.'], [.72, 'Draußen, viel schneller als vorher. Ihr Rückstoß schiebt das Flugzeug nach vorn.']] },
  innen: { dauer: 20, saetze: [[0, 'Nur einer von elf Teilen fliegt in die Mitte.'], [.31, 'Der Verdichter presst die Luft zusammen, auf das Vierzigfache des normalen Drucks.'], [.53, 'Feuer! Über 1600 Grad, da würde Eisen schmelzen.'], [.63, 'Das Gas dreht die Turbine. So geht der größte Teil der Energie an Verdichter und Fan.'], [.79, 'Mit dem Rest schießt es hinaus und schiebt ein wenig mit.']] } };

let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const st = () => STUFEN[stufe], fliegt = () => flug && flug.k < 1;
function gehe(n, zurueck) {
  stufe = n; uhr = 0; seit = performance.now(); flug = null; z.paket = null; blick = S && S.gw ? { ort: S.k.position.clone(), ziel: letztesZiel.clone(), x: versatz.x, y: versatz.y, fov: S.k.fov, k: 0 } : null; if (S) S.dreh.a = S.dreh.b = 0;
  const s = st(); stoss = marke = null; stoesse = 0; if (n <= 5) { hebel = n === 5 && zurueck ? hebel : 0; warVoll = n === 5 && hebel > .97; } else hebel = 1; $('reg').value = hebel * 100; regler();
  if (zurueck) { M.f = n >= 2 ? 1 : 0; if (n < 3) M.n1 = 0; if (n === 2) uhr = -.4; if (n < 1) M.n2 = 0; }
  if (s.flug) fliege(s.flug); else satz(s.satz); bereit = !s.warte && !s.flug && n !== 5; if (n === 5 && warVoll) bereit = true; zeige();
}
function fliege(art) { flug = { art, k: 0, t: 0 }; hebel = 1; $('reg').value = 100; regler(); satz(WEG[art].saetze[0][1]); }
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Strahltriebwerk: Frank Whittle und Hans von Ohain, 1930er-Jahre', 3: 'Eines der ersten mit Fan: Karl Leist, 1943', 4: 'Kraft und Gegenkraft: Isaac Newton, 1687', 8: 'Verdichter mit Flügeln wie am Flugzeug: Alan Arnold Griffith, 1926' };
function zeige() {
  const s = st(), c = document.body.classList; c.toggle('idle', stufe === 0); c.toggle('frei', !!s.frei && !flug); c.toggle('m-regler', !!s.regler && !flug); c.toggle('m-anteil', !!s.anteil && !flug); c.toggle('m-los', bereit); $('los').textContent = s.frei ? 'Weiter' : stufe === 4 && stoesse ? 'Gas geben' : s.knopf; $('noch').hidden = !(stufe === 4 && stoesse && bereit); $('los').setAttribute('aria-disabled', !bereit); $('schieb').hidden = !(stufe === 5 && hebel < .03); $('reg').classList.toggle('ruft', stufe === 5 && hebel < .03); wer(WER[stufe]); weit($('unten'), s.frei ? null : stufe / FREI); platz();
}
// Ein einzelner Stoß: Luft kommt an, der Fan wirft sie nach hinten, der Rückstoß rollt das Triebwerk nach vorn. Beim Abstoßen läuft die Zeit langsamer.
let stoss = null, stoesse = 0; const SPRUNG = 1.5, KONTAKT = 1.9;
function stossen() { if (stoss) return; seit = performance.now(); stoss = { t: 0, von: z.rolle < -.5 ? 1.5 : z.rolle }; marke = null; bereit = false; satz('Der Fan bekommt die Luft zu fassen …'); zeige(); }
function stossTakt(dt) {
  if (stufe !== 4) { zu_('rolle', 0, .4, dt); z.stoss = null; kraft = 0; return; } if (!stoss) { if (!stoesse) zu_('rolle', 1.5, .5, dt); kraft = 0; z.stoss = null; return; }
  const q = stoss, langsam = q.t > KONTAKT && q.t < KONTAKT + .75; q.t += dt * (langsam ? .24 : 1); const u = q.t - KONTAKT; if (q.t < 1.2 && z.rolle !== q.von) zu_('rolle', q.von, .25, dt); else z.rolle = q.von - SPRUNG * (1 - (1 - min(1, max(0, u) / 2.6)) ** 2.4);
  z.stoss = u < 0 ? q.von - 3.9 + u * 3 : q.von - 3.9 + u * 3 + 2.6 * u * u; kraft = u < 0 ? 0 : min(1, u / .12) * min(1, max(0, (1.35 - u) / .35));
  if (u > 0 && !q.s) { q.s = 1; marke = q.von; ton.wurf(); satz('Er stößt die Luft nach hinten. Genauso stark stößt die Luft ihn nach vorn!'); } if (u > 2.2) { stoss = null; stoesse++; satz('Das ist der <b>Rückstoß</b>: Die Luft fliegt nach hinten, das Triebwerk rollt nach vorn.'); da(); }
}
// Drehung: In der Zeitlupe laufen alle Räder um denselben Faktor langsamer, darum bleibt ihr Verhältnis echt. Wo man die kleinen Räder nah sieht, ist sie langsamer
let echt = false; const faktor = () => echt ? 1 : stufe === 1 || stufe === 2 ? 200 : stufe === 8 || flug && flug.art === 'innen' ? 400 : 100;
let tempoAlt = ''; function tempoText() { const u = P.umdrehungen(M), n = x => x < .05 ? 0 : x < 9.95 ? x.toFixed(1).replace('.', ',') : round(x), t = echt ? `Runden je Sekunde:<br>Fan <b>${n(u.fan)}</b>, Verdichter <b>${n(u.kern)}</b>` : `Räder ${faktor()}-mal<br>langsamer als in echt`; if (t !== tempoAlt) $('tz').innerHTML = tempoAlt = t; }
function stelleTempo(e) { echt = e; $('zl').setAttribute('aria-pressed', !e); $('wi').setAttribute('aria-pressed', e); }
let kraft = 0, marke = null;      // marke: wo die Vorderkante vor dem Stoß stand
function da() { if (bereit) return; bereit = true; zeige(); auftritt($('los')); }
function weiter() {
  if (!bereit || performance.now() - seit < 400) return; ton.start(); if (st().frei) { flug = null; return gehe(10); } if (stufe === 4 && !stoesse) return stossen(); if (stufe === FREI - 1) return abschluss(); if (stufe === 1) ton.zuend(); gehe(stufe + 1);
}
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (offen) return zu(); if (st().frei && flug) return gehe(10); if (stufe) gehe(stufe - 1, true); }
function regler() { const f = P.schub(M.n1); $('reg').style.setProperty('--p', hebel * 100 + '%'); const t = `${round(f.summe)}${NB}kN`; if ($('u').textContent !== t) { $('u').textContent = t; $('reg').setAttribute('aria-valuetext', `${round(f.summe)} Kilonewton`); } const a = P.ANTEIL * f.summe / P.VOLL * 100, h = (1 - P.ANTEIL) * f.summe / P.VOLL * 100; $('bk').style.width = a + '%'; $('bh').style.width = h + '%'; $('zk').textContent = `${round(f.aussen)}${NB}kN`; $('zh').textContent = `${round(f.innen)}${NB}kN`; }
function gas() {
  let v = +$('reg').value / 100; if (v > .94) v = 1; hebel = v; $('schieb').hidden = v >= .03 || stufe !== 5; $('reg').classList.toggle('ruft', v < .03 && stufe === 5); regler(); if (stufe === 8) satz(v < .5 ? 'Weniger Gas, langsamere Räder: Hinten rückt die Luft nicht mehr so eng zusammen.' : 'In dichter Luft steckt viel Sauerstoff. Darum brennt das Kerosin gleich so kräftig!'); if (stufe !== 5) return;
  satz(v < .03 && !warVoll ? st().satz : v < 1 ? 'Der Fan wirft ohne Pause Luft nach hinten. Ihr Rückstoß heißt Schub. Noch mehr!' : 'Jede Sekunde fliegt mehr als eine Tonne Luft nach hinten. Ihr Rückstoß ist der Schub.');
}
const ERFINDER = [
  ['1687', 'Isaac Newton', 'schreibt das Gesetz auf, nach dem jede Kraft eine Gegenkraft hat.'],
  ['1926', 'Alan Arnold Griffith', 'berechnet, wie Schaufeln geformt sein müssen, damit der Verdichter gut arbeitet.'],
  ['1930', 'Frank Whittle', 'meldet in England das Strahltriebwerk zum Patent an. 1937 läuft sein erstes auf dem Prüfstand.'],
  ['1939', 'Hans von Ohain', 'baut in Deutschland unabhängig davon das Triebwerk für das erste Düsenflugzeug, die Heinkel He 178.'],
  ['1943', 'Karl Leist', 'testet bei Daimler-Benz eines der ersten Triebwerke, bei denen ein Teil der Luft außen vorbeiströmt.'],
];
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">Was ist echt?</h2><ul><li>So arbeiten die Triebwerke heutiger großer Verkehrsflugzeuge. Dieses hier ist frei entworfen, der Fan wäre rund 2,7${NB}Meter breit.</li><li>Der Schub ist gerechnet, für volle Kraft am Boden: Luft je Sekunde mal Tempo. Angenommen sind außen ${P.LUFT.aussen}${NB}kg mit ${P.TEMPO.aussen}${NB}m/s, innen ${P.LUFT.innen}${NB}kg mit ${P.TEMPO.innen}${NB}m/s. Fachquellen nennen für die kalte Luft meist 80 bis 90${NB}Prozent des Schubs.</li><li>Gemessen wird Schub wirklich so ähnlich: Auf dem Prüfstand drückt das Triebwerk gegen einen Kraftmesser. Frei rollen wie hier darf es nicht.</li><li>Drehzahlen bei voller Kraft: Fan 43, Verdichter 190 Umdrehungen je Sekunde, so wie bei einem heutigen Großtriebwerk. In der Zeitlupe laufen alle Räder um denselben Faktor langsamer. In Wirklichkeit sieht man nur noch Schleier.</li><li>Vereinfacht: Es gibt zwei Wellen, eine steckt in der anderen. Die vorderste Turbine treibt den Verdichter, die hinteren treiben den Fan. Echte Triebwerke haben mehr Schaufelkränze.</li><li>Druck und Temperatur sind Werte heutiger Triebwerke bei voller Kraft: rund 40-facher Luftdruck, in den Flammen bis etwa 2200${NB}Grad. Auch an der Turbine ist das Gas noch so heiß, dass Eisen schmelzen würde, bei 1538${NB}Grad.</li><li>Teilchen im Verdichter: Ihre Zahl je Raum ist gerechnet. Bei 40-fachem Druck ist die Luft gut zwölfmal so dicht, nicht vierzigmal, weil sie beim Pressen rund 650${NB}Grad heiß wird. Echte Luftteilchen sind unvorstellbar viel kleiner und zahlreicher. Wie der Druck mit dem Gas wächst, ist geschätzt.</li><li>Farben und Striche sind erfunden, Luft ist unsichtbar.</li></ul>`;
  tafelAuf('echt');
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">Wer hat es erfunden?</h2>${namen(ERFINDER)}`; tafelAuf('erf'); }
let tafelVon = 'echt'; function tafelAuf(von) { offen = true; tafelVon = von; const k = $('karte'); k.classList.remove('ende'); k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; k.focus({ preventScroll: true }); seit = performance.now(); platz(); }
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Schiebt das Feuer das Flugzeug an?', antwort: 'Nur ein wenig. Vor allem schiebt kalte Luft.', punkte: [['flamme', 'Das Feuer dreht die Turbine.'], ['rad', 'Eine Welle verbindet sie mit dem Fan, dem großen Rad vorn.'], ['luft', 'Der Fan wirft Luft nach hinten. Das schiebt nach vorn.']], mehr: [['frei', 'Selbst ausprobieren'], ['echt', 'Was ist echt?'], ['erf', 'Wer hat es erfunden?']] };
let amEnde = false; const FREI = STUFEN.length - 1;
function abschluss() {
  amEnde = offen = true; const raus = f => { amEnde = false; zu(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(st().frei ? () => gehe(FREI - 1, true) : null), fertig: heim, frei: () => raus(st().frei ? null : () => gehe(FREI)), echt: tafel, erf: erfinder }); seit = performance.now(); platz();
}
function zu() { if (amEnde) return abschluss(); offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); $(st().frei ? tafelVon : 'los').focus({ preventScroll: true }); platz(); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = offen ? $('karte').getBoundingClientRect() : null, quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), o = stufe === 0 && !quer && ti.height ? ti.bottom + 4 : quer ? h <= 520 ? 10 : 52 : max(112, $('wi').getBoundingClientRect().bottom + 28); let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4; if (k) { if (quer) r = min(r, k.left); else b = max(k.top, o + 140); } const l = quer && h <= 520 ? 62 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) }; if (F.w === 1) Object.assign(F, frei);
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); if (S) S.ruck = true; });

let letztesZiel, versatz = { x: 0, y: 0 };
const zu_ = (n, ziel, t, dt) => { z[n] += (ziel - z[n]) * (1 - exp(-dt / t)); if (abs(z[n] - ziel) < .003) z[n] = ziel; };
function bewege(dt) {
  uhr += dt; const s = st(); if (z.auf < 1 && !document.hidden && zeit > .7) { z.auf = min(1, z.auf + dt / 1.9); if (z.auf === 1) S.ruck = true; } zeit += dt;
  P.schritt(M, dt, { anlasser: stufe >= 1, feuer: stufe >= 2, hebel, fanFrei: stufe >= 3 && (stufe > 3 || uhr > 1.6) }); if (s.warte && uhr > s.warte) da(); if (stufe === 5 && !warVoll && hebel === 1 && M.n1 > .96) { warVoll = true; da(); } if (s.regler || s.anteil) regler();
  if (flug) { const W = WEG[flug.art]; if (M.n1 > .9 || flug.t) flug.t += dt; flug.k = min(1, flug.t / W.dauer); let t = W.saetze[0][1]; for (const [a, x] of W.saetze) if (flug.k >= a) t = x; satz(t); if (flug.k === 1 && !bereit) da(); }
  stossTakt(dt); const ff = flug && flug.art; zu_('welle', stufe === 3 ? 1 : 0, .5, dt); zu_('klar', stufe === 3 ? 1 : 0, .5, dt); zu_('kalt', stufe < 3 || stufe === 4 ? 0 : ff === 'innen' || stufe === 8 ? .15 : ff ? .5 : 1, .4, dt); zu_('warm', stufe === 4 ? 0 : 1, .4, dt); zu_('korn', stufe === 1 || stufe === 2 || stufe === 8 || ff === 'innen' ? 1 : 0, .4, dt); zu_('dunkel', stufe === 8 ? .88 : z.korn ? .55 : 0, .4, dt); z.pfeil = stufe >= 5 && stufe !== 8 && !flug ? P.schub(M.n1).summe / P.VOLL : 0; { const f = Math.log(faktor()), a = Math.log(z.faktor); z.faktor = Math.exp(abs(f - a) < .01 ? f : a + (f - a) * (1 - exp(-dt / .45))); } tempoText(); z.paket = ff ? -7 + 14.5 * flug.k : null;
  const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (blick) { blick.k = min(1, blick.k + dt / 1.5); if (blick.k === 1) blick = null; } S.stell({ ...M, ...z, art: ff }, dt); ton.lauf(M.n1, M.n2, M.f);
}
let zeit = 0;
// Schilder: Punkt am Gerät (x, Radius, Winkel), Versatz des Schilds in Bildpunkten, Farbe
const SCHILD = { 0: { 'großes Schaufelrad': [-3.6, 2.6, 100, 0, -104], Brennkammer: [1.35, 1.15, 88, 44, -92] }, 1: { Verdichter: [-1.1, 1.3, 70, -10, -92], Brennkammer: [1.35, 1.15, 88, 26, -84] }, 2: { Brennkammer: [1.35, 1.15, 88, -18, -92], Turbine: [3.1, 1.45, 60, 26, -96] }, 3: { Fan: [-3.6, 2.6, 100, 0, -96], Welle: [.75, .5, 40, -6, 118], Turbine: [3.3, 1.6, 75, 34, -92] }, 4: {}, 5: { Fan: [-3.6, 2.6, 100, -40, 0] }, 6: { 'kalte Luft': [4.4, 2.7, 90, 14, -40, 'kalt'], 'heißes Gas': [6.6, 1, 90, 10, 60, 'heiss'] }, 8: {}, 10: {} };
// Zwei Lupen am Verdichter: gleich viel Raum vorn und hinten, darin so viele Teilchen, wie die Dichte verlangt. Hinten zittern sie stärker, weil die Luft heiß ist
const PUNKTE = []; for (let i = 1; PUNKTE.length < 64; i++) { const x = (i * .7548776662) % 1 * 2 - 1, y = (i * .5698402910) % 1 * 2 - 1; if (hypot(x, y) < .88) PUNKTE.push([x, y]); }      // gleichmäßig verstreut, egal wie viele man davon nimmt
function lupen() {
  const p = P.druck(M.n2), R = min(62, F.w * .13, F.h * .17), y = F.y + R + 4; let s = ''; for (const [x, r, X, d, f, n] of [[-2.62, 1.3, F.x + R + (F.x > 20 ? 52 : 14), 1, '#6cc4ff', 'normaler Druck'], [.4, 1.17, F.x + F.w - R - 14, P.dichte(p), '#ffb060', `${round(p)}-facher Druck`]]) {
    const a = S.ort(x, r, 1.55), T = P.waerme(d === 1 ? 1 : p), q = Math.hypot(a.x - X, a.y - y) || 1; s += `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${(X + (a.x - X) / q * R).toFixed(1)} ${(y + (a.y - y) / q * R).toFixed(1)}"/><circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="4"/><circle class="lupe" cx="${X}" cy="${y}" r="${R}"/>`;
    for (let i = 0, N = round(5 * d); i < N; i++) { const z = R * .035 * T; s += `<circle class="korn" style="fill:${f}" cx="${(X + PUNKTE[i][0] * R + z * Math.sin(zeit * 9 * T + i * 2.1)).toFixed(1)}" cy="${(y + PUNKTE[i][1] * R + z * Math.cos(zeit * 8 * T + i * 3.7)).toFixed(1)}" r="${(R * .062).toFixed(1)}"/>`; }
    s += `<text class="lt" x="${X}" y="${y + R + 19}" text-anchor="${X < F.x + F.w / 2 ? 'start' : 'end'}" dx="${X < F.x + F.w / 2 ? -R : R}">${n}</text>`;
  } return s;
}
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); let b = flug ? S.flug(flug.art, flug.k, w, h, F) : S.sicht(st().sicht, w, h, F), fov = flug ? 34 : 30; letztesZiel = b.ziel; versatz = { x: b.x, y: b.y };
  if (blick) { const k = blick.k * blick.k * (3 - 2 * blick.k); b = { ort: blick.ort.clone().lerp(b.ort, k), ziel: blick.ziel.clone().lerp(b.ziel, k), x: blick.x + (b.x - blick.x) * k, y: blick.y + (b.y - blick.y) * k }; fov = blick.fov + (fov - blick.fov) * k; letztesZiel = b.ziel; versatz = { x: b.x, y: b.y }; }
  S.setze(b, w, h, fov); S.male();
  const o = {}, zeig = !flug && !offen && (!blick || blick.k > .8) && z.auf > .9, D = zeig ? SCHILD[stufe] || {} : {}; let li = ''; const kl = min(1, F.w / 640 + .25); for (const n in D) { const [x, r, g, dx, dy] = D[n], a = S.ort(x, r, g * Math.PI / 180), X = max(F.x + 48, min(F.x + F.w - 48, a.x + dx * kl)), Y = max(F.y + 16, min(F.y + F.h - 14, a.y + dy * kl)); o[n] = { x: X, y: Y }; li += `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}"/><circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="3.5"/>`; } if (kraft > .02 && !offen) {                                             // zwei gleich lange Pfeile, vom Fan aus nach hinten und nach vorn
      const m = S.ort(-3.45, 2.25, 1.35), e = S.ort(.35, 2.25, 1.35), L = (e.x - m.x) * (.25 + .75 * kraft), pf = (d, f) => `<path class="pf" opacity="${kraft.toFixed(2)}" fill="${f}" d="M${m.x + d * 3} ${m.y - 6}h${d * (L - 22)}v-10l${d * 24} 16l${-d * 24} 16v-10h${-d * (L - 22)}z"/>`; li += pf(1, '#4aa6ff') + pf(-1, '#ffffff'); if (kraft > .5) { o['Stoß auf die Luft'] = { x: m.x + max(L * .55, 74), y: m.y + 36 }; o.Rückstoß = { x: m.x - L * .5, y: m.y - 36 }; }
    }
    if (marke !== null && stufe === 4 && !offen && z.rolle < marke - .12) { const v = x => S.ort(-5.6 + x - z.rolle, 3.65, 1.5), a = v(marke), b = v(z.rolle), y = a.y - 34; li += `<path class="alt" d="M${a.x} ${a.y - 44}V${a.y + 8}M${b.x} ${b.y - 44}V${b.y + 8}"/><path d="M${a.x} ${y}H${b.x + 5}M${b.x + 7} ${y - 5}L${b.x + 1} ${y}L${b.x + 7} ${y + 5}" fill="none"/>`; if (a.x - b.x > 12) o['nach vorn gerollt'] = { x: a.x + 72, y }; }      // Strecke, die es gerollt ist
    if (stufe === 8 && zeig) li += lupen(); $('linien').innerHTML = li; if (zeig && z.pfeil > .12) o.Schub = S.ort(2 - (.7 + 5.6 * z.pfeil) / 2, 5.55, Math.PI / 2);
  beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 14, u: F.y + F.h }); for (const e of $('schilder').children) { e.style.visibility = e.textContent in o ? 'visible' : 'hidden'; const a = D[e.textContent]?.[5]; if (a) e.classList.add(a); }
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = max(1, S.dichte - .5); traege = 0; } }

// ---------- Bedienung ----------
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p || !S || flug) return; S.dreh.a -= (e.clientX - p[0]) * .008; S.dreh.b += (e.clientY - p[1]) * .006; S.dreh.b = max(-.5, min(1.1, S.dreh.b)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('noch').onclick = stossen; $('zl').onclick = () => stelleTempo(false); $('wi').onclick = () => { ton.start(); stelleTempo(true); }; $('back').onclick = zurueck; $('back2').onclick = () => { if (performance.now() - seit > 300) abschluss(); }; $('reg').oninput = gas; $('reg').onchange = () => { $('reg').value = hebel * 100; };
const mit = a => () => { if (performance.now() - seit < 400) return; seit = performance.now(); fliege(a); bereit = false; blick = { ort: S.k.position.clone(), ziel: letztesZiel.clone(), ...versatz, fov: S.k.fov, k: 0 }; zeige(); }; $('fa').onclick = mit('aussen'); $('fi').onclick = mit('innen'); $('echt').onclick = tafel; $('erf').onclick = erfinder; $('neu').onclick = () => gehe(0, true);
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { S = new Szene($('gl')); $('los').disabled = false; satz(STUFEN[0].satz); zeige(); platz(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
