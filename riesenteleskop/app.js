// Ablauf: Kuppel öffnen, dem Licht folgen, Spiegel aus Stücken zusammensetzen, Lichtnetz im Schwimmbecken, Luft dazu, Laser, verformbarer Spiegel, 16 Jahre um das Schwarze Loch, danach frei. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, KIPPUNG } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, round, floor, PI } = Math, NB = '\u00a0', ton = new Ton();
let S, L, B, stufe = 0, uhr = 0, seit = 0, bereit = true, offen = false, blick = null, voll = false, jahr = 0, gesehen = 0, luftAn = true, ausAn = true, wechsel = null, n = P.ALLE, wellen = 0, nass = false;
const F = { x: 0, y: 0, w: 1, h: 1 }, A = { x: 0, y: 0, d: 0, k: 0, f: P.FELD }; let frei = null, auge = null;      // Fläche für das 3D-Bild und Lage des runden Kamerabilds, jeweils jetzt und Ziel
const RUHE = { tor: 1, schnitt: 1, licht: 0, welle: 0, unruhe: 0, laser: 0, regel: 0, luft: 0, kipp: KIPPUNG.himmel, nah: false, wellen: 0 }, z = { ...RUHE, tor: .5, schnitt: 0 };
// stufe: 0 Start, 1 Licht, 2 Spiegel zusammensetzen, 3 Schwimmbecken, 4 Luft, 5 Laser, 6 dünner Spiegel, 7 Magnete an, 8 sechzehn Jahre, 9 frei
const STUFEN = [
  { satz: `Unter dieser Kuppel wartet ein Spiegel aus 798${NB}Stücken. Öffne ihm den Blick zum Himmel!`, knopf: 'Kuppel öffnen', sicht: 'aussen', z: { tor: .5, schnitt: 0 } },
  { satz: 'Sternenlicht fällt auf den Hauptspiegel. Vier weitere Spiegel lenken es in die Kamera.', knopf: 'Was sieht die Kamera?', sicht: 'licht', z: { licht: 1 }, warte: 3.4 },
  { satz: 'Die Mitte der Milchstraße. Mit nur einem Spiegelstück ist sie ein trüber Fleck. Bau den Spiegel aus!', knopf: 'Aber da ist noch Luft!', sicht: 'spiegel', bild: 'halb', regler: 1, z: {} },
  { satz: 'Luft flimmert, und das kennst du aus dem Schwimmbad. Noch ist das Wasser glatt. Mach Wellen!', knopf: 'Und in der Luft?', sicht: 'becken', regler: 1, z: { nah: 'becken' } },
  { satz: 'Das Teleskop steht am Grund eines Meeres aus Luft. Warme und kalte Luft knicken das Licht genauso, und das Bild zerläuft.', knopf: 'Laser einschalten', sicht: 'luft', bild: 'halb', z: { welle: .7, unruhe: 1, luft: 1 }, warte: 4 },
  { satz: `Laser lassen in 90${NB}Kilometern Höhe Natrium leuchten: künstliche Sterne. An ihnen misst das Teleskop, wie die Luft gerade flimmert.`, knopf: 'Und was hilft dagegen?', sicht: 'laser', z: { laser: 1, luft: 1, kipp: KIPPUNG.laser }, warte: 3.6 },
  { satz: `Der vierte Spiegel! Er ist nur 2${NB}Millimeter dünn und schwebt über Tausenden Magneten.`, knopf: 'Magnete einschalten', sicht: 'nah', bild: 'halb', z: { nah: true, luft: 1 } },
  { satz: `Er verbiegt sich genau gegen die Luft, bis zu 1000-mal in der Sekunde. Die Welle wird glatt, das Bild scharf!`, knopf: 'Was ist dort in der Mitte?', sicht: 'nah', bild: 'halb', z: { nah: true, luft: 1, regel: 1 }, warte: 3.6 },
  { satz: 'Schieb die Jahre voran und verfolge den Stern S2!', knopf: 'Zum Schluss', sicht: 'ganz', bild: 'voll', regler: 1, z: { luft: 1, regel: 1 } },
  { satz: 'Schalte Luft und Ausgleich aus und ein. Was ändert sich bei einem kleinen Spiegel, was bei einem großen?', sicht: 'ganz', bild: 'halb', regler: 1, frei: 1, z: {} }];
