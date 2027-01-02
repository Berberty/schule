// Ablauf: hineinschauen, vier Takte einzeln auslösen, die Kurbel selbst drehen, Verdichtung verstellen, vier Zylinder, Gas geben. Danach ist alles frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { Schaden } from './schaden.js';
import { Lauf, STOERUNG, SCHADEN, GERETTET } from './kaputt.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, atan2, hypot, round, PI } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => max(a, min(b, x));
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, ZEITLUPE = 60;
let S, Z, stufe = 0, art = 'lauf', w = 0, tempo = 0, gas = 1, r = 10, n = P.LEER, ziel = null, warte = 0, gedreht = 0, hand = 0, vonAllein = false, stand = 0, fertig = false, zug = null, vollDa = false, warTief = false, warHoch = false, fertig2 = false, lade = 1, spaet = 0, wackel = 0, echtzeit = false, lupe = ZEITLUPE;
// stufe: 0 Start, 1 ein Zylinder, 2 bis 5 die vier Takte, 6 selbst drehen, 7 Verdichtung, 8 vier Zylinder, 9 Gas geben, 10 alles frei
// art: lauf (vier Zylinder in Zeitlupe), takt (ein Takt bis zum Halt), hand, druck, gas
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;
const zahl = x => String(round(x));

const TAKT = [null, null,
  ['Der Kolben zieht nach unten und saugt Luft herein. Eine Düse sprüht Benzin dazu.', 'Zusammendrücken'],
  ['Alle Ventile sind zu. Der Kolben presst alles auf ein Zehntel zusammen. Das kostet Kraft.', 'Zünden!'],
  ['Rund 2000 Grad! Das heiße Gas stößt den Kolben hinunter. Nur dieser Takt treibt an.', 'Abgas ausstoßen'],
  ['Der Kolben schiebt das Abgas hinaus. Dann beginnt alles von vorn.', 'Selbst drehen']];
const LAEUFT = [, , 'Einlass auf, Kolben hinunter …', 'Alles zu, Kolben hinauf …', 'Der Funke zündet das Gemisch …', 'Auslass auf, Kolben hinauf …'], BEIM = ['Ansaugen: Luft und Benzin strömen herein.', 'Verdichten: Du musst gegen den Druck drücken.', 'Arbeiten: Jetzt schiebt das Gas selbst!', 'Ausstoßen: Das Abgas muss hinaus.'];
const PF = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', PFEIL_R = `hochschieben<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" ${PF}`, PFEIL_L = `<svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" ${PF}nach links`;
let satzJetzt = ''; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const knopf = (t, nt = '', gut = false) => { const e = $('eins'), m = $('noch'); e.textContent = t; const leer = !t && !nt && (stufe === 7 || stufe === 9); e.hidden = !t && !leer; e.style.visibility = leer ? 'hidden' : ''; if (leer) e.textContent = NB; m.textContent = nt; m.hidden = !nt; $('haupt').hidden = !t && !nt && !leer; e.classList.toggle('gruen', gut); e.classList.toggle('gold', !gut); };
const sperre = an => $('eins').setAttribute('aria-disabled', an), gesperrt = () => $('eins').getAttribute('aria-disabled') === 'true';

