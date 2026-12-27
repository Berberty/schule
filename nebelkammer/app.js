// Ablauf: Gerät ansehen, hineinfliegen und zusehen, wie von selbst immer neue Spuren entstehen: Myon, Alpha, Beta, Magnet, dann das Rätsel von 1932 in Andersons Kammer. Danach ist alles frei. Nichts wird gespeichert.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import * as P from './physik.js';
import { Szene, R, H, SCHICHT, LEBEN, A, TZ, PLATTE } from './szene.js';
import { beschrifte, einpassen, auftritt } from './buehne.js';
import { fingerflug } from './fingerflug.js';
import { Ton } from './ton.js';
const ORDNER = 'nebelkammer/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, exp, sin, cos, tan, hypot, sqrt } = Math, V = (x, y, z) => new THREE.Vector3(x, y, z), klemm = (x, a, b) => min(b, max(a, x)), glatt = x => (x = klemm(x, 0, 1), x * x * (3 - 2 * x)), NB = '\u00a0', komma = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');
const FARBE = { alpha: '#ffd34d', beta: '#6ea0ff', myon: '#7be3c8', positron: '#ff9a76' };
const ton = new Ton(); let S, F, z = 'laden', frei = false, wach = 9, uhr = 0, sperre = 0, regeT = 0, tastatur = false;      // regeT: wann zuletzt etwas geschah, danach ruht das Bild; tastatur: zuletzt mit Tasten bedient
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Kammer 1 läuft immer (phase bleibt 'lauf', T ist ihre Uhr). Kammer 2 (Anderson) macht einzelne Aufnahmen: LAUF ----------
let phase = 'lauf', T = 0, ph = 0, spuren = [], naechst = false, ab = 0, saat = 20, lauf = null, fertig = false;
const st = { quelle: [], B: 0, blei: false, spule: 0, strom: 0 }, NACH = 2.6;                                      // NACH: so lange sinken die Spuren in Kammer 2 noch, immer langsamer
const LAUF = {
  raetsel: { warte: 2.4, nach: 'bogen', ueber: true, satz: 'Schau genau hin …', ereignis: zf => positron(zf) },
  blei: { warte: 2.6, nach: 'haelfte', ueber: true, satz: 'Das Blei nimmt jedem Teilchen Schwung, das hindurchfliegt.', ereignis: zf => positron(zf) },
  frei: { warte: 2.6, nach: 'frei', satz: 'Die Luft dehnt sich aus, das Foto entsteht.', ereignis: zf => positron(zf) },
};
/** art: welcher Lauf; warte: so viele Sekunden vorher, damit etwas an seinen Platz fahren kann */
function starte(art, warte = 0) { lauf = LAUF[art]; naechst = true; ab = uhr + warte; verdunste(); if (aussen && !frei) heim(); zustand('lauf'); }
function dehnen() { naechst = fertig = false; saat++; phase = 'lauf'; T = 0; S.u.uFort.value = 0; S.leeren(); spuren = lauf.ereignis(P.wuerfel(saat * 7919)); baue(); ton.kolben(); }
const verdunste = () => { schildWeg(); zeigGeist(null); S.zeigRing(null); flugT = -1; if (S.kammer === 2 && phase === 'lauf') { phase = 'weg'; ph = 0; } };
/** aus den gerechneten Spuren die Tröpfchen und Bänder; start = Zeit in s, zu der das Teilchen losfliegt, sofort = ohne Zeitlupe */
function baue() {
  const zf = P.wuerfel(saat * 31 + 5); S.leeren(); S.u.uS.value.set(zf() * 6, zf() * 6, zf() * 6); let bn = 0;
  const alle = []; for (const s of spuren) { alle.push(s); for (const k of s.kinder) { k.start = s.start; k.von = s; k.t0 = k.t0 ?? s.punkte.reduce((a, p) => hypot(p.x - k.punkte[0].x, p.y - k.punkte[0].y, p.z - k.punkte[0].z) < a[0] ? [hypot(p.x - k.punkte[0].x, p.y - k.punkte[0].y, p.z - k.punkte[0].z), p.t] : a, [9, 0])[1]; alle.push(k); } }
  for (const s of alle) { const tz = () => s.start; s.zeit = tz; const dick = s.art === 'alpha';
    P.tropfen(zf, s, dick ? .055 : 1.8, (x, y, z_, t) => S.tropf(x, y, z_, tz(t) + .04 + .12 * zf(), zf, dick ? 1.5 : .8, !dick));
    bn = S.band(S.bp, bn, 9000, s.punkte, p => tz(p.t) + .05, dick ? p => .40 * min(1.35, p.n / 30000) : p => p.blei ? 0 : .06 * min(3, .5 + p.n / 90)); }
  for (let i = 0; i < 1100; i++) { S.tropf((zf() - .5) * 2 * A, (zf() - .5) * 2 * A, zf() * TZ, .3 + zf() * 2.5, zf); }      // einzelne Tröpfchen an übrig gebliebenen Ionen
  S.bn = bn; S.hochladen();
}
// ---------- Welche Teilchen fliegen ----------
const drin1 = p => hypot(p[0], p[2]) < R - .02 && p[1] > 0 && p[1] < SCHICHT, drin2 = p => abs(p[0]) < A && abs(p[1]) < A && p[2] > .02 && p[2] < TZ;
const aus1 = (q, zf) => { const o = S.quellen[q].userData.ort, a = zf() * 2 * PI, h = (zf() - .5) * (q === 'alpha' ? .30 : .5), d = [cos(a) * cos(h), sin(h), sin(a) * cos(h)]; return { o: [o.x + d[0] * SPALT, o.y + d[1] * SPALT, o.z + d[2] * SPALT], d }; };
P.fuelle(P.LUFT.kalt); const SPALT = .3, REICH = P.reichweiteA(5.304), Bf = () => [0, st.B, 0];
const alphaN = zf => P.alpha(zf, { ...aus1('alpha', zf), T: 5.304, B: Bf(), drin: drin1 }), betaN = zf => P.flieg(zf, { art: 'beta', ...aus1('beta', zf), T: P.betaEnergie(zf), m: P.ME, q: -1, B: Bf(), drin: drin1, max: 45 });
const myon = (zf, x, z_, d) => P.flieg(zf, { art: 'myon', o: [x, SCHICHT - .01, z_], d, T: 800 / (1 - zf() * .93), m: 105.7, q: zf() < .55 ? 1 : -1, B: Bf(), drin: drin1 });
const myonN = zf => { const a = zf() * 2 * PI, r = R * .95 * sqrt(zf()), th = Math.asin(sqrt(1 - (1 - zf()) ** .5)), b = zf() * 2 * PI; return myon(zf, cos(a) * r, sin(a) * r, [sin(th) * cos(b), -cos(th), sin(th) * sin(b)]); };
// Der laufende Nebel: Jede Art kommt in zufälligen Abständen, im Mittel so viele je Sekunde. Ein Teilchen ist in Milliardstelsekunden hindurch, darum ist jede Spur sofort ganz da.
const zl = P.wuerfel(4711), satt = y => 1 - glatt((y - 1.7) / (SCHICHT - 1.7)), wann = {}; let gang = 1, dunst = 0, vorn = 0;
const je = q => { const d = S.quellen[q].userData; return st.quelle.includes(q) && d.da > .97 ? q === 'alpha' ? 2.2 : 2 : 0; };
function regne(dt) {
  for (const [art, n, neu] of [['alpha', je('alpha'), alphaN], ['beta', je('beta'), betaN], ['myon', st.quelle.length ? .45 : 1.5, zf => z === 'innen' && !aussen && vorn++ % 2 === 0 ? erstes(zf) : myonN(zf)]]) {
    if (!n) { wann[art] = 0; continue; } wann[art] ||= T + zl.exp(.5 / n); if (T < wann[art]) continue; wann[art] = T + min(2.4 / n, zl.exp(1 / n)); entstehe(neu(zl)); }
  for (dunst += dt * 150; dunst > 1; dunst--) { const a = zl() * 2 * PI, r = R * sqrt(zl()); S.tropf(cos(a) * r, .1 + zl() * 2.2, sin(a) * r, T + zl() * .3, zl); }      // feiner Nieselregen aus einzelnen Tröpfchen
  S.sende(); while (spuren.length && T - spuren[0].start > LEBEN) { if (schild?.s === spuren[0]) schildWeg(); spuren.shift(); }
}
function entstehe(s) {
  if (s.laenge < .4) return; s.start = T; s.zeit = () => s.start; s.B = st.B; spuren.push(s); ton.spur(s.art, 0);
  for (const k of [s, ...s.kinder]) { const dick = k.art === 'alpha', L = k.punkte, w = max(1, Math.ceil(L.length / 150)); P.tropfen(zl, k, dick ? .04 : 1.8, (x, y, z_) => { if (zl() < satt(y)) S.tropf(x, y, z_, s.start + .03 + .15 * zl(), zl, dick ? 1.5 : .8, !dick); });
    S.haenge(L.filter((p, i) => i % w === 0 || i === L.length - 1), () => s.start + .03, dick ? p => .40 * min(1.35, p.n / 40000) * satt(p.y) : p => .10 * min(2.5, .7 + p.n / 160) * satt(p.y)); }
}
function erstes(zf) {                                                 // das erste Myon, gut sichtbar vor dem Betrachter
  const k = S.k, v = k.getWorldDirection(V(0, 0, 0)); v.y = 0; if (v.lengthSq() < .01) v.set(0, 0, -1); v.normalize(); const p = k.position.clone().addScaledVector(v, 3.3), r = hypot(p.x, p.z); if (r > R - 1.6) p.multiplyScalar((R - 1.6) / r); const q = V(-v.z, 0, v.x);
  const s = zf() < .5 ? 1 : -1; return myon(zf, p.x - q.x * s * 1.7, p.z - q.z * s * 1.7, [q.x * s * 1.3 + v.x * .1, -1, q.z * s * 1.3 + v.z * .1]); }
