// Ablauf: Berg, Uhr, Meer, Uhr zurückdrehen, Lichtuhr, zwei Lichtuhren, Dreieck, Formel, Zahlen, eigene Reise. Jeder Schritt wartet auf einen Tipp, „Zurück“ geht überall, nichts wird gespeichert.
import { Ton } from './ton.js';
import { Bild } from './bild.js';
import { OBEN, UNTEN, FLUG, EIGEN, ENDE, HOEHE, gamma, lebende } from './daten.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, sin, cos, PI, round, floor, sqrt } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => max(a, min(b, x)), weich = x => { x = klemm(x); return x * x * (3 - 2 * x); };
const GELB = '#ffc52e', WEISS = '#fff', GRUEN = '#7ff0a8', ROT = '#ff8d7a', LEISE = '#c9d5f7', BLAU = '#7fe3ff', komma = (x, n = 1) => x.toFixed(n).replace('.', ',');
const START = 0, BERG = 1, UHR = 2, MEER = 3, RUECK = 4, LICHT = 5, TEMPO = 6, WEGE = 7, DREIECK = 8, FORMEL = 9, ZAHLEN = 10, REISE = 11, DAUER = 7, MAXB = .995, FLOTT = .95, TAKT = 1.15;
let B, st = START, zeit = 0, lauf = 0, blende = 0, frei = null, uhrA = 0, uhrB = 0, spur = [], zeile = 1, letzte = 0, spuren = []; const F = { x: 0, y: 0, w: 1, h: 1 }, W = { t: 0, b: 0, r: 0 }, Z = { t: 0, b: 0, r: 0 }; let passt = false, geschoben = false;
const V = { x: 0, y: 0, k: 300, mx: 0, my: 0, hoch: 300, dunkel: 0, flug: 0, beta: 0, weg: 0 };
const reiseB = r => sqrt(1 - 1 / jahre(r) ** 2);                                       // Regler 0 bis 1: Zeitfaktor 1 bis 100
const jahre = r => 100 ** r, prozent = b => { const n = b < .99 ? 0 : 2, z = 10 ** n; return komma(floor(b * 100 * z) / z, n); };

// ---------- Texte ----------
const T = {
  [START]: () => 'Hoch über uns entstehen ständig winzige Teilchen und sausen herab. Zähle sie auf dem Berg!',
  [BERG]: () => lauf < DAUER ? 'Eine Stunde im Zeitraffer. Jeder Blitz ist ein Teilchen, das durch den Zähler fliegt.' : `${OBEN} Teilchen in einer Stunde. Sie heißen Myonen, und sie leben nicht lange.`,
  [UHR]: () => W.t < FLUG - .05 ? `Ein Myon zerfällt nach kurzer Zeit von selbst. Bis zum Meer fliegt es 6,4${NB}millionstel Sekunden. Lass sie vergehen!` : `Nur rund ${lebende(FLUG)} sind noch übrig. So wenige müssten unten am Meer ankommen.`,
  [MEER]: () => lauf < DAUER ? 'Derselbe Zähler steht nun am Meer. Wieder eine Stunde.' : `${UNTEN}! Viel mehr als ${lebende(FLUG)}. Hatten die Myonen weniger Zeit zum Zerfallen?`,
  [RUECK]: () => passt ? `Für die Myonen vergingen nur 0,7 statt 6,4${NB}millionstel Sekunden. Ihre Zeit lief rund neunmal langsamer!` : `Dreh die Uhr zurück, bis ${UNTEN} Myonen übrig sind.` + (geschoben ? W.t > EIGEN ? ' Noch weiter.' : ' Zu weit.' : ''),
  [LICHT]: () => 'Eine Uhr aus Licht: Ein Blitz springt zwischen zwei Spiegeln hin und her. Von Spiegel zu Spiegel ist ein Takt.',
  [TEMPO]: () => W.b < .05 ? 'Zwei gleiche Lichtuhren. Lass die untere an dir vorbeifliegen!' : W.b < .6 ? 'Ihr Blitz läuft für dich schräg. Sein Weg wird länger. Noch schneller!' : 'Beide Blitze sind gleich schnell, denn Licht ist immer gleich schnell. Für den längeren Weg braucht der untere länger: Seine Uhr tickt seltener.',
  [WEGE]: () => 'Ein Takt der fliegenden Uhr. In der Zeit t läuft der Blitz schräg den Weg c${M}t. Die Uhr fliegt dabei um v${M}t weiter.'.replaceAll('${M}', MAL),
  [DREIECK]: () => `Wer mitfliegt, sieht den Blitz gerade hinauf, auch mit Tempo c, aber in der eigenen Zeit t₀. Im rechtwinkligen Dreieck gilt Pythagoras!`,
  [FORMEL]: () => ['', 'Bring alles mit t auf eine Seite und klammere t² aus.', 'Teile durch c² und durch die Klammer.', 'Zieh die Wurzel. Fertig ist Einsteins Formel: Der Takt dauert für dich länger als für die Uhr selbst.'][zeile],
  [ZAHLEN]: () => W.b < MAXB - .0005 ? 'Setz ein Tempo ein. Wie flach wird das Dreieck, wenn du so schnell fliegst wie die Myonen?' : 'Zehnmal so lang! Gemessen haben wir neunmal, denn die Luft bremst die Myonen unterwegs etwas.',
  [REISE]: () => W.r < .06 ? 'Du reist hin und zurück, für dich dauert es ein Jahr. Gib Gas!' : jahre(W.r) < 75 ? 'Zu Hause vergeht mehr Zeit als bei dir. Du kommst jünger zurück als alle anderen.' : 'Wen du zu Hause kanntest, der ist längst nicht mehr da. Du bist nur ein Jahr älter.' };
