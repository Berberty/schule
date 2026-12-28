// Ablauf: 0 Kühlturm, 1 Chip, 2 Aufgabe (richtigen Code wählen, dann probiert ein gewöhnlicher Computer der Reihe nach), 3 vier gleiche Wellen, danach Ja oder Nein (jaNein: ein Code geht als Welle durch die Prüfung), 4 Prüfung: Der Besucher koppelt die Quantenbits selbst, nur die richtige Welle fällt zurück (Regler, 30 Milliardstel Sekunden sind eine halbe Schwingung), 5 Teile treffen sich, 6 zusammengezählt, 7 gemessen, 8 Wettlauf bei vielen Codes, 9 warum: die richtige Welle wächst Runde für Runde, danach ein schwierigerer Fall (fall: Welche Zahl mal sich selbst ergibt 169?), 10 wofür es nützt. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { NAMEN, start, pruefe, mische, chance, miss } from './logik.js';
import { GROESSEN, gewoehnlich, quanten, zahl, wettlauf, wachsen, richtig, wozu, jaNein, quadrat, passt, zellen, dual, ZIEL } from './vergleich.js';
import { folge as pulse, stand, vorbild, wegebild, rueckbild, VOR, dauer as pulsdauer, ANFANG as CHIPANFANG } from './pulse.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { beschrifte, wer, namen } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let frage = false, eingabe = -1, gesehen = 0;                                      // Ja oder Nein: Unterschritt von 3, welcher Code gerade in der Prüfung steckt, Bit 1 Nein gesehen, Bit 2 Ja gesehen
let fall = false, zahlWahl = -1, halb = 0, rueck = 0, tippZeit = 0;  // halb: halbe Runden, ungerade geprüft, gerade überlagert; rueck: Folien nach der ersten Prüfung, 1 Ergebnisse hängen noch an den Wellen, 2 zurückgerechnet
                                    // schwierigerer Fall: Unterschritt von 9
let chip = false, puls = 0;                                                     // „Wie macht das der Chip?“: Unterschritt von 7, begonnene Pulsschritte
const imBild = () => stufe >= 8 || frage || chip;
let koppel = 0, gekoppelt = false;                                              // Prüfung: Dauer der Kopplung in Milliardstel Sekunden
let runden = 0, geschoben = false, menge = 1000000, laufzeit = 0, bildDa = 0;                                  // Wettlauf: Zahl der Codes, Zeit seit dem Start, Sichtbarkeit
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null, probe = -1, suche = 0;      // suche: 0 noch nicht, 1 der gewöhnliche Computer probiert, 2 fertig; probe: Antwort, wenn man vor dem Ende misst
const Z = { treffer: -1, probiert: -1, wert: -1, amp: 0, flip: 0, mix: 0, summe: 0, mess: 0 }, SOLL = { amp: 0, flip: 0, mix: 0, summe: 0, mess: 0 }, DAUER = { amp: 1.4, flip: .3, mix: 3, summe: 2.8, mess: 1.1 };      // jeweils 0 bis 1
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel
const WO = n => ['turm', 'chip'][n] || 'wellen';