// Andersons Bahn: Hϱ = 75 000 Gauß·cm über und 210 000 Gauß·cm unter der Platte, Feld 1,5 T in das Bild hinein
const B2 = [0, 0, -1.5], PO = 2.998 * 1.5 * 5, PU = 2.998 * 1.5 * 14;
function positron(zf) {
  const x0 = .5, u = [sin(.10), cos(.10), .17], E = p => P.energie(p, P.ME), g = { m: P.ME, B: B2, drin: drin2, streuung: .5, max: 40 };
  const hin = (o, d, p, lang) => P.flieg(zf, { ...g, art: 'positron', o, d, T: E(p), q: 1, max: lang }), her = (o, d, p) => { const s = P.flieg(zf, { ...g, art: 'positron', o, d: d.map(x => -x), T: E(p), q: -1 }), L = s.laenge, te = s.punkte.at(-1).t; s.punkte = s.punkte.map(q => ({ ...q, s: L - q.s, t: te - q.t })).reverse(); return s; };      // zurückgerechnet: umgekehrte Ladung und Richtung geben dieselbe Bahn
  if (!st.blei) { const a = her([x0, 0, 1.35], u, PU), b = hin([x0, 0, 1.35], u, PU, 40), n = a.punkte.at(-1); return [fuege(a, b, n, [])]; }
  const a = her([x0 - .02, -PLATTE, 1.3], u, PU), b = hin([x0 + .03, PLATTE, 1.4], u, PO, 40), n = a.punkte.at(-1), q0 = { x: x0 - .02, y: -PLATTE, z: 1.3 }, m = []; for (let i = 0; i <= 6; i++) m.push({ x: q0.x + .05 * i / 6, y: -PLATTE + .6 * i / 6, z: 1.3 + .1 * i / 6, s: n.s + .1 * i, t: n.t + .02 * i / 6, n: 0, blei: true, T: 0 }); return [fuege(a, b, m[6], m)];
}
function fuege(a, b, n, m) { const L = { art: 'positron', q: 1, kinder: [...a.kinder, ...b.kinder], punkte: [...a.punkte, ...m, ...b.punkte.slice(1).map(p => ({ ...p, s: p.s + n.s, t: p.t + n.t }))], T: a.T, p: a.p, start: .5, sofort: true, ende: 'glas' }; for (const k of L.kinder) { k.sofort = true; k.t0 = 0; } L.laenge = L.punkte.at(-1).s; L.unten = a.punkte; L.oben = b.punkte; return L; }
// Vergleichsbahnen mit derselben Krümmung wie über der Platte: ein Elektron, und ein Proton (nur 0,27 MeV, es bleibt in Luft nach rund 5 mm stecken)
const elektronbahn = () => { const s = P.flieg(P.wuerfel(4), { art: 'geist', o: [.53, PLATTE, 1.4], d: [sin(.10), cos(.10), .17], T: P.energie(PO, P.ME), m: P.ME, q: -1, B: B2, drin: drin2, streuung: 0, max: 40 }); s.kinder = []; return s; };
const protonbahn = () => { const L = [], r = 5, d = [sin(.10), cos(.10)]; for (let i = 0; i <= 12; i++) { const s = .5 * i / 12, w = s / r; L.push({ x: .53 + d[0] * r * sin(w) - d[1] * r * (1 - cos(w)), y: PLATTE + .02 + d[1] * r * sin(w) + d[0] * r * (1 - cos(w)), z: 1.4 + .17 * s, s, t: 0, n: 1 }); } return { art: 'geist', punkte: L, kinder: [], laenge: .5 }; };