const MAL = '\u202f·\u202f', ct = `<b class="ct">c${MAL}t</b>`, vt = `<b class="vt">v${MAL}t</b>`, c0 = `<b class="c0">c${MAL}t₀</b>`, bruch = (o, u) => `<span class="br"><i>${o}</i><i>${u}</i></span>`, wurzel = x => `<span class="wu">${x}</span>`, V2 = bruch('v²', 'c²');
function formel() {                                                             // Zeilen der Herleitung unter dem Satz
  const g = gamma(W.b), z = [`(${ct})² = (${vt})² + (${c0})²`, 't²' + MAL + '(c² − v²) = c²' + MAL + 't₀²', `t² = ${bruch('t₀²', `1 − ${V2}`)}`, `t = ${bruch('t₀', wurzel(`1 − ${V2}`))}`], b = komma(W.b, W.b > .98 ? 3 : 2);
  return st === DREIECK ? [z[0]] : st === FORMEL ? [z[zeile - 1], z[zeile]] : st === ZAHLEN ? [`t = ${bruch('t₀', wurzel(`1 − ${b}²`))} = <b class="erg">${komma(g, g < 9.95 ? 2 : 1)}${MAL}t₀</b>`] : [];
}
const KNOPF = ['Zähler einschalten', 'Wie lange leben sie?', 'Unten nachzählen', 'Uhr zurückdrehen', 'Warum ist das so?', 'Eine davon fliegt los', 'Wie viel seltener?', 'Und wer mitfliegt?', 'Nach t auflösen', 'Weiter', 'Und wenn du selbst fliegst?', 'Was ist belegt?'];
const WER = { [BERG]: 'David Frisch und James Smith, Mount Washington, USA', [MEER]: 'Cambridge bei Boston, auf Meereshöhe', [RUECK]: 'Vorhergesagt von Albert Einstein, 1905', [LICHT]: 'So gedacht von Gilbert Lewis und Richard Tolman, 1909', [FORMEL]: 'Hendrik Antoon Lorentz und Albert Einstein' };
const REGLER = { [UHR]: ['Zeit', () => `${komma(W.t)} Millionstel s`], [RUECK]: ['Zeit', () => `${komma(W.t)} Millionstel s`], [TEMPO]: ['Tempo', () => `${prozent(W.b)}${NB}% des Lichts`], [ZAHLEN]: ['Tempo v', () => `${prozent(W.b)}${NB}% von c`], [REISE]: ['Tempo', () => `${prozent(reiseB(W.r))}${NB}% des Lichts`] };
const kr = x => x < .5 ? x * 1.6 : .8 + (1 - (1 - (x - .5) * 2) ** 2) * (MAXB - .8), rk = b => b < .8 ? b / 1.6 : .5 + (1 - sqrt(max(0, 1 - (b - .8) / (MAXB - .8)))) / 2;      // Tempo-Regler: am Ende feiner
const ausRegler = { [UHR]: x => W.t = x * FLUG, [RUECK]: x => W.t = x * FLUG, [TEMPO]: x => W.b = x * FLOTT, [ZAHLEN]: x => W.b = kr(x), [REISE]: x => W.r = x }, inRegler = { [UHR]: () => W.t / FLUG, [RUECK]: () => W.t / FLUG, [TEMPO]: () => W.b / FLOTT, [ZAHLEN]: () => rk(W.b), [REISE]: () => W.r };
const BILD = ['Ein Berg am Meer in der Dämmerung', 'Ein Zähler auf dem Berggipfel, Teilchen sausen herab', '563 Punkte, von denen immer mehr erlöschen', 'Derselbe Zähler unten am Meer', '563 Punkte, die beim Zurückdrehen der Uhr wieder aufleuchten', 'Eine Lichtuhr: Ein Blitz springt zwischen zwei Spiegeln', 'Zwei Lichtuhren, eine fliegt vorbei, ihr Blitz läuft schräg', 'Schräger Weg des Blitzes und Weg der Uhr', 'Rechtwinkliges Dreieck aus c mal t, v mal t und c mal t null', 'Rechtwinkliges Dreieck, daneben die Formel', 'Dreieck, das bei hohem Tempo flach wird', 'Blick nach vorn beim Flug durch die Sterne'];
const bereit = () => st === BERG || st === MEER ? lauf >= DAUER : st === UHR ? W.t >= FLUG - .05 : st === RUECK ? passt : st === TEMPO ? W.b >= .6 : st === ZAHLEN ? W.b >= MAXB - .0005 : st === REISE ? W.r >= .06 : true;

