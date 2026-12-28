// Die Lupe: ein einzelnes Atom desselben Körpers, stark vereinfacht und nicht maßstäblich. Mensch: Kohlenstoff, Erde: Sauerstoff (häufigstes Atom der Erdkruste), Sonne: Heliumkern in heißem Gas mit freien Elektronen.
const { cos, sin, sqrt, min, max, exp } = Math, ART = [[6, 6], [8, 8], [2, 2]], ROT = '#ff7a68', GRAU = '#c3cbe0', BLAU = '#6db3ff';
const kugel = (g, x, y, r, f) => { const v = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); v.addColorStop(0, '#fff'); v.addColorStop(.3, f); v.addColorStop(1, '#1a2242'); g.fillStyle = v; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
export function lupe(g, b, ort, z, t) {                                         // b = Breite in Bildpunkten der Leinwand
  const m = b / 2, [P, N] = ART[ort], A = P + N, r = b * (ort === 2 ? .068 : .05); g.clearRect(0, 0, b, b); g.save(); g.beginPath(); g.arc(m, m, m - 1, 0, 7); g.clip(); g.fillStyle = '#0b1534'; g.fillRect(0, 0, b, b);
  const an = exp(-(z.e + z.k) * 1.5); if (ort < 2) { g.strokeStyle = `rgba(109,179,255,${.35 * an})`; g.lineWidth = b * .008; for (const R of [.22, .39]) { g.beginPath(); g.arc(m, m, R * b, 0, 7); g.stroke(); } }
  for (let i = 0; i < P; i++) {                                                 // Elektronen: ohne elektromagnetische Kraft (oder ohne Kern) geradeaus davon
    if (ort === 2) { const w = i * 2.4 + 1, s = ((t * .5 + z.e * .8 + i * .5) % 1.6 - .8) * b; kugel(g, m + s * cos(w) - sin(w) * b * .3 * (i ? 1 : -1), m + s * sin(w) + cos(w) * b * .3 * (i ? 1 : -1), b * .03, BLAU); continue; }
    const innen = i < 2, R = (innen ? .22 : .39) * b, n = innen ? 2 : P - 2, tt = t - z.e - max(0, z.k - .3), a = (innen ? i : i - 2) / n * 6.283 + tt * (innen ? 1.5 : .9), l = (z.e + max(0, z.k - .3)) * b * .5; kugel(g, m + R * cos(a) - l * sin(a), m + R * sin(a) + l * cos(a), b * .03, BLAU);
  }
  const v = z.k ? (1 - exp(-z.k * 1.2)) * b * .8 : 0; for (let i = A - 1; i >= 0; i--) { const q = r * 1.02 * sqrt(i + (A === 4 ? .6 : .2)), a = i * 2.39996, zitt = ort === 2 ? 0 : 0; kugel(g, m + (q + v * (.5 + .5 * ((i * .618) % 1))) * cos(a), m + (q + v * (.5 + .5 * ((i * .618) % 1))) * sin(a) + zitt, r, i % 2 ? GRAU : ROT); }
  g.restore(); g.strokeStyle = '#8fa8ee'; g.lineWidth = b * .018; g.beginPath(); g.arc(m, m, m - b * .012, 0, 7); g.stroke();
}