// ---------- Zustände: genau ein gelber Knopf zeigt den nächsten Schritt ----------
const Z = {
  start: { satz: 'Oben verdunstet Alkohol, unten ist es eiskalt. Dazwischen entsteht Nebel. Flieg hinein, klein wie eine Ameise!', gold: 'Hineinfliegen', tu: () => { heim(2.6); zustand('hinein'); } },
  hinein: { satz: 'Du wirst klein wie eine Ameise …' },
  innen: { satz: 'Überall blitzen feine Spuren auf, sinken und verschwinden. Tippe schnell auf eine!', ein: () => { seit = uhr; }, taste: [['Zeig mir eine', () => { const s = juengste('myon'); if (s) treffer('spur', { s, i: s.punkte.length >> 1 }); else heim(); }]] },
  spur: { halt: true, satz: 'Erwischt, die Zeit steht. Hier flog etwas durch! Es stieß an Luftteilchen, und genau dort hängen jetzt Tröpfchen aus Alkohol.', gold: 'Was war das?', blau: true, tu: () => { zustand('myon'); karte(MYON); } },
  myon: { halt: true, satz: 'Das war ein Myon aus der Luft hoch über dir.', gold: 'Alphaquelle einsetzen', blau: true, tu: () => { quellen(['alpha']); verdunste(); heim(); zustand('quelle'); } },
  quelle: { satz: 'In dem Messinghalter steckt ein radioaktiver Stoff. Er schleudert ständig winzige Teilchen heraus: Alphateilchen.', gold: 'Von oben ansehen', tu: () => { ueberblick(); zustand('ring'); } },
  ring: { satz: 'Fast alle dicken Spuren sind gleich lang. Zieh den Ring bis an ihre Enden!', ein: () => { $('ring').value = 10; $('rng').classList.remove('gut'); $('rng').querySelector('.schieb').hidden = false; $('ring').classList.add('ruft'); ringe(); } },
  reich: { satz: `Nach rund ${komma(REICH)}${NB}cm stehen die Alphateilchen still. Jedes haben über 100${NB}000 Stöße mit der Luft gebremst.`, gold: 'Betaquelle dazustellen', tu: () => { S.zeigRing(null); quellen(['alpha', 'beta']); zustand('finde'); } },
  finde: { satz: 'Die Quelle rechts sendet Betateilchen aus. Tippe auf eine ihrer dünnen, krummen Spuren!', blau: true, ein: () => { daneben = 0; seit = uhr; }, taste: [['Zeig mir eine', () => { const s = juengste('beta'); if (s) { ton.gut(); treffer('gefunden', { s, i: s.punkte.length * .7 | 0 }); } else { ueberblick(); platz(); } }]] },
  gefunden: { halt: true, satz: 'Betateilchen sind Elektronen: negativ und rund 7300-mal leichter als Alpha. Sie treffen wenig Luft, darum die dünne Spur.', gold: 'Magnet aufbauen', blau: true, tu: () => { st.spule = 1; if (!aussen) ueberblick(); $('feld').value = 0; magnet(); ton.metall(); zustand('magnet'); } },
  magnet: { satz: 'Zwei Spulen aus Draht liegen jetzt um die Kammer. Schieb den Regler für ihr Magnetfeld ganz nach rechts und sieh auf die Spuren!', ein: () => { $('mag').querySelector('.schieb').hidden = false; $('feld').classList.add('ruft'); } },
  bereit: { satz: 'Volle Stärke! Achte auf die neuen dünnen Spuren.', dann: [2.6, 'kreise'] },
  kreise: { satz: 'Die Elektronen fliegen im Kreis! Alphateilchen haben viel mehr Schwung, darum sieht man ihre Kurve kaum.', gold: 'Magnet umpolen', blau: true, tu: () => { st.B = -.1; ton.strom(true); zustand('polen'); } },
  polen: { satz: 'Der Strom fließt jetzt andersherum. Achte auf die neuen Spuren!', dann: [3, 'umgepolt'] },
  umgepolt: { satz: 'Umgepolt kreisen Elektronen andersherum. Ohne Umpolen täten das nur positive Teilchen. Die Kurve verrät die Ladung!', gold: 'Zum Rätsel von 1932', blau: true, tu: () => weiss(() => { kammer(2); st.spule = 0; aussen = true; pose = UEBER[2]; fahre(pose(), 0); zustand('kalifornien'); }) },
  lauf: { satz: () => lauf.satz },
  kalifornien: { satz: 'Kalifornien, 1932: Carl Andersons Kammer macht nur kurz Nebel, gerade lang genug für ein Foto. Sein Magnet ist 15-mal so stark wie deiner.', gold: 'Foto machen', tu: () => starte('raetsel') },
  bogen: { satz: 'Flog ein negatives Teilchen hinunter oder ein positives hinauf? Die Spur wäre gleich. Blei verrät die Flugrichtung!', gold: 'Bleiplatte einsetzen', blau: true, tu: () => { st.blei = true; ton.metall(); starte('blei', 1.7); } },
  haelfte: { satz: 'Das Blei nahm dem Teilchen Schwung. Weniger Schwung heißt engere Kurve. Tippe auf die Hälfte mit weniger Schwung!', taste: [['Obere Hälfte', () => waehle(true)], ['Untere Hälfte', () => waehle(false)]] },
  hinauf: { satz: 'Ja, oben ist die Kurve enger, ihr Radius ist kleiner. Das Teilchen flog also von unten nach oben durch das Blei.', gold: 'Was für ein Teilchen ist das?', tu: () => karte(VERMUTEN) },
  elektron: { satz: 'Blau: So flöge ein Elektron hinauf. Es biegt zur anderen Seite ab. Unser Teilchen ist also positiv!', gold: 'Und ein Proton?', ein: () => zeigGeist('elektron'), tu: () => zustand('proton') },
  proton: { satz: `Orange: Ein Proton, das so stark abbiegt, bleibt nach 5${NB}mm stecken. Unsere Spur ist viel länger: kein Proton!`, gold: 'Was ist es dann?', ein: () => zeigGeist('proton'), tu: () => { zeigGeist(null); frei = true; zustand('frei'); karte(ergebnis()); if (aussen) { pose = UEBER[2]; fahre(pose(), 1.2); } } },
  frei: { satz: () => S.kammer === 1 ? 'Stell ein, was du willst. Jede neue Spur richtet sich danach. Tippst du auf eine, steht die Zeit.' : 'Mit oder ohne Blei?', gold: () => S.kammer === 1 ? '' : 'Foto machen', blau: true, tu: () => { if (S.kammer === 2) starte('frei'); } },
};
let zT = 0, amKnopf = false, tipp = '', daneben = 0, seit = 0, vermutet = '';
function satz(t) { if (t === tipp) return; const s = $('satz'), h = s.offsetHeight; tipp = t; s.innerHTML = `<p>${t}</p>`; if (s.offsetHeight !== h) platz(); }
function zustand(n) {
  z = n; regeT = zT = uhr; const e = Z[n], gold = typeof e.gold === 'function' ? e.gold() : e.gold, L = $('los'), c = document.body.classList, laeuft = n === 'lauf', eins = S.kammer === 1; sperre = performance.now() + 350; wach = 3; if (tastatur && ($('unten').contains(document.activeElement) || $('karte').contains(document.activeElement))) amKnopf = true; schildWeg(); $('karte').hidden = true; c.remove('tafelauf');
  c.toggle('idle', n === 'start'); c.toggle('frei', frei); L.hidden = !gold; if (gold) L.textContent = gold; $('blau').hidden = !e.blau; $('haupt').hidden = laeuft || !gold && !e.blau; $('lauf').hidden = !laeuft;
  $('rng').hidden = n !== 'ring' && n !== 'reich'; $('mag').hidden = !(n === 'magnet' || n === 'bereit' || n === 'kreise' || frei && eins); $('quelle').hidden = !(frei && eins); $('blei').hidden = !(frei && !eins); $('knopf').hidden = !frei; $('andere').textContent = eins ? 'Andersons Kammer' : 'Kammer von heute';
  for (const b of $('quelle').children) b.setAttribute('aria-pressed', b.dataset.q === st.quelle.join(' ')); for (const b of $('blei').children) b.setAttribute('aria-pressed', !!b.dataset.b === st.blei);
  const wahl = e.taste || []; $('taste').hidden = !wahl.length; for (const i of [0, 1]) { const b = $('taste').children[i]; b.hidden = !wahl[i]; b.textContent = wahl[i]?.[0] || ''; b.onclick = frisch(() => wahl[i][1]()); } if (amKnopf && wahl.length) { amKnopf = false; $('taste').children[0].focus({ preventScroll: true }); }
  if (amKnopf && !$('haupt').hidden && gold) { amKnopf = false; L.focus({ preventScroll: true }); }                    // wer mit der Tastatur bedient, bleibt am gelben Knopf
  zeigBlau(); e.ein?.(); satz(typeof e.satz === 'function' ? e.satz() : e.satz); platz();
}
const zeigBlau = () => { $('blau').textContent = aussen ? 'Hinein' : 'Überblick'; };
// Der Ring wächst um die Alphaquelle; an den Enden der Spuren rastet er ein
let ringR = 1, ringT = 0; const ringe = () => { ringR = +$('ring').value / 10; $('rw').innerHTML = `${komma(ringR)}${NB}cm`; $('ring').setAttribute('aria-valuetext', `${komma(ringR)} Zentimeter`); wach = 3; };
$('ring').addEventListener('input', () => {
  if (z !== 'ring') { $('ring').value = REICH * 10; return; } const vor = ringR; ringe(); $('rng').querySelector('.schieb').hidden = true; $('ring').classList.remove('ruft'); if (performance.now() - ringT > 70) { ringT = performance.now(); ton.ping(300 + 60 * ringR, .06, .03); }
  if (abs(ringR - REICH) < .25 || vor < REICH && ringR > REICH || vor > REICH && ringR < REICH) { $('ring').value = REICH * 10; ringe(); $('rng').classList.add('gut'); ton.gut(); return zustand('reich'); }
  satz(ringR > REICH ? 'Zu groß. Etwas kleiner!' : ringR > REICH - 1.3 ? 'Fast. Noch ein Stück!' : 'Größer, bis an die Enden der dicken Spuren!');
});
{ let griff = null; const gl = $('gl'), mass = e => { const o = S.quellen.alpha.userData.ort, q = { x: o.x, y: o.y - .2, z: o.z }, a = S.punkt(q), b = S.punkt({ ...q, x: q.x + ringR + SPALT }); return { weg: hypot(e.clientX - a.x, e.clientY - a.y), rand: hypot(b.x - a.x, b.y - a.y) }; };
  gl.addEventListener('pointerdown', e => { if (griff) return e.stopImmediatePropagation(); if (z !== 'ring' || fahrt || !e.isPrimary) return; const m = mass(e); if (m.weg > max(m.rand, m.rand * (REICH + SPALT) / (ringR + SPALT)) + 38) return; griff = { id: e.pointerId, weg: m.weg, r: ringR, je: (ringR + SPALT) / m.rand }; e.stopImmediatePropagation(); gl.setPointerCapture(e.pointerId); }, true);
  gl.addEventListener('pointermove', e => { if (griff?.id !== e.pointerId) return; e.stopImmediatePropagation(); if (z !== 'ring') return; $('ring').value = 10 * (griff.r + (mass(e).weg - griff.weg) * griff.je); $('ring').dispatchEvent(new Event('input')); }, true);
  for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, e => { if (griff?.id === e.pointerId) { griff = null; e.stopImmediatePropagation(); } }, true); }
