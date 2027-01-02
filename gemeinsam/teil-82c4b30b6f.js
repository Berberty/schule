'use strict';/*teil*/

/* SCHUH – Schuhe in der Seitenansicht für Scherenschnitt- und Papierfiguren (eigene Konstruktion, Englisch-Chat 24.12.2026; die Bilder in vorlagen/ sind nur Maßstab).
   Dasselbe Maß wie FUSS: Knöchel im Ursprung, Zehen nach +x, Länge des nackten Fußes 31.6. Der Schuh biegt sich am Ballen (zehen) und der Schaft folgt dem Unterschenkel (schenkel).

   Bewusst ohne Binnenzeichnung: keine Schnürung, keine Sohlenlinie (Norbert, 24.12.2026, 12:26: „Es ist schön ohne.“). Der Schuh zeigt sich nur am Umriss.

   SCHUH.svg({ x, y, laenge, art, neigung, zehen, schenkel, spiegel, farbe, haut, fuss, bein }) → Zeichenkette <g>…</g>
     x, y Knöchel · laenge Fußlänge · art siehe SCHUH.ARTEN · neigung (+ = Ferse hoch), zehen (− = nach oben), schenkel wie bei FUSS (−90 = senkrecht)
     farbe Schuh · haut Farbe des Fußes, der in Sandalen zu sehen ist (Vorgabe farbe)
     fuss: false lässt den Fuß weg (leerer Schuh im Regal) · bein: true zeichnet ein Stück Unterschenkel dazu (Einzelbild ohne Figur)
   SCHUH.tiefe(art) → Abstand Knöchel–Boden bei laenge 31.6 (für Figuren: · laenge / 31.6)   SCHUH.canvas(ctx, { … })   Für Sandalen und den Fuß im Schuh vorher fuss.js laden. */
