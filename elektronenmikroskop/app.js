// Ablauf: mit Licht versuchen, die Welle verstehen, Elektronen beschleunigen, Luft abpumpen, Magnetlinse scharf stellen, durchstrahlen, abrastern. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import * as T from '../saturn-v/lib/three.module.min.js';
import { auftritt, wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import * as R from './rechnung.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { HELD, WEIT } from './bild.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, log, log10, floor, sqrt, pow, sin } = Math, NB = '\u00a0', ton = new Ton(), klemm = (x, a = 0, b = 1) => min(b, max(a, x)), komma = (x, n) => x.toFixed(n).replace('.', ','), tausend = n => round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.'), V = (x, y, z) => new T.Vector3(x, y, z);
const nm = x => x >= 1000 ? komma(x / 1000, 1) + NB + 'µm' : tausend(x) + NB + 'nm', GRUEN = '<span style="color:#7ff07f">grüne</span>';
// Was Szene und Bild zeigen. v: Regler 0 bis 1, p: Abschnitt innerhalb eines Schritts, t: Zeit darin
const Z = { v: 0, p: 0, t: 0, offen: 0, strahl: 0, volt: 1, art: 'voll', leer: 0, K: .2, regen: false, raster: false, sx: 0, sy: 0, gr: 1, dosis: 999, zeile: 1, kipp: 30, rund: 0 };
const KA = { c: [0, 0], mass: 8, blur: 0, dreh: 0 };                            // Kamera im Bild: Mitte in nm, nm je Bildpunkt
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, S, st = 0, uhr = 0, plan = [], bereit = true, seit = 0, geschafft = false, satzJetzt = '', modus = 1, blende = 0, blendeZu = 0, teil = 0;
const LICHTORT = [-162, -366], SCAN = 17, DAUER = 17;
const zoomLicht = v => 2900 * pow(300 / 2900, v), zoomTem = v => 2900 * pow(300 / 2900, v);      // Bildbreite in nm
const lam = v => R.LICHT * pow(8 / R.LICHT, v), volt = v => 1 + 199 * v, K = v => .25 + 1.45 * v, druck = v => 1000 * pow(10, -8 * v);
const vScharf = () => (R.scharfK() - .25) / 1.45;
const meter = m => m < .01 ? komma(m * 1000, 1) + NB + 'mm' : m < 1 ? round(m * 100) + NB + 'cm' : m < 1000 ? round(m) + NB + 'm' : tausend(m / 1000) + NB + 'km';

