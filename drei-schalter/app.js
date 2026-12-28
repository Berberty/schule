// Ablauf: drei Orte (Mensch, Erde, Sonne), drei Schalter. Immer nur eine Kraft fehlt. Nichts schaltet von selbst weiter, nichts wird gespeichert.
import { Ton } from './ton.js';
import { Szene } from './szene.js';
import { lupe } from './lupe.js';
const $ = i => document.getElementById(i), { min, max, hypot, exp } = Math, NB = '\u00a0', ton = new Ton(), KR = ['e', 'g', 'k'], FILM = 12, knoepfe = [...$('schalter').children], orte = [...$('orte').children];
let S, ort = 0, aus = null, idle = true, fertig = [{}, {}, {}]; const Z = { e: 0, g: 0, k: 0 }, F = { x: 0, y: 0, w: 1, h: 1 }; let frei = null, zeit = 0;
const AN = ['Alles hält wieder. Welche Kraft schaltest du jetzt ab?', 'Die Erde mit Luft und Mond. Was passiert, wenn eine Kraft fehlt?', 'Die Sonne, ein Ball aus heißem Gas, mit der Erde auf ihrer Bahn. Schalte eine Kraft ab!'];
const OHNE = [{ e: 'Kein Atom hält mehr. Die Elektronen fliegen davon, du und der Boden werden zu einer Wolke.', g: 'Nichts hält dich mehr am Boden. Die Luft strömt ins All, der Himmel wird schwarz, der Boden bricht auf.', k: 'Jeder Atomkern zerplatzt. Aus dir allein käme so viel Energie wie aus einer sehr großen Wasserstoffbombe.' },
  { e: 'Kein Gestein ist mehr fest. Die Elektronen fliegen davon, und auch zwischen den Atomkernen gibt es keinen Halt mehr.', g: 'Das Innere war stark zusammengepresst. Jetzt federt es zurück, die Erde zerbricht. Der Mond fliegt geradeaus weiter.', k: 'Auch in Gestein und Eisen zerplatzt fast jeder Kern. Übrig bleibt eine glühende Wolke.' },
  { e: 'Es wird dunkel, denn auch das Licht gehört zu dieser Kraft. Die Elektronen fliegen davon.', g: 'Nichts hält das heiße Gas mehr fest, die Sonne bläht sich auf. Die Erde fliegt geradeaus weiter.', k: 'Die Kernfusion ist aus. Und die Heliumkerne zerplatzen. Das allein zerreißt die Sonne.' }];
