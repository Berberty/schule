'use strict';/*teil*/
function show(R, c) {
  OBJS = []; main.innerHTML = ''; head();
  const w = c.w, L = lv(w), th = WS_THEMES.find(t => t.k === w.th);
  const kind = L === 0 ? 'gap' : L === 1 ? 'build' : L === 2 ? (SPEAK && TON_AN ? 'hear' : 'gapx') : 'gapx';
  const left = R.queue.length + 1;
  const top = el('div', { class: 'ws-top' }, el('span', { class: 'eyebrow', style: `color:${th.col}`, text: th.en }), el('span', { class: 'ws-left', text: `Karte ${R.done + 1} · noch ${left}` }));
  const train = drawTrain(R);
  const frueh = kind === 'gap' || kind === 'build', such = SUCHE && kind === 'gap' && !c.again;
  const sc = el('div', { class: 'scene ws-scene' + (kind === 'build' ? ' ws-bauen' : '') }), altbild = () => { sc.querySelectorAll('.sb-leer').forEach(e => e.remove()); (SCENES[th.sc || th.k] || SCENES.free)(mkctx(sc)); }; if (SUCHE && frueh && WS_SCHNITT) sc.append(el('div', { class: 'schnitt sb-leer' })); else altbild();
  if (w.br) sc.append(el('div', { class: 'ws-br', text: w.br }));
  /* Lücke mit deutschem Satz und Satzbau: Szene gleich; Hören und „ohne Hilfe“: erst nach der Antwort, sonst verrät sie die Lösung */
  /* Der Tipp auf das Rote spricht den Satz – vor der Antwort nicht, weil er das fehlende Wort verraten würde */
  let fertig = false; const ton = { onTipp: () => { if (fertig) laut(plain(w.en)); } };
  if (!frueh) ladeSchnitt(); else if (!such) ladeSchnitt().then(da => { if (!sc.isConnected || sc.querySelector('.schnitt:not(.sb-leer)')) return; if (!(da && schnitt(sc, w, ton)) && SUCHE) altbild(); });
  const task = el('div', { class: 'task ws-task' });
  const foot = el('div', { class: 'ws-foot' }); const nxt = el('button', { class: 'btn', type: 'button', text: 'Weiter', disabled: true }); foot.append(nxt);
  const fb = el('div', { class: 'ws-fb', role: 'status' });
  const done = ok => {
    fertig = true; if (!frueh) schnitt(sc, w, ton);
    const before = L; if (c.again) { /* zweite Chance: Stufe bleibt */ } else if (ok) LV[w.word] = Math.min(3, L + 1); else LV[w.word] = Math.max(0, L - 1);
    save(); head();
    if (ok && !c.again) R.first++;
    if (ok) { R.stars.push(c.again ? 'silver' : 'gold'); R.done++; burst(sc, c.again ? '#c8d0dc' : '#ffc52e'); if (!c.again && lv(w) === 3 && before < 3) fb.append(el('b', { class: 'ws-sitzt', text: ' Das Wort sitzt!' })); }
    else { R.queue.splice(Math.min(2, R.queue.length), 0, { w, again: true }); }
    R.results.push({ w, ok, again: !!c.again });
    nxt.disabled = false; nxt.focus({ preventScroll: true });
  };
  nxt.addEventListener('click', () => next(R));
  const prompt = el('p', { class: 'ws-q' });
  task.append(prompt);
  if (kind === 'gap' || kind === 'hear' || kind === 'gapx') {
    prompt.textContent = kind === 'gap' ? 'Welches Wort fehlt?' : kind === 'hear' ? 'Hört zu. Welches Wort fehlt?' : 'Welches Wort fehlt? Diesmal ohne Hilfe.';
    const capFirst = anfang(w), cf = s => disp(s, capFirst);
    const sent = el('p', { class: 'ws-sent', lang: 'en', html: w.en.replace(/\*(.+?)\*([.,!?;:’”]*)/, '<span style="white-space:nowrap"><span class="slot">&nbsp;</span>$2</span>') });
    task.append(sent);
    if (kind === 'gap') task.append(el('p', { class: 'ws-de', text: w.de }));
    if (kind === 'hear') { const p = el('button', { class: 'btn small ghost', type: 'button', text: '🔊 Satz anhören' }); p.addEventListener('click', () => say(plain(w.en))); task.append(p); setTimeout(() => say(plain(w.en)), 300); }
    const passt = [...(NICHT[w.word] || []), ...(kind === 'gapx' && PASST[w.word] || [])], others = shuffle(IDX.filter(x => x.word !== w.word && (x.th === w.th ? !passt.includes(x.word) : passt.includes('+' + x.word)))).slice(0, 3);
    const opts = el('div', { class: 'chips ws-opts' });
    shuffle([w, ...others]).forEach(o => { const b = el('button', { class: 'chip', type: 'button', lang: 'en', text: cf(o.word) }); b.addEventListener('click', () => {
      const ok = o === w; [...opts.children].forEach(x => { x.disabled = true; if (x.textContent === cf(w.word)) x.classList.add('is-ok'); else if (x === b) x.classList.add('is-no'); });
      const slot = sent.querySelector('.slot'); slot.textContent = cf(w.word); slot.classList.add(ok ? 'is-ok' : 'is-no', 'filled');
      if (kind !== 'gap') task.append(el('p', { class: 'ws-de', text: w.de }));
      fb.innerHTML = ok ? (c.again ? 'Jetzt sitzt es besser.' : pick(['Genau.', 'Richtig.', 'Stimmt.'])) : 'Fast. Gesucht war <i lang="en">' + cf(w.word) + '</i>, die Karte kommt gleich noch einmal.';
      fb.className = 'ws-fb ' + (ok ? 'ok' : 'no'); laut(plain(w.en)); done(ok); }); opts.append(b); });
    task.append(opts);
  } else {
    prompt.textContent = 'Baut den Satz auf Englisch.';
    task.append(el('p', { class: 'ws-de big', text: w.de }));
    const raw = plain(w.en), endm = /[.!?]$/.test(raw) ? raw.slice(-1) : '', body = endm ? raw.slice(0, -1) : raw;
    const KEEP = ['Daedalus', 'Icarus', 'Zeus', 'Ariadne', 'Theseus', 'Saturday', 'Baby', 'Pandora', 'King', 'Arthur', 'Robin', 'Achilles', 'Troy', 'Narcissus', 'Caesar', 'Socrates', 'Mark', 'Midas', 'Brutus', 'Rome', 'Ulysses', 'Odysseus', 'Homer', 'Hamlet', 'Macbeth', 'Romeo', 'Juliet', 'Queen', 'British', 'South', 'Gandhi', 'London', 'Ghana', 'Grandpa', 'English', 'Wales', 'Britain', 'Africa', 'Nigeria', 'Dolly', 'LED', 'Mia', 'I', 'I’m', 'I’ve', 'I’ll', 'Tom', 'Emma', 'Lisa', 'Ben', 'Grandma', 'Monday', 'Ottawa', 'Oxford', 'Uluru', 'Shakespeare', 'Canada', 'Wales', 'Scotland', 'Martin', 'Malaria', 'Dad', 'Mum', 'Merry', 'Christmas', 'Easter', 'December'];
    const toks = body.split(' ').map((t, i) => i === 0 && !KEEP.includes(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
    const norm = s => s.toLowerCase().replace(/[’']/g, "'").replace(/[.!?]$/, '').replace(/\s+/g, ' ').trim();
    const ok1 = [raw, ...w.alt].map(norm);
    const line = el('div', { class: 'ordline', lang: 'en' }), pool = el('div', { class: 'chips' }), placed = [];
    const chk = el('button', { class: 'btn small ghost', type: 'button', text: 'Prüfen', disabled: true });
    const draw = () => { line.innerHTML = ''; if (!placed.length) line.append(el('span', { class: 'ord-ph', text: 'Tippt die Wörter der Reihe nach an.' })); placed.forEach((b, i) => { const t = i === 0 ? b.dataset.w.charAt(0).toUpperCase() + b.dataset.w.slice(1) : b.dataset.w; const x = el('button', { class: 'chip', type: 'button', text: t }); x.addEventListener('click', () => { if (chk.dataset.over) return; placed.splice(i, 1); b.hidden = false; draw(); }); line.append(x); }); if (placed.length) line.append(el('span', { class: 'ord-end', text: endm })); chk.disabled = !!chk.dataset.over || placed.length < toks.length; };
    let mix = shuffle(toks); for (let k = 0; k < 5 && norm(mix.join(' ')) === norm(body); k++) mix = shuffle(toks);
    mix.forEach(t => { const b = el('button', { class: 'chip', type: 'button', text: t }); b.dataset.w = t; b.addEventListener('click', () => { if (chk.dataset.over) return; placed.push(b); b.hidden = true; draw(); }); pool.append(b); });
    chk.addEventListener('click', () => {
      chk.dataset.over = 1; const got = norm(placed.map(b => b.dataset.w).join(' ')), ok = ok1.includes(got);
      line.classList.add(ok ? 'is-ok' : 'is-no'); [...line.querySelectorAll('button')].forEach(b => b.disabled = true); [...pool.children].forEach(b => b.disabled = true); chk.disabled = true;
      fb.innerHTML = ok ? (c.again ? 'Jetzt sitzt der Satz.' : pick(['Genau so.', 'Perfekt gebaut.', 'Richtig.'])) : 'So heißt der Satz: <i lang="en">' + raw + '</i> Er kommt gleich noch einmal.';
      fb.className = 'ws-fb ' + (ok ? 'ok' : 'no'); laut(raw); done(ok);
    });
    draw(); task.append(line, pool, chk);
  }
  task.append(fb);
  if (such) { /* erst suchen, dann die Lücke */
    const rest = [...task.children, foot], kopf = el('p', { class: 'ws-q', text: 'Sucht im Bild und tippt es an.' }); rest.forEach(e => e.classList.add('ws-zu')); task.prepend(kopf); let f = null;
    const weiter = () => { kopf.remove(); if (f) f.remove(); sayStop(); rest.forEach(e => e.classList.remove('ws-zu')); };
    ladeSchnitt().then(da => { if (!sc.isConnected) return; const p = da && schnitt(sc, w, Object.assign({ such: 1, onFund: weiter }, ton)); if (!p) { altbild(); weiter(); return; } f = suchFrage(p); kopf.after(f); if (hasTon(p.frage)) laut(p.frage); });
  }
  const quit = el('button', { class: 'btn small plain', type: 'button', text: '← Übersicht' }); quit.addEventListener('click', home);
  main.append(top, train, el('div', { class: 'work ws-work' }, sc, task), foot, el('div', { class: 'ws-quit' }, quit));
}