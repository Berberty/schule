// Ablauf: pulsierenden Stern finden, Takt und Helligkeit, Andromeda hinausschieben, Raum dehnen, von woanders schauen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim as fort } from './schluss.js';
import { Weiter } from './weiter.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import * as C from './takt.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, pow, log10 } = Math, NB = '\u00a0', ton = new Ton(), zahl = n => String(round(n)).replace(/\B(?=(\d{3})+$)/g, NB);
let S, stufe = 0, uhr = 0, seit = 0, frei = null; const F = { x: 0, y: 0, w: 1, h: 1 };
const Z = { nacht: 0, mly: .03, raum: 1, heim: 0, weg: 0 }, fertig = {}; let weiteste = 0, falsch = 0, blink = 0, wahl = null;
const GESUCHT = 1, lj = m => m < .95 ? zahl(round(m * 100) * 10) + NB + '000' : m.toFixed(1).replace('.', ',') + NB + 'Mio.';

// ---------- Die Stufen ----------
const STUFEN = [
  { id: 'finden', text: () => fertig.finden ? 'Gefunden! Dieser Stern bläht sich auf und schrumpft, immer im gleichen Takt: alle 6 Tage.' : falsch > 1 || Z.weg > 30 ? 'Achte auf den Ring. Schieb die Nächte weiter und tipp den Stern an, der heller und dunkler wird.' : idle() ? 'Ein Stern in dieser fernen Wolke ist nicht wie die anderen.' : 'Schieb Nacht für Nacht weiter. Ein Stern wird heller und dunkler. Tipp ihn an!', wer: () => idle() ? '' : 'Henrietta Swan Leavitt, ab 1904', regler: ['Nacht', 0, 24, .1, '', 'weiter'], knopf: 'Noch mehr davon' },
  { id: 'regel', text: () => fertig.regel ? 'Je langsamer der Takt, desto heller der Stern! Am Takt erkennt man also, wie stark ein Stern wirklich leuchtet.' : weiteste > 7 ? 'Ein Stern nach dem anderen hat einen ganzen Takt geschafft. Weiter bis zum letzten!' : 'Fünf solche Sterne, alle gleich weit weg. Lass die Nächte laufen und miss ihren Takt!', wer: 'Henrietta Swan Leavitt, 1912', regler: ['Nacht', 0, 50, .1, '', 'weiter'], knopf: 'Und damit messen' },
  { id: 'weit', text: () => fertig.weit ? 'Weit draußen! Andromeda ist eine eigene Galaxie, größer als unsere Milchstraße. Das All ist riesig.' : Z.mly > C.GENAU * 1.06 ? 'Zu weit: So wäre dein Stern zu schwach. Zurück!' : Z.mly > .1 ? 'Dein Stern ist noch zu hell. Andromeda muss weiter weg!' : 'Im Andromedanebel pulsiert auch ein Stern. Takt 31 Tage, also 11' + NB + '000-mal so hell wie die Sonne. Schieb ihn weg, bis er so schwach ist wie gemessen!', wer: 'Edwin Hubble, 1923', regler: ['Entfernung', 0, 1, .002, '', 'weiter'], knopf: 'Steht das All still?' },
  { id: 'raum', text: () => fertig.raum ? 'Alle fliehen vor uns! Was doppelt so weit weg ist, entfernt sich auch doppelt so schnell.' : Z.raum > 1.1 ? 'Der Raum wächst und nimmt die Galaxien mit. Noch weiter!' : 'Das Licht ferner Galaxien wird unterwegs rötlicher, weil der Raum wächst. Dehne ihn und schau auf die Spuren!', wer: 'Georges Lemaître 1927, Edwin Hubble 1929', regler: ['Abstände', 1, 2, .005, '-fach', 'dehnen'], knopf: 'Sind wir die Mitte?' },
  { id: 'mitte', text: () => fertig.mitte ? 'Auch von hier fliehen alle! Jeder sieht dasselbe. Es gibt keine Mitte, der Raum wächst überall.' : Z.heim ? 'Jetzt schaust du von hier aus. Dehne den Raum noch einmal!' : 'Wohne einmal woanders: Tipp eine andere Galaxie an!', wer: 'Georges Lemaître, 1927', regler: ['Abstände', 1, 2, .005, '-fach', 'dehnen'], knopf: 'Zum Schluss' },
], HOECHSTE = STUFEN.length - 1, st = () => STUFEN[stufe];
const ferne = v => .03 * pow(150, v), umkehr = m => log10(m / .03) / log10(150);      // Regler: 30 000 bis 4,5 Millionen Lichtjahre