function magnet() { regeT = uhr; const v = +$('feld').value; st.B = v / 1000; $('mw').innerHTML = `${komma(abs(st.B), 2)}${NB}Tesla`; $('feld').labels[0].textContent = frei && st.B <= 0 ? st.B ? 'Magnetfeld umgepolt' : 'Magnetfeld aus' : 'Magnetfeld'; $('feld').setAttribute('aria-valuetext', `${komma(abs(st.B), 2)} Tesla${st.B < 0 ? ', umgepolt' : ''}`); wach = 3; }
$('feld').addEventListener('input', () => {
  const f = $('feld'); $('mag').querySelector('.schieb').hidden = true; f.classList.remove('ruft'); if (frei) { if (abs(+f.value) < 9 && !tastatur) f.value = 0; magnet(); return aendere(); } if (z !== 'magnet') { f.value = 100; return; }
  if (+f.value > 84) f.value = 100; magnet(); if (+f.value === 100) { ton.strom(true); return zustand('bereit'); } satz(+f.value > 55 ? 'Fast. Noch stärker!' : 'Die grünen Linien zeigen das Feld. Noch stärker!');
});
/** im freien Teil: Eine Änderung löst die alten Spuren auf und bricht einen laufenden Versuch ab */
function aendere() { if (S.kammer === 1) { schildWeg(); wach = 3; return; } naechst = false; verdunste(); if (z !== 'frei') zustand('frei'); wach = 3; }
function quellen(q) { st.quelle = q; for (const n of ['alpha', 'beta']) ortQuelle(n); ton.metall(); wach = 3; }
function ortQuelle(q) { const d = S.quellen[q].userData, beide = st.quelle.length > 1; d.soll = st.quelle.includes(q) ? 1 : 0; d.dreh = q === 'alpha' ? PI * .80 : PI * .20; if (d.soll || d.zx === undefined) { d.zx = beide ? q === 'alpha' ? -2.2 : 2.2 : 0; d.zz = beide ? -1.8 : -1; } if (d.da < .02) { d.ort.x = d.zx; d.ort.z = d.zz; } }
function kammer(n) {
  ruhePose = null;  naechst = false; phase = n === 1 ? 'lauf' : 'ruhe'; T = 0; gang = 1; spuren = []; for (const k in wann) wann[k] = 0; P.fuelle(n === 1 ? P.LUFT.kalt : P.LUFT.gedehnt); S.leeren(); S.u.uFort.value = 0; S.u.uT.value = -1; schildWeg(); zeigGeist(null); S.zeigRing(null); S.zeige(n);
  if (n === 2) { st.blei = false; S.platte.userData.da = 0; } heim(0);
}
function neu() { frei = false; vermutet = ''; st.quelle = []; st.blei = false; st.spule = st.B = st.strom = S.spuleWert = 0; geschaut = false; const f = $('feld'); f.min = 0; f.classList.add('steigt'); f.value = 0; magnet(); kammer(1); for (const q of ['alpha', 'beta']) { const d = S.quellen[q].userData; d.da = 0; ortQuelle(q); } aussen = true; pose = null; dreh.a = dreh.b = 0; zustand('start'); }

// ---------- Tafeln ----------
function tafel() { document.body.classList.toggle('tafelauf', !$('karte').hidden); sperre = performance.now() + ($('karte').hidden ? 260 : 700); wach = 3; }
function zu() { if ($('karte').hidden) return; const am = $('karte').contains(document.activeElement); $('karte').hidden = true; tafel(); if (am && !$('los').hidden) $('los').focus({ preventScroll: true }); }
function karte(h) { const K = $('karte'), am = $('unten').contains(document.activeElement) || K.contains(document.activeElement); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h; K.setAttribute('aria-label', K.querySelector('h2').textContent); K.hidden = false; K.scrollTop = 0; schildWeg(); tafel(); if (am) (K.querySelector('.gold') || K.querySelector('.bilder button') || K.querySelector('.zu')).focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (performance.now() < sperre) return; if (e.target.closest('.zu')) return zu(); const t = e.target.closest('[data-t]')?.dataset.t; if (!t) return; ton.start();
  if (t === 'zu') zu(); else if (t === 'weiter') { zu(); Z[z].tu(); } else if (t === 'belegt') karte(BELEG); else if (t === 'zurueck') karte(ergebnis()); else { vermutet = t; zu(); zustand('elektron'); } });
const MYON = `<h2>Ein Myon!</h2><svg viewBox="0 0 320 150" role="img" aria-label="Strahlung aus dem Weltall trifft 15 Kilometer über uns auf die Luft, ein Myon fliegt bis in die Nebelkammer"><defs><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1c"/><stop offset=".45" stop-color="#1c3a86"/><stop offset="1" stop-color="#6d9fe6"/></linearGradient></defs><rect width="320" height="150" rx="10" fill="url(#hi)"/><path d="M0 138q80-9 160-4t160-3v9q0 10-10 10H10q-10 0-10-10z" fill="#1f3b2a"/><g fill="#fff"><circle cx="24" cy="14" r="1.200"/><circle cx="66" cy="24" r=".9"/><circle cx="250" cy="12" r="1.200"/><circle cx="292" cy="28" r=".9"/><circle cx="205" cy="20" r=".8"/></g><path d="M84 2L128 40" stroke="#ffd9a0" stroke-width="2.500"/><circle cx="128" cy="40" r="7" fill="#ffc52e"/><path d="M128 40L103 74M128 40L146 82M128 40L171 66" stroke="#9fb6ee" stroke-width="1.300" stroke-dasharray="3 4"/><path d="M128 40L203 121" stroke="#7be3c8" stroke-width="3"/><g fill="none" stroke="#e2bd74" stroke-width="2.500"><rect x="183" y="117" width="44" height="13" rx="2" fill="#0b0806"/></g><path d="M200 118L209 128" stroke="#fff" stroke-width="2.500" stroke-dasharray="1.500 1.500"/><path d="M34 40V132M29 40H39M29 132H39" stroke="#fff" stroke-width="1.300"/><g font-family="Barlow Condensed,sans-serif" font-weight="600" font-size="16" fill="#fff"><text x="42" y="92">15 km</text><text x="142" y="38">Strahlung trifft auf Luft</text><text x="184" y="92" fill="#a9f3de">Myon</text><text x="233" y="129">Kammer</text></g></svg><p>Ein Myon ist ein winziges Teilchen, viel kleiner als ein Atom. Es entsteht, wenn Strahlung aus dem Weltall hoch über dir auf Luft trifft. Auch durch dich fliegen ständig Myonen.</p><p>Unterwegs lädt ein Myon Luftteilchen elektrisch auf. An ihnen setzt sich in der eiskalten Luft Alkohol ab, in winzigen Tröpfchen. Wie beim Kondensstreifen siehst du nur die Spur, nicht den Flieger.</p><div class="reihe"><button class="gold" data-t="weiter">Alphaquelle einsetzen</button></div>`;
const kugel = (r, f, zeichen, rand = '') => `<svg viewBox="0 0 90 70" aria-hidden="true"><circle cx="45" cy="35" r="${r}" fill="${f}" stroke="#fff" stroke-width="2" ${rand}/><text x="45" y="${35 + r * .36 + 3}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="${r + 9}" fill="#fff">${zeichen}</text></svg>`;
const VERMUTEN = `<h2>Was glaubst du?</h2><p>Es ist geladen, sonst gäbe es keine Spur. Ein Alphateilchen ist es nicht, dessen Spur wäre dick und kurz. Bekannt waren sonst Elektronen und Protonen.</p><div class="bilder drei"><button data-t="elektron">${kugel(12, '#2f7bff', '−')}<b>Elektron</b>leicht und negativ</button><button data-t="proton">${kugel(29, '#d8563a', '+')}<b>Proton</b>schwer und positiv</button><button data-t="neu">${kugel(20, 'none', '?', 'stroke-dasharray="5 5"')}<b>Neu</b>kennt noch niemand</button></div>`;
const ergebnis = () => `<h2>Ein neues Teilchen</h2><p class="gross">Positron</p><p>${vermutet === 'neu' ? 'Du hast richtig vermutet! ' : vermutet ? 'Anders als vermutet! ' : ''}Es ist positiv, aber viel leichter als ein Proton. Heute weiß man: Es ist genauso leicht wie ein Elektron.</p><p>Carl Anderson fotografierte diese Spur am 2.${NB}August 1932. Es war das erste Teilchen aus Antimaterie, das ein Mensch entdeckte.</p><p>Fast jedes Teilchen hat so ein Gegenstück. Treffen sich Elektron und Positron, verschwinden beide und werden zu Strahlung.</p><div class="reihe"><button class="gold" data-t="zu">Frei weiterprobieren</button><button data-t="belegt">Was ist belegt?</button></div>`;
const BELEG = `<h2>Was ist belegt?</h2><ul>
<li><b>Deine Kammer.</b> Solche kontinuierlichen Nebelkammern stehen heute in vielen Schulen und Museen. Alkohol verdunstet oben am Filz und sinkt in die Kälte. Dicht über der Platte ist so viel Alkohol in der Luft, dass er an jedem geladenen Teilchen sofort Tröpfchen bildet. Alexander Langsdorf entwickelte sie in den 1930er-Jahren.</li>
<li><b>Die ersten Spuren</b> sah Charles Wilson 1911 in Cambridge. Seine Kammer machte wie die von Anderson nur für einen Augenblick Nebel: Die Luft dehnte sich plötzlich aus und wurde dabei kalt.</li>
<li><b>Andersons Foto.</b> Gebaut nach seinen Messwerten: 1,5${NB}Tesla, 6${NB}mm Blei, Radius 14${NB}cm unter und 5${NB}cm über der Platte. Andere hatten schon vorher Positronen auf ihren Fotos, erkannten sie aber nicht.</li>
<li><b>Gerechnet.</b> Wie weit die Teilchen kommen, wie der Magnet sie biegt und wo sie Luftteilchen aufladen, rechnet der Computer. Die Quellen sind Polonium-210 (Alpha) und Strontium-90 (Beta). Die Luft über der Platte ist hier −30${NB}°C kalt angenommen und darum dichter: Alphateilchen kommen nur ${komma(REICH)}${NB}cm weit, in warmer Luft knapp 4${NB}cm.</li>
<li><b>Hier vereinfacht.</b> Durch eine echte Kammer dieser Größe fliegen mehr Myonen, und ihre Spuren sind unregelmäßiger. Wie lange eine Spur zu sehen ist, haben wir gewählt. Die Tröpfchen sind größer gezeichnet, echte messen etwa ein Hundertstel Millimeter. In den dicken Alphaspuren ist nur ein kleiner Teil davon zu sehen. Das Gerät, die Quellen, die Spulen und das Labor hinter dem Glas sind frei gestaltet.</li>
<li><b>Seltenes Glück.</b> Anderson fand auf 1300 Fotos nur 15 solche Spuren. Hier kommt das Positron jedes Mal.</li></ul>
<small>Quellen: Wilson, Proceedings of the Royal Society A 85 (1911) 285 und 87 (1912) 277. Anderson, Physical Review 43 (1933) 491.</small><div class="reihe"><button class="gold" data-t="zu">Frei weiterprobieren</button><button data-t="zurueck">Das Positron</button></div>`;

