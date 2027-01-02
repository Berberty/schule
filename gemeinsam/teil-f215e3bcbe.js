'use strict';/*teil*/

/* ===================== Papierschichten (22.12.2026, Norbert: „Bitte alles als Papierschichtenschnitt umbauen“) =====================
   Jedes Bild wird zu Lagen aus farbigem Papier: einfarbige Papiere statt Verläufen, weicher Schatten unter jeder Lage,
   Papierkorn, Licht aus der Mitte wie in einem Leuchtkasten; Menschen werden Silhouetten (Farbe des Gewands, Zierstücke wie
   Maske, Krone, Kranz bleiben als Akzent). Ferne Lagen (Hügel, Berge) verschieben sich langsam gegeneinander wie bei einer
   Kamerafahrt. Die Szenen selbst bleiben unverändert; diese Schicht bearbeitet sie, sobald sie gezeichnet sind.
   Originalzeichnungen (Bilder, z. B. Wilhelm Busch) werden nicht verändert. */
const PPS = 'http://www.w3.org/2000/svg';
const PP_RUHIG = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function ppRGB(c) {
  if (!c) return null; c = String(c).trim().toLowerCase();
  let m = c.match(/^#([0-9a-f]{3})$/); if (m) return [...m[1]].map(h => parseInt(h + h, 16)).concat(1);
  m = c.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/); if (m) return [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)).concat(m[2] ? parseInt(m[2], 16) / 255 : 1);
  m = c.match(/^rgba?\(([^)]+)\)$/); if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  const N = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] }; return N[c] || null;
}
const ppHex = a => '#' + a.slice(0, 3).map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const ppMix = (a, b, t) => { const x = ppRGB(a), y = ppRGB(b); return x && y ? ppHex(x.map((v, i) => v + (y[i] - v) * t)) : a; };
/* gemeinsame Filter, Muster und Lichter in einem unsichtbaren SVG der Seite */
let PP_DEFS = null;
function ppDefs() {
  if (PP_DEFS && PP_DEFS.isConnected) return; if (!document.body) return;
  const korn = (() => { try { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createImageData(128, 128);
    for (let i = 0; i < d.data.length; i += 4) { const r = Math.random(), hell = r > .5; d.data[i] = d.data[i + 1] = d.data[i + 2] = hell ? 255 : 30; d.data[i + 3] = Math.round(Math.abs(r - .5) * 2 * 24); }
    x.putImageData(d, 0, 0); for (let k = 0; k < 70; k++) { x.strokeStyle = Math.random() < .5 ? 'rgba(255,255,255,.10)' : 'rgba(20,16,30,.10)'; x.lineWidth = .6; x.beginPath(); const a = Math.random() * 128, b = Math.random() * 128, w = Math.random() * Math.PI; x.moveTo(a, b); x.lineTo(a + Math.cos(w) * 9, b + Math.sin(w) * 9); x.stroke(); }
    return c.toDataURL('image/png'); } catch (e) { return ''; } })();
  const s = document.createElementNS(PPS, 'svg'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  s.innerHTML = `<defs>
    <filter id="pp-d" filterUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5"/><feOffset dy="2.8" result="o"/><feFlood flood-color="#05040e" flood-opacity=".5"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="pp-t" filterUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".7"/><feOffset dy=".9" result="o"/><feFlood flood-color="#05040e" flood-opacity=".55"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="pp-l" cx=".5" cy=".46" r=".62"><stop offset="0" stop-color="#fff4dc" stop-opacity=".16"/><stop offset=".55" stop-color="#fff4dc" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
    ${korn ? `<pattern id="pp-k" patternUnits="userSpaceOnUse" width="128" height="128"><image href="${korn}" width="128" height="128"/></pattern>` : ''}</defs>`;
  document.body.append(s); PP_DEFS = s;
}
/* Verläufe werden einfarbige Papiere; Lichter (durchscheinende Verläufe) bleiben */
function ppFlach(root) {
  root.querySelectorAll('linearGradient,radialGradient').forEach(g => {
    if (g.ppFlach || g.closest('[aria-hidden="true"]') === PP_DEFS) return; g.ppFlach = 1;
    const st = [...g.querySelectorAll('stop')]; if (st.length < 2) return;
    const op = st.map(s => parseFloat(s.getAttribute('stop-opacity') ?? (s.style.stopOpacity || 1)));
    if (op.some(o => o < .85)) return;
    const cs = st.map(s => ppRGB(s.getAttribute('stop-color') || s.style.stopColor)).filter(Boolean); if (!cs.length) return;
    const m = ppHex([0, 1, 2].map(i => cs.reduce((a, c) => a + c[i], 0) / cs.length));
    st.forEach(s => { s.setAttribute('stop-color', m); s.style.stopColor = ''; });
  });
}
/* Menschen als Silhouetten: alles in der Farbe des Gewands, nur Zierstücke behalten ihre Farbe */
function ppSilhouette(g, o = {}) {
  const sil = o.sil || ppMix(o.kleid || '#c8503a', '#14112a', .34), keep = new Set([o.krone, o.kranz, o.busch || (o.helm ? '#b8302a' : null), o.maske ? (typeof o.maske === 'string' ? o.maske : '#efe4cc') : null].filter(Boolean).map(c => String(c).toLowerCase()));
  ppHaende(g, sil, !!o.halten); ppFuesse(g, sil);
  const alle = [g, ...g.querySelectorAll('*')];
  alle.forEach(e => {
    if (e.closest && e.closest('.pp-keep')) return;
    const f = e.getAttribute && e.getAttribute('fill'), k = e.getAttribute && e.getAttribute('stroke');
    if (f && f !== 'none' && !/^url/.test(f)) { if (keep.has(f.toLowerCase())) return; const c = ppRGB(f); if (c && c[3] < .95) e.setAttribute('fill-opacity', 0); else e.setAttribute('fill', sil); }
    else if (f && /^url/.test(f)) e.setAttribute('fill', sil);
    if (k && k !== 'none') { const c = ppRGB(k); if (c && c[3] < .95) e.setAttribute('stroke-opacity', 0); else e.setAttribute('stroke', sil); }
    if (e.style) { if (e.style.fill && e.style.fill !== 'none') e.style.fill = sil; if (e.style.stroke && e.style.stroke !== 'none') e.style.stroke = sil; }
  });
  if (!g.getAttribute('fill')) g.setAttribute('fill', sil);
  g.classList.add('pp-fig');
}
/* Hände der Silhouetten: fertiger Baustein HAND (schule-quellen/gemeinsam/hand, Anleitung Abschnitt 13) statt der farbigen Hand.
   Die Handgruppen der Figur behalten ihre Lage (Handgelenk, Richtung des Unterarms); darin liegen die Finger entlang +y. */
/* Füße der Silhouetten (Seitenansicht): fertiger Baustein FUSS (schule-quellen/gemeinsam/fuss, claude/scherenschnitt-haende-und-fuesse.md) statt der Sandale.
   Knöchel so tief, dass die Sohle auf dem Boden (y = 0) steht; vorderer Fuß Außenseite, hinterer Innenseite; Übergang folgt dem Unterschenkel (data-knie). */
function ppFuesse(g, farbe) {
  if (typeof FUSS === 'undefined') return;
  const L = 15;
  g.querySelectorAll('.fk-fuss').forEach(s => { const w = (+s.dataset.knie || -90) * Math.PI / 180, y = -7 * L / 31.6, x = Math.abs(Math.sin(w)) > .2 ? (5.5 + y) * Math.cos(w) / Math.sin(w) : 0;   // Knöchel auf der Achse des Unterschenkels (Gelenk der Figur bei y = −5.5)
    s.innerHTML = FUSS.svg({ x: +x.toFixed(2), y, laenge: L, innen: s.classList.contains('fk-hinten'), stellung: 'flach', schenkel: w * 180 / Math.PI, farbe }); });
}
function ppHaende(g, farbe, halten) {
  if (typeof HAND === 'undefined') return;
  const L = +g.getAttribute('data-pp-hand') || 12.2, hand = (o) => HAND.svg(Object.assign({ x: 0, y: -0.8, winkel: 90, laenge: L, farbe }, o));
  g.querySelectorAll('.fk-hand').forEach(h => {   // Seitenansicht: locker und geöffnet
    const r = h.querySelector('.fk-rel'), o = h.querySelector('.fk-open');
    if (r) r.innerHTML = hand(halten ? { zu: true } : { offen: 0 }); if (o) o.innerHTML = hand(halten ? { zu: true } : { offen: 1 });   // halten: 1 an figur() = Hand umschließt Stab, Speer, Fackel, Faden
  });
  g.querySelectorAll('.fk-rel').forEach(r => {   // Vorderansicht: nur die lockere Hand; die Figur spiegelt sie je Seite selbst
    if (!r.closest('.fk-hand')) r.innerHTML = hand(halten ? { zu: true, spiegel: true } : { offen: 0, spiegel: true });   // Kleinfingerseite außen: glatter Umriss neben dem Oberschenkel
  });
}
if (typeof figurBauen === 'function') { const ppFB = figurBauen; figurBauen = function (o, n) { const g = ppFB(o, n); try { ppSilhouette(g, o || {}); } catch (e) { /* Figur bleibt farbig */ } return g; }; }
/* Lagen: weicher Schatten unter jedem freien Teil; große Hintergrundflächen bleiben die hinterste Lage */
function ppVB(s) { const v = (s.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number); return v.length === 4 && v[2] > 0 ? v : [0, 0, s.clientWidth || 420, s.clientHeight || 210]; }
function ppLage(e, W, H, tiefe) {
  if (e.ppLage || e.nodeType !== 1) return; const t = e.tagName.toLowerCase();
  if (!/^(g|path|rect|circle|ellipse|polygon|polyline|line|text|use)$/.test(t)) return;
  if (e.getAttribute('filter') || /\bpp-/.test(e.getAttribute('class') || '') || e.querySelector && e.querySelector('image,foreignObject')) { if (t === 'g' && tiefe < 3) [...e.children].forEach(c => ppLage(c, W, H, tiefe + 1)); e.ppLage = 1; return; }
  const f = e.getAttribute('fill'), op = parseFloat(e.getAttribute('opacity') || 1); if (op < .35) return;
  let b; try { b = e.getBBox(); } catch (x) { return; }
  if (!b || (b.width === 0 && b.height === 0)) return;
  if (t === 'g' && b.width > W * .88 && b.height > H * .75 && e.children.length > 1 && tiefe < 3) { e.ppLage = 1; [...e.children].forEach(c => ppLage(c, W, H, tiefe + 1)); return; }
  if (t === 'rect' && b.width >= W * .95 && b.height >= H * .9) return;   // Grundpapier
  if (f && /url\(#[^)]*(glow|licht|light|schein)/i.test(f)) return;
  e.ppLage = 1; e.setAttribute('filter', t === 'text' ? 'url(#pp-t)' : 'url(#pp-d)');
}
/* ferne Lagen gleiten langsam: breite Flächen, die weder ganz oben noch am Boden liegen */
function ppDrift(s, W, H) {
  if (PP_RUHIG) return; let n = 0;
  [...s.children].forEach(e => {
    if (n > 2 || e.ppDrift || !/^(path|polygon|g)$/i.test(e.tagName)) return; let b; try { b = e.getBBox(); } catch (x) { return; }
    if (b.width < W * .9 || b.y < H * .12 || b.y + b.height > H * .97 || b.height > H * .7) return;
    if (e.tagName.toLowerCase() === 'g' && e.querySelector('.fx,text,image')) return;
    const w = document.createElementNS(PPS, 'g'); w.setAttribute('class', 'pp-drift'); w.style.setProperty('--pp-dx', (4 + 3 * n) + 'px'); w.style.animationDuration = (22 - 4 * n) + 's';
    s.insertBefore(w, e); w.append(e); e.ppDrift = 1; n++;
  });
}
function ppSzene(s) {
  if (!s.isConnected) return; ppDefs(); if (!PP_DEFS) return;
  const [x0, y0, W, H] = ppVB(s);
  if (!s.ppFertig) {
    s.ppFertig = 1; s.classList.add('pp-papier'); ppFlach(s);
    s.querySelectorAll('[data-pp-sil]').forEach(g => { try { ppSilhouette(g, { sil: g.getAttribute('data-pp-sil') }); } catch (e) { /* bleibt farbig */ } });   // gezeichnete Gestalten außerhalb von figur()
    const bg = [...s.children].find(e => e.tagName.toLowerCase() === 'rect' && (() => { try { const b = e.getBBox(); return b.width >= W * .95 && b.height >= H * .9; } catch (x) { return false; } })());
    ppDrift(s, W, H);
    if (bg) { const l = document.createElementNS(PPS, 'rect'); Object.entries({ x: x0, y: y0, width: W, height: H, fill: 'url(#pp-l)', class: 'pp-licht' }).forEach(([k, v]) => l.setAttribute(k, v)); l.style.pointerEvents = 'none'; bg.after(l); }
    if (document.getElementById('pp-k')) { const k = document.createElementNS(PPS, 'rect'); Object.entries({ x: x0, y: y0, width: W, height: H, fill: 'url(#pp-k)', class: 'pp-korn' }).forEach(([a, v]) => k.setAttribute(a, v)); k.style.pointerEvents = 'none'; s.append(k); }
    new MutationObserver(() => ppLater(s)).observe(s, { childList: true });
  }
  ppFlach(s);
  [...s.children].forEach(e => { if (!e.classList.contains('pp-drift')) ppLage(e, W, H, 0); else [...e.children].forEach(c => ppLage(c, W, H, 1)); });
}
function ppLater(s) { if (s.ppWait) return; s.ppWait = 1; requestAnimationFrame(() => requestAnimationFrame(() => { s.ppWait = 0; ppSzene(s); })); }
function ppSuche(n) {
  if (n.nodeType !== 1) return;
  const L = n.matches && n.matches('svg') ? [n] : [...(n.querySelectorAll ? n.querySelectorAll('svg') : [])];
  L.forEach(s => { if (s === PP_DEFS || s.closest('[aria-hidden="true"]') === PP_DEFS) return; if (s.ownerSVGElement) return; if (!s.closest('.scene') && !s.classList.contains('board')) return; ppLater(s); setTimeout(() => ppSzene(s), 700); });
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(ppSuche))).observe(document.documentElement, { childList: true, subtree: true });
(function () { const st = document.createElement('style');
  st.textContent = `@keyframes ppDrift{from{transform:translateX(calc(var(--pp-dx) * -1)) scale(1.035)}to{transform:translateX(var(--pp-dx)) scale(1.035)}}
  .pp-drift{transform-box:view-box;transform-origin:50% 60%;animation:ppDrift 20s ease-in-out infinite alternate}
  @media (prefers-reduced-motion: reduce){.pp-drift{animation:none}}`;
  (document.head || document.documentElement).append(st); })();