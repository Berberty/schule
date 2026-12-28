// Kleiner Film zur Erklärung (Canvas 2D): Vermutung und Ergebnis, Anregen, Verdoppeln, schräges Licht, Strahl. Jedes Bild folgt allein aus Szene und Zeit. Zuletzt entzündet ein Strahl den Namen, Wort für Wort, und das Bild bleibt stehen.
const { min, max, abs, sin, cos, exp, floor, sqrt, PI } = Math, glatt = (x, a = 0, b = 1) => { const u = max(0, min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); }, zufall = i => { const s = sin(i * 127.1 + 11.7) * 43758.5453; return s - floor(s); };
import { mondbild } from './mond.js';
const ROT = '#ff4a4a', GRUEN = '#3fe07a', SP = 5, RE = 7;
export const DAUER = [3.6, 4.2, 7.4, 5.2, 4.2, 8], NAME = [['Light', 'Licht'], ['Amplification by', 'Verstärkung durch'], ['Stimulated', 'ausgelöste'], ['Emission of', 'Aussendung von'], ['Radiation', 'Strahlung']];
export class Film {
  constructor(cv, kurven, sag, ab = 0) { this.cv = cv; this.c = cv.getContext('2d'); this.kurven = kurven; this.sag = sag; this.atome = [...Array(SP * RE)].map((_, i) => ({ s: i % SP, r: floor(i / SP), x: (zufall(i) - .5) * .09, y: (zufall(i + 50) - .5) * .05, an: zufall(i + 7) < .74, wann: .5 + zufall(i + 90) * 2.3 })); this.geh(ab); }
  geh(n) { this.n = n; this.t = 0; this.sag(n); }
  schritt(dt) { this.t += dt; if (this.n < DAUER.length && this.t > DAUER[this.n]) this.geh(this.n + 1); }
  male() {
    const cv = this.cv, w = cv.clientWidth, h = cv.clientHeight, k = min(2.5, devicePixelRatio || 1), c = this.c; if (!w) return; if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, w, h); c.lineCap = c.lineJoin = 'round'; Object.assign(this, { w, h, m: w / 2 }); c.globalAlpha = glatt(this.t, 0, .3); [this.vergleich, this.anregen, this.zwilling, this.lawine, this.schraeg, this.strahl, this.name][this.n].call(this, this.t); c.globalAlpha = 1;
  }
  linie(p, f, d) { const c = this.c; c.strokeStyle = f; c.lineWidth = d; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
  welle(x, y, dx, dy, f, a = 1, l = 30, g = 1) {                                       // kurzer Wellenzug, Mitte bei x, y
    if (a <= .01) return; const c = this.c, alt = c.globalAlpha, p = []; for (let i = -28; i <= 28; i++) { const u = i / 28, q = 5.5 * g * exp(-u * u * 2.6) * sin(u * 9); p.push([x + dx * u * l / 2 - dy * q, y + dy * u * l / 2 + dx * q]); }
    c.globalAlpha = alt * a * .28; this.linie(p, f, 7 * sqrt(g)); c.globalAlpha = alt * a; this.linie(p, f, 2.6 * sqrt(g)); c.globalAlpha = alt;
  }
  atom(x, y, r, an) {                                                           // an: 0 ruht (blau) bis 1 angeregt (golden)
    const c = this.c; if (an > .05) { const g = c.createRadialGradient(x, y, r * .6, x, y, r * 2.1); g.addColorStop(0, `rgba(255,184,52,${.55 * an})`); g.addColorStop(1, 'rgba(255,184,52,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.1, 0, 2 * PI); c.fill(); }
    const m = (a, b) => Math.round(a + (b - a) * an); c.fillStyle = `rgb(${m(104, 255)},${m(124, 184)},${m(190, 52)})`; c.beginPath(); c.arc(x, y, r, 0, 2 * PI); c.fill(); c.fillStyle = '#ffffff90'; c.beginPath(); c.arc(x - r * .3, y - r * .35, r * .24, 0, 2 * PI); c.fill();
  }
  // Vermutung blass, das Ergebnis zeichnet sich darüber
  vergleich(t) {
    const { w, h, kurven: [v, e] } = this, b = min(w * .74, h * 1.35), x0 = (w - b) / 2, y0 = h * .88, H = h * .74, P = ([L, y]) => [x0 + L * b, y0 - min(1, y / 48) * H], bis = (k, u) => { const L = k.at(-1)[0] * u, p = []; for (let i = 0; i < k.length; i++) { if (k[i][0] <= L) p.push(P(k[i])); else { const a = k[i - 1], q = (L - a[0]) / (k[i][0] - a[0]); p.push(P([L, a[1] + (k[i][1] - a[1]) * q])); break; } } return p; };
    this.linie([[x0, y0 - H - 8], [x0, y0], [x0 + b + 6, y0]], '#7f95cf', 2); if (v) this.linie(bis(v, 1), '#a9bae8aa', 4); const p = bis(e, max(.001, glatt(t, .5, 2.6))); if (p.length > 1) this.linie(p, '#7ff0a8', 6); const q = p.at(-1), c = this.c; c.fillStyle = '#fff'; c.beginPath(); c.arc(q[0], q[1], 6, 0, 2 * PI); c.fill();
  }
  masse() { const { w, h, m } = this, H = h * .6, B = min(h * .6, w * .5); return { x: m - B / 2, y: h * .32, B, H, r: min(B / 13, H / 19) }; }
  ort(a) { const g = this.masse(); return [g.x + g.B * ((a.s + .5) / SP + a.x), g.y + g.H * ((a.r + .5) / RE + a.y)]; }
  rubin(an, spiegel = 0, glut = 0) {
    const c = this.c, g = this.masse(); c.fillStyle = '#8f1440'; c.beginPath(); c.roundRect(g.x, g.y, g.B, g.H, 9); c.fill(); if (glut) { c.fillStyle = `rgba(255,60,70,${glut * .5})`; c.fill(); } c.strokeStyle = '#ee5a90'; c.lineWidth = 1.6; c.stroke();
    if (spiegel) { const d = (1 - glatt(spiegel)) * this.w * .6, l = g.B * .56; this.linie([[this.m - l + d, g.y + g.H + 12], [this.m + l + d, g.y + g.H + 12]], '#e6eeff', 7); c.setLineDash([9, 8]); this.linie([[this.m - l - d, g.y - 12], [this.m + l - d, g.y - 12]], '#e6eeff', 5); c.setLineDash([]); }
    for (const a of this.atome) { const [x, y] = this.ort(a); this.atom(x, y, g.r, an(a)); }
  }
  anregen(t) {
    const g = this.masse(); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = this.m + s * (g.B / 2 + 30), y = g.y + g.H * (i + .5) / 6, c = this.c; c.fillStyle = '#fffbe6'; c.shadowColor = '#fff6c8'; c.shadowBlur = 16 * glatt(t, .1, .5); c.beginPath(); c.arc(x, y, 8, 0, 2 * PI); c.fill(); c.shadowBlur = 0; }
    this.rubin(a => a.an ? glatt(t, a.wann, a.wann + .2) : 0); for (const a of this.atome) if (a.an) { const u = (t - a.wann + .45) / .45; if (u > 0 && u < 1) { const [x, y] = this.ort(a), s = x < this.m ? -1 : 1, x0 = this.m + s * (g.B / 2 + 30); this.welle(x0 + (x - x0) * u, y, -s, 0, GRUEN, min(1, u * 5)); } }
  }
  // Ein einzelnes Atom, groß: grünes Licht regt an, rotes kommt, zwei rote fliegen im gleichen Takt weiter und bleiben zum Ansehen stehen
  zwilling(t) {
    const { w, h, m, c } = this, y = h * .6, r = min(24, h * .085), l = h * .34, g = min(2.6, h / 110), A = 1.3, B = 3.5; c.fillStyle = '#4a0917'; c.beginPath(); c.roundRect(0, 0, w, h, 12); c.fill();
    if (t < A) { const u = max(0, t - .1) / (A - .1); this.welle(m - (1 - u) * min(w * .48, 220) - 4, y, 1, 0, GRUEN, min(1, u * 5) * (1 - glatt(u, .9, 1)), l, g); }
    const auf = glatt(t, 2.1, B), blitz = t > B ? exp(-(t - B) * 3) : 0; if (t > 2.1 && t < B) this.welle(m, h + l * .4 - (h + l * .4 - y) * ((t - 2.1) / (B - 2.1)), 0, -1, '#ff6a6a', auf ? 1 : 0, l, g);
    if (blitz) { const v = c.createRadialGradient(m, y, 0, m, y, r * 5); v.addColorStop(0, `rgba(255,150,130,${.8 * blitz})`); v.addColorStop(1, 'rgba(255,90,80,0)'); c.fillStyle = v; c.beginPath(); c.arc(m, y, r * 5, 0, 2 * PI); c.fill(); }
    if (t > B) { const u = 1 - exp(-(t - B) * 1.9), Y = y - u * (y - l * .56 - 2), d = min(30, w * .09) * glatt(t, B, B + .5), k = glatt(t, B + 1.3, B + 1.9), alt = c.globalAlpha; for (const s of [-1, 1]) this.welle(m + s * d, Y, 0, -1, '#ff6a6a', 1, l, g); c.globalAlpha = alt * k; for (const u of [.163, -.163]) this.linie([[m - d - 24, Y - u * l / 2], [m + d + 30, Y - u * l / 2]], '#fff', 1.5); c.fillStyle = '#fff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = "600 19px 'Barlow Condensed', 'Arial Narrow', sans-serif"; c.fillText('gleicher Takt', m + d + 38, Y); c.globalAlpha = alt; }
    this.atom(m, y, r, glatt(t, A, A + .25) * (1 - glatt(t, B, B + .3)));
  }
  // Ein Lichtteilchen steigt auf, an jedem angeregten Atom wird es doppelt: 1, 2, 4, 8
  lawine(t) {
    const { w, h, m, c } = this, b = min(w * .9, h * 1.2), X = (n, j) => m + (j - (n - 1) / 2) * b / n, Y = i => h * (.8 - i * .27), T = i => .9 + i * 1.05, r = min(12, h * .04); c.fillStyle = '#4a0917'; c.beginPath(); c.roundRect(m - w / 2, 0, w, h, 12); c.fill();
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2 ** i; j++) this.atom(X(2 ** i, j), Y(i), r * (1 + .35 * glatt(t, T(i) - .08, T(i)) * (1 - glatt(t, T(i), T(i) + .35))), 1 - glatt(t, T(i), T(i) + .3));
    let i = 0; while (i < 3 && t >= T(i)) i++; const n = 2 ** i, y = i ? Y(i - 1) - (t - T(i - 1)) / 1.05 * h * .27 : Y(0) + (T(0) - t) / 1.05 * h * .27, u = i ? glatt(t, T(i - 1), T(i - 1) + .5) : 1; if (i) { c.strokeStyle = '#ffffffc0'; c.lineWidth = 1.4; const l = min(36, h * .13); for (const q of [.163, -.163]) { c.beginPath(); c.moveTo(X(n, 0) - 18, y - q * l / 2); c.lineTo(X(n, n - 1) + 18, y - q * l / 2); c.stroke(); } } for (let j = 0; j < n; j++) { const v = i ? X(n / 2, floor(j / 2)) : m; this.welle(v + (X(n, j) - v) * u, y, 0, -1, '#ff6a6a', 1, min(36, h * .13)); }
  }
  schraege(t, von, bis, takt) { const g = this.masse(); for (let i = floor((t - 1.4) / takt); i <= t / takt; i++) { const t0 = i * takt; if (t0 < von || t0 > bis) continue; const u = t - t0, a = this.atome[floor(zufall(i + 300) * SP * RE)], [x, y] = this.ort(a), s = i % 2 ? 1 : -1, e = (zufall(i + 400) - .5) * 1.3, dx = s * cos(e), dy = sin(e), l = u * this.h * .62; this.welle(x + dx * l, y + dy * l, dx, dy, ROT, min(1, u * 6) * (1 - glatt(u, .75, 1.3))); } return g; }
  pendel(t, zahl) { const g = this.masse(), L = g.H + 8, tempo = L / .62; for (let i = 0; i < zahl; i++) { const q = ((t * tempo + i * 61.8) % (2 * L)), auf = q < L, y = g.y + g.H + 4 - (auf ? q : 2 * L - q); this.welle(this.m + (i ? (zufall(i + 600) - .5) * g.B * .62 : 0), y, 0, auf ? -1 : 1, '#ff7070', 1, 28); } }
  gleichlauf(t, g) {                                                            // viele Wellen Berg an Berg, Linien verbinden die Berge
    const c = this.c, n = 5, L = g.H / 5.5, A = min(6, g.B * .035), y0 = g.y + g.H, y1 = this.h * .17, ph = t * 7, ab = g.B * .125; c.strokeStyle = '#ffffffb0'; c.lineWidth = 1.3; for (let k = Math.ceil((-ph) / (2 * PI)); ; k++) { const y = y0 - (ph + 2 * PI * k) / (2 * PI) * L; if (y > y0) continue; if (y < y1) break; c.beginPath(); c.moveTo(this.m - ab * 2.7, y); c.lineTo(this.m + ab * 2.7 + A, y); c.stroke(); }
    for (let i = 0; i < n; i++) { const x = this.m + (i - (n - 1) / 2) * ab, p = []; for (let y = y0; y >= y1; y -= 2) p.push([x + A * cos((y0 - y) / L * 2 * PI - ph), y]); this.linie(p, 'rgba(255,60,60,.35)', 6); this.linie(p, '#ffd2cc', 2.2); }
  }
  schraeg(t) { this.rubin(a => +a.an, min(1, .01 + t / .8)); this.schraege(t, .9, 3.2, .26); }
  strahl(t) {
    const g = this.masse(), c = this.c, s = glatt(t, 2, 3.4), y = this.h * .13, r = this.h * .085;
    if (s) { const oben = y + r * .5, unten = g.y - 12; const v = c.createLinearGradient(this.m - g.B * .34, 0, this.m + g.B * .34, 0); for (const [o, f] of [[0, 'rgba(255,40,50,0)'], [.25, `rgba(255,50,56,${.6 * s})`], [.42, `rgba(255,120,110,${.95 * s})`], [.5, `rgba(255,240,235,${s})`], [.58, `rgba(255,120,110,${.95 * s})`], [.75, `rgba(255,50,56,${.6 * s})`], [1, 'rgba(255,40,50,0)']]) v.addColorStop(o, f); c.fillStyle = v; c.fillRect(this.m - g.B * .34, oben, g.B * .68, unten - oben); }
    this.rubin(a => a.an ? 1 - .55 * s * (.5 + .5 * sin(t * 5 + a.s * 2.1 + a.r * 1.7)) : .3 * s * (.5 + .5 * sin(t * 4 + a.r * 2.3)), 1, s); this.schraege(t, 0, 1e9, .55); const alt = c.globalAlpha; c.globalAlpha = alt * (1 - s); this.pendel(t, min(9, floor(2 ** (t / .62)))); c.globalAlpha = alt * s; this.gleichlauf(t, g); c.globalAlpha = alt;
    c.drawImage(mondbild(), this.m - r, y - r, 2 * r, 2 * r); if (s) { const v = c.createRadialGradient(this.m, y + r * .5, 0, this.m, y + r * .5, r * 1.3); v.addColorStop(0, `rgba(255,210,200,${s})`); v.addColorStop(.3, `rgba(255,80,76,${.6 * s})`); v.addColorStop(1, 'rgba(255,40,50,0)'); c.fillStyle = v; c.fillRect(this.m - r * 2, y - r, r * 4, r * 3); }
  }
  // Ein roter Strahl läuft herunter und entzündet die fünf Anfangsbuchstaben
  name(t) {
    const { w, h, c } = this, Z = h / 5, b = min(w, 470), x = (w - b) / 2 + 8, gr = min(Z * .86, 58), kl = min(Z * .5, 30, b / 12.5), T = i => .5 + i * .75, y = i => Z * (i + .5), u = max(0, min(1, (t - .1) / (T(4) - .1))) * h; c.textBaseline = 'alphabetic';
    const F = "'Barlow Condensed', 'Arial Narrow', sans-serif"; this.linie([[x, 0], [x, u]], 'rgba(255,60,66,.35)', 9); this.linie([[x, 0], [x, u]], '#ffb0a8', 2.5);
    NAME.forEach(([en, de], i) => { const a = glatt(t, T(i), T(i) + .35), glut = a * (1 - glatt(t, T(i) + .3, T(i) + 1.4)), g = y(i) + gr * .36; c.textAlign = 'left'; c.font = `700 ${gr}px ${F}`; c.fillStyle = `rgb(${Math.round(51 + 204 * a)},${Math.round(71 + 126 * a)},${Math.round(138 - 92 * a)})`; c.shadowColor = '#ff4a4a'; c.shadowBlur = 26 * glut; c.fillText(en[0], x + 18, g); c.shadowBlur = 0; const q = c.measureText(en[0]).width, alt = c.globalAlpha; c.globalAlpha = alt * a; c.fillStyle = '#fff'; c.font = `600 ${kl}px ${F}`; c.fillText(en.slice(1), x + 20 + q, g); c.textAlign = 'right'; c.fillStyle = '#a9bae8'; c.font = `500 ${kl * .72}px ${F}`; c.fillText(de, x + b - 14, g); c.globalAlpha = alt; });
  }
}
