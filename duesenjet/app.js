// Bedienung der Seite „Neunmal so schwer“. Das Bild entsteht in szene.js und folgt allein aus der Zeit t.
import {baueBild, KAMERAS, FARBEN} from './szene.js';
import {pruefe, g, MASSE, brenner, ENG} from './physik.js';
import {baueTon} from './ton.js';
const $ = i => document.getElementById(i), zahl = (x, n = 0) => x.toFixed(n).replace('.', ',').replace('-', '−'), kl = (x, a, b) => Math.min(b, Math.max(a, x)), N = '\u00a0';
const DATEN = new URL('daten/', import.meta.url).href, LAND = new URL('../falkenflug/daten/', import.meta.url).href, klein = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HALT = 1.36, ERST = {v: 800 / 3.6, r: 560, schutz: 0};
let B, ton, t = 0, laeuft = false, tempo = 1, kamera = 'regie', pfeile = false, zieht = false, vorn = true, dreh = {x: 0, y: 0, zoom: 1}, neu = true, dpr = Math.min(devicePixelRatio || 1, klein ? 1.5 : 2);
let frage = true, tipp = null, gesehen = false, bild = null, davor = null, kaputt = false; // davor: Karte unter „Echt oder gerechnet?“; frage: noch offen; tipp: geschätztes Ergebnis; gesehen: dieser Flug ist einmal bis zum Ende gelaufen
// ---------- Knöpfe
const druck = (e, an) => e.setAttribute('aria-pressed', an ? 'true' : 'false'), knopf = (n, f, wo) => { const b = document.createElement('button'); b.textContent = n; b.onclick = f; wo.append(b); return b; };
for (const K of KAMERAS) { const b = knopf(K.name, () => { kamera = K.k; dreh = {x: 0, y: 0, zoom: 1}; for (const x of $('kameras').children) druck(x, x === b); neu = true; }, $('kameras')); druck(b, K.k === kamera); }
const SYM = {spiel: '<svg viewBox="0 0 24 24"><path d="M7 4.500v15l13-7.500z"/></svg>', halt: '<svg viewBox="0 0 24 24"><path d="M6 4.500h4v15H6zM14 4.500h4v15h-4z"/></svg>'}, karten = ['frage', 'schluss', 'versuch', 'zahlen', 'stoerung'], offen = () => karten.find(k => !$(k).hidden) ?? null;
const zeig = k => { for (const x of karten) $(x).hidden = x !== k; druck($('probe'), k === 'versuch'); document.body.classList.toggle('frage', k === 'frage'); document.body.classList.toggle('schluss', k === 'schluss'); };
function lauf(an) { laeuft = an; $('spiel').innerHTML = an ? SYM.halt : SYM.spiel; $('spiel').setAttribute('aria-label', an ? 'Pause' : 'Weiter'); if (an) { zeig(null); ton?.start(); } neu = true; }
$('spiel').onclick = () => { if (!laeuft && t >= B.flug.ende - .02) t = 0; lauf(!laeuft); };
const TEMPI = [['t1', 1], ['t4', .25], ['t10', .1]]; for (const [i, x] of TEMPI) $(i).onclick = () => { tempo = x; neu = true; for (const [j, y] of TEMPI) druck($(j), x === y); };
$('kraft').onclick = () => { pfeile = !pfeile; druck($('kraft'), pfeile); $('balken').hidden = !pfeile; document.body.classList.toggle('kraft', pfeile); if (pfeile && kamera === 'sitz') $('kameras').children[0].click(); neu = true; };
let tonAn = true; $('ton').onclick = () => { tonAn = !tonAn; druck($('ton'), tonAn); ton?.an(tonAn); };
const spring = x => { t = kl(x, 0, B.flug.ende); if (offen() === 'schluss') zeig(null); if (frage && t >= HALT) fragen(); neu = true; }; // Zeit von Hand stellen; vor der Schätzung geht es nur bis zur Frage
function fragen() { t = HALT; zieht = false; lauf(false); $('zeit').value = t; zeig('frage'); }
$('zeit').oninput = () => spring(+$('zeit').value); for (const e of ['pointerdown', 'touchstart']) $('zeit').addEventListener(e, () => { zieht = true; }, {passive: true}); for (const e of ['pointerup', 'pointercancel', 'touchend', 'change']) addEventListener(e, () => { zieht = false; });
// ---------- Die Frage vor der Kurve
const ANTWORT = [['klar', 'Ich sehe alles klar und bleibe wach, es ist nur furchtbar anstrengend.', 'klar'], ['eng', 'Mein Blick wird eng und grau, aber ich bleibe die ganze Kurve wach.', 'Blick eng, aber wach'], ['weg', 'Erst wird mir schwarz vor Augen, dann bin ich bewusstlos.', 'bewusstlos']];
for (const [k, n] of ANTWORT) knopf(n, () => { tipp = k; frage = false; lauf(true); }, $('antw'));
// ---------- Eigene Kurve
let wahl = {v: 800, r: 560, schutz: 0}, wt = null; const tippKnoepfe = ANTWORT.map(([k, , n]) => [k, knopf(n, () => { wt = wt === k ? null : k; zeigeWahl(); }, $('wt'))]), schutzKnoepfe = [knopf('Ohne Schutz', () => { wahl.schutz = 0; zeigeWahl(); }, $('ws')), knopf('Anzug und Pressatmung', () => { wahl.schutz = 1; zeigeWahl(); }, $('ws'))];
function zeigeWahl() { $('wv').value = wahl.v; $('wr').value = wahl.r; schutzKnoepfe.forEach((b, i) => druck(b, i === wahl.schutz)); for (const [k, b] of tippKnoepfe) druck(b, k === wt); const v = wahl.v / 3.6, P = pruefe(v, wahl.r); $('av').textContent = wahl.v + N + 'km/h'; $('ar').textContent = zahl(wahl.r).replace(/(\d)(\d{3})$/, '$1\u202f$2') + N + 'm';
  $('fz').textContent = `(${zahl(v)}${N}m/s)²`; $('fn').textContent = zahl(P.r) + N + 'm'; $('fa').textContent = `${zahl(P.a)}${N}m/s² ≈ ${zahl(P.a / g, 1)}${N}g`; $('gross').textContent = `Du fühlst dich ${zahl(P.n, 1)}‑mal so schwer.`; $('grund').classList.toggle('warn', !!P.grund);
  $('grund').textContent = P.grund === 'rechner' ? `Enger geht es nicht: Mehr als 9${N}g lässt der Bordcomputer nicht zu. Bei diesem Tempo sind rund ${zahl(Math.round(P.r / 10) * 10)}${N}m nötig.` : P.grund === 'langsam' ? `Enger geht es nicht: So langsam tragen die Flügel höchstens ${zahl(P.n, 1)}${N}g. Der Radius wird rund ${zahl(Math.round(P.r / 10) * 10)}${N}m.` : 'Der Sitz muss dich in die Kurve drücken und dazu dein Gewicht tragen. Beides steht senkrecht aufeinander, darum darf man es nicht einfach zusammenzählen.'; }
