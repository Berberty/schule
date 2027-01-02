'use strict';/*teil*/
/* Kopf von vorn für Brustbilder und Körperumrisse (Maße wie artBust: Scheitel 4, Kinn 68,5, Breite 106 … 154, Mitte x = 130).
   Weiche Schattierung als Verlauf zur rechten Seite, Haar mit Glanz, Brauen als Form, Wangenrot. o.hair 'lang', o.hairC,
   o.iris: Augen mit Lederhaut, Iris und Pupille (gibt die Pupillen zurück), sonst dunkle Augen mit Lichtpunkt. */

const FACE = {
  ig(G, stops, x2 = 1, y2 = 0) { const e = sv('linearGradient', { id: 'fc' + (GRN++), x1: 0, y1: 0, x2, y2 }); stops.forEach(([of, cl, op]) => e.append(sv('stop', { offset: of, 'stop-color': cl, 'stop-opacity': op == null ? 1 : op }))); G.append(e); return `url(#${e.id})`; },
  back(G, o = {}) { if (o.hair !== 'lang') return; const hair = o.hairC || '#5a3a22', d = 'M105 30C100 52 100.6 76 105 92C111 98 119 96 122 88L138 88C141 96 149 98 155 92C159.4 76 160 52 155 30Z';
    G.append(sv('path', { d, fill: hair }), sv('path', { d, fill: FACE.ig(G, [[0, '#fff', 0.06], [0.3, '#fff', 0], [0.55, '#060a24', 0], [1, '#060a24', 0.3]]) }),
      sv('path', { d: 'M108.4 44C106.6 60 107.4 76 110.4 88M151.6 44C153.4 60 152.6 76 149.6 88', style: 'fill:none;stroke:#fff;stroke-width:1;stroke-linecap:round;opacity:.1' })); },
  front(G, o = {}) { const sk = o.skin || '#e8b994', skD = '#cf9670', hair = o.hairC || '#5a3a22', P = (fill, d, x = {}) => { const e = sv('path', { d, fill, ...x }); G.append(e); return e; };
    const HEAD = 'M130 4C144 4 154 15 154 32C154 41 152 49 148 56C144 63 137 68.5 130 68.5C123 68.5 116 63 112 56C108 49 106 41 106 32C106 15 116 4 130 4Z';
    /* Hals mit weichem Schatten unter dem Kinn */
    P(skD, 'M118.5 62L118.5 79C121 84.2 126 87 130 87C134 87 139 84.2 141.5 79L141.5 62Z'); P(FACE.ig(G, [[0, '#5a2d19', 0.34], [1, '#5a2d19', 0]], 0, 1), 'M118.5 62H141.5V78H118.5Z');
    G.append(sv('ellipse', { cx: 105.2, cy: 39, rx: 2.9, ry: 5.5, fill: '#dba783' }), sv('ellipse', { cx: 154.8, cy: 39, rx: 2.9, ry: 5.5, fill: '#c68d68' }));
    P(sk, HEAD); P(FACE.ig(G, [[0, '#fff', 0.1], [0.3, '#fff', 0], [0.5, '#783c1e', 0], [0.8, '#783c1e', 0.12], [1, '#783c1e', 0.3]]), HEAD);
    G.append(sv('ellipse', { cx: 116.2, cy: 47.6, rx: 5, ry: 3.2, fill: '#f08a7a', opacity: 0.2 }), sv('ellipse', { cx: 143.4, cy: 47.6, rx: 4.8, ry: 3.2, fill: '#f08a7a', opacity: 0.18 }));
    /* Haar: Fülle am Scheitel, Glanz, Strähnen */
    const HR = o.hair === 'lang' ? 'M105.2 37C101.6 12 117 0.6 130 0.6C144 0.6 158.4 11 154.8 36C152 23 146 15.4 136 14.6C126 19 111 22 105.2 37Z' : 'M105.4 35.6C102 12 117 0.8 130 0.8C144 0.8 158 11 154.6 34.6C152 22.6 145.6 16.4 137.6 16.8C131 20.8 115 21.6 105.4 35.6Z';
    P(hair, HR); P(FACE.ig(G, [[0, '#fff', 0.14], [0.35, '#fff', 0.03], [0.6, '#060a24', 0], [1, '#060a24', 0.3]]), HR);
    P('#fff', 'M111 14.6C116.6 6.6 127 3.4 138 5.4C128.6 6.2 119.4 9.8 113.6 17.4Z', { opacity: 0.16 });
    G.append(sv('path', { d: o.hair === 'lang' ? 'M134.6 15.4C126 18.6 114.6 21.6 108 30M144 16.6C148 19 150.6 23 152.4 28' : 'M135.6 17.4C128 20.6 116 21.4 108.6 28.6M143.6 17.6C147.6 19.6 150.4 23.4 152.2 28', style: 'fill:none;stroke:#060a24;stroke-width:.9;stroke-linecap:round;opacity:.22' }));
    /* Brauen als Form */
    const hd = '#3a2416', BR = 'M114.2 31.6C117.4 29.2 122.2 28.7 126 30.4C126.4 30.9 126.1 31.6 125.5 31.5C122 30.5 118 30.8 114.9 32.5C114.2 32.7 113.8 32 114.2 31.6Z'; P(hd, BR); P(hd, BR, { transform: 'translate(260 0) scale(-1 1)' });
    let pups = null;
    if (o.iris) { pups = [120.4, 139.6].map(x => { const A = `M${x - 5.2} 37.3C${x - 3.2} 33.6 ${x + 3} 33.4 ${x + 5.2} 36.9C${x + 3} 40.2 ${x - 3} 40.5 ${x - 5.2} 37.3Z`;
        P('#f6f3ef', A); P(FACE.ig(G, [[0, '#060a24', 0.22], [0.45, '#060a24', 0]], 0, 1), A); G.append(sv('circle', { cx: x, cy: 37, r: 2.8, fill: '#4a7ab0' }), sv('circle', { cx: x, cy: 37, r: 2.8, style: 'fill:none;stroke:#27466e;stroke-width:.5' }));
        const p = sv('circle', { cx: x, cy: 37, r: 1.1, fill: '#0a0a12' }); G.append(p, sv('circle', { cx: x + 1.1, cy: 35.9, r: 0.6, fill: '#fff', opacity: 0.9 }));
        P('#3a2418', `M${x - 5.5} 37.4C${x - 3.3} 33.1 ${x + 3.1} 32.9 ${x + 5.5} 36.8C${x + 3} 34.4 ${x - 3.1} 34.5 ${x - 5.5} 37.4Z`); return p; }); }
    else [120.4, 139.6].forEach(x => G.append(sv('ellipse', { cx: x, cy: 37, rx: 2.3, ry: 3, fill: '#2e211a' }), sv('circle', { cx: x + 0.8, cy: 35.8, r: 0.75, fill: '#fff' })));
    /* Nase und Mund */
    P('rgba(120,60,30,.2)', 'M131.4 38C132.2 41.6 133.2 44.6 134.2 46.6C133.4 47.6 131.6 48.4 130 48.4C128.8 48.4 127.4 47.9 126.8 47.2C128.4 47.3 130.4 46.9 131.4 45.6C131.8 43 131.6 40.4 131.4 38Z');
    G.append(sv('path', { d: 'M124.2 55.8Q130 59.6 135.8 55.8', style: 'fill:none;stroke:#a2584a;stroke-width:1.4;stroke-linecap:round' }), sv('path', { d: 'M127 59.6Q130 60.9 133 59.6', style: 'fill:none;stroke:#783c1e;stroke-width:.9;stroke-linecap:round;opacity:.22' }));
    return { pups }; }
};
/* Brustbild von vorn im selben Körperbau (Kopf mit Gesicht, Hals, Schultern); unten Mitte bei 0,0, Höhe 124. o.hair 'lang', o.coat Kittelfarbe, o.hairC */

function artBust(c, o = {}) {
  const g = sv('g'), G = sv('g', { transform: 'translate(-130 -128)' }), P = (fill, d) => { const e = sv('path', { d, fill }); G.append(e); return e; }; g.append(G);
  FACE.back(G, o);
  const SH = 'M118.5 79C118 85 108 88 94 90.5C81 92.5 71 97 69 109C68.3 115 68.1 121 68.1 128L191.9 128C191.9 121 191.7 115 191 109C189 97 179 92.5 166 90.5C152 88 142 85 141.5 79Z';
  P(o.coat || c, SH); P(FACE.ig(G, [[0, '#fff', 0.08], [0.2, '#fff', 0], [0.5, '#060a24', 0], [0.8, '#060a24', 0.1], [1, '#060a24', 0.24]]), SH);
  if (o.coat) { P(c, 'M118.5 80L130 118L141.5 80Z'); P(FACE.ig(G, [[0.4, '#060a24', 0], [1, '#060a24', 0.2]]), 'M118.5 80L130 118L141.5 80Z'); G.append(sv('path', { d: 'M118.5 80L130 118L141.5 80', style: 'fill:none;stroke:rgba(8,14,40,.2);stroke-width:1.3;stroke-linejoin:round' })); }
  else G.append(sv('path', { d: 'M118.4 80.4Q130 91.6 141.6 80.4', style: 'fill:none;stroke:rgba(6,10,36,.22);stroke-width:2;stroke-linecap:round' }));
  FACE.front(G, o);
  return g;
}
/* Auto von oben (Fahrtrichtung +x, Länge 40) *//* ===== Antike Figuren auf dem Biologie-Baukasten =====
   antik(kleid, o) baut auf person() (Vorderansicht) auf und ergänzt die Kleidung der Antike.
   Innere Einheiten der Figur: Körperhöhe 100, Füße bei 0, Kinn bei -84,6, Scheitel bei -100.
   o.rock        Farbe des Tunika-Rocks (Standard: wie kleid)
   o.lang        lange Ärmel (Gewand für Ältere, Königinnen)
   o.borte       Farbe der Saumborte (Standard: Goldton)
   o.guertel     Farbe des Gürtels (Standard: Goldton)
   o.umhang      Farbe des Umhangs (hinter dem Körper, Spange an der linken Schulter)
   o.bart        Farbe des Barts (Vollbart mit Schnurrbart)
   o.helm        1: Bronzehelm mit Federbusch (o.busch Farbe)
   o.krone       Farbe der Krone; o.kranz: Farbe eines Blätterkranzes
   o.erw         1: Erwachsener, Kopf etwas kleiner (Kopfmaßstab 0,96 statt 1,08)
   Haltung und Haar wie bei person(): hair, hairC, skin, armL, armR, tilt, feet.
   Keine Figur trägt ein Kopftuch (Anleitung, Abschnitt 8). */
function antik(kleid, o = {}) {
  const sk = o.skin || '#e8b994', gold = '#d8b04a';
  const g = person(kleid, { top: o.lang ? 'lang' : 'tshirt', bottom: 'rock', pants: o.rock || kleid, hair: o.hair, hairC: o.hairC, skin: sk,
    shoe: o.schuh || '#8a5a2e', sole: '#4a2a14', armL: o.armL, armR: o.armR, tilt: o.tilt, feet: o.feet, bau: bauVon(o) });
  /* neu (o.bau): U rechnet die Pfade des Gewands auf das neue Gerüst um; Gürtel und Borte liegen bündig auf Hemd und Rock (keine Zacken im Scherenschnitt) */
  const G = g.firstChild, P = (fill, d, a = {}) => sv('path', Object.assign({ d, fill }, a)), U = g.um || (d => d), nb = !!g.bau;
  /* Sandalen: die weißen Socken des Baukastens werden zu Haut, darüber zwei Riemen */
  G.querySelectorAll('path').forEach(p => { if (p.getAttribute('fill') === '#eef1f8') p.setAttribute('fill', sk); });
  const riemen = sv('g', { class: 'riemen' });
  [-1, 1].forEach(s => riemen.append(sv('path', { d: U(`M${s * 4.9 - 2.1} -10.2L${s * 4.9 + 2.1} -8.6M${s * 4.9 - 2.1} -7.2L${s * 4.9 + 2.1} -6`, 1), stroke: o.schuh || '#8a5a2e', 'stroke-width': .9, 'stroke-linecap': 'round', fill: 'none' })));
  G.append(riemen);
  /* Umhang hinter dem Körper */
  if (o.umhang) {
    G.prepend(P(o.umhang, U(nb ? 'M-8.2 -78.9C-13 -70 -15.5 -48 -16.8 -24C-12 -21.6 -6 -21 0 -21C6 -21 12 -21.6 16.8 -24C15.5 -48 13 -70 8.2 -78.9C6 -81.8 -6 -81.8 -8.2 -78.9Z' : 'M-9 -82C-13 -70 -15.5 -48 -16.8 -24C-12 -21.6 -6 -21 0 -21C6 -21 12 -21.6 16.8 -24C15.5 -48 13 -70 9 -82Z')),
      P('rgba(6,10,36,.22)', U(nb ? 'M8.2 -77.6C13 -70 15.5 -48 16.8 -24C14.6 -23 12.4 -22.4 10.4 -22C11.4 -44 11 -66 7 -77Z' : 'M9 -82C13 -70 15.5 -48 16.8 -24C14.6 -23 12.4 -22.4 10.4 -22C11.4 -44 11 -66 7 -82Z')));
  }
  /* Gürtel und Saumborte */
  if (nb) { const b1 = g.masse.hemdX(-54.6).toFixed(2), b2 = g.masse.hemdX(-51.6).toFixed(2);   /* Gürtel in der Breite des Hemds an dieser Stelle */
    G.append(P(o.guertel || gold, U(`M-${b1} -54.6C-4 -53.4 4 -53.4 ${b1} -54.6L${b2} -51.6C4 -50.4 -4 -50.4 -${b2} -51.6Z`, 1), { 'data-teil': 'guertel' }),
      P('rgba(6,10,36,.18)', U(`M-${b2} -51.6C-4 -50.4 4 -50.4 ${b2} -51.6L${b2} -51C4 -49.8 -4 -49.8 -${b2} -51Z`, 1)));
    /* Borte in der Breite des Rocks auf ihrer Höhe (Rockkante bei -36,8: 11,57; bei -34,6: 11,9) */
    G.append(P(o.borte || gold, U('M-11.57 -36.8C-4 -35.6 4 -35.6 11.57 -36.8L11.9 -34.6C4 -33.4 -4 -33.4 -11.9 -34.6Z'), { opacity: .9, 'data-teil': 'borte' }));
    if (o.umhang) { const q = g.ort(-6.8, -77.4); G.append(sv('circle', { cx: q[0].toFixed(2), cy: q[1].toFixed(2), r: 1.5, fill: gold }), sv('circle', { cx: (q[0] - .3).toFixed(2), cy: (q[1] - .3).toFixed(2), r: .5, fill: '#fff6d0' })); }
  } else {
  G.append(P(o.guertel || gold, 'M-10.3 -54.6C-4 -53.4 4 -53.4 10.3 -54.6L10.4 -51.6C4 -50.4 -4 -50.4 -10.4 -51.6Z', { 'data-teil': 'guertel' }),
    P('rgba(6,10,36,.18)', 'M-10.4 -51.6C-4 -50.4 4 -50.4 10.4 -51.6L10.4 -51C4 -49.8 -4 -49.8 -10.4 -51Z'));
  G.append(P(o.borte || gold, 'M-12.4 -36.8C-4 -35.6 4 -35.6 12.4 -36.8L12.6 -34.6C4 -33.4 -4 -33.4 -12.6 -34.6Z', { opacity: .9, 'data-teil': 'borte' }));
  if (o.umhang) G.append(sv('circle', { cx: -7.4, cy: -80.2, r: 1.5, fill: gold }), sv('circle', { cx: -7.7, cy: -80.5, r: .5, fill: '#fff6d0' }));
  }
  /* Kopf: Bart, Helm, Krone, Kranz */
  const head = [...G.querySelectorAll('g')].find(e => (e.getAttribute('transform') || '').includes('translate(0 -84.6)'));
  if (head && o.erw) head.setAttribute('transform', head.getAttribute('transform').replace('scale(1.08)', 'scale(.96)'));
  if (head && o.bart) {
    const b = o.bart;
    head.append(P(b, 'M-5.75 -92.2C-6 -87.4 -3.8 -82 0 -81.2C3.8 -82 6 -87.4 5.75 -92.2C5.1 -89.9 3.9 -88.2 2.6 -87.4C1.3 -86.6 -1.3 -86.6 -2.6 -87.4C-3.9 -88.2 -5.1 -89.9 -5.75 -92.2Z'),
      P('rgba(255,255,255,.14)', 'M-5.2 -90.4C-5 -87 -3.2 -83.4 -.6 -82.4C-2.4 -84.4 -3.6 -87 -4 -89.2Z'),
      P(b, 'M-2.9 -88.3Q-1.4 -89.4 0 -88.8Q1.4 -89.4 2.9 -88.3Q1.6 -87.5 0 -88.1Q-1.6 -87.5 -2.9 -88.3Z'));
  }
  if (head && o.helm) {
    head.append(P(o.busch || '#b8302a', 'M-6.2 -99.4C-5 -110 5 -110 6.2 -99.4C3.6 -103 -3.6 -103 -6.2 -99.4Z'),
      P('#b88a34', 'M-6.5 -92.6C-6.9 -99.6 -3.6 -102.8 0 -102.8C3.6 -102.8 6.9 -99.6 6.5 -92.6L6.3 -88.6L4.9 -89.6L5 -93.4H-5L-4.9 -89.6L-6.3 -88.6Z'),
      P('rgba(255,240,190,.42)', 'M-5.2 -96.8C-4.8 -100.2 -2.6 -102 .4 -102.2C-2.2 -101.2 -3.8 -99.4 -4.3 -96.6Z'),
      P('rgba(6,10,36,.2)', 'M6.5 -92.6L6.3 -88.6L4.9 -89.6L5 -93.4C5.6 -96.6 5.4 -99.4 4 -101.6C6.2 -99.8 6.8 -96.4 6.5 -92.6Z'));
  }
  if (head && o.krone) head.append(P(o.krone, 'M-6 -97.6L-6.3 -103.4L-4 -100.6L-2 -104.6L0 -101L2 -104.6L4 -100.6L6.3 -103.4L6 -97.6C2 -98.6 -2 -98.6 -6 -97.6Z'),
    P('rgba(255,250,220,.5)', 'M-6 -98.6C-2 -99.6 2 -99.6 6 -98.6V-97.6C2 -98.6 -2 -98.6 -6 -97.6Z'), sv('circle', { cx: 0, cy: -99.2, r: .7, fill: '#c83a3a' }));
  if (head && o.kranz) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.06 + i * 0.11), x = -Math.cos(a) * 6.3, y = -96.2 - Math.sin(a) * 4.2;
    head.append(sv('ellipse', { cx: x.toFixed(2), cy: y.toFixed(2), rx: 1.4, ry: .6, transform: `rotate(${(a * 57.3 - 90 + (i % 2 ? 30 : -30)).toFixed(0)} ${x.toFixed(2)} ${y.toFixed(2)})`, fill: o.kranz })); }
  return g;
}

/* antikSide(kleid, o): Seitenansicht auf personSide(), Blick nach rechts. Tunika-Rock, Gürtel, Umhang, Bart, Helm, Krone, Kranz.
   pose(p) wie bei personSide; der Rock folgt Hüfte und Knien. Optionen wie antik(); o.wehen (0…1) lässt den Umhang nach hinten wehen. */
