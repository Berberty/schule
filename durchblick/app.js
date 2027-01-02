// Ablauf: Hand röntgen, Strahlung einstellen, von der Seite, CT selbst kreisen, Schicht für Schicht den Riss suchen, Knochen ansehen, Ultraschall ohne Strahlen, Gerät wählen. Danach frei. Nichts wird gespeichert.
import { lade, CT } from './stoff.js';
import { Szene, glatt, klemm } from './szene.js';
import { HERZ, TAKT } from './schall.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, floor, hypot, sin, PI, round, abs, atan2 } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'bild', 'stark', 'seite', 'ct', 'suche', 'knochen', 'schall', 'herz', 'wahl'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, selbst = null, fall = 0, geraet = '', frist = 0, gedreht = 0, ganz = false;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
function knopf(t, kommt) { C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && kommt) auftritt($('los')); }
const WER = { bild: 'Röntgenstrahlen entdeckt: Wilhelm Conrad Röntgen, 1895', ct: 'Erstes CT: Godfrey Hounsfield, 1971. Rechenweg: Allan Cormack', schall: 'Ultraschall für Ungeborene: Ian Donald, 1958' };
function zustand(n) { folge = null; z = n; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); $('wahlen').hidden = n !== 'wahl' && n !== 'frei'; regler(null); lauf(null); platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t), grad = w => round(w) + NB + 'Grad';
function halt() { folge = null; selbst = null; S.leer(); S.marke.visible = false; S.schall.puls = null; frist = 0; }
const H0 = { haut: 1, w: 0, bw: null, hoch: 0, da: 1, kahn: 0, kreuz: 1, bild: 0, n: 0, e: 38, strahl: 0, kopf: 0 };
function roe(o = {}, blick = 'start', hart = true) { S.zeige('roe'); Object.assign(S.h, H0, o); S.schau(blick, hart); }
const AUFN = { da: 0, kreuz: 0, bild: 1, n: 1 };

// Nach einem Text geht es erst weiter, wenn man tippt: So bleibt jeder Satz stehen, bis man ihn gelesen hat.
let folge = null; function weiter(f, t = .4) { S.dann(t, () => { }, () => { folge = f; knopf('Weiter', true); }); }

