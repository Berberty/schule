'use strict';/*teil*/

/* ---------- Zeichen (Kasten etwa 40 × 40 um den Nullpunkt) ---------- */
const IC = {
  schein: (g, c) => g.append(sv('rect', { x: -17, y: -10, width: 34, height: 20, rx: 2.5, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: 0, cy: 0, r: 5, fill: 'none', stroke: c, 'stroke-width': 1.8 }), wl('M-12 -5h4M8 5h4', c, 1.8)),
  muenze: (g, c) => g.append(sv('circle', { r: 13, fill: '#c23b2a', stroke: WC.gelb, 'stroke-width': 2.4 }), sv('circle', { r: 8.5, fill: 'none', stroke: WC.gelb, 'stroke-width': 1.2, opacity: .7 }), wt(0, 5, '€', 't2')),
  karte: (g, c) => g.append(sv('rect', { x: -17, y: -11, width: 34, height: 22, rx: 3, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -12, y: -5, width: 8, height: 6, rx: 1.2, fill: WC.gelb }), wl('M-12 6h18', c, 1.8)),
  handy: (g, c) => g.append(sv('rect', { x: -10, y: -17, width: 20, height: 34, rx: 4, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -7, y: -12, width: 14, height: 22, rx: 1, fill: c, opacity: .25 }), sv('circle', { cx: 0, cy: 13.5, r: 1.6, fill: c })),
  haus: (g, c) => g.append(wl('M-16 -2L0 -16L16 -2', c, 2.4), sv('path', { d: 'M-12 -4V15H12V-4', fill: '#161616', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }), sv('rect', { x: -4, y: 4, width: 8, height: 11, fill: c, opacity: .55 })),
  brot: (g, c) => g.append(sv('path', { d: 'M-16 4C-16 -10 16 -10 16 4V12H-16Z', fill: '#161616', stroke: WC.orange, 'stroke-width': 2 }), wl('M-8 -4l3 5M0 -6l3 5M8 -4l3 5', '#c23b2a', 1.6)),
  shirt: (g, c) => g.append(sv('path', { d: 'M-8 -15L-18 -8L-13 0L-9 -3V15H9V-3L13 0L18 -8L8 -15Q0 -9 -8 -15Z', fill: '#161616', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' })),
  kopfhoerer: (g, c) => g.append(wl('M-13 4V-2A13 13 0 0 1 13 -2V4', c, 2.6), sv('rect', { x: -17, y: 1, width: 8, height: 13, rx: 3, fill: c }), sv('rect', { x: 9, y: 1, width: 8, height: 13, rx: 3, fill: c })),
  fahrrad: (g, c) => g.append(sv('circle', { cx: -10, cy: 6, r: 8, fill: 'none', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: 11, cy: 6, r: 8, fill: 'none', stroke: c, 'stroke-width': 2 }), wl('M-10 6L-3 -6H8L1 6H-10M1 6L-3 -6M8 -6L11 6M-3 -6l-1 -4h-4M8 -6l-1 -5h4', c, 2)),
  auto: (g, c) => g.append(sv('path', { d: 'M-18 6V0L-12 -2L-7 -10H7L12 -2L18 0V6Z', fill: '#161616', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('circle', { cx: -9, cy: 7, r: 4.5, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: 9, cy: 7, r: 4.5, fill: '#161616', stroke: c, 'stroke-width': 2 })),
  fabrik: (g, c) => g.append(sv('path', { d: 'M-18 15V-2L-8 -8V-2L2 -8V-2L10 -6V15Z', fill: '#161616', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('rect', { x: 11, y: -16, width: 6, height: 31, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -13, y: 4, width: 5, height: 5, fill: WC.gelb }), sv('rect', { x: -3, y: 4, width: 5, height: 5, fill: WC.gelb })),
  laden: (g, c) => g.append(sv('path', { d: 'M-17 -6H17L14 -15H-14Z', fill: c, opacity: .5 }), sv('rect', { x: -15, y: -6, width: 30, height: 21, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -10, y: 1, width: 9, height: 14, fill: c, opacity: .45 }), sv('rect', { x: 3, y: 1, width: 8, height: 7, fill: 'none', stroke: c, 'stroke-width': 1.6 })),
  paragraf: (g, c) => g.append(wt(0, 12, '§', 't3')),
  waage: (g, c) => g.append(wl('M0 -16V14M-10 14H10M-16 -10H16', c, 2.2), wl('M-16 -10L-21 2H-11ZM16 -10L11 2H21Z', c, 1.8, c + '55'), sv('circle', { cy: -17, r: 2.4, fill: WC.gelb })),
  vertrag: (g, c) => g.append(sv('path', { d: 'M-13 -17H7L13 -11V17H-13Z', fill: '#161616', stroke: c, 'stroke-width': 1.6 }), wl('M-8 -9H6M-8 -3H8M-8 3H4', '#f4ead2', 1.6), wl('M-8 11q3 -5 6 0t6 0', '#161616', 1.8)),
  schluessel: (g, c) => g.append(sv('circle', { cx: -8, cy: -6, r: 8, fill: 'none', stroke: c, 'stroke-width': 3 }), wl('M-2 0L14 16M8 10l-4 4M12 14l-3 3', c, 3)),
  paket: (g, c) => g.append(sv('path', { d: 'M-15 -6L0 -14L15 -6V12L0 18L-15 12Z', fill: '#161616', stroke: '#c23b2a', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }), wl('M-15 -6L0 2L15 -6M0 2V18', '#c23b2a', 1.6)),
  uhr: (g, c) => g.append(sv('circle', { r: 15, fill: '#161616', stroke: c, 'stroke-width': 2.2 }), wl('M0 -9V0L7 5', c, 2.2)),
  schwein: (g, c) => g.append(sv('ellipse', { cx: -1, cy: 2, rx: 15, ry: 11, fill: c, opacity: .35, stroke: c, 'stroke-width': 2 }), sv('rect', { x: 13, y: -1, width: 5, height: 7, rx: 2, fill: c }), wl('M-6 -8h8', WC.ink, 2.2), wl('M-9 12v5M6 12v5', c, 2.4)),
  baum: (g, c) => g.append(wl('M0 16V2M0 8l-5 -5', '#f4ead2', 2.6), sv('circle', { cx: -6, cy: -4, r: 8, fill: '#161616' }), sv('circle', { cx: 6, cy: -5, r: 8, fill: '#161616' }), sv('circle', { cx: 0, cy: -12, r: 8, fill: '#161616' })),
  zahnrad: (g, c) => { const z = sv('g'); for (let k = 0; k < 8; k++) z.append(sv('rect', { x: -3, y: -17, width: 6, height: 8, rx: 1, fill: c, transform: `rotate(${k * 45})` })); z.append(sv('circle', { r: 11, fill: c }), sv('circle', { r: 4.5, fill: '#161616' })); g.append(z); },
  lkw: (g, c) => g.append(sv('rect', { x: -18, y: -10, width: 22, height: 16, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('path', { d: 'M4 -4H12L17 2V6H4Z', fill: '#161616', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('circle', { cx: -10, cy: 8, r: 4, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: 10, cy: 8, r: 4, fill: '#161616', stroke: c, 'stroke-width': 2 })),
  megafon: (g, c) => g.append(sv('path', { d: 'M-14 -5H-6L10 -14V14L-6 5H-14Z', fill: c, opacity: .45, stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }), wl('M14 -6q4 6 0 12M17 -10q7 10 0 20', WC.gelb, 1.8)),
  ausweis: (g, c) => g.append(sv('rect', { x: -17, y: -12, width: 34, height: 24, rx: 3, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: -8, cy: -2, r: 4.5, fill: c, opacity: .6 }), wl('M-14 8q6 -6 12 0M2 -5h10M2 1h10M2 7h7', c, 1.6)),
  kamera: (g, c) => g.append(sv('rect', { x: -17, y: -9, width: 34, height: 23, rx: 3, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('path', { d: 'M-6 -9L-3 -14H5L8 -9', fill: 'none', stroke: c, 'stroke-width': 2 }), sv('circle', { cy: 2, r: 7, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('circle', { cx: 12, cy: -4, r: 1.8, fill: WC.gelb })),
  pc: (g, c) => g.append(sv('rect', { x: -17, y: -14, width: 34, height: 22, rx: 2, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -13, y: -10, width: 26, height: 14, fill: c, opacity: .22 }), wl('M-6 14H6M0 8V14', c, 2)),
  bank: (g, c) => g.append(sv('path', { d: 'M-18 -6L0 -16L18 -6Z', fill: c, opacity: .5, stroke: c, 'stroke-width': 1.8, 'stroke-linejoin': 'round' }), wl('M-12 -4V10M-4 -4V10M4 -4V10M12 -4V10M-18 13H18', c, 2.6)),
  hammer: (g, c) => g.append(sv('rect', { x: -14, y: -14, width: 18, height: 10, rx: 2, fill: '#161616', stroke: '#c23b2a', 'stroke-width': 1.6, transform: 'rotate(-35 -5 -9)' }), wl('M-1 -6L14 12', '#c23b2a', 3), sv('rect', { x: -2, y: 12, width: 20, height: 5, rx: 1.5, fill: '#161616' })),
  blaulicht: (g, c) => g.append(sv('path', { d: 'M-9 10V0A9 9 0 0 1 9 0V10Z', fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('rect', { x: -13, y: 10, width: 26, height: 5, rx: 1.5, fill: c }), wl('M-15 -10l4 4M15 -10l-4 4M0 -17v5', '#161616', 2)),
  euro: (g, c) => g.append(wt(0, 10, '€', 't3')),
  kurve: (g, c) => g.append(wl('M-16 -16V15H17', c, 2), wl('M-12 9L-4 1L3 5L14 -10', WC.gruen, 2.6)),
  stern: (g, c) => g.append(sv('path', { d: 'M0 -15L4.4 -5L15 -4.6L6.8 2.3L9.3 13L0 7.2L-9.3 13L-6.8 2.3L-15 -4.6L-4.4 -5Z', fill: WC.gelb })),
  haken: (g, c) => g.append(sv('circle', { r: 14, fill: WC.gruen, opacity: .25 }), wl('M-7 0l5 5l9 -10', WC.gruen, 3)),
  kreuz: (g, c) => g.append(sv('circle', { r: 14, fill: WC.rot, opacity: .25 }), wl('M-6 -6l12 12M6 -6l-12 12', WC.rot, 3)),
  globus: (g, c) => g.append(sv('circle', { r: 15, fill: '#161616', stroke: c, 'stroke-width': 2 }), sv('path', { d: 'M-9 -6q5 -4 9 1q-2 6 -8 4zM2 4q6 -2 9 3q-4 5 -9 2z', fill: '#161616' })),
  pizza: (g, c) => g.append(sv('path', { d: 'M-15 -12Q0 -20 15 -12L0 16Z', fill: '#c23b2a', stroke: '#161616', 'stroke-width': 2, 'stroke-linejoin': 'round' }), sv('circle', { cx: -4, cy: -6, r: 2.6, fill: '#c23b2a' }), sv('circle', { cx: 4, cy: -2, r: 2.6, fill: '#c23b2a' }), sv('circle', { cx: 0, cy: 5, r: 2.2, fill: '#c23b2a' })),
  ticket: (g, c) => g.append(sv('path', { d: 'M-17 -9H17V-3A3 3 0 0 0 17 3V9H-17V3A3 3 0 0 0 -17 -3Z', fill: '#161616', stroke: WC.lila, 'stroke-width': 2 }), wl('M5 -9V9', WC.lila, 1.4, 'none'), wt(-6, 4, 'KINO', 't1')),
  konsole: (g, c) => g.append(sv('path', { d: 'M-16 -6Q-18 10 -10 10L-5 4H5L10 10Q18 10 16 -6Q14 -10 8 -10H-8Q-14 -10 -16 -6Z', fill: '#161616', stroke: c, 'stroke-width': 2 }), wl('M-10 -3h6M-7 -6v6', c, 1.8), sv('circle', { cx: 8, cy: -3, r: 1.8, fill: WC.gelb }), sv('circle', { cx: 11, cy: 0, r: 1.8, fill: WC.rot })),
  blatt: (g, c) => g.append(sv('path', { d: 'M-12 12Q-14 -12 12 -14Q14 10 -12 12Z', fill: '#161616' }), wl('M-12 12L8 -8', '#161616', 1.6)),
  hand: null
};
function ikon(svg, name, x, y, s = 1, c = WC.ink) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${s})` }); if (IC[name]) IC[name](g, c); svg.append(g); return g; }

/* ---------- Markt: Nachfrage- und Angebotskurve; Preis wählen ---------- */
class Markt {
  constructor(host, o = {}) {
    this.o = o = Object.assign({ preise: [1, 2, 3, 4, 5], N: p => 120 - 20 * p, A: p => 20 * p, ware: 'Kugeln Eis', einheit: '€', mmax: 120, pmax: 6 }, o);
    this.seen = {}; this.p = null; this.dN = 0; this.dN0 = 0; this.t = 0;
    const W = 420, H = 308, svg = this.svg = stage(host, W, H, o.alt || 'Preis-Mengen-Diagramm mit Nachfrage- und Angebotskurve'); panel(svg, W, H);
    this.X = m => 56 + m / o.mmax * 300; this.Y = p => 256 - p / o.pmax * 200;
    for (let p = 1; p <= o.pmax; p++) { svg.append(wl(`M56 ${this.Y(p)}H356`, '#161616', 1), wt(48, this.Y(p) + 4, p + '', 't1', 'end')); }
    for (let m = 20; m <= o.mmax; m += 20) svg.append(wt(this.X(m), 272, m + '', 't1'));
    svg.append(wl('M56 256H362M56 256V50', WC.ink2, 2), wt(60, 46, 'Preis in ' + o.einheit, 't1', 'start'), wt(360, 290, 'Menge (' + o.ware + ')', 't1', 'end'));
    this.cN = wl('', WC.blau, 3); this.cA = wl('', WC.orange, 3); svg.append(this.cN, this.cA);
    this.lN = wt(0, 0, 'Nachfrage', 't2', 'start'); this.lA = wt(0, 0, 'Angebot', 't2', 'start'); this.lN.style.fill = WC.blau; this.lA.style.fill = WC.orange; svg.append(this.lN, this.lA);
    this.g = sv('g'); svg.append(this.g); this.rd = wt(210, 28, o.start || 'Wähle einen Preis.', 't2'); svg.append(this.rd);
    benchChips(host, 'Preis', o.preise, -1, p => de(p, Number.isInteger(p) ? 0 : 2) + ' ' + o.einheit, p => { this.p = p; this.seen['p' + p] = 1; this.mark(); });
    if (o.shift) benchChips(host, 'Ereignis', [0, 1], 0, v => v ? o.shift.t : 'wie vorher', v => { this.dN0 = this.dN; this.dN1 = v ? o.shift.d : 0; this.tt = 0; this.seen[v ? 'shift' : 'base'] = 1; });
    this.curves(); this.mark();
  }
  nf(p) { return this.o.N(p) + this.dN; }
  curves() {
    const o = this.o, ptsN = [], ptsA = [];
    for (let p = 0.2; p <= o.pmax - 0.2; p += 0.1) { const n = this.nf(p), a = o.A(p); if (n >= 0 && n <= o.mmax) ptsN.push(`${this.X(n).toFixed(1)} ${this.Y(p).toFixed(1)}`); if (a >= 0 && a <= o.mmax) ptsA.push(`${this.X(a).toFixed(1)} ${this.Y(p).toFixed(1)}`); }
    this.cN.setAttribute('d', 'M' + ptsN.join('L')); this.cA.setAttribute('d', 'M' + ptsA.join('L'));
    /* Namen zwischen zwei Gitterlinien, rechts neben den Kurven */
    this.lN.setAttribute('x', Math.min(this.X(this.nf(.4)) + 11, 346)); this.lN.setAttribute('y', this.Y(.4));
    this.lA.setAttribute('x', Math.min(this.X(o.A(o.pmax - .35)) + 10, 352)); this.lA.setAttribute('y', this.Y(o.pmax - .7));
  }
  mark() {
    this.g.innerHTML = ''; if (this.p == null) return; const p = this.p, n = this.nf(p), a = this.o.A(p), y = this.Y(p);
    this.g.append(wl(`M56 ${y}H356`, WC.gelb, 1.6), sv('circle', { cx: this.X(n), cy: y, r: 6, fill: WC.blau }), sv('circle', { cx: this.X(a), cy: y, r: 6, fill: WC.orange }));
    if (Math.abs(n - a) > 0.5) { const x1 = this.X(Math.min(n, a)), x2 = this.X(Math.max(n, a)); this.g.append(wl(`M${x1} ${y - 14}H${x2}`, n > a ? WC.blau : WC.orange, 5)); }
    const w = this.o.ware, d = Math.round(Math.abs(n - a));
    this.rd.innerHTML = Math.abs(n - a) < 0.5 ? `Gleichgewicht: ${Math.round(n)} ${w} werden verkauft.` : n > a ? `Gefragt ${Math.round(n)}, angeboten ${Math.round(a)}: es fehlen ${d}.` : `Angeboten ${Math.round(a)}, gefragt ${Math.round(n)}: ${d} bleiben übrig.`;
    if (Math.abs(n - a) < 0.5) this.seen.gg = 1;
  }
  fill() { this.all = 1; }
  tick(dt) { if (this.dN1 == null) return; this.tt = Math.min(1, this.tt + dt * 1.2); this.dN = this.dN0 + (this.dN1 - this.dN0) * ease(this.tt); this.curves(); this.mark(); if (this.tt >= 1) this.dN1 = null; }
}

/* ---------- Alter: Zeitstrahl mit Stufen (Geschäftsfähigkeit, Deliktsfähigkeit, Strafmündigkeit) ---------- */
const ALTER = {
  geschaeft: { titel: 'Geschäftsfähigkeit (BGB)', zonen: [[0, 7, 'geschäftsunfähig', '#c23b2a'], [7, 18, 'beschränkt geschäftsfähig', '#8a7660'], [18, 22, 'voll geschäftsfähig', '#161616']],
    txt: a => a < 7 ? 'Verträge sind nichtig, auch mit Geld der Eltern.' : a < 18 ? 'Die Eltern entscheiden, außer bei Taschengeld und Geschenken.' : 'Verträge gelten ohne Zustimmung.' },
  delikt: { titel: 'Deliktsfähigkeit (BGB)', zonen: [[0, 7, 'nicht deliktsfähig', '#c23b2a'], [7, 18, 'bedingt deliktsfähig', '#8a7660'], [18, 22, 'voll deliktsfähig', '#161616']],
    txt: a => a < 7 ? 'Haftet nicht für Schäden.' : a < 10 ? 'Haftet bedingt; im Straßenverkehr (Auto, Bahn) noch nicht.' : a < 18 ? 'Haftet, wenn die Einsicht in die Folgen da war.' : 'Haftet voll für Schäden.' },
  straf: { titel: 'Strafmündigkeit (StGB, JGG)', zonen: [[0, 14, 'Kind: strafunmündig', '#c23b2a'], [14, 18, 'Jugendlicher', '#8a7660'], [18, 21, 'Heranwachsender', '#54452f'], [21, 25, 'Erwachsener', '#161616']],
    txt: a => a < 14 ? 'Keine Strafe; das Jugendamt kann helfen.' : a < 18 ? 'Jugendstrafrecht: Erziehung steht im Vordergrund.' : a < 21 ? 'Jugend- oder Erwachsenenstrafrecht, je nach Reife.' : 'Erwachsenenstrafrecht.' }
};
class Alter {
  constructor(host, o = {}) {
    this.o = o; const A = this.A = ALTER[o.art || 'geschaeft']; this.seen = {}; this.a = null; this.x = 0; this.xt = 0;
    const W = 420, H = 210, svg = this.svg = stage(host, W, H, o.alt || A.titel + ' nach dem Lebensalter'); panel(svg, W, H);
    const bis = A.zonen[A.zonen.length - 1][1]; this.X = a => 24 + a / bis * 372; svg.append(wt(W / 2, 30, A.titel, 't2'));
    A.zonen.forEach(([a, b, t, c], i) => { svg.append(sv('rect', { x: this.X(a), y: 96, width: this.X(b) - this.X(a), height: 26, fill: c, opacity: .85 })); const lx = Math.min((this.X(a) + this.X(b)) / 2, 405 - t.length * 3.2); const lab = wt(lx, i % 2 ? 142 : 67, t, 't1'); if (b - a < 4) svg.append(wl(`M${lx} 72V96`, WC.ink2, 1.5)); svg.append(lab); });
    [0, 7, 10, 14, 18, 21].forEach(a => svg.append(wl(`M${this.X(a)} 122v6`, WC.ink2, 1.5), wt(this.X(a), 160, a + '', 't1')));
    svg.append(wt(404, 175, 'Jahre', 't1', 'end'));
    this.pin = sv('g', { style: 'opacity:0' }, sv('path', { d: 'M0 0L-7 -12A9 9 0 1 1 7 -12Z', fill: WC.gelb }), sv('circle', { cy: -15, r: 3.5, fill: '#161616' })); svg.append(this.pin);
    this.rd = wt(W / 2, 192, 'Wähle ein Alter.', 't2'); svg.append(this.rd);
    benchChips(host, 'Alter', o.alter || [5, 8, 12, 15, 17, 19], -1, a => a + ' Jahre', a => { this.a = a; this.xt = this.X(a + 0.5); this.seen['a' + a] = 1; this.rd.textContent = A.txt(a); this.pin.style.opacity = 1; });
  }
  fill() { this.all = 1; }
  tick(dt) { if (this.a == null) return; if (!this.x) this.x = this.xt; this.x += (this.xt - this.x) * Math.min(1, dt * 8); this.pin.setAttribute('transform', `translate(${this.x} 96)`); }
}

/* ---------- Bilanz: Aktiva und Passiva als Säulen; Geschäftsfälle buchen ---------- */
class Bilanz {
  constructor(host, o) {
    this.o = o; this.seen = {}; this.akt = o.akt.map(a => a.slice()); this.pas = o.pas.map(a => a.slice()); this.done = {};
    const W = 420, H = 308, svg = this.svg = stage(host, W, H, o.alt || 'Bilanz: links Aktiva, rechts Passiva'); panel(svg, W, H);
    svg.append(wt(120, 30, 'Aktiva · Vermögen', 't2'), wt(300, 30, 'Passiva · Kapital', 't2'), wl('M210 40V268M40 44H380', WC.ink2, 2));
    this.g = sv('g'); svg.append(this.g); this.sum = wt(210, 290, '', 't2'); svg.append(this.sum);
    this.cur = { a: this.akt.map(a => a[1]), p: this.pas.map(a => a[1]) }; this.tgt = { a: this.cur.a.slice(), p: this.cur.p.slice() };
    if (o.faelle) benchChips(host, 'Buchen', o.faelle.map((_, i) => i), -1, i => o.faelle[i].t, i => { if (this.done[i]) return; this.done[i] = 1; this.seen['f' + i] = 1; const f = o.faelle[i]; Object.entries(f.a || {}).forEach(([k, v]) => this.tgt.a[this.akt.findIndex(x => x[0] === k)] += v); Object.entries(f.p || {}).forEach(([k, v]) => this.tgt.p[this.pas.findIndex(x => x[0] === k)] += v); if (f.msg) this.msg = f.msg; });
    this.draw();
  }
  draw() {
    const cA = ['#161616', '#161616', '#161616', '#161616'], cP = ['#161616', '#c23b2a', '#c23b2a'], tot = Math.max(this.tgt.a.reduce((s, v) => s + v, 0), this.cur.a.reduce((s, v) => s + v, 0)), sc = 200 / Math.max(this.o.max || 0, tot);
    this.g.innerHTML = ''; const col = (vals, names, x, cs) => { let y = 52; vals.forEach((v, i) => { const h = Math.max(0, v * sc); if (h < 0.5) return; this.g.append(sv('rect', { x, y, width: 150, height: h, fill: cs[i % cs.length], stroke: WC.card, 'stroke-width': 1.5 })); if (h > 15) this.g.append(wt(x + 75, y + h / 2 + 5, names[i] + ' ' + eur(Math.round(v)).replace(' €', '') + (this.o.einh || ' €'), 't1 hell')); y += h; }); };
    col(this.cur.a, this.akt.map(a => a[0]), 45, cA); col(this.cur.p, this.pas.map(a => a[0]), 225, cP);
    const sa = Math.round(this.cur.a.reduce((s, v) => s + v, 0)), sp = Math.round(this.cur.p.reduce((s, v) => s + v, 0));
    this.sum.textContent = this.msg ? this.msg : `Summe Aktiva ${sa} = Summe Passiva ${sp}` + (this.o.einh || ' €');
  }
  fill() { this.all = 1; }
  tick(dt) { let ch = 0; ['a', 'p'].forEach(k => this.cur[k].forEach((v, i) => { const d = this.tgt[k][i] - v; if (Math.abs(d) > 0.05) { this.cur[k][i] += d * Math.min(1, dt * 4); ch = 1; } else this.cur[k][i] = this.tgt[k][i]; })); if (ch) this.draw(); }
}

/* ---------- Ablauf: Kette von Schritten; ein Punkt wandert weiter ---------- */
class Ablauf {
  constructor(host, o) {
    this.o = o; this.seen = {}; this.i = 0; this.p = 0; this.t = 0;
    const n = o.schritte.length, W = 420, two = n > 4, H = two ? 250 : 170, svg = this.svg = stage(host, W, H, o.alt || o.schritte.map(s => s.t.replace(/\|/g, ' ')).join(', ')); panel(svg, W, H);
    if (o.titel) svg.append(wt(W / 2, 28, o.titel, 't2'));
    const per = two ? Math.ceil(n / 2) : n, bw = Math.min(96, (W - 30 - (per - 1) * 16) / per);
    this.pos = o.schritte.map((s, i) => { const r = two ? Math.floor(i / per) : 0, k = two && r === 1 ? per - 1 - (i - per) : i; return { x: 15 + bw / 2 + k * (bw + 16) + (W - 30 - per * bw - (per - 1) * 16) / 2, y: (o.titel ? 56 : 40) + r * 100 + 38 }; });
    this.pos.forEach((p, i) => { if (i) { const q = this.pos[i - 1]; svg.append(q.y === p.y ? wl(`M${q.x + (p.x > q.x ? 1 : -1) * (bw / 2 + 2)} ${p.y}H${p.x - (p.x > q.x ? 1 : -1) * (bw / 2 + 4)}`, WC.ink2, 2) : wl(`M${q.x} ${q.y + 42}V${p.y - 42}`, WC.ink2, 2)); } });
    this.b = o.schritte.map((s, i) => { const p = this.pos[i], g = sv('g', { transform: `translate(${p.x} ${p.y})` }), r = sv('rect', { x: -bw / 2, y: -40, width: bw, height: 82, rx: 10, fill: 'url(#wg-tisch)', stroke: WC.line, 'stroke-width': 1.4 }); g.append(r); const z3 = s.t.split('|').length > 2; ikon(g, s.ic, 0, z3 ? -19 : -14, 0.95, s.c || WC.ink); s.t.split('|').forEach((z, k, a) => g.append(wt(0, z3 ? 10 + k * 12 : 22 + k * 14 - (a.length - 1) * 4, z, 't1'))); g.append(sv('circle', { cx: -bw / 2 + 8, cy: -38, r: 10, fill: '#161616', stroke: WC.ink2 }), wt(-bw / 2 + 8, -34, i + 1 + '', 't1 hell')); svg.append(g); return r; });
    this.dot = sv('circle', { r: 7, fill: WC.gelb }); svg.append(this.dot);
    const row = el('div', { class: 'sc-row' }); this.btn = benchBtn(row, o.knopf || 'Nächster Schritt', () => this.step()); benchBtn(row, 'Von vorn', () => { this.i = 0; this.p = 0; this.mark(); }); host.append(row);
    if (o.cap) host.append(el('p', { class: 'sc-cap', html: o.cap }));
    this.mark();
  }
  step() { if (this.i < this.o.schritte.length - 1) { this.i++; this.p = 0; this.seen['s' + this.i] = 1; if (this.i === this.o.schritte.length - 1) this.seen.ende = 1; this.mark(); } }
  mark() { this.b.forEach((r, k) => { r.setAttribute('stroke', k === this.i ? WC.gelb : k < this.i ? WC.gruen : WC.line); r.setAttribute('stroke-width', k === this.i ? 3 : 1.4); }); }
  fill() { this.all = 1; this.i = this.o.schritte.length - 1; this.mark(); }
  tick(dt) { this.p = Math.min(1, this.p + dt * 2); const a = this.pos[Math.max(0, this.i - 1)], b = this.pos[this.i], e = ease(this.p); this.dot.setAttribute('cx', a.x + (b.x - a.x) * e); this.dot.setAttribute('cy', a.y - 50 + (b.y - a.y) * e); }
}

/* ---------- Kalkulation: Kosten je Stück sinken mit der Menge ---------- */
class Kalk {
  constructor(host, o) {
    this.o = o; this.seen = {}; this.m = null; this.h = { f: 0, v: 0, g: 0 };
    const W = 420, H = 260, svg = this.svg = stage(host, W, H, o.alt || 'Preis je Stück: Anteil der festen Kosten, Material und Gewinn'); panel(svg, W, H);
    this.sc = 176 / Math.max(o.preis, o.fix / Math.min(...o.mengen) + o.var); svg.append(wl('M150 226H270', WC.ink2, 2), wt(210, 243, 'ein Stück', 't1'));
    svg.append(wl(`M140 ${226 - o.preis * this.sc}H290`, WC.gelb, 1.6, 'none'), wt(298, 230 - o.preis * this.sc, 'Preis ' + eur(o.preis), 't2', 'start'));
    this.rF = sv('rect', { x: 170, width: 80, fill: '#c23b2a' }); this.rV = sv('rect', { x: 170, width: 80, fill: '#8a7660' }); this.rG = sv('rect', { x: 170, width: 80, fill: '#161616' }); svg.append(this.rF, this.rV, this.rG);
    this.tx = sv('g'); svg.append(this.tx); this.rd = wt(210, 28, 'Wähle eine Stückzahl.', 't2'); svg.append(this.rd);
    svg.append(sv('rect', { x: 22, y: 60, width: 12, height: 12, fill: '#c23b2a' }), wt(40, 70, 'feste Kosten je Stück', 't1', 'start'), sv('rect', { x: 22, y: 80, width: 12, height: 12, fill: '#8a7660' }), wt(40, 90, o.vlab || 'Material je Stück', 't1', 'start'), sv('rect', { x: 22, y: 100, width: 12, height: 12, fill: '#161616' }), wt(40, 110, 'Gewinn je Stück', 't1', 'start'));
    benchChips(host, 'Stückzahl', o.mengen, -1, m => m + ' Stück', m => { this.m = m; this.seen['m' + m] = 1; const f = o.fix / m, g = o.preis - f - o.var; this.rd.textContent = g >= 0 ? `Fest ${eur(f)} + ${o.vkurz || 'Material'} ${eur(o.var)} = ${eur(f + o.var)} je Stück` : `Kosten ${eur(f + o.var)} je Stück: Verlust ${eur(-g)}`; if (g < 0) this.seen.verlust = 1; else this.seen.gewinn = 1; });
  }
  fill() { this.all = 1; }
  tick(dt) {
    if (this.m == null) return; const o = this.o, f = o.fix / this.m, g = o.preis - f - o.var, k = Math.min(1, dt * 6);
    this.h.f += (f - this.h.f) * k; this.h.v += (o.var - this.h.v) * k; this.h.g += (Math.max(0, g) - this.h.g) * k;
    let y = 226; [[this.rF, this.h.f], [this.rV, this.h.v], [this.rG, this.h.g]].forEach(([r, v]) => { const hh = v * this.sc; y -= hh; r.setAttribute('y', y); r.setAttribute('height', Math.max(0, hh)); });
  }
}

/* ---------- Kreislauf: Haushalte und Unternehmen (und Staat); Punkte wandern ---------- */
class Kreis {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0; this.show = o.start || 'alle';
    const W = 420, H = 260, svg = this.svg = stage(host, W, H, o.alt || 'Wirtschaftskreislauf zwischen Haushalten und Unternehmen'); panel(svg, W, H);
    const A = [90, 130], B = [330, 130]; this.A = A; this.B = B;
    svg.append(sv('rect', { x: 30, y: 95, width: 120, height: 70, rx: 12, fill: WC.card, stroke: WC.line, 'stroke-width': 1.4 }), sv('rect', { x: 270, y: 95, width: 120, height: 70, rx: 12, fill: WC.card, stroke: WC.line, 'stroke-width': 1.4 }));
    ikon(svg, 'haus', 90, 118, 0.9); ikon(svg, 'fabrik', 330, 118, 0.9); svg.append(wt(90, 155, 'Haushalte', 't2'), wt(330, 155, 'Unternehmen', 't2'));
    this.arcs = { gueter: 'M290 95Q210 20 130 95', geld: 'M130 95Q210 50 290 95', arbeit: 'M130 165Q210 240 290 165', lohn: 'M290 165Q210 210 130 165' };
    const lab = { gueter: ['Güter und Dienste', 210, 40, WC.blau], geld: ['Geld für Konsum', 210, 97, WC.gelb], arbeit: ['Arbeit', 210, 226, WC.blau], lohn: ['Lohn, Gehalt', 210, 171, WC.gelb] };
    this.el = {}; Object.entries(this.arcs).forEach(([k, d]) => { const c = lab[k][3], p = wl(d, c, 2.2); p.setAttribute('stroke-dasharray', '5 5'); const t = wt(lab[k][1], lab[k][2], lab[k][0], 't1'); t.style.fill = c; const dots = [0, 1, 2].map(() => sv('circle', { r: 4.5, fill: c })); svg.append(p, t, ...dots); this.el[k] = { p, t, dots, len: 0 }; });
    if (o.chips !== false) benchChips(host, 'Zeigen', ['alle', 'gueter', 'geld', 'arbeit', 'lohn'], 'alle', k => ({ alle: 'alles', gueter: 'Güter', geld: 'Konsumgeld', arbeit: 'Arbeit', lohn: 'Lohn' })[k], k => { this.show = k; this.seen[k] = 1; });
  }
  fill() { this.all = 1; }
  tick(dt) {
    this.t += dt; Object.entries(this.el).forEach(([k, e]) => {
      const on = this.show === 'alle' || this.show === k; e.p.style.opacity = on ? 1 : .15; e.t.style.opacity = on ? 1 : .2;
      if (!e.len) e.len = e.p.getTotalLength ? e.p.getTotalLength() : 0;
      e.dots.forEach((d, i) => { if (!on || !e.len) { d.style.opacity = 0; return; } const q = e.p.getPointAtLength(((this.t * 0.25 + i / 3) % 1) * e.len); d.setAttribute('cx', q.x); d.setAttribute('cy', q.y); d.style.opacity = 1; });
    });
  }
}

/* ---------- Dreieck: Ziele der Geldanlage; Anlageformen wandern an ihren Platz ---------- */
class Dreieck {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.k = null; this.p = [210, 150]; this.q = [210, 150];
    const W = 420, H = 280, svg = this.svg = stage(host, W, H, 'Magisches Dreieck der Geldanlage: Sicherheit, Rentabilität, Liquidität'); panel(svg, W, H);
    const E = this.E = { s: [210, 40], r: [70, 230], l: [350, 230] };
    svg.append(sv('path', { d: `M${E.s}L${E.r}L${E.l}Z`, fill: '#161616', stroke: WC.ink2, 'stroke-width': 2 }));
    svg.append(wt(210, 30, 'Sicherheit', 't2'), wt(80, 252, 'Rentabilität', 't2'), wt(80, 266, 'Ertrag', 't1'), wt(340, 252, 'Liquidität', 't2'), wt(340, 266, 'schnell verfügbar', 't1'));
    this.dot = sv('g', { style: 'opacity:0' }, sv('circle', { r: 9, fill: WC.gelb })); this.lab = wt(0, 0, '', 't2 hell'); svg.append(this.dot, this.lab);
    this.A = o.formen || { bar: ['Bargeld zu Hause', [.45, .05, .5]], tag: ['Tagesgeld', [.55, .1, .35]], fest: ['Festgeld 2 Jahre', [.6, .3, .1]], aktie: ['Aktie', [.12, .7, .18]], gold: ['Gold', [.4, .35, .25]] };
    benchChips(host, 'Anlage', Object.keys(this.A), -1, k => this.A[k][0], k => { this.k = k; this.seen[k] = 1; const [a, b, c] = this.A[k][1]; this.q = [a * E.s[0] + b * E.r[0] + c * E.l[0], a * E.s[1] + b * E.r[1] + c * E.l[1]]; this.dot.style.opacity = 1; this.lab.textContent = this.A[k][0]; }).querySelectorAll('.einh').forEach(b => b.classList.remove('einh')); /* Namen, keine Einheiten: alle Knöpfe in Großbuchstaben */
  }
  fill() { this.all = 1; }
  tick(dt) { this.p = this.p.map((v, i) => v + (this.q[i] - v) * Math.min(1, dt * 5)); this.dot.setAttribute('transform', `translate(${this.p[0]} ${this.p[1]})`); /* Name bleibt im Dreieck */ const y = this.p[1] + (this.p[1] > 180 ? -14 : 25), b = 140 * (y - 52) / 190 - this.lab.getComputedTextLength() / 2 - 8; this.lab.setAttribute('x', clamp(this.p[0], 210 - b, 210 + b)); this.lab.setAttribute('y', y); }
}

/* ---------- Organigramm: Unternehmensleitung, Abteilungen, Stellen ---------- */
class Organ {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.sel = null;
    const W = 420, H = 250, svg = this.svg = stage(host, W, H, 'Organigramm eines Fahrradherstellers'); panel(svg, W, H);
    const box = (x, y, w, t, k) => { const r = sv('rect', { x: x - w / 2, y, width: w, height: 34, rx: 7, fill: WC.card, stroke: WC.line, 'stroke-width': 1.4, 'data-k': k }); svg.append(r, wt(x, y + 22, t, 't1')); return r; };
    this.r = []; this.r.push([box(210, 22, 150, o.chef || 'Geschäftsleitung', 'leitung'), 'leitung']);
    const ab = o.abt || ['Einkauf', 'Produktion', 'Vertrieb', 'Verwaltung'], xs = ab.map((_, i) => 60 + i * 100);
    svg.append(wl('M210 56V76M60 76H360', WC.ink2, 1.6)); xs.forEach(x => svg.append(wl(`M${x} 76V92`, WC.ink2, 1.6)));
    ab.forEach((a, i) => { this.r.push([box(xs[i], 92, 90, a, 'abteilung'), 'abteilung']); svg.append(wl(`M${xs[i] - 38} 126V207H${xs[i] - 30}M${xs[i] - 38} 163H${xs[i] - 30}`, WC.ink2, 1.6)); [0, 1].forEach(j => this.r.push([box(xs[i] + 8, 146 + j * 44, 76, (o.stellen || [['Einkäufer', 'Lager'], ['Rahmenbau', 'Montage'], ['Verkauf', 'Werbung'], ['Buchhaltung', 'Personal']])[i][j], 'stelle'), 'stelle'])); });
    benchChips(host, 'Zeigen', ['leitung', 'abteilung', 'stelle'], -1, k => ({ leitung: 'Leitung', abteilung: 'Abteilungen', stelle: 'Stellen' })[k], k => { this.sel = k; this.seen[k] = 1; this.r.forEach(([r, kk]) => { r.setAttribute('stroke', kk === k ? WC.gelb : WC.line); r.setAttribute('stroke-width', kk === k ? 2.6 : 1.4); }); });
  }
  fill() { this.all = 1; }
  tick() {}
}


/* ===== Wirtschaft und Recht: plastische Bilder (Licht, Schatten, Bewegung), 15.12.2026 =====
   Verläufe liegen einmal im Dokument (unsichtbares SVG) und gelten für alle Bilder der Seite. */
(function wrDefs() {
  if (document.getElementById('wr-defs')) return;
  const G = (id, stops, x2 = 0, y2 = 1, x1 = 0, y1 = 0) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const R = (id, stops, cx = .35, cy = .3, r = .75) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  const d = document.createElement('div');
  d.innerHTML = `<svg id="wr-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${G('wg-gold', [[0, '#c23b2a'], [.45, '#c23b2a'], [1, '#161616']])}
  ${R('wg-goldr', [[0, '#c23b2a'], [.55, '#c23b2a'], [1, '#161616']])}
  ${R('wg-silber', [[0, '#f4ead2'], [.6, '#f4ead2'], [1, '#f4ead2']])}
  ${G('wg-messing', [[0, '#c23b2a'], [.5, '#c23b2a'], [1, '#161616']])}
  ${G('wg-messingq', [[0, '#161616'], [.5, '#c23b2a'], [1, '#161616']], 1, 0)}
  ${G('wg-holz', [[0, '#c23b2a'], [.5, '#161616'], [1, '#161616']])}
  ${G('wg-papier', [[0, '#f4ead2'], [1, '#f4ead2']])}
  ${G('wg-glas', [[0, '#161616', .55], [1, '#161616', .25]])}
  ${G('wg-schirm', [[0, '#161616'], [.55, '#161616'], [1, '#161616']], 1, 1)}
  ${G('wg-dunkel', [[0, '#161616'], [1, '#161616']])}
  ${G('wg-gruen', [[0, '#161616'], [.5, '#f4ead2'], [1, '#161616']])}
  ${G('wg-gruenS', [[0, '#161616'], [1, '#161616']])}
  ${G('wg-rot', [[0, '#c23b2a'], [.5, '#c23b2a'], [1, '#161616']])}
  ${G('wg-rotS', [[0, '#161616'], [1, '#161616']])}
  ${G('wg-blau', [[0, '#161616'], [.5, '#161616'], [1, '#161616']])}
  ${G('wg-lila', [[0, '#161616'], [.5, '#161616'], [1, '#161616']])}
  ${G('wg-orange', [[0, '#c23b2a'], [.5, '#c23b2a'], [1, '#161616']])}
  ${G('wg-pink', [[0, '#c23b2a'], [.55, '#c23b2a'], [1, '#f4ead2']])}
  ${G('wg-kruste', [[0, '#c23b2a'], [.6, '#161616'], [1, '#161616']])}
  ${G('wg-krone', [[0, '#161616'], [.6, '#161616'], [1, '#161616']])}
  ${R('wg-meer', [[0, '#161616'], [.7, '#161616'], [1, '#161616']])}
  ${G('wg-karte', [[0, '#161616'], [1, '#161616']], 1, 1)}
  ${G('wg-stein', [[0, '#f4ead2'], [1, '#f4ead2']])}
  ${R('wg-glanz', [[0, '#f4ead2', .55], [1, '#f4ead2', 0]], .3, .25, .6)}
  ${R('wg-schatten', [[0, '#161616', .45], [1, '#161616', 0]], .5, .5, .5)}
  ${R('wg-tisch', [[0, '#161616'], [1, '#161616']], .5, .2, .9)}
</defs></svg>`;
  document.body.prepend(d.firstChild);
})();

const sch = (g, cx, cy, rx, ry = rx * .22) => g.append(sv('ellipse', { cx, cy, rx, ry, fill: 'url(#wg-schatten)' }));
const glanz = (g, cx, cy, rx, ry) => g.append(sv('ellipse', { cx, cy, rx, ry, fill: 'url(#wg-glanz)' }));

/* ---------- Gegenstände (Kasten etwa 40 × 40, plastisch) ---------- */
Object.assign(IC, {
  muenze: g => { sch(g, 0, 15, 14); g.append(sv('circle', { r: 14, fill: 'url(#wg-goldr)', stroke: '#161616', 'stroke-width': 1.2 }), sv('circle', { r: 9.5, fill: 'url(#wg-silber)', stroke: '#f4ead2', 'stroke-width': .8 }));
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; g.append(sv('circle', { cx: 11.7 * Math.cos(a), cy: 11.7 * Math.sin(a), r: .9, fill: '#c23b2a' })); }
    g.append(wt(0, 4.5, '2', 't2')); g.lastChild.style.fill = '#161616'; glanz(g, -4, -5, 6, 4); },
  schein: g => { sch(g, 0, 13, 18); g.append(sv('rect', { x: -18, y: -11, width: 36, height: 22, rx: 2, fill: 'url(#wg-rot)', stroke: '#161616', 'stroke-width': .8 }), sv('rect', { x: -15, y: -8, width: 30, height: 16, rx: 1.5, fill: 'none', stroke: '#c23b2a', 'stroke-width': .6, opacity: .8 }),
    sv('path', { d: 'M-3 7V-1A5 5 0 0 1 7 -1V7', fill: '#c23b2a', opacity: .55 }), sv('circle', { cx: -10, cy: 0, r: 4, fill: '#c23b2a', opacity: .65 }), wt(9.5, 1.5, '10', 't1 hell'), sv('rect', { x: 10, y: 2, width: 4, height: 6, fill: 'url(#wg-silber)' })); g.childNodes[5].style.fill = '#f4ead2'; },
  karte: g => { sch(g, 0, 14, 19); g.append(sv('rect', { x: -19, y: -12, width: 38, height: 24, rx: 3.5, fill: 'url(#wg-karte)', stroke: '#161616', 'stroke-width': .8 }), sv('rect', { x: -14, y: -5, width: 8, height: 6.5, rx: 1.4, fill: 'url(#wg-gold)' }), wl('M-13 -2h6M-10 -5v6.5', '#161616', .5),
    wl('M8 -6q3 3 0 6M11 -8q5 5 0 10', '#161616', 1.1), wl('M-14 7h7M-5 7h7M4 7h7', '#161616', 1.3)); glanz(g, -6, -8, 16, 5); },
  handy: g => { sch(g, 0, 19, 12); g.append(sv('rect', { x: -11, y: -18, width: 22, height: 36, rx: 4.5, fill: 'url(#wg-dunkel)', stroke: '#f4ead2', 'stroke-width': 1 }), sv('rect', { x: -9, y: -15, width: 18, height: 30, rx: 2.5, fill: 'url(#wg-schirm)' }), sv('rect', { x: -3, y: -14.5, width: 6, height: 1.6, rx: .8, fill: '#161616' }));
    [['#c23b2a', -6, -9], ['#161616', 0, -9], ['#c23b2a', 6, -9], ['#161616', -6, -3], ['#c23b2a', 0, -3], ['#161616', 6, -3]].forEach(([c, x, y]) => g.append(sv('rect', { x: x - 2.2, y: y - 2.2, width: 4.4, height: 4.4, rx: 1.2, fill: c })));
    glanz(g, -4, -8, 7, 12); },
  brot: g => { sch(g, 0, 13, 19); g.append(sv('path', { d: 'M-18 8C-20 -6 -8 -13 0 -13C10 -13 20 -6 18 8Q0 13 -18 8Z', fill: 'url(#wg-kruste)', stroke: '#161616', 'stroke-width': .9 }));
    [-9, -2, 5].forEach(x => g.append(wl(`M${x} -9q3 4 2 9`, '#c23b2a', 1.6))); glanz(g, -6, -7, 9, 4); },
  kopfhoerer: g => { sch(g, 0, 17, 17); g.append(wl('M-13 6V-2A13 13 0 0 1 13 -2V6', '#161616', 4.5), wl('M-13 6V-2A13 13 0 0 1 13 -2V6', '#f4ead2', 1.2));
    [-1, 1].forEach(k => g.append(sv('rect', { x: k < 0 ? -19 : 10, y: 0, width: 9, height: 15, rx: 4, fill: 'url(#wg-dunkel)', stroke: '#f4ead2' }), sv('rect', { x: k < 0 ? -11.5 : 9, y: 2, width: 2.5, height: 11, rx: 1.2, fill: '#c23b2a' }))); },
  ticket: g => { sch(g, 0, 12, 18); g.append(sv('path', { d: 'M-18 -10H18V-3A3 3 0 0 0 18 3V10H-18V3A3 3 0 0 0 -18 -3Z', fill: 'url(#wg-gold)', stroke: '#161616', 'stroke-width': .9 }));
    const p = wl('M8 -9V9', '#161616', 1, 'none'); p.setAttribute('stroke-dasharray', '1.6 1.6'); g.append(p);
    const t = wt(-5, 3, 'KINO', 't1 hell'); t.style.fontSize = '8.5px'; t.style.fill = '#161616'; t.setAttribute('font-size', '8.5'); t.style.letterSpacing = '.06em'; g.append(t);
    g.append(sv('path', { d: 'M13 -3l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z', fill: '#161616' })); glanz(g, -6, -6, 10, 3); },
  stern: g => { sch(g, 0, 16, 13); g.append(sv('path', { d: 'M0 -16L4.7 -5.3L16 -4.9L7.3 2.5L10 14L0 7.7L-10 14L-7.3 2.5L-16 -4.9L-4.7 -5.3Z', fill: 'url(#wg-gold)', stroke: '#161616', 'stroke-width': .9, 'stroke-linejoin': 'round' })); glanz(g, -3, -5, 6, 4); },
  haken: g => { sch(g, 0, 15, 13); g.append(sv('circle', { r: 14, fill: 'url(#wg-gruen)', stroke: '#161616' }), wl('M-7 0l5 5l9 -10', '#f4ead2', 3.2)); glanz(g, -4, -6, 8, 5); },
  kreuz: g => { sch(g, 0, 15, 13); g.append(sv('circle', { r: 14, fill: 'url(#wg-rot)', stroke: '#161616' }), wl('M-6 -6l12 12M6 -6l-12 12', '#f4ead2', 3.2)); glanz(g, -4, -6, 8, 5); },
  baum: g => { sch(g, 0, 18, 14); g.append(sv('path', { d: 'M-2 18L-1 0L-5 -5M1 4L5 -2M1 18L1 2', fill: 'none', stroke: '#161616', 'stroke-width': 3.2, 'stroke-linecap': 'round' }));
    [[-8, -4, 9], [8, -5, 9], [0, -13, 10], [-3, -3, 8], [4, -9, 8]].forEach(([x, y, r]) => g.append(sv('circle', { cx: x, cy: y, r, fill: 'url(#wg-krone)' }))); glanz(g, -3, -12, 7, 4); },
  globus: g => { sch(g, 0, 19, 12); g.append(wl('M-8 17H8M0 17V13', '#161616', 2.6), wl('M-13 -10A16 16 0 0 0 13 12', 'url(#wg-messingq)', 2), sv('circle', { r: 13, fill: 'url(#wg-meer)' }),
    sv('path', { d: 'M-9 -6q4 -5 9 -1q-1 5 -7 5q-3 0 -2 -4zM2 3q5 -3 8 1q-1 5 -6 6q-3 -2 -2 -7zM-8 5q3 1 3 4q-3 1 -4 -1z', fill: '#161616', opacity: .9 }), wl('M-13 0H13M0 -13V13', '#161616', .5)); glanz(g, -5, -6, 7, 5); },
  megafon: g => { sch(g, 0, 15, 15); g.append(sv('path', { d: 'M-15 -5H-7L10 -14V14L-7 5H-15Z', fill: 'url(#wg-orange)', stroke: '#161616', 'stroke-width': .9, 'stroke-linejoin': 'round' }), sv('rect', { x: -12, y: 5, width: 4, height: 8, rx: 1, fill: '#161616' }), wl('M14 -6q4 6 0 12M17 -10q7 10 0 20', WC.gelb, 1.8)); glanz(g, 0, -6, 6, 3); },
  bank: g => { sch(g, 0, 17, 20); g.append(sv('path', { d: 'M-19 -6L0 -17L19 -6Z', fill: 'url(#wg-stein)', stroke: '#f4ead2', 'stroke-width': .8, 'stroke-linejoin': 'round' }), sv('rect', { x: -18, y: -6, width: 36, height: 3, fill: '#f4ead2' }));
    [-13, -5, 3, 11].forEach(x => g.append(sv('rect', { x: x - 1, y: -3, width: 4.5, height: 14, fill: 'url(#wg-stein)' }))); g.append(sv('rect', { x: -20, y: 11, width: 40, height: 4, fill: '#f4ead2' }), wt(0, -7, '€', 't1 hell')); g.lastChild.style.fontSize = '9.5px'; g.lastChild.style.fill = '#161616'; },
  pc: g => { sch(g, 0, 16, 21); g.append(sv('rect', { x: -15, y: -15, width: 30, height: 21, rx: 2, fill: 'url(#wg-dunkel)', stroke: '#f4ead2' }), sv('rect', { x: -12.5, y: -12.5, width: 25, height: 16, fill: 'url(#wg-schirm)' }), sv('path', { d: 'M-20 7H20L17 12H-17Z', fill: 'url(#wg-stein)', stroke: '#f4ead2', 'stroke-width': .7 }));
    [[-9, -9, 10, '#c23b2a'], [-9, -5, 16, '#161616'], [-9, -1, 12, '#161616']].forEach(([x, y, w, c]) => g.append(sv('rect', { x, y, width: w, height: 2, rx: 1, fill: c }))); glanz(g, -5, -8, 9, 5); },
  vertrag: g => { sch(g, 0, 18, 14); g.append(sv('path', { d: 'M-13 -17H7L13 -11V17H-13Z', fill: 'url(#wg-papier)', stroke: WC.ink, 'stroke-width': 1.2 }), sv('path', { d: 'M7 -17V-11H13', fill: 'none', stroke: WC.ink, 'stroke-width': 1 }), wl('M-8 -9H4M-8 -4H8M-8 1H4', WC.ink2, 1.4), wl('M-8 10q3 -5 6 0t6 0', '#161616', 1.6), sv('circle', { cx: 8, cy: 10, r: 4, fill: 'url(#wg-rot)' })); },
  konsole: g => { sch(g, 0, 15, 19); g.append(sv('path', { d: 'M-17 -5Q-19 12 -10 11L-5 5H5L10 11Q19 12 17 -5Q15 -10 8 -10H-8Q-15 -10 -17 -5Z', fill: 'url(#wg-dunkel)', stroke: '#f4ead2' }), wl('M-11 -2h7M-7.5 -5.5v7', '#f4ead2', 2),
    sv('circle', { cx: 8, cy: -4, r: 2.2, fill: '#161616' }), sv('circle', { cx: 12, cy: 0, r: 2.2, fill: '#c23b2a' }), sv('circle', { cx: 4, cy: 0, r: 2.2, fill: '#161616' }), sv('circle', { cx: 8, cy: 4, r: 2.2, fill: '#c23b2a' })); glanz(g, -6, -7, 9, 3); },
  uhr: g => { sch(g, 0, 18, 13); g.append(wl('M-10 13l-3 5M10 13l3 5', '#161616', 2.4), sv('circle', { cx: -9, cy: -12, r: 5, fill: 'url(#wg-messing)' }), sv('circle', { cx: 9, cy: -12, r: 5, fill: 'url(#wg-messing)' }), sv('circle', { r: 14, fill: 'url(#wg-messing)' }), sv('circle', { r: 11, fill: '#161616' }), wl('M0 -7V0L5 4', '#161616', 2)); glanz(g, -4, -6, 6, 4); },
  schwein: g => { sch(g, 0, 18, 17); g.append(sv('ellipse', { cx: -1, cy: 2, rx: 16, ry: 12, fill: 'url(#wg-pink)', stroke: '#161616', 'stroke-width': .9 }), sv('ellipse', { cx: 15, cy: 3, rx: 3.5, ry: 4.5, fill: '#c23b2a', stroke: '#161616', 'stroke-width': .8 }),
    sv('path', { d: 'M5 -8l4 -6l3 8z', fill: '#c23b2a', stroke: '#161616', 'stroke-width': .8 }), wl('M-7 -9h8', '#161616', 2), sv('circle', { cx: 8, cy: -1, r: 1.4, fill: '#161616' }), wl('M-10 12v5M-2 13v5M6 13v5', '#f4ead2', 3), wl('M-17 0q-5 -2 -3 -6', '#f4ead2', 1.6)); glanz(g, -6, -4, 8, 5); },
  rucksack: g => { sch(g, 0, 18, 15);
    g.append(wl('M-6 -15Q0 -22 6 -15', '#161616', 2.6), sv('rect', { x: -15, y: -6, width: 5, height: 20, rx: 2.5, fill: '#161616' }), sv('rect', { x: 10, y: -6, width: 5, height: 20, rx: 2.5, fill: '#161616' }),
      sv('path', { d: 'M-11 -6Q-11 -16 0 -16Q11 -16 11 -6V15Q11 17 9 17H-9Q-11 17 -11 15Z', fill: 'url(#wg-blau)', stroke: '#161616', 'stroke-width': .9 }),
      sv('path', { d: 'M-11 -5Q0 -1 11 -5', fill: 'none', stroke: '#161616', 'stroke-width': 1 }),
      sv('rect', { x: -8, y: 3, width: 16, height: 11, rx: 3.5, fill: '#161616', stroke: '#161616', 'stroke-width': .8 }), wl('M-6 6.5H6', '#c23b2a', 1.1), sv('rect', { x: 4, y: 5.5, width: 2.5, height: 3.5, rx: .8, fill: '#f4ead2' }));
    glanz(g, -4, -9, 6, 5); },
  paket: g => { sch(g, 0, 18, 17); g.append(sv('path', { d: 'M-15 -6L0 -14L15 -6L0 2Z', fill: '#c23b2a' }), sv('path', { d: 'M-15 -6L0 2V18L-15 11Z', fill: '#f4ead2' }), sv('path', { d: 'M15 -6L0 2V18L15 11Z', fill: '#161616' }), wl('M-7.5 -10L7.5 -2V5', '#c23b2a', 2.2)); }
});

/* ---------- Tafel: Gegenstände auf beleuchteten Kärtchen, wippen leicht ---------- */
class Tafel {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.t = 0; this.sel = -1;
    const n = o.items.length, cols = o.cols || (n <= 3 ? n : n === 4 ? 2 : 3), rows = Math.ceil(n / cols);
    const S = it => (it.s || (n > 3 ? 1.15 : 1.35));
    const need = it => { const L = String(it.t).split('|').length, M = it.sub ? it.sub.split('|').length : 0; return 46 * S(it) + 12 + L * 17 + (M ? 4 + M * 14 : 0); };
    const th = o.th || Math.max(rows > 1 ? 100 : 124, Math.max(...o.items.map(need)) + 18);
    const W = 420, H = (o.titel ? 40 : 16) + rows * (th + 10) + 8;
    const svg = this.svg = stage(host, W, H, o.alt || o.items.map(i => i.t.replace(/\|/g, ' ')).join(', ')); panel(svg, W, H);
    if (o.titel) svg.append(wt(W / 2, 30, o.titel, 't2'));
    const tw = (W - 24 - (cols - 1) * 10) / cols, y0 = o.titel ? 40 : 16;
    this.k = o.items.map((it, i) => {
      const x = 12 + (i % cols) * (tw + 10), y = y0 + Math.floor(i / cols) * (th + 10), sz = S(it);
      const g = sv('g', { transform: `translate(${x} ${y})`, style: 'opacity:0' });
      const r = sv('rect', { width: tw, height: th, rx: 12, fill: 'url(#wg-tisch)', stroke: it.c || WC.line, 'stroke-width': 1.4 });
      g.append(r, sv('rect', { x: 1, y: 1, width: tw - 2, height: th * .45, rx: 11, fill: '#f4ead2', opacity: .035 }));
      let yy = (th - need(it)) / 2; const obj = sv('g'); ikon(obj, it.ic, tw / 2, yy + 23 * sz, sz, it.c || WC.ink); g.append(obj); yy += 46 * sz + 12;
      String(it.t).split('|').forEach(z => { const q = wt(tw / 2, yy + 13, z, 't2'); if (tw < 100 && z.length > 12) q.style.fontSize = '13px'; g.append(q); yy += 17; });
      if (it.sub) { yy += 4; it.sub.split('|').forEach(z => { const s = wt(tw / 2, yy + 11, z, 't1'); s.style.fill = WC.ink2; g.append(s); yy += 14; }); }
      svg.append(g); return { g, r, it, obj, ph: Math.random() * 6 };
    });
    if (o.tap !== false) benchChips(host, o.lab || 'Ansehen', o.items.map((_, i) => i), -1, i => o.items[i].kurz || o.items[i].t.replace(/\|/g, ' '), i => { this.sel = i; this.seen[i] = 1; this.mark(); this.hop = [i, 0]; });
    if (o.cap) host.append(el('p', { class: 'sc-cap', html: o.cap }));
  }
  mark() { this.k.forEach((k, i) => { k.r.setAttribute('stroke', i === this.sel ? WC.gelb : (k.it.c || WC.line)); k.r.setAttribute('stroke-width', i === this.sel ? 3 : 1.4); }); }
  fill() { this.all = 1; }
  tick(dt) {
    this.t += dt; if (this.hop) this.hop[1] += dt;
    this.k.forEach((k, i) => {
      const p = ease((this.t - i * 0.22) / 0.5); k.g.style.opacity = p;
      let dy = Math.sin(this.t * 1.6 + k.ph) * 1.4 - (1 - p) * 10;
      if (this.hop && this.hop[0] === i && this.hop[1] < .6) dy -= Math.sin(this.hop[1] / .6 * Math.PI) * 10;
      k.obj.setAttribute('transform', `translate(0 ${dy.toFixed(2)})`);
    });
  }
}

/* ---------- Budget: Geld als Stapel von Scheinen; Ausgaben fliegen ein und aus ---------- */
class Budget {
  constructor(host, o) {
    this.o = o; this.seen = {}; this.on = o.aus.map(a => a[3] !== 0); this.t = 0;
    const W = 420, H = 298, svg = this.svg = stage(host, W, H, o.alt || 'Einnahmen und Ausgaben eines Monats als Geldstapel'); panel(svg, W, H);
    this.sumE = o.ein.reduce((s, e) => s + e[1], 0); const max = Math.max(this.sumE, o.aus.reduce((s, a) => s + a[1], 0));
    this.sc = 190 / max; this.base = 246;
    svg.append(sv('path', { d: 'M20 246H400L392 262H28Z', fill: 'url(#wg-holz)' }), sv('rect', { x: 20, y: 244, width: 380, height: 3, fill: '#c23b2a' }));
    svg.append(wt(90, 280, 'Einnahmen', 't2'), wt(256, 280, 'Ausgaben', 't2'));
    const blk = (g, x, y, h, f, s, lab, ic) => { // Block mit Tiefe
      g.append(sv('path', { d: `M${x} ${y}h92l10 -7h-92z`, fill: s, opacity: .9 }), sv('path', { d: `M${x + 92} ${y}l10 -7v${h}l-10 7z`, fill: s }), sv('rect', { x, y, width: 92, height: h, fill: f, stroke: '#161616', 'stroke-width': .8 }));
      for (let yy = y + 5; yy < y + h - 1; yy += 5) { const ln = wl(`M${x + 3} ${yy}H${x + 89}`, '#f4ead2', .5, 'none'); ln.setAttribute('opacity', '.22'); g.append(ln); }
      if (h > 15) { const t = wt(x + 46, y + h / 2 + 4, lab, f[0] === 'u' ? 't1 hell' : 't1'); if (lab.length > 13) t.style.fontSize = '11px'; t.style.fill = '#161616'; t.style.fontWeight = '700'; t.setAttribute('font-size', '10.5'); g.append(t); }
          };
    let y = this.base; const gE = sv('g'); svg.append(gE);
    o.ein.forEach((e, i) => { const hh = e[1] * this.sc; y -= hh; blk(gE, 44, y, hh, i % 2 ? 'url(#wg-gruen)' : '#f4ead2', 'url(#wg-gruenS)', e[0] + ' ' + eur(e[1])); });
    svg.append(wt(90, y - 14, eur(this.sumE), 't2'));
    this.gA = sv('g'); svg.append(this.gA);
    this.coin = sv('g', { style: 'opacity:0' }); ikon(this.coin, 'muenze', 0, 0, 1.1); svg.append(this.coin);
    this.rest = wt(372, 116, '', 't3'); this.restL = wt(372, 92, 'übrig', 't1'); svg.append(this.restL, this.rest);
    this.cur = o.aus.map((_, i) => this.on[i] ? 1 : 0);
    this.chips = benchChips(host, o.lab || 'Ausgaben', o.aus.map((_, i) => i), -2, i => o.aus[i][0] + ' ' + eur(o.aus[i][1]), i => { this.on[i] = !this.on[i]; this.seen[i] = 1; this.calc(); this.sync(); });
    this.sync(); this.calc();
  }
  sync() { [...this.chips.querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', String(this.on[i]))); setTimeout(() => [...this.chips.querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-pressed', String(this.on[i]))), 0); }
  calc() {
    const s = this.o.aus.reduce((a, x, i) => a + (this.on[i] ? x[1] : 0), 0), r = this.sumE - s; this.r = r;
    this.rest.textContent = eur(Math.abs(r)); this.rest.style.fill = r < 0 ? WC.rot : r === 0 ? WC.ink : WC.gruen; this.restL.textContent = r < 0 ? 'fehlen' : 'übrig';
    if (r < 0) this.seen.minus = 1; else this.seen.plus = 1; this.coinT = 0;
  }
  draw() {
    this.gA.innerHTML = ''; let y = this.base, s = 0; const F = [['url(#wg-rot)', 'url(#wg-rotS)'], ['url(#wg-orange)', '#161616'], ['url(#wg-lila)', '#161616'], ['url(#wg-blau)', '#161616'], ['url(#wg-pink)', '#161616']];
    this.o.aus.forEach((a, i) => {
      const c = this.cur[i]; if (c < 0.01) return; const hh = a[1] * this.sc, drop = (1 - c) * 120;
      const g = sv('g', { transform: `translate(0 ${-drop})`, opacity: Math.min(1, c * 1.5) }); y -= hh; s += a[1];
      const [f, sd] = F[i % 5]; g.append(sv('path', { d: `M210 ${y}h92l10 -7h-92z`, fill: sd }), sv('path', { d: `M302 ${y}l10 -7v${hh}l-10 7z`, fill: sd }), sv('rect', { x: 210, y, width: 92, height: hh, fill: f, stroke: WC.card, 'stroke-width': 1.2 }));
      if (hh > 15) { const t = wt(256, y + hh / 2 + 4, a[0] + ' ' + eur(a[1]), 't1 hell'); if (t.textContent.length > 13) t.style.fontSize = '11px'; t.style.fill = '#161616'; t.style.fontWeight = '700'; t.setAttribute('font-size', '10.5'); g.append(t); }
      this.gA.append(g);
    });
    this.gA.append(wt(256, y - 14, eur(s), 't2'));
  }
  fill() { this.all = 1; }
  tick(dt) {
    let ch = 0; this.cur = this.cur.map((c, i) => { const t = this.on[i] ? 1 : 0, n = c + (t - c) * Math.min(1, dt * 7); if (Math.abs(n - c) > 1e-3) ch = 1; return Math.abs(t - n) < 1e-3 ? t : n; });
    if (ch || !this.drawn) { this.draw(); this.drawn = 1; }
    if (this.coinT != null) { this.coinT += dt; const p = Math.min(1, this.coinT / .7); this.coin.style.opacity = this.r >= 0 ? 1 - p : 0; this.coin.setAttribute('transform', `translate(372 ${130 + p * 30}) scale(${1 - p * .3})`); }
  }
}

/* ---------- Waage: Messingwaage mit Gewichten; schwingt nach ---------- */
class Waage {
  constructor(host, o) {
    this.o = o; this.seen = {}; this.on = o.items.map(() => false); this.a = 0; this.v = 0; this.at = 0; this.drop = o.items.map(() => 0);
    const W = 420, H = 270, svg = this.svg = stage(host, W, H, o.alt || 'Eine Balkenwaage aus Messing mit zwei Schalen'); panel(svg, W, H);
    svg.append(sv('path', { d: 'M150 246H270L282 260H138Z', fill: 'url(#wg-holz)' }), sv('rect', { x: 150, y: 242, width: 120, height: 5, rx: 2, fill: '#c23b2a' }));
    svg.append(sv('path', { d: 'M203 242L206 74H214L217 242Z', fill: 'url(#wg-messingq)' }), sv('circle', { cx: 210, cy: 238, r: 14, fill: 'url(#wg-messing)', opacity: .9 }));
    this.beam = sv('g'); svg.append(this.beam);
    this.beam.append(sv('path', { d: 'M70 -3Q210 -9 350 -3V3Q210 9 70 3Z', fill: 'url(#wg-messing)', stroke: '#161616', 'stroke-width': .8 }), sv('circle', { cx: 70, r: 4.5, fill: 'url(#wg-goldr)' }), sv('circle', { cx: 350, r: 4.5, fill: 'url(#wg-goldr)' }), sv('path', { d: 'M210 -4L204 -26H216Z', fill: 'url(#wg-messing)' }));
    svg.append(sv('circle', { cx: 210, cy: 74, r: 6, fill: 'url(#wg-goldr)', stroke: '#161616' }));
    this.panL = sv('g'); this.panR = sv('g'); svg.append(this.panL, this.panR);
    [this.panL, this.panR].forEach((p, k) => { p.append(wl('M0 -66L-44 0M0 -66L44 0M0 -66V0', '#c23b2a', 1), sv('path', { d: 'M-54 0H54Q48 16 0 16Q-48 16 -54 0Z', fill: 'url(#wg-messing)', stroke: '#161616', 'stroke-width': .8 }), sv('ellipse', { cx: 0, cy: 0, rx: 54, ry: 4, fill: '#c23b2a', opacity: .7 })); });
    this.stL = sv('g'); this.stR = sv('g'); this.panL.append(this.stL); this.panR.append(this.stR);
    const lL = wt(70, 30, o.links, 't2'), lR = wt(350, 30, o.rechts, 't2'); lL.style.fill = WC.gruen; lR.style.fill = WC.rot; svg.append(lL, lR);
    benchChips(host, o.lab || 'Auflegen', o.items.map((_, i) => i), -2, i => o.items[i].t, i => { this.on[i] = !this.on[i]; this.seen[i] = 1; if (this.on[i]) this.drop[i] = 1; this.stack(); });
    this.stack();
  }
  stack() {
    let wl_ = 0, wr = 0; this.o.items.forEach((it, i) => { if (this.on[i]) { if (it.s === 'l') wl_ += it.w || 1; else wr += it.w || 1; } });
    this.at = clamp((wr - wl_) * 4.5, -13, 13); this.seen.diff = wr !== wl_;
  }
  weights() {
    this.stL.innerHTML = ''; this.stR.innerHTML = ''; const off = { l: 0, r: 0 };
    this.o.items.forEach((it, i) => {
      if (!this.on[i]) return; const L = it.s === 'l', w = it.w || 1, h = (this.o.items.filter(q => q.s === it.s).length > 2 ? 13 : 17) + 4 * w, bw = Math.min(108, Math.max(56 + 8 * w, it.t.length * 6 + 16)), g = L ? this.stL : this.stR, y0 = -off[L ? 'l' : 'r'] - h - this.drop[i] * 70;
      const q = sv('g', { transform: `translate(0 ${y0})` });
      q.append(sv('path', { d: `M${-bw / 2} ${h}L${-bw / 2 + 5} 0H${bw / 2 - 5}L${bw / 2} ${h}Z`, fill: L ? 'url(#wg-gruen)' : 'url(#wg-rot)', stroke: '#161616', 'stroke-width': .7 }), sv('rect', { x: -4, y: -5, width: 8, height: 6, rx: 3, fill: L ? '#161616' : '#161616' }));
      const t = wt(0, h / 2 + 4, it.t, 't1 hell'); t.style.fontSize = it.t.length > 17 ? '10px' : '11px'; t.style.fill = '#f4ead2'; t.style.fontWeight = '700'; t.setAttribute('font-size', '10'); q.append(t);
      g.append(q); off[L ? 'l' : 'r'] += h;
    });
  }
  fill() { this.all = 1; }
  tick(dt) {
    dt = Math.min(dt, .05); this.v += ((this.at - this.a) * 30 - this.v * 4.5) * dt; this.a += this.v * dt;
    let ch = 0; this.drop = this.drop.map(d => { const n = Math.max(0, d - dt * 3); if (n !== d) ch = 1; return n; }); if (ch || !this.ww) { this.weights(); this.ww = 1; } if (ch) this.weights();
    const r = this.a * Math.PI / 180; this.beam.setAttribute('transform', `translate(0 74) rotate(${this.a.toFixed(2)} 210 0)`);
    this.panL.setAttribute('transform', `translate(${(210 - Math.cos(r) * 140).toFixed(1)} ${(74 - Math.sin(r) * 140 + 70).toFixed(1)})`);
    this.panR.setAttribute('transform', `translate(${(210 + Math.cos(r) * 140).toFixed(1)} ${(74 + Math.sin(r) * 140 + 70).toFixed(1)})`);
  }
}

/* ---------- Anker: Verpackung mit Preisschild an der Schnur; Streichpreis wird durchgestrichen ---------- */
class Anker {
  constructor(host, o = {}) {
    this.o = o; this.seen = {}; this.mode = 0; this.t = 0; this.s = 0; const rad = o.ware === 'fahrrad';   /* ware: 'fahrrad' zeigt ein Rad statt der Kopfhörer */
    const W = 420, H = 240, svg = this.svg = stage(host, W, H, rad ? 'Ein Fahrrad mit einem Preisschild' : 'Eine Verpackung mit Kopfhörern und einem Preisschild'); panel(svg, W, H);
    if (rad) ikon(svg, 'fahrrad', 140, 134, 5).querySelectorAll('*').forEach(e => e.setAttribute('stroke-width', 1.1)); else {
    sch(svg, 150, 210, 70, 10);
    svg.append(sv('path', { d: 'M90 60L110 44H230L210 60Z', fill: '#161616' }), sv('path', { d: 'M210 60L230 44V196L210 212Z', fill: '#161616' }), sv('rect', { x: 90, y: 60, width: 120, height: 152, rx: 3, fill: 'url(#wg-karte)', stroke: '#161616' }));
    svg.append(sv('rect', { x: 102, y: 74, width: 96, height: 92, rx: 6, fill: 'url(#wg-glas)', stroke: '#161616', 'stroke-opacity': .4 })); ikon(svg, 'kopfhoerer', 150, 118, 1.9);
    const tx = wt(150, 190, 'SOUND PRO', 't2 hell'); tx.style.letterSpacing = '.12em'; svg.append(tx); }
    this.tag = sv('g'); svg.append(this.tag);
    this.tag.append(wl(rad ? 'M4 0Q-26 -58 -66 -48' : 'M4 0Q-8 -36 -32 -46', WC.ink, 1.6), sv('path', { d: 'M-12 0L4 -22H96V22H4Z', fill: 'url(#wg-papier)', stroke: WC.ink, 'stroke-width': 1.6 }), sv('circle', { cx: 4, cy: 0, r: 3.5, fill: '#161616' }));
    this.alt = wt(50, -4, (o.alt || 99) + ' €', 't2'); this.alt.style.fill = '#f4ead2';
    this.str = wl('M28 -9L74 -1', '#c23b2a', 3); this.str.setAttribute('stroke-dasharray', '60'); this.str.setAttribute('stroke-dashoffset', '60');
    this.neu = wt(50, 16, (o.neu || 49) + ' €', 't3'); this.neu.style.fill = '#c23b2a';
    this.tag.append(this.alt, this.str, this.neu);
    benchChips(host, 'Schild', [0, 1], 0, v => v ? 'mit Streichpreis' : 'nur der Preis', v => { this.mode = v; this.t = 0; this.seen[v ? 'mit' : 'ohne'] = 1; });
  }
  fill() { this.all = 1; }
  tick(dt) {
    this.t += dt; this.s += ((this.mode ? 1 : 0) - this.s) * Math.min(1, dt * 5);
    const sw = Math.sin(this.t * 2.2) * 3 * Math.exp(-this.t * .6) + Math.sin(this.t * 1.1) * .8;
    this.tag.setAttribute('transform', `translate(262 128) rotate(${sw.toFixed(2)} -46 -60)`);
    this.alt.style.opacity = this.s; this.str.setAttribute('stroke-dashoffset', (60 * (1 - ease((this.t - .25) / .4) * (this.mode ? 1 : 0))).toFixed(1));
    this.neu.setAttribute('y', (16 - 12 * (1 - this.s)).toFixed(1)); this.neu.setAttribute('font-size', (22 + 6 * (1 - this.s)).toFixed(1));
  }
}

/* ===== Wirtschaft und Recht: Stationen, Teil A (WWG 8 und 9) – selbst geschrieben, 15.12.2026 ===== */
const sn = (...ks) => ctx => ctx.scene.all || ks.every(k => ctx.scene.seen[k]);
const snAny = (...ks) => ctx => ctx.scene.all || ks.some(k => ctx.scene.seen[k]);