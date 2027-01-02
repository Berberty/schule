'use strict';/*teil*/

/* ===== Stromkreis-Engine: Knotenpotenzialverfahren + Elektronen-Animation ===== */
function gauss(A, b) {
  const n = b.length;
  for (let c = 0; c < n; c++) {
    let p = c, m = Math.abs(A[c][c]);
    for (let r = c + 1; r < n; r++) { const v = Math.abs(A[r][c]); if (v > m) { m = v; p = r; } }
    if (m < 1e-300) continue;
    if (p !== c) { const t = A[p]; A[p] = A[c]; A[c] = t; const tb = b[p]; b[p] = b[c]; b[c] = tb; }
    const Ac = A[c], piv = Ac[c];
    for (let r = c + 1; r < n; r++) {
      const Ar = A[r], f = Ar[c] / piv;
      if (f === 0) continue;
      for (let k = c; k < n; k++) Ar[k] -= f * Ac[k];
      b[r] -= f * b[c];
    }
  }
  const x = new Float64Array(n);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r]; const Ar = A[r];
    for (let k = r + 1; k < n; k++) s -= Ar[k] * x[k];
    x[r] = Ar[r] !== 0 ? s / Ar[r] : 0;
  }
  return x;
}
/* Reine Rechnung (auch ohne Grafik prüfbar): Zweige {a,b,g,emf} -> Potenziale und Ströme */
function solveNet(ids, branches, ground) {
  const n = ids.length, ix = new Map(ids.map((k, i) => [k, i])), G = [], b = new Float64Array(n);
  for (let i = 0; i < n; i++) { G.push(new Float64Array(n)); G[i][i] = 1e-9; }
  for (const br of branches) {
    const g = br.g; if (!(g > 0)) continue;
    const i = ix.get(br.a), j = ix.get(br.b);
    G[i][i] += g; G[j][j] += g; G[i][j] -= g; G[j][i] -= g;
    if (br.emf) { b[i] += br.emf * g; b[j] -= br.emf * g; }
  }
  const gi = ix.get(ground);
  if (gi != null) { G[gi].fill(0); G[gi][gi] = 1; b[gi] = 0; }
  const x = gauss(G, b), V = new Map(ids.map((k, i) => [k, x[i]]));
  const I = branches.map(br => br.g > 0 ? br.g * (V.get(br.a) - V.get(br.b) - (br.emf || 0)) : 0);
  return { V, I };
}
const acAmp = I => 4 * Math.log10(1 + Math.abs(I) / 0.02);

const PARTS = {};