// ---------- Röntgen ----------
function start(fokus) { halt(); roe(); zustand('start'); sieh('Eine Hand liegt auf einem Röntgentisch, ein Lichtkreuz zeigt die Mitte'); satz('Beim Skaten auf die Hand gestürzt. Außen sieht man nichts, aber das Handgelenk tut weh.'); knopf('Röntgen'); if (fokus) $('los').focus({ preventScroll: true }); }
function roentgen() {
  zustand('bild'); knopf(''); S.schau('strahl'); satz('Röntgenstrahlen sind unsichtbar. Hier siehst du ein paar davon, stark verlangsamt.'); S.dann(1.4, k => { S.h.kreuz = 1 - k; }, () => { ton.rausch('bandpass', 300, 320, 3.4, .12, 2, 0, .3);
    S.dann(1.6, k => { S.h.haut = 1 - .88 * glatt(k); S.h.strahl = k; }, () => weiter(() => { satz('Durch Haut und Muskeln kommen die meisten hindurch. In den Knochen bleiben viele stecken.'); weiter(() => { S.schau('bild'); satz('Wo viele ankommen, wird das Bild schwarz. Wo Knochen im Weg sind, bleibt es hell.');
      S.dann(1.8, k => { S.h.strahl = 1 - k; S.h.da = 1 - glatt(k); S.h.bild = glatt(k); }, () => S.dann(1.4, k => { S.h.n = k; if (Math.random() < .25) ton.tick(); }, () => { ton.fertig(); sieh('Röntgenbild der Hand: alle Knochen hell auf schwarzem Grund'); knopf('Ist etwas gebrochen?', true); })); }); }, .1)); });
}
const stufe = e => e < 26 ? 'Zu schwach: Fast alles bleibt in der Hand stecken. Das belastet den Körper und bringt kein Bild.' : e > 78 ? 'Zu stark: Jetzt gehen sie auch durch die Knochen. Alles wird grau.' : 'So heben sich die Knochen gut ab. Einen Riss sieht man trotzdem nicht.';
function stark() {
  halt(); roe({ ...AUFN }, z === 'bild' ? 'bild' : 'bild', z !== 'bild'); zustand('stark'); knopf(''); let hin = new Set(); satz('Nichts zu sehen. Vielleicht stimmt die Stärke nicht? Probier es aus!'); sieh('Röntgenbild der Hand, die Stärke der Strahlung lässt sich verstellen');
  regler({ name: 'Stärke der Strahlen', min: 15, max: 120, wert: 38, zeig: v => v + NB + 'keV', tu: v => { S.h.e = v; satz(stufe(v)); hin.add(v < 26 ? 0 : v > 78 ? 2 : 1); if (hin.size > 1 && !C.contains('m-los')) knopf('Von der Seite röntgen', true); } });
  S.dann(9, () => { }, () => { if (!C.contains('m-los')) knopf('Von der Seite röntgen', true); });
}
function seite() {
  halt(); roe({ ...AUFN }, 'dreh', false); zustand('seite'); knopf(''); satz('Ärztinnen und Ärzte röntgen fast immer aus zwei Richtungen.');
  S.dann(1.1, k => { S.h.da = min(1, k * 1.8); S.h.bild = 1 - S.h.da; S.h.kopf = 4.5 * glatt(k); }, () => { S.h.bild = 0; ton.tupf(); S.dann(2.2, k => { const q = glatt(klemm(k * 1.35 - .1, 0, 1)); S.h.hoch = 62 * sin(PI / 2 * min(1, k * 2.6)) - 33 * glatt(klemm((k - .72) / .28, 0, 1)); S.h.w = -PI / 2 * q; }, () => { ton.tupf(); S.h.w = -PI / 2;
    weiter(() => { S.schau('bild'); S.h.kopf = 0; S.h.bw = -PI / 2; S.h.n = 0; ton.rausch('bandpass', 300, 320, 2, .12, 2, 0, .2); S.dann(1.5, k => { S.h.da = 1 - k; S.h.bild = k; S.h.n = k * k; }, () => { ton.fertig(); sieh('Röntgenbild von der Seite: Alle Knochen liegen übereinander'); satz('Hier liegt alles übereinander. Ein Schatten ist eben flach. Der Schmerz bleibt, also genauer hinsehen!'); knopf('Ab ins CT', true); }); }); }); });
}

// ---------- CT ----------
const anzeige = () => lauf('Richtungen', `${S.schicht.zahl} von ${CT.winkel}`, S.schicht.zahl / CT.winkel);
function ctAn(fertig) { S.zeige('ct'); Object.assign(S.h, H0, { kreuz: 0, da: fertig ? 0 : 1 }); S.c.y = 0; S.schicht.setz(0); if (fertig) S.schicht.ganz(); S.bildneu(); S.c.zeigen = fertig ? 1 : 0; S.c.an = fertig ? 1 : 0; S.stelle(0); }
function ct() {
  halt(); zustand('ct'); knopf(''); ganz = false; gedreht = 0; S.blende(() => { ctAn(false); S.schau('ctan', true); sieh('Die Hand liegt im Ring eines Computertomographen'); satz('Im Ring des CT sitzt eine Röntgenröhre. Gegenüber wird der Schatten gemessen.');
    S.dann(2, k => { S.stelle(-k * k * 1.2); }, () => weiter(() => { S.schau('ct'); S.dann(1.7, k => { S.h.da = 1 - glatt(klemm(k * 1.6 - .5, 0, 1)); S.c.zeigen = k; S.stelle(-1.2 * (1 - glatt(k))); }, () => { S.h.da = 0; S.c.an = 1; S.stelle(0); nimm(0, 0); satz('Ein Schatten allein verrät fast nichts. Kreise mit dem Finger die Röhre um die Hand!'); knopf('Von selbst kreisen', true); gedreht = 1; }); }, .1)); });
}
function nimm(von, bis) { let n = 0; const a = von / PI * CT.winkel, b = bis / PI * CT.winkel; for (let i = Math.ceil(min(a, b) - .5); i <= max(a, b) + .5; i++) n += S.schicht.dazu(i) ? 1 : 0; if (n) { S.bildneu(); anzeige(); if (n && S.schicht.zahl % 6 < n) ton.tick(); } const q = S.schicht.zahl; if (q > 25 && q < CT.winkel) satz('Jeder Schatten wird zurück ins Bild gerechnet. Langsam schält sich etwas heraus.'); if (q >= CT.winkel && !ganz) { ganz = true; selbst = null; zeiger = null; ton.fertig(); S.c.an = 1; weiter(() => { satz('Eine Scheibe durch dein Handgelenk, ganz ohne Messer. Die hellen Ringe sind Knochen.'); knopf('Nach dem Riss suchen', true); }); } }
function dreh(g) { const v = S.c.g; let d = g - v; d = atan2(sin(d), Math.cos(d)); S.stelle(v + d); nimm(v, v + d); }
function kreise() { knopf(''); selbst = dt => dreh(S.c.g + min(.06, dt * 1.1)); }

