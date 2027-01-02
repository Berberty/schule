'use strict';/*teil*/
function showStep(si, pi) {
  exAttach();
  teardown();
  const st = COURSE[si], step = st.steps[pi];
  if (TEACHER) { delete S.res[step.id]; window.__lastO = null; }
  /* „Noch einmal“ (wie Mathematik): S.wdh = { q: [[Station, Folie]…], k, von, d: {erledigt}, ok, st, sp } */
  const W = S.wdh && S.wdh.q[S.wdh.k] && S.wdh.q[S.wdh.k][0] === si && S.wdh.q[S.wdh.k][1] === pi ? S.wdh : null;
  if (!W && S.wdh) S.wdh = null;
  const alt = S.res[step.id], redo = !!W && !!alt && !W.d[step.id];
  S.view = 'step'; S.viewWas = 'step'; S.st = si; S.sp = pi; if (si > S.open) S.open = si; save();
  MODE = 'solo';
  cur = { timers: [], objs: [] };
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0);
  const sceneEl = el('div', { class: 'scene' }), ui = el('div', { class: 'ui' });
  const fb = el('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }, el('span', { class: 'fb-i' }), el('div', { class: 'fb-b' })); fb.hidden = true;
  const hintHost = el('div', { class: 'ui' });
  const next = el('button', { class: 'btn', type: 'button', id: 'next', text: W ? (W.k + 1 < W.q.length ? 'Weiter' : 'Fertig') : pi + 1 < st.steps.length ? 'Weiter' : si + 1 < COURSE.length ? 'Nächste Station' : 'Zur Auswertung' });
  const back = el('button', { class: 'btn plain small', type: 'button', text: 'Zurück' });
  const solveB = TEACHER ? el('button', { class: 'btn small ghost', type: 'button', text: 'Lösung zeigen' }) : null;
  const locked = !!S.res[step.id] && !redo;
  const nextLabel = next.textContent; next.disabled = !(locked || S.free || W);
  const skipBtn = el('button', { class: 'btn plain small skip', type: 'button', text: step.werk ? 'Später' : step.ein ? 'Kann ich schon' : 'Überspringen' }); skipBtn.hidden = locked || !!S.free || TEACHER || !step.pts || !!W; let skipArmed = false;
  const setFb = (kind, html) => { fb.hidden = false; fb.className = 'fb ' + kind; fb.firstChild.textContent = kind === 'ok' ? '✓' : kind === 'no' ? '✗' : kind === 'warn' ? '!' : 'i'; fb.lastChild.innerHTML = html; };
  let capEl = null, hintBtn = null;
  const ctx = {
    step, max: step.pts, sceneEl, ui, locked, over: false, penalty: 0, scene: null,
    add(o) { cur.objs.push(o); TICK.add(o); return o; },
    drop(o) { TICK.delete(o); const i = cur.objs.indexOf(o); if (i >= 0) cur.objs.splice(i, 1); if (o.destroy) o.destroy(); },
    later(fn, ms) { const mine = cur, id = setTimeout(() => { if (cur === mine) fn(); }, ms); cur.timers.push(id); return id; },
    cap(html) { if (!capEl) capEl = el('div', { class: 'sc-cap' }); sceneEl.append(capEl); capEl.innerHTML = html; },
    note(kind, html) { if (!ctx.over) setFb(kind, html); },
    clearNote() { if (!ctx.over) fb.hidden = true; },
    hint(html) {
      const box = el('div', { class: 'fb warn' }, el('span', { class: 'fb-i', text: 'i' }), el('div', { html })); box.hidden = true;
      hintBtn = el('button', { class: 'btn plain small', type: 'button', text: 'Hinweis anzeigen', style: 'align-self:flex-start' });
      hintBtn.addEventListener('click', () => { box.hidden = false; hintBtn.remove(); hintBtn = null; });
      hintHost.append(hintBtn, box);
    },
    finish(p, html, kind = 'ok', lead = '') {
      if (ctx.over) return;
      p = clamp(Math.round(p - ctx.penalty), 0, ctx.max);
      let rec = S.res[step.id];
      if (!rec) { rec = S.res[step.id] = { p, m: step.pts }; save(); }
      if (redo) { rec = S.res[step.id] = { p: Math.max(p, alt.p), m: step.pts, w: 1 }; W.d[step.id] = 1; if (p === step.pts) W.ok++; save(); }   /* es zählt das bessere Ergebnis */
      const k = kind === 'part' ? (p > 0 ? 'ok' : 'no') : kind;
      const label = !step.pts ? 'Ohne Wertung' : locked ? (rec.skip ? (step.ein ? 'Einstieg ausgelassen' : 'Übersprungen: 0 Punkte') : `Bereits gewertet: ${rec.p} von ${rec.m} Punkt${rec.m > 1 ? 'en' : ''}`) : `${p} von ${step.pts} Punkt${step.pts > 1 ? 'en' : ''}` + (redo && alt.p > p ? ` · es bleibt bei ${alt.p} von ${step.pts}` : '');
      setFb(k, `<span class="fb-p">${label}</span>${lead}${html}`);
      ctx.over = true; next.disabled = false; next.textContent = nextLabel; skipBtn.hidden = true; if (hintBtn) hintBtn.remove(); if (solveB) { solveB.disabled = true; solveB.textContent = 'Gelöst'; }
      renderTop();
    }
  };
  const task = el('div', { class: 'task' },
    el('div', { class: 'task-meta' }, el('span', {}, W ? `Noch einmal · Aufgabe ${W.k + 1}\u00a0von\u00a0${W.q.length}` : `${step.ref || 'Aufgabe'} · ${pi + 1}\u00a0von\u00a0${st.steps.length}`, el('span', { id: 'fol-rest' })), el('span', { text: step.ein && locked && S.res[step.id].skip ? (step.werk ? 'Freiwillig · später' : 'Einstieg · ausgelassen') : (step.werk ? 'Freiwillig · ' : step.ein ? 'Einstieg · ' : '') + (!step.pts ? 'ohne Wertung' : locked ? (S.res[step.id].skip ? 'übersprungen · 0 Punkte' : `gewertet: ${S.res[step.id].p} von ${step.pts}`) : `${step.pts} Punkt${step.pts > 1 ? 'e' : ''}`) })),
    el('p', { class: 'q', html: T(step.q) }), step.how ? el('p', { class: 'how', html: T(step.how) }) : null, ui, hintHost, fb, el('div', { class: 'nav' }, back, solveB, skipBtn, next));
  /* Weg zurück, in jeder Station sichtbar: zur Klassenseite und zur Übersicht der Stationen */
  const kl = typeof CH !== 'undefined' && CH.home ? CH : { home: 'index.html', back: '← Alle Lernseiten' }, zuSt = el('button', { class: 'eyebrow', type: 'button', text: 'Stationen' });
  zuSt.addEventListener('click', showStart);
  main.append(
    el('nav', { class: 'crumbs', 'aria-label': 'Zurück' }, el('a', { class: 'eyebrow backlink', href: kl.home, text: String(kl.back || '← Alle Lernseiten').split(' · ')[0] }), zuSt),
    el('section', { class: 'st-head' },
      el('span', { class: 'st-no', text: String(si + 1).padStart(2, '0') }),
      el('div', { class: 'st-tt' },
        el('div', { class: 'eyebrow' }, `${st.sub} · etwa ${st.min} Minuten` + ((S.runs[si] || 1) > 1 ? ` · ${S.runs[si]}. Durchgang` : '') + ` · ${etPl(st.steps.length)}`, el('span', { id: 'etap-rest' })),
        el('h1', { text: st.title }))),
    el('div', { class: 'work' + (step.scene ? '' : ' no-scene') }, step.scene ? sceneEl : null, task));
  main.style.setProperty('--acc', st.acc || 'var(--el)'); main.style.setProperty('--acc2', st.acc2 || 'var(--el-soft)');
  skipBtn.addEventListener('click', () => {
    if (ctx.over || S.res[step.id]) return;
    if (step.pts && !step.ein && !skipArmed) { skipArmed = true; skipBtn.textContent = 'Sicher? 0 Punkte'; fit(); return; }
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
    if (sc.all) toast(`Station ${si + 1} abgeschlossen` + (sc.m ? `: ${sc.p} von ${sc.m} Punkten` : '') + etNoch());
    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();
  });
  if (step.scene) { ctx.scene = step.scene(ctx); amBild(sceneEl); if (!locked) lockeBild(sceneEl); }
  step.ui(ctx);
  if (solveB) solveB.addEventListener('click', () => { solveB.disabled = true; solveB.textContent = 'Wird gelöst …'; teacherSolve(ctx).catch(e => console.error(e)); });
  renderTop();
  fit();
}