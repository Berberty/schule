// Ablauf: auf dem OP-Tisch, Sauerstoff, Einschlafen, was das Mittel an der Nervenzelle tut, was im Gehirn geschieht (Dosis selbst regeln), Schmerz, Muskeln, Beatmen am Monitor, Aufwachen. Danach frei. Nichts wird gespeichert, nichts läuft auf Zeit. Keine Ratschläge zu Medikamenten.
import { Szene, glatt, klemm, misch } from './szene.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, round, floor } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'maske', 'kanal', 'hirn', 'schmerz', 'muskel', 'atem', 'wach'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, folge = null, zieh = null, tick = null, antippen = null, stark = 0;

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
// Der gelbe Knopf und was er tut. Kein Text wechselt von selbst.
function taste(t, f, sofort) { folge = f || null; C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && !sofort) auftritt($('los'), 450); }
const WER = { maske: 'Zeigte 1846 in Boston öffentlich eine Operation in Äthernarkose: William Morton', hirn: 'Maßen die Hirnströme beim Einschlafen: Patrick Purdon und Emery Brown, 2013', schmerz: 'Entdeckte das Morphin im Schlafmohn: Friedrich Sertürner, um 1804' };
function zustand(n) { z = n; zieh = tick = antippen = null; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); regler(null); lauf(null); taste(''); S.ringK.visible = false; platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
function stelleRegler(v) { $('wert').value = v; $('rwert').textContent = rf.zeig(+$('wert').value); rf.tu(+$('wert').value); }
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }
const sieh = t => $('gl').setAttribute('aria-label', t), HILF = 'Mach es für mich';

