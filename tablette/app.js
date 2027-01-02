// Ablauf: Tablette im Magen auflösen, mit dem Blut überallhin, Enzym baut Alarmstoff, passendes Molekül suchen, Tunnel besetzt, zweiter Weg: Empfänger besetzen, Dosis selbst steuern. Danach frei. Nichts wird gespeichert.
import { Szene, glatt, klemm } from './szene.js';
import { Blut, GRENZE, STD } from './dosis.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, floor, hypot, sin, PI, round, abs } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'magen', 'blut', 'raten', 'alarm', 'passt', 'weg', 'nase', 'dosis'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, selbst = null, B = null, geraten = null, pegel = 1;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t, kommt) { C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && kommt) auftritt($('los')); }
const WER = { alarm: 'So wirken Schmerzmittel: John Vane, 1971', weg: 'Blockierte Empfänger als Medizin: James Black, 1960er Jahre', dosis: '„Allein die Dosis macht, dass ein Ding kein Gift ist.“ Paracelsus, 1538' };
function zustand(n) { folge = null; z = n; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); $('kurve').hidden = n !== 'dosis' && n !== 'frei'; $('wahlen').hidden = true; lauf(null); platz(); }
function lauf(name, wert, k, rot) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; $('lbalken').style.background = rot ? '#ff7a5a' : ''; } }
function wahlen(l) { const W = $('wahlen'); W.hidden = !l; if (l) W.style.gridTemplateColumns = l.length === 1 ? '1fr' : '', W.innerHTML = l.map(([k, n]) => `<button data-g="${k}">${n}</button>`).join(''); platz(); }
const sieh = t => $('gl').setAttribute('aria-label', t);
function halt() { folge = null; selbst = null; B = null; S.leer(); S.beimAlarm = S.beimTreffer = null; S.hi.an = false; S.ez.an = false; }

// Nach einem Text geht es erst weiter, wenn man tippt: So bleibt jeder Satz stehen, bis man ihn gelesen hat.
let folge = null; function weiter(f, t = .4) { S.dann(t, () => { }, () => { folge = f; knopf('Weiter', true); }); }

// ---------- Magen und Blut ----------
function start(fokus) { halt(); S.zeige('magen'); Object.assign(S.mg, { fall: 0, los: 0, wirbel: 0 }); S.schau('start', true); zustand('start'); sieh('Eine weiße Tablette schwebt über der faltigen Wand des Magens'); satz('Der Finger tut weh. Eine Schmerztablette fällt in den Magen.'); knopf('Hinein damit'); if (fokus) $('los').focus({ preventScroll: true }); }
function magen() {
  zustand('magen'); knopf(''); S.schau('magen'); S.dann(1.1, k => { S.mg.fall = k; }, () => { S.mg.fall = 1; S.mg.platsch = 1; ton.rausch('lowpass', 900, 200, .5, .5); satz('Kreise mit dem Finger im Magensaft, dann zerfällt sie!'); sieh('Die Tablette schwimmt im Magensaft und zerfällt'); let t = 0;
    selbst = dt => { t += dt; S.mg.los = min(1, S.mg.los + dt * (t > 8 ? .07 : .012) + S.mg.wirbel * dt * .22); if (Math.random() < S.mg.wirbel * dt * 6) ton.prassel(1); if (S.mg.los >= 1) { selbst = null; satz('Übrig bleiben Körner, dann einzelne Moleküle. Die gelangen durch die Wand des Darms ins Blut.'); S.dann(.4, () => { }, () => knopf('Ins Blut', true)); } }; });
}
function blut() {
  halt(); zustand('blut'); knopf(''); S.blende(() => { S.zeige('blut'); S.bl.gold = 0; S.bl.tempo = 5; S.schau('blut', true); sieh('Blick in eine Ader: rote Blutkörperchen strömen vorbei, dazwischen goldene Punkte'); satz('Golden: das Mittel, stark vergrößert. Mit jedem Herzschlag geht es einmal weiter.'); let n = 0;
    S.dann(7, k => { S.bl.gold = .6 * glatt(k); const m = floor(k * 7); if (m > n) { n = m; ton.ping(62, .13, .28, 'sine', .7); } }); weiter(() => { satz('In einer Minute ist das Blut einmal rundherum. Wohin bringt es das Mittel?'); knopf('Ich habe eine Vermutung', true); }); });
}
function raten() { karte('<h2>Nur der Finger tut weh. Wo kommt das Mittel an?</h2><div class="wahl"><button data-r="0">Nur im Finger. Dort wird es ja gebraucht.</button><button data-r="1">Überall im Körper, auch im großen Zeh.</button><button data-r="2">Im Gehirn. Das schickt es dann zum Finger.</button></div>'); }
function geratenJetzt(r) { geraten = r; zustand('raten'); knopf(''); satz(`${r === 1 ? 'Genau! ' : 'Nein, '}${r === 1 ? 'E' : 'e'}s kommt überall an. Die Tablette weiß nicht, wo es wehtut.`); weiter(() => { satz('Warum hilft sie dann am Finger? Dafür müssen wir viel näher heran.'); knopf('Millionenfach vergrößern', true); }); }

