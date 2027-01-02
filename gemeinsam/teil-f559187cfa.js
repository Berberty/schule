'use strict';/*teil*/

/* Lückentext mit Wortkasten: Wort antippen, es füllt die markierte oder die nächste freie Lücke */
Task.cloze = o => ctx => { ctx.okText = o.ok;
  const gaps = [], chips = [], wrap = el('div', { class: 'cloze' + (o.num ? ' num' : '') });
  let sel = null, tries = 0, first = null, over = false;
  const lines = o.lines.map(line => {
    const p = el(o.num ? 'li' : 'p', { class: 'cl' });
    line.split('__').forEach((part, k) => {
      if (k > 0) {
        const g = { want: o.ans[gaps.length], val: null, b: el('button', { class: 'gap', type: 'button', 'aria-label': 'Lücke ' + (gaps.length + 1) }) };
        g.b.addEventListener('click', () => { if (over || g.done) return; if (g.val != null) { put(g, null); sel = g; } else sel = sel === g ? null : g; refresh(); });
        gaps.push(g);
        const m = /^[.,;:!?)]+/.exec(part);   // Satzzeichen bleibt an der Lücke
        if (m) { p.append(el('span', { class: 'nw' }, g.b, m[0])); part = part.slice(m[0].length); } else p.append(g.b);
      }
      if (part) p.append(el('span', { html: part }));
    });
    return p;
  });
  if (o.num) wrap.append(el('ol', {}, lines)); else wrap.append(...lines);
  const bank = el('div', { class: 'bank', role: 'group', 'aria-label': 'Wortkasten' });
  (o.keep ? o.bank : shuffle(o.bank)).forEach(w => {
    const b = el('button', { class: 'chip word', type: 'button', html: w });
    b.addEventListener('click', () => {
      if (over) return;
      const g = (sel && !sel.done) ? sel : gaps.find(x => x.val == null);
      if (!g) { ctx.note('info', T('Alle Lücken sind gefüllt. {Tippe|Tippt} eine Lücke an, um sie zu leeren.')); return; }
      put(g, w); sel = gaps.find(x => x.val == null) || null; refresh();
    });
    chips.push({ w, b }); bank.append(b);
  });
  const put = (g, w) => { g.val = w; g.b.innerHTML = w == null ? '' : w; g.b.classList.toggle('filled', w != null); g.b.classList.remove('is-no'); };
  const check = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen', disabled: true });
  function refresh() {
    gaps.forEach(g => g.b.classList.toggle('sel', g === sel));
    if (!o.reuse) chips.forEach(c => { c.b.disabled = over || gaps.some(g => g.val === c.w); });
    check.disabled = over || gaps.some(g => g.val == null);
  }
  check.addEventListener('click', () => {
    if (over) return;
    tries++;
    const ok = gaps.map(g => g.val === g.want), right = ok.filter(Boolean).length, n = gaps.length;
    if (first == null) first = right;
    gaps.forEach((g, k) => { g.b.classList.toggle('is-ok', ok[k]); g.b.classList.toggle('is-no', !ok[k]); if (ok[k]) g.done = true; });
    const lead = n > 1 && first < n ? `<b>Beim ersten Prüfen: ${first} von ${n} Lücken richtig.</b> ` : '';
    if (right === n) { over = true; refresh(); check.remove(); ctx.finish(scoreFirst(ctx.max, first, n, tries, true), T(o.ok), first === n && tries === 1 ? 'ok' : 'part', lead); if (o.after) o.after(ctx); }
    else if (tries >= 3) {
      over = true; gaps.forEach((g, k) => { if (!ok[k]) { put(g, g.want); g.b.classList.add('is-sol'); } }); refresh(); check.remove();
      ctx.finish(scoreFirst(ctx.max, first, n, tries), T(o.ok), 'part', lead + 'Die richtigen Wörter stehen jetzt in den rot umrandeten Lücken. '); if (o.after) o.after(ctx);
    } else {
      ctx.note('no', T(`${right} von ${n} Lücken stimmen. Die falschen Wörter kommen in den Wortkasten zurück.`) + (tries === 1 && n === 1 ? ' ' + second(ctx) : ''));
      ctx.later(() => { gaps.forEach((g, k) => { if (!ok[k] && !over) put(g, null); }); sel = gaps.find(x => x.val == null) || null; refresh(); }, 900);
    }
  });
  ctx.ui.append(wrap, bank, check);
  sel = gaps[0]; refresh();
};