class Lab {
  constructor(host, cfg) {
    const c = this.cfg = Object.assign({ w: 420, h: 270, k: 130, vmax: 230, shortI: 3, ac: false, acF: 0.85, sp: 20 }, cfg);
    this.uid = 'lab' + (++Lab.count);
    this.svg = sv('svg', { viewBox: `0 0 ${c.w} ${c.h}`, class: 'lab' + (c.opaque ? ' opaque' : ''), role: 'group', 'aria-label': c.label || 'Stromkreis auf der Werkbank' });
    host.append(this.svg);
    this.defs = sv('defs',
      sv('radialGradient', { id: this.uid + 'glow' },
        sv('stop', { offset: '0', 'stop-color': '#fff7cf', 'stop-opacity': '1' }),
        sv('stop', { offset: '.32', 'stop-color': '#ffd45c', 'stop-opacity': '.6' }),
        sv('stop', { offset: '1', 'stop-color': '#ffb52e', 'stop-opacity': '0' })),
      sv('pattern', { id: this.uid + 'dots', width: 20, height: 20, patternUnits: 'userSpaceOnUse' }, sv('circle', { cx: 10, cy: 10, r: 1, fill: '#22305a' })));
    this.svg.append(this.defs);
    const L = n => { const g = sv('g', { class: n }); this.svg.append(g); return g; };
    this.gBg = L('gBg'); this.gWire = L('gWire'); this.gBody = L('gBody'); this.gSock = L('gSock'); this.gE = L('gE');
    this.gTop = L('gTop'); this.gWHit = L('gWHit'); this.gHit = L('gHit'); this.gFx = L('gFx');
    this.gGeom = sv('g', { visibility: 'hidden' }); this.svg.append(this.gGeom);
    this.gBg.append(sv('rect', { width: c.w, height: c.h, fill: `url(#${this.uid}dots)`, class: 'dots' }));
    this.sock = new Map(); this.parts = new Map(); this.branches = []; this.wires = []; this.gates = []; this.timers = [];
    this.V = new Map(); this.t = 0; this.short = false; this.Isrc = 0; this.ground = null; this.editable = false; this.dead = false;
    for (const p of c.parts || []) this.add(p);
    for (const w of c.wires || []) this.addWire(w[0], w[1], Object.assign({ fixed: true }, w[2]));
    if (c.decor) c.decor(this);
    this._wiring();
    this.setEditable(!!c.editable);
    this.solve();
    this.tick(0);
  }
  later(fn, ms) { const id = setTimeout(() => { if (!this.dead) fn(); }, ms); this.timers.push(id); return id; }
  add(p) { const part = PARTS[p.type](this, p); part.id = p.id; part.type = p.type; this.parts.set(p.id, part); return part; }
  part(id) { return this.parts.get(id); }
  text(x, y, str, cls, anchor) { const t = sv('text', { x, y, class: cls || 'lbl', 'text-anchor': anchor || 'middle', text: str }); this.gTop.append(t); return t; }
  addSock(id, x, y, o = {}) {
    const s = { id, x, y, kind: o.kind || 'n', hidden: !!o.hidden, name: o.name || '' };
    if (!s.hidden) {
      s.ring = sv('circle', { cx: x, cy: y, r: o.dot ? 5 : 7.5, class: 'sock-r ' + s.kind + (o.dot ? ' dot' : '') });
      if (o.color) s.ring.style.stroke = o.color;
      this.gSock.append(s.ring);
      if (!o.dot) {
        s.hit = sv('circle', { cx: x, cy: y, r: o.hitR || 21, class: 'hit', 'data-s': id, role: 'button', 'aria-label': 'Buchse ' + (o.name || id) });
        this.gHit.append(s.hit);
      }
    }
    this.sock.set(id, s);
    return s;
  }
  stub(d, cls) { const g = sv('g', { class: 'stub' + (cls ? ' ' + cls : '') }, sv('path', { d, class: 'w-out' }), sv('path', { d, class: 'w-in' })); this.gWire.append(g); return g; }
  addBranch(o) {
    const br = Object.assign({ I: 0, adv: 0, off: 0, n: 0, _shift: NaN }, o);
    if (o.d) {
      const p = sv('path', { d: o.d, fill: 'none' }); this.gGeom.append(p); br.sm = samplePath(p); p.remove();
      if (!o.noE && br.sm.L > 6) {
        br.n = Math.max(1, Math.round(br.sm.L / this.cfg.sp)); br.sp = br.sm.L / br.n; br.gE = sv('g'); br.els = [];
        this._els(br, br.n + 2);
        this.gE.append(br.gE);
      }
    }
    this.branches.push(br);
    return br;
  }
  wirePath(A, B, via, o = {}) {
    if (via) return roundPoly([[A.x, A.y], ...via, [B.x, B.y]], 11);
    const c = this.cfg, cx = c.w / 2, cy = c.h / 2, dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1;
    let nx = -dy / d, ny = dx / d;
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, side = nx * (mx - cx) + ny * (my - cy);
    if (Math.abs(side) < 8) { if (ny < 0) { nx = -nx; ny = -ny; } } else if (side < 0) { nx = -nx; ny = -ny; }
    let bul = Math.min(36, 10 + 0.16 * d);
    if (c.bend) { const r = c.bend(A.id, B.id); if (r) { if (r.nx != null) { nx = r.nx; ny = r.ny; } if (r.bul != null) bul = r.bul; } }
    if (o.bul != null) bul = o.bul;
    const k = bul * 1.33, cl = (v, m) => clamp(v, 9, m - 9);
    const c1x = cl(A.x + dx * 0.25 + nx * k, c.w), c1y = cl(A.y + dy * 0.25 + ny * k, c.h), c2x = cl(A.x + dx * 0.75 + nx * k, c.w), c2y = cl(A.y + dy * 0.75 + ny * k, c.h);
    return `M${A.x} ${A.y}C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${B.x} ${B.y}`;
  }
  addWire(a, b, o = {}) {
    const A = this.sock.get(a), B = this.sock.get(b);
    const d = o.d || this.wirePath(A, B, o.via, o);
    const w = { a, b, fixed: !!o.fixed, user: !!o.user, g: o.g || 200 };
    w.br = this.addBranch({ a, b, cond: () => w.g, d, wire: w, noE: !!o.hidden });
    if (!o.hidden) {
      w.el = sv('g', { class: 'wire' + (o.user ? ' user' : '') + (o.cls ? ' ' + o.cls : '') }, sv('path', { d, class: 'w-out' }), sv('path', { d, class: 'w-in' }));
      if (o.color) w.el.lastChild.style.stroke = o.color;
      this.gWire.append(w.el);
      if (!w.fixed) {
        w.hit = sv('path', { d, class: 'w-hit' });
        w.hit.addEventListener('click', () => { if (this.editable) this.removeWire(w, true); });
        this.gWHit.append(w.hit);
      }
    }
    this.wires.push(w);
    return w;
  }
  removeWire(w, byUser) {
    const i = this.wires.indexOf(w); if (i < 0) return;
    this.wires.splice(i, 1);
    if (w.el) w.el.remove(); if (w.hit) w.hit.remove(); if (w.br.gE) w.br.gE.remove();
    this.branches.splice(this.branches.indexOf(w.br), 1);
    this.gates = this.gates.filter(g => g.br !== w.br);
    if (byUser) { this.solve(); if (this.cfg.onChange) this.cfg.onChange(this, { del: w }); }
  }
  hasWire(a, b) { return this.wires.some(w => (w.a === a && w.b === b) || (w.a === b && w.b === a)); }
  setEditable(v) {
    this.editable = v; this.svg.classList.toggle('edit', v);
    for (const s of this.sock.values()) if (s.hit) s.hit.setAttribute('tabindex', v ? 0 : -1);
    if (!v) this._disarm();
  }
  solve() {
    const ids = [...this.sock.keys()];
    let res;
    for (let it = 0; it < 30; it++) {
      const list = this.branches.map(br => ({ a: br.a, b: br.b, g: br.cond(), emf: br.emf ? br.emf() : 0 }));
      res = solveNet(ids, list, this.ground);
      this.V = res.V;
      let changed = false;
      for (const p of this.parts.values()) if (p.relax && p.relax()) changed = true;
      if (!changed) break;
    }
    this.Isrc = 0;
    this.branches.forEach((br, i) => { br.I = res.I[i]; if (br.src) this.Isrc = -br.I; });
    this.short = Math.abs(this.Isrc) > this.cfg.shortI;
    this.svg.classList.toggle('short', this.short);
    const hot = this.cfg.hotI == null ? this.cfg.shortI : this.cfg.hotI;
    for (const w of this.wires) if (w.el) w.el.classList.toggle('hot', Math.abs(w.br.I) > hot);
    for (const p of this.parts.values()) if (p.update) p.update();
    for (const p of this.parts.values()) if (p.check) p.check();
    this._kette();
    if (this.cfg.onSolve) this.cfg.onSolve(this);
  }
  I(id) { const p = this.parts.get(id); return p && p.br ? p.br.I : 0; }
  U(a, b) { return (this.V.get(a) || 0) - (this.V.get(b) || 0); }
  /* Elektronen eines Zweigs anlegen (mindestens n Stück; überzählige bleiben verborgen) */
  _els(br, n) { while (br.els.length < n) { const g = sv('g', { class: 'e' }, sv('circle', { r: 3.4 }), sv('path', { d: 'M-1.8 0H1.8' })); br.gE.append(g); br.els.push(g); } }
  /* Elektronen ohne Lücke über die Buchsen (03.12.2026): Zweige, die an Buchsen mit genau zwei leitenden Anschlüssen aneinanderstoßen,
     bilden eine Kette mit gemeinsamer Zählung x = sg · s + cc (s: Weg auf dem Zweig). Elektronen sitzen bei x ≡ Φ (mod sp).
     Ein geschlossener Kreis bekommt den Abstand Gesamtlänge : Anzahl, damit er genau aufgeht. Zählfenster bleiben Bezugszweig. */
  _kette(r0) {
    const B = this.branches.filter(b => b.n && b.sm && !(b.gE && b.gE.style.display === 'none')), inB = new Set(B), an = new Map(), fertig = new Set();
    for (const b of this.branches) { let g = 0; try { g = b.cond(); } catch (e) {} if (!(g > 1e-9)) continue; for (const [nd, e] of [[b.a, 0], [b.b, 1]]) { if (!an.has(nd)) an.set(nd, []); an.get(nd).push([b, e]); } }
    for (const r of (r0 ? [r0] : []).concat(this.gates.map(g => g.br), B)) {
      if (fertig.has(r) || !inB.has(r)) continue;
      const K = [[r, 1, 0]]; fertig.add(r); let zu = false;
      for (const ende of [1, 0]) {
        let cur = r, sg = 1, cc = 0, e = ende;
        for (let n = 0; n < 200; n++) {
          const L = an.get(e ? cur.b : cur.a) || []; if (L.length !== 2) break;
          const [nb, ne] = L[0][0] === cur && L[0][1] === e ? L[1] : L[0];
          if (nb === r) { zu = true; break; } if (!inB.has(nb) || fertig.has(nb)) break;
          const xN = sg * (e ? cur.sm.L : 0) + cc, del = sg * (e ? 1 : -1), sB = del * (ne ? -1 : 1), cB = xN - sB * (ne ? nb.sm.L : 0);
          K.push([nb, sB, cB]); fertig.add(nb); cur = nb; sg = sB; cc = cB; e = 1 - ne;
        }
        if (zu) break;
      }
      const Lg = K.reduce((a, k) => a + k[0].sm.L, 0), sp = zu ? Lg / Math.max(1, Math.round(Lg / this.cfg.sp)) : this.cfg.sp, Phi = r.off + r.adv;
      for (const [b, sg, cc] of K) { b.sp = sp; b.sg = sg; b.cc = cc; b.kr = r; if (b !== r) b.off = sg * (Phi - cc) - b.adv; this._els(b, Math.ceil(b.sm.L / sp) + 2); b._shift = NaN; }
    }
  }
  _place(br, shift) {
    const sm = br.sm, L = sm.L, sp = br.sp, els = br.els, m = sm.n - 1;
    let base = (br.off + shift) % sp; if (base < 0) base += sp;
    for (let i = 0; i < els.length; i++) {
      const s = base + i * sp, e = els[i];
      if (s > L + 0.01) { if (!e._aus) { e.style.display = 'none'; e._aus = 1; } continue; }
      if (e._aus) { e.style.display = ''; e._aus = 0; }
      const u = Math.min(s, L) / L * m, k = Math.min(m - 1, u | 0), f = u - k;
      e.setAttribute('transform', 'translate(' + (sm.xs[k] + (sm.xs[k + 1] - sm.xs[k]) * f).toFixed(1) + ' ' + (sm.ys[k] + (sm.ys[k + 1] - sm.ys[k]) * f).toFixed(1) + ')');
    }
  }
  tick(dt) {
    if (this.dead) return;
    this.t += dt;
    const c = this.cfg, ph = Math.sin(2 * Math.PI * c.acF * this.t);
    for (const br of this.branches) {
      if (!br.n) continue;
      let shift;
      if (c.ac) shift = br.adv - Math.sign(br.I) * acAmp(br.I) * (c.acGain || 1) * ph;
      else { const v = clamp(-c.k * br.I, -c.vmax, c.vmax); if (v !== 0) br.adv += v * dt; shift = br.adv; }
      if (shift === br._shift) continue;
      br._shift = shift;
      this._place(br, shift);
    }
    if (this.gates.length) this._gates(dt);
    for (const p of this.parts.values()) if (p.tick) p.tick(dt);
    if (c.onTick) c.onTick(this, dt);
  }
  /* Zählfenster */
  addGate(w, frac, o = {}) {
    const br = w.br; let s = br.sm.L * frac; this._kette();
    if (this.gates.some(g => g.br === br.kr && g.br !== br)) { const ps = br.off + br.adv - br.sp / 2; s = ps - Math.round((ps - s) / br.sp) * br.sp; if (s < 0) s += br.sp; if (s > br.sm.L) s -= br.sp; }
    else { br.off = (s + br.sp / 2) % br.sp - br.adv; br._shift = NaN; this._kette(br); }
    const p = at(br.sm, s), q = at(br.sm, Math.min(br.sm.L, s + 2));
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
    const txt = sv('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'gate-t' });
    const g = sv('g', { class: 'gate', transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})` },
      sv('rect', { x: -5, y: -14, width: 10, height: 28, rx: 4, transform: `rotate(${ang.toFixed(1)})`, class: 'gate-f' }),
      sv('g', { transform: `translate(${o.dx || 0} ${o.dy || 0})` }, sv('rect', { x: -31, y: -13, width: 62, height: 26, rx: 6, class: 'gate-b' }), txt));
    this.gTop.append(g);
    const gate = { br, s, g, txt, name: o.name || '', count: 0, N: null, show: o.show !== false, fmt: o.fmt };
    this.gates.push(gate); this._gateText(gate);
    return gate;
  }
  _gateText(g) { g.txt.textContent = g.fmt ? g.fmt(g) : g.name + ': ' + (g.show ? g.count : '?'); }
  _gates() {
    const cnt = this._cnt, g0 = this.gates[0], q0 = (g0.br.off + g0.br.adv - g0.s) / g0.br.sp, f0 = q0 - Math.floor(q0);
    if (cnt && cnt.state === 'wait') {
      cnt.w += 1;
      const pf = cnt.pf; cnt.pf = f0;
      if ((pf != null && ((pf < 0.5 && f0 >= 0.5) || (pf > 0.5 && f0 <= 0.5)) && Math.abs(pf - f0) < 0.4) || cnt.w > 150) {
        cnt.state = 'run'; cnt.end = this.t + cnt.sec;
        for (const g of this.gates) { g.count = 0; this._gateText(g); }
      }
    }
    for (const g of this.gates) {
      const N = Math.floor((g.br.off + g.br.adv - g.s) / g.br.sp);
      if (g.N !== null && N !== g.N) {
        if (cnt && cnt.state === 'run') { g.count += Math.abs(N - g.N); this._gateText(g); }
        g.g.classList.add('tick'); clearTimeout(g._to); g._to = setTimeout(() => g.g.classList.remove('tick'), 130);
      }
      g.N = N;
    }
    if (cnt && cnt.state === 'run' && this.t >= cnt.end) { this._cnt = null; if (cnt.cb) cnt.cb(this); }
  }
  startCount(sec, cb) { this._cnt = { state: 'wait', sec, cb, w: 0, pf: null }; }
  /* Leitungen legen: Buchse -> Buchse (antippen oder ziehen) */
  _wiring() {
    const svg = this.svg;
    this.rubber = sv('path', { class: 'rubber', d: '' }); this.armRing = sv('circle', { class: 'armed', r: 13, cx: -99, cy: -99 });
    this.gFx.append(this.rubber, this.armRing);
    this.armedId = null; this.drag = null;
    const pt = e => { const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; return new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); };
    const sockAt = (p, r) => { let best = null, bd = r * r; for (const s of this.sock.values()) { if (!s.hit) continue; const d = (s.x - p.x) ** 2 + (s.y - p.y) ** 2; if (d <= bd) { bd = d; best = s.id; } } return best; };
    const stopDrag = () => { this.drag = null; this.rubber.setAttribute('d', ''); };
    svg.addEventListener('pointerdown', e => {
      if (!this.editable) return;
      const id = e.target && e.target.getAttribute && e.target.getAttribute('data-s');
      if (!id) { this._disarm(); return; }
      e.preventDefault();
      if (this.armedId && this.armedId !== id) { const a = this.armedId; this._disarm(); this.connect(a, id); return; }
      this.drag = { from: id, moved: false, pid: e.pointerId };
      try { e.target.setPointerCapture(e.pointerId); } catch (err) { /* ältere Browser */ }
    });
    svg.addEventListener('pointermove', e => {
      const d = this.drag; if (!d || d.pid !== e.pointerId) return;
      const p = pt(e), s = this.sock.get(d.from);
      if (Math.hypot(p.x - s.x, p.y - s.y) > 12) d.moved = true;
      if (d.moved) this.rubber.setAttribute('d', `M${s.x} ${s.y}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
    });
    svg.addEventListener('pointerup', e => {
      const d = this.drag; if (!d || d.pid !== e.pointerId) return;
      const target = sockAt(pt(e), 26);
      stopDrag();
      if (d.moved && target && target !== d.from) { this._disarm(); this.connect(d.from, target); }
      else if (!d.moved || target === d.from) { if (this.armedId === d.from) this._disarm(); else this._arm(d.from); }
    });
    svg.addEventListener('pointercancel', stopDrag);
    svg.addEventListener('keydown', e => {
      if (!this.editable || (e.key !== 'Enter' && e.key !== ' ')) return;
      const id = e.target && e.target.getAttribute && e.target.getAttribute('data-s'); if (!id) return;
      e.preventDefault();
      if (this.armedId && this.armedId !== id) { const a = this.armedId; this._disarm(); this.connect(a, id); }
      else if (this.armedId === id) this._disarm(); else this._arm(id);
    });
  }
  _arm(id) { const s = this.sock.get(id); this.armedId = id; this.armRing.setAttribute('cx', s.x); this.armRing.setAttribute('cy', s.y); }
  _disarm() { this.armedId = null; if (this.armRing) { this.armRing.setAttribute('cx', -99); this.armRing.setAttribute('cy', -99); } }
  _nope(id) { const s = this.sock.get(id); if (!s || !s.ring) return; s.ring.classList.add('shake'); setTimeout(() => s.ring.classList.remove('shake'), 400); }
  connect(a, b) {
    if (a === b) return;
    if (this.hasWire(a, b)) { this._nope(b); if (this.cfg.onChange) this.cfg.onChange(this, { dup: [a, b] }); return; }
    let o = { user: true };
    if (this.cfg.canConnect) { const r = this.cfg.canConnect(a, b, this); if (!r) { this._nope(b); return; } if (typeof r === 'object') o = Object.assign(o, r); }
    const w = o.swap ? this.addWire(b, a, o) : this.addWire(a, b, o);
    this.solve();
    if (this.cfg.onChange) this.cfg.onChange(this, { add: w });
  }
  destroy() { this.dead = true; this.timers.forEach(clearTimeout); this.svg.remove(); }
}
Lab.count = 0;

