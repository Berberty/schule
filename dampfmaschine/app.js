// Ablauf: Wasser heizen, Dampf von Hand einmal nach oben und einmal nach unten lassen, dann schaltet das Rad selbst um. Immer ein Satz und ein gelber Knopf, Zurück in jedem Schritt, nichts schaltet von allein weiter. Nichts wird gespeichert.
import { Maschine, M, START, schieber, arbeit, nutzen } from './physik.js';
import { Szene } from './szene.js';
import { zustand, PAUSE } from './turbine.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { Ton } from './ton.js';
const $ = i => document.getElementById(i), cv = $('gl'), { min, max, round, hypot, PI, sin, cos } = Math, B = document.body.classList, ton = new Ton(), K = new Maschine(); let S = null;
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) B.add('museum');
let schritt = 0, dauer = 0, frei = false, sperre = 0, tippSatz = '', knopf = null, um = null, ruht = !!MUSEUM, ohne = 0, kaputt = false, karteAuf = false, tempo = 0, gezogen = false, knapp = false, lupe = false, weg = 0, weitest = 0, blende = 0, halbe = 0;
const wert = x => typeof x === 'function' ? x() : x, H = '<b class="heiss">', A = '<b class="kalt">';

// ---------- Der rote Faden ----------
// lage: So steht die Maschine zu Beginn des Schritts, damit auch „Zurück“ immer stimmt
const FADEN = [
  { satz: 'Links steht Wasser, rechts ein Kolben im Glas. Heiz das Wasser an!', los: ['Heizung einschalten', () => gehe(1)], namen: ['Wasser', 'Kolben', 'Rad'], lage: () => kalt() },
  { satz: () => K.p >= M.voll ? `Eingesperrt drückt der ${H}Dampf</b> kräftig nach außen. Lass ihn zum Kolben!` : K.T < 100 ? 'Das Wasser wird heiß …' : `Es kocht: Wasser wird zu ${H}Dampf</b>. Der braucht viel mehr Platz.`, los: () => K.p >= M.voll ? ['Dampf nach oben lassen', () => gehe(2)] : null, druck: true, namen: () => K.p > .8 ? ['Dampf', 'Kolben'] : ['Wasser', 'Kolben'], lage: () => { kalt(); K.heiz = true; } },
  { satz: () => K.hub ? `Der ${H}Dampf</b> drückt den Kolben nach unten.` : 'Der Kolben ist unten, das Rad hat sich halb gedreht. Und jetzt?', los: () => K.hub ? null : ['Dampf nach unten lassen', () => gehe(3)], namen: () => ['Schieber', 'Kolben'], lage: () => { heiss(START, 0, 0); K.s = .355; K.halb(); } },
  { satz: () => K.hub ? `Jetzt drückt der ${H}Dampf</b> von unten. Der alte strömt hinaus.` : 'Eine ganze Drehung! Aber willst du ewig von Hand umschalten?', los: () => K.hub ? null : ['Das Rad soll umschalten', () => gehe(4)], namen: () => ['Schieber', 'Kolben'], lage: () => { heiss(START + PI, M.voll, 0); K.s = -.355; K.halb(); } },
  { satz: () => dauer < 1.6 ? 'Eine Stange verbindet das Rad mit dem Schieber.' : 'Der Schieber lenkt den Dampf: mal nach oben, mal nach unten.', los: () => dauer > 1.8 ? ['Dampf an!', () => gehe(5)] : null, stange: true, namen: ['Schieber', 'Rad'], lage: () => { heiss(START, 0, 0); K.s = schieber(START); } },
  { satz: () => dauer < 5 ? 'Dampf dreht das Rad, das Rad schaltet um. Sie läuft von selbst!' : `Aber schau: Der Dampf strömt noch ${H}voller Kraft</b> hinaus. Verschwendet!`, zeitlupe: true, los: () => dauer > 6.5 ? ['Kann sie sparen?', () => gehe(6)] : null, stange: true, lage: () => { heiss(START, 0, 0); K.auto = true; K.s = schieber(START); K.f = 1; } },
  // Das Aha: Dampf früh absperren. Er dehnt sich aus und drückt allein weiter.
  { satz: () => !gezogen ? 'Sperr den Dampf früher ab. Wie weit kommst du mit dem grünen Balken?' : K.f <= ZIEL ? 'Ein Viertel Dampf, noch die halbe Arbeit: So schafft er doppelt so viel!' : knapp ? 'So geht wieder mehr Dampf verloren. Sparsam ist sie ganz rechts.' : K.f > .8 ? 'Gut so, der grüne Balken wächst. Schieb weiter!' : `Der eingesperrte Dampf dehnt sich aus und ${A}drückt allein weiter</b>. Noch früher!`, los: () => knapp ? ['Und heute?', () => gehe(7)] : null, regler: true, zeitlupe: true, stange: true, namen: () => gezogen ? [] : ['Ventil'], lage: () => { heiss(START, 0, 0); K.auto = true; K.s = schieber(START); gezogen = knapp = false; $('reg').value = 0; $('mehr').hidden = false; $('reg').classList.add('ruft'); K.f = 1; } },
  // Heute: dieselbe Idee, aber der Dampf dehnt sich durch viele Schaufelräder hindurch aus
  { turbine: true, satz: 'Eine Dampfturbine, wie im Kraftwerk: Der Dampf drückt nacheinander auf viele Schaufelräder.', los: ['Mit dem Dampf reisen', () => gehe(8)], namen: ['Schaufelräder', 'Dampf', 'Welle'], lage: () => { heiss(START, 0, 0); weg = 0; } },
  { turbine: true, reise: true, satz: () => weg < .02 ? `Heiß und eng gepresst kommt der ${H}Dampf</b> aus dem Kessel.` : weg < PAUSE[0] ? 'Jedes Rad nimmt ihm Druck und Wärme ab.' : weg < PAUSE[1] ? 'Zwischenhalt: Im Kessel wird er noch einmal erhitzt.' : weg < .97 ? 'Er braucht immer mehr Platz. Darum werden die Räder immer größer.' : `Rund 2000-mal so viel Platz wie am Anfang: Der ${A}Dampf</b> ist ausgenutzt.`, los: () => weitest >= .97 ? ['Was bleibt?', () => ergebnis()] : null, namen: () => weg > PAUSE[0] - .03 && weg < PAUSE[1] + .03 ? ['zum Kessel und zurück'] : [], lage: () => { heiss(START, 0, 0); weg = weitest = 0; $('weg').value = 0; $('weg').classList.add('ruft'); $('mit').hidden = false; } },
];
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in erfinder()
const WER = { 0: 'Erste brauchbare Dampfmaschine: Thomas Newcomen, 1712', 2: 'Kolben mit Dampf bewegt: Denis Papin, 1690', 3: 'Dampf von beiden Seiten: James Watt, 1782', 4: 'Schieber statt einzelner Ventile: William Murdoch, 1799', 6: 'Früher absperren: James Watt, 1782', 7: 'Turbine mit vielen Rädern: Charles Parsons, 1884' };
const FREI = { satz: 'Links ist die Maschine stark, rechts ist sie sparsam. Was nimmst du?', los: ['Von vorn', () => { frei = false; gehe(0); }], regler: true, zeitlupe: true, stange: true };
const kalt = () => { Object.assign(K, { w: START, om: 0, p: 0, po: 0, pu: 0, s: 0, auto: false, auf: false, heiz: false, hub: null, T: 20, f: 1 }); }, heiss = (w, po, pu) => { Object.assign(K, { w, om: 0, p: M.voll, po, pu, auto: false, heiz: true, hub: null, T: 100, f: 1 }); };
const ZIEL = .27, BESTE = nutzen(.25);                                          // so weit muss der Regler, damit es weitergeht; voller Balken am Anschlag
const nun = () => frei ? FREI : FADEN[schritt];
function gehe(n) { schritt = n; dauer = 0; B.toggle('idle', !n); FADEN[n].lage(); if (n) ton.start(); if (n === 1 || n === 2 || n === 3 || n === 4) ton.klick(); if (!!FADEN[n].turbine !== S.turbinenOrt) { S.turbinenOrt = !!FADEN[n].turbine; if (S.ortNeu) S.ortNeu(); blende = 1; S.dreh.a = S.dreh.b = 0; } S.raeume(n); S.heim = true; zeige(true); }
function zurueck() { if (frei) { frei = false; return gehe(8); } if (schritt) gehe(schritt - 1); }

