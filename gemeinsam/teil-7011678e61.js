'use strict';/*teil*/
/* Sätze für pyStage-Beispiele: sagNach([[Schlüssel, Satz | st => Satz], …]); Schlüssel = Textstück oder RegExp der Zeile */
function sagNach(P) { return (st, z) => { for (const [k, t] of P) if (k instanceof RegExp ? k.test(z) : z.includes(k)) return typeof t === 'function' ? t(st, z) : t; return ''; }; }
/* Programmtext aus einer Lückenaufgabe ausprobieren: src(v) baut den Text aus den Karten */
function pyTry(ctx, mk, opt = {}) {
  /* opt.list: ganzes Programm mit Lücken zeigen (Lücke = ▢); opt.want: erwartete Ausgabe, steht als Ziel über der Ausgabe */
  if (opt.list) { const gap = new Proxy([], { get: (t, k) => /^\d+$/.test(String(k)) ? '▢' : t[k] }); code(ctx, mk(gap).split('\n'), { lh: opt.lh || 16, fs: opt.fs || 12 }); }
  return gxBtn(ctx, 'Ausprobieren', () => {
    const sl = [...ctx.ui.querySelectorAll('.cloze .slot')].sort((a, b) => a.dataset.i - b.dataset.i).map(b => b.textContent.replace(/ /g, ' ').trim());
    const st = ctx.tryOut || (ctx.tryOut = pyOut(ctx, opt.want));
    if (sl.some(x => !x)) { st.show(['Erst alle Lücken füllen'], null, true); return; }
    const r = PY.run(mk(sl)); st.show(r.out, r.err);
  });
}
/* kleine Ausgabefläche für „Ausprobieren“ */
function pyOut(ctx, want) {
  const s = board(ctx, 420, 64, 'Ausgabe beim Ausprobieren');
  s.append(sv('rect', { x: 4, y: 2, width: 412, height: 60, rx: 10, fill: '#08042e', stroke: GX.room, 'stroke-width': 1.2 }));
  const l = sv('text', { x: 14, y: 18, style: 'font:600 10.5px var(--f-display,sans-serif);letter-spacing:.12em', fill: PYC.dim }); l.textContent = 'AUSGABE BEIM AUSPROBIEREN'; s.append(l);
  const G = sv('g'); s.append(G);
  let W = null; if (want != null) { W = sv('text', { x: 406, y: 18, 'text-anchor': 'end', style: 'font:600 10.5px var(--f-display,sans-serif);letter-spacing:.12em', fill: PYC.dim }); W.textContent = 'ZIEL: ' + want; s.append(W); }
  return { show(out, err, info) { G.innerHTML = ''; if (W) { const ok = !info && !err && String(out[0]) === String(want); W.textContent = 'ZIEL: ' + want + (info ? '' : ok ? '  ✓' : '  ✗'); W.setAttribute('fill', info ? PYC.dim : ok ? '#4fd494' : '#ff8a80'); } const L = out.slice(0, 2).map(t => [t, info ? PYC.dim : PYC.out]); if (err) L.push(['Fehler: ' + err.msg, PYC.err]);
    L.slice(0, 2).forEach(([t, c], i) => { const e = sv('text', { x: 14, y: 38 + i * 18, style: `font:600 12.5px ${MONO}`, fill: c, class: 'py-new' }); e.textContent = t.length > 52 ? t.slice(0, 51) + '…' : t; G.append(e); }); if (typeof refit === 'function') refit(); } };
}
(function () { const st = document.createElement('style'); st.textContent = `
@keyframes pyNew{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@keyframes pyFlash{from{opacity:.9}to{opacity:0}}
.py-new{animation:pyNew .45s ease-out both}
.py-flash{animation:pyFlash .9s ease-out forwards}
@media (prefers-reduced-motion:reduce){.py-new,.py-flash{animation:none}}`; document.head.append(st); })();


