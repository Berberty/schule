// Ablauf: Loch öffnen, Prisma einsetzen und drehen, Schirm verschieben, messen, mit dem zweiten Prisma prüfen. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORT, V, einfallFuer, YS, PX, PZ, XMIN, XMAX, WANDX } from './szene.js';
import { Ton } from './ton.js';
import { RUND, NAH, GERAET } from './daten/felder.js';
const ORDNER = 'newton-prisma/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, exp, tan } = Math, G = PI / 180;
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, komma = (x, n = 1) => x.toFixed(n).replace('.', ','), E_ = '\u00a0';
const FARBE = { Rot: '#ff5a48', Gelb: '#ffd21f', Grün: '#3fd066', Blau: '#5b9bff', Violett: '#b07bff' }, GOLD = '#ffc52e', WEISS = '#cfe0ff';
const ton = new Ton(); let S, z = 'intro', auf = 0, offen = false, buch = [], marken = {}, farbe = 'Blau', wach = 9, satzT = 0, gemessen = null, lart = 'schirm', gefunden = false, plan = [], uhr = 0, lupeAb = 0;
const q = { nr: 0, stufe: 'neu', wahl: null };
let auto = null;                                                    // automatische Messreihe: { art, liste, i }
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) { document.body.classList.add('museum'); $('intro').hidden = true; }      // liegt im Museum über dem Raum „Newtons Zimmer“, siehe unten
const lade = n => new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja(i)); i.onerror = () => nein(new Error(n)); i.src = window.BILDER?.[n] || ORDNER + n; });

// ---------- Bedienteile ----------
const EM = P.EMIN / G, abstand = () => S.xs - PX;                  // Abstand Prisma zum Schirm in m
$('farben').innerHTML = P.FARBEN.map(([n]) => `<button data-f="${n}" style="--c:${FARBE[n]}">${n}</button>`).join('');
function satz(t, d = 3.2) { if (t && !($('karte').hidden && $('heft').hidden)) return; $('satz').textContent = t; $('satz').classList.toggle('da', !!t); satzT = d; }
function zeigeWahl() {
  for (const b of $('aufbau').children) b.setAttribute('aria-pressed', +b.dataset.a === auf); for (const b of $('farben').children) b.setAttribute('aria-pressed', b.dataset.f === farbe);
  $('eins').hidden = auf !== 1; $('farben').hidden = auf !== 2; $('los').textContent = offen ? auf === 2 ? 'Farbe markieren' : 'Messen' : 'Loch öffnen'; if (S) { $('am').textContent = komma(abstand()) + E_ + 'm'; }
}
function klasse() { const c = document.body.classList; c.toggle('idle', z === 'intro'); c.toggle('auto', !!auto); $('live').hidden = !auto; c.toggle('tafelauf', !$('karte').hidden || !$('heft').hidden); platz(); wach = 3; }
let frei = null;
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(52, h * .12), f = { x: 0, y: o, w, h: h - o };
  const t = [$('karte'), $('heft')].find(x => !x.hidden) || (auto ? $('live') : z === 'intro' ? $('in') : $('unten'));
  if (t) { const r = t.getBoundingClientRect(); if (r.width > w * .72 || (z !== 'intro' && t.id !== 'karte' && t.id !== 'heft' && t.id !== 'live' && h > 520)) f.h = max(120, r.top - o); else if (z !== 'intro') f.w = max(180, r.left); else f.h = max(150, r.top - o); }
  frei = f; $('satz').style.bottom = h - f.y - f.h + 12 + 'px'; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); wach = 3;
}
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; ziel(); });

// ---------- Blick ----------
let blickAuf = 'anfang'; const breit = () => frei.w > frei.h * 1.3, hoch = () => !breit() && innerWidth > 700;      // hoch: großer Bildschirm im Hochformat oder mit Tafel daneben
function ziel(sofort) {
  if (!S) return; const b = blickAuf;
  if (b === 'anfang') S.richte(-12, -6, 29, sofort); if (b === 'raum') breit() ? S.richte(6, -7, 33, sofort) : S.richte(0, hoch() ? -13 : -7, 36, sofort); if (b === 'fenster') S.blick(V(PX - .08, YS, 1.36), .46, sofort); if (b === 'brett') S.richte(-22, -13, 17, sofort, 1.7);
  if (b === 'bild') S.blick(V(S.xs, YS, 1.60), .50, sofort, 1.6); if (b === 'zwei') S.richte(37.6, -.5, 10.5, sofort, 1.7);
  if (b === 'schirm') { const o = S.auf3(V(S.xs, YS, 1.55)); S.richte(o.a - 14, -4, 24, sofort, 1.6); }
}
const schau = (w, sofort) => { blickAuf = w; S.heim = true; ziel(sofort); wach = 3; }, heimblick = () => schau(auf === 2 ? 'zwei' : auf === 0 ? offen ? 'brett' : 'anfang' : 'raum');

