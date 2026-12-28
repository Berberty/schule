// Ablauf: Licht durch den Turm schicken, Kern lose, Kern im Kristall, Quelle im Labor bewegen und wippen lassen, vermuten, im Turm die Quelle heben, bis beide Leuchtsäulen gleich hoch sind. Danach ist alles frei. Nichts wird gespeichert.
import * as P from './physik.js';
import { kerne, darueber, welle } from './bild.js';
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { beschrifte } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, sin, PI, exp, sign, hypot, round } = Math, NB = '\u00a0', TAU = 2 * PI, JE = P.ausgleich(P.H);
const ton = new Ton(), zahl = (x, n = 1) => x.toFixed(n).replace('.', ',').replace(/^-/, '−'), HOEHEN = [7.5, 15, 22.5], punkte = {};      // punkte: Höhe in m -> gefundenes Tempo in mm je Stunde
let S, stufe = 0, wahl = null, seit = 0, plan = [], uhr = 0, still = 0, naechst = 0, ruckZeit = 0, rausch = 0, rauschT = 0, bereit = true, auto = null, lauf = null, imFlug = false, klebt = false, ruhe = 0, kernbild = null, fokusWeg = false, nachFahrt = null, offen = '';
// stufe: 0 Start, 1 Licht ist oben, 2 loser Kern, 3 hat verfehlt, 4 im Kristall, 5 hat getroffen, 6 Labor, 7 wippen möglich, 8 wippt, 9 im Turm und ungleich, 10 Säulen gleich hoch, 11 alles frei
const Z = { szene: 'turm', uhr: 0, t: null, kristall: 0, soll: 0, v: 0, tempo: 0, hub: 0, wipp: 0, wippSoll: 0, wippweg: 0, gezeigt: [0, 0], fluege: [], licht: 0, hoehe: P.H, oben: false, waage: 0, neigung: 0, gerade: 0, passt: 0, zeigWaage: 1, waageSoll: 1, lupe: 0, lupeSoll: 0, nah: false, klein: false, zaehlt: false };
const F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null;                          // Fläche, die Text und Bedienfeld frei lassen: jetzt und Ziel

// ---------- Bedienteile ----------
const zuFrueh = b => b.getAttribute('aria-disabled') === 'true';
const DA = 'Angekommen! Ist es noch dasselbe Licht? Das merkt nur ein Atomkern aus Eisen.', KERNE = 'Unten ein Kern der Quelle, oben einer des Empfängers. Der verschluckt nur Licht, das genau passt.';
let satzJetzt = $('satz').firstElementChild.textContent;
function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; platz(); }
const NAH = .25, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, versatz = v => P.versatz(v, Z.hoehe, Z.oben), soll = () => +P.ausgleich(Z.hoehe).toFixed(1),      // NAH: So gut muss das Tempo stimmen, in mm je Stunde
  frei_ = () => stufe === 11, regler = () => bereit && !auto && (Z.szene === 'labor' ? Z.wippSoll < .5 : Z.szene === 'turm' && stufe >= 9);
