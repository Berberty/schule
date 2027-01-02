// Ablauf: Zelle, Schichten, laden, Lampe betreiben, bei Frost laden, brennender Akkupack, wieder draußen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Pack, FEST, N, MITTE } from './physik.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, geschafft = false, blende = null, warm = false, stoppte = false;
const Z = { q: 0, ziel: 0, dauer: 10, lauf: false, kalt: false, lampe: false, pack: new Pack(), decke: false };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel
// stufe: 0 Zelle, 1 Schichten, 2 laden, 3 Lampe, 4 Frost, 5 Akkupack, 6 wieder draußen; freiwillig: 7 Waage, 8 Eisenphosphat, 9 Altern, 10 Festkörper
const WO = ['zelle', 'schichten', 'gitter', 'gitter', 'gitter', 'pack', 'zelle', 'waage', 'gitter', 'gitter', 'gitter'], THEMEN = [[7, 'Warum gerade Lithium?'], [8, 'Welche Sorten gibt es?'], [9, 'Warum altert ein Akku?'], [10, 'Ganz ohne Flüssigkeit?']], gesehen = new Set(), RASCH = 11;      // RASCH: Zeitraffer im Akkupack, vor der Entscheidung langsamer, damit Zeit zum Lesen bleibt

// ---------- Bedienteile ----------
let satzJetzt = $('satz').firstElementChild.textContent; const ANFANG = satzJetzt;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
let herkunft = 6;                                                                // von hier aus ging es in die Vertiefung, dorthin führt Zurück
function textTiefer() {
  if (stufe === 7) return Z.wiegen ? 'Lithium ist das leichteste Metall. Für dieselbe Ladung braucht man dreimal so viel Natrium und 15-mal so viel Blei.' : 'Drei Metalle, die gleich viel Ladung liefern können. Was wiegen sie?';
  if (stufe === 8) return Z.sorte ? 'Eisenphosphat ist fest verstrebt und behält seinen Sauerstoff auch in der Hitze. Dafür speichert es weniger.' : Z.heiss ? 'In großer Hitze gibt dieses Metalloxid Sauerstoff ab. Das heizt einen Brand weiter an.' : 'Rechts steckt ein Metalloxid mit Nickel, Mangan und Kobalt. Was macht Hitze damit?';
  if (stufe === 9) return Z.alter < .1 ? 'Auf dem Kohlenstoff bildet sich eine dünne Schutzschicht. Lass den Akku älter werden!' : Z.alter < .85 ? 'Die Schicht wächst langsam weiter und hält Lithium fest. Immer weniger Ionen wandern.' : 'Fehlt rund ein Fünftel, gilt der Akku fürs Auto als verbraucht. Hitze und dauernd volles Laden beschleunigen das.';
  return Z.riss ? 'Aber Lithium kann als Nadel durch Risse wachsen, und fester Kontakt reißt leicht ab. Ende 2026 gibt es damit nur Testautos.' : Z.fest ? 'Nun leitet ein fester Stoff die Ionen. Statt Kohlenstoff genügt reines Lithium: mehr Energie auf weniger Platz.' : 'Die Flüssigkeit kann brennen. Ersetze sie durch einen festen Stoff!';
}
function knopfTiefer() {                                                        // [gelb, blau]
  const w = 'Zur Auswahl';
  if (stufe === 7) return Z.wiegen ? [w, 'Wiederholen'] : ['Auf die Waage']; if (stufe === 8) return Z.sorte ? [w, 'Wiederholen'] : [Z.heiss ? 'Eisenphosphat einsetzen' : 'Erhitzen']; if (stufe === 9) return Z.alter >= .85 ? [w] : ['']; return Z.riss ? [w, 'Wiederholen'] : [Z.fest ? 'Wo hakt es noch?' : 'Fest statt flüssig'];
}
function losTiefer() {
  if (stufe === 7 && !Z.wiegen) Z.wiegen = 1; else if (stufe === 8 && !Z.heiss) Z.heiss = 1; else if (stufe === 8 && !Z.sorte) Z.sorte = 1; else if (stufe === 10 && !Z.fest) Z.fest = 1; else if (stufe === 10 && !Z.riss) Z.riss = 1; else return auswahl();
  ton.ping(420, .3, .1, 'triangle', 1.5); zeige();
}
function text() {
  const p = Z.pack; if (stufe > 6) return textTiefer();
  if (stufe === 5) {
    if (!p.defekt) return '19 Zellen in einem Akkupack. Die mittlere ist beschädigt und wird von selbst heiß.';
    if (geschafft) return `Aufgehalten! ${19 - p.durch} Zellen sind heil geblieben. Echte Akkus kühlt die Feuerwehr viele Stunden, weil sie neu aufflammen können.`;
    if (p.durch === 19) return 'Alle Zellen sind ausgebrannt. Nur Kühlen hätte die Kette unterbrochen.';
    if (p.wasser) return 'Wasser löscht nicht nur, es trägt die Hitze fort. Kühle, bis keine Zelle mehr heiß ist!';
    if (stoppte) return 'Zu früh aufgehört! Innen ist es noch heiß, das Feuer kommt zurück.';
    if (Z.decke) return 'Die Flammen sind weg. Doch die Hitze entsteht innen, ganz ohne Luft, und springt weiter über.';
    return p.heiss < 105 ? 'In der Lupe: Noch hält die Trennfolie die beiden Speicher auseinander.' : p.durch < 1 || p.vorrat[MITTE] > .6 ? 'Ab etwa 130 °C schmilzt die Trennfolie. Die Speicher berühren sich: Kurzschluss!' : 'Die Zelle heizt sich selbst immer weiter auf und steckt ihre Nachbarn an. Wie hältst du das auf?';
  }
  return [ANFANG, 'Zwei Speicher für Lithium: Kohlenstoff und Metalloxid. Eine Flüssigkeit tränkt alles, auch die Trennfolie.',
    Z.lauf ? 'Das Ladegerät pumpt Elektronen außen herum. Innen schwimmen die Ionen durch die Flüssigkeit mit.' : geschafft ? 'Voll! Das Lithium steckt jetzt zwischen den Kohlenstoffschichten. Von dort will es zurück.' : 'Lithium-Ionen sind Atome, denen ein Elektron fehlt. Noch stecken alle rechts. Lade den Akku!',
    geschafft ? 'Leer. Aber nichts ist verbraucht, das Lithium ist nur umgezogen. Darum kann man wieder laden.' : 'Durch die Flüssigkeit kommen nur Ionen. Elektronen müssen außen herum, durch die Lampe: Das ist der Strom!',
    warm ? geschafft ? 'Bei 20 °C finden alle ihren Platz. Darum bremst die Elektronik in Handy und Auto das Laden bei Frost.' : 'Dasselbe bei 20 °C: Die Ionen schlüpfen leicht zwischen die Schichten.' : geschafft ? 'Einige Ionen wurden außen zu Metall. Sie fehlen künftig, der Akku speichert weniger.' : 'Bei Frost streifen die Ionen ihre Hülle aus Flüssigkeit nur langsam ab. Vor dem Kohlenstoff gibt es Stau.',
    '', 'Innen schwimmen Ionen, außen arbeiten Elektronen. Hinein und zurück, oft über tausendmal.'][stufe];
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erste Zelle nach diesem Bauplan: Akira Yoshino, 1985', 1: 'Speicher aus Schichten: Stanley Whittingham, 1970er-Jahre', 2: 'Lithium im Kohlenstoff: Rachid Yazami, um 1980', 3: 'Metalloxid als Speicher: John Goodenough, 1980', '8s': 'Eisenphosphat: Akshaya Padhi und John Goodenough, 1997' };
function zeige() {
  const e = $('eins'), n = $('noch'), p = Z.pack; let t = ['Hineinfliegen', 'Bis zu den Atomen', geschafft ? 'Lampe einschalten' : 'Laden', 'Bei Frost schnell laden', warm ? 'Und wenn ein Akku brennt?' : 'Dasselbe bei 20 °C', '', 'Zum Schluss'][stufe], nt = '', da = !Z.lauf || stufe > 6; if (stufe > 6) [t, nt = ''] = knopfTiefer();
  if (stufe === 2 && geschafft || stufe === 3 && geschafft || stufe === 4 && geschafft && warm) nt = 'Wiederholen'; if (stufe === 0) nt = 'Themen';
  if (stufe === 5) { da = true; if (!p.defekt) t = 'Beobachten'; else if (geschafft) { t = 'Was tun, wenn es brennt?'; nt = 'Wiederholen'; } else if (p.durch === 19) t = 'Noch einmal versuchen'; else if (p.wasser) { t = ''; nt = 'Wasser stoppen'; } else if (p.durch >= 2 || stoppte || Z.decke) { t = 'Mit viel Wasser kühlen'; if (!Z.decke) nt = 'Flammen ersticken'; } else t = ''; }
  if (!bereit) { nt = ''; } if (e.textContent !== t) seit = performance.now(); e.textContent = t || '\u00a0'; e.hidden = !t && !!nt; e.style.visibility = da && t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit);
  $('ladung').hidden = stufe < 2 || stufe > 4 || !bereit; $('feuer').hidden = stufe !== 5 || !bereit; $('altern').hidden = stufe !== 9 || !bereit; $('sorte').hidden = stufe !== 8 || !bereit; if (stufe === 8) { $('sv').textContent = Z.sorte ? '3,2\u00a0V' : '3,7\u00a0V'; $('se').textContent = `bis ${Z.sorte ? 200 : 300}${NB}Wh`; } document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(WER[stufe === 8 && Z.sorte ? '8s' : stufe]); } werte(); weit($('unten'), stufe < 7 ? stufe / 6 : null); platz();
}
function werte() {
  if (stufe > 1 && stufe < 5) { const kalt = Z.kalt && stufe === 4, v = kalt ? min(Z.q, 1 - FEST.length / N) : Z.q; $('lw').textContent = `${round(v * 100)}${NB}%`; $('balken').style.width = v * 100 + '%'; $('grad').textContent = stufe === 4 ? (Z.kalt ? `−10${NB}°C, stark übertrieben` : `20${NB}°C`) : Z.lampe ? 'Ladung sinkt' : 'Ladung'; }
  if (stufe === 5) { const p = Z.pack, m = Math.floor(p.t / 60); $('tw').textContent = `${round(p.heiss / 10) * 10}${NB}°C`; $('zw').textContent = `${p.durch} von 19`; $('uw').textContent = `${m}:${String(Math.floor(p.t % 60)).padStart(2, '0')}${NB}min`; }
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Flug von einer Größe zur nächsten: Das alte Bild wächst oder schrumpft weiter, während es im neuen aufgeht ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: .55, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const HIN = { zelleschichten: ['folieNah', 'schichtenWeit', 1.9], schichtengitter: ['trennNah', 'gitterWeit', 1.7], gitterpack: ['gitterFern', 'packNah', 1.3], packzelle: ['packNah', 'zelle', 1.2] };      // letzter Blick der alten Stufe, erster der neuen, Dauer
function richte(n) {                                                             // Ausgangslage einer Stufe
  geschafft = warm = stoppte = false; if (n > 6) gesehen.add(n); Object.assign(Z, { tiefer: n > 7 ? n : 0, wiegen: 0, sorte: 0, heiss: 0, alter: 0, fest: 0, riss: 0, hin: 1, q: n === 3 ? 1 : 0, lauf: false, kalt: n === 4, lampe: n === 3, decke: false }); Z.pack.neu(); S.packLeeren(); S.wg = S.tR = 0; for (const i of ['tS', 'tH', 'tF']) S[i] = 0; $('alt').value = 0; $('ao').textContent = `100${NB}%`; $('alt').classList.add('ruft'); $('altern').querySelector('.schieb').hidden = false;
}
function starte(ziel, dauer) { Object.assign(Z, { ziel, dauer, lauf: true }); geschafft = false; zeige(); }
function fliege(n) {
  plan = []; bereit = false; if (n < 7) amEnde = false; const vor = n > stufe, alt = stufe; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const a = WO[alt], b = WO[n], ruhe = b, an = () => { bereit = true; zeige(); if (vor && n === 3) starte(0, 11); if (vor && n === 4) starte(1, 13); };
  if (a === b) { if (n > 6 || alt > 6) schnitt(b, ruhe, null); richte(n); if (!vor && n === 3) Object.assign(Z, { q: 0 }), geschafft = true; if (!vor && n === 2) Object.assign(Z, { q: 1 }), geschafft = true; S.fahr(ruhe, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 220 : 520, 1.6, .06, 'sine', vor ? 2.4 : .42); const h = HIN[a + b] || (HIN[b + a] && [HIN[b + a][1], HIN[b + a][0], HIN[b + a][2]]) || [a, b, .3], weg = a === 'gitter' && b === 'pack' || a === 'pack' && b === 'zelle';
  S.fahr(h[0], h[2]); spaeter(h[2], () => { schnitt(b, h[1], h[2] < .5 ? null : weg ? false : vor); richte(n); if (!vor && n === 4) { Z.kalt = false; Z.q = 1; warm = geschafft = true; } S.fahr(ruhe, 1.6); spaeter(1.6, an); });
  if (h[2] > .5) satz(vor ? ['', 'Hinein in die aufgewickelten Folien …', 'Immer tiefer, bis zu den Atomen …', '', '', 'Zurück in die große Welt …', 'Und wieder hinaus …'][n] : 'Wieder ein Stück zurück …'); zeige();
}
function fertig() { Z.lauf = false; geschafft = true; ton.gut(); zeige(); }
function los() {
  if (!bereit || Z.lauf && stufe < 7) return; ton.start(); const p = Z.pack; if (stufe > 6) return losTiefer(); if (stufe === 6) return abschluss();
  if (stufe === 2 && !geschafft) return starte(1, 11); if (stufe === 4 && !warm) { warm = true; bereit = false; geschafft = false; Z.ruecklauf = true; return zeige(); }
  if (stufe === 5) { if (!p.defekt) { p.defekt = true; return zeige(); } if (geschafft) return verhalten(); if (p.durch === 19) { richte(5); return zeige(); } p.wasser = true; stoppte = Z.decke = false; return zeige(); }
  fliege(stufe + 1);
}
function noch() {
  if (!bereit) return; ton.start(); const p = Z.pack; if (stufe === 0) { herkunft = 0; amEnde = false; return auswahl(); } if (stufe > 6) { richte(stufe); return zeige(); } if (stufe === 2) { Z.q = 0; return starte(1, 11); } if (stufe === 3) { Z.q = 1; return starte(0, 11); } if (stufe === 4) { richte(4); return starte(1, 13); }
  if (stufe === 5) { if (geschafft) { richte(5); return zeige(); } if (p.wasser) { p.wasser = false; stoppte = true; return zeige(); } if (p.durch < 1) return; Z.decke = true; zeige(); }
}
function zurueck() { ton.start(); if (!$('karte').hidden) return ($('karte').querySelector('[data-s=zurueck]') || { click: zu }).click(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(WO[stufe]); Z.ruecklauf = false; S.fahr(WO[stufe], 0); } fliege(stufe > 6 ? herkunft : stufe - 1); }

// ---------- Tafeln ----------
let dann = null, amEnde = false;
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie speichert ein Akku Strom?', antwort: 'Lithium wandert hin und her.', punkte: [['schichten', 'Beim Laden schlüpft es zwischen die Kohlenstoffschichten.'], ['blitz', 'Beim Entladen wandert es zurück. Die Elektronen müssen außen herum: Strom!'], ['flamme', 'Brennt ein Akku: raus, Tür zu, 112.']], mehr: [['mehr', 'Tiefer gehen'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; herkunft = 6; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(stufe > 6 ? () => fliege(6) : null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else ($('noch').hidden ? $('eins') : $('noch')).focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.classList.remove('ende'); k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = {                                                                  // eigene Zeichen, 48 Einheiten breit
  dick: '<rect x="13" y="6" width="22" height="36" rx="4"/><path d="M13 14Q4 24 13 34M35 14q9 10 0 20"/>', raus: '<path d="M8 42V7h17v35M8 42h30"/><path d="M20 24h.1M28 24h13M36 18l6 6-6 6"/>', tuer: '<path d="M11 42V7h22v35M6 42h34M28 25h.1"/>', ruf: '<path d="M12 8l6-2 4 9-5 4q3 8 11 11l4-5 9 4-2 6q-3 5-9 4Q12 33 9 16q0-6 3-8z"/>', weit: '<path d="M5 34v-7l4-9h13l5 9v7zM5 34h22"/><circle cx="10" cy="35" r="3"/><circle cx="22" cy="35" r="3"/><path d="M31 14h12M38 9l5 5-5 5"/>', nass: '<path d="M24 6q13 17 13 25a13 13 0 01-26 0Q11 23 24 6z"/>',
}; const z4 = (b, t) => `<li><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></li>`;
function verhalten() {
  tafel('Wenn ein Akku brennt', `<h3>Handy, Powerbank, E-Bike</h3><ul class="zeichen">${z4('dick', '<b>Warnzeichen:</b> aufgebläht, ungewöhnlich heiß, riecht oder zischt. Nicht mehr laden, nicht mehr benutzen.')}${z4('raus', '<b>Raus.</b> Der Rauch ist giftig.')}${z4('tuer', '<b>Tür zu.</b> Das hält Rauch und Feuer auf.')}${z4('ruf', '<b>112.</b> Sag dazu: „Ein Akku brennt.“')}</ul><h3>Elektroauto</h3><ul class="zeichen">${z4('weit', '<b>Anhalten, alle raus, weit weg.</b> Nicht selbst löschen.')}${z4('nass', '<b>112.</b> Die Feuerwehr kühlt mit sehr viel Wasser, oft stundenlang, und beobachtet das Auto noch lange danach.')}</ul><p>Es gibt keine Hinweise, dass Elektroautos häufiger brennen als andere. Akkus nie öffnen, nie in den Hausmüll werfen.</p>`, 'Weiter', () => fliege(6));
}
const TB = { 7: '<path d="M10 30h28l4 10H6zM18 16h12v14H18z"/>', 8: '<path d="M24 5l15 9v19l-15 10L9 33V14zM9 14l15 9 15-9M24 23v20"/>', 9: '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 6"/>', 10: '<path d="M24 5c8 10 12 16 12 23a12 12 0 0 1-24 0c0-7 4-13 12-23zM7 7l34 36"/>' };
function auswahl() {                                                            // freiwillige Vertiefung, überall einsteigen
  tafel('Tiefer gehen', `<div class="bilder themen">${THEMEN.map(([n, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${TB[n]}</svg><span>${t}</span>${gesehen.has(n) ? '<i>✓ gesehen</i>' : ''}</button>`).join('')}</div>`, amEnde ? 'Zum Abschluss' : 'Schließen');
  const k = $('karte'), b = Object.assign(document.createElement('button'), { textContent: 'Was ist belegt?' }); const e = Object.assign(document.createElement('button'), { textContent: 'Wer hat es erfunden?' }); k.querySelector('.reihe').prepend(e, b); b.onclick = belegt; e.onclick = erfinder; for (const x of k.querySelectorAll('.themen button')) x.onclick = () => { if (stufe < 7) herkunft = stufe; dann = () => fliege(+x.dataset.n); zu(); };
}
const ERFINDER = [
  ['1970er', 'Stanley Whittingham', 'lässt Lithium zwischen die Schichten eines Kristalls wandern. Sein Akku hat noch eine Seite aus reinem Metall.'],
  ['1980', 'John Goodenough und Mitarbeiter', 'finden ein Metalloxid, das viel mehr Spannung liefert.'],
  ['1980', 'Rachid Yazami', 'zeigt, dass Lithium in Graphit hinein- und wieder hinausgeht. So arbeiten die meisten Akkus heute.'],
  ['1985', 'Akira Yoshino', 'baut die erste Zelle, in der auf beiden Seiten nur Ionen wandern. Das macht sie viel sicherer.'],
  ['1997', 'Akshaya Padhi, John Goodenough und Mitarbeiter', 'beschreiben den Akku mit Eisenphosphat.'],
  ['2019', 'Nobelpreis für Chemie', 'an Whittingham, Goodenough und Yoshino. Yazami ging leer aus, denn höchstens drei dürfen ihn teilen.'],
];
const erfinder = () => tafel('Wer hat es erfunden?', namen(ERFINDER), 'Zur Auswahl', auswahl);
function belegt() {
  tafel('Was ist belegt?', `<ul><li>Zwischen den Kohlenstoffschichten sind 0,335 Millionstel Millimeter Platz, mit Lithium 0,370. Der Kohlenstoff quillt also um rund ein Zehntel, auch hier im Bild. Voll beladen kommt ein Lithium auf sechs Kohlenstoffatome.</li><li>Die Flüssigkeit heißt Elektrolyt: ein brennbares Lösungsmittel mit gelöstem Lithiumsalz. In Wirklichkeit ist sie fast farblos, und viel mehr Moleküle füllen jeden Zwischenraum. In Festkörperakkus, an denen viele Firmen arbeiten, ersetzt ein fester Stoff die Flüssigkeit.</li><li>Alle Schichten zusammen sind rund ein Viertel Millimeter dick, wie drei Haare. Kupfer und Aluminium sind je 10 bis 20 Tausendstel Millimeter dünn, die Speicherschichten rund 100.</li><li>Laden bei Kälte oder mit zu viel Kraft kann Lithium als Metall abscheiden. Beim einzelnen Laden ist es viel weniger als hier gezeigt.</li><li>Im Akkupack: Ab rund 100 °C zersetzen sich erste Schutzschichten, ab rund 130 °C schmilzt die Trennfolie, darüber gibt das Metalloxid Sauerstoff ab. Die Ausbreitung ist gerechnet, mit angenommenen Werten und im Zeitraffer.</li><li>Deutscher Feuerwehrverband und Unfallversicherung (DGUV) empfehlen Wasser, weil es kühlt. Pulver, Kohlendioxid und Sand kühlen zu wenig. Mehrere oder größere Akkus sind Sache der Feuerwehr.</li><li>Vereinfacht: 24 Ionen statt unzähliger, die Abstände sind stark verkürzt. Das Lithium im Metalloxid ist ebenfalls geladen, Elektronen siehst du nur unterwegs. Es gibt mehrere Sorten Metalloxid und auch Eisenphosphat.</li><li>Gewichte aus den Atommassen: Für dieselbe Ladung wie 1 kg Lithium braucht man 3,3 kg Natrium oder 14,9 kg Blei. Im Blei gibt jedes Atom zwei Elektronen ab. Ganze Akkus unterscheiden sich weniger stark.</li><li>Energie je Kilogramm: Spitzenwerte einzelner Zellen, gerundet. Eisenphosphat steckte 2025 weltweit in rund der Hälfte aller Akkus für Elektroautos.</li><li>Altern: Die wachsende Schutzschicht ist eine Hauptursache, dazu kommen Risse in den Körnern.</li><li>Festkörperakkus: Stand Dezember 2026. Wir haben kein Auto gefunden, das Kunden damit schon fahren. Zu kaufen gibt es bisher halbfeste Akkus, die noch etwas Flüssigkeit enthalten.</li><li>Zellen und Farben sind frei gestaltet.</li></ul>`, 'Schließen');
}
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt button') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, stand = '';
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (Z.ruecklauf) { Z.q = max(0, Z.q - dt / 1.2); if (!Z.q) { Z.ruecklauf = false; Z.kalt = false; bereit = true; starte(1, 9); } werte(); }
  if (stufe > 7 && bereit) {                                                    // Vertiefung: ständig laden und entladen, in der Hitze steht alles still
    Z.lauf = !Z.heiss; if (Z.lauf) { Z.q = max(0, min(1, Z.q + Z.hin * dt / 9)); if (Z.q === 1) Z.hin = -1; if (!Z.q) Z.hin = 1; Z.lampe = Z.hin < 0; }
  } else if (Z.lauf) { const v = Z.q; Z.q = v < Z.ziel ? min(Z.ziel, v + dt / Z.dauer) : max(Z.ziel, v - dt / Z.dauer); if (Math.floor(v * N) !== Math.floor(Z.q * N)) ton.ping(Z.lampe ? 520 : 390 + Z.q * 260, .12, .05, 'sine', 1.2); werte(); if (Z.q === Z.ziel) fertig(); }
  const p = Z.pack; if (stufe === 5 && p.defekt && bereit && !geschafft && $('karte').hidden) { const v = p.durch; if (p.durch < 19 || p.heiss > 60) p.schritt(dt * (!p.durch ? p.heiss < 105 ? 7 : 2.2 : p.vorrat[MITTE] > .6 ? 1.5 : p.durch > 1 && !Z.decke && !p.wasser && !stoppte ? 2 : Z.decke ? 5 : RASCH)); if (p.durch > v) { ton.zisch(); if (stoppte) zeige(); } if (p.wasser && p.heiss < 60 && p.durch < 19) { geschafft = true; ton.gut(); } const s = `${p.heiss < 105}${p.vorrat[MITTE] > .6}${min(2, p.durch)}${p.durch === 19}${geschafft}`; if (s !== stand) { stand = s; zeige(); } werte(); }
  if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt);
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'); for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); if (n.startsWith('Lithium-Ion')) w.style.color = '#ff9cc0'; if (n.startsWith('Elektron')) w.style.color = '#9bd0ff'; feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max(F.x + b, min(F.x + F.w - b, o.tx)), y = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), dx = x - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function lupe() {                                                               // Lupe oben links in der freien Fläche, eine Linie zeigt auf die beschädigte Zelle
  const p = Z.pack, da = stufe === 5 && bereit && p.defekt && p.durch < 2 && !Z.decke && !p.wasser && !stoppte && $('karte').hidden, e = $('lupe'), l = $('strahl'); e.hidden = l.hidden = !da; if (!da) return; const g = round(max(118, min(210, min(F.w * .4, F.h * .42)))), x = F.x + 12 + g / 2, y = max(F.y + 4, 52) + g / 2, z = S.ort(0, 2.8, 0), w = Math.atan2(z.y - y, z.x - x);
  S.lupe(Z, x, y, g); e.style.cssText = `width:${g}px;height:${g}px;transform:translate(${x - g / 2}px,${y - g / 2}px)`; l.style.width = max(0, hypot(z.x - x, z.y - y) - g / 2) + 'px'; l.style.transform = `translate(${x + Math.cos(w) * g / 2}px,${y + Math.sin(w) * g / 2}px) rotate(${w}rad)`;
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); lupe(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('alt').oninput = () => { const v = Z.alter; Z.alter = +$('alt').value / 100; $('ao').textContent = `${round(100 - 20 * Z.alter)}${NB}%`; $('alt').classList.remove('ruft'); $('altern').querySelector('.schieb').hidden = true; if ((v < .1) !== (Z.alter < .1) || (v < .85) !== (Z.alter < .85)) zeige(); };
$('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', () => { q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