// ---------- Fahrten: Werte der Szene weich verändern ----------
const fahrten = new Map(); const fahre = (n, nach, dauer = 1, warte = 0) => fahrten.set(n, { von: null, nach, dauer, t: -warte });
function fahrt(dt) { let neu = false; for (const [n, f] of fahrten) { f.t += dt; if (f.t < 0) continue; f.von ??= S[n]; const k = min(1, f.t / f.dauer); S[n] = f.von + (f.nach - f.von) * k * k * (3 - 2 * k); if (k >= 1) fahrten.delete(n); neu = true; } return neu; }
const spaeter = (t, f, art) => { plan.push([uhr + t, f, art]); plan.sort((a, b) => a[0] - b[0]); };
const faehrt = (n, f) => { if (!n.some(x => fahrten.has(x))) return false; plan = plan.filter(x => x[2] !== 'gleich'); spaeter(.1, f, 'gleich'); return true; };      // Gerät ist noch in Bewegung: gleich noch einmal versuchen

// ---------- Versuch ----------
function oeffne() { if (offen || z !== 'bereit') return; ton.start(); offen = true; ton.klapp(); satz(''); fahre('dunkel', 1, 1.5); fahre('offen', 1, .6, .35); lupeAb = uhr + (auf ? 1 : 2.4); if (auf === 0) { schau('fenster'); spaeter(1.7, () => blickAuf === 'fenster' && heimblick()); } zeigeWahl(); platz(); if (auf === 0) spaeter(2.6, () => offen && auf === 0 && satz('Ein runder, weißer Fleck: das Bild der Sonne.', 4)); }
const winkel = f => einfallFuer(P.kVon(P.FARBEN.find(x => x[0] === f)[1]));
function stelle(a, blick = true) {
  if (z !== 'bereit') return; const vor = auf; auf = a; gemessen = null; lart = 'schirm';
  fahre('pw', a ? 1 : 0, vor && a ? .01 : 1.1); fahre('br', a ? 0 : 1, .5, a ? 0 : .6); fahre('zw', a === 2 ? 1 : 0, .7, a === 2 ? .2 : 0);
  if (a !== vor && offen) lupeAb = uhr + (a === 1 ? 3 : 1.2);      // erst der freie Blick auf den Fächer, dann die Lupe
  if (a === 1) { if (vor !== 1) { gefunden = false; fahre('xs', XMAX, .01); dreh(50, .8); } $('rs').value = 6.7; } if (a === 2) fahre('e', winkel(farbe), .9);
  if (vor !== a) ton.holz(); zeigeWahl(); platz(); if (blick) { heimblick(); if (a === 1 && offen && vor !== 1 && q.stufe !== 'mess') spaeter(2.8, () => auf === 1 && !gefunden && !auto && satz('Drehe das Prisma, bis das Bild am tiefsten steht.', 6)); }
}
function dreh(g, dauer = 0) { if (dauer) fahre('e', g * G, dauer); else { fahrten.delete('e'); S.e = g * G; S.neu = true; } $('rp').value = g; gemessen = null; }
const tief = () => abs(S.e / G - EM) < .8;
function rast() { if (auf !== 1) return; if (tief() && offen && !gefunden) { gefunden = true; dreh(EM, .15); ton.ping(740, .4, .1); satz('Hier steht das Bild am tiefsten. So maß auch Newton.', 4.5); } }
const wurf = b => (Math.random() + Math.random() + Math.random() - 1.5) * b;
function messen() {
  if (!offen) return oeffne(); if (z !== 'bereit') return; ton.start(); satz('');
  if (auf === 0) { gemessen = { art: 'brett', d: S.rohr * 100 }; ton.ping(880, .5, .1); schau('brett'); return; }
  if (auf === 2) return markiere(); if (faehrt(['xs', 'e'], () => auf === 1 && messen())) return;
  if (!tief()) { lart = 'prisma'; schau('bild'); satz('Drehe zuerst das Prisma, bis das Bild am tiefsten steht.', 5); $('rp').classList.add('hin'); setTimeout(() => $('rp').classList.remove('hin'), 1600); return; }
  const D = abstand(), w = P.bild(D), m = { D, l: round((w.l * 100 + wurf(.35)) * 10) / 10, b: round((w.b * 100 + wurf(.12)) * 10) / 10 }; lart = 'schirm'; buch = buch.filter(x => abs(x.D - D) > .04); buch.push(m); gemessen = { art: 'schirm', ...m }; ton.ping(880, .5, .1); if (auto) live(); else { nach(1); pruefeFrage(m); }
}
function waehle(f) { farbe = f; gemessen = null; fahre('e', winkel(f), .8); zeigeWahl(); ton.ping(300 + 90 * P.FARBEN.findIndex(x => x[0] === f), .25, .05); if (blickAuf !== 'zwei') schau('zwei'); }
function markiere() { if (faehrt(['e'], () => auf === 2 && markiere())) return; const l = P.FARBEN.find(x => x[0] === farbe)[1]; marken[farbe] = { x: S.xw - WANDX - .08, ab: P.prisma(P.EMIN, P.n(l)).d / G }; ton.ping(660, .4, .1); if (auto) live(); else nach(2); }
// ---------- Automatisch messen: fünf Abstände oder fünf Farben nacheinander ----------
function automatisch() {
  if (z !== 'bereit' || auto) return; ton.start(); zu(); satz(''); plan = []; const zwei = auf === 2; if (!offen) { oeffne(); plan = []; } if (!zwei && auf !== 1) stelle(1, false); const a = auto = zwei ? { art: 2, liste: P.FARBEN.map(x => x[0]), i: -1 } : { art: 1, liste: [6.7, 5.4, 4, 2.7, 1.35], i: -1 };
  if (zwei) marken = {}; else { dreh(EM, .9); gefunden = true; } lart = 'schirm'; $('live').querySelector('span').textContent = zwei ? 'Fünf Farben nacheinander' : 'Fünf Abstände nacheinander'; live(); klasse(); schau(zwei ? 'zwei' : 'raum'); spaeter(1.3, () => auto === a && naechste());
}
function naechste() {
  const a = auto; a.i++; const w = a.liste[a.i]; if (w === undefined) { spaeter(.7, () => { if (auto !== a) return; autoEnde(); if (q.stufe === 'auto') { q.stufe = 'neu'; urteil(true); } else heft(); }); return; } gemessen = null;
  if (a.art === 2) { waehle(w); spaeter(1.0, () => auto === a && markiere()); spaeter(1.6, () => auto === a && naechste()); } else { schiebe(w, a.i ? 1.1 : .1); spaeter(a.i ? 1.35 : .4, () => auto === a && messen()); spaeter(a.i ? 2.1 : 1.2, () => auto === a && naechste()); }
}
function autoEnde() { auto = null; plan = []; zeigeWahl(); klasse(); heimblick(); }
const anhalten = () => { if (!auto) return; if (q.stufe === 'auto') q.stufe = 'neu'; autoEnde(); };
function schiebe(D, dauer = 0) { const x = min(XMAX, max(XMIN, PX + D)); if (dauer) { fahre('xs', x, dauer); ton.schieb(dauer); } else { fahrten.delete('xs'); S.xs = x; S.neu = true; } $('rs').value = D; gemessen = null; }
const live = () => { $('lg').innerHTML = auto?.art === 2 ? tabelle2() : graph(334, 206, buch[buch.length - 1]); };

