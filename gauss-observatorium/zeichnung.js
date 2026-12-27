// Kleine Zeichnungen zur Erklärung. Überall gleich: Erde blau, Magnet orange, eigene Messwerte weiß auf gelber Linie, Grün für Geschafftes.
const ERDE = '#8cc8ff', MAGNET = '#ffa07f'; const RAND = '#4a62ab', INK = '#f4f7ff', LEISE = '#c9d5f7';
const zahl = (x, n) => x.toFixed(n).replace('.', ',');
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o.replace(/ ?fill="([^"]+)"/, ' style="fill:$1"')}>${s}</text>`;
const pfeil = (x1, y1, x2, y2, f, b = 5) => { const L = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / L, s = (y2 - y1) / L, k = b * 2.3, q = b * 1.7, bx = x2 - c * k, by = y2 - s * k; return `<path d="M${x1} ${y1}L${(bx + c).toFixed(1)} ${(by + s).toFixed(1)}" stroke="${f}" stroke-width="${b}"/><path d="M${x2} ${y2}L${(bx - s * q).toFixed(1)} ${(by + c * q).toFixed(1)}L${(bx + s * q).toFixed(1)} ${(by - c * q).toFixed(1)}Z" fill="${f}"/>`; };
const svg = (h, l, s) => `<svg class="zei" viewBox="0 0 334 ${h}" role="img" aria-label="${l}">${s}</svg>`;

// Versuch 1: der gemessene Winkel auf Kästchenpapier, im richtigen Maßstab: so viele Kästchen nach Norden, eines zur Seite
export function kaestchen(v, winkel) {
  const n = Math.round(v), x = 8, k = 316 / n, y = 62, X = x + n * k; let g = ''; for (let i = 0; i <= n; i++) g += `M${(x + i * k).toFixed(1)} ${y - 2 * k}V${y}`; for (let i = 0; i <= 2; i++) g += `M${x} ${(y - i * k).toFixed(1)}H${X.toFixed(1)}`;
  return svg(96, `Auf Kästchenpapier zeigt die Nadel ${n} Kästchen nach Norden und 1 Kästchen zur Seite`,
    `<path d="${g}" stroke="${RAND}" stroke-width="1" fill="none"/>` + pfeil(x, y, X, y, ERDE, 4) + pfeil(X, y, X, y - k - 1, MAGNET, 3.6)
    + `<path d="M${x} ${y}L${X.toFixed(1)} ${(y - k).toFixed(1)}" stroke="${INK}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`
    + t(x, 22, `Nadel, um ${winkel}° gedreht`, `fill="${INK}"`) + t(X + 4, 22, 'Magnet: 1', `text-anchor="end" fill="${MAGNET}"`) + t(x, 86, `Erde: ${n}`, `fill="${ERDE}"`) + t(X + 4, 86, 'nach Norden', `text-anchor="end" fill="${LEISE}"`));
}
// Versuch 2: starker Magnet in schwachem Feld und umgekehrt schwingen gleich schnell
export function schwingen() {
  const teil = (x, felder, dick, deck) => { let s = ''; for (let i = 0; i < felder; i++) { const u = x + (i - (felder - 1) / 2) * (felder > 3 ? 23 : 46); s += pfeil(u, 104, u, 8, ERDE, dick); }
    return s + `<g transform="translate(${x} 58)"><g class="pendel"><rect x="-8.5" y="-39" width="17" height="78" rx="3" fill="#0d1a3a"/><rect x="-8.5" y="-39" width="17" height="78" rx="3" fill="${MAGNET}" fill-opacity="${deck}" stroke="${MAGNET}" stroke-width="2"/></g><circle r="3.4" fill="${INK}"/></g>`; };
  const L = (x, a, b) => t(x, 126, a, `text-anchor="middle" fill="${MAGNET}"`) + t(x, 143, b, `text-anchor="middle" fill="${ERDE}"`);
  return svg(150, 'Ein starker Magnet in einem schwachen Erdfeld schwingt genauso schnell wie ein schwacher Magnet in einem starken Erdfeld.',
    teil(60, 2, 2.4, 1) + teil(268, 5, 5, .22) + L(60, 'starker Magnet', 'schwache Erde') + L(268, 'schwacher Magnet', 'starke Erde') + t(155, 52, 'schwingen', `text-anchor="middle" fill="${INK}"`) + t(155, 71, 'gleich schnell', `text-anchor="middle" fill="${INK}"`));
}
// Ergebnis: eigener Wert neben Gauß und heute
export function vergleich(B) {
  const z = [['dein Ergebnis', B, 1], ['Gauß, Juli 1834', 17.7, .55], ['Göttingen heute', 19.3, .55]], x = 126, m = 160 / 20;
  return svg(94, `Dein Ergebnis ${zahl(B, 1)}, Gauß 17,7, heute 19,3 Mikrotesla`, z.map(([n, w, o], i) => t(x - 9, 22 + i * 31, n, `text-anchor="end" fill="${i ? LEISE : INK}"`) + `<rect x="${x}" y="${5 + i * 31}" width="${(w * m).toFixed(1)}" height="24" rx="3" fill="${ERDE}" fill-opacity="${o}"/>` + t(x + w * m + 7, 23 + i * 31, zahl(w, 1), `fill="${INK}"`)).join(''));
}
// Neben dem Ergebnis: das ganze Feld zeigt steil in den Boden, gemessen ist nur sein waagrechter Teil
export function schraeg() {
  const x = 14, y = 26, w = 42, h = 99, X = x + w, Y = y + h;
  return `<svg class="zei schraeg" viewBox="0 0 118 134" role="img" aria-label="Das ganze Erdfeld zeigt steil in den Boden, sein waagrechter Teil dreht die Kompassnadel"><rect x="0" y="${y + 7}" width="118" height="${134 - y - 7}" rx="6" fill="#22315f"/><path d="M${X} ${y}V${Y}" stroke="${LEISE}" stroke-width="1.4" stroke-dasharray="4 4"/>`
    + pfeil(x, y, X, Y, '#7f93cf', 4) + pfeil(x, y, X + 2, y, ERDE, 5.5) + `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>` + t(0, 13, 'waagrecht', `fill="${ERDE}"`) + t(62, 78, 'ganzes', `fill="${LEISE}"`) + t(62, 96, 'Feld', `fill="${LEISE}"`) + '</svg>';
}
