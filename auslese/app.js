// Ablauf: Man ist die Eule. Was übrig bleibt, bekommt Junge. Nichts schaltet von selbst weiter, solange etwas zu lesen ist, nichts wird gespeichert.
import { wer, namen as liste, auftritt, wischfest } from './hilfe.js';
import { oeffne, weit, heim } from './schluss.js';
import { anfang, junge, zahl, dunkel, kurve, bis, zufall } from './erbgut.js';
import { Feld } from './feld.js';
import { grund, verlauf, gene } from './tafelbild.js';
import { Ton } from './ton.js';
import { BILDER, ATLAS, STEINE } from './bilder.js';
const $ = i => document.getElementById(i), { min, max, exp, round } = Math, NB = '\u00a0', N = 20, SATT = 10, ton = new Ton();
let S, Z, pfad = [], F = { x: 0, y: 0, w: 1, h: 1 }, frei = null, uhr = 0, plan = [], bereit = true, seit = 0, feldHoehe = 0, amEnde = false, dann = null;
const VORTEIL = [1, .5, .2, .1, .05, .02, .01], GEN = 1500, TEILE = [[0, '0'], [1 / 3, '500'], [2 / 3, '1000'], [1, '1500']];
const K = { i: 0, alte: [], neu: null, t: 1, klein: false }, O = { alte: [], neu: null, t: 1 }; let geneT = 0;
const LANG = { lava: ['start', 'jagd', 'rest', 'bilanz', 'aus'], sand: ['sandstart'] }, ANTEIL = { start: 0, bilanz: .5, sandstart: .52, kurve: .74, echt: .84, gen: .9, anders: .96, aus: .3 };
const viele = (n, a) => n === 0 ? 'keine ' + a : n === 1 ? 'eine ' + a : n + NB + a, MAUS = n => n === 1 ? 'Maus' : 'Mäuse';

// Zustand: stufe, ort, liste (lebende Mäuse), reihe (dunkle je Generation), satt (gefangen)
const neu = () => ({ stufe: 'start', ort: 'lava', liste: anfang(N, 3).sort(() => Math.random() - .5), reihe: [3], satt: 0 });
function text() {
  const d = zahl(Z.liste), h = Z.liste.length - d, n = Z.reihe.length;
  switch (Z.stufe) {
    case 'start': return 'Du bist eine Eule und hast Hunger. Unter dir sitzen 20 Mäuse auf schwarzer Lava.';
    case 'jagd': return Z.satt ? (Z.satt > 6 ? 'Gleich bist du satt.' : 'Weiter! Nimm, was du zuerst siehst.') : n === 1 ? (Z.ort === 'lava' ? 'Tippe auf die Mäuse! Nach zehn bist du satt.' : 'Gleiche Eule, gleicher Hunger. Fang wieder zehn!') : 'Die Jungen sind groß, die Alten sind gestorben. Fang wieder zehn!';
    case 'rest': return `Satt! Übrig sind ${viele(h, 'helle')} und ${viele(d, 'dunkle')}. Sie bekommen Junge und vererben ihre Fellfarbe.`;
    case 'bilanz': { const a = Z.reihe[0], b = Z.reihe[n - 1]; if (Z.ort === 'lava') return b > a + 5 ? `Erst waren ${a} von 20 dunkel, jetzt ${b}. Keine Maus hat sich umgefärbt! Die hellen wurden nur öfter gefressen.` : `Erst waren ${a} von 20 dunkel, jetzt ${b}. Du hast oft dunkle gefangen. Echte Eulen sehen die hellen zuerst.`; return b < a - 3 ? `Hier werden die Mäuse heller: erst ${a} dunkle, jetzt ${b}. Welches Fell besser ist, entscheidet der Ort.` : `Erst waren ${a} von 20 dunkel, jetzt ${b}. Auf hellem Boden fallen dunkle Mäuse auf, aber du hast auch viele helle gefangen.`; }
    case 'aus': return 'Die letzte dunkle Maus ist weg. Jetzt kann keine dunkle mehr geboren werden. Ohne Unterschiede gibt es keine Auslese.';
    case 'sandstart': return 'Gleich neben der Lava ist der Boden hell. Hier leben zehn helle und zehn dunkle Mäuse. Was passiert hier?';
    case 'kurve': { const s = VORTEIL[K.i], g = bis(s); return !K.i ? 'Nur eine von 1000 Mäusen ist dunkel, hat aber doppelt so viele Junge. Und bei einem kleineren Vorteil?' : s > .01 ? `Nach ${g < 100 ? g : 'rund ' + round(g / 10) * 10} Generationen sind neun von zehn Mäusen dunkel. Geht es mit noch weniger?` : 'Selbst 1 % genügt! Es dauert rund 1000 Generationen. Für die Natur ist das kurz.'; }
    case 'echt': return 'Diese Mäuse gibt es wirklich, in der Wüste von Arizona. Auf der Lava waren 16 von 18 gefangenen dunkel, auf hellem Fels nur 1 von 11.';
    case 'gen': return 'Bei den dunklen ist ein Gen an vier Stellen verändert. So etwas entsteht durch Zufall, nicht weil die Maus es braucht.';
    case 'anders': return '750 km weiter leben auf anderer Lava auch dunkle Mäuse. Dort liegt es an einem anderen Gen. Dunkles Fell ist also zweimal entstanden.';
    case 'ohne': return 'Hier frisst niemand. Trotzdem schwankt die Farbe, aber nur durch Zufall: mal nach oben, mal nach unten.';
  }
}
const KNOPF = { start: 'Jagen', rest: 'Junge bekommen', aus: 'Noch einmal', sandstart: 'Jagen', echt: 'Warum sind sie dunkel?', gen: 'Und anderswo?', anders: 'Zum Schluss', ohne: 'Zum Abschluss' };
const WER = { bilanz: 'Natürliche Auslese: Charles Darwin und Alfred Russel Wallace, 1858', kurve: 'Zuerst so durchgerechnet: J. B. S. Haldane, 1924', gen: 'Gefunden: Michael Nachman, Hopi Hoekstra und Susan D’Agostino, 2003' };
function knopf() { if (Z.stufe === 'bilanz') return Z.ort === 'lava' ? 'Und auf hellem Boden?' : 'Wie schnell geht das?'; if (Z.stufe === 'kurve') return K.klein ? 'Gibt es das wirklich?' : ''; return KNOPF[Z.stufe] || ''; }
const fortschritt = () => Z.stufe in ANTEIL && !(Z.stufe === 'bilanz' && Z.ort === 'sand') ? ANTEIL[Z.stufe] : Z.stufe === 'bilanz' ? .7 : Z.stufe === 'ohne' ? null : Z.ort === 'lava' ? min(.46, .05 + .09 * (Z.reihe.length - 1) + (Z.stufe === 'rest' ? .05 : 0)) : min(.68, .55 + .05 * (Z.reihe.length - 1));

