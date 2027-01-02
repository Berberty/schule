// Ablauf: Kohle wird Strom, dann dasselbe mit Gas. Gerüst (Fahrten, Zurück, Schilder, Tafeln) aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { nutz, anteilCO, GUT } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const Z = { ph: 0, L: .6, luftan: false, drei: false, echt: false, profi: false }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'werk', zu: [0], text: ['Links brennt Kohle und macht Wasser heiß. Rechts wird aus Dampf Strom. Folge der Kohle!'], knopf: ['Was passiert mit der Kohle?'], wer: ['Eines der ersten Kohlekraftwerke: Thomas Edison, New York, 1882'] },
  { wo: 'staub', zu: [0, 1], dauer: [0, 7], text: ['Beides ist gleich viel Kohle, links am Stück, rechts fein gemahlen. Was brennt schneller?', 'Feuer braucht Luft, und die kommt nur an die Oberfläche. Staub hat davon rund 300-mal so viel.'], knopf: ['Anzünden', 'In den Kessel blasen'] },
  { wo: 'kessel', zu: [0, 1, 2], dauer: [0, 5, 7], text: ['So ein Kessel verbrennt in jeder Sekunde 72 kg Kohle. So viel wiegt ungefähr ein Mensch.', 'Luft bläst den Staub hinein. Er verbrennt im Flug, und das heiße Abgas steigt nach oben.', 'Die Wände sind Rohre voller Wasser. Oben kommt Dampf heraus, 600 °C heiß und unter riesigem Druck.'], knopf: ['Feuer!', 'Wo ist das Wasser?', 'Das Feuer einstellen'], wer: ['', '', 'Kessel für so hohen Druck: Mark Benson, 1920er-Jahre'] },
  { wo: 'kessel', zu: [0] },
  { wo: 'turbine', zu: [0, 1], dauer: [0, 3], blick: ['turbine', 'gener'], text: ['Der Dampf drückt gegen die Schaufeln. Er dehnt sich dabei aus, darum werden die Räder immer größer.', 'Der Magnet dreht sich an den Spulen vorbei. Das schiebt Elektronen im Draht hin und her: Strom!'], knopf: ['Was hängt an der Welle?', 'Und der Dampf?'], wer: ['Dampfturbine mit vielen Rädern: Charles Parsons, 1884', 'Strom aus Magnet und Spule: Michael Faraday, 1831'] },
  { wo: 'konden', zu: [0], text: ['Kaltes Wasser kühlt den Dampf, bis er wieder flüssig ist. Dann geht er zurück in den Kessel.'], knopf: ['Und das Abgas?'] },
  { wo: 'rein', zu: [0, 1, 2, 3], dauer: [0, 6, 4, 4], blick: ['rein', 'rein', 'waesche', 'oben'], text: ['Blick von oben in den Filter: Das Abgas ist voller Asche. Noch strömt sie einfach hindurch.', 'Die Drähte laden die Asche elektrisch auf. Jetzt ziehen die Platten sie an, und sie bleibt dort kleben.', 'Dann regnet es Wasser mit Kalk. Der fängt das giftige Schwefeldioxid, und daraus wird Gips.', 'Kohlendioxid (CO₂) geht mitten hindurch und fliegt in die Luft. Es heizt das Klima auf.'], knopf: ['Spannung einschalten', 'Und der Schwefel?', 'Was bleibt übrig?', 'Wie viel wird Strom?'], wer: ['', 'Filter mit Hochspannung: Frederick Cottrell, um 1906', '', ''] },
  { wo: 'bilanz', zu: [0, 1], dauer: [0, 5], text: ['Das ist die ganze Wärme aus der Kohle, in 100 Teile geteilt. Wie viele davon werden Strom?', 'Nicht einmal die Hälfte, und das ist schon eines der besten Kohlekraftwerke. Geht es besser?'], knopf: ['Nachzählen', 'Mit Gas versuchen'] },
  { wo: 'gast', zu: [0, 1, 2], dauer: [0, 6, 6], blick: ['gast', 'brenn', 'gast'], text: ['Hier gibt es keinen Kessel. Vorn saugt die Maschine Luft an und presst sie dicht zusammen.', 'Gas verbrennt mitten in der dichten Luft. Das heiße Gas dehnt sich aus und drückt selbst auf die Schaufeln.', 'Der Verdichter vorn braucht viel Kraft, bis zu zwei Drittel. Nur der Rest treibt den Generator an.'], knopf: ['Gas anzünden', 'Wohin geht die Kraft?', 'Und das heiße Abgas?'], wer: ['Patent auf eine Gasturbine: John Barber, 1791', '', 'Erstes Kraftwerk damit: Neuenburg, Schweiz, 1939'] },
  { wo: 'gud', zu: [0, 1], dauer: [0, 7], text: ['Das Abgas ist noch rund 600 °C heiß. Das ist viel zu schade für den Schornstein!', 'Es kocht Wasser, und der Dampf treibt eine zweite Turbine. So gibt dasselbe Gas zweimal Strom.'], knopf: ['Die Wärme nutzen', 'Nachzählen'] },
  { wo: 'bilanz', zu: [0, 1], dauer: [0, 7], blick: ['drei', 'drei'], text: ['Wieder 100 Teile Wärme, dreimal. Welches Kraftwerk macht am meisten Strom daraus?', 'Zwei Turbinen hintereinander holen am meisten heraus: 61 von 100 Teilen werden Strom.'], knopf: ['Zählen', 'Und das CO₂?'] },
  { wo: 'co2', von: -1, zu: [0], dauer: [3], text: ['So viel CO₂ kostet eine Kilowattstunde Strom. Bei Gas ist es weniger als die Hälfte, aber nicht wenig.'], knopf: ['Zum Schluss'] },
], LUFT = 3, TURB = 4, HOECHSTE = STUFEN.length - 1;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#turbine': [TURB, 0], '#gas': [8, 0], '#gas-und-dampf': [9, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
function text() {
  if (stufe === LUFT) { const L = Z.L; return fertig && L >= GUT[0] && L <= GUT[1] ? 'Genau richtig! Alles verbrennt, und fast die ganze Wärme landet im Wasser.' : L < GUT[0] ? 'Zu wenig Luft! Die Kohle verbrennt nur halb. Es entsteht Ruß und giftiges Kohlenmonoxid. Gib mehr Luft!' : L > GUT[1] ? 'Zu viel Luft! Sie brennt nicht mit, wird nur heiß und trägt Wärme zum Schornstein hinaus.' : 'Gut so. Lass es kurz brennen!'; }
  if (stufe === TURB && Z.ph && Z.profi && !Z.echt) return 'So steht er im Kraftwerk: Der Magnet ist ein Elektromagnet. Außen liegen drei Wicklungen, jede liefert Strom.';
  if (stufe === TURB && Z.echt) return 'So schnell ist es wirklich: 25 Umdrehungen in jeder Sekunde. Die Elektronen schwingen dabei 50-mal hin und her.';
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (stufe === LUFT) return [fertig ? 'Dem Dampf folgen' : '']; const d = da(); let blau = ''; if (stufe === TURB && Z.ph) blau = Z.echt ? 'Zeitlupe' : 'Echtes Tempo'; else if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
  return [d ? st().knopf[Z.ph] : '', d ? blau : ''];
}
let stand = '';
function zeige() {
  const e = $('eins'), n = $('noch'); let [t, nt = ''] = knoepfe(); if (!bereit) nt = ''; const neu = t || NB; if (e.textContent !== neu) seit = performance.now(); e.textContent = neu; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('art').hidden = stufe !== TURB || !Z.ph || !bereit; for (const b of $('art').children) b.setAttribute('aria-pressed', (b.id === 'profi') === Z.profi);
  $('rs').hidden = $('werte').hidden = stufe !== LUFT || !bereit;
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(st().wer?.[Z.ph] || ''); } werte(); weit($('unten'), (stufe + Z.ph / st().zu.length) / STUFEN.length); platz();
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() {
  if (stufe !== LUFT) return; const p = round(100 * nutz(Z.L)), c = anteilCO(Z.L); setze('w1', p + NB + '%'); setze('w2', c > .6 ? 'sehr viel' : c > .02 ? 'viel' : 'fast nichts'); $('w1').style.color = p >= 94 ? 'var(--gut)' : p < 85 ? 'var(--rot)' : ''; $('w2').style.color = c > .02 ? 'var(--rot)' : 'var(--gut)'; setze('so', Z.L < GUT[0] ? 'zu wenig' : Z.L > GUT[1] ? 'zu viel' : 'richtig');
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0; S.ziel = blick(n, p); fertig = zurueck && n === LUFT; Object.assign(Z, { ph: p, L: fertig ? 1.2 : .6, luftan: n === LUFT, drei: n === 10, echt: false, profi: false }); S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; $('luft').value = Z.L * 100; ruf('rs', n === LUFT && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; Z.echt = Z.profi = false; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 180, 220, 0, 300, 0, 520, 420, 240, 320, 420][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
  if (stufe >= HOECHSTE) return abschluss(); fliege(stufe + 1);
}
function noch() { if (!bereit) return; ton.start(); if (stufe === TURB) { Z.echt = !Z.echt; return zeige(); } phase(Z.ph, true); }
function zurueck() {
  ton.start(); if (!$('karte').hidden) return zu(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(st().wo); S.fahr(blick(stufe, Z.ph), 0); bereit = true; }
  if (Z.ph) return phase(Z.ph - 1, false); fliege(stufe - 1);
}

// ---------- Tafeln ----------
let dann = null, amEnde = false;
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie wird aus Feuer Strom, und wie viel davon?', antwort: 'Die Hitze dreht eine Turbine.', punkte: [['flamme', 'Dampf oder heißes Gas treibt eine Turbine an.'], ['blitz', 'Ihr Magnet dreht sich an Spulen vorbei: Strom!'], ['anteil', 'Nur rund die Hälfte der Wärme wird Strom. CO₂ entsteht immer.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', waage: '<path d="M24 8v32M14 40h20M8 14l32 4M8 14l-5 12h10zM40 18l-5 12h10z"/>', atom: '<circle cx="24" cy="24" r="4"/><ellipse cx="24" cy="24" rx="19" ry="8"/><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(120 24 24)"/>' };
const THEMEN = [['warum', 'waage', 'Warum macht Gas weniger CO₂?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?'], ['kern', 'atom', 'Dasselbe mit Uran: das Kernkraftwerk']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ warum, namen, belegt, kern: () => { location.href = 'kernkraftwerk.html'; } })[x.dataset.n](); }
function warum() { tafel('Warum macht Gas weniger CO₂?', '<p>Kohle besteht fast nur aus Kohlenstoff. Verbrennt er, wird alles zu CO₂.</p><p>Erdgas ist vor allem Methan. An jedem Kohlenstoff hängen dort vier Wasserstoffe. Auch sie verbrennen und geben Wärme, aber daraus wird nur Wasser. Darum entsteht für dieselbe Wärme nur etwa 60 % des CO₂.</p><p>Dazu kommt die zweite Turbine: Sie holt aus derselben Wärme mehr Strom.</p><p><b>Aber:</b> Entweicht Erdgas unverbrannt aus Leitungen und Bohrlöchern, heizt es das Klima viel stärker auf als CO₂. In diesem Vergleich fehlt das.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1791', 'John Barber', 'bekommt in England ein Patent auf eine Gasturbine. Es gab noch kein Metall, das die Hitze aushielt.'], ['1831', 'Michael Faraday', 'bewegt einen Magneten an einer Spule und erzeugt so Strom.'], ['1882', 'Thomas Edison', 'eröffnet in New York eines der ersten Kraftwerke der Welt. Es verbrennt Kohle, noch mit Kolbendampfmaschinen.'], ['1884', 'Charles Parsons', 'baut eine Dampfturbine mit vielen Rädern hintereinander.'], ['um 1906', 'Frederick Cottrell', 'holt mit Hochspannung Staub und Nebel aus Abgasen.'], ['1920er', 'Mark Benson', 'entwickelt einen Kessel, in dem das Wasser unter sehr hohem Druck einmal durchläuft.'], ['1939', 'Brown, Boveri & Cie', 'baut in Neuenburg in der Schweiz die erste Gasturbine, die in einem Kraftwerk Strom liefert. Aurel Stodola prüft sie: 17 von 100 Teilen werden Strom.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Vorbild für die Zahlen zur Kohle ist Block 8 in Karlsruhe: 834 Megawatt, 46 % Wirkungsgrad, 600 °C, 275 bar (Wikipedia), 260 Tonnen Kohle je Stunde (Betreiber). Das Kraftwerk im Bild ist ein eigener, vereinfachter Entwurf.</li><li>Gas und Dampf: 61,5 % wurden 2016 in Düsseldorf gemessen, der Rekord liegt seit 2024 bei 64 %. Eine große Gasturbine allein schafft rund 40 %.</li><li>CO₂: selbst gerechnet aus den Werten des Umweltbundesamts für Steinkohle und Erdgas und den Wirkungsgraden 46 % und 61,5 %. Gezählt ist nur das Verbrennen, nicht Förderung und Transport.</li><li>Kohlenstaub: Körner von 0,07 Millimetern, verglichen mit einem Brocken von 2 Zentimetern. Die Oberfläche wächst dann auf das 290-Fache.</li><li>Luft im Feuer: einfache Rechnung. Fehlt Sauerstoff, entsteht Kohlenmonoxid, und das gibt nur gut ein Viertel der Wärme. Wie gut sich Staub und Luft mischen, haben wir angenommen.</li><li>Abgas: Echte Kraftwerke entfernen zusätzlich Stickoxide. Diese Anlage fehlt im Bild. Die Zahl der gelben Teilchen ist stark übertrieben, sonst sähe man kaum eines.</li><li>Gasturbine: Flamme bis etwa 1500 °C, Abgas je nach Maschine rund 600 bis 650 °C. „Bis zu zwei Drittel“ der Turbinenarbeit gehen in den Verdichter.</li><li>Größen, Farben und Abstände sind nicht maßstäblich. Alles läuft in Zeitlupe, nur „Echtes Tempo“ nicht.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (stufe === LUFT && bereit) { if (Z.L >= GUT[0] && Z.L <= GUT[1]) { gut += dt; if (gut > 1.5 && !fertig) { fertig = true; ton.gut(); } } else gut = 0; }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('luft').oninput = () => { ton.start(); ruf('rs', false); Z.L = +$('luft').value / 100; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
for (const b of $('art').children) b.onclick = () => { const p = b.id === 'profi'; if (!bereit || Z.profi === p) return; ton.start(); ton.ping(p ? 300 : 220, .9, .06, 'sine', p ? 1.6 : .7); Z.profi = p; S.fahr(p ? 'generP' : 'gener', 1.3); zeige(); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', () => { q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
