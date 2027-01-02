// Ablauf: Gläser in der Sonne, Wärme durchs Rohr, Erde mit und ohne Treibhausgase, Messreihe vom Mauna Loa, Erwärmung nachrechnen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim as fort } from './schluss.js';
import { Weiter } from './weiter.js';
import { Ton } from './ton.js';
import { Szene, ort } from './szene.js';
import * as C from './klima.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, floor } = Math, NB = '\u00a0', ton = new Ton(), komma = (n, k = 1) => n.toFixed(k).replace('.', ',').replace('-', '−');
let S, stufe = 0, uhr = 0, seit = 0, frei = null; const F = { x: 0, y: 0, w: 1, h: 1 };
const Z = { zeit: 0, gas: 0, decke: 0, jahr: C.MONAT0, je: 0 }, fertig = {}; let weiteste = C.MONAT0;

// ---------- Die Stufen ----------
const STUFEN = [
  { id: 'glas', text: () => fertig.glas ? 'Das Glas mit CO₂ wurde 52 Grad heiß, das mit Luft nur 41. Und es kühlt viel langsamer ab!' : Z.zeit > C.SONNE ? 'Jetzt stehen beide im Schatten. Welches kühlt schneller ab?' : Z.zeit > 3 ? 'Im CO₂ steigt das Thermometer höher. Lass die Zeit weiterlaufen!' : idle() ? 'Zwei gleiche Gläser in der Sonne. In einem ist Luft, im anderen CO₂.' : 'Lass die Zeit laufen und schau auf die Thermometer!', wer: () => idle() ? '' : 'Eunice Foote, 1856', regler: ['Minuten', 0, C.ENDE, .1, '', 'weiter'], knopf: 'Was macht das CO₂?' },
  { id: 'rohr', text: () => fertig.rohr ? 'CO₂ schluckt nur eine Sorte Wärmestrahlen. Die anderen kommen durch, sichtbares Licht auch.' : Z.gas > .15 ? 'Der rote Strahl wird schwächer, der Zeiger sinkt. Noch mehr CO₂!' : 'Eine heiße Platte sendet unsichtbare Wärmestrahlen durchs Rohr. Lass CO₂ hinein!', wer: 'John Tyndall, 1859', regler: ['CO₂ im Rohr', 0, 1, .01, '', 'mehr'], knopf: 'Und auf der Erde?' },
  { id: 'erde', text: () => fertig.erde ? 'So ist es heute: im Mittel 15 Grad. Ohne diese unsichtbare Decke wäre die Erde ein Eisball!' : Z.decke > .1 ? 'Ein Teil der Wärme kommt zurück, das Eis taut. Noch mehr!' : 'Auch die Erde strahlt Wärme ins All. Ohne Treibhausgase wäre sie −18 Grad kalt. Gib welche dazu!', wer: 'Joseph Fourier, 1824', regler: ['Treibhausgase', 0, 1, .01, '', 'mehr'], knopf: 'Bleibt das so?' },
  { id: 'messen', text: () => fertig.messen ? 'Von 316 auf rund 430! Das zusätzliche CO₂ stammt vor allem aus Kohle, Öl und Gas.' : Z.jahr > 1962 ? 'Jedes Jahr ein Zacken: Im Sommer holen sich die Pflanzen CO₂, im Winter geben sie es zurück. Aber es steigt!' : 'Auf einem Vulkan in Hawaii misst Charles Keeling das CO₂ der Luft. Geh durch die Jahre!', wer: 'Charles David Keeling, ab 1958', regler: ['Jahr', C.MONAT0, C.JETZT, .02, '', 'weiter'], knopf: 'Wird es wärmer?' },
  { id: 'passt', text: () => fertig.passt ? 'Passt! Mit dem CO₂ steigt die Temperatur, seit 1850 schon um gut 1,3 Grad.' : Z.je > C.WARMJE + .15 ? 'Zu stark: So heiß ist es nicht geworden. Etwas weniger!' : Z.je > .3 ? 'Noch zu schwach. Mehr!' : 'Weiß ist gemessen. Wie stark wärmt das CO₂? Stell es ein, bis deine Kurve dazu passt!', wer: 'Zuerst berechnet: Svante Arrhenius, 1896', regler: ['Je Verdopplung', 0, 5, .02, '', 'wärmer'], knopf: 'Zum Schluss' },
], HOECHSTE = STUFEN.length - 1, st = () => STUFEN[stufe];