$('wv').oninput = () => { wahl.v = +$('wv').value; zeigeWahl(); }; $('wr').oninput = () => { wahl.r = +$('wr').value; zeigeWahl(); };
const versuch = an => { zeig(an ? 'versuch' : null); if (an) { wt = null; lauf(false); zeig('versuch'); zeigeWahl(); } }; $('probe').onclick = () => versuch($('versuch').hidden); $('vzu').onclick = () => versuch(false);
function neuer(o, was) { B.neuerFlug(o); tipp = was; gesehen = false; frage = false; leiste(); t = 0; lauf(true); }
$('vlos').onclick = () => { neuer({v: wahl.v / 3.6, r: wahl.r, schutz: wahl.schutz}, wt); };
$('quelle').onclick = $('quelle2').onclick = () => { davor = offen() === 'zahlen' ? davor : offen(); lauf(false); $('mess').hidden = frage; $('messspaeter').hidden = !frage; zeig('zahlen'); $('zahlen').scrollTop = 0; }; $('zzu').onclick = () => { zeig(davor); davor = null; }; $('szu').onclick = () => zeig(null);
function leiste() { const F = B.flug, M = F.marken, L = [[M.rollen, 'Kurve']]; const nah = gesehen && M.wegAb && (M.gerade - M.wegAb) / F.ende * (innerWidth - 110) < 82; if (gesehen && M.wegAb) L.push([M.wegAb, 'bewusstlos']); if (!nah) L.push([M.gerade, 'geradeaus']); $('zeit').max = F.ende; $('marken').replaceChildren(...L.map(([x, n]) => { const e = document.createElement('span'); e.textContent = n; e.style.left = x / F.ende * 100 + '%'; return e; })); }
// ---------- Am Ende: was ist passiert?
let s1, s2; $('s1').onclick = () => s1(); $('s2').onclick = () => s2();
const ANZUG = 'Der Anzug presst Beine und Bauch zusammen. Dazu spannst du alle Muskeln an und holst nur alle drei Sekunden blitzschnell Luft.';
function schluss() { lauf(false); gesehen = true; frage = false; leiste(); const F = B.flug, M = F.marken, e = F.erg, richtig = tipp === e, G = zahl(F.N, F.N > 8.95 ? 0 : 1), knapp = M.hmin < .6, satz = [];
  $('skopf').textContent = e === 'weg' ? 'Du warst bewusstlos.' : e === 'eng' ? (M.smin < .1 ? 'Schwarz vor Augen, aber wach!' : 'Enger Blick, aber wach!') : 'Alles klar gesehen!';
  if (richtig) satz.push('Richtig geschätzt.');
  if (F.o.schutz) { const ohne = B.ohneSchutz(); // Vergleich: dieselbe Kurve ohne Anzug und Pressatmung
    if (tipp && !richtig) satz.push(tipp === ohne ? 'Ohne Schutz wäre es so gekommen.' : e === 'eng' ? 'Fast: Dein Blick wurde trotz Schutz am Rand grau.' : ohne === 'klar' ? 'So viel Last war es diesmal nicht.' : ohne === 'eng' ? 'Nicht einmal ohne Schutz wäre es so weit gekommen.' : 'Mit Schutz blieb sogar dein Blick klar.');
    if (ohne === 'klar') satz.push(`${G}${N}g hättest du auch ohne Schutz gut ausgehalten.`); else satz.push(ANZUG, e === 'eng' ? 'So bleibt genug Blut im Gehirn, nur das Auge bekommt etwas zu wenig.' : 'So bleibt genug Blut im Kopf.'); }
  else if (e === 'weg') { if (tipp === 'klar') satz.push(`Mit Anstrengung allein ist es nicht getan: Auch dein Blut wird ${G}‑mal so schwer, und das Herz bringt es nicht mehr bis in den Kopf.`);
    satz.push(tipp === 'eng' ? `So fing es auch an. Aber ohne frisches Blut reicht der Sauerstoff im Gehirn nur wenige Sekunden, und die Kurve dauerte länger.` : `Der Sauerstoff im Gehirn reichte nur für ${zahl(M.wegAb - M.rollen - .8)}${N}Sekunden.`); }
  else if (e === 'eng') satz.push(tipp === 'klar' ? 'Auch dein Blut ist schwerer geworden. Das Auge merkt zuerst, wenn oben zu wenig ankommt.' : knapp ? `Bei ${G}${N}g bekam dein Gehirn gerade noch genug Blut.` : 'Dein Auge bekam zu wenig Blut, dein Gehirn genug.');
  else satz.push(tipp && !richtig ? 'So viel Last war es diesmal nicht: Dein Herz hat genug Blut nach oben gepumpt.' : `${G}${N}g hält dein Kreislauf ohne Hilfe gut aus.`);
  $('stext').textContent = satz.join(' '); $('stext2').textContent = e === 'weg' ? 'Nach so einer Ohnmacht dauert es rund 12\u00a0Sekunden bis zum Aufwachen und noch einmal so lange, bis man wieder klar denkt. Vorne fliegt zum Glück jemand mit Schutzanzug.' : '';
  if (e === 'weg') { $('s1').textContent = 'Mit Schutzanzug fliegen'; s1 = () => { wahl = {v: Math.round(F.o.v * 3.6), r: F.o.r, schutz: 1}; neuer({...F.o, schutz: 1}, null); }; $('s2').textContent = 'Kurve wählen'; s2 = () => versuch(true); }
  else { $('s1').textContent = 'Kurve wählen'; s1 = () => versuch(true); $('s2').textContent = 'Noch einmal'; s2 = () => { t = 0; lauf(true); }; }
  if (e === 'weg' && F.o.schutz) { $('s1').textContent = 'Kurve wählen'; s1 = () => versuch(true); $('s2').textContent = 'Noch einmal'; s2 = () => { t = 0; lauf(true); }; } zeig('schluss'); }
