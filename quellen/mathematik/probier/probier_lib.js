/* ---------- Ausprobieren: Regler vor der ersten Aufgabe jeder Station (Norbert 12.12.2026) ----------
   Ohne Punkte. Zeigt live, was sich ändert. Geht nach der Lösung zu und bei einer falschen Antwort wieder auf.
   Die Zahlen im Kasten weichen von denen der Aufgaben ab. Gespeichert wird nichts. */
const exF = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ','); };
const exB = (z, n) => ZF([z, n]);
function exBox(ctx, x) {
  /* Inhalt in einem eigenen Block: Ein details-Element ordnet seine Kinder nicht im Raster an. */
  const w = el('div', { class: 'erk-in' }, el('p', { class: 'erk-t', html: x.t })), d = el('details', { class: 'erk', open: '' }, el('summary', { text: 'Ausprobieren' }), w);
  try { x.b(w, ctx); } catch (e) { console.error(e); }
  ctx.ui.append(d);
  const note = ctx.note, fin = ctx.finish;
  ctx.note = (k, h) => { if (k === 'no' && !ctx.over) { d.open = true; h += ' Probiere es oben mit dem Regler aus.'; } note(k, h); };
  ctx.finish = (...a) => { fin(...a); d.open = false; };
  if (ctx.locked) d.open = false;
  /* Handy: Das Bild bleibt immer sichtbar (Norbert 12.12.: „Ohne Graph ist das undurchsichtig“). Ist die Aufgabe länger als der Bildschirm, wird gescrollt. */
}
function exSl(d, label, vals, start, fmt, on) {
  const rng = el('input', { type: 'range', min: 0, max: vals.length - 1, step: 1, value: Math.max(0, vals.indexOf(start)), 'aria-label': label.replace(/<[^>]+>/g, '') });
  const out = el('b', { class: 'erk-v' }); out.innerHTML = fmt(vals[+rng.value]);
  /* --p: gefüllter Teil der Reglerbahn */
  const fill = () => rng.style.setProperty('--p', (vals.length > 1 ? +rng.value / (vals.length - 1) * 100 : 0) + '%'); fill();
  const upd = () => { const v = vals[+rng.value]; out.innerHTML = fmt(v); fill(); on(v); };
  rng.addEventListener('input', upd);
  exPut(d, el('label', { class: 'erk-sl' }, el('span', { class: 'erk-l', html: label }), out, rng));
  return { upd, get: () => vals[+rng.value] };
}
function exPick(d, opts, on, sel = 0) {
  const row = el('div', { class: 'erk-pick', role: 'group' });
  const bs = opts.map((t, i) => { const b = el('button', { type: 'button', 'aria-pressed': String(i === sel), html: t }); b.addEventListener('click', () => { bs.forEach((y, j) => y.setAttribute('aria-pressed', String(j === i))); on(i); }); return b; });
  bs.forEach(b => row.append(b)); exPut(d, row); return row;
}
const exPut = (d, e) => { const ref = [...d.children].find(c => c.classList.contains('erk-svg') || c.classList.contains('erk-o')); if (ref) d.insertBefore(e, ref); else d.append(e); };
const exRange = (a, b, s) => { const r = []; for (let v = a; v <= b + 1e-9; v += s) r.push(Math.round(v * 1000) / 1000); return r; };
const exOut = d => { const p = el('p', { class: 'erk-o' }); d.append(p); return p; };
const exSvg = (d, w, h, lab) => { const s = sv('svg', { viewBox: `0 0 ${w} ${h}`, class: 'erk-svg', role: 'img', 'aria-label': lab }); d.append(s); return s; };
const EXC = { y: '#e8a400', b: '#2f7bf6', r: '#e5484d', g: '#2f9e44', v: '#8b5cf6', i: 'currentColor' };
/* kleines Koordinatensystem: gibt Umrechnung und Grundgerüst zurück */
const exKS = (w, h, x0, x1, y0, y1) => { const X = x => 24 + (x - x0) / (x1 - x0) * (w - 34), Y = y => h - 18 - (y - y0) / (y1 - y0) * (h - 28); let g = '';
  for (let x = Math.ceil(x0); x <= x1; x++) g += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" style="stroke:currentColor;opacity:.12"/>`;
  for (let y = Math.ceil(y0); y <= y1; y++) g += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" style="stroke:currentColor;opacity:.12"/>`;
  if (y0 <= 0 && y1 >= 0) g += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" style="stroke:currentColor;opacity:.7"/>`;
  if (x0 <= 0 && x1 >= 0) g += `<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" style="stroke:currentColor;opacity:.7"/>`;
  const kurve = (f, c, a = x0, b = x1) => { const S = [], cut = (p, q) => { const yb = q[1] > y1 || p[1] > y1 ? y1 : y0; return [p[0] + (q[0] - p[0]) * (yb - p[1]) / (q[1] - p[1]), yb]; }, inn = y => isFinite(y) && y >= y0 && y <= y1; let L = null, cur = null;
    for (let i = 0; i <= 240; i++) { const x = a + (b - a) * i / 240, y = f(x), P = [x, y];
      if (inn(y)) { if (!cur) { cur = []; S.push(cur); if (L && isFinite(L[1])) cur.push(cut(P, L)); } cur.push(P); }
      else { if (cur && isFinite(y)) cur.push(cut(L, P)); cur = null; }
      L = P; }
    return S.filter(s => s.length > 1).map(s => `<polyline points="${s.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" style="fill:none;stroke:${c};stroke-width:3;stroke-linecap:round"/>`).join(''); };
  const pkt = (x, y, c, t) => `<circle cx="${X(x)}" cy="${Y(y)}" r="5" style="fill:${c};stroke:#fff;stroke-width:1.5"/>` + (t ? `<text x="${X(x) + 8}" y="${Y(y) - 7}" style="fill:${c};font-size:12px;font-weight:700">${t}</text>` : '');
  return { X, Y, g, kurve, pkt }; };
let exDone = false;
function exAttach() { if (exDone || typeof EX === 'undefined') return; exDone = true;
  COURSE.forEach(st => st.steps.forEach(s => { const x = EX[s.id]; if (!x) return; const u = s.ui; s.ui = ctx => { exBox(ctx, x); u(ctx); }; })); }