// Was „Weiter“ tut, solange der Schritt offen ist (weiter.js)
const HW = new Weiter({ fertig: () => fertig[st().id], neu: () => zeige(), hilf(dt) { const z = { glas: C.ENDE, rohr: 1, erde: 1, messen: C.JETZT, passt: C.WARMJE }[st().id]; HW.fahr(dt, [z], stelle, st().id === 'glas' ? 8 : 6); } });

// ---------- Anzeige ----------
let satzJetzt = $('satz').firstElementChild.textContent, stand = '';
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const ev = x => typeof x === 'function' ? x() : x || '', idle = () => document.body.classList.contains('idle');
const gelb = () => fertig[st().id] ? st().knopf : stufe === 0 && idle() ? 'Ausprobieren' : '';
function zeige() {
  const s = st(), e = $('eins'), t0 = gelb(), t = t0 || HW.wort(), id = s.id; if (e.textContent !== t) { seit = performance.now(); e.textContent = t; } e.className = 'gold' + (t0 ? '' : ' ' + HW.art()); $('noch').hidden = true; $('zurueck').hidden = stufe === 0;
  satz(ev(s.text)); wer(idle() ? '' : ev(s.wer)); weit($('unten'), idle() ? 0 : (stufe + (fertig[id] ? 1 : .3)) / STUFEN.length); $('rs').hidden = idle() || id === 'passt' && !!fertig[id]; $('tafelbild').hidden = idle() || id === 'erde'; $('wert').hidden = idle() || !['rohr', 'erde', 'messen'].includes(id) && !(id === 'passt' && fertig[id]); werte(); platz();
}
const setze = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function werte() {
  const i = st().id, o = $('ro'), [a, b] = $('wert').children; $('wert').classList.toggle('gut', !!fertig[i]); if (i === 'glas') setze(o, floor(Z.zeit) + (Z.zeit > C.SONNE ? ', im Schatten' : ', in der Sonne')); if (i === 'rohr') { setze(o, round(Z.gas * 100) + NB + '%'); setze(a, 'Wärme, die ankommt'); setze(b, round(C.rest(Z.gas) * 100) + NB + '%'); } if (i === 'erde') { setze(o, Z.decke > .985 ? 'wie heute' : round(Z.decke * 100) + NB + '%'); setze(a, 'Mittel der Erde'); setze(b, String(round(C.mittel(Z.decke))).replace('-', '−') + NB + '°C'); }
  if (i === 'messen') { setze(o, String(floor(Z.jahr))); setze(a, 'CO₂ je Million Teilchen Luft'); setze(b, String(round(C.wertCO2(Z.jahr)))); } if (i === 'passt') { setze(o, '+' + komma(Z.je) + NB + '°C'); setze(a, 'Doppelt so viel CO₂'); setze(b, 'gut 2' + NB + '°C mehr'); }
}
function regler() {
  const r = st().regler, e = $('reg'); if (!r) return; document.querySelector('#rs label').textContent = r[0]; e.min = r[1]; e.max = r[2]; e.step = r[3]; const f = !!fertig[st().id]; e.className = ('') + (f || !r[5] ? '' : 'ruft'); e.setAttribute('aria-label', r[0]); document.querySelector('.schieb b').textContent = r[5]; document.querySelector('.schieb').hidden = !r[5] || f; stellRegler();
}
function stellRegler() { const e = $('reg'); if (zieht) return; e.value = { glas: Z.zeit, rohr: Z.gas, erde: Z.decke, messen: Z.jahr, passt: Z.je }[st().id]; }
let zieht = false; $('reg').addEventListener('pointerdown', () => { HW.halt(); zieht = true; }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { const war = zieht || greif && greif !== 'dreh'; zieht = false; stellRegler(); if (war) losgelassen(); }, true);
$('reg').oninput = () => { if (performance.now() - gewechselt < 350) return stellRegler(); ton.start(); stelle(+$('reg').value); };
function stelle(v) {                                                             // neuer Wert vom Regler
  const i = st().id; $('reg').classList.remove('ruft'); document.querySelector('.schieb').hidden = true;
  if (i === 'glas') Z.zeit = v; if (i === 'rohr') Z.gas = v; if (i === 'erde') Z.decke = v; if (i === 'messen') { Z.jahr = v; weiteste = max(weiteste, v); } if (i === 'passt' && !fertig.passt) Z.je = v; stellRegler(); pruefe(); zeige();
}
// Finger weg: Wer nah dran loslässt, hat es geschafft. Sonst zählt der Versuch für „Zeig es mir“
function losgelassen() { if (idle() || fertig[st().id]) return; pruefe(3); if (!fertig[st().id]) HW.verfehlt(); }
function geschafft(i) { if (fertig[i]) return; fertig[i] = true; ton.gut(); regler(); zeige(); }
function pruefe(w = 1) {
  const i = st().id; if (fertig[i]) return; if (i === 'glas' && Z.zeit > C.ENDE - 1 || i === 'rohr' && Z.gas > .97 || i === 'erde' && Z.decke > .985 || i === 'messen' && Z.jahr > C.JETZT - .4) geschafft(i); if (i === 'passt' && abs(Z.je - C.WARMJE) < .11 * w) { Z.je = C.WARMJE; zieht = false; geschafft(i); }
}