let vonSelbst = false; function zeige(tipp) {
  if (kaputt) return; const F = nun(), t = wert(F.satz), l = wert(F.los); let neu = false; if (t !== tippSatz) { tippSatz = t; $('satz').innerHTML = `<p>${t}</p>`; neu = true; }
  if (wer(!frei && WER[schritt] || '')) neu = true;
  const k = l ? l[0] : ''; if (k !== knopf) { const L = $('los'); knopf = k; if (l) L.textContent = k; L.classList.toggle('weg', !l); if (l && !tipp) auftritt(L); sperre = performance.now() + 300; neu = true; }
  const z = !frei && !schritt; if ($('zur').hidden !== z) { $('zur').hidden = z; neu = true; } if ($('wert').hidden === !!F.druck) { $('wert').hidden = !F.druck; neu = true; } if ($('regler').hidden === !!F.regler) { $('regler').hidden = !F.regler; neu = true; } if ($('zwei').hidden === !!F.zeitlupe) { $('zwei').hidden = !F.zeitlupe; if (!F.zeitlupe) lupen(false); neu = true; } if ($('reise').hidden === !!F.reise) { $('reise').hidden = !F.reise; neu = true; } S.rohrZiel = F.stange ? 1 : 0; if (neu) platz();
}
const lupen = an => { lupe = an; $('zwei').setAttribute('aria-pressed', an); $('zwei').textContent = an ? 'Normal' : 'Zeitlupe'; };
let reiseAlt = ''; function reise() { const z = zustand(weg), p = z.p.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), s = p + round(z.T) + round(z.v); if (s === reiseAlt) return; reiseAlt = s; $('tp').textContent = p + '\u00a0bar'; $('tt').textContent = round(z.T) + '\u00a0°C'; $('tv').textContent = (z.v < 1000 ? round(z.v) : round(z.v / 100) * 100).toLocaleString('de-DE') + '\u00a0Liter'; $('weg').setAttribute('aria-valuetext', `${p} bar, ${round(z.T)} Grad, ${round(z.v)} Liter`); }
let anzeigeAlt = ''; function messe() {
  const p = K.p.toFixed(1).replace('.', ',') + '\u00a0bar', u = K.f, s = p + u; if (s === anzeigeAlt) return; anzeigeAlt = s; const [, o, b] = $('wert').children; o.textContent = p; o.classList.toggle('gut', K.p >= M.voll); b.firstElementChild.style.width = `${K.p / M.voll * 100}%`; for (const [n, v] of [['vd', u], ['va', arbeit(u)]]) $(n).textContent = round(v * 100) + '\u00a0%'; const mal = nutzen(u).toLocaleString('de-DE', { maximumFractionDigits: 1 }); $('vn').textContent = mal + '-mal'; $('vnb').style.width = `${nutzen(u) / BESTE * 100}%`; $('vnb').nextSibling.style.left = `${100 / BESTE}%`; $('reg').setAttribute('aria-valuetext', `Dampf strömt auf ${round(u * 100)} Prozent des Weges nach, ${mal}-mal so viel Arbeit aus gleich viel Dampf`);
}

