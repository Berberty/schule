// Ablauf: zeichnen (das Netz rät), ein Beispiel, tausende Beispiele, selbst prüfen, überlisten, hineinsehen, Sätze schreiben, Größenvergleich. Nichts schaltet von selbst weiter, nichts wird gespeichert oder verschickt.
import * as K from './netz.js';
import { Ton } from './ton.js';
import { Szene, M } from './szene.js';
import { beschrifte, auftritt, wer, namen } from './buehne.js';
import { oeffne, weit, heim } from './schluss.js';
const $ = i => document.getElementById(i), { min, max, abs, exp, log, log10, hypot, floor, round } = Math, NB = '\u00a0', ton = new Ton(), E = K.N * K.N, LERNEN = 3000, DAUER = 12;
const z = K.wuerfel(floor(Math.random() * 2 ** 31)), dez = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f'), pro = p => p > .995 ? `99,9${NB}%` : `${round(p * 100)}${NB}%`;
let S, stufe = 0, uhr = 0, plan = [], lauf = 0;                                 // lauf: macht verspätete Schritte ungültig, wenn man inzwischen woanders ist
let netz, vorher, netzFertig = null, sprache = null, lesen = 0; const probe = Array.from({ length: 300 }, (_, i) => K.beispiel(z, i % 3));
const Z = { striche: [], x: null, k: 0, kSoll: 0, malt: false, letzt: -9, da: false, blitz: 0, fertigMalen: null, puls: -1, pulsVon: 0, rueck: 0, fall: null, teil: 0, gelernt: 0, kurve: [], quote: 0, knoten: -1, getippt: false, satz: [], wahl: null, neu: 0, ende: false };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, schmutz = true;
// stufe: 0 raten, 1 ein Knoten rechnet, 2 ein Beispiel, 3 Fehlergebirge, 4 viele, 5 selbst prüfen, 6 überlisten, 7 hineinsehen, 8 Sprache, 9 Landkarte der Wörter, 10 Sand, 11 offene Frage
const kopie = n => Object.assign(Object.create(K.Netz.prototype), n, { v: n.v.slice(), bv: n.bv.slice(), w: n.w.slice(), bw: n.bw.slice(), h: n.h.slice(), p: n.p.slice() });
const frisch = () => { netz = new K.Netz(E, M, 3, z); vorher = kopie(netz); netzFertig = null; Z.kurve = []; Z.gelernt = 0; bergNeu(); };
const spaeter = (t, f) => { const l = lauf; plan.push([uhr + t, () => l === lauf && f()]); plan.sort((a, b) => a[0] - b[0]); };

