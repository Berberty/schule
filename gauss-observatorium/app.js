// Ablauf: Ablenken (Abstand wählen, im Fernrohr ablesen), Schwingen (Gewichte verschieben, anstoßen), Auswerten in zwei Geraden, Ergebnis. Nichts wird gespeichert.
import * as P from './physik.js';
import { steigung, graph, FARBE } from './graph.js';
import { Fernrohr } from './fernrohr.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { BILD } from './daten/felder.js';
const ORDNER = 'gauss-observatorium/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, sin, cos, sqrt } = Math, G = 180 / PI, E_ = '\u00a0';
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, rund = (x, n) => round(x * 10 ** n + 1e-7) / 10 ** n, komma = (x, n = 1) => rund(x, n).toFixed(n).replace('.', ',');      // kaufmännisch gerundet
const ton = new Ton(), fr = new Fernrohr($('fr')); let S, z = 'intro', art = 'ab', R = P.RMAX, r = P.WMIN, buch = { ab: [], sch: [] }, wach = 9, satzT = 0;
const nadel = { p: 0, v: 0, alt: P.NULL }; let auto = null, lauf = null, neu = null;       // nadel: Winkel und Winkelgeschwindigkeit im Zeitraffer
const RAFFER = 12, SCHWUNG = 25, ZAHL = 10;                         // Zeitraffer beim Ablenken und beim Schwingen, gezählte Schwingungen
const AUTO = { ab: [2.6, 2.4, 1.9, 1.6, 1.4, 1.2, 1.1], sch: [P.WMIN, .06, .10, .13, .155, .18] };
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) { document.body.classList.add('museum'); $('intro').hidden = true; }
const lade = n => new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja(i)); i.onerror = () => nein(new Error(n)); i.src = window.BILDER?.[n] || ORDNER + n; });

// ---------- Bedienteile ----------
function zeigeWahl() {
  const a = art === 'ab', q = $('regler'); for (const b of $('art').children) b.setAttribute('aria-pressed', b.dataset.v === art);
  q.min = a ? P.RMIN : P.WMIN * 100; q.max = a ? P.RMAX : P.WMAX * 100; q.step = a ? .05 : 1; q.value = a ? R : r * 100; q.setAttribute('aria-label', a ? 'Abstand des Magneten von der Nadel in Metern' : 'Abstand der Gewichte von der Mitte in Zentimetern');
  $('wert').innerHTML = a ? `R = ${komma(R, 2)}${E_}m` : `r = ${round(r * 100)}${E_}cm`; const n = 16; $('mass').firstElementChild.innerHTML = Array.from({ length: n }, (_, i) => `<path d="M${i * 240 / (n - 1)} ${i % 5 ? 14 : 9}V20"/>`).join('');
  $('los').textContent = lauf?.art === 'ruhe' ? 'Warte …' : a ? 'Ablesen' : lauf ? 'Schwingt …' : 'Anstoßen'; $('los').setAttribute('aria-disabled', !!lauf);
}
function satz(t, d = 3.2) { $('satz').innerHTML = t; $('satz').classList.toggle('da', !!t); satzT = d; }
function klasse() { const c = document.body.classList; c.toggle('idle', z === 'intro'); c.toggle('auto', !!auto); $('live').hidden = !auto; c.toggle('tafelauf', !$('karte').hidden || !$('heft').hidden); if (auto) live(); platz(); wach = 3; }
let frei = null, luft = 0;                                      // luft: im Querformat und beim automatischen Messen am Computer Höhe über dem Bedienfeld, dort hat das runde Bild Platz
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(52, h * .12), f = { x: 0, y: o, w, h: h - o }, t = [$('karte'), $('heft')].find(x => !x.hidden) || (auto ? $('live') : z === 'intro' ? $('in') : $('unten')), tafel = t.id === 'karte' || t.id === 'heft' || t.id === 'live';
  const q = t.getBoundingClientRect(); luft = t.id === 'live' ? (q.width < w * .72 ? q.top : 0) : h <= 520 && t.id === 'unten' ? q.top : 0; if (q.width > w * .72 || (z !== 'intro' && !tafel && h > 520)) f.h = max(120, q.top - o); else if (z !== 'intro') f.w = max(180, q.left); else f.h = max(150, q.top - o);
  frei = f; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); wach = 3; const st = $('satz').style; st.bottom = max(12, h - f.y - f.h + 12) + 'px'; st.left = f.x + 14 + 'px'; st.right = w - f.x - f.w + 14 + 'px';
}
addEventListener('resize', () => { if (auto) live(); platz(); if (S) S.frei = { ...frei }; ziel(); });
function ziel(sofort) { if (!S) return; const hoch = innerWidth < 700 && innerHeight > 520; S.stelle(z === 'intro' ? 'raum' : hoch && offeneTafel() ? 'ab' : art, sofort, frei, hoch); }
const schau = sofort => { S.heim = true; ziel(sofort); wach = 3; };

