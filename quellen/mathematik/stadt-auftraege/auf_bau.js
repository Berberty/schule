/* Baustellenbilder der Mathe-Stadt (Neufassung 12.12.2026 nach Norberts Vorgabe: höherer Detailgrad, realistische Bauabfolge).
   Elf Arten, je 18 Bauschritte (3 Abschnitte zu 6). Jede Ebene hat einen ersten Schritt a und optional einen Schritt b, ab dem sie wieder
   verschwindet (Gerüst, Kran, Schalung, Bauzaun …). bauBild(art, n, ab): Stand nach n Schritten; Ebenen ab Schritt ab + 1 erscheinen bewegt.
   Alles selbst gezeichnet, ohne Menschen. */
const bauBild = (() => {
  let NR = 0;
  /* Farbverläufe und Muster; § wird je Bild durch eine eigene Kennung ersetzt */
  const lg = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}§" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rg = (id, a, b) => `<radialGradient id="${id}§" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const pat = (id, w, h, inner, t = '') => `<pattern id="${id}§" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${t ? ` patternTransform="${t}"` : ''}>${inner}</pattern>`;
  const SKS = 'skewY(-19.1)', SKX = 'skewX(-19.6)';
  const ks = (f, j) => `<rect width="14" height="8" fill="${f}"/><path d="M0 4H14M0 8H14M0 0V4M7 4V8" stroke="${j}" stroke-width=".55" fill="none"/>`;
  const zg = (f, d, j) => `<rect width="6" height="4" fill="${f}"/><path d="M0 3.4H6" stroke="${d}" stroke-width="1.2"/><path d="M0 0V3.4" stroke="${j}" stroke-width=".4"/>`;
  const DEFS = '<defs>' + lg('sky', '#86c4ec', '#e9f5fb') + lg('dunst', 'rgba(233,245,251,0)', 'rgba(233,245,251,.85)') + lg('gras', '#9bd06f', '#62a142') + lg('gras2', '#c0dda4', '#9cc883')
    + lg('wasser', '#58a8d8', '#2a6c9c') + lg('stein', '#dcd3c1', '#b9ae97') + lg('holz', '#c99258', '#99652f') + lg('dach', '#cf6a45', '#8f3a22') + lg('putz', '#f6ecd6', '#e2cfa8')
    + lg('putz2', '#e6d6b4', '#cdb88e') + lg('glas', '#cdeafa', '#5b9bcb', 1, 1) + lg('glas2', '#8fbfe0', '#3e78a8', 1, 1) + lg('beton', '#e6e8ec', '#bfc4cd') + lg('beton2', '#c3c8d1', '#9da4b1')
    + lg('erde', '#94643f', '#6a4428') + lg('weg', '#f1e6cb', '#d8c59c') + lg('stahl', '#a9b4c4', '#6f7b90') + lg('teich', '#6db7e2', '#3a81b6') + lg('fern', '#b5c7da', '#d7e3ee')
    + lg('asph', '#5d636d', '#454a52') + lg('gelb', '#f6c443', '#d99a1c') + lg('innen', '#3a3129', '#231d18')
    + rg('laub', '#a6dc79', '#3f8a35') + rg('laub2', '#8fd06b', '#2f7a33') + rg('busch', '#8fcb63', '#3f8236') + lg('tanne', '#5fae5c', '#25693a', 1, 0)
    + pat('ks', 14, 8, ks('#ebe6da', '#bdb5a3')) + pat('ks2', 14, 8, ks('#d3ccbc', '#a9a190'), SKS)
    + pat('rz', 12, 6, `<rect width="12" height="6" fill="#c8704f"/><path d="M0 3H12M0 6H12M0 0V3M6 3V6" stroke="#e9d9c6" stroke-width=".6" fill="none"/>`)
    + pat('rz2', 12, 6, `<rect width="12" height="6" fill="#a95a3d"/><path d="M0 3H12M0 6H12M0 0V3M6 3V6" stroke="#d6c3ac" stroke-width=".6" fill="none"/>`, SKS)
    + pat('zg', 6, 4, zg('#c65b3b', '#8f3a22', '#a94a2e'), SKX) + pat('zgs', 6, 4, zg('#a9472c', '#7a2c18', '#8f3a22'), SKS)
    + pat('lat', 6, 4, `<rect width="6" height="4" fill="#9fb4c8"/><path d="M0 3.2H6" stroke="#a87a48" stroke-width="1.1"/>`, SKX)
    + pat('bew', 4, 4, `<path d="M0 0H4M0 0V4" stroke="#8a5a3c" stroke-width=".55"/>`)
    + pat('bst', 16, 10, `<rect width="16" height="10" fill="#d8cfbb"/><path d="M0 5H16M0 10H16M5 0V5M13 0V5M2 5V10M9 5V10" stroke="#9c917b" stroke-width=".6" fill="none"/><path d="M1 1h3v3h-3zM9 6h3v3h-3z" fill="#cfc5ae"/>`)
    + pat('kies', 5, 5, `<rect width="5" height="5" fill="#b9b3a6"/><circle cx="1.2" cy="1.3" r=".7" fill="#8d877a"/><circle cx="3.6" cy="3.4" r=".8" fill="#d6d0c4"/><circle cx="3.8" cy="1" r=".5" fill="#9a9487"/>`)
    + pat('sand', 4, 4, `<rect width="4" height="4" fill="#e3cf9a"/><circle cx="1" cy="1" r=".45" fill="#c9b27a"/><circle cx="3" cy="2.8" r=".4" fill="#f0e2bb"/>`)
    + pat('schal', 4, 10, `<rect width="4" height="10" fill="#d6b07a"/><path d="M0 0V10" stroke="#a4783f" stroke-width=".6"/>`)
    + pat('pfl', 6, 4, `<rect width="6" height="4" fill="#bfb7a6"/><path d="M0 2H6M0 4H6M0 0V2M3 2V4" stroke="#968f80" stroke-width=".5" fill="none"/>`, SKX)
    + '</defs>';
  const A = (k, w = .8) => k ? ` stroke="${k}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : '';
  const R = (x, y, w, h, f, k, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${f}"${A(k)}/>`;
  const P = (d, f, k, w) => `<path d="${d}" fill="${f}"${A(k, w)}/>`;
  const PE = (d, f, k, w) => `<path d="${d}" fill="${f}" fill-rule="evenodd"${A(k, w)}/>`;
  const C = (x, y, r, f, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${A(k)}/>`;
  const E = (x, y, a, b, f, k, o) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${A(k)}${o != null ? ` opacity="${o}"` : ''}/>`;
  const L = (d, c, w = 1.2, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o != null ? ` opacity="${o}"` : ''}/>`;
  const G = (o, h) => `<g opacity="${o}">${h}</g>`, U = id => `url(#${id}§)`;
  const reihe = (a, b, s = 1) => { const o = []; for (let i = a; i < b - 1e-9; i += s) o.push(+i.toFixed(2)); return o; };
  const hash = i => ((i * 2654435761) >>> 0) % 997 / 997;
  const f1 = v => +(+v).toFixed(1);
  const poly = pts => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z';
  /* Landschaft */
  const wolke = (x, y, s = 1) => G(.95, E(x, y, 16 * s, 6 * s, '#fff') + E(x - 10 * s, y + 1, 9 * s, 5 * s, '#fff') + E(x + 11 * s, y + 1.5, 10 * s, 4.5 * s, '#fff') + E(x, y + 3.5 * s, 18 * s, 2.5 * s, '#dcebf6'));
  const himmel = R(0, 0, 240, 150, U('sky')) + `<circle cx="24" cy="20" r="15" fill="#fff6cf" opacity=".8"/>` + C(24, 20, 8.5, '#fff2b0') + wolke(92, 22) + wolke(196, 16, .7);
  const berge = P('M0 78L26 52L44 64L70 38L96 60L118 46L146 66L170 42L196 60L218 50L240 64V92H0Z', U('fern')) + P('M62 46L70 38L78 45L73 44L70 47L66 44Z', '#fff') + P('M163 49L170 42L177 48L172 47L169 50L166 47Z', '#fff') + R(0, 56, 240, 40, U('dunst'));
  const huegel = P('M0 86Q50 66 112 78T240 72V150H0Z', U('gras2'));
  const stadtsil = (y = 100) => P(`M0 ${y}V${y - 22}h16V${y - 36}h14v14h12V${y - 30}h20v${30}M168 ${y}V${y - 26}h14V${y - 40}h18v14h12V${y - 32}h28v32Z`, '#c4cfdc') + R(0, y - 44, 240, 44, U('dunst'));
  const vogel = (x, y, s = 1) => L(`M${x - 5 * s} ${y}q${2.5 * s} ${-3 * s} ${5 * s} 0q${2.5 * s} ${-3 * s} ${5 * s} 0`, '#3b4660', 1.1);
  const schatten = (x, y, a, b = a * .28) => E(x, y, a, b, '#1d3018', null, .18);
  const baum = (x, y, h, v = 0) => { const f = v ? U('laub2') : U('laub'); return schatten(x + h * .08, y, h * .32) + P(`M${x - h * .05} ${y}L${x - h * .03} ${y - h * .42}H${x + h * .03}L${x + h * .05} ${y}Z`, '#7a5030', '#5a3820', .6)
    + C(x - h * .17, y - h * .48, h * .2, f) + C(x + h * .18, y - h * .5, h * .21, f) + C(x, y - h * .7, h * .27, f) + `<circle cx="${f1(x - h * .06)}" cy="${f1(y - h * .78)}" r="${f1(h * .12)}" fill="#c6ec9c" opacity=".35"/>` + E(x + h * .06, y - h * .4, h * .26, h * .07, '#2d6a2a', null, .25); };
  const tanne = (x, y, h) => schatten(x + h * .06, y, h * .24) + R(x - h * .035, y - h * .16, h * .07, h * .16, '#6e4a2c') + [0, 1, 2].map(i => { const b = y - h * (.12 + i * .25), s = h * (.29 - i * .07), t = b - h * .36;
    return P(`M${x - s} ${b}Q${x} ${b + h * .05} ${x + s} ${b}L${x} ${t}Z`, U('tanne'), '#1f5a30', .5) + `<path d="M${x} ${t}L${x + s} ${b}Q${x + s * .5} ${b + h * .03} ${x} ${b + h * .04}Z" fill="#174d2b" opacity=".28"/>`; }).join('');
  const busch = (x, y, s = 1) => schatten(x, y, 10 * s) + E(x - 4 * s, y - 3 * s, 6 * s, 4.5 * s, U('busch')) + E(x + 4 * s, y - 3.5 * s, 6.5 * s, 5 * s, U('busch')) + E(x, y - 6 * s, 5 * s, 4 * s, U('busch'));
  const blumen = (x, y, a, b, cs) => reihe(0, 8).map(i => { const w = i * 2.4 + x * .1, px = f1(x + Math.cos(w) * a * (.3 + (i % 3) * .3)), py = f1(y + Math.sin(w) * b * (.3 + (i % 2) * .5));
    return L(`M${px} ${py}v-4`, '#3f8a3c', .9) + C(px, f1(py - 4.6), 1.9, cs[i % cs.length], '#7a5a40') + C(px, f1(py - 4.6), .6, '#ffd75e'); }).join('');
  const schild = (x, y) => L(`M${x} ${y}V${y - 16}`, '#6b5a48', 1.8) + P(`M${x} ${y - 28}l8 8l-8 8l-8-8Z`, '#f8c430', '#9a6a00', 1) + L(`M${x} ${y - 24}v5`, '#2a2a2a', 1.6) + C(x, y - 16.6, .8, '#2a2a2a');
  const bake = (x, y, w) => R(x, y, w, 5, '#fff', '#9a3a2a', .6) + reihe(0, w / 6).map(i => P(`M${x + i * 6 + 1} ${y + 5}l3-5h3l-3 5Z`, '#d9442e')).join('') + L(`M${x + 2} ${y + 5}v7M${x + w - 2} ${y + 5}v7`, '#555', 1.2);
  const ente = (x, y) => E(x, y + 2.5, 7, 1.2, '#2a6c9c', null, .35) + E(x, y, 5.5, 3, '#f4f1ea', '#8b8578', .6) + C(x + 4, y - 3, 2.3, '#3c7a4a', '#25503a') + P(`M${x + 6} ${y - 3}l2.6.6l-2.6.8Z`, '#f0a030');
  const boot = (x, y) => E(x, y + 4, 12, 1.5, '#1f5a85', null, .3) + P(`M${x - 10} ${y}H${x + 10}L${x + 6} ${y + 4}H${x - 6}Z`, '#b5452e', '#6e2618', .6) + L(`M${x} ${y}V${y - 14}`, '#6b4a2c', 1.1) + P(`M${x + 1} ${y - 13}L${x + 9} ${y - 2}H${x + 1}Z`, '#fbf7ee', '#a79f8e', .5);
  const fahne = (x, y, c) => L(`M${x} ${y}V${y - 16}`, '#4a4a4a', 1.2) + P(`M${x} ${y - 16}q6-2 11 1q-5 2-11 6Z`, c, '#7a2418', .5);
  const laterne = (x, y, h = 22, an = 0) => L(`M${x} ${y}V${y - h}`, '#3b3f4a', 1.4) + R(x - 3, y - h - 7, 6, 7, an ? '#ffe48a' : '#e8eef4', '#3b3f4a', .8) + P(`M${x - 4} ${y - h - 7}h8l-4-3Z`, '#3b3f4a') + (an ? `<circle cx="${x}" cy="${y - h - 3.5}" r="7" fill="#fff3b0" opacity=".35"/>` : '');
  const rauch = (x, y) => L(`M${x} ${y}q-4-5 1-9q5-4 0-8`, '#d9e2ea', 2.2, .8);
  /* Baustelle: Bauzaun, Container, Kran, Gerüst, Bagger, Mischer, Paletten, Kies */
  const bauzaun = (x0, x1, y) => { let o = ''; for (let x = x0; x < x1 - 2; x += 20) { const w = Math.min(19, x1 - x); o += R(x + .5, y - 12, w - 1, 11, 'none', '#8d97a6') + L(reihe(x + 3, x + w - 1, 3).map(v => `M${v} ${y - 12}V${y - 1}`).join('') + `M${x + 1} ${y - 6.5}H${x + w - 1}`, '#a9b2bf', .35) + R(x - 2, y - 2, 5, 2.4, '#5d6470'); } return o + R(x1 - 3, y - 2, 5, 2.4, '#5d6470'); };
  const container = (x, y, w = 26) => R(x, y - 12, w, 12, '#f2f4f6', '#7d8592', .6) + R(x, y - 12, w, 2, '#2f6fd6') + R(x, y - 1.6, w, 1.6, '#2f6fd6') + R(x + 3, y - 8.5, 8, 5, U('glas'), '#5d6878', .4) + R(x + w - 8, y - 9.5, 5, 8, '#c8ced6', '#7d8592', .4);
  const palette = (x, y, f = '#ebe6da', k = '#aaa290') => R(x, y - 2, 18, 2, '#a87a48', '#6e4a24', .4) + reihe(0, 3).map(r => reihe(0, 3).map(c => R(x + c * 6, y - 2 - (r + 1) * 3.6, 6, 3.6, f, k, .35)).join('')).join('');
  const kieshaufen = (x, y, w = 20, f = U('kies')) => P(`M${x - w / 2} ${y}Q${x - w / 4} ${y - w * .45} ${x} ${y - w * .48}Q${x + w / 4} ${y - w * .45} ${x + w / 2} ${y}Z`, f, '#7d776a', .5);
  const erdhaufen = (x, y, w = 30) => P(`M${x - w / 2} ${y}Q${x - w / 4} ${y - w * .5} ${x} ${y - w * .52}Q${x + w / 4} ${y - w * .48} ${x + w / 2} ${y}Z`, U('erde'), '#5a3820', .6) + L(`M${x - w * .2} ${y - w * .3}q${w * .15}-${w * .08} ${w * .3} 0`, '#a07650', .7);
  const mischer = (x, y) => R(x - 9, y - 3, 18, 3, '#5d6470') + C(x - 6, y, 2, '#333') + C(x + 6, y, 2, '#333') + P(`M${x - 8} ${y - 4}L${x - 4} ${y - 15}L${x + 6} ${y - 13}L${x + 8} ${y - 4}Z`, '#e2583e', '#8a2a1a', .5) + L(`M${x - 5} ${y - 9}l11 2`, '#f4d7c8', .7);
  const bagger = (x, y, arm = 0) => R(x - 15, y - 5, 30, 5, '#3b3f4a', '#22252c', .6, 2.5) + reihe(0, 5).map(i => C(x - 12 + 6 * i, y - 2.5, 1.6, '#6b7385')).join('')
    + R(x - 12, y - 14, 20, 9, U('gelb'), '#9a6a00', .6, 1.5) + R(x - 3, y - 22, 10, 9, U('gelb'), '#9a6a00', .6, 1.5) + R(x - 1, y - 20, 6, 5, U('glas'), '#5a6170', .4)
    + (arm ? L(`M${x - 12} ${y - 12}L${x - 26} ${y - 30}L${x - 40} ${y - 22}`, '#e0a22a', 3.2) + L(`M${x - 12} ${y - 12}L${x - 26} ${y - 30}L${x - 40} ${y - 22}`, '#9a6a00', .7) + P(`M${x - 44} ${y - 24}h8l-1 8h-6Z`, '#6b7385', '#3b3f4a', .6)
      : L(`M${x - 12} ${y - 12}L${x - 30} ${y - 26}L${x - 44} ${y - 6}`, '#e0a22a', 3.2) + L(`M${x - 12} ${y - 12}L${x - 30} ${y - 26}L${x - 44} ${y - 6}`, '#9a6a00', .7) + P(`M${x - 48} ${y - 8}h9l-2 8h-6Z`, '#6b7385', '#3b3f4a', .6));
  const walze = (x, y) => R(x - 10, y - 12, 14, 8, U('gelb'), '#9a6a00', .5, 1.5) + R(x - 7, y - 18, 8, 6, U('glas'), '#5a6170', .4) + C(x - 12, y - 4, 4, '#6b7385', '#3b3f4a') + C(x + 7, y - 4, 4.5, '#6b7385', '#3b3f4a') + R(x + 2, y - 9, 8, 3, '#9a6a00');
  /* Turmdrehkran: Mast bei x von yb bis yt, Ausleger nach links (al) und Gegenausleger nach rechts (ar); Haken bei hx, hy, optional Last */
  const kran = (x, yb, yt, lang, gegen, hx, hy, last = '', d = 1) => { const m = reihe(yt + 4, yb, 6).map(y => `M${x - 3} ${y}L${x + 3} ${y + 6}M${x + 3} ${y}L${x - 3} ${y + 6}`).join(''), xe = x + d * lang, xg = x - d * gegen;
    return R(x - 6, yb - 3, 12, 3, U('beton2'), '#6f7685') + L(`M${x - 3} ${yb}V${yt}M${x + 3} ${yb}V${yt}` + m, '#d9921c', .8) + L(`M${x - 3} ${yb}V${yt}M${x + 3} ${yb}V${yt}`, '#e8a21f', 1.5)
      + L(`M${xg} ${yt}H${xe}M${x} ${yt + 4}H${xe}` + reihe(0, lang / 6).map(i => { const v = x + d * i * 6; return `M${v} ${yt + 4}L${v + d * 3} ${yt}L${v + d * 6} ${yt + 4}`; }).join(''), '#e8a21f', 1)
      + L(`M${x} ${yt - 9}L${x + d * lang * .6} ${yt}M${x} ${yt - 9}L${xg} ${yt}M${x} ${yt - 9}V${yt}`, '#8d97a6', .5) + R(Math.min(xg, xg + d * 9), yt - 1, 9, 7, '#8d97a6', '#5d6878', .5) + R(x + (d > 0 ? 3 : -9), yt + 4, 6, 5, U('glas'), '#9a6a00', .5)
      + L(`M${hx} ${yt + 4}V${hy}`, '#3b3f4a', .45) + R(hx - 2, yt + 3, 4, 2, '#5d6878') + P(`M${hx - 1.5} ${hy}h3l-1.5 3Z`, '#3b3f4a') + last; };
  /* Gerüst vor einer Wand: Ständer, Riegel, Bohlen, Diagonalen; lagen = Höhen der Beläge */
  const geruest = (x0, x1, yb, lagen) => { const st = reihe(x0, x1 + .1, (x1 - x0) / Math.max(1, Math.round((x1 - x0) / 26))), yt = Math.min(...lagen) - 8;
    return L(st.map(x => `M${x} ${yb}V${yt}`).join('') + lagen.map(y => `M${x0} ${y - 7}H${x1}`).join(''), '#8e98a6', .75)
      + L(st.slice(0, -1).map((x, i) => lagen.map((y, j) => (i + j) % 2 ? '' : `M${x} ${y}L${st[i + 1]} ${y - (j + 1 < lagen.length ? y - lagen[j + 1] : 10)}`).join('')).join(''), '#a3acb8', .45)
      + lagen.map(y => R(x0 - 1, y - 1.6, x1 - x0 + 2, 1.6, '#c99258', '#8a5a2c', .35) + R(x0 - 1, y - 3.6, x1 - x0 + 2, 1, '#e8d24a')).join('') + st.map(x => R(x - 2.5, yb - 1, 5, 1.2, '#5d6470')).join(''); };
  const lay = (a, h, z = 100, b = 99) => ({ a, b, z, h });
  const SZ = {};
  /* ---------- Gebäude in Schrägansicht (Vorderseite + rechte Giebelseite), gemeinsam für Haus und Gaststätte ----------
     Öffnungen für Fenster und Türen bleiben beim Mauern frei, über jeder Öffnung liegt ein Sturz; Fenster kommen später in die Öffnungen. */
  const DX = 26, DY = 9;
  const geb = c => {
    const { x0, x1 } = c, sq = (yt, yb) => poly([[x1, yb], [x1 + DX, yb - DY], [x1 + DX, yt - DY], [x1, yt]]);
    const sh = (o, yt, yb) => { const a = Math.max(o.y0, yt), b = Math.min(o.y1, yb); if (b - a < .5) return ''; return poly([[x1 + DX * o.d0, b - DY * o.d0], [x1 + DX * o.d1, b - DY * o.d1], [x1 + DX * o.d1, a - DY * o.d1], [x1 + DX * o.d0, a - DY * o.d0]]); };
    const fh = (o, yt, yb) => { const a = Math.max(o.y, yt), b = Math.min(o.y + o.h, yb); return b - a < .5 ? '' : `M${o.x} ${a}h${o.w}V${b}h${-o.w}Z`; };
    /* Wandstück von yb bis yt: Innenraum hinter den Öffnungen, Mauerwerk mit Löchern, Stürze über fertigen Öffnungen */
    const wand = (yt, yb, fp = 'ks', sp = 'ks2', k = '#9c9483') => {
      const fo = c.oe.map(o => fh(o, yt, yb)).join(''), so = c.se.map(o => sh(o, yt, yb)).join('');
      const stz = c.oe.filter(o => o.y - 3 >= yt - .1 && o.y <= yb).map(o => R(o.x - 3, o.y - 3, o.w + 6, 3, U('beton2'), '#7d8492', .4)).join('')
        + c.se.filter(o => o.y0 - 3 >= yt - .1 && o.y0 <= yb).map(o => P(poly([[x1 + DX * (o.d0 - .06), o.y0 - DY * (o.d0 - .06)], [x1 + DX * (o.d1 + .06), o.y0 - DY * (o.d1 + .06)], [x1 + DX * (o.d1 + .06), o.y0 - 3 - DY * (o.d1 + .06)], [x1 + DX * (o.d0 - .06), o.y0 - 3 - DY * (o.d0 - .06)]]), '#a3aab6', '#7d8492', .4)).join('');
      return (fo ? P(fo, U('innen')) : '') + (so ? P(so, U('innen')) : '') + PE(`M${x0} ${yt}H${x1}V${yb}H${x0}Z` + fo, U(fp), k, .5) + PE(sq(yt, yb) + so, U(sp), k, .5) + stz + L(`M${x0} ${yt}H${x1}L${x1 + DX} ${yt - DY}`, '#f4efe3', .6);
    };
    const band = (yt, yb, f = U('beton'), f2 = U('beton2')) => R(x0 - .5, yt, x1 - x0 + 1, yb - yt, f, '#7d8492', .5) + P(sq(yt, yb), f2, '#7d8492', .5);
    const putz = (yt, yb, f = U('putz'), f2 = U('putz2')) => PE(`M${x0} ${yt}H${x1}V${yb}H${x0}Z` + c.oe.map(o => fh(o, yt, yb)).join(''), f, '#b49c72', .5) + PE(sq(yt, yb) + c.se.map(o => sh(o, yt, yb)).join(''), f2, '#a58c62', .5);
    const fenster = (o, rahmen = '#fbf8f0') => o.t === 't' ? R(o.x, o.y, o.w, o.h, U('holz'), '#4a2c10', .6) + R(o.x + 2, o.y + 2, o.w - 4, o.h * .45, '#a87040') + R(o.x + 2, o.y + o.h * .55, o.w - 4, o.h * .4, '#a87040') + R(o.x + 3, o.y + 3, o.w - 6, o.h * .3, U('glas'))
        + C(o.x + o.w - 3, o.y + o.h * .55, 1, '#f8c430')
      : R(o.x, o.y, o.w, o.h, rahmen, '#8f846c', .4) + R(o.x + 1.2, o.y + 1.2, o.w / 2 - 1.8, o.h - 2.4, U('glas')) + R(o.x + o.w / 2 + .6, o.y + 1.2, o.w / 2 - 1.8, o.h - 2.4, U('glas'))
        + L(`M${o.x + 2.5} ${o.y + o.h - 3}l3-4M${o.x + o.w / 2 + 2} ${o.y + o.h - 3}l3-4`, '#fff', .6, .7);
    const sfenster = o => P(sh(o, -1e9, 1e9), '#fbf8f0', '#8f846c', .4) + P(sh({ d0: o.d0 + .04, d1: o.d1 - .04, y0: o.y0 + 1.2, y1: o.y1 - 1.2 }, -1e9, 1e9), U('glas2'));
    const bank = o => o.t === 't' ? R(o.x - 3, o.y + o.h, o.w + 6, 1.6, '#bdb4a2', '#8f8674', .4) : R(o.x - 2, o.y + o.h, o.w + 4, 2, '#e3dccb', '#9c9483', .4);
    return { sq, sh, fh, wand, band, putz, fenster, sfenster, bank };
  };
  /* ---------- Haus: Bodenplatte und Mauern – Dachstuhl und Ziegel – Fenster, Putz und Garten ---------- */
  {
    const x0 = 56, x1 = 148, H = { x0, x1,
      oe: [{ x: 94, y: 90, w: 15, h: 22, t: 't' }, { x: 66, y: 92, w: 16, h: 12 }, { x: 121, y: 92, w: 16, h: 12 }, { x: 66, y: 63, w: 16, h: 12 }, { x: 94, y: 63, w: 15, h: 12 }, { x: 121, y: 63, w: 16, h: 12 }],
      se: [{ d0: .32, d1: .68, y0: 92, y1: 104 }, { d0: .32, d1: .68, y0: 63, y1: 75 }] };
    const g = geb(H), E0 = 55, FY = 25, ex0 = x0 - 6, ex1 = x1 + 6;   /* Traufe, First (vorne gemessen), Dachüberstand */
    const rp = (x, y) => [x + 13 * (E0 - y) / (E0 - FY) * 1, y - 4.5 * (E0 - y) / (E0 - FY)];   /* Punkt auf der vorderen Dachfläche */
    const dach = (yb, yt) => poly([rp(ex0, yb), rp(ex1, yb), rp(ex1, yt), rp(ex0, yt)]);
    const gieb = poly([[x1, 53], [x1 + DX, 53 - DY], [x1 + 13, FY - 2.5]]);
    const fy = FY - 4.5;
    SZ.haus = { bg: himmel + berge + huegel + R(0, 112, 240, 38, U('gras')) + baum(14, 110, 26, 1) + baum(228, 108, 22), L: [
      /* Abschnitt 1: Schnurgerüst und Aushub, Bodenplatte, Mauern mit Öffnungen */
      lay(1, P('M48 113H188L192 118H44Z', '#8a6440') + L('M44 117.5H192', '#6a4428', .6), 20),
      lay(1, L('M40 110V102M40 103H52M196 110V102M184 103H196M40 106H52M184 106H196', '#a87a48', 1.2) + L('M44 103.5H192M44 106.5H192', '#f4f4f0', .35), 30, 3),
      lay(1, erdhaufen(208, 114, 26), 25, 17), lay(1, bagger(222, 114, 1), 40, 4), lay(1, bauzaun(0, 40, 126) + bauzaun(196, 240, 126), 220, 17), lay(1, container(4, 113) + container(4, 101), 35, 17),
      lay(2, R(50, 110, 104, 5, U('schal'), '#8a5a2c', .4) + R(52, 111, 100, 3, U('bew')) + P(`M${x1 + 2} 110l26-9v5l-26 9Z`, U('schal'), '#8a5a2c', .4), 50, 3),
      lay(3, R(x0 - 2, 112, x1 - x0 + 4, 4, U('beton'), '#7d8492', .5) + P(`M${x1 + 2} 112l26-9v4l-26 9Z`, U('beton2'), '#7d8492', .5) + L(`M${x0 - 2} 112H${x1 + 2}l26-9`, '#eef0f3', .5), 60),
      lay(3, palette(190, 114) + palette(166, 120, '#ebe6da'), 45, 13), lay(3, mischer(30, 116), 45, 12),
      lay(4, g.wand(104, 112), 100), lay(5, g.wand(86, 104), 101), lay(5, g.band(83, 86), 102), lay(6, g.wand(57, 83), 103), lay(6, g.band(53, 57), 104),
      lay(4, kran(24, 113, 10, 110, 16, 112, 48, ''), 15, 13),
      lay(5, geruest(48, 140, 112, [98]), 200, 15), lay(6, geruest(48, 140, 112, [98, 70, 52]), 201, 15),
      /* Abschnitt 2: Giebel und Kamin, Dachstuhl, Lattung, Ziegel, Rinne */
      lay(7, P(gieb, U('ks2'), '#9c9483', .5) + R(118, 14, 8, 39, U('rz'), '#8a4a30', .5), 105),
      lay(8, L(reihe(ex0 + 2, ex1, 9.5).map(x => { const a = rp(x, E0), b = rp(x, FY); return `M${f1(x)} ${E0}L${f1(b[0])} ${f1(b[1])}`; }).join(''), '#a87a48', 1.6) + L(`M${ex0} ${E0}H${ex1}M${f1(rp(ex0, 40)[0])} ${f1(rp(ex0, 40)[1])}H${f1(rp(ex1, 40)[0])}M${f1(rp(ex0, FY)[0])} ${fy}H${f1(rp(ex1, FY)[0])}`, '#8a5a2c', 2)
        + L(reihe(ex0 + 2, ex1, 9.5).map(x => `M${f1(x + 13)} ${fy}L${f1(x + 26)} 46`).join(''), '#b88a58', 1, .7), 120),
      lay(8, L('M118 21V12', '#7a5030', 1) + C(118, 11, 4, U('laub')) + L('M116 13q-4 5-2 10M120 13q4 5 2 10', '#e2583e', .8), 125, 11),
      lay(9, P(dach(E0, FY), U('lat'), '#6e4520', .5), 121),
      lay(10, P(poly([rp(ex0, E0), rp(ex1, E0), rp(ex1, 40), rp(ex0, 40)]), U('zg'), '#6e2a16', .5), 122),
      lay(11, P(dach(E0, FY), U('zg'), '#6e2a16', .5) + L(`M${ex0 + 13} ${fy}H${ex1 + 13}`, '#7a2c18', 2.4) + P(poly([[ex1 + 13, fy], [ex1 + 26, 46], [ex1 + 26, 48.5], [ex1 + 13, fy + 2.5]]), '#8f3a22', '#6e2a16', .4) + P(poly([[ex1, E0], [ex1 + 13, fy], [ex1 + 13.6, fy + 2.8], [ex1 + .6, E0 + 2]]), '#e9dfcc', '#9c9483', .4) + P(poly([rp(72, 48), rp(84, 48), rp(84, 38), rp(72, 38)]), U('glas2'), '#3b3f4a', .6), 123),
      lay(11, R(118, 14, 8, 15, U('rz'), '#8a4a30', .5) + R(117, 27, 10, 2, '#9da4b1'), 124),
      lay(12, R(ex0 - 2, 55, ex1 - ex0 + 4, 2.5, '#b9c0c9', '#6f7685', .4) + L(`M${ex0} 57V112M${ex1 - 2} 57V112`, '#a3aab6', 1.6) + R(116, 12, 12, 3, '#6f7685'), 150),
      /* Abschnitt 3: Fenster und Tür, Putz, Gerüst weg, Garten */
      lay(13, H.oe.map(o => g.fenster(o)).join('') + H.se.map(o => g.sfenster(o)).join(''), 130),
      lay(14, P(gieb, U('putz2'), '#a58c62', .5) + g.putz(53, 112) + R(x0, 106, x1 - x0, 6, '#9da4b1', '#6f7685', .4) + P(g.sq(106, 112), '#8a919d', '#6f7685', .4) + H.oe.map(o => g.bank(o)).join(''), 140),
      lay(15, H.oe.filter(o => o.t !== 't').map(o => R(o.x - 6, o.y, 5, o.h, '#4f8f55', '#2f5f35', .5) + R(o.x + o.w + 1, o.y, 5, o.h, '#4f8f55', '#2f5f35', .5) + L(`M${o.x - 5} ${o.y + 3}h3M${o.x - 5} ${o.y + 7}h3M${o.x + o.w + 2} ${o.y + 3}h3M${o.x + o.w + 2} ${o.y + 7}h3`, '#2f5f35', .5)).join('')
        + R(111, 94, 4, 5, '#ffe48a', '#3b3f4a', .5) + R(84, 101, 6, 4, '#2f6fd6', '#1d4f9a', .4) + L('M87 102.2v1.6', '#fff', .6), 145),
      lay(16, P('M94 116H109L118 150H85Z', U('pfl'), '#8f8674', .5) + R(91, 112, 21, 4, '#bdb4a2', '#8f8674', .4) + P(`M${x1} 116h26l6-6h-26Z`, '#c9b89a', '#9a8460', .4), 160),
      lay(17, L(reihe(6, 80, 7).map(x => `M${x} 128V119`).join('') + 'M4 122H82M4 126H82' + reihe(124, 236, 7).map(x => `M${x} 128V119`).join('') + 'M122 122H236M122 126H236', '#fbfbf6', 1.6) + L('M74 130V118', '#3b3f4a', 1) + R(70, 114, 8, 5, '#e2583e', '#8a2a1a', .4), 170),
      lay(18, baum(206, 116, 46) + busch(34, 116, .9) + blumen(46, 140, 22, 6, ['#e86a8a', '#ffd75e', '#f4f1ea', '#b78cf0']) + blumen(170, 142, 18, 5, ['#ffd75e', '#e2583e', '#f4f1ea'])
        + [H.oe[1], H.oe[4]].map(o => `<rect x="${o.x + 1.2}" y="${o.y + 1.2}" width="${o.w - 2.4}" height="${o.h - 2.4}" fill="#ffe7a3" opacity=".55"/>`).join('') + rauch(122, 10) + vogel(176, 22) + vogel(188, 28, .8), 180)] };
  }
  /* ---------- Gaststätte mit Klinkerfassade: Mauern – Dach und Fenster – Terrasse und Schild ---------- */
  {
    const x0 = 46, x1 = 156, H = { x0, x1,
      oe: [{ x: 93, y: 86, w: 17, h: 26, t: 't' }, { x: 56, y: 88, w: 26, h: 16 }, { x: 121, y: 88, w: 26, h: 16 }],
      se: [{ d0: .25, d1: .75, y0: 88, y1: 104 }] };
    const g = geb(H), E0 = 78, FY = 50, ex0 = x0 - 6, ex1 = x1 + 6, fy = FY - 4.5;
    const rp = (x, y) => [x + 13 * (E0 - y) / (E0 - FY), y - 4.5 * (E0 - y) / (E0 - FY)];
    const dach = (yb, yt) => poly([rp(ex0, yb), rp(ex1, yb), rp(ex1, yt), rp(ex0, yt)]);
    const gieb = poly([[x1, 76], [x1 + DX, 76 - DY], [x1 + 13, fy + 2]]);
    const tisch = (x, y) => schatten(x, y + 1, 12, 2) + E(x, y - 8, 8, 2.4, '#f4f1ea', '#a79f8e', .5) + L(`M${x} ${y - 8}V${y}`, '#6b5a48', 1.2) + R(x - 12, y - 7, 4, 7, U('holz'), '#6e4520', .4) + R(x + 8, y - 7, 4, 7, U('holz'), '#6e4520', .4);
    const schirm = (x, y) => L(`M${x} ${y - 8}V${y - 30}`, '#6b5a48', 1) + P(`M${x - 15} ${y - 26}Q${x} ${y - 38} ${x + 15} ${y - 26}Z`, '#f4f1ea', '#a79f8e', .5) + P(`M${x - 15} ${y - 26}Q${x - 7} ${y - 35} ${x} ${y - 35}V${y - 26}Z`, '#e2583e', null) + P(`M${x + 7} ${y - 33}Q${x + 12} ${y - 30} ${x + 15} ${y - 26}H${x + 7}Z`, '#e2583e', null);
    SZ.restaurant = { bg: himmel + berge + huegel + R(0, 112, 240, 38, U('gras')) + baum(12, 110, 24) + baum(230, 110, 26, 1), L: [
      lay(1, P('M38 113H192L196 118H34Z', '#8a6440') + L('M34 117.5H196', '#6a4428', .6), 20), lay(1, L('M30 110V102M30 103H42M200 110V102M188 103H200', '#a87a48', 1.2) + L('M34 103.5H196', '#f4f4f0', .35), 30, 3),
      lay(1, erdhaufen(212, 114, 24), 25, 16), lay(1, bagger(226, 114, 1), 40, 4), lay(1, bauzaun(0, 30, 126) + bauzaun(200, 240, 126), 220, 16), lay(1, container(2, 113), 35, 16),
      lay(2, R(40, 110, 122, 5, U('schal'), '#8a5a2c', .4) + R(42, 111, 118, 3, U('bew')) + P(`M${x1 + 4} 110l26-9v5l-26 9Z`, U('schal'), '#8a5a2c', .4), 50, 3),
      lay(3, R(x0 - 2, 112, x1 - x0 + 4, 4, U('beton'), '#7d8492', .5) + P(`M${x1 + 2} 112l26-9v4l-26 9Z`, U('beton2'), '#7d8492', .5), 60),
      lay(3, palette(194, 114, '#c8704f', '#8a4a30') + palette(174, 121, '#c8704f', '#8a4a30'), 45, 12), lay(3, mischer(30, 120), 230, 11),
      lay(4, g.wand(100, 112, 'rz', 'rz2', '#8a4a30'), 100), lay(5, g.wand(80, 100, 'rz', 'rz2', '#8a4a30'), 101), lay(6, g.band(76, 80) + P(gieb, U('rz2'), '#8a4a30', .5) + R(128, 40, 8, 38, U('rz'), '#8a4a30', .5), 102),
      lay(5, geruest(40, 150, 112, [96, 78]), 200, 13),
      lay(7, L(reihe(ex0 + 2, ex1, 10).map(x => { const b = rp(x, FY); return `M${f1(x)} ${E0}L${f1(b[0])} ${f1(b[1])}`; }).join(''), '#a87a48', 1.6) + L(`M${ex0} ${E0}H${ex1}M${ex0 + 13} ${fy}H${ex1 + 13}`, '#8a5a2c', 2) + L(reihe(ex0 + 2, ex1, 10).map(x => `M${f1(x + 13)} ${fy}L${f1(x + 26)} ${E0 - 9}`).join(''), '#b88a58', 1, .7), 120),
      lay(7, L('M100 46V37', '#7a5030', 1) + C(100, 36, 4, U('laub')) + L('M98 38q-4 5-2 10M102 38q4 5 2 10', '#e2583e', .8), 125, 10),
      lay(8, P(dach(E0, FY), U('lat'), '#6e4520', .5), 121), lay(9, P(poly([rp(ex0, E0), rp(ex1, E0), rp(ex1, 64), rp(ex0, 64)]), U('zg'), '#6e2a16', .5), 122),
      lay(10, P(dach(E0, FY), U('zg'), '#6e2a16', .5) + L(`M${ex0 + 13} ${fy}H${ex1 + 13}`, '#7a2c18', 2.4) + P(poly([[ex1 + 13, fy], [ex1 + 26, E0 - 9], [ex1 + 26, E0 - 6.5], [ex1 + 13, fy + 2.5]]), '#8f3a22', '#6e2a16', .4)
        + P(poly([[ex1, E0], [ex1 + 13, fy], [ex1 + 13.6, fy + 2.8], [ex1 + .6, E0 + 2]]), '#e9dfcc', '#9c9483', .4) + R(128, 36, 8, 12, U('rz'), '#8a4a30', .5) + R(127, 46, 10, 2, '#9da4b1'), 123),
      lay(11, H.oe.map(o => g.fenster(o, '#f4f1ea')).join('') + H.se.map(o => g.sfenster(o)).join('') + H.oe.map(o => g.bank(o)).join(''), 130),
      lay(12, R(ex0 - 2, 78, ex1 - ex0 + 4, 2.5, '#b9c0c9', '#6f7685', .4) + L(`M${ex0} 80V112M${ex1 - 2} 80V112`, '#a3aab6', 1.6), 150),
      lay(13, P('M88 82H115L119 78H84Z', '#5d6878', '#3b3f4a', .5) + L('M86 82V84M117 82V84', '#3b3f4a', .8) + R(86, 112, 31, 3, '#bdb4a2', '#8f8674', .4), 155),
      lay(14, P('M20 116H200L214 140H6Z', U('pfl'), '#8f8674', .5) + L('M6 140H214', '#8f8674', .8), 30),
      lay(15, L('M46 84H26M30 84L46 92', '#3b3f4a', 1.2) + L('M30 84v3M42 84v3', '#3b3f4a', .6) + E(36, 96, 9, 8, '#2f5f35', '#d9c27a', .8) + C(36, 95, 4, '#f4f1ea') + L('M34 95h4M36 93v4', '#2f5f35', .8)
        + R(60, 76.5, 82, 2.5, '#d9c27a') + [56, 145].map(x => R(x, 81, 3, 4, '#3b3f4a') + C(x + 1.5, 86, 2, '#ffe48a', '#3b3f4a')).join(''), 156),
      lay(16, tisch(32, 134) + tisch(186, 134) + tisch(68, 138), 170),
      lay(17, schirm(32, 134) + schirm(186, 134) + R(56, 104, 26, 3, '#8a5a2c') + R(121, 104, 26, 3, '#8a5a2c') + blumen(69, 104, 11, 1, ['#e2583e', '#f4f1ea', '#ffd75e']) + blumen(134, 104, 11, 1, ['#e86a8a', '#ffd75e', '#f4f1ea']), 175),
      lay(18, L('M8 104Q40 112 70 104Q100 112 130 104Q170 112 210 102', '#4a4a4a', .6) + [16, 32, 50, 82, 100, 118, 146, 166, 188].map((x, i) => C(x, 106.5 + (i % 2), 1.6, ['#ffd75e', '#ffe7a3', '#ffb84a'][i % 3])).join('')
        + H.oe.slice(1).map(o => `<rect x="${o.x + 1.2}" y="${o.y + 1.2}" width="${o.w - 2.4}" height="${o.h - 2.4}" fill="#ffe7a3" opacity=".5"/>`).join('') + rauch(132, 34) + busch(206, 116, .8) + vogel(178, 24), 180)] };
  }
  /* ---------- Torturm mit Stadtmauer aus Bruchstein: Fundament und Torbogen (über einem Lehrgerüst) – Mauern mit ausgesparten Fenstern – Zinnen und Dach ---------- */
  {
    const tx0 = 92, tx1 = 148, dx = 16, dy = 6, GB = 120, BX = 120, BR = 12, BK = 96;   /* Turm, Tordurchgang mit Bogen (Mitte 120, Radius 12, Kämpfer 96) */
    const torLoch = `M${BX - BR} ${GB}V${BK}A${BR} ${BR} 0 0 1 ${BX + BR} ${BK}V${GB}Z`;
    const fenster = [[103, 64, 4, 12], [133, 64, 4, 12], [114, 50, 12, 12]];
    const loch = (yt, yb) => [yt >= BK ? `M${BX - BR} ${yt}h${2 * BR}V${yb}h${-2 * BR}Z` : yb <= BK && yt <= BK - BR ? `M${BX - BR} ${BK}A${BR} ${BR} 0 0 1 ${BX + BR} ${BK}Z` : ''].concat(fenster.map(([x, y, w, h]) => { const a = Math.max(y, yt), b = Math.min(y + h, yb); return b - a < .5 ? '' : (w > 8 && a <= y + 3 ? `M${x} ${b}V${y + 6}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + 6}V${b}Z` : `M${x} ${a}h${w}V${b}h${-w}Z`); })).join('');
    const turm = (yt, yb) => { const lo = loch(yt, yb);
      return (lo ? P(lo, U('innen')) : '') + PE(`M${tx0} ${yt}H${tx1}V${yb}H${tx0}Z` + lo, U('bst'), '#8f846c', .6) + P(poly([[tx1, yb], [tx1 + dx, yb - dy], [tx1 + dx, yt - dy], [tx1, yt]]), '#c3b9a3', '#8f846c', .6)
        + L(reihe(yt + 5, yb, 5).map(y => `M${tx1} ${y}l${dx} ${-dy}`).join(''), '#9c917b', .5) + L(`M${tx0} ${yt}H${tx1}l${dx} ${-dy}`, '#ece4d2', .6); };
    const mauer = (x0, x1, yt, yb, hell = 0) => R(x0, yt, x1 - x0, yb - yt, U('bst'), '#8f846c', .6) + L(`M${x0} ${yt}H${x1}`, '#ece4d2', .6) + (hell ? '' : `<rect x="${x0}" y="${yt}" width="${x1 - x0}" height="${yb - yt}" fill="#5a4a30" opacity=".08"/>`);
    const zinnen = (x0, x1, y, w = 7, gap = 5) => reihe(x0, x1 - w + .1, w + gap).map(x => R(x, y - 7, w, 7, U('bst'), '#8f846c', .5) + R(x, y - 8, w, 1.5, '#d9d0bc', '#8f846c', .3)).join('');
    const lehr = `<path d="M${BX - BR + 1} ${BK}A${BR - 1} ${BR - 1} 0 0 1 ${BX + BR - 1} ${BK}Z" fill="#c99258" stroke="#6e4520" stroke-width=".6"/>` + L(`M${BX} ${BK}V${BK - BR + 1}M${BX} ${BK}l-7-8M${BX} ${BK}l7-8M${BX - BR + 1} ${BK}V${GB}M${BX + BR - 1} ${BK}V${GB}M${BX - BR + 1} ${GB}L${BX + BR - 1} ${BK + 2}M${BX + BR - 1} ${GB}L${BX - BR + 1} ${BK + 2}M${BX - BR} ${BK + 1}H${BX + BR}`, '#8a5a2c', 1.3);
    const bogen = reihe(0, 9).map(i => { const a = Math.PI * (1 - i / 8), c = Math.cos(a), s = Math.sin(a); return `M${f1(BX + BR * c)} ${f1(BK - BR * s)}L${f1(BX + (BR + 5) * c)} ${f1(BK - (BR + 5) * s)}`; }).join('');
    const holzg = (x0, x1, lagen) => L(reihe(x0, x1 + .1, (x1 - x0) / 2).map(x => `M${x} ${GB}V${Math.min(...lagen) - 8}`).join('') + lagen.map(y => `M${x0 - 2} ${y}H${x1 + 2}`).join('') + `M${x0} ${GB}L${x1} ${lagen[0]}`, '#9a6a3c', 1.2) + lagen.map(y => R(x0 - 3, y - 1.5, x1 - x0 + 6, 1.8, '#c99258', '#6e4520', .3)).join('');
    SZ.mauer = { bg: himmel + berge + huegel + R(0, 118, 240, 32, U('gras')) + P('M106 120H134L156 150H84Z', U('weg')), L: [
      lay(1, P(`M${tx0 - 4} 118H${tx1 + dx + 2}L${tx1 + dx} 124H${tx0 - 2}Z`, '#6a4428') + R(14, 118, 76, 4, '#6a4428') + R(160, 118, 70, 4, '#6a4428'), 20, 3), lay(1, erdhaufen(204, 120, 22), 25, 7), lay(1, container(4, 119), 35, 17), lay(1, bauzaun(0, 14, 132) + bauzaun(226, 240, 132), 220, 17),
      lay(1, [0, 1, 2, 3, 4].map(i => E(176 + i * 7, 117 - (i % 2) * 3, 4, 3, '#cfc5ae', '#8f846c')).join('') + E(186, 111, 4, 3, '#d8cfbb', '#8f846c'), 45, 16),
      lay(2, R(tx0 - 4, 116, tx1 - tx0 + dx + 6, 5, U('beton2'), '#6f7685', .5) + R(14, 117, 76, 4, U('beton2'), '#6f7685', .4) + R(160, 117, 70, 4, U('beton2'), '#6f7685', .4), 60), lay(2, mischer(40, 124), 230, 9),
      lay(3, turm(BK, GB), 100), lay(3, holzg(80, 90, [100]) + holzg(166, 176, [100]), 210, 17),
      lay(4, lehr, 105, 6), lay(5, turm(BK - BR - 6, BK) + L(bogen, '#8f846c', .8) + P(`M${BX - 3} ${BK - BR - 6}h6l-1 6h-4Z`, '#e2dac9', '#8f846c', .5), 101),
      lay(6, R(14, 110, 6, 8, '#d8cfbb', '#8f846c', .5), 46),
      lay(7, turm(66, BK - BR - 6), 102), lay(7, holzg(80, 90, [100, 74]) + holzg(166, 176, [100, 74]), 211, 17), lay(8, turm(40, 66), 103), lay(8, holzg(80, 90, [100, 74, 48]) + holzg(166, 176, [100, 74, 48]), 212, 17),
      lay(9, mauer(18, 92, 96, 120), 90), lay(10, mauer(tx1 + dx, 226, 92, 118), 89), lay(11, R(18, 92, 74, 4, '#cfc5ae', '#8f846c', .5) + R(tx1 + dx, 88, 62, 4, '#cfc5ae', '#8f846c', .5), 91),
      lay(12, R(tx0 - 2, 38, tx1 - tx0 + 4, 3, '#d9d0bc', '#8f846c', .5) + P(`M${tx1 + 2} 38l${dx} ${-dy}v3l${-dx} ${dy}Z`, '#c3b9a3', '#8f846c', .4), 104),
      lay(13, zinnen(18, 92, 92) + zinnen(tx1 + dx + 2, 226, 88), 92),
      lay(14, L(`M${tx0 - 2} 37L${BX + 8} 8L${tx1 + 2} 37M${tx1 + 2} 37L${BX + 8} 8L${tx1 + dx + 2} 31M${BX - 10} 22H${BX + 26}M${tx0 + 8} 30H${tx1 + 6}`, '#a87a48', 1.6) + L(`M${BX - 6} 22L${BX + 8} 8L${BX + 20} 20`, '#8a5a2c', 1), 120),
      lay(15, P(`M${tx0 - 4} 38L${BX + 8} 7L${tx1 + 3} 38Z`, U('dach'), '#6e2a16', .6) + P(`M${tx1 + 3} 38L${BX + 8} 7L${tx1 + dx + 4} 32Z`, '#8f3a22', '#6e2a16', .6) + L(`M${tx0 + 6} 30H${tx1 - 3}M${tx0 + 14} 22H${tx1 - 9}M${tx0 + 21} 14H${tx1 - 14}`, '#8f3a22', .6, .8), 121),
      lay(16, P(torLoch, U('holz'), '#5a3618', .7) + L(`M${BX - 6} ${BK - 9}V${GB}M${BX} ${BK - 12}V${GB}M${BX + 6} ${BK - 9}V${GB}`, '#6e4520', .9) + L(`M${BX - 11} ${BK + 4}H${BX + 11}M${BX - 11} ${BK + 16}H${BX + 11}`, '#3b3f4a', 1.4) + C(BX - 3, 108, 1, '#f8c430') + C(BX + 3, 108, 1, '#f8c430')
        + P('M115 62V56A5 5 0 0 1 125 56V62Z', U('glas2'), '#3b3f4a', .5) + L('M120 51V62M115 57H125', '#3b3f4a', .5), 130),
      lay(17, laterne(100, 120, 14, 1) + laterne(140, 120, 14, 1) + R(BX - 4, 74, 8, 8, '#f4f1ea', '#8f846c', .5) + C(BX, 78, 3, 'none', '#3b3f4a') + L(`M${BX} 78v-2M${BX} 78h1.6`, '#3b3f4a', .6), 140),
      lay(18, fahne(BX + 8, 7, '#f8c430') + fahne(40, 85, '#2f6fd6') + fahne(200, 81, '#e2583e') + blumen(70, 132, 14, 3, ['#e86a8a', '#ffd75e', '#f4f1ea']) + blumen(176, 134, 14, 3, ['#ffd75e', '#b78cf0', '#f4f1ea']) + vogel(54, 30) + vogel(190, 36, .8), 150)] };
  }
  /* ---------- Fußgängerbrücke: Kofferdämme, Fundamente und Pfeiler – Stahlträger mit dem Mobilkran – Bohlen, Geländer, Laternen ---------- */
  {
    const WL = 100, PF = [[88, 100], [140, 152]], FE = [[56, 94], [94, 146], [146, 184]];
    const unterwasser = (x, w, y0 = WL, y1 = 150) => `<rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="#2a6c9c" opacity=".45"/>`;
    const pfeiler = ([a, b], yt) => R(a, yt, b - a, 146 - yt, U('stein'), '#8f846c', .6) + L(reihe(yt + 6, 146, 6).map(y => `M${a} ${y}H${b}`).join('') + reihe(yt + 6, 146, 12).map(y => `M${(a + b) / 2} ${y}v6`).join(''), '#a1967f', .5)
      + R(b - 4, yt, 4, 146 - yt, '#6d6452', null).replace('/>', ' opacity=".2"/>') + unterwasser(a, b - a) + R(a - 2, yt - 2, b - a + 4, 3, '#c9bfa8', '#8f846c', .5);
    const spund = ([a, b]) => R(a - 5, 94, b - a + 10, 12, '#7d8592', '#4a5262', .6) + L(reihe(a - 4, b + 5, 2.4).map(x => `M${x} 94v12`).join(''), '#5d6878', .5) + unterwasser(a - 5, b - a + 10, 101, 106);
    const traeger = ([a, b], f = '#5d6878', k = '#3b4250') => R(a, 87, b - a, 7, f, k, .5) + L(`M${a} 88.2H${b}M${a} 92.8H${b}` + reihe(a + 5, b, 7).map(x => `M${x} 88.5v4`).join(''), '#fff', .4, .3);
    const mobilkran = (x, y, tx, ty, hy, last = '') => R(x - 18, y - 9, 34, 6, '#e8a21f', '#9a6a00', .5) + R(x + 10, y - 15, 8, 6, U('glas'), '#9a6a00', .5) + [x - 13, x - 5, x + 3, x + 11].map(v => C(v, y - 2.5, 2.6, '#3b3f4a', '#22252c')).join('')
      + R(x - 14, y - 15, 14, 6, '#d9921c', '#9a6a00', .5) + L(`M${x - 8} ${y - 13}L${tx} ${ty}`, '#e8a21f', 3) + L(`M${x - 8} ${y - 13}L${tx} ${ty}`, '#9a6a00', .6) + L(`M${x - 20} ${y - 3}h-4v3M${x + 14} ${y - 3}h4v3`, '#5d6878', 1.2)
      + L(`M${tx} ${ty}V${hy}`, '#3b3f4a', .5) + P(`M${tx - 1.5} ${hy}h3l-1.5 3Z`, '#3b3f4a') + last;
    SZ.bruecke = { bg: himmel + berge + huegel + R(0, WL, 240, 50, U('wasser')) + `<rect x="0" y="${WL}" width="240" height="6" fill="#bfe3f5" opacity=".35"/>` + L('M70 118h12M118 134h14M150 116h10M96 142h10M200 140h10M30 146h12', '#bfe6fa', 1.1, .8)
        + P('M0 90H46Q56 98 60 150H0Z', U('gras')) + P('M240 90H194Q184 98 180 150H240Z', U('gras')) + L('M8 104q-1-8 1-12M12 106q0-9 3-13M228 104q1-8-1-12M232 107q0-9-3-13', '#4f8a3c', 1.1), L: [
      lay(1, PF.map(spund).join(''), 50, 6), lay(1, bauzaun(0, 40, 104) + container(196, 90), 220, 17), lay(1, schild(30, 100), 210),
      lay(2, PF.map(([a, b]) => R(a - 3, 99, b - a + 6, 4, U('beton2'), '#6f7685', .5) + L(reihe(a, b + 1, 3).map(x => `M${x} 99v-4`).join(''), '#8a5a3c', .6)).join('') + L('M84 97Q70 92 60 96', '#3b3f4a', 1.4) + L('M60 96q-4 2-6 6', '#7fc4ea', 1.6), 55, 4),
      lay(3, P('M42 84H58V104H46Q50 96 42 90Z', U('beton'), '#7d8492', .6) + P('M198 84H182V104H194Q190 96 198 90Z', U('beton'), '#7d8492', .6) + R(42, 82, 16, 3, U('beton2'), '#6f7685', .4) + R(182, 82, 16, 3, U('beton2'), '#6f7685', .4), 60),
      lay(4, PF.map(([a, b]) => R(a - 1, 95, b - a + 2, 7, U('schal'), '#8a5a2c', .4) + L(reihe(a + 2, b, 3).map(x => `M${x} 95v-5`).join(''), '#8a5a3c', .7)).join(''), 65, 5),
      lay(5, PF.map(p => pfeiler(p, 94)).join(''), 62),
      lay(6, PF.map(([a, b]) => R(a + 1, 92, 4, 2, '#3b3f4a') + R(b - 5, 92, 4, 2, '#3b3f4a')).join(''), 63),
      lay(6, mobilkran(24, 90, 72, 30, 80), 230, 7), lay(7, mobilkran(24, 90, 112, 26, 80, L('M104 80l-8 7M120 80l8 7', '#3b3f4a', .5) + traeger([96, 128])), 230, 8), lay(8, mobilkran(24, 90, 150, 30, 80, L('M150 80l-6 7M162 80l6 7', '#3b3f4a', .5) + traeger([140, 172])), 230, 9),
      lay(9, mobilkran(24, 90, 76, 40, 70), 230, 13),
      lay(7, traeger(FE[0]), 70), lay(8, traeger(FE[1]), 70), lay(9, traeger(FE[2]), 70),
      lay(10, L(reihe(60, 182, 8).map(x => `M${x} 87.5v6.5`).join('') + reihe(58, 182, 16).map(x => `M${x} 94L${x + 8} 87.5M${x + 8} 87.5L${x + 16} 94`).join(''), '#3b4250', .6), 71),
      lay(11, FE.map(f => traeger(f, '#3f7a62', '#26503f')).join(''), 72),
      lay(12, R(54, 85, 132, 2.4, U('holz'), '#6e4520', .4), 73),
      lay(13, reihe(54, 94, 5).map((x, i) => R(x, 82, 4.6, 3.2, i % 2 ? '#d7a86c' : '#cf9d60', '#8a5a2c', .4)).join(''), 74),
      lay(14, reihe(94, 186, 5).map((x, i) => R(x, 82, 4.6, 3.2, i % 2 ? '#d7a86c' : '#cf9d60', '#8a5a2c', .4)).join(''), 74),
      lay(15, L(reihe(54, 187, 11).map(x => `M${x} 82V68`).join(''), '#3b4250', 1.5), 80),
      lay(16, L('M52 68H188', '#8a5a2c', 2.2) + L(reihe(56, 186, 2.75).map(x => `M${x} 81V70`).join(''), '#4a5262', .45) + L('M52 76H188', '#3b4250', .7), 81),
      lay(17, [76, 120, 164].map(x => laterne(x, 68, 12, 1)).join('') + L('M44 82h6', '#3b3f4a', 1), 82),
      lay(18, L('M76 50Q98 60 120 50Q142 60 164 50', '#4a4a4a', .7) + [84, 97, 110, 130, 143, 156].map((x, i) => P(`M${x - 3} ${54 + (i % 3 === 1 ? 1.5 : 0)}h6l-3 7Z`, ['#e2583e', '#f8c430', '#2f6fd6'][i % 3], '#555', .4)).join('')
        + boot(118, 124) + ente(206, 126) + ente(220, 134) + blumen(18, 118, 14, 4, ['#f4f1ea', '#ffd75e', '#e86a8a']) + blumen(222, 116, 12, 4, ['#ffd75e', '#f4f1ea']) + vogel(36, 34) + vogel(48, 40, .8), 90)] };
  }
  /* ---------- Hochhaus: Baugrube mit Verbau, Bodenplatte, Keller – Betonkern und Stahlskelett – Fassade, Ausbau, Außenanlagen ---------- */
  {
    const HB = 112, hy = i => HB - 8 * i, SX = [88, 104, 120, 136, 152];
    const skelett = (a, b) => { const y0 = hy(b), y1 = hy(a); return L(SX.map(x => `M${x} ${y0}V${y1}`).join('') + `M162 ${y0 - 5}V${y1 - 5}`, '#5d6878', 2.4)
        + L(SX.map(x => `M${x} ${y0}V${y1}`).join(''), '#aeb8c6', .9) + L(reihe(a + 1, b + 1).map(i => `M87 ${hy(i)}H153l10-5`).join(''), '#5d6878', 2)
        + L(reihe(a, b).map(i => `M104 ${hy(i + 1)}L120 ${hy(i)}M136 ${hy(i + 1)}L152 ${hy(i)}`).join(''), '#8a95a6', .7) + reihe(a + 1, b + 1).map(i => R(88, hy(i), 64, 1.4, '#c3c8d1')).join(''); };
    const kern = (a, b) => R(112, hy(b), 16, hy(a) - hy(b), U('beton'), '#7d8492', .5) + L(reihe(a + 1, b).map(i => `M112 ${hy(i)}h16`).join(''), '#a3aab6', .5) + L(`M118 ${hy(b)}v${hy(a) - hy(b)}`, '#cfd3da', .5);
    const fassade = (a, b) => { const y0 = hy(b), y1 = hy(a); return R(88, y0, 64, y1 - y0, U('glas')) + P(`M152 ${y0}L162 ${y0 - 5}V${y1 - 5}L152 ${y1}Z`, U('glas2'))
        + L(reihe(a + 1, b).map(i => `M88 ${hy(i)}H152l10-5`).join('') + [96, 104, 112, 120, 128, 136, 144].map(x => `M${x} ${y0}V${y1}`).join(''), '#e8f3fa', .45)
        + L(reihe(a, b).map(i => `M93 ${hy(i) - 2}l4-5M125 ${hy(i) - 2}l4-5`).join(''), '#fff', .7, .6) + L(`M88 ${y0}V${y1}M152 ${y0}V${y1}`, '#3e5f80', 1)
        + L(reihe(a, b).map(i => `M88 ${hy(i) - .5}H152`).join(''), '#3e5f80', .7); };
    const licht = (a, b) => reihe(a, b).map(i => [0, 1, 2, 3, 4, 5, 6, 7].filter(j => hash(i * 9 + j) > .5).map(j => `<rect x="${88.6 + 8 * j}" y="${hy(i + 1) + 1}" width="6.8" height="5.6" fill="#ffe7a3" opacity=".8"/>`).join('')).join('');
    SZ.hochhaus = { bg: himmel + P('M0 112V84h16V70h14v20h12V76h20v36M172 112V86h14V72h18v18h12V80h24v32Z', '#b7c8db') + R(0, 66, 240, 46, U('dunst'))
        + R(0, 106, 240, 8, U('gras')) + R(0, 113, 240, 37, U('erde')) + L('M0 113H240', '#5a3820', .8) + L('M0 126q60 3 120 0t120 1M0 139q70-3 140 0t100-1', '#7a5234', .8, .6) + reihe(6, 236, 23).map(x => C(x, 120 + hash(x) * 26, 1.3, '#a7835d')).join(''), L: [
      lay(1, P('M80 113H164L162 128H82Z', '#3d2817'), 20, 2), lay(1, bauzaun(0, 66, 108) + bauzaun(178, 240, 108), 220, 18), lay(1, container(2, 106) + container(2, 94), 35, 18), lay(1, erdhaufen(36, 107, 34), 25, 7),
      lay(1, bagger(222, 107), 40, 7),
      lay(2, P('M78 113H166L162 147H82Z', '#3d2817') + P('M82 147H162L160 143H84Z', '#2e1e11'), 20, 6),
      lay(2, L('M80 113L83 147M164 113L161 147', '#6b7385', 2.6) + L(reihe(115, 146, 3.4).map(y => `M${80 + (y - 113) * .09} ${y}h3M${164 - (y - 113) * .09} ${y}h-3`).join(''), '#8a95a6', .7) + L('M76 116H168M76 130H168', '#5d6878', 1) + R(74, 113, 4, 4, '#3b3f4a') + R(166, 113, 4, 4, '#3b3f4a'), 22, 6),
      lay(3, R(84, 140, 76, 6, U('schal'), '#8a5a2c', .4) + R(86, 141, 72, 4, U('bew')), 30, 4), lay(4, schatten(122, 146, 40, 2) + R(84, 140, 76, 6, U('beton2'), '#6f7685'), 31),
      lay(4, kran(58, 112, 8, 108, 22, 128, 40, ''), 15, 16),
      lay(5, R(84, 115, 5, 25, U('beton'), '#8d94a3') + R(155, 115, 5, 25, U('beton'), '#8d94a3') + R(89, 126, 66, 3, U('beton2'), '#6f7685') + R(84, 110, 76, 5, U('beton'), '#8d94a3') + L('M104 129V140M120 129V140M136 129V140M104 115V126M120 115V126M136 115V126', '#9aa1ae', 2), 40),
      lay(6, P('M80 113H84V146H82ZM160 113H164L162 146H160Z', '#7a5234') + L('M80 120h4M80 128h4M80 136h4M160 120h4M160 128h4M160 136h4', '#94643f', .8), 41), lay(6, walze(196, 112), 42, 8),
      lay(7, kern(0, 4) + skelett(0, 2), 100), lay(8, kern(4, 8) + skelett(2, 4), 101), lay(9, skelett(4, 6), 102), lay(10, skelett(6, 8), 103), lay(11, kern(8, 10) + skelett(8, 10) + L('M87 32H153l10-5', '#5d6878', 2.4), 104),
      lay(9, L('M128 9V30', '#3b3f4a', .5) + R(96, 30, 32, 3, '#5d6878', '#3b3f4a', .4), 230, 10), lay(10, L('M128 9V20', '#3b3f4a', .5) + R(104, 20, 40, 2, '#5d6878', '#3b3f4a', .4), 230, 11),
      lay(12, L('M120 31V19', '#7a5030', 1.2) + C(120, 17, 4.5, U('laub')) + L('M118 19q-5 6-3 12M122 19q5 6 3 12', '#e2583e', .9) + L('M120 20q-4 7 0 11', '#4a8fd6', .9), 110, 14),
      lay(12, R(86, 30, 68, 3, U('beton2'), '#6f7685', .4) + P('M154 30l10-5v3l-10 5Z', '#9da4b1'), 105),
      lay(13, fassade(0, 3), 120), lay(14, fassade(3, 7), 121), lay(15, fassade(7, 10), 122),
      lay(13, L('M156 32V112M158 32V112', '#3b3f4a', .4) + R(150, 72, 10, 4, '#e8a21f', '#9a6a00', .4), 125, 16),
      lay(16, R(86, 26, 68, 6, U('beton2'), '#6f7685') + P('M154 26l10-5v6l-10 5Z', '#9da4b1') + R(104, 16, 30, 10, U('beton'), '#8d94a3') + L('M108 21h22', '#9aa1ae', .8) + L('M120 16V2', '#3b3f4a', 1.3) + C(120, 2.6, 1.7, '#e2583e'), 123),
      lay(17, licht(0, 10) + R(104, 100, 32, 3, '#3b3f4a') + R(108, 103, 24, 9, U('glas2'), '#3a4452', .5) + L('M120 103v9', '#cfe3f2', .7), 124),
      lay(18, R(0, 106, 240, 8, U('gras')) + P('M100 112H140L150 114H90Z', U('pfl')) + baum(30, 108, 30) + baum(66, 109, 22, 1) + busch(16, 109, .8) + busch(186, 110, 1.3) + busch(204, 110, 1.2) + baum(196, 109, 26) + baum(226, 109, 30, 1)
        + blumen(172, 111, 8, 3, ['#e86a8a', '#ffd75e', '#f4f1ea']) + fahne(96, 108, '#4a8fd6') + fahne(144, 108, '#f8c430') + busch(98, 26, .45) + busch(144, 26, .45) + vogel(56, 26) + vogel(68, 20, .8), 60)] };
  }
  /* ---------- Aufforstung: Fläche räumen, Zaun, Pflanzung – Jungwald pflegen – Hochwald ---------- */
  {
    const WP = [[40, 80], [95, 74], [150, 78], [205, 74], [62, 102], [117, 100], [172, 104], [222, 100], [28, 130], [88, 132], [148, 130], [206, 134]];
    const GR = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11]];
    const setz = (x, y) => E(x, y, 4.5, 1.4, '#7a5234') + L(`M${x} ${y}v-5`, '#5d7a2c', 1) + P(`M${x} ${y - 3.5}q-4-.4-4.6-3.8q3.8 0 4.6 3.8Z`, '#6fbf4c', '#3f7f2c', .4) + P(`M${x} ${y - 4.6}q3.8-.4 4.2-3.8q-3.8.3-4.2 3.8Z`, '#86cf5c', '#3f7f2c', .4)
      + R(x + 3, y - 9, 1, 9, '#c9b48c');   /* Pflanzstab */
    const stumpf = (x, y) => E(x, y, 4.5, 1.6, '#6a4428') + R(x - 4, y - 3, 8, 3, '#8a5a3c', '#5a3820', .4) + E(x, y - 3, 4, 1.4, '#c9a06a', '#8a5a3c', .4) + C(x, y - 3, .8, '#a07650');
    const baumart = (i, h) => i % 2 ? baum(WP[i][0], WP[i][1], h, i % 4 === 1) : tanne(WP[i][0], WP[i][1], h * 1.12);
    const stufe = (h, a, b) => WP.map((p, i) => lay(a, baumart(i, h), p[1] * 10 + 1, b));
    const zaunpf = [[14, 146], [60, 146], [106, 146], [152, 146], [198, 146], [234, 146], [234, 112], [234, 82], [6, 112], [6, 82]];
    SZ.wald = { bg: himmel + berge + P('M0 70Q80 46 160 62T240 56V150H0Z', U('gras2')) + P('M0 108Q90 90 240 104V150H0Z', U('gras')), L: [
      lay(1, [[30, 92], [80, 86], [134, 96], [190, 88], [52, 122], [112, 118], [168, 124], [224, 120], [20, 142], [130, 144]].map(([x, y]) => stumpf(x, y)).join(''), 600, 15),
      lay(1, P('M150 140q10-12 26-10q8 4 10 10Z', '#8a6a3c', '#5a3820', .5) + L('M152 138l20-6M158 140l18-8M160 134l14 2', '#6e4a24', .8), 1500, 4), lay(1, schild(12, 140), 1600),
      lay(2, L('M0 84Q120 74 240 80M0 108Q120 98 240 104M0 136Q120 126 240 132', '#7a5a3c', 3, .35), 50),
      lay(3, L(zaunpf.map(([x, y]) => `M${x} ${y}v-14`).join(''), '#8a5a3c', 1.4) + L('M6 132H234M6 138H234M234 132V68M6 132V68', '#a3acb8', .6) + L('M6 135H234', '#a3acb8', .3) + L(reihe(10, 234, 4).map(x => `M${x} 132v6`).join(''), '#a3acb8', .25), 1450, 14),
      ...GR.map((g, k) => g.map(i => lay(4 + k, setz(...WP[i]), WP[i][1] * 10, 7))).flat(),
      ...stufe(12, 7, 9), ...stufe(18, 9, 11), ...stufe(25, 11, 13), ...stufe(34, 13, 15), ...stufe(46, 15, 99),
      lay(8, [[60, 92], [130, 88], [190, 96], [96, 118], [40, 120], [182, 120], [60, 142], [120, 142]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="3" fill="#c7e3a6" opacity=".55"/>`).join(''), 60, 13),
      lay(10, [[52, 108], [142, 104], [100, 84]].map(([x, y]) => E(x, y, 6, 2, '#8a6a3c') ).join(''), 61, 15),
      lay(12, L('M214 118L220 82M228 118L222 82M216 108h10M217 98h9M218 90h7', '#8a5a2c', 1.4) + P('M214 82h16v-8h-16Z', '#a87a48', '#6e4520', .5) + P('M212 74l10-6l10 6Z', '#6e4520') , 1180),
      lay(16, P('M0 150Q60 128 110 126T240 118V124Q180 128 110 134T20 150Z', U('weg'), '#c9b48c', .5) + R(140, 122, 18, 2.4, U('holz'), '#6e4520', .4) + L('M142 124.4v4M156 124.4v4', '#5a3820', 1), 1260),
      lay(17, [[132, 144], [140, 146], [100, 140]].map(([x, y]) => R(x - .8, y - 4, 1.6, 4, '#f2ead8') + P(`M${x - 4} ${y - 3.5}q4-6 8 0Z`, '#d9442e', '#8a2a1a', .5) + C(x - 1.5, y - 5.5, .7, '#fff')).join('')
        + P('M188 124q2-6 8-6q3-4 6 0l1 3h-2v6h-1.5v-5h-8v5h-1.5Z', '#9a6a3c', '#5a3820', .4) + L('M200 116l2-4M201 116l3-3', '#5a3820', .6), 1450),
      lay(18, vogel(70, 16) + vogel(84, 22, .8) + vogel(176, 12) + blumen(60, 146, 16, 3, ['#f4f1ea', '#ffd75e', '#e86a8a']) + blumen(18, 146, 10, 3, ['#ffd75e', '#b78cf0']), 1600)] };
  }
  /* ---------- Park: Wege, Teich und Beete – Bäume, Hecken, Rasen – Brunnen, Blumen, Bänke ---------- */
  {
    const beet = (x, y) => E(x, y + 1, 20, 8, '#6a4428') + E(x, y, 19, 7.5, U('erde'), '#5a3820') + L(`M${x - 14} ${y}h28M${x - 10} ${y - 3}h20M${x - 10} ${y + 3}h20`, '#7a5234', .5);
    const jung = (x, y, h) => baum(x, y, h) + L(`M${x - 5} ${y}L${x} ${y - h * .45}M${x + 5} ${y}L${x} ${y - h * .45}M${x - 5} ${y - h * .3}H${x + 5}`, '#c9a06a', .9);
    const WEG = 'M6 132Q70 102 120 114T234 94V107Q170 114 120 128T6 146Z';
    SZ.park = { bg: himmel + P('M0 70V54h16l8-6l8 6h14V46h20v24M60 70V50l10-7l10 7v20M150 70V48h18l9-6l9 6v22M196 70V52h22v-6h22v24Z', '#c9b9a6') + R(0, 44, 240, 28, U('dunst')) + R(0, 68, 240, 82, '#b8b07a')
        + reihe(0, 30).map(i => `<ellipse cx="${f1(hash(i) * 240)}" cy="${f1(72 + hash(i + 50) * 76)}" rx="${f1(6 + hash(i + 9) * 10)}" ry="2.4" fill="#8fb35e" opacity=".6"/>`).join(''), L: [
      lay(1, L('M8 132l2-7M230 94l2-7M120 112l1-7M168 82l1-6', '#c9a06a', 1.2) + L('M10 128Q70 98 120 110T232 90', '#f4f4f0', .4), 40, 3), lay(1, bagger(214, 140), 1500, 6), lay(1, bauzaun(0, 70, 150), 1600, 16), lay(1, container(196, 72), 30, 16),
      lay(2, P(WEG, U('kies'), '#7d776a', .4), 100), lay(3, P(WEG, U('weg'), '#b49c72', .6) + L('M6 132Q70 102 120 114T234 94M6 146Q70 116 120 128T234 107', '#9a917c', 1.1) + L('M30 134l2-1M64 122l2-1M150 116l2-1M200 104l2-1', '#b8a47c', 1.2), 101),
      lay(4, E(168, 85, 27, 10.5, '#5a3820') + E(168, 84, 24, 8, '#3d2817'), 60), lay(5, E(168, 84, 24, 8, '#3f4650') + E(168, 85, 27, 10.5, 'none', '#b9b3a6', 2.2), 61), lay(6, E(168, 84, 22, 7, U('teich')) + L('M156 84h8M172 86h7', '#cfeaf8', 1, .8), 62),
      lay(6, beet(55, 92) + beet(112, 95) + beet(200, 130), 70),
      lay(10, R(0, 68, 240, 82, U('gras')), 10),
      lay(7, jung(24, 96, 26), 960, 11), lay(8, jung(220, 130, 26), 1300, 11), lay(11, baum(24, 96, 46, 1) + baum(220, 130, 46), 1300),
      lay(9, L('M10 70H230', '#2f6a2a', .5) + reihe(10, 230, 11).map(x => E(x + 5.5, 69, 3.4, 2.6, U('busch'))).join(''), 50, 11),
      lay(11, L('M10 70H230', '#2f6a2a', .5) + reihe(10, 230, 11).map(x => E(x + 5.5, 69, 6.2, 4.5, U('busch'))).join('') + busch(86, 120, .8) + busch(150, 106, .7) + busch(232, 90, .6), 50),
      lay(12, `<ellipse cx="120" cy="86" rx="40" ry="5" fill="#b3d98a" opacity=".5"/>`, 15),
      lay(13, E(168, 72, 6, 2, '#c9bfa8', '#8f846c', .5) + R(165, 72, 6, 12, '#c9bfa8', '#8f846c', .5), 120),
      lay(14, L('M168 70V58', '#d9eef9', 1.6) + L('M168 58q-9 2-10 12M168 58q9 2 10 12M168 62q-5 2-6 9M168 62q5 2 6 9', '#e8f6fc', 1.3, .9), 121),
      lay(15, blumen(55, 93, 15, 5, ['#e86a8a', '#f4f1ea', '#ffd75e']) + blumen(112, 96, 15, 5, ['#ffd75e', '#e2583e', '#f4f1ea']) + blumen(200, 131, 15, 5, ['#b78cf0', '#f4f1ea', '#ffd75e']), 71),
      lay(16, R(84, 126, 22, 3, U('holz'), '#6e4520') + R(84, 131, 22, 3, U('holz'), '#6e4520') + L('M87 134v6M103 134v6M86 126v8M104 126v8', '#3b3f4a', 1.2) + laterne(142, 124, 22) + laterne(60, 140, 22), 1340),
      lay(17, L('M20 122L28 102L36 122M28 102h22M42 122L50 102L58 122', '#c9504a', 1.4) + L('M34 102v10M44 102v10', '#3b3f4a', .5) + R(31, 112, 6, 1.6, '#3b3f4a') + R(41, 112, 6, 1.6, '#3b3f4a') + E(39, 124, 20, 3, U('sand')), 1220),
      lay(18, ente(150, 86) + ente(184, 87) + vogel(60, 22) + vogel(76, 28, .8) + blumen(40, 140, 14, 3, ['#f4f1ea', '#ffd75e']) + blumen(176, 120, 12, 3, ['#e86a8a', '#f4f1ea']), 1400)] };
  }
  /* ---------- Kanal unter der Straße (Schnitt): Straße öffnen, Graben mit Verbau – Sandbett, Rohre, Schächte – lagenweise verfüllen, Asphalt ---------- */
  {
    const T0 = 44, T1 = 196, SO = 142;   /* Graben links, rechts, Sohle */
    const ry = x => 128 + (x - T0) * 4 / (T1 - T0);   /* Rohrachse mit Gefälle nach rechts */
    const rohr = (a, b) => { const p = [[a, ry(a) - 4.5], [b, ry(b) - 4.5], [b, ry(b) + 4.5], [a, ry(a) + 4.5]]; return P(poly(p), U('beton2'), '#5d6878', .5) + L(`M${a + 1} ${f1(ry(a) - 2.6)}L${b - 1} ${f1(ry(b) - 2.6)}`, '#e6e8ec', .9, .7) + P(poly([[b - 3, ry(b) - 5.5], [b + 1, ry(b) - 5.5], [b + 1, ry(b) + 5.5], [b - 3, ry(b) + 5.5]]), '#8d94a3', '#5d6878', .4); };
    const schacht = x => R(x - 7, 106, 14, ry(x) + 6 - 106, U('beton'), '#6f7685', .5) + L(reihe(112, ry(x) + 4, 8).map(y => `M${x - 7} ${y}h14`).join(''), '#9aa1ae', .5) + L(reihe(110, ry(x) - 4, 4).map(y => `M${x - 3} ${y}h6`).join(''), '#5d6878', .8) + R(x - 9, 104, 18, 3, U('beton2'), '#6f7685', .4);
    const verbau = (yb = SO) => [T0, T1 - 3].map(x => R(x, 106, 3, yb - 106, '#7d8592', '#4a5262', .5) + L(reihe(110, yb, 8).map(y => `M${x} ${y}h3`).join(''), '#5d6878', .4)).join('') + L(reihe(114, yb - 6, 12).map(y => `M${T0 + 3} ${y}H${T1 - 3}`).join(''), '#c0c6cf', 1.4) + L(reihe(114, yb - 6, 12).map(y => `M${T0 + 3} ${y}H${T1 - 3}`).join(''), '#6b7385', .4);
    const auto = (x, y, c) => R(x - 12, y - 7, 24, 5, c, '#3b3f4a', .5, 2) + P(`M${x - 7} ${y - 7}l3-4h8l3 4Z`, U('glas'), '#3b3f4a', .4) + C(x - 7, y - 1.5, 2.2, '#2a2a2a') + C(x + 7, y - 1.5, 2.2, '#2a2a2a');
    SZ.kanal = { bg: himmel + stadtsil(100) + R(0, 106, 240, 44, U('erde')) + L('M0 120q60 3 120 0t120 1M0 146q70-3 140 0t100-1', '#7a5234', .8, .6) + reihe(8, 236, 19).map(x => C(x, 116 + hash(x) * 30, 1.2, '#a7835d')).join('')
        + R(0, 98, 240, 8, U('asph')) + L('M0 98H240', '#3f4650', .8) + R(0, 104, 240, 3, U('kies')), L: [
      lay(1, L('M8 102h20M48 102h20M88 102h20M128 102h20M168 102h20M208 102h20', '#f4f4f0', 1.4), 20, 2), lay(1, L(`M${T0} 98v8M${T1} 98v8`, '#2a2a2a', 1) + bake(10, 86, 22) + bake(206, 86, 22), 220, 17), lay(1, schild(30, 96), 221, 17), lay(1, container(2, 97, 22), 30, 17),
      lay(2, R(T0, 98, T1 - T0, 9, '#6a4428') + P(`M${T0} 106H${T1}L${T1 - 4} 118H${T0 + 4}Z`, '#3d2817'), 40, 4), lay(2, bagger(214, 98, 1), 230, 13), lay(2, erdhaufen(222, 98, 18), 50, 14),
      lay(3, P(`M${T0} 106H${T1}V128H${T0}Z`, '#3d2817'), 41, 4), lay(4, P(`M${T0} 98H${T1}V${SO}H${T0}Z`, '#3d2817') + L(`M${T0} ${SO}H${T1}`, '#2e1e11', 1.2), 42),
      lay(5, verbau(), 90, 13), lay(6, L(`M${T1 - 10} ${SO - 2}V100H${T1 + 12}`, '#3b3f4a', 1.6) + R(T1 - 14, SO - 6, 8, 5, '#2f6fd6', '#1d4f9a', .4) + L(`M${T1 + 12} 100q4 1 6 5`, '#7fc4ea', 1.4), 95, 13),
      lay(7, P(`M${T0 + 3} ${SO}H${T1 - 3}V${ry(T1) + 5}L${T0 + 3} ${ry(T0) + 5}Z`, U('sand'), '#b8a26a', .4), 60),
      lay(8, rohr(T0 + 4, 82) + rohr(82, 120), 70), lay(9, rohr(120, 158) + rohr(158, T1 - 4), 70),
      lay(10, schacht(70), 72), lay(11, schacht(170) + L(`M${T0 + 3} 118L60 ${f1(ry(60) - 2)}`, '#8d94a3', 3) + L(`M${T0 + 3} 118L60 ${f1(ry(60) - 2)}`, '#5d6878', .5), 73),
      lay(12, P(`M${T0 + 3} ${f1(ry(T0) + 5)}L${T1 - 3} ${f1(ry(T1) + 5)}V${f1(ry(T1) - 10)}L${T0 + 3} ${f1(ry(T0) - 10)}Z`, U('sand'), '#b8a26a', .4) , 65),
      lay(13, P(`M${T0} ${f1(ry(T0) - 10)}L${T1} ${f1(ry(T1) - 10)}V114H${T0}Z`, '#94643f') + L('M48 122h144M48 116h144', '#7a5234', .7, .7), 66), lay(13, R(150, 108, 12, 6, U('gelb'), '#9a6a00', .5) + L('M156 108l-10-8', '#3b3f4a', 1), 230, 15),
      lay(14, R(T0, 104, T1 - T0, 10, U('kies'), '#7d776a', .4), 67),
      lay(15, R(T0, 100, T1 - T0, 5, '#5a5f68', '#3f4650', .4), 77), lay(15, walze(200, 98), 231, 17),
      lay(16, R(T0, 98, T1 - T0, 3, U('asph')) + L(`M${T0} 98H${T1}`, '#3f4650', .8) + E(70, 98.5, 6, 1.4, '#2a2a2a') + E(170, 98.5, 6, 1.4, '#2a2a2a'), 78),
      lay(17, L('M8 102h20M48 102h20M88 102h20M128 102h20M168 102h20M208 102h20', '#f4f4f0', 1.4) + L('M0 99H240', '#f4f4f0', .5), 79),
      lay(18, auto(60, 100, '#e2583e') + auto(176, 104, '#2f6fd6') + laterne(20, 98, 26, 1) + laterne(222, 98, 26, 1) + busch(110, 98, .55) + vogel(60, 30) + vogel(74, 24, .8), 240)] };
  }
  /* ---------- Stromleitung: Fundamente und Masten – Seile ziehen – Umspannwerk, Laternen, Licht im neuen Stadtteil ---------- */
  {
    const MS = [[30, 118, 70], [88, 112, 66], [146, 106, 62]];
    const mast = ([x, y, h], teil = 1) => { const ht = h * teil; return L(`M${x - 7} ${y}L${f1(x - 7 + 5 * teil)} ${y - ht}M${x + 7} ${y}L${f1(x + 7 - 5 * teil)} ${y - ht}` + reihe(1, 5 * teil + .01).map(i => { const a = y - h * i / 5, b = y - h * (i - 1) / 5, wa = 7 - 5 * i / 5, wb = 7 - 5 * (i - 1) / 5; return `M${f1(x - wb)} ${f1(b)}L${f1(x + wa)} ${f1(a)}M${f1(x + wb)} ${f1(b)}L${f1(x - wa)} ${f1(a)}`; }).join(''), '#6b7385', 1.1); };
    const trav = ([x, y, h]) => L(`M${x - 14} ${y - h + 6}H${x + 14}M${x - 10} ${y - h + 14}H${x + 10}M${x} ${y - h}V${y - h - 6}`, '#5d6878', 1.6) + L(`M${x - 13} ${y - h + 6}v3M${x + 13} ${y - h + 6}v3M${x - 9} ${y - h + 14}v3M${x + 9} ${y - h + 14}v3`, '#b9d8f0', 1.6);
    const seil = (a, b, d = 9) => L(`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + d} ${b[0]} ${b[1]}`, '#3b3f4a', .7);
    const pt = (i, k) => { const d = [-13, 13, -9, 9][k]; return [MS[i][0] + d, MS[i][1] - MS[i][2] + (k < 2 ? 9 : 17)]; };
    const feld = (i, j, ks, d) => ks.map(k => seil(pt(i, k), pt(j, k), d)).join('');
    const haus = (x, w, an) => P(`M${x} 140h${w}v-16l${-w / 2} -10l${-w / 2} 10Z`, U('putz'), '#b49c72', .6) + P(`M${x - 2} 125l${w / 2 + 2} -12l${w / 2 + 2} 12`, 'none', '#8f3a22', 2.2)
      + [x + w * .22, x + w * .6].map(v => R(f1(v), 128, 8, 6, an ? '#ffe7a3' : U('glas2'), '#8f846c', .4)).join('');
    const kranwagen = (x, y, tx, ty, last = '') => R(x - 16, y - 8, 30, 5, '#e8a21f', '#9a6a00', .5) + R(x + 8, y - 13, 7, 5, U('glas'), '#9a6a00', .4) + [x - 11, x - 3, x + 5, x + 11].map(v => C(v, y - 2, 2.3, '#3b3f4a')).join('') + L(`M${x - 6} ${y - 11}L${tx} ${ty}`, '#e8a21f', 2.6) + L(`M${tx} ${ty}v8`, '#3b3f4a', .5) + last;
    SZ.strom = { bg: himmel + berge + huegel + P('M0 104Q90 92 240 100V150H0Z', U('gras')), L: [
      lay(1, P('M0 146Q100 132 240 112V120Q110 140 20 150H0Z', U('kies'), '#7d776a', .4) + L(MS.map(([x, y]) => `M${x - 9} ${y}l2-6M${x + 9} ${y}l2-6`).join(''), '#c9a06a', 1.1), 20), lay(1, schild(214, 130), 230, 17),
      lay(2, MS.map(([x, y]) => E(x, y, 12, 3.4, '#3d2817')).join('') + erdhaufen(60, 120, 14), 25, 3), lay(2, bagger(116, 114), 55, 4),
      lay(3, MS.map(([x, y]) => R(x - 10, y - 3, 20, 4, U('beton2'), '#6f7685', .5) + L(`M${x - 7} ${y - 3}v-3M${x + 7} ${y - 3}v-3`, '#3b3f4a', 1)).join(''), 26),
      lay(4, mast(MS[0]), 100), lay(5, mast(MS[1], .6), 100, 6), lay(6, mast(MS[1]), 101), lay(6, mast(MS[2], .6), 101, 7), lay(7, mast(MS[2]), 102),
      lay(4, kranwagen(62, 124, 88, 40, L('M88 48v4', '#3b3f4a', .5)), 250, 7),
      lay(7, MS.map(trav).join(''), 110),
      lay(8, seil([0, 52], pt(0, 0), 4) + seil(pt(0, 0), pt(1, 0), 4) + seil(pt(1, 0), pt(2, 0), 4) + R(186, 132, 22, 8, '#2f6fd6', '#1d4f9a', .5) + C(197, 128, 6, '#8a5a3c', '#5a3820') + C(197, 128, 2, '#5a3820'), 115, 12),
      lay(9, feld(0, 1, [0, 1, 2, 3], 9) + [-13, 13, -9, 9].map((d, k) => seil([0, 52 + (k % 2) * 5 + (k > 1 ? 8 : 0)], pt(0, k), 8)).join(''), 116), lay(10, feld(1, 2, [0, 1, 2, 3], 9) + [-13, 13].map((d, k) => seil(pt(2, k), [240, 40 + k * 6], 8)).join(''), 117),
      lay(11, seil([0, 44], [MS[0][0], MS[0][1] - MS[0][2] - 6], 5) + seil([MS[0][0], MS[0][1] - MS[0][2] - 6], [MS[1][0], MS[1][1] - MS[1][2] - 6], 6) + seil([MS[1][0], MS[1][1] - MS[1][2] - 6], [MS[2][0], MS[2][1] - MS[2][2] - 6], 6), 118),
      lay(12, [[56, 60], [142, 56]].map(([x, y]) => P(`M${x} ${y}l2 3l-4 0Z`, '#e2583e')).join(''), 119),
      lay(0, haus(166, 30, 0) + haus(200, 36, 0) + haus(110, 26, 0), 60, 17), lay(17, haus(166, 30, 1) + haus(200, 36, 1) + haus(110, 26, 1), 60),
      lay(13, R(10, 120, 60, 22, U('kies'), '#7d776a', .4) + L('M10 142V118M70 142V118M10 118H70', '#a3acb8', .7) + L(reihe(12, 70, 4).map(x => `M${x} 118v24`).join(''), '#a3acb8', .25), 30),
      lay(14, R(20, 124, 16, 12, '#7a8494', '#4a5262', .5) + L('M22 124v-4M28 124v-4M34 124v-4', '#b9d8f0', 1.6) + L('M22 128h12M22 131h12', '#5d6878', .6) + R(44, 120, 4, 18, '#8d94a3') + R(56, 120, 4, 18, '#8d94a3') + L('M42 120h20M46 112v8M58 112v8', '#5d6878', 1) + L('M30 52L46 112M46 112L28 122', '#3b3f4a', .6), 31),
      lay(15, L('M70 136Q110 142 150 136', '#3b3f4a', 1.4, .5) + L('M70 136h4M146 136h4', '#3b3f4a', 1), 32),
      lay(16, [96, 134, 186, 230].map(x => laterne(x, 144, 18)).join(''), 140, 17), lay(17, [96, 134, 186, 230].map(x => laterne(x, 144, 18, 1)).join(''), 140),
      lay(18, vogel(150, 26, .8) + P('M86 66q3-3 6 0q-2 2-6 0Z', '#3b4660') + C(92, 65, 1, '#3b4660') + baum(80, 140, 22, 1) + busch(160, 144, .8) + blumen(200, 146, 12, 3, ['#ffd75e', '#e86a8a', '#f4f1ea']), 150)] };
  }
  /* ---------- Flugplatz: Rollbahn (Tragschicht, Asphalt, Markierung, Befeuerung) – Terminal (Stahlbau, Dach, Glas) – Tower und Flugzeug ---------- */
  {
    const RB = 'M0 128L240 118V132L0 144Z', rb = (x, t) => [x, 128 - x * 10 / 240 + t * (16 - x * 4 / 240)];
    const flieger = (x, y, s) => P(`M${x - 34 * s} ${y}Q${x - 36 * s} ${y - 6 * s} ${x - 26 * s} ${y - 6 * s}H${x + 26 * s}Q${x + 36 * s} ${y - 5 * s} ${x + 38 * s} ${y}Q${x + 30 * s} ${y + 3 * s} ${x + 20 * s} ${y + 3 * s}H${x - 30 * s}Z`, '#f4f6f9', '#8d94a3', .7)
      + P(`M${x - 6 * s} ${y}L${x - 18 * s} ${y + 12 * s}H${x - 10 * s}L${x + 6 * s} ${y}Z`, '#dfe4ea', '#8d94a3', .6) + P(`M${x - 28 * s} ${y - 6 * s}L${x - 34 * s} ${y - 16 * s}H${x - 28 * s}L${x - 20 * s} ${y - 6 * s}Z`, '#2f6fd6', '#1d4f9a', .6)
      + L(reihe(0, 7).map(i => `M${x - 16 * s + i * 6 * s} ${y - 3 * s}h${2 * s}`).join(''), '#5b9bcb', 1.4 * s) + R(x + 22 * s, y - 4.5 * s, 5 * s, 2.5 * s, '#5b9bcb') + C(x - 12 * s, y + 4 * s, 1.6 * s, '#3b3f4a') + C(x + 18 * s, y + 4 * s, 1.6 * s, '#3b3f4a');
    const raupe = (x, y) => R(x - 14, y - 5, 28, 5, '#3b3f4a', '#22252c', .5, 2) + R(x - 10, y - 13, 18, 8, U('gelb'), '#9a6a00', .5, 1.5) + R(x - 4, y - 20, 9, 7, U('glas'), '#9a6a00', .5) + P(`M${x + 14} ${y - 12}h4v12h-4Z`, '#8d94a3', '#5d6878', .5);
    const TX0 = 110, TX1 = 192;
    SZ.flughafen = { bg: himmel + berge + R(0, 92, 240, 58, U('gras')) + L('M0 110q60-2 120 0t120 0', '#86bb5f', .8, .6), L: [
      lay(1, P(RB, '#8a6d4a'), 20), lay(1, raupe(196, 126), 240, 3), lay(1, bauzaun(0, 60, 104) + container(64, 103), 30, 17),
      lay(2, P(RB, U('kies'), '#7d776a', .4), 21), lay(2, walze(60, 140), 240, 4),
      lay(3, P('M0 128L120 123V137L0 144Z', U('asph')) + R(118, 120, 22, 8, U('gelb'), '#9a6a00', .5) + R(124, 114, 8, 6, U('glas'), '#9a6a00', .4), 22, 4),
      lay(4, P(RB, U('asph')) + L('M0 128L240 118M0 144L240 132', '#3f4650', .7), 22),
      lay(5, L('M0 129L240 119M0 143L240 131', '#f4f4f0', 1) + L(reihe(0, 12).map(i => `M${6 + i * 20} ${f1(135.7 - i * .83)}l10-.4`).join(''), '#f4f4f0', 1.6) + L('M10 131v9M16 131v9M224 121v8M230 120v8', '#f4f4f0', 1.3), 23),
      lay(6, reihe(4, 240, 16).map(x => C(x, f1(128.5 - x * 10 / 240), 1, '#ffe48a', '#8d6a00') + C(x, f1(144 - x * 12 / 240), 1, '#ffe48a', '#8d6a00')).join(''), 24),
      lay(7, R(TX0 - 2, 108, TX1 - TX0 + 4, 4, U('beton2'), '#6f7685', .5) + reihe(TX0, TX1 + 1, 10).map(x => R(x - 2, 106, 4, 2, '#5d6878')).join(''), 40),
      lay(7, kran(204, 112, 30, 70, 16, 150, 60, '', -1), 15, 16),
      lay(8, L(reihe(TX0, TX1 + 1, 10).map(x => `M${x} 108V74`).join('') + `M${TX0} 74H${TX1}M${TX0} 91H${TX1}`, '#5d6878', 1.6) + L(reihe(TX0, TX1, 20).map(x => `M${x} 108L${x + 10} 91M${x + 10} 91L${x + 20} 74`).join(''), '#8a95a6', .6), 41),
      lay(9, L(`M${TX0 - 6} 74Q151 56 ${TX1 + 6} 74` + reihe(TX0, TX1 + 1, 10).map(x => `M${x} 74V${f1(74 - 16 * (1 - ((x - 151) / 47) ** 2))}`).join(''), '#5d6878', 1.4), 42),
      lay(10, P(`M${TX0 - 6} 74Q151 56 ${TX1 + 6} 74Z`, U('beton'), '#8d94a3', .6) + L(`M${TX0 + 4} 70Q151 58 ${TX1 - 4} 70`, '#fff', .6, .6), 43),
      lay(11, R(TX0, 74, TX1 - TX0, 34, U('glas'), '#3e5f80', .6) + L(reihe(TX0 + 10, TX1, 10).map(x => `M${x} 74v34`).join('') + `M${TX0} 91H${TX1}`, '#e8f3fa', .6) + R(140, 98, 22, 10, U('glas2'), '#3a4452', .5), 44),
      lay(12, P('M160 100h20l10 14h-6l-8-10h-16Z', '#c3c8d1', '#6f7685', .5) + R(184, 112, 4, 6, '#5d6878') + P(`M0 114L${TX1 + 10} 110V116L0 122Z`, '#a3a8b0'), 45),
      lay(13, R(56, 80, 10, 30, U('beton'), '#8d94a3', .5) + R(54, 76, 14, 5, U('schal'), '#8a5a2c', .4), 50, 14), lay(14, R(56, 52, 10, 58, U('beton'), '#8d94a3', .5), 51), lay(14, R(54, 48, 14, 5, U('schal'), '#8a5a2c', .4), 52, 15),
      lay(15, R(50, 40, 22, 12, U('glas'), '#3e5f80', .6) + P('M48 40h26l-4-6h-18Z', '#5d6878') + R(48, 51, 26, 2, '#5d6878'), 53),
      lay(16, L('M61 34V24M66 34V28', '#3b3f4a', 1) + C(61, 23, 1.6, '#e2583e') + L('M214 104V84', '#3b3f4a', 1.2) + P('M214 84l14 3v4l-14 2Z', '#f08a3c', '#9a4a1c', .5) + L('M218 85v7M222 86v5', '#f4f4f0', 1.2), 54),
      lay(17, R(TX0, 86, TX1 - TX0, 3, '#ffe7a3').replace('/>', ' opacity=".7"/>') + L('M182 124l-14 -14', '#3b3f4a', 1.4) + R(160, 106, 12, 6, '#f8c430', '#9a6a00', .5) + flieger(150, 126, .9), 60),
      lay(18, flieger(120, 34, .35) + vogel(30, 22) + vogel(42, 28, .8) + busch(20, 106, .8) + busch(232, 104, .7), 70)] };
  }
  /* ---------- Sportplatz: Planum, Drainage, Rasen – Tribünen aus Fertigteilen – Dach, Flutlicht, Tore ---------- */
  {
    const FELD = 'M28 140L60 104H180L212 140Z';
    const stufen = (x0, dx, w) => reihe(0, 5).map(i => R(x0 + i * dx, 100 - i * 6, w - i * dx * 2 + (dx < 1 ? 0 : 0), 6, U('beton'), '#8d94a3', .4)).join('');
    const sitze = (x0, dx, f) => reihe(0, 5).map(i => reihe(0, 14).map(j => R(f1(x0 + i * dx + j * 5.6), 96 - i * 6, 3.5, 3, f((i + j) % 3))).join('')).join('');
    SZ.stadion = { bg: himmel + berge + huegel + R(0, 104, 240, 46, U('gras2')), L: [
      lay(1, P(FELD, '#a08060', '#7a5a3a', .6), 20), lay(1, bagger(222, 120), 240, 3), lay(1, bauzaun(0, 26, 148) + bauzaun(214, 240, 148) + container(2, 120), 230, 17), lay(1, schild(14, 136), 231, 17),
      lay(2, L('M40 134L66 106M70 134L84 106M100 134L104 106M140 134L136 106M170 134L156 106M200 134L174 106M34 136H206', '#5d4028', 1.6, .9) + L('M34 136H206', '#8d94a3', 1.2), 21),
      lay(3, P(FELD, U('sand'), '#b8a26a', .5), 22), lay(3, walze(120, 128), 240, 4),
      lay(4, P(FELD, U('sand'), '#b8a26a', .5) + reihe(0, 60).map(i => `<circle cx="${f1(40 + hash(i) * 160)}" cy="${f1(106 + hash(i + 7) * 32)}" r=".8" fill="#6fbf4c"/>`).join(''), 23, 5),
      lay(5, P(FELD, U('gras'), '#3f8a35', .6) + L('M34 133L63 107M206 133L177 107', '#5fae5c', 3, .5) + L('M48 122h144M56 113h128', '#5fae5c', 4, .35), 24),
      lay(6, L(FELD, '#f4f4f0', 1.3) + L('M120 104V140', '#f4f4f0', 1.2) + E(120, 121, 16, 6, 'none', '#f4f4f0') + L('M40 122h14v10h-21M200 122h-14v10h21', '#f4f4f0', 1.1), 25),
      lay(7, L('M6 104V74M28 104V72M50 104V70M72 104V70M90 104V70M150 104V70M168 104V70M190 104V70M212 104V72M234 104V74', '#8d94a3', 2.2), 30),
      lay(8, P('M0 104L28 70H92V104Z', U('beton2'), '#8d94a3', .5) + L(reihe(0, 5).map(i => `M${4 + i * 4} ${100 - i * 6}H92`).join(''), '#e6e8ec', 1.2), 31),
      lay(9, P('M148 104V70H212L240 98V104Z', U('beton2'), '#8d94a3', .5) + L(reihe(0, 5).map(i => `M148 ${100 - i * 6}H${236 - i * 4}`).join(''), '#e6e8ec', 1.2), 31),
      lay(10, sitze(14, 3.5, k => ['#d9442e', '#2f6fd6', '#f8c430'][k]), 32), lay(11, sitze(150, .5, k => ['#2f6fd6', '#f8c430', '#d9442e'][k]), 32),
      lay(12, L('M92 104V70M148 104V70', '#5d6878', 1) + L('M92 72H96M144 72H148', '#5d6878', 1) + L('M60 104V72M180 104V72', '#c9cdd4', 1.6) + L(reihe(72, 104, 3).map(y => `M58 ${y}h4M178 ${y}h4`).join(''), '#8d94a3', .6), 33),
      lay(13, L('M24 70V56M94 70V56M146 70V56M216 70V56', '#5d6878', 1.6) + L('M20 56H98M142 56H220', '#5d6878', 1.4) + L('M24 56L94 70M146 70L216 56', '#8a95a6', .6), 34),
      lay(14, P('M18 56L30 48H100V58H20Z', '#e8eef4', '#8d94a3', .6) + P('M140 58V48H210L222 56Z', '#e8eef4', '#8d94a3', .6), 35),
      lay(15, L('M40 104V20M200 104V20', '#3b3f4a', 1.6) + R(32, 14, 16, 8, '#e6e8ec', '#5d6878') + R(192, 14, 16, 8, '#e6e8ec', '#5d6878') + L('M34 16h12M34 20h12M194 16h12M194 20h12', '#d9dde3', 1.4), 36),
      lay(16, L('M30 126v-8h4M210 126v-8h-4', '#f4f4f0', 1.5) + L('M31 119l2 6M209 119l-2 6', '#d9dde3', .4), 37),
      lay(17, R(104, 72, 32, 18, '#2a2f38', '#5d6878') + L('M108 78h10M122 78h10M108 84h24', '#ffd75e', 1.4) + L('M28 140v-6M212 140v-6M60 104v-5M180 104v-5', '#3b3f4a', .7) + P('M28 134l4 1.5l-4 1.5ZM212 134l-4 1.5l4 1.5Z', '#f8c430'), 38),
      lay(18, L('M34 16h12M34 20h12M194 16h12M194 20h12', '#ffe48a', 1.4) + `<path d="M40 22L20 60H60Z" fill="#fff7c8" opacity=".18"/><path d="M200 22L180 60H220Z" fill="#fff7c8" opacity=".18"/>` + C(110, 128, 2.2, '#fff', '#333') + fahne(60, 70, '#2f6fd6') + fahne(180, 70, '#e2583e') + vogel(120, 26) + vogel(134, 20, .8), 39)] };
  }
  return (art, n, ab) => { const sz = SZ[art] || SZ.haus; n = Math.max(0, Math.min(18, n | 0)); if (ab == null) ab = 99;
    const T = sz.L.filter(l => l.a <= n && n < l.b).sort((p, q) => p.z - q.z || p.a - q.a), id = 'b' + (++NR);
    return (`<svg class="bau" viewBox="0 0 240 150" role="img" aria-label="Baufortschritt: ${n} von 18 Schritten">` + DEFS + sz.bg + T.map(l => l.a > ab ? `<g class="neu">${l.h}</g>` : l.h).join('')
      + `<rect x=".5" y=".5" width="239" height="149" rx="9" fill="none" stroke="rgba(20,30,50,.35)" stroke-width="1"/></svg>`).replace(/§/g, id); };
})();
