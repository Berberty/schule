// Ablauf: Gas in den Bauch, Greifer verkehrt herum führen, Drehpunkt von außen sehen, Gallenblase anheben, Gang und Ader abklemmen, durchtrennen, ablösen, im Beutel bergen, Gas ablassen. Danach frei üben. Nichts wird gespeichert.
import { Szene, SCHERE, CLIPS } from './szene.js';
import { glatt, klemm } from './koerper.js';
import { Ton } from './ton.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, hypot, round } = Math, NB = '\u00a0', C = document.body.classList;
const FOLGE = ['start', 'gas', 'ueben', 'hebel', 'heben', 'clip', 'schnitt', 'loesen', 'beutel', 'ende'];
const ton = new Ton(); let S, z = '', sperre = 0, tipp = '', offen = false, alt = 0, folge = null, auf = null, st = null, treffer = 0, art = 'hand';

// ---------- Anzeige ----------
function satz(t) { if (t === tipp) return; const e = $('satz'), h = e.offsetHeight; tipp = t; e.innerHTML = `<p>${t}</p>`; if (e.offsetHeight !== h) platz(); }
// Der gelbe Knopf und was er tut. Kein Text wechselt von selbst.
function taste(t, f, sofort) { folge = f || null; C.toggle('m-los', !!t); if (t) $('los').textContent = t; platz(); if (t && !sofort) auftritt($('los'), 500); }
const WER = { start: '', ueben: '', heben: 'Erste Gallenblase durchs Schlüsselloch: Erich Mühe, Böblingen 1985' };
function zustand(n) { z = n; auf = st = null; S.vorher = null; C.toggle('idle', n === 'start'); C.toggle('frei', n === 'frei'); wer(WER[n] || ''); const i = FOLGE.indexOf(n); weit($('unten'), i < 0 ? null : i / FOLGE.length); $('wahlen').hidden = n !== 'frei'; regler(null); taste(''); S.ring.visible = false; S.ziele.forEach(e => { e.visible = false; }); platz(); }
let rf = null; function regler(o) { const R = $('regler'), an = !!o; rf = o; if (R.hidden === an) R.hidden = !an; if (o) { const e = $('wert'); $('rname').textContent = o.name; e.min = o.min; e.max = o.max; e.step = o.step || 1; e.value = o.wert; e.setAttribute('aria-label', o.name); $('rwert').textContent = o.zeig(o.wert); e.classList.add('ruft'); } platz(); }
const sieh = t => $('gl').setAttribute('aria-label', t);
const HILF = 'Mach es für mich';

// ---------- Lage im Bauch ----------
function lage(o = {}) { S.leer(); S.raeum(); S.gas = 1; S.mitLoch = true; S.kam.visible = false; S.naht.visible = false; S.pfl.forEach(e => { e.visible = false; }); S.hub = o.hub || 0; if (o.clips) { S.schritt(0); for (const i of [0, 1]) for (const u of CLIPS) S.clip(i, u, richtung(i, u)).k = 1; } if (o.ab !== undefined) { for (const i of [0, 1]) trenne(i); S.riss = [1, 1]; S.ab = o.ab; } S.formDecke(); if (o.hub) halte(); S.schritt(0); }
function halte() { const l = S.W.l; l.an = l.haelt = true; l.da = 1; l.offen = 0; l.ziel.copy(S.grund); l.nun.copy(l.ziel); S.fest = true; }
const richtung = (i, u) => S.punktAuf(i, u).sub(S.loch('r')).normalize();
function trenne(i) { S.T0[i] = null; S.T0[i] = S.kurve(i); }
function rein(w, typ, x, y) { const r = S.W[w]; Object.assign(r, { an: true, typ, da: 0, offen: .8, haelt: false, ohne: '', roll: null, ein: 2.6, flink: 11 }); S.dann(.7, k => { r.da = k; }); st = { w, sx: x, sy: y, art: 'direkt' }; const f = S.frei; st.sx = f.x + f.w * x; st.sy = f.y + f.h * y; r.ziel.copy(S.strahl(st.sx, st.sy)); r.nun.copy(r.ziel); return r; }
const ort = i => { for (let n = 0; n < ORTE.length; n++) { const p = S.erreicht('r', welt(...ORTE[(i + n) % ORTE.length])); if (p) return p; } return welt(.5, .4); };
const welt = (x, y) => S.strahl(S.frei.x + S.frei.w * x, S.frei.y + S.frei.h * y);
// Bewegung eines Instruments zu einem Punkt, für „Mach es für mich“
function fahre(w, ziel, dauer, fertig) { st = st && { ...st, art: 'aus' }; const a = S.W[w].ziel.clone(); S.dann(dauer, k => S.W[w].ziel.lerpVectors(a, typeof ziel === 'function' ? ziel() : ziel, glatt(k)), fertig); }