/* Im Diagramm der Werkbank eintragen: Messpunkte setzen oder Ursprungsgeraden zeichnen */
Task.place = o => ctx => { ctx.okText = o.ok;
  const ch = ctx.scene.chart || ctx.scene;
  const n = o.mode === 'lines' ? o.lines.length : o.pts.length;
  let tries = 0, first = null, over = false, which = 0;
  const user = [];                       // Punkte: {I,U,dot} · Geraden: {k,I,U,path}
  const status = el('p', { class: 'how' });
  const pick = o.mode === 'lines' && o.lines.length > 1 ? el('div', { class: 'chips', role: 'group', 'aria-label': 'Welche Gerade?' }) : null;
  if (pick) o.lines.forEach((L, k) => { const b = el('button', { class: 'chip sym', type: 'button', 'aria-pressed': String(k === 0), html: L.name }); b.addEventListener('click', () => { which = k; [...pick.children].forEach((c, j) => c.setAttribute('aria-pressed', String(j === k))); }); pick.append(b); });
  const check = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen', disabled: true });
  const say = () => {
    const c = o.mode === 'lines' ? user.length : user.length;
    status.innerHTML = o.mode === 'lines' ? T(`${c} von ${n} Geraden gezeichnet.` + (c < n ? ' {Tippe|Tippt} im Diagramm einen Punkt an, durch den die Gerade gehen soll.' : ''))
      : T(`${c} von ${n} Punkten gesetzt.` + (c ? ' Ein zweites Antippen entfernt einen Punkt.' : ''));
    check.disabled = over || c !== n;
  };
  const okPt = u => o.pts.some(p => Math.abs(p[0] - u.I) < 1e-6 && Math.abs(p[1] - u.U) < 1e-6);
  const okLine = u => Math.abs(u.U - o.lines[u.k].R * u.I) < 1e-6;
  ch.tapOn(o.snap || [0.5, 1], (I, U) => {
    if (over) return;
    if (o.mode === 'lines') {
      if (I <= 0 || U <= 0) { ctx.note('info', T('Die Gerade beginnt im Ursprung. {Wähle|Wählt} einen zweiten Punkt rechts davon.')); return; }
      const k = pick ? which : 0, old = user.findIndex(x => x.k === k);
      if (old >= 0) { ch.drop(user[old].path); ch.drop(user[old].dot); user.splice(old, 1); }
      const L = o.lines[k];
      user.push({ k, I, U, path: ch.line(U / I, { c: L.c, label: L.name, user: true }), dot: ch.pt(I, U, { c: L.c, user: true }) });
      if (pick && user.length < n) { which = o.lines.findIndex((_, j) => !user.some(x => x.k === j)); [...pick.children].forEach((c, j) => c.setAttribute('aria-pressed', String(j === which))); }
    } else {
      if (I === 0 && U === 0) { ctx.note('info', 'Der Punkt (0 | 0) ist schon eingetragen.'); return; }
      const old = user.findIndex(x => Math.abs(x.I - I) < 1e-6 && Math.abs(x.U - U) < 1e-6);
      if (old >= 0) { ch.drop(user[old].dot); user.splice(old, 1); }
      else if (user.length < n) user.push({ I, U, dot: ch.pt(I, U, { c: 'user', user: true }) });
      else { ctx.note('info', T(`Es sind schon ${n} Punkte gesetzt. {Tippe|Tippt} einen Punkt an, um ihn zu entfernen.`)); return; }
    }
    ctx.clearNote(); say();
  });
  check.addEventListener('click', () => {
    if (over) return;
    tries++;
    const ok = user.map(u => o.mode === 'lines' ? okLine(u) : okPt(u)), right = ok.filter(Boolean).length;
    if (first == null) first = right;
    user.forEach((u, k) => { u.dot.classList.toggle('bad', !ok[k]); if (u.path) u.path.classList.toggle('bad', !ok[k]); });
    const lead = n > 1 && first < n ? `<b>Beim ersten Prüfen: ${first} von ${n} richtig.</b> ` : '';
    const done = () => { over = true; check.remove(); if (pick) pick.remove(); ch.tapOff(); say(); status.remove(); if (o.after) o.after(ctx); };
    if (right === n) { done(); ctx.finish(scoreFirst(ctx.max, first, n, tries, true), T(o.ok), first === n && tries === 1 ? 'ok' : 'part', lead); }
    else if (tries >= 3) {
      user.forEach((u, k) => { if (!ok[k]) { ch.drop(u.dot); if (u.path) ch.drop(u.path); } });
      if (o.mode === 'lines') o.lines.forEach((L, k) => { const u = user.find(x => x.k === k); if (!u || !okLine(u)) { ch.line(L.R, { c: L.c, label: L.name, sol: true }); } });
      else o.pts.forEach(p => { if (!user.some(u => okPt(u) && Math.abs(u.I - p[0]) < 1e-6 && Math.abs(u.U - p[1]) < 1e-6)) ch.pt(p[0], p[1], { c: 'user', sol: true }); });
      done(); ctx.finish(scoreFirst(ctx.max, first, n, tries), T(o.ok), 'part', lead + 'Die richtige Lage ist jetzt gestrichelt eingezeichnet. ');
    } else {
      ctx.note('no', T(o.mode === 'lines' ? `${right} von ${n} Geraden stimmen. Die rot markierte {zeichnest du|zeichnet ihr} neu.` : `${right} von ${n} Punkten stimmen. Die rot markierten kommen gleich weg.`));
      ctx.later(() => { for (let k = user.length - 1; k >= 0; k--) if (!ok[k]) { ch.drop(user[k].dot); if (user[k].path) ch.drop(user[k].path); user.splice(k, 1); } say(); }, 1000);
    }
  });
  ctx.ui.append(status);
  if (pick) ctx.ui.append(pick);
  ctx.ui.append(check);
  say();
};

/* ===== Bilder der Werkbank: Diagramm, Stromkreise, Wasserrohr, Batterien, Geräte, Merkdreieck, Ohmi ===== */
const PAL = { c1: '#ffc94a', c2: '#5cd2ff', c3: '#ff8a7a', c4: '#6fe3b0', c5: '#c3a6ff', user: '#f4f7ff' };