function antikSide(kleid, o = {}) {
  const sk = o.skin || '#e8b994', gold = '#d8b04a', ik2 = FK.ik2;
  const g = personSide(kleid, { pants: sk, beine: 'nackt', shoe: o.schuh || '#8a5a2e', hair: o.hair, hairC: o.hairC, skin: sk, bau: bauVon(o) });
  const P = (fill, d = '', a = {}) => sv('path', Object.assign({ d, fill }, a)), f = v => v.toFixed(2);
  const rock = P(o.rock || kleid), rockS = P('rgba(6,10,36,.16)'), borte = P(o.borte || gold, '', { opacity: .9 }), guertel = P(o.guertel || gold);
  g.gLegs.append(rock, rockS, borte, guertel);
  const umh = o.umhang ? P(o.umhang) : null, umhS = o.umhang ? P('rgba(6,10,36,.2)') : null; if (umh) g.gBack.prepend(umh, umhS);
  /* Sandalen statt Turnschuh: Fuß in Hautfarbe, Ledersohle, zwei Riemen */
  [g.gBack, g.gLegs].forEach((L, i) => [...L.children].forEach(e => { if (e.tagName === 'g' && (e.firstChild?.getAttribute('d') || '').startsWith('M-4.5 -1.5C-5.1 -3.6')) {
    const fs = i === 0 ? FK.dk(sk, .84) : sk, ri = o.schuh || '#8a5a2e'; e.replaceChildren(P(fs, 'M-4.2 -1.6C-4.6 -3.4 -4.4 -5.6 -3.6 -7.4C-2.6 -8 -1.6 -7.8 -1.2 -7C0 -5 3.4 -3.8 7 -3.4C9.2 -3.2 10.6 -2.6 10.8 -1.6Z'),
      P('#5a3418', 'M-4.6 -1.7H11.2V-.3H-4.6Z'), sv('path', { d: 'M-1.4 -6.8L.8 -3.4M3.6 -4.2L4.6 -2.8M-3.9 -5.4L-1.2 -6.4', stroke: ri, 'stroke-width': .8, 'stroke-linecap': 'round', fill: 'none' })); } }));
  let head = g.gHead.firstChild; if (g.bau) { const h = sv('g', { transform: `scale(${(g.masse.kopf / 1.05).toFixed(3)})` }); head.append(h); head = h; }   /* neu: Haar, Bart, Helm im neuen Kopfmaßstab */
  /* Zopf: Hinterkopf bis in den Nacken mit Haar bedecken (der Baukasten lässt ihn dort frei) */
  if (o.hair === 'zopf') { const hc = o.hairC || '#4a2e1c'; head.append(P(hc, 'M-1.6 -7.4C-5.6 -7.6 -8.8 -4.4 -8.6 .2C-8.4 3.6 -6.8 6 -4.6 7C-3.8 5.2 -3.4 3.2 -3 1.4C-2.6 -.4 -2.2 -2.4 -2.4 -4.2C-2.2 -5.4 -1.9 -6.6 -1.6 -7.4Z'),
    sv('path', { d: 'M-3.4 -5.6C-6 -4.6 -7.4 -2 -7.4 1.4M-2.8 -2.6C-4.6 -1 -5.2 1.6 -5 4.6', stroke: 'rgba(6,10,36,.22)', 'stroke-width': .35, fill: 'none', 'stroke-linecap': 'round' })); }
  if (o.bart) head.append(P(o.bart, 'M.5 -1C.1 4.4 2.4 8.4 5 8.8C6.5 8.8 7.3 7.8 7.2 6.4C6.8 5.6 6.1 5 5.4 4.8C4.6 4.6 3.6 4 2.8 3.2C1.9 2 1.4 .6 1.3 -1Z'),
    P('rgba(255,255,255,.14)', 'M1.4 3.6C1.6 6 3 8 5 8.6C3.4 7.6 2.2 5.8 1.8 3.6Z'), P(o.bart, 'M5.1 3Q6.3 2.3 7.6 2.8Q7 3.3 5.4 3.4Z'), P(o.bart, 'M5.2 3C4.6 3.6 4.7 4.4 5.4 5L5.9 4.7C5.4 4.2 5.4 3.7 5.7 3.3Z'));
  if (o.helm) head.append(P(o.busch || '#b8302a', 'M5.4 -7.4C3 -13.6 -6.6 -13.4 -10.4 -4.6C-7.6 -8.4 -1 -10.8 5.4 -7.4Z'),
    P('#b88a34', 'M6.8 -1.6C7 -6.6 3.6 -9.8 -1 -9.8C-6 -9.8 -9.2 -6 -9 -1.2L-8.6 5.4L-5.8 4.6L-5.6 .6L1.4 .4L3.6 4.8L5.4 4.4L4.6 -.2L6.8 -.4Z'),
    P('rgba(255,240,190,.4)', 'M4.6 -4C3.6 -7.4 .6 -8.8 -2.4 -8.6C.4 -7.8 2.6 -6.4 3.6 -3.8Z'));
  if (o.krone) head.append(P(o.krone, 'M-5.6 -6.4L-6.4 -12L-3.6 -9L-1.6 -12.8L.6 -9.2L2.8 -12.4L4.6 -8.6L5.6 -11.2L5.6 -6C1.6 -7.6 -2.4 -7.8 -5.6 -6.4Z'));
  if (o.kranz) for (let i = 0; i < 8; i++) { const x = -7.4 + i * 1.9, y = -7.6 - Math.sin(i / 7 * Math.PI) * 2;
    head.append(sv('ellipse', { cx: f(x), cy: f(y), rx: 1.4, ry: .6, transform: `rotate(${i % 2 ? 30 : -30} ${f(x)} ${f(y)})`, fill: o.kranz })); }
  /* Theatermaske im Profil (o.maske = Farbe): Gesichtsplatte mit Augen- und Mundöffnung, Perücke über Scheitel und Hinterkopf */
  if (o.maske) { const mc = typeof o.maske === 'string' ? o.maske : '#efe4cc', wc = o.hairC || '#3a2414';
    head.append(P(wc, 'M-1 -10.6C-6.6 -11.4 -10.6 -7.4 -10.4 -1.6C-10.2 3.4 -9 7.6 -6.6 10.6C-5.4 8.4 -4.6 5.4 -3.8 2.4C-2.6 -1.6 -1.6 -5.4 1.2 -8.8C1.6 -9.6 .6 -10.4 -1 -10.6Z'),
      P(mc, 'M.6 -10.2C3.6 -10.8 6 -9.2 6.6 -6C7 -4 6.8 -2.6 7.2 -1.4C7.8 .2 9.4 .6 9.6 1.6C9.6 2.4 8.4 2.6 7.6 2.8C8 4 8 5.4 7.6 6.6C7.4 8.4 6.6 9.8 4.8 10.4C3 10.8 1.4 10 .8 8.6C.2 4 .1 -3 .6 -10.2Z'),
      P('rgba(6,10,36,.14)', 'M.8 8.6C.2 4 .1 -3 .6 -10.2C1.6 -10.4 2.4 -10.3 3 -10C1.6 -4 1.6 3 2.6 10.2C1.8 10 1.1 9.4 .8 8.6Z'),
      sv('path', { d: 'M2.8 -4.4Q4.8 -5.6 6.4 -4.2', stroke: '#3a2a1e', 'stroke-width': .7, fill: 'none', 'stroke-linecap': 'round' }),
      sv('ellipse', { cx: 4.9, cy: -2.6, rx: 1.15, ry: .8, fill: '#1a1210' }), sv('ellipse', { cx: 6.6, cy: 4.6, rx: 1.1, ry: 1.5, fill: '#2a1410' }),
      P(wc, 'M-1 -10.6C1.6 -12 5 -11.6 6.6 -9.4C5 -10 2.6 -10.2 .6 -9.6Z')); }
  const pose0 = g.pose;
  g.pose = (p = {}) => {
    const J = pose0(p), H = J.H, KF = J.KF, KB = J.rand ? J.KB : ik2(H, [p.ankleB ?? 1.3, -5.5], 23, 22.6, -1);
    const d = Math.hypot(J.L[0] - H[0], J.L[1] - H[1]), up = [(J.L[0] - H[0]) / d, (J.L[1] - H[1]) / d], fw = [-up[1], up[0]].map(v => -v);
    const at = (Q, s, b) => [Q[0] + fw[0] * s + up[0] * b, Q[1] + fw[1] * s + up[1] * b];
    const tF = at(H, 6.1, 3.6), tB = at(H, -6.9, 3.6), mF = (k, s) => { const Q = [H[0] + (KF[0] - H[0]) * k, H[1] + (KF[1] - H[1]) * k]; return at(Q, s, 0); }, mB = (k, s) => { const Q = [H[0] + (KB[0] - H[0]) * k, H[1] + (KB[1] - H[1]) * k]; return at(Q, s, 0); };
    const hF = mF(.8, 7.6), hB = mB(.8, -8.8), cF = at(H, 8, -8), cB = at(H, -9.4, -8), pp = q => f(q[0]) + ' ' + f(q[1]);
    rock.setAttribute('d', `M${pp(tB)}L${pp(tF)}Q${pp(cF)} ${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    rockS.setAttribute('d', `M${pp(tB)}L${pp(at(H, -2, 3.6))}Q${pp(at(H, -3.4, -6))} ${pp(mB(.8, -2.4))}L${pp(hB)}Q${pp(cB)} ${pp(tB)}Z`);
    const bF = mF(.72, 7.4), bB = mB(.72, -8.6); borte.setAttribute('d', `M${pp(bB)}L${pp(bF)}L${pp(hF)}Q${pp([(hF[0] + hB[0]) / 2, (hF[1] + hB[1]) / 2 + 1.2])} ${pp(hB)}Z`);
    const g1 = at(H, 5.9, 4.6), g2 = at(H, -6.7, 4.6), g3 = at(H, -6.7, 7.4), g4 = at(H, 5.9, 7.4); guertel.setAttribute('d', `M${pp(g1)}L${pp(g2)}L${pp(g3)}L${pp(g4)}Z`);
    /* Religion, Korrektur Sitzen: Liegt der Oberschenkel nach vorn (Sitzen, Hocken), fällt das Gewand über Gesäß und Oberschenkel bis über das Knie.
       Sonst bliebe die Haut von Gesäß und Schenkeln unbedeckt. */
    /* hier zeigt fw nach hinten (Blick der Figur nach +x); vw = wirklich vorn. Hinten an der Taille: tF, vorn: tB */
    const vw = [-fw[0], -fw[1]];
    const sitz = K => { const L = Math.hypot(K[0] - H[0], K[1] - H[1]), u = [(K[0] - H[0]) / L, (K[1] - H[1]) / L]; let n = [-u[1], u[0]]; if (n[1] < 0) n = [-n[0], -n[1]];
      const q = (P0, a, b) => [P0[0] + u[0] * a + n[0] * b, P0[1] + u[1] * a + n[1] * b], bt = [H[0] - vw[0] * 9.6, H[1] - vw[1] * 9.6 + 8];
      return { u, d: `M${pp(tF)}Q${pp([bt[0] - 1.5, bt[1] - 7])} ${pp(bt)}Q${pp(q(H, -1, 12))} ${pp(q(H, 6, 9.6))}L${pp(q(K, -2, 6.4))}Q${pp(q(K, 3, 7.4))} ${pp([K[0] + u[0] * 5.4 + 1.5, K[1] + 9])}L${pp([K[0] + u[0] * 5.4 + 4, K[1] + 7])}Q${pp(q(K, 6.4, -4))} ${pp(q(K, 1, -5.6))}L${pp(q(H, 3, -9.6))}L${pp([tB[0] + up[0] * 1.5, tB[1] + up[1] * 1.5])}Z`,
        hem: `M${pp(q(K, -2, 6.4))}Q${pp(q(K, 3, 7.4))} ${pp([K[0] + u[0] * 5.4 + 1.5, K[1] + 9])}L${pp([K[0] + u[0] * 5.4 + 4, K[1] + 7])}L${pp([K[0] + u[0] * 5.4 + 4, K[1] + 5.4])}L${pp([K[0] + u[0] * 5.4 + 1.6, K[1] + 7.3])}Q${pp(q(K, 3, 5.8))} ${pp(q(K, -2, 4.8))}Z` }; };
    const SF = sitz(KF), SB = sitz(KB), vor = Q => Q.u[0] * vw[0] + Q.u[1] * vw[1] > .3 && -(Q.u[0] * up[0] + Q.u[1] * up[1]) < .6;
    if (!J.rand && (vor(SF) || vor(SB))) { rock.setAttribute('d', SB.d + SF.d); borte.setAttribute('d', SB.hem + SF.hem);
      rockS.setAttribute('d', `M${pp(tF)}Q${pp([H[0] - vw[0] * 9, H[1] - vw[1] * 9 + 6])} ${pp([H[0] + SF.u[0] * 4, H[1] + 8])}L${pp([H[0] + SF.u[0] * 4, H[1] + 4])}Z`); }
    /* ===== neu (o.bau): Gewand setzt bündig am Umriss des Rumpfs an (J.rand), der Gürtel ist ein Stück dieses Umrisses, der Rock läuft an der Taille ohne Absatz aus dem Rumpf.
       Im Sitzen liegt der Stoff eng um Hüftscheibe und Oberschenkel und fällt nur vor dem Knie herab (kein Sack hinter dem Gesäß). */
    if (J.rand) { const { F, B, Ts, rh } = J.rand, u0 = 4.4, u1 = 6.9, lp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      const an = (E, u) => { let i = 1; while (i < Ts.length - 1 && Ts[i] < u) i++; return lp(E[i - 1], E[i], (u - Ts[i - 1]) / (Ts[i] - Ts[i - 1] || 1)); };
      const zug = (E, a, b) => { const o2 = [an(E, a)]; Ts.forEach((v, i) => { if (v > a + .05 && v < b - .05) o2.push(E[i]); }); o2.push(an(E, b)); return o2; }, L = P2 => P2.map(pp).join('L');
      const dt = (a, b) => a[0] * b[0] + a[1] * b[1], rel = Q => [Q[0] - H[0], Q[1] - H[1]], bz = (a, b, c2, d, t) => { const s = 1 - t; return [0, 1].map(i => s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c2[i] + t * t * t * d[i]); };
      guertel.setAttribute('d', `M${L(zug(F, u0, u1))}L${L(zug(B, u0, u1).reverse())}Z`);
      const wB = an(B, u0), wF = an(F, u0), tb = FK.unit(an(B, u0 + 1.2), an(B, u0 - 1.2)), tf = FK.unit(an(F, u0 + 1.2), an(F, u0 - 1.2));
      if (H[1] > -44 || up[0] > .45 ? vor(SF) || vor(SB) : vor(SF) && vor(SB)) {   /* ein einzelnes angehobenes Knie beim Laufen ist kein Sitzen */
        /* w: 1 = Oberschenkel waagrecht (Stoff fällt vor dem Knie herab), 0 = Oberschenkel zeigt nach unten (Saum bei 0,8 des Oberschenkels wie im Stehen).
           Zwischen den Oberschenkeln spannt sich der Stoff von Saum zu Saum: ein Rock, keine zwei Hosenbeine; sind beide waagrecht, fällt er gemeinsam vor dem vorderen Knie herab. */
        const weich = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
        const bein = K => { const Lk = Math.hypot(K[0] - H[0], K[1] - H[1]), u = FK.unit(H, K), n = [-u[1], u[0]], w = weich((u[0] - .2) / .55), q = (P0, a, b) => [P0[0] + u[0] * a + n[0] * b, P0[1] + u[1] * a + n[1] * b], z = (a, b, Q) => lp(q(H, Lk * a, b), Q, w);
          return { K, Lk, u, n, w, q, z, k1: z(.8, 5.7, [K[0] + u[0] * 4.6 + .8, K[1] + 8.4]), k2: z(.8, -5.9, [K[0] + u[0] * 4.6 + 3.4, K[1] + 6.6]) }; };
        const bF = bein(KF), bB = bein(KB), [vo, hi] = bF.k2[0] >= bB.k2[0] ? [bF, bB] : [bB, bF], netz = weich((Math.abs(Math.atan2(vo.u[0] * hi.u[1] - vo.u[1] * hi.u[0], dt(vo.u, hi.u))) - .1) / .25);
        const mit = weich((hi.w - .6) / .4); hi.k1 = lp(hi.k1, vo.k1, mit); hi.k2 = lp(hi.k2, vo.k2, mit); hi.kh = lp(hi.k1, hi.k2, weich((vo.k1[0] - hi.k2[0] + 4) / 6)); vo.kh = vo.k2;   /* kh: bis hier ist der Saum zu sehen */
        const sitzN = ({ K, Lk, u, n, w, q, z, k1, k2, kh }, e) => { const r = rh + .55, a0 = Math.atan2(fw[1], fw[0]), a1 = Math.atan2(n[1], n[0]); let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          const hin = zug(B, 0, u0).reverse().map((Q, i, A) => { const k = i / (A.length - 1); return [Q[0] + fw[0] * .55 * k * k, Q[1] + fw[1] * .55 * k * k]; }), bog = []; for (let i = 1; i <= 8; i++) { const a = a0 + da * i / 8; bog.push([H[0] + r * Math.cos(a), H[1] + r * Math.sin(a)]); }
          const e0 = z(.66, 5.5, q(K, -3, 4.45)), c1 = z(.74, 5.6, q(K, 2.4, 6.2)), c2 = z(.7, -5.7, q(K, 6.2, -3.2)), i1 = lp([k1[0] - u[0] * 1.8, k1[1] - u[1] * 1.8], [k1[0] + .2, k1[1] - 1.8], w);
          const unten = [q(H, 2.5, rh + .75), q(H, 5.5, rh + .8), z(.45, 5.4, q(H, Lk * .5, 4.9)), e0], oben = [z(.6, -5.5, q(K, 1.2, -4.3)), z(.45, -5.5, q(H, Lk * .5, -5.0)), q(H, 7.5, -5.75)];
          return { i1, c1, e0, c2, o0: oben[0], d: `M${L(hin)}L${L(bog)}L${L(unten)}Q${pp(c1)} ${pp(k1)}L${pp(k2)}Q${pp(c2)} ${pp(lp(c2, oben[0], .8))}Q${pp(oben[0])} ${pp(lp(oben[0], oben[1], .5))}Q${pp(oben[1])} ${pp(lp(oben[1], oben[2], .5))}Q${pp(oben[2])} ${pp(q(H, 5.3, -6))}Q${pp(q(H, 3.2, -6.3))} ${pp(wF)}Z`,
            hem: `M${pp(lp(e0, k1, e))}Q${pp(lp(c1, k1, e))} ${pp(k1)}L${pp(kh)}L${pp(lp(kh, c2, .17))}L${pp(i1)}Q${pp(lp(z(.74, 4.6, q(K, 2.4, 4.6)), i1, e))} ${pp(lp(z(.66, 5.5, q(K, -3, 2.9)), k1, e))}Z` }; };
        const A = sitzN(vo, 1 - (1 - netz) * weich(mit * 2 - 1)), C = sitzN(hi, 1), m = lp(lp(vo.k1, hi.kh, .5), H, .04 + .1 * vo.w), hk = lp(hi.kh, H, .08);
        rock.setAttribute('d', C.d + A.d + (netz > 0 ? [lp(C.o0, hi.kh, mit), lp(C.c2, hi.kh, mit), ...[0, 1, 2, 3, 4, 5].map(i => lp(lp(hi.kh, m, i / 5), lp(m, vo.k1, i / 5), i / 5)), A.c1, A.e0].map((Q, i, P2) => i && ((a, b) => `M${pp(H)}L${pp(a)}L${pp(b)}Z`)(...((P2[i - 1][0] - H[0]) * (Q[1] - H[1]) < (P2[i - 1][1] - H[1]) * (Q[0] - H[0]) ? [P2[i - 1], Q] : [Q, P2[i - 1]])) || '').join('') : ''));
        borte.setAttribute('d', A.hem + (mit > .97 ? '' : C.hem) + (netz > 0 && mit < .97 ? `M${pp(vo.k1)}Q${pp(m)} ${pp(hi.kh)}L${pp(hk)}Q${pp([m[0], m[1] - 1.9])} ${pp(A.i1)}Z` : '')); rockS.setAttribute('d', '');
      } else {
        const hin = dt(rel(KF), fw) > dt(rel(KB), fw) ? KF : KB, vorn = hin === KF ? KB : KF, hH = lp(H, hin, .8), hV = lp(H, vorn, .8);
        const hz = fw[0] < -.6 ? Math.max(6.7, Math.min(14, (6.6 + Math.max(0, up[0]) * 5 + hH[0] - H[0]) / -fw[0])) : 6.7;   /* im Laufschritt bleibt die hintere Rockkante hinter dem Gesäß */
        const sH = [hH[0] + fw[0] * hz, hH[1] + fw[1] * hz], sV = [hV[0] - fw[0] * 7.5, hV[1] - fw[1] * 7.5], mid = [(sH[0] + sV[0]) / 2, (sH[1] + sV[1]) / 2 + 1.2];
        /* beim Bücken und Beugen der Knie wölbt sich der Stoff über das Gesäß: über = größter Überstand von Hüftscheibe und Oberschenkeln über die gerade Rückkante */
        const rk = FK.unit(wB, sH), nr = rk[0] * fw[1] - rk[1] * fw[0] > 0 ? [-rk[1], rk[0]] : [rk[1], -rk[0]], ueber = Math.max(0, dt(rel(H), nr) - dt(rel(wB), nr) + rh + .5, ...[KF, KB].flatMap(K => { const u = FK.unit(H, K), v = [-u[1], u[0]]; return [[2.3, 5.9], [5.5, 5.4], [11, 4.4]].map(([a, b]) => dt([u[0] * a + v[0] * b, u[1] * a + v[1] * b], nr) - dt(rel(wB), nr)); }));
        const cH1 = [wB[0] + tb[0] * (5.5 + ueber * .5) + nr[0] * ueber * .7, wB[1] + tb[1] * (5.5 + ueber * .5) + nr[1] * ueber * .7], cH2 = [sH[0] + up[0] * 6.5 + nr[0] * ueber * 1.1, sH[1] + up[1] * 6.5 + nr[1] * ueber * 1.1], cV1 = [wF[0] + tf[0] * 5.5, wF[1] + tf[1] * 5.5], cV2 = [sV[0] + up[0] * 6.5, sV[1] + up[1] * 6.5];
        rock.setAttribute('d', `M${pp(wB)}C${pp(cH1)} ${pp(cH2)} ${pp(sH)}Q${pp(mid)} ${pp(sV)}C${pp(cV2)} ${pp(cV1)} ${pp(wF)}Z`);
        const bH = bz(wB, cH1, cH2, sH, .87), bV = bz(wF, cV1, cV2, sV, .87); borte.setAttribute('d', `M${pp(bH)}L${pp(sH)}Q${pp(mid)} ${pp(sV)}L${pp(bV)}Q${pp([mid[0], mid[1] - 2.3])} ${pp(bH)}Z`);
        rockS.setAttribute('d', `M${pp(wF)}L${pp(at(H, -1.5, u0))}Q${pp(at(H, -3, -6))} ${pp(lp(sV, sH, .42))}L${pp(sV)}C${pp(cV2)} ${pp(cV1)} ${pp(wF)}Z`); } }
    if (umh) { const w = o.wehen || 0, S = J.S, A = [S[0] - 3, S[1] - 1], tief = J.rand ? Math.max(0, Math.min(1, (H[1] + 46) / 8)) : 0, B2 = [H[0] - 9 + tief * 2 - w * 14, -24 + tief * (H[1] + 30) - w * 10], C2 = [H[0] - 2 - w * 8, -22 + tief * (H[1] + 28.5) - w * 6];
      umh.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp(C2)}Q${pp([S[0] - 2, S[1] + 22])} ${pp([S[0] + 2, S[1] + 1])}Z`);
      umhS.setAttribute('d', `M${pp(A)}Q${pp([S[0] - 10 - w * 6, S[1] + 14])} ${pp(B2)}L${pp([B2[0] + 3, B2[1] + .6])}Q${pp([S[0] - 6, S[1] + 14])} ${pp([S[0] - 1, S[1]])}Z`); }
    return J;
  };
  g.pose({}); return g;
}

/* ===================== Grafiken: ausführliche, selbst gezeichnete Bilder für die Folien =====================
   Alle Bilder sind eigene SVG-Zeichnungen. art() legt ein Bild mit Verläufen und Ebenen an.
   Farben: dunkler Grund wie die Bühne, warme Akzente, Gelb #ffc52e sparsam. */
let ART_N = 0;
function art(ctx, w, h, label, inner, vb) {
  const id = 'g' + (++ART_N);
  const s = sv('svg', { viewBox: vb || `0 0 ${w} ${h}`, class: 'board fd art', role: 'img', 'aria-label': label });
  s.innerHTML = inner.replace(/§/g, id);
  (ctx.sceneEl || ctx).append(s); return s;
}
/* gemeinsame Verläufe; § wird durch eine eindeutige Kennung ersetzt */
const G_NACHT = `<linearGradient id="§n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b5e"/><stop offset="1" stop-color="#0d1630"/></linearGradient>`;
const G_ABEND = `<linearGradient id="§a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3570"/><stop offset=".62" stop-color="#7a4a6e"/><stop offset="1" stop-color="#e08a5a"/></linearGradient>`;
const G_GLUT = `<radialGradient id="§g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a0"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient>`;
function sterne(n, w, h, seed) { let s = '', x = seed || 7; for (let i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; const a = x / 233280; x = (x * 9301 + 49297) % 233280; const b = x / 233280; s += `<circle cx="${(a * w).toFixed(0)}" cy="${(b * h).toFixed(0)}" r="${i % 5 ? 0.9 : 1.6}" fill="#eef2fb" opacity="${i % 3 ? .5 : .9}"/>`; } return s; }

