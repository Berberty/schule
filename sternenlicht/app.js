// Ablauf: Prisma, Spalt, Flammen, heiße Sterne, Wasserstoff zählen, tausend Atome. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { wer, namen as liste } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
import { Weiter } from './weiter.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import * as Q from './linien.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, pow, log10, PI } = Math, NB = '\u00a0', ton = new Ton(), zahl = n => String(round(n)).replace(/\B(?=(\d{3})+$)/g, NB), rund = n => { const k = pow(10, max(0, Math.floor(log10(max(1, n))) - 1)); return round(n / k) * k; };
let S, stufe = 0, uhr = 0, seit = 0, frei = null; const F = { x: 0, y: 0, w: 1, h: 1 };
const Z = { prisma: 0, spalt: .5, probe: 0, T: 3000, menge: 0, atome: 0 }, fertig = {}, gesehen = new Set(), spur = []; let hoch = 0;
const STARK = (() => { let b = 0; for (let t = 3000; t < 3e4; t += 50) if (Q.staerke(t) > Q.staerke(b || 3000)) b = t; return b; })(), GENUG = log10(Q.JE_EISEN), SONNENLICHT = Q.stern(Q.SONNE, true);

// ---------- Die Stufen ----------
const STUFEN = [
  { id: 'prisma', text: () => fertig.prisma ? 'Im weißen Licht stecken alle Farben. Das Prisma fächert sie auf.' : 'Ein Sonnenstrahl fällt ins dunkle Zimmer. Schieb das Glasprisma hinein!', wer: () => idle() ? '' : 'Isaac Newton, 1666', regler: ['Prisma', 0, 1, .01, '', 'schieben'], knopf: 'Genauer hinsehen' },
  { id: 'spalt', text: () => fertig.spalt ? 'Dunkle Linien! Im Sonnenlicht fehlen bestimmte Farben. Wer hat sie verschluckt?' : 'Breites Licht verwischt die Farben. Mach den Spalt schmal, dann wird das Bild scharf.', wer: 'Joseph Fraunhofer, 1814', regler: ['Spalt', 0, 1, .01, '', 'schmaler'], knopf: 'Stoffe vergleichen' },
  { id: 'flamme', text: () => [`Das sind die Linien der Sonne. Bring Stoffe im Labor zum Leuchten und vergleiche!`, 'Natrium leuchtet genau dort, wo der Sonne Gelb fehlt. Es steckt also in der Sonne!', 'Lithium: Hier hat die Sonne keine dunkle Linie.', 'Calcium: Alle hellen Linien passen auf dunkle. Gefunden!', 'Wasserstoff: Auch er passt!', 'Eisen: Viele Linien, und alle passen! Jeder Stoff hat sein eigenes Muster.'][Z.probe], wer: 'Gustav Kirchhoff und Robert Bunsen, 1859', regler: ['Stoff', 0, 5, 1, '', 'nächster'], knopf: 'Und andere Sterne?' },
  { id: 'stern', text: () => fertig.stern ? 'Bei rund 9' + NB + '600 Grad am stärksten! Dabei war der Stoff immer derselbe. Nur die Hitze ändert die Linien.' : hoch < 12500 ? Z.T > 5000 ? 'Die Linien des Wasserstoffs werden stärker. Noch heißer!' : 'Ein kühler roter Stern. Heiz ihn auf und achte auf die Linien des Wasserstoffs!' : Z.T > 12500 ? 'Zu heiß: Sie verblassen wieder. Such die Stelle, wo sie am stärksten sind!' : 'Nah dran. Wo sind die Linien am stärksten?', wer: () => fertig.stern ? 'Meghnad Saha, 1920' : '', regler: ['Oberfläche', 0, 1, .002, '', 'heißer'], knopf: 'Woraus ist die Sonne?' },
  { id: 'menge', text: () => fertig.menge ? 'Auf ein einziges Eisenatom kommen rund 30' + NB + '000 Wasserstoffatome! Das glaubte damals niemand.' : Z.menge > GENUG + .12 ? 'Zu viel: Deine Linie ist zu dunkel. Etwas weniger!' : Z.menge > 1 ? 'Immer noch zu wenig. Mehr Wasserstoff!' : 'Nur eines von 200 Millionen Wasserstoffatomen in der Sonne schluckt dieses Rot. Wie viele braucht es für die echte Linie?', wer: 'Cecilia Payne, 1925', regler: ['Wasserstoff', 0, 5.3, .02, '', 'mehr'], knopf: 'Eine Handvoll Sonne' },
  { id: 'atome', text: () => fertig.atome ? '921 sind Wasserstoff, 78 Helium. Nur eines ist etwas anderes. Die Sonne ist ein Ball aus Wasserstoff!' : 'Hol dir 1000 Atome aus der Sonne. Was ist dabei?', wer: () => fertig.atome ? 'Bestätigt: Henry Norris Russell, 1929' : '', regler: ['Atome', 0, 1000, 5, '', 'mehr'], knopf: 'Zum Schluss' },
], HOECHSTE = STUFEN.length - 1, st = () => STUFEN[stufe];
const grad = v => 3000 * pow(10, v), wert = T => log10(T / 3000), breit = v => .5 * pow(.036, v);      // Regler: Oberfläche 3000 bis 30 000 Kelvin, Spalt von breit nach schmal

