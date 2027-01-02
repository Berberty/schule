// Ablauf: Darm von innen, Krypte mit wandernden Zellen, Schreibfehler im Erbgut finden, drei Gene fallen nacheinander aus (Krypte, Polyp, Krebs), Polyp mit der Schlinge entfernen, Bremse der Abwehrzelle lösen. Danach frei. Nichts wird gespeichert, nichts läuft auf Zeit.
import { Szene, glatt, klemm, misch } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, round, floor } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'wand', 'erbgut', 'gen1', 'gen2', 'gen3', 'schlinge', 'abwehr'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, folge = null, zieh = null, tick = null, antippen = null, stark = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
// Der gelbe Knopf und was er tut. Kein Text wechselt von selbst.
function taste(t, f, sofort) { folge = f || null; C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && !sofort) auftritt($('los'), 450); }
const WER = { gen1: 'Vermutete als Erster Fehler im Erbgut als Ursache: Theodor Boveri, 1914', gen3: 'Beschrieben die Schritte beim Darmkrebs: Eric Fearon und Bert Vogelstein, 1990', schlinge: 'Entfernten als Erste Polypen so: Hiromi Shinya und William Wolff, 1969', abwehr: 'Fanden die Bremsen der Abwehr: Tasuku Honjo und James Allison, Nobelpreis 2018' };
function zustand(n) { z = n; zieh = tick = antippen = null; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); regler(null); lauf(null); taste(''); S.ringW.visible = S.ringE.visible = S.ringA.visible = false; platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function stelleRegler(v) { $('wert').value = v; $('rwert').textContent = rf.zeig(+$('wert').value); rf.tu(+$('wert').value); }
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t), HILF = 'Mach es für mich';