// ---------- Außen ----------
function start(fokus) { S.leer(); S.raeum(); S.gas = 0; S.mitLoch = false; S.kam.visible = S.naht.visible = false; S.pfl.forEach(e => { e.visible = false; }); S.formDecke(); S.zeige('aussen'); S.schau('start', true); zustand('start'); sieh('Ein Bauch, vorn aufgeschnitten gezeichnet: unter der Bauchdecke liegen Leber, Gallenblase, Magen und Darm'); satz('Steine in der Gallenblase tun weh, sie muss heraus. Aber ein langer Schnitt quer über den Bauch?'); taste('Es geht auch anders', gas, true); if (fokus) $('los').focus({ preventScroll: true }); }
const liter = v => (v / 10).toFixed(1).replace('.', ',') + NB + 'Liter';
function gas() {
  zustand('gas'); S.schau('gas'); satz('Die Bauchdecke liegt eng auf den Organen, da ist kein Platz. Blas Gas hinein!'); sieh('Der aufgeschnittene Bauch von vorn. Mit dem Regler hebt sich die Bauchdecke.'); let da = false; const tu = v => { S.gas = v / 30; S.formDecke(); if (v >= 27 && !da) { da = true; ton.fertig(); satz('Jetzt ist Platz. Drei kleine Löcher reichen, jedes höchstens so breit wie ein Daumen.'); S.mitLoch = true; S.zeige('aussen'); taste('Kamera hinein', kamera); } };
  regler({ name: 'Kohlendioxid im Bauch', min: 0, max: 30, wert: 0, zeig: liter, tu: v => { if (Math.random() < .5) ton.rausch('bandpass', 900, 1300, .12, .05, .7); tu(v); } }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(1.6, k => { const v = round(a + (30 - a) * k); $('wert').value = v; $('rwert').textContent = liter(v); tu(v); }); });
}
function kamera() { taste(''); regler(null); S.kam.visible = true; S.zeige('aussen'); satz('Durch das Loch in der Mitte kommt eine Kamera mit Lampe. Operiert wird nach dem Bild.'); taste('Hineinschauen', () => { zustand('ueben'); S.blende(() => ueben()); }); }

// ---------- Greifer führen: verkehrt herum ----------
const ORTE = [[.22, .42], [.60, .74], [.36, .58], [.78, .78], [.30, .86], [.74, .36], [.46, .70], [.55, .28]];
function ring(n, p) { const e = S.ziele[0]; e.visible = true; e.position.copy(p).add(S.k.position.clone().sub(p).normalize().multiplyScalar(.5)); auf.p = p; }
function ueben() {
  lage(); S.zeige('innen'); S.schau('ueben', true); S.schritt(0); S.male(); zustand('ueben'); sieh('Blick in den Bauch: oben die rotbraune Leber, davor die grünliche Gallenblase, unten gelbes Fett und Darm. Von rechts oben ragt ein Greifer herein.'); rein('r', 'greif', .5, .5); st.art = 'spiegel'; treffer = 0; satz('Du hältst den Griff draußen in der Hand. Zieh mit dem Finger: Triff die drei gelben Ringe!'); const neu = () => ring(treffer, ort(treffer * 3));
  auf = { tick() { if (S.W.r.spitze.distanceTo(auf.p) < .95 && S.W.r.da >= 1) { treffer++; ton.ping(700 + treffer * 160, .25, .12); if (treffer < 3) neu(); else { S.ziele[0].visible = false; auf = null; st.art = 'spiegel'; ton.fertig(); satz('Geschafft, aber alles ging verkehrt herum! Ziehst du nach rechts, geht die Spitze nach links.'); taste('Warum ist das so?', () => { zustand('hebel'); S.blende(hebel); }); } } } }; neu(); const hilf = () => { taste(''); fahre('r', auf.p.clone(), 1.2, () => { if (!auf) return; const p = S.aufs(auf.p); st = { w: 'r', sx: p.x, sy: p.y, art: 'spiegel' }; S.dann(.5, () => { }, () => auf && taste(HILF, hilf)); }); }; taste(HILF, hilf, true);
}
function hebel() {
  lage(); S.zeige('aussen'); S.schau('hebel', true); zustand('hebel'); sieh('Der Bauch von außen: Das lange Instrument steckt in einem Loch wie in einem Gelenk, außen der Griff, innen die Spitze'); const r = rein('r', 'greif', .5, .5); r.ziel.set(0, 1.5, 1); r.nun.copy(r.ziel); st.art = 'hebel'; st.p = r.ziel.clone(); satz('Das Loch ist ein Drehpunkt, wie bei einer Wippe: Zieh am Griff, die Spitze geht in die andere Richtung.');
  taste('Und wie operiert man so?', () => { satz('Mit viel Übung. Oder mit einem OP-Roboter: Er dreht die Bewegung um. Den schalten wir jetzt dazu.'); taste('Weiteroperieren', () => { zustand('heben'); S.blende(() => heben()); }); });
}