function stelleRegler() {
  const a = { druck: ['Verdichtung (Bild übertrieben)', 4, 14, .1, r], gas: ['Drehzahl', 0, 100, 1, gas * 100, 'Gas'], bruch: !bruch && ['Drehzahl', 0, 100, 1, gas * 100, 'Gas'], turbo: ['Luftdruck', 1, 3.1, .05, lade], klopf: ['Verdichtung', 8, 16, .1, r] }[art], e = $('rw'); $('regler').hidden = !a; $('werte').hidden = art !== 'druck' && art !== 'turbo' && (art !== 'bruch' || !!bruch); if (!a) return; $('rn').textContent = a[0];
  [e.min, e.max, e.step, e.value] = a.slice(1, 5); e.setAttribute('aria-label', a[5] || a[0]); wertZeigen();
}
function wertZeigen() {
  if (art === 'turbo') { $('tb').textContent = 'Luft im Zylinder'; $('ta').textContent = 'Turbine, U/min'; $('wert').textContent = `${lade.toFixed(1).replace('.', ',')}${NB}bar`; $('wb').textContent = `${(lade ** .9).toFixed(1).replace('.', ',')}-fach`; $('wa').textContent = `${round(169 * Math.sqrt((lade - 1) / 2.1))}${lade > 1 ? NB + '000' : ''}`; $('rw').setAttribute('aria-valuetext', `${lade.toFixed(1).replace('.', ',')} bar`); }
  if (art === 'klopf') { $('wert').textContent = `${round(r)}${NB}:${NB}1`; $('rw').setAttribute('aria-valuetext', `${round(r)} zu 1`); }
  if (art === 'druck') { $('tb').textContent = 'Bewegung, höchstens'; $('ta').textContent = 'Abgas'; $('wert').textContent = `${round(r)}${NB}:${NB}1`; $('wb').textContent = `${round(P.anteil(r) * 100)}${NB}%`; $('wa').textContent = `${zahl(round((P.ende(r) - 273) / 10) * 10)}${NB}°C`; $('rw').setAttribute('aria-valuetext', `${round(r)} zu 1`); }
  if (art === 'gas') { $('wert').textContent = `${zahl(round(n / 50) * 50)}${NB}je${NB}Minute`; $('rw').setAttribute('aria-valuetext', `${round(gas * 100)} Prozent Gas`); }
  if (art === 'bruch' && L) { $('tb').textContent = 'Kühlwasser'; $('ta').textContent = 'Kraft'; $('wb').textContent = `${round(L.T)}${NB}°C`; $('wb').classList.toggle('heiss', L.T > 112); $('wa').textContent = `${round(L.kraft)}${NB}%`; $('wert').textContent = `${zahl(round(L.n / 50) * 50)}${NB}je${NB}Minute`; $('wert').classList.toggle('heiss', L.n > 7400); $('rw').setAttribute('aria-valuetext', `${round(gas * 100)} Prozent Gas`); }
  const ruft = art === 'bruch' && L && !L.aus && gas < .05 && !bruch || stufe === 7 && !warTief && r > 9.9 && r < 10.1; const h = $('schieb'); h.hidden = !ruft; const rechts = stufe === 9 || art === 'bruch'; if (ruft && String(rechts) !== h.dataset.s) { h.dataset.s = rechts; h.innerHTML = rechts ? PFEIL_R : PFEIL_L; h.style.left = rechts ? '' : 'auto'; h.style.right = rechts ? '' : 'calc(40% + 22px)'; } $('rw').classList.toggle('ruft', ruft);
}
// Jede Stufe stellt sich ganz selbst her, darum geht „Zurück“ überall mit derselben Funktion
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Motor mit vier Takten: Nicolaus Otto, 1876', 1: 'Vier Takte vorgeschlagen: Alphonse Beau de Rochas, 1862', 3: 'Erst verdichten, dann zünden: Nicolaus Otto, 1876', 4: 'Zündkerze mit Hochspannung: Gottlob Honold, 1902', turbo: 'Turbolader: Alfred Büchi, 1905' };
function geheZu(s, rueck = false) {
  Z.wach(false); L = bruch = null;
  const vorher = S.nach; echtzeit = false; stufe = s; ziel = null; warte = 0; vonAllein = false; zug = null; r = 10; lade = 1; spaet = 0; document.body.classList.toggle('idle', s === 0); $('zurueck').hidden = s === 0; $('art').hidden = s !== 10; sperre(false);
  const einzeln = s >= 1 && s <= 7; if ((einzeln ? 'eins' : 'ganz') !== vorher) S.fahr(einzeln ? 'eins' : 'ganz', ruhig ? 2.4 : 2); S.dreh.a = S.dreh.b = 0; ton.motor(0);
  if (s === 0) { art = 'lauf'; gas = 1; satz('Ein Automotor, aufgeschnitten und in Zeitlupe. Schau in einen Zylinder hinein!'); knopf('Hineinschauen', 'Kaputt machen'); }
  if (s === 1) { art = 'takt'; w = 0; satz('Der Kolben kann nur auf und ab. Er hängt an der Kurbelwelle, die am Ende die Räder dreht.'); knopf('Luft ansaugen'); }
  if (s >= 2 && s <= 5) { art = 'takt'; gas = 1; if (rueck) { w = (s - 1) * 180 - .01; angekommen(); } else { w = (s - 2) * 180; ziel = (s - 1) * 180 - .01; satz(LAEUFT[s]); knopf(TAKT[s][1]); sperre(true); klang(s - 2); } }
  if (s === 6) freiHand(); if (s === 7) druck();
  if (s === 8) { art = 'lauf'; gas = 1; satz('Vier Zylinder, jeder in einem anderen Takt. So treibt immer genau einer an und schiebt die drei anderen mit.'); knopf('Gas geben'); }
  if (s === 9) vollgas(); if (s === 10) { $('art').hidden = false; freies('gas'); }
  $('takte').hidden = !(einzeln && s > 1); if ((s === 1 || s === 8) && S.fahrt < 1) sperre(true); stelleRegler(); wer(WER[s]); platz();      // erst ankommen, dann weitertippen
}
function angekommen() { ziel = null; const t = TAKT[stufe]; satz(t[0]); knopf(t[1]); sperre(false); }
function freiHand() { art = 'hand'; w = max(0, P.runde(w)) % 720; if (w > 719) w = 0; hand = w; gedreht = 0; fertig = false; satz('Zieh den gelben Griff im Kreis und dreh die Kurbel selbst!'); knopf(stufe === 6 ? '' : 'Von allein drehen', stufe === 6 ? 'Von allein drehen' : ''); }
function druck() { art = 'druck'; fertig2 = false; w = 250; r = 10; warTief = warHoch = false; satz('Warum erst zusammendrücken? Probier es aus: gleich viel Benzin, aber weniger Verdichtung. Schieb nach links!'); knopf('', ''); }
function vollgas() { art = 'gas'; gas = 0; echtzeit = false; lupe = ZEITLUPE; n = P.LEER; vollDa = false; w = P.runde(w); ton.start(); satz('Der Motor läuft im Leerlauf. Mehr Gas heißt: mehr Luft und Benzin, stärkere Stöße.'); knopf('', TEMPO()); }
const TEMPO = () => echtzeit ? 'Wieder Zeitlupe' : 'Echtes Tempo', DREHT = () => `Es zündet ${round(P.zuendungen(n))}-mal in jeder Sekunde.`;
function gasText() {
  if (echtzeit) satz(gas < .05 ? 'So schnell läuft er schon im Leerlauf: 15 Umdrehungen in jeder Sekunde. Gib Gas!' : n > 7050 ? `Echtes Tempo: 240 Zündungen je Sekunde. Das Auge sieht nur noch Schleier, das Ohr hört sie als einen Ton.` : `${DREHT()} Kein Auge kommt mehr mit.`);
  else if (gas > .08 || vollDa) satz(vollDa && n > 7050 ? `${zahl(P.VOLL)}${NB}Umdrehungen in der Minute: Es zündet 240-mal in jeder Sekunde! Das Bild läuft ${ZEITLUPE}-mal langsamer.` : `${DREHT()} Das Bild läuft ${ZEITLUPE}-mal langsamer. ${vollDa ? '' : gas < .97 ? 'Gib Vollgas!' : 'Gleich da …'}`);
}
function freies(a) {
  Z.wach(false); L = bruch = null;
  for (const b of $('art').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.s === a); ton.motor(0); const z = a === 'gas' ? 'ganz' : 'eins'; if (S.nach !== z) S.fahr(z, 2); gas = 1; r = 10; lade = 1; spaet = 0; vonAllein = false; zug = null; sperre(false); $('art').hidden = false;
  if (a === 'hand') { freiHand(); knopf(TIEF, 'Von allein drehen'); } if (a === 'druck') { druck(); satz('Gleich viel Benzin, verschiedene Verdichtung: Achte auf das Abgas!'); knopf(TIEF, ''); } if (a === 'gas') { vollgas(); knopf(TIEF, TEMPO()); }
  $('takte').hidden = a === 'gas'; stelleRegler(); wer(); platz();
}
const TIEF = 'Tiefer hinein', KAPITEL = () => ['turbo', 'klopf', 'bruch'].includes(art);
// Vertiefung: freiwillig, von „Tiefer hinein“ aus, jedes Kapitel für sich
function kapitel(a) {
  document.body.classList.remove('idle'); $('zurueck').hidden = false;
  zuTafel(); stufe = 10; echtzeit = false; art = a; w = 0; gas = 1; r = a === 'turbo' ? 9 : 10; lade = 1; spaet = 0; vonAllein = false; zug = null; fertig = false; $('art').hidden = true; $('takte').hidden = false; ton.motor(0); sperre(false); S.fahr(a, 2); S.dreh.a = S.dreh.b = 0;
  if (a === 'turbo') { satz('Abgas dreht ein Rad. Auf derselben Welle sitzt ein zweites, das Frischluft in den Zylinder presst. Schieb hoch!'); knopf('Fertig'); }
  if (a === 'klopf') { satz('Warum nicht noch viel stärker verdichten? Schieb nach rechts und hör genau hin!'); knopf('Fertig'); }
  stelleRegler(); wer(WER[a]); platz();
}
// ---------- Kaputt machen: Störungen wählen, Gas geben, zusehen, Schadensbericht. Derselbe Lauf geht danach noch einmal mit Schutz ----------
const gesehen = new Set(), wahl = { fehler: { benzin: false, diesel: false, wasser: false, gang: false }, schutz: false }; let L = null, bruch = null, wartet = null, woher = 10, lage = '', gerettetSeit = 0;
const BILD = { benzin: '<path d="M30 60V16h26v44M24 60h38M56 30h8v20a5 5 0 0 0 10 0V26l-8-8" stroke="#c9d5f7"/><path d="M36 42l6-6 3 5 7-9" stroke="#ff8d7a"/>', diesel: '<path d="M50 10c12 16 18 24 18 34a18 18 0 0 1-36 0c0-10 6-18 18-34z" stroke="#ffc52e"/><path d="M40 34l20 20M60 34L40 54" stroke="#ff8d7a"/>', wasser: '<path d="M44 12h12v28a14 14 0 1 1-12 0z" stroke="#c9d5f7"/><path d="M50 26v22" stroke="#ff8d7a" stroke-width="7"/><path d="M70 18h8M70 28h8" stroke="#72bdff"/>', gang: '<path d="M28 14v42M50 14v42M72 14v42M28 35h44" stroke="#c9d5f7"/><circle cx="50" cy="56" r="7" stroke="#ff8d7a"/>' };
function auswahl() {
  if (art !== 'bruch') woher = stufe; L = bruch = wartet = null; ton.motor(0); document.body.classList.remove('idle'); $('zurueck').hidden = false; wer();
  const k = tafel(`<h2>Mach den Motor kaputt</h2><p>Was soll schiefgehen? Du darfst auch mischen.</p><div class="bilder stoer">${Object.entries(STOERUNG).map(([n, [a, b]]) => `<button data-f="${n}" aria-pressed="${wahl.fehler[n]}">${SVG(BILD[n])}<b>${a}</b>${b}</button>`).join('')}</div><div class="reihe arten"><button data-z="0">Ohne Schutz</button><button data-z="1">Mit Schutz</button></div><p class="zahl">${gesehen.size ? `Schon gesehen: ${gesehen.size} von ${Object.keys(SCHADEN).length} Schäden.` : 'Es geht jedes Mal anders aus.'}</p><div class="reihe"><button class="gold">Motor starten</button></div>`);
  const zeig = () => { for (const b of k.querySelectorAll('[data-f]')) b.setAttribute('aria-pressed', wahl.fehler[b.dataset.f]); for (const b of k.querySelectorAll('[data-z]')) b.setAttribute('aria-pressed', wahl.schutz === (b.dataset.z === '1')); k.querySelector('.gold').setAttribute('aria-disabled', !Object.values(wahl.fehler).some(x => x)); }; zeig();
  for (const b of k.querySelectorAll('[data-f]')) b.onclick = () => { const n = b.dataset.f; wahl.fehler[n] = !wahl.fehler[n]; if (wahl.fehler[n] && n === 'benzin') wahl.fehler.diesel = false; if (wahl.fehler[n] && n === 'diesel') wahl.fehler.benzin = false; zeig(); }; for (const b of k.querySelectorAll('[data-z]')) b.onclick = () => { wahl.schutz = b.dataset.z === '1'; zeig(); };
  k.querySelector('.gold').onclick = e => { if (e.currentTarget.getAttribute('aria-disabled') !== 'true') starten(); }; k.querySelector('.zu').onclick = verlasse;
}
function verlasse() { zuTafel(); if (woher === 0) geheZu(0); else { stufe = 10; freies('gas'); satz('Jetzt ist alles frei. Dreh, verstell, gib Gas!'); } }
function starten(weiter = null) {
  ton.start(); zuTafel(); stufe = 10; echtzeit = false; art = 'bruch'; w = weiter ? 0 : 20; gas = 0; r = 10; lade = 1; spaet = 0; vonAllein = false; zug = null; bruch = wartet = null; lage = ''; gerettetSeit = 0; document.body.classList.remove('idle'); $('zurueck').hidden = false; $('art').hidden = $('takte').hidden = true; sperre(false); S.fahr('eins', 1.4); S.dreh.a = S.dreh.b = 0; Z.wach(true); Z.ruecksetzen();
  L = new Lauf({ ...wahl.fehler }, wahl.schutz, gesehen); satz('Der Motor läuft im Leerlauf. Gib Gas!'); gangKnopf(); stelleRegler(); wer(); platz();
}
const gangKnopf = () => knopf('', wahl.fehler.gang && L && !L.aus && !bruch ? 'Kleineren Gang einlegen' : 'Andere Störung');
function bruchText() {                                                           // was man gerade sieht, bevor etwas bricht
  const f = L.fehler; if (L.rettung) { if (lage !== L.rettung) { lage = L.rettung; gerettetSeit = L.zeit; satz(GERETTET[lage].satz); knopf('Warum hält er?', wahl.fehler.gang && lage !== 'gang' && lage !== 'diesel' ? 'Kleineren Gang einlegen' : 'Andere Störung', true); auftritt($('eins')); } return; }
  const n = L.ueber > 0 ? 'zuviel' : L.glueck ? 'glueck' : L.aussetzer > .25 ? 'stottert' : L.T > 122 ? 'glueht' : L.klopf > .1 ? 'klopft' : f.wasser && L.T > 100 ? 'heiss' : f.wasser && L.fuell < .9 ? 'leckt' : gas < .05 ? 'leer' : f.gang && L.n > 2500 ? 'gang' : 'laeuft'; if (n === lage) return; lage = n;
  satz({ zuviel: `Die Räder drehen den Motor mit Gewalt schneller!`, glueck: 'Glück gehabt: Dafür war er zu langsam. Gib mehr Gas und versuch es noch einmal!', stottert: 'Er stottert. Viele Funken zünden nicht, aus dem Auspuff kommt grauer Rauch.', glueht: 'Viel zu heiß! Der Zylinderkopf verzieht sich schon.', klopft: 'Hörst du das Klirren? Das Benzin zündet von selbst, schon vor der Flamme. Bleib auf dem Gas!', heiss: 'Ohne Wasser bleibt die Wärme im Metall. Die Temperatur steigt und steigt.', leckt: 'Das Kühlwasser läuft aus. Noch merkt man nichts. Gib Gas!', leer: 'Der Motor läuft im Leerlauf. Gib Gas!', gang: 'Jetzt fährst du schnell. Was passiert, wenn du zu weit herunterschaltest?', laeuft: f.benzin ? 'Bei wenig Gas merkt man das falsche Benzin kaum. Gib mehr Gas!' : f.gang ? 'Noch schneller, dann lohnt sich das Schalten!' : 'Er läuft. Noch.' }[n]);
}
function brechen(k) {                                                            // Jetzt geschieht es: kurz Zeitlupe, dann läuft der Motor aus
  const d = SCHADEN[k]; gesehen.add(k); L.aus = true; Z.brich(k); let bis = d.ende; if (k === 'pleuel') bis = Z.seite > 0 ? 270 : 90; if (k === 'schlag') bis = 360; const um = k === 'pleuel' ? 360 : 720; let weg = ((bis - w) % um + um) % um; weg += d.runden * 360; if (k !== 'pleuel' && d.runden % 2) weg += 360;
  bruch = { k, weg, rest: weg, t: 0, n: L.n }; if (S.nach !== d.sicht) S.fahr(d.sicht, .9); satz(d.satz); knopf('Was ist passiert?', k === 'dampf' ? 'Noch einmal starten' : 'Andere Störung'); stelleRegler(); sperre(true); $('noch').hidden = true; platz(); wackel = ruhig ? 0 : k === 'nass' ? 0 : 2.5; if (k !== 'nass') { ton.schlag(1); ton.klopf(); } if (k === 'flamme' || k === 'dampf') ton.rausch(3, .3, 900, 2600); wertZeigen();
}
function bruchLauf(dt) {
  if (bruch) { const b = bruch, q = b.weg ? b.rest / b.weg : 0; b.t += dt; if (b.t > 3.4 && ['dampf', 'steg', 'flamme'].includes(b.k) && S.nach === 'kopf') S.fahr('eins', 1.6); const v = b.rest <= 0 ? 0 : min(b.rest / max(dt, .001), (b.t < 1.1 ? 90 : 420) * Math.sqrt(q) + 25); b.rest -= v * dt; if (b.rest < .01) b.rest = 0; L.n = b.rest ? b.n * Math.sqrt(q) : 0; L.kraft = 0; ton.motor(b.rest ? max(4, P.zuendungen(L.n)) : 0, .5 * q); wertZeigen(); if (gesperrt() && !b.rest && b.t > 2) { sperre(false); $('noch').hidden = false; auftritt($('eins')); platz(); } return v; }
  if (S.fahrt < 1 && L.zeit === 0) return 60;
  if (!wartet) { const k = L.schritt(dt, gas); if (k) wartet = k; } ton.motor(L.n > 60 ? P.zuendungen(L.n) : 0, gas); if (!wartet) bruchText(); wertZeigen(); spaet = L.spaet; Z.kalt = L.rettung === 'diesel' || L.aussetzer > .15 && kaltJetzt; return L.n * 6 / (L.n > 7600 ? 130 : ZEITLUPE);
}
let kaltJetzt = false;
function bericht() {
  const d = bruch ? SCHADEN[bruch.k] : GERETTET[L.rettung], k = tafel(bruch ? `<h2>${d.name}</h2><dl class="bericht"><dt>Warum?</dt><dd>${d.was}</dd><dt>Die Folge</dt><dd>${d.folge}</dd><dt class="gut">So passiert es nicht</dt><dd>${d.schutz}</dd></dl><div class="reihe"><button class="gold">${wahl.schutz ? 'Andere Störung' : 'Noch einmal mit Schutz'}</button><button class="b">${wahl.schutz ? 'Was ist echt?' : 'Andere Störung'}</button></div>` : `<h2>${d.name}</h2><p>${d.text}</p><div class="reihe"><button class="gold">Andere Störung</button><button class="b">Ohne Schutz</button></div>`);
  const g = k.querySelector('.gold'), b = k.querySelector('.b'); if (bruch) { g.onclick = wahl.schutz ? auswahl : () => { wahl.schutz = true; starten(); }; b.onclick = wahl.schutz ? bruchEcht : auswahl; } else { g.onclick = auswahl; b.onclick = () => { wahl.schutz = false; starten(); }; } k.querySelector('.zu').onclick = () => { zuTafel(); platz(); };
}
function bruchEcht() { tafel(`<h2>Was ist echt?</h2><ul><li>Alle diese Schäden kommen an echten Motoren vor. Der Motor hier ist selbst entworfen.</li><li>Die Zeit ist gerafft: In echt dauert Überhitzen Minuten, Klopfschäden brauchen oft länger.</li><li>Ab welcher Temperatur oder Drehzahl etwas bricht, ist gewählt und jedes Mal ein wenig anders. In echt hängt es vom Motor ab.</li><li>Ein heutiges Auto hat den Schutz immer eingeschaltet. Hier kannst du ihn zum Ausprobieren abstellen.</li></ul><div class="reihe"><button class="gold">Andere Störung</button></div>`).querySelector('.gold').onclick = auswahl; }
function nochmal() { const T = L.T; starten(true); L.T = T; L.fuell = .3; L.aus = true; Z.wasserTiefe = .5; brechen('schlag'); }