// ---------- Schilder und Lupe ----------
const dk = document.createElement('div'); dk.className = 'sch kugel'; dk.hidden = true; $('schilder').append(dk); const setz = (d, p, my = 0) => { d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
function beschrifte() { const p = S.punkt(ORT.loch); dk.hidden = !(z === 'bereit' && !offen && p.da && p.y < frei.y + frei.h - 24 && $('karte').hidden && $('heft').hidden); if (!dk.hidden) setz(dk, p); $('am').textContent = komma(abstand()) + E_ + 'm'; }
let lupS = '', lupO = null;
function lupe(dt) {                                                   // zeigt den Schirm gerade von vorn oder das Prisma aus der Nähe
  const da = z === 'bereit' && offen && uhr >= lupeAb && ($('karte').hidden && $('heft').hidden || innerWidth > 900), L = $('lupe'); if (L.hidden === da) L.hidden = !da; if (!da) { S.lupe = null; lupS = ''; lupO = null; return; }
  const art = auf === 0 ? 'brett' : auf === 2 ? 'wand' : lart, eng = art === 'schirm' && blickAuf === 'raum' && !breit(), H = min(frei.h * (eng && hoch() ? .42 : .60), innerHeight * .42), gross = min(innerWidth, 1100) / 360, W = min(frei.w * .5, 128 * min(1.5, gross));
  const [w, h] = (art === 'schirm' ? [min(W * .92, H * .52), H] : art === 'wand' ? (b => [b, b * .5])(min(frei.w * .56, 300, frei.h * .56)) : [min(W * 1.12, H), min(W * 1.12, H)]).map(round), rand = innerWidth > 700 ? 30 : 14, ort = [art === 'brett' || eng && !hoch() ? frei.w - w - rand : rand, eng && hoch() ? frei.y + frei.h - h - 64 : frei.y + 8], f = lupO && lupO.art === art ? 1 - exp(-dt * 7) : 1; lupO = { art, x: f < 1 ? lupO.x + (ort[0] - lupO.x) * f : ort[0], y: f < 1 ? lupO.y + (ort[1] - lupO.y) * f : ort[1] }; const x = round(lupO.x), y = round(lupO.y);      // so bleiben Loch, Strahl und Prisma frei: auf dem Handy rechts, sonst neben einer Tafel links unten
  S.lupe = { art, x, y, w, h }; let ho = .5, bo, mi = [0, 0], s = '';
  if (art === 'schirm') { const w_ = P.bild(abstand(), S.e), X = S.aus, D = S.xs - X.x; mi = [0, X.y - 1.62 + D * (tan(w_.u) + tan(w_.o)) / 2]; bo = ho * w / h; S.lupenbild('schirm', bo, ho, mi);
    const c = h / (ho * 100), lo = h / 2 + w_.l * 50 * c, hi = h / 2 - w_.l * 50 * c, r = w / 2 + w_.b * 50 * c + 6; for (let i = 0; i <= 45; i += 5) { const Y = lo - i * c; if (Y > 6) s += `<path d="M${w} ${Y}h-${i % 10 ? 7 : 13}"/>` + (i % 10 ? '' : `<text x="${w - 16}" y="${min(h - 4, Y + 5)}" text-anchor="end">${i}</text>`); }
    if (gemessen?.art === 'schirm') s += `<g class="m"><path d="M6 ${lo}H${r}M6 ${hi}H${r}M${w / 2 - w_.b * 50 * c} ${hi - 16}v10m0 -5H${w / 2 + w_.b * 50 * c}m0 -5v10"/></g>`; }
  else if (art === 'brett') { ho = bo = .10; S.lupenbild('brett', bo, ho, mi); const c = w / 10; for (let i = 0; i <= 10; i++) s += `<path d="M${i * c} ${h}v-${i % 5 ? 7 : 13}"/>`; if (gemessen?.art === 'brett') s += `<g class="m"><path d="M${w / 2 - gemessen.d / 2 * c} ${h * .18}V${h * .82}M${w / 2 + gemessen.d / 2 * c} ${h * .18}V${h * .82}"/></g>`; }
  else if (art === 'wand') { bo = .34; ho = .17; mi = [-.008, -.030]; S.lupenbild('wand', bo, ho, mi); const c = w / bo; for (const n in marken) { const X = w / 2 + (marken[n].x - mi[0]) * c; s += `<path d="M${X} ${h * .43}V${h * .56}" style="stroke:${FARBE[n]};stroke-width:3"/><text x="${X}" y="${h * .56 + (['Gelb', 'Blau'].includes(n) ? 31 : 16)}" text-anchor="middle" style="fill:${FARBE[n]}">${n}</text>`; } }
  const t = art === 'schirm' ? gemessen ? `<b>${komma(gemessen.l)}</b> cm lang<br><b>${komma(gemessen.b)}</b> cm breit` : 'Schirm in cm' : art === 'brett' ? gemessen ? `<b>${komma(gemessen.d)}</b> cm` : 'Fleck in cm' : art === 'wand' ? 'Papier an der Wand' : 'Prisma', k = [art, x, y, w, h, s, t].join();
  if (k !== lupS) { lupS = k; Object.assign(L.style, { left: x - 3 + 'px', top: y - 3 + 'px', width: w + 6 + 'px', height: h + 6 + 'px' }); L.firstElementChild.setAttribute('viewBox', `0 0 ${w} ${h}`); L.firstElementChild.innerHTML = s; L.lastElementChild.innerHTML = t; }
}

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (fahrten.size || plan.length || offen) wach = 2; wach -= dt; if (wach < 0 || !S) return; bewege(dt); S.male(); beschrifte(); }
function bewege(dt) {
  uhr += dt; while (plan.length && plan[0][0] <= uhr) plan.shift()[1](); const zieht = fahrten.has('xs'); if (fahrt(dt) || S.neu) { S.neu = false; S.setze(); if (zieht || blickAuf === 'bild') ziel(); if (zieht) $('rs').value = abstand(); }
  if (S.heim) { const k = exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k; lupe(dt); S.schritt(dt, 3.4); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Umschauen mit Fingern oder Maus ----------
const ptr = new Map(); let pz = 0, weg = 0; const cv = $('gl'), gpp = () => 2 * min(60, S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; weg = 0; });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || !S) return; const n = [e.clientX, e.clientY]; weg += abs(n[0] - p[0]) + abs(n[1] - p[1]); if (ptr.size === 1) { const g = min(.35, gpp()); S.dreh.a -= (n[0] - p[0]) * g; S.dreh.b = max(-80 - S.sicht.b, min(80 - S.sicht.b, S.dreh.b + (n[1] - p[1]) * g)); S.heim = false; } ptr.set(e.pointerId, n); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.4, min(6, S.dreh.z * d / pz)); S.heim = false; } pz = d; } wach = 3; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; if (n === 'pointerup' && weg < 8 && z === 'bereit' && !offen && $('karte').hidden && $('heft').hidden && performance.now() - seit > 300) { const p = S.punkt(ORT.loch); if (Math.hypot(p.x - e.clientX, p.y - e.clientY) < 40) oeffne(); } });
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S) return; S.dreh.z = max(.4, min(6, S.dreh.z * exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

// ---------- Tafeln ----------
let seit = 0, tippOrt = [0, 0];                                      // Der zweite Tipp eines Doppeltipps gilt nicht dem, was gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30; tippOrt = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(id, html) { satz(''); for (const t of ['karte', 'heft']) if (t !== id) $(t).hidden = true; const k = $(id); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); k.querySelector('.zu').onclick = zu; klasse(); return k; }
function zu() { $('karte').hidden = $('heft').hidden = true; seit = performance.now(); klasse(); if (S) ziel(); }
const danach = (t, stufe, f) => spaeter(t, () => { if (q.stufe !== stufe) return; if ($('heft').hidden) f(); else danach(.4, stufe, f); });      // Ein Urteil wartet, bis das Messbuch zu ist
const FRAGEN = [
  { f: 'Ohne Prisma ist der Fleck rund und weiß. Wie sieht er mit Prisma aus?', w: ['rund und bunt', 'länglich und bunt', 'länglich und weiß'], r: 1, tu: () => { if (!offen) oeffne(); if (auf !== 1) stelle(1); else schau('raum'); danach(4.2, 'mess', () => urteil(true)); },
    gut: () => 'Das Bild ist etwa fünfmal so lang wie breit. Newton schreibt, dass er einen runden Fleck erwartet hatte.' },
  { f: 'An der Wand ist das Bild rund 34\u00a0cm lang. Wie lang ist es auf halber Strecke?', w: ['rund 8 cm', 'rund 17 cm', 'rund 34 cm'], r: 1, mess: 3.35, tu: () => { if (!offen) oeffne(); if (auf !== 1) stelle(1); dreh(EM, .8); gefunden = true; schiebe(3.35, 1.6); schau('raum'); spaeter(1.8, () => satz('Miss nach!', 4)); },
    gut: g => `Gemessen: ${komma(g)}\u00a0cm. Halbe Strecke, halbe Länge: Das Licht läuft als gerader Fächer auseinander.` },
  { f: 'Auf das zweite Prisma fällt nur blaues Licht. Was kommt heraus?', w: ['alle Farben', 'nur Blau', 'weißes Licht'], r: 1, tu: () => { if (!offen) oeffne(); farbe = 'Blau'; if (auf !== 2) stelle(2); else waehle('Blau'); danach(4, 'mess', () => urteil(true)); },
    gut: () => 'Blau bleibt Blau. Das zweite Prisma macht keine neuen Farben.' },
  { f: 'Welche Farbe lenkt das zweite Prisma am stärksten ab?', w: ['Rot', 'Grün', 'Violett'], r: 2, tu: () => { if (auf !== 2) stelle(2); q.stufe = 'auto'; automatisch(); },
    gut: () => 'Violett wird am stärksten abgelenkt, Rot am schwächsten. Das ist bei beiden Prismen gleich.' },
  { f: 'Woher kommen also die Farben?', w: ['Das Prisma färbt das Licht.', 'Sie stecken schon im Sonnenlicht.', 'Sie entstehen auf dem Papier.'], r: 1,
    gut: () => 'Weißes Sonnenlicht ist eine Mischung. Das Prisma lenkt jede Farbe verschieden stark ab und trennt sie so.', schlecht: () => 'Denk an das zweite Prisma: Blau blieb Blau.' },
];
function frage() {
  const F = FRAGEN[q.nr]; if (!F) { q.nr = 0; q.stufe = 'neu'; return frage(); }
  q.stufe = 'wahl'; const k = tafel('karte', `<p class="f">${F.f}</p><div class="wahl">${F.w.map((t, i) => `<button data-i="${i}">${t}</button>`).join('')}</div>`);
  for (const b of k.querySelectorAll('[data-i]')) b.onclick = () => { q.wahl = +b.dataset.i; if (!F.tu) return urteil(q.wahl === F.r); q.stufe = 'mess'; plan = []; zu(); F.tu(); };
}
function urteil(gut, g) {
  const F = FRAGEN[q.nr], letzteF = q.nr === FRAGEN.length - 1, kopf = F.schlecht ? gut ? 'Richtig!' : 'Noch nicht.' : q.wahl === F.r ? 'Richtig vermutet!' : `Deine Vermutung war: ${F.w[q.wahl]}.`; q.stufe = 'neu'; satz('');
  const k = tafel('karte', `<h2>${kopf}</h2><p>${gut || !F.schlecht ? F.gut(g) : F.schlecht(g)}</p><div class="wahl"><button class="gold">${!gut && F.schlecht ? 'Noch einmal' : letzteF ? 'Zum Messbuch' : 'Nächste Frage'}</button></div>`);
  k.querySelector('.gold').onclick = () => { if (!gut && F.schlecht) return frage(); q.nr++; if (letzteF) { q.nr = 0; heft(1); } else frage(); };
}
function pruefeFrage(m) { const F = FRAGEN[q.nr]; if (q.stufe !== 'mess' || !F?.mess) return; if (abs(m.D - F.mess) > .2) { satz(`Stelle den Schirm auf etwa ${komma(F.mess)}\u00a0m.`, 4); return; } q.stufe = 'warte'; danach(1.6, 'warte', () => urteil(true, m.l)); }
// Messbuch: Länge und Breite des Bildes, vermindert um das Loch, über dem Abstand: zwei Geraden durch den Ursprung (Norbert, 26.12.2026: „dass man gleich sieht, aha, … das ist ein direkt proportionaler Zusammenhang“)
const LCM = P.LOCH * 100, steigung = s => buch.reduce((a, m) => a + m.D * (m[s] - LCM), 0) / buch.reduce((a, m) => a + m.D * m.D, 0);
function graph(w, h, neu) {
  const xm = 7.2, ym = 36, l = 30, r = w - 8, u = h - 36, o = 18, X = x => l + (r - l) * x / xm, Y = y => u - (u - o) * y / ym;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Länge und Breite des Bildes über dem Abstand vom Prisma"><g stroke="#2b3c78">`; for (const y of [10, 20, 30]) s += `<path d="M${l} ${Y(y)}H${r}"/>`; s += `</g><path d="M${l} ${o - 6}V${u}H${r}" fill="none" stroke="#c9d5f7" stroke-width="1.5"/>`;
  for (const y of [0, 10, 20, 30]) s += `<text x="${l - 6}" y="${Y(y) + 5}" text-anchor="end">${y}</text>`; for (let x = 1; x <= 7; x++) s += `<path d="M${X(x)} ${u}v4" stroke="#c9d5f7"/><text x="${X(x)}" y="${u + 17}" text-anchor="middle">${x}</text>`;
  s += `<text x="${r}" y="${h - 3}" text-anchor="end" class="ax">Abstand vom Prisma in m</text><text x="${l + 6}" y="${o - 4}" class="ax">in cm, ohne Loch</text>`;
  for (const [k, c] of [['l', GOLD], ['b', WEISS]]) { if (buch.length > 1) { const m = steigung(k); s += `<path d="M${X(0)} ${Y(0)}L${X(7)} ${Y(m * 7)}" stroke="${c}" stroke-width="2.4"/>`; } for (const m of buch) s += `<circle cx="${X(m.D).toFixed(1)}" cy="${Y(m[k] - LCM).toFixed(1)}" r="5" fill="${c}" stroke="#0d1a3a" stroke-width="1.5"/>`; if (neu) s += `<circle cx="${X(neu.D).toFixed(1)}" cy="${Y(neu[k] - LCM).toFixed(1)}" r="9.500" fill="none" stroke="#fff" stroke-width="2"/>`; }
  if (buch.length > 1) s += `<text x="${X(4.55)}" y="${Y(steigung('l') * 4.55) - 12}" text-anchor="end" style="fill:${GOLD};font-weight:600">Länge</text><text x="${X(4.6)}" y="${Y(steigung('b') * 4.6) - 9}" text-anchor="end" style="fill:${WEISS};font-weight:600">Breite</text>`; return s + '</svg>';
}
const tabelle2 = () => `<table class="t2"><tr><th>Farbe</th><th>Ablenkung</th><th>danach</th></tr>${P.FARBEN.map(([n]) => `<tr><td><i class="p" style="background:${FARBE[n]}"></i>${n}</td><td>${marken[n] ? komma(marken[n].ab) + '°' : ''}</td><td>${marken[n] ? n : ''}</td></tr>`).join('')}</table>`;
let seite = 1; const nach = n => !$('heft').hidden && seite === n && heft(n);      // offenes Messbuch zeigt eine Messung, die gerade erst fertig wird
function heft(tab = auf === 2 ? 2 : 1) {
  seite = tab; const da = tab === 2 ? Object.keys(marken).length : buch.length, viel = buch.length > 2, um = `<div class="reihe um" role="group" aria-label="Messbuch"><button data-t="1" aria-pressed="${tab === 1}">Ein Prisma</button><button data-t="2" aria-pressed="${tab === 2}">Zwei Prismen</button></div>`, knopf = `<div class="reihe tun"><button id="ba" class="gold">Automatisch messen</button>${da ? '<button id="bl">Neu beginnen</button>' : ''}</div>`;
  const reihen = [...buch].sort((a, b) => b.D - a.D);
  tafel('heft', tab === 2 ? um + (da ? tabelle2() + (da > 4 ? '<p><b>Jede Farbe bleibt, wie sie ist.</b> Rot wird am schwächsten abgelenkt, Violett am stärksten.</p>' : '<p>Markiere auch die übrigen Farben.</p>') : '<p>Hier steht, wohin das zweite Prisma jede Farbe lenkt.</p>') + knopf
    : `<div class="zw"><div>${um}<div id="hg">${buch.length ? graph(334, 190) : ''}</div>${buch.length ? `<p>${viel ? `Zwei Geraden durch den Ursprung: <b>Ohne das Loch (0,6${E_}cm) sind Länge und Breite direkt proportional zum Abstand.</b>` : 'Miss noch bei anderen Abständen. Wie liegen die Punkte?'}</p>` : '<p>Hier stehen deine Messungen. Miss bei verschiedenen Abständen oder automatisch.</p>'}</div><div>`
    + (buch.length ? `<table><tr><th>Abstand<br>in m</th><th>Länge<br>in cm</th><th>Breite<br>in cm</th><th>${br('Länge', 'Breite')}</th></tr>${reihen.map(m => `<tr><td>${komma(m.D, 2)}</td><td>${komma(m.l)}</td><td>${komma(m.b)}</td><td>${komma(m.l / m.b)}</td></tr>`).join('')}<tr class="n"><td>Newton 6,71</td><td>33,7</td><td>6,7</td><td>5,0</td></tr></table>${viel ? '' : `<small>Im Graphen ist das Loch (0,6${E_}cm) abgezogen. So rechnete auch Newton.</small>`}` : '') + knopf + '</div></div>');
  for (const b of $('heft').querySelectorAll('[data-t]')) b.onclick = () => heft(+b.dataset.t); $('ba').onclick = () => { const w = tab === 2 ? 2 : 1; if (auf !== w) { zu(); stelle(w, false); } automatisch(); }; if ($('bl')) $('bl').onclick = () => { plan = plan.filter(x => x[2] !== 'gleich'); if (tab === 2) marken = {}; else buch = []; gemessen = null; q.nr = 0; q.stufe = 'neu'; heft(tab); };
}
const BELEG = `<h2>Was ist belegt?</h2><ul><li><b>Belegt:</b> In einem Brief von 1672 beschreibt Newton das dunkle Zimmer, das Loch von ${br(1, 4)} Zoll (6 mm) im Fensterladen, das Prisma und das Farbbild an der Wand in 22 Fuß Abstand (6,7 m): 33,7${E_}cm lang und 6,7${E_}cm breit. Auch das zweite Prisma und zwei Bretter nennt er.</li><li><b>Unsicher:</b> Newton nennt Anfang 1666. Ob er in Woolsthorpe oder Cambridge war, ist nicht geklärt.</li><li><b>Angenommen:</b> Raum, Möbel, Halter, Stand der Sonne, Größe der Prismen und Bretter, weißes Brett, verschiebbarer Schirm, Lage des zweiten Prismas.</li><li><b>Vereinfacht:</b> Newtons erstes Brett fehlt, und auf das zweite Prisma fällt ein schmalerer Farbbereich.</li><li><b>Farben:</b> 1672 nennt Newton fünf Grundfarben: Rot, Gelb, Grün, Blau, Violett. In seinem Buch von 1704 sind es sieben.</li></ul>`;

// ---------- Anschlüsse ----------
$('aufbau').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.a !== auf) { ton.start(); plan = []; satz(''); if (q.stufe !== 'wahl') q.stufe = 'neu'; stelle(+b.dataset.a); } };
$('farben').onclick = e => { const b = e.target.closest('button'); if (b) { ton.start(); waehle(b.dataset.f); } };
$('rp').oninput = e => { if (z !== 'bereit') return; lart = 'prisma'; if (blickAuf !== 'bild') schau('bild'); dreh(+e.target.value); if (gefunden && !tief()) gefunden = false; }; $('rp').onchange = rast;
$('rs').oninput = e => { if (z !== 'bereit') return; lart = 'schirm'; if (blickAuf !== 'schirm') schau('schirm'); schiebe(+e.target.value); ton.schieb(.25); ziel(); };
$('los').onclick = messen; $('frage').onclick = frage; $('buch').onclick = () => heft(); $('auto').onclick = automatisch; $('halt').onclick = anhalten;
addEventListener('keydown', e => { if (e.code === 'Escape') { if (MUSEUM && $('karte').hidden && $('heft').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) anhalten(); else document.querySelector('.tafel:not([hidden]) .zu')?.click(); } });
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel('karte', BELEG).querySelector('.zu').onclick = () => { zu(); if (z === 'intro') $('intro').hidden = false; platz(); }; };
const beginn = () => { z = 'bereit'; seit = performance.now(); klasse(); schau('anfang'); satz('Mach es dunkel und lass die Sonne nur durch das Loch scheinen.', 6); wach = 8; };
$('go').onclick = () => { ton.start(); $('intro').hidden = true; beginn(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) anhalten(); wach = 3; });

