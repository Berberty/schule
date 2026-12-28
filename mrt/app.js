// Ablauf: Gerät öffnen, Kerne ausrichten, Radiofrequenz treffen, Antwort hören, Schicht wählen, Bild zusammensetzen, warten (Kontrast). Danach freiwillig Klopfen und Kälte. Nichts wird gespeichert.
import * as P from './physik.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { beschrifte, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, sin, cos, PI, exp, hypot, round, floor } = Math, NB = '\u00a0', ton = new Ton(), komma = (x, n) => x.toFixed(n).replace('.', ',');
const Z = { offen: 0, rein: 0, strom: 0, linien: 0, spule: 0, sender: 0, f: 45, signal: 0, klopf: 0 }, F = { x: 0, y: 0, w: 1, h: 1 };
let S, st = 0, uhr = 0, plan = [], bereit = true, frei = null, offen = '', seit = 0, blende = 0, blendeZu = 0, magnet = 0, treffer = false, gezeigt = 0, wahl = .48, links = false, rechts = false, zahl = 1, warte = 5, fertig = false, messung = null, messH = -1, rate = 1, kelvin = 4, muster = null, spur = [], naechste = 0;
const F_VON = 44, F_BIS = 84, ERST = 5, LETZT = 300;                             // Radiofrequenz in MHz, Wartezeit in Millisekunden
const regler = v => { $('rw').value = v; }, wieWeit = () => +$('rw').value;
const ALLE = 'Der türkise Punkt ist der Takt der Radiowelle. Nur die gelben Kerne kreisen genau mit: Sie antworten.';
// Jeder Schritt stellt sein Bild vollständig selbst her. Darum geht „Zurück“ überall.
const SCHRITTE = [
  { ort: 'geraet', sicht: 'vorn', satz: 'MRT heißt Magnetresonanztomograf. In seinem Ring steckt ein gewaltiger Magnet.', knopf: 'Hineinfahren und öffnen', ein() { geraet({}); links = rechts = false; quer = weit = 0; } },
  { ort: 'geraet', sicht: 'innen', satz: 'Drei Arten von Spulen stecken ineinander. Jede hat eine andere Aufgabe.', knopf: 'In den Körper hineinzoomen', ein() { geraet({ offen: 1, rein: 1, strom: 1, linien: 1 }); if (vonHinten) zeigeTeil(3); } },
  { ort: 'kerne', sicht: 'kerne', satz: 'In uns steckt viel Wasser. Jeder Wasserstoffkern darin ist ein winziger Magnet. Sie zeigen kreuz und quer.', knopf: 'Magnet einschalten', ein() { kerne(0); magnet = 0; } },
  { ort: 'kerne', sicht: 'kerne', satz: 'Die Radiospule sendet Wellen. Findest du die Frequenz, bei der die Kerne mitmachen?', knopf: 'Sender aus und lauschen', regler: 'Radiofrequenz', wartet: () => !treffer, ein() { kerne(1); treffer = false; Z.f = F_VON; Z.spule = 1; Z.sender = 1; regler(0); wertZeigen(); } },
  { ort: 'kerne', sicht: 'kerne', satz: 'Der Sender ist aus. Jetzt funken die Kerne selbst, und die Spule fängt es auf!', knopf: 'Woher kommt das Signal?', streifen: 'Signal der Kerne', nochmal: 'Noch einmal', ein() { kerne(1); S.sp.kipp = PI / 2; Z.spule = 1; spur = []; } },
  { ort: 'kopf', sicht: 'kopf', satz: 'Zum Scheitel hin macht eine Feldspule das Feld stärker: Dort kreisen die Kerne schneller. Fahr durch die Schichten!', knopf: 'Bild genauer ansehen', regler: 'Radiofrequenz', wartet: () => !(links && rechts), ein() { regler((wahl - P.U) / (P.O - P.U)); schichtZeigen(true); if (links && rechts) satz(ALLE); else links = rechts = false; } },
  { ort: 'kopf', sicht: 'monitor', satz: 'Die Schicht, vom Scheitel aus gesehen. Alles darin funkt im selben Ton: Was kommt von links, was von rechts?', knopf: 'Als Bild zeigen', regler: 'Spalte', streifen: 'Was die Antenne hört', wartet: () => quer && weit < .93, ein() { bereite(); spalteNeu(); } },
  { ort: 'kopf', sicht: 'monitor', satz: 'Jede Spalte wird so hell, wie sie laut war. Was darin oben und was unten liegt, weiß man noch nicht.', knopf: 'Noch schmalere Streifen', streifen: 'Helligkeit entlang der türkisen Linie', ein() { zahl = 1; legeNeu(); } },
  { ort: 'kopf', sicht: 'monitor', satz: 'Jede weitere Messung bringt noch schmalere Streifen. Nimm mehr dazu und schau auf die Kanten!', knopf: 'Was macht den Kontrast?', regler: 'Messungen', streifen: 'Helligkeit entlang der türkisen Linie', wartet: () => zahl < 200, ein() { bereite(); zahl = 2 * ERSTE + 1; regler(Math.log(zahl) / Math.log(P.N)); messungZeigen(); } },
  { ort: 'kopf', sicht: 'monitor', satz: 'Gewebe enthalten verschieden viel Wasser, und ihr Signal verklingt verschieden schnell. Warte länger!', knopf: 'Fertig!', regler: 'Wartezeit', streifen: ' ', farben: true, wartet: () => !fertig, ein() { warte = ERST; fertig = false; regler(0); warteZeigen(); } },
  // Vertiefung, freiwillig vom Ergebnis aus
  { ort: 'geraet', sicht: 'spule', satz: 'Für jede Messung wird der Strom in der Feldspule umgeschaltet. Im starken Feld ruckt sie dabei: Sie klopft. Schalte schneller!', knopf: 'Zum Ergebnis', regler: 'Umschalten', tief: true, ein() { geraet({ offen: 1, rein: 1, strom: 1 }); rate = 1.5; regler(0); klopfZeigen(); } },
  { ort: 'geraet', sicht: 'kalt', satz: 'So kalt hat der Draht der Magnetspulen keinen Widerstand: Der Strom kreist von selbst weiter. Mach es wärmer!', knopf: 'Zum Ergebnis', regler: 'Temperatur', tief: true, ein() { geraet({ offen: 1, rein: 1, strom: 1, linien: 1 }); kelvin = 4; regler(0); kaltZeigen(); } },
];
// Wer hatte die Idee? Eine Zeile je Schritt
const WER = { 0: 'In der Klinik: Team John Mallard, 1980', 3: 'Radiowellen: Isidor Isaac Rabi, 1938', 4: 'Signal: Felix Bloch, Edward Purcell, 1946', 5: 'Schichtwahl: Peter Mansfield, 1974', 6: 'Ort: Paul Lauterbur, 1973', 7: 'Muster: Kumar, Welti und Ernst, 1975', 8: 'Feldstöße: Edelstein, Hutchison, 1980', 9: 'Abklingen: Raymond Damadian, 1971' };
const LETZTER = 9, FADEN = { 2: 0, 3: 1, 4: 2, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3 };      // zu welchem der vier Schritte des Prinzips die Seite gerade gehört
// Die drei Spulen einzeln: Dauerfeld, kurze Zusatzfelder, Radiowellen
let teil = 0, vonHinten = false, teilAlt = 0; const TEILE = [['', 'Was macht welche?', ' '], ['Die Magnetspulen: ein Feld, rund <span style="white-space:nowrap">30.000-mal</span> so stark wie das der Erde. Es ist immer an und richtet die Kerne aus.', 'Weiter: Feldspulen', 'Magnetfeld: immer an'], ['Die Feldspulen: Sie machen das Feld für kurze Zeit an einem Ende etwas stärker. So verraten die Kerne ihren Ort.', 'Weiter: Radiospule', 'Zusatzfeld: kurze Stöße'], ['Die Radiospule regt an: Ihre Radiowellen kippen die Kerne. Danach lauscht sie auf die Antwort.', '', 'Erst senden, dann lauschen']];
function zeigeTeil(n) { teil = S.teil = n; S.teilT = teilAlt = 0; Z.linien = n < 2 ? 1 : 0; satz(TEILE[n][0] || SCHRITTE[1].satz); zeige(); }
function malTeil() {
  const [x, w, h] = leinen(), T_ = 4.4, X = t => 8 + t / T_ * (w - 16), m = h - 10, H = h - 38, zieh = (a, b, f, farbe) => { x.strokeStyle = farbe; x.lineWidth = 2.6; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= 240; i++) { const t = a + (b - a) * i / 240; x.lineTo(X(t), f(t)); } x.stroke(); }, mitte = 24 + (h - 30) / 2, A = (h - 34) / 2;
  if (teil === 1) zieh(0, T_, () => m - H, '#7db9ff'); else if (teil === 2) zieh(0, T_, t => mitte - A * S.constructor.stoss(t), '#c08bff'); else { zieh(0, T_, () => mitte, '#33478a'); zieh(0, 1.1, t => mitte - A * sin(PI * t / 1.1) * sin(t * 62), '#4fe0ff'); zieh(1.6, 4.2, t => mitte - A * .55 * exp(-(t - 1.6) * 1.1) * sin((t - 1.6) * 40), '#ffc52e'); }
  x.strokeStyle = '#ffffffaa'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(S.teilT), 22); x.lineTo(X(S.teilT), h - 4); x.stroke();
}
function geraet(o) { teil = S.teil = 0; Object.assign(Z, { offen: 0, rein: 0, strom: 0, linien: 0, klopf: 0 }, o); }
function kerne(feld) { S.sp.neu(); S.sp.feld = feld; Object.assign(Z, { spule: 0, sender: 0, signal: 0 }); }
let satzJetzt = ''; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function gehe(n) {
  const a = SCHRITTE[st], b = SCHRITTE[n]; st = n; plan = []; bereit = false; gezeigt = 0; if (n !== 1) vonHinten = false; Z.klopf = 0; ton.summ(300, 0); ton.klopf(0, 0); satz(b.satz); const da = () => { bereit = true; zeige(); if (nachholen) { nachholen = false; $('rw').dispatchEvent(new Event('input')); } }; nachholen = false;
  if (a.ort === b.ort && S.ort_ === b.ort) { b.ein(); zeige(); const gleich = a.sicht === b.sicht; if (gleich) S.zurueckdrehen = true; else S.fahr(b.sicht, n === 1 ? 2.6 : 1.8); blendeZu = 0; spaeter(gleich ? .3 : n === 1 ? 2.3 : 1.5, da); }
  else { zeige(); const nah = o => ({ geraet: 'nah', kerne: 'kernenah', kopf: 'kopfnah' })[o]; S.fahr(nah(S.ort_), 1.1); spaeter(.6, () => { blendeZu = 1; }); spaeter(1.05, () => { S.zeige(b.ort); b.ein(); zeige(); S.fahr(nah(b.ort), 0); S.fahr(b.sicht, 1.4); blendeZu = 0; }); spaeter(2.2, da); }
}
const wartet = () => !!SCHRITTE[st].wartet?.();
function zeige() {
  const s = SCHRITTE[st], e = $('eins'), b = document.body.classList, w = wartet(), an = st === 2 && magnet, trenn = st === 6 && !quer, legt = st === 7 && lege < ERSTE, t = w ? NB : an ? 'Radiowelle dazu' : st === 1 && teil < 3 ? TEILE[teil][1] : trenn ? 'Töne trennen' : legt ? lege ? 'Nächstes Muster' : 'Oben und unten trennen' : s.knopf, nm = an ? 'Magnet aus' : s.nochmal; if (e.textContent !== t) seit = performance.now(); e.textContent = t; e.style.visibility = w ? 'hidden' : ''; e.setAttribute('aria-disabled', !bereit || st === 7 && legeT < DAUER || st === 6 && !!quer && querT < 1); S.linie.visible = st === 8 || st === 7 && legeT > .9; S.kernreihe.visible = st === 7 && !!auf; b.toggle('ruhig', st === 6); $('regler').hidden = !s.regler || trenn; $('rl').textContent = s.regler || ''; const str = st === 1 && teil ? TEILE[teil][2] : s.streifen; $('streifen').hidden = !str; $('ks').textContent = str || ''; $('farben').hidden = !s.farben; $('noch').hidden = !nm; $('noch').textContent = nm || ''; $('noch').setAttribute('aria-disabled', !bereit); $('rw').disabled = false; $('zurueck').hidden = st === 0; b.toggle('idle', st === 0); wer(st === 1 && teil === 2 ? 'Idee: Paul Lauterbur, 1973' : WER[st] || ''); const f = FADEN[st]; $('faden').hidden = f === undefined; [...$('faden').children].forEach((q, i) => { q.className = i < f ? 'da' : i === f ? 'jetzt' : ''; if (i === f) q.setAttribute('aria-current', 'step'); else q.removeAttribute('aria-current'); }); hinweis(); platz();
}
const PF = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function hinweis() {
  const e = $('schieb'), v = wieWeit(), r = !SCHRITTE[st].regler ? 0 : st === 3 ? treffer ? 0 : Z.f < P.F0 ? 1 : -1 : st === 5 ? !rechts ? 1 : !links ? -1 : 0 : st === 6 ? quer && weit < .93 ? 1 : 0 : st === 8 ? zahl < 200 ? 1 : 0 : st === 9 ? fertig ? 0 : 1 : gezeigt ? 0 : 1; $('rw').classList.toggle('ruft', !!r); e.hidden = !r || r > 0 && v > .66 || r < 0 && v < .34; if (e.hidden) return; const x = `calc(19px + (100% - 38px)*${v})`;
  e.innerHTML = r > 0 ? `schieben<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" ${PF}` : `<svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" ${PF}zurück`; e.style.left = r > 0 ? `calc(${x} + 27px)` : 'auto'; e.style.right = r > 0 ? 'auto' : `calc(100% - ${x} + 27px)`;
}
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = st === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Anzeigen der einzelnen Schritte ----------
function wertZeigen() { $('wert').textContent = `${komma(Z.f, 1)}${NB}MHz`; $('rw').setAttribute('aria-valuetext', `${komma(Z.f, 1)} Megahertz`); }
const puffer = new Float32Array(P.N * P.N);
function schichtZeigen(neu) {
  const h = P.U + wieWeit() * (P.O - P.U); wahl = h; $('wert').textContent = `${komma(P.frequenz(h), 3)}${NB}MHz`; $('rw').setAttribute('aria-valuetext', $('wert').textContent); if (!neu && P.stufe(h) === P.stufe(S.h)) { S.scheibe.position.x = h * S.E; return; } S.zeigeBild(P.bild(P.schicht(h), 40, puffer), 1.25); S.zeigeScheibe(h);
}
function bereite() { const h = P.stufe(max(.63, min(.66, wahl))); if (messH !== h) { messung = new P.Messung(P.bild(P.schicht(h), 40)); messH = h; } }      // Schicht mit Hirnkammern, von ihnen spricht der Text
const kv = () => $('kurve');
function leinen() { const c = kv(), r = c.getBoundingClientRect(), d = min(2, devicePixelRatio || 1), w = max(2, round(r.width * d)), h = max(2, round(r.height * d)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w / d, h / d]; }
// Legt Muster für Muster auf das Bild: erst farbig zeigen, dann aufaddieren. Muster k steckt in den Messungen 2k und 2k + 1.
const DAUER = 4; let lege = 0, legeT = 9, auf = 1, basis = null, staerke_ = 1; const LINIE = round(P.N * .42), ERSTE = 5;
function legeNeu() { bereite(); lege = 0; legeT = 0; auf = 0; S.verdreht = 0; S.linie.position.x = (LINIE / P.N - .5) * 5.1; profil(); malLinie(); }
function legeWeiter() {
  basis = Float32Array.from(messung.bis(2 * lege + 1)); lege++; muster ||= new Float32Array(P.N * P.N); messung.muster(2 * lege, muster); staerke_ = 1e-6; for (let i = 0; i < muster.length; i++) { muster[i] *= 2; if (abs(muster[i]) > staerke_) staerke_ = abs(muster[i]); } legeT = 0; zahl = 2 * lege + 1;
  satz(['Vor der Messung verdreht ein kurzer Feldstoß die Kerne, unten mehr als oben. Das gibt Streifen: Orange heller, Blau dunkler.', 'Stärkerer Stoß, schmalere Streifen. Wieder: Orange heller, Blau dunkler.', 'Passen die Streifen zum Kopf, ist die Antwort laut. Oben und unten zeichnet sich schon ein Rand ab.', 'Breite Streifen formen das Grobe, schmale das Feinere.', 'Die türkise Kurve nähert sich der weißen. Für scharfe Kanten fehlen noch viel schmalere Streifen!'][lege - 1]); ton.tock(); zeige();
}
function legeLauf(dt) {
  if (legeT > DAUER) return; const vor = legeT, weich = k => { k = max(0, min(1, k)); return k * k * (3 - 2 * k); }; legeT += dt; const t = legeT;
  if (!lege) { if (auf) return; const k = weich((t - 1.6) / 1.9); S.zeigeZeile({ hoehe: messH, laut, voll: 1, farbig: 1 - k, weg: k, quer: 1 }); if (t >= DAUER) { auf = 1; S.zeigeBild(messung.bis(1), 1.25); malLinie(); zeige(); } return; }      // die Balken wachsen zu Spalten hoch
  S.verdreht = lege - 1 + weich(t / 1.1); const an = weich((t - .9) / .5), k = weich((t - 2.3) / 1.5); if (t >= DAUER) { S.zeigeBild(messung.bis(2 * lege + 1), 1.25); malLinie(); if (vor < DAUER) zeige(); } else { S.zeigeMuster(basis, muster, staerke_, k, .8 * an * (1 - k), 1.25); malLinie(k); }
}
// ---------- Links und rechts: Jede Spalte der Schicht funkt in ihrem eigenen Ton. Der Computer sortiert das Gemisch. ----------
let quer = 0, querT = 1, weit = 0, stelle = 0, laut = null, lautMax = 1, gemisch = null;
function profil() { bereite(); laut = Float32Array.from(messung.bis(1).subarray(0, P.N)); lautMax = Math.max(...laut); S.neueZeile(P.bild(P.schicht(messH), 40, puffer)); }
function spalteNeu() {
  profil(); if (weit < .93) quer = weit = 0; querT = quer; stelle = weit; regler(stelle); spalteWert(); if (quer) satz(SORTIERT); gemisch = Float32Array.from({ length: 420 }, (_, i) => { let v = 0; const z = (i / 419 - .5) * 2 * PI; for (let x = 0; x < P.N; x += 2) v += laut[x] * cos(z * (8 + 30 * x / P.N)); return v; }); const g = Math.max(...gemisch.map(abs)); for (let i = 0; i < 420; i++) gemisch[i] = Math.sign(gemisch[i]) * (abs(gemisch[i]) / g) ** .45;
}
const SORTIERT = 'Aus dem Gemisch weiß der Computer nun, wie laut jede Spalte funkt. Das ist die erste Messung!';
function trenne() { quer = 1; querT = 0; weit = stelle = 0; regler(0); spalteWert(); satz('Eine zweite Feldspule macht das Feld nach rechts stärker. Rechts klingt es nun höher. Fahr durch die Töne!'); zeige(); }
function spalteWert() { $('wert').textContent = `${1 + round(stelle * (P.N - 1))} von ${P.N}`; $('rw').setAttribute('aria-valuetext', 'Spalte ' + $('wert').textContent); }
function spalten(v) {
  stelle = v; weit = max(weit, v); spalteWert(); const l = laut[round(v * (P.N - 1))] / lautMax; if (performance.now() - tockt > 70) { if (l > .03) ton.ping(220 + 700 * v, .2, .1 * l); tockt = performance.now(); }
  satz(weit >= .93 ? SORTIERT : l > .6 ? 'Ein lauter Ton: In dieser Spalte funken viele Kerne.' : l > .12 ? 'Dieser Ton ist leiser: In der Spalte funken weniger Kerne.' : 'Fast still: In dieser Spalte liegt kaum Gewebe.'); zeige();
}
function zeileLauf(dt) {
  const vor = querT; if (quer) querT = min(1, querT + dt / 1.6); if (vor < 1 && querT === 1) zeige(); S.zeigeZeile({ hoehe: messH, laut, voll: weit, stelle: quer ? stelle : -1, farbig: querT, weg: 0, quer: querT });
  const [x, w, h] = leinen(), m = h / 2 + 8, H = h / 2 - 12, zieh = (f, farbe, d) => { x.strokeStyle = farbe; x.lineWidth = d; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i < 420; i++) x.lineTo(6 + i / 419 * (w - 12), m - H * f(i)); x.stroke(); }, z = i => (i / 419 - .5) * 2 * PI;
  zieh(i => (1 - querT) * .8 * cos(z(i) * 14) + querT * gemisch[i], quer ? '#ffffff88' : '#ffd27a', 2); if (querT === 1) zieh(i => laut[round(stelle * (P.N - 1))] / lautMax * .5 * cos(z(i) * (8 + 30 * stelle)), '#ffc52e', 2.6);
}
function messungZeigen() { $('wert').textContent = `${zahl} von ${P.N}`; S.linie.position.x = (LINIE / P.N - .5) * 5.1; S.zeigeBild(messung.bis(zahl), 1.25); malLinie(); }
// Helligkeit entlang der türkisen Linie, von oben nach unten: weiß das fertige Bild, türkis die Summe bisher
function malLinie(k = 1) {
  if (!messung) return; const [x, w, h] = leinen(), voll = P.bild(P.schicht(messH), 40, puffer), Y = v => h - 8 - v * (h - 30) / .95, X = j => 6 + j / P.N * (w - 12), zieh = (f, farbe, d) => { x.strokeStyle = farbe; x.lineWidth = d; x.lineJoin = 'round'; x.beginPath(); for (let j = 0; j < P.N; j++) x.lineTo(X(j), Y(max(-.05, min(1.05, f(j * P.N + LINIE))))); x.stroke(); };
  zieh(i => voll[i], '#ffffff66', 1.6); zieh(st === 7 && k < 1 ? i => basis[i] + k * muster[i] : i => messung.summe[i], '#4fe0ff', 2.6);
}
const KURVEN = [['wasser', '#7ec8ff'], ['weiss', '#c79bff'], ['grau', '#f4f7ff']];
function warteZeigen() { $('wert').textContent = `${round(warte)}${NB}ms`; $('rw').setAttribute('aria-valuetext', `${round(warte)} Millisekunden`); bereite(); S.zeigeBild(P.bild(P.schicht(messH), warte, puffer), 1.02); malWarte(); }
function malWarte() {
  const [x, w, h] = leinen(), X = t => 8 + t / 320 * (w - 16), Y = v => h - 6 - v * (h - 14); x.lineWidth = 3; x.lineCap = 'round'; for (const [n, f] of KURVEN) { x.strokeStyle = f; x.globalAlpha = .3; x.beginPath(); for (let t = 0; t <= 320; t += 4) x.lineTo(X(t), Y(P.rest(n, t))); x.stroke(); x.globalAlpha = 1; x.beginPath(); for (let t = 0; t <= warte; t += 2) x.lineTo(X(t), Y(P.rest(n, t))); x.stroke(); }
  x.strokeStyle = '#ffc52e'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(warte), 4); x.lineTo(X(warte), h - 4); x.stroke(); for (const [n, f] of KURVEN) { x.fillStyle = f; x.beginPath(); x.arc(X(warte), Y(P.rest(n, warte)), 4.5, 0, 7); x.fill(); }
}
function klopfZeigen() { $('wert').textContent = `${rate < 9.95 ? komma(rate, 1) : round(rate)}-mal je${NB}s`; Z.klopf = rate; $('rw').setAttribute('aria-valuetext', $('wert').textContent); }
function kaltZeigen() { const kalt = kelvin < P.SPRUNG; $('wert').textContent = `${round(kelvin - 273.15)}${NB}°C`.replace('-', '−'); $('rw').setAttribute('aria-valuetext', $('wert').textContent); Z.strom = kalt ? 1 : 0; }

