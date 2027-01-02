'use strict';/*teil*/
const COLS = ['y', 'b', 'g', 'r'];
/* Wörter oder Wortgruppen antippen, wahlweise in mehreren Farben (o.cats, o.cols) */
Task.pick = o => ctx => {
  const cols = o.cols || COLS, host = el('div', { class: 'pick' }), words = [];
  let kat = 0, first = null, over = false;
  const paint = w => { w.b.className = 'wb' + (w.v >= 0 ? ' on c-' + cols[w.v] : '') + (w.ok ? ' is-ok' : '') + (w.bad ? ' is-no' : ''); w.b.setAttribute('aria-pressed', String(w.v >= 0)); };
  tokens(o.text).forEach(tk => {
    if (!tk.w) { const lb = host.lastChild; if (tk.t !== ' ' && lb && lb.classList && lb.classList.contains('wb')) host.append(el('span', { class: 'wbw' }, lb, tk.t)); else host.append(document.createTextNode(tk.t)); return; }
    const w = { b: el('button', { class: 'wb', type: 'button', text: tk.t, 'aria-pressed': 'false' }), k: tk.k, v: -1 };
    w.b.addEventListener('click', () => { if (over || w.lock) return; w.v = w.v === kat ? -1 : kat; paint(w); });
    words.push(w); host.append(w.b);
  });
  const n = words.filter(w => w.k >= 0).length;
  const bar = el('div', { class: 'chips', role: 'group', 'aria-label': 'Farbe wählen' });
  (o.cats || []).forEach((c, i) => {
    const b = el('button', { class: 'chip kc c-' + cols[i], type: 'button', html: c, 'aria-pressed': String(i === 0) });
    b.addEventListener('click', () => { kat = i; [...bar.children].forEach((x, j) => x.setAttribute('aria-pressed', String(j === i))); }); bar.append(b);
  });
  const check = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen' });
  const lockAll = () => { words.forEach(w => { w.b.disabled = true; }); check.disabled = true; [...bar.children].forEach(b => b.disabled = true); };
  check.addEventListener('click', () => {
    if (over) return;
    let hit = 0, bad = 0; words.forEach(w => { if (w.v >= 0 && w.v === w.k) hit++; else if (w.v >= 0) bad++; });
    if (first == null) first = Math.max(0, hit - bad);
    if (hit === n && !bad) {
      over = true; words.forEach(w => { if (w.v >= 0) { w.ok = 1; paint(w); } }); lockAll();
      ctx.finish(Math.floor(ctx.max * first / n + 1e-9), T(o.ok), first === n ? 'ok' : 'part', first === n ? '' : `<b>Beim ersten Prüfen: ${first} von ${n} richtig.</b> `);
      return;
    }
    words.forEach(w => {
      if (w.v >= 0 && w.v === w.k) { w.lock = 1; w.ok = 1; paint(w); }
      else if (w.v >= 0) { w.bad = 1; paint(w); ctx.later(() => { if (over) return; w.bad = 0; w.v = -1; paint(w); }, 900); }
    });
    const miss = n - hit;
    ctx.note('no', T((bad ? `${bad} Markierung${bad > 1 ? 'en passen' : ' passt'} nicht.` : '') + (miss ? (miss === 1 ? ' Eine Stelle fehlt noch.' : ` Es fehlen noch ${miss} Stellen.`) : '') + (o.no ? ' ' + o.no : '')));
    ctx.tried();
  });
  ctx.onSolve(() => {
    if (over) return; over = true;
    words.forEach(w => { w.v = w.k; w.bad = 0; w.ok = w.k >= 0 ? 1 : 0; paint(w); }); lockAll();
    ctx.finish(Math.floor(ctx.max * (first || 0) / n + 1e-9), T(o.ok), 'info', SHOWN);
  });
  ctx.ui.append(...[el('p', { class: 'how', text: o.how || (o.cats ? 'Farbe wählen, dann die passende Wortgruppe antippen.' : 'Tippe die passenden Wörter an.') }), o.cats ? bar : null, host, check].filter(Boolean));
};

