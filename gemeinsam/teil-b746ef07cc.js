'use strict';/*teil*/
function finish(R) {
  OBJS = []; main.innerHTML = ''; head();
  const words = [...new Map(R.results.map(r => [r.w.word, r.w])).values()];
  const sc = el('div', { class: 'scene ws-scene' }); sc.append(drawTrain(R, true));
  const msg = R.first >= R.n0 - 1 ? 'Stark! Fast alles auf Anhieb.' : R.first >= R.n0 / 2 ? 'Gute Runde. Mit jeder Runde sitzen mehr Wörter.' : 'Ihr bleibt dran, das zahlt sich aus. Die nächste Runde wird leichter.';
  const again = el('button', { class: 'btn', type: 'button', text: 'Noch eine Runde' }); again.addEventListener('click', () => round(R.thk));
  const back = el('button', { class: 'btn ghost', type: 'button', text: 'Zur Übersicht' }); back.addEventListener('click', home);
  main.append(el('div', { class: 'ws-end' }, sc,
    el('div', { class: 'task' }, el('p', { class: 'ws-big', html: `<b>${R.first}</b> von ${R.n0} auf Anhieb` }), el('p', { text: msg }),
      el('ul', { class: 'ws-res' }, ...words.map(w => el('li', {}, el('span', { lang: 'en', html: w.en.replace(/\*(.+?)\*/, '<u>$1</u>') }), dots(w)))),
      el('div', { class: 'ws-btns' }, again, back))));
}
home();

/* ===================== Wortschatztrainer: weitere Szenen (Klasse 6–10) =====================
   Je Thema ein lebendiges Bild; Figuren, Farben und Tageszeit wechseln zufällig. Kein Bild zeigt das gesuchte Wort. */