function zeige() {
  const e = $('eins'), n = $('noch'), zu_ = zuFrueh(e), ohne = $('regler').hidden, fokus = fokusWeg || document.activeElement !== document.body; let t, nt = '', gut = false;
  if (!frei_()) { t = ['Licht hinaufschicken', 'Kerne ansehen', 'Strahlen', 'Im Kristall festhalten', 'Strahlen', 'Weiter ins Labor', '', 'Von allein wippen lassen', 'Und jetzt in den Turm', '', 'Tempo ablesen'][stufe]; if (stufe === 3 || stufe === 5) nt = 'Noch einmal'; gut = stufe === 10; }
  else if (Z.szene === 'kern') { t = 'Strahlen'; nt = Z.soll ? 'Kern lösen' : 'Kern festhalten'; } else if (Z.szene === 'labor') t = Z.wippSoll > .5 ? 'Selbst bewegen' : 'Wippen lassen'; else { t = auto ? 'Anhalten' : HOEHEN.every(h => punkte[h]) ? 'Graph ansehen' : 'Alle Höhen messen'; nt = auto ? '' : 'Ergebnis'; }
  if ((t || NB) !== e.textContent) seit = performance.now(); const leer = !t && regler(); e.textContent = t || NB; e.hidden = !t && !leer; e.style.visibility = leer ? 'hidden' : ''; n.textContent = nt; n.hidden = !nt; $('haupt').hidden = !t && !nt && !leer;      // leer: Der Platz des Knopfs bleibt frei, damit der Regler nicht unter dem Finger wegrutscht
  e.classList.toggle('gruen', gut); e.classList.toggle('gold', !gut); for (const b of [e, n]) b.setAttribute('aria-disabled', !bereit || imFlug);
  $('tausch').textContent = Z.oben ? 'Licht hinauf' : 'Licht hinab'; $('hoehe').hidden = !(frei_() && Z.szene === 'turm' && !auto); $('art').hidden = !frei_() || !!auto; for (const b of $('art').querySelectorAll('[data-s]')) b.setAttribute('aria-pressed', b.dataset.s === Z.szene); for (const b of $('hoehe').querySelectorAll('[data-h]')) { b.setAttribute('aria-pressed', +b.dataset.h === Z.hoehe); b.classList.toggle('da', !!punkte[b.dataset.h]); }
  $('regler').hidden = !regler(); $('lauf').hidden = !lauf; if (zu_ && !zuFrueh(e) || ohne && regler()) seit = performance.now(); const c = document.body.classList; c.toggle('idle', stufe === 0); $('zurueck').hidden = stufe === 0; c.toggle('frei', frei_()); c.toggle('z-kern', Z.szene === 'kern'); wertZeigen(); platz();
  if (fokus && $('karte').hidden && (document.activeElement === document.body || !document.activeElement.getClientRects().length || document.activeElement.style.visibility === 'hidden')) { const z = [$('rw'), e].find(x => x.getClientRects().length); fokusWeg = !z; if (z) z.focus({ preventScroll: true }); }      // Tastatur: Der Fokus geht mit, wenn sein Knopf verschwindet
}
function wertZeigen() { const l = Z.szene === 'labor', v = Z.v, steht = abs(v) < (l ? .005 : .05), w = steht ? l ? 'steht' : 'wippt nur' : l ? v > 0 ? 'hinauf' : 'hinab' : v > 0 ? 'hebt sich' : 'senkt sich', e = l ? 'Sekunde' : 'Stunde'; $('wohin').textContent = 'Quelle ' + w; $('wert').textContent = `${zahl(abs(v), l ? 2 : 1)}${NB}mm je ${e}`; $('rw').setAttribute('aria-valuetext', steht ? 'steht' : `${w}, ${zahl(abs(v), l ? 2 : 1)} Millimeter je ${e}`); hinweis(); }
// Gelbes Schildchen am Griff: in welche Richtung es als Nächstes geht
const PF = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', RE = `<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" ${PF}`, LI = `<svg viewBox="0 0 34 16"><path d="M33 8H4M11 2L3 8l8 6" ${PF}`;
function hinweis() {
  let r = 0; if (stufe === 6 && Z.szene === 'labor') r = Z.gezeigt[1] < .25 ? 1 : Z.gezeigt[0] > -.25 ? -1 : 0; if (stufe === 9 && !klebt && Z.gerade < .5 && (abs(Z.v) < .05 || ruhe > 3)) r = Z.v < JE ? 1 : -1;
  const e = $('schieb'), R = $('rw'); R.classList.toggle('ruft', !!r); e.hidden = !r; if (!r) return; const w = r > 0 ? 'hinauf' : 'hinab', k = (+R.value - +R.min) / (+R.max - +R.min), x = `calc(19px + (100% - 38px)*${k})`; if (e.dataset.w !== w) { e.dataset.w = w; e.innerHTML = r > 0 ? w + RE : LI + w; } e.style.left = r > 0 ? `calc(${x} + 27px)` : 'auto'; e.style.right = r > 0 ? 'auto' : `calc(100% - ${x} + 27px)`;
}
function platz() {                                                              // freie Fläche für das Bild
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, ti = $('titel').getBoundingClientRect(), flach = quer && h <= 520, l = flach ? 60 : 0, o = stufe === 0 && !quer && ti.height ? ti.bottom + 2 : flach ? 12 : 54; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 130)); } frei = { x: l, y: o, w: max(180, r - l), h: max(120, b - o) }; Z.klein = !!k && !quer;
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });
const spaeter = (t, f) => { plan.push([uhr + t, f]); plan.sort((a, b) => a[0] - b[0]); };
function balken(t, w, dauer) { lauf = { t: 0, d: dauer }; $('ls').textContent = t; $('lo').textContent = w; $('li').style.width = '0'; }

// ---------- Wechsel zwischen Turm, Kernen und Labor: immer als Fahrt durch die Quelle ----------
function gehe(n, dann) {
  plan = []; auto = lauf = null; imFlug = klebt = false; bereit = false; Z.fluege = []; Z.t = null; Z.licht = Z.hub = 0; ruckZeit = 0; naechst = .3; still = 0; Z.nah = true; Z.szene = n; const l = n === 'labor', r = $('rw'), q = ruhig ? 1.4 : 1; if (n !== 'kern') { r.min = l ? -.6 : -6; r.max = l ? .6 : 6; r.step = l ? .01 : .1; } setzV(0);
  nachFahrt = null; const fertig = () => { Z.nah = false; bereit = true; if (nachFahrt) dann = nachFahrt; nachFahrt = null; if (dann) dann(); zeige(); };
  if (n === 'kern') { Z.soll = 0; Z.kristall = 0; Z.wippSoll = 0; S.fahr('nah', .9 * q); spaeter(.5 * q, () => { Z.lupeSoll = 1; }); spaeter(1.35 * q, fertig); }
  else {
    const um = () => { S.zeige(n); S.oben = false; S.h = P.H; S.fahr('nah', 0); Z.waage = 0; Z.gerade = 0; Z.waageSoll = Z.zeigWaage = l ? 0 : 1; Z.wippSoll = Z.wipp = l ? 0 : 1; Z.gezeigt = frei_() ? [-.6, .6] : [0, 0]; Z.hoehe = P.H; Z.oben = false; };
    if (Z.lupe > .3) { um(); Z.lupeSoll = 0; spaeter(.4, () => S.fahr(n, 1.4 * q)); spaeter(.4 + 1.2 * q, fertig); } else { S.fahr('nah', .8 * q); spaeter(.8 * q, () => { um(); S.fahr(n, 1.4 * q); }); spaeter(2.0 * q, fertig); }
  }
  zeige();
}
function setzV(v) { Z.v = v; $('rw').value = v; wertZeigen(); }
function hinauf() { bereit = false; ton.start(); ton.ping(560, .6, .1, 'sine', 1.02); Z.fluege = [{ k: 0, o0: 0, o1: 0 }]; stufe = 1; satz('Das Licht steigt 22,5 Meter hoch …'); spaeter(2.3, () => { bereit = true; ton.ping(560, .5, .08); satz(DA); zeige(); }); zeige(); }