const st = () => STUFEN[stufe], jahre = () => stufe === 8, becken = () => stufe === 3;

let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function gehe(k, zurueck) {
  const alt = st(); stufe = k; uhr = 0; seit = performance.now(); const s = st(); if (S && S.gw) blick = { von: { ...lage, ort: S.k.position.clone(), ziel: lage.ziel.clone() }, k: 0 }; if (S) { S.dreh.a = S.dreh.b = 0; }
  if ((alt.z.nah || false) !== (s.z.nah || false)) { wechsel = { t: 0, fertig: false }; blick = null; }
  if (k === 0) { voll = false; gesehen = 0; } if (k === 2 && !zurueck) voll = false; n = k === 2 && !voll ? 1 : P.ALLE; jahr = k === 8 && zurueck ? P.UMLAUF : 0; if (k === 8 && !zurueck) gesehen = 0; if (k === 3) { nass = !!zurueck; wellen = zurueck ? 1 : 0; } if (k === 9) luftAn = ausAn = true;
  $('reg').value = k === 8 ? jahr / P.UMLAUF * 1000 : k === 3 ? wellen * 1000 : n === 1 ? 0 : 1000; regler(); satz(s.satz); if (k === 2 && voll) spiegelSatz(); if (k === 8 && zurueck) jahrSatz(); if (k === 3) beckenSatz(); bereit = k === 2 ? voll : k === 3 ? nass : k === 8 ? gesehen === 1 : !s.warte; if (k === 7 && !zurueck) ton.klang(); zeige(); if (k === 0) { Object.assign(A, { k: 0 }); }
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erstes bekanntes Fernrohr: Hans Lipperhey, 1608', 1: 'Spiegel statt Linse: Isaac Newton, 1668', 2: 'Spiegel aus Stücken: Guido Horn d’Arturo 1952, Jerry Nelson um 1980', 5: 'Künstlicher Stern aus Natrium: Will Happer, 1982', 6: 'Spiegel, der sich verbiegt: Horace Babcock, 1953', 7: 'Spiegel, der sich verbiegt: Horace Babcock, 1953', 8: 'Sternbahn gemessen: Reinhard Genzel und Andrea Ghez, Nobelpreis 2020' };
function zeige() {
  const s = st(), c = document.body.classList; c.toggle('idle', stufe === 0); c.toggle('frei', !!s.frei); c.toggle('m-regler', !!s.regler); c.toggle('m-los', bereit); $('los').textContent = s.knopf || 'Weiter'; $('los').setAttribute('aria-disabled', !bereit); const ruf = rufe(); $('schieb').hidden = !ruf; $('schieb').firstChild.data = jahre() ? 'Jahre' : becken() ? 'mehr Wellen' : 'mehr Stücke'; $('reg').classList.toggle('ruft', ruf); $('rs').querySelector('label').textContent = jahre() ? 'Vergangene Jahre' : becken() ? 'Wellen' : 'Spiegelstücke'; $('sl').setAttribute('aria-pressed', luftAn); $('sa').setAttribute('aria-pressed', ausAn); wer(WER[stufe]); weit($('unten'), s.frei ? null : stufe / FREI); platz();
}
const rufe = () => stufe === 2 && n === 1 || becken() && wellen < .04 && !nass || jahre() && jahr < .3 && !gesehen;
function da() { if (bereit) return; bereit = true; zeige(); auftritt($('los')); }
function weiter() { if (!bereit || performance.now() - seit < 400) return; ton.start(); if (stufe === FREI - 1) return abschluss(); gehe(stufe + 1); }
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (offen) return zu(); if (stufe) gehe(stufe - 1, true); }
const meter = n => P.breite(n).toFixed(n >= P.ALLE ? 0 : 1).replace('.', ',');
function regler() { const v = $('reg').value / 10; $('reg').style.setProperty('--p', v + '%'); const t = jahre() ? jahr.toFixed(1).replace('.', ',') : becken() ? ['glatt', 'sanft', 'kräftig', 'stark'][wellen < .04 ? 0 : wellen < .35 ? 1 : wellen < .75 ? 2 : 3] : `${n}${NB}·${NB}${meter(n)}${NB}m`; if ($('u').textContent !== t) { $('u').textContent = t; $('reg').setAttribute('aria-valuetext', jahre() ? `${t} Jahre` : becken() ? t : `${n} Stücke, ${meter(n)} Meter breit`); } }
function spiegelSatz() { satz(n >= P.ALLE ? `Aus dem Fleck werden Sterne! Das Auge trennt Dinge, so klein wie eine Euromünze in 400${NB}Kilometern.` : n < 25 ? STUFEN[2].satz : n < 330 ? 'Mehr Fläche fängt mehr Licht. Und je breiter der Spiegel, desto feiner das Bild.' : 'Immer schärfer! Alle Stücke arbeiten zusammen wie ein einziger Spiegel. Noch mehr!'); }
function beckenSatz() { satz(wellen < .04 && !nass ? STUFEN[3].satz : wellen < .04 ? 'Glattes Wasser: Das Licht fällt gerade zu Boden und verteilt sich gleichmäßig.' : 'Jede Welle knickt das Licht. Wo Strahlen zusammenlaufen, wird es hell, daneben dunkel: ein tanzendes Netz!'); }
function jahrSatz() { const x = jahr; satz(gesehen ? `Dort sitzt ein Schwarzes Loch, so schwer wie 4${NB}Millionen Sonnen. Sehen kann man nur, wie die Sterne darum kreisen.` : x < 5.5 ? STUFEN[8].satz : x < 7.4 ? 'S2 wird immer schneller. Irgendetwas zieht ihn an!' : x < 9 ? `Kehrtwende, mit über 7000${NB}Kilometern pro Sekunde! Aber um was?` : 'Eine Bahn um einen Punkt, an dem nichts zu sehen ist. Schieb bis zum Ende!'); }
function schiebe() {
  let v = $('reg').value / 1000; if (performance.now() - seit < 350) { $('reg').value = jahre() ? jahr / P.UMLAUF * 1000 : becken() ? wellen * 1000 : Math.sqrt((n - 1) / (P.ALLE - 1)) * 1000; return; } if (v > .965) { v = 1; $('reg').value = 1000; }
  if (jahre()) { jahr = v * P.UMLAUF; if (v === 1 && !gesehen) { gesehen = 1; ton.klang(); da(); } jahrSatz(); }
  else if (becken()) { wellen = v; if (v > .5 && !nass) { nass = true; ton.klang(); da(); } beckenSatz(); }
  else { const a = n; n = P.anzahl(v); if (n !== a) ton.klick(n / P.ALLE); if (stufe === 2) { if (n === P.ALLE && !voll) { voll = true; ton.klang(); da(); } spiegelSatz(); } }
  const ruf = rufe(); $('schieb').hidden = !ruf; $('reg').classList.toggle('ruft', ruf); regler();
}
function schalte(was) { ton.start(); ton.klick(.4); if (was === 'l') luftAn = !luftAn; else ausAn = !ausAn; zeige(); satz(!luftAn ? 'Ohne Luft, wie im Weltraum: Jetzt zählt nur noch, wie breit der Spiegel ist.' : ausAn ? 'Luft und Ausgleich: Der dünne Spiegel macht das Bild fast so scharf wie im Weltraum.' : 'Luft ohne Ausgleich: Mehr Stücke bringen mehr Licht, aber keine schärferen Sterne.'); }
const ERFINDER = [
  ['1608', 'Hans Lipperhey', 'meldet in Den Haag ein Fernrohr zum Patent an. Er bekommt es nicht, denn auch andere kennen die Erfindung.'],
  ['1668', 'Isaac Newton', 'baut das erste Fernrohr mit Spiegel, das gut funktioniert.'],
  ['1952', 'Guido Horn d’Arturo', 'setzt in Bologna einen Spiegel aus vielen Stücken zusammen. Um 1980 plant Jerry Nelson so das erste Riesenteleskop, Keck auf Hawaii.'],
  ['1953', 'Horace Babcock', 'schlägt einen Spiegel vor, der das Flimmern der Luft ausgleicht. Bauen kann ihn damals noch niemand.'],
  ['1982', 'Will Happer', 'hat die Idee mit den künstlichen Sternen. Sie bleibt geheim, bis Renaud Foy und Antoine Labeyrie 1985 Ähnliches vorschlagen.'],
  ['2020', 'Reinhard Genzel und Andrea Ghez', 'erhalten den Nobelpreis für ihre Messungen an den Sternen um das Schwarze Loch, zusammen mit Roger Penrose.'],
];
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">Was ist echt?</h2><ul>
<li><b>Das Teleskop:</b> Vorbild ist das Extremely Large Telescope der Europäischen Südsternwarte ESO in Chile: 39${NB}Meter, 798${NB}Stücke, je 1,4${NB}Meter breit und 5${NB}Zentimeter dick. Es wird noch gebaut. Geplant sind die fertige Kuppel für 2027 und das erste Sternenlicht für März 2029 (Stand Dezember 2026). Unsere Form ist frei entworfen.</li>
<li><b>Das runde Bild</b> ist kein Foto und kein fertiger Film. Dein Gerät rechnet es laufend aus: aus der Form des Spiegels, der Lichtwelle und zufällig bewegter Luft. Die Schärfe stimmt für Infrarotlicht von 2,2${NB}Mikrometern. Nur dieses Licht kommt gut durch den Staub vor der Mitte der Milchstraße. Die Farben sind erfunden.</li>
<li><b>Gedämpft:</b> Ein einziges Stück fängt rund 800-mal weniger Licht. So dunkel könnten wir es nicht zeigen.</li>
<li><b>Die Sterne:</b> Die Bahn von S2 ist gemessen, ein Umlauf dauert 16${NB}Jahre. Die übrigen Sterne sind erfunden, sie folgen aber demselben Gesetz der Schwerkraft. Für diese Messungen, auch mit verformbaren Spiegeln, gab es 2020 den Nobelpreis für Physik (Reinhard Genzel und Andrea Ghez).</li>
<li><b>Luft und Wasser:</b> Im Becken knickt die gewellte Oberfläche das Licht. Luft hat keine solche Oberfläche, dort sind es unzählige warme und kalte Blasen. Beides verbiegt Lichtstrahlen auf die gleiche Art. Das Netz im Becken rechnet dein Gerät aus den Wellen aus.</li>
<li><b>Übertrieben:</b> Das Lichtnetz auf dem Teleskopspiegel gibt es wirklich, es ist aber viel schwächer und feiner. Die Beulen in der Lichtwelle sind in Wirklichkeit nur wenige tausendstel Millimeter hoch, und alles läuft hier in Zeitlupe. Der dünne Spiegel ist 2,4${NB}Meter breit und hat über 5000${NB}Magnete, wir zeigen einige Hundert.</li></ul>
<p><small>Quellen: ESO, Angaben zum ELT und Meldung vom 14.${NB}Oktober 2026; GRAVITY-Messungen der Bahn von S2.</small></p>`;
  tafelAuf('echt');
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">Wer hat es erfunden?</h2>${namen(ERFINDER)}`; tafelAuf('erf'); }
let tafelVon = 'echt'; function tafelAuf(von) { offen = true; tafelVon = von; const k = $('karte'); k.classList.remove('ende'); k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; k.focus({ preventScroll: true }); seit = performance.now(); platz(); }
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Was zeigt ein Spiegel, der 39 Meter breit ist?', antwort: 'Sterne, die um ein Schwarzes Loch kreisen.', punkte: [['ziel', 'Je breiter der Spiegel, desto feiner das Bild.'], ['luft', 'Die Luft flimmert und verwischt das Bild.'], ['welle', 'Ein dünner Spiegel verbiegt sich genau dagegen.']], mehr: [['frei', 'Selbst ausprobieren'], ['echt', 'Was ist echt?'], ['erf', 'Wer hat es erfunden?']] };
let amEnde = false; const FREI = STUFEN.length - 1;
function abschluss() {
  amEnde = offen = true; const raus = f => { amEnde = false; zu(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(st().frei ? () => gehe(FREI - 1, true) : null), fertig: heim, frei: () => raus(st().frei ? null : () => gehe(FREI)), echt: tafel, erf: erfinder }); seit = performance.now(); platz();
}
function zu() { if (amEnde) return abschluss(); offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); $(st().frei ? tafelVon : 'los').focus({ preventScroll: true }); platz(); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > w * .3, niedrig = quer && h <= 520, ti = $('titel').getBoundingClientRect(), o = stufe === 0 && !quer && ti.height ? ti.bottom + 4 : niedrig ? 10 : quer ? 14 : 58; const r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6, l = niedrig ? 62 : 0; const f = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) }, art = st().bild; frei = f;
  if (art) { const neben = f.w > f.h * 1.12; let d, x, y; if (art === 'voll') { d = min(f.w - (neben ? 60 : 26), f.h - 30); x = f.x + f.w / 2; y = f.y + 10 + d / 2 + (f.h - 30 - d) / 2; } else if (neben) { d = min(f.h - 40, f.w * .47); x = f.x + f.w - d / 2 - 22; y = f.y + f.h / 2 - 4; frei = { ...f, w: f.w - d - 34 }; } else { d = min(f.w * .74, f.h * (st().sicht === 'spiegel' || st().frei ? .5 : .46)); x = f.x + f.w / 2; y = f.y + f.h - d / 2 - 18; frei = { ...f, h: f.h - d - 34 }; } auge = { x, y, d }; if (A.k < .02) Object.assign(A, auge); }
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); if (auge) Object.assign(A, auge); if (S) S.ruck = true; });

