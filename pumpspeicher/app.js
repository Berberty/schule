// Ablauf: Wasser fällt und macht Strom, wird wieder hochgepumpt und speichert so Strom. Gerüst (Fahrten, Zurück, Schilder, Tafeln) aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { kW, kocher, fehler, hertz, BAND } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const Z = { ph: 0, h: 20, u: 0, lage: '', fehler: 0, fliesst: 0, pumpe: false }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'berg', zu: [0], text: ['Oben auf dem Berg liegt ein See, unten noch einer. Tief im Fels dazwischen steckt ein Kraftwerk.'], knopf: ['Wasser hinunterlassen'] },
  { wo: 'berg', von: 0, zu: [1], dauer: [5], text: ['Das Wasser stürzt durch den Stollen und dreht die Turbine. Sie treibt den Generator an: Strom!'], knopf: ['Warum muss der See so hoch liegen?'] },
  { wo: 'hoehe', zu: [0] },
  { wo: 'rad', zu: [0, 1, 2], dauer: [0, 7, 3], blick: ['rad', 'rad', 'gener'], text: ['Blick von oben in die Turbine. Das Wasser drückt mit aller Kraft, aber ringsum sind die Klappen zu.', 'Die Spirale lenkt das Wasser im Kreis. Es drückt gegen die Schaufeln, wird langsamer und fließt unten ab.', 'Oben auf derselben Welle sitzt der Generator: ein Magnet, der sich an Spulen vorbeidreht.'], knopf: ['Klappen öffnen', 'Was sitzt auf der Welle?', 'Geht das auch ohne Berg?'], wer: ['', 'Turbine mit diesem Rad: James B. Francis, um 1849', 'Strom aus Magnet und Spule: Michael Faraday, 1831'] },
  { wo: 'fluss', zu: [0, 1], dauer: [0, 7], blick: ['fluss', 'nabe'], text: ['Im Fluss fällt das Wasser nur wenige Meter. Dafür strömt sehr viel davon durch das Kraftwerk.', 'Mal führt der Fluss viel Wasser, mal wenig. Die Flügel drehen sich mit, damit sie immer gut passen.'], knopf: ['Die Turbine ansehen', 'Strom speichern'], wer: ['', 'Turbine mit verstellbaren Flügeln: Viktor Kaplan, 1913'] },
  { wo: 'berg', zu: [0], lage: 'mittag' },
  { wo: 'rad', zu: [1], von: 0, dauer: [4], blick: ['gener'], pumpe: true, text: ['Jetzt läuft alles rückwärts. Strom dreht den Generator als Motor, und das Rad drückt das Wasser den Berg hinauf.'], knopf: ['Es wird Abend'], wer: ['Große Anlagen zum Hochpumpen: Arthur Koepchen, 1930'] },
  { wo: 'berg', zu: [0], lage: 'abend' },
  { wo: 'bilanz', zu: [0, 1, 2], dauer: [0, 6, 6], text: ['Bekommt man allen Strom zurück? Hier sind 100 Teile Strom. Pumpe damit Wasser hinauf!', 'Reibung im Wasser und in der Pumpe kostet etwas. Der Rest wartet als Wasser im oberen See, so lange du willst.', 'Rund 80 Teile kommen zurück. Das Kraftwerk macht also keinen Strom dazu. Es hebt ihn nur auf.'], knopf: ['Hochpumpen', 'Zurückholen', 'Zum Schluss'] },
], HOEHE = 2, HOECHSTE = STUFEN.length - 1, lage = () => STUFEN[stufe].lage, regler = () => stufe === HOEHE || !!lage();
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#turbine': [3, 0], '#fluss': [4, 0], '#speicher': [5, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const passt = () => abs(Z.fehler) <= BAND;
function text() {
  if (stufe === HOEHE) return Z.h < 100 ? 'In jeder Sekunde fällt eine Badewanne voll Wasser herunter. Schieb den See höher!' : Z.h < 280 ? 'Mehr Höhe, mehr Kraft: Doppelt so hoch gibt doppelt so viel Strom. Geht noch mehr?' : 'Aus dieser Höhe bringt eine Badewanne je Sekunde rund 200 Wasserkocher gleichzeitig zum Kochen!';
  const l = lage(); if (l) { const f = Z.fehler; if (passt()) return fertig ? (l === 'mittag' ? 'Genau richtig! Der übrige Strom pumpt jetzt Wasser in den oberen See.' : 'Genau richtig! Das Wasser von heute Mittag macht jetzt Licht.') : 'Gut so. Halte es kurz!'; if (l === 'mittag') return f > 0 ? 'Mittags liefert die Sonne mehr Strom, als alle brauchen. Schalte die Pumpe ein, bis es passt!' : 'Zu viel gepumpt! Jetzt fehlt im Netz Strom. Nimm etwas zurück.'; return f < 0 ? 'Abends brauchen alle Strom, und die Sonne ist weg. Lass Wasser herunter, bis es reicht!' : 'Zu viel! So viel Strom braucht gerade niemand.'; }
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (regler()) return [fertig ? stufe === HOEHE ? 'In die Turbine schauen' : lage() === 'mittag' ? 'Wie kommt das Wasser hinauf?' : 'Kommt aller Strom zurück?' : '']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
  return [d ? st().knopf[Z.ph] : '', d ? blau : ''];
}
let stand = '';
function zeige() {
  const e = $('eins'), n = $('noch'); let [t, nt = ''] = knoepfe(); if (!bereit) nt = ''; const neu = t || NB; if (e.textContent !== neu) seit = performance.now(); e.textContent = neu; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('rs').hidden = stufe !== HOEHE || !bereit; $('rn').hidden = !lage() || !bereit; $('werte').hidden = !regler() || !bereit;
  document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(st().wer?.[Z.ph] || ''); } werte(); weit($('unten'), (stufe + Z.ph / st().zu.length) / STUFEN.length); platz();
}
const setze = (i, t) => { if ($(i).textContent !== t) $(i).textContent = t; };
function werte() {
  if (stufe === HOEHE) { setze('n1', 'Leistung'); setze('n2', 'Wasserkocher'); setze('w1', round(kW(Z.h)) + NB + 'kW'); setze('w2', String(kocher(Z.h))); setze('so', Z.h + NB + 'm'); $('w1').style.color = $('w2').style.color = ''; return; }
  if (!lage()) return; const f = Z.fehler, ok = passt(); setze('n1', 'Strom im Netz'); setze('n2', 'Netzfrequenz'); setze('w1', ok ? 'passt' : f > 0 ? 'zu viel' : 'zu wenig'); setze('w2', hertz(f).toFixed(2).replace('.', ',') + NB + 'Hz'); $('w1').style.color = ok ? 'var(--gut)' : 'var(--rot)'; $('w2').style.color = ok ? 'var(--gut)' : ''; setze('sn', Z.u < -.02 ? 'pumpt' : Z.u > .02 ? 'gibt Strom' : 'steht');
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0; S.ziel = blick(n, p); const l = s.lage || ''; fertig = zurueck && (n === HOEHE || !!l); Object.assign(Z, { ph: p, h: fertig ? 300 : 20, lage: l, u: fertig && l ? (l === 'mittag' ? -.7 : .8) : 0, fliesst: n === 1 ? 1 : 0, pumpe: !!s.pumpe }); Z.fehler = l ? fehler(l, Z.u) : 0; $('hoch').value = Z.h; $('netz').value = Z.u * 100; if (l) $('rn').querySelector('.schieb').classList.toggle('links', l === 'mittag'), $('rn').querySelector('.schieb span').textContent = l === 'mittag' ? 'pumpen' : 'Strom'; S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', n === HOEHE && !zurueck); ruf('rn', !!l && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 0, 0, 240, 300, 0, 200, 0, 420][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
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
const SCHLUSS = { frage: 'Wie macht ein See Strom und hebt ihn auf?', antwort: 'Mit Wasser, das oben auf dem Berg wartet.', punkte: [['rad', 'Stürzt es herunter, treibt es Turbine und Generator an.'], ['hinauf', 'Ist Strom übrig, pumpt man das Wasser wieder hinauf.'], ['anteil', 'Von 100 Teilen Strom kommen so rund 80 zurück.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', waage: '<path d="M24 8v32M14 40h20M8 14l32 4M8 14l-5 12h10zM40 18l-5 12h10z"/>', baum: '<path d="M24 44V26M24 6q-14 2-14 13t14 9q14 2 14-9T24 6zM24 34l8-7"/>' };
const THEMEN = [['gross', 'waage', 'Wie viel passt hinein?'], ['natur', 'baum', 'Gut oder schlecht für die Natur?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ gross, natur, namen, belegt })[x.dataset.n](); }
function gross() { tafel('Wie viel passt hinein?', '<p>Das größte Pumpspeicherwerk in Deutschland steht in Goldisthal in Thüringen. Sein oberer See fasst 12 Millionen Kubikmeter Wasser.</p><p>Das reicht, um rund 8 Stunden lang ungefähr so viel Strom zu liefern wie ein Kernkraftwerk. In Akkus wäre das die Ladung von etwa 140 000 Elektroautos.</p><p>Ein Kubikmeter Wasser, also eine Tonne, gibt aus 300 Metern Höhe trotzdem nur etwa drei Viertel einer Kilowattstunde. Darum müssen die Seen so groß sein.</p><p>Alle Pumpspeicher in Deutschland zusammen fassen rund 37 Gigawattstunden. An einem einzigen Tag verbraucht Deutschland mehr als 30-mal so viel.</p>', 'Zur Auswahl', auswahl); }
function natur() { tafel('Gut oder schlecht für die Natur?', '<p><b>Gut:</b> Im Betrieb verbrennt nichts, also entsteht dabei auch kein CO₂. Speicher helfen, Strom aus Sonne und Wind zu nutzen.</p><p><b>Schlecht:</b> Ein Stausee überschwemmt Land, manchmal ganze Dörfer. Für den Drei-Schluchten-Damm in China mussten über eine Million Menschen umziehen. Fische kommen an der Staumauer nicht vorbei und können in der Turbine sterben. Fischtreppen helfen nur zum Teil. In manchen Stauseen verfaulen Pflanzen, dabei entsteht Methan, und das heizt das Klima auf.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1831', 'Michael Faraday', 'bewegt einen Magneten an einer Spule und erzeugt so Strom.'], ['1838', 'Samuel Howd', 'bekommt in den USA ein Patent auf ein Rad, das von außen nach innen durchströmt wird.'], ['um 1849', 'James B. Francis', 'verbessert dieses Rad mit genauen Messungen. Nach ihm heißt die Francis-Turbine.'], ['1878', 'William Armstrong', 'lässt auf seinem Landsitz Cragside in England elektrisches Licht mit Wasserkraft leuchten.'], ['1913', 'Viktor Kaplan', 'bekommt ein Patent auf die Turbine mit verstellbaren Flügeln.'], ['1929 und 1930', 'Niederwartha und Herdecke', 'sind die ersten großen Pumpspeicherwerke in Deutschland. Das in Herdecke plante Arthur Koepchen.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Vorbild für die Zahlen ist das Pumpspeicherwerk Goldisthal: 1060 Megawatt, 12 Millionen Kubikmeter, 8,5 Gigawattstunden, gut 300 Meter Höhe, Maschinen im Berg (Wikipedia). Der Berg im Bild ist ein eigener, vereinfachter Entwurf.</li><li>Leistung: selbst gerechnet aus Wassermenge, Höhe und Erdanziehung. Turbine und Generator nutzen zusammen 90 %. Eine Badewanne sind hier 150 Liter, ein Wasserkocher braucht 2 Kilowatt.</li><li>Aus 100 Teilen Strom kommen bei Pumpspeichern meist 75 bis 80 zurück. Wir zeigen 80. Dass die Verluste sich gleich auf Hinweg und Rückweg verteilen, ist vereinfacht.</li><li>Netz: Ist zu viel Strom da, steigt die Frequenz, fehlt Strom, sinkt sie. 3000 Megawatt Unterschied machen in Europa etwa 0,2 Hertz aus. In Wirklichkeit gleichen viele Kraftwerke gemeinsam aus, nicht eines allein.</li><li>Bei kleinen Fehlern im Netz flackert zu Hause kein Licht. Wir zeigen es, damit man den Mangel sieht.</li><li>Der Generator ist das Modell aus dem Kernkraftwerk. Ein echter Wasserkraftgenerator ist breiter und hat mehr Pole, weil sich das Rad langsamer dreht.</li><li>Manche Pumpspeicher haben eine eigene Pumpe und eine eigene Turbine. Hier macht ein Rad beides.</li><li>Größen und Abstände sind nicht maßstäblich. Alles läuft in Zeitlupe.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (regler() && bereit && !fertig) { const ok = stufe === HOEHE ? Z.h >= 280 : passt(); gut = ok ? gut + dt : 0; if (gut > (stufe === HOEHE ? .6 : 1.5)) { fertig = true; ton.gut(); } }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('hoch').oninput = () => { ton.start(); ruf('rs', false); Z.h = +$('hoch').value; zeige(); };
$('netz').oninput = () => { ton.start(); ruf('rn', false); Z.u = +$('netz').value / 100; Z.fehler = fehler(Z.lage || 'mittag', Z.u); if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', () => { q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
