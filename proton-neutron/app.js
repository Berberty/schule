// Ablauf: zwei Protonen schieben, die Kernkraft packt zu, zu nah, ein Neutron, Kerne bauen, große Kerne, drei Kräfte im Vergleich. Der gelbe Knopf steht immer da und macht notfalls den Handgriff selbst. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Ton } from './ton.js';
import { Szene, NR, kern as plaetze } from './szene.js';
import { V } from './formen.js';
import { elektrisch, kern, schwer, KERNE } from './physik.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, log, log10, sin, round, floor, hypot, sign } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
const GELB = '#ffc52e', WEISS = '#fff', GRUEN = '#7ff0a8', LEISE = '#c9d5f7', ROT = '#ff8d7a', FERN = 10, ZU = 1, ENG = .6;
const START = 0, ZWEI = 1, PACKT = 2, ENGER = 3, NEUTRAL = 4, BAUEN = 5, GROSS = 6, DREI = 7;
let S, st = START, zeit = 0, frei = null, geschoben = false, selbst = false, zeile = 0, film = 0, blende = 0, kasten = [], spur = []; const F = { x: 0, y: 0, w: 1, h: 1 }, W = { r: FERN, k: 0 };
const newton = f => { f = abs(f); const n = f < 100 ? komma(f) : String(f < 1000 ? round(f) : round(f / 100) * 100); return n.replace(/(\d)(\d{3})$/, `$1${NB}$2`) + `${NB}N`; };

// ---------- Texte ----------
const T = {
  [START]: () => 'Tief in jedem Atom sitzt ein Kern aus Protonen und Neutronen. Protonen stoßen sich ab. Warum fliegt er nicht auseinander?',
  [ZWEI]: () => W.r > 9 ? 'Zwei Protonen, beide elektrisch positiv. Schieb sie zusammen!' : W.r > 6.2 ? 'Je näher sie sich kommen, desto stärker drücken sie sich auseinander.' : `${newton(elektrisch(W.r))}, so viel, wie 650 Gramm wiegen. Und das an einem einzigen Proton!`,
  [PACKT]: () => W.r > 3.5 ? 'Schieb weiter, gegen die Abstoßung.' : W.r > 1.3 ? 'Da ist noch eine andere Kraft. Sie zieht!' : 'Die Kernkraft hat zugepackt. Hier ist sie rund hundertmal so stark wie die Abstoßung.',
  [ENGER]: () => W.r > .78 ? 'Und wenn du sie noch enger zusammendrückst?' : 'Ganz nah stößt die Kernkraft selbst ab, und zwar gewaltig. Darum fällt ein Kern nicht in sich zusammen.',
  [NEUTRAL]: () => W.r > 5 ? 'Nun ein Neutron. Es ist elektrisch neutral, nichts stößt sich ab. Schieb sie zusammen!' : W.r > 1.3 ? 'Auch hier zieht nur die Kernkraft, sobald sie nah genug sind.' : 'Neutronen sind der Klebstoff im Kern: Sie ziehen an, ohne abzustoßen.',
  [BAUEN]: () => ['Zwei Protonen allein halten nicht. So eng beisammen zappeln Teilchen heftig, und die Kernkraft reicht knapp nicht aus.', 'Mit einem Neutron hält der Kern! Das ist <span class="nb">Helium-3</span>.', 'Zwei Protonen, zwei Neutronen: <span class="nb">Helium-4</span>, einer der festesten Kerne überhaupt.'][zeile],
  [GROSS]: () => W.k < 3 ? 'Jedes Teilchen hält nur seine Nachbarn fest. Jedes Proton aber stößt alle anderen ab. Bau größere Kerne!' : W.k < 5 ? 'Große Kerne brauchen immer mehr Neutronen als Klebstoff.' : W.k < 6 ? 'Blei ist der größte Kern, der für immer hält.' : 'Uran: Hier reicht auch viel Klebstoff nicht mehr. Der Kern zerfällt irgendwann von selbst.',
  [DREI]: () => 'Zwei Protonen, Mitte zu Mitte ein Femtometer: Die Kernkraft gewinnt haushoch. Aber sie reicht nur bis zum Nachbarn.' };
