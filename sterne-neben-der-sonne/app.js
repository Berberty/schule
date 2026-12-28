// Ablauf in acht Schritten: Sonne, Finsternis, Nacht, beide Fotos, Lichtweg, Messung, Theorie, Schwarzes Loch. Jeder Schritt wartet auf einen Tipp, „Zurück“ geht überall, nichts wird gespeichert.
import { Ton } from './ton.js';
import { Himmel } from './himmel.js';
import { SIEBEN, RAND, GEMESSEN, EINSTEIN, NEWTON, abstand, beste, ringradius } from './daten.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, sqrt, PI, round, hypot } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), weich = x => { x = klemm(x); return x * x * (3 - 2 * x); };
const GELB = '#ffc52e', WEISS = '#fff', GRUEN = '#7ff0a8', ROT = '#ff8d7a', LEISE = '#c9d5f7', komma = (x, n = 2) => x.toFixed(n).replace('.', ',');
const START = 0, FINSTER = 1, NACHT = 2, VERGLEICH = 3, WEG = 4, MESSEN = 5, THEORIE = 6, LOCH = 7, DAUER = 5.5, MAXIMAL = 600;
let H, st = START, zeit = 0, lauf = 0, film = 0, blende = 0, blitz = 0, flug = 0, lehre = 0, frei = null; const F = { x: 0, y: 0, w: 1, h: 1 };
const W = { fach: 1, kurve: 0, masse: 1 }, Z = { fach: 1, kurve: 0, masse: 1 }; let passt = false, geschoben = false, stern = .5, fass = false, gal = { x: 7, y: 5 };
const V = { x: 0, y: 0, k: 3, hell: 1, sonne: 1, korona: 0, mond: 60, sterne: 0, blick: 0, linse: -1, gx: 7, gy: 5 };

// ---------- Texte ----------
const T = {
  [START]: () => 'Auch am Tag stehen Sterne am Himmel, aber die Sonne blendet. Schieb den Mond davor!',
  [FINSTER]: () => lauf < DAUER ? fass ? 'Schieb ihn ganz vor die Sonne!' : 'Der Mond schiebt sich vor die Sonne. Es wird dunkel …' : `Sterne, ganz nah neben der Sonne! Nur fünf Minuten bleibt es dunkel. Fotografiere sie!`,
  [NACHT]: () => 'Sieben Wochen später: Die Sonne ist weitergezogen. Dieselben Sterne stehen nun am Nachthimmel.',
  [VERGLEICH]: () => W.fach < 1.5 ? 'Beide Fotos liegen übereinander. Sie sehen gleich aus. Vergrößere nur den Unterschied!' : W.fach < 250 ? 'Da tut sich etwas. Vergrößere weiter!' : 'Neben der Sonne scheinen die Sterne von ihr weggerückt, die nahen am meisten.',
  [WEG]: () => 'Das Licht läuft an der Sonne vorbei und wird zu ihr hin gebogen. Wir sehen den Stern dort, woher es ankommt. Zieh am Stern!',
  [MESSEN]: () => passt ? `Die Kurve passt. Am Sonnenrand wird das Licht um rund 2${NB}Bogensekunden gebogen, so klein wie ein Euro in 2,4${NB}km Entfernung.` : 'Jeder Punkt ist ein Stern von 1919. Schieb die Kurve, bis sie zu den Punkten passt!' + (geschoben ? W.kurve < 1.98 ? ' Noch höher.' : ' Etwas tiefer.' : ''),
  [THEORIE]: () => 'Mit Newtons Schwerkraft käme nur die Hälfte heraus. Einstein sagte: Die Sonne krümmt auch den Raum. Das passt viel besser.',
  [LOCH]: () => ringradius(W.masse) < 10 ? 'Nun ein Schwarzes Loch statt der Sonne, dahinter eine Galaxie. Mach es schwerer!' : hypot(gal.x, gal.y) < 4 ? 'Das Licht kommt ringsherum zu uns: ein Einsteinring. Solche Ringe sieht man wirklich am Himmel.' : 'Das Licht der Galaxie biegt sich um das Loch. Zieh die Galaxie genau dahinter!' };
