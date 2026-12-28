// Ablauf: Turm anfassen, auseinandernehmen, Lage für Lage neu stapeln, die Spannung den Turm entlang prüfen, eine Pappe trocknen, die Mitte umdrehen, Erklärfilm. Danach ist alles frei. Nichts wird gespeichert.
import { NAMEN, spannungen, turm, kopf, schlag, metall } from './physik.js';
import { Szene, DICK } from './szene.js';
import { verlauf, arm } from './bild.js';
import { SZENEN, male as filmbild } from './film.js';
import { Ton } from './ton.js';
import { auftritt, beschrifte } from './buehne.js';
const $ = i => document.getElementById(i), { min, max, abs, round } = Math, NB = '\u00a0', N = 20, A = 7, B = 14, TROCKEN = 10, HOECHST = 66;
const volt = u => `${(abs(u || 0) < .04 ? 0 : u).toFixed(1).replace('.', ',').replace('-', '−')}${NB}V`, ton = new Ton(), cl = document.body.classList;
let S, z = 'start', bau = turm(N), mess = spannungen(bau), wo = mess.length - 1, war = [], frei = false, sperre = 0, warte = 0, danach = null, griff = null, fertigSatz = false, fertigText = '', tippe = '', vermutet = '', film = null, folge = true;

// ---------- Messen ----------
const jetzt = () => mess[wo] || { u: 0, i: 0 };
function mitte(m) { let y = 0; for (let i = 0; i < m.i; i++) y += DICK[bau[i]]; return y + DICK[m.t] / 2; }
function zeigWert() { const u = jetzt().u; $('u').innerHTML = volt(u); $('reg').setAttribute('aria-valuetext', `${volt(u)}, Scheibe ${wo + 1} von ${mess.length}`); S?.zeig(z === 'start' || z === 'schlag' ? null : u || 0); }
function setzeSpitze(i, zeigt) { i = max(0, min(mess.length - 1, i)); if (zeigt) for (let k = min(i, wo); k <= max(i, wo); k++) war[k] = true; if (i !== wo && zeigt && jetzt().u !== mess[i].u) ton.tick(); wo = i; if (S) S.spitzeZiel = mitte(mess[i]); $('reg').value = i; zeigWert(); }
function neuerTurm(s, o = {}) {                                                 // o.unten: Messspitze beginnt unten; o.dann: wenn alles liegt
  bau = s; mess = spannungen(s); war = []; const dauer = S ? S.stapel(s, o) : 0; $('reg').max = max(1, mess.length - 1); wo = min(wo, mess.length - 1); if (o.unten) setzeSpitze(0); else setzeSpitze(mess.length - 1); war[wo] = true; if (S && !cl.contains('idle')) S.schau(bau.length > 40); warte = max(dauer, o.dann ? .01 : 0); danach = o.dann || null; cl.toggle('warte', warte > 0); return dauer;
}
$('reg').addEventListener('input', () => fahre(+$('reg').value));
function fahre(i) { if (warte > 0 || film) return; $('reg').classList.remove('ruft'); griff = null; setzeSpitze(i, true); pruefeFahrt(); }
function pruefeFahrt() {
  if (frei || fertigSatz) return; const teil = war.filter(Boolean).length / mess.length, u = jetzt().u;
  if (z === 'fahren' && teil > .6) { fertig('Sie springt an jeder nassen Pappe, immer um 0,9' + NB + 'V. 20 Pappen, 18' + NB + 'V.'); }
  if (z === 'trocken') { if (wo * 1.5 > TROCKEN * 3 + 1.5) { if (teil > .62) fertig('Ab der trockenen Pappe: 0' + NB + 'V. Kein Wasser, kein Strom. Fass den Turm ruhig an!'); else satz('Über der trockenen Pappe: 0' + NB + 'V.'); } else satz(`${volt(u)}. Weiter nach oben!`); }
  if (z === 'kopf') { const o = wo / 2; if (teil > .95 && o > 19) fertig('Hinauf, hinunter, hinauf! Falsch herum zieht jedes Stockwerk 0,9' + NB + 'V ab.'); else satz(o <= A ? 'Es steigt.' : o <= B ? 'Hier stehen sie kopf: Es fällt!' : 'Und es steigt wieder.'); }
}
function fertig(t) { fertigSatz = true; fertigText = t; satz(t); ton.fertig(); knoepfe(); auftritt($('los')); }

