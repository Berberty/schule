'use strict';/*teil*/
BLOCKS = ['Die Bibel', 'Gott wird Mensch', 'Menschen fragen nach Gott', 'Miteinander leben', 'Kirchen als heilige Orte'];

/* ---------- Karte des Landes zur Zeit Jesu (vereinfacht, eigene Zeichnung mit Relief) ---------- */
const ORTE = { Nazaret: [196, 70], Kafarnaum: [236, 46], Jerusalem: [224, 170], Betlehem: [218, 190], Jericho: [252, 160] };
function landMap(ctx, o = {}) {
  const s = board(ctx, 420, 236, o.label || 'Karte des Landes zur Zeit Jesu mit Nazaret, dem See Gennesaret, dem Jordan, Jerusalem und Betlehem');
  put(s, `<defs><linearGradient id="lm-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6a48"/><stop offset=".45" stop-color="#7a7a4a"/><stop offset="1" stop-color="#a8844a"/></linearGradient>
    <linearGradient id="lm-sea" x1="0" x2="1"><stop offset="0" stop-color="#0f2a5e"/><stop offset="1" stop-color="#2a5ab0"/></linearGradient></defs>
    <rect width="420" height="236" fill="url(#lm-sea)"/>
    <path d="M118 0C106 40 96 90 86 140C80 175 74 205 70 236H420V0Z" fill="url(#lm-land)"/>
    <path d="M118 0C106 40 96 90 86 140C80 175 74 205 70 236" fill="none" stroke="#cfe3ff" stroke-opacity=".6" stroke-width="2"/>
    <path d="M124 0C112 40 102 90 92 140C86 175 80 205 76 236" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="6"/>
    <path d="M150 236C170 190 160 130 180 96C196 70 186 30 200 0" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="40"/>
    <path d="M300 236C290 170 300 110 290 60C286 30 296 10 300 0H420V236Z" fill="#6a5a3a" opacity=".45"/>
    <path d="M230 236C236 200 240 170 244 140C248 110 240 80 244 0" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="22"/>`);
  const lake = sv('ellipse', { cx: 244, cy: 58, rx: 11, ry: 17, fill: U('water'), stroke: '#cfe3ff', 'stroke-width': 1 }), dead = sv('ellipse', { cx: 262, cy: 192, rx: 10, ry: 30, fill: '#2f7ab8', stroke: '#cfe3ff', 'stroke-width': 1 });
  const jordan = sv('path', { d: 'M244 75C250 92 240 104 248 118C256 132 246 146 256 162', fill: 'none', stroke: '#3a8ad8', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
  const flow = sv('path', { d: 'M244 75C250 92 240 104 248 118C256 132 246 146 256 162', fill: 'none', stroke: '#e0f0ff', 'stroke-width': 1.4, 'stroke-dasharray': '3 9' });
  s.append(lake, dead, jordan, flow); put(s, `<ellipse cx="240" cy="52" rx="4" ry="7" fill="#fff" opacity=".25"/><ellipse cx="258" cy="182" rx="3" ry="10" fill="#fff" opacity=".2"/>`);
  if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; flow.setAttribute('stroke-dashoffset', (-t * 14).toFixed(1)); } }); }
  tx(s, 262, 54, 'See Gennesaret', 'sm', 'start'); tx(s, 262, 122, 'Jordan', 'sm', 'start'); tx(s, 276, 206, 'Totes Meer', 'sm', 'start');
  tx(s, 40, 120, 'Mittelmeer', 'b sm'); [[228, 22, 'GALILÄA'], [184, 120, 'SAMARIEN'], [164, 224, 'JUDÄA']].forEach(([x, y, n]) => { const t = tx(s, x, y, n, 'sm'); t.setAttribute('style', 'fill:#f2ead0;opacity:.75;letter-spacing:.12em;font-weight:700'); });
  put(s, `<g transform="translate(384 34)"><circle r="16" fill="#0c0640" opacity=".5"/><path d="M0 -14L4 0L0 14L-4 0Z" fill="#f2ead0"/><path d="M0 -14L4 0H-4Z" fill="#ff8a4c"/><text y="-17" text-anchor="middle" style="font:700 9px var(--f-display);fill:#f2ead0">N</text></g>`);
  const P = {};
  (o.orte || Object.keys(ORTE)).forEach(n => { const [x, y] = ORTE[n], g = sv('g', {}); g.innerHTML = `<circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y + 1.5}" r="5.5" fill="#000" opacity=".4"/>`; const d = sv('circle', { cx: x, cy: y, r: 5, fill: U('gold'), stroke: '#3a2a08', 'stroke-width': 1.2 }); g.append(d); const lab = tx(g, x - 9, y + 4, n, 'sm', 'end'); lab.setAttribute('style', 'fill:#fff;font-weight:700;paint-order:stroke;stroke:#0c0640;stroke-width:3px'); s.append(g); P[n] = { g, d, lab }; });
  put(s, `<rect x="326" y="210" width="58" height="20" rx="4" fill="#0c0640" opacity=".55"/><path d="M330 222h50" stroke="#f2ead0" stroke-width="2"/><path d="M330 218v8M380 218v8" stroke="#f2ead0" stroke-width="2"/>`); tx(s, 355, 218, '50 km', 'sm').setAttribute('style', 'fill:#f2ead0;font-size:9px');
  return { s, P };
}

