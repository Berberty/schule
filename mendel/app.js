// Ablauf: Blüte öffnen, Staubblätter weg, fremder Pollen, Hülse öffnen (alle gelb), säen, Hülse für Hülse zählen, 258 Pflanzen ernten, Erklärung, Probe an neun gelben Erbsen. Danach frei. Nichts wird gespeichert.
import * as E from './erbgut.js';
import { Szene } from './szene.js';
import { Verlauf, Paare } from './bild.js';
import { Ton } from './ton.js';
import { auftritt, beschrifte } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, floor, round } = Math, NB = '\u00a0', komma = (x, n = 1) => x.toFixed(n).replace('.', ','), tausend = n => String(n).replace(/\B(?=(\d{3})+$)/g, NB);
const ton = new Ton(), kurve = new Verlauf($('kurve').firstElementChild), HYBRID = [1, 0], SOLL = 6; let S, paare = null;
let z = 'start', frei = false, sperre = 0, tipp = '', huelsen = [], gezaehlt = { g: 0, r: 0 }, garten = null, neun = [], vermutet = '', vermutet1 = '', laeuft = 0, voll = 0, gartenAlt = null;

// ---------- Zustände: genau ein gelber Knopf zeigt den nächsten Schritt ----------
const ALLE = ['start', 'oeffnen', 'offen', 'rupfen', 'leer', 'staeuben', 'bestaeubt', 'wachsen', 'huelse', 'gelb', 'saat', 'reif', 'zaehlen', 'garten', 'ergebnis', 'probe', 'ernten', 'schluss'];
const KNOPF = { start: 'Blüte öffnen', offen: 'Staubblätter entfernen', leer: 'Fremden Pollen auftragen', bestaeubt: 'Hülse wachsen lassen', huelse: 'Hülse öffnen', gelb: 'Diese Erbsen säen', reif: 'Hülsen ernten', ergebnis: 'Warum gerade 3 : 1?' };
const SATZ = {
  start: 'Links trägt jede Pflanze gelbe Erbsen, rechts grüne. Kreuze die beiden!', oeffnen: 'Eine Blüte der grünen Sorte. Unter den Blütenblättern steckt das Wichtige.', offen: 'Gelb sitzt der Pollen. Damit würde sich die Blüte gleich selbst bestäuben.', rupfen: 'Weg damit, eins nach dem anderen.', leer: 'Übrig bleibt der Stempel. Er wartet auf Pollen.', staeuben: 'Pollen von der gelben Sorte kommt auf die Spitze.', bestaeubt: 'Mutter: grüne Sorte. Vater: gelbe Sorte.', wachsen: 'Die Blüte welkt, die Hülse wächst und reift.', huelse: 'Die Hülse ist reif und trocken. Welche Farbe steckt darin?',
  saat: 'Eine dieser gelben Erbsen kommt in die Erde.', reif: 'Alle Hülsen sind reif. Was ist diesmal darin?',
};
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t) { const L = $('los'); if (t) L.textContent = t; L.classList.toggle('weg', !t); }
function zustand(n, von_selbst) { z = n; const c = document.body.classList; for (const s of ALLE) c.toggle('z-' + s, s === n); c.toggle('idle', n === 'start'); c.toggle('frei', frei); c.toggle('gut', n === 'ergebnis'); knopf(KNOPF[n]); if (SATZ[n]) satz(SATZ[n]); if (von_selbst && KNOPF[n]) auftritt($('los')); platz(); }
function werte(g, r, v) { $('wg').textContent = tausend(g); $('wr').textContent = tausend(r); $('wq').textContent = v || ''; $('wv').hidden = !v; }

