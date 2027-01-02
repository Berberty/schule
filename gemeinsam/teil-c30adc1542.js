'use strict';/*teil*/
function show(R, c) {
  OBJS = []; main.replaceChildren(); head(); oben();
  const w = c.w, L = lv(w), th = WS_THEMES.find(t => t.k === w.th), kind = L === 1 ? 'build' : L === 2 ? 'sinn' : 'gap', raw = plain(w.la);
  const sc = el('div', { class: 'scene ws-scene', hidden: true }), task = el('div', { class: 'task ws-task' }), prompt = el('p', { class: 'ws-q' }), fb = el('div', { class: 'ws-fb', role: 'status' });
  /* Lücke und Satzbau: Das Deutsche steht schon da, die Szene läuft gleich. Satz verstehen: Szene erst nach der Antwort, sonst verrät sie die Lösung. */
  if (kind !== 'sinn') schnitt(sc, w);
  const nxt = el('button', { class: 'btn', type: 'button', text: 'Weiter', disabled: true }), foot = el('div', { class: 'ws-foot' }, nxt); nxt.addEventListener('click', () => next(R));
  const done = (ok, text) => {
    if (kind === 'sinn') schnitt(sc, w);
    if (!c.again) LV[w.id] = ok ? Math.min(3, L + 1) : Math.max(0, L - 1); save(); head(); if (ok && !c.again) R.first++;
    fb.className = 'ws-fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = text;
    if (ok) { R.stars.push(c.again ? 'silver' : 'gold'); R.done++; const neu = aquaedukt(R); aq.replaceWith(neu); aq = neu; if (!c.again && L === 2) fb.append(el('b', { class: 'ws-sitzt', text: ' Das Wort sitzt!' })); }
    else R.queue.splice(Math.min(2, R.queue.length), 0, { w, again: true });
    R.results.push({ w, ok }); task.append(lexikon(w)); nxt.disabled = false; nxt.focus({ preventScroll: true });
  };
  const JA = () => c.again ? 'Jetzt sitzt es besser.' : pick(['Genau.', 'Richtig.', 'Stimmt.']);
  task.append(prompt);
  if (kind === 'gap') {
    prompt.textContent = 'Welches Wort fehlt?'; const cap = /^[^\w]*\*/.test(w.la) || /[.!?:] \*/.test(w.la), cf = s => cap ? gross(s) : s, ziel = cf(klein(w.form));
    const sent = el('p', { class: 'ws-sent', lang: 'la', html: esc(w.la).replace(/\*(.+?)\*/, '<span class="slot">&nbsp;</span>') }), opts = el('div', { class: 'chips ws-opts' });
    task.append(sent, el('p', { class: 'ws-de', text: w.dt }));
    shuffle([ziel, ...andere(w, 3).map(cf)]).forEach(o => { const b = el('button', { class: 'chip', type: 'button', lang: 'la', text: o }); b.addEventListener('click', () => {
      const ok = o === ziel; [...opts.children].forEach(x => { x.disabled = true; if (x.textContent === ziel) x.classList.add('is-ok'); else if (x === b) x.classList.add('is-no'); });
      const slot = sent.querySelector('.slot'); slot.textContent = w.form; slot.classList.add(ok ? 'is-ok' : 'is-no', 'filled');
      done(ok, ok ? JA() : 'Fast. Gesucht war <i lang="la">' + esc(w.form) + '</i>, die Karte kommt gleich noch einmal.'); }); opts.append(b); });
    task.append(opts);
  } else if (kind === 'sinn') {
    prompt.textContent = 'Was bedeutet der Satz?'; const opts = el('div', { class: 'chips ws-opts ws-saetze' });
    task.append(el('p', { class: 'ws-sent', lang: 'la', html: mark(w) }));
    shuffle([w, ...shuffle(IDX.filter(x => x.th === w.th && x.dt !== w.dt)).slice(0, 2)]).forEach(o => { const b = el('button', { class: 'chip', type: 'button', text: o.dt }); b.addEventListener('click', () => {
      const ok = o === w; [...opts.children].forEach(x => { x.disabled = true; if (x.textContent === w.dt) x.classList.add('is-ok'); else if (x === b) x.classList.add('is-no'); }); done(ok, ok ? JA() : 'Noch nicht. Die Karte kommt gleich noch einmal.'); }); opts.append(b); });
    task.append(opts);
  } else {
    prompt.textContent = 'Baut den Satz auf Latein.';
    const endm = /[.!?]$/.test(raw) ? raw.slice(-1) : '', toks = (endm ? raw.slice(0, -1) : raw).split(' ').map((t, i) => i ? t : klein(t)), extra = toks.length < 4 ? andere(w, toks.length === 1 ? 3 : 2, toks.map(nackt)) : [];
    task.append(el('p', { class: 'ws-de big', text: w.dt }));
    const line = el('div', { class: 'ordline', lang: 'la' }), pool = el('div', { class: 'chips' }), placed = [], chk = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen', disabled: true }); let zu = false;
    const draw = () => { line.replaceChildren(); if (!placed.length) line.append(el('span', { class: 'ord-ph', lang: 'de', text: extra.length ? 'Tippt die Wörter an. Nicht alle werden gebraucht.' : 'Tippt die Wörter der Reihe nach an.' }));
      placed.forEach((b, i) => { const x = el('button', { class: 'chip', type: 'button', text: i ? b.dataset.w : gross(b.dataset.w) }); x.addEventListener('click', () => { if (zu) return; placed.splice(i, 1); b.hidden = false; draw(); }); line.append(x); }); if (placed.length && endm) line.append(el('span', { class: 'ord-end', text: endm })); chk.disabled = zu || placed.length < toks.length; };
    let mix = shuffle(toks.concat(extra)); for (let k = 0; k < 6 && mix.length > 1 && mix.slice(0, toks.length).join() === toks.join(); k++) mix = shuffle(mix);
    mix.forEach(t => { const b = el('button', { class: 'chip', type: 'button', text: t }); b.dataset.w = t; b.addEventListener('click', () => { if (zu) return; placed.push(b); b.hidden = true; draw(); }); pool.append(b); });
    chk.addEventListener('click', () => { zu = true; const r = pruefe(w, toks, placed.map(b => b.dataset.w)), ok = r !== 'nein'; line.classList.add(ok ? 'is-ok' : 'is-no'); [...line.querySelectorAll('button'), ...pool.children].forEach(b => b.disabled = true); chk.hidden = true; pool.hidden = true;
      done(ok, r === 'ja' ? (c.again ? 'Jetzt sitzt der Satz.' : pick(['Genau so.', 'Richtig gebaut.', 'Stimmt.'])) : r === 'frei' ? 'Auch richtig: Die Wortstellung ist im Lateinischen recht frei. Hier hieß es: <i lang="la">' + esc(raw) + '</i>' : 'So heißt der Satz: <i lang="la">' + esc(raw) + '</i> Er kommt gleich noch einmal.'); });
    draw(); task.append(line, pool, chk);
  }
  task.append(fb); let aq = aquaedukt(R);
  const quit = el('button', { class: 'btn small plain', type: 'button', text: '← Übersicht' }); quit.addEventListener('click', () => { home(); oben(); });
  main.append(el('div', { class: 'ws-top' }, el('span', { class: 'eyebrow', style: `color:${th.col}`, text: th.t }), el('span', { class: 'ws-left', text: `Karte ${Math.min(R.done + 1, R.n0)} · noch ${R.queue.length + 1}` })), aq, el('div', { class: 'work ws-work' }, sc, task), foot, el('div', { class: 'ws-quit' }, quit));
}
/* Aquädukt statt Zug: je Karte ein Bogen, auf Anhieb richtig = goldener Bogen mit Stern, beim zweiten Mal silbern; das Wasser fließt so weit, wie gebaut ist */
function aquaedukt(R, fliesst) {
  const n = R.n0, b = 400 / n, s = sv('svg', { viewBox: '0 0 420 46', class: 'ws-train', role: 'img', 'aria-label': `${R.stars.length} von ${n} Karten geschafft` });
  for (let i = 0; i < n; i++) { const x = 10 + i * b, st = R.stars[i], f = st === 'gold' ? '#ffc52e' : st ? '#c8d0dc' : '#2a3a6a', r = b / 2 - 5;
    s.append(sv('path', { d: `M${x} 44V20H${x + b}V44H${x + b - 5}V${26 + r}A${r} ${Math.min(r, 14)} 0 0 0 ${x + 5} ${26 + r}V44Z`, fill: f, stroke: '#0a1126', 'stroke-width': 1 }));
    if (st) s.append(sv('path', { d: `M${x + b / 2} 2l2 4.400l4.800 .5l-3.600 3.200l1 4.700l-4.200 -2.400l-4.200 2.400l1 -4.700l-3.600 -3.200l4.800 -.5z`, fill: f })); }
  const w = sv('rect', { x: 10, y: 16.5, width: R.stars.length * b, height: 3, rx: 1.5, fill: '#7fc4f0' }); s.append(w);
  if (fliesst && !REDUCED) { let t = 0; OBJS.push(dt => { t = Math.min(1, t + dt / 1.6); w.setAttribute('width', 400 * t); }); }
  return s;
}
function finish(R) {
  OBJS = []; main.replaceChildren(); head(); oben(); const words = [...new Map(R.results.map(r => [r.w.id, r.w])).values()];
  const msg = R.first >= R.n0 - 1 ? 'Stark! Fast alles auf Anhieb.' : R.first >= R.n0 / 2 ? 'Gute Runde. Mit jeder Runde sitzen mehr Wörter.' : 'Ihr bleibt dran, das zahlt sich aus. Die nächste Runde wird leichter.';
  const again = el('button', { class: 'btn', type: 'button', text: 'Noch eine Runde' }), back = el('button', { class: 'btn ghost', type: 'button', text: 'Zur Übersicht' }); again.addEventListener('click', () => round(R.thk)); back.addEventListener('click', () => { home(); oben(); });
  main.append(el('div', { class: 'ws-end' }, el('div', { class: 'scene ws-scene' }, aquaedukt(R, true)), el('div', { class: 'task' }, el('p', { class: 'ws-big', html: `<b>${R.first}</b> von ${R.n0} auf Anhieb` }), el('p', { text: msg }),
    el('div', { class: 'ws-btns' }, again, back), el('ul', { class: 'ws-res' }, ...words.map(w => el('li', {}, el('span', { lang: 'la', html: mark(w) }), dots(w)))))));
}