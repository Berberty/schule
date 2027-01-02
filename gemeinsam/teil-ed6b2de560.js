'use strict';/*teil*/

/* ===================== Deutsch 11–13: gemeinsame Bühnen für die Oberstufe (22.12.2026) =====================
   Alle Bilder als Papierlagen gedacht (papier.js legt Schatten, Korn und Licht darüber): flache Papierfarben,
   hintereinander gestaffelte Lagen, Menschen als Silhouetten. Bewegung erzählt den Vorgang. */
const OB = { nacht: '#1d2550', abend: '#5a3d66', tag: '#8fb4d0', sand: '#d9c29a', berg1: '#3b4a7a', berg2: '#56679a', berg3: '#7d8fbd', gras1: '#3f6a4c', gras2: '#5a8a5e', creme: '#f1e6cf', rot: '#b8453c', gold: '#e2b04a', blau: '#4f7fc0', tinte: '#1b1830' };
const obT = (s, x, y, t, cls, a) => tx(s, x, y, t, cls, a);
function obGrund(ctx, label, o = {}) {
  const W = o.w || 420, H = o.h || 190, s = board(ctx, W, H, label);
  s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: o.himmel || OB.nacht }));
  if (o.berge !== false) {
    s.append(sv('path', { d: `M0 ${H * .62}L60 ${H * .38}L120 ${H * .55}L190 ${H * .3}L260 ${H * .52}L330 ${H * .34}L${W} ${H * .5}V${H}H0Z`, fill: o.b1 || OB.berg1 }));
    s.append(sv('path', { d: `M0 ${H * .72}Q90 ${H * .52} 170 ${H * .66}T${W} ${H * .6}V${H}H0Z`, fill: o.b2 || OB.berg2 }));
  }
  if (o.boden !== false) s.append(sv('path', { d: `M0 ${H * .84}Q${W / 2} ${H * .78} ${W} ${H * .84}V${H}H0Z`, fill: o.boden || OB.gras1 }));
  return s;
}
const obFig = (o, x, y, k = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${(k * 1.6).toFixed(3)})">${figur(o)}${extra}</g>`;
function obG(s, html, attrs = {}) { const g = sv('g', attrs); g.innerHTML = html; s.append(g); return g; }
const obZ = (t, a, b) => (typeof zw === 'function' ? zw(t, a, b) : Math.max(0, Math.min(1, (t - a) / (b - a))));
const obZeit = (ctx, per) => t => (RUHIG ? per * .8 : t % per);