// ---------- Versuch ----------
const soll = () => art === 'ab' ? P.winkel(R) : 0, jetztSkale = () => P.skale(nadel.p);
function wechsle(v, leise) { if (auto && !leise) return; if (v !== art) { if (lauf) abbruch(); art = v; S.versuch(v); nadel.v = 0; if (v === 'sch') { S.setzeGewichte(r); } else S.setzeMagnet(R); neu = null; if (!leise) satz(v === 'sch' ? 'Jetzt hängt derselbe Magnet am Faden. Stoß ihn an!' : 'Schieb den Magneten und sieh ins Fernrohr.', 5); } zeigeWahl(); klasse(); schau(); }
function stelle(x) { if (art === 'ab') { if (lauf) lauf = null; R = min(P.RMAX, max(P.RMIN, round(x * 20) / 20)); S.setzeMagnet(R); ton.schleif(); } else { if (lauf) abbruch(); r = min(P.WMAX, max(P.WMIN, round(x * 100) / 100)); S.setzeGewichte(r); } zeigeWahl(); wach = 4; }
function los() { if (z !== 'bereit' || lauf || auto) return; ton.start(); if (art === 'sch') { anstoss(); return; } ablesen(); }
const mm1 = x => komma(x, x % 1 ? 1 : 0);
function ablesen() {                                                // wartet, bis die Nadel ruhig steht
  if (abs(nadel.v) > 2e-4 || abs(nadel.p - soll()) > 6e-5) { lauf = { art: 'ruhe' }; zeigeWahl(); return; }
  const n = round((P.skale(P.winkel(R)) + (Math.random() - .5) * .8) * 2) / 2, w = P.ausSkale(n) * G; merke('ab', { x: R, y: w, n }); neu = [R, w]; ton.kling();
  satz(`${mm1(n)}${E_}mm, also ${mm1(n - P.NULL)}${E_}mm neben der Mitte. Die Nadel ist um φ${E_}=${E_}${komma(w, 2)}° gedreht.`, 6); if (!auto) pruefeFrage('ab', R);
}
function merke(v, m) { const i = buch[v].findIndex(q => abs(q.x - m.x) < 1e-6); if (i >= 0) buch[v].splice(i, 1); buch[v].push(m); buch[v].sort((a, b) => a.x - b.x); if (auto) live(); else if (offen === v) heft(v); }
let erst = false;                                                   // beim ersten Mal sagen, wie Gauß zählt
function anstoss() { const T = P.dauer(r); lauf = { art: 'schwing', T, t: 0, n: 0, a: .19 }; zeigeWahl(); erst = !auto && !buch.sch.length; wach = 9; }
function abbruch() { lauf = null; nadel.v = 0; zeigeWahl(); }
const tempo = () => auto ? 2 : 1;
function bewege(dt) {
  if (lauf?.art === 'schwing') {                                    // eigene Zeit: SCHWUNG-mal so schnell, von Durchgang zu Durchgang
    const L = lauf; L.t += dt * SCHWUNG * tempo(); const q = L.t / L.T; nadel.p = L.a * Math.exp(-.012 * q) * sin(PI * q); const n = min(ZAHL, Math.floor(q)); if (n !== L.n) { L.n = n; ton.tick(n === ZAHL); }
    $('satz').classList.add('da'); $('satz').innerHTML = `${n}${E_}Schwingung${n === 1 ? '' : 'en'} · ${round(min(q, ZAHL) * L.T)}${E_}s` + (erst ? '<small>Gauß zählt jedes Hin und jedes Zurück einzeln.</small>' : ''); satzT = 1;
    if (q >= ZAHL) { const T = round((L.T + (Math.random() - .5) * .06) * ZAHL * 10) / 10 / ZAHL, x = round(r * 100); lauf = null; nadel.p = 0; nadel.v = 0; merke('sch', { x, y: T }); neu = [x, T]; satz(`${ZAHL}${E_}Schwingungen in ${komma(T * ZAHL, 1)}${E_}s, eine dauert T${E_}=${E_}${komma(T, 1)}${E_}s.`, 6); zeigeWahl(); if (!auto) pruefeFrage('sch', r); }
  } else { const w = PI / 15.3 * RAFFER * tempo(), n = 4; for (let i = 0; i < n; i++) { const h = dt / n; nadel.v += (-w * w * (nadel.p - soll()) - 2 * .34 * w * nadel.v) * h; nadel.p += nadel.v * h; } if (abs(nadel.v) < 1e-5 && abs(nadel.p - soll()) < 1e-6) { nadel.p = soll(); nadel.v = 0; } }
  if (lauf?.art === 'ruhe' && abs(nadel.v) < 2e-4 && abs(nadel.p - soll()) < 6e-5) { lauf = null; zeigeWahl(); ablesen(); }
  if (auto) autoSchritt(dt);
}
// ---------- Automatisch messen ----------
function automatisch(v = art) { if (z !== 'bereit' || auto) return; ton.start(); if (lauf) abbruch(); auto = { i: -1, w: .5, v, vorher: buch[v] }; zu(); if (v !== art) wechsle(v, true); buch[v] = []; neu = null; satz(''); live(); klasse(); schau(); }
// Selbst gemessene Werte bleiben erhalten: autoEnde legt beide Reihen zusammen
function autoSchritt(dt) {
  const A = auto; if (lauf || (A.w -= dt) > 0) return;
  if (A.phase === 'lies') { A.phase = ''; ablesen(); A.w = lauf ? 0 : .55; if (lauf) A.phase = ''; return; }
  const L = AUTO[A.v]; if (++A.i >= L.length) { autoEnde(); mm[A.v] = 1; const s = q.stufe, dran = (s === 'vor' || s === 'mess') && q.soll[0] === A.v && gemessen(...q.soll); setTimeout(() => { if (z === 'bereit' && !auto && !offeneTafel()) dran ? (s === 'mess' ? urteil() : frage()) : heft(A.v); }, 600); return; }
  stelle(L[A.i]); if (A.v === 'ab') { A.phase = 'lies'; A.w = .5; } else { lauf = null; anstoss(); A.w = .35; }
}
function autoEnde() { ruhe(); const { v, vorher } = auto; buch[v] = [...buch[v], ...vorher.filter(m => !buch[v].some(n => abs(n.x - m.x) < 1e-6))].sort((a, b) => a.x - b.x); auto = null; klasse(); schau(); zeigeWahl(); }
function anhalten() { if (!auto) return; if (lauf) abbruch(); autoEnde(); }
function live() { const v = auto?.v || art; $('lt').textContent = v === 'ab' ? 'Zeitraffer: Der Magnet rückt näher' : `Zeitraffer: je 10${E_}Schwingungen`; $('lg').innerHTML = graph(334, innerHeight > 520 ? 200 : 158, v, 1, buch[v].map(p => [p.x, p.y]), { neu }); }

