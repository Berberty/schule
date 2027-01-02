'use strict';/*teil*/
/* Programmzeilen als Block in einer Antwortkarte: CODEL('for (…) {', '    schritt();', '}') */
const CODEL = (...l) => l.map(x => `<code style='font-family:${typeof MONO !== 'undefined' ? MONO : 'monospace'};font-size:.8em;white-space:nowrap'>${x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '&nbsp;')}</code>`).join('<br>');

/* ===================== Informatik: gemeinsame Bilder ===================== */
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Courier New",monospace';
const NBS = s => String(s).replace(/ /g, ' ');
function mtx(s, x, y, str, cls, anchor, fs) { const t = tx(s, x, y, NBS(str), cls, anchor); t.setAttribute('style', `font-family:${MONO};font-size:${fs || 14}px;font-weight:500`); return t; }
/* Pfeil von (x1,y1) nach (x2,y2) mit Spitze */
function arrow(s, x1, y1, x2, y2, cls, head) {
  const c = cls || 'w', h = head || 9, a = Math.atan2(y2 - y1, x2 - x1);
  s.append(sv('line', { class: 'bk ' + c, x1, y1, x2: x2 - Math.cos(a) * h * .6, y2: y2 - Math.sin(a) * h * .6, style: 'stroke-width:2.2' }));
  const p = [[x2, y2], [x2 - Math.cos(a - .45) * h, y2 - Math.sin(a - .45) * h], [x2 - Math.cos(a + .45) * h, y2 - Math.sin(a + .45) * h]];
  poly(s, p.map(q => q.map(v => +v.toFixed(1))), 'fill-' + c);
}
function line(s, x1, y1, x2, y2, cls, w) { s.append(sv('line', { class: 'bk ' + (cls || 'w'), x1, y1, x2, y2, style: `stroke-width:${w || 2}` })); }
function box(s, x, y, w, h, cls, rx) { const r = sv('rect', { class: cls || 'tile', x, y, width: w, height: h, rx: rx == null ? 8 : rx }); s.append(r); return r; }
/* Programmtext: Zeilen, wahlweise hervorgehoben */
function code(ctx, lines, o = {}) {
  const lh = o.lh || 22, fs = o.fs || 14, h = o.h || lines.length * lh + 22, s = board(ctx, 420, h, o.label || 'Programmtext');
  box(s, 8, 6, 404, h - 12, 'tile', 10);
  lines.forEach((l, i) => {
    if (o.hl && o.hl.includes(i)) s.append(sv('rect', { class: 'fill-y', x: 12, y: 11 + i * lh, width: 396, height: lh - 2, rx: 4, opacity: .2 }));
    mtx(s, 20, 11 + i * lh + lh * .72, l, o.cls && o.cls[i] || '', 'start', fs);
  });
  return s;
}
/* Tabelle: head = Spaltennamen, rows = Zeilen; o.w = Spaltenbreiten, o.hl = {r: Zeilen, c: Spalten}, o.mark = {'r,c': Klasse} */
function table2(s, x0, y0, head, rows, o = {}) {
  const n = head.length, W = o.width || 404, w = o.w || head.map(() => W / n), rh = o.rh || 28;
  let x = x0; const xs = w.map(v => { const a = x; x += v; return a; });
  if (o.title) tx(s, x0 + W / 2, y0 - 8, o.title, 'dim sm');
  head.forEach((hd, c) => { box(s, xs[c], y0, w[c], rh, 'tile', 0); tx(s, xs[c] + w[c] / 2, y0 + rh * .68, hd, (o.hc && o.hc[c]) || 'dim sm'); });
  rows.forEach((r, ri) => r.forEach((v, c) => {
    const y = y0 + rh * (ri + 1), m = o.mark && o.mark[ri + ',' + c];
    const hi = (o.hl && ((o.hl.r || []).includes(ri) || (o.hl.c || []).includes(c)));
    box(s, xs[c], y, w[c], rh, hi ? 'tile on' : 'tile', 0);
    const t = tx(s, xs[c] + w[c] / 2, y + rh * .68, String(v), m || (o.fs ? '' : 'sm'));
    if (o.mono) t.setAttribute('style', `font-family:${MONO};font-size:13px`);
  }));
  return { xs, w, rh, y0 };
}
function tableB(ctx, head, rows, o = {}) { const rh = o.rh || 28, h = o.h || rh * (rows.length + 1) + (o.title ? 30 : 14); const s = board(ctx, 420, h, o.label || 'Tabelle'); table2(s, 8, o.title ? 24 : 6, head, rows, o); return s; }
/* Objektkarte: name : KLASSE, darunter Attributwerte */
function objCard(s, x, y, w, name, cls, attrs, hl) {
  const h = 34 + attrs.length * 24 + 8; box(s, x, y, w, h, hl ? 'tile on' : 'tile', 8); line(s, x, y + 32, x + w, y + 32, 'b', 1.5);
  const t = tx(s, x + w / 2, y + 22, `${name} : ${cls}`, 'y'); t.setAttribute('text-decoration', 'underline');
  attrs.forEach((a, i) => tx(s, x + 12, y + 54 + i * 24, a, '', 'start'));
  return h;
}
/* Klassenkarte: Name, Attribute, Methoden */
function classCard(s, x, y, w, name, attrs, meths) {
  const h = 34 + attrs.length * 22 + 10 + meths.length * 22 + 8; box(s, x, y, w, h, 'tile on', 8);
  tx(s, x + w / 2, y + 22, name, 'y'); line(s, x, y + 32, x + w, y + 32, 'b', 1.5);
  attrs.forEach((a, i) => tx(s, x + 12, y + 52 + i * 22, a, 'sm', 'start'));
  const ym = y + 40 + attrs.length * 22; line(s, x, ym, x + w, ym, 'b', 1.5);
  meths.forEach((m, i) => tx(s, x + 12, ym + 20 + i * 22, m, 'sm', 'start'));
  return h;
}
/* Knoten eines Graphen oder Baums */
function node(s, x, y, label, cls, r) { s.append(sv('circle', { class: 'fill-' + (cls || 'b'), cx: x, cy: y, r: r || 17 })); return tx(s, x, y + 5, label, 'ink'); }
function rnode(s, x, y, w, label, cls) { box(s, x - w / 2, y - 16, w, 32, cls ? 'fill-' + cls : 'tile', 7); return tx(s, x, y + 5, label, cls ? 'ink' : ''); }
/* Kleine Figur Bildschirm/Rechner für Netze */
function pc(s, x, y, label, cls) { gIn(s, gLaptop(x, y + 17, .62)); if (label) tx(s, x, y + 36, label, 'sm'); }
function server(s, x, y, label) { gIn(s, gServer(x, y + 28, .55)); if (label) tx(s, x, y + 46, label, 'sm'); }
function router(s, x, y, label) { gIn(s, gRouter(x, y + 12, .55)); if (label) tx(s, x, y + 36, label, 'sm'); }
/* Raster mit Roboter (Algorithmen) */
function robotGrid(ctx, o) {
  const c = o.cols, r = o.rows, u = o.u || 40, W = c * u, H = r * u, x0 = (420 - W) / 2, y0 = 10, s = board(ctx, 420, H + 20, o.label || 'Raster mit Roboter');
  for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) box(s, x0 + i * u, y0 + j * u, u, u, 'tile', 0);
  (o.walls || []).forEach(([i, j]) => box(s, x0 + i * u + 3, y0 + j * u + 3, u - 6, u - 6, 'fill-r', 3));
  (o.marks || []).forEach(([i, j]) => s.append(sv('circle', { class: 'fill-y', cx: x0 + i * u + u / 2, cy: y0 + j * u + u / 2, r: u * .16 })));
  if (o.goal) { box(s, x0 + o.goal[0] * u + 5, y0 + o.goal[1] * u + 5, u - 10, u - 10, 'fill-g', 4); s.lastChild.setAttribute('opacity', '.55'); tx(s, x0 + o.goal[0] * u + u / 2, y0 + o.goal[1] * u + u / 2 + 5, 'Ziel', 'ink sm'); }
  if (o.path) { const p = o.path.map(([i, j]) => `${x0 + i * u + u / 2},${y0 + j * u + u / 2}`).join(' '); s.append(sv('polyline', { class: 'bk y', points: p, style: 'stroke-dasharray:5 5;stroke-width:2.5' })); }
  const rob = sv('g'); s.append(rob);
  const put = (i, j, d) => { rob.innerHTML = ''; const cx = x0 + i * u + u / 2, cy = y0 + j * u + u / 2, k = u * .3; rob.append(sv('circle', { class: 'fill-b', cx, cy, r: u * .34 })); const a = [0, 90, 180, 270][d] * Math.PI / 180; poly(rob, [[cx + Math.cos(a) * k * 1.25, cy + Math.sin(a) * k * 1.25], [cx + Math.cos(a + 2.4) * k, cy + Math.sin(a + 2.4) * k], [cx + Math.cos(a - 2.4) * k, cy + Math.sin(a - 2.4) * k]].map(q => q.map(v => +v.toFixed(1))), 'fill-w'); };
  put(o.start[0], o.start[1], o.start[2] || 0);
  /* Ablauf vorspielen: Befehle S (Schritt), L (links drehen), R (rechts drehen) */
  s.run = (cmds, ctx2) => { let [i, j, d] = [o.start[0], o.start[1], o.start[2] || 0]; let k = 0; const go = () => { if (k >= cmds.length) return; const cm = cmds[k++]; if (cm === 'S') { i += [1, 0, -1, 0][d]; j += [0, 1, 0, -1][d]; } else if (cm === 'L') d = (d + 3) % 4; else if (cm === 'R') d = (d + 1) % 4; put(i, j, d); ctx2.later(go, 380); }; ctx2.later(go, 300); };
  return s;
}
/* Datenflussdiagramm: Eingaben links, Funktion als Oval, Ausgabe rechts */
function flow(s, ins, fn, out, o = {}) {
  const y0 = o.y || 20, gap = o.gap || 50, cy = y0 + (ins.length - 1) * gap / 2 + 17, fx = o.fx || 230;
  ins.forEach((t, i) => { const y = y0 + i * gap; rnode(s, 70, y + 17, 120, t); arrow(s, 130, y + 17, fx - 46, cy, 'w'); });
  s.append(sv('ellipse', { class: 'fill-y', cx: fx, cy, rx: 46, ry: 24 })); tx(s, fx, cy + 5, fn, 'ink');
  if (out != null) { arrow(s, fx + 46, cy, fx + 84, cy, 'w'); rnode(s, fx + 134, cy, 96, out, o.outc); }
  return cy;
}
const C2 = (v, h) => ({ v: String(v), h: h == null ? String(v) : h });
const CODE = s => `<code style="font-family:${MONO};font-size:.95em;white-space:nowrap">${s}</code>`;
/* Struktogramm: Einträge sind Text (Anweisung), {loop: 'Kopf', body: [...]} oder {if: 'Bedingung', then: [...], else: [...]} */
function strukH(items) { return items.reduce((a, it) => a + (typeof it === 'string' ? 30 : it.loop ? 30 + strukH(it.body) : 44 + Math.max(strukH(it.then), strukH(it.else || []), 30)), 0); }
function strukDraw(s, items, x, y, w) {
  items.forEach(it => {
    if (typeof it === 'string') { box(s, x, y, w, 30, 'tile', 0); mtx(s, x + 10, y + 20, it, '', 'start', 13); y += 30; }
    else if (it.loop) { const hb = strukH(it.body); box(s, x, y, w, 30 + hb, 'tile on', 0); mtx(s, x + 10, y + 20, it.loop, 'y', 'start', 13); strukDraw(s, it.body, x + 22, y + 30, w - 22); y += 30 + hb; }
    else { const ht = Math.max(strukH(it.then), strukH(it.else || []), 30); box(s, x, y, w, 44, 'tile on', 0); line(s, x, y, x + w / 2, y + 44, 'b', 1.5); line(s, x + w, y, x + w / 2, y + 44, 'b', 1.5); mtx(s, x + w / 2, y + 18, it.if, 'y', 'middle', 13); tx(s, x + 14, y + 38, 'wahr', 'g sm', 'start'); tx(s, x + w - 14, y + 38, 'falsch', 'r sm', 'end');
      const th = it.then, el2 = it.else || []; strukDraw(s, th, x, y + 44, w / 2); if (el2.length) strukDraw(s, el2, x + w / 2, y + 44, w / 2); else { box(s, x + w / 2, y + 44, w / 2, ht, 'tile', 0); tx(s, x + w * .75, y + 44 + ht / 2 + 5, '–', 'dim'); }
      if (strukH(th) < ht) box(s, x, y + 44 + strukH(th), w / 2, ht - strukH(th), 'tile', 0); if (el2.length && strukH(el2) < ht) box(s, x + w / 2, y + 44 + strukH(el2), w / 2, ht - strukH(el2), 'tile', 0);
      y += 44 + ht; }
  });
}
function struk(ctx, items, o = {}) { const h = strukH(items) + 16, s = board(ctx, 420, h, o.label || 'Struktogramm'); strukDraw(s, items, o.x || 40, 8, o.w || 340); return s; }