/* Rabe nach rechts, Ursprung = Fußpunkt; mit Käse im Schnabel (k), mit offenem Schnabel (offen) */
function rabeSVG(x, y, o = {}) {
  const k = o.kaese ? `<path d="M46 -52l26 6l-4 12l-22 -6z" fill="#fff1b8" stroke="#d8a03e" stroke-width="1.5" stroke-linejoin="round"/><circle cx="56" cy="-45" r="2.6" fill="#e6c46a"/><circle cx="64" cy="-40" r="1.8" fill="#e6c46a"/>` : '';
  const sn = o.offen ? `<path d="M36 -52l16 -5l-13 4z M36 -50l15 6l-14 -2z" fill="#ffc52e"/>` : `<path d="M36 -53l16 3l-16 4z" fill="#ffc52e"/>`;
  return `<g transform="translate(${x} ${y}) scale(${o.s || 1})">
    <path d="M-34 -22l-22 10l20 -2z" fill="#1b2033"/><path d="M-30 -26l-26 4l22 4z" fill="#262c44"/>
    <ellipse cx="0" cy="-28" rx="34" ry="19" fill="#1f2438"/><path d="M-24 -30q16 -14 40 -6q-14 2 -40 6z" fill="#3a4466" opacity=".8"/>
    <path d="M-18 -26q20 14 44 0" fill="none" stroke="#323a5a" stroke-width="2"/>
    <circle cx="26" cy="-48" r="14" fill="#1f2438"/><circle cx="30" cy="-52" r="3" fill="#eef2fb"/><circle cx="31" cy="-52" r="1.5" fill="#0c0640"/>
    ${sn}${k}
    <path d="M-4 -10v10M6 -10v10M-8 0h8M2 0h8" stroke="#ffc52e" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}
/* Fuchs sitzend, schaut nach links oben; Ursprung = Fußpunkt */
function fuchsSVG(x, y, s = 1, flip) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M18 -4C46 -2 64 -16 58 -36C54 -48 40 -44 44 -32C48 -20 36 -14 16 -16Z" fill="#e8743b"/><path d="M58 -36C55 -46 45 -46 44 -38C50 -40 55 -38 58 -36Z" fill="#f4efe6"/>
    <path d="M-18 0C-24 -30 -14 -56 4 -58C22 -56 28 -30 22 0Z" fill="#e8743b"/>
    <path d="M-10 -2C-12 -26 -4 -44 4 -48C10 -32 8 -12 6 -2Z" fill="#f4efe6"/>
    <path d="M-10 0v-14M6 0v-14" stroke="#c45a26" stroke-width="5" stroke-linecap="round"/><ellipse cx="-10" cy="-1" rx="4" ry="2.5" fill="#3a2418"/><ellipse cx="6" cy="-1" rx="4" ry="2.5" fill="#3a2418"/>
    <path d="M2 -82L6 -100L16 -78Z" fill="#e8743b"/><path d="M5 -84L7 -95L12 -80Z" fill="#3a2418"/><path d="M14 -78L24 -94L26 -72Z" fill="#c45a26"/>
    <ellipse cx="6" cy="-68" rx="17" ry="15" fill="#e8743b"/>
    <path d="M-6 -74L-36 -84L-10 -58Z" fill="#e8743b"/><path d="M-10 -58L-34 -80L-4 -64Z" fill="#f4efe6"/>
    <circle cx="-36" cy="-84" r="3.6" fill="#1b2033"/><circle cx="-4" cy="-74" r="2.6" fill="#1b2033"/><circle cx="-3.3" cy="-74.8" r=".9" fill="#eef2fb"/>
  </g>`;
}
function astSVG(x1, y1, x2, y2) {
  return `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${y1 - 14} ${x2} ${y2}" stroke="#5b3d2a" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M${x1 + 60} ${y1 - 8}q10 -24 30 -30M${x1 + 110} ${y1 - 8}q16 12 34 8" stroke="#5b3d2a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g fill="#3f7a4a"><ellipse cx="${x1 + 92}" cy="${y1 - 40}" rx="10" ry="5" transform="rotate(-30 ${x1 + 92} ${y1 - 40})"/><ellipse cx="${x1 + 146}" cy="${y1 - 2}" rx="9" ry="4.5" transform="rotate(20 ${x1 + 146} ${y1 - 2})"/><ellipse cx="${x1 + 30}" cy="${y1 - 16}" rx="9" ry="4.5" transform="rotate(-10 ${x1 + 30} ${y1 - 16})"/></g>`;
}

/* Igel nach rechts, Ursprung = Fußpunkt Mitte */
function igelSVG(x, y, s = 1, schlaf) {
  let st = '';
  for (let L = 0; L < 3; L++) for (let i = 0; i <= 22; i++) {
    const a = Math.PI * (1.02 + i * 0.6 / 22 + L * 0.012), cx = -8, cy = -6, rx = 54 - L * 9, ry = 44 - L * 9;
    const px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a), len = 15 - L * 2, dx = Math.cos(a) * len, dy = Math.sin(a) * len - 3;
    st += `<path d="M${px.toFixed(1)} ${py.toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}" stroke="${L === 2 ? '#8a6a50' : L ? '#5b4636' : '#3b2b22'}" stroke-width="${4 - L * .8}" stroke-linecap="round"/>`;
  }
  const auge = schlaf ? `<path d="M50 -22q4 3 8 0" stroke="#1b2033" stroke-width="2" fill="none" stroke-linecap="round"/>` : `<circle cx="54" cy="-22" r="3" fill="#1b2033"/><circle cx="55" cy="-23" r="1" fill="#eef2fb"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-62 0Q-66 -46 -12 -54Q34 -58 50 -30Q66 -14 86 -6Q88 0 80 2H-58Z" fill="#4a3a2e"/>${st}
    <path d="M30 -34Q50 -30 60 -18Q72 -10 86 -6Q88 0 80 2H34Q22 -14 30 -34Z" fill="#c9a77e"/>
    <circle cx="86" cy="-4" r="4.5" fill="#1b2033"/>${auge}<path d="M38 -32q6 -6 10 0" fill="#b08a62"/>
    <ellipse cx="-30" cy="1" rx="8" ry="3.5" fill="#3b2b22"/><ellipse cx="22" cy="1" rx="8" ry="3.5" fill="#3b2b22"/>
  </g>`;
}