// ---------- Die Schritte ----------
// bau: 3D-Gruppe oder leer. sicht: Kamera. bild: Art des Bildes (0 Licht, 1 durchstrahlt, 2 abgerastert, 3 Welle). halb: Bild steht neben dem 3D-Modell. ab: letzter Abschnitt
const SCHRITTE = [
  { bau: 'geraet', sicht: 'vorn', ein() { geraet({ offen: 0 }); }, text: () => 'Ein Elektronenmikroskop. Es beleuchtet nicht mit Licht, sondern mit Elektronen.', knopf: () => 'Erst mit Licht versuchen', wer: 'Das erste: Max Knoll und Ernst Ruska, Berlin, 1931' },
  { bild: 0, regler: ['Vergrößern', () => 'Bild ' + nm(round((KA.breit || 2900) / 10) * 10) + ' breit', 'näher heran'], ein() { }, ziel: v => v > .93,
    text: () => geschafft ? 'Größer, aber nicht schärfer. Die Viren sitzen genau hier, und man sieht sie nicht.' : Z.v < .04 ? 'Ein Bakterium im Lichtmikroskop. Gerade greifen es viele Viren an. Findest du sie?' : 'Der dunkle Fleck ist das Bakterium. Wo sind die Viren? Noch näher!', knopf: () => geschafft && 'Warum sieht man sie nicht?', wer: 'Grenze des Lichts: Ernst Abbe, Jena, 1873' },
  { bild: 3, regler: ['Wellenlänge', () => tausend(lam(Z.v)) + NB + 'nm', 'kürzer'], ein() { }, ziel: v => v > .97,
    text: () => geschafft ? 'Kurze Wellen werfen einen klaren Schatten. Nur: Durch Glaslinsen kommt so kurzes Licht nicht hindurch.' : Z.v < .04 ? `Licht ist eine Welle. Dieses ${GRUEN} Licht ist sechsmal so lang wie das Virus: Dahinter schließt es sich wieder.` : lam(Z.v) > 380 ? 'Noch immer läuft die Welle fast ungestört weiter. Mach sie kürzer!' : lam(Z.v) > 60 ? 'Das ist schon ultraviolettes Licht. Hinter dem Virus wird es langsam dunkler.' : 'Jetzt fehlt hinter dem Virus Licht: Es entsteht ein Schatten.', knopf: () => geschafft && 'Gibt es noch kürzere Wellen?' },
  { bau: 'geraet', sicht: 'kanone', regler: ['Spannung', () => tausend(volt(Z.v) * 1000) + NB + 'Volt', 'mehr'], ein() { geraet({ offen: 1, strahl: 1, art: 'welle', volt: volt(Z.v) }); }, ziel: v => v > .985,
    werte: () => [['Tempo', round(R.tempo(volt(Z.v) * 1000) * 100) + NB + '% vom Licht'], ['Wellenlänge', komma(R.welle(volt(Z.v) * 1000), 4) + NB + 'nm']],
    text: () => geschafft ? 'So ist ihre Welle rund <span class="nb">200.000-mal</span> kürzer als die von grünem Licht. Dafür ist ein Virus riesig!' : Z.v < .04 ? 'Auch Elektronen sind Wellen. Oben löst sie eine feine Spitze ab. Gib ihnen Tempo!' : 'Die Spannung zieht sie nach unten. Je schneller sie werden, desto enger wird ihre Welle.', knopf: () => geschafft && 'Weiter nach unten', wer: 'Teilchen sind Wellen: Louis de Broglie, 1924' },
  { bau: 'geraet', sicht: 'rohr', regler: ['Flug bis zum Stoß', () => meter(R.freiweg(druck(Z.v))), 'Luft abpumpen'], ein() { geraet({ offen: 1, strahl: 1, art: 'luft', volt: 200, leer: Z.v }); }, ziel: v => v > .97,
    text: () => geschafft ? 'Fast leer: Jetzt fliegen die Elektronen ungestört durch das ganze Gerät.' : Z.v < .04 ? 'Angenommen, im Rohr wäre Luft: Die Elektronen stoßen dagegen und kommen nicht durch.' : 'Weniger Luft, weniger Stöße. Das Rohr ist rund zwei Meter lang. Pump weiter!', knopf: () => geschafft && 'Und wie wird ein Bild daraus?' },
  { bau: 'linse', sicht: 'linse', bild: 1, halb: true, regler: ['Strom in der Spule', () => geschafft && abs(Z.v - vScharf()) < .012 ? 'scharf' : Z.v < vScharf() ? 'zu schwach' : 'zu stark', 'mehr Strom'], ein() { }, ziel: v => abs(v - vScharf()) < .012, rast: vScharf,
    text: () => Z.p ? 'Mehrere solche Linsen hintereinander vergrößern das Bild immer weiter.' : geschafft ? 'Scharf! Das Magnetfeld drückt Elektronen immer quer zur Flugrichtung. So schrauben sie sich zu einem Punkt.' : Z.v < .04 ? 'Die Elektronen laufen auseinander, das Bild ist verwaschen. Eine Spule soll sie sammeln: Gib ihr Strom!' : Z.v < vScharf() ? 'Das Magnetfeld lenkt sie schon zur Mitte. Noch etwas mehr Strom!' : 'Zu viel: Sie treffen sich zu früh und laufen wieder auseinander.', knopf: () => geschafft && 'Und die anderen Spulen?', wer: 'Spule als Linse: Hans Busch, 1926' },
  { bau: 'geraet', sicht: 'offen', ein() { geraet({ offen: 1, strahl: 1, art: 'voll', volt: 200 }); }, text: () => 'Mehrere Spulen hintereinander: Die oberen bündeln den Strahl, die unteren vergrößern das Bild Stufe um Stufe.', knopf: () => 'Zur Probe', wer: 'Zwei Linsen hintereinander: Knoll und Ruska, 1931' },
  { bau: 'durch', sicht: 'durch', bild: 1, halb: true, ab: 1, dauer: DAUER, lauf: 'Aufnahme', ein(neu) { S.durchStart(); Z.regen = Z.p > 0; },
    text: () => !Z.p ? 'Ein Virus auf einem hauchdünnen Film. Die violetten Körnchen sind ein Schwermetall, das sich um das Virus legt.' : Z.t < 8.5 ? 'Am Metall prallen Elektronen zur Seite (orange) und bleiben an der Blende hängen.' : Z.t < DAUER ? 'Durch das Virus fliegen sie hindurch. Jeder Treffer unten wird ein heller Punkt im Bild.' : 'Dunkel ist, wo Elektronen fehlen. So entsteht das Bild: als Schatten aus Elektronen.', knopf: () => !Z.p ? 'Elektronen losschicken' : Z.t >= DAUER && 'Das Bild groß ansehen', wer: 'Erste Virenbilder: Helmut Ruska, Berlin, ab 1938' },
  { bild: 1, regler: ['Vergrößern', () => 'Bild ' + nm(round((KA.breit || 2900) / 10) * 10) + ' breit', 'näher heran'], ein() { }, ziel: v => v > .93,
    text: () => geschafft ? 'Da ist es! Im Kopf steckt das Erbgut. Durch den Schwanz spritzt das Virus es ins Bakterium.' : Z.v < .04 ? 'Dieselben Viren, jetzt mit Elektronen. Sie sitzen auf dem Bakterium und schwimmen daneben. Geh näher heran!' : 'Immer neue Einzelheiten. Mit Licht kam hier nichts mehr dazu.', knopf: () => geschafft && 'Warum ist das Bakterium schwarz?' },
  { bau: 'rem', sicht: 'rem', bild: 2, halb: true, ab: 1, dauer: SCAN, lauf: 'Zeile für Zeile', ein() { Z.raster = Z.p > 0; },
    text: () => !Z.p ? 'Das Bakterium ist zu dick, kein Elektron kommt gerade hindurch. Darum tasten wir jetzt seine Oberfläche ab.' : Z.t < 8.5 ? 'Ein feiner Strahl fährt Zeile für Zeile darüber. Wo er trifft, schlägt er Elektronen heraus.' : Z.t < SCAN ? 'Der Detektor rechts fängt sie auf. Viele ergeben einen hellen Bildpunkt, wenige einen dunklen.' : 'An Kanten und steilen Flächen kommen mehr Elektronen heraus. Darum leuchten sie.', knopf: () => !Z.p ? 'Abtasten' : Z.t >= SCAN && 'Das Bild groß ansehen', wer: 'Abtasten: Manfred von Ardenne, Berlin, 1937' },
  { bild: 2, regler: ['Probe kippen', () => round(Z.kipp) + '°', 'kippen'], ein() { }, ziel: v => v > .75, text: () => geschafft ? 'Jetzt siehst du, wie die Viren mit ihren Beinen auf dem Bakterium stehen.' : 'Zwei Bakterien voller Viren. Kippe die Probe und sieh sie von der Seite an!', knopf: () => geschafft && 'Zum Schluss', wer: 'Erste Serie: Gruppe um Charles Oatley, 1965' },
  { freiTeil: true, bild: 1, regler: ['', () => '', ''], ein() { }, text: () => ['Licht: Das Bakterium ist verschwommen, die Viren fehlen. Schieben und vergrößern!', 'Durchstrahlen: das Innere dünner Dinge. Schieb das Bild mit dem Finger umher!', 'Abrastern: die Oberfläche. Dreh die Probe mit dem Finger!'][modus], knopf: () => 'Zum Abschluss' },
];
const FREI = SCHRITTE.length - 1, LETZT = FREI - 1, s = () => SCHRITTE[st];
// Vorgabe jedes Reglers beim Eintritt und im fertigen Zustand
const ENDE = { 1: 1, 2: 1, 3: 1, 4: 1, 5: vScharf, 8: 1, 10: 1 };
function geraet(o) { Object.assign(Z, { offen: 1, strahl: 0, art: 'voll', volt: 200, leer: 1 }, o); }

