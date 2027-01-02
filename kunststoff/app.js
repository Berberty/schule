// Ablauf: Benzin wird gespalten, die Stücke werden zu Ketten, die Ketten zu einer Flasche. Gerüst aus dem Kernkraftwerk. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { bruch, russ, GUT } from './rechnung.js';
import { Ton } from './ton.js';
import { Werk } from './werk.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null;
const Z = { ph: 0, T: 200 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, ruhe = 0, gut = 0, fertig = false;
const PAUSE = 1.6;                                                              // so lange ruht das Bild, damit man den Satz erst lesen kann

// ---------- Die Stufen ----------
// wo: Ansicht. zu: Stelle im Vorgang, an der jede Phase endet, von: Anfang vor der ersten Phase. dauer: Sekunden je Phase. blick: eigener Ausschnitt je Phase
const STUFEN = [
  { wo: 'linie', zu: [0], text: ['Links kommt Benzin aus der Raffinerie an, rechts fällt eine Flasche heraus. Was passiert dazwischen?'], knopf: ['In den Ofen schauen'] },
  { wo: 'crack', zu: [0] },
  { wo: 'poly', zu: [0, 1], dauer: [0, 9], text: ['Jedes Stück hat zwei Kohlenstoffe mit einer doppelten Bindung, hier gelb. Sie lässt sich öffnen.', 'Am Katalysator klappt eine Bindung auf und hält das nächste Stück fest. So wächst eine Kette mit Tausenden Gliedern.'], knopf: ['Aneinanderhängen', 'Was hält Ketten zusammen?'], wer: ['', 'Mit Katalysator bei wenig Druck: Karl Ziegler, 1953'] },
  { wo: 'knaeuel', zu: [0, 1], dauer: [0, 5], text: ['Glatte Ketten liegen dicht und haften fest: gut für Flaschen. Verzweigte liegen locker: gut für weiche Tüten.', 'In der Hitze gleiten die Ketten aneinander vorbei. Kalt haften sie wieder. Darum kann man den Kunststoff formen.'], knopf: ['Heiß machen', 'Eine Flasche formen'], wer: ['Dass es lange Ketten sind: Hermann Staudinger, 1920', ''] },
  { wo: 'form', zu: [0, 1, 2, 3], dauer: [0, 5, 7, 4], blick: ['form', 'form', 'blas', 'blas'], text: ['Der Kunststoff kommt als Kügelchen. Eine Schnecke schiebt sie durch ein heißes Rohr, und sie schmelzen.', 'Unten kommt ein weicher, heißer Schlauch heraus. Er ist innen hohl.', 'Die Form klemmt den Schlauch ein. Dann bläst Luft ihn auf wie einen Luftballon, bis er überall anliegt.', 'Die Form ist kalt, darum wird der Kunststoff sofort fest. So eine Flasche ist in Sekunden fertig.'], knopf: ['Durchschieben', 'Aufblasen', 'Form öffnen', 'Und wohin kommt sie danach?'], wer: ['', '', 'Aufblasen von Schläuchen: S. T. Armstrong, Patent 1851', ''] },
  { wo: 'bilanz', zu: [0, 1], dauer: [0, 6], text: ['Das sind 100 Teile Plastikmüll aus der ganzen Welt, gesammelt von 1950 bis 2015. Wo sind sie jetzt?', 'Nur 9 wurden wieder zu Kunststoff. In der Natur kann fast nichts die langen Ketten zerlegen, darum bleiben sie liegen.'], knopf: ['Sortieren', 'Zum Schluss'] },
], HITZE = 1, HOECHSTE = STUFEN.length - 1, regler = () => stufe === HITZE;
const st = () => STUFEN[stufe], letzte = n => STUFEN[n].zu.length - 1, da = () => S && S.uk >= st().zu[Z.ph] - 1e-6;
const EIN = { '#kette': [2, 0], '#flasche': [4, 0] };
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const passt = () => Z.T >= GUT[0] && Z.T <= GUT[1];
function text() {
  if (regler()) return Z.T > GUT[1] + 20 ? 'Zu heiß! Die Stücke zerfallen zu Ruß, und der verstopft das Rohr. Nimm Hitze weg!' : passt() ? 'Genau richtig! Die Ketten brechen in kurze Stücke. Dieses Gas heißt Ethen, und aus ihm wird Kunststoff.' : Z.T < 560 ? 'Benzin besteht aus Ketten mit etwa 5 bis 10 Kohlenstoffen. Mach es heiß, bis sie zerbrechen!' : Z.T < GUT[0] ? 'Die ersten Ketten brechen schon. Noch heißer!' : 'Fast! Ein kleines bisschen weniger.';
  return st().text[Z.ph];
}
function knoepfe() {                                                            // [gelb, blau]
  if (regler()) return [fertig ? 'Die Stücke ansehen' : '']; const d = da(); let blau = ''; if (Z.ph && (st().dauer?.[Z.ph] || 0) >= 4) blau = 'Nochmal';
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
  if (!regler()) return; const b = round(100 * bruch(Z.T) * (1 - russ(Z.T))), r = russ(Z.T); setze('w1', b + NB + '%'); setze('w2', r > .6 ? 'sehr viel' : r > .05 ? 'etwas' : 'keiner'); $('w1').style.color = b >= 95 ? 'var(--gut)' : ''; $('w2').style.color = r > .05 ? 'var(--rot)' : 'var(--gut)'; setze('so', Z.T + NB + '°C');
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
  const s = STUFEN[n], p = zurueck ? letzte(n) : 0; S.ziel = blick(n, p); fertig = zurueck && n === HITZE; Object.assign(Z, { ph: p, T: fertig ? 850 : 200 }); $('hitz').value = Z.T; S.uk = zurueck ? s.zu[p] : s.von ?? 0; ruhe = zurueck ? 0 : PAUSE; gut = 0; ruf('rs', n === HITZE && !zurueck);
}
function fliege(n) {
  plan = []; bereit = false; const vor = n > stufe, a = STUFEN[stufe].wo, b = STUFEN[n].wo; stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283; const an = () => { bereit = true; zeige(); if ($('karte').hidden && document.activeElement === document.body) $('eins').focus({ preventScroll: true }); };
  const ziel = blick(n, vor ? 0 : letzte(n)); if (a === b) { richte(n, !vor); S.fahr(ziel, .7); spaeter(.7, an); return zeige(); }
  ton.ping(vor ? 240 : 480, 1.2, .05, 'sine', vor ? 2 : .5); const d = vor ? 1.1 : .7, weit = z => ({ ...z, b: z.b * 1.7, h: z.h * 1.7 }); S.fahr(vor ? S.nah(a) : weit(S.B[a]), d);
  spaeter(d, () => { schnitt(b, vor ? weit(S.B[ziel]) : S.nah(b), vor); richte(n, !vor); S.fahr(ziel, 1.3); spaeter(1.3, an); }); zeige();
}
function phase(p, neu) { Z.ph = p; if (neu) { ruhe = PAUSE; S.uk = st().zu[p - 1] ?? st().von ?? 0; } else { S.uk = st().zu[p]; ruhe = 0; } const b = blick(stufe, p); if (b !== S.ziel) S.fahr(b, 1.5); S.ziel = b; zeige(); }
function los() {
  if (!bereit || !knoepfe()[0]) return; ton.start(); if (Z.ph < letzte(stufe)) { ton.ping([0, 0, 420, 300, 200, 360][stufe] || 300, .5, .08, 'triangle', 1.3); return phase(Z.ph + 1, true); }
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
const SCHLUSS = { frage: 'Wie wird aus Benzin eine Flasche?', antwort: 'Aus kurzen Stücken werden sehr lange Ketten.', punkte: [['brechen', 'Große Hitze zerbricht das Benzin in kleine Stücke.'], ['kette', 'Die Stücke hängen sich zu Ketten mit Tausenden Gliedern aneinander.'], ['flasche', 'Heiß kann man sie formen, kalt werden sie fest.']], mehr: [['mehr', 'Mehr erfahren'], ['vorn', 'Von vorn']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(null), fertig: heim, mehr: auswahl, vorn: () => raus(() => fliege(0)) }); platz(); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html, knopf, weiter) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">${knopf}</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = zu; k.querySelector('.gold').onclick = () => { dann = weiter || null; zu(); }; platz(); }
const BILD = { kopf: '<circle cx="24" cy="15" r="8"/><path d="M8 42q1-15 16-15t16 15"/>', blatt: '<path d="M12 6h18l8 8v28H12zM30 6v8h8M18 22h14M18 29h14M18 36h8"/>', waage: '<path d="M24 8v32M14 40h20M8 14l32 4M8 14l-5 12h10zM40 18l-5 12h10z"/>', turm: '<path d="M16 42V12q0-6 6-6t6 6v30M10 42h30M16 20h12M16 30h12M28 16h8v26"/>', flasche: '<path d="M20 6h8v7q7 4 7 11v18H13V24q0-7 7-11zM13 28h22"/>' };
const THEMEN = [['raff', 'turm', 'Woher kommt das Benzin? Zur Raffinerie'], ['sorten', 'flasche', 'Welche Kunststoffe gibt es?'], ['namen', 'kopf', 'Wer hat es erfunden?'], ['belegt', 'blatt', 'Was ist belegt?']];
function auswahl() { tafel('Mehr erfahren', `<div class="bilder themen">${THEMEN.map(([n, b, t]) => `<button data-n="${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${BILD[b]}</svg><span>${t}</span></button>`).join('')}</div>`, 'Zum Abschluss'); for (const x of $('karte').querySelectorAll('.themen button')) x.onclick = () => ({ raff: () => { location.href = 'raffinerie.html'; }, sorten, namen, belegt })[x.dataset.n](); }
function sorten() { tafel('Welche Kunststoffe gibt es?', '<p><b>Polyethylen (PE):</b> Tüten, Flaschen für Spülmittel, Kanister. Davon handelt diese Seite.</p><p><b>Polypropylen (PP):</b> Becher, Brotdosen, Flaschendeckel. An der Kette hängt regelmäßig ein kleiner Seitenarm.</p><p><b>PET:</b> Flaschen für Wasser und Limonade, auch Fleecepullover. Diese Kette enthält zusätzlich Sauerstoff.</p><p><b>PVC:</b> Rohre und Fensterrahmen. An der Kette sitzt Chlor.</p><p>Alle diese Kunststoffe werden in der Hitze weich. Andere, zum Beispiel Bakelit, sind zu einem festen Netz verbunden. Sie schmelzen nie wieder und verkohlen, wenn es zu heiß wird.</p>', 'Zur Auswahl', auswahl); }
function namen() { tafel('Wer hat es erfunden?', liste([['1898', 'Hans von Pechmann', 'findet Polyethylen zufällig im Labor. Niemand weiß etwas damit anzufangen.'], ['1907', 'Leo Baekeland', 'entwickelt Bakelit, einen harten Kunststoff, der nicht mehr schmilzt.'], ['1920', 'Hermann Staudinger', 'erkennt, dass solche Stoffe aus sehr langen Ketten bestehen. Viele glauben ihm lange nicht. 1953 bekommt er den Nobelpreis.'], ['1933', 'Eric Fawcett und Reginald Gibson', 'erzeugen in England Polyethylen unter riesigem Druck.'], ['1951', 'J. Paul Hogan und Robert Banks', 'finden in den USA einen Katalysator mit Chrom.'], ['1953', 'Karl Ziegler', 'findet in Deutschland einen Katalysator, mit dem wenig Druck genügt. Giulio Natta entwickelt ihn in Italien weiter.'], ['1949', 'Gebrüder Hagen', 'bauen in Bonn eine Maschine, die Hohlkörper aus einem Kunststoffschlauch bläst.']].sort((a, b) => a[0] - b[0])), 'Zur Auswahl', auswahl); }
function belegt() { tafel('Was ist belegt?', `<ul><li>Spalten: Im Werk wird Benzin mit Wasserdampf für weniger als eine Sekunde auf 800 bis 900 °C erhitzt (Wikipedia). Wie schnell die Ketten bei anderer Hitze brechen, haben wir angenommen. Den Wasserdampf zeigen wir nicht.</li><li>Gezeigt ist Oktan. Es zerfällt hier glatt in vier Ethen und einen Wasserstoff. In Wirklichkeit entsteht ein Gemisch, und Ethen ist nur ein Teil davon.</li><li>Kette: Ethen wird am Katalysator eingebaut. Im Bild sind es 9 Stücke, in echten Ketten Tausende. Farben und Größen der Atome sind erfunden.</li><li>Glatte Ketten: Dichte 0,94 bis 0,97, sie schmelzen bei 130 bis 140 °C. Verzweigte: 0,915 bis 0,935 Gramm je Kubikzentimeter, schon ab etwa 85 °C weich. Auch glatte Ketten sind in Wirklichkeit nicht überall so ordentlich.</li><li>Flasche: Das Verfahren heißt Extrusionsblasformen. Getränkeflaschen aus PET werden etwas anders geblasen.</li><li>Müll: Von 6,3 Milliarden Tonnen Abfall bis 2015 wurden 9 % wieder zu Kunststoff, 12 % verbrannt, 79 % landeten auf Deponien oder in der Umwelt. Das sind Zahlen für die ganze Welt. In Deutschland wurden 2023 rund 38 % wieder zu Kunststoff, 61 % wurden verbrannt und lieferten dabei Wärme oder Strom (Umweltbundesamt).</li><li>Alles läuft in Zeitlupe und ist nicht maßstäblich.</li></ul>`, 'Zur Auswahl', auswahl); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 1.5 && S.nach.guete > 1) { S.nach.guete = 0; traege = 0; } else if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (bereit && !S.fahrt) { const z = st().zu[Z.ph], a = st().zu[Z.ph - 1] ?? st().von ?? 0, d = st().dauer?.[Z.ph] || 0; if (ruhe > 0) ruhe -= dt; else if (S.uk < z) { S.uk = d ? min(z, S.uk + (z - a) / d * dt) : z; if (S.uk >= z) S.uk = z; } }
  if (regler() && bereit && !fertig) { gut = passt() ? gut + dt : 0; if (gut > 3) { fertig = true; ton.gut(); } }   if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); if (bereit) { const s = text() + knoepfe(); if (s !== stand) { stand = s; zeige(); } else werte(); }
}
const alle = {};
function schilder(orte) {                                                       // Wort mit feiner Linie zu einem Punkt am Teil, immer ganz im Bild
  const feld = $('schilder'), da = []; for (const n in orte) if (!alle[n]) { const w = Object.assign(document.createElement('div'), { className: 'sch', textContent: n }), l = Object.assign(document.createElement('i'), { className: 'linie' }); feld.append(l, w); alle[n] = { w, l }; }
  for (const n in alle) { const { w, l } = alle[n], o = orte[n]; w.style.visibility = l.style.visibility = o ? 'visible' : 'hidden'; if (!o) continue; const b = w.offsetWidth / 2 + 8, h = w.offsetHeight / 2, x = max((innerHeight <= 520 && o.ty < 50 ? max(F.x, 104) : F.x) + b, min(F.x + F.w - b, o.tx)), y0 = max(F.y + h, min(F.y + F.h - h - 2, o.ty)), x_ = x, y = (() => { let z = y0; for (let i = 0; i < 3; i++) for (const q of da) if (abs(q.x - x) < q.b + b - 10 && abs(q.y - z) < q.h + h) { z = q.y + (z >= q.y ? 1 : -1) * (q.h + h + 1); if (z > F.y + F.h - h - 2) z = q.y - q.h - h - 1; } da.push({ x, y: z, b, h }); return z; })(), dx = x_ - o.x, dy = y - o.y, k = min(1, max(0, 1 - 1 / max(abs(dx) / b, abs(dy) / (h + 1), 1))); w.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; l.style.transform = `translate(${o.x}px,${o.y}px) rotate(${Math.atan2(dy, dx)}rad)`; l.style.width = hypot(dx, dy) * k + 'px'; }
}
function male() { S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); schilder(bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}); }
$('hitz').oninput = () => { ton.start(); ruf('rs', false); Z.T = +$('hitz').value; if (!passt()) gut = 0; zeige(); };
$('haupt').prepend($('zurueck')); $('eins').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  g.addEventListener('pointerup', () => { q = null; }); g.addEventListener('pointercancel', () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Werk($('gl')); $('eins').disabled = false; if (EIN[location.hash]) { const [n, p] = EIN[location.hash]; stufe = n; S.setzeStufe(STUFEN[n].wo); richte(n); Z.ph = p; S.uk = STUFEN[n].zu[p]; ruhe = 0; S.ziel = blick(n, p); S.fahr(S.ziel, 0); } zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