// ---------- Ablauf ----------
function bild(o, blick, hart = true) { S.leer(); S.zeige(o); S.schau(blick, hart); }
const traf = (x, y, q, r = 60) => hypot(q.x - x, q.y - y) < r;
function start(fokus) { bild('darm', 'start'); S.polyp(false); zustand('start'); sieh('Blick in einen gesunden Dickdarm: rosige, feuchte Wand mit Falten und feinen Adern'); satz('Ein gesunder Darm von innen. Seine Wand erneuert sich ständig. Was passiert, wenn dabei etwas schiefgeht?'); taste('In die Darmwand hinein', wand, true); if (fokus) $('los').focus({ preventScroll: true }); }
function gesund() { S.hub = 0; S.stelle(0); }
function wand() {
  zustand('wand'); S.blende(() => { gesund(); bild('wand', 'wand'); S.ringW.visible = true; sieh('Die Darmwand aufgeschnitten: schmale Vertiefungen, ausgekleidet mit einer Schicht Zellen, die langsam nach oben wandern'); satz('Unten in jeder Vertiefung entstehen neue Zellen. Sie wandern hoch und fallen nach einigen Tagen ab. Tipp auf den Ring!');
    const auf = tipp, hin = () => { antippen = null; satz(auf); taste(''); S.ringW.visible = false; ton.tupf(); S.schau('grund'); S.dann(1.3, () => { }, erbgut); }; antippen = (x, y) => { if (traf(x, y, S.aufs(S.ringW.position))) hin(); else { ton.nein(); satz('Noch nicht. Der gelbe Ring zeigt auf den Grund der Vertiefung.'); } }; taste(HILF, hin, true); });
}
function erbgut() {
  zustand('erbgut'); S.blende(() => { bild('erbgut', 'erbgut'); S.neuerFehler(); sieh('Ein Stück Erbgut: zwei umeinander gewundene Stränge, dazwischen Paare aus den Buchstaben A, T, G und C'); satz('Vor jeder Teilung schreibt die Zelle ihr Erbgut ab. A gehört zu T, G gehört zu C. Tipp auf das Paar, das nicht passt!');
    const auf = tipp, ab = () => { antippen = null; satz(auf); taste(''); ton.ping(620, .3, .08); S.repariere(() => ton.plopp(true), () => { S.ringE.visible = false; ton.fertig(); satz('Repariert! Ein Eiweiß hat den Fehler ersetzt. Das klappt fast immer. Aber im Lauf der Jahre bleiben einzelne Fehler stehen.'); taste('Und wenn es ein wichtiges Gen trifft?', gen1); }); };
    antippen = (x, y) => { let b = 1e9, w = -1; S.paar.forEach((q, i) => { const o = S.aufsG(S.g_erb, 0, q.y), d = S.quer ? abs(o.x - x) : abs(o.y - y); if (d < b) { b = d; w = i; } }); if (w === S.falsch) { S.ringE.visible = true; ab(); } else { ton.nein(); const q = S.paar[w]; satz(`${q.a} und ${q.b} passen zusammen. Such weiter: A gehört zu T, G gehört zu C.`); } }; taste(HILF, () => { S.ringE.visible = true; ab(); }, true); });
}
const gene = n => lauf('Ausgefallene wichtige Gene', n + NB + 'von' + NB + '3', n / 3), JAHR = v => round(v) + NB + (round(v) === 1 ? 'Jahr' : 'Jahre');
// Die Jahre sind ein Modell: in Wirklichkeit sehr verschieden
const GEN = {
  gen1: { von: 0, bis: 4, g: [0, 1], blick: 'wand', bild: 'Die aufgeschnittene Darmwand. In der mittleren Vertiefung breiten sich dunklere Zellen aus.', los: 'Ein Gen, das die Teilung bremst, ist in einer Zelle kaputt. Sie vererbt den Fehler weiter. Lass Jahre vergehen!', da: 'Ihre Nachkommen füllen jetzt die Vertiefung und bilden einen kleinen Hügel. Krebs ist das nicht.', weiter: 'Ein zweites Gen fällt aus', nach: () => gen2() },
  gen2: { von: 4, bis: 10, g: [1, 2], blick: 'ganz', bild: 'Aus der mittleren Vertiefung wächst ein gelappter Polyp aus dunkleren Zellen.', los: 'Jetzt treibt ein zweiter Fehler die Zellen an. Lass weitere Jahre vergehen!', da: 'Ein Polyp ist gewachsen. Er ist noch gutartig, und die meisten Polypen bleiben es auch.', weiter: 'Ein drittes Gen fällt aus', nach: () => gen3() },
  gen3: { von: 10, bis: 14, g: [2, 3], blick: 'krebs', bild: 'Vom Grund der Vertiefung wachsen dunkle Zellen durch eine Muskelschicht nach unten in die Tiefe.', los: 'Ein drittes Gen würde kranke Zellen stoppen. Auch das fällt aus. Was passiert mit der Grenze darunter?', da: 'Die Zellen wachsen durch die Grenze in die Tiefe. Erst das ist Krebs. Bis hierhin vergehen meist viele Jahre.', weiter: 'Kann man vorher eingreifen?', nach: () => schlinge() } };
