// Ablauf: Lämpchen an, dann frei umbauen und Fehler machen, danach derselbe Fehler mit Schutz. Kein Text wechselt auf Zeit, nichts wird gespeichert.
import * as P from './physik.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, round, exp, random, sqrt } = Math, NB = '\u00a0', ton = new Ton(), za = (x, n = 0) => x.toFixed(n).replace('.', ','), volt = u => za(u, u % 1 ? 1 : 0) + NB + 'V', amp = i => i < .0995 ? za(i * 1000) + NB + 'mA' : za(i, i < .995 ? 2 : i > 9.95 ? 0 : 1) + NB + 'A';
let S, b = { ...P.START }, z = P.neu(random), v = null, art = 'start', offen = '', idee = '', satzBau = '', schutz = '', fall = null, tempo = 1, zeit = 0, wach = 2, plan = 0, mut = false, ort = 'alles';
const gefunden = new Set(), ZIEL = 4, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;

// ---------- Teile ----------
const TEILE = {
  quelle: ['Quelle', { batterie: ['Batterien', '4 Batterien, 6' + NB + 'V'], block: ['9-V-Block', '9-V-Block'], netz: ['Netzgerät', 'Netzgerät, 0 bis 30' + NB + 'V'] }], kabel: ['Kabel', { dick: ['dick', 'dickes Kabel'], duenn: ['dünn', 'dünnes Kabel'] }],
  schutz: ['Davor', { ohne: ['nichts', 'nichts'], sich: ['Sicherung', 'Sicherung'], alu: ['geflickt', 'Sicherung, mit Alufolie geflickt'], r220: ['220' + NB + 'Ω', 'Widerstand 220' + NB + 'Ω'], amp: ['misst A', 'Strommesser'] }],
  geraet: ['Gerät', { lampe: ['Lämpchen', 'Lämpchen'], led: ['LED', 'LED'], motor: ['Motor', 'Motor'], klemmt: ['Motor fest', 'Motor, blockiert'], elko: ['Elko', 'Kondensator (Elko)'], draht: ['Draht', 'dünner Draht'], r220: ['220' + NB + 'Ω', 'Widerstand 220' + NB + 'Ω'] }],
  daneben: ['Daneben', { nichts: ['nichts', 'nichts'], kabel: ['Kabel', 'Kabel'], amp: ['misst A', 'Strommesser'], volt: ['misst V', 'Spannungsmesser'] }] };
const WO = { lampe: 'geraet', led: 'geraet', elko: 'geraet', motor: 'geraet', draht: 'geraet', widerstand: 'geraet', kabel: 'kabel', batterie: 'quelle', messgeraet: 'mess', sicherung: 'schutz' }, SCHAEDEN = ['lampe', 'led', 'elko', 'batterie', 'draht', 'widerstand', 'messgeraet', 'motor', 'kabel'];
// Ideen: wie man jeden Schaden herbeiführt
const IDEEN = {
  lampe: [{ quelle: 'netz', volt: 6 }, 'Jetzt liefert ein Netzgerät den Strom. Schalte ein und dreh die Spannung hoch!'], led: [{ geraet: 'led' }, 'Eine LED direkt an den Batterien, ohne Widerstand davor. Geht das gut?'],
  elko: [{ quelle: 'block', geraet: 'elko', dreh: true }, 'Dieser Kondensator hat Plus und Minus. Hier ist er falsch herum angeschlossen.'], batterie: [{ daneben: 'kabel' }, 'Das gelbe Kabel führt am Lämpchen vorbei. Der Strom kann abkürzen: Kurzschluss!'],
  draht: [{ quelle: 'netz', volt: 2, geraet: 'draht' }, 'Ein Draht, nur 0,2' + NB + 'mm dick. Schalte ein und dreh die Spannung hoch!'], widerstand: [{ quelle: 'netz', volt: 30, geraet: 'r220' }, 'Der kleine Widerstand bekommt 30' + NB + 'V. Er verträgt nur ein Viertel Watt.'],
  messgeraet: [{ daneben: 'amp' }, 'Der Strommesser hängt neben dem Lämpchen statt davor. Ein häufiger Fehler!'], motor: [{ quelle: 'netz', volt: 12, geraet: 'klemmt' }, 'Ein Stift hält den Propeller fest. Was macht der Motor, wenn er nicht kann?'], kabel: [{ quelle: 'netz', volt: 12, kabel: 'duenn', daneben: 'kabel' }, 'Ein dünnes Kabel, ein Kurzschluss und ein starkes Netzgerät.'] };
