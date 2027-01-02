// Ablauf: Rechner, Chip, Leitungen, ein Schalter, zwei Schalter, mit sechs Schaltern 1 + 1 rechnen, wieder auftauchen. Danach freiwillig tiefer: große Zahlen addieren, sich etwas merken. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { summe, addiere, ziffern, wert, STELLEN } from './logik.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, log10 } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, geschafft = false, blende = null;
const Z = { auf: 0, aufSoll: 0, an: 0, a: 0, b: 0, rechnen: false, q: 0, strom: 1, add: { z: [ziffern(77), ziffern(51)], s: [], ueber: [], bis: 0, dran: -1, lauf: -1, von: 0 } };
let gemerkt = 0, warAus = false;                                                // gemerkt: wie oft geschrieben wurde
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel
// stufe: 0 Rechner, 1 Chip, 2 Leitungen, 3 ein Schalter, 4 zwei Schalter, 5 rechnen, 6 wieder draußen und Auswahl, 7 große Zahlen, 8 merken
const BREIT = [.45, .06, 1.5e-6, 7e-8], WO = ['rechner', 'chip', 'stadt', 'schalter', 'schaltung', 'schaltung', 'rechner', 'addierer', 'speicher'], RUHE = ['rechner', 'chipSchau', 'stadt', 'schalter', 'zwei', 'rechnen', 'rechner', 'addierer', 'speicher'];      // BREIT: Breite des Bilds in Metern
let breit = BREIT[0], breitVon = 0, breitZu = 0, breitT = 1, breitD = 1;