function gen(n) {
  const G = GEN[n], da = S.ort === 'wand' && !S.wechsel && abs(S.g - G.g[0]) < .01; zustand(n); gene(+n[3]); const los = () => { if (!da) bild('wand', G.blick); S.hub = 0; S.stelle(G.g[0]); S.schau(G.blick, !da); sieh(G.bild); satz(G.los); let fertig = false, alt = 0;
    const tu = v => { const k = klemm((v - G.von) / (G.bis - G.von), 0, 1); S.stelle(misch(...G.g, k)); if (abs(k - alt) > .12) { alt = k; ton.plopp(k > .5); } if (k > .985 && !fertig) { fertig = true; regler(null); ton.ping(330, .6, .08, 'triangle', .9); satz(G.da); taste(G.weiter, G.nach); } };
    regler({ name: 'Zeit', min: G.von, max: G.bis, step: .05, wert: G.von, zeig: JAHR, tu }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(3.4, k => rf && stelleRegler(misch(a, G.bis, k))); }, true); }; da ? los() : S.blende(los);
}
const gen1 = () => gen('gen1'), gen2 = () => gen('gen2'), gen3 = () => gen('gen3');
function schlinge() {
  zustand('schlinge'); S.blende(() => { bild('darm', 'polyp'); S.polyp(true); S.schlinge(0, 0); sieh('Ein gestielter Polyp im Darm, darüber eine offene Drahtschlinge'); satz('Ja! Bei einer Darmspiegelung findet man den Polypen, solange er gutartig ist. Führ die Schlinge nach unten über den Kopf!'); let fertig = false;
    const tu = v => { S.schlinge(v / 100, 0); if (v >= 98 && !fertig) { fertig = true; regler(null); ton.tick(); S.schlinge(1, 0); satz('Die Schlinge liegt um den Stiel. Zieh sie zu! Ein schwacher Strom trennt den Stiel und verschließt die Adern.'); taste('Zuziehen und abtrennen', () => { ton.rausch('bandpass', 2200, 1500, 1.1, .08, .8, .5, .1); S.dann(1.3, k => S.schlinge(1, glatt(k)), () => { ton.knack(); S.dann(1.7, k => S.polyp(true, max(.001, k * k)), () => { ton.fertig(); satz('Geschafft! Aus diesem Polypen kann kein Krebs mehr werden. Weh tut das nicht, die Schleimhaut dort spürt keinen Schnitt.'); taste('Und wenn es schon Krebs ist?', abwehr); }); }); }); } };
    regler({ name: 'Schlinge', min: 0, max: 100, step: 1, wert: 0, zeig: v => v < 5 ? 'oben' : v < 95 ? 'über dem Kopf' : 'am Stiel', tu }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(2.2, k => rf && stelleRegler(round(misch(a, 100, glatt(k))))); }, true); });
}
function abwehr() {
  zustand('abwehr'); S.blende(() => { bild('abwehr', 'abwehr'); S.abwehr(0, 0, 0); S.ringA.visible = true; sieh('Oben eine helle Abwehrzelle, unten eine große Krebszelle. Zwischen ihnen berühren sich türkise Fühler und rote Bremsen.'); satz('Diese T-Zelle hat die Krebszelle erkannt. Doch der Krebs drückt ihr auf die rote Bremse, und sie tut nichts. Tipp auf die Bremse!');
    const auf = tipp, ab = () => { antippen = null; satz(auf); taste(''); S.ringA.visible = false; ton.tupf(); S.dann(3.6, k => S.abwehr(k, 0, 0), () => { ton.ping(500, .5, .08, 'sine', 1.4); satz('Zwei Antikörper aus dem Labor sitzen jetzt auf den Bremsen. Der Krebs kommt nicht mehr daran.'); taste('Was macht die T-Zelle jetzt?', () => { taste(''); ton.prassel(8); S.dann(2.2, k => S.abwehr(1, k, 0), () => { ton.rausch('lowpass', 500, 160, 1.6, .2, .7, 0, .2); S.dann(3.2, k => S.abwehr(1, 1, k), () => { ton.fertig(); satz('Die Krebszelle zerfällt, die T-Zelle zieht weiter. Bei manchen Kranken verschwindet der Krebs so für Jahre, leider noch nicht bei allen.'); taste('Zum Schluss', abschluss); }); }); }); }); };
    antippen = (x, y) => { if ([-1.5, 1.5].some(a => traf(x, y, S.aufsG(S.g_abw, a, .75, 1), 55))) ab(); else { ton.nein(); satz('Das ist nicht die Bremse. Sie ist rot und steckt zwischen den beiden Zellen.'); } }; taste(HILF, ab, true); });
}
// Frei: Gene ausfallen lassen und rechtzeitig eingreifen
let laeuft = false;
function frei() { zustand('frei'); S.blende(() => { laeuft = false; gesund(); bild('wand', 'krebs'); gene(0); satz('Lass Gene ausfallen und entferne den Polypen, bevor die Zellen in die Tiefe wachsen!'); }); }
function freiGen() { if (laeuft || z !== 'frei') return; const a = round(S.g); if (a > 2) { ton.nein(); return satz('Mehr ist hier nicht zu sehen. Entferne den Polypen oder fang von vorn an.'); } laeuft = true; gene(a + 1); ton.wachsen(); S.dann(2.6, k => S.stelle(a + k), () => { laeuft = false; S.stelle(a + 1); satz(['Die Nachkommen einer Zelle füllen die Vertiefung.', 'Ein Polyp, noch gutartig. Jetzt genügt es, ihn zu entfernen.', 'Die Zellen sind in die Tiefe gewachsen. Nur den Polypen abzuschneiden reicht jetzt oft nicht mehr.'][a]); }); }
function freiWeg() { if (laeuft || z !== 'frei') return; const a = round(S.g); if (a < 1) { ton.nein(); return satz('Hier ist noch nichts gewachsen. Lass zuerst ein Gen ausfallen!'); } laeuft = true; ton.knack(); S.dann(1.5, k => { S.hub = 11 * k * k; S.stelle(a); }, () => { laeuft = false; if (a < 3) { gesund(); gene(0); ton.fertig(); satz('Der Polyp ist weg, und die gesunden Zellen wachsen nach. Rechtzeitig!'); } else { S.hub = 99; S.stelle(3); satz('Oben ist er weg, in der Tiefe sitzen noch Krebszellen. Dann helfen eine Operation und oft auch Medikamente. Fang von vorn an!'); } }); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Was passiert, wenn in einer Zelle wichtige Gene ausfallen?', antwort: 'Sie kann sich ungebremst teilen. Meist braucht es mehrere Fehler und viele Jahre, bis Krebs daraus wird.', punkte: [['<path d="M15 5c0 13 18 13 18 25M33 5c0 13-18 13-18 25M15 30c0 6 3 9 6 12M33 30c0 6-3 9-6 12"/><path d="M18 11h12M18 25h12" stroke="#ffc52e"/>', 'Fast jeden Fehler im Erbgut repariert die Zelle selbst.'], ['<path d="M5 41h38"/><path d="M20 41V29a9 9 0 1 1 8 0v12"/><ellipse cx="24" cy="33" rx="13" ry="4" stroke="#7ff0a8"/>', 'Einen Polypen kann man entfernen, bevor Krebs entsteht.'], ['<circle cx="16" cy="16" r="9"/><circle cx="33" cy="33" r="10" stroke="#ff9d4a"/><path d="M22 22l4 4"/>', 'Abwehrzellen können Krebs bekämpfen, wenn man ihre Bremse löst.']], mehr: [['frei', 'Selbst ausprobieren'], ['fragen', 'Häufige Fragen'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const FRAGEN = `<h2>Häufige Fragen</h2><ul><li><b>Ist Krebs ansteckend?</b> Nein. Man kann Kranke umarmen und mit ihnen essen.</li><li><b>Ist man selbst schuld?</b> Nein. Viele Fehler im Erbgut entstehen zufällig beim Abschreiben. Rauchen oder zu viel Sonne machen manche Krebsarten häufiger, doch auch wer gesund lebt, kann krank werden.</li><li><b>Ist Krebs heilbar?</b> Oft ja, besonders wenn man ihn früh findet. Es gibt viele verschiedene Arten, und sie verlaufen sehr unterschiedlich.</li><li><b>Und wenn mich das beschäftigt?</b> Dann sprich mit jemandem darüber, dem du vertraust.</li></ul>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1914', 'Theodor Boveri', 'vermutet, dass Krebs in einer einzelnen Zelle mit verändertem Erbgut beginnt.'], ['1969', 'Hiromi Shinya, William Wolff', 'entfernen in New York Polypen mit der Schlinge, ohne den Bauch zu öffnen.'], ['1990', 'Eric Fearon, Bert Vogelstein', 'beschreiben, wie sich beim Darmkrebs Fehler in mehreren Genen sammeln.'], ['1992', 'Tasuku Honjo', 'findet die Bremse PD-1 auf T-Zellen.'], ['1996', 'James Allison', 'löst bei Mäusen eine andere Bremse, CTLA-4, und Tumoren verschwinden. 2018 bekommen beide den Nobelpreis.']])}<ul class="echt"><li><b>Zahl der Fehler:</b> Ein typischer Tumor hat zwei bis acht Veränderungen, die ihn antreiben (Vogelstein 2013). Die drei Gene hier stehen für APC, KRAS und TP53, die beim Darmkrebs oft betroffen sind. Die Reihenfolge ist nicht immer gleich.</li><li><b>Die Jahre</b> am Regler sind gewählt. Vom ersten Polypen bis zum Krebs vergehen oft zehn bis fünfzehn Jahre, manchmal weniger.</li><li><b>Vorsorge:</b> Auswertungen legen nahe, dass nach Darmspiegelungen deutlich weniger Darmkrebs auftritt.</li><li><b>Bremse lösen:</b> Das hilft vor allem bei bestimmten Krebsarten, etwa schwarzem Hautkrebs. Beim Darmkrebs wirkt es bisher meist nur bei einer kleinen Gruppe mit sehr vielen Erbgutfehlern. Es kann auch die Abwehr gegen gesunde Zellen richten.</li><li><b>Vereinfacht:</b> Farben, Größen und die Zahl der Zellen sind gewählt. Echte Krebszellen sind nicht rot.</li></ul>${zk}`;
const ERKLAERUNG = `<h2>Was siehst du?</h2><ul><li><b>Die schmalen Schächte</b> heißen Krypten. Am Grund sitzen wenige Stammzellen, von denen alle anderen abstammen.</li><li><b>Die hellen, bauchigen Zellen</b> bilden Schleim.</li><li><b>Das dunkle Band</b> darunter ist eine dünne Muskelschicht. Wachsen Zellen hindurch, können sie Adern erreichen und sich im Körper verteilen.</li><li><b>Die roten Ringe</b> sind angeschnittene Blutgefäße.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), fragen: () => karte(FRAGEN), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); if (!e.target.closest('[data-t]') || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { const f = folge; if (f && !S.wechsel) { folge = null; f(); } });
druck('zurueck', () => { ({ wand: () => start(true), erbgut: wand, gen1: erbgut, gen2: gen1, gen3: gen2, schlinge: gen3, abwehr: schlinge })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; start(true); }); druck('einzeln', freiGen); druck('viel', freiWeg);
$('wert').oninput = e => { if (!rf || offen) return; ton.start(); e.target.classList.remove('ruft'); $('rwert').textContent = rf.zeig(+e.target.value); rf.tu(+e.target.value); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); const dx = e.clientX - q.lx, dy = e.clientY - q.ly; q.lx = e.clientX; q.ly = e.clientY; if (zieh) return S.wechsel ? 0 : zieh(dx, dy, e.clientX, e.clientY); if (q.weg > 8 && S.ort) { const w = S.ort === 'darm' ? [-.1, .1, -.08, .08] : S.ort === 'wand' ? [-.5, .5, -.2, .5] : S.ort === 'erbgut' ? [-9, 9, -.3, .3] : [-.7, .7, -.4, .5]; S.dreh.a = klemm(q.a - (e.clientX - q.x) * .008, w[0], w[1]); S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, w[2], w[3]); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre || S.wechsel) return; if (z === 'start') { sperre = performance.now() + 350; return wand(); } antippen?.(e.clientX, e.clientY); });