const ART = {
  /* Radio mit Wetterzeichen */
  radio: ctx => art(ctx, 420, 150, 'Ein Radio, aus dem der Wetterbericht kommt: Sonne, Wolke, Regen, 12 Grad', `<defs>${G_NACHT}<linearGradient id="§h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9764a"/><stop offset="1" stop-color="#7a4a2c"/></linearGradient></defs>
    <rect x="0" y="128" width="420" height="22" fill="#2a2140"/>
    <path d="M120 40L96 8" stroke="#9aa7c7" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="8" r="4" fill="#ffc52e"/>
    <rect x="40" y="40" width="170" height="90" rx="16" fill="url(#§h)"/><rect x="48" y="48" width="154" height="74" rx="10" fill="#3a2418" opacity=".35"/>
    <circle cx="92" cy="86" r="30" fill="#2a1a12"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="92" cy="86" r="${6 + i * 5}" fill="none" stroke="#5b3d2a" stroke-width="2"/>`).join('')}
    <rect x="136" y="58" width="56" height="20" rx="4" fill="#f4e3b2"/><path d="M142 72h44M150 62v14M164 62v14M178 62v14" stroke="#7a4a2c" stroke-width="1.5"/><path d="M168 58v20" stroke="#e0533c" stroke-width="2.5"/>
    <circle cx="150" cy="104" r="9" fill="#d8b06a"/><circle cx="178" cy="104" r="9" fill="#d8b06a"/>
    <path d="M216 70q22 -4 34 -18M216 86q30 0 46 -6M216 102q24 6 38 20" stroke="#6ea0ff" stroke-width="2.5" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/>
    <g transform="translate(286 46)"><circle r="16" fill="#ffc52e"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(22 * Math.cos(a)).toFixed(1)} ${(22 * Math.sin(a)).toFixed(1)}L${(28 * Math.cos(a)).toFixed(1)} ${(28 * Math.sin(a)).toFixed(1)}" stroke="#ffc52e" stroke-width="3" stroke-linecap="round"/>`; }).join('')}</g>
    <g transform="translate(340 82)"><path d="M-26 10a14 14 0 0 1 4 -27a18 18 0 0 1 34 -4a12 12 0 0 1 14 15a10 10 0 0 1 -4 16z" fill="#c9d3f2"/><path d="M-14 18l-4 10M0 18l-4 10M14 18l-4 10" stroke="#6ea0ff" stroke-width="3" stroke-linecap="round"/></g>
    <g transform="translate(284 104)"><rect x="-5" y="-20" width="10" height="30" rx="5" fill="#eef2fb"/><circle cy="14" r="9" fill="#e0533c"/><rect x="-2" y="-8" width="4" height="20" fill="#e0533c"/><text x="20" y="10" class="t" style="font:700 20px var(--f-display);fill:#eef2fb">12°</text></g>`),

  /* Zwei Welten: Märchenbuch und Lexikon */
  zweiwelten: ctx => art(ctx, 420, 150, 'Links ein Märchenbuch, aus dem ein Schloss mit Sternen steigt, rechts ein Lexikon mit einer Eule', `<defs>${G_NACHT}</defs>
    <rect x="6" y="6" width="200" height="138" rx="12" fill="url(#§n)"/>${sterne(22, 200, 70, 3)}
    <path d="M60 78v-30h10v-10h8v10h12v-22l10 -14l10 14v22h12v-10h8v10h10v30z" fill="#a58bff" opacity=".9"/><path d="M100 2v-0" /><path d="M110 -8" />
    <rect x="96" y="52" width="8" height="12" rx="4" fill="#ffc52e"/><rect x="74" y="58" width="6" height="8" rx="3" fill="#ffc52e"/><rect x="122" y="58" width="6" height="8" rx="3" fill="#ffc52e"/>
    <path d="M30 128q40 -16 76 0q36 -16 76 0v-36q-40 -14 -76 0q-36 -14 -76 0z" fill="#eef2fb"/><path d="M106 92v36" stroke="#9aa7c7" stroke-width="2"/><path d="M40 104q30 -8 56 0M40 114q30 -8 56 0M116 104q30 -8 56 0M116 114q30 -8 56 0" stroke="#9aa7c7" stroke-width="2" fill="none"/>
    <text x="106" y="146" class="t" style="font:600 13px var(--f-display);fill:#ffc52e;letter-spacing:.08em">ERFUNDEN</text>
    <rect x="214" y="6" width="200" height="138" rx="12" fill="#0c0640"/>
    <rect x="232" y="18" width="164" height="108" rx="4" fill="#f4efe6"/><text x="246" y="38" class="t" style="font:700 14px var(--f-display);fill:#1b2033;text-anchor:start">EULE, die</text>
    <path d="M246 52h70M246 62h66M246 72h70M246 82h58M246 92h70M246 102h64" stroke="#9aa7c7" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(356 78)"><ellipse rx="22" ry="28" fill="#8a6a4a"/><ellipse cy="8" rx="14" ry="16" fill="#c9a77e"/><circle cx="-9" cy="-10" r="9" fill="#f4efe6"/><circle cx="9" cy="-10" r="9" fill="#f4efe6"/><circle cx="-9" cy="-10" r="4" fill="#1b2033"/><circle cx="9" cy="-10" r="4" fill="#1b2033"/><path d="M-3 -2l3 6l3 -6z" fill="#ffc52e"/><path d="M-20 -26l6 10l4 -10zM20 -26l-6 10l-4 -10z" fill="#8a6a4a"/></g>
    <text x="314" y="146" class="t" style="font:600 13px var(--f-display);fill:#6ea0ff;letter-spacing:.08em">INFORMIEREND</text>`),

  /* Rabe mit Käse auf dem Ast, Fuchs darunter, Abendhimmel */
  rabefuchs: (ctx, vb) => art(ctx, 420, 160, 'Ein Rabe sitzt mit einem Stück Käse auf einem Ast, unten schaut ein Fuchs zu ihm hinauf', `<defs>${G_ABEND}</defs>
    <rect width="420" height="160" rx="12" fill="url(#§a)"/><circle cx="350" cy="40" r="30" fill="#ffe7a0" opacity=".15"/><circle cx="350" cy="40" r="18" fill="#ffe7a0" opacity=".85"/>
    <path d="M0 132q60 -16 130 -6t150 -4t140 2v36h-420z" fill="#2f5a3a"/><path d="M0 146q80 -10 200 -2t220 -4v20h-420z" fill="#244a30"/>
    <path d="M38 160v-90q-4 -30 10 -50" stroke="#5b3d2a" stroke-width="16" fill="none" stroke-linecap="round"/>
    ${astSVG(40, 66, 250, 58)}${rabeSVG(168, 62, { kaese: 1, s: .9 })}${fuchsSVG(300, 140, .95)}`, vb),
  rabefuchsK: ctx => ART.rabefuchs(ctx, '0 8 420 136'),

  /* Der eitle Rabe: aufgeplustert, mit Glanzpunkten */
  eitel: ctx => art(ctx, 420, 140, 'Der Rabe plustert sich auf und hört gern, wie schön er ist', `<defs>${G_ABEND}</defs>
    <rect width="420" height="140" rx="12" fill="url(#§a)"/>${astSVG(70, 112, 360, 104)}${rabeSVG(214, 108, { s: 1.1 })}
    ${[[150, 40], [292, 34], [268, 78], [130, 86]].map(([x, y], i) => `<path d="M${x} ${y - 9}l2.5 6.5l6.5 2.5l-6.5 2.5l-2.5 6.5l-2.5 -6.5l-6.5 -2.5l6.5 -2.5z" fill="#ffe7a0" opacity="${i % 2 ? .7 : 1}"/>`).join('')}
    <g transform="translate(330 40)"><path d="M0 0h52a8 8 0 0 1 8 8v16a8 8 0 0 1 -8 8h-36l-10 10v-10h-6a8 8 0 0 1 -8 -8v-16a8 8 0 0 1 8 -8z" fill="#eef2fb"/><text x="22" y="22" class="t" style="font:700 15px var(--f-display);fill:#1b2033">schön!</text></g>`),

  /* Vier Fabeltiere als Medaillons */
  fabeltiere: ctx => art(ctx, 420, 120, 'Vier Fabeltiere: Fuchs, Löwe, Ameise und Lamm', `
    ${[0, 1, 2, 3].map(i => `<circle cx="${60 + i * 100}" cy="58" r="46" fill="#162147" stroke="#ffc52e" stroke-opacity=".5" stroke-width="2"/>`).join('')}
    <g transform="translate(60 58)"><path d="M-22 -18l8 -18l8 14zM22 -18l-8 -18l-8 14z" fill="#e8743b"/><path d="M-24 -14q24 -16 48 0q0 26 -24 40q-24 -14 -24 -40z" fill="#e8743b"/><path d="M-12 10q12 8 24 0l-12 16z" fill="#f4efe6"/><circle cx="-9" cy="-4" r="3" fill="#0c0640"/><circle cx="9" cy="-4" r="3" fill="#0c0640"/><circle cy="24" r="3.5" fill="#0c0640"/></g>
    <g transform="translate(160 58)">${Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7; return `<ellipse cx="${(28 * Math.cos(a)).toFixed(1)}" cy="${(28 * Math.sin(a)).toFixed(1)}" rx="12" ry="9" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(28 * Math.cos(a)).toFixed(1)} ${(28 * Math.sin(a)).toFixed(1)})" fill="#b8762e"/>`; }).join('')}<circle r="24" fill="#e0b062"/><circle cx="-8" cy="-5" r="3" fill="#0c0640"/><circle cx="8" cy="-5" r="3" fill="#0c0640"/><path d="M-6 6h12l-6 6z" fill="#5b3d2a"/><path d="M0 12q-6 6 -10 4M0 12q6 6 10 4" stroke="#5b3d2a" stroke-width="2" fill="none"/></g>
    <g transform="translate(260 62)"><path d="M-34 -20q22 -22 44 -8q-14 18 -44 8z" fill="#5fd17a"/><path d="M-30 -20q18 -8 38 -8" stroke="#2f7a44" stroke-width="1.5" fill="none"/><path d="M6 -16l4 10M-12 -20l-2 12" stroke="#3a2418" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="-16" cy="10" rx="13" ry="9" fill="#3a2418"/><ellipse cx="0" cy="6" rx="7" ry="6" fill="#3a2418"/><circle cx="14" cy="0" r="7.5" fill="#3a2418"/><circle cx="17" cy="-2" r="1.6" fill="#eef2fb"/>
      <path d="M18 -6q6 -8 12 -6M15 -7q2 -9 9 -11" stroke="#3a2418" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M-4 10l-8 14M0 11l2 14M4 9l12 12M-4 2l-10 -2" stroke="#3a2418" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>
    <g transform="translate(360 60)">${[[-14, -8], [0, -14], [14, -8], [-16, 6], [16, 6], [-6, 14], [8, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#f4efe6"/>`).join('')}<ellipse cy="2" rx="12" ry="15" fill="#c9b8a6"/><circle cx="-5" cy="-1" r="2.4" fill="#0c0640"/><circle cx="5" cy="-1" r="2.4" fill="#0c0640"/><path d="M-3 9q3 3 6 0" stroke="#5b3d2a" stroke-width="1.8" fill="none"/><ellipse cx="-16" cy="-4" rx="8" ry="4" fill="#c9b8a6" transform="rotate(-20 -16 -4)"/><ellipse cx="16" cy="-4" rx="8" ry="4" fill="#c9b8a6" transform="rotate(20 16 -4)"/></g>`),

  /* Märchenschloss bei Nacht */
  schloss: ctx => art(ctx, 420, 150, 'Ein Märchenschloss bei Nacht mit Mond, Sternen und erleuchteten Fenstern', `<defs>${G_NACHT}${G_GLUT}</defs>
    <rect width="420" height="150" rx="12" fill="url(#§n)"/>${sterne(40, 420, 80, 11)}<circle cx="352" cy="34" r="20" fill="#f4e3b2"/><circle cx="361" cy="28" r="18" fill="#1d2b5e"/>
    <path d="M0 150v-30q40 -14 80 -6q30 -20 70 -8v44zM300 150v-40q40 -18 70 -4q30 -10 50 0v44z" fill="#14204a"/>
    <g fill="#3a4a8a"><rect x="150" y="70" width="120" height="70"/><rect x="132" y="44" width="34" height="96"/><rect x="254" y="44" width="34" height="96"/><rect x="194" y="30" width="32" height="40"/></g>
    <g fill="#a58bff"><path d="M128 46l21 -30l21 30z"/><path d="M250 46l21 -30l21 30z"/><path d="M190 32l20 -26l20 26z"/></g>
    <path d="M149 16v-12l12 4l-12 4M271 16v-12l12 4l-12 4M210 6v-10l12 4l-12 4" stroke="#eef2fb" stroke-width="1.5" fill="#ff6f9f"/>
    <g fill="#3a4a8a">${[150, 162, 174, 186, 198, 210, 222, 234, 246, 258].map(x => `<rect x="${x}" y="64" width="7" height="8"/>`).join('')}</g>
    <path d="M196 140v-26a14 14 0 0 1 28 0v26z" fill="#1b2033"/>
    ${[[143, 70], [143, 96], [265, 70], [265, 96], [205, 44], [170, 90], [240, 90]].map(([x, y]) => `<circle cx="${x + 6}" cy="${y + 7}" r="14" fill="url(#§g)" opacity=".55"/><rect x="${x}" y="${y}" width="12" height="15" rx="6" fill="#ffd75e"/>`).join('')}
    <path d="M196 150q14 -10 28 0" fill="#c9d3f2" opacity=".3"/>`),

  /* Haus und Maus: der Reim */
  hausmaus: ctx => art(ctx, 420, 140, 'Ein Haus und eine Maus vor der Tür. Haus und Maus reimen sich', `<defs>${G_NACHT}</defs>
    <rect width="420" height="140" rx="12" fill="#0c0640"/><rect x="0" y="118" width="420" height="22" rx="0" fill="#244a30"/>
    <path d="M70 118v-56l50 -40l50 40v56z" fill="#e8d2a8"/><path d="M58 64l62 -50l62 50" stroke="#b5443a" stroke-width="12" fill="none" stroke-linejoin="round"/>
    <rect x="104" y="80" width="28" height="38" rx="3" fill="#7a4a2c"/><circle cx="126" cy="100" r="2" fill="#ffc52e"/>
    <rect x="80" y="74" width="18" height="18" fill="#6ea0ff"/><rect x="142" y="74" width="18" height="18" fill="#6ea0ff"/><path d="M89 74v18M80 83h18M151 74v18M142 83h18" stroke="#e8d2a8" stroke-width="2"/>
    <g transform="translate(160 116)"><ellipse cx="0" cy="-8" rx="13" ry="9" fill="#9aa7c7"/><circle cx="12" cy="-12" r="7" fill="#9aa7c7"/><circle cx="10" cy="-19" r="4.5" fill="#c9b8c8"/><circle cx="16" cy="-12" r="1.5" fill="#0c0640"/><path d="M-12 -6q-16 2 -18 -8" stroke="#9aa7c7" stroke-width="2" fill="none"/></g>
    <text x="300" y="60" class="t" style="font:700 40px var(--f-display);fill:#eef2fb">H<tspan fill="#ffc52e">aus</tspan></text>
    <text x="300" y="106" class="t" style="font:700 40px var(--f-display);fill:#eef2fb">M<tspan fill="#ffc52e">aus</tspan></text>`),

  /* Bau eines Gedichts: zwei Strophen mit je vier Versen */
  gedichtbau: ctx => art(ctx, 420, 150, 'Ein Gedichtblatt: zwei Strophen mit je vier Versen, eine Klammer markiert eine Strophe, ein Pfeil einen Vers', `
    <rect x="110" y="8" width="170" height="134" rx="6" fill="#f4efe6"/><text x="195" y="28" class="t" style="font:700 13px var(--f-display);fill:#1b2033;letter-spacing:.06em">WINTERABEND</text>
    ${[0, 1, 2, 3].map(i => `<path d="M126 ${42 + i * 11}h${120 - (i % 2) * 18}" stroke="#5aa2ff" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${[0, 1, 2, 3].map(i => `<path d="M126 ${96 + i * 11}h${116 - (i % 2) * 14}" stroke="#a58bff" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <path d="M104 38q-8 0 -8 8v12l-5 4l5 4v12q0 8 8 8" stroke="#ffc52e" stroke-width="2.5" fill="none"/><text x="84" y="67" class="t" style="font:700 15px var(--f-display);fill:#ffc52e;text-anchor:end">Strophe</text>
    <path d="M330 53H262" stroke="#ffc52e" stroke-width="2.5"/><path d="M262 53l9 -5v10z" fill="#ffc52e"/><text x="352" y="58" class="t" style="font:700 15px var(--f-display);fill:#ffc52e">Vers</text>`),

  /* Ofen mit knackendem Holz und Glocke: der Vergleich */
  vergleich: ctx => art(ctx, 420, 140, 'Ein Ofen mit knackendem Holzfeuer, daneben eine Glocke, dazwischen das Wort wie', `<defs>${G_GLUT}</defs>
    <rect width="420" height="140" rx="12" fill="#0c0640"/>
    <rect x="40" y="30" width="110" height="96" rx="10" fill="#2a3050"/><rect x="40" y="18" width="110" height="16" rx="5" fill="#3a4466"/><rect x="88" y="0" width="16" height="20" fill="#3a4466"/>
    <rect x="58" y="54" width="74" height="52" rx="8" fill="#0d1630"/><circle cx="95" cy="84" r="34" fill="url(#§g)"/>
    <path d="M74 100l42 -8M76 92l40 6" stroke="#7a4a2c" stroke-width="6" stroke-linecap="round"/>
    <path d="M86 92q-8 -14 4 -24q-2 10 8 12q4 -10 0 -18q14 10 6 30z" fill="#ffb347"/>
    ${[[66, 46], [122, 48], [132, 64]].map(([x, y]) => `<path d="M${x} ${y}l-4 -6M${x + 3} ${y - 1}l2 -7M${x + 6} ${y}l6 -4" stroke="#ffd75e" stroke-width="2" stroke-linecap="round"/>`).join('')}
    <text x="210" y="82" class="t" style="font:700 30px var(--f-display);fill:#ffc52e">wie</text>
    <g transform="translate(320 76)"><path d="M0 -50v8" stroke="#9aa7c7" stroke-width="3"/><path d="M-30 30q2 -56 30 -64q28 8 30 64z" fill="#d8b06a"/><path d="M-36 30h72" stroke="#b5893e" stroke-width="6" stroke-linecap="round"/><circle cy="38" r="7" fill="#b5893e"/><path d="M42 -6q8 10 0 22M50 -14q14 18 0 36" stroke="#d8b06a" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`),

  /* Igel mit Schnecke, Wurm, Käfer */
  igel: ctx => art(ctx, 420, 140, 'Ein Igel im Herbstlaub, vor ihm eine Schnecke, ein Regenwurm und ein Käfer', `<defs>${G_NACHT}</defs>
    <rect width="420" height="140" rx="12" fill="url(#§n)"/>${sterne(14, 420, 50, 5)}<circle cx="372" cy="26" r="12" fill="#f4e3b2" opacity=".85"/>
    <path d="M0 116q100 -14 210 -4t210 -6v34h-420z" fill="#3a2a1e"/><path d="M0 128q120 -8 230 0t190 -4v16h-420z" fill="#2c2016"/>
    ${[[24, 120, '#c9772e', -20], [70, 126, '#b5443a', 15], [186, 128, '#d8a03e', -10], [318, 124, '#c9772e', 25], [396, 128, '#b5443a', -15]].map(([x, y, c, r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="15" ry="6" fill="${c}"/><path d="M${x - 13} ${y}h26" stroke="#3a2a1e" stroke-width="1"/></g>`).join('')}
    ${igelSVG(96, 116, .78)}
    <g transform="translate(250 116)"><path d="M-22 0h40q8 0 10 -10" stroke="#c9b8a6" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-14" r="14" fill="#c9772e"/><path d="M-4 -14m-9 0a9 9 0 1 1 9 9a5 5 0 1 1 -5 -5" stroke="#7a4a2c" stroke-width="2.5" fill="none"/><path d="M26 -10l5 -10M22 -10l-1 -10" stroke="#c9b8a6" stroke-width="2" stroke-linecap="round"/><circle cx="31" cy="-20" r="1.8" fill="#c9b8a6"/><circle cx="21" cy="-20" r="1.8" fill="#c9b8a6"/></g>
    <path d="M292 122q8 -9 16 0t16 0t16 0" stroke="#e08a8a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(372 104)"><ellipse rx="13" ry="9" fill="#2f7a44"/><path d="M0 -9v18" stroke="#14204a" stroke-width="1.5"/><circle cx="14" r="5" fill="#14204a"/><path d="M-6 8l-5 6M2 9v7M8 8l5 6M-6 -8l-5 -6M8 -8l5 -6M18 -3l6 -5M18 3l6 5" stroke="#14204a" stroke-width="2" stroke-linecap="round"/></g>`),

  /* Suchmaschine im Browserfenster */
  suche: ctx => art(ctx, 420, 140, 'Ein Browserfenster mit dem Suchfeld: Igel Winterschlaf', `
    <rect x="30" y="8" width="360" height="124" rx="10" fill="#eef2fb"/><rect x="30" y="8" width="360" height="22" rx="10" fill="#c9d3f2"/><rect x="30" y="20" width="360" height="10" fill="#c9d3f2"/>
    <circle cx="46" cy="19" r="4" fill="#ff6f9f"/><circle cx="60" cy="19" r="4" fill="#ffc52e"/><circle cx="74" cy="19" r="4" fill="#5fd17a"/>
    <rect x="70" y="42" width="280" height="30" rx="15" fill="#fff" stroke="#6ea0ff" stroke-width="2.5"/><text x="92" y="63" class="t" style="font:600 16px var(--f-body);fill:#1b2033;text-anchor:start">Igel Winterschlaf</text>
    <circle cx="328" cy="56" r="7" fill="none" stroke="#6ea0ff" stroke-width="2.5"/><path d="M333 61l6 6" stroke="#6ea0ff" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M70 90h150M70 102h120M70 118h140" stroke="#9aa7c7" stroke-width="4" stroke-linecap="round"/><path d="M70 90h70" stroke="#5aa2ff" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="300" cy="124" rx="56" ry="9" fill="#d8a03e"/>${igelSVG(296, 124, .52, 1)}<text x="348" y="88" class="t" style="font:700 14px var(--f-display);fill:#6ea0ff">z</text><text x="358" y="76" class="t" style="font:700 11px var(--f-display);fill:#6ea0ff">z</text>`),
};

/* ===================== Fassung 2 (02.12.2026): näher an der Wirklichkeit, bewegt, zum Antippen ===================== */
function svgEl(ctx, w, h, label, vb) {
  const id = 'h' + (++ART_N);
  const s = sv('svg', { viewBox: vb || `0 0 ${w} ${h}`, class: 'board fd art', role: 'img', 'aria-label': label });
  s.id0 = id; (ctx.sceneEl || ctx).append(s); return s;
}
const Q = (s, sel) => s.querySelector(sel);
function tickOn(ctx, f) { const o = { t: 0, tick(dt) { this.t += Math.min(dt, .05); f(this.t, Math.min(dt, .05)); } }; if (ctx.add) ctx.add(o); else f(1.2, 0); return o; }
function hint(ctx, text, pos) { let h = ctx.sceneEl && ctx.sceneEl.querySelector('.sc-hint'); if (!h && ctx.sceneEl) { h = el('div', { class: 'sc-hint' + (pos ? ' ' + pos : '') }); ctx.sceneEl.append(h); } if (h) h.innerHTML = text; return h; }
const RUHIG = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

/* Kolkrabe, naturnah: schwarz mit blauem Glanz, kräftiger dunkler Schnabel. Ursprung = Füße. Teile mit Kennung für Bewegung */
function rabe2(k, o = {}) {
  return `<g class="rabe">
    <path d="M-27 -15L-58 -4L-56 1L-25 -9Z" fill="#0c0f1c"/><path d="M-26 -13L-54 4L-49 7L-22 -8Z" fill="#141a2e"/>
    <path d="M-30 -18C-27 -35 -6 -44 12 -42C25 -41 32 -35 33 -28C29 -15 14 -7 -4 -7C-16 -7 -26 -11 -30 -18Z" fill="url(#${k}rk)"/>
    <path d="M-24 -22C-12 -36 10 -36 19 -27C9 -20 -8 -14 -26 -14Z" fill="url(#${k}rf)"/>
    <path d="M-20 -16q10 -3 16 -10M-12 -15q9 -2 15 -9M-4 -15q8 -2 13 -8M4 -16q6 -2 10 -6" stroke="#4a5a8a" stroke-width="1" fill="none" opacity=".75"/>
    <path d="M12 -40C20 -36 26 -30 26 -24" stroke="#3a4a78" stroke-width="1.4" fill="none" opacity=".6"/>
    <path d="M16 -44C16 -55 29 -60 35 -53C39 -49 39 -42 35 -38C29 -34 18 -36 16 -44Z" fill="url(#${k}rk)"/>
    <path d="M24 -36l3 5l2 -4l3 5l1 -6" fill="#0e1120"/>
    <g class="ob"><path d="M34 -51C42 -52 51 -48 56 -45C49 -44.5 41 -44.5 34 -45Z" fill="url(#${k}sn)"/></g>
    <g class="ub"><path d="M34 -45C41 -44 47 -44 53 -44C47 -41 41 -40 34 -41Z" fill="#20222a"/></g>
    <circle cx="29" cy="-48.5" r="2.5" fill="#06070c"/><circle cx="29.8" cy="-49.4" r=".85" fill="#e9eefc"/>
    <ellipse class="lid" cx="29" cy="-48.5" rx="2.9" ry="0" fill="#1c2236"/>
    <path d="M-3 -8L-5 0M7 -8L9 0M-9 1q4 -3 8 0M3 1q5 -3 10 0" stroke="#33343c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </g>`;
}
function rabeDefs(k) {
  return `<linearGradient id="${k}rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4670"/><stop offset=".45" stop-color="#171c30"/><stop offset="1" stop-color="#0a0c16"/></linearGradient>
  <linearGradient id="${k}rf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#26305a"/><stop offset="1" stop-color="#0d1020"/></linearGradient>
  <linearGradient id="${k}sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5d68"/><stop offset="1" stop-color="#1e2028"/></linearGradient>`;
}
/* Rotfuchs, naturnah: rostrotes Fell, weiße Brust und Schnauze, schwarze Läufe und Ohrrückseiten, Lunte mit weißer Spitze. Ursprung = Füße, Blick nach links oben */
function fuchs2(k) {
  const fell = [[-14, -40, -18, -30], [-12, -48, -15, -38], [12, -44, 16, -34], [16, -30, 20, -20], [6, -52, 10, -44]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#b8481a" stroke-width="1.2" opacity=".6"/>`).join('');
  return `<g class="fuchs">
    <g class="lunte"><path d="M18 -6C42 -2 68 -8 70 -28C71 -42 58 -46 51 -39C56 -26 43 -17 20 -19Z" fill="url(#${k}fx)"/>
      <path d="M70 -28C71 -42 58 -46 51 -39C58 -39 65 -35 70 -28Z" fill="#f6f0e6"/>
      <path d="M30 -12q14 2 26 -6M36 -16q10 0 18 -8" stroke="#a9441a" stroke-width="1.2" fill="none" opacity=".6"/></g>
    <path d="M-16 0C-22 -24 -18 -50 -2 -58C13 -62 25 -51 27 -31C29 -15 25 -4 21 0Z" fill="url(#${k}fx)"/>${fell}
    <path d="M-10 -6C-14 -24 -10 -44 -2 -52C7 -42 7 -20 4 -6Z" fill="url(#${k}fw)"/>
    <path d="M-8 -18L-10 0H-3L-2 -18Z M3 -18L3 0H9L9 -18Z" fill="#241812"/><path d="M-12 0h9M2 0h9" stroke="#241812" stroke-width="3" stroke-linecap="round"/>
    <path d="M-12 -50C-14 -60 -8 -68 2 -70C10 -68 14 -60 12 -50Z" fill="url(#${k}fx)"/><path d="M-10 -52C-11 -58 -7 -64 -2 -66C0 -60 0 -55 -2 -50Z" fill="#f6f0e6"/>
    <g class="kopf" transform="translate(4 -66) rotate(28)">
      <path d="M-6 -18L-1 -40L8 -16Z" fill="#241812"/><path d="M-3 -19L-1 -33L4 -18Z" fill="#e88a4a" opacity=".85"/>
      <path d="M4 -16L13 -35L16 -13Z" fill="#241812"/>
      <path d="M8 2C12 -12 4 -22 -12 -23C-22 -23 -28 -19 -32 -15L-49 -9C-52 -7 -50 -3 -46 -3L-30 -1C-20 5 -2 8 8 2Z" fill="url(#${k}fx)"/>
      <path d="M-46 -3L-30 -1C-20 5 -2 8 8 2C2 1 -8 -1 -16 -3C-24 -4 -34 -4 -46 -3Z" fill="#f6f0e6"/>
      <path d="M-14 -4C-6 -6 2 -6 8 -2" stroke="#f6f0e6" stroke-width="3" fill="none"/>
      <ellipse cx="-50" cy="-7.5" rx="3" ry="2.6" fill="#14100c"/>
      <path d="M-26 -14q5 -4 10 -1q-5 3 -10 1Z" fill="#e3a12a"/><circle cx="-21" cy="-14.5" r="1.3" fill="#14100c"/>
      <path d="M-40 -9q8 1 14 -2" stroke="#a9441a" stroke-width="1" fill="none" opacity=".6"/>
    </g>
  </g>`;
}
function fuchsDefs(k) {
  return `<linearGradient id="${k}fx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0924e"/><stop offset=".55" stop-color="#d9622a"/><stop offset="1" stop-color="#a8441a"/></linearGradient>
  <linearGradient id="${k}fw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2d8c8"/></linearGradient>`;
}
/* Laubkrone aus vielen Blättergruppen mit Licht von rechts oben */
function krone(k, cx, cy, n, R, seed) {
  /* dunkler Kern, darüber viele einzelne Blätter in drei Tönen, oben rechts heller (Licht) */
  let s = '', x = seed || 3;
  const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  let kern = '';
  for (let i = 0; i < n / 3; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * R * .8; kern += `<circle cx="${(cx + Math.cos(a) * r * 1.4).toFixed(1)}" cy="${(cy + Math.sin(a) * r * .8).toFixed(1)}" r="${(10 + rnd() * 8).toFixed(1)}" fill="#1d3a22"/>`; }
  for (let i = 0; i < n * 5; i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * R, px = cx + Math.cos(a) * r * 1.45, py = cy + Math.sin(a) * r * .85;
    const licht = (px - cx) / (R * 1.45) - (py - cy) / (R * .85), c = licht > .5 ? '#8cc062' : licht > -.3 ? '#4f8f40' : '#2f6232';
    s += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(4 + rnd() * 2).toFixed(1)}" ry="${(2 + rnd()).toFixed(1)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${c}"/>`;
  }
  return `<g class="krone">${kern}${s}</g>`;
}

/* Die Fabel als Bühne: Tippe den Fuchs an (er schmeichelt), dann den Raben (er singt, der Käse fällt, der Fuchs schnappt ihn) */
ART.fabel = (ctx, o = {}) => {
  const s = svgEl(ctx, 420, 210, 'Bühne der Fabel: Ein Kolkrabe sitzt mit einem Käse im Schnabel auf einem Eichenast, darunter ein Rotfuchs. Fuchs und Rabe lassen sich antippen.', o.vb);
  const k = s.id0; if (o.maxh) { s.style.maxHeight = o.maxh; s.style.margin = '0 auto'; }
  const halme = Array.from({ length: 60 }, (_, i) => { const x = i * 7 + (i * 37 % 5); const h = 6 + (i * 53 % 9); return `<path d="M${x} 210q1 -${h} ${(i % 3) - 1} -${h + 4}" stroke="${i % 2 ? '#3f7a3a' : '#2f6430'}" stroke-width="1.6" fill="none"/>`; }).join('');
  s.innerHTML = `<defs>
    <linearGradient id="${k}hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4f8f"/><stop offset=".55" stop-color="#b9708a"/><stop offset=".85" stop-color="#f2a66a"/><stop offset="1" stop-color="#f7c98a"/></linearGradient>
    <radialGradient id="${k}so" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4cf"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>
    <radialGradient id="${k}lb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#7fb35a"/><stop offset=".6" stop-color="#3f7a3a"/><stop offset="1" stop-color="#21482a"/></radialGradient>
    <linearGradient id="${k}st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e1f16"/><stop offset=".5" stop-color="#6b4a32"/><stop offset="1" stop-color="#3a281c"/></linearGradient>
    <linearGradient id="${k}ka" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#e6b84a"/></linearGradient>
    <filter id="${k}bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    ${rabeDefs(k)}${fuchsDefs(k)}</defs>
    <rect width="420" height="210" fill="url(#${k}hi)"/>
    <circle cx="352" cy="150" r="60" fill="url(#${k}so)"/>
    <g filter="url(#${k}bl)" opacity=".55"><ellipse cx="300" cy="62" rx="60" ry="8" fill="#f6c9b0"/><ellipse cx="380" cy="92" rx="40" ry="6" fill="#f2b89a"/><ellipse cx="170" cy="40" rx="50" ry="7" fill="#c99ab8"/></g>
    <path d="M0 168C70 150 140 160 210 152S340 140 420 156V210H0Z" fill="#6b7aa8" opacity=".55"/>
    <path d="M0 180C90 168 170 176 250 170S370 166 420 174V210H0Z" fill="#3f6a4a"/>
    <path d="M0 196C110 188 230 194 420 190V210H0Z" fill="#2f5a3a"/>${halme}
    <path d="M22 210C28 160 30 110 40 60C44 40 56 30 64 28L74 34C64 44 58 70 56 110C54 150 58 186 66 210Z" fill="url(#${k}st)"/>
    <path d="M34 200C38 160 40 120 46 84M50 196C50 160 50 120 54 90M40 150q6 -10 4 -24" stroke="#24180f" stroke-width="1.4" fill="none" opacity=".7"/>
    <ellipse cx="74" cy="34" rx="62" ry="34" fill="#1f3e26" opacity=".8"/>${krone(k, 74, 30, 70, 40, 5)}
    <g class="ast"><path d="M52 92C110 76 170 84 260 80C270 80 276 84 268 88C200 92 120 92 60 104Z" fill="url(#${k}st)"/>
      <path d="M150 84C170 64 190 56 206 52M226 82C240 70 252 66 262 66" stroke="#4a3322" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${krone(k, 222, 52, 22, 18, 9)}</g>
    <g class="rabeG" transform="translate(170 82)" style="cursor:pointer"><rect x="-62" y="-64" width="130" height="68" fill="#000" fill-opacity="0"/>${rabe2(k)}
      <g class="kaese"><path d="M44 -51L61 -55L63 -44L46 -42Z" fill="url(#${k}ka)" stroke="#c9952e" stroke-width="1"/><circle cx="52" cy="-47" r="2.2" fill="#d6a640"/><circle cx="58" cy="-49" r="1.4" fill="#d6a640"/></g>
      <g class="noten" opacity="0"><text x="60" y="-64" style="font:700 16px serif;fill:#fff4cf">♪</text><text x="76" y="-80" style="font:700 13px serif;fill:#fff4cf">♫</text></g></g>
    <g class="fuchsG" transform="translate(318 194)" style="cursor:pointer"><rect x="-56" y="-112" width="132" height="114" fill="#000" fill-opacity="0"/>${fuchs2(k)}</g>
    <g class="blase" opacity="0"><path d="" fill="#fbf7ee" stroke="#c9b8a6" stroke-width="1"/><text x="0" y="0" style="font:600 11.5px var(--f-body);fill:#1b2033"></text></g>`;
  const rabe = Q(s, '.rabeG'), fuchs = Q(s, '.fuchsG'), kaese = Q(s, '.kaese'), ub = Q(s, '.ub'), ob = Q(s, '.ob'), lid = Q(s, '.lid'), noten = Q(s, '.noten'), lunte = Q(s, '.lunte'), kopf = Q(s, '.kopf'), blase = Q(s, '.blase'), btext = blase.querySelector('text'), bpath = blase.querySelector('path'), krn = s.querySelectorAll('.krone');
  /* Sprechblase: Kasten links unten im Bild, Spitze zeigt auf (px, py) */
  const sag = (x, y, t, px, py) => { btext.textContent = t; btext.setAttribute('x', x + 10); btext.setAttribute('y', y + 17); const w = t.length * 6.1 + 20, h = 26;
    const bx = Math.min(Math.max(px - 14, x + 10), x + w - 24);
    bpath.setAttribute('d', `M${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${bx + 16}L${px} ${py}L${bx + 4} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z`.replace(`L${px} ${py}`, py < y ? `L${px} ${py}` : `L${px} ${py}`));
    if (py < y) bpath.setAttribute('d', `M${x + 6} ${y}H${bx + 4}L${px} ${py}L${bx + 16} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z`);
    blase.setAttribute('opacity', 1); };
  let phase = 0, tP = 0;
  const H = o.hint === false ? null : hint(ctx, 'Tippe den <b>Fuchs</b> an.', 'unten');
  fuchs.addEventListener('click', () => { if (phase === 0) { phase = 1; tP = 0; sag(60, 116, 'Wie schön du bist! Sing für mich!', 272, 110); if (H) H.innerHTML = 'Jetzt den <b>Raben</b> antippen.'; } });
  rabe.addEventListener('click', () => { if (phase === 1) { phase = 2; tP = 0; blase.setAttribute('opacity', 0); if (H) H.innerHTML = 'Und nun?'; } });
  const neu = el('button', { class: 'sc-btn', type: 'button', text: 'Noch einmal' }); neu.hidden = true;
  neu.addEventListener('click', () => { phase = 0; tP = 0; kaese.removeAttribute('transform'); fuchs.setAttribute('transform', 'translate(318 194)'); blase.setAttribute('opacity', 0); neu.hidden = true; if (H) H.innerHTML = 'Tippe den <b>Fuchs</b> an.'; });
  neu.classList.add('sc-over'); if (ctx.sceneEl && o.hint !== false) ctx.sceneEl.append(neu);
  tickOn(ctx, (t, dt) => {
    tP += dt;
    if (!RUHIG) { lunte.setAttribute('transform', `rotate(${(Math.sin(t * 1.6) * 4).toFixed(2)} 20 -12)`); krn.forEach((g, i) => g.setAttribute('transform', `translate(${(Math.sin(t * .9 + i) * 1.2).toFixed(2)} 0)`)); }
    const bl = (t % 4.2) < .14; lid.setAttribute('ry', bl ? 2.9 : 0);
    if (phase === 2) {
      const a = ease(tP / .4) * 22; ub.setAttribute('transform', `rotate(${a} 34 -45)`); ob.setAttribute('transform', `rotate(${-a * .25} 34 -45)`);
      noten.setAttribute('opacity', tP > .3 && tP < 2.2 ? 1 : 0); noten.setAttribute('transform', `translate(0 ${(-tP * 10).toFixed(1)})`);
      if (tP > .45) { const f = Math.min(tP - .45, 1.0), y = 0.5 * 260 * f * f, x = Math.min(f * 81, 57); kaese.setAttribute('transform', `translate(${x.toFixed(1)} ${Math.min(y, 64).toFixed(1)}) rotate(${(f * 120).toFixed(0)} 54 -48)`);
        if (y >= 64) { phase = 3; tP = 0; } }
    } else if (phase === 3) {
      const j = Math.sin(Math.min(tP / .35, 1) * Math.PI) * 14; fuchs.setAttribute('transform', `translate(318 ${194 - j})`);
      kaese.setAttribute('transform', `translate(57 ${(64 - j).toFixed(1)}) rotate(84 54 -48)`);
      if (tP > .3) { ub.setAttribute('transform', ''); ob.setAttribute('transform', ''); }
      if (tP > .5) { phase = 4; sag(14, 116, 'Laut ist deine Stimme, klein dein Verstand.', 272, 110); neu.hidden = false; if (H) H.innerHTML = 'Der Fuchs hat, was er wollte.'; }
    }
  });
  if (o.ende) { phase = 4; kaese.setAttribute('transform', 'translate(57 64) rotate(84 54 -48)'); }
  return s;
};

/* Märchenschloss: Sterne funkeln, Fahnen flattern, Fenster leuchten auf, wenn man sie antippt */
ART.schlossX = ctx => {
  const s = ART.schloss(ctx);
  const fen = [...s.querySelectorAll('rect[fill="#ffd75e"]')], glow = [...s.querySelectorAll('circle[fill^="url"]')].filter(c => c.getAttribute('r') === '14');
  const st = [...s.querySelectorAll('circle[fill="#eef2fb"]')], fl = [...s.querySelectorAll('path[fill="#ff6f9f"]')];
  fen.forEach((f, i) => { f.setAttribute('fill', '#2a3260'); f.style.cursor = 'pointer'; if (glow[i]) glow[i].setAttribute('opacity', 0);
    const hit = sv('rect', { x: +f.getAttribute('x') - 6, y: +f.getAttribute('y') - 6, width: 24, height: 27, fill: '#000', 'fill-opacity': 0, style: 'cursor:pointer' }); f.after(hit);
    hit.addEventListener('click', () => { const an = f.getAttribute('fill') !== '#ffd75e'; f.setAttribute('fill', an ? '#ffd75e' : '#2a3260'); if (glow[i]) glow[i].setAttribute('opacity', an ? .55 : 0); }); });
  const H = hint(ctx, 'Tippe die <b>Fenster</b> an.');
  tickOn(ctx, t => { if (RUHIG) return; st.forEach((c, i) => c.setAttribute('opacity', (.35 + .65 * Math.abs(Math.sin(t * (.6 + (i % 5) * .23) + i))).toFixed(2)));
    fl.forEach((f, i) => f.setAttribute('transform', `skewY(${(Math.sin(t * 4 + i) * 6).toFixed(1)})`)); fl.forEach(f => f.style.transformBox = 'fill-box');
    if (fen.every(f => f.getAttribute('fill') === '#ffd75e') && H) H.innerHTML = 'Alle Lichter brennen.'; });
  return s;
};

/* Ofen und Glocke: Das Feuer flackert, die Glocke schwingt beim Antippen */
ART.vergleichX = ctx => {
  const s = ART.vergleich(ctx);
  const flamme = s.querySelector('path[fill="#ffb347"]'), glut = s.querySelector('circle[fill^="url"]'), glocke = s.querySelector('g[transform="translate(320 76)"]');
  const inner = sv('g'); while (glocke.firstChild) inner.append(glocke.firstChild); glocke.append(inner); glocke.style.cursor = 'pointer';
  glocke.prepend(sv('rect', { x: -44, y: -54, width: 100, height: 100, fill: '#000', 'fill-opacity': 0 }));
  let tB = 9; glocke.addEventListener('click', () => { tB = 0; });
  const H = hint(ctx, 'Tippe die <b>Glocke</b> an.');
  tickOn(ctx, (t, dt) => {
    if (!RUHIG) { const f = 1 + Math.sin(t * 13) * .06 + Math.sin(t * 7.3) * .05; flamme.setAttribute('transform', `translate(95 92) scale(1 ${f.toFixed(3)}) translate(-95 -92)`); glut.setAttribute('opacity', (.85 + Math.sin(t * 9) * .15).toFixed(2)); }
    tB += dt; const a = tB < 3 ? Math.sin(tB * 9) * 18 * Math.exp(-tB * 1.2) : 0; inner.setAttribute('transform', `rotate(${a.toFixed(2)} 0 -50)`);
    if (tB < .1 && H) H.innerHTML = 'Das Holz knackt <b>wie</b> Glockenhall.';
  });
  return s;
};

/* ---------- Fassung 2: weitere Szenen für Deutsch 5 Lesen ---------- */
const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const rad = (id, stops, cx = .5, cy = .5, r = .5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
const zufall = seed => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
const tipp = (el2, fn) => { el2.style.cursor = 'pointer'; el2.addEventListener('click', fn); };

/* Igel naturnah: Stacheln mit hellen Spitzen, braunes Bauchfell, feuchte Nase; Ursprung = Füße, Blick nach rechts */
function igel2(k) {
  /* Stacheln: viele einzelne, zufällig verteilt über den Rücken, nach hinten oben gerichtet, mit hellen Spitzen */
  const r = zufall(7); let st = '', tip = '';
  for (let i = 0; i < 260; i++) {
    const u = r(), v = r(); const a = Math.PI * (1.03 + u * .72), rr = .45 + .55 * Math.sqrt(v);
    const px = -10 + 50 * rr * Math.cos(a), py = -8 + 42 * rr * Math.sin(a);
    const dir = a - .3 + (r() - .5) * .45, len = 9 + r() * 7, dx = Math.cos(dir) * len, dy = Math.sin(dir) * len;
    const c = ['#3a2a1e', '#4e3a2a', '#2a1e16', '#5e4636'][Math.floor(r() * 4)];
    st += `<path d="M${px.toFixed(1)} ${py.toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}" stroke="${c}" stroke-width="${(1.6 + r() * 1.2).toFixed(1)}" stroke-linecap="round"/>`;
    if (rr > .7 && r() < .5) tip += `<path d="M${(px + dx * .72).toFixed(1)} ${(py + dy * .72).toFixed(1)}l${(dx * .28).toFixed(1)} ${(dy * .28).toFixed(1)}" stroke="#d9c9ae" stroke-width="${(1.1 + r() * .5).toFixed(1)}" stroke-linecap="round" opacity=".6"/>`;
  }
  st += tip;
  return `<g class="igel">
    <ellipse cx="0" cy="1" rx="58" ry="5" fill="#000" opacity=".25"/>
    <path d="M-60 -2Q-64 -46 -14 -52Q30 -56 44 -30Q58 -16 78 -9Q84 -4 76 0H-56Z" fill="#5a4636"/>${st}
    <path d="M28 -34Q46 -30 56 -20Q68 -12 82 -8Q86 -4 80 -1Q66 2 50 1Q34 0 26 -10Q22 -24 28 -34Z" fill="url(#${k}igg)"/>
    <path d="M30 -30q4 -8 11 -6q-2 7 -11 6z" fill="#8a6a4e"/><path d="M33 -31q3 -4 6 -3" stroke="#3a2a1e" stroke-width="1" fill="none"/>
    <ellipse cx="83" cy="-6.5" rx="4.2" ry="3.4" fill="#18120e"/><circle cx="84.3" cy="-7.6" r="1" fill="#e8e2d8"/>
    <circle class="auge" cx="56" cy="-19" r="2.6" fill="#0d0a08"/><circle cx="56.8" cy="-19.8" r=".8" fill="#e8e2d8"/>
    <path d="M70 -4q6 2 10 1" stroke="#3a2a1e" stroke-width="1" fill="none"/>
    <path class="bein1" d="M-34 -4v5" stroke="#3b2b20" stroke-width="5" stroke-linecap="round"/><path class="bein2" d="M30 -4v5" stroke="#3b2b20" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function igelDefs(k) {
  return lin(k + 'ig0', [[0, '#e8dcc8'], [.35, '#6e5644'], [1, '#2e221a']]) + lin(k + 'ig1', [[0, '#d8c8b0'], [.4, '#56402f'], [1, '#241a14']]) + lin(k + 'igg', [[0, '#c9a77e'], [1, '#9a7650']], 1, 1);
}
/* Waldboden am Abend: Herbstlaub, Moos, Pilz, Wurzel, ferne Stämme */
function waldboden(k, w, h, y0) {
  const r = zufall(11);
  const stamm = [30, 110, 330, 390].map((x, i) => `<rect x="${x}" y="0" width="${14 + i * 3}" height="${y0}" fill="#1c2a3e" opacity="${.5 + i * .1}"/>`).join('');
  const laub = Array.from({ length: 46 }, () => { const x = r() * w, y = y0 + 4 + r() * (h - y0 - 4), c = ['#c46a2a', '#a8442a', '#d89a3a', '#8a5a2a', '#b88a3a'][Math.floor(r() * 5)], ro = (r() * 180).toFixed(0); return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${ro})"><path d="M-8 0Q0 -5 8 0Q0 5 -8 0Z" fill="${c}"/><path d="M-8 0H8" stroke="#5a3418" stroke-width=".7"/></g>`; }).join('');
  return `${lin(k + 'wb', [[0, '#16223e'], [1, '#2a2a3a']])}
    <rect width="${w}" height="${h}" fill="url(#${k}hm)"/>${stamm}
    <path d="M0 ${y0}Q${w * .3} ${y0 - 8} ${w * .6} ${y0 - 2}T${w} ${y0 - 4}V${h}H0Z" fill="#3a2c20"/>
    <path d="M0 ${y0 + 6}Q${w * .5} ${y0} ${w} ${y0 + 8}V${h}H0Z" fill="#2e2318"/>
    <ellipse cx="${w * .82}" cy="${y0 + 2}" rx="40" ry="7" fill="#3f6a34"/><ellipse cx="${w * .12}" cy="${y0 + 4}" rx="30" ry="6" fill="#3f6a34"/>
    ${laub}`;
}

/* Igel im Herbstlaub: Tippe Schnecke, Wurm oder Käfer an – der Igel läuft hin und frisst; oben sammelt sich, was er frisst */
ART.igel2 = (ctx, o = {}) => {
  const s = svgEl(ctx, 420, 170, 'Ein Igel am Waldboden im Herbstlaub. Vor ihm ein Käfer, ein Regenwurm und eine Schnecke, die man antippen kann.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'hm', [[0, '#1b2850'], [1, '#3a3550']])}${igelDefs(k)}${rad(k + 'mo', [[0, '#fff6d8'], [.5, '#f4e3b2', .6], [1, '#f4e3b2', 0]])}</defs>
    ${waldboden(k, 420, 170, 128)}
    <circle cx="380" cy="28" r="26" fill="url(#${k}mo)"/><circle cx="380" cy="28" r="11" fill="#f6ecc8"/>
    <g transform="translate(296 132)"><path d="M-6 0v-14" stroke="#e8dcc8" stroke-width="5"/><path d="M-18 -12q12 -16 24 0z" fill="#b8402a"/><circle cx="-10" cy="-17" r="2" fill="#f4efe6"/><circle cx="-3" cy="-19" r="1.6" fill="#f4efe6"/></g>
    <g class="futter" data-n="Insekten" transform="translate(236 148)"><ellipse rx="9" ry="6.5" fill="#1d4a30"/><path d="M0 -6.5v13" stroke="#0e2418" stroke-width="1.2"/><ellipse cx="-2" cy="-2" rx="3" ry="2" fill="#5aa86a" opacity=".6"/><circle cx="10" r="3.6" fill="#0e2418"/><path d="M-5 5l-5 4M0 6.5v5M5 5l5 4M-5 -5l-5 -4M5 -5l5 -4M12 -2l5 -4M12 2l5 4" stroke="#0e2418" stroke-width="1.4" stroke-linecap="round"/><rect x="-16" y="-14" width="36" height="28" fill="#000" fill-opacity="0"/></g>
    <g class="futter" data-n="Würmer" transform="translate(316 152)"><path d="M-22 0q6 -7 12 0t12 0t12 0t10 -2" stroke="url(#${k}wu)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-4 -3v6" stroke="#b86a6a" stroke-width="2"/><rect x="-26" y="-14" width="54" height="26" fill="#000" fill-opacity="0"/></g>
    <g class="futter" data-n="Schnecken" transform="translate(378 146)"><path d="M-20 4h30q6 0 9 -6q2 -4 -2 -6" stroke="#cdbba6" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-6" r="12" fill="url(#${k}sh)"/><path d="M-4 -6m-7 0a7 7 0 1 1 7 7a3.6 3.6 0 1 1 -3.6 -3.6" stroke="#6b3e1e" stroke-width="2" fill="none"/><path d="M17 -8l4 -9M14 -8l-1 -9" stroke="#cdbba6" stroke-width="1.8" stroke-linecap="round"/><circle cx="21" cy="-17" r="1.6" fill="#3a2a1e"/><circle cx="13" cy="-17" r="1.6" fill="#3a2a1e"/><rect x="-24" y="-24" width="50" height="34" fill="#000" fill-opacity="0"/></g>
    <g class="kugel" opacity="0"><g class="kr"><circle r="27" fill="#4a3424"/>${(() => { const r = zufall(31); let o = ''; for (let i = 0; i < 150; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 25, x = Math.cos(a) * d, y = Math.sin(a) * d, l = 6 + r() * 5, b = a + (r() - .5) * .8;
      o += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(b) * l).toFixed(1)} ${(Math.sin(b) * l).toFixed(1)}" stroke="${['#3a2a1e', '#6e5038', '#a88a6a', '#d8c4a8'][i % 4]}" stroke-width="1.8" stroke-linecap="round"/>`; } return o; })()}<circle r="27" fill="url(#${k}sh)" opacity=".12"/></g></g>
    <g class="igelG" transform="translate(100 150)"><g transform="scale(.86)">${igel2(k)}</g></g>
    <defs>${lin(k + 'wu', [[0, '#e8a0a0'], [1, '#c87878']], 1, 0)}${rad(k + 'sh', [[0, '#e6a65a'], [1, '#8a4a1e']], .35, .35, .7)}</defs>`;
  const ig = Q(s, '.igelG'), b1 = Q(s, '.bein1'), b2 = Q(s, '.bein2'), gef = [];
  let x = 100, ziel = null, tE = 0;
  const H = hint(ctx, 'Tippe an, was der Igel fressen soll.');
  s.querySelectorAll('.futter').forEach(f => tipp(f, () => { if (ziel || f.dataset.weg) return; ziel = f; f.dataset.weg = 1; }));
  const kug = Q(s, '.kugel'), kr = Q(s, '.kr'); let tR = -1;
  tipp(ig, () => { if (ziel || tR >= 0) return; tR = 0; hintDa(H, 'Gefahr? Der Igel rollt sich ein.'); });
  tickOn(ctx, (t, dt) => {
    if (ziel) {
      const tx = +ziel.getAttribute('transform').match(/translate\(([\d.]+)/)[1] - 80;
      if (Math.abs(tx - x) > 1) { x += Math.sign(tx - x) * Math.min(70 * dt, Math.abs(tx - x)); const sw = Math.sin(t * 16) * 2; b1.setAttribute('transform', `translate(${sw} 0)`); b2.setAttribute('transform', `translate(${-sw} 0)`); }
      else { tE += dt; ig.setAttribute('transform', `translate(${x.toFixed(1)} 150) rotate(${(Math.sin(tE * 20) * 1.2).toFixed(2)} 70 -6)`);
        if (tE > .7) { ziel.setAttribute('opacity', 0); gef.push(ziel.dataset.n); ziel = null; tE = 0; hintDa(H, gef.length === 3 ? 'Satt! Jetzt tippe den <b>Igel</b> an.' : 'Der Igel frisst: <b>' + gef.join(', ') + '</b>'); } }
    }
    if (!ziel || tE === 0) ig.setAttribute('transform', `translate(${x.toFixed(1)} 150)`);
    if (tR >= 0) { tR += dt; const z = tR < .3 ? tR / .3 : tR < 2.8 ? 1 : Math.max(0, 1 - (tR - 2.8) / .3); ig.setAttribute('opacity', z > .5 ? 0 : 1);
      kug.setAttribute('opacity', z > .5 ? 1 : 0); const roll = tR < 2.8 ? Math.sin(Math.min(tR, 2) * 1.6) * 18 : 0; kug.setAttribute('transform', `translate(${(x + 56 + roll).toFixed(1)} ${(126).toFixed(1)}) scale(${(.6 + z * .4).toFixed(2)})`); kr.setAttribute('transform', `rotate(${(roll * 3.2).toFixed(1)})`);
      if (tR > 3.1) { tR = -1; ig.setAttribute('opacity', 1); kug.setAttribute('opacity', 0); hintDa(H, gef.length ? 'Der Igel frisst: <b>' + gef.join(', ') + '</b>' : 'Tippe an, was der Igel fressen soll.'); } }
  });
  return s;
};

/* Röhrenradio aus Holz: Drehknopf antippen – der Zeiger wandert, der Sender kommt, der Wetterbericht erscheint */
ART.radio2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Ein altes Röhrenradio aus Holz. Wer den Drehknopf antippt, stellt den Sender ein, und der Wetterbericht erscheint.'); const k = s.id0;
  const r = zufall(5); const maser = Array.from({ length: 14 }, (_, i) => `<path d="M40 ${44 + i * 7}Q${120 + r() * 40} ${40 + i * 7 + r() * 6} 210 ${46 + i * 7}" stroke="#5a3214" stroke-width="${(.6 + r()).toFixed(1)}" fill="none" opacity=".35"/>`).join('');
  s.innerHTML = `<defs>${lin(k + 'wd', [[0, '#b0703c'], [.5, '#8a5028'], [1, '#5e3418']], 1, 1)}${lin(k + 'tb', [[0, '#2a3050'], [1, '#141a30']])}
    <pattern id="${k}st" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#3a2a1c"/><path d="M0 0l4 4M4 0l-4 4" stroke="#5a4430" stroke-width=".8"/></pattern>
    ${rad(k + 'sk', [[0, '#fff2c2'], [1, '#e8c070']], .5, .5, .8)}${rad(k + 'kn', [[0, '#e8d6b0'], [.6, '#a8864e'], [1, '#5e4420']], .35, .3, .7)}</defs>
    <rect width="420" height="170" fill="url(#${k}tb)"/><rect y="140" width="420" height="30" fill="#4a3424"/><path d="M0 140H420" stroke="#6a4a32" stroke-width="2"/>
    <ellipse cx="125" cy="142" rx="98" ry="6" fill="#000" opacity=".35"/>
    <path d="M30 140V58Q30 30 60 26H190Q220 30 220 58V140Z" fill="url(#${k}wd)"/>${maser}
    <path d="M36 136V60Q36 36 62 32H188Q214 36 214 60" stroke="#c88a50" stroke-width="2" fill="none" opacity=".6"/>
    <path d="M48 120V64Q48 46 70 44H120V120Z" fill="url(#${k}st)" stroke="#2a1a0e" stroke-width="2"/>
    <rect x="132" y="50" width="72" height="34" rx="4" fill="url(#${k}sk)" stroke="#5a3214" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${140 + i * 9.5} 76v-${i % 2 ? 5 : 9}" stroke="#7a4a24" stroke-width="1.2"/>`).join('')}
    <text x="140" y="62" style="font:600 7px var(--f-body);fill:#7a4a24">LW MW UKW</text>
    <path class="zeiger" d="M142 54V82" stroke="#c0392b" stroke-width="2"/>
    <g class="knopf" transform="translate(150 108)"><circle r="14" fill="url(#${k}kn)" stroke="#3a2a14" stroke-width="1.5"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -14v4" transform="rotate(${a})" stroke="#5e4420" stroke-width="1.5"/>`).join('')}<path class="mk" d="M0 -12v8" stroke="#2a1a0e" stroke-width="2.5" stroke-linecap="round"/><circle r="22" fill="#000" fill-opacity="0"/></g>
    <g transform="translate(188 108)"><circle r="10" fill="url(#${k}kn)" stroke="#3a2a14" stroke-width="1.5"/><path d="M0 -8v6" stroke="#2a1a0e" stroke-width="2" stroke-linecap="round"/></g>
    <g class="wellen" opacity="0">${[0, 1, 2].map(i => `<path d="M${232 + i * 14} ${60 - i * 6}q${10 + i * 4} ${30 + i * 6} 0 ${60 + i * 12}" stroke="#6ea0ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')}</g>
    <g class="wetter">
      <g class="w0" opacity="0" transform="translate(310 52)"><circle r="16" fill="#ffc52e"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -21v-6" transform="rotate(${a})" stroke="#ffc52e" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
      <g class="w1" opacity="0" transform="translate(360 64)"><path d="M-26 10a14 14 0 0 1 4 -27a18 18 0 0 1 34 -4a12 12 0 0 1 14 15a10 10 0 0 1 -4 16z" fill="#dfe6f6"/><path d="M-12 18l-3 9M0 18l-3 9M12 18l-3 9" stroke="#6ea0ff" stroke-width="3" stroke-linecap="round"/></g>
      <g class="w2" opacity="0" transform="translate(312 118)"><rect x="-5" y="-22" width="10" height="32" rx="5" fill="#eef2fb"/><circle cy="14" r="9" fill="#e0533c"/><rect x="-2" y="-6" width="4" height="20" fill="#e0533c"/><text x="18" y="10" style="font:700 22px var(--f-display);fill:#eef2fb">12 °C</text></g>
    </g>
    <g class="noten">${[0, 1, 2, 3, 4].map(i => `<g class="note" opacity="0"><ellipse rx="5.5" ry="4" transform="rotate(-20)" fill="${i % 2 ? '#ffc52e' : '#7fd0ff'}"/><path d="M5 -1V-20${i % 2 ? 'l9 4' : ''}" stroke="${i % 2 ? '#ffc52e' : '#7fd0ff'}" stroke-width="2" fill="none"/></g>`).join('')}</g>`;
  const z = Q(s, '.zeiger'), kn = Q(s, '.knopf'), mk = Q(s, '.mk'), we = Q(s, '.wellen'), w = [0, 1, 2].map(i => Q(s, '.w' + i));
  let tK = -1, sn = -1, z0 = 0, z1 = 0, r0 = 0; const ZP = [44, 14, 62], H = hint(ctx, 'Dreh am <b>Knopf</b>: Tippe ihn an.'), B = blase(s), no = [...s.querySelectorAll('.note')], ra = s.children[0];
  tipp(kn, () => { z0 = z0 + (z1 - z0) * ease(Math.max(0, tK) / 1.2); r0 = sn * 130; sn = (sn + 1) % 3; z1 = ZP[sn]; tK = 0; w.forEach(g => g.setAttribute('opacity', 0)); B.weg(); hintDa(H, 'Rauschen …'); });
  tickOn(ctx, (t, dt) => {
    if (tK < 0) return; tK += dt;
    const p = ease(tK / 1.2); z.setAttribute('transform', `translate(${lerp(z0, z1, p).toFixed(1)} 0)`); mk.setAttribute('transform', `rotate(${(r0 + p * 130).toFixed(0)})`);
    we.setAttribute('opacity', tK > 1.2 ? (.5 + .5 * Math.sin(t * 6)).toFixed(2) : 0);
    w.forEach((g, i) => g.setAttribute('opacity', sn === 0 && tK > 1.4 + i * .5 ? 1 : 0));
    no.forEach((n, i) => { const q = (t * .45 + i * .2) % 1; n.setAttribute('opacity', sn === 1 && tK > 1.2 ? (Math.sin(q * Math.PI)).toFixed(2) : 0);
      n.setAttribute('transform', `translate(${(84 + q * 300).toFixed(1)} ${(80 - q * 50 + Math.sin(q * 12 + i) * 12).toFixed(1)}) rotate(${(Math.sin(t * 6 + i) * 15).toFixed(0)})`); });
    if (tK > 2.6 && tK < 2.7) hintDa(H, ['Morgen: Sonne und Wolken, etwas Regen, 12 Grad.', 'Musik! Dreh weiter.', 'Märchenstunde! Dreh weiter.'][sn]);
    if (sn === 2 && tK > 1.3) B.sag(236, 50, 'Es war einmal ein König …', 228, 80);
  });
  return s;
};

/* Märchenschloss bei Nacht, naturnah: Mauerwerk, runde Türme mit Schieferdach, Tannenwald, Mond mit Hof; Fenster zum Anknipsen */
ART.schloss2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Ein Märchenschloss aus Stein bei Nacht auf einem Hügel, davor Tannen. Die Fenster lassen sich antippen und leuchten dann.'); const k = s.id0;
  const r = zufall(3);
  const tanne = (x, y, h, c) => `<path d="M${x} ${y - h}L${x - h * .32} ${y - h * .45}H${x - h * .18}L${x - h * .42} ${y}H${x + h * .42}L${x + h * .18} ${y - h * .45}H${x + h * .32}Z" fill="${c}"/>`;
  const turm = (x, w, y, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${k}tu)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${k}mw)" opacity=".5"/>
    <path d="M${x - 4} ${y}L${x + w / 2} ${y - w * 1.25}L${x + w + 4} ${y}Z" fill="url(#${k}da)"/><path d="M${x + w / 2} ${y - w * 1.25}v-12" stroke="#c9b8a6" stroke-width="1.5"/>
    <path class="fahne" d="M${x + w / 2} ${y - w * 1.25 - 12}l14 4l-14 4z" fill="#c0392b"/>`;
  const fenster = [[164, 118], [188, 118], [212, 118], [236, 118], [126, 74], [278, 74], [126, 104], [278, 104], [201, 64]];
  s.innerHTML = `<defs>${lin(k + 'hi', [[0, '#0b1230'], [.7, '#1d2b5e'], [1, '#2c3a6e']])}${lin(k + 'tu', [[0, '#3c4260'], [.45, '#7c8098'], [1, '#41465e']], 1, 0)}${lin(k + 'wa', [[0, '#5a6078'], [1, '#3a3f56']])}
    ${lin(k + 'da', [[0, '#2a2f4a'], [.5, '#4a5070'], [1, '#22263c']], 1, 0)}${rad(k + 'mh', [[0, '#fff6d8', .9], [.25, '#f4e3b2', .35], [1, '#f4e3b2', 0]])}${rad(k + 'li', [[0, '#ffe9a8'], [.5, '#ffb347', .5], [1, '#ff8a3c', 0]])}
    <pattern id="${k}mw" width="16" height="9" patternUnits="userSpaceOnUse"><path d="M0 8.5H16M8 0V9M0 4H16" stroke="#1e2236" stroke-width=".8" fill="none"/><path d="M0 0V4M16 4V9" stroke="#1e2236" stroke-width=".8"/></pattern></defs>
    <rect width="420" height="170" fill="url(#${k}hi)"/>${sterne(46, 420, 90, 17)}
    <circle cx="352" cy="36" r="46" fill="url(#${k}mh)"/><circle cx="352" cy="36" r="15" fill="#f6ecc8"/><circle cx="347" cy="32" r="3" fill="#e2d6aa"/><circle cx="356" cy="42" r="2.2" fill="#e2d6aa"/>
    <path d="M0 170V138Q90 120 210 128T420 136V170Z" fill="#15233a"/>
    <rect x="150" y="96" width="120" height="50" fill="url(#${k}wa)"/><rect x="150" y="96" width="120" height="50" fill="url(#${k}mw)" opacity=".6"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${150 + i * 12.5}" y="90" width="7" height="7" fill="url(#${k}wa)"/>`).join('')}
    ${turm(112, 28, 62, 84)}${turm(264, 28, 62, 84)}${turm(190, 30, 50, 46)}
    <path d="M196 146V128a14 14 0 0 1 28 0V146Z" fill="#2a1a10"/><path d="M210 114V146" stroke="#4a3020" stroke-width="1.2"/><circle cx="215" cy="134" r="1.2" fill="#c9a24a"/>
    <path d="M180 170Q200 150 210 146H212Q222 150 240 170Z" fill="#3a3f56" opacity=".7"/>
    ${fenster.map(([x, y], i) => `<g class="fe" data-i="${i}"><circle cx="${x + 4}" cy="${y + 5}" r="14" fill="url(#${k}li)" opacity="0"/><path d="M${x} ${y + 11}V${y + 4}a4 4 0 0 1 8 0V${y + 11}Z" fill="#141a30" stroke="#2a2f45" stroke-width="1"/><rect x="${x - 7}" y="${y - 6}" width="22" height="24" fill="#000" fill-opacity="0"/></g>`).join('')}
    ${[[22, 170, 46], [56, 170, 60], [92, 170, 40], [330, 170, 52], [368, 170, 64], [404, 170, 44]].map(([x, y, h], i) => tanne(x, y, h, i % 2 ? '#0e1a2c' : '#13223a')).join('')}
    <g class="schnuppe" opacity="0"><path d="M0 0L-60 -18" stroke="#fff6d8" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M0 0L-30 -9" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle r="2.6" fill="#fff"/></g>
    ${[[126, 30, '#ffc52e'], [210, 18, '#ff6f9f'], [292, 30, '#6ea0ff']].map(([x, y, c]) => `<g class="fw" opacity="0" transform="translate(${x} ${y})">${Array.from({ length: 14 }, (_, i) => `<path d="M0 0L${(Math.cos(i / 14 * 6.283) * 20).toFixed(1)} ${(Math.sin(i / 14 * 6.283) * 20).toFixed(1)}" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="${(Math.cos(i / 14 * 6.283) * 23).toFixed(1)}" cy="${(Math.sin(i / 14 * 6.283) * 23).toFixed(1)}" r="1.6" fill="#fff"/>`).join('')}</g>`).join('')}
    <circle class="mond" cx="352" cy="36" r="30" fill="#000" fill-opacity="0"/>`;
  const st = [...s.querySelectorAll('circle[fill="#eef2fb"]')], fl = [...s.querySelectorAll('.fahne')], fe = [...s.querySelectorAll('.fe')];
  const H = hint(ctx, 'Tippe die <b>Fenster</b> an.', 'unten lo'), sn = Q(s, '.schnuppe'), fw = [...s.querySelectorAll('.fw')]; let tS = 9, tF = -1;
  tipp(Q(s, '.mond'), () => { tS = 0; hintDa(H, 'Sternschnuppe! Wünsch dir was.'); });
  fe.forEach(g => tipp(g, () => { const an = g.dataset.an !== '1'; g.dataset.an = an ? '1' : '0'; g.children[0].setAttribute('opacity', an ? .9 : 0); g.children[1].setAttribute('fill', an ? '#ffd27a' : '#141a30');
    const alle = fe.every(x => x.dataset.an === '1'); if (alle) tF = 0; hintDa(H, alle ? 'Fest im Schloss!' : 'Tippe die <b>Fenster</b> an.'); }));
  tickOn(ctx, (t, dt) => {
    tS += dt; if (tS < 1.2) { const p = tS / 1.2; sn.setAttribute('opacity', Math.sin(p * Math.PI).toFixed(2)); sn.setAttribute('transform', `translate(${(300 - p * 220).toFixed(1)} ${(14 + p * 50).toFixed(1)}) rotate(180)`); } else sn.setAttribute('opacity', 0);
    if (tF >= 0) { tF += dt; fw.forEach((f, i) => { const q = ((tF - i * .5) % 2) / 1.2; const on = tF - i * .5 > 0 && q <= 1; f.setAttribute('opacity', on ? (1 - q).toFixed(2) : 0);
      f.setAttribute('transform', `translate(${[126, 210, 292][i]} ${[30, 18, 30][i]}) scale(${on ? (.2 + q).toFixed(2) : 0})`); }); if (tF > 8) { tF = -1; fw.forEach(f => f.setAttribute('opacity', 0)); } }
    if (RUHIG) return; st.forEach((c, i) => c.setAttribute('opacity', (.3 + .7 * Math.abs(Math.sin(t * (.5 + (i % 6) * .21) + i))).toFixed(2)));
    fl.forEach((f, i) => { f.style.transformBox = 'fill-box'; f.style.transformOrigin = 'left center'; f.style.transform = `skewY(${(Math.sin(t * 5 + i) * 8).toFixed(1)}deg) scaleX(${(1 + Math.sin(t * 3 + i) * .08).toFixed(2)})`; });
    st.forEach((c, i) => c.setAttribute('opacity', (.3 + .7 * Math.abs(Math.sin(t * (.5 + (i % 6) * .21) + i))).toFixed(2))); });
  return s;
};

/* Gedichtblatt zum Zählen (als Text, damit es auch am Handy lesbar und antippbar bleibt): Tippe jeden Vers an – er bekommt seine Nummer */
ART.gedicht2 = ctx => {
  const V = ['Der Schnee fällt leise auf das Land,', 'er deckt das Dach, den Zaun, die Wand.', 'Die Amsel sitzt im kahlen Baum,', 'man hört von ihr den Atem kaum.', 'Am Fenster glänzt ein Eiskristall,', 'im Ofen knackt das Holz,', 'es klingt wie leiser Glockenhall,', 'der Kater schnurrt voll Stolz.'];
  const d = txt(ctx, '<h4>Winterabend</h4>' + [0, 1].map(st => `<p class="stro s${st}">` + V.slice(st * 4, st * 4 + 4).map((v, i) => `<span class="vz" data-i="${st * 4 + i}"><b class="nr"></b>${v}</span>`).join('') + '</p>').join(''), 'poem zaehl');
  let n = 0; const H = null;
  d.querySelectorAll('.vz').forEach(sp => tipp(sp, () => { if (sp.classList.contains('on')) return; sp.classList.add('on'); sp.querySelector('.nr').textContent = ++n;
    if (n === 8) { d.classList.add('fertig'); const sw = el('div', { class: 'schnee' }); for (let i = 0; i < 14; i++) sw.append(el('i', { style: `left:${(i * 37) % 100}%;animation-delay:${(-(i * 0.71) % 6).toFixed(2)}s;animation-duration:${(5 + (i % 5)).toFixed(1)}s;font-size:${(.5 + (i % 4) * .2).toFixed(1)}rem`, html: '❄' })); d.append(sw); if (H) H.innerHTML = '8 Verse in 2 Strophen.'; } }));
  return null;
};

/* Haus und Maus, naturnah: Putzhaus mit Ziegeldach und rauchendem Schornstein, Feldmaus; Maus antippen: sie huscht ins Haus, der Reim leuchtet */
function maus2(k) {
  return `<g class="maus"><path class="schw" d="M-14 -2Q-34 2 -40 -8Q-44 -14 -50 -12" stroke="#c9a6a0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M-16 0Q-18 -16 0 -18Q14 -18 20 -8L26 -4Q28 0 22 0Z" fill="url(#${k}mf)"/><path d="M-8 -2Q2 -6 14 -3" stroke="#d8ccbc" stroke-width="3" fill="none" opacity=".6"/>
    <ellipse cx="8" cy="-17" rx="6" ry="7" fill="#9a8a7e"/><ellipse cx="8" cy="-17" rx="3.6" ry="4.6" fill="#e8a6a6"/>
    <circle cx="17" cy="-10" r="2" fill="#120e0c"/><circle cx="17.6" cy="-10.6" r=".6" fill="#fff"/><circle cx="27" cy="-5" r="1.8" fill="#d68080"/>
    <path d="M26 -5l10 -3M26 -4l10 1M26 -4l9 4" stroke="#e8e2d8" stroke-width=".6"/><path d="M-6 0v2M10 0v2" stroke="#e8a6a6" stroke-width="2" stroke-linecap="round"/></g>`;
}
ART.hausmaus2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Ein Haus mit Ziegeldach und eine Feldmaus davor. Daneben die Wörter Haus und Maus. Die Maus lässt sich antippen.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'hi', [[0, '#5d7fb8'], [1, '#a9c1e0']])}${lin(k + 'pu', [[0, '#f1e3c6'], [1, '#d8c49e']], 1, 0)}${lin(k + 'mf', [[0, '#a89482'], [1, '#6e5c4e']])}
    <pattern id="${k}zi" width="12" height="7" patternUnits="userSpaceOnUse"><rect width="12" height="7" fill="#a8432e"/><path d="M0 6.5H12M6 0V7" stroke="#7a2c1e" stroke-width="1"/><path d="M1 2h4" stroke="#c86a4e" stroke-width="1"/></pattern></defs>
    <rect width="420" height="170" fill="url(#${k}hi)"/><ellipse cx="80" cy="30" rx="40" ry="9" fill="#fff" opacity=".5"/><ellipse cx="300" cy="22" rx="56" ry="10" fill="#fff" opacity=".45"/>
    <path d="M0 138Q120 128 240 134T420 132V170H0Z" fill="#5f9a46"/><path d="M0 150Q200 142 420 150V170H0Z" fill="#4f8a3a"/>
    <rect x="150" y="30" width="16" height="30" fill="#8a4a36"/><g class="rauch">${[0, 1, 2].map(i => `<circle cx="158" cy="${24 - i * 10}" r="${5 + i * 2}" fill="#e8ecf4" opacity="${.7 - i * .2}"/>`).join('')}</g>
    <path d="M60 142V84H190V142Z" fill="url(#${k}pu)"/><path d="M48 86L125 28L202 86Z" fill="url(#${k}zi)"/><path d="M48 86L125 28L202 86" stroke="#5a2014" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <rect x="76" y="96" width="30" height="26" fill="#cfe2f4" stroke="#6b4a32" stroke-width="3"/><path d="M91 96v26M76 109h30" stroke="#6b4a32" stroke-width="2"/><path d="M78 98q6 10 0 22" fill="#e8b4b4" opacity=".8"/>
    <path d="M136 142V104a13 13 0 0 1 26 0V142Z" fill="#6b4224"/><path d="M149 92V142" stroke="#4a2a14" stroke-width="1.2"/><circle cx="156" cy="122" r="1.8" fill="#d8b04a"/>
    <path d="M140 142a5 5 0 0 1 10 0Z" fill="#1a120c"/>
    <rect class="licht" x="77.5" y="97.5" width="27" height="23" fill="#ffd27a" opacity="0"/>
    <g style="clip-path:inset(0)"><svg x="77" y="97" width="28" height="24" overflow="hidden"><g class="fm" opacity="0" transform="translate(14 30)"><circle cx="-7" cy="-9" r="5" fill="#9a8a7e"/><circle cx="7" cy="-9" r="5" fill="#9a8a7e"/><circle cx="-7" cy="-9" r="2.8" fill="#e8a6a6"/><circle cx="7" cy="-9" r="2.8" fill="#e8a6a6"/>
      <ellipse cy="0" rx="9" ry="8" fill="#8a7868"/><circle cx="-3.4" cy="-1" r="1.6" fill="#120e0c"/><circle cx="3.4" cy="-1" r="1.6" fill="#120e0c"/><circle cy="4" r="1.6" fill="#d68080"/><path d="M2 4l9 -2M2 5l9 2M-2 4l-9 -2M-2 5l-9 2" stroke="#e8e2d8" stroke-width=".5"/><rect x="-14" y="-16" width="28" height="26" fill="#000" fill-opacity="0"/></g></svg></g>
    <g class="kaminClip"><svg x="140" y="0" width="36" height="30" overflow="hidden"><g class="km" opacity="0" transform="translate(18 40)"><circle cx="-7" cy="-9" r="5" fill="#9a8a7e"/><circle cx="7" cy="-9" r="5" fill="#9a8a7e"/><circle cx="-7" cy="-9" r="2.8" fill="#e8a6a6"/><circle cx="7" cy="-9" r="2.8" fill="#e8a6a6"/>
      <ellipse cy="0" rx="9" ry="8" fill="#8a7868"/><circle cx="-3.4" cy="-1" r="1.6" fill="#120e0c"/><circle cx="3.4" cy="-1" r="1.6" fill="#120e0c"/><circle cy="4" r="1.6" fill="#d68080"/><path d="M2 4l9 -2M2 5l9 2M-2 4l-9 -2M-2 5l-9 2" stroke="#e8e2d8" stroke-width=".5"/><rect x="-14" y="-16" width="28" height="26" fill="#000" fill-opacity="0"/></g></svg></g>
    <g class="mausG" transform="translate(236 146)"><g transform="scale(1.35)">${maus2(k)}</g><rect x="-70" y="-34" width="110" height="40" fill="#000" fill-opacity="0"/></g>
    <g class="wo"><text x="290" y="76" style="font:700 44px var(--f-display);fill:#14204a">H<tspan class="e1" fill="#14204a">aus</tspan></text>
    <text x="290" y="126" style="font:700 44px var(--f-display);fill:#14204a">M<tspan class="e2" fill="#14204a">aus</tspan></text></g>`;
  const m = Q(s, '.mausG'), e = [Q(s, '.e1'), Q(s, '.e2')], ra = Q(s, '.rauch'), sch = Q(s, '.schw');
  let tM = -1, tP = -1, tK = -1; const H = hint(ctx, 'Tippe die <b>Maus</b> an.', 'ro'), B = blase(s), li = Q(s, '.licht'), fm = Q(s, '.fm'), km = Q(s, '.km');
  tipp(m, () => { if (tM < 0) tM = 0; });
  tipp(fm, () => { if (tP > 1.2 && tK < 0) { tK = 0; B.weg(); } });
  tickOn(ctx, (t, dt) => {
    if (!RUHIG) { ra.setAttribute('transform', `translate(${(Math.sin(t) * 3).toFixed(1)} ${(-(t * 6) % 12).toFixed(1)})`); sch.setAttribute('transform', `rotate(${(Math.sin(t * 3) * 6).toFixed(1)} -14 -2)`); }
    if (tM >= 0) { tM += dt; const p = ease(tM / 1.1), x = 236 - p * 91; m.setAttribute('transform', `translate(${x.toFixed(1)} ${146 - Math.abs(Math.sin(tM * 14)) * 2}) scale(${-1} 1)`);
      if (tM > 1.1) { m.setAttribute('opacity', 0); e.forEach(x => x.setAttribute('fill', '#ffc52e')); if (H) H.innerHTML = 'H<b>aus</b> – M<b>aus</b>: ein Reim!'; tM = -2; tP = 0; } }
    if (tP >= 0) { tP += dt; li.setAttribute('opacity', tP > .5 ? .85 : 0); const u = ease((tP - .9) / .4); fm.setAttribute('opacity', tP > .9 && tK < 0 ? 1 : 0); fm.setAttribute('transform', `translate(14 ${(30 - u * 16).toFixed(1)})`);
      if (tP > 1.4 && tP < 3.6 && tK < 0) B.sag(16, 46, 'Piep! Mein Haus!', 91, 104); else if (tK < 0 && tP >= 3.6 && tP < 3.7) { B.weg(); hintDa(H, 'Tippe die Maus im <b>Fenster</b>.'); } }
    if (tK >= 0) { tK += dt; const u = tK < .6 ? 0 : tK < 1 ? ease((tK - .6) / .4) : tK < 3.2 ? 1 : 1 - ease((tK - 3.2) / .4); km.setAttribute('opacity', u > 0 ? 1 : 0); km.setAttribute('transform', `translate(18 ${(40 - u * 22).toFixed(1)})`);
      if (tK > 1 && tK < 3.2) B.sag(184, 8, 'Hallo! Hier oben!', 162, 18); if (tK >= 3.2 && tK < 3.3) B.weg(); if (tK > 3.7) { tK = -1; hintDa(H, 'H<b>aus</b> – M<b>aus</b>: ein Reim!'); } }
  });
  return s;
};

/* Ofen und Glocke, naturnah: gusseiserner Ofen mit Sichtfenster und flackerndem Feuer, Bronzeglocke zum Antippen */
ART.vergleich2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Ein gusseiserner Ofen mit Holzfeuer, daneben eine Bronzeglocke. Die Glocke lässt sich antippen.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'wa', [[0, '#2a2236'], [1, '#1a1626']])}${lin(k + 'ei', [[0, '#3c3f4c'], [.5, '#5a5e6e'], [1, '#2a2c36']], 1, 0)}${rad(k + 'fe', [[0, '#fff2b0'], [.4, '#ffb347'], [.8, '#e0532c'], [1, '#7a1e10', 0]], .5, .7, .7)}
    ${rad(k + 'gl', [[0, '#ffd27a', .7], [1, '#ff8a3c', 0]])}${rad(k + 'ka', [[0, '#f0a860'], [1, '#b8642a']], .4, .3, .8)}${lin(k + 'br', [[0, '#7a5420'], [.35, '#e8c070'], [.55, '#c8963e'], [1, '#6a4418']], 1, 0)}</defs>
    <rect width="420" height="170" fill="url(#${k}wa)"/><rect y="146" width="420" height="24" fill="#3a2a20"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 56} 146v24" stroke="#2a1c14"/>`).join('')}
    <circle class="schein" cx="100" cy="104" r="80" fill="url(#${k}gl)"/>
    <rect x="88" y="0" width="22" height="40" fill="url(#${k}ei)"/><rect x="40" y="36" width="120" height="14" rx="4" fill="url(#${k}ei)"/>
    <rect x="46" y="50" width="108" height="92" rx="6" fill="url(#${k}ei)"/><rect x="50" y="138" width="10" height="10" fill="#2a2c36"/><rect x="140" y="138" width="10" height="10" fill="#2a2c36"/>
    <rect x="62" y="66" width="76" height="56" rx="10" fill="#120c0a" stroke="#7a7e8e" stroke-width="3"/>
    <g class="feuer"><path d="M70 116h60l-4 -6h-52z" fill="#3a2014"/><path d="M72 112l52 -8M76 104l46 8" stroke="#6b4224" stroke-width="7" stroke-linecap="round"/><path d="M72 112l52 -8M76 104l46 8" stroke="#8a5a34" stroke-width="2" stroke-linecap="round"/>
      <path class="fl" d="M100 108C86 100 88 84 96 74C96 84 102 86 104 80C108 88 116 92 110 104C108 108 104 110 100 108Z" fill="url(#${k}fe)"/>
      <path class="fl2" d="M86 108C80 102 82 94 86 88C88 96 92 98 94 104Z" fill="url(#${k}fe)"/><path class="fl3" d="M116 108C122 102 120 94 116 88C114 96 110 98 108 104Z" fill="url(#${k}fe)"/></g>
    <g class="funken">${[0, 1, 2, 3].map(i => `<circle cx="${90 + i * 7}" cy="80" r="1.2" fill="#ffd27a"/>`).join('')}</g>
    <text x="214" y="96" style="font:700 30px var(--f-display);fill:#ffc52e;text-anchor:middle">wie</text>
    <g class="glocke" transform="translate(322 44)"><path d="M-6 -30h12v8h-12z" fill="#5a4a3a"/><path d="M0 -22v6" stroke="#5a4a3a" stroke-width="3"/>
      <g class="sw"><path d="M-36 66Q-34 0 0 -14Q34 0 36 66Z" fill="url(#${k}br)"/><path d="M-42 66H42" stroke="#8a6224" stroke-width="7" stroke-linecap="round"/><path d="M-26 50Q0 44 26 50" stroke="#f4d690" stroke-width="2" fill="none" opacity=".6"/><circle class="kl" cy="76" r="7" fill="#6a4418"/></g>
      <rect x="-50" y="-34" width="100" height="120" fill="#000" fill-opacity="0"/></g>
    <g class="kater" transform="translate(218 152)"><path class="kschw" d="M22 6Q36 4 34 -6Q32 -12 26 -10" stroke="#c87a3a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g class="kb"><ellipse rx="28" ry="13" fill="url(#${k}ka)"/>${[-14, -6, 2, 10].map(x => `<path d="M${x} -12q3 6 0 12" stroke="#a85a24" stroke-width="2.4" fill="none" opacity=".7"/>`).join('')}</g>
      <g class="kk" transform="translate(-24 -4)"><path d="M-10 -6l2 -12l7 7zM6 -8l5 -11l3 12z" fill="#c87a3a"/><path d="M-8 -8l1.5 -6l3 3.5z" fill="#e8a6a6"/><ellipse rx="13" ry="10.5" fill="url(#${k}ka)"/>
        <path class="aug" d="M-7 -1q3 2 6 0M2 -1q3 2 6 0" stroke="#3a2010" stroke-width="1.4" fill="none"/><path d="M0 3l-1.6 -1.4h3.2z" fill="#d68080"/><path d="M1 4l11 -1M1 5l11 2M-1 4l-11 -1M-1 5l-11 2" stroke="#f4efe6" stroke-width=".5"/></g>
      <rect x="-42" y="-24" width="80" height="38" fill="#000" fill-opacity="0"/></g>
    <g class="rrr" opacity="0">${[0, 1, 2].map(i => `<text class="r" x="178" y="132" style="font:700 ${13 + i * 2}px var(--f-display);fill:#ffc52e">rrr</text>`).join('')}</g>
    <g class="wellen" opacity="0">${[0, 1, 2].map(i => `<path d="M${370 + i * 12} ${80 - i * 8}q${8 + i * 3} ${22 + i * 8} 0 ${44 + i * 16}" stroke="#e8c070" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const fl = ['.fl', '.fl2', '.fl3'].map(x => Q(s, x)), sch = Q(s, '.schein'), fu = [...s.querySelectorAll('.funken circle')], gl = Q(s, '.glocke'), sw = Q(s, '.sw'), we = Q(s, '.wellen');
  let tB = 9, tC = 9; tipp(gl, () => { tB = 0; }); const H = hint(ctx, 'Tippe die <b>Glocke</b> an – oder den Kater.');
  const kb = Q(s, '.kb'), kk = Q(s, '.kk'), rr = [...s.querySelectorAll('.r')], rg = Q(s, '.rrr');
  tipp(Q(s, '.kater'), () => { tC = 0; hintDa(H, 'Der Kater schnurrt voll Stolz.'); });
  tickOn(ctx, (t, dt) => {
    if (!RUHIG) { fl.forEach((f, i) => { const sc = 1 + Math.sin(t * (11 + i * 3) + i) * .08 + Math.sin(t * 6.3 + i) * .05; f.setAttribute('transform', `translate(100 110) scale(${(1 + Math.sin(t * 9 + i) * .03).toFixed(3)} ${sc.toFixed(3)}) translate(-100 -110)`); });
      sch.setAttribute('opacity', (.75 + Math.sin(t * 8) * .12 + Math.sin(t * 13) * .08).toFixed(2));
      fu.forEach((c, i) => { const p = ((t * .8 + i * .27) % 1); c.setAttribute('cy', (96 - p * 40).toFixed(1)); c.setAttribute('cx', (90 + i * 7 + Math.sin(p * 9 + i) * 4).toFixed(1)); c.setAttribute('opacity', (1 - p).toFixed(2)); }); }
    tB += dt; const a = tB < 3.5 ? Math.sin(tB * 8) * 20 * Math.exp(-tB * 1) : 0; sw.setAttribute('transform', `rotate(${a.toFixed(2)} 0 -16)`); we.setAttribute('opacity', tB < 2.5 ? (.5 + .5 * Math.sin(tB * 16)).toFixed(2) : 0);
    if (tB < .05) hintDa(H, 'Das Holz knackt <b>wie</b> leiser Glockenhall.');
    tC += dt; const atm = RUHIG ? 1 : 1 + Math.sin(t * (tC < 4 ? 9 : 2.2)) * (tC < 4 ? .05 : .03); kb.setAttribute('transform', `scale(1 ${atm.toFixed(3)})`);
    kk.setAttribute('transform', `translate(-24 ${(-4 - (atm - 1) * 40).toFixed(1)}) rotate(${tC < 4 ? (Math.sin(tC * 3) * 6).toFixed(1) : 0})`);
    rg.setAttribute('opacity', tC < 4 ? 1 : 0); rr.forEach((r, i) => { const q = ((tC * .7 + i * .33) % 1); r.setAttribute('opacity', (1 - q).toFixed(2)); r.setAttribute('transform', `translate(${(-q * 26 + Math.sin(q * 6 + i) * 4).toFixed(1)} ${(-q * 34).toFixed(1)})`); });
  });
  return s;
};

/* Suchmaschine auf dem Tablet: „Suchen“ antippen – die Stichwörter werden getippt, Treffer erscheinen */
ART.suche2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Ein Tablet mit einer Suchmaschine. Wer auf Suchen tippt, sieht die Stichwörter Igel Winterschlaf und die Treffer.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'ge', [[0, '#3a3f4e'], [1, '#16181f']], 1, 1)}${lin(k + 'ti', [[0, '#3a2c22'], [1, '#2a1f18']])}</defs>
    <rect width="420" height="170" fill="url(#${k}ti)"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${20 + i * 28}Q210 ${14 + i * 28} 420 ${22 + i * 28}" stroke="#4a382a" stroke-width="1" fill="none" opacity=".6"/>`).join('')}
    <rect x="54" y="10" width="312" height="156" rx="16" fill="#000" opacity=".4" transform="translate(4 4)"/>
    <rect x="54" y="10" width="312" height="156" rx="16" fill="url(#${k}ge)"/><rect x="66" y="22" width="288" height="132" rx="6" fill="#f6f8fc"/><circle cx="210" cy="16" r="2" fill="#5a5e6e"/>
    <text x="210" y="46" style="font:700 15px var(--f-body);fill:#4a6ad0;text-anchor:middle;letter-spacing:.02em">Suche</text>
    <rect x="86" y="54" width="200" height="24" rx="12" fill="#fff" stroke="#9aa7c7" stroke-width="1.5"/><text class="feld" x="98" y="71" style="font:500 13px var(--f-body);fill:#1b2033"></text><rect class="cur" x="98" y="59" width="1.5" height="14" fill="#1b2033"/>
    <g class="los"><rect x="292" y="54" width="52" height="24" rx="12" fill="#4a6ad0"/><text x="318" y="71" style="font:700 12px var(--f-body);fill:#fff;text-anchor:middle">Suchen</text><rect x="286" y="48" width="64" height="36" fill="#000" fill-opacity="0"/></g>
    <g class="tr" opacity="0"><text x="86" y="98" style="font:600 12px var(--f-body);fill:#2f4fc0">Igel: So überwintern sie im Laubhaufen</text><path d="M86 106h170M86 114h150" stroke="#b8c0d4" stroke-width="3" stroke-linecap="round"/>
      <text x="86" y="134" style="font:600 12px var(--f-body);fill:#2f4fc0">Winterschlaf: Wie lange schläft ein Igel?</text><path d="M86 142h160" stroke="#b8c0d4" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(320 128) scale(.42)">${igel2(k)}</g><ellipse cx="320" cy="130" rx="30" ry="5" fill="#d89a3a" opacity=".7"/><g class="zz">${[0, 1, 2].map(i => `<text x="340" y="112" style="font:700 ${9 + i * 3}px var(--f-display);fill:#4a6ad0">z</text>`).join('')}</g></g>
    <defs>${igelDefs(k)}</defs>`;
  const zz = [...s.querySelectorAll('.zz text')], feld = Q(s, '.feld'), cur = Q(s, '.cur'), tr = Q(s, '.tr'), los = Q(s, '.los'); const W = 'Igel Winterschlaf';
  let tS = -1; const H = hint(ctx, 'Tippe auf <b>Suchen</b>.'); tipp(los, () => { tS = 0; tr.setAttribute('opacity', 0); });
  tickOn(ctx, (t, dt) => {
    cur.setAttribute('opacity', (t % 1) < .5 ? 1 : 0);
    if (tS < 0) return; tS += dt; const n = Math.min(W.length, Math.floor(tS * 12)); feld.textContent = W.slice(0, n); cur.setAttribute('x', 98 + n * 7.1);
    if (tS > W.length / 12 + .4) { tr.setAttribute('opacity', 1); if (H) H.innerHTML = 'Zwei Stichwörter genügen.';
      zz.forEach((z, i) => { const q = (t * .5 + i * .33) % 1; z.setAttribute('opacity', (1 - q).toFixed(2)); z.setAttribute('transform', `translate(${(q * 14).toFixed(1)} ${(-q * 26).toFixed(1)})`); }); }
  });
  return s;
};

/* Vier Fabeltiere als Bildnisse, naturnah; antippen: jedes Tier bewegt sich */
ART.fabeltiere2 = ctx => {
  const s = svgEl(ctx, 420, 156, 'Vier Fabeltiere im Bildnis: Fuchs, Löwe, Ameise und Lamm. Jedes lässt sich antippen.'); const k = s.id0;
  const r = zufall(21);
  const mahne = Array.from({ length: 34 }, (_, i) => { const a = i / 34 * 6.283, l = 30 + r() * 8; return `<path d="M0 0L${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}" stroke="${i % 2 ? '#8a5520' : '#b87a30'}" stroke-width="${(7 + r() * 3).toFixed(1)}" stroke-linecap="round"/>`; }).join('');
  const wolle = Array.from({ length: 22 }, () => { const a = r() * 6.283, d = 10 + r() * 14; return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d * .85 - 2).toFixed(1)}" r="${(7 + r() * 4).toFixed(1)}" fill="url(#${k}wo)"/>`; }).join('');
  s.innerHTML = `<defs>${rad(k + 'bg', [[0, '#25336a'], [1, '#0c0640']])}${lin(k + 'fx', [[0, '#f0924e'], [1, '#b8501e']], 1, 1)}${rad(k + 'lw', [[0, '#e8c07a'], [1, '#b8863e']], .5, .4, .6)}
    ${rad(k + 'wo', [[0, '#ffffff'], [.6, '#ece4d6'], [1, '#c8bca8']], .35, .3, .7)}${lin(k + 'am', [[0, '#7a2e1a'], [.5, '#4a1a10'], [1, '#2a0e08']])}</defs>
    ${[0, 1, 2, 3].map(i => `<circle cx="${57 + i * 102}" cy="64" r="50" fill="url(#${k}bg)" stroke="#c9a24a" stroke-width="3"/><circle cx="${57 + i * 102}" cy="64" r="45" fill="none" stroke="#c9a24a" stroke-width="1" opacity=".5"/>`).join('')}
    <g class="t0" transform="translate(57 66)"><g class="ohr"><path d="M-26 -16L-30 -44L-10 -26Z" fill="#b8501e"/><path d="M-24 -20L-27 -38L-14 -26Z" fill="#241812"/></g><path d="M26 -16L30 -44L10 -26Z" fill="#b8501e"/><path d="M24 -20L27 -38L14 -26Z" fill="#241812"/>
      <path d="M-30 -14Q0 -36 30 -14Q30 10 0 34Q-30 10 -30 -14Z" fill="url(#${k}fx)"/><path d="M-30 -6Q-16 6 -4 6L0 34Q-24 16 -30 -6ZM30 -6Q16 6 4 6L0 34Q24 16 30 -6Z" fill="#f6f0e6"/>
      <ellipse cx="0" cy="30" rx="5" ry="4" fill="#14100c"/><path d="M-16 -6q5 -4 10 0q-5 3 -10 0ZM6 -6q5 -4 10 0q-5 3 -10 0Z" fill="#e3a12a"/><circle cx="-11" cy="-6" r="1.6" fill="#14100c"/><circle cx="11" cy="-6" r="1.6" fill="#14100c"/></g>
    <g class="t1" transform="translate(159 64)"><g class="mh">${mahne}</g><circle r="24" fill="url(#${k}lw)"/><ellipse cy="10" rx="13" ry="10" fill="#f0d8a8"/><path d="M-6 4h12l-6 7z" fill="#4a2a1a"/><path d="M0 11q-5 6 -10 4M0 11q5 6 10 4" stroke="#4a2a1a" stroke-width="1.6" fill="none"/>
      <circle cx="-9" cy="-6" r="2.6" fill="#3a2410"/><circle cx="9" cy="-6" r="2.6" fill="#3a2410"/><circle cx="-18" cy="-22" r="6" fill="#b8863e"/><circle cx="18" cy="-22" r="6" fill="#b8863e"/></g>
    <g class="t2" transform="translate(261 72)"><g class="am"><path d="M-30 -26q20 -18 40 -6q-14 16 -40 6z" fill="#4f9a3e"/><path d="M-28 -26q16 -6 36 -6" stroke="#2f6a28" stroke-width="1.2" fill="none"/>
      <path d="M8 -18l2 10M-14 -24l-1 12" stroke="#2a0e08" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="-17" cy="4" rx="14" ry="9" fill="url(#${k}am)"/><ellipse cx="-20" cy="0" rx="5" ry="2.5" fill="#fff" opacity=".25"/><ellipse cx="0" cy="0" rx="7" ry="5.5" fill="url(#${k}am)"/><circle cx="14" cy="-4" r="7.5" fill="url(#${k}am)"/><circle cx="12" cy="-7" r="2" fill="#fff" opacity=".3"/>
      <path d="M18 -9l6 -8l7 2M16 -10l2 -9l7 -3" stroke="#2a0e08" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path class="b" d="M-4 4l-8 10l-4 2M0 5l2 11l-2 4M4 4l10 9l3 4" stroke="#2a0e08" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>
    <g class="t3" transform="translate(363 66)"><g class="lm">${wolle}<ellipse cx="0" cy="4" rx="11" ry="14" fill="#3e3a38"/><ellipse cx="0" cy="12" rx="7" ry="5" fill="#5a5450"/><ellipse cx="-15" cy="-2" rx="9" ry="4" fill="#3e3a38" transform="rotate(-25 -15 -2)"/><ellipse cx="15" cy="-2" rx="9" ry="4" fill="#3e3a38" transform="rotate(25 15 -2)"/>
      <circle cx="-5" cy="0" r="2" fill="#e8d8a0"/><circle cx="5" cy="0" r="2" fill="#e8d8a0"/><circle cx="-5" cy="0" r="1" fill="#0a0a0a"/><circle cx="5" cy="0" r="1" fill="#0a0a0a"/></g></g>
    ${[0, 1, 2, 3].map(i => `<circle class="hit" data-i="${i}" cx="${57 + i * 102}" cy="64" r="50" fill="#000" fill-opacity="0"/>`).join('')}`;
  const T = [0, 1, 2, 3].map(i => Q(s, '.t' + i)), tA = [9, 9, 9, 9], B = blase(s), SAG = ['Komm näher, ich kenne einen Trick …', 'Alle hören auf mein Wort!', 'Keine Pause, die Arbeit ruft!', 'Bitte tu mir nichts …'], los = [0, 0, 0, 0];
  const H = hint(ctx, 'Tippe die Tiere an.', 'unten');
  s.querySelectorAll('.hit').forEach(h => tipp(h, () => { const i = +h.dataset.i; tA[i] = 0; los[i] = 1; hintWeg(H); const x = 57 + i * 102; B.sag(Math.min(Math.max(x - 60, 4), 416 - SAG[i].length * 6.1 - 20), 122, SAG[i], x, 112); }));
  tickOn(ctx, (t, dt) => {
    tA.forEach((v, i) => tA[i] = v + dt);

    const ohr = Q(s, '.ohr'); ohr.setAttribute('transform', tA[0] < .8 ? `rotate(${(Math.sin(tA[0] * 30) * 8).toFixed(1)} -20 -20)` : '');
    Q(s, '.mh').setAttribute('transform', tA[1] < 1 ? `scale(${(1 + Math.sin(tA[1] * 25) * .06 * (1 - tA[1])).toFixed(3)}) rotate(${(Math.sin(tA[1] * 20) * 4).toFixed(1)})` : '');
    Q(s, '.am').setAttribute('transform', tA[2] < 2 ? `translate(${(Math.sin(tA[2] * Math.PI) * 14).toFixed(1)} 0)` : '');
    Q(s, '.am .b').setAttribute('transform', tA[2] < 2 ? `skewX(${(Math.sin(tA[2] * 30) * 10).toFixed(1)})` : '');
    Q(s, '.lm').setAttribute('transform', tA[3] < 1.2 ? `translate(0 ${(-Math.abs(Math.sin(tA[3] * 7.8)) * 10 * (1.2 - tA[3])).toFixed(1)})` : '');
  });
  return s;
};

/* Zwei Welten: Märchenbuch zum Aufklappen (das Schloss richtet sich auf) und ein Lexikon mit Eule unter der Lupe */
ART.zweiwelten2 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Links ein Märchenbuch, aus dem beim Antippen ein Schloss aufsteigt. Rechts ein Lexikon mit einer Eule, über das man eine Lupe führen kann.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'ti', [[0, '#3a2c22'], [1, '#241a14']])}${lin(k + 'pa', [[0, '#fbf7ee'], [1, '#e8dfcc']], 1, 0)}${lin(k + 'pb', [[0, '#e8dfcc'], [1, '#fbf7ee']], 1, 0)}
    ${lin(k + 'tu', [[0, '#7a6fb8'], [1, '#4a3f88']], 1, 0)}${rad(k + 'eu', [[0, '#c9a77e'], [1, '#6e5038']], .5, .35, .7)}${rad(k + 'lu', [[0, '#ffffff', .25], [1, '#cfe2ff', .08]])}</defs>
    <rect width="420" height="170" fill="url(#${k}ti)"/>
    <g class="buch"><path d="M14 150Q60 138 104 150V60Q60 48 14 60Z" fill="url(#${k}pa)"/><path d="M104 150Q148 138 194 150V60Q148 48 104 60Z" fill="url(#${k}pb)"/><path d="M104 60V150" stroke="#b8a888" stroke-width="2"/>
      <path d="M12 152Q60 140 104 152Q148 140 196 152" stroke="#7a2a2a" stroke-width="5" fill="none"/>
      <g class="pop" transform="translate(104 136) scale(1 0)"><path d="M-46 0V-30h8v-6h6v6h10v-26l12 -18l12 18v26h10v-6h6v6h8V0Z" fill="url(#${k}tu)"/><path d="M-6 0v-14a6 6 0 0 1 12 0v14z" fill="#2a1a10"/>
        ${[[-36, -22], [-14, -46], [10, -46], [30, -22]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="9" rx="3" fill="#ffd27a"/>`).join('')}<path d="M0 -74v-12l12 4l-12 4" fill="#c0392b" stroke="#c9b8a6" stroke-width="1"/></g>
      <g class="sterne" opacity="0">${[[40, 40], [160, 34], [70, 22], [140, 52]].map(([x, y]) => `<path d="M${x} ${y - 6}l1.6 4.4l4.4 1.6l-4.4 1.6l-1.6 4.4l-1.6 -4.4l-4.4 -1.6l4.4 -1.6z" fill="#ffe7a0"/>`).join('')}</g>
      <rect x="10" y="40" width="190" height="116" fill="#000" fill-opacity="0"/></g>
    <text x="104" y="166" style="font:700 11px var(--f-display);fill:#ffc52e;letter-spacing:.12em;text-anchor:middle">ERFUNDEN</text>
    <g class="lex"><rect x="226" y="34" width="180" height="120" rx="3" fill="#7a5a3a"/><rect x="232" y="38" width="168" height="112" rx="2" fill="url(#${k}pa)"/>
      <text x="242" y="56" style="font:700 12px var(--f-display);fill:#1b2033">EULE, die</text><path d="M242 66h80M242 74h74M242 82h80M242 90h66M242 98h80M242 106h72M242 114h80M242 122h60M242 130h76" stroke="#9aa7c7" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(364 96)"><rect x="-30" y="-44" width="60" height="78" fill="#dfe6ee"/><ellipse cy="2" rx="20" ry="26" fill="url(#${k}eu)"/><ellipse cy="10" rx="12" ry="14" fill="#e8d6b8"/>${[-8, 0, 8].map(x => `<path d="M${x - 3} ${4}q3 3 6 0" stroke="#8a6a4e" stroke-width="1" fill="none"/>`).join('')}
        <circle cx="-8" cy="-10" r="8" fill="#f4efe6"/><circle cx="8" cy="-10" r="8" fill="#f4efe6"/><circle cx="-8" cy="-10" r="4" fill="#e3a12a"/><circle cx="8" cy="-10" r="4" fill="#e3a12a"/><circle cx="-8" cy="-10" r="2" fill="#0a0a0a"/><circle cx="8" cy="-10" r="2" fill="#0a0a0a"/>
        <path d="M-3 -4l3 6l3 -6z" fill="#3a2a1e"/><path d="M-18 -24l5 10l5 -8zM18 -24l-5 10l-5 -8z" fill="#6e5038"/><path d="M-16 28h32" stroke="#6e5038" stroke-width="3"/></g>
      <g class="lupe" opacity="0"><circle r="18" fill="url(#${k}lu)" stroke="#c9b8a6" stroke-width="4"/><path d="M13 13l14 14" stroke="#5a4a3a" stroke-width="6" stroke-linecap="round"/></g>
      <rect x="226" y="34" width="180" height="120" fill="#000" fill-opacity="0"/></g>
    <text x="316" y="166" style="font:700 11px var(--f-display);fill:#6ea0ff;letter-spacing:.12em;text-anchor:middle">INFORMIEREND</text>`;
  const pop = Q(s, '.pop'), stn = Q(s, '.sterne'), lupe = Q(s, '.lupe'); let tB = -1, tL = -1;
  tipp(Q(s, '.buch'), () => { tB = 0; }); tipp(Q(s, '.lex'), () => { tL = 0; });
  hint(ctx, 'Tippe beide Bücher an.');
  tickOn(ctx, (t, dt) => {
    if (tB >= 0) { tB += dt; const p = ease(tB / .8); pop.setAttribute('transform', `translate(104 136) scale(1 ${p.toFixed(3)})`); stn.setAttribute('opacity', (p * (.6 + .4 * Math.sin(t * 5))).toFixed(2)); }
    if (tL >= 0) { tL += dt; const p = (tL % 4) / 4; lupe.setAttribute('opacity', 1); lupe.setAttribute('transform', `translate(${(260 + Math.sin(p * 6.283) * 30).toFixed(1)} ${(70 + p * 60).toFixed(1)})`); }
  });
  return s;
};

/* ===================== Überraschungen (02.12.2026, 04:00): Figuren sprechen, springen heraus, Kleinigkeiten zum Entdecken ===================== */
/* Sprechblase im SVG: b.sag(x, y, text, px, py) – Spitze zeigt auf (px, py); b.weg() */
function blase(s) {
  const g = sv('g', { opacity: 0, style: 'pointer-events:none' }), p = sv('path', { fill: '#fffdf6', stroke: '#1b2033', 'stroke-width': 1.5 }), t = sv('text', { style: 'font:600 12px var(--f-body);fill:#1b2033' });
  g.append(p, t); s.append(g);
  return {
    sag(x, y, text, px, py) {
      t.textContent = text; t.setAttribute('x', x + 10); t.setAttribute('y', y + 17); const w = text.length * 6.1 + 20, h = 26, bx = Math.min(Math.max(px - 14, x + 10), x + w - 24);
      p.setAttribute('d', py > y ? `M${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${bx + 16}L${px} ${py}L${bx + 4} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z`
        : `M${x + 6} ${y}H${bx + 4}L${px} ${py}L${bx + 16} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z`);
      g.setAttribute('opacity', 1); s.append(g);
    },
    weg() { g.setAttribute('opacity', 0); }
  };
}
const hintWeg = H => { if (H) H.style.opacity = 0; }, hintDa = (H, t) => { if (H) { H.style.opacity = 1; if (t) H.innerHTML = t; } };

/* Eule, frei beweglich: Ursprung = Körpermitte; Flügel .fl1/.fl2, Gesicht .gs (für die Kopfdrehung) */
function eule(k) {
  return `<g class="euleK"><path class="fl1" d="M-16 -6Q-34 4 -24 26Q-18 14 -12 10Z" fill="#7a5a40"/><path class="fl2" d="M16 -6Q34 4 24 26Q18 14 12 10Z" fill="#7a5a40"/>
    <ellipse cy="4" rx="19" ry="24" fill="url(#${k}eu)"/><ellipse cy="12" rx="11" ry="13" fill="#e8d6b8"/>${[-6, 0, 6].map(x => `<path d="M${x - 3} 10q3 3 6 0M${x - 3} 17q3 3 6 0" stroke="#8a6a4e" stroke-width="1" fill="none"/>`).join('')}
    <g class="kopf"><circle cy="-16" r="15" fill="#8a6a4e"/><g class="gs"><circle cx="-7" cy="-16" r="7.5" fill="#f4efe6"/><circle cx="7" cy="-16" r="7.5" fill="#f4efe6"/><circle cx="-7" cy="-16" r="3.8" fill="#e3a12a"/><circle cx="7" cy="-16" r="3.8" fill="#e3a12a"/>
      <circle class="pu" cx="-7" cy="-16" r="2" fill="#0a0a0a"/><circle class="pu" cx="7" cy="-16" r="2" fill="#0a0a0a"/><path class="lid" d="M-15 -16h16M-1 -16h16" stroke="#8a6a4e" stroke-width="0"/><path d="M-3 -10l3 6l3 -6z" fill="#3a2a1e"/></g>
      <path d="M-14 -28l3 -10l6 7zM14 -28l-3 -10l-6 7z" fill="#6e5038"/></g>
    <path d="M-7 27l-3 5M-7 27v6M-7 27l3 5M7 27l-3 5M7 27v6M7 27l3 5" stroke="#d8a040" stroke-width="1.6" stroke-linecap="round"/></g>`;
}
/* Kleiner Drache, nach rechts schauend; Flügel .dfl */
function drache(k) {
  return `<g class="drG"><path d="M-14 2Q-30 8 -36 -2Q-38 -6 -44 -4l4 -4l2 5" fill="none" stroke="#3f8f4a" stroke-width="5" stroke-linecap="round"/>
    <ellipse rx="17" ry="9" fill="url(#${k}dr)"/><path d="M-10 -8l3 -5l3 5l3 -5l3 5l3 -5l3 5" fill="#e8d070"/>
    <path d="M12 -2Q18 -14 28 -12Q34 -11 32 -6Q30 -3 20 -2Z" fill="#4fae5a"/><circle cx="26" cy="-9" r="1.6" fill="#1a1a1a"/><path d="M20 -13l1 -7l4 6" fill="#e8d070"/><path d="M31 -5h-6" stroke="#1d5a28" stroke-width="1"/>
    <path class="dfl" d="M-6 -6Q-12 -32 10 -34Q4 -20 12 -6Z" fill="#2f7a3a" stroke="#1d5a28" stroke-width="1"/>
    <path d="M-8 7v6M6 7v6" stroke="#2f6a34" stroke-width="2.5" stroke-linecap="round"/>
    <path class="feuer" opacity="0" d="M33 -6Q46 -14 56 -6Q46 -4 52 2Q42 -2 33 -4Z" fill="#ff9a3c"/></g>`;
}

/* Zwei Welten, Fassung 3: Aus dem Märchenbuch steigt ein Schloss, ein kleiner Drache fliegt heraus. Aus dem Lexikon fliegt die Eule und erzählt Tatsachen. */
ART.zweiwelten3 = ctx => {
  const s = svgEl(ctx, 420, 170, 'Links ein Märchenbuch: Beim Antippen steigt ein Schloss auf und ein kleiner Drache fliegt heraus. Rechts ein Lexikon: Beim Antippen fliegt die Eule heraus und erzählt etwas über Eulen.'); const k = s.id0;
  s.innerHTML = `<defs>${lin(k + 'ti', [[0, '#3a2c22'], [1, '#241a14']])}${lin(k + 'pa', [[0, '#fbf7ee'], [1, '#e8dfcc']], 1, 0)}${lin(k + 'pb', [[0, '#e8dfcc'], [1, '#fbf7ee']], 1, 0)}
    ${lin(k + 'tu', [[0, '#7a6fb8'], [1, '#4a3f88']], 1, 0)}${rad(k + 'eu', [[0, '#c9a77e'], [1, '#6e5038']], .5, .35, .7)}${rad(k + 'dr', [[0, '#7ad07e'], [1, '#2f7a3a']], .4, .3, .8)}</defs>
    <rect width="420" height="170" fill="url(#${k}ti)"/>
    <g class="buch"><path d="M14 150Q60 138 104 150V60Q60 48 14 60Z" fill="url(#${k}pa)"/><path d="M104 150Q148 138 194 150V60Q148 48 104 60Z" fill="url(#${k}pb)"/><path d="M104 60V150" stroke="#b8a888" stroke-width="2"/>
      <path d="M12 152Q60 140 104 152Q148 140 196 152" stroke="#7a2a2a" stroke-width="5" fill="none"/>
      <g class="pop" transform="translate(104 136) scale(1 0)"><path d="M-46 0V-30h8v-6h6v6h10v-26l12 -18l12 18v26h10v-6h6v6h8V0Z" fill="url(#${k}tu)"/><path d="M-6 0v-14a6 6 0 0 1 12 0v14z" fill="#2a1a10"/>
        ${[[-36, -22], [-14, -46], [10, -46], [30, -22]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="9" rx="3" fill="#ffd27a"/>`).join('')}<path d="M0 -74v-12l12 4l-12 4" fill="#c0392b" stroke="#c9b8a6" stroke-width="1"/></g>
      <g class="sterne" opacity="0">${[[40, 40], [160, 34], [70, 22], [140, 52]].map(([x, y]) => `<path d="M${x} ${y - 6}l1.6 4.4l4.4 1.6l-4.4 1.6l-1.6 4.4l-1.6 -4.4l-4.4 -1.6l4.4 -1.6z" fill="#ffe7a0"/>`).join('')}</g>
      <rect x="10" y="40" width="190" height="116" fill="#000" fill-opacity="0"/></g>
    <g class="dra" opacity="0" transform="translate(104 70)">${drache(k)}</g>
    <text x="104" y="166" style="font:700 11px var(--f-display);fill:#ffc52e;letter-spacing:.12em;text-anchor:middle">ERFUNDEN</text>
    <g class="lex"><rect x="226" y="34" width="180" height="120" rx="3" fill="#7a5a3a"/><rect x="232" y="38" width="168" height="112" rx="2" fill="url(#${k}pa)"/>
      <text x="242" y="56" style="font:700 12px var(--f-display);fill:#1b2033">EULE, die</text><path d="M242 66h80M242 74h74M242 82h80M242 90h66M242 98h80M242 106h72M242 114h80M242 122h60M242 130h76" stroke="#9aa7c7" stroke-width="2" stroke-linecap="round"/>
      <rect x="334" y="52" width="60" height="80" fill="#dfe6ee"/><path d="M340 126h48" stroke="#6e5038" stroke-width="3"/>
      <rect x="226" y="34" width="180" height="120" fill="#000" fill-opacity="0"/></g>
    <g class="eu" transform="translate(364 96) scale(.9)">${eule(k)}<rect x="-30" y="-36" width="60" height="72" fill="#000" fill-opacity="0"/></g>
    <text x="316" y="166" style="font:700 11px var(--f-display);fill:#6ea0ff;letter-spacing:.12em;text-anchor:middle">INFORMIEREND</text>`;
  const pop = Q(s, '.pop'), stn = Q(s, '.sterne'), dra = Q(s, '.dra'), dfl = Q(s, '.dfl'), feu = Q(s, '.feuer'), eu = Q(s, '.eu'), f1 = Q(s, '.fl1'), f2 = Q(s, '.fl2'), gs = Q(s, '.gs'), kopf = Q(s, '.kopf'), lid = Q(s, '.lid');
  const B = blase(s); let tB = -1, tE = -1, draussen = false;
  const H = hint(ctx, 'Tippe beide Bücher an.');
  tipp(Q(s, '.buch'), () => { if (tB < 0) tB = 0; hintWeg(H); });
  const eTap = () => { hintWeg(H); if (tE < 0 || tE > 7.5) { tE = 0; draussen = !draussen; B.weg(); } };
  tipp(Q(s, '.lex'), eTap); tipp(eu, eTap);
  let flapE = 0;
  tickOn(ctx, (t, dt) => {
    /* Auge blinzelt ab und zu */
    lid.setAttribute('stroke-width', (t % 4.2) < .14 ? 16 : 0);
    if (tB >= 0) { tB += dt; const p = ease(tB / .8); pop.setAttribute('transform', `translate(104 136) scale(1 ${p.toFixed(3)})`); stn.setAttribute('opacity', (p * (.6 + .4 * Math.sin(t * 5))).toFixed(2));
      if (tB > 1) { const u = tB - 1, a = u * 1.3; dra.setAttribute('opacity', 1);
        const x = 104 + Math.sin(a) * 70 * Math.min(1, u), y = 66 - Math.min(1, u) * 20 + Math.sin(a * 2) * 14, sx = Math.cos(a) >= 0 ? 1 : -1;
        dra.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sx * .9} .9)`); dfl.setAttribute('transform', `translate(0 -6) scale(1 ${Math.cos(t * 14).toFixed(2)}) translate(0 6)`);
        feu.setAttribute('opacity', (u % 3) > 2.4 ? 1 : 0); if (u > .8 && u < 3.4) B.sag(20, 8, 'Mich gibt es nur im Märchen!', x, y - 10); else if (u >= 3.4 && u < 3.5) B.weg(); } }
    if (tE >= 0 && tE <= 7.5) { tE += dt; let x, y, sc = .9, flap = 0;
      if (draussen) { if (tE < 1.6) { const p = ease(tE / 1.6); x = 364 - Math.sin(p * Math.PI) * 60 - p * 74; y = 96 - Math.sin(p * Math.PI) * 70 + p * -2; sc = .9 + p * .1; flap = 1; } else { x = 290; y = 94; sc = 1; }
        if (tE > 1.7 && tE < 4.2) B.sag(196, 16, 'Hu-hu! Ich sehe auch im Dunkeln gut.', 290, 66);
        if (tE >= 4.2 && tE < 7.5) { B.sag(170, 16, 'Und ich drehe den Kopf weit nach hinten!', 290, 66); const q = Math.sin(Math.min(1, (tE - 4.4) / 2.4) * Math.PI); gs.setAttribute('transform', `scale(${(1 - q * 1.9).toFixed(2)} 1)`); gs.setAttribute('opacity', Math.abs(1 - q * 1.9) < .25 ? 0 : 1); }
        if (tE > 7.4) { B.weg(); gs.setAttribute('transform', ''); gs.setAttribute('opacity', 1); hintDa(H, 'Tippe die <b>Eule</b> an: Sie fliegt zurück.'); } }
      else { const p = ease(Math.min(1, tE / 1.4)); x = 290 + p * 74 + Math.sin(p * Math.PI) * 10; y = 94 - Math.sin(p * Math.PI) * 60 + p * 2; sc = 1 - p * .1; flap = tE < 1.4 ? 1 : 0; if (tE > 1.4) { tE = 8; hintWeg(H); } }
      flapE = flap; eu.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(2)})`); }
    const w = flapE ? Math.cos(t * 16) : 1; [f1, f2].forEach((f, i) => f.setAttribute('transform', flapE ? `rotate(${((i ? -1 : 1) * (40 + w * 40)).toFixed(0)} ${i ? 12 : -12} -4)` : ''));
    if (!RUHIG && tE < 0) kopf.setAttribute('transform', `rotate(${(Math.sin(t * .8) * 6).toFixed(1)} 0 -6)`);
  });
  return s;
};

/* Handy: Ist unter der Aufgabe noch Platz, wächst das Bild mit (höchstens 42 % der Höhe); erscheint eine Rückmeldung, schrumpft es wieder. */
function handyWachsen() {
  const sv0 = document.querySelector('#main .scene > svg'); if (!sv0) return;
  if (sv0.dataset.mh0 === undefined) sv0.dataset.mh0 = sv0.style.maxHeight || ''; if (sv0.dataset.mh0) return; sv0.style.maxHeight = '';
  const main = document.querySelector('#main'), nav = document.querySelector('#main .nav'); if (!main || !nav || scrollY > 0) return;
  const fbOffen = [...main.querySelectorAll('.fb')].some(f => !f.hidden && !f.classList.contains('fin'));
  const unten = Math.max(...[...main.querySelectorAll('.task > *, .work > *, .scene, .ui')].filter(e => e !== nav && !e.contains(nav) && getComputedStyle(e).position !== 'fixed').map(e => e.getBoundingClientRect().bottom));
  const frei = nav.getBoundingClientRect().top - unten - (fbOffen ? 12 : 84);
  if (frei < 16) return;
  const h = sv0.getBoundingClientRect().height, vb = sv0.viewBox.baseVal, hMax = vb && vb.width ? sv0.clientWidth * vb.height / vb.width : 9999;
  sv0.style.maxHeight = Math.min(h + frei, innerHeight * .42, hMax).toFixed(0) + 'px';
}

/* ===================== Lieder: Spieluhr-Klang über Web Audio, Silben zum Mitlesen ===================== */
const LIED = { ac: null };
function tonAn() { if (!LIED.ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; LIED.ac = new A(); } if (LIED.ac.state === 'suspended') LIED.ac.resume(); return LIED.ac; }
/* noten: [[Silbe, MIDI-Ton, Schläge], …]; Silbe mit „-“ am Ende gehört zum nächsten Wortteil */
function liedSpieler(ctx, noten, bpm) {
  const q = 60 / (bpm || 84), st = []; let acc = 0; noten.forEach(n => { st.push(acc); acc += n[2]; });
  let ac = null, t0 = 0, bus = null;
  const ctl = {
    laeuft: false, dauer: acc * q,
    start() { ac = tonAn(); if (!ac) return false; ctl.stop(); bus = ac.createGain(); bus.gain.value = .9; bus.connect(ac.destination); t0 = ac.currentTime + .12;
      noten.forEach((n, i) => { if (n[1] == null) return; const t = t0 + st[i] * q, d = n[2] * q, f = 440 * Math.pow(2, (n[1] - 69) / 12), g = ac.createGain();
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .02); g.gain.exponentialRampToValueAtTime(.08, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + d + .45);
        const o1 = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain(); o1.type = 'triangle'; o1.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2; g2.gain.value = .22;
        o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus); o1.start(t); o2.start(t); o1.stop(t + d + .5); o2.stop(t + d + .5); });
      ctl.laeuft = true; return true; },
    stop() { if (bus) { try { bus.gain.setTargetAtTime(0, ac.currentTime, .03); const b = bus; setTimeout(() => b.disconnect(), 200); } catch (e) {} bus = null; } ctl.laeuft = false; },
    /* aktuelle Silbe (−1 = noch nicht, noten.length = vorbei) und Anteil 0…1 */
    pos() { if (!ctl.laeuft || !ac) return { i: -1, p: 0 }; const e = (ac.currentTime - t0) / q; if (e > acc + .5) { ctl.laeuft = false; return { i: noten.length, p: 1 }; }
      let i = -1; for (let k = 0; k < st.length; k++) if (st[k] <= e) i = k; return { i, p: Math.max(0, Math.min(1, e / acc)) }; }
  };
  if (ctx.add) ctx.add({ tick() {}, destroy() { ctl.stop(); } });
  return ctl;
}
/* Mitlese-Zeile im SVG: zeigt die Zeile, in der die Silbe i steht, und hebt sie hervor */
function mitlesen(s, noten, zeilen, x, y, size) {
  const t = sv('text', { x, y, 'text-anchor': 'middle', style: `font:600 ${size || 16}px var(--f-body);fill:#e8eefc;paint-order:stroke;stroke:#0b1226;stroke-width:4px` }); s.append(t);
  const ab = []; let k = 0; zeilen.forEach((n, z) => { for (let j = 0; j < n; j++) ab[k++] = z; });
  const anfang = z => zeilen.slice(0, z).reduce((a, b) => a + b, 0);
  let zAlt = -9, iAlt = -9;
  return i => { const z = i < 0 ? 0 : i >= noten.length ? zeilen.length - 1 : ab[i]; if (z === zAlt && i === iAlt) return; const a = anfang(z);
    if (z !== zAlt) { t.innerHTML = ''; for (let j = 0; j < zeilen[z]; j++) { const sy = noten[a + j][0], ts = sv('tspan', {}); ts.textContent = sy.endsWith('-') ? sy.slice(0, -1) : sy + (j < zeilen[z] - 1 ? ' ' : ''); t.append(ts); } }
    [...t.children].forEach((ts, j) => ts.setAttribute('fill', i >= 0 && i < noten.length && a + j === i ? '#ffc52e' : a + j < i ? '#e8eefc' : i < 0 ? '#e8eefc' : '#9fb0d8'));
    zAlt = z; iAlt = i; };
}


