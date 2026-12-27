// Ablauf: Versuch 1 Ablenken (Abstand wählen, im Fernrohr ablesen), Versuch 2 Schwingen (Gewichte verschieben, anstoßen), 3 Ergebnis. Die drei Schritte stehen überall als Leiste oben. Nichts wird gespeichert.
// Nach jedem Versuch: Graph, dann in einfachen Worten, was man jetzt weiß und was noch fehlt; die Rechnung steht dahinter (siehe README).
import * as P from './physik.js';
import { steigung, graph } from './graph.js';
import { kaestchen, schwingen, vergleich, schraeg } from './zeichnung.js';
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
  const a = art === 'ab', q = $('regler'); wegweiser();
  q.min = a ? P.RMIN : P.WMIN * 100; q.max = a ? P.RMAX : P.WMAX * 100; q.step = a ? .05 : 1; q.value = a ? R : r * 100; q.setAttribute('aria-label', a ? 'Abstand des Magneten von der Nadel in Metern' : 'Abstand der Gewichte von der Mitte in Zentimetern');
  $('wert').innerHTML = a ? `<small>Abstand</small>R = ${komma(R, 2)}${E_}m` : `<small>Gewichte</small>r = ${round(r * 100)}${E_}cm`; const n = 16; $('mass').firstElementChild.innerHTML = Array.from({ length: n }, (_, i) => `<path d="M${i * 240 / (n - 1)} ${i % 5 ? 14 : 9}V20"/>`).join('');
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
function wechsle(v, leise) { if (auto && !leise) return; if (v !== art) { if (lauf) abbruch(); art = v; S.versuch(v); nadel.v = 0; if (v === 'sch') { S.setzeGewichte(r); } else S.setzeMagnet(R); neu = null; if (!leise) satz(v === 'sch' ? 'Versuch 2: Jetzt hängt der Magnet anstelle der Nadel am Faden. Stoß ihn an und miss, wie lange eine Schwingung dauert.' : 'Versuch 1: Schieb den Magneten mit dem Regler näher an die Nadel. Dann lies im Fernrohr ab.', 10); } zeigeWahl(); klasse(); schau(); }
function stelle(x) { if (art === 'ab') { if (lauf) lauf = null; R = min(P.RMAX, max(P.RMIN, round(x * 20) / 20)); S.setzeMagnet(R); ton.schleif(); } else { if (lauf) abbruch(); r = min(P.WMAX, max(P.WMIN, round(x * 100) / 100)); S.setzeGewichte(r); } zeigeWahl(); wach = 4; }
function los() { if (z !== 'bereit' || lauf || auto) return; ton.start(); if (art === 'sch') { anstoss(); return; } ablesen(); }
const mm1 = x => komma(x, x % 1 ? 1 : 0);
function ablesen() {                                                // wartet, bis die Nadel ruhig steht
  if (abs(nadel.v) > 2e-4 || abs(nadel.p - soll()) > 6e-5) { lauf = { art: 'ruhe' }; zeigeWahl(); return; }
  const n = round((P.skale(P.winkel(R)) + (Math.random() - .5) * .8) * 2) / 2, w = P.ausSkale(n) * G; merke('ab', { x: R, y: w, n }); neu = [R, w]; wegweiser(); ton.kling();
  satz(`${mm1(n)}${E_}mm, also ${mm1(n - P.NULL)}${E_}mm neben der Mitte (${P.NULL}). Die Nadel ist um ${komma(w, 2)}° gedreht.` + rat('ab', R), 12); if (!auto) pruefeFrage('ab', R);
}
function merke(v, m) { const i = buch[v].findIndex(q => abs(q.x - m.x) < 1e-6); if (i >= 0) buch[v].splice(i, 1); buch[v].push(m); buch[v].sort((a, b) => a.x - b.x); if (auto) live(); else if (offen === v) { const h = $('heft'), y = h.scrollTop, d = h.querySelector('details')?.open; heft(v); if (d) h.querySelector('details').open = true; h.scrollTop = y; } }
// Nach jeder eigenen Messung sagen, wie es weitergeht
function rat(v, x) {
  if (auto || ((q.stufe === 'vor' || q.stufe === 'mess') && q.soll[0] === v && abs(q.soll[1] - x) < 1e-6)) return ''; const n = buch[v].length, a = v === 'ab';      // mitten in einer Frage führt die Frage
  return `<small>${genug(v) ? 'Das reicht. Tippe jetzt auf „Messbuch“.' : n < 3 ? n > 1 ? `Verschieb ${a ? 'den Magneten' : 'die Gewichte'} und miss ein drittes Mal.` : a ? 'So kleine Drehungen zeigt erst der Spiegel. Verschieb den Magneten und miss noch zweimal.' : `Wie sehr halten die Gewichte den Magneten auf? Schieb sie nach ${x < .12 ? 'außen' : 'innen'} und miss noch zweimal.` : a ? 'Miss auch noch näher an der Nadel.' : `Miss auch noch weiter ${max(...buch.sch.map(m => m.x)) >= 12 ? 'innen' : 'außen'}.`}</small>`;
}
let erst = false;                                                   // beim ersten Mal sagen, wie Gauß zählt
function anstoss() { const T = P.dauer(r); lauf = { art: 'schwing', T, t: 0, n: 0, a: .19 }; zeigeWahl(); erst = !auto && !buch.sch.length; wach = 9; }
function abbruch() { lauf = null; nadel.v = 0; zeigeWahl(); }
const tempo = () => auto ? 2 : 1;
function bewege(dt) {
  if (lauf?.art === 'schwing') {                                    // eigene Zeit: SCHWUNG-mal so schnell, von Durchgang zu Durchgang
    const L = lauf; L.t += dt * SCHWUNG * tempo(); const q = L.t / L.T; nadel.p = L.a * Math.exp(-.012 * q) * sin(PI * q); const n = min(ZAHL, Math.floor(q)); if (n !== L.n) { L.n = n; ton.tick(n === ZAHL); }
    $('satz').classList.add('da'); $('satz').innerHTML = `${n}${E_}Schwingung${n === 1 ? '' : 'en'} · ${round(min(q, ZAHL) * L.T)}${E_}s` + (erst ? '<small>Gauß zählt jedes Hin und jedes Zurück einzeln.</small>' : ''); satzT = 1;
    if (q >= ZAHL) { const T = round((L.T + (Math.random() - .5) * .06) * ZAHL * 10) / 10 / ZAHL, x = round(r * 100); lauf = null; nadel.p = 0; nadel.v = 0; merke('sch', { x, y: T }); neu = [x, T]; satz(`${ZAHL}${E_}Schwingungen in ${komma(T * ZAHL, 1)}${E_}s, eine dauert ${komma(T, 1)}${E_}s.` + rat('sch', r), 12); zeigeWahl(); if (!auto) pruefeFrage('sch', r); }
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
  if (da) { L.style.left = lx + 'px'; L.style.top = ly + 'px'; fr.groesse(Dm); if (art === 'ab') fr.male(n, (n - nadel.alt) * .0167 / dt); const o = art === 'sch'; if (L.classList.contains('oben') !== o) { L.classList.toggle('oben', o); $('ln').textContent = o ? 'Magnet von oben' : 'Blick ins Fernrohr'; } } nadel.alt = n; S.lupe = da && art === 'sch' ? { x: lx + 4, y: ly + 4, d: Dm } : null;
  S.nadel(nadel.p); S.schritt(dt); S.male(); beschrifte(); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Anfassen: Magnet auf der Schiene, Gewichte am Stab, sonst umschauen ----------
const ptr = new Map(); let pz = 0, griff = null, tipp = null; const cv = $('gl');
const gpp = () => 2 * min(60, S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });      // sonst verschluckt Chrome auf Android nach einem Wischer kurz jeden Tipp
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
const ruhe = (d = 400) => { document.body.classList.add('ruhe'); clearTimeout(sperre); sperre = setTimeout(() => document.body.classList.remove('ruhe'), d); };      // ein schneller Doppeltipp soll nicht gleich das Nächste treffen
const offeneTafel = () => !$('karte').hidden || !$('heft').hidden;
// Leiste „1 Ablenken, 2 Schwingen, 3 Ergebnis“: im Raum und oben auf jeder Tafel; fertige Schritte tragen einen Haken
const WEG = [['ab', 'Ablenken'], ['sch', 'Schwingen'], ['erg', 'Ergebnis']], beide = () => genug('ab') && genug('sch'), gesehen = { ab: false, sch: false, erg: false };
function leiste(el, jetzt, ruf) { if (!el.children.length) el.innerHTML = WEG.map(([v, n], i) => `<button data-v="${v}"><i>${i + 1}</i>${n}</button>`).join(''); for (const b of el.children) { const v = b.dataset.v, da = v === 'erg' ? gesehen.erg && beide() : genug(v); b.setAttribute('aria-pressed', v === jetzt); b.classList.toggle('da', da); b.classList.toggle('ruf', !!ruf && v === 'erg' && beide() && !gesehen.erg); b.firstChild.textContent = da ? '✓' : WEG.findIndex(w => w[0] === v) + 1; } }
const wegweiser = () => { leiste($('art'), art, true); $('buch').classList.toggle('ruf', genug(art) && !gesehen[art] && !auto); const f = gesehen.erg && beide() && !q.fertig && (q.stufe === 'neu' || q.stufe === 'wahl'); $('frage').classList.toggle('gold', f); $('los').classList.toggle('gold', !f); };      // nach dem Ergebnis führt Gelb zum Quiz
const schieb = () => satz(art === 'ab' ? 'Schieb den Magneten mit dem Regler näher an die Nadel. Dann lies im Fernrohr ab.' : 'Stoß den Magneten an und miss, wie lange eine Schwingung dauert.', 10);
const hin = v => { zu(); if (v !== art) wechsle(v); else schieb(); };      // zurück in den Raum, zum Versuch v
const mitWeg = (k, jetzt) => { const d = document.createElement('div'); d.className = 'reihe weg'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Zwei Versuche, ein Ergebnis'); k.prepend(d); leiste(d, jetzt); d.onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v === 'erg') ergebnis(); else if (v) buch[v].length ? genug(v) ? deutung(v) : heft(v) : hin(v); }; platz(); return k; };
function tafel(id, html) { offen = null; for (const t of ['karte', 'heft']) if (t !== id) $(t).hidden = true; const k = $(id); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; k.querySelector('.zu').onclick = zu; k.setAttribute('aria-label', (k.querySelector('h2') || k.querySelector('p'))?.textContent || ''); k.focus({ preventScroll: true }); ruhe(); klasse(); ziel(); return k; }
function zu() { ruhe(); offen = null; const drin = document.activeElement?.closest?.('.tafel'); $('karte').hidden = $('heft').hidden = true; if (z === 'intro' && !MUSEUM) $('intro').hidden = false; klasse(); wegweiser(); if (drin) $(z === 'intro' ? 'go' : 'los').focus({ preventScroll: true }); if (S) ziel(); }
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
  k.querySelector('.gold').onclick = () => { if (nochmal) return frage(); q.nr++; q.stufe = 'neu'; if (letzte) { q.nr = 0; q.fertig = true; heft(); } else frage(); };
}
function pruefeFrage(v, x) { if ((q.stufe !== 'vor' && q.stufe !== 'mess') || q.soll[0] !== v || abs(q.soll[1] - x) > 1e-6) return; const s = q.stufe, nr = q.nr, sieh = () => { if (lauf || griff || tipp) return setTimeout(sieh, 400); if (z === 'bereit' && !auto && !offeneTafel() && q.stufe === s && q.nr === nr && gemessen(...q.soll)) s === 'vor' ? frage() : urteil(); }; setTimeout(sieh, 1900); }      // wartet, solange gemessen oder gezogen wird; ist gerade eine Tafel offen, geht es über „Quiz“ weiter

// ---------- Messbuch ----------
const mm = { ab: 1, sch: 1 }; let wandert = 0;
const punkte = v => buch[v].map(p => [p.x, p.y]), weit = v => { const x = buch[v].map(m => m.x); return v === 'ab' ? min(...x) <= 1.6 : max(...x) - min(...x) >= 9; }, genug = v => buch[v].length > 2 && weit(v);      // sonst trägt die Gerade nicht
const breit = (q, h) => innerHeight <= 520 ? [q, h - 10] : [334, h];      // quer schmaler gezeichnet, sonst wird die Schrift winzig
const zusatz = v => genug(v) ? v === 'ab' ? { gauss: true, eins: komma(zahlen('ab').k, 1) } : { vergl: true } : {};      // was der Graph außer den Messpunkten zeigt
function wandere(v, nach) { cancelAnimationFrame(wandert); const von = mm[v], t0 = performance.now(), tu = () => { const k = min(1, (performance.now() - t0) / 900), e = k * k * (3 - 2 * k); mm[v] = von + (nach - von) * e; const g = $('hg'); if (!g || $('heft').hidden || offen !== v) { mm[v] = nach; return; } g.innerHTML = graph(...breit(250, 200), v, mm[v], punkte(v), zusatz(v)); if (k < 1) wandert = requestAnimationFrame(tu); }; tu(); }
function heft(v = art) { satz('');
  const a = v === 'ab', B = buch[v], n = genug(v); mm[v] = round(mm[v]); if (n) gesehen[v] = true;
  if (!B.length) { mitWeg(tafel('heft', `<h2>Versuch ${a ? 1 : 2}: noch nichts gemessen</h2><p>${a ? 'Schieb den Magneten auf den Messlatten und lies im Fernrohr ab, wie weit sich die Nadel dreht.' : 'Stoß den Magneten an und miss, wie lange eine Schwingung dauert. Wiederhole das mit den Gewichten weiter außen.'}</p><div class="reihe tun"><button id="bz" class="gold">Selbst messen</button><button id="ba">Automatisch messen</button></div>`), v); $('bz').onclick = () => hin(v); $('ba').onclick = () => automatisch(v); offen = v; return; }
  const sagt = () => B.length < 3 ? `Miss noch ${a ? 'andere Abstände' : 'mit den Gewichten an anderen Stellen'}. Wie liegen die Punkte?` : !n ? (a ? `Miss auch näher an der Nadel, bei 1,60${E_}m oder weniger.` : 'Die Punkte liegen zu dicht beieinander. Miss ganz innen und weit außen.') : a ? mm[v] > .5 ? `Eine Gerade: <b>Der Drehwinkel φ ist direkt proportional zu ${br('1', 'R³')}.</b> Halber Abstand, achtfache Wirkung. Verlängert man die Gerade bis 1${E_}m Abstand, liest man ${komma(zahlen('ab').k, 1)}° ab.` : 'Je näher der Magnet, desto weiter dreht er die Nadel. Halber Abstand, achtfache Wirkung.' : mm[v] > .5 ? '<b>Wozu die Gewichte?</b> Wie träge der Magnet selbst ist, weiß man nicht. Bei den Gewichten kann man es ausrechnen. Machen sie ihn nur wenig langsamer, dreht ihn die Erde kräftig, und die Gerade ist flach. Gestrichelt sind gedachte Vergleiche.' : 'T ist die Dauer einer Schwingung. Je weiter außen die Gewichte sitzen, desto langsamer schwingt der Magnet.';
  const zeilen = a ? B.map(m => `<tr><td>${komma(m.x, 2)}</td><td>${komma(1 / m.x ** 3, 3)}</td><td>${komma(m.n, 1)}</td><td>${komma(m.y, 3)}</td><td>${komma(rund(m.y, 3) * m.x ** 3, 2)}</td></tr>`).join('') : B.map(m => `<tr><td>${m.x}</td><td>${m.x ** 2}</td><td>${komma(m.y * ZAHL, 1)}</td><td>${komma(m.y, 2)}</td><td>${komma(m.y ** 2, 0)}</td></tr>`).join('');
  mitWeg(tafel('heft', `<div class="zw"><div><div class="reihe um" role="group" aria-label="Graph"><button data-m="0">${a ? 'φ über R' : 'T über r'}</button><button data-m="1">${a ? `φ über ${br('1', 'R³')}` : 'T² über r²'}</button></div><div id="hg">${graph(...breit(250, 200), v, mm[v], punkte(v), zusatz(v))}</div>`
    + (a && n ? `<div class="leg"><span><i class="p"></i>du</span><span><i class="p ri"></i>Gauß, zwei Jahre vorher (1832)</span></div>` : '') + '</div><div>'
    + `<p id="hs"></p><details><summary>Messwerte als Tabelle</summary><table>${a ? `<tr><th>R<br>in m</th><th>${br('1', 'R³')} in ${br('1', 'm³')}</th><th>Skala<br>in mm</th><th>φ<br>in °</th><th>φ${E_}·${E_}R³<br>in °${E_}m³</th></tr>` : `<tr><th>r<br>in cm</th><th>r²<br>in cm²</th><th>10${E_}T<br>in s</th><th>T<br>in s</th><th>T²<br>in s²</th></tr>`}${zeilen}</table><small>${a ? `Ohne den Magneten steht die Skala auf 500${E_}mm. Vom Spiegel bis zur Skala sind es 4840${E_}mm, und der Spiegel verdoppelt den Winkel: tan${E_}2φ${E_}= ${br('Skala − 500' + E_ + 'mm', '4840' + E_ + 'mm')}. φ${mal}R³ bleibt fast gleich. Nah an der Nadel wird es etwas größer, weil die Nadel selbst 30${E_}cm lang ist.` : `T gilt von Umkehr zu Umkehr. Heute wäre das eine halbe Schwingung.`}</small></details>`
    + `<div class="reihe tun">${n ? '<button id="bw" class="gold">Was heißt das?</button><button id="ba">Noch einmal messen</button>' : '<button id="bz" class="gold">Weiter messen</button><button id="ba">Automatisch messen</button>'}</div></div></div>`), v);
  const stand = m => { for (const b of $('heft').querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', +b.dataset.m === m); const s = mm[v]; mm[v] = m; $('hs').innerHTML = sagt(); mm[v] = s; }; stand(mm[v]);
  for (const b of $('heft').querySelectorAll('[data-m]')) b.onclick = () => { stand(+b.dataset.m); wandere(v, +b.dataset.m); };
  $('ba').onclick = () => automatisch(v); if (n) $('bw').onclick = () => deutung(v); else $('bz').onclick = () => hin(v); offen = v;
}
// ---------- Was heißt das? Erst in Worten, dann die Rechnung ----------
// Erde: waagrechter Teil des Erdfelds. Magnet: Feld des Stabs in 1 m Abstand, quer dazu. Versuch 1 gibt Erde : Magnet, Versuch 2 gibt Erde · Magnet, beides zusammen die Erde.
// Gerechnet wird mit den gerundeten Zahlen, die dastehen, damit man jeden Schritt nachrechnen kann.
const zif = x => +x.toPrecision(4), mal = `${E_}·${E_}`, MB = `M${mal}B<sub>Erde</sub>`, mG = 'm<sub>G</sub>', MG = rund(P.P, 4), BE = '<span class="fe">B<sub>Erde</sub></span>', BM = '<span class="fm">B<sub>Magnet</sub></span>', fe = t => `<span class="fe">${t}</span>`, fm = t => `<span class="fm">${t}</span>`, uT = E_ + 'µT', uT2 = uT + '²';
const zehn = x => { const e = Math.floor(Math.log10(x) + 1e-9); return `${komma(x / 10 ** e, 3)}${mal}10<sup>${e < 0 ? '−' : ''}${abs(e)}</sup>`; };
function zahlen(v) {
  if (v === 'erg') { const a = zahlen('ab'), s = zahlen('sch'), q = rund(a.v * s.p, 1), B = rund(sqrt(q), 2); return { v: a.v, p: s.p, q, B, m: rund(B / a.v, 3) }; }
  const d = steigung(v, punkte(v)); if (v === 'ab') { const h = rund(d.dy, 3), k = rund(h / d.dx, 3), t = rund(Math.tan(k / G), 5); return { h, k, t, v: rund(1 / t, 2) }; }
  const h = rund(d.dy, 0), k = rund(h / d.dx, 3), M = zif(2 * PI ** 2 * MG / (k * 1e4)); return { h, k, M, p: rund(M * 1e5, 2) };      // p in µT²: 10⁻⁷ · M · B in T²
}
const malErde = d => `${fe('Die Erde')} ist ${round(d.v)}-mal so stark wie ${fm('der Magnet')}`;
// Überblick: die Frage, zwei Versuche, ein Ergebnis. Im Museum das Erste, was man sieht, sonst hinter „3 Ergebnis“, solange etwas fehlt
function plan() {
  const a = genug('ab'), s = genug('sch'), zeile = (da, n, t) => `<li class="${da ? 'da' : ''}"><b>${n}</b><p>${t}</p></li>`;
  const k = mitWeg(tafel('karte', `<h2>Wie stark ist das Magnetfeld der Erde?</h2><p>Gauß braucht dafür einen Stabmagneten, eine Kompassnadel und <b>zwei Versuche</b>.</p><ol class="schritte plan">`
    + zeile(a, 'Ablenken', a ? `${malErde(zahlen('ab'))} in 1${E_}m Abstand.` : `Der Magnet dreht die Kompassnadel zur Seite, die Erde dreht sie nach Norden. Wer ist stärker?`)
    + zeile(s, 'Schwingen', s ? `${fe('Erde')}${mal}${fm('Magnet')} = ${komma(zahlen('sch').p, 1)}${uT2}` : 'Derselbe Magnet hängt an einem Faden und schwingt. Wie kräftig dreht ihn die Erde?')
    + zeile(false, 'Ergebnis', 'Erst beide Versuche zusammen verraten, wie stark das Erdfeld ist.')
    + `</ol><div class="wahl fest"><button class="gold">${a ? `Weiter mit Versuch${E_}2` : s ? `Weiter mit Versuch${E_}1` : 'Versuch 1 beginnen'}</button></div>`), a || s ? 'erg' : '');
  k.querySelector('.gold').onclick = () => hin(a ? 'sch' : 'ab');
}
function deutung(v) {
  const a = v === 'ab', d = zahlen(v), e = beide(); gesehen[v] = true; satz('');
  const satz1 = a ? `${malErde(d)} in 1${E_}m Abstand.` : `${fe('Erde')}${mal}${fm('Magnet')} = ${komma(d.p, 1)}${uT2}`;
  const text = a ? `<p>${fe('Die Erde')} dreht die Nadel nach Norden, ${fm('der Magnet')} dreht sie zur Seite. Gemeinsam bestimmen sie die Richtung. Die ${komma(d.k, 1)}° heißen: ${round(d.v)} Kästchen für die Erde und 1${E_}Kästchen für den Magneten.</p><p class="fehlt"><b>Was noch fehlt:</b> Das ist nur ein Vergleich. Wie stark beide wirklich sind, verrät erst eine zweite Messung. Darum folgt Versuch${E_}2.</p>`
    : `<p>Aus der Steigung deiner Geraden und der Masse der Gewichte folgt ${komma(d.p, 1)}${uT2}. Bei halber Steigung wäre es doppelt so viel.</p><p>Einzeln erfährt man ${fe('Erde')} und ${fm('Magnet')} nicht, denn die beiden Fälle im Bild schwingen gleich schnell.</p>${e ? '' : `<p class="fehlt"><b>Was noch fehlt:</b> Wie viel stärker als der Magnet ist die Erde? Das zeigt Versuch${E_}1.</p>`}<small>µT heißt Mikrotesla, darin misst man Magnetfelder. µT mal µT ergibt µT². Beim Magneten zählt sein Feld in 1${E_}m Abstand.</small>`;
  mitWeg(tafel('heft', `<h2>Was zeigt Versuch ${a ? 1 : 2}?</h2><p class="fazit">${satz1}</p><div class="zw aus"><div>${a ? kaestchen(d.v, komma(d.k, 1)) : schwingen()}</div><div>${text}<div class="reihe tun drei"><button id="bw" class="gold">${e ? 'Zum Ergebnis' : a ? `Weiter mit Versuch${E_}2` : `Weiter mit Versuch${E_}1`}</button><button id="bt">Graph</button><button id="br">Rechnung</button></div></div></div>`), v);
  $('bt').onclick = () => heft(v); $('br').onclick = () => rechnung(v); $('bw').onclick = () => e ? ergebnis() : hin(a ? 'sch' : 'ab');
}
function ergebnis() {
  if (!beide()) return plan(); const d = zahlen('erg'), u = komma(d.B, 1), p = round((1 - rund(d.B, 1) / 17.7) * 100); gesehen.erg = true; satz('');      // p: Prozent unter Gauß, mit den Zahlen, die dastehen; durch das weggelassene zweite Glied immer 0 bis 2
  mitWeg(tafel('heft', `<h2>Das Magnetfeld der Erde</h2><div class="zw aus"><div><div class="feld"><div><p class="gross">${u}${uT}</p><p>So stark war 1834 in Göttingen der waagrechte Teil. Er dreht die Kompassnadel. Das ganze Feld zeigt schräg in den Boden.</p></div>${schraeg()}</div>${vergleich(rund(d.B, 1))}<p>${p >= 1 ? `Du liegst nur ${p}${E_}% unter Gauß.` : 'Du triffst den Wert von Gauß fast genau.'} Heute ist der Wert etwas höher, denn das Erdfeld ändert sich langsam.</p></div><div>`
    + `<h3>So kommt man darauf</h3><p class="paar"><span>Versuch${E_}1</span><b>${fe('Erde')} = ${round(d.v)}${mal}${fm('Magnet')}</b><span>Versuch${E_}2</span><b>${fe('Erde')}${mal}${fm('Magnet')} = ${komma(d.p, 1)}${uT2}</b></p><p>Versuch${E_}1 sagt: Statt ${fe('Erde')} darf man „${round(d.v)}${mal}${fm('Magnet')}“ schreiben. Versuch${E_}2 heißt dann:</p><p class="paar eins"><b>${round(d.v)}${mal}${fm('Magnet')}${mal}${fm('Magnet')} = ${komma(d.p, 1)}${uT2}</b></p><p>Also hat ${fm(`der Magnet in 1${E_}m Abstand rund ${komma(d.m, 2)}${uT}`)} und ${fe(`die Erde ${round(d.v)}-mal so viel, rund ${u}${uT}`)}.</p>`
    + `<h3>Ist das viel?</h3><p>Nein. Auch das ganze Erdfeld hat in Göttingen nur knapp 50${uT}. Ein Kühlschrankmagnet hat aus der Nähe rund 5000${uT}.</p><h3>Was hat die Welt davon?</h3><p>Vorher hing jede gemessene Stärke vom benutzten Magneten ab. Gauß maß das Erdfeld als Erster in festen Einheiten. Seitdem kann man Messungen aus aller Welt vergleichen. Heute überwachen Messstationen rund um die Erde das Magnetfeld, etwa bei Sonnenstürmen.</p>`
    + `<div class="reihe tun"><button id="bw" class="gold">Zurück in den Raum</button><button id="br">Rechnung</button></div></div></div>`), 'erg');
  $('bw').onclick = () => { zu(); satz(`Geschafft, das Erdfeld ist gemessen!${q.fertig ? '' : q.nr ? ' Unter „Quiz“ geht es weiter.' : ' Unter „Quiz“ warten drei Fragen.'}`, 10); }; $('br').onclick = () => rechnung('erg');
}
function rechnung(v) {
  const d = zahlen(v), s2 = br('s²', 'cm²'), VA = br('V' + E_ + 's', 'A' + E_ + 'm'), form = (t, e) => `<p class="form${e ? ' erg' : ''}">${t.split(' = ').map((x, i) => `<span class="nw">${i ? '= ' : ''}${x}</span>`).join(' ')}</p>`;
  const R = v === 'ab' ? [
    ['Steigung der Geraden: Höhe durch Breite', form(`k = ${br(komma(d.h, 3) + '°', '0,4')}${mal}m³ = ${komma(d.k, 3)}°${mal}m³`) + `<p>In 1${E_}m Abstand ist ${br('1', 'R³')} = 1${E_}${br('1', 'm³')}, also φ${E_}=${E_}${komma(d.k, 3)}°.</p>`],
    ['Die beiden Felder stehen senkrecht aufeinander', form(`tan${E_}φ = ${br(BM, BE)}`) + form(`tan${E_}${komma(d.k, 3)}° = ${komma(d.t, 5)}`)],
    ['Erde durch Magnet', form(`${br(BE, BM)} = ${br('1', komma(d.t, 5))} = ${komma(d.v, 2)}`, 1)]]
    : v === 'sch' ? [
    ['Steigung der Geraden: Höhe durch Breite', form(`k = ${br(komma(d.h, 0) + E_ + 's²', '200' + E_ + 'cm²')} = ${komma(d.k, 3)}${E_}${s2} = ${zehn(d.k * 1e4)}${E_}${br('s²', 'm²')}`)],
    ['Formel für die Schwingung', form(`T² = ${br('π²' + mal + 'J', MB)} + ${br('2' + E_ + 'π²' + mal + mG, MB)}${mal}r²`) + `<p>Was vor r² steht, ist die Steigung k. Umgestellt:</p>` + form(`${MB} = ${br('2' + E_ + 'π²' + mal + mG, 'k')} = ${br(`2${E_}π²${mal}${komma(MG, 4)}${E_}kg`, zehn(d.k * 1e4))}${E_}${br('m²', 's²')}`) + form(`${MB} = ${zehn(d.M)}${E_}N${E_}m`)],
    ['Feld des Magneten in 1' + E_ + 'm Abstand', form(`${BM} = 10⁻⁷${E_}${VA}${mal}${br('M', '(1' + E_ + 'm)³')}`) + `<p>Damit gilt:</p>` + form(`${BE}${mal}${BM} = ${zehn(d.M * 1e-7)}${E_}T² = ${komma(d.p, 2)}${uT2}`, 1)]]
    : [
    ['Was die beiden Versuche ergaben', form(`${br(BE, BM)} = ${komma(d.v, 2)}`) + form(`${BE}${mal}${BM} = ${komma(d.p, 2)}${uT2}`)],
    [`Beides malnehmen, ${BM} kürzt sich`, form(`${BE}² = ${komma(d.v, 2)}${mal}${komma(d.p, 2)}${uT2} = ${komma(d.q, 1)}${uT2}`)],
    ['Wurzel ziehen', form(`${BE} = ${komma(d.B, 2)}${uT}`, 1) + form(`${BM} = ${br(komma(d.B, 2) + uT, komma(d.v, 2))} = ${komma(d.m, 3)}${uT}`)]];
  const klein = { ab: `φ ist der Winkel, um den sich die Nadel dreht, R ihr Abstand bis zur Mitte des Magneten. ${BE} ist der waagrechte Teil des Erdfelds, ${BM} das Feld des Magneten in 1${E_}m Abstand. Dass φ zu ${br('1', 'R³')} proportional ist, gilt nur für kleine Winkel und kurze Magnete genau.`,
    sch: `T ist die Dauer von Umkehr zu Umkehr, r der Abstand jedes Gewichts von der Mitte, ${mG}${E_}=${E_}${komma(MG, 4)}${E_}kg die Masse eines Gewichts. M ist das magnetische Moment, also die Stärke des Magneten. J ist das Trägheitsmoment: Es sagt, wie schwer der Magnet ohne Gewichte in Drehung zu bringen ist. 1${E_}N${E_}m = 1${E_}${br('kg' + E_ + 'm²', 's²')}, 1${E_}T = 1${E_}${br('V' + E_ + 's', 'm²')} = 1${E_}${br('N', 'A' + E_ + 'm')}.`,
    erg: `${BE} ist der waagrechte Teil des Erdfelds, ${BM} das Feld des Magneten in 1${E_}m Abstand. 1${E_}µT ist ein Millionstel Tesla. Gauß hat auch berücksichtigt, wie lang Magnet und Nadel sind. Darum liegt sein Wert etwas höher.` }[v];
  mitWeg(tafel('heft', `<h2>Rechnung zu${v === 'erg' ? 'm Ergebnis' : ' Versuch ' + (v === 'ab' ? 1 : 2)}</h2><div class="zw aus"><div>${v === 'erg' ? '' : `<div id="hg">${graph(...breit(220, v === 'ab' ? 200 : 180), v, 1, punkte(v), { dreieck: true })}</div>`}</div><div><ol class="schritte">${R.map(([t, h]) => `<li><b>${t}</b>${h}</li>`).join('')}</ol><small>${klein}</small><div class="reihe tun"><button id="bw" class="gold">Zurück</button></div></div></div>`), v);
  $('bw').onclick = () => v === 'erg' ? ergebnis() : deutung(v);
}
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>Das Haus:</b> 1833 bei der Göttinger Sternwarte gebaut, der Saal 32 Pariser Fuß lang und 15 breit, also 10,4${E_}m und 4,9${E_}m, und gut 3${E_}m hoch. „Ohne Ausnahme“ war alles, wozu man sonst Eisen nimmt, aus Kupfer: Schlösser, Türangeln, Fensterbeschläge, Nägel. Maße und Kupfer beschreibt Gauß 1834 selbst.</li>
<li><b>Die Anordnung:</b> Fernrohr im Süden, Magnet am Seidenfaden, Strich an der Nordwand, Fenster und Vorbau beschreibt und zeichnet der Physiker Wilhelm Weber 1837. Die Magnetnadel zeigte damals 18½° westlich von Norden, darum steht alles schräg im Raum.</li>
<li><b>Die Zahlen:</b> Am 17., 20. und 21. Juli 1834 maß Gauß hier den waagrechten Teil des Erdfelds: im Mittel 17,7${E_}µT in heutiger Einheit. Die weißen Ringe im Graphen sind seine Werte vom Juni 1832. Damals stand das Haus noch nicht.</li></ul>
<p><b>Angenommen</b> sind Farben, Möbel, die Form der Böcke, der Blick aus den Fenstern und wo die beiden Männer stehen. Die Stäbe sind so groß wie die von 1832, etwa 30${E_}cm. Im Haus selbst hingen 1834 schon doppelt so lange, 61${E_}cm. Der Magnet schwingt hier weiter aus als bei Gauß, damit man es sieht, und die Zeit läuft schneller.</p>
<p><b>Und das Haus im Wald?</b> Dorthin kam es erst später: 1902 wurde es auf den bewaldeten Göttinger Hainberg versetzt. Zu Gauß’ Zeit stand es im Garten der Sternwarte.</p>
<small>Quellen: C. F. Gauß, Intensitas vis magneticae terrestris (1833) und Göttingische gelehrte Anzeigen vom 9. August 1834, beides in Werke, Band 5; W. Weber in: Resultate aus den Beobachtungen des magnetischen Vereins im Jahre 1836 (1837). Raum, Geräte, Texte und Geräusche sind selbst gemacht.</small>`;

// ---------- Anschlüsse ----------
$('art').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v === 'erg') { if (!auto) ergebnis(); } else if (v) wechsle(v); };
$('regler').oninput = e => stelle(art === 'ab' ? +e.target.value : +e.target.value / 100); $('los').onclick = los;
addEventListener('keydown', e => { if (e.code === 'Escape') { if (MUSEUM && $('karte').hidden && $('heft').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) anhalten(); else zu(); } });
$('frage').onclick = frage; $('buch').onclick = () => heft(); $('auto').onclick = () => automatisch(); $('halt').onclick = anhalten;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel('karte', BELEG); };
const beginn = () => { z = 'bereit'; klasse(); schieb(); };
$('go').onclick = () => { ruhe(); ton.start(); $('intro').hidden = true; beginn(); schau(); wach = 8; };
document.addEventListener('visibilitychange', () => { if (document.hidden && auto) anhalten(); wach = 3; });

// ---------- Im Museum: siehe physik/werkstatt-galilei, derselbe Baustein ----------
let laut = true;
if (MUSEUM) addEventListener('message', e => {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') { beginn(); satz(''); ruhe(1100); setTimeout(() => { if (!offeneTafel() && !auto && !lauf) plan(); }, 700); } schau(); wach = 8; focus(); }
  if (m.versuch === 'aus') { if (auto) anhalten(); else if (lauf) abbruch(); if (ton.an) { laut = false; ton.schalte(false); } }
});

// ---------- Start ----------
const bilder = Object.fromEntries(await Promise.all(Object.entries(BILD).filter(([, b]) => b).map(async ([n, b]) => [n, { ...b, img: await lade(b.datei) }]))
  .catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; }));
S = new Szene(cv, bilder); cv.addEventListener('webglcontextrestored', () => { S.umgebung(); wach = 3; }); S.versuch(art); S.setzeMagnet(R); S.setzeGewichte(r); nadel.p = soll(); zeigeWahl(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht
$('go').disabled = false; $('go').textContent = 'Versuch 1 beginnen'; platz(); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
