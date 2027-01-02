// Ablauf: Öl im Stein, Echos, Bohrstelle wählen, Meißel, Eigendruck, Pumpe, Wasser, Schiefer. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { fund } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const START = -2.4, GUTSTELLE = 2.1, Z = { ph: 0, x: START, turm: false, kopf: true }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'pumpe', zu: [0], blick: ['bock'], text: ['Öl steckt in Benzin, Plastik und Asphalt. Wie findet man es, und wie holt man es aus der Erde?'], knopf: ['Hinein in den Stein'] },
  { wo: 'stein', zu: [0], text: ['Unter der Erde gibt es keinen See aus Öl. Es sitzt in winzigen Poren im Stein, wie Wasser in einem Schwamm.'], knopf: ['Öl suchen'] },
  { wo: 'erde', zu: [0, 1], dauer: [0, 9], text: ['Von oben sieht man nichts. Darum rüttelt man mit schweren Wagen am Boden.', 'Die Wellen laufen hinunter. Jede Grenze wirft ein Echo zurück, und aus den Echos entsteht dieses Bild.'], knopf: ['Rütteln', 'Eine Stelle wählen'], wer: ['', 'Mit Wellen Öl suchen: Ludger Mintrop, 1916'] },
  { wo: 'erde', von: 1, zu: [1, 2], dauer: [0, 7] },
  { wo: 'meissel', zu: [0, 1, 2], dauer: [0, 6, 8], text: ['So frisst sich der Bohrer durch den Stein: Drei Rollen zermalmen ihn mit harten Zähnen.', 'Schlamm läuft innen hinunter. Er kühlt und trägt außen die Splitter herauf.', 'Dann kommt ein Stahlrohr ins Loch, ringsum Zement. So bleibt das Grundwasser geschützt, solange alles dicht ist.'], knopf: ['Spülen', 'Abdichten', 'Hahn auf!'], wer: ['Meißel mit Rollen: Howard Hughes senior, 1909', '', ''] },
  { wo: 'erde', von: 3, zu: [4], dauer: [6], text: ['Tief unten ist der Druck riesig. Am Anfang schießt alles von selbst nach oben.'], knopf: ['Und wenn der Druck nachlässt?'] },
  { wo: 'pumpe', zu: [0], text: ['Dann hilft die Pumpe. Hebt sich der Kolben, trägt er das Öl hoch, und unten strömt neues nach. Achte auf die Kugeln!'], knopf: ['Holt man so alles heraus?'], wer: ['Pferdekopfpumpe: Walter Trout, 1925'] },
  { wo: 'stein', zu: [0, 1], dauer: [0, 8], text: ['Nein. Das meiste Öl klebt noch zwischen den Körnern.', 'Man presst Wasser hinein, das schiebt weiteres Öl vor sich her. Trotzdem bleibt in Deutschland meist mehr als die Hälfte unten.'], knopf: ['Wasser hinein', 'Und Gas im dichten Stein?'] },
  { wo: 'schiefer', zu: [0, 1, 2], dauer: [0, 7, 5], text: ['Im Schiefer sitzt viel Gas fest. Er hat kaum Wege nach draußen, da hilft auch kein Loch.', 'Beim Fracking presst man Wasser mit Sand und Chemikalien hinein. Der Stein reißt, der Sand hält die Risse offen.', 'Jetzt strömt das Gas. Undichte Rohre können Wasser und Luft belasten. In Deutschland ist das im Schiefer verboten.'], knopf: ['Risse machen', 'Gas ablassen', 'Zum Schluss'] },
], WAHL = 3, HOECHSTE = STUFEN.length - 1, regler = () => stufe === WAHL && Z.ph === 0;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#suchen': [2, 0], '#bohren': [3, 0], '#pumpe': [6, 0], '#fracking': [8, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const trocken = () => stufe === WAHL && Z.ph === 1 && fund(Z.x) === 'wasser';
const FUND = { wasser: 'Nur Salzwasser! Öl und Gas sind leichter, sie steigen höher. Suche eine bessere Stelle.', oel: 'Öl! Es schwimmt auf dem Wasser und steckt unter dem dichten Ton fest. Ganz oben sitzt das Gas.', gas: 'Gas! Es ist am leichtesten und sammelt sich ganz oben unter dem dichten Ton. Darunter liegt das Öl.' };
function text() {
  if (stufe === WAHL) return Z.ph ? S.uk > 1.9 ? FUND[fund(Z.x)] : 'Der Bohrer dringt ein. Was wird er finden?' : 'Öl und Gas steigen auf, bis dichter Ton sie aufhält. Wo würdest du bohren? Verschiebe den Turm!';
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  const d = da(); if (stufe === WAHL) return Z.ph ? d ? trocken() ? ['Woanders bohren'] : ['So arbeitet der Bohrer', 'Woanders bohren'] : [''] : ['Hier bohren'];
  let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
  return [d ? st().knopf[Z.ph] : '', d ? blau : ''];
}
let stand = '';
function zeige() {
  const e = $('eins'), n = $('noch'); let [t, nt = ''] = knoepfe(); if (!bereit) nt = ''; const neu = t || NB; if (e.textContent !== neu) seit = performance.now(); e.textContent = neu; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('rs').hidden = !regler() || !bereit;
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(st().wer?.[Z.ph] || ''); } werte(); weit($('unten'), (stufe + Z.ph / st().zu.length) / STUFEN.length); platz();
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() { if (regler()) setze('so', ((Z.x + 2.8) * 2).toFixed(1).replace('.', ',') + NB + 'km'); }
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function ruf(id, da) { $(id).querySelector('.schieb').hidden = !da; $(id).querySelector('input').classList.toggle('ruft', da); }

