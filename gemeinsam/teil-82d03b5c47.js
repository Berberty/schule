'use strict';/*teil*/

/* ===== Bilder: Erwärmen im Becher, Arbeit und Wärme, drei Transportwege, Treibhauseffekt, CO2 ===== */
const hot = t => mixHex('#5cd2ff', '#ff6a5a', clamp(t, 0, 1));
const flame = (x, y, s = 1) => sv('path', { d: `M${x} ${y}q${-12 * s} ${-14 * s} ${-2 * s} ${-30 * s}q${4 * s} ${10 * s} ${8 * s} ${6 * s}q${10 * s} ${10 * s} ${-6 * s} ${24 * s}z`, class: 'flame' });

/* ---------- Becher erwärmen: Energieportionen zuführen, Temperatur ablesen ---------- */
class Heat {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ m: 1, c: 4 }, o); this.m = o.m; this.c = o.c; this.n = 0; this.used = {}; this.T = 20;
    const W = 420, H = 250, svg = this.svg = stage(host, W, H, 'Becher mit Flüssigkeit auf einer Heizplatte, daneben Thermometer und Energiezähler'); panel(svg, W, H);
    this.liq = sv('rect', { x: 61, width: 118, rx: 2 }); this.lt = tlab(120, 0, '', 't2'); this.hp = sv('rect', { x: 66, y: 206, width: 108, height: 10, rx: 4 });
    svg.append(this.liq, sv('path', { d: 'M58 56V200H182V56', class: 'gbox', style: 'fill:none' }), this.lt, this.hp, sv('rect', { x: 208, y: 52, width: 16, height: 152, rx: 8, class: 'eb-bg' }));
    this.tf = sv('rect', { x: 211, width: 10, rx: 5 }); svg.append(this.tf);
    [20, 60, 100].forEach(T => svg.append(sv('path', { d: `M226 ${this.Y(T)}h6`, class: 'ru-tk' }), tlab(236, this.Y(T) + 4, T + ' °C', 't1', 'start')));
    this.tt = tlab(340, 96, '', 't3'); this.te = tlab(340, 186, '', 't2'); svg.append(tlab(340, 68, 'Temperatur', 't1'), this.tt, tlab(340, 136, 'zugeführte Energie', 't1'), this.te); this.bl = blocks(svg, 309, 146, 4, '#ffc94a');
    if (o.chips === 'm') benchChips(host, 'Menge', [1, 2], this.m, v => v + ' kg Wasser', v => { this.m = v; this.n = 0; });
    if (o.chips === 'c') benchChips(host, 'Stoff', [4, 2], this.c, v => v === 4 ? 'Wasser' : 'Öl', v => { this.c = v; this.n = 0; });
    const row = el('div', { class: 'sc-row' }); benchBtn(row, '+ 40 kJ', () => { if (this.n < 4 && this.tar() < 100) { this.n++; this.glow = 1; this.used[this.m + '-' + this.c] = this.n; } }); benchBtn(row, 'Neu', () => { this.n = 0; }); host.append(row);
    this.glow = 0; this.tick(0);
  }
  Y(T) { return 198 - (T - 20) * 1.7; }
  tar() { return 20 + this.n * 40 / (this.c * this.m); }
  fill() { this.n = 2; this.used = { a: 2, b: 2 }; }
  tick(dt) {
    this.T += (this.tar() - this.T) * Math.min(1, dt * 2.5); this.glow = Math.max(0, this.glow - dt); const h = 60 * this.m, y = this.Y(this.T);
    setAttrs(this.liq, { y: 198 - h, height: h, fill: this.c === 4 ? '#2d6fb5' : '#b8901f' }); setAttrs(this.lt, { y: 198 - h / 2 + 5 }); this.lt.textContent = `${this.m} kg ${this.c === 4 ? 'Wasser' : 'Öl'}`;
    this.hp.setAttribute('fill', mixHex('#3a4258', '#ff6a5a', this.glow)); setAttrs(this.tf, { y: y.toFixed(1), height: (202 - y).toFixed(1), fill: hot((this.T - 20) / 80) });
    this.tt.textContent = Math.round(this.T) + ' °C'; this.te.textContent = this.n * 40 + ' kJ'; this.bl(this.n);
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Zwei Wege, die innere Energie zu erhöhen: Arbeit (reiben) oder Wärme (Herdplatte) ---------- */
class Ways {
  constructor(host, o = {}) {
    this.m = o.m || null; const W = 420, H = 236, svg = this.svg = stage(host, W, H, 'Ein Metallklotz wird durch Reiben oder auf einer Herdplatte erwärmt'); panel(svg, W, H);
    this.pl = sv('rect', { x: 120, y: 172, width: 160, height: 12, rx: 5 }); this.bk = sv('rect', { x: 150, y: 122, width: 100, height: 50, rx: 5, stroke: '#0d1630', 'stroke-width': 1.6 });
    this.pad = sv('g', {}, sv('rect', { x: -26, y: 100, width: 52, height: 22, rx: 5, fill: '#e9c98f', stroke: '#5a3414', 'stroke-width': 1.6 }), sv('path', { d: 'M-40 90H40M-40 90l8 -5M-40 90l8 5M40 90l-8 -5M40 90l-8 5', class: 'cpl', 'stroke-width': 2 }));
    this.wv = sv('g', {}, [170, 200, 230].map(x => sv('path', { d: `M${x} 196q-6 6 0 12t0 12`, class: 'wv' })));
    this.lab = tlab(200, 58, '', 't3'); this.sub = tlab(200, 78, '', 't1'); this.tt = tlab(340, 150, '', 't3');
    svg.append(sv('path', { d: 'M60 184H340', class: 'gnd' }), this.pl, this.bk, this.pad, this.wv, this.lab, this.sub, tlab(340, 122, 'Temperatur', 't1'), this.tt, tlab(200, 152, 'Metallklotz', 'crate-t'));
    this.seen = {}; if (this.m) this.seen[this.m] = 1; if (!o.fix) benchChips(host, 'Weg', ['reiben', 'Herdplatte'], this.m, v => v, v => { this.m = v; this.T = 20; this.seen[v] = 1; });
    this.T = 20; this.t = 0; this.tick(0);
  }
  fill() { this.seen = { a: 1, b: 1 }; }
  tick(dt) {
    this.t += dt; if (this.m) this.T = Math.min(60, this.T + dt * 8); const m = this.m;
    this.pad.style.opacity = m === 'reiben' ? 1 : 0; this.pad.setAttribute('transform', `translate(${(200 + 30 * Math.sin(this.t * 7)).toFixed(1)} 0)`);
    this.wv.style.opacity = m === 'Herdplatte' ? 1 : 0; this.pl.setAttribute('fill', m === 'Herdplatte' ? '#ff6a5a' : '#3a4258'); this.bk.setAttribute('fill', mixHex('#8f9cc0', '#ff8a7a', (this.T - 20) / 40));
    this.lab.textContent = m === 'reiben' ? 'Arbeit' : m === 'Herdplatte' ? 'Wärme' : ''; this.sub.textContent = m === 'reiben' ? 'Eine Kraft wirkt längs eines Weges.' : m === 'Herdplatte' ? 'Energie strömt von heiß nach kalt.' : 'Wähle einen Weg.';
    this.tt.textContent = Math.round(this.T) + ' °C';
  }
  destroy() { this.svg.remove(); }
}

/* ---------- Wärmeleitung, Konvektion, Wärmestrahlung ---------- */
class Trans {
  constructor(host, o = {}) {
    this.m = o.m || 'Leitung'; const W = 420, H = 240, svg = this.svg = stage(host, W, H, 'Drei Wege des Wärmetransports'); panel(svg, W, H);
    const A = this.gA = sv('g'), B = this.gB = sv('g'), C = this.gC = sv('g'); svg.append(A, B, C); this.cap = tlab(210, 226, '', 't2'); svg.append(this.cap);
    A.append(sv('rect', { x: 96, y: 96, width: 270, height: 30, rx: 6, fill: '#3a4258', stroke: '#c8d2ea', 'stroke-width': 1.5 }), flame(80, 150, 1.5), tlab(231, 80, 'Metallstab', 't1'));
    this.ap = []; for (let k = 0; k < 13; k++) { const c = sv('circle', { r: 7, class: 'gp' }); A.append(c); this.ap.push(c); }
    B.append(sv('path', { d: 'M130 56V182H290V56', class: 'gbox', fill: '#12305e' }), flame(213, 212, 0.9), tlab(210, 44, 'Wasser im Topf', 't1'));
    this.bp = []; for (let k = 0; k < 18; k++) { const c = sv('circle', { r: 6, class: 'gp' }); B.append(c); this.bp.push(c); }
    C.append(sv('circle', { cx: 70, cy: 110, r: 34, fill: '#ffd75e' }), tlab(70, 166, 'Sonne', 't1'), sv('circle', { cx: 356, cy: 110, r: 22, fill: '#2d6fb5', stroke: '#6fe3b0', 'stroke-width': 3 }), tlab(356, 154, 'Erde', 't1'), tlab(214, 62, 'leerer Weltraum', 't1'));
    this.cp = []; for (let k = 0; k < 6; k++) { const g = sv('path', { d: 'M-14 0q2 -7 4 0t4 0t4 0t4 0t4 0', class: 'wv' }); C.append(g); this.cp.push(g); }
    this.seen = { [this.m]: 1 }; if (!o.fix) benchChips(host, 'Weg', ['Leitung', 'Konvektion', 'Strahlung'], this.m, v => v, v => { this.m = v; this.seen[v] = 1; this.t = 0; });
    this.t = 0; this.tick(0);
  }
  fill() { this.seen = { a: 1, b: 1, c: 1 }; }
  tick(dt) {
    this.t += dt; const m = this.m, t = this.t; this.gA.style.display = m === 'Leitung' ? '' : 'none'; this.gB.style.display = m === 'Konvektion' ? '' : 'none'; this.gC.style.display = m === 'Strahlung' ? '' : 'none';
    const front = (t % 9) / 6 * 13;
    this.ap.forEach((c, k) => { const h = clamp((front - k) / 3, 0, 1), a = 1 + 4 * h; setAttrs(c, { cx: (112 + k * 20 + a * Math.sin(t * 13 + k * 1.7)).toFixed(1), cy: (111 + a * Math.cos(t * 11 + k)).toFixed(1), fill: hot(h) }); });
    this.bp.forEach((c, k) => { const side = k % 2 ? 1 : -1, ph = t * 0.9 + k * 0.7, cx = 210 + side * 38, x = cx - side * 30 * Math.cos(ph), y = 120 - 50 * Math.sin(ph); setAttrs(c, { cx: x.toFixed(1), cy: y.toFixed(1), fill: hot(0.5 + 0.5 * Math.cos(ph) * 1) }); });
    this.cp.forEach((g, k) => { const u = ((t * 0.28 + k / 6) % 1); g.setAttribute('transform', `translate(${(112 + u * 214).toFixed(1)} ${92 + (k % 3) * 18})`); });
    this.cap.textContent = m === 'Leitung' ? 'Wärmeleitung: Teilchen stoßen ihre Nachbarn an.' : m === 'Konvektion' ? 'Konvektion: Warmes Wasser steigt auf, kühles sinkt.' : 'Wärmestrahlung: Sie braucht keinen Stoff.';
  }
  destroy() { this.svg.remove(); }
}