// ---------- Bild ----------
function platz() { const B = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > B * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(B, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: B, h: max(140, u.top - a - 4) }); }
function bewege(dt) { if (offen || !S) return; if (!S.wechsel?.f) tick?.(dt); S.schritt(dt); }
function schilder() {
  const o = {}; if (S.dunkel > .3 || abs(S.dreh.a) > .35) return o; const H = (n, x, y, q = 0) => { const p = S.aufs(S.k.position.clone().set(x, y, q)); o[n] = { x: p.x, y: p.y }; }, A = (n, x, y, q = 0) => { const p = S.aufsG(S.g_abw, x, y, q); o[n] = { x: p.x, y: p.y }; };
  if (z === 'wand' && S.name === 'wand') { H('wandern nach oben', 1.9, 1.2); H('hier entstehen sie', 0, TIEF_ - .95); } if (z === 'gen1' && S.g > .12) H('veränderte Zellen', 0, -3.1); if (z === 'gen2' && S.g > 1.5) H('Polyp', 0, 3.9 + 5.3 * S.gr.f); if (z === 'gen3') H('Grenze', S.quer ? -4.3 : -3.5, -3.1, .2);
  if (z === 'abwehr') { const [a, , c] = S.ab; if (c < .1) A('Krebszelle', 0, -4.6, 3.6); A('T-Zelle', 0, S.tzelle.position.y + .8, 2.6); if (a < .05) A('Bremse', 2.9, 1.5, 1); else if (a > .6 && c < .1) A('Antikörper', 3.2, 2.3, 1); }
  return o;
}
const TIEF_ = -2;
function zeichne() { if (!S) return; S.male(); if (offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