/* ===================== Der Roboter versteht Python =====================
   pyRobot(src, welt): führt ein Python-Programm aus, in dem es die Roboterbefehle gibt:
   schritt(), links(), rechts(), aufheben(), vor_wand(), auf_paket(), am_ziel(), rechts_frei(), links_frei(). Ergebnis: Ereignisse für robotGrid.playEv,
   Endzustand und das Ergebnis des Python-Kerns (Fehler, Ausgabe). */
function pyRobot(src, w) {
  const ev = [], W = { x: w.start[0], y: w.start[1], d: w.start[2] || 0, bag: 0, marks: new Set((w.marks || []).map(m => m.join())), steps: 0, turns: 0, path: [[w.start[0], w.start[1]]] };
  const wall = (x, y) => x < 0 || y < 0 || x >= w.cols || y >= w.rows || (w.walls || []).some(q => q[0] === x && q[1] === y);
  const ahead = () => [W.x + [1, 0, -1, 0][W.d], W.y + [0, 1, 0, -1][W.d]];
  const noArgs = (n, a, line) => { if (a.length) throw new PY.Err(`${n}() braucht keine Werte in der Klammer`, line); };
  const bi = {
    schritt: (a, line) => { noArgs('schritt', a, line); const [x, y] = ahead(); if (wall(x, y)) { ev.push({ line, a: 'BUMP' }); throw new PY.Err('Der Roboter stößt an die Wand', line); } W.x = x; W.y = y; W.steps++; W.path.push([x, y]); ev.push({ line, a: 'S' }); return null; },
    links: (a, line) => { noArgs('links', a, line); W.d = (W.d + 3) % 4; W.turns++; ev.push({ line, a: 'L' }); return null; },
    rechts: (a, line) => { noArgs('rechts', a, line); W.d = (W.d + 1) % 4; W.turns++; ev.push({ line, a: 'R' }); return null; },
    aufheben: (a, line) => { noArgs('aufheben', a, line); const k = W.x + ',' + W.y; if (W.marks.has(k)) { W.marks.delete(k); W.bag++; ev.push({ line, a: 'P', k }); } else ev.push({ line, a: 'P0' }); return null; },
    vor_wand: (a, line) => { noArgs('vor_wand', a, line); const v = wall(...ahead()); ev.push({ line, a: 'C', badge: v ? 'Wand voraus' : 'frei', v: !v }); return v; },
    am_ziel: (a, line) => { noArgs('am_ziel', a, line); const v = !!w.goal && W.x === w.goal[0] && W.y === w.goal[1]; ev.push({ line, a: 'C', badge: v ? 'am Ziel' : 'noch nicht am Ziel', v }); return v; },
    rechts_frei: (a, line) => { noArgs('rechts_frei', a, line); const d = (W.d + 1) % 4, v = !wall(W.x + [1, 0, -1, 0][d], W.y + [0, 1, 0, -1][d]); ev.push({ line, a: 'C', badge: v ? 'rechts frei' : 'rechts Wand', v }); return v; },
    links_frei: (a, line) => { noArgs('links_frei', a, line); const d = (W.d + 3) % 4, v = !wall(W.x + [1, 0, -1, 0][d], W.y + [0, 1, 0, -1][d]); ev.push({ line, a: 'C', badge: v ? 'links frei' : 'links Wand', v }); return v; },
    auf_paket: (a, line) => { noArgs('auf_paket', a, line); const v = W.marks.has(W.x + ',' + W.y); ev.push({ line, a: 'C', badge: v ? 'Paket da' : 'kein Paket', v }); return v; },
  };
  const r = PY.run(src, { builtins: bi, limit: 300 });
  const goal = w.goal ? W.x === w.goal[0] && W.y === w.goal[1] : null;
  return { ev, end: W, r, err: r.err, bump: ev.length && ev[ev.length - 1].a === 'BUMP', goal, aheadWall: wall(...ahead()) };
}