// ---------- Bedienteile ----------
let satzJetzt = $('satz').firstElementChild.textContent; const ANFANG = satzJetzt;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function text() {
  const { a, b, an } = Z;
  return [ANFANG, `Der Prozessor ohne Deckel. Auf dem Chip, groß wie eine Briefmarke, sitzen rund 100${NB}Milliarden Schalter.`, 'Leitungen aus Kupfer in vielen Etagen, ganz unten die Schalter. Ein Haar wäre rund 50-mal so breit wie dieses Bild.',
    an ? 'Spannung am Tor macht den Weg frei: Strom fließt. An heißt 1, aus heißt 0.' : geschafft ? 'Ohne Spannung am Tor ist der Weg gesperrt. Das ist die 0.' : 'Ein Schalter, Transistor genannt. Die drei Blätter aus Silizium sind rund 20 Atome dick. Noch sperrt das Tor den Strom.',
    a && b ? 'Die Lampe leuchtet nur, wenn A und B an sind. So entscheiden Schalter!' : a || b ? `${a ? 'A' : 'B'} lässt den Strom durch, aber ${a ? 'B' : 'A'} sperrt noch.` : 'Zwei Schalter hintereinander. Bring die Lampe zum Leuchten!',
    a && b ? 'Sechs Schalter können rechnen! Beide Wege zur 1 sind gesperrt, dafür ist der Weg zur 2 frei.' : a || b ? `Ein Weg zur Lampe 1 ist frei. Schalte auch ${a ? 'B' : 'A'} ein!` : 'Rechne 1 + 1! Violette Schalter arbeiten umgekehrt: Spannung sperrt sie.',
    'Statt einer Lampe steuert jedes Ergebnis die nächsten Schalter. So rechnen Milliarden zusammen, Milliarden Mal in der Sekunde.',
    Z.add.bis > STELLEN ? `Fertig, wie beim schriftlichen Addieren! Ein heutiger Prozessor schafft 64${NB}Stellen in einem einzigen Takt.` : 'Acht Addierwerke, jedes aus rund 28 Schaltern. Ändere Ziffern durch Antippen, dann rechne!',
    !Z.strom ? 'Strom weg, Ziffer weg! Auch der Arbeitsspeicher vergisst beim Ausschalten alles.' : warAus ? 'Der Strom ist wieder da, die alte Ziffer aber vergessen. Was jetzt hier steht, hat niemand geschrieben.' : gemerkt ? `Gemerkt! Die linke Seite hält die rechte fest und die rechte die linke. So bleibt die ${Z.q}, solange Strom da ist.` : 'Zwei Paare aus Schaltern, im Kreis verbunden: Jedes Paar macht aus 1 eine 0 und aus 0 eine 1. Schreib eine Ziffer hinein!'][stufe];
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erster programmgesteuerter Computer: Konrad Zuse, 1941', 1: 'Erster Chip: Jack Kilby, 1958', 2: 'Leitungen fest auf dem Chip: Robert Noyce, 1959', 3: 'Transistor mit Tor: Mohamed Atalla und Dawon Kahng, 1960', 4: 'Mit Schaltern entscheiden: Claude Shannon, 1937', 5: 'Zwei Sorten Schalter: Frank Wanlass und Chih-Tang Sah, 1963', 8: 'Schaltung, die sich etwas merkt: William Eccles und Frank Jordan, 1918' };
function zeige() {
  const e = $('eins'), n = $('noch'), fertig = stufe < 3 || geschafft; let t = ['Hineinfliegen', 'Tiefer in den Chip', 'Zu einem Schalter', geschafft ? 'Zwei Schalter verbinden' : 'Einschalten', 'Damit rechnen', 'Wieder auftauchen', 'Zum Schluss', Z.add.bis > STELLEN ? 'Neue Zahlen' : 'Rechnen', !Z.strom ? 'Strom einschalten' : 'Strom ausschalten'][stufe], nt = '';
  if (stufe === 3 && geschafft) nt = Z.an ? 'Ausschalten' : 'Einschalten'; if (!stufe) nt = 'Themen'; if (stufe === 7) nt = Z.add.bis > STELLEN ? 'Sich etwas merken' : 'Andere Zahlen'; if (stufe === 8 && warAus) nt = herkunft ? 'Zum Abschluss' : 'Zur Auswahl'; const da = stufe === 3 || stufe === 6 || stufe === 7 || stufe === 8 && gemerkt > 0 || fertig;
  if (e.textContent !== t) seit = performance.now(); e.textContent = t; e.hidden = false; e.style.visibility = da ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit); const s = stufe === 4 || stufe === 5 || stufe === 8; $('haupt').hidden = !da && !s;
  const ab = stufe === 4 || stufe === 5; $('tasten').hidden = !ab; $('merk').hidden = stufe !== 8; $('rechnung').hidden = stufe !== 5 && stufe !== 7; if (stufe === 8) for (const x of $('merk').children) { const i = +x.dataset.q; x.setAttribute('aria-disabled', !bereit || !Z.strom); x.setAttribute('aria-pressed', !!Z.strom && gemerkt > 0 && Z.q === i); x.classList.toggle('gold', !gemerkt && i === 1); } $('mass').hidden = stufe > 3 || !stufe; if (ab) { const ziel = geschafft ? -1 : !Z.a ? 0 : !Z.b ? 1 : -1; for (const x of $('tasten').children) { const i = +x.dataset.i, an = i ? Z.b : Z.a; x.textContent = `${'AB'[i]} ${an ? 'ausschalten' : 'einschalten'}`; x.setAttribute('aria-pressed', !!an); x.classList.toggle('gold', i === ziel); } }
  if (stufe === 5) { $('re').textContent = `${Z.a} + ${Z.b} = ${summe(Z.a, Z.b)}`; $('rl').textContent = `Lampen: ${Z.a && Z.b ? 1 : 0}${NB}${Z.a !== Z.b ? 1 : 0}`; $('rechnung').classList.toggle('gut', !!(Z.a && Z.b)); }
  $('rechnung').classList.toggle('lang', stufe === 7); if (stufe === 7) { const [a, b] = Z.add.z.map(wert), da_ = Z.add.bis > STELLEN; $('re').textContent = `${a} + ${b} = ${da_ ? wert(Z.add.s) : '?'}`; $('rl').textContent = ''; $('rechnung').classList.toggle('gut', da_); }
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(WER[stufe]); } weit($('unten'), stufe < 7 ? stufe / 6 : null); platz();
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function meter(x) { const z = (v, n) => v.toFixed(n).replace('.', ','); return x >= .01 ? `${z(x * 100, 0)}${NB}cm` : x >= .001 ? `${z(x * 1000, 0)}${NB}mm` : x >= 1e-5 ? `${z(x * 1000, 2)}${NB}mm` : `${z(x * 1e6, x < 1e-6 ? 2 : 1)}${NB}Tausendstel${NB}mm`; }

