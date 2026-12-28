// Ablauf: in den Tropfen schauen, selbst heizen, dem Dampf in den Turm folgen, Tanks füllen, lange Ketten zerbrechen, danach frei. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { auftritt } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, exp } = Math, NB = '\u00a0', ton = new Ton(), wort = t => `${P.zahl(t)}${NB}Grad`, kurz = t => `${P.zahl(t)}${NB}°C`;
let S, stufe = 0, uhr = 0, seit = 0, bereit = true, offen = false, blick = null, frei = null, geschafft = {}, letzt = null, runde = 0;
const E = { probe: 20, ofen: P.HEISS, crack: false, brueche: 0 }, F = { x: 0, y: 0, w: 1, h: 1 };
// Zustand des Bildes, jede Größe läuft weich auf ihr Ziel zu
const z = { l1: 0, l2: 0, l3: 0, ordne: 0, heiz: 0, turm: 0, warm: 0, offen: 0, hahn: 0, ring: 0, crack: 0, mehr: 0, koks: 0, b1: 0, b2: 0, weg: 0, neu: 1, probe: 20, ofen: P.HEISS, tanks: [0, 0, 0, 0, 0] };
const DAUER = { l1: 1.2, l2: 1.2, l3: 1.2, ordne: 2.2, heiz: 1.2, turm: 1, warm: 1.6, offen: 2.2, hahn: 1, ring: .8, crack: 1.4, mehr: 4, koks: 4 };
const HEIZ = { heiz: 1, turm: 1 }, LAUF = { ...HEIZ, offen: 1, hahn: 1 };
const STUFEN = [
  { id: 'start', an: LAUF, satz: 'Links kommt Rohöl an, schwarz und zäh. Rechts fließen Benzin, Kerosin und Diesel heraus. Was geschieht dazwischen?', knopf: 'In einen Tropfen schauen', sicht: 'ganz' },
  { id: 'tropfen', an: { l1: 1 }, satz: 'Rohöl ist ein Gemisch aus kurzen und langen Ketten. Eine 8er-Kette hat 8 Kohlenstoff-Atome, rundum sitzt Wasserstoff.', knopf: 'Wie trennt man sie?', sicht: 'l1', warte: 2.5 },
  { id: 'haften', an: { l1: 1, ordne: 1 }, satz: 'Ketten haften aneinander, lange an mehr Stellen als kurze. Heize! Welche lassen los?', knopf: 'So trennt man das ganze Öl', sicht: 'l1', regler: 'probe' },
  { id: 'ofen', an: HEIZ, satz: `Im Ofen strömt das Öl durch heiße Rohre. Heize es auf ${wort(P.HEISS)}!`, knopf: 'Dem Dampf folgen', sicht: 'ofen', regler: 'ofen' },
  { id: 'turm', an: { ...HEIZ, warm: 1 }, satz: 'Nach oben wird der Turm kühler. Jede Kette steigt, bis es ihr zu kühl wird. Auf diesem Boden wird sie flüssig.', knopf: 'Einen Boden ansehen', sicht: 'turm', warte: 5 },
  { id: 'boden', an: { ...HEIZ, warm: 1, l2: 1 }, satz: `Der Dampf blubbert durch die Flüssigkeit. Bei ${wort(260)} werden 16er-Ketten flüssig und bleiben. Kürzere steigen weiter.`, knopf: 'Hähne öffnen', sicht: 'l2', warte: 6 },
  { id: 'ernte', an: LAUF, satz: `Das steckt in 100${NB}Litern Nordseeöl. Ein Drittel ist schwer und zäh. Damit fährt kein Auto.`, knopf: 'Braucht das jemand?', sicht: 'tanks', warte: 5 },
  { id: 'viel', an: { ...LAUF, ring: 1 }, satz: `Kaum. Vom Ölverkauf in Deutschland sind nur rund 3${NB}Prozent schweres Heizöl (weißer Ring).`, knopf: 'Was tun mit dem Rest?', sicht: 'tanks' },
  { id: 'crack', an: { ...LAUF, l3: 1, crack: 1 }, satz: `Lange Ketten kann man zerbrechen! Bei gut ${wort(500)} zappeln sie wild, und heiße Körnchen zerren an ihnen.`, knopf: 'Kette zerbrechen', sicht: 'l3', brechen: 1 },
  { id: 'mehr', an: { ...LAUF, crack: 1, mehr: 1 }, satz: `Das Schwere schrumpft, dafür gibt es mehr Benzin und Diesel: 75 statt 56${NB}Liter. Das nennt man Cracken.`, knopf: 'Selbst ausprobieren', sicht: 'tanks', warte: 5 },
  { id: 'frei', an: LAUF, satz: '', sicht: 'alles', regler: 'ofen', frei: 1 }];
