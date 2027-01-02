'use strict';/*teil*/
/* GESICHT_S: Seitenansicht (personSide/antikSide; Kopf nach +x). o.bart ('voll' | 'kurz' | 'keiner'), o.alter, o.nase (Nasengröße 0,8…1,3) */
function GESICHT_S(g, o) {
  const hd = g.headG; if (!hd) return g; const all = [...hd.querySelectorAll('path')];
  all.forEach(e => { const d = e.getAttribute('d') || '';
    if (d.startsWith('M.5 -1C') || d.startsWith('M1.4 3.6C') || d.startsWith('M5.1 3Q') || d.startsWith('M5.2 3C')) {
      if (o.bart === 'keiner') e.style.display = 'none';
      else if (o.bart === 'kurz' && (d.startsWith('M.5 -1C') || d.startsWith('M1.4 3.6C'))) e.setAttribute('d', PFAD_MAP(d, (x, y) => [x, y < 3 ? y : 3 + (y - 3) * .62])); } });
  if (o.nase && o.nase !== 1) { const n = MENSCH.sv('path', { d: `M5.6 -1.4C${(6.4 + 1.6 * (o.nase - 1)).toFixed(2)} .2 ${(7.2 + 2 * (o.nase - 1)).toFixed(2)} 1.2 ${(6.6 + 1.2 * (o.nase - 1)).toFixed(2)} 2C6.2 2.3 5.8 2.1 5.6 1.9Z`, fill: o.skin || '#d4a07a' }); hd.append(n); }
  if (o.alter) hd.append(MENSCH.sv('path', { d: 'M3.6 -5.4Q5.2 -5.9 6.2 -5.2M3.4 -4.2Q4.8 -4.6 5.8 -4.1M4.6 1.6Q4.1 2.8 4.5 3.8', stroke: `rgba(110,55,30,${(.2 + .2 * o.alter).toFixed(2)})`, 'stroke-width': .25, fill: 'none', 'stroke-linecap': 'round' }));
  return g;
}
/* DREH: macht aus einer Vorderansicht (person/antik) eine Dreiviertelansicht. th in Grad (+ nach rechts, − nach links, bis etwa ±40).
   Jeder Punkt von Augen, Brauen, Nase, Mund und Bart wandert wie auf einer Kugel (Radius 5,7) zur Seite; was über den Rand ginge, bleibt am Rand.
   Kinn und Kieferlinie folgen der Drehung, das abgewandte Ohr verschwindet, die Nase bekommt eine Schattenkante; der Körper wird etwas schmaler. */
