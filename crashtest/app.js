// Ablauf: Crash ohne Schutz, Schutz einbauen, bis die Puppe heil bleibt, Abschluss. Freiwillig: Grenze suchen (Tempo, Hindernis). Jeder Aufprall wird gerechnet, aufgezeichnet und lässt sich zurückspulen. Nichts wird gespeichert.
import * as T from '../saturn-v/lib/three.module.min.js';
import { auftritt } from './buehne.js';
import { finger } from './glas.js';
import { oeffne, weit, heim } from './schluss.js';
import { Crash, GRENZE, WAND, G } from './rechnung.js';
import { Szene } from './szene.js';
import { Ton } from './ton.js';
import { Wrack } from './wrack.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, exp, round, random, sqrt } = Math, NB = '\u00a0', ton = new Ton(), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DICHT = .16, ENDE = .8, ANLAUF = 2.7, LUPE = 40, LUPE2 = 3, VOR = .006;                // Sekunden: dicht aufgezeichnet, Ende der Aufnahme, Anfahrt in Echtzeit, Zeitlupe
let S, W, lage = '', art = 'start', modus = 'test', o = { gurt: false, sack: false, weich: false }, kmh = 50, ziel = 'wand', c = null, film = [], t = -ANLAUF, heil = false, geschafft = false, versuche = 0, zeit = 0, schrittweite = .016, blick = 0, gehoert = {}, fertig = false, bester = 0;
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;

// ---------- Was steht wann da ----------
const URTEIL = {
  '': 'Das Auto steht schon, aber die Puppe fliegt mit 50 km/h weiter, bis Lenkrad und Scheibe sie stoppen.', g: 'Der Gurt hält sie fest. Aber das starre Auto stoppt in einem einzigen Ruck.', s: 'Der Airbag fängt den Kopf. Aber das starre Auto stoppt in einem einzigen Ruck.', w: 'Der Bug gibt nach, das Auto bremst sanfter. Aber niemand hält die Puppe fest.',
  gs: 'Gut festgehalten, und doch zu viel: Das starre Auto stoppt in einem einzigen Ruck.', gw: 'Die Brust ist geschützt. Aber der Kopf schlägt noch auf das Lenkrad.', sw: 'Der Kopf ist geschützt. Aber ohne Gurt prallt die Brust zu hart auf.', gsw: 'Sie bleibt heil! Bug, Gurt und Airbag geben nach. So bremst sie auf einem längeren Weg, und die Kraft wird kleiner.' };