// ---------- Im Museum ----------
// Das Museum lädt die Seite mit #museum unsichtbar über seinen Raum und blendet sie ein, sobald man den Versuch beginnt. Raum und Seite zeigen dasselbe Rundbild vom selben Augpunkt, der Blick wird übergeben: Man bleibt, wo man ist.
let laut = true;
function imMuseum(e) {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { seit = performance.now(); if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') beginn(); else schau('anfang'); wach = 8; focus(); }
  if (m.versuch === 'aus') { anhalten(); hell(); if (ton.an) { laut = false; ton.schalte(false); } }
}
function hell() { plan = []; satz(''); zu(); offen = false; auf = 0; gemessen = null; q.stufe = 'neu'; fahrten.clear(); Object.assign(S, { dunkel: 0, offen: 0, pw: 0, br: 1, zw: 0, xs: XMAX }); S.setze(); zeigeWahl(); platz(); wach = 3; }      // beim Verlassen ist es wieder hell, damit der Raum des Museums genau passt
if (MUSEUM) addEventListener('message', imMuseum);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht, schon beim Laden
const [rund, nah, tisch, zwei] = await Promise.all([lade(RUND.datei), NAH ? lade(NAH.datei) : null, lade(GERAET.tisch.datei), lade(GERAET.zwei.datei)]).catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; });
S = new Szene(cv, { rund: { img: rund }, nah: nah && { img: nah, feld: NAH.feld } }); S.bild('tisch', { img: tisch, feld: GERAET.tisch.feld }, 1); S.bild('zwei', { img: zwei, feld: GERAET.zwei.feld }); Object.assign(S, { pw: 0, br: 1, e: 50 * G }); S.setze(); cv.addEventListener('webglcontextrestored', () => { S.spiegel(); wach = 3; });
zeigeWahl(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
$('go').disabled = false; $('go').textContent = 'Experimentieren'; platz(); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