// ---------- Gallenblase anheben ----------
function heben() {
  lage(); S.zeige('innen'); S.schau('innen', true); S.schritt(0); S.male(); zustand('heben'); sieh('Die Gallenblase schaut unter dem Rand der Leber hervor'); const l = rein('l', 'greif', .25, .75); satz('Unter der Leber schaut die Gallenblase hervor. Fass sie mit dem Greifer an der Spitze!'); S.ring.visible = true; let fest = false, voll = false;
  const pack = () => { if (fest) return; fest = true; ton.tupf(); S.ring.visible = false; l.offen = 0; l.haelt = true; st = { w: 'l', art: 'heben' }; S.vorher = () => { S.stelle(); l.ziel.copy(S.grund); l.flink = 30; }; satz('Gefasst! Zieh sie nach oben, die Leber klappt dann mit hoch.'); taste(HILF, () => { taste(''); const a = S.hub; S.dann(1.8 * (1 - a) + .1, k => hoch(a + (1 - a) * glatt(k))); }); }; const hoch = h => { S.hub = klemm(h, 0, 1); if (S.hub >= .999 && !voll) { voll = true; st = null; ton.fertig(); S.schau('gang'); satz('Dahinter liegen der Gallengang und eine Ader. Erst wenn man beide klar sieht, geht es weiter.'); taste('Abklemmen', clip); } };
  auf = { hoch, tick() { if (!fest) { S.ring.position.copy(S.grund).add(S.k.position.clone().sub(S.grund).normalize().multiplyScalar(.5)); if (l.da >= 1 && l.spitze.distanceTo(S.grund) < .9) pack(); } } }; taste(HILF, () => { taste(''); fahre('l', () => S.grund, 1, pack); }, true);
}