// ---------- Enzym ----------
const schmerz = () => lauf('Alarm am Nerv', pegel > .66 ? 'stark' : pegel > .3 ? 'schwächer' : 'ruhig', klemm(pegel, .03, 1), true);
function enzym(blick = 'enzym', o = {}) { S.zeige('enzym'); for (const s of S.saeure) { s.t = -1; s.e.visible = false; } for (const a of S.alarm) { a.t = -1; a.e.visible = false; } Object.assign(S.ez, { an: true, takt: 1, besetzt: false, zeigen: 0, weicht: 0, ...o }); for (const s of [...S.saeure, ...S.alarm]) s.e.scale.setScalar(1); S.legeKand(); S.kandY = -49; S.schau(blick, true); }
const baut = () => { ton.ping(880, .12, .06, 'triangle', 1.3); pegel = min(1, pegel + .12); };
function alarm() {
  halt(); zustand('alarm'); knopf(''); pegel = .7; S.blende(() => { enzym(); S.beimAlarm = baut; sieh('Ein großes Eiweiß, aufgeschnitten: Ein Tunnel führt hinein, unten die Haut der Zelle'); satz('Ein Enzym im verletzten Finger, aufgeschnitten. Durch den Tunnel zieht es Fett aus der Zellhaut …');
    selbst = dt => { pegel = max(0, pegel - dt * .035); schmerz(); }; weiter(() => { satz('… und baut daraus einen Alarmstoff. Der macht die Nerven ringsum empfindlich: Es tut weh.'); S.dann(.4, () => { }, () => knopf('Den Tunnel verstopfen', true)); }); });
}
const NAME = { zucker: 'Traubenzucker', ibu: 'Ibuprofen', koffein: 'Koffein' };
function passt(hart) {
  const weiterso = z === 'alarm' && !hart; halt(); zustand('passt'); knopf(''); S.beimAlarm = baut; if (!weiterso) { pegel = .8; enzym('tunnel'); } else S.schau('tunnel'); S.ez.an = false; selbst = dt => { pegel = max(0, pegel - dt * (S.ez.besetzt ? .09 : 0)); schmerz(); };
  const rest = [...S.saeure, ...S.alarm]; S.dann(.7, k => { for (const s of rest) s.e.scale.setScalar(max(.001, 1 - k)); }, () => { for (const s of rest) { s.t = -1; s.e.visible = false; s.e.scale.setScalar(1); } S.dann(.8, k => { S.ez.zeigen = k; }); }); satz('Drei Moleküle in echter Form. Welches passt in den Tunnel? Tipp!'); sieh('Drei kleine Moleküle vor dem Eingang des Tunnels'); wahlen(Object.entries(NAME));
}
let fliegt = false;
function probiere(k) {
  const o = S.ez.kand[k]; if (z !== 'passt' || fliegt || S.ez.zeigen < 1 || S.ez.besetzt || !o) return; fliegt = true; ton.tupf(); const von = S.kand[k].position.clone(), vor = von.clone().set(0, -43 * .2, 0), tor = vor.clone(), A = .2; o.p = von.clone(); S.ez.an = false; if (k === 'ibu') S.ez.besetzt = true; else S.dann(.55, q => { S.ez.weicht = glatt(q); }); satz(`Passt ${NAME[k]} hinein?`);
  for (const s of S.saeure) if (s.t >= 0 && s.t < 1.2) { s.t = -1; s.e.visible = false; }
  S.dann(1.1, q => { o.p.lerpVectors(von, vor, glatt(q)); o.p.z = von.z * (1 - glatt(klemm(q * 1.5 - .5, 0, 1))); if (q > .5) { o.fest = true; o.w = 0; } }, () => {
    if (k !== 'ibu') { S.dann(1.1, q => { o.p.y = tor.y + 2.2 * A * sin(min(1, q * 2) * PI) * (q < .5 ? 1 : 0); o.w = .5 * sin(q * 18) * (1 - q); }, () => { ton.nein(); satz(k === 'koffein' ? 'Koffein ist zu breit, es bleibt am Eingang hängen.' : 'Traubenzucker ist zu breit. Außerdem meidet er das Fett im Tunnel.'); S.dann(.9, q => { o.p.lerpVectors(tor, von, glatt(q)); if (q > .2) o.fest = false; }, () => { o.p = null; S.dann(.5, q => { S.ez.weicht = 1 - glatt(q); }, () => { fliegt = false; }); }); }); return; }
    S.dann(2.2, q => { o.p.y = (-43 + 27 * glatt(q)) * A; o.p.x = o.p.z = 0; o.w = .25 * sin(q * 14) * (1 - q); }, () => { fliegt = false; ton.fertig(); wahlen(null); o.w = 0; S.ez.an = true; S.ez.takt = 1; satz('Ibuprofen passt genau. Jetzt kommt das Fett nicht mehr hinein, und der Alarm verklingt.'); weiter(() => { satz('So einfach ist das Geheimnis: Das Mittel ist überall, aber es wirkt nur dort, wo es passt.'); S.dann(.4, () => { }, () => knopf('Gibt es noch einen anderen Weg?', true)); }); }); });
}