// ---------- Ziehen dreht, zwei Finger oder Mausrad gehen näher heran
{ const c = $('bild'), P = new Map(); let ab = 0; c.onpointerdown = e => { P.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { const k = bild?.innen ? .0035 : .006; dreh.x += (e.clientX - p[0]) * k; dreh.y = kl(dreh.y + (e.clientY - p[1]) * k * .85, -1.2, 1.2); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ab) dreh.zoom = kl(dreh.zoom * ab / d, .5, 3); ab = d; } neu = true; }; c.onpointerup = c.onpointercancel = e => { P.delete(e.pointerId); ab = 0; }; c.addEventListener('wheel', e => { e.preventDefault(); dreh.zoom = kl(dreh.zoom * Math.exp(e.deltaY * .001), .5, 3); neu = true; }, {passive: false}); c.ondblclick = () => { dreh = {x: 0, y: 0, zoom: 1}; neu = true; }; }
addEventListener('keydown', e => { if (vorn || !$('frage').hidden || e.target.matches?.('input,button') && e.code === 'Space') return; if (e.code === 'Space') { e.preventDefault(); $('spiel').click(); } if ((e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !e.target.matches?.('input')) spring(t + (e.code === 'ArrowLeft' ? -.1 : .1)); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (laeuft && !vorn) lauf(false); ton?.still(); } });
addEventListener('pagehide', () => ton?.still()); $('bild').addEventListener('webglcontextlost', () => { kaputt = true; lauf(false); ton?.still(); zeig('stoerung'); }); $('neuladen').onclick = () => location.reload();
// ---------- Anzeige
function satzVon(s, k) { const M = B.flug.marken, F = B.flug;
  if (pfeile) return s.n < 1.08 && (t < M.rollen || t > M.raus) ? 'Geradeaus: Der Auftrieb trägt genau das Gewicht.' : t < M.voll - .3 ? 'Der Auftrieb kippt mit den Flügeln zur Seite.' : t < M.raus + .2 ? `${zahl(s.n, 1)}‑mal so viel Auftrieb wie Gewicht: Zusammen ziehen sie den Jet zur Kurvenmitte.` : 'Der Jet richtet sich wieder auf.';
  if (!s.wach && s.n > 1.6) return 'Du bist bewusstlos. Vorne fliegt jemand mit Schutzanzug weiter.'; if (!s.wach) return t > M.raus ? 'Du wachst erst in einigen Sekunden wieder auf.' : 'Du bist bewusstlos.';
  if (t < .34) return 'Tiefflug, knapp über den Baumwipfeln.'; if (t < M.rollen) return 'Nachbrenner an! Im Abgasstrahl verbrennt zusätzlicher Treibstoff.'; if (t < M.rollen + .75) return 'Der Jet legt sich auf die Seite. Jetzt ziehen ihn die Flügel in die Kurve.';
  if (t > M.raus + .5) return s.sicht < ENG ? 'Die Last lässt nach, das Blut kommt zurück in den Kopf.' : s.n > 1.1 ? 'Die Last lässt nach.' : 'Geschafft. Du wiegst wieder so viel wie sonst.';
  if (k !== 'sitz' && s.n > 6.5) return 'Über den Flügeln sinkt der Druck. Die Luft kühlt ab, und Wasser kondensiert zu Wolken.';
  if (k !== 'sitz') return `Eine volle Literflasche würde sich jetzt anfühlen wie ${zahl(s.n, 1)}${N}kg.`;
  if (s.sicht < .16) return 'Schwarz vor Augen, aber noch wach: Das Gehirn zehrt von seinem Vorrat.'; if (s.sicht < .5) return 'Tunnelblick: Am Rand des Auges kommt kein Blut mehr an.'; if (s.sicht < ENG) return F.o.schutz ? 'Pressen, kurz Luft holen, pressen. Das hält das Blut im Kopf.' : 'Die Farben verschwinden. Dein Herz schafft das schwere Blut kaum noch nach oben.';
  return `Eine volle Literflasche würde sich jetzt anfühlen wie ${zahl(s.n, s.n < 5 ? 1 : 0)}${N}kg.`; }