// ---------- Blick ----------
const kam = { p: V(0, 9, 45), g: 0, n: 0, o: 30 }, tasten = new Set(), dreh = { a: 0, b: 0 }; let fahrt = null, aussen = true, pose = null, ruhePose = null, geschaut = false, geflogen = false;
const breit = () => innerWidth > innerHeight, WEIT = () => breit() ? 64 : 78, NAH = 40, fern = (r, o = NAH) => r / (tan(o * PI / 360) * min(platzda.w, platzda.h) / innerHeight);      // Abstand, bei dem ein Kreis mit Radius r in die freie Fläche passt
const START = () => { const a = dreh.a - .10 + (ruhig ? 0 : .035 * sin(uhr * .35)), b = dreh.b + .30, e = einpassen({ w: innerWidth, h: innerHeight, frei: platzda, mitte: V(0, 1.4, 0), breite: 26, hoehe: 21, a, b }); return { p: e.ort, g: a, n: -b, o: 30 }; };
const HEIM = { 1: () => ({ p: V(.7, .95, 6.5), g: .10, n: breit() ? .06 : .12, o: WEIT() }), 2: () => ({ p: V(4.9, 1.5, 2.8), g: 1.17, n: .04, o: WEIT() }) };
const UEBER = { 1: () => ({ p: V(0, max(H + 2, 1 + fern(9.3)), .35), g: 0, n: -PI / 2 + .02, o: NAH }), 2: () => ({ p: V(0, .2, TZ + min(fern(9.1), 42)), g: 0, n: 0, o: NAH }) };
/** fest: Diese Fahrt lässt sich mit dem Finger nicht abbrechen, sonst stünde man mitten in der Wand */
function fahre(q, dauer = 1.3, fest = false) { F?.halt(); if (dauer <= 0) { Object.assign(kam, { p: q.p.clone(), g: q.g, n: q.n, o: q.o }); fahrt = null; return; } let g = q.g; while (g - kam.g > PI) g -= 2 * PI; while (g - kam.g < -PI) g += 2 * PI; fahrt = { a: { p: kam.p.clone(), g: kam.g, n: kam.n, o: kam.o }, b: { ...q, g }, t: 0, d: dauer, fest }; wach = 3; }
/** die Kammer ist aus dem Bild gewischt; wer nah herangegangen ist, darf den Rand ansehen */
function verloren() { const c = S.punkt(S.kammer === 1 ? V(0, 1, 0) : V(0, 0, 1.4)), f = platzda, weit = kam.p.distanceTo(V(0, 0, 0)) > .75 * ruhePose().p.length(), m = weit ? 0 : innerHeight; return !c.da || c.x < f.x - m || c.x > f.x + f.w + m || c.y < f.y - m || c.y > f.y + f.h + m; }
function heim(dauer = 1.3) { aussen = false; pose = null; fahre(HEIM[S.kammer](), dauer, true); zeigBlau(); }
function ueberblick() { aussen = true; pose = UEBER[S.kammer]; fahre(pose(), 1.6, true); zeigBlau(); }
/* wohin man darf: innen bis knapp vor Glas, Boden, Decke, Platte; außen in einem Bereich vor dem Glas */
const grenze = p => { if (S.kammer === 1) { if (aussen) { const r = hypot(p.x, p.z); if (r > 11) { p.x *= 11 / r; p.z *= 11 / r; } p.y = klemm(p.y, H + 1.2, 90); return p; } const r = hypot(p.x, p.z), m = R - .45; if (r > m) { p.x *= m / r; p.z *= m / r; } p.y = klemm(p.y, .22, H - 2); for (const q of Object.values(S.quellen)) { const d = q.userData, dx = p.x - d.ort.x, dz = p.z - d.ort.z, l = hypot(dx, dz); if (d.da > .5 && l < .75 && abs(p.y - d.ort.y) < 1) { const k = .75 / (l || .01); p.x = d.ort.x + dx * k; p.z = d.ort.z + dz * k; } } return p; }
  if (aussen) { p.x = klemm(p.x, -8, 8); p.y = klemm(p.y, -8, 8); p.z = klemm(p.z, TZ + .8, TZ + 43); return p; } p.x = klemm(p.x, -A + .4, A - .4); p.y = klemm(p.y, -A + .3, A - .3); p.z = klemm(p.z, .35, TZ - .15); if (S.platte.userData.da > .4 && abs(p.y) < PLATTE + .25) p.y = (kam.p.y >= 0 ? 1 : -1) * (PLATTE + .25); return p; };
const weite = (o, r, m) => { let t = m; const eb = (n, a) => { const k = a / n; if (k > .02 && k < t) t = k; }; if (S.kammer === 1 && !aussen) { const a = r.x * r.x + r.z * r.z, b = o.x * r.x + o.z * r.z, c = o.x * o.x + o.z * o.z - (R - .1) ** 2; if (a > 1e-6) t = min(t, (-b + sqrt(max(0, b * b - a * c))) / a); if (r.y > 0) eb(r.y, H - o.y); else if (r.y < 0) eb(r.y, -o.y); } else if (S.kammer === 1) { if (r.y < 0) eb(r.y, H + .8 - o.y); } else { if (r.z < 0) eb(r.z, (aussen ? TZ : 0) - o.z); else eb(r.z, (aussen ? TZ + 44 : TZ) - o.z); } return max(.05, t); };