let satzJetzt = '';
function zeige() {
  const t = text(); if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } document.body.classList.toggle('idle', Z.stufe === 'start'); const jagd = Z.stufe === 'jagd', feld = ['jagd', 'rest', 'bilanz', 'aus'].includes(Z.stufe);
  wer(WER[Z.stufe] && !(Z.stufe === 'bilanz' && Z.ort === 'sand') ? WER[Z.stufe] : ''); $('leiste').hidden = !feld; $('fang').hidden = !jagd; $('rs').hidden = Z.stufe !== 'kurve';
  if (feld) { $('saeulen').innerHTML = Z.reihe.map(d => `<div><span class="h" style="flex:${N - d}"></span><span class="d" style="flex:${d}"></span><b>${d}</b></div>`).join(''); $('saeulen').setAttribute('aria-label', 'Dunkle Mäuse von 20, je Generation: ' + Z.reihe.join(', ')); }
  if (jagd) { $('punkte').innerHTML = Array.from({ length: SATT }, (_, i) => `<i${i < Z.satt ? ' class="an"' : ''}></i>`).join(''); $('wieviel').textContent = Z.satt + ' von ' + SATT; }
  if (Z.stufe === 'kurve') $('u').textContent = round(VORTEIL[K.i] * 100) + NB + '%';
  const e = $('eins'), k = knopf(); e.textContent = k || NB; e.hidden = jagd; e.style.visibility = k ? '' : 'hidden'; $('noch').hidden = Z.stufe !== 'ohne'; $('noch').textContent = 'Neu auslosen'; $('zurueck').hidden = Z.stufe === 'start' || Z.stufe === 'ohne'; $('haupt').style.display = ''; for (const b of [e, $('noch')]) b.setAttribute('aria-disabled', !bereit);
  if (jagd) $('fang').prepend($('zurueck')); else $('haupt').prepend($('zurueck')); weit($('unten'), fortschritt()); platz();
}
function platz() {
  if (S) S.sperre = [...document.querySelectorAll('a,#ton')].filter(e => !e.closest('#unten,#karte')).map(e => e.getBoundingClientRect()).filter(r => r.width);      // unter den Knöpfen sitzt keine Maus
  const w = innerWidth, h = innerHeight, ut = $('unten'), jagdzeit = ['jagd', 'rest', 'bilanz', 'aus', 'sandstart'].includes(Z.stufe); ut.style.minHeight = ''; const r0 = ut.getBoundingClientRect(), quer = r0.left > w * .3; if (!jagdzeit) feldHoehe = 0; else { feldHoehe = max(feldHoehe, r0.height); if (!quer) ut.style.minHeight = feldHoehe + 'px'; }
  const u = ut.getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), flach = quer && h <= 520, ti = $('titel').getBoundingClientRect(), o = Z.stufe === 'start' && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 60, l = flach ? (Z.stufe === 'kurve' || Z.stufe === 'ohne' ? 112 : 64) : 0; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6; if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