let satzAlt = ''; function anzeige(e) { const {s, punkte} = e; $('last').textContent = zahl(s.n, 1); $('tempo').textContent = zahl(s.v * 3.6) + N + 'km/h'; $('druck').textContent = zahl(Math.round(s.druck / 5) * 5) + N + 'mmHg'; $('druck').style.color = s.druck < 25 ? '#ff7a6b' : s.druck < 55 ? '#ffd23e' : ''; if (!zieht) $('zeit').value = t; $('zeit').style.setProperty('--p', t / B.flug.ende * 100 + '%'); const satz = satzVon(s, e.k); if (satz !== satzAlt) $('satz').textContent = satzAlt = satz;
  if (pfeile) { const G = MASSE * g / 1000, W = {gewicht: G, auftrieb: G * s.n, summe: G * Math.hypot(s.n * Math.cos(s.ph) - 1, s.n * Math.sin(s.ph))}; for (const k in W) { $('b_' + k).style.width = kl(W[k] / 690 * 100, 0, 100) + '%'; $('n_' + k).textContent = zahl(W[k]) + N + 'kN'; } }
  schilder(punkte); }
// Schilder neben die Pfeilspitzen setzen: erst in Pfeilrichtung davor, dann in den Bildrand, dann auseinander
const breiten = {}; function schilder(P) { const H = innerHeight, W = innerWidth, flach = H < 480, L = [], ob = flach ? 64 : 128, un = H - (flach ? 104 : 226), m = P.mitte;
  for (const k in FARBEN) { const l = $('l_' + k), p = P[k]; l.hidden = !p || !m; if (l.hidden) continue; const b = breiten[k + flach] ??= [l.offsetWidth / 2, l.offsetHeight / 2], dx = (p[0] - m[0]) * W, dy = (p[1] - m[1]) * H, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, a = Math.min(b[0] / Math.max(Math.abs(ux), 1e-3), b[1] / Math.max(Math.abs(uy), 1e-3)) + 7;
    const x0 = p[0] * W + ux * a, x = kl(x0, b[0] + 8, W - b[0] - 8), y = p[1] * H + uy * a + (Math.abs(x - x0) > 8 ? (k === 'auftrieb' ? -1 : 1) * (b[1] + 9) : 0); // kein Platz vor der Spitze: darüber oder darunter
    L.push({l, b, x, y: kl(y, ob, un)}); }
  for (let i = 0; i < 6; i++) for (const A of L) for (const C of L) if (A !== C && A.y <= C.y) { const o = A.b[1] + C.b[1] + 3 - (C.y - A.y); if (o > 0 && Math.abs(A.x - C.x) < A.b[0] + C.b[0] + 4) { const f = A.y - o / 2 < ob ? 0 : C.y + o / 2 > un ? 1 : .5; A.y -= o * f; C.y += o * (1 - f); } }
  for (const {l, x, y} of L) l.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; }