// ---------- Kamerabild ----------
const roh = document.createElement('canvas'); roh.width = roh.height = P.N; const rx = roh.getContext('2d'), daten = rx.createImageData(P.N, P.N); let still = 0, kenn = '', taktB = 0;
function rechne() {
  const s = st(), l = z.luft, g = 1 - (1 - z.regel) ** 3, bn = stufe >= 2 ? n : P.ALLE, j = P.ANFANG + (stufe === 8 ? jahr : stufe === 9 ? uhr * .8 % 200 : 0), k = [bn, l, g, j].join(); if (k !== kenn || l > .01) { still = 0; kenn = k; } if (still > 5) { if (bn < 260 && ++taktB % 4 === 0) { B.male(daten.data, bn); rx.putImageData(daten, 0, 0); } return; }
  if (B.schritt({ n: bn, luft: l, regel: g, jahr: j })) { still++; B.male(daten.data, bn); rx.putImageData(daten, 0, 0); }
}
function maleBild() {
  const e = $('auge'); e.hidden = A.k < .02; if (e.hidden) return; const D = max(60, round(A.d)), dpr = min(2, devicePixelRatio || 1), c = $('bild'), q = round(D * dpr); if (c.width !== q) c.width = c.height = q; e.style.width = e.style.height = D + 'px'; e.style.transform = `translate(${A.x - D / 2}px,${A.y - D / 2}px) scale(${.8 + .2 * A.k})`; e.style.opacity = A.k;
  const x = c.getContext('2d'), halb = A.f / P.PX, m = q / (2 * halb); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(roh, P.N / 2 - halb, P.N / 2 - halb, 2 * halb, 2 * halb, 0, 0, q, q);
  if (stufe === 8 && z.regel > .9) { const p = ([a, b]) => [q / 2 + a / P.PX * m + m / 2, q / 2 + b / P.PX * m + m / 2], N = 170, k = jahr / P.UMLAUF; x.lineWidth = 1.6 * dpr; x.strokeStyle = '#8fd0ff'; x.setLineDash([]); x.beginPath(); for (let i = 0; i <= N * k; i++) x.lineTo(...p(P.s2(P.ANFANG + i / N * P.UMLAUF))); const [sx, sy] = p(P.s2(P.ANFANG + jahr)), ro = max(8.5 * dpr, 2.7 * m); x.lineTo(sx, sy); x.globalAlpha = .75; x.stroke(); x.globalAlpha = 1; x.beginPath(); x.arc(sx, sy, ro, 0, 7); x.stroke(); x.font = `600 ${17 * dpr}px "Barlow Condensed",sans-serif`; x.fillStyle = '#cfe8ff'; x.textAlign = sx > q * .7 ? 'right' : 'left'; x.fillText('S2', sx + (sx > q * .7 ? -1 : 1) * (ro + 4 * dpr), sy - ro * .8);
    if (gesehen) { const [a, b] = p([0, 0]); x.strokeStyle = x.fillStyle = '#7ff0a8'; x.lineWidth = 2 * dpr; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { x.beginPath(); x.moveTo(a + u * 4 * dpr, b + v * 4 * dpr); x.lineTo(a + u * 11 * dpr, b + v * 11 * dpr); x.stroke(); } x.textAlign = 'center'; x.shadowColor = '#000'; x.shadowBlur = 6 * dpr; const u = q * .2; x.beginPath(); x.moveTo(a, b + 14 * dpr); x.lineTo(a, b + u - 15 * dpr); x.lineWidth = 1 * dpr; x.stroke(); x.fillText('Schwarzes Loch', a, b + u); x.shadowBlur = 0; } }
}

