// Ablauf: anstoßen, heranschwenken, Kraft ablesen, andere Seite, Erde wiegen, Erdinneres, Abstand ändern. Der gelbe Knopf steht immer da und macht notfalls den Handgriff selbst. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Ton } from './ton.js';
import { Szene, SKALA, JE, ARM } from './szene.js';
import { NAH, ABSTAND, DAUER, GEWICHT, ruhe, kraft, punkt, zugErde } from './physik.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, sin, cos, PI, round, floor, atan2, hypot } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
const GELB = '#ffc52e', WEISS = '#fff', GRUEN = '#7ff0a8', LEISE = '#c9d5f7', GRUENLICHT = '#8dffbb', RAFFER = 200, OM = 2 * PI / DAUER, FERNER = .09;
const START = 0, SCHWING = 1, RECHTS = 2, LESEN = 3, LINKS = 4, ERDE = 5, INNEN = 6, FREI = 7;
let S, st = START, zeit = 0, frei = null, geschoben = false, selbst = false, uhr = 0, blende = 0, kasten = []; const F = { x: 0, y: 0, w: 1, h: 1 };
const D = { w: 0, v: 0 }, W = { x: 0, phi: PI / 2, r: ABSTAND, marke: 0, masse: 2 }; let mess = 1;      // D: wirkliche Drehung und Drehtempo des Balkens
const ziel = () => ruhe(W.phi, W.r), steht = () => abs(D.w - ziel()) < 2.5e-5 && abs(D.v) < 1.2e-7, hin = () => W.x > .995, F0 = () => mess * 1e-9, passt = () => abs(zugErde(W.masse * 1e24, F0()) / GEWICHT - 1) < .004, masse = () => GEWICHT / zugErde(1e24, F0());
const trifft = () => abs(W.marke - punkt(D.w)) < .012;

// ---------- Texte ----------
const T = {
  [START]: () => 'Zwei Goldkugeln hängen an einem Faden, dünner als ein Haar. Stoß sie sanft an!',
  [SCHWING]: () => uhr < DAUER ? 'Ein Spiegel am Balken lenkt den Laserstrahl auf die Skala. So sieht man die kleinste Drehung.' : 'Einmal hin und her dauert zehn Minuten! So weich ist der Faden. Schon ein winziger Zug dreht ihn.',
  [RECHTS]: () => !hin() ? 'Schwenke die schweren Kugeln dicht an die kleinen heran. Eine Glaswand trennt sie.' : steht() ? 'Die Goldkugeln werden zu den schweren hingezogen! Der verdrehte Faden hält dagegen.' : 'Schau auf den Lichtpunkt. Er wandert!',
  [LESEN]: () => trifft() ? `${komma(mess)} Milliardstel Newton! So stark zieht jede schwere Kugel an ihrer Goldkugel. So wenig wiegt ein Staubkorn.` : 'Die Skala zeigt die Kraft direkt an. Schieb die Marke unter den Lichtpunkt.',
  [LINKS]: () => !hin() ? 'Gegenprobe: Schwenke die schweren Kugeln auf die andere Seite.' : steht() ? 'Gleich viel, nur nach der anderen Seite. Es sind also wirklich die Kugeln, die ziehen.' : 'Der Lichtpunkt wandert in die andere Richtung.',
  [ERDE]: () => passt() ? `Die Erde wiegt rund ${round(masse())} Billionen Billionen Kilogramm.` : `Auch die Erde zieht an der Goldkugel, eine Waage zeigt 0,196${NB}N. Wie schwer muss die Erde dafür sein?`,
  [INNEN]: () => 'Die Erde ist 5,5-mal so schwer wie gleich viel Wasser, Gestein nur etwa dreimal. Tief innen muss etwas Schwereres stecken: Eisen!',
  [FREI]: () => W.r < ABSTAND * 1.03 ? 'Und wenn die Kugeln weiter auseinander sind? Probier es!' : W.r < FERNER * .985 ? 'Der Zug wird schnell schwächer. Geh auf den doppelten Abstand!' : 'Doppelter Abstand, nur noch ein Viertel des Zugs. Das gilt auch für Erde, Mond und Sonne.' };
