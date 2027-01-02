// Ablauf: Sand wird rein, ein Kristall, Scheiben, belichtet, geschichtet, zerteilt. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { dick, GUT } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const Z = { ph: 0, v: 1.8, neu: 0 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'sand', zu: [0], text: ['Vom Sand zum Chip: Im Sand steckt Silizium. Daraus entsteht das Herz jedes Handys.'], knopf: ['Das Silizium herausholen'] },
  { wo: 'rein', zu: [0, 1], dauer: [0, 8], text: ['Aus Sand gewinnt man Silizium in einem heißen Ofen. Aber noch stecken fremde Atome darin, und die stören.', 'Man macht ein Gas daraus, trennt das Fremde ab und lässt es wieder fest werden. Auf eine Milliarde Atome kommt höchstens ein falsches.'], knopf: ['Reinigen', 'Einen Kristall züchten'] },
  { wo: 'zieh', zu: [0], wer: ['So zieht man Kristalle: Jan Czochralski, 1916'] },
  { wo: 'saege', zu: [0, 1, 2], dauer: [0, 6, 4], text: ['Der ganze Block ist ein einziger Kristall: Jedes Atom sitzt an seinem Platz.', 'Dünne Drähte sägen ihn in Scheiben. Jede ist weniger als einen Millimeter dick.', 'Dann wird poliert, bis die Scheibe glatt ist wie ein Spiegel. Jetzt kann man darauf bauen.'], knopf: ['Sägen', 'Polieren', 'Ein Muster entwerfen'] },
  { wo: 'maske', zu: [0], maske: true, text: ['Das ist eine Schablone, die Maske. Tippe auf die Felder und zeichne, wo später Strom fließen soll!'], knopf: ['Licht an!'] },
  { wo: 'litho', zu: [0, 1, 2, 3, 4], dauer: [0, 5, 5, 5, 5], text: ['Auf der Scheibe liegt eine dünne Schicht Glas, darüber Lack. Der Lack verändert sich, wo Licht ihn trifft.', 'Das Licht fällt nur durch die offenen Felder. Dein Muster steht jetzt im Lack.', 'Eine Flüssigkeit spült den belichteten Lack weg. Der Rest schützt, was darunter liegt.', 'Ein Gas frisst Gräben in das Glas, aber nur dort, wo kein Lack mehr ist.', 'Lack ab, Kupfer hinein, glatt schleifen: Fertig ist deine Leitung. In echten Chips ist sie tausendmal dünner als ein Haar.'], knopf: ['Belichten', 'Entwickeln', 'Ätzen', 'Mit Kupfer füllen', 'Und dann?'], wer: ['', 'Mit Licht auf Silizium drucken: Jules Andrus, Walter Bond, 1955', '', '', 'Leitungen gleich auf den Chip: Robert Noyce, 1959'] },
  { wo: 'stapel', zu: [0, 1], dauer: [0, 8], text: ['Unten sitzen winzige Schalter, die Transistoren. Sie entstehen genauso: Lack, Licht, Ätzen.', 'Dann kommt Schicht auf Schicht. Ein schneller Chip braucht über 2000 Arbeitsschritte und mehrere Monate.'], knopf: ['Weiterbauen', 'Die fertige Scheibe'] },
  { wo: 'wafer', zu: [0, 1], dauer: [0, 6], text: ['Alle Chips auf der Scheibe entstehen gleichzeitig. Ein einziges Staubkorn kann einen davon zerstören.', 'Jeder Chip wird geprüft, dann wird die Scheibe zersägt. Die kaputten kommen weg, die guten in Handys und Computer.'], knopf: ['Prüfen und zersägen', 'Zum Schluss'] },
], ZIEH = 2, MASKE = 4, HOECHSTE = STUFEN.length - 1, regler = () => stufe === ZIEH;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#kristall': [2, 0], '#belichten': [4, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const passt = () => dick(Z.v) >= GUT[0] && dick(Z.v) <= GUT[1];
function text() {
  if (regler()) { const d = dick(Z.v); return passt() ? fertig ? 'Genau richtig! So wächst ein Kristall, der bis zu zwei Meter lang wird.' : 'Gut so. Lass ihn wachsen!' : d < GUT[0] ? 'Ein kleiner Kristall taucht ein, und Silizium wächst daran fest. Du ziehst zu schnell, er bleibt dünn. Langsamer!' : 'Zu langsam! Der Kristall wird dicker, als die Maschinen vertragen. Zieh etwas schneller.'; }
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (regler()) return [fertig ? 'In Scheiben sägen' : '']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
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
  if (!regler()) return; const d = dick(Z.v); setze('w1', round(d) + NB + 'cm'); setze('w2', '30' + NB + 'cm'); $('w1').style.color = passt() ? 'var(--gut)' : 'var(--rot)'; setze('so', Z.v.toFixed(2).replace('.', ',') + NB + 'mm/min');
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0; S.ziel = blick(n, p); fertig = zurueck && n === ZIEH; Object.assign(Z, { ph: p, v: fertig ? .8 : 1.8, neu: n === ZIEH ? fertig ? 2 : 1 : 0 }); $('tempo').value = Z.v * 100; S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', n === ZIEH && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 420, 0, 260, 0, 380, 440, 340][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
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
const SCHLUSS = { frage: 'Wie baut man Milliarden Schalter?', antwort: 'Man zeichnet sie mit Licht, alle auf einmal.', punkte: [['kristall', 'Aus Sand wird ein fast reiner Kristall, in dünne Scheiben gesägt.'], ['licht', 'Licht fällt durch eine Schablone und überträgt das Muster auf die Scheibe.'], ['schichten', 'Gräben ätzen, mit Kupfer füllen, dann kommt die nächste Schicht.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', waage: '<path d="M24 8v32M14 40h20M8 14l32 4M8 14l-5 12h10zM40 18l-5 12h10z"/>', chip: '<path d="M12 12h24v24H12zM19 19h10v10H19zM18 12V5M24 12V5M30 12V5M18 43v-7M24 43v-7M30 43v-7M12 18H5M12 24H5M12 30H5M43 18h-7M43 24h-7M43 30h-7"/>', strahl: '<path d="M24 4v12M14 7l5 10M34 7l-5 10M8 22h32M16 28v14M24 28v14M32 28v14"/>' };
const THEMEN = [['comp', 'chip', 'Hinein in den Chip: der Computer'], ['licht', 'strahl', 'Wie druckt man so klein?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ comp: () => { location.href = 'computer.html'; }, licht, namen, belegt })[x.dataset.n](); }
function licht() { tafel('Wie druckt man so klein?', '<p>Licht ist eine Welle. Mit langen Wellen kann man keine feinen Linien zeichnen, so wie man mit einem dicken Pinsel nicht klein schreiben kann.</p><p>Darum nimmt man für die feinsten Schichten ein besonderes Licht, das wir nicht sehen können. Seine Wellen sind nur 13,5 Nanometer lang, rund 40-mal kürzer als bei grünem Licht.</p><p>So entsteht es: Ein Laser trifft winzige Tropfen aus flüssigem Zinn, 60 000 in jeder Sekunde. Sie werden so heiß, dass sie dieses Licht aussenden.</p><p>Luft und Glas verschlucken es. Deshalb läuft alles luftleer ab, und statt Linsen lenken extrem glatte Spiegel das Licht. Auch die Maske ist dann ein Spiegel. Solche Maschinen baut bisher nur eine Firma in den Niederlanden. Die Spiegel kommen aus Deutschland.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1916', 'Jan Czochralski', 'taucht in Berlin aus Versehen seine Schreibfeder in flüssiges Zinn statt in die Tinte. Am Faden, den er herauszieht, entdeckt er einen Kristall.'], ['1947', 'John Bardeen, Walter Brattain und William Shockley', 'bauen den ersten Transistor, der funktioniert.'], ['1955', 'Jules Andrus und Walter Bond', 'übertragen in den USA Muster mit Licht und Lack auf Halbleiter.'], ['1958', 'Jack Kilby', 'baut die erste Schaltung aus einem einzigen Stück Halbleiter.'], ['1959', 'Robert Noyce', 'legt die Leitungen gleich mit auf den Chip.'], ['1960', 'Mohamed Atalla und Dawon Kahng', 'bauen den Transistor mit isoliertem Tor. So arbeiten Chips bis heute.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Kristall: heute üblich sind 30 Zentimeter Durchmesser und bis über zwei Meter Länge (Wikipedia). Silizium schmilzt bei 1414 °C. Wer schneller zieht, bekommt einen dünneren Kristall. Die Zahlen am Regler sind nur ungefähr richtig, denn es kommt auch auf die Hitze an. Im Bild wächst er tausendfach schneller.</li><li>Scheiben: 0,775 Millimeter dick bei 30 Zentimetern Durchmesser.</li><li>Reinheit: Für Chips gilt Silizium mit mindestens neun Neunen als üblich, also 99,9999999 %. Die Zahl der roten Kugeln im Bild ist stark übertrieben.</li><li>Belichten: Das Muster auf der Maske ist in Wirklichkeit größer und wird beim Belichten verkleinert. Die verkleinernde Optik zeigen wir nicht.</li><li>Arbeitsschritte: über 2000 und mehrere Monate nennt die Firma Trumpf für einen Hochleistungschip.</li><li>Leitungen: Die feinsten sind einige Dutzend Nanometer breit, ein Haar rund 80 000.</li><li>Zwischen den Leitungen liegt in Wirklichkeit überall ein Isolator. Er ist im Stapel weggelassen, damit man hineinsehen kann.</li><li>Farben und Größen sind erfunden.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (regler() && bereit && !fertig) { gut = passt() ? gut + dt : 0; if (gut > 4) { fertig = true; ton.gut(); } }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('tempo').oninput = () => { ton.start(); ruf('rs', false); Z.v = +$('tempo').value / 100; if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { if (q && !q.zog && stufe === MASKE && bereit && $('karte').hidden) { ton.start(); if (S.tipp(e.clientX, e.clientY)) ton.ping(520, .12, .07, 'triangle', 1.2); } q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