// ---------- Abklemmen und Durchtrennen ----------
const vorn = (p, d = .5) => p.clone().add(S.k.position.clone().sub(p).normalize().multiplyScalar(d));
function amGang(w, i, u) { const p = S.punktAuf(i, u), q = S.punktAuf(i, min(1, u + .03)).sub(S.punktAuf(i, u - .03)).normalize(); w.ohne = 'a'; w.roll = q; return p.addScaledVector(richtung(i, u), .5); }
function clip() {
  if (z !== 'heben') { lage({ hub: 1 }); S.zeige('innen'); S.schau('gang', true); S.schritt(0); S.male(); } zustand('clip'); halte(); sieh('Nah: der helle Gallengang und daneben die rote Ader'); const r = rein('r', 'clip', .82, .5); satz('Setz drei kleine Klammern aus Titan auf den Gallengang. Zieh die Zange zu den Ringen!'); let n = 0, zu = false; S.ring.visible = true; S.ringGross = 1;
  const setz = (i, u, dann) => { zu = true; const p = amGang(r, i, u); fahre('r', p, .5, () => { const c = S.clip(i, u, r.dir); r.haelt = false; S.dann(.45, k => { c.k = glatt(k); r.offen = .8 - .8 * glatt(k); }, () => { ton.knack(); S.dann(.35, k => { r.offen = .8 * k; }, dann); }); }); };
  const weg = () => { r.roll = null; r.ohne = ''; const q = S.aufs(r.spitze); st = { w: 'r', sx: min(S.frei.x + S.frei.w - 30, q.x + 70), sy: q.y, art: 'direkt' }; zu = false; };
  const naechst = () => { n++; weg(); if (n < 3) return taste(HILF, () => { taste(''); setz(0, CLIPS[n], naechst); }); S.ring.visible = false; auf = null; ton.fertig(); satz('Zwei Klammern bleiben für immer im Körper, die dritte geht mit hinaus. Nun läuft nichts mehr aus.'); taste('Ader genauso abklemmen', () => { taste(''); let m = 0; const f = () => m < 3 ? setz(1, CLIPS[m++], f) : (weg(), satz('Auch die Ader ist dicht. Jetzt darf geschnitten werden.'), taste('Schere, bitte!', schnitt)); f(); }); };
  auf = { tick() { if (zu) return; const p = S.punktAuf(0, CLIPS[n]); S.ring.position.copy(vorn(p)); if (r.da >= 1 && r.spitze.distanceTo(p) < .8) { taste(''); setz(0, CLIPS[n], naechst); } } }; taste(HILF, () => { taste(''); setz(0, CLIPS[0], naechst); }, true);
}
function schnitt() {
  if (z !== 'clip') { lage({ hub: 1, clips: true }); S.zeige('innen'); S.schau('gang', true); S.schritt(0); S.male(); } zustand('schnitt'); halte(); S.ringGross = 1.5; const r = rein('r', 'schere', .85, .45); satz('Wo darf die Schere den Gang durchtrennen? Zieh sie dorthin und lass los!'); let zu = false;
  const schneide = (i, dann) => { zu = true; taste(''); const p = amGang(r, i, SCHERE); fahre('r', p, .6, () => { S.dann(.3, k => { r.offen = .8 * (1 - k); }, () => { ton.knack(); trenne(i); S.dann(.9, k => { S.riss[i] = k; r.offen = .8 * k; }, dann); }); }); };
  const fertig = () => { satz('Sauber getrennt. Zwei Klammern halten auf der Seite, die im Körper bleibt.'); taste('Ader auch durchtrennen', () => schneide(1, () => { r.roll = null; r.ohne = ''; satz('Beides ist durch, und es blutet nicht. Jetzt hängt die Gallenblase nur noch an der Leber.'); taste('Ablösen', loesen); })); auf = null; };
  auf = { los() { if (zu || r.da < 1) return; let b = 9, bu = 0, bi = 0; for (const i of [0, 1]) for (let u = .05; u <= 1; u += .05) { const d = S.punktAuf(i, u).distanceTo(r.spitze); if (d < b) { b = d; bu = u; bi = i; } } if (b > 1.1) return; if (bi === 0 && bu > CLIPS[1] + .03 && bu < CLIPS[2] - .03) schneide(0, fertig); else { ton.nein(); satz(bi === 1 ? 'Das ist die Ader, die kommt danach. Such die Lücke zwischen den Klammern am hellen Gang!' : bu <= CLIPS[1] + .03 ? 'Halt! Hier bliebe der Gang zum Körper offen, Galle liefe aus. Such die Lücke zwischen den Klammern!' : 'Halt! Hier liefe Galle aus der Blase. Such die Lücke zwischen den Klammern!'); } } }; taste(HILF, () => schneide(0, fertig), true);
}

// ---------- Ablösen ----------
function loesen() {
  if (z !== 'schnitt') { lage({ hub: 1, clips: true, ab: 0 }); S.zeige('innen'); S.schau('bett', true); S.schritt(0); S.male(); } zustand('loesen'); halte(); S.schau('bett'); S.vorher = () => { S.stelle(); S.W.l.ziel.copy(S.grund); }; const r = rein('r', 'haken', .8, .6), v = r.spitze.clone(); satz('Die Spitze dieses Hakens wird heiß. Reib damit an der Gallenblase auf und ab, so löst sie sich.'); let fertig = false, laut = 0;
  const loese = d => { S.ab = min(1, S.ab + d); lauf('Abgelöst', round(S.ab * 100) + NB + '%', S.ab); if (S.ab >= 1 && !fertig) { fertig = true; auf = null; ton.fertig(); lauf(null); satz('Frei! Die Hitze hat kleine Adern gleich verschlossen. Die Leber kommt gut ohne Gallenblase aus.'); taste('Ab in den Beutel', beutel); } };
  auf = { tick(dt) { const weg = v.distanceTo(r.spitze); v.copy(r.spitze); const p = r.spitze, q = p.clone().applyMatrix4(S.iG), nah = hypot(q.x, q.y) < 2.6 && q.z < 1.5 && q.z > -6.5; laut -= dt; if (r.da >= 1 && nah && weg > .01 && weg < 2) { loese(weg * .035); if (laut < 0) { laut = .16; S.rauch(p); ton.rausch('bandpass', 2400, 1700, .2, .06, 1.2); } } } }; lauf('Abgelöst', '0' + NB + '%', 0);
  taste(HILF, () => { taste(''); const t = a => S.ausG(1.35, -.5, 1.4 - 5 * (.5 - .5 * Math.cos(a))); fahre('r', () => t(0), .5, () => { S.dann(3.2, k => { r.ziel.copy(t(k * 19)); if (k > .98) loese(1); }); }); }, true);
}
function lauf(name, wert, k) { const an = !!name; if ($('lauf').hidden === an) { $('lauf').hidden = !an; platz(); } if (an) { $('lname').textContent = name; $('lwert').textContent = wert; $('lbalken').style.width = k * 100 + '%'; } }