// ---------- Empfänger ----------
function haut(blick = 'haut') { S.zeige('haut'); for (const h of S.hist) h.frei = true; for (const e of S.emp) { e.zu = 0; e.glut = 0; e.gast = null; } Object.assign(S.hi, { an: true, takt: 1, treffer: 0, dicht: 1 }); S.schau(blick, true); }
function weg() {
  halt(); zustand('weg'); knopf(''); S.blende(() => { haut(); S.beimTreffer = () => ton.ping(660, .2, .09, 'sine', 1.5); sieh('Vier Empfänger stecken in der Haut einer Zelle, kleine Botenstoffe schweben herab'); satz('Andere Stelle, anderer Weg: eine Zelle in der Nase, im Frühling. In ihrer Haut stecken Empfänger.'); weiter(() => { satz('Der Körper hält Pollen für gefährlich und schickt Botenstoffe. Jeder Treffer lässt den Empfänger leuchten: Die Nase läuft.'); S.dann(.4, () => { }, () => knopf('Empfänger besetzen', true)); }); });
}
function nase() {
  halt(); zustand('nase'); knopf(''); const neu = S.ort !== 'haut'; if (neu) haut(); S.hi.an = true; S.hi.dicht = .8; S.beimTreffer = () => ton.ping(660, .2, .09, 'sine', 1.5); for (const e of S.emp) e.zu = 0; satz('Tipp die Empfänger an: In jeden setzt sich dann ein Molekül des Heuschnupfenmittels.'); knopf('Für mich besetzen');
}
function besetze(i) { if (z !== 'nase' || i < 0 || !S.besetze(i)) return; ton.plopp(false); const n = S.emp.filter(e => e.zu).length; if (n < S.NE) { satz(['', 'Einer ist zu. Das Mittel sitzt da, löst aber nichts aus.', 'Zwei sind zu.', 'Drei. Nur einer meldet noch.'][n]); return; } knopf(''); satz('Alle besetzt. Die Botenstoffe sind noch da, aber keiner kommt mehr an. Die Nase beruhigt sich.'); weiter(() => { satz('Solche Blockierer helfen auch gegen hohen Blutdruck oder Sodbrennen, jeweils an anderen Empfängern.'); S.dann(.4, () => { }, () => knopf('Hilft viel auch viel?', true)); }); }