let satzJetzt = ''; function satz(t) { if (t !== satzJetzt) $('satz').innerHTML = `<p>${satzJetzt = t}</p>`; }
let sperre = 0, film = 0, taktA = 0, taktB = 0; function zeige(vonselbst) {
  document.body.classList.toggle('idle', st === START); satz(T[st]()); const w = st === RUECK && !passt ? '' : WER[st] || ''; $('wer').textContent = w; $('wer').hidden = !w; const fo = formel(); $('formel').hidden = !fo.length; $('formel').innerHTML = fo.map((x, i) => `<div class="${fo.length > 1 && !i ? 'alt' : ''}">${x}</div>`).join(''); const r = REGLER[st]; $('feld').hidden = !r;
  if (r) { $('feld').querySelector('label').textContent = r[0]; $('wert').textContent = r[1](); $('reg').setAttribute('aria-valuetext', r[1]()); const s = $('feld').querySelector('.schieb'); s.hidden = geschoben; s.classList.toggle('links', st === RUECK); s.classList.toggle('rechts', st === ZAHLEN); $('reg').classList.toggle('ruft', !geschoben); }
  const l = $('los'), da = bereit(); if (vonselbst && da && l.hidden) { l.classList.remove('neu'); void l.offsetWidth; l.classList.add('neu'); sperre = performance.now() + 900; setTimeout(() => l.classList.remove('neu'), 950); }      // wie auftritt() in versuch-stil/buehne.js
  l.textContent = KNOPF[st]; l.hidden = !da; $('zurueck').hidden = st === START; $('gl').setAttribute('aria-label', BILD[st]); platz();
}
function platz() {                                                              // Fläche, die Text und Bedienfeld frei lassen
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, t = $('titel').getBoundingClientRect(), o = st === START ? quer || !t.height ? 58 : t.bottom + 2 : flach ? 10 : 62; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } const l = flach ? 66 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(110, b - o) };
}
function geh(n) {
  const vor = n > st, alt = st; st = n; sperre = 0; geschoben = false; spuren = []; if (n === BERG || n === MEER) { lauf = vor ? 0 : DAUER; letzte = 0; } if (n === UHR) W.t = Z.t = vor ? 0 : FLUG; if (n === RUECK) { passt = !vor; W.t = Z.t = vor ? FLUG : EIGEN; } if (n === LICHT || n === TEMPO) uhrA = uhrB = taktA = taktB = 0; if (n === TEMPO) W.b = Z.b = vor ? 0 : .8; if (n >= WEGE && n <= ZAHLEN) W.b = vor || n < ZAHLEN ? .8 : MAXB; if (n === FORMEL) zeile = vor ? 1 : 3; film = 0; spur = []; if (n === REISE) W.r = Z.r = 0;
  if ((n >= LICHT) !== (alt >= LICHT) || n === REISE || alt === REISE) blende = 1; if (REGLER[n]) $('reg').value = inRegler[n]() * 1000; if (!vor && REGLER[n]) geschoben = true; zeige();
}
$('los').onclick = () => { if (performance.now() < sperre || !bereit()) return; ton.start(); if (st === REISE) return tafel(); if (st === FORMEL && zeile < 3) { zeile++; ton.ping(500, .2, .1, 'sine', 1.3); return zeige(); } ton.ping(420, .25, .1, 'sine', 1.4); geh(st + 1); };
$('zurueck').onclick = () => { if (!$('karte').hidden) return zu(); ton.ping(300, .2, .08, 'sine', .7); if (st === FORMEL && zeile > 1) { zeile--; return zeige(); } geh(max(START, st - 1)); };
$('reg').oninput = () => { ton.start(); const a = bereit(), n0 = lebende(W.t); geschoben = true; ausRegler[st]($('reg').value / 1000); if (st === TEMPO) { taktA = uhrA; taktB = uhrB; }
  if (st === RUECK) { const nah = abs(W.t - EIGEN) < (passt ? .22 : .12); if (nah) W.t = EIGEN; if (nah && !passt) ton.gut(); passt = nah; } if ((st === UHR || st === RUECK) && lebende(W.t) !== n0) ton.knack(); zeige(true); if (!a && bereit() && st !== RUECK) ton.gut(); };
