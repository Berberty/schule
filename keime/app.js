// Ablauf: ausstreichen, Plättchen auflegen, bebrüten, hinein ins Bakterium, Penicillin dazu, zurück zur Schale, große Platte erst mit voller Menge, dann in Stufen. Danach ist alles frei. Nichts wird gespeichert.
import { DOSEN, TAG, RADIUS } from './wachstum.js';
import { Szene, STAMM } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, floor, hypot, sin, cos, PI } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'platte', 'brut', 'hof', 'nah', 'geteilt', 'gift', 'mensch', 'rest', 'voll', 'vollaus', 'stufen', 'oben'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, uhr = null, selbst = null, frei = [0, 3, 30, 300, 3000], klein = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t, kommt) { C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && kommt) auftritt($('los')); }
const WER = { start: '', hof: 'Entdeckt von Alexander Fleming, 1928', gift: 'Zum Medikament gemacht: Howard Florey, Ernst Chain, Norman Heatley, 1940', voll: 'Große Platte: Michael Baym, Roy Kishony u. a., 2016' };
function zustand(n) { z = n; C.toggle('idle', n === 'start'); C.toggle('frei', n.startsWith('frei')); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); if (!['voll', 'stufen', 'vollaus', 'oben', 'frei', 'freilauf'].includes(n)) legende(0); platz(); }
function lauf(name, wert, k) { const an = name !== null; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
function legende(n) { const e = $('legende'), t = n ? ['unverändert', '1 Veränderung', '2', '3', '4'].slice(0, n + 1).map((w, i) => `<span><i style="background:rgb(${STAMM[i]})"></i>${w}</span>`).join('') : ''; if (e.innerHTML !== t) { e.innerHTML = t; e.hidden = !t; platz(); } }
const sieh = t => $('gl').setAttribute('aria-label', t);
function halt() { uhr = null; selbst = null; S.leer(); S.markiere(null); S.stabAn(0, 0, false); }

// ---------- Schale ----------
function start(fokus) {
  halt(); S.schale.leer(); S.ohnePlaettchen(); S.maleSchale(); S.zeige('schale'); S.schau('schale'); lauf(null); zustand('start');
  sieh('Eine runde Glasschale mit rotem Nährboden'); satz('Auf diesem Nährboden wachsen Bakterien. Wisch sie mit dem Finger darüber!'); knopf('Bakterien ausstreichen'); if (fokus) $('los').focus({ preventScroll: true });
}
function wische(x, y) { S.schale.wisch(x, y); S.stabAn(x, y); klein++; if (S.schale.anteil > .82) fertigGestrichen(); }
// Von selbst ausstreichen: in Schlangenlinien über die ganze Schale
function streiche() { if (selbst) return; let t = 0; knopf(''); satz('Der Wattestab verteilt Hunderttausende Bakterien. Noch sieht man sie kaum.'); selbst = dt => { const t0 = t; t += dt; for (let q = t0; q < t; q += .012) { const k = min(1, q / 3.4), y = 42 - 84 * k, w = Math.sqrt(max(0, RADIUS * RADIUS - y * y)); S.schale.wisch(w * sin(q * 9), y); S.stabAn(w * sin(q * 9), y); } S.maleSchale(); if (t > 3.5) fertigGestrichen(true); }; }
function fertigGestrichen() {
  selbst = null; zeiger = null; for (let y = -45; y <= 45; y += 4) for (let x = -45; x <= 45; x += 4) S.schale.wisch(x, y); S.maleSchale(); S.stabAn(0, 0, false); ton.plopp(true); platte();
}
function platte() { zustand('platte'); S.zeige('schale'); S.schau('schale'); S.ohnePlaettchen(); S.schale.platz = []; satz('Jetzt ein Papierplättchen mit Penicillin. Tipp in die Schale, wohin es soll!'); knopf('Plättchen auflegen', true); }
function lege(x, y) {
  const P = S.schale.platz; if (P.length > 1 || z !== 'platte') return; const r = hypot(x, y); if (r > 28) { x *= 28 / r; y *= 28 / r; }
  if (P.length && hypot(x - P[0].x, y - P[0].y) < 32) { const a = Math.atan2(-P[0].y, -P[0].x); x = 24 * cos(a) || 24; y = 24 * sin(a); }
  S.schale.lege(x, y, !P.length); S.lege(P.length - 1, x, y); ton.tupf();
  if (P.length === 1) { satz('Zum Vergleich noch eines ohne Wirkstoff. Wohin?'); knopf('Zweites auflegen'); } else { satz('P ist getränkt mit Penicillin, das andere ist leeres Papier. Ab ins Warme!'); knopf('Über Nacht wachsen lassen', true); }
}
function brut() {
  zustand('brut'); knopf(''); satz('Bei 37' + NB + '°C teilt sich jedes Bakterium etwa alle halbe Stunde.'); let rest = 0;
  const A = S.schale; selbst = dt => { rest += dt * 1.8; while (rest >= .1 && A.t < 18) { A.tick(.1); rest -= .1; } S.maleSchale(); lauf('Zeit im Brutschrank', floor(A.t + .05) + NB + 'Stunden', A.t / 18); if (A.t >= 17.99) { selbst = null; hof(); } };
}
function hof(still) {
  zustand('hof'); lauf(null); S.zeige('schale'); const p = S.schale.platz[0]; S.hofOrt = S.mm({ x: p.x, y: -p.y }); S.schau('schale'); if (!still) ton.fertig();
  sieh('Ein heller Bakterienrasen bedeckt die Schale. Um das Plättchen mit Penicillin bleibt ein runder Hof frei, am leeren Papier wachsen sie bis an den Rand.');
  satz('Überall Bakterien, nur rund um das Penicillin nicht. Was macht es mit ihnen?'); knopf('Ganz nah heran', true);
}

// ---------- Im Bakterium ----------
function nah(weich = true) {
  const rein = () => { S.zeige('zelle'); S.mensch.visible = false; S.fest = false; S.giftDa = 0; S.zelle = { bau: .1, teil: 0, gift: 0, riss: 0 }; S.offen = 0; S.schau('zelle', true); }; zustand('nah'); knopf('');
  sieh('Ein kugelrundes Bakterium, aufgeschnitten: außen eine dicke Wand, innen dicht gedrängt Eiweiße und das Erbgut, in der Mitte beginnt eine Trennwand');
  if (weich) { S.schau('hof'); S.dann(1.3, () => { }, () => S.blende(() => { rein(); nahText(); })); } else { rein(); nahText(); }
}
function nahText() { satz('Kugelbakterien in einer Traube. 1000 davon nebeneinander sind einen Millimeter breit.'); S.dann(2.6, () => { }, () => S.dann(2.4, k => { S.offen = k; }, () => { satz('Aufgeschnitten: Innen ist es prall gefüllt. Nur die dicke Wand hält dem Druck stand.'); knopf('Teilen lassen', true); })); }
function teile() {
  zustand('geteilt'); knopf(''); satz('Orange Bautrupps mauern eine neue Trennwand, von außen zur Mitte.');
  S.dann(7, k => { S.offen = 1; S.zelle.bau = .1 + .9 * k; }, () => { satz('Die Trennwand ist dicht. Jetzt lösen sich die Hälften.'); S.schau('zwei'); ton.wachsen(); S.dann(3.4, k => { S.zelle.teil = k; }, () => { satz('Aus einem werden zwei, und beide haben eine heile Wand.'); knopf('Penicillin dazugeben', true); }); });
}
function gift() {
  zustand('gift'); knopf(''); S.blende(() => { S.mensch.visible = false; S.zeige('zelle');
    S.offen = 1; S.fest = false; S.giftDa = 0; S.zelle = { bau: .3, teil: 0, gift: 0, riss: 0 }; S.schau('zelle', true); satz('Wieder teilt sich eines. Diesmal ist Penicillin dabei, hellblau und stark vergrößert.');
    S.dann(3.6, k => { S.giftDa = k; }, () => { S.fest = true; ton.nein(); satz('Es setzt sich in die Bautrupps und blockiert sie. Die Trennwand bleibt dünn und hat ein Loch.'); S.dann(3.6, k => { S.zelle.gift = k; S.zelle.bau = .3 + .15 * k; }, () => { knopf('Und jetzt?', true); }); });
  });
}
function riss() { knopf(''); satz('Das Bakterium teilt sich trotzdem. Innen herrscht hoher Druck …'); S.schau('riss'); let laut = false; S.dann(6, k => { S.zelle.riss = k; if (k > .12 && !laut) { laut = true; ton.knack(); } }, () => { satz('Die Wand reißt auf, der Inhalt läuft aus. Das Bakterium ist tot.'); knopf('Und meine Zellen?', true); }); }
function mensch() { zustand('mensch'); S.fest = true; S.giftDa = 1; S.offen = 1; S.zelle = { bau: .45, teil: 0, gift: 1, riss: 1 }; S.schau('mensch'); { const M = S.mensch; M.visible = true; S.dann(1.6, k => { M.position.y = -41.5 - 9 * (1 - k) * (1 - k); }); } sieh('Unter dem aufgeplatzten Bakterium wölbt sich riesig ein Stück einer menschlichen Zelle mit weicher Hülle'); satz('Darunter, im gleichen Maßstab: eine Zelle von dir. Sie hat keine solche Wand, also gibt es nichts zu blockieren.'); knopf('Zurück zur Schale', true); }

// ---------- Die eine Kolonie ----------
function rest() {
  zustand('rest'); knopf(''); S.blende(() => {
    S.zeige('schale'); S.schau('hof', true); const A = S.schale; if (!A.fleck) { const p = A.platz[0], w = Math.atan2(-p.y, -p.x) + .8; A.fleck = { x: p.x + 7.9 * cos(w), y: p.y + 7.9 * sin(w) }; } if (!A.gesaet) { A.gesaet = true; A.tropfen(A.fleck.x, A.fleck.y); }
    satz('Zwei Tage später, mitten im freien Hof …'); let t = 0; const weiter = A.gross ? 0 : 5;
    selbst = dt => { t += dt; if (t < weiter) { A.kolonie(dt * 9); S.maleSchale(); } else { selbst = null; A.gross = true; S.maleSchale(); satz('Hier wächst eine Kolonie, der das Penicillin nichts ausmacht. Woher kommt sie?'); knopf('Im Großen nachsehen', true); } };
  });
}

// ---------- Große Platte ----------
const START = { voll: [0, 3000, 3000, 3000, 3000], stufen: DOSEN };
function grosse(art, felder = START[art]) { zustand(art); knopf(''); S.markiere(null); S.platte.neu(felder); S.malePlatte(); lauf('Zeit', 'Tag' + NB + '0', 0); legende(1); S.schau('platte', S.ort !== 'platte'); S.zeige('platte'); S.schau('platte', true); }
function voll() {
  zustand('voll'); knopf(''); S.blende(() => { grosse('voll'); sieh('Eine lange Glasplatte mit fünf Feldern. Das erste ist ohne Mittel, die anderen enthalten 3000-mal so viel, wie ein Bakterium aushält.'); satz('Eine Platte, über einen Meter lang. Ein Feld ohne Antibiotikum, dahinter gleich 3000-mal so viel, wie nötig wäre.'); knopf('Bakterien wachsen lassen', true); });
}
// Rechnet die Platte Schritt für Schritt. ende: höchste Zahl der Tage
function wachse(tage, beim, fertig) { let rest = 0; const P = S.platte; selbst = dt => { if (pause) return; rest += min(dt, .05) * 75; while (rest >= 1 && !P.oben && P.t < tage * TAG) { P.tick(); rest--; if (P.ereignis.length) { const e = P.ereignis.shift(); if (beim(e)) break; } } if (rest > 4) rest = 0; S.malePlatte(); lauf('Zeit', 'Tag' + NB + floor(P.tag), min(1, max(P.hoch / P.h, tage < 20 ? P.tag / tage : 0))); if (P.oben || P.t >= tage * TAG) { selbst = null; fertig(P.oben); } }; }
let pause = false;
function vollLauf() { knopf(''); satz('Im ersten Feld vermehren sie sich rasch.'); let an = false; wachse(11, () => false, () => { zustand('vollaus'); legende(1); satz('Elf Tage lang rennen sie dagegen an. Keines kommt hinüber.'); knopf('Und wenn es in Stufen stärker wird?', true); }); const f = selbst; selbst = dt => { f(dt); if (!an && S.platte.hoch >= 58 && z === 'voll') { an = true; satz('An der Grenze ist Schluss. Das Mittel stoppt jedes, das hinüberwill.'); } }; }
const bild = h => `<svg viewBox="0 0 40 72" aria-hidden="true"><rect x="2" y="2" width="36" height="68" rx="3" fill="#10182f" stroke="#8fa8ee" stroke-width="1.6"/><path d="M3 ${69 - h}q5-4 9 0t9 0 9 0 7 0V69H3z" fill="#eee6d0"/>${[15.6, 29.2, 42.8, 56.4].map(y => `<path d="M2 ${y}H38" stroke="#5d78bd"/>`).join('')}</svg>`;
function raten() { karte(`<h2>Jetzt steigt die Menge in Stufen</h2><p>Erst 3-mal, dann 30-, 300- und am Ende wieder 3000-mal so viel wie nötig. Was glaubst du?</p><div class="wahl"><button data-r="0">${bild(13)}<span>Sie bleiben wieder ganz am Anfang hängen.</span></button><button data-r="1">${bild(34)}<span>Sie schaffen eine oder zwei Stufen.</span></button><button data-r="2">${bild(66)}<span>Sie kommen bis ganz nach hinten.</span></button></div>`); }
let geraten = null;
function stufen() {
  grosse('stufen'); sieh('Dieselbe lange Platte, jetzt steigt die Menge des Antibiotikums von Feld zu Feld'); satz('Gleiche Bakterien, gleiche Platte. Nur die Felder werden nach und nach stärker.'); pause = false;
  let erst = true; wachse(60, e => { legende(e.stufe); ton.plopp(false); if (erst) { erst = false; pause = true; S.markiere(e); satz('Da! Eines hat sich beim Teilen zufällig verändert und verträgt das Mittel. Alle blauen sind seine Nachkommen.'); knopf('Weiterwachsen', true); return true; } S.markiere(e); S.dann(1.6, () => { }, () => S.markiere(null)); satz(['', '', '30-mal so viel: Wieder kommt eines durch, das sich noch einmal verändert hat.', '300-mal so viel: Die dritte Veränderung.', '3000-mal so viel. Genau hier kam vorhin keines hinüber.'][e.feld]); }, () => obenAn());
}
function weiterWachsen() { pause = false; S.markiere(null); knopf(''); satz('Seine Nachkommen haben jetzt das ganze Feld für sich.'); }
function obenAn() { zustand('oben'); S.markiere(null); legende(4); ton.fertig(); lauf('Gebraucht', floor(S.platte.tag) + NB + 'Tage', 1); satz(`${geraten === 2 ? 'Richtig vermutet! ' : ''}Jede Stufe allein ließ sich überwinden. Zusammen ist es eine Treppe bis 3000.`); knopf('Zum Schluss', true); }

// ---------- Frei ----------
function freiAn() { halt(); grosse('frei', frei); legende(0); lauf(null); satz('Tipp auf ein Feld und ändere die Menge. Findest du eine Platte, die hält?'); knopf('Wachsen lassen'); }
function freiLauf() { zustand('freilauf'); knopf(''); pause = false; legende(1); wachse(30, e => { legende(max(e.stufe, 1)); ton.plopp(false); satz(`${DOSEN[e.stufe] && S.platte.felder[e.feld] ? 'Durchgebrochen: ' + S.platte.felder[e.feld] + '-mal so viel, wie nötig wäre.' : 'Freie Bahn im nächsten Feld.'}`); }, o => { zustand('frei'); legende(4); frisch = true; satz(o ? `Nach ${floor(S.platte.tag)} Tagen sind sie am Ende. Tipp auf ein Feld und versuch eine andere Platte!` : 'Diese Platte hält, 30 Tage lang. Kommen sie mit anderen Stufen hinüber?'); knopf('Noch einmal', true); }); }
let frisch = false;
function dosis(f) { if (z !== 'frei' || f < 1) return; if (frisch) { frisch = false; S.platte.neu(frei); lauf(null); legende(0); } frei[f] = DOSEN[(DOSEN.indexOf(frei[f]) + 1) % 5]; S.platte.felder = frei.slice(); S.malePlatte(); ton.tick(); satz('Tipp auf ein Feld und ändere die Menge. Findest du eine Platte, die hält?'); knopf('Wachsen lassen'); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Warum hilft ein Antibiotikum irgendwann nicht mehr?', antwort: 'Weil zufällig veränderte Bakterien übrig bleiben.', punkte: [['<circle cx="24" cy="24" r="17" stroke-dasharray="70 12"/><path d="M36 9l6-5M41 15l6-2" stroke="#ff9d4a"/>', 'Penicillin lässt Bakterien beim Teilen platzen. Unsere Zellen nicht.'], ['teilen', 'Veränderungen sind Zufall. Das Mittel sortiert nur aus, wer überlebt.'], ['hinauf', 'Zu wenig vom Mittel ist eine Stufe, die manche schaffen.']], mehr: [['frei', 'Eigene Platte'], ['alltag', 'Was heißt das für mich?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const ALLTAG = `<h2>Was heißt das für mich?</h2><ul><li><b>Nur gegen Bakterien.</b> Schnupfen und die meisten Erkältungen kommen von Viren. Die haben keine Wand und keine eigenen Bautrupps, ein Antibiotikum bewirkt dort nichts.</li><li><b>So, wie es verordnet ist.</b> Menge und Dauer legt die Ärztin oder der Arzt fest. Nicht auf eigene Faust weniger nehmen, nichts aufheben, nichts weitergeben.</li><li><b>Länger ist nicht besser.</b> Früher hieß es oft: immer die ganze Packung. Heute gilt: so lange wie nötig, so kurz wie möglich. Jede Einnahme sortiert auch die harmlosen Bakterien im Körper.</li><li><b>Wie ernst ist es?</b> Nach einer weltweiten Schätzung starben 2021 rund 1,1 Millionen Menschen, weil ein Antibiotikum nicht mehr wirkte.</li></ul>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2><dl class="namen"></dl>${namen([['1928', 'Alexander Fleming', 'sieht, dass sich Bakterien rund um einen Schimmelpilz auflösen. 1929 veröffentlicht er es und nennt den Stoff Penicillin.'], ['1940', 'Howard Florey, Ernst Chain, Norman Heatley', 'und andere in Oxford heilen damit Mäuse, 1941 behandeln sie den ersten Patienten.'], ['2016', 'Michael Baym, Roy Kishony', 'und andere bauen die große Platte, 120 mal 60 Zentimeter.']])}<ul class="echt"><li><b>Die Wand:</b> Penicillin stört bei kugelförmigen Bakterien (Staphylokokken) die neue Trennwand. Sie reißt, wenn sich die Zelle trotzdem trennt.</li><li><b>Die Platte:</b> Im Original schwammen Darmbakterien in weichem Nährboden, das Mittel hieß Trimethoprim. In Stufen kamen sie in rund elf Tagen ans Ende, der Sprung von null auf die höchste Menge gelang nicht.</li><li><b>Gerechnet, nicht gefilmt:</b> Schale und Platte berechnet dein Gerät jedes Mal neu, mit echtem Zufall. Darum sieht keine Platte aus wie die andere. Veränderungen sind bei uns viel häufiger als in Wirklichkeit, dafür gibt es viel weniger Bakterien.</li><li><b>Vereinfacht:</b> Eine Stufe braucht bei uns genau eine Veränderung. Farben sind erfunden. Größe von Zelle, Wand und Ribosomen (den graublauen Kügelchen) stimmt ungefähr, Bautrupps und Penicillin sind stark vergrößert. Viele Bakterien bekommen die Widerstandskraft auch fertig von anderen, als kleines Stück Erbgut. Und zwei Tage im Hof vergehen hier in Sekunden.</li></ul><small>Quellen: Fleming, Br. J. Exp. Pathol. 10 (1929) 226. Chain u. a., Lancet 236 (1940) 226. Giesbrecht u. a., Microbiol. Mol. Biol. Rev. 62 (1998) 1371. Baym u. a., Science 353 (2016) 1147. GBD 2021 AMR Collaborators, Lancet 404 (2024) 1199.</small>${zk}`.replace('<dl class="namen"></dl>', '');
const ERKLAERUNG = `<h2>So entsteht Resistenz</h2><ul><li><b>Zufall:</b> Beim Teilen schreibt ein Bakterium sein Erbgut ab. Dabei passieren Fehler, mit und ohne Antibiotikum.</li><li><b>Auslese:</b> Fast alle Fehler nützen nichts. Ist aber ein Mittel da, überlebt nur, wer zufällig passt, und hat danach den ganzen Platz für sich.</li><li><b>Treppe:</b> Vier passende Veränderungen auf einmal sind so gut wie unmöglich. Eine nach der anderen gelingt, wenn jede Stufe niedrig genug ist.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(freiAn), alltag: () => karte(ALLTAG), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-r],[data-t]'); if (!b || performance.now() < sperre) return; ton.tupf(); if (b.dataset.r) { geraten = +b.dataset.r; $('karte').hidden = true; tafel(); return stufen(); } zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => {
  if (z === 'start') streiche(); else if (z === 'platte') { const n = S.schale.platz.length; n > 1 ? brut() : n ? lege(23, -8) : lege(-17, 6); } else if (z === 'hof') nah(); else if (z === 'nah') teile(); else if (z === 'geteilt') gift(); else if (z === 'gift') S.zelle.riss ? mensch() : riss(); else if (z === 'mensch') rest(); else if (z === 'rest') voll(); else if (z === 'voll') vollLauf(); else if (z === 'vollaus') raten(); else if (z === 'stufen') weiterWachsen(); else if (z === 'oben') abschluss(); else if (z === 'frei') { if (frisch) { frisch = false; S.platte.neu(frei); } freiLauf(); }
});
druck('zurueck', () => {
  const v = z; halt(); lauf(null); pause = false; if (v === 'platte') start(true); else if (v === 'brut' || v === 'hof') { const A = S.schale; A.leer(); A.fleck = null; A.gesaet = A.gross = false; for (let y = -45; y <= 45; y += 4) for (let x = -45; x <= 45; x += 4) A.wisch(x, y); S.maleSchale(); platte(); } else if (v === 'nah') hof(true); else if (v === 'geteilt') nah(false); else if (v === 'gift') { nah(false); } else if (v === 'mensch') gift(); else if (v === 'rest') mensch0(); else if (v === 'voll') rest(); else if (v === 'vollaus') voll(); else if (v === 'stufen' || v === 'oben') { grosse('voll'); vollStand(); }
});
function mensch0() { S.zeige('zelle'); S.schau('mensch', true); mensch(); }
function vollStand() { const P = S.platte; while (P.t < 11 * TAG) P.tick(); S.malePlatte(); zustand('vollaus'); legende(1); lauf('Zeit', 'Tag' + NB + '11', 1); satz('Elf Tage lang rennen sie dagegen an. Keines kommt hinüber.'); knopf('Und wenn es in Stufen stärker wird?'); }
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { halt(); amEnde = false; const A = S.schale; A.fleck = null; A.gesaet = A.gross = false; pause = false; start(true); });
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, lx: e.clientX, ly: e.clientY, weg: 0, malt: z === 'start' && !selbst && !!S.treffer(e.clientX, e.clientY) }; try { g.setPointerCapture(e.pointerId); } catch { } if (zeiger.malt) zieh(e); });
function zieh(e) { const q = zeiger, n = max(1, Math.ceil(hypot(e.clientX - q.lx, e.clientY - q.ly) / 6)); for (let i = 1; i <= n && zeiger && z === 'start'; i++) { const p = S.treffer(q.lx + (e.clientX - q.lx) * i / n, q.ly + (e.clientY - q.ly) * i / n); if (p) wische(p.x, p.y); } q.lx = e.clientX; q.ly = e.clientY; if (z === 'start') { S.maleSchale(); satz(S.schale.anteil > .4 ? 'Gut so. Noch die freien Stellen!' : 'Der Wattestab folgt dir. Verteil sie überall!'); } }
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; if (q.malt) return zieh(e); q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); if (q.weg > 8) { S.dreh.a = q.a - (e.clientX - q.x) * .006; S.dreh.b = max(-.9, min(.9, q.b + (e.clientY - q.y) * .005)); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; S.stabAn(0, 0, false); if (n === 'pointerup' && !q.malt && q.weg < 9 && performance.now() > sperre) { const p = S.treffer(e.clientX, e.clientY); if (!p) return; if (z === 'platte' && S.schale.platz.length < 2) { sperre = performance.now() + 350; lege(p.x, p.y); } else if (z === 'frei' && S.ort === 'platte') dosis(p.feld); } });

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 58 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 6) }); }
function bewege(dt) { selbst?.(dt); S?.schritt(dt); }
function schilder() {
  const o = {}, V = (x, y, z) => S.nun.m.clone().set(x, y, z); if (S.dunkel > .3) return o;
  if (z === 'start') { o['Nährboden mit Blut'] = S.aufs(V(0, 0, .6)); o['Glasschale'] = S.aufs(V(3.2, .5, 3.6)); }
  if (['platte', 'brut', 'hof'].includes(z)) S.schale.platz.forEach((p, i) => { o[i ? 'nur Papier' : 'Penicillin'] = S.aufs(V(p.x / 10, 0, -p.y / 10 + .75)); });
  if (z === 'hof' && S.blickName === 'schale') { const p = S.schale.platz[0]; o['Hof'] = S.aufs(V(p.x / 10, 0, -p.y / 10 - 1.75)); }
  if (S.ort === 'zelle' && z !== 'mensch' && !S.zelle.riss) { const t = S.zelle.teil; if (S.offen > .9 && t < .05) { const r = 2.05 * (1 - S.zelle.bau); o['Wand'] = S.aufs(V(-1.75, 1.75, 0)); o['Erbgut'] = S.aufs(V(1.05, -1.2, 0)); if (S.zelle.bau < .9) o[S.fest ? 'Bautrupp, blockiert' : 'Bautrupp'] = S.aufs(V(0, -max(.1, r) + .42, .1)); if (z !== 'nah') o['Trennwand'] = S.aufs(V(0, 2.45, 0)); if (S.giftDa > .6) o['Penicillin'] = S.aufs(V(1.9, 2.2, .5)); } }
  if (z === 'mensch') { o['geplatztes Bakterium'] = S.aufs(V(0, -3, 0)); o['deine Zelle'] = S.aufs(V(0, -9.6, -2)); }
  if (z === 'rest' && !selbst && S.schale.fleck) o['neue Kolonie'] = S.aufs(V(S.schale.fleck.x / 10, 0, -S.schale.fleck.y / 10 - .55));
  if (S.ort === 'platte') S.platte.felder.forEach((d, i) => { const p = S.aufs(V(innerWidth > innerHeight ? 1.75 : -1.75, .02, S.L / 2 - (i + .5) * S.L / 5), S.g_platte); o[(d ? d + '-fach' : 'ohne Mittel') + '\u200b'.repeat(i)] = p; });
  if (z === 'voll' || z === 'stufen') o['normale Schale'] = S.aufs(V(S.klein.position.x - .1, -.4, S.klein.position.z + (innerWidth > innerHeight ? 1.5 : .95)), S.g_platte);
  return o;
}
function zeichne() { S?.male(); if (!S || offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(); }
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('schale', true); document.fonts?.ready.then(() => { platz(); S.plaettchen[0].children[0].material.map = S.schrift('P'); }); requestAnimationFrame(rahmen); $('los').disabled = false; }
