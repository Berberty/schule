'use strict';/*teil*/
/* Kette: Sätze werden durch Glieder verbunden */
function obKette(ctx, saetze, label) {
  const s = obGrund(ctx, label, { himmel: '#232c4a', berge: false, boden: false });
  const K = saetze.map((st, i) => { const g = obG(s, `<rect x="0" y="-15" width="300" height="30" rx="8" fill="${[OB.creme, '#e7d6b8', '#dcc8a6'][i % 3]}"/>`); const t = tx(g, 12, 5, st, '', 'start'); t.style.fill = '#2a2438'; t.style.fontSize = '12px'; return g; });
  const L = saetze.slice(1).map(() => obG(s, `<ellipse rx="7" ry="11" fill="none" stroke="${OB.gold}" stroke-width="3.4"/>`, { opacity: 0 }));
  tickOn(ctx, t => {
    const z = obZeit(ctx, 7)(t);
    K.forEach((g, i) => { const p = obZ(z, .2 + i * .7, .9 + i * .7); g.setAttribute('transform', `translate(${(60 + (1 - p) * -360).toFixed(0)} ${42 + i * 50})`); });
    L.forEach((g, i) => { const p = obZ(z, 2.6 + i * .5, 3 + i * .5); g.setAttribute('opacity', p); g.setAttribute('transform', `translate(210 ${67 + i * 50})`); });
  });
  return s;
}
/* Blase: ein Mensch hört nur das Echo der eigenen Meinung */
function obBlase(ctx) {
  const s = obGrund(ctx, 'Ein Mensch sitzt in einer Seifenblase. Gleichfarbige Nachrichten prallen innen hin und her, andersfarbige prallen außen ab.', { himmel: '#2a2a50', berge: false, boden: '#2a2347' });
  obG(s, obFig({ kleid: '#4f7fc0', haar: '#2a1a10', h: .85 }, 210, 150, 1.2));
  s.append(sv('circle', { cx: 210, cy: 104, r: 72, fill: '#bfe0ff', 'fill-opacity': .16, stroke: '#bfe0ff', 'stroke-width': 2 }));
  const innen = [0, 1, 2, 3].map(() => { const r = sv('rect', { width: 16, height: 11, rx: 2, fill: '#6fa0e0' }); s.append(r); return r; });
  const aussen = [0, 1, 2].map(() => { const r = sv('rect', { width: 16, height: 11, rx: 2, fill: '#e0a06f' }); s.append(r); return r; });
  const lab = obT(s, 210, 22, '', 'y sm');
  tickOn(ctx, t => {
    innen.forEach((r, i) => { const a = t * (1.1 + i * .3) + i * 1.7; r.setAttribute('x', (202 + Math.cos(a) * 46).toFixed(1)); r.setAttribute('y', (98 + Math.sin(a * 1.3) * 40).toFixed(1)); });
    aussen.forEach((r, i) => { const p = (t * .35 + i / 3) % 1, d = p < .5 ? p * 2 : 2 - p * 2, ang = -2.4 + i * 1.6; const rr = 160 - d * 82; r.setAttribute('x', (202 + Math.cos(ang) * rr).toFixed(1)); r.setAttribute('y', (98 + Math.sin(ang) * rr * .6).toFixed(1)); });
    lab.textContent = ctx.fertig ? 'Filterblase' : '';
  });
  return s;
}
/* Rednerpult, drei Säulen wachsen: Ethos, Pathos, Logos */
function obRede(ctx) {
  const s = obGrund(ctx, 'Eine Rednerin am Pult. Hinter ihr wachsen nacheinander drei Säulen eines Tempels.', { himmel: OB.abend, boden: OB.sand });
  const S = [0, 1, 2].map(i => { const r = sv('rect', { x: 250 + i * 50, width: 26, fill: OB.creme }); s.append(r); return r; });
  s.append(sv('path', { d: 'M236 58L338 30L440 58Z', fill: OB.creme, opacity: 0, class: 'giebel' }));
  obG(s, obFig({ kleid: '#4f8a5a', haar: '#3a2010', frisur: 'lang', h: .9 }, 126, 166, 1.4) + `<path d="M106 166L110 128H142L146 166Z" fill="#7a4e34"/><path d="M100 128L150 120V128Z" fill="#5e3a26"/>`);
  const L = [0, 1, 2].map(i => obT(s, 263 + i * 50, 178, '', 'y sm'));
  tickOn(ctx, t => {
    const z = obZeit(ctx, 7)(t);
    S.forEach((r, i) => { const h = 104 * obZ(z, .4 + i * 1.1, 1.3 + i * 1.1); r.setAttribute('y', (160 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); });
    s.querySelector('.giebel').setAttribute('opacity', obZ(z, 3.8, 4.4).toFixed(2));
    ['Ethos', 'Pathos', 'Logos'].forEach((w, i) => L[i].textContent = ctx.fertig ? w : '');
  });
  return s;
}
/* Wanderer vor Mondlandschaft, blaue Blume leuchtet */
function obRomantik(ctx) {
  const s = obGrund(ctx, 'Ein Wanderer steht nachts auf einem Hügel und blickt auf ferne Berge. Der Mond geht auf, im Gras leuchtet eine blaue Blume.', { himmel: '#1b2148', b1: '#2a3466', b2: '#3a4680', boden: '#26304f' });
  const mond = sv('circle', { r: 18, fill: '#f3e6c4' }); s.insertBefore(mond, s.children[1]);
  obG(s, obFig({ halten: 1, kleid: '#3a3a5a', haar: '#1a1a1a', seite: 1, h: .9, umhang: '#2a2a44', pose: { wristF: [16, -62] } }, 150, 162, 1.3, `<path class="stab" d="M9.5 0L6.2 -30" stroke="#5a4030" stroke-width="1.2" stroke-linecap="round"/>`));
  const blume = obG(s, `<path d="M0 0V-14" stroke="#4f7a3f" stroke-width="2"/><g class="bb">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="0" cy="-20" rx="3" ry="6" fill="#5a8ae8" transform="rotate(${i * 72} 0 -14)"/>`).join('')}</g><circle cy="-14" r="2.4" fill="#ffe27a"/>`, { transform: 'translate(290 172)' });
  const glow = sv('circle', { cx: 290, cy: 158, r: 18, fill: '#7fb0ff', opacity: 0, class: 'pp-licht' }); s.insertBefore(glow, blume);
  const lab = obT(s, 290, 132, '', 'y sm');
  tickOn(ctx, t => {
    const z = obZeit(ctx, 8)(t), p = obZ(z, .2, 5);
    mond.setAttribute('cx', (330 + p * 20).toFixed(0)); mond.setAttribute('cy', (110 - p * 70).toFixed(0));
    glow.setAttribute('opacity', (obZ(z, 4, 5.5) * (.35 + Math.sin(z * 3) * .1)).toFixed(2));
    lab.textContent = ctx.fertig ? 'Sehnsucht' : '';
  });
  return s;
}
/* Tempel und Waage im Gleichgewicht: Klassik */
function obKlassik(ctx) {
  const s = obGrund(ctx, 'Ein Tempel aus hellem Stein. Davor pendelt eine Waage, bis beide Schalen ruhig auf gleicher Höhe stehen.', { himmel: OB.tag, b1: '#7d8fbd', b2: '#9aaccc', boden: OB.sand });
  obG(s, `<path d="M240 70L320 44L400 70Z" fill="${OB.creme}"/><rect x="240" y="70" width="160" height="10" fill="${OB.creme}"/>${[0, 1, 2, 3].map(i => `<rect x="${250 + i * 40}" y="80" width="18" height="78" fill="${OB.creme}"/>`).join('')}<rect x="236" y="158" width="168" height="8" fill="${OB.creme}"/>`);
  obG(s, `<path d="M120 166V84" stroke="#6a4a2a" stroke-width="4"/><path d="M106 166H134" stroke="#6a4a2a" stroke-width="5"/>`);
  const balken = obG(s, `<path d="M-50 0H50" stroke="#c9a46a" stroke-width="4"/><path d="M-50 0L-62 30H-38Z M50 0L38 30H62Z" fill="none" stroke="#c9a46a" stroke-width="1.6"/><path d="M-64 30H-36M36 30H64" stroke="${OB.gold}" stroke-width="5"/>`);
  const lab = obT(s, 120, 40, '', 'y sm');
  tickOn(ctx, t => { const z = obZeit(ctx, 7)(t), w = 18 * Math.exp(-z * .7) * Math.cos(z * 3.2); balken.setAttribute('transform', `translate(120 84) rotate(${w.toFixed(2)})`); lab.textContent = ctx.fertig ? 'Maß und Harmonie' : ''; });
  return s;
}
/* Sekundenstil: Uhr tickt, Raum füllt sich mit Einzelheiten */
function obSekundenstil(ctx) {
  const s = obGrund(ctx, 'Eine enge Stube. Eine Wanduhr tickt, und mit jeder Sekunde taucht eine weitere Einzelheit auf: Tropfen am Fenster, Brotkrümel, ein schlafendes Kind.', { himmel: '#4a3a3a', berge: false, boden: '#5a3a2a' });
  obG(s, `<rect x="40" y="30" width="80" height="70" fill="#8aa0c0"/><path d="M80 30V100M40 65H120" stroke="#5a3a2a" stroke-width="4"/><rect x="160" y="128" width="140" height="10" fill="#7a4e34"/><path d="M170 138V170M290 138V170" stroke="#7a4e34" stroke-width="5"/>`);
  obG(s, `<circle cx="360" cy="56" r="24" fill="${OB.creme}"/><circle cx="360" cy="56" r="2" fill="#2a2438"/>`);
  const zeiger = sv('path', { d: 'M360 56V38', stroke: '#2a2438', 'stroke-width': 2 }); s.append(zeiger);
  const dinge = [`<circle cx="60" cy="50" r="2.5" fill="#dfefff"/><circle cx="96" cy="76" r="2.5" fill="#dfefff"/>`, `<circle cx="200" cy="126" r="2" fill="#e2c08a"/><circle cx="214" cy="125" r="1.6" fill="#e2c08a"/>`, `<rect x="236" y="112" width="30" height="16" rx="4" fill="#c9a46a"/>`, obFig({ kleid: '#8a7a6a', haar: '#3a2010', h: .5 }, 330, 170, 1)].map(h => obG(s, h, { opacity: 0 }));
  const lab = obT(s, 210, 24, '', 'y sm');
  tickOn(ctx, t => { const z = obZeit(ctx, 8)(t), sek = Math.floor(z * 1.5); zeiger.setAttribute('transform', `rotate(${sek * 6} 360 56)`); dinge.forEach((g, i) => g.setAttribute('opacity', z > 1 + i * 1.4 ? 1 : 0)); lab.textContent = ctx.fertig ? 'Sekundenstil' : ''; });
  return s;
}
/* Großstadt kippt: Expressionismus */
function obGrossstadt(ctx) {
  const s = obGrund(ctx, 'Eine Großstadt bei Nacht. Die Häuser neigen sich, Fenster flackern, ein kleiner Mensch steht verloren auf der Straße.', { himmel: '#3a1f3f', berge: false, boden: '#26202f' });
  const H = [[20, 60, 110], [80, 50, 140], [130, 70, 90], [200, 55, 150], [255, 60, 120], [315, 50, 160], [365, 55, 100]].map(([x, w, h], i) => { const g = obG(s, `<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${['#5a3a66', '#6a4470', '#4e3360'][i % 3]}"/>${Array.from({ length: 6 }, (_, k) => `<rect class="f" x="${8 + (k % 2) * (w / 2 - 4)}" y="${-h + 12 + Math.floor(k / 2) * 26}" width="10" height="12" fill="#ffd27a"/>`).join('')}`); return [g, x]; });
  obG(s, obFig({ kleid: '#2a2438', haar: '#1a1a1a', h: .7 }, 210, 178, 1));
  const lab = obT(s, 210, 24, '', 'y sm');
  tickOn(ctx, t => { const z = obZeit(ctx, 8)(t), p = obZ(z, .5, 4); H.forEach(([g, x], i) => { g.setAttribute('transform', `translate(${x} 170) skewX(${((i % 2 ? 1 : -1) * p * (6 + i)).toFixed(1)})`); g.querySelectorAll('.f').forEach((f, k) => f.setAttribute('opacity', Math.sin(z * 5 + k * 1.7 + i) > -.3 ? 1 : .2)); }); lab.textContent = ctx.fertig ? 'Reihung, Zerfall, Großstadt' : ''; });
  return s;
}
/* Wörter zerbröseln: Sprachkrise */
function obSprachkrise(ctx, woerter) {
  const s = obGrund(ctx, 'Große Wörter schweben über einem Schreibtisch und zerfallen in Bruchstücke, die zu Boden rieseln.', { himmel: '#2b2140', berge: false, boden: '#3a2a3a' });
  const G = woerter.map((w, i) => { const g = sv('g'); [...w].forEach((c, k) => { const t = tx(g, k * 15, 0, c, 'y'); t.dataset.k = k; }); s.append(g); return [g, 70 + i * 120]; });
  const lab = obT(s, 210, 176, '', 'b sm');
  tickOn(ctx, t => { const z = obZeit(ctx, 8)(t); G.forEach(([g, x], i) => { g.setAttribute('transform', `translate(${x} 70)`); [...g.children].forEach(c => { const k = +c.dataset.k, p = obZ(z, 2 + i * .8 + k * .12, 4 + i * .8 + k * .12); c.setAttribute('transform', `translate(${(Math.sin(k * 7) * 18 * p).toFixed(1)} ${(p * p * 96).toFixed(1)}) rotate(${(p * (k % 2 ? 80 : -70)).toFixed(0)})`); c.setAttribute('opacity', (1 - p * .7).toFixed(2)); }); }); lab.textContent = ctx.fertig ? 'Sprachskepsis um 1900' : ''; });
  return s;
}
/* zwei Pulte mit Uhr: Debatte */
function obDebatte(ctx) {
  const s = obGrund(ctx, 'Zwei Rednerpulte, links und rechts. Abwechselnd spricht eine Seite, eine Uhr in der Mitte läuft ab.', { himmel: '#26304f', berge: false, boden: '#2a2347' });
  obG(s, obFig({ kleid: '#3f6fb0', haar: '#2a1a10', h: .85 }, 92, 166, 1.35) + `<path d="M74 166L78 130H106L110 166Z" fill="#4f7fc0"/><path d="M68 130L114 123V130Z" fill="#3a62a0"/>` + obFig({ kleid: '#b0503f', haar: '#5a3418', frisur: 'lang', h: .85 }, 328, 166, 1.35) + `<path d="M310 166L314 130H342L346 166Z" fill="#c0604f"/><path d="M306 123L352 130H306Z" fill="#a04a3c"/>`);
  s.append(sv('circle', { cx: 210, cy: 70, r: 26, fill: OB.creme }));
  const z1 = sv('path', { fill: '#4f7fc0' }); s.append(z1);
  const lp = obT(s, 92, 158, '', 'y sm'), lc = obT(s, 328, 158, '', 'y sm');
  tickOn(ctx, t => { const z = obZeit(ctx, 8)(t), seite = z < 4 ? 0 : 1, p = (z % 4) / 4, a = p * Math.PI * 2; z1.setAttribute('fill', seite ? '#c0604f' : '#4f7fc0'); z1.setAttribute('d', `M210 70L210 46A24 24 0 ${a > Math.PI ? 1 : 0} 1 ${(210 + Math.sin(a) * 24).toFixed(1)} ${(70 - Math.cos(a) * 24).toFixed(1)}Z`); lp.textContent = ctx.fertig ? 'Pro' : ''; lc.textContent = ctx.fertig ? 'Contra' : ''; });
  return s;
}
/* Materialien fliegen auf den Schreibtisch */
function obMaterial(ctx) {
  const s = obGrund(ctx, 'Auf einen Schreibtisch fliegen nacheinander drei Blätter M1, M2 und M3: ein Text, eine Grafik und eine Tabelle.', { himmel: '#26304f', berge: false, boden: '#5a3a2a' });
  s.append(sv('rect', { x: 30, y: 150, width: 360, height: 14, rx: 3, fill: '#7a4e34' }));
  const B = [0, 1, 2].map(i => obG(s, `<rect x="-36" y="-46" width="72" height="92" rx="3" fill="${OB.creme}"/><text x="-28" y="-30" font-size="12" fill="#b8453c" font-weight="700">M${i + 1}</text>${i === 0 ? '<path d="M-26 -14H26M-26 -2H26M-26 10H18M-26 22H24" stroke="#8a7a6a" stroke-width="2"/>' : i === 1 ? '<rect x="-24" y="4" width="10" height="26" fill="#4f7fc0"/><rect x="-8" y="-12" width="10" height="42" fill="#b8453c"/><rect x="8" y="-4" width="10" height="34" fill="#4f8a5a"/>' : '<path d="M-26 -14H26M-26 0H26M-26 14H26M-26 28H26M-6 -18V32" stroke="#8a7a6a" stroke-width="1.6"/>'}`));
  tickOn(ctx, t => { const z = obZeit(ctx, 6)(t); B.forEach((g, i) => { const p = obZ(z, .3 + i * .9, 1.1 + i * .9), x = 110 + i * 100, y = 100; g.setAttribute('transform', `translate(${(x + (1 - p) * 300).toFixed(0)} ${(y - (1 - p) * 120 + Math.sin(p * Math.PI) * -20).toFixed(0)}) rotate(${((1 - p) * 40 + (i - 1) * 4).toFixed(0)})`); }); });
  return s;
}
/* Wort im Wandel der Zeit */
function obWandel(ctx, stufen, label) {
  const s = obGrund(ctx, label, { himmel: '#232c4a', berge: false, boden: false });
  s.append(sv('path', { d: 'M30 140H390', stroke: '#8a90b0', 'stroke-width': 2 }));
  const P = stufen.map(([jahr, wort], i) => { const x = 84 + i * (252 / (stufen.length - 1)); s.append(sv('circle', { cx: x, cy: 140, r: 4, fill: OB.gold })); obT(s, x, 162, jahr, 'dim sm'); const t = obT(s, x, 110, wort, 'y'); t.setAttribute('opacity', 0); return t; });
  tickOn(ctx, t => { const z = obZeit(ctx, 7)(t); P.forEach((tt, i) => { const p = obZ(z, .3 + i * 1.1, .9 + i * 1.1); tt.setAttribute('opacity', p.toFixed(2)); tt.setAttribute('transform', `translate(0 ${((1 - p) * 14).toFixed(1)})`); }); });
  return s;
}
/* Sonett baut sich: 4 – 4 – 3 – 3 */
function obSonett(ctx) {
  const s = obGrund(ctx, 'Vierzehn Zeilen fallen als Papierstreifen nacheinander an ihren Platz: zwei Blöcke zu vier, dann zwei Blöcke zu drei Zeilen.', { himmel: '#26304f', berge: false, boden: false });
  const Z = Array.from({ length: 14 }, (_, i) => { const blk = i < 4 ? 0 : i < 8 ? 1 : i < 11 ? 2 : 3, y = 18 + i * 11 + blk * 4; const r = sv('rect', { x: 120, y, width: 180 - (i % 3) * 14, height: 8, rx: 2, fill: blk < 2 ? OB.creme : '#e7c9a0' }); s.append(r); return r; });
  const L = [['Quartett', 26], ['Quartett', 74], ['Terzett', 118], ['Terzett', 152]].map(([w, y]) => obT(s, 330, y + 12, '', 'y sm', 'start'));
  tickOn(ctx, t => { const z = obZeit(ctx, 8)(t); Z.forEach((r, i) => { const p = obZ(z, .2 + i * .3, .5 + i * .3); r.setAttribute('transform', `translate(${((1 - p) * -260).toFixed(0)} 0)`); r.setAttribute('opacity', p.toFixed(2)); }); ['Quartett', 'Quartett', 'Terzett', 'Terzett'].forEach((w, i) => L[i].textContent = ctx.fertig ? w : ''); });
  return s;
}