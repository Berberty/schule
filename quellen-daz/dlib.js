/* ===================== Deutsch als Zweitsprache: Hilfen und Zeichnungen (alles selbst gezeichnet) ===================== */
const RND = (seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; });
const REV = ctx => { if (ctx.reveal) ctx.reveal(); };
function tap(e, f, label) { e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); if (label) e.setAttribute('aria-label', label); e.style.cursor = 'pointer'; e.addEventListener('click', () => f(e)); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(e); } }); return e; }
function qbox(ctx, s, x, y, w, kopf, frage, antwort) {
  const g = sv('g', {}), r = sv('rect', { x, y, width: w, height: 50, rx: 8, fill: '#16213f', stroke: '#3a4a80', 'stroke-width': 1.6 }); g.append(r); s.append(g);
  tx(g, x + w / 2, y + 19, kopf, 'dim sm'); const t = tx(g, x + w / 2, y + 40, frage, 'y');
  const prev = ctx.reveal; ctx.reveal = () => { if (prev) prev(); t.textContent = antwort; r.setAttribute('stroke', '#ffc52e'); };
  return g;
}
function heroCtx(host) { return { sceneEl: host, add(o) { cur.objs.push(o); TICK.add(o); return o; }, cap() {}, later(f, t) { setTimeout(f, t); } }; }
let GID = 0; const gid = n => 'd' + (++GID) + n;
function glowDef(s, col, id) { const d = sv('defs', {}), g = sv('radialGradient', { id }); g.append(sv('stop', { offset: '0', 'stop-color': col, 'stop-opacity': 0.85 }), sv('stop', { offset: '.45', 'stop-color': col, 'stop-opacity': 0.28 }), sv('stop', { offset: '1', 'stop-color': col, 'stop-opacity': 0 })); d.append(g); s.append(d); return `url(#${id})`; }
function linDef(s, id, c1, c2, vert = true) { const d = sv('defs', {}), g = sv('linearGradient', { id, x1: 0, y1: 0, x2: vert ? 0 : 1, y2: vert ? 1 : 0 }); g.append(sv('stop', { offset: '0', 'stop-color': c1 }), sv('stop', { offset: '1', 'stop-color': c2 })); d.append(g); s.append(d); return `url(#${id})`; }
function starPath(x, y, R, r, n = 5, rot = 0) { let d = ''; for (let i = 0; i < 2 * n; i++) { const a = rot + i * Math.PI / n - Math.PI / 2, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; }
function sky(ctx, s, n, x0, y0, w, h, seed = 7) {
  const r = RND(seed), S = [];
  for (let i = 0; i < n; i++) { const c = sv('circle', { cx: (x0 + r() * w).toFixed(1), cy: (y0 + r() * h).toFixed(1), r: (0.6 + r() * 1.2).toFixed(1), fill: '#eef2fb', opacity: 0.7 }); s.append(c); S.push([c, r() * 6.3, 0.6 + r() * 1.6]); }
  if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; S.forEach(([c, p, w]) => c.setAttribute('opacity', (0.45 + 0.45 * Math.sin(t * w + p)).toFixed(2))); } }); }
  return S;
}
/* kleine Marke für den Bezug zu einem anderen Fach */
function fachMarke(s, x, y, text) { const g = sv('g', {}), t = tx(g, x + 8, y + 14, text, 'sm', 'start'); t.setAttribute('style', 'font-weight:700;fill:#0a1126'); const w = text.length * 7.4 + 18, X = Math.min(x, (+s.getAttribute('viewBox').split(' ')[2]) - w - 6); t.setAttribute('x', X + 9); g.insertBefore(sv('rect', { x: X, y, width: w, height: 20, rx: 10, fill: '#6ea0ff' }), t); s.append(g); return g; }
const lerp = (a, b, k) => a + (b - a) * k, ease = k => (1 - Math.cos(Math.PI * clamp(k, 0, 1))) / 2;
function play(ctx, dur, f, done) { if (REDUCED) { f(1); if (done) done(); return; } let t = 0; const o = ctx.add({ tick(dt) { t = Math.min(dur, t + dt); f(t / dur); if (t >= dur) { TICK.delete(o); if (done) done(); } } }); }
function loop(ctx, f) { let t = 0; if (REDUCED) { f(0, 0); return; } ctx.add({ tick(dt) { t += dt; f(t, dt); } }); }
function SL(o) { const f = Task.slots(o); f.o = o; f.kind = 'slots'; return f; }
/* deutsches Beispielwort im Text: leicht golden */
const DE = w => `<b class="de">${w}</b>`;