// ---------- Flug von einer Größe zur nächsten: Das alte Bild wächst oder schrumpft weiter, während es im neuen aufgeht ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .55, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const HIN = [['chipNah', 'chip', 1.9], ['dieNah', 'stadtOben', 1.5], ['bodenNah', 'einWeit', 1.5], ['weit', 'paarNah', .9], [null, null, 0]];      // letzter Blick der alten Stufe, erster der neuen, Dauer
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, alt = stufe; stufe = n; geschafft = false; Z.a = Z.b = Z.an = 0; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; breitVon = breit; breitZu = BREIT[min(n, 3)]; if (n === 6 || n === 0) breitZu = BREIT[0]; breitT = 0; breitD = 2.8;
  if (n === 7) neueZahlen(77, 51); if (n === 8) { gemerkt = 0; warAus = false; Z.q = 0; Z.strom = 1; }
  const an = () => { bereit = true; zeige(); if (n === 6) abschluss(); }; if (n > 6 || alt > 6) return tief(alt, n, an); if (WO[n] === WO[alt]) { Z.rechnen = n === 5; S.fahr(RUHE[n], 1.3); spaeter(1.3, an); return zeige(); }
  ton.ping(vor ? 220 : 520, 1.6, .06, 'sine', vor ? 2.4 : .42);
  const einer = (von, zu, dann) => {                                            // eine Stufe hinein oder heraus
    const rein = zu > von, h = HIN[rein ? von : zu], a = rein ? h[0] : h[1], b = rein ? h[1] : h[0], d = h[2]; if (WO[von] === 'rechner') Z.aufSoll = 1;
    const weit = q => ({ ...S.B.schalter, b: S.B.schalter.b * q, h: S.B.schalter.h * q }), B = q => q === 'weit' ? weit(2.7) : q; S.fahr(B(a), d); spaeter(d, () => { schnitt(WO[zu], B(b), WO[von] === 'schalter' && rein ? false : rein); Z.rechnen = zu === 5; if (WO[zu] === 'rechner') { Z.auf = Z.aufSoll = 1; } dann(); });
  };
  if (n === 6) {                                                                // auftauchen: ohne Halt durch alle Größen
    S.fahr('schaltungWeit', 1.3); spaeter(1.3, () => { schnitt('stadt', 'bodenNah', false); S.fahr('stadtOben', 1.7); spaeter(1.7, () => { schnitt('chip', 'dieNah', false); S.fahr('chip', 1.5); spaeter(1.5, () => { schnitt('rechner', 'chipNah', false); Z.auf = 1; Z.aufSoll = 0; S.fahr('rechner', 1.9); spaeter(1.9, an); }); }); });
  } else if (alt === 6 && n === 5) { schnitt('schaltung', 'rechnen', null); Z.rechnen = true; Z.a = Z.b = 1; geschafft = true; an(); }
  else if (n === 0 && alt > 1) { schnitt('rechner', 'rechner', null); Z.auf = Z.aufSoll = 0; an(); }
  else einer(alt, n, () => { if (WO[n] === 'rechner') Z.aufSoll = 0; const d = n === 4 || n === 0 ? 1.7 : 1.5; S.fahr(RUHE[n], d); spaeter(d, an); });
  satz(vor ? ['', 'Die Kühlung hebt ab, darunter liegt der Prozessor …', 'Immer tiefer, tausendmal und noch einmal …', 'Hinab bis zum Silizium …', 'Ein zweiter Schalter kommt dazu …', '', 'Zurück durch Leitungen und Chip …'][n] : 'Wieder ein Stück hinaus …'); zeige();
}
function tief(alt, n, an) {                                                     // zwischen Rechner, Addierer und Speicher: durch den Chip hinein, sonst seitlich hinüber
  ton.ping(n > 6 ? 220 : 520, 1.6, .06, 'sine', n > 6 ? 2.4 : .42); satz(n > 6 ? 'Hinein in den Chip …' : 'Wieder ein Stück hinaus …');
  if (WO[alt] === 'rechner') { Z.aufSoll = 1; S.fahr('chipNah', 1.7); spaeter(1.7, () => { schnitt('chip', 'chip', null); S.fahr('dieNah', 1.3); spaeter(1.3, () => { schnitt(WO[n], 'tiefWeit', true); S.fahr(RUHE[n], 1.6); spaeter(1.6, an); }); }); }
  else if (n > 6) { S.fahr('tiefWeit', 1.1); spaeter(1.1, () => { schnitt(WO[n], 'tiefWeit', null); S.fahr(RUHE[n], 1.4); spaeter(1.4, an); }); }
  else { S.fahr('tiefWeit', 1.1); spaeter(1.1, () => { schnitt('rechner', 'chipNah', false); Z.auf = 1; Z.aufSoll = 0; S.fahr('rechner', 1.7); spaeter(1.7, an); }); } zeige();
}
// ---------- Vertiefung: große Zahlen ----------
function neueZahlen(a, b) { Object.assign(Z.add, { z: [ziffern(a), ziffern(b)], bis: 0, dran: -1, lauf: -1 }); }
function kippe([r, i]) { const A = Z.add; ton.start(); A.z[r][i] = 1 - A.z[r][i]; A.bis = 0; ton.ping(A.z[r][i] ? 420 : 260, .12, .16, 'triangle', A.z[r][i] ? 1.5 : .7); zeige(); }
function rechne() {                                                             // Stelle für Stelle von rechts, damit man den Übertrag wandern sieht
  const A = Z.add; Object.assign(A, addiere(...A.z), { bis: 0, dran: -1, lauf: -1 }); bereit = false; const takt = 1.25;
  for (let i = 0; i < STELLEN; i++) spaeter(.2 + i * takt, () => {
    const [a, b, c] = [A.z[0][i], A.z[1][i], A.ueber[i]], t = a + b + c; A.dran = i; A.lauf = -1; ton.ping(300 + 45 * i, .14, .14, 'triangle', 1.3); satz(`${2 ** i}er-Stelle: ${a} + ${b}${c ? ' + 1 gemerkt' : ''} = ${t}.${t > 1 ? ` Schreib ${t & 1}, merk dir 1.` : ` Schreib ${t}.`}`);
    spaeter(.55, () => { A.bis = i + 1; if (A.ueber[i + 1]) { A.von = i; A.lauf = 0; } });
  });
  spaeter(.2 + STELLEN * takt, () => { A.dran = -1; A.lauf = -1; A.bis = STELLEN + 1; bereit = true; ton.gut(); zeige(); auftritt($('eins')); }); zeige();
}
// ---------- Vertiefung: merken ----------
function schreibe(q) { if (!bereit || !Z.strom) return; ton.start(); Z.q = q; gemerkt++; warAus = false; ton.ping(q ? 420 : 260, .12, .18, 'triangle', q ? 1.5 : .7); ton.spaeter(.14, () => ton.ping(q ? 640 : 200, .2, .12, 'triangle')); zeige(); }
function strom() { Z.strom = 1 - Z.strom; if (Z.strom) { warAus = true; Z.q = Math.random() < .5 ? 0 : 1; } ton.ping(Z.strom ? 180 : 320, .5, .16, 'sine', Z.strom ? 2 : .3); zeige(); }
function schalte(i) {                                                           // i: 0 A, 1 B, 2 der einzelne Schalter
  if (!bereit) return; ton.start(); const n = ['a', 'b', 'an'][i]; Z[n] = Z[n] ? 0 : 1; ton.ping(Z[n] ? 420 : 260, .12, .18, 'triangle', Z[n] ? 1.5 : .7); const vorher = geschafft; if (stufe === 3 && Z.an || stufe > 3 && Z.a && Z.b) geschafft = true; if (geschafft && !vorher) ton.spaeter(.25, () => ton.gut()); zeige();
}
const zufall = () => { const w = () => 20 + Math.floor(Math.random() * 236); neueZahlen(w(), w()); };
function noch() { if (!bereit) return; ton.start(); if (!stufe) { herkunft = 0; return auswahl(); } if (stufe === 7) { if (Z.add.bis > STELLEN) return fliege(8); zufall(); return zeige(); } if (stufe === 8) return themaAus(); schalte(2); }
function los() { if (!bereit) return; ton.start(); if (stufe === 3 && !geschafft) return schalte(2); if (stufe === 6) return abschluss(); if (stufe === 7) { if (Z.add.bis > STELLEN) { zufall(); return zeige(); } return rechne(); } if (stufe === 8) return strom(); if (stufe < 3 || geschafft) fliege(stufe + 1); }
function zurueck() { ton.start(); if (!$('karte').hidden) return ($('karte').querySelector('[data-s=zurueck]') || { click: zu }).click(); if (!stufe) return; const lief = plan.length && S.wo === 'addierer' && !S.fahrt; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(WO[stufe]); Z.rechnen = stufe === 5; Object.assign(Z.add, { dran: -1, lauf: -1 }); if (stufe === 7 && !S.fahrt && Z.add.s.length && Z.add.bis <= STELLEN && lief) { bereit = true; Z.add.bis = 0; S.fahr(RUHE[7], 0); return zeige(); } Z.auf = Z.aufSoll = 0; S.fahr(RUHE[stufe], 0); } if (stufe === 7 && Z.add.bis && bereit) { Z.add.bis = 0; return zeige(); } fliege(stufe > 6 ? herkunft : stufe - 1); }