function strahlen() {
  if (imFlug) return; imFlug = true; Z.t = 0; const fest = Z.soll > .5; satz(fest ? 'Die Kerne sitzen fest …' : 'Der untere Kern strahlt …'); ton.spaeter(.35, () => ton.ping(fest ? 660 : 560, .5, .12, 'sine', fest ? 1 : .86)); if (!fest) ton.spaeter(.36, () => ton.ping(120, .3, .2, 'triangle', .5));
  spaeter(1.85, () => { if (fest) ton.ping(990, .7, .16); });
  spaeter(fest ? 2.3 : 2.5, () => {
    imFlug = false; if (stufe === 2) stufe = 3; if (stufe === 4) stufe = 5;
    satz(fest ? 'Verschluckt! Der ganze Kristall fängt den Rückstoß auf, das Licht passt. Das entdeckte Rudolf Mößbauer 1957.' : 'Vorbei! Der Kern fährt zurück wie ein Boot, von dem jemand einen Stein wirft. Das kostet Energie: Das Licht ist zu rot.'); zeige();
  }); zeige();
}
function festhalten(an = 1) { Z.soll = an; Z.t = null; ton.ping(an ? 330 : 240, .25, .12, 'triangle', 1.3); satz(an ? 'Jetzt sitzt jeder Kern fest in einem eigenen Eisenkristall. Lass den unteren noch einmal strahlen!' : 'Die Kerne sind wieder lose.'); }
function laborText() {
  const v = Z.v, a = abs(v), g = Z.gezeigt; if (Z.wippSoll > .5) return; if (stufe === 6 && g[1] >= .25 && g[0] <= -.25) { stufe = 7; zeige(); }
  if (stufe === 6) return satz(g[1] >= .25 ? v > .15 ? 'Zu blau! Fährt die Quelle zum Empfänger hin, wird ihr Licht blauer. Jetzt den Griff nach links!' : 'Weiter nach links!' : v <= -.04 ? 'Zu rot! Jetzt andersherum: Schieb den Griff nach rechts!' : v < .04 ? 'Steht die Quelle, passt das Licht und wird verschluckt: Wenig kommt durch. Schieb den Griff nach rechts!' : 'Langsamer als eine Schnecke, und schon kommt Licht durch: Der Zähler knackt. Noch schneller!');
  if (stufe === 7) return satz(a < .25 ? 'Der Zähler knackt bei Rot genauso wie bei Blau. Erst Wippen zeigt den Unterschied.' : `Zu ${v < 0 ? 'rot' : 'blau'}! Der Zähler knackt aber genauso wie bei ${v < 0 ? 'Blau' : 'Rot'}. Erst Wippen zeigt den Unterschied.`);
  satz(a < .04 ? 'Die Quelle steht: Das Licht passt, der Empfänger verschluckt viel davon.' : a < .25 ? 'Langsamer als eine Schnecke, und schon passt das Licht schlechter.' : v < 0 ? 'Zu rot! Fährt die Quelle vom Empfänger weg, wird ihr Licht röter.' : 'Zu blau! Fährt die Quelle zum Empfänger hin, wird ihr Licht blauer.');
}
function wippen(an = 1) { Z.wippSoll = Z.waageSoll = an; setzV(0); Z.gezeigt = [-.6, .6]; Z.waage = 0; satz(an ? 'Die Säulen zeigen, wie viel Licht durchkam. Gleich hoch heißt: Es passt. Mehr beim Hinab hieße: Es ist zu rot.' : 'Bewege die Quelle: Schieb den Griff!'); if (an && stufe === 7) stufe = 8; zeige(); }
function inDenTurm() {
  stufe = max(stufe, 9); satz('Zum Messen wippt die Quelle wieder ein wenig. Im Zeitraffer werden Tage zu Sekunden.');
  const los = () => { bereit = false; balken('Die Zähler zählen', '', 3.6); spaeter(3.6, () => { bereit = true; lauf = null; const r = wahl === 'rot' ? 'Richtig vermutet! ' : ''; satz(r + 'Beim Hinab kam mehr durch: Das Licht ist zu rot. Heben macht es blauer: Griff nach rechts!'); ruhe = 0; zeige(); }); zeige(); };
  if (Z.szene !== 'turm') gehe('turm', los); else if (bereit) los(); else nachFahrt = los;
}
// Von allein messen: drei Höhen nacheinander, jede bis die Säulen gleich hoch sind, dann der Graph
const hoeheAuf = h => { Z.hoehe = h; Z.fluege = []; still = 0; Z.gerade = 0; }, meter = h => `${String(h).replace('.', ',')}${NB}Meter`;
function messen(i = 0) { if (i >= HOEHEN.length) { auto = lauf = null; zeige(); return graph(); } if (!i) setzV(0); auto = { i, t: 0, da: 0 }; hoeheAuf(HOEHEN[i]); balken(meter(Z.hoehe), '', 0); satz('Die Quelle hebt sich, bis beide Säulen gleich hoch sind.'); zeige(); }
function messTakt(dt) { auto.t += dt; const J = P.ausgleich(Z.hoehe); if (auto.da) { if (auto.t > auto.da + 1.7) messen(auto.i + 1); return; } if (auto.t > .7) { const r = J - Z.v; if (r) setzV(Z.v + sign(r) * min(abs(r), dt * 1.1)); } $('lo').textContent = `${zahl(Z.v, 2)}${NB}mm je Stunde`; $('li').style.width = `${(auto.i + min(1, auto.t / 3.2)) / HOEHEN.length * 100}%`; }
function halt() { if (!auto) return; auto = lauf = null; Z.gerade > .5 ? turmText() : satz('Angehalten. Mach die Säulen selbst gleich hoch!'); zeige(); }
function weiter() { zu(); if (Z.szene === 'turm' && Object.keys(punkte).length < 2) satz('Wie ist es bei 7,5 und 15 Metern? Miss alle Höhen oder schick das Licht hinab!'); else turmText(); }
function turmText() {
  if (stufe < 9 || !bereit || auto) return; const o = versatz(Z.v), g = Z.gerade > .5, a = abs(o);
  if (g || klebt) return satz(Z.oben ? 'Gleich hoch! Hier hebt sich die Quelle vom Empfänger weg, das macht ihr Licht röter.' : Z.hoehe === P.H ? 'Gleich hoch! Hebt sich die Quelle so langsam, dann passt das Licht oben wieder.' : 'Gleich hoch! Bei weniger Höhe genügt ein kleineres Tempo.');
  if (a < NAH) return satz('Fast gleich. Halt still!'); if (abs(Z.v) < .05) return satz(`Zu ${o < 0 ? 'rot' : 'blau'}. Heb die Quelle: Schieb den Griff nach rechts!`); if (Z.v < 0) return satz(`Falsche Richtung, noch ${o < 0 ? 'röter' : 'blauer'}! Schieb nach rechts!`);
  if (Z.oben) return satz(o > 0 ? 'Zu blau. Heb die Quelle etwas schneller!' : 'Jetzt zu rot. Etwas langsamer!');
  satz(o < 0 ? a > 1 ? 'Noch zu rot. Heb die Quelle schneller!' : 'Fast! Noch etwas schneller hinauf.' : a > 1 ? 'Jetzt zu blau. Viel langsamer!' : 'Etwas zu blau. Ein wenig langsamer!');
}

