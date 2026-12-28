// Ablauf in fünf Schritten: einschalten, Wasser selbst drehen, die Mikrowelle dreht, Teller steht oder dreht, fertig. Grundidee: Wellen rütteln am Wasser, Rütteln ist Wärme. Nichts wird gespeichert.
import * as P from './physik.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { beschrifte, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, sin, PI, exp, hypot, round } = Math, NB = '\u00a0', ton = new Ton();
const Z = { glas: 0, feld: 0, sendet: 0, dampf: 0, bild: 0, winkel: 0, E: 0, temp: 20, f: 1e8, magnet: 0, loch: 0 }, F = { x: 0, y: 0, w: 1, h: 1 };
let S, st = 0, uhr = 0, plan = [], bereit = true, frei = null, offen = '', links = false, rechts = false, schnell = false, passt = false, warm = null, speise, seit = 0, blende = 0, blendeZu = 0, phase = 0, ziel = 0;
// Jeder Schritt stellt sein Bild vollständig selbst her. Darum geht „Zurück“ überall.
const SCHRITTE = [
  { ort: 'geraet', sicht: 'vorn', satz: 'Kein Feuer, keine Glut, und trotzdem wird das Essen heiß.', knopf: 'Einschalten und hineinsehen', ein() { Object.assign(Z, { glas: 0, feld: 0, sendet: 0, dampf: .6, bild: 0 }); S.anzeige('0:00'); } },
  { ort: 'geraet', sicht: 'innen', satz: 'Der Sender strahlt Wellen aus wie beim WLAN, nur viele Tausend Mal stärker. Die Metallwände werfen sie zurück.', knopf: 'Ins Essen hineinzoomen', ein() { S.w.leer(); Object.assign(Z, { glas: 1, feld: 1, sendet: 1, dampf: 0, bild: 0, winkel: 0 }); S.anzeige('1:00'); } },
  { ort: 'wasser', sicht: 'wasser', satz: 'Im Essen steckt Wasser. Jedes Teilchen hat eine Plus-Seite und eine Minus-Seite. Schieb den Regler!', knopf: 'Jetzt dreht die Mikrowelle', regler: true, ein() { Z.temp = 20; Z.E = ziel = 0; $('rw').value = 0; links = rechts = false; } },
  { ort: 'wasser', sicht: 'wasser', satz: 'Die Welle zerrt die Teilchen hin und her, in echt 2,45 Milliarden Mal je Sekunde. Sie stoßen einander an und wackeln immer stärker.', knopf: 'Zurück in den Garraum', lauf: 'Temperatur', ein() { Z.temp = 20; phase = 0; } },
  { ort: 'geraet', sicht: 'oben', satz: 'So sieht eine Wärmekamera das Essen. Steht der Teller still, wird es nur stellenweise heiß.', knopf: 'Teller drehen', lauf: 'Zeitraffer', ein() { heizen(false); } },
  { ort: 'geraet', sicht: 'oben', satz: 'Jetzt wandert jede Stelle durch starke und schwache Wellen. Nur die Mitte bleibt hier kühl: Stell Kleines lieber an den Rand!', knopf: 'Warum gerade so schnell?', lauf: 'Zeitraffer', nochmal: 'Teller anhalten', ein() { heizen(true); } },
  { ort: 'schnitt', sicht: 'schnitt', satz: 'Aufgeschnittenes Essen im Wärmebild. Die Welle schwingt hier zu langsam und rauscht hindurch. Mach sie schneller!', knopf: 'Fertig!', regler: true, tempo: true, ein() { Z.f = 1e8; $('rw').value = -1; schnell = passt = false; tempoZeigen(); } },
  // Vertiefung, freiwillig vom Ergebnis aus
  { ort: 'magnetron', sicht: 'magnetron', satz: 'So sieht es im Sender aus. Ein glühender Draht schickt Elektronen aus, winzige geladene Teilchen. Noch fliegen sie nur geradeaus ins Kupfer.', knopf: 'Magnet einschalten', tief: true, ein() { Z.magnet = 0; S.mag = 0; } },
  { ort: 'tuer', sicht: 'tuer', satz: `Das Türgitter von oben. Seine Löcher sind 1${NB}mm klein, die Welle ist 12${NB}cm lang: Sie prallt ab. Licht geht hindurch. Mach die Löcher größer!`, knopf: 'Zum Ergebnis', regler: true, tief: true, ein() { Z.loch = 0; $('rw').value = -1; lochZeigen(); } },
];
const magnetAn = () => st === 7 && Z.magnet > 0;
function heizen(dreh) { speise.neu(); S.waermebild(speise); Object.assign(Z, { glas: 1, feld: 0, sendet: 1, bild: 1, dampf: 0, winkel: 0 }); warm = { dreh, pause: .9 }; }
let satzJetzt = ''; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function gehe(n) {
  const a = SCHRITTE[st], b = SCHRITTE[n]; st = n; plan = []; bereit = false; warm = null; for (const i of ['kalt', 'heiss']) $(i).textContent = `20${NB}°C`; zeige(); satz(b.satz); const da = () => { bereit = true; zeige(); };
  if (a.ort === b.ort && S.ort_ === b.ort) { b.ein(); S.fahr(b.sicht, a.sicht === b.sicht ? .01 : 1.7); blendeZu = 0; spaeter(a.sicht === b.sicht ? .3 : 1.2, da); }
  else { const nah = o => o === 'geraet' ? 'speise' : o + 'nah'; S.fahr(nah(S.ort_), 1.1); spaeter(.6, () => { blendeZu = 1; }); spaeter(1.05, () => { S.zeige(b.ort); b.ein(); S.fahr(nah(b.ort), 0); S.fahr(b.sicht, 1.4); blendeZu = 0; }); spaeter(2.2, da); }
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Kochen mit Mikrowellen: Percy Spencer, 1945', 2: 'Teilchen mit Plus und Minus: Peter Debye, 1912', 7: 'Bauart mit Hohlräumen: Hollmann 1935, Randall und Boot 1940' };
function zeige() {
  const s = SCHRITTE[st], e = $('eins'), b = document.body.classList, wartet = s.regler && !s.tief && !(s.tempo ? schnell && passt : links && rechts), t = wartet ? NB : magnetAn() ? 'Zum Ergebnis' : s.knopf, nm = magnetAn() ? 'Magnet aus' : s.nochmal; if (e.textContent !== t) seit = performance.now(); e.textContent = t; e.style.visibility = wartet ? 'hidden' : ''; e.setAttribute('aria-disabled', !bereit); $('regler').hidden = !s.regler; $('lauf').hidden = !s.lauf; $('ls').textContent = s.lauf || ''; $('noch').hidden = !nm; $('noch').textContent = nm || ''; $('noch').setAttribute('aria-disabled', !bereit); $('skala').hidden = !warmbild(); $('rl').textContent = s.tempo ? 'Schwingungen je Sekunde' : st === 8 ? 'Löcher im Gitter' : 'Feld der Welle'; $('tief').hidden = !s.tempo && st !== 8; $('wert').hidden = $('tief').hidden; $('rw').classList.toggle('mitte', st === 2); $('zurueck').hidden = st === 0; b.toggle('idle', st === 0); hinweis(); wer(WER[st]); platz();
}
const warmbild = () => st === 4 || st === 5;
const PF = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function hinweis() { const e = $('schieb'), r = st === 8 ? (Z.loch ? 0 : 1) : st === 6 ? !schnell ? 1 : !passt ? -1 : 0 : st !== 2 ? 0 : !rechts ? 1 : !links ? -1 : 0; $('rw').classList.toggle('ruft', !!r); e.hidden = !r; if (!r) return; const k = (+$('rw').value + 1) / 2, x = `calc(19px + (100% - 38px)*${k})`; e.innerHTML = r > 0 ? `schieben<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" ${PF}` : `<svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" ${PF}und zurück`; e.style.left = r > 0 ? `calc(${x} + 27px)` : 'auto'; e.style.right = r > 0 ? 'auto' : `calc(100% - ${x} + 27px)`; }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = st === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Tafeln ----------
function tafel(html, n) { offen = n; const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); k.focus({ preventScroll: true }); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; seit = performance.now(); platz(); return k; }
function zu() { offen = ''; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); $('eins').focus({ preventScroll: true }); }
function ergebnis() {
  if (!offen) ton.gut();
  const k = tafel(`<h2>Wellen rütteln am Wasser</h2><p>Die Welle zerrt an den Wasserteilchen, und <b>ihr Gewackel ist die Wärme</b>. Sie kommt nur etwa 2${NB}Zentimeter tief. Von innen gart die Mikrowelle also nicht: Weiter in die Mitte wandert die Wärme von selbst. Darum hilft es, kurz zu warten.</p><h3>Tiefer hinein</h3><div class="reihe"><button data-n="7">Woher kommt die Welle?</button><button data-n="8">Was hält sie zurück?</button></div><h3>Noch einmal</h3><div class="reihe"><button data-n="2">Wasser</button><button data-n="4">Teller</button><button data-n="6">Tempo</button></div><div class="reihe"><button class="gold">Von vorn</button><button class="e">Wer hat es erfunden?</button><button class="b">Was ist belegt?</button></div>`, 'ergebnis'); k.querySelector('.e').onclick = erfinder;
  k.querySelector('.gold').onclick = () => { zu(); gehe(0); }; k.querySelector('.b').onclick = belegt; for (const x of k.querySelectorAll('[data-n]')) x.onclick = () => { zu(); gehe(+x.dataset.n); };
}
const ERFINDER = [
  ['1912', 'Peter Debye', 'erkennt, dass manche Moleküle eine Plus- und eine Minus-Seite haben. 1936 erhält er den Nobelpreis für Chemie.'],
  ['1935', 'Hans Erich Hollmann', 'meldet in Berlin einen Sender mit mehreren Hohlräumen zum Patent an.'],
  ['1940', 'John Randall und Harry Boot', 'bauen in England einen viel stärkeren. Er wird im Krieg für Radar gebraucht.'],
  ['1945', 'Percy Spencer', 'meldet das Erhitzen von Essen mit Mikrowellen zum Patent an. Er arbeitete bei einer Firma für Radargeräte.'],
];
function erfinder() { tafel(`<h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Zurück zum Ergebnis</button></div>`, 'belegt').querySelector('.gold').onclick = ergebnis; }
function belegt() {
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li>Haushaltsgeräte senden mit 2,45${NB}Gigahertz: 2,45${NB}Milliarden Schwingungen je Sekunde, Wellenlänge rund 12${NB}cm. Der Sender heißt Magnetron. Gut die Hälfte des Stroms wird darin zur Welle. Die Bahnen der Elektronen sind vereinfacht nachgezeichnet, nicht berechnet.</li><li>Wasser hat bei dieser Frequenz keine besondere Resonanz. Die Teilchen hinken dem Wechsel etwas nach, dabei wird Wellenenergie zu Wärme.</li><li>Die Tiefe gilt für reines Wasser bei 25${NB}°C: Dort sind noch 37${NB}Prozent der Leistung übrig, gerechnet nach dem Debye-Modell. Am stärksten bremst Wasser Wellen um 19${NB}Milliarden Schwingungen je Sekunde. Essen mit Salz, Fett oder Eis weicht davon ab.</li><li>2,45${NB}Milliarden ist ein Kompromiss und zugleich ein Bereich, der für solche Geräte freigegeben ist.</li><li>Noch selten sind Geräte mit Halbleitern statt Magnetron. Mehrere Antennen können die Wellen dann gezielt lenken.</li><li>Das Lochgitter in der Tür hält die Wellen zurück, seine Löcher sind viel kleiner als die Wellenlänge. Berechnet ist es hier mit Schlitzen statt runder Löcher.</li><li>Berge und Täler sind berechnet, vereinfacht für eine flache Schicht von 33 mal 33${NB}cm, ebenso das Wärmebild. In echten Geräten liegen die heißen Stellen anders.</li><li>Stark übertrieben: wie gut sich die Teilchen ausrichten. Stark verlangsamt: die Wellen.</li></ul><p><b>Nie ein echtes Gerät öffnen!</b> Auch mit gezogenem Stecker kann darin lebensgefährliche Spannung stecken.</p><small>Das Gerät ist ein eigener Entwurf nach heutiger Bauart.</small><div class="reihe"><button class="gold">Zurück zum Ergebnis</button></div>`, 'belegt'); k.querySelector('.gold').onclick = ergebnis;
}

// ---------- Takt ----------
let alt = 0, traege = 0, takt = 0;
function frame(j) { requestAnimationFrame(frame); const g = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (document.hidden) return; for (let r = g; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (g - takt) * .04; traege = takt > .045 ? traege + g : 0; if (traege > 2 && S.dichte > 1.5) S.dichte = 1.5; }
function male() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h, F); S.setze(); S.male(); $('blende').style.opacity = blende; const n = SCHRITTE[st].sicht, o = !S.fahrt && $('karte').hidden && blende < .05 && !(n === 'innen' && !bereit) ? S.orte(n === 'wasser' && st === 3 ? '' : n) : {}; beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 6, u: F.y + F.h + 10 });
  for (const e of $('schilder').children) { e.style.visibility = e.textContent in o ? 'visible' : 'hidden'; e.classList.toggle('pm', e.textContent.length === 1); }
}
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += max(-dt / .45, min(dt / .4, blendeZu - blende));
  if (st === 2 && S.ort_ === 'wasser') Z.E += (ziel - Z.E) * (1 - exp(-dt * 10));
  if (st === 3 && S.ort_ === 'wasser') { if (bereit) { phase += dt; Z.temp = min(90, 20 + phase * 5.4); } Z.E = sin(phase * 2 * PI * .8) * min(1, phase + .1); $('lo').textContent = `${round(Z.temp)}${NB}°C`; $('li').style.width = `${(Z.temp - 20) / 70 * 100}%`; if (Z.temp >= 90) satz('Dieses Gewackel ist nichts anderes als Wärme: Je stärker die Teilchen wackeln, desto heißer ist das Essen.'); }
  if (warm && warmbild()) { if (warm.pause > 0) warm.pause -= dt; else if (speise.t < 60) { speise.heize(dt * 6, warm.dreh); Z.winkel = speise.w; S.waermebild(speise); } else if (!warm.fertig) { warm.fertig = true; Z.sendet = 0; ton.ping(880, .7, .1); } const s = min(60, round(speise.t)), [a, b] = speise.werte(); S.anzeige(`${s ? 0 : 1}:${String((60 - s) % 60).padStart(2, '0')}`); $('lo').textContent = `${s}${NB}s`; $('li').style.width = `${s / 60 * 100}%`; $('kalt').textContent = `${round(a)}${NB}°C`; $('heiss').textContent = `${round(b)}${NB}°C`; }
  S.stell(Z, dt);
}

// ---------- Bedienung ----------
let letzter = 0, folge = 0, ort = [0, 0], nahe = false;                          // Wer beim Warten weitertippt, überspringt nichts
addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; nahe = hypot(e.clientX - ort[0], e.clientY - ort[1]) < 60; ort = [e.clientX, e.clientY]; }, true);
addEventListener('click', e => { if (e.detail && nahe && folge < seit && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);
$('eins').onclick = () => { ton.start(); if (!bereit) return; ton.ping(520, .25, .08, 'sine', 1.2); if (st === 7 && !Z.magnet) { magnet(1); return; } if (st >= 6) ergebnis(); else gehe(st + 1); };
$('noch').onclick = () => { if (!bereit) return; if (st === 7) magnet(0); else gehe(4); };
function magnet(an) { Z.magnet = an; satz(an ? 'Der Magnet zwingt sie im Kreis. Wie Speichen fegen sie an zehn Kammern vorbei. Die beginnen zu schwingen, wie Luft in einer Flasche, über die du bläst: Das ist die Welle.' : 'Ohne Magnet fliegen die Elektronen geradeaus ins Kupfer. Keine Kammer schwingt.'); zeige(); }
$('zurueck').onclick = () => { ton.start(); if (offen === 'belegt') return ergebnis(); if (offen) return zu(); if (st > 6) ergebnis(); else if (st) gehe(st - 1); };
$('rw').oninput = () => { if (!bereit) return; ton.start(); if (st === 6) return tempo(); if (st === 8) return loch(); ziel = +$('rw').value; if (ziel > .75) { if (!rechts) { ton.ping(560, .3, .08); satz('Plus zeigt nach oben, Minus nach unten: Das Feld der Welle dreht die Teilchen. Und zurück!'); } rechts = true; } if (ziel < -.75 && !links) { links = true; ton.ping(440, .3, .08); if (rechts) satz('Umgekehrt! Wechselt das Feld die Richtung, drehen sich alle Teilchen mit.'); } zeige(); };
function loch() { const i = round((+$('rw').value + 1) / 2 * 5); if (i === Z.loch) return; Z.loch = i; lochZeigen(); satz(['Löcher von 1 mm: Die Welle prallt ab, Licht geht hindurch. Darum kannst du gefahrlos zusehen.', 'Löcher von 2 cm, und noch immer kommt fast nichts durch!', 'Jetzt sickert ein Teil hindurch. Noch sind die Löcher schmaler als eine halbe Welle.', '6 cm, fast genau eine halbe Welle: Ab hier hält das Gitter kaum noch etwas zurück.', 'Jetzt ist die Welle draußen!', 'Fast freie Bahn. Zum Glück hat ein echtes Türgitter nur winzige Löcher.'][i]); zeige(); }
const kommt = []; function lochZeigen() { const i = Z.loch, d = kommt[i] ??= P.durchlass(i) * 100; $('wert').textContent = i ? `${P.LOECHER[i]}${NB}cm` : `1${NB}mm`; $('tief').innerHTML = `Hindurch kommt <b>${d < 1 ? 'fast nichts' : d > 97 ? 'fast alles' : `${round(d)}${NB}%`}</b>`; $('rw').setAttribute('aria-valuetext', $('wert').textContent); }
// Regler von 0,1 bis 100 Milliarden Schwingungen je Sekunde, jede Verzehnfachung gleich lang. Nahe 2,45 rastet er ein.
function tempo() {
  const v = +$('rw').value, M = Math.log10(24.5) / 1.5 - 1, nah = abs(v - M) < .07; Z.f = nah ? P.F : 10 ** (8 + (v + 1) * 1.5); if (Z.f > 1.5e10) schnell = true; if (nah && schnell && !passt) { passt = true; ton.gut(); } tempoZeigen();
  satz(nah ? 'Das ist deine Mikrowelle: schnell genug für viel Wärme, langsam genug, um etwa zwei Zentimeter tief zu kommen.' : Z.f < 6e8 ? 'Zu langsam: Die Teilchen folgen der Welle mühelos, sie verliert kaum Energie. Fast nichts wird warm.' : Z.f < P.F ? 'Die Welle kommt tief hinein, gibt aber noch wenig Wärme ab. Etwas schneller!' : Z.f < 1e10 ? schnell ? 'Außen heiß, innen kalt. Noch langsamer!' : 'Außen wird es heißer, innen kälter. Noch schneller!' : 'Zu schnell: Die Welle bleibt schon in der Haut stecken. Außen verbrannt, innen kalt.'); zeige();
}
function tempoZeigen() { const g = Z.f / 1e9, d = P.wasser(Z.f).tiefe * 100, k = (x, n) => x.toFixed(n).replace('.', ','); $('wert').textContent = `${k(g, g < 9.95 ? 2 : 0)}${NB}Milliarden`; $('tief').innerHTML = `Die Welle kommt <b>${d >= 100 ? `${k(d / 100, 0)}${NB}m` : d >= 1 ? `${k(d, 1)}${NB}cm` : `${k(d * 10, 1)}${NB}mm`}</b> tief`; $('rw').setAttribute('aria-valuetext', $('wert').textContent); }
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = max(-.7, min(1, q.b + (e.clientY - q.y) * .005)); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); speise = new P.Speise(.125, P.staerke(.125)); satzJetzt = $('satz').textContent.trim(); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