// ---------- Ablauf ----------
function bild(o, blick, hart = true) { S.leer(); S.zeige(o); S.schau(blick, hart); S.beim = () => { if (!offen && S.ort === 'mon') ton.ping(560 + 5 * (S.w_.o2 - 90) * 4, .07, .045, 'sine', 1); }; }
const werte = (a, b, d, f) => { const v = { ...S.w_ }; S.dann(d, k => { for (const n in b) S.w_[n] = misch(a[n] ?? v[n], b[n], glatt(k)); }, f); };
function start(fokus) { bild('op', 'op'); S.muede = 0; S.setMaske(0); S.milch.visible = false; zustand('start'); sieh('Blick vom OP-Tisch nach oben: eine große runde OP-Leuchte, daneben ein Infusionsbeutel'); satz('Du liegst auf dem OP-Tisch. Gleich wirst du operiert und spürst nichts davon. Wie geht das?'); taste('Maske aufsetzen', maske, true); if (fokus) $('los').focus({ preventScroll: true }); }
function maske() {
  const da = S.ort === 'op' && !S.wechsel && S.muede < .01; zustand('maske'); const los = () => { if (!da) bild('op', 'op'); S.muede = 0; S.milch.visible = false; S.setMaske(0); S.dann(1.8, k => S.setMaske(k)); ton.rausch('lowpass', 500, 300, 2.4, .08, .5, .3, .8); sieh('Eine durchsichtige Maske mit blauem Rand kommt näher'); satz('Erst atmest du reinen Sauerstoff. Das ist ein Vorrat für die Minuten danach. Dann kommt das Schlafmittel in die Vene.');
    taste('Schlafmittel geben', () => { taste(''); S.milch.visible = true; S.setMaske(1); ton.rausch('lowpass', 420, 120, 3.4, .1, .5, 0, .6); S.dann(3.4, k => { S.muede = glatt(k); }, () => { satz('Nach weniger als einer Minute bist du weg. Mit dem Schlaf in der Nacht hat das wenig zu tun: Niemand könnte dich jetzt wecken.'); taste('Was macht das Mittel im Kopf?', kanal); }); }, true); }; da ? los() : S.blende(los);
}
const bremse = (v, k) => lauf('Bremse der Nervenzelle', v, k);
function kanal() {
  zustand('kanal'); S.blende(() => { bild('kanal', 'kanal'); S.kanal(1, 0, .4); bremse('schwach', .2); sieh('Die Haut einer Nervenzelle im Schnitt. Darin steckt ein Kanal aus Eiweiß, oben schweben grüne Teilchen.'); satz('In der Haut deiner Nervenzellen sitzen Bremsen. Der Botenstoff GABA öffnet den Kanal ein wenig, grüne Chlorid-Teilchen strömen ein.');
    taste('Schlafmittel dazugeben', () => { taste(''); S.dann(2.6, k => S.kanal(1, k, .4), () => { ton.tick(); S.dann(.9, k => S.kanal(1, 1, misch(.4, 1, glatt(k))), () => { bremse('stark', 1); ton.wachsen(); satz('Das gelbe Schlafmittel setzt sich an den Kanal. Er bleibt länger offen, viel mehr Chlorid strömt ein. Die Zelle sendet kaum noch Signale.'); taste('Und das ganze Gehirn?', hirn); }); }); }, true); });
}
const WIE = v => v < 20 ? 'wach' : v < 55 ? 'schläfrig' : v < 85 ? 'bewusstlos' : 'tiefe Narkose', dosis = v => { S.dosis = v / 100; };
function hirn() {
  zustand('hirn'); S.blende(() => { bild('hirn', 'hirn'); S.dosis = 0; sieh('Ein durchsichtiges Gehirn. Zwischen blauen Gebieten laufen gelbe Signale, darunter eine Kurve der Hirnströme.'); satz('Wach tauschen alle Gebiete ständig Signale aus. Unten siehst du die Hirnströme. Gib mit dem Regler mehr Schlafmittel!'); let fertig = false;
    const tu = v => { dosis(v); if (v >= 84 && !fertig) { fertig = true; regler(null); S.dosis = .95; ton.ping(260, .8, .08, 'sine', .8); satz('Die Gebiete arbeiten noch, aber sie reden nicht mehr miteinander. Große, langsame Wellen ersetzen die schnellen. Nun kann man operieren.'); taste('Operation beginnen', schmerz); } };
    regler({ name: 'Schlafmittel', min: 0, max: 100, step: 1, wert: 0, zeig: WIE, tu }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(3.6, k => rf && stelleRegler(round(misch(a, 90, k)))); }, true); });
}
const RUHIG = { puls: 68, o2: 99, atem: 1, maschine: 0 };
function mon(n, vorher, f) { zustand(n); const da = S.ort === 'mon' && !S.wechsel; const los = () => { if (!da) { bild('mon', 'mon'); } S.lauf.length = 0; Object.assign(S.w_, vorher); f(); }; da ? los() : S.blende(los); }
function schmerz() { mon('schmerz', RUHIG, () => { sieh('Ein Monitor zeigt Herzschlag, Sauerstoff und Atem'); werte({}, { puls: 118 }, 1.6); satz('Der erste Schnitt. Du merkst nichts, doch dein Herz rast: Der Körper meldet den Schmerz trotzdem. Was fehlt?'); taste('Schmerzmittel geben', () => { taste(''); werte({}, { puls: 66 }, 2.6, () => { satz('Der Puls beruhigt sich. Schlafmittel und Schmerzmittel sind zwei verschiedene Dinge, für eine Operation braucht man meist beide.'); taste('Weiter', muskel); }); }, true); }); }
function muskel() { mon('muskel', { ...RUHIG, puls: 66 }, () => { satz('Für manche Operationen müssen die Muskeln ganz locker sein. Auch dafür gibt es ein Mittel. Achte auf die gelbe Kurve!'); taste('Muskelmittel geben', () => { taste(''); werte({}, { atem: 0 }, 1.4, () => { werte({}, { o2: 94, puls: 74 }, 3); satz('Auch die Atemmuskeln sind jetzt schlaff, du atmest nicht mehr selbst. Der Vorrat an Sauerstoff reicht für einige Minuten.'); taste('Was nun?', atem); }); }, true); }); }
function atem() { mon('atem', { puls: 74, o2: 94, atem: 0, maschine: 0 }, () => { satz('Ein Schlauch liegt in der Luftröhre, eine Maschine ist bereit. Schalte die Beatmung ein!'); taste('Beatmen', () => { taste(''); ton.rausch('lowpass', 300, 700, 1.4, .1, .5, 0, .5); S.ph.a = .6; S.w_.maschine = 1; werte({}, { o2: 99, puls: 66 }, 4, () => { ton.fertig(); satz('Die Maschine atmet für dich. Die ganze Zeit sitzt jemand neben dir, der nur auf Herz, Atem und Schlaftiefe achtet.'); taste('Operation fertig, aufwachen', wach); }); }, true); }); }
function wach() { zustand('wach'); S.blende(() => { bild('op', 'op'); S.milch.visible = false; S.setMaske(0); S.muede = .98; sieh('Alles ist dunkel'); satz('Die Mittel werden abgestellt. Dein Körper baut sie ab, und du atmest wieder selbst.'); taste('Augen öffnen', () => { taste(''); S.dann(3.4, k => { S.muede = .98 * (1 - glatt(k)) * (1 - .25 * max(0, Math.sin(k * 14))); }, () => { S.muede = 0; ton.fertig(); satz('„Schon vorbei?“, fragen viele. Von den Stunden dazwischen fehlt jede Erinnerung, als hätte jemand die Zeit herausgeschnitten.'); taste('Zum Schluss', abschluss); }); }, true); }); }
// Frei: Tiefe der Narkose selbst regeln
function frei() { zustand('frei'); S.blende(() => { bild('hirn', 'hirn'); S.dosis = 0; satz('Regle die Tiefe der Narkose hinauf und hinunter. Ab wann reißen die Verbindungen ab?'); regler({ name: 'Schlafmittel', min: 0, max: 100, step: 1, wert: 0, zeig: WIE, tu: dosis }); }); }

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Wie schaltet man den Schmerz bei einer Operation aus?', antwort: 'Mit mehreren Mitteln zugleich: eines gegen das Bewusstsein, eines gegen den Schmerz und manchmal eines für lockere Muskeln.', punkte: [['<path d="M8 20h32M8 28h32"/><path d="M20 12v24M28 12v24" stroke="#a78bff"/><path d="M24 6v36" stroke="#7ff0a8"/>', 'Das Schlafmittel verstärkt Bremsen in den Nervenzellen.'], ['<path d="M4 24q3-9 6 0t6 0"/><path d="M18 24q7-26 13 0t13 0" stroke="#ffc52e"/>', 'Die Gebiete im Gehirn reden nicht mehr miteinander.'], ['<path d="M4 26h10l4-12 7 22 5-14 3 4h11" stroke="#7ff0a8"/>', 'Ein Mensch und ein Monitor wachen die ganze Zeit.']], mehr: [['frei', 'Selbst regeln'], ['fragen', 'Häufige Fragen'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const FRAGEN = `<h2>Häufige Fragen</h2><ul><li><b>Kann man mittendrin aufwachen?</b> Das ist sehr selten. Deshalb misst man ständig Herz und Atem, oft auch die Hirnströme.</li><li><b>Ist eine Narkose gefährlich?</b> Bei gesunden Menschen und geplanten Operationen sind schwere Zwischenfälle heute sehr selten. Vor der Narkose gibt es ein Gespräch, in dem man alles fragen darf.</li><li><b>Warum darf man vorher nichts essen?</b> Im tiefen Schlaf fehlt der Hustenreiz. Mageninhalt könnte in die Lunge geraten.</li><li><b>Braucht jede Operation eine Vollnarkose?</b> Nein. Oft genügt es, nur eine Stelle oder einen Teil des Körpers zu betäuben.</li></ul>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['um 1804', 'Friedrich Sertürner', 'gewinnt Morphin aus Schlafmohn, das erste reine Schmerzmittel aus einer Pflanze.'], ['1842', 'Crawford Long', 'operiert in Georgia mit Äther, berichtet aber erst Jahre später davon.'], ['1846', 'William Morton', 'zeigt in Boston vor Publikum eine Operation in Äthernarkose.'], ['2013', 'Patrick Purdon, Emery Brown und Kollegen', 'messen beim Einschlafen mit Propofol große, langsame Hirnwellen.']])}<ul class="echt"><li><b>Die Bremse</b> heißt GABA-A-Rezeptor. Propofol, das häufigste Schlafmittel zur Einleitung, verstärkt seine Wirkung. Das gilt als gut belegt.</li><li><b>Offen:</b> Wie daraus Bewusstlosigkeit wird, ist noch nicht im Einzelnen verstanden. Dass die Gebiete des Gehirns sich nicht mehr austauschen, ist eine wichtige Erklärung, aber wohl nicht die einzige.</li><li><b>Modell:</b> Werte am Monitor, Zeiten und die Zahl der Teilchen sind gewählt. Von den fünf Teilen des Kanals ist einer weggelassen, damit man hineinsieht.</li><li><b>Hirnströme:</b> Die Kurven sind nachgebildet, nicht gemessen.</li></ul>${zk}`;
const ERKLAERUNG = `<h2>Was siehst du?</h2><ul><li><b>Blaue Kugeln:</b> Gebiete der Hirnrinde.</li><li><b>Gelbe Punkte:</b> Signale zwischen ihnen. Sie verschwinden, wenn die Narkose tiefer wird.</li><li><b>Kurve unten:</b> Hirnströme, wie man sie mit Klebepunkten auf der Stirn misst. Wach sind sie schnell und klein, in Narkose langsam und groß.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(frei), fragen: () => karte(FRAGEN), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); if (!e.target.closest('[data-t]') || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { const f = folge; if (f && !S.wechsel) { folge = null; f(); } });
druck('zurueck', () => { ({ maske: () => start(true), kanal: maske, hirn: kanal, schmerz: hirn, muskel: schmerz, atem: muskel, wach: atem })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; start(true); });
$('wert').oninput = e => { if (!rf || offen) return; ton.start(); e.target.classList.remove('ruft'); $('rwert').textContent = rf.zeig(+e.target.value); rf.tu(+e.target.value); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
let zeiger = null; const g = $('gl');
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); const dx = e.clientX - q.lx, dy = e.clientY - q.ly; q.lx = e.clientX; q.ly = e.clientY; if (zieh) return S.wechsel ? 0 : zieh(dx, dy, e.clientX, e.clientY); if (q.weg > 8 && S.ort) { const w = S.ort === 'op' ? [-.12, .12, -.1, .1] : S.ort === 'mon' ? [-.4, .4, -.2, .3] : S.ort === 'kanal' ? [-.6, .6, -.3, .5] : [-9, 9, -.4, .7]; S.dreh.a = klemm(q.a - (e.clientX - q.x) * .008, w[0], w[1]); S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, w[2], w[3]); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (n !== 'pointerup' || q.weg > 8 || performance.now() < sperre || S.wechsel) return; if (z === 'start') { sperre = performance.now() + 350; return maske(); } antippen?.(e.clientX, e.clientY); });

// ---------- Bild ----------
function platz() { const B = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > B * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(B, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: B, h: max(140, u.top - a - 4) }); }
function bewege(dt) { if (offen || !S) return; if (!S.wechsel?.f) tick?.(dt); S.schritt(dt); }
function schilder() {
  const o = {}; if (S.dunkel > .3 || abs(S.dreh.a) > .35) return o; const H = (n, x, y, q = 0) => { const p = S.aufs(S.k.position.clone().set(x, y, q)); o[n] = { x: p.x, y: p.y }; };
  if (S.ort === 'op' && S.muede < .1 && z === 'maske' && S.mk > .95) H('Maske', 0, -2.1, 9); if (S.ort === 'op' && S.muede < .1) H('Infusion', -4.3, -1.9, -.5);
  if (S.ort === 'kanal') { const [, p] = S.ka; H('GABA', 2.9, 3.5, 1.3); H('Chlorid', -3, 5.6, 1); H('Haut der Zelle', S.quer ? 4.2 : 2.9, -1.9, 1.3); if (p > .95) H('Schlafmittel', -3, .5, 1.6); }
  return o;
}
function zeichne() { if (!S) return; S.male(); if (offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { const q = new URL('../lernen-im-gehirn/hirn.bin', import.meta.url).href, d = q.startsWith('data:') ? Uint8Array.from(atob(q.slice(q.indexOf(',') + 1)), c => c.charCodeAt(0)).buffer : await (await fetch(q)).arrayBuffer(); S = new Szene($('gl'), d); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('op', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