function schichtAuf(y) { S.c.y = y; S.schicht.setz(y); S.schicht.ganz(); S.bildneu(); S.stelle(S.c.g); }
function suche() {
  halt(); ctAn(true); S.schau('ct', true); S.c.an = 0; zustand('suche'); knopf(''); schichtAuf(-22); satz('Fahr Schicht für Schicht durch das Handgelenk. Siehst du den Riss? Tipp ihn an!'); sieh('Schicht quer durch das Handgelenk, Knochen als helle Ringe'); let gesehen = 0;
  regler({ name: 'Schicht', min: -22, max: 18, wert: -22, zeig: v => (v + 22) + NB + 'mm', tu: v => { schichtAuf(v); ton.tick(); if (abs(v + 1) < 7) gesehen++; if (gesehen > 14 && z === 'suche' && !C.contains('m-los') && !S.marke.visible) { satz('Schau rechts im Bild: Ein Knochen hat eine dunkle, gezackte Linie.'); } } }); frist = 24;
}
function gefunden() { const q = S.rissMitte(); if (!q) return; S.marke.visible = true; S.marke.position.set((q[0] - CT.mx) / 20, (q[1] - CT.mz) / 20, .06); ton.fertig(); frist = 0; satz('Da ist er! Haarfein, mitten durch einen Knochen.'); knopf('Welcher Knochen ist das?', true); }
function tippeRiss(x, y) { const d = S.rissBei(x, y); if (d === null || S.marke.visible) return; if (d < 3.5) gefunden(); else { ton.nein(); satz(abs(S.c.y + 1) < 6 ? 'Da ist der Rand glatt. Such eine dunkle, gezackte Linie.' : 'Hier ist alles glatt. Schieb weiter zu einer anderen Schicht.'); } }
function zeigRiss() { S.dann(1.4, k => { const y = round(S.c.y + (-1 - S.c.y) * k); if (y !== S.c.y) { schichtAuf(y); $('wert').value = y; $('rwert').textContent = rf.zeig(y); } }, gefunden); knopf(''); }

// ---------- Knochen ----------
function knochen() {
  halt(); zustand('knochen'); knopf(''); S.blende(() => { roe({ kreuz: 0, haut: 1, kopf: 9 }, 'bild'); S.schau('knochen', true); sieh('Die Hand wird durchsichtig, darunter liegen alle Knochen; das Kahnbein ist golden, der Riss rot'); satz('Viele Schichten übereinander ergeben den ganzen Körper.');
    S.dann(2.4, k => { S.h.haut = 1 - glatt(k); }, () => weiter(() => { S.schau('kahn'); S.dann(1.8, k => { S.h.kahn = k; }, () => { satz('Das Kahnbein. Bis zu drei von zehn frischen Rissen dort sieht man im ersten Röntgenbild nicht.'); weiter(() => { satz('Ruhiggestellt wächst so ein Riss meist wieder zusammen. Dreh die Knochen ruhig hin und her!'); knopf('Geht das auch ohne Strahlen?', true); }); }); }, .1)); });
}

