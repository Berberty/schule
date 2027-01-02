'use strict';/*teil*/

/* ===== Musik: Klang (im Browser erzeugt, keine Aufnahmen) und Notenbilder (selbst gezeichnet), 24.12.2026 =====
   Jede Szene: constructor(host, o), tick(dt), seen{}, fill(), destroy(). Papier, Tinte, Rot: Rot zeigt, was gerade klingt. */
const MU = { ink: '#161616', pap: '#f4ead2', rot: '#c23b2a', grau: '#8a7660', hell: '#e2d3b1' };
const ml2 = (d, c = MU.ink, w = 2, f = 'none') => sv('path', { d, fill: f, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const mt = (x, y, s, size = 14, a = 'middle', c = MU.ink) => sv('text', { x, y, 'text-anchor': a, class: 'mu-t', style: `font-size:${size}px;fill:${c}`, html: s });
const papier = (host, W, H, label) => { const svg = stage(host, W, H, label); svg.append(sv('rect', { x: 3, y: 3, width: W - 6, height: H - 6, rx: 10, fill: MU.pap, stroke: MU.ink, 'stroke-width': 2.5 })); return svg; };

/* ---------- Klang ---------- */
const TON = {
  ac: null, lauf: 0,
  an() {
    if (!this.ac) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* nur neuere Apple-Geräte */ }
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      const ac = this.ac = new A(), k = ac.createDynamicsCompressor(); k.connect(ac.destination);
      this.aus = ac.createGain(); this.aus.gain.value = 0.55; this.aus.connect(k);
      const n = this.rau = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const welle = a => { const re = new Float32Array(a.length + 1), im = new Float32Array(a.length + 1); a.forEach((v, i) => { im[i + 1] = v; }); return ac.createPeriodicWave(re, im); };
      this.W = { klavier: welle([1, .45, .28, .16, .08, .05, .03]), geige: welle([1, .7, .55, .45, .32, .28, .2, .16, .13, .1, .08, .06]), floete: welle([1, .22, .06, .02]), klarinette: welle([1, .03, .6, .03, .35, .04, .18, .03, .1]), trompete: welle([.7, .9, 1, .85, .65, .5, .36, .25, .17, .12, .08]) };
    }
    if (this.ac.state !== 'running') this.ac.resume();
    return this.ac;
  },
  hz: m => 440 * Math.pow(2, (m - 69) / 12),
  /* ein Ton: MIDI-Nummer m, Beginn t (s ab jetzt), Dauer d */
  ton(m, t = 0, d = .6, inst = 'klavier', v = 1) {
    const ac = this.an(); if (!ac) return; const t0 = ac.currentTime + .03 + t;
    if (inst === 'trommel' || inst === 'klick') return this.schlag(t0, inst, v);
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), hz = this.hz(m);
    o.setPeriodicWave(this.W[inst] || this.W.klavier); o.frequency.value = hz; f.type = 'lowpass'; o.connect(f); f.connect(g); g.connect(this.aus);
    let ende = t0 + d + .12; const G = g.gain; G.setValueAtTime(0.0001, t0);
    if (inst === 'klavier') { const l = Math.max(d, .35) + .5; ende = t0 + l; f.frequency.setValueAtTime(Math.min(9000, hz * 9), t0); f.frequency.exponentialRampToValueAtTime(hz * 2.5, t0 + .7); G.exponentialRampToValueAtTime(.42 * v, t0 + .006); G.exponentialRampToValueAtTime(.16 * v, t0 + .22); G.exponentialRampToValueAtTime(.0004, ende); }
    else {
      const an = { geige: .09, floete: .07, klarinette: .04, trompete: .05 }[inst] || .05, p = { geige: .2, floete: .4, klarinette: .26, trompete: .2 }[inst] || .25;
      G.exponentialRampToValueAtTime(p * v, t0 + an); G.setValueAtTime(p * v, t0 + Math.max(an, d - .04)); G.exponentialRampToValueAtTime(.0004, ende);
      if (inst === 'trompete') { f.frequency.setValueAtTime(hz * 1.5, t0); f.frequency.exponentialRampToValueAtTime(hz * 7 * Math.max(.4, v), t0 + .09); } else f.frequency.value = inst === 'geige' ? 5200 : 7000;
      if (inst === 'geige' || inst === 'floete') { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.6; lg.gain.setValueAtTime(0, t0); lg.gain.linearRampToValueAtTime(hz * (inst === 'geige' ? .007 : .003), t0 + .35); l.connect(lg); lg.connect(o.frequency); l.start(t0); l.stop(ende); this.merk(l); }
      if (inst === 'floete' || inst === 'geige') { const n = ac.createBufferSource(), ng = ac.createGain(), nf = ac.createBiquadFilter(); n.buffer = this.rau; n.loop = true; nf.type = 'bandpass'; nf.frequency.value = inst === 'floete' ? hz * 2 : 3800; ng.gain.setValueAtTime((inst === 'floete' ? .035 : .008) * v, t0); ng.gain.linearRampToValueAtTime(.0001, ende); n.connect(nf); nf.connect(ng); ng.connect(this.aus); n.start(t0); n.stop(ende); this.merk(n); }
    }
    o.start(t0); o.stop(ende + .02); this.merk(o);
  },
  schlag(t0, art, v) {
    const ac = this.ac, g = ac.createGain(), o = ac.createOscillator(); o.connect(g); g.connect(this.aus);
    const kl = art === 'klick', d = kl ? .06 : .5; o.frequency.setValueAtTime(kl ? 1500 : 150, t0); o.frequency.exponentialRampToValueAtTime(kl ? 900 : 62, t0 + d * .6);
    g.gain.setValueAtTime((kl ? .22 : .9) * v, t0); g.gain.exponentialRampToValueAtTime(.0005, t0 + d); o.start(t0); o.stop(t0 + d + .02); this.merk(o);
    if (!kl) { const n = ac.createBufferSource(), ng = ac.createGain(), f = ac.createBiquadFilter(); n.buffer = this.rau; f.type = 'lowpass'; f.frequency.value = 1400; ng.gain.setValueAtTime(.35 * v, t0); ng.gain.exponentialRampToValueAtTime(.0005, t0 + .12); n.connect(f); f.connect(ng); ng.connect(this.aus); n.start(t0); n.stop(t0 + .14); this.merk(n); }
  },
  offen: new Set(), uhr: [],
  merk(n) { this.offen.add(n); n.onended = () => this.offen.delete(n); },
  still() { this.lauf++; this.uhr.forEach(clearTimeout); this.uhr = []; this.offen.forEach(n => { try { n.stop(); } catch (e) { /* schon zu Ende */ } }); this.offen.clear(); },
  /* Folge [{ m: Zahl oder Liste, t, d, i, v }]; zeig(k) je Ton, zeig(-1) am Schluss */
  folge(L, zeig) {
    this.still(); this.an(); let e = 0;
    L.forEach((n, k) => { if (n.m != null) [].concat(n.m).forEach(m => this.ton(m, n.t, n.d, n.i, n.v == null ? 1 : n.v)); if (zeig && !n.stumm) this.uhr.push(setTimeout(() => zeig(k), n.t * 1000 + 40)); e = Math.max(e, n.t + n.d); });
    if (zeig) this.uhr.push(setTimeout(() => zeig(-1), e * 1000 + 90));
  }
};