/* Zwischen Wörter (Kommas) oder Buchstaben (Silbentrennung) tippen; ^ markiert die gesuchten Stellen */
Task.gaps = o => ctx => {
  const host = el('div', { class: 'gaps' + (o.letters ? ' letters' : '') }), gs = [], mark = o.mark || ',';
  let first = null, over = false;
  const paint = g => { g.b.textContent = g.on ? mark : ''; g.b.className = 'gp' + (g.on ? ' on' : '') + (g.ok ? ' is-ok' : '') + (g.bad ? ' is-no' : ''); g.b.setAttribute('aria-pressed', String(g.on)); };
  const gap = (box, want) => {
    const g = { b: el('button', { class: 'gp', type: 'button', 'aria-label': (o.letters ? 'Trennstelle ' : 'Kommastelle ') + (gs.length + 1), 'aria-pressed': 'false' }), want, on: false };
    g.b.addEventListener('click', () => { if (over || g.lock) return; g.on = !g.on; paint(g); });
    gs.push(g); box.append(g.b);
  };
  const ws = o.text.split(' ');
  ws.forEach((wd, wi) => {
    if (o.letters) {
      const box = el('span', { class: 'gw' }), parts = wd.split('^'), want = new Set(); let pos = 0;
      parts.slice(0, -1).forEach(p => { pos += p.length; want.add(pos); });
      [...parts.join('')].forEach((ch, i) => { if (i) gap(box, want.has(i)); box.append(el('span', { class: 'gl', text: ch })); });
      host.append(box);
    } else {
      const want = wd.endsWith('^');
      host.append(el('span', { class: 'gt', text: want ? wd.slice(0, -1) : wd }));
      if (wi < ws.length - 1) gap(host, want);
    }
  });
  const n = gs.filter(g => g.want).length;
  const check = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen' });
  const lockAll = () => { gs.forEach(g => g.b.disabled = true); check.disabled = true; };
  check.addEventListener('click', () => {
    if (over) return;
    let hit = 0, bad = 0; gs.forEach(g => { if (g.on && g.want) hit++; else if (g.on) bad++; });
    if (first == null) first = Math.max(0, hit - bad);
    if (hit === n && !bad) {
      over = true; gs.forEach(g => { if (g.on) { g.ok = 1; paint(g); } }); lockAll();
      ctx.finish(Math.floor(ctx.max * first / n + 1e-9), T(o.ok), first === n ? 'ok' : 'part', first === n ? '' : `<b>Beim ersten Prüfen: ${first} von ${n} richtig.</b> `);
      return;
    }
    gs.forEach(g => {
      if (g.on && g.want) { g.lock = 1; g.ok = 1; paint(g); }
      else if (g.on) { g.bad = 1; paint(g); ctx.later(() => { if (over) return; g.bad = 0; g.on = false; paint(g); }, 900); }
    });
    const miss = n - hit, wort = o.letters ? 'Trennstrich' : 'Komma';
    ctx.note('no', T((bad ? `${bad} ${wort}${bad > 1 ? (o.letters ? 'e stehen' : 's stehen') : ' steht'} falsch.` : '') + (miss ? (miss === 1 ? ` Ein${o.letters ? '' : ''} ${wort} fehlt noch.` : ` Es fehlen noch ${miss}.`) : '')));
    ctx.tried();
  });
  ctx.onSolve(() => {
    if (over) return; over = true;
    gs.forEach(g => { g.on = g.want; g.bad = 0; g.ok = g.want ? 1 : 0; paint(g); }); lockAll();
    ctx.finish(Math.floor(ctx.max * (first || 0) / n + 1e-9), T(o.ok), 'info', SHOWN);
  });
  ctx.ui.append(el('p', { class: 'how', text: o.how || (o.letters ? 'Tippe zwischen zwei Buchstaben, um dort einen Trennstrich zu setzen.' : 'Tippe zwischen zwei Wörter, um dort ein Komma zu setzen.') }), host, check);
};
{ const _s = Task.slots; Task.slots = o => { const f = _s(o); f.o = o; f.kind = 'slots'; return f; }; }
for (const k of ['pick', 'gaps']) { const make = Task[k]; Task[k] = o => { const f = make(o); f.o = o; f.kind = k; return f; }; }

