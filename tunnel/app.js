// Ablauf: Berg, Tunnelbohrmaschine, Rollen, Treffpunkt, Durchschlag, tiefstes Loch, Erdball. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { daneben, NAH, grad, TIEFST } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const SCHIEF = 9, Z = { ph: 0, w: SCHIEF, k: 0, fest: false }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'berg', zu: [0], text: ['57 Kilometer durch die Alpen: Wie bohrt man so einen Tunnel? Und wie tief kommt man nach unten?'], knopf: ['Zur Bohrmaschine'] },
  { wo: 'masch', zu: [0, 1, 2], dauer: [0, 8, 7], text: ['Die ganze Maschine ist rund 400 Meter lang. Hier siehst du nur ihren Kopf, aufgeschnitten.', 'Stützen klemmen sich im Fels fest. Der Kopf dreht sich und wird mit voller Kraft nach vorn gedrückt.', 'Dann lösen sich die Stützen, rücken nach und klemmen wieder. So läuft sie wie eine Raupe durch den Berg.'], knopf: ['Bohren', 'Nachrücken', 'Wie bricht der Stein?'], wer: ['Maschinen mit Rollen: James Robbins, 1950er Jahre', '', ''] },
  { wo: 'diske', zu: [0, 1], dauer: [0, 7], text: ['Die Rollen schneiden nicht. Sie drücken so stark auf den Fels, dass er reißt.', 'Die Risse zweier Rollen treffen sich, und ein ganzes Stück platzt ab. Das spart viel Kraft.'], knopf: ['Drücken', 'Von beiden Seiten'] },
  { wo: 'treffen', zu: [0] },
  { wo: 'messen', zu: [0, 1, 2, 3], dauer: [0, 7, 6, 6], blick: ['messen', 'messen', 'mtafel', 'mkreisel'], text: ['Draußen misst man die Eingänge mit Satelliten genau aus. Aber im Berg kommt ihr Signal nicht an.', 'Darum trägt man die Richtung mit Messgeräten Stück für Stück hinein, bis zu einer Tafel an der Maschine.', 'Sitzt der Punkt nicht in der Mitte, fährt die Maschine schief. Der Fahrer sieht das auf dem Bildschirm und lenkt nach.', 'Ein Kreisel prüft die Richtung. Er spürt, wie sich die Erde dreht, und zeigt auch tief im Berg genau nach Norden.'], knopf: ['In den Berg hinein', 'Und wenn sie schief fährt?', 'Stimmt die Richtung?', 'Durchschlag!'] },
  { wo: 'berg', von: 1, zu: [2], dauer: [9], text: ['Am Gotthard trafen sich die beiden Seiten 2010 auf 8 Zentimeter genau. Seit 2016 fahren dort Züge.'], knopf: ['Und nach unten?'] },
  { wo: 'tief', zu: [0] },
  { wo: 'erde', zu: [0], text: ['Bis zur Mitte der Erde sind es 6371 Kilometer. Wäre sie ein Apfel, hätte das tiefste Loch nicht einmal die Schale durchstochen.'], knopf: ['Zum Schluss'] },
], TREFF = 3, TIEF = 6, HOECHSTE = STUFEN.length - 1, regler = () => stufe === TREFF || stufe === TIEF;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#maschine': [1, 0], '#treffen': [3, 0], '#messen': [4, 0], '#tiefste-bohrung': [6, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const weg = () => abs(daneben(Z.w / 1000)), passt = () => stufe === TREFF ? weg() < NAH : Z.k >= TIEFST - .01 && abs((S.tk ?? 0) - Z.k) < .05;
function text() {
  if (stufe === TREFF) return fertig ? 'Getroffen! Ein winziger Winkel macht über so weite Strecken viele Meter aus. Wie bleibt man da auf Kurs?' : weg() < 3 ? 'Fast! Dreh noch ein klein wenig.' : 'Zwei Maschinen bohren aufeinander zu, jede über 28 Kilometer. Lenke die gelbe so, dass sie sich treffen!';
  if (stufe === TIEF) { const k = S.tk ?? 0; return fertig ? 'Schluss bei 12 262 Metern! Hier, auf der Halbinsel Kola, war es über 200 Grad heiß. Tiefer senkrecht hinunter kam noch niemand.' : k > 9 ? 'In Windischeschenbach in Bayern war bei 9101 Metern Schluss. In Russland kam man noch tiefer.' : k > 2.3 ? 'Je tiefer, desto heißer wird der Stein. Weiter!' : 'Nun senkrecht nach unten. Schiebe den Bohrer so tief, wie es geht!'; }
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (regler()) return [fertig ? stufe === TREFF ? 'Wie misst man das?' : 'Und bis zur Erdmitte?' : '']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
  return [d ? st().knopf[Z.ph] : '', d ? blau : ''];
}
let stand = '';
function zeige() {
  const e = $('eins'), n = $('noch'); let [t, nt = ''] = knoepfe(); if (!bereit) nt = ''; const neu = t || NB; if (e.textContent !== neu) seit = performance.now(); e.textContent = neu; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('rs').hidden = !regler() || !bereit; $('werte').hidden = !regler() || !bereit;
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(st().wer?.[Z.ph] || ''); } werte(); weit($('unten'), (stufe + Z.ph / st().zu.length) / STUFEN.length); platz();
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() {
  if (!regler()) return; const t = stufe === TREFF, k = S.tk ?? 0; setze('n1', t ? 'daneben' : 'Tiefe'); setze('n2', t ? 'Winkel' : 'Gestein'); setze('w1', t ? weg().toFixed(1).replace('.', ',') + NB + 'm' : round(k * 1000).toLocaleString('de-DE').replace('.', NB) + NB + 'm'); setze('w2', t ? (abs(Z.w) / 1000).toFixed(3).replace('.', ',') + '°' : round(grad(k)) + NB + '°C'); $('w1').style.color = passt() ? 'var(--gut)' : t ? 'var(--rot)' : ''; setze('sl', t ? 'Lenken' : 'Bohrer'); setze('so', t ? Z.w ? Z.w > 0 ? 'links' : 'rechts' : 'gerade' : Z.k.toFixed(1).replace('.', ',') + NB + 'km');
}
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0, e = $('stelle'); S.ziel = blick(n, p); fertig = zurueck && (n === TREFF || n === TIEF); Object.assign(Z, { ph: p, w: n === TREFF && !fertig ? SCHIEF : 0, k: n === TIEF && !fertig ? 0 : TIEFST, fest: fertig }); S.tk = Z.k; S.ts = undefined; if (n === TREFF) Object.assign(e, { min: -12, max: 12, step: 1, value: -Z.w }); else Object.assign(e, { min: 0, max: 123, step: 1, value: Z.k * 10 }); e.setAttribute('aria-label', n === TREFF ? 'Richtung der gelben Maschine' : 'Tiefe des Bohrers'); S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', (n === TREFF || n === TIEF) && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 90, 120, 0, 520, 140, 0, 200][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
  if (stufe >= HOECHSTE) return abschluss(); fliege(stufe + 1);
}
function noch() { if (!bereit) return; ton.start(); phase(Z.ph, true); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(st().wo); S.fahr(blick(stufe, Z.ph), 0); bereit = true; }
  if (Z.ph) return phase(Z.ph - 1, false); fliege(stufe - 1);
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie bohrt man durch den Fels, und wie tief?', antwort: 'Man drückt ihn kaputt, Stück für Stück.', punkte: [['bohrer', 'Rollen pressen so stark auf den Stein, dass er reißt und abplatzt.'], ['ziel', 'Gemessen wird so genau, dass sich zwei Seiten im Berg treffen.'], ['erde', 'Das tiefste Loch hat gut 12 Kilometer, zur Erdmitte sind es 6371.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', turm: '<path d="M10 42V10h10v32M26 42V18h12v24M6 42h36M10 18h10M10 26h10M10 34h10M26 26h12M26 34h12"/>', helm: '<path d="M8 30a16 16 0 0 1 32 0zM4 30h40M24 14v-4M20 36q4 6 8 0"/><circle cx="24" cy="22" r="4"/>' };
const THEMEN = [['weich', 'turm', 'Und in weichem Boden?'], ['fund', 'helm', 'Was fand man in der Tiefe?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ weich, fund, namen, belegt })[x.dataset.n](); }
function weich() { tafel('Und in weichem Boden?', '<p>Unter Städten und Flüssen liegt oft Sand, Ton und Wasser. Dort würde der Tunnel sofort einstürzen.</p><p>Darum steckt die Maschine in einem Stahlrohr, dem Schild. Vorn drückt sie mit Schlamm gegen den Boden, damit er nicht nachrutscht.</p><p>Hinten setzt sie Ringe aus Betonteilen ein. An ihnen stößt sie sich ab, um weiterzukommen. So entstehen die meisten U-Bahn-Tunnel, und oben merkt man fast nichts.</p>', 'Zur Auswahl', auswahl); }
function fund() { tafel('Was fand man in der Tiefe?', '<p>Auf der Halbinsel Kola bohrte man ab 1970, mehr als zwanzig Jahre lang. Niemand suchte Öl, man wollte die Erdkruste verstehen.</p><p>In etwa sieben Kilometern Tiefe erwartete man eine Schicht aus Basalt. Sie war nicht da. Dafür fand man im Stein Risse mit salzigem Wasser und winzige Versteinerungen.</p><p>Auch in Windischeschenbach in der Oberpfalz gab es tief unten Wasser in Rissen. Geplant waren dort 300 Grad und bis zu zwölf Kilometer. Es wurde schneller heiß als gedacht, und nach 9101 Metern ging 1994 auch das Geld zu Ende.</p><p>Die Bohrungen zeigen: Was weit unten liegt, weiß man erst, wenn man nachsieht. Für alles Tiefere horcht man auf die Wellen von Erdbeben.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1818', 'Marc Brunel und Thomas Cochrane', 'lassen sich in England den Schild patentieren, in dessen Schutz man graben kann. Ab 1825 baut Brunel damit den ersten Tunnel unter der Themse, sein Sohn Isambard hilft mit.'], ['1952', 'James Robbins', 'baut in den USA die erste moderne Tunnelbohrmaschine. Ab 1956 nimmt er nur noch Rollen.'], ['1970 bis 1992', 'Die Mannschaft auf Kola', 'bohrt das tiefste Loch der Welt. Viele Fachleute und Arbeiter waren beteiligt, kein Einzelner.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Gotthard-Basistunnel: 57,1 Kilometer lang, Durchschlag am 15. Oktober 2010, Abweichung 8 Zentimeter zur Seite und 1 Zentimeter in der Höhe (Wikipedia). In Wirklichkeit grub man von mehreren Stellen zugleich, einen Teil davon mit Sprengungen. Wir zeigen nur zwei Maschinen.</li><li>Maschinen: rund 400 Meter lang, 2700 Tonnen schwer, Bohrkopf etwa 9,5 Meter.</li><li>Stützen: Sie drücken meist seitlich gegen den Fels. Hier stehen sie oben und unten, damit man sie im Schnitt sieht.</li><li>Treffpunkt: Winkel und Abstand sind gerechnet, bei 28,55 Kilometern je Seite. Gezeichnet ist die Abweichung stark übertrieben.</li><li>Vermessung: Draußen legten die Fachleute ein Netz aus 20 festen Punkten an. Im Tunnel maßen sie alle 400 Meter neu (Leica Geosystems). Ein guter Kreisel zeigt die Richtung so genau, dass man nach einem Kilometer nur gut einen Zentimeter danebenliegt (Hersteller DMT). Im Bild stehen nur drei Messgeräte, und die Maschine fährt viel schiefer als in Wirklichkeit.</li><li>Tiefste Bohrung: Kola, 12 262 Meter, 1989. Es gibt längere Bohrungen nach Öl und Gas, sie verlaufen aber schräg und reichen nicht so tief hinunter.</li><li>Wärme: etwa 205 °C in 12 Kilometern auf Kola. Dazwischen haben wir eine gerade Linie gerechnet. In Windischeschenbach war es wärmer, rund 275 °C in 9,1 Kilometern.</li><li>Apfel: In einem Apfel mit 8 Zentimetern Durchmesser wäre das Loch 0,08 Millimeter tief.</li><li>Die Kontinente auf der Kugel sind erfunden, Farben auch.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (regler() && bereit && !fertig) { gut = passt() ? gut + dt : 0; if (gut > 1.2) { fertig = Z.fest = true; ton.gut(); } }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('stelle').oninput = () => { ton.start(); ruf('rs', false); const e = $('stelle'); if (fertig) e.value = stufe === TREFF ? -Z.w : Z.k * 10; else if (stufe === TREFF) Z.w = -e.value; else Z.k = min(TIEFST, e.value / 10); if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { void e; q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