/* ===================== Informatik: Bilder mit Bewegung (Entwurf 2.12.2026) =====================
   Alles selbst gezeichnet. Bewegung läuft über die Taktschleife des Gerüsts (ctx.add) und hält an,
   sobald die Folie wechselt. Bei „Bewegung reduzieren“ springt alles sofort ans Ende. */
const GX = { floorA: '#17224a', floorB: '#1c2a56', grid: '#26386a', room: '#5058b0', brick: '#b65a4c', brick2: '#c9705f', mortar: '#6b2b27',
  body1: '#9cc2ff', body2: '#4a7be0', ink: '#0d1630', visor: '#e8f0ff', led: '#ffc52e', goal: '#4fd494', coin: '#ffc52e', coin2: '#d99a12',
  kw: '#c9a2ff', fn: '#8fb8ff', num: '#ffb27a', str: '#7fe0a8', com: '#6f7fa8', txt: '#d4dcf0', dim: '#8f9cc0' };
let GXID = 0;
(function () { if (document.getElementById('gx-css')) return; const st = document.createElement('style'); st.id = 'gx-css'; st.textContent = `
@keyframes gxBlink{0%,70%,100%{opacity:1}80%,90%{opacity:.15}}
@keyframes gxPulse{0%,100%{opacity:.35}50%{opacity:.8}}
@keyframes gxCoin{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.35)}}
@keyframes gxRoll{to{stroke-dashoffset:-10}}
.gx-roll{animation:gxRoll .9s linear infinite}
@keyframes gxFlag{0%,100%{transform:skewY(0)}50%{transform:skewY(-8deg)}}
.gx-led{animation:gxBlink 2.4s infinite}
.gx-glow{animation:gxPulse 2.2s ease-in-out infinite}
.gx-coin{animation:gxCoin 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.gx-flag{animation:gxFlag 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}
.gx-btn{display:inline-flex;align-items:center;gap:.35rem}
.gx-btn svg{width:.8em;height:.8em}
.gx-st{font:700 .78rem/1 var(--f-display,sans-serif);letter-spacing:.06em;text-transform:uppercase;padding:.42rem .7rem;border-radius:99px;background:#2c2080;color:#d4dcf0}
.gx-st.ok{background:#4fd494;color:#0d1630}.gx-st.no{background:#ff8a80;color:#0d1630}
@media (prefers-reduced-motion:reduce){.gx-led,.gx-glow,.gx-coin,.gx-flag,.gx-roll{animation:none}}`; document.head.append(st); })();
const gxEase = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
/* Taktgeber: im Gerüst über ctx.add, sonst (Startbild) eigene Schleife, die endet, wenn das Bild verschwindet */
function gxLoop(ctx, s, tick) {
  const o = { tick };
  if (ctx.add) return ctx.add(o);
  let last = performance.now(); const f = now => { if (!s.isConnected) return; o.tick(Math.max(0, Math.min(.05, (now - last) / 1000))); last = now; requestAnimationFrame(f); }; requestAnimationFrame(f); return o;
}
function gxLater(ctx, fn, ms) { return ctx.later ? ctx.later(fn, ms) : setTimeout(fn, ms); }
/* Knopf in der Bildleiste, mit Abspielzeichen */
function gxBtn(ctx, label, fn) {
  const b = sbtn(ctx, label, fn); b.classList.add('gx-btn');
  if (/^(Abspielen|Nochmal|Ausprobieren|Ausführen|Schritt)/.test(label)) b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0.5L9.5 5L1 9.5Z" fill="currentColor"/></svg>');
  if (typeof refit === 'function') setTimeout(refit, 0);
  return b;
}
/* Statusanzeige in der Leiste unter dem Bild (Ziel erreicht, gegen die Wand …) */
function gxStatus(ctx) {
  if (!ctx || !ctx.sceneEl || !ctx.later) return { show() {}, hide() {} };
  let sp = null;
  const mk = () => { if (sp) return; if (!ctx.row) { ctx.row = el('div', { class: 'sc-row' }); ctx.sceneEl.append(ctx.row); } sp = el('span', { class: 'gx-st', role: 'status' }); ctx.row.append(sp); };
  return { show(text, kind) { mk(); sp.textContent = text; sp.className = 'gx-st ' + (kind || 'info'); sp.hidden = false; if (typeof refit === 'function') refit(); }, hide() { if (sp) sp.hidden = true; } };
}
/* ---------- Der Roboter: Lagerroboter, Draufsicht (Mittelpunkt 0,0, blickt nach rechts) ----------
   Flacher, orangefarbener Transportroboter mit gelb-schwarzem Warnrand, wie in großen Versandlagern.
   In der Mitte der Hubteller, vorn die schwarze Sensorleiste mit Statuslicht und zwei Scheinwerfern.
   pose(x, y, Winkel, Wippen, Weg links, Weg rechts): der Hubteller dreht sich beim Fahren mit; lift() hebt ihn kurz an. */