// ---------- freie Fläche und Kamera ----------
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), niedrig = quer && h <= 520, l = niedrig ? 60 : 0, o = idle() && !quer && ti.height ? ti.bottom - 4 : niedrig ? 12 : 56; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 2;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 4, o + 120)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const dreh = { la: 0, lo: 0 }, K = { x: 0, y: 0, z: 0, w: 2.2, la: 10, lo: -14 };
const SICHT = { glas: [0, 0, 0, 1.95, 12, -12], rohr: [.05, -.12, 0, 3.55, 16, -14], erde: [0, 0, 0, 1.5, 18, 12], messen: [0, 0, 0, 1.3, 16, -140], passt: [0, 0, 0, 1.3, 20, 15] }, ziel = () => { const [x, y, z, w, la, lo] = SICHT[st().id]; return { x, y, z, w, la: la + dreh.la, lo: lo + dreh.lo }; };

// ---------- Schritte ----------
let gewechselt = 0, greif = null; const welt = () => stufe === 0 ? 'glas' : stufe === 1 ? 'rohr' : 'erde';
function gehe(n) {
  HW.neu();
  const von = welt(); stufe = n; gewechselt = performance.now(); greif = null; const i = st().id, f = fertig[i]; dreh.la = dreh.lo = 0; ton.ping(260, .5, .05, 'sine', 1.5); Z.zeit = f && !n ? C.ENDE : 0; Z.gas = f ? 1 : 0; Z.decke = f || n > 2 ? 1 : 0; Z.jahr = f ? C.JETZT : C.MONAT0; if (i === 'messen') weiteste = Z.jahr; Z.je = f ? C.WARMJE : 0;
  if (von !== welt()) { const z = ziel(); Object.assign(K, z, { w: z.w * 1.25 }); } regler(); zeige(); $('eins').focus({ preventScroll: true });
}
function los() { ton.start(); const i = st().id; if (fertig[i]) return stufe >= HOECHSTE ? abschluss() : gehe(stufe + 1); if (!gelb()) return HW.tipp(); if (idle()) { document.body.classList.remove('idle'); gewechselt = performance.now(); regler(); zeige(); } }

