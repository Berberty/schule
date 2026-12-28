// Aus was die drei Bilder bestehen: Punkte auf (und in) Mensch, Boden, Baum, Erde und Sonne. Der Mensch ist eine Figur aus weich verschmolzenen Rundkegeln, alles selbst gerechnet.
import { LAND } from './land.js';
const { sin, cos, sqrt, hypot, min, max, PI, acos, exp } = Math;
let q = 7; const z = () => { q = q + 0x6D2B79F5 | 0; let t = Math.imul(q ^ q >>> 15, 1 | q); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, paar = () => z() * 2 - 1;
const richtung = () => { const y = paar(), a = z() * 6.2832, r = sqrt(1 - y * y); return [r * cos(a), y, r * sin(a)]; };

// ---------- Mensch: Maße in Metern, Füße bei 0 ----------
const s = (a, b, r, t) => [a, b, r, t], S2 = (a, b, r, t) => [s(a, b, r, t), s([-a[0], a[1], a[2]], [-b[0], b[1], b[2]], r, t)];
const TEILE = [s([0, 1.64, .012], [0, 1.6, .02], .098, .078), s([0, 1.56, .035], [0, 1.545, .045], .055, .045), s([0, 1.625, .102], [0, 1.597, .118], .008, .013), s([-.079, 1.625, .012], [-.081, 1.597, .01], .014, .01), s([.079, 1.625, .012], [.081, 1.597, .01], .014, .01), s([0, 1.5, -.012], [0, 1.4, -.02], .054, .062), s([-.125, 1.37, -.02], [.125, 1.37, -.02], .07, .07), s([-.075, 1.27, 0], [.075, 1.27, 0], .102, .102), s([-.062, 1.17, 0], [.062, 1.17, 0], .098, .098), s([-.056, 1.07, .002], [.056, 1.07, .002], .096, .096), s([-.068, .97, -.006], [.068, .97, -.006], .102, .102),
  ...S2([.175, 1.375, -.02], [.255, 1.1, -.03], .056, .042), ...S2([.255, 1.1, -.03], [.296, .86, .03], .042, .028), ...S2([.3, .84, .035], [.303, .785, .045], .034, .032), ...S2([.286, .83, .06], [.279, .765, .078], .014, .0095), ...[0, 1, 2, 3].flatMap(i => S2([.305 + (i === 0 || i === 3 ? 0 : .003), .78, .066 - i * .017], [.3, .7 + (i === 3 ? .018 : i === 0 ? .008 : 0), .07 - i * .016], .0105, .0075)),
  ...S2([.09, .92, -.005], [.112, .5, .012], .092, .056), ...S2([.112, .5, .012], [.12, .09, -.022], .056, .036), ...S2([.12, .37, -.018], [.12, .28, -.022], .054, .048), ...S2([.12, .045, -.035], [.135, .032, .13], .042, .03)];
function abstand(x, y, w) {
  let d = 9; for (const [a, b, r, t] of TEILE) { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = w - a[2], h = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))), e = hypot(px - h * bx, py - h * by, pz - h * bz) - r - h * (t - r), k = r > .09 ? .1 : min(.05, r * .75), m = max(k - Math.abs(d - e), 0) / k; d = min(d, e) - m * m * k * .25; } return d;
}
const neigung = (x, y, w) => { const e = .002, a = abstand(x + e, y, w) - abstand(x - e, y, w), b = abstand(x, y + e, w) - abstand(x, y - e, w), c = abstand(x, y, w + e) - abstand(x, y, w - e), l = hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
function* haut(n, ab = 0) { for (let i = 0; i < n;) { let x = paar() * (ab ? .12 : .37), y = ab + z() * (1.76 - ab), w = paar() * .2, d = abstand(x, y, w); if (Math.abs(d) > .03) continue; let N; for (let j = 0; j < 3; j++) { N = neigung(x, y, w); d = abstand(x, y, w); x -= N[0] * d; y -= N[1] * d; w -= N[2] * d; } if (Math.abs(abstand(x, y, w)) > .0015) continue; i++; yield [x, y, w, N]; } }

// ---------- Sammeln: Ort, Senkrechte, Farbe, vier Zufallszahlen, Mitte des Bruchstücks mit Zufall, Art (0 fest, 1 Luft, 2 Körper) ----------
class Haufen {
  constructor() { this.p = []; this.n = []; this.f = []; this.z = []; this.c = []; this.a = []; }
  dazu(p, n, f, c = [0, 0, 0, .5], a = 0) { const h = .9 + z() * .2; this.p.push(...p); this.n.push(...n); this.f.push(f[0] * h, f[1] * h, f[2] * h); this.z.push(z(), z(), z(), z()); this.c.push(...c); this.a.push(a); }
}
const naechste = (stuecke, p) => { let b, m = 1e9; for (const s of stuecke) { const d = (s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2 + (s[2] - p[2]) ** 2; if (d < m) { m = d; b = s; } } return b; };
const huegel = (x, w) => -.018 * (x * x + w * w) + .03 * sin(x * 2.1 + 1) * cos(w * 1.7);
const schatten = (x, w, f) => { const k = 1 - .72 * exp(-(((x + .28) / .55) ** 2 + ((w + .3) / .42) ** 2)) - .6 * exp(-(((x + 2.5) / 1.15) ** 2 + ((w + 2.1) / .95) ** 2)); return f.map(v => v * max(.2, k)); };
export function mensch() {
  const h = new Haufen(), G = 1.9, ST = []; for (let i = 0; i < 46; i++) { const r = 4.3 * sqrt(z()), a = z() * 6.283; ST.push([r * cos(a), -.35, r * sin(a), z()]); }      // Figur 1,75 m = 3,3 Einheiten
  for (let [x, y, w, N] of [...haut(62000), ...haut(26000, 1.5)]) {                                      // Haut, Haar, T-Shirt, Hose, Schuhe: Farbe nach der Stelle, Stoff und Haar liegen etwas auf
    const a = Math.abs(x), arm = a > .165 + max(0, 1.37 - y) * .09 && y < 1.41 && y > .69 && (a > .19 || y > 1), haar = y > 1.53 && (y > 1.668 + (w - .012) * .32 || w < -.012 && y > 1.545 && a < .1) && !(a > .074 && y < 1.64), auge = N[2] > .4 && y > 1.5 && hypot(a - .033, y - 1.627) < .0085, braue = N[2] > .4 && Math.abs(y - 1.646) < .0035 && a > .018 && a < .05, mund = N[2] > .4 && Math.abs(y - 1.551 - a * a * 9) < .0035 && a < .024;
    let f = [.8, .5, .35], d = 0; if (haar) { f = [.15, .085, .045]; d = .013; } else if (auge) f = [.05, .035, .03]; else if (braue) f = [.2, .12, .07]; else if (mund) f = [.58, .25, .2]; else if (y < .085) { f = y < .018 ? [.75, .75, .72] : [.1, .1, .12]; d = .008; } else if (y < .985 && !arm) { f = [.1, .15, .27]; d = .012; } else if (y < 1.435 && (!arm || y > 1.19)) { f = [.6, .13, .1]; d = .012; }
    h.dazu([(x + N[0] * d) * G, (y + N[1] * d) * G, (w + N[2] * d) * G], N, f, [0, .95 * G, 0, .5], y > 1.5 ? 3 : 2);
  }
  for (let i = 0; i < 34000; i++) { const r = 4.3 * sqrt(z()), a = z() * 6.283, x = r * cos(a), w = r * sin(a), p = [x, huegel(x, w) - .03 + z() * .05, w]; h.dazu(p, [paar() * .3, 1, paar() * .3], schatten(x, w, z() < .12 ? [.36, .44, .13] : [.15, .32 + z() * .08, .09]), naechste(ST, p)); }
  for (let i = 0; i < 26000; i++) { const rand = z() < .6, r = rand ? 4.3 : 4.3 * sqrt(z()), a = z() * 6.283, x = r * cos(a), w = r * sin(a), t = z(), p = [x * (1 - t * .16), huegel(x, w) - .04 - t * .75, w * (1 - t * .16)]; h.dazu(p, [cos(a), .1, sin(a)], t < .3 ? [.3, .19, .1] : [.36, .32, .29], naechste(ST, p)); }
  const B = [-1.95, 0, -1.5, .8], y0 = huegel(B[0], B[2]);                      // Baum
  for (let i = 0; i < 3500; i++) { const t = z(), a = z() * 6.283, r = .15 - t * .07 + .1 * exp(-t * 14); h.dazu([B[0] + r * cos(a) + .06 * sin(t * 4), y0 + t * 2.2, B[2] + r * sin(a)], [cos(a), 0, sin(a)], [.3, .2, .12], B); }
  const K = [[0, 3.1, 0, .85], [-.6, 2.6, .1, .62], [.62, 2.65, .1, .66], [.1, 2.55, .6, .6], [-.1, 2.6, -.6, .6], [.25, 3.6, .1, .55]];
  for (let i = 0; i < 20000; i++) { const k = K[z() * 6 | 0], d = richtung(), r = k[3] * (.8 + .25 * z()); h.dazu([B[0] + k[0] + d[0] * r, y0 + k[1] + d[1] * r * .85, B[2] + k[2] + d[2] * r], d, [.16 + z() * .1, .38 + z() * .14, .1], B); }
  for (let i = 0; i < 1300; i++) { const r = 4 * sqrt(z()), a = z() * 6.283; h.dazu([r * cos(a), z() * 4.4, r * sin(a)], [0, 1, 0], [.55, .7, .95], [0, 0, 0, z()], 1); }
  return h;
}
// Landkarte. Fidschi ist ausgelassen: Es liegt beiderseits der Datumsgrenze und gäbe einen Strich um die Erde.
const karte = () => { const c = document.createElement('canvas'); c.width = 720; c.height = 360; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.beginPath(); for (const l of LAND.split(';')) { let a = 0, b = 0; const u = l.split(',').map(s => { const [dx, dy] = s.split(' ').map(Number); return [a += dx, b += dy]; }), spanne = k => max(...u.map(p => p[k])) - min(...u.map(p => p[k])); if (spanne(0) > 600 && spanne(1) < 20) continue; u.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] + 360, 180 - p[1])); g.closePath(); } g.fill('evenodd'); const d = g.getImageData(0, 0, 720, 360).data; return (la, lo) => d[(min(359, (90 - la) * 2 | 0) * 720 + ((lo + 540) % 360 * 2 | 0)) * 4 + 3] > 120; };
export function erde(R = 1.7) {
  const h = new Haufen(), land = karte(), ST = []; for (let i = 0; i < 60; i++) { const d = richtung(), r = R * (.35 + .6 * z()); ST.push([d[0] * r, d[1] * r, d[2] * r, z()]); }
  for (let i = 0; i < 74000; i++) { const d = richtung(), la = 90 - acos(d[1]) * 180 / PI, lo = Math.atan2(d[0], d[2]) * 180 / PI, l = land(la, lo), b = Math.abs(la), eis = b > 74 || la < -64 && l, wueste = l && b > 14 && b < 32 && z() < .75, p = d.map(v => v * R); h.dazu(p, d, eis ? [.86, .9, .95] : wueste ? [.68, .54, .3] : l ? b > 52 ? [.3, .4, .24] : [.2, .42, .16] : [.05, .19, .42], naechste(ST, p)); }
  for (let i = 0; i < 26000; i++) { const d = richtung(), r = Math.cbrt(z()) * .94, p = d.map(v => v * R * r); h.dazu(p, d, r < .2 ? [1.5, 1.2, .7] : r < .55 ? [1.4, .72, .2] : r < .9 ? [.85, .3, .1] : [.35, .28, .24], naechste(ST, p)); }
  for (let i = 0; i < 2600; i++) { const d = richtung(); h.dazu(d.map(v => v * R * (1.02 + .05 * z() * z())), d, [.5, .72, 1], [0, 0, 0, z()], 1); }
  return h;
}
export function sonne(R = 1.7) {
  const h = new Haufen(); for (let i = 0; i < 80000; i++) { const d = richtung(), aussen = i < 48000, r = aussen ? 1 : Math.cbrt(z()), k = sin(d[0] * 17 + 2 * sin(d[1] * 13)) * sin(d[1] * 19 + 2 * sin(d[2] * 11)) * sin(d[2] * 15), w = aussen ? .82 + .3 * k : 1.1; h.dazu(d.map(v => v * R * r), d, [1.5 * w, (aussen ? .82 : 1.15) * w, (aussen ? .22 : .6) * w], [0, 0, 0, z()]); }
  return h;
}