// Was „Weiter“ tut, solange der Schritt offen ist (weiter.js)
const HW = new Weiter({ fertig: () => fertig[st().id], neu: () => zeige(), hilf(dt) { const z = { prisma: [1], spalt: [1], stern: [.76, wert(STARK)], menge: [GENUG], atome: [1000] }[st().id]; HW.fahr(dt, z, stelle); } });

// ---------- Anzeige ----------
let satzJetzt = $('satz').firstElementChild.textContent, stand = '';
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const ev = x => typeof x === 'function' ? x() : x || '', idle = () => document.body.classList.contains('idle');
const gelb = () => fertig[st().id] ? st().knopf : stufe === 0 && idle() ? 'Los geht’s' : st().id === 'flamme' ? 'Nächster Stoff' : '', blau = () => '', BILD = ['spalt', 'flamme', 'stern', 'menge'];
function zeige() {
  const s = st(), e = $('eins'), n = $('noch'), t0 = gelb(), t = t0 || HW.wort(), id = s.id; if (e.textContent !== t) { seit = performance.now(); e.textContent = t; } e.className = 'gold' + (t0 ? '' : ' ' + HW.art()); n.hidden = true; $('zurueck').hidden = stufe === 0;
  satz(ev(s.text)); wer(idle() ? '' : ev(s.wer)); weit($('unten'), idle() ? 0 : (stufe + (fertig[id] ? 1 : .3)) / STUFEN.length); $('rs').hidden = idle() || ['prisma', 'menge', 'stern'].includes(id) && !!fertig[id]; $('tafelbild').hidden = !BILD.includes(id); $('tafelbild').className = ['stern', 'flamme'].includes(id) ? 'hoch' : ''; $('zeichen').hidden = id !== 'atome'; $('wert').hidden = !(fertig[id] && (id === 'menge' || id === 'stern')); werte(); platz();
}
const setze = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function werte() {
  const i = st().id, o = $('ro'), [a, b] = $('wert').children; $('wert').classList.add('gut'); if (i === 'prisma') setze(o, Z.prisma > .8 ? 'im Strahl' : 'daneben'); if (i === 'spalt') setze(o, (Z.spalt * 4).toFixed(Z.spalt < .25 ? 1 : 0).replace('.', ',') + NB + 'mm'); if (i === 'flamme') setze(o, Z.probe ? Q.PROBEN[Z.probe][0] : 'keiner'); if (i === 'stern') { const t = zahl(round((Z.T - 273) / 100) * 100) + NB + '°C'; setze(o, t); setze(a, 'Oberfläche'); setze(b, t); }
  if (i === 'menge') { setze(o, zahl(rund(pow(10, Z.menge)))); setze(a, 'Je Eisenatom'); setze(b, 'rund 30' + NB + '000'); } if (i === 'atome') { setze(o, zahl(Z.atome)); const n = [0, 0, 0]; for (let k = 0; k < Z.atome; k++) n[S.art[k]]++; n.forEach((v, k) => setze($('zeichen').querySelectorAll('b')[k], String(v))); }
}
function regler() {
  const r = st().regler, e = $('reg'); if (!r) return; document.querySelector('#rs label').textContent = r[0]; e.min = r[1]; e.max = r[2]; e.step = r[3]; const f = !!fertig[st().id]; e.className = (r[4] ? r[4] + ' ' : '') + (f || !r[5] ? '' : 'ruft'); e.setAttribute('aria-label', r[0]); document.querySelector('.schieb b').textContent = r[5]; document.querySelector('.schieb').hidden = !r[5] || f; stellRegler();
}
function stellRegler() { const e = $('reg'); if (zieht) return; e.value = { prisma: Z.prisma, spalt: log10(Z.spalt / .5) / log10(.036), flamme: Z.probe, stern: wert(Z.T), menge: Z.menge, atome: Z.atome }[st().id]; }
let zieht = false; $('reg').addEventListener('pointerdown', () => { HW.halt(); zieht = true; }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { const war = zieht || greif && greif !== 'dreh'; zieht = false; stellRegler(); if (war) losgelassen(); }, true);
$('reg').oninput = () => { if (performance.now() - gewechselt < 350) return stellRegler(); ton.start(); stelle(+$('reg').value); };
function stelle(v) {                                                             // neuer Wert vom Regler oder vom Finger im Bild
  const i = st().id; $('reg').classList.remove('ruft'); document.querySelector('.schieb').hidden = true;
  if (i === 'prisma' && !fertig.prisma) Z.prisma = max(0, min(1, v)); if (i === 'spalt') Z.spalt = breit(v); if (i === 'flamme') { const n = round(v); if (n !== Z.probe) { Z.probe = n; ton.ping(330 + 70 * n, .3, .06); } if (n) gesehen.add(n); } if (i === 'stern' && !fertig.stern) { Z.T = grad(v); hoch = max(hoch, Z.T); merke(); } if (i === 'menge' && !fertig.menge) Z.menge = v; if (i === 'atome') Z.atome = round(v);
  stellRegler(); pruefe(); zeige();
}
function merke() { spur[round(wert(Z.T) * 100)] = true; for (let k = 0, a = round(wert(Z.T) * 100); k < 100; k++) { if (k < a && !spur[k]) spur[k] = true; } }
// Finger weg: Wer nah dran loslässt, hat es geschafft. Sonst zählt der Versuch für „Zeig es mir“
function losgelassen() { if (idle() || fertig[st().id]) return; pruefe(3); if (!fertig[st().id]) HW.verfehlt(); }
function geschafft(i) { if (fertig[i]) return; fertig[i] = true; ton.gut(); regler(); zeige(); }
function pruefe(w = 1) {
  const i = st().id; if (fertig[i]) return; if (i === 'prisma' && Z.prisma > .93) { Z.prisma = 1; zieht = false; geschafft(i); } if (i === 'spalt' && Z.spalt < .03 || i === 'flamme' && gesehen.size >= 5 || i === 'atome' && Z.atome >= 1000) geschafft(i);
  if (i === 'stern' && hoch > 12500 && abs(Z.T / STARK - 1) < .05 * w) { Z.T = STARK; zieht = false; geschafft(i); } if (i === 'menge' && abs(Z.menge - GENUG) < .1 * w) { Z.menge = GENUG; zieht = false; geschafft(i); }
}