const N = Object.fromEntries(STUFEN.map((s, i) => [s.id, i])), st = () => STUFEN[stufe], ist = id => st().id === id;
let satzJetzt = null; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const fertig = i => i === N.haften ? geschafft.probe : i === N.ofen ? geschafft.ofen : !STUFEN[i].warte || geschafft[i];
function gehe(n, zurueck) {
  stufe = n; uhr = 0; seit = performance.now(); if (S?.gw) blick = { ...letzt, k: 0 }; if (S) S.dreh.a = S.dreh.b = 0; const s = st();
  if (!n) { geschafft = {}; E.probe = 20; } if (n < N.haften) E.probe = 20; if (n > N.haften) E.probe = P.HEISS; if (n < N.ofen) E.ofen = n ? 20 : P.HEISS; if (n > N.ofen) E.ofen = P.HEISS;
  if (n === N.crack) { E.brueche = 0; Object.assign(z, { b1: 0, b2: 0, weg: 0, neu: 0 }); runde = 0; } E.crack = n >= N.mehr; if (zurueck) { for (const i in DAUER) if (!s.an[i] && !/^l\d/.test(i)) z[i] = 0; if (n && n < N.ernte) z.tanks.fill(0); }
  $('ofen').max = s.frei ? 420 : P.HEISS; bereit = !!fertig(n); satz(s.satz || deutung()); werte(); zeige(); if (s.regler && !s.frei && geschafft[s.regler]) heizSatz();
}
function zeige() {
  const s = st(), c = document.body.classList; c.toggle('idle', !stufe); c.toggle('frei', !!s.frei); c.toggle('m-ofen', !!s.regler); c.toggle('m-los', bereit); $('los').textContent = s.brechen && E.brueche ? E.brueche < 2 ? 'Noch einmal zerbrechen' : 'Wie sieht es in den Tanks aus?' : s.knopf || ''; $('los').setAttribute('aria-disabled', !bereit);
  const a = !!s.regler && !s.frei && E[s.regler] < 30; $('s1').hidden = !a; $('ofen').classList.toggle('ruft', a); platz();
}
function da() { if (bereit) return; bereit = true; zeige(); auftritt($('los')); }
function weiter() {
  if (!bereit || performance.now() - seit < 400 || st().frei) return; ton.start();
  if (ist('crack') && E.brueche < 2) { if (z.neu < 1) return; E.brueche++; seit = performance.now(); bereit = false; zeige(); satz(E.brueche < 2 ? 'Das Körnchen zieht an einer Bindung, bis sie reißt …' : 'Und noch einmal …'); return; }
  gehe(stufe + 1);
}
function zurueck() { if (performance.now() - seit < 250) return; ton.start(); if (stufe) gehe(stufe - 1, true); }
const setz = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function liter() { if (!st().frei) return; P.SORTEN.forEach((s, i) => setz('w' + i, P.zahl(z.tanks[i]) + NB + 'L')); }
function werte() { const t = E[st().regler || 'ofen']; setz('uo', kurz(t)); $('ofen').value = t; $('ofen').setAttribute('aria-valuetext', wort(t)); $('crack').setAttribute('aria-pressed', E.crack); setz('crack', `Cracken: ${E.crack ? 'an' : 'aus'}`); }
function heizSatz() {
  const t = E[st().regler]; if (st().frei) return satz(deutung()); if (t < 30 && !geschafft[st().regler]) return satz(st().satz);
  if (ist('haften')) satz(t < 126 ? 'Je heißer, desto wilder zappeln die Ketten. Noch haften sie. Weiter!' : t < 216 ? `Die 8er-Ketten lassen los und fliegen davon: Sie sind jetzt Dampf. Weiter!` : t < 287 ? 'Auch die 12er haben sich losgerissen. Heißer!' : t < P.HEISS ? 'Jetzt sind auch die 16er Dampf. Weiter bis zum Anschlag!' : 'Je länger die Kette, desto mehr Hitze braucht sie. Die 24er haften sogar jetzt noch.');
  else satz(t < 60 ? 'Nur ein wenig Gas steigt auf. Heißer!' : t < 175 ? 'Die kurzen Ketten verdampfen und steigen in den Turm. Heißer!' : t < 225 ? 'Nun kommen mittlere Ketten dazu. Heißer!' : t < P.HEISS ? 'Auch längere Ketten werden Dampf. Weiter!' : 'Zwei Drittel des Öls sind jetzt Dampf. Die längsten Ketten bleiben flüssig und sinken nach unten.');
}
function deutung() { const t = E.ofen; return t > 385 ? 'Zu heiß! Ketten zerfallen schon im Ofen. Schwarzer Koks setzt sich in den Rohren fest.' : t < 60 ? 'Fast nichts verdampft. Beinahe alles bleibt schwer und schwarz.' : t < 175 ? 'Nur kurze Ketten verdampfen. Im Schweren steckt noch viel Gutes.' : t < 360 ? 'Je heißer der Ofen, desto längere Ketten verdampfen.' : E.crack ? 'So holt man das meiste heraus: heizen, trennen und lange Ketten zerbrechen.' : 'Gut getrennt! Aber ein Drittel ist schwer. Schalte das Cracken ein!'; }
$('ofen').oninput = () => { const r = st().regler; let v = +$('ofen').value; if (abs(v - P.HEISS) < 9) v = P.HEISS; const vor = E[r]; E[r] = v; if (ist('haften')) for (const s of P.SORTEN) if (vor < s.siedet && v >= s.siedet) ton.los(); werte(); if (st().frei) satz(deutung()); else { const a = v < 30; $('s1').hidden = !a; $('ofen').classList.toggle('ruft', a); heizSatz(); if (v === P.HEISS && !geschafft[r]) { geschafft[r] = 1; da(); } } }; $('ofen').onchange = werte;
$('ofen').addEventListener('pointerdown', () => ton.start());
$('crack').onclick = () => { ton.start(); E.crack = !E.crack; werte(); satz(deutung()); };
const BELEGT = `<h2 id="karte-titel">Was ist belegt?</h2><ul><li><b>Siedepunkte:</b> Gemeint sind gerade Ketten. Mit 4 Kohlenstoff-Atomen sieden sie bei etwa ${wort(-1)}, mit 8 bei 126, mit 12 bei 216, mit 16 bei 287 und mit 24 bei rund 390.</li><li><b>Mengen:</b> aus einer Analyse von Nordseeöl der Sorte Brent (TotalEnergies, Daten von 2006), auf unsere fünf Gruppen umgerechnet und gerundet. Unter „Benzin“ steht alles, was zwischen 15 und ${wort(175)} siedet. Anderes Rohöl enthält oft mehr Schweres.</li><li><b>Turm:</b> In einem veröffentlichten Beispiel sind es oben 104, beim Kerosin 205, beim Diesel 262 und unten 346${NB}Grad. Es hat 59 Böden, hier sind es nur vier.</li><li><b>Verkauf:</b> Schweres Heizöl hatte 2016 in Deutschland 2,6${NB}Prozent Anteil (Mineralölwirtschaftsverband). Aus dem Schweren macht man außerdem Bitumen für Straßen und Schmieröl.</li><li><b>Cracken:</b> meist bei 480 bis ${wort(560)}. Angesetzt ist: Aus 23${NB}Litern, die man cracken kann, werden etwa 14${NB}Liter Benzin und 5${NB}Liter Diesel. Dazu kommen Gas, Koks und ein schwerer Rest. Jede Anlage liefert etwas andere Mengen.</li><li><b>Vereinfacht:</b> Echtes Öl enthält auch Ringe und verzweigte Ketten. Benzin wird meist erst in einem Kühler neben dem Turm flüssig. Vor dem Cracken trennt man das Schwere noch einmal bei niedrigem Druck. Frisch getrenntes Benzin muss noch gereinigt und veredelt werden. Atome sind riesig vergrößert, ihre Farben und die der Flüssigkeiten gedacht. Die Anlage ist frei entworfen.</li></ul>`;
const WAHL = `<h2 id="karte-titel">Mehr dazu</h2><div id="wahl"><button data-n="b"><b>Was ist belegt?</b><span>Quellen, Annahmen, Vereinfachungen</span></button><button data-n="0"><b>Von vorn</b></button></div>`;
function tafel(inhalt) {
  offen = true; const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + inhalt; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; seit = performance.now();
  for (const b of k.querySelectorAll('[data-n]')) b.onclick = () => { if (performance.now() - seit < 350) return; if (b.dataset.n === 'b') return tafel(BELEGT); zu(); gehe(+b.dataset.n, true); }; k.focus({ preventScroll: true }); platz();
}
function zu() { offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); $('tief').focus({ preventScroll: true }); platz(); }
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = offen ? $('karte').getBoundingClientRect() : null, quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), o = !stufe && !quer && ti.height ? ti.bottom + 4 : quer && h <= 520 ? 10 : 52; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4; if (k) { if (quer) r = min(r, k.left); else b = max(k.top, o + 140); } const l = quer && h <= 520 ? 62 : 0; frei = { x: l, y: o, w: max(160, r - l), h: max(120, b - o) }; if (F.w === 1) Object.assign(F, frei);
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
function bruchlauf(dt) {                                                          // erst zerbricht der Besucher selbst zweimal, danach läuft es weiter, damit nichts einfriert
  if (z.l3 < .8) return; const auf = (n, d, bis = 1) => { const v = z[n]; z[n] = min(bis, z[n] + dt / d); return v < .55 && z[n] >= .55 && n[0] === 'b'; }, ziel = E.brueche;
  if (z.neu < 1) { auf('neu', 1.6); return; } let k = false; if (ziel >= 1 && z.b1 < 1) { k = auf('b1', 2.6); if (z.b1 >= 1 && runde === 0 && ziel === 1) { satz('Gerissen! Aus der 24er-Kette sind eine 8er- und eine 16er-Kette geworden.'); da(); } }
  else if (ziel >= 2 && z.b2 < 1) { k = auf('b2', 2.6); if (z.b2 >= 1 && runde === 0) { satz('Drei 8er-Ketten: Aus schwerem Öl ist Benzin geworden!'); geschafft[N.crack] = 1; da(); } }
  else if (ziel >= 2) { if (z.weg < 1) auf('weg', 5); else { Object.assign(z, { b1: 0, b2: 0, weg: 0, neu: 0 }); runde++; } } if (k) ton.knack();
}
function bewege(dt) {
  uhr += dt; const s = st(), a = { ...s.an }; if (s.frei) { a.crack = a.mehr = E.crack ? 1 : 0; a.koks = E.ofen > 385 ? 1 : 0; } if (s.warte && uhr > s.warte && !geschafft[stufe]) { geschafft[stufe] = 1; da(); }
  for (const i in DAUER) { const ziel = a[i] || 0, d = dt / DAUER[i]; z[i] = z[i] < ziel ? min(ziel, z[i] + d) : max(ziel, z[i] - d); } const k = 1 - exp(-dt * 6); for (const i of ['probe', 'ofen']) z[i] += abs(E[i] - z[i]) < .5 ? E[i] - z[i] : (E[i] - z[i]) * k;
  z.tanks = P.tanks(z.ofen, z.mehr); liter(); bruchlauf(dt); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (blick) { blick.k = min(1, blick.k + dt / 1.7); if (blick.k === 1) blick = null; }
  S.stell(z, dt); ton.lauf(dt, z.heiz * (z.ofen - 20) / 350 + .3 * z.l3, z.offen, max(z.l2, .3 * z.turm * (z.ofen > 60)));
}
function schilder() {
  const t = (x, art, ort) => [x, art, ort], o = S.punkte, n = P.SORTEN; switch (st().id) {
    case 'start': return [t('Rohöl', '', o.roh), t('Ofen', '', o.ofen), t('Turm', '', o.turm), t('Benzin und mehr', '', o.tanks)];
    case 'tropfen': return [t('millionenfach vergrößert', '', o.l(0, 0, 1.94)), t('8er-Kette', 'benzin klein', o.l(0, .85, 1.56)), t('24er-Kette', 'schwer klein', o.l(0, 1.3, .44))];
    case 'haften': return [...n.slice(1).map((s, i) => t(z.probe >= s.siedet ? `${s.c}er: los bei ${kurz(s.siedet)}` : `${s.c}er haftet`, s.id + ' klein', o.l(0, i === 3 ? 0 : 1.12, [1.02, .4, -.22, -1.22][i]))).filter((_, i) => z.ordne > .9 && (i < 3 || z.probe > 360)), ...(z.ordne > .9 && z.probe < 120 ? [t('4er ist schon Gas', 'gas klein', o.l(0, -.72, 1.38))] : [])];
    case 'ofen': return [t('Rohöl', '', o.roh), t(`Ofen ${kurz(z.ofen)}`, 'heiss', o.ofen), t('Dampf', '', o.boden(2))].slice(0, z.ofen > 60 ? 3 : 2);
    case 'turm': return [t(`etwa ${kurz(110)}`, 'kalt', o.rand(1)), t(`etwa ${kurz(200)}`, 'kalt', o.rand(2)), t(`etwa ${kurz(260)}`, 'heiss', o.rand(3)), t(`etwa ${kurz(350)}`, 'heiss', o.rand(4)), ...n.map((s, i) => t(s.name, s.id, o.rechts(i)))];
    case 'boden': return [t(`Boden für Diesel, etwa ${kurz(260)}`, 'diesel', o.l(1, 0, 1.92)), t('8er und 12er steigen weiter', 'benzin klein', o.l(1, 0, 1.3)), t('16er bleiben', 'diesel klein', o.l(1, .85, .5)), t('Dampf von unten', '', o.l(1, -.12, -1.3))];
    case 'crack': return [t('Körnchen (Katalysator)', '', o.l(2, 0, -1.5)), ...(z.neu < 1 || z.weg > .5 ? [] : z.b1 < .55 ? [t('24er-Kette', 'schwer', o.l(2, 0, .62))] : z.b2 < .55 ? [t('8er', 'benzin', o.l(2, -.95, 1.05)), t('16er', 'diesel', o.l(2, .6, .62))] : [t('drei 8er-Ketten: Benzin', 'benzin', o.l(2, 0, 1.3))])];
    case 'ernte': case 'viel': case 'mehr': { const eng = n.map((s, i) => S.ort(o.tank(i, 1)).x), d = abs(eng[0] - eng[1]); return n.map((s, i) => { const m = z.tanks[i]; return [`<b>${P.zahl(m)}${NB}L</b>${s.name}`, s.id + ' klein', o.tank(i, -.28 + (d < 66 && i % 2 ? -.017 * max(43, $('schilder').firstChild?.offsetHeight || 0) : 0))]; }); }
  } return [];
}
function zeichne() {
  const w = innerWidth, h = innerHeight; S.groesse(w, h); let b = S.sicht(st().sicht, w, h, F); if (blick) { const k = blick.k * blick.k * (3 - 2 * blick.k); b = { ort: blick.ort.clone().lerp(b.ort, k), ziel: blick.ziel.clone().lerp(b.ziel, k), x: blick.x + (b.x - blick.x) * k, y: blick.y + (b.y - blick.y) * k, u: blick.u + (b.u - blick.u) * k }; }
  letzt = b; S.setze(b, w, h); S.male(); const feld = $('schilder'), q_ = !offen && (!blick || blick.k > .8) ? schilder() : []; while (feld.children.length < 10) feld.append(Object.assign(document.createElement('div'), { className: 'sch' }));
  [...feld.children].forEach((e, i) => { const q = q_[i]; e.style.visibility = q ? 'visible' : 'hidden'; if (!q) return; if (e._t !== q[0]) { e._t = q[0]; e.innerHTML = q[0]; } if (e.className !== 'sch ' + q[1]) e.className = 'sch ' + q[1]; const p = S.ort(q[2]), r = e.offsetWidth / 2 + 4, y = e.offsetHeight / 2 + 2; e.style.transform = `translate(${max(F.x + r, min(F.x + F.w - r, p.x))}px,${max(F.y + y, min(F.y + F.h - y, p.y))}px) translate(-50%,-50%)`; });
}
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } zeichne(); takt += (ganz - takt) * .04; traege = takt > .04 ? traege + ganz : 0; if (traege > 1.5) { traege = 0; takt = 0; if (S.nach.guete) S.nach.guete = 0; else S.dichte = max(1, S.dichte - .5); } }

// ---------- Bedienung ----------
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { p = [e.clientX, e.clientY]; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p || !S) return; const nah = /^l/.test(st().sicht) ? .6 : 7; S.dreh.a = max(-nah, min(nah, S.dreh.a - (e.clientX - p[0]) * .008)); S.dreh.b = max(-.25, min(1, S.dreh.b + (e.clientY - p[1]) * .006)); p = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { p = null; }); }
$('los').onclick = weiter; $('back').onclick = $('back2').onclick = zurueck; $('tief').onclick = () => { if (performance.now() - seit > 300) tafel(WAHL); };
$('ton').onclick = () => { const an = $('ton').getAttribute('aria-pressed') !== 'true'; $('ton').setAttribute('aria-pressed', an); ton.start(); ton.schalte(an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen) zu(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss);
try { S = new Szene($('gl')); $('los').disabled = false; satz(STUFEN[0].satz); werte(); zeige(); platz(); Object.assign(F, frei); S.groesse(innerWidth, innerHeight); Object.assign(z, LAUF); for (let i = 0; i < 90; i++) bewege(.1); uhr = 0; requestAnimationFrame(frame); document.fonts?.ready.then(platz); }
catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