// Was „Weiter“ tut, solange der Schritt offen ist (weiter.js)
const andere = () => { let b = null; S.halter.forEach((g, n) => { const q = S.punkt(...g.position.toArray()), d = hypot(q.x - F.x - F.w / 2, q.y - F.y - F.h / 2); if (n !== Z.heim && g.visible && q.da && d > 60 && (!b || d < b[0])) b = [d, q.x, q.y]; }); return b && [b[1], b[2]]; };
const HW = new Weiter({ fertig: () => fertig[st().id], neu: () => zeige(),
  hier() { const i = st().id; if (i === 'finden' && Z.weg > 12) { const q = S.punkt(...S.orte[GESUCHT]); return [q.x, q.y]; } if (i === 'mitte' && !Z.heim) return andere(); },
  hilf(dt) {
    const i = st().id, f = (...z) => HW.fahr(dt, z, stelle); if (i === 'regel') HW.fahr(dt, [50], stelle, 9); if (i === 'weit') f(umkehr(C.GENAU)); if (i === 'raum') f(2);
    if (i === 'finden') { if (!HW.da) { HW.da = 1; const q = S.punkt(...S.orte[GESUCHT]); HW.leuchte([q.x, q.y]); } if (HW.fahr(dt, [6, 12], stelle, 10)) { HW.da = 0; geschafft(i); } }
    if (i === 'mitte') { if (Z.heim) { if (HW.zeit > 1.4) f(2); } else { const o = andere(); if (HW.zeit - dt <= 0 && o) HW.leuchte(o); if (HW.zeit > 1.6 && o) { tippe(...o); HW.zeit = HW.phase = 0; HW.pos = null; } } }
  } });