Object.assign(SCENES, {
  myths(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Eine Insel im Mittelmeer: Ein griechisches Schiff segelt vorbei, Möwen fliegen, die Sonne zieht über den Himmel', 'paper');
    const tod = pick([['#7fb8f0', '#f4e8c8'], ['#ffb070', '#ffe8c0'], ['#8ac8f8', '#e8f4fc']]);
    g.append(sv('rect', { width: 420, height: 170, fill: EA.lin(s, [[0, tod[0]], [1, tod[1]]]) }));
    const sun = AN.sun(s, g, 0, 0, 16);
    g.append(sv('path', { d: 'M230 112q40 -46 90 -40q40 4 70 40z', fill: EA.lin(s, [[0, '#c8b890'], [1, '#8a7a5a']]) }), sv('path', { d: 'M300 76q10 -6 20 0', stroke: '#5a8a3a', 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('circle', { cx: 340, cy: 80, r: 8, fill: '#5a8a3a' }));
    const ws = AN.sea(s, g, 110, 420, 170); const ship = AN.galley(s, 0, 0, .55, pick(['#e8463a', '#f4efe6', '#5aa2ff']));
    const gulls = [0, 1, 2].map(() => { const p = sv('path', { d: 'M-7 0q3 -5 7 0q4 -5 7 0', stroke: '#fff', 'stroke-width': 2, fill: 'none' }); g.append(p); return p; });
    EA.anim(ctx, t => { const u = (t % 30) / 30; sun.setAttribute('transform', `translate(${40 + 140 * u} ${50 - 20 * Math.sin(Math.PI * u)})`);
      ship.setAttribute('transform', `translate(${(t * 14 + 150) % 480 - 30} ${132 + 2 * Math.sin(t * 2)}) scale(.55)`); ship.oars.setAttribute('transform', `rotate(${8 * Math.sin(t * 4)})`); AN.waves(ws, t);
      gulls.forEach((p, i) => p.setAttribute('transform', `translate(${(t * (30 + i * 8) + i * 140) % 460 - 20} ${40 + i * 14 + 6 * Math.sin(t + i)}) scale(1 ${.6 + .4 * Math.abs(Math.sin(t * 7 + i))})`)); }, 1);
  },
  cafe(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Im Restaurant: Ein Kellner trägt ein Tablett zum Tisch, an dem zwei Gäste sitzen', 'room', { wall1: pick(['#f8e8d0', '#e8f0e0', '#f0e0e8']), wall2: '#d8b890' });
    EA.decor(s, g, 'picture', 70, 40, .8); EA.decor(s, g, 'lamp', 400, fy + 6, .8);
    const [a, b] = shuffle(KIDN);
    /* Tisch von der Seite (Tischplatte etwa in Ellbogenhöhe der Sitzenden); die Gäste sitzen auf Stühlen, Hände auf dem Tisch */
    g.append(sv('rect', { x: 255, y: fy - 4, width: 8, height: 14, fill: '#8a552f' }), sv('rect', { x: 240, y: fy + 8, width: 38, height: 3, rx: 1.5, fill: '#6a3f22' }));
    FIG.sitSide(s, g, a, 188, fy + 10, .74, { hand: [216, fy - 21] }); FIG.sitSide(s, g, b, 332, fy + 10, .74, { flip: 1, hand: [304, fy - 21] });
    g.append(sv('rect', { x: 210, y: fy - 20, width: 100, height: 6, fill: '#fff' }), sv('path', { d: `M210 ${fy - 14}h100v8h-100z`, fill: '#d9443a', 'fill-opacity': .8 }), EA.plate(s, 240, fy - 22, 26), EA.plate(s, 282, fy - 22, 26));
    const w = kidAt(ctx, s, g, pick(['mr', 'mrs']), 0, 0, .9, { shirt: '#1d2433' }); const tray = sv('g'); tray.append(sv('rect', { x: -22, y: 0, width: 44, height: 4, rx: 2, fill: '#9aa3b0' }), sv('rect', { x: -12, y: -14, width: 9, height: 14, fill: '#ffe08a', 'fill-opacity': .8 }), sv('rect', { x: 3, y: -14, width: 9, height: 14, fill: '#d9443a', 'fill-opacity': .7 })); g.append(tray);
    EA.anim(ctx, t => { const c = t % 8, x = c < 3 ? 40 + c * 30 : c < 5 ? 130 : 130 - (c - 5) * 30; w.setAttribute('transform', `translate(${x} ${fy + 26 - Math.abs(Math.sin(t * 7)) * 2}) scale(.9)`); if (c < 3 || c > 5) EA.walk(w, t, 0, 7); else w.pose(0); /* das Tablett liegt auf beiden Händen vor dem Körper */ tray.setAttribute('transform', `translate(${x} ${fy + 26 - 38})`); tray.setAttribute('opacity', c < 5 ? 1 : 0); }, 3);
  },
  travel(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Unterwegs: Ein Flugzeug zieht über den Himmel, unten fährt ein Zug vorbei', 'park', { trees: false, top: pick(['#4f8fd8', '#f08a5a']), bot: '#fff0d8', berge: false });
    EA.mountains(s, g, 420, fy - 6);
    g.append(sv('rect', { x: 0, y: fy - 4, width: 420, height: 40, fill: EA.lin(s, [[0, '#8fcf6a'], [1, '#4e9a3e']]) }), sv('path', { d: `M0 ${fy + 14}h420`, stroke: '#5a5050', 'stroke-width': 3 }));
    const tr = sv('g'); for (let i = 0; i < 3; i++) { const x = i * 74; tr.append(sv('rect', { x, y: fy - 16, width: 70, height: 28, rx: i === 2 ? 12 : 4, fill: EA.lin(s, [[0, '#ff6a5a'], [1, '#a82020']]) }), sv('rect', { x: x + 6, y: fy - 11, width: 58, height: 9, rx: 2, fill: '#cfe6f7' })); } g.append(tr);
    const pl = sv('g'); pl.append(sv('path', { d: 'M-24 0q0 -5 6 -5h34q8 0 11 5q-3 5 -11 5h-34q-6 0 -6 -5z', fill: '#f4f7fb' }), sv('path', { d: 'M-3 -3l-11 -14h6l14 14zM-3 3l-11 13h6l14 -13zM-22 -1l-4 -8h4l6 7z', fill: '#5aa2ff' })); g.append(pl);
    const bag = sv('g', { transform: `translate(380 ${fy + 2})` }); bag.append(sv('rect', { x: -14, y: -30, width: 28, height: 30, rx: 4, fill: pick(['#d9443a', '#2f5ea8', '#ffc52e']) }), sv('path', { d: 'M-6 -30v-6h12v6', stroke: '#1d2433', 'stroke-width': 2.5, fill: 'none' })); g.append(bag);
    EA.anim(ctx, t => { tr.setAttribute('transform', `translate(${((t * 70) % 700) - 240} 0)`); pl.setAttribute('transform', `translate(${((t * 45) % 560) - 70} ${40 - 10 * Math.sin(t * .5)})`); }, 2);
  },
  city(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Straße in der Stadt: Ein Bus fährt, Menschen gehen, die Ampel wechselt', 'street', { top: pick(['#5f9ee8', '#3a3f7a']), bot: '#dce8f6' });
    const bus = EA.bus(s, 0, 0, .55); g.append(bus);
    g.append(sv('rect', { x: 330, y: fy - 70, width: 5, height: 60, fill: '#3a3f4c' }), sv('rect', { x: 324, y: fy - 100, width: 17, height: 36, rx: 3, fill: '#1d2433' }));
    const L = ['#d9443a', '#ffc52e', '#5fd17a'].map((c, i) => { const l = sv('circle', { cx: 332.5, cy: fy - 92 + i * 11, r: 4, fill: c }); g.append(l); return l; });
    const P = shuffle(['mr', 'mrs', ...KIDN]).slice(0, 3).map(w => { const f = EA.kid(s, 0, 0, Object.assign({ k: .5 }, KIDS[w])); g.append(f); return f; });
    EA.anim(ctx, t => { bus.setAttribute('transform', `translate(${((t * 55) % 560) - 80} ${fy + 24}) scale(.55)`); const ph = Math.floor(t / 2) % 3; L.forEach((l, i) => l.setAttribute('opacity', i === 2 - ph ? 1 : .2)); P.forEach((f, i) => { f.setAttribute('transform', `translate(${(40 + [0, 147, 251][i] + t * (14 + i * 3)) % 440 - 10} ${fy - 8 + i * 3}) scale(${.48 + i * .015})`); EA.walk(f, t, i * 1.7, 6 + i * .6); }); }, 2);
  },
  shop(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Im Laden: Regale, eine Verkäuferin an der Theke, Münzen wandern über den Tresen', 'room', { wall1: pick(['#f8f0e0', '#e8f4e8', '#f4e4ec']), wall2: '#d8c8a8' });
    EA.shelves(s, g, 20, 20, 150, 104); EA.decor(s, g, 'plant', 390, fy + 6, .8);
    /* die Verkäuferin steht hinter der Theke, die Theke verdeckt ihre Beine */
    kidAt(ctx, s, g, pick(['mrs', 'mr']), 320, fy + 1, .8, { look: -3 });
    g.append(sv('rect', { x: 210, y: fy - 36, width: 190, height: 42, fill: EA.lin(s, [[0, '#c98a52'], [1, '#8a552f']]) }), sv('rect', { x: 204, y: fy - 42, width: 202, height: 8, rx: 3, fill: '#e0b070' })); kidAt(ctx, s, g, pick(KIDN), 170, fy + 24, .8, { look: 3 });
    const C = [0, 1, 2].map(() => { const c = sv('circle', { r: 6, fill: '#e8b830', stroke: '#a87a10', 'stroke-width': 1.5 }); g.append(c); return c; });
    EA.anim(ctx, t => C.forEach((c, i) => { const u = ((t * .4) + i / 3) % 1; c.setAttribute('cx', 220 + u * 80); c.setAttribute('cy', fy - 48 - Math.sin(u * Math.PI) * 26); }), 1);
  },
  friends(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Pausenhof: Drei Jugendliche unterhalten sich, über ihnen wechseln Gedankenblasen', 'park', { top: pick(['#6aa8e8', '#f0a070', '#8a9ab8']), bot: '#fff4d8' });
    const K = shuffle(KIDN).slice(0, 3).map((w, i) => kidAt(ctx, s, g, w, [84, 216, 318][i], fy + [21, 17, 24][i], [.75, .72, .77][i], { look: i ? -2 : 2 }));
    const B = K.map((_, i) => { const b = sv('g'); b.append(sv('ellipse', { rx: 20, ry: 14, fill: '#fff' }), sv('circle', { cx: -8, cy: 18, r: 3.5, fill: '#fff' })); const ic = sv('text', { x: 0, y: 6, 'text-anchor': 'middle', style: 'font:700 16px var(--f-display);fill:#d9443a' }); b.append(ic); g.append(b); b.ic = ic; return b; });
    const SYM = ['♥', '?', '!', '★', '…'];
    EA.anim(ctx, t => B.forEach((b, i) => { const on = Math.floor(t / 1.6) % 3 === i; b.setAttribute('transform', `translate(${[104, 236, 338][i]} ${fy - 96 + [0, -3, 2][i] + 2 * Math.sin(t * 3 + i)}) scale(${on ? 1 : 0})`); b.ic.textContent = SYM[(Math.floor(t / 4.8) + i) % SYM.length]; }), 1);
  },
  doctor(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Arztpraxis: Die Ärztin hört ab, auf dem Bildschirm läuft die Herzkurve', 'room', { wall1: '#eef4f8', wall2: '#c8d8e4' });
    g.append(sv('rect', { x: 290, y: 20, width: 110, height: 70, rx: 6, fill: '#1d2433' }), sv('rect', { x: 296, y: 26, width: 98, height: 58, fill: '#0d2a20' }));
    const ecg = sv('path', { stroke: '#5fd17a', 'stroke-width': 2, fill: 'none' }); g.append(ecg);
    EA.decor(s, g, 'plant', 40, fy + 6, .8);
    const doc = kidAt(ctx, s, g, pick(['mrs', 'mr']), 140, fy + 26, 1, { look: 3 }); if (doc.rewear) doc.rewear({ c: '#f8fbff', top: 'lang', muster: '' }); doc.insertBefore(sv('path', { d: doc.um('M-9.4 -52L9.4 -52L11.4 -24Q0 -22.6 -11.4 -24Z'), fill: '#f2f6fb', stroke: '#d8dee8', 'stroke-width': .6 }), doc.arm); doc.append(sv('path', { d: doc.um('M-3.6 -73.5Q-6 -62 0 -58Q6 -62 3.6 -73.5'), stroke: '#5a6474', 'stroke-width': 1.1, fill: 'none' }), sv('circle', { cx: 0, cy: doc.ort(0, -57.5)[1], r: 1.6, fill: '#9aa3b0' }));
    kidAt(ctx, s, g, pick(KIDN), 250, fy + 26, .8, { look: -3 });
    EA.anim(ctx, t => { let d = ''; for (let x = 0; x <= 96; x += 2) { const u = ((x / 96) + t * .5) % 1, y = u > .45 && u < .5 ? -20 * Math.sin((u - .45) / .05 * Math.PI) : u > .52 && u < .55 ? 6 : 0; d += (d ? 'L' : 'M') + (297 + x) + ' ' + (60 + y); } ecg.setAttribute('d', d); }, 1);
  },
  sport(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Sportplatz: Ein Kind schießt, der Ball fliegt ins Tor, das Netz wackelt', 'park', { trees: false, top: '#5fa8f0', bot: '#e8f6fc' });
    g.append(sv('rect', { x: 0, y: 40, width: 420, height: 50, fill: '#8a9aa8' })); for (let i = 0; i < 40; i++) g.append(sv('circle', { cx: 6 + (i % 20) * 21 + (i > 19 ? 10 : 0), cy: i > 19 ? 72 : 56, r: 5, fill: ['#ff6f9f', '#5aa2ff', '#ffc52e', '#fff'][i % 4], 'fill-opacity': .8 }));
    g.append(sv('path', { d: `M0 ${fy + 20}h420`, stroke: '#fff', 'stroke-width': 2, 'stroke-opacity': .6 }));
    const net = sv('path', { stroke: '#fff', 'stroke-width': 1, 'stroke-opacity': .7, fill: 'none' }); g.append(net, sv('path', { d: `M330 ${fy + 22}v-60h70v60`, stroke: '#fff', 'stroke-width': 4, fill: 'none' }));
    const k = kidAt(ctx, s, g, pick(KIDN), 120, fy + 26, .8, { look: 3 }); const ball = EA.ball(s, 0, 0, 8); g.append(ball);
    EA.anim(ctx, t => { const c = t % 4, u = Math.min(1, Math.max(0, (c - .6) / 1.2)), hit = c > 1.8 && c < 2.6; ball.setAttribute('transform', `translate(${150 + u * 210} ${fy + 14 - Math.sin(Math.PI * u) * 50 * (1 - u * .4)})`); ball.spin.setAttribute('transform', `rotate(${t * 500})`); let d = ''; for (let i = 0; i <= 6; i++) d += `M${334 + i * 11 + (hit ? 3 * Math.sin(t * 30 + i) : 0)} ${fy - 36}v56`; net.setAttribute('d', d); }, 1);
  },
  nature(ctx) {
    const kind = pick(['', 'autumn', 'winter']), st = EA.stage(ctx, 170, 'See zwischen Bergen und Wald, ein Vogel fliegt, Wellen kräuseln das Wasser', 'park', { top: kind === 'winter' ? '#8a9ab8' : '#5fa0e0', bot: '#e8f4fc', berge: false }), { s, g, fy } = st;
    EA.mountains(s, g, 420, fy - 24);
    g.append(sv('ellipse', { cx: 230, cy: fy + 4, rx: 130, ry: 16, fill: EA.lin(s, [[0, '#6fb8e8'], [1, '#2f6fb0']]) }));
    const wv = sv('path', { stroke: '#fff', 'stroke-opacity': .6, 'stroke-width': 1.4, fill: 'none' }); g.append(wv);
    [[60, 1], [380, .9], [330, .7]].forEach(([x, k]) => g.append(EA.treeBig(s, x, fy + 10, k)));
    if (kind) EA.season(ctx, st, kind);
    const bird = sv('path', { d: 'M-7 0q3 -5 7 0q4 -5 7 0', stroke: '#1d2433', 'stroke-width': 2, fill: 'none' }); g.append(bird);
    EA.anim(ctx, t => { bird.setAttribute('transform', `translate(${(t * 45) % 480 - 30} ${44 + 8 * Math.sin(t * 1.5)}) scale(1 ${.6 + .4 * Math.abs(Math.sin(t * 8))})`); wv.setAttribute('d', `M${140 + 6 * Math.sin(t)} ${fy}h50M${220 + 6 * Math.sin(t + 1)} ${fy + 8}h60`); }, 1);
  },
  desk(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Schreibtisch: Auf dem Laptop entstehen Zeilen, auf dem Handy poppen Nachrichten auf', 'room', { wall1: pick(['#e4ecf8', '#f4ecd8', '#e8f4e8']), wall2: '#b8c8e0' });
    EA.decor(s, g, 'lamp', 40, fy + 6, .8); EA.decor(s, g, 'poster', 380, 50, .7);
    g.append(sv('rect', { x: 100, y: fy - 40, width: 250, height: 10, rx: 3, fill: '#c98a52' }), sv('path', { d: `M156 ${fy - 40}l-10 -4h130l-10 4z`, fill: '#5a6474' }), sv('rect', { x: 160, y: fy - 120, width: 100, height: 76, rx: 5, fill: '#2a3040' }), sv('rect', { x: 166, y: fy - 114, width: 88, height: 64, fill: '#fffdf6' }));
    const L = [0, 1, 2, 3].map(i => { const r = sv('rect', { x: 174, y: fy - 104 + i * 12, height: 4, rx: 2, fill: i ? '#9aa3b0' : '#2f5ea8' }); g.append(r); return r; });
    g.append(EA.phone(s, 300, fy - 56, 1.4));
    const M = [0, 1, 2].map(i => { const r = sv('rect', { x: i % 2 ? 293 : 291, width: 16, height: 5, rx: 2.5, fill: i % 2 ? '#fff' : '#5fd17a' }); g.append(r); return r; });
    EA.anim(ctx, t => { const c = t % 6; L.forEach((r, i) => r.setAttribute('width', [60, 72, 50, 66][i] * Math.min(1, Math.max(0, (c - i * .8) / .7)))); M.forEach((r, i) => { r.setAttribute('y', fy - 72 + i * 8); r.setAttribute('opacity', c > 1 + i * .6 ? 1 : 0); }); }, 5);
  },
  castle(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Eine Burg auf dem Hügel, Fahnen wehen im Wind', 'park', { trees: false, top: pick(['#5f9ee8', '#f0a070', '#8a9ab8']), bot: '#f0f4f8' });
    g.append(sv('path', { d: `M80 ${fy}q130 -70 260 0z`, fill: EA.lin(s, [[0, '#7fbf6a'], [1, '#4e9a3e']]) }));
    const c = sv('g', { transform: `translate(210 ${fy - 34})` }); const st = EA.lin(s, [[0, '#d8ccb8'], [1, '#a89880']], 1, 0);
    c.append(sv('rect', { x: -60, y: -50, width: 120, height: 50, fill: st }), sv('rect', { x: -76, y: -80, width: 30, height: 80, fill: st }), sv('rect', { x: 46, y: -80, width: 30, height: 80, fill: st }), sv('rect', { x: -14, y: -96, width: 28, height: 50, fill: st }), sv('path', { d: 'M-10 0v-20a10 10 0 0 1 20 0v20z', fill: '#3a2412' }));
    for (let x = -60; x < 60; x += 14) c.append(sv('rect', { x, y: -58, width: 8, height: 8, fill: st }));
    [[-76, -88], [46, -88], [-14, -104]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) c.append(sv('rect', { x: x + i * 11, y, width: 7, height: 8, fill: st })); });
    const F = [[-61, -96], [61, -96], [0, -112]].map(([x, y]) => { c.append(sv('path', { d: `M${x} ${y + 8}v-24`, stroke: '#3a3f4c', 'stroke-width': 2 })); const f = sv('path', { fill: pick(['#d9443a', '#2f5ea8', '#ffc52e']) }); c.append(f); return [f, x, y - 16]; });
    g.append(c);
    EA.anim(ctx, t => F.forEach(([f, x, y], i) => { const a = 3 * Math.sin(t * 4 + i); f.setAttribute('d', `M${x} ${y}q8 ${a} 18 0q-8 ${4 - a} -18 10z`); }), 1);
  },
  party(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Feier: Kerzen flackern auf dem Kuchen, Luftballons steigen, Kinder freuen sich', 'room', { wall1: pick(['#fbe8f0', '#e8f0fb', '#fff4d8']), wall2: '#e0c0d0' });
    g.append(sv('path', { d: 'M0 24Q210 50 420 24', stroke: '#fff', 'stroke-width': 1.4, fill: 'none' })); for (let i = 0; i < 14; i++) { const x = 15 + i * 30, y = 24 + 26 * 4 * (x / 420) * (1 - x / 420) * .5; g.append(sv('path', { d: `M${x - 9} ${y}h18l-9 14z`, fill: ['#ff6f9f', '#ffc52e', '#5aa2ff', '#5fd17a'][i % 4] })); }
    g.append(sv('rect', { x: 140, y: fy - 40, width: 140, height: 10, rx: 3, fill: '#c98a52' })); const ck = EA.cake(s, 210, fy - 42, .9, 4); g.append(ck);
    const [a, b] = shuffle(KIDN); kidAt(ctx, s, g, a, 80, fy + 26, .75, { wave: 1 }); kidAt(ctx, s, g, b, 340, fy + 26, .75, { look: -3 });
    const B = ['#ff6f9f', '#5aa2ff', '#ffc52e', '#a58bff'].map(c => { const p = sv('g'); p.append(sv('ellipse', { rx: 9, ry: 12, fill: c })); g.append(p); return p; });
    EA.anim(ctx, t => { ck.flames.forEach((f, i) => f.setAttribute('ry', 5 + 1.6 * Math.sin(t * 14 + i * 2))); B.forEach((p, i) => p.setAttribute('transform', `translate(${40 + i * 110 + 8 * Math.sin(t + i)} ${170 - ((t * 20 + i * 45) % 190)})`)); }, 1);
  },
  stage(ctx) {
    const { s, g } = EA.stage(ctx, 170, 'Bühne bei Nacht: Scheinwerfer, eine Sängerin und ein Gitarrist, Noten fliegen ins Publikum', 'night');
    g.append(sv('rect', { x: 0, y: 128, width: 420, height: 42, fill: EA.lin(s, [[0, '#8a552f'], [1, '#4a2a14']]) }));
    const sp = [0, 1].map(i => { const p = sv('path', { fill: ['#ff6f9f', '#5aa2ff'][i], 'fill-opacity': .18 }); g.append(p); return p; });
    const [a, b] = shuffle(KIDN); const sg = kidAt(ctx, s, g, a, 170, 130, .75, { wave: 1 }), gt = kidAt(ctx, s, g, b, 270, 130, .75, { look: -2 });
    gt.append(sv('path', { d: 'M6 -37L-30 -50', stroke: '#5a3418', 'stroke-width': 3.2, 'stroke-linecap': 'round' }), sv('rect', { x: -36, y: -55, width: 7, height: 4, rx: 1, fill: '#3a2a1a', transform: 'rotate(20 -32 -53)' }), sv('ellipse', { cx: 7, cy: -36, rx: 9, ry: 8, fill: '#c26a2a' }), sv('circle', { cx: 4, cy: -38, r: 2, fill: '#5a3418' }));
    for (let i = 0; i < 10; i++) g.append(sv('circle', { cx: 20 + i * 42, cy: 168, r: 14, fill: '#0a0e20' }));
    const N = [0, 1, 2].map(() => { const n = sv('text', { style: 'font:700 18px var(--f-body);fill:#ffc52e', text: '♪' }); g.append(n); return n; });
    EA.anim(ctx, t => { sp.forEach((p, i) => { const x = 210 + 80 * Math.sin(t * .8 + i * 2); p.setAttribute('d', `M${i ? 380 : 40} 0L${x - 40} 130H${x + 40}Z`); }); N.forEach((n, i) => { const u = (t * .4 + i / 3) % 1; n.setAttribute('x', 210 + (i - 1) * 60 + 20 * Math.sin(u * 6)); n.setAttribute('y', 110 - u * 90); n.setAttribute('opacity', (1 - u).toFixed(2)); }); }, 1);
  },
  office(ctx) {
    const { s, g, fy } = EA.stage(ctx, 170, 'Büro mit Blick auf die Stadt: Eine Frau tippt am Computer, die Uhr läuft', 'room', { wall1: '#eef2f6', wall2: '#c8d0dc' });
    g.append(sv('rect', { x: 230, y: 18, width: 170, height: 84, fill: EA.lin(s, [[0, pick(['#8ab8e8', '#f0a070'])], [1, '#dcecf8']]) })); [[240, 40], [270, 60], [310, 30], [350, 54], [375, 40]].forEach(([x, h]) => g.append(sv('rect', { x, y: 102 - h, width: 24, height: h, fill: '#7a8aa8' }))); g.append(sv('path', { d: 'M315 18v84M230 60h170', stroke: '#fff', 'stroke-width': 3 }));
    const ck = EA.clock(s, 90, 44, 22); g.append(ck.g);
    g.append(sv('rect', { x: 60, y: fy - 40, width: 220, height: 10, rx: 3, fill: '#8a9aa8' }), sv('rect', { x: 150, y: fy - 96, width: 76, height: 52, rx: 4, fill: '#2a3040' }), sv('rect', { x: 155, y: fy - 91, width: 66, height: 42, fill: '#cfe6f7' }));
    const wer = pick(['mrs', 'mr', 'maya']), w = kidAt(ctx, s, g, wer, 110, fy + 26, .85, { look: 3, shirt: '#2a3040', bau: wer === 'mr' ? 'mann' : 'frau' });
    EA.decor(s, g, 'plant', 390, fy + 6, .9);
    EA.anim(ctx, t => { ck.set(9, (t * 20) % 60); ck.sec(Math.floor(t * 6) % 60); }, 1);
  },
  beach(ctx) {
    const { s, g } = EA.stage(ctx, 170, 'Strand unter heißer Sonne: Ein Surfer reitet auf den Wellen, ein Schirm steht im Sand', 'sea', { floor: 100, top: '#4fa8f0', bot: '#e8f8ff' });
    g.append(sv('path', { d: 'M0 130q210 -16 420 0V170H0Z', fill: EA.lin(s, [[0, '#f4dca0'], [1, '#e0bc78']]) }));
    const sun = sv('g'); sun.append(sv('circle', { r: 18, fill: '#fff3b0' })); for (let i = 0; i < 10; i++) sun.append(sv('path', { d: 'M0 -24v-8', stroke: '#fff3b0', 'stroke-width': 3, transform: `rotate(${i * 36})` })); g.append(sun);
    const wave = sv('path', { fill: '#5fb8e8', 'fill-opacity': .7 }); g.append(wave);
    const um = sv('g', { transform: 'translate(70 150)' }); um.append(sv('path', { d: 'M0 0v-56', stroke: '#fff', 'stroke-width': 2 }), sv('path', { d: 'M-32 -52q32 -24 64 0z', fill: pick(['#ff6f9f', '#ffc52e', '#5aa2ff']) })); g.append(um);
    const sf = sv('g'); sf.append(sv('path', { d: 'M-30 0q30 -7 60 0q-30 5 -60 0z', fill: '#ff8a4c' })); const k = EA.kid(s, 0, 0, Object.assign({ k: .5 }, KIDS[pick(KIDN)])); sf.append(k); k.setAttribute('transform', 'translate(0 -2) scale(.5)'); g.append(sf);
    EA.anim(ctx, t => { sun.setAttribute('transform', `translate(360 34) rotate(${t * 15})`); let d = 'M120 130'; for (let x = 120; x <= 420; x += 10) d += `L${x} ${110 + 6 * Math.sin(x * .05 - t * 2)}`; wave.setAttribute('d', d + 'L420 130Z'); sf.setAttribute('transform', `translate(${260 + 60 * Math.sin(t * .6)} ${108 + 5 * Math.sin(t * 2)}) rotate(${6 * Math.sin(t * 1.3)})`); }, 1);
  },
  sky(ctx) {
    const { s, g } = EA.stage(ctx, 170, 'Nachthimmel: Sterne funkeln, eine Rakete startet von der Erde', 'night');
    g.append(sv('path', { d: 'M0 150q210 -30 420 0V170H0Z', fill: '#1f3a2a' }), sv('circle', { cx: 360, cy: 40, r: 16, fill: '#fff6d0' }), sv('circle', { cx: 368, cy: 34, r: 14, fill: '#0d1a40' }));
    const T = [...Array(14)].map((_, i) => { const c = sv('path', { d: 'M0 -4l1 3l3 1l-3 1l-1 3l-1 -3l-3 -1l3 -1z', fill: '#fff' }); g.append(c); return [c, (i * 97) % 400 + 10, (i * 53) % 110 + 8]; });
    const r = sv('g'); r.append(sv('path', { d: 'M0 -30q8 10 8 30h-16q0 -20 8 -30z', fill: '#f4f7fb' }), sv('path', { d: 'M-8 0l-6 10h6zM8 0l6 10h-6z', fill: '#d9443a' }), sv('circle', { cy: -10, r: 3, fill: '#5aa2ff' })); const fl = sv('path', { d: 'M-5 2q5 20 10 0z', fill: '#ffb22e' }); r.append(fl); g.append(r);
    EA.anim(ctx, t => { T.forEach(([c, x, y], i) => c.setAttribute('transform', `translate(${x} ${y}) scale(${.6 + .5 * Math.abs(Math.sin(t * 2 + i))})`)); const u = (t * .15) % 1; r.setAttribute('transform', `translate(${120 + u * 120} ${150 - u * 200}) rotate(${30 * u})`); fl.setAttribute('transform', `scale(1 ${1 + .5 * Math.sin(t * 30)})`); }, 2);
  },
  globe(ctx) {
    const { s, g } = EA.stage(ctx, 170, 'Die Erde dreht sich langsam im Weltall: Kontinente, Wolken, die Nachtseite rechts', 'night');
    EA.earth(ctx, s, g, 210, 86, 70, { lon: pick([-70, 15, 75, 135]), tilt: 20, v: 7 });
  }
});

document.getElementById('logo').addEventListener('click', () => home());