const klang = t => { if (t === 0) ton.rausch(1.9, .16, 500, 900); if (t === 1) ton.rausch(1.9, .07, 300, 1500); if (t === 2) ton.schlag(.9); if (t === 3) ton.rausch(1.9, .16, 700, 260); };

function platz() {                                                              // freie Fläche für das Bild
  const b = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > b * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 8 : quer ? 20 : 56; let re = quer ? u.left : b, un = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) re = min(re, k.left); else un = min(un, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, re - l), h: max(120, un - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Tafeln ----------
let folge = 0, letzter = 0, seit = 0, tippOrt = [0, 0], nahe = false;            // zweiter Tipp eines Doppeltipps und Weitertippen beim Warten lösen nichts aus
addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; nahe = hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 60; tippOrt = [e.clientX, e.clientY]; }, true);
addEventListener('click', e => { if (e.detail && nahe && folge < seit && e.target.closest?.('button')) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(html) { const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); k.focus({ preventScroll: true }); seit = performance.now(); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; platz(); return k; }
function zu() { cancelAnimationFrame(tropfenLauf); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); if (stufe === 9) { stufe = 10; $('art').hidden = false; for (const b of $('art').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.s === 'gas'); knopf(TIEF, TEMPO()); satz('Jetzt ist alles frei. Dreh, verstell, gib Gas!'); wer(); } platz(); $('rw').focus({ preventScroll: true }); }
function klopfText() { const k = KLOPFT(); satz(k ? 'Es klopft! Der Rest zündet von selbst, bevor die Flamme ankommt. Ein Sensor am Motorblock hört das.' : r > 12 ? 'Noch brennt es sauber: Die Flamme läuft vom Funken aus durch das Gemisch. Noch weiter!' : 'Die Flamme läuft ruhig vom Funken aus durch das Gemisch. Schieb nach rechts!'); knopf(k ? 'Später zünden' : 'Fertig'); }
const SVG = b => `<svg viewBox="0 0 100 70" fill="none" stroke-width="4" stroke-linecap="round" aria-hidden="true">${b}</svg>`, zuTafel = () => { cancelAnimationFrame(tropfenLauf); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); };
function tiefer() {
  if (stufe === 9) stufe = 10; if (KAPITEL()) { freies('gas'); satz('Jetzt ist alles frei. Dreh, verstell, gib Gas!'); }
  const k = tafel(`<h2>Tiefer hinein</h2><div class="bilder drei"><button data-k="turbo">${SVG('<circle cx="32" cy="38" r="19" stroke="#ff9a3c"/><circle cx="70" cy="38" r="19" stroke="#72bdff"/><path d="M32 38H70" stroke="#f4f7ff"/><path d="M32 26v24M20 38h24M70 26v24M58 38h24" stroke="#c9d5f7" stroke-width="3"/>')}<b>Turbolader</b>Kraft aus dem Abgas</button><button data-k="klopf">${SVG('<path d="M26 12V58H74V12" stroke="#c9d5f7"/><path d="M50 12v12" stroke="#ffc52e"/><path d="M36 30a16 12 0 0 0 28 0" stroke="#ff9a3c"/><path d="M30 46l8 6M70 46l-8 6M34 38l-6-4M66 38l6-4" stroke="#f4f7ff"/>')}<b>Klopfen</b>Wenn es falsch zündet</button><button data-k="energie">${SVG('<path d="M8 35H40C58 35 58 16 76 16H92" stroke="#7ff0a8" stroke-width="9"/><path d="M8 41H38C58 41 58 56 76 56H92" stroke="#ff8d7a" stroke-width="13"/>')}<b>Energie</b>Wohin geht sie?</button><button data-k="bruch" class="breit"><b>Kaputt machen</b>Falsches Benzin, kein Kühlwasser, falscher Gang</button></div><div class="reihe"><button class="gold">Selbst weiter probieren</button><button class="b">Zum Ergebnis</button></div>`);
  for (const b of k.querySelectorAll('[data-k]')) b.onclick = () => b.dataset.k === 'energie' ? energie() : b.dataset.k === 'bruch' ? auswahl() : kapitel(b.dataset.k); k.querySelector('.gold').onclick = zu; k.querySelector('.b').onclick = ergebnis;
}
// Hundert Tropfen: wie viele werden Bewegung, wie viele Wärme?
const ARTEN = { best: ['Bestfall', 40, 'Der beste Automotor bei bester Drehzahl: Von 100 Tropfen Benzin treiben gut 40 an. Der Rest heizt Abgas und Kühlwasser.'], alltag: ['Im Verkehr', 25, 'Mit Ampeln und Leerlauf kommen nur 14 bis 30 von 100 am Rad an, je nach Fahrt.'], strom: ['Elektroauto', 89, 'Aus dem Akku kommen 87 bis 91 von 100 am Rad an, Bremsen lädt nach. Im Kraftwerk kann aber schon vorher Wärme verloren gehen.'] };
let tropfenLauf = 0;
function energie(a = 'best') {
  cancelAnimationFrame(tropfenLauf); const [, gut, text] = ARTEN[a], k = tafel(`<h2>Wohin geht die Energie?</h2><canvas id="tropfen" role="img" aria-label="Von 100 Teilen Energie werden ${gut} zu Bewegung"></canvas><p id="erklaert">${text}</p><div class="reihe arten">${Object.entries(ARTEN).map(([n, q]) => `<button data-a="${n}" aria-pressed="${n === a}">${q[0]}</button>`).join('')}</div><div class="reihe"><button class="gold">Fertig</button></div>`);
  for (const b of k.querySelectorAll('[data-a]')) b.onclick = () => energie(b.dataset.a); k.querySelector('.gold').onclick = tiefer;
  const c = $('tropfen'), g = c.getContext('2d'), B = c.clientWidth, H = c.clientHeight, d = min(2, devicePixelRatio || 1), t0 = performance.now(), R = min(H / 28, B / 74); c.width = B * d; c.height = H * d; g.scale(d, d);
  const art_ = Array.from({ length: 100 }, (_, i) => (i * 37 % 100) < gut), platzG = [0, 0], orte = art_.map((ja, i) => { const n = platzG[ja ? 0 : 1]++, z = ja ? 0 : 1, je = 20, hoch = Math.ceil(gut / je); return { x0: R * 1.6 + (i % 10) * R * 2.35, y0: H / 2 + ((i / 10 | 0) - 4.5) * R * 2.35, x1: B - R * 1.4 - (je - 1 - n % je) * R * 2.05, y1: 24 + R + (n / je | 0) * R * 2.15 + z * (hoch * R * 2.15 + 30), ja }; });
  const male_ = t => { if ($('karte').hidden || !c.isConnected) return; const s = (t - t0) / 1000; g.clearRect(0, 0, B, H); let nG = 0, nW = 0; orte.forEach((o, i) => { const q = klemm((s - .5 - i * .022) / .9), e = q * q * (3 - 2 * q); if (q >= 1) o.ja ? nG++ : nW++; g.fillStyle = q < .5 ? '#ffc52e' : o.ja ? '#7ff0a8' : '#ff8d7a'; g.beginPath(); g.arc(o.x0 + (o.x1 - o.x0) * e, o.y0 + (o.y1 - o.y0) * e - Math.sin(e * PI) * 14, R * .9, 0, 7); g.fill(); });
    const hoch = Math.ceil(gut / 20), xl = B - R * 2.4 - 19 * R * 2.05; g.font = '700 18px "Barlow Condensed"'; g.fillStyle = '#7ff0a8'; g.fillText(`${nG} Bewegung`, xl, 17); g.fillStyle = '#ff8d7a'; g.fillText(`${nW} Wärme`, xl, 17 + hoch * R * 2.15 + 30); if (s < 4.2) tropfenLauf = requestAnimationFrame(male_); }; tropfenLauf = requestAnimationFrame(male_);
}
function ergebnis() {
  if (KAPITEL()) freies('gas');
  const k = tafel(`<h2>Aus Feuer wird Drehung</h2><ol class="kette"><li><b>Feuer</b> macht das Gas heiß. Es will sich ausdehnen.</li><li><b>Der Kolben</b> weicht aus. Dabei kühlt das Gas ab: Seine Wärme wird zu Bewegung.</li><li><b>Die Kurbelwelle</b> macht aus dem Auf und Ab eine Drehung.</li></ol><p>Der Rest der Wärme geht mit Abgas und Kühlwasser verloren. Die besten Automotoren machen gut <b>40${NB}%</b> der Energie im Benzin zu Bewegung, Rennmotoren auf dem Prüfstand gut <b>50${NB}%</b>.</p><div class="reihe"><button class="gold">Tiefer hinein</button><button class="e">Wer hat es erfunden?</button><button class="b">Was ist echt?</button></div>`); k.querySelector('.e').onclick = erfinder;
  k.querySelector('.gold').onclick = tiefer; k.querySelector('.b').onclick = echt;
}
const ERFINDER = [
  ['1862', 'Alphonse Beau de Rochas', 'beschreibt die vier Takte auf Papier. Einen Motor baut er nicht.'],
  ['1873', 'Christian Reithmann', 'lässt in München einen Motor mit vier Takten laufen. Das ergab später ein Streit um Ottos Patent.'],
  ['1876', 'Nicolaus Otto', 'baut den Viertaktmotor, der sich durchsetzt. Sein Patent wird 1886 aufgehoben, weil Beau de Rochas früher war.'],
  ['1886', 'Carl Benz', 'meldet sein Auto mit Benzinmotor zum Patent an.'],
  ['1902', 'Gottlob Honold', 'entwickelt bei Bosch die Zündung mit Hochspannung und Zündkerze.'],
  ['1905', 'Alfred Büchi', 'lässt sich den Turbolader patentieren.'],
];
function erfinder() { tafel(`<h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Zurück</button></div>`).querySelector('.gold').onclick = ergebnis; }
function echt() {
  const k = tafel(`<h2>Was ist echt?</h2><ul><li>Vorbild sind heutige Zweiliter-Turbomotoren: Bohrung 83${NB}mm, Hub 92${NB}mm, bis 7200 Umdrehungen je Minute. Der Motor hier ist selbst entworfen.</li><li>Auch in echt gibt es Automotoren mit verstellbarer Verdichtung, von 8${NB}:${NB}1 bis 14${NB}:${NB}1. Dort sitzt der Kolben wie hier mal höher, mal tiefer.</li><li>Die Werte zur Verdichtung sind mit einem einfachen Modell gerechnet: Wärme kommt auf einen Schlag dazu, nichts geht an die Wände verloren. Echte Motoren schaffen weniger. Im Bild sind Glut, Pfeil und Tempo übertrieben, damit man den Unterschied sieht.</li><li>Zu stark verdichten darf man nicht: Dann entzündet sich das Benzin von selbst, der Motor klopft.</li><li>Turbolader: Belegt sind bis 2,1${NB}bar Überdruck und 169${NB}000 Umdrehungen je Minute. Die Zwischenwerte am Regler sind geschätzt. Ab welcher Verdichtung es klopft, hängt von Benzin und Motor ab.</li><li>Bei „Echtes Tempo“ zeigt dein Bildschirm nur rund 60 Bilder je Sekunde. Der Schleier ist deshalb aus vielen Augenblicken gemischt, ähnlich wie im Auge.</li><li>Vereinfacht: Der Funke kommt in echt etwas früher, die Ventile öffnen etwas anders. Farben und Teilchen sind nur ein Bild für das Gas.</li><li>Blau in der Wand ist Kühlwasser, braun unten das Schmieröl.</li></ul><div class="reihe"><button class="gold">Zurück zum Ergebnis</button></div>`);
  k.querySelector('.gold').onclick = ergebnis;
}