function los() {
  sperre = performance.now() + 350; const zufall = [0, 0, 0, 0, 0, 0, 0].map(() => E.kind([0, 0], [1, 1]));
  if (z === 'start') { zustand('oeffnen'); return S.zu('bluete', 2.2, () => S.oeffne(() => zustand('offen', true))); }
  if (z === 'offen') { zustand('rupfen'); return S.rupfe(() => ton.tick(), () => zustand('leer', true)); }
  if (z === 'leer') { zustand('staeuben'); return S.bestaeube(() => ton.tupf(), () => zustand('bestaeubt', true)); }
  if (z === 'bestaeubt') { zustand('wachsen'); ton.wachsen(); S.zu('huelse', 2.6); return S.waechst(zufall.map(E.gelb), () => zustand('huelse', true)); }
  if (z === 'huelse') return vermuten1();
  if (z === 'gelb') { zustand('saat'); return S.zu('topf', 2.4, () => S.saee(() => zustand('reif', true), () => satz('Diesmal greift niemand ein: Jede Blüte bestäubt sich selbst.'))); }
  if (z === 'reif') { zustand('zaehlen'); if (voll) { brett(); return S.zu('brett', 1.8); } knopf(''); werte(0, 0); huelsenZeile(); return S.zu('brett', 1.8, naechste); }
  if (z === 'zaehlen') return huelsen.length < SOLL ? naechste() : garten ? weiterErnte() : vermuten2();
  if (z === 'ergebnis') return warum(); if (z === 'probe') return ernten(); if (z === 'schluss') return ergebnis();
}
function aufmachen() { zustand('huelse'); knopf(''); satz('Und?'); ton.knack(); S.klappe(S.hu, () => { ton.fertig(); zustand('gelb', true); satz(`Alle gelb! ${vermutet1 === 'gelb' ? 'Richtig vermutet. ' : ''}Ist das Grün für immer weg?`); }, 1.5); }
// ---------- Zählen: sechs Hülsen einer Pflanze ----------
function huelsenZeile() { $('huelsen').innerHTML = Array.from({ length: SOLL }, (_, i) => `<b>${huelsen[i] ? huelsen[i].join(' : ') : '&nbsp;'}</b>`).join(''); }
function naechste() {
  if (laeuft || huelsen.length >= SOLL) return; laeuft = 1; const nr = huelsen.length, L = E.huelse(HYBRID).map(E.gelb), n = { g: 0, r: 0 }; knopf(''); satz(nr ? 'Zähl mit!' : 'Aufgemacht und gezählt: gelbe nach oben, grüne nach unten.');
  S.ernte(L, nr, g => { if (g < 0) return ton.knack(); ton.plopp(g); n[g ? 'g' : 'r']++; gezaehlt[g ? 'g' : 'r']++; werte(gezaehlt.g, gezaehlt.r); huelsen[nr] = [n.g, n.r]; huelsenZeile(); }, () => {
    laeuft = 0; const k = voll = huelsen.length; knopf(k < SOLL ? 'Nächste Hülse' : 'Ganzen Garten ernten'); auftritt($('los')); const { g, r } = gezaehlt; satz(k === 1 ? (r ? 'Das Grün ist wieder da! Es war nur versteckt.' : 'Wieder nur gelbe. Schau in die nächste.') : k < SOLL ? (r ? 'Jede Hülse ist anders gemischt.' : 'Noch immer nur gelbe. Weiter!') : `${g} gelbe, ${r} grüne. Zähl ruhig nach: Jede volle Reihe hat zehn.`); }, nr < 2 ? 1 : 1.35);
}
// ---------- Der ganze Garten: 258 Pflanzen ----------
function weiterErnte() { S.fuelle(garten.g, garten.r, true); kurve.fertig = true; zustand('ergebnis'); werte(garten.g, garten.r, verh()); ergebnisSatz(); S.zu('glas', 2.2); }
function ernteGarten() {
  $('karte').hidden = true; tafel(); kurve.neu(); gartenAlt = garten; garten = { i: 0, g: 0, r: 0, t: 0 }; zustand('garten'); S.fuelle(0, 0, true); werte(0, 0); satz('258 Pflanzen, so viele wie bei Mendel');
  S.zu('glas', S.ziel === 'glas' ? .1 : 2.2, () => { if (garten) { garten.an = true; S.giesse(1); } });
}
function gartenSchritt(dt) {
  const a = garten; if (!a?.an) return; a.t += dt; const soll = min(E.MENDEL.pflanzen, floor(a.t < 3 ? a.t * 2.4 : 7 + (a.t - 3) ** 2 * 4.6)); let neu = 0; while (a.i < soll) { const c = E.zaehle(E.pflanze(HYBRID)); a.g += c.g; a.r += c.r; a.i++; neu++; kurve.dazu(a.g, a.r); } if (!neu) return;
  ton.prassel(min(3, neu)); S.fuelle(a.g, a.r); werte(a.g, a.r, a.r ? verh() : ''); satz(a.i === 1 ? 'Die erste Pflanze ist gezählt.' : `${a.i} von 258 Pflanzen gezählt`); if (a.i >= E.MENDEL.pflanzen) { a.an = false; S.giesse(0); kurve.fertig = true; ton.fertig(); zustand('ergebnis', true); ergebnisSatz(); }
}
function ergebnisSatz() { satz(frei ? 'Andere Erbsen, wieder rund 3 zu 1.' : `Es pendelt sich ein, bei rund 3${NB}zu${NB}1. Mendel zählte ${tausend(E.MENDEL.gelb)} und ${tausend(E.MENDEL.gruen)}.`); }
function ergebnis() { frei = true; zustand('ergebnis'); kurve.fertig = true; werte(garten.g, garten.r, verh()); satz('Jetzt gehört der Garten dir.'); S.zu('glas', 2.2); }
// ---------- Probe: neun gelbe Erbsen aus der Ernte ----------
function probe() {
  $('karte').hidden = true; tafel(); neun = Array.from({ length: 9 }, () => { let e; do e = E.kind(HYBRID); while (!E.gelb(e)); return { e, da: false }; }); zustand('probe'); knopf(''); satz('Neun gelbe Erbsen werden gesät. Von außen sehen sie gleich aus.'); S.zu('probe', 2.2); S.saeeNeun(() => { knopf('Pflanze ernten'); auftritt($('los')); satz('Tippe auf eine Pflanze. Steckt Grün in ihr?'); });
}
function ernten(i) {                                                              // Knopf ohne i: erst einzeln, ab der vierten Pflanze alle übrigen
  if (z !== 'probe') return; const rest = neun.flatMap((n, j) => n.da ? [] : [j]); if (i >= 0) return neun[i].da || eine(i); if (rest.length > 6) eine(rest[0]); else rest.forEach(eine);
}
function eine(i) {
  const n = neun[i], runde = neun; n.da = true; laeuft++; const L = E.pflanze(n.e).slice(0, 40); n.gemischt = L.some(e => !E.gelb(e)); S.ernteNeun(i, L.map(E.gelb), g => ton.plopp(g), () => {
    if (runde !== neun) return; laeuft--; n.fertig = true; const f = neun.filter(n => n.fertig), m = f.filter(n => n.gemischt).length; if (f.length === 9) { if (z === 'probe') { schluss(); auftritt($('los')); } return; }
    if (!laeuft) { satz(n.gemischt ? 'Gelb und grün: In dieser Erbse war Grün versteckt.' : 'Nur gelb: In dieser Erbse steckte kein Grün.'); if (neun.some(n => !n.da) && neun.filter(n => !n.da).length <= 6) knopf('Alle übrigen ernten'); } });
}