// ---------- freie Fläche und Kamera ----------
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), niedrig = quer && h <= 520, l = niedrig ? 60 : 0, o = idle() && !quer && ti.height ? ti.bottom - 4 : niedrig ? 12 : 56; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 2;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 4, o + 120)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const dreh = { la: 0, lo: 0 }, K = { x: 0, y: 0, z: 0, w: 3.4, la: 30, lo: -20 };
const SICHT = { prisma: [.1, -.25, -.8, 3.75, 30, -24], spalt: [.1, -.25, -.8, 3.7, 27, -26], flamme: [-.3, -.2, -.7, 3.95, 27, -26], stern: [0, 0, 0, 1.25, 8, 0], menge: [0, 0, 0, 1.16, 10, 0], atome: [0, 0, 0, 1.22, 14, 0] }, ziel = () => { const [x, y, z, w, la, lo] = SICHT[st().id]; return { x, y, z, w, la: la + dreh.la, lo: lo + dreh.lo }; };

// ---------- Schritte ----------
let gewechselt = 0, greif = null;
function gehe(n) {
  HW.neu();
  const raum = ['stern', 'menge', 'atome'], von = st().id; stufe = n; gewechselt = performance.now(); greif = null; const i = st().id, f = fertig[i]; dreh.la = dreh.lo = 0; ton.ping(260, .5, .05, 'sine', 1.5);
  Z.prisma = n || f ? 1 : 0; Z.spalt = n > 1 || f ? .018 : .5; if (i === 'flamme') Z.probe = f ? 5 : 0; if (i === 'stern' && !f) { Z.T = 3000; hoch = 0; spur.length = 0; } if (i === 'menge') Z.menge = f ? GENUG : 0; if (i === 'atome') Z.atome = f ? 1000 : 0;
  if (von !== i && (raum.includes(von) || raum.includes(i))) Object.assign(K, ziel(), { w: ziel().w * 1.25 }); regler(); zeige(); $('eins').focus({ preventScroll: true });
}
function los() { ton.start(); const i = st().id; if (fertig[i]) return stufe >= HOECHSTE ? abschluss() : gehe(stufe + 1); if (!gelb()) return HW.tipp(); if (i === 'flamme') return stelle([1, 2, 3, 4, 5].find(n => !gesehen.has(n))); if (idle()) { document.body.classList.remove('idle'); gewechselt = performance.now(); regler(); zeige(); } }