// ---------- Bild für Bild ----------
const KLOPFT = () => r > 13.4 && !spaet;
function bewege(dt) {
  const vorher = w; let v = 0; if (S.fahrt < 1) stand = 0; else stand += dt; const bereit = S.fahrt >= 1; if (bereit && (stufe === 1 || stufe === 8) && gesperrt()) { sperre(false); auftritt($('eins')); }
  if (art === 'lauf') v = stufe === 8 && !bereit ? 40 : 85;
  if (art === 'takt' && ziel !== null && bereit) { const k = klemm((w % 180) / 180), t = P.takt(w); v = (t === 2 ? 62 : 88) * min(1, .25 + 5 * k, .18 + 5 * (1 - k)); if (w + v * dt >= ziel) { w = ziel; v = 0; angekommen(); auftritt($('eins')); } }
  if (art === 'hand') { if (vonAllein) { v = P.takt(w) === 2 ? 75 : 110; hand = w + v * dt; gedreht += v * dt; } else { v = (hand - w) * min(16, 1 / dt); } }
  if ((art === 'druck' || art === 'turbo' || art === 'klopf') && bereit) v = (art === 'turbo' ? [120, 200, 75, 130] : art === 'klopf' ? [420, 100, P.runde(w) < 386 ? 13 : P.runde(w) < 440 ? 60 : 140, 420] : [400, 90, r < 10 ? 62 - (10 - r) * 4 : 62 + (r - 10) * 9, 330])[P.takt(w)];
  if (art === 'gas') { const zl = P.LEER + (P.VOLL - P.LEER) * gas ** 1.15; n += (zl - n) * (1 - exp(-dt * (zl > n ? 1.5 : 1.9))); lupe *= ((echtzeit ? 1 : ZEITLUPE) / lupe) ** (1 - exp(-dt * 2.2)); if (echtzeit && lupe < 1.02) lupe = 1; v = n * 6 / lupe; ton.motor(P.zuendungen(n), gas); wertZeigen(); if (!vollDa && n > 7050) { vollDa = true; if (stufe === 9) { knopf('Ergebnis', TEMPO(), true); auftritt($('eins')); } } if (stufe === 9 || echtzeit || gas > .08) gasText(); }
  if (art === 'bruch') v = L ? bruchLauf(dt) : 0;
  w += v * dt; tempo = v;
  if (art === 'bruch' && L) { const a = P.runde(vorher), b = a + v * dt, da = x => a < x && b >= x || a < x + 720 && b >= x + 720; if (da(361)) { kaltJetzt = Math.random() < L.aussetzer; } if (da(367) && L.klopf > .1 && !bruch) { ton.klopf(); wackel = min(1, L.klopf); } if (wartet && da(SCHADEN[wartet].winkel)) { const k = wartet; wartet = null; w += SCHADEN[k].winkel - P.runde(w) - (SCHADEN[k].winkel - P.runde(w) > 360 ? 720 : SCHADEN[k].winkel - P.runde(w) < -360 ? -720 : 0); brechen(k); } }
  if (art !== 'gas' && art !== 'bruch') for (const o of S.nach !== 'ganz' ? [0] : P.VERSATZ) { const a = P.runde(vorher - o), b = P.runde(w - o); if (a < 361 && b >= 361 && b < 420 && stand > .3) { ton.schlag(art === 'lauf' ? .5 : art === 'druck' ? klemm(.8 * P.druck(r), .25, 1.1) : .8); if (art === 'druck') wackel = klemm((r - 11) / 3) * .8; } }
  if (art === 'klopf') { const a = P.runde(vorher), b = P.runde(w); if (KLOPFT() && a < 367 && b >= 367 && b < 420) { ton.klopf(); wackel = 1; } } wackel *= exp(-dt * 7); S.stoss = ruhig ? 0 : wackel * .05 * Math.sin(performance.now() * .13);
  if (art === 'hand') { const t = P.takt(w); if (gedreht > 25) satz(gedreht >= 720 ? 'Vier Takte, zwei Umdrehungen, aber nur einer treibt an. Und das Verdichten kostet sogar Kraft!' : BEIM[t]); if (gedreht >= 720 && !fertig) { fertig = true; if (stufe === 6) { vonAllein = false; hand = w; knopf('Warum verdichten?'); auftritt($('eins')); } } }
  const takt = P.takt(w); if (!$('takte').hidden) [...$('takte').children].forEach((e, i) => e.classList.toggle('da', i === takt));
  if (frei) { const k = 1 - exp(-dt * 7); for (const q in F) F[q] += (frei[q] - F[q]) * k; }
  const schnell = art === 'gas' ? klemm((40 - lupe) / 30) : 0; schleier = schnell; folgeBild = (folgeBild + .618034) % 1;
  S.stell({ w: w - v * dt * schnell * folgeBild, deut: art === 'druck' ? 1 : 0, lade, spaet, klopf: art === 'klopf' && KLOPFT() || art === 'bruch' && L && L.klopf > .1 && !bruch ? 1 : 0, gas: art === 'gas' || art === 'bruch' ? .25 + .75 * gas : gas, r, pfeil: art === 'gas' || art === 'klopf' || art === 'bruch' ? 0 : 1, griff: art === 'hand' && !vonAllein, ruhig: art === 'gas' ? max(schnell, klemm((n - 2500) / 3000)) : art === 'bruch' && !bruch ? klemm((L.n - 2500) / 3000) : 0 }, dt);
  if (art === 'bruch' && L) Z.stell(L, w, v, bruch ? bruch.weg ? bruch.rest / bruch.weg : 0 : 1, dt);
}
// Echtes Tempo: Wie im Auge verschmelzen viele Augenblicke zu einem Schleier. Jedes neue Bild legt sich halb durchsichtig über die alten, das vermeidet auch Flackern.
let schleier = 0, folgeBild = 0; const NACH = $('nach'), nachG = NACH.getContext('2d', { alpha: false });
function verwisch() {
  const an = schleier > 0, g = S.r.domElement; if (NACH.hidden === an) { NACH.hidden = !an; if (an) NACH.width = 0; } if (!an) return;
  const neu = NACH.width !== g.width || NACH.height !== g.height; if (neu) { NACH.width = g.width; NACH.height = g.height; } nachG.globalAlpha = neu ? 1 : 1 - .86 * schleier; nachG.drawImage(g, 0, 0);
}
function male() {
  S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); verwisch(); let o = {}, da = S.fahrt >= 1; if (da && stufe === 0) o = S.orte('ganz'); else if (da && (stufe === 1 || stufe === 2 && ziel !== null)) o = S.orte('eins'); else if (da && art === 'turbo') o = S.orte('turbo'); else if (da && stufe === 8) o = S.orte('vier');
  if (!$('karte').hidden) o = {}; beschrifte($('schilder'), o, { l: F.x, r: F.x + F.w, o: F.y + 14, u: F.y + F.h }); for (const e of $('schilder').children) { e.style.visibility = e.textContent in o ? 'visible' : 'hidden'; e.classList.toggle('an', e.textContent === 'treibt an'); }
}
let alt = 0; function frame(t) { requestAnimationFrame(frame); const dt = min(.05, (t - alt) / 1000 || 0); if (dt <= 0) return; alt = t; bewege(dt); male(); }      // manche Bildschirme melden zweimal denselben Zeitpunkt

