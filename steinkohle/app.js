// Ablauf: Zeche, Sumpfwald, Schachtfahrt, Streb, Grubengas, Bergsenkung. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { trifft, warm, methan, ZIEL, GRENZE, EXPLOSIV } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const Z = { ph: 0, t: 0, l: .15, fahrt: false }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'zeche', zu: [0], text: ['Tief unter Häusern und Wiesen liegt schwarzer Stein, der brennt. Wie kommt er herauf?'], knopf: ['Woher kommt die Kohle?'] },
  { wo: 'sumpf', zu: [0, 1], dauer: [0, 10], text: ['Vor rund 300 Millionen Jahren stand hier ein heißer Sumpfwald. Tote Bäume versanken im Wasser und verfaulten kaum.', 'Sand und Schlamm deckten sie zu. Druck und Wärme pressten daraus Kohle, und das dauerte Millionen Jahre.'], knopf: ['Zudecken', 'Hinunter!'] },
  { wo: 'zeche', von: 1, zu: [1], wer: ['Förderseil mit Treibscheibe: Carl Friedrich Koepe, 1877'] },
  { wo: 'streb', zu: [0, 1, 2], dauer: [0, 9, 8], text: ['Das Flöz ist dünn und riesig breit. Stahlschilde halten die Decke, damit niemand verschüttet wird.', 'Eine Walze mit harten Zähnen fährt am Flöz entlang. Die Kohle fällt auf den Förderer und fährt davon.', 'Dann rücken die Schilde nach vorn. Hinter ihnen darf die Decke einbrechen, und die Walze fährt wieder los.'], knopf: ['Walze an', 'Und die Decke?', 'Was ist hier gefährlich?'] },
  { wo: 'lampe', zu: [0], wer: ['Lampe mit Drahtnetz: Humphry Davy, um 1815'] },
  { wo: 'zeche', von: 3, zu: [4, 5], dauer: [7, 6], text: ['Unten fehlt die Kohle, also sackt oben das Land ab, im Ruhrgebiet bis zu 25 Meter. In der Senke sammelt sich Wasser.', 'Pumpen halten das Wasser zurück, vermutlich für immer. Dabei schloss die letzte deutsche Steinkohlenzeche schon 2018.'], knopf: ['Pumpen an', 'Zum Schluss'] },
], SCHACHT = 2, LAMPE = 4, HOECHSTE = STUFEN.length - 1, regler = () => stufe === SCHACHT || stufe === LAMPE;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#schacht': [2, 0], '#streb': [3, 0], '#grubengas': [4, 0], '#senkung': [5, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const passt = () => stufe === SCHACHT ? trifft(Z.t) && abs((S.tt ?? 0) - Z.t) < 8 : methan(Z.l) < GRENZE, c = () => methan(Z.l);
function text() {
  if (stufe === SCHACHT) return fertig ? 'Angekommen! Der Stein ist hier rund 45 Grad heiß. Ohne kühle Luft von oben könnte niemand arbeiten.' : Z.t > ZIEL + 30 ? 'Zu tief! Das Flöz liegt weiter oben.' : 'Das Flöz liegt in 1150 Metern Tiefe. Fahre den Förderkorb genau dorthin!';
  if (stufe === LAMPE) return fertig ? 'Geschafft: unter 1 Prozent. Das Drahtnetz kühlt die Flamme, so zündet sie draußen nichts an.' : c() >= EXPLOSIV[0] ? 'Explosionsgefahr! Aus der Kohle strömt Gas. Die Flamme wird lang und blau. Blase frische Luft hinein!' : 'Schon besser. Erlaubt ist höchstens 1 Prozent Gas. Mehr Luft!';
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (regler()) return [fertig ? stufe === SCHACHT ? 'Zur Kohle' : 'Und oben auf der Erde?' : '']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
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
  if (!regler()) return; const sch = stufe === SCHACHT; setze('n1', sch ? 'Tiefe' : 'Grubengas'); setze('n2', sch ? 'Gestein' : 'erlaubt'); setze('w1', sch ? round(max(0, S.tt ?? 0)) + NB + 'm' : c().toFixed(1).replace('.', ',') + NB + '%'); setze('w2', sch ? round(warm(max(0, S.tt ?? 0))) + NB + '°C' : '1' + NB + '%'); $('w1').style.color = passt() ? 'var(--gut)' : sch ? '' : 'var(--rot)'; setze('sl', sch ? 'Förderkorb' : 'Frischluft'); setze('so', sch ? Z.t + NB + 'm' : round(Z.l * 100) + NB + '%');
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0, e = $('stelle'); S.ziel = blick(n, p); fertig = zurueck && (n === SCHACHT || n === LAMPE); Object.assign(Z, { ph: p, t: n === SCHACHT && fertig || n > SCHACHT ? ZIEL : 0, l: fertig ? 1 : .15, fahrt: n === SCHACHT }); S.tt = Z.t; S.lc = methan(Z.l); if (n === LAMPE) Object.assign(e, { min: 15, max: 120, step: 1, value: Z.l * 100 }); else Object.assign(e, { min: 0, max: 1250, step: 10, value: Z.t }); e.setAttribute('aria-label', n === LAMPE ? 'Frischluft' : 'Tiefe des Förderkorbs'); S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', (n === SCHACHT || n === LAMPE) && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 110, 0, 130, 0, 160][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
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
const SCHLUSS = { frage: 'Wie kommt der schwarze Stein herauf?', antwort: 'Abgeschnitten und den Schacht hinauf.', punkte: [['schichten', 'Kohle war einmal ein Sumpfwald, vor rund 300 Millionen Jahren.'], ['bohrer', 'Eine Walze schneidet sie ab, Stahlschilde halten die Decke.'], ['senke', 'Oben sackt das Land ab. Pumpen halten das Wasser zurück.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', turm: '<path d="M10 42V10h10v32M26 42V18h12v24M6 42h36M10 18h10M10 26h10M10 34h10M26 26h12M26 34h12"/>', helm: '<path d="M8 30a16 16 0 0 1 32 0zM4 30h40M24 14v-4M20 36q4 6 8 0"/><circle cx="24" cy="22" r="4"/>' };
const THEMEN = [['kraft', 'turm', 'Was macht man damit? Das Kohlekraftwerk'], ['leute', 'helm', 'Die Menschen unter Tage'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ kraft: () => { location.href = 'kohle-gas.html'; }, leute, namen, belegt })[x.dataset.n](); }
function leute() { tafel('Die Menschen unter Tage', '<p>Lange schlugen Bergleute die Kohle mit der Hacke heraus, im Dunkeln, in Hitze und Staub, oft im Liegen. In vielen Ländern mussten auch Kinder mitarbeiten.</p><p>Der feine Steinstaub zerstörte die Lungen. Viele Bergleute wurden davon krank und starben früh.</p><p>Am 10. März 1906 explodierte im französischen Courrières der Kohlenstaub. 1099 Menschen starben. Rettungsleute aus dem Ruhrgebiet fuhren freiwillig hin und halfen, obwohl beide Länder einander misstrauten.</p><p>Das Ruhrgebiet wuchs durch die Kohle. Viele Familien kamen dafür aus Polen, Italien oder der Türkei.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1712', 'Thomas Newcomen', 'baut in England eine Dampfmaschine, die Wasser aus einem Bergwerk pumpt.'], ['um 1815', 'Humphry Davy', 'umgibt die Flamme mit einem feinen Drahtnetz. Auch William Clanny und George Stephenson bauen damals sichere Lampen.'], ['1877', 'Carl Friedrich Koepe', 'lässt sich ein Förderseil patentieren, das nur durch Reibung an einer Scheibe läuft. So hängt ein Korb am einen Ende, der zweite am anderen.']]), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Alter: Steinkohle entstand vor rund 250 bis 350 Millionen Jahren (Wikipedia).</li><li>Tiefe: In der letzten Zeche, Prosper-Haniel in Bottrop, lag eine Sohle in 1159 Metern. Der tiefste Punkt war 1253 Meter tief. Sie schloss am 21. Dezember 2018.</li><li>Wärme: gerechnet mit 10 °C oben und 3 Grad mehr je 100 Meter. Das ist ein üblicher Mittelwert, kein Messwert aus einer Zeche.</li><li>Streb: bis zu 450 Meter lang. Im Bild sind es nur sechs Schilde.</li><li>Gas: Methan explodiert bei rund 5 bis 14 % in der Luft. Erlaubt ist unter Tage höchstens 1 %. Der Zusammenhang am Regler ist vereinfacht: doppelt so viel Luft, halb so viel Gas. Heute misst man mit elektrischen Geräten, nicht mit der Flamme.</li><li>Senkung: bis zu 25 Meter im Ruhrgebiet. Im Bild ist sie stark übertrieben. Ohne Pumpen stünde dort fast ein Fünftel der Fläche unter Wasser. Dafür werden jedes Jahr rund 80 Millionen Kubikmeter Wasser gehoben.</li><li>Flöze sind im Schnitt durch die Erde viel zu dick gezeichnet. Farben sind erfunden.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (regler() && bereit && !fertig) { gut = passt() ? gut + dt : 0; if (gut > 1.2) { fertig = true; ton.gut(); } }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('stelle').oninput = () => { ton.start(); ruf('rs', false); if (stufe === LAMPE) Z.l = +$('stelle').value / 100; else if (!fertig) Z.t = +$('stelle').value; else $('stelle').value = Z.t; if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', e => { void e; q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