// ---------- Tafel ----------
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie kann ein Gerät rechnen?', antwort: 'Mit Milliarden winziger Schalter.', punkte: [['schalter', 'An heißt 1, aus heißt 0.'], ['kette', 'Zwei hintereinander entscheiden: Nur wenn beide an sind, leuchtet die Lampe.'], ['uhr', 'Sechs rechnen 1 + 1. Milliarden rechnen Milliarden Mal in der Sekunde.']], mehr: [['mehr', 'Tiefer gehen'], ['vorn', 'Von vorn']] };
const THEMEN = [['Große Zahlen addieren', 7], ['Sich etwas merken', 8], ['Wer hat es erfunden?', 'wer'], ['Was ist belegt?', 'belegt']]; let herkunft = 6;
function weg() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); }
function zu() { weg(); if (stufe === 6) return abschluss(); $('eins').focus({ preventScroll: true }); }
function abschluss() { herkunft = 6; ton.gut(); oeffne($('karte'), SCHLUSS, { zurueck: () => { weg(); zurueck(); }, fertig: heim, mehr: auswahl, vorn: () => { weg(); fliege(0); } }); platz(); }
function themaAus() { herkunft ? fliege(6) : auswahl(); }                        // Thema zu Ende: zurück zum Abschluss oder, vom Startbild aus, zur Auswahl
function auswahl() {
  $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Tiefer gehen</h2><div class="reihe" id="wahl">${THEMEN.map(([t, n]) => `<button data-n="${n}">${t}</button>`).join('')}</div><div class="reihe"><button class="gold">${stufe === 6 ? 'Zum Abschluss' : 'Schließen'}</button></div>`; tafelAuf(zu);
  for (const b of $('wahl').children) b.onclick = () => { const n = b.dataset.n; if (n === 'wer') return erfinder(); if (n === 'belegt') return belegt(); weg(); fliege(+n); };
}
const ERFINDER = [
  ['1918', 'William Eccles und Frank Jordan', 'erfinden die Schaltung, die sich eine Ziffer merkt, damals mit Elektronenröhren.'],
  ['1937', 'Claude Shannon', 'zeigt, dass Schalter logisch entscheiden und rechnen können. Akira Nakashima in Japan kam kurz vorher auf Ähnliches.'],
  ['1941', 'Konrad Zuse', 'baut in Berlin die Z3, den ersten Computer, der einem Programm folgt. Seine Schalter sind Relais.'],
  ['1947', 'John Bardeen, Walter Brattain und William Shockley', 'bauen den ersten Transistor, der funktioniert. Julius Edgar Lilienfeld hatte schon 1925 ein Patent auf eine ähnliche Idee beantragt.'],
  ['1958', 'Jack Kilby und Robert Noyce', 'bringen mehrere Bauteile auf ein Stück. Kilby zeigt den ersten Chip, Noyce findet 1959 den Weg, die Leitungen gleich mit aufzubringen.'],
  ['1960', 'Mohamed Atalla und Dawon Kahng', 'bauen den Transistor mit isoliertem Tor. Nach diesem Prinzip schalten alle Prozessoren von heute.'],
  ['1963', 'Frank Wanlass und Chih-Tang Sah', 'verbinden zwei Sorten Schalter, die umgekehrt arbeiten. Das spart sehr viel Strom.'],
];
function belegt() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li>Die größten Prozessoren haben heute auf einem Chip rund 90 bis 100${NB}Milliarden Transistoren, so nennt man die Schalter. Mit zwei Chips nebeneinander kommen sie auf rund 200${NB}Milliarden.</li><li>Moderne Transistoren bestehen aus gestapelten Siliziumblättern, etwa fünf Millionstel Millimeter dick, das sind rund 20 Atome. Das Tor greift ganz um sie herum. Auf die Breite eines Haars passen über tausend.</li><li>Darüber liegen über 15${NB}Etagen Leitungen, hier sind es neun.</li><li>Computer zählen nur mit 0 und 1. Statt 2 schreiben sie deshalb 10: ein Zweier, kein Einer. Genau das zeigen die beiden Lampen.</li><li>Vereinfacht: Echte Chips nehmen zum Rechnen einige Schalter mehr, damit das Signal kräftig bleibt. Beide Sorten, auch die umgekehrte, gibt es dort wirklich.</li><li>Ein Addierwerk mit Übertrag braucht in der klassischen Bauweise 28${NB}Transistoren. Echte Prozessoren lassen den Übertrag nicht Stelle für Stelle laufen, sondern berechnen ihn geschickt voraus. Darum schaffen sie 64${NB}Stellen in einem Takt.</li><li>Vier Schalter im Kreis halten eine Ziffer, zwei weitere zum Schreiben sind weggelassen. So merkt sich der schnelle Speicher im Prozessor etwas. Der große Arbeitsspeicher nutzt winzige Ladungen, die ständig aufgefrischt werden. Auch er vergisst ohne Strom alles.</li><li>Die hellen Kugeln zeigen nur, wo Strom fließen kann. Die Schalter der Rechnung sind stark vergrößert.</li><li>Gerät, Chip und Farben sind frei gestaltet.</li></ul><div class="reihe"><button class="gold">Zur Auswahl</button></div>`;
  tafelAuf();
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Zur Auswahl</button></div>`; tafelAuf(); }
function tafelAuf(danach = auswahl) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = danach; platz(); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#eins') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  Z.auf += max(-dt / 1.1, min(dt / 1.1, Z.aufSoll - Z.auf)); if (Z.add.lauf >= 0) Z.add.lauf += dt / .6; if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt);
  if (breitT < 1) { breitT = min(1, breitT + dt / breitD); const q = breitT * breitT * (3 - 2 * breitT); breit = 10 ** (log10(breitVon) + (log10(breitZu) - log10(breitVon)) * q); } $('mw').textContent = meter(breit);
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'); for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)), y = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() {
  S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); const orte = bereit && $('karte').hidden && !S.fahrt ? S.orte(Z, F.w > 620) : {}; schilder(orte);
}
$('eins').onclick = los; $('noch').onclick = noch; for (const b of $('merk').children) b.onclick = () => schreibe(+b.dataset.q); $('zurueck').onclick = zurueck; for (const b of $('tasten').children) b.onclick = () => schalte(+b.dataset.i);
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { if (q && !q.zog && bereit) { const i = S.tasteBei(e.clientX, e.clientY); const j = S.stelleBei(e.clientX, e.clientY); if (j) kippe(j); else if (i >= 0) schalte(i); else if (stufe === 3) schalte(2); } q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger, Tippen auf A, B oder den Schalter

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