// ---------- Bedienung ----------
$('eins').onclick = () => {
  if (!S || gesperrt()) return; ton.start(); seit = performance.now(); if (art === 'bruch') bericht(); else if (stufe <= 5) geheZu(stufe + 1); else if (stufe === 6) geheZu(7); else if (stufe === 7) geheZu(8); else if (stufe === 8) geheZu(9); else if (stufe === 9) ergebnis(); else if (art === 'klopf' && KLOPFT()) { spaet = 1; satz('Ruhe! Der Computer zündet etwas später. Das kostet ein wenig Kraft, aber der Motor bleibt heil.'); knopf('Fertig', 'Wieder früher'); } else { tiefer(); }
};
function allein() { vonAllein = !vonAllein; hand = w; const t = vonAllein ? 'Anhalten' : 'Von allein drehen'; $('noch').textContent = t; }
$('noch').onclick = () => { if (!S) return; ton.start(); seit = performance.now(); if (stufe === 0) auswahl(); else if (art === 'bruch') { if (bruch?.k === 'dampf') nochmal(); else if (/Gang/.test($('noch').textContent)) { if (L.n < 2200) satz('Dafür bist du zu langsam. Gib erst Gas!'); else { lage = ''; L.schalte(); } } else auswahl(); } else if (art === 'gas') { echtzeit = !echtzeit; $('noch').textContent = TEMPO(); gasText(); } else if (art === 'hand') allein(); else if (art === 'klopf') { spaet = 0; klopfText(); } };
$('zurueck').onclick = () => { ton.start(); const auf = $('karte').hidden ? '' : $('karte').querySelector('h2').textContent; if (auf === 'Mach den Motor kaputt') return verlasse(); if (art === 'bruch') return auf ? zuTafel() : auswahl(); if (!$('karte').hidden) return ({ 'Was ist echt?': ergebnis, 'Wer hat es erfunden?': ergebnis, 'Wohin geht die Energie?': tiefer, 'Tiefer hinein': ergebnis }[$('karte').querySelector('h2').textContent] || zu)(); if (KAPITEL()) return tiefer(); geheZu(stufe - 1, true); };
for (const b of $('art').querySelectorAll('button')) b.onclick = () => freies(b.dataset.s);
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('rw').oninput = () => {
  ton.start(); const x = +$('rw').value; if (art === 'gas' || art === 'bruch') { gas = x / 100; $('schieb').hidden = true; return; }
  if (art === 'turbo') { lade = x; wertZeigen(); satz(lade > 2.7 ? 'Fast dreimal so viel Luft, also auch mehr Benzin und ein viel stärkerer Stoß. Und das Abgas bezahlt!' : lade > 1.4 ? 'Mehr Luft im selben Zylinder. Unterwegs wird sie gekühlt, dann passt noch mehr hinein.' : 'Ohne Druck saugt der Kolben nur, was von selbst hineinströmt. Schieb hoch!'); return; }
  if (art === 'klopf') { r = x; spaet = 0; wertZeigen(); klopfText(); return; }
  r = x; if (r < 5.5) warTief = true; if (r > 12.5 && warTief) warHoch = true; wertZeigen(); if (stufe !== 7 && stufe !== 10) return;
  satz(r < 5.5 ? `Das Gas dehnt sich nur ${round(r)}-fach aus und bleibt glühend heiß: verschenkte Wärme!${warHoch ? '' : ' Jetzt nach rechts!'}` : r > 12.5 ? 'Das Gas dehnt sich 14-fach aus und kühlt stärker ab. Mehr Wärme wird Bewegung, aus gleich viel Benzin!' : warHoch ? 'Je stärker verdichtet, desto kühler das Abgas und desto mehr Bewegung.' : warTief ? 'Es wird besser. Noch stärker verdichten!' : 'Achte auf das Abgas. Noch weiter nach links!');
  if (warHoch && !fertig2 && stufe === 7) { fertig2 = true; knopf('Alle vier Zylinder'); auftritt($('eins')); } };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); if (art === 'hand' && !vonAllein && ['ArrowRight', 'ArrowLeft'].includes(e.key)) { drehe(e.key === 'ArrowRight' ? 12 : -12); e.preventDefault(); } });