const SCHUH = (() => {
  const L = 31.6, G = Math.PI / 180, z = v => +v.toFixed(2), glatt = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
  const profil = (x0, x1, o, u, n) => { let d = `M${x0} ${o}L${x1} ${o}`; const b = (x1 - x0) / n; for (let i = n; i > 0; i--) { const r = x0 + b * i; d += `L${z(r)} ${u}L${z(r - b * .62)} ${u}L${z(r - b * .62)} ${u - 1}L${z(r - b)} ${u - 1}`; } return d + 'Z'; };
  const SOHLE = 'M-9.8 6.8L25 6.8C26 8.2 25 10 22.8 10L-8.6 10C-10.4 10 -10.8 8.2 -9.8 6.8Z', ABSATZ = 'M-9.3 7.2L26 7.2C26.8 8.6 25.2 9.8 22 9.8L7 9.8C3.4 9.6 2 8.6 -.6 8.4L-.8 10L-9.3 10Z';
  /* boden: Tiefe der Sohle · hoch: Ferse steht erhöht (Grad) · s Schuhflächen · r Riemen · offen: der Fuß ist zu sehen */
  const A = {
    turnschuh: { boden: 10, s: ['M-9.6 7.6C-10.3 4.8 -9.8 1.8 -8.4 -.8C-7.6 -2.2 -7.3 -3.2 -7.1 -4.6L7.1 -5.8C8.4 -3 11 -.4 14.8 .8C19 1.8 23.4 2.6 24.8 5C25.6 6 25.8 7 25.4 7.8Z', SOHLE] },
    laufschuh: { boden: 10.4, s: ['M-9.6 8.6C-10.6 5 -9.8 1.8 -8.4 -1C-7.6 -2.6 -7.6 -4 -8 -5.6L7 -6C8.4 -3 11 -.2 15 1C19.6 2 24.4 3 25.8 6.2L25.4 8.6Z', 'M-10 5.8C-5 7 0 8 6 7.6C13 7.4 20 7.2 26 5.8C27 7.8 24.6 10 21 10.4L9 10.4C6 10.4 4 9.6 1 9.8C-1 10.4 -4 10.4 -8.4 10.4C-10.8 10 -11.2 8 -10 5.8Z'] },
    halbschuh: { boden: 10, s: ['M-9.2 7.8C-9.8 5.2 -9.4 2.6 -8.5 .6C-7.9 -.6 -7.6 -1.4 -7.4 -2.4L8.6 -3.2C10.4 -1.2 12.6 .2 15.4 1.2C19.8 2.6 24.8 3.4 26 6.2L26 7.8Z', ABSATZ] },
    schnuerschuh: { boden: 10, s: ['M-9.2 7.8C-9.8 5.2 -9.4 2.6 -8.5 .4C-7.8 -.9 -7.5 -2 -7.2 -3.4L7.4 -5C8.6 -2.8 11 -.4 14.6 .9C19.6 2.4 25 3.2 26 6.2L26 7.8Z', ABSATZ] },
    slipper: { boden: 9.4, s: ['M-9.2 7.4C-9.7 5.2 -9.3 3 -8.6 1.2C-8.1 .2 -7.9 -.6 -7.7 -1.4L8.8 -3.2C10.4 -2.4 11.8 -.6 14.4 .9C18.8 2.4 24.2 3.4 25 6.2L25 7.4Z', 'M-9.4 6.8L25.2 6.8C25.8 8.2 24.8 9.4 23 9.4L-9.2 9.4Z'] },
    sandale: { offen: true, boden: 9.2, s: ['M-9.4 6L23.8 6C25 7 24.4 9.2 23 9.2L-9 9.2C-10.2 9 -10.4 7 -9.4 6Z'], r: ['M-9.2 6.8L-9.2 3.4L-6.6 .2L-4.4 6.8Z', 'M-7.3 -1.4L7.4 -5.2L9 -2.4L-7.6 1.8Z', 'M12 .2L16.4 1.6L14.4 7L9.4 7Z'] },
    trekkingsandale: { offen: true, boden: 10.8, s: ['M-9.8 6L24.2 5.8C25.8 7.4 25 9.8 24 9.8L-9.6 9.8Z', profil(-9.6, 24, 9.4, 10.8, 9)], r: ['M-9.3 7L-9.3 2.8L-6.8 -.8L-2.6 7Z', 'M-7.2 -2L7.2 -5.8L9.4 -2L-7.6 2Z', 'M4 -3L8.4 -1L2.6 7L-2.4 7Z', 'M12 0L17 1.6L15 7L9.4 7Z'] },
    pantolette: { offen: true, boden: 10, s: ['M-9.8 5.6C-4 6.4 2 5 8 5.6C14 6.2 20 6.4 24.4 5.4C25.4 7.4 24.8 10 23.4 10L-8.8 10C-10.4 9.8 -10.8 7.4 -9.8 5.6Z'], r: ['M9 -2.2L12.6 -.2L8.4 7L.6 7Z', 'M13.8 .3L18.6 1.9L17 7L10.6 7Z'] },
    zehensandale: { offen: true, boden: 9, s: ['M-9.6 6L24 6C25.2 7 24.6 9 23.4 9L-9.2 9C-10.6 8.8 -10.6 7 -9.6 6Z'], r: ['M17.6 1.8L18.6 3C14 4.2 8.4 4.6 3.6 7.2L-1 7.2C4 2.8 11 1.4 17.6 1.8Z'] },
    keilsandale: { offen: true, hoch: 24, boden: 16, s: ['M-10.6 2C-7 2 0 4.6 5 8.6C10 11 15 11.8 20.4 11.6C21.8 13 21 16 19.4 16L-9.4 16C-9 12 -9.8 7 -10.6 2Z'], r: ['M-10.5 4L-10.2 0L-8 -2.4L-6.4 5.6Z', 'M-7.1 -4.4L5.4 -5.2L6.6 -2L-8.3 -1Z', 'M10.8 6L16.4 8.4L13 13.4L5.4 12Z'] },
    pumps: { hoch: 26, boden: 16, s: ['M-8.7 -3.3C-10.4 -1.2 -11 1.6 -10.6 4.2C-9.8 7.6 -9.4 11.6 -9.3 16L-7.5 16C-7.4 12 -6.8 9.4 -4.6 8.2C-.6 9 3.4 12.4 7 15C9 16 14 16 22 16C24.8 16 25.2 14.8 23.4 13.4C20.4 11 16.8 8.2 13.2 7C11.4 6.5 9.8 5.6 8.4 4.2C4 6 -3 4 -6 -1.6C-6.8 -3.2 -7.8 -4 -8.7 -3.3Z'] },
    schnuerstiefel: { boden: 11, s: ['M-9.4 8C-10.2 5 -9.6 1.6 -8.4 -1.6C-7.6 -4 -7.4 -6 -7.5 -9L-8.4 -24L7.2 -25.2L7.4 -9C7.8 -5.4 10.4 -1.4 14.8 .2C19.6 1.6 24.6 2.4 25.6 5.4L25.4 8Z', 'M-9.8 7L25.6 7C26.6 8.4 25.8 9.8 25 9.8L-9.6 9.8C-10.4 9 -10.6 8 -9.8 7Z', profil(-9.6, 25, 9.4, 11, 9)] },
    chelsea: { boden: 10, s: ['M-9.2 7.8C-9.9 5 -9.4 2 -8.4 -.8C-7.4 -3.6 -6.9 -6 -6.8 -9L-7 -15.4L6.8 -16.8C6.8 -11 7.2 -7.6 8.6 -5C10 -2.2 11.8 -.4 14.8 .8C19.4 2.4 24.8 3.2 26 6.2L26 7.8Z', ABSATZ] },
    cowboystiefel: { boden: 11.4, s: ['M-8.6 7.8C-9.6 5 -9 1.8 -8 -1.2C-7.2 -4 -7 -7 -7.2 -10L-9.6 -29C-6 -32.4 -2.4 -31 -.6 -33C1.4 -31.2 5 -33 8.4 -29.8L7.4 -9C7.8 -5 10.4 -1.4 14.8 .6C19.4 2.6 25.6 4.4 28.4 7.4L28.4 8.4Z', 'M-8.8 7L28 7.4C28.6 8.6 27 9.8 23 11.4L9 11.2C5 9.6 2.6 8.6 -.4 8.4L-1.6 11.4L-7.6 11.4Z'] },
    wanderschuh: { boden: 11, s: ['M-9.8 7.6C-10.7 4.6 -10 1.6 -8.8 -1.4C-7.9 -3.8 -7.6 -6 -7.7 -9.4L6.9 -11.4C7.2 -7 9.8 -2 14.8 0C19.6 1.6 24.8 2.4 25.8 5.4L25.8 7.6Z', 'M-10.4 5.8C-5 6.8 0 7.6 6 7.2C13 6.8 20 6.6 26.2 5.4C27 7 26.6 9.4 25.4 9.6L-9.8 9.8C-11.2 9 -11.2 7.4 -10.4 5.8Z', profil(-10, 25, 9.2, 11, 8)] },
    gummistiefel: { boden: 10.4, s: ['M-9.6 7.8C-10.4 5 -9.8 1.6 -8.8 -1.6C-8 -4.4 -7.8 -8 -8 -11L-9 -27.8L8.2 -28.4L7.8 -9.6C8.2 -5.4 10.8 -1.8 15 -.4C20 .6 25.6 2 26 5.6L25.8 7.8Z', 'M-9.9 7L26 7C27 8.4 25.8 10.4 23.6 10.4L6 10.4C3 10.2 1.4 9.4 -1 9.4L-1.4 10.4L-9.6 10.4C-10.7 9.4 -10.7 8 -9.9 7Z'] },
  };
  /* lange gerade Kanten unterteilen, damit sie sich mitbiegen */
  function fein(d) {
    let x = 0, y = 0, x0 = 0, y0 = 0;
    return d.replace(/([MLCQZ])([^MLCQZ]*)/g, (_, c, r) => { const n = c === 'Z' ? [x0, y0] : (r.match(/-?[\d.]+/g) || []).map(Number), X = n[n.length - 2], Y = n[n.length - 1]; let s = ''; if (c === 'M') { x0 = X; y0 = Y; }
      if (c === 'L' || c === 'Z') { const m = Math.ceil(Math.abs(X - x) / 3); for (let i = 1; i <= m - 1; i++) s += `L${z(x + (X - x) * i / m)} ${z(y + (Y - y) * i / m)}`; } x = X; y = Y; return s + c + r; });
  }
  /* Biegung am Ballen (12, 7) und Schaft in Richtung des Unterschenkels */
  function biege(d, zehen, bein) {
    return (zehen ? fein(d) : d).replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, X, Y) => { let x = +X, y = +Y, a = zehen * G * glatt((x - 9) / 6), c = Math.cos(a), s = Math.sin(a), u = x - 12, v = y - 6; x = 12 + u * c - v * s; y = 6 + u * s + v * c;
      a = bein * G * glatt((1 - y) / 9); c = Math.cos(a); s = Math.sin(a); return z(x * c - y * s) + ' ' + z(x * s + y * c); });
  }
  const V = { x: 0, y: 0, laenge: 31, art: 'turnschuh', neigung: 0, zehen: 0, schenkel: -90, spiegel: false, farbe: '#1a1430', fuss: true, bein: false };
  /* Teile in Zeichenfolge: { d, f: Farbe, r: Rand in derselben Farbe, rundet die Ecken } */
  function teile(o) {
    const q = { ...V, ...o }, a = A[q.art] || A.turnschuh, h = a.hoch || 0, rel = q.schenkel - q.neigung, B = d => biege(d, q.zehen, rel + 90), T = [], haut = q.haut || q.farbe; q.k = q.laenge / L; q.h = h;
    if (q.fuss && typeof FUSS !== 'undefined') FUSS.pfade(false, (q.zehen - h) * G, (rel - h) * G).forEach(d => T.push({ d, f: haut, dreh: h }));
    /* Fuß immer darunter: Ferse und Spann laufen weich in den Schuh; das Bein schließt 15 über dem Knöchel an */
    if (q.bein) { const e = rel * G, p = (l, w) => z(l * Math.cos(e) - w * Math.sin(e)) + ' ' + z(l * Math.sin(e) + w * Math.cos(e)); T.unshift({ d: `M${p(9, -4.6)}L${p(15, -5.3)}C${p(23, -6.4)} ${p(32, -10.4)} ${p(46, -9)}L${p(46, 7.6)}C${p(34, 7.6)} ${p(24, 6)} ${p(15, 5.35)}L${p(9, 4.6)}Z`, f: haut }); }
    a.s.forEach(d => T.push({ d: B(d), f: q.farbe, r: .7 }));
    (a.r || []).forEach(d => T.push({ d: B(d), f: q.farbe, r: .7 }));
    return [q, T];
  }
  function svg(o) {
    const [q, T] = teile(o);
    return `<g transform="translate(${z(q.x)} ${z(q.y)}) scale(${+(q.spiegel ? -q.k : q.k).toFixed(4)} ${+q.k.toFixed(4)}) rotate(${z(q.neigung)})" stroke-linecap="round" stroke-linejoin="round">${T.map(p => `<path d="${p.d}"${p.dreh ? ` transform="rotate(${p.dreh})"` : ''} ${p.l ? `fill="none" stroke="${p.f}" stroke-width="${p.l}"` : `fill="${p.f}"${p.r ? ` stroke="${p.f}" stroke-width="${p.r}"` : ''}`}/>`).join('')}</g>`;
  }
  function canvas(c, o) {
    const [q, T] = teile(o); c.save(); c.translate(q.x, q.y); c.scale(q.spiegel ? -q.k : q.k, q.k); c.rotate(q.neigung * G); c.lineCap = c.lineJoin = 'round';
    for (const p of T) { c.save(); if (p.dreh) c.rotate(p.dreh * G); const w = new Path2D(p.d); if (p.l) { c.strokeStyle = p.f; c.lineWidth = p.l; c.stroke(w); } else { c.fillStyle = c.strokeStyle = p.f; c.fill(w); if (p.r) { c.lineWidth = p.r; c.stroke(w); } } c.restore(); }
    c.restore();
  }
  return { L, ARTEN: Object.keys(A), tiefe: a => (A[a] || A.turnschuh).boden, svg, canvas };
})();