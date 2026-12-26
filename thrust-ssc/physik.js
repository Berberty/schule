// Fahrphysik des Thrust SSC rund um die Schallgeschwindigkeit. Einheiten: SI.
// Belegt: Masse 10,6 t mit Treibstoff, Schub 223 kN bei Rekordtempo, höchste Beschleunigung 1,08 g, Anlauf 6 Meilen, Meile nach Süden im Mittel
// 766,6 mph bei Spitze 771 mph, Luft rund 8 °C und 896 hPa. Der Verlauf des Luftwiderstands dazwischen ist eine Modellrechnung, abgestimmt auf diese Werte.
export const M = 10100, C = 336, RHO = 1.107, G = 9.81, MPH = .44704;
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const schub = v => 117e3 + 106e3 * Math.min(1.05, (v / 341) ** 2);      // Nachbrenner; der Fahrtwind staut Luft in die Triebwerke
export const cda = m => 1.60 + 1.52 * ss(.87, 1.035, m);      // Widerstandsfläche in m²: wächst an der Schallmauer auf das Doppelte
export const boden = v => 5e3 + 8e3 * ss(.80, 1.02, v / C) + 3e3 * (v / 341) ** 2;      // Räder und Stoßwellen pflügen die Lehmkruste auf
export const luft = v => .5 * RHO * v * v * cda(v / C);
export const besch = v => (schub(v) - luft(v) - boden(v)) / M;

// Fahrtabelle: Zeit 0 = genau Mach 1. Vorwärts und rückwärts gerechnet, danach nur noch abgelesen; so lässt sich die Zeit frei ziehen.
export const T0 = -16, T1 = 10, DT = .01, N = Math.round((T1 - T0) / DT);
const V = new Float64Array(N + 1), X = new Float64Array(N + 1), I0 = Math.round(-T0 / DT);
V[I0] = C; X[I0] = 0;
for (let i = I0; i < N; i++) { V[i + 1] = V[i] + besch(V[i]) * DT; X[i + 1] = X[i] + (V[i] + V[i + 1]) / 2 * DT; }
for (let i = I0; i > 0; i--) { V[i - 1] = V[i] - besch(V[i]) * DT; X[i - 1] = X[i] - (V[i] + V[i - 1]) / 2 * DT; }
const lies = (A, t, rand) => { const q = (t - T0) / DT; if (q <= 0) return A[0] + (rand ? q * DT * V[0] : 0); if (q >= N) return A[N] + (rand ? (q - N) * DT * V[N] : 0); const i = q | 0, f = q - i; return A[i] * (1 - f) + A[i + 1] * f; };
export const tempo = t => lies(V, t), weg = t => lies(X, t, true);
