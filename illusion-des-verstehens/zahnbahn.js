// Bahn der Zähne im Reißverschluss, nur gerechnet. Einheit: Abstand zweier Zähne auf einem Band. y nach oben, unter `c` ist der Verschluss zu, darüber laufen die Bänder auseinander.
const { sin, cos, min, max } = Math, WINKEL = .44, RADIUS = 8.5, WEIT = 3.4, RUECK = 7, A1 = RADIUS * WINKEL, A3 = RUECK * WINKEL;
export const KANTE = 1.25, TIPP = .4;      // Bandkante bis Mitte, Zahnspitze über die Mitte hinaus
// s: Länge am Band über der Stelle, an der sich die Reihen trennen. Liefert Abstand nach außen, Höhe, Neigung
export function bahn(s) { if (s <= 0) return [0, s, 0]; const a = min(s, A1), w = a / RADIUS; let x = RADIUS * (1 - cos(w)), y = RADIUS * sin(w); if (s <= A1) return [x, y, w]; const l = min(s - A1, WEIT); x += l * sin(WINKEL); y += l * cos(WINKEL); if (s <= A1 + WEIT) return [x, y, WINKEL]; const b = min(s - A1 - WEIT, A3), v = WINKEL - b / RUECK; x += RUECK * (cos(v) - cos(WINKEL)); y += RUECK * (sin(WINKEL) - sin(v)); return [x, y + max(0, s - A1 - WEIT - A3), v]; }
export const LANG = A1 + WEIT + A3;
// Zahn: [vom Band zur Mitte, halbe Dicke]. Vorn dicker als am Hals, darum hält die geschlossene Reihe auch bei Zug zur Seite
const FORM = [[-.35, .31], [.5, .31], [.78, .2], [1.02, .19], [1.25, .225], [1.42, .262], [1.54, .25], [1.65, .15]];
export const zahn = (k, c, links) => { const [x, y, w] = bahn(k - c), s = links ? -1 : 1, aus = [], n = (l, d) => [s * (KANTE + x - l * cos(w) + -d * -sin(w) * 1), c + y + l * sin(w) + d * cos(w)]; for (const [l, d] of FORM) aus.push(n(l, d)); for (const [l, d] of [...FORM].reverse()) aus.push(n(l, -d)); return aus; };
export const spitze = s => { const [x, y, w] = bahn(s); return [KANTE + x - 1.65 * cos(w), y + 1.65 * sin(w)]; }, ruecken = (s, d = .42) => { const [x, y, w] = bahn(s); return [KANTE + x + d * cos(w), y - d * sin(w)]; };
// ---------- Schieber: unten eng, oben zwei Bahnen ----------
export const UNTEN = -3.1, OBEN = 7.2;
const reihe = (a, b, n, f) => [...Array(n + 1).keys()].map(i => f(a + (b - a) * i / n));
export const wand = reihe(UNTEN, OBEN + .5, 30, s => ruecken(s)), keilOben = (() => { const r = []; for (let s = 0; s < 9; s += .2) { const [x, y] = spitze(s); if (x > .34) r.push([x - .22, y]); } const q = r.filter(p => p[1] < OBEN - .25); return [...q.map(([x, y]) => [-x, y]).reverse(), [0, q[0][1] - .2], ...q]; })(), keilUnten = [[-.72, -2.95], [-.5, -2], [0, -1.35], [.5, -2], [.72, -2.95]];
// ---------- Berühren sich zwei Vielecke? ----------
const innen = (p, q) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > p[1] !== q[j][1] > p[1] && p[0] < (q[j][0] - q[i][0]) * (p[1] - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) r = !r; return r; }, kreuzt = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
export const trifft = (p, q) => p.some(x => innen(x, q)) || q.some(x => innen(x, p)) || p.some((a, i) => q.some((c, j) => kreuzt(a, p[(i + 1) % p.length], c, q[(j + 1) % q.length])));
