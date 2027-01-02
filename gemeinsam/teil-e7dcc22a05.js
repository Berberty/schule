'use strict';/*teil*/
function strukt(G, A, B) { B.forEach(([i, j, n]) => { const [x1, y1] = A[i], [x2, y2] = A[j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = A[i][2] ? 9 : 0, b = A[j][2] ? 9 : 0;
    (n === 3 ? [-4, 0, 4] : n === 2 ? [-3, 3] : [0]).forEach(d => G.append(sv('line', { x1: x1 + ux * a - uy * d, y1: y1 + uy * a + ux * d, x2: x2 - ux * b - uy * d, y2: y2 - uy * b + ux * d, stroke: '#d4dcf0', 'stroke-width': 1.6 }))); });
  A.forEach(([x, y, e, c]) => { if (e) tx(G, x, y + 5, e, c || 'sm'); }); }
/* Wassermolekül: O bei (x, y), H-Atome in Richtung w (Bogenmaß) */
function wasser(G, x, y, w) { [-0.9, 0.9].forEach(d => G.append(sv('circle', { cx: x + 11 * Math.cos(w + d), cy: y + 11 * Math.sin(w + d), r: 4.5, fill: '#eef2fb' }))); G.append(sv('circle', { cx: x, cy: y, r: 7, fill: '#ff7a7a' })); }
/* Doppelspaltversuch mit Elektronen; einzeln: einzelne Schüsse statt Dauerbetrieb */
function dspalt(ctx, einzeln) {
  const s = board(ctx, 420, 232, 'Elektronenquelle, Doppelspalt und Leuchtschirm'), D = sv('g', {}); let n = 0, on = false, last = null;
  s.append(sv('rect', { x: 14, y: 98, width: 46, height: 24, rx: 4, fill: '#8a93a6' }), sv('path', { d: 'M60 110H150', stroke: '#7fb0ff', 'stroke-width': 3, opacity: 0.4 }));
  s.append(sv('rect', { x: 150, y: 10, width: 6, height: 89, fill: '#8a93a6' }), sv('rect', { x: 150, y: 105, width: 6, height: 10, fill: '#8a93a6' }), sv('rect', { x: 150, y: 121, width: 6, height: 89, fill: '#8a93a6' }));
  s.append(sv('rect', { x: 330, y: 10, width: 80, height: 200, fill: '#05070f', stroke: '#5058b0' }), D);
  tx(s, 37, 226, 'Quelle', 'dim sm'); tx(s, 153, 226, 'Doppelspalt', 'dim sm'); tx(s, 370, 226, 'Schirm', 'dim sm');
  const shot = hl => { let y; do { y = 12 + Math.random() * 196; } while (Math.random() > Math.pow(Math.cos(Math.PI * (y - 110) / 28), 2) * Math.exp(-Math.pow((y - 110) / 70, 2)));
    if (last) { last.setAttribute('r', 1.3); last.setAttribute('fill', '#eef2fb'); } const c = sv('circle', { cx: 334 + Math.random() * 72, cy: y, r: hl ? 3.5 : 1.5, fill: hl ? '#ffc52e' : '#eef2fb' }); D.append(c); last = hl ? c : null; n++; };
  if (einzeln) { sbtn(ctx, 'Ein Elektron', () => { shot(true); ctx.cap(`Treffer ${n}: Der gelbe Punkt ist das letzte Elektron.`); }); sbtn(ctx, '200 Elektronen', () => { for (let i = 0; i < 200; i++) shot(false); ctx.cap(`${n} Treffer: Das Streifenmuster zeigt, wo Elektronen wahrscheinlich landen.`); }); }
  else { ctx.add({ tick(dt) { if (!on) return; const k = Math.floor(dt * 80 + Math.random()); for (let i = 0; i < k; i++) shot(false); if (n > 1500) on = false; } });
    sbtn(ctx, 'Quelle ein', b => { on = !on; b.textContent = on ? 'Quelle aus' : 'Quelle ein'; ctx.cap(on ? 'Die Elektronen kommen einzeln an, jedes als Punkt.' : ''); }); }
  sbtn(ctx, 'Schirm leeren', () => { D.innerHTML = ''; n = 0; last = null; ctx.cap(''); }); return s; }
/* Magnesium und Salzsäure mit Kolbenprober und Zeit-Volumen-Diagramm; cs: Konzentrationen in mol/L */
function kolben(ctx, cs) {
  const s = XBILD(ctx, 'Erlenmeyerkolben mit Magnesium und Salzsäure, verbunden mit einem Kolbenprober; daneben das Zeit-Volumen-Diagramm', 36, 404), D = XDIAG(0, 60, 10, 0, 60, 20, 't in s', 'V in mL');
  xg(s, `<g transform="translate(214 150)">${D.g}</g>`); const K = xg(s, ''), A = xg(s, ''), B = [], run = {}, COL = { 1: '#7fb0ff', 2: '#ffc52e' }; let cur = 0, t = 0;
  const V = (c, x) => 60 * (1 - Math.exp(-c * x / 14.4));
  const draw = () => { const v = cur ? V(cur, t) : 0, xp = 100 + v * 1.7;
    A.innerHTML = XERLEN(90, 232, 158, 110, 0.32, '#cfe3ff', 0.5) + `<rect x="${78 + 12 * v / 60}" y="384" width="${24 * (1 - v / 60)}" height="4" fill="#c8ccd6"/><rect x="80" y="222" width="20" height="16" rx="2" fill="#7a4a3a"/><path d="M90 222V110H96" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="4" fill="none"/>`
      + `<rect x="96" y="96" width="112" height="26" rx="3" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/>` + [0, 20, 40, 60].map(m => `<path d="M${100 + m * 1.7} 96v6" stroke="#eef3ff" stroke-opacity=".6"/><text x="${100 + m * 1.7}" y="90" font-size="11" fill="#aeb8d0" text-anchor="middle">${m}</text>`).join('')
      + `<rect x="${xp}" y="98" width="5" height="22" fill="#8a93a6"/><rect x="${xp + 5}" y="107" width="${206 - xp}" height="4" fill="#8a93a6"/>` + XL(30, 60, 'Kolbenprober', 101, 100, 'Skala in mL', 1) + XL(102, 196, 'Salzsäure', 114, 366, 'mit Magnesiumband', 1);
    K.innerHTML = `<g transform="translate(214 150)">` + Object.entries(run).map(([c, T]) => { const P = []; for (let x = 0; x <= T; x += 1) P.push(`${D.X(x).toFixed(1)},${D.Y(V(+c, x)).toFixed(1)}`); return `<polyline points="${P.join(' ')}" fill="none" stroke="${COL[c]}" stroke-width="2.4"/>` + (cs.length > 1 && T >= 60 ? `<text x="${D.X(c > 1 ? 14 : 30)}" y="${D.Y(V(+c, c > 1 ? 14 : 30)) - 8}" font-size="11" fill="${COL[c]}" text-anchor="end">${c} mol/L</text>` : ''); }).join('') + '</g>'; };
  ctx.add({ tick(dt) { if (cur && t < 60) { t = Math.min(60, t + dt * 10); run[cur] = t; draw(); const r = cur * Math.exp(-cur * t / 14.4); if (Math.random() < dt * 30 * r) { const b = sv('circle', { cx: 74 + Math.random() * 30, cy: 384, r: 1.8, fill: 'none', stroke: '#eef2fb' }); s.append(b); B.push(b); } }
    B.forEach(b => b.setAttribute('cy', +b.getAttribute('cy') - dt * 40)); while (B.length && +B[0].getAttribute('cy') < 344) B.shift().remove(); } });
  cs.forEach(c => sbtn(ctx, cs.length > 1 ? `Salzsäure ${c} mol/L` : 'Starten', () => { cur = c; t = 0; run[c] = 0; draw(); ctx.cap(''); }));
  sbtn(ctx, 'Diagramm leeren', () => { Object.keys(run).forEach(k => delete run[k]); cur = 0; t = 0; draw(); }); draw(); return s; }
/* Galvanische Zelle aus zwei Halbzellen. L, R: [Elektrode, Lösung, Elektrodenfarbe, Lösungsfarbe]; o.U Spannung in V; o.mess 'U' (Messgerät) oder 'M' (Motor); o.br Salzbrücke anfangs gesteckt */
const HZ = { Zn: ['Zink', 'Zinksulfat', '#9aa6b8', '#dfe6f2'], Cu: ['Kupfer', 'Kupfersulfat', '#c8743a', '#2a6fd8'], Ag: ['Silber', 'Silbernitrat', '#e3e8f2', '#dfe6f2'], H: ['Platin', 'Salzsäure, 1 mol/L', '#c8ccd6', '#e8eef8'] };
function zelle(ctx, l, r, o = {}) {
  const s = XBILD(ctx, `Galvanische Zelle: ${HZ[l][0]} in ${HZ[l][1]} und ${HZ[r][0]} in ${HZ[r][1]}, verbunden durch eine Salzbrücke`, 20, 420), G = xg(s, ''); let br = o.br !== false, an = !!o.an, mv = false;
  const draw = () => { const [nl, ll, cl, fl] = HZ[l], [nr, lr, cr, fr] = HZ[r], ok = br && an !== null, U = br ? o.U : 0;
    let m = XBECHER(60, 250, 140, 144, 0.72, fl, l === 'H' ? 0.25 : 0.4) + XBECHER(320, 250, 140, 144, 0.72, fr, 0.5);
    m += l === 'H' ? `<path d="M118 324V150H142V324" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.5"/><rect x="124" y="296" width="12" height="46" fill="#3a3c44" stroke="${cl}"/><path d="M130 150V296" stroke="#c8ccd6" stroke-width="2"/><path d="M142 170h20" stroke="#d6e6ff" stroke-width="4"/>` + (XR0() ? '' : [0, 1, 2].map(i => `<circle cx="${147 + i * 3}" r="2.4" fill="none" stroke="#eef2fb"><animate attributeName="cy" values="326;292" dur="1.6s" begin="${-i * 0.5}s" repeatCount="indefinite"/></circle>`).join('')) + XL(20, 120, 'Wasserstoff', 160, 170, '1013 hPa', 1)
      : `<rect x="122" y="176" width="16" height="190" rx="2" fill="${cl}" stroke="#5a6070"/>`;
    m += `<rect x="382" y="176" width="16" height="190" rx="2" fill="${cr}" stroke="#5a6070"/>`;
    if (br) m += `<path d="M170 330V214H350V330" fill="none" stroke="#e8eef8" stroke-opacity=".35" stroke-width="22" stroke-linejoin="round"/><path d="M170 330V214H350V330" fill="none" stroke="#d6e6ff" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="2 4"/>`;
    if (o.mess === 'M') { m += XMOTOR(260, 92, ok && an) + XKABEL(`M130 176V140H248V116`, '#2f6fd6') + XKABEL(`M390 176V140H272V116`, '#e0463b'); if (br && an) m += XELEKTR('M130 176V140H248V116', 4, 2) + XELEKTR('M272 116V140H390V176', 4, 2); }
    else if (o.mKnopf && !mv) m += XMULTI(220, 20, '– – –', 'V');
    else m += XMULTI(220, 20, MI(U.toFixed(2).replace('.', ',')), 'V') + XKABEL(`M130 ${l === 'H' ? 150 : 176}V146H242V124`, '#2f6fd6') + XKABEL(`M390 176V146H278V124`, '#e0463b');
    m += `<text x="130" y="412" font-size="13" fill="#dfe6f5" text-anchor="middle">${nl} | ${ll}</text><text x="390" y="412" font-size="13" fill="#dfe6f5" text-anchor="middle">${nr} | ${lr}</text>` + (br ? `<text x="260" y="206" font-size="11" fill="#aeb8d0" text-anchor="middle">Salzbrücke</text>` : '');
    G.innerHTML = m; };
  if (o.mKnopf) sbtn(ctx, 'Messgerät anschließen', b => { mv = !mv; b.textContent = mv ? 'Messgerät abklemmen' : 'Messgerät anschließen'; draw(); ctx.cap(mv ? `Das Messgerät zeigt ${o.U.toFixed(2).replace('.', ',')} V.` : ''); });
  if (o.brKnopf) sbtn(ctx, br ? 'Salzbrücke heraus' : 'Salzbrücke einsetzen', b => { br = !br; b.textContent = br ? 'Salzbrücke heraus' : 'Salzbrücke einsetzen'; draw(); ctx.cap(br ? `Mit Salzbrücke: ${o.U.toFixed(2).replace('.', ',')} V.` : 'Ohne Salzbrücke: 0 V, der Stromkreis ist unterbrochen.'); });
  if (o.wahl) o.wahl.forEach(([k, U]) => sbtn(ctx, HZ[k][0], () => { r = k; o.U = U; draw(); ctx.cap(`${HZ[k][0]} gegen die Wasserstoff-Halbzelle: ${MI(U.toFixed(2).replace('.', ','))} V. ${U < 0 ? 'Das Metall ist der Minuspol.' : 'Das Metall ist der Pluspol.'}`); }));
  if (o.mess === 'M') sbtn(ctx, 'Motor anschließen', b => { an = !an; b.textContent = an ? 'Motor abklemmen' : 'Motor anschließen'; draw(); ctx.cap(an ? 'Blau: Elektronen im Draht. Sie fließen vom Zink zum Kupfer.' : ''); });
  draw(); return s; }