function DREH(g, th) {
  const G = g.firstChild, head = [...G.querySelectorAll('g')].find(e => (e.getAttribute('transform') || '').includes('translate(0 -84.6)'));
  if (!head || !th) return g;
  const R = 5.7, t = th * Math.PI / 180, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const F = x => R * Math.sin(cl(t + Math.asin(cl(x / R, -1, 1)), -Math.PI / 2, Math.PI / 2)), S = x => { const a = Math.asin(cl(x / R, -.99, .99)); return cl(Math.cos(cl(t + a, -1.5, 1.5)) / Math.cos(a), .15, 1.2); };
  const haar = d => /^M(0 -100C3\.4|-6|-4\.9 -98|-4\.7 -98|3\.6 -99|1\.6 -97|3\.2 -97|3\.1 -86|3\.3 -85|-5\.6 -90|-6\.3|-6\.2|6\.2 -92\.6|-2\.6 -99\.2)/.test(d);
  [...head.children].forEach(e => {
    const tag = e.tagName, d = e.getAttribute('d') || '';
    if (tag === 'ellipse' && +e.getAttribute('rx') === .8 && +e.getAttribute('ry') === 1.4) { const cx = +e.getAttribute('cx'); if (cx * th > 0) e.style.display = 'none'; else e.setAttribute('cx', (F(cx) * .92).toFixed(2)); return; }
    if (tag === 'ellipse' || tag === 'circle') { const cx = +e.getAttribute('cx'), cy = +e.getAttribute('cy'); if (cy < -95.5 && tag === 'circle' && +e.getAttribute('r') > .5) return; /* Locken bleiben */
      e.setAttribute('cx', F(cx).toFixed(2)); if (tag === 'ellipse') e.setAttribute('rx', (+e.getAttribute('rx') * S(cx)).toFixed(2)); return; }
    if (tag !== 'path') return;
    if (d.startsWith('M0 -100C3.4') || d.startsWith('M3.6 -99')) { e.setAttribute('d', PFAD_MAP(d, (x, y) => { const k = cl((y + 91) / 6.4, 0, 1); return [cl(x + (F(x) - x) * k * .8, -R, R), y]; })); return; }
    if (haar(d)) return;
    const nase = d.startsWith('M-0.2 -90.9');
    e.setAttribute('d', PFAD_MAP(d, (x, y) => [F(x) + (nase ? .3 * Math.sign(th) : 0), y]));
  });
  const nx = F(0) + .3 * Math.sign(th), sg = Math.sign(th);
  head.append(MENSCH.sv('path', { d: `M${(nx - sg * .35).toFixed(2)} -93.2Q${(nx + sg * .15).toFixed(2)} -91.4 ${(nx + sg * .5).toFixed(2)} -89.7`, stroke: 'rgba(120,60,30,.3)', 'stroke-width': .45, fill: 'none', 'stroke-linecap': 'round' }));
  const kb = 1 - Math.abs(th) / 300; G.setAttribute('transform', (G.getAttribute('transform') || '') + ` scale(${kb.toFixed(3)} 1)`);
  head.setAttribute('transform', `scale(${(1 / kb).toFixed(3)} 1) ` + head.getAttribute('transform'));
  return g;
}

/* VORNFIG: Mensch von vorn bis Dreiviertel (antik + DREH), mit erhobenem Arm und Palmwedel, wenn o.a ≥ .8. Maßstab wie JUBEL: Größe sc·101 ⇒ hier k = sc·2.15 */
function VORNFIG(o) {
  const M = MENSCH, f = M.antik(o.kleid, { kind: o.kind, bau: o.bau || (o.haarLang && !o.bart ? 'frau' : undefined), rock: o.rock, bart: o.bart, hairC: o.hairC, hair: o.hair === 'zopf' ? 'lang' : o.hair, erw: o.kind ? 0 : 1, skin: o.skin, umhang: o.umhang, guertel: o.guertel || '#8a6a3a', borte: o.borte || o.kleid, tilt: o.tilt || 0, armL: o.armL });
  f.pose(o.a || 0);
  /* jedes Gesicht anders: Breite, Kinn, Augen, Brauen, Nase, Mund, Bart */
  if (o.z) { const z = o.z, L = (a, b, t) => a + (b - a) * t; GESICHT(f, { w: L(.92, 1.08, z[0]), ch: L(-.3, 1, z[1]), es: L(.95, 1.06, z[2]), eg: L(.9, 1.15, z[3]), bw: L(.3, .6, z[4]), bs: L(-.1, .2, z[5]), nl: L(.9, 1.25, z[1] * z[4]), nw: L(.9, 1.25, z[2] * z[5]), mw: L(.9, 1.15, z[3]), alter: o.kind ? 0 : o.alter ?? z[0] * z[5], haar: o.kind ? '' : o.hair === 'lang' ? 'lang' : o.alt && z[3] < .6 ? 'glatze' : ['', '', 'locken', '', 'glatze'][Math.floor(z[4] * 4.99)], bart: o.kind || !o.bart ? 'keiner' : ['voll', 'kurz', 'kinn', 'stoppel', 'voll'][Math.floor(z[2] * 4.99)], hairC: o.hairC }); }
  DREH(f, o.th || 0);
  if ((o.a || 0) >= .8 && o.wedel !== false) { const z = M.sv('g', {}); z.innerHTML = `<path d="M11.3 -37.5Q12.6 -48 15.6 -62" stroke="#5e7a32" stroke-width=".9" fill="none" stroke-linecap="round"/>` + Array.from({ length: 9 }, (_, j) => { const t = .2 + j * .09, x = 11.3 + (15.6 - 11.3) * t * t, y = -37.5 - 24.5 * t, l = 6 - j * .45; return `<path d="M${x.toFixed(2)} ${y.toFixed(2)}q${(-l * .7).toFixed(2)} ${(-l * .1).toFixed(2)} ${(-l).toFixed(2)} ${(l * .5).toFixed(2)}M${x.toFixed(2)} ${y.toFixed(2)}q${(l * .7).toFixed(2)} ${(-l * .3).toFixed(2)} ${l.toFixed(2)} ${(l * .25).toFixed(2)}" stroke="${j % 2 ? '#4f8a3a' : '#6aa04a'}" stroke-width="1" fill="none" stroke-linecap="round"/>`; }).join(''); f.insertBefore(z, f.firstChild);
    let t = null; f.jubel = an => { if (an === !!t) return; if (t) { t.remove(); t = null; } if (an && !REDUCED) { const r = Math.random(), a = 10 + r * 10; t = M.sv('animateTransform', { attributeName: 'transform', type: 'rotate', values: `${-a} 11.3 -37.5;${a} 11.3 -37.5;${-a} 11.3 -37.5`, keyTimes: '0;.5;1', calcMode: 'spline', keySplines: '.45 0 .55 1;.45 0 .55 1', dur: (.5 + r * .35).toFixed(2) + 's', begin: (-r * 2).toFixed(2) + 's', repeatCount: 'indefinite' }); z.append(t); } }; }
  if (!((o.a || 0) >= .8) && o.wedel !== false) { let alt = null; f.jubel = an => { if (an && !alt) { alt = VORNFIG(Object.assign({}, o, { a: 1 })); f.parentNode.append(alt); }
    if (!alt) return; f.setAttribute('display', an ? 'none' : 'inline'); alt.setAttribute('display', an ? 'inline' : 'none'); if (alt.jubel) alt.jubel(an); }; }
  return f;
}