for (const q of ['gesturestart', 'gesturechange']) addEventListener(q, e => e.preventDefault(), { passive: false });
function drehe(d) { hand = max(0, hand + d); gedreht += max(0, d); }
{ const g = $('gl'); let q = null; g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; ton.start(); const m = S.kurbelmitte(), R = abs(S.ort(S.zyl[0].o.position.x + .5, 0, -P.KURBEL).x - m.x); q = art === 'hand' && !vonAllein && hypot(e.clientX - m.x, e.clientY - m.y) < max(80, R * 2.6) ? { m, a: atan2(e.clientY - m.y, e.clientX - m.x) } : { x: e.clientX, y: e.clientY, a0: S.dreh.a, b0: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; if (q.m) { if (hypot(e.clientX - q.m.x, e.clientY - q.m.y) < 14) return; const a = atan2(e.clientY - q.m.y, e.clientX - q.m.x); let d = a - q.a; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; q.a = a; drehe(d * 180 / PI); return; } S.dreh.a = klemm(q.a0 - (e.clientX - q.x) * .006, S.nach !== 'ganz' ? -.9 : -.8, S.nach !== 'ganz' ? .45 : .9); S.dreh.b = klemm(q.b0 + (e.clientY - q.y) * .005, -.12, .7); }); for (const x of ['pointerup', 'pointercancel']) g.addEventListener(x, e => { if (e.isPrimary) q = null; }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(q => setTimeout(q, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); Z = new Schaden(S); Z.wach(true); Z.wach(false); Z.g.visible = false; Z.treffer = () => { ton.klopf(); ton.schlag(.6); if (!ruhig) wackel = 1.5; }; S.fahr('ganz', 0); $('eins').disabled = false; geheZu(0); if (location.hash === '#kaputt') auswahl(); Object.assign(F, frei); requestAnimationFrame(frame);
