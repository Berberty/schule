/* HAND – anatomische Hand für Scherenschnitt- und Papierfiguren (eigene Konstruktion, Religion-Chat 23.12.2026, von Norbert freigegeben).
   Handteller, Daumenballen, vier Finger aus je drei Gliedern, Daumen mit nach außen gebogenem Endglied.
   Grundlage: Handgelenk im Ursprung, Finger nach +x, Daumen auf der Seite −y. Eine Quelle für SVG und Canvas, ohne Abhängigkeiten.

   Haltung:  offen: 0 locker gekrümmt … 1 geöffnet … 1.5 gespreizt (stufenlos, also auch bewegt)
             zu: true  geschlossen, hält etwas (Stab, Seil, Krug, andere Hand)
   Lage:     x, y Handgelenk · winkel in Grad = Richtung des Unterarms · laenge vom Handgelenk zur Fingerspitze (bei zu: gleicher Maßstab)
             spiegel: true  Daumen auf der anderen Seite
   Farbe:    farbe. Keine Trennlinien zwischen den Fingern (Norbert, 23.12.2026, 08:31); die Finger zeigen sich nur am Umriss.

   HAND.svg({ x, y, winkel, laenge, offen, zu, spiegel, farbe })  → Zeichenkette <g>…</g>
   HAND.canvas(ctx, { … dieselben Angaben … })
   HAND.pfade(offen, zu)  → { flaeche }  nur der Pfad, in Grundmaßen (Länge HAND.L) */
const HAND = (() => {
  const L = 31, mix = (a, b, t) => a + (b - a) * t, z = v => +v.toFixed(2);
  /* je Finger: Grundgelenk x, y · Gliederlängen · Winkel locker · Winkel offen */
  const FI = [
    [13.4, -4.5, [6.6, 4.7, 3.6], [.12, .3, .44], [-.24, -.17, -.1]],
    [14.4, -1.4, [7.4, 5.3, 3.9], [.13, .35, .52], [-.05, -.02, .03]],
    [13.7, 1.8, [6.8, 4.9, 3.6], [.15, .42, .64], [.13, .17, .23]],
    [12, 4.6, [5.1, 3.5, 2.9], [.2, .54, .82], [.36, .4, .47]]];
  /* Finger und Daumen sind je eine ruhige, durchgehende Linie (Norbert, 24.12.2026: „Bitte beachte, wie schmal der Daumen eigentlich ist“): Mittellinie aus len/win, r = Halbmesser je Punkt; der erste Punkt liegt im Handgelenk */
  function zug(P, r) {
    const n = P.length, A = [], B = [];
    P.forEach(([x, y], i) => {
      const [a, b] = P[Math.max(0, i - 1)], [e, f] = P[Math.min(n - 1, i + 1)], h = Math.hypot(e - a, f - b), u = -(f - b) / h * r[i], v = (e - a) / h * r[i];
      A.push([x - u, y - v]); B.unshift([x + u, y + v]);
    });
    const kurve = Q => Q.slice(1).map((q, i) => {
      const o = Q[Math.max(0, i - 1)], a = Q[i], w = Q[Math.min(n - 1, i + 2)];
      return `C${z(a[0] + (q[0] - o[0]) / 6)} ${z(a[1] + (q[1] - o[1]) / 6)} ${z(q[0] - (w[0] - a[0]) / 6)} ${z(q[1] - (w[1] - a[1]) / 6)} ${z(q[0])} ${z(q[1])}`;
    }).join('');
    /* Kuppe: läuft in Richtung der Seitenlinien weiter, daher kein Kügelchen an der Spitze */
    const e = P[n - 1], v = P[n - 2], h = Math.hypot(e[0] - v[0], e[1] - v[1]), c = (e[0] - v[0]) / h, d = (e[1] - v[1]) / h, q = r[n - 1], T = [e[0] + c * q * .95, e[1] + d * q * .95], k = q * .56, a = A[n - 1], b = B[0];
    const ein = (p, w) => { const l = Math.hypot(p[0] - w[0], p[1] - w[1]); return [p[0] + (p[0] - w[0]) / l * k, p[1] + (p[1] - w[1]) / l * k]; }, a1 = ein(a, A[n - 2]), b1 = ein(b, B[1]);
    return `M${z(A[0][0])} ${z(A[0][1])}${kurve(A)}C${z(a1[0])} ${z(a1[1])} ${z(T[0] + d * k)} ${z(T[1] - c * k)} ${z(T[0])} ${z(T[1])}C${z(T[0] - d * k)} ${z(T[1] + c * k)} ${z(b1[0])} ${z(b1[1])} ${z(b[0])} ${z(b[1])}${kurve(B)}Z`;
  }
  function daumen(len, win, r) {
    const P = [[-3.6, -.9], [2.7, -1.9]];
    len.forEach((l, i) => { const [x, y] = P[P.length - 1]; P.push([x + Math.cos(win[i]) * l, y + Math.sin(win[i]) * l]); });
    return zug(P, r);
  }
  /* Finger: beginnt tief im Handteller, damit der Ansatz weich ist */
  function finger(x, y, len, win, r) {
    const P = [[x - Math.cos(win[0]) * 5, y - Math.sin(win[0]) * 5], [x, y]];
    len.forEach((l, i) => { const [a, b] = P[P.length - 1]; P.push([a + Math.cos(win[i]) * l, b + Math.sin(win[i]) * l]); });
    return zug(P, r);
  }
  const FAUST = 'M-7 -3.7C-3 -3.8 -1 -5 2 -6.5C4.4 -7.9 6.4 -9.3 9 -9.2C10.9 -9.1 12 -8.3 12.4 -7.2C14.3 -7.4 15.8 -6.4 16.1 -4.7C16.3 -3.9 16.3 -3.1 16.2 -2.4C17.2 -1.3 17.3 .4 16.5 1.4C17 2.6 16.7 4 15.6 4.7C15.6 6.1 14.7 7.3 13.1 7.6C10 8.2 4 6.6 0 4.6C-3 3.7 -5 3.7 -7 3.7Z';
  function pfade(offen = 0, zu = false) {
    if (zu) return { flaeche: FAUST };
    let d = 'M-7 -3.7C-3 -3.8 -1 -4.8 2 -6C6 -7.4 10 -7 13.6 -6.6L15.4 0L12.4 6.6C8 7.4 3 6.2 0 4.6C-3 3.7 -5 3.7 -7 3.7Z';
    const o = Math.max(0, Math.min(1.5, offen)), e = Math.min(1, o), w = Math.max(0, o - 1);
    FI.forEach(([x, y, len, a, b], k) => {
      const s = w * (k - 1.35) * .16;
      d += finger(x, y, len, a.map((v, m) => mix(v, b[m], e) + s), k === 3 ? [2, 2.15, 1.9, 1.7, 1.4] : [2.2, 2.45, 2.15, 2, 1.65]);
    });
    const s = w * .3;
    d += daumen([4.7, 4.1, 3.6, 2.4, 2.2], [mix(-.62, -.72, e), mix(-.42, -.62, e) - s, mix(-.16, -.54, e) - s, mix(-.2, -.74, e) - s, mix(-.34, -1.02, e) - s], [2.9, 4.25, 3.3, 2.45, 2.1, 1.95, 1.65]);
    return { flaeche: d };
  }
  const V = { x: 0, y: 0, winkel: 0, laenge: 27, offen: 0, zu: false, spiegel: false, farbe: '#1a1430' };
  function svg(o) {
    const q = { ...V, ...o }, p = pfade(q.offen, q.zu), k = q.laenge / L;
    return `<g transform="translate(${z(q.x)} ${z(q.y)}) rotate(${z(q.winkel)}) scale(${+k.toFixed(4)} ${+(q.spiegel ? -k : k).toFixed(4)})"><path d="${p.flaeche}" fill="${q.farbe}"/></g>`;
  }
  function canvas(c, o) {
    const q = { ...V, ...o }, p = pfade(q.offen, q.zu), k = q.laenge / L;
    c.save(); c.translate(q.x, q.y); c.rotate(q.winkel * Math.PI / 180); c.scale(k, q.spiegel ? -k : k);
    c.fillStyle = q.farbe; c.fill(new Path2D(p.flaeche));
    c.restore();
  }
  return { L, pfade, svg, canvas };
})();

/* FUSS – nackter Fuß in der Seitenansicht für Scherenschnitt- und Papierfiguren (eigene Konstruktion, Religion-Chat 23.12.2026).
   Ferse, Gewölbe, Spann, Zehen als eigenes Glied; der Übergang zum Unterschenkel folgt dessen Richtung. Eine Quelle für SVG und Canvas, ohne Abhängigkeiten.
   Grundlage: Knöchel im Ursprung, Zehen nach +x, Sohle bei y = 7, Länge von der Ferse zur großen Zehe FUSS.L.

   innen:   true  Innenseite (Gewölbe, große Zehe vorn): der Fuß, der vom Betrachter weiter weg ist
            false Außenseite (kleine Zehen vorn): der nähere Fuß
   stellung: 'flach' | 'ferse' (Ferse angehoben) | 'spitzen' | 'auftritt' (Fersenauftritt) | 'locker' (schwebend)
            oder frei: neigung (Grad, + = Ferse hoch) und zehen (Grad, − = Zehen nach oben)
   schenkel: Richtung vom Knöchel zum Knie in Grad auf dem Bild (−90 = senkrecht nach oben), ohne Spiegelung gerechnet
   x, y Knöchel · laenge Fußlänge · spiegel: true  Blick nach links · farbe

   FUSS.svg({ … }) → Zeichenkette <g>…</g>      FUSS.canvas(ctx, { … })      FUSS.pfade(innen, zehen, schenkel) → Liste von Pfaden (Bogenmaß, im Fuß gemessen)
   Der untere Teil des Unterschenkels ist dabei (0.54 · laenge über dem Knöchel, dort 0.35 · laenge breit); der eigene Unterschenkel läuft vom Knöchel aus darüber. */
const FUSS = (() => {
  const L = 31.6, z = v => +v.toFixed(2), G = Math.PI / 180;
  const ST = { flach: [0, 0], ferse: [43, -43], spitzen: [58, -58], auftritt: [-21, -24], locker: [35, 6] };
  /* Vorfuß mit Zehen als eine durchgehende Linie, gedreht um das Grundgelenk (14.2, 4.35). Bewusst ruhig: keine Kuppen, sonst wirkt es wie Warzen (Norbert, 08:52) */
  const AUSSEN = 'M14.2 1.6C15.6 1.9 16.6 2.2 17.6 2.5C18.8 2.7 20 2.9 21 3.4C22.3 4 23 4.9 22.8 5.8C22.6 6.7 21.6 7.1 20.7 6.9C20.4 7 19.3 7.25 18.6 6.95C18.1 7.15 17.2 7.3 16.4 7.05C15.7 7.2 15 7.15 14.2 7.1Z',
    INNEN = 'M14.2 1.6C15.6 1.95 16.9 2.45 18.1 2.95C19.3 3.4 20.4 3.55 21.3 3.95C22.4 4.4 22.9 5.15 22.6 5.9C22.2 6.9 21 7.1 19.9 6.98C18.4 6.85 16.4 6.9 14.2 7.1Z';
  function pfade(innen = false, zehen = 0, w = -Math.PI / 2) {
    const ux = Math.cos(w), uy = Math.sin(w), P = (d, k, r) => [ux * d - uy * k * r, uy * d + ux * k * r];
    const sohle = innen ? 'C-2.4 7.2 -.6 6.5 2 5.5C4.8 4.4 7.6 5.6 9.4 6.4' : 'C-2.6 7.2 -.4 6.8 2 6.5C5 6.2 8 6.7 10 7';
    const D = [`M-3.2 -2.4C-4.4 -.6 -6.4 .6 -7.9 2.4C-9.3 4.2 -8.8 7 -5.4 7.1${sohle}C11.6 7.15 13 7.1 14.2 7.1A2.75 2.75 0 0 0 14.2 1.6C13 1.35 12 .95 11 .5C8 -.6 5 -2 3.4 -3Z`];
    let a = P(15, 1, 5.3), b = P(3.5, 1, 4.7), e = P(2, -1, 2);
    D.push(`M${z(a[0])} ${z(a[1])}Q${z(b[0] + .8)} ${z(b[1] + .4)} 11.6 .75L2 3L${z(e[0])} ${z(e[1])}Z`);
    const S = [P(-1, 1, 4.6), P(17, 1, 5.45), P(17, -1, 5.45), P(-1, -1, 4.6)];
    D.push('M' + S.map(p => z(p[0]) + ' ' + z(p[1])).join('L') + 'Z');
    a = P(17, -1, 5.4); b = P(5, -1, 3.9);
    D.push(`M${z(a[0])} ${z(a[1])}Q${z(b[0] - .3)} ${z(b[1] + .4)} -8.15 2.8L-2 4L0 0Z`);
    const c = Math.cos(zehen), t = Math.sin(zehen);
    D.push((innen ? INNEN : AUSSEN).replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => { x -= 14.2; y -= 4.35; return z(14.2 + x * c - y * t) + ' ' + z(4.35 + x * t + y * c); }));
    return D;
  }
  const V = { x: 0, y: 0, laenge: 31, innen: false, stellung: 'flach', schenkel: -90, spiegel: false, farbe: '#1a1430' };
  function lage(o) {
    const q = { ...V, ...o }, [n, t] = ST[q.stellung] || ST.flach; q.neigung = o.neigung ?? n; q.zehen = o.zehen ?? t; q.k = q.laenge / L;
    q.d = pfade(q.innen, q.zehen * G, (q.schenkel - q.neigung) * G); return q;
  }
  function svg(o) {
    const q = lage(o);
    return `<g fill="${q.farbe}" transform="translate(${z(q.x)} ${z(q.y)}) scale(${+(q.spiegel ? -q.k : q.k).toFixed(4)} ${+q.k.toFixed(4)}) rotate(${z(q.neigung)})">${q.d.map(d => `<path d="${d}"/>`).join('')}</g>`;
  }
  function canvas(c, o) {
    const q = lage(o); c.save(); c.translate(q.x, q.y); c.scale(q.spiegel ? -q.k : q.k, q.k); c.rotate(q.neigung * G); c.fillStyle = q.farbe;
    for (const d of q.d) c.fill(new Path2D(d)); c.restore();
  }
  return { L, STELLUNGEN: Object.keys(ST), pfade, svg, canvas };
})();