const KNOPF = { [START]: 'Zwei Protonen nehmen', [ZWEI]: () => bereit() ? 'Noch näher' : 'Heranschieben', [PACKT]: () => bereit() ? 'Noch enger drücken' : 'Weiterschieben', [ENGER]: () => bereit() ? 'Und ein Neutron?' : 'Zudrücken', [NEUTRAL]: () => bereit() ? 'Selbst einen Kern bauen' : 'Heranschieben', [BAUEN]: () => ['Ein Neutron dazu', 'Noch ein Neutron dazu', 'Größere Kerne'][zeile], [GROSS]: () => bereit() ? 'Alle drei Kräfte vergleichen' : 'Größer', [DREI]: 'Was ist belegt?' };
const WER = { [PACKT]: 'Erklärt von Hideki Yukawa, Japan, 1935', [NEUTRAL]: 'Neutron: entdeckt von James Chadwick, England, 1932' };
const abst = ['Abstand', () => `${komma(W.r, W.r < 1.95 ? 2 : 1)}${NB}fm`], REGLER = { [ZWEI]: abst, [PACKT]: abst, [ENGER]: abst, [NEUTRAL]: abst, [GROSS]: ['Kern', () => KERNE[W.k][0]] };
const VON = { [ZWEI]: [FERN, 6], [PACKT]: [6, ZU], [ENGER]: [ZU, ENG], [NEUTRAL]: [FERN, ZU] }, ausX = x => { const [a, b] = VON[st]; return a * (b / a) ** x; }, inX = () => { const [a, b] = VON[st]; return log(W.r / a) / log(b / a); };
const stell = x => { if (st === GROSS) W.k = round(x * 6); else W.r = ausX(x > .985 ? 1 : x); }, lage = () => st === GROSS ? W.k / 6 : inX();
const bereit = () => st === GROSS ? W.k === 6 : VON[st] ? lage() > .97 : true;
const BILD = ['Ein Atomkern aus roten Protonen und blauen Neutronen', 'Zwei Protonen stoßen sich ab', 'Zwei Protonen, zwischen ihnen wirkt die Kernkraft', 'Zwei Protonen dicht beieinander', 'Ein Proton und ein Neutron', 'Ein kleiner Kern', 'Ein großer Kern mit Kraftlinien', 'Vergleich der drei Kräfte'];

