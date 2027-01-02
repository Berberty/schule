// Ablauf: Gehirn, Nervenzelle, ein Signal durch die Synapse, kräftig üben, die Verbindung wächst, dasselbe Signal noch einmal, Schlaf und Hippocampus, geballt oder verteilt üben. Danach frei. Nichts wird gespeichert, nichts läuft auf Zeit.
import { Szene, glatt, klemm, misch } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, round, floor } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'zelle', 'signal', 'ueben', 'wachsen', 'probe', 'schlaf', 'woche'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, folge = null, zieh = null, tick = null, antippen = null, stark = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
// Der gelbe Knopf und was er tut. Kein Text wechselt von selbst.
function taste(t, f, sofort) { folge = f || null; C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && !sofort) auftritt($('los'), 450); }
const WER = { zelle: 'Entdeckte die Dornen unter dem Mikroskop: Santiago Ramón y Cajal, 1888', ueben: 'Maßen zuerst, dass Übung eine Verbindung stärkt: Tim Bliss und Terje Lømo, 1973', schlaf: 'Zeigte, wofür der Hippocampus nötig ist: Brenda Milner, 1957' };
function zustand(n) { z = n; zieh = tick = antippen = null; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); regler(null); lauf(null); taste(''); S.ringZ.visible = S.ringS.visible = false; platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function stelleRegler(v) { $('wert').value = v; $('rwert').textContent = rf.zeig(+$('wert').value); rf.tu(+$('wert').value); }
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t), HILF = 'Mach es für mich';