/* ===================== SCHNITT: bewegte Scherenschnitte für Vokabeln =====================
   Alles selbst gezeichnet. Eine Szene ist eine reine Funktion der Zeit: zeichne(t) → SVG-Text (t in Sekunden).
   Bühne 360 × 220, Boden y = 192. Tinte schwarz, Papier creme, genau EINE Akzentfarbe zeigt das, was das Wort bedeutet.
   SCHNITT.spieler(host, szene, {alt, onEnd}) baut Bild und Abspielknopf. */
const SCHNITT = (() => {
  const W = 360, H = 220, B = 192, P = '#f4ead2', I = '#161616', WEISS = '#ffffff', GRUEN = '#2f8a4c', ROT = '#c23b2a', BLAU = '#2f6fa8', GOLD = '#d1921e';
  const r1 = v => Math.round(v * 10) / 10, rad = a => a * Math.PI / 180;
  /* ---------- Zeit ---------- */
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  /* k(t, zeit, wert, zeit, wert …): weicher Verlauf zwischen Stützstellen; Werte dürfen Zahlen oder Listen sein */
  const k = (t, ...a) => { const mix = (x, y, u) => Array.isArray(x) ? x.map((v, i) => mix(v, y[i], u)) : x + (y - x) * u; if (t <= a[0]) return a[1]; for (let i = 0; i + 3 < a.length; i += 2) if (t < a[i + 2]) return mix(a[i + 1], a[i + 3], ease((t - a[i]) / (a[i + 2] - a[i]))); return a[a.length - 1]; };
  /* ---------- Formen ---------- */
  const glatt = (p, q = 1 / 6) => { const n = p.length; let d = ''; for (let i = 0; i < n; i++) { const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; if (!i) d += `M${r1(b[0])} ${r1(b[1])}`; d += `C${r1(b[0] + (c[0] - a[0]) * q)} ${r1(b[1] + (c[1] - a[1]) * q)} ${r1(c[0] - (e[0] - b[0]) * q)} ${r1(c[1] - (e[1] - b[1]) * q)} ${r1(c[0])} ${r1(c[1])}`; } return d + 'Z'; };
  const pf = (d, f, x = '') => `<path d="${d}"${f ? ` fill="${f}"` : ''}${x}/>`;
  const vieleck = (p, f) => pf('M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', f);
  const form = (p, f, q) => pf(glatt(p, q), f);
  const kreis = (x, y, r, f) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${f ? ` fill="${f}"` : ''}/>`;
  const kasten = (x, y, w, h, f, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}"${rx ? ` rx="${rx}"` : ''}${f ? ` fill="${f}"` : ''}/>`;
  const linie = (d, w = 2, f = I) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const setz = (x, y, inner, o = {}) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(o.dreh || 0)}) scale(${o.k == null ? 1 : o.k} ${o.ky == null ? (o.k == null ? 1 : Math.abs(o.k)) : o.ky})"${o.sicht != null ? ` opacity="${r1(o.sicht)}"` : ''}${o.f ? ` fill="${o.f}"` : ''}>${inner}</g>`;
  const glied = (A, C, prof, h) => { const dx = C[0] - A[0], dy = C[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; const s = prof.map(([u, v]) => [A[0] + ux * u * L + uy * v * h, A[1] + uy * u * L - ux * v * h]), z = prof.map(([u, , w]) => [A[0] + ux * u * L - uy * w * h, A[1] + uy * u * L + ux * w * h]).reverse(); return glatt(s.concat(z)); };
  const KOPF = [[-.42, -.08], [-.39, -.36], [-.12, -.55], [.2, -.5], [.36, -.3], [.41, -.12], [.4, -.04], [.52, .12], [.43, .17], [.45, .23], [.41, .27], [.44, .31], [.4, .41], [.28, .47], [.08, .42], [-.02, .44], [-.22, .32], [-.38, .14]];
  const HAAR = {
    kurz: [[[-.45, .1], [-.5, -.35], [-.15, -.66], [.3, -.58], [.42, -.3], [.12, -.4], [-.2, -.2], [-.28, .16]]],
    zopf: [[[-.44, .02], [-.46, -.4], [-.1, -.63], [.28, -.54], [.12, -.4], [-.2, -.36], [-.32, 0]], [[-.4, -.3], [-.72, -.42], [-.95, -.05], [-.98, .55], [-.82, .25], [-.62, -.02], [-.42, -.12]]],
    lang: [[[-.1, -.62], [.26, -.54], [.05, -.4], [-.22, -.2], [-.2, .35], [-.12, .95], [-.55, 1.0], [-.56, .2], [-.46, -.38]]],
    knoten: [[[-.44, 0], [-.42, -.42], [-.1, -.62], [.25, -.54], [.1, -.42], [-.2, -.38], [-.32, -.05]], [[-.3, -.5], [-.5, -.74], [-.74, -.56], [-.7, -.3], [-.46, -.24]]],
    locken: [...Array(8)].map((_, i) => { const a = rad(150 + i * 24), x = .38 * Math.cos(a) - .06, y = .38 * Math.sin(a) - .12; return [[x - .15, y], [x, y - .15], [x + .15, y], [x, y + .15]]; }) };
  /* ---------- Mensch im Profil ----------
     x, y = Stelle am Boden; g = Größe (Kopfhöhe: Kind 15, Erwachsene 18); blick 1 rechts, −1 links.
     Winkel in Grad, 0 = nach unten, + = nach vorn: bv/bh = [Ober-, Unterschenkel] vorn/hinten, av/ah = [Ober-, Unterarm]; rumpf, kopf = Neigung nach vorn.
     kleid: hose | rock | kleid | tunika; haar: kurz zopf lang knoten locken; huefte = feste Höhe (Sitzen, Fliegen); im = Farbe der Figur.
     aermel = Dicke der Ärmel (1 bloßer Arm, 1.45 Winterjacke).
     zwischen = svg zwischen hinterem und vorderem Bein (Fahrrad, Pferd: Das hintere Bein liegt dahinter, das vordere davor).
     Rückgabe: { svg, hand:[x,y], hand2:[x,y], ruecken:[x,y], kopf:[x,y], huefte:[x,y] } */
  /* Gelenke beugen nur in eine Richtung: Ellbogen nach vorn (Unterarm >= Oberarm), Knie nach hinten (Unterschenkel <= Oberschenkel).
     Steht eine Haltung verkehrt herum, wird das Gelenk an der Linie Schulter–Hand (Hüfte–Fuß) gespiegelt; Hand und Fuß bleiben, wo sie sind. */
  const gelenk = (w, l1, l2, s) => { const roh = (w[1] - w[0]) * s >= 0 ? w : (() => { const a = rad(w[0]), b = rad(w[1]), q = Math.atan2(l1 * Math.sin(a) + l2 * Math.sin(b), l1 * Math.cos(a) + l2 * Math.cos(b)) * 360 / Math.PI; let u = [q - w[0], q - w[1]]; const n = Math.round((u[0] - w[0]) / 360) * 360; return [u[0] - n, u[1] - n]; })(); if (typeof POSEN !== 'undefined') POSEN.push([s > 0 ? 'arm' : 'bein', roh[0], roh[1], w[0], w[1]]); return roh; };
  /* Hände: gemeinsamer Baustein HAND (gemeinsam/hand/hand.js, vor dieser Datei laden). mensch() setzt je Hand eine Marke <h-…/>, bild() löst sie auf.
     Haltung von selbst: hängender Arm locker, gehobener Arm geöffnet; fragt eine Szene nach m.hand (oder m.hand2), hält diese Hand etwas und ist geschlossen.
     Von Hand: hv (vorderer Arm) / hh (hinterer Arm) = 'zu', 'frei' (Haltung von selbst, auch wenn die Szene nach m.hand fragt) oder 0 … 1.5 (Maß wie HAND: offen). */
  /* Füße: gemeinsamer Baustein FUSS (gemeinsam/fuss/fuss.js, vor dieser Datei laden), gleiches Verfahren mit Marken <f-…/>. Der hintere Fuß zeigt die Innenseite, der vordere die Außenseite.
     Die Neigung folgt dem Unterschenkel: vorn Auftritt mit der Ferse, hinten abrollen (Zehen flach am Boden), in der Luft locker, beim Knien nach hinten gestreckt, beim Liegen Zehen nach oben.
     Von Hand: zeh = Grad, um die beide Fersen angehoben sind.
     Barfuß einschalten: je Szene barfuss: true, je Figur in mensch() barfuss: true / false, für eine ganze Sprache SCHNITT.barfuss(true); sonst Schuhe. Farbige Schuhe (teil: { fuss: ROT }) bleiben Schuhe.
     Fassung aus dem Latein-Chat (Norbert, 23.12.2026, 09:36 und 09:44). */
  const FUSSL = 1, neigung = (u, z) => { const n = z != null ? z : u < -60 ? Math.min(150, 45 + (-u - 60) * 4.4) : u < 0 ? -u * .75 : -Math.min(17, u * .7) - Math.max(0, u - 45) * 1.05; return Math.abs(n) < 5 ? 0 : n; };
  /* Tiefe der Sohle unter dem Knöchel, in Fußlängen */
  const fusstief = n => { const c = Math.cos(rad(n)), s = Math.sin(rad(n)); return FUSSL * Math.max(14.2 * s + 7.1 * c, 7.1 * c - 5 * s) / 31.6; };
  let BAR = null, ALLE = false; /* Schalter der Szene und der Sprache */
  /* alle Teilpfade in dieselbe Umlaufrichtung drehen, damit sie zusammen ein Pfad ohne Löcher sind (spart Rechenzeit) */
  const einPfad = L => L.map(d => { const T = d.match(/[A-Z][^A-Z]*/g).filter(c => c[0] !== 'Z').map(c => [c[0], c.slice(1).trim().split(/[ ,]+|(?=-)/).map(Number)]), E = T.map(c => c[1].slice(-2)); let F = 0; E.forEach((p, i) => { const q = E[(i + 1) % E.length]; F += p[0] * q[1] - q[0] * p[1]; });
    const n = v => +v.toFixed(2); if (F > 0) return 'M' + T.map((c, i) => (i ? c[0] : '') + c[1].map(n).join(' ')).join('') + 'Z';
    let s = 'M' + E[E.length - 1].map(n).join(' '); for (let i = T.length - 1; i > 0; i--) { const [b, v] = T[i], z = E[i - 1]; s += b === 'C' ? 'C' + [v[2], v[3], v[0], v[1], ...z].map(n).join(' ') : b === 'Q' ? 'Q' + [v[0], v[1], ...z].map(n).join(' ') : b === 'A' ? 'A' + [v[0], v[1], v[2], v[3], 1 - v[4], ...z].join(' ') : 'L' + z.map(n).join(' '); } return s + 'Z'; }).join('');
  const EINFACH = { flaeche: 'M-3 -4L8 -7Q16 -6 18 0Q16 6 8 7L-3 4Z' }; /* nur falls hand.js fehlt */
  const HANDL = .84, HD = [], FD = [], FP = {}; let HN = 0, FN = 0;
  /* Schuhe: gemeinsamer Baustein SCHUH (gemeinsam/schuh/schuh.js, vor dieser Datei laden): mensch({ schuhe: 'turnschuh', teil: { fuss: ROT } }); Arten siehe SCHUH.ARTEN. Ohne schuhe bleibt die Figur barfuß. */
  const schuhtief = (n, art) => { const c = Math.cos(rad(n)), s = Math.sin(rad(n)), b = SCHUH.tiefe(art); return FUSSL * Math.max(13 * s + b * c, b * c - 9 * s) / 31.6; };
  const fussmarke = h => { FD[FN = (FN + 1) % 4000] = h; return `<f-${FN}/>`; };
  const handmarke = h => { HD[HN = (HN + 1) % 4000] = h; return `<h-${HN}/>`; };
  const handform = (w, vor) => { if (vor != null) return vor; const [a, b] = w, m = (a + b) / 2, v = m < 35 ? 0 : m < 100 ? (m - 35) / 65 : 1 + Math.min(.4, (m - 100) / 130); return b - a > 65 ? Math.min(.35, v) : v; };
  const haende = s => { const D = {}; s = s.replace(/<h-(\d+)\/>/g, (_, i) => { const h = HD[i], f = h.vor === 'frei' ? h.offen : h.vor != null ? h.vor : h.zu ? 'zu' : h.offen, zu = f === 'zu', o = zu ? 0 : Math.round(f * 10) / 10, id = 'hd' + (zu ? 'z' : Math.round(o * 10)); D[id] = D[id] || FP[id] || (FP[id] = typeof HAND === 'undefined' ? EINFACH : HAND.pfade(o, zu)); const q = h.l / 31; return `<g transform="translate(${r1(h.x)} ${r1(h.y)}) rotate(${r1(h.a)}) scale(${q.toFixed(3)} ${(h.f > 0 ? q : -q).toFixed(3)})"><use href="#${id}" paint-order="stroke"/></g>`; }); s = s.replace(/<f-(\d+)\/>/g, (_, i) => { const h = FD[i]; if (h.schuh) return SCHUH.svg({ x: h.x, y: h.y, laenge: h.l, art: h.schuh, neigung: h.n, zehen: h.ze, schenkel: h.w, spiegel: h.f < 0, farbe: h.farbe, haut: h.haut }); const n = Math.round(h.n / 4) * 4, ze = Math.round(h.ze / 4) * 4, w = Math.round((h.w - n) / 4) * 4, id = `fu${h.innen ? 'i' : 'a'}${ze}_${w}`; D[id] = D[id] || FP[id] || (FP[id] = { flaeche: einPfad(FUSS.pfade(h.innen, ze * Math.PI / 180, w * Math.PI / 180)) }); const q = h.l / FUSS.L; return `<g transform="translate(${r1(h.x)} ${r1(h.y)}) scale(${(h.f * q).toFixed(3)} ${q.toFixed(3)}) rotate(${n})"><use href="#${id}" paint-order="stroke"/></g>`; }); const k = Object.keys(D); return (k.length ? '<defs>' + k.map(i => `<path id="${i}" d="${D[i].flaeche}"/>`).join('') + '</defs>' : '') + s; };
  /* Maße der Figur in g. Norbert, 25.12.2026: elegantere Proportionen nach zwei Maßfiguren (nur die Verhältnisse abgelesen).
     Erwachsene: 8 Kopfhöhen, g = eine Kopfhöhe, Hüftgelenk auf 53 % der Körperhöhe, Knie auf 28 %, Schulter auf 81 %, Kinn auf 87 %.
     Kinder (etwa 10 bis 12 Jahre): 6¾ Kopfhöhen, Hüftgelenk auf 51 %, Schulter auf 79 %, Kinn auf 85 %.
     Die Gesamthöhe je g ist geblieben (Erwachsene 8,1 g, Kinder 7,8 g), ebenso die Armlängen (armzu in kopf5.js rechnet damit).
     bein = Ober- und Unterschenkel, alt = Beinlänge vor dem 25.12.2026 (für sitzende Figuren, siehe boden), ru = Streckung des Rumpfs (alle Rumpfhöhen u), gr = Kopfgröße, hals = halbe Halsdicke [unten, oben].
     frau: Erwachsene mit langem Haar, Zopf, Knoten oder Rock (oder frau: true / false; Männer mit langem Haar oder Perücke: frau: false). */
  const MASS = { erw: { bein: 2.05, alt: 1.95, ru: .955, gr: 1, hals: [.225, .2] }, frau: { bein: 2.05, alt: 1.95, ru: .955, gr: .98, hals: [.185, .17] }, kind: { bein: 1.89, alt: 1.75, ru: .928, gr: 1.13, hals: [.2, .185] } };
  /* Rumpf [vor, hoch]: unten ein Kreisbogen um das Hüftgelenk (Becken), oben läuft er in den Halsansatz aus, damit die Übergänge zu Beinen und Hals
     in jeder Haltung rund bleiben (Norbert, 25.12.2026: „Solche Knicke zwischen Oberkörper und Beinen sind immer sehr unschön.“).
     Oberschenkel, Unterschenkel, Ober- und Unterarm enden im Gelenk mit einer runden Kappe (rund), im Gelenk sitzt eine Scheibe gleichen Halbmessers (GEL). */
  const RUMPF = {
    erw: [[-.468, .043], [-.407, -.246], [-.235, -.426], [0, -.492], [.225, -.408], [.372, -.225], [.429, .024], [.41, .32], [.36, .64], [.35, 1.15], [.48, 1.85], [.37, 2.38], [.25, 2.62], [.15, 2.76], [-.2, 2.76], [-.3, 2.62], [-.4, 2.42], [-.46, 1.9], [-.42, 1.45], [-.35, 1.05], [-.43, .64], [-.5, .32]],
    frau: [[-.483, .044], [-.42, -.254], [-.243, -.44], [0, -.508], [.226, -.41], [.364, -.22], [.419, .023], [.4, .32], [.33, .64], [.3, 1.15], [.53, 1.78], [.34, 2.36], [.21, 2.62], [.12, 2.76], [-.17, 2.76], [-.26, 2.62], [-.36, 2.42], [-.42, 1.9], [-.38, 1.45], [-.3, 1.08], [-.42, .64], [-.51, .32]],
    kind: [[-.448, .042], [-.39, -.242], [-.225, -.42], [0, -.485], [.217, -.406], [.364, -.226], [.419, .024], [.41, .32], [.38, .64], [.36, 1.15], [.44, 1.8], [.36, 2.38], [.23, 2.62], [.14, 2.76], [-.19, 2.76], [-.28, 2.62], [-.4, 2.42], [-.44, 1.9], [-.41, 1.45], [-.36, 1.06], [-.43, .64], [-.48, .32]] };
  /* Beine [Anteil der Länge, halbe Dicke vorn, hinten]: [Oberschenkel, Unterschenkel]; GEL = Scheiben in Hüfte, Knie, Ellbogen (Halbmesser in g) */
  const BEINF = {
    erw: [[[0, .34, .39], [.1, .352, .392], [.2, .36, .386], [.32, .352, .37], [.45, .33, .335], [.62, .285, .28], [.9, .238, .228], [1, .228, .228]], [[0, .228, .228], [.2, .21, .295], [.42, .185, .275], [.72, .185, .2], [.86, .17, .168], [1.03, .15, .15]]],
    frau: [[[0, .335, .405], [.1, .348, .405], [.2, .355, .396], [.32, .345, .372], [.45, .32, .33], [.62, .27, .27], [.9, .224, .217], [1, .215, .215]], [[0, .215, .215], [.2, .198, .28], [.42, .175, .26], [.72, .182, .195], [.86, .17, .168], [1.03, .15, .15]]],
    kind: [[[0, .335, .37], [.1, .35, .372], [.2, .355, .366], [.32, .35, .35], [.46, .33, .325], [.65, .282, .27], [.9, .24, .232], [1, .23, .23]], [[0, .23, .23], [.22, .216, .292], [.45, .192, .25], [.7, .185, .195], [.86, .17, .168], [1.03, .15, .15]]] };
  const GEL = { erw: [.34, .228, .172], frau: [.335, .215, .165], kind: [.335, .23, .172] };
  /* runde Kappe am Anfang (v) und Ende (n) eines Glieds der Länge l (in g): Punkte auf dem Kreis um das Gelenk */
  const rund = (pr, l, v, n) => { const a = pr[0], z = pr[pr.length - 1], k = (p, t, s) => [p[0] + s * Math.max(p[1], p[2]) * Math.sin(t) / l, p[1] * Math.cos(t), p[2] * Math.cos(t)]; return [...(v ? [k(a, 1.2, -1), k(a, .6, -1)] : []), ...pr, ...(n ? [k(z, .6, 1), k(z, 1.2, 1)] : [])]; };
  /* Kleidung und Schuhe für alle Figuren einer Szene, neben dauer: kluft: 'winter' (Stiefel, Jacke mit dicken Ärmeln, Pudelmütze, Schal) oder 'regen' (Gummistiefel, Jacke), schuhe: 'turnschuh' …; eigene Angaben der Figur gehen vor, kluft: 0 nimmt sie aus. Braucht schuh.js. Mütze und Schal: KOPFTEIL, gefüllt in kopf5.js. */
  const KLUFT = { winter: { schuhe: 'schnuerstiefel', kleid: 'tunika', aermel: 1.45 }, regen: { schuhe: 'gummistiefel', kleid: 'tunika', aermel: 1.4 } }, KOPFTEIL = {}; let KL = null;
  function mensch(o) {
    if (KL && o.kluft !== 0 && !o.schuhe) { const n = KL.kluft, v = { ...(KLUFT[n] || {}), ...(KL.schuhe ? { schuhe: KL.schuhe } : {}), ...o }; if (n === 'winter') v.muetze = undefined; const m = figur(v); if (KOPFTEIL[n]) m.svg += m.amKopf(KOPFTEIL[n](o.f || I)); return m; }
    return figur(o);
  }
  function figur(o) {
    const g = o.g || 15, f = o.blick || 1, bv = o.bv || [6, 0], bh = o.bh || [-6, -4], av = o.av || [8, 18], ah = o.ah || [-8, 6], rumpf = o.rumpf || 0, q = o.f || I, E = o.teil || {};
    const dir = a => [Math.sin(rad(a)), Math.cos(rad(a))], erw = o.kind === false, frau = o.frau != null ? !!o.frau : erw && (['zopf', 'lang', 'knoten'].includes(o.haar) || o.kleid === 'rock'), typ = !erw ? 'kind' : frau ? 'frau' : 'erw', M = MASS[typ], bein = M.bein, SC = o.schuhe && typeof SCHUH !== 'undefined' ? o.schuhe : null, FU = !!SC || typeof FUSS !== 'undefined' && (o.barfuss ?? BAR ?? ALLE) && !E.fuss, tiefe = n => SC ? schuhtief(n, SC) : fusstief(n);
    /* Fester Hüftpunkt (o.huefte): Die Szenen rechnen mit den früheren, kürzeren Beinen (M.alt). Damit Stühle, Bänke, Podeste weiter passen:
       hub: Steht die Figur auf einem angegebenen boden (Aufstehen, Hinsetzen), hebt sich die Hüfte um das, was die Beine länger sind, höchstens bis die Sohlen auf dem Boden stehen; voll bis 15° Oberschenkel, bis 35° auslaufend.
       bd: Sitzt sie ohne boden (Oberschenkel angehoben), bleiben die Sohlen auf der früheren Höhe; die Regel setzt weich ein (ue: Oberschenkel 20° bis 35°, Unterschenkel -45° bis -30°), damit beim Treten, Hocken und Knien nichts springt. */
    const WL = [[bh, -.08], [bv, .08]].map(([w0, d]) => [[...gelenk(w0, bein, bein, -1)], d]), dt = bein - M.alt, sohle = w => FU ? tiefe(neigung(w[1], o.zeh)) : .22, cc = w => dir(w[0])[1] + dir(w[1])[1], nf = v => Math.max(0, Math.min(1, v));
    const hub = o.huefte == null || o.boden == null || !(FU || !E.fuss) ? 0 : nf((35 - Math.max(...WL.map(([w]) => Math.abs(w[0])))) / 20) * Math.max(...WL.map(([w]) => w[1] > -45 ? Math.max(0, Math.min(dt * cc(w) * g, o.huefte + (bein * cc(w) + sohle(w)) * g - o.boden)) : 0)), hf = o.huefte == null ? null : o.huefte - hub;
    const L = WL.map(([w, d]) => {
      // Sohlen, die unter den Boden reichen, werden durch leicht angehobene Knie daraufgestellt (nicht beim Knien)
      const fz = sohle(w), us = v => v * v * (3 - 2 * v), ue = us(nf((w[0] - 20) / 15)) * us(nf((w[1] + 45) / 15)), bd = o.huefte == null ? null : o.boden != null ? o.boden : w[0] > 20 && w[0] < 155 ? hf + ((bein - dt * ue) * cc(w) + fz) * g : null;
      if (bd != null && (FU || !E.fuss)) { const s = hf + (bein * dir(w[1])[1] + fz) * g - bd, v = bein * g; if (s + v * dir(w[0])[1] > 0 && w[1] > -45 && w[0] > 5 && w[0] < 155 && s + v * dir(w[0])[1] - dt * cc(w) * g < 16) w[0] = Math.min(160, Math.acos(Math.max(-1, Math.min(1, -s / v))) * 180 / Math.PI); }
      const h = [d * g, 0], a = dir(w[0]), b = dir(w[1]), kn = [h[0] + a[0] * bein * g, h[1] + a[1] * bein * g]; return { h, kn, an: [kn[0] + b[0] * bein * g, kn[1] + b[1] * bein * g], sw: w[1], n: neigung(w[1], o.zeh), fw: o.zeh == null ? Math.max(-60, Math.min(0, w[1] * .7)) : -o.zeh }; });
    const tief = L.map(b => b.an[1] + tiefe(b.n) * g), tm = Math.max(...tief);
    const hy = o.huefte != null ? hf : o.y - (FU ? tm : Math.max(L[0].an[1], L[1].an[1]) + .22 * g), T = p => [o.x + f * p[0], hy + p[1]];
    const S = [], add = (p, m, w) => S.push(pf(glatt(p.map(T), w), m));
    const pd = (A, C, pr, m) => { const s = glied(T(A), T(C), f > 0 ? pr : pr.map(([u, v, w]) => [u, w, v]), g); return pf(s, m); };
    for (const b of L) { if (o.zwischen && b === L[1]) S.push(o.zwischen); S.push(kreis(...T(b.h), GEL[typ][0] * g), kreis(...T(b.kn), GEL[typ][1] * g), pd(b.h, b.kn, rund(BEINF[typ][0], bein, 1, 1)), pd(b.kn, b.an, rund(BEINF[typ][1], bein, 1, 0))); if (FU) { const i = L.indexOf(b), nah = o.huefte != null ? (Math.abs(b.sw) < 45 ? 1 : 0) : Math.max(0, 1 - (tm - tief[i]) / (.35 * g)), A = T(b.an), m = fussmarke({ x: A[0], y: A[1], n: b.n, ze: b.n > 0 ? -b.n * nah * Math.max(0, Math.min(1, (70 - b.n) / 22)) + 6 * (1 - nah) * Math.min(1, b.n / 20) : b.n < 0 ? -8 : 0, w: Math.atan2(b.kn[1] - b.an[1], b.kn[0] - b.an[0]) * 180 / Math.PI, l: FUSSL * g, f, innen: !i, schuh: SC, farbe: E.fuss || E.schuh || q, haut: q }); S.push(E.fuss && !SC ? `<g fill="${E.fuss}">${m}</g>` : m); } else { const c = Math.cos(rad(b.fw)), s = -Math.sin(rad(b.fw)); add([[-.16, -.12], [.2, -.04], [.8, .12], [.84, .22], [-.2, .22]].map(([x, y]) => [b.an[0] + (x * c - y * s) * g, b.an[1] + (x * s + y * c) * g]), E.fuss); } }
    const c = Math.cos(rad(rumpf)), s = Math.sin(rad(rumpf)), R = (v, u) => [(v * c + u * M.ru * s) * g, (v * s - u * M.ru * c) * g];
    add(RUMPF[typ].map(p => R(...p))); if (E.jacke) { const [a, b] = [RUMPF[typ][0][0], RUMPF[typ][6][0]]; add([[a, .01], [a * .55, -.055], [0, -.075], [b * .55, -.055], [b, .01], ...RUMPF[typ].filter(p => p[1] > .3)].map(p => R(...p)), E.jacke); } // farbige Jacke endet mit einem Saum am Hüftgelenk, das Becken bleibt in der Farbe der Hose
    if (o.kleid && o.kleid !== 'hose') { const hm = o.kleid === 'kleid' ? .78 : .46, hp = L.map(b => { const e = hm > .5 ? [b.kn[0] + (b.an[0] - b.kn[0]) * (hm - .5) * 2, b.kn[1] + (b.an[1] - b.kn[1]) * (hm - .5) * 2] : [b.h[0] + (b.kn[0] - b.h[0]) * hm * 2, b.h[1] + (b.kn[1] - b.h[1]) * hm * 2]; return e; }), heb = v => nf((v / (bein * g) - .5) / .4), kx = L.map(b => b.kn[0] - b.h[0]), qv = heb(Math.max(...kx.map(Math.abs))), qb = heb(Math.min(...kx)), vk = kx[0] > kx[1] ? L[0] : L[1], qs = heb(Math.max(...kx)) * nf(-vk.sw / 18), x0 = Math.min(hp[0][0], hp[1][0]) - (.6 - .42 * qb) * g, x1 = Math.max(hp[0][0], hp[1][0]) + (.55 - .45 * qv) * g, y = Math.max(hp[0][1], hp[1][1]), n = 6, hu = R(RUMPF[typ][RUMPF[typ].length - 1][0] - .015 + .05 * qb, .3), kk = [Math.min(L[0].kn[0], L[1].kn[0]) - .1 * g, Math.max(L[0].kn[1], L[1].kn[1])]; add([R(-.3, 1.3), hu, ...(qb ? [[(hu[0] + x0) / 2 * (1 - qb) + kk[0] * qb, (hu[1] + y) / 2 * (1 - qb) + kk[1] * qb]] : []), ...[...Array(n + 1)].map((_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? .12 * g : 0)]), ...(qs ? [[(x1 + R(.5, .3)[0]) / 2 * (1 - qs) + vk.kn[0] * qs, (y + R(.5, .3)[1]) / 2 * (1 - qs) + (vk.kn[1] + .1 * g) * qs]] : []), R(.5, .3), R(.27, 1.3)], undefined, .13); }
    const nk = R(0, 2.65), hn = rad(rumpf * .5 + (o.kopf || 0)), kc = [nk[0] + Math.sin(hn) * .5 * g + .06 * g, nk[1] - Math.cos(hn) * .5 * g - .12 * g], gr = M.gr;
    const K = p => { const x = p[0] * gr * g, y = p[1] * gr * g; return [kc[0] + x * Math.cos(hn) - y * Math.sin(hn), kc[1] - .08 * g + x * Math.sin(hn) + y * Math.cos(hn)]; };
    S.push(pd(R(-.03, 2.62), [kc[0] - .07 * g, kc[1] + .2 * g], [[-.1, M.hals[0], M.hals[0]], [.25, M.hals[0], M.hals[0]], [.65, M.hals[1], M.hals[1]], [1.1, M.hals[1], M.hals[1]]])); add(KOPF.map(K), E.kopf); (HAAR[o.haar || 'kurz'] || []).forEach(h => add(h.map(K), E.haar || E.kopf));
    if (o.muetze) S.push(form([[-.5, -.2], [-.44, -.62], [0, -.86], [.36, -.6], [.46, -.26], [0, -.34]].map(K).map(T), o.muetze));
    const arm = (w0, v, vor) => { const w = gelenk(w0, 1.42, 1.65, 1), a = dir(w[0]), b = dir(w[1]), sh = R(v, 2.35), el = [sh[0] + a[0] * 1.42 * g, sh[1] + a[1] * 1.42 * g], wr = [el[0] + b[0] * 1.25 * g, el[1] + b[1] * 1.25 * g], W0 = T(wr), h = { x: W0[0], y: W0[1], a: Math.atan2(b[1], f * b[0]) * 180 / Math.PI, l: HANDL * g, f, vor, zu: false, offen: handform(w) };
      const ae = o.aermel || 1, eb = GEL[typ][2] * ae, dk = pr => pr.map(([u, v, w]) => [u, v * ae, w * ae]), s = kreis(...T(el), eb * g, E.jacke) + pd(sh, el, rund([...dk([[-.12, .2, .22], [.3, .23, .23], [.8, .185, .185]]), [1, eb, eb]], 1.42, 0, 1), E.jacke) + pd(el, wr, rund([[0, eb, eb], ...dk([[.3, .165, .17]]), ...(ae > 1 ? [[.9, .15 * ae, .15 * ae], [1, .14 * ae, .14 * ae]] : [[1.02, .11, .11]])], 1.25, 1, 0), E.jacke), m = E.hand ? [`<g fill="${E.hand}">`, '</g>'] : ['', ''];
      return { h, wr, b, hd: T([wr[0] + b[0] * .4 * g, wr[1] + b[1] * .4 * g]), svg: s + m[0] + handmarke(h) + m[1] }; };
    const A2 = arm(ah, -.05, o.hh), A1 = arm(av, .06, o.hv);
    /* Fingerspitzen der hinteren Hand nie in der Lücke zwischen den Beinen: Hand dort kürzer, nur ohne Rock, ohne eigene Handfarbe, ohne hh; wer hand2 abfragt, bekommt die volle Hand */
    if (o.hh == null && !E.hand && (!o.kleid || o.kleid === 'hose') && L.every(b => b.kn[1] > .6 * bein * g)) {
      const frei = (x, y) => { const X = L.map(b => { const i = y > b.kn[1], A = i ? b.kn : b.h, C = i ? b.an : b.kn; return [A[0] + (C[0] - A[0]) * (y - A[1]) / (C[1] - A[1] || 1), (i ? .22 : .37 - .15 * y / b.kn[1]) * g]; }).sort((p, r) => p[0] - r[0]), l = X[0][0] + X[0][1], r = X[1][0] - X[1][1]; return y > 0 && r > l && x > l - .1 * g && x < r + .1 * g; };
      for (let u = .3; u < 1; u += .035) if (frei(A2.wr[0] + A2.b[0] * u * HANDL * g, A2.wr[1] + A2.b[1] * u * HANDL * g)) { A2.h.l *= u; break; } }
    /* der vordere Arm bekommt eine feine Schnittkante aus Papier (1.7), damit er vor dem gleichfarbigen Körper lesbar bleibt; an der Schulter offen:
       ein Kreis in Jackenfarbe deckt die Kante dort zu (Norbert, 23.12.2026, 09:35: „Die Arme haben immer solche Umrandungen.“; aus dem Latein-Chat) */
    const svg = `<g fill="${q}">${A2.svg}${o.hinten || ''}${S.join('')}${o.mitte || ''}<g stroke="${P}" stroke-width="1.7" stroke-linejoin="round">${A1.svg}</g>${kreis(...T(R(.03, 2.32)), .36 * g, E.jacke)}${A1.svg}</g>`;
    return { svg, get hand() { A1.h.zu = true; return A1.hd; }, get hand2() { A2.h.zu = true; A2.h.l = HANDL * g; return A2.hd; }, ruecken: T(R({ erw: -.48, frau: -.44, kind: -.46 }[typ], 1.7)), schulter: T(R(0, 2.4)), kopf: T(kc), huefte: T([0, 0]), bauch: T(R(.4, 1)),
      /* amKopf(svg): Dinge, die auf dem Kopf sitzen (Brille, Kranz, Kopfhörer, Bart, Hut), in Kopfmaßen zeichnen: Ursprung Kopfmitte, 20 Einheiten = eine Kopfhöhe, x nach vorn, y nach unten; neigt und spiegelt sich mit. Vorlagen: AUF in kopf5.js */
      amKopf: s => { const e = gr * g / 20, a = Math.cos(hn) * e, b = Math.sin(hn) * e, r = v => v.toFixed(3), c0 = T([kc[0], kc[1] - .08 * g]); return `<g transform="matrix(${r(f * a)} ${r(b)} ${r(-f * b)} ${r(a)} ${r(c0[0])} ${r(c0[1])})">${s}</g>`; } };
  }
  /* Figuren mit Rand, z. B. vor dunklem Grund: umrandet(m.svg, 2) oder umrandet(leute(…), 1.6, ROT). Jede oberste Gruppe von s (jede Figur) bekommt einen Saum der Breite w in der Farbe f
     und liegt selbst ohne Kontur darüber. Nicht mehr <g stroke=…> um die Figur legen: Die Kontur zeichnet sonst jede Teilform nach (Gelenkscheiben werden zu Ringen). */
  const umrandet = (s, w = 2, f = P) => { let o = '', t = 0, a = 0, m; const re = /<g\b|<\/g>/g; while ((m = re.exec(s))) { if (m[0] !== '</g>') { if (!t++) { o += s.slice(a, m.index); a = m.index; } } else if (!--t) { const e = m.index + 4, q = s.slice(a, e); o += `<g stroke="${f}" stroke-width="${r1(w * 2)}" stroke-linejoin="round">${q}</g>${q}`; a = e; } } return o + s.slice(a); };
  /* Schrittfolge: ph = zurückgelegter Weg / Schrittlänge */
  const gang = (ph, w = 1) => { const a = Math.sin(ph * Math.PI), c = Math.cos(ph * Math.PI); return { bv: [24 * a * w, 24 * a * w - 26 * w * Math.max(0, c)], bh: [-24 * a * w, -24 * a * w - 26 * w * Math.max(0, -c)], av: [-20 * a * w, -20 * a * w + 18], ah: [20 * a * w, 20 * a * w + 18] }; };
  /* ---------- Umgebung ---------- */
  const boden = (gras = true) => { let o = kasten(0, B, W, H - B); if (gras) for (let i = 0; i < 44; i++) { const x = 4 + i * 8.2, h = 4 + (i * 7 % 5), l = (i * 5 % 7) - 3; o += pf(`M${r1(x - 1.4)} ${B + 1}Q${r1(x + l * .4)} ${B - h * .6} ${r1(x + l)} ${B - h}Q${r1(x + .6)} ${B - h * .5} ${r1(x + 1.4)} ${B + 1}Z`); } return o; };
  const sonne = (x, y, r, f = I, d = 0) => { let o = kreis(x, y, r, f); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + d, p = (w, e) => [x + Math.cos(a + w) * e, y + Math.sin(a + w) * e]; o += vieleck([p(-.13, r + 3), p(0, r + 10), p(.13, r + 3)], f); } return o; };
  const mond = (x, y, r, f = I) => pf(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * .2}A${r * .82} ${r * .82} 0 0 1 ${x} ${y - r}Z`, f);
  const stern = (x, y, r, f = I) => vieleck([...Array(10)].map((_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, e = i % 2 ? r * .42 : r; return [x + e * Math.cos(a), y - e * Math.sin(a)]; }), f);
  const wolke = (x, y, s = 1, f = I) => setz(x, y, kreis(-15, 0, 10) + kreis(0, -7, 14) + kreis(16, -1, 10) + kasten(-25, 0, 51, 10, null, 5), { k: s, f });
  /* Fliegender Vogel (Norbert, 01.01.2027: „Dieser Vogel hat keinen Schwanz und sieht sehr unnatürlich aus.“): Körper im Profil mit Kopf, Schnabel, Schwanz und zwei Flügeln.
     vogel(x, y, s, fl, farbe, o): x, y = Körpermitte; s = halbe Größe (Schnabel bis Schwanz rund 2,4 s); fl = fluegel(t) oder eine Zahl von -1 (unten) bis 1 (oben).
     o.blick 1 rechts, -1 links (immer in Flugrichtung!); o.dreh = Steigen (+) oder Sinken (-) in Grad; o.zweig = Ölzweig im Schnabel; o.auge = false ohne Auge.
     fluegel(t, o): Flügelschlag als Ablauf. Abschlag mit gestrecktem Flügel, beim Aufschlag knickt die Hand ein; nach o.n Schlägen (4) gleitet der Vogel o.g Schlaglängen (3) mit ruhigen Flügeln.
     o.f = Schläge in der Sekunde (2,6; kleine Vögel mehr), o.g = 0: ohne Gleiten, o.gleit 0…1 = Gleiten von Hand.
     Die Flügel sind räumlich gerechnet: Arm bis zum Handgelenk, dann Hand; q = quer zum Körper, der nahe Flügel zum Betrachter hin, der ferne davon weg. */
  const fluegel = (t, o = {}) => { const f = o.f || 2.6, n = o.n || 4, g = o.g == null ? 3 : o.g, p = ((t * f) % (n + g) + n + g) % (n + g), z = o.gleit != null ? o.gleit : g ? p < n ? ease(1 - p / .6) + ease((p - n + .5) / .5) : 1 : 0, a = p * 2 * Math.PI, c = Math.cos(a), m = (u, v) => u + (v - u) * Math.min(1, z); return { arm: m(10 + 42 * c, 9), hand: m(8 + 56 * Math.cos(a - .75), 3), falt: m(Math.max(0, -Math.sin(a)), .12), hub: m(-c, 0) }; };
  const VFL = [[0, 8], [8, 11], [19, 12.5], [29, 10], [40, 3], [49, -6], [52, -11], [46, -10.5], [44, -14], [39, -12.5], [36, -16], [31, -13.5], [27, -16], [20, -13.5], [14, -15], [7, -12.5], [0, -12]];
  const vogel = (x, y, s, fl, f = I, o = {}) => { const F = typeof fl === 'number' ? { arm: 10 + 42 * fl, hand: 8 + 54 * fl, falt: 0, hub: 0 } : fl, e = s / 27, b = o.blick || 1;
    const fluegelform = nah => { const a1 = rad(F.arm), a2 = rad(F.hand), w = rad(8 + 52 * F.falt), kurz = 1 - .2 * F.falt; return VFL.map(([q, c]) => { let h = q, u = c; if (q > 19) { const d = q - 19; h = 19 + d * Math.cos(w) + (c - 5) * Math.sin(w) * .35; u = 5 - d * Math.sin(w) + (c - 5) * Math.cos(w); } const i = Math.min(h, 19) * kurz, j = Math.max(0, h - 19), quer = i * Math.cos(a1) + j * Math.cos(a2), hoch = i * Math.sin(a1) + j * Math.sin(a2); return [5 + u * .86 + quer * (nah ? -.5 : .22), -4 - hoch + quer * (nah ? .62 : -.5)]; }); };
    const rumpf = form([[25, -5.5], [21.5, -9.6], [16, -10], [9, -8], [-3, -6.6], [-15, -3.2], [-27, -3.8], [-41, -7.6], [-43.5, -3.4], [-42, -.6], [-44, 2.2], [-40, 5], [-27, 2.6], [-15, 3.4], [-3, 7.2], [8, 8], [17, 4.6], [22.5, -.8]], f, .15) + vieleck([[23.5, -7.4], [32, -3.8], [23.6, -2.4]], f);
    const nah = form(fluegelform(true), f, .12);
    return setz(x, y + s * .09 * F.hub, form(fluegelform(false), f, .12) + rumpf + `<g stroke="${P}" stroke-width="1.5" stroke-linejoin="round">${nah}</g>` + form([[14, -7], [5, -6], [-7, -5], [-7, 1], [3, 4], [12, 2]], f) + nah + (o.auge === false ? '' : kreis(20.5, -5.6, 1.4, P)) + (o.zweig ? linie('M29 -3.6Q36 0 39 9M33.5 -1.4l6 -2.4M36.4 2l6.6 -.6M33.8 -.6l-2.4 6M37 4l-3.6 5', 2, f) : ''), { k: e * b, ky: e, dreh: -(o.dreh || 0) * b }); };
  const baum = (x, y, h) => { let o = pf(`M${x - 6} ${y}Q${x - 1} ${y - h * .3} ${x - 3} ${y - h * .6}L${x + 3} ${y - h * .6}Q${x + 2} ${y - h * .3} ${x + 7} ${y}Z`); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * h * .28; o += kreis(x + Math.cos(a) * r * 1.1, y - h * .72 + Math.sin(a) * r * .85, h * .115); } return o; };
  /* ---------- Rahmen und Spieler ---------- */
  const rahmen = (() => { let c = null; return () => { if (c) return c; const m = 9, nx = 28, ny = 17, x1 = W - m, y1 = H - m; let d = `M${m} ${m}`; const kante = (ax, ay, bx, by, n) => { const r = Math.hypot(bx - ax, by - ay) / n / 2; for (let i = 1; i <= n; i++) d += `A${r1(r)} ${r1(r)} 0 0 1 ${r1(ax + (bx - ax) * i / n)} ${r1(ay + (by - ay) * i / n)}`; }; kante(m, m, x1, m, nx); kante(x1, m, x1, y1, ny); kante(x1, y1, m, y1, nx); kante(m, y1, m, m, ny); c = pf(`M0 0H${W}V${H}H0Z` + d + 'Z', I, ' fill-rule="evenodd"'); let l = ''; for (let i = 0; i < nx; i++) { const x = m + (i + .5) * (W - 2 * m) / nx; l += kreis(x, 3.8, 1.1, P) + kreis(x, H - 3.8, 1.1, P); } return c += l; }; })();
  /* Ausschnitt-Kennungen (clipPath) je Bild eindeutig machen */
  let nr = 0; const eigen = s => { if (!s.includes('clipPath')) return s; const n = ++nr; return s.replace(/(id="|url\(#)([a-z]+)/g, `$1$2${n}`); };
  /* zoom: .95 neben dauer: ganze Szene etwas kleiner, auf dem Boden stehend (nichts stößt oben an den Rahmen); zoom: [.95, 0] ohne Bodenstreifen. Ab .95 bleibt am Rand keine Lücke. */
  const zoom = (z, s) => { const [q, b = 1] = [].concat(z); return (b ? kasten(0, B, W, H - B) : '') + `<g transform="translate(${(W / 2 * (1 - q)).toFixed(2)} ${(B * (1 - q)).toFixed(2)}) scale(${q})">${s}</g>`; };
  const zeichne = (sz, t) => { BAR = sz.barfuss ?? null; KL = sz.kluft || sz.schuhe ? sz : null; try { const s = sz.zeichne(t); return sz.zoom ? zoom(sz.zoom, s) : s; } finally { BAR = KL = null; } };
  const bild = (sz, t) => `<rect width="${W}" height="${H}" fill="${P}"/><g fill="${I}">${haende(eigen(zeichne(sz, t)))}</g>${rahmen()}`;
  let lauf = null;
/* Szene darf Haltepunkte tragen (aus dem Latein-Chat übernommen): halt: [{ t, x, y, r, alt }] – sie wartet dort, der Tipp auf das Rote löst die Handlung aus. CSS .schnitt-ziel nötig. */
  function spieler(host, sz, o = {}) {
    if (lauf) { lauf.halt(); lauf = null; }
    const HP = sz.halt || [], ruhig = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" style="display:block;width:100%;height:auto;border-radius:10px"><g></g></svg>`;
    const s = host.firstChild, g = s.firstChild, b = document.createElement('button'), z = document.createElement('button');
    s.setAttribute('aria-label', o.alt || sz.alt || ''); b.type = z.type = 'button'; b.className = 'schnitt-play'; z.className = 'schnitt-ziel'; z.hidden = true; host.append(z, b);
    let t = 0, zl = 0, an = false, id = 0, wart = -1, naechst = 0;
    const mal = () => { g.innerHTML = bild(sz, t); };
    const ziel = () => { const h = HP[wart]; z.hidden = !h; if (h) { z.style.left = h.x / W * 100 + '%'; z.style.top = h.y / H * 100 + '%'; z.style.width = 2 * h.r / W * 100 + '%'; z.setAttribute('aria-label', h.alt || 'Antippen'); } };
    const knopf = () => { const ende = t >= sz.dauer; b.textContent = an ? '❚❚' : ende ? '↻' : '▶'; b.setAttribute('aria-label', an ? 'Anhalten' : ende ? 'Noch einmal abspielen' : wart >= 0 ? 'Weiter abspielen' : 'Abspielen'); b.classList.toggle('laeuft', an); };
    const warte = () => { t = HP[naechst].t; wart = naechst++; an = false; mal(); ziel(); knopf(); if (o.onHalt) o.onHalt(wart); };
    const tick = n => { if (!an || !host.isConnected) return; if (zl) t = Math.min(sz.dauer, t + Math.min(.1, (n - zl) / 1000)); zl = n;
      if (naechst < HP.length && t >= HP[naechst].t) return warte();
      mal(); if (t >= sz.dauer) { an = false; knopf(); if (o.onEnd) o.onEnd(); return; } id = requestAnimationFrame(tick); };
    /* ↻: Kommt die erste Tippstelle in der ersten Sekunde, gilt der Tipp auf ↻ schon für sie; sonst stünde das Bild nach dem Wiederholen still. */
    const api = {
      start(selbst) { if (t >= sz.dauer) { t = 0; naechst = 0; if (selbst !== true && HP.length && HP[0].t < 1) wart = naechst++; } if (o.onStart && t === 0) o.onStart(); if (wart >= 0 && o.onTipp) o.onTipp(wart); wart = -1; ziel();
        if (ruhig && selbst === true) { if (naechst < HP.length) return warte(); t = sz.schluss == null ? sz.dauer : sz.schluss; mal(); t = sz.dauer; knopf(); if (o.onEnd) o.onEnd(); return; }
        an = true; zl = 0; knopf(); id = requestAnimationFrame(tick); },
      halt() { an = false; cancelAnimationFrame(id); knopf(); } };
    b.addEventListener('click', () => an ? api.halt() : api.start()); z.addEventListener('click', () => api.start());
    s.addEventListener('click', () => { if (wart >= 0 && !an && t < sz.dauer) return; an ? api.halt() : api.start(); });
    mal(); knopf(); lauf = api; return api;
  }
  return { W, H, B, P, I, WEISS, GRUEN, ROT, BLAU, GOLD, k, ease, rad, form, vieleck, pf, kreis, kasten, linie, setz, mensch, KOPFTEIL, gang, umrandet, barfuss: v => { ALLE = !!v; }, boden, sonne, mond, stern, wolke, vogel, fluegel, baum, bild, spieler };
})();
SCHNITT.barfuss(true);
/* Kein schräg nach vorn oben gestreckter Arm (claude/vokabel-konzept.md, Abschnitt 6: Verwechslung mit einem Gruß, in römischen Szenen besonders heikel).
   Umhüllt SCHNITT.mensch: Liegt ein Arm gestreckt zwischen etwa 90 und 170 Grad, beugt sich der Ellbogen stufenlos, der Unterarm steht dann senkrecht (Winken).
   Arme aus greif() (die Hand muss ein Ziel treffen) tragen .fest und bleiben. Der Baukasten bleibt unverändert. Prüfen mit gruss.mjs. */