let satzJetzt = ''; function satz(t) { if (t !== satzJetzt) $('satz').innerHTML = `<p>${satzJetzt = t}</p>`; }
const wert = x => typeof x === 'function' ? x() : x; let sperre = 0, knopfAlt = '';
function zeige(vonselbst) {
  document.body.classList.toggle('idle', st === START); satz(T[st]()); const w = WER[st] || ''; $('wer').textContent = w; $('wer').hidden = !w; const r = REGLER[st]; $('feld').hidden = !r; $('formel').hidden = true;
  if (r) { $('feld').querySelector('label').textContent = r[0]; $('wert').textContent = r[1](); $('reg').setAttribute('aria-valuetext', r[1]()); $('feld').querySelector('.schieb').hidden = geschoben; $('reg').classList.toggle('ruft', !geschoben); }
  const l = $('los'), k = wert(KNOPF[st]); if (vonselbst && k !== knopfAlt) { l.classList.remove('neu'); void l.offsetWidth; l.classList.add('neu'); sperre = performance.now() + 900; setTimeout(() => l.classList.remove('neu'), 950); } knopfAlt = k; l.textContent = k; $('zurueck').hidden = st === START; $('gl').setAttribute('aria-label', BILD[st]); platz();
}
function platz() {                                                              // Fläche, die Text und Bedienfeld frei lassen
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, t = $('titel').getBoundingClientRect(), o = st === START ? quer || !t.height ? 58 : t.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } const l = flach ? 66 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(110, b - o) };
}
function geh(n) {
  const vor = n > st; st = n; sperre = 0; selbst = false; geschoben = !vor; film = 0; if (VON[n]) W.r = VON[n][vor ? 0 : 1]; if (n === ZWEI || n === NEUTRAL) spur = []; if (n === BAUEN) zeile = vor ? 0 : 2; if (n === GROSS) W.k = vor ? 0 : 6; blende = n === DREI || n === GROSS || n === BAUEN || n === ZWEI || !vor ? 1 : 0; S.dreh.a = S.dreh.b = 0; if (REGLER[n]) $('reg').value = lage() * 1000; zeige();
}
$('los').onclick = () => {
  if (performance.now() < sperre) return; ton.start(); if (st === DREI) return tafel(); if (!bereit()) { geschoben = true; if (st === GROSS) { W.k++; $('reg').value = lage() * 1000; ton.ping(260 - W.k * 20, .3, .12); } else selbst = true; return zeige(); }
  if (st === BAUEN && zeile < 2) { zeile++; film = 0; ton.gut(); return zeige(); } ton.ping(420, .25, .1, 'sine', 1.4); geh(st + 1);
};
$('zurueck').onclick = () => { if (!$('karte').hidden) return zu(); ton.ping(300, .2, .08, 'sine', .7); if (st === BAUEN && zeile) { zeile--; film = 0; return zeige(); } geh(max(START, st - 1)); };
$('reg').oninput = () => { ton.start(); const a = bereit(); selbst = false; geschoben = true; stell($('reg').value / 1000); zeige(true); if (!a && bereit()) ton.gut(); };
$('reg').onchange = () => { if (REGLER[st]) $('reg').value = lage() * 1000; };
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); platz(); $('los').focus({ preventScroll: true }); }
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>
<li>Die Zahlen zur Kernkraft rechnet ein bekanntes Modell von Roderick Reid (1968) aus. Es beschreibt sehr viele Streuversuche mit Protonen und Neutronen. Andere Modelle liefern etwas andere Zahlen, aber denselben Verlauf.</li>
<li>Die Kernkraft wirkt zwischen Proton und Proton, Proton und Neutron, Neutron und Neutron fast gleich.</li>
<li>Bei Neutron und Proton hängt sie davon ab, wie beide sich drehen. Darum halten ein Proton und ein Neutron zusammen (schwerer Wasserstoff), zwei Protonen allein aber nicht.</li>
<li>Ein Femtometer (fm) ist ein Billionstel Millimeter.</li></ul>
<h2>Wer hatte die Idee?</h2><dl class="namen"><dt>1919</dt><dd><b>Ernest Rutherford</b> schlägt Protonen aus Stickstoffkernen heraus.</dd><dt>1932</dt><dd><b>James Chadwick</b> entdeckt das Neutron. <b>Werner Heisenberg</b> und <b>Dmitri Iwanenko</b> schlagen vor: Kerne bestehen aus Protonen und Neutronen.</dd><dt>1935</dt><dd><b>Hideki Yukawa</b> erklärt die kurze Reichweite: Die Teilchen tauschen ein anderes Teilchen aus, das heute Pion heißt.</dd></dl>
<h2>Was ist vereinfacht?</h2><ul><li>Protonen und Neutronen sind keine festen Kugeln. Sie sind verschwommen und bestehen selbst aus Quarks. Wir zeichnen sie etwas zu klein und bunt.</li><li>Die Pfeile sind gestaucht, sonst passten sie nicht ins Bild.</li><li>Die Teilchen im Kern bewegen sich ständig. Zwei Protonen kann niemand so langsam zusammenschieben, man schießt sie aufeinander.</li><li>Neben dieser starken Kraft gibt es eine schwache. Sie lässt manche Kerne zerfallen, hält aber nichts zusammen.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', 'Was ist belegt?'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}