const KNOPF = ['Mond davorschieben', 'Fotografieren', 'Noch einmal fotografieren', 'Warum ist das so?', 'Wie stark ist es?', 'Was sagt die Theorie?', 'Und bei viel mehr Masse?', 'Was ist belegt?'];
const WER = { [FINSTER]: 'Sobral, Brasilien, 29. Mai 1919: Crommelin und Davidson', [MESSEN]: 'Geplant von Frank Dyson und Arthur Eddington', [THEORIE]: 'Albert Einstein, November 1915' };
const REGLER = { [VERGLEICH]: ['Unterschied', () => `${round(W.fach)}-fach`], [MESSEN]: ['Am Sonnenrand', () => `${komma(W.kurve)}″`], [LOCH]: ['Masse', () => W.masse < 1.5 ? 'wie 1 Sonne' : `wie ${round(W.masse < 100 ? W.masse : round(W.masse / 10) * 10)} Sonnen`] };
const ausRegler = { [VERGLEICH]: x => W.fach = MAXIMAL ** x, [MESSEN]: x => W.kurve = x * 2.6, [LOCH]: x => W.masse = 3000 ** x }, inRegler = { [VERGLEICH]: () => Math.log(W.fach) / Math.log(MAXIMAL), [MESSEN]: () => W.kurve / 2.6, [LOCH]: () => Math.log(W.masse) / Math.log(3000) };
const BILD = ['Die Sonne blendet am blauen Himmel', 'Sonnenfinsternis mit Korona, daneben Sterne', 'Dieselben Sterne am Nachthimmel', 'Beide Fotos übereinander, weiß die Nacht, gelb neben der Sonne', 'Das Licht eines Sterns läuft gebogen an der Sonne vorbei zur Erde', 'Diagramm: Verschiebung von sieben Sternen gegen ihren Abstand von der Sonne', 'Diagramm mit den Kurven nach Newton und nach Einstein', 'Ein Schwarzes Loch vor einer Galaxie verzerrt ihr Bild'];
const bereit = () => st === FINSTER ? lauf >= DAUER : st === VERGLEICH ? W.fach >= 250 : st === MESSEN ? passt : st === LOCH ? ringradius(W.masse) >= 10 : true;

let satzJetzt = ''; function satz(t) { if (t !== satzJetzt) $('satz').innerHTML = `<p>${satzJetzt = t}</p>`; }
let sperre = 0; function zeige(vonselbst) {
  document.body.classList.toggle('idle', st === START); satz(T[st]()); const w = st === MESSEN && !passt ? '' : WER[st] || ''; $('wer').textContent = w; $('wer').hidden = !w; const r = REGLER[st]; $('feld').hidden = !r;
  if (r) { $('feld').firstChild.nextSibling.textContent = r[0]; $('wert').textContent = r[1](); $('reg').setAttribute('aria-valuetext', r[1]()); $('feld').querySelector('.schieb').hidden = geschoben; $('reg').classList.toggle('ruft', !geschoben); }
  const l = $('los'), da = bereit(); if (vonselbst && da && l.hidden) { l.classList.remove('neu'); void l.offsetWidth; l.classList.add('neu'); sperre = performance.now() + 900; setTimeout(() => l.classList.remove('neu'), 950); }      // wie auftritt() in versuch-stil/buehne.js
  l.textContent = KNOPF[st]; l.hidden = !da; $('zurueck').hidden = st === START; $('gl').setAttribute('aria-label', BILD[st]); $('gl').classList.toggle('zieh', [START, WEG, LOCH].includes(st)); platz();
}
function platz() {                                                              // Fläche, die Text und Bedienfeld frei lassen
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, t = $('titel').getBoundingClientRect(), o = st === START ? quer || !t.height ? 58 : t.bottom + 2 : flach ? 10 : 62; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } const l = flach ? 66 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(110, b - o) };
}
function geh(n) {
  const vor = n > st; st = n; sperre = 0; geschoben = false; if (n <= FINSTER) lauf = vor ? 0 : n === FINSTER ? DAUER : 0; if (n === VERGLEICH && vor) W.fach = Z.fach = 1; if (n === MESSEN && vor) { W.kurve = Z.kurve = 0; passt = false; flug = 0; } if (n === MESSEN && !vor) flug = 1; if (n === THEORIE) lehre = 0; if (n === LOCH) { W.masse = Z.masse = 1; gal = { x: 7, y: 5 }; }
  if (![FINSTER, THEORIE].includes(n) && !(n === START) && !(n === VERGLEICH && vor)) blende = 1; if (n === MESSEN && vor) blende = .6; film = 0; if (REGLER[n]) $('reg').value = inRegler[n]() * 1000; if (!vor && REGLER[n]) geschoben = true; zeige(); if (n > START) stelle(true);
}
function foto() { blitz = 1; ton.ping(1800, .05, .3, 'square', .5); ton.spaeter(.09, () => ton.ping(1200, .06, .25, 'square', .5)); }
$('los').onclick = () => { if (performance.now() < sperre || !bereit()) return; ton.start(); if (st === LOCH) return tafel(); if (st === FINSTER || st === NACHT) foto(); else ton.ping(st === START ? 180 : 420, st === START ? 4 : .25, .1, 'sine', st === START ? .4 : 1.4); geh(st + 1); };
$('zurueck').onclick = () => { if (!$('karte').hidden) return zu(); ton.ping(300, .2, .08, 'sine', .7); geh(max(START, st - 1)); };
$('reg').oninput = () => { ton.start(); const a = bereit(); geschoben = true; let x = $('reg').value / 1000; ausRegler[st](x);
  if (st === MESSEN) { const nah = abs(W.kurve - GEMESSEN) < (passt ? .13 : .07); if (nah) W.kurve = GEMESSEN; if (nah && !passt) ton.gut(); passt = nah; } zeige(true); if (!a && bereit() && st !== MESSEN) ton.gut(); };