// ---------- Text und Knöpfe ----------
let satzJetzt = '';
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const sieger = () => K.groesstes(netz.p);
function text() {
  const s = K.FORMEN[sieger()], p = pro(netz.p[sieger()]);
  if (stufe === 0) return Z.da ? `Es rät nur. Jede Linie ist eine Stellschraube, ein Gewicht. Alle ${dez(netz.zahl)} stehen noch zufällig.` : 'Ein künstliches neuronales Netz. Zeichne unten ins Feld einen Kreis!';
  if (stufe === 1) return Z.teil ? `${netz.h[Z.knoten] > 0 ? 'Blau überwiegt: Der Knoten springt an' : 'Orange überwiegt: Der Knoten hält dagegen'}. Mehr kann er nicht. Tippe andere an!` : 'So rechnet ein Knoten: jedes helle Feld mal sein Gewicht, alles zusammengezählt.';
  if (stufe === 3) return ['Woher weiß es, wohin drehen? Jeder Ort hier ist eine Einstellung der Gewichte, die Höhe ist der Fehler.', 'Immer dorthin, wo es am steilsten bergab geht …', 'Unten angekommen: kaum noch Fehler. Tippe ins Gebirge und starte woanders!', 'Immer dorthin, wo es am steilsten bergab geht …', `Echt berechnet, aber nur 2 von ${dez(netz.zahl)} Richtungen. Das Netz sucht sein Tal in allen zugleich.`][Z.teil];
  if (stufe === 9) { if (Z.wahlW >= 0) return `Am nächsten bei „${K.KARTE[Z.wahlW]}“: ${Z.nach.map(i => K.KARTE[i]).join(', ')}.`; return Z.teil ? 'Was ähnlich gebraucht wird, rückt zusammen. Niemand hat gesagt, was ein Tier ist. Tippe ein Wort an!' : 'Für das Netz ist jedes Wort nur eine Liste aus 64 Zahlen. Beim Lesen ordnen sie sich.'; }
  if (stufe === 2) { const f = K.FORMEN[Z.fall.ziel]; return [`Ein Beispiel: ${f}. Das Netz antwortet ${K.FORMEN[Z.fall.sagt]}. Falsch!`, 'Der Fehler läuft zurück und verstellt jedes Gewicht ein winziges Stück …', `${f}: vorher ${Z.fall.alt}, jetzt ${Z.fall.neu}. Die Änderung der Linien ist stark vergrößert gezeigt.`][Z.teil]; }
  if (stufe === 4) return Z.gelernt < LERNEN ? 'Beispiel, Antwort, Korrektur. Niemand schreibt dem Netz eine Regel hinein.' : `Gelernt! Geprüft an ${probe.length} Zeichnungen, die es nie geübt hat.`;
  if (stufe === 5) return Z.da ? `Es erkennt: ${s}, zu ${p}. Zeichne ruhig noch mehr!` : 'Prüf es selbst! Zeichne Kreis, Dreieck oder Quadrat.';
  if (stufe === 6) return Z.da ? `Es sagt ${s}, zu ${p}. „Weiß ich nicht“ hat es nie gelernt.` : 'Jetzt etwas Fremdes: Zeichne einen Stern oder ein Herz!';
  if (stufe === 7) return Z.getippt ? 'Dieses Muster hat kein Mensch vorgegeben. Leicht zu deuten ist es nicht.' : 'Worauf achtet ein Knoten? Blau regt ihn an, Orange hemmt ihn. Tippe andere an!';
  if (stufe === 8) { if (!vorSprache) return `Der gleiche Bauplan liest ${K.SATZZAHL} kurze Sätze, immer wieder. Grün ist das richtige nächste Wort.`; if (Z.ende) return K.kennt(Z.satz) ? 'Wort für Wort zum Satz. So schreiben auch die großen, nur mit Wortstücken.' : 'Diesen Satz hat es nie gelesen. Ob er stimmt, weiß das Netz nicht.'; return Z.neu ? 'Und wieder: Welches Wort kommt als Nächstes? Du darfst auch selbst eines antippen.' : `Der gleiche Bauplan hat ${K.SATZZAHL} kurze Sätze gelesen. Jetzt sagt er das nächste Wort voraus.`; }
  if (stufe === 10) return Z.teil ? `Eine der größten KIs von heute: 2,8${NB}Billionen Gewichte. Ein Würfel aus Sand, hoch wie ein Haus.` : `Ein Sandkorn für jedes Gewicht. Unser Sprachnetz: ${dez(sprache.zahl)} Körner, eine Prise.`;
  return 'Bauplan und Lernregel kennt man genau. Warum so ein Riese gerade diese Antwort gibt, versteht man erst in Bruchstücken.';
}
// Wer die Idee hatte, die der Schritt zeigt: eine kleine Zeile unter dem Satz. Alle zusammen stehen in ERFINDER
const WER = { 0: 'Netz, das aus Beispielen lernt: Frank Rosenblatt, 1957', 1: 'Künstliche Nervenzelle: Warren McCulloch und Walter Pitts, 1943', 2: 'Fehler zurücklaufen lassen: Seppo Linnainmaa, 1970', 3: 'Bergab zum kleinsten Fehler: Augustin-Louis Cauchy, 1847', 4: 'So lernen viele Schichten: Rumelhart, Hinton und Williams, 1986', 8: 'Netz sagt das nächste Wort voraus: Yoshua Bengio u. a., 2003', 9: 'Wörter als Zahlenlisten: Yoshua Bengio u. a., 2003', 10: 'Bauplan der großen Sprach-KIs: Ashish Vaswani u. a., 2017' };
function zeige() {
  const e = $('eins'), n = $('noch'); let t = '', nt = '';
  if (stufe === 0) t = Z.da ? 'In einen Knoten sehen' : 'Kreis vorzeichnen'; if (stufe === 1 && Z.teil) t = 'Ein Beispiel zeigen'; if (stufe === 3) t = ['Bergab', '', 'Tausende Beispiele', '', 'Tausende Beispiele'][Z.teil]; if (stufe === 9 && Z.teil) { t = 'Und die großen?'; nt = 'Noch mal'; }
  if (stufe === 2) { t = ['Korrigieren', '', 'Woher weiß es das?'][Z.teil]; if (Z.teil === 2) nt = 'Noch eins'; }
  if (stufe === 4 && Z.gelernt >= LERNEN) t = 'Selbst prüfen';
  if (stufe === 5) t = Z.da ? 'Jetzt überlisten' : 'Dreieck vorzeichnen'; if (stufe === 6) { t = Z.da ? 'Ins Netz hineinsehen' : 'Stern vorzeichnen'; if (Z.da) nt = 'Herz'; }
  if (stufe === 7) t = 'Weiter zur Sprach-KI'; if (stufe === 8 && vorSprache) { t = Z.ende ? 'Was weiß es über Wörter?' : 'Nächstes Wort'; if (Z.ende) nt = 'Neuer Satz'; }
  if (stufe === 10) t = Z.teil ? 'Versteht man das noch?' : 'Und die großen?'; if (stufe === 11) t = 'Zum Schluss';
  e.textContent = t || '…'; e.style.visibility = t ? '' : 'hidden'; n.textContent = nt; n.hidden = !nt; e.hidden = !t && stufe === 4;
  document.body.classList.toggle('idle', stufe === 0 && !Z.da); $('zurueck').hidden = stufe === 0 && !Z.da; $('kurve').hidden = stufe !== 4; $('summe').hidden = stufe !== 1; $('fehler').hidden = stufe !== 3; satz(text()); wer(WER[stufe]); weit($('unten'), stufe / 11); platz(); schmutz = true;
}
function platz() {
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !Z.da && !quer && ti.height ? ti.bottom + 2 : flach ? 8 : 60; let r = quer ? u.left : w, b = quer ? h - 8 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) };
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); schmutz = true; });

// ---------- Netz zeigen ----------
let fEin = new Float32Array(E * M), fAus = new Float32Array(3 * M);
const mal = (a, k) => a.map(q => max(-1, min(1, q * k)));
function gewichte() { if (stufe === 8) return; if (Z.delta) { const d = Z.delta, q = d.k; S.bEin.setze(d.v.map((a, i) => max(-1, min(1, a + d.dv[i] * q))), fEin); S.bAus.setze(d.w.map((a, i) => max(-1, min(1, a + d.dw[i] * q))), fAus); return; } S.bEin.setze(mal(netz.v, 1.7), fEin); S.bAus.setze(mal(netz.w, .55), fAus); }
function antwort(x, signal = true) {                                            // Bild durchs Netz schicken und alles danach ausrichten
  netz.rechne(x); S.kn.forEach((k, j) => { k.wert = netz.h[j]; }); S.aus.forEach((a, i) => { a.soll = netz.p[i]; a.gut = 0; });
  for (let j = 0; j < M; j++) { for (let i = 0; i < E; i++) fEin[j * E + i] = x[i]; for (let k = 0; k < 3; k++) fAus[k * M + j] = abs(netz.h[j]); } gewichte(); if (signal) { Z.puls = 0; Z.rueck = 0; }
}
function leer() { Z.delta = null; Z.striche = []; Z.x = null; Z.k = Z.kSoll = 0; Z.da = false; Z.malt = false; Z.fertigMalen = null; Z.puls = -1; fEin.fill(0); fAus.fill(0); if (S) { for (const k of S.kn) k.wert = 0; S.aus.forEach(a => { a.soll = 0; a.gut = 0; }); gewichte(); } schmutz = true; }
function auffeld(p, skala = .36) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const q of p) { a = min(a, q[0]); b = max(b, q[0]); c = min(c, q[1]); d = max(d, q[1]); } const m = 2 * skala / max(b - a, d - c); return p.map(q => [(q[0] - (a + b) / 2) * m + .5, (q[1] - (c + d) / 2) * m + .5]); }
function vorzeichnen(name) { leer(); Z.fertigMalen = { p: auffeld(K.VORLAGE[name]()), t: 0 }; Z.striche = [[Z.fertigMalen.p[0]]]; }
const malbar = () => (stufe === 0 || stufe === 5 || stufe === 6) && $('karte').hidden;
function strichDa() { Z.x = K.raster(Z.striche); antwort(Z.x, false); }
function abgesetzt() { Z.letzt = uhr; Z.wartet = true; }
function zeichnungFertig() { Z.wartet = false; if (Z.striche.reduce((s, q) => s + q.length, 0) < 6) { if (!Z.da) leer(); return; } Z.kSoll = 1; antwort(Z.x); ton.ping(330, .5, .07, 'sine', 1.8); const erst = !Z.da; Z.da = true; zeige(); if (erst) auftritt($('eins')); }