// ---------- Zeichnung über dem Bild ----------
const ov = $('ov'), c = ov.getContext('2d');
function wort(t, x, y, farbe = WEISS, aus = 'center', g = 17) {                      // Schild auf dem Bild, bleibt in der freien Fläche
  c.font = `600 ${g}px "Barlow Condensed",sans-serif`; const b = c.measureText(t).width; let l = aus === 'center' ? x - b / 2 : aus === 'right' ? x - b : x; l = klemm(l, F.x + 6, F.x + F.w - 6 - b); y = klemm(y, F.y + g * .45, F.y + F.h - g * .45); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#04081ad0'; c.strokeText(t, l, y); c.fillStyle = farbe; c.fillText(t, l, y); kasten.push([t, l, y - g * .42, l + b, y + g * .42]);
}
const linie = (p, f, d, s = []) => { c.strokeStyle = f; c.lineWidth = d; c.lineCap = 'round'; c.setLineDash(s); c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.setLineDash([]); };
function pfeil(a, b, f, d = 5) { const l = hypot(b[0] - a[0], b[1] - a[1]); if (l < 4) return; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = min(d * 2.6, l * .8), e = [b[0] - u[0] * k, b[1] - u[1] * k]; c.lineCap = 'butt'; for (const [q, w] of [['#04081ac0', 3], [f, 0]]) { c.strokeStyle = c.fillStyle = q; c.lineWidth = d + w; c.beginPath(); c.moveTo(...a); c.lineTo(...e); c.stroke(); c.lineWidth = w; c.beginPath(); c.moveTo(...b); c.lineTo(e[0] - u[1] * k * .66, e[1] + u[0] * k * .66); c.lineTo(e[0] + u[1] * k * .66, e[1] - u[0] * k * .66); c.closePath(); c.fill(); if (w) c.stroke(); } }
const hoch = f => sign(f) * log10(1 + abs(f) / 1.5);                                // Kräfte gestaucht: 2 N, 200 N und 20 000 N passen in ein Bild
const kh = () => klemm(F.h * .26, 58, 120), oben = () => VON[st] ? { ...F, h: F.h - kh() - 40 } : F;      // Platz des Diagramms
function kurve(x, y, b, h) {                                                     // Kraft über dem Abstand, nur dort, wo man schon war
  const p = st === NEUTRAL ? r => kern(r) : r => kern(r) + elektrisch(r), X = r => x + b * log(r / .55) / log(FERN / .55), m = y + h * .5, Y = f => m - klemm(hoch(f) / 5.6, -1, 1) * h * .5; c.fillStyle = '#0a1230b0'; c.beginPath(); c.roundRect(x - 10, y - 12, b + 20, h + 32, 10); c.fill();
  linie([[x, m], [x + b, m]], '#7f95cf', 1.2); for (const r of [1, 2, 5, 10]) { linie([[X(r), m - 3], [X(r), m + 3]], '#7f95cf', 1.2); wort(`${r}`, X(r), y + h + 8, LEISE, 'center', 14); } wort('fm', X(3.2), y + h + 8, LEISE, 'center', 14);
  wort('stößt ab', x + b, y + 2, ROT, 'right', 15); wort('zieht an', x + b, y + h - 10, GELB, 'right', 15); const nah = min(...spur, W.r), q = []; for (let i = 0; i <= 160; i++) { const r = nah * (FERN / nah) ** (i / 160); q.push([X(r), Y(p(r)), p(r) > 0]); } for (let i = 1; i < q.length; i++) linie([q[i - 1].slice(0, 2), q[i].slice(0, 2)], q[i][2] ? ROT : GELB, 2.6); c.fillStyle = WEISS; c.beginPath(); c.arc(X(W.r), Y(p(W.r)), 5.5, 0, 7); c.fill();
}
const M = (x, y = 0, z = 0) => V(x, y, z); let teile = [];
function zeichen() { for (const t of teile) if (t.z) { const a = S.ort(t.p.clone()), e = S.ort(t.p.clone().add(M(NR, 0, 0))), r = hypot(e[0] - a[0], e[1] - a[1]) * .42; if (r > 3) { linie([[a[0] - r, a[1]], [a[0] + r, a[1]]], '#fff', r * .32); linie([[a[0], a[1] - r], [a[0], a[1] + r]], '#fff', r * .32); } } }
function paar() {
  const n = st === NEUTRAL, fe = n ? 0 : elektrisch(W.r), fk = kern(W.r), a = S.ort(teile[0].p), b = S.ort(teile[1].p), R = hypot(...S.ort(M(NR, 0, 0)).map((q, i) => q - S.ort(M(0, 0, 0))[i])), m = [(a[0] + b[0]) / 2, a[1]], L = min(F.w * .3, 150) / 4.4;
  const zieh = (f, farbe, y) => { const l = abs(hoch(f)) * L; if (l < 5) return; const aus = f > 0; for (const [p, s] of [[a, -1], [b, 1]]) { const x = p[0], y0 = p[1] + y, d = aus ? 0 : min(l + 6, abs(x - m[0]) - 4), e = klemm(aus ? x + s * (l + 6) : x - s * d, F.x + 6, F.x + F.w - 6); pfeil([klemm(aus ? x : e + s * (l + 6), F.x + 6, F.x + F.w - 6), y0], [e, y0], farbe, 6); } };
  zeichen(); if (fe) zieh(fe, ROT, -R - 14); if (abs(fk) > (n ? 1.5 : 4)) zieh(fk, GELB, R + 14); if (fe) wort(`Abstoßung ${newton(fe)}`, m[0], a[1] - R - 38, ROT, 'center', 21); if (abs(fk) > 4 || n && abs(fk) > 1.5) wort(`Kernkraft ${newton(fk)}${fk > 0 ? ', stößt ab' : ''}`, m[0], a[1] + R + 38, GELB, 'center', 21); if (n) { wort('Neutron', b[0], a[1] - R - 16, '#a9c6ff'); wort('Proton', a[0], a[1] - R - 16, ROT); }
  const h = kh(), bb = min(F.w - 44, 420); kurve(F.x + (F.w - bb) / 2, F.y + F.h - h - 26, bb, h);
}
function bau() { zeichen(); const n = ['2 Protonen', 'Helium-3', 'Helium-4'][zeile]; wort(n, F.x + F.w / 2, F.y + 22, zeile ? GRUEN : ROT, 'center', 28); wort(zeile ? `2 Protonen, ${zeile === 1 ? '1 Neutron' : '2 Neutronen'}` : film > 1.2 ? 'fliegen auseinander' : '', F.x + F.w / 2, F.y + F.h - 14, LEISE, 'center', 17); }
function gross() {
  const K = plaetze(W.k), a = S.ort(K.p[K.wahl]), z = min(1, film); c.globalAlpha = .55 * z; K.p.forEach((q, i) => { if (K.prot[i] && i !== K.wahl) linie([a, S.ort(q)], '#ff6a55', 1.3); }); c.globalAlpha = 1; for (const i of K.nachbar) linie([a, S.ort(K.p[i])], GELB, 4); c.fillStyle = WEISS; c.beginPath(); c.arc(...a, 6, 0, 7); c.fill();
  const [n, p, e] = KERNE[W.k], h = W.k === 6; wort(n, F.x + F.w / 2, F.y + 20, h ? ROT : GRUEN, 'center', 28); wort(`${p} Protonen, ${e} Neutronen`, F.x + F.w / 2, F.y + 46, WEISS, 'center', 18); wort('hält es fest', F.x + 12, F.y + F.h - 34, GELB, 'left', 17); wort('stößt es ab', F.x + 12, F.y + F.h - 14, ROT, 'left', 17); wort(h ? 'zerfällt irgendwann' : 'hält für immer', F.x + F.w - 12, F.y + F.h - 14, h ? ROT : GRUEN, 'right', 17);
}
function drei() {                                                               // Balken in Zehnerpotenzen: jeder Strich zehnmal so stark
  const w = F.w, l = F.x + 18, b = min(w - 36, 560), kopf = F.y < 30 ? 38 : 0, h = min(F.h - 16 - kopf, 480), o = F.y + kopf + (F.h - kopf - h) / 2, z = h / 3, k = kraft3(); k.forEach(([n, f, t, r, g], i) => { const y = o + z * i, e = log10(f / 1e-34) / log10(24117 / 1e-34), an = klemm(film * 1.2 - i * .35); wort(n, l, y + z * .2, g, 'left', 23); wort(t, l + b, y + z * .2, WEISS, 'right', 20); c.fillStyle = '#ffffff18'; c.beginPath(); c.roundRect(l, y + z * .36, b, z * .17, 6); c.fill(); c.fillStyle = g; c.beginPath(); c.roundRect(l, y + z * .36, max(5, b * max(.008, e) * an), z * .17, 6); c.fill(); wort(r, l, y + z * .68, LEISE, 'left', 17); });
  for (let i = 1; i < 38; i++) { const x = l + b * i / 38; c.fillStyle = '#04081a70'; for (const q of [0, 1, 2]) c.fillRect(x, o + z * q + z * .36, 1, z * .17); }
}
const kraft3 = () => [['Kernkraft', -kern(1), `${newton(round(-kern(1) / 1000) * 1000)}`, 'reicht nur bis zum Nachbarn', GELB], ['Elektrische Kraft', elektrisch(1), newton(elektrisch(1)), 'hundertmal schwächer, reicht beliebig weit', '#8fc0ff'], ['Schwerkraft', schwer(1), 'fast null', '36 Nullen schwächer als die elektrische', GRUEN]];
function male() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h, oben()); if (st !== DREI) { S.setze(st === START || st === GROSS ? .35 : 0); S.male(); }
  const d = min(2, devicePixelRatio || 1); if (ov.width !== round(w * d) || ov.height !== round(h * d)) { ov.width = round(w * d); ov.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); kasten = [];
  if (st === DREI) { const g = c.createRadialGradient(w * .4, h * .3, 0, w * .4, h * .3, max(w, h) * .8); g.addColorStop(0, '#16233c'); g.addColorStop(1, '#060a14'); c.fillStyle = g; c.fillRect(0, 0, w, h); drei(); } else if (VON[st]) paar(); else if (st === BAUEN) bau(); else if (st === GROSS) gross();
  if (blende > 0) { c.globalAlpha = blende; c.fillStyle = '#04070f'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
}