function gxRobot(s, u) {
  if (window.GX_VAR === 'A') return gxRobotA(s, u);
  const k = 'gxr' + (++GXID), R = u * .46;
  const lg = (id, st, x2 = 1, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  let stripes = ''; for (let i = -10; i <= 10; i++) stripes += `<path d="M${i * R * .16} ${-R}l${R * .4} ${R * 2}" stroke="#14171f" stroke-width="${R * .07}"/>`;
  const outer = sv('g'), bod = sv('g');
  bod.innerHTML = `<defs>${lg(k + 'b', [[0, '#ffa040'], [1, '#d96a12']])}${lg(k + 't', [[0, '#3a4256'], [1, '#1b2030']], 0, 1)}${lg(k + 'h', [[0, '#e6ebf4'], [1, '#8f9ab3']], 0, 1)}<linearGradient id="${k}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff4c8" stop-opacity="0"/></linearGradient><clipPath id="${k}c"><rect x="${-R * .9}" y="${-R * .9}" width="${R * 1.8}" height="${R * 1.8}" rx="${R * .16}"/></clipPath></defs>
  <rect x="${-R * .92}" y="${-R * .92}" width="${R * 1.85}" height="${R * 1.85}" rx="${R * .18}" fill="#000" opacity=".32" transform="translate(${R * .07} ${R * .09})"/>
  <path d="M${R * .9} ${-R * .3}L${R * 1.42} ${-R * .52}A${R * 1} ${R * 1} 0 0 1 ${R * 1.42} ${R * .52}L${R * .9} ${R * .3}Z" fill="url(#${k}l)"/>
  <g clip-path="url(#${k}c)"><rect x="${-R * .9}" y="${-R * .9}" width="${R * 1.8}" height="${R * 1.8}" fill="#ffc52e"/>${stripes}</g>
  <rect x="${-R * .9}" y="${-R * .9}" width="${R * 1.8}" height="${R * 1.8}" rx="${R * .16}" fill="none" stroke="#14171f" stroke-width="${R * .03}"/>
  <rect x="${-R * .74}" y="${-R * .74}" width="${R * 1.48}" height="${R * 1.48}" rx="${R * .12}" fill="url(#${k}b)" stroke="#7a3a08" stroke-width="${R * .03}"/>
  <rect x="${-R * .7}" y="${-R * .7}" width="${R * 1.4}" height="${R * .3}" rx="${R * .1}" fill="#fff" opacity=".1"/>
  ${[[-.58, -.58], [-.58, .58], [.42, -.58], [.42, .58]].map(([x, y]) => `<circle cx="${x * R}" cy="${y * R}" r="${R * .045}" fill="#7a3a08"/>`).join('')}
  <g data-lift><circle cx="0" cy="0" r="${R * .46}" fill="url(#${k}t)" stroke="#0d1630" stroke-width="${R * .03}"/>
  <g data-hub>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 0L${R * .4 * Math.cos(i * Math.PI / 3)} ${R * .4 * Math.sin(i * Math.PI / 3)}" stroke="#5a6480" stroke-width="${R * .035}" stroke-linecap="round"/>`).join('')}</g>
  <circle cx="0" cy="0" r="${R * .4}" fill="none" stroke="#56607a" stroke-width="${R * .02}"/>
  <circle cx="0" cy="0" r="${R * .12}" fill="url(#${k}h)" stroke="#0d1630" stroke-width="${R * .02}"/></g>
  <rect x="${R * .52}" y="${-R * .36}" width="${R * .16}" height="${R * .72}" rx="${R * .06}" fill="#14171f"/>
  ${[-.25, .25].map(y => `<rect x="${R * .55}" y="${y * R - R * .06}" width="${R * .1}" height="${R * .12}" rx="${R * .03}" fill="#eef2fb" opacity=".9"/>`).join('')}
  <circle class="gx-led" cx="${R * .6}" cy="0" r="${R * .06}" fill="#4fd494"/>`;
  outer.append(bod); s.append(outer);
  const hub = bod.querySelector('[data-hub]'), lift = bod.querySelector('[data-lift]');
  const cargo = sv('g', { opacity: 0 }); cargo.innerHTML = `<rect x="${-R * .34}" y="${-R * .34}" width="${R * .68}" height="${R * .68}" rx="${R * .05}" fill="#c98d4e" stroke="#7a4f22" stroke-width="${R * .04}"/><rect x="${-R * .3}" y="${-R * .3}" width="${R * .6}" height="${R * .22}" fill="#d9a466"/><line x1="0" y1="${-R * .34}" x2="0" y2="${R * .34}" stroke="#ead0a2" stroke-width="${R * .1}"/>`; lift.append(cargo);
  const cnt = sv('text', { x: 0, y: R * .14, 'text-anchor': 'middle', style: `font:800 ${R * .38}px var(--f-display,sans-serif)`, fill: '#3b2410', opacity: 0 }); lift.append(cnt);
  return { outer, bod, r: R,
    load(n) { cargo.setAttribute('opacity', n > 0 ? 1 : 0); cnt.setAttribute('opacity', n > 1 ? 1 : 0); cnt.textContent = n; },
    pose(x, y, a, bob, rl, rr) {
      outer.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`); bod.setAttribute('transform', `rotate(${a.toFixed(1)})`);
      if (rl != null) hub.setAttribute('transform', `rotate(${(((rl + rr) * 3) % 360).toFixed(1)})`);
      lift.setAttribute('transform', `scale(${(1 + (bob || 0)).toFixed(3)})`); } };
}
/* Variante A: schlichter Lagerroboter, flach gezeichnet wie die Halle */
function gxRobotA(s, u) {
  const R = u * .46, outer = sv('g'), bod = sv('g');
  bod.innerHTML = `<rect x="${-R * .84}" y="${-R * .84}" width="${R * 1.68}" height="${R * 1.68}" rx="${R * .3}" fill="#000" opacity=".28" transform="translate(${R * .06} ${R * .08})"/>
  <rect x="${-R * .84}" y="${-R * .84}" width="${R * 1.68}" height="${R * 1.68}" rx="${R * .3}" fill="#ee8a2e" stroke="#8a4510" stroke-width="${R * .05}"/>
  <rect x="${R * .5}" y="${-R * .56}" width="${R * .24}" height="${R * 1.12}" rx="${R * .1}" fill="#1b2030"/>
  <g data-lift><circle cx="0" cy="0" r="${R * .4}" fill="#2a3142"/><g data-hub><path d="M${-R * .26} 0H${R * .26}M0 ${-R * .26}V${R * .26}" stroke="#56607a" stroke-width="${R * .07}" stroke-linecap="round"/></g></g>
  <circle class="gx-led" cx="${R * .62}" cy="0" r="${R * .08}" fill="#4fd494"/>`;
  outer.append(bod); s.append(outer);
  const hub = bod.querySelector('[data-hub]'), lift = bod.querySelector('[data-lift]');
  const cargo = sv('g', { opacity: 0 }); cargo.innerHTML = `<rect x="${-R * .34}" y="${-R * .34}" width="${R * .68}" height="${R * .68}" rx="${R * .05}" fill="#c98d4e" stroke="#7a4f22" stroke-width="${R * .04}"/><line x1="0" y1="${-R * .34}" x2="0" y2="${R * .34}" stroke="#ead0a2" stroke-width="${R * .1}"/>`; lift.append(cargo);
  const cnt = sv('text', { x: 0, y: R * .14, 'text-anchor': 'middle', style: `font:800 ${R * .38}px var(--f-display,sans-serif)`, fill: '#3b2410', opacity: 0 }); lift.append(cnt);
  return { outer, bod, r: R,
    load(n) { cargo.setAttribute('opacity', n > 0 ? 1 : 0); cnt.setAttribute('opacity', n > 1 ? 1 : 0); cnt.textContent = n; },
    pose(x, y, a, bob, rl, rr) {
      outer.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`); bod.setAttribute('transform', `rotate(${a.toFixed(1)})`);
      if (rl != null) hub.setAttribute('transform', `rotate(${(((rl + rr) * 3) % 360).toFixed(1)})`);
      lift.setAttribute('transform', `scale(${(1 + (bob || 0)).toFixed(3)})`); } };
}
/* Variante B: aufwendige Halle – Betonboden mit Körnung und Lichtflecken, Reifenspuren, Regale mit Paletten,
   Etiketten und Seitenflächen, Warnstreifen am Boden, Abholpunkte, Förderband als Abgabestation */
function gxHallB(s, o, g) {
  const { x0, y0, W, H, u, c, rr, cx, cy, hid } = g;
  let dots = ''; for (let i = 0; i < 26; i++) { const a = (i * 97) % 41, b = (i * 53 + 11) % 41; dots += `<circle cx="${a}" cy="${b}" r="${.4 + (i % 3) * .35}" fill="${i % 2 ? '#fff' : '#000'}" opacity="${i % 2 ? .05 : .16}"/>`; }
  const d = sv('defs'); s.append(d);
  d.innerHTML = `<pattern id="${hid}n" width="41" height="41" patternUnits="userSpaceOnUse">${dots}</pattern>
   <pattern id="${hid}z" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#14171f"/><rect width="4" height="8" fill="#e8b12a"/></pattern>
   <pattern id="${hid}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="7" fill="#4fd494" opacity=".3"/></pattern>
   <radialGradient id="${hid}l"><stop offset="0" stop-color="#fff6dc" stop-opacity=".13"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
   <radialGradient id="${hid}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
   <linearGradient id="${hid}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7be0"/><stop offset="1" stop-color="#2c4fa8"/></linearGradient>`;
  /* Hallenwand */
  s.append(sv('rect', { x: x0 - 9, y: y0 - 9, width: W + 18, height: H + 18, rx: 6, fill: '#3a4255', stroke: '#1a1f2c', 'stroke-width': 2 }));
  for (let i = 0; i <= c; i++) [y0 - 6, y0 + H + 6].forEach(yy => s.append(sv('circle', { cx: x0 + i * u, cy: yy, r: 1.6, fill: '#1a1f2c' })));
  for (let j = 0; j <= rr; j++) [x0 - 6, x0 + W + 6].forEach(xx => s.append(sv('circle', { cx: xx, cy: y0 + j * u, r: 1.6, fill: '#1a1f2c' })));
  /* Boden */
  s.append(sv('rect', { x: x0, y: y0, width: W, height: H, fill: '#2a3142' }));
  for (let i = 0; i < c; i++) for (let j = 0; j < rr; j++) s.append(sv('rect', { x: x0 + i * u, y: y0 + j * u, width: u, height: u, fill: '#000', opacity: [0, .04, .08, .02, .06][(i * 7 + j * 3) % 5] }));
  s.append(sv('rect', { x: x0, y: y0, width: W, height: H, fill: `url(#${hid}n)` }));
  for (let i = 1; i < c; i++) s.append(sv('line', { x1: x0 + i * u, y1: y0, x2: x0 + i * u, y2: y0 + H, stroke: '#1b2130', 'stroke-width': 1.2 }));
  for (let j = 1; j < rr; j++) s.append(sv('line', { x1: x0, y1: y0 + j * u, x2: x0 + W, y2: y0 + j * u, stroke: '#1b2130', 'stroke-width': 1.2 }));
  /* Reifenspuren */
  for (let k = 0; k < 3; k++) { const yy = y0 + ((k * 2 + 1) % rr + .5) * u + (k - 1) * 4, xa = x0 + u * .3, xb = x0 + W - u * .3;
    [-5, 5].forEach(o2 => s.append(sv('path', { d: `M${xa} ${yy + o2}C${xa + W * .3} ${yy + o2 - 6} ${xb - W * .3} ${yy + o2 + 6} ${xb} ${yy + o2}`, fill: 'none', stroke: '#11151f', 'stroke-width': 2.2, opacity: .28, 'stroke-linecap': 'round' }))); }
  /* Lichtflecken der Hallenlampen */
  for (let k = 0; k < Math.max(2, Math.round(c / 3)); k++) s.append(sv('ellipse', { cx: x0 + (k + .5) * W / Math.max(2, Math.round(c / 3)), cy: y0 + H * (k % 2 ? .3 : .65), rx: u * 1.8, ry: u * 1.3, fill: `url(#${hid}l)` }));
  /* Fahrspur am Rand */
  s.append(sv('rect', { x: x0 + 3, y: y0 + 3, width: W - 6, height: H - 6, fill: 'none', stroke: '#e8b12a', 'stroke-width': 2, 'stroke-dasharray': '10 6', opacity: .55 }));
  const box = (gg, x, y, w, h, rot, lab) => { const b = sv('g', { transform: `rotate(${rot} ${x + w / 2} ${y + h / 2})` }), t = Math.max(2, w * .14);
    b.append(sv('rect', { x: x + t * .6, y: y + t * .7, width: w, height: h, rx: 1.5, fill: '#000', opacity: .35 }));
    b.append(sv('path', { d: `M${x + w} ${y}l${t * .5} ${t * .5}v${h}l${-t * .5} ${-t * .5}Z`, fill: '#8a5a2c' }), sv('path', { d: `M${x} ${y + h}l${t * .5} ${t * .5}h${w}l${-t * .5} ${-t * .5}Z`, fill: '#7a4f22' }));
    b.append(sv('rect', { x, y, width: w, height: h, rx: 1.2, fill: '#cf9455', stroke: '#7a4f22', 'stroke-width': .8 }));
    b.append(sv('rect', { x: x + w / 2 - Math.max(1, w * .07), y, width: Math.max(2, w * .14), height: h, fill: '#e9cf9c', opacity: .85 }));
    if (lab && w > 9) { const lw = w * .34, lh = h * .3, lx = x + w * .08, ly = y + h - lh - h * .1; b.append(sv('rect', { x: lx, y: ly, width: lw, height: lh, fill: '#f6f7fb' }));
      for (let q = 0; q < 5; q++) b.append(sv('rect', { x: lx + lw * (.12 + q * .16), y: ly + lh * .2, width: lw * (q % 2 ? .06 : .1), height: lh * .6, fill: '#1b2030' })); }
    gg.append(b); };
  (o.walls || []).forEach(([i, j]) => { const x = x0 + i * u, y = y0 + j * u, gg = sv('g');
    gg.append(sv('rect', { x: x + 1, y: y + 1, width: u - 2, height: u - 2, fill: `url(#${hid}z)`, opacity: .45 }));
    const m = u * .12, w = u - 2 * m, X = x + m, Y = y + m;
    gg.append(sv('rect', { x: X + 3, y: Y + 4, width: w, height: w, fill: '#000', opacity: .45 }));
    gg.append(sv('rect', { x: X, y: Y, width: w, height: w, fill: '#5b4632' }));
    for (let q = 0; q < 4; q++) gg.append(sv('rect', { x: X + 1, y: Y + 1 + q * (w - 2) / 4, width: w - 2, height: (w - 2) / 4 - 1.5, fill: q % 2 ? '#a77d4f' : '#b88b5a' }));
    const seed = (i * 31 + j * 17) % 4, B = (a, b2, ww, hh, r) => box(gg, X + w * a, Y + w * b2, w * ww, w * hh, r, ww > .3);
    if (seed === 0) { B(.06, .08, .42, .38, -3); B(.52, .1, .4, .36, 2); B(.18, .52, .6, .38, 0); }
    else if (seed === 1) { B(.06, .08, .86, .4, 0); B(.08, .54, .38, .36, 4); B(.52, .56, .38, .34, -2); }
    else if (seed === 2) { B(.06, .08, .4, .82, 1); B(.52, .1, .38, .36, -4); B(.52, .54, .38, .36, 0); }
    else B(.1, .1, .78, .74, 0);
    gg.append(sv('rect', { x: X, y: Y - 1, width: w, height: 3, fill: '#e8892a' }), sv('rect', { x: X, y: Y + w - 2, width: w, height: 3, fill: '#e8892a' }));
    [[X, Y], [X + w, Y], [X, Y + w], [X + w, Y + w]].forEach(([a, b2]) => { gg.append(sv('rect', { x: a - 2.6, y: b2 - 2.6, width: 5.2, height: 5.2, rx: 1, fill: `url(#${hid}s)`, stroke: '#14203f', 'stroke-width': .8 })); });
    s.append(gg); });
  if (o.goal) { const gx = cx(o.goal[0]), gy = cy(o.goal[1]), h = u / 2 - 2;
    s.append(sv('rect', { x: gx - h, y: gy - h, width: 2 * h, height: 2 * h, fill: `url(#${hid}h)` }));
    s.append(sv('rect', { class: 'gx-glow', x: gx - h, y: gy - h, width: 2 * h, height: 2 * h, fill: 'none', stroke: GX.goal, 'stroke-width': 2.5 }));
    const bw = h * .9, bx = gx + h - bw - 2;
    s.append(sv('rect', { x: bx + 2, y: gy - h + 4, width: bw, height: 2 * h - 4, fill: '#000', opacity: .35 }));
    s.append(sv('rect', { x: bx, y: gy - h + 2, width: bw, height: 2 * h - 4, rx: 2, fill: '#3a4255', stroke: '#1a1f2c', 'stroke-width': 1 }));
    s.append(sv('rect', { x: bx + 3, y: gy - h + 4, width: bw - 6, height: 2 * h - 8, fill: '#1b2030' }));
    s.append(sv('line', { class: 'gx-roll', x1: bx + bw / 2, y1: gy - h + 5, x2: bx + bw / 2, y2: gy + h - 5, stroke: '#7a859e', 'stroke-width': bw - 8, 'stroke-dasharray': '2 3' }));
    s.append(sv('circle', { class: 'gx-led', cx: bx + bw / 2, cy: gy - h + 1, r: 2.6, fill: GX.goal }));
    const ax = gx - h * .35; s.append(sv('path', { d: `M${ax - h * .4} ${gy}H${ax + h * .25}M${ax + h * .02} ${gy - h * .25}L${ax + h * .3} ${gy}L${ax + h * .02} ${gy + h * .25}`, fill: 'none', stroke: '#eafff3', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); }
  const coins = {};
  (o.marks || []).forEach(([i, j]) => { const gg = sv('g'), z = u * .4;
    s.append(sv('circle', { cx: cx(i), cy: cy(j), r: u * .34, fill: 'none', stroke: '#e8b12a', 'stroke-width': 1.6, 'stroke-dasharray': '4 3', opacity: .7 }));
    box(gg, cx(i) - z / 2, cy(j) - z / 2, z, z, (i * 13 + j * 7) % 3 * 4 - 4, true); s.append(gg); coins[i + ',' + j] = gg; });
  s.append(sv('rect', { x: x0, y: y0, width: W, height: H, fill: `url(#${hid}v)`, 'pointer-events': 'none' }));
  return coins;
}
/* ---------- Kleine Robotersprache: Programmtext ausführen ----------
   Zeilen: schritt(), linksDrehen(), rechtsDrehen(), aufheben(), wiederhole n mal … ende, solange [nicht] vorWand()|aufPaket() … ende,
   wenn [nicht] … [sonst …] ende. Ergebnis: Ablauf als Liste von Ereignissen mit Zeilennummer. */
function gxParse(lines) {
  let i = 0;
  const block = () => { const out = []; while (i < lines.length) { const raw = lines[i], t = raw.trim(), ln = i; if (t === 'ende' || t === 'sonst') return out; i++;
      let m;
      if ((m = t.match(/^wiederhole (\d+) mal$/))) { const body = block(); i++; out.push({ t: 'rep', n: +m[1], body, line: ln }); }
      else if ((m = t.match(/^solange (nicht )?(\w+)\(\)$/))) { const body = block(); i++; out.push({ t: 'while', neg: !!m[1], cond: m[2], body, line: ln }); }
      else if ((m = t.match(/^wenn (nicht )?(\w+)\(\)$/))) { const th = block(); let el2 = []; if ((lines[i] || '').trim() === 'sonst') { i++; el2 = block(); } i++; out.push({ t: 'if', neg: !!m[1], cond: m[2], th, el: el2, line: ln }); }
      else if (t) out.push({ t: 'cmd', name: t.replace(/\(\)$/, ''), line: ln });
    } return out; };
  return block();
}
function gxExec(lines, w) {
  const ev = [], W = { x: w.start[0], y: w.start[1], d: w.start[2] || 0, bag: 0, marks: new Set((w.marks || []).map(m => m.join())) };
  const wall = (x, y) => x < 0 || y < 0 || x >= w.cols || y >= w.rows || (w.walls || []).some(q => q[0] === x && q[1] === y);
  const ahead = () => [W.x + [1, 0, -1, 0][W.d], W.y + [0, 1, 0, -1][W.d]];
  const cond = c => c === 'vorWand' ? wall(...ahead()) : c === 'aufPaket' ? W.marks.has(W.x + ',' + W.y) : false;
  let n = 0; const STOP = {};
  const run = list => { for (const nd of list) {
    if (++n > 160) throw STOP;
    if (nd.t === 'cmd') {
      if (nd.name === 'schritt') { const [x, y] = ahead(); if (wall(x, y)) { ev.push({ line: nd.line, a: 'BUMP' }); throw STOP; } W.x = x; W.y = y; ev.push({ line: nd.line, a: 'S' }); }
      else if (nd.name === 'linksDrehen') { W.d = (W.d + 3) % 4; ev.push({ line: nd.line, a: 'L' }); }
      else if (nd.name === 'rechtsDrehen') { W.d = (W.d + 1) % 4; ev.push({ line: nd.line, a: 'R' }); }
      else if (nd.name === 'aufheben') { const k = W.x + ',' + W.y; if (W.marks.has(k)) { W.marks.delete(k); W.bag++; ev.push({ line: nd.line, a: 'P', k }); } else ev.push({ line: nd.line, a: 'P0' }); }
      else ev.push({ line: nd.line, a: '?' });
    } else if (nd.t === 'rep') { for (let k = 1; k <= nd.n; k++) { ev.push({ line: nd.line, a: 'C', badge: `${k} von ${nd.n}` }); run(nd.body); } }
    else if (nd.t === 'while') { for (;;) { const v = cond(nd.cond) !== nd.neg; ev.push({ line: nd.line, a: 'C', badge: v ? 'wahr' : 'falsch', v }); if (!v) break; run(nd.body); } }
    else if (nd.t === 'if') { const v = cond(nd.cond) !== nd.neg; ev.push({ line: nd.line, a: 'C', badge: v ? 'wahr' : 'falsch', v }); run(v ? nd.th : nd.el); }
  } };
  try { run(gxParse(lines)); } catch (e) { if (e !== STOP) throw e; }
  return { ev, end: W };
}
const gxFromCmds = cmds => cmds.map(c => ({ S: 'schritt()', L: 'linksDrehen()', R: 'rechtsDrehen()' }[c] || c));

/* ---------- Programmtext im Editor-Stil, mit Zeilenmarke ---------- */
const GX_KW = /^(wiederhole|mal|solange|nicht|wenn|sonst|ende|public|private|protected|class|int|double|boolean|String|char|long|void|return|if|elif|else|while|do|for|in|new|this|super|extends|instanceof|final|null|true|false|static|def|and|or|not|True|False|None|pass|break|continue|is|self)$/;
const PRGL = SPRN + '-Programm';
function gxLineSpans(t, l, fs) {
  /* // beginnt nur in Java einen Kommentar, in Python ist es das Rechenzeichen der ganzzahligen Division */
  const parts = l.match(JAVA ? /(#.*$|\/\/.*$|"[^"]*"|\b\d+(?:\.\d+)?\b|\b\w+(?=\()|\b\w+\b|\s+|[^\w\s])/g : /(#.*$|"[^"]*"|\b\d+(?:\.\d+)?\b|\b\w+(?=\()|\b\w+\b|\s+|[^\w\s])/g) || [];
  parts.forEach(p => { const sp = sv('tspan'); sp.textContent = p.replace(/ /g, ' ');
    const c = /^(#|\/\/)/.test(p) ? GX.com : /^"/.test(p) ? GX.str : /^\d/.test(p) ? GX.num : GX_KW.test(p) ? GX.kw : /^\w+$/.test(p) && l.indexOf(p + '(') >= 0 && !GX_KW.test(p) ? GX.fn : GX.txt;
    sp.setAttribute('fill', c); if (c === GX.kw) sp.setAttribute('font-weight', 700); t.append(sp); });
}