// ---------- Zurück: in jedem Schritt möglich, Gezähltes bleibt stehen ----------
const WOHIN = { oeffnen: 'start', offen: 'start', rupfen: 'offen', leer: 'offen', staeuben: 'leer', bestaeubt: 'leer', wachsen: 'bestaeubt', huelse: 'bestaeubt', gelb: 'huelse', saat: 'gelb', reif: 'gelb', zaehlen: 'reif', garten: 'zaehlen', ergebnis: 'zaehlen', probe: 'ergebnis', schluss: 'ergebnis' }, WIEVIEL = { start: 0, offen: 1, leer: 2, bestaeubt: 3, huelse: 4, gelb: 5, reif: 6, zaehlen: 6, ergebnis: 6 }, BLICK = { start: 'start', offen: 'bluete', leer: 'bluete', bestaeubt: 'bluete', huelse: 'huelse', gelb: 'huelse', reif: 'topf', zaehlen: 'brett', ergebnis: 'glas' };
function zurueck() {
  sperre = performance.now() + 350; S.giesse(0); const mitten = z === 'garten'; let n = WOHIN[z]; if (z === 'ergebnis' && frei) { frei = false; if (neun.length && neun.every(n => n.fertig)) return schluss(); } if (mitten) { garten = gartenAlt; kurve.zurueck(); if (garten) n = 'ergebnis'; }
  if (laeuft && z === 'zaehlen') huelsen.length = voll;                           // die Hülse, die gerade aufging, zählt noch nicht
  laeuft = 0; gezaehlt = { g: 0, r: 0 }; for (const h of huelsen) { gezaehlt.g += h[0]; gezaehlt.r += h[1]; } voll = huelsen.length; S.stand(WIEVIEL[n], { ...gezaehlt, n: voll }, n === 'ergebnis' && garten); zustand(n); S.zu(BLICK[n], 1.4);
  if (n === 'gelb') satz('Alle gelb! Ist das Grün für immer weg?'); if (n === 'zaehlen') brett(); if (n === 'ergebnis') { werte(garten.g, garten.r, verh()); ergebnisSatz(); }
}
const verh = () => `${komma(garten.g / garten.r, 2)}${NB}:${NB}1`;
function brett() { werte(gezaehlt.g, gezaehlt.r); huelsenZeile(); knopf(voll < SOLL ? 'Nächste Hülse' : garten ? 'Weiter zur Ernte' : 'Ganzen Garten ernten'); satz(voll < SOLL ? 'Jede Hülse ist anders gemischt.' : `${gezaehlt.g} gelbe, ${gezaehlt.r} grüne. Zähl ruhig nach: Jede volle Reihe hat zehn.`); }
function schluss() { const m = neun.filter(n => n.gemischt).length; zustand('schluss'); knopf('Zum Ergebnis'); satz(`In ${m} von 9 steckte Grün. Mendel prüfte ${E.MENDEL.geprueft} Pflanzen, davon ${E.MENDEL.gemischt}: zwei Drittel.`); if (S.ziel !== 'probe') S.zu('probe', 2); }

