/* Fliegen nur mit den Fingern (Norbert, 26.12.2026: „immer auf Fliegen stellen … Da bräuchte es eigentlich keine Knöpfe mehr“).
   Ein Finger schaut in alle Richtungen. Zwei Finger auseinander und zusammen fliegen vor und zurück, auf die Stelle zwischen den Fingern zu;
   zwei Finger gemeinsam geschoben fliegen seitwärts, hoch und runter. Das Bild klebt dabei an den Fingern, wie bei einer Landkarte.
   Am Computer: Ziehen = umschauen, Mausrad = vor und zurück (auf den Zeiger zu), rechte oder mittlere Maustaste = schieben, dazu die Tasten.
   Jede Bewegung wird nur als Unterschied zum letzten Ort des Fingers gerechnet: Aufsetzen und Abheben lässt das Bild nie springen.
   Die Welt drumherum kommt von außen herein:
     an() darf gesteuert werden · greif() der Finger übernimmt (bricht eine Fahrt von selbst ab; false: jetzt nicht) · fass() Berührung fängt einen Fall ab (true: gilt nicht als Tippen)
     dreh(gier, nick) · blick(v) Blickrichtung · weite(o, r, max) freie Strecke von o in Richtung r in m · mass() { nah, fern, seit } Grenzen für die Strecke, auf die sich eine Geste bezieht
     geh(v) bewegt mit allen Hindernissen, liefert den wirklichen Weg in m · tasten Menge gedrückter Tasten · tempo() m/s für die Tasten · tipp(x, y) */
import * as THREE from '../saturn-v/lib/three.module.min.js';
const WEICH = .04, AUS_WEG = .26, AUS_BLICK = .2;      // s: Glätten unter dem Finger, Ausgleiten nach dem Loslassen (Bewegung, Blick)
const RUHIG = 6, RUHE_REST = 14, NACHLAUF = 250;       // px: so weit darf ein Finger beim Tippen wackeln; so weit muss der zweite, noch liegende Finger wandern, bis er umschaut. ms: so lange nach dem Abheben des anderen zählt sein Nachlaufen nicht
const RAND = 140, ZUSAMMEN = 350;      // px, ms: Von zwei Fingern, die fast zugleich aufsetzen, darf einer knapp neben dem Bild liegen
const LUFT = .34;                      // m: Heranziehen endet so weit vor dem, was unter den Fingern liegt, statt daran vorbeizurutschen
const GRIFF = 1.12;                    // Umschauen: 1 = das Bild klebt genau am Finger
const OBEN = new THREE.Vector3(0, 1, 0), klemm = (x, a, b) => Math.min(b, Math.max(a, x));

