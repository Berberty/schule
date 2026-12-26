// Blick durchs Fernrohr: Man sieht im Spiegel der Nadel die Skala. Sie wandert, sobald sich die Nadel dreht; abgelesen wird am senkrechten Faden.
const { round, floor, ceil, abs, min, max, PI } = Math;
export class Fernrohr {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d'); this.n = 500; this.weite = 74; this.alt = ''; }     // weite: so viele Millimeter Skala passen ins Bild
  groesse(d) { const k = min(2.5, devicePixelRatio || 1), p = round(d * k); if (this.cv.width !== p) { this.cv.width = this.cv.height = p; this.alt = ''; } this.cv.style.width = this.cv.style.height = d + 'px'; }
  male(n, tempo = 0) {                                             // n in mm, tempo in mm je Bild: schnelle Bewegung verwischt
    const s = n.toFixed(2) + '|' + round(abs(tempo)), W = this.cv.width; if (s === this.alt || !W) return; this.alt = s; this.n = n;
    const c = this.c, k = W / this.weite, m = W / 2, u = W * .60, wisch = min(1, abs(tempo) / 14), x = v => m + (v - n) * k;
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.beginPath(); c.arc(m, m, m, 0, 7); c.clip(); c.fillStyle = '#241509'; c.fillRect(0, 0, W, W);
    const g = c.createLinearGradient(0, W * .24, 0, W * .74); g.addColorStop(0, '#e9dcb9'); g.addColorStop(.5, '#f7efd8'); g.addColorStop(1, '#d9c79c'); c.fillStyle = g; const a = x(0), b = x(1000); c.fillRect(max(0, a), W * .24, min(W, b) - max(0, a), W * .50);
    c.fillStyle = c.strokeStyle = '#1b130b'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const v0 = max(0, ceil(n - this.weite / 2 - 8)), v1 = min(1000, floor(n + this.weite / 2 + 8)), zug = min(6, abs(tempo)) * k;
    for (let v = v0; v <= v1; v++) { const gross = v % 10 === 0, mittel = v % 5 === 0, h = W * (gross ? .17 : mittel ? .125 : .085), b_ = max(1, k * (gross ? .26 : .17)); c.globalAlpha = min(1, (gross ? 1.5 : 1) * b_ / (b_ + zug)); c.fillRect(x(v) - b_ / 2 - zug / 2, u - h, b_ + zug, h); }
    c.globalAlpha = 1 - .6 * wisch; c.font = `600 ${round(W * .128)}px "Barlow Condensed",sans-serif`; for (let v = ceil(v0 / 10) * 10; v <= v1; v += 10) if (v % 20 === 0) c.fillText(v, x(v), W * .395);
    c.globalAlpha = 1; c.fillRect(max(0, a), u, min(W, b) - max(0, a), max(1, W * .006));
    c.fillStyle = '#c21f12'; c.fillRect(m - max(1, W * .006) / 2, W * .06, max(1, W * .006), W * .88);          // Faden im Fernrohr, zum besseren Ablesen rot
    const r = c.createRadialGradient(m, m, W * .30, m, m, m); r.addColorStop(0, 'rgba(20,10,4,0)'); r.addColorStop(.72, 'rgba(20,10,4,.18)'); r.addColorStop(1, 'rgba(12,6,2,.86)'); c.fillStyle = r; c.fillRect(0, 0, W, W); c.restore();
  }
}