// ---------- Antippen und Schilder ----------
let schild = null, geist = null, flugT = -1; const ortVon = (s, p) => S.gesunken(p, T - s.zeit(p.t));
const verblasst = s => S.kammer === 1 && T - s.start > LEBEN * .75;
function suche(x, y) { let b = null, bd = 34; for (const s of spuren) { if (verblasst(s)) continue; const L = s.punkte, k = max(1, L.length / 160 | 0); for (let i = 0; i < L.length; i += k) { if (L[i].blei || T < s.zeit(L[i].t) + .1) continue; const o = ortVon(s, L[i]); if (o.y < S.u.uUnten.value) continue; const p = S.punkt(o); if (!p.da) continue; const d = hypot(p.x - x, p.y - y); if (d < bd) { bd = d; b = { s, i }; } } } return b; }
let markiert = null; function schildWeg() { schild = markiert = null; if (S && !geist) S.hebe(null); }
const NAME = { alpha: 'Alphateilchen', beta: 'Elektron', myon: 'Myon' };
// die jüngste Spur dieser Art, die im Bild gut zu sehen ist
const juengste = art => { const U = platzda, da = s => { const p = S.punkt(ortVon(s, s.punkte[s.punkte.length >> 1])); return p.da && p.x > U.x + 20 && p.x < U.x + U.w - 20 && p.y > U.y + 50 && p.y < U.y + U.h - 10; }, L = spuren.filter(s => s.art === art && s.laenge > 1 && !verblasst(s)); return L.filter(s => T - s.start > .25 && T - s.start < 2.2 && da(s)).at(-1) || L.filter(da).at(-1); };
function treffer(n, f) { zustand(n); zeigSchild(f); }
// die Betaspur, an der man die Drehrichtung am besten sieht: weiter Bogen über mindestens einen halben Kreis
const bogen = () => { let b = null, g = 0; for (const s of spuren) { if (s.art !== 'beta' || s.B !== st.B || T - s.start < .4 || T - s.start > 1.8) continue; const L = s.punkte, k = max(1, L.length / 60 | 0); let w = 0, v = null, x0 = 99, x1 = -99, y0 = 99, y1 = -99; for (let i = k; i < L.length; i += k) { const r = Math.atan2(L[i].z - L[i - k].z, L[i].x - L[i - k].x); if (v !== null) { let d = r - v; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; w += d; } v = r; x0 = min(x0, L[i].x); x1 = max(x1, L[i].x); y0 = min(y0, L[i].z); y1 = max(y1, L[i].z); } const n = min(x1 - x0, y1 - y0) * min(1, abs(w) / 3); if (n > g) { g = n; b = s; } } return b; };
function waehle(oben) { if (oben) { flugT = 0; ton.gut(); return zustand('hinauf'); } ton.schlecht(); satz('Hier unten ist die Kurve weiter, da hatte es noch mehr Schwung. Tippe auf die andere Hälfte!'); }
function tippe(x, y) {
  if (z === 'start' || z === 'lauf' || phase !== 'lauf' || performance.now() < sperre) return; if (!$('karte').hidden) return zu(); if (z === 'haelfte') return waehle(y < S.punkt(V(0, 0, 1.35)).y);
  const f = suche(x, y); if (!f) { schildWeg(); wach = 3; return; } const a = f.s.art; if (z === 'innen') { ton.gut(); return treffer('spur', f); } if (z === 'finde') { zeigSchild(f); if (a === 'beta') { ton.gut(); return treffer('gefunden', f); } daneben++; ton.schlecht(); return satz(a === 'alpha' ? 'Das ist ein Alphateilchen, dick und gerade. Such eine dünne, krumme Spur!' : 'Das ist ein Myon von außen. Such eine krumme Spur, die an der rechten Quelle beginnt!'); }
  if (geist) return; if (frei && S.kammer === 1 && schild) { schildWeg(); wach = 3; return; } zeigSchild(f); ton.ping(700, .25, .05);
}
let schildT = 0; function zeigSchild(f) { schild = f; schildT = uhr; S.hebe(f.s, FARBE[f.s.art], p => f.s.zeit(p.t), S.kammer === 1 && !aussen ? .45 : 1, .5); wach = 3; }
const FEST = { Elektron: '#a9c8ff', 'Proton: 5 mm': '#ffc08a' };
function schilder() {                                                // je Zustand höchstens fünf, immer ganz im Bild
  const hilf = !schild && (z === 'innen' ? uhr - seit > 5 : z === 'finde' && (daneben > 1 || uhr - seit > 9)), U = $('unten').getBoundingClientRect(), o = {}, ist = (...n) => n.includes(z), ueber = (q, d) => S.punkt({ x: q.x, y: q.y + d, z: q.z }), setze = (n, p) => { if (p.da) o[n] = p; }, karteZu = $('karte').hidden;
  if (karteZu && !fahrt?.fest) {
    if (z === 'start') { setze('Filz mit Alkohol', S.punkt(S.orte.filz)); setze('Glas', S.punkt(S.orte.glas)); setze('eiskalte Platte', S.punkt(S.orte.boden)); setze('Trockeneis', S.punkt(S.orte.eis)); }
    if (ist('quelle')) for (const [q, n] of [['alpha', 'Alphaquelle'], ['beta', 'Betaquelle']]) { const d = S.quellen[q].userData; if (d.da > .9) setze(n, ueber(d.ort, -.85)); }
    if (z === 'kalifornien') { setze('Nebelkammer', S.punkt(V(0, 0, 1))); setze('Spule des Magneten', S.punkt(V(0, 11.4, TZ + 6))); setze('Lampe', S.punkt(V(-A, -3, 1.5))); }
    if (ist('magnet', 'bereit')) setze('obere Spule', S.punkt(V(-1.6, 5, -10))); 
    if (aussen && ist('finde', 'magnet', 'bereit', 'kreise', 'polen', 'umgepolt')) for (const [q, n] of [['alpha', 'Alpha'], ['beta', 'Beta']]) { const d = S.quellen[q].userData; setze(n, S.punkt(V(d.ort.x + 4 * cos(d.dreh), d.ort.y, d.ort.z - 4 * sin(d.dreh)))); }
    if (S.kammer === 2 && S.platte.userData.da > .9 && !frei && (z === 'lauf' || z === 'haelfte')) setze('Bleiplatte', S.punkt(aussen ? V(-5.2, -1.1, 1.35) : V(-2.6, 0, 1.4)));
    if (phase === 'lauf' && z !== 'lauf') {
      if (schild) setze(schild.s.art === 'positron' ? vermutet ? 'Positron' : 'unbekannt' : z === 'spur' ? 'unbekannt' : NAME[schild.s.art], S.punkt(ortVon(schild.s, schild.s.punkte[schild.i])));
      if (z === 'finde' && schild && uhr - schildT > 3) schildWeg();
      if (hilf && markiert) setze('Tippe hier', S.punkt(ortVon(markiert, markiert.punkte[markiert.punkte.length * .6 | 0])));
      if (z === 'haelfte') { setze('obere Hälfte', S.punkt(V(4.2, 5.4, 1.35))); setze('untere Hälfte', S.punkt(V(4.2, -5.4, 1.35))); }
      const s = spuren[0]; if (s?.oben && st.blei && aussen && ist('hinauf')) { const p = S.punkt(ortVon(s, s.oben[s.oben.length * .42 | 0])), q = S.punkt(ortVon(s, s.unten[s.unten.length * .4 | 0])); setze(`Radius 5${NB}cm`, { ...p, x: p.x - 76 }); setze(`Radius 14${NB}cm`, { ...q, x: q.x + 78 }); }
      if (geist) { const p = S.punkt(geist.ort); setze(geist.schild, geist.schild === 'Elektron' ? { ...p, x: p.x + 14, y: p.y + 44 } : { ...p, x: p.x + 86 }); }
    }
  }
  const mark = karteZu && phase === 'lauf' && !schild && !geist && (hilf || aussen && ist('kreise', 'umgepolt')) ? markiert && spuren.includes(markiert) && T - markiert.start < 2.9 ? markiert : hilf ? juengste(z === 'innen' ? 'myon' : 'beta') || null : bogen() : null; if (mark !== markiert) { markiert = mark; if (!schild && !geist) S.hebe(mark, FARBE[mark?.art], mark && (p => mark.zeit(p.t)), hilf ? .5 : 1, hilf ? .5 : .8); }      // eine Elektronenspur hervorheben, mit Pfeilen in Flugrichtung
  const sicht = mark && !hilf ? mark.punkte.map(p => ortVon(mark, p)).filter(p => p.y > S.u.uUnten.value) : [], n = sicht.length > 20 ? sicht.length : 0;      // nur, wo noch Tröpfchen zu sehen sind: Was unter den Boden gesunken ist, zählt nicht
  [...$('pfeile').children].forEach((c, i) => { c.hidden = !n; if (!n) return; const k = n * (.22 + .3 * i) | 0, a = S.punkt(sicht[k]), b = S.punkt(sicht[min(n - 1, k + max(1, n / 40 | 0))]); c.style.transform = `translate(${a.x}px,${a.y}px) translate(-50%,-50%) rotate(${Math.atan2(b.y - a.y, b.x - a.x)}rad)`; });
  if (z === 'gefunden' && schild && o[NAME.beta]) { const L = schild.s.punkte, a = S.punkt(ortVon(schild.s, L[max(0, schild.i - 6)])), b = S.punkt(ortVon(schild.s, L[min(L.length - 1, schild.i + 6)])), l = hypot(b.x - a.x, b.y - a.y) || 1, v = b.x > a.x ? 1 : -1, q = o[NAME.beta]; o[NAME.beta] = { ...q, x: q.x - (b.y - a.y) / l * 46 * v, y: q.y + (b.x - a.x) / l * 30 * v + 30 }; }      // neben die gefundene Spur, nicht darauf
  const quer = platzda.w < innerWidth; for (const n in o) if (n !== 'Elektron' && !z.startsWith('start') && !geist && !/Radius|Hälfte|Spule|quelle|Spiegel|Blei|feld|^(Alpha|Beta)$/.test(n)) o[n] = { ...o[n], y: o[n].y - 30 };
  beschrifte($('schilder'), o, { r: quer ? U.left : innerWidth, u: quer ? innerHeight : U.top }); for (const c of $('schilder').children) { const da = c.textContent in o; c.style.visibility = da ? '' : 'hidden'; if (da) c.style.color = geist && FEST[c.textContent.replace(NB, ' ')] || ''; }
  const w = !karteZu || fahrt?.fest ? '' : schlaf() ? 'Pause. Tippe, dann geht es weiter' : S.kammer === 1 && schild && steht() ? frei ? 'Die Zeit steht. Tippe: weiter' : 'Die Zeit steht' : z === 'innen' && !geschaut && !hilf && matchMedia('(pointer:coarse)').matches ? '← umschauen →' : ''; if ($('wink').textContent !== w) $('wink').textContent = w; $('wink').hidden = !w; if (w) { $('wink').style.bottom = innerHeight - platzda.y - platzda.h + 12 + 'px'; $('wink').style.left = platzda.x + platzda.w / 2 + 'px'; }
}
// Vergleichsbahnen: so flöge ein Elektron oder ein Proton mit derselben Krümmung von der Platte nach oben
function zeigGeist(w) { geist = null; if (!S) return; if (!w) { S.hebe(null); return; } const e = w === 'elektron', s = e ? elektronbahn() : protonbahn(), von = T - .6; geist = { s, schild: e ? 'Elektron' : `Proton: 5${NB}mm`, ort: s.punkte[e ? s.punkte.length * .55 | 0 : s.punkte.length - 1] }; S.hebe(s, e ? '#6ea0ff' : '#ff9a4d', () => von, e ? .4 : .3, e ? 1.3 : 2.4); if (!e) { aussen = true; pose = () => ({ p: V(-.7, 1.9, TZ + fern(4.6)), g: 0, n: 0, o: NAH }); fahre(pose(), 1.2); } wach = 3; }
// Im Rätsel fliegt das Teilchen seine Bahn nach der Antwort einmal nach
function koepfe(dt) { const L = [];
  if (flugT >= 0 && spuren[0]) { flugT += dt; const s = spuren[0], l = flugT / 2.2 * s.laenge, i = s.punkte.findIndex(p => p.s >= l); if (i < 0) flugT = -1; else L.push({ ...ortVon(s, s.punkte[i]), c: [1, .75, .4], g: 5 }); wach = 3; } S.setzKoepfe(L); }