// ---------- Schilder im Raum ----------
const sch = {}; for (const n of ['mag', 'nadel', 'rohr', 'skala']) { const d = document.createElement('div'); d.className = 'sch ' + n; d.hidden = true; $('schilder').append(d); sch[n] = d; }
const setz = (d, p, my = 0) => { d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
function beschrifte() {
  const an = z === 'bereit' && !offeneTafel(), ab = art === 'ab', tief = ab && R < 1.55, belegt = kreis ? [[kreis[0], kreis[1], kreis[0] + kreis[2], kreis[1] + kreis[2] + 14]] : [];
  if (ab) { const e = [S.ort.stab(-1), S.ort.stab(1)].map(p => S.bild(p)); belegt.push([min(e[0].x, e[1].x), min(e[0].y, e[1].y) - 9, max(e[0].x, e[1].x), max(e[0].y, e[1].y) + 9]); }
  const T = { nadel: [ab ? 'Nadel mit Spiegel' : 'Magnet am Faden', S.ort.nadel(), -50], mag: ab ? ['Magnet', tief ? S.ort.unterm() : S.ort.magnet(), tief ? 0 : -100] : ['Gewichte', S.ort.gewicht(), 0], skala: ['Skala', S.ort.skala(), -100], rohr: ['Fernrohr', S.ort.rohr(), -100] };
  for (const n of ab ? ['mag', 'nadel', 'skala', 'rohr'] : ['nadel', 'mag', 'skala', 'rohr']) {      // wer zuerst kommt, behält den Platz; Schilder verdecken weder einander noch den Magneten noch das runde Bild
    const [t, p, my] = T[n], q = S.bild(p), d = sch[n]; d.hidden = !(an && q.da && q.x > frei.x + 10 && q.x < frei.x + frei.w - 10 && q.y > frei.y + 8 && q.y < frei.y + frei.h - 14); if (d.hidden) continue; if (d.textContent !== t) d.textContent = t;
    const w = d.offsetWidth / 2 + 3, y = q.y + (my + 50) / 100 * 22, k = [q.x - w, y - 10, q.x + w, y + 10]; if (k[0] < frei.x || k[2] > frei.x + frei.w || belegt.some(o => k[0] < o[2] && k[2] > o[0] && k[1] < o[3] && k[3] > o[1])) { d.hidden = true; continue; } belegt.push(k); setz(d, q, my); }
}

// ---------- Takt ----------
let alt = 0, kreis = null;
function frame(jetzt) {
  requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (lauf || auto || nadel.v) wach = max(wach, .6); wach -= dt; if (wach < 0 || !S) return; takt(dt);
}
function takt(dt) {
  if (z === 'bereit') bewege(dt); if (S.heim) { const k = Math.exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - Math.exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k;
  const da = z === 'bereit' && !offeneTafel(), dl = min(190, luft - 34), quer = dl > 96, hoch = innerWidth < 700 && innerHeight > 520, Dm = round(quer ? dl : min(190, frei.w * .46, innerHeight * (hoch ? auto && art === 'ab' ? .185 : .232 : .36))), L = $('lupe'), n = jetztSkale(); if (L.hidden === da) L.hidden = !da;
  const links = art === 'sch', eng = innerWidth > 700 ? 28 : 10;      // Gauß und Weber bleiben sichtbar: rechts oben in der Ecke, beim Schwingen links
  const lx = round(quer ? (innerHeight > 520 ? innerWidth - Dm - eng : (frei.w + innerWidth - Dm) / 2) : links ? frei.x + eng : frei.x + frei.w - Dm - eng), ly = round(quer ? (innerHeight > 520 ? max(6, (luft - Dm) / 2 - 8) : 6) : frei.y + (links ? 6 : hoch ? -40 : innerHeight > 520 ? 6 : -26)); kreis = da ? [lx, ly, Dm + 8] : null;
  if (da) { L.style.left = lx + 'px'; L.style.top = ly + 'px'; fr.groesse(Dm); if (art === 'ab') fr.male(n, (n - nadel.alt) * .0167 / dt); const o = art === 'sch'; if (L.classList.contains('oben') !== o) { L.classList.toggle('oben', o); $('ln').textContent = o ? 'Blick von oben' : 'Blick ins Fernrohr'; } } nadel.alt = n; S.lupe = da && art === 'sch' ? { x: lx + 4, y: ly + 4, d: Dm } : null;
  S.nadel(nadel.p); S.schritt(dt); S.male(); beschrifte(); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Anfassen: Magnet auf der Schiene, Gewichte am Stab, sonst umschauen ----------
const ptr = new Map(); let pz = 0, griff = null, tipp = null; const cv = $('gl');
const gpp = () => 2 * min(60, S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; ton.start(); griff = ptr.size === 1 && z === 'bereit' && !auto ? S.greif(e.clientX, e.clientY) : null; tipp = griff && [e.clientX, e.clientY]; if (griff !== 'mag' && lauf) griff = null; wach = 4; });      // Tippen stößt an, erst Ziehen verschiebt
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!S) return; if (!p) { cv.style.cursor = z === 'bereit' && !auto && S.greif(e.clientX, e.clientY) ? 'pointer' : ''; return; } const n = [e.clientX, e.clientY];
  if (tipp) { if (Math.hypot(n[0] - tipp[0], n[1] - tipp[1]) < 8) return; tipp = null; if (griff === 'nadel') griff = null; }
  if (griff) { stelle(S.zieh(griff, n[0], n[1])); ptr.set(e.pointerId, n); return; }
  if (ptr.size === 1) { const g = min(.35, gpp()); S.dreh.a -= (n[0] - p[0]) * g; S.dreh.b = max(-80 - S.sicht.b, min(80 - S.sicht.b, S.dreh.b + (n[1] - p[1]) * g)); S.heim = false; } ptr.set(e.pointerId, n);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.4, min(6, S.dreh.z * d / pz)); S.heim = false; } pz = d; } wach = 3; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (tipp && n === 'pointerup' && art === 'sch' && !lauf && !auto && z === 'bereit') anstoss(); ptr.delete(e.pointerId); pz = 0; griff = tipp = null; });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.4, min(6, S.dreh.z * Math.exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Tafeln ----------
let offen = null, sperre = 0;                                       // offen: Messbuch, das gerade zu sehen ist
const ruhe = () => { document.body.classList.add('ruhe'); clearTimeout(sperre); sperre = setTimeout(() => document.body.classList.remove('ruhe'), 400); };      // ein schneller Doppeltipp soll nicht gleich das Nächste treffen
const offeneTafel = () => !$('karte').hidden || !$('heft').hidden;
function tafel(id, html) { offen = null; for (const t of ['karte', 'heft']) if (t !== id) $(t).hidden = true; const k = $(id); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; k.querySelector('.zu').onclick = zu; ruhe(); klasse(); ziel(); return k; }
function zu() { ruhe(); offen = null; $('karte').hidden = $('heft').hidden = true; if (z === 'intro' && !MUSEUM) $('intro').hidden = false; klasse(); if (S) ziel(); }
const wertBei = (v, x) => buch[v].find(m => abs(m.x - x) < 1e-6);
const q = { nr: 0, stufe: 'neu', wahl: null };
const FRAGEN = [
  { vor: ['ab', 2.4], f: m => `Bei 2,40${E_}m Abstand steht die Skala ${round(m.n - 500)}${E_}mm neben der Mitte. Ohne den Magneten stünde sie genau auf der Mitte. Jetzt halbierst du den Abstand. Wie weit steht sie dann neben der Mitte?`, w: [60, 120, 250].map(x => `rund ${x}${E_}mm`), r: 2, mess: ['ab', 1.2],
    gut: m => `Gemessen: ${round(m.n - 500)}${E_}mm neben der Mitte, also rund achtmal so weit. Halber Abstand, achtfache Wirkung, denn 2 · 2 · 2 = 8.` },
  { f: () => 'Die Nadel dreht sich um 1°. Um wie viel Grad dreht sich das Licht, das ihr Spiegel zurückwirft?', w: ['0,5°', '1°', '2°'], r: 2, gut: () => 'Am Spiegel sind Einfallswinkel und Ausfallswinkel gleich groß. Beide wachsen um 1°, zusammen sind das 2°. Der Spiegel verdoppelt also die Drehung.', schlecht: () => 'Denk an das Reflexionsgesetz: Einfallswinkel und Ausfallswinkel sind gleich groß.' },
  { f: () => 'Du schiebst die Gewichte weiter nach außen. Was geschieht mit der Schwingung?', w: ['Sie wird langsamer', 'Sie bleibt gleich', 'Sie wird schneller'], r: 0, mess: ['sch', .18], vor: ['sch', P.WMIN], gut: (m, vor) => `Gemessen: ${komma(m.y, 1)}${E_}s statt ${komma(vor.y, 1)}${E_}s. Der Magnet schwingt also langsamer. Weit außen sind die Gewichte schwerer in Drehung zu bringen. Das Erdfeld zieht aber genauso stark wie vorher.` },
];
const gemessen = (v, x) => wertBei(v, v === 'ab' ? x : round(x * 100));
function frage() {
  const F = FRAGEN[q.nr]; if (q.stufe === 'mess' && gemessen(...F.mess) !== q.alt) return urteil();
  if (F.vor && !gemessen(...F.vor)) { const [v, x] = F.vor, k = tafel('karte', `<p class="f">Miss zuerst ${v === 'ab' ? `bei ${komma(x, 2)}${E_}m Abstand` : 'mit den Gewichten ganz innen'}.</p><div class="wahl"><button class="gold">Einstellen</button></div>`); k.querySelector('.gold').onclick = () => { zu(); q.stufe = 'vor'; q.soll = F.vor; if (v !== art) wechsle(v); stelle(x); satz(v === 'ab' ? 'Lies jetzt im Fernrohr ab.' : 'Stoß jetzt den Magneten an.', 5); }; return; }
  q.stufe = 'wahl'; const k = tafel('karte', `<p class="f">${F.f(F.vor && gemessen(...F.vor))}</p><div class="wahl">${F.w.map((t, i) => `<button data-i="${i}">${t}</button>`).join('')}</div>`);
  for (const b of k.querySelectorAll('[data-i]')) b.onclick = () => { q.wahl = +b.dataset.i; if (!F.mess) return urteil(); q.stufe = 'mess'; q.soll = F.mess; q.alt = gemessen(...F.mess); zu(); if (F.mess[0] !== art) wechsle(F.mess[0]); stelle(F.mess[1]); satz(F.mess[0] === 'ab' ? 'Miss nach: Lies im Fernrohr ab.' : 'Miss nach: Stoß den Magneten an.', 5); };
}
function urteil() {
  q.stufe = 'neu'; const F = FRAGEN[q.nr], gut = q.wahl === F.r, letzte = q.nr === FRAGEN.length - 1, nochmal = !gut && F.schlecht;
  const k = tafel('karte', `<h2>${gut ? 'Richtig!' : nochmal ? 'Noch nicht.' : `Deine Schätzung war: ${F.w[q.wahl]}.`}</h2><p>${nochmal ? F.schlecht() : F.gut(F.mess && gemessen(...F.mess), F.vor && gemessen(...F.vor))}</p><div class="wahl"><button class="gold">${nochmal ? 'Noch einmal' : letzte ? 'Zum Messbuch' : 'Nächste Frage'}</button></div>`);
  k.querySelector('.gold').onclick = () => { if (nochmal) return frage(); q.nr++; q.stufe = 'neu'; if (letzte) { q.nr = 0; heft(); } else frage(); };
}
function pruefeFrage(v, x) { if ((q.stufe !== 'vor' && q.stufe !== 'mess') || q.soll[0] !== v || abs(q.soll[1] - x) > 1e-6) return; const s = q.stufe, nr = q.nr, sieh = () => { if (lauf || griff || tipp) return setTimeout(sieh, 400); if (z === 'bereit' && !auto && !offeneTafel() && q.stufe === s && q.nr === nr && gemessen(...q.soll)) s === 'vor' ? frage() : urteil(); }; setTimeout(sieh, 1900); }      // wartet, solange gemessen oder gezogen wird; ist gerade eine Tafel offen, geht es über „Frage“ weiter

// ---------- Messbuch ----------
const mm = { ab: 1, sch: 1 }; let wandert = 0;
const punkte = v => buch[v].map(p => [p.x, p.y]), weit = v => { const x = buch[v].map(m => m.x); return v === 'ab' ? min(...x) <= 1.6 : max(...x) - min(...x) >= 9; }, genug = v => buch[v].length > 2 && weit(v);      // sonst trägt die Gerade nicht
const breit = (q, h) => innerHeight <= 520 ? [q, h - 10] : [334, h];      // quer schmaler gezeichnet, sonst wird die Schrift winzig
function wandere(v, nach) { cancelAnimationFrame(wandert); const von = mm[v], t0 = performance.now(), tu = () => { const k = min(1, (performance.now() - t0) / 900), e = k * k * (3 - 2 * k); mm[v] = von + (nach - von) * e; const g = $('hg'); if (!g || $('heft').hidden || offen !== v) { mm[v] = nach; return; } g.innerHTML = graph(...breit(250, 200), v, mm[v], punkte(v), { gauss: v === 'ab' && genug(v) }); if (k < 1) wandert = requestAnimationFrame(tu); }; tu(); }
function heft(v = art) { satz('');
  const a = v === 'ab', B = buch[v], n = genug(v); mm[v] = round(mm[v]);
  if (!B.length) { tafel('heft', `<h2>Messbuch: ${a ? 'Ablenken' : 'Schwingen'}</h2><p>${a ? 'Schieb den Magneten auf den Messlatten und lies im Fernrohr ab. Oder miss automatisch.' : 'Schieb die Gewichte nach außen und stoß den Magneten an. Oder miss automatisch.'}</p><div class="reihe tun"><button id="ba" class="gold">Automatisch messen</button></div>`); $('ba').onclick = () => automatisch(v); offen = v; return; }
  const sagt = () => B.length < 3 ? 'Miss noch mehr verschiedene Abstände. Wie liegen die Punkte?' : !n ? (a ? `Miss auch näher an der Nadel, bei 1,60${E_}m oder weniger.` : 'Die Punkte liegen zu dicht beieinander. Miss ganz innen und weit außen.') : a ? mm[v] > .5 ? `Eine Gerade durch den Ursprung: <b>φ ist direkt proportional zu ${br('1', 'R³')}.</b>` : 'Die Wirkung des Magneten nimmt mit dem Abstand sehr schnell ab.' : mm[v] > .5 ? 'Eine Gerade, aber nicht durch den Ursprung. Ihre Steigung verrät, wie stark das Erdfeld den Magneten dreht.' : 'Je weiter außen die Gewichte sitzen, desto langsamer schwingt der Magnet.';
  const zeilen = a ? B.map(m => `<tr><td>${komma(m.x, 2)}</td><td>${komma(1 / m.x ** 3, 3)}</td><td>${komma(m.n, 1)}</td><td>${komma(m.y, 3)}</td><td>${komma(rund(m.y, 3) * m.x ** 3, 2)}</td></tr>`).join('') : B.map(m => `<tr><td>${m.x}</td><td>${m.x ** 2}</td><td>${komma(m.y * ZAHL, 1)}</td><td>${komma(m.y, 2)}</td><td>${komma(m.y ** 2, 0)}</td></tr>`).join('');
  tafel('heft', `<div class="zw"><div><div class="reihe um" role="group" aria-label="Graph"><button data-m="0">${a ? 'φ über R' : 'T über r'}</button><button data-m="1">${a ? `φ über ${br('1', 'R³')}` : 'T² über r²'}</button></div><div id="hg">${graph(...breit(250, 200), v, mm[v], punkte(v), { gauss: a && n })}</div><p id="hs"></p></div><div>`
    + (a && n ? '<div class="leg"><span><i class="p" style="background:#ffc52e"></i>deine Messung</span><span><i class="p ri"></i>Gauß selbst, 1832</span></div>' : '')
    + `<table>${a ? `<tr><th>R<br>in m</th><th>${br('1', 'R³')} in ${br('1', 'm³')}</th><th>Skala<br>in mm</th><th>φ<br>in °</th><th>φ${E_}·${E_}R³<br>in °${E_}m³</th></tr>` : `<tr><th>r<br>in cm</th><th>r²<br>in cm²</th><th>10${E_}T<br>in s</th><th>T<br>in s</th><th>T²<br>in s²</th></tr>`}${zeilen}</table><small>${a ? `Ohne den Magneten steht die Skala auf 500${E_}mm. Vom Spiegel bis zur Skala sind es 4840${E_}mm, und der Spiegel verdoppelt den Winkel: tan${E_}2φ${E_}= ${br('Skala − 500' + E_ + 'mm', '4840' + E_ + 'mm')}. φ${mal}R³ bleibt fast gleich. Nah an der Nadel wird es etwas größer, weil der Magnet 30${E_}cm lang ist.` : `T gilt von Umkehr zu Umkehr. Heute wäre das eine halbe Schwingung.`}</small>`
    + `<div class="reihe tun">${n ? '<button id="bw" class="gold">Auswerten</button><button id="ba">Noch einmal messen</button>' : '<button id="ba" class="gold">Automatisch messen</button>'}</div></div></div>`);
  const stand = m => { for (const b of $('heft').querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', +b.dataset.m === m); const s = mm[v]; mm[v] = m; $('hs').innerHTML = sagt(); mm[v] = s; }; stand(mm[v]);
  for (const b of $('heft').querySelectorAll('[data-m]')) b.onclick = () => { stand(+b.dataset.m); wandere(v, +b.dataset.m); };
  $('ba').onclick = () => automatisch(v); if (n) $('bw').onclick = () => auswertung(v); offen = v;
}
// ---------- Auswertung: aus jeder Geraden Schritt für Schritt weiter bis zum Magnetfeld ----------
// Gerechnet wird mit den gerundeten Zahlen, die dastehen, damit man jeden Schritt nachrechnen kann.
const zif = x => +x.toPrecision(4), mal = `${E_}·${E_}`, MB = `M${mal}B`, mG = 'm<sub>G</sub>', MG = rund(P.P, 4);
const zehn = x => { const e = Math.floor(Math.log10(x) + 1e-9); return `${komma(x / 10 ** e, 3)}${mal}10<sup>${e < 0 ? '−' : ''}${abs(e)}</sup>`; };
function zahlen(v) {
  const d = steigung(v, punkte(v)); if (v === 'ab') { const h = rund(d.dy, 3), k = rund(h / d.dx, 3), b = rund(k / G, 5); return { h, k, b, m: zif(4 * PI / P.MU0 * b) }; }
  const h = rund(d.dy, 0), k = rund(h / d.dx, 3); return { h, k, m: zif(2 * PI ** 2 * MG / (k * 1e4)) };
}
function auswertung(v) {
  const a = v === 'ab', d = zahlen(v), e = genug('ab') && genug('sch'), s2 = br('s²', 'cm²');
  const rechnung = a ? [
    ['Steigung: Höhe durch Breite', `<p class="form">k = ${br(komma(d.h, 3) + '°', '0,4')}${mal}m³ = ${komma(d.k, 3)}°${mal}m³</p><p>Im Bogenmaß:</p><p class="form">k = ${komma(d.k, 3)}°${mal}m³${mal}${br('π', '180°')} = ${komma(d.b, 5)}${E_}m³</p>`],
    ['Formel ansehen', `<p>Der Magnet zieht quer zum Erdfeld:</p><p class="form">tan${E_}φ = ${br('B<sub>Magnet</sub>', 'B')} = ${br('μ₀', '4π')}${mal}${br('M', 'B')}${mal}${br('1', 'R³')}</p><p>Bei so kleinen Winkeln ist tan${E_}φ fast gleich φ im Bogenmaß. Was vor ${br('1', 'R³')} steht, ist also die Steigung k.</p>`],
    ['Umstellen und einsetzen', `<p class="form">${br('M', 'B')} = ${br('4π', 'μ₀')}${mal}k = 10⁷${E_}${br('A' + E_ + 'm', 'V' + E_ + 's')}${mal}${komma(d.b, 5)}${E_}m³</p><p class="form erg">${br('M', 'B')} = ${zehn(d.m)}${E_}${br('A' + E_ + 'm²', 'T')}</p>`]] : [
    ['Steigung: Höhe durch Breite', `<p class="form">k = ${br(komma(d.h, 0) + E_ + 's²', '200' + E_ + 'cm²')} = ${komma(d.k, 3)}${E_}${s2}</p><p class="form">In Metern: k = ${zehn(d.k * 1e4)}${E_}${br('s²', 'm²')}</p>`],
    ['Formel ansehen', `<p class="form">T² = ${br('π²' + mal + 'J', MB)} + ${br('2' + E_ + 'π²' + mal + mG, MB)}${mal}r²</p><p>Was vor r² steht, ist die Steigung k. Jedes der zwei Gewichte hat die Masse ${mG}${E_}=${E_}${komma(MG, 4)}${E_}kg.</p>`],
    ['Umstellen und einsetzen', `<p class="form">${MB} = ${br('2' + E_ + 'π²' + mal + mG, 'k')} = ${br(`2${E_}π²${mal}${komma(MG, 4)}${E_}kg`, zehn(d.k * 1e4))}${E_}${br('m²', 's²')}</p><p class="form erg">${MB} = ${zehn(d.m)}${E_}N${E_}m</p>`]];
  tafel('heft', `<h2>Auswertung: ${a ? 'Ablenken' : 'Schwingen'}</h2><div class="zw aus"><div><div id="hg">${graph(...breit(220, a ? 200 : 180), v, 1, punkte(v), { dreieck: true })}</div></div><div><ol class="schritte">${rechnung.map(([t, h]) => `<li><b>${t}</b>${h}</li>`).join('')}</ol>`
    + `<small>${a ? 'R ist der Abstand von der Nadel bis zur Mitte des Magneten, φ der Winkel, um den sich die Nadel dreht' : 'r ist der Abstand jedes Gewichts von der Mitte des Magneten, T die Dauer von Umkehr zu Umkehr'}. M ist das magnetische Moment, also die Stärke des Magneten, B der waagrechte Teil des Erdfelds. ${a ? `B<sub>Magnet</sub> ist das Feld des Magneten bei der Nadel, μ₀ = 4π${mal}10⁻⁷${E_}${br('V' + E_ + 's', 'A' + E_ + 'm')} die magnetische Feldkonstante. Bei der Einheit heißt T Tesla: 1${E_}T = 1${E_}${br('V' + E_ + 's', 'm²')}.` : `J ist das Trägheitsmoment: Es sagt, wie schwer der Magnet ohne Gewichte in Drehung zu bringen ist. 1${E_}N${E_}m = 1${E_}${br('kg' + E_ + 'm²', 's²')}.`}</small>`
    + `<div class="reihe tun"><button id="bw" class="gold">${e ? 'Magnetfeld berechnen' : a ? 'Weiter: Schwingen' : 'Weiter: Ablenken'}</button><button id="bt">Zur Tabelle</button></div></div></div>`);
  $('bt').onclick = () => heft(v); $('bw').onclick = () => { if (e) return ergebnis(); zu(); wechsle(a ? 'sch' : 'ab'); satz(a ? 'Jetzt hängt derselbe Magnet am Faden. Stoß ihn an!' : 'Jetzt liegt der Magnet auf den Messlatten und lenkt die Nadel ab.', 5); };
}
function ergebnis() {
  const x = zahlen('sch').m, y = zahlen('ab').m, q = zif(x / y), B = zif(sqrt(q)), u = komma(B * 1e6, 1), p = round((1 - rund(B * 1e6, 1) / 17.7) * 100);      // p: Prozent unter Gauß, mit den Zahlen, die dastehen
  const k = tafel('karte', `<h2>Das Magnetfeld der Erde</h2><p class="gross">B = ${u}${E_}µT</p><p>So stark ist der waagrechte Teil des Erdfelds. Das ganze Feld zeigt schräg in den Boden und ist gut zweieinhalbmal so stark.</p><p>Schwingen ergab ${MB}, Ablenken ${br('M', 'B')}. Es war beide Male derselbe Magnet, darum fällt M weg:</p><p class="form">B² = ${MB}${mal}${br('B', 'M')}</p><p class="form">B² = ${br(zehn(x) + E_ + 'N' + E_ + 'm', zehn(y))}${E_}${br('T', 'A' + E_ + 'm²')}</p><p class="form">B² = ${zehn(q)}${E_}T²</p><p class="form erg">B = ${zehn(B)}${E_}T = ${u}${E_}µT</p>`
    + `<p>Gauß fand im Juli 1834 in diesem Haus 17,7${E_}µT. ${p >= 1 && p <= 4 ? `Du liegst rund ${p}${E_}% darunter, denn die Formel mit ${br('1', 'R³')} gilt nur für sehr kleine Magnete genau. Gauß hat die Länge seiner Stäbe berücksichtigt.` : p > -2 && p < 1 ? 'Dein Wert passt sehr gut dazu.' : 'Deine Messwerte streuen. Miss noch mehr Punkte, die weiter auseinander liegen.'}</p><p>Heute sind es in Göttingen 19,3${E_}µT: Das Erdfeld ändert sich langsam.</p><small>Bei der Einheit heißt T Tesla: 1${E_}T = 1${E_}${br('N', 'A' + E_ + 'm')}, und 1${E_}µT ist ein Millionstel Tesla.</small><div class="wahl fest"><button class="gold">Zurück in den Raum</button></div>`);
  k.querySelector('.gold').onclick = zu;
}
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>Das Haus:</b> 1833 bei der Göttinger Sternwarte gebaut, der Saal 32 Pariser Fuß lang und 15 breit, also 10,4${E_}m und 4,9${E_}m, und gut 3${E_}m hoch. „Ohne Ausnahme“ war alles, wozu man sonst Eisen nimmt, aus Kupfer: Schlösser, Türangeln, Fensterbeschläge, Nägel. Maße und Kupfer beschreibt Gauß 1834 selbst.</li>
<li><b>Die Anordnung:</b> Fernrohr im Süden, Magnet am Seidenfaden, Strich an der Nordwand, Fenster und Vorbau beschreibt und zeichnet der Physiker Wilhelm Weber 1837. Die Magnetnadel zeigte damals 18½° westlich von Norden, darum steht alles schräg im Raum.</li>
<li><b>Die Zahlen:</b> Am 17., 20. und 21. Juli 1834 maß Gauß hier den waagrechten Teil des Erdfelds: im Mittel 17,7${E_}µT in heutiger Einheit. Die weißen Ringe im Graphen sind seine Werte vom Juni 1832. Damals stand das Haus noch nicht.</li></ul>
<p><b>Angenommen</b> sind Farben, Möbel, die Form der Böcke, der Blick aus den Fenstern und wo die beiden Männer stehen. Die Stäbe sind so groß wie die von 1832, etwa 30${E_}cm. Im Haus selbst hingen 1834 schon doppelt so lange, 61${E_}cm. Der Magnet schwingt hier weiter aus als bei Gauß, damit man es sieht, und die Zeit läuft schneller.</p>
<p><b>Und das Haus im Wald?</b> Dorthin kam es erst später: 1902 wurde es auf den bewaldeten Göttinger Hainberg versetzt. Zu Gauß’ Zeit stand es im Garten der Sternwarte.</p>
<small>Quellen: C. F. Gauß, Intensitas vis magneticae terrestris (1833) und Göttingische gelehrte Anzeigen vom 9. August 1834, beides in Werke, Band 5; W. Weber in: Resultate aus den Beobachtungen des magnetischen Vereins im Jahre 1836 (1837). Raum, Geräte, Texte und Geräusche sind selbst gemacht.</small>`;

// ---------- Anschlüsse ----------
$('art').onclick = e => { const b = e.target.closest('button'); if (b) wechsle(b.dataset.v); };
$('regler').oninput = e => stelle(art === 'ab' ? +e.target.value : +e.target.value / 100); $('los').onclick = los;
addEventListener('keydown', e => { if (e.code === 'Escape') { if (MUSEUM && $('karte').hidden && $('heft').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) anhalten(); else zu(); } });
$('frage').onclick = frage; $('buch').onclick = () => heft(); $('auto').onclick = () => automatisch(); $('halt').onclick = anhalten;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel('karte', BELEG); };
const beginn = () => { z = 'bereit'; klasse(); satz('Schieb den Magneten näher heran und sieh ins Fernrohr.', 6); };
$('go').onclick = () => { ruhe(); ton.start(); $('intro').hidden = true; beginn(); schau(); wach = 8; };
document.addEventListener('visibilitychange', () => { if (document.hidden && auto) anhalten(); wach = 3; });

// ---------- Im Museum: siehe physik/werkstatt-galilei, derselbe Baustein ----------
let laut = true;
if (MUSEUM) addEventListener('message', e => {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') beginn(); schau(); wach = 8; focus(); }
  if (m.versuch === 'aus') { if (auto) anhalten(); else if (lauf) abbruch(); if (ton.an) { laut = false; ton.schalte(false); } }
});

// ---------- Start ----------
const bilder = Object.fromEntries(await Promise.all(Object.entries(BILD).filter(([, b]) => b).map(async ([n, b]) => [n, { ...b, img: await lade(b.datei) }]))
  .catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; }));
S = new Szene(cv, bilder); cv.addEventListener('webglcontextrestored', () => { S.umgebung(); wach = 3; }); S.versuch(art); S.setzeMagnet(R); S.setzeGewichte(r); nadel.p = soll(); zeigeWahl(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht
$('go').disabled = false; $('go').textContent = 'Experimentieren'; platz(); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