$('reg').onchange = () => { if (REGLER[st]) $('reg').value = inRegler[st]() * 1000; };
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); platz(); $('los').focus({ preventScroll: true }); }
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>
<li>Die sieben Sterne standen am 29. Mai 1919 wirklich so neben der Sonne. Ihre Orte stammen aus einem heutigen Sternkatalog, den Sonnenort haben wir berechnet.</li>
<li>Die Messwerte stehen in der Arbeit von 1920. Gezeigt ist nur, wie weit jeder Stern von der Sonne weg verschoben war.</li>
<li>Die Fotos aus Sobral ergaben 1,98${NB}Bogensekunden, unsicher um etwa 0,12. Ein zweites Team mit Arthur Eddington auf der Insel Príncipe fand durch Wolken 1,61, unsicher um 0,30. Einstein hatte 1,75 vorhergesagt.</li>
<li>Ein zweites Fernrohr in Sobral ergab nur 0,93. Seine Bilder waren unscharf, darum zählten sie kaum. Darüber wurde später gestritten. Viel genauere Messungen mit Radiowellen haben Einstein seither bestätigt, 2009 auf 0,03${NB}% genau.</li></ul>
<h2>Wer hatte die Idee?</h2><dl class="namen"><dt>1801</dt><dd><b>Johann Georg von Soldner</b> berechnet mit Newtons Schwerkraft, wie stark die Sonne Licht ablenkt. Schon 1784 deutete Henry Cavendish das an.</dd><dt>1911</dt><dd><b>Albert Einstein</b> kommt zuerst auf fast denselben halben Wert.</dd><dt>1915</dt><dd><b>Albert Einstein</b> verdoppelt ihn mit der fertigen Allgemeinen Relativitätstheorie.</dd><dt>1919</dt><dd><b>Frank Dyson</b> plant die Messung. <b>Andrew Crommelin</b> und <b>Charles Davidson</b> fotografieren in Sobral, <b>Arthur Eddington</b> und <b>Edwin Cottingham</b> auf Príncipe.</dd></dl>
<h2>Was ist vereinfacht?</h2><ul><li>Der gebogene Lichtweg ist stark übertrieben, Größen und Abstände stimmen dort nicht.</li><li>Die Finsternis läuft im Zeitraffer. Korona und Farben haben wir nachempfunden.</li><li>Das Schwarze Loch ist ein Gedankenspiel: Es stünde so weit weg wie die Sonne, und so schwer würde es die Erde aus ihrer Bahn reißen. Die Galaxie ist erfunden und viel größer am Himmel als die meisten. Die Verzerrung ist nach Einsteins Formel gerechnet.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', 'Was ist belegt?'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}

