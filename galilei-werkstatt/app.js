// Ablauf: Start wählen, loslassen, Wasser stoppen, wiegen, vergleichen. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORT, LEER, V } from './szene.js';
import { Ton } from './ton.js';
import { RUND, NAH, GERAET } from './daten/felder.js';
const ORDNER = 'galilei-werkstatt/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, sin, cos } = Math;
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, TEIL = { 3: br(1, 4), 6: br(1, 2), 8: br(2, 3), 9: br(3, 4), 12: 'ganz' }, NAME = { 3: 'Ein Viertel des Weges', 6: 'Halber Weg', 8: 'Zwei Drittel des Weges', 9: 'Drei Viertel des Weges', 12: 'Ganzer Weg' };
const SAG = { 3: 'ein Viertel des Weges', 6: 'der halbe Weg', 8: 'zwei Drittel des Weges', 9: 'drei Viertel des Weges', 12: 'der ganze Weg' };
const komma = (x, n = 1) => String(+x.toFixed(n)).replace('.', ','), el = e => e === 1 ? '1 Elle' : komma(e) + ' Ellen', FARBE = { 1: '#ffc52e', 1.5: '#7fdcff', 2: '#ff9a7a' };
const ton = new Ton(); let S, z = 'intro', ellen = 12, hub = 1, buch = [], wach = 9, plan = [], uhr = 0, lauf = null, satzT = 0, zahl = null, zuBall = false;
const q = { nr: 0, stufe: 'neu', wahl: null };
const uhrw = { r: 0, s: 0, k: 1 }, nun = () => uhrw.s + (performance.now() - uhrw.r) * uhrw.k, tempo = k => { uhrw.s = nun(); uhrw.r = performance.now(); uhrw.k = k; };      // geht beim automatischen Messen dreimal so schnell
let auto = null;                                                    // automatische Messreihe: { liste, i }
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) { document.body.classList.add('museum'); $('intro').hidden = true; }      // liegt im Museum über dem Raum „Galileis Werkstatt“, siehe unten

// ---------- Bilder ----------
const lade = n => new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja(i)); i.onerror = () => nein(new Error(n)); i.src = window.BILDER?.[n] || ORDNER + n; });
const geraete = {}; const geraet = h => geraete[h] ||= lade(GERAET[h].datei).then(img => ({ img, feld: GERAET[h].feld }), e => { delete geraete[h]; throw e; });
let steht = 1;                                                      // Neigung, die im Raum zu sehen ist
let dran = 0; const danach = (ms, f) => { const n = ++dran, tu = () => { if (n !== dran) return; if (z !== 'bereit' || auto || !$('karte').hidden || !$('heft').hidden) setTimeout(tu, 300); else f(); }; setTimeout(tu, ms); };      // Frage oder Urteil wartet, bis Kugel und Tafeln Ruhe geben

// ---------- Bedienteile ----------
$('teile').innerHTML = Object.entries(TEIL).map(([e, t]) => `<button data-e="${e}" aria-label="${NAME[e]}">${t}</button>`).join('');
$('mass').firstElementChild.innerHTML = Array.from({ length: 12 }, (_, i) => `<path d="M${i * 240 / 11} ${(i + 1) % 3 ? 14 : 11}V20"/>`).join('');
function zeigeWahl() { $('regler').value = ellen; $('ellen').textContent = el(ellen); for (const b of $('teile').children) b.setAttribute('aria-pressed', +b.dataset.e === ellen); for (const b of $('hub').querySelectorAll('button')) b.setAttribute('aria-pressed', +b.dataset.h === hub); }
function satz(t, d = 3.2) { $('satz').textContent = t; $('satz').classList.toggle('da', !!t); satzT = d; }
function klasse() { const c = document.body.classList; c.toggle('idle', z === 'intro'); c.toggle('lauf', z === 'lauf' || z === 'wiegen'); c.toggle('auto', !!auto); $('live').hidden = !auto; c.toggle('tafelauf', !$('karte').hidden || !$('heft').hidden); platz(); wach = 3; }
let frei = null;
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(52, h * .12), f = { x: 0, y: o, w, h: h - o };
  const t = [$('karte'), $('heft')].find(x => !x.hidden) || (auto ? $('live') : z === 'intro' ? $('in') : z === 'lauf' ? $('stopp') : z === 'wiegen' ? null : $('unten'));
  if (t) { const r = t.getBoundingClientRect(); if (r.width > w * .72 || (z !== 'intro' && t.id !== 'karte' && t.id !== 'heft' && t.id !== 'live' && h > 520)) f.h = max(120, r.top - o); else if (z !== 'intro') f.w = max(180, r.left); else f.h = max(150, r.top - o); }
  frei = f; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); wach = 3;
}
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; ziel(); });