// Derselbe Fehler mit Schutz: [Änderung, Satz davor, Stelle]
const SCHUTZ = {
  lampe: [{ quelle: 'netz', volt: 6, grenze: 10 }, 'Auf dem Lämpchen steht: 6' + NB + 'V. Jetzt ist genau das eingestellt.', 'quelle'], led: [{ schutz: 'r220', dreh: false }, 'Jetzt sitzt ein Widerstand vor der LED. Er bremst den Strom.', 'schutz'], elko: [{ dreh: false, volt: 12 }, 'Jetzt liegt Plus an Plus. Der helle Streifen zeigt zum Minus.', 'geraet'],
  batterie: [{ schutz: 'sich' }, 'Derselbe Kurzschluss, aber jetzt mit Sicherung davor.', 'schutz'], draht: [{ schutz: 'sich' }, 'Gleiche Spannung, gleicher Draht, aber jetzt mit Sicherung davor.', 'schutz'], widerstand: [{ volt: 6, quelle: 'netz' }, 'Mit 6' + NB + 'V muss er nur 0,16' + NB + 'Watt loswerden.', 'quelle'],
  messgeraet: [{ daneben: 'nichts', schutz: 'amp' }, 'Jetzt liegt der Strommesser im Kreis, vor dem Lämpchen.', 'mess'], motor: [{ schutz: 'sich' }, 'Der Propeller steckt wieder fest, aber jetzt sitzt eine Sicherung davor.', 'schutz'], kabel: [{ grenze: .5, quelle: 'netz' }, 'Jetzt lässt das Netzgerät höchstens 0,5' + NB + 'A durch.', 'quelle'] };
const LAUFT = { lampe: 'Viel zu hell! Der Glühdraht wird heißer und heißer.', led: 'Sie leuchtet viel zu hell.', elko: 'Innen entsteht Gas. Achte auf den Deckel!', batterie: 'Fast der ganze Strom nimmt die Abkürzung. Die Batterien werden heiß.', draht: 'Der Draht glüht auf.', widerstand: 'Er wird immer heißer. Erst bräunt der Lack.', kabel: 'Das dünne Kabel wird heiß, seine Hülle wird weich.', motor: 'Er kann sich nicht drehen, aber der Strom fließt weiter.', messgeraet: 'Viel zu viel Strom im Messgerät!', sicherung: 'Zu viel Strom! Die Sicherung wird heiß.' };