// ---------- Bedienteile ----------
let satzJetzt = $('satz').firstElementChild.textContent; const ANFANG = satzJetzt;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const zustand = () => stufe < 3 ? null : stufe === 3 ? start() : stufe < 6 ? pruefe(start(), Z.treffer) : mische(pruefe(start(), Z.treffer));
function text() {
  if (probe >= 0) return `Messen zeigt nur einen Code: ${NAMEN[probe]}, ${probe === Z.treffer ? 'zufällig der richtige' : 'leider falsch'}. Danach sind alle Wellen weg.`;
  return [ANFANG, 'Hier wird gerechnet, mit zwei Bausteinen namens Quantenbits. Gib ihnen eine Aufgabe!',
    Z.treffer < 0 ? 'Ein Schloss, vier mögliche Codes. Nur einer öffnet es. Lege fest, welcher!' : suche === 0 ? `Der Code ist ${NAMEN[Z.treffer]}, aber kein Computer weiß das. Erst sucht ein gewöhnlicher.` : suche === 1 ? 'Ein gewöhnlicher Computer probiert einen Code nach dem anderen …' : Z.treffer ? `Offen, nach ${Z.treffer + 1}${NB}Versuchen. Schafft es der Quantencomputer mit einem einzigen?` : 'Glück gehabt! Oft braucht er mehr. Schafft es der Quantencomputer immer mit einem Versuch?',
    frage ? frageText() : 'Der Quantencomputer gibt jedem Code eine Welle. Alle vier sind gleich stark.', koppelText(),
    'Jede Zeile bekommt von jeder Welle einen Teil. Beim richtigen Code schwingen alle gleich, sonst zwei gegen zwei.', 'Das ist Interferenz: Zwei gegen zwei löscht sich aus. Beim richtigen Code verstärken sich alle vier.',
    chip ? (puls < 0 ? VOR[puls + VOR.length].text : puls ? pulse(Z.treffer)[puls - 1].text : CHIPANFANG) : 'Offen, mit nur einer Prüfung! Das Falsche hat sich ausgelöscht.',
    menge === 4 ? 'Bei vier Codes ist der Vorsprung noch klein. Wähle mehr!' : `Bei ${menge === 1e6 ? `einer Million` : zahl(menge)} Codes genügen ihm ${zahl(quanten(menge))} statt im Mittel ${zahl(gewoehnlich(menge))}${NB}Prüfungen.`,
    fall ? fallText() : rundenText(),
    'Sein Vorteil gilt nur für besondere Aufgaben. Und noch sind seine Quantenbits zu wenige und zu fehlerhaft.'][stufe];
}
function frageText() {
  const ja = eingabe === Z.treffer; if (eingabe < 0) return 'Bevor alle Wellen geprüft werden: Was macht die Prüfung mit einer einzelnen? Gib einen Code hinein!';
  return ja ? 'Ja! Der gewöhnliche Computer meldet es. Beim Quantencomputer steckt das Ja in der Welle: Sie ist umgedreht.' : `Nein: ${NAMEN[eingabe]} passt nicht, die Welle läuft unverändert weiter. ${gesehen & 2 ? '' : `Nimm jetzt den richtigen Code ${NAMEN[Z.treffer]}!`}`;
}
function fallText() {
  if (halb === 1 && rueck) return rueck === 1 ? 'Jede Welle trägt noch ihr Ergebnis bei sich. Daran sind sie zu unterscheiden, und dann löschen sie sich nicht aus.' : 'Darum rechnet er rückwärts, bis die Ergebnisse gelöscht sind. Die 13 bleibt umgedreht. Jetzt löschen sich die Wellen aus.';
  if (halb && zahlWahl < 0) return ['', 'Geprüft: Jede Welle hat ihre Zahl selbst nachgerechnet. Nur bei der 13 passt es, sie ist umgedreht.', 'Überlagert: Bei der 13 helfen alle Teile zusammen, bei den anderen arbeiten welche dagegen (violett).', 'Runde 2, geprüft: Wieder wird nur die 13 umgedreht. Sie ist jetzt schon viel stärker als die anderen.', 'Wieder überlagert: Die 13 wächst auf 91\u00a0%, die anderen werden schwächer.', 'Runde 3, geprüft: Die 13 ist noch einmal umgedreht. Einmal noch überlagern!', 'Nach drei Runden steht die 13 bei 96\u00a0%. Eingebaut war nur die 169, die 13 hat sich beim Rechnen ergeben.'][halb];
  const auf = [...dual(zahlWahl * zahlWahl)].filter((v, k) => v !== dual(ZIEL)[k]).length;
  return zahlWahl < 0 ? 'Welche Zahl mal sich selbst ergibt 169? Jede Zahl stellt mit ihrem Ergebnis acht Schalter. Tippe Zahlen an!' : auf ? `${zahlWahl} mal ${zahlWahl} ist ${zahlWahl * zahlWahl}: ${auf === 1 ? 'Ein Schalter bleibt' : ['Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht'][auf - 2] + ' Schalter bleiben'} offen. Der Strom kommt nicht durch, die Welle bleibt, wie sie ist.` : '13 mal 13 ist 169: Alle acht Schalter sind zu. Der Strom bremst die Welle, bis Berg und Tal vertauscht sind.';
}
const umgekehrt = () => koppel === 30, TAUSCH = ['bei beiden Quantenbits', 'beim ersten Quantenbit', 'beim zweiten Quantenbit'];
function koppelText() {
  return !gekoppelt ? (Z.treffer === 3 ? 'Koppeln wirkt nur bei 1 und 1, also nur beim richtigen Code. Schieb!' : `Ein Puls hat ${TAUSCH[Z.treffer]} 0 und 1 getauscht. Jetzt steht nur der richtige Code als 1 und 1 da. Koppeln!`)
    : umgekehrt() ? 'Halt! Eine halbe Schwingung zurück: Berg und Tal sind vertauscht. Die Chancen sind noch gleich.' : koppel > 30 ? 'Zu lange gekoppelt: Die Welle fällt weiter zurück, bis sie wieder im Takt mit den anderen ist. Schieb zurück!' : 'Nur bei 1 und 1 beeinflussen sich beide. Das ändert die Energie: Diese Welle schwingt langsamer.';
}
// Ein X-Gatter tauscht dort 0 und 1, wo der richtige Code eine 0 hat. Danach steht er als 11 da, und nur darauf wirkt die Kopplung.
const paar = i => { const n = i ^ 3 ^ Z.treffer, a = n >> 1, b = n & 1, w = n === 3 && koppel > 0; return `<svg class="paar${w ? ' wirkt' : ''}" viewBox="0 0 48 22" width="52" height="24"><path d="M20 11q1-6 2 0t2 0 2 0 2 0"/><circle class="k${a ? ' an' : ''}" cx="11" cy="11" r="9.500"/><text x="11" y="16">${a}</text><circle class="k${b ? ' an' : ''}" cx="37" cy="11" r="9.500"/><text x="37" y="16">${b}</text></svg>`; };
// Der gelbe Knopf führt immer weiter: Er macht den nächsten Handgriff selbst, wenn man ihn nicht von Hand macht.
const naechster = () => gesehen & 1 ? Z.treffer : Z.treffer ? 0 : 1;
function koppeln() { const a = koppel, n = max(1, Math.abs(30 - a)); bereit = false; gekoppelt = true; for (let i = 1; i <= n; i++) spaeter(i * .1, () => { koppel = round(a + (30 - a) * i / n); ziele(); if (i === n) { bereit = true; ton.gut(); } zeige(); }); zeige(); }
const reif = () => richtig(runden) ** 2 > .99;
function rundenText() {
  return !geschoben ? 'Eine Runde heißt: prüfen und überlagern. Lass die Welle Runde für Runde wachsen!' : reif() ? `Geschafft, nach rund 785${NB}Runden! Messen liefert jetzt fast sicher den richtigen Code.` : runden > 785 ? 'Zu viele Runden: Die Welle schrumpft wieder. Schieb zurück!' : 'Jede Runde macht sie ein Stück stärker, auf Kosten aller falschen. Weiter!';
}
// Wer hatte die Idee? Zeile unter dem Satz, sobald der Vorgang zu sehen war
const WER = { 1: 'Grundlage: Clarke, Devoret, Martinis, 1985', 3: 'Rechnen mit Quanten: David Deutsch, 1985', 7: 'Suchverfahren: Lov Grover, 1996', 10: 'Geheimcodes knacken: Peter Shor, 1994' };
const werText = () => !bereit || probe >= 0 || frage || fall ? '' : chip ? puls === pulse(Z.treffer).length ? 'Auf einem Chip: Leonardo DiCarlo, 2009' : '' : WER[stufe] || '';
function zeige() {
  const e = $('eins'), n = $('noch'), p = probe >= 0, t = p ? 'Neue Wellen starten' : ['Zum Chip', 'Zur Aufgabe', suche ? 'Quantencomputer starten' : Z.treffer < 0 ? 'Zufälliger Code' : 'Suchen lassen', frage ? gesehen < 3 ? `Code ${NAMEN[naechster()]} prüfen` : 'Alle vier Wellen prüfen' : 'Weiter zur Prüfung', umgekehrt() ? 'Wellen überlagern' : 'Koppeln', 'Zusammenzählen', 'Messen', chip && puls < pulse(Z.treffer).length ? (puls < 0 ? VOR[puls + VOR.length] : pulse(Z.treffer)[puls]).knopf : chip ? 'Und bei mehr Codes?' : 'Wie macht das der Chip?', 'Warum so wenige?', fall ? halb === 6 ? 'Wofür nützt das?' : halb === 1 && rueck < 2 ? rueck ? 'Zurückrechnen' : 'Gleich überlagern?' : halb % 2 ? 'Wellen überlagern' : 'Alle 16 prüfen' : 'Ein schwierigerer Fall', 'Noch einmal'][stufe], nt = p ? '' : stufe === 3 && !frage || stufe === 4 ? 'Schon messen' : stufe === 10 ? 'Was ist belegt?' : '', wahl = stufe === 2;
  if (e.textContent !== t) seit = performance.now(); e.textContent = t; e.hidden = false; n.textContent = nt; $('neben').hidden = !nt; $('warum').hidden = stufe !== 4 && stufe !== 10 || p; $('warum').textContent = stufe === 10 ? 'Wer hat es erfunden?' : 'Woher weiß er das?'; $('koppeln').hidden = stufe !== 4 || p; $('zeit').value = koppel; $('zw').textContent = koppel; $('zeit').classList.toggle('ruft', !gekoppelt); $('koppeln').querySelector('.schieb').hidden = gekoppelt; $('warum').setAttribute('aria-disabled', !bereit); for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('codes').hidden = !frage; for (const x of $('codes').children) x.setAttribute('aria-pressed', +x.dataset.i === eingabe); $('mengen').hidden = stufe !== 8; $('runden').hidden = stufe !== 9 || fall; $('reg').value = runden; $('rw').textContent = runden; $('reg').classList.toggle('ruft', !geschoben); $('runden').querySelector('.schieb').hidden = geschoben; for (const x of $('mengen').children) x.setAttribute('aria-pressed', +x.dataset.n === menge); $('tasten').hidden = !wahl || suche > 0; for (const x of $('tasten').children) { x.setAttribute('aria-pressed', +x.dataset.i === Z.treffer); x.setAttribute('aria-disabled', !bereit); }
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; satz(text()); wer(werText()); platz();
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 112 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Flug von einer Größe zur nächsten: Das alte Bild wächst oder schrumpft weiter, während es im neuen aufgeht ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .6, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const HIN = [['turmNah', 'chip', 2.6], ['chipNah', 'wellenWeit', 1.5]];             // letzter Blick der alten Stufe, erster der neuen, Dauer
function ziele(sofort) { const p = probe >= 0; Object.assign(SOLL, { amp: +(stufe >= 3), flip: stufe === 4 ? koppel / 30 : +(stufe > 4), mix: +(stufe >= 5), summe: +(stufe >= 6), mess: +(stufe >= 7 || p) }); if (sofort) Object.assign(Z, SOLL); }
function fliege(n) {
  plan = []; const von = stufe, vor = n > von; chip = n === 7 && von === 8; if (chip) { puls = pulse(Z.treffer).length; laufzeit = 9; } frage = n === 3 && von === 4; fall = n === 9 && von === 10; if (fall) { halb = 6; rueck = 2; } if (frage) laufzeit = 9; bereit = false; stufe = n; const a = WO(von), b = WO(n), an = () => { bereit = true; zeige(); };
  if (n < 2) Z.treffer = -1; if (a === b) { probe = -1; suche = 0; Z.probiert = -1; if (n === 4) { koppel = vor ? 0 : 30; gekoppelt = !vor; } ziele(!vor); if (n >= 8) { laufzeit = 0; if (n === 8 && vor) menge = 1000000; if (n === 9 && vor) { runden = 0; geschoben = false; } } if (vor) { klang(n); spaeter([0, 0, 0, 1.4, .5, 3, 2.8, 1.2, .6, .6, .6][n], an); } else bereit = true; return zeige(); }
  probe = -1; suche = 0; Z.probiert = -1; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; ton.ping(vor ? 220 : 520, 1.6, .06, 'sine', vor ? 2.4 : .42);
  const h = HIN[vor ? von : n]; S.fahr(vor ? h[0] : h[1], h[2]); spaeter(h[2], () => { schnitt(b, vor ? h[1] : h[0], vor); ziele(true); S.fahr(b, vor ? 1.3 : 1.7); spaeter(vor ? 1.3 : 1.7, an); }); zeige();
}
function klang(n) {
  if (n === 3) for (const [i, f] of [220, 277, 330, 440].entries()) ton.spaeter(i * .12, () => ton.ping(f, 1.6, .06)); if (n === 4 && Z.treffer < 3) ton.ping(420, .2, .12, 'triangle', 1.4); if (n === 5) for (const f of [220, 277, 330, 440]) ton.ping(f, 2.6, .04); if (n === 6) ton.ping(220, 2.6, .12, 'sine', 3);
}
function messen() {
  if (!bereit) return; ton.start(); const w = miss(zustand()); Z.wert = w; if (stufe === 6) { fliege(7); ton.spaeter(.3, () => ton.gut()); return; }
  bereit = false; probe = w; ziele(); ton.ping(300, .5, .12, 'triangle', .6); spaeter(1.2, () => { bereit = true; zeige(); }); zeige();
}
function sucheGewoehnlich() {                                                   // der Reihe nach, bis das Schloss aufgeht
  suche = 1; bereit = false; for (let i = 0; i <= Z.treffer; i++) spaeter(.5 + i * 1.3, () => { Z.probiert = i; if (i === Z.treffer) ton.gut(); else ton.ping(190, .25, .14, 'triangle', .7); }); spaeter(1.5 + Z.treffer * 1.3, () => { suche = 2; bereit = true; zeige(); }); zeige();
}
function waehle(i) { if (!bereit || stufe !== 2 || suche) return; ton.start(); Z.treffer = i; ton.ping(420, .2, .14, 'triangle', 1.4); zeige(); }
function gib(i) { if (!bereit || !frage) return; ton.start(); eingabe = i; laufzeit = 0; const ja = i === Z.treffer; gesehen |= ja ? 2 : 1; if (ja) ton.spaeter(.9, () => { if (frage && eingabe === i) ton.gut(); }); else ton.ping(190, .25, .14, 'triangle', .7); zeige(); }
function nimm(i) { if (!fall || !bereit || i < 0 || halb === 1 && rueck) return; ton.start(); zahlWahl = i; tippZeit = uhr; if (passt(i)) ton.spaeter(2.4, () => { if (fall && zahlWahl === i) ton.gut(); }); ton.ping(passt(i) ? 520 : 240, .25, .14, 'triangle', 1.2); zeige(); }
function los() {
  if (!bereit) return; ton.start(); if (chip && puls < 0) { puls++; bereit = false; const v = VOR[puls + VOR.length], dauer = puls < 0 && v.dauer; laufzeit = dauer ? 0 : 9; if (dauer) ton.ping(v.bild ? 300 : 520, v.bild ? 1 : .25, .1, 'sine', 1.3); spaeter(dauer || .3, () => { bereit = true; zeige(); }); return zeige(); }
  if (chip && puls < pulse(Z.treffer).length) { const s = pulse(Z.treffer)[puls++]; laufzeit = 0; bereit = false; if (s.art === 'mess') ton.gut(); else ton.ping({ halb: 520, koppel: 300 }[s.art], s.art === 'koppel' ? 1 : .25, .1, 'sine', 1.3); spaeter(pulsdauer(s) + .05, () => { bereit = true; zeige(); }); return zeige(); }
  if (stufe === 7 && !chip) { chip = true; puls = -VOR.length; laufzeit = 9; return zeige(); }
  if (frage && gesehen < 3) return gib(naechster()); if (stufe === 4 && probe < 0 && !umgekehrt()) return koppeln(); if (stufe === 3 && probe < 0 && !frage) { frage = true; eingabe = -1; gesehen = 0; laufzeit = 0; return zeige(); }
  if (stufe === 9 && !fall) { fall = true; zahlWahl = -1; halb = rueck = 0; laufzeit = 0; return zeige(); }
  if (fall && halb === 1 && rueck < 2) { rueck++; zahlWahl = -1; laufzeit = 0; bereit = false; ton.ping(rueck === 1 ? 300 : 520, .6, .1, 'sine', rueck === 1 ? 1.3 : .6); spaeter(3.2, () => { bereit = true; zeige(); }); return zeige(); }
  if (fall && halb < 6) { rueck = halb ? 2 : 0; halb++; zahlWahl = -1; laufzeit = 0; if (halb === 6) ton.gut(); else ton.ping(halb % 2 ? 300 : 300 + 60 * halb, .6, .1, 'sine', halb % 2 ? .6 : 1.5); return zeige(); }
  if (probe >= 0) { stufe = 2; ziele(true); return fliege(3); } if (stufe === 10) { stufe = 2; Z.treffer = -1; ziele(true); return zeige(); } if (stufe === 6) return messen(); if (stufe === 2 && Z.treffer < 0) return waehle(Math.floor(Math.random() * 4)); if (stufe === 2 && !suche) return sucheGewoehnlich(); fliege(stufe + 1); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (!stufe) return; if (probe >= 0) { probe = -1; plan = []; bereit = true; ziele(true); return zeige(); }
  if (chip) { plan = []; bereit = true; if (puls > -VOR.length) { puls--; laufzeit = 9; } else chip = false; return zeige(); }
  if (frage) { frage = false; return zeige(); } if (fall && halb === 1 && rueck) { rueck--; plan = []; bereit = true; laufzeit = 9; return zeige(); } if (fall && halb) { halb--; zahlWahl = -1; laufzeit = 9; return zeige(); } if (fall) { fall = false; return zeige(); }
  if (stufe === 2 && suche) { suche = 0; Z.probiert = -1; plan = []; bereit = true; return zeige(); }
  if (!bereit) { plan = []; blende = null; blendeZeigen(); if (S.wo !== WO(stufe)) S.setzeStufe(WO(stufe)); S.fahr(WO(stufe), 0); ziele(true); } fliege(stufe - 1);
}

// ---------- Tafel ----------
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); $('noch').focus({ preventScroll: true }); }
const warum = () => tafel('Woher weiß er das?', `<p>Er weiß es nicht. Der richtige Code steckt <b>in der Bauart der Prüfung</b>, so wie der passende Schlüssel in einem Schloss. Bei diesem kleinen Beispiel legt man ihn beim Bau fest.</p><p>Nützlich wird das, wenn die Prüfung nur eine Bedingung nachrechnet, etwa: Passt dieser Schlüssel zur Nachricht? Dann kennt vorher niemand die Lösung.</p><p>Warum so umständlich? Wer einfach nachsieht, der misst, und dann sind alle Wellen weg. Die Kopplung markiert den Code, <b>ohne ihn zu verraten</b>.</p><p>Nach dem Koppeln tauscht ein zweiter Puls 0 und 1 wieder zurück.</p>`);
const ERFINDER = [
  ['1980', 'Paul Benioff', 'beschrieb als Erster einen Computer, der nach den Regeln der Quantenphysik arbeitet. Im selben Jahr schlug Juri Manin Ähnliches vor.'],
  ['1981', 'Richard Feynman', 'warb dafür, die Natur mit einem Quantencomputer nachzurechnen.'],
  ['1985', 'John Clarke, Michel Devoret und John Martinis', 'zeigten 1984 und 1985, dass auch ein elektrischer Stromkreis Quantensprünge macht. Darauf bauen Chips wie dieser auf. Nobelpreis 2025.'],
  ['1985', 'David Deutsch', 'entwarf den universellen Quantencomputer, der jede Quantenrechnung ausführen kann.'],
  ['1994', 'Peter Shor', 'fand das Verfahren, das verbreitete Geheimcodes knacken könnte.'],
  ['1996', 'Lov Grover', 'fand das Suchverfahren, das du hier gesteuert hast.'],
  ['2009', 'Leonardo DiCarlo, Robert Schoelkopf und Team', 'ließen es in Yale auf einem Chip mit zwei Quantenbits laufen.']];