// ---------- Ablauf ----------
function bild(o, blick, hart = true) { S.leer(); S.lauf.length = 0; S.zeige(o); S.schau(blick, hart); S.beim = k => offen || klang[k]?.(); }
const klang = { blase: () => ton.plopp(true), auf: () => ton.ping(330 + 130 * S.gr, .35, .09 + .08 * S.gr, 'sine', 1.25), mg: () => ton.knack() };
function start(fokus) { bild('hirn', 'start'); S.glas(0); S.fest = S.schlaf = 0; zustand('start'); sieh('Ein menschliches Gehirn mit seinen Windungen, schräg von der Seite'); satz('Gerade lernst du etwas. Was verändert sich dabei in deinem Kopf?'); taste('Ins Gehirn hinein', zelle, true); if (fokus) $('los').focus({ preventScroll: true }); }
function zelle() {
  zustand('zelle'); S.blende(() => { bild('zelle', 'zelle'); S.ringZ.visible = true; sieh('Eine Nervenzelle mit verzweigten Ästen voller kleiner Dornen. Ein blauer Ausläufer einer anderen Zelle läuft darüber.'); satz('Eine von rund 86 Milliarden Nervenzellen. Der blaue Ausläufer bringt Signale von einer anderen. Tipp auf die Kontaktstelle!');
    const hin = () => { antippen = null; taste(''); S.ringZ.visible = false; ton.tupf(); S.schau('nah'); S.dann(1.3, () => { }, signal); }; antippen = (x, y) => { const q = S.aufs(S.kontakt); if (hypot(q.x - x, q.y - y) < 60) hin(); else { ton.nein(); satz('Hier nicht. Die Kontaktstelle hat einen gelben Ring.'); } }; taste(HILF, hin, true); });
}
const WERT = () => S.zahl / 4, antwort = (v, k) => lauf('Antwort der Zelle', v, k), mal = v => String(round(v * 10) / 10).replace('.', ',') + '-fach';
function synapse(k, mg) { bild('synapse', 'synapse'); S.wachse(k); S.ruhe(); if (mg) { S.mgT = 1; S.stelleMg(); } }
function sende(n, fertig) { taste(''); antippen = null; ton.ping(700, .4, .05, 'sine', .5); S.signal(n, false, fertig); S.dann(1.3, () => { }, () => antwort(mal(WERT()), WERT() / 3)); }
function signal() {
  zustand('signal'); S.blende(() => { synapse(0); antwort('keine', 0); S.ringS.position.set(0, 3.2, 1); S.ringS.visible = true; sieh('Eine Synapse, aufgeschnitten: oben das blaue Ende der einen Zelle mit gelben Bläschen, unten der Dorn der anderen mit Empfängern in der Haut'); satz('Das ist eine Synapse. Die zwei Zellen berühren sich nicht, dazwischen ist ein Spalt. Tipp ins blaue Ende und schick ein Signal!');
    const ab = () => { S.ringS.visible = false; sende(2, () => { satz('Bläschen gaben einen Botenstoff frei. Er öffnete die grünen Empfänger, Salz strömte ein. Aber die Antwort ist schwach.'); taste('Und wenn ich übe?', ueben); }); }; antippen = ab; taste('Signal senden', ab, true); });
}
function ueben() {
  const da = S.ort === 'synapse' && !S.wechsel && S.gr === 0; zustand('ueben'); const los = () => { synapse(0); antwort(mal(1), 1 / 3); S.schau('spalt'); sieh('Der Spalt von nahem: grüne und violette Empfänger. In den violetten steckt je eine silberne Kugel.'); satz('Die violetten Empfänger sind mit Magnesium verstopft. Ein einzelnes Signal schafft sie nicht. Schick viele hintereinander!');
    const ab = () => { taste(''); antippen = null; S.salve(() => { satz('Der Stöpsel ist draußen, Calcium strömt ein. Das ist das Zeichen: Hier passiert etwas Wichtiges!'); taste('Was macht die Zelle damit?', wachsen); }); }; antippen = ab; taste('Kräftig üben', ab, true); }; da ? los() : S.blende(los);
}
function wachsen() {
  const da = S.ort === 'synapse' && !S.wechsel; zustand('wachsen'); const los = () => { const mg = S.mgT; synapse(0, mg > .5); S.schau('synapse'); sieh('Der Dorn mit wenigen grünen Empfängern. Mit dem Regler vergeht die Zeit.'); satz('Jetzt baut die Zelle um. Lass mit dem Regler eine Stunde vergehen!'); let fertig = false, alt = 4;
    const tu = v => { const k = glatt(klemm(v / 60, 0, 1)); S.wachse(k); S.mgT = 1 - klemm(v / 15, 0, 1); S.stelleMg(); if (floor(S.zahl) > alt) ton.plopp(false); alt = floor(S.zahl); if (v >= 58 && !fertig) { fertig = true; regler(null); ton.fertig(); satz('Neue Empfänger sitzen in der Haut, und der Dorn ist dicker geworden. Genau das bleibt vom Üben übrig.'); taste('Dasselbe Signal noch einmal', probe); } };
    regler({ name: 'Zeit nach dem Üben', min: 0, max: 60, step: 1, wert: 0, zeig: v => v + NB + 'Minuten', tu }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(3.2, k => rf && stelleRegler(round(a + (60 - a) * k))); }, true); }; da ? los() : S.blende(los);
}
function probe() {
  const da = S.ort === 'synapse' && !S.wechsel && S.gr > .9; zustand('probe'); const los = () => { synapse(1); antwort('vorher ' + mal(1), 1 / 3); sieh('Die gewachsene Synapse: doppelt so viele grüne Empfänger wie vorher'); satz('Jetzt kommt genau dasselbe kleine Signal wie am Anfang. Tipp hinein!'); const ab = () => sende(2, () => { satz('Gleiches Signal, viel stärkere Antwort. So sieht Lernen aus: Eine Verbindung leitet jetzt besser als vorher.'); taste('Und was macht der Schlaf?', schlaf); }); antippen = ab; taste('Signal senden', ab, true); }; da ? los() : S.blende(los);
}
function schlaf() {
  zustand('schlaf'); S.blende(() => { bild('hirn', 'nacht'); S.glas(1); S.fest = S.schlaf = 0; sieh('Das Gehirn durchsichtig. Tief innen liegen zwei gebogene gelbe Gebilde, je eines in jeder Hälfte.'); satz('Der gelbe Hippocampus hält Erlebtes zuerst fest. Auf Dauer braucht es die Hirnrinde außen. Lass das Gehirn schlafen!');
    const ab = () => { taste(''); antippen = null; ton.rausch('lowpass', 260, 420, 3, .12, .6, 0, 1); S.dann(3.4, k => { S.schlaf = glatt(min(1, k * 3)); S.fest = glatt(k); }, () => { satz('Im Schlaf spielt der Hippocampus den Tag noch einmal ab. Mäuse, die nach dem Üben schlafen durften, bildeten mehr neue Dornen.'); taste('Lieber alles auf einmal üben?', woche); }); }; antippen = ab; taste('Einschlafen', ab, true); });
}
const TAG = v => v ? 'Tag' + NB + v : 'vorher';
function woche() {
  zustand('woche'); S.blende(() => { bild('ast', 'ast'); S.woche(0); sieh('Zwei Äste einer Nervenzelle nebeneinander, beide mit hellen Dornen. Neue Dornen sind gelb.'); satz('Zweimal gleich viel Übung: einmal vier Runden an einem Tag, einmal vier Tage je eine. Lass die Tage vergehen!'); let fertig = false, alt = 0;
    const tu = v => { v = +v; const [a, b] = S.woche(v); if (a + b > alt) ton.plopp(true); alt = a + b; if (v >= 8 && !fertig) { fertig = true; satz('Geballt kamen sofort vier neue Dornen, doch nur einer ist noch da. Verteilt sind drei geblieben.'); taste('Zum Schluss', abschluss); } };
    regler({ name: 'Zeit', min: 0, max: 8, step: 1, wert: 0, zeig: TAG, tu: v => { const von = S.tag || 0; S.lauf.length = 0; S.dann(.5, k => tu(S.tag = misch(von, +v, k))); } }); S.tag = 0; taste(HILF, () => { taste(''); let i = +$('wert').value; const w = () => { if (i < 8 && rf) { stelleRegler(++i); S.lauf.at(-1).fertig = () => S.dann(.35, () => { }, w); } }; w(); }, true); });
}
function frei() { zustand('frei'); S.blende(() => { stark = S.gr = 0; synapse(0); antwort('keine', 0); S.ringS.visible = false; frisch(); }); }
let laeuft = false;
function frisch() { laeuft = false; satz('Schick einzelne Signale oder übe kräftig. Wie stark kann die Antwort werden?'); }
function freiSende() { if (laeuft || z !== 'frei') return; laeuft = true; ton.ping(700, .4, .05, 'sine', .5); S.signal(2, false, () => { laeuft = false; }); S.dann(1.3, () => { }, () => antwort(mal(WERT()), WERT() / 3)); }
function freiUebe() { if (laeuft || z !== 'frei') return; laeuft = true; S.salve(() => { const a = S.gr, b = min(1, a + .5); S.dann(1.6, k => { S.wachse(misch(a, b, glatt(k))); S.mgT = 1 - k; S.stelleMg(); }, () => { laeuft = false; ton.fertig(); satz(b < 1 ? 'Neue Empfänger sind da. Schick noch einmal ein einzelnes Signal!' : 'Mehr geht an diesem Dorn nicht. Auch echte Synapsen sind irgendwann gesättigt und brauchen eine Pause.'); }); }); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Was verändert sich im Gehirn, wenn du lernst?', antwort: 'Verbindungen zwischen Nervenzellen werden stärker, und neue entstehen.', punkte: [['<path d="M6 10h16v8a8 8 0 0 1-16 0zM26 42V32a8 8 0 0 1 16 0v10z"/><path d="M22 21l6 6"/>', 'Wer übt, bekommt mehr Empfänger und dickere Dornen.'], ['<path d="M36 29A16 16 0 1 1 20 9a13 13 0 0 0 16 20z"/>', 'Im Schlaf wird das Gelernte gefestigt.'], ['<rect x="7" y="10" width="34" height="31" rx="4"/><path d="M7 19h34M16 5v9M32 5v9M15 28h4M24 28h4M33 28h2M15 35h4"/>', 'Auf mehrere Tage verteilt hält es länger.']], mehr: [['frei', 'Selbst weiterüben'], ['tipps', 'Was hilft beim Lernen?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const TIPPS = `<h2>Was hilft beim Lernen?</h2><ul><li><b>Verteilen:</b> Viermal eine Viertelstunde an vier Tagen bringt auf lange Sicht mehr als eine Stunde am Stück.</li><li><b>Abfragen:</b> Hol es aus dem Kopf, statt es noch einmal zu lesen. Auch wenn es mühsam ist.</li><li><b>Schlafen:</b> Wer für das Lernen auf Schlaf verzichtet, spart an der falschen Stelle.</li><li><b>Vergessen ist normal:</b> Was du nicht benutzt, wird schwächer. Auffrischen geht schneller als neu lernen.</li></ul><p>Ob Abfragen wirklich besser wirkt, kannst du an dir selbst testen: <a href="testeffekt.html">Testeffekt</a></p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1888', 'Santiago Ramón y Cajal', 'sieht die Dornen an den Ästen der Nervenzellen und hält sie für echt. Andere hielten sie für Schmutz.'], ['1957', 'William Scoville, Brenda Milner', 'berichten von einem Mann ohne Hippocampus. Er konnte sich Neues nicht mehr merken. Eine Handbewegung lernte er trotzdem, ohne sich an das Üben zu erinnern.'], ['1973', 'Tim Bliss, Terje Lømo', 'reizen Nervenbahnen von Kaninchen kräftig. Danach leiten die Synapsen für Stunden besser.'], ['2009', 'Tonghui Xu und Kollegen', 'sehen bei Mäusen neue Dornen, schon eine Stunde nachdem sie einen Griff geübt haben. Viele davon bleiben.'], ['2014', 'Guang Yang und Kollegen', 'zeigen: Schlafen Mäuse nach dem Üben, entstehen mehr Dornen.']])}<ul class="echt"><li><b>Verteilt üben:</b> Dass es beim Menschen länger hält, zeigen Hunderte Versuche. Warum, ist noch nicht ganz geklärt. In Hirnschnitten von Nagetieren wirkten Reize im Abstand von einer Stunde stärker als dicht gedrängte.</li><li><b>Modell:</b> Die Zahlen „2,5-fach“ und die vier Dornen je Ast sind gewählt, damit man den Unterschied sieht. Echte Werte schwanken stark.</li><li><b>Vergrößert:</b> Der Spalt ist in Wirklichkeit rund 20 Millionstel Millimeter breit. Spalt, Empfänger und Teilchen sind viel zu groß gezeichnet.</li><li><b>Offen:</b> Eine Erinnerung steckt nicht in einer einzelnen Synapse, sondern in sehr vielen. Wie daraus ein Bild oder ein Wort wird, weiß noch niemand genau.</li></ul>${zk}`;
const ERKLAERUNG = `<h2>Was siehst du?</h2><ul><li><b>Blau:</b> das Ende der Zelle, die sendet. Die gelben Kugeln sind Bläschen mit dem Botenstoff Glutamat.</li><li><b>Rotbraun:</b> ein Mitochondrium, es liefert Energie.</li><li><b>Grün:</b> AMPA-Empfänger. Sie öffnen sich sofort und lassen Natrium ein.</li><li><b>Violett:</b> NMDA-Empfänger. Erst wenn viel auf einmal kommt, fliegt der Stöpsel aus Magnesium heraus und Calcium strömt ein.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), tipps: () => karte(TIPPS), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); if (!e.target.closest('[data-t]') || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { const f = folge; if (f && !S.wechsel) { folge = null; f(); } });
druck('zurueck', () => { ({ zelle: () => start(true), signal: zelle, ueben: signal, wachsen: () => { S.gr = 0; zustand('ueben'); S.ort = ''; ueben(); }, probe: () => { S.ort = ''; wachsen(); }, schlaf: () => { S.ort = ''; probe(); }, woche: schlaf })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; start(true); }); druck('einzeln', freiSende); druck('viel', freiUebe);
$('wert').oninput = e => { if (!rf || offen) return; ton.start(); e.target.classList.remove('ruft'); $('rwert').textContent = rf.zeig(+e.target.value); rf.tu(+e.target.value); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); const dx = e.clientX - q.lx, dy = e.clientY - q.ly; q.lx = e.clientX; q.ly = e.clientY; if (zieh) return S.wechsel ? 0 : zieh(dx, dy, e.clientX, e.clientY); if (q.weg > 8 && S.ort) { const w = S.ort === 'synapse' ? [-.5, .5, -.3, .5] : S.ort === 'ast' ? [-.9, .9, -.5, .6] : [-9, 9, -.7, .8]; S.dreh.a = klemm(q.a - (e.clientX - q.x) * .008, w[0], w[1]); S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, w[2], w[3]); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre || S.wechsel) return; if (z === 'start') { sperre = performance.now() + 350; return zelle(); } if (z === 'frei') return freiSende(); antippen?.(e.clientX, e.clientY); });

// ---------- Bild ----------
function platz() { const B = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > B * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(B, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: B, h: max(140, u.top - a - 4) }); }
function bewege(dt) { if (offen || !S) return; if (!S.wechsel?.f) tick?.(dt); S.schritt(dt); }
function schilder() {
  const o = {}; if (S.dunkel > .3) return o; const A = (n, x, y, q = 0) => { const p = S.aufsG(S.g_syn, x, y, q); o[n] = { x: p.x, y: p.y }; }, H = (n, x, y, q) => { o[n] = S.aufs(S.k.position.clone().set(x, y, q)); }, still = abs(S.dreh.a) < .35;
  if (z === 'zelle' && S.ort === 'zelle' && S.name === 'zelle' && still) { H('Zellkörper', 1.9, 0, 0); H('Dornen', -2.4, 5.2, 0); }
  if (S.ort === 'synapse' && still) { const k = S.gr; if (S.name === 'spalt') { A('Magnesium', S.nx[2] * misch(.77, 1, k) + .9, .25 + .4 * S.mgT, 0); A('Calcium', -1.2, -2.6, .3); if (S.mgT < .95) delete o.Calcium; else delete o.Magnesium; A('Empfänger', -2.6 - k, -.1); } else { if (z === 'signal') { A('Bläschen', -2.4, 4.6, .4); A('Spalt', 4.2, 0); } if (z !== 'frei') A('Dorn', misch(1.9, 2.3, k), -4.4); if (z !== 'signal') A('Empfänger', -S.rDorn - .9, -.2); } }
  if (z === 'schlaf' && still) { H('Hippocampus', 3, -3.7, 0); H('Hirnrinde', 3, 6.6, -1); }
  if (z === 'woche' && S.ort === 'ast') { const q = S.g_ast, y = S.quer ? -5.6 : 6.1 , p = S.aufsG(q, -2.15, y), r = S.aufsG(q, 2.15, y); o['an einem Tag'] = { x: p.x, y: p.y }; o['verteilt'] = { x: r.x, y: r.y }; }
  return o;
}
function zeichne() { if (!S) return; S.male(); if (offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { const q = new URL('hirn.bin', import.meta.url).href, d = q.startsWith('data:') ? Uint8Array.from(atob(q.slice(q.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer : await (await fetch(q)).arrayBuffer(); S = new Szene($('gl'), d); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