// ---------- Tafeln ----------
let dann = null, amEnde = false;
const ENDE = { frage: 'Woher weiß man, woraus Sterne bestehen?', antwort: 'Ihr Licht verrät es: Sterne sind fast nur Wasserstoff und Helium.', punkte: [['licht', 'Jeder Stoff schluckt seine eigenen Farben. So entstehen dunkle Linien.'], ['thermometer', 'Wie stark die Linien sind, hängt vor allem von der Hitze ab.'], ['anteil', 'Cecilia Payne rechnete das heraus und fand den vielen Wasserstoff.']], mehr: [['frei', 'Sterne vergleichen'], ['namen', 'Wer war das?'], ['belegt', 'Was ist belegt?']] };
function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), ENDE, { zurueck: () => raus(null), fertig: heim, frei: ansehen, namen, belegt }); platz(); }
const STERNE = [['Beteigeuze', 3600], ['Sonne', 5772], ['Wega', 9600], ['Spica', 25000]]; let film = 0, wahl = 1;
function ansehen() { film = 1; wahl = 1; tafel('Sterne vergleichen', `<div class="reihe wahl">${STERNE.map(([n], k) => `<button data-k="${k}">${n}</button>`).join('')}</div><canvas id="band" aria-label="Spektrum des Sterns"></canvas><p id="sagt"></p>`); const auf = k => { wahl = k; document.querySelectorAll('.wahl button').forEach((b, j) => b.classList.toggle('an', j === k)); const e = $('band'), x = e.getContext('2d'); gross(x); band(x, Q.stern(STERNE[k][1]), 0, 0, e.clientWidth, e.clientHeight, 'f' + k); $('sagt').textContent = ['Kühl und rot, rund 3300 °C. Breite Schatten stammen von Titanoxid.', 'Rund 5500 °C. Viele feine Linien von Metallen wie Eisen.', 'Weiß und heiß, rund 9300 °C. Der Wasserstoff fällt stark auf.', 'Blau, rund 25 000 °C. Jetzt zeigt sich auch Helium.'][k]; platz(); }; document.querySelectorAll('.wahl button').forEach(b => { b.onclick = () => auf(+b.dataset.k); }); auf(1); Object.assign(K, { x: 0, y: 0, z: 0, w: 1.5, la: 8, lo: 0 }); }
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); if (film) { film = 0; Object.assign(K, ziel()); } zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
function namen() { tafel('Wer war das?', liste([['1814', 'Joseph Fraunhofer', 'Der Glasmacher aus Straubing zeichnet Hunderte dunkle Linien im Sonnenlicht. Was sie bedeuten, weiß er nicht.'], ['1859', 'Gustav Kirchhoff und Robert Bunsen', 'erkennen in Heidelberg: Jeder Stoff hat seine eigenen Linien.'], ['1901', 'Annie Jump Cannon', 'ordnet Sterne nach ihren Linien, am Ende rund 350' + NB + '000 Stück.'], ['1920', 'Meghnad Saha', 'berechnet in Indien, wie Hitze die Atome und ihre Linien verändert.'], ['1925', 'Cecilia Payne', 'findet mit 25 Jahren in ihrer Doktorarbeit: Sterne sind fast nur Wasserstoff und Helium. Ein berühmter Kollege hält das für unmöglich. Sie schreibt darum selbst dazu, es sei wohl nicht wirklich so.'], ['1929', 'Henry Norris Russell', 'Genau dieser Kollege bestätigt ihr Ergebnis auf anderem Weg.']])); }
function belegt() { tafel('Was ist belegt?', `<ul><li><b>Linien:</b> Ihre Lage stammt aus Labormessungen. Wie stark sie bei welcher Hitze sind, ist mit den Formeln von Saha und Boltzmann gerechnet. Es sind nur rund 40 von vielen Tausend, und sie sind breiter gezeichnet als in Wirklichkeit.</li><li><b>Prisma:</b> Echtes Glas fächert die Farben viel weniger auf. Fraunhofer schaute durch ein Fernrohr, um die Linien zu sehen.</li><li><b>Flamme:</b> Natrium und Lithium leuchten in der Gasflamme, Calcium und Eisen hier zwischen elektrischen Funken, Wasserstoff im Glasrohr.</li><li><b>Lithium:</b> Ganz wenig davon gibt es auch in der Sonne. Seine Linie ist dort aber winzig.</li><li><b>Eine Linie der Sonne</b> ganz rechts im Rot stammt vom Sauerstoff unserer eigenen Luft.</li><li><b>Wasserstoff:</b> Eines von 200 Millionen Atomen ist bei 5500${NB}°C genug angeregt. Payne verglich viele Linien vieler Sterne. Hier ist es auf eine einzige Linie vereinfacht, die Messkurve ist nachgestellt.</li><li><b>1000 Atome:</b> Gemeint ist die sichtbare Hülle der Sonne, gezählt nach Atomen. Nach Gewicht sind es rund 74 Prozent Wasserstoff und 25 Prozent Helium. Tief im Kern ist schon mehr Helium.</li></ul>`); }
let folge = 0, letzter = 0; addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; }, true);
addEventListener('click', e => { if (e.detail && folge < seit && e.target.closest?.('#haupt .gold') && performance.now() - seit < 2000) { e.stopPropagation(); e.preventDefault(); } }, true);

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const g = min(.25, max(.001, (j - alt) / 1000)); alt = j; if (!S || document.hidden) return; for (let r = g; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (g - takt) * .04; traege = takt > .045 ? traege + g : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
const LICHT = [[1, .93, .8], [1, .55, .06], [1, .09, .05], [1, .36, .2], [1, .22, .42], [.75, .85, 1]], ART = ['flamme', 'flamme', 'flamme', 'funke', 'rohr', 'funke'], DAMPF = Q.PROBEN.map((_, n) => Object.assign(Q.dampf(n), { nr: 'd' + n }));
let spek = { T: 0, s: null }, unscharf = { b: -1, s: null };
function bewege(dt) {
  uhr += dt; HW.takt(dt); const k = 1 - exp(-dt * 6), kk = 1 - exp(-dt * 3.4); for (const n of ['x', 'y', 'w', 'h']) F[n] += (frei[n] - F[n]) * k; const z = film ? { x: 0, y: 0, z: 0, w: 1.3, la: 8 + dreh.la, lo: dreh.lo } : ziel(); for (const n in z) K[n] += (z[n] - K[n]) * (greif === 'dreh' ? 1 : kk); const s = gelb() + HW.wort() + ev(st().text); if (s !== stand) { stand = s; zeige(); } else werte();
}
const auf = $('auf').getContext('2d'), tb = $('tafelbild').getContext('2d'), GELB = '#ffd24a', BLAU = '#6fb7ff', GUT = '#7ff0a8';
function gross(c) { const d = min(2, devicePixelRatio || 1), e = c.canvas, w = e === $('auf') ? innerWidth : e.clientWidth, h = e === $('auf') ? innerHeight : e.clientHeight; if (e.width !== round(w * d) || e.height !== round(h * d)) { e.width = round(w * d); e.height = round(h * d); } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); return [w, h]; }
const sonnenband = () => { const b = Z.spalt * 130 * .42; if (unscharf.b !== b) unscharf = { b, s: Object.assign(Q.verwisch(SONNENLICHT, max(.5, b)), { nr: 's' + b.toFixed(2) }) }; return unscharf.s; };
function male() {
  const w = innerWidth, h = innerHeight, i = film ? 'film' : st().id, orte = {}, labor = stufe < 3 && !film; S.groesse(w, h); S.zeig(labor ? 'labor' : i === 'menge' ? 'wolke' : i === 'atome' ? 'tausend' : 'stern'); S.himmel.visible = !labor; S.kamera([K.x, K.y, K.z], K.w, max(-85, min(85, K.la)), K.lo, F, labor ? 1.75 : 1);
  if (labor) { const p = Z.prisma, d = abs(1.5 * (1 - p)), drin = max(0, min(1, (.42 - d) / .3)), n = i === 'flamme' ? Z.probe : 0, sonne = !n; S.prisma.position.set(0, 0, -.12 + 1.5 * (1 - p)); S.zeit.value = uhr; S.quelle.visible = !sonne; for (const q in S.quellen) S.quellen[q].visible = ART[n] === q; S.leucht.setRGB(...LICHT[n]); S.strahlen(n ? DAMPF[n] : sonnenband(), Z.spalt, drin * drin * (3 - 2 * drin), LICHT[n], sonne);
    if (i === 'prisma') { orte.Sonnenlicht = S.punkt(-3.9, .75, 0); if (Z.prisma < .9) orte.Prisma = S.punkt(0, .85, S.prisma.position.z); } if (i === 'spalt') orte.Spalt = S.punkt(-2.2, 1.25, 0); if (n) orte[Q.PROBEN[n][0]] = S.punkt(-3.5, 1.2, 0); }
  if (i === 'stern' || i === 'film') { const t = film ? STERNE[wahl][1] : Z.T, f = Q.glut(t), u = S.us, gelblich = max(0, min(1, (8500 - t) / 2500)); f[2] *= 1 - .16 * gelblich; u.zeit.value = uhr; u.f.value.setRGB(...f.map(v => pow(v, 1.6))); u.koerner.value = max(0, min(1, (8500 - t) / 2500)); } if (i === 'menge') { S.menge(pow(10, Z.menge), max(1, min(2.2, min(F.w, F.h) / 300))); }
  if (i === 'atome') S.kugeln.count = Z.atome; S.male(); gross(auf); if (i === 'menge') { const a = S.punkt(0, 0, 0); orte.Eisen = { ...a, y: a.y - 30 }; } if (i === 'atome' && Z.atome > S.anders) { const q = S.ort[S.anders]; const a = S.punkt(q[1], q[2], q[3]), b = S.punkt(0, 1.1, 0); auf.strokeStyle = '#ffffffb0'; auf.lineWidth = 1.5; auf.beginPath(); auf.moveTo(b.x + 60, b.y); auf.lineTo(a.x, a.y); auf.stroke(); auf.beginPath(); auf.arc(a.x, a.y, 9, 0, 7); auf.strokeStyle = '#ff7a5c'; auf.lineWidth = 3; auf.stroke(); orte['das eine andere'] = { ...b, x: b.x + 60 }; }
  tafelbild(film ? '' : i); schilder($('karte').hidden ? orte : {});
}

