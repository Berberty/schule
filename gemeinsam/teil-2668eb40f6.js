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
/* Buch geschlossen (Rücken nach vorn schräg) */
function bookC(s, x, y, w, h, col = '#7a2030', title = '') { return put(s, `<ellipse cx="${x + w / 2}" cy="${y + h + 3}" rx="${w * .6}" ry="3" fill="${U('shadow')}"/><rect x="${x + 3}" y="${y + 2}" width="${w}" height="${h}" rx="2" fill="#efe6d0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${col}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${U('sheen')}" opacity=".6"/><path d="M${x + 3} ${y + 6}H${x + w - 3}M${x + 3} ${y + h - 6}H${x + w - 3}" stroke="${U('gold')}" stroke-width="1.4"/>` + (title ? `<text x="${x + w / 2}" y="${y + h / 2 + 3}" text-anchor="middle" style="font:700 ${Math.min(9, w * .5)}px var(--f-display);fill:#ffe9a0;letter-spacing:.05em">${title}</text>` : '')); }
/* aufgeschlagenes Buch mit Textzeilen; gibt {g, L, R} zurück (Seitenflächen für Inhalte) */
function bookO(s, cx, y, w, h, seed = 5) {
  const r = RND(seed), lines = side => Array.from({ length: Math.floor((h - 26) / 7) }, (_, i) => { const x0 = side < 0 ? cx - w / 2 + 12 : cx + 10, ll = (w / 2 - 22) * (0.7 + r() * 0.3); return `<path d="M${x0} ${y + 16 + i * 7}h${ll.toFixed(1)}" stroke="#8a7a5a" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`; }).join('');
  const g = put(s, `<ellipse cx="${cx}" cy="${y + h + 8}" rx="${w * .55}" ry="6" fill="${U('shadow')}"/><path d="M${cx - w / 2 - 6} ${y + 6}L${cx - w / 2 - 6} ${y + h + 6}H${cx + w / 2 + 6}V${y + 6}" fill="#5a1a14"/>`
    + `<path d="M${cx} ${y + 6}C${cx - w * .2} ${y - 4} ${cx - w * .4} ${y - 2} ${cx - w / 2} ${y + 2}V${y + h}C${cx - w * .4} ${y + h - 4} ${cx - w * .2} ${y + h - 4} ${cx} ${y + h + 4}Z" fill="${U('parch')}"/>`
    + `<path d="M${cx} ${y + 6}C${cx + w * .2} ${y - 4} ${cx + w * .4} ${y - 2} ${cx + w / 2} ${y + 2}V${y + h}C${cx + w * .4} ${y + h - 4} ${cx + w * .2} ${y + h - 4} ${cx} ${y + h + 4}Z" fill="${U('parch')}"/>`
    + `<path d="M${cx} ${y + 6}V${y + h + 4}" stroke="#a8906a" stroke-width="1.5"/><path d="M${cx - 8} ${y + 6}V${y + h + 2}" stroke="#000" stroke-opacity=".08" stroke-width="10"/>` + lines(-1) + lines(1));
  return g;
}