// ---------- Blick ----------
let blickAuf = 'raum';
function ziel(sofort) {
  if (!S) return; if (blickAuf === 'raum') S.richte(-3, -14, 24.5, sofort);
  if (blickAuf === 'kugel') { const s = S.ks, d = S.auf3(S.kugel.position).d; S.blick(S.P(max(.02, s - .06 - .022 * d), 0, -.05), 0.34 + .024 * d, sofort, 1.5); }
  if (blickAuf === 'tisch') S.blick(z === 'wiegen' ? ORT.waageHoch : ORT.waage, .47, sofort);
}
const schau = (w, sofort) => { blickAuf = w; S.heim = true; ziel(sofort); wach = 3; };

// ---------- Versuch ----------
function stelle(e, h, blick = true) {
  if (z === 'lauf' || z === 'wiegen' || auto) return; const neuH = h !== hub; ellen = e; hub = h; zeigeWahl(); zahl = null;
  if (neuH) { leereReihe(); geraet(h).then(g => { if (hub === h) { steht = h; S.neigung(h, g); S.setzeKugel(ellen); ziel(); wach = 3; } }, () => { if (hub !== h) return; hub = steht; zeigeWahl(); satz('Diese Neigung wurde nicht geladen. Prüfe die Verbindung.', 6); wach = 3; }); }
  S.setzeRiegel(e); S.offen = false; S.setzeKugel(e); if (blick) schau('kugel');
}
function leereReihe() { for (const r of S.reihe) S.vorn.remove(r.m); S.reihe = []; schilder(); }
function los() {
  if (z !== 'bereit') return; if (steht !== hub) { satz('Die Rinne wird noch umgestellt.', 2); wach = 3; return; } ton.start(); satz(''); zahl = null; S.setzeKugel(ellen); S.setzeRiegel(ellen); S.offen = false;
  const nah = blickAuf === 'kugel' && abs(S.sicht.a - S.ziel.a) < 1.5 && abs(S.dreh.a) < 4 && S.dreh.z < 1.3; schau(auto ? 'raum' : 'kugel'); z = 'lauf'; $('stopp').hidden = false; $('stopp').disabled = true; $('stopp').textContent = 'Achtung …'; klasse(); S.neuesGlas();
  lauf = { t0: 0, dauer: P.zeit(ellen, hub), a: P.beschl(hub), stop: 0, an: 0, warte: nah || auto ? .45 : 1.25 };
}
function starte() { lauf.t0 = nun(); S.offen = true; S.laeuft = true; ton.klapp(); $('stopp').disabled = false; $('stopp').textContent = 'Wasser stopp!'; if (auto) { $('stopp').disabled = true; lauf.gz = lauf.dauer + (Math.random() + Math.random() + Math.random() - 1.5) * .045; } }      // auch von selbst wird nicht auf die Hundertstelsekunde genau gestoppt
function stopp(jetzt = nun()) {
  if (!lauf || !lauf.t0 || lauf.stop) return; lauf.stop = min((jetzt - lauf.t0) / 1000, lauf.dauer + 1.5); S.laeuft = false; $('stopp').disabled = true; $('stopp').textContent = 'Gestoppt'; S.fuelle(S.gl, lauf.stop * P.FLUSS);
}
function frame_lauf(jetzt, dt) {
  if (!lauf.t0) { lauf.warte -= dt; if (lauf.warte <= 0) starte(); else return; }
  const t = (jetzt - lauf.t0) / 1000, s = min(1, (t / lauf.dauer) ** 2), v = s < 1 ? lauf.a * t : 0; if (!lauf.an) S.setzeKugel(ellen * (1 - s));
  if (auto && !lauf.stop && t >= lauf.gz) stopp(lauf.t0 + lauf.gz * 1000);
  if (s >= 1 && !lauf.an) { lauf.an = t; ton.schlag(lauf.a * lauf.dauer); }
  if (!lauf.stop) { if (t > lauf.dauer + 1.5) stopp(lauf.t0 + (lauf.dauer + 1.5) * 1000); else S.fuelle(S.gl, t * P.FLUSS); }
  const nah = max(0, 1 - S.auf3(S.kugel.position).d / 9); ton.setze(v, nah, !lauf.stop, S.gl.userData.g); ziel();
  if (lauf.stop && lauf.an && t > max(lauf.an, lauf.stop) + .45) { ton.setze(0, 0, false, 0); if (lauf.stop < lauf.dauer - .3) { S.vorn.remove(S.gl); S.gl = null; ende(); satz('Zu früh gestoppt. Noch einmal!', 5); } else wiege(); }
}
function ende() { z = 'bereit'; ziel(); lauf = null; $('stopp').hidden = true; S.offen = false; S.setzeKugel(ellen); klasse(); }
// ---------- Automatisch messen: fünf Wege nacheinander, in dreifacher Geschwindigkeit ----------
async function automatisch(h = hub) { if (z !== 'bereit' || auto) return; ton.start(); zu(); if (h !== hub) stelle(12, h, false); const a = auto = { liste: [12, 9, 8, 6, 3], i: -1 }; satz(''); leereReihe(); klasse(); schau('raum'); live(); try { await geraet(h); } catch { if (auto === a) autoEnde(); return; } if (auto === a) { tempo(3); naechste(); } }
function naechste() { auto.i++; const e = auto.liste[auto.i]; if (e === undefined) { autoEnde(); mm = 1; setTimeout(() => z === 'bereit' && !auto && $('karte').hidden && $('heft').hidden && heft(), 500); return; } ellen = e; zeigeWahl(); los(); }
function autoEnde() { auto = null; tempo(1); klasse(); schau('raum'); }
function anhalten() { if (!auto) return; if (z === 'wiegen') { plan = []; S.last = LEER; while (S.klotz.children.length) S.klotz.remove(S.klotz.children[0]); if (S.gl) S.vorn.remove(S.gl); S.gl = null; zahl = null; ende(); } else abbruch(); autoEnde(); }
function live() { $('lg').innerHTML = graph(334, 206, 1, [hub], buch[buch.length - 1]); }
const welt = o => { S.vorn.updateMatrixWorld(); return o.getWorldPosition(V(0, 0, 0)); };
function wiege() {
  const g = lauf.stop * P.FLUSS, m = S.gl, st = P.gewichte(g), e = ellen, h = hub; lauf = null; z = 'wiegen'; $('stopp').hidden = true; klasse(); schau(auto ? 'raum' : 'tisch'); uhr = 0; plan = [];
  const von = m.position.clone(), tu = (t, f) => plan.push([t, f]); m.userData.weg = null; S.fokusZiel = ORT.waage;
  tu(.30, () => { m.userData.weg = { von, nach: () => welt(S.schalen[0]).add(V(0, 0, .0014)), t: 0, d: .85, hoch: .10, fest: 1 }; });
  tu(1.18, () => { ton.glas(); S.last = g; }); let t = 1.75; st.forEach((w, i) => { tu(t, () => { S.gewicht(i, w); S.last -= w; ton.kling(w); S.kippV -= .25; }); t += .24; });
  tu(t + .35, () => { S.last = 0; }); tu(t + .5, () => { const r = round(g); buch.push({ e, h, g: r }); zahl = r; if (auto) live(); else satz(NAME[e] || 'Weg: ' + el(e), 5); ton.ping(880, .5, .10); });
  tu(t + 1.45, () => { const alt = S.reihe.findIndex(r => r.e === e); if (alt >= 0) { S.vorn.remove(S.reihe[alt].m); S.reihe.splice(alt, 1); } if (S.reihe.length > 6) S.vorn.remove(S.reihe.shift().m); const r = { e, m, g: round(g) }; S.reihe.push(r); S.reihe.sort((a, b) => a.e - b.e); m.userData.weg = null; S.gl = null; S.last = LEER; while (S.klotz.children.length) S.klotz.remove(S.klotz.children[0]); schilder(); });
  tu(t + 2.0, () => { ende(); zahl = null; if (auto) naechste(); else pruefeFrage(e, h, round(g)); });
}
function schilder() { for (const s of $('schilder').querySelectorAll('.r')) s.remove(); for (const r of S.reihe) { const d = document.createElement('div'); d.className = 'sch r'; d.innerHTML = `<b>${r.g}\u00a0g</b>${TEIL[r.e] || el(r.e)}`; r.s = d; $('schilder').append(d); } }
const dz = document.createElement('div'), dk = document.createElement('div'); dz.className = 'sch zahl'; dk.className = 'sch kugel'; dz.hidden = dk.hidden = true; $('schilder').append(dz, dk);
const setz = (d, p, my = 0) => { d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
function beschrifte() {
  const n = S.reihe.length, oben = z === 'intro' ? 0 : frei.y + frei.h; let ok = n > 0 && z !== 'intro' && z !== 'lauf'; if (n > 0) { const a = S.bild(ORT.schild(0, 5)), b = S.bild(ORT.schild(1, 5)); if (abs(b.x - a.x) < 42) ok = false; }
  S.reihe.forEach((r, i) => { const p = S.bild(ORT.schild(i, n)); r.s.hidden = !ok || p.y > oben - 20; if (!r.s.hidden) setz(r.s, p); });
  dz.hidden = zahl === null; if (!dz.hidden) { dz.textContent = zahl + '\u00a0g'; setz(dz, S.bild(ORT.zahl), -100); }
  const p = S.bild(S.kugel.position); dk.hidden = !((z === 'bereit' || auto && z === 'lauf') && blickAuf === 'raum' && p.da && p.y < oben - 24); if (!dk.hidden) setz(dk, p);
}

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) {
  requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (z === 'lauf' || z === 'wiegen') wach = 2; wach -= dt; if (wach < 0 || !S?.P) return;
  const n = uhrw.k > 1 ? 3 : 1, bis = nun(), von = bis - dt * 1000 * uhrw.k; for (let i = 1; i <= n; i++) bewege(von + (bis - von) * i / n, dt * uhrw.k / n); S.male(); beschrifte();
}
function bewege(jetzt, dt) {
  if (z === 'lauf') frame_lauf(jetzt, dt);
  if (z === 'wiegen') { uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); }
  const m = S.gl, w = m?.userData.weg; if (w) { w.t = min(1, w.t + dt / w.d); const k = w.t * w.t * (3 - 2 * w.t); m.position.lerpVectors(w.von, w.nach(), k); m.position.y += w.hoch * 4 * k * (1 - k) * (w.t < 1 ? 1 : 0); }
  S.reihe.forEach((r, i) => { const p = ORT.platz(i, S.reihe.length); r.m.position.lerp(p, 1 - Math.exp(-dt * 9)); });
  if (S.heim) { const k = Math.exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - Math.exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k;
  S.fokus = blickAuf === 'tisch' || auto && z === 'wiegen' ? ORT.waage : null; const glasDa = z === 'lauf'; const D = round(min(170, frei.w * .42, innerHeight * .36)); S.lupe = glasDa ? { x: innerWidth > 700 ? 32 : 14, y: round(frei.y + 8), d: D } : null;
  const L = $('lupe'); if (L.hidden === glasDa) L.hidden = !glasDa; if (glasDa) { L.style.left = S.lupe.x - 4 + 'px'; L.style.top = S.lupe.y - 4 + 'px'; L.style.width = L.style.height = D + 8 + 'px'; }
  S.schritt(dt, z === 'lauf' && lauf?.t0 ? 9 : 3.4); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Umschauen mit Fingern oder Maus ----------
const ptr = new Map(); let pz = 0; const cv = $('gl');
const gpp = () => 2 * min(60, S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; if (z === 'wiegen') uhr += .5; });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; if (ptr.size === 1) { const g = min(.35, gpp()); S.dreh.a -= (n[0] - p[0]) * g; S.dreh.b = max(-80 - S.sicht.b, min(80 - S.sicht.b, S.dreh.b + (n[1] - p[1]) * g)); S.heim = false; } ptr.set(e.pointerId, n); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.4, min(6, S.dreh.z * d / pz)); S.heim = false; } pz = d; } wach = 3; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.4, min(6, S.dreh.z * Math.exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Tafeln ----------
let seit = 0, tippOrt = [0, 0];                                      // Der zweite Tipp eines Doppeltipps gilt nicht dem, was gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(id, html) { for (const t of ['karte', 'heft']) if (t !== id) $(t).hidden = true; const k = $(id); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); k.querySelector('.zu').onclick = zu; klasse(); return k; }
function zu() { $('karte').hidden = $('heft').hidden = true; seit = performance.now(); klasse(); if (S) ziel(); }
const mittel = (e, h) => { const m = buch.filter(x => x.e === e && x.h === h); return m.length ? m.reduce((a, x) => a + x.g, 0) / m.length : null; }, letzte = (e, h) => buch.filter(x => x.e === e && x.h === h).pop()?.g;
const FRAGEN = [
  { vor: [12, 1], f: g => `Auf dem ganzen Weg sind ${g}\u00a0g Wasser gelaufen. Wie viel Wasser läuft auf dem halben Weg?`, w: ['rund 25 g', 'rund 50 g', 'rund 71 g'], r: 2, mess: () => [6, 1],
    gut: g => `Gemessen: ${g}\u00a0g. Die Kugel ist am Anfang noch langsam. Für den halben Weg braucht sie deshalb viel mehr als die halbe Zeit.` },
  { vor: [12, 1], f: () => 'Wie lang muss der Weg sein, damit nur halb so viel Wasser läuft, also rund 50 g?', w: ['9 Ellen', '6 Ellen', '3 Ellen'], r: 2, mess: i => [[9, 1], [6, 1], [3, 1]][i],
    gut: g => `Gemessen: ${g}\u00a0g. In der halben Zeit schafft die Kugel nur ein Viertel des Weges.`, schlecht: g => `Gemessen: ${g}\u00a0g. Das ist noch zu viel. Wähle eine andere Stelle.` },
  { vor: [12, 2], f: g => `Jetzt liegt die Rinne steiler. Auf dem ganzen Weg sind ${g}\u00a0g gelaufen. Wie viel läuft auf einem Viertel des Weges?`, w: ['rund 18 g', 'rund 35 g', 'rund 50 g'], r: 1, mess: () => [3, 2],
    gut: g => `Gemessen: ${g}\u00a0g, wieder die halbe Zeit für ein Viertel des Weges. Das gilt bei jeder Neigung.` },
  { f: () => 'Doppelt so viel Zeit bedeutet für die rollende Kugel:', w: ['doppelter Weg', 'dreifacher Weg', 'vierfacher Weg'], r: 2,
    gut: () => `Die Wege wachsen wie die Quadrate der Zeiten. Das schreibt Galilei 1638 in seinem Buch, nach gut hundert Messungen. Heute schreiben wir: s = ${br(1, 2)} · a · t²`, schlecht: () => 'Vergleiche den ganzen Weg mit einem Viertel des Weges. Wie viel Wasser läuft jeweils?' },
];
function frage() {
  dran++; const F = FRAGEN[q.nr]; if (!F) { q.nr = 0; q.stufe = 'neu'; return frage(); }
  if (F.vor && mittel(...F.vor) === null) { const [e, h] = F.vor, k = tafel('karte', `<p class="f">Miss zuerst den ganzen Weg bei ${h === 1 ? '1 Elle' : h + ' Ellen'} Anhebung.</p><div class="wahl"><button class="gold">Einstellen</button></div>`); k.querySelector('.gold').onclick = () => { zu(); q.stufe = 'vor'; stelle(e, h); }; return; }
  q.stufe = 'wahl'; const k = tafel('karte', `<p class="f">${F.f(F.vor ? letzte(...F.vor) : 0)}</p><div class="wahl">${F.w.map((t, i) => `<button data-i="${i}">${t}</button>`).join('')}</div>`);
  for (const b of k.querySelectorAll('[data-i]')) b.onclick = () => { q.wahl = +b.dataset.i; if (!F.mess) return urteil(q.wahl === F.r); q.stufe = 'mess'; const [e, h] = q.soll = F.mess(q.wahl); zu(); stelle(e, h); satz('Miss nach!', 3); };
}
function urteil(gut, g) {
  const F = FRAGEN[q.nr], kopf = F.schlecht ? (gut ? 'Richtig!' : 'Noch nicht.') : q.wahl === F.r ? 'Gut geschätzt!' : `Deine Schätzung war: ${F.w[q.wahl]}.`, letzteF = q.nr === FRAGEN.length - 1;
  const k = tafel('karte', `<h2>${kopf}</h2><p>${gut || !F.schlecht ? F.gut(g) : F.schlecht(g)}</p><div class="wahl"><button class="gold">${!gut && F.schlecht ? 'Noch einmal' : letzteF ? 'Im Graphen ansehen' : 'Nächste Frage'}</button></div>`);
  k.querySelector('.gold').onclick = () => { if (!gut && F.schlecht) return frage(); q.nr++; q.stufe = 'neu'; if (letzteF) { q.nr = 0; mm = 1; heft(); } else frage(); };
}
function pruefeFrage(e, h, g) {
  if (q.stufe === 'vor') { q.stufe = 'neu'; danach(900, frage); return; } if (q.stufe !== 'mess' || q.soll[0] !== e || q.soll[1] !== h) return; const s = P.wasser(e, h);
  if (abs(g - s) > 8) { satz('Knapp daneben gestoppt. Miss noch einmal!', 6); return; } q.stufe = 'neu'; const F = FRAGEN[q.nr]; danach(900, () => urteil(!F.schlecht || q.wahl === F.r, g));
}
// Messbuch: Aus dem Wasser wird die Zeit (FLUSS), aus Ellen werden Meter. s über t² ist eine Gerade durch den Ursprung (Norbert, 26.12.2026: „dass man gleich sieht, aha, … das ist ein direkt proportionaler Zusammenhang“).
let mm = 1;                                                         // 0 = s über t, 1 = s über t²; dazwischen wandern die Punkte
const inS = g => g / P.FLUSS, inM = e => e * P.ELLE, E_ = '\u00a0', MS2 = br('m', 's²');
const stufen = h => new Set(buch.filter(m => m.h === h).map(m => m.e)).size;
const steigung = h => { const m = buch.filter(x => x.h === h); return m.reduce((a, x) => a + inM(x.e) * inS(x.g) ** 2, 0) / m.reduce((a, x) => a + inS(x.g) ** 4, 0); };      // beste Gerade durch den Ursprung: s = k · t²
function graph(w, h, m, hs, neu) {
  const tm = max(5.4, ...buch.filter(x => hs.includes(x.h)).map(x => inS(x.g) * 1.04)), sm = 7.5, l = 30, r = w - 8, u = h - 40, o = 18, X = t => l + (r - l) * ((1 - m) * t / tm + m * (t / tm) ** 2), Y = s => u - (u - o) * s / sm;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${m > .5 ? 'Weg s über dem Quadrat der Zeit t' : 'Weg s über der Zeit t'}"><g stroke="#2b3c78">`;
  for (const y of [2, 4, 6]) s += `<path d="M${l} ${Y(y)}H${r}"/>`; s += `</g><path d="M${l} ${o - 6}V${u}H${r}" fill="none" stroke="#c9d5f7" stroke-width="1.5"/>`; for (const y of [0, 2, 4, 6]) s += `<text x="${l - 7}" y="${Y(y) + 5}" text-anchor="end">${y}</text>`;
  const d = abs(2 * m - 1), q = m > .5, st = q ? (tm > 5.6 ? 10 : 5) : 1; for (let i = 1; i * st <= (q ? tm * tm : tm); i++) { const x = X(q ? Math.sqrt(i * st) : i * st); if (x > r - 6) break; s += `<g opacity="${d.toFixed(2)}"><path d="M${x.toFixed(1)} ${u}v4" stroke="#c9d5f7"/><text x="${x.toFixed(1)}" y="${u + 17}" text-anchor="middle">${i * st}</text></g>`; }
  s += `<text x="${r}" y="${h - 3}" text-anchor="end" class="ax">${q ? 't² in s²' : 't in s'}</text><text x="${l + 6}" y="${o - 4}" class="ax">s in m</text>`;
  for (const a of hs) if (stufen(a) > 1) { const k = steigung(a), T = min(tm, Math.sqrt(7.2 / k)); let p = ''; for (let i = 0; i <= 40; i++) { const t = T * i / 40; p += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(k * t * t).toFixed(1); } s += `<path d="${p}" fill="none" stroke="${FARBE[a]}" stroke-width="2.4"/>`; }
  for (const x of buch) if (hs.includes(x.h)) s += `<circle cx="${X(inS(x.g)).toFixed(1)}" cy="${Y(inM(x.e)).toFixed(1)}" r="5" fill="${FARBE[x.h]}" stroke="#0d1a3a" stroke-width="1.5"/>`;
  if (neu) s += `<circle cx="${X(inS(neu.g)).toFixed(1)}" cy="${Y(inM(neu.e)).toFixed(1)}" r="9.5" fill="none" stroke="#fff" stroke-width="2"/>`;
  return s + '</svg>';
}
let wandert = 0;
function wechsle(ziel_) { cancelAnimationFrame(wandert); const von = mm, t0 = performance.now(), hs = [1, 1.5, 2].filter(h => stufen(h)); const tu = () => { const k = min(1, (performance.now() - t0) / 900), e = k * k * (3 - 2 * k); mm = von + (ziel_ - von) * e; const g = $('hg'); if (!g || $('heft').hidden) { mm = ziel_; return; } g.innerHTML = graph(334, 196, mm, hs); if (k < 1) wandert = requestAnimationFrame(tu); }; tu(); }
function heft() {
  const hs = [1, 1.5, 2].filter(h => stufen(h)), offen = [hub, 1, 1.5, 2].find(h => stufen(h) < 4) || hub, knopf = `<div class="reihe tun"><button id="ba" class="gold">Automatisch messen${buch.length ? `<br><span>${el(offen)} angehoben</span>` : ''}</button>${buch.length ? '<button id="bl">Neu beginnen</button>' : ''}</div>`; mm = round(mm);
  if (!buch.length) { tafel('heft', '<h2>Messbuch</h2><p>Hier stehen deine Messungen. Lass die Kugel rollen oder miss automatisch.</p>' + knopf); $('ba').onclick = () => automatisch(offen); return; }
  const h0 = stufen(hub) ? hub : buch[buch.length - 1].h, viel = hs.some(h => stufen(h) > 2), es = [...new Set(buch.filter(m => m.h === h0).map(m => m.e))].sort((a, b) => b - a);
  const sagt = () => mm > .5 ? viel ? `Eine Gerade durch den Ursprung: <b>s ist direkt proportional zu t².</b>` : 'Miss noch mehr verschiedene Wege. Wie liegen die Punkte?' : viel ? 'Die Kurve wird immer steiler: Die Kugel wird immer schneller.' : 'Miss noch mehr verschiedene Wege. Wie liegen die Punkte?';
  tafel('heft', `<div class="zw"><div><div class="reihe um" role="group" aria-label="Graph"><button data-m="0">s über t</button><button data-m="1">s über t²</button></div><div id="hg">${graph(334, 196, mm, hs)}</div><p id="hs"></p></div><div>`
    + (viel ? `<div class="leg"><b>s = ${br(1, 2)} · a · t²</b>${hs.filter(h => stufen(h) > 2).map(h => `<span><i class="p" style="background:${FARBE[h]}"></i>${el(h)}: a = ${(2 * steigung(h)).toFixed(2).replace('.', ',')}${E_}${MS2}</span>`).join('')}</div>` : '')
    + `<table><tr><th>s in m</th><th>Wasser in g</th><th>t in s</th><th>t² in s²</th><th>${br('s', 't²')} in ${MS2}</th></tr>${es.map(e => { const g = mittel(e, h0), t = inS(g); return `<tr><td>${inM(e).toFixed(2).replace('.', ',')}</td><td>${komma(g)}</td><td>${t.toFixed(2).replace('.', ',')}</td><td>${(t * t).toFixed(1).replace('.', ',')}</td><td>${(inM(e) / t / t).toFixed(2).replace('.', ',')}</td></tr>`; }).join('')}</table><small>${el(h0)} angehoben, in 1 s laufen ${komma(P.FLUSS)} g Wasser.</small>` + knopf + '</div></div>');
  const stand = () => { for (const b of $('heft').querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', +b.dataset.m === round(mm)); $('hs').innerHTML = sagt(); }; stand();
  for (const b of $('heft').querySelectorAll('[data-m]')) b.onclick = () => { const m = +b.dataset.m; if (m === round(mm)) return; wechsle(m); const alt_ = mm; mm = m; stand(); mm = alt_; };
  $('ba').onclick = () => automatisch(offen); $('bl').onclick = () => { dran++; buch = []; q.nr = 0; q.stufe = 'neu'; leereReihe(); zu(); stelle(12, 1); };
}
const BELEG = `<h2>Was ist belegt?</h2><ul><li><b>Belegt:</b> 1638 beschreibt Galilei in seinem Buch die Leiste (12 Ellen lang, eine halbe Elle hoch, drei Finger breit), die glatte Rinne mit Pergament, die harte Bronzekugel, den Eimer mit dem dünnen Röhrchen und die genaue Waage.</li><li><b>Wahrscheinlich:</b> Mit schiefen Ebenen arbeitete er schon in Padua. Im Oktober 1604 nennt er das Fallgesetz in einem Brief. Ob er die Wasseruhr damals schon benutzte, ist offen.</li><li><b>Angenommen:</b> der Raum, die Möbel, die Kugel mit 5 cm Durchmesser, die Böcke, das Hähnchen und die Form der Waage. Gramm gab es noch nicht.</li><li><b>Legende:</b> Die Kugeln vom Schiefen Turm kennt man nur aus der Erzählung seines Schülers Viviani.</li></ul>`;

// ---------- Anschlüsse ----------
$('teile').onclick = e => { const b = e.target.closest('button'); if (b) stelle(+b.dataset.e, hub); };
$('regler').oninput = e => stelle(+e.target.value, hub); $('hub').onclick = e => { const b = e.target.closest('button'); if (b) stelle(ellen, +b.dataset.h); };
$('los').onclick = los; $('stopp').addEventListener('pointerdown', e => { e.preventDefault(); stopp(); }); $('stopp').onclick = () => stopp();
addEventListener('keydown', e => { if (e.code === 'Space' && z === 'lauf' && !auto) { e.preventDefault(); stopp(); } if (e.code === 'Escape') { if (MUSEUM && $('karte').hidden && $('heft').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) anhalten(); else document.querySelector('.tafel:not([hidden]) .zu')?.click(); } });
$('frage').onclick = frage; $('buch').onclick = heft; $('auto').onclick = () => automatisch(); $('halt').onclick = anhalten;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel('karte', BELEG).querySelector('.zu').onclick = () => { zu(); if (z === 'intro') $('intro').hidden = false; platz(); }; };
$('go').onclick = () => { ton.start(); $('intro').hidden = true; z = 'bereit'; seit = performance.now(); klasse(); schau('raum'); satz('Stoppe das Wasser genau, wenn die Kugel unten anschlägt.', 6); wach = 8; };
const abbruch = () => { if (z !== 'lauf') return; S.laeuft = false; if (S.gl) S.vorn.remove(S.gl); S.gl = null; ton.setze(0, 0, false, 0); ende(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (auto) anhalten(); else abbruch(); } wach = 3; });

// ---------- Im Museum ----------
// Das Museum lädt die Seite mit #museum unsichtbar über seinen Raum und blendet sie ein, sobald man den Versuch beginnt. Raum und Seite zeigen dasselbe Rundbild vom selben Augpunkt, der Blick wird übergeben: Man bleibt, wo man ist.
let laut = true;
function imMuseum(e) {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { seit = performance.now(); if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') { z = 'bereit'; klasse(); satz('Stoppe das Wasser genau, wenn die Kugel unten anschlägt.', 6); } schau('raum'); wach = 8; focus(); }
  if (m.versuch === 'aus') { dran++; if (auto) anhalten(); else abbruch(); if (ton.an) { laut = false; ton.schalte(false); } }
}
if (MUSEUM) addEventListener('message', imMuseum);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht, schon beim Laden
const [rund, nah, g1] = await Promise.all([lade(RUND.datei), NAH ? lade(NAH.datei) : null, geraet(1)]).catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; });
S = new Szene(cv, { rund: { img: rund }, nah: nah && { img: nah, feld: NAH.feld } }); cv.addEventListener('webglcontextrestored', () => { S.spiegel(); wach = 3; }); S.neigung(1, g1, true); S.setzeKugel(12); S.setzeRiegel(12); zeigeWahl(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
$('go').disabled = false; $('go').textContent = 'Experimentieren'; platz(); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*'); setTimeout(() => { for (const h of [2, 1.5]) geraet(h).catch(() => 0); }, 1200);