// ---------- kleines Bild im Bedienfeld ----------
const baender = {}; const bx = (l, x, b) => x + (l - Q.VON) / (Q.BIS - Q.VON) * b;
function band(c, o, x, y, b, h, nr) {                                             // Farbband mit Linien
  let e = baender[c.canvas.id] ||= {}; e = e[y] ||= { nr: '', k: Object.assign(document.createElement('canvas'), { width: Q.N, height: 1 }) }; if (e.nr !== nr) { e.nr = nr; const k = e.k.getContext('2d'), d = k.createImageData(Q.N, 1); for (let i = 0; i < Q.N; i++) { const f = Q.FARBEN[i]; for (let n = 0; n < 3; n++) d.data[i * 4 + n] = 255 * pow(min(1, f[n] * o[i]), 1 / 2.2); d.data[i * 4 + 3] = 255; } k.putImageData(d, 0, 0); } c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(e.k, x, y, b, h);
}
const schrift = (t, x, y, f = '#c9d5f7', a = 'left', s = '500 14px Barlow,sans-serif') => { tb.font = s; tb.textAlign = a; tb.fillStyle = f; tb.fillText(t, x, y); };
function tafelbild(i) {
  if ($('tafelbild').hidden || !i) return; const [w, h] = gross(tb), x = 8, b = w - 16;
  if (i === 'spalt') { band(tb, sonnenband(), x, 8, b, h - 34, sonnenband().nr); if (fertig.spalt) for (const [l, n] of [[393.4, 'K'], [396.9, ''], [430.8, 'G'], [486.1, 'F'], [517.5, 'b'], [527, 'E'], [589.3, 'D'], [656.3, 'C'], [686.7, 'B']]) schrift(n, bx(l, x, b) + (n === 'b' ? -3 : n === 'E' ? 4 : 0), h - 8, '#fff', 'center', '700 16px "Barlow Condensed",sans-serif'); else schrift('Farben der Sonne', x, h - 9); }
  if (i === 'flamme') { const m = (h - 54) / 2, y = 34 + m; schrift('Sonne', x, 16); band(tb, sonnenband(), x, 22, b, m, sonnenband().nr); tb.fillStyle = '#0b1020'; tb.fillRect(x, y, b, m); const n = Z.probe, gut = n !== 2; if (n) { band(tb, DAMPF[n], x, y, b, m, 'd' + n); for (const [l, s] of Q.PROBEN[n].slice(1)) if (s >= .5) { tb.fillStyle = gut ? GUT : '#ff8d7a'; tb.fillRect(bx(l, x, b) - 1, 22 + m, 2, 12); } schrift(gut ? 'passt' : 'passt nicht', w - 8, h - 5, gut ? GUT : '#ff8d7a', 'right', '700 17px "Barlow Condensed",sans-serif'); } schrift(n ? Q.PROBEN[n][0] + ' im Labor' : 'Labor', x, h - 5); }
  if (i === 'stern') { if (spek.T !== round(Z.T / 50)) spek = { T: round(Z.T / 50), s: Q.stern(Z.T) }; const m = h * .36; band(tb, spek.s, x, 22, b, m - 4, 't' + spek.T); for (const l of [656.28, 486.13, 434.05, 410.17]) { const q = bx(l, x, b); tb.fillStyle = BLAU; tb.beginPath(); tb.moveTo(q - 4, 13); tb.lineTo(q + 4, 13); tb.lineTo(q, 21); tb.fill(); } schrift('Wasserstoff', bx(571, x, b), 15, BLAU, 'center'); const y0 = h - 7, X = v => x + v * b, H = Q.staerke(STARK), Y = v => y0 - Q.staerke(grad(v)) / H * (h - m - 42); tb.strokeStyle = '#33478a'; tb.lineWidth = 1; tb.beginPath(); tb.moveTo(x, y0); tb.lineTo(w - 8, y0); tb.stroke(); tb.strokeStyle = BLAU; tb.lineWidth = 2.6; tb.beginPath(); let an = false; for (let k = 0; k <= 100; k++) { if (!spur[k]) { an = false; continue; } an ? tb.lineTo(X(k / 100), Y(k / 100)) : tb.moveTo(X(k / 100), Y(k / 100)); an = true; } tb.stroke(); const v = wert(Z.T); tb.beginPath(); tb.arc(X(v), Y(v), 6, 0, 7); tb.fillStyle = '#ffc52e'; tb.fill(); tb.lineWidth = 2; tb.strokeStyle = '#fff'; tb.stroke(); schrift('Stärke der Linien', x, m + 38, '#7f95cf'); }
  if (i === 'menge') { const X = q => w / 2 + q / 7 * (b / 2), Y = v => 14 + (1 - v) * (h - 26), kurve = (n, f, d) => { tb.strokeStyle = f; tb.lineWidth = d; tb.lineJoin = 'round'; tb.beginPath(); for (let q = -7; q <= 7; q += .1) tb.lineTo(X(q), Y(Q.rot(q, n))); tb.stroke(); }; const g = tb.createLinearGradient(x, 0, w - x, 0); for (let k = 0; k <= 24; k++) { const q = -7 + 14 * k / 24, v = Q.rot(q, Q.JE_EISEN); g.addColorStop(k / 24, `rgb(${round(150 * v)},${round(16 * v)},${round(14 * v)})`); } tb.fillStyle = g; tb.fillRect(x, 6, b, h - 12); kurve(Q.JE_EISEN, '#fff', 5); kurve(pow(10, Z.menge), fertig.menge ? '#1fae5c' : '#ffc52e', 2.6); schrift('echte Linie', x + 6, h - 14, '#fff'); schrift('deine Linie', w - 14, h - 14, fertig.menge ? GUT : '#ffc52e', 'right'); }
}
const alle = {};
function schilder(orte) { const feld = $('schilder'); for (const n in orte) alle[n] ||= feld.appendChild(Object.assign(document.createElement('div'), { className: 'sch', textContent: n })); for (const n in alle) { const o = orte[n], e = alle[n]; if (!o || !o.da || o.x < F.x - 10 || o.x > F.x + F.w + 10 || o.y < F.y - 20 || o.y > F.y + F.h + 24) { e.style.visibility = 'hidden'; continue; } e.style.visibility = 'visible'; const b = e.offsetWidth / 2 + 6, h = e.offsetHeight / 2 + 3; e.style.transform = `translate(${max(F.x + b, min(F.x + F.w - b, o.x))}px,${max(F.y + h, min(F.y + F.h - h, o.y))}px) translate(-50%,-50%)`; } }