const kopie = z => ({ ...z, liste: [...z.liste], reihe: [...z.reihe] });
// Neue Stufe. kommen: Mäuse laufen herein. merken: für „Zurück“
function geh(z, { kommen = false, merken = true, stehen = false } = {}) {
  Z = z; if (merken) pfad.push(kopie(z)); plan = []; S.nah = ['echt', 'gen', 'anders'].includes(z.stufe); S.wechsle(z.ort); if (z.stufe === 'gen' || z.stufe === 'anders') geneT = 0; if (z.stufe === 'kurve') kurveNeu(); zeige(); if (S.nah || z.stufe === 'kurve') { S.maeuse = []; return; } const a = () => { Object.assign(F, frei); S.groesse(innerWidth, innerHeight, F); }; if (!stehen) { a(); S.setze(z.liste, kommen); if (kommen) ton.trippel(); }
}
function los() {
  if (!bereit || !knopf()) return; ton.start(); const z = kopie(Z); switch (Z.stufe) {
    case 'start': case 'sandstart': z.stufe = 'jagd'; z.satt = 0; return geh(z, { stehen: true });
    case 'rest': { S.gehen(); z.liste = junge(z.liste, N); const d = zahl(z.liste); z.reihe.push(d); z.satt = 0; const n = z.reihe.length, ab = n > 7; z.stufe = z.ort === 'lava' ? (!d ? 'aus' : d >= 15 || ab ? 'bilanz' : 'jagd') : d <= 4 || n > 4 ? 'bilanz' : 'jagd'; if (z.stufe === 'bilanz') setTimeout(() => ton.fertig(), 900); geh(z, { kommen: true }); if (z.stufe !== 'jagd') auftritt($('eins')); return; }
    case 'aus': return geh(neu());
    case 'bilanz': if (z.ort === 'lava') { const l = anfang(N, 10); l.slice(0, 2).forEach(m => { m.g = [1, 1]; }); return geh({ stufe: 'sandstart', ort: 'sand', liste: l, reihe: [10], satt: 0 }); } return geh({ ...z, stufe: 'kurve' });
    case 'kurve': return geh({ ...z, stufe: 'echt' }); case 'echt': return geh({ ...z, stufe: 'gen' }); case 'gen': return geh({ ...z, stufe: 'anders' }); case 'anders': return abschluss(); case 'ohne': Z = pfad.at(-1); S.nah = 1; zeige(); return abschluss();
  }
}
function zurueck() { ton.start(); if (Z.stufe === 'jagd' && Z.satt) return geh(kopie(pfad.at(-1)), { merken: false }); pfad.pop(); const z = pfad.at(-1); if (z) geh(kopie(z), { merken: false }); }
function jage(px, py) {
  if (Z.stufe === 'start' || Z.stufe === 'sandstart') { const e = S.treffer(px, py); if (!e) return; los(); } if (Z.stufe !== 'jagd' || Z.satt + S.schatten.length >= SATT) return; ton.start(); const e = S.treffer(px, py), p = S.welt(px, py); if (!e) { for (const m of S.maeuse) if (!m.lauf && !m.beute && Math.hypot(m.x - p[0], m.y - p[1]) < 17) S.huepf(m, p); return; }
  ton.hauch(); const z = Z; S.greif(e, () => { if (Z !== z) return; Z.liste.splice(Z.liste.indexOf(e.m), 1); Z.satt++; for (const m of S.maeuse) if (!m.lauf && !m.beute && m !== e && Math.hypot(m.x - e.x, m.y - e.y) < 15) S.huepf(m, [e.x, e.y]); if (Z.satt >= SATT) spaeter(.9, () => { geh({ ...Z, stufe: 'rest' }, { stehen: true }); auftritt($('eins')); }); zeige(); });
}
// ---------- Kurve ----------
function kurveNeu() { K.neu = kurve(VORTEIL[K.i], GEN); K.t = 0; }
$('reg').oninput = () => { ton.start(); $('rs').querySelector('.schieb').hidden = true; $('reg').classList.remove('ruft'); const i = +$('reg').value; if (i === K.i) return; if (!K.alte.some(a => a.i === K.i)) K.alte.push(Object.assign(kurve(VORTEIL[K.i], GEN), { i: K.i })); K.i = i; kurveNeu(); const w = K.klein; if (i === 6) K.klein = true; zeige(); if (K.klein && !w) auftritt($('eins')); };
function losen() { ton.start(); if (O.neu) O.alte.push(O.neu); if (O.alte.length > 7) O.alte.shift(); O.neu = zufall(N, 40); O.t = 0; }
$('noch').onclick = losen;

