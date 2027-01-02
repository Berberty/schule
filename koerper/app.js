// Ablauf: gläserner Körper, Ansichten durchschalten, Organe antippen, hineinfliegen. Dazu die Reise durch den Körper (reise.js). Nichts wird gespeichert.
import { Szene, glatt, klemm } from './szene.js';
import { ORGANE, SYSTEME, SATZ } from './organe.js';
import { packung, hol } from './lade.js';
import { Ton } from './ton.js';
import { finger, leiste } from './glas.js';
import { beschrifte, auftritt } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { Reise } from './reise.js';
const $ = i => document.getElementById(i), { min, max, hypot } = Math, C = document.body.classList;
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, sys = 'organe', wahl = null, leuchte = null, R = null, tu = null, rf = null, amEnde = false, blende = null;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; tipp = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function knopf(t, kommt) { C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && kommt) auftritt($('los')); }
function zustand(n) { z = n; C.toggle('idle', n === 'start'); C.toggle('koerper', n === 'koerper'); C.toggle('reise', n[0] === 'r'); if (n[0] !== 'r') { weit($('unten'), null); tu = null; } $('sys').hidden = n !== 'koerper'; $('ganz').hidden = n !== 'koerper'; platz(); }
const sieh = t => $('gl').setAttribute('aria-label', t);

// ---------- Körper ----------
function start(fokus) { zustand('start'); wahl = null; C.remove('organ'); S.zeige('organe', { scan: false }); S.ganz(true); S.dreht = true; satz('Ein Mensch aus Glas. Über 130 Organe, Knochen und Muskeln kannst du antippen.'); knopf('Hineinschauen'); sieh('Ein gläserner Mensch mit allen Organen'); if (fokus) $('los').focus({ preventScroll: true }); }
function ansicht(id, flug = true) { sys = id; wahl = null; C.remove('organ'); leuchte?.(id); S.zeige(id); ton.rausch('bandpass', 500, 2600, 1.3, .05, 3, 0, .2); if (flug) blickAuf(id); satz(SATZ[id]); $('mehr').disabled = true; sieh('Ansicht ' + SYSTEME.find(s => s[0] === id)[1]); setzAdresse(''); }
// Für kleine Systeme gleich näher heran
const NAHE = { atmung: [0, 137, 0, 34, 62], verdauung: [0, 126, 0, 34, 78], harn: [0, 105, 0, 26, 34, 180], sinne: [0, 160, 2, 20, 24, 30], hormone: [0, 139, 0, 28, 60, 20], frau: [0, 93, 0, 18, 18], mann: [0, 86, 1, 18, 24] };
function blickAuf(id) { const q = NAHE[id]; if (q) S.fliege(S.a.clone().set(q[0], q[1], q[2]), q[3], q[4], (q[5] ?? 15) * Math.PI / 180, .05); else S.ganz(false, S.blick.a); }
function koerper() { zustand('koerper'); S.dreht = false; ansicht('organe', true); knopf(''); }
function organ(id, flug = true) {
  const o = ORGANE[id]; if (!o) return; if (!o.s.includes(sys)) { sys = o.s[0]; leuchte?.(sys); S.zeige(sys, { scan: false }); } wahl = id; C.add('organ'); S.waehle(id, flug); ton.tupf(); satz(`<span class="fach">${o.n}</span><span class="lat">${o.l}</span>${o.e}`); $('mehr').disabled = false; sieh(o.n); setzAdresse(id); if (flug) { S.waehle(id, true); }
}
function weg() { wahl = null; C.remove('organ'); S.waehle(null); satz(SATZ[sys]); $('mehr').disabled = true; setzAdresse(''); }
const setzAdresse = id => { try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch { } };

// ---------- Reise ----------
function regler(o) { const e = $('wert'); rf = o; $('regler').hidden = !o; if (o) { $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function lauf(name, wert, k) { $('lauf').hidden = !name; if (name) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } platz(); }
let waehlt = null; function wahlen(l, f) { const W = $('wahlen'); W.hidden = !l; waehlt = f; if (l) W.innerHTML = l.map(([k, n]) => `<button data-w="${k}">${n}</button>`).join(''); platz(); }
const H = { ton, satz, regler, lauf, wahlen, knopf: (t, f, kommt) => { tu = f; knopf(t, kommt); }, stufe: (n, k) => { if (n) { zustand(n); C.remove('organ'); weit($('unten'), k); } }, blende: f => { blende = { t: 0, f }; }, schluss: abschluss };
let laedt = false; async function reise(n = 'rnase') {
  if (laedt) return; if (!R) { laedt = true; const k = $('reise'), alt = k.textContent; k.textContent = 'Lädt …'; try { R = new Reise(S, await packung(await hol(new URL("reise.bin",import.meta.url).href)), H); } catch (e) { console.error(e); satz('Die Reise lässt sich gerade nicht laden. Versuch es gleich noch einmal.'); laedt = false; k.textContent = alt; return; } laedt = false; k.textContent = alt; }
  wahl = null; setzAdresse(''); R.geh(n);
}
const SCHLUSS = { frage: 'Wie kommt die Luft ins Blut?', antwort: 'Durch die hauchdünne Wand der Lungenbläschen.', punkte: [['luft', 'Nase und Bronchien wärmen und reinigen die Luft.'], ['tropfen', 'Rote Blutkörperchen laden den Sauerstoff auf.'], ['kreislauf', 'Das Herz pumpt ihn in jeden Winkel des Körpers.']], mehr: [['frei', 'Den Körper erkunden'], ['echt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(() => { R.ende(); koerper(); }), echt: () => karte(BELEGT) }); tafel(); }
const BELEGT = `<h2>Was ist belegt?</h2><ul class="echt"><li><b>Selbst gebaut:</b> Der ganze Körper ist aus Formeln entstanden, nach üblichen Maßen für Erwachsene. Er zeigt keinen echten Menschen. Jeder Mensch ist innen etwas anders.</li><li><b>Farben:</b> Gewebe so, wie es wirklich aussieht. Blaue Venen, gelbe Nerven und grüne Lymphbahnen sind eine Zeichenregel.</li><li><b>Licht:</b> In Wirklichkeit ist es innen stockdunkel, und durch Blut kann man nicht hindurchsehen. Wir machen Licht und lassen es durchsichtig.</li><li><b>Größen:</b> Nase bis Aorta sind maßstäblich. Blutkörperchen im Herzen, Nasenhaare, Staub und Sauerstoff sind viel zu groß gezeichnet, damit man sie sieht. Die Schritte laufen verlangsamt.</li><li><b>Zahlen:</b> Lungenbläschen sind rund 0,2 Millimeter groß, ihre Wand samt Ader ist dünner als ein Tausendstelmillimeter. Ein rotes Blutkörperchen misst rund 7,5 Tausendstelmillimeter.</li><li><b>Vereinfacht:</b> Tiefe Muskeln, kleine Gefäße und viele Nerven fehlen noch. Der Dünndarm ist kürzer als in echt.</li></ul><small>Lage, Maße und Namen nach allgemeinem Lehrbuchwissen der Anatomie und Physiologie.</small><div class="reihe"><button class="gold" data-t="zu">Zurück</button></div>`;

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const zk = '<div class="reihe"><button class="gold" data-t="zu">Zurück</button></div>';
function genauer() { const o = ORGANE[wahl]; if (!o) return; karte(`<h2>${o.n}</h2><p class="lat">${o.l}</p><p>${o.e}</p>${o.g ? `<p>${o.g}</p>` : ''}${(o.mehr || []).map(([u, t]) => `<p>Zum Ausprobieren: <a href="${u}">${t}</a></p>`).join('')}${zk}`); }
function liste() { karte(`<h2>Alle Organe</h2><div class="abc">${SYSTEME.filter(s => s[0] !== 'organe').map(([id, n]) => `<section><h3>${n}</h3><div class="reihe">${Object.values(ORGANE).filter(o => o.s.find(x => x !== 'organe') === id).sort((a, b) => a.n.localeCompare(b.n, 'de')).map(o => `<button data-o="${o.id}">${o.n}</button>`).join('')}</div></section>`).join('')}</div>${zk}`); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-t],[data-o]'); if (!b || performance.now() < sperre) return; zu(); if (b.dataset.o) organ(b.dataset.o); else ton.tupf(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 300; ton.start(); f(); }; };
druck('los', () => { if (z === 'start') return koerper(); const f = tu; if (f) { ton.tupf(); f(); } }); druck('zurueck', () => { if (!R?.zurueck()) { R?.ende(); koerper(); } }); druck('reise', () => reise());
$('wert').oninput = e => { const v = +e.target.value; ton.start(); e.target.classList.remove('ruft'); if (!rf) return; $('rwert').textContent = rf.zeig(v); rf.tu(v); };
$('wahlen').onclick = e => { const b = e.target.closest('[data-w]'); if (!b || offen || performance.now() < sperre) return; ton.start(); ton.tupf(); waehlt?.(b.dataset.w); }; druck('liste', liste); druck('mehr', genauer); druck('ganz', () => { if (wahl) weg(); S.ganz(false, .25); });
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (ORGANE[id] && id !== wahl && S) { zustand('koerper'); S.dreht = false; organ(id); knopf(''); } });
function bedienung() {
  leuchte = leiste($('sys'), SYSTEME, id => { if (offen) return; ton.start(); ansicht(id); });
  finger($('gl'), { dreh: (x, y) => R?.drin ? R.I.dreh(x, y) : S.dreh(x, y), zoom: (f, x, y) => { if (R?.drin) return R.I.geh(f); S.frei_ = true; S.zoom(f, x, y); }, schieb: (x, y) => R?.drin ? 0 : S.schieb(x, y), tipp: (x, y) => { if (offen || performance.now() < sperre) return; ton.start(); if (z === 'start') return koerper(); if (z[0] === 'r') return R.tipp(x, y); if (z !== 'koerper') return; const id = S.treffer(x, y); if (id && id !== wahl) organ(id); else if (wahl) weg(); } });
}

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 12 : t.bottom + 2; const f = z === 'start' && !quer ? { x: W * .4, y: 62, w: W * .6, h: max(150, u.top - 64) } : quer ? { x: 0, y: 12, w: u.left, h: H - 24 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 2) }; S?.groesse(W, H, f); }
function bewege(dt) { if (blende) { const b = blende; b.t += dt; if (b.t > .28 && b.f) { const f = b.f; b.f = null; f(); } $('gl').style.opacity = b.t < .28 ? 1 - b.t / .28 : min(1, (b.t - .28) / .4); if (b.t > .7 && blende === b) { blende = null; $('gl').style.opacity = 1; } } R?.schritt(dt); if (!R?.drin) S?.schritt(dt); }
function zeichne() { if (R?.drin) R.male(); else S?.male(); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (document.hidden) return; if (!S.spar) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) S.spar = true; } if (offen) return; bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
(async () => {
  let n; try { n = await packung(await hol(new URL("koerper.bin",import.meta.url).href)); S = new Szene($('gl'), n); } catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Hier nicht möglich'; return; }
  bedienung(); $('los').disabled = false; start(); const id = location.hash.slice(1); if (ORGANE[id]) { zustand('koerper'); S.dreht = false; organ(id); knopf(''); } requestAnimationFrame(rahmen);
})();