$('reg').onchange = () => { if (REGLER[st]) $('reg').value = inRegler[st]() * 1000; };
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); platz(); $('los').focus({ preventScroll: true }); }
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul>
<li>David Frisch und James Smith zählten auf dem Mount Washington im Mittel rund ${OBEN} Myonen je Stunde, in Cambridge auf Meereshöhe rund ${UNTEN} (je nach Quelle bis 412). Oben flogen sie mit gut 99,5${NB}% der Lichtgeschwindigkeit, unten waren es durch die Luft noch knapp 99${NB}%.</li><li>Die Originalarbeit konnten wir nicht vollständig einsehen. Zahlen aus ihrer Zusammenfassung, einem Universitätsskript und der Wikipedia.</li>
<li>Ohne Einstein wären nach unserer Rechnung rund ${lebende(FLUG)} zu erwarten. Als Zeitfaktor ermittelten Frisch und Smith 8,8, unsicher um 0,8. Unsere einfache Rechnung ergibt ${komma(FLUG / EIGEN)}.</li>
<li>Am Forschungszentrum CERN kreisten 1977 Myonen in einem Ring und lebten 29-mal so lang wie ruhende, wie von Einstein vorhergesagt.</li>
<li>Auch in deinem Körper: Durch deine Hand fliegt etwa jede Sekunde ein Myon.</li></ul>
<h2>Wer hatte die Idee?</h2><dl class="namen"><dt>1905</dt><dd><b>Albert Einstein</b> folgert, dass bewegte Uhren langsamer gehen. Die Formel steckte schon in den Gleichungen von <b>Hendrik Antoon Lorentz</b>.</dd><dt>1909</dt><dd><b>Gilbert Lewis</b> und <b>Richard Tolman</b> erklären es mit einer Lichtuhr.</dd><dt>1941</dt><dd><b>Bruno Rossi</b> und <b>David Hall</b> weisen es zum ersten Mal an Myonen nach.</dd><dt>1963</dt><dd><b>David Frisch</b> und <b>James Smith</b> veröffentlichen die Messung, die du nachgemacht hast.</dd></dl>
<h2>Gilt das für jede Uhr?</h2><p>Ja. Ginge deine Armbanduhr im Flug anders als die Lichtuhr daneben, könntest du daran merken, dass du fliegst. Nach Einstein merkt man gleichmäßiges Fliegen aber an nichts. Also gehen alle Uhren gleich, auch Myonen und dein Herz.</p><h2>Was ist vereinfacht?</h2><ul><li>Berg und Meer liegen hier nebeneinander. In Wirklichkeit sind sie weit voneinander entfernt.</li><li>Gezählt wurden nur Myonen mit passender Geschwindigkeit. Wann ein einzelnes zerfällt, ist Zufall, nur der Durchschnitt liegt fest.</li><li>Aus Sicht der Myonen geht ihre Uhr ganz normal. Für sie ist der Berg viel niedriger. Beides führt zur selben Zahl.</li><li>Kein Raumschiff kommt auch nur in die Nähe solcher Geschwindigkeiten. Beschleunigen und Umkehren haben wir weggelassen. Die Sterne rücken nach vorn zusammen und werden vorn blauer, so sagt es Einsteins Theorie.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', 'Was ist belegt?'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}