/* ---------- Bauteile ---------- */
PARTS.battery = (lab, p) => {
  const x = p.x, y = p.y, f = p.flip ? -1 : 1, xa = x + 66 * f, xb = x - 66 * f;
  const part = { U: p.U == null ? 4.5 : p.U, r: p.r == null ? 0.3 : p.r, on: true, look: p.look || 'battery', mask: !!p.mask };
  const ac = part.look === 'ac';
  lab.addSock(p.id + '.a', xa, y, { kind: ac ? 'n' : 'plus', name: ac ? 'Außenleiter' : 'Pluspol' });
  lab.addSock(p.id + '.b', xb, y, { kind: ac ? 'n' : 'minus', name: ac ? 'Neutralleiter' : 'Minuspol' });
  if (!lab.ground) lab.ground = p.id + '.b';
  lab.stub(`M${xa} ${y}H${xb}`);
  const g = sv('g', { class: 'part' }); lab.gBody.append(g);
  const pa = lab.text(xa, y - 15, '+', 'pole'), pb = lab.text(xb, y - 15, '−', 'pole');
  let seg = null, knob = null, vt = null;
  const draw = () => {
    while (g.firstChild) g.firstChild.remove();
    seg = knob = vt = null;
    const L = part.look;
    pa.textContent = L === 'ac' ? '' : '+'; pb.textContent = L === 'ac' ? '' : '−';
    if (L === 'battery') {
      g.append(sv('rect', { x: x - 48, y: y - 21, width: 96, height: 42, rx: 8, class: 'bat-cap' }),
        sv('rect', { x: f > 0 ? x - 48 : x - 24, y: y - 21, width: 72, height: 42, rx: 8, class: 'bat-body' }),
        sv('rect', { x: x - 48, y: y - 21, width: 96, height: 42, rx: 8, class: 'bat-hot' }));
      vt = sv('text', { x: x - 12 * f, y: y - 9, 'text-anchor': 'middle', class: 'bat-v' }); g.append(vt);
    } else if (L === 'supply') {
      g.append(sv('rect', { x: x - 50, y: y - 29, width: 100, height: 56, rx: 6, class: 'sup-box' }),
        sv('rect', { x: x - 44, y: y - 25, width: 56, height: 16, rx: 2, class: 'lcd' }),
        sv('text', { x: x + 6, y: y - 12.5, 'text-anchor': 'middle', class: 'lcd-u', text: 'V' }),
        sv('circle', { cx: x + 31, cy: y - 16, r: 8.5, class: 'knob' }),
        sv('text', { x, y: y + 21, 'text-anchor': 'middle', class: 'lbl2', text: p.label || 'Netzgerät' }));
      seg = sv('g'); knob = sv('line', { class: 'knob-l' }); g.append(seg, knob);
    } else {
      g.append(sv('rect', { x: x - 48, y: y - 25, width: 96, height: 50, rx: 8, class: 'ac-box' }));
      vt = sv('text', { x, y: y - 10, 'text-anchor': 'middle', class: 'bat-v' }); g.append(vt);
      g.append(sv('text', { x, y: y + 19, 'text-anchor': 'middle', class: 'lbl2', text: p.label || 'Wechselspannung' }));
    }
    g.append(sv('rect', { x: x - 42, y: y - 6.5, width: 84, height: 13, rx: 6.5, class: 'chan' }));
    if (L !== 'ac') for (const cx of [x - 27, x - 9, x + 9, x + 27]) g.append(sv('path', { d: `M${cx + 3 * f} ${y - 3.6}L${cx - 3 * f} ${y}L${cx + 3 * f} ${y + 3.6}`, class: 'chev' }));
    else g.append(sv('path', { d: `M${x - 12} ${y}q6 -9 12 0t12 0`, class: 'chev' }));
    part.update();
  };
  part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => 1 / part.r, emf: () => part.on ? part.U : 0, d: `M${xa} ${y}H${xb}`, src: true, part });
  part.update = () => {
    if (vt) vt.textContent = part.look === 'ac' ? de(part.U, 0) + ' V~' : de(part.U, 1) + ' V';
    if (seg) {
      seg7(seg, x - 2, y - 22, 10, part.mask ? '?' : de(part.U, 1));
      const a = (-120 + 240 * clamp(part.U / (p.Umax || 12), 0, 1)) * Math.PI / 180;
      knob.setAttribute('x1', x + 31); knob.setAttribute('y1', y - 16); knob.setAttribute('x2', x + 31 + 7 * Math.sin(a)); knob.setAttribute('y2', y - 16 - 7 * Math.cos(a));
    }
  };
  part.setU = U => { part.U = U; lab.solve(); };
  part.setLook = L => { part.look = L; draw(); };
  draw();
  return part;
};