// ---------- Anzeige ----------
let satzJetzt = $('satz').firstElementChild.textContent, stand = '';
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const ev = x => typeof x === 'function' ? x() : x || '', idle = () => document.body.classList.contains('idle');
const gelb = () => fertig[st().id] ? st().knopf : stufe === 0 && idle() ? 'Such ihn' : '';
function zeige() {
  const s = st(), e = $('eins'), t0 = gelb(), t = t0 || HW.wort(), id = s.id; if (e.textContent !== t) { seit = performance.now(); e.textContent = t; } e.className = 'gold' + (t0 ? '' : ' ' + HW.art()); $('noch').hidden = true; $('zurueck').hidden = stufe === 0;
  satz(ev(s.text)); wer(idle() ? '' : ev(s.wer)); weit($('unten'), idle() ? 0 : (stufe + (fertig[id] ? 1 : .3)) / STUFEN.length); $('rs').hidden = idle() || id === 'weit' && !!fertig[id] || id === 'mitte' && !Z.heim; $('tafelbild').hidden = idle() || id === 'mitte' || id === 'finden' && !fertig.finden; $('wert').hidden = !(fertig[id] && id === 'weit'); werte(); platz();
}
const setze = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function werte() { const i = st().id, o = $('ro'), [a, b] = $('wert').children; $('wert').classList.add('gut'); if (i === 'finden' || i === 'regel') setze(o, String(Math.floor(Z.nacht) + 1)); if (i === 'weit') { setze(o, lj(Z.mly) + NB + 'Lj.'); setze(a, 'Entfernung'); setze(b, '2,5' + NB + 'Mio. Lichtjahre'); } if (i === 'raum' || i === 'mitte') setze(o, Z.raum.toFixed(1).replace('.', ',') + '-fach'); }
function regler() {
  const r = st().regler, e = $('reg'); if (!r) return; document.querySelector('#rs label').textContent = r[0]; e.min = r[1]; e.max = r[2]; e.step = r[3]; const f = !!fertig[st().id]; e.className = ('') + (f || !r[5] ? '' : 'ruft'); e.setAttribute('aria-label', r[0]); document.querySelector('.schieb b').textContent = r[5]; document.querySelector('.schieb').hidden = !r[5] || f; stellRegler();
}
function stellRegler() { const e = $('reg'); if (zieht) return; e.value = { finden: Z.nacht, regel: Z.nacht, weit: umkehr(Z.mly), raum: Z.raum, mitte: Z.raum }[st().id]; }
let zieht = false; $('reg').addEventListener('pointerdown', () => { HW.halt(); zieht = true; }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { const war = zieht || greif && greif !== 'dreh'; zieht = false; stellRegler(); if (war) losgelassen(); }, true);
$('reg').oninput = () => { if (performance.now() - gewechselt < 350) return stellRegler(); ton.start(); stelle(+$('reg').value); };
function stelle(v) {                                                             // neuer Wert vom Regler
  const i = st().id; $('reg').classList.remove('ruft'); document.querySelector('.schieb').hidden = true;
  if (i === 'finden' || i === 'regel') { Z.weg += abs(v - Z.nacht); Z.nacht = v; if (i === 'regel') { for (const s of C.STERNE) if (weiteste < s.P && v >= s.P) ton.ping(440 + 900 / s.P, .5, .08); weiteste = max(weiteste, v); } } if (i === 'weit' && !fertig.weit) Z.mly = ferne(v); if (i === 'raum' || i === 'mitte') Z.raum = v;
  stellRegler(); pruefe(); zeige();
}
// Finger weg: Wer nah dran loslässt, hat es geschafft. Sonst zählt der Versuch für „Zeig es mir“
function losgelassen() { if (idle() || fertig[st().id]) return; pruefe(3); if (!fertig[st().id]) HW.verfehlt(); }
function geschafft(i) { if (fertig[i]) return; fertig[i] = true; ton.gut(); regler(); zeige(); }
function pruefe(w = 1) {
  const i = st().id; if (fertig[i]) return; if (i === 'regel' && weiteste >= 46) geschafft(i); if (i === 'weit' && abs(Z.mly / C.GENAU - 1) < .05 * w) { Z.mly = C.GENAU; zieht = false; geschafft(i); } if (i === 'raum' && Z.raum > 1.9 || i === 'mitte' && Z.heim && Z.raum > 1.9) geschafft(i);
}
function tippe(x, y) {                                                           // Stern oder Galaxie im Bild angetippt
  const i = st().id; if (idle()) return; if (i === 'finden' && !fertig.finden) { const q = S.punkt(...S.orte[GESUCHT]), d = hypot(q.x - x, q.y - y); if (d < 34) { wahl = null; geschafft(i); } else { falsch++; wahl = { x, y, t: uhr }; ton.ping(190, .25, .07); zeige(); } }
  if (i === 'mitte' && !fertig.mitte) { let b = null; S.halter.forEach((g, n) => { const q = S.punkt(...g.position.toArray()), d = hypot(q.x - x, q.y - y); if (n !== Z.heim && g.visible && q.da && d < 36 && (!b || d < b[0])) b = [d, n]; }); if (b) { const p = S.halter[b[1]].position; K.x -= p.x; K.y -= p.y; K.z -= p.z; Z.heim = b[1]; Z.raum = 1; ton.ping(300, .9, .09, 'sine', 2); regler(); zeige(); } }
}

// ---------- freie Fläche und Kamera ----------
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), niedrig = quer && h <= 520, l = niedrig ? 60 : 0, o = idle() && !quer && ti.height ? ti.bottom - 4 : niedrig ? 12 : 56; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 2;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 4, o + 120)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const dreh = { la: 0, lo: 0 }, K = { x: 0, y: 0, z: 0, w: 1.1, la: 8, lo: 0 };
const ziel = () => { const i = film ? 'raum' : st().id, x = Z.mly * 10, w = { finden: .92, regel: .92, weit: max(.62, x * .6 + .35), raum: 1.35, mitte: 1.35 }[i], [la, lo] = { finden: [6, 0], regel: [6, 0], weit: [34, 0], raum: [14, 0], mitte: [14, 0] }[i], g = i === 'weit' ? min(1, x / 2) : 0; return { x: g * (x * .47 - .13), y: g * x * .1, z: 0, w, la: la + dreh.la, lo: lo + dreh.lo }; };

