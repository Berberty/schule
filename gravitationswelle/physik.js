// Gravitationswelle GW150914 und Helligkeit am Ausgang, selbst gerechnet (keine Messdaten).
const { PI, cos, sin, exp, pow, min, max, abs, sqrt } = Math;
export const LAMBDA = 1064e-9, ARM = 4000, DEHNUNG = 1.0e-21;                  // Laserlicht in m, Armlänge in m, größte Dehnung (Abbott u. a. 2016)
export const DL = DEHNUNG * ARM, PROTON = 1.68e-15;                             // größter Unterschied der Armlängen in m, Durchmesser eines Protons in m
/** Helligkeit am Ausgang (0 dunkel, 1 hell), wenn der eine Arm um d Meter länger ist als der andere. Das Licht läuft hin und zurück, der Gangunterschied ist 2 d. */
export const hell = d => (1 - cos(2 * PI * 2 * d / LAMBDA)) / 2;
export const RUHE = LAMBDA * .90 / (4 * PI);                                   // LIGO steht nicht ganz auf Dunkel: Nur so zeigt der Ausgang, welcher Arm länger ist

// ---------- Die Welle: zwei Schwarze Löcher, 36 und 29 Sonnenmassen, wie sie auf der Erde ankommt ----------
const SONNE = 4.92549e-6;                                                       // G·M☉/c³ in s
const M1 = 36, M2 = 29, ROT = 1.09, MC = pow(M1 * M2, .6) / pow(M1 + M2, .2) * ROT * SONNE;       // Rotverschiebung 0,09 dehnt alle Zeiten
const FR = 250, TR = .0040;                                                     // Ausklingen: Frequenz in Hz, Zeitkonstante in s
const fSpirale = tau => pow(5 / (256 * tau), 3 / 8) * pow(MC, -5 / 8) / PI;     // führende Ordnung, tau = Zeit bis zum Zusammenstoß in s
export const VOR = .200, NACH = .030, N = 1024, DAUER = VOR + NACH;             // Ausschnitt in s, Höchstwert bei VOR
const weich = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };
const TAU0 = .0030;                                                             // Die Näherung wird vor dem Zusammenstoß abgelöst, bei rund 150 Hz
export const frequenz = t => { const x = t - VOR, a = fSpirale(max(TAU0, TAU0 - x)); return a + (FR - a) * weich((x + .002) / .008); };
export const staerke = t => { const x = t - VOR; if (x > 0) return exp(-x / TR) * (1 + x / TR); return pow(frequenz(t) / frequenz(VOR), 2 / 3); };
/** Tabelle: Phase der Welle und Stärke, Abstand der Löcher (1 = Anfang). Die Welle schwingt doppelt so schnell, wie sich die Löcher umkreisen. */
export function tabelle(anfang = 0, ende = DAUER, n = N) {
  const p = new Float64Array(n + 1), a = new Float64Array(n + 1), d = new Float64Array(n + 1), dt = (ende - anfang) / n; let ph = 0;
  for (let i = 0; i <= n; i++) { const t = anfang + i * dt; p[i] = ph; a[i] = staerke(t); d[i] = pow(fSpirale(max(TAU0, VOR - t + TAU0)) / fSpirale(VOR + TAU0), -2 / 3); for (let k = 0; k < 8; k++) ph += 2 * PI * frequenz(t + (k + .5) * dt / 8) * dt / 8; }
  const v = Math.round((VOR - anfang) / dt), p0 = p[v]; for (let i = 0; i <= n; i++) p[i] -= p0;       // Phase null beim Höchstwert
  return { p, a, d, n, anfang, dt };
}
export const TAB = tabelle();
const lies = (f, t) => { const x = min(N - 1e-6, max(0, (t - TAB.anfang) / TAB.dt)), i = x | 0; return f[i] + (f[i + 1] - f[i]) * (x - i); };
export const phase = t => t < 0 ? TAB.p[0] + 2 * PI * frequenz(0) * t : lies(TAB.p, t);
export const abstand = t => t < 0 ? 1 : lies(TAB.d, t);
/** Dehnung in Teilen des Höchstwerts, −1 bis 1. Vor dem Ausschnitt weich eingeblendet. */
export const welle = t => t <= 0 || t >= DAUER ? 0 : lies(TAB.a, t) * cos(phase(t)) * weich(t / .03) * weich((DAUER - t) / .006);
