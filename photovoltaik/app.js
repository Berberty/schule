// Ablauf: Modul, Zelle, Kristall, Grenzschicht, Stromkreis, dann tiefer: Farben, Bilanz, freiwillig zweite Schicht, auftauchen. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { SAEULEN, vielfach, loest, rest } from './rechnung.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { beschrifte, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, hypot, exp, log10, round } = Math, NB = '\u00a0', ton = new Ton();
let S, stufe = 0, plan = [], uhr = 0, bereit = true, seit = 0, blende = null, fertig = {}, farben = {}, farbe = null, gesehen = false;
const Z = { kreis: false, licht: false, regen: 0, regnet: false, zwei: 0, schicht: 0, tandem: false, fuegt: false, fuge: 0, schickt: false, schub: 0, hell: 0 };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel
// stufe: 0 Modul, 1 Zelle, 2 Kristall, 3 Grenzschicht ganz nah, 4 Strom, 5 Farben, 6 Bilanz, 7 zweite Schicht, 8 wieder draußen
const WO = ['modul', 'zelle', 'kristall', 'grenze', 'zelle', 'kristall', 'bilanz', 'bilanz', 'modul'], RUHE = ['modul', 'zelle', 'kristall', 'grenze', 'strom', 'kristall', 'bilanz', 'bilanz', 'modul'], BREIT = { modul: 2.2, zelle: 3.5e-4, grenze: 1e-6, kristall: 1.4e-9, bilanz: 2.2 };      // Breite des Bilds in Metern
const LESEN = 11;                                                               // so lange bleibt der erste Satz zum Stromkreis stehen: erst lesen und zusehen, dann weiter
let breit = BREIT.modul, breitVon = 1, breitZu = 1, breitT = 1, breitD = 1;