// ---------- Anfassen: eine Hand im Salzwasser, die andere oben an der Messspitze ----------
const GEFUEHL = ['Nichts zu spüren.', 'Ein leichtes Kribbeln im Finger.', 'Ein Schlag in den ganzen Finger.', 'Der Schlag reicht bis zum Handgelenk.', 'Zuck! Der Schlag reicht bis zum Ellbogen.', 'Autsch! Bis in die Schulter.'];
function fasse() { if (warte > 0) return; const k = schlag(jetzt().u); griff = { k, t: 0 }; cl.add('arm'); platz(); S?.stoss(k); ton.schlag(k); if (z !== 'start') satz(GEFUEHL[k] + (z === 'schlag' ? ' Und bei jeder Berührung wieder.' : '')); }

// ---------- Zustände: genau ein gelber Knopf zeigt den nächsten Schritt ----------
function satz(t) { if (t !== tippe) { const s = $('satz'), h = s.offsetHeight; tippe = t; s.innerHTML = `<p>${t}</p>`; if (s.offsetHeight !== h) platz(); } }
function knoepfe() {
  const L = $('los'), n = bau.length, t = z === 'start' ? 'Turm anfassen' : z === 'schlag' ? 'Zerlegen' : z === 'bau' ? (n === 1 ? 'Zink auflegen' : n === 2 ? 'Nasse Pappe auflegen' : n === 3 ? 'Silber auflegen' : n < 10 ? 'Noch ein Stockwerk' : 'Auf 20 Stockwerke') : !fertigSatz ? '' : z === 'fahren' ? 'Eine Pappe trocknen' : z === 'trocken' ? 'Die Mitte umdrehen' : 'Warum ist das so?';
  L.textContent = t || '…'; L.hidden = !t || frei; $('fass').hidden = !(frei || z === 'schlag' || z === 'bau' && n >= 10 || ['fahren', 'trocken', 'kopf'].includes(z) && fertigSatz); $('fass').textContent = z === 'schlag' ? 'Noch einmal' : 'Anfassen'; const allein = L.hidden && $('fass').hidden; $('zur').hidden = z === 'start'; $('haupt').classList.toggle('allein', allein); $('haupt').hidden = allein && $('zur').hidden; platz();
}
function zustand(n) { z = n; fertigSatz = false; for (const s of ['start', 'schlag', 'bau', 'lauf', 'fahren', 'trocken', 'kopf']) cl.toggle('z-' + s, s === n && !frei); cl.toggle('idle', n === 'start'); cl.toggle('frei', frei); griff = null; cl.remove('arm'); knoepfe(); }
const hinweis = links => { $('schieb').className = 'schieb' + (links ? ' links' : ''); $('schieb').innerHTML = (links ? 'nach unten' : 'nach oben') + '<svg viewBox="0 0 34 16"><path d="M1 8H30M23 2l8 6-8 6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>'; $('reg').classList.add('ruft'); };
const SAETZE = { 1: 'Fang neu an. Unten liegt eine Scheibe aus Silber.', 2: 'Silber und Zink berühren sich. Das Messgerät von heute zeigt nichts.', 3: 'Die Pappe ist mit Salzwasser getränkt. Immer noch nichts.', 4: '0,9' + NB + 'V! Zink, nasse Pappe, Silber: Zusammen machen sie Spannung.', 7: '1,8' + NB + 'V. Ein zweites Stockwerk, noch einmal 0,9' + NB + 'V dazu.', 10: '2,7' + NB + 'V. Ab hier spürte Volta ein Kribbeln. Probiere es!' };
function los() {
  if (warte > 0) return; sperre = performance.now() + 350;
  if (z === 'start') { zustand('schlag'); S?.schau(true); return fasse(); }
  if (z === 'schlag') { zustand('bau'); zeigWert(); neuerTurm('A', { takt: .03, dann: () => { satz(SAETZE[1]); knoepfe(); } }); satz('Alles herunter, bis auf die unterste Scheibe.'); return; }
  if (z === 'bau') {
    griff = null; cl.remove('arm'); const n = bau.length;
    if (n >= 10) { zustand('lauf'); satz('Stockwerk für Stockwerk'); neuerTurm(turm(N), { takt: .05, dann: () => schritt('fahren') }); return; }
    const neu = n < 4 ? bau + 'ZNA'[n - 1] : bau + 'ZNA'; legeBau(neu); return;
  }
  if (z === 'fahren') return schritt('trocken');
  if (z === 'trocken') return vermuten();
  if (z === 'kopf') return kino(0);
}
// ---------- Schritte mit der Messspitze. Was schon gemessen ist, steht beim Zurückgehen und beim zweiten Mal wieder da ----------
const TROCKNER = [...turm(N)].map((t, i) => i === TROCKEN * 3 - 1 ? 'T' : t).join(''), STAPEL = { fahren: turm(N), trocken: TROCKNER, kopf: kopf(N, A, B) }; let merk = {};
const ANFANG = { fahren: '18' + NB + 'V! Fahr mit der Messspitze hinunter: Wo springt die Spannung?', trocken: 'Die zehnte Pappe ist jetzt trocken. Fahr von unten nach oben!', kopf: 'Sieben Stockwerke stehen kopf. Fahr von unten nach oben!' };
function merke() { if (STAPEL[z] && warte <= 0) merk[z] = { war: [...war], wo, fertig: fertigSatz, text: fertigSatz ? fertigText : tippe }; }
function schritt(n) {
  merke(); const m = merk[n], s = STAPEL[n], nurPappe = bau.length === s.length && [...s].every((t, i) => t === bau[i] || 'NT'.includes(t) && 'NT'.includes(bau[i])); zustand(n); $('reg').classList.remove('ruft');
  if (!nurPappe) satz(m ? 'Der Turm wird umgebaut.' : n === 'kopf' ? 'Sieben Stockwerke werden umgedreht.' : 'Stockwerk für Stockwerk'); else if (n !== 'kopf') ton.lege('T');
  neuerTurm(s, { trocknen: nurPappe, takt: .05, unten: !m && n !== 'fahren', dann: () => { if (!m) { setzeSpitze(n === 'fahren' ? mess.length - 1 : 0); satz(ANFANG[n]); hinweis(n === 'fahren'); return; } war = [...m.war]; setzeSpitze(m.wo); fertigSatz = m.fertig; fertigText = m.text; satz(m.text); knoepfe(); } });
}
function legeBau(s) { neuerTurm(s, { takt: .16, dann: () => { satz(SAETZE[s.length]); knoepfe(); } }); }
function zurueck() {
  if (warte > 0 || z === 'start' || z === 'lauf') return; sperre = performance.now() + 350; griff = null; cl.remove('arm'); const n = bau.length;
  if (frei) { frei = false; return schritt('kopf'); }
  if (z === 'schlag') return anfang(true);
  if (z === 'kopf') return schritt('trocken'); if (z === 'trocken') return schritt('fahren');
  if (z === 'fahren') { merke(); zustand('bau'); satz('Zurück auf drei Stockwerke.'); return legeBau(turm(3)); }
  if (n > 1) return legeBau(bau.slice(0, n <= 4 ? n - 1 : n - 3));
  zustand('schlag'); neuerTurm(turm(N), { takt: .05, dann: () => satz('Fass den Turm noch einmal an oder zerlege ihn.') }); S?.schau(true); satz('Der Turm wird wieder aufgebaut.');
}
function kopfstand(v) { vermutet = v; zu(); if (S && bau.includes('T')) { S.stapel(turm(N), { trocknen: true }); } schritt('kopf'); }
function freigeben() { merke(); zu(); frei = true; zustand('frei'); neuerTurm('A', { takt: .03 }); satz('Jetzt baust du. Was bringt am meisten?'); }