// ---------- Bildschleife: Die Zeit folgt der Uhr, nur die Auflösung passt sich dem Gerät an
let b0 = 0, h0 = 0, letzt = 0, zeiten = []; function mass() { const b = innerWidth, h = innerHeight; if (b !== b0 || h !== h0) { b0 = b; h0 = h; B.groesse(b, h, dpr); leiste(); neu = true; } }
function gangart(d) { zeiten.push(d); if (zeiten.length < 24) return; const m = zeiten.sort((a, b) => a - b)[12]; zeiten = []; const max = Math.min(devicePixelRatio || 1, klein ? 1.5 : 2); let z = dpr; if (m > 24) z = Math.max(.6, dpr * (m > 45 ? .7 : .84)); else if (m < 12.5 && dpr < max) z = Math.min(max, dpr * 1.12); if (z !== dpr) { dpr = z; b0 = 0; } }
const anfang = () => B.flug.marken.voll + .55; let tv = 0;
function schleife(jetzt) { if (kaputt) return; requestAnimationFrame(schleife); const d = Math.min(400, jetzt - letzt); letzt = jetzt; mass();
  if (vorn) { if (tv < 1.6 && !ruhig) { tv += Math.min(d, 60) / 1000 * .07; neu = true; } t = anfang() + tv; } else if (laeuft && !zieht) { t += d / 1000 * tempo; if (frage && t >= HALT) { fragen(); $('antw').firstChild.focus({preventScroll: true}); $('antw').firstChild.blur(); } if (t >= B.flug.ende) { t = B.flug.ende; schluss(); } neu = true; gangart(d); }
  if (neu) { neu = false; bild = B.zeichne(t, {kamera: vorn ? 'innen' : kamera, pfeile: pfeile && !vorn, dreh: vorn ? null : dreh, tempo: vorn ? .4 : tempo, schub: vorn ? (innerWidth > innerHeight ? .05 : innerHeight < 700 ? .23 : .16) : pfeile && innerHeight < 480 ? -.07 : undefined, seit: vorn && innerWidth > innerHeight ? .14 : 0}); if (!vorn) anzeige(bild); }
  if (ton && bild) ton.stelle({...bild.s, brenn: brenner(t), innen: bild.innen, schutz: B.flug.o.schutz, tempo, laeuft: laeuft && !zieht && !vorn, ...(bild.k === 'wand' ? B.hoeren(t) : {})}); }