PARTS.lamp = (lab, p) => {
  const x = p.x, y = p.y;
  const part = { Rn: p.R == null ? 15 : p.R, In: p.In == null ? 0.3 : p.In, ohmic: p.ohmic !== false, seated: p.seated !== false, bright: 0, busy: false };
  part.R = part.Rn; part.Un = part.Rn * part.In;
  lab.addSock(p.id + '.a', x - 40, y, { name: 'Lämpchen links' }); lab.addSock(p.id + '.b', x + 40, y, { name: 'Lämpchen rechts' });
  lab.stub(`M${x - 40} ${y}H${x - 7}`); lab.stub(`M${x + 7} ${y}H${x + 40}`);
  const glow = sv('circle', { cx: x, cy: y - 38, r: 30, fill: `url(#${lab.uid}glow)`, class: 'glow' });
  const glass = sv('circle', { cx: x, cy: y - 38, r: 20, class: 'glass' });
  const fil = sv('path', { d: `M${x - 7} ${y - 12}V${y - 30}C${x - 7} ${y - 44} ${x + 7} ${y - 44} ${x + 7} ${y - 30}V${y - 12}`, class: 'fil' });
  const inner = sv('g', { class: 'bulb-in' }, glow,
    sv('rect', { x: x - 10, y: y - 21, width: 20, height: 12, rx: 2, class: 'lamp-neck' }),
    sv('path', { d: `M${x - 10} ${y - 17}l20 -2M${x - 10} ${y - 13}l20 -2`, class: 'lamp-thr' }), glass, fil);
  const gB = sv('g', { class: 'bulb' + (part.seated ? '' : ' out') }, inner);
  gB.style.transformOrigin = inner.style.transformOrigin = `${x}px ${y - 16}px`;
  lab.gBody.append(sv('rect', { x: x - 19, y: y - 10, width: 38, height: 20, rx: 3, class: 'lamp-base' }), gB);
  if (p.label) lab.text(x, y + 26, p.label);
  const br = part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => part.seated ? 1 / part.R : 0, part,
    d: `M${x - 40} ${y}H${x - 7}V${y - 30}C${x - 7} ${y - 44} ${x + 7} ${y - 44} ${x + 7} ${y - 30}V${y}H${x + 40}` });
  if (!part.seated && br.gE) br.gE.style.display = 'none';
  part.relax = () => {
    if (part.ohmic || !part.seated) return false;
    const u = Math.abs(lab.U(br.a, br.b)), Rnew = part.Rn * (0.1 + 0.9 * Math.pow(Math.min(1.8, u / part.Un), 0.6));
    if (Math.abs(Rnew - part.R) > 1e-5 * part.Rn) { part.R += 0.8 * (Rnew - part.R); return true; }
    return false;
  };
  part.update = () => {
    const b = part.seated ? Math.min(1.6, Math.pow(Math.abs(br.I) / part.In, 2)) : 0;
    part.bright = b;
    const v = Math.min(1, b);
    glow.style.opacity = Math.pow(v, 0.65).toFixed(3); glow.setAttribute('r', (26 + 30 * v).toFixed(1));
    glass.style.fill = `rgba(255,236,170,${(0.08 + 0.6 * v).toFixed(3)})`;
    fil.style.stroke = mixHex('#8a7a66', '#fff1b8', Math.min(1, v * 1.5));
  };
  part.setSeated = v => {
    if (part.busy || v === part.seated) return;
    if (v) {
      part.busy = true; gB.classList.remove('out'); gB.classList.add('twist');
      lab.later(() => { gB.classList.remove('twist'); part.busy = false; part.seated = true; if (br.gE) br.gE.style.display = ''; lab.solve(); if (lab.cfg.onChange) lab.cfg.onChange(lab, { lamp: p.id }); }, 520);
    } else {
      part.seated = false; if (br.gE) br.gE.style.display = 'none'; gB.classList.add('out', 'twist');
      lab.later(() => gB.classList.remove('twist'), 520);
      lab.solve(); if (lab.cfg.onChange) lab.cfg.onChange(lab, { lamp: p.id });
    }
  };
  if (p.screw) {
    const hit = sv('rect', { x: x - 25, y: y - 90, width: 50, height: 78, class: 'hit', style: 'cursor:pointer;touch-action:manipulation', role: 'button', tabindex: 0, 'aria-label': 'Lämpchen ein- oder ausdrehen' });
    const go = () => { if (!part.locked) part.setSeated(!part.seated); };
    hit.addEventListener('click', go);
    hit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    lab.gHit.append(hit);
  }
  return part;
};

