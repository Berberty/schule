'use strict';/*teil*/
function showPause(si) {
  teardown(); S.view = 'pause'; S.viewWas = 'step'; S.st = si + 1; S.sp = 0; save(); renderTop();
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0); cur = { timers: [], objs: [] };
  const st = COURSE[si], nx = COURSE[si + 1], sc = stScore(si), t = total();
  const weiter = el('button', { class: 'btn', type: 'button', id: 'pweiter', text: `Weiter mit Station ${si + 2}` });
  const genug = el('button', { class: 'btn plain', type: 'button', id: 'pgenug', text: 'Für heute genug' });
  weiter.addEventListener('click', () => gotoStation(si + 1)); genug.addEventListener('click', () => showStart());
  main.append(el('section', { class: 'card ks-pause' },
    el('div', { class: 'eyebrow', text: 'Mathematik 5 · Pause' }),
    el('h1', { text: `Station ${si + 1} von ${COURSE.length} ist geschafft` }),
    el('p', { class: 'ks-pp', text: st.title + (sc.m ? `: ${sc.p} von ${sc.m} Punkten` : '') + (sc.sk ? ` · ${sc.sk} übersprungen` : '') + `. Insgesamt bisher ${t.p} Punkt${t.p === 1 ? '' : 'e'}.` }),
    nx.block !== st.block ? el('p', { class: 'ks-pp', text: `Damit ist das Kapitel „${String(BLOCKS[st.block]).replace(/\u00ad/g, '')}“ abgeschlossen.` }) : null,
    el('p', { class: 'note', text: `Als Nächstes: Station ${si + 2}, ${nx.title}, mit ${nx.steps.length} Aufgaben. Der Stand gilt, solange diese Seite offen ist. Später lässt sich jede Station auf der Übersicht einzeln wählen.` }),
    el('div', { class: 'nav' }, genug, weiter)));
  fit();
}
function showStep(si, pi) {
  teardown();
  const st = COURSE[si], step = st.steps[pi];
  const W = S.wdh && S.wdh.q[S.wdh.k] && S.wdh.q[S.wdh.k][0] === si && S.wdh.q[S.wdh.k][1] === pi ? S.wdh : null;
  if (!W && S.wdh) S.wdh = null;
  const alt = S.res[step.id], redo = !!W && !!alt && !W.d[step.id];
  S.view = 'step'; S.viewWas = 'step'; S.st = si; S.sp = pi; if (si > S.open) S.open = si; save();
  cur = { timers: [], objs: [] };
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0);
  const sceneEl = el('div', { class: 'scene' }), ui = el('div', { class: 'ui' });
  const fb = el('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }, el('span', { class: 'fb-i' }), el('div', { class: 'fb-b' })); fb.hidden = true;
  const hintHost = el('div', { class: 'ui' });
  const next = el('button', { class: 'btn', type: 'button', id: 'next', text: W ? (W.k + 1 < W.q.length ? 'Weiter' : 'Fertig') : pi + 1 < st.steps.length ? 'Weiter' : si + 1 < COURSE.length ? 'Nächste Station' : 'Zur Auswertung' });
  const back = el('button', { class: 'btn plain small', type: 'button', text: 'Zurück' });
  const solveBtn = el('button', { class: 'btn plain small solve', type: 'button', text: 'Lösung zeigen' }); solveBtn.hidden = true;
  const skipBtn = el('button', { class: 'btn plain small skip', type: 'button', text: step.ein ? 'Kann ich schon' : 'Überspringen' });
  const locked = !!S.res[step.id] && !redo;
  next.disabled = !(locked || S.free || W);
  skipBtn.hidden = locked || !!S.free || !!W;
  const setFb = (kind, html) => { fb.hidden = false; fb.className = 'fb ' + kind; fb.firstChild.textContent = kind === 'ok' ? '✓' : kind === 'no' ? '✗' : kind === 'warn' ? '!' : 'i'; fb.lastChild.innerHTML = html; refit(); };
  let capEl = null, hintBtn = null;
  const ctx = {
    step, max: step.pts, sceneEl, ui, locked, over: false, penalty: 0, scene: null,
    add(o) { cur.objs.push(o); TICK.add(o); return o; },
    later(fn, ms) { const mine = cur, id = setTimeout(() => { if (cur === mine) fn(); }, ms); cur.timers.push(id); return id; },
    cap(html) { if (!capEl) capEl = el('div', { class: 'sc-cap' }); sceneEl.append(capEl); capEl.innerHTML = html; refit(); },
    note(kind, html) { if (!ctx.over) setFb(kind, html); },
    /* nach einem eigenen Versuch lässt sich die Lösung einblenden */
    onSolve(fn) { ctx.solveFn = fn; },
    tried() { if (ctx.over || !ctx.solveFn || locked) return; solveBtn.hidden = false; skipBtn.hidden = true; refit(); },
    clearNote() { if (!ctx.over) fb.hidden = true; },
    hint(html) {
      const box = el('div', { class: 'fb warn' }, el('span', { class: 'fb-i', text: 'i' }), el('div', { html })); box.hidden = true;
      hintBtn = el('button', { class: 'btn plain small', type: 'button', text: locked || !step.pts ? 'Hinweis anzeigen' : 'Hinweis anzeigen (kostet 1 Punkt)', style: 'align-self:flex-start' });
      hintBtn.addEventListener('click', () => { if (!locked) ctx.penalty = 1; box.hidden = false; hintBtn.remove(); hintBtn = null; refit(); });
      hintHost.append(hintBtn, box);
    },
    finish(p, html, kind = 'ok', lead = '') {
      if (ctx.over) return;
      p = clamp(Math.round(p - ctx.penalty), 0, ctx.max);
      let rec = S.res[step.id];
      if (redo) { rec = S.res[step.id] = { p: Math.max(p, alt.p), m: step.pts, w: 1 }; W.d[step.id] = 1; if (p === step.pts) W.ok++; save(); }
      else if (!rec) { rec = S.res[step.id] = { p, m: step.pts }; save(); }
      /* richtig, aber erst im zweiten Anlauf und ohne Punkte: neutral statt grün */
      const k = kind === 'part' ? (p > 0 ? 'ok' : 'no') : (kind === 'ok' && p === 0 && step.pts > 0 && !locked) ? 'info' : kind;
      const label = !step.pts ? 'Ohne Wertung' : locked ? (rec.skip ? (step.ein ? 'Einstieg ausgelassen' : 'Übersprungen: 0 Punkte') : `Bereits gewertet: ${rec.p} von ${rec.m} Punkten`) : `${p} von ${step.pts} Punkten` + (ctx.penalty ? ', 1 Punkt für den Hinweis abgezogen' : '') + (redo && alt.p > p ? ` · es bleibt bei ${alt.p} von ${step.pts}` : '');
      setFb(k, `<span class="fb-p">${label}</span>${lead}${html}`);
      ctx.over = true; next.disabled = false; if (hintBtn) hintBtn.remove(); solveBtn.hidden = true; skipBtn.hidden = true;
      if (!locked && p > 0) {
        const ro = $('#readout'); ro.classList.remove('bump'); void ro.offsetWidth; ro.classList.add('bump');
        if (p === step.pts) ctx.later(() => burst(fb.firstChild), 120);
      }
      if (step.done && !ctx.doneRan) { ctx.doneRan = true; step.done(ctx); }
      renderTop();
    }
  };
  const task = el('div', { class: 'task' },
    el('div', { class: 'task-meta' }, el('span', {}, W ? `Noch einmal · Aufgabe ${W.k + 1} von ${W.q.length}` : `Aufgabe ${pi + 1} von ${st.steps.length}`, el('span', { id: 'fol-rest' })), el('span', { text: step.ein && locked && S.res[step.id].skip ? 'Einstieg · ausgelassen' : (step.ein ? 'Einstieg · ' : '') + (!step.pts ? 'ohne Wertung' : locked ? (S.res[step.id].skip ? 'übersprungen · 0 Punkte' : `gewertet: ${S.res[step.id].p} von ${step.pts}`) : `${step.pts} Punkt${step.pts > 1 ? 'e' : ''}`) })),
    step.info ? el('div', { class: 'info' }, el('b', { text: step.infoT || 'Neu' }), el('div', { html: step.info })) : null,
    el('p', { class: 'q', html: T(step.q) }), step.how ? el('p', { class: 'how', html: T(step.how) }) : null, ui, hintHost, fb, el('div', { class: 'nav' }, back, solveBtn, skipBtn, next));
  main.append(
    el('section', { class: 'st-head' },
      el('span', { class: 'st-no', text: String(si + 1).padStart(2, '0') }),
      el('div', { class: 'st-tt' },
        el('div', { class: 'eyebrow', html: `<b class="st-kl">Mathematik 5</b> · Station ${si + 1} von ${COURSE.length} · ${BLOCKS[st.block]} · ${st.sub}` + ((S.runs[si] || 1) > 1 ? ` · ${S.runs[si]}. Durchgang` : '') + ` · ${etPl(st.steps.length)}<span id=\"etap-rest\"></span>` }),
        el('h1', { text: st.title }),
        el('div', { class: 'st-rest', id: 'st-rest', text: restTxt(si) }))),
    el('div', { class: 'work' + (step.scene ? '' : ' no-scene') }, step.scene ? sceneEl : null, task));
  solveBtn.addEventListener('click', () => { if (!ctx.over && ctx.solveFn) ctx.solveFn(); });
  let skipArmed = false;
  skipBtn.addEventListener('click', () => {
    if (ctx.over || S.res[step.id]) return;
    if (step.pts && !step.ein && !skipArmed) { skipArmed = true; skipBtn.textContent = 'Sicher? 0 Punkte'; refit(); return; }
    /* Einstiegsfolien (ein: 1, je 1 Punkt) sind freiwillig: Ausgelassene zählen nicht mit, weiter zur nächsten Kapitelaufgabe */
    if (step.ein) { let k = pi; while (k < st.steps.length && st.steps[k].ein) { const id = st.steps[k].id; if (!S.res[id]) S.res[id] = { p: 0, m: 0, skip: true }; k++; } save(); renderTop(); if (k < st.steps.length) return showStep(si, k); }
    else { S.res[step.id] = { p: 0, m: step.pts, skip: true }; save(); renderTop(); }
    next.disabled = false; next.click();
  });
  back.addEventListener('click', () => { if (W) { if (W.k > 0) { W.k--; save(); return showStep(W.q[W.k][0], W.q[W.k][1]); } return nochEnde(); } if (pi > 0) showStep(si, pi - 1); else if (si > 0) showStep(si - 1, COURSE[si - 1].steps.length - 1); else { S.viewWas = 'step'; showStart(); } });
  next.addEventListener('click', () => {
    if (W) { if (W.k + 1 < W.q.length) { W.k++; save(); return showStep(W.q[W.k][0], W.q[W.k][1]); } return nochEnde(); }
    if (pi + 1 < st.steps.length) return showStep(si, pi + 1);
    const sc = stScore(si);
    if (sc.all && (S.free || si + 1 === COURSE.length || (true && COURSE[si + 1].block !== st.block))) toast(`Station ${si + 1} abgeschlossen` + (sc.m ? `: ${sc.p} von ${sc.m} Punkten` : ''));
    if (!S.free && (si + 1 === COURSE.length || COURSE[si + 1].block !== st.block)) { S.kapEnde = st.block; if (si + 1 < COURSE.length) { S.st = si + 1; S.sp = 0; } save(); return showStart(); }
    if (!S.free && si + 1 < COURSE.length) return showPause(si);
    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();
  });
  if (step.scene) ctx.scene = step.scene(ctx);
  step.ui(ctx);
  if (locked && step.done && !ctx.doneRan) { ctx.doneRan = true; step.done(ctx); }
  renderTop();
  fit();
}