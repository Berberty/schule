'use strict';/*teil*/
function show(R, c) {
  OBJS = []; main.replaceChildren(); head(); oben();
  const w = c.w, L = lv(w), th = WS_THEMES.find(t => t.k === w.th), kind = L === 1 ? 'build' : L === 2 ? (TON_AN ? 'hear' : 'sinn') : 'gap', raw = plain(w.la);
  const sc = el('div', { class: 'scene ws-scene', hidden: true }), task = el('div', { class: 'task ws-task' }), prompt = el('p', { class: 'ws-q' }), fb = el('div', { class: 'ws-fb', role: 'status' });
  /* Lücke und Satzbau: Das Deutsche steht schon da, die Szene läuft gleich. Hören und Satz verstehen: Szene erst nach der Antwort, sonst verrät sie die Lösung. */
  /* Der Tipp auf das Rote spricht den Satz, aber erst nach der Antwort: vorher würde er sie verraten. */
  let fertig = false; const frueh = kind === 'gap' || kind === 'build', darf = () => fertig; if (frueh) schnitt(sc, w, darf); else ladeSchnitt();
  const nxt = el('button', { class: 'btn', type: 'button', text: 'Weiter', disabled: true }), foot = el('div', { class: 'ws-foot' }, nxt); nxt.addEventListener('click', () => { sayStop(); next(R); });
  const done = (ok, text) => {
    fertig = true; if (!frueh) schnitt(sc, w, darf); laut(w);
    if (!c.again) LV[w.id] = ok ? Math.min(3, L + 1) : Math.max(0, L - 1); save(); head(); if (ok && !c.again) R.first++;
    fb.className = 'ws-fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = text;
    if (ok) { R.stars.push(c.again ? 'silver' : 'gold'); R.done++; const neu = zug(R); bahn.replaceWith(neu); bahn = neu; if (!c.again && L === 2) fb.append(el('b', { class: 'ws-sitzt', text: ' Das Wort sitzt!' })); }
    else R.queue.splice(Math.min(2, R.queue.length), 0, { w, again: true });
    R.results.push({ w, ok }); task.append(lexikon(w)); nxt.disabled = false; nxt.focus({ preventScroll: true });
  };
  const JA = () => c.again ? 'Jetzt sitzt es besser.' : pick(['Genau.', 'Richtig.', 'Stimmt.']);
  task.append(prompt);
  if (kind === 'gap' || kind === 'hear') {
    prompt.textContent = (kind === 'hear' ? 'Hört zu. ' : '') + (w.teil.length > 1 ? 'Was fehlt?' : 'Welches Wort fehlt?'); const cap = /^\*/.test(w.la) || /[.!?:] \*/.test(w.la), cf = s => cap ? gross(s) : s, ziel = cf(klein(w.form));
    const sent = el('p', { class: 'ws-sent', lang: 'fr', html: fein(esc(w.la)).replace(/\*(.+?)\*/g, '<span class="slot">&nbsp;</span>') }), opts = el('div', { class: 'chips ws-opts' });
    task.append(sent); if (kind === 'gap') task.append(el('p', { class: 'ws-de', text: w.dt }));
    else { const p = el('button', { class: 'btn small ghost', type: 'button', text: '🔊 Satz anhören' }); p.addEventListener('click', () => say(plain(w.la))); task.append(p); setTimeout(() => { if (p.isConnected && !fertig) say(plain(w.la)); }, 300); }
    shuffle([ziel, ...andere(w, 3).map(cf)]).forEach(o => { const b = el('button', { class: 'chip', type: 'button', lang: 'fr', text: o }); b.addEventListener('click', () => {
      const ok = o === ziel; [...opts.children].forEach(x => { x.disabled = true; if (x.textContent === ziel) x.classList.add('is-ok'); else if (x === b) x.classList.add('is-no'); });
      sent.querySelectorAll('.slot').forEach((slot, i) => { slot.textContent = w.teil[i]; slot.classList.add(ok ? 'is-ok' : 'is-no', 'filled'); }); if (kind === 'hear') task.append(el('p', { class: 'ws-de', text: w.dt }));
      done(ok, ok ? JA() : 'Fast. Gesucht war <i lang="fr">' + esc(w.form) + '</i>, die Karte kommt gleich noch einmal.'); }); opts.append(b); });
    task.append(opts);
  } else if (kind === 'sinn') {
    prompt.textContent = 'Was bedeutet der Satz?'; const opts = el('div', { class: 'chips ws-opts ws-saetze' });
    task.append(el('p', { class: 'ws-sent', lang: 'fr', html: mark(w) }));
    shuffle([w, ...shuffle(IDX.filter(x => x.th === w.th && x.dt !== w.dt)).slice(0, 2)]).forEach(o => { const b = el('button', { class: 'chip', type: 'button', text: o.dt }); b.addEventListener('click', () => {
      const ok = o === w; [...opts.children].forEach(x => { x.disabled = true; if (x.textContent === w.dt) x.classList.add('is-ok'); else if (x === b) x.classList.add('is-no'); }); done(ok, ok ? JA() : 'Noch nicht. Die Karte kommt gleich noch einmal.'); }); opts.append(b); });
    task.append(opts);
  } else {
    prompt.textContent = 'Baut den Satz auf Französisch.';
    const endm = /[.!?]$/.test(raw) ? raw.slice(-1) : '', toks = (endm ? raw.slice(0, -1) : raw).replace(/– /g, '– ').split(' ').map((t, i) => i ? t : klein(t)), extra = toks.length < 4 ? andere(w, toks.length === 1 ? 3 : 2, toks.map(nackt)).filter(x => !x.includes('…')) : [];
    task.append(el('p', { class: 'ws-de big', text: w.dt }));
    const line = el('div', { class: 'ordline', lang: 'fr' }), pool = el('div', { class: 'chips' }), placed = [], chk = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen', disabled: true }); let zu = false;
    const draw = () => { line.replaceChildren(); if (!placed.length) line.append(el('span', { class: 'ord-ph', lang: 'de', text: extra.length ? 'Tippt die Wörter an. Nicht alle werden gebraucht.' : 'Tippt die Wörter der Reihe nach an.' }));
      placed.forEach((b, i) => { const x = el('button', { class: 'chip', type: 'button', text: fein(i ? b.dataset.w : gross(b.dataset.w)) }); x.addEventListener('click', () => { if (zu) return; placed.splice(i, 1); b.hidden = false; draw(); }); line.append(x); }); if (placed.length && endm) line.append(el('span', { class: 'ord-end', text: fein(endm) })); chk.disabled = zu || placed.length < toks.length; };
    let mix = shuffle(toks.concat(extra)); for (let k = 0; k < 6 && mix.length > 1 && mix.slice(0, toks.length).join() === toks.join(); k++) mix = shuffle(mix);
    mix.forEach(t => { const b = el('button', { class: 'chip', type: 'button', text: fein(t) }); b.dataset.w = t; b.addEventListener('click', () => { if (zu) return; placed.push(b); b.hidden = true; draw(); }); pool.append(b); });
    chk.addEventListener('click', () => { zu = true; const got = placed.map(b => b.dataset.w), r = pruefe(w, toks, got), ok = r !== 'nein', bs = strich(w, got.map(nackt).join(' ')), ko = w.alt[0] && toks.find((t, i) => t.endsWith(',') && got[i] !== t); line.classList.add(ok ? 'is-ok' : 'is-no'); [...line.querySelectorAll('button'), ...pool.children].forEach(b => b.disabled = true); chk.hidden = true; pool.hidden = true;
      done(ok, r === 'ja' ? (c.again ? 'Jetzt sitzt der Satz.' : pick(['Genau so.', 'Richtig gebaut.', 'Stimmt.'])) : r === 'frei' ? 'Auch richtig' + (bs ? ', mit ' + (bs.includes(',') ? 'Komma' : 'Bindestrich') + ' geschrieben: <i lang="fr">' + fein(esc(gross(bs) + endm)) + '</i> ' : ko ? ', das Komma nach „<i lang="fr">' + esc(ko.slice(0, -1)) + '</i>“ fällt dann weg. ' : '. ') + 'Hier hieß es: <i lang="fr">' + fein(esc(raw)) + '</i>' : 'So heißt der Satz: <i lang="fr">' + fein(esc(raw)) + '</i> Er kommt gleich noch einmal.'); });
    draw(); task.append(line, pool, chk);
  }
  task.append(fb); let bahn = zug(R);
  const quit = el('button', { class: 'btn small plain', type: 'button', text: '← Übersicht' }); quit.addEventListener('click', () => { sayStop(); home(); oben(); });
  main.append(el('div', { class: 'ws-top' }, el('span', { class: 'eyebrow', style: `color:${th.col}`, text: th.t }), el('span', { class: 'ws-left', text: `Karte ${Math.min(R.done + 1, R.n0)} · noch ${R.queue.length + 1}` })), bahn, el('div', { class: 'work ws-work' }, sc, task), foot, el('div', { class: 'ws-quit' }, quit));
}
/* Zug: je Karte ein Wagen, auf Anhieb richtig = goldener Stern, beim zweiten Mal silberner */
function zug(R, faehrt) {
  const n = R.n0, b = Math.min(36, 300 / n), s = sv('svg', { viewBox: '0 0 420 46', class: 'ws-train', role: 'img', 'aria-label': `${R.stars.length} von ${n} Karten geschafft` }), g = sv('g'); s.append(sv('path', { d: 'M0 42h420', stroke: '#5a6474', 'stroke-width': 2 }), g);
  g.append(sv('path', { d: 'M4 36Q6 22 24 15H40V36Z', fill: '#6ea0ff' }), sv('path', { d: 'M17 23L25 18H30V24Z', fill: '#cfe6f7' }), sv('circle', { cx: 14, cy: 38, r: 4, fill: '#1d2433' }), sv('circle', { cx: 32, cy: 38, r: 4, fill: '#1d2433' }));
  for (let i = 0; i < n; i++) { const x = 44 + i * (b + 4), st = R.stars[i]; g.append(sv('rect', { x, y: 15, width: b, height: 21, rx: 3, fill: '#2a3a6a', stroke: '#3a4c8a' }), sv('circle', { cx: x + 6, cy: 38, r: 3.5, fill: '#1d2433' }), sv('circle', { cx: x + b - 6, cy: 38, r: 3.5, fill: '#1d2433' }));
    if (st) g.append(sv('path', { d: 'M0 -9L2.600 -3.200L9 -2.600L4.200 1.600L5.600 8L0 4.600L-5.600 8L-4.200 1.600L-9 -2.600L-2.600 -3.200Z', transform: `translate(${x + b / 2} 25)`, fill: st === 'gold' ? '#ffc52e' : '#c8d0dc' })); }
  if (faehrt && !REDUCED) { let x = 0; OBJS.push(dt => { x -= dt * 140; if (x < -460) x = 460; g.setAttribute('transform', `translate(${x} 0)`); }); }
  return s;
}
function finish(R) {
  OBJS = []; main.replaceChildren(); head(); oben(); const words = [...new Map(R.results.map(r => [r.w.id, r.w])).values()];
  const msg = R.first >= R.n0 - 1 ? 'Stark! Fast alles auf Anhieb.' : R.first >= R.n0 / 2 ? 'Gute Runde. Mit jeder Runde sitzen mehr Wörter.' : 'Ihr bleibt dran, das zahlt sich aus. Die nächste Runde wird leichter.';
  const again = el('button', { class: 'btn', type: 'button', text: 'Noch eine Runde' }), back = el('button', { class: 'btn ghost', type: 'button', text: 'Zur Übersicht' }); again.addEventListener('click', () => round(R.thk)); back.addEventListener('click', () => { home(); oben(); });
  main.append(el('div', { class: 'ws-end' }, el('div', { class: 'scene ws-scene' }, zug(R, true)), el('div', { class: 'task' }, el('p', { class: 'ws-big', html: `<b>${R.first}</b> von ${R.n0} auf Anhieb` }), el('p', { text: msg }),
    el('div', { class: 'ws-btns' }, again, back), el('ul', { class: 'ws-res' }, ...words.map(w => el('li', {}, el('span', { lang: 'fr', html: mark(w) }), dots(w)))))));
}