/* ===================== Bilder für Deutsch ===================== */
/* Text auf der Tafel (Fabel, Gedicht) */
function txt(ctx, html, cls) { const d = el('div', { class: 'sc-txt ' + (cls || ''), html }); ctx.sceneEl.append(d); return d; }
function tile(s, x, y, w, h, t, c, tc) { s.append(sv('rect', { class: c === 'n' ? 'tile' : 'fill-' + c, x, y, width: w, height: h, rx: 8 })); return tx(s, x + w / 2, y + h / 2 + 5, t, tc || (c === 'n' ? '' : 'ink')); }
/* Satz aus Bausteinen, der sich umstellen lässt. parts: [klein, groß am Satzanfang, Farbe]; Farbe n = neutral */
function satz(ctx, parts, orders, o = {}) {
  const s = o.svg || board(ctx, 420, o.h || 100, o.label || 'Satz aus Bausteinen'), g = sv('g'); s.append(g);
  let k = 0;
  const draw = () => {
    g.innerHTML = ''; g.setAttribute('class', 'swap');
    const ord = orders[k], items = ord.map((pi, j) => j === 0 ? parts[pi][1] : parts[pi][0]), gap = o.gap || 8;
    const wd = items.map(t => t.length * 8.4 + 20), tot = wd.reduce((a, b) => a + b, 0) + gap * (items.length - 1) + 12, f = Math.min(1, 404 / tot);
    let x = 210 - tot * f / 2; const y = o.y || 26;
    ord.forEach((pi, j) => {
      const w = wd[j] * f, t = tile(g, x, y, w, 40, items[j], parts[pi][2] || 'n');
      if (f < 1) t.setAttribute('style', `font-size:${(15 * f).toFixed(1)}px`);
      if (parts[pi][3] && o.roles) tx(g, x + w / 2, y + 62, parts[pi][3], (parts[pi][2] || '') + ' sm');
      x += w + gap * f;
    });
    tx(g, x - gap * f + 5, y + 27, '.', 'big', 'start');
  };
  draw();
  return { s, next() { k = (k + 1) % orders.length; draw(); } };
}
/* Zeitstrahl: früher – jetzt – später */
function tl(ctx, label) {
  const s = board(ctx, 420, 236, label || 'Zeitstrahl'), y = 118, NOW = 300;
  s.append(sv('line', { class: 'ax', x1: 18, y1: y, x2: 396, y2: y }), sv('path', { class: 'ah', d: `M404 ${y}l-10 -5v10z` }));
  s.append(sv('line', { class: 'bk y', x1: NOW, y1: y - 14, x2: NOW, y2: y + 14 })); tx(s, NOW, y + 34, 'jetzt', 'y sm');
  tx(s, 20, 230, 'früher', 'dim sm', 'start'); tx(s, 404, 230, 'später', 'dim sm', 'end');
  /* ly: Höhe der Beschriftung, darüber oder darunter */
  return { s, mark(x, t, ly, cls = 'y', anchor) { const up = ly < y; s.append(sv('line', { class: 'ax', x1: x, y1: y, x2: x, y2: up ? ly + 8 : ly - 18 }), sv('circle', { class: 'fill-' + cls, cx: x, cy: y, r: 8 })); tx(s, x, ly, t, cls, anchor); } };
}
/* Legende: farbiges Feld, Name, Erklärung */
function legend(ctx, rows, label) {
  const s = board(ctx, 420, 30 + rows.length * 56, label || 'Legende');
  rows.forEach(([c, name, expl], i) => { const y = 18 + i * 56; tile(s, 18, y, 150, 40, name, c); tx(s, 184, y + 26, expl, '', 'start'); });
  return s;
}
function rows(ctx, list, label) {
  const s = board(ctx, 420, list.length * 84 + 8, label || 'Satzbausteine');
  list.forEach((parts, i) => {
    const y = 12 + i * 84, gap = 6, wd = parts.map(([w]) => w.length * 8.6 + 24), tot = wd.reduce((a, b) => a + b, 0) + gap * (parts.length - 1), f = Math.min(1, 400 / tot); let x = 210 - tot * f / 2;
    parts.forEach(([w, role, c], j) => { const ww = wd[j] * f, t = tile(s, x, y, ww, 40, w, c); if (f < 1) t.setAttribute('style', `font-size:${(15 * f).toFixed(1)}px`); if (role) tx(s, x + ww / 2, y + 60, role, c + ' sm'); x += ww + gap * f; });
  });
  return s;
}