/* ---------- Kirchenausstattung ---------- */
function kelch(s, x, y, k = 1) { return put(s, `<ellipse cx="0" cy="2" rx="22" ry="4" fill="${U('shadow')}"/><path d="M-16 0h32l-4 -6h-24Z" fill="${U('gold')}"/><path d="M-3 -6V-26h6V-6Z" fill="${U('gold')}"/><ellipse cx="0" cy="-17" rx="7" ry="4" fill="${U('gold')}"/><path d="M-20 -54h40c0 18-8 28-20 28s-20-10-20-28Z" fill="${U('gold')}" stroke="#7a5414" stroke-width=".8"/><ellipse cx="0" cy="-54" rx="20" ry="4" fill="#5a0f1a"/><path d="M-14 -50q4 16 12 20" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function patene(s, x, y, k = 1) { return put(s, `<ellipse cx="0" cy="3" rx="26" ry="5" fill="${U('shadow')}"/><path d="M-24 -4h48l-6 6h-36Z" fill="${U('gold')}"/><ellipse cx="0" cy="-4" rx="24" ry="5" fill="${U('goldv')}"/><circle cx="-6" cy="-7" r="7" fill="#f4efe2" stroke="#d8d0bc"/><circle cx="7" cy="-8" r="7" fill="#f4efe2" stroke="#d8d0bc"/><path d="M-9 -7h6M-6 -10v6" stroke="#c8bfa8" stroke-width="1"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function monstranz(s, x, y, k = 1) { let rays = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, l = i % 2 ? 26 : 36; rays += `<path d="M${(16 * Math.cos(a)).toFixed(1)} ${(-60 + 16 * Math.sin(a)).toFixed(1)}L${(l * Math.cos(a)).toFixed(1)} ${(-60 + l * Math.sin(a)).toFixed(1)}" stroke="${U('gold')}" stroke-width="${i % 2 ? 2 : 3}" stroke-linecap="round"/>`; }
  return put(s, `<ellipse cx="0" cy="2" rx="22" ry="4" fill="${U('shadow')}"/><path d="M-18 0h36l-6 -8h-24Z" fill="${U('gold')}"/><path d="M-3 -8V-26h6V-8Z" fill="${U('gold')}"/><ellipse cx="0" cy="-20" rx="7" ry="4" fill="${U('gold')}"/><g class="rays">${rays}</g><circle cx="0" cy="-60" r="16" fill="${U('gold')}"/><circle cx="0" cy="-60" r="11" fill="#cfe3ff" opacity=".5"/><circle cx="0" cy="-60" r="9" fill="#f6f1e4"/><path d="M0 -102v12M-5 -97h10" stroke="${U('gold')}" stroke-width="3"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function tabernakel(s, x, y, k = 1) { return put(s, `<ellipse cx="0" cy="3" rx="36" ry="5" fill="${U('shadow')}"/><rect x="-30" y="-58" width="60" height="58" rx="3" fill="${U('gold')}"/><path d="M-34 -58h68l-34 -20Z" fill="${U('goldv')}"/><rect x="-22" y="-48" width="21" height="40" rx="2" fill="${U('goldv')}" stroke="#7a5414"/><rect x="1" y="-48" width="21" height="40" rx="2" fill="${U('goldv')}" stroke="#7a5414"/><path d="M-11 -36v16M-17 -30h12M12 -36v16M6 -30h12" stroke="#7a5414" stroke-width="2"/><circle cx="-3" cy="-28" r="1.8" fill="#5a3a0a"/><circle cx="3" cy="-28" r="1.8" fill="#5a3a0a"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function ewigesLicht(s, x, y, k = 1) { const g = put(s, `<path d="M0 -60V-14" stroke="${U('gold')}" stroke-width="1.6"/><path d="M-10 -14h20l-2 -6h-16Z" fill="${U('gold')}"/><circle cx="0" cy="4" r="30" fill="${U('glow')}" opacity=".5"/><path d="M-9 -14h18v14c0 8-4 12-9 12s-9-4-9-12Z" fill="${U('redglass')}" stroke="#5a0a10"/><path d="M0 -10c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" fill="#ffe9a0"/><path d="M14 12h-28" stroke="${U('gold')}" stroke-width="2"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); return g; }
function altar(s, x, y, w = 120, k = 1) { return put(s, `<ellipse cx="0" cy="4" rx="${w * .62}" ry="6" fill="${U('shadow')}"/><rect x="${-w / 2}" y="-44" width="${w}" height="44" fill="${U('marble')}"/><path d="M${-w / 2} -44h${w}" stroke="#fff" stroke-width="1.5"/><rect x="${-w / 2 - 6}" y="-52" width="${w + 12}" height="9" rx="1" fill="${U('stonev')}"/><path d="M${-w / 2 - 6} -52h${w + 12}v12h-6v-4H${-w / 2}v4h-6Z" fill="${U('cloth')}"/><path d="M${-w / 2 + 14} -30h${w - 28}" stroke="#b8b2a6" stroke-width="1"/><path d="M-8 -26h16M0 -34v16" stroke="${U('gold')}" stroke-width="3"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function ambo(s, x, y, k = 1) { return put(s, `<ellipse cx="0" cy="3" rx="26" ry="4" fill="${U('shadow')}"/><path d="M-14 0V-56h28V0Z" fill="${U('woodv')}"/><path d="M-22 -56h44l-6 -14h-32Z" fill="${U('wood')}"/><path d="M-16 -66l14 -4 16 2-2 4-14 -2-14 4Z" fill="${U('parch')}"/><path d="M-4 -46v26M-10 -38h12" stroke="${U('gold')}" stroke-width="2.4"/><path d="M2 -64q4 8 2 18" stroke="#c43a4a" stroke-width="2" fill="none"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }
function taufbecken(s, x, y, k = 1) { const g = put(s, `<ellipse cx="0" cy="3" rx="30" ry="5" fill="${U('shadow')}"/><path d="M-18 0h36l-6 -10h-24Z" fill="${U('stone')}"/><path d="M-8 -10V-34h16V-10Z" fill="${U('stone')}"/><path d="M-30 -34h60l-8 18h-44Z" fill="${U('stone')}"/><ellipse cx="0" cy="-34" rx="30" ry="6" fill="#4a4f5c"/><ellipse class="wasser" cx="0" cy="-34" rx="26" ry="4.5" fill="${U('water')}"/><path d="M-26 -28q26 6 52 0" stroke="#fff" stroke-opacity=".25" fill="none"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); return g; }
function osterkerze(s, x, y, h = 120, jahr = '2027') { put(s, `<ellipse cx="${x}" cy="${y + 2}" rx="26" ry="4" fill="${U('shadow')}"/><path d="M${x - 18} ${y}h36l-6 -10h-24Z" fill="${U('gold')}"/><rect x="${x - 3}" y="${y - 30}" width="6" height="20" fill="${U('gold')}"/><path d="M${x - 14} ${y - 30}h28l-4 -4h-20Z" fill="${U('gold')}"/>`);
  const t = y - 34 - h; put(s, `<rect x="${x - 10}" y="${t}" width="20" height="${h}" rx="2" fill="${U('wax')}"/><path d="M${x} ${t + 26}V${t + 62}M${x - 12} ${t + 40}h24" stroke="#c43a4a" stroke-width="3"/>`
    + `<text x="${x}" y="${t + 20}" text-anchor="middle" style="font:700 11px var(--f-display);fill:#c43a4a">Α</text><text x="${x}" y="${t + 78}" text-anchor="middle" style="font:700 11px var(--f-display);fill:#c43a4a">Ω</text>`
    + [[0, 32], [-7, 40], [0, 40], [7, 40], [0, 48]].map(([a, b]) => `<circle cx="${x + a}" cy="${t + b}" r="1.8" fill="#8a1a24"/>`).join('') + `<text x="${x}" y="${t + 92}" text-anchor="middle" style="font:700 7px var(--f-display);fill:#c43a4a">${jahr}</text>`);
  return candle(s, x, t, 0.01, null, 20);
}
function kreuz(s, x, y, h = 60, k = 1) { return put(s, `<rect x="-4" y="${-h}" width="8" height="${h}" fill="${U('wood')}"/><rect x="${-h * .32}" y="${-h * .78}" width="${h * .64}" height="8" fill="${U('wood')}"/>`, { transform: `translate(${x} ${y}) scale(${k})` }); }

/* ---------- Kirchenbauten (Fassaden, Fuß bei y, Breite ~ 120) ---------- */
const BAU = {
  romanik: (s, x, y, k = 1) => put(s, `<ellipse cx="0" cy="4" rx="70" ry="6" fill="${U('shadow')}"/><rect x="-56" y="-90" width="112" height="90" fill="${U('stone')}"/><path d="M-62 -90L0 -128L62 -90Z" fill="#5a4a46"/>`
    + `<rect x="-36" y="-150" width="30" height="60" fill="${U('stone')}"/><path d="M-40 -150l19 -24 19 24Z" fill="#5a4a46"/><rect x="6" y="-150" width="30" height="60" fill="${U('stone')}"/><path d="M2 -150l19 -24 19 24Z" fill="#5a4a46"/>`
    + `<path d="M-16 0V-36a16 16 0 0 1 32 0V0Z" fill="#1a1428"/><path d="M-22 0V-36a22 22 0 0 1 44 0V0" stroke="#8a8f9c" stroke-width="3" fill="none"/>`
    + [-40, 32].map(a => `<path d="M${a} -54v-14a4 4 0 0 1 8 0v14Z" fill="#ffd27a" opacity=".7"/>`).join('') + [-26, 16].map(a => `<path d="M${a} -128v-10a5 5 0 0 1 10 0v10Z" fill="#1a1428"/>`).join('')
    + Array.from({ length: 9 }, (_, i) => `<path d="M-56 ${-10 - i * 10}h112" stroke="#000" stroke-opacity=".12"/>`).join(''), { transform: `translate(${x} ${y}) scale(${k})` }),
  gotik: (s, x, y, k = 1) => put(s, `<ellipse cx="0" cy="4" rx="70" ry="6" fill="${U('shadow')}"/><path d="M-50 0V-100L0 -150L50 -100V0Z" fill="${U('stonev')}"/>`
    + [-50, 50].map(a => `<path d="M${a - 14} 0V-150L${a} -196L${a + 14} -150V0Z" fill="${U('stone')}"/><path d="M${a - 6} -110V-130l6 -10 6 10v20Z" fill="#1a1428"/>`).join('')
    + `<circle cx="0" cy="-106" r="18" fill="#1a1428" stroke="#8a8f9c" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M0 -106L${(18 * Math.cos(i * .785)).toFixed(1)} ${(-106 + 18 * Math.sin(i * .785)).toFixed(1)}" stroke="#8a8f9c" stroke-width="1.4"/>`).join('')
    + `<circle cx="0" cy="-106" r="12" fill="#4a6ad0" opacity=".55"/><circle cx="0" cy="-106" r="5" fill="#c43a4a" opacity=".7"/><path d="M-18 0V-44L0 -72L18 -44V0Z" fill="#1a1428" stroke="#8a8f9c" stroke-width="2"/>`
    + [-34, 26].map(a => `<path d="M${a} -40v-30l4 -8 4 8v30Z" fill="#7a9aff" opacity=".6"/>`).join(''), { transform: `translate(${x} ${y}) scale(${k})` }),
  barock: (s, x, y, k = 1) => put(s, `<ellipse cx="0" cy="4" rx="70" ry="6" fill="${U('shadow')}"/><rect x="-54" y="-86" width="108" height="86" fill="#efe4c8"/><rect x="-54" y="-86" width="108" height="86" fill="${U('sheen')}" opacity=".3"/>`
    + `<path d="M-54 -86C-40 -104 -24 -96 -16 -112H16C24 -96 40 -104 54 -86Z" fill="#efe4c8" stroke="#c8a860" stroke-width="2"/><rect x="-14" y="-160" width="28" height="56" fill="#efe4c8"/>`
    + `<path d="M-16 -160c0-10 8-12 8-20-6-6-2-16 8-18 10 2 14 12 8 18 0 8 8 10 8 20Z" fill="#3a6a4a" stroke="#2a4a34"/><path d="M0 -198v-10M-4 -204h8" stroke="${U('gold')}" stroke-width="2"/>`
    + `<path d="M-16 0V-34a16 16 0 0 1 32 0V0Z" fill="#3a2a1a"/><path d="M-40 -40v-20a6 6 0 0 1 12 0v20ZM28 -40v-20a6 6 0 0 1 12 0v20Z" fill="#ffd27a" opacity=".7"/><circle cx="0" cy="-70" r="8" fill="#ffd27a" opacity=".7"/>`
    + [-54, 54].map(a => `<rect x="${a - 4}" y="-86" width="8" height="86" fill="#d8c8a0"/>`).join(''), { transform: `translate(${x} ${y}) scale(${k})` }),
  modern: (s, x, y, k = 1) => put(s, `<ellipse cx="0" cy="4" rx="74" ry="6" fill="${U('shadow')}"/><path d="M-60 0V-70L30 -110V0Z" fill="#8a8e96"/><path d="M-60 -70L30 -110V0" fill="#000" opacity=".12"/>`
    + `<path d="M-40 0V-58L10 -80V0Z" fill="#9cc0ff" opacity=".35"/>` + [-30, -18, -6].map(a => `<path d="M${a} 0V${-62 + (a + 40) * -0.44 + 4}" stroke="#5a5f68" stroke-width="1.6"/>`).join('')
    + `<rect x="40" y="-150" width="16" height="150" fill="#9a9ea6"/><path d="M48 -150v-16M42 -160h12" stroke="#5a5f68" stroke-width="3"/><rect x="-8" y="-26" width="22" height="26" fill="#2a2a34"/>`, { transform: `translate(${x} ${y}) scale(${k})` }),
};