SCHNITT.mensch = (alt => { const st = (x, a, b) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const beuge = w => { if (!w || w.fest) return w; const [o, u] = w, m = (o + u) / 2, h = (u - o) / 2; if (h < -20 || m < 88 || m > 174) return w; const s = Math.max(h, 46 * st(m, 88, 106) * (1 - st(m, 154, 174))); return s === h ? w : [m - s, m + s]; };
  return o => alt({ ...o, frau: o.frau != null ? o.frau : o.kind === false && (o.haar === 'knoten' || o.haar === 'zopf'), av: beuge(o.av), ah: beuge(o.ah) }); })(SCHNITT.mensch);
/* ===== Tiere und Dinge für SCHNITT (selbst gezeichnet). Ursprung immer unten in der Mitte auf dem Boden, Blick nach rechts; f = Farbe ===== */
const DING = (() => {
  const S = SCHNITT, { form, vieleck, kreis, kasten, linie, setz, pf, P, I, B } = S, D = {};
  const tier = (x, y, o, inner) => setz(x, y, `<g fill="${o.f || I}">${inner(o.f || I)}</g>`, { k: (o.blick || 1) * (o.k || 1), dreh: o.dreh, ky: o.k || 1 });
  const bein = (x, y, l, a, w, f) => { const r = S.rad(a), kx = x + Math.sin(r) * l * .5, ky = y + Math.cos(r) * l * .5, r2 = S.rad(a * .3 - Math.max(0, -a) * .8); return linie(`M${x} ${y}L${kx.toFixed(1)} ${ky.toFixed(1)}L${(kx + Math.sin(r2) * l * .5).toFixed(1)} ${(ky + Math.cos(r2) * l * .5).toFixed(1)}h${w * .5}`, w, f); };
  const vier = (ph, xs, y, l, w, f, am = 26) => xs.map((x, i) => bein(x, y, l, ph == null ? 0 : am * Math.sin(ph * Math.PI * 2 + [0, 3.1, 1.6, 4.7][i]), w, f)).join('');
  D.hund = (x, y, o = {}) => tier(x, y, o, f => vier(o.ph, [18, 12, -17, -23], -27, 25, 5, f) + form([[24, -36], [19, -22], [-20, -23], [-28, -30], [-23, -39], [10, -40]]) + form([[15, -36], [23, -52], [36, -51], [46, -45], [44, -40], [33, -39], [24, -30]], null, .14) + form([[25, -52], [18, -46], [18, -36], [25, -41]], null, .12) + linie(`M-25 -34Q-36 -38 ${-38 + 5 * Math.sin(o.wedel || 0)} ${-52 + 3 * Math.cos(o.wedel || 0)}`, 5, f) + kreis(32, -47, 1.5, P) + (o.halsband ? linie('M20 -42L27 -35', 3, P) : ''));
  D.katze = (x, y, o = {}) => tier(x, y, o, f => { const schw = 8 * Math.sin(o.wedel || 0), kopf = (a, b) => kreis(a, b, 9.5) + vieleck([[a - 9, b - 4], [a - 8, b - 16], [a - 1, b - 8]]) + vieleck([[a + 9, b - 4], [a + 8, b - 16], [a + 1, b - 8]]) + (o.auge !== 0 ? [-3.6, 3.6].map(e => `<ellipse cx="${a + e}" cy="${b - 1}" rx="${o.auge ? 2.6 : 1.7}" ry="${(o.auge ? 3 : 2) * (o.zu ? .15 : 1)}" fill="${o.auge || P}"/>`).join('') : '') + linie(`M${a + 5} ${b + 3}l8 -1M${a + 5} ${b + 5}l8 2M${a - 5} ${b + 3}l-8 -1M${a - 5} ${b + 5}l-8 2`, .7, f);
    if (o.liegt) return form([[24, -4], [16, 0], [-18, 0], [-26, -7], [-16, -17], [6, -17]]) + kopf(20, -11) + linie(`M-22 -4Q-34 -2 -30 ${-10 - schw * .5}`, 5, f);
    if (o.sitzt) return form([[10, 0], [-14, 0], [-18, -12], [-6, -30], [8, -30], [11, -14]]) + kopf(4, -38) + linie(`M-13 -3Q-30 0 -28 ${-14 - schw}`, 5, f);
    return vier(o.ph, [15, 10, -14, -19], -18, 17, 4, f) + form([[20, -25], [15, -14], [-18, -15], [-23, -21], [-17, -27]]) + kopf(24, -31) + linie(`M-20 -22Q-34 -24 ${-32 + schw} -44`, 4.5, f); });
  D.pferd = (x, y, o = {}) => tier(x, y, o, f => { const ph = o.ph, am = o.am || 34; const hals = form([[40, -60], [18, -66], [26, -84], [38, -102], [46, -110], [54, -104], [52, -88]]) + form([[40, -104], [45, -114], [49, -122], [51, -112], [58, -108], [74, -90], [73, -84], [64, -83], [52, -92], [42, -94]], null, .12) + [0, 1, 2, 3, 4, 5].map(i => form([[46 - i * 5, -108 + i * 7.6], [34 - i * 5, -106 + i * 7.6], [41 - i * 5, -100 + i * 7.6]], null, .1)).join(''); return vier(ph, [30, 23, -32, -39], -47, 45, 7, f, am) + form([[36, -62], [30, -44], [8, -40], [-22, -40], [-40, -46], [-46, -58], [-40, -70], [-12, -68], [20, -72]]) + (o.hals ? `<g transform="translate(28 -66) rotate(${o.hals}) scale(.9) translate(-28 66)">${hals + kreis(55, -101, 1.8, P)}</g>` : hals) + form([[-42, -64], [-58, -58], [-66, -40], [-64 - 5 * Math.sin((ph || 0) * 6), -18], [-56, -34], [-52, -48], [-44, -54]], null, .15) + (o.hals ? '' : kreis(55, -101, 1.8, P)); });
  D.kuh = (x, y, o = {}) => tier(x, y, o, f => vier(o.ph, [30, 22, -30, -38], -36, 35, 7.5, f, 18) + form([[40, -58], [34, -34], [8, -30], [-28, -31], [-43, -40], [-46, -60], [-36, -66], [24, -66]], null, .13) + form([[-24, -34], [-20, -21], [-10, -21], [-6, -33]]) + form([[32, -64], [42, -74], [56, -70], [67, -58], [66, -50], [54, -49], [40, -52]], null, .13) + linie('M44 -71Q38 -82 44 -89M50 -71Q56 -80 53 -88', 3.4, f) + form([[43, -70], [30, -73], [33, -64]], null, .1) + linie(`M-44 -60Q-56 -46 ${-52 + 5 * Math.sin(o.wedel || 0)} -22`, 3, f) + form([[-30, -60], [-14, -62], [-10, -50], [-24, -46]], P) + form([[8, -58], [22, -54], [16, -42], [4, -46]], P) + kreis(52, -64, 1.8, P));
  D.hase = (x, y, o = {}) => tier(x, y, o, f => { const e = o.ohr || f, h = o.hoch || 0; return form([[17, -8], [12, 0], [-14, 0], [-22, -9], [-14, -23], [4, -23]]) + kreis(-22, -10, 5.500) + linie(`M8 -3h12M-14 -1h13`, 5, f) + form([[14, -36 - h], [12, -58 - h], [17, -66 - h], [20, -56 - h], [19, -35 - h]], e, .13) + form([[10, -34 - h], [2, -55 - h], [4, -64 - h], [11, -56 - h], [15, -34 - h]], e, .13) + form([[8, -18], [9, -34 - h], [18, -38 - h], [28, -30 - h], [27, -24 - h], [18, -18]], null, .14) + kreis(20, -31 - h, 1.7, o.augf || P); });
  D.maus = (x, y, o = {}) => tier(x, y, o, f => form([[19, -5], [12, 0], [-12, 0], [-16, -7], [-6, -14], [8, -12]]) + kreis(6, -14, 5) + kreis(13, -7, 1.2, P) + linie(`M-14 -3Q-26 0 -30 ${-7 + 3 * Math.sin((o.ph || 0) * 9)}T-42 -5`, 1.8, f) + linie(`M8 -1l${3 * Math.sin((o.ph || 0) * 12)} 3M-6 -1l${-3 * Math.sin((o.ph || 0) * 12)} 3`, 2.4, f));
  D.fisch = (x, y, o = {}) => tier(x, y, o, () => form([[20, 0], [8, -9], [-8, -7], [-16, 0], [-8, 7], [8, 9]]) + vieleck([[-13, 0], [-27, -9 + 4 * Math.sin(o.ph || 0)], [-23, 0], [-27, 9 + 4 * Math.sin(o.ph || 0)]]) + form([[4, -7], [-4, -14], [-7, -6]], null, .1) + kreis(12, -2, 1.7, P) + linie('M5 -6Q1 0 5 6', 1.300, P));
  D.spatz = (x, y, o = {}) => tier(x, y, o, f => form([[11, -12], [6, -3], [-8, -3], [-20, -1], [-9, -9], [2, -12], [6, -17], [12, -17]], null, .14) + (o.auf ? vieleck([[12, -17], [19, -19], [12, -14.500]]) + vieleck([[12, -14.500], [18, -11], [11, -12]]) : vieleck([[12, -16], [18, -14], [12, -13]])) + linie('M-1 -4v4M3 -4v4', 1.200, f) + kreis(9, -14, 1.100, P));
  D.biene = (x, y, o = {}) => tier(x, y, o, f => `<g fill="${I}" opacity=".45">` + setz(-2, -6, form([[0, 0], [-9, -9], [-5, -17], [2, -10]]), { ky: .6 + .5 * Math.sin((o.ph || 0) * 50), k: 1 }) + setz(3, -6, form([[0, 0], [-3, -11], [3, -18], [7, -9]]), { ky: .6 + .5 * Math.sin((o.ph || 0) * 50 + 1), k: 1 }) + '</g>' + form([[12, 0], [4, -7], [-8, -6], [-15, 0], [-8, 6], [4, 7]]) + [-8, -2.500, 3].map(a => kasten(a, -6.500, 2.600, 13, I, 1)).join('') + kreis(12, -1, 4.500, I) + linie('M14 -4q3 -4 6 -4', 1, I));
  D.blume = (x, y, h, o = {}) => { const n = o.auf == null ? 1 : o.auf, ky = y - h; return linie(`M${x} ${y}Q${x - 3} ${y - h * .5} ${x} ${ky}`, 2.2) + form([[x, y - h * .35], [x + 10, y - h * .55], [x + 13, y - h * .5], [x + 4, y - h * .3]], null, .14) + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + .3, r = (o.r || 7) * (.35 + .65 * n); return kreis(x + Math.cos(a) * r * n, ky + Math.sin(a) * r * n, r * .62, o.f); }).join('') + kreis(x, ky, (o.r || 7) * .45, P); };
  /* ---- Möbel und Haus ---- */
  D.tisch = (x, w = 90, h = 48, f) => kasten(x - w / 2, B - h, w, 6, f, 2) + kasten(x - w / 2 + 7, B - h + 4, 5, h - 4, f) + kasten(x + w / 2 - 12, B - h + 4, 5, h - 4, f);
  D.stuhl = (x, bl = 1, f) => setz(x, B, kasten(-16, -31, 34, 5, f, 1) + kasten(-13, -28, 4, 28, f) + kasten(12, -28, 4, 28, f) + kasten(-17, -78, 4.500, 78, f, 2) + kasten(-15, -72, 5, 26, f, 2), { k: bl, ky: 1 });
  D.bett = (x, f, o = {}) => setz(x, B, kasten(-64, -28, 128, 10, f, 3) + kasten(-68, -56, 7, 56, f, 2) + kasten(61, -40, 7, 40, f, 2) + (o.kissen === 0 ? '' : form([[-60, -29], [-58, -40], [-36, -40], [-32, -29]], o.kf || f, .14)), { k: o.blick || 1, ky: 1 });
  D.uhr = (x, y, r, st, mi, f = I, o = {}) => kreis(x, y, r, f) + kreis(x, y, r * .86, P) + (o.teil ? pf(`M${x} ${y}L${x} ${y - r * .84}A${r * .84} ${r * .84} 0 0 1 ${x + r * .84 * Math.sin(o.teil)} ${y - r * .84 * Math.cos(o.teil)}Z`, S.ROT) : '') + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return kreis(x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72, i % 3 ? r * .035 : r * .07, f); }).join('') + linie(`M${x} ${y}L${x + Math.sin((st + mi / 60) * Math.PI / 6) * r * .42} ${y - Math.cos((st + mi / 60) * Math.PI / 6) * r * .42}`, r * .13, f) + linie(`M${x} ${y}L${x + Math.sin(mi * Math.PI / 30) * r * .64} ${y - Math.cos(mi * Math.PI / 30) * r * .64}`, r * .08, f);
  D.haus = (x, y, w, h, f = I, o = {}) => kasten(x - w / 2, y - h * .6, w, h * .6, f) + vieleck([[x - w * .62, y - h * .57], [x, y - h], [x + w * .62, y - h * .57]], f) + (o.schorn === 0 ? '' : kasten(x + w * .22, y - h * 1.02, w * .12, h * .3, f)) + kasten(x - w * .11, y - h * .34, w * .22, h * .34, o.tuer || P, 2) + [-.36, .2].map(a => kasten(x + w * a, y - h * .46, w * .17, h * .16, P) + linie(`M${x + w * (a + .085)} ${y - h * .46}v${h * .16}M${x + w * a} ${y - h * .38}h${w * .17}`, 1.4, f)).join('');
  D.schule = (x, y, k = 1, f = I) => setz(x, y, kasten(-62, -66, 124, 66, f) + vieleck([[-68, -64], [0, -96], [68, -64]], f) + kasten(-3, -116, 3, 24, f) + vieleck([[0, -116], [18, -111], [0, -105]], f) + kreis(0, -72, 9, P) + linie('M0 -72v-6M0 -72h4', 1.600, f) + [-52, -30, 16, 38].map(a => kasten(a, -50, 14, 18, P)).join('') + kasten(-10, -36, 20, 36, P, 3), { k });
  D.dach = () => linie('M14 80L180 12L346 80M30 74V192M330 74V192', 6);
  D.mondfenster = (x, y, w, h, inner, dunkel) => kasten(x - 5, y - 5, w + 10, h + 10, null, 2) + kasten(x, y, w, h, dunkel ? I : P) + inner + linie(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, 3, dunkel ? P : I) + (dunkel ? linie(`M${x} ${y}h${w}v${h}h${-w}Z`, 2, P) : '');
  /* ---- Kleine Dinge ---- */
  D.herz = (x, y, s, f) => pf(`M${x} ${y + s * .9}C${x - s * 1.6} ${y - s * .1} ${x - s * .8} ${y - s * 1.2} ${x} ${y - s * .4}C${x + s * .8} ${y - s * 1.2} ${x + s * 1.6} ${y - s * .1} ${x} ${y + s * .9}Z`, f);
  D.note = (x, y, k, f, doppel) => setz(x, y, doppel ? '<ellipse cx="0" cy="0" rx="4.500" ry="3.400"/><ellipse cx="13" cy="-2" rx="4.500" ry="3.400"/>' + pf('M2.600 0V-21L17.500 -24V-2h-2.200V-17.500L4.800 -15.400V0Z') : '<ellipse cx="0" cy="0" rx="4.500" ry="3.400"/>' + pf('M2.600 0V-22q3 7 9 9q-2 6 -2 6q0 -4 -4.800 -5V0Z'), { k, f });
  D.ball = (x, y, r, f, a = 0) => setz(x, y, kreis(0, 0, r, f) + vieleck([0, 1, 2, 3, 4].map(i => [Math.sin(i * 1.2566) * r * .38, -Math.cos(i * 1.2566) * r * .38]), P) + [0, 1, 2, 3, 4].map(i => linie(`M${Math.sin(i * 1.2566) * r * .38} ${-Math.cos(i * 1.2566) * r * .38}L${Math.sin(i * 1.2566) * r * .92} ${-Math.cos(i * 1.2566) * r * .92}`, r * .12, P)).join(''), { dreh: a });
  D.torte = (x, y, n, f, an = 1, k = 1) => setz(x, y, kasten(-24, -17, 48, 17, f, 2) + pf('M-24 -10q4 5 8 0t8 0t8 0t8 0t8 0t8 0v-3h-48Z', P) + kasten(-30, 0, 60, 3, null, 1.500) + [...Array(n)].map((_, i) => { const a = n === 1 ? 0 : -20 + 40 * i / (n - 1); return kasten(a - 1, -26, 2, 9, null) + (an > 0 ? pf(`M${a} ${-27 - 7 * an}q3 4 0 7q-3 -3 0 -7Z`, f) : ''); }).join(''), { k });
  D.buch = (x, y, k, f, o = {}) => { const a = o.auf == null ? 1 : o.auf; return setz(x, y, a < .05 ? kasten(-15, -5, 30, 5, f, 1) + kasten(-14, -4, 28, 2.4, P) : pf(`M0 0Q-12 -7 -27 -2L-27 ${-6 - 14 * a}Q-12 ${-11 - 14 * a} 0 ${-4 - 14 * a}Q12 ${-11 - 14 * a} 27 ${-6 - 14 * a}L27 -2Q12 -7 0 0Z`, f) + [-1, 1].map(v => linie(`M${v * 5} ${-3 - 10 * a}Q${v * 13} ${-7 - 10 * a} ${v * 22} ${-4 - 10 * a}M${v * 5} ${-5 - 4 * a}Q${v * 13} ${-9 - 4 * a} ${v * 22} ${-6 - 4 * a}`, 1.2, P)).join(''), { k, dreh: o.dreh }); };
  D.tasse = (x, y, f, k = 1) => setz(x, y, pf('M-10 -15H10L8 0H-8Z', f) + linie('M10 -12q8 0 6 6q-2 3 -7 3', 2, f || I), { k });
  D.glas = (x, y, voll, f, k = 1) => setz(x, y, pf('M-10 -28H10L8 0H-8Z') + pf('M-7.800 -27H7.800L6.200 -2H-6.200Z', P) + (voll > .02 ? pf(`M${-6.2 - 1.4 * voll} ${-2 - 22 * voll}H${6.2 + 1.4 * voll}L6.200 -2H-6.200Z`, f) : ''), { k });
  D.dampf = (x, y, t, f, h = 18) => [0, 1, 2].map(i => { const u = (t * .7 + i / 3) % 1; return linie(`M${x + i * 7 - 7} ${y - h * u}q4 -4 0 -8t0 -8`, 2 * (1 - u * .6), f || I); }).join('');
  /* Sprechblase mit Spitze bei (tx, ty): Rand und Spitze in einem Zug; die Spitze setzt unten an und rückt nur so weit zur Seite, dass sie frei nach außen läuft */
  D.blase = (x, y, rx, ry, tx, ty, inner, s = 1) => {
    if (s < .02) return ''; const X = (tx - x) / rx, Y = (ty - y) / ry, R = Math.hypot(X, Y), a = Math.atan2(Y, X), PI2 = 2 * Math.PI, um = w => ((w + Math.PI) % PI2 + PI2) % PI2 - Math.PI, d = .2, e = um(Math.PI / 2 + .05 - a), m = Math.max(0, Math.acos(Math.min(1, 1.12 / R)) - d), c = a + Math.max(-m, Math.min(m, e)), q = w => `${(rx * Math.cos(w)).toFixed(2)} ${(ry * Math.sin(w)).toFixed(2)}`;
    return setz(x, y, (R < 1.06 ? `<ellipse rx="${rx}" ry="${ry}"` : `<path d="M${q(c + d)}L${tx - x} ${ty - y}L${q(c - d)}A${rx} ${ry} 0 1 0 ${q(c + d)}Z"`) + ` fill="${P}" stroke="${I}" stroke-width="2.600" stroke-linejoin="round"/>` + inner, { k: s }); };
  D.text = (x, y, s, g, f = I) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:700 ${g}px Georgia,serif" fill="${f}">${s}</text>`;
  D.haken = (x, y, k, f) => setz(x, y, linie('M-7 0L-2 6L9 -8', 4, f), { k });
  D.rad = (x, y, r, a, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${f}" stroke-width="3"/>` + [0, 1, 2, 3].map(i => { const b = a + i * Math.PI / 4; return linie(`M${x - Math.cos(b) * r} ${y - Math.sin(b) * r}L${x + Math.cos(b) * r} ${y + Math.sin(b) * r}`, .8, f); }).join('');
  D.schluessel = (x, y, k, f, a = 0) => setz(x, y, `<circle cx="-9" r="5" fill="none" stroke="${f || I}" stroke-width="3"/>` + kasten(-4, -1.500, 17, 3, f) + kasten(8, 1, 2.500, 5, f) + kasten(12, 1, 2.500, 4, f), { k, dreh: a });
  /* Wochenleiste: sieben Felder, Feld i in Akzentfarbe; ab = Zahl der durchgestrichenen */
  D.woche = (y, an, o = {}) => [...Array(7)].map((_, i) => { const x = 32 + i * 43, h = o.h || 34, akt = [].concat(an).includes(i); return kasten(x, y, 38, h, akt ? (o.f || S.ROT) : I, 3) + (akt ? '' : kasten(x + 2.500, y + 9, 33, h - 11.500, P, 1)) + kreis(x + 10, y + 4.500, 1.600, P) + kreis(x + 28, y + 4.500, 1.600, P) + (i < (o.ab || 0) ? linie(`M${x + 9} ${y + 14}L${x + 29} ${y + h - 7}M${x + 29} ${y + 14}L${x + 9} ${y + h - 7}`, 2.600, akt ? P : I) : '') + ((o.bild || {})[i] || ''); }).join('');
  D.feder = (x, y, a, k, f) => setz(x, y, form([[0, 0], [7, -5], [22, -4], [30, 0], [22, 4], [7, 4]], f, .14) + linie('M-5 0H24', 1, P) + linie('M-6 0H0', 1.600, f), { dreh: a, k });
  return D;
})();
/* ===================== ROM: römische Dinge und Helfer für die Vokabel-Scherenschnitte (Latein) =====================
   Ergänzt den gemeinsamen Baukasten SCHNITT (gemeinsam/schnitt/schnitt.js), baut nichts davon neu. Alles selbst gezeichnet.
   Bühne 360 × 220, Boden y = 192. Jedes Ding nimmt seine Farbe als Angabe: Tinte, wenn es Kulisse ist, Rot, wenn es das Wort zeigt (claude/vokabel-konzept.md). */