// ---------- Frei bauen ----------
function lege(t) {
  if (!frei || warte > 0) return; if (bau.length >= HOECHST) return satz('Der Turm ist voll.'); griff = null; cl.remove('arm'); const vor = mess.at(-1)?.u; neuerTurm(bau + t, { takt: .02 }); const u = mess.at(-1).u;
  satz(t === 'T' ? 'Trockene Pappe: Hier kommt nichts durch.' : t === 'N' ? 'Jetzt ein Metall darauf!' : u === null ? 'Irgendwo ist eine Pappe trocken: 0' + NB + 'V.' : u === vor ? `Nichts dazu. ${bau.at(-2) === 'N' ? 'Zweimal das gleiche Metall.' : 'Metall auf Metall bringt nichts.'}` : `${u > vor ? 'Dazu' : 'Weniger'}: ${volt(abs(u - vor))}`);
}
$('teile').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { ton.start(); lege(b.dataset.l); } };
$('weg').onclick = () => { if (warte > 0 || bau.length < 2) return; let s = bau.slice(0, -1); neuerTurm(s, { takt: .02 }); satz(' '); ton.tick(); };
$('zwanzig').onclick = () => { if (warte > 0) return; ton.start(); if (bau !== turm(N)) neuerTurm(turm(N), { takt: .05 }); satz('20 Stockwerke, 18' + NB + 'V'); };