/* Botschaft zwischen zwei Menschen: Umschlag fliegt, Rauschen stört; nach dem Lösen die Fachwörter */
function obBotschaft(ctx, o = {}) {
  const s = obGrund(ctx, o.label || 'Zwei Menschen im Gespräch. Eine Nachricht fliegt als Briefumschlag von links nach rechts und wird unterwegs von Störungen getroffen.', { himmel: OB.abend });
  obG(s, obFig({ kleid: '#3f6fb0', haar: '#2a1a10', h: .9 }, 70, 160, 1.25) + obFig({ kleid: '#b0503f', haar: '#5a3418', frisur: 'lang', h: .88 }, 350, 160, 1.25));
  const brief = obG(s, `<rect x="-14" y="-9" width="28" height="18" rx="2" fill="${OB.creme}"/><path d="M-14 -9L0 2L14 -9" fill="none" stroke="#8a7a5a" stroke-width="1.4"/>`);
  const st = [0, 1, 2].map(i => obG(s, `<path d="M0 0l6 -8l6 8l6 -8l6 8" fill="none" stroke="#ffcf6a" stroke-width="2"/>`, { opacity: 0 }));
  const la = obT(s, 70, 44, '', 'y sm'), lb = obT(s, 350, 44, '', 'y sm'), lc = obT(s, 210, 30, '', 'b sm');
  tickOn(ctx, t => {
    const z = obZeit(ctx, 6)(t), p = obZ(z, .4, 4.4), x = 100 + 220 * p, y = 92 - Math.sin(p * Math.PI) * 26 + Math.sin(z * 9) * 1.5;
    brief.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.sin(z * 4) * 6).toFixed(1)})`);
    st.forEach((g, i) => { const a = obZ(z, 1.4 + i * .8, 1.8 + i * .8) * (1 - obZ(z, 2.4 + i * .8, 2.9 + i * .8)); g.setAttribute('opacity', a.toFixed(2)); g.setAttribute('transform', `translate(${168 + i * 40} ${30 + (i % 2) * 12})`); });
    la.textContent = ctx.fertig ? 'Sender' : ''; lb.textContent = ctx.fertig ? 'Empfänger' : ''; lc.textContent = ctx.fertig ? 'Störungen' : '';
  });
  return s;
}
/* Redeanteile als Säulen, die beim Sprechen wachsen */
function obRedeanteile(ctx, namen, anteile, label) {
  const s = obGrund(ctx, label, { himmel: OB.nacht, berge: false, boden: '#2a2347' });
  const n = namen.length, B = namen.map((nm, i) => { const x = 70 + i * (280 / (n - 1 || 1)); obG(s, obFig({ kleid: ['#3f6fb0', '#b0503f', '#4f8a5a', '#8a5ab0'][i % 4], haar: '#2a1a10', h: .8, frisur: i % 2 ? 'lang' : undefined }, x, 168, 1.1)); obT(s, x, 186, nm, 'dim sm'); return [x, sv('rect', { x: x - 16, y: 80, width: 32, height: 0, rx: 3, fill: ['#6fa0e0', '#e08a6f', '#7fc08a', '#b08ae0'][i % 4] })]; });
  B.forEach(([, r]) => s.append(r));
  tickOn(ctx, t => { const z = obZeit(ctx, 7)(t), p = obZ(z, .3, 4); B.forEach(([x, r], i) => { const h = 66 * anteile[i] * p; r.setAttribute('y', (78 - h).toFixed(1)); r.setAttribute('height', h.toFixed(1)); }); });
  return s;
}
/* Kerze, Blume, Sanduhr: Vergänglichkeit im Zeitraffer */
function obVanitas(ctx) {
  const s = obGrund(ctx, 'Stillleben auf einem Tisch: Eine Kerze brennt herunter, eine Blume welkt, in der Sanduhr rinnt der Sand.', { himmel: '#2b2140', berge: false, boden: '#5a3a2a' });
  s.append(sv('rect', { x: 40, y: 150, width: 340, height: 12, rx: 3, fill: '#7a4e34' }));
  const kerze = sv('rect', { x: 92, width: 16, fill: OB.creme, rx: 2 }), flamme = sv('path', { fill: '#ffcf6a' });
  const stiel = sv('path', { fill: 'none', stroke: '#4f7a3f', 'stroke-width': 2.4 }), bluete = sv('circle', { r: 9, fill: '#d0505a' });
  const sandO = sv('path', { fill: OB.sand }), sandU = sv('path', { fill: OB.sand });
  s.append(kerze, flamme, sv('rect', { x: 196, y: 112, width: 22, height: 38, rx: 4, fill: '#8aa0c0' }), stiel, bluete);
  obG(s, `<path d="M290 92h40M290 150h40M296 92l14 29l-14 29M324 92l-14 29l14 29" fill="none" stroke="#c9a46a" stroke-width="2.4"/>`); s.append(sandO, sandU);
  const lab = obT(s, 210, 40, '', 'y sm');
  tickOn(ctx, t => {
    const z = obZeit(ctx, 9)(t), p = obZ(z, .3, 7.5), h = 52 * (1 - p * .85);
    kerze.setAttribute('y', (150 - h).toFixed(1)); kerze.setAttribute('height', h.toFixed(1));
    const fy = 150 - h - 2, w = Math.sin(z * 11) * 1.2; flamme.setAttribute('d', `M100 ${fy}c-5 -6 -3 -11 ${w} -16c3 5 5 10 0 16z`);
    const k = p * 26; stiel.setAttribute('d', `M207 112C207 90 ${207 + k * .4} 76 ${207 + k} ${70 + k * .9}`); bluete.setAttribute('cx', (207 + k).toFixed(1)); bluete.setAttribute('cy', (64 + k * 1.2).toFixed(1)); bluete.setAttribute('fill', p > .6 ? '#8a5a4a' : '#d0505a');
    const so = 24 * (1 - p), su = 24 * p; sandO.setAttribute('d', `M${310 - so * .5} ${121 - so}h${so}L310 121Z`); sandU.setAttribute('d', `M${310 - su * .55} 150h${su * 1.1}L310 ${150 - su}Z`);
    lab.textContent = ctx.fertig ? 'Vanitas: Alles vergeht.' : '';
  });
  return s;
}
/* Licht vertreibt Nebel: Aufklärung */
function obAufklaerung(ctx) {
  const s = obGrund(ctx, 'Ein Mensch steht im Nebel. Von links bricht ein Lichtstrahl herein, der Nebel weicht, der Weg wird sichtbar.', { himmel: '#2a3358' });
  const weg = sv('path', { d: 'M0 178Q140 150 210 160T420 150', fill: 'none', stroke: OB.sand, 'stroke-width': 6, opacity: .25 }); s.append(weg);
  obG(s, obFig({ kleid: '#4f7fc0', haar: '#3a2010', h: .9 }, 250, 168, 1.3));
  const gid = 'obl' + Math.random().toString(36).slice(2, 7); const df = sv('defs'); df.innerHTML = `<linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="#fff3c8" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/></linearGradient>`; s.append(df);
  const licht = sv('path', { d: 'M0 0L0 190L260 128L260 54Z', fill: `url(#${gid})`, opacity: 0, class: 'pp-licht' }); s.append(licht);
  const nebel = [0, 1, 2, 3].map(i => { const e = sv('ellipse', { rx: 90, ry: 22, fill: '#c9cfe0', opacity: .7, class: 'pp-nebel' }); s.append(e); return e; });
  const lab = obT(s, 300, 36, '', 'y sm');
  tickOn(ctx, t => {
    const z = obZeit(ctx, 8)(t), p = obZ(z, 1, 5);
    licht.setAttribute('opacity', (p * .9).toFixed(2)); weg.setAttribute('opacity', (.25 + p * .7).toFixed(2));
    nebel.forEach((e, i) => { e.setAttribute('cx', (150 + i * 70 + p * (260 + i * 30)).toFixed(0)); e.setAttribute('cy', 110 + (i % 2) * 34); e.setAttribute('opacity', (.7 * (1 - p)).toFixed(2)); });
    lab.textContent = ctx.fertig ? 'Sapere aude!' : '';
  });
  return s;
}
/* Prometheus mit der Fackel auf dem Felsen, Wolken des Zeus ziehen auf */
function obPrometheus(ctx) {
  const s = obGrund(ctx, 'Prometheus steht auf einem Felsen und hebt eine Fackel. Über ihm ziehen dunkle Wolken auf, aus denen Blitze zucken; er weicht nicht.', { himmel: '#3a2c55', b1: '#2e2a4a', b2: '#45406a' });
  s.append(sv('path', { d: 'M150 190L180 150L210 140L242 150L270 190Z', fill: '#6a5a74' }));
  const fig = obG(s, obFig({ halten: 1, seite: 1, kleid: '#b0503f', haar: '#2a1a10', bart: 1, h: .95, pose: { wristF: [20, -84], head: -4 } }, 206, 144, 1.05, `<path d="M6.6 -30.8L12.2 -55" stroke="#6a4020" stroke-width="2.4" stroke-linecap="round"/><path class="ff" d="M12.2 -55c-6 -6 -4 -12 1 -18c4 6 6 12 -1 18z" fill="#ffb84a"/>`));
  const wolken = [0, 1, 2].map(i => { const g = obG(s, `<ellipse rx="46" ry="16" fill="#26213a"/><ellipse cx="26" cy="-8" rx="30" ry="14" fill="#2e2846"/>`); return g; });
  const blitz = sv('path', { d: 'M300 40l-14 30h10l-12 30l28 -40h-11l12 -20z', fill: '#ffe27a', opacity: 0 }); s.append(blitz);
  const lab = obT(s, 90, 40, '', 'y sm');
  tickOn(ctx, t => {
    const z = obZeit(ctx, 7)(t);
    wolken.forEach((g, i) => g.setAttribute('transform', `translate(${(440 - obZ(z, .2, 3) * (180 - i * 50) - i * 30).toFixed(0)} ${28 + i * 12})`));
    blitz.setAttribute('opacity', z > 3.4 && z < 3.7 || z > 4.6 && z < 4.8 ? 1 : 0);
    const ff = fig.querySelector('.ff'); if (ff) ff.setAttribute('transform', `scale(1 ${(1 + Math.sin(z * 13) * .12).toFixed(2)})`);
    lab.textContent = ctx.fertig ? 'Genie und Auflehnung' : '';
  });
  return s;
}