/* ===== Figuren (gemeinsam für alle Deutsch-Pfade) ===== */
/* Stilisierte Figur ohne Hände (Leitlinie kulturelles Erbe): Kopf, Gewand, Beine; Ursprung an den Füßen */
/* Stilisierte, freundliche Figur (Leitlinie kulturelles Erbe: keine ausgearbeiteten Hände). Ursprung an den Füßen, Höhe etwa 44 × h.
   o: h, haar, frisur ('kurz' | 'locken' | 'lang' | 'grau'), bart, helm, umhang, seite (Profil nach rechts) */
let FIG_N = 0;
function mischen(hex, f) { const n = parseInt(hex.slice(1), 16), z = f > 0 ? 255 : 0, a = Math.abs(f); const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v + (z - v) * a)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); }
/* Menschen nach claude/menschenfiguren-anleitung.md: Biologie-Baukasten (person, personSide) mit antiker Kleidung (antik, antikSide).
   figur(o) liefert einen Platzhalter; sobald er im Dokument steht, setzt ein MutationObserver die echte Figur ein.
   o: kleid, haar, frisur ('kurz'|'locken'|'lang'|'grau'), bart, helm, umhang, seite (Seitenansicht, Blick nach rechts), h (Größe), haut, pose (Seitenansicht).
   Jede Figur bekommt einen eigenen Hautton und eine eigene Haltung (Anleitung 6a). Keine Figur trägt ein Kopftuch. */