// ---------- Tafeln ----------
function tafel() { cl.toggle('tafelauf', !$('karte').hidden); sperre = performance.now() + 260; }
function zu() { film = null; $('karte').hidden = true; $('karte').classList.remove('kino'); tafel(); }
function karte(h, ohne) { const K = $('karte'); film = null; K.classList.remove('kino'); K.innerHTML = (ohne ? '' : '<button class="zu" aria-label="Schließen">✕</button>') + h; K.hidden = false; K.scrollTop = 0; tafel(); }
$('karte').addEventListener('click', e => { if (e.target.closest('.zu')) return z === 'kopf' && !frei && film?.nr === SZENEN.length - 1 ? freigeben() : zu(); const b = e.target.closest('[data-t]'); if (!b || performance.now() < sperre) return; const t = b.dataset.t; if (t === 'gerade' || t === 'zack') return kopfstand(t); if (t === 'weiter') return kino(film.nr + 1); if (t === 'zurueck') return film.nr ? kino(film.nr - 1) : zu(); if (t === 'frei') return freigeben(); if (t === 'belegt') return belegt(); if (t === 'film') return kino(0); });
const kurve = (d, w) => `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 4V64H116" fill="none" stroke="#7f95cf" stroke-width="2"/><rect x="43" y="6" width="36" height="57" fill="#ff8d7a22"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function vermuten() { karte(`<h2>Was glaubst du?</h2><p>In der Mitte drehen wir sieben Stockwerke um. Was zeigt die Messspitze auf dem Weg nach oben?</p><div class="bilder"><button data-t="gerade">${kurve('M10 62 112 12')}<b>Weiter hinauf</b>Die Reihenfolge ist egal.</button><button data-t="zack">${kurve('M10 62 43 16 79 62 112 22')}<b>Zickzack</b>In der Mitte fällt es.</button></div>`); sperre = performance.now() + 700; }
function kino(nr) {
  const letzte = nr === SZENEN.length - 1, vor = nr === 0 && vermutet && !frei ? (vermutet === 'zack' ? 'Richtig vermutet! ' : '') : ''; karte(`<h2>${nr < 4 ? 'Warum gibt der Turm Strom?' : 'Was daraus wurde'}</h2><canvas id="film" role="img" aria-label="Animation zum Satz darunter"></canvas><p id="ft" role="status">${vor}${SZENEN[nr][0]}</p><div class="punkte" aria-hidden="true">${SZENEN.map((_, i) => `<i class="${i === nr ? 'an' : ''}"></i>`).join('')}</div><div class="reihe"><button data-t="zurueck">Zurück</button>${letzte ? '<button data-t="belegt">Was ist belegt?</button><button class="gold" data-t="frei">Frei bauen</button>' : '<button class="gold" data-t="weiter">Weiter</button>'}</div>`);
  $('karte').classList.add('kino'); film = { nr, t: 0 };
}
function belegt() { karte(TEXT); }
const TEXT = `<h2>Was ist belegt?</h2><ul>
<li><b>Wie es dazu kam.</b> Luigi Galvani sah Froschschenkel zucken, wenn zwei Metalle sie berührten, und schrieb 1791 von Elektrizität der Tiere. Alessandro Volta widersprach: Auf die Metalle komme es an. Der Streit führte ihn zum Turm.</li>
<li><b>Der Turm.</b> Volta beschreibt ihn am 20. März 1800 in einem Brief aus Como an die Royal Society in London: Scheiben von etwa einem Zoll, zum Beispiel Münzen, aus Silber und Zink, dazwischen Pappe, getränkt mit Salzwasser, gehalten von Stäben aus Glas oder Holz.</li>
<li><b>Der Schlag.</b> Sein Messgerät war er selbst: eine Hand im Wasser, in der anderen ein Metallstreifen. Ab dem dritten oder vierten Paar spürte er etwas in einem Fingergelenk, bei 20 Paaren reichte es bis zum Ellbogen, bei 40 bis 50 bis zur Schulter.</li>
<li><b>Umdrehen.</b> Das prüfte Volta mit 60 Gläsern statt mit Scheiben: 20 richtig, 20 verkehrt, 20 richtig herum. Der Schlag wuchs, verschwand beim vierzigsten Glas und wuchs dann wieder.</li>
<li><b>Voltas Erklärung.</b> Er glaubte, die Berührung der beiden Metalle treibe den Strom endlos an. Heute wissen wir: Die Energie kommt daher, dass sich das Zink auflöst.</li>
<li><b>Wasser zerlegen.</b> William Nicholson und Anthony Carlisle, London, Anfang Mai 1800.</li>
<li><b>Hier vereinfacht.</b> Die Spannung ist gerechnet, mit 0,9${NB}V je Stockwerk (Silber und Zink) oder 0,7${NB}V (Kupfer und Zink). In echt schwankt sie und sinkt mit der Zeit. Das Messgerät ist von heute. Wie weit der Schlag zwischen 4 und 20 Paaren reicht, ist geschätzt. Unser Turm hat oben eine Silberscheibe mehr als Voltas.</li></ul>
<small>Quelle: Volta, Philosophical Transactions 90 (1800) 403, im französischen Original gelesen. Nicholson und Carlisle nach Sekundärliteratur.</small><div class="reihe"><button class="gold" data-t="frei">Frei bauen</button><button data-t="film">Film noch einmal</button></div>`;

// ---------- Tasten und Finger ----------
const frisch = f => () => { if (performance.now() < sperre) return; ton.start(); f(); };
$('los').onclick = frisch(los); $('fass').onclick = () => { ton.start(); if (performance.now() > sperre) fasse(); }; $('warum').onclick = frisch(() => kino(0)); $('neu').onclick = frisch(neu); $('zur').onclick = frisch(zurueck);
$('ton').onclick = () => { const an = !ton.an; ton.start(); ton.schalte(an); $('ton').setAttribute('aria-pressed', an); };
function neu() { zu(); merk = {}; frei = false; vermutet = ''; if (S) { S.dreh.a = S.dreh.b = 0; } $('reg').classList.remove('ruft'); anfang(true); }
function anfang(sanft) { z = 'start'; cl.add('idle'); neuerTurm(turm(N), { sofort: !sanft }); S?.schau(true); zustand('start'); satz('Eine Hand ins Salzwasser, die andere oben an den Turm!'); }
{ let p = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!S) return; const q = S.ort(2.1, S.spitzeY, 0), nah = $('mess').offsetHeight && !$('reg').hidden && ['fahren', 'trocken', 'kopf', 'frei'].includes(z) && abs(e.clientX - q.x) < 60 && abs(e.clientY - q.y) < 34; p = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b, nah }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!p) return; if (p.nah) { let best = 0, d = 1e9; mess.forEach((m, i) => { const q = abs(S.ort(1, mitte(m), 0).y - e.clientY); if (q < d) { d = q; best = i; } }); if (best !== wo) fahre(best); return; } S.dreh.a = p.a - (e.clientX - p.x) * .006; S.dreh.b = max(-.13, min(.75, p.b + (e.clientY - p.y) * .005)); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => p = null); }

// ---------- Größe, Bildschleife ----------
function platz() {
  const W = innerWidth, H = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > W * .3, t = $('titel').getBoundingClientRect(), a = quer || !t.height ? (quer ? 12 : 14) : t.bottom + 2;
  S?.groesse(W, H, quer ? { x: 0, y: a, w: u.left, h: H - a - 10 } : { x: 0, y: a, w: W, h: max(170, u.top - a - 4) });
}
let alt = 0;
function bewege(dt) {
  if (warte > 0) { warte -= dt; if (warte <= 0) { warte = 0; cl.remove('warte'); const d = danach; danach = null; d?.(); platz(); } }
  if (z === 'lauf' && S) { const n = S.teile.filter(p => p.da).length, m = mess.findLastIndex(q => q.i < n); if (m >= 0) { S.spitzeZiel = mitte(mess[m]); $('u').innerHTML = volt(mess[m].u); S.zeig(mess[m].u); } }
  if (griff) { griff.t = min(1, griff.t + dt / 1.6); if (griff.t === 1 && !['start', 'schlag', 'bau'].includes(z)) { griff.zu = (griff.zu || 0) + dt; if (griff.zu > 1.2) { griff = null; cl.remove('arm'); } } }
  if (film) film.t += dt; S?.schritt(dt); 
}
function zeichne() {
  const c = $('streifen').firstElementChild; if (c.offsetHeight) { if (griff || z === 'schlag') arm(c, griff || { k: 0, t: 0 }); else verlauf(c, { u: mess.map(m => m.u), war, i: wo, gut: fertigSatz, falsch: z === 'kopf' ? [2 * A + .5, 2 * B + .5] : null }); }
  if (film && $('film')) filmbild($('film'), film.nr, film.t); if (S) { lupe(); S.male(); schilder(); }
}
function lupe() {                                                               // links neben dem Turm, solange man mit der Messspitze fährt
  const an = ['fahren', 'trocken', 'kopf', 'frei'].includes(z) && !(z === 'frei' && bau.length < 16) && !cl.contains('tafelauf'); if (!an) return S.lupenort && S.lupe(null); const f = S.frei, l = S.neben(-1.35, 5).x, r = max(38, min(92, f.h * .24, (l - f.x - (innerHeight < 521 ? 62 : 0)) / 2 - 12)); S.lupe({ x: l - r - 6, y: max(f.y + r + 10, (innerWidth < 760 && innerHeight > innerWidth ? 52 : 0) + r + 8, f.y + f.h * .22), r });
}
function schilder() {
  const U = $('unten').getBoundingClientRect(), quer = U.left > 20, an = z === 'start', o = {}, s = [], stelle = (i, dy) => { const m = S.teile[i]; if (!m) return; const y = m.ziel + DICK[m.t] / 2, p = S.neben(-.62, y, .13), q = S.neben(-3.3, y + dy); return { p, q }; };
  let klammer = ''; if (cl.contains('tafelauf')) return; const lu = S.lupenort; if (lu && mess[wo]) { const p = S.ort(1, S.spitzeY, .1); o[NAMEN[mess[wo].t]] = { x: lu.x, y: lu.y + lu.r + 18 }; s.push({ p, q: { x: lu.x + lu.r * 1.05, y: lu.y } }); }
  if (an) { const l = [['Silber', 45, 1.9], ['nasse Pappe', 44, .1], ['Zink', 43, -1.7]]; for (const [n, i, dy] of l) { const k = stelle(i, dy); if (k) { o[n] = k.q; s.push(k); } } o['Schale mit Salzwasser'] = S.ort(-3.1, -1.7, 1.9); }
  if (z === 'trocken') { const k = stelle(TROCKEN * 3 - 1, -2.7); if (k) { o.trocken = k.q; s.push(k); } } if (z === 'kopf' && warte <= 0) { const a = S.neben(-1.28, 7 * .47 + .13), b = S.neben(-1.28, 14 * .47 + .13); klammer = `<path d="M${a.x + 6} ${a.y}H${a.x}V${b.y}H${b.x + 6}"/>`; o.umgedreht = { x: a.x - 46, y: max(a.y + 4, S.lupenort ? S.lupenort.y + S.lupenort.r + 46 : 0) }; }
  const F = $('schilder'); for (const e of F.querySelectorAll('.sch')) e.style.display = e.textContent in o ? '' : 'none'; beschrifte(F, o, { r: quer ? U.left : innerWidth, u: quer ? innerHeight : U.top, o: 20 }); $('striche').innerHTML = klammer + s.map(({ p, q }) => `<line x1="${max(q.x, 40)}" y1="${q.y}" x2="${p.x}" y2="${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="3"/>`).join('');
}
function frame(t) { requestAnimationFrame(frame); const dt = min(.1, max(0, (t - alt) / 1000)); alt = t; bewege(dt); zeichne(); }
addEventListener('resize', platz);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf der Startansicht
try { S = new Szene($('gl')); S.landet = t => ton.lege(t); } catch (e) { console.warn('ohne 3D', e); }
anfang(); document.fonts?.ready.then(() => { if (S) S.anzeige = null; zeigWert(); platz(); }); $('los').disabled = false; requestAnimationFrame(frame);