const KNOPF = { [START]: 'Sanft anstoßen', [SCHWING]: 'Schwere Kugeln heran', [RECHTS]: () => !hin() ? 'Heranschwenken' : steht() ? 'Genau ablesen' : 'Vorspulen', [LESEN]: () => trifft() ? 'Andere Seite probieren' : 'Marke setzen', [LINKS]: () => !hin() ? 'Hinüberdrehen' : steht() ? 'Und damit die Erde wiegen' : 'Vorspulen', [ERDE]: () => passt() ? 'Was steckt in ihr?' : 'Passend machen', [INNEN]: 'Weiter weg ausprobieren', [FREI]: 'Was ist belegt?' };
const WER = { [SCHWING]: 'Erdacht von John Michell, England, vor 1793', [LINKS]: 'So gemessen von Henry Cavendish, London, 1798', [INNEN]: 'Henry Cavendish fand 1798 den Wert 5,48', [FREI]: 'Gesetz von Isaac Newton, 1687' };
const REGLER = { [RECHTS]: ['Drehtisch', () => W.x > .995 ? 'ganz nah' : `${round(W.x * 100)}${NB}%`], [LESEN]: ['Marke', () => komma(W.marke)], [LINKS]: ['Drehtisch', () => W.x > .995 ? 'andere Seite' : `${round(W.x * 100)}${NB}%`], [ERDE]: ['Erde', () => `${komma(W.masse)} Bill. Bill. kg`], [FREI]: ['Abstand', () => `${komma(W.r * 100)}${NB}cm`] };
const stell = { [RECHTS]: x => { W.x = x > .97 ? 1 : x; W.phi = PI / 2 + (NAH - PI / 2) * W.x; }, [LINKS]: x => { W.x = x > .97 ? 1 : x; W.phi = NAH + (PI - 2 * NAH) * W.x; }, [LESEN]: x => marke(x), [ERDE]: x => { W.masse = 1 + 9 * x; if (abs(W.masse - masse()) < .12) W.masse = masse(); }, [FREI]: x => { W.r = ABSTAND + (x > .97 ? 1 : x) * (FERNER - ABSTAND); W.phi = atan2(W.r, .1); } };
const marke = x => { const p = punkt(D.w); W.marke = 4 * x - 2; if (abs(W.marke - p) < .04) W.marke = p; if (trifft()) mess = round(p * 10) / 10; };
const inRegler = { [RECHTS]: () => W.x, [LINKS]: () => W.x, [LESEN]: () => (W.marke + 2) / 4, [ERDE]: () => (W.masse - 1) / 9, [FREI]: () => (W.r - ABSTAND) / (FERNER - ABSTAND) };
const zielRegler = { [RECHTS]: () => 1, [LINKS]: () => 1, [LESEN]: () => (punkt(D.w) + 2) / 4, [ERDE]: () => (masse() - 1) / 9 };
const bereit = () => st === RECHTS || st === LINKS ? hin() && steht() : st === LESEN ? trifft() : st === ERDE ? passt() : true;
const BILD = ['Eine Drehwaage: Balken mit zwei Goldkugeln an einem Faden, davor und dahinter schwere Kugeln', 'Der Balken schwingt, ein Lichtpunkt wandert auf der Skala', 'Die schweren Kugeln nähern sich den Goldkugeln', 'Skala mit Lichtpunkt', 'Die schweren Kugeln schwenken auf die andere Seite', 'Eine Goldkugel zwischen einer Wolframkugel und der Erde', 'Die aufgeschnittene Erde mit Eisenkern', 'Drehwaage von oben, der Abstand ist einstellbar'];