// ---------- Sätze zum Ergebnis, mit den Werten aus der Rechnung ----------
function bericht() {
  const e = fall, U = b.quelle === 'netz' ? volt(b.volt) : volt(P.QUELLE[b.quelle].u), flick = b.schutz === 'alu' && e.i > .9 ? ' Die geflickte Sicherung hat nicht abgeschaltet.' : '', viele = b.quelle === 'batterie';
  switch (e.art) {
    case 'lampe': return (z.tod > 3650 ? `Bei ${U} wurde der Glühdraht rund 3400${NB}°C heiß und schmolz. Gebaut ist er für 6${NB}V.` : `Bei ${U} glüht der Draht viel zu heiß. Er verdampft nach und nach, bis er reißt.`) + flick;
    case 'led': return `Durch die LED flossen ${e.ig < .995 ? za(round(e.ig * 100) * 10) + NB + 'mA' : za(e.ig, 1) + NB + 'A'}. Sie verträgt nur 20${NB}mA. Ihr Kristall ist verschmort.` + (b.schutz === 'sich' ? ' Die Sicherung war dafür zu träge.' : flick);
    case 'elko': return (b.dreh ? `Falsch herum zerstört der Strom sein Inneres. Das Gas hat ${e.t < 6 ? 'seine Hülle weggeschossen' : 'den Deckel gesprengt'}.` : `Er verträgt 16${NB}V und bekam ${U}. Innen entstand Gas, bis er platzte.`) + flick;
    case 'batterie': return `${b.daneben === 'kabel' ? 'Das Kabel bremst den Strom fast gar nicht' : 'So viel Strom ist zu viel'}: bis zu ${amp(spitze)}! ${viele ? 'Die Batterien werden' : 'Der Block wird'} über 80${NB}°C heiß und ${viele ? 'laufen' : 'läuft'} aus.` + flick;
    case 'draht': return `${amp(e.ig)} sind zu viel für den dünnen Draht. Bei 1280${NB}°C ist er geschmolzen.` + flick;
    case 'widerstand': return `Er sollte ${za(e.ir * e.ir * 220, 1)}${NB}Watt Wärme loswerden, schafft aber nur ein Viertel Watt. Jetzt ist er verkohlt.`;
    case 'kabel': return `${amp(e.i)} sind zu viel für das dünne Kabel. Die Hülle ist geschmolzen. So entstehen Kabelbrände.` + flick;
    case 'messgeraet': return b.daneben === 'amp' ? `Ein Strommesser bremst kaum. Neben dem Gerät ist er ein Kurzschluss: ${amp(z.mi)}. Seine eigene Sicherung ist durch.` : `${amp(z.mi)} sind zu viel. Dieser Strommesser misst nur bis 0,5${NB}A. Seine eigene Sicherung ist durch.`;
    case 'motor': return (b.geraet === 'klemmt' ? `Ein Motor, der feststeckt, braucht viel mehr Strom: ${amp(e.ig)}. Seine Spule ist verschmort.` : `Bei ${U} dreht er viel zu schnell und braucht ${amp(e.ig)}. Seine Spule ist verschmort.`) + flick;
    case 'sicherung': { const t = e.t; return `Die Sicherung hat nach ${t < .0995 ? za(max(1, t * 1000)) + NB + 'Tausendstelsekunden' : za(t, 1) + NB + 'Sekunden'} abgeschaltet. ${b.geraet === 'led' && z.tot ? 'Für die LED war das zu spät.' : 'Alles andere ist heil.'}`; }
  } return '';
}
function haelt() {
  const q = v.z, g = b.geraet, netz = b.quelle === 'netz', wer = { lampe: 'Dem Lämpchen', led: 'Der LED', motor: 'Dem Motor', klemmt: 'Dem Motor', draht: 'Dem Draht', r220: 'Dem zweiten Widerstand', elko: 'Dem Kondensator' }[g], hoch = netz && b.volt < 29 && b.grenze > 1 && !schutz;
  if (q.begrenzt) return `Das Netzgerät lässt nicht mehr als ${amp(b.grenze)} durch. So wird nichts gefährlich heiß.`;
  if (netz && !b.volt) return 'Bei 0' + NB + 'V fließt kein Strom. Dreh hoch!';
  if (b.daneben === 'volt') return `Neben dem Gerät ist der Spannungsmesser richtig. Er lässt fast keinen Strom durch und zeigt ${za(abs(q.ud), 1)}${NB}V.`;
  if (b.schutz === 'amp' && q.i > .001) return `Im Kreis ist der Strommesser richtig. Durch alle Teile fließt derselbe Strom: ${amp(q.i)}.`;
  if (g === 'led' && b.dreh) return 'Falsch herum lässt eine LED keinen Strom durch. Sie bleibt dunkel.';
  if (g === 'elko') return b.schutz === 'r220' && b.dreh ? 'Der Widerstand lässt so wenig Strom durch, dass es lange gut geht. Richtig ist es trotzdem nicht.' : b.dreh ? `Bei ${volt(netz ? b.volt : P.QUELLE[b.quelle].u)} geht es noch gut.` + (hoch ? ' Dreh höher!' : '') : 'Richtig herum lädt er sich auf, dann fließt kein Strom mehr. Nichts passiert.' + (hoch ? ' Und mit mehr Spannung?' : '');
  if (g === 'led') return q.ig > .03 ? `Es fließen ${amp(q.ig)}, erlaubt sind 20${NB}mA. Noch hält die LED, aber sie altert schnell.` + (hoch ? ' Dreh höher!' : '') : q.ig < .0005 ? 'So wenig Spannung reicht der LED nicht.' + (hoch ? ' Dreh höher!' : '') : `Es fließen ${amp(q.ig)}. Die LED leuchtet und bleibt heil.` + (hoch ? ' Dreh höher!' : '');
  if (b.schutz === 'r220' && g === 'r220' && q.i < .035) return `Zwei Widerstände hintereinander lassen nur ${amp(q.i)} durch. Beide bleiben heil.`; if (b.schutz === 'r220' && g === 'draht') return `Der Widerstand lässt nur ${amp(q.i)} durch. Der Draht bleibt fast kalt.`; if (b.schutz === 'r220' && !(netz && b.volt > 20 && g === 'r220')) return `Der Widerstand lässt nur ${amp(q.i)} durch. ${wer} reicht das nicht.`;
  if (g === 'lampe') { const h = P.LAMPE.leben / 3600 * q.leben * (P.LAMPE.tn / q.lt) ** 33.8; return q.ig < .17 ? 'Nur ein schwaches Glimmen.' + (hoch ? ' Dreh höher!' : '') : q.ig < .27 ? 'Das Lämpchen leuchtet nur schwach.' + (hoch ? ' Dreh höher!' : '') : h > 90 ? `Es fließen ${amp(q.ig)}. Das Lämpchen leuchtet, wie es soll.` + (hoch ? ' Dreh höher!' : '') : `Schön hell, aber zu heiß: So hält es nur noch etwa ${h > 1.5 ? za(h) + ' Stunden' : za(max(1, h * 60)) + ' Minuten'} statt 200 Stunden.` + (hoch ? ' Dreh höher!' : ''); }
  if (g === 'motor') return q.om < 5 && q.om > -5 ? 'Der Motor läuft noch nicht an.' + (hoch ? ' Dreh höher!' : '') : `Der Motor dreht sich ${b.dreh ? 'andersherum, denn Plus und Minus sind vertauscht' : 'und braucht dafür ' + amp(q.ig)}.` + (hoch ? ' Dreh höher!' : '');
  if (g === 'klemmt') return `Er steckt fest. Es fließen ${amp(q.ig)}, und seine Spule wird ${za(round(q.tm / 10 - 27.3) * 10)}${NB}°C heiß. Das hält sie gerade noch aus.`.replace('Das hält sie gerade noch aus.', q.tm > 400 ? 'Das hält sie gerade noch aus.' : 'Das hält sie aus.') + (hoch ? ' Dreh höher!' : '');
  if (g === 'draht') { const t = max(...q.dw) - 273; return (t > 560 ? `Der Draht glüht mit rund ${za(round(t / 10) * 10)}${NB}°C. Noch hält er.` : `Der Draht wird ${za(round(t / 10) * 10)}${NB}°C heiß. Zum Glühen reicht es noch nicht.`) + (hoch ? ' Dreh höher!' : ''); }
  if (g === 'r220') { const p = q.ig * q.ig * 220; return p <= .255 ? `Er muss ${za(p, 2)}${NB}Watt loswerden. Das schafft er leicht.` + (hoch ? ' Dreh höher!' : '') : `Er muss ${za(p, 1)}${NB}Watt loswerden, erlaubt ist ein Viertel Watt. Noch hält er.` + (hoch ? ' Dreh höher!' : ''); }
  return 'Das hält.';
}