function drawSwitch(lab, p, cls) {
  const x = p.x, y = p.y, part = { closed: !!p.closed, locked: p.tap === false };
  lab.addSock(p.id + '.a', x - 34, y, { name: 'Schalter links' }); lab.addSock(p.id + '.b', x + 34, y, { name: 'Schalter rechts' });
  lab.gWire.append(sv('rect', { x: x - 26, y: y - 7, width: 52, height: 19, rx: 5, class: 'sw-base' }));
  lab.stub(`M${x - 34} ${y}H${x - 16}`); lab.stub(`M${x + 16} ${y}H${x + 34}`);
  const d = `M${x - 16} ${y}H${x + 17}`;
  const lever = sv('g', { class: 'lever ' + cls + (part.closed ? '' : ' open') }, sv('path', { d, class: 'w-out' }), sv('path', { d, class: 'w-in' }), sv('circle', { cx: x + 19, cy: y, r: 5.5, class: 'sw-knob' }));
  lever.style.transformOrigin = `${x - 16}px ${y}px`;
  lab.gWire.append(lever);
  lab.gBody.append(sv('circle', { cx: x - 16, cy: y, r: 4.5, class: 'sw-dot' }), sv('circle', { cx: x + 16, cy: y, r: 4.5, class: 'sw-dot' }));
  if (p.label) lab.text(x, y + 28, p.label);
  const br = part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => part.closed ? 200 : 0, d: `M${x - 34} ${y}H${x + 34}`, part });
  const vis = () => { lever.classList.toggle('open', !part.closed); lever.classList.toggle('trip', !part.closed); if (br.gE) br.gE.style.display = part.closed ? '' : 'none'; };
  part.set = (v, quiet) => { part.closed = v; vis(); lab.solve(); if (!quiet && lab.cfg.onChange) lab.cfg.onChange(lab, { sw: p.id }); };
  const hit = sv('rect', { x: x - 27, y: y - 34, width: 54, height: 50, class: 'hit', style: 'cursor:pointer;touch-action:manipulation', role: 'button', tabindex: 0, 'aria-label': (p.label || 'Schalter') + ' umlegen' });
  const go = () => { if (!part.locked) part.set(!part.closed); };
  hit.addEventListener('click', go);
  hit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  lab.gHit.append(hit);
  part.vis = vis; vis();
  return part;
}
PARTS.switch = (lab, p) => drawSwitch(lab, p, 'swt');
PARTS.breaker = (lab, p) => {
  const part = drawSwitch(lab, Object.assign({ closed: true }, p), 'brk');
  part.limit = p.limit == null ? 16 : p.limit; part.delay = p.delay == null ? 500 : p.delay; part.pending = false;
  part.check = () => {
    if (!part.closed || part.pending || Math.abs(part.br.I) <= part.limit) return;
    part.pending = true;
    lab.later(() => { part.pending = false; if (part.closed && Math.abs(part.br.I) > part.limit) { part.set(false, true); if (lab.cfg.onTrip) lab.cfg.onTrip(lab, part); } }, part.delay);
  };
  return part;
};

PARTS.resistor = (lab, p) => {
  const x = p.x, y = p.y, part = { R: p.R == null ? 20 : p.R };
  lab.addSock(p.id + '.a', x - 44, y, { name: 'Bauteil links' }); lab.addSock(p.id + '.b', x + 44, y, { name: 'Bauteil rechts' });
  lab.stub(`M${x - 44} ${y}H${x + 44}`);
  const g = sv('g'); lab.gBody.append(g);
  if (p.look === 'wire') {
    let d = `M${x - 26} ${y}`; for (let i = 0; i < 13; i++) d += `l2 ${i % 2 ? 14 : -14}l2 ${i % 2 ? -14 : 14}`;
    g.append(sv('rect', { x: x - 27, y: y - 5.5, width: 54, height: 11, rx: 5, class: 'res-chan' }), sv('path', { d, class: 'coil', opacity: .55 }),
      sv('rect', { x: x - 31, y: y - 12, width: 6, height: 24, rx: 2, class: 'post' }), sv('rect', { x: x + 25, y: y - 12, width: 6, height: 24, rx: 2, class: 'post' }));
  } else {
    g.append(sv('rect', { x: x - 28, y: y - 11, width: 56, height: 22, rx: 6, class: 'res-body' }), sv('rect', { x: x - 25, y: y - 5.5, width: 50, height: 11, rx: 5, class: 'res-chan' }));
    for (let i = 0; i < 6; i++) g.append(sv('circle', { cx: x - 20 + i * 8, cy: y + (i % 2 ? 3.2 : -3.2), r: 1.7, class: 'res-ion' }));
  }
  const lbl = lab.text(x, y + (p.ly == null ? 28 : p.ly), p.label == null ? part.R + ' Ω' : p.label);
  part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => 1 / part.R, d: `M${x - 44} ${y}H${x + 44}`, part });
  part.setR = (R, label) => { part.R = R; lbl.textContent = label == null ? R + ' Ω' : label; lab.solve(); };
  return part;
};