/* ---------- Startbild Weihnachten: Nacht über Betlehem, der Stern zieht ---------- */
function heroWeihnacht(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Nacht über Betlehem: ein heller Stern zieht über die Häuser, darunter ein Stall mit warmem Licht');
  nightLand(ctx, s, 600, 300, 226, 3);
  const sg = brightStar(s, 0, 0, 1.4);
  [[40, 262, 44, 40], [88, 254, 36, 52], [128, 266, 50, 34], [430, 262, 40, 40], [474, 252, 52, 52], [530, 266, 44, 34]].forEach(([x, y, w, h]) => haus(s, x, y + 14, w, h, true));
  palme(s, 196, 274, .9); palme(s, 404, 276, .8);
  const lit = sv('ellipse', { cx: 300, cy: 262, rx: 90, ry: 44, fill: U('glow') }); s.append(lit);
  put(s, `<path d="M240 282V236L300 204L360 236V282Z" fill="${U('woodv')}" stroke="#3a2210" stroke-width="2" stroke-linejoin="round"/><path d="M236 238L300 200L364 238" stroke="#2a1608" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M276 282V244H324V282Z" fill="#ffcf6a" opacity=".9"/>`);
  crib(s, 300, 280, 0.42); sheep(s, 380, 284, .55, true);
  host.append(el('div', { class: 'sc-cap', text: 'Gott kommt den Menschen ganz nah.' }));
  const put2 = k => { const x = lerp(560, 300, k), y = lerp(40, 80, k) - 30 * Math.sin(Math.PI * k); sg.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); lit.setAttribute('opacity', (0.3 + 0.7 * k).toFixed(2)); };
  if (REDUCED) { put2(1); return; }
  ctx.add({ t: 0, tick(dt) { this.t += dt; const c = this.t % 12; put2(c < 7 ? ease(c / 7) : c < 10.5 ? 1 : 1 - (c - 10.5) / 1.5); } });
}
/* ================= Lernbereich 1: Gott offenbart sich – die Bibel als Heilige Schrift ================= */
/* Bibelseite mit Kopfzeile, Kapitelzahl und Versen; gibt die y-Lage jedes Verses zurück */
function bibelSeite(s, x, y, w, h, kopf, kap, v0, n) {
  put(s, `<rect x="${x + 4}" y="${y + 4}" width="${w}" height="${h}" fill="#000" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${U('parch')}"/><path d="M${x + 10} ${y + 20}H${x + w - 10}" stroke="#8a6a3a" stroke-width=".8"/>`);
  const t = tx(s, x + w / 2, y + 15, kopf, 'sm'); t.setAttribute('style', 'fill:#5a3a1a;font-weight:700;letter-spacing:.14em');
  const k = tx(s, x + 18, y + 44, kap, ''); k.setAttribute('style', 'fill:#8a1a24;font:700 22px var(--f-display)');
  const Y = {}, r = RND(v0);
  for (let i = 0; i < n; i++) { const yy = y + 34 + i * ((h - 44) / n), v = v0 + i; Y[v] = yy; const nt = tx(s, x + 38, yy + 4, v, 'sm', 'end'); nt.setAttribute('style', 'fill:#8a1a24;font-weight:700;font-size:8px');
    put(s, `<path d="M${x + 42} ${yy}h${((w - 56) * (0.75 + r() * 0.25)).toFixed(0)}M${x + 42} ${yy + 6}h${((w - 56) * (0.4 + r() * 0.5)).toFixed(0)}" stroke="#6b5434" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>`); }
  return Y;
}
/* Bücherregal; gibt die Buchrücken zurück */
function regal(s, x, y, w, reihen, seed, farben) { const r = RND(seed), B = [];
  for (let j = 0; j < reihen.length; j++) { const yy = y + j * 56; put(s, `<rect x="${x - 6}" y="${yy + 48}" width="${w + 12}" height="8" fill="${U('woodv')}"/>`); let xx = x;
    for (let i = 0; i < reihen[j]; i++) { const bw = (w - 4) / reihen[j], bh = 32 + r() * 14, c = farben(j, i); const b = put(s, `<rect x="${xx.toFixed(1)}" y="${(yy + 48 - bh).toFixed(1)}" width="${(bw - 0.8).toFixed(1)}" height="${bh.toFixed(1)}" fill="${c}"/><rect x="${xx.toFixed(1)}" y="${(yy + 48 - bh).toFixed(1)}" width="${(bw - 0.8).toFixed(1)}" height="${bh.toFixed(1)}" fill="${U('sheen')}" opacity=".5"/><path d="M${xx.toFixed(1)} ${(yy + 52 - bh).toFixed(1)}h${(bw - 0.8).toFixed(1)}M${xx.toFixed(1)} ${(yy + 44).toFixed(1)}h${(bw - 0.8).toFixed(1)}" stroke="${U('gold')}" stroke-width=".8"/>`); B.push({ b, j, i }); xx += bw; } }
  return B;
}
function heroBibel(host) {
  const ctx = heroCtx(host), s = board(host, 600, 300, 'Eine aufgeschlagene Bibel auf einem Lesepult im Licht, dahinter ein Bücherregal');
  buehne(s, 600, 300, .86);
  regal(s, 30, 40, 160, [22, 18, 20], 4, (j, i) => ['#7a2030', '#203a7a', '#2f5a3c', '#6a4a2a', '#4a2a6a'][(i * 7 + j * 3) % 5]);
  regal(s, 420, 40, 150, [20, 22, 17], 9, (j, i) => ['#7a2030', '#203a7a', '#2f5a3c', '#6a4a2a', '#4a2a6a'][(i * 5 + j) % 5]);
  put(s, `<circle cx="300" cy="150" r="130" fill="${U('glow')}" opacity=".45"/><path d="M270 258h60l-6 -90h-48Z" fill="${U('woodv')}"/><path d="M226 172h148l-14 -22H240Z" fill="${U('wood')}"/>`);
  bookO(s, 300, 118, 150, 52, 3);
  const pg = put(s, `<path d="M300 124C320 116 344 116 370 120V170C344 166 320 166 300 174Z" fill="${U('parch')}"/>`, { style: 'transform-origin:300px 150px' });
  put(s, `<path d="M296 124q-6 30 2 52" stroke="#8a1a24" stroke-width="3" fill="none"/>`);
  host.append(el('div', { class: 'sc-cap', text: 'Eine ganze Bibliothek in einem Buch.' }));
  if (REDUCED) return; ctx.add({ t: 0, tick(dt) { this.t += dt; const c = this.t % 6, k = c < 1.2 ? ease(c / 1.2) : 1; pg.setAttribute('transform', `translate(300 0) scale(${(1 - 2 * k).toFixed(3)} 1) translate(-300 0)`); pg.setAttribute('opacity', c > 4.5 ? (6 - c) / 1.5 : 1); } });
}