// ---------- Einen Schritt zurück: aus jeder Tafel und aus jeder Stufe, bis zum Startbild ----------
const ANFANG = satzJetzt;
function zurueck() {
  ton.start(); if (!$('karte').hidden) { const o = offen; if (o === 'belegt') return dahinter(); if (o === 'dahinter') return ergebnis(); zu(); if (o === 'ergebnis') turmLoesen(); return; }
  if (auto) return halt(); klebt = false; delete R.dataset.an;
  if (frei_()) ergebnis(); else if (stufe >= 9) { stufe = 8; insLabor(); }
  else if (stufe === 8) { stufe = 7; wippen(0); } else if (stufe >= 6) { stufe = 4; gehe('kern', () => festhalten()); }
  else if (stufe >= 4) { stufe = 2; gehe('kern'); satz(KERNE); } else if (stufe >= 2) { stufe = 1; gehe('turm'); satz(DA); }
  else if (stufe === 1) { plan = []; Z.fluege = []; bereit = true; stufe = 0; satz(ANFANG); zeige(); }
}
function insLabor() { satz('Zurück im Labor: Die Quelle wippt.'); gehe('labor', () => wippen()); }
// Die Gegenprobe: Quelle oben, Empfänger unten. Hinab wird das Licht unterwegs blauer
let warHinab = false;
function tausche() { Z.oben = !Z.oben; if (Z.oben) warHinab = true; Z.fluege = []; naechst = .3; still = 0; Z.gerade = 0; setzV(0); satz(Z.oben ? 'Hinab wird das Licht blauer! Heb die Quelle vom Empfänger weg, das macht es wieder röter.' : 'Die Quelle ist wieder unten: Hinauf wird das Licht röter.'); zeige(); }
function hinab() { zu(); const f = () => { if (!Z.oben) tausche(); }; if (Z.szene === 'turm' && bereit) f(); else gehe('turm', f); }
function turmLoesen() { stufe = 10; if (Z.szene !== 'turm' || Z.oben || Z.hoehe !== P.H) gehe('turm', () => { setzV(0); turmText(); }); else { turmText(); zeige(); } }