PARTS.meter = (lab, p) => {
  const x = p.x, y = p.y, isA = p.kind === 'A', part = { mask: !!p.mask, unit: p.unit || (isA ? 'A' : 'V'), val: 0 };
  let ax, ay, bx, by, box, lcd, chan, d;
  if (p.orient === 'v') {
    ax = bx = x - 24; ay = y - 44; by = y + 44; box = [x - 34, y - 30, 90, 60]; lcd = [x - 10, y - 14, 60, 28]; chan = [x - 31, y - 27, 14, 54]; d = `M${ax} ${ay}V${by}`;
  } else {
    const cy = p.top ? y - 18 : y + 18;
    ax = x - 46; bx = x + 46; ay = by = cy; box = [x - 36, y - 30, 72, 60]; lcd = [x - 30, p.top ? y - 5 : y - 25, 60, 28]; chan = [x - 33, cy - 7, 66, 14]; d = `M${ax} ${cy}H${bx}`;
  }
  if (p.rev) { [ax, bx] = [bx, ax]; [ay, by] = [by, ay]; d = `M${ax} ${ay}L${bx} ${by}`; }
  const nm = isA ? 'Stromstärke-Messgerät' : 'Spannungsmessgerät';
  lab.addSock(p.id + '.a', ax, ay, { kind: 'plus', name: nm + ' plus' }); lab.addSock(p.id + '.b', bx, by, { kind: 'com', name: nm + ' COM' });
  lab.stub(d);
  const seg = sv('g'), ut = sv('text', { 'text-anchor': 'middle', class: 'lcd-u' });
  const bcx = box[0] + box[2] / 2, bty = box[1];
  lab.gBody.append(sv('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 7, class: 'm-box' }),
    sv('rect', { x: chan[0], y: chan[1], width: chan[2], height: chan[3], rx: 5, class: 'm-chan' }),
    sv('rect', { x: lcd[0], y: lcd[1], width: lcd[2], height: lcd[3], rx: 3, class: 'lcd' }), seg, ut,
    sv('rect', { x: bcx - 13, y: bty - 13, width: 26, height: 17, rx: 5, class: 'm-badge' }),
    sv('text', { x: bcx, y: bty - 0.2, class: 'm-badge-t', text: isA ? 'A' : 'V' }));
  part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => isA ? 100 : 1e-6, d, part });
  part.update = () => {
    let v = isA ? part.br.I : lab.U(part.br.a, part.br.b), str;
    part.val = v;
    if (part.mask) str = '?';
    else if (isA) { if (Math.abs(v) > 9.99) str = 'OL'; else str = part.unit === 'mA' ? de(v * 1000, 0) : de(v, 2); }
    else str = Math.abs(v) > 999 ? 'OL' : de(v, 1);
    const uw = part.unit.length > 1 ? 20 : 12;
    seg7(seg, lcd[0] + lcd[2] - uw - 3, lcd[1] + 7, 14, str);
    ut.textContent = part.unit; ut.setAttribute('x', lcd[0] + lcd[2] - uw / 2 - 1); ut.setAttribute('y', lcd[1] + 21);
  };
  part.setMask = m => { part.mask = m; part.update(); };
  return part;
};