const erfinder = () => tafel('Wer hat es erfunden?', namen(ERFINDER) + '<p><small>Viele weitere haben mitgewirkt. Hier stehen nur die Schritte, die diese Seite zeigt.</small></p>');
const belegt = () => tafel('Was ist belegt?', `<ul><li>Oft heißt es, ein Quantencomputer probiere alles gleichzeitig aus. Das führt in die Irre: Beim Messen kommt immer nur eine Antwort heraus. Er hilft nur, wenn sich die falschen vorher auslöschen.</li><li>Dieses Suchverfahren fand Lov Grover 1996. Die Seite rechnet es genau nach, Schritt für Schritt.</li><li>Bei einer Million Codes genügen 785 Prüfungen statt im Mittel 500${NB}000. Die Stärke der richtigen Welle folgt dabei einer Sinuskurve, deshalb schrumpft sie danach wieder. Gezählt sind Prüfungen, keine Sekunden: Jeder einzelne Schritt dauert beim Quantencomputer heute länger.</li><li>2009 gelang genau diese Suche auf einem Chip mit zwei Quantenbits, gekühlt auf 0,013${NB}Grad über dem absoluten Nullpunkt. Das Ergebnis stimmte zu gut 80${NB}Prozent mit dem idealen überein, denn echte Quantenbits machen Fehler.</li><li>Gegen Fehler schaltet man viele zusammen: 2024 hielt ein Verbund aus 101 Quantenbits seine Information 2,4-mal so lange wie das beste einzelne darin.</li><li>Geheimcodes: Eine Abschätzung von 2025 nennt knapp eine Million Quantenbits und weniger als eine Woche, um die verbreitete RSA-Verschlüsselung zu brechen. Neue Verschlüsselungen, die das aushalten, gibt es schon.</li><li>Überlegen sind Quantencomputer bisher vor allem bei ausgesuchten Testaufgaben. Für den Alltag taugen sie noch nicht.</li><li>Warum nur 11 zurückfällt: Während des Magnetpulses könnten beide Energiepakete fast ebenso gut in einem Atom sitzen. Das senkt die Energie dieses Zustands etwas, und seine Welle schwingt langsamer.</li><li>Die Impulsfolge auf dem Chip ist ohne Fehler gerechnet und folgt im Aufbau dem Versuch von 2009. Der vierte und der fünfte Impuls können dort anders eingestellt gewesen sein, das Ergebnis wäre dasselbe. Der Anregungsimpuls dreht ein Quantenbit um 90${NB}Grad, der letzte läuft andersherum. Jeder trifft beide Quantenbits gleichzeitig, gezeichnet sind sie nacheinander, das Ergebnis ist dasselbe. Welchen Zustand der erste Verschränkungsimpuls umdreht, legte man damals durch seine Feineinstellung fest. Von sich aus wirkt er bei 11.</li><li>Die acht Schalter mit Strom sind ein Vergleich. Im Chip übernehmen das Quantenbits, die man nacheinander koppelt. Auch dort hängt es nur vom Ergebnis der eigenen Rechnung ab, ob eine Welle umgedreht wird.</li><li>Das Zurückrechnen gehört bei den 16 Zahlen zu jeder Prüfung. Gezeigt ist es nur nach der ersten, und nur an zwei Wellen.</li><li>Die Wellen kann man nicht sehen. Sie stehen für Rechengrößen, Amplituden genannt. Stärke mal Stärke ergibt die Chance.</li><li>Ganz unten im Turm sind es fast −273${NB}°C, kälter als im Weltall. Der Turm folgt der heutigen Bauart, Hülle weggelassen, Farben und Chip frei gestaltet. Andere Quantencomputer rechnen mit schwebenden Atomen oder mit Licht.</li></ul><p><small>Quellen: Benioff 1980; Feynman 1982 (Vortrag 1981); Deutsch 1985; Shor 1994; Grover 1996; Nobelstiftung 2025; DiCarlo u.${NB}a., Nature 2009; Google Quantum AI, Nature 2025; Gidney 2025; Huang u.${NB}a. 2025, „The vast world of quantum advantage“.</small></p>`);
function tafel(titel, inhalt) {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${inhalt}<div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#eins') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit && S.fahrt) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  for (const n in SOLL) Z[n] += max(-dt / DAUER[n], min(dt / DAUER[n], SOLL[n] - Z[n])); if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); laufzeit += dt; bildDa += max(-dt / .4, min(dt / .4, +imBild() - bildDa));
}
const SCHLOSS = art => `<svg viewBox="0 0 32 36" width="34" height="38"><path d="${art === 'auf' ? 'M8 16V9a7 7 0 0113.500-2.500' : 'M8 16V10a8 8 0 0116 0v6'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="4" y="15" width="24" height="18" rx="4" fill="currentColor"/>${art === 'x' ? '<path d="M11.500 19.500l9 9m0-9l-9 9" stroke="#0b1534" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="16" cy="24" r="3" fill="#0b1534"/>'}</svg>`;
const zeilen = NAMEN.map(n => ['name', 'chance', 'wert'].map(k => $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'zeile ' + k, textContent: n }))));
function chipBild(g, w, h) {                                                   // Schritt 7: erst die Folien, dann Impuls für Impuls
  const F = pulse(Z.treffer), v = puls < 0 && VOR[puls + VOR.length]; if (v && v.bild !== 'koppeln') return vorbild(g, w, h, puls + VOR.length, max(0, Z.treffer), laufzeit, uhr);
  const n = max(0, puls - 1), s = v ? { art: 'koppel', ziel: 3, name: 'Verschränkungsimpuls' } : F[n], k = v || puls ? min(1, laufzeit / pulsdauer(s)) : 0; wegebild(g, w, h, { s, k, uhr, z: v ? [.5, .5, .5, .5] : stand(Z.treffer, n).map(a => a[0]), tr: v ? -1 : Z.treffer, schritt: v ? -1 : puls, von: F.length });
}
function bildMalen() {
  const c = $('bild'), k = max(0, bildDa * 2 - 1); c.style.opacity = k; if (!k) return; const d = min(2, devicePixelRatio || 1), w = round(F.w), h = round(F.h), W = round(w * d), H = round(h * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } Object.assign(c.style, { left: F.x + 'px', top: F.y + 'px', width: w + 'px', height: h + 'px' });
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); if (stufe === 10) wozu(g, w, h, laufzeit); else if (fall && halb === 1 && rueck) rueckbild(g, w, h, rueck, laufzeit, uhr); else if (fall) quadrat(g, w, h, zahlWahl, halb, laufzeit, uhr - tippZeit, uhr); else if (stufe === 9) wachsen(g, w, h, runden, laufzeit); else if (stufe === 3 || stufe === 4) { if (eingabe >= 0) jaNein(g, w, h, NAMEN[eingabe], eingabe === Z.treffer, laufzeit, uhr); else jaNein(g, w, h, '?', false, 0, uhr); } else if (stufe === 7) chipBild(g, w, h); else wettlauf(g, w, h, menge, max(0, laufzeit - .5));
}
function male() {
  S.g.wellen.visible = S.wo === 'wellen' && bildDa < .5; bildMalen(); S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); const da = $('karte').hidden && !S.fahrt && !blende, orte = bereit && da ? S.orte() : {}, feld = $('schilder'); beschrifte(feld, orte, { l: F.x, r: F.x + F.w, o: F.y + 6, u: F.y + F.h + 10 }); for (const e of feld.querySelectorAll('.sch')) e.style.visibility = e.textContent in orte ? 'visible' : 'hidden';
  const w = da && S.wo === 'wellen' && !imBild() && bildDa < .5, c = bereit && probe < 0 && [3, 4, 6].includes(stufe) ? chance(zustand()) : null;
  zeilen.forEach(([a, b, d], i) => { d.style.visibility = w && Z.mess > .7 && i === Z.wert ? 'visible' : 'hidden'; a.style.visibility = w ? 'visible' : 'hidden'; b.style.visibility = w && c ? 'visible' : 'hidden'; if (!w) return; const [l, r, mi] = S.zeilenOrt(i), wo = q => `translate(${q.x}px,${q.y}px) translate(-50%,-50%)`; a.style.transform = wo(l); d.style.transform = wo(mi); d.textContent = 'gemessen: ' + NAMEN[i]; a.classList.toggle('treffer', i === Z.treffer); const innen = stufe === 4 && probe < 0 ? NAMEN[i] + paar(i) : NAMEN[i]; if (a.dataset.i !== innen) { a.dataset.i = innen; a.innerHTML = innen; } a.classList.toggle('innen', innen !== NAMEN[i]); if (stufe === 2 && w && !blende) { const zu = i !== Z.treffer || Z.probiert < i, dran = Z.probiert >= i; b.style.visibility = 'visible'; b.style.transform = wo(r); b.classList.toggle('voll', !zu); b.classList.toggle('falsch', zu && dran); const art = zu ? dran ? 'x' : 'zu' : 'auf'; if (b.dataset.art !== art) { b.dataset.art = art; b.innerHTML = SCHLOSS(art); } } else if (c) { b.dataset.art = ''; b.classList.remove('falsch'); b.textContent = `${round(c[i] * 100)}${NB}%`; b.style.transform = wo(r); b.classList.toggle('voll', c[i] > .9); } });
}
for (const n of GROESSEN) { const b = $('mengen').appendChild(document.createElement('button')); b.dataset.n = n; b.textContent = n === 1000000 ? `1${NB}Million` : zahl(n); b.onclick = () => { if (!bereit || stufe !== 8) return; ton.start(); menge = n; laufzeit = .3; ton.ping(420, .2, .12, 'triangle', 1.4); zeige(); }; }
$('reg').oninput = () => { ton.start(); const vor = reif(); let v = +$('reg').value; if (Math.abs(v - 785) < 24) v = 785; runden = v; geschoben = true; if (reif() && !vor) ton.gut(); zeige(); };      // rastet am Ziel ein
$('zeit').oninput = () => { if (!bereit || stufe !== 4) return; ton.start(); const vor = umgekehrt(); let v = +$('zeit').value; if (Math.abs(v - 30) < 3) v = 30; koppel = v; gekoppelt = true; ziele(); if (umgekehrt() && !vor) ton.gut(); zeige(); };      // rastet bei einer halben Schwingung ein
$('warum').onclick = () => { if (bereit && stufe === 4) warum(); if (bereit && stufe === 10) erfinder(); }; $('eins').onclick = los; $('noch').onclick = () => { if (!bereit) return; if (stufe === 10) belegt(); else messen(); }; $('zurueck').onclick = zurueck; for (const b of $('codes').children) b.onclick = () => gib(+b.dataset.i); for (const b of $('tasten').children) b.onclick = () => waehle(+b.dataset.i);
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || S.fahrt) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { if (q && !q.zog && fall) { const u = zellen(F.w, F.h), sp = Math.floor((e.clientX - F.x - u.x0) / u.c), ze = Math.floor((e.clientY - F.y - u.y0) / u.z); if (sp >= 0 && sp < 8 && (ze === 0 || ze === 1)) nimm(ze * 8 + sp); } if (q && !q.zog && stufe === 2) { const i = S.zeileBei(e.clientX, e.clientY); if (i >= 0) waehle(i); } q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger, Tippen auf eine Antwort

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
