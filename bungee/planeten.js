// Die vier Himmelskörper für die Auswahl: Kugeln, Bildpunkt für Bildpunkt gerechnet (eigene Zeichnung, keine fremden Bilder).
// Rückgabe: n × n Bildpunkte RGBA. Licht von links oben.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
const h3 = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
function ra(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z); let s = 0; for (let i = 0; i < 8; i++) s += h3(X + (i & 1), Y + (i >> 1 & 1), Z + (i >> 2)) * (i & 1 ? u : 1 - u) * (i & 2 ? v : 1 - v) * (i & 4 ? w : 1 - w); return s; }
const fbm = (p, f, o = 4) => { let s = 0, a = .5, m = 0; for (let i = 0; i < o; i++) { s += a * ra(p[0] * f + 7.3 * i, p[1] * f - 3.1 * i, p[2] * f + 1.7 * i); m += a; a *= .5; f *= 2.03; } return s / m; };
// Küstenlinien grob von Hand gesetzt (Länge, Breite in Grad); feine Buchten macht das Rauschen
const LAND = ['-6,36 10,37 11,33 20,31 32,31 35,27 37,21 43,12 51,12 48,5 41,-2 39,-8 40,-15 35,-20 35,-25 32,-29 27,-34 19,-35 15,-28 12,-18 13,-9 9,-1 9,4 4,6 -4,5 -8,4 -13,8 -17,14 -17,21 -13,28 -9,32', '-9,37 -9,43 -1,44 -4,48 2,51 8,54 9,57 12,54 20,55 24,59 30,60 22,63 25,66 18,62 17,57 12,56 6,58 5,62 14,68 25,71 40,67 60,70 100,76 100,20 92,22 87,21 80,13 77,8 73,19 67,25 57,26 51,29 48,30 56,25 59,22 52,16 44,13 39,21 35,28 34,31 36,36 28,37 27,40 40,41 38,46 30,46 28,42 24,40 23,37 20,40 14,45 18,40 16,38 12,42 8,44 3,42 0,39 -2,37', '-5,50 1,51 0,53 -3,58 -6,57 -3,54', '44,-25 47,-25 50,-15 48,-13 44,-17', '-78,0 -70,11 -60,9 -50,0 -35,-7 -39,-15 -48,-27 -58,-36 -68,-52 -73,-45 -70,-20 -80,-5', '-50,60 -42,60 -22,70 -20,80 -60,80 -55,70'].map(s => s.split(' ').map(p => p.split(',').map(Number)));
const drin = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const KRATER = Array.from({length: 150}, (_, i) => { const u = h3(i, 3, 9) * 2 - 1, a = h3(i, 8, 1) * 6.283, r = Math.sqrt(1 - u * u); return [r * Math.cos(a), u, r * Math.sin(a), .025 + .10 * Math.pow(h3(i, 5, 5), 4)]; });
const FARBE = {
  mond(p) {      // helle Hochländer, dunkle Ebenen, Krater mit Rand
    const m = ss(.50, .64, fbm([p[0] + 2.35, p[1] - .1, p[2]], 2.1, 5) + .16 * ss(-.45, .5, p[1]) - .07 - .10 * p[0]); let c = mix([204, 200, 192], [122, 121, 122], m), n = 0, f = .86 + .3 * fbm(p, 9, 3);
    for (const [x, y, z, r] of KRATER) { const dx = p[0] - x, dy = p[1] - y, dz = p[2] - z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) / r; if (d < 1.5) { const s = (dx * -.7 + dy * .7) / r; n += d < 1 ? -s * .55 * ss(1.05, .7, d) : s * .35 * ss(1.5, 1, d); if (r > .06) f += .12 * ss(1.5, 1.02, d) * ss(.8, 1, d); } }
    return [c, cl(f + n * .8, .25, 1.6)];
  },
  mars(p) {      // Rost, dunkle Gebiete, Schlucht, weiße Polkappe
    const a = fbm(p, 2.1, 5), d = ss(.48, .62, a + .10 * ss(.5, -.2, Math.abs(p[1] + .15))); let c = mix([206, 118, 66], [112, 60, 42], d * .85); c = mix(c, [226, 158, 104], ss(.55, .75, fbm([p[0] + 5, p[1], p[2]], 3.2, 3)) * .6);
    const t = Math.abs(p[1] + .10 + .05 * Math.sin(p[0] * 6) + .05 * (fbm(p, 6, 3) - .5)); c = mix(c, [74, 36, 28], ss(.030, .008, t) * ss(.62, .4, Math.abs(p[0] + .05))); c = mix(c, [244, 240, 234], ss(.885, .915, p[1] + .05 * (fbm(p, 5, 3) - .5))); return [c, .88 + .24 * fbm(p, 12, 2)];
  },
  erde(p) {      // Blick auf Afrika und Europa
    const la = Math.asin(p[1]) * 57.296 + 7 * (fbm(p, 7, 3) - .5), lo = Math.atan2(p[0], p[2]) * 57.296 + 7 * (fbm([p[2], p[0], p[1]], 7, 3) - .5), l = LAND.some(P => drin(P, lo, la)); let c = mix([10, 38, 96], [18, 62, 128], fbm(p, 3, 3));
    if (l) { const wald = [52, 84, 40], sand = [206, 170, 112], w = la > 0 ? ss(12, 18, la) * ss(38, 32, la) : ss(-17, -23, la) * ss(24, 18, lo); c = mix(mix(wald, [104, 112, 60], fbm(p, 6, 3)), sand, cl(w)); c = mix(c, [232, 236, 238], ss(66, 74, la)); }
    c = mix(c, [240, 244, 248], ss(74, 80, Math.abs(la))); const q = fbm(p, 2.2, 3) * 1.6, wo = ss(.53, .72, fbm([p[0] + q, p[1] * 2.4 + q * .4, p[2] - q], 3.1, 5)); return [mix(c, [250, 251, 253], wo * .9), 1];
  },
  jupiter(p) {      // Wolkenbänder mit Wirbeln, der Große Rote Fleck
    let y = p[1]; const lo = Math.atan2(p[0], p[2]), fx = (lo - .32) / .24, fy = (y + .36) / .105, r = Math.sqrt(fx * fx + fy * fy); y += .035 * Math.exp(-r * r * .8) * Math.sign(fy) * -1 * Math.min(1, r);
    const w = (fbm([p[0] * 1.2, y * 9, p[2] * 1.2], 3.1, 4) - .5) * .075 + .012 * Math.sin(lo * 13 + y * 40), v = y + w; const B = [[-1, 116, 104, 98], [-.72, 142, 124, 110], [-.6, 206, 186, 160], [-.5, 176, 140, 108], [-.42, 226, 206, 178], [-.27, 232, 214, 188], [-.21, 158, 98, 64], [-.08, 176, 112, 74], [-.04, 238, 226, 204], [.08, 242, 232, 212], [.12, 150, 90, 58], [.23, 170, 106, 70], [.28, 232, 214, 184], [.4, 222, 200, 166], [.45, 178, 144, 112], [.54, 208, 188, 160], [.7, 150, 132, 116], [1, 112, 104, 102]];
    let i = 1; while (i < B.length - 1 && B[i][0] < v) i++; const k = ss(0, 1, (v - B[i - 1][0]) / (B[i][0] - B[i - 1][0])); let c = mix(B[i - 1].slice(1), B[i].slice(1), k); const s = fbm([p[0] * 2, v * 26, p[2] * 2], 2.4, 4); c = c.map(x => x * (.80 + .4 * s));
    c = mix(c, [244, 230, 208], ss(1.45, 1.15, r) * .8); c = mix(c, mix([196, 84, 48], [168, 62, 40], ss(.9, .2, r) * (.5 + .5 * Math.sin(r * 14 + Math.atan2(fy, fx)))), ss(1.05, .85, r)); return [c, 1];
  }
};
const NEIGE = {mond: 0, mars: .2, erde: -.32, jupiter: -.05}, DREH = {mond: 0, mars: 0, erde: .33, jupiter: 0}, HAUCH = {erde: [96, 150, 235], mars: [220, 160, 120]};
export function kugel(art, n) {
  const a = new Uint8ClampedArray(n * n * 4), L = [-.44, .44, .78], R = n / 2 - .5, cn = Math.cos(NEIGE[art]), sn = Math.sin(NEIGE[art]), cd = Math.cos(DREH[art]), sd = Math.sin(DREH[art]);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + .5 - n / 2) / R, y = -(j + .5 - n / 2) / R, q = x * x + y * y, r = Math.sqrt(q); if (r > 1 + 1 / R) continue; const z = Math.sqrt(Math.max(0, 1 - Math.min(q, 1))), o = 4 * (j * n + i);
    const y1 = y * cn - z * sn, z1 = y * sn + z * cn, p = [x * cd + z1 * sd, y1, -x * sd + z1 * cd], [c, f] = FARBE[art](p); let l = Math.max(0, x * L[0] + y * L[1] + z * L[2]); l = art === 'mond' ? Math.pow(l, .7) : l; let e = c.map(v => v * f * (.045 + 1.12 * l));
    if (HAUCH[art]) e = e.map((v, k) => v + HAUCH[art][k] * Math.pow(1 - z, 3) * (.08 + .75 * l)); a[o] = e[0]; a[o + 1] = e[1]; a[o + 2] = e[2]; a[o + 3] = 255 * cl((1 - r) * R + .5);
  }
  return a;
}