// ---------- Bedienteile ----------
let satzJetzt = $('satz').firstElementChild.textContent; const ANFANG = satzJetzt;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const laeuft = () => stufe === 3 ? !!S && (Z.fuegt && Z.fuge < S.gfuegen || Z.schickt && Z.schub < S.gdauer) : stufe === 2 || stufe === 5 ? !!S?.schuss && !S.schuss.fertig : stufe === 6 ? Z.regnet && Z.regen < S.fallzeit : stufe === 7 ? (Z.tandem ? Z.zwei < S.wechselzeit : Z.zwei > 0) : false;
function text() {
  const s = S?.schuss, l = laeuft();
  if (stufe === 0) return ANFANG; if (stufe === 1) return 'Eine Solarzelle im Schnitt, dünner als zwei Haare. Winzige Pyramiden oben fangen das Licht ein.';
  if (stufe === 2) return s && !s.traf ? 'Ein Lichtteilchen kommt …' : s && l ? 'Das Licht hat ein Elektron losgeschlagen. Zurück bleibt ein Loch.' : fertig[2] ? 'Das Elektron fiel zurück ins Loch. So entsteht noch kein Strom.' : 'Silizium von innen: Elektronen, die blauen Kugeln, halten die Atome zusammen. Schick Licht hinein!';
  if (stufe === 3) return Z.schickt ? l ? Z.schub < S.GP ? 'Ein Lichtteilchen kommt …' : Z.schub < S.GZ ? 'Unten irrt ein Elektron umher, bis es an die Grenzschicht gerät …' : Z.schub < S.GR ? 'Gepackt! Plus zieht es hinauf, und Minus schiebt nach.' : 'Und umgekehrt? Ein Elektron von oben prallt an Minus ab.' : 'Hinauf geht es leicht, hinunter stößt Minus die Elektronen zurück. Die Grenzschicht ist eine Einbahnstraße!' : Z.fuegt ? l ? Z.fuge < 1.5 ? 'Beide Hälften berühren sich …' : 'Überzählige Elektronen von oben füllen die Löcher unten.' : 'Den Atomen oben fehlt nun ein Elektron, unten haben sie eines zu viel. So entstehen Plus und Minus.' : 'Oben Silizium mit Phosphor: Elektronen zu viel. Unten Silizium mit Bor: Elektronen fehlen. Füge beide zusammen!';
  if (stufe === 4) return Z.licht ? gesehen ? 'Zurück zum Loch kommt das Elektron nur außen herum, durch die Lampe. Das ist der Strom!' : 'Die Elektronen irren umher. Gerät eines in die Grenzschicht, zieht Plus es sofort hinauf.' : fertig[4] ? 'Kein Licht, keine neuen Elektronen, kein Strom.' : 'Die ganze Zelle, oben und unten mit einer Lampe verbunden. Schalte das Licht ein und verfolge die Elektronen!';
  if (stufe === 5) return farbe && !l || s?.traf ? { infrarot: 'Zu schwach: Dieses Infrarot fliegt einfach hindurch.', rot: 'Stark genug! Die übrige Energie lässt die Atome zittern. Das ist Wärme.', blau: 'Auch Blau löst nur ein Elektron. Mehr als die Hälfte seiner Energie wird Wärme.' }[farbe] : l ? 'Reicht die Energie?' : 'Jede Farbe hat Lichtteilchen mit anderer Energie. Welche löst ein Elektron? Probiere alle drei!';
  if (stufe === 6) return l ? 'Jede Kugel ist ein Hundertstel der Energie im Sonnenlicht.' : fertig[6] ? `Höchstens ein Drittel wird Strom, selbst in einer perfekten Siliziumzelle. Der Rekord liegt bei 28${NB}%.` : 'Hundert Kugeln Sonnenenergie. Wie viele davon werden Strom?';
  if (stufe === 7) return Z.tandem ? l ? 'Die obere Schicht holt mehr Energie aus sichtbarem Licht, Infrarot geht weiter ans Silizium.' : `Weniger Wärme, mehr Strom: 45 statt 33 sind möglich. Im Labor sind rund 35${NB}% geschafft.` : 'Der Trick heißt Tandemzelle: eine zweite Schicht, die sichtbares Licht besser nutzt. Leg sie auf!';
  return 'Licht löst Elektronen, die Grenzschicht gibt ihnen eine Richtung. So entsteht Strom ganz ohne bewegte Teile.';
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Erste brauchbare Solarzelle: Chapin, Fuller und Pearson, 1954', 2: 'Licht kommt in Teilchen: Albert Einstein, 1905', 3: 'Grenzschicht im Silizium: Russell Ohl, 1940', 4: 'Strom aus Licht entdeckt: Edmond Becquerel, 1839', 6: 'Grenze berechnet: William Shockley und Hans Queisser, 1961' };
function zeige() {
  const e = $('eins'), n = $('noch'), l = laeuft(), ok = fertig[stufe], alleDrei = farben.infrarot && farben.rot && farben.blau;
  const t = ['Hineinfliegen', 'Bis zu den Atomen', ok ? 'Zur Grenzschicht' : 'Lichtteilchen schicken', ok ? 'In die ganze Zelle' : Z.fuegt && (Z.schickt || !l) ? 'Lichtteilchen schicken' : 'Zusammenfügen', ok ? 'Welches Licht wirkt?' : 'Licht einschalten', 'Und im Sonnenlicht?', ok ? 'Wieder auftauchen' : 'Sonne einschalten', Z.tandem ? 'Wieder auftauchen' : 'Zweite Schicht auflegen', 'Zum Schluss'][stufe], nt = (stufe === 2 || stufe === 3) && ok ? 'Noch eines' : stufe === 4 && ok ? Z.licht ? 'Licht aus' : 'Licht an' : stufe === 6 && ok ? 'Geht es besser?' : stufe === 7 && Z.tandem ? 'Schicht abnehmen' : '';
  if (e.textContent !== t) seit = performance.now(); e.textContent = t; $('haupt').hidden = stufe === 5 && !alleDrei; n.textContent = nt; n.hidden = !nt; for (const x of [e, n]) x.setAttribute('aria-disabled', !bereit || l);
  $('farben').hidden = $('energie').hidden = stufe !== 5; $('mass').hidden = stufe !== 1 && stufe !== 2; let dran = !alleDrei; for (const b of $('farben').children) { const a = b.dataset.art, neu = !farben[a]; b.classList.toggle('da', !neu); b.classList.toggle('gold', neu && dran && !l); if (neu) dran = false; b.setAttribute('aria-disabled', !bereit || l); }
  const v = farbe && vielfach(farbe), r = v && loest(farbe); $('nutz').style.width = v ? min(1, v) * 38.5 + '%' : 0; $('nutz').style.background = !v || r ? '' : '#8a93ad'; $('ueber').style.left = '38.5%'; $('ueber').style.width = r ? (v - 1) * 38.5 + '%' : 0; $('el').textContent = !v ? '' : r ? `${round(rest(farbe) * 100)}${NB}% werden Wärme` : 'reicht nicht'; $('nl').textContent = 'nötig';
  $('zahlen').hidden = WO[stufe] !== 'bilanz' || !$('karte').hidden; document.body.classList.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; if (bereit) { satz(text()); wer(WER[stufe]); } weit($('unten'), stufe === 7 ? null : stufe / 8); platz();
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6; if (WO[stufe] === 'bilanz') b -= flach ? 38 : 50;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function meter(x) { const z = (v, n) => v.toFixed(n).replace('.', ','); return x >= 1 ? `${z(x, 1)}${NB}m` : x >= .01 ? `${z(x * 100, 0)}${NB}cm` : x >= 1e-5 ? `${z(x * 1000, x < .001 ? 2 : 0)}${NB}mm` : x >= 1e-7 ? `${z(x * 1e6, 1)}${NB}Tausendstel${NB}mm` : `${z(x * 1e9, 1)}${NB}Millionstel${NB}mm`; }

// ---------- Flug von einer Größe zur nächsten: Das alte Bild wächst oder schrumpft weiter, während es im neuen aufgeht ----------
function schnitt(n, von, hinein) { const c = $('blende'), g = $('gl'); S.setze(); S.male(); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); blende = { t: 0, d: hinein === null ? .8 : .55, hinein }; blendeZeigen(); S.setzeStufe(n); S.fahr(von, 0); }
function blendeZeigen() { const c = $('blende'); if (!blende) { c.style.opacity = 0; return; } const k = blende.t / blende.d, s = blende.hinein === null ? 1 : blende.hinein ? 1 + k * .9 : 1 - k * .45; c.style.opacity = 1 - k * k * (3 - 2 * k); const x = F.x + F.w / 2, y = F.y + F.h / 2; c.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`; }
const TIEF = ['modul', 'zelle', 'grenze', 'kristall'], HIN = { 'modul zelle': ['modulNah', 'zelleOben', 2], 'zelle kristall': ['zelleNah', 'kristallWeit', 1.6], 'zelle grenze': ['zelleNahGrenze', 'grenzeWeit', 1.6], 'grenze kristall': ['grenzeNah', 'kristallWeit', 1.6] };      // letzter Blick der alten Größe, erster der neuen, Dauer
function zustand(n) {                                                           // was in Stufe n zu sehen ist, bevor man etwas tut
  Z.kreis = n === 4; Z.licht = n === 4 && !!fertig[4]; Z.hell = 0; gesehen = false; if (n === 4) { S.kam = undefined; S.fluss = 0; } Z.fuegt = Z.schickt = n === 3 && !!fertig[3]; Z.fuge = Z.schub = Z.fuegt ? 99 : 0; S.schuss = null; S.hitze = 0; farbe = null; Z.regnet = n > 5 && n < 8 && !!fertig[6]; Z.regen = Z.regnet ? 99 : 0; Z.tandem = n === 7 && !!fertig[7]; Z.schicht = Z.tandem ? 1 : 0; Z.zwei = Z.tandem ? 99 : 0;
}
function fliege(n) {
  plan = []; bereit = false; const alt = stufe, a = TIEF.indexOf(WO[alt]), b = TIEF.indexOf(WO[n]); stufe = n; for (const i of ['a', 'b']) S.dreh[i] %= 6.283;
  const an = () => { bereit = true; zeige(); }; if (WO[n] === WO[alt]) { zustand(n); S.fahr(RUHE[n], 1.2); spaeter(.5, an); return zeige(); }
  if (HIN[[TIEF[min(a, b)], TIEF[max(a, b)]].join(' ')]) {
    const rein = b > a, h = HIN[[TIEF[min(a, b)], TIEF[max(a, b)]].join(' ')]; breitVon = breit; breitZu = BREIT[WO[n]]; breitT = 0; breitD = h[2] + 1.4; ton.ping(rein ? 220 : 520, 1.6, .06, 'sine', rein ? 2.4 : .42); S.fahr(rein ? h[0] : h[1], h[2]);
    spaeter(h[2], () => { zustand(n); schnitt(WO[n], rein ? h[1] : h[0], rein); S.fahr(RUHE[n], 1.6); spaeter(1.6, an); }); satz(rein ? b === 1 ? 'Näher heran, durch das Glas …' : 'Noch hunderttausendmal näher …' : 'Wieder ein Stück hinaus …');
  } else { breitT = 1; breit = BREIT[WO[n]]; zustand(n); schnitt(WO[n], RUHE[n], null); spaeter(.8, an); }
  zeige();
}
function schiesse(art) { farbe = stufe === 5 ? art : null; S.schiesse(art, stufe === 2); S.schuss.stufe = stufe; ton.ping({ infrarot: 200, rot: 300, gelb: 380, blau: 560 }[art], 1.6, .08, 'triangle', 1.25); zeige(); }
function fuegen() { Z.fuegt = true; Z.fuge = 0; ton.ping(180, .9, .12, 'sine', 1.4); zeige(); }
function grenzschuss() { Z.schickt = true; Z.schub = 0; ton.ping(380, 1.2, .08, 'triangle', 1.25); zeige(); }
function schicht(an) { Z.tandem = an; if (an) fertig[7] = true; else fertig[7] = false; ton.ping(an ? 300 : 420, .5, .1, 'sine', an ? 1.6 : .6); zeige(); }
function los() {
  if (!bereit || laeuft()) return; ton.start(); if (stufe === 2 && !fertig[2]) return schiesse('gelb'); if (stufe === 3 && !fertig[3]) return Z.fuegt ? grenzschuss() : fuegen(); if (stufe === 4 && !fertig[4]) { Z.licht = true; fertig[4] = true; ton.gut(); return zeige(); } if (stufe === 6 && !fertig[6]) { Z.regnet = true; return zeige(); } if (stufe === 7 && !Z.tandem) return schicht(true);
  if (stufe === 8) return abschluss(); fliege(stufe === 6 ? 8 : stufe + 1);      // die zweite Schicht (7) ist ein freiwilliger Abstecher
}
function nochmal() { if (!bereit || laeuft()) return; ton.start(); if (stufe === 2) schiesse('gelb'); else if (stufe === 3) grenzschuss(); else if (stufe === 4) { Z.licht = !Z.licht; ton.ping(Z.licht ? 420 : 260, .12, .18, 'triangle', Z.licht ? 1.5 : .7); zeige(); } else if (stufe === 6) fliege(7); else if (stufe === 7) schicht(false); }
function zurueck() { ton.start(); if (!$('karte').hidden) return $('karte').classList.contains('ende') ? raus() : zu(); if (!stufe) return; if (!bereit) { plan = []; blende = null; blendeZeigen(); S.setzeStufe(WO[stufe]); zustand(stufe); S.fahr(RUHE[stufe], 0); breitT = 1; breit = BREIT[WO[stufe]]; } fliege(stufe === 8 && !fertig[7] ? 6 : stufe - 1); }

// ---------- Tafel ----------
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Nichts dreht sich, nichts brennt. Woher kommt der Strom?', antwort: 'Licht schlägt Elektronen los.', punkte: [['licht', 'Trifft ein Lichtteilchen auf das Silizium, kommt ein Elektron frei.'], ['schichten', 'Die Grenzschicht gibt allen die gleiche Richtung. Das ist der Strom.'], ['anteil', 'Eine einfache Zelle macht höchstens ein Drittel des Lichts zu Strom.']], mehr: [['tandem', 'Geht es noch besser?'], ['echt', 'Was ist belegt?'], ['erf', 'Wer hat es erfunden?']] };
let amEnde = false; const raus = f => { amEnde = false; zu(); f?.(); };
function abschluss() { amEnde = true; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, tandem: () => raus(() => fliege(7)), echt: belegt, erf: erfinder }); platz(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); $('noch').focus({ preventScroll: true }); }
const ERFINDER = [
  ['1839', 'Edmond Becquerel', 'entdeckt, dass Licht Strom erzeugen kann, an Metallplatten in einer Flüssigkeit.'],
  ['1883', 'Charles Fritts', 'baut die erste Solarzelle aus einem festen Stoff, aus Selen. Nicht einmal ein Hundertstel des Lichts wird Strom.'],
  ['1905', 'Albert Einstein', 'erklärt, warum Licht Elektronen herausschlagen kann: Es kommt in einzelnen Teilchen. Dafür erhält er den Nobelpreis.'],
  ['1940', 'Russell Ohl', 'stößt in einem gesprungenen Stück Silizium auf die Grenzschicht.'],
  ['1954', 'Daryl Chapin, Calvin Fuller und Gerald Pearson', 'bauen die erste brauchbare Solarzelle aus Silizium.'],
  ['1961', 'William Shockley und Hans Queisser', 'berechnen, wie viel Licht eine einfache Zelle höchstens in Strom verwandeln kann.'],
];
function belegt() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li>Ein Lichtteilchen braucht in Silizium mindestens 1,12 Elektronenvolt, um ein Elektron zu lösen. In dieser winzigen Einheit misst man die Energie einzelner Teilchen. Rotes Licht bringt rund 1,9 mit, blaues 2,8. Unser Infrarot (1400${NB}Millionstel Millimeter Wellenlänge) hat nur 0,9. Infrarot knapp neben dem Rot reicht noch aus.</li><li>Die 100 Kugeln sind gerechnet, nicht gemessen: genormtes Sonnenlicht auf eine perfekte Zelle, nach dem Verfahren von William Shockley und Hans-Joachim Queisser (1961). „Restverlust“ heißt: Auch eine perfekte Zelle leuchtet selbst ein wenig und gibt die Energie der Elektronen nicht ganz weiter.</li><li>Echtes Silizium kommt nach heutiger Rechnung auf höchstens 29,4${NB}%. Rekorde im Labor, nach Meldungen der Hersteller aus dem Jahr 2026: 28,1${NB}% mit Silizium allein, rund 35${NB}% als Tandem. Gute Module zum Kaufen: rund 24${NB}%.</li><li>Die zweite Schicht besteht meist aus Perowskit, einem Kristall, der erst ab etwa 1,7 Elektronenvolt Licht aufnimmt. Sie hält bisher nicht so lange wie Silizium.</li><li>Die Grenzschicht: In Silizium steckt oben etwas Phosphor, unten etwas Bor. In echt kommt nur auf viele Tausend Siliziumatome ein solches Fremdatom, und die Schicht ist weniger als einen Tausendstel Millimeter dick. Fachleute sagen pn-Übergang.</li><li>Der Weg der Elektronen: Das Feld der Grenzschicht wirkt nur in ihr selbst. Darunter irren die Elektronen ziellos umher, Fachleute sagen Diffusion. Viele erreichen so die Grenzschicht, manche fallen vorher in ein Loch zurück. Wie viele von ihnen das sind, ist hier frei gewählt.</li><li>Vereinfacht: Pyramiden, Grenzschicht und alle Teilchen sind stark vergrößert. Viele neue Zellen sammeln beide Seiten des Stromkreises auf der Rückseite, das Prinzip ist dasselbe.</li><li>Modul, Lampe und Farben sind frei gestaltet.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  tafelAuf();
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Schließen</button></div>`; tafelAuf(); }
function tafelAuf() { const k = $('karte'); k.classList.remove('ende'); k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz(); }
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus.
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#eins') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0, lief = false, traf = 0, floss = false;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (!bereit) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4);
  if (Z.fuegt) Z.fuge = min(99, Z.fuge + dt); Z.hell = Z.licht ? Z.hell + dt : 0; if (Z.schickt) Z.schub = min(99, Z.schub + dt); if (Z.regnet) Z.regen = min(99, Z.regen + dt); Z.schicht = max(0, min(1, Z.schicht + (Z.tandem ? dt : Z.zwei > 0 ? 0 : -dt) / .9)); if (Z.tandem) { if (Z.schicht >= 1) Z.zwei = min(99, Z.zwei + dt); } else Z.zwei = max(0, min(Z.zwei, S.wechselzeit) - dt);
  if (blende && (blende.t += dt) >= blende.d) blende = null; blendeZeigen(); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt);
  if (breitT < 1) { breitT = min(1, breitT + dt / breitD); const q = breitT * breitT * (3 - 2 * breitT); breit = 10 ** (log10(breitVon) + (log10(breitZu) - log10(breitVon)) * q); } $('mw').textContent = meter(breit); if (!bereit) return;
  // Was gerade fertig wurde, ändert Satz und Knöpfe
  const l = laeuft(), t = S.schuss?.traf || stufe === 3 && l && Z.schub > S.GP ? stufe === 3 && Z.schub > S.GR ? 2 : 1 : 0, f = stufe === 4 && S.fluss > .5 && Z.hell > LESEN || stufe === 3 && (Z.schickt ? Z.schub > S.GZ : Z.fuge > 1.5); if (t && !traf) ton.ping(900, .25, .14, 'sine', 1.5); if (f && Z.licht) gesehen = true; if (f && !floss && stufe === 3) ton.ping(Z.schickt ? 420 : 520, .4, .1, 'sine', 1.8); if (lief && !l) { if (stufe === 3) { if (Z.schickt) fertig[3] = true; ton.gut(); } if (stufe === 2) fertig[2] = true; if (stufe === 5 && farbe) { farben[farbe] = true; if (farben.infrarot && farben.rot && farben.blau) fertig[5] = true; } if (stufe === 6) { fertig[6] = true; ton.gut(); } if (stufe === 7 && Z.tandem) ton.gut(); }
  if (l !== lief || t !== traf || f !== floss) { lief = l; traf = t; floss = f; zeige(); }
}
const felder = SAEULEN.map((n, i) => { const d = document.createElement('div'); d.innerHTML = `<b>0</b>${n}`; d.style.color = ['#ffd23a', '#ff9d52', '#c9d5f7', '#ff6476'][i]; $('zahlen').append(d); return d; });
function male() {
  S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); const orte = bereit && $('karte').hidden && !S.fahrt ? S.orte(Z) : {}, feld = $('schilder'); beschrifte(feld, orte, { l: F.x, r: F.x + F.w, o: F.y + 6, u: F.y + F.h + 10 }); for (const e of feld.children) e.style.visibility = e.textContent in orte ? 'visible' : 'hidden';
  if (!$('zahlen').hidden) S.saeulen().forEach((p, i) => { felder[i].style.transform = `translate(${p.x}px,${p.y + 3}px) translate(-50%,0)`; const t = String(S.stand?.[i] ?? 0), b = felder[i].firstChild; if (b.textContent !== t) b.textContent = t; });
}
$('eins').onclick = los; $('noch').onclick = nochmal; $('zurueck').onclick = zurueck; for (const b of $('farben').children) b.onclick = () => { if (bereit && !laeuft()) { ton.start(); schiesse(b.dataset.art); } };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden && !$('karte').classList.contains('ende')) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || !bereit) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = q.a - dx * .007; S.dreh.b = max(-.9, min(1.2, q.b + dy * .005)); } });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }      // Umschauen mit dem Finger

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