// ---------- Schritte ----------
function beispielFall() { let b, i = 0; do b = K.beispiel(z); while (K.groesstes(netz.rechne(b.x)) === b.ziel && i++ < 400); Z.fall = { ...b, sagt: sieger(), alt: pro(netz.p[b.ziel]) }; Z.teil = 0; leer(); Z.striche = [auffeld(b.s)]; Z.x = b.x; Z.k = 0; Z.kSoll = 1; antwort(b.x); S.aus[Z.fall.sagt].gut = -1; S.aus[b.ziel].gut = 1; Z.da = true; }
function korrigiere() {
  Z.teil = 1; zeige(); const alt = kopie(netz); netz.lerne(Z.x, Z.fall.ziel, .008); let g = 0; for (let i = 0; i < fEin.length; i++) g = max(g, fEin[i] = abs(netz.v[i] - alt.v[i])); for (let i = 0; i < fEin.length; i++) fEin[i] /= g || 1; g = 0; for (let i = 0; i < fAus.length; i++) g = max(g, fAus[i] = abs(netz.w[i] - alt.w[i])); for (let i = 0; i < fAus.length; i++) fAus[i] /= g || 1; gewichte(); { const D = (n, a) => { let g = 0; for (let i = 0; i < n.length; i++) g = max(g, abs(n[i] - a[i])); return n.map((q, i) => (q - a[i]) / (g || 1)); }; Z.delta = { v: mal(alt.v, 1.7), w: mal(alt.w, .55), dv: D(netz.v, alt.v), dw: D(netz.w, alt.w), k: 0 }; } Z.rueck = 1; Z.puls = 0; ton.ping(620, 1.6, .07, 'sine', .4);
  spaeter(2.8, () => { antwort(Z.x); S.aus[Z.fall.ziel].gut = 1; Z.fall.neu = pro(netz.p[Z.fall.ziel]); if (Z.fall.neu === Z.fall.alt) { const f = q => (q * 100).toFixed(1).replace('.', ',') + NB + '%'; Z.fall.alt = f(alt.rechne(Z.x)[Z.fall.ziel]); Z.fall.neu = f(netz.p[Z.fall.ziel]); } Z.teil = 2; zeige(); auftritt($('eins')); });
}
function geh(n) {
  lauf++; plan = []; Z.sperre = false; const alt = stufe; stufe = n; S.fokus = -1; const welt = n === 3 ? 'berg' : n === 9 ? 'karte' : n >= 10 ? 'sand' : 'netz'; if (n === 1 && Z.x && alt === 0) Z.eigen = Z.x; if (welt !== Z.welt) { S.zeigeWelt(Z.welt = welt); S.fahrt = null; S.dreh.a = S.dreh.b = 0; } if (alt === 8 || n === 8) S.sprache(n === 8); S.nurKnoten(n === 1);
  if (n <= 3) { if (alt > 2 || n === 0) netz = kopie(vorher); } else if (n < 8 && netzFertig) netz = kopie(netzFertig);
  leer(); Z.teil = 0;
  if (n === 0) S.fahr('netz', 1); if (n === 1) { S.fahr('knoten', 1.4); Z.x = Z.eigen || K.raster([K.VORLAGE.Kreis()]); Z.k = Z.kSoll = 1; Z.bild = Z.x; netz.rechne(Z.x); rechnen(netz.h.reduce((b, q, i, h) => abs(q) > abs(h[b]) ? i : b, 0)); }
  if (n === 2) { S.fahr('netz', 1); beispielFall(); }
  if (n === 3) { while (!bergFertig) bergRechnen(400); if (S.bergFeld !== G.feld) S.bauBerg(G.feld, G.n); S.fahr('berg', 0); kugelAuf(G.start, G.start); }
  if (n === 4) { S.fahr('schraeg', alt === 3 ? 0 : 1.6); if (netzFertig) { Z.gelernt = LERNEN; } else { Z.gelernt = 0; Z.t = 0; Z.kurve = [[1, Z.quote = K.quote(netz, probe)]]; } }
  if (n === 5 || n === 6) S.fahr('feld', 1); if (n === 7) { S.fahr('schraeg', 1.2); Z.getippt = false; let b = 0, g = 0; for (let j = 0; j < M; j++) { let s = 0; for (let k = 0; k < 3; k++) s += abs(netz.w[k * M + j]); if (s > g) { g = s; b = j; } } knoten(b); }
  if (n === 8) { S.fahr('netz', alt === 9 ? 0 : 1); if (!sprache) { sprache = K.sprachnetz(z); lesen = 0; vorSprache = false; Z.lt = 0; W.schritte = [K.KARTE.map(w => K.zahlen(sprache, w))]; } S.aus.forEach(a => { a.soll = 0; }); Z.satz = []; Z.ende = false; if (vorSprache) neuerSatz(); }
  if (n === 9) { S.fahr('karte', 0); karteAuf(alt === 10); }
  if (n === 10) { S.koernerZahl(sprache.zahl); S.fahr(alt === 11 ? 'haus' : 'prise', alt === 11 ? 1.5 : 0); if (alt === 11) Z.teil = 1; } if (n === 11) S.fahr('haus2', 5);
  ton.ping(n > alt ? 260 : 420, .5, .06, 'sine', n > alt ? 1.7 : .6); zeige();
}
// ---------- Ein Knoten rechnet: Helligkeit mal Gewicht, Feld für Feld zusammengezählt ----------
function rechnen(j) { netz.rechne(Z.bild); S.fokus = Z.knoten = j; Z.rz = 0; Z.teil = 0; Z.felder = []; for (let i = 0; i < E; i++) if (Z.bild[i] > .02) Z.felder.push(i); Z.pro = Z.felder.map(i => Z.bild[i] * netz.v[j * E + i]); let m = 0; for (const q of Z.pro) m = max(m, abs(q)); Z.gr = m; Z.maske = new Uint8Array(E); Z.x = Float32Array.from(Z.bild); Z.fertigN = 0; Z.plus = Z.minus = 0; S.kn.forEach(k => { k.wert = 0; }); fEin.fill(0); fAus.fill(0); gewichte(); summe(); schmutz = true; }
function rechneWeiter(dt) {
  Z.rz = min(1, Z.rz + dt / 5); const n = floor(Z.rz * Z.felder.length + 1e-6); if (n === Z.fertigN) return; for (; Z.fertigN < n; Z.fertigN++) { const i = Z.felder[Z.fertigN], q = Z.pro[Z.fertigN]; Z.maske[i] = 1; Z.x[i] = (q < 0 ? -1 : 1) * (.18 + .82 * abs(q) / Z.gr); fEin[Z.knoten * E + i] = 1; if (q > 0) Z.plus += q; else Z.minus -= q; } if (n % 4 === 0) ton.ping(320 + 300 * Z.rz, .06, .035, 'triangle', 1.05);
  gewichte(); summe(); S.kn[Z.knoten].wert = Z.plus - Z.minus; schmutz = true; if (Z.rz >= 1) { Z.teil = 1; S.kn[Z.knoten].wert = netz.h[Z.knoten]; for (let k = 0; k < 3; k++) fAus[k * M + Z.knoten] = 1; gewichte(); ton.gut(); zeige(); auftritt($('eins')); }
}
const zahl = (q, n = 2) => (q < 0 ? '−' : '') + abs(q).toFixed(n).replace('.', ',');
function summe() { const g = max(.05, Z.plus, Z.minus) * 2.05, b = $('summe'); b.querySelector('.p').style.width = Z.plus / g * 100 + '%'; b.querySelector('.m').style.width = Z.minus / g * 100 + '%'; b.querySelector('.sp').textContent = '+' + zahl(Z.plus); b.querySelector('.sm').textContent = '−' + zahl(Z.minus); b.querySelector('output').textContent = zahl(Z.plus - Z.minus + netz.bv[Z.knoten]); }
// ---------- Fehlergebirge: von den zufälligen Gewichten aus zwei Richtungen zu zwei gleich guten Lösungen. Fehler wirklich ausgerechnet, nebenbei in kleinen Portionen ----------
let G = null, bergFertig = false; const W = { schritte: [] };
const flach = n => { const r = new Float32Array(n.zahl); let i = 0; for (const a of [n.v, n.bv, n.w, n.bw]) { r.set(a, i); i += a.length; } return r; }, lade = (n, f) => { let i = 0; for (const a of [n.v, n.bv, n.w, n.bw]) { a.set(f.subarray(i, i + a.length)); i += a.length; } };
function bergNeu() { bergFertig = false; G = { n: 41, von: -.85, bis: 1.15, i: 0, lern: 0, feld: null, netz: kopie(vorher), z: K.wuerfel(floor(z() * 1e9)), a: flach(vorher), tausch: kopie(vorher), roh: new Float32Array(41 * 41), probe: probe.slice(0, 45) }; G.start = -G.von / (G.bis - G.von); }
function bergRechnen(portion) {
  if (bergFertig) return; const g = G; if (g.lern < 700) { for (let i = 0; i < portion && g.lern < 700; i++, g.lern++) { const b = K.beispiel(g.z); g.netz.lerne(b.x, b.ziel, K.RATE); } if (g.lern >= 700) { g.b = flach(g.netz); const t = g.tausch, q = g.netz, P = j => (j + 5) % M; for (let j = 0; j < M; j++) { t.v.set(q.v.subarray(j * E, j * E + E), P(j) * E); t.bv[P(j)] = q.bv[j]; for (let k = 0; k < 3; k++) t.w[k * M + P(j)] = q.w[k * M + j]; } t.bw.set(q.bw); g.c = flach(t); g.f = new Float32Array(g.a.length); } return; }
  for (let s = 0; s < portion && g.i < g.n * g.n; s++, g.i++) { const A = g.von + (g.bis - g.von) * (g.i % g.n) / (g.n - 1), B = g.von + (g.bis - g.von) * floor(g.i / g.n) / (g.n - 1); for (let i = 0; i < g.f.length; i++) g.f[i] = g.a[i] + A * (g.b[i] - g.a[i]) + B * (g.c[i] - g.a[i]); lade(g.netz, g.f); let l = 0; for (const e of g.probe) l -= log(g.netz.rechne(e.x)[e.ziel] + 1e-9); g.roh[g.i] = l / g.probe.length; } if (g.i >= g.n * g.n) { g.feld = g.roh; bergFertig = true; }
}
function kugelAuf(u, v) { Z.kugel = [u, v]; Z.ziel = null; Z.spur = [[u, v]]; Z.rollt = false; Z.hop = 0; S.setzeKugel(u, v, 0, Z.spur); fehlerZeigen(); }
function fehlerZeigen() { $('fw').textContent = zahl(S.fehlerBei(...Z.kugel)); }
function rolle(dt) {                                                            // Schritt für Schritt dorthin, wo es am steilsten bergab geht
  if (!Z.ziel) { const [u, v] = Z.kugel, d = .02, f = (a, b) => S.fehlerBei(a, b), gu = (f(u + d, v) - f(u - d, v)) / (min(1, u + d) - max(0, u - d)), gv = (f(u, v + d) - f(u, v - d)) / (min(1, v + d) - max(0, v - d)), l = hypot(gu, gv), jetzt = f(u, v); let s = min(.045, l * .02), nu, nv, q = 0; do { nu = max(.01, min(.99, u - gu / (l || 1) * s)); nv = max(.01, min(.99, v - gv / (l || 1) * s)); s /= 2; } while (f(nu, nv) >= jetzt && q++ < 5); if (l < .16 || q > 5 || Z.spur.length > 70) { Z.rollt = false; Z.teil = Z.teil === 1 ? 2 : 4; ton.gut(); zeige(); return auftritt($('eins')); } Z.von = [u, v]; Z.ziel = [nu, nv]; Z.hop = 0; ton.ping(240 + 260 * min(1, jetzt), .08, .05, 'triangle', .9); }
  Z.hop = min(1, Z.hop + dt / .17); const k = Z.hop; Z.kugel = [0, 1].map(i => Z.von[i] + (Z.ziel[i] - Z.von[i]) * k); S.setzeKugel(...Z.kugel, .1 * 4 * k * (1 - k), Z.spur); fehlerZeigen(); if (k >= 1) { Z.spur.push(Z.ziel); Z.ziel = null; }
}
// ---------- Landkarte der Wörter: dieselben Zahlen vor, während und nach dem Lesen ----------
function karteAuf(fertig) { const X = W.schritte.at(-1); if (W.von !== X) { W.von = X; W.r = K.richtungen(X); const P = W.schritte.map(q => q.map(W.r.lege)); let g = 0; for (const p of P.at(-1)) g = max(g, ...p.map(abs)); W.P = P.map(q => q.map(p => p.map(t => t / g * 3.5))); } Z.kt = fertig ? 1 : 0; Z.teil = fertig ? 1 : 0; Z.wahlW = -1; Z.nach = []; karteStellen(); }
const FARBE = ['#6fc3ff', '#ff9458', '#bb9dff', '#8fe6d2'], WF = K.GRUPPEN.flatMap((g, i) => g.map(() => FARBE[i]));
function karteStellen() { const n = W.P.length - 1, t = Z.kt * n, i = min(n - 1, floor(t)), k = t - i; W.jetzt = W.P[i].map((p, w) => p.map((q, a) => q * (1 - k) + W.P[i + 1][w][a] * k)); S.setzeKarte(W.jetzt, WF, Z.wahlW, Z.nach); }
function wortWahl(i) { const X = W.schritte.at(-1); Z.wahlW = i; Z.nach = X.map((x, j) => [j === i ? -9 : K.aehnlich(X[i], x), j]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(q => q[1]); ton.ping(420, .2, .08, 'triangle', 1.3); karteStellen(); zeige(); }
let vorSprache = false;
function knoten(j) { S.fokus = Z.knoten = j; const g = netz.v.subarray(j * E, j * E + E); let m = 0; for (const q of g) m = max(m, abs(q)); Z.x = g.map(q => q / m); Z.k = Z.kSoll = 1; S.kn.forEach((k, i) => { k.wert = i === j ? 1 : .3; }); schmutz = true; }
function neuerSatz() { let a; do a = K.ANFAENGE[floor(z() * K.ANFAENGE.length)]; while (Z.anfang === a); Z.anfang = a; Z.satz = [...a]; Z.neu = 0; Z.ende = false; vorhersage(); }
function vorhersage(richtig) {                                                         // die drei wahrscheinlichsten nächsten Wörter
  const n = sprache, p = n.rechne(K.kontext(Z.satz)), V = K.WOERTER.length, l = [...p.keys()].sort((a, b) => p[b] - p[a]).slice(0, 3); if (richtig) { const r = K.WOERTER.indexOf(richtig); if (!l.includes(r)) l[2] = r; } Z.wahl = [l[1], l[0], l[2]]; S.kn.forEach((k, j) => { k.wert = n.h[j]; });
  const s = Z.satz.slice(-3).reverse(), ge = new Float32Array(3 * M), fl = new Float32Array(3 * M), ga = new Float32Array(3 * M), fa = new Float32Array(3 * M);
  for (let j = 0; j < M; j++) for (let i = 0; i < 3; i++) { if (s[i]) { ge[j * 3 + i] = max(-1, min(1, n.v[j * n.ein + i * V + K.WOERTER.indexOf(s[i])] * .8)); fl[j * 3 + i] = 1; } ga[i * M + j] = max(-1, min(1, n.w[Z.wahl[i] * M + j] * .4)); fa[i * M + j] = abs(n.h[j]); }
  S.bWort.setze(ge, fl); S.bAus.setze(ga, fa); Z.wahl.forEach((w, i) => { S.wortAntwort(i, Z.ende ? '' : K.WOERTER[w]); S.aus[i].soll = Z.ende ? 0 : p[w]; S.aus[i].gut = K.WOERTER[w] === richtig ? 1 : 0; }); Z.puls = 0; Z.rueck = 0; schmutz = true;
}
function wort(i) {                                                              // i: angetippte Antwort, sonst würfelt das Netz nach seinen Wahrscheinlichkeiten
  if (!sprache || !vorSprache || Z.ende || Z.sperre) return; const p = sprache.p; let w = Z.wahl[i]; if (i === undefined) { let r = z(), j = 0; while (j < p.length - 1 && (r -= p[j]) > 0) j++; w = j; if (!Z.wahl.includes(w)) { S.wortAntwort(2, K.WOERTER[Z.wahl[2] = w]); S.aus[2].soll = p[w]; } } if (p[w] < 5e-5) return;
  S.aus[Z.wahl.indexOf(w)].gut = 1; ton.ping(480 + Z.neu * 30, .22, .09, 'triangle', 1.2); Z.sperre = true; spaeter(.55, () => { Z.sperre = false; Z.satz.push(K.WOERTER[w]); Z.neu++; if (K.WOERTER[w] === '.' || Z.satz.length > 13) { if (Z.satz.at(-1) !== '.') Z.satz.push('.'); Z.ende = true; ton.gut(); } vorhersage(); if (Z.ende) S.kn.forEach(k => { k.wert = 0; }); zeige(); if (Z.ende) auftritt($('eins')); });
}
function los() {
  ton.start(); if (stufe === 0) return Z.da ? geh(1) : Z.fertigMalen || vorzeichnen('Kreis'); if (stufe === 1) return Z.teil && geh(2); if (stufe === 3) { if (Z.teil === 0) { Z.teil = 1; Z.rollt = true; zeige(); } else if (!Z.rollt) geh(4); return; } if (stufe === 9) return Z.teil && geh(10); if (stufe === 2) return Z.teil === 0 ? korrigiere() : Z.teil === 2 && geh(3); if (stufe === 4) return Z.gelernt >= LERNEN && geh(5);
  if (stufe === 5) return Z.da ? geh(6) : Z.fertigMalen || vorzeichnen('Dreieck'); if (stufe === 6) return Z.da ? geh(7) : Z.fertigMalen || vorzeichnen('Stern'); if (stufe === 7) return geh(8); if (stufe === 8) return Z.ende ? geh(9) : wort();
  if (stufe === 10) { if (Z.teil) return geh(11); Z.teil = 1; S.fahr('haus', 5.5); ton.ping(400, 4, .06, 'sine', .25); return zeige(); } abschluss();
}
function nochmal() { ton.start(); if (stufe === 2) { beispielFall(); zeige(); } if (stufe === 6) vorzeichnen('Herz'); if (stufe === 8) { Z.sperre = false; neuerSatz(); zeige(); } if (stufe === 9) { karteAuf(false); zeige(); } }
function zurueck() { ton.start(); Z.sperre = false; if (!$('karte').hidden) return $('karte').classList.contains('ende') ? raus() : zu(); if (stufe === 0) { leer(); return zeige(); } if (stufe === 10 && Z.teil) { Z.teil = 0; S.fahr('prise', 2.5); return zeige(); } geh(stufe - 1); }

// ---------- Tafel ----------
// Abschluss: Frage vom Anfang, Antwort, fertig. Alles Weitere ist freiwillig und führt hierher zurück
const SCHLUSS = { frage: 'Wie lernt eine Maschine, einen Kreis zu erkennen?', antwort: 'Aus Beispielen und ihren eigenen Fehlern.', punkte: [['kreislauf', 'Sie rät, sieht den Fehler und verstellt sich ein wenig. Tausende Male.'], ['brechen', 'Was sie nie geübt hat, erkennt sie falsch. So war es beim Stern.'], ['teilen', 'Sprach-KIs lernen genauso. Sie sagen das nächste Wort voraus.']], mehr: [['echt', 'Was ist belegt?'], ['erf', 'Wer hat es erfunden?'], ['neu', 'Von vorn']] };
let amEnde = false; const raus = f => { amEnde = false; zu(); f?.(); };
function abschluss() { amEnde = true; oeffne($('karte'), SCHLUSS, { zurueck: () => raus(), fertig: heim, echt: belegt, erf: erfinder, neu: () => raus(() => { frisch(); geh(0); }) }); platz(); }
function zu() { if (amEnde) return abschluss(); $('karte').hidden = true; document.body.classList.remove('tafelauf'); zeige(); $('noch').focus({ preventScroll: true }); }
const ERFINDER = [
  ['1847', 'Augustin-Louis Cauchy', 'beschreibt das Rechenverfahren, das immer am steilsten bergab geht.'],
  ['1943', 'Warren McCulloch und Walter Pitts', 'beschreiben die erste künstliche Nervenzelle.'],
  ['1957', 'Frank Rosenblatt', 'entwirft ein Netz, das aus Beispielen lernt.'],
  ['1970', 'Seppo Linnainmaa', 'findet den Rechenweg, der einen Fehler rückwärts verfolgt. Paul Werbos denkt 1974 an Netze.'],
  ['1986', 'David Rumelhart, Geoffrey Hinton und Ronald Williams', 'machen dieses Lernen für Netze mit mehreren Schichten bekannt.'],
  ['2003', 'Yoshua Bengio und Mitarbeiter', 'lassen ein Netz das nächste Wort voraussagen. Jedes Wort wird dabei zu einer Zahlenliste.'],
  ['2017', 'Ashish Vaswani und sieben Mitarbeiter', 'stellen den Transformer vor. Nach diesem Bauplan arbeiten die großen Sprach-KIs, unser kleines Netz ist einfacher.'],
];
function belegt() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was ist belegt?</h2><ul><li>Beide Netze rechnen wirklich, hier auf deinem Gerät. Nichts wird gespeichert oder verschickt. Alle Übungsbilder und Sätze sind selbst erzeugt.</li><li>Gelernt wird mit dem Verfahren, das auch große Netze nutzen: Der Fehler wird rückwärts durchs Netz verteilt (Backpropagation, bekannt gemacht 1986 von Rumelhart, Hinton und Williams).</li><li>Das Fehlergebirge ist mit 45 Zeichnungen wirklich ausgerechnet. Es zeigt nur zwei Richtungen: von den Zufallsgewichten zu zwei gleich guten Lösungen. Das Netz selbst verstellt alle Gewichte zugleich.</li><li>Die Landkarte zeigt 24 der 54 Wörter. Aus je 64 Zahlen sind die drei Richtungen gewählt, in denen sich die Wörter am stärksten unterscheiden. Nur die Farben sind von uns, die Lage kommt vom Netz.</li><li>Die Prozente sind Rechenwerte des Netzes, keine verlässliche Sicherheit. Das zeigt der Stern.</li><li>2,8${NB}Billionen Gewichte: Kimi${NB}K3, Juli 2026, frei zugänglich, 2${NB}779${NB}931${NB}837${NB}184 laut Dateiverzeichnis. Bei vielen anderen großen KIs ist die Zahl geheim.</li><li>Würfel: Jedes Korn bekommt einen halben Millimeter Platz in jede Richtung. Das ergibt rund 350${NB}Kubikmeter, also 7${NB}Meter Kante.</li><li>Vereinfacht: Große Sprach-KIs haben viel mehr Schichten, beachten sehr lange Texte auf einmal (Bauart Transformer, 2017) und werden nach dem Lesen noch mit Rückmeldungen weiter trainiert.</li><li>Offene Frage: 29 Fachleute beschrieben 2025, was beim Verstehen solcher Netze noch fehlt (Sharkey und andere, „Open Problems in Mechanistic Interpretability“). Einzelne Rechenwege kann man inzwischen verfolgen, das Ganze nicht.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  tafelAuf();
}
function erfinder() { $('karte').innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Wer hat es erfunden?</h2>${namen(ERFINDER)}<div class="reihe"><button class="gold">Schließen</button></div>`; tafelAuf(); }
function tafelAuf() { const k = $('karte'); k.classList.remove('ende'); k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz(); }
let letzterTipp = 0; addEventListener('click', e => { if (!e.detail || !e.target.closest?.('#eins,#noch')) return; const j = performance.now(), wortweise = stufe === 8 && !Z.ende; if (j - letzterTipp < 380 && !wortweise) { e.stopPropagation(); e.preventDefault(); } letzterTipp = j; }, true);      // zweiter Tipp eines Doppeltipps

// ---------- Kurve ----------
function kurve() {
  const c = $('kurve').querySelector('canvas'), w = c.clientWidth, h = c.clientHeight, d = 2; if (!w) return; if (c.width !== w * d || c.height !== h * d) { c.width = w * d; c.height = h * d; } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const X = n => 10 + log10(max(1, n)) / log10(LERNEN) * (w - 22), Y = q => h - 20 - q * (h - 28);
  g.strokeStyle = '#2a3f80'; g.lineWidth = 1; g.font = '500 12px Barlow,sans-serif'; g.fillStyle = '#c9d5f7'; g.textAlign = 'center'; for (const n of [1, 10, 100, 1000]) { g.beginPath(); g.moveTo(X(n), 6); g.lineTo(X(n), h - 18); g.stroke(); g.textAlign = n === 1 ? 'left' : 'center'; g.fillText(n === 1000 ? '1\u202f000' : n === 1 && w > 200 ? '1 Beispiel' : n, n === 1 ? 4 : X(n), h - 5); }
  g.beginPath(); Z.kurve.forEach(([n, q], i) => g[i ? 'lineTo' : 'moveTo'](X(n), Y(q))); g.lineWidth = 2.6; g.lineJoin = 'round'; const ok = Z.gelernt >= LERNEN; g.strokeStyle = ok ? '#7ff0a8' : '#fff'; g.stroke(); const l = Z.kurve.at(-1); if (l) { g.beginPath(); g.arc(X(l[0]), Y(l[1]), 4, 0, 7); g.fillStyle = ok ? '#7ff0a8' : '#fff'; g.fill(); } $('quote').textContent = `${floor(Z.quote * 100)}${NB}%`; $('kurve').classList.toggle('gut', ok);
}

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0;
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k;
  if (Z.fertigMalen) { const f = Z.fertigMalen; f.t = min(1, f.t + dt / 1.5); Z.striche = [f.p.slice(0, max(2, round(f.t * f.p.length)))]; strichDa(); schmutz = true; if (f.t >= 1) { Z.fertigMalen = null; abgesetzt(); Z.letzt = uhr - .9; } }
  if (Z.wartet && !Z.malt && uhr - Z.letzt > 1.2) zeichnungFertig();
  if (Z.k !== Z.kSoll) { Z.k = Z.kSoll > Z.k ? min(Z.kSoll, Z.k + dt / .5) : max(Z.kSoll, Z.k - dt / .2); schmutz = true; }
  if (Z.puls >= 0) { Z.puls += dt / (Z.rueck ? 2.1 : 1.1); if (Z.puls > 1.05) Z.puls = -1; }
  bergRechnen(12); if (stufe === 1 && Z.rz < 1 && !S.fahrt) rechneWeiter(dt); if (stufe === 3 && Z.rollt) rolle(dt); if (stufe === 9 && Z.kt < 1) { Z.kt = min(1, Z.kt + dt / 7); karteStellen(); if (Z.kt >= 1) { Z.teil = 1; ton.gut(); zeige(); auftritt($('eins')); } }
  if (Z.delta && Z.delta.k < 1) { Z.delta.k = min(1, Z.delta.k + dt / 2.4); gewichte(); } S.bEin.u.hell.value = 1 + (Z.delta ? Z.delta.k * -.8 : 0);
  if (stufe === 4 && Z.gelernt < LERNEN) {                                      // echtes Lernen, Beispiel für Beispiel, am Anfang langsam
    Z.t = min(1, Z.t + dt / DAUER); const ziel = floor(LERNEN ** Z.t); let b; for (; Z.gelernt < ziel; Z.gelernt++) { b = K.beispiel(z); netz.lerne(b.x, b.ziel, K.RATE); }
    if (Z.t >= 1) Z.gelernt = LERNEN; if (b) { Z.x = b.x; Z.k = Z.kSoll = 1; Z.striche = []; antwort(b.x, Z.gelernt < 40); S.aus[b.ziel].gut = 1; Z.kurve.push([Z.gelernt, Z.quote = K.quote(netz, probe)]); antwort(b.x, false); S.aus[b.ziel].gut = 1; schmutz = true; if (Z.gelernt < 60) ton.ping(300 + Z.quote * 500, .1, .05, 'triangle', 1.1); }
    if (Z.gelernt >= LERNEN) { netzFertig = kopie(netz); ton.gut(); zeige(); auftritt($('eins')); }
  }
  if (stufe === 8 && !vorSprache && (Z.lt -= dt) <= 0) {                         // echtes Lesen: Satz zeigen, nächstes Wort raten, danach daraus lernen
    Z.lt = max(.2, .8 - lesen * .05); if (lesen >= 25) { vorSprache = true; ton.gut(); neuerSatz(); zeige(); auftritt($('eins')); }
    else { const s = K.SAETZE[lesen % K.SATZZAHL], i = 2 + floor(z() * (s.length - 3)); Z.satz = s.slice(0, i); Z.neu = 1; vorhersage(s[i]); K.liesAlles(sprache, z); lesen++; W.schritte.push(K.KARTE.map(w => K.zahlen(sprache, w))); ton.ping(300 + lesen * 12, .1, .05, 'triangle', 1.1); }
  }
  S.groesse(innerWidth, innerHeight, F); S.stell(dt); for (const b of [S.bEin, S.bAus, S.bWort]) b.u.rueck.value = Z.rueck; const p = Z.puls < 0 ? -1 : Z.rueck ? 1 - Z.puls : Z.puls; S.bEin.u.puls.value = S.bWort.u.puls.value = p < 0 ? -1 : p * 2; S.bAus.u.puls.value = p < 0 ? -1 : p * 2 - 1;
  if (schmutz) { schmutz = false; S.feldbild({ striche: Z.striche, x: Z.x, k: Z.k, farbe: stufe === 7, maske: stufe === 1 ? Z.maske : null, woerter: stufe === 8 ? { satz: Z.satz, neu: Z.neu } : null }); if (stufe === 4) kurve(); }
}
function male() {
  S.groesse(innerWidth, innerHeight, F); S.setze(); S.male(); const offen = $('karte').hidden, o = {}; if (offen && !S.fahrt) { if (stufe === 0 && !Z.da) { const f = S.bild(S.feldOrt(.5, .93)), n = S.knotenOrt(0); o['Zeichenfeld'] = f; o['16 Knoten'] = { x: S.bild(S.feldOrt(.5, 0)).x, y: n.y + 32 }; } if (stufe === 3) { o['viel Fehler'] = S.bild(S.bergOrt(.16, .16, .55)); o['wenig Fehler'] = S.bild(S.bergOrt(.86, .8, .4)); if (!Z.rollt && Z.spur.length < 2) o['unser Netz'] = S.bild(S.bergOrt(...Z.kugel, 1)); } if (stufe === 10 && !Z.teil) o['Streichholz'] = S.bild(ORT.holz); if (stufe === 10 && Z.teil) { o['Einfamilienhaus'] = S.bild(ORT.haus); o['2,8 Billionen Körner'] = S.bild(ORT.wuerfel); } }
  const feld = $('schilder'); beschrifte(feld, o, { l: F.x, r: F.x + F.w, o: F.y + 12, u: F.y + F.h + 10 }); for (const e of feld.children) e.style.visibility = e.textContent in o ? 'visible' : 'hidden';
  woerterZeigen(offen && stufe === 9);
  const sp = $('proz').children, an = offen && stufe < 9 && stufe !== 1 && stufe !== 3 && !(stufe === 8 && (Z.ende || !Z.satz.length)) && stufe !== 7; for (let i = 0; i < 3; i++) { const e = sp[i], a = S.aus[i]; e.style.visibility = an ? 'visible' : 'hidden'; if (!an) continue; const leise = (stufe === 0 || stufe === 5 || stufe === 6) && !Z.x, t = leise ? K.FORMEN[i] : `<b>${pro(a.p)}</b>`; if (e.dataset.t !== t) e.innerHTML = e.dataset.t = t; e.className = a.gut === 1 ? 'gut' : a.gut === -1 ? 'rot' : ''; const q = S.antwortOrt(i), b = e.offsetWidth / 2; e.style.transform = `translate(${max(F.x + b + 3, min(F.x + F.w - b - 3, q.x))}px,${q.y}px) translate(-50%,-40%)`; }
}
function woerterZeigen(an) {                                                   // Wörter an ihre Punkte schreiben, zu dichte auseinanderschieben
  const f = $('woerter'); f.hidden = !an; if (!an || !W.jetzt) return; if (!f.children.length) K.KARTE.forEach((w, i) => { const e = document.createElement('span'); e.textContent = w; e.style.color = WF[i]; f.append(e); });
  const l = W.jetzt.map((p, i) => { const q = S.bild(S.feldOrt(0, 0).set(...p)), e = f.children[i]; return { e, i, x: q.x, y: q.y - 17, b: e.offsetWidth + 4, X: q.x, Y: q.y }; }); for (let t = 0; t < 14; t++) for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { const a = l[i], b = l[j], dx = (a.b + b.b) / 2 - abs(a.x - b.x), dy = 17 - abs(a.y - b.y); if (dx > 0 && dy > 0) { const s = (a.y === b.y ? i % 2 ? 1 : -1 : a.y > b.y ? 1 : -1) * dy * .5; a.y += s; b.y -= s; } }
  for (const q of l) { const da = Z.wahlW < 0 || q.i === Z.wahlW || Z.nach.includes(q.i); q.e.style.opacity = da ? 1 : .28; q.e.className = q.i === Z.wahlW ? 'wahl' : ''; q.x = max(F.x + q.b / 2 + 4, min(F.x + F.w - q.b / 2 - 4, q.x)); q.e.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%)`; } W.lage = l;
}
let ORT;
$('eins').onclick = los; $('noch').onclick = nochmal; $('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden && !$('karte').classList.contains('ende')) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => {
    if (!e.isPrimary || !S) return; ton.start(); g.setPointerCapture(e.pointerId); const f = malbar() && S.feldBei(e.clientX, e.clientY), drin = f && f.every(v => v > -.03 && v < 1.03); q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, malt: !!drin };
    if (drin) { if (Z.fertigMalen || !Z.wartet) { const da = Z.da; leer(); Z.da = da; } Z.malt = true; Z.wartet = false; Z.kSoll = Z.k = 0; Z.striche.push([f]); schmutz = true; } });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; if (q.malt) { for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const f = S.feldBei(c.clientX, c.clientY); if (!f) continue; const p = f.map(v => max(.02, min(.98, v))), s = Z.striche.at(-1), l = s?.at(-1); if (s && hypot(p[0] - l[0], p[1] - l[1]) > .008) s.push(p); } strichDa(); schmutz = true; return; }
    const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 8) q.zog = true; if (q.zog) { S.dreh.a = max(-1.1, min(1.1, q.a - dx * .006)); S.dreh.b = max(-.3, min(.8, q.b + dy * .004)); } });
  const ab = e => { if (!q) return; if (q.malt) { Z.malt = false; abgesetzt(); } else if (!q.zog && e.type === 'pointerup') { if (stufe === 7) { const j = S.knotenBei(e.clientX, e.clientY); if (j >= 0) { ton.ping(300 + j * 25, .25, .08, 'triangle', 1.3); Z.getippt = true; knoten(j); zeige(); } } if (stufe === 1) { const j = S.knotenBei(e.clientX, e.clientY); if (j >= 0) { rechnen(j); zeige(); } } if (stufe === 3 && Z.teil >= 2 && !Z.rollt) { const p = S.bergBei(e.clientX, e.clientY); if (p) { kugelAuf(...p); Z.teil = 3; Z.rollt = true; zeige(); } } if (stufe === 9 && Z.teil && W.lage) { let b = -1, d = 34; for (const l of W.lage) { const q = min(hypot(l.x - e.clientX, l.y - e.clientY), hypot(l.X - e.clientX, l.Y - e.clientY)); if (q < d) { d = q; b = l.i; } } if (b >= 0) wortWahl(b); } if (stufe === 8) { const i = S.antwortBei(e.clientX, e.clientY); if (i >= 0) wort(i); } } q = null; }; g.addEventListener('pointerup', ab); g.addEventListener('pointercancel', ab); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); ORT = { holz: S.feldOrt(0, 0).set(.008, 0, .0185), haus: S.feldOrt(0, 0).set(4.5, 9.6, -7.6), wuerfel: S.feldOrt(0, 0).set(-3.5, 8.2, -4.2) }; frisch(); gewichte(); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
