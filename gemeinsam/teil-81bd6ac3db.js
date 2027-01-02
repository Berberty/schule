'use strict';/*teil*/
/* ===================== Ethik: Menschen (Bausteine aus bio5-mensch.html, siehe claude/menschenfiguren-anleitung.md) ===================== */
/* Kleidung reihum, damit nie zwei Figuren gleich aussehen; die Farbe des Oberteils trägt die Bedeutung der Szene */
const KLEID = [
  { top: 'tshirt', bottom: 'lang', hairC: '#5a3a22', skin: '#e8b994', pants: '#3d5283', shoe: '#4a8ae0' },
  { top: 'lang', bottom: 'rock', hair: 'lang', hairC: '#2b1d14', skin: '#c68f62', pants: '#4b3b6e', shoe: '#7a4a2a', armR: 'locker', tilt: 4 },
  { top: 'hoodie', bottom: 'lang', hairC: '#c99a52', skin: '#f0c6a2', pants: '#2f3a4e', shoe: '#e5e9f2', sole: '#c9ced9', c2: '#f2f4f8', armL: 'tasche' },
  { top: 'tshirt', muster: 'streifen', c2: '#f2f4f8', bottom: 'kurz', hair: 'bob', hairC: '#7a3b1e', skin: '#e3ad86', pants: '#59683a', shoe: '#d0573c', feet: 0.6, tilt: -3 },
  { top: 'lang', bottom: 'lang', hairC: '#1a1410', skin: '#8d5a3b', pants: '#6b5a44', shoe: '#38302a', armL: 'locker', armR: 'tasche' },
  { top: 'tshirt', muster: 'balken', c2: '#ffd75e', bottom: 'lang', hair: 'lang', hairC: '#b5762f', skin: '#efc19c', pants: '#3a4f7a', shoe: '#9b6ad6', tilt: 3 }];