// ---------- Größe: Der Blick ist auf die Fläche gerichtet, die Titel und Bedienfeld frei lassen ----------
let platzda = { x: 0, y: 0, w: innerWidth, h: innerHeight }, versatz = null, pr = min(devicePixelRatio || 1, 2);
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), t = $('titel').getBoundingClientRect(), quer = u.left > w * .3, o = z === 'start' && !quer ? t.bottom + 2 : z === 'start' ? 46 : aussen ? 46 : 0; platzda = quer ? { x: 0, y: o, w: max(180, u.left), h: h - o } : { x: 0, y: o, w, h: max(140, u.top - o) };
  if (!S) return; if (z !== 'start' && !aussen) { if (fahrt) fahrt.b.o = WEIT(); else kam.o = WEIT(); } if (S.w !== w || S.h !== h || S.pr !== pr) S.groesse(w, h, pr); wach = 3; if (pose && aussen) { const q = pose(); if (fahrt) Object.assign(fahrt.b, { p: q.p, o: q.o }); else if (q.p.distanceTo(kam.p) > .2) fahre(q, .5); }
}
addEventListener('resize', platz);
let wisch = null; const weiss = f => { if (tastatur && $('unten').contains(document.activeElement)) amKnopf = true; wisch = { t: 0, f }; $('haupt').hidden = true; wach = 3; };      // durch weißen Nebel in die andere Kammer
const frisch = f => () => { if (performance.now() < sperre || z === 'laden' || wisch?.f || !$('karte').hidden) return; ton.start(); f(); };
$('los').onclick = frisch(() => Z[z].tu?.()); $('blau').onclick = frisch(() => { sperre = performance.now() + 350; if (aussen) heim(1.6); else ueberblick(); if (z === 'spur') satz(aussen ? 'Von oben sieht die Spur kurz aus, denn das Teilchen flog steil nach unten.' : Z.spur.satz); platz(); }); $('neu').onclick = frisch(neu); $('belege').onclick = frisch(() => karte(BELEG));
$('andere').onclick = frisch(() => { if (wisch) return; const n = 3 - S.kammer; weiss(() => { kammer(n); if (n === 1) { st.spule = S.spuleWert = 1; const f = $('feld'); f.min = -100; f.classList.remove('steigt', 'ruft'); f.value = st.B * 1000; magnet(); if (!st.quelle.length) quellen(['alpha', 'beta']); } zustand('frei'); }); });
$('quelle').onclick = e => { const b = e.target.closest('button'); if (!b || wisch || b.getAttribute('aria-pressed') === 'true') return; ton.start(); quellen(b.dataset.q ? b.dataset.q.split(' ') : []); aendere(); zustand('frei'); };
$('blei').onclick = e => { const b = e.target.closest('button'); if (!b || wisch || b.getAttribute('aria-pressed') === 'true') return; ton.start(); st.blei = !!b.dataset.b; ton.metall(); aendere(); zustand('frei'); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { tastatur = n === 'keydown'; }, true); $('taste').addEventListener('focusin', () => platz()); $('taste').addEventListener('focusout', () => setTimeout(platz));
addEventListener('keydown', e => { if (e.code === 'Escape') return zu(); if (e.target.closest?.('button,input') && !e.key.match(/^[wasdqe]$/i) || e.ctrlKey || e.metaKey || e.altKey) return; tasten.add(e.key.toLowerCase()); wach = 3; }); addEventListener('keyup', e => tasten.delete(e.key.toLowerCase())); addEventListener('blur', () => tasten.clear());
document.addEventListener('visibilitychange', () => { tasten.clear(); wach = 3; ton.ruh(document.hidden); });