// ---------- Schritte ----------
let gewechselt = 0, greif = null;
function gehe(n) {
  HW.neu();
  const von = st().id; stufe = n; gewechselt = performance.now(); greif = null; const i = st().id, f = fertig[i]; dreh.la = dreh.lo = 0; ton.ping(260, .5, .05, 'sine', 1.5); wahl = null;
  Z.nacht = f && i === 'regel' ? 50 : 0; if (i === 'regel') weiteste = f ? 50 : 0; if (i === 'weit') Z.mly = f ? C.GENAU : .03; if (i !== 'mitte') Z.heim = 0; else if (!f) Z.heim = 0; Z.raum = f && n > 2 ? 2 : 1;
  const welt = x => x === 'weit' ? 1 : ['raum', 'mitte'].includes(x) ? 2 : 0; if (welt(von) !== welt(i)) { const z = ziel(); Object.assign(K, z, { w: z.w * 1.3 }); } regler(); zeige(); $('eins').focus({ preventScroll: true });
}
function los() { ton.start(); const i = st().id; if (fertig[i]) return stufe >= HOECHSTE ? abschluss() : gehe(stufe + 1); if (!gelb()) return HW.tipp(); if (idle()) { document.body.classList.remove('idle'); gewechselt = performance.now(); regler(); zeige(); } }