// ---------- von einer Ansicht zur nächsten ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .55, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const blick = (n, p) => STUFEN[n].blick?.[p] || STUFEN[n].wo;
function richte(n, zurueck) {                                                   // Ausgangslage einer Stufe, beim Zurückgehen ihr Endzustand
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0; S.ziel = blick(n, p); if (n < WAHL) Z.x = START; if (n > WAHL && fund(Z.x) === 'wasser' || n === WAHL && zurueck && fund(Z.x) === 'wasser') Z.x = GUTSTELLE; Object.assign(Z, { ph: p, turm: n >= WAHL, kopf: n === 0 }); S.zx = Z.x; $('stelle').value = Z.x * 100; S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; ruf('rs', n === WAHL && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (trocken()) return phase(0, false); if (Z.ph < letzte(stufe)) { ton.ping([0, 0, 90, 140, 260, 0, 0, 380, 120][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
  if (stufe >= HOECHSTE) return abschluss(); fliege(stufe + 1);
}
function noch() { if (!bereit) return; ton.start(); if (stufe === WAHL) return phase(0, false); phase(Z.ph, true); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(st().wo); S.fahr(blick(stufe, Z.ph), 0); bereit = true; }
  if (Z.ph) return phase(Z.ph - 1, false); fliege(stufe - 1);
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie findet man Öl, und wie holt man es herauf?', antwort: 'Echos zeigen es, Druck und Pumpen heben es.', punkte: [['poren', 'Öl sitzt in winzigen Poren im Stein, nicht in einem See.'], ['echo', 'Echos aus der Tiefe zeigen, wo sich das Bohren lohnt.'], ['bohrer', 'Erst treibt der Druck das Öl hoch, dann hilft eine Pumpe.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', turm: '<path d="M10 42V10h10v32M26 42V18h12v24M6 42h36M10 18h10M10 26h10M10 34h10M26 26h12M26 34h12"/>', wolke: '<path d="M14 36a8 8 0 0 1 0-16 11 11 0 0 1 21-2 9 9 0 0 1-1 18z"/>' };
const THEMEN = [['raff', 'turm', 'Was wird aus dem Öl? Die Raffinerie'], ['klima', 'wolke', 'Und das Klima?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ raff: () => { location.href = 'raffinerie.html'; }, klima, namen, belegt })[x.dataset.n](); }
function klima() { tafel('Und das Klima?', '<p>Erdöl und Erdgas entstanden aus winzigen Lebewesen im Meer. Sie sanken auf den Grund, wurden zugedeckt und tief unten erhitzt. Das dauerte Millionen Jahre.</p><p>Diese Lebewesen hatten Kohlenstoff gespeichert. Verbrennen wir Öl und Gas, kommt er als Kohlendioxid in die Luft zurück, viel schneller, als er gespeichert wurde. Das erwärmt die Erde.</p><p>Entweicht Erdgas unverbrannt, wirkt es sogar noch stärker. Darum müssen Bohrungen und Leitungen dicht sein.</p><p>Nicht alles wird verbrannt: Auch Kunststoff, Medikamente und Farben macht man aus Öl.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1858', 'Konrad Hunäus', 'lässt bei Wietze in Niedersachsen bohren, wo Öl aus dem Boden sickert. Es gilt als die erste Bohrung in Deutschland, die Öl fand.'], ['1859', 'Edwin Drake', 'bohrt in Pennsylvania gezielt nach Öl und trifft es in rund 22 Metern Tiefe. Danach beginnt ein Ölrausch.'], ['1909', 'Howard Hughes senior', 'bekommt das Patent auf den Meißel mit Rollen. Damit kommt man erstmals gut durch harten Stein.'], ['1916', 'Ludger Mintrop', 'meldet in Deutschland das Verfahren an, mit künstlichen Erdbebenwellen in die Erde zu schauen.'], ['1925', 'Walter Trout', 'meldet die Pferdekopfpumpe zum Patent an.'], ['1947', 'Die Firma Stanolind', 'reißt in Kansas zum ersten Mal Gestein mit Flüssigkeit auf, um mehr Gas zu fördern.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Suchen: In Europa nutzt man für die meisten Messungen Rüttelwagen, seltener kleine Sprengungen (Wikipedia). Im Bild laufen die Wellen vieltausendfach verlangsamt.</li><li>Falle: Gas über Öl über Salzwasser ist die übliche Ordnung. Die Kuppel ist nur eine von mehreren Formen. In Wirklichkeit ist das Echobild viel undeutlicher, und viele Bohrungen finden nichts.</li><li>Ausbeute: Mit eigenem Druck kommen in Deutschland im Schnitt 18 % heraus, mit Wasser insgesamt rund 32 %. Mehr als die Hälfte erreicht man hier selten, in der Nordsee teils über 70 %.</li><li>Pumpe: üblich sind 2,5 bis 12 Hübe in der Minute. Der Kolben sitzt in Wirklichkeit oft über tausend Meter tief, hier steht er direkt unter der Pumpe.</li><li>Springquell: Heute fängt ein Ventil den Druck ab, damit nichts herausspritzt. Der Strahl im Bild zeigt, wie es früher war.</li><li>Fracking: Im Schiefer ist es in Deutschland seit 2017 verboten, erlaubt wären höchstens vier Probebohrungen (Bundesregierung, März 2026).</li><li>Die Poren sind stark vergrößert: Sandkörner messen oft nur Zehntelmillimeter. Farben und Größen sind erfunden.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let klang = false, alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (stufe === WAHL && Z.ph && bereit && S.uk >= 1.9 && !klang) { klang = true; if (trocken()) ton.ping(150, .7, .09, 'triangle', .6); else ton.gut(); } if (S.uk < 1.5) klang = false;
  if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('stelle').oninput = () => { ton.start(); ruf('rs', false); Z.x = +$('stelle').value / 100; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { void e; q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