/* ---------- Noten: Stufe s, c\u0027 = 0, d\u0027 = 1 … ---------- */
const STU = ['c', 'd', 'e', 'f', 'g', 'a', 'h'], HT = [0, 2, 4, 5, 7, 9, 11];
const mod7 = s => ((s % 7) + 7) % 7;
const midi = (s, acc = 0) => 60 + 12 * Math.floor(s / 7) + HT[mod7(s)] + acc;
function nname(s, acc = 0) { const o = Math.floor(s / 7), b = STU[mod7(s)]; let n = acc === 1 ? b + 'is' : acc === -1 ? (b === 'h' ? 'b' : b === 'e' || b === 'a' ? b + 's' : b + 'es') : b; if (o <= -2) n = n[0].toUpperCase() + n.slice(1); return n + (o === 0 ? '\u0027' : o === 1 ? '\u0027\u0027' : ''); }
/* Notensystem: unterste Linie bei yB, Linienabstand 2·h */
const LIN = 6;
const nY = (s, clef, yB, h = LIN) => yB - (s - (clef === 'B' ? -10 : 2)) * h;
function system(g, x1, x2, yB, h = LIN) { for (let i = 0; i < 5; i++) g.append(ml2(`M${x1} ${yB - i * 2 * h}H${x2}`, MU.ink, 1.3)); }
function schluessel(clef, x, yB, h = LIN, c = MU.ink) {
  const k = h / 6, g = sv('g', { transform: `translate(${x} ${clef === 'B' ? yB - 6 * h : yB - 2 * h}) scale(${k})` });
  if (clef === 'B') g.append(sv('circle', { cx: -7, cy: 1, r: 3.7, fill: c }), sv('path', { d: 'M-10 0C-11 -8 -4 -13 3 -13C12 -13 16 -6 15 2C14 14 3 24 -11 30C1 21 8 12 8.5 1C9 -7 6 -11.4 1.5 -11.4C-4 -11.4 -8 -7 -8 -2Z', fill: c }), sv('circle', { cx: 20, cy: -6, r: 2.3, fill: c }), sv('circle', { cx: 20, cy: 6, r: 2.3, fill: c }));
  else g.append(
    sv('path', { d: 'M2.2 9.6C-3 8.4 -5.4 3 -3.4 -1.6C-1.6 -5.8 3 -7.6 7 -6C13 -3.6 13.8 4.6 9.6 9C5 13.6 -4 13.6 -9 8.6C-15.4 2 -13.6 -8.4 -7.6 -15.6C-2 -22.4 5.6 -28.4 7.4 -36.4C8.2 -40.4 7.6 -45.6 5.2 -46.6C1.6 -47.6 -1 -40 -1 -34.4C-1 -28 1 -18 2.6 -9L6.4 13C7.6 20.4 6.6 26.4 0.6 27.4C-3 28 -6.8 26 -7 22.4', fill: 'none', stroke: c, 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    sv('path', { d: 'M9.6 9C5 13.6 -4 13.6 -9 8.6C-15.4 2 -13.6 -8.4 -7.6 -15.6C-3.4 -20.8 1.6 -25 4.8 -30C3 -23.4 -2.4 -19 -6.4 -13.4C-10.8 -7.2 -11.4 1.4 -6.6 6.6C-2.2 11 5 11.2 9.6 9Z', fill: c }),
    sv('path', { d: 'M4 -46.8C8.6 -47.6 10 -40 8.6 -35C7.4 -30.6 4.6 -27 1.4 -24C4 -28.6 5.8 -33 6 -37.6C6.1 -41 5.6 -44.4 3.4 -44.6Z', fill: c }),
    sv('path', { d: 'M7 -6C1.6 -8.6 -4.4 -5 -4.6 1C-4.8 5.4 -1.6 9 2.2 9.6C-1 7.6 -2 4 -1 1C0.2 -2.8 3.6 -5.2 7 -6Z', fill: c }),
    sv('circle', { cx: -3.6, cy: 22, r: 3.7, fill: c }));
  return g;
}
/* Vorzeichen: 1 Kreuz, −1 b, 0 Auflösungszeichen */
function vorz(a, x, y, c = MU.ink, k = 1) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` });
  if (a === 1) g.append(ml2('M-2.4 -10V11M2.4 -11V10', c, 1.5), ml2('M-5.6 -2.6L5.6 -5.6M-5.6 5.6L5.6 2.6', c, 3.2));
  else if (a === -1) g.append(ml2('M-3.4 -16V6.6', c, 1.6), sv('path', { d: 'M-3.4 6.6C2 3.6 5.4 0.4 5 -2.8C4.6 -5.6 0 -5.6 -3.4 -2Z', fill: 'none', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
  else g.append(ml2('M-3.2 -13V6M3.2 -6V13', c, 1.5), ml2('M-3.2 -4L3.2 -6M-3.2 6L3.2 4', c, 3));
  return g;
}
/* Note mit Wert d in Schlägen: 4 Ganze, 2 Halbe, 1 Viertel, .5 Achtel, .25 Sechzehntel; negativ = Pause */
function note(g, x, y, o = {}) {
  const c = o.c || MU.ink, d = o.d == null ? 1 : o.d, G = sv('g'); g.append(G); const hoch = o.hoch != null ? o.hoch : true;
  if (o.yB != null) { for (let l = o.yB + 12; l <= y + 1; l += 12) G.append(ml2(`M${x - 12} ${l}H${x + 12}`, MU.ink, 1.3)); for (let l = o.yB - 60; l >= y - 1; l -= 12) G.append(ml2(`M${x - 12} ${l}H${x + 12}`, MU.ink, 1.3)); }
  const kopf = sv('ellipse', { cx: x, cy: y, rx: d === 4 ? 8.4 : 7, ry: 5.2, transform: `rotate(${d === 4 ? 0 : -20} ${x} ${y})`, fill: d >= 2 ? MU.pap : c, stroke: c, 'stroke-width': d >= 2 ? 2.6 : 1 }); G.append(kopf);
  if (d < 4) { const sx = hoch ? x + 6.4 : x - 6.4, sy = hoch ? y - 36 : y + 36; G.append(ml2(`M${sx} ${y + (hoch ? -2 : 2)}V${sy}`, c, 1.8));
    if (!o.balken) for (let k = 0; k < (d === .5 ? 1 : d === .25 ? 2 : 0); k++) { const f = hoch ? 1 : -1, yy = sy + f * k * 9; G.append(sv('path', { d: `M${sx} ${yy}C${sx + 1} ${yy + f * 8} ${sx + 12} ${yy + f * 10} ${sx + 8} ${yy + f * 22}C${sx + 9} ${yy + f * 14} ${sx + 3} ${yy + f * 11} ${sx} ${yy + f * 9}Z`, fill: c })); } }
  if (o.acc != null) G.append(vorz(o.acc, x - 17, y, c));
  return G;
}
function pause(g, x, yB, d, c = MU.ink) {
  const m = yB - 24, G = sv('g'); g.append(G);
  if (d === 4) G.append(sv('rect', { x: x - 8, y: m - 12, width: 16, height: 6, fill: c }));
  else if (d === 2) G.append(sv('rect', { x: x - 8, y: m - 6, width: 16, height: 6, fill: c }));
  else if (d === 1) G.append(sv('path', { d: `M${x - 4} ${m - 18}L${x + 5} ${m - 6}C${x} ${m - 1} ${x + 1} ${m + 3} ${x + 6} ${m + 9}C${x} ${m + 6} ${x - 5} ${m + 9} ${x + 1} ${m + 18}C${x - 9} ${m + 12} ${x - 7} ${m + 4} ${x + 1} ${m + 5}L${x - 6} ${m - 4}C${x - 1} ${m - 9} ${x - 1} ${m - 12} ${x - 4} ${m - 18}Z`, fill: c }));
  else for (let k = 0, n = d === .25 ? 2 : 1; k < n; k++) { if (!k) G.append(ml2(`M${x + 6} ${m - 8}L${x - 1} ${m + (n > 1 ? 20 : 12)}`, c, 1.8)); const yy = m - 7 + k * 11, xx = x - k * 2.6; G.append(sv('circle', { cx: xx - 4, cy: yy, r: 3, fill: c }), ml2(`M${xx - 4} ${yy + 2}Q${xx + 1} ${yy + 5} ${xx + 6 - k * .4} ${yy - 1}`, c, 1.7)); }
  return G;
}
const mub = (host, defs) => { const row = el('div', { class: 'sc-row' }); defs.filter(Boolean).forEach(([t, fn, kl]) => { const b = el('button', { class: 'btn onbench small' + (kl ? ' ' + kl : ''), type: 'button', text: t }); b.addEventListener('click', () => fn(b)); row.append(b); }); if (host.classList.contains('sc-row')) { host.append(...row.children); return host; } host.append(row); return row; };
const tipp = (svg, x, y, w, h, lab, fn) => { const r = sv('rect', { x, y, width: w, height: h, fill: 'transparent', class: 'mu-tipp', role: 'button', tabindex: 0, 'aria-label': lab }); r.addEventListener('click', fn); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); svg.append(r); return r; };

class Szene { constructor() { this.seen = {}; } fill() { this.all = 1; } tick() {} destroy() { TON.still(); } }

/* ---------- Notenzeile: antippen und anhören ---------- */
class Noten extends Szene {
  /* o: clef, n: [{ s, acc, d }], namen, inst, t (Sekunden je Schlag), linie (rote Linie), wechsel (Schlüssel umschaltbar), rate (Namen erst nach der Lösung) */
  constructor(host, o) {
    super(); this.o = o; this.clef = o.clef || 'V'; const W = 420, H = o.H || 190, svg = this.svg = papier(host, W, H, o.lab || 'Eine Notenzeile zum Antippen'); this.yB = o.yB || 124; this.g = sv('g'); svg.append(this.g);
    const n = o.n.length, dx = Math.min(78, (W - 148) / Math.max(1, n - 1)), x0 = Math.max(104, 238 - dx * (n - 1) / 2); this.dx = dx; this.x = o.n.map((_, i) => x0 + i * dx);
    this.mal(); o.n.forEach((q, i) => tipp(svg, this.x[i] - Math.min(24, dx / 2), 20, Math.min(48, dx), H - 40, 'Note ' + (i + 1), () => this.klang(i)));
    mub(host, [o.wechsel && ['Schlüssel wechseln', () => { this.clef = this.clef === 'V' ? 'B' : 'V'; this.seen.w = 1; this.mal(); this.klang(0); }], [o.knopf || 'Anhören', () => this.alle()]]);
  }
  st(i) { const q = this.o.n[i]; return this.clef === (this.o.clef || 'V') ? q.s : q.s + (this.clef === 'B' ? -12 : 12); }
  mal() {
    const g = this.g, o = this.o; g.innerHTML = ''; system(g, 24, 396, this.yB); if (o.linie != null) g.append(ml2(`M24 ${this.yB - o.linie * 12}H396`, MU.rot, 3)); g.append(schluessel(this.clef, 52, this.yB));
    this.k = o.n.map((q, i) => { const s = this.st(i), y = nY(s, this.clef, this.yB), mitte = this.yB - 24, a = i === this.an, G = note(g, this.x[i], y, { d: q.d, acc: q.acc, c: a ? MU.rot : MU.ink, hoch: y > mitte, yB: this.yB }); if ((o.namen && !o.rate) || this.auf || (a && !o.rate)) g.append(mt(this.x[i], this.yB + 48, nname(s, q.acc || 0), 17, 'middle', a ? MU.rot : MU.ink)); return G; });
    o.n.forEach((q, i) => { if (q.p) pause(g, this.x[i] + this.dx * .52, this.yB, q.p); if (q.strich) g.append(ml2(`M${this.x[i] + this.dx / 2 + 2} ${this.yB - 48}V${this.yB}`, MU.ink, 1.6)); });
  }
  klang(i) { const q = this.o.n[i], t = this.o.t || .5; this.seen[i] = 1; this.an = i; this.mal(); TON.folge([{ m: midi(this.st(i), q.acc || 0), t: 0, d: Math.max(.5, (q.d || 1) * t), i: this.o.inst }]); }
  alle() { let t = 0; const u = this.o.t || .5; this.seen.alle = 1; this.o.n.forEach((_, i) => { this.seen[i] = 1; }); TON.folge(this.o.n.map((q, i) => { const e = { m: midi(this.st(i), q.acc || 0), t, d: (q.d || 1) * u * .95, i: this.o.inst }; t += ((q.d || 1) + (q.p || 0)) * u; return e; }), k => { this.an = k; this.mal(); }); }
  reveal() { this.auf = 1; this.mal(); }
}

/* ---------- Klaviatur mit Notenzeile ---------- */
class Tasten extends Szene {
  /* o: von (Stufe), n (weiße Tasten), fest: [[s, acc]…] hervorgehoben, schritte: Bögen mit 1 / ½ zwischen den festen Tönen, akk: Knöpfe zerlegt/zusammen, wahl: [[Name, fest]…], ohneNamen */
  constructor(host, o = {}) {
    super(); this.o = o; this.von = o.von || 0; this.nw = o.n || 8; const W = 420, H = o.H || 214, svg = this.svg = papier(host, W, H, 'Eine Klaviatur, darüber die Notenzeile'); this.fest = o.wahl ? o.wahl[0][1] : o.fest || []; this.wi = 0;
    this.no = sv('g'); this.ta = sv('g'); this.bo = sv('g'); svg.append(this.no, this.ta, this.bo); this.tw = 388 / this.nw; this.y0 = H - 92; this.an = new Set(); this.mal();
    if (o.wahl) this.w = wahl(host, '', o.wahl.map((_, i) => i), 0, i => o.wahl[i][0], i => { this.wi = i; this.fest = o.wahl[i][1]; this.seen['w' + i] = 1; this.an.clear(); this.mal(); this.folge(); });
    if (this.fest.length) mub(this.w || host, [[o.akk ? 'Nacheinander' : 'Anhören', () => this.folge()], o.akk && ['Zusammen', () => this.zusammen()]]);
  }
  key(s, a) { return a === 1 ? s + '#' : a === -1 ? this.key(s - 1, 1) : String(s); }
  spiel(s, a) { this.an = new Set([this.key(s, a)]); this.letzte = [s, a]; this.seen[nname(s, a)] = 1; this.seen.an = 1; this.mal(); TON.folge([{ m: midi(s, a), t: 0, d: .6 }]); }
  folge() { const u = this.o.t || .42; this.seen.alle = 1; this.seen['f' + this.wi] = 1; TON.folge(this.fest.map(([s, a = 0], i) => ({ m: midi(s, a), t: i * u, d: u })), k => { this.an = new Set(k < 0 ? [] : [this.key(...this.fest[k])]); this.jetzt = k; this.mal(); }); }
  zusammen() { this.seen.zus = 1; this.jetzt = -2; this.an = new Set(this.fest.map(f => this.key(f[0], f[1] || 0))); this.mal(); TON.folge([{ m: this.fest.map(([s, a = 0]) => midi(s, a)), t: 0, d: 1.6, v: .6 }], k => { if (k < 0) { this.an.clear(); this.jetzt = -1; this.mal(); } }); }
  mal() {
    const { no, ta, bo, y0, tw } = this, H = 78; no.innerHTML = ta.innerHTML = bo.innerHTML = ''; const yB = 76, F = new Set(this.fest.map(f => this.key(f[0], f[1] || 0)));
    system(no, 16, 404, yB); no.append(schluessel('V', 40, yB));
    const L = this.fest.length ? this.fest : this.letzte ? [this.letzte] : [], x = i => this.fest.length ? L.length > 9 ? 86 + L.slice(1, i + 1).reduce((a, q) => a + (q[1] ? 33 : 19), 0) : 86 + i * Math.min(42, 300 / Math.max(1, L.length - 1)) : 150;
    L.forEach(([s, a = 0], i) => { const an = this.jetzt === i || this.jetzt === -2 || !this.fest.length; note(no, this.o.akk && this.jetzt === -2 ? 210 : x(i), nY(s, 'V', yB), { d: 1, acc: a || null, c: an ? MU.rot : MU.ink, hoch: this.o.akk && this.jetzt === -2 ? Math.min(...L.map(q => q[0])) + Math.max(...L.map(q => q[0])) < 12 : s < 6, yB }); });
    if (!this.fest.length && this.letzte) no.append(mt(200, 60, nname(...this.letzte), 26, 'start', MU.rot)); if (!L.length) no.append(sv('rect', { x: 150, y: 40, width: 160, height: 24, rx: 5, fill: MU.pap }), mt(230, 57, 'Tippe eine Taste an.', 15));
    const mx = {};
    for (let i = 0; i < this.nw; i++) { const s = this.von + i, k = String(s), an = this.an.has(k), X = 16 + i * tw; mx[k] = X + tw / 2; ta.append(sv('rect', { x: X, y: y0, width: tw - 1.5, height: H, rx: 3, fill: an ? MU.rot : F.has(k) ? '#fff' : '#fffaf0', stroke: MU.ink, 'stroke-width': 1.6 })); if (!this.o.ohneNamen) ta.append(sv('text', { x: X + tw / 2, y: y0 + H - 9, 'text-anchor': 'middle', class: 'mu-n', style: `font-size:16px;fill:${an ? '#fff' : MU.ink}`, text: nname(s) })); if (F.has(k) && !an) ta.append(sv('circle', { cx: X + tw / 2, cy: y0 + H - 32, r: 4.5, fill: MU.rot })); tipp(ta, X, y0, tw, H, 'Taste ' + nname(s), () => this.spiel(s, 0)); }
    for (let i = 0; i < this.nw - 1; i++) { const s = this.von + i; if ([2, 6].includes(mod7(s))) continue; const k = s + '#', an = this.an.has(k), X = 16 + (i + 1) * tw - tw * .3; mx[k] = X + tw * .3; ta.append(sv('rect', { x: X, y: y0, width: tw * .6, height: H * .56, rx: 2, fill: an ? MU.rot : MU.ink })); if (F.has(k) && !an) ta.append(sv('circle', { cx: X + tw * .3, cy: y0 + H * .4, r: 4.5, fill: MU.rot, stroke: '#fff', 'stroke-width': 1.2 })); const b = (this.fest.find(f => f[1] === -1 && this.key(f[0], -1) === k)); tipp(ta, X, y0, tw * .6, H * .56, 'schwarze Taste', () => b ? this.spiel(b[0], -1) : this.spiel(s, 1)); }
    if (this.o.schritte || this.auf) this.fest.slice(1).forEach((f, i) => { const p = this.fest[i], h = midi(f[0], f[1] || 0) - midi(p[0], p[1] || 0), a = mx[this.key(p[0], p[1] || 0)], b = mx[this.key(f[0], f[1] || 0)]; if (a == null || b == null) return; const halb = h === 1; bo.append(ml2(`M${a} ${y0 - 3}Q${(a + b) / 2} ${y0 - 17} ${b} ${y0 - 3}`, halb ? MU.rot : MU.grau, halb ? 3 : 1.8)); if (this.o.akk) bo.append(mt((a + b) / 2, y0 - 13, h + ' Halbtöne', 13, 'middle', MU.rot)); });
  }
  reveal() { this.auf = 1; this.mal(); }
}

/* ---------- Note selbst schreiben ---------- */
class Setzer extends Szene {
  constructor(host, o) {
    super(); this.o = o; this.v = o.start || 2; const W = 420, H = 190, svg = this.svg = papier(host, W, H, 'Notenzeile: Tippe an die Stelle, an der die Note stehen soll'); this.yB = 124; this.g = sv('g'); svg.append(this.g);
    const f = tipp(svg, 90, 30, 310, 135, 'Notenzeile', () => {}); f.addEventListener('click', e => { const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * H; if (e.clientY) this.setz(Math.round((this.yB - y) / LIN) + (o.clef === 'B' ? -10 : 2)); });
    mub(host, [['▲ höher', () => this.setz(this.v + 1)], ['▼ tiefer', () => this.setz(this.v - 1)]]); this.mal();
  }
  setz(v) { const u = this.o.clef === 'B' ? -12 : 0; this.v = clamp(v, u, u + 12); this.seen.an = 1; this.mal(); TON.folge([{ m: midi(this.v), t: 0, d: .6 }]); }
  mal() { const g = this.g, y = nY(this.v, this.o.clef, this.yB); g.innerHTML = ''; system(g, 24, 396, this.yB); g.append(schluessel(this.o.clef || 'V', 52, this.yB)); note(g, 240, y, { c: MU.rot, hoch: y > this.yB - 24, yB: this.yB }); if (this.auf) g.append(mt(290, y + 6, nname(this.v), 20, 'start', MU.rot)); }
  reveal() { this.auf = 1; this.mal(); }
  fill() { this.all = 1; this.v = this.o.ziel; this.auf = 1; this.mal(); }
}
Task.schreib = o => ctx => { ctx.okText = o.ok; let n = 0; const b = el('button', { class: 'btn small ghost', type: 'button', text: 'Note prüfen' });
  b.addEventListener('click', () => { if (ctx.over) return; const S1 = ctx.scene; if (!S1.seen.an) { ctx.note('info', '<b>Erst ausprobieren.</b> Schiebe die rote Note mit den Knöpfen oder tippe in die Zeile.'); lockeBild(ctx.sceneEl, true); return; }
    n++; if (S1.v === S1.o.ziel) { b.disabled = true; ctx.finish(scoreTries(ctx.max, n), o.ok, 'ok'); } else { const w = `Das ist ein ${nname(S1.v)}. `; if (n >= 3) { b.disabled = true; S1.fill(); ctx.finish(0, w + o.ok, 'no'); } else ctx.note('no', w + (S1.v < S1.o.ziel ? 'Die Note muss höher.' : 'Die Note muss tiefer.')); } });
  ctx.ui.append(b); };

/* ---------- Intervalle abzählen ---------- */
const IVN = ['Prime', 'Sekunde', 'Terz', 'Quarte', 'Quinte', 'Sexte', 'Septime', 'Oktave'];
class Intervall extends Szene {
  constructor(host, o = {}) {
    super(); this.o = o; this.v = o.v || 0; const svg = this.svg = papier(host, 420, 200, 'Zwei Töne auf der Notenzeile und die Stufen dazwischen'); this.g = sv('g'); svg.append(this.g);
    regler(host, 'oberer Ton', [0, 1, 2, 3, 4, 5, 6, 7], this.v, v => nname(v), v => { this.v = v; this.seen[v] = 1; this.seen.an = 1; this.mal(); this.klang(); }); mub(host, [['Anhören', () => this.klang()]]); this.mal();
  }
  klang() { this.seen.alle = 1; TON.folge([{ m: 60, t: 0, d: .5 }, { m: midi(this.v), t: .5, d: .5 }, { m: [60, midi(this.v)], t: 1.05, d: 1, v: .7 }]); }
  mal() { const g = this.g, yB = 92; g.innerHTML = ''; system(g, 24, 396, yB); g.append(schluessel('V', 50, yB));
    for (let i = 0; i <= 7; i++) { const x = 100 + i * 40, da = i <= this.v, r = i === 0 || i === this.v; if (da) note(g, x, nY(i, 'V', yB), { d: 4, c: r ? MU.rot : MU.hell, yB }); if (da) { g.append(sv('circle', { cx: x, cy: 146, r: 13, fill: r ? MU.rot : MU.pap, stroke: r ? MU.rot : MU.ink, 'stroke-width': 1.6 }), sv('text', { x, y: 151.5, 'text-anchor': 'middle', class: 'mu-n', style: `font-size:16px;fill:${r ? '#fff' : MU.ink}`, text: i + 1 })); g.append(mt(x, 178, nname(i), 15)); } }
    if (this.o.name || this.auf) g.append(mt(396, 24, IVN[this.v], 18, 'end', MU.rot)); }
  reveal() { this.auf = 1; this.mal(); }
}

/* ---------- Monochord: Saite teilen ---------- */
class Monochord extends Szene {
  constructor(host) { super(); this.a = 1; this.t = 9; const svg = this.svg = papier(host, 420, 190, 'Ein Monochord: ein Holzkasten mit einer Saite und einem verschiebbaren Steg'); this.g = sv('g'); this.sa = ml2('', MU.rot, 3); 
    svg.append(sv('path', { d: 'M24 112H396L388 150H32Z', fill: MU.ink }), sv('path', { d: 'M150 124h120l-5 12h-110z', fill: MU.pap, opacity: .9 }), ml2('M40 112L46 78L52 112ZM368 112L374 78L380 112Z', MU.ink, 2, MU.ink), this.g, this.sa); this.rd = mt(210, 34, '', 17); svg.append(this.rd);
    const wz = wahl(host, 'Saite', [1, .5], 1, v => v === 1 ? 'ganz' : 'halb', v => { this.a = v; this.seen[v] = 1; this.zupf(); }); mub(wz, [['Zupfen', () => this.zupf()]]); this.tick(0); }
  zupf() { this.seen['z' + this.a] = 1; this.t = 0; TON.folge([{ m: this.a === 1 ? 57 : 69, t: 0, d: 1.4 }]); }
  tick(dt) { this.t += dt; const x2 = 46 + 328 * this.a, A = 13 * Math.exp(-this.t * 1.7) * Math.sin(this.t * (this.a === 1 ? 26 : 52)); this.sa.setAttribute('d', `M46 78Q${(46 + x2) / 2} ${(78 + 2 * A).toFixed(1)} ${x2} 78`);
    if (this.w === this.a) return; this.w = this.a; this.g.innerHTML = ''; if (this.a < 1) this.g.append(ml2(`M${x2} 78H374`, MU.grau, 1.6), ml2(`M${x2 - 8} 112L${x2} 78L${x2 + 8} 112Z`, MU.ink, 2, MU.ink)); this.g.append(ml2(`M46 170H${x2}M46 164V176M${x2} 164V176`, MU.rot, 2)); this.rd.textContent = this.a === 1 ? 'Die ganze Saite schwingt.' : 'Nur die halbe Saite schwingt.'; }
}

/* ---------- Rhythmus: Noten, Schläge, laufender Zeiger ---------- */
const DN = { 4: 'Ganze', 2: 'Halbe', 1: 'Viertel', .5: 'Achtel', .25: 'Sechzehntel' };
function zeichneRh(g, L, x0, sw, y, an = -1) { /* Noten auf einer Linie; Achtel und Sechzehntel innerhalb eines Schlags mit Balken */
  let t = 0; const P = L.map(d => { const p = { d: Math.abs(d), r: d < 0, t }; t += p.d; return p; });
  P.forEach((p, i) => { p.x = x0 + p.t * sw + (p.d === .25 ? 7 : 12); const nb = q => q && !q.r && q.d < 1 && !p.r && p.d < 1 && Math.floor(q.t + 1e-6) === Math.floor(p.t + 1e-6); p.b = nb(P[i - 1]) || nb(P[i + 1]); const c = i === an ? MU.rot : MU.ink; if (p.r) pause(g, p.x, y + (p.d === 4 ? 36 : p.d === 2 ? 24 : 18), p.d, c); else note(g, p.x, y, { d: p.d, c, balken: p.b });
    const q = P[i + 1], sz = w => nb(w) && w.d === .25; if (p.b && p.d === .25 && !sz(P[i - 1]) && !sz(q)) g.append(ml2(`M${p.x + 6.4} ${y - 27}h${nb(q) ? 9 : -9}`, MU.ink, 5)); /* Stummelbalken: einzelne Sechzehntel neben einer Achtel */
    if (nb(q)) { q.x = x0 + q.t * sw + (q.d === .25 ? 7 : 12); g.append(ml2(`M${p.x + 6.4} ${y - 35}H${q.x + 6.4}`, MU.ink, 5)); if (p.d === .25 && q.d === .25) g.append(ml2(`M${p.x + 6.4} ${y - 27}H${q.x + 6.4}`, MU.ink, 5)); } });
  return P;
}
class Rhythmus extends Szene {
  /* o: wahl: [[Name, [Dauern]]…], hoer: Noten erst nach der Lösung, takt: Schläge */
  constructor(host, o) {
    super(); this.o = o; this.N = o.takt || 4; this.L = o.wahl[0][1]; this.an = -1; this.z = -1; const svg = this.svg = papier(host, 420, 184, o.hoer ? 'Eine Trommel, die im Rhythmus aufleuchtet' : 'Noten über einer Reihe von Schlägen'); this.g = sv('g'); this.p = ml2('', MU.rot, 2.4); svg.append(this.g, this.p); this.x0 = 56; this.sw = 332 / this.N;
    const wz = o.wahl.length > 1 ? wahl(host, '', o.wahl.map((_, i) => i), 0, i => o.wahl[i][0], i => { this.L = o.wahl[i][1]; this.seen[i] = 1; this.seen.an = 1; this.spiel(); }) : host;
    mub(wz, [[o.hoer ? 'Rhythmus anhören' : 'Anhören', () => this.spiel()]]); this.mal();
  }
  spiel() { const u = .62; let t = 0; this.seen.alle = 1; const F = []; this.L.forEach(d => { const a = Math.abs(d); F.push({ m: d < 0 ? null : 67, t, d: a * u * .92, i: this.o.hoer ? 'trommel' : 'klarinette', v: .9 }); t += a * u; }); const n = F.length; for (let k = 0; k < this.N; k++) F.push({ m: 60, t: k * u, d: .05, i: 'klick', v: .8, stumm: 1 }); this.zt = 0; this.u = u; this.lz = 1; TON.folge(F, k => { this.an = k < n ? k : -1; if (k < 0) this.lz = 0; this.puls = k >= 0 && this.L[k] > 0 ? 1 : 0; this.mal(); }); }
  mal() { const g = this.g; g.innerHTML = ''; const { x0, sw, N } = this, y = 84;
    if (this.o.hoer && !this.auf) { const r = this.an >= 0 && this.L[this.an] > 0; g.append(sv('path', { d: 'M150 62V104C150 122 270 122 270 104V62Z', fill: MU.ink }), sv('ellipse', { cx: 210, cy: 62, rx: 60, ry: 15, fill: r ? MU.rot : MU.pap, stroke: MU.ink, 'stroke-width': 3 }), ml2('M152 74L172 114L192 78L210 118L228 78L248 114L268 74', MU.pap, 1.6)); if (r) g.append(ml2('M136 46Q124 58 132 72M284 46Q296 58 288 72M122 38Q104 58 116 80M298 38Q316 58 304 80', MU.rot, 2.6)); }
    else { g.append(ml2(`M24 ${y}H396`, MU.ink, 1.3), mt(38, y - 5, N, 22), mt(38, y + 17, 4, 22), ml2(`M392 ${y - 24}V${y + 24}M397 ${y - 24}V${y + 24}`, MU.ink, 2)); zeichneRh(g, this.L, x0, sw, y, this.an);
      let t = 0; this.L.forEach((d, i) => { const a = Math.abs(d); g.append(sv('rect', { x: x0 + t * sw + 1.5, y: 112, width: a * sw - 3, height: 13, rx: 3, fill: d < 0 ? 'none' : i === this.an ? MU.rot : MU.grau, stroke: MU.grau, 'stroke-width': 1.3, 'stroke-dasharray': d < 0 ? '3 3' : 'none' })); t += a; }); }
    for (let k = 0; k < N; k++) g.append(ml2(`M${x0 + k * sw} 134V144`, MU.ink, 1.6), sv('circle', { cx: x0 + (k + .5) * sw, cy: 156, r: 12, fill: 'none', stroke: MU.ink, 'stroke-width': 1.6 }), mt(x0 + (k + .5) * sw, 161.5, k + 1, 16)); g.append(ml2(`M${x0} 139H${x0 + N * sw}`, MU.ink, 1.6)); }
  tick(dt) { if (!this.lz) { this.p.setAttribute('d', ''); return; } this.zt += dt; const x = Math.min(this.x0 + this.N * this.sw, this.x0 + this.zt / this.u * this.sw); this.p.setAttribute('d', `M${x.toFixed(1)} 104V146`); }
  reveal() { this.auf = 1; this.mal(); }
}
/* Takt selbst füllen */
class Taktbau extends Szene {
  constructor(host, o = {}) { super(); this.o = o; this.L = []; this.an = -1; const svg = this.svg = papier(host, 420, 178, 'Ein leerer Viervierteltakt'); this.g = sv('g'); svg.append(this.g);
    mub(host, [2, 1, .5, .25].map(d => [DN[d], () => this.dazu(d)])); mub(host, [['Zurücknehmen', () => { this.L.pop(); this.mal(); }], ['Anhören', () => this.spiel()]]); this.mal(); }
  sum() { return this.L.reduce((a, d) => a + d, 0); }
  dazu(d) { this.seen.an = 1; if (this.sum() + d > 4) { this.voll = 1; this.mal(); this.voll = 0; return; } this.L.push(d); TON.folge([{ m: 67, t: 0, d: d * .5, i: 'klarinette' }]); this.mal(); }
  spiel() { let t = 0; TON.folge(this.L.map(d => { const e = { m: 67, t, d: d * .5, i: 'klarinette' }; t += d * .55; return e; }), k => { this.an = k; this.mal(); }); }
  mal() { const g = this.g, x0 = 56, sw = 83, y = 84; g.innerHTML = ''; g.append(ml2(`M24 ${y}H396`, MU.ink, 1.3), mt(38, y - 5, 4, 22), mt(38, y + 17, 4, 22), ml2(`M392 ${y - 24}V${y + 24}M397 ${y - 24}V${y + 24}`, MU.ink, 2)); zeichneRh(g, this.L, x0, sw, y, this.an); let t = 0; this.L.forEach((d, i) => { g.append(sv('rect', { x: x0 + t * sw + 1.5, y: 114, width: d * sw - 3, height: 15, rx: 3, fill: i === this.an ? MU.rot : MU.grau })); t += d; });
    g.append(sv('rect', { x: x0, y: 111, width: 4 * sw, height: 21, rx: 4, fill: 'none', stroke: this.voll ? MU.rot : MU.ink, 'stroke-width': this.voll ? 3.5 : 1.8 })); for (let k = 1; k < 4; k++) g.append(ml2(`M${x0 + k * sw} 111V132`, MU.ink, 1)); g.append(mt(210, 158, this.voll ? 'Das passt nicht mehr in den Takt.' : t === 4 ? 'Der Takt ist voll.' : `${String(t).replace('.', ',')} von 4 Schlägen`, 15, 'middle', this.voll || t === 4 ? MU.rot : MU.ink)); }
  fill() { this.all = 1; this.L = [2, 1, .5, .5]; this.mal(); }
}
Task.takt = o => ctx => { ctx.okText = o.ok; let n = 0; const b = el('button', { class: 'btn small ghost', type: 'button', text: 'Takt prüfen' });
  b.addEventListener('click', () => { if (ctx.over) return; const s = ctx.scene.sum(), arten = new Set(ctx.scene.L).size; if (!s) { ctx.note('info', '<b>Erst ausprobieren.</b> Tippe auf einen Notenwert, dann wandert er in den Takt.'); lockeBild(ctx.sceneEl, true); return; }
    if (s < 4) { ctx.note('info', 'Der Takt ist noch nicht voll. Achte auf den Balken unter den Noten.'); return; } if (arten < 2) { n++; ctx.note('no', 'Voll ist er. Verwende noch einen zweiten Notenwert.'); return; } b.disabled = true; ctx.finish(ctx.max, o.ok, 'ok'); }); ctx.ui.append(b); };

/* ---------- Metronom ---------- */
const TEMPI = [['Adagio', 60], ['Andante', 84], ['Moderato', 108], ['Allegro', 138], ['Presto', 184]];
const LIED = [[7, .5], [5, .5], [4, .5], [5, .5], [2, 1], [4, .5], [2, .5], [1, .5], [2, .5], [0, 1]]; /* eigene kleine Melodie */
class Metronom extends Szene {
  constructor(host) { super(); this.i = -1; this.ph = 0; const svg = this.svg = papier(host, 420, 204, 'Ein Metronom, dessen Pendel im gewählten Tempo schwingt');
    svg.append(sv('path', { d: 'M174 32H246L282 186H138Z', fill: MU.ink }), sv('path', { d: 'M184 46H236L254 142H166Z', fill: MU.pap }), ...[58, 74, 90, 106, 122].map(y => ml2(`M200 ${y}H220`, MU.grau, 1.6))); this.pe = sv('g', {}, ml2('M0 0V-128', MU.ink, 3.4), this.gw = sv('path', { d: 'M-10 -8H10L7 8H-7Z', fill: MU.rot })); svg.append(this.pe, sv('path', { d: 'M158 146H262L272 186H148Z', fill: MU.ink })); this.rd = mt(66, 100, '', 24, 'middle', MU.rot); this.r2 = mt(354, 100, '', 16); svg.append(this.rd, this.r2);
    wahl(host, '', [0, 1, 2, 3, 4], -1, i => TEMPI[i][0], i => { this.i = i; this.ph = 0; this.seen[i] = 1; this.seen.an = 1; this.rd.textContent = TEMPI[i][0]; this.r2.innerHTML = `<tspan x="354">${TEMPI[i][1]} Schläge</tspan><tspan x="354" dy="19">je Minute</tspan>`; this.spiel(); }); this.tick(0); }
  spiel() { const u = 60 / TEMPI[this.i][1]; let t = 0; const F = LIED.map(([s, d]) => { const e = { m: midi(s), t, d: d * u * .95 }; t += d * u; return e; }); for (let k = 0; k * u < t; k++) F.push({ m: 60, t: k * u, d: .05, i: 'klick', stumm: 1 }); this.lz = t; TON.folge(F); }
  tick(dt) { const b = this.i < 0 ? 0 : TEMPI[this.i][1]; if (this.lz > 0) { this.lz -= dt; this.ph += dt * b / 60; } const a = b ? 24 * Math.cos(Math.PI * this.ph) * (this.lz > 0 ? 1 : .0) : 0; this.pe.setAttribute('transform', `translate(210 166) rotate(${a.toFixed(1)})`); this.gw.setAttribute('transform', `translate(0 ${b ? -112 + (b - 60) * .5 : -80})`); }
}

/* ---------- Dynamik: Trommel, Schlägel und Schallbögen ---------- */
const DYN = [['pp', 'sehr leise', .05], ['p', 'leise', .12], ['mp', 'mittelleise', .24], ['mf', 'mittellaut', .42], ['f', 'laut', .7], ['ff', 'sehr laut', 1.05]];
class Dynamik extends Szene {
  constructor(host, o = {}) { super(); this.i = -1; this.t = 9; const svg = this.svg = papier(host, 420, 200, 'Eine Pauke mit Schlägel, die Schallbögen zeigen die Lautstärke'); this.b = sv('g'); svg.append(this.b, sv('path', { d: 'M150 106C150 168 184 178 210 178S270 168 270 106Z', fill: MU.ink }), ml2('M172 160L160 188M248 160L260 188M210 176V188', MU.ink, 4)); this.fe = sv('ellipse', { cx: 210, cy: 104, rx: 62, ry: 13, fill: MU.pap, stroke: MU.ink, 'stroke-width': 3.4 }); this.sl = sv('g', {}, ml2('M0 0L52 -18', MU.ink, 4), sv('circle', { r: 9, fill: MU.rot })); svg.append(this.fe, this.sl); this.rd = mt(56, 40, '', 34, 'middle', MU.rot); this.rd.style.fontStyle = 'italic'; this.r2 = mt(56, 62, '', 15); svg.append(this.rd, this.r2);
    wahl(host, '', [0, 1, 2, 3, 4, 5], -1, i => DYN[i][0], i => { this.i = i; this.t = 0; this.seen[i] = 1; this.seen.an = 1; this.rd.textContent = DYN[i][0]; this.r2.textContent = o.stumm ? '' : DYN[i][1]; const v = DYN[i][2]; TON.folge([0, .45, .9].map(t => ({ m: 60, t, d: .4, i: 'trommel', v }))); }).querySelectorAll('button').forEach(b => b.classList.add('einh', 'kursiv')); this.tick(0); }
  tick(dt) { this.t += dt; const k = this.i < 0 ? 0 : (this.i + 1), q = this.t < 1.4 ? (this.t % .45) / .45 : 1, h = this.t < 1.4 ? Math.sin(Math.PI * q) * (12 + 8 * k) : 26; this.sl.setAttribute('transform', `translate(214 ${(92 - h).toFixed(1)}) rotate(${(-h * .25).toFixed(1)})`); this.fe.setAttribute('fill', this.t < 1.4 && q < .3 ? MU.rot : MU.pap); this.b.innerHTML = ''; if (this.t < 1.6) for (let j = 0; j < k; j++) { const r = 74 + j * 12 + 6 * q, a = .5; this.b.append(ml2(`M${210 - r * Math.cos(a)} ${108 - r * Math.sin(a)}A${r} ${r} 0 0 0 ${210 - r * Math.cos(a)} ${108 + r * Math.sin(a)}M${210 + r * Math.cos(a)} ${108 - r * Math.sin(a)}A${r} ${r} 0 0 1 ${210 + r * Math.cos(a)} ${108 + r * Math.sin(a)}`, MU.rot, 1.6 + k * .35)); } }
}

/* ===== Instrumente als Scherenschnitt, selbst gezeichnet. Rot: was schwingt. Jedes in einem Feld 130 × 150 um den Nullpunkt ===== */
const INS = {
  geige: ['Geige', 'die Saiten', g => { const b = sv('g', { transform: 'rotate(28) translate(0 -4)' }); g.append(b);
    b.append(sv('path', { d: 'M0 -12C-9 -13 -20 -9 -20 3C-20 9 -17 12 -15 16C-12 20 -13 26 -16 29C-22 34 -26 40 -25 49C-24 62 -12 66 0 66S24 62 25 49C26 40 22 34 16 29C13 26 12 20 15 16C17 12 20 9 20 3C20 -9 9 -13 0 -12Z', fill: MU.ink }), sv('path', { d: 'M-3.4 -12L-2.6 -56H2.6L3.4 -12Z', fill: MU.ink }), ml2('M0 -56C-1 -64 7 -67 8 -61C8.4 -58 4 -57 4 -60', MU.ink, 3.4), ml2('M-9 -53H9M-9 -59H7', MU.ink, 2.6), ml2('M-11 20C-7 22 -11 34 -8 37M11 20C7 22 11 34 8 37', MU.pap, 1.7), sv('path', { d: 'M-4 44H4L3 60H-3Z', fill: MU.pap }), sv('path', { d: 'M-9 32Q0 26 9 32V34H-9Z', fill: MU.pap }));
    b.append(ml2('M-2.7 -52L-3.6 46M-.9 -52L-1.2 46M.9 -52L1.2 46M2.7 -52L3.6 46', MU.rot, .95)); g.append(ml2('M-58 34L52 -12', MU.ink, 2.6), ml2('M-57 38L52 -8', MU.grau, 1.2)); }],
  trompete: ['Trompete', 'die Lippen am Mundstück', g => { g.append(ml2('M-52 -12H24', MU.ink, 5), ml2('M24 -12C36 -12 36 16 24 16H-26C-40 16 -40 -12 -26 -12', MU.ink, 5), sv('path', { d: 'M18 -14.5C38 -15 48 -22 58 -36V12C48 -2 38 -9 18 -9.5Z', fill: MU.ink }), ...[-14, -3, 8].flatMap(x => [sv('rect', { x: x - 4, y: -21, width: 8, height: 45, rx: 2, fill: MU.ink, stroke: MU.pap, 'stroke-width': 1.2 }), ml2(`M${x} -21V-28M${x - 3.6} -29H${x + 3.6}`, MU.ink, 2.4)]), sv('path', { d: 'M-52 -15.5L-61 -19V-5L-52 -8.5Z', fill: MU.rot })); }],
  klarinette: ['Klarinette', 'ein dünnes Rohrblatt', g => { const b = sv('g', { transform: 'rotate(32)' }); g.append(b); b.append(sv('path', { d: 'M-4.5 -46H4.5L5.5 44C6 52 9 58 13 62H-13C-9 58 -6 52 -5.5 44Z', fill: MU.ink }), sv('path', { d: 'M-4 -47L-1 -68H2.6L4 -47Z', fill: MU.ink }), sv('path', { d: 'M4 -47L2.6 -68L5 -66L6 -47Z', fill: MU.rot }), ml2('M-6 -44H6M-6 -18H6M-6 14H6M-6 42H6', MU.pap, 1.6), ...[-36, -28, -8, 0, 8, 24, 32].map(y => sv('circle', { cx: 0, cy: y, r: 2.5, fill: MU.pap })), ml2('M8 -32V-20M8 -8V10M-8 20V38', MU.ink, 2.2)); }],
  floete: ['Querflöte', 'die Luft an der Kante', g => { const b = sv('g', { transform: 'rotate(-14)' }); g.append(b); b.append(sv('rect', { x: -62, y: -4, width: 124, height: 8, rx: 3, fill: MU.ink }), sv('ellipse', { cx: -42, cy: -3, rx: 8, ry: 5, fill: MU.ink }), sv('ellipse', { cx: -42, cy: -4, rx: 4, ry: 2.4, fill: MU.rot }), ...[-16, -6, 4, 14, 26, 36, 46].map(x => sv('g', {}, sv('ellipse', { cx: x, cy: -5.5, rx: 4.4, ry: 2.6, fill: MU.ink }), ml2(`M${x - 2.4} -5.4H${x + 2.4}`, MU.pap, 1))), ml2('M-22 7H50', MU.ink, 1.6), ml2('M-60 -22Q-50 -20 -45 -11M-54 -28Q-44 -24 -40 -13', MU.rot, 1.8)); }],
  pauke: ['Pauke', 'das Fell', g => { g.append(sv('path', { d: 'M-44 -10C-44 34 -20 44 0 44S44 34 44 -10Z', fill: MU.ink }), sv('ellipse', { cx: 0, cy: -11, rx: 45, ry: 10, fill: MU.rot, stroke: MU.ink, 'stroke-width': 3 }), ml2('M-28 30L-38 58M28 30L38 58M0 42V58', MU.ink, 3.6), ml2('M-30 -1V10M-14 3V14M14 3V14M30 -1V10', MU.pap, 1.8), ml2('M14 -26L44 -56M-10 -24L-34 -54', MU.ink, 3), sv('circle', { cx: 13, cy: -25, r: 6, fill: MU.ink }), sv('circle', { cx: -9, cy: -23, r: 6, fill: MU.ink })); }],
  klavier: ['Klavier', 'die Saiten im Innern', g => { g.append(sv('path', { d: 'M-52 2L-46 -50C-20 -58 10 -44 28 -30C42 -20 54 -18 56 -10V2Z', fill: MU.ink }), sv('path', { d: 'M-58 2H58V16H-58Z', fill: MU.ink }), ...[0, 1, 2, 3, 4, 5].map(k => ml2(`M${-44 + k * 5} -2L${-38 + k * 13} ${-46 + k * 4}`, MU.rot, 1.3)), sv('rect', { x: -66, y: 8, width: 22, height: 6, fill: MU.pap, stroke: MU.ink, 'stroke-width': 1.6 }), ml2('M-60 8V14M-55 8V14M-50 8V14', MU.ink, 1.6), ml2('M-46 16V58M46 16V58M0 16V52', MU.ink, 5), ml2('M-7 54H7', MU.ink, 3)); }]
};
const MOTIV = [[0, .5], [2, .5], [4, .5], [7, 1], [4, .5], [5, .5], [4, 1.2]]; /* eigenes Motiv */
function insKlang(k, u = .42, v = 1) { let t = 0; return k === 'pauke' ? [0, 1, 1.5, 2, 3].map(q => ({ m: 60, t: q * u, d: .4, i: 'trommel', v: .9 * v })) : MOTIV.map(([s, d]) => { const e = { m: midi(s + (k === 'floete' ? 7 : 0)), t: t * u, d: d * u * .96, i: k, v }; t += d; return e; }); }
class Orchester extends Szene {
  /* o: ks: Liste, namen, quelle (was schwingt), raetsel: Instrument verborgen */
  constructor(host, o) { super(); this.o = o; const n = o.ks.length, W = 420, z = n > 3 ? 2 : 1, sp = Math.ceil(n / z), H = z === 2 ? 250 : 184, svg = this.svg = papier(host, W, H, o.raetsel ? 'Hinter einem Vorhang spielt ein Instrument' : 'Instrumente zum Antippen: ' + o.ks.map(k => INS[k][0]).join(', ')); this.G = {}; const bw = 400 / sp, bh = (H - 18) / z;
    if (o.raetsel) { this.k = o.ks[0]; this.g = sv('g'); svg.append(this.g); this.vor(); mub(host, [['Instrument anhören', () => this.spiel(this.k)]]); return; }
    o.ks.forEach((k, i) => { const x = 10 + (i % sp + .5) * bw, y = 9 + Math.floor(i / sp) * bh, f = z === 2 ? .7 : .95, r = sv('rect', { x: x - bw / 2 + 4, y: y + 3, width: bw - 8, height: bh - 6, rx: 8, fill: 'none', stroke: MU.rot, 'stroke-width': 3, opacity: 0 }), g = sv('g', { transform: `translate(${x} ${y + (bh - 20) / 2}) scale(${f})` }); INS[k][2](g); svg.append(r, g, mt(x, y + bh - 9, INS[k][0], 15)); this.G[k] = { r, g, x, y: y + (bh - 20) / 2, f }; tipp(svg, x - bw / 2, y, bw, bh, INS[k][0], () => this.spiel(k)); });
    this.rd = o.quelle && el('div', { class: 'sc-cap', text: 'Tippe ein Instrument an.' }); if (this.rd) host.append(this.rd); }
  vor() { this.g.innerHTML = ''; if (this.auf) { const g = sv('g', { transform: 'translate(210 82) scale(1.1)' }); INS[this.k][2](g); this.g.append(g, mt(210, 172, INS[this.k][0], 18, 'middle', MU.rot)); } else { for (let i = 0; i < 12; i++) this.g.append(sv('path', { d: `M${90 + i * 20} 26Q${96 + i * 20} 90 ${90 + i * 20} 158H${110 + i * 20}Q${104 + i * 20} 90 ${110 + i * 20} 26Z`, fill: i % 2 ? MU.rot : '#a33023' })); this.g.append(ml2('M78 26H342', MU.ink, 6), mt(210, 104, '?', 44, 'middle', MU.pap)); } }
  spiel(k) { this.seen[k] = 1; this.seen.an = 1; this.seen.alle = 1; this.jetzt = k; this.t = 0; for (const q in this.G) this.G[q].r.setAttribute('opacity', q === k ? 1 : 0); if (this.rd) this.rd.textContent = `${INS[k][0]}: Es schwingt ${INS[k][1]}.`.replace('schwingt die Saiten', 'schwingen die Saiten').replace('schwingt die Lippen', 'schwingen die Lippen'); TON.folge(insKlang(k), i => { if (i < 0) this.jetzt = null; }); }
  tick(dt) { if (this.o.raetsel) return; this.t = (this.t || 0) + dt; for (const k in this.G) { const q = this.G[k], a = k === this.jetzt ? Math.sin(this.t * 15) * 1.6 : 0; if (q.a === a) continue; q.a = a; q.g.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${a.toFixed(2)}) scale(${q.f})`); } }
  reveal() { if (this.o.raetsel) { this.auf = 1; this.vor(); } }
}
/* Zwei Fassungen einer kleinen Geschichte */
class Geschichte extends Szene {
  constructor(host) { super(); this.x = 0; const svg = this.svg = papier(host, 420, 186, 'Eine Maus läuft über ein Regalbrett, am Ende steht eine Kanne'); svg.append(sv('rect', { x: 14, y: 126, width: 392, height: 10, fill: MU.ink }), ml2('M50 136V172M370 136V172', MU.ink, 6)); this.m = sv('g', {}, sv('path', { d: 'M-24 0C-24 -20 4 -24 18 -8L28 -2C26 2 20 1 14 1Z', fill: MU.ink }), sv('circle', { cx: 10, cy: -15, r: 6.5, fill: MU.ink }), sv('circle', { cx: 18, cy: -6, r: 1.6, fill: MU.pap }), ml2('M-22 -2C-38 -2 -36 -16 -50 -12', MU.ink, 2.4)); this.k = sv('g', {}, sv('path', { d: 'M-18 0C-24 -20 -18 -34 -12 -46H12C18 -34 24 -20 18 0Z', fill: MU.rot }), ml2('M16 -38C34 -38 32 -12 19 -12', MU.rot, 5), ml2('M-10 -46L-20 -54', MU.rot, 5)); svg.append(this.k, this.m);
    mub(host, [['Fassung 1', () => this.los(1)], ['Fassung 2', () => this.los(2)]]); this.tick(0); }
  los(f) { this.seen[f] = 1; this.seen.an = 1; this.t = 0; this.f = f; const F = [], a = f === 1; for (let i = 0; i < 8; i++) F.push({ m: midi([7, 8, 7, 9, 7, 8, 7, 6][i]), t: i * .34, d: .16, v: a ? .09 : 1 }); [0, .16, .32, .5].forEach((q, i) => F.push({ m: a ? 60 : midi(7 - i), t: 3 + q, d: .35, i: a ? 'trommel' : 'klavier', v: a ? 1.1 : .08 })); TON.folge(F); }
  tick(dt) { if (this.t == null) this.t = -1; else if (this.t >= 0) this.t += dt; const t = Math.max(0, this.t), p = clamp(t / 2.8, 0, 1), f = clamp((t - 2.95) / .5, 0, 1); this.m.setAttribute('transform', `translate(${(70 + p * 214).toFixed(1)} ${(125 - Math.abs(Math.sin(t * 9)) * (p > 0 && p < 1 ? 4 : 0)).toFixed(1)})`); this.k.setAttribute('transform', `translate(${342 + f * 42} ${126 + f * f * 44}) rotate(${(f * 100).toFixed(0)})`); }
}

