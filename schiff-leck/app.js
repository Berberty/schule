// Ablauf: ein Leck bei offenen Türen, dasselbe bei geschlossenen, selbst versenken, Löschwasser auf dem Autodeck, dasselbe mit Mittelwand, Abschluss. Freiwillig: alles selbst einstellen.
// Kein Satz wechselt von selbst: Was geschieht, zeigen Bild und Zahlen, der nächste Satz kommt erst auf einen Tipp. An Bord ist nie jemand.
import { auftritt, wer } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { Schiff } from './rechnung.js';
import { SCHOTT, DECK, OBEN, halb, kiel, KL } from './rumpf.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random, sign, PI, cos, sqrt } = Math, NB = '\u00a0', ton = new Ton(), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
let S, s, art = 'start', i = 0, zeit = 0, schnell = false, treffer = [], tipps = [], ende = null, endeSeit = 0, merke = {}, danach = '', gekippt = 0, ruhe = 0, kippcm = 70, letzter = '', knarr = 0, frei0 = { tueren: true, huelle: false, mitte: false, pumpen: false, seite: false };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
const ZAHL = ['kein', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben'], voll = () => s.raum.slice(0, 7).filter(r => r.w > r.voll * .25).length, tausend = x => String(round(x)).replace(/\B(?=(\d{3})+$)/g, NB);

// ---------- Was steht wann da: [Satz, gelb, blau] ----------
function inhalt() {
  if (danach) return [danach, art === 'start' ? 'Leck schlagen' : 'Noch ein Leck', art === 'mehr' ? 'Weiter' : art === 'frei' ? 'Neue Fähre' : ''];
  if (art === 'start') return ['Eine leere Versuchsfähre, ferngesteuert. Tippe auf den Rumpf und schlage ein Leck!', 'Leck schlagen'];
  if (art === 'offen') return [
    [`Das Loch misst ${merke.m2}${NB}Quadratmeter. Jede Sekunde strömen rund ${merke.wannen}${NB}Badewannen voll Wasser herein.`, 'Weiter'],
    ['Zwischen den Räumen stehen die Türen offen. Darum füllt sich einer nach dem anderen.', 'Weiter'],
    ['Das Wasser macht die Fähre schwerer. Sie taucht tiefer ein. Ist der ganze Rumpf unter Wasser, wächst der Auftrieb nicht mehr.', ende ? 'Was ist passiert?' : schnell ? 'Türen schließen' : 'Schneller'],
    [merke.kenter ? `Ein einziges Loch genügte. Nach ${merke.min}${NB}Minuten lief das Wasser auf eine Seite und warf sie um.` : `Ein einziges Loch genügte. Nach ${merke.min}${NB}Minuten lag sie am Grund.`, 'Türen schließen', 'Nochmal']][i];
  if (art === 'zu0') return ['Dieselbe Fähre, dieselbe Stelle. Aber jetzt sind alle Türen zu. Grüne Lampen zeigen es an.', 'Dasselbe Leck schlagen'];
  if (art === 'zu') return [
    ['Nur ein Raum läuft voll. Seine Wände halten das Wasser auf.', 'Weiter'],
    ['Sie sinkt ein Stück tiefer und verdrängt dabei mehr Wasser. Das trägt sie wieder. Sie schwimmt!', 'Mehr Lecks', 'Nochmal']][i];
  if (art === 'mehr') return ende ? i ? [grund() + (merke.n > 1 ? ` ${gross(ZAHL[merke.n])} volle Räume waren zu viel.` : ''), 'Weiter', 'Nochmal'] : [letzter, 'Was ist passiert?'] : [letzter || 'Die Türen bleiben zu. Wie viele Lecks hält sie aus, und wo ist es am schlimmsten? Tippe!', tipps.length ? 'Noch ein Leck' : 'Leck schlagen', tipps.length ? 'Weiter' : ''];
  if (art === 'deck') return !merke.an ? ['Ein anderer Tag, kein Leck. Auf dem Autodeck läuft die Löschanlage, aber die Abflüsse sind verstopft.', 'Wasser marsch!'] : ende && i ? [`Gekentert! Rund ${round(kippcm / 5) * 5}${NB}Zentimeter Wasser genügten. Erst neigte sie sich, dann rutschten auch noch die Autos.`, 'Wand einbauen', 'Nochmal']
    : [s.hahn || gekippt || s.fracht.rutscht ? 'Das Wasser läuft immer zur tieferen Seite. Dort zieht es die Fähre noch weiter hinunter.' : 'Die Löschanlage ist aus. Aber das Wasser bleibt oben' + (abs(s.winkel) > 4 ? ', und die Fähre bleibt schief.' : '.'), ende ? 'Was ist passiert?' : schnell ? 'Wand einbauen' : 'Schneller', gekippt ? '' : s.hahn ? 'Wasser aus' : 'Wasser an'];
  if (art === 'mitte') return !merke.an ? ['Dieselbe Fähre, aber eine Wand teilt das Autodeck der Länge nach.', 'Gleich viel Wasser'] : ['Jetzt kann das Wasser nur noch halb so weit zur Seite laufen. Dadurch kippt es die Fähre viermal schwächer.', 'Zum Schluss', 'Nochmal'];
  if (art === 'frei') return ende ? i ? [grund() + ' ' + rat(), 'Neue Fähre', 'Abschluss'] : [letzter || 'Jetzt geht es schnell.', 'Was ist passiert?'] : [letzter || 'Rüste die Fähre aus, wie du willst. Dann schlage Lecks!', tipps.length ? 'Noch ein Leck' : 'Leck schlagen', tipps.length || s.deckcm > 2 ? 'Neue Fähre' : 'Abschluss'];
  return [''];
}
const gross = t => t[0].toUpperCase() + t.slice(1);
function grund() { const k = ende || {}; if (k.art === 'kippt') return 'Sie ist gekentert: Das Wasser lief auf eine Seite und warf sie um.'; return k.trimm > 6 ? 'Sie ging über das Heck unter. Dort lief auch das Autodeck voll.' : k.trimm < -6 ? 'Sie ging über den Bug unter. Dort lief auch das Autodeck voll.' : 'Sie ging unter, weil sie zu schwer wurde.'; }
function rat() { if (!frei0.tueren) return 'Mit geschlossenen Türen wären andere Räume trocken geblieben.'; if (s.deckcm > 20 && !frei0.mitte && !tipps.length) return 'Probiere es mit der Mittelwand.'; if (!frei0.huelle && tipps.length) return 'Mit Doppelwand läuft nur der schmale Zwischenraum voll. Probiere es!'; return 'Auch der beste Schutz hat Grenzen.'; }
let satzJetzt = '', stand = '';
const WER = () => art === 'offen' && i >= 2 ? 'Auftrieb: Archimedes, um 250 v. Chr.' : art === 'zu' ? 'Dichte Querwände: China, vor rund 900 Jahren' : (art === 'deck' || art === 'mitte') && merke.an ? 'Kippen berechnet: Bouguer 1746, Euler 1749' : '';
function zeige(neu) {
  const [t, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start'; wer(WER());
  const wasser = art === 'deck' || art === 'mitte'; $('werte').hidden = art === 'start' || art === 'zu0' || (wasser && !merke.an); $('wahl').hidden = art !== 'frei' || (ende && i > 0); if (art === 'frei') for (const b of $('wahl').children) b.setAttribute('aria-pressed', b.dataset.w === 'hahn' ? s.hahn > 0 : frei0[b.dataset.w]);
  weit($('unten'), art === 'frei' ? null : { start: 0, offen: .1 + .05 * i, zu0: .3, zu: .36 + .04 * i, mehr: .5, deck: merke.an ? .72 : .66, mitte: merke.an ? .95 : .85 }[art]); platz(); if (neu && gold) auftritt(e);
}
const setze = (k, t) => { if ($(k).textContent !== t) $(k).textContent = t; };
function werte() {
  const wasser = art === 'deck' || art === 'mitte', w = abs(s.winkel) % 360, neig = round(w > 180 ? 360 - w : w) + '°', uhr = wasser ? (s.geloescht || 0) / 4.5 : s.zeit / 60; setze('n1', 'Zeit'); setze('w1', (uhr < 10 ? uhr.toFixed(1).replace('.', ',') : round(uhr)) + NB + 'min'); setze('n3', 'Neigung'); setze('w3', neig);
  if (wasser || (art === 'frei' && !tipps.length && s.hahn)) { setze('n2', 'Wasser auf Deck'); setze('w2', round(s.deckcm) + NB + 'cm'); } else { setze('n2', 'Wasser im Schiff'); setze('w2', tausend(s.wasser / 10 | 0 ? round(s.wasser / 10) * 10 : 0) + NB + 't'); }
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && H <= 520, l = flach ? 60 : 0, o = art === 'start' && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, d = quer ? H - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, d - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Fähren und Lecks ----------
function neu(o = {}) { s = new Schiff(o); S.neu(s); treffer = []; tipps = []; ende = null; danach = ''; letzter = ''; gekippt = 0; ruhe = 0; schnell = false; zeit = 0; i = 0; knarr = 0; }
const seite = () => cos(S.soll.a) < 0 ? -1 : 1;
function loch(x, y, z, r) {                                                     // schlägt das Loch, gibt zurück, welche Räume es öffnet
  ton.start(); const se = sign(z) || 1; r = min(r, OBEN - .25 - y, max(.35, y - kiel(x) - .1)); const A = PI * r * r, n = s.schlage(x, y, se * halb(x, y), A); S.loch(x, y, se * halb(x, y), r, s); ton.leck(); if (navigator.vibrate) navigator.vibrate(60); tipps.push([x, y, se, r]); treffer.push(...n); return n;
}
const zufall = () => .62 + .3 * random();
function zielen(x, y) { const k = [-33, ...SCHOTT, 33]; for (let j = 0; j < 7; j++) if (x >= k[j] && x < k[j + 1]) x = KL(x, k[j] + 1.3, k[j + 1] - 1.3); return [KL(x, -31, 29.5), min(y, DECK - 1.1)]; }      // im Hauptteil trifft das erste Leck immer genau einen Raum
function erstes(x, y, z) {
  if (s.hoehe(x, y, z) > -.35) { danach = s.hoehe(x, y, z) > .9 || y > DECK ? 'Hier oben läuft nichts hinein. Tippe tiefer, unter die Wasserlinie!' : 'Knapp über dem Wasser. Tippe noch etwas tiefer!'; ton.start(); ton.blech(.5); return zeige(); }
  [x, y] = zielen(x, y); y = KL(y, kiel(x) + 1, 2.5); danach = ''; const r = zufall() + .1; loch(x, y, z, r); merke = { ort: [x, y, sign(z) || 1, r] }; rechneLoch(); art = 'offen'; i = 0; zeit = 0; S.sicht('leck', sign(z) || 1, x); zeige();
}
function rechneLoch() { const A = s.leck.reduce((a, l) => a + l.A, 0), q = s.leck.reduce((a, l) => a + .6 * l.A * sqrt(19.62 * max(.05, -s.hoehe(l.x, l.y, l.z))), 0); merke.m2 = A.toFixed(1).replace('.', ','); merke.wannen = max(5, round(q / .15 / 5) * 5); }
function leck(x, y, z) {                                                        // weitere Lecks: ein Satz dazu, was dieses Loch bewirkt
  const vorher = new Set(treffer.map(l => l.a)), h = s.hoehe(x, y, z); x = KL(x, -31.8, 31.3); y = KL(y, kiel(x) + .8, OBEN - 1.1); const n = loch(x, y, z, zufall()), raeume = [...new Set(n.map(l => l.a))], unten = raeume.filter(a => a < 7), deck = raeume.some(a => s.auto.includes(s.raum[a])), zw = raeume.some(a => s.raum[a].seite), alle = new Set(treffer.map(l => l.a).filter(a => a < 7)).size;
  if (h > .2) letzter = deck && !unten.length ? 'Ein Loch am Autodeck, über dem Wasser. Noch läuft nichts hinein. Aber wenn sie tiefer sinkt?' : 'Über dem Wasser läuft noch nichts hinein. Sinkt sie tiefer, wird auch dieses Loch gefährlich.';
  else if (zw) letzter = 'Nur die äußere Wand ist offen. Das Wasser bleibt im schmalen Zwischenraum.'; else if (unten.length > 1 && unten.some(a => !vorher.has(a))) letzter = 'Genau auf eine Wand getroffen! Ein Loch, und zwei Räume laufen voll.'; else if (unten.length && unten.every(a => vorher.has(a))) letzter = 'Dieser Raum hatte schon ein Loch. Mehr als voll wird er nicht.'; else if (!s.tueren) letzter = 'Die Türen stehen offen. Das Wasser läuft durch alle Räume.';
  else letzter = alle < 2 ? 'Ein Raum läuft voll. Das hält sie aus.' : alle === 2 ? 'Zwei Räume sind offen. Auch das müssen viele Fähren aushalten können.' : `${gross(ZAHL[alle])} Räume sind offen. Ob der Auftrieb noch reicht?`; zeige();
}
function zufallsleck() { const z = seite(), offen = [0, 1, 2, 3, 4, 5, 6].filter(a => !treffer.some(l => l.a === a)), g = [-33, ...SCHOTT, 33], a = offen.length ? offen[Math.floor(random() * offen.length)] : 3, x = g[a] + (g[a + 1] - g[a]) * (.3 + .4 * random()), y = max(kiel(x) + 1, 1.1 + 1.3 * random()); return [x, y, z * halb(x, y)]; }
function tippe(px, py) { const t = S.treffer(px, py); if (!t || !$('karte').hidden) return; if (art === 'start') return erstes(...t); if ((art === 'mehr' || art === 'frei') && !ende && tipps.length < 9) leck(...t); }

// ---------- Schritte ----------
function start() { neu({ tueren: false }); art = 'start'; merke = {}; S.sicht('seite'); zeige(); }
function zu0() { const m = merke.ort || [-1, 2, 1, .85]; neu({ tueren: false }); merke = { ort: m }; art = 'zu0'; S.sicht('seite', m[2]); setTimeout(() => { if (art === 'zu0') ton.tuer(); }, 500); s.tueren = true; zeige(); }
function mehr() { const m = merke; neu({ tueren: true }); merke = m; art = 'mehr'; S.sicht('seite'); zeige(); }
function deck() { const m = merke.ort; neu({ tueren: true }); merke = { ort: m }; s.zeitraffer = 3; s.hang = -seite(); art = 'deck'; S.sicht('bug'); zeige(); }
function mitte() { const m = merke.ort; neu({ tueren: true, mitte: true }); merke = { ort: m }; s.zeitraffer = 3; s.hang = -seite(); art = 'mitte'; S.sicht('bug'); zeige(); }
function freiAn(alt) { const o = frei0, l = alt ? [...tipps] : [], h = alt && s.hahn; neu({ tueren: o.tueren, mitte: o.mitte, huelle: o.huelle, pumpen: o.pumpen, seite: o.seite ? seite() : 0, abfluss: false }); merke = {}; art = 'frei'; S.sicht(alt ? '' : 'seite'); for (const t of l) loch(...t.slice(0, 2), t[2], t[3]); if (h) s.hahn = 9; if (l.length) letzter = 'Dieselben Lecks, andere Fähre. Vergleiche!'; zeige(); }
function los() {
  if ($('los').style.visibility === 'hidden') return; ton.start();
  if (art === 'start') { const z = seite(), x = [-10, -1, 9][Math.floor(random() * 3)] + random() * 3 - 1.5; return erstes(x, 1.7 + random() * .6, z * 7.4); }
  if (art === 'offen') { S.sicht(i ? 'seite' : 'tueren', merke.ort[2], merke.ort[0]); if (i === 2 && !ende) { if (!schnell) { schnell = true; return zeige(); } return zu0(); } if (i === 3) return zu0(); if (ende && i < 2) i = 2; i++; return zeige(); }
  if (art === 'zu0') { const [x, y, z, r] = merke.ort; loch(x, y, z, r); art = 'zu'; i = 0; S.sicht('tueren', z, x); return zeige(); } if (art === 'zu') { if (i++) return mehr(); S.sicht('seite', merke.ort[2]); return zeige(); }
  if (art === 'mehr' || art === 'frei') { if (ende) { if (i) return art === 'mehr' ? deck() : freiAn(); i = 1; return zeige(); } if (tipps.length > 8) return; return leck(...zufallsleck()); }
  if (art === 'deck') { if (!merke.an) { merke.an = true; s.hahn = 14; return zeige(); } if (ende) { if (i) return mitte(); i = 1; return zeige(); } if (schnell) return mitte(); schnell = true; if (!gekippt) s.hahn = 26; return zeige(); }
  if (art === 'mitte') { if (!merke.an) { merke.an = true; s.hahn = 26; return zeige(); } return abschluss(); }
}
function noch() { ton.start(); if (art === 'offen') return start(); if (art === 'zu') return zu0(); if (art === 'mehr') return ende ? mehr() : deck(); if (art === 'deck') { if (ende) return deck(); s.hahn = s.hahn ? 0 : schnell ? 26 : 14; return zeige(); } if (art === 'mitte') return mitte(); if (art === 'frei') return $('noch').textContent === 'Neue Fähre' ? freiAn() : abschluss(); }
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (art === 'offen') { if (!i) return start(); i--; S.sicht(['leck', 'tueren', 'seite'][i], merke.ort[2], merke.ort[0]); return zeige(); } if (art === 'zu0') return start(); if (art === 'zu') { if (!i) return zu0(); i--; S.sicht('tueren', merke.ort[2], merke.ort[0]); return zeige(); } if (art === 'mehr') return tipps.length ? mehr() : zu0(); if (art === 'deck') return merke.an ? deck() : mehr(); if (art === 'mitte') return merke.an ? mitte() : deck(); if (art === 'frei') abschluss(); }
for (const [w, t, g] of [['tueren', 'Türen zu'], ['huelle', 'Doppelwand'], ['mitte', 'Mittelwand'], ['pumpen', 'Pumpen'], ['hahn', 'Löschwasser', 1], ['seite', 'Ladung schief', 1]]) { const b = Object.assign(document.createElement('button'), { textContent: t, className: g ? 'gefahr' : '' }); b.dataset.w = w; $('wahl').append(b); b.onclick = () => { ton.start(); if (w === 'hahn') { s.hahn = s.hahn ? 0 : 9; return zeige(); } frei0[w] = !frei0[w]; if (ende) return freiAn(true); if (w === 'tueren') { s.tueren = frei0.tueren; ton.tuer(); return zeige(); } if (w === 'pumpen') { s.pumpen = frei0.pumpen; if (frei0.pumpen) letzter = 'Jede Pumpe schafft eine halbe Badewanne in der Sekunde. Ob das reicht?'; return zeige(); } freiAn(true); }; }

// ---------- Karten ----------
const SCHLUSS = { frage: 'Wann geht ein Schiff unter?', antwort: 'Wenn es zu schwer wird oder wenn es kippt.', punkte: [['<path d="M6 27h36l-6 12H12z"/><path d="M24 3v13M19 11l5 5 5-5"/><path d="M24 46V33M19 38l5-5 5 5" stroke="#7ff0a8"/>', 'Der Auftrieb ist so groß wie das Gewicht des verdrängten Wassers.'], ['<path d="M4 16h40l-5 22H9z"/><path d="M17 16v22M31 16v22" stroke="#7ff0a8"/><path d="M18 28h12v9H18z" fill="#4f9aff" stroke="none"/>', 'Dichte Querwände: Ein Raum läuft voll, die anderen tragen.'], ['<g transform="rotate(16 24 24)"><path d="M8 12h32v24H8z"/><path d="M24 12v24" stroke="#7ff0a8"/></g><path d="M12 42q12-6 24 0" stroke="#ff9d4a"/>', 'Wasser, das hin und her laufen kann, wirft ein Schiff um.']], mehr: [['frei', 'Selbst einstellen'], ['echt', 'Was ist belegt?']] };
function abschluss() { if (art === 'frei' || !s || ende) { neu({ tueren: true }); merke = {}; art = 'zu0'; S.sicht('seite'); zeige(); merke.nach = true; } s.hahn = 0; ton.gut(); oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, frei: () => { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); freiAn(); }, echt }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); merke.nach ? mitte() : zeige(); }
function echt() { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', 'Was ist belegt?'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li><b>Auftrieb:</b> Ein Körper wird mit genau der Kraft nach oben gedrückt, die das verdrängte Wasser wiegt. Das fand Archimedes um 250 v. Chr.</li><li><b>Querwände:</b> Ein Frachtschiff aus der Song-Zeit, 1974 in der Bucht von Quanzhou gefunden, hatte schon dichte Querwände. Ein chinesisches Buch beschrieb sie um 1119. Heute schreiben internationale Regeln vor, dass ihre Türen auf See geschlossen bleiben, mit wenigen Ausnahmen (SOLAS).</li><li><b>Kippen:</b> Pierre Bouguer und Leonhard Euler fanden um 1746 und 1749 unabhängig voneinander, wann ein Schiff sich wieder aufrichtet.</li><li><b>Wasser auf dem Autodeck:</b> In Nordeuropa müssen Autofähren seit einem Abkommen von 1996 auch mit bis zu 50${NB}Zentimetern Wasser auf dem beschädigten Autodeck schwimmen können. 2010 neigte sich eine Fähre im Ärmelkanal, weil Löschwasser nicht ablaufen konnte (britische Untersuchungsstelle MAIB).</li></ul><h3>Was haben wir vereinfacht?</h3><ul><li>Auftrieb, Gewicht, Neigung und Wasserstände rechnet die Seite wirklich aus, für 43 Schnitte durch den Rumpf. Jede Fähre schaukelt etwas anders, darum endet kein Versuch genau gleich.</li><li>Die Fähre ist erfunden: 66${NB}Meter lang, rund 2${NB}400${NB}Tonnen schwer. Öffnungen, Bremsung im Wasser und Reibung der Autos sind geschätzt.</li><li>Das Volllaufen zeigen wir im Zeitraffer, das Kippen fast in echter Geschwindigkeit. Die Uhr zählt die wirkliche Zeit.</li><li>Für die Löschanlage nehmen wir 5${NB}Liter je Minute und Quadratmeter an.</li><li>Der Aufbau trägt nicht mit, eingeschlossene Luft entweicht, und Wellen gibt es kaum.</li></ul><div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true }); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(min(.06, ganz)); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  zeit += dt; const k = 1 - exp(-dt * 6); for (const n of ['x', 'y', 'w', 'h']) F[n] += (frei[n] - F[n]) * k;
  const deckArt = art === 'deck' || art === 'mitte', wi = abs(s.winkel); if (!deckArt) s.zeitraffer = wi > 22 || abs(s.vp) > .07 ? 4 : (schnell ? 34 : 14); if (s.hahn) { if (art === 'mitte' && s.deckcm >= kippcm) { s.hahn = 0; } if (s.deckcm > 150) s.hahn = 0; } s.deckL = s.auto.reduce((a, r) => a + r.w, 0);
  s.schritt(dt); for (const e of [...s.stoesse.splice(0), ...(s.fracht?.stoesse.splice(0) || [])]) { if (e.art === 'grund') { ton.grund(); S.ruettel = .35; } else ton.blech(e.kraft); }
  s.strom = (s.strom ?? 9) + ((s.zufluss || 0) - (s.strom ?? 9)) * dt / 2.5; ruhe = tipps.length && !ende && abs(s.strom) < .9 && abs(s.vp) < .03 && abs(s.winkel) < 50 ? ruhe + dt : 0;
  knarr -= dt; if (knarr < 0 && (abs(s.vp) > .03 || s.zufluss > 2)) { ton.knarr(); knarr = 1.5 + random() * 3; }
  if (!ende) { if (wi > 62) { if (!gekippt) { gekippt = zeit; merke.kenter = true; merke.min = round(s.zeit / 60); if (art === 'deck') s.hahn = 0; } } else if (art === 'deck' && wi < 45) kippcm = max(45, s.deckcm);
    if ((gekippt && zeit - gekippt > 3.5) || (s.grund && zeit > 3)) { ende = { art: gekippt ? 'kippt' : 'sinkt', trimm: merke.trimm || 0 }; if (!gekippt) merke.min = round(s.zeit / 60); merke.n = voll(); zeige(true); } else if (s.freibord < -2 && abs(s.theta) > .05 && !gekippt) merke.trimm = s.theta * 180 / PI; }
  const yc = s.hoehe(0, 5, 0); S.soll.y = S.nah ? max(-19, s.hoehe(S.nah[0], S.nah[1], 0)) : KL(yc - 1, -19, 1.6); S.lauf(dt, s, { tueren: s.tueren, glas: art === 'start' ? 0 : 1, kraft: $('karte').hidden && !s.grund && !S.nah && ((art === 'offen' && i > 1) || ['zu', 'mehr', 'frei'].includes(art) || (['deck', 'mitte'].includes(art) && merke.an)) });
  ton.lauf(dt, abs(s.zufluss || 0), min(1, abs(s.vp) * 2), s.hahn ? 1 : 0, KL(-yc / 8, 0, 1)); werte(); const q = inhalt().join(); if (q !== stand) { stand = q; zeige(); }
}
// ---------- Schilder ----------
const sch = {}, nahe = x => [0, 1, 2, 3, 4, 5].sort((a, b) => abs(SCHOTT[a] - x) - abs(SCHOTT[b] - x)).slice(0, 2);
function schilder() {
  const o = {}, p = (x, y, z) => S.ort(x, y, z), z = seite(); if (art === 'start') { o.Kommandobrücke = [p(9, OBEN + 7.6, 0), '']; o['hier tippen'] = [p(-1, 1.6, z * 7.5), 'ruf']; o.Autodeck = [p(-29, 8.6, z * 7.2), '']; }
  if (art === 'offen' && i === 1) for (const j of nahe(merke.ort[0])) o['Tür offen' + j] = [p(SCHOTT[j], 4.9, 0), 'warn', 'Tür offen']; if (art === 'zu0' && !merke.nach) for (const j of [1, 3]) o['zu' + j] = [p(SCHOTT[j], 4.6, 0), 'auf kraft', 'Tür zu'];
  if (S.w.orte && S.w.an > .5) for (const [j, q] of S.w.orte.entries()) if (q.an) o['k' + j] = [S.welt(q.p), 'kraft ' + (j ? 'auf' : ''), (j ? 'Auftrieb ' : 'Gewicht ') + tausend(round(q.t / 10) * 10) + NB + 't'];
  if (s.fracht?.rutscht && abs(s.winkel) < 80) o.rutscht = [p(-8, DECK + 3.4, 0), 'warn', 'Autos rutschen!'];
  const da = []; if ((art === 'mehr' || art === 'frei') && ruhe > 2) o.haelt = [{ x: F.x + F.w / 2, y: F.y + F.h * .11 }, 'auf kraft', 'Sie schwimmt noch!']; for (const n in o) if (!sch[n]) sch[n] = $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch' })); for (const n in sch) { const e = sch[n], q = o[n]; e.hidden = !q || !$('karte').hidden; if (e.hidden) continue; e.className = 'sch ' + q[1]; const t = q[2] || n; if (e.textContent !== t) e.textContent = t; const w = e.offsetWidth / 2 + 6; const h = e.offsetHeight / 2 + 2, X = max(F.x + w, min(F.x + F.w - w, q[0].x)); let Y = max(F.y + 14, min(F.y + F.h - 16, q[0].y)); for (const d of da) if (abs(d[0] - X) < d[2] + w - 8 && abs(d[1] - Y) < d[3] + h) Y = d[1] + (Y < d[1] ? -1 : 1) * (d[3] + h); da.push([X, Y, w, h]); e.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%)`; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.male(); schilder(); }
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').classList.contains('ende') ? zu() : abschluss(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
{ const g = $('gl'), P = new Map(); let weg = 0, ab = null; g.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); if (P.size === 1) { weg = 0; ab = [e.clientX, e.clientY]; } else weg = 99; });
  g.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (P.size === 2) { const q = [...P.entries()].find(([n]) => n !== e.pointerId)[1], v = hypot(p[0] - q[0], p[1] - q[1]), n = hypot(e.clientX - q[0], e.clientY - q[1]); if (v > 5) S.zoomen(n / v, (e.clientX + q[0]) / 2, (e.clientY + q[1]) / 2); S.schiebe(dx / 2, dy / 2); } else { weg = max(weg, hypot(e.clientX - ab[0], e.clientY - ab[1])); if (weg > 9) S.drehe(-dx * .007, dy * .005); } P.set(e.pointerId, [e.clientX, e.clientY]); });
  const aus = e => { const war = P.delete(e.pointerId); if (war && !P.size && weg <= 9 && e.type === 'pointerup') tippe(e.clientX, e.clientY); }; g.addEventListener('pointerup', aus); g.addEventListener('pointercancel', aus); g.addEventListener('wheel', e => { e.preventDefault(); S.zoomen(exp(-e.deltaY * .0012), e.clientX, e.clientY); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); S.ruhig = ruhig; $('los').disabled = false; start(); Object.assign(F, frei);
if (location.hash === '#kaputt' || location.hash === '#frei') freiAn(); if (location.hash === '#kentern') deck(); requestAnimationFrame(frame);