// ---------- Anzeige ----------
function satz(t) { if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; } }
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
let stand = '';
function zeige() {
  const q = s(), k = bereit && q.knopf(); document.body.classList.toggle('idle', st === 0); document.body.classList.toggle('ruhig', !!q.regler || !!q.lauf); $('zurueck').hidden = st === 0; $('eins').hidden = false; $('eins').style.visibility = k ? 'visible' : 'hidden'; if (k) setze('eins', k);
  satz(q.text()); wer(q.wer || ''); $('regler').hidden = !q.regler; $('art').hidden = !q.freiTeil; $('werte').hidden = !q.werte; $('lauf').hidden = !q.lauf || !Z.p; werte(); weit($('unten'), q.freiTeil ? null : (st + (q.ab ? Z.p * .5 : 0)) / LETZT); for (const b of $('art').children) b.setAttribute('aria-pressed', +b.dataset.a === modus); platz();
}
function werte() {
  const q = s(); if (q.regler) { const r = q.freiTeil ? (modus === 2 ? SCHRITTE[10] : SCHRITTE[8]).regler : q.regler; setze('rl', r[0]); setze('wert', r[1]()); }
  if (q.werte) q.werte().forEach(([n, w], i) => { setze('n' + (i + 1), n); setze('w' + (i + 1), w); }); if (q.lauf) { const a = klemm(Z.t / q.dauer); setze2($('lauf').children[0], q.lauf); setze2($('lauf').children[1], round(a * 100) + NB + '%'); $('lauf').querySelector('i').style.width = a * 100 + '%'; }
}
const setze2 = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? (s().bild !== undefined && !s().halb ? 104 : 66) : 0, o = st === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 60; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 8;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); S && (S.remAlt = ''); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function ruf(wort) { $('schieb').hidden = !wort; $('rw').classList.toggle('ruft', !!wort); if (wort) $('schieb').firstChild.textContent = wort; }