let satzJetzt = ''; function satz(t) { if (t !== satzJetzt) $('satz').innerHTML = `<p>${satzJetzt = t}</p>`; }
const wert = x => typeof x === 'function' ? x() : x; let sperre = 0, knopfAlt = '';
function zeige(vonselbst) {
  document.body.classList.toggle('idle', st === START); satz(T[st]()); const w = WER[st] || ''; $('wer').textContent = w; $('wer').hidden = !w; const r = REGLER[st]; $('feld').hidden = !r;
  const f = st === ERDE && passt() ? [`<b class="erg lang">${round(masse())}${'\u2009000'.repeat(8)}${NB}kg</b>`] : []; $('formel').hidden = !f.length; $('formel').innerHTML = f.map((x, i) => `<div class="${f.length > 1 && !i ? 'alt' : ''}">${x}</div>`).join('');
  if (r) { $('feld').querySelector('label').textContent = r[0]; $('wert').textContent = r[1](); $('reg').setAttribute('aria-valuetext', r[1]()); const s = $('feld').querySelector('.schieb'); s.hidden = geschoben; s.classList.toggle('rechts', st === LESEN); $('reg').classList.toggle('ruft', !geschoben); }
  const l = $('los'), k = wert(KNOPF[st]); if (vonselbst && k !== knopfAlt) { l.classList.remove('neu'); void l.offsetWidth; l.classList.add('neu'); sperre = performance.now() + 900; setTimeout(() => l.classList.remove('neu'), 950); } knopfAlt = k; l.textContent = k; $('zurueck').hidden = st === START; $('gl').setAttribute('aria-label', BILD[st]); platz();
}
function platz() {                                                              // Fläche, die Text und Bedienfeld frei lassen
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, t = $('titel').getBoundingClientRect(), o = st === START ? quer || !t.height ? 58 : t.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } const l = flach ? 66 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(110, b - o) };
}
function geh(n) {
  const vor = n > st, alt = st; st = n; sperre = 0; selbst = false; geschoben = !vor; W.r = ABSTAND; const still = () => { D.w = ziel(); D.v = 0; };
  if (n <= SCHWING) { W.phi = PI / 2; W.x = 0; D.w = 0; D.v = 0; uhr = 0; if (n === SCHWING) D.v = .0033 * OM; }
  if (n === RECHTS) { W.x = vor ? 0 : 1; W.phi = vor ? PI / 2 : NAH; if (!vor) still(); }
  if (n === LESEN) { W.phi = NAH; still(); W.marke = vor ? 0 : punkt(D.w); }
  if (n === LINKS) { W.x = vor ? 0 : 1; W.phi = vor ? NAH : PI - NAH; still(); }
  if (n === ERDE) W.masse = vor ? 2 : masse(); if (n === FREI) { W.phi = NAH; still(); }
  const zwei = i => i === ERDE || i === INNEN; if (zwei(n) !== zwei(alt) || n === INNEN || alt === INNEN) blende = 1; if (REGLER[n]) $('reg').value = inRegler[n]() * 1000; S.dreh.a = S.dreh.b = 0; zeige();
}
$('los').onclick = () => {
  if (performance.now() < sperre) return; ton.start(); if (st === FREI) return tafel();
  if (!bereit()) { geschoben = true; if ((st === RECHTS || st === LINKS) && hin()) { D.w = ziel(); D.v = 0; ton.gut(); } else selbst = true; return zeige(); }
  ton.ping(420, .25, .1, 'sine', 1.4); geh(st + 1);
};
$('zurueck').onclick = () => { if (!$('karte').hidden) return zu(); ton.ping(300, .2, .08, 'sine', .7); geh(max(START, st - 1)); };
$('reg').oninput = () => { ton.start(); const a = bereit(); selbst = false; geschoben = true; stell[st]($('reg').value / 1000); zeige(true); if (!a && bereit()) ton.gut(); };
$('reg').onchange = () => { if (REGLER[st]) $('reg').value = inRegler[st]() * 1000; };
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); platz(); $('los').focus({ preventScroll: true }); }
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>
<li>Henry Cavendish maß mit Bleikugeln von 158${NB}kg und 0,73${NB}kg an einem Holzbalken von knapp zwei Metern. Sein Ergebnis von 1798: Die Erde ist 5,48-mal so dicht wie Wasser. Dabei verrechnete er sich ein wenig, aus seinen Messungen folgt 5,45. Heute gilt 5,51.</li>
<li>Unser Gerät ist modern und selbst entworfen: 1,5${NB}kg Wolfram, 20${NB}g Gold, Mitte zu Mitte 4,5${NB}cm. Seine Bewegung ist mit der heute bekannten Stärke der Schwerkraft gerechnet, nicht gemessen.</li>
<li>2021 gelang so eine Messung in Wien sogar mit zwei Goldkugeln von nur rund 90${NB}Milligramm.</li></ul>
<h2>Wer hatte die Idee?</h2><dl class="namen"><dt>1687</dt><dd><b>Isaac Newton</b> schreibt: Jede Masse zieht jede andere an. Bei doppeltem Abstand bleibt ein Viertel.</dd><dt>vor 1793</dt><dd><b>John Michell</b> denkt sich den Versuch aus und baut die Waage. Er stirbt, bevor er messen kann.</dd><dt>1798</dt><dd><b>Henry Cavendish</b> baut sie um und misst.</dd></dl>
<h2>Wie wird gerechnet?</h2><ul><li>Skala: Je weicher der Faden, desto langsamer schwingt der Balken. Aus zehn Minuten für eine Schwingung lässt sich ausrechnen, wie viel Kraft zu welcher Drehung gehört. Danach sind die Striche beschriftet.</li><li>Erde: Sie zieht ${round(GEWICHT / F0() / 1e6)} Millionen Mal so stark wie die Wolframkugel. Ihre Mitte ist aber 142 Millionen Mal so weit weg, und das zählt doppelt: 142 Millionen mal 142 Millionen.</li></ul>
<h2>Was ist vereinfacht?</h2><ul><li>Die Drehung ist im Bild 20-fach übertrieben, die Zeit läuft 200-mal so schnell. Die Skala steht in Wirklichkeit 5${NB}Meter entfernt.</li><li>Dass die Goldkugeln beim Drehen etwas näher rücken, haben wir weggelassen.</li><li>Dass innen gerade Eisen steckt, folgt nicht aus dem Gewicht allein. Dafür sprechen auch Erdbebenwellen und Meteoriten.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', 'Was ist belegt?'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}

