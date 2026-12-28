// Zwei Bilder auf Canvas: das Bild der Kamera und die Verschiebung der Streifen über der Drehung des Tisches.
import { streifen, zweiWellen } from './interferometer.js';
import { FARBE } from './buehne.js';
import { TAU, BAHN, beiWind, passt } from './physik.js';
const { min, max, abs, round, PI } = Math, G = PI / 180, GELB = FARBE.kraft;

/** Streifen im Kamerabild mit einer Skala: Wo der schwarze Streifen liegt, kommen beide Hälften gleichzeitig an. Kommt eine später, rückt er auf ihren Namen zu. stand: Verschiebung, erwartet: Lage der dunklen Mitte mit Ätherwind (oder null), sicht: 0 dunkel bis 1. */
export function kamerabild(c, d, { stand, erwartet = null, sicht = 1 }) {
  const q = min(3, devicePixelRatio || 1), n = round(d * q); if (!n) return; if (c.width !== n || c.height !== n) c.width = c.height = n; const g = c.getContext('2d'), a = n * .58;
  g.globalAlpha = 1; g.fillStyle = '#04060c'; g.fillRect(0, 0, n, n); if (sicht > .01) { g.globalAlpha = sicht; streifen(g, { x: 0, y: 0, b: n, h: n, verschiebung: stand, abstand: a, weiss: true, rund: true, warm: .1 }); g.globalAlpha = 1; }
  const v = g.createRadialGradient(n / 2, n / 2, n * .26, n / 2, n / 2, n * .5); v.addColorStop(0, '#0000'); v.addColorStop(1, '#000c'); g.fillStyle = v; g.fillRect(0, 0, n, n); if (sicht < .5) return;
  const strich = (x, f, w, bis) => { g.strokeStyle = f; g.lineWidth = w * q; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, n * bis); g.moveTo(x, n); g.lineTo(x, n * (1 - bis)); g.stroke(); }; strich(n / 2, '#000a', 5, .15); strich(n / 2, '#fff', 2.4, .15); if (d < 100) { if (erwartet !== null) { g.setLineDash([5 * q, 3 * q]); strich(n / 2 + erwartet * a, GELB, 2.4, .5); g.setLineDash([]); } return; }
  const f = max(12, min(18, d * .086)), schild = (x, y, z, farbe, an) => { g.font = `600 ${f * q}px "Barlow Condensed",sans-serif`; g.textAlign = 'center'; const h = f * 1.06 * q, b = max(...z.map(t => g.measureText(t).width)) + 9 * q, H = h * z.length + 5 * q; g.fillStyle = an ? farbe : '#0b1534d8'; g.beginPath(); (g.roundRect || g.rect).call(g, x - b / 2, y - H / 2, b, H, 5 * q); g.fill(); g.fillStyle = an ? '#06101f' : farbe; z.forEach((t, i) => g.fillText(t, x, y - H / 2 + 2.5 * q + h * (i + .83))); };
  if (erwartet !== null) {                                              // gestrichelt gelb: Hier müsste die dunkle Mitte liegen
    const x = n / 2 + erwartet * a; g.setLineDash([6 * q, 4 * q]); strich(x, '#1b1500b0', 5, .5); strich(x, GELB, 2.6, .5); g.setLineDash([]); schild(x, n * .26, ['erwartet'], GELB, false);
  }
  schild(n * .165, n / 2, ['Blau', 'später'], '#6fbfff', stand < -.075); schild(n * .835, n / 2, ['Orange', 'später'], '#ff9b3d', stand > .075); if (abs(stand) < .05) schild(n / 2, n * .74, ['gleichzeitig'], '#fff', true);
}