let FIGN = 0, FIGS = null;
function figStart(s) { const r = s.ownerSVGElement || s; if (r === FIGS) return; FIGS = r; let h = 7; for (const c of (r.getAttribute('aria-label') || '')) h = (h * 31 + c.charCodeAt(0)) % 100003; FIGN = h; }
const kleid = () => KLEID[FIGN % KLEID.length];
/* feste Zufallszahlen je Figur: jedes Laden sieht gleich aus, aber keine zwei Figuren stehen gleich da */
const figZ = (n, j) => { let h = (n * 2654435761 + j * 40503 + 12345) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return (h % 10007) / 10007; };
const ARME = ['haengen', 'haengen', 'locker', 'tasche'];
function figVar(n) {
  const z = j => figZ(n, j);
  return { o: { armL: ARME[Math.floor(z(1) * 4)], armR: ARME[Math.floor(z(2) * 3)], tilt: (z(3) - 0.5) * 10, feet: z(4) * 0.9 },
    k: 0.98 + 0.04 * z(5), dx: (z(6) - 0.5) * 6 };
}
/* Tiefe: Wer weiter hinten steht (Füße höher im Bild), wird zuerst gezeichnet; nach jeder Verschiebung neu geordnet */
function figTiefe(p) {
  if (!p) return; const F = [...p.children].filter(e => e.figY), slots = F.map(e => [e.previousSibling, e]);
  const sorted = F.slice().sort((a, b) => a.figY() - b.figY()); if (sorted.every((e, i) => e === F[i])) return;
  const marker = F.map(e => { const m = document.createComment(''); p.insertBefore(m, e); return m; });
  marker.forEach((m, i) => { p.insertBefore(sorted[i], m); }); marker.forEach(m => m.remove());
}
function figHuelle(s, x, y, k, inner) {
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(inner);
  g.figY = () => { const m = /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/.exec(g.getAttribute('transform') || ''); return m ? +m[2] : 0; };
  const set0 = g.setAttribute.bind(g); g.setAttribute = (n, v) => { set0(n, v); if (n === 'transform') figTiefe(g.parentNode); };
  s.append(g); figTiefe(s); return g;
}
/* Brustbild (artBust aus Biologie), Unterkante bei (x, y), Höhe etwa 124·k; clip: Pfad, der das Bild begrenzt */
function brustbild(s, x, y, col, k = 1, o = {}, clip = null) {
  const R = s.ownerSVGElement || s, g = sv('g', clip ? { 'clip-path': `url(#${(() => { const id = gid('cb'), c = sv('clipPath', { id }); c.append(sv('path', { d: clip })); let d = R.querySelector('defs'); if (!d) { d = sv('defs', {}); R.prepend(d); } d.append(c); return id; })()})` } : {});
  const b = BIO.artBust(col, o), w = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); w.append(b); g.append(w); s.append(g); g.w = w; return g;
}
/* Spielstein für Brettspiele (kein Mensch) */
function spielstein(s, x, y, col, k = 1) { const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }); g.append(sv('path', { d: 'M-10 0C-10 -10 -6 -16 0 -16S10 -10 10 0Z', fill: col, stroke: '#0d1630', 'stroke-width': 1.5 }), sv('circle', { cx: 0, cy: -22, r: 7, fill: col, stroke: '#0d1630', 'stroke-width': 1.5 })); s.append(g); return g; }
/* Zipfelmütze auf eine Figur von der Seite (Kopfpunkte aus pose) */
function muetze(g, col = '#d94a4a') {
  const h = g.J.hp, q = (x, y) => h(x, y).map(v => v.toFixed(2)).join(' ');
  g.f.append(sv('path', { d: `M${q(-6.8, -1.8)}C${q(-7.6, -9)} ${q(-2, -11.4)} ${q(2.4, -10.4)}C${q(5.4, -9.6)} ${q(6.6, -7.2)} ${q(6.4, -4.4)}Q${q(0, -6.2)} ${q(-6.8, -1.8)}Z`, fill: col }),
    sv('path', { d: `M${q(-4.4, -9.4)}Q${q(-10, -13.6)} ${q(-15.5, -9.2)}Q${q(-10, -10.4)} ${q(-6.4, -5.6)}Z`, fill: col }),
    sv('circle', { cx: h(-15.5, -9.2)[0].toFixed(2), cy: h(-15.5, -9.2)[1].toFixed(2), r: 1.6, fill: '#eef2fb' }),
    sv('path', { d: `M${q(-6.8, -1.8)}Q${q(0, -6.2)} ${q(6.4, -4.4)}`, style: 'fill:none;stroke:rgba(6,10,36,.3);stroke-width:.8' }));
  return g;
}
/* Krone auf eine Figur von der Seite */
function krone(g, col = '#e0b44a') {
  const h = g.J.hp, q = (x, y) => h(x, y).map(v => v.toFixed(2)).join(' ');
  g.f.append(sv('path', { d: `M${q(-5.6, -6.4)}L${q(-6.4, -13)}L${q(-3.2, -9.6)}L${q(-0.4, -14.4)}L${q(2, -9.8)}L${q(5, -12.8)}L${q(4.6, -6.8)}Q${q(-0.4, -8.4)} ${q(-5.6, -6.4)}Z`, fill: col, stroke: '#8a6a1c', 'stroke-width': 0.5 }));
  return g;
}
/* stehend, von vorn; Füße bei (x, y), etwa 47·k hoch */
function figur(s, x, y, col, k = 1, o = {}) {
  figStart(s); const n = FIGN, v = figVar(n), kl = kleid(); FIGN++;
  const W = [col].concat(o.farben || []).map((c, i) => { const w = sv('g', { transform: o.fest ? '' : `translate(${v.dx.toFixed(1)} 0) scale(${v.k.toFixed(3)})` }); w.append(o.antik ? BIO.antik(c, Object.assign({}, kl, v.o, { erw: 1, bau: o.bau, kind: o.kind }, o.antik)) : BIO.person(c, Object.assign({}, kl, v.o, o))); if (i) w.style.display = 'none'; return w; });
  const g = figHuelle(s, x, y, k, W[0]); W.slice(1).forEach(w => g.append(w)); figFarbe(g, W); return g;
}
/* Erwachsene in Szenen, in denen Figuren sonst Kinder sind (Körperbau nach dem Haar, o.bau 'mann' oder 'frau' legt ihn fest) */
function figurErw(s, x, y, col, k = 1, o = {}) { return figur(s, x, y, col, k, Object.assign({ erw: 1 }, o)); }
function figurSeiteErw(s, x, y, col, k = 1, haltung = 'steht', o = {}) { return figurSeite(s, x, y, col, k, haltung, Object.assign({ erw: 1 }, o)); }
/* Figuren mit o.farben: g.farbe(i) zeigt dieselbe Person im Oberteil der Farbe i (0 = Grundfarbe) */
function figFarbe(g, W) { g.farbe = g.zeige = i => W.forEach((w, j) => w.style.display = j === i ? '' : 'none'); }
/* von der Seite (Blick nach rechts, mit o.links nach links): Haltung 'sitzt' (am Boden), 'bank' (Hüfte 13·k über dem Boden; Sitzfläche = Unterseite der Oberschenkel bei etwa 10,3·k, allgemein (0,47·|hip| − 2,35)·k), 'liegt' (auf dem Rücken, Kopf links), 'steht' */
function figurSeite(s, x, y, col, k = 1, haltung = 'steht', o = {}) {
  figStart(s); const n = FIGN, kl = kleid(), z = j => figZ(n, j); FIGN++;
  const opt = Object.assign({ hairC: kl.hairC, skin: kl.skin, pants: kl.pants, shoe: kl.shoe, hair: kl.hair ? 'zopf' : '' }, o);
  const P = { steht: {}, sitzt: { hip: [0, -7], sp: [-8, -6, 2], neck: 6, ankleF: 24, ankleB: 22, wristF: [20, -22], wristB: [18, -21] },
    bank: { hip: [0, -27], sp: [-4, -3, 4], ankleF: 20, ankleB: 18, wristF: [16, -29], wristB: [14, -28] }, liegt: { head: -10 }, geht: {} }[haltung] || {};
  if (haltung === 'geht') Object.assign(P, { ankleF: 6 + z(1) * 4, ankleB: -4 - z(2) * 3, sp: [-2, -3, 5 + z(5) * 3] });
  if (haltung === 'steht') Object.assign(P, { ankleF: -1.1 + (z(1) - 0.3) * 7, ankleB: 1.3 + (z(2) - 0.5) * 4, head: (z(3) - 0.5) * 12, sp: [-2 + (z(4) - 0.5) * 4, -3, 5 + (z(5) - 0.5) * 4] });
  if (haltung !== 'liegt') P.head = (P.head || 0) + (z(6) - 0.5) * 8;
  Object.assign(P, o.pose || {});
  const stell = f => { if (haltung === 'bank' && !(o.pose && o.pose.wristF)) { const h = P.hip[1] - (f.masse && f.masse.kopf < 0.95 ? 4 : 3.5) + Math.max(0, -27 - P.hip[1]) * 0.5; Object.assign(P, { wristF: [16, h], wristB: [14, h + 0.5] }); } let J = f.pose(P);
    if (haltung === 'geht' && !(o.pose && o.pose.wristF)) { const S = J.S, a = 5 + z(8) * 4; J = f.pose(Object.assign({}, P, { wristF: [S[0] + a, S[1] + 29.5], wristB: [S[0] - a * 0.8, S[1] + 29.8] })); } return J; };
  const sk = 0.47 * (0.98 + 0.04 * z(7)), tr = (haltung === 'liegt' ? (o.kopfRechts ? 'scale(-1 1) ' : '') + 'translate(0 -3) rotate(-90) ' : '') + `scale(${(o.links ? -sk : sk).toFixed(3)} ${sk.toFixed(3)})`;
  const mk = c => o.antik ? BIO.antikSide(c, Object.assign({ erw: 1 }, opt, o.antik)) : BIO.personSide(c, opt);
  const F = [col].concat(o.farben || []).map(mk), J = F.map(stell)[0];
  (o.posen || []).forEach(pz => { const f2 = mk(col); f2.pose(Object.assign({}, P, pz)); F.push(f2); });
  const W = F.map((f, i) => { const w = sv('g', { transform: tr }); w.append(f); if (i) w.style.display = 'none'; return w; });
  const g = figHuelle(s, x, y, k, W[0]); W.slice(1).forEach(w => g.append(w)); figFarbe(g, W); g.f = F[0]; g.J = J; g.sk = sk;
  g.punkt = p => [x + (o.links ? -1 : 1) * p[0] * sk * k, y + p[1] * sk * k]; return g;
}