// ---------- Beutel ----------
const BX = 3, BZ = 5.2, BY = .1;
function beutel() {
  if (z !== 'loesen') { lage({ hub: 1, clips: true, ab: 1 }); S.zeige('innen'); S.schau('beutel', true); } zustand('beutel'); lauf(null); halte(); S.W.r.an = false; S.schau('beutel'); sieh('Die gelöste Gallenblase hängt am Greifer, rechts wartet ein offener Beutel'); satz('Durch das kleine Loch passt sie nur gut verpackt. Zieh sie über den offenen Beutel!'); const l = S.W.l, G = S.G; S.g.updateMatrixWorld(true); S.g.attach(G); S.frei_ = true; const d = G.position.clone().sub(S.grund), a0 = G.rotation.x; let drin = false; l.flink = 9; l.ziel.set(-1.6, 8.2, BZ + .2); S.dann(.9, k => { G.rotation.x = a0 + (-Math.PI / 2 - a0) * glatt(k); }, () => S.dann(1.6, k => { S.hub = 1 - glatt(k); }));
  S.nachher = () => { if (!S.frei_ || drin === 2) return; G.updateMatrixWorld(true); const q = S.grund; G.position.add(l.spitze.clone().sub(q)); G.updateMatrixWorld(true); S.iG = G.matrixWorld.clone().invert(); }; const b = S.beutel; b.visible = true; b.position.set(BX, BY, BZ); b.scale.setScalar(1); S.sack.scale.set(1, 1.6, 1); b.rotation.set(0, 0, 0); st = { w: 'l', art: 'ebene', x: -1.6, y: 8.2 };
  const pack = () => { drin = true; st = null; taste(''); fahre('l', l.ziel.clone().set(BX, 8.2, BZ + .1), .6, () => { ton.rausch('bandpass', 1400, 700, .8, .08, .8); S.dann(1.5, k => { b.position.y = BY + 8.1 * glatt(k); S.sack.scale.y = 1.6 + 6.3 * glatt(k); }, () => { l.offen = 1; S.dann(.4, () => { }, () => { ton.tupf(); drin = 2; const P = G.position.clone(), p0 = b.position.clone(), L = S.loch('k'); S.dann(.5, k => { l.da = 1 - k; l.haelt = false; }, () => { l.an = false; satz('Gut verpackt geht sie durch das Loch in der Mitte hinaus. Dafür saugt man sie vorher leer.'); taste('Herausziehen', () => { taste(''); S.dann(1.3, k => { const q = glatt(k) * .5; b.position.lerpVectors(p0, L, q); G.position.copy(P).add(b.position).sub(p0); }); S.dann(.95, () => { }, () => { zustand('ende'); S.blende(ende); }); }); }); }); }); }); };
  auf = { tick() { if (!drin && abs(l.spitze.x - BX) < 1.1 && l.nun.y > 7.4) pack(); } }; taste(HILF, () => pack(), true);
}

// ---------- Schluss außen ----------
function ende() {
  lage(); S.G.visible = false; for (const e of [...S.gang, ...S.gang2]) e.visible = false; S.zeige('aussen'); S.kam.visible = false; S.schau('ende', true); zustand('ende'); sieh('Der Bauch von außen, noch mit Gas gefüllt'); satz('Alles ist wieder draußen. Lass zum Schluss das Gas ab!'); let da = false; const tu = v => { S.gas = v / 30; S.formDecke(); if (v <= 2 && !da) { da = true; S.gas = 0; S.formDecke(); regler(null); S.mitLoch = false; S.zeige('aussen'); S.pfl.forEach(e => { e.visible = true; }); ton.fertig(); satz('Drei Pflaster, fertig. Und so lang war der Schnitt früher:'); taste('Alten Schnitt zeigen', () => { S.legeNaht(); S.naht.visible = true; ton.tupf(); satz('Rund 15 Zentimeter, quer durch die Bauchmuskeln. Kleine Löcher heilen schneller und tun weniger weh.'); taste('Zum Schluss', abschluss); }); } };
  regler({ name: 'Kohlendioxid im Bauch', min: 0, max: 30, wert: 30, zeig: liter, tu: v => { if (Math.random() < .5) ton.rausch('bandpass', 1300, 700, .12, .05, .7); tu(v); } }); taste(HILF, () => { taste(''); const a = +$('wert').value; S.dann(1.6, k => { if (da) return; const v = round(a * (1 - k)); $('wert').value = v; $('rwert').textContent = liter(v); tu(v); }); });
}