const ROM = (() => {
  const S = SCHNITT, { B, P, I, ROT, mensch, setz, form, vieleck, kreis, kasten, linie, pf } = S;
  const r1 = v => Math.round(v * 10) / 10, G = 180 / Math.PI;
  /* greif(schulter, ziel, g, blick): Armwinkel [Oberarm, Unterarm] für mensch, sodass die Hand das Ziel erreicht (oder so weit wie möglich darauf zu) */
  const greif = (sch, ziel, g, blick = 1, ell = 1) => { const dx = (ziel[0] - sch[0]) * blick, dy = ziel[1] - sch[1], L1 = 1.42 * g, L2 = 1.65 * g, d = Math.max(Math.abs(L1 - L2) + .5, Math.min(L1 + L2 - .5, Math.hypot(dx, dy))), phi = Math.atan2(dx, dy), a = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), o = phi - ell * a; return Object.assign([o * G, Math.atan2(Math.sin(phi) * d - Math.sin(o) * L1, Math.cos(phi) * d - Math.cos(o) * L1) * G], { fest: true }); };
  /* fig(p, fn): Figur in zwei Schritten – erst Gerüst (Schulter, Kopf, Hand), dann mit dem, was fn daraus macht (Armwinkel, Dinge hinter oder vor dem Körper) */
  const fig = (p, fn) => { const m = mensch(p); return fn ? mensch({ ...p, ...fn(m) }) : m; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), misch = (a, b, u) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * Math.max(0, Math.min(1, u))).toString(16).padStart(2, '0')).join('');
  const am = (kp, g, blick, p) => p.map(q => [kp[0] + blick * q[0] * g, kp[1] - .08 * g + q[1] * g]);
  /* ---------- am Kopf (kp = kopf aus mensch) ---------- */
  const bart = (kp, g, blick = 1, f = I) => form(am(kp, g, blick, [[-.02, .26], [.44, .2], [.5, .46], [.38, .72], [.14, .7], [-.06, .5]]), f, .14);
  const helm = (kp, g, blick = 1, f = ROT) => form(am(kp, g, blick, [[-.6, .04], [-.6, -.36], [-.3, -.68], [.12, -.72], [.46, -.5], [.6, -.2], [.84, -.1], [.82, .02], [.36, -.04], [.06, -.04], [.02, .3], [-.14, .46], [-.3, .3], [-.34, .08], [-.5, .22], [-.74, .34], [-.8, .24]]), f, .1)
    + form(am(kp, g, blick, [[-.62, -.5], [-.52, -.86], [-.2, -1.08], [.2, -1.06], [.5, -.84], [.6, -.52], [.4, -.7], [.1, -.84], [-.2, -.84], [-.46, -.66]]), f, .12);
  /* ---------- Waffen ---------- */
  const schild = (x, y, dreh = 0, f = ROT, s = 1) => setz(x, y, kasten(-14, -32, 28, 64, f, 9) + `<rect x="-10.5" y="-28.5" width="21" height="57" rx="6" fill="none" stroke="${P}" stroke-width="1.5"/>` + kreis(0, 0, 5.4, P) + kreis(0, 0, 2.6, f) + linie('M0 -24V-8M0 8V24', 1.5, P), { dreh, k: s });
  /* Schwert: Ursprung am Griff, Klinge nach oben */
  const schwert = (x, y, dreh = 0, f = ROT, s = 1) => setz(x, y, vieleck([[-2.8, -5], [-2.8, -34], [0, -43], [2.8, -34], [2.8, -5]], f) + kasten(-6.5, -6.5, 13, 3.4, f, 1.5) + kasten(-1.9, -4, 3.8, 9, f) + kreis(0, 6.4, 3.2, f), { dreh, k: s });
  /* Speer: Ursprung am Fuß des Schafts */
  const speer = (x, y, dreh = 0, f = ROT, l = 150) => setz(x, y, kasten(-1.3, -l, 2.6, l, f) + vieleck([[-4.2, -l + 2], [0, -l - 18], [4.2, -l + 2]], f) + kasten(-2.4, -l - 1, 4.8, 5, f, 1), { dreh });
  /* ---------- Wasser ---------- */
  const fisch = (x, y, s = 1, f = I, blick = 1) => setz(x, y, form([[16, 0], [8, -6], [-4, -5.5], [-11, -1], [-18, -6.5], [-16, 0], [-18, 6.5], [-11, 1], [-4, 5.5], [8, 6]], f, .16), { k: s * blick, ky: s });
  const anker = (x, y, f = I, dreh = 0) => setz(x, y, kasten(-1.8, 0, 3.6, 30, f) + kasten(-9, 3, 18, 3.2, f, 1.5) + `<circle cx="0" cy="-3" r="3.4" fill="none" stroke="${f}" stroke-width="2.2"/>` + pf('M-13 19Q-12 31 0 33Q12 31 13 19L16.5 23L13.5 13L7 21L10.5 21Q9 27.500 0 28.500Q-9 27.500 -10.500 21L-7 21L-13.500 13L-16.500 23Z', f), { dreh });
  const boot = (x, y, f = I, dreh = 0) => setz(x, y, form([[-58, -20], [-50, -17], [-44, 0], [-30, 9], [30, 9], [46, 2], [56, -12], [64, -30], [70, -30], [66, -12], [58, -8], [44, -8], [-40, -8], [-50, -10], [-62, -14]], f, .1), { dreh });
  /* ---------- Blasen ---------- */
  const ell = (x, y, w, h) => `M${r1(x - w)} ${r1(y)}a${r1(w)} ${r1(h)} 0 1 0 ${r1(2 * w)} 0a${r1(w)} ${r1(h)} 0 1 0 ${r1(-2 * w)} 0Z`;
  /* Sprechblase: Mitte x, y; halbe Breite w, halbe Höhe h; Spitze zeigt auf z */
  const rede = (x, y, w, h, z, inner = '', s = 1) => { if (s < .03) return ''; const a = Math.atan2(z[1] - y, z[0] - x), fx = x + Math.cos(a) * w * .78, fy = y + Math.sin(a) * h * .78, nx = -Math.sin(a) * 7, ny = Math.cos(a) * 7, d = `M${r1(fx + nx)} ${r1(fy + ny)}L${r1(z[0])} ${r1(z[1])}L${r1(fx - nx)} ${r1(fy - ny)}Z`; return setz(x, y, setz(-x, -y, pf(d, P, ` stroke="${I}" stroke-width="2.6" stroke-linejoin="round"`) + pf(ell(x, y, w, h), P, ` stroke="${I}" stroke-width="2.6"`) + pf(d, P) + inner), { k: s }); };
  /* Gedankenblase: Wolke um x, y; Bläschen wandern zu z */
  const gedanke = (x, y, w, h, z, inner = '', s = 1) => { if (s < .03) return ''; let o = ''; for (let i = 0; i < 3; i++) { const u = .16 + i * .3, px = z[0] + (x - w * .5 - z[0]) * u, py = z[1] + (y + h * .7 - z[1]) * u; o += `<circle cx="${r1(px)}" cy="${r1(py)}" r="${r1((1.8 + i * 1.4) * s)}" fill="${P}" stroke="${I}" stroke-width="2"/>`; } const n = 10, r = Math.min(w, h) * .4; let c = ''; for (let i = 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n; c += `<circle cx="${r1(x + Math.cos(a) * (w - r))}" cy="${r1(y + Math.sin(a) * (h - r))}" r="${r1(r)}" fill="${P}" stroke="${I}" stroke-width="2.6"/>`; } return o + setz(x, y, setz(-x, -y, c + pf(ell(x, y, w - r * .75, h - r * .75), P) + inner), { k: s }); };
  const kreuz = (x, y, r, u, f = ROT, w = 5) => (u <= 0 ? '' : linie(`M${r1(x - r)} ${r1(y - r)}L${r1(x - r + 2 * r * Math.min(1, u * 2))} ${r1(y - r + 2 * r * Math.min(1, u * 2))}`, w, f)) + (u <= .5 ? '' : linie(`M${r1(x + r)} ${r1(y - r)}L${r1(x + r - 2 * r * (u * 2 - 1))} ${r1(y - r + 2 * r * (u * 2 - 1))}`, w, f));
  /* ---------- Bauten und Möbel ---------- */
  const saeule = (x, y, h, f = I) => kasten(x - 8, y - h + 9, 16, h - 14, f) + kasten(x - 12, y - 6, 24, 6, f, 1) + kasten(x - 12, y - h, 24, 5, f, 1) + kasten(x - 10, y - h + 5, 20, 4, f, 2) + [-4.5, 0, 4.5].map(d => kasten(x + d - .6, y - h + 12, 1.2, h - 22, P)).join('');
  const tisch = (x, y, b, h) => kasten(x, y - h, b, 6, null, 2) + kasten(x + 6, y - h + 4, 5, h - 4) + kasten(x + b - 11, y - h + 4, 5, h - 4);
  const hocker = (x, y, b = 40, h = 40) => kasten(x, y - h, b, 5, null, 1) + kasten(x + 3, y - h + 3, 4, h - 3) + kasten(x + b - 7, y - h + 3, 4, h - 3) + kasten(x + 3, y - h * .45, b - 6, 3);
  /* ---------- weitere römische Dinge (Ursprung unten in der Mitte, f = Farbe) ---------- */
  /* Tempel: Stufen, Säulen, Giebel; b Breite, h Höhe bis zur Giebelspitze */
  const tempel = (x, y, b = 110, h = 120, f = I, n = 4) => { const hs = h * .5, o = kasten(x - b / 2 - 6, y - 6, b + 12, 6, f) + kasten(x - b / 2 - 2, y - 11, b + 4, 5, f) + kasten(x - b / 2, y - 11 - hs - 6, b, 6, f) + vieleck([[x - b / 2 - 5, y - 17 - hs], [x, y - h], [x + b / 2 + 5, y - 17 - hs]], f); let c = ''; for (let i = 0; i < n; i++) { const cx = x - b / 2 + 7 + i * (b - 14) / (n - 1); c += kasten(cx - 4.5, y - 11 - hs, 9, hs, f) + kasten(cx - 6.5, y - 14 - hs, 13, 4, f, 1) + kasten(cx - 6.5, y - 14, 13, 3, f, 1); } return o + c; };
  /* Stadtmauer mit Tor und Zinnen; auf = Toröffnung 0…1 */
  const mauer = (x0, x1, y, h = 70, f = I) => { let o = kasten(x0, y - h, x1 - x0, h, f); for (let x = x0; x < x1 - 6; x += 16) o += kasten(x, y - h - 9, 9, 10, f); return o; };
  const tor = (x, y, b = 46, h = 62, auf = 1, f = I) => kasten(x - b / 2 - 12, y - h - 26, b + 24, h + 26, f) + [-1, 0, 1].map(i => kasten(x + i * (b / 2 + 4) - 5, y - h - 35, 10, 10, f)).join('') + pf(`M${r1(x - b / 2)} ${y}V${r1(y - h + b / 2)}a${r1(b / 2)} ${r1(b / 2)} 0 0 1 ${b} 0V${y}Z`, P) + (auf < .98 ? pf(`M${r1(x - b / 2)} ${y}V${r1(y - h + b / 2)}a${r1(b / 2)} ${r1(b / 2)} 0 0 1 ${b} 0V${y}Z`, f).replace('<path', `<path transform="translate(${r1(x)} 0) scale(${r1(1 - auf)} 1) translate(${r1(-x)} 0)" opacity=".92"`) : '');
  const amphora = (x, y, f = I, s = 1, dreh = 0) => setz(x, y, pf('M-5 -40H5V-34Q13 -28 13 -16Q13 -4 3 0H-3Q-13 -4 -13 -16Q-13 -28 -5 -34Z', f) + linie('M-5 -37Q-15 -36 -11 -24M5 -37Q15 -36 11 -24', 2.4, f) + kasten(-7, -43, 14, 4, f, 1.5), { k: s, dreh });
  /* Schriftrolle, offen = 0…1 (entrollt nach unten) */
  const rolle = (x, y, offen = 1, f = I, inner = '', b = 34, h = 44) => setz(x, y, kasten(-b / 2 - 3, -4, b + 6, 7, f, 3.5) + (offen > .05 ? kasten(-b / 2, 0, b, h * offen, f) + kasten(-b / 2 + 2.4, 2, b - 4.8, h * offen - 2, P) + kasten(-b / 2 - 3, h * offen - 2, b + 6, 7, f, 3.5) + inner : ''));
  const kranz = (kp, g, f = I, bl = 1) => [...Array(7)].map((_, i) => { const a = Math.PI * (1.05 + i * .15), r = g * .575; return setz(kp[0] + Math.cos(a) * r * bl, kp[1] - .1 * g + Math.sin(a) * r, pf('M-4 0Q0 -4 4 0Q0 4 -4 0Z', f), { dreh: (a * G + 90) * bl }); }).join('');
  /* Toga: Schrägband über der Brust einer Figur (b = bauch, sch = schulter aus mensch) */
  const toga = (m, g, f = P, bl = 1) => linie(`M${r1(m.schulter[0] - bl * g * .5)} ${r1(m.schulter[1] + g * .1)}Q${r1(m.bauch[0] + bl * g * .5)} ${r1(m.bauch[1] - g * .2)} ${r1(m.bauch[0] + bl * g * .55)} ${r1(m.bauch[1] + g * 1.5)}`, 2, f);
  /* Acker mit Furchen und Halmen */
  const feld = (x0, x1, y, f = I, t = 0, hoch = 1) => { let o = ''; for (let x = x0; x <= x1; x += 9) o += linie(`M${x} ${y}q${r1(2 * Math.sin(t * 2 + x))} ${r1(-8 * hoch)} ${r1(3 * Math.sin(t * 2 + x))} ${r1(-16 * hoch)}`, 2, f) + (hoch > .7 ? setz(x + 3 * Math.sin(t * 2 + x), y - 16 * hoch, pf('M0 0q-3 -5 0 -10q3 5 0 10Z', f)) : ''); return o; };
  const fahne = (x, y, h = 120, f = I, t = 0) => kasten(x - 1.5, y - h, 3, h, f) + pf(`M${x + 1} ${y - h + 3}q11 ${r1(-4 + 3 * Math.sin(t * 5))} 22 0t22 0v22q-11 ${r1(4 - 3 * Math.sin(t * 5))} -22 0t-22 0Z`, f) + kreis(x, y - h - 3, 3.5, f);
  const altar = (x, y, f = I) => kasten(x - 20, y - 6, 40, 6, f) + kasten(x - 15, y - 34, 30, 28, f) + kasten(x - 20, y - 40, 40, 6, f, 1);
  /* Wachstafel: Rahmen und Wachsfläche; inner in Tafelmaßen (0…b, 0…h) */
  const wachs = (x, y, b, h, inner = '', dreh = 0, f = I) => setz(x, y, setz(-b / 2, -h, kasten(-4, -4, b + 8, h + 8, f, 4) + kasten(0, 0, b, h, P, 2) + inner), { dreh });
  const karren = (x, y, a = 0, f = I, last = '') => setz(x, y, last + kasten(-34, -30, 68, 8, f, 2) + kasten(-34, -44, 4, 16, f) + kasten(30, -44, 4, 16, f) + linie('M34 -26L62 -34', 3.4, f) + setz(-14, -12, `<circle r="12" fill="none" stroke="${f}" stroke-width="3.4"/>` + linie('M-12 0H12M0 -12V12M-8.500 -8.500L8.500 8.500M-8.500 8.500L8.500 -8.500', 1.8, f), { dreh: a }));
  const brunnen = (x, y, f = I) => kasten(x - 26, y - 22, 52, 22, f, 3) + kasten(x - 30, y - 26, 60, 6, f, 2) + kasten(x - 22, y - 70, 4, 46, f) + kasten(x + 18, y - 70, 4, 46, f) + kasten(x - 26, y - 74, 52, 5, f, 2);
  const statue = (x, y, f = I, inner = '') => kasten(x - 16, y - 8, 32, 8, f) + kasten(x - 12, y - 44, 24, 36, f) + kasten(x - 16, y - 50, 32, 6, f, 1) + inner;
  const thron = (x, y, f = I, bl = 1) => setz(x, y, kasten(-18, -38, 36, 7, f, 2) + kasten(-18, -84, 7, 84, f, 2) + kasten(11, -38, 7, 38, f, 1) + kasten(-22, -90, 15, 8, f, 3) + kasten(-18, -6, 36, 6, f, 1), { k: bl, ky: 1 });
  return { greif, fig, misch, bart, helm, schild, schwert, speer, fisch, anker, boot, rede, gedanke, kreuz, saeule, tisch, hocker, ell, tempel, tor, mauer, amphora, rolle, kranz, toga, feld, fahne, altar, wachs, karren, brunnen, statue, thron };
})();
const SZENEN = {};