const MATS = {
  nagel: { name: 'Eisennagel', g: 2, icon: 'nagel' }, glas: { name: 'Glasstab', g: 0, icon: 'glas' }, mine: { name: 'Bleistiftmine', g: 2, icon: 'mine' },
  lineal: { name: 'Kunststoff\u00adlineal', g: 0, icon: 'lineal' }, folie: { name: 'Alufolie', g: 2, icon: 'folie' }, gummi: { name: 'Radiergummi', g: 0, icon: 'gummi' }
};
PARTS.gap = (lab, p) => {
  const x = p.x, y = p.y, part = { mat: null };
  lab.addSock(p.id + '.a', x - 50, y, { name: 'Prüfstrecke links' }); lab.addSock(p.id + '.b', x + 50, y, { name: 'Prüfstrecke rechts' });
  lab.stub(`M${x - 50} ${y}H${x - 30}`); lab.stub(`M${x + 30} ${y}H${x + 50}`);
  const gO = sv('g'); lab.gBody.append(gO,
    sv('path', { d: `M${x - 36} ${y - 8}h10l5 5v6l-5 5h-10Z`, class: 'clamp' }), sv('path', { d: `M${x + 36} ${y - 8}h-10l-5 5v6l5 5h10Z`, class: 'clamp' }));
  if (p.label) lab.text(x, y + 28, p.label);
  const br = part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => part.mat ? part.mat.g : 0, d: `M${x - 50} ${y}H${x + 50}`, part });
  if (br.gE) br.gE.style.display = 'none';
  part.setMat = k => {
    part.mat = k ? MATS[k] : null;
    while (gO.firstChild) gO.firstChild.remove();
    if (k === 'nagel') gO.append(sv('path', { d: `M${x - 25} ${y}H${x + 21}l5 0`, stroke: '#aab3c8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }), sv('path', { d: `M${x - 26} ${y - 7}v14`, stroke: '#aab3c8', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    if (k === 'glas') gO.append(sv('rect', { x: x - 27, y: y - 5.5, width: 54, height: 11, rx: 5.5, fill: 'rgba(150,215,255,.28)', stroke: '#a5d8f5', 'stroke-width': 1.4 }));
    if (k === 'mine') gO.append(sv('path', { d: `M${x - 27} ${y}H${x + 27}`, stroke: '#6b7080', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    if (k === 'lineal') { gO.append(sv('rect', { x: x - 27, y: y - 8, width: 54, height: 16, rx: 2, fill: '#f4d24f', stroke: '#8a6b00', 'stroke-width': 1.2 })); for (let i = 0; i < 9; i++) gO.append(sv('path', { d: `M${x - 22 + i * 5.5} ${y - 8}v${i % 2 ? 4 : 7}`, stroke: '#8a6b00', 'stroke-width': 1 })); }
    if (k === 'folie') gO.append(sv('path', { d: `M${x - 27} ${y - 6}l14 -3l13 4l27 -3l-2 14l-25 3l-14 -4l-13 3Z`, fill: '#c9d0de', stroke: '#7d869c', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }));
    if (k === 'gummi') gO.append(sv('rect', { x: x - 22, y: y - 8, width: 44, height: 16, rx: 3, fill: '#f1f1f4', stroke: '#8d93a6', 'stroke-width': 1.2 }), sv('rect', { x: x - 22, y: y - 8, width: 16, height: 16, rx: 3, fill: '#e2574c' }));
    if (br.gE) br.gE.style.display = part.mat && part.mat.g > 0 ? '' : 'none';
    lab.solve();
  };
  return part;
};

PARTS.node = (lab, p) => { lab.addSock(p.id, p.x, p.y, { dot: !p.sock, hidden: p.hidden, kind: p.kind, color: p.color, name: p.name }); return {}; };

/* Allgemeines Zweipol-Element zwischen vorhandenen Buchsen (Heizdraht, Körper, Fehlerstelle, verdeckte Verbindung) */
PARTS.elem = (lab, p) => {
  const part = { g: p.g != null ? p.g : (p.R ? 1 / p.R : 0) };
  if (p.d && p.cls) { part.el = sv('g', { class: 'wire ' + p.cls }, sv('path', { d: p.d, class: 'w-out' }), sv('path', { d: p.d, class: 'w-in' })); lab.gWire.append(part.el); }
  part.br = lab.addBranch({ a: p.a, b: p.b, cond: () => part.g, emf: p.U ? () => p.U : null, d: p.d, noE: p.noE, src: !!p.U, part });
  if (p.U && !lab.ground) lab.ground = p.b;
  part.setG = g => { part.g = g; lab.solve(); };
  return part;
};

/* Trennstelle in einer Leitung */
PARTS.cut = (lab, p) => {
  const x = p.x, y = p.y, part = { closed: true };
  lab.addSock(p.id + '.a', x, y - 9, { hidden: true }); lab.addSock(p.id + '.b', x, y + 9, { hidden: true });
  const piece = lab.stub(`M${x} ${y - 9}V${y + 9}`);
  const fr = sv('path', { d: `M${x - 5} ${y - 6}l-4 5M${x + 4} ${y - 6}l5 4M${x - 4} ${y + 6}l-5 4M${x + 5} ${y + 6}l4 5`, stroke: '#dc8f50', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0 });
  lab.gTop.append(fr);
  const br = part.br = lab.addBranch({ a: p.id + '.a', b: p.id + '.b', cond: () => part.closed ? 200 : 0, d: `M${x} ${y - 9}V${y + 9}`, part });
  part.cutNow = () => { part.closed = false; piece.remove(); fr.setAttribute('opacity', 1); if (br.gE) br.gE.style.display = 'none'; lab.solve(); };
  return part;
};

/* ===== Wasserkreislauf (Modell) ===== */
class WaterLoop {
  constructor(host, cfg = {}) {
    const svg = this.svg = sv('svg', { viewBox: '0 0 420 178', class: 'water', role: 'img', 'aria-label': 'Wasserkreislauf: Die Pumpe hebt das Wasser nach oben, es fällt durch das Wasserrad nach unten' });
    host.append(svg);
    const d = 'M70 140V40Q70 30 80 30H310Q320 30 320 40V140Q320 150 310 150H80Q70 150 70 140Z';
    // Höhenunterschied
    svg.append(sv('path', { d: 'M334 30H376M334 150H376', class: 'deco', 'stroke-dasharray': '4 4' }),
      sv('path', { d: 'M366 38V142M360 46L366 36L372 46M360 134L366 144L372 134', class: 'deco', stroke: '#ffc52e', 'stroke-width': 2.2, fill: 'none' }),
      sv('text', { x: 392, y: 90, 'text-anchor': 'middle', class: 'lbl', transform: 'rotate(-90 392 90)', fill: '#ffc52e', text: 'Höhenunterschied' }),
      sv('text', { x: 14, y: 34, class: 'lbl2', 'text-anchor': 'start', text: 'oben' }), sv('text', { x: 14, y: 154, class: 'lbl2', 'text-anchor': 'start', text: 'unten' }));
    svg.append(sv('path', { d, class: 'pipe-o' }), sv('path', { d, class: 'pipe-i' }));
    const geom = sv('path', { d, fill: 'none' }); svg.append(geom); this.sm = samplePath(geom); geom.remove();
    this.gMask = sv('g'); this.gD = sv('g'); svg.append(this.gMask, this.gD);
    const L = this.sm.L; this.n = Math.round(L / 13); this.sp = L / this.n; this.ps = [];
    for (let i = 0; i < this.n; i++) { const c = sv('circle', { r: 3.1, class: 'drop' }); this.gD.append(c); this.ps.push({ s: i * this.sp, c, alive: true }); }
    this.sWheel = nearestS(this.sm, 320, 80); this.sCut = nearestS(this.sm, 320, 128);
    // Absperrhahn oben
    this.gate = sv('rect', { x: 186, y: 22, width: 8, height: 16, rx: 2, class: 'valve-gate', opacity: 0 });
    this.handle = sv('rect', { x: 178, y: 5, width: 24, height: 7, rx: 3.5, class: 'valve' });
    this.handle.style.transformOrigin = '190px 8.5px'; this.handle.style.transition = 'transform .25s';
    svg.append(this.gate, sv('rect', { x: 188, y: 10, width: 4, height: 12, class: 'valve' }), this.handle);
    // Wasserrad im Fallrohr
    this.wheel = sv('g');
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; this.wheel.append(sv('line', { x1: 320, y1: 80, x2: 320 + 15 * Math.cos(a), y2: 80 + 15 * Math.sin(a), class: 'paddle' })); }
    this.wheel.style.transformOrigin = '320px 80px';
    svg.append(sv('circle', { cx: 320, cy: 80, r: 18, class: 'wheel', 'fill-opacity': .82 }), this.wheel, sv('circle', { cx: 320, cy: 80, r: 3, fill: '#e0b05a' }));
    // Pumpe im Steigrohr
    this.rotor = sv('g', {}, sv('path', { d: 'M70 90l-4 -14a14 14 0 0 1 8 0ZM70 90l14 3.5a14 14 0 0 1 -4 7ZM70 90l-10 10.5a14 14 0 0 1 -4 -7Z', class: 'rotor' }));
    this.rotor.style.transformOrigin = '70px 90px';
    svg.append(sv('circle', { cx: 70, cy: 90, r: 20, class: 'pump' }), this.rotor);
    svg.append(sv('text', { x: 190, y: 50, 'text-anchor': 'middle', class: 'lbl', text: 'Absperrhahn' }), sv('text', { x: 282, y: 84, 'text-anchor': 'end', class: 'lbl', text: 'Wasserrad' }),
      sv('text', { x: 98, y: 86, 'text-anchor': 'start', class: 'lbl', text: 'Pumpe' }), sv('text', { x: 98, y: 100, 'text-anchor': 'start', class: 'lbl2', text: 'hebt das Wasser' }),
      sv('text', { x: 282, y: 98, 'text-anchor': 'end', class: 'lbl2', text: 'Wasser fällt' }));
    this.puddle = sv('ellipse', { cx: 326, cy: 172, rx: 0, ry: 3.5, class: 'puddle' }); svg.append(this.puddle);
    this.gF = sv('g'); svg.append(this.gF);
    this.v = 0; this.vT = cfg.v || 44; this.open = cfg.open !== false; this.isCut = false; this.free = []; this.ang = 0; this.angW = 0; this.wW = 0; this.lost = 0;
    this.setOpen(this.open); this.tick(0);
  }
  setOpen(v) { this.open = v; this.gate.setAttribute('opacity', v ? 0 : 1); this.handle.style.transform = v ? 'none' : 'rotate(90deg)'; }
  cut() {
    if (this.isCut) return; this.isCut = true;
    this.gMask.append(sv('rect', { x: 308, y: 122, width: 24, height: 12, class: 'gapmask' }));
  }
  tick(dt) {
    const sm = this.sm, L = sm.L;
    this.v += ((this.open ? this.vT : 0) - this.v) * Math.min(1, dt * 5);
    const ds = this.v * dt; let near = 0, alive = 0;
    for (const p of this.ps) {
      if (!p.alive) continue;
      const s0 = p.s; let s1 = s0 + ds;
      if (this.isCut && s0 < this.sCut && s1 >= this.sCut) {
        p.alive = false; p.c.setAttribute('visibility', 'hidden');
        const c = sv('circle', { r: 3.1, class: 'drop', cx: 320, cy: 130 }); this.gF.append(c);
        this.free.push({ x: 320 + (Math.random() - .5) * 8, y: 130, vx: (Math.random() - .5) * 46, vy: 20 + Math.random() * 30, c, life: 1 }); this.lost++;
        continue;
      }
      if (s1 >= L) s1 -= L;
      p.s = s1; alive++;
      if (Math.abs(s1 - this.sWheel) < 26) near++;
      const q = at(sm, s1); p.c.setAttribute('cx', q[0].toFixed(1)); p.c.setAttribute('cy', q[1].toFixed(1));
    }
    for (let i = this.free.length - 1; i >= 0; i--) {
      const f = this.free[i]; f.vy += 300 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.life -= dt;
      if (f.y > 171 || f.life <= 0) { f.c.remove(); this.free.splice(i, 1); continue; }
      f.c.setAttribute('cx', f.x.toFixed(1)); f.c.setAttribute('cy', f.y.toFixed(1));
    }
    if (this.isCut) this.puddle.setAttribute('rx', Math.min(30, this.lost * 0.9).toFixed(1));
    this.wW += ((near > 0 ? this.v / 18 : 0) - this.wW) * Math.min(1, dt * 4);
    this.angW += this.wW * dt; this.ang += (this.open && !this.empty ? 4.2 : 0) * dt;
    this.wheel.style.transform = `rotate(${(this.angW * 57.3).toFixed(1)}deg)`;
    this.rotor.style.transform = `rotate(${(this.ang * 57.3).toFixed(1)}deg)`;
    this.empty = this.isCut && alive === 0;
  }
  destroy() { this.svg.remove(); }
}

/* ===== Blick ins Innere: Atomrümpfe und Elektronen ===== */
class Lattice {
  constructor(svg, o) {
    this.o = Object.assign({ mode: 'metal', cols: 5, rows: 3, ionR: 7.5, nE: 12, drive: 60, vib: 0, vth: 34 }, o);
    this.id = 'lat' + (++Lattice.count);
    this.g = sv('g'); svg.append(this.g);
    this.t = 0; this.build();
  }
  rebuild(o) { Object.assign(this.o, o); this.build(); }
  build() {
    const o = this.o, { x, y, w, h } = o, g = this.g;
    while (g.firstChild) g.firstChild.remove();
    g.append(sv('clipPath', { id: this.id }, sv('rect', { x, y, width: w, height: h, rx: 10 })), sv('rect', { x, y, width: w, height: h, rx: 10, class: 'lat-box' + (o.mode === 'ins' ? ' glass-bg' : '') }));
    const inner = sv('g', { 'clip-path': `url(#${this.id})` }); g.append(inner);
    const sx = w / o.cols, sy = h / o.rows; this.ions = []; this.es = [];
    for (let r = 0; r < o.rows; r++) {
      const odd = r % 2 === 1;
      for (let c = 0; c < o.cols + (odd ? 1 : 0); c++) {
        const bx = x + (c + (odd ? 0 : 0.5)) * sx, by = y + (r + 0.5) * sy;
        const hi = sv('circle', { r: o.ionR, class: 'ion-h' });
        const gi = sv('g', { transform: `translate(${bx} ${by})` }, sv('circle', { r: o.ionR, class: 'ion' }), sv('text', { y: 3.6, class: 'ion-t', text: '+' }), hi);
        inner.append(gi);
        this.ions.push({ bx, by, px: bx, py: by, g: gi, hi, h: 0, p1: Math.random() * 6.3, p2: Math.random() * 6.3 });
      }
    }
    const mk = () => { const e = sv('g', { class: 'e' }, sv('circle', { r: 3.2 }), sv('path', { d: 'M-1.7 0H1.7' })); inner.append(e); return e; };
    if (o.mode === 'ins') {
      this.ions.forEach((ion, k) => { for (let j = 0; j < 2; j++) this.es.push({ ion, a: Math.random() * 6.3 + j * Math.PI, w: (2.6 + Math.random() * 1.4) * (k % 2 ? 1 : -1), g: mk() }); });
    } else {
      for (let i = 0; i < o.nE; i++) {
        let ex, ey, tries = 0;
        do { ex = x + Math.random() * w; ey = y + 5 + Math.random() * (h - 10); tries++; } while (tries < 40 && this.ions.some(q => (q.bx - ex) ** 2 + (q.by - ey) ** 2 < (o.ionR + 5) ** 2));
        const a = Math.random() * 6.3; this.es.push({ x: ex, y: ey, vx: Math.cos(a) * o.vth, vy: Math.sin(a) * o.vth, g: mk() });
      }
    }
    this.tick(0);
  }
  tick(dt) {
    const o = this.o, { x, y, w, h } = o; this.t += dt;
    const A = o.vib * 3.2, t = this.t;
    for (const q of this.ions) {
      if (A > 0 || q.moved) { q.px = q.bx + A * Math.sin(17 * t + q.p1); q.py = q.by + A * Math.cos(21 * t + q.p2); q.g.setAttribute('transform', `translate(${q.px.toFixed(1)} ${q.py.toFixed(1)})`); q.moved = A > 0; }
      if (q.h > 0) { q.h = Math.max(0, q.h - dt * 3.5); q.hi.style.opacity = q.h.toFixed(2); }
    }
    if (o.mode === 'ins') {
      const sh = clamp(o.drive / 30, 0, 3.2), r = o.ionR + 4.2;
      for (const e of this.es) { e.a += e.w * dt; e.g.setAttribute('transform', `translate(${(e.ion.px + sh + r * Math.cos(e.a)).toFixed(1)} ${(e.ion.py + r * Math.sin(e.a)).toFixed(1)})`); }
      return;
    }
    const rr = o.ionR + 3.4;
    for (const e of this.es) {
      e.vx += o.drive * dt; e.x += e.vx * dt; e.y += e.vy * dt;
      if (e.y < y + 4) { e.y = y + 4; e.vy = Math.abs(e.vy); } else if (e.y > y + h - 4) { e.y = y + h - 4; e.vy = -Math.abs(e.vy); }
      if (e.x > x + w + 5) e.x -= w + 10; else if (e.x < x - 5) e.x += w + 10;
      for (const q of this.ions) {
        const dx = e.x - q.px, dy = e.y - q.py, d2 = dx * dx + dy * dy;
        if (d2 < rr * rr) {
          const d = Math.sqrt(d2) || 1, nx = dx / d, ny = dy / d, sp = o.vth * (0.6 + 0.8 * Math.random()), ang = Math.atan2(ny, nx) + (Math.random() - 0.5) * 2.2;
          e.x = q.px + nx * rr; e.y = q.py + ny * rr; e.vx = Math.cos(ang) * sp; e.vy = Math.sin(ang) * sp; q.h = 1; break;
        }
      }
      const v = Math.hypot(e.vx, e.vy); if (v > 150) { e.vx *= 150 / v; e.vy *= 150 / v; }
      e.g.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)})`);
    }
  }
  destroy() { this.g.remove(); }
}
Lattice.count = 0;

/* ===== Spannungsverlauf über der Zeit ===== */
class Scope {
  constructor(host, fn) {
    this.fn = fn; this.t = 0; this.hist = [];
    const svg = this.svg = sv('svg', { viewBox: '0 0 420 86', class: 'scope', role: 'img', 'aria-label': 'Zeitlicher Verlauf der Spannung' });
    host.append(svg);
    this.path = sv('path', { class: 'tr' });
    svg.append(sv('line', { x1: 64, y1: 44, x2: 408, y2: 44, class: 'ax' }), sv('line', { x1: 64, y1: 8, x2: 64, y2: 80, class: 'ax' }),
      sv('text', { x: 8, y: 22, class: 'lbl', 'text-anchor': 'start', text: 'Spannung' }), sv('text', { x: 54, y: 48, class: 'lbl2', 'text-anchor': 'end', text: '0' }),
      sv('text', { x: 408, y: 80, class: 'lbl2', 'text-anchor': 'end', text: 'Zeit' }), this.path);
  }
  tick(dt) {
    this.t += dt; this.hist.push(this.t, this.fn());
    while (this.hist.length > 2 && this.hist[0] < this.t - 4) this.hist.splice(0, 2);
    let d = '';
    for (let i = 0; i < this.hist.length; i += 2) d += (d ? 'L' : 'M') + (408 - (this.t - this.hist[i]) / 4 * 344).toFixed(1) + ' ' + (44 - this.hist[i + 1] * 28).toFixed(1);
    this.path.setAttribute('d', d);
  }
  destroy() { this.svg.remove(); }
}