// ---------- Tafeln ----------
function tafel(html, n) { offen = n; ton.summ(300, 0); ton.klopf(0, 0); const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); k.focus({ preventScroll: true }); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; seit = performance.now(); platz(); return k; }
function zu() { offen = ''; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); $('eins').focus({ preventScroll: true }); }
const VIER = [[2, 'Ausrichten', 'Der Magnet gibt den Wasserstoffkernen in deinem Körperwasser eine gemeinsame Richtung, jedem nur ein wenig.'], [3, 'Anregen', 'Ein kurzer Radiopuls mit genau passender Frequenz kippt sie.'], [4, 'Antworten', 'Gekippt kreisen sie im Takt und senden selbst. Das Signal verklingt, und sie richten sich wieder aus.'], [5, 'Berechnen', 'Frequenz und Streifen verraten den Ort, Wassergehalt und Abklingen das Gewebe. Daraus rechnet der Computer das Bild.']];
function ergebnis() {
  if (!offen) ton.gut();
  const k = tafel(`<h2>Der Körper funkt selbst</h2><p>Vier Schritte, ganz ohne Röntgenstrahlen. Tippe einen an, um ihn noch einmal zu sehen.</p><ol class="vier">${VIER.map(([n, a, b], i) => `<li><button data-n="${n}"><i>${i + 1}</i><b>${a}</b><span>${b}</span></button></li>`).join('')}</ol><h3>Tiefer hinein</h3><div class="reihe"><button data-n="10">Warum klopft es so laut?</button><button data-n="11">Warum ist es innen so kalt?</button><button class="wer">Wer hat es erfunden?</button></div><h3>Noch einmal</h3><div class="reihe"><button data-n="6">Bild</button><button data-n="9">Kontrast</button></div><div class="reihe"><button class="z">Zurück</button><button class="b">Was ist belegt?</button><button class="gold">Von vorn</button></div>`, 'ergebnis');
  k.querySelector('.gold').onclick = () => { zu(); gehe(0); }; k.querySelector('.b').onclick = belegt; k.querySelector('.wer').onclick = erfinder; k.querySelector('.z').onclick = zu; for (const x of k.querySelectorAll('[data-n]')) x.onclick = () => { zu(); gehe(+x.dataset.n); };
}
const ERFINDER = [['1938', 'Isidor Isaac Rabi', 'kippt Atomkerne in einem Magnetfeld mit Radiowellen, damals in einem Strahl aus Molekülen. Nobelpreis 1944.'], ['1946', 'Felix Bloch und Edward Purcell', 'empfangen mit zwei getrennten Gruppen das Signal der Wasserstoffkerne in Wasser und Paraffin. Nobelpreis 1952.'], ['1971', 'Raymond Damadian', 'misst an Ratten: In Tumoren klingt das Signal anders ab als in gesundem Gewebe.'], ['1973', 'Paul Lauterbur', 'macht das Feld an einer Seite stärker. So verrät die Frequenz den Ort, und es entsteht ein Bild. Nobelpreis 2003.'], ['ab 1973', 'Peter Mansfield', 'wählt mit seinem Team eine einzelne Schicht aus und findet einen Weg zu sehr schnellen Bildern. Nobelpreis 2003.'], ['1975', 'Anil Kumar, Dieter Welti und Richard Ernst', 'setzen das Bild mit kurzen Feldstößen und Fouriers Rechnung aus Wellenmustern zusammen.'], ['1980', 'Bill Edelstein, James Hutchison und das Team von John Mallard', 'verbessern in Aberdeen die Feldstöße so, wie du sie hier gesehen hast. Am 28. August 1980 untersuchen sie den ersten Patienten.']];
function erfinder() {
  const k = tafel(`<h2>Wer hat es erfunden?</h2><p>Nicht eine Person allein. Jeder Schritt, den du ausprobiert hast, hat seine eigenen Entdecker.</p>${namen(ERFINDER)}<p>Der Nobelpreis 2003 war umstritten: Damadian ging leer aus und protestierte mit großen Zeitungsanzeigen.</p><div class="reihe"><button class="gold">Zurück zum Ergebnis</button></div>`, 'erfinder'); k.querySelector('.gold').onclick = ergebnis;
}
function belegt() {
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li>Gerechnet ist mit 1,5${NB}Tesla, einer üblichen Feldstärke. Wasserstoffkerne antworten dort bei 63,9${NB}Megahertz, das sind 63,9${NB}Millionen Schwingungen je Sekunde.</li><li><b>Stark übertrieben: die Ausrichtung.</b> In Wahrheit zeigen von einer Million Kernen im Mittel nur etwa fünf mehr mit dem Feld als dagegen. Weil es so unvorstellbar viele sind, reicht das. Ohne Übertreibung sähst du keinen Unterschied.</li><li>Die Pfeile sind ein vereinfachtes Bild. Kerne gehorchen der Quantenphysik, aber für alle zusammen stimmt die Rechnung mit den Pfeilen.</li><li>Stark verlangsamt: das Kreisen. Stark verbreitert: der Bereich, in dem die Kerne antworten. In echt muss die Frequenz auf Tausendstel genau stimmen, und das Signal klingt nicht hörbar, der Ton übersetzt es.</li><li>Für die Schichten steigt das Feld um 20${NB}Millitesla je Meter. Vom Auge bis zum Scheitel macht das nur rund 0,2${NB}Prozent aus. Farben, Pfeil und Tempo übertreiben den Unterschied stark. Zwei weitere Anstiege sortieren innerhalb der Schicht nach links und rechts, vorn und hinten.</li><li>Das Bild wird hier wirklich aus 256${NB}Messungen zusammengerechnet, nach dem Verfahren von Fourier.</li><li>Abklingzeiten bei 1,5${NB}Tesla aus einer Tabelle für Simulationen: Hirnwasser 791, graue Hirnmasse 95, weiße 72, Fett 58, Muskel 44${NB}Millisekunden. Andere Quellen nennen etwas andere Werte.</li><li>Der Draht der Magnetspulen besteht aus Niob und Titan. Ohne Feld verliert er seine besondere Eigenschaft bei gut 9${NB}Grad über dem absoluten Nullpunkt, im starken Feld früher. Die 7${NB}Grad hier sind angenommen.</li></ul><p>Der Kopf ist künstlich: Ein Programm hat Knochen, Muskeln und Hirnwindungen aus Formeln und Zufallszahlen berechnet, <b>keine Aufnahme eines Menschen</b>. Für eine Diagnose taugt er nicht, Einzelheiten sind vereinfacht.</p><small>Das Gerät ist ein eigener Entwurf nach heutiger Bauart.</small><div class="reihe"><button class="gold">Zurück zum Ergebnis</button></div>`, 'belegt'); k.querySelector('.gold').onclick = ergebnis;
}

// ---------- Takt ----------
let alt = 0, traege = 0, takt = 0;
function frame(j) { requestAnimationFrame(frame); const g = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (document.hidden) return; for (let r = g; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (g - takt) * .04; traege = takt > .045 ? traege + g : 0; if (traege > 2 && S.dichte > 1.5) S.dichte = 1.5; }
document.addEventListener('visibilitychange', () => { if (document.hidden) { ton.summ(300, 0); ton.klopf(0, 0); } });
function male() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h, F); S.setze(); S.male(); $('blende').style.opacity = blende; const n = SCHRITTE[st].sicht, o = !S.fahrt && $('karte').hidden && blende < .05 && S.ort_ === SCHRITTE[st].ort ? S.orte(n) : {}; beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 6, u: F.y + F.h + 10 });
  for (const e of $('schilder').children) e.style.visibility = e.textContent in o ? 'visible' : 'hidden'; if (st === 4) malSignal(); if (st === 1 && teil) malTeil();
}
function malSignal() { const [x, w, h] = leinen(), m = h / 2 + 6; x.strokeStyle = '#33478a'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, m); x.lineTo(w, m); x.stroke(); x.strokeStyle = '#ffd27a'; x.lineWidth = 2.4; x.lineJoin = 'round'; x.beginPath(); for (const [t, v] of spur) x.lineTo(6 + t / 9 * (w - 12), m - v * (h / 2 - 10)); x.stroke(); }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += max(-dt / .45, min(dt / .4, blendeZu - blende));
  if (S.ort_ === 'kerne') bewegeKerne(dt);
  if (st === 5 && naechste < 37 && bereit) P.schicht(P.U + (naechste++) * .015);      // Schichten im Voraus rechnen, eine je Bild
  if (st === 6 && S.ort_ === 'kopf') zeileLauf(dt); if (st === 7 && S.ort_ === 'kopf') legeLauf(dt);
  if (st === 1 && teil && !offen) { const t = S.teilT, uber = q => teilAlt < q && t >= q; if (teil === 2 && [.4, 1.4, 2.5, 3.5].some(uber)) ton.tock(); if (teil === 3) { if (uber(.05)) ton.ping(520, 1, .05); if (uber(1.6)) ton.ping(440, 2, .035); } teilAlt = t; }
  if (st === 10 && bereit && !offen) { if (Z.klopf < 12) { if (S.seite !== seiteAlt) ton.tock(); } seiteAlt = S.seite; ton.klopf(rate, rate < 12 ? 0 : .035); }
  S.stell(Z, dt);
}
let seiteAlt = 0;
function bewegeKerne(dt) {
  const K = S.sp; if (st === 2) K.feld += max(-dt / .8, min(dt / 1.6, magnet - K.feld));
  if (st < 4) K.dreh += dt * 2.6 * K.feld;
  if (st === 3 && bereit) {
    const d = (Z.f - P.F0) * .9, w = .95; if (treffer) { K.kipp = min(PI / 2, K.kipp + dt * w); if (K.kipp >= PI / 2 && gezeigt < 2) { gezeigt = 2; satz('63,9 Megahertz: Jede Welle stößt im richtigen Takt an, wie bei einer Schaukel. Alle kippen gemeinsam.'); } }
    else { const m = min(PI / 2, P.kippMax(d, w)), s = hypot(d, w); K.wackel = (K.wackel || 0) + dt * min(9, s); K.kipp += (m * abs(sin(K.wackel / 2)) * min(1, 5 / abs(d) + .4) - K.kipp) * (1 - exp(-dt * 5)); }
    if (!offen) ton.summ(180 + (Z.f - 40) * 9, treffer ? .05 : .03);
  }
  if (st === 4 && K.kipp) {
    const vorher = K.aus; K.aus += dt * .55; K.dreh += dt * 5.2; if (K.aus > 3.4) K.zurueck = min(1, K.zurueck + dt / 5); const s = K.summe(), q = hypot(s[1], s[2]) / .37; Z.signal = q * exp(-K.aus * .12); const t = K.aus / .55; if (t < 9) { if (!spur.length || t - spur[spur.length - 1][0] > .02) spur.push([t, Z.signal * cos(K.dreh * 1.6)]); }
    if (!offen) ton.summ(440, .1 * Z.signal * (t < 9 ? 1 : 0)); if (vorher < 2.4 && K.aus >= 2.4) satz('Das Signal verklingt: Die Kerne kommen aus dem Takt.'); if (K.zurueck > .35 && gezeigt < 3) { gezeigt = 3; satz('Zuletzt richten sich die Kerne wieder nach dem Magnetfeld aus: Der große Pfeil wächst zurück, bereit für den nächsten Puls.'); }
  }
}

// ---------- Bedienung ----------
let letzter = 0, folge = 0, ort = [0, 0], nahe = false;                          // Wer beim Warten weitertippt, überspringt nichts
addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; nahe = hypot(e.clientX - ort[0], e.clientY - ort[1]) < 60; ort = [e.clientX, e.clientY]; }, true);
addEventListener('click', e => { if (e.detail && nahe && folge < seit && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);
$('eins').onclick = () => { ton.start(); if (!bereit || wartet()) return; ton.ping(520, .25, .08, 'sine', 1.2); if (st === 1 && teil < 3) return zeigeTeil(teil + 1); if (st === 2 && !magnet) return schalte(1); if (st === 6 && !quer) return trenne(); if (st === 7 && legeT < DAUER) return; if (st === 7 && lege < ERSTE) return legeWeiter(); if (st >= LETZTER) ergebnis(); else gehe(st + 1); };
$('noch').onclick = () => { ton.start(); if (!bereit) return; if (st === 2) schalte(0); else if (st === 4) { satz(SCHRITTE[4].satz); SCHRITTE[4].ein(); } };
function schalte(an) { magnet = an; satz(an ? 'Jeder neigt sich ein wenig zum Feld (hier stark übertrieben). Alle zusammen ergeben den großen Pfeil.' : 'Ohne Feld heben sich die vielen kleinen Magnete gegenseitig auf.'); zeige(); }
$('zurueck').onclick = () => { ton.start(); if (st > LETZTER) { gehe(LETZTER); ergebnis(); } else if (st === 1 && teil && bereit) zeigeTeil(teil - 1); else if (st) { vonHinten = true; gehe(st - 1); } };
let nachholen = false;                                                           // Wer schon während der Kamerafahrt schiebt, wird danach bedient
$('rw').oninput = () => { if (!bereit) { nachholen = true; return; } ton.start(); [, , , frequenz, , schichten, spalten, , messen, warten, klopfen, waermen][st]?.(wieWeit()); hinweis(); };
function frequenz(v) {                                                           // Der Regler bleibt immer beweglich. Nahe am Ziel rastet er ein, wer weiterschiebt, kommt wieder heraus.
  const f = F_VON + v * (F_BIS - F_VON), nah = abs(f - P.F0) < (treffer ? 1.8 : 1.3), vorher = treffer; treffer = nah; Z.f = nah ? P.F0 : f; wertZeigen();
  if (nah) { regler((P.F0 - F_VON) / (F_BIS - F_VON)); if (!vorher) { gezeigt = 0; ton.gut(); satz('Das ist sie! Schau, was der große Pfeil jetzt macht.'); spaeter(2, () => { if (st === 3) zeige(); }); } return; }
  const d = f - P.F0; satz(vorher ? 'Aus dem Takt! Die Kerne richten sich wieder nach dem Magnetfeld.' : d < 0 ? d > -7 ? 'Der große Pfeil wackelt schon stärker. Noch etwas höher!' : 'Hier zittern die Kerne kaum. Höher!' : d < 7 ? 'Knapp zu hoch. Etwas zurück!' : 'Zu hoch: Die Wellen kommen aus dem Takt. Zurück!'); zeige();
}
function schichten(v) {
  if (v > .8) rechts = true; if (v < .2 && rechts) links = true; if (performance.now() - tockt > 90) { ton.ping(260 + 640 * v, .16, .05); tockt = performance.now(); } schichtZeigen(); satz(links && rechts ? ALLE : v > .8 ? 'Starkes Feld, schnelle Kerne, hohe Frequenz: der Scheitel. Und jetzt zurück zu den Augen!' : v < .15 ? 'Schwaches Feld, langsame Kerne, niedrige Frequenz: die Augen.' : 'Türkis ist der Takt der Radiowelle. Nur die gelben Kerne kreisen genau mit. Fahr weiter!'); zeige();
}
function messen(v) { const n = max(1, round(P.N ** v)); if (n === zahl) return; if (performance.now() - tockt > 70) { ton.tock(); tockt = performance.now(); } zahl = n; messungZeigen(); satz(n < 30 ? 'Breite Streifen geben nur die grobe Form. Mehr!' : n < 90 ? 'Schmalere Streifen: Die Hirnkammern in der Mitte bekommen Ränder.' : n < 200 ? 'Noch schmaler: Jetzt werden die Furchen sichtbar. Weiter!' : 'Scharf! Die türkise Kurve trifft jetzt jede Zacke der weißen.'); zeige(); }
let tockt = 0;
function warten(v) { warte = ERST + v * (LETZT - ERST); if (warte > 250) fertig = true; warteZeigen(); satz(warte < 40 ? 'Fast alles leuchtet ähnlich hell. Warte länger!' : warte < 90 ? 'Jetzt trennen sich die Gewebe.' : warte < 160 ? 'Weiße Hirnmasse wird dunkler als graue, Wasser leuchtet. So trennt das MRT Gewebe.' : warte < 250 ? 'Das Hirn verblasst, das Wasser leuchtet noch.' : 'Nur das Wasser funkt noch. Der Kontrast steckt also in der Wartezeit.'); zeige(); }
function klopfen(v) { gezeigt = 1; rate = 1.5 * 400 ** v; klopfZeigen(); satz(rate < 8 ? 'Jedes Umschalten ist ein Schlag. Hier siehst du die Bewegung stark übertrieben.' : rate < 60 ? 'Die Schläge verschmelzen zum Rattern.' : 'Jetzt brummt sie wie ein Lautsprecher, so laut, dass man Gehörschutz trägt.'); zeige(); }
function waermen(v) { gezeigt = 1; const war = kelvin < P.SPRUNG; kelvin = 4 + v * 12; kaltZeigen(); if (war !== kelvin < P.SPRUNG) ton.ping(war ? 330 : 660, .5, .1, 'sine', war ? .4 : 1.3); satz(kelvin < 5 ? SCHRITTE[11].satz.replace(' Mach es wärmer!', '') : kelvin < P.SPRUNG ? 'Noch fließt der Strom ungehindert. Noch etwas wärmer!' : 'Zu warm! Der Draht hat wieder Widerstand, Strom und Feld verschwinden. Darum kühlt man mit flüssigem Helium.'); zeige(); }
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; S.zurueckdrehen = false; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = max(-.5, min(1, q.b + (e.clientY - q.y) * .005)); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }
new ResizeObserver(() => { if (st === 7 || st === 8) malLinie(); else if (st === 9) malWarte(); }).observe($('kurve'));

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
await new Promise((ja, nein) => {                                              // Kacheln des künstlichen Kopfs, erst bei Bedarf ausgelesen
  const b = new Image(), k = P.KACHEL, c = document.createElement('canvas'); c.width = k.b; c.height = k.h; const x = c.getContext('2d', { willReadFrequently: true });
  P.lade(i => { x.drawImage(b, i % k.reihe * k.b, floor(i / k.reihe) * k.h, k.b, k.h, 0, 0, k.b, k.h); const d = x.getImageData(0, 0, k.b, k.h).data, q = new Uint8Array(k.b * k.h); for (let j = 0; j < q.length; j++) q[j] = d[4 * j]; return q; }); b.onload = ja; b.onerror = () => nein(new Error('Kopf fehlt')); b.src = 'mrt/kopf.webp';
});
S = new Szene($('gl')); S.h = -1; satzJetzt = $('satz').textContent.trim(); $('eins').disabled = false; zeige(); Object.assign(F, frei); S.f = F; S.fahr('vorn', 0); requestAnimationFrame(frame);