// ---------- Tafeln ----------
const DNA = '<path d="M14 4q0 10 10 20t10 20M34 4q0 10-10 20T14 44"/><path d="M16 11h16M16 37h16" stroke="#ffc52e"/>', FELL = '<path d="M6 34q2-16 18-16 9 0 15 8l4 5q-2 4-9 4H11"/><path d="M6 33q-4-6 2-13" /><circle cx="35" cy="27" r="1.500" fill="#9fd0ff"/><circle cx="29" cy="18" r="4"/>', WUERFEL = '<path d="M9 9h30v30H9z"/><g fill="#ffc52e" stroke="none"><circle cx="17" cy="17" r="3"/><circle cx="31" cy="17" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="17" cy="31" r="3"/><circle cx="31" cy="31" r="3"/></g>';
const SCHLUSS = { frage: 'Kann sich eine Tierart verändern, ohne dass es jemand will?', antwort: 'Ja. Wer besser passt, hat mehr Junge.', punkte: [[WUERFEL, 'Durch Zufall sind nicht alle Mäuse gleich.'], [DNA, 'Wer überlebt, vererbt sein Fell weiter.'], [FELL, 'So ändert sich die Art, nicht die einzelne Maus.']], mehr: [['ohne', 'Und ohne Eule?'], ['mehr', 'Wer und woher?'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.fertig(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, ohne: () => raus(() => { Z = { ...Z, stufe: 'ohne' }; S.nah = false; O.alte = []; O.neu = null; for (let i = 0; i < 3; i++) O.alte.push(zufall(N, 40)); losen(); zeige(); }), mehr: herkunft, vorn: () => raus(() => { pfad = []; K.i = 0; K.alte = []; K.klein = false; $('reg').value = 0; geh(neu()); }) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
function herkunft() { tafel('Wer hat es entdeckt?', liste([['1858', 'Charles Darwin und Alfred Russel Wallace', 'kommen unabhängig voneinander auf die natürliche Auslese. Am 1. Juli werden ihre Texte in London zusammen vorgelesen.'], ['1859', 'Charles Darwin', 'veröffentlicht sein Buch „Über die Entstehung der Arten“.'], ['1924', 'J. B. S. Haldane', 'rechnet aus, wie schnell Auslese eine Tierart verändert.'], ['1947', 'Lee R. Dice', 'zeigt mit Eulen und Hirschmäusen: Eulen erkennen auch nachts, welche Maus sich vom Boden abhebt.'], ['2003', 'Michael Nachman, Hopi Hoekstra und Susan D’Agostino', 'finden das Gen für das dunkle Fell der Lava-Mäuse.'], ['2019', 'Rowan Barrett und andere', 'setzen Hirschmäuse in Freigehege. Auf dunklem und auf hellem Boden verschwinden die auffälligen öfter.']]), 'Was ist belegt?', belegt); }
function belegt() { tafel('Was ist belegt?', '<ul><li>Felsentaschenmäuse in Arizona: 16 von 18 Mäusen auf der Lava waren dunkel, auf hellem Fels 10 von 11 hell. Dunkel setzt sich bei der Vererbung durch. In New Mexico, 750 km entfernt, liegt es nicht an diesem Gen (Nachman und andere, PNAS 2003). Wir kennen diese Arbeit nur aus Auszügen. Wo genau die vier Stellen im Gen liegen, müssen wir noch nachprüfen.</li><li>Dass Eulen hier die Fellfarbe auslesen, ist gut begründet, aber an diesen Mäusen nicht direkt beobachtet. Der Eulenversuch von Dice lief mit Hirschmäusen.</li><li>Vereinfacht: So viele Mäuse sitzen nie so dicht beieinander. Eine Eule frisst auch nicht jedes Mal genau die Hälfte. Bei uns leben Eltern und Junge nie gleichzeitig.</li><li>Echt: Welche Anlagen ein Junges erbt, wird bei jeder Maus ausgelost.</li><li>Die Kurve ist gerechnet, für eine sehr große Gruppe und ohne Zufall.</li><li>Boden und Mäuse sind eigene Computerbilder, keine Fotos.</li></ul>', 'Zum Abschluss', abschluss); }
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const d = min(.1, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(d); male(); }
function bewege(dt) { uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; S.groesse(innerWidth, innerHeight, F); S.schritt(dt); if (Z.stufe === 'jagd' || Z.stufe === 'start' || Z.stufe === 'rest' || Z.stufe === 'sandstart') S.regung(dt); K.t = min(1, K.t + dt / 2.2); O.t = min(1, O.t + dt / 3); geneT = min(2, geneT + dt / 1.6); }
const alle = {};
function schilder(orte) { const feld = $('schilder'); for (const n in orte) if (!alle[n]) feld.append(alle[n] = Object.assign(document.createElement('div'), { className: 'sch', textContent: n })); for (const n in alle) { const o = orte[n], e = alle[n]; e.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, o[0]))}px,${max(F.y + 14, min(F.y + F.h - 14, o[1]))}px) translate(-50%,-50%)`; } }
function male() {
  const x = S.x; if (Z.stufe === 'kurve' || Z.stufe === 'ohne') { x.setTransform(S.d, 0, 0, S.d, 0, 0); grund(x, S.w, S.h); if (Z.stufe === 'kurve') verlauf(x, F, K.alte.filter(a => a.i !== K.i), K.neu, K.t, TEILE); else verlauf(x, F, O.alte, O.neu, O.t, [[0, '0'], [.5, '20'], [1, '40']]); } else S.male(); if ((Z.stufe === 'gen' || Z.stufe === 'anders') && $('karte').hidden) gene(x, F, Z.stufe === 'anders', Z.stufe === 'anders' ? 2 : geneT);
  let o = {}; if ($('karte').hidden) { if (Z.stufe === 'start') { const t = (f, n) => { const e = S.maeuse.filter(e => dunkel(e.m) === f && !e.lauf).sort((a, b) => Math.hypot(a.zx - 100, a.zy - 90) - Math.hypot(b.zx - 100, b.zy - 90))[0]; if (e) { const p = S.bild(e.x, e.y); o[n] = [p[0], p[1] - 7.5 * S.s]; } }; t(false, 'helle Maus'); t(true, 'dunkle Maus'); } if (Z.stufe === 'echt' && S.nahK) { const [X, Y, k] = S.nahK, p = S.b.nahOrt; o['helles Fell'] = [X + p[0][0] * k, Y + p[0][1] * k]; o['dunkles Fell'] = [X + p[1][0] * k, Y + p[1][1] * k]; } } schilder(o);
}
$('eins').onclick = los; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
wischfest($('gl')); $('gl').addEventListener('pointerdown', e => { if (e.isPrimary && $('karte').hidden) jage(e.clientX, e.clientY); });
addEventListener('resize', () => { feldHoehe = 0; platz(); Object.assign(F, frei); });

// ---------- Start ----------
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
const lade = u => new Promise((g, n) => { const i = new Image(); i.onload = () => g(i); i.onerror = n; i.src = u; });
try { const [lava, maeuse] = await Promise.all([lade(BILDER.lava), lade(BILDER.maeuse)]), b = { lava, maeuse, nahOrt: BILDER.nahOrt }; S = new Feld($('gl'), b, ATLAS, STEINE); $('eins').disabled = false; geh(neu()); requestAnimationFrame(frame); for (const n of ['sand', 'nah']) b[n] = lava, lade(BILDER[n]).then(i => { b[n] = i; }); } catch { $('eins').hidden = true; $('satz').innerHTML = '<p>Die Bilder laden hier nicht. Bitte lade die Seite neu.</p>'; }