// ---------- Finger ---------- Das Prisma lässt sich anfassen, überall sonst dreht der Finger das Bild
{ const g = $('gl'); let q = null; const nah = (e, p, r) => p.da && hypot(e.clientX - p.x, e.clientY - p.y) < r;
  g.addEventListener('pointerdown', e => { HW.halt(); if (!e.isPrimary || !S) return; ton.start(); q = { x: e.clientX, y: e.clientY, la: dreh.la, lo: dreh.lo }; g.setPointerCapture(e.pointerId); greif = stufe === 0 && !idle() && !fertig.prisma && nah(e, S.punkt(0, -.05, S.prisma.position.z), 54) ? 'prisma' : 'dreh'; if (greif === 'prisma') { const b = S.boden(e.clientX, e.clientY, -.05); q.z = b ? S.prisma.position.z - b[1] : 0; } });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; if (greif === 'prisma') { const b = S.boden(e.clientX, e.clientY, -.05); if (b) stelle(1 - (b[1] + q.z + .12) / 1.5); return; } if (greif !== 'dreh') return; dreh.lo = q.lo - (e.clientX - q.x) * .5; dreh.la = max(-80, min(70, q.la + (e.clientY - q.y) * .4)); if (stufe < 3) dreh.la = max(-22, dreh.la); });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; greif = null; }); }
$('eins').onclick = los; $('zurueck').onclick = () => { ton.start(); if (stufe) gehe(stufe - 1); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
S = new Szene($('gl')); platz(); Object.assign(F, frei); Object.assign(K, ziel()); $('eins').disabled = false; regler(); zeige(); requestAnimationFrame(frame);