// ---------- Bild ----------
const mitte = () => ({ x: F.x + F.w / 2, y: F.y + F.h / 2 }), feld = () => { const m = mitte(), k = min((F.w - 16) / 134, (F.h - 46) / 138); return { k, x: m.x - 21.5 * k, y: m.y - 14 + 19.5 * k }; };
function stelle(sofort, dt = 0) {                                                // Ziel des Himmels je Schritt
  const m = mitte(), q = sofort ? 1 : 1 - exp(-dt * 2.2), z = { hell: 0, sonne: 0, korona: 0, mond: 900, sterne: 0, blick: 0, linse: -1 }, k0 = min(F.w, F.h * .95) / 78; let k = k0, x = m.x, y = m.y;
  if (st === START) { Object.assign(z, { hell: 1, sonne: 1, mond: 42 }); }
  if (st === FINSTER) { const d = mondweg(), f = klemm(d / (RAND * 2)); Object.assign(z, { sonne: 1, mond: d, hell: f ** .33, korona: klemm(1 - f * 22), sterne: klemm(1 - f * 14) }); if (lauf > DAUER - .7) ({ k, x, y } = feld()); }
  if (st === NACHT) { z.sterne = 1; ({ k, x, y } = feld()); }
  if (st === VERGLEICH) ({ k, x, y } = feld());
  if (st === WEG) { const w = weg(); z.sonne = 1; z.blick = 1; k = w.R / RAND; x = w.sx; y = w.sy; }
  if (st === LOCH) { z.linse = ringradius(Z.masse); k = min(F.w, F.h) / 92; }
  Object.assign(V, z); const s = st === WEG || st === LOCH ? 1 : q; V.k += (k - V.k) * s; V.x += (x - V.x) * s; V.y += (y - V.y) * s; V.gx = gal.x; V.gy = gal.y;
}
const mondweg = () => 42 * (1 - weich(lauf / (DAUER - .9)));
function mondzu(d) { d = klemm(d / 42); let u = 0, o = 1; for (let i = 0; i < 24; i++) { const m = (u + o) / 2; if (1 - weich(m) > d) u = m; else o = m; } lauf = u * (DAUER - .9); }      // Mond auf den Abstand d (Bogenminuten) stellen
function weg() {                                                                 // Lichtweg vom Stern (oben) zur Erde (unten), Ablenkung stark übertrieben
  const b0 = min(F.w, 560), l = F.x + (F.w - b0) / 2, R = min(b0 * .115, F.h * .11), sx = l + b0 * .3, oben = F.y + 40, unten = F.y + F.h - 26, sy = (oben + unten) / 2, ex = l + b0 * .47, X = l + b0 * (.5 + .34 * stern), hh = unten - oben, ts = unten - sy; let b = R * 2, m = 0, c = 0, ka = 0, w = 1;
  for (let i = 0; i < 40; i++) { const al = min(.62, .6 * R * 1.2 / max(b, R * 1.1)); ka = -al / 2; w = b * .9; const A = ka * sqrt(ts * ts + w * w), B = ka * sqrt((hh - ts) ** 2 + w * w); m = (X - B - ex + A) / hh; c = ex - A + m * ts; b += (max(R * 1.12, c + ka * w - sx) - b) * .4; }
  const bahn = t => c + m * (t - ts) + ka * sqrt((t - ts) ** 2 + w * w), s0 = m - ka * ts / sqrt(ts * ts + w * w); return { R, sx, sy, ex, unten, oben, hh, X, bahn, schein: ex + s0 * hh, s0 };
}
const ov = $('ov'), c = ov.getContext('2d'); let kasten = [];
function wort(t, x, y, farbe = WEISS, aus = 'center', g = 17) {                      // Schild auf dem Bild, bleibt in der freien Fläche
  c.font = `600 ${g}px "Barlow Condensed",sans-serif`; const b = c.measureText(t).width; let l = aus === 'center' ? x - b / 2 : aus === 'right' ? x - b : x; l = klemm(l, F.x + 6, F.x + F.w - 6 - b); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#04081ae0'; c.strokeText(t, l, y); c.fillStyle = farbe; c.fillText(t, l, y); kasten.push([t, l, y - g / 2, l + b, y + g / 2]);
}
const punkt = (x, y, r, f, h = 0) => { if (h) { const g = c.createRadialGradient(x, y, 0, x, y, h); g.addColorStop(0, f); g.addColorStop(1, 'transparent'); c.globalAlpha *= .5; c.fillStyle = g; c.beginPath(); c.arc(x, y, h, 0, 7); c.fill(); c.globalAlpha /= .5; } c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const linie = (p, f, d, s = []) => { c.strokeStyle = f; c.lineWidth = d; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash(s); c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.setLineDash([]); };
function male() {
  H.male(V, zeit); const w = innerWidth, h = innerHeight, d = H.dichte; if (ov.width !== round(w * d) || ov.height !== round(h * d)) { ov.width = round(w * d); ov.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.globalAlpha = 1; kasten = [];
  if (st === START) { const R = RAND * V.k; wort('Sonne', V.x, V.y + R + 18); wort('Mond', V.x + 42 * V.k, V.y - R - 14, WEISS); c.strokeStyle = '#ffffff70'; c.lineWidth = 1.5; c.setLineDash([4, 5]); c.beginPath(); c.arc(V.x + 42 * V.k, V.y, R * 1.035, 0, 7); c.stroke(); c.setLineDash([]); }
  if (st === FINSTER && lauf >= DAUER || st === NACHT) sucher(); if (st === FINSTER && lauf >= DAUER) { wort('Mond', V.x, V.y); }
  if (st === VERGLEICH) vergleich(); if (st === WEG) lichtweg(); if (st === MESSEN || st === THEORIE) diagramm(); if (st === LOCH) loch();
  if (blende > 0) { c.globalAlpha = blende; c.fillStyle = '#04070f'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; } $('blitz').style.opacity = blitz;
}
function sucher() { const f = feld(), e = [f.x - 44 * f.k, f.y - 87 * f.k, f.x + 87 * f.k, f.y + 48 * f.k], l = 20; for (const [x, y, a, b] of [[e[0], e[1], 1, 1], [e[2], e[1], -1, 1], [e[0], e[3], 1, -1], [e[2], e[3], -1, -1]]) linie([[x + a * l, y], [x, y], [x, y + b * l]], '#ffffffb0', 2.5); }
const ortVon = (s, fach = 0) => { const r = hypot(s[0], s[1]), q = 1 + s[3] / 60 * fach / r; return [V.x - s[0] * q * V.k, V.y - s[1] * q * V.k]; };
function sonnenrand() { const R = RAND * V.k, g = c.createRadialGradient(V.x, V.y, R * .9, V.x, V.y, R * 2.4); g.addColorStop(0, '#ffc52e38'); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.beginPath(); c.arc(V.x, V.y, R * 2.4, 0, 7); c.fill(); c.fillStyle = '#04070f'; c.beginPath(); c.arc(V.x, V.y, R, 0, 7); c.fill(); c.strokeStyle = '#ffc52e90'; c.lineWidth = 2; c.stroke(); }
function vergleich() {
  sonnenrand(); wort('Sonne', V.x, V.y, GELB);
  for (const s of SIEBEN) { const a = ortVon(s), b = ortVon(s, Z.fach), r = 3 + (6.2 - s[2]) * 1.1; if (hypot(a[0] - b[0], a[1] - b[1]) > 3) linie([a, b], '#ffc52ea0', 2); c.globalAlpha = 1; punkt(...b, r, GELB, r * 3); c.fillStyle = '#04070f'; c.strokeStyle = WEISS; c.lineWidth = 2; c.beginPath(); c.arc(...a, r + 1.5, 0, 7); c.stroke(); }
  const y = F.y + F.h - 12, x = F.x + F.w / 2; c.strokeStyle = WEISS; c.lineWidth = 2; c.beginPath(); c.arc(x - 118, y, 5, 0, 7); c.stroke(); wort('bei Nacht', x - 106, y, WEISS, 'left', 16); punkt(x - 14, y, 5, GELB); wort('neben der Sonne', x - 3, y, GELB, 'left', 16);
}
function lichtweg() {
  const w = weg(), p = []; for (let i = 0; i <= 60; i++) { const t = w.hh * i / 60; p.push([w.bahn(t), w.unten - t]); }
  linie([[w.ex, w.unten], [w.schein, w.oben]], GELB, 2, [3, 8]); linie(p, '#fff3', 9); linie(p, WEISS, 2.5);
  for (let i = 0; i < 4; i++) { const t = w.hh * (1 - ((zeit * .13 + i / 4) % 1)); punkt(w.bahn(t), w.unten - t, 4, WEISS, 15); }
  erde(w.ex, w.unten, 14, Math.atan2(w.sy - w.unten, w.sx - w.ex)); wort('Biegung übertrieben', F.x + 10, w.unten + 4, LEISE, 'left', 15); wort('Erde', w.ex + 21, w.unten, WEISS, 'left'); wort('Sonne', w.sx, w.sy + w.R + 16);
  punkt(w.X, w.oben, 7, WEISS, 24); c.strokeStyle = WEISS; c.lineWidth = 2; c.beginPath(); c.arc(w.X, w.oben, 17 + 2 * Math.sin(zeit * 2.4), 0, 7); c.stroke(); wort('Hier steht er', w.X - 24, w.oben, WEISS, 'right'); punkt(w.schein, w.oben, 6, GELB, 20); wort('Hier sehen wir ihn', w.schein, w.oben - 24, GELB);
}
function erde(x, y, r, a) {                                                      // kleine Kugel, zur Sonne hin beleuchtet
  punkt(x, y, r, '#2f73c4', r * 2.2); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = '#6fae72'; for (const [u, v, p, q, w] of [[-.35, -.3, .42, .3, .5], [-.1, .35, .24, .42, -.3], [.55, -.1, .3, .5, .2]]) { c.beginPath(); c.ellipse(x + u * r, y + v * r, p * r, q * r, w, 0, 7); c.fill(); } c.strokeStyle = '#ffffffb0'; c.lineWidth = 1.6; for (const v of [-.55, .1, .6]) { c.beginPath(); c.ellipse(x + v * r * .3, y + v * r, r * .6, r * .14, .25, .4, 3.4); c.stroke(); }
  const g = c.createRadialGradient(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * .3, x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * 1.7); g.addColorStop(0, '#ffffff40'); g.addColorStop(.35, 'transparent'); g.addColorStop(1, '#020512f0'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore();
}
function diagramm() {
  const b = min(F.w - 58, 620), l = F.x + (F.w - b) / 2 + 14, r = l + b, o = F.y + 20, u = F.y + F.h - 46, X = d => l + d / 6 * (r - l), Y = a => u - a / 2.6 * (u - o), e = weich(flug), kurve = (A, f, dicke, s) => { const p = []; for (let d = 1; d <= 6.001; d += .1) p.push([X(d), Y(A / d)]); linie(p, f, dicke, s); };
  c.globalAlpha = e; const g = c.createLinearGradient(X(0), 0, X(1), 0); g.addColorStop(0, '#ffc52e55'); g.addColorStop(1, '#ffc52e22'); c.fillStyle = g; c.fillRect(X(0), o, X(1) - X(0), u - o); linie([[X(1), o], [X(1), u]], '#ffc52e70', 1.5); linie([[l, o], [l, u], [r, u]], '#7f95cf', 1.5); for (const a of [1, 2]) { linie([[l, Y(a)], [r, Y(a)]], '#7f95cf40', 1); wort(`${a}″`, l - 6, Y(a), LEISE, 'right', 16); }
  wort('Sonne', X(.5), u - 14, GELB, 'center', 16); for (const d of [2, 4, 6]) wort(`${d}`, X(d), u + 13, LEISE, 'center', 16); wort('Abstand von der Mitte, in Sonnenhalbmessern', X(3), u + 33, LEISE, 'center', 15); wort('Verschiebung in Bogensekunden', X(1) + 10, o + 2, LEISE, 'left', 15);
  if (st === MESSEN) { kurve(Z.kurve, passt ? GRUEN : GELB, 3); if (geschoben) punkt(X(1), Y(Z.kurve), 6, passt ? GRUEN : GELB); }
  else { c.globalAlpha = weich(lehre * 1.4); kurve(NEWTON, ROT, 3, [7, 7]); c.globalAlpha = weich(lehre * 1.4 - .8); kurve(EINSTEIN, GRUEN, 3); wort(`Einstein ${komma(EINSTEIN)}″`, X(1.35), Y(1.5), GRUEN, 'left'); c.globalAlpha = weich(lehre * 1.4); wort(`Newton ${komma(NEWTON)}″`, X(1.12), Y(.17), ROT, 'left'); }
  const Q = feld(); for (const s of SIEBEN) { const q = 1 + s[3] / 60 * MAXIMAL / hypot(s[0], s[1]), a = [Q.x - s[0] * q * Q.k, Q.y - s[1] * q * Q.k], z = [X(abstand(s)), Y(s[3])]; c.globalAlpha = 1; punkt(a[0] + (z[0] - a[0]) * e, a[1] + (z[1] - a[1]) * e, 5.5, WEISS, 12); }
}
function loch() { const k = V.k, R = V.linse * k; if (V.linse < 6) wort('Schwarzes Loch', V.x, V.y + 20); else if (R < min(F.w, F.h) * .5) { c.strokeStyle = '#ffffff30'; c.lineWidth = 1; c.setLineDash([2, 7]); c.beginPath(); c.arc(V.x, V.y, R, 0, 7); c.stroke(); c.setLineDash([]); } if (V.linse < 6) wort('Galaxie', V.x + gal.x * k, V.y - gal.y * k - 9 * k - 10, LEISE); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.1, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!H || document.hidden) return; bewege(ganz); male(); takt += (ganz - takt) * .04; traege = takt > .04 ? traege + ganz : 0; if (traege > 1.5 && H.dichte > .8) { H.dichte = max(.8, H.dichte * .75); traege = 0; } }
function bewege(dt) {
  zeit += dt; film += dt; const q = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * q; blende = max(0, blende - dt * 2.2); blitz = blitz > .01 ? blitz * exp(-dt * 5) : 0;
  if (st === FINSTER && lauf < DAUER && !(fass && mondweg() > 1.2)) { fass = false; lauf += dt; if (lauf >= DAUER) { zeige(true); ton.gut(); } } if (st >= MESSEN) flug = min(1, flug + dt * .55); if (st === THEORIE) lehre = min(2, lehre + dt * .8);
  for (const i in Z) Z[i] += (W[i] - Z[i]) * (1 - exp(-dt * 9)); stelle(false, dt);
}
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); if (st === WEG && e.key.startsWith('Arrow') && e.target.type !== 'range') stern = klemm(stern + (e.key === 'ArrowLeft' ? -.06 : e.key === 'ArrowRight' ? .06 : 0)); if (st === LOCH && e.key.startsWith('Arrow') && e.target.type !== 'range') ziehe(gal.x + ({ ArrowLeft: -1, ArrowRight: 1 }[e.key] || 0), gal.y + ({ ArrowUp: 1, ArrowDown: -1 }[e.key] || 0)); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
function ziehe(x, y) { gal.x = klemm(x, -34, 34); gal.y = klemm(y, -34, 34); if (hypot(gal.x, gal.y) < 1.6) gal.x = gal.y = 0; satz(T[st]()); }
{ let z = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; z = { x: e.clientX, y: e.clientY, s: stern, gx: gal.x, gy: gal.y }; g.setPointerCapture(e.pointerId); const m = V.x + V.mond * V.k; if ((st === START || st === FINSTER && lauf < DAUER) && hypot(e.clientX - m, e.clientY - V.y) < RAND * V.k * 1.25) { ton.start(); z.m = V.mond; if (st === START) { geh(FINSTER); z.m = 42; } fass = true; mondzu(z.m); zeige(); } });
  g.addEventListener('pointermove', e => { if (!z || !e.isPrimary) return; const dx = e.clientX - z.x, dy = e.clientY - z.y; if (fass && st === FINSTER) mondzu(max(0, z.m + dx / V.k)); if (st === WEG) stern = klemm(z.s + dx / (min(F.w, 560) * .34)); if (st === LOCH) ziehe(z.gx + dx / V.k, z.gy - dy / V.k); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { z = null; if (fass) { fass = false; if (st === FINSTER) zeige(); } }); }
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
H = new Himmel($('gl')); window.bereit = true; zeige(); Object.assign(F, frei); stelle(true); requestAnimationFrame(frame);
