// Die Rechnung zum Mondauto (Meter, Kilogramm, Sekunden). Vier gefederte Räder, Haftung nach dem Haftkreis: Alle Kräfte der Räder zusammen sind höchstens MU mal die Kraft, mit der sie auf den Boden gedrückt werden.
const { sin, cos, min, max, abs, hypot, sqrt, PI, sign } = Math;
export const G = 1.62, GE = 9.81, MU = .6, M = 210, R = .409, LX = 1.145, LZ = .915, VMAX = 17 / 3.6, GAS = .46, KURVE = 1 / 3.6;
const K = M * (2 * PI * 1.25) ** 2 / 4, D = 2 * .3 * sqrt(4 * K * M) / 4, IN = M * .75, IR = M * .36, HS = .42;
export const ECKEN = [[LX, -LZ], [LX, LZ], [-LX, -LZ], [-LX, LZ]];      // vorn links, vorn rechts, hinten links, hinten rechts
export const neu = (o = {}) => ({ x: 0, z: 0, h: -PI / 2, vx: 0, vz: 0, y: 0, vy: 0, ni: 0, wn: 0, ro: 0, wr: 0, om: 0, b: [0, 0, 0, 0], c: [0, 0, 0, 0], lenk: 0, rad: 0, t: 0, weg: 0, last: 0, rutscht: false, blockiert: false, fl: 0, fs: 0, boden: 4, ...o });
export const tempo = z => z.vx * cos(z.h) + z.vz * sin(z.h);
export const bremsweg = (v, g = G) => v * v / (2 * MU * g);
export function setze(z, hoehe) { const f = [cos(z.h), sin(z.h)], s = [-f[1], f[0]]; z.b = ECKEN.map(([a, b]) => hoehe(z.x + f[0] * a + s[0] * b, z.z + f[1] * a + s[1] * b)); z.y = (z.b[0] + z.b[1] + z.b[2] + z.b[3]) / 4 + R; z.ni = (z.b[0] + z.b[1] - z.b[2] - z.b[3]) / (4 * LX); z.ro = (z.b[1] + z.b[3] - z.b[0] - z.b[2]) / (4 * LZ); z.vy = z.wn = z.wr = 0; z.c = ECKEN.map(([a, b], i) => z.b[i] + R - z.y - z.ni * a - z.ro * b); return z; }
// gas: −1 (volle Bremse) bis 1, lenk: −1 (links) bis 1. eben: ohne Hang und Federspiel bei der Haftung, für die Bremsprobe
export function schritt(z, d, { gas = 0, lenk = 0, hoehe, eben = false, g = G }) {
  const f0 = cos(z.h), f1 = sin(z.h), s0 = -f1, s1 = f0, vl = z.vx * f0 + z.vz * f1, vs = z.vx * s0 + z.vz * s1; let N = 0, tn = 0, tr = 0, am = 0; const b = [];
  for (let i = 0; i < 4; i++) { const [a, q] = ECKEN[i], h = hoehe(z.x + f0 * a + s0 * q, z.z + f1 * a + s1 * q), c = h + R - (z.y + z.ni * a + z.ro * q), vc = (h - z.b[i]) / d - (z.vy + z.wn * a + z.wr * q); let F = M * g / 4 + K * c + D * vc; if (c > .11) F += 7 * K * (c - .11); F = c < -M * g / 4 / K ? 0 : max(0, F); b.push(h); z.c[i] = c; if (F > 0) am++; N += F; tn += F * a; tr += F * q; }
  z.b = b; z.boden = am; const lim = eben ? MU * g : MU * N / M, steig = (b[0] + b[1] - b[2] - b[3]) / (4 * LX), quer = (b[1] + b[3] - b[0] - b[2]) / (4 * LZ), el = eben ? 0 : -g * steig, es = eben ? 0 : -g * quer;
  let wl, ws = -vs / .1 - es; const steht = abs(vl) < .06; if (gas > .02) wl = gas * GAS * max(0, 1 - (vl / VMAX) ** 4); else if (gas < -.02) wl = steht ? -vl / d - el : -sign(vl) * min(-gas * 1.3 * MU * g, abs(vl) / d); else wl = steht ? -vl / d * .5 - el : -sign(vl) * .035 * g;
  const m = hypot(wl, ws), ru = m > lim * 1.0001, k = ru ? lim / max(1e-6, m) : 1; z.rutscht = ru && hypot(vl, vs) > .25; z.blockiert = z.rutscht && gas < -.5; z.last = lim > 0 ? m / lim : 9; z.fl = wl * k; z.fs = ws * k; if (gas < -.02 && abs(vl) < .3) z.last = min(z.last, .1);
  let al = z.fl + el, as = z.fs + es; z.vx += (f0 * al + s0 * as) * d; z.vz += (f1 * al + s1 * as) * d;
  z.lenk += (lenk - z.lenk) * min(1, d * 7); const gr = 1.2 * lim / max(.8, abs(vl)); let om = max(-gr, min(gr, vl * z.lenk * KURVE)); z.om += (om - z.om) * min(1, d * 8); z.h += z.om * d;
  z.x += z.vx * d; z.z += z.vz * d; z.weg += hypot(z.vx, z.vz) * d; z.t += d; if (!z.blockiert) z.rad += vl / R * d;
  z.vy += (N / M - g) * d; z.wn += (tn + M * z.fl * HS) / IN * d; z.wr += (tr + M * z.fs * HS * .5) / IR * d; z.y += z.vy * d; z.ni += z.wn * d; z.ro += z.wr * d; return z;
}
