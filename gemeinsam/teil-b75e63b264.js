'use strict';/*teil*/

/* ---------- Werkstoffe: Verläufe einmal für die ganze Seite ---------- */
(function () {
  const L = (id, st, v) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const R = (id, st, extra = '') => `<radialGradient id="${id}" ${extra}>${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  const d = [
    L('rg-wood', [[0, '#5a3516'], [.35, '#a8723c'], [.6, '#8a5a2c'], [1, '#4e2e12']]), L('rg-woodv', [[0, '#a8723c'], [1, '#5a3516']], 1),
    L('rg-woodl', [[0, '#8a6038'], [.5, '#d4a46a'], [1, '#7a5230']]),
    L('rg-parch', [[0, '#f6ebcf'], [.7, '#e8d6a8'], [1, '#cdb47c']], 1), L('rg-parchh', [[0, '#cdb47c'], [.15, '#f6ebcf'], [.85, '#efdfb6'], [1, '#c4a96c']]),
    L('rg-gold', [[0, '#7a5a14'], [.25, '#ffe9a0'], [.45, '#c9961f'], [.7, '#fff3c0'], [1, '#8a6414']]), L('rg-goldv', [[0, '#fff3c0'], [.4, '#d9a82a'], [1, '#7a5414']], 1),
    L('rg-silver', [[0, '#5f6779'], [.45, '#eef2fb'], [.6, '#b8c0d0'], [1, '#535b6c']]),
    L('rg-stone', [[0, '#6f7482'], [.5, '#b9bdc8'], [1, '#666b78']]), L('rg-stonev', [[0, '#c9ccd4'], [1, '#7c808c']], 1),
    L('rg-marble', [[0, '#d8d4cc'], [.5, '#f4f1ea'], [1, '#c4c0b6']]),
    L('rg-wax', [[0, '#cfc6b0'], [.4, '#fffaf0'], [1, '#c8bfa8']]), L('rg-leather', [[0, '#3a1a10'], [.5, '#7a3a22'], [1, '#3a1a10']]),
    L('rg-night', [[0, '#030716'], [.6, '#0d1a40'], [1, '#1d2f66']], 1), L('rg-dusk', [[0, '#0b1636'], [.55, '#3a3a74'], [1, '#c86a4a']], 1),
    L('rg-day', [[0, '#2a5aa8'], [1, '#9cc8f0']], 1), L('rg-hill', [[0, '#2f5a3c'], [1, '#132a1e']], 1), L('rg-hilln', [[0, '#16284a'], [1, '#0a1328']], 1),
    L('rg-water', [[0, '#5aa2ff'], [1, '#1d4aa0']], 1), L('rg-sand', [[0, '#e8c88a'], [1, '#a8844a']], 1), L('rg-desert', [[0, '#5a4a6a'], [1, '#2a2240']], 1),
    L('rg-red', [[0, '#5a0f1a'], [.5, '#c43a4a'], [1, '#5a0f1a']]), L('rg-cloth', [[0, '#d8d4ca'], [.5, '#fbf9f4'], [1, '#d0ccc0']]),
    L('rg-glass', [[0, '#fff', .26], [.12, '#fff', .05], [.85, '#fff', .03], [1, '#fff', .18]]), L('rg-sheen', [[0, '#fff', 0], [.3, '#fff', .35], [.5, '#fff', 0]]),
    L('rg-wall', [[0, '#2a3156'], [1, '#161c38']], 1), L('rg-floor', [[0, '#2c2440'], [1, '#14101f']], 1),
    R('rg-glow', [[0, '#fff6d0', .95], [.3, '#ffd75e', .5], [1, '#ff9a2a', 0]]), R('rg-glowb', [[0, '#ffffff', .9], [.35, '#cfe3ff', .35], [1, '#9cc0ff', 0]]),
    R('rg-flame', [[0, '#fffbe8'], [.45, '#ffe07a'], [1, '#ff8a1a']], 'cx=".5" cy=".7" r=".6"'), R('rg-shadow', [[0, '#000', .55], [1, '#000', 0]]),
    R('rg-wool', [[0, '#ffffff'], [.7, '#e4e8f2'], [1, '#b8bfd0']], 'cx=".4" cy=".35" r=".7"'), R('rg-sun', [[0, '#fffbe0'], [.5, '#ffd75e'], [1, '#f0a020']]),
    R('rg-moon', [[0, '#fdfbf0'], [1, '#c8c8d8']], 'cx=".4" cy=".4"'), R('rg-redglass', [[0, '#ff9a8a'], [.6, '#c41a2a'], [1, '#6a0a14']], 'cx=".4" cy=".35"'),
  ].join('');
  const go = () => { if (document.getElementById('rg-defs')) return; const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.id = 'rg-defs'; s.setAttribute('width', 0); s.setAttribute('height', 0); s.setAttribute('aria-hidden', 'true'); s.style.position = 'absolute'; s.innerHTML = `<defs>${d}</defs>`; document.body.prepend(s); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
const U = id => `url(#rg-${id})`;
/* weicher Lichtschein (Farbe frei) */
function glowDef(s, col, id) { const d = sv('defs', {}), g = sv('radialGradient', { id }); g.append(sv('stop', { offset: '0', 'stop-color': col, 'stop-opacity': 0.85 }), sv('stop', { offset: '.45', 'stop-color': col, 'stop-opacity': 0.28 }), sv('stop', { offset: '1', 'stop-color': col, 'stop-opacity': 0 })); d.append(g); s.append(d); return `url(#${id})`; }
function nightDef() { return U('night'); }
function shadow(s, x, y, rx, ry = rx / 5) { return put(s, `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${U('shadow')}"/>`); }
/* Stern mit n Zacken */
function starPath(x, y, R, r, n = 4, rot = 0) { let d = ''; for (let i = 0; i < 2 * n; i++) { const a = rot + i * Math.PI / n - Math.PI / 2, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; }
/* leuchtender Stern mit Schein */
function brightStar(s, x, y, k = 1) { return put(s, `<circle cx="${x}" cy="${y}" r="${30 * k}" fill="${U('glowb')}"/><path d="${starPath(x, y, 15 * k, 2.4 * k, 4)}" fill="#fff8dc"/><path d="${starPath(x, y, 8 * k, 2 * k, 4, Math.PI / 4)}" fill="#fff8dc" opacity=".8"/><circle cx="${x}" cy="${y}" r="${3 * k}" fill="#fff"/>`); }
/* funkelnder Sternenhimmel */
function sky(ctx, s, n, x0, y0, w, h, seed = 7) {
  const r = RND(seed), S = [];
  for (let i = 0; i < n; i++) { const big = r() < 0.12, c = sv('circle', { cx: (x0 + r() * w).toFixed(1), cy: (y0 + r() * h).toFixed(1), r: (big ? 1.5 + r() : 0.5 + r() * 0.9).toFixed(1), fill: r() < 0.2 ? '#ffe9c0' : '#eef2fb', opacity: 0.7 }); s.append(c); S.push([c, r() * 6.3, 0.6 + r() * 1.8]); }
  if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; S.forEach(([c, p, w]) => c.setAttribute('opacity', (0.4 + 0.5 * Math.sin(t * w + p)).toFixed(2))); } }); }
  return S;
}
/* Nachtlandschaft: Himmel, Sterne, Hügel */
function nightLand(ctx, s, W, H, horizon, seed = 3) {
  s.append(sv('rect', { x: 0, y: 0, width: W, height: H, fill: U('night') })); sky(ctx, s, Math.round(W * horizon / 1600), 0, 0, W, horizon - 10, seed);
  put(s, `<path d="M0 ${horizon + 8}C${W * .2} ${horizon - 14} ${W * .4} ${horizon - 6} ${W * .6} ${horizon + 2}S${W * .9} ${horizon - 12} ${W} ${horizon}V${H}H0Z" fill="#14244a"/><path d="M0 ${horizon + 22}C${W * .3} ${horizon + 6} ${W * .6} ${horizon + 26} ${W} ${horizon + 14}V${H}H0Z" fill="${U('hilln')}"/>`);
}
/* Schaf: Wolle mit Verlauf, Kopf, Beine, Schatten (Kopf in .head für Drehung) */
function sheep(s, x, y, k = 1, flip = false) {
  const w = sv('g', {}), g = sv('g', { transform: `translate(${x} ${y}) scale(${flip ? -k : k} ${k})` }); w.append(g);
  g.innerHTML = `<ellipse cx="2" cy="19" rx="24" ry="4" fill="${U('shadow')}"/>` + [[-13, 5], [-6, 7], [9, 7], [15, 5]].map(([a, b]) => `<rect x="${a - 2}" y="${b}" width="4.2" height="13" rx="2" fill="#4a4f62"/><rect x="${a - 2.2}" y="${b + 10}" width="4.6" height="3" rx="1" fill="#22263a"/>`).join('')
    + [[-12, 0, 9], [-3, -5, 10], [7, -4, 9.5], [14, 1, 8], [-7, 5, 9], [4, 5, 9.5], [-16, -3, 6], [10, -9, 6]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${U('wool')}"/>`).join('')
    + `<path d="M-18 -2q4 -6 9 -3M-2 -12q5 -3 9 1M6 4q5 -4 10 0" stroke="#c4cad8" stroke-width="1.2" fill="none"/>`;
  const head = sv('g', { style: 'transition:transform .6s;transform-box:fill-box;transform-origin:left center' });
  head.innerHTML = `<ellipse cx="20.5" cy="-8" rx="3.6" ry="1.8" fill="#3a3f52" transform="rotate(-35 20.5 -8)"/><ellipse cx="25" cy="-2" rx="7.4" ry="5.6" fill="#4a4f62"/><ellipse cx="29" cy="0" rx="3.4" ry="2.6" fill="#5c6176"/><circle cx="27.4" cy="-3.6" r="1.3" fill="#0b0f1c"/><circle cx="27.8" cy="-4" r=".45" fill="#fff"/><circle cx="19" cy="-6" r="4.5" fill="${U('wool')}"/>`;
  g.append(head); s.append(w); w.head = head; return w;
}
/* Futterkrippe aus Holz mit Stroh und Kind; leuchtet sanft */
function crib(s, x, y, k = 1) {
  const g = put(s, `<ellipse cx="0" cy="12" rx="48" ry="6" fill="${U('shadow')}"/>
    <path d="M-36 2L-24 -30M36 2L24 -30M-31 2L-42 14M31 2L42 14" stroke="${U('wood')}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-38 -30H38L29 -5H-29Z" fill="${U('wood')}" stroke="#4e2e12" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M-34 -24H34M-31 -16H31M-29 -9H29" stroke="#5a3516" stroke-width="1" opacity=".6"/>`
    + Array.from({ length: 14 }, (_, i) => `<path d="M${-33 + i * 5} -29l${i % 3 - 1 ? 4 : -4} -${6 + i % 4 * 2}" stroke="${i % 2 ? '#f0d27a' : '#d9b456'}" stroke-width="1.8" stroke-linecap="round"/>`).join('')
    + `<ellipse cx="-2" cy="-35" rx="17" ry="8" fill="${U('cloth')}"/><path d="M-16 -36q14 -7 28 -2" stroke="#c8c2b4" stroke-width="1" fill="none"/><circle cx="13" cy="-39" r="6.4" fill="#f0c9a4"/><path d="M8 -42q5 -5 11 -1" fill="#8a5a3a"/>`, { transform: `translate(${x} ${y}) scale(${k})` });
  return g;
}
/* Kerze mit Wachsverlauf, Flamme und Schein; gibt die Flamme zurück (style.opacity 0 = aus) */
function candle(s, x, y, h = 40, col = null, w = 12) {
  const body = col ? `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${col}"/><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${U('glass')}"/>` : `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${U('wax')}"/>`;
  put(s, body + `<path d="M${x - w / 2} ${y - h + 3}q${w / 2} 3 ${w} 0" stroke="#fff" stroke-opacity=".5" fill="none"/><path d="M${x - w / 2 + 2} ${y - h + 2}v${h * 0.4}" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><path d="M${x} ${y - h}v-5" stroke="#2a2f45" stroke-width="1.6"/>`);
  const f = put(s, `<circle cx="${x}" cy="${y - h - 12}" r="${16 + w}" fill="${U('glow')}" opacity=".7"/><path d="M${x} ${y - h - 24}c5 7 7.5 11 7.5 14a7.5 7.5 0 0 1-15 0c0-3 2.5-7 7.5-14Z" fill="${U('flame')}"/><path d="M${x} ${y - h - 14}c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z" fill="#7fb8ff" opacity=".55"/>`);
  f.style.transition = 'opacity .4s'; f.style.transformBox = 'fill-box'; f.style.transformOrigin = 'center bottom'; return f;
}
function flicker(ctx, flames) { if (REDUCED) return; let t = 0; ctx.add({ tick(dt) { t += dt; flames.forEach((f, i) => { if (f.style.opacity === '0') return; const k = 1 + 0.06 * Math.sin(t * 13 + i * 2) + 0.04 * Math.sin(t * 29 + i); f.style.transform = `scale(${(2 - k).toFixed(3)},${k.toFixed(3)})`; }); } }); }
/* Münze mit Metallglanz */
function muenze(s, x, y, r = 9, gold = true) { return put(s, `<circle cx="${x}" cy="${y + r * 0.25}" r="${r}" fill="#000" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${U(gold ? 'gold' : 'silver')}" stroke="${gold ? '#6a4a10' : '#3a4050'}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="none" stroke="${gold ? '#8a6414' : '#5a6070'}" stroke-width=".8" stroke-dasharray="1.5 1.5"/><path d="M${x - r * .5} ${y - r * .4}q${r * .4} ${-r * .35} ${r * .8} ${-r * .1}" stroke="#fff" stroke-opacity=".7" stroke-width="${r * .14}" fill="none" stroke-linecap="round"/>`); }
/* Schriftrolle aus Pergament mit Holzstäben */
function scrollR(s, x, y, w, h) { return put(s, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${U('parchh')}" stroke="#b89a5a" stroke-width="1"/><path d="M${x} ${y + 3}H${x + w}M${x} ${y + h - 3}H${x + w}" stroke="#c4a96c" stroke-width=".8"/>`
  + [x - 4, x + w + 4].map(cx => `<rect x="${cx - 5}" y="${y - 3}" width="10" height="${h + 6}" rx="5" fill="${U('parchh')}" stroke="#b89a5a"/><rect x="${cx - 2}" y="${y - 9}" width="4" height="${h + 18}" rx="2" fill="${U('wood')}"/><circle cx="${cx}" cy="${y - 10}" r="3.4" fill="${U('woodl')}"/><circle cx="${cx}" cy="${y + h + 10}" r="3.4" fill="${U('woodl')}"/>`).join('')); }