/** Zwei Wellen und ihre Summe, rechts der Lichtfleck dazu. spaet: Orange kommt um so viele Wellenlängen später (0 bis 0,5), lauf: Weiterlaufen. Blau ist umgedreht, darum löschen sich gleichzeitige Wellen aus. */
export function wellen(c, { spaet, lauf }) {
  const q = min(3, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; const W = round(w * q), H = round(h * q); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
  const R = min(34, h * .165), b = w - 108, x = w - 47, y = h * .8, I = Math.sin(PI * spaet) ** 2; zweiWellen(g, { x: 2, y: 8, b, h: h - 8, phase: spaet, lauf, wellen: 2.5, dunkel: true, farben: ['#ff9b3d', '#6fbfff', '#fff'], strich: 3 });
  g.font = '600 16px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; const M = m => 8 + (h - 8) * m; for (const [t, f, Y] of [['Orange', '#ff9b3d', M(.14) + 5], ['Blau,', '#6fbfff', M(.4) - 4], ['umgedreht', '#6fbfff', M(.4) + 12], ['beide zusammen', '#fff', y - R - 8]]) { g.fillStyle = f; g.fillText(t, x, Y); }
  g.fillStyle = '#04060c'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.globalAlpha = I; g.fillStyle = '#eef4ff'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = '#cdd8e8'; g.lineWidth = 4; g.stroke(); g.textAlign = 'center'; g.fillStyle = I > .45 ? '#1b1500' : '#fff'; g.fillText(I < .1 ? 'schwarz' : I > .9 ? 'hell' : 'grau', x, y + 5);
}

/** Verschiebung über der Drehung.
 *  spur: Feld der schon gesehenen Stellungen (Kurve entsteht beim Drehen) · v: ganze Kurve für diesen Ätherwind in km/s · punkte: [{t, y, jung}] · pruefe: Punkte neben der Kurve rot · fertig: alles grün · jetzt, stand: Zeiger. */
export function kurve(c, { gross = false, spur = null, v = null, punkte = [], pruefe = false, fertig = false, jetzt = null, stand = 0 }) {
  const q = min(3, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; const W = round(w * q), H = round(h * q); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
  const s = gross ? 15 : 13, l = gross ? 58 : 50, r = w - (gross ? 14 : 12), o = gross ? 34 : 26, u = h - (gross ? 25 : 19), X = t => l + (r - l) * t / TAU, Y = y => (o + u) / 2 - y * (u - o) / .46; g.font = `500 ${s}px "Barlow",sans-serif`; g.lineCap = g.lineJoin = 'round';
  g.strokeStyle = '#33478a'; g.lineWidth = 1; for (const d of [90, 180, 270, 360]) { g.beginPath(); g.moveTo(X(d * G), o); g.lineTo(X(d * G), u); g.stroke(); } g.strokeStyle = FARBE.achse; g.lineWidth = 1.4; g.beginPath(); g.moveTo(l, o - 2); g.lineTo(l, u); g.moveTo(l, Y(0)); g.lineTo(r, Y(0)); g.stroke();
  g.fillStyle = FARBE.zahl; for (const d of [0, 90, 180, 270, 360]) { g.textAlign = d === 360 ? 'right' : 'center'; g.fillText(d + '°', d === 360 ? r + 8 : X(d * G), h - (gross ? 6 : 4)); } g.textAlign = 'right'; for (const [y, t] of [[.2, 'rechts'], [0, 'Mitte'], [-.2, 'links']]) { g.fillText(t, l - 6, Y(y) + s * .35); g.fillRect(l - 3, Y(y) - .7, 3, 1.4); }
  if (gross) { g.textAlign = 'left'; g.fillText('Punkte: Messung 1887 · Linie: Theorie', 2, 14); }
  const zug = (f, d, dick, von = 0, bis = TAU) => { g.strokeStyle = f; g.lineWidth = dick; g.setLineDash(d); g.beginPath(); for (let i = 0; i <= 96; i++) { const t = von + (bis - von) * i / 96; g[i ? 'lineTo' : 'moveTo'](X(t), Y(beiWind(t, v ?? BAHN))); } g.stroke(); g.setLineDash([]); };
  if (pruefe && !fertig) for (const p of punkte) if (!passt(p.y, p.t, v)) { g.strokeStyle = '#ff8d7a88'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(p.t), Y(p.y)); g.lineTo(X(p.t), Y(beiWind(p.t, v))); g.stroke(); }
  if (v !== null) zug(fertig ? FARBE.gut : GELB, fertig || pruefe ? [] : [5, 5], fertig || pruefe ? 2.6 : 2); if (spur) { const n = spur.length; g.strokeStyle = GELB; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < n; i++) if (spur[i]) { const a = i / n * TAU, b = (i + 1) / n * TAU; g.moveTo(X(a), Y(beiWind(a, BAHN))); g.lineTo(X(b), Y(beiWind(b, BAHN))); } g.stroke(); }
  for (const p of punkte) { const R = gross ? 4.6 : 4, x = X(p.t), y = Y(p.y); if (p.jung > 0) { g.fillStyle = `rgba(255,197,46,${.55 * p.jung})`; g.beginPath(); g.arc(x, y, R + 8 * p.jung, 0, 7); g.fill(); } g.fillStyle = pruefe && !fertig && !passt(p.y, p.t, v) ? FARBE.falsch : p.jung > .05 ? GELB : '#fff'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); }
  if (jetzt !== null) { g.strokeStyle = '#fff9'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(jetzt), o); g.lineTo(X(jetzt), u); g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = '#091130'; g.lineWidth = 2; g.beginPath(); g.arc(X(jetzt), Y(stand), 5.5, 0, 7); g.fill(); g.stroke(); }
}
