// Gerechnete Gemälde: erst eine erfundene Landschaft als Vorlage, darüber einige tausend Pinselstriche. Sechs erfundene Malweisen, das Motiv ist bei allen gleich verteilt.
// Keine fremden Bilder, keine nachgeahmten Künstler. Ein Bild entsteht in kleinen Häppchen (arbeite), damit nichts stockt und man beim Malen zusehen kann.
const { min, max, sin, cos, PI, atan2, hypot } = Math, klemm = (x, a = 0, b = 1) => min(b, max(a, x));
export const W = 620, H = 508;
const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let m = Math.imul(s ^ s >>> 15, 1 | s); m = m + Math.imul(m ^ m >>> 7, 61 | m) ^ m; return ((m ^ m >>> 14) >>> 0) / 4294967296; };
const rausch = k => { const h = (x, y) => { const v = sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); }; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; }; };
// ---------- Tageszeiten: Himmel oben, Himmel unten, ferne Berge, Hügel, Wiese, Wasser, Sonne ----------
const ZEIT = [
  ['#4f86c6', '#cfe3ef', '#7d97b8', '#6f9a6a', '#a9b95a', '#5f93b8', '#fff3c4'], ['#3c4f8f', '#f4b27a', '#6a5c8c', '#6b6a62', '#a5874f', '#7c7ba8', '#ffd98a'], ['#8fb3c9', '#f6e3c5', '#9db0bd', '#8aa588', '#cdbf7a', '#8fb2b9', '#fff6dc'],
  ['#2f3f73', '#8d7fb0', '#434a7c', '#3c5a63', '#58724f', '#3e5688', '#f3ead0'], ['#7fa6a8', '#e8d3a8', '#8b8f9f', '#9a8a4a', '#d09a3c', '#7d9aa0', '#fff0c0'], ['#a9b7c6', '#e9e6e4', '#a7b0bf', '#c3cbcb', '#eef0ee', '#9eb0bf', '#ffffff']];
// ---------- Sechs Malweisen: Richtung, Länge, Breite, Krümmung, Farbstich der Schatten, Streuung ----------
// In jeder Gruppe sind zwei einander ähnlich (Amsel und Falk, Birk und Linde). Erst der direkte Vergleich zeigt den Unterschied, genau dabei hilft das Mischen.
export const MALER = [
  { name: 'Amsel', gruppe: 0, lage: 'strich', winkel: .02, lang: 44, breit: 9, krumm: .04, stich: [20, 8, 34], streu: .10 },
  { name: 'Birk', gruppe: 1, lage: 'locken', lang: 36, breit: 8, krumm: .55, stich: [-4, 16, 26], streu: .12 },
  { name: 'Falk', gruppe: 0, lage: 'strich', winkel: -.56, lang: 40, breit: 9, krumm: .04, stich: [26, 12, 18], streu: .11 },
  { name: 'Linde', gruppe: 1, lage: 'bogen', lang: 60, breit: 9, krumm: .2, stich: [8, 16, 22], streu: .11 },
  { name: 'Moor', gruppe: 0, lage: 'tupfen', lang: 3, breit: 11, krumm: 0, stich: [26, 4, 24], streu: .17, punkt: 1 },
  { name: 'Quell', gruppe: 1, lage: 'flecken', lang: 19, breit: 15, krumm: .03, stich: [10, 8, 24], streu: .10 }];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), flaeche = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
