// Ablauf: Baumscheibe, Balken einpassen, Kette, C14, Überblick der Uhren. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { gleich, WAHR, VON, LAENGE, UHREN, taugt, DOSIS, UNGENAU, jahre } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const ANFANG = 1868, Z = { ph: 0, e: ANFANG, i: 0, j: 140, g: 6, fest: false, falsch: 0 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const FUNDE = [[140, 'Balken einer Scheune', 'Ein Balken aus einer alten Scheune: Die Baumringe sagen das Jahr genau.'], [1206, 'Wikingerschiff', 'Das Osebergschiff aus Norwegen: Die Eichen dafür fielen im Jahr 820, das zeigen die Ringe.'], [5200, 'Ötzi', 'Der Mann aus dem Eis lebte vor gut 5000 Jahren. Das verrät das C14 in seinem Körper.'], [30000, 'Höhlenbild', 'Bilder in der Höhle von Chauvet: Die Holzkohle der Striche enthält noch ein wenig C14.'], [315000, 'Steinwerkzeug', 'Werkzeug früher Menschen aus Marokko: zu alt für C14. Der erhitzte Feuerstein leuchtet beim Erwärmen und zeigt so sein Alter.'], [3200000, 'Lucy', 'Der Vormensch Lucy: Man misst die Vulkanasche, zwischen der die Knochen lagen.'], [76000000, 'Dinosaurier', 'Auch beim Dinosaurier misst man die Asche darüber und darunter. Hier passen zwei verschiedene Uhren.'], [4550000000, 'Erde', 'Die Erde selbst: Nur die langsamsten Uhren reichen so weit zurück.']];
const STUFEN = [
  { wo: 'stamm', zu: [0], text: ['Woher weiß man, wie alt etwas ist? Dieser Baum hat es selbst aufgeschrieben: jedes Jahr einen Ring.'], knopf: ['Näher heran'] },
  { wo: 'stamm', von: 1, zu: [1, 2], blick: ['ring', 'ring'], text: ['Im Frühling wächst das Holz schnell und wird hell. Im Spätsommer wird es dicht und dunkel. Beides zusammen ist ein Jahr.', 'In guten Jahren wird der Ring breit, in trockenen schmal. Das Muster ist bei allen Eichen einer Gegend ähnlich.'], knopf: ['Sind alle gleich breit?', 'Ein Rätsel lösen'] },
  { wo: 'passen', zu: [0], wer: ['Mit Baumringen datieren: Andrew Douglass, 1929'] },
  { wo: 'kette', zu: [0, 1], dauer: [0, 9], text: ['Ein Baum reicht nur ein paar Hundert Jahre zurück. Aber altes Holz gibt es überall.', 'Jedes ältere Stück überlappt mit dem nächsten. So reicht die Kette in Deutschland lückenlos über 12 000 Jahre zurück.'], knopf: ['Altes Holz anlegen', 'Und wenn die Ringe fehlen?'] },
  { wo: 'zerfall', zu: [0, 1, 2], dauer: [0, 8, 5], text: ['Alles, was lebt, nimmt ein wenig C14 auf, einen strahlenden Kohlenstoff. Stirbt es, kommt keiner mehr dazu.', 'Nach 5730 Jahren ist noch die Hälfte da, dann ein Viertel, dann ein Achtel. Aus dem Rest liest man das Alter.', 'Früher war aber nicht immer gleich viel C14 in der Luft. Die Baumringe zeigen den Fehler, und man stellt die Uhr danach.'], knopf: ['Zeit vergehen lassen', 'Geht die Uhr richtig?', 'Und ganz ohne Holz?'], wer: ['C14-Methode: Willard Libby, 1946', '', ''] },
  { wo: 'sand', zu: [0, 1], dauer: [0, 9], text: ['Auch Sand hat eine Uhr. In jedem Korn sind winzige Fallen für Elektronen. Sonnenlicht leert sie: Die Uhr steht auf null.', 'Im Dunkeln füllen sich die Fallen wieder, denn im Boden gibt es überall schwache Strahlung. Je länger, desto voller.'], knopf: ['Mit Sand zudecken', 'Im Labor messen'] },
  { wo: 'leucht', zu: [0], wer: ['Sand mit Licht datieren: David Huntley, 1985'] },
  { wo: 'uhren', zu: [0] },
], PASS = 2, LEU = 6, UHR = 7, HOECHSTE = STUFEN.length - 1, mitRegler = n => n === PASS || n === LEU || n === UHR, regler = () => mitRegler(stufe);
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#balken': [2, 0], '#c14': [4, 0], '#leuchtuhr': [5, 0], '#uhren': [7, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const pro = () => gleich(Z.e), passt = () => false;
function text() {
  if (stufe === PASS) return fertig ? `Gefunden! Der letzte Ring wuchs ${WAHR}. Ist es der Ring unter der Rinde, wurde der Baum damals gefällt.` : Z.falsch ? `Nur ${Z.falsch} Prozent passen. So viel kann auch Zufall sein. Such weiter!` : 'Von welchem Jahr ist der Balken? Schiebe ihn, bis seine blauen Ringe zum gelben Muster passen!';
  if (stufe === LEU) return fertig ? `Gleich hell! Der Boden gab in 1000 Jahren 3 Gray ab. Der Sand lag also rund ${jahre(Z.g).toLocaleString('de-DE').replace('.', NB)} Jahre im Dunkeln.` : Z.falsch ? `Noch nicht. Das rechte Korn leuchtet ${Z.falsch < 0 ? 'schwächer' : 'stärker'} als der Fund.` : 'Grünes Licht befreit die Elektronen, und das Korn leuchtet. Bestrahle das rechte Korn, bis beide gleich hell sind!';
  if (stufe === UHR) return FUNDE[Z.i][2];
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (stufe === PASS) return [fertig ? 'Wie weit reicht das zurück?' : 'Hier passt es']; if (stufe === LEU) return [fertig ? 'Welche Uhr passt wozu?' : 'Gleich hell']; if (stufe === UHR) return ['Zum Schluss']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
  return [d ? st().knopf[Z.ph] : '', d ? blau : ''];
}
let stand = '';
function zeige() {
  const e = $('eins'), n = $('noch'); let [t, nt = ''] = knoepfe(); if (!bereit) nt = ''; const neu = t || NB; if (e.textContent !== neu) seit = performance.now(); e.textContent = neu; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('rs').hidden = !regler() || !bereit; $('werte').hidden = !regler() || !bereit;
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(st().wer?.[Z.ph] || ''); } werte(); weit($('unten'), (stufe + Z.ph / st().zu.length) / STUFEN.length); platz();
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() {
  if (!regler()) return; if (stufe === LEU) { setze('n1', 'Strahlung im Fund'); setze('n2', 'so viel wie in'); setze('w1', fertig ? Z.g + NB + 'Gray' : '?'); setze('w2', jahre(Z.g).toLocaleString('de-DE', { useGrouping: 'min2' }).replace('.', NB) + NB + 'Jahren'); $('w1').style.color = fertig ? 'var(--gut)' : ''; $('werte').classList.remove('lang'); setze('sl', 'Rechtes Korn bestrahlen'); setze('so', Z.g + NB + 'Gray'); return; } const p = stufe === PASS; setze('n1', p ? 'passt in' : 'Fund'); setze('n2', p ? 'letzter Ring' : 'mögliche Uhren'); setze('w1', p ? pro() + NB + '%' : FUNDE[Z.i][1]); setze('w2', p ? String(Z.e) : String(UHREN.filter((_, i) => taugt(i, Z.j)).length)); $('w1').style.color = p && fertig ? 'var(--gut)' : ''; $('werte').classList.toggle('lang', !p); setze('sl', p ? 'Balken' : 'Alter'); const j = Z.j; setze('so', p ? Z.e - LAENGE + 1 + ' bis ' + Z.e : j < 1e6 ? (j < 1e4 ? String(j) : (j / 1000) + NB + '000') + NB + 'Jahre' : j < 1e9 ? String(j / 1e6).replace('.', ',') + NB + 'Mio. Jahre' : String(j / 1e9).replace('.', ',') + NB + 'Mrd. Jahre');
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function ruf(id, da) { $(id).querySelector('.schieb').hidden = !da; $(id).querySelector('input').classList.toggle('ruft', da); }

// ---------- von einer Ansicht zur nächsten ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .55, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const blick = (n, p) => STUFEN[n].blick?.[p] || STUFEN[n].wo;
function richte(n, zurueck) {                                                   // Ausgangslage einer Stufe, beim Zurückgehen ihr Endzustand
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0, e = $('stelle'); S.ziel = blick(n, p); fertig = zurueck && (n === PASS || n === LEU); Object.assign(Z, { ph: p, e: n === PASS && !fertig ? ANFANG : WAHR, i: 0, j: FUNDE[0][0], g: n === LEU && !fertig ? 6 : DOSIS, fest: fertig, falsch: 0 }); S.px = S.uq = S.lg = undefined; if (n === PASS) Object.assign(e, { min: VON + LAENGE - 1, max: 1920, step: 1, value: Z.e }); else if (n === LEU) Object.assign(e, { min: 0, max: 60, step: 1, value: Z.g }); else Object.assign(e, { min: 0, max: FUNDE.length - 1, step: 1, value: Z.i }); e.setAttribute('aria-label', n === PASS ? 'Lage des Balkens' : n === LEU ? 'Strahlung für das rechte Korn' : 'Alter des Funds'); S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', mitRegler(n) && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (stufe === PASS && !fertig) { if (Z.e === WAHR) { fertig = Z.fest = true; ton.gut(); } else { Z.falsch = pro(); ton.ping(180, .4, .08, 'triangle', .7); } return zeige(); } if (stufe === LEU && !fertig) { if (abs(Z.g - DOSIS) <= UNGENAU) { fertig = Z.fest = true; ton.gut(); } else { Z.falsch = Z.g - DOSIS; ton.ping(180, .4, .08, 'triangle', .7); } return zeige(); } if (Z.ph < letzte(stufe)) { ton.ping([0, 300, 0, 260, 420, 220, 0, 0][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
  if (stufe >= HOECHSTE) return abschluss(); fliege(stufe + 1);
}
function noch() { if (!bereit) return; ton.start(); phase(Z.ph, true); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(st().wo); S.fahr(blick(stufe, Z.ph), 0); bereit = true; }
  if (Z.ph) return phase(Z.ph - 1, false); fliege(stufe - 1);
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Woher weiß man, wie alt etwas ist?', antwort: 'Die Natur hat eigene Uhren.', punkte: [['baum', 'Holz: Jedes Jahr wächst ein Ring, mal breit, mal schmal.'], ['uhr', 'Was gelebt hat: Nach 5730 Jahren ist noch die Hälfte C14 da.'], ['sand', 'Sand: Im Dunkeln füllen sich langsam Fallen für Elektronen.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', turm: '<circle cx="24" cy="24" r="17"/><path d="M24 13v11l8 5"/>', helm: '<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7q-12 17 0 34q12-17 0-34"/>' };
const THEMEN = [['erde', 'helm', 'Wie alt ist die Erde?'], ['andere', 'turm', 'Noch mehr Uhren'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ erde: () => { location.href = 'alter-der-erde.html'; }, andere, namen, belegt })[x.dataset.n](); }
function andere() { tafel('Noch mehr Uhren', '<h3>Eis und Seeschlamm</h3><p>In Grönland legt sich jedes Jahr eine neue Eisschicht auf die alte. Auf dem Grund mancher Seen wechseln helle und dunkle Schichten wie bei Baumringen. Im japanischen Suigetsu-See reicht das über 50 000 Jahre zurück.</p><h3>Leuchtuhr für Scherben</h3><p>Nicht nur Licht, auch Hitze leert die Fallen. Bei einem Tonkrug beginnt die Uhr deshalb mit dem letzten Brennen. Im Labor erwärmt man eine kleine Probe, bis sie leuchtet. So erkennt man auch, ob ein angeblich alter Krug neu ist.</p><h3>Die Lage im Boden</h3><p>Was tiefer liegt, ist meistens älter. Findet man in zwei Gräben dieselbe Art von Muschel oder Scherbe, sind die Schichten etwa gleich alt. Jahreszahlen bekommt man so nicht, nur die Reihenfolge.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1907', 'Bertram Boltwood', 'bestimmt als einer der Ersten das Alter von Steinen aus Uran und Blei.'], ['1929', 'Andrew Douglass', 'eigentlich Astronom. Er legt Holz aus alten Siedlungen in den USA aneinander und kann erstmals ihr Alter auf das Jahr genau nennen.'], ['1946', 'Willard Libby', 'entwickelt in den USA die C14-Methode. 1960 bekommt er dafür den Nobelpreis.'], ['1953', 'Farrington Daniels und sein Team', 'schlagen vor, mit dem Leuchten erhitzter Steine ihr Alter zu bestimmen. Martin Aitken entwickelt das in Oxford für Tonscherben weiter.'], ['1985', 'David Huntley', 'zeigt mit zwei Kollegen in Kanada, dass man Sand auch mit Licht statt mit Hitze messen kann.'], ['1993', 'Bernd Becker', 'veröffentlicht nach rund 20 Jahren Arbeit in Hohenheim eine Kette aus Eichen und Kiefern über 11 000 Jahre. Andere führen sie weiter.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Die Kette aus Hohenheim reicht nach Angabe von Wikipedia lückenlos bis 10 480 vor Christus. Im Bild stehen zehn Hölzer für sehr viele.</li><li>Das Rätsel: Die Ringbreiten sind erfunden, das Verfahren ist echt. Die Prozentzahl sagt, in wie vielen Jahren beide Ringe zugleich breiter oder zugleich schmaler werden. Zufällig sind es rund 50. Ein Ergebnis gilt erst, wenn genug Ringe da sind, möglichst 80, und Fachleute das Muster auch mit dem Auge prüfen. Unser Balken hat nur 45.</li><li>Fehlt die Rinde, fehlen vielleicht auch Ringe. Dann weiß man nur, wann der Baum frühestens gefällt wurde.</li><li>C14: Halbwertszeit 5730 Jahre, mit einer Unsicherheit von rund 40. Brauchbar von etwa 300 bis 60 000 Jahren. Auf eine Billion gewöhnliche Kohlenstoffatome kommt nur eines dieser Sorte.</li><li>10 000 C14-Jahre entsprechen rund 11 500 echten Jahren, gerundet.</li><li>Leuchtuhr: Unser Fund ist erfunden. 3 Gray in 1000 Jahren sind ein üblicher Wert, möglich sind etwa 0,5 bis 5. Im Labor misst man ihn für jeden Fundort einzeln. Das Ergebnis ist oft nur auf rund 10 Prozent genau. Das echte Leuchten ist sehr schwach, man braucht dafür empfindliche Messgeräte. Die Fallen sind in Wirklichkeit winzige Fehler im Kristall und viel zahlreicher.</li><li>Osebergschiff: Holz von 820, Grab von 834. Ötzi: gestorben zwischen etwa 3370 und 3100 vor Christus. Chauvet: um 30 000 Jahre oder älter, über das genaue Alter streitet man. Werkzeug aus Djebel Irhoud: 315 000 Jahre, auf 34 000 genau. Lucy: 3,2 Millionen.</li><li>Die Grenzen der Uhren im letzten Bild sind ungefähr. Von Teilstrich zu Teilstrich wird die Zeit zehnmal so lang.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
     if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('stelle').oninput = () => { ton.start(); ruf('rs', false); const e = $('stelle'); if (stufe === PASS) { if (fertig) e.value = Z.e; else { Z.e = +e.value; Z.falsch = 0; } } else if (stufe === LEU) { if (fertig) e.value = Z.g; else { Z.g = +e.value; Z.falsch = 0; } } else { Z.i = +e.value; Z.j = FUNDE[Z.i][0]; ton.ping(260 + 60 * Z.i, .15, .05, 'triangle'); } if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { void e; q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