// ---------- Takt ----------
let alt = 0, lahm = 0, voll = true;
function frame(jetzt) {                                                         // die Zeit läuft auch auf langsamen Rechnern richtig, dafür wird das Bild dort schlichter
  requestAnimationFrame(frame); const echt = (jetzt - alt) / 1000, dt = min(.6, max(.001, echt)); alt = jetzt; if (document.hidden) return; for (let r = dt; r > 0; r -= .05) bewege(min(.05, r)); male();
  if (voll && echt < 3) { lahm = max(0, lahm + (echt > .045 ? min(echt, .3) : -echt)); if (lahm > .8) { lahm = 0; voll = S.sparen(); } }
}
const ECK = [[-.47, -.33, 0], [.47, -.33, 0], [0, .5, 0], [0, 0, .75]].map(q => M(...q)), VIER = [[-.44, -.44, -.2], [.44, .44, -.2], [-.44, .44, .22], [.44, -.44, .22]].map(q => M(...q));
function bewege(dt) {
  zeit += dt; film += dt; S.zeit = zeit; const q = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * q; blende = max(0, blende - dt * 2.2); const kn = wert(KNOPF[st]), vt = T[st]();
  if (selbst) { const x = lage(), z = x + dt * (st === PACKT && W.r < 3 ? .8 : .28); if (z >= .985) { stell(1); selbst = false; ton.gut(); } else stell(z); $('reg').value = lage() * 1000; $('wert').textContent = REGLER[st][1](); }
  if (VON[st]) { spur.push(W.r); if (spur.length > 1) spur = [min(...spur)]; }
  const zapp = (i, a) => M(a * sin(zeit * 13 + i * 2.1), a * sin(zeit * 11 + i * 4.7), a * sin(zeit * 12 + i * 3.3)); let glut = [];
  if (st === START || st === GROSS) { const K = plaetze(st === START ? 3 : W.k), a = st === GROSS && W.k === 6 ? .035 : .016; teile = K.p.map((p, i) => ({ p: p.clone().add(zapp(i, a)), z: K.prot[i] })); const g = K.R * 2 * (st === START ? 1.15 : 1.12); S.fahr(g, g * (st === START ? 1 : 1.22), dt); }
  else if (VON[st]) { const n = st === NEUTRAL, z = klemm(hoch(-kern(W.r)) / 4.2), a = zapp(1, W.r < 1.4 ? .012 : .004); teile = [{ p: M(-W.r / 2).add(a), z: true }, { p: M(W.r / 2).sub(a), z: !n }]; glut = [{ p: M(0, 0, .2), s: 1.2 + 1.6 * z, a: z * .75 }]; const b = max(3.4, W.r + 2.2); S.fahr(b, b * .8, dt); }
  else if (st === BAUEN) { const weg = zeile ? 0 : max(0, film - 1.2), d = weg * weg * 1.1 / (1 + .35 * weg), an = 1 - (1 - klemm(film / 1.1)) ** 3, P = zeile < 2 ? ECK : VIER, zi = zeile ? .03 : .06; teile = zeile ? P.slice(0, 2 + zeile).map((p, i) => ({ p: (i === 1 + zeile ? p.clone().add(M(0, 3.2, 0).multiplyScalar(1 - an)) : p.clone()).add(zapp(i, zi)), z: i < 2 })) : [-1, 1].map((s, i) => ({ p: M(s * (.45 + d)).add(zapp(i, zi)), z: true })); glut = zeile ? [{ p: M(0, 0, .1), s: 3, a: .55 * an }] : [{ p: M(0, 0, .2), s: 2, a: .5 * exp(-weg * 4) }]; S.fahr(zeile ? 4 : 6, zeile ? 4 : 4.4, dt); }
  S.stelle(teile, glut); if (wert(KNOPF[st]) !== kn || T[st]() !== vt) zeige(true);
}
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary || !S) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, -.6, 1.2); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); window.bereit = true; zeige(); Object.assign(F, frei); S.fahr(4, 4); requestAnimationFrame(frame);