// ---------- Frei: Ringe treffen, von Hand oder mit Roboter ----------
function frei(a = 'hand') {
  art = a; zustand('frei'); lage(); S.zeige('innen'); S.schau('ueben', true); S.schritt(0); S.male(); rein('r', 'greif', .5, .5); st.art = a === 'hand' ? 'spiegel' : 'direkt'; for (const b of $('wahlen').children) b.classList.toggle('an', b.dataset.g === a); treffer = 0; let letzt = 1; satz(a === 'hand' ? 'Von Hand: Die Spitze geht immer in die andere Richtung. Wie viele Ringe schaffst du?' : 'Mit Roboter: Die Spitze folgt deinem Finger. Merkst du den Unterschied?');
  const neu = () => { let n; do n = Math.random() * ORTE.length | 0; while (n === letzt); letzt = n; ring(0, ort(n)); }; auf = { tick() { if (S.W.r.da >= 1 && S.W.r.spitze.distanceTo(auf.p) < .95) { treffer++; ton.ping(700 + (treffer % 6) * 90, .2, .1); satz(`${treffer} ${treffer === 1 ? 'Ring' : 'Ringe'} ${a === 'hand' ? 'von Hand' : 'mit Roboter'}. Weiter so!`); neu(); } } }; neu();
}

// ---------- Tafeln ----------
function tafel() { offen = !$('karte').hidden; C.toggle('tafelauf', offen); sperre = performance.now() + (offen ? 600 : 300); }
function karte(h) { const K = $('karte'); K.classList.remove('ende'); K.innerHTML = '<button class="zu" aria-label="Schließen">✕</button>' + h.replace('<h2>', '<h2 id="karte-titel">'); K.hidden = false; K.scrollTop = 0; tafel(); K.focus({ preventScroll: true }); }
const SCHLUSS = { frage: 'Wie operiert man ohne langen Schnitt?', antwort: 'Mit Kamera und langen Instrumenten durch ein paar kleine Löcher.', punkte: [['anteil', 'Gas hebt die Bauchdecke an und schafft Platz.'], ['kreislauf', 'Jedes Loch ist ein Drehpunkt: Die Spitze geht andersherum als die Hand.'], ['ziel', 'Erst abklemmen, dann schneiden, im Beutel hinaus.']], mehr: [['frei', 'Weiter üben'], ['mehr', 'Was geht noch so?'], ['echt', 'Was ist belegt?']] };
const zk = '<div class="reihe"><button class="gold" data-t="zurueck">Zurück</button></div>';
const MEHR = `<h2>Was geht noch durchs Schlüsselloch?</h2><ul><li><b>Blinddarm:</b> Entfernt wird nur sein Anhängsel, der Wurmfortsatz. Auch das geht meist durch kleine Löcher.</li><li><b>Knie und Schulter:</b> Statt Gas füllt man das Gelenk mit klarer Flüssigkeit.</li><li><b>Roboter:</b> Eine Chirurgin oder ein Chirurg sitzt an einem Steuerpult. Der Roboter überträgt jede Bewegung verkleinert und richtig herum. Von selbst operiert er nicht.</li><li><b>Wann doch ein großer Schnitt?</b> Wenn man durch die Löcher nicht genug sieht oder etwas stark blutet. Dann geht Sicherheit vor.</li></ul><p>Ohne Gallenblase kann man gut leben: Die Leber macht weiter Galle, sie fließt dann gleich in den Darm.</p>${zk}`;
const BELEGT = `<h2>Was ist belegt?</h2>${namen([['1980', 'Kurt Semm', 'Frauenarzt aus Kiel, entfernt als Erster einen Wurmfortsatz ganz durch kleine Löcher. Viele Chirurgen halten das damals für unverantwortlich.'], ['1985', 'Erich Mühe', 'nimmt in Böblingen am 12. September die erste Gallenblase auf diesem Weg heraus. Seine Fachgesellschaft lehnt das zuerst ab und ehrt ihn 1992 dafür.']])}<ul class="echt"><li><b>Heute</b> wird die Gallenblase in Deutschland weit über 150${NB}000-mal im Jahr entfernt, meist durchs Schlüsselloch.</li><li><b>Verkehrte Bewegung:</b> Fachleute nennen das Fulcrum-Effekt. Er macht Anfängern nachweislich zu schaffen, OP-Roboter gleichen ihn aus.</li><li><b>Nachgebaut:</b> Organe und Instrumente sind eigene, vereinfachte Modelle in ungefähr richtiger Größe. Den Bauch zeigen wir außen aufgeschnitten, damit man hineinsieht. In Wirklichkeit bleibt er zu.</li><li><b>Weggelassen:</b> Meist gibt es ein viertes Loch für einen weiteren Greifer. Vor dem Abklemmen legt man Gang und Ader erst sorgfältig frei. Die Ader ist in Wirklichkeit blasser.</li><li><b>Narkose:</b> Der Mensch schläft tief und spürt nichts.</li></ul><small>Quellen: Journal of the Society of Laparoendoscopic Surgeons und Universität Frankfurt zu Erich Mühe. Apotheken Umschau zu Kurt Semm. Annals of Laparoscopic and Endoscopic Surgery zum Ablauf und zu OP-Robotern. Patienteninformationen zu Gallensteinen.</small>${zk}`;
const ERKLAERUNG = `<h2>Hand und Spitze</h2><ul><li><b>Von Hand:</b> Dein Finger ist die Hand am Griff. Das Loch in der Bauchdecke ist der Drehpunkt, darum geht die Spitze in die Gegenrichtung.</li><li><b>Mit Roboter:</b> Ein Computer rechnet die Bewegung um. Die Spitze folgt deinem Finger.</li><li><b>Tiefe:</b> Das Instrument hält von selbst an, sobald es etwas berührt.</li></ul>${zk}`;
let amEnde = false;
function abschluss() { amEnde = true; const raus = f => { amEnde = false; $('karte').hidden = true; tafel(); f?.(); }; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, frei: () => raus(() => frei()), mehr: () => karte(MEHR), echt: () => karte(BELEGT) }); tafel(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; tafel(); $('los').focus({ preventScroll: true }); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return zu(); const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; ton.tupf(); zu(); });