/* ---------- Esel nach der Natur: graubraunes Fell, heller Bauch und helles Maul, Aalstrich und Schulterkreuz, lange Ohren mit dunklen Spitzen,
   kurze Stehmähne, Quastenschwanz; schreitend (vorn rechts und hinten links vorgesetzt). Blick nach rechts, Boden bei y = 2. ---------- */
function ESEL3(s) {
  const fell = LG(s, [[0, '#6e6558'], [.35, '#8c8272'], [.7, '#a49a88'], [1, '#d6cdbb']]), fern = LG(s, [[0, '#5e564a'], [1, '#7a7062']]), nahB = LG(s, [[0, '#8a8070'], [.5, '#968c7a'], [1, '#7a7062']]),
    kopf = LG(s, [[0, '#7a7062'], [.6, '#968c7a'], [1, '#a89e8c']], 0), hell = '#ddd4c2', dunkel = '#3a342c', huf = '#2e2820';
  /* Bein: oben breit (Unterarm/Unterschenkel), schlankes Röhrbein, Fessel, Huf; Hinterbein mit Sprunggelenk */
  const vorn = (x, y, w, c, sh) => `<g transform="translate(${x} ${y}) rotate(${w})"><path d="M-3.6 0C-3.8 5 -3 9.5 -2.2 11.6C-1.9 13 -1.7 16 -1.6 18.4C-1.7 19.4 -2 20 -2.2 20.6L2.4 20.9C2.4 20 2.2 19.3 2 18.4C2 16 2.1 13 2.4 11.6C2.9 9 3.6 5 3.8 0Z" fill="${c}"/>`
    + `<path d="M1.6 1C2.2 5 2 9 1.6 11.4" stroke="${sh}" stroke-width=".7" fill="none" opacity=".5"/><ellipse cx="0" cy="11.9" rx="2.5" ry="1.3" fill="${sh}" opacity=".35"/>`
    + `<path d="M-2.4 20.2C-2.6 21.2 -2.9 22.4 -3 23.2H3.2C3 22.4 2.7 21.2 2.5 20.4Z" fill="${huf}"/><path d="M-2.4 20.3H2.5" stroke="${hell}" stroke-width=".5" opacity=".6"/></g>`;
  const hinten = (x, y, w, c, sh) => `<g transform="translate(${x} ${y}) rotate(${w})"><path d="M-5.2 -3C-5.8 3 -4 7.5 -2 10.4C-1 11.8 -1.4 14 -1.5 18.6C-1.6 19.4 -1.9 20 -2.1 20.6L2.5 20.9C2.5 20 2.3 19.3 2.1 18.6C2 15 2.2 12.4 2.6 11.2C3 8.4 3.6 5 4.4 -3Z" fill="${c}"/>`
    + `<path d="M-2.3 10.6Q-.4 11.2 2.2 11.2" stroke="${sh}" stroke-width=".7" fill="none" opacity=".45"/>`
    + `<path d="M-2.3 20.2C-2.5 21.2 -2.8 22.4 -2.9 23.2H3.3C3.1 22.4 2.8 21.2 2.6 20.4Z" fill="${huf}"/><path d="M-2.3 20.3H2.6" stroke="${hell}" stroke-width=".5" opacity=".6"/></g>`;
  return `<ellipse cx="6" cy="2.4" rx="34" ry="3.6" fill="#2a2018" opacity=".32" filter="url(#rx-weich1)"/>`
    /* ferne Beine */
    + hinten(-21, -20.6, 9, fern, dunkel) + vorn(19.5, -21, -8, fern, dunkel)
    /* nahe Beine, Vorderbein vorgesetzt, Hinterbein zurück; oben vom Rumpf überdeckt */
    + hinten(-24.5, -20, -10, nahB, dunkel) + vorn(16.5, -20.6, 9, nahB, dunkel)
    /* Schwanz mit dunkler Quaste */
    + `<path d="M-31.6 -33.4C-35 -30 -36.2 -24 -36 -16.6" stroke="#857b6c" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M-36.6 -18.6C-38.2 -15 -37.6 -11 -35.6 -8.6C-34.4 -11 -34.2 -15 -35.2 -18.6Z" fill="${dunkel}"/>`
    /* Rumpf: Widerrist, leicht abfallender Rücken, runde Kruppe, tiefer Brustkorb, heller Bauch */
    + `<path d="M17 -38.6C9 -37 -4 -36.6 -14 -38C-22 -39.6 -29.6 -38.6 -32.4 -33.4C-34.6 -29 -34 -23 -31.4 -19.4C-29.6 -17 -27 -16.4 -24 -16.6C-14 -14.4 2 -14 12 -15.6C17.4 -16.4 21.8 -18 24.2 -22C26 -26 25.6 -31.4 23 -35C21.4 -37.2 19.4 -38.6 17 -38.6Z" fill="${fell}"/>`
    + `<path d="M-24 -16.6C-14 -14.4 2 -14 12 -15.6C17.4 -16.4 21.8 -18 24.2 -22C18 -19.4 4 -18.6 -8 -19.2C-16 -19.6 -22 -19.4 -26.4 -18.6Z" fill="${hell}" opacity=".75"/>`
    + `<path d="M-30 -30C-27 -24 -24 -20 -20 -18.4" stroke="${dunkel}" stroke-opacity=".18" stroke-width="1.4" fill="none"/><path d="M14 -17C18 -20 20 -25 19.4 -31" stroke="${dunkel}" stroke-opacity=".16" stroke-width="1.4" fill="none"/>`
    /* Aalstrich und Schulterkreuz */
    + `<path d="M-29 -37.2C-20 -38.6 -8 -37.4 4 -37.4C10 -37.6 14 -38.4 17 -39" stroke="${dunkel}" stroke-width="1.1" fill="none" opacity=".55"/><path d="M16.6 -38.6C17.4 -34 18.2 -30 18.6 -26" stroke="${dunkel}" stroke-width="1.3" fill="none" opacity=".4" stroke-linecap="round"/>`
    /* Hals: kräftig, schräg aufgerichtet */
    + `<path d="M12 -37.6C17 -45 24 -53 31 -58.6L38.6 -54.4C37 -48 33 -41 27.6 -33.4C26.4 -30.6 25.4 -27 24.6 -23.6C21 -27 17 -32 12 -37.6Z" fill="${fell}"/><path d="M38.6 -54.4C37 -48 33 -41 27.6 -33.4C26.4 -30.6 25.4 -27 24.6 -23.6C27 -30 31 -38 35 -45Z" fill="${hell}" opacity=".45"/>`
    /* kurze, aufrecht stehende Mähne */
    + `<path d="M12.6 -38.6C18 -46 24.4 -53.6 31 -59.4L32.6 -61.4C26 -56.8 19.6 -50.4 13.6 -42.4Z" fill="${dunkel}" opacity=".45"/>` + Array.from({ length: 9 }, (_, j) => { const t = j / 8, x = 13 + t * 19, y = -39.6 - t * 20.6; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(-1 - t).toFixed(1)} -1.8" stroke="${dunkel}" stroke-width=".5" stroke-linecap="round" opacity=".5"/>`; }).join('')
    /* Kopf: lang, gerades Profil, schwere Ganasche, helles Maul */
    + `<path d="M31.4 -59.4C35 -62.2 40.6 -60.6 44.4 -55.4C48 -50.8 52.4 -46 55 -41.6C56.6 -38.8 55.6 -35.4 52.6 -35C50.2 -34.6 48 -35.4 46.2 -36.8C42.6 -37.6 37.8 -39.6 35 -43.6C32.4 -47.6 30.4 -54.4 31.4 -59.4Z" fill="${kopf}"/>`
    + `<path d="M35.4 -50C36.4 -45.4 38.6 -42.4 42.4 -40.4C39.4 -40.2 36.6 -42 35.2 -44.6Z" fill="${dunkel}" opacity=".18"/>`
    + `<path d="M46.4 -42.6C49.6 -44.6 53.6 -43.4 55.2 -40.4C56.2 -37.8 54.8 -35.2 52.4 -35C50 -34.8 47.6 -35.6 46 -37.2C45.2 -38.8 45.2 -41 46.4 -42.6Z" fill="${hell}"/><ellipse cx="53.4" cy="-40.6" rx="1.1" ry=".8" transform="rotate(-30 53.4 -40.6)" fill="${dunkel}" opacity=".8"/><path d="M50.6 -36.8Q52.8 -36.4 54.4 -37.4" stroke="${dunkel}" stroke-width=".5" fill="none" opacity=".6"/>`
    /* Auge mit hellem Ring, Stirnlinie */
    + `<ellipse cx="39.6" cy="-52.4" rx="2.6" ry="2.1" fill="${hell}" opacity=".7"/><ellipse cx="39.8" cy="-52.4" rx="1.35" ry="1.1" fill="#1a1410"/><circle cx="40.2" cy="-52.8" r=".4" fill="#fff" opacity=".9"/><path d="M37.6 -54.4Q39.8 -55.6 42 -54.2" stroke="${dunkel}" stroke-width=".5" fill="none" opacity=".6"/>`
    /* lange Ohren mit hellem Innenteil und dunkler Spitze, eines leicht nach hinten gedreht */
    + `<path d="M33 -59.6C30.6 -64 27.2 -71 25.6 -77.4C25.2 -79 26.2 -79.6 27.2 -78.6C30.6 -74 34 -67 36 -60.6Z" fill="${fern}"/><path d="M26 -77.6C25.8 -79 26.4 -79.6 27.2 -78.6L28.6 -76.4L26.6 -75.6Z" fill="${dunkel}"/>`
    + `<path d="M35.4 -60.2C35 -66 35.8 -73 37.6 -78.8C38.2 -80.4 39.4 -80.2 39.6 -78.6C40 -72.4 39.8 -65.6 38.6 -59.2Z" fill="${kopf}"/><path d="M36.6 -62C36.6 -67 37.2 -72 38.4 -76.6C38.8 -72 38.8 -67 38 -62Z" fill="${hell}" opacity=".7"/><path d="M37.6 -78.8C38.2 -80.4 39.4 -80.2 39.6 -78.6L39.8 -76.2L37.4 -76.6Z" fill="${dunkel}"/>`
    /* Halfter aus Strick */
    + `<path d="M46.2 -43.4C48.4 -42.2 50.8 -40.4 52.6 -37.6M46.4 -43.2C44.8 -47 42.4 -51 38.2 -57.2M46.2 -43.4C44.4 -41.4 43.6 -39.6 43.8 -37.6" stroke="#6a4a2a" stroke-width=".9" fill="none" stroke-linecap="round"/>`
    /* Satteldecke: ausgebreitete Kleider, mit Goldborte und Fransen, folgt der Rundung des Rückens */
    + `<path d="M-11 -38.8C-2 -38.2 8 -38.2 17.6 -40.2C19.4 -35 20.4 -29 20.6 -23.6C10 -21 -2 -21 -12.6 -22.6C-12.8 -28 -12.2 -34 -11 -38.8Z" fill="#9a2a34"/>`
    + `<path d="M-11 -38.8C-2 -38.2 8 -38.2 17.6 -40.2C19.4 -35 20.4 -29 20.6 -23.6C10 -21 -2 -21 -12.6 -22.6C-12.8 -28 -12.2 -34 -11 -38.8Z" fill="${LG(s, [[0, '#fff', .2], [.5, '#fff', 0], [1, '#000', .28]])}"/>`
    + `<path d="M-6 -38.4C-6.6 -32 -6.4 -27 -5.6 -22M8 -38.4C8.6 -32 9 -27 9.6 -21.8" stroke="#000" stroke-opacity=".14" stroke-width="1" fill="none"/>`
    + `<path d="M-12.6 -22.6C-2 -21 10 -21 20.6 -23.6" stroke="#e0b84a" stroke-width="1.6" fill="none"/>` + Array.from({ length: 11 }, (_, j) => { const x = -12 + j * 3.2, y = -22.2 + Math.sin(j / 10 * Math.PI) * 1.1 - (j > 8 ? (j - 8) * .3 : 0); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l.2 2.6" stroke="#e0b84a" stroke-width=".9" stroke-linecap="round"/>`; }).join('');
}

/* ---------- Esel mit Satteldecke, schattiert ---------- */
function ESEL2(s) {
  const fell = RG(s, [[0, '#a59c8c'], [.6, '#8a8172'], [1, '#5e574c']], .45, .3, .7), bauch = LG(s, [[0, '#8a8172', 0], [1, '#d8d0c0', .9]]);
  return `<ellipse cx="2" cy="2" rx="32" ry="4.5" fill="#000" opacity=".35" filter="url(#rx-weich1)"/>`
    + `<path d="M-22 -16q-2 8 -1 18h4l1 -16M-13 -14q1 8 0 16h4l0 -15M12 -14q0 8 -1 16h4l1 -16M19 -16q2 8 2 18h4l-1 -18" fill="#6e665a"/>`
    + `<path d="M-23 2h5M-14 2h5M11 2h5M21 2h5" stroke="#2a2620" stroke-width="2.4"/>`
    + `<path d="M-28 -22c-6 2 -8 10 -6 16" stroke="#5e574c" stroke-width="2.4" fill="none"/><path d="M-34 -6c-2 2 -1 6 2 7c2 -2 2 -5 -2 -7Z" fill="#3a352e"/>`
    + `<path d="M-28 -26C-30 -36 -14 -38 2 -37C16 -36 26 -34 28 -24C30 -14 20 -10 4 -10C-14 -10 -26 -12 -28 -26Z" fill="${fell}"/><path d="M-24 -16C-14 -10 10 -10 24 -16C20 -10 6 -9 -4 -9C-14 -9 -20 -11 -24 -16Z" fill="${bauch}"/>`
    + `<path d="M20 -30C26 -38 30 -48 34 -54L44 -46C40 -40 34 -32 30 -24Z" fill="${fell}"/><path d="M22 -34C27 -40 30 -47 33 -52" stroke="#3a352e" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `<path d="M32 -56c4 -4 12 -2 16 4c3 5 4 10 1 13c-3 3 -9 2 -13 -2c-4 -4 -6 -10 -4 -15Z" fill="#958c7c"/><ellipse cx="48" cy="-41" rx="5" ry="4" fill="#cfc6b4"/><circle cx="50" cy="-42" r="1" fill="#3a352e"/>`
    + `<circle cx="40" cy="-50" r="1.7" fill="#1a1612"/><circle cx="40.5" cy="-50.5" r=".5" fill="#fff"/>`
    + `<path d="M33 -57l-6 -20c3 0 6 3 8 8l2 11ZM37 -58l1 -21c3 1 5 5 5 10l-2 11Z" fill="#8a8172"/><path d="M33 -59l-4 -14M38 -60l1 -15" stroke="#5e574c" stroke-width="1.6"/>`
    + `<path d="M-12 -38h30l3 16h-36Z" fill="#9a2a34"/><path d="M-12 -38h30l3 16h-36Z" fill="${LG(s, [[0, '#fff', .25], [1, '#000', .25]])}"/><path d="M-13 -38h32" stroke="#e0b84a" stroke-width="2.2"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${-14 + i * 3.8} -22v4" stroke="#e0b84a" stroke-width="1.2"/>`).join('');
}

/* weiche Wolke aus vielen Ballen auf flacher Unterseite (oben, Mitte, Unterseite) */
function WOLKE2(s, x, y, w, h, seed, [top, mid, bot]) { const r = RND(seed); r(); const id = gid('wk'), dd = sv('defs', {}); dd.innerHTML = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y - h}" x2="0" y2="${y + h * .35}"><stop offset="0" stop-color="${top}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient>`; s.append(dd);
  let o = `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${(h * .28).toFixed(1)}" fill="url(#${id})"/>`; const n = Math.round(w / 8);
  for (let i = 0; i < n; i++) { const t = (i + r()) / n, env = Math.pow(Math.sin(Math.PI * (.06 + .88 * t)), .7), ry = h * (.3 + r() * .6) * env, rx = ry * (1.3 + r() * 1.2); o += `<ellipse cx="${(x + w * t).toFixed(1)}" cy="${(y - ry * .55).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#${id})"/>`; }
  return `<g filter="url(#rx-weich1)">${o}</g>`; }
/* Felsbrocken mit eigener Form, Licht von rechts */
function BROCKEN2(x, y, k, sd, fl, [mi, li, sh]) { const r = RND(sd); r(); const a = (10.5 + r() * 7) * k, h = a * fl * (.85 + r() * .3), n = 5 + Math.floor(r() * 3);
  const P = Array.from({ length: n + 1 }, (_, q) => { const an = Math.PI * (1 - q / n), rr = q === 0 || q === n ? 1 : .78 + r() * .4; return [x + Math.cos(an) * a * rr, y - Math.sin(an) * h * rr]; }), f = ([u, v]) => `${u.toFixed(1)} ${v.toFixed(1)}`;
  const m = Math.max(1, Math.round(n * (.28 + r() * .2))), m2 = Math.min(n - 1, Math.max(m + 1, Math.round(n * (.6 + r() * .18)))), iL = [x - a * (.2 + r() * .25), y - h * (.3 + r() * .15)], iR = [x + a * (.12 + r() * .28), y - h * (.32 + r() * .16)];
  return `<ellipse cx="${(x - a * .25).toFixed(1)}" cy="${(y + 1).toFixed(1)}" rx="${(a * 1.2).toFixed(1)}" ry="${(2.2 * k).toFixed(1)}" fill="#1a1020" opacity=".3"/><path d="M${P.map(f).join('L')}Z" fill="${mi}"/>`
    + `<path d="M${P.slice(0, m + 1).map(f).join('L')}L${f(iL)}L${(x - a * .4).toFixed(1)} ${y.toFixed(1)}Z" fill="${sh}"/><path d="M${P.slice(m2).map(f).join('L')}L${(x + a * .35).toFixed(1)} ${y.toFixed(1)}L${f(iR)}Z" fill="${li}"/>`; }