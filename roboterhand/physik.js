// Rechnung zur Roboterhand. Kräfte in Newton, Massen in kg, Längen in cm.
// Daumen und Finger drücken von zwei Seiten mit N. Reibung hält höchstens 2·MU·N, tragen muss sie das Gewicht m·g.
export const G = 9.81, MU = .5, SICHER = 1.4, MIN = .2, MAX = 60;
// w: halbe Breite auf Griffhöhe y, bruch: Kraft, bei der es kaputtgeht (Himbeere und Haftung: unsere Annahme, siehe README)
export const DING = {
  ei: { name: 'Ei', der: 'Das Ei', m: .06, w: 2.2, y: 2.75, bruch: 30, finger: 2 },
  kugel: { name: 'Stahlkugel', der: 'Die Kugel', m: .7, w: 3.65, y: 3.65, bruch: Infinity, finger: 4 },
  beere: { name: 'Himbeere', der: 'Die Himbeere', m: .004, w: 1, y: 1.15, bruch: 1, finger: 2 } };
export const noetig = d => DING[d].m * G / 2 / MU;
export const folge = (d, N) => N > DING[d].bruch ? 'kaputt' : N < noetig(d) ? 'rutscht' : 'haelt';
export const gefuehlt = d => noetig(d) * SICHER;            // Die fühlende Hand drückt nur etwas fester als nötig
export const ausRegler = v => { const N = MIN * Math.pow(MAX / MIN, v / 100); return N < 10 ? Math.round(N * 10) / 10 : Math.round(N); };
export const zuRegler = N => 100 * Math.log(N / MIN) / Math.log(MAX / MIN);
export const text = N => (N < .1 ? N.toFixed(2) : N < 10 ? N.toFixed(1) : String(Math.round(N))).replace('.', ',') + '\u00a0N';
export const wie = N => { const g = N / G * 1000; return g >= 950 ? `wie ${(g / 1000).toFixed(1).replace('.', ',')}\u00a0kg Gewicht` : `wie ${g < 20 ? Math.round(g) : Math.round(g / 10) * 10}\u00a0g Gewicht`; };