// ---------- Bedienung ----------
const druck = (id, f) => { $(id).onclick = () => { if (performance.now() < sperre || offen) return; sperre = performance.now() + 350; ton.start(); f(); }; };
druck('los', () => { const f = folge; if (f) f(); });
druck('zurueck', () => { if (S.wechsel) return; lauf(null); S.leer(); const h = f => () => { const n = f; z = ''; S.blende(() => { z = ''; n(); }); }; ({ gas: () => start(true), ueben: () => { start(); gas(); }, hebel: h(ueben), heben: h(hebel), clip: h(heben), schnitt: h(clip), loesen: h(schnitt), beutel: h(loesen), ende: h(beutel) })[z]?.(); });
druck('ende', abschluss); druck('warum', () => karte(ERKLAERUNG)); druck('neu', () => { amEnde = false; start(true); });
$('wert').oninput = e => { const v = +e.target.value; ton.start(); e.target.classList.remove('ruft'); if (!rf) return; $('rwert').textContent = rf.zeig(v); rf.tu(v); };
$('wahlen').onclick = e => { const b = e.target.closest('[data-g]'); if (!b || offen || performance.now() < sperre) return; ton.start(); ton.tupf(); frei(b.dataset.g); };
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && offen && !$('karte').classList.contains('ende')) zu(); });
// Ziehen bewegt das Instrument um denselben Weg: so verdeckt der Finger die Spitze nicht. „spiegel“: Gegenrichtung
let zeiger = null; const g = $('gl');
function schiebe(dx, dy) {
  if (!st) return; const f = S.frei; if (st.art === 'heben') { auf?.hoch(S.hub - dy / (f.h * .45)); return; } if (st.art === 'ebene') { const a = S.ebene(0, 0, BZ), b = S.ebene(dx, dy, BZ); st.x = klemm(st.x + b.x - a.x, -3.2, 3.4); st.y = klemm(st.y + b.y - a.y, 7.6, 8.8); S.W.l.ziel.set(st.x, st.y, BZ + .1); return; }
  if (st.art === 'hebel') { const a = S.ebene(0, 0, 4), b = S.ebene(dx, dy, 4); st.p.x = klemm(st.p.x - (b.x - a.x) * .6, -7, 9); st.p.y = klemm(st.p.y - (b.y - a.y) * .6, -4, 7); S.W.r.ziel.copy(st.p); return; }
  const s = st.art === 'spiegel' ? -1 : 1; if (st.art === 'aus') return; st.sx = klemm(st.sx + s * dx, f.x + 8, f.x + f.w - 8); st.sy = klemm(st.sy + s * dy, f.y + 8, f.y + f.h - 4);
}
g.addEventListener('pointerdown', e => { if (offen || zeiger) return; ton.start(); zeiger = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: S.dreh.a, b: S.dreh.b, weg: 0 }; try { g.setPointerCapture(e.pointerId); } catch { } });
g.addEventListener('pointermove', e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; q.weg = max(q.weg, hypot(e.clientX - q.x, e.clientY - q.y)); schiebe(e.clientX - q.lx, e.clientY - q.ly); q.lx = e.clientX; q.ly = e.clientY; if (q.weg > 8 && ['start', 'gas', 'ende'].includes(z)) { S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = klemm(q.b + (e.clientY - q.y) * .005, -.3, .8); } });
for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { const q = zeiger; if (!q || q.id !== e.pointerId) return; zeiger = null; if (z === 'start' && n === 'pointerup' && q.weg < 8 && performance.now() > sperre) { sperre = performance.now() + 350; return gas(); } if (st?.art === 'direkt' && q.weg < 8) { st.sx = e.clientX; st.sy = e.clientY; S.dann(.7, () => { }, () => auf?.los?.()); } else if (n === 'pointerup') S.dann(.25, () => { }, () => auf?.los?.()); });