// ---------- Ultraschall ----------
const plop = t => { if (t < (S.letzt ?? 1) && ton.an) { ton.ping(74, .11, .30, 'sine', .7); ton.ping(92, .07, .16, 'sine', .8, .16); } S.letzt = t; };
function us(blick, ebene, welle = 999) { S.zeige('us'); S.schau(blick, true); const u = S.schall.u; u.ebene.value = ebene; u.welle.value = welle; }
function schall() {
  halt(); zustand('schall'); knopf(''); S.blende(() => { us('us', 0, 0); sieh('Ein Schallkopf auf einem Bauch, darunter ein dunkler Fächer'); satz('Ein Schallkopf auf dem Bauch einer Schwangeren. Er ruft, viel zu hoch für unsere Ohren.');
    weiter(() => { satz('An jeder Grenze kommt ein Echo zurück. Je später es kommt, desto tiefer liegt die Stelle.'); ton.ping(1500, .5, .08, 'sine', 1.6); let e = 0; S.dann(4.5, k => { S.schall.u.welle.value = k * 150; if (floor(k * 9) > e) { e++; ton.ping(1900 - e * 90, .12, .05, 'sine', 1.2); } }, () => { S.schall.u.welle.value = 999; sieh('Ultraschallbild eines ungeborenen Kindes, Kopf links, Körper rechts'); weiter(() => { satz('Das passiert Tausende Male in der Sekunde. So entsteht ein Bild, das sich bewegt: ein Kind.'); knopf('Such sein Herz', true); }, .5); }); }); });
}
function herz() {
  halt(); us('us', -24); zustand('herz'); knopf(''); let da = false; satz('Kipp den Schallkopf langsam. Bei welcher Neigung schlägt das Herz?'); sieh('Ultraschallbild, der Schallkopf lässt sich kippen');
  regler({ name: 'Schallkopf kippen', min: -28, max: 28, step: .5, wert: -24, zeig: v => { const g = round(v * .7); return g ? `${abs(g)}° ${g < 0 ? 'links' : 'rechts'}` : 'gerade'; }, tu: v => { S.schall.u.ebene.value = v; const nah = abs(v - HERZ) < 3.5; S.schall.puls = nah ? plop : null; if (nah && !da) { da = true; frist = 0; S.schau('herz'); satz(`Da schlägt es, rund ${TAKT}-mal in der Minute. Fast doppelt so schnell wie deins.`); S.dann(.4, () => { }, () => knopf('Und wofür nimmt man was?', true)); } else if (!nah && da && z === 'herz') S.schau('us'); } }); frist = 22;
}
function zeigHerz() { knopf(''); const v = +$('wert').value; S.dann(2.5, k => { const q = v + (HERZ - v) * glatt(k); $('wert').value = q; $('rwert').textContent = rf.zeig(q); rf.tu(q); }); }

// ---------- Du entscheidest ----------
const GER = [['roe', 'Röntgen'], ['ct', 'CT'], ['us', 'Ultraschall'], ['mrt', 'MRT']];
const FALL = [
  ['Der Arm ist nach einem Sturz sichtbar krumm. Was nimmst du?', 'roe', { roe: 'Richtig! Schnell, wenig Strahlung, und Knochen sieht man gut.', ct: 'Ginge auch, aber mit mehr Strahlung. Für einen klaren Bruch reicht meist das Röntgenbild.', us: 'Knochen werfen den Schall zurück, dahinter bleibt es dunkel. Nimm etwas für Knochen!', mrt: 'Zu aufwendig. Für einen klaren Bruch reicht etwas Schnelleres.' }],
  ['Schwerer Unfall, bewusstlos. Blutet es im Kopf? Jede Minute zählt.', 'ct', { roe: 'Da siehst du nur den Schädel, nicht das Blut dahinter.', ct: 'Richtig! Das CT zeigt Blut und Knochen in Sekunden.', us: 'Durch den dicken Schädel kommt der Schall kaum hindurch.', mrt: 'Das wäre genau, dauert aber zu lange. Was ist schneller?' }],
  ['Das Knie knickt weg. Ist ein Band gerissen?', 'mrt', { roe: 'Bänder sind für Röntgenstrahlen fast unsichtbar.', ct: 'Bänder heben sich im CT kaum ab. Und es geht ganz ohne Röntgenstrahlen.', us: 'Das Kreuzband liegt tief zwischen den Knochen, da kommt der Schall schlecht hin.', mrt: 'Richtig! Das MRT zeigt weiches Gewebe am besten, ganz ohne Röntgenstrahlen.' }]];
