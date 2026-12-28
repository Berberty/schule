// Kleine Bilder im Bedienfeld (Canvas 2D): Energiestufen eines Atoms, Licht hinein und heraus, Licht am Ballon über der Lampe.
import { ATOME, HINEIN } from './physik.js';
const { min, max, abs, PI, round, exp } = Math, F = { linie: '#33478a', achse: '#7f95cf', zahl: '#c9d5f7', gold: '#ffb834', rot: '#ff4a4a', gruen: '#3fe07a', weiss: '#fff', ruht: '#8296c8' }, SCHRIFT = '"Barlow Condensed",sans-serif';
export const HELL = 48;                                                          // obere Kante der Kurve: Lichtteilchen je Sekunde
export class Bild {
  constructor(cv) { this.cv = cv; this.x = cv.getContext('2d'); this.art = ''; this.wach = true; this.punkte = []; this.kurven = []; this.pfeil = null; this.mitHaelfte = false; this.n = 0; this.t = 0; }
  groesse(w, h, k) { if (w === this.w && h === this.h && k === this.k) return; Object.assign(this, { w, h, k }); this.cv.width = round(w * k); this.cv.height = round(h * k); this.wach = true; }
  schrift(t, x, y, f = F.zahl, g = 15, wo = 'left', dick = 600) { const c = this.x; c.font = `${dick} ${g}px ${SCHRIFT}`; c.fillStyle = f; c.textAlign = wo; c.textBaseline = 'middle'; c.fillText(t, x, y); }
  strich(p, f, d = 2, muster = []) { const c = this.x; c.strokeStyle = f; c.lineWidth = d; c.setLineDash(muster); c.lineJoin = c.lineCap = 'round'; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
  kreis(x, y, r, f) { const c = this.x; c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 2 * PI); c.fill(); }
  male(q) { if (!this.w || !this.art) return; const c = this.x; c.setTransform(this.k, 0, 0, this.k, 0, 0); c.clearRect(0, 0, this.w, this.h); this[this.art](q); }
  // Drei Stufen, das Atom sitzt als Kugel auf seiner Linie
  stufen(E) {
    const { w, h } = this, l = min(128, w * .38), r = w - 14, m = (l + r) / 2, Y = u => h - 17 - u * (h - 36), z = E.stufe; const reihe = [[0, 'ruht'], [.7, 'angeregt'], [1, 'ganz oben']]; this.strich([[17, h - 16], [17, 19]], F.achse, 2); this.strich([[12, 25], [17, 18], [22, 25]], F.achse, 2); const d = this.x; d.save(); d.translate(31, h / 2); d.rotate(-PI / 2); this.schrift('Energie', 0, 0, F.zahl, 14, 'center'); d.restore();
    reihe.forEach(([u, n], i) => { this.strich([[l, Y(u)], [r, Y(u)]], i === z ? F.weiss : F.achse, i === z ? 3 : 2); this.schrift(n, l - 10, Y(u), i === z ? F.weiss : F.zahl, 16, 'right'); });
    const p = this.pfeil; if (p && p.t < 1) { p.t += .012; const c = this.x; c.globalAlpha = min(1, (1 - p.t) * 2.5); const x = p.art === 'gruen' ? m - 34 : m + 34, a = Y(p.art === 'gruen' ? 0 : p.hoch ? 0 : .7), b = Y(p.art === 'gruen' ? 1 : p.hoch ? .7 : 0), s = b < a ? 1 : -1, f = p.art === 'gruen' ? F.gruen : F.rot; this.strich([[x, a - s * 5], [x, b + s * 12]], f, 4); c.fillStyle = f; c.beginPath(); c.moveTo(x, b + s * 4); c.lineTo(x - 7, b + s * 15); c.lineTo(x + 7, b + s * 15); c.fill(); c.globalAlpha = 1; }
    const y = Y(E.h), c = this.x; if (E.h > .3) { const g = c.createRadialGradient(m, y, 0, m, y, 20); g.addColorStop(0, '#ffb834aa'); g.addColorStop(1, '#ffb83400'); this.kreis(m, y, 20, g); } this.kreis(m, y, 8.5, E.h > .3 ? F.gold : F.ruht); this.kreis(m + 2.6, y - 2.8, 2.2, '#ffffffb0');
  }
  // Unten: wie viele Atome angeregt sind, mit der Marke für die Hälfte. Darüber: je Versuch ein Punkt, wie viel Licht herauskam.
  hinraus() {
    const { w, h } = this, l = 14, r = w - 14, X = n => l + (r - l) * n / ATOME, u = h - 24, Y = n => u - 8 - (u - 26) * min(1, n / 32), H = X(ATOME / 2); if (this.mitHaelfte) { this.strich([[H, 18], [H, u]], F.achse, 1.5, [4, 4]); this.schrift('Hälfte der Atome', H, 10, F.zahl, 15, 'center'); } this.balken(l, r, u, this.mitHaelfte); if (!this.punkte.length) return;
    this.strich([[l, Y(HINEIN)], [r, Y(HINEIN)]], F.rot, 1.5, [2, 5]); this.schrift('7 hinein', l, Y(HINEIN) - 10, '#ff9a90', 15);
    this.punkte.forEach((p, i) => { const neu = i === this.punkte.length - 1; p.t = min(1, (p.t || 0) + .05); if (neu) this.kreis(X(p.n), Y(p.raus), 11, '#ffffff33'); this.kreis(X(p.n), Y(p.raus), 5.5, p.raus > HINEIN ? '#7ff0a8' : p.raus < HINEIN ? '#ff8d7a' : F.weiss); if (neu) { const rechts = X(p.n) < w * .66; this.schrift(`${p.raus} heraus`, X(p.n) + (rechts ? 13 : -13), p.raus < HINEIN ? u - 10 : p.raus < 11 ? Y(p.raus) - 9 : max(12, Y(p.raus) - 2), F.weiss, 17, rechts ? 'left' : 'right', 700); } });
  }
  balken(l, r, y, strich = true) {                                              // angeregte Atome, mit Strich bei der Hälfte. Die Schrift steht immer in der Hälfte, die nur eine Farbe hat.
    const c = this.x, H = (l + r) / 2, x = l + (r - l) * this.n / ATOME; c.fillStyle = '#24366f'; c.beginPath(); c.roundRect(l, y, r - l, 17, 5); c.fill(); c.save(); c.clip(); c.fillStyle = F.gold; c.fillRect(l, y, x - l, 17); c.restore();
    const t = `${round(this.n)} von ${ATOME} angeregt`; if (x < H - .5) this.schrift(t, r - 7, y + 9, F.weiss, 14, 'right'); else this.schrift(t, l + 7, y + 9, '#2a1800', 14); if (strich) this.strich([[H, y - 3], [H, y + 20]], F.weiss, 2);
  }
  // Licht am Ballon über der Lampe. Die laufende Kurve ist golden, frühere bleiben blass stehen.
  kurve() {
    const { w, h } = this, { X, Y } = this.masse(), r = w - 12; this.strich([[X(0), 10], [X(0), Y(0)], [r, Y(0)]], F.achse, 1.6); if (this.kurven.length < 2) this.schrift('Lampe', r, Y(0) - 9, F.zahl, 15, 'right'); this.balken(X(0), r, h - 24); this.schrift('Licht am Ballon', X(0) + 8, 14, F.zahl, 15);
    const flach = []; this.kurven.forEach((k, i) => { const jetzt = i === this.kurven.length - 1; this.strich(k.p.map(([L, y]) => [X(L), Y(y)]), jetzt ? F.gold : '#8ea3dc88', jetzt ? 3 : 2); if (!jetzt && k.name && k.p.length > 6) { const e = k.p.at(-1), m = k.p.find(q => q[1] > e[1] * .62) || e; if (e[1] < 8) flach.push(k.name); else this.schrift(k.name, X(m[0]) - 14, Y(m[1]) - 5, '#a9bae8', 14, 'right'); } }); if (flach.length) this.schrift(flach.join(' · '), X(.03), Y(0) - 11, '#a9bae8', 14);
    const k = this.kurven.at(-1), e = k?.jetzt; if (e) { this.kreis(X(e[0]), Y(e[1]), 9, '#ffffff30'); this.kreis(X(e[0]), Y(e[1]), 4.5, F.weiss); }
  }
  masse() { const { w, h } = this; return { X: L => 14 + (w - 28) * L, Y: y => h - 34 - (h - 46) * min(1, y / HELL) }; }
  nimm(L, y, steht) { const k = this.kurven.at(-1); if (!k) return; k.jetzt = [L, y]; const l = k.p.at(-1); if (!l || L > l[0] + .006) k.p.push([L, l && y > l[1] - 4 ? max(y, l[1]) : y]); else if (abs(L - l[0]) < .007) { const s = .45, d = y - l[1], b = l[0]; if (steht && b > s + .1) { for (const q of k.p) if (q[0] > s) q[1] = max(0, q[1] + d * (q[0] - s) / (b - s)); } else l[1] = y; } }       // Die Spur wächst beim Aufdrehen. Steht die Lampe, holt das Licht noch etwas auf: Das verteilt sich auf die Spur, sonst gäbe es am Ende eine Zacke.
}
export const kurveSvg = (p, f = '#ffc52e') => { const X = L => 8 + 104 * L, Y = y => 62 - 52 * min(1, y / HELL); return `<svg viewBox="0 0 120 72" aria-hidden="true"><path d="M8 6V64H114" fill="none" stroke="#7f95cf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M${p.map(([L, y]) => `${X(L).toFixed(1)} ${Y(y).toFixed(1)}`).join('L')}" fill="none" stroke="${f}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`; };