const wieHoch = v => round((v / 3.6) ** 2 / 2 / G);
function inhalt() {                                                             // [Satz, gelb, blau]
  const k = (o.gurt ? 'g' : '') + (o.sack ? 's' : '') + (o.weich ? 'w' : ''), frei = modus === 'grenze';
  if (art === 'start') return [`Ein Auto ohne jeden Schutz. Mit 50${NB}km/h gegen die Mauer. Was passiert der Puppe?`, 'Losfahren'];
  if (art === 'lauf') return [t < .07 ? 'Ab dem Aufprall läuft die Zeit 40-mal langsamer.' : 'Über dem Strich ist es zu viel für Kopf oder Brust.'];   // nur zwei Sätze, damit Zeit zum Lesen bleibt (1,5 s und 1 s je 12 Zeichen)
  if (art === 'ende') { const s = frei ? grenzSatz() : URTEIL[k].replaceAll(' km/h', NB + 'km/h'); return frei ? [s, 'Noch einmal', 'Zum Schluss'] : heil ? [s, 'Zum Schluss', 'Umbauen'] : [s, k ? 'Umbauen' : 'Schutz einbauen', 'Nochmal']; }
  if (art === 'bau') return [!k ? 'Baue einen Schutz ein und probiere ihn aus!' : k.length === 1 ? 'Reicht das schon? Probiere es aus!' : k.length === 2 ? 'Zwei auf einmal. Reicht das?' : 'Alles eingebaut. Jetzt gilt es!', 'Losfahren', ''];
  if (art === 'grenze') return [`${kmh}${NB}km/h sind wie ein Sturz aus ${wieHoch(kmh)}${NB}Metern Höhe. ${bester ? `Heil blieb sie bis ${bester}${NB}km/h.` : 'Wo ist die Grenze?'}`, 'Losfahren', 'Zum Schluss'];
  if (art === 'wrack') return W.inhalt();
  return [''];
}
function grenzSatz() {
  const wo = { wand: '', halb: ' Nur die halbe Front bremst, darum drückt es sie tief ein.', pfahl: ' Der Pfahl trifft eine schmale Stelle und dringt tief ein.' }[ziel];
  if (heil) return `Heil bei ${kmh}${NB}km/h.${wo || (kmh < 50 ? ' Langsam fahren ist der beste Schutz.' : ' Trau dich schneller!')}`; if (!o.gurt) return 'Ohne Gurt hilft auch das beste Auto nicht. Airbags sind dafür gebaut, dass man angeschnallt ist.';
  return kmh >= 70 ? `Zu schnell! Doppeltes Tempo bedeutet vierfache Energie. Da hilft kein Gurt und kein Airbag mehr.${kmh < 100 ? wo : ''}` : `Zu viel bei ${kmh}${NB}km/h.${wo}`;
}
let satzJetzt = '', stand = '';
const setze = (i, x) => { if ($(i).textContent !== x) $(i).textContent = x; };
function zeige(neu) {
  const [s, gold = '', blau = ''] = inhalt(), e = $('los'), n = $('noch'); if (s !== satzJetzt) { satzJetzt = s; $('satz').innerHTML = `<${art === 'wrack' ? 'div' : 'p'}>${s}</${art === 'wrack' ? 'div' : 'p'}>`; $('satz').scrollTop = 0; } e.textContent = gold || NB; e.style.visibility = gold ? '' : 'hidden'; n.textContent = blau; n.hidden = !blau; document.body.classList.toggle('idle', art === 'start'); $('zurueck').hidden = art === 'start';
  $('werte').hidden = !(art === 'ende' || art === 'lauf' && t > -VOR); $('wahl').hidden = !(art === 'bau' || art === 'grenze'); $('ziel').hidden = $('rs').hidden = art !== 'grenze'; $('rz').hidden = $('wrack').hidden = art !== 'ende';
  const w = art === 'wrack', an = w && W.teil !== null; $('ebene').hidden = !w || W.allein || W.spielt; $('rw').hidden = !w || an; $('aktion').hidden = !an || W.spielt; document.body.classList.toggle('kann', an && !W.spielt); document.body.classList.toggle('gewaehlt', an); for (const b of $('ebene').children) b.setAttribute('aria-pressed', w && +b.dataset.e === W.eb);
  for (const i of ['gurt', 'sack', 'weich']) $(i).setAttribute('aria-pressed', o[i]); for (const b of $('ziel').children) b.setAttribute('aria-pressed', b.dataset.z === ziel); setze('vo', kmh + NB + 'km/h');
  weit($('unten'), modus === 'grenze' ? null : art === 'start' ? 0 : geschafft ? 1 : min(.8, .15 + .15 * versuche)); platz(); if (neu && gold) auftritt(e);
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && H <= 520, l = flach ? 60 : 0, oben = art === 'start' && !quer && ti.height ? ti.bottom + 2 : flach ? 10 : 58; let r = quer ? u.left : w, d = quer ? H - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else d = min(d, max(k.top - 6, oben + 110)); } frei = { x: l, y: oben, w: max(180, r - l), h: max(110, d - oben) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const geh = (a, neu) => { art = a; zeit = 0; zeige(neu); };

// ---------- Rechnen und aufzeichnen ----------
const puppe = p => ({ k: { b: { x: p.k.b.x, y: p.k.b.y }, c: { x: p.k.c.x, y: p.k.c.y }, h: { x: p.k.h.x, y: p.k.h.y } }, hand: { x: p.hand.x, y: p.hand.y }, sack: p.sack, rein: p.rein, glas: p.glas, glasY: p.glasY, rad: [...p.hart[0].ab], radM: [(p.hart[0].A[0] + p.hart[0].E[0]) / 2, (p.hart[0].A[1] + p.hart[0].E[1]) / 2, Math.atan2(p.hart[0].E[0] - p.hart[0].A[0], p.hart[0].E[1] - p.hart[0].A[1])], mess: { ...p.mess }, g: { ...p.g }, kopfR: [...(p.kopfR || [0, 0])], brustR: [...(p.brustR || [0, 0])] });
const merke = () => film.push({ t: c.t, p: Float32Array.from(c.p), b: puppe(c.puppe), F: c.F, kurz: c.kurz });
function stelleAuf() { const halb = random() < .5 ? -1 : 1; c = new Crash({ v: kmh / 3.6, ...o, ziel, seite: ziel === 'halb' ? -1 : halb, zufall: random }); film = []; merke(); fertig = false; gehoert = {}; S.neu({ ...o, ziel, seite: c.seite, pfz: c.pfz }); }
function rechne(ms) { // so viel rechnen, wie in dieses Bild passt
  const ab = performance.now(); while (!fertig && performance.now() - ab < ms) { c.lauf(c.t < DICHT ? .001 : .010); merke(); teilchen(); if (c.t >= ENDE) fertig = true; }
}
function teilchen() {
  S.auto.pruefe(c); const v = kmh / 50, z = c.t, hier = (x, y, q) => c.ort(x, y, q); if (!gehoert.bug && c.F > 2e4) { gehoert.bug = z; for (const q of [-.7, .7]) if (ziel !== 'halb' || q * c.seite > 0) S.splitter(z, ...hier(2.5, .68, q), 9 * v, 46, 'glas'); S.splitter(z + .004, ...hier(2.62, .46, ziel === 'pfahl' ? c.pfz : 0), 8 * v, 40, 'chrom'); }
  for (const [n, q] of [['a', .018], ['b', .036], ['c', .06]]) if (!gehoert[n] && z > q) { gehoert[n] = z; for (let i = 0; i < 3; i++) S.splitter(z, ...hier(2.1 - random() * .8, .5 + random() * .45, (random() - .5) * 1.7), 5 * v, 14, i ? 'lack' : 'chrom'); }
  if (!gehoert.scheibe && (c.puppe.glas > .003 || c.kurz > .62)) { gehoert.scheibe = z; for (const q of [-.5, -.3, .1]) S.splitter(z, ...hier(.85, 1.08, q), 7 * v, 34, 'glas'); }
}
// Bild zur Zeit z: zwischen zwei Aufnahmen gemischt. Vor der Berührung fährt das Auto heran.
const misch = { p: new Float32Array(900), ort: Crash.prototype.ort, kurz: 0 }, zw = (a, b, u) => a + (b - a) * u;
function bild(z) {
  let i = z <= 0 ? 0 : z < DICHT ? z / .001 : DICHT / .001 + (z - DICHT) / .01; i = min(i, film.length - 1); const A = film[i | 0], B = film[min(film.length - 1, (i | 0) + 1)], u = i - (i | 0), vor = z < 0 ? z * kmh / 3.6 : 0, p = misch.p; for (let q = 0; q < p.length; q++) p[q] = zw(A.p[q], B.p[q], u); if (vor) for (let q = 0; q < p.length; q += 3) p[q] += vor; misch.kurz = zw(A.kurz, B.kurz, u);
  const a = A.b, b = B.b, k = {}, bb = { k }; for (const n of ['b', 'c', 'h']) k[n] = { x: zw(a.k[n].x, b.k[n].x, u), y: zw(a.k[n].y, b.k[n].y, u) }; bb.hand = { x: zw(a.hand.x, b.hand.x, u), y: zw(a.hand.y, b.hand.y, u) }; bb.rad = [0, 1].map(i => zw(a.rad[i], b.rad[i], u)); bb.radM = a.radM.map((x, i) => zw(x, b.radM[i], u)); bb.radW = bb.radM[2]; for (const n of ['sack', 'rein', 'glas', 'glasY']) bb[n] = zw(a[n], b[n], u); for (const n of ['mess', 'g']) bb[n] = { kopf: zw(a[n].kopf, b[n].kopf, u), brust: zw(a[n].brust, b[n].brust, u) }; for (const n of ['kopfR', 'brustR']) bb[n] = [zw(a[n][0], b[n][0], u), zw(a[n][1], b[n][1], u)];
  return { b: bb, F: zw(A.F, B.F, u), weg: p[3 * 100] };
}

// ---------- Ablauf ----------
const gesehen = [0, 0, 0, 0];
function fahre() { ton.start(); stelleAuf(); t = -ANLAUF; versuche++; const m = min(...gesehen), w = gesehen.map((q, i) => [q, i]).filter(q => q[0] === m); blick = versuche === 1 ? 0 : w[random() * w.length | 0][1]; gesehen[blick]++; $('t').value = 1000; geh('lauf'); }
function vorbei() { const m = film.at(-1).b.mess; heil = m.kopf <= GRENZE.kopf && m.brust <= GRENZE.brust; if (heil && modus === 'test') geschafft = true; if (heil && modus === 'grenze') bester = max(bester, kmh); if (heil) ton.gut(); geh('ende', true); }
function bauen() { stelleAuf(); t = -.05; geh(modus === 'grenze' ? 'grenze' : 'bau'); }
function anfang() { modus = 'test'; o = { gurt: false, sack: false, weich: false }; kmh = 50; ziel = 'wand'; geschafft = heil = false; versuche = 0; stelleAuf(); t = -.05; geh('start'); }
function grenze() { zu(); modus = 'grenze'; o = { gurt: true, sack: true, weich: true }; kmh = 60; $('v').value = kmh; bauen(); }
function los() { if ($('los').style.visibility === 'hidden') return; ton.start(); if (art === 'wrack') { if (W.spielt) W.spiel(); else if (W.teil !== null && !W.allein) W.allein = true; else if (W.teil === null && W.soll < .05) W.zerlege(); else W.naechstes(); return zeige(); } if (art === 'start' || art === 'bau' || art === 'grenze') return fahre(); if (art === 'ende') return modus === 'grenze' ? bauen() : heil ? abschluss() : bauen(); }
function noch() { ton.start(); if (art === 'wrack') { W.naechstes(); return zeige(); } if (art === 'grenze' || (art === 'ende' && modus === 'grenze')) return abschluss(); if (art === 'ende') return heil ? bauen() : fahre(); }
function zurueck() { if (!$('karte').hidden) return zu(); if (art === 'wrack') { if (W.zurueck()) return zeige(); t = ENDE - .01; $('t').value = 1000; return geh('ende'); } if (modus === 'grenze') return art === 'grenze' ? abschluss() : bauen(); if (art === 'bau' || versuche < 2 && !o.gurt && !o.sack && !o.weich) return anfang(); bauen(); }
const SCHLUSS = { frage: 'Was rettet dich bei einem Aufprall?', antwort: 'Ein längerer Bremsweg!', punkte: [['<path d="M5 34h25V20H13z"/><path d="M33 12v26"/><path d="M35 22l5-4M35 27h7M35 32l5 4" stroke="#ff9d4a"/>', 'Der Bug knautscht sich zusammen. So stoppt das Auto nicht in einem einzigen Ruck.'], ['<circle cx="24" cy="10" r="6"/><path d="M12 43V26q0-7 12-7t12 7v17"/><path d="M14 23l19 20" stroke="#ffc52e"/>', 'Der Gurt hält dich fest, damit du mit dem Auto bremst und nicht erst am Lenkrad.'], ['<circle cx="15" cy="18" r="7"/><circle cx="32" cy="24" r="11" stroke="#7ff0a8"/><path d="M8 43q0-14 9-14"/>', 'Der Airbag fängt den Kopf weich ab. Er hilft nur zusammen mit dem Gurt richtig.']], mehr: [['grenze', 'Wo ist die Grenze?'], ['echt', 'Was ist belegt?']] };
// Nach dem Aufprall: das Wrack von der Mauer rollen und zerlegen
function wrack() { ton.start(); t = ENDE - .01; bild(t); W.an(misch, film.at(-1).b.glas > .003); S.dreh.a = S.dreh.b = 0; S.dreh.z = 1; geh('wrack', true); }
function abschluss() { oeffne($('karte'), SCHLUSS, { zurueck: zu, fertig: heim, grenze, echt }); platz(); }
function zu() { $('karte').hidden = true; $('karte').classList.remove('ende'); document.body.classList.remove('tafelauf'); zeige(); }
function echt() { const k = $('karte'); k.classList.remove('ende'); k.removeAttribute('aria-labelledby'); k.setAttribute('aria-label', 'Was ist belegt?'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li><b>Die Grenzen:</b> Kopf höchstens 80-fach (Regel der Vereinten Nationen, Nr.${NB}94), Brust höchstens 60-fach (Regel der USA, Nr.${NB}208), jeweils nicht länger als 3${NB}Millisekunden. Sie gelten für Messpuppen. Ein Mensch kann sich auch darunter schwer verletzen.</li><li><b>Der Test:</b> Nach der Regel Nr.${NB}94 fährt ein Auto mit 56${NB}km/h gegen ein Hindernis, das nur einen Teil der Front trifft. Deshalb gibt es hier die halbe Mauer.</li><li><b>Airbag und Gurt:</b> Der Airbag schützt nur zusammen mit dem Gurt richtig. Bis etwa 25${NB}km/h genügt der Gurt allein (ADAC).</li><li><b>Knautschzone:</b> Béla Barényi meldete 1951 ein Auto mit fester Mitte und weichen Enden zum Patent an.</li></ul><h3>Was haben wir vereinfacht?</h3><ul><li>Die Seite rechnet jeden Aufprall wirklich aus: Das Auto ist ein Netz aus 300 Massen und Federn, die Puppe besteht aus Becken, Brust und Kopf. Jedes Auto ist zufällig etwas anders.</li><li>Wie fest Blech, Gurt und Airbag sind, haben wir gewählt. Bei welchem Tempo ein echtes Auto versagt, kann die Seite nicht sagen.</li><li>Das Auto ist von uns erfunden. Außen sieht es aus wie in den 1950er-Jahren, innen steckt heutige Technik. Die linke Tür ist beim Aufprall durchsichtig, damit man die Puppe sieht.</li><li>Gewichte und Werkstoffe im Wrack sind typische Werte, von uns geschätzt. Der Schaden stammt aus der Rechnung.</li><li>„Wie 200${NB}kg“ heißt: Die Kraft ist so groß wie das Gewicht von 200${NB}kg.</li></ul><div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.scrollTop = 0; k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = abschluss; platz(); k.focus({ preventScroll: true }); }

// ---------- Kamera ----------
// a: 180 ist genau von links. Anfahrt weit, Aufprall auf Auto und Mauer, dann nah auf die Puppe, am Ende das Ganze
const WEIT = [[204, 9], [194, 20], [216, 26], [226, 7]], NAH = [[188, 5], [178, 9], [202, 15], [212, 5]];
function kamera() {
  const hoch = F.h > F.w, x = misch.p[3 * 100]; // Knoten in der Mitte des Autos
  if (art === 'wrack') return W.kamera(misch, F);
  const [a, b] = WEIT[blick], [na, nb] = NAH[blick];
  if (art === 'start' || art === 'bau' || art === 'grenze') return { m: [.1, .72, 0], w: hoch ? 5.0 : 5.8, h: 2.3, a: 204, b: 10 };
  if (art === 'lauf' && t < -.35) return { m: [x + .5, .8, 0], w: hoch ? 5.2 : 7, h: 2.6, a: 212, b: 7, k: 9 };
  if (art === 'lauf' && t < .012) return { m: [.5, .8, 0], w: hoch ? 5.0 : 6.4, h: 2.4, a, b, k: 7 };
  if (art === 'lauf' && t < .038) return { m: [1.2, .75, -.2], w: hoch ? 3.4 : 5, h: 2.1, a, b, k: 2.4 };
  if (art === 'lauf' && t < DICHT) { const k = S.imAuto(.12, .98); return { m: [k.x, k.y, k.z], w: hoch ? 1.55 : 1.9, h: 1.3, a: na, b: nb, k: 3.2 }; }
  return zeit > 0 && art === 'ende' && zeiger() < .999 && t < DICHT && t > .03 ? { m: [S.imAuto(.3, .9).x, .85, -.3], w: 2.5, h: 1.6, a: na, b: nb, k: 3 } : { m: [x + .35, .75, 0], w: hoch ? 4.9 : 5.8, h: 2.2, a, b, k: 2 };
}

// ---------- Kräfte ----------
const kr = $('kr'), kx = kr.getContext('2d'), nz = x => x.toLocaleString('de-DE');
function pfeile(z) {
  const d = min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight; if (kr.width !== round(w * d)) kr.width = round(w * d); if (kr.height !== round(h * d)) kr.height = round(h * d); kx.setTransform(d, 0, 0, d, 0, 0); kx.clearRect(0, 0, w, h); if (!$('karte').hidden || !(art === 'lauf' || art === 'ende') || t < 0) return;
  const nah = S.cam.w / S.dreh.z < 2.9, P = (von, dx, dy, l, farbe, text) => { const A = S.auf(von), e = .2, B = S.auf(von.clone().add(new T.Vector3(dx * e, dy * e, 0))), m = S.auf(von.clone().add(new T.Vector3(0, e, 0))), p = hypot(m.x - A.x, m.y - A.y) / e, q = hypot(B.x - A.x, B.y - A.y) || 1, L = max(26, l * p), ux = (B.x - A.x) / q, uy = (B.y - A.y) / q, X = A.x + ux * L, Y = A.y + uy * L, k = max(5, min(11, L * .12)); kx.lineCap = 'round'; for (const [f, br] of [['#0008', k + 5], [farbe, k]]) { kx.strokeStyle = kx.fillStyle = f; kx.lineWidth = br; kx.beginPath(); kx.moveTo(A.x, A.y); kx.lineTo(X - ux * k * 2, Y - uy * k * 2); kx.stroke(); const s = f === farbe ? 0 : 2.5; kx.beginPath(); kx.moveTo(X + ux * s, Y + uy * s); kx.lineTo(X - ux * k * 2.5 - uy * (k * 1.6 + s), Y - uy * k * 2.5 + ux * (k * 1.6 + s)); kx.lineTo(X - ux * k * 2.5 + uy * (k * 1.6 + s), Y - uy * k * 2.5 - ux * (k * 1.6 + s)); kx.fill(); }
    kx.font = '700 19px "Barlow Condensed",sans-serif'; const br = kx.measureText(text).width + 14, tx = max(F.x + 4, min(F.x + F.w - br - 4, X + (ux > 0 ? 8 : -br - 8))), ty0 = max(F.y + 14, min(F.y + F.h - 16, Y)), ty = letzteY !== null && abs(ty0 - letzteY) < 29 ? letzteY + 29 : ty0; letzteY = ty; worte.push(() => { kx.fillStyle = '#0b1534e6'; kx.beginPath(); kx.roundRect(tx, ty - 13, br, 26, 7); kx.fill(); kx.fillStyle = farbe; kx.textBaseline = 'middle'; kx.fillText(text, tx + 7, ty + 1); }); };
  let letzteY = null; const worte = []; if (nah) for (const [n, k, m, col, name] of [['kopfR', 'h', 5, '#ffe14a', 'Kopf'], ['brustR', 'c', 28, '#ff9d4a', 'Brust']]) { const R = z.b[n], g = hypot(R[0], R[1]); if (g < 6) continue; const p = S.imAuto(z.b.k[k].x + (k === 'h' ? .11 : .12), z.b.k[k].y); P(p, R[0] / g, R[1] / g, min(.55, .035 * sqrt(g) + .05), col, `${name}: wie ${nz(round(g * m / 5) * 5)}${NB}kg`); }
  else if (z.F > 3e4) { const e = misch.ort(2.5, .6, ziel === 'pfahl' ? c.pfz : ziel === 'halb' ? c.seite * .5 : -.4); P(new T.Vector3(min(WAND, e[0] + .05), e[1], e[2]), -1, 0, .5 + z.F / 9e5, '#ffc52e', `wie ${round(z.F / G / 1000)}${NB}Tonnen`); }
  for (const w of worte) w();
}
const sch = {}; function schilder(z) {
  const L = {}, an = $('karte').hidden; if (an && art === 'ende' && t > DICHT && misch.kurz > .08) { const e = misch.ort(2.0, 1.1, -.5); L.kurz = [S.auf(new T.Vector3(e[0], max(1.25, e[1] + .15), e[2])), `${round(misch.kurz * 20) * 5}${NB}cm kürzer`]; } if (an && art === 'ende' && t > DICHT && misch.kurz <= .08) { const e = misch.ort(1.7, 1.1, -.5); L.kurz = [S.auf(new T.Vector3(e[0], 1.3, e[2])), 'kaum verformt']; }
  for (const n in L) sch[n] ||= $('schilder').appendChild(Object.assign(document.createElement('div'), { className: 'sch ruf' })); for (const n in sch) { const e = sch[n], q = L[n]; e.hidden = !q; if (!q) continue; if (e.textContent !== q[1]) e.textContent = q[1]; const w = e.offsetWidth / 2 + 6; e.style.transform = `translate(${max(F.x + w, min(F.x + F.w - w, q[0].x))}px,${max(F.y + 16, min(F.y + F.h - 16, q[0].y))}px) translate(-50%,-50%)`; }
}
function anzeigen(z) { for (const [i, n] of [[1, 'kopf'], [2, 'brust']]) { const m = z.b.mess[n], g = GRENZE[n]; setze('w' + i, `${round(m)}-fach`); $('f' + i).classList.toggle('rot', m > g); $('f' + i).querySelector('b').style.transform = `scaleX(${min(1, m / g / 2)})`; } setze('to', t < 0 ? 'davor' : `${round(t * 1000)}${NB}ms`); }

// ---------- Takt ----------
const zeiger = () => +$('t').value / 1000, ausZeiger = q => q < .85 ? -.02 + q / .85 * (DICHT + .02) : DICHT + (q - .85) / .15 * (ENDE - DICHT);
let alt = 0, takt = 0, traege = 0, letzteT = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; schrittweite = min(.06, ganz); bewege(schrittweite); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  zeit += dt; const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; if (art === 'lauf') rechne(t < -VOR ? 9 : 14); letzteT = t;
  if (art === 'lauf') { if (t < -VOR) t = min(-VOR, t + dt); else { t += dt / (t < DICHT ? LUPE : LUPE2); if (!fertig) t = min(t, film.at(-1).t - .0005); } if (t >= ENDE - .01) { t = ENDE - .01; vorbei(); } klang(); } else if (art === 'ende') { const n = ausZeiger(zeiger()); t = min(ENDE - .01, n); } else if (art === 'wrack') { W.takt(dt); t = W.zeit; if (W.faehrt) $('u').value = W.u * 100; }
  ton.lauf(0, art === 'lauf' && t < 0 ? .5 : 0); const s = inhalt().join() + (t > -VOR); if (s !== stand) { stand = s; zeige(); }
}
function klang() {
  const ein = (n, z, f) => { if (z !== undefined && letzteT < z && t >= z) f(); }; ein('bug', gehoert.bug ?? .001, () => { ton.stoss('wucht'); ton.stoss('glas', .7); if (!ruhig) S.ruettel = .05; }); for (const n of ['a', 'b', 'c']) ein(n, gehoert[n], () => ton.stoss('blech', .8)); ein('s', gehoert.scheibe, () => ton.stoss('glas')); if (o.sack) ein('sack', .016, () => ton.stoss('sack'));
  for (const n of ['lenkrad', 'scheibe', 'kranz']) ein(n, c.puppe.treffer[n], () => { ton.stoss('dumpf'); if (!ruhig) S.ruettel = .012; });
}
function male() { const z = bild(t); S.groesse(innerWidth, innerHeight, F); S.knoten(misch.p); const q = art === 'wrack' ? W.zer() : {}, k = art === 'wrack' ? [t, q.u, q.ebene, q.zurueck, q.nur, q.gold, q.rot, q.allein].join('|') : ''; if (!k || k !== lage) S.stelle(misch, z.b, t, z.weg, q); lage = k;      // Steht das Wrack still, bleibt alles, wie es ist
  S.puppe.visible = art !== 'wrack'; if (art === 'wrack') S.dampf.visible = false; S.leuchte(q.zurueck || 0, q.u || 0); S.sp.visible = !(art === 'wrack' && W.allein); for (const e of S.schienen) e.visible = S.sp.visible; S.blick(kamera(), schrittweite, false); S.male(schrittweite); pfeile(z); schilder(z); anzeigen(z); }
$('haupt').prepend($('zurueck')); $('los').onclick = los; $('noch').onclick = noch; $('zurueck').onclick = zurueck; $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) $('karte').classList.contains('ende') ? zu() : abschluss(); }); document.addEventListener('visibilitychange', () => ton.ruhe(document.hidden));
for (const i of ['gurt', 'sack', 'weich']) $(i).onclick = () => { ton.start(); o[i] = !o[i]; ton.ping(o[i] ? 520 : 260, .18, .12, 'triangle'); bauen(); }; for (const b of $('ziel').children) b.onclick = () => { ton.start(); ziel = b.dataset.z; bauen(); }; $('v').oninput = () => { kmh = +$('v').value; c.o.v = kmh / 3.6; zeige(); };
$('wrack').onclick = wrack; $('aktion').onclick = () => { ton.start(); W.spiel(); zeige(); }; $('u').oninput = () => { W.soll = $('u').value / 100; W.faehrt = false; }; for (const b of $('ebene').children) b.onclick = () => { W.ebene(+b.dataset.e); zeige(); };
finger($('gl'), { tipp: (x, y) => { if (art !== 'wrack' || W.spielt || W.allein || !$('karte').hidden) return; const n = S.greif(x, y); W.fasse(n === null ? null : W.eb ? n : S.TEILE[n].gruppe); zeige(); }, dreh: (x, y) => { S.dreh.a = max(-1.2, min(1.2, S.dreh.a - x * .006)); S.dreh.b = max(-.2, min(1.1, S.dreh.b + y * .005)); }, zoom: q => { S.dreh.z = max(.6, min(3, S.dreh.z * q)); } });

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); W = new Wrack(S); $('los').disabled = false; anfang(); Object.assign(F, frei); if (location.hash === '#grenze') grenze(); requestAnimationFrame(frame);