/* ===== Musik: weitere Klänge und Werkzeuge (24.12.2026): Rolle, Raster, Bauplan, Dirigat, Abtastung, Zeitstrahl, Schnitt ===== */
(() => { const an0 = TON.an, ton0 = TON.ton, schlag0 = TON.schlag;
  TON.an = function () { const neu = !this.ac, ac = an0.call(this); if (neu && ac) { const w = a => ac.createPeriodicWave(new Float32Array(a.length + 1), Float32Array.from([0, ...a])); Object.assign(this.W, { orgel: w([1, .8, .35, .6, .05, .25, .05, .35]), cembalo: w([.5, .6, .8, .7, .6, .5, .45, .4, .35, .3, .25, .2]), chor: w([1, .5, .6, .2, .12, .05]), bass: w([1, .6, .25, .1]), gitarre: w([1, .7, .4, .3, .12, .1]), egitarre: w([1, .8, .9, .7, .8, .55, .6, .4, .45, .3, .3, .2]), synth: w([1, .5, .33, .25, .2, .17, .14, .125, .11, .1]) }); } return ac; };
  TON.ton = function (m, t = 0, d = .6, i = 'klavier', v = 1) {
    if (['snare', 'hihat', 'bum', 'klatsch'].includes(i)) { const ac = this.an(); if (ac) this.schlag2(ac.currentTime + .03 + t, i, v); return; }
    if (!['orgel', 'cembalo', 'chor', 'bass', 'gitarre', 'egitarre', 'synth'].includes(i)) return ton0.call(this, m, t, d, i, v);
    const ac = this.an(); if (!ac) return; const t0 = ac.currentTime + .03 + t, zupf = ['cembalo', 'gitarre', 'bass'].includes(i), g = ac.createGain(), G = g.gain, p = ({ orgel: .16, cembalo: .3, chor: .14, bass: .5, gitarre: .42, egitarre: .13, synth: .17 })[i] * v, a = ({ chor: .12, orgel: .03, synth: .02 })[i] || .006, ende = t0 + (zupf ? Math.max(d, .3) + .35 : d + .1), f = ac.createBiquadFilter(), hz = this.hz(m);
    f.type = 'lowpass'; f.frequency.value = ({ bass: 900, chor: 2200, egitarre: 3200, synth: 2600, gitarre: 3600 })[i] || 8000; f.connect(g); g.connect(this.aus); G.setValueAtTime(.0001, t0); G.exponentialRampToValueAtTime(p, t0 + a); if (!zupf) G.setValueAtTime(p, t0 + Math.max(a, d - .03)); G.exponentialRampToValueAtTime(.0004, ende);
    (i === 'chor' ? [-5, 0, 6] : i === 'synth' ? [-6, 6] : [0]).forEach(c => { const o = ac.createOscillator(); o.setPeriodicWave(this.W[i]); o.frequency.value = hz; o.detune.value = c; o.connect(f); o.start(t0); o.stop(ende + .02); this.merk(o); }); };
  TON.schlag2 = function (t0, i, v) { if (i === 'bum') return schlag0.call(this, t0, 'trommel', v); const ac = this.ac, n = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), d = ({ snare: .16, hihat: .05, klatsch: .09 })[i]; n.buffer = this.rau; f.type = i === 'klatsch' ? 'bandpass' : 'highpass'; f.frequency.value = ({ snare: 1500, hihat: 7000, klatsch: 1300 })[i]; g.gain.setValueAtTime(({ snare: .4, hihat: .16, klatsch: .8 })[i] * v, t0); g.gain.exponentialRampToValueAtTime(.0005, t0 + d); n.connect(f); f.connect(g); g.connect(this.aus); n.start(t0, Math.random() * .5); n.stop(t0 + d + .02); this.merk(n); };
})();
/* Notentext: 'c4 e4:.5 -:1 c4+e4+g4:2' (Tonname, Oktave wie c4 = c\u0027, Dauer in Schlägen, - = Pause) → [[Töne, Beginn, Dauer]…] */
const TN = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, h: 11, b: 10, cis: 1, dis: 3, fis: 6, gis: 8, ais: 10, des: 1, es: 3, ges: 6, as: 8 };
const mid = x => { const m = /^([a-h](?:is|es|s)?)(\d)$/.exec(x); if (!m) throw new Error('Ton ' + x); return 12 * (+m[2] + 1) + TN[m[1]]; };
const NT = str => { let t = 0; return str.trim().split(/\s+/).map(w => { const [a, d = 1] = w.split(':'), r = [a === '-' ? null : a.split('+').map(mid), t, +d]; t += +d; return r; }); };
const ntL = L => L.length ? L[L.length - 1][1] + L[L.length - 1][2] : 0;
const spielT = (S1, u = .4, kurz = .95) => S1.flatMap(v => NT(v.n).filter(q => q[0]).map(q => ({ m: q[0], t: q[1] * u, d: q[2] * u * (v.k || kurz), i: v.i, v: (v.v || 1) * (S1.length > 2 ? .7 : 1) })));
const wahlz = (Z, host, o) => o.wahl.length > 1 ? wahl(host, '', o.wahl.map((_, i) => i), 0, i => o.wahl[i][0], i => { Z.wi = i; Z.neu && Z.neu(); Z.spiel(); }) : host;

