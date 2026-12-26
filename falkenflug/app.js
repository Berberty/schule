// Bedienung der Seite „Sturzflug mit dem Falken“. Das Bild selbst entsteht in szene.js und folgt allein aus der Zeit t.
import {baueBild, KAMERAS, FARBEN} from './szene.js';
import {fliege, g, MASSE} from './flug.js';
import {baueTon} from './ton.js';
const $ = i => document.getElementById(i), zahl = (x, n = 0) => x.toFixed(n).replace('.', ',').replace('-', '−'), kl = (x, a, b) => Math.min(b, Math.max(a, x));
const DATEN = new URL('daten/', import.meta.url).href, klein = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900;
let B, ton, t = 0, laeuft = false, tempo = 1, kamera = 'regie', pfeile = false, zieht = false, vorn = true, dreh = {x: 0, y: 0, zoom: 1}, neu = true, amEnde = false, dpr = Math.min(devicePixelRatio || 1, klein ? 1.6 : 2);
const FLUEGEL = [['angelegt', 1], ['halb offen', .5], ['offen', 0]], ABFANGEN = [['früh und sanft', 4], ['normal', 7], ['spät und hart', 11]]; let wahl = {f: 0, a: 1}; const flugVon = w => ({falt: FLUEGEL[w.f][1], last: ABFANGEN[w.a][1]});
// ---------- Knöpfe
const druck = (e, an) => e.setAttribute('aria-pressed', an ? 'true' : 'false');
const kam = $('kameras'); for (const K of KAMERAS) { const b = document.createElement('button'); b.textContent = K.name; b.dataset.k = K.k; druck(b, K.k === kamera); b.onclick = () => { kamera = K.k; dreh = {x: 0, y: 0, zoom: 1}; for (const x of kam.children) druck(x, x === b); neu = true; }; kam.append(b); }
const SYM = {spiel: '<svg viewBox="0 0 24 24"><path d="M7 4.500v15l13-7.500z"/></svg>', halt: '<svg viewBox="0 0 24 24"><path d="M6 4.500h4v15H6zM14 4.500h4v15h-4z"/></svg>'};
function lauf(an) { laeuft = an; $('spiel').innerHTML = an ? SYM.halt : SYM.spiel; $('spiel').setAttribute('aria-label', an ? 'Pause' : 'Weiter'); if (an) { amEnde = false; $('schluss').hidden = true; ton?.start(); } neu = true; }
$('spiel').onclick = () => { if (!laeuft && t >= B.flug.ende - .02) t = 0; lauf(!laeuft); };
const TEMPI = [['t1', 1], ['t4', .25], ['t10', .1]]; for (const [i, x] of TEMPI) $(i).onclick = () => { tempo = x; for (const [j, y] of TEMPI) druck($(j), x === y); };
$('kraft').onclick = () => { pfeile = !pfeile; druck($('kraft'), pfeile); $('balken').hidden = !pfeile; neu = true; };
let tonAn = true; $('ton').onclick = () => { tonAn = !tonAn; druck($('ton'), tonAn); ton?.an(tonAn); };
$('zeit').oninput = () => { t = +$('zeit').value; amEnde = false; $('schluss').hidden = true; neu = true; }; for (const e of ['pointerdown', 'touchstart']) $('zeit').addEventListener(e, () => { zieht = true; }, {passive: true}); for (const e of ['pointerup', 'pointercancel', 'touchend', 'change']) addEventListener(e, () => { zieht = false; });
// ---------- Eigener Versuch
function zeigeWahl() { [...$('wf').children].forEach((b, i) => druck(b, i === wahl.f)); [...$('wa').children].forEach((b, i) => druck(b, i === wahl.a)); const M = fliege(flugVon(wahl)).marken; $('ev').textContent = zahl(M.vmax * 3.6) + ' km/h'; $('ek').textContent = zahl(M.nmax, 1) + ' × Gewicht'; $('evb').style.width = M.vmax * 3.6 / 300 * 100 + '%'; $('ekb').style.width = M.nmax / 11 * 100 + '%'; }
FLUEGEL.forEach(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { wahl.f = i; zeigeWahl(); }; $('wf').append(b); }); ABFANGEN.forEach(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { wahl.a = i; zeigeWahl(); }; $('wa').append(b); });
const versuch = an => { $('versuch').hidden = !an; druck($('probe'), an); if (an) { $('schluss').hidden = true; lauf(false); zeigeWahl(); } }; $('probe').onclick = () => versuch($('versuch').hidden); $('vzu').onclick = () => versuch(false);
$('vlos').onclick = () => { versuch(false); B.neuerFlug(flugVon(wahl)); leiste(); t = Math.max(0, B.flug.marken.kippen - 1.4); lauf(true); };
$('noch').onclick = () => { t = 0; lauf(true); }; $('anders').onclick = () => versuch(true); $('quelle').onclick = $('quelle2').onclick = () => { $('zahlen').hidden = false; $('schluss').hidden = $('versuch').hidden = true; druck($('probe'), false); lauf(false); }; $('zzu').onclick = () => { $('zahlen').hidden = true; };
function leiste() { const F = B.flug, M = F.marken; $('zeit').max = F.ende; $('marken').replaceChildren(...[[M.kippen, 'Abkippen'], [M.abfangen, 'Abfangen']].map(([x, n]) => { const e = document.createElement('span'); e.textContent = n; e.style.left = x / F.ende * 100 + '%'; return e; })); }
// ---------- Ziehen dreht, zwei Finger oder Mausrad gehen näher heran
{ const c = $('bild'), P = new Map(); let ab = 0; c.onpointerdown = e => { P.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { dreh.x += (e.clientX - p[0]) * .006; dreh.y = kl(dreh.y + (e.clientY - p[1]) * .005, -1.3, 1.3); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ab) dreh.zoom = kl(dreh.zoom * ab / d, .5, 4); ab = d; } neu = true; }; c.onpointerup = c.onpointercancel = e => { P.delete(e.pointerId); ab = 0; }; c.addEventListener('wheel', e => { e.preventDefault(); dreh.zoom = kl(dreh.zoom * Math.exp(e.deltaY * .001), .5, 4); neu = true; }, {passive: false}); c.ondblclick = () => { dreh = {x: 0, y: 0, zoom: 1}; neu = true; }; }
addEventListener('keydown', e => { if (vorn || e.target.matches('input,button') && e.code === 'Space') return; if (e.code === 'Space') { e.preventDefault(); $('spiel').click(); } if ((e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !e.target.matches('input')) { t = kl(t + (e.code === 'ArrowLeft' ? -.25 : .25), 0, B.flug.ende); neu = true; } });
document.addEventListener('visibilitychange', () => { if (document.hidden && laeuft && !vorn) lauf(false); });
// ---------- Anzeige
let satzAlt = ''; function anzeige(s, punkte) {
  $('tempo').textContent = zahl(s.v * 3.6); $('hoch').textContent = zahl(Math.max(0, s.y)) + ' m'; $('last').textContent = zahl(Math.hypot(s.L, s.D) / (MASSE * g), 1) + '-fach'; if (!zieht) $('zeit').value = t; $('zeit').style.setProperty('--p', t / B.flug.ende * 100 + '%');
  const M = B.flug.marken, satz = t < M.kippen ? 'Er gleitet. Der Auftrieb trägt sein Gewicht.' : t < M.sturz + .5 ? 'Er kippt ab und legt die Flügel an.' : t < M.abfangen ? (bremse(s) < .3 ? 'Er fällt fast frei. Das Gewicht treibt ihn an.' : bremse(s) > .66 ? 'Der Luftwiderstand holt das Gewicht ein: Das Tempo wächst kaum noch.' : 'Doppeltes Tempo, vierfacher Luftwiderstand.') : t < M.gerade ? 'Abfangen: Jetzt wirkt die größte Kraft des Fluges.' : 'Der Schwung trägt ihn wieder nach oben.';
  if (satz !== satzAlt) $('satz').textContent = satzAlt = satz;
  if (pfeile) { const G = MASSE * g, W = {gewicht: G, widerstand: s.D, auftrieb: Math.abs(s.L)}; for (const k in W) { $('b_' + k).style.width = kl(W[k] / 70 * 100, 0, 100) + '%'; $('n_' + k).textContent = zahl(W[k]) + ' N'; } }
  for (const k in FARBEN) { const e = $('l_' + k), p = punkte[k]; e.hidden = !p; if (p) { const x = kl(p[0] * innerWidth, 46, innerWidth - 60), y = kl(p[1] * innerHeight, innerHeight < 480 ? 24 : 96, innerHeight - (innerHeight < 480 ? 120 : 200)); e.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; } } }
const bremse = s => s.D / (MASSE * g * Math.sin(-s.th)); // Luftwiderstand im Verhältnis zur antreibenden Gewichtskraft
function schluss() { amEnde = true; lauf(false); amEnde = true; const M = B.flug.marken; $('stext').innerHTML = `Höchstes Tempo: <b>${zahl(M.vmax * 3.6)} km/h</b>. Beim Abfangen lastet das <b>${zahl(M.nmax, 1)}‑Fache</b> seines Gewichts auf den Flügeln. Wer 60 kg wiegt, hätte dabei das Gefühl, ${zahl(Math.round(M.nmax * 6) * 10)} kg zu wiegen.`; $('schluss').hidden = false; }
// ---------- Bildschleife, die Auflösung passt sich dem Gerät an
let b0 = 0, h0 = 0, letzt = 0, zeiten = []; function mass() { const b = innerWidth, h = innerHeight; if (b !== b0 || h !== h0) { b0 = b; h0 = h; B.groesse(b, h, dpr); neu = true; } }
function gangart(d) { zeiten.push(d); if (zeiten.length < 45) return; const m = zeiten.sort((a, b) => a - b)[22]; zeiten = []; const max = Math.min(devicePixelRatio || 1, klein ? 1.6 : 2); let z = dpr; if (m > 26) z = Math.max(.7, dpr * .84); else if (m < 13 && dpr < max) z = Math.min(max, dpr * 1.12); if (z !== dpr) { dpr = z; b0 = 0; } }
function schleife(jetzt) { requestAnimationFrame(schleife); const d = Math.min(100, jetzt - letzt); letzt = jetzt; mass(); let z = tempo;
  if (vorn) { t = Math.min(1.05, t + d / 1000 * .16); if (t < 1.05) neu = true; } else if (laeuft && !zieht) { t += d / 1000 * tempo; if (t >= B.flug.ende) { t = B.flug.ende; schluss(); } neu = true; gangart(d); }
  ton?.stelle({...B.zustand(t), last: Math.abs(B.zustand(t).n), flattern: B.flattern(t), t, tempo, laeuft: laeuft && !zieht});
  if (!neu) return; neu = false; const e = B.zeichne(t, {kamera: vorn ? 'vorn' : kamera, pfeile: pfeile && !vorn, dreh: vorn ? null : dreh, tempo: vorn ? .16 : z}); if (!vorn) anzeige(e.s, e.punkte); }
// ---------- Los
{ const z = document.querySelector('.npm-zeile'), f = document.querySelector('.npm-fuss'); if (z) $('vorn').prepend(z); if (f) $('vorn').append(f); } // Wege nach draußen stehen auf der Startansicht
try {
  const c = document.createElement('canvas').getContext('webgl2'); if (!c) throw new Error('webgl2');
  B = await baueBild($('bild'), {klein, daten: DATEN, melde: x => { $('los').textContent = 'Lädt … ' + Math.round(x * 100) + ' %'; }}); leiste(); mass(); B.zeichne(0, {kamera: 'vorn'}); requestAnimationFrame(schleife); $('los').textContent = 'Mitfliegen'; $('los').disabled = false; document.body.classList.add('da');
  $('los').onclick = () => { try { ton = ton ?? baueTon(); ton.an(tonAn); } catch (e) { ton = null; } vorn = false; t = 0; document.body.classList.remove('vorn'); lauf(true); };
} catch (e) { console.error(e); $('los').textContent = e.message === 'webgl2' ? 'Dieses Gerät kann die 3D-Ansicht leider nicht zeigen.' : 'Das Laden ist fehlgeschlagen. Bitte die Seite neu laden.'; }