const LUPE = [{ '': 'Ein Atom in dir', e: 'Elektronen fort', g: 'Das Atom merkt nichts', k: 'Der Kern zerplatzt' }, { '': 'Ein Atom der Erde', e: 'Elektronen fort', g: 'Das Atom merkt nichts', k: 'Der Kern zerplatzt' }, { '': 'Heliumkern und Elektronen', e: 'Nichts lenkt sie mehr ab', g: 'Der Kern merkt nichts', k: 'Der Kern zerplatzt' }];
const voll = n => KR.every(k => fertig[n][k]), alles = () => [0, 1, 2].every(voll);
let satzJetzt = ''; function satz(t) { if (t === satzJetzt) return; satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; }
function zeige() {
  document.body.classList.toggle('idle', idle); if (!idle) satz(aus ? OHNE[ort][aus] : voll(ort) ? ['Du kennst jetzt alle drei. Und die ganze Erde?', 'Jede Kraft hält etwas anderes zusammen. Und die Sonne?', 'Mensch, Erde, Sonne: Ohne jede dieser Kräfte gäbe es sie nicht.'][alles() ? 2 : ort] : ort || KR.some(k => fertig[ort][k]) ? AN[ort] : 'Drei Kräfte halten dich zusammen. Schalte eine ab!');
  for (const b of knoepfe) { const k = b.dataset.k; b.setAttribute('aria-checked', aus !== k); b.classList.toggle('offen', !aus && !fertig[ort][k]); }
  orte.forEach((b, i) => b.setAttribute('aria-pressed', i === ort)); const n = [0, 1, 2].find(i => !voll(i)), e = $('eins'); e.textContent = aus ? 'Wieder einschalten' : alles() ? 'Was hält was zusammen?' : ['Zum Menschen', 'Zur Erde', 'Zur Sonne'][n]; $('haupt').hidden = !aus && !voll(ort);
  $('zurueck').hidden = idle; $('lupe').lastChild.textContent = LUPE[ort][aus || '']; platz();
}
function platz() {                                                              // Fläche, die Text und Bedienfeld frei lassen
  const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, t = $('titel').getBoundingClientRect(), o = idle ? quer || !t.height ? 58 : t.bottom + 2 : flach ? 54 : 110; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 4;
  if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } frei = { x: flach ? 60 : 0, y: o, w: max(160, r - (flach ? 60 : 0)), h: max(110, b - o) };
}
function schalte(k) { ton.start(); idle = false; if (aus === k) k = null; aus = k; ton.ping(k ? 320 : 420, .12, .2, 'triangle', k ? .6 : 1.5); if (k) { fertig[ort][k] = true; for (const x of KR) if (x !== k) Z[x] = min(Z[x], 1.2); if (k === 'e') ton.ping(900, 2.4, .06, 'sine', .3); if (k === 'g') ton.ping(140, 3, .12, 'sine', 2.2); if (k === 'k') { ton.ping(90, 2.6, .5, 'triangle', .35); ton.ping(60, 3, .5, 'sine', .5); } } zeige(); }
function geh(n) { ton.start(); if (n === ort && !idle) return; idle = false; aus = null; Z.e = Z.g = Z.k = 0; ort = n; S.setzeOrt(n); $('gl').setAttribute('aria-label', ['Ein Mensch steht neben einem Baum auf einem Stück Wiese', 'Die Erde mit dem Mond', 'Die Sonne mit der Erde auf ihrer Bahn'][n]); ton.ping(300, .3, .08, 'sine', 1.5); zeige(); }
$('eins').onclick = () => { if (aus) return schalte(aus); if (alles()) return tafel(); geh([0, 1, 2].find(i => !voll(i))); };
$('zurueck').onclick = () => { if (!$('karte').hidden) return zu(); if (aus) return schalte(aus); if (ort) return geh(ort - 1); idle = true; satzJetzt = ''; satz('Drei Kräfte halten dich und alles um dich herum zusammen. Schalte eine ab!'); zeige(); };
for (const b of knoepfe) b.onclick = () => schalte(b.dataset.k); orte.forEach((b, i) => { b.onclick = () => geh(i); });
function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); platz(); $('eins').focus({ preventScroll: true }); }
function tafel() {
  const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>Was hält was zusammen?</h2><dl><dt>Kernkräfte</dt><dd>halten die Atomkerne zusammen, reichen aber kaum über einen Kern hinaus.</dd><dt>Elektromagnetische Kraft</dt><dd>hält Atome, Stoffe und dich zusammen. Auch Licht gehört dazu.</dd><dt>Schwerkraft</dt><dd>hält Erde, Sonne und Galaxien zusammen. Ein einzelnes Atom merkt fast nichts von ihr.</dd></dl><h2>Genau genommen</h2><ul><li>Niemand kann eine Kraft abschalten. Die Bilder zeigen, was nach den bekannten Gesetzen folgen würde: vereinfacht, in Zeitlupe oder Zeitraffer, Größen und Abstände nicht maßstäblich. Ohne elektromagnetische Kraft gäbe es überall kein Licht. Bei Mensch und Erde haben wir es angelassen, damit man etwas sieht.</li><li>Kernkräfte gibt es zwei: Die starke hält die Kerne zusammen, die schwache lässt manche zerfallen. Abgeschaltet haben wir nur den Zusammenhalt von Protonen und Neutronen.</li><li>Warum zerplatzt ein Kern so heftig? Protonen und Neutronen sausen in ihm mit rund einem Fünftel der Lichtgeschwindigkeit umher, und die Protonen stoßen sich ab. Nichts hielte sie mehr fest. Bei 70${NB}kg Mensch sind das überschlagen rund 30 Megatonnen TNT.</li><li>Ohne elektromagnetische Kraft stoßen sich die Kerne nicht mehr ab. Nach unserem Überschlag würden viele verschmelzen und dabei noch mehr Energie frei machen. Das zeigen die Bilder nicht.</li><li>Für Albert Einstein war die Schwerkraft gar keine Kraft: Massen krümmen Raum und Zeit.</li></ul><div class="reihe"><button class="gold">Schließen</button></div>`;
  k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', 'Was hält was zusammen?'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); for (const x of k.querySelectorAll('button')) x.onclick = zu; platz();
}
addEventListener('resize', () => { platz(); Object.assign(F, frei); });

// ---------- Takt ----------
let alt = 0, takt = 0, traege = 0; const L = $('lupe').firstChild.getContext('2d');
function frame(jetzt) { requestAnimationFrame(frame); const ganz = min(.1, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!S || document.hidden) return; bewege(ganz); male(); takt += (ganz - takt) * .04; traege = takt > .045 ? traege + ganz : 0; if (traege > 2 && S.dichte > 1) { S.dichte = S.dichte > 1.5 ? 1.5 : 1; traege = 0; } }
function bewege(dt) { zeit += dt; const q = 1 - exp(-dt * 6); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * q; for (const k of KR) Z[k] = aus === k ? min(FILM, Z[k] + dt) : max(0, Z[k] - dt * max(2.5, Z[k] * 2.2)); S.groesse(innerWidth, innerHeight, F); S.stell(Z, dt); }
function male() { S.groesse(innerWidth, innerHeight, F); S.male(); if (!idle) lupe(L, 256, ort, Z, zeit); }
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
{ let q = null; const g = $('gl'); g.addEventListener('pointerdown', e => { if (!e.isPrimary || !S) return; q = { x: e.clientX, y: e.clientY, a: S.dreh.a, b: S.dreh.b }; g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove', e => { if (!q || !e.isPrimary) return; S.dreh.a = q.a - (e.clientX - q.x) * .007; S.dreh.b = max(-.3, min(1.1, q.b + (e.clientY - q.y) * .005)); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { q = null; }); }

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); }      // Fußzeile mit Logo steht nur auf dem Startbild
try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
S = new Szene($('gl')); window.bereit = true; zeige(); Object.assign(F, frei); requestAnimationFrame(frame);