/* ---------- Rolle: Stimmen als Papierstreifen, Höhe = Tonhöhe, Länge = Dauer ---------- */
class Rolle extends Szene {
  /* o.wahl: [[Name, [{ n: Notentext, i: Klang, v, k: Kürze }…], Sekunden je Schlag]…]; o.st: Namen der Stimmen; o.zu: Bild erst nach der Lösung; o.gleich: gleiche Höhenskala für alle */
  constructor(host, o) { super(); this.o = o; this.wi = 0; const svg = this.svg = papier(host, 420, 196, o.lab || 'Papierstreifen zeigen Höhe und Dauer der Töne'); this.g = sv('g'); this.p = ml2('', MU.rot, 2); svg.append(this.g, this.p); mub(wahlz(this, host, o), [['Anhören', () => this.spiel()]]); this.neu(); }
  neu() { const [, V, u = .4] = this.o.wahl[this.wi]; this.u = u; this.V = V.map(v => NT(v.n)); this.T = Math.max(...this.V.map(ntL)); const M = (this.o.gleich ? this.o.wahl.flatMap(w => w[1].map(v => NT(v.n))) : this.V).flat().flatMap(q => q[0] || []); this.a = Math.min(...M) - 1; this.b = Math.max(...M) + 1; this.t = -1; this.mal(); }
  mal() { const g = this.g, st = this.o.st, y0 = st ? 34 : 18, H = 178 - y0, h = Math.min(13, H / (this.b - this.a + 1)), y = m => y0 + (this.b - m) / (this.b - this.a) * (H - h), sw = 380 / this.T; g.innerHTML = ''; if (this.o.zu && !this.auf) { g.append(mt(210, 112, '?', 52)); this.B = []; return; }
    if (st) st.forEach((n, i) => { const x = 24 + i * 380 / st.length; g.append(sv('rect', { x, y: 12, width: 16, height: 10, rx: 2, ...this.farb(i) }), mt(x + 22, 22, n, 14, 'start')); });
    this.B = this.V.flatMap((L, i) => L.filter(q => q[0]).flatMap(q => q[0].map(m => { const r = sv('rect', { x: 20 + q[1] * sw + .8, y: y(m), width: Math.max(3, q[2] * sw * (this.o.wahl[this.wi][1][i].k || 1) - 1.6), height: h, rx: Math.min(3, h / 2), ...this.farb(i) }); g.append(r); return { r, a: q[1], e: q[1] + q[2], f: r.getAttribute('fill') }; }))); }
  farb(i) { return [{ fill: MU.ink, stroke: MU.ink }, { fill: MU.grau, stroke: MU.grau }, { fill: '#fffaf0', stroke: MU.ink, 'stroke-width': 1.6 }, { fill: '#c9b48c', stroke: MU.grau }][i % 4]; }
  spiel() { this.seen['f' + this.wi] = 1; this.seen.alle = 1; TON.folge(spielT(this.o.wahl[this.wi][1], this.u)); this.t = 0; this.l = 1; }
  tick(dt) { if (!this.l) return; this.t += dt; const z = (this.t - .05) / this.u; if (z > this.T + .2) { this.l = 0; this.p.setAttribute('d', ''); this.B.forEach(q => q.r.setAttribute('fill', q.f)); return; } if (this.B.length) this.p.setAttribute('d', `M${(20 + Math.min(this.T, Math.max(0, z)) * 380 / this.T).toFixed(1)} 26V184`); this.B.forEach(q => q.r.setAttribute('fill', z >= q.a && z < q.e ? MU.rot : q.f)); }
  reveal() { this.auf = 1; this.mal(); }
}
/* ---------- Raster: Schlagzeug zum Antippen ---------- */
const RI = { Becken: 'hihat', Snare: 'snare', Trommel: 'bum', Klatschen: 'klatsch', Stampfen: 'bum', Schnipsen: 'hihat', Glocke: ['klavier', 88], hoch: ['gitarre', 67], tief: ['gitarre', 55], Bass: ['bass', 40], Silben: 'klatsch', Puls: 'klick' };
class Raster extends Szene {
  /* o.wahl: [[Name, { Reihe: 'x..x' }, Sekunden je Feld, swing, Beschriftung]…]; o.z: Beschriftung der Felder für alle */
  constructor(host, o) { super(); this.o = o; this.wi = 0; this.sp = -1; const svg = this.svg = papier(host, 420, 176, 'Ein Raster: Jede Zeile ist ein Klang, jede Spalte ein Zeitpunkt'); this.g = sv('g'); svg.append(this.g); mub(wahlz(this, host, o), [['Anhören', () => this.spiel()]]); this.neu(); }
  neu() { const w = this.o.wahl[this.wi]; this.R = Object.entries(w[1]).map(([n, p]) => [n, [...p].map(c => c === 'X' ? 2 : c === 'x' ? 1 : 0)]); this.u = w[2] || .2; this.sw = w[3] || 0; this.sp = -1; this.mal(); }
  mal() { const g = this.g, N = this.R[0][1].length, x0 = 88, w = 318 / N, h = Math.min(38, 128 / this.R.length), y0 = 22 + (128 - h * this.R.length) / 2; g.innerHTML = ''; const z = this.o.wahl[this.wi][4] || this.o.z || (N === 8 ? '1 u 2 u 3 u 4 u' : N === 16 ? '1 . . . 2 . . . 3 . . . 4 . . .' : [...Array(N)].map((_, i) => i + 1).join(' ')).split(' ');
    this.R.forEach(([n, P], r) => { g.append(mt(16, y0 + r * h + h / 2 + 5, n, 15, 'start')); P.forEach((v, i) => { const x = x0 + i * w, an = i === this.sp && v; g.append(sv('rect', { x: x + 1.5, y: y0 + r * h + 2, width: w - 3, height: h - 4, rx: 4, fill: an ? MU.rot : v ? MU.ink : MU.hell, stroke: i === this.sp ? MU.rot : 'none', 'stroke-width': 2 })); if (v === 2 && !an) g.append(sv('circle', { cx: x + w / 2, cy: y0 + r * h + h / 2, r: 4, fill: MU.pap })); tipp(g, x, y0 + r * h, w, h, n + ' ' + (Z => Z[i] === 'u' ? Z[i - 1] + ' und' : Z.includes('u') ? Z[i] : i + 1)([].concat(z).join(' ').split(' ')), () => { P[i] = P[i] ? 0 : 1; this.seen.tipp = 1; this.mal(); if (P[i]) this.ein(n, 0, 1); }); }); });
    (Array.isArray(z) ? z : z.split(' ')).forEach((c, i) => c !== '.' && g.append(mt(x0 + (i + .5) * w, 168, c, 14))); }
  ein(n, t, v) { const k = RI[n] || 'klatsch'; Array.isArray(k) ? TON.ton(k[1], t, .2, k[0], v) : TON.ton(60, t, .2, k, v); }
  spiel() { this.seen['f' + this.wi] = 1; this.seen.alle = 1; const N = this.R[0][1].length, W = Math.max(1, Math.min(4, Math.round(3.4 / (N * this.u)))), F1 = [], T = i => (i + (i % 2 ? this.sw : 0)) * this.u; for (let i = 0; i < N * W; i++) F1.push({ m: null, t: T(i), d: this.u }); TON.folge(F1, k => { this.sp = k < 0 ? -1 : k % N; this.mal(); }); for (let i = 0; i < N * W; i++) this.R.forEach(([n, P]) => { const v = P[i % N]; if (v) this.ein(n, T(i), v === 2 ? 1 : W ? .6 : 1); }); }
}
/* ---------- Bauplan: Formteile zum Antippen ---------- */
class Bauplan extends Szene {
  /* o.wahl: [[Name, 'A B A']…]; o.m: { A: [Notentext | Stimmen, Klang] }; o.lang: { A: 'Refrain' }; o.u */
  constructor(host, o) { super(); this.o = o; this.wi = 0; this.an = -1; const svg = this.svg = papier(host, 420, 176, 'Der Bauplan eines Stücks: Jeder Baustein ist ein Formteil'); this.g = sv('g'); svg.append(this.g); mub(wahlz(this, host, o), [['Anhören', () => this.spiel()]]); this.neu(); }
  neu() { this.T = this.o.wahl[this.wi][1].split(' '); this.an = -1; this.mal(); }
  V(c) { const m = this.o.m[c]; return typeof m === 'string' ? [{ n: m, i: this.o.i || 'klavier' }] : m; }
  mal() { const g = this.g, n = this.T.length, sp = this.o.sp || (n > 7 ? Math.ceil(n / 2) : n), z = Math.ceil(n / sp), w = Math.min(120, 392 / sp), hh = z > 2 ? 42 : 62, x0 = 210 - w * sp / 2, y0 = 88 - z * (hh + 10) / 2, U = [...new Set(this.T)]; g.innerHTML = '';
    this.T.forEach((c, i) => { const x = x0 + (i % sp) * w, y = y0 + Math.floor(i / sp) * (hh + 10), an = i === this.an, k = U.indexOf(c), f = an ? MU.rot : [MU.ink, MU.grau, '#fffaf0', '#c9b48c', '#5b4a38'][k % 5], hell = !an && (k % 5 === 2 || k % 5 === 3); g.append(sv('rect', { x: x + 3, y, width: w - 6, height: hh, rx: 7, fill: f, stroke: MU.ink, 'stroke-width': 1.8 }), sv('text', { x: x + w / 2, y: y + hh / 2 + 8, 'text-anchor': 'middle', class: 'mu-n', style: `font-size:${c.length > 2 ? Math.min(20, w * 1.7 / c.length) : 24}px;fill:${hell ? MU.ink : '#fffaf0'}`, text: c })); tipp(g, x, y, w, hh, 'Teil ' + c, () => { this.seen[c] = 1; this.an = i; this.mal(); TON.folge(spielT(this.V(c), this.o.u || .32), q => { if (q < 0) { this.an = -1; this.mal(); } }); }); }); }
  spiel() { this.seen['f' + this.wi] = 1; this.seen.alle = 1; const u = this.o.u || .32, L = []; let t = 0; const st = []; this.T.forEach((c, i) => { const V = this.V(c), l = Math.max(...V.map(v => ntL(NT(v.n)))) * u; st.push([t, i]); spielT(V, u).forEach(q => L.push({ ...q, t: q.t + t })); t += l; }); TON.folge(L); st.forEach(([a, i]) => TON.uhr.push(setTimeout(() => { this.an = i; this.mal(); }, a * 1000 + 40))); TON.uhr.push(setTimeout(() => { this.an = -1; this.mal(); }, t * 1000 + 60)); }
}
/* ---------- Dirigieren ---------- */
const DIR = { 2: [[0, -62], [14, 30], [0, -62]], 3: [[0, -62], [0, 34], [66, 6], [0, -62]], 4: [[0, -62], [0, 34], [-62, 8], [66, 4], [0, -62]] };
class Dirigat extends Szene {
  constructor(host, o = {}) { super(); this.w = o.w || [2, 3, 4]; this.n = this.w[0]; this.t = 0; const svg = this.svg = papier(host, 420, 190, 'Die Bahn des Taktstocks mit den Schlagzahlen'); this.g = sv('g'); this.d = sv('g', {}, ml2('M0 0L30 34', MU.ink, 3), sv('circle', { r: 7, fill: MU.rot })); svg.append(this.g, this.d); const z = o.fest ? host : wahl(host, '', this.w, this.n, v => v + 'er-Takt', v => { this.n = v; this.mal(); this.spiel(); }); mub(z, [['Anhören', () => this.spiel()]]); this.mal(); this.tick(0); }
  pt(i, u) { const P = DIR[this.n], a = P[i], b = P[i + 1], q = u * u * (3 - 2 * u), h = i === 0 ? 0 : i === P.length - 2 ? 10 : -26 * Math.sin(Math.PI * q); return [210 + 1.25 * (a[0] + (b[0] - a[0]) * q), 100 + a[1] + (b[1] - a[1]) * q + h * (i === P.length - 2 ? Math.sin(Math.PI * q) : 1)]; }
  mal() { const g = this.g, Z = []; g.innerHTML = ''; for (let i = 0; i < this.n; i++) { let d = ''; for (let j = 0; j <= 14; j++) { const p = this.pt(i, j / 14); d += (j ? 'L' : 'M') + p.map(v => v.toFixed(1)).join(' '); } const e1 = this.pt(i, 1); g.append(ml2(d, MU.grau, 2.6)); if (!this.o_zu || this.auf) Z.push(sv('circle', { cx: e1[0], cy: e1[1], r: 11, fill: '#fffaf0', stroke: MU.ink, 'stroke-width': 1.6 }), mt(e1[0], e1[1] + 5.5, i + 1, 16)); } g.append(...Z); }
  spiel() { this.seen['f' + this.w.indexOf(this.n)] = 1; this.seen.alle = 1; const u = .6, L = []; for (let i = 0; i < this.n * 3; i++) L.push({ m: i % this.n ? 60 : 67, t: (i + 1) * u /* Ton, wenn der Punkt bei der Zahl ankommt; die erste Abwärtsbewegung ist stumm */, d: .3, i: 'klavier', v: i % this.n ? .4 : 1 }); TON.folge(L); this.t = 0; this.l = this.n * 3; }
  tick(dt) { if (this.l) { this.t += dt / .6; if (this.t > this.l) this.l = 0; } const z = this.l ? this.t : 0, i = ((Math.floor(z) % this.n) + this.n) % this.n, p = this.l ? this.pt((i + 0) % this.n, z % 1) : [210, 17]; this.d.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`); }
}
/* ---------- Abtasten: aus der Welle werden Zahlen ---------- */
class Abtast extends Szene {
  constructor(host) { super(); this.n = 8; const svg = this.svg = papier(host, 420, 180, 'Eine Schallwelle und ihre Messpunkte'); this.g = sv('g'); svg.append(this.g); regler(host, 'Messpunkte', [4, 6, 8, 12, 16, 24, 32, 48, 64], 8, v => String(v), v => { this.n = v; this.seen['n' + v] = 1; this.seen.an = 1; this.mal(); }); this.mal(); }
  mal() { const g = this.g, f = u => 88 - 48 * Math.sin(u * 4 * Math.PI) - 18 * Math.sin(u * 12 * Math.PI + .6), X = u => 24 + 372 * u; g.innerHTML = ''; let d = ''; for (let i = 0; i <= 200; i++) d += (i ? 'L' : 'M') + X(i / 200).toFixed(1) + ' ' + f(i / 200).toFixed(1); g.append(ml2('M24 88H396', MU.grau, 1.2)); let t = ''; for (let i = 0; i < this.n; i++) { const x = X(i / this.n), y = f((i + .5) / this.n); t += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}H${X((i + 1) / this.n).toFixed(1)}`; } g.append(ml2(d, MU.ink, 2), ml2(t, MU.rot, 3), mt(396, 172, this.n + ' Messpunkte', 15, 'end', MU.rot)); }
}
/* ---------- Zeitstrahl ---------- */
class Zeit extends Szene {
  /* o.n: [[Jahr, Name, Text]…], o.von, o.bis */
  constructor(host, o) { super(); this.o = o; this.k = -1; const svg = this.svg = papier(host, 420, 176, 'Zeitstrahl: ' + o.n.map(q => q[0] + ' ' + q[1]).join(', ')); this.g = sv('g'); svg.append(this.g); this.c = el('div', { class: 'sc-cap', text: 'Tippe die Punkte an.' }); host.append(this.c); this.mal(); }
  mal() { const { von, bis, n } = this.o, g = this.g, X = j => 34 + (j - von) / (bis - von) * 352; g.innerHTML = ''; g.append(ml2('M20 92H400M392 85L401 92L392 99', MU.ink, 3)); n.forEach(([j, name], i) => { const x = X(j), o = i % 2 === 0, an = i === this.k, h = [44, 44, 26, 26][i % 4], a = x < 70 ? 'start' : x > 350 ? 'end' : 'middle', tx = a === 'start' ? x - 14 : a === 'end' ? x + 14 : x; g.append(ml2(`M${x} 92V${o ? 92 - h : 92 + h}`, an ? MU.rot : MU.grau, 1.8), sv('circle', { cx: x, cy: 92, r: 8, fill: an ? MU.rot : MU.ink }), mt(tx, o ? 92 - h - 20 : 92 + h + 16, name, 14, a, an ? MU.rot : MU.ink), mt(tx, o ? 92 - h - 5 : 92 + h + 31, j, 14, a, an ? MU.rot : MU.grau)); tipp(g, x - 22, o ? 10 : 84, 44, 82, name, () => { this.k = i; this.seen[i] = 1; this.seen.an = 1; this.c.textContent = j + ': ' + n[i][2]; this.mal(); }); }); }
}
/* ---------- Scherenschnitt als Folienbild; Ton nur, wenn jemand auf Abspielen tippt ---------- */
class Schnitt extends Szene {
  constructor(host, o) { super(); const sz = MS[o.s]; if (!sz) throw new Error('Szene fehlt: ' + o.s); const box = el('div', { class: 'wsn' }); host.append(box); let auto = 1, stumm = 1;
    this.api = SCHNITT.spieler(box, sz, { alt: sz.alt, onStart: () => { this.seen.an = 1; if (!auto) { stumm = 0; if (sz.ton) TON.folge(spielT(sz.ton, sz.u || .4)); } },
      onEnd: () => { const b = box.querySelector('.schnitt-play'); if (stumm && sz.ton) { b.textContent = '▶'; b.setAttribute('aria-label', 'Mit Ton abspielen'); } } });   /* der Vorlauf ist stumm: erst der Tipp auf ▶ bringt den Ton */
    box.addEventListener('click', () => { if (!sz.ton) return; const b = box.querySelector('.schnitt-play'); if (b && b.textContent !== '❚❚') TON.still(); });
    setTimeout(() => { if (box.isConnected && !this.weg) this.api.start(true); auto = 0; }, 450); }
  destroy() { this.weg = 1; try { this.api.halt(); } catch (x) { /* schon weg */ } TON.still(); }
}
const SN = q => sc(Schnitt, { s: q });
const RO = (wahl, o = {}) => sc(Rolle, { wahl, ...o }), RA = (wahl, o = {}) => sc(Raster, { wahl, ...o }), BP = (wahl, m, o = {}) => sc(Bauplan, { wahl, m, ...o }), ZT = (von, bis, ...n) => sc(Zeit, { von, bis, n }), OK = (...ks) => sc(Orchester, { ks, quelle: 1 }), TA = o => sc(Tasten, o);