// ---------- Was steht wann da ----------
const genug = () => gefunden.size >= ZIEL && !fertig; let fertig = false;
function inhalt() {                                                             // [Satz, gelb, blau]
  if (art === 'start') return ['Vier Batterien, ein Schalter, ein Lämpchen. Schließ den Stromkreis!', 'Schalter schließen'];
  if (art === 'licht') return [`Strom fließt im Kreis, ${amp(v.z.i)}. Dafür ist das Lämpchen gebaut. Und jetzt mach etwas falsch!`, 'Etwas falsch machen'];
  if (art === 'bau') return [satzBau || 'Tippe auf ein Teil und tausche es. Dann schalte ein!', 'Einschalten', 'Andere Idee'];
  if (art === 'lauf') return [v.art === 'motor' && b.geraet === 'motor' ? 'Viel zu schnell! Seine Spule wird heiß.' : v.art === 'batterie' && b.daneben !== 'kabel' ? 'Die Batterien werden heiß.' : LAUFT[v.art], '', 'Umbauen'];
  if (art === 'haelt') { const netz = b.quelle === 'netz' && !schutz && b.volt < 29 && b.grenze > 1; return [(schutz ? 'So geht es gut. ' : '') + haelt(), netz ? '' : genug() ? 'Zum Schluss' : 'Nächster Fehler', 'Umbauen']; }
  if (art === 'bruch') return [bericht(), fall.art === 'sicherung' ? genug() ? 'Zum Schluss' : 'Nächster Fehler' : 'Jetzt mit Schutz', fall.art === 'sicherung' ? 'Umbauen' : genug() ? 'Zum Schluss' : 'Umbauen'];
  return [''];
}
// Zwei Messwerte: Strom und die heißeste Stelle
function werte() {
  const g = b.geraet, mA = (g === 'led' || g === 'r220' || b.schutz === 'r220') && b.daneben !== 'kabel' && b.daneben !== 'amp', i = z.i < 5e-5 ? 0 : z.i; setze('n1', 'Strom'); setze('w1', mA ? za(i * 1000) + NB + 'mA' : za(i, 2) + NB + 'A');
  const kurz = b.daneben === 'kabel' || b.daneben === 'amp', [n, t] = b.kabel === 'duenn' && (z.tk > 330 || kurz) ? ['dünnes Kabel', z.tk] : kurz && b.quelle !== 'netz' ? ['Batterien', z.tq] : g === 'lampe' ? ['Glühdraht', z.lt] : g === 'led' ? ['LED, innen', P.TA + z.l1 + z.l2] : g === 'draht' ? ['Draht', max(...z.dw)] : g === 'r220' ? ['Widerstand', z.rw] : g === 'elko' ? ['Kondensator, innen', 0] : ['Spule im Motor', z.tm];
  setze('n2', n); setze('w2', t ? za(round(t - 273)) + NB + '°C' : za(z.tot ? 1 : max(1, 1 + (z.bar || 0)), 1) + NB + 'bar'); $('w2').classList.toggle('heiss', t > 360 || z.bar > 3);
}
let satzJetzt = '';
function zeige(neu) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<p>${s}</p>`; } e.textContent = gold || NB; e.hidden = !gold; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start';
  const bau = art === 'bau', netz = b.quelle === 'netz'; $('satz').hidden = bau && !!offen; $('teile').hidden = !bau; $('wahl').hidden = !bau || !offen; $('werte').hidden = !['lauf', 'haelt', 'licht'].includes(art); $('rs').hidden = !(netz && (art === 'lauf' || art === 'haelt' || bau && offen === 'quelle')); setze('vo', volt(b.volt));
  $('wer').hidden = !(art === 'start' || (bau && !offen && gefunden.size > 0) || art === 'bruch'); setze('wer', art === 'start' ? 'Nur hier ausprobieren. An der Steckdose ist so etwas lebensgefährlich.' : art === 'bruch' && fall.art === 'sicherung' && !gefunden.size ? 'Noch nichts kaputt' : `${gefunden.size} von ${SCHAEDEN.length} Schäden gesehen`);
  const ruft = netz && art === 'haelt' && !schutz && b.volt < 29 && b.grenze > 1; $('rs').querySelector('.schieb').hidden = !ruft || mut || b.volt > 15; $('volt').classList.toggle('ruft', ruft); if (bau) { chips(); if (offen) tablett(); } if (!$('werte').hidden) werte();
  weit($('unten'), art === 'start' ? 0 : min(1, .08 + gefunden.size / ZIEL * .92)); passt(); platz(); wach = max(wach, 1); if (neu && gold) { e.classList.remove('neu'); void e.offsetWidth; e.classList.add('neu'); e.style.setProperty('--auftritt', '.45s'); }
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function chips() {
  const T_ = $('teile'); if (!T_.children.length) for (const k in TEILE) { const c = document.createElement('button'); c.dataset.k = k; c.innerHTML = `<i>${TEILE[k][0]}</i><b></b>`; c.onclick = () => oeffneWahl(k); T_.append(c); }
  for (const c of T_.children) { const k = c.dataset.k, t = TEILE[k][1][b[k]][0]; if (c.lastChild.textContent !== t) c.lastChild.textContent = t; c.setAttribute('aria-expanded', String(offen === k)); c.classList.toggle('falsch', k === 'geraet' && b.dreh); c.setAttribute('aria-label', `${TEILE[k][0]}: ${TEILE[k][1][b[k]][1]}${k === 'geraet' && b.dreh ? ', falsch herum' : ''}`); }
}
function tablett() {
  const W = $('wahl'), k = offen, o = TEILE[k][1]; W.innerHTML = ''; const knopf = (t, an, tu, kl = '') => { const e = document.createElement('button'); e.textContent = t; e.className = kl; e.setAttribute('aria-pressed', String(an)); e.onclick = tu; W.append(e); };
  for (const n in o) knopf(o[n][1], b[k] === n, () => tausche({ [k]: n }, k));
  if (k === 'geraet' && ['led', 'elko', 'motor'].includes(b.geraet)) knopf(b.dreh ? 'wieder richtig herum anschließen' : 'falsch herum anschließen', b.dreh, () => tausche({ dreh: !b.dreh }, k), 'dazu');
  if (k === 'quelle' && b.quelle === 'netz') knopf(b.grenze > 1 ? 'Strom auf 0,5' + NB + 'A begrenzen' : 'Begrenzung wieder ausschalten', b.grenze < 1, () => tausche({ grenze: b.grenze > 1 ? .5 : 10 }, k), 'dazu');
}
function oeffneWahl(k) { ton.start(); if (art !== 'bau') return; offen = offen === k ? '' : k; if (offen) { ton.ping(420, .06, .08, 'triangle', .8); blick(offen === 'daneben' ? 'geraet' : offen, .7); } else blick('alles', .7); zeige(); }
function tausche(was, k) {
  ton.steck(); b = { ...b, ...was }; if (was.geraet && !['led', 'elko', 'motor'].includes(was.geraet)) b.dreh = false; if (was.schutz === 'amp' && b.daneben !== 'kabel') b.daneben = 'nichts'; if ((was.daneben === 'amp' || was.daneben === 'volt') && b.schutz === 'amp') b.schutz = 'ohne'; if (was.quelle === 'netz') b.volt = 6; if (was.quelle && was.quelle !== 'netz') b.grenze = 10; satzBau = ''; schutz = ''; aufbauen(); if (k) blick(k === 'daneben' ? b.daneben === 'nichts' || b.daneben === 'kabel' ? 'geraet' : 'mess' : k === 'schutz' && b.schutz === 'amp' ? 'mess' : k, .5); zeige();
}
function aufbauen() { z = P.neu(random); v = null; fall = null; S.baue(b); S.schalter.setze(false, true); tempo = 1; $('volt').value = b.volt; $('tempo').hidden = true; }
function blick(n, d = 1) { ort = n; S.auf(n, d); wach = max(wach, d + .4); }
function passt() {                                                              // große Schrift: fünf Stellen bleiben in einer Reihe, der Titel bleibt bei zwei Zeilen
  const T_ = $('teile'), h = document.querySelector('#titel h1'); T_.style.removeProperty('--eng'); h.style.removeProperty('--eng');
  if (!T_.hidden) { const k = max(...[...T_.children].map(c => c.scrollWidth / c.clientWidth)); if (k > 1) T_.style.setProperty('--eng', max(.7, .97 / k).toFixed(3)); }
  if (art === 'start') for (let k = .95; k > .7 && h.offsetHeight > parseFloat(getComputedStyle(h).lineHeight) * 2.4; k -= .05) h.style.setProperty('--eng', k.toFixed(2));
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3 && w > H * .9, ti = $('titel').getBoundingClientRect(), flach = quer && H <= 520, o = art === 'start' && !quer && ti.height && ti.top < u.top ? ti.bottom + 16 : flach ? 8 : 58; let r = quer ? u.left : w, d = quer ? H - 10 : u.top - 6, l = flach ? 62 : 0;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, o + 110)); } frei = { x: l, y: o, w: max(160, r - l), h: max(110, d - o) }; const t = $('tempo'); t.style.left = frei.x + frei.w / 2 + 'px'; t.style.top = (flach ? 12 : 62) + 'px'; wach = max(wach, .8);
}
addEventListener('resize', () => { passt(); platz(); Object.assign(F, frei); });
const geh = (a, neu) => { art = a; zeit = 0; offen = ''; zeige(neu); };

// ---------- Ein- und ausschalten ----------
const STUFEN = [1 / 500, 1 / 200, 1 / 100, 1 / 50, 1 / 20, 1 / 10, 1 / 5, 1 / 2, 1, 2, 5, 10, 20, 50];
function planen() {                                                             // vorausrechnen: geht etwas kaputt, und wann? Danach richtet sich die Zeitlupe
  v = P.voraus(b, z); plan = zeit; if (v.t === Infinity) tempo = 1; else { const soll = v.t < 1.2 ? v.t / 2.4 : v.t > 7 ? v.t / 5.5 : 1; tempo = STUFEN.reduce((a, q) => abs(Math.log(q / soll)) < abs(Math.log(a / soll)) ? q : a, 1); } const t = $('tempo'); t.hidden = tempo === 1; t.textContent = tempo < 1 ? `Zeitlupe, ${round(1 / tempo)}-mal langsamer` : `Zeitraffer, ${tempo}-mal schneller`;
}
function an() {
  ton.start(); if (z.ereignis.length) aufbauen(); offen = ''; ton.klick(true); z.zu = true; spitze = 0; z.seit = z.t; S.abZeit = z.t; S.schalter.setze(true); planen(); const w = v.art ? WO[v.art] : b.daneben === 'volt' || b.schutz === 'amp' || z.begrenzt || v.z.begrenzt ? 'alles' : 'geraet'; blick(v.art === 'widerstand' && b.schutz === 'r220' && b.geraet !== 'r220' ? 'schutz' : w, art === 'start' ? 1.6 : 1);
}
function einschalten() { an(); if (v.t === Infinity) geh('haelt', true); else geh('lauf'); }
function aus() { if (!z.zu) return; ton.klick(false); z.zu = false; S.schalter.setze(false); }
function ereignis(e) {                                                          // das erste, was nachgibt, bestimmt den Bericht. Alles Weitere zählt nur mit
  const neu = e[1]; if (neu !== 'sicherung') gefunden.add(neu); if (neu === 'kabel' && S.hoerer) ton.knack('kabel'); if (fall) return; fall = { ...vorher, art: neu, t: e[0] - z.seit }; tempo = 1; $('tempo').hidden = true; if (navigator.vibrate && ['elko', 'lampe', 'led'].includes(neu)) navigator.vibrate(40); geh('bruch', true);
}
let vorher = { i: 0, ig: 0, ir: 0 }, spitze = 0;
function bauen(patch, satz) { if (patch) b = { ...P.START, ...patch }; satzBau = satz || ''; aufbauen(); blick('alles', 1); geh('bau'); }
function naechste() { const rest = SCHAEDEN.filter(s => !gefunden.has(s)), l = rest.length ? rest : SCHAEDEN, i = l.indexOf(idee); idee = l[(i + 1) % l.length]; if (i < 0) idee = l[0]; schutz = ''; mut = false; const [p, s] = IDEEN[idee]; bauen(p, s); ton.steck(); if (p.dreh || p.geraet) blick('geraet', .8); }
function mitSchutz() { const [p, s, w] = SCHUTZ[fall.art]; schutz = fall.art; b = { ...b, ...p }; if (fall.art === 'batterie' && b.schutz !== 'sich') b.schutz = 'sich'; satzBau = s; aufbauen(); blick(w, 1); ton.steck(); geh('bau'); }

// ---------- Knöpfe ----------
function los() {
  ton.start(); if (art === 'start') { an(); return geh('licht', true); } if (art === 'licht') { aus(); return naechste(); } if (art === 'bau') return einschalten();
  if (art === 'bruch' && fall.art !== 'sicherung') return mitSchutz(); if (genug()) return abschluss(); naechste();
}
function noch() { ton.start(); if (art === 'bau') return naechste(); if (art === 'bruch' && fall.art !== 'sicherung' && genug()) return abschluss(); umbauen(); }
function umbauen() { const s = satzBau; schutz = ''; bauen(b, s && art !== 'bruch' ? '' : ''); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (art === 'bau' && offen) { offen = ''; blick('alles', .7); return zeige(); } if (art === 'bau' || art === 'licht') { b = { ...P.START }; satzBau = ''; schutz = idee = ''; aufbauen(); blick('alles', .9); return geh('start'); } const s = satzBau; satzBau = s; aufbauen(); blick('alles', .9); geh('bau');
}
$('volt').oninput = () => { ton.start(); mut = true; b.volt = +$('volt').value; S.b.volt = b.volt; setze('vo', volt(b.volt)); wach = 2; if (art === 'bau') { satzBau = ''; return; } planen(); if (v.t === Infinity) { if (art !== 'haelt') geh('haelt'); else zeige(); } else if (art !== 'lauf') geh('lauf'); else zeige(); };
$('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { const a = !ton.an; ton.start(); ton.schalte(a); $('ton').setAttribute('aria-pressed', String(a)); };

// ---------- Finger: drehen, zoomen, Teil antippen ----------
const finger = new Map(); let weg = 0, abstand = 0; const gl = $('gl');
gl.onpointerdown = e => { finger.set(e.pointerId, [e.clientX, e.clientY]); gl.setPointerCapture(e.pointerId); weg = finger.size > 1 ? 99 : 0; if (finger.size === 2) { const [p, q] = [...finger.values()]; abstand = Math.hypot(p[0] - q[0], p[1] - q[1]); } };
gl.onpointermove = e => { const p = finger.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; finger.set(e.pointerId, [e.clientX, e.clientY]); weg += abs(dx) + abs(dy); wach = max(wach, .5); if (finger.size === 1 && weg > 8) { S.drehA -= dx * .006; S.drehB = max(-.95, min(.75, S.drehB + dy * .005)); } else if (finger.size === 2) { const [q, r] = [...finger.values()], d = Math.hypot(q[0] - r[0], q[1] - r[1]); if (abstand) S.zoom = max(.6, min(3, S.zoom * d / abstand)); abstand = d; } };
gl.onpointerup = gl.onpointercancel = e => { const war = finger.delete(e.pointerId); if (war && weg < 9 && e.type === 'pointerup' && !finger.size) tippe(e.clientX, e.clientY); };
gl.addEventListener('wheel', e => { e.preventDefault(); S.zoom = max(.6, min(3, S.zoom * exp(-e.deltaY * .001))); wach = max(wach, .5); }, { passive: false });
function tippe(x, y) { const p = S.platz(x, y); if (!p) { if (art === 'bau' && offen) { offen = ''; blick('alles', .7); zeige(); } return; } if (p === 'schalter') { if (art === 'start' || art === 'bau') return los(); return; } if (art === 'bau') oeffneWahl(p === 'mess' ? b.schutz === 'amp' ? 'schutz' : 'daneben' : p); }

// ---------- Karten ----------
const SCHLUSS = { frage: 'Was hält ein Stromkreis aus?', antwort: 'Nur so viel Strom, wie sein schwächstes Teil verträgt.', punkte: [['flamme', 'Strom macht Hitze: Doppelter Strom heizt ein Kabel viermal so stark.'], ['<path d="M4 34h9q3-20 11-20t11 20h9" stroke="#ffc52e"/><path d="M13 34h22"/><circle cx="24" cy="34" r="6"/>', 'Kurzschluss: Der Strom nimmt die Abkürzung, und nichts bremst ihn.'], ['<path d="M3 24h8M37 24h8M11 15h26v18H11z"/><path d="M15 24h6M27 24h6" stroke="#7ff0a8"/>', 'Eine Sicherung schaltet ab, bevor etwas brennt. Geflickt schützt sie nicht.']], mehr: [['weiter', 'Weiter kaputtmachen'], ['echt', 'Was ist belegt?']] };
function abschluss() { ton.gut(); fertig = true; aus(); oeffne($('karte'), SCHLUSS, { zurueck: () => zu(), fertig: heim, weiter: () => { zu(); naechste(); }, echt }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); zeige(); }
function echt() {
  const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', 'Was ist belegt?'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><p class="warn"><b>Nicht nachmachen!</b> An der Steckdose sind es 230${NB}V. Das ist lebensgefährlich. Aber auch hier gilt: Geplatzte Kondensatoren spritzen, kurzgeschlossene Batterien werden sehr heiß, und der Rauch ist giftig.</p><ul><li><b>Sicherung:</b> 500${NB}mA, flink. Widerstand und Abschaltwärme stehen im Datenblatt (Littelfuse, Reihe 217).</li><li><b>Batterien:</b> Eine neue Mignonzelle hat innen etwa 0,15 bis 0,3${NB}Ohm (Datenblatt Energizer). Deshalb fließen beim Kurzschluss mehrere Ampere.</li><li><b>Lämpchen:</b> Schon etwas zu viel Spannung verkürzt sein Leben stark. Bei doppelter Spannung bleibt fast nichts davon übrig. Wolfram schmilzt bei 3422${NB}°C.</li><li><b>Kondensator:</b> Falsch herum angeschlossen fließt Strom durch ihn hindurch, innen entsteht Gas. Die Kerben im Deckel reißen dann zuerst (Panasonic, Nichicon).</li><li><b>Dünner Draht:</b> Konstantan, 0,2${NB}mm dick. Es schmilzt bei ungefähr 1280${NB}°C.</li></ul><h3>Was haben wir vereinfacht?</h3><ul><li>Strom, Spannung und Hitze rechnet die Seite wirklich aus, Stück für Stück. Dieselbe Rechnung lässt die Teile kaputtgehen.</li><li>Wie schnell LED, Kondensator, Motor und Kabel heiß werden, haben wir geschätzt. In echt kann es schneller oder langsamer gehen.</li><li>Zeitlupe und Zeitraffer stehen oben im Bild dabei.</li><li>Batterien laufen nach einem Kurzschluss nicht immer aus. Manche werden nur sehr heiß.</li><li>Eine LED kann auch falsch herum kaputtgehen, wenn die Spannung hoch genug ist. Das zeigen wir nicht.</li></ul><div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true });
}

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, wt = 0;
function frame(jetzt) {
  requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; const dt = min(.06, ganz); bewege(dt); if (wach > 0) { wach -= dt; male(dt); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; takt = .02; } }
}
function bewege(dt) {
  zeit += dt; const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k;
  const warm = z.zu || z.ereignis.length && zeit < 14; if (warm && (art !== 'bruch' || zeit < 25)) { const n = z.ereignis.length, d = dt * (art === 'bruch' ? 1 : tempo), rest = v && v.t < Infinity && art === 'lauf' ? v.t - 1e-4 : 0; void rest; vorher = { i: z.i, ig: abs(z.ig), ir: b.geraet === 'r220' ? z.ig : z.i, u: z.ud }; P.laufe(b, z, d); if (!fall) spitze = max(spitze, z.i); for (const e of z.ereignis.slice(n)) ereignis(e); wach = max(wach, art === 'bruch' ? 1 : .3); }
  wt += dt; if (wt > .12 && !$('werte').hidden) { wt = 0; werte(); } if (wach > 0) S.zeige(z, b, dt); const g = b.geraet, heiss = z.zu ? max(g === 'r220' ? (z.rw - 480) / 260 : 0, b.kabel === 'duenn' ? (z.tk - 400) / 160 : 0, g === 'draht' && !z.tot ? (max(...z.dw) - 900) / 900 : 0, g === 'klemmt' ? (z.tm - 430) / 160 : 0) : 0; ton.lauf(wach > 0 && !z.tot ? S.summ || 0 : 0, wach > 0 && !z.tot ? S.brumm || 0 : 0, max(0, min(1, heiss)), g === 'elko' && z.bar > 3 && !z.tot ? (z.bar - 3) / 4 : 0);
}
// Schilder: auf dem Startbild die Namen, beim Umbauen die fünf Stellen
const sch = {}; let ecken = null;
function schilder() {
  const o = {}; if (art === 'start' && frei.h > 190) Object.assign(o, { q: ['4 Batterien', 'quelle'], s: ['Schalter', 'schalter'], g: ['Lämpchen', 'geraet'] }); if (art === 'bau' && !offen && ort === 'alles' && !S.fahrt) Object.assign(o, { s1: ['Davor', 'schutz'], g: ['Gerät', 'geraet'], d: ['Daneben', 'daneben'], q: ['Quelle', 'quelle'] });
  for (const k in o) { let e = sch[k]; if (!e) { e = sch[k] = document.createElement('div'); e.className = 'sch'; $('schilder').append(e); } if (e.textContent !== o[k][0]) e.textContent = o[k][0]; const p = S.punkt(ecken[o[k][1]]), w = e.offsetWidth; e.hidden = false; e.style.transform = `translate(${max(4, min(innerWidth - w - 4, p.x - w / 2)).toFixed(1)}px,${max(frei.y, min(frei.y + frei.h - 30, p.y - 13)).toFixed(1)}px)`; } for (const k in sch) if (!o[k]) sch[k].hidden = true;
}
function male(dt) { S.frei = F; S.groesse(innerWidth, innerHeight); S.male(dt); schilder(); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene($('gl')); S.hoerer = n => ton.knack(n); { const p = (x, y, zz) => S.ist || S.ziel ? new S.k.position.constructor(x, y, zz) : null; ecken = { quelle: p(0, 1, -5.8), schutz: p(-6.3, 1, 4.6), schalter: p(6.3, 1, 4.6), geraet: p(0, 0, 9.6), daneben: p(0, 0, 2.6) }; }
platz(); Object.assign(F, frei); aufbauen(); blick('alles', 0); $('los').disabled = false; zeige(); platz(); Object.assign(F, frei); document.fonts?.ready.then(() => { passt(); platz(); Object.assign(F, frei); wach = 2; }); requestAnimationFrame(frame);