// ---------- Tafeln ----------
let dann = null, amEnde = false, film = 0;
const ENDE = { frage: 'Wie groß ist das All? Und bleibt es so?', antwort: 'Es ist voller Galaxien, und der Raum zwischen ihnen wächst.', punkte: [['<circle cx="24" cy="24" r="6" fill="#ffc52e" stroke="none"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="19" stroke-dasharray="4 5"/>', 'Der Takt eines Sterns verrät, wie hell er wirklich ist.'], ['<ellipse cx="12" cy="32" rx="8" ry="3.500"/><ellipse cx="36" cy="14" rx="8" ry="3.500" stroke="#ffc52e"/><path d="M17 27l13-9" stroke-dasharray="3 4"/>', 'So fand Hubble: Andromeda ist eine eigene Galaxie.'], ['<path d="M24 24L8 10M24 24l16-14M24 24L10 40M24 24l15 15" stroke="#ff9d4a"/><circle cx="24" cy="24" r="4"/>', 'Alle Abstände wachsen. Eine Mitte gibt es nicht.']], mehr: [['frei', 'Wie alt ist das All?'], ['namen', 'Wer war das?'], ['belegt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), ENDE, { zurueck: () => raus(null), fertig: fort, frei: () => $('mehr').click(), namen, belegt }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
function namen() { tafel('Wer war das?', liste([['1912', 'Henrietta Swan Leavitt', 'vergleicht in Harvard Tausende Sterne auf Glasplatten und findet die Regel zwischen Takt und Helligkeit. Sie wird schlecht bezahlt und darf nicht selbst ans Fernrohr.'], ['1917', 'Vesto Slipher', 'misst als Erster, dass das Licht der meisten Spiralnebel rötlicher ist.'], ['1923', 'Edwin Hubble', 'findet im Andromedanebel einen pulsierenden Stern. Auf die Glasplatte schreibt er: „VAR!“'], ['1927', 'Georges Lemaître', 'Der belgische Priester und Physiker erkennt: Der Raum selbst dehnt sich. Kaum jemand liest seinen Aufsatz.'], ['1929', 'Edwin Hubble und Milton Humason', 'messen viele Galaxien: je weiter, desto schneller.']])); }
function belegt() { tafel('Was ist belegt?', `<ul><li><b>Takt und Helligkeit:</b> gerechnet mit der heutigen Regel für solche Sterne, den Cepheiden. Die fünf Sterne sind Beispiele, keine echten. Ihr Flackern ist stärker gezeichnet.</li><li><b>Gleich weit weg:</b> Leavitts Sterne lagen in der Kleinen Magellanschen Wolke, rund 200${NB}000 Lichtjahre entfernt. Darum konnte sie ihre Helligkeit direkt vergleichen.</li><li><b>Andromeda:</b> Hubble kam zuerst nur auf rund 900${NB}000 Lichtjahre. Erst später merkte man, dass es zwei Sorten pulsierender Sterne gibt. Heute misst man 2,5 Millionen. Abstand und Größe der beiden Galaxien stimmen im Bild, ihre Arme sind nachempfunden.</li><li><b>Rötliches Licht:</b> Gemessen wird es an den dunklen Linien im Licht der Galaxien.</li><li><b>Der Raum wächst:</b> Die Galaxien im Bild sind ausgedacht und viel zu groß gezeichnet. Galaxien selbst wachsen nicht mit. Nahe Nachbarn hält die Schwerkraft zusammen: Andromeda kommt sogar auf uns zu.</li><li><b>Wer war der Erste?</b> Lemaître rechnete 1927, Hubble lieferte 1929 die überzeugenden Messungen. Seit 2018 heißt die Regel Hubble-Lemaître-Gesetz.</li></ul>`); }
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const g = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = g; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (g - takt) * .04; traege = takt > .045 ? traege + g : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; HW.takt(dt); const k = 1 - exp(-dt * 6), kk = 1 - exp(-dt * 3.4); for (const n of ['x', 'y', 'w', 'h']) F[n] += (frei[n] - F[n]) * k; const z = ziel(); for (const n in z) K[n] += (z[n] - K[n]) * (greif === 'dreh' ? 1 : kk); const s = gelb() + HW.wort() + ev(st().text); if (s !== stand) { stand = s; zeige(); } else werte();
}
const auf = $('auf').getContext('2d'), tb = $('tafelbild').getContext('2d'), GELB = '#ffd24a', BLAU = '#6fb7ff', GUT = '#7ff0a8', BUNT = ['#9fd0ff', '#7ff0a8', '#ffd24a', '#ff9d4a', '#ff7a9a'];
function gross(c) { const d = min(2, devicePixelRatio || 1), e = c.canvas, w = e === $('auf') ? innerWidth : e.clientWidth, h = e === $('auf') ? innerHeight : e.clientHeight; if (e.width !== round(w * d) || e.height !== round(h * d)) { e.width = round(w * d); e.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); return [w, h]; }
const ring = (q, r, f, b = 2.4) => { auf.beginPath(); auf.arc(q.x, q.y, r, 0, 7); auf.strokeStyle = f; auf.lineWidth = b; auf.stroke(); };
function male() {
  const w = innerWidth, h = innerHeight, i = st().id, orte = {}, auge = $('karte').hidden; S.groesse(w, h); S.zeig(stufe < 2 ? 'wolke' : i === 'weit' ? 'paar' : 'raum'); S.himmel.visible = true; 
  if (stufe < 2) C.STERNE.forEach((s, n) => S.helligkeit(n, C.klasse(s, Z.nacht), i === 'regel' || n === GESUCHT)); if (i === 'weit') S.abstand(Z.mly); if (stufe > 2) S.dehne(Z.raum, Z.heim); S.kamera([K.x, K.y, K.z], K.w, max(-85, min(85, K.la)), K.lo, F); S.male(); gross(auf);
  if (auge) {
    if (i === 'finden' && !idle()) { const q = S.punkt(...S.orte[GESUCHT]); if (fertig.finden) { ring(q, 20, GUT, 3); orte['6 Tage'] = { ...q, y: q.y - 34 }; } else if (falsch > 1 || Z.weg > 30) ring(q, 24 + 5 * Math.sin(uhr * 4), '#ffc52e'); if (wahl && uhr - wahl.t < 1.2) { auf.globalAlpha = 1 - (uhr - wahl.t) / 1.2; ring(wahl, 15, '#ff8d7a'); auf.globalAlpha = 1; } }
    if (i === 'regel') C.STERNE.forEach((s, n) => { const q = S.punkt(...S.orte[n]); ring(q, 19, BUNT[n], 2); if (weiteste >= s.P) orte[s.P + ' Tage'] = { ...q, y: q.y - 31 }; });
    if (i === 'weit') { const a = S.androHalter.position, m = S.punkt(0, 0, 0), q = S.punkt(a.x, a.y, a.z), W = S.punkt(-.26, 0, .05); auf.setLineDash([5, 6]); auf.strokeStyle = fertig.weit ? GUT : '#ffffff90'; auf.lineWidth = 1.6; auf.beginPath(); auf.moveTo(W.x, W.y); auf.lineTo(q.x, q.y); auf.stroke(); auf.setLineDash([]); orte.Milchstraße = { ...m, y: m.y + max(26, 190 / K.w * .12 + 20) }; orte.Andromeda = { ...q, y: q.y - 30 }; if (K.w > 5) { const b = round(min(150, max(70, min(F.w, F.h) * .36))), g = [[[0, 0, 0], F.x + (F.x > 30 ? 58 : 10), F.y + 2, 'Milchstraße'], [a.toArray(), F.x + F.w - b - 10, F.y + F.h - b - 8, 'Andromeda']]; for (const [o, x, y, n] of g) { S.lupe(S.pa.position.clone().set(...o), .95, x, y, b); auf.strokeStyle = '#8fa8ee'; auf.lineWidth = 1.5; auf.strokeRect(x, y, b, b); const p = n === 'Andromeda' ? q : m, v = n === 'Andromeda' ? [x + b / 2, y] : [x + b / 2, y + b]; auf.strokeStyle = '#8fa8ee80'; auf.beginPath(); auf.moveTo(...v); auf.lineTo(p.x, p.y); auf.stroke(); } } if (Z.mly < .6) orte.wir = { ...W, x: W.x - 24 }; }
    if (stufe > 2) { const q = S.punkt(...S.halter[Z.heim].position.toArray()); ring(q, 22, GUT, 2.6); orte[Z.heim ? 'jetzt hier' : 'Milchstraße'] = { ...q, y: q.y + 36 }; if (i === 'mitte' && !Z.heim) S.halter.forEach((g, n) => { if (n % 6 !== 1 || !g.visible) return; const q = S.punkt(...g.position.toArray()); auf.globalAlpha = .35 + .3 * Math.sin(uhr * 3); ring(q, 15, '#ffc52e', 1.4); auf.globalAlpha = 1; }); }
  } tafelbild(i); schilder(auge ? orte : {});
}

// ---------- kleines Bild im Bedienfeld ----------
const schrift = (t, x, y, f = '#c9d5f7', a = 'left', s = '500 14px Barlow,sans-serif') => { tb.font = s; tb.textAlign = a; tb.fillStyle = f; tb.fillText(t, x, y); }, strich = (p, f, d, l = []) => { tb.beginPath(); p.forEach(([x, y]) => tb.lineTo(x, y)); tb.strokeStyle = f; tb.lineWidth = d; tb.lineJoin = 'round'; tb.setLineDash(l); tb.stroke(); tb.setLineDash([]); }, punkt = (x, y, r, f) => { tb.beginPath(); tb.arc(x, y, r, 0, 7); tb.fillStyle = f; tb.fill(); };
function tafelbild(i) {
  if ($('tafelbild').hidden) return; const [w, h] = gross(tb), kurve = (x0, x1, t0, t1, Y, f, d) => { const p = []; for (let x = x0; x <= x1; x++) p.push([x, Y(t0 + (x - x0) / (x1 - x0) * (t1 - t0))]); strich(p, f, d); };
  if (i === 'finden') { const s = C.STERNE[GESUCHT], Y = t => h * .5 - C.welle(t / s.P + s.f) * h * .27; kurve(10, w - 10, 0, 24, Y, BUNT[1], 2.6); schrift('hell', 10, 15); schrift('dunkel', 10, h - 5); schrift('24 Nächte', w - 10, h - 5, '#7f95cf', 'right'); punkt(10 + Z.nacht / 24 * (w - 20), Y(Z.nacht), 6, '#ffc52e'); }
  if (i === 'regel') { const X = P => 24 + log10(P / 2.2) / log10(70 / 2.2) * (w - 40), Y = P => 22 + (C.absolut(P) + 6) / 4 * (h - 40); strich([[12, 6], [12, h - 18], [w - 8, h - 18]], '#33478a', 1.5); schrift('hell', 18, 16); schrift('kurzer Takt', 16, h - 4, '#7f95cf'); schrift('langer Takt', w - 8, h - 4, '#7f95cf', 'right'); if (fertig.regel) strich([[X(2.4), Y(2.4)], [X(60), Y(60)]], '#ffffff90', 2, [6, 5]); C.STERNE.forEach((s, n) => { if (weiteste >= s.P) punkt(X(s.P), Y(s.P), 6.5, BUNT[n]); }); }
  if (i === 'weit') { const M = C.modul(C.GENAU * 1e6), dm = C.modul(Z.mly * 1e6) - M, Y = (t, d) => h * .58 + (d / 9.8) * h * .42 * (d < 0 ? 1 : 1.6) - C.welle(t / C.V1.P + .2) * h * .09, g = !!fertig.weit; kurve(10, w - 10, 0, 90, t => Y(t, 0), '#fff', 4.5); kurve(10, w - 10, 0, 90, t => Y(t, dm), g ? '#1fae5c' : '#ffc52e', 2.6); schrift('gemessen', 10, h - 5, '#fff'); schrift('dein Stern', w - 10, h - 5, g ? GUT : '#ffc52e', 'right'); }
  if (i === 'raum') { const X = d => 16 + d / 1.02 * (w - 30), Y = v => h - 20 - v / 1.02 * (h - 32); strich([[14, 6], [14, h - 18], [w - 8, h - 18]], '#33478a', 1.5); schrift('schnell', 20, 16); schrift('nah', 16, h - 4, '#7f95cf'); schrift('weit weg', w - 8, h - 4, '#7f95cf', 'right'); if (fertig.raum) strich([[X(0), Y(0)], [X(1), Y(1)]], '#ffffff90', 2, [6, 5]); S.gal.forEach((p, n) => { if (n && S.halter[n].visible) { const d = S.halter[n].userData.d; punkt(X(d), Y(d * (Z.raum - 1)), 3.6, '#ff9d4a'); } }); }
}
const alle = {};
function schilder(orte) { const feld = $('schilder'); for (const n in orte) alle[n] ||= feld.appendChild(Object.assign(document.createElement('div'), { className: 'sch', textContent: n })); for (const n in alle) { const o = orte[n], e = alle[n]; if (!o || !o.da || o.x < F.x - 10 || o.x > F.x + F.w + 10 || o.y < F.y - 20 || o.y > F.y + F.h + 24) { e.style.visibility = 'hidden'; continue; } e.style.visibility = 'visible'; const b = e.offsetWidth / 2 + 6, h = e.offsetHeight / 2 + 3; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, o.x))}px,${max(F.y + h, min(F.y + F.h - h, o.y))}px) translate(-50%,-50%)`; } }

// ---------- Finger ---------- Tippen wählt Stern oder Galaxie, Ziehen dreht das Bild
{ const g = $('gl'); let q = null;
  g.addEventListener('pointerdown', e => { HW.halt(); if (!e.isPrimary || !S) return; ton.start(); q = { x: e.clientX, y: e.clientY, la: dreh.la, lo: dreh.lo, weg: 0 }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); if (q.weg < 9) return; greif = 'dreh'; dreh.lo = q.lo - (e.clientX - q.x) * .5; dreh.la = max(-80, min(70, q.la + (e.clientY - q.y) * .4)); });
  g.addEventListener('pointerup', e => { if (q && q.weg < 9 && performance.now() - gewechselt > 350) tippe(e.clientX, e.clientY); q = null; greif = null; }); g.addEventListener('pointercancel', () => { q = null; greif = null; }); }
$('eins').onclick = los; $('zurueck').onclick = () => { ton.start(); if (stufe) gehe(stufe - 1); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene($('gl')); platz(); Object.assign(F, frei); Object.assign(K, ziel()); $('eins').disabled = false; regler(); zeige(); requestAnimationFrame(frame);
