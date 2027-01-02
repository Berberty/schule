'use strict';/*teil*/
/* Ethanol in vier Schreibweisen */
function ethanolForms(s) {
  [[40, 'A'], [132, 'B'], [228, 'C'], [340, 'D']].forEach(([x, l]) => tx(s, x, 22, l, 'y'));
  ftx(s, 40, 110, 'C2H6O', 'big');
  ftx(s, 132, 110, 'CH3–CH2–OH', '');
  skel(s, [[200, 116], [220, 96], [236, 112]]); grp(s, 220, 96, 236, 112, 'OH', '');
  const X = 312, Y = 60;
  lewis(s, [[X, Y + 50, 'C'], [X + 30, Y + 50, 'C'], [X + 60, Y + 50, 'O'], [X, Y + 20, 'H'], [X, Y + 80, 'H'], [X - 28, Y + 50, 'H'], [X + 30, Y + 20, 'H'], [X + 30, Y + 80, 'H'], [X + 60, Y + 80, 'H']],
    [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]], [[2, -60], [2, 10]], { fs: 14, r: 8 });
}
/* Energiestufen: Stufen mit Plätzen, Antippen setzt ein Elektron */
function levelScene(ctx, Z, want) {
  const s = board(ctx, 420, 240, 'Energiestufen mit Plätzen für Elektronen'), cap = [2, 8, 8], Y = [196, 136, 76], g = sv('g', {}); ctx.lv = [0, 0, 0];
  tx(s, 24, 30, 'Energie', 'dim sm', 'start'); s.append(sv('path', { class: 'ax', d: 'M30 216V40' }), sv('path', { d: 'M30 34l-5 9h10z', fill: '#8f9cc0' }));
  cap.forEach((c, k) => { const y = Y[k]; s.append(sv('line', { x1: 60, y1: y, x2: 400, y2: y, stroke: '#5058b0', 'stroke-width': 2 })); tx(s, 54, y + 5, (k + 1) + '. Stufe', 'dim sm', 'end');
    const hit = sv('rect', { x: 60, y: y - 26, width: 340, height: 40, fill: 'transparent', style: 'cursor:pointer' }); hit.addEventListener('click', () => { if (ctx.over || ctx.lv[k] >= c) return; ctx.lv[k]++; draw(); }); s.append(hit); });
  s.append(g); const sum = tx(s, 230, 232, '', 'y');
  const draw = () => { g.innerHTML = ''; cap.forEach((c, k) => { for (let i = 0; i < c; i++) { const x = 92 + i * 40, y = Y[k] - 12, on = i < ctx.lv[k]; g.append(sv('circle', { cx: x, cy: y, r: 8, fill: on ? '#7fb0ff' : 'none', stroke: on ? '#0d1630' : '#5058b0', 'stroke-dasharray': on ? '' : '3 3', style: 'pointer-events:none' })); } }); sum.textContent = `${ctx.lv[0] + ctx.lv[1] + ctx.lv[2]} von ${Z} Elektronen gesetzt`; };
  ctx.lvDraw = draw; draw(); sbtn(ctx, 'leeren', () => { if (!ctx.over) { ctx.lv = [0, 0, 0]; draw(); } }); return s;
}
/* Elektrolysezelle mit Kupfer(II)-chlorid-Lösung */
function electrolysis(ctx) {
  const s = board(ctx, 420, 240, 'Elektrolyse von Kupferchloridlösung: Kupfer am Minuspol, Chlor am Pluspol');
  s.append(sv('path', { d: 'M120 70V30H300V70', fill: 'none', stroke: '#dc8f50', 'stroke-width': 3 }), sv('rect', { x: 186, y: 20, width: 48, height: 22, rx: 4, fill: '#1b1070', stroke: '#d4dcf0' }));
  tx(s, 196, 36, '−', 'b'); tx(s, 224, 36, '+', 'r');
  const sol = beaker(s, 80, 80, 260, 140, '#3cc6d8', 0.72); sol.setAttribute('opacity', 0.5);
  s.append(sv('rect', { x: 112, y: 64, width: 16, height: 130, fill: '#5b6788' }), sv('rect', { x: 292, y: 64, width: 16, height: 130, fill: '#5b6788' }));
  const cu = sv('rect', { x: 108, y: 120, width: 24, height: 74, rx: 3, fill: '#dc8f50', opacity: 0 }); s.append(cu); let cuA = 0;
  tx(s, 120, 236, 'Minuspol', 'b sm'); tx(s, 300, 236, 'Pluspol', 'r sm');
  const rnd = RND(46), I = [], B = [];
  for (let i = 0; i < 9; i++) { const cu2 = i < 3, /* 3 Cu²⁺ und 6 Cl⁻: zusammen neutral */ x = 150 + rnd() * 120, y = 128 + rnd() * 80, g = sv('g', {}); g.append(sv('circle', { r: cu2 ? 8 : 7, fill: cu2 ? '#3a8fd8' : '#4fd494', stroke: '#0d1630' })); const t = sv('text', { y: 4, 'text-anchor': 'middle', fill: '#0d1630', style: 'font:700 10px var(--f-body)', text: cu2 ? '2+' : '−' }); g.append(t); s.append(g); I.push({ g, x, y, cu2 }); }
  const put = () => I.forEach(p => p.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`)); put();
  let on = false;
  ctx.add({ tick(dt) { if (!on) return; if (cuA < 1) { cuA = REDUCED ? 1 : Math.min(1, cuA + dt / 2.5); cu.setAttribute('opacity', cuA.toFixed(3)); } if (REDUCED) return; I.forEach(p => { p.x += (p.cu2 ? -1 : 1) * 30 * dt; if (p.cu2 && p.x < 140) p.x = 270; if (!p.cu2 && p.x > 284) p.x = 150; }); put();
    if (Math.random() < dt * 6) { const b = sv('circle', { cx: 300 + (Math.random() - 0.5) * 14, cy: 190, r: 3, fill: 'none', stroke: '#d8f080' }); s.append(b); B.push(b); }
    B.forEach((b, i) => { const y = +b.getAttribute('cy') - 50 * dt; b.setAttribute('cy', y); if (y < 108) { b.remove(); B.splice(i, 1); } }); } });
  sbtn(ctx, 'Strom einschalten', bt => { on = !on; bt.textContent = on ? 'Strom ausschalten' : 'Strom einschalten'; if (!on) { B.forEach(b => b.remove()); B.length = 0; } ctx.cap(on ? 'Am Minuspol wächst eine Kupferschicht, am Pluspol steigt Chlorgas auf.' : 'Ohne Strom wandern die Ionen nicht mehr gezielt: Die Abscheidung hört auf.'); });
  return s;
}
/* Daniell-Element */
function daniell(ctx) {
  const s = board(ctx, 420, 240, 'Daniell-Element: Zink in Zinksulfatlösung, Kupfer in Kupfersulfatlösung, verbunden über Draht und Salzbrücke');
  beaker(s, 40, 100, 130, 120, '#d4dcf0', 0.6).setAttribute('opacity', 0.25); beaker(s, 250, 100, 130, 120, '#3a8fd8', 0.6).setAttribute('opacity', 0.55);
  s.append(sv('rect', { x: 92, y: 70, width: 22, height: 120, fill: '#9aa6c4' }), sv('rect', { x: 306, y: 70, width: 22, height: 120, fill: '#dc8f50' }));
  const br = sv('path', { d: 'M150 150V112Q210 70 270 112V150', fill: 'none', stroke: '#eef2fb', 'stroke-width': 10, opacity: 0.35, style: 'transition:transform .6s, opacity .6s' }); s.append(br); const bl = tx(s, 210, 108, 'Salzbrücke', 'dim sm'); let on = true;
  s.append(sv('path', { d: 'M103 70V30H317V70', fill: 'none', stroke: '#d4dcf0', 'stroke-width': 2.4 }), sv('circle', { cx: 210, cy: 30, r: 18, fill: '#1b1070', stroke: '#d4dcf0', 'stroke-width': 2 }));
  tx(s, 210, 35, 'V', ''); const vt = tx(s, 210, 64, '1,1 V', 'y sm'); tx(s, 103, 214, 'Zink', ''); tx(s, 317, 214, 'Kupfer', '');
  const E = [0, 0.33, 0.66].map(k => { const e = sv('circle', { r: 4.5, fill: '#7fb0ff' }); s.append(e); return { e, k }; });
  const path = k => { const L1 = 40, L2 = 214, L3 = 40, T = L1 + L2 + L3, d = k * T; return d < L1 ? [103, 70 - d] : d < L1 + L2 ? [103 + (d - L1), 30] : [317, 30 + (d - L1 - L2)]; };
  const put = () => E.forEach(o => { const [x, y] = path(o.k); o.e.setAttribute('cx', x); o.e.setAttribute('cy', y); }); put();
  if (!REDUCED) ctx.add({ tick(dt) { if (on) E.forEach(o => { o.k = (o.k + dt * 0.25) % 1; }); put(); } });
  sbtn(ctx, 'Salzbrücke herausnehmen', b => { on = !on; br.style.transform = on ? '' : 'translateY(-16px)'; br.style.opacity = on ? '' : 0.15; bl.style.opacity = on ? 1 : 0.3; vt.textContent = on ? '1,1 V' : '0 V'; b.textContent = on ? 'Salzbrücke herausnehmen' : 'Salzbrücke einsetzen'; ctx.cap(on ? '' : 'Ohne Salzbrücke ist der Stromkreis unterbrochen. Es fließen keine Elektronen.'); });
  tx(s, 160, 22, 'Elektronen', 'b sm', 'end'); return s;
}
/* Wolken zweier Wasserstoffatome, die sich nähern */
function h2cloud(ctx) {
  const s = board(ctx, 420, 210, 'Zwei Wasserstoffatome mit Elektronenwolken nähern sich und bilden ein Molekül');
  const d = sv('defs', {}); d.innerHTML = '<radialGradient id="wolke"><stop offset="0" stop-color="#7fb0ff" stop-opacity=".75"/><stop offset="1" stop-color="#7fb0ff" stop-opacity="0"/></radialGradient>'; s.append(d);
  const A = [sv('g', {}), sv('g', {})]; A.forEach(g => { g.append(sv('circle', { r: 46, fill: 'url(#wolke)' }), sv('circle', { r: 5, fill: '#ff7a7a' })); s.append(g); });
  const lab = tx(s, 210, 190, 'zwei getrennte Atome', 'dim');
  const set = k => { const x1 = 110 + (183 - 110) * k, x2 = 310 - (310 - 237) * k; A[0].setAttribute('transform', `translate(${x1} 100)`); A[1].setAttribute('transform', `translate(${x2} 100)`); }; set(0);
  sbtn(ctx, 'Atome nähern', b => { b.disabled = true; const fin = () => { lab.textContent = 'Die Wolken überlappen: ein gemeinsames Elektronenpaar.'; lab.setAttribute('class', 't y'); }; if (REDUCED) { set(1); fin(); return; } let k = 0; const o = ctx.add({ tick(dt) { k = Math.min(1, k + dt / 1.5); set((1 - Math.cos(Math.PI * k)) / 2); if (k === 1) { TICK.delete(o); fin(); } } }); });
  return s;
}
/* Molekülgestalt nach dem Elektronenpaarabstoßungsmodell */
const SHAPES = {
  'CH₄': { at: [[210, 110, 'C'], [210, 40, 'H'], [150, 150, 'H'], [270, 150, 'H'], [222, 170, 'H']], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [], w: '109,5°' },
  'NH₃': { at: [[210, 100, 'N'], [150, 150, 'H'], [270, 150, 'H'], [222, 172, 'H']], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp: [[0, -90]], w: '107°' },
  'H₂O': { at: [[210, 90, 'O'], [152, 135, 'H'], [268, 135, 'H']], b: [[0, 1, 1], [0, 2, 1]], lp: [[0, -125], [0, -55]], w: '104,5°' },
  'CO₂': { at: [[210, 110, 'C'], [140, 110, 'O'], [280, 110, 'O']], b: [[0, 1, 2], [0, 2, 2]], lp: [[1, 135], [1, -135], [2, 45], [2, -45]], w: '180°' }
};
function shapeScene(ctx) {
  const s = board(ctx, 420, 220, 'Valenzstrichformeln von Methan, Ammoniak, Wasser und Kohlenstoffdioxid mit Bindungswinkel'), g = sv('g', {}); s.append(g);
  const show = k => { g.innerHTML = ''; const m = SHAPES[k]; lewis(g, m.at, m.b, m.lp, { fs: 22 }); tx(g, 210, 206, `${k}: Bindungswinkel ${m.w}`, 'y'); };
  Object.keys(SHAPES).forEach(k => sbtn(ctx, k, () => show(k))); show('CH₄'); return s;
}