export function fingerflug(el, kamera, o) {
  const V = () => new THREE.Vector3(), F = new Map(), weg = V(), gleit = V(), lauf = V(), soll = V(), v = V(), vor = V(), re = V(), ob = V(), strahl = V(), richt = V();
  const dreh = { g: 0, n: 0 }, dgleit = { g: 0, n: 0 };
  let tau = WEICH, art = null, tippbar = false, maus = false, t0 = 0, x0 = 0, y0 = 0, mx = 0, my = 0, spreiz = 0, tiefe = 5, spur = [];
  const achsen = () => { o.blick(vor); re.crossVectors(vor, OBEN).normalize(); ob.crossVectors(re, vor); };
  const jePx = () => 2 * Math.tan(kamera.fov * Math.PI / 360) / el.clientHeight;      // Bildhöhe in 1 m Tiefe, je Bildpunkt
  const halt = () => { weg.set(0, 0, 0); gleit.set(0, 0, 0); dreh.g = dreh.n = dgleit.g = dgleit.n = 0; spur = []; };
  /* Strahl durch einen Bildpunkt, 1 m tief ins Bild; und die Tiefe dessen, was dort zu sehen ist */
  const richte = (x, y) => { const r = el.getBoundingClientRect(), k = jePx(); achsen(); return strahl.copy(vor).addScaledVector(re, (x - r.left - r.width / 2) * k).addScaledVector(ob, -(y - r.top - r.height / 2) * k); };
  const miss = (x, y) => { const m = o.mass(), l = richte(x, y).length(); tiefe = klemm(o.weite(kamera.position, v.copy(strahl).divideScalar(l), m.fern * l) / l, m.nah, m.fern); };
  const merke = (t, a, g = 0, n = 0) => { spur.push([t, a.x, a.y, a.z, g, n]); while (spur.length > 1 && t - spur[0][0] > 90) spur.shift(); };
  function schau(dx, dy, t) { const k = jePx() * GRIFF; dreh.g += dx * k; dreh.n += dy * k; merke(t, v.set(0, 0, 0), dx * k, dy * k); }
  function schieb(dx, dy, ziel = v.set(0, 0, 0)) { achsen(); const k = jePx() * Math.min(tiefe, o.mass().seit); return ziel.addScaledVector(re, -dx * k).addScaledVector(ob, dy * k); }
  function naeher(x, y, faktor, ziel) { const m = o.mass(), l = richte(x, y).length(); let s = tiefe * (1 - 1 / faktor);
    if (s > 0) { const w = o.weite(kamera.position, v.copy(strahl).divideScalar(l), m.fern * l); s = Math.min(s, Math.max(0, w - LUFT - (weg.dot(strahl) + (ziel === weg ? 0 : ziel.dot(strahl))) / l) / l); }
    ziel.addScaledVector(strahl, s); tiefe = klemm(tiefe - s, m.nah, m.fern); return ziel; }
  const paar = () => { const [a, b] = F.values(); return [(a.x + b.x) / 2, (a.y + b.y) / 2, Math.max(28, Math.hypot(a.x - b.x, a.y - b.y))]; };
  const zuZweit = () => { art = 'zwei'; spur = []; [mx, my, spreiz] = paar(); miss(mx, my); };
  /* Schwung beim Loslassen aus den letzten Augenblicken; wer vor dem Abheben innehält, bleibt stehen */
  function auslaufen(t) { const n = spur.length; if (n > 1 && t - spur[n - 1][0] < 55) { const s = [0, 0, 0, 0, 0]; for (let i = 1; i < n; i++) for (let k = 0; k < 5; k++) s[k] += spur[i][k + 1]; const f = 1000 / Math.max(24, spur[n - 1][0] - spur[0][0]), fb = f * AUS_BLICK;
      gleit.add(weg).add(v.set(s[0], s[1], s[2]).multiplyScalar(f * AUS_WEG).clampLength(0, tiefe * .4)); weg.set(0, 0, 0); dgleit.g += dreh.g + klemm(s[3] * fb, -1.1, 1.1); dgleit.n += dreh.n + klemm(s[4] * fb, -.6, .6); dreh.g = dreh.n = 0;
      const l = gleit.length(); if (l > .02) gleit.clampLength(0, Math.max(0, Math.min(l, o.weite(kamera.position, v.copy(gleit).divideScalar(l), l + LUFT + .1) - LUFT))); } spur = []; }

  const runter = e => { if (!o.an() || e.button > 2) return; const schwung = gleit.length() > .12 || Math.abs(dgleit.g) + Math.abs(dgleit.n) > .06; halt(); tau = WEICH; const gefangen = !!o.fass?.();
    F.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (e.target === el) try { el.setPointerCapture(e.pointerId); } catch (x) { /* Finger schon wieder weg */ }
    if (F.size === 1) { maus = e.pointerType === 'mouse'; tippbar = !schwung && !gefangen && !e.button; t0 = e.timeStamp; x0 = e.clientX; y0 = e.clientY; art = maus && e.button ? 'schieb' : 'warte'; if (art === 'schieb') miss(x0, y0); if (!maus && neben && e.timeStamp - neben.t < ZUSAMMEN) { F.set(neben.id, neben); neben = null; } }
    if (F.size > 1) { tippbar = false; if (F.size === 2) zuZweit(); } };
  el.addEventListener('pointerdown', runter);
  const zieh = e => { const f = F.get(e.pointerId); if (!f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; if (!dx && !dy) return;
    if (!o.an()) { F.clear(); halt(); art = null; tippbar = false; return; }
    if (art === 'ruht' && e.timeStamp - t0 < NACHLAUF) { x0 = e.clientX; y0 = e.clientY; return; }
    if (art === 'warte' || art === 'ruht') { const X = e.clientX - x0, Y = e.clientY - y0, l = Math.hypot(X, Y), rand = art === 'ruht' ? RUHE_REST : RUHIG; if (l <= rand) return; tippbar = false; if (!o.greif()) return;
      art = 'schau'; tau = WEICH; spur = [[art === 'ruht' ? e.timeStamp : t0, 0, 0, 0, 0, 0]]; schau(X * (1 - rand / l), Y * (1 - rand / l), e.timeStamp); return; }      // was über das Wackeln hinausgeht, zählt sofort: Bei wenigen Bildern je Sekunde ist ein schneller Wisch ein einziger Schritt
    if (!o.greif()) { if (art === 'zwei' && F.size > 1) [mx, my, spreiz] = paar(); return; }
    tau = WEICH;
    if (art === 'schau') schau(dx, dy, e.timeStamp);
    else if (art === 'schieb') { tippbar = false; weg.add(schieb(dx, dy)); }
    else if (art === 'zwei') { const [x, y, d] = paar(), a = schieb(x - mx, y - my, soll.set(0, 0, 0)); naeher(x, y, d / spreiz, a); mx = x; my = y; spreiz = d; weg.add(a); merke(e.timeStamp, a); } };
  el.addEventListener('pointermove', zieh);
  const hoch = (e, echt) => { if (!F.delete(e.pointerId)) return; const t = e.timeStamp;
    if (F.size > 1) { zuZweit(); return; }
    if (echt && !maus && (art === 'schau' || art === 'zwei')) auslaufen(t);
    if (F.size === 1) { const r = [...F.values()][0]; art = 'ruht'; t0 = t; x0 = r.x; y0 = r.y; spur = []; return; }
    art = null; if (echt && tippbar && (maus || t - t0 < 700)) { tippbar = false; o.tipp(e.clientX, e.clientY); } };
  el.addEventListener('pointerup', e => hoch(e, true)); for (const n of ['pointercancel', 'lostpointercapture']) el.addEventListener(n, e => hoch(e, false));
  /* Zum Zusammenziehen setzt man die Finger weit auseinander an, der untere liegt dann leicht schon neben dem Bild: Er zählt mit, wenn beide fast zugleich aufsetzen */
  let neben = null; const draussen = f => e => { if (e.pointerType === 'touch' && e.target !== el) f(e); }, amRand = e => { const r = el.getBoundingClientRect(); return e.clientY > r.top - RAND && e.clientY < r.bottom + RAND && e.clientX > r.left - RAND && e.clientX < r.right + RAND; };
  document.addEventListener('pointerdown', draussen(e => { if (!amRand(e)) return; if (F.size === 1 && !maus && e.timeStamp - t0 < ZUSAMMEN) runter(e); else if (!F.size) neben = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp }; }), true);
  document.addEventListener('pointermove', draussen(e => { if (neben && neben.id === e.pointerId) { neben.x = e.clientX; neben.y = e.clientY; } else zieh(e); }), true);
  for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, draussen(e => { if (neben && neben.id === e.pointerId) neben = null; hoch(e, n === 'pointerup'); }), true);
  el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); if (!o.an()) return; e.preventDefault(); if (!o.greif()) return; const z = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 300 : 1, dy = klemm(e.deltaY * z, -160, 160), dx = klemm(e.deltaX * z, -160, 160); gleit.set(0, 0, 0); tau = .09; miss(e.clientX, e.clientY);
    if (dy) naeher(e.clientX, e.clientY, Math.exp(-dy * (e.ctrlKey ? .009 : .0018)), weg); if (dx) weg.add(schieb(-dx * .6, 0)); }, { passive: false });      // mit Strg: zwei Finger auf dem Tastfeld des Laptops

  /* einmal je Bild */
  function schritt(dt) { const t = o.tasten, x = (...k) => k.some(q => t.has(q)) ? 1 : 0, k = 1 - Math.exp(-dt / tau), kg = 1 - Math.exp(-dt / AUS_WEG), kb = 1 - Math.exp(-dt / AUS_BLICK), kt = 1 - Math.exp(-dt / .11);
    let g = dreh.g * k, n = dreh.n * k; dreh.g -= g; dreh.n -= n; const g2 = dgleit.g * kb, n2 = dgleit.n * kb; dgleit.g -= g2; dgleit.n -= n2; g += g2 + tg(dt, kt); n += n2 + tn(dt, kt); if (Math.abs(g) + Math.abs(n) > 1e-6) o.dreh(g, n);
    achsen(); soll.set(0, 0, 0).addScaledVector(vor, x('w', 'arrowup') - x('s', 'arrowdown')).addScaledVector(re, x('d') - x('a')); soll.y += x('e', ' ') - x('q', 'shift'); if (soll.lengthSq() > 1) soll.normalize(); if (soll.lengthSq()) soll.multiplyScalar(o.tempo()); lauf.lerp(soll, kt); if (lauf.lengthSq() < 1e-5 && !soll.lengthSq()) lauf.set(0, 0, 0);
    v.copy(weg).multiplyScalar(k); soll.copy(gleit).multiplyScalar(kg); const l = richt.copy(v).add(soll).addScaledVector(lauf, dt).length(); if (l < 2e-5) { if (!F.size) weg.set(0, 0, 0); gleit.set(0, 0, 0); return; }
    const teil = Math.min(1, 5 / l); weg.addScaledVector(v, -teil); gleit.addScaledVector(soll, -teil);      // höchstens 5 m je Bild; was übrig bleibt, kommt in den nächsten Bildern nach
    if (o.geh(richt.multiplyScalar(teil)) < l * teil * .25) gleit.set(0, 0, 0); }      // vor einer Wand endet das Ausgleiten
  let vg = 0, vn = 0; const x1 = (...k) => k.some(q => o.tasten.has(q)) ? 1 : 0;      // Tasten: drehen und hoch- oder hinunterschauen, weich an und aus
  const tg = (dt, k) => (vg += ((x1('arrowleft') - x1('arrowright')) * 1.5 - vg) * k, Math.abs(vg) < 1e-3 ? 0 : vg * dt), tn = (dt, k) => (vn += ((x1('pageup') - x1('pagedown')) * 1.1 - vn) * k, Math.abs(vn) < 1e-3 ? 0 : vn * dt);
  return { schritt, halt: () => { halt(); lauf.set(0, 0, 0); vg = vn = 0; F.clear(); art = null; tippbar = false; }, stoss: w => gleit.addScaledVector(w, AUS_WEG), stand: () => ({ art, finger: F.size, tiefe, weg: weg.length(), gleit: gleit.length(), dreh: Math.abs(dreh.g) + Math.abs(dreh.n) + Math.abs(dgleit.g) + Math.abs(dgleit.n) }) };
}