// ---------- Takt ----------
let alt = 0, lang = 0, zahl = 0, beruehrt = 0;
const steht = () => !!(Z[z].halt || frei && schild), schlaf = () => S?.kammer === 1 && uhr - beruehrt > 120;      // Nach zwei Minuten ohne Berührung ruht das Bild, das schont den Akku
for (const n of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'input', 'click']) addEventListener(n, () => { if (schlaf()) wach = 3; beruehrt = uhr; }, { capture: true, passive: true });
function frame(jetzt) { requestAnimationFrame(frame); const roh = (jetzt - alt) / 1000, dt = min(.05, max(.001, roh)); alt = jetzt; if (naechst || fahrt || wisch || tasten.size || z === 'start' && !ruhig && !schlaf()) wach = max(wach, .5); wach -= dt; if (wach < 0 && !F.stand().finger) return; if (roh < .5) { lang += roh; if (++zahl === 40) { if (lang / 40 > .042 && pr > 1.05) { pr = max(1, pr * .8); platz(); } lang = zahl = 0; } } bewege(dt); S.male(); schilder(); }
const annaehern = (a, b, v) => a < b ? min(b, a + v) : max(b, a - v);
function bewege(dt) {
  uhr += dt; if (z === 'hinein' && !fahrt) zustand('innen'); if (Z[z].dann && uhr - zT > Z[z].dann[0]) { zustand(Z[z].dann[1]); auftritt($('los')); }
  if (S.kammer === 1) { const s = steht(); gang += ((s ? 0 : 1) - gang) * (1 - exp(-dt * 7)); if (s && gang < .02) gang = 0; if (gang) { T += dt * gang; if (!s) regne(dt * gang); if (!schlaf()) wach = max(wach, .3); } }
  if (naechst && phase === 'ruhe' && uhr >= ab && !(fahrt?.fest && fahrt.t < .85)) dehnen();
  if (S.kammer === 1); else if (phase === 'lauf') { const T1 = T, w = lauf.warte, q = T < w ? 1 : max(0, (w + NACH - T) / NACH - .02); T += dt * q; if (q > .004 || z === 'finde') wach = max(wach, .3); for (const s of spuren) if (T1 < s.start && T >= s.start) ton.spur(s.art, 0); if (T >= w && !fertig) { fertig = true; if (lauf.ueber && !aussen) ueberblick(); zustand(lauf.nach); auftritt($('los')); } }
  else if (phase === 'weg') { ph += dt / .55; wach = max(wach, .3); S.u.uFort.value = glatt(ph * 1.6); if (ph >= 1) { phase = 'ruhe'; T = 0; S.leeren(); spuren = []; S.u.uT.value = -1; S.u.uFort.value = 0; } }
  S.u.uT.value = phase === 'ruhe' ? -1 : T; if (z === 'lauf') $('weg').style.width = (phase === 'lauf' ? min(1, T / lauf.warte) * 100 : 0) + '%';
  const an = S.kammer === 1 ? 1 : phase === 'lauf' ? glatt((T - .1) / .5) : phase === 'weg' ? 1 - glatt(ph) : 0; S.u.uHell.value = .8 - (S.kammer === 1 ? .48 : .38) * an; S.u.uNebel.value = S.kammer === 1 ? .10 : phase === 'lauf' ? .55 * exp(-(((T - .32) / .20) ** 2)) : 0;
  const strom = S.kammer === 1 && st.spule ? st.B * 10 : 0; st.strom += (strom - st.strom) * (1 - exp(-dt * 5)); if (abs(strom - st.strom) > .01) wach = max(wach, .3); S.spuleWert = annaehern(S.spuleWert ?? 0, st.spule, dt / .9);
  for (const q of Object.values(S.quellen)) { const d = q.userData; d.da = annaehern(d.da, d.soll, dt / .8); const k = 1 - exp(-dt * 6); d.ort.x += (d.zx - d.ort.x) * k; d.ort.z += (d.zz - d.ort.z) * k; } { const d = S.platte.userData; d.da = annaehern(d.da, st.blei ? 1 : 0, dt / .9); S.u.uPlatte.value = d.da > .5 ? PLATTE : -99; }
  S.stelle({ kolben: 0, spule: glatt(S.spuleWert), strom: st.strom, uhr }); if (abs(st.strom) > .01 && S.kammer === 1 && uhr - regeT < 25) wach = max(wach, .2);
  if (z === 'ring' || z === 'reich') { const o = S.quellen.alpha.userData.ort; S.zeigRing({ x: o.x, y: o.y - .2, z: o.z }, ringR + SPALT, z === 'reich'); }
  if (z === 'start') { F.schritt(dt); const q = START(); Object.assign(kam, q); } else if (fahrt) { fahrt.t += dt / fahrt.d; const k = glatt(fahrt.t); kam.p.lerpVectors(fahrt.a.p, fahrt.b.p, k); for (const n of 'gn') kam[n] = fahrt.a[n] + (fahrt.b[n] - fahrt.a[n]) * k; kam.o = fahrt.a.o + (fahrt.b.o - fahrt.a.o) * (fahrt.b.o > fahrt.a.o ? k ** 3 : 1 - (1 - k) ** 3); if (fahrt.t >= 1) fahrt = null; } else { F.schritt(dt); grenze(kam.p); if (aussen && !pose && !frei && ruhePose && !F.stand().finger && verloren()) { pose = ruhePose; fahre(pose(), 1, true); } }
  const zv = [platzda.x + platzda.w / 2 - innerWidth / 2, platzda.y + platzda.h / 2 - innerHeight / 2], kv = 1 - exp(-dt * 6); versatz ||= [...zv]; for (const i of [0, 1]) versatz[i] += (zv[i] - versatz[i]) * kv; if (hypot(zv[0] - versatz[0], zv[1] - versatz[1]) > .3) wach = max(wach, .3);
  S.lage(S.kammer === 1 ? glatt(max(hypot(kam.p.x, kam.p.z) - R, kam.p.y - H, 0) / 5) : 0); kamera(); koepfe(dt);
  if (wisch) { wisch.t += dt; if (wisch.t > .45 && wisch.f) { const f = wisch.f; wisch.f = null; f(); } $('wisch').style.opacity = wisch.t < .45 ? glatt(wisch.t / .45) : 1 - glatt((wisch.t - .55) / .7); if (wisch.t > 1.3) { wisch = null; $('wisch').style.opacity = 0; } }
}
function kamera() { const k = S.k; if (k.fov !== kam.o) S.oeffnung(kam.o); k.position.copy(kam.p); k.rotation.set(kam.n, kam.g, 0); k.setViewOffset(innerWidth, innerHeight, -versatz[0], -versatz[1], innerWidth, innerHeight); k.updateMatrixWorld(); }

// ---------- Start ----------
const lade = n => new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja(i)); i.onerror = () => nein(new Error(n)); i.src = window.BILDER?.[n] || ORDNER + n; });
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht, schon beim Laden
const bild = await lade('labor.webp').catch(e => { const g = $('los'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); satz('Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'); throw e; }); await document.fonts?.ready;
S = new Szene($('gl'), bild); for (const q of ['alpha', 'beta']) ortQuelle(q);
F = fingerflug($('gl'), S.k, { an: () => z !== 'laden' && !wisch && !fahrt?.fest, greif: () => { if (z !== 'start') { if (pose) ruhePose = pose; fahrt = pose = null; } wach = 3; return true; }, dreh: (g, n) => { if (z === 'start') { dreh.a = klemm(dreh.a + g * 1.6, -.9, .9); dreh.b = klemm(dreh.b - n * 1.6, -.24, .6); } else { kam.g += g; kam.n = klemm(kam.n + n, -PI / 2 + .02, PI / 2 - .02); if (abs(g) > .002) geschaut = true; } wach = 3; }, blick: v => S.k.getWorldDirection(v), weite, mass: () => aussen ? { nah: 1, fern: 90, seit: 40 } : { nah: .25, fern: 14, seit: 4 }, geh: v => { if (z === 'start') return 0; if (tasten.size && pose) { ruhePose = pose; pose = null; } const a = kam.p.clone(); kam.p.add(v); grenze(kam.p); if (v.length() > .02) geflogen = true; wach = 3; return a.distanceTo(kam.p); }, tasten, tempo: () => z === 'start' ? 0 : aussen ? 14 : 3.2, tipp: tippe });
$('gl').addEventListener('webglcontextrestored', () => { S.spiegel(); wach = 3; });
magnet(); zustand('start'); $('los').disabled = false; requestAnimationFrame(frame);