function motiv(c, nr) {
  const z = zufall(nr * 7919 + 11), n = rausch(nr), P = ZEIT[nr % ZEIT.length], hor = H * (.42 + z() * .2), g = c.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, P[0]); g.addColorStop(1, P[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); const sx = W * (.18 + z() * .64), sy = hor * (.28 + z() * .5), sr = 20 + z() * 16;
  const schein = c.createRadialGradient(sx, sy, 0, sx, sy, sr * 7); schein.addColorStop(0, P[6]); schein.addColorStop(.15, P[6] + 'aa'); schein.addColorStop(1, P[6] + '00'); c.fillStyle = schein; c.fillRect(0, 0, W, hor); c.fillStyle = P[6]; c.beginPath(); c.arc(sx, sy, sr, 0, 7); c.fill();
  for (let k = 0, m = 2 + z() * 4 | 0; k < m; k++) { const x = z() * W, y = hor * (.12 + z() * .6), b = 60 + z() * 120; for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,250,240,${.16 + z() * .16})`; c.beginPath(); c.ellipse(x + (z() - .5) * b * 1.7, y + (z() - .5) * 18, b * (.2 + z() * .25), 9 + z() * 12, 0, 0, 7); c.fill(); } }
  const kamm = (y0, hoch, grob, farbe, unten, s) => { const v = c.createLinearGradient(0, y0 - hoch, 0, unten); v.addColorStop(0, farbe); v.addColorStop(1, P[1]); c.fillStyle = hoch > 50 ? v : farbe; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 6) c.lineTo(x, y0 - hoch * (n(x / grob + s, s) * .7 + n(x / grob * 2.7 + s, s + 9) * .3)); c.lineTo(W, H); c.fill(); };
  if (z() < .75) kamm(hor + 6, 90 + z() * 90, 130, P[2], hor + 90, 3); kamm(hor + 12, 44 + z() * 30, 170, P[3], H, 17);
  const wasser = z() < .62, wy = hor + 12 + (H - hor) * (.06 + z() * .1), wu = wasser ? wy + (H - wy) * (.35 + z() * .25) : wy; if (wasser) { const v = c.createLinearGradient(0, wy, 0, wu); v.addColorStop(0, P[1]); v.addColorStop(1, P[5]); c.fillStyle = v; c.fillRect(0, wy, W, wu - wy); c.fillStyle = P[6] + '66'; for (let i = 0; i < 16; i++) { const y = wy + (wu - wy) * i / 16; c.fillRect(sx - 12 - i * 2.2 + (z() - .5) * 20, y, 24 + i * 4, 3); } }
  { const v = c.createLinearGradient(0, wu - 10, 0, H); v.addColorStop(0, P[4]); v.addColorStop(1, P[3]); c.fillStyle = v; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 6) c.lineTo(x, wu - 16 * n(x / 90, 41) + (wasser ? 8 : 0)); c.lineTo(W, H); c.fill(); }
  if (z() < .55) { const x0 = W * (.2 + z() * .6); c.fillStyle = P[1]; c.globalAlpha = .75; c.beginPath(); c.moveTo(x0 - 4, wu + 2); c.bezierCurveTo(x0 + 60, wu + 50, x0 - 130, wu + 90, x0 - 60 + z() * 90, H); c.lineTo(x0 + 90 + z() * 60, H); c.bezierCurveTo(x0 - 30, wu + 90, x0 + 110, wu + 50, x0 + 8, wu + 2); c.fill(); c.globalAlpha = 1; }
  const baum = (x, y, h, art) => { const [r, gr, b] = hex(P[3]), dunkel = `rgb(${r * .5 | 0},${gr * .56 | 0},${b * .55 | 0})`, hell = `rgb(${r * .85 + 20 | 0},${gr * .9 + 24 | 0},${b * .8 + 8 | 0})`; c.fillStyle = `rgb(${r * .4 + 20 | 0},${gr * .32 + 14 | 0},${b * .3 + 14 | 0})`; c.fillRect(x - h * .03, y - h * .4, h * .06, h * .4); if (art) { for (let i = 0; i < 2; i++) { c.fillStyle = i ? hell : dunkel; c.beginPath(); c.ellipse(x - i * h * .04, y - h * .55 - i * h * .03, h * (.13 - i * .06), h * (.46 - i * .1), 0, 0, 7); c.fill(); } } else for (let i = 0; i < 16; i++) { c.fillStyle = i < 9 ? dunkel : hell; const w = z() * 7, q = h * .2 * z(); c.beginPath(); c.arc(x + cos(w) * q - (i > 8 ? h * .05 : 0), y - h * .66 + sin(w) * q * .8 - (i > 8 ? h * .07 : 0), h * (.1 + z() * .06), 0, 7); c.fill(); } };
  for (let k = 0, m = 2 + z() * 5 | 0; k < m; k++) { const y = wu + 10 + (H - wu) * z() * .55; baum(W * (.05 + z() * .9), y, 70 + (y - wu) * 1.1 + z() * 70, z() < .4); }
  if (z() < .45) { const x = W * (.15 + z() * .7), y = wu + 16 + z() * 20, b = 46 + z() * 24; c.fillStyle = '#efe6d6'; c.fillRect(x, y - b * .6, b, b * .6); c.fillStyle = '#b4553c'; c.beginPath(); c.moveTo(x - 6, y - b * .58); c.lineTo(x + b * .5, y - b * 1.1); c.lineTo(x + b + 6, y - b * .58); c.fill(); c.fillStyle = '#4b4a5a'; c.fillRect(x + b * .4, y - b * .36, b * .18, b * .36); }
  for (let i = 0; i < 70; i++) { const y = wu + 24 + z() * (H - wu - 24); c.fillStyle = ['#f2d65c', '#e9eef4', '#d2694f', P[4]][z() * 4 | 0]; c.globalAlpha = .7; c.beginPath(); c.arc(z() * W, y, 1.5 + (y - wu) / 60, 0, 7); c.fill(); } c.globalAlpha = 1;
}
// ---------- Malen: große Striche zuerst, dann feinere ----------
function* malen(b) {
  const A = MALER[b.maler], v = flaeche(), vc = v.getContext('2d', { willReadFrequently: true }); motiv(vc, b.nr); const d = vc.getImageData(0, 0, W, H).data, z = zufall(b.nr * 131 + b.maler * 7 + 5), n = rausch(b.nr + 50), c = b.c, hoehe = flaeche(), hc = hoehe.getContext('2d', { willReadFrequently: true }); yield;
  const farbe = (x, y) => { const i = (klemm(y | 0, 0, H - 1) * W + klemm(x | 0, 0, W - 1)) * 4; return [d[i], d[i + 1], d[i + 2]]; }, hell = (x, y) => { const [r, g, b] = farbe(x, y); return r * .3 + g * .59 + b * .11; };
  const richtung = (x, y) => { const s = (n(x / 110, y / 110) - .5); if (A.lage === 'strich') return A.winkel + s * .36; if (A.lage === 'locken') return n(x / 150, y / 150) * PI * 4; if (A.lage === 'bogen') return sin(x / 105 + n(y / 200, 3) * 5) * .75 + s * .5; if (A.lage === 'tupfen') return s * 6; let gx = 0, gy = 0; for (const q of [5, 12]) { gx += hell(x + q, y) - hell(x - q, y); gy += hell(x, y + q) - hell(x, y - q); } return hypot(gx, gy) > 14 ? atan2(gy, gx) + PI / 2 : s * 2.2; };
  c.fillStyle = '#b9a98c'; c.fillRect(0, 0, W, H); c.globalAlpha = .55; c.drawImage(v, 0, 0); c.globalAlpha = 1; hc.fillStyle = '#777'; hc.fillRect(0, 0, W, H); c.lineCap = hc.lineCap = A.lage === 'flecken' ? 'butt' : 'round';
  for (const [f, dichte] of [[2.1, 1.3], [1.25, 1.9], [.8, 2]]) {
    const br = A.breit * f, la = A.lang * (.5 + f * .5), anz = W * H * dichte / (br * (la + br)) | 0;
    for (let i = 0; i < anz; i++) {
      const x = z() * W, y = z() * H, w = richtung(x, y) + (z() - .5) * .25, l = la * (.7 + z() * .6), dx = cos(w) * l / 2, dy = sin(w) * l / 2, k = A.krumm * l * (A.lage === 'locken' ? 1 : A.lage === 'bogen' ? (cos(x / 105 + n(y / 200, 3) * 5) > 0 ? .8 : -.8) : (z() - .5) * 2), [r0, g0, b0] = farbe(x, y); if (f < 1 && z() < .35) continue;
      const lum = (r0 * .3 + g0 * .59 + b0 * .11) / 255, sch = (1 - lum) * .8, j = (z() - .5) * 255 * A.streu, q = A.punkt ? (z() - .5) * 46 : (z() - .5) * 14, t = o => `rgb(${klemm(r0 + A.stich[0] * sch + j + q + o, 0, 255) | 0},${klemm(g0 + A.stich[1] * sch + j + o, 0, 255) | 0},${klemm(b0 + A.stich[2] * sch + j - q + o, 0, 255) | 0})`;
      const zug = (e, s) => { const ox = -sin(w) * e, oy = cos(w) * e; s.beginPath(); s.moveTo(x - dx + ox, y - dy + oy); s.quadraticCurveTo(x - sin(w) * k + ox, y + cos(w) * k + oy, x + dx + ox, y + dy + oy); s.stroke(); };
      c.lineWidth = br; c.strokeStyle = t(0); zug(0, c); const h = 90 + z() * 90 | 0; hc.lineWidth = br; hc.strokeStyle = `rgb(${h},${h},${h})`; zug(0, hc);
      for (let m = 0, mm = f < 1 ? 2 : 3; m < mm; m++) { const e = (z() - .5) * br * .8, o = (z() - .5) * 34, hh = klemm(h + o * 2.4, 0, 255) | 0; c.lineWidth = hc.lineWidth = br * .14 + .5; c.strokeStyle = t(o); zug(e, c); hc.strokeStyle = `rgb(${hh},${hh},${hh})`; zug(e, hc); }
      if (i % 24 === 0) { b.teil = min(.97, b.teil + 24 / anz / 3); yield; }
    }
  }
  const bild = c.getImageData(0, 0, W, H), p = bild.data, hd = hc.getImageData(0, 0, W, H).data; for (let y = 1; y < H - 1; y++) { for (let x = 1; x < W - 1; x++) { const i = (y * W + x) * 4, s = (hd[i - 4] - hd[i + 4] + hd[i - W * 4] - hd[i + W * 4]) * -.16; p[i] += s; p[i + 1] += s; p[i + 2] += s; } if (y % 90 === 0) yield; } c.putImageData(bild, 0, 0);
}
const lager = new Map(), schlange = [];
// Bild holen oder in die Warteschlange stellen. eilig: als Nächstes malen
export function hole(maler, nr, eilig) { const k = maler + '/' + nr; let b = lager.get(k); if (!b) { b = { maler, nr, cv: flaeche(), teil: 0, fertig: false }; b.c = b.cv.getContext('2d', { willReadFrequently: true }); b.g = malen(b); lager.set(k, b); schlange.push(b); } if (eilig && !b.fertig && schlange[0] !== b) { schlange.splice(schlange.indexOf(b), 1); schlange.unshift(b); } return b; }
export function arbeite(ms) { const bis = performance.now() + ms; while (schlange.length && performance.now() < bis) { const b = schlange[0]; if (b.g.next().done) { b.fertig = true; b.teil = 1; b.g = null; schlange.shift(); } } }
export const vergiss = b => { lager.delete(b.maler + '/' + b.nr); };