// ---------- Tafeln ----------
let dann = null, amEnde = false;
const ENDE = { frage: 'Warum ist es auf der Erde nicht eiskalt?', antwort: 'CO₂ und Wasserdampf halten Wärme fest. Mehr davon heizt die Erde auf.', punkte: [['<path d="M12 42V12q0-6 6-6h12q6 0 6 6v30z"/><path d="M24 36V18" stroke="#ff7a5c" stroke-width="4"/>', 'Eunice Foote sah es als Erste: CO₂ wird in der Sonne heißer als Luft.'], ['<path d="M4 16q5-8 10 0t10 0 10 0 10 0" stroke="#ffc52e"/><path d="M4 32q5-8 10 0t8 0" stroke="#ff7a5c"/><path d="M28 26l12 12M40 26L28 38"/>', 'CO₂ schluckt Wärmestrahlen und lässt Licht durch.'], ['<path d="M5 40l8-5 4 3 7-9 5 4 7-13 7-12"/><path d="M5 5v38h38" stroke="#7f95cf"/>', 'Keeling maß: Es wird jedes Jahr mehr, durch Kohle, Öl und Gas.']], mehr: [['namen', 'Wer war das?'], ['belegt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), ENDE, { zurueck: () => raus(null), fertig: fort, namen, belegt }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
function namen() { tafel('Wer war das?', liste([['1824', 'Joseph Fourier', 'fragt, warum die Erde so warm ist, und vermutet: Die Lufthülle hält Wärme zurück.'], ['1856', 'Eunice Foote', 'stellt Gläser mit verschiedenen Gasen in die Sonne. Sie schreibt, mehr CO₂ in der Luft würde die Erde wärmer machen. Über hundert Jahre lang wird sie vergessen.'], ['1859', 'John Tyndall', 'misst in London, welche Gase Wärmestrahlen schlucken.'], ['1896', 'Svante Arrhenius', 'rechnet mit Papier und Stift, wie stark mehr CO₂ die Erde erwärmt.'], ['1958', 'Charles David Keeling', 'beginnt die Messungen auf dem Mauna Loa. Sie laufen bis heute.']])); }
function belegt() { tafel('Was ist belegt?', `<ul><li><b>Gläser:</b> Die Höchstwerte stammen aus Footes Aufsatz: Luft 106, CO₂ 125 Grad Fahrenheit. Die Kurven dazwischen sind nachempfunden. Ihr Versuch zeigt noch nicht den ganzen Treibhauseffekt, denn er trennt Sonnenlicht und Wärmestrahlen nicht. Das gelang Tyndall.</li><li><b>Rohr:</b> Platte mit 100${NB}°C, CO₂ schluckt vor allem Strahlen um 15 Mikrometer. Wie viel genau, hängt von Länge und Druck ab, hier vereinfacht. Die Teilchen sind riesig gezeichnet.</li><li><b>−18 und 15 Grad:</b> −18 folgt aus der Strahlung, die die Erde von der Sonne aufnimmt. Bei einer Eiswelt wäre es noch kälter, weil Eis das Licht zurückwirft. Den größten Teil der Decke macht der Wasserdampf, aber CO₂ steuert, wie viel davon in der Luft ist.</li><li><b>CO₂-Messungen:</b> echte Monatswerte vom Mauna Loa, bis November 2026 (NOAA und Scripps). Vor 1958: Luftbläschen im Eis, gerundet.</li><li><b>Woher kommt es?</b> Das zusätzliche CO₂ trägt die Handschrift von Kohle, Öl und Gas: Seine Kohlenstoffsorten passen dazu, und der Sauerstoff nimmt ab.</li><li><b>Temperaturen:</b> echte Jahreswerte (NOAA) gegen das Mittel 1850 bis 1900.</li><li><b>Gut 2 Grad:</b> Dass zwei Kurven zusammenpassen, beweist allein noch nichts. Den Grund liefert Tyndalls Messung. Auch andere Gase wärmen, Staub und Ruß kühlen, das gleicht sich hier grob aus. Auf lange Sicht rechnet die Forschung mit rund 3 Grad je Verdopplung, wahrscheinlich 2,5 bis 4.</li></ul>`); }
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const g = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = g; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (g - takt) * .04; traege = takt > .045 ? traege + g : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
let sonne = 1;
function bewege(dt) {
  uhr += dt; HW.takt(dt); const k = 1 - exp(-dt * 6), kk = 1 - exp(-dt * 3.4); for (const n of ['x', 'y', 'w', 'h']) F[n] += (frei[n] - F[n]) * k; const z = ziel(); for (const n in z) K[n] += (z[n] - K[n]) * (greif === 'dreh' ? 1 : kk); sonne += ((Z.zeit > C.SONNE ? 0 : 1) - sonne) * k; const s = gelb() + HW.wort() + ev(st().text); if (s !== stand) { stand = s; zeige(); } else werte();
}
const auf = $('auf').getContext('2d'), tb = $('tafelbild').getContext('2d'), BLAU = '#6fb7ff', GUT = '#7ff0a8', ROT = '#ff8d6a', GELB = '#ffc52e';
function gross(c) { const d = min(2, devicePixelRatio || 1), e = c.canvas, w = e === $('auf') ? innerWidth : e.clientWidth, h = e === $('auf') ? innerHeight : e.clientHeight; if (e.width !== round(w * d) || e.height !== round(h * d)) { e.width = round(w * d); e.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); return [w, h]; }
function male() {
  const w = innerWidth, h = innerHeight, i = st().id, orte = {}, W = welt(), P = (...p) => S.punkt(...p); S.groesse(w, h); S.zeig(W); S.kamera([K.x, K.y, K.z], K.w, max(-85, min(85, K.la)), K.lo, F, W === 'rohr' ? 1.9 : 1);
  if (W === 'glas') { S.sonne(sonne); const a = C.luft(Z.zeit), b = C.gas(Z.zeit); S.grad(0, a); S.grad(1, b); orte['Luft ' + round(a) + ' °C'] = P(-.95, 1.5, 0); orte['CO₂ ' + round(b) + ' °C'] = P(.95, 1.5, 0); }
  if (W === 'rohr') { S.waerme(uhr, Z.gas, .05 + .9 * C.rest(Z.gas)); orte['heiße Platte'] = P(-2.75, .85, 0); orte.Wärmemesser = P(2.7, .98, 0); if (Z.gas > .1) orte['CO₂'] = P(0, .8, 0); }
  if (W === 'erde') { const u = S.ue, n = (C.wertCO2(Z.jahr) - 315) / 115, t = i === 'passt' ? min(1, Z.je / 4) : 0; u.zeit.value = uhr; u.eis.value = i === 'erde' ? max(0, 1 - Z.decke * 1.05) : 0; u.dunst.value = i === 'erde' ? Z.decke * .55 : i === 'messen' ? .25 + .75 * n : .5 + .4 * t; u.glut.value = t * .6; S.strahlen(uhr, i === 'erde' ? Z.decke * .6 : .62, i === 'messen' ? 0 : i === 'erde' ? 1 : .6); S.marke.visible = i === 'messen'; if (i === 'messen') { const q = P(...ort(19.5, -155.6)); if (q.vorn) orte['Mauna Loa'] = { ...q, y: q.y - 24 }; } }
  S.male(); gross(auf); tafelbild(i); schilder($('karte').hidden ? orte : {});
}

// ---------- kleines Bild im Bedienfeld ----------
const schrift = (t, x, y, f = '#c9d5f7', a = 'left', s = '500 14px Barlow,sans-serif') => { tb.font = s; tb.textAlign = a; tb.fillStyle = f; tb.fillText(t, x, y); }, strich = (p, f, d, l = []) => { tb.beginPath(); p.forEach(([x, y]) => tb.lineTo(x, y)); tb.strokeStyle = f; tb.lineWidth = d; tb.lineJoin = 'round'; tb.setLineDash(l); tb.stroke(); tb.setLineDash([]); }, punkt = (x, y, r, f) => { tb.beginPath(); tb.arc(x, y, r, 0, 7); tb.fillStyle = f; tb.fill(); };
function tafelbild(i) {
  if ($('tafelbild').hidden) return; const [w, h] = gross(tb), L = 30, r = w - 8, y0 = h - 18, achsen = () => strich([[L, 6], [L, y0], [r, y0]], '#33478a', 1.5);
  if (i === 'glas') { const X = t => L + t / C.ENDE * (r - L), Y = c => y0 - (c - 24) / 31 * (y0 - 8); tb.fillStyle = '#ffc52e1c'; tb.fillRect(L, 6, X(C.SONNE) - L, y0 - 6); achsen(); schrift('Sonne', X(5), h - 4, '#c9d5f7', 'center'); schrift('Schatten', X(15), h - 4, '#7f95cf', 'center'); schrift('50°', 4, Y(50) + 5, '#7f95cf'); schrift('30°', 4, Y(30) + 5, '#7f95cf'); for (const [f, c] of [[C.luft, BLAU], [C.gas, ROT]]) { const p = []; for (let t = 0; t <= Z.zeit + .01; t += .1) p.push([X(t), Y(f(t))]); strich(p, c, 2.8); punkt(X(Z.zeit), Y(f(Z.zeit)), 4.5, c); } if (Z.zeit > 4) { schrift('CO₂', X(min(Z.zeit, 9)) - 8, Y(C.gas(min(Z.zeit, 9))) + (Z.zeit > 9 ? 16 : 17), ROT, 'right'); schrift('Luft', X(min(Z.zeit, 9)) - 8, Y(C.luft(min(Z.zeit, 9))) + 17, BLAU, 'right'); } }
  if (i === 'rohr') { const X = l => 10 + (l - 3) / 22 * (w - 20), H = C.planck(7.8, 373), Y = v => y0 - v / H * (y0 - 12), p = [], q = []; for (let l = 3; l <= 25; l += .1) { const v = C.planck(l, 373); p.push([X(l), Y(v)]); q.push([X(l), Y(v * C.durch(l, Z.gas))]); } tb.beginPath(); tb.moveTo(X(3), y0); for (const a of q) tb.lineTo(...a); tb.lineTo(X(25), y0); tb.fillStyle = '#ff7a3a55'; tb.fill(); strich(p, '#ffffff70', 1.6, [5, 5]); strich(q, ROT, 2.6); strich([[10, y0], [w - 10, y0]], '#33478a', 1.5); schrift('Sorten der Wärmestrahlen', 10, h - 4, '#7f95cf'); if (Z.gas > .2) schrift('fehlt', X(15) + 4, Y(C.planck(15, 373)) - 6, '#fff', 'center'); }
  if (i === 'messen') { const X = j => L + (j - 1958) / 69 * (r - L), Y = c => y0 - (c - 308) / 128 * (y0 - 8); achsen(); for (const c of [320, 420]) schrift(c, 3, Y(c) + 5, '#7f95cf'); for (const j of [1960, 1980, 2000, 2020]) schrift(j, X(j), h - 4, '#7f95cf', 'center'); const p = []; for (let n = 0, j; (j = C.monat(n)) <= weiteste + .01; n++) p.push([X(j), Y(C.wertCO2(j))]); strich(p, ROT, 1.8); punkt(X(Z.jahr), Y(C.wertCO2(Z.jahr)), 5, GELB); }
  if (i === 'passt') { const X = j => L + (j - C.VON) / (C.BIS - C.VON) * (r - L), Y = t => y0 - (t + .45) / 2.1 * (y0 - 6), p = [], q = []; achsen(); for (let j = C.VON; j <= C.BIS; j++) { p.push([X(j), Y(C.gemessen(j))]); q.push([X(j), max(4, Y(C.gerechnet(j, Z.je)))]); } for (const t of [0, 1]) { schrift((t ? '+' : '') + t + '°', 4, Y(t) + 5, '#7f95cf'); strich([[L, Y(t)], [r, Y(t)]], '#33478a70', 1); } for (const j of [1850, 1900, 1950, 2000]) schrift(j, max(L + 16, X(j)), h - 4, '#7f95cf', 'center'); strich(p, '#fff', 1.6); strich(q, fertig.passt ? GUT : GELB, 3); schrift('gemessen', L + 8, 18, '#fff'); schrift('deine Rechnung', L + 80, 18, fertig.passt ? GUT : GELB); }
}
const alle = {};
function schilder(orte) { const feld = $('schilder'); for (const n in orte) alle[n] ||= feld.appendChild(Object.assign(document.createElement('div'), { className: 'sch', textContent: n })); for (const n in alle) { const o = orte[n], e = alle[n]; if (!o || !o.da || o.x < F.x - 10 || o.x > F.x + F.w + 10 || o.y < F.y - 20 || o.y > F.y + F.h + 24) { e.style.visibility = 'hidden'; continue; } e.style.visibility = 'visible'; const b = e.offsetWidth / 2 + 6, h = e.offsetHeight / 2 + 3; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, o.x))}px,${max(F.y + h, min(F.y + F.h - h, o.y))}px) translate(-50%,-50%)`; } }

// ---------- Finger ---------- Ziehen dreht das Bild
{ const g = $('gl'); let q = null;
  g.addEventListener('pointerdown', e => { HW.halt(); if (!e.isPrimary || !S) return; ton.start(); greif = 'dreh'; q = { x: e.clientX, y: e.clientY, la: dreh.la, lo: dreh.lo }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; dreh.lo = q.lo - (e.clientX - q.x) * .5; dreh.la = max(stufe < 2 ? -14 : -80, min(60, q.la + (e.clientY - q.y) * .4)); });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; greif = null; }); }
$('eins').onclick = los; $('zurueck').onclick = () => { ton.start(); if (stufe) gehe(stufe - 1); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
const ORT = import.meta.url.replace(/[^/]*$/, ''), bild = async n => { const b = new Image(); b.src = ORT + n; await b.decode(); return b; };
S = new Szene($('gl'), await bild('erde.webp')); platz(); Object.assign(F, frei); Object.assign(K, ziel()); $('eins').disabled = false; regler(); zeige(); requestAnimationFrame(frame);