const FIGX = [], HAUT = ['#e8b994', '#d8a47a', '#f0c8a8', '#c8946a', '#e0b088', '#ecc0a0', '#b88058'];
function figur(o = {}) { FIGX.push(o); return `<g class="fx" data-fx="${FIGX.length - 1}"></g>`; }
function figurBauen(o, n) {
  const grau = o.frisur === 'grau', hc = o.haar || (grau ? '#d8d4cc' : '#4a2a14'), bart = o.bart ? (typeof o.bart === 'string' ? o.bart : hc) : null, h = o.h || 1;
  const haut = o.haut || HAUT[(n * 3 + 1) % HAUT.length], v = [[-3, 'locker', 0], [2, 0, 1], [0, 0, 0], [4, 'locker', 1], [-1, 0, 0], [3, 0, 'locker']][n % 6];
  if (o.seite) {
    const g = antikSide(o.kleid || '#c8503a', { bau: o.bau, kind: o.kind, hair: o.frisur === 'lang' ? 'zopf' : undefined, hairC: hc, bart, helm: o.helm, umhang: o.umhang, krone: o.krone, kranz: o.kranz, skin: haut, wehen: o.wehen, maske: o.maske });
    g.basis = Object.assign({ head: [-2, 3, 0, 4, -3, 1][n % 6], sp: [[-2, -3, 5], [-1, -2, 6], [-3, -4, 4]][n % 3], ankleF: [-1.1, 1, -.4][n % 3], ankleB: [1.3, -.6, .8][n % 3] }, o.pose && o.pose.hip && o.pose.hip[1] > -40 ? { wristF: [12.5, -38.5], wristB: [10.5, -38.5] } : {}, o.pose || {}); g.pose(g.basis);   /* g.basis: Grundhaltung, für spätere Bewegung mit g.pose({ ...g.basis, … }) */
    g.setAttribute('transform', `scale(${(.435 * h).toFixed(3)})`); return g;
  }
  const g = antik(o.kleid || '#c8503a', { bau: o.bau, kind: o.kind, hair: o.frisur === 'lang' ? 'lang' : undefined, hairC: hc, bart, helm: o.helm, umhang: o.umhang, krone: o.krone, kranz: o.kranz, skin: haut,
    erw: grau || !!bart || o.helm ? 1 : 0, lang: grau, tilt: v[0], armL: v[1] || undefined, armR: v[2] === 'locker' ? 'locker' : undefined, feet: v[2] === 1 ? 1.15 : undefined });
  g.setAttribute('transform', `scale(${(.934 * h).toFixed(3)})`); return g;
}
let FIGN = 0;
function figurenEinsetzen(root) { (root.matches && root.matches('.fx') ? [root] : []).concat([...(root.querySelectorAll ? root.querySelectorAll('.fx') : [])]).forEach(p => {
  if (p.dataset.ok) return; p.dataset.ok = 1; p.replaceChildren(figurBauen(FIGX[+p.dataset.fx] || {}, FIGN++)); }); }
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) figurenEinsetzen(n); }))).observe(document.documentElement, { childList: true, subtree: true });
function mensch(kleid, haar, o = {}) { return figur(Object.assign({ kleid, haar }, o)); }