// ---------- Los
{ const z = document.querySelector('.npm-zeile'), f = document.querySelector('.npm-fuss'); if (z) $('vorn').prepend(z); if (f) $('vorn').append(f); } // Wege nach draußen stehen auf der Startansicht
try {
  const c = document.createElement('canvas').getContext('webgl2'); if (!c) throw new Error('webgl2'); c.getExtension('WEBGL_lose_context')?.loseContext();
  B = await baueBild($('bild'), {klein, ruhig, daten: DATEN, land: LAND, flug: ERST, melde: x => { $('los').textContent = 'Lädt … ' + Math.round(x * 100) + N + '%'; }}); leiste(); mass(); B.zeichne(anfang(), {kamera: 'innen', tempo: .4, schub: .05}); requestAnimationFrame(schleife); $('los').textContent = 'Einsteigen'; $('los').disabled = false; document.body.classList.add('da');
  $('los').onclick = () => { try { ton = ton ?? baueTon(); ton.an(tonAn); } catch (e) { ton = null; } vorn = false; t = 0; document.body.classList.remove('vorn'); lauf(true); };
} catch (e) { console.error(e); $('los').textContent = e.message === 'webgl2' ? 'Dieses Gerät kann die 3D-Ansicht leider nicht zeigen.' : 'Das Laden ist fehlgeschlagen. Bitte die Seite neu laden.'; }