// ---------- Zeichnung über dem Bild ----------
const ov = $('ov'), c = ov.getContext('2d');
function wort(t, x, y, farbe = WEISS, aus = 'center', g = 17) {                      // Schild auf dem Bild, bleibt in der freien Fläche
  c.font = `600 ${g}px "Barlow Condensed",sans-serif`; const b = c.measureText(t).width; let l = aus === 'center' ? x - b / 2 : aus === 'right' ? x - b : x; l = klemm(l, F.x + 6, F.x + F.w - 6 - b); y = klemm(y, F.y + g * .45, F.y + F.h - g * .45); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#04081ad0'; c.strokeText(t, l, y); c.fillStyle = farbe; c.fillText(t, l, y); kasten.push([t, l, y - g * .42, l + b, y + g * .42]);
}
const linie = (p, f, d, s = []) => { c.strokeStyle = f; c.lineWidth = d; c.lineCap = 'round'; c.setLineDash(s); c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.setLineDash([]); };
function pfeil(a, b, f, d = 5) { const l = hypot(b[0] - a[0], b[1] - a[1]); if (l < 4) return; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = min(d * 2.6, l * .8), e = [b[0] - u[0] * k, b[1] - u[1] * k]; c.lineCap = 'butt'; for (const [q, w] of [['#04081ac0', 3], [f, 0]]) { c.strokeStyle = c.fillStyle = q; c.lineWidth = d + w; c.beginPath(); c.moveTo(...a); c.lineTo(...e); c.stroke(); c.lineWidth = w; c.beginPath(); c.moveTo(...b); c.lineTo(e[0] - u[1] * k * .66, e[1] + u[0] * k * .66); c.lineTo(e[0] + u[1] * k * .66, e[1] - u[0] * k * .66); c.closePath(); c.fill(); if (w) c.stroke(); } }
function kugel(x, y, r, f) { const g = c.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r); f.forEach((q, i) => g.addColorStop(i / (f.length - 1), q)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
const WOLFRAM = ['#ffffff', '#aeb8c6', '#596474', '#1f2733'], GOLD = ['#fffbe0', '#ffcf5e', '#c98a1d', '#5e3a06'];
const p3 = (x, y, z) => S.ort(SKALA.clone().set(x, y, z)), minuten = () => `${floor(uhr / 60)}${NB}min`;
function schilder() {
  const a = p3(0, 2.2, 0), g = S.ort(S.gold(1)), w = S.ort(S.schwer(0)), q = p3(0, SKALA.y + .75, SKALA.z), l = p3(0, 1.45, -6.6);
  wort('Skala', q[0], q[1] - 12); wort('Faden', a[0] - 16, a[1], WEISS, 'right'); wort('Goldkugel 20 g', g[0] - 20, g[1] + 40, '#ffd98a', 'left'); linie([[g[0], g[1] + 8], [g[0], g[1] + 28]], '#ffd98a', 1.5); wort('Wolframkugel 1,5 kg', w[0], w[1] + 2); wort('Laser', l[0] + 26, l[1], GRUENLICHT, 'left');
}
function geraet() {
  if (st === START) return schilder(); const nah = st === FREI, k = kraft(W.r) / kraft();
  if (st === SCHWING) { wort(minuten(), F.x + F.w / 2, F.y + 18, uhr >= DAUER ? GRUEN : WEISS, 'center', 30); }
  if (st === RECHTS || st === LINKS || nah) { const n = nah ? 1 : hin() ? klemm(D.w / ziel()) : 0; if (n > .3) for (const i of [0, 1]) { const a = S.gold(i), b = S.schwer(i).sub(a), e = b.length(), z = a.clone().addScaledVector(b, .1 / e), t = a.clone().addScaledVector(b, (.35 + (nah ? 1.5 : .9) * n * k) / e); z.y = t.y = .3; pfeil(S.ort(z), S.ort(t), GELB, nah ? 6 : 5); } }
  if (nah) wort(`Zug ${komma(kraft(W.r) * 1e9, 2)} Milliardstel N`, F.x + F.w / 2, F.y + F.h - 38, GELB, 'center', 26);
  if (st >= SCHWING && st <= LINKS && st !== LESEN) wort('Zeitraffer, Drehung 20-fach übertrieben', F.x + F.w / 2, F.y + F.h - 12, LEISE, 'center', 15); else if (nah) wort('Drehung 20-fach übertrieben', F.x + F.w / 2, F.y + F.h - 12, LEISE, 'center', 15);
}
function lesen() {
  const da = trifft(), x = W.marke * JE, y = SKALA.y - .75, a = p3(x, y, SKALA.z), o = p3(x, SKALA.y - .38, SKALA.z), f = da ? GRUEN : GELB, k = 13; linie([o, a], f, 2.5); c.fillStyle = f; c.beginPath(); c.moveTo(a[0], a[1] - 2); c.lineTo(a[0] - k, a[1] + k * 1.5); c.lineTo(a[0] + k, a[1] + k * 1.5); c.fill(); wort(komma(W.marke), a[0], a[1] + k * 1.5 + 20, f, 'center', 30);
}
function erde() {
  const w = F.w, h = F.h, u = min(w, h * 1.05, 520), mx = F.x + w * .6, gy = F.y + h * .2, R = max(w, h) * 1.05, ey = F.y + h * .8 + R, L = h * .34, r = u * .085; c.save(); c.beginPath(); c.rect(F.x, 0, w, F.y + h + 6); c.clip();
  const g = c.createRadialGradient(mx, ey, R * .9, mx, ey, R * 1.05); g.addColorStop(0, '#173f6e'); g.addColorStop(.62, '#3f86bd'); g.addColorStop(.667, '#bfe6ff'); g.addColorStop(.69, '#5fa8e060'); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.beginPath(); c.arc(mx, ey, R * 1.05, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(mx, ey, R - 1, 0, 7); c.clip(); c.fillStyle = '#4d8a52b0'; for (const [a, b, e, n] of [[-.3, .1, .16, .05], [.12, .06, .13, .035], [.38, .13, .12, .06], [-.09, .17, .1, .03]]) { c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40 * 2 * PI, q = 1 + .22 * sin(3 * t + a * 9) + .13 * sin(7 * t); c.lineTo(mx + (a + e * q * cos(t)) * R, ey - R + (b * .8 + n * q * sin(t)) * R); } c.fill(); } c.restore();
  const x2 = mx - u * .42; kugel(x2, gy, r * 1.35, WOLFRAM); const p = zugErde(W.masse * 1e24, F0()) / GEWICHT, ok = passt(), f = ok ? GRUEN : GELB; pfeil([mx, gy], [mx, gy + L * min(p, 1.75)], f, 9); linie([[mx - 30, gy + L], [mx + 30, gy + L]], WEISS, 2.5, [6, 5]); pfeil([mx, gy], [mx - r * 1.05, gy], '#9fd0ff', 4); kugel(mx, gy, r * .5, GOLD);
  wort('Waage: 0,196 N', mx + 38, gy + L, WEISS, 'left'); if (!ok) wort(`${komma(p * GEWICHT, 3)} N`, mx + 18, gy + L * (p > .62 && p < 1.4 ? .5 : min(p, 1.6)), GELB, 'left', 24); else wort('passt', mx + 18, gy + L * .5, GRUEN, 'left', 24); wort('1,5 kg', x2, gy - r * 1.35 - 13); wort('4,5 cm', (x2 + mx) / 2 + 6, gy + r * 1.35 + 10, LEISE, 'center', 16); wort('20 g', mx + r * .5 + 10, gy - 12, '#ffd98a', 'left'); wort('0,000 000 001 N', mx - r * .6, gy - r * .5 - 32, '#9fd0ff', 'left', 16); wort('bis zur Erdmitte 6371 km', F.x + 10, F.y + h - 16, LEISE, 'left', 16); c.restore();
}
function innen() {
  const w = F.w, h = F.h, hoch = h > w * .75, r = hoch ? min(w * .33, h * .27) : min(h * .44, w * .23), x = hoch ? F.x + w * .36 : F.x + w * .27, y = hoch ? F.y + r + 8 : F.y + h / 2, a0 = -1.15, a1 = .75;
  kugel(x, y, r, ['#a7dcff', '#3f86bd', '#1c4a7a', '#081a33']); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = '#5a985ec0'; for (const [a, b, e, n] of [[-.5, -.25, .3, .32], [-.3, .5, .22, .26], [.1, -.75, .3, .12]]) { c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40 * 2 * PI, q = 1 + .2 * sin(3 * t + a * 9) + .12 * sin(5 * t); c.lineTo(x + (a + e * q * cos(t)) * r, y + (b + n * q * sin(t)) * r); } c.fill(); } c.restore();
  for (const [q, f, g] of [[1, '#6b3a22', '#8f4a26'], [.985, '#c4501d', '#e97a2a'], [.547, '#f0a030', '#ffc84a'], [.192, '#ffe9a0', '#fffbe6']]) { const v = c.createRadialGradient(x, y, 0, x, y, r * q); v.addColorStop(0, g); v.addColorStop(1, f); c.fillStyle = v; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * q, a0, a1); c.fill(); }
  const s = (t, q, a, f) => { const p = [x + r * q * cos(a), y + r * q * sin(a)], e = [x + r * 1.13, p[1]]; linie([p, e], '#ffffffb0', 1.5); wort(t, e[0] + 6, e[1], f, 'left'); }; s('Gestein', .78, -.55, '#ffb27a'); s('Eisen', .36, .15, '#ffe08a');
  const l = hoch ? F.x + 16 : F.x + w * .58, b = hoch ? w - 32 : w * .39, o = hoch ? y + r + 26 : F.y + h * .2, d = hoch ? (F.y + h - o - 8) / 4 : h * .18; [['Wasser', 1, '#6fc3ff'], ['Gestein', 3, '#e08a4a'], ['Erde', 5.5, GRUEN], ['Eisen', 7.9, '#ffd36a']].forEach(([t, v, f], i) => { const yy = o + d * (i + .5), lb = 62, m = b - lb - 42; wort(t, l, yy, WEISS, 'left', 18); c.fillStyle = f; const q = min(d * .5, 22); c.beginPath(); c.roundRect(l + lb, yy - q / 2, m * v / 7.9, q, 5); c.fill(); wort(v === 1 || v === 3 ? `${v}` : komma(v), l + lb + m * v / 7.9 + 8, yy, WEISS, 'left', 18); });
}
function male() {
  const w = innerWidth, h = innerHeight, zwei = st === ERDE || st === INNEN; S.groesse(w, h, F); if (!zwei) { S.setze(); S.male(); }
  const d = min(2, devicePixelRatio || 1); if (ov.width !== round(w * d) || ov.height !== round(h * d)) { ov.width = round(w * d); ov.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); kasten = [];
  if (zwei) { const g = c.createRadialGradient(w * .4, h * .3, 0, w * .4, h * .3, max(w, h) * .8); g.addColorStop(0, '#16233c'); g.addColorStop(1, '#060a14'); c.fillStyle = g; c.fillRect(0, 0, w, h); (st === ERDE ? erde : innen)(); } else if (st === LESEN) lesen(); else geraet();
  if (blende > 0) { c.globalAlpha = blende; c.fillStyle = '#04070f'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
}

// ---------- Takt ----------
let alt = 0, lahm = 0, voll = true;
function frame(jetzt) {                                                         // die Zeit läuft auch auf langsamen Rechnern richtig, dafür wird das Bild dort schlichter
  requestAnimationFrame(frame); const echt = (jetzt - alt) / 1000, dt = min(.6, max(.001, echt)); alt = jetzt; if (document.hidden) return; for (let r = dt; r > 0; r -= .05) bewege(min(.05, r)); male();
  if (voll && echt < 3) { lahm = max(0, lahm + (echt > .045 ? min(echt, .3) : -echt)); if (lahm > .8) { lahm = 0; voll = S.sparen(); } }
}
function bewege(dt) {
  zeit += dt; S.zeit = zeit; const q = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * q; blende = max(0, blende - dt * 2.2); const vorher = wert(KNOPF[st]), vt = T[st]();
  if (selbst) { const z = zielRegler[st]?.() ?? 0, x = inRegler[st](), s = dt * (st === RECHTS || st === LINKS ? .45 : .3), n = abs(z - x) <= s ? z : x + (z > x ? s : -s); stell[st](n); $('reg').value = inRegler[st]() * 1000; if (n === z) { selbst = false; if (bereit()) ton.gut(); } $('wert').textContent = REGLER[st][1](); }
  if (st > START) { const T_ = dt * RAFFER, n = 8, h = T_ / n, daempf = st === SCHWING ? .012 : .3; for (let i = 0; i < n; i++) { D.v += (-OM * OM * (D.w - ziel()) - 2 * daempf * OM * D.v) * h; D.w += D.v * h; } if (st === SCHWING) { const a = floor(uhr / DAUER); uhr += T_; if (floor(uhr / DAUER) > a) ton.ping(880, .2, .1); } }
  S.fahr(st === LESEN ? 'skala' : st === RECHTS || st === LINKS || st === FREI ? 'schwenk' : 'geraet', dt); S.stelle({ w: D.w, phi: W.phi, ab: W.r / .1 * ARM, n: punkt(D.w) }); if (wert(KNOPF[st]) !== vorher || T[st]() !== vt) { const da = bereit(); zeige(true); if (da && (st === RECHTS || st === LINKS)) ton.gut(); }
}
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary || !S) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, -.6, 1.2); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); window.bereit = true; zeige(); Object.assign(F, frei); S.fahr('geraet'); requestAnimationFrame(frame);