// ---------- Bewegung ----------
let zeit = 0, lage = null; const zu_ = (n, ziel, t, dt) => { z[n] += (ziel - z[n]) * (1 - exp(-dt / t)); if (abs(z[n] - ziel) < .002) z[n] = ziel; };
function bewege(dt) {
  uhr += dt; zeit += dt; const s = st(), soll = { ...RUHE, ...s.z }; if (stufe === 9) { soll.luft = luftAn ? 1 : 0; soll.regel = luftAn && ausAn ? 1 : 0; soll.laser = luftAn && ausAn ? 1 : 0; } const torAlt = z.tor;
  if (soll.tor !== z.tor) { const d = dt * .42; z.tor = z.tor < soll.tor ? min(soll.tor, z.tor + d) : max(soll.tor, z.tor - d); } zu_('schnitt', z.tor > .7 || soll.schnitt < z.schnitt ? soll.schnitt : z.schnitt, .7, dt); zu_('licht', z.tor > .9 ? soll.licht : 0, .5, dt); for (const [k, t] of [['welle', .5], ['unruhe', 1.1], ['laser', .5], ['regel', soll.regel ? .75 : .3], ['luft', .5]]) zu_(k, soll[k], t, dt); zu_('wellen', becken() ? wellen : 0, .5, dt); zu_('kipp', soll.kipp, .8, dt);
  if (wechsel) { wechsel.t += dt; if (wechsel.t > .35 && !wechsel.fertig) { wechsel.fertig = true; z.nah = soll.nah; } if (wechsel.t > .8) wechsel = null; } else z.nah = soll.nah;
  if (s.warte && uhr > s.warte) da(); L.t += dt * (stufe === 6 || stufe === 7 ? .13 : .2); const zeigBild = s.bild && (!wechsel || wechsel.fertig) && uhr > .5; A.k += ((zeigBild ? 1 : 0) - A.k) * (1 - exp(-dt * 7)); if (A.k < .01 && !zeigBild) A.k = 0;
  A.f += ((stufe === 8 ? .29 : P.FELD) - A.f) * (1 - exp(-dt * 2.2));
  const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (auge) for (const i of ['x', 'y', 'd']) A[i] += (auge[i] - A[i]) * k; if (blick) { blick.k = min(1, blick.k + dt / 1.9); if (blick.k === 1) blick = null; }
  S.stell({ ...z, n }, dt); ton.lauf(z.tor !== torAlt ? 1 : 0, z.unruhe + (z.nah === 'becken' ? z.wellen : 0), z.laser);
}
// Schilder: Wort: [x, y, z, kippt mit]
const SCHILD = { 0: { Kuppel: [8.4, 7.2, 3], Hauptspiegel: [0, -1, 1.6, 1] }, 1: { Hauptspiegel: [-3.4, -.6, 2.6, 1], 'zweiter Spiegel': [0, 7.7, 0, 1], Kamera: [8.3, 1.3, 0] }, 2: {}, 3: {}, 4: { 'unruhige Luft': [0, 9.6, 0, 1], Lichtnetz: [0, -.4, 3.9, 1] }, 5: { 'künstliche Sterne': [0, 330, 0, 1] }, 6: { 'verbeulte Welle': [-3, 3.7, 0], 'immer noch verbeult': [3, 3.7, 0], Magnete: [0, -.75, 2.8] }, 7: { 'verbeulte Welle': [-3, 3.7, 0], 'glatte Welle': [3, 3.7, 0], Magnete: [0, -.75, 2.8] }, 9: {} };
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); const sn = wechsel && !wechsel.fertig ? lageSicht : st().sicht; lageSicht = sn; let b = S.sicht(sn, w, h, F); if (blick) { const k = blick.k * blick.k * (3 - 2 * blick.k), v = blick.von, m = (a, c) => a + (c - a) * k; b = { ort: v.ort.clone().lerp(b.ort, k), ziel: v.ziel.clone().lerp(b.ziel, k), x: m(v.x, b.x), y: m(v.y, b.y), fov: m(v.fov, b.fov) }; const d = min(v.ort.length(), S.sicht(sn, w, h, F).ort.length()) * .85; if (b.ort.length() < d) b.ort.setLength(d); }
  lage = b; S.setze(b, w, h); if (!(offen && stufe !== 9)) S.male(); $('blende').style.opacity = wechsel ? max(0, 1 - abs(wechsel.t - .4) / .33) : stufe === 8 ? .62 * A.k : 0; if (A.k > 0) { rechne(); } maleBild();
  const o = {}, zeig = !offen && !wechsel && (!blick || blick.k > .8) && (stufe !== 1 || z.licht > .3) && (stufe !== 4 || z.welle > .5), D = zeig ? SCHILD[stufe] || {} : {}; for (const n in D) o[n] = S.ort(...D[n]); if (o['künstliche Sterne']) o['künstliche Sterne'].y += 46; beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 14, u: F.y + F.h }); for (const e of $('schilder').children) e.style.visibility = e.textContent in o ? 'visible' : 'hidden';
}
let lageSicht = 'aussen', alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.1, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = max(1, S.dichte - .5); traege = 0; } }

// ---------- Bedienung ----------
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p || !S) return; S.dreh.a -= (e.clientX - p[0]) * .008; S.dreh.b = max(-1.2, min(1.4, S.dreh.b + (e.clientY - p[1]) * .006)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('back').onclick = zurueck; $('back2').onclick = () => { if (performance.now() - seit > 300) abschluss(); }; $('reg').oninput = schiebe; $('sl').onclick = () => schalte('l'); $('sa').onclick = () => schalte('a'); $('echt').onclick = tafel; $('erf').onclick = erfinder; $('neu').onclick = () => gehe(0, true);
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { L = new P.Luft(); B = new P.Bild(L); S = new Szene($('gl'), L); $('los').disabled = false; satz(STUFEN[0].satz); zeige(); platz(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
