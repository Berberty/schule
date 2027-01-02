// Wettlauf im Körper, Tag für Tag gerechnet: V = Masernviren, W = abgeschwächte Impfviren, E = passende Abwehrzellen. Mengen als Anteil des Höchststands. Vereinfachtes Modell, Zeiten an echte Masern angepasst.
export const KRANK = .05, TAGE = 24, DT = .02;
export const KEINE = null;
// impf: Tag der Impfung, gezählt ab der Ansteckung (negativ = vorher). Ergebnis: Reihen v, e je Zehnteltag ab Tag 0, dazu krank = [von, bis] oder null
export function wettlauf(impf = KEINE, tage = TAGE) {
  let t = impf !== KEINE ? Math.min(impf, 0) : 0, V = 0, W = 0, E = 1e-5, A = 0, spitze = 1e-5, n = 0, da = false, dort = impf === KEINE; const v = [], e = [];
  for (; t <= tage + 1e-6; t += DT) {
    if (!da && t >= -1e-6) { da = true; V = 1e-6; } if (!dort && t >= impf - 1e-6) { dort = true; W = 5e-3; }
    if (t >= n / 10 - 1e-6) { v.push(V); e.push(E); n++; }
    const S = V + W, reiz = S / (S + 5e-4); A += DT * (reiz - A) / 1.1;
    V = Math.max(0, V + DT * V * (1.15 * (1 - V) - 4 * E)); W = Math.max(0, W + DT * W * (.5 * (1 - W / .01) - 6 * E)); if (V < 1e-8) V = 0; if (W < 1e-8) W = 0;
    spitze = Math.max(spitze, E); E += DT * (1.7 * E * A * (1 - E) - .22 * (1 - A) * Math.max(0, E - .04 * spitze));
  }
  const i = v.findIndex(x => x > KRANK), j = v.findLastIndex(x => x > KRANK); return { v, e, krank: i < 0 ? null : [i / 10, j / 10], hoch: Math.max(...v) };
}