// ---------- Dosis ----------
function dosisAn() { S.zeige('blut'); S.bl.tempo = 4; S.bl.gold = 0; S.schau('blut', true); B = new Blut(); }
function dosis() {
  halt(); zustand('dosis'); knopf(''); S.blende(() => { dosisAn(); sieh('Blick in die Ader, darunter eine Kurve: wie viel Mittel im Blut ist'); satz('Ein erdachtes Mittel. Halte die Menge im Blut einen Tag lang im grünen Bereich!'); zuege(); });
}
// Ein Zug: Dosis geben oder nicht, dann vergehen zwei Stunden. Zwischen den Zügen steht die Zeit still.
const ZUG = 2; let bis = 0;
function zuege() { wahlen([['warte', 'Nichts geben, 2 Stunden warten']]); knopf('Dosis geben'); }
function zug(gabe) { if (!B || selbst || B.t >= STD - 1e-3) return; if (gabe) { B.gib(); ton.plopp(true); } else ton.tupf(); bis = min(STD, B.t + ZUG); selbst = zeit; }
function zeit(dt) {
  B.vor(min(bis - B.t + 1e-6, dt * 2)); S.bl.gold = min(1, B.c / 2); const c = B.c; if (B.t < bis) return; selbst = null; if (B.t >= STD) { wahlen(null); return fertigDosis(); }
  satz(c > GRENZE.zuviel ? 'Zu viel! Jetzt schadet das Mittel. Warte, bis Leber und Nieren es abgebaut haben.' : c > GRENZE.wirkt ? 'Genau richtig: Genug Plätze sind besetzt, es hilft.' : 'Zu wenig. Die meisten Plätze sind frei, nichts hilft.');
}
function fertigDosis() { const g = round(B.gut), s = round(B.schaden), n = B.gaben.length; if (s < 1 && g >= 12) ton.fertig(); else ton.nein(); satz(s >= 1 ? `${s}${NB}Stunden lang war es zu viel. Mehr hilft nicht mehr: Besetzter als besetzt geht nicht, aber die Schäden wachsen.` : g >= 12 ? `${g} von 24 Stunden im grünen Bereich, mit ${n} Gaben. Darum gibt es feste Abstände.` : `Nur ${g} von 24 Stunden hat es geholfen. Der Körper baut das Mittel ständig ab.`); if (z === 'frei') knopf('Neuer Tag', true); else { knopf('Zum Schluss', true); $('los').dataset.neu = ''; } }
function malKurve() {
  const c = $('kurve').firstElementChild, W = c.clientWidth, H = c.clientHeight, p = min(2, devicePixelRatio); if (!W || $('kurve').hidden) return; if (c.width !== round(W * p)) c.width = round(W * p); if (c.height !== round(H * p)) c.height = round(H * p); const x = c.getContext('2d'); x.setTransform(p, 0, 0, p, 0, 0); x.clearRect(0, 0, W, H);
  const l = 10, r = W - 10, o = 8, u = H - 22, m = 2.2, X = t => l + (r - l) * t / STD, Y = v => u - (u - o) * min(m, v) / m; x.fillStyle = 'rgba(255,110,90,.20)'; x.fillRect(l, o, r - l, Y(GRENZE.zuviel) - o); x.fillStyle = 'rgba(127,240,168,.20)'; x.fillRect(l, Y(GRENZE.zuviel), r - l, Y(GRENZE.wirkt) - Y(GRENZE.zuviel)); x.font = '500 14px "Barlow",sans-serif'; x.textAlign = 'right'; x.fillStyle = '#ffb3a4'; x.fillText('schadet', r - 5, o + 16); x.fillStyle = '#9ff5bf'; x.fillText('hilft', r - 5, Y(GRENZE.zuviel) + 17); x.fillStyle = '#c9d5f7'; x.fillText('zu wenig', r - 5, u - 5); x.textAlign = 'center'; for (const t of [0, 6, 12, 18, 24]) x.fillText(t + (t ? '' : ' Uhr'), klemm(X(t), l + 18, r - 9), H - 6);
  x.strokeStyle = '#7f95cf'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(l, u); x.lineTo(r, u); x.stroke(); if (!B) return; for (const t of B.gaben) { x.fillStyle = '#ffc52e'; x.beginPath(); x.arc(X(t), u, 5, 0, 7); x.fill(); } x.strokeStyle = '#ffd27a'; x.lineWidth = 3; x.lineJoin = 'round'; x.beginPath(); B.kurve.forEach(([t, v], i) => i ? x.lineTo(X(t), Y(v)) : x.moveTo(X(t), Y(v))); x.stroke(); const [t, v] = B.kurve.at(-1); x.fillStyle = '#fff'; x.beginPath(); x.arc(X(t), Y(v), 4.5, 0, 7); x.fill();
}
function frei() { halt(); zustand('frei'); knopf(''); dosisAn(); satz('Ein neuer Tag. Wie viele Stunden schaffst du im grünen Bereich?'); zuege(); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Woher weiß die Tablette, wo es wehtut?', antwort: 'Sie weiß es nicht. Sie ist überall und wirkt nur dort, wo sie passt.', punkte: [['kreislauf', 'Das Blut verteilt das Mittel im ganzen Körper.'], ['ziel', 'Es verstopft ein Enzym oder besetzt einen Empfänger.'], ['anteil', 'Zu wenig hilft nicht, zu viel schadet.']], mehr: [['frei', 'Noch einen Tag steuern'], ['neben', 'Was sind Neben­wirkungen?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const NEBEN = `<h2>Woher kommen Nebenwirkungen?</h2><p>Genau daher, dass ein Mittel überall hinkommt.</p><ul><li><b>Gleiches Enzym, anderer Ort:</b> Ein Verwandter des Enzyms arbeitet auch im Magen. Dort sorgt er für schützenden Schleim. Schmerzmittel wie Ibuprofen bremsen ihn mit, darum können sie den Magen angreifen.</li><li><b>Gleicher Empfänger, anderer Ort:</b> Ältere Mittel gegen Heuschnupfen gelangen auch ins Gehirn und machen müde. Neuere kommen dort kaum hin.</li><li><b>Zu viel:</b> Paracetamol baut die Leber ab. Dabei entsteht ein wenig Gift, das sie sofort abfängt. Bei einer Überdosis reicht ihr Vorrat nicht, und die Leber kann versagen, oft erst nach ein bis drei Tagen.</li><li><b>Forschung:</b> Gesucht werden Formen, die nur an einer einzigen Stelle passen.</li></ul><p>Diese Seite erklärt, wie Mittel wirken. Was und wie viel jemand nehmen darf, sagen Ärztinnen, Ärzte und Apotheken. Bei Verdacht auf eine Überdosis sofort den Notruf 112 wählen.</p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1538', 'Paracelsus', 'schreibt, dass allein die Dosis über Gift und Heilmittel entscheidet.'], ['1897', 'Felix Hoffmann, Arthur Eichengrün', 'Bei Bayer entsteht reine Acetylsalicylsäure, der Stoff im Aspirin. Wer den entscheidenden Anteil hatte, ist umstritten.'], ['1971', 'John Vane', 'zeigt, dass solche Schmerzmittel die Bildung der Alarmstoffe (Prostaglandine) hemmen. Nobelpreis 1982.'], ['1988', 'James Black', 'bekommt den Nobelpreis, auch für Mittel, die Empfänger blockieren.']])}<ul class="echt"><li><b>Ibuprofen</b> sitzt nur vorübergehend im Enzym und löst sich wieder. Nach rund zwei Stunden ist die Hälfte aus dem Blut verschwunden. Acetylsalicylsäure verändert das Enzym dagegen dauerhaft.</li><li><b>Echte Formen:</b> Die kleinen Moleküle sind aus ihren Strukturformeln berechnet, alle im selben Maßstab. Bei Ibuprofen und dem Tunnel zählt neben der Breite auch, wo sich Ladungen anziehen.</li><li><b>Nachgebaut:</b> Enzym und Empfänger sind vereinfachte eigene Modelle in ungefähr richtiger Größe, nicht Atom für Atom. Ihre Farben sind erfunden. In Wirklichkeit ist alles dicht an dicht und rast durcheinander, wir zeigen es langsam und leer.</li><li><b>Empfänger:</b> Mittel gegen Heuschnupfen halten ihn genau genommen in seiner Ruheform fest. Hier sieht es aus, als versperrten sie nur den Platz.</li><li><b>Dosis:</b> Das Mittel im Spiel ist erdacht. Gerechnet wird mit Aufnahme aus dem Darm und einer Halbwertszeit von drei Stunden.</li></ul><small>Quellen: Vane, Nature New Biology 231 (1971) 232. Blobaum und Marnett sowie Orlando u. a. zur Bindung von Ibuprofen an COX-2. Übersichten zur Pharmakokinetik von Ibuprofen. DocCheck, H1-Antihistaminikum. MSD Manual und Toxinfo Suisse, Paracetamolvergiftung. Deutsches Patent- und Markenamt, Aspirin.</small>${zk}`;
const ERKLAERUNG = `<h2>So liest du die Kurve</h2><ul><li><b>Gelbe Punkte:</b> Hier hast du eine Dosis gegeben.</li><li><b>Grün:</b> Genug Plätze sind besetzt, das Mittel hilft.</li><li><b>Rot:</b> Zu viel, es schadet.</li><li><b>Abbau:</b> Alle drei Stunden verschwindet die Hälfte von dem, was gerade im Blut ist. Darum fällt die Kurve erst steil und dann flach.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; selbst = null; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), neben: () => karte(NEBEN), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-r],[data-t]'); if (!b || performance.now() < sperre) return; ton.tupf(); if (b.dataset.r) { $('karte').hidden = true; tafel(); return geratenJetzt(+b.dataset.r); } zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { if (folge) { const f = folge; folge = null; knopf(''); return f(); } ({ start: magen, magen: blut, blut: raten, raten: alarm, alarm: () => passt(), passt: weg, weg: nase, nase: () => S.emp.every(e => e.zu) ? dosis() : besetze(S.emp.findIndex(e => !e.zu)), dosis: () => B?.t >= STD ? abschluss() : zug(true), frei: () => B?.t >= STD ? frei() : zug(true) })[z]?.(); });
druck('zurueck', () => { fliegt = false; ({ magen: () => start(true), blut: () => { start(); magen(); }, raten: blut, alarm: blut, passt: alarm, weg: () => passt(true), nase: weg, dosis: () => { S.ort !== 'haut' && haut(); nase(); } })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; geraten = null; start(true); });
$('wahlen').onclick = e => { const b = e.target.closest('[data-g]'); if (!b || offen || performance.now() < sperre) return; ton.start(); b.dataset.g === 'warte' ? zug(false) : probiere(b.dataset.g); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); const d = hypot(e.clientX - q.lx, e.clientY - q.ly); q.lx = e.clientX; q.ly = e.clientY; if (z === 'magen') { S.mg.wirbel = min(1.3, S.mg.wirbel + d * .006); return; } if (q.weg > 8) { S.dreh.a = klemm(q.a - (e.clientX - q.x) * .005, -.7, .7); S.dreh.b = klemm(q.b + (e.clientY - q.y) * .004, -.3, .6); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre) return; if (z === 'start') { sperre = performance.now() + 350; magen(); } else if (z === 'magen') S.mg.wirbel = min(1.3, S.mg.wirbel + .5); else if (z === 'passt') { const k = S.kandBei(e.clientX, e.clientY); if (k) probiere(k); } else if (z === 'nase') besetze(S.empBei(e.clientX, e.clientY)); });

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 6) }); }
function bewege(dt) { if (offen) return; selbst?.(dt); S?.schritt(dt); }
function schilder() {
  const o = {}, A = .2, P = (x, y, q = 2) => S.aufs(S.nun.m.clone().set(x * A, y * A, q * A)); if (S.dunkel > .3) return o;
  if (z === 'alarm') { o['Enzym'] = P(-16, 27); o['Tunnel'] = P(0, -8, 3); o['Haut der Zelle'] = P(-20, -38, 6); }
  if (z === 'passt' && !S.ez.besetzt && S.ez.zeigen > .9) for (const k in NAME) { if (S.ez.kand[k].p || (k === 'ibu' && S.ez.weicht > .1)) continue; const p = S.aufs(S.kand[k].position.clone()); o[NAME[k]] = { x: p.x, y: p.y + (S.frei.h < 300 ? 30 : 44) }; }
  if (z === 'passt' && S.ez.besetzt && !fliegt) o['Ibuprofen'] = P(-17, -16, 3);
  if (z === 'weg' || z === 'nase') { o['Empfänger'] = P(S.ex[1], -50, 4); const h = S.hist.find(h => !h.frei && h.t > .3 && h.t < 1.5); if (h && z === 'weg') { const p = S.aufs(h.e.position); o['Botenstoff'] = { x: p.x, y: p.y - 24 }; } if (z === 'weg') o['Haut der Zelle'] = P(S.ex[2] + 18, -19, 6); }
  if (z === 'blut') o['rotes Blutkörperchen'] = null; delete o['rotes Blutkörperchen']; return o;
}
function zeichne() { S?.male(); malKurve(); if (!S || offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