// ---------- Bild ----------
const GIPFEL = [.27, 1.0], STRAND = [.615, .05], ort = p => [V.x + p[0] * V.k, V.y - p[1] * V.k];
function stelle(sofort, dt = 0) {
  const q = sofort ? 1 : 1 - exp(-dt * 3), k = min(F.w / .98, (F.h - 62) / 1.12), x = F.x + (F.w - .98 * k) / 2, y = F.y + F.h - .06 * k - 4; V.k += (k - V.k) * q; V.x += (x - V.x) * q; V.y += (y - V.y) * q;
  V.dunkel += ((st === UHR || st === RUECK ? .93 : st >= LICHT ? .97 : 0) - V.dunkel) * q; V.flug = st === REISE ? 1 : 0; V.beta = reiseB(Z.r); V.mx = F.x + F.w / 2; V.my = F.y + F.h / 2; V.hoch = min(F.w, F.h) * .62;
}
const ov = $('ov'), c = ov.getContext('2d'); let kasten = [];
function wort(t, x, y, farbe = WEISS, aus = 'center', g = 17) {                      // Schild auf dem Bild, bleibt in der freien Fläche
  c.font = `600 ${g}px "Barlow Condensed",sans-serif`; const b = c.measureText(t).width; let l = aus === 'center' ? x - b / 2 : aus === 'right' ? x - b : x; l = klemm(l, F.x + 6, F.x + F.w - 6 - b); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#04081ad0'; c.strokeText(t, l, y); c.fillStyle = farbe; c.fillText(t, l, y); kasten.push([t, l, y - g * .42, l + b, y + g * .42]);
}
const linie = (p, f, d, s = []) => { c.strokeStyle = f; c.lineWidth = d; c.lineCap = 'round'; c.setLineDash(s); c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); c.setLineDash([]); };
const schein = (x, y, r, f) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
function male() {
  B.male(V, zeit); const w = innerWidth, h = innerHeight, d = B.dichte; if (ov.width !== round(w * d) || ov.height !== round(h * d)) { ov.width = round(w * d); ov.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.globalAlpha = 1; kasten = [];
  if (st === START || st === BERG || st === MEER) berg(); if (st === UHR || st === RUECK) punkte(); if (st === LICHT || st === TEMPO) lichtuhren(); if (st >= WEGE && st <= ZAHLEN) dreieck(); if (st === REISE) reise();
  if (blende > 0) { c.globalAlpha = blende; c.fillStyle = '#04070f'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
}
function zaehler(p, an) {                                                       // Messgerät schräg von oben: zwei leuchtende Kunststoffplatten in einem Rahmen, daneben die Elektronik
  const [x, y] = ort(p), g = klemm(V.k * .088, 21, 50), h = g * .36, l = spuren.reduce((a, s) => max(a, s.t && s.p > 1 ? 1 - (s.p - 1) * 2.4 : 0), 0), t = g * .30, v = g * .34; if (l > 0) schein(x, y - h * 1.6, g * 2.8, `rgba(127,227,255,${.6 * l})`);
  const platte = (yy, d, o, s) => { const f = (q, w) => { c.fillStyle = w; c.beginPath(); q.forEach((u, i) => i ? c.lineTo(...u) : c.moveTo(...u)); c.closePath(); c.fill(); }; f([[x - g, yy], [x + g, yy], [x + g, yy + d], [x - g, yy + d]], s); f([[x - g, yy], [x - g + v, yy - t], [x + g + v, yy - t], [x + g, yy]], o); f([[x + g, yy], [x + g + v, yy - t], [x + g + v, yy - t + d], [x + g, yy + d]], '#0c1430'); };
  const st = (q, w) => { linie([[x + q * g * .92 + w, y - h * 2.1], [x + q * g * .92 + w, y]], '#8fa3d4', 2); }; st(-1, v); st(1, v); platte(y - h * .75, h * .75, '#33426f', '#1d2950'); linie([[x - g * .8, y - h * .37], [x - g * .35, y - h * .37]], an ? '#7ff0a8' : '#50639a', 2);
  const hell = an ? `rgba(${110 + 145 * l},${215 + 40 * l},255,${.62 + .38 * l})` : '#5c6fa8', rand = an ? `rgba(${70 + 185 * l},${160 + 95 * l},${225 + 30 * l},.95)` : '#3d4d80'; platte(y - h * 1.45, h * .22, hell, rand); platte(y - h * 2.1, h * .22, hell, rand); st(-1, 0); st(1, 0); return [x, y, g, h];
}
function berg() {
  const p = st === MEER ? STRAND : GIPFEL, [x, y, g, h] = zaehler(p, st !== START), oben = F.y - 40; const n = st === START ? 0 : round((st === BERG ? OBEN : UNTEN) * weich(lauf / DAUER) ** .9);
  for (const s of spuren) { const zx = x + s.x * g * (s.t ? .85 : 1), zy = s.t ? y - h * 2.2 : s.z, a = min(1, s.p), yy = oben + (zy - oben) * a, xx = zx + s.n * (1 - a) * (zy - oben), l = min(yy - oben, 90), al = s.p > 1 ? max(0, 1 - (s.p - 1) * 2.6) : 1; const gr = c.createLinearGradient(xx + s.n * l, yy - l, xx, yy); gr.addColorStop(0, 'transparent'); gr.addColorStop(1, s.t ? `rgba(160,236,255,${al})` : `rgba(160,236,255,${al * .4})`); linie([[xx + s.n * l, yy - l], [xx, yy]], gr, s.t ? 2.4 : 1.4); }
  if (st === START) { wort('Zähler', x + g * 1.34 + 8, y - h * 1.2, WEISS, 'left'); const m = ort(STRAND); wort('Meer', V.x + .86 * V.k, m[1] + 6); hoehe(); }
  else { const links = st === BERG, X = links ? x + g * 1.34 + 10 : x; if (links) { wort(`${n}`, X, y - h * 1.6, lauf >= DAUER ? GRUEN : BLAU, 'left', 38); wort('in 1 Stunde', X, y + 14, LEISE, 'left', 16); } else { wort(`${n}`, x + g * .17, y - h * 2.4 - 50, lauf >= DAUER ? GRUEN : BLAU, 'center', 38); if (lauf >= DAUER) wort(`erwartet ${lebende(FLUG)}`, x + g * .17, y - h * 2.4 - 82, ROT, 'center', 18); wort('in 1 Stunde', x + g * .17, y - h * 2.4 - 22, LEISE, 'center', 16); const q = ort(GIPFEL); wort(`oben ${OBEN}`, q[0], q[1] - 16, LEISE); } if (links) hoehe(); }
}
function hoehe() { const a = ort([.93, 1]), b = ort([.93, .02]), m = (a[1] + b[1]) / 2; linie([a, b], '#ffffff90', 1.5, [3, 5]); for (const q of [a, b]) linie([[q[0] - 7, q[1]], [q[0] + 7, q[1]]], '#ffffffc0', 1.5); wort(`${HOEHE}${NB}m`, a[0], m); }
function punkte() {
  const o = F.y + 50, b = min(F.w - 24, 620), hh = F.y + F.h - o - 8, sp = Math.ceil(sqrt(OBEN * b / hh)), ze = Math.ceil(OBEN / sp), q = min(b / sp, hh / ze), l = F.x + (F.w - q * sp) / 2, oben = o + (hh - q * ze) / 2, n = lebende(W.t);
  for (let i = 0; i < OBEN; i++) { const x = l + (i % sp + .5) * q, y = oben + (floor(i / sp) + .5) * q, a = Z.t - ENDE[i]; if (a < 0) { c.fillStyle = passt && st === RUECK ? GRUEN : BLAU; c.beginPath(); c.arc(x, y, q * .33, 0, 7); c.fill(); } else { const e = exp(-a * 7); if (e > .03) schein(x, y, q * (.5 + (1 - e) * .8), `rgba(255,197,46,${e})`); c.fillStyle = '#ffffff1c'; c.beginPath(); c.arc(x, y, q * .16, 0, 7); c.fill(); } }
  wort(`noch ${n}`, F.x + F.w / 2, F.y + 26, st === RUECK && passt ? GRUEN : WEISS, 'center', 36); }
const ORANGE = '#ffb27a';
function spiegel(x, y, r, oben, blitz, al = 1) {                                 // runder Spiegel, schräg gesehen
  c.globalAlpha = al; if (blitz > 0) schein(x, y, r * 1.7, `rgba(127,227,255,${.55 * blitz})`); const d = oben ? -1 : 1, h = r * .22, g = c.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#5d6f9f'); g.addColorStop(.35, '#eef4ff'); g.addColorStop(.6, '#9db0dc'); g.addColorStop(1, '#46568a');
  c.fillStyle = '#26335f'; c.beginPath(); c.ellipse(x, y + d * r * .2, r, h, 0, 0, 7); c.fill(); c.fillRect(x - r, min(y, y + d * r * .2), 2 * r, r * .2); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, h, 0, 0, 7); c.fill(); c.strokeStyle = '#dfe9ff'; c.lineWidth = 1.2; c.stroke(); c.globalAlpha = 1;
}
const takte = t => { const n = floor(max(0, t) + 1e-6); return n === 1 ? '1 Takt' : `${n} Takte`; }, lage = t => { const p = t % 2; return p < 1 ? p : 2 - p; }, blitz = (x, y, r = 6) => { schein(x, y, r * 4.5, 'rgba(127,227,255,.75)'); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
function uhrbild(x, y, L, t, al = 1) {                                           // Lichtuhr: unterer Spiegel bei y, Abstand L
  const r = L * .3, nah = q => max(0, 1 - ((t + q) % 2) * 5) * (t > .3 ? 1 : 0); c.globalAlpha = al; for (const s of [-1, 1]) linie([[x + s * r * .93, y + 2], [x + s * r * .93, y - L - 2]], '#8fa3d450', 3); c.globalAlpha = 1; spiegel(x, y - L, r, true, nah(1), al); spiegel(x, y, r, false, nah(0), al);
}
function lichtuhren() {
  const zwei = st === TEMPO, m = F.x + F.w / 2, L = zwei ? min(F.h * .27, 150) : min(F.h * .56, F.w * .6, 300), y1 = zwei ? F.y + F.h * .06 + L + 14 : F.y + F.h * .5 + L * .5, y2 = F.y + F.h - 26 - L * .1;
  uhrbild(m, y1, L, uhrA); const ya = y1 - lage(uhrA) * L; if (!zwei) { linie([[m, y1], [m, y1 - L]], '#7fe3ff40', 2); blitz(m, ya, 7); wort('Spiegel', m + L * .3 + 12, y1 - L, WEISS, 'left'); wort('Spiegel', m + L * .3 + 12, y1, WEISS, 'left'); wort('Lichtblitz', m + 24, ya, BLAU, 'left'); wort(takte(uhrA), m - L * .3 - 16, y1 - L / 2, LEISE, 'right', 20); return; }
  linie([[m, y1], [m, y1 - L]], '#7fe3ff40', 2); blitz(m, ya); const links = m - L * .3 - 14; wort('Uhr bei dir', links, y1 - L * .72, WEISS, 'right'); wort(takte(uhrA - taktA), links, y1 - L * .72 + 26, GELB, 'right', 24);
  const w = F.w + L, X = q => F.x - L * .5 + ((q * L + F.w / 2 + L * .5) % w + w) % w, x = X(ortB); let v = null; linie([[F.x, y2 + L * .1], [F.x + F.w, y2 + L * .1]], '#8fa3d430', 1); for (let i = 0; i < 14; i++) { const u = F.x + (i + .5) / 14 * F.w; linie([[u, y2 + L * .1], [u, y2 + L * .1 + 6]], '#8fa3d450', 1); }
  for (const p of spur) { const q = [X(p[0]), y2 - p[1] * L, p[2]]; if (v && abs(q[0] - v[0]) < L) { c.globalAlpha = max(0, 1 - (zeit - q[2]) / 4.5); linie([v, q], BLAU, 2.5); c.globalAlpha = 1; } v = q; }
  uhrbild(x, y2, L, uhrB); if (v) blitz(x, y2 - lage(uhrB) * L); const g = gamma(Z.b); wort(g < 1.01 ? 'fliegende Uhr' : `fliegende Uhr: ${takte(uhrB - taktB)}`, F.x + 14, y1 + (y2 - L - y1) / 2 + 4, BLAU, 'left', 20);
}
function dreieck() {                                                             // ein halber Hin- und Herweg, festgehalten: c t schräg, v t waagrecht, c t0 senkrecht
  const b = max(.02, Z.b), g = gamma(b), w = min(F.w - 110, 560), h = min(F.h - 92, 330), L = min(h, w / (b * g)), B = L * b * g, x0 = F.x + F.w / 2 - B / 2 - (st > WEGE ? 12 : 0), x1 = x0 + B, u = F.y + F.h / 2 + L / 2 - 2, o = u - L, p = klemm((film % 6.5) / 3), xx = x0 + B * p, r = max(9, L * .2), ruhig = st >= FORMEL;
  c.globalAlpha = 1; const f = st > WEGE; if (f) { c.fillStyle = '#7fe3ff14'; c.beginPath(); c.moveTo(x0, u); c.lineTo(x1, u); c.lineTo(x1, o); c.closePath(); c.fill(); }
  const kl = L * .2 / (L * .3); for (const [q, a] of [[x0, .32], [x1, .32]]) { spiegel(q, o, r, true, 0, a); spiegel(q, u, r, false, 0, a); } if (!ruhig) { spiegel(xx, o, r, true, p > .97 ? max(0, 1 - (film % 6.5 - 3) * 1.6) : 0, .95); spiegel(xx, u, r, false, 0, .95); }
  const z = ruhig ? 1 : p; linie([[x0, u], [x0 + B * z, u]], ORANGE, 4); if (f) { linie([[x1, u], [x1, o]], GRUEN, 4); if (B > 30 && L > 26) linie([[x1 - 13, u], [x1 - 13, u - 13], [x1, u - 13]], '#fff', 1.5); } linie([[x0, u], [x0 + B * z, u - L * z]], BLAU, 4); if (!ruhig) blitz(x0 + B * p, u - L * p);
  const n = MAL; wort(`c${n}t`, x0 + B * .46 - 12, u - L * .5 - 16, BLAU, 'right', 25); wort(`v${n}t`, x0 + B * .5, u + r * .45 + 18, ORANGE, 'center', 25); if (f) wort(`c${n}t₀`, x1 + max(12, r * .5), u - L * .5, GRUEN, 'left', 25);
  if (st === WEGE) wort('c: Tempo des Lichts,  v: Tempo der Uhr', F.x + F.w / 2, F.y + F.h - 12, LEISE, 'center', 16);
}
function reise() { const y = F.y + 34, n = jahre(W.r), m = F.x + F.w / 2, b = min(F.w, 460) * .25; wort('Bei dir', m - b, y - 12, LEISE); wort('1 Jahr', m - b, y + 18, GELB, 'center', 34); wort('Auf der Erde', m + b, y - 12, LEISE); wort(n < 1.05 ? '1 Jahr' : `${n < 10 ? komma(n) : round(n)} Jahre`, m + b, y + 18, BLAU, 'center', 34); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, ortB = 0, saat = 1; const zufall = () => (saat = saat * 16807 % 2147483647) / 2147483647;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.1, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!B || document.hidden) return; bewege(ganz); male(); takt += (ganz - takt) * .04; traege = takt > .04 ? traege + ganz : 0; if (traege > 1.5 && B.dichte > .8) { B.dichte = max(.8, B.dichte * .75); traege = 0; } }
function bewege(dt) {
  zeit += dt; const q = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * q; blende = max(0, blende - dt * 2.2); for (const i in Z) Z[i] += (W[i] - Z[i]) * (1 - exp(-dt * 9));
  if (st <= BERG || st === MEER) { const an = st !== START && lauf < DAUER; letzte += dt * (an ? 22 : 5); while (letzte > 1) { letzte--; const t = an && zufall() < .45; spuren.push({ p: 0, t, x: zufall() * 2 - 1, n: (zufall() - .5) * .3, z: V.y - V.k * zufall() * .5 }); const s = spuren.at(-1); if (!t) { s.x = (zufall() * 2 - 1) * V.k * .06; } } for (const s of spuren) { const a = s.p; s.p += dt * 2.6; if (s.t && a <= 1 && s.p > 1) ton.knack(); } spuren = spuren.filter(s => s.p < 1.5); if (an) { lauf += dt; if (lauf >= DAUER) { zeige(true); ton.gut(); } } }
  film += dt; if (st === LICHT || st === TEMPO) { const a = floor(uhrA), b = floor(uhrB); uhrA += dt / TAKT; uhrB += dt / TAKT / gamma(Z.b); ortB += dt / TAKT * Z.b; if (floor(uhrA) > a) ton.ping(880, .12, .07); if (st === TEMPO) { if (floor(uhrB) > b && Z.b > .02) ton.ping(587, .14, .07); spur.push([ortB, lage(uhrB), zeit]); while (spur.length && zeit - spur[0][2] > 4.5) spur.shift(); } } if (st === REISE) V.weg += dt * (.12 + V.beta * 1.1); stelle(false, dt);
}
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
B = new Bild($('gl')); window.bereit = true; zeige(); Object.assign(F, frei); stelle(true); requestAnimationFrame(frame);