/* ---------- Editor zum Eintippen, mit Farben und Zeilennummern ---------- */
(function () { if (document.getElementById('gx-ed')) return; const st = document.createElement('style'); st.id = 'gx-ed'; st.textContent = `
.ed{position:relative;border:1px solid #5058b0;border-radius:12px;background:#08042e;overflow:hidden;margin:.2rem 0 .5rem}
.ed .gut{position:absolute;left:0;top:0;bottom:0;width:2.2rem;background:#140b55;color:#6f7fa8;font:500 .8rem/1.55 var(--f-mono,monospace);line-height:calc(var(--edfs,.95rem) * 1.55);padding:.55rem 0;text-align:center;white-space:pre;pointer-events:none}
.ed pre,.ed textarea{margin:0;padding:.55rem .7rem .55rem 2.75rem;font:500 var(--edfs,.95rem)/1.55 var(--f-mono,monospace);white-space:pre-wrap;word-break:break-all;overflow-wrap:anywhere;overflow:hidden;tab-size:4;border:0;min-height:6.5rem}
.ed pre{position:absolute;inset:0;color:#d4dcf0;pointer-events:none}
.ed .ed-mess{visibility:hidden}
.ed pre,.ed textarea,.ed .gut{-webkit-text-size-adjust:100%;text-size-adjust:100%}
.ed textarea{position:relative;display:block;width:100%;box-sizing:border-box;background:transparent;color:transparent;caret-color:#ffc52e;resize:none;outline:none;overflow-x:hidden}
.ed textarea::selection{background:rgba(255,197,46,.3);color:transparent}
.ed .kw{color:#c9a2ff;font-weight:700}.ed .fn{color:#8fb8ff}.ed .nu{color:#ffb27a}.ed .st{color:#7fe0a8}.ed .co{color:#6f7fa8}
.ed .errl{background:rgba(255,138,128,.22);display:inline-block;width:100%}
.keys.ed-kb{position:fixed;z-index:80;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:0;padding:.35rem .5rem;box-sizing:border-box;background:#0c0640;border-top:1px solid #5058b0;box-shadow:0 -4px 14px rgba(0,0,0,.45)}
.keys.ed-kb button{flex:0 0 auto;padding:.5rem .55rem}
.keys.ed-kb::-webkit-scrollbar{display:none}
.keys.ed-kb .k-ind{order:-1}
.keys{display:flex;flex-wrap:wrap;gap:.35rem;margin:.1rem 0 .55rem}
.keys button{font:600 .82rem/1 var(--f-mono,monospace);padding:.5rem .6rem;border-radius:8px;border:1px solid #5058b0;background:#17224a;color:#d4dcf0;cursor:pointer}
.keys button.k-ind{font-family:var(--f-display,sans-serif);letter-spacing:.04em}
.ed-msg{font:600 .85rem/1.35 var(--f-mono,monospace);margin:.1rem 0 .5rem;min-height:1.2em}
.ed-msg.err{color:#ff8a80}.ed-msg.ok{color:#7fe0a8}.ed-msg.info{color:#8f9cc0}
.ed-row{display:flex;gap:.5rem;flex-wrap:wrap}`; document.head.append(st); })();
const edEsc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function edHL(src, errLine) {
  return src.split('\n').map((l, i) => {
    const h = (l.match(JAVA ? /(#.*$|\/\/.*$|"[^"]*"?|'[^']*'?|\b\d+(?:\.\d+)?\b|\b\w+(?=\s*\()|\b\w+\b|\s+|[^\w\s])/g : /(#.*$|"[^"]*"?|'[^']*'?|\b\d+(?:\.\d+)?\b|\b\w+(?=\s*\()|\b\w+\b|\s+|[^\w\s])/g) || []).map(p => {
      const c = /^(#|\/\/)/.test(p) ? 'co' : /^["']/.test(p) ? 'st' : /^\d/.test(p) ? 'nu' : GX_KW.test(p) ? 'kw' : /^\w+$/.test(p) && new RegExp('\\b' + p + '\\s*\\(').test(l) ? 'fn' : '';
      return c ? `<span class="${c}">${edEsc(p)}</span>` : edEsc(p); }).join('');
    return i === errLine ? `<span class="errl">${h || ' '}</span>` : h;
  }).join('\n') + '\n';
}
/* Editor-Hilfen (10.12.2026): Zeichenbreite, fehlende Tasten ergänzen, Ausgabe mit dem Ziel vergleichen */
const ED_CW = {};
function edCW(fam) { if (ED_CW[fam]) return ED_CW[fam]; const c = document.createElement('canvas').getContext('2d'); c.font = '100px ' + fam; return (ED_CW[fam] = c.measureText('MMMMMMMMMM').width / 1000); }
function edTasten(keys, start, sol) {
  if (!keys || !keys.length || !sol) return keys;
  const rest = {}; String(start || '').split('\n').forEach(z => { const t = z.trim(); if (t) rest[t] = (rest[t] || 0) + 1; });
  const K = keys.map(k => k.trim()).filter(Boolean).sort((a, b) => b.length - a.length), fehlt = [];
  sol.split('\n').forEach(z => { let s = z.trim(); if (!s) return; if (rest[s]) { rest[s]--; return; } let i = 0;
    while (i < s.length) { if (s[i] === ' ') { i++; continue; } const k = K.find(q => s.startsWith(q, i)); if (k) { i += k.length; continue; }
      const t = (s.slice(i).match(/^([A-Za-z_]\w*|\d+(\.\d+)?|"[^"]*"|'[^']*'|.)/) || [s[i]])[0]; if (!fehlt.includes(t)) fehlt.push(t); i += t.length; } });
  if (!fehlt.length) return keys;
  const out = keys.slice(), nl = out.indexOf('\n'); out.splice(nl < 0 ? out.length : nl, 0, ...fehlt); return out;
}
function edVergleich(v, r, ctx) {
  if (typeof v !== 'string' || !/Vergleiche deine Ausgabe/.test(v) || !ctx || !ctx.con || !ctx.con.goal || !r) return v;
  const g = ctx.con.goal.map(String), o = (r.out || []).map(String), q = t => '„' + t + '“'; let d;
  if (!o.length) d = 'Dein Programm gibt noch nichts aus.';
  else if (o.length > g.length) d = `Dein Programm gibt ${o.length} Zeilen aus, im Ziel ${g.length === 1 ? 'steht nur eine' : 'stehen ' + g.length}. Steht die Ausgabe vielleicht innerhalb der Schleife?`;
  else if (o.length < g.length) d = `Dein Programm gibt ${o.length === 1 ? 'eine Zeile' : o.length + ' Zeilen'} aus, im Ziel stehen ${g.length}.`;
  else { const i = o.findIndex((t, k) => t.trim() !== g[k].trim()); if (i < 0) return v; const a = o[i].trim(), b = g[i].trim();
    d = (g.length > 1 ? `Zeile ${i + 1}: ` : '') + `Du gibst ${q(a)} aus, im Ziel steht ${q(b)}.` + (a.replace(/\s/g, '') === b.replace(/\s/g, '') ? ' Der Unterschied liegt bei den Leerzeichen.' : ''); }
  return v + ' ' + d;
}
function editor(host, start, keys) {
  const box = el('div', { class: 'ed' }), gut = el('div', { class: 'gut' }), pre = el('pre'), ta = el('textarea');
  ta.setAttribute('spellcheck', 'false'); ta.setAttribute('autocapitalize', 'off'); ta.setAttribute('autocorrect', 'off'); ta.setAttribute('autocomplete', 'off'); ta.setAttribute('aria-label', PRGL);
  ta.value = start || ''; let errLine = -1;
  let cprAkt = 0, reihenAkt = [];
  const grob = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches; if (grob) ta.setAttribute('inputmode', 'none');
  const verlauf = [], merk = () => { verlauf.push([ta.value, ta.selectionStart]); if (verlauf.length > 80) verlauf.shift(); };
  const mess = el('pre', { class: 'ed-mess', 'aria-hidden': 'true' }); box.append(mess); ta.addEventListener('scroll', () => { if (ta.scrollTop) ta.scrollTop = 0; });
  /* Zeile mit dem Cursor zwischen Kopfleiste und Tastenleiste halten, solange die Handytastatur offen ist */
  function zeigeCursor() { const vv = window.visualViewport; if (!vv || !box.dataset.kb) return;
    const cs = getComputedStyle(ta), lh = parseFloat(cs.lineHeight) || 20, vor = ta.value.slice(0, ta.selectionStart).split('\n'); let reihe = 0;
    vor.forEach((z, i) => { const r = reihenAkt[i] || 1; reihe += i < vor.length - 1 ? r : Math.min(r - 1, cprAkt ? Math.floor(z.length / cprAkt) : 0); });
    const y = ta.getBoundingClientRect().top + parseFloat(cs.paddingTop) + reihe * lh, kopf = document.querySelector('header.top'), kb = kopf ? kopf.getBoundingClientRect().bottom : 0;
    const oben = Math.max(vv.offsetTop, kb) + 8, unten = vv.offsetTop + vv.height - (+box.dataset.kbh || 50) - 8;
    if (y + lh > unten) window.scrollBy(0, y + lh - unten); else if (y < oben) window.scrollBy(0, y - oben); }
  const sync = () => { const Z = ta.value.split('\n'), n = Z.length; let cpr = 0;
    const cs = getComputedStyle(ta), frei = ta.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (frei > 60) { const basis = parseFloat(getComputedStyle(document.documentElement).fontSize) * .95, cw = edCW(cs.fontFamily), lang = Math.max(...Z.map(z => z.length));
      const fs = lang * cw * basis > frei ? Math.max(12, frei / (lang * cw)) : basis; box.style.setProperty('--edfs', fs.toFixed(2) + 'px'); cpr = Math.max(8, Math.floor(frei / (cw * fs) + .001)); }
    const lh = parseFloat(cs.lineHeight) || 22; mess.innerHTML = Z.map(z => '<div>' + (z.replace(/&/g, '&amp;').replace(/</g, '&lt;') || '\u200b') + '</div>').join('');
    const R = [...mess.children].map(d => frei > 60 ? Math.max(1, Math.round(d.getBoundingClientRect().height / lh)) : 1);
    const g = []; Z.forEach((z, i) => { g.push(String(i + 1)); for (let k = 1; k < R[i]; k++) g.push('·'); });
    for (let i = n; g.length < 4; i++) g.push(String(i + 1));
    cprAkt = cpr; reihenAkt = R; ta.rows = g.length; ta.scrollTop = 0; gut.textContent = g.join('\n'); pre.innerHTML = edHL(ta.value, errLine); if (typeof refit === 'function') refit(); if (box.dataset.kb) requestAnimationFrame(zeigeCursor); };
  const ins = (t, nd) => { if (ta.readOnly) return; if (!nd) merk(); const a = ta.selectionStart, b = ta.selectionEnd; let txt = t;
    if (t === '\n') { const lineStart = ta.value.lastIndexOf('\n', a - 1) + 1, cur = ta.value.slice(lineStart, a), ind = cur.match(/^ */)[0].length + ((JAVA ? /\{\s*$/ : /:\s*$/).test(cur) ? 4 : 0); txt = '\n' + ' '.repeat(ind); }
    else if (JAVA && t === '}' && !nd) { const lineStart = ta.value.lastIndexOf('\n', a - 1) + 1, cur = ta.value.slice(lineStart, a); if (/^ {4,}$/.test(cur)) { ta.value = ta.value.slice(0, a - 4) + ta.value.slice(a); ta.selectionStart = ta.selectionEnd = a - 4; return ins(t, 1); } }
    ta.value = ta.value.slice(0, a) + txt + ta.value.slice(b); ta.selectionStart = ta.selectionEnd = a + txt.length; errLine = -1; sync(); ta.focus({ preventScroll: true }); };
  ta.addEventListener('input', e => { errLine = -1;
    /* Handytastatur: Zeilenumbruch und } kommen ohne keydown an, deshalb hier einrücken bzw. ausrücken */
    const a = ta.selectionStart, v = ta.value;
    if ((e.inputType === 'insertLineBreak' || (e.inputType === 'insertText' && e.data == null)) && v[a - 1] === '\n') { const ls = v.lastIndexOf('\n', a - 2) + 1, cur = v.slice(ls, a - 1), ind = cur.match(/^ */)[0].length + ((JAVA ? /\{\s*$/ : /:\s*$/).test(cur) ? 4 : 0);
      if (ind) { ta.value = v.slice(0, a) + ' '.repeat(ind) + v.slice(a); ta.selectionStart = ta.selectionEnd = a + ind; } }
    else if (JAVA && e.inputType === 'insertText' && e.data === '}') { const ls = v.lastIndexOf('\n', a - 2) + 1; if (/^ {4,}\}$/.test(v.slice(ls, a))) { ta.value = v.slice(0, ls) + v.slice(ls + 4); ta.selectionStart = ta.selectionEnd = a - 4; } }
    sync(); });
  const zeile = f => { if (ta.readOnly) return; merk(); const a = ta.selectionStart, ls = ta.value.lastIndexOf('\n', a - 1) + 1, d = f(ls); ta.selectionStart = ta.selectionEnd = Math.max(ls, a + d); errLine = -1; sync(); ta.focus({ preventScroll: true }); };
  const loesch = () => { if (ta.readOnly) return; merk(); const a = ta.selectionStart, b = ta.selectionEnd;
    if (a !== b) { ta.value = ta.value.slice(0, a) + ta.value.slice(b); ta.selectionStart = ta.selectionEnd = a; }
    else if (a > 0) { const ls = ta.value.lastIndexOf('\n', a - 1) + 1, n = a - ls >= 4 && /^ +$/.test(ta.value.slice(ls, a)) ? 4 : 1; ta.value = ta.value.slice(0, a - n) + ta.value.slice(a); ta.selectionStart = ta.selectionEnd = a - n; }
    errLine = -1; sync(); ta.focus({ preventScroll: true }); };
  const zurueck = () => { if (ta.readOnly) return; const v = verlauf.pop(); if (!v) return; ta.value = v[0]; ta.selectionStart = ta.selectionEnd = v[1]; errLine = -1; sync(); ta.focus({ preventScroll: true }); };
  const ein = () => zeile(ls => { ta.value = ta.value.slice(0, ls) + '    ' + ta.value.slice(ls); return 4; });
  const aus = () => zeile(ls => { const m = ta.value.slice(ls).match(/^ {1,4}/); if (!m) return 0; ta.value = ta.value.slice(0, ls) + ta.value.slice(ls + m[0].length); return -m[0].length; });
  const rs = () => { if (!box.isConnected) { window.removeEventListener('resize', rs); return; } sync(); }; window.addEventListener('resize', rs);
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); ins('    '); } else if (e.key === 'Enter') { e.preventDefault(); ins('\n'); } });
  box.append(gut, pre, ta); host.append(box);
  if (keys && keys.length) { const row = el('div', { class: 'keys' }); keys.filter(k => k !== '    ').forEach(k => { const lab = k === '\n' ? 'Neue Zeile ↵' : k; const b = el('button', { type: 'button', text: lab }); if (/^Neue/.test(lab)) b.classList.add('k-ind'); b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', () => ins(k)); row.append(b); });
    [['Einrücken ⇥', ein], ['Ausrücken ⇤', aus], ['⌫', loesch], ['Rückgängig ↶', zurueck]].forEach(([lab, f]) => { const b = el('button', { type: 'button', text: lab, 'aria-label': lab === '⌫' ? 'Zeichen löschen' : lab }); b.classList.add('k-ind'); b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', f); row.append(b); });
    if (grob) { const tb = el('button', { type: 'button', text: 'Tastatur ⌨' }); tb.classList.add('k-ind'); tb.addEventListener('mousedown', e => e.preventDefault());
      tb.addEventListener('click', () => { const zu = ta.getAttribute('inputmode') === 'none'; if (zu) ta.removeAttribute('inputmode'); else ta.setAttribute('inputmode', 'none'); tb.textContent = zu ? 'Tastatur zu' : 'Tastatur ⌨'; ta.blur(); setTimeout(() => ta.focus({ preventScroll: true }), 40); }); row.append(tb); } host.append(row);
    /* Ist die Handytastatur offen, steht die Tastenleiste direkt über ihr */
    const vv = window.visualViewport; if (vv) { const lage = () => { if (!box.isConnected) { vv.removeEventListener('resize', lage); vv.removeEventListener('scroll', lage); return; }
        const an = document.activeElement === ta && !ta.readOnly && vv.height < window.innerHeight - 120; row.classList.toggle('ed-kb', an);
        box.dataset.kb = an ? '1' : '';
        let platz = document.getElementById('ed-platz'); if (an && !platz) { platz = document.createElement('div'); platz.id = 'ed-platz'; platz.setAttribute('aria-hidden', 'true'); document.body.append(platz); } if (platz) platz.style.height = an ? window.innerHeight + 'px' : '0';
        if (an) { row.style.left = vv.offsetLeft + 'px'; row.style.width = vv.width + 'px'; row.style.top = (vv.offsetTop + vv.height - row.offsetHeight) + 'px'; box.dataset.kbh = row.offsetHeight; zeigeCursor(); } else row.style.left = row.style.width = row.style.top = ''; };
      vv.addEventListener('resize', lage); vv.addEventListener('scroll', lage); ta.addEventListener('focus', () => { lage(); setTimeout(lage, 350); }); ta.addEventListener('blur', () => setTimeout(lage, 60)); ta.addEventListener('click', () => setTimeout(zeigeCursor, 30)); ta.addEventListener('keyup', zeigeCursor); } }
  sync(); requestAnimationFrame(sync);
  return { get value() { return ta.value; }, set value(v) { ta.value = v; errLine = -1; sync(); }, mark(l) { errLine = l == null ? -1 : l; sync(); }, lock() { ta.readOnly = true; }, el: ta };
}

/* ---------- Aufgabe: Programm selbst schreiben ----------
   Task.code({ start, keys, run(src, ctx) → Ergebnis, check(ergebnis, src) → true | 'Hinweis', solution, ok })
   „Ausführen“ ist frei und kostet nichts; „Prüfen“ wertet (zweiter Versuch halbe Punkte). */
Task.code = o => ctx => {
  let tries = 0, over = false;
  const ed = editor(ctx.ui, o.start, edTasten(o.keys, o.start, o.solution));
  const msg = el('div', { class: 'ed-msg info', text: o.hint || 'Schreib das Programm, führe es aus, dann prüfen.' }); ctx.ui.append(msg);
  const say = (t, k) => { msg.textContent = t; msg.className = 'ed-msg ' + k; if (typeof refit === 'function') refit(); };
  const exec = () => { const res = o.run(ed.value, ctx); if (res && res.err) { ed.mark(res.err.line); say(`Zeile ${res.err.line + 1}: ${res.err.msg}`, 'err'); } else { ed.mark(null); if (res && res.say) say(res.say, 'info'); } return res; };
  const runB = el('button', { class: 'btn small ghost', type: 'button', text: 'Ausführen' }), check = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen' });
  runB.addEventListener('click', () => { if (!over || o.free) exec(); });
  check.addEventListener('click', () => {
    if (over) return; tries++; const res = exec(); const v = res && !res.err ? o.check(res, ed.value, ctx) : (res && res.err ? SPRN + ' meldet einen Fehler, siehe oben.' : 'Das passt noch nicht.');
    if (v === true) { over = true; ed.lock(); check.disabled = true; ctx.finish(scoreTries(ctx.max, tries), T(o.ok), 'ok'); }
    else if (tries >= 2) { over = true; check.disabled = true; ctx.finish(0, T(v) + ' ' + T(o.ok) + (o.solution ? ' So geht es zum Beispiel: siehe Editor.' : ''), 'no'); if (o.solution) { ed.value = o.solution; exec(); } ed.lock(); }
    else { ctx.note('no', T(v) + ' ' + SEC(ctx)); ctx.tried(); }
  });
  ctx.onSolve(() => { if (over) return; over = true; check.disabled = true; if (o.solution) { ed.value = o.solution; exec(); } ed.lock(); ctx.finish(0, T(o.ok), 'info', SHOWN); });
  const row = el('div', { class: 'ed-row' }); row.append(runB, check); ctx.ui.append(row);
};
/* Roboter-Aufgabe mit Editor: führt das Programm in der Welt des Bildes aus; tests: weitere Welten, die zusätzlich bestehen müssen */
function robotCode(o) {
  return Task.code(Object.assign({}, o, {
    run: (src, ctx) => { const res = pyRobot(src, ctx.grid.world); ctx.grid.playEv(res);
      { const b = ctx.grid.getBoundingClientRect(); if (b.top < 0) ctx.grid.scrollIntoView({ block: 'start', behavior: REDUCED ? 'auto' : 'smooth' }); }
      if (!res.err && !JAVA && /^\s*(schritt|links|rechts|aufheben)\s*$/m.test(src)) res.say = 'Ohne Klammern ruft Python den Befehl nicht auf.';
      return res; },
    check: (res, src, ctx) => {
      const v = o.test(res, src); if (v !== true) return v;
      for (const [w, name] of (o.worlds || [])) { const r2 = pyRobot(src, w); if (r2.err) return `In ${name} meldet ${SPRN}: ${r2.err.msg}.`; const v2 = o.test(r2, src); if (v2 !== true) return `Hier klappt es, aber nicht in ${name}.`; }
      return true; }
  }));
}

/* Roboter mit Python-Programm zeigen. hidden: erst nach dem Lösen abspielen (done: ctx => ctx.reveal()). */
function pyRobotShow(ctx, src, w, o = {}) {
  const g = robotGrid(ctx, Object.assign({ u: 38 }, w)); ctx.grid = g;
  const p = code(ctx, src.split('\n'), { lh: o.lh || 19, fs: o.fs || 13.5, label: PRGL }); ctx.code = p;
  const go = () => { const r = pyRobot(src, w); g.playEv(r, { panel: p, end: () => { if (r.err && !r.bump) { p.mark(r.err.line, 'Fehler', 'no'); g.status.show(`Fehler in Zeile ${r.err.line + 1}`, 'no'); } } }); };
  if (o.hidden) ctx.reveal = () => { gxBtn(ctx, 'Nochmal', go); ctx.later(go, 300); };
  else gxBtn(ctx, 'Ausführen', go);
  return g;
}
/* Nach dem Lösen: Python-Programm in der Welt des Bildes abspielen */
function pyAfter(ctx, src, opt = {}) {
  const s = ctx.grid; if (!s) return;
  const go = () => s.playEv(pyRobot(src, s.world), opt);
  if (ctx.playBtn) ctx.playBtn.hidden = false; else ctx.playBtn = gxBtn(ctx, 'Nochmal', go);
  ctx.later(go, 250);
  if (typeof refit === 'function') setTimeout(refit, 0);
}
/* Karten legen und ausprobieren (Reihenfolge- oder Lückenaufgabe), Programm in Python */
function pyRobotTry(ctx, toSrc) {
  return gxBtn(ctx, 'Ausprobieren', () => {
    const g = ctx.grid, ord = [...ctx.ui.querySelectorAll('.ordline .chip')].map(b => b.textContent.trim());
    const sl = [...ctx.ui.querySelectorAll('.cloze .slot')].sort((a, b) => a.dataset.i - b.dataset.i).map(b => b.textContent.replace(/ /g, ' ').trim());
    const v = sl.length ? sl : ord;
    if (!v.length || v.some(x => !x)) { g.reset(); g.status.show(sl.length ? 'Erst alle Lücken füllen' : 'Erst Befehle antippen', 'info'); return; }
    const r = pyRobot(toSrc(v), g.world); g.playEv(r, { end: () => { if (r.err && !r.bump) g.status.show('Fehler: ' + r.err.msg, 'no'); } });
  });
}