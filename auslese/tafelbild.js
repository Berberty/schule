// Kurve und Gen, auf dieselbe Fläche gezeichnet wie das Feld
const F0 = '"Barlow Condensed",sans-serif', { min, round } = Math;
function achsen(x, k, unten, teil) {                                            // k: {x, y, w, h}
  x.strokeStyle = '#7f95cf'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(k.x, k.y); x.lineTo(k.x, k.y + k.h); x.lineTo(k.x + k.w, k.y + k.h); x.stroke(); x.fillStyle = '#c9d5f7'; x.font = '500 15px ' + F0; x.textAlign = 'right'; x.textBaseline = 'middle';
  for (const p of [0, .5, 1]) { const y = k.y + k.h * (1 - p); x.fillText(round(p * 100) + '\u00a0%', k.x - 7, y); if (p) { x.strokeStyle = '#7f95cf33'; x.lineWidth = 1; x.beginPath(); x.moveTo(k.x, y); x.lineTo(k.x + k.w, y); x.stroke(); } }
  x.textBaseline = 'top'; for (const [p, t] of teil) { x.textAlign = p > .95 ? 'right' : p ? 'center' : 'left'; x.fillText(t, k.x + k.w * p, k.y + k.h + 7); } x.textAlign = 'center'; x.fillText(unten, k.x + k.w / 2, k.y + k.h + 26); x.textAlign = 'left'; x.font = '600 17px ' + F0; x.fillStyle = '#f4f7ff'; x.fillText('Anteil dunkler Mäuse', k.x, k.y - 27);
}
export const kasten = F => { const w = min(F.w - 74, 760), h = min(F.h - 92, 460); return { x: F.x + (F.w - w - 56) / 2 + 46, y: F.y + (F.h - h - 78) / 2 + 30, w, h }; };
export function grund(x, w, h) { x.fillStyle = '#0a1024'; x.fillRect(0, 0, w, h); }
export function verlauf(x, F, alte, neu, bei, teilT) {                          // alte Kurven blass, die neue wächst bis bei (0 bis 1)
  const k = kasten(F); achsen(x, k, 'Generationen', teilT); const zug = (l, bis, f, d) => { const n = Math.max(1, Math.floor((l.length - 1) * bis)), st = Math.max(1, Math.floor(n / 500)); x.strokeStyle = f; x.lineWidth = d; x.lineJoin = 'round'; x.beginPath(); x.moveTo(k.x, k.y + k.h * (1 - l[0])); for (let i = 0; i < n; i += st) x.lineTo(k.x + k.w * i / (l.length - 1), k.y + k.h * (1 - l[i])); x.lineTo(k.x + k.w * n / (l.length - 1), k.y + k.h * (1 - l[n])); x.stroke(); };
  for (const l of alte) zug(l, 1, '#9fd0ff55', 2); if (neu) zug(neu, bei, '#ffc52e', 3.5); return k;
}
export function gene(x, F, zwei, t) {                                           // Gen als Band, vier veränderte Stellen leuchten auf. Lage nach den Bausteinen 18, 109, 160, 233 von 317
  const b = min(F.w - 28, 620), l = F.x + (F.w - b) / 2, hoch = zwei ? 142 : 84, y0 = F.y + F.h - hoch - 4; x.fillStyle = '#0b1534e6'; x.beginPath(); x.roundRect(l, y0, b, hoch, 12); x.fill(); const band = (y, name, stellen) => { x.font = '600 17px ' + F0; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillStyle = '#f4f7ff'; x.fillText(name, l + 14, y); const Y = y + 26, W = b - 28; x.fillStyle = '#33478a'; x.beginPath(); x.roundRect(l + 14, Y, W, 18, 9); x.fill(); stellen.forEach((p, i) => { const a = Math.max(0, min(1, t * 1.6 - i * .5)); if (!a) return; x.globalAlpha = a; x.fillStyle = '#ffc52e'; x.fillRect(l + 14 + W * p - 2.5, Y - 5, 5, 28); x.globalAlpha = 1; }); };
  band(y0 + 12, zwei ? 'Arizona: Gen Mc1r, vier Stellen anders' : 'Gen Mc1r bei dunklen Mäusen: vier Stellen anders', [18, 109, 160, 233].map(n => n / 317)); if (zwei) band(y0 + 76, 'New Mexico: Gen Mc1r wie bei hellen Mäusen', []);
}