const malW = (an, gut) => { $('wahlen').innerHTML = GER.filter(g => z !== 'frei' || g[0] !== 'mrt').map(([k, n]) => `<button data-g="${k}"${k === an ? ` class="${gut ? 'gruen' : 'gold'}"` : ''}>${n}</button>`).join(''); platz(); };
const ANSICHT = { roe: () => roe({ ...AUFN }, 'bild'), ct: () => { ctAn(true); S.c.an = 0; S.schau('ct', true); }, us: () => us('us', HERZ), mrt: () => roe({ kreuz: 0, kopf: 9 }, 'knochen') };
function wahl(n = 0) { halt(); fall = n; if (n === 0) S.blende(() => { roe({ kreuz: 0, haut: .12, kopf: 9 }, 'knochen'); }); zustand('wahl'); knopf(''); malW(); satz(FALL[n][0]); sieh('Die Hand mit durchscheinenden Knochen'); }
function antworte(g) { const [, r, t] = FALL[fall]; if (C.contains('m-los')) return; satz(t[g]); if (g === r) { ton.fertig(); malW(g, true); knopf(fall < FALL.length - 1 ? 'Nächster Fall' : 'Zum Schluss', true); } else { ton.nein(); } }

// ---------- Frei ----------
function frei(g = 'roe') {
  halt(); zustand('frei'); knopf(''); geraet = g; malW(g); C.toggle('mitschicht', false); ANSICHT[g]();
  if (g === 'roe') { satz('Dreh die Hand unter den Strahlen. Aus einer schrägen Richtung verrät sich der Riss.'); regler({ name: 'Hand drehen', min: 0, max: 180, wert: 0, zeig: grad, tu: v => { S.h.bw = -v * PI / 180; } }); S.h.bw = 0; S.schau('wurzel'); }
  if (g === 'ct') { satz('Fahr durch das Handgelenk, vom Arm bis zur Hand.'); regler({ name: 'Schicht', min: -40, max: 30, wert: 0, zeig: v => (v + 40) + NB + 'mm', tu: v => schichtAuf(v) }); }
  if (g === 'us') { satz('Kipp den Schallkopf: Kopf, Wirbelsäule, Beine, Arme und Herz.'); regler({ name: 'Schallkopf kippen', min: -28, max: 28, step: .5, wert: HERZ, zeig: v => { const g = round(v * .7); return g ? `${abs(g)}° ${g < 0 ? 'links' : 'rechts'}` : 'gerade'; }, tu: v => { S.schall.u.ebene.value = v; S.schall.puls = abs(v - HERZ) < 3.5 ? plop : null; } }); S.schall.puls = plop; }
}

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Wie schaut man in den Körper, ohne ihn zu öffnen?', antwort: 'Man schickt etwas hindurch und liest, was ankommt.', punkte: [['licht', 'Röntgen: ein Schatten. Knochen halten viele Strahlen auf.'], ['schichten', 'CT: viele Schatten von allen Seiten, zu Schichten verrechnet.'], ['echo', 'Ultraschall: Echos aus der Tiefe, ganz ohne Strahlen.']], mehr: [['frei', 'Alles frei ausprobieren'], ['dosis', 'Schaden die Strahlen?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const DOSIS = `<h2>Schaden die Strahlen?</h2><p>Röntgenstrahlen können Zellen schädigen. Deshalb gilt: so wenig wie möglich, so viel wie nötig. Zum Vergleich in Millisievert (mSv):</p><ul><li><b>Natur:</b> rund 2,1 mSv bekommt jeder Mensch in Deutschland im Durchschnitt pro Jahr, aus Boden, Luft, Nahrung und Weltall.</li><li><b>Hand röntgen:</b> weniger als 0,01 mSv. So viel kommt in ein, zwei Tagen von selbst zusammen.</li><li><b>CT vom Handgelenk:</b> je nach Gerät rund 0,01 bis 0,15 mSv.</li><li><b>CT vom Bauch:</b> etwa 8 bis 20 mSv, also so viel wie in mehreren Jahren.</li><li><b>Ultraschall und MRT:</b> keine Röntgenstrahlen.</li></ul><p>Ob sich eine Aufnahme lohnt, entscheiden Ärztinnen und Ärzte jedes Mal neu.</p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1895', 'Wilhelm Conrad Röntgen', 'entdeckt in Würzburg unsichtbare Strahlen und fotografiert die Handknochen seiner Frau Anna Bertha.'], ['1958', 'Ian Donald', 'veröffentlicht mit John MacVicar und Tom Brown erste Ultraschallbilder von Ungeborenen.'], ['1971', 'Godfrey Hounsfield', 'macht in London die erste CT-Aufnahme eines Gehirns. Den Rechenweg hatte Allan Cormack vorbereitet. Beide bekommen 1979 den Nobelpreis.']])}<ul class="echt"><li><b>Der Fall:</b> Das Kahnbein bricht von allen Handwurzelknochen am häufigsten. Bis zu 30 Prozent der frischen, nicht verschobenen Brüche sind im ersten Röntgenbild nicht zu erkennen. Dann helfen CT oder MRT.</li><li><b>Echt gerechnet:</b> Röntgenbild und CT-Schichten entstehen hier aus derselben Hand. Für jeden Bildpunkt zählt das Programm, wie viel Gewebe und Knochen im Weg sind. Die CT-Schicht wird wirklich aus deinen ${CT.winkel} Schatten zurückgerechnet.</li><li><b>Selbst gebaut:</b> Hand und Kind sind aus Formeln entstanden, keine Aufnahmen von echten Menschen.</li><li><b>Vereinfacht:</b> Echte Röhren senden Strahlen vieler Stärken zugleich, und sie gehen fächerförmig auseinander. Hier haben alle dieselbe Stärke und laufen gleichlaufend. Der Riss ist so breit gezeichnet, dass man ihn am Handy erkennt. Schall und Strahlen sind stark verlangsamt.</li><li><b>Herzschlag:</b> Üblich sind bei Ungeborenen etwa 110 bis 160 Schläge in der Minute.</li></ul><small>Quellen: AMBOSS, Kahnbeinfraktur; Leitlinie Skaphoidfraktur (2015). Bundesamt für Strahlenschutz und Hessisches Ministerium, Dosiswerte. Neubauer u. a. und weitere Messungen zum Handgelenk-CT (2018 bis 2019). NIST, Schwächung von Röntgenstrahlung. Donald, MacVicar, Brown, The Lancet 1 (1958) 1188. Nobelpreis Medizin 1979. Radiopaedia, Fetal heart rate.</small><p>Wie das MRT ganz ohne Röntgenstrahlen Bilder macht, zeigt eine eigene Station: <a href="mrt.html">Blick in den Körper: Das MRT</a></p>${zk}`;
const ERKLAERUNG = `<h2>Was du hier verstellst</h2><ul><li><b>Röntgen:</b> Du drehst die Hand um den Arm. Bei etwa 45 Grad fällt der Strahl genau durch den Riss, dann wird er sichtbar. Darum machen Ärztinnen und Ärzte manchmal schräge Aufnahmen.</li><li><b>CT:</b> Du fährst in Schritten von einem Millimeter den Arm entlang.</li><li><b>Ultraschall:</b> Du kippst die Ebene, in der der Schall läuft. Ganz dunkel ist Flüssigkeit, ganz hell sind Knochen. Hinter Knochen liegt Schatten.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(() => frei()), dosis: () => karte(DOSIS), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { if (folge) { const f = folge; folge = null; knopf(''); return f(); } ({ start: roentgen, bild: stark, stark: seite, seite: ct, ct: () => ganz ? suche() : kreise(), suche: () => S.marke.visible ? knochen() : zeigRiss(), knochen: schall, schall: herz, herz: () => abs(S.schall.u.ebene.value - HERZ) < 3.5 || $('los').textContent !== 'Zeig es mir' ? wahl() : zeigHerz(), wahl: () => fall < FALL.length - 1 ? wahl(fall + 1) : abschluss() })[z]?.(); });
druck('zurueck', () => ({ bild: () => start(true), stark: () => start(true), seite: stark, ct: seite, suche: ct, knochen: suche, schall: knochen, herz: schall, wahl: () => fall ? wahl(fall - 1) : herz() })[z]?.());
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; start(true); });
$('wert').oninput = e => { const v = +e.target.value; ton.start(); e.target.classList.remove('ruft'); if (!rf) return; $('rwert').textContent = rf.zeig(v); rf.tu(v); };
$('wahlen').onclick = e => { const b = e.target.closest('[data-g]'); if (!b || offen || performance.now() < sperre) return; ton.start(); ton.tupf(); z === 'frei' ? frei(b.dataset.g) : antworte(b.dataset.g); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
const kreisbar = () => z === 'ct' && gedreht && !ganz, winkel = e => { const m = S.aufs(S.g_ct.position); return atan2(m.y - e.clientY, e.clientX - m.x); };
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0, w: kreisbar() ? winkel(e) : 0 }; if (kreisbar()) { selbst = null; knopf(''); } try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); if (kreisbar()) { const w = winkel(e); let d = w - q.w; d = atan2(sin(d), Math.cos(d)); q.w = w; if (abs(d) < 1) dreh(S.c.g + d); return; } if (q.weg > 8 && ['start', 'knochen', 'wahl'].includes(z)) { S.dreh.a = q.a - (e.clientX - q.x) * .008; S.dreh.b = klemm(q.b + (e.clientY - q.y) * .006, -.6, .8); } else if (q.weg > 8 && rf && ['suche', 'herz', 'frei'].includes(z)) { const w = $('wert'), s = (+w.max - +w.min) / innerWidth * 1.1, r = z === 'suche' || geraet === 'ct' && z === 'frei' ? -(e.clientY - q.y) : e.clientX - q.x; q.v0 ??= +w.value; w.value = q.v0 + r * s; w.dispatchEvent(new Event('input')); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (kreisbar() && !selbst) { knopf('Von selbst kreisen'); return; } if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre) return; if (z === 'start') { sperre = performance.now() + 350; roentgen(); } else if (z === 'suche') tippeRiss(e.clientX, e.clientY); });

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 58 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(150, u.top - a - 6) }); }
function bewege(dt) { selbst?.(dt); S?.schritt(dt); if (frist > 0 && !offen) { frist -= dt; if (frist <= 0 && !C.contains('m-los')) knopf('Zeig es mir', true); } }
function schilder() {
  const o = {}; if (S.dunkel > .3) return o; const h = S.h, c = S.c;
  if (z === 'start') o['Röntgenröhre'] = S.aufs(S.kopf.position.clone().setY(5.2));
  if (z === 'bild' && h.strahl > .9) { o['bleibt stecken'] = S.aufHand(4, 60, 6); o['kommt durch'] = S.aufHand(-58, 150, -20); }
  if (z === 'ct' && c.an > .5) { const g = S.g_ct.position, r = S.rotor.rotation.z, P = (d, w) => S.aufs(g.clone().add({ x: d * Math.cos(w), y: d * sin(w), z: .3 })); o['Röhre'] = P(3.3, r + PI / 2); o['gemessener Schatten'] = P(3.25, r - PI / 2); }
  if (z === 'knochen' && h.kahn > .6) { const q = S.aufHand(14, -4, 8); o['Kahnbein'] = { x: q.x - 20, y: q.y - 46 }; };
  if (z === 'schall' && S.schall.u.welle.value > 300) { o['Kopf'] = S.aufs(S.schall.ort(-37, 54)); o['Wirbelsäule'] = S.aufs(S.schall.ort(26, 112)); o['Fruchtwasser'] = S.aufs(S.schall.ort(20, 56)); }
  if (z === 'seite' && h.bild > .9) o['Daumen'] = S.aufs(S.film.position.clone().setX(1.1).setZ(-4.6));
  return o;
}
function zeichne() { S?.male(); if (!S || offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) S.spar = true; } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
(async () => {
  let D; try { D = await lade(new URL('hand.bin', import.meta.url).href); } catch (e) { console.error(e); $('los').textContent = 'Die Hand ließ sich nicht laden. Lade die Seite neu.'; return; }
  try { S = new Szene($('gl'), D); } catch (e) { console.error(e); $('ohne3d').hidden = false; return; }
  start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false;
})();