/* ---------- Sprechen: Die Seite liest vor (Sprachausgabe des Geräts, nichts wird geladen) ---------- */
const SPRECH = (() => { try { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function'; } catch (e) { return false; } })();
function deStimme() { try { const v = speechSynthesis.getVoices() || []; return v.find(x => /^de[-_]DE/i.test(x.lang)) || v.find(x => /^de/i.test(x.lang)) || null; } catch (e) { return null; } }
function still() { try { if (SPRECH) speechSynthesis.cancel(); } catch (e) {} }
/* sag('Hallo!') oder sag(['E', 'Emm', 'I']): mehrere Teile nacheinander */
function sag(text, rate = 0.9) {
  if (!SPRECH) return false;
  try {
    still(); const v = deStimme();
    [].concat(text).forEach(t => { const u = new SpeechSynthesisUtterance(String(t)); u.lang = 'de-DE'; if (v) u.voice = v; u.rate = rate; speechSynthesis.speak(u); });
    return true;
  } catch (e) { return false; }
}
const ICON_LS = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.16em;margin-right:.3em"><path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
/* Knopf in der Szene: vorlesen */
function hoer(ctx, label, text, rate = 0.9) { const b = sbtn(ctx, label, () => { const ok = sag(typeof text === 'function' ? text() : text, rate); if (!ok) ctx.cap('Am Gerät ist keine Sprachausgabe frei. Tippe auf „Mitlesen“.'); }); b.innerHTML = ICON_LS + label; b.classList.add('hoer'); return b; }
/* Knopf „Mitlesen“: zeigt den Hörtext als Zeile unter dem Bild */
function mitlesen(ctx, html) { return sbtn(ctx, 'Mitlesen', b => { b.disabled = true; ctx.cap(html); }); }
/* Lautsprecher-Knopf vor jeder Aufgabe: liest die Frage vor */
function hoerQ(html) { const d = document.createElement('div'); d.innerHTML = String(html).replace(/<br\s*\/?>/g, ' '); const txt = d.textContent.replace(/\s+/g, ' ').trim(); const b = el('button', { type: 'button', class: 'q-hoer', 'aria-label': 'Frage vorlesen', title: 'Vorlesen' }); b.innerHTML = ICON_LS.replace('margin-right:.3em', 'margin:0'); b.addEventListener('click', () => sag(txt, 0.88)); return b; }
/* Text mit Wörtern zum Antippen: Das Wort wird vorgelesen */
function deText(ctx, zeilen) {
  const box = el('div', { class: 'de-txt', style: 'font:600 1.02rem/1.55 var(--f-body);color:#eef2fb;background:#16213f;border:1px solid #3a4a80;border-radius:10px;padding:.5rem .8rem;margin:.35rem 0 .2rem' });
  zeilen.forEach(z => { const p = el('div', {}); z.split(/(\s+)/).forEach(w => { if (/^\s+$/.test(w)) { p.append(document.createTextNode(' ')); return; } const sp = el('span', { text: w, style: 'border-bottom:1.5px dotted #6ea0ff;cursor:pointer' }); tap(sp, () => { box.querySelectorAll('span').forEach(q => q.style.color = ''); sp.style.color = '#ffc52e'; sag(w.replace(/[.,!?:;„“"]/g, ''), 0.8); }, w); p.append(sp); }); box.append(p); });
  ctx.sceneEl.append(box); return box;
}
/* Sprechblase im Bild; set(text) */
function blase(s, x, y, w, h, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y})`, style: 'transition:opacity .4s' });
  const zx = o.zipfel != null ? o.zipfel : w * 0.25, unten = o.oben ? `M${zx - 8} 0L${zx} -12L${zx + 8} 0` : `M${zx - 8} ${h}L${zx - 4} ${h + 13}L${zx + 10} ${h}`;
  g.append(sv('rect', { x: 0, y: 0, width: w, height: h, rx: 12, fill: o.fill || '#eef2fb', stroke: o.stroke || '#9aa7c7', 'stroke-width': 1.5 }), sv('path', { d: unten, fill: o.fill || '#eef2fb', stroke: o.stroke || '#9aa7c7', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }), sv('path', { d: o.oben ? `M${zx - 7} 1.5H${zx + 7}` : `M${zx - 7} ${h - 1.5}H${zx + 9}`, stroke: o.fill || '#eef2fb', 'stroke-width': 3 }));
  const t = tx(g, w / 2, h / 2 + 6, o.text || '', 'ink'); t.setAttribute('style', `font:700 ${o.size || 17}px var(--f-body)`);
  g.set = v => { t.textContent = v; }; g.t = t; s.append(g); return g;
}
/* Lautsprecher-Zeichen im Bild */
function lsZeichen(s, x, y, k = 1, col = '#6ea0ff') { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-12 -5h6l8-7v24l-8-7h-6Z', fill: col }), sv('path', { d: 'M6 -6a8 8 0 0 1 0 12M10 -10a13 13 0 0 1 0 20', stroke: col, 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' })); s.append(g); return g; }

/* ---------- Landschaft, Gebäude, Dinge ---------- */
function berge(s, y, col = '#3a4a78', schnee = '#dfe6f4') {
  s.append(sv('path', { d: `M0 ${y}L50 ${y - 50}L82 ${y - 26}L130 ${y - 84}L172 ${y - 40}L214 ${y - 70}L262 ${y - 22}L310 ${y - 76}L360 ${y - 30}L420 ${y - 60}V${y + 20}H0Z`, fill: col }));
  s.append(sv('path', { d: `M130 ${y - 84}L144 ${y - 62}L134 ${y - 66}L122 ${y - 60}ZM310 ${y - 76}L322 ${y - 58}L310 ${y - 62}L300 ${y - 56}ZM214 ${y - 70}L224 ${y - 56}L206 ${y - 58}Z`, fill: schnee }));
}
/* Kirche mit Zwiebelturm (wie im Chiemgau); Fußpunkt Mitte unten */
function kirche(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-6 0V-46H46V0Z', fill: '#efe6cf', stroke: '#b8a478', 'stroke-width': 1.2 }), sv('path', { d: 'M-10 -46L20 -66L50 -46Z', fill: '#9a4a32' }));
  g.append(sv('rect', { x: 10, y: -36, width: 7, height: 14, rx: 3.5, fill: '#3a4a78' }), sv('rect', { x: 26, y: -36, width: 7, height: 14, rx: 3.5, fill: '#3a4a78' }));
  g.append(sv('rect', { x: -26, y: -86, width: 24, height: 86, fill: '#f4efe0', stroke: '#b8a478', 'stroke-width': 1.2 }), sv('circle', { cx: -14, cy: -66, r: 7, fill: '#eef2fb', stroke: '#3a2a18', 'stroke-width': 1.2 }));
  g.append(sv('path', { d: 'M-14 -66v-4.5M-14 -66l3 2', stroke: '#3a2a18', 'stroke-width': 1.2, 'stroke-linecap': 'round' }));
  g.append(sv('path', { d: 'M-28 -86C-28 -96 -22 -100 -20 -106C-26 -110 -24 -120 -14 -124C-4 -120 -2 -110 -8 -106C-6 -100 0 -96 0 -86Z', fill: '#3f7a52', stroke: '#2a5238', 'stroke-width': 1 }));
  g.append(sv('path', { d: 'M-14 -124v-10M-17 -130h6', stroke: '#ffc52e', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  s.append(g); return g;
}
/* Haus mit Satteldach */
function haus(s, x, y, k = 1, o = {}) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), w = o.w || 50, h = o.h || 40;
  g.append(sv('rect', { x: -w / 2, y: -h, width: w, height: h, fill: o.wand || '#e8dcc4', stroke: '#9a8a6a', 'stroke-width': 1 }), sv('path', { d: `M${-w / 2 - 6} ${-h}L0 ${-h - 24}L${w / 2 + 6} ${-h}Z`, fill: o.dach || '#8a3a2a' }));
  const F = []; [[-w / 4, -h + 10], [w / 4, -h + 10]].forEach(([fx, fy]) => { const f = sv('rect', { x: fx - 6, y: fy, width: 12, height: 12, fill: '#3a4a78', stroke: '#6b4422', 'stroke-width': 1 }); g.append(f); F.push(f); });
  if (!o.ohneTuer) g.append(sv('rect', { x: -5, y: -16, width: 10, height: 16, fill: '#6b4422' }));
  g.fenster = F; s.append(g); return g;
}
/* Schulhaus mit Uhr; Fußpunkt Mitte unten */
function schulhaus(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('rect', { x: -70, y: -60, width: 140, height: 60, fill: '#d8c8a8', stroke: '#9a8a6a', 'stroke-width': 1.2 }), sv('path', { d: 'M-78 -60L0 -84L78 -60Z', fill: '#7a3a2a' }));
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) if (!(r === 1 && (c === 2 || c === 3))) g.append(sv('rect', { x: -60 + c * 21, y: -52 + r * 24, width: 13, height: 15, fill: '#3a4a78', stroke: '#efe6cf', 'stroke-width': 1.2 }));
  g.append(sv('rect', { x: -10, y: -24, width: 20, height: 24, fill: '#6b4422' }), sv('circle', { cx: 0, cy: -70, r: 7, fill: '#eef2fb', stroke: '#3a2a18', 'stroke-width': 1.2 }), sv('path', { d: 'M0 -70v-5M0 -70h4', stroke: '#3a2a18', 'stroke-width': 1.2 }));
  s.append(g); return g;
}
/* Rucksack; Fußpunkt Mitte unten */
function rucksack(s, x, y, k = 1, col = '#5aa2ff') {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-12 -58c0-10 24-10 24 0', stroke: '#2a3560', 'stroke-width': 4, fill: 'none' }), sv('rect', { x: -24, y: -56, width: 48, height: 56, rx: 12, fill: col, stroke: '#0a1126', 'stroke-width': 1.5 }));
  g.append(sv('rect', { x: -17, y: -26, width: 34, height: 22, rx: 6, fill: '#0a1126', opacity: 0.25 }), sv('path', { d: 'M-17 -20H17', stroke: '#ffc52e', 'stroke-width': 2 }), sv('path', { d: 'M-24 -40H24', stroke: '#0a1126', 'stroke-width': 1, opacity: 0.4 }));
  s.append(g); return g;
}
/* Gesicht als Zeichen (Smiley); set(m) von −2 (schlecht) bis 2 (sehr gut) */
function smiley(s, x, y, r = 40) {
  const g = sv('g', { transform: `translate(${x} ${y})` });
  const kopf = sv('circle', { r, fill: '#ffc52e', stroke: '#c8901a', 'stroke-width': 2 }), aL = sv('ellipse', { cx: -r * 0.35, cy: -r * 0.2, rx: r * 0.09, ry: r * 0.14, fill: '#2a1e14' }), aR = sv('ellipse', { cx: r * 0.35, cy: -r * 0.2, rx: r * 0.09, ry: r * 0.14, fill: '#2a1e14' });
  const mund = sv('path', { stroke: '#2a1e14', 'stroke-width': r * 0.08, fill: 'none', 'stroke-linecap': 'round' }), wange = [-1, 1].map(sg => sv('circle', { cx: sg * r * 0.58, cy: r * 0.18, r: r * 0.12, fill: '#ff8a6a', opacity: 0 }));
  g.append(kopf, ...wange, aL, aR, mund);
  g.set = m => { const q = m / 2; mund.setAttribute('d', `M${-r * 0.42} ${r * 0.32 - q * r * 0.08}Q0 ${r * 0.32 + q * r * 0.42} ${r * 0.42} ${r * 0.32 - q * r * 0.08}`); wange.forEach(w => w.setAttribute('opacity', m > 0 ? 0.6 * q : 0)); kopf.setAttribute('fill', m < -1 ? '#d8c06a' : '#ffc52e'); };
  g.set(1); s.append(g); return g;
}
/* Namensaufkleber „Hallo, ich heiße …“ */
function namensschild(s, x, y, w = 200) {
  const g = sv('g', { transform: `translate(${x} ${y})` }), h = w * 0.62;
  g.append(sv('rect', { x: 0, y: 0, width: w, height: h, rx: 14, fill: '#e84a5a' }), sv('rect', { x: 8, y: h * 0.36, width: w - 16, height: h * 0.56, rx: 6, fill: '#fbf8ef' }));
  const t1 = tx(g, w / 2, h * 0.2, 'HALLO', ''); t1.setAttribute('style', `font:700 ${w * 0.11}px var(--f-display);letter-spacing:.12em;fill:#fff`);
  const t2 = tx(g, w / 2, h * 0.31, 'ich heiße', ''); t2.setAttribute('style', `font:600 ${w * 0.065}px var(--f-body);fill:#fff`);
  s.append(g); g.h = h; return g;
}
/* Flaggen (vereinfacht), Rechteck x, y, w, h */
const FLAGGE = {
  Polen: (g, w, h) => { g.append(sv('rect', { width: w, height: h / 2, fill: '#fff' }), sv('rect', { y: h / 2, width: w, height: h / 2, fill: '#dc143c' })); },
  Italien: (g, w, h) => ['#009246', '#fff', '#ce2b37'].forEach((c, i) => g.append(sv('rect', { x: i * w / 3, width: w / 3 + 0.5, height: h, fill: c }))),
  Rumänien: (g, w, h) => ['#002b7f', '#fcd116', '#ce1126'].forEach((c, i) => g.append(sv('rect', { x: i * w / 3, width: w / 3 + 0.5, height: h, fill: c }))),
  Bulgarien: (g, w, h) => ['#fff', '#00966e', '#d62612'].forEach((c, i) => g.append(sv('rect', { y: i * h / 3, width: w, height: h / 3 + 0.5, fill: c }))),
  Ukraine: (g, w, h) => { g.append(sv('rect', { width: w, height: h / 2, fill: '#0057b7' }), sv('rect', { y: h / 2, width: w, height: h / 2, fill: '#ffd700' })); },
  Schweiz: (g, w, h) => { g.append(sv('rect', { width: w, height: h, fill: '#da291c' })); const c = Math.min(w, h), u = c * 0.13; g.append(sv('path', { d: `M${w / 2 - u} ${h / 2 - 3 * u}h${2 * u}v${2 * u}h${2 * u}v${2 * u}h${-2 * u}v${2 * u}h${-2 * u}v${-2 * u}h${-2 * u}v${-2 * u}h${2 * u}Z`, fill: '#fff' })); },
  Türkei: (g, w, h) => { g.append(sv('rect', { width: w, height: h, fill: '#e30a17' }), sv('circle', { cx: w * 0.4, cy: h / 2, r: h * 0.25, fill: '#fff' }), sv('circle', { cx: w * 0.44, cy: h / 2, r: h * 0.2, fill: '#e30a17' }), sv('path', { d: starPath(w * 0.6, h / 2, h * 0.12, h * 0.05, 5, -Math.PI / 2), fill: '#fff' })); }
};
function flagge(s, land, x, y, w, h, rot = 0) { const g = sv('g', { transform: `translate(${x} ${y}) rotate(${rot})` }), i = sv('g', { transform: `translate(${-w / 2} ${-h / 2})` }); FLAGGE[land](i, w, h); i.append(sv('rect', { width: w, height: h, fill: 'none', stroke: '#0a1126', 'stroke-width': 0.8, opacity: 0.5 })); g.append(i); s.append(g); return g; }
/* Lagerfeuer; animiert */
function feuer(ctx, s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('path', { d: 'M-26 4L22 -6M-22 -6L26 4', stroke: '#6b4422', 'stroke-width': 7, 'stroke-linecap': 'round' }));
  const F = [['#ff5a2a', 22, 54], ['#ff9a2a', 16, 40], ['#ffe066', 9, 24]].map(([c, w, h]) => { const p = sv('path', { fill: c }); g.append(p); return [p, w, h]; });
  const glut = sv('circle', { cy: -20, r: 60, fill: glowDef(s, '#ff8a3a', gid('f')) }); g.insertBefore(glut, g.firstChild);
  const fun = []; for (let i = 0; i < 6; i++) { const c = sv('circle', { r: 1.6, fill: '#ffd75e' }); g.append(c); fun.push(c); }
  loop(ctx, t => { F.forEach(([p, w, h], i) => { const a = Math.sin(t * 7 + i) * 3, hh = h * (0.9 + 0.12 * Math.sin(t * 9 + i * 2)); p.setAttribute('d', `M${-w} 0C${-w} ${-hh * 0.4} ${-w * 0.3 + a} ${-hh * 0.6} ${a} ${-hh}C${w * 0.3 + a} ${-hh * 0.6} ${w} ${-hh * 0.4} ${w} 0Z`); }); fun.forEach((c, i) => { const q = (t * 0.6 + i / 6) % 1; c.setAttribute('cx', (Math.sin(t * 2 + i * 3) * 14).toFixed(1)); c.setAttribute('cy', (-30 - q * 70).toFixed(1)); c.setAttribute('opacity', (1 - q).toFixed(2)); }); glut.setAttribute('opacity', (0.8 + 0.2 * Math.sin(t * 6)).toFixed(2)); });
  s.append(g); return g;
}
/* Zipfelmütze (ohne Träger); Fußpunkt Mitte unten */
function zipfel(s, x, y, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-16 0C-14 -20 -6 -34 10 -44C4 -30 10 -16 16 0Z', fill: '#c0304a', stroke: '#7a1a2a', 'stroke-width': 1.2 }), sv('circle', { cx: 10, cy: -44, r: 3.5, fill: '#ffc52e' }), sv('rect', { x: -18, y: -4, width: 36, height: 6, rx: 3, fill: '#efe6cf' })); s.append(g); return g; }
/* Spinnrad */
function spinnrad(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), rad = sv('g', {});
  rad.append(sv('circle', { r: 24, fill: 'none', stroke: '#8a5a2c', 'stroke-width': 3 })); for (let i = 0; i < 8; i++) rad.append(sv('path', { d: `M0 0L${(24 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(24 * Math.sin(i * Math.PI / 4)).toFixed(1)}`, stroke: '#8a5a2c', 'stroke-width': 1.5 }));
  g.append(sv('path', { d: 'M-6 6L-20 40M6 6L20 40M-30 40H34', stroke: '#6b4422', 'stroke-width': 3, 'stroke-linecap': 'round' }), rad, sv('circle', { r: 3, fill: '#ffc52e' }));
  s.append(g); g.rad = rad; return g;
}
/* Bild-Zeichen für Aufträge im Unterricht (40 × 40 um den Mittelpunkt) */
function ikon(s, art, x, y, k = 1, col = '#eef2fb') {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), st = { stroke: col, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  if (art === 'ohr') g.append(sv('path', { d: 'M-4 18c-6 0-8-4-8-8c0-6 6-6 6-12c0-6-2-8-2-12C-8-24 0-28 8-26S20-16 18-6C16 4 8 6 8 12c0 4-4 6-12 6Z', ...st }), sv('path', { d: 'M0-14c4-2 8 0 9 4s-2 8-6 8', ...st }));
  if (art === 'auge') g.append(sv('path', { d: 'M-20 0Q0-18 20 0Q0 18-20 0Z', ...st }), sv('circle', { r: 7, ...st }), sv('circle', { r: 3, fill: col }));
  if (art === 'stift') g.append(sv('path', { d: 'M-14 14L10-10L16-4L-8 20Z', ...st }), sv('path', { d: 'M-14 14L-18 24L-8 20', ...st }), sv('path', { d: 'M6-6L12 0', ...st }));
  if (art === 'buch') g.append(sv('path', { d: 'M0-10C-8-15-16-15-22-11V15C-16 11-8 11 0 15C8 11 16 11 22 15V-11C16-15 8-15 0-10ZM0-10V15', ...st }));
  if (art === 'mund') g.append(sv('path', { d: 'M-18-14H18V8H-2L-10 16V8H-18Z', ...st }), ...[-8, 0, 8].map(cx => sv('circle', { cx, cy: -3, r: 2.2, fill: col })));
  s.append(g); return g;
}
/* kleines Bild-Zeichen als HTML (für Knöpfe und Kategorien) */
function ikonHTML(art) { const s = sv('svg', { viewBox: '-24 -24 48 48', width: 22, height: 22, style: 'vertical-align:-.35em;margin-right:.3em' }); ikon(s, art, 0, 0, 0.85, 'currentColor'); return s.outerHTML; }
/* Bus mit Nummernschild; set(text) */
function bus(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(sv('rect', { x: -70, y: -50, width: 140, height: 44, rx: 8, fill: '#3a8a5a', stroke: '#1f4a32', 'stroke-width': 1.5 }));
  for (let i = 0; i < 4; i++) g.append(sv('rect', { x: -40 + i * 26, y: -44, width: 20, height: 16, rx: 2, fill: '#bcd8f0' }));
  g.append(sv('rect', { x: 50, y: -44, width: 16, height: 30, rx: 2, fill: '#bcd8f0' }), sv('rect', { x: -66, y: -46, width: 22, height: 14, rx: 2, fill: '#0a1126' }));
  const nr = tx(g, -55, -35, '?', 'y'); nr.setAttribute('style', 'font:700 12px var(--f-display);fill:#ffc52e');
  const R = [-42, 42].map(cx => { const w = sv('g', { transform: `translate(${cx} -6)` }), sp = sv('path', { d: 'M-7 0H7M0 -7V7', stroke: '#9aa7c7', 'stroke-width': 1.6 }); w.append(sv('circle', { r: 10, fill: '#1a1a22' }), sv('circle', { r: 5, fill: '#5b6788' }), sp); g.append(w); return sp; });
  g.append(sv('circle', { cx: 68, cy: -14, r: 3, fill: '#ffe066' }));
  s.append(g); g.nr = nr; g.raeder = R; return g;
}
/* Geburtstagskuchen mit n Kerzen; set(n) */
function kuchen(ctx, s, x, y) {
  const g = sv('g', { transform: `translate(${x} ${y})` });
  g.append(sv('ellipse', { cy: 0, rx: 92, ry: 12, fill: '#c8d0e0' }), sv('rect', { x: -78, y: -46, width: 156, height: 46, rx: 8, fill: '#8a4a2a' }), sv('path', { d: 'M-78 -34c10 10 20-6 30 4s20-6 30 4s20-6 30 4s20-6 30 4s16-6 16-4V-38H-78Z', fill: '#f4d8e4' }));
  const K = sv('g', {}); g.append(K); s.append(g);
  const fl = []; g.set = n => { K.innerHTML = ''; fl.length = 0; for (let i = 0; i < n; i++) { const cx = -70 + (i + 0.5) * 140 / n; K.append(sv('rect', { x: cx - 2.5, y: -66, width: 5, height: 22, rx: 1.5, fill: ['#5aa2ff', '#ff6f9f', '#5fd17a', '#ffc52e'][i % 4] })); const f = sv('path', { fill: '#ffd75e' }); K.append(f); fl.push([f, cx, i]); } };
  loop(ctx, t => fl.forEach(([f, cx, i]) => { const h = 9 + 2 * Math.sin(t * 9 + i), a = 1.5 * Math.sin(t * 6 + i); f.setAttribute('d', `M${cx - 3} -68C${cx - 3} -72 ${cx + a} -74 ${cx + a} ${-68 - h}C${cx + a} -74 ${cx + 3} -72 ${cx + 3} -68Z`); }));
  return g;
}
/* Wandtafel */
function tafel(s, x, y, w, h) { const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('rect', { x: -6, y: -6, width: w + 12, height: h + 12, rx: 4, fill: '#8a5a2c' }), sv('rect', { width: w, height: h, rx: 2, fill: '#1f4a3a' }), sv('rect', { x: w * 0.1, y: h + 4, width: w * 0.8, height: 5, fill: '#6b4422' }), sv('rect', { x: w * 0.7, y: h + 1, width: 12, height: 4, rx: 1, fill: '#eef2fb' })); s.append(g); return g; }

/* ---------- Gegenstände (selbst gezeichnet), Mittelpunkt 0,0, etwa 60 × 60 ---------- */
const DINGE = {
  stift: g => g.append(sv('path', { d: 'M-24 20L14 -18L22 -10L-16 28Z', fill: '#ffc52e', stroke: '#8a6a1c', 'stroke-width': 1.5 }), sv('path', { d: 'M-24 20L-28 32L-16 28Z', fill: '#e8c89a' }), sv('path', { d: 'M-26 26L-28 32L-22 30Z', fill: '#2a1e14' }), sv('path', { d: 'M14 -18L18 -22A6 6 0 0 1 26 -14L22 -10Z', fill: '#ff6f9f' })),
  schere: g => { [-1, 1].forEach(sg => g.append(sv('path', { d: `M0 0L${26 * sg} -26`, stroke: '#c8d0e0', 'stroke-width': 5, 'stroke-linecap': 'round' }))); g.append(sv('circle', { cx: -12, cy: 18, r: 10, fill: 'none', stroke: '#c0304a', 'stroke-width': 5 }), sv('circle', { cx: 12, cy: 18, r: 10, fill: 'none', stroke: '#c0304a', 'stroke-width': 5 }), sv('path', { d: 'M-5 9L0 0L5 9', stroke: '#c0304a', 'stroke-width': 5, fill: 'none' }), sv('circle', { r: 2.5, fill: '#5b6788' })); },
  lineal: g => { g.append(sv('rect', { x: -32, y: -8, width: 64, height: 16, rx: 2, fill: '#bcd8f0', stroke: '#5a7aa8', 'stroke-width': 1.2, transform: 'rotate(-20)' })); for (let i = 0; i <= 12; i++) g.append(sv('path', { d: `M${-29 + i * 4.8} -8v${i % 2 ? 4 : 7}`, stroke: '#2a3560', 'stroke-width': 1, transform: 'rotate(-20)' })); },
  heft: g => g.append(sv('rect', { x: -20, y: -26, width: 40, height: 52, rx: 3, fill: '#5aa2ff', stroke: '#2d5fb4', 'stroke-width': 1.5 }), sv('rect', { x: -12, y: -16, width: 24, height: 10, rx: 2, fill: '#eef2fb' }), sv('path', { d: 'M-20 -26V26', stroke: '#2d5fb4', 'stroke-width': 4 })),
  buch: g => g.append(sv('path', { d: 'M-26 -22H18a6 6 0 0 1 6 6V26H-20a6 6 0 0 1-6-6Z', fill: '#c0304a', stroke: '#7a1a2a', 'stroke-width': 1.5 }), sv('path', { d: 'M-26 20a6 6 0 0 1 6-6H24', stroke: '#efe6cf', 'stroke-width': 4, fill: 'none' }), sv('rect', { x: -14, y: -12, width: 28, height: 8, rx: 2, fill: '#ffc52e' })),
  radierer: g => g.append(sv('rect', { x: -22, y: -11, width: 44, height: 22, rx: 4, fill: '#ff8aa8', transform: 'rotate(-12)' }), sv('rect', { x: 2, y: -11, width: 20, height: 22, rx: 4, fill: '#5aa2ff', transform: 'rotate(-12)' })),
  uhr: g => { g.append(sv('circle', { r: 26, fill: '#eef2fb', stroke: '#3a4a80', 'stroke-width': 4 })); for (let h = 0; h < 12; h++) g.append(sv('path', { d: `M${(20 * Math.sin(h * Math.PI / 6)).toFixed(1)} ${(-20 * Math.cos(h * Math.PI / 6)).toFixed(1)}L${(24 * Math.sin(h * Math.PI / 6)).toFixed(1)} ${(-24 * Math.cos(h * Math.PI / 6)).toFixed(1)}`, stroke: '#3a2a18', 'stroke-width': h % 3 ? 1 : 2 })); g.append(sv('path', { d: 'M0 0V-17M0 0H11', stroke: '#2a1e14', 'stroke-width': 2.6, 'stroke-linecap': 'round' })); },
  apfel: g => g.append(sv('path', { d: 'M0 -14C-10 -22 -28 -18 -26 2C-24 20 -12 28 0 22C12 28 24 20 26 2C28 -18 10 -22 0 -14Z', fill: '#d8303a', stroke: '#8a1a22', 'stroke-width': 1.5 }), sv('path', { d: 'M0 -14C0 -20 2 -26 6 -28', stroke: '#5a3a18', 'stroke-width': 2.5, fill: 'none' }), sv('path', { d: 'M4 -22C10 -30 20 -28 22 -24C16 -20 10 -20 4 -22Z', fill: '#4f9a4c' }), sv('ellipse', { cx: -12, cy: -4, rx: 4, ry: 7, fill: '#fff', opacity: 0.35 })),
  banane: g => g.append(sv('path', { d: 'M-26 -10C-20 18 16 26 28 4C22 10 -6 10 -18 -12Z', fill: '#ffd84a', stroke: '#a8881a', 'stroke-width': 1.5 }), sv('path', { d: 'M-26 -10l-4 -4', stroke: '#5a3a18', 'stroke-width': 3, 'stroke-linecap': 'round' })),
  brot: g => g.append(sv('path', { d: 'M-30 14C-32 -8 -16 -20 0 -20S32 -8 30 14Z', fill: '#c8843a', stroke: '#7a4a1a', 'stroke-width': 1.5 }), sv('path', { d: 'M-14 -10l6 16M0 -14l4 18M14 -10l2 16', stroke: '#7a4a1a', 'stroke-width': 2, 'stroke-linecap': 'round' })),
  brezel: g => { const d = 'M-14 20C-36 12 -36 -18 -14 -22C-2 -24 4 -14 0 -4C-4 -14 2 -24 14 -22C36 -18 36 12 14 20M-14 20C-6 10 4 2 10 -10M14 20C6 10 -4 2 -10 -10'; g.append(sv('path', { d, stroke: '#9a5a22', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }), sv('path', { d, stroke: '#c8843a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' })); [[-22, -6], [-10, -18], [12, -18], [24, -4], [0, 8]].forEach(([x, y]) => g.append(sv('rect', { x, y, width: 2.5, height: 2.5, fill: '#fff' }))); },
  milch: g => g.append(sv('path', { d: 'M-16 -14L-10 -26H10L16 -14V28H-16Z', fill: '#eef2fb', stroke: '#5a7aa8', 'stroke-width': 1.5 }), sv('path', { d: 'M-16 -14H16', stroke: '#5a7aa8', 'stroke-width': 1.5 }), sv('rect', { x: -16, y: 0, width: 32, height: 14, fill: '#5aa2ff' })),
  kaese: g => g.append(sv('path', { d: 'M-28 14L22 -16L28 14Z', fill: '#ffd84a', stroke: '#a8881a', 'stroke-width': 1.5 }), sv('path', { d: 'M-28 14V22H28V14', fill: '#e8b830', stroke: '#a8881a', 'stroke-width': 1.5 }), ...[[4, 6, 4], [14, 0, 3], [18, 10, 2.5]].map(([x, y, r]) => sv('circle', { cx: x, cy: y, r, fill: '#c8981a' }))),
  wasser: g => g.append(sv('path', { d: 'M-6 -28h12v6c8 4 10 10 10 16V28H-16V-6c0-6 2-12 10-16Z', fill: 'rgba(110,160,255,.35)', stroke: '#6ea0ff', 'stroke-width': 1.5 }), sv('rect', { x: -7, y: -32, width: 14, height: 6, rx: 1, fill: '#2d5fb4' }), sv('path', { d: 'M-16 4H16', stroke: '#6ea0ff', 'stroke-width': 1 })),
  ei: g => g.append(sv('ellipse', { cx: 0, cy: 2, rx: 18, ry: 24, fill: '#f4e8d0', stroke: '#b8a478', 'stroke-width': 1.5 })),
  ball: g => { g.append(sv('circle', { r: 26, fill: '#eef2fb', stroke: '#2a2a32', 'stroke-width': 1.5 }), sv('path', { d: 'M0 -10l10 7-4 12H-6l-4-12Z', fill: '#2a2a32' })); [[0, -24], [22, -7], [14, 20], [-14, 20], [-22, -7]].forEach(([x, y]) => g.append(sv('path', { d: `M${(x * 0.42).toFixed(1)} ${(y * 0.42).toFixed(1)}L${x} ${y}`, stroke: '#2a2a32', 'stroke-width': 1.5 }))); },
  gitarre: g => g.append(sv('path', { d: 'M-8 30C-26 30 -30 14 -20 6C-26 -4 -18 -16 -6 -10L18 -30L24 -24L4 0C10 12 -2 30 -8 30Z', fill: '#c8843a', stroke: '#7a4a1a', 'stroke-width': 1.5 }), sv('circle', { cx: -10, cy: 10, r: 5, fill: '#3a2a18' }), sv('path', { d: 'M-16 18L22 -28', stroke: '#eef2fb', 'stroke-width': 0.8 })),
  pinsel: g => g.append(sv('path', { d: 'M-22 24L14 -12', stroke: '#c8843a', 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('path', { d: 'M12 -10L24 -24C28 -22 28 -18 26 -14L16 -6Z', fill: '#c0304a' }), sv('rect', { x: 8, y: -12, width: 8, height: 6, fill: '#9aa7c7', transform: 'rotate(45 12 -9)' })),
  welle: g => g.append(...[0, 1, 2].map(i => sv('path', { d: `M-30 ${-10 + i * 12}q7.5 -8 15 0t15 0t15 0t15 0`, stroke: '#5aa2ff', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }))),
  fahrrad: g => { [-18, 18].forEach(x => g.append(sv('circle', { cx: x, cy: 10, r: 13, fill: 'none', stroke: '#eef2fb', 'stroke-width': 2.5 }))); g.append(sv('path', { d: 'M-18 10L-6 -10H12L18 10M-6 -10L2 10H-18M12 -10L10 -18H4M-8 -14h8', stroke: '#ff6f9f', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })); },
  bett: g => g.append(sv('rect', { x: -30, y: 0, width: 60, height: 14, rx: 2, fill: '#5aa2ff' }), sv('rect', { x: -30, y: -14, width: 8, height: 34, rx: 2, fill: '#8a5a2c' }), sv('rect', { x: 26, y: -4, width: 6, height: 24, rx: 2, fill: '#8a5a2c' }), sv('rect', { x: -22, y: -6, width: 14, height: 8, rx: 3, fill: '#eef2fb' })),
  tisch: g => g.append(sv('rect', { x: -30, y: -6, width: 60, height: 7, rx: 2, fill: '#c8843a' }), sv('path', { d: 'M-24 1V26M24 1V26', stroke: '#8a5a2c', 'stroke-width': 4 })),
  stuhl: g => g.append(sv('path', { d: 'M-12 -28V4M-12 4H14M-12 4V26M14 4V26M-12 -14H0', stroke: '#c8843a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' })),
  sofa: g => g.append(sv('rect', { x: -32, y: -8, width: 64, height: 22, rx: 6, fill: '#a58bff' }), sv('rect', { x: -26, y: -20, width: 52, height: 16, rx: 6, fill: '#8a6ae8' }), sv('rect', { x: -36, y: -10, width: 10, height: 26, rx: 4, fill: '#8a6ae8' }), sv('rect', { x: 26, y: -10, width: 10, height: 26, rx: 4, fill: '#8a6ae8' })),
  lampe: g => g.append(sv('path', { d: 'M-16 -6L-8 -26H8L16 -6Z', fill: '#ffc52e' }), sv('path', { d: 'M0 -6V22M-12 24H12', stroke: '#9aa7c7', 'stroke-width': 3 })),
  schrank: g => g.append(sv('rect', { x: -22, y: -30, width: 44, height: 60, rx: 2, fill: '#a8783c', stroke: '#6b4422', 'stroke-width': 1.5 }), sv('path', { d: 'M0 -30V30', stroke: '#6b4422', 'stroke-width': 1.5 }), sv('circle', { cx: -4, cy: 0, r: 2, fill: '#ffc52e' }), sv('circle', { cx: 4, cy: 0, r: 2, fill: '#ffc52e' })),
  sonne: g => { g.append(sv('circle', { r: 13, fill: '#ffd75e' })); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.append(sv('path', { d: `M${(18 * Math.cos(a)).toFixed(1)} ${(18 * Math.sin(a)).toFixed(1)}L${(26 * Math.cos(a)).toFixed(1)} ${(26 * Math.sin(a)).toFixed(1)}`, stroke: '#ffd75e', 'stroke-width': 3, 'stroke-linecap': 'round' })); } },
  wolke: g => g.append(...[[-12, 2, 14], [4, -6, 16], [16, 4, 12], [0, 8, 14]].map(([x, y, r]) => sv('circle', { cx: x, cy: y, r, fill: '#c8d0e0' }))),
  jacke: g => g.append(sv('path', { d: 'M-10 -26L-28 -16L-30 20H-20V28H20V20H30L28 -16L10 -26C6 -20 -6 -20 -10 -26Z', fill: '#c0304a', stroke: '#7a1a2a', 'stroke-width': 1.5 }), sv('path', { d: 'M0 -20V28', stroke: '#7a1a2a', 'stroke-width': 1.5 })),
  muetze: g => g.append(sv('path', { d: 'M-24 14C-24 -10 -12 -20 0 -20S24 -10 24 14Z', fill: '#5aa2ff' }), sv('rect', { x: -26, y: 10, width: 52, height: 10, rx: 4, fill: '#2d5fb4' }), sv('circle', { cy: -22, r: 7, fill: '#eef2fb' })),
  schal: g => g.append(sv('path', { d: 'M-24 -10C-8 -2 8 -2 24 -10V0C8 8 -8 8 -24 0Z', fill: '#5fd17a' }), sv('path', { d: 'M10 2V28H20V0', fill: '#5fd17a' }), sv('path', { d: 'M12 28v4M16 28v4', stroke: '#5fd17a', 'stroke-width': 1.5 })),
  geschenk: g => g.append(sv('rect', { x: -22, y: -10, width: 44, height: 36, rx: 3, fill: '#a58bff' }), sv('rect', { x: -26, y: -18, width: 52, height: 10, rx: 2, fill: '#8a6ae8' }), sv('path', { d: 'M0 -18V26', stroke: '#ffc52e', 'stroke-width': 6 }), sv('path', { d: 'M0 -18C-12 -32 -20 -20 0 -18C20 -20 12 -32 0 -18Z', fill: 'none', stroke: '#ffc52e', 'stroke-width': 3 })),
  kerze: g => g.append(sv('rect', { x: -7, y: -12, width: 14, height: 40, rx: 2, fill: '#c0304a' }), sv('path', { d: 'M0 -14C-5 -20 0 -30 0 -32C5 -24 6 -20 0 -14Z', fill: '#ffd75e' })),
  tanne: g => g.append(sv('path', { d: 'M0 -30L-16 -8H-8L-24 12H-10L-28 26H28L10 12H24L8 -8H16Z', fill: '#2f7a42' }), sv('rect', { x: -4, y: 26, width: 8, height: 6, fill: '#6b4422' }), sv('path', { d: starPath(0, -30, 6, 2.5), fill: '#ffc52e' })),
  osterei: g => g.append(sv('ellipse', { cx: 0, cy: 2, rx: 18, ry: 24, fill: '#5fd17a' }), sv('path', { d: 'M-17 -4q8.5 -8 17 0t17 0M-15 10q7.5 6 15 0t15 0', stroke: '#ffc52e', 'stroke-width': 3, fill: 'none' })),
  handy: g => g.append(sv('rect', { x: -16, y: -28, width: 32, height: 56, rx: 6, fill: '#1a1a22', stroke: '#9aa7c7', 'stroke-width': 2 }), sv('rect', { x: -12, y: -20, width: 24, height: 38, rx: 2, fill: '#2d5fb4' }), sv('circle', { cy: 23, r: 2.5, fill: '#9aa7c7' })),
  brief: g => g.append(sv('rect', { x: -28, y: -18, width: 56, height: 36, rx: 3, fill: '#efe6cf', stroke: '#9a8a6a', 'stroke-width': 1.5 }), sv('path', { d: 'M-28 -16L0 4L28 -16', stroke: '#9a8a6a', 'stroke-width': 1.5, fill: 'none' })),
  herz: g => g.append(sv('path', { d: 'M0 24C-26 6 -30 -10 -20 -20C-12 -28 -2 -22 0 -14C2 -22 12 -28 20 -20C30 -10 26 6 0 24Z', fill: '#ff6f9f' })),
  stern: g => g.append(sv('path', { d: starPath(0, 0, 26, 11), fill: '#ffc52e' })),
  schluessel: g => g.append(sv('circle', { cx: -14, cy: 0, r: 12, fill: 'none', stroke: '#ffc52e', 'stroke-width': 5 }), sv('path', { d: 'M-2 0H28M20 0v9M26 0v6', stroke: '#ffc52e', 'stroke-width': 5, 'stroke-linecap': 'round' })),
  tablette: g => g.append(sv('rect', { x: -26, y: -16, width: 52, height: 32, rx: 4, fill: '#c8d0e0', stroke: '#6a7080' }), ...[-14, 0, 14].flatMap(x => [-6, 6].map(y => sv('circle', { cx: x, cy: y, r: 4.5, fill: '#eef2fb', stroke: '#9aa7c7' })))),
  pflaster: g => g.append(sv('rect', { x: -28, y: -9, width: 56, height: 18, rx: 9, fill: '#e8b88a', transform: 'rotate(-25)' }), sv('rect', { x: -9, y: -7, width: 18, height: 14, rx: 2, fill: '#f4d8b8', transform: 'rotate(-25)' })),
  muell: g => g.append(sv('path', { d: 'M-18 -16H18L14 28H-14Z', fill: '#5b6788', stroke: '#2a3560', 'stroke-width': 1.5 }), sv('rect', { x: -22, y: -24, width: 44, height: 8, rx: 2, fill: '#3a4a78' }), sv('path', { d: 'M-6 -8V20M6 -8V20', stroke: '#2a3560', 'stroke-width': 2 })),
  koffer: g => g.append(sv('rect', { x: -26, y: -16, width: 52, height: 40, rx: 6, fill: '#7a5aa8', stroke: '#3a2a5a', 'stroke-width': 1.5 }), sv('path', { d: 'M-8 -16v-8h16v8', stroke: '#3a2a5a', 'stroke-width': 4, fill: 'none' })),
  zug: g => g.append(sv('rect', { x: -30, y: -20, width: 60, height: 34, rx: 8, fill: '#c0304a' }), sv('rect', { x: -24, y: -14, width: 18, height: 12, rx: 2, fill: '#bcd8f0' }), sv('rect', { x: 0, y: -14, width: 18, height: 12, rx: 2, fill: '#bcd8f0' }), sv('circle', { cx: -16, cy: 18, r: 5, fill: '#1a1a22' }), sv('circle', { cx: 16, cy: 18, r: 5, fill: '#1a1a22' })),
  auto: g => g.append(sv('path', { d: 'M-30 10V-2L-20 -6L-12 -18H12L22 -6L30 -2V10Z', fill: '#5aa2ff', stroke: '#2d5fb4', 'stroke-width': 1.5 }), sv('path', { d: 'M-10 -14H-2V-6H-16ZM2 -14H10L16 -6H2Z', fill: '#bcd8f0' }), sv('circle', { cx: -16, cy: 12, r: 6, fill: '#1a1a22' }), sv('circle', { cx: 16, cy: 12, r: 6, fill: '#1a1a22' })),
  fuss: g => g.append(sv('path', { d: 'M-8 24C-20 24 -20 8 -14 -2C-10 -10 -12 -20 -4 -24C6 -26 10 -16 8 -6C6 4 10 14 4 22C2 24 -4 24 -8 24Z', fill: '#9aa7c7' }), ...[[-6, -30], [2, -31], [9, -28], [14, -24]].map(([x, y]) => sv('circle', { cx: x, cy: y, r: 3, fill: '#9aa7c7' })))
};
function ding(s, art, x, y, k = 1, rot = 0) { const g = sv('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` }); DINGE[art](g); s.append(g); return g; }
/* Reihe von Bildkarten zum Antippen: Der Text wird vorgelesen; liefert die Gruppen */
function bildKarten(ctx, s, liste, o = {}) {
  const n = liste.length, w = o.w || 420, y = o.y || 70, b = o.b || Math.min(92, (w - 20) / n - 8), x0 = (w - n * (b + 8) + 8) / 2;
  return liste.map(([art, wort, sage, farbe], i) => { const x = x0 + i * (b + 8) + b / 2, g = sv('g', { style: 'transition:transform .25s' }); g.append(sv('rect', { x: x - b / 2, y: y - b * 0.55, width: b, height: b * 1.1, rx: 10, fill: '#2a3560', stroke: farbe || '#3a4a80', 'stroke-width': farbe ? 2.2 : 1.5 })); ding(g, art, x, y - (o.ohneText ? 0 : 6), b / 84); if (!o.ohneText) { const t = tx(g, x, y + b * 0.47, wort, 'sm'); t.setAttribute('style', 'font:700 12.5px var(--f-body)'); g.lab = t; } s.append(g); tap(g, () => { g.style.transform = 'translateY(-5px)'; ctx.later(() => { g.style.transform = ''; }, 260); const z = sage || wort; if (!sag(z, 0.85)) ctx.cap(z); if (o.on) o.on(i); }, wort); return g; });
}
/* Satz aus Bausteinen; set(reihenfolge) schiebt die Bausteine an ihre Plätze (Wortstellung zeigen) */
function satzBau(ctx, s, woerter, y, o = {}) {
  const fs = o.fs || 17, B = woerter.map(([w, farbe]) => { const g = sv('g', { style: 'transition:transform .7s' }), wd = w.length * fs * 0.56 + 18; g.append(sv('rect', { x: 0, y: y - 18, width: wd, height: 34, rx: 8, fill: farbe || '#2a3560', stroke: '#6ea0ff', 'stroke-width': farbe ? 0 : 1.2 })); const t = tx(g, wd / 2, y + 5, w, farbe ? 'ink' : ''); t.setAttribute('style', `font:700 ${fs}px var(--f-body)`); s.append(g); return [g, wd]; });
  const set = ord => { const total = ord.reduce((a, i) => a + B[i][1] + 8, -8); let x = ((o.w || 420) - total) / 2; ord.forEach(i => { B[i][0].style.transform = `translate(${x.toFixed(1)}px,0)`; x += B[i][1] + 8; }); };
  set(woerter.map((_, i) => i)); return { set, B };
}
/* Uhr mit Zeigern; set(stunde, minute) */
function zeigerUhr(s, x, y, r = 50) {
  const g = sv('g', { transform: `translate(${x} ${y})` }); g.append(sv('circle', { r, fill: '#eef2fb', stroke: '#3a4a80', 'stroke-width': 4 }));
  for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6, t = tx(g, (r * 0.76 * Math.sin(a)).toFixed(1), (-r * 0.76 * Math.cos(a) + 5).toFixed(1), String(h), 'ink sm'); t.setAttribute('style', `font:700 ${Math.round(r * 0.24)}px var(--f-display)`); }
  for (let m = 0; m < 60; m++) { const a = m * Math.PI / 30; g.append(sv('path', { d: `M${(r * 0.92 * Math.sin(a)).toFixed(1)} ${(-r * 0.92 * Math.cos(a)).toFixed(1)}L${(r * (m % 5 ? 0.96 : 0.88) * Math.sin(a)).toFixed(1)} ${(-r * (m % 5 ? 0.96 : 0.88) * Math.cos(a)).toFixed(1)}`, stroke: '#3a2a18', 'stroke-width': m % 5 ? 0.8 : 1.6 })); }
  const hz = sv('path', { d: `M0 0V${-r * 0.5}`, stroke: '#2a1e14', 'stroke-width': r * 0.09, 'stroke-linecap': 'round' }), mz = sv('path', { d: `M0 0V${-r * 0.78}`, stroke: '#2d5fb4', 'stroke-width': r * 0.05, 'stroke-linecap': 'round' }); g.append(hz, mz, sv('circle', { r: r * 0.06, fill: '#c0304a' }));
  g.set = (h, m) => { hz.setAttribute('transform', `rotate(${((h % 12) * 30 + m * 0.5).toFixed(1)})`); mz.setAttribute('transform', `rotate(${(m * 6).toFixed(1)})`); };
  g.set(8, 0); s.append(g); return g;
}
/* Teddybär (für Körperteile; keine Menschen); liefert benannte Teile */
function teddy(s, x, y, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), F = '#b8844a', D = '#7a5228', T = {};
  const teil = (n, el) => { el.setAttribute('fill', F); el.setAttribute('stroke', D); el.setAttribute('stroke-width', 1.5); g.append(el); T[n] = el; return el; };
  teil('bein', sv('ellipse', { cx: -22, cy: 52, rx: 14, ry: 20 })); teil('bein2', sv('ellipse', { cx: 22, cy: 52, rx: 14, ry: 20 }));
  g.append(sv('ellipse', { cx: -22, cy: 66, rx: 10, ry: 6, fill: '#e8c89a' }), sv('ellipse', { cx: 22, cy: 66, rx: 10, ry: 6, fill: '#e8c89a' }));
  teil('arm', sv('ellipse', { cx: -36, cy: 10, rx: 10, ry: 22, transform: 'rotate(30 -36 10)' })); teil('arm2', sv('ellipse', { cx: 36, cy: 10, rx: 10, ry: 22, transform: 'rotate(-30 36 10)' }));
  teil('bauch', sv('ellipse', { cx: 0, cy: 18, rx: 28, ry: 34 })); g.append(sv('ellipse', { cx: 0, cy: 22, rx: 17, ry: 20, fill: '#e8c89a' }));
  teil('ohr', sv('circle', { cx: -24, cy: -48, r: 11 })); teil('ohr2', sv('circle', { cx: 24, cy: -48, r: 11 })); g.append(sv('circle', { cx: -24, cy: -48, r: 5, fill: '#e8c89a' }), sv('circle', { cx: 24, cy: -48, r: 5, fill: '#e8c89a' }));
  teil('kopf', sv('circle', { cx: 0, cy: -30, r: 26 })); g.append(sv('ellipse', { cx: 0, cy: -22, rx: 11, ry: 8, fill: '#e8c89a' }));
  T.nase = sv('ellipse', { cx: 0, cy: -26, rx: 4.5, ry: 3, fill: '#3a2414' }); g.append(T.nase, sv('path', { d: 'M0 -23v4M-5 -17q5 4 10 0', stroke: '#3a2414', 'stroke-width': 1.5, fill: 'none' }));
  T.auge = [-10, 10].map(cx => { const e = sv('circle', { cx, cy: -36, r: 3.2, fill: '#1a1a22' }); g.append(e); return e; });
  s.append(g); g.T = T; return g;
}
/* Startbild eines Kapitels: Gegenstände schweben, ihre Wörter leuchten auf; hinten eine Landschaft im Chiemgau */
function heroWoerter(host, dinge, cap, o = {}) {
  const ctx = heroCtx(host), s = board(host, 600, 300, o.label || 'Gegenstände des Kapitels schweben über einer Landschaft; ihre deutschen Wörter leuchten auf');
  s.append(sv('rect', { x: 0, y: 0, width: 600, height: 300, rx: 12, fill: linDef(s, gid('h'), o.oben || '#16306a', o.unten || '#6a7ab0') }));
  if (o.nacht) sky(ctx, s, 40, 0, 0, 600, 150, 4);
  const b = sv('g', { transform: 'translate(0 70) scale(1.43 1)' }); s.append(b); berge(b, 170, o.berg || '#3a4a78');
  s.append(sv('path', { d: 'M0 250C150 236 300 256 450 242C520 236 570 242 600 240V300H0Z', fill: o.wiese || '#4f7a44' }));
  if (o.szene) o.szene(s, ctx);
  const n = dinge.length, D = dinge.map(([art, wort], i) => { const x = 70 + i * (460 / Math.max(1, n - 1)), g = ding(s, art, x, 120, 0.9), t = tx(s, x, 185, wort, 'y'); t.setAttribute('style', 'font:700 17px var(--f-body);paint-order:stroke;stroke:#0a1126;stroke-width:3px'); return [g, t, x, i]; });
  host.append(el('div', { class: 'sc-cap', text: cap }));
  loop(ctx, t => D.forEach(([g, w, x, i]) => { const y = 120 + 10 * Math.sin(t * 1.2 + i * 1.3), q = (Math.sin(t * 0.7 - i * 0.9) + 1) / 2; g.setAttribute('transform', `translate(${x} ${y.toFixed(1)}) rotate(${(6 * Math.sin(t + i)).toFixed(1)}) scale(0.9)`); w.setAttribute('opacity', (0.25 + 0.75 * q).toFixed(2)); }));
}
/* ---------- Menschen: Bausteine aus mensch.js (wortgleich aus bio5-mensch.html), Regeln in claude/menschenfiguren-anleitung.md.
   Jede Figur eigene Kleidung, Frisur, Haut; kein Kopftuch. person(): Füße bei y = 0, Höhe etwa 47. ---------- */
const KLEID = [
  ['#3f7fd0', { hairC: '#5a3a22' }],
  ['#e0604a', { hair: 'lang', hairC: '#2a1a10', skin: '#c68c64', top: 'hoodie', bottom: 'rock', pants: '#34406a', shoe: '#eef2fb', sole: '#9aa4c0' }],
  ['#4fae6a', { hair: 'bob', hairC: '#d8b060', skin: '#f0c8a8', top: 'lang', muster: 'streifen', c2: '#eef2fb', pants: '#2a3350', shoe: '#c0304a' }],
  ['#a58bff', { skin: '#8a5a3a', hairC: '#141010', bottom: 'kurz', pants: '#4a5a7a', shoe: '#ffb02e' }],
  ['#ffb02e', { hair: 'lang', hairC: '#7a3a1a', skin: '#f2cfb0', muster: 'stern', c2: '#eef2fb', pants: '#5a4a3a', shoe: '#3a3a48' }],
  ['#2aa8a0', { hairC: '#3a2414', skin: '#d8a070', top: 'hoodie', pants: '#333a4a', shoe: '#4a8ae0' }],
  ['#c0304a', { hair: 'bob', hairC: '#1a1210', skin: '#b07850', top: 'lang', muster: 'balken', c2: '#ffc52e', bottom: 'rock', pants: '#2a2a3a', shoe: '#6b4422' }]
];
function mensch(s, x, y, k, i, o = {}) {
  const [c, b] = KLEID[i % KLEID.length], g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), p = MENSCH.person(c, Object.assign({}, b, o));
  g.append(sv('ellipse', { cx: 0, cy: 0.4, rx: 9, ry: 1.6, fill: '#000814', opacity: 0.28 }), p); s.append(g); g.p = p; return g;
}
/* Brustbild: unten Mitte bei x, y; Höhe 124 · k */
function bueste(s, x, y, k, c, o = {}) { const b = MENSCH.artBust(c, o); b.setAttribute('transform', `translate(${x} ${y}) scale(${k})`); s.append(b); return b; }
/* Antike Kleidung (antik-figuren.js): Vorderansicht oder Seitenansicht (Blick nach rechts, mit links: true gespiegelt) */
function antikFig(s, x, y, k, kleid, o = {}, seite = false, links = false) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${links ? -k : k} ${k})` }), p = seite ? MENSCH.antikSide(kleid, o) : MENSCH.antik(kleid, o);
  g.append(sv('ellipse', { cx: 0, cy: 0.4, rx: seite ? 12 : 9, ry: seite ? 2.2 : 1.6, fill: '#000814', opacity: 0.25 }), p); s.append(g); g.p = p; return g;
}
/* ---------- Max und Moritz (Wilhelm Busch, 1865), selbst gezeichnet mit person(): Jacke, Kniehose, Strümpfe; Moritz mit hochstehender Haarlocke.
   Aufruf maxMoritz(s, [x, y, k] für Max, [x, y, k] für Moritz, Haltung Max, Haltung Moritz); gezeichnet von hinten nach vorn. ---------- */
function maxMoritz(s, pa, pb, oa = {}, ob = {}) {
  const M = [['max', pa, '#4f6a3e', Object.assign({ top: 'lang', bottom: 'kurz', pants: '#3a3a46', shoe: '#2a2018', sole: '#141010', hairC: '#2a1a10', skin: '#f0c8a6', tilt: 3 }, oa)],
    ['moritz', pb, '#8a4a34', Object.assign({ top: 'lang', bottom: 'kurz', pants: '#5a4a3a', shoe: '#2a2018', sole: '#141010', hairC: '#c8963e', skin: '#f2cfb0', armL: 'locker', tilt: -4 }, ob)]];
  const R = {};
  M.sort((a, b) => a[1][1] - b[1][1]).forEach(([n, [x, y, k], c, o]) => {
    const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }), p = MENSCH.person(c, o);
    g.append(sv('ellipse', { cx: 0, cy: 0.4, rx: 9, ry: 1.6, fill: '#000814', opacity: 0.28 }), p); s.append(g);
    /* Jacke von 1865: Knopfreihe und heller Kragen */
    p.firstChild.append(...[-73, -67, -61, -55].map(y => sv('circle', { cx: 0, cy: y, r: 0.85, fill: '#e8d8a8', opacity: 0.9 })), sv('path', { d: 'M-4.2 -80.6Q0 -77.4 4.2 -80.6L3.2 -78.2Q0 -76.4 -3.2 -78.2Z', fill: '#f2ede0' }));
    if (n === 'moritz') { const head = [...p.querySelectorAll('g')].find(e => (e.getAttribute('transform') || '').includes('translate(0 -84.6)'));
      if (head) head.append(sv('path', { d: 'M-1 -99.4C-1.8 -103.8 .4 -107.8 4.4 -109.2C2.4 -106.4 2.2 -102.8 3.4 -99.5Z', fill: o.hairC }), sv('path', { d: 'M.2 -100.6C.2 -103.6 1.4 -106 3.2 -107.4C2.2 -105 2 -102.8 2.4 -100.6Z', fill: 'rgba(255,240,200,.35)' })); }
    R[n] = g;
  });
  return R;
}
/* Onkel Fritz im Fenster: Brustbild hinter der Scheibe, Fensterrahmen darüber */
function fensterBueste(s, x, y, w, h, k, c, o = {}) {
  const id = gid('c'), cp = sv('clipPath', { id }); cp.append(sv('rect', { x, y, width: w, height: h })); const d = sv('defs', {}); d.append(cp); s.append(d);
  s.append(sv('rect', { x, y, width: w, height: h, fill: '#2a3048' }));
  const g = sv('g', { 'clip-path': `url(#${id})` }); s.append(g); const b = MENSCH.artBust(c, o); b.setAttribute('transform', `translate(${x + w / 2} ${y + h + 6}) scale(${k})`); g.append(b);
  s.append(sv('rect', { x, y, width: w, height: h, fill: 'none', stroke: '#6b4422', 'stroke-width': 3 }), sv('path', { d: `M${x + w / 2} ${y}v${h}`, stroke: '#6b4422', 'stroke-width': 1.5, opacity: 0 }));
  return g;
}
/* ---------- Max und Moritz: Originalzeichnungen von Wilhelm Busch (1865), Ausgabe Braun und Schneider, München, 53. Auflage 1906.
   Vorgabe Norbert, 05.12.2026: nur Originalmaterial, nicht nachzeichnen, nicht umfärben. build.py bettet die Bilder (MMB) ein.
   mmBild(s, nr, x, y, b): Bild mit Rahmen, Breite b, Höhe nach Seitenverhältnis; liefert die Gruppe mit .h (Höhe). ---------- */
function mmBild(s, nr, x, y, b, o = {}) {
  const [src, w, h] = MMB[nr], H = b * h / w, g = sv('g', {});
  g.append(sv('rect', { x: x - 3, y: y - 3, width: b + 6, height: H + 6, rx: 3, fill: o.rahmen || '#d8c8a0' }), sv('image', { href: src, x, y, width: b, height: H, preserveAspectRatio: 'xMidYMid meet' }));
  s.append(g); g.h = H; return g;
}