// ---------- Tafeln ----------
// Wer beim Warten weitertippt, soll nichts überspringen: Eine Tippfolge, die vor dem letzten Wechsel begann, löst danach nichts aus. Der gelbe Knopf wirkt nach zwei Sekunden trotzdem.
let folge = 0, letzter = 0, tippOrt = [0, 0], nahe = false, gezogen = false, taste = false;
addEventListener('pointerdown', e => { const j = e.timeStamp; if (j - letzter > 450) folge = j; letzter = j; nahe = hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 60; tippOrt = [e.clientX, e.clientY]; gezogen = taste = false; }, true);
addEventListener('pointermove', e => { if (e.buttons && hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) > 6) gezogen = true; }, true);
addEventListener('click', e => { if (e.detail && nahe && folge < seit && !(e.target.closest?.('#eins') && performance.now() - seit > 2000)) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(html) { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', k.querySelector('h2').textContent); k.focus({ preventScroll: true }); seit = performance.now(); document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; platz(); return k; }
function zu() { const frage = offen === 'frage'; offen = ''; fokusWeg = $('karte').contains(document.activeElement); $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); if (frage) insLabor(); }
function bildchen(o) { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 200; c.height = 240; g.fillStyle = '#091130'; g.fillRect(0, 0, 200, 240); g.strokeStyle = '#7f95cf90'; g.lineWidth = 3; g.setLineDash([6, 9]); g.beginPath(); g.moveTo(100, 200); g.lineTo(100, 30); g.stroke(); g.setLineDash([]); welle(g, 100, 184, 96, 19, 0); welle(g, 100, 60, 96, 19, o); return c.toDataURL('image/png'); }
const WAHL = { gleich: ['gleich', 'dieselbe Energie', 0], rot: ['röter', 'etwas weniger Energie', -.9], blau: ['blauer', 'etwas mehr Energie', .9] };
function vermuten() { offen = 'frage'; if (Z.szene !== 'turm') gehe('turm');      // hinter der Frage steht schon der Turm, die Quelle ruht
  const k = tafel(`<h2>Was glaubst du?</h2><p>Im Labor machte nur die Bewegung das Licht blauer oder röter. Jetzt <b>ruht die Quelle</b>, und der Empfänger steht 22,5${NB}Meter höher. Wie kommt das Licht oben an?</p><div class="bilder">${Object.entries(WAHL).map(([a, w]) => `<button data-w="${a}"><img src="${bildchen(w[2])}" alt=""><b>${w[0]}</b>${w[1]}</button>`).join('')}</div>`);
  for (const x of k.querySelectorAll('[data-w]')) x.onclick = () => { wahl = x.dataset.w; offen = ''; zu(); inDenTurm(); };
}
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`;
function ergebnis() { offen = 'ergebnis';
  const v = wahl ? wahl === 'rot' ? 'Du hast richtig vermutet! ' : `Du hattest „${WAHL[wahl][0]}“ vermutet. ` : '';
  const k = tafel(`<h2>Oben kommt das Licht röter an</h2><p class="gross">2,6${NB}mm je Stunde</p><div class="zwei"><p>${v}So langsam muss sich die Quelle heben, damit es wieder passt.</p><p>Tempo der Quelle geteilt durch Tempo des Lichts, um so wenig ist es röter:</p><p class="formel">${br(`0,000${NB}000${NB}74${NB}m/s`, `300${NB}000${NB}000${NB}m/s`)} = ${br('2,5', `1${NB}000${NB}000${NB}000${NB}000${NB}000`)}</p><p>Das sagte Albert Einstein voraus. Robert Pound und Glen Rebka bestätigten es 1960 auf 10${NB}Prozent genau.</p><small>Die Farben hier sind stark übertrieben. In echt ist dieses Licht unsichtbar.</small></div><div class="reihe"><button class="gold">Was steckt dahinter?</button></div>`);
  k.querySelector('.gold').onclick = dahinter; if (stufe === 10) stufe = 11;
}
function dahinter() { offen = 'dahinter';
  const k = tafel(`<h2>Oben vergeht die Zeit schneller</h2><p>Ein Atomkern ist eine winzige Uhr: Sein Licht schwingt in seinem Takt. Rotes Licht schwingt langsamer als gelbes. Oben kommt der Takt von unten also zu langsam an, obwohl beide Uhren gleich sind. Das heißt: <b>Uhren gehen oben ein wenig schneller</b> als unten.</p><p>Zwischen Keller und Dach macht das eine Sekunde in 13${NB}Millionen Jahren. Die Uhren der GPS-Satelliten würden durch Höhe und Tempo jeden Tag 38${NB}Millionstelsekunden vorgehen. Darum stellt man sie vorher langsamer ein.</p><div class="reihe"><button class="gold">${warHinab ? 'Selbst weiter probieren' : 'Licht hinabschicken'}</button><button class="b">Was ist belegt?</button></div>`);
  k.querySelector('.gold').onclick = warHinab ? weiter : hinab; k.querySelector('.b').onclick = belegt;
}
function graph() { offen = 'graph';
  const x = h => 40 + h / 25 * 268, y = v => 176 - v / 3 * 154, D = HOEHEN.filter(h => punkte[h]), n = P.ausgleich(1);
  const k = tafel(`<h2>Doppelte Höhe, doppeltes Tempo</h2><svg class="graph" viewBox="0 0 320 200" role="img" aria-label="Graph: Tempo der Quelle über der Höhe. ${D.map(h => `${meter(h)}: ${zahl(P.ausgleich(h), 2)} Millimeter je Stunde`).join(', ')}. Die Punkte liegen auf einer Geraden durch null."><text x="4" y="13">Tempo in mm je Stunde</text><text x="38" y="194">Höhe in m</text><g class="netz">${[1, 2].map(v => `<path d="M40 ${y(v)}H314"/>`).join('')}</g><path d="M40 22V176H314"/>${[0, 1, 2].map(v => `<text x="32" y="${y(v) + 5}" class="e">${v}</text>`).join('')}${HOEHEN.map(h => `<text x="${x(h)}" y="194" class="m">${String(h).replace('.', ',')}</text>`).join('')}<path class="gerade" pathLength="1" d="M${x(0)} ${y(0)}L${x(25)} ${y(P.ausgleich(25))}"/>${D.map(h => `<path class="lot" d="M${x(h)} 176V${y(P.ausgleich(h))}"/><circle cx="${x(h)}" cy="${y(P.ausgleich(h))}" r="6.5"/><text x="${x(h) - 10}" y="${y(P.ausgleich(h)) - 9}" class="e wert">${zahl(P.ausgleich(h), 2)}</text>`).join('')}</svg><p>Alle Punkte liegen auf einer Geraden durch null: Das Tempo ist <b>direkt proportional</b> zur Höhe, ${zahl(n, 2)}${NB}mm je Stunde für jeden Meter.</p><p class="formel">Tempo = ${br('Fallbeschleunigung · Höhe', 'Lichtgeschwindigkeit')}</p><small>Diese Punkte sind gerechnet. Pound und Rebka maßen nur bei 22,5${NB}Metern.</small><div class="reihe"><button class="gold">Weiter probieren</button><button class="b">Noch einmal messen</button></div>`);
  k.querySelector('.gold').onclick = weiter; k.querySelector('.b').onclick = () => { zu(); messen(); };
}
function belegt() { offen = 'belegt';
  const k = tafel(`<h2>Was ist belegt?</h2><ul><li>Robert Pound und Glen Rebka, Harvard, 1.${NB}April 1960: gemessen das 1,05-Fache von Einsteins Wert, Unsicherheit 0,10. Höhe 74${NB}Fuß, rund 22,5${NB}m.</li><li>Das „Licht“ ist unsichtbare Gammastrahlung von Eisen-57. Rot bedeutet hier zu wenig Energie, blau zu viel.</li><li>Auch in echt wippte die Quelle, und zwei Zähler wurden verglichen. Die Leuchtsäulen sind nur ein Bild dafür. Gleich hoch gestellt wurde nichts: Das nötige Tempo wurde aus den Zählungen berechnet.</li><li>Stark übertrieben sind Farben, Säulen und Tal: In echt zählen beide Zähler fast gleich viel, und das meiste Licht kommt immer durch. Auch die Kerne sind viel zu groß gezeichnet.</li><li>Durch den Turm reichte ein Schlauch voll Helium, weil Luft die Strahlung verschluckt.</li><li>Vereinfacht: In echt passten Quelle und Empfänger schon von sich aus nicht genau zusammen, und ein Grad Temperaturunterschied täuscht fast dasselbe vor. Deshalb wurde die Temperatur gemessen und oben und unten getauscht.</li><li>Ohne Rückstoß strahlen im Eisen rund vier von fünf Kernen. Der Empfänger hatte sieben Teile, hier ist es einer.</li><li>Turm und Geräte sind frei gestaltet, so wie man sie heute bauen könnte. 1960 stand der Versuch in einem alten Backsteinturm. Die Geräte im Turm sind stark vergrößert. Alle Messungen hier sind gerechnet.</li></ul><div class="reihe"><button class="gold">Selbst weiter probieren</button></div>`);
  k.querySelector('.gold').onclick = weiter;
}

// ---------- Takt ----------
let alt = 0;
let takt = 0, traege = 0;
function frame(jetzt) {                                                         // Langsame Handys holen die Zeit in Teilschritten nach, damit Fahrten und Töne zusammenbleiben
  requestAnimationFrame(frame); const ganz = min(.25, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; for (let r = ganz; r > 1e-4;) { const d = min(.05, r); bewege(d); r -= d; } male(ganz);
  takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1.5) S.dichte = 1.5;
}
const ART = { 'zu rot': 'rot', 'zu blau': 'blau', 'passt!': 'gut', verschluckt: 'gut', 'beim Hinauf': 'klein', 'beim Hinab': 'klein' };
function male(dt = .001) {
  const w = innerWidth, h = innerHeight; S.groesse(w, h, F); S.stell(Z, dt); S.setze(); if (Z.lupe < .98 || S.fahrt) S.male(); darueber($('ue'), w, h, Z, S, F); let orte = {}; const R = $('rohr'), k = Z.lupe * Z.lupe * (3 - 2 * Z.lupe), ruhig = !Z.nah && Z.lupe < .02 && !Z.klein; Z.zaehlt = stufe >= 9 || stufe === 8 && Z.szene === 'labor';
  if (k > .01) { const d = round(max(150, min(F.w - 34, F.h - 30))), q = S.ort(S.flaeche(true)), s = .06 + .94 * k, x = q.x + (F.x + F.w / 2 - q.x) * k, y = q.y + (F.y + F.h / 2 - q.y) * k; R.style.width = R.style.height = d + 'px'; R.style.transform = `translate(${x - d * s / 2}px,${y - d * s / 2}px) scale(${s})`; R.style.opacity = min(1, k * 4); const o = kerne($('mi'), d, kernbild, Z); if (k > .97) for (const n in o) orte[n] = { x: x - d / 2 + o[n].x, y: y - d / 2 + o[n].y }; }
  R.style.visibility = k > .01 ? 'visible' : 'hidden'; document.body.classList.toggle('lupe', Z.lupeSoll > .5);
  if (ruhig && !S.fahrt) {
    const o = S.orte(), n = o.schild; if (Z.szene === 'labor') orte = { ...n }; else { orte = stufe < 9 ? { ...n } : { Quelle: n.Quelle, Empfänger: n.Empfänger }; orte[`${String(Z.hoehe).replace('.', ',')} m`] = { x: o.mass[0].x, y: o.mass[0].y + (o.mass[1].y - o.mass[0].y) * (Z.oben ? .62 : .5) }; if (stufe >= 9 && bereit) orte[Z.passt === 2 ? 'passt!' : versatz(Z.v) < 0 ? 'zu rot' : 'zu blau'] = Z.oben ? { x: o.neben.x, y: min(o.neben.y, F.y + F.h - 40) } : o.neben; }
    const b = [...$('schilder').children].find(e => e.textContent === 'beim Hinauf')?.offsetWidth || 90; if (Z.zeigWaage > .9 && Z.zaehlt && S.mass() > 26 && S.schalenOrt(1).x - S.schalenOrt(-1).x > b - 2) for (const s of [-1, 1]) { const q = S.schalenOrt(s); orte[s < 0 ? 'beim Hinauf' : 'beim Hinab'] = { x: q.x, y: max(S.schalenOrt(-1).y, S.schalenOrt(1).y) + 28 }; }
  }
  const feld = $('schilder'); beschrifte(feld, orte, { l: F.x, r: F.x + F.w, o: F.y + 6, u: F.y + F.h + 10 }); for (const e of feld.children) { const an = e.textContent in orte; e.style.visibility = an ? 'visible' : 'hidden'; if (!e.dataset.art) { e.dataset.art = ART[e.textContent] || '-'; if (ART[e.textContent]) e.classList.add(ART[e.textContent]); } }
}
function bewege(dt) {
  uhr += dt; Z.uhr = uhr; if (Z.nah) for (const i of ['a', 'b']) S.dreh[i] *= exp(-dt * 4); while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const k = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; Z.lupe += sign(Z.lupeSoll - Z.lupe) * min(abs(Z.lupeSoll - Z.lupe), dt / .75); Z.zeigWaage += sign(Z.waageSoll - Z.zeigWaage) * min(abs(Z.waageSoll - Z.zeigWaage), dt / .8);
  if (lauf && lauf.d) { lauf.t += dt; $('li').style.width = `${min(1, lauf.t / lauf.d) * 100}%`; } Z.licht *= exp(-dt * 9); if (Z.szene === 'kern') { Z.passt = 0; if (Z.t !== null) Z.t += dt; Z.kristall += sign(Z.soll - Z.kristall) * min(abs(Z.soll - Z.kristall), dt / .7); return; }
  const l = Z.szene === 'labor', start = stufe < 9 && !l; Z.leer = start || Z.nah; Z.wipp += (Z.wippSoll - Z.wipp) * (1 - exp(-dt * 5)); const w = Z.wipp > .5 && !start; Z.tempo = w ? sign(sin(uhr * TAU / 1.6)) * P.WIPP : 0; Z.wippweg = w ? 4 * abs(((uhr / 1.6 + .5) % 1) - .5) - 1 : 0;
  if (w && l) Z.hub = Z.wippweg; else { ruckZeit = (ruckZeit + dt / 2.6) % 1; const s = ruckZeit < .86 ? ruckZeit / .86 * 2 - 1 : 1 - (ruckZeit - .86) / .14 * 2, z = s * (l ? Z.v / .6 : Z.v / 6) + (l ? 0 : Z.wippweg * .35); Z.hub += (z - Z.hub) * (1 - exp(-dt * 14)); }
  // Licht unterwegs
  const v = l ? w ? Z.tempo : Z.v : 0, o = l || start ? 0 : versatz(Z.v), ab = l ? v / .34 : start ? 0 : Z.oben ? -Z.v / 3.2 : Z.v / 3.2, an = l ? ab : o / 3.2, g1 = x => max(-1, min(1, x));
  if (!start && !Z.nah && (naechst -= dt) <= 0) { const q = .8 - (uhr + .4) % .8; naechst = l ? w ? q < .3 ? q + .8 : q : .4 : 1.0; Z.fluege.push({ k: 0, o0: g1(ab), o1: g1(an) }); } for (const p of Z.fluege) { if (!l && !start) p.o1 = g1(an); p.k += dt / (l ? w ? 1.6 : .8 : 2.1);                                              // beim Wippen eine ganze Schwingung: Blaues Licht kommt an, während „beim Hinauf“ leuchtet
    if (p.k >= 1 && !p.da) { p.da = true; if (!start) ankunft(p, l); } } Z.fluege = Z.fluege.filter(p => !p.da);
  if (Z.nah || start) { Z.passt = 0; Z.neigung += (0 - Z.neigung) * k; return; }
  if (l) { Z.waage *= exp(-dt * 3); Z.passt = w || abs(Z.v) < .04 ? 2 : abs(Z.v) > .2 ? sign(Z.v) : 0; Z.neigung = -Z.waage / JE; return; }
  ruhe += dt; if (ruhe > 3 && ruhe - dt <= 3) hinweis(); if ((rauschT -= dt) <= 0) { rauschT = .28; rausch = (Math.random() + Math.random() - 1) * .16; }
  const zaehlt = lauf && !auto ? min(1, lauf.t / 2.6) : 1, ziel = (Z.oben ? -o : o) * zaehlt + rausch; Z.waage += (ziel - Z.waage) * (1 - exp(-dt * 3.2)); Z.neigung = -Z.waage / JE; const da = bereit && abs(o) < NAH; still = da ? still + dt : 0; const vor = Z.gerade; if (auto) messTakt(dt); Z.gerade += ((still > .55 ? 1 : 0) - Z.gerade) * (1 - exp(-dt * 7)); Z.passt = !bereit ? 0 : Z.gerade > .5 ? 2 : abs(o) > NAH ? sign(o) : 0;
  if (vor <= .5 && Z.gerade > .5) { rast(); ton.gut(); punkte[Z.hoehe] = Z.v; if (auto) { auto.da = auto.t; $('lo').textContent = `${zahl(P.ausgleich(Z.hoehe), 2)}${NB}mm je Stunde`; $('li').style.width = `${(auto.i + 1) / HOEHEN.length * 100}%`; satz('Gleich hoch! Das Licht passt wieder.'); } else turmText(); if (stufe === 9) stufe = 10; zeige(); } if (vor > .5 && Z.gerade <= .5) turmText();
}
function ankunft(p, l) { const q = l ? P.passt(p.o1 * .34) * .92 + .04 : max(0, 1 - abs(p.o1) * 2.4); if (Math.random() > q) { Z.licht = 1; if (l) ton.knack(); } }

// ---------- Regler: rastet nahe am Ziel ein, und beim ersten Mal bleibt auch hängen, wer darüber hinauswischt ----------
const R = $('rw'); let senk = null;
function rast() { if (Z.szene === 'turm' && Z.gerade > .5 && !taste && abs(versatz(Z.v)) < NAH && !R.dataset.an) setzV(soll()); }
function los() { senk = null; delete R.dataset.an; if (klebt) { klebt = false; setzV(soll()); } rast(); }
function stelle(v, zieht) {
  const alt = Z.v; R.dataset.an = 1; halt(); ton.start(); ruhe = 0;
  if (Z.szene === 'labor') { Z.v = v; wertZeigen(); Z.gezeigt = [min(Z.gezeigt[0], v), max(Z.gezeigt[1], v)]; laborText(); return hinweis(); }
  const J = soll(); if (stufe === 9 && zieht && (abs(v - J) < .45 || alt < J && v > J || alt > J && v < J)) klebt = true;      // klebt: Der Griff bleibt am Ziel, bis der Finger loslässt
  if (klebt || !taste && abs(v - J) < .16) v = J; if (v !== +R.value) R.value = v; Z.v = v; if (abs(versatz(v)) > NAH) still = 0; wertZeigen(); turmText();
}
R.oninput = e => { if (senk?.an || e.isTrusted && !gezogen && !taste && folge < seit) return setzV(Z.v); if (senk && gezogen) senk.nativ = true; stelle(+R.value, gezogen || taste || !e.isTrusted); };
R.onchange = los; R.addEventListener('keydown', () => { taste = true; }); for (const n of ['pointerup', 'pointercancel']) R.addEventListener(n, () => setTimeout(los));
// „Heb die Quelle“: Auch wer den Griff oder die Quelle selbst nach oben zieht, hebt sie. Der Schieber des Browsers reagiert nur auf waagrechtes Ziehen.
const zieheHoch = (v, dy, dx = 0) => { R.value = v - dy / 90 * R.max + dx / (R.clientWidth - 38) * (R.max - R.min); stelle(+R.value, true); };
R.addEventListener('pointerdown', e => { if (e.isPrimary) senk = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; });
R.addEventListener('pointermove', e => { if (!senk || !e.isPrimary) return; const dx = e.clientX - senk.x, dy = e.clientY - senk.y; if (!senk.an) { if (senk.nativ || hypot(dx, dy) < 8) return; if (abs(dy) <= abs(dx)) { senk = null; return; } senk = { an: true, x: e.clientX, y: e.clientY, v: Z.v }; return; } zieheHoch(senk.v, dy, dx); });

// ---------- Knöpfe ----------
$('eins').onclick = () => {
  if (!S || zuFrueh($('eins'))) return; ton.start(); if (frei_()) { if (Z.szene === 'kern') strahlen(); else if (Z.szene === 'labor') wippen(Z.wippSoll ? 0 : 1); else if (auto) halt(); else if (HOEHEN.every(h => punkte[h])) graph(); else messen(); return; }
  if (stufe === 0) hinauf(); else if (stufe === 1) { stufe = 2; satz(KERNE); gehe('kern'); } else if (stufe === 2 || stufe === 4) strahlen(); else if (stufe === 3) { festhalten(); stufe = 4; zeige(); }
  else if (stufe === 5) { stufe = 6; satz('Steht die Quelle, passt das Licht und wird verschluckt: Wenig kommt durch. Schieb den Griff nach rechts!'); gehe('labor'); } else if (stufe === 7) wippen(); else if (stufe === 8) vermuten(); else if (stufe === 10) ergebnis();
};
$('noch').onclick = () => { if (zuFrueh($('noch'))) return; ton.start(); if (Z.szene === 'kern') { if (frei_()) { festhalten(Z.soll ? 0 : 1); zeige(); } else strahlen(); } else ergebnis(); };
for (const b of $('art').querySelectorAll('[data-s]')) b.onclick = () => { const n = b.dataset.s; if (n === Z.szene) return; satz({ kern: 'Zwei lose Eisenkerne.', labor: 'Bewege die Quelle: Schieb den Griff!', turm: 'Mach beide Säulen gleich hoch!' }[n]); gehe(n); };
for (const b of $('hoehe').querySelectorAll('[data-h]')) b.onclick = () => { if (!bereit) return; hoeheAuf(+b.dataset.h); klebt = false; turmText(); zeige(); };
$('tausch').onclick = () => { if (bereit) tausche(); };
$('zurueck').onclick = zurueck;
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary) return; const o = regler() && S.ort(S.flaeche(true)); q = o && hypot(o.x - e.clientX, o.y + 12 - e.clientY) < 50 ? { x: e.clientX, y: e.clientY, v: Z.v } : { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary || Z.lupe > .1) return; const dy = e.clientY - q.y; if ('v' in q) { const dx = e.clientX - q.x; if (!q.an) { if (hypot(dx, dy) < 8) return; if (abs(dy) <= abs(dx)) { q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; return; } q.an = true; } if (regler()) zieheHoch(q.v, dy); return; } S.dreh.a = max(-.75, min(.75, q.a - (e.clientX - q.x) * .006)); S.dreh.b = max(-.08, min(.6, q.b + dy * .005)); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, e => { if (!e.isPrimary) return; if (q && q.an) los(); q = null; }); }      // Umschauen mit dem Finger, an der Quelle: heben

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
kernbild = await new Promise((ja, nein) => { const i = new Image(); i.onload = () => ja(i); i.onerror = nein; i.src = window.BILDER?.['kern.webp'] || new URL('daten/kern.webp', import.meta.url).href; });
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); $('eins').disabled = false; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
