'use strict';/*teil*/

/* ---------- Szenen je Thema (keine Szene zeigt das gesuchte Wort) ---------- */
const pick = a => a[Math.floor(Math.random() * a.length)];
const KIDN = ['tom', 'emma', 'ben', 'lisa', 'amy'];
const SCENES = {
  /* weitere Szenen für Klasse 6–10 stehen in ws-scenes.js */
  family(ctx) {
    const st = EA.stage(ctx, 170, 'Wohnzimmer: eine Familie auf dem Sofa, Luftballons schweben', 'room', { wall1: pick(['#f8e4d0', '#e4ecf8', '#f0e0f0']), wall2: pick(['#e8c8a0', '#c0cce4', '#d8b8d8']) }), { s, g, fy } = st;
    EA.decor(s, g, 'picture', 330, 40, .8); EA.sofa(s, g, 90, fy + 6, 240);
    const [a, b] = shuffle(KIDN);
    /* die Eltern sitzen von vorn auf dem Sofa: Oberschenkel verkürzt auf uns zu, Unterschenkel senkrecht, Füße vor dem Sofa auf dem Boden */
    FIG.sitFront(ctx, s, g, 'mrs', 166, fy - 20, .8); FIG.sitFront(ctx, s, g, 'mr', 252, fy - 20, .8, { look: -2 }); kidAt(ctx, s, g, a, 60, fy + 24, .7, { wave: 1 }); kidAt(ctx, s, g, b, 370, fy + 24, .7, { look: -3 });
    const B = ['#ff6f9f', '#5aa2ff', '#ffc52e'].map((c, i) => { const p = sv('g'); p.append(sv('path', { d: 'M0 14q-3 10 2 22', stroke: '#fff', 'stroke-width': 1, fill: 'none' }), sv('ellipse', { rx: 10, ry: 13, fill: EA.rad(s, [[0, EA.light(c)], [1, c]]) })); g.append(p); return p; });
    EA.anim(ctx, t => B.forEach((p, i) => p.setAttribute('transform', `translate(${40 + i * 30 + 6 * Math.sin(t + i)} ${36 + 6 * Math.sin(t * 1.3 + i)})`)), 1);
  },
  school(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Klassenzimmer: Die Lehrkraft zeigt an die Tafel, ein Kind meldet sich', 'class', { wall1: pick(['#e8f0e0', '#f4ecd8', '#e0ecf8']) });
    g.append(sv('text', { x: 210, y: 66, 'text-anchor': 'middle', lang: 'en', style: 'font:600 22px var(--f-display);fill:#e8f0e0', text: pick(['Hello!', 'Good morning!', 'Welcome!']) }));
    const t = kidAt(ctx, s, g, pick(['mrs', 'mr']), 70, fy + 26, .95, { look: 3 }); t.pose(.8);
    shuffle(KIDN).slice(0, 3).forEach((w, i) => kidAt(ctx, s, g, w, [226, 302, 364][i], fy + [22, 26, 24][i], [.68, .71, .7][i], { wave: i === 1, look: -2, bau: 'kind' }));
  },
  food(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Küche: Auf dem Tisch stehen Teller und ein Glas, das sich füllt; der Toaster springt', 'kitchen', { wall1: pick(['#d7ecdf', '#fbe3c4', '#e4e8f8']) });
    g.append(sv('rect', { x: 60, y: fy - 40, width: 300, height: 10, rx: 3, fill: '#c98a52' }), sv('rect', { x: 70, y: fy - 30, width: 8, height: 36, fill: '#8a552f' }), sv('rect', { x: 342, y: fy - 30, width: 8, height: 36, fill: '#8a552f' }));
    g.append(EA.plate(s, 140, fy - 44, 60)); const gl = EA.glass(s, 210, fy - 42, 36); g.append(gl);
    const toast = EA.toaster(s, g, 300, fy - 40);
    kidAt(ctx, s, g, pick(KIDN), 30, fy + 26, .7, { look: 3 });
    EA.anim(ctx, t => { gl.fill(Math.min(1, (t % 6) / 3)); const c = t % 6; toast.setAttribute('transform', `translate(0 ${c > 3.5 && c < 4.3 ? -24 * Math.sin((c - 3.5) / .8 * Math.PI) : 0})`); }, 4);
  },
  home(ctx) {
    const night = Math.random() < .4, st = EA.stage(ctx, 170, 'Ein Haus mit Garten, die Fenster leuchten', 'park', { trees: false, top: night ? '#1a2a5a' : '#5fa8f0', bot: night ? '#5a6a9a' : '#e8f4fc' }), { s, g, fy } = st;
    const h = EA.house(s, 210, fy + 4, 1.1, { lit: night, wall: pick(['#f8e0c8', '#e8eef8', '#f4e4f0']) }); g.append(h);
    g.append(EA.treeBig(s, 60, fy + 6, .9)); [[300, '#ff6f9f'], [330, '#ffc52e'], [360, '#a58bff']].forEach(([x, c]) => EA.flower(s, g, x, fy + 12, c, 22, .8));
    const cat = EA.cat(s, 120, fy + 14, .5, { col: pick(['#f0a24a', '#2a2a32', '#8e94a4']) }); g.append(cat);
    EA.anim(ctx, t => { cat.tail.setAttribute('transform', `rotate(${14 * Math.sin(t * 2)} -22 -10)`); if (night) h.win.forEach((w, i) => w.setAttribute('fill', ((t * .5 + i) % 3) < 2 ? '#ffd76a' : '#7fb6e0')); }, 1);
  },
  animals(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Wiese: Ein Hund wedelt, ein Kaninchen hoppelt, ein Vogel fliegt vorbei', 'park', { top: '#5fa0e0', bot: '#e8f6fc' });
    const dog = EA.dog(s, 110, fy + 18, .6); g.append(dog); const rab = EA.rabbit(s, 0, 0, .7); g.append(rab);
    const bird = sv('path', { d: 'M-7 0q3 -5 7 0q4 -5 7 0', stroke: '#1d2433', 'stroke-width': 2, fill: 'none' }); g.append(bird);
    EA.anim(ctx, t => { dog.tail.setAttribute('transform', `rotate(${22 * Math.sin(t * 12)} -24 -24)`); rab.setAttribute('transform', `translate(${230 + 40 * Math.sin(t * .6)} ${fy + 18 - Math.max(0, Math.sin(t * 5)) * 12})`); bird.setAttribute('transform', `translate(${(t * 50) % 480 - 30} ${40 + 6 * Math.sin(t * 2)}) scale(1 ${.6 + .4 * Math.abs(Math.sin(t * 8))})`); }, 1);
  },
  free(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Park: Zwei Kinder spielen sich einen Ball zu, hinter ihnen steht ein Fahrrad', 'park', { top: pick(['#4f9ae8', '#f0a070']), bot: '#fff0c8' });
    const bike = EA.bike(s, 205, fy + 9, .6, pick(['#ff6f9f', '#5aa2ff'])); bike.append(sv('path', { d: 'M4 -18L-9 0', stroke: '#1d2433', 'stroke-width': 3, 'stroke-linecap': 'round' })); g.append(bike); /* abgestellt, auf dem Ständer */
    const [a, b] = shuffle(KIDN); kidAt(ctx, s, g, a, 110, fy + 22, .7, { look: 3 }); kidAt(ctx, s, g, b, 300, fy + 22, .7, { look: -3 });
    const ball = EA.ball(s, 0, 0, 7); g.append(ball);
    EA.anim(ctx, t => { const u = (t * .5) % 2, v = u < 1 ? u : 2 - u; ball.setAttribute('transform', `translate(${130 + v * 150} ${fy - 6 - Math.sin(Math.PI * v) * 50})`); ball.spin.setAttribute('transform', `rotate(${t * 400})`); }, 1);
  },
  time(ctx) {
    const winter = Math.random() < .5, st = EA.stage(ctx, 170, 'Himmel über einem Dorf: Sonne und Mond ziehen vorbei', 'park', { trees: true, top: '#3a5a9a', bot: '#d8e8f8' }), { s, g, W, fy } = st;
    if (winter) EA.season(ctx, st, 'winter');
    [[150, 1, '#f8e0c8'], [290, .8, '#e8eef8']].forEach(([x, k, c]) => g.append(EA.house(s, x, fy + 4, k * .7, { wall: c, roof: '#5a6474' })));
    const sun = sv('circle', { r: 14, fill: '#fff3b0' }), moon = sv('g'); moon.append(sv('circle', { r: 11, fill: '#fff6d0' }), sv('circle', { cx: 5, cy: -3, r: 10, fill: '#3a5a9a' })); g.insertBefore(sun, g.children[2] || null); g.insertBefore(moon, g.children[2] || null);
    EA.anim(ctx, t => { const u = (t * .08 + .3) % 1, a = Math.PI * (1 - u); sun.setAttribute('cx', 210 + 180 * Math.cos(a)); sun.setAttribute('cy', 130 - 100 * Math.sin(a)); const b = a + Math.PI; moon.setAttribute('transform', `translate(${210 + 180 * Math.cos(b)} ${130 - 100 * Math.sin(b)})`); }, 3);
  },
  body(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Zimmer: An einer Leine schaukeln Jacke, Mütze und Schuhe, ein Kind schaut in den Spiegel', 'room', { wall1: pick(['#e0e8f8', '#f8e8d8', '#e8f4e0']), wall2: '#b8c8e0' });
    g.append(sv('path', { d: 'M180 40Q290 62 400 40', stroke: '#5a6474', 'stroke-width': 2, fill: 'none' }));
    const C = [['#2f5ea8', 'jacket'], ['#d9443a', 'hat'], ['#3a3f4c', 'shoe']].map(([c, k], i) => { const p = sv('g'); if (k === 'jacket') p.append(sv('path', { d: 'M-18 0h36l6 40h-14v-26h-20v26h-14z', fill: c })); if (k === 'hat') p.append(sv('path', { d: 'M-14 22q0 -22 14 -22q14 0 14 22z', fill: c }), sv('circle', { cy: -2, r: 4, fill: '#fff' })); if (k === 'shoe') p.append(sv('path', { d: 'M-12 0v18h26q4 -8 -8 -10l-4 -8z', fill: c })); g.append(p); return [p, 220 + i * 60]; });
    g.append(sv('rect', { x: 30, y: 40, width: 60, height: 90, rx: 30, fill: EA.lin(s, [[0, '#dff1ff'], [1, '#9fc6e6']]), stroke: '#c98a52', 'stroke-width': 5 }));
    kidAt(ctx, s, g, pick(KIDN), 130, fy + 26, .8, { look: -3 });
    EA.anim(ctx, t => C.forEach(([p, x], i) => p.setAttribute('transform', `translate(${x} ${48 + i * 2}) rotate(${6 * Math.sin(t * 1.6 + i)})`)), 1);
  }
};

/* ---------- Startbild: zwei Kinder sprechen Sätze aus dem Trainer, antippen = vorlesen ---------- */
function heroScene(ctx) {
  const { s, g, fy } = EA.stage(ctx, 170, 'Zwei Kinder im Park sprechen abwechselnd kurze englische Sätze; antippen zum Anhören', 'park', { top: '#5fa8f0', bot: '#fff0c8' });
  const [a, b] = shuffle(KIDN); kidAt(ctx, s, g, a, 90, fy + 22, .75, { look: 3 }); kidAt(ctx, s, g, b, 330, fy + 22, .75, { look: -3 });
  const S = shuffle(IDX).slice(0, 8).map(w => plain(w.en)); let k = -1, cur = null;
  const step = () => { if (cur) cur.remove(); k = (k + 1) % S.length; cur = EA.speech(s, k % 2 ? 270 : 150, 12, S[k], { fs: 16, max: 300 }); };
  step(); EA.anim(ctx, (t, dt) => { if (Math.floor(t / 3.2) !== Math.floor((t - dt) / 3.2)) step(); }, 1);
}