// ---------- Bild ----------
function platz() { const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? 52 : t.bottom + 2; S?.groesse(W, H, quer ? { x: 0, y: 44, w: u.left, h: H - 54 } : { x: 0, y: a, w: W, h: max(140, u.top - a - 4) }); }
function bewege(dt) { if (offen || !S) return; if (st && (st.art === 'direkt' || st.art === 'spiegel')) S.W[st.w].ziel.copy(S.strahl(st.sx, st.sy)); S.schritt(dt); if (!S.wechsel?.f) auf?.tick?.(dt); }
function schilder() {
  const o = {}; if (S.dunkel > .3) return o; const A = (n, x, y, q) => { const p = S.aufs(S.k.position.clone().set(x, y, q)); o[n] = p; };
  if (z === 'start' || z === 'gas') { A('Leber', -6, 4.5 + S.hub, 3); A('Magen', 10.5, -.8, 1); A('Bauchdecke', -16.5, -3.5, 11); if (z === 'gas') A('Gallenblase', -.3, -2.3, 3.5); }
  if (z === 'hebel') { const r = S.W.r, h = r.spitze.clone().addScaledVector(r.dir, -33), a = S.aufs(h), b = S.aufs(r.spitze), c = S.aufs(S.loch('r')); o['deine Hand'] = { x: a.x, y: a.y - 30 }; o['Spitze'] = { x: b.x, y: b.y + 24 }; o['Drehpunkt'] = { x: c.x + 62, y: c.y + 20 }; }
  if (z === 'heben' && S.hub < .1) { A('Leber', -2.6, 3.8, 2); A('Gallenblase', -.3, -2.6, 3.4); } if ((z === 'heben' && S.hub >= 1) || (z === 'clip' && !S.clips.length)) { const a = S.aufs(S.punktAuf(0, .55)), b = S.aufs(S.punktAuf(1, .5)); o['Gallengang'] = { x: a.x - 58, y: a.y + 12 }; o['Ader'] = { x: b.x + 44, y: b.y - 10 }; } if (z === 'beutel' && S.beutel.visible && S.beutel.position.y < 1) { A('Beutel', BX, -2.6, BZ); } return o;
}
function zeichne() { if (!S) return; S.male(); if (offen) return; const u = $('unten').getBoundingClientRect(), quer = u.left > 20, o = schilder(); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); beschrifte($('schilder'), o, { l: quer && innerHeight < 520 ? 52 : 6, r: quer ? u.left - 6 : innerWidth - 4, o: quer ? 70 : 62, u: (quer ? innerHeight : u.top) - 4 }); for (const e of $('schilder').children) e.hidden = !(e.textContent in o); }
let zaeh = 0;
function rahmen(t) { requestAnimationFrame(rahmen); const dt = min(.1, max(.001, (t - alt) / 1000)); alt = t; if (!S.spar && !document.hidden) { zaeh = dt > .045 ? zaeh + dt : max(0, zaeh - dt); if (zaeh > 2.5) { S.spar = true; S.px_ = 0; } } bewege(dt); zeichne(); }      // langsames Gerät: weniger Bildpunkte
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); } catch (e) { console.error(e); $('ohne3d').hidden = false; }
if (S) { start(); platz(); S.schau('start', true); document.fonts?.ready.then(platz); requestAnimationFrame(rahmen); $('los').disabled = false; }
