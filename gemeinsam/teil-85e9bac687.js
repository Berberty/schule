'use strict';/*teil*/

/* ===================== Gemeinsame Bilder für alle Jahrgänge ===================== */
/* Zeitstrahl allgemein. x in Pixeln (24 … 392), jetzt bei 270.
   o.pts: [[x, Beschriftung, Farbe]]  o.bands: [[x1, x2, Beschriftung, Farbe]]  o.arrows: [[x1, x2, Farbe]] */
function tl(ctx, o = {}) {
  const s = board(ctx, 420, 170, o.label || 'Zeitstrahl'), y = 96, NOW = 270;
  s.append(sv('line', { class: 'ax', x1: 24, y1: y, x2: 392, y2: y }), sv('path', { class: 'ah', d: `M400 ${y}l-10 -5v10z` }));
  if (!o.nonow) { s.append(sv('line', { class: 'bk y', x1: NOW, y1: y - 34, x2: NOW, y2: y + 20 })); tx(s, NOW, y - 42, 'now', 'y'); }
  tx(s, 40, y + 40, 'past', 'dim sm', 'start'); tx(s, 392, y + 40, 'future', 'dim sm', 'end');
  (o.bands || []).forEach(([a, b, l, c]) => { s.append(sv('path', { class: 'bk ' + c, 'stroke-width': 6, d: `M${a} ${y}` + Array.from({ length: Math.max(1, Math.round((b - a) / 25)) }, () => `q${(b - a) / Math.max(1, Math.round((b - a) / 25)) / 2} -14 ${(b - a) / Math.max(1, Math.round((b - a) / 25))} 0`).join('') })); if (l) tx(s, (a + b) / 2, y + 26, l, c + ' sm'); });
  (o.arrows || []).forEach(([a, b, c]) => { s.append(sv('path', { class: 'bk ' + c, d: `M${a} ${y - 10}Q${(a + b) / 2} ${y - 58} ${b} ${y - 12}` }), sv('path', { class: 'fill-' + c, d: `M${b} ${y - 10}l-9 -6l1 9z` })); });
  (o.pts || []).forEach(([x, l, c, up]) => { s.append(sv('circle', { class: 'fill-' + c, cx: x, cy: y, r: 9 })); tx(s, x, up === false ? y + 30 : y - 20, l, c + ' sm'); });
  if (o.cap) tx(s, 210, 156, o.cap, 'sm');
  return s;
}
/* Säulen maßstäblich: [[Name, Wert, Farbe]] */
function towers(ctx, items, unit, label) {
  const s = board(ctx, 420, 220, label || 'Säulen im Maßstab'), max = Math.max(...items.map(i => i[1])), w = 300 / items.length;
  items.forEach(([n, v, c], i) => { const h = v / max * 150, x = 70 + i * w; s.append(sv('rect', { class: 'fill-' + c, x: x + w * 0.2, y: 186 - h, width: w * 0.6, height: h, rx: 4 })); if (unit !== null) tx(s, x + w / 2, 180 - h, v + ' ' + unit, c + ' sm'); tx(s, x + w / 2, 206, n, 'sm'); });
  s.append(sv('line', { class: 'ax', x1: 50, y1: 186, x2: 390, y2: 186 }));
  return s;
}
/* Startbild: zwei Personen im Gespräch */
function talkHero(a, b) {
  return host => {
    const s = sv('svg', { viewBox: '0 0 420 230', class: 'board fd', role: 'img', 'aria-label': 'Zwei Personen im Gespräch' }); host.append(s);
    person(s, 110, 222, { col: 'fill-g', hair: 'dk', long: 1, k: 1.4 }); person(s, 310, 222, { col: 'fill-b', hair: 'bl', k: 1.4 });
    const B = [[a, 0, 10], [b, 1, 56]].map(([t, right, y]) => { const w = Math.min(404, t.length * 7.6 + 30), x = right ? 412 - w : 8, g = sv('g', { class: 'hit2' }); g.append(sv('rect', { class: 'tile on', x, y, width: w, height: 38, rx: 14 })); tx(g, x + w / 2, y + 25, t, 'y'); g.addEventListener('click', () => say(t)); s.append(g); return g; });
    host.append(el('div', { class: 'sc-cap', text: 'Tippe auf eine Sprechblase und hör zu.' }));
    if (REDUCED) return;
    const o = { t: 0, tick(dt) { this.t += dt; const p = (this.t % 6) < 3; B[0].setAttribute('opacity', p ? 1 : 0.35); B[1].setAttribute('opacity', p ? 0.35 : 1); } }; cur.objs.push(o); TICK.add(o);
  };
}
const roadTxt = (t, cls = 'y') => s => { t.split('\n').forEach((l, i, a) => tx(s, 100, 66 - (a.length - 1) * 11 + i * 22, l, cls).setAttribute('style', 'font-size:18px')); };
/* ===================== Ausbau: Folien anhängen, Lesetexte ===================== */
function addTo(title, ...steps) { const c = COURSE.find(c => c.title === title); if (!c) throw new Error('Station fehlt: ' + title); c.steps.push(...steps); }
/* Lesetext als Bild der Folie, mit Vorlesen */
function reading(ctx, title, paras) {
  const box = el('div', { class: 'readtext', lang: 'en' }, el('h3', { text: title }), ...paras.map(p => el('p', { text: p })));
  ctx.sceneEl.append(box);
  sbtn(ctx, '🔊 Vorlesen', () => say(title + '. ' + paras.join(' ')));
  return box;
}
/* Gedicht (gemeinfrei, Originalwortlaut) als Text der Folie, mit Vorlesen. o: title, by, year, st = Strophen (Zeilenlisten), mark = Zeilennummern zum Hervorheben */
function poem(ctx, o) {
  let n = 0; const mark = new Set(o.mark || []);
  const box = el('div', { class: 'readtext poem' + (o.small ? ' small' : ''), lang: 'en' }, el('h3', { text: o.title }),
    ...o.st.map(s => el('p', {}, ...s.flatMap(l => { const i = n++; return [el('span', { class: 'pl' + (mark.has(i) ? ' hi' : ''), text: l }), el('br')]; }))),
    el('p', { class: 'poem-by', text: o.by + ' (' + o.year + ')' }));
  ctx.sceneEl.append(box);
  sbtn(ctx, o.btn || '🔊 Gedicht vorlesen', () => say(o.st.map(s => s.join(' ')).join(' ')));
  return box;
}
/* ===================== Ausbau: Bilder und Fragen nachträglich setzen ===================== */
function stepById(id) { for (const c of COURSE) for (const s of c.steps) if (s.id === id) return s; throw new Error('Folie fehlt: ' + id); }
function sceneFor(id, fn) { stepById(id).scene = fn; }
function uiFor(id, q, ui) { const s = stepById(id); s.q = q; s.ui = ui; delete s.info; }
function qFor(id, q, info) { const s = stepById(id); s.q = q; if (info !== undefined) { if (info) s.info = info; else delete s.info; } }
function bike(s, x, y, k = 1, cls = 'bk') { s.append(sv('circle', { class: cls, cx: x - 22 * k, cy: y, r: 14 * k }), sv('circle', { class: cls, cx: x + 22 * k, cy: y, r: 14 * k }), sv('path', { class: cls, d: `M${x - 22 * k} ${y}l${14 * k} ${-22 * k}h${18 * k}l${12 * k} ${22 * k}M${x - 8 * k} ${y - 22 * k}l${12 * k} ${22 * k}M${x + 10 * k} ${y - 22 * k}l${-3 * k} ${-8 * k}` })); }
function car(s, x, y, k = 1) { s.append(sv('path', { class: 'fill-r', d: `M${x - 40 * k} ${y - 8 * k}v${-14 * k}l${14 * k} ${-14 * k}h${42 * k}l${14 * k} ${14 * k}h${10 * k}v${14 * k}z` }), sv('circle', { class: 'fill-w', cx: x - 22 * k, cy: y - 6 * k, r: 8 * k }), sv('circle', { class: 'fill-w', cx: x + 22 * k, cy: y - 6 * k, r: 8 * k })); }
function busPic(s, x, y, k = 1) { s.append(sv('rect', { class: 'fill-y', x: x - 50 * k, y: y - 46 * k, width: 100 * k, height: 40 * k, rx: 6 * k })); for (let i = 0; i < 4; i++) s.append(sv('rect', { class: 'fill-w', x: x - 44 * k + i * 24 * k, y: y - 40 * k, width: 18 * k, height: 14 * k, rx: 2 })); s.append(sv('circle', { class: 'fill-w', cx: x - 30 * k, cy: y - 6 * k, r: 7 * k }), sv('circle', { class: 'fill-w', cx: x + 30 * k, cy: y - 6 * k, r: 7 * k })); }
function dog(s, x, y, k = 1) { const g = sv('g'); s.append(g); g.append(sv('ellipse', { class: 'fill-cu', cx: x, cy: y - 14 * k, rx: 22 * k, ry: 11 * k }), sv('circle', { class: 'fill-cu', cx: x + 22 * k, cy: y - 26 * k, r: 10 * k }), sv('ellipse', { class: 'fill-r', cx: x + 16 * k, cy: y - 24 * k, rx: 4 * k, ry: 8 * k }), sv('rect', { class: 'fill-cu', x: x - 16 * k, y: y - 6 * k, width: 5 * k, height: 8 * k }), sv('rect', { class: 'fill-cu', x: x + 10 * k, y: y - 6 * k, width: 5 * k, height: 8 * k }), sv('path', { class: 'bk w', d: `M${x - 22 * k} ${y - 16 * k}q${-10 * k} ${-6 * k} ${-6 * k} ${-16 * k}` }), sv('circle', { class: 'pip', cx: x + 26 * k, cy: y - 28 * k, r: 1.6 * k })); return g; }
function ball(s, x, y, r = 14) { s.append(sv('circle', { class: 'fill-w', cx: x, cy: y, r }), poly(s, [[x, y - r * 0.45], [x + r * 0.43, y - r * 0.14], [x + r * 0.27, y + r * 0.36], [x - r * 0.27, y + r * 0.36], [x - r * 0.43, y - r * 0.14]], 'pod')); }
/* Raster aus Zeilen und Spalten mit Text: rows = [[…], …], erste Zeile = Kopf */
function grid(ctx, rows, label, hi = []) {
  const s = board(ctx, 420, 34 + rows.length * 32, label || 'Tabelle'), cw = 400 / rows[0].length;
  rows.forEach((r, i) => r.forEach((t, j) => { const on = hi.some(([a, b]) => a === i && b === j); s.append(sv('rect', { class: i === 0 || j === 0 ? 'tile' : on ? 'tile on' : 'tile', x: 10 + j * cw, y: 12 + i * 32, width: cw - 4, height: 28, rx: 5 })); tx(s, 10 + j * cw + cw / 2 - 2, 31 + i * 32, t, i === 0 || j === 0 ? 'dim sm' : on ? 'y sm' : 'sm'); }));
  return s;
}
/* Bild für alle Folien einer Station, die noch keins haben */
function sceneMissing(title, fn) { const c = COURSE.find(c => c.title === title); if (!c) throw new Error('Station fehlt: ' + title); c.steps.forEach(s => { if (!s.scene) s.scene = fn; }); }