// ---------- Tafeln ----------
let lebt = null, tafelZeit = 0; const ZUR = '<svg class="zpf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function tafel(html, bewegt = null) { const k = $('karte'); k.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + html; k.hidden = false; k.scrollTop = 0; lebt = bewegt; tafelZeit = 0; karteAuf = true; um = null; B.add('tafelauf'); $('unten').inert = cv.inert = true; const h = k.querySelector('h2'); h.id = 'ueber'; h.tabIndex = -1; h.focus({ preventScroll: true }); sperre = performance.now() + 300; lebt?.(0); platz(); }
function zu() { $('karte').hidden = true; lebt = null; karteAuf = false; B.remove('tafelauf'); $('unten').inert = cv.inert = false; sperre = performance.now() + 300; zeige(); platz(); $('los').focus({ preventScroll: true }); }
function ergebnis() {                                                          // Dieselbe Idee zweimal nebeneinander
  tafel(`<h2>Lass den Dampf sich ausdehnen</h2><div class="paar"><figure><h3>Deine Maschine</h3><b>5 bar</b>Druck<b>4-mal</b>so viel Platz am Ende</figure><figure><h3>Turbine im Kraftwerk</h3><b>272 bar</b>Druck<b>2000-mal</b>so viel Platz am Ende</figure></div><p>Je weiter sich Dampf ausdehnt, desto mehr Arbeit leistet er. Dabei wird er kälter: Aus seiner Wärme wird Bewegung.</p><p>Aber nie aus der ganzen: Auch in diesem Kraftwerk werden nur rund 43&nbsp;Prozent der Wärme zu Strom.</p><div class="reihe"><button class="gold" data-t="frei">Frei weiterprobieren</button><button data-t="erfinder">Wer hat es erfunden?</button><button data-t="belegt">Was ist belegt?</button><button data-t="zu">${ZUR}Zurück</button></div>`);
}
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>Das Gerät ist modern nachgestellt.</b> Aufbau und Ablauf entsprechen einer doppelt wirkenden Dampfmaschine, bei der der Dampf von beiden Seiten drückt. James Watt ließ sie 1782 patentieren. Glas, Edelstahl, elektrische Heizung und Leuchtanzeige sind unsere Zutat.</li>
<li><b>Dampf braucht Platz.</b> Ein Liter Wasser wiegt rund ein Kilogramm. Als Dampf von 100&nbsp;Grad füllt es beim üblichen Luftdruck rund 1700&nbsp;Liter. Eingesperrt bei höherem Druck ist es weniger.</li>
<li><b>Früh absperren.</b> Auch das steht in Watts Patent von 1782. Gerechnet ist mit der üblichen Näherung, dass Druck mal Rauminhalt beim Ausdehnen gleich bleibt: Ein Viertel des Dampfs leistet dann 52&nbsp;Prozent der Arbeit, dieselbe Menge Dampf also gut doppelt so viel. Dafür ist jeder einzelne Stoß schwächer. In echten Maschinen ist der Gewinn kleiner, weil der Zylinder abkühlt und Reibung dazukommt.</li>
<li><b>Heute.</b> 600&nbsp;Grad, 272&nbsp;bar und gut 43&nbsp;Prozent gelten für zwei Braunkohleblöcke, die seit 2012 in Neurath am Rhein laufen. Dort kommt der Dampf nach dem ersten Teil der Turbine zurück in den Kessel und wird bei 58,7&nbsp;bar auf 605&nbsp;Grad erhitzt.</li>
<li><b>Die Reise durch die Turbine</b> ist mit Dampftafeln berechnet. Angenommen sind neun Räder, ein Enddruck von 0,05&nbsp;bar und übliche Verluste. Echte Turbinen haben viel mehr Räder und mehrere Gehäuse. Das Bild ist nicht maßstäblich, und das Rad läuft hier stark verlangsamt: In Wirklichkeit sind es in Europa meist 50&nbsp;Umdrehungen in jeder Sekunde.</li>
<li><b>Gerechnet.</b> Kurbel, Stangen und Schieber bewegen sich genau nach ihren Maßen. Der Druck (5&nbsp;bar über dem Luftdruck) und die Drehzahl sind angenommene Werte für dieses Modell.</li>
<li><b>Vereinfacht.</b> Dampf ist unsichtbar. Die leuchtenden Punkte zeigen, wo er ist: orange mit viel Druck, blau verbraucht. Das Heizen dauert in Wirklichkeit viel länger. Über den obersten und untersten Punkt hilft der Schwung des schweren Rades.</li>
<li><b>Nicht nachbauen.</b> Ein Kessel unter Druck kann platzen.</li></ul>
<small>Quellen: James Watt, Patent von 1782 über die doppelt wirkende Maschine. Dampftafeln: 1&nbsp;kg Dampf füllt bei 100&nbsp;Grad 1,67&nbsp;m³. W. J. Tennant, The slide valve, simply explained. Zum Kraftwerk: Modern Power Systems, Neurath F and G set new benchmarks. Dampftafeln IAPWS-IF97.</small><div class="reihe"><button data-t="ergebnis">${ZUR}Zurück</button></div>`;
const ERFINDER = [
  ['1690', 'Denis Papin', 'bewegt zum ersten Mal einen Kolben in einem Zylinder mit Dampf. Es bleibt ein Versuch.'],
  ['1712', 'Thomas Newcomen und John Calley', 'bauen die erste brauchbare Dampfmaschine. Sie pumpt Wasser aus einem Kohlebergwerk. Das Patent dafür hatte ein anderer: Thomas Savery, für seine Dampfpumpe ohne Kolben von 1698.'],
  ['1769', 'James Watt', 'lässt den Dampf außerhalb des Zylinders abkühlen. Das spart viel Kohle. Erfunden hat er die Dampfmaschine also nicht, aber entscheidend verbessert.'],
  ['1782', 'James Watt', 'lässt den Dampf von beiden Seiten drücken und sperrt ihn früher ab.'],
  ['1799', 'William Murdoch', 'ersetzt die einzelnen Ventile durch einen Schieber, der den Dampf verteilt. Er arbeitete in Watts Firma.'],
  ['1884', 'Charles Parsons', 'schickt den Dampf durch viele Schaufelräder nacheinander. Gustaf de Laval hatte 1883 schon eine einfachere Turbine gebaut.'],
], erfinder = () => tafel(`<h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button data-t="ergebnis">${ZUR}Zurück</button></div>`);
const TAT = { frei: () => { gehe(6); frei = true; knopf = null; zu(); }, zu, belegt: () => tafel(BELEG), erfinder, ergebnis };
$('karte').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || performance.now() < sperre) return; if (b.classList.contains('zu')) return zu(); TAT[b.dataset.t]?.(); });

// ---------- Größe ----------
function platz() {
  if (!S) return; const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), t = $('titel').getBoundingClientRect(), k = karteAuf ? $('karte').getBoundingClientRect() : null, quer = u.left > W * .3, tief = H < 521;
  if (quer) { const l = k ? min(k.left, u.left) : u.left, x = tief ? 62 : 0; S.groesse(W, H, l - x > 200 ? { x, y: tief ? 6 : 50, w: l - x, h: H - (tief ? 12 : 66) } : S.freiZiel); return; }
  const a = t.height ? t.bottom + 2 : 50, b = k ? k.top : u.top; if (b - a > 150) S.groesse(W, H, { x: 0, y: a, w: W, h: b - a - 4 }); else S.groesse(W, H, S.freiZiel || { x: 0, y: a, w: W, h: 200 });
}
addEventListener('resize', platz);

// ---------- Takt ----------
let alt = 0; const stoerung = t => { kaputt = true; $('zur').hidden = $('zwei').hidden = $('reise').hidden = $('regler').hidden = $('wert').hidden = true; $('satz').innerHTML = `<p>${t}</p>`; const L = $('los'); L.textContent = 'Neu laden'; L.classList.remove('weg'); };
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ohne = 1; ton.zisch(0); }); cv.addEventListener('webglcontextrestored', () => { ohne = 0; if (kaputt) { kaputt = false; knopf = null; tippSatz = ''; zeige(); } });
function frame(t) {
  requestAnimationFrame(frame); if (ruht) { alt = t; return; } const dt = min(.05, max(.001, (t - alt) / 1000)); alt = t; if (ohne) { ohne += dt; if (ohne > 4 && !kaputt && !karteAuf) stoerung('Das Bild ist verschwunden. Lade die Seite neu.'); return; }
  bewege(dt); S.male(); schilder();
}
function bewege(dt) {
  if (karteAuf) { tafelZeit += dt; lebt?.(tafelZeit); } else dauer += dt; if (lupe) dt *= .22; const v = halbe; K.takt(dt); halbe = Math.floor(K.w / PI); if (halbe !== v && K.auto && !S.turbinenOrt) ton.puff(K.f); tempo += (K.om * 60 / 2 / PI - tempo) * min(1, dt * 1.5);
  ton.zisch(S.turbinenOrt ? (karteAuf ? 0 : .3) : K.hub ? .5 : K.heiz && !karteAuf ? .12 + .1 * K.p / M.voll : 0); S.stelle(K, dt, weg, !!nun().reise && !karteAuf); if (blende) { blende = max(0, blende - dt / .7); $('blende').style.opacity = blende * blende * (3 - 2 * blende); } zeige(); messe(); reise();
}
let da = ''; function schilder() {
  const orte = S.schilder(K), F = nun(), n = karteAuf ? [] : wert(F.namen) || [], U = $('unten').getBoundingClientRect(), quer = U.left > innerWidth * .3, o = {}; for (const x of n) o[x] = orte[x]; const g = { r: quer ? U.left : innerWidth, u: quer ? innerHeight : U.top }; beschrifte($('schilder'), o, g); const d = n.join(); if (d !== da) { da = d; for (const e of $('schilder').children) e.classList.toggle('weg', !n.includes(e.textContent)); beschrifte($('schilder'), o, g); }
}

// ---------- Umschauen, Regler, Knöpfe ----------
cv.addEventListener('pointerdown', e => { if (e.button || um || karteAuf) return; cv.setPointerCapture(e.pointerId); um = { id: e.pointerId, x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; });
cv.addEventListener('pointermove', e => { if (um?.id !== e.pointerId) return; if (hypot(e.clientX - um.x, e.clientY - um.y) > 5) S.heim = false; S.dreh.a = um.a - (e.clientX - um.x) * .007; S.dreh.b = max(-.1, min(.9, um.b + (e.clientY - um.y) * .005)); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, e => { if (um?.id === e.pointerId) um = null; }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
$('reg').addEventListener('input', () => { ton.start(); gezogen = true; K.f = 1 - $('reg').value / 100; if (K.f <= ZIEL) knapp = true; $('reg').classList.remove('ruft'); $('mehr').hidden = true; });
$('weg').addEventListener('input', () => { ton.start(); weg = $('weg').value / 1000; weitest = max(weitest, weg); $('weg').classList.remove('ruft'); $('mit').hidden = true; });
addEventListener('keydown', e => { if (e.key !== 'Escape' || e.repeat) return; if (karteAuf) zu(); else if (MUSEUM) MUSEUM.postMessage({ versuch: 'zu' }, '*'); });
const druck = f => () => { if (performance.now() < sperre) return; ton.start(); f(); }; $('los').onclick = druck(() => kaputt ? location.reload() : wert(nun().los)?.[1]()); $('zur').onclick = druck(zurueck); $('zwei').onclick = druck(() => lupen(!lupe));
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; document.addEventListener('visibilitychange', () => { um = null; if (document.hidden) ton.ruhe(); else if (!ruht) ton.weiter(); });
// Im Museum läuft die Seite mit #museum unsichtbar über dem Raum und wird eingeblendet, sobald man beginnt
if (MUSEUM) addEventListener('message', e => { const m = e.data; if (e.source !== MUSEUM || !m) return; if (m.versuch === 'an') { ruht = false; ton.weiter(); sperre = performance.now() + 300; platz(); focus(); } if (m.versuch === 'aus') { ruht = true; ton.ruhe(); um = null; } });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene(cv); $('los').disabled = false; platz(); gehe(!MUSEUM && { '#sparen': 6, '#turbine': 7 }[location.hash] || 0); S.stelle(K, .001); document.fonts?.ready.then(platz); S.male(); schilder(); requestAnimationFrame(frame); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