// ---------- von Schritt zu Schritt ----------
function richte(n, zurueck) {                                                   // stellt einen Schritt vollständig her, rückwärts seinen Endzustand
  st = n; const q = s(); Z.p = zurueck ? q.ab || 0 : 0; Z.t = zurueck ? 99 : 0; Z.regen = Z.raster = false; geschafft = zurueck && !!q.ziel; const e = ENDE[n]; Z.v = geschafft ? (typeof e === 'function' ? e() : e) : 0; if (q.freiTeil) Z.v = .0; $('rw').value = Z.v; ruf(q.regler && !geschafft && !q.freiTeil ? q.regler[2] : ''); q.ein(); if (Z.p) Z.regen = Z.raster = false; reglerWirkt(); if (q.bau) { S.zeig(q.bau); } KA.sofort = true; S.dreh.a = S.dreh.b = 0; teil = 0;
}
function geh(n, zurueck) {
  if (!bereit) return; bereit = false; const a = s(), b = SCHRITTE[n]; seit = performance.now(); ton.ping(zurueck ? 480 : 260, .9, .05, 'sine', zurueck ? .5 : 2);
  if (a.bau && a.bau === b.bau && !a.bild && !b.bild) { richte(n, zurueck); S.fahr(b.sicht, 1.6); zeige(); spaeter(1.4, () => { bereit = true; zeige(); }); return; }
  blendeZu = 1; spaeter(.34, () => { richte(n, zurueck); if (b.bau) S.fahr(b.sicht, 0); zeige(); platz(); Object.assign(F, frei); blendeZu = 0; }); spaeter(.7, () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); });
}
function los() {
  const q = s(); if (!bereit || !q.knopf()) return; ton.start(); if (q.freiTeil) return abschluss(); if (q.ab && Z.p < q.ab) { Z.p++; Z.t = 0; Z.regen = st === 7; Z.raster = st === 9; seit = performance.now(); return zeige(); }
  if (st >= LETZT) return abschluss(); geh(st + 1);
}
function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); if (!st || !bereit) return; const q = s(); if (q.freiTeil) return abschluss(); if (q.ab && Z.p) { Z.p = 0; Z.t = 0; Z.regen = Z.raster = false; if (st === 7) S.durchStart(); return zeige(); } geh(st - 1, true); }
function reglerWirkt() { const v = Z.v; if (st === 3) Z.volt = volt(v); if (st === 4) Z.leer = v; if (st === 5) Z.K = K(v); if (st === 10 || (st === FREI && modus === 2)) Z.kipp = 30 + 36 * v; }
function schiebe() {
  const q = s(); ton.start(); ruf(''); let v = +$('rw').value; if (q.rast) { const z = q.rast(); if (abs(v - z) < .03) v = z; } Z.v = v; reglerWirkt();
  if (q.ziel && !geschafft && bereit && q.ziel(v)) { geschafft = true; ton.gut(); zeige(); auftritt($('eins')); } else { satz(q.text()); werte(); }
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
const SCHLUSS = { frage: 'Wie zeigt man ein Virus, das für jedes Lichtmikroskop zu klein ist?', antwort: 'Mit Elektronen. Ihre Welle ist viel kürzer.', punkte: [['<path d="M3 15q5.250-14 10.500 0t10.500 0 10.500 0 10.500 0"/><path d="M4 36q2-9 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0" stroke="#ffc52e"/>', 'Licht läuft um so kleine Dinge einfach herum.'], ['<path d="M10 14h8v20h-8zM30 14h8v20h-8z" stroke="#ff9d4a"/><path d="M20 4q8 14 4 20t-1 20M28 4q-8 14-4 20t1 20"/>', 'Magnetspulen bündeln die Elektronen wie Linsen.'], ['<path d="M24 4v40M17 37l7 7 7-7"/><path d="M5 20h38" stroke="#ffc52e"/>', 'Durchstrahlen zeigt Dünnes, Abtasten die Oberfläche.']], mehr: [['frei', 'Frei erkunden'], ['namen', 'Wer hat es erfunden?'], ['belegt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(st === FREI ? () => geh(LETZT, true) : null), fertig: heim, frei: () => raus(() => { modus = 1; if (st === FREI) return zeige(); geh(FREI); }), namen, belegt }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
function namen() { tafel('Wer hat es erfunden?', liste([['1873', 'Ernst Abbe', 'zeigt in Jena, dass die Wellenlänge des Lichts jedem Mikroskop eine Grenze setzt.'], ['1924', 'Louis de Broglie', 'vermutet, dass auch Teilchen Wellen sind. 1927 weisen Clinton Davisson und Lester Germer und unabhängig davon George Paget Thomson es für Elektronen nach.'], ['1926', 'Hans Busch', 'berechnet, dass eine Magnetspule Elektronen sammelt wie eine Linse das Licht.'], ['1931', 'Max Knoll und Ernst Ruska', 'bauen in Berlin das erste Elektronenmikroskop mit zwei Magnetlinsen. Im selben Jahr meldet Siemens ein Patent von Reinhold Rüdenberg an, mit elektrisch geladenen Linsen statt Magneten.'], ['1933', 'Ernst Ruska', 'übertrifft das Lichtmikroskop. Den Nobelpreis bekommt er erst 1986.'], ['1937', 'Manfred von Ardenne', 'baut in Berlin ein Mikroskop, das die Probe mit einem feinen Strahl abtastet. Knoll hatte 1935 Oberflächen ähnlich abgebildet.'], ['ab 1938', 'Helmut Ruska', 'Arzt und Bruder von Ernst Ruska, macht mit dem neuen Gerät Viren sichtbar.'], ['1965', 'Charles Oatley', 'und seine Gruppe in Cambridge bringen das Rastermikroskop zur Serienreife.'], ['1998', 'Haider, Rose und Urban', 'gleichen die Fehler der Magnetlinsen aus. Danach werden einzelne Atome viel schärfer sichtbar.']])); }
function belegt() { tafel('Was ist belegt?', `<ul><li><b>Alle Bilder sind selbst gezeichnet und gerechnet</b>, keine echten Aufnahmen. Vorbild ist das Virus T4, das Darmbakterien befällt: Kopf rund 120 mal 86 Nanometer. 1 Nanometer ist ein Millionstel Millimeter.</li><li>Lichtmikroskop: Zwei Punkte verschwimmen unter rund 200 Nanometern Abstand (grünes Licht, sehr gutes Objektiv). Spezielle Verfahren mit leuchtenden Farbstoffen kommen heute darunter.</li><li>Welle am Virus: gerechnet für ein weiches Hindernis von der Größe des Kopfes. Ob etwas einen Schatten wirft, ist ein Bild für die Grenze, nicht die ganze Rechnung von Abbe.</li><li>Elektronen: Tempo und Wellenlänge sind berechnet, mit Relativitätstheorie. Die gezeichneten Streifen sind viel zu lang, echte könnte man nicht sehen.</li><li>Trotz 0,0025 Nanometern Wellenlänge sieht man nicht beliebig Kleines: Magnetlinsen haben Fehler. Die besten Geräte erreichen rund 0,05 Nanometer, das reicht für einzelne Atome.</li><li>Luft: 0,3 Millimeter bis zum ersten Stoß ist unsere Schätzung für schnelle Elektronen. Mit Luft im Rohr gäbe es außerdem Funken, man würde das Gerät so nie einschalten.</li><li>Magnetlinse: Die Bahnen sind für ein vereinfachtes Feld gerechnet. Dabei dreht sich auch das Bild, wie in echten Geräten. Abstände und Dicke des Strahls sind nicht maßstäblich.</li><li>Kontrast: Hier färbt Schwermetall die Umgebung (Negativfärbung). Ohne Färbung sieht man Viren, wenn man sie blitzschnell einfriert.</li><li>Abtasten: In Wirklichkeit dauert ein Bild Sekunden bis Minuten und hat viel mehr Zeilen. Die Helligkeit folgt der Neigung der Fläche. Damit keine Ladung zurückbleibt, ist die Probe mit einer hauchdünnen Metallschicht überzogen.</li><li>Das Gerät ist ein eigener Entwurf nach heutiger Bauart. Durchstrahlen und Abtasten machen meist zwei verschiedene Geräte.</li></ul>`); }

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; blende += Math.sign(blendeZu - blende) * min(abs(blendeZu - blende), dt * 3.4); $('schwarz').style.opacity = blende;
  const q = s(); if (q.lauf && Z.p && bereit) { const vor = Z.t < q.dauer; Z.t += dt; if (vor && Z.t >= q.dauer) { ton.gut(); Z.regen = st === 7; Z.raster = false; zeige(); auftritt($('eins')); } satz(q.text()); werte(); }
  if (st === 7) Z.dosis = !Z.p ? 0 : Z.t >= 90 ? 260 : .012 * pow(260 / .012, klemm(Z.t / DAUER) ** .8);
  if (st === 9) { const a = klemm(Z.t / SCAN), y = a * a * .55 + a * .45; Z.zeile = Z.p ? (Z.t >= SCAN ? 1 : y) : 0; Z.sy = y; Z.sx = (uhr * 1.1) % 1; Z.gr = 1; if (Z.raster && floor(uhr * 1.1) !== teil) { teil = floor(uhr * 1.1); ton.ping(1500, .03, .018, 'sine', .9); } }
  S.groesse(innerWidth, innerHeight); S.stell(Z, dt); kamera(dt);
}
function kamera(dt) {                                                           // Ausschnitt und Lage des Bildes
  const q = s(), sanft = KA.sofort ? 1 : 1 - exp(-dt * 9); KA.sofort = false; if (q.bild === undefined) { KA.r = null; return; } const art = q.freiTeil ? modus : q.bild, h = q.halb;
  let g; if (h) { const a = min(F.w * .47 - 8, F.h - 30, 620), x = F.x + F.w - a - 8; g = { x, y: F.y + (F.h - a) / 2, w: a, h: a }; } else { const w = F.w - 16, hh = F.h - 2; g = { x: F.x + 8, y: F.y, w, h: hh }; } KA.r = g; const gr = min(g.w, g.h * 1.08), u = S.bild.u; u.art.value = art; u.hell.value = 1; u.zeit.value = -uhr * 3.2; u.dosis.value = 999; u.zeile.value = 1; KA.ziel ||= {};
  let c = [0, 0], breite = 1500, blur = 0, dr = 0;
  const faehrt = v => klemm(v * 2.2);
  if (st === 1 || (q.freiTeil && modus === 0)) { breite = zoomLicht(Z.v); c = q.freiTeil ? KA.frei : LICHTORT.map(x => x * faehrt(Z.v)); } else if (st === 8 || (q.freiTeil && modus === 1)) { breite = zoomTem(Z.v); c = q.freiTeil ? KA.frei : HELD.map(x => x * faehrt(Z.v)); } else if (st === 3 - 1) breite = 520; else if (st === 5) { breite = 330; c = HELD; const f = R.fleck(Z.K); blur = abs(f) * 24; dr = (R.dreh(Z.K) - R.dreh(R.scharfK())) * .9; } else if (st === 7) { breite = 345; c = HELD; u.dosis.value = Z.dosis; if (!Z.p) u.hell.value = 1; } else if (art === 2) { breite = 2900; u.zeile.value = st === 9 ? Z.zeile : 1; }
  let mass = breite / (st === 2 ? g.w : gr); if (art < 2) { const gz = WEIT - 10, m = gz / max(g.w, g.h); mass = min(mass, m); const l = [0, 1].map(i => (gz - [g.w, g.h][i] * mass) / 2); c = [klemm(c[0], -l[0], l[0]), klemm(c[1], -l[1], l[1])]; if (q.freiTeil) KA.frei = c; } KA.breit = mass * g.w; if (q.regler) werte();
  KA.mass *= pow(mass / KA.mass, sanft); for (const i of [0, 1]) KA.c[i] += (c[i] - KA.c[i]) * sanft; KA.blur += (blur - KA.blur) * sanft; KA.dreh += (dr - KA.dreh) * sanft;
  if (art < 2 && !h) { const l = [0, 1].map(i => max(0, (WEIT - 4 - [g.w, g.h][i] * KA.mass) / 2)); for (const i of [0, 1]) KA.c[i] = klemm(KA.c[i], -l[i], l[i]); } u.mitte.value.set(...KA.c); u.mass.value = KA.mass; u.blur.value = KA.blur; u.dreh.value = KA.dreh; u.lam.value = lam(st === 2 ? Z.v : 0);
  if (art === 2) { KA.kipp = (KA.kipp ?? 30) + ((st === 9 ? 30 : Z.kipp) - (KA.kipp ?? 30)) * (st === 9 ? 1 : sanft); S.remW = 2900; const seite = max(g.w, g.h); S.remBild(KA.kipp, st === 9 ? 0 : Z.rund, 2900 * (h ? 1 : seite / g.w * min(1, g.w / 420 + .2))); u.rb.value = g.w / seite; }
  if (art !== 2 && S.jetzt === 'rem' && s().bau === 'rem') S.remBild(30, 0, 2900);
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n.replace(/#.*/, '') }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = o ? 'visible' : 'hidden'; l.style.visibility = o && !o.ohne ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 6, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)); let y = max(F.y + h, min(F.y + F.h - h, o.ty)); for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 8 && abs(q.y - y) < q.h + h) y = q.y + (y >= q.y ? 1 : -1) * (q.h + h + 1); da.push({ x, y, b, h }); const dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function orte() {
  const o = {}, d3 = (n, x, y, z, dx, dy) => { const p = S.auf3D(V(x, y, z)); o[n] = { ...p, tx: p.x + dx, ty: p.y + dy }; }, b = (n, x, y, dx, dy) => { const g = KA.r, cx = (x - KA.c[0]) / KA.mass, cy = (y - KA.c[1]) / KA.mass, X = g.x + g.w / 2 + cx, Y = g.y + g.h / 2 - cy; if (X > g.x + 4 && X < g.x + g.w - 4 && Y > g.y + 4 && Y < g.y + g.h - 4) o[n] = { x: X, y: Y, tx: X + dx, ty: Y + dy }; }, g = KA.r, w = F.w * .22;
  if (st === 0) { d3('Elektronenquelle', -.6, 4.4, .75, -w, 4); d3('Magnetlinsen', -.7, 1.75, .75, -w, 0); d3('Probe', 2.0, .72, .2, 50, 26); d3('Kamera', -.5, -2.9, .7, -w, 8); d3('Pumpe', .3, -4.2, .45, w, 34); }
  else if (st === 1 && Z.v < .3) b('Bakterium', -300, -900, 20, 0), o.Bakterium && (o.Bakterium.ohne = true); else if (st === 1 && geschafft) { b('genau hier sitzt ein Virus', ...LICHTORT, 0, -74); }
  else if (st === 2) { const X = g.x + g.w / 2, Y = g.y + g.h * .40; o.Virus = { x: X + 36 / KA.mass, y: Y, tx: X + 120, ty: Y - 30 }; o['Licht kommt von oben'] = { x: X, y: g.y + 16, tx: X, ty: g.y + 16, ohne: 1 }; o['Was dahinter ankommt'] = { x: X, y: g.y + g.h * .82, tx: X, ty: g.y + g.h * .84 - 16, ohne: 1 }; }
  else if (st === 3) { d3('Spitze', 0, 4.3, 0, -w, -14); d3('Beschleuniger', .7, 3.1, .35, w * .4, 34); d3('Elektron', S.ort.getX(4), S.ort.getY(4), 0, -w, 10); if (S.ort.getY(4) > 4 || S.ort.getY(4) < 1.9) delete o.Elektron; }
  else if (st === 4) { if (Z.v < .6) d3('Luft', .1, 1.2, 0, -w, 20); d3('Elektronen', 0, 3.2, 0, w, -26); }
  else if (st === 5) { d3('Spule', -1.3, .55, .5, -10, -F.h * .17); d3('ein Punkt der Probe', 0, 2.15, 0, 20, -22); d3('Bildschirm', -.9, -2.75, .6, 0, 30); if (g) o['Bild'] = { x: g.x + g.w / 2, y: g.y - 12, tx: g.x + g.w / 2, ty: g.y - 12, ohne: 1 }; }
  else if (st === 6) { d3('bündeln', -.6, 2.0, .6, -w * 1.1, -8); d3('Probe', 0, .72, .05, w * 1.3, -20); d3('vergrößern', -.6, -.6, .6, -w * 1.1, 10); d3('Kamera#2', .3, -2.74, .2, w * 1.1, 14); }
  else if (st === 7) { d3('Virus#2', -.1, 1.55, .1, -24, -54); d3('Blende', -1.1, -.93, .6, -14, 34); d3('Kamera#3', -.8, -2.9, .6, -10, 34); if (g) o['Bild'] = { x: g.x + g.w / 2, y: g.y - 12, tx: g.x + g.w / 2, ty: g.y - 12, ohne: 1 }; }
  else if (st === 8) { if (Z.v > .8) { const c = Math.cos(.3), q = sin(.3), L = (x, y) => [-500 + x * c - y * q, 560 + x * q + y * c]; b('Kopf', ...L(-20, 175), -70, -30); b('Schwanz', ...L(6, 55), 74, -14); b('Beine', -438, 594, 20, 62); } else if (Z.v < .2) { b('Bakterium#2', -300, -900, 0, 0); if (o['Bakterium#2']) o['Bakterium#2'].ohne = 1; } }
  else if (st === 9) { { const q = Z.raster ? S.nadel.position : { x: 0, y: 3.1, z: 0 }; d3(Z.raster ? 'feiner Strahl' : 'Ende der Magnetlinse', q.x, q.y, q.z, -w * .8, Z.raster ? -14 : 24); } d3('Detektor', 1.95, 2.75, .5, 0, -40); d3('Probe#2', -1.3, .5, 1, -6, 66); if (g) o['Bild'] = { x: g.x + g.w / 2, y: g.y - 12, tx: g.x + g.w / 2, ty: g.y - 12, ohne: 1 }; }
  return o;
}
function balken() {                                                             // Maßstab: runde Länge, höchstens ein Viertel des Bildes
  const g = KA.r, an = g && bereit && blende < .1 && $('karte').hidden && st !== 2 && st !== 5, e = $('balken'); e.hidden = !an; if (!an) return; const art = s().freiTeil ? modus : s().bild, m = art === 2 ? S.remBreite(g) / g.w : KA.mass, l = [1000, 500, 200, 100, 50, 20].find(x => x / m < g.w * .32) || 20; e.firstChild.style.width = l / m + 'px'; setze2(e.lastChild, nm(l).replace(',0', '')); e.style.transform = `translate(${g.x + g.w - 10}px,${g.y + g.h + (s().halb ? 34 : -10)}px) translate(-100%,-100%)`;
}
function male() { S.groesse(innerWidth, innerHeight); const q = s(), g = KA.r, f = q.halb && g ? { x: F.x, y: F.y, w: F.w - g.w - 10, h: F.h } : F; if (q.bau) S.setze(f); S.male(!!q.bau, g); schilder(bereit && $('karte').hidden && !S.fahrt && blende < .1 ? orte() : {}); balken(); }

// ---------- Bedienung ----------
$('rw').oninput = schiebe; $('eins').onclick = los; $('zurueck').onclick = zurueck; for (const b of $('art').children) b.onclick = () => { ton.start(); modus = +b.dataset.a; if (modus === 2) { Z.v = .5; $('rw').value = .5; } else if (Z.alt === 2) { Z.v = 0; $('rw').value = 0; } Z.alt = modus; reglerWirkt(); KA.sofort = true; zeige(); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
// Wer beim Warten weitertippt, überspringt nichts
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true); addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);
KA.frei = [0, 0];
{ const g = $('gl'), f = new Map(); let d0 = 0; g.addEventListener('pointerdown', e => { f.set(e.pointerId, [e.clientX, e.clientY]); g.setPointerCapture(e.pointerId); d0 = 0; });
  g.addEventListener('pointermove', e => { const a = f.get(e.pointerId); if (!a || !bereit) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; a[0] = e.clientX; a[1] = e.clientY; if (f.size === 2) { const [p, q] = [...f.values()], d = hypot(p[0] - q[0], p[1] - q[1]); if (d0 && s().regler && (st === 1 || st === 8 || (st === FREI && modus < 2))) { $('rw').value = Z.v + log(d / d0) / log(2900 / 300); schiebe(); } d0 = d; return; }
    if (st === FREI && modus < 2) { KA.frei = [KA.frei[0] - dx * KA.mass, KA.frei[1] + dy * KA.mass]; } else if (st === FREI || st === 10) Z.rund += dx * .006; else if (s().bau && !s().bild) { S.dreh.a = klemm(S.dreh.a - dx * .006, -1, 1); S.dreh.b = klemm(S.dreh.b + dy * .005, -.25, .9); } else if (s().bau) { S.dreh.a = klemm(S.dreh.a - dx * .006, -.9, .9); S.dreh.b = klemm(S.dreh.b + dy * .005, -.25, .9); } });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { f.delete(e.pointerId); d0 = 0; }); g.addEventListener('wheel', e => { if (!(st === 1 || st === 8 || (st === FREI && modus < 2))) return; e.preventDefault(); $('rw').value = Z.v - e.deltaY * .0012; schiebe(); }, { passive: false }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); await S.bild.lade({ tem: 'elektronenmikroskop/tem.webp', nah: 'elektronenmikroskop/nah.webp', licht: 'elektronenmikroskop/licht.webp' }); S.koernen(); S.remBild(30, 0, 2900); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