// ---------- Tafeln ----------
function tafel() { document.body.classList.toggle('tafelauf', !$('karte').hidden); if ($('karte').hidden) paare = null; sperre = performance.now() + 260; }
function zu() { $('karte').hidden = true; tafel(); }
function karte(h) { const K = $('karte'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h; K.hidden = false; paare = null; K.scrollTop = 0; tafel(); }
$('karte').addEventListener('click', e => {
  if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; ton.start(); const t = b.dataset.t;
  if (t === 'zu') return zu(); if (t === 'probe') return probe(); if (t === 'belegt') return karte(TEXT); if (t === 'ergebnis') { zu(); return ergebnis(); } if (b.dataset.v === '1') { vermutet1 = t; zu(); return aufmachen(); } if (b.dataset.v === '2') { vermutet = t; return ernteGarten(); }
});
const kugeln = a => '<svg viewBox="0 0 96 34" aria-hidden="true"><path d="M3 17C14 1 82 1 93 17 82 33 14 33 3 17z" fill="#c9a45c" stroke="#f0dca8" stroke-width="1.500"/>' + a.map((g, i) => `<circle cx="${20 + i * 14}" cy="17" r="7" fill="${['#5fa046', '#e8ae2e', '#b3b640'][g]}" stroke="#0006"/>`).join('') + '</svg>';
function vermuten1() { karte(`<h2>Was glaubst du?</h2><p>Mutter grün, Vater gelb. Wie sehen die Erbsen in der Hülse aus?</p><div class="bilder drei"><button data-v="1" data-t="gelb">${kugeln([1, 1, 1, 1, 1])}<b>Alle gelb</b></button><button data-v="1" data-t="misch">${kugeln([1, 0, 0, 1, 0])}<b>Gemischt</b></button><button data-v="1" data-t="mitte">${kugeln([2, 2, 2, 2, 2])}<b>Gelbgrün</b></button></div><div class="reihe" style="margin-top:10px"><button data-v="1" data-t="offen">Weiß ich nicht, einfach öffnen</button></div>`); sperre = performance.now() + 700; }
const linie = d => `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 5V62H116" fill="none" stroke="#8fa8ee" stroke-width="2"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;
function vermuten2() { karte(`<h2>Was glaubst du?</h2><p>Sechs Hülsen, sechs Mischungen. Jetzt zählen wir rund 8000 Erbsen. Wie viele gelbe kommen auf eine grüne?</p><div class="bilder"><button data-v="2" data-t="wild">${linie('M12 40 22 18 32 52 43 26 54 46 65 14 76 50 87 24 98 44 112 20')}<b>Reiner Zufall</b>Das schwankt immer weiter.</button><button data-v="2" data-t="fest">${linie('M12 40 20 16 28 50 37 26 46 41 56 31 67 36 78 33 92 34 112 34')}<b>Feste Zahl</b>Es pendelt sich ein.</button></div><div class="reihe" style="margin-top:10px"><button data-v="2" data-t="offen">Weiß ich nicht, einfach zählen</button></div>`); sperre = performance.now() + 700; }
function warum() {
  karte(`<h2>Warum 3 zu 1?</h2><p>Jede Erbse trägt zwei Anlagen, vom Vater und von der Mutter. Weiter gibt sie nur eine. Welche, entscheidet der Zufall.</p><canvas id="paare" role="img" aria-label="Pollen und Eizellen mit je einer Anlage treffen zufällig zusammen. Vier Fächer füllen sich gleich schnell, nur in einem liegen grüne Erbsen."></canvas><p id="ps">Schau zu: Welche Fächer füllen sich?</p><div class="reihe">${frei ? '<button class="gold" data-t="zu">Zurück</button><button data-t="belegt">Was ist belegt?</button>' : '<button class="gold" data-t="probe">Nachprüfen: gelbe Erbsen säen</button>'}</div>`); paare = new Paare($('paare')); paare.klang = g => ton.plopp(g);
}
function paareSchritt(dt) { paare.schritt(dt); if (paare.zahl > 24 && !paare.gesagt) { paare.gesagt = 1; $('ps').innerHTML = '<b>Vier Fälle, etwa gleich oft.</b> Nur zweimal Grün gibt eine grüne Erbse. In zwei von drei gelben müsste also Grün stecken.'; } paare.male(); }
const TEXT = `<h2>Was ist belegt?</h2><ul>
<li><b>So war es.</b> Gregor Mendel kreuzte im Klostergarten von Brünn Erbsen, die sich in sieben Merkmalen unterschieden. Er öffnete die Knospe, zog die Staubfäden mit der Pinzette heraus und legte fremden Pollen auf. 1865 trug er die Ergebnisse vor, 1866 erschienen sie.</li>
<li><b>Seine Zahlen.</b> 258 Pflanzen gaben 8023 Erbsen, 6022 gelbe und 2001 grüne, also 3,01 zu 1. Bei den sechs anderen Merkmalen lag das Verhältnis zwischen 2,82 und 3,15 zu 1.</li>
<li><b>Seine Probe.</b> Aus 519 gelben Erbsen zog er Pflanzen: 166 trugen nur gelbe, 353 gelbe und grüne.</li>
<li><b>Fast zu gut?</b> 1936 rechnete der Statistiker Ronald Fisher nach: Mendels Zahlen liegen insgesamt auffällig nah am Ideal. Warum, ist umstritten. Die Regel selbst ist vielfach bestätigt.</li>
<li><b>Grenzen.</b> Viele Merkmale hängen an mehreren Genen oder an der Umwelt. Dann gibt es kein einfaches 3 zu 1.</li>
<li><b>Hier vereinfacht.</b> Die Pflanzen sind kleiner und wachsen im Zeitraffer. Blüten öffnete Mendel schon als Knospe, bevor der Pollen reif war. Welche Anlagen eine Erbse bekommt, würfelt der Computer nach Mendels Regel, darum sind deine Zahlen jedes Mal andere. Die Rechnung beweist die Regel also nicht, das taten Mendels echte Erbsen.</li></ul>
<small>Quellen: Mendel, Versuche über Pflanzen-Hybriden, Verhandlungen des naturforschenden Vereines in Brünn 4 (1866), Seiten 3 bis 47, im Original gelesen. Fisher, Annals of Science 1 (1936) 115.</small><div class="reihe"><button class="gold" data-t="zu">Zurück zum Garten</button></div>`;

// ---------- Bedienung ----------
function neu() { huelsen = []; gezaehlt = { g: 0, r: 0 }; garten = gartenAlt = null; neun = []; frei = false; laeuft = voll = 0; vermutet = vermutet1 = ''; kurve.leer(); zu(); S.vonVorn(); werte(0, 0); huelsenZeile(); zustand('start'); }
const frisch = f => () => { if (performance.now() < sperre) return; ton.start(); f(); };
$('los').onclick = frisch(() => { if (!$('los').classList.contains('weg')) los(); }); $('noch').onclick = frisch(ernteGarten); $('warum').onclick = frisch(warum); $('neu').onclick = frisch(neu); $('zurueck').onclick = $('zurueck2').onclick = frisch(zurueck);
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); });
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!$('karte').hidden) return zu(); if (!S) return; p = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, weit: 0 }; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', e => { if (!p) return; const x = e.clientX - p.x, y = e.clientY - p.y; p.weit = max(p.weit, abs(x) + abs(y)); if (p.weit > 6) { S.dreh.a = p.a - x * .007; S.dreh.b = max(-.8, min(1.3, p.b + y * .006)); } });
  g.addEventListener('pointerup', e => { const q = p; p = null; if (q && q.weit <= 6 && z === 'probe' && performance.now() > sperre) { const i = S.welche(e.clientX, e.clientY); if (i >= 0 && !$('los').classList.contains('weg')) { ton.start(); ernten(i); } } }); g.addEventListener('pointercancel', () => p = null); }

// ---------- Größe, Bildschleife ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 50 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 40, w: u.left, h: H - 50 } : { x: 0, y: a, w: W, h: max(170, u.top - a - 4) }); }
let alt = 0;
function bewege(dt) { if ($('karte').hidden) gartenSchritt(dt); S?.schritt(dt); if (paare) paareSchritt(dt); }
function zeichne() { S?.male(); if (z === 'garten' || z === 'ergebnis') kurve.male(); if (z === 'start' && S) { const U = $('unten').getBoundingClientRect(), quer = U.left > 20; beschrifte($('schilder'), S.schilder(), { r: quer ? U.left : innerWidth, u: quer ? innerHeight : U.top }); } }
function frame(t) { requestAnimationFrame(frame); const dt = min(.1, max(0, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(); }
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
S = new Szene($('gl')); S.vonVorn(); huelsenZeile(); werte(0, 0); zustand('start'); document.fonts?.ready.then(platz); requestAnimationFrame(frame); $('los').disabled = false;
