// Flug und Körper, einmal gerechnet und danach nur noch nachgeschlagen: alles folgt aus der Zeit t.
export const g = 9.81, MASSE = 7500, FLAECHE = 30, RHO = 1.2, CA_MAX = 1.45, N_MAX = 9.05, MMHG = 23;   // 23 mmHg: Blutsäule vom Herzen zum Auge (30 cm) je g
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t;
export const last = (v, r) => Math.hypot(1, v * v / r / g);                       // gefühltes Vielfaches des Gewichts in der waagerechten Kurve
export const lastFluegel = v => .5 * RHO * v * v * FLAECHE * CA_MAX / (MASSE * g); // mehr geben die Flügel bei diesem Tempo nicht her
export const radius = (v, n) => v * v / (g * Math.sqrt(n * n - 1));
export function pruefe(v, r) { const w = last(v, r), nf = lastFluegel(v); let n = w, grund = ''; if (n > N_MAX) { n = 9; grund = 'rechner'; } if (n > nf) { n = nf; grund = 'langsam'; } return {n, r: grund ? radius(v, n) : r, wunsch: w, grund, a: v * v / (grund ? radius(v, n) : r)}; }
const H = 1 / 240;
export const ENG = .75;                                                            // darunter gilt der Blick als eng (Anzeige und Ergebnis)
/** @param o {v in m/s, r in m, schutz 0|1}; wand: x der Felswand in Flughöhe, zs: z des Scheitels, boden(x,z) Geländehöhe */
export function plane(o, welt) {
  const P = pruefe(o.v, o.r), v = o.v, N = P.n, PHI = Math.acos(1 / N), Tr = 1.55, dR = .85, dN = 1.15, a_ = v * v / P.r, om = a_ / v;
  // Lastverlauf: erst rollen, dann ziehen; aus der Kurve heraus umgekehrt. Die Dauer der Kurve ergibt sich aus 180 Grad.
  const verl = (t, Te) => { const e1 = ss(Tr + .22, Tr + .22 + dN, t), e2 = ss(Te, Te + .8, t), n = 1 + (N - 1) * e1 * (1 - e2), ph = PHI * ss(Tr, Tr + dR, t) * (1 - ss(Te + .25, Te + 1.15, t)); return [n, ph]; };
  const winkel = Te => { let w = 0; for (let t = 0; t < Te + 1.3; t += .01) { const [n, ph] = verl(t, Te); w += Math.max(0, n * Math.sin(ph)) * g / v * .01; } return w; };
  let lo = Tr + 1, hi = Tr + Math.PI / om + 6; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; winkel(m) < Math.PI ? lo = m : hi = m; } const Te = Math.min((lo + hi) / 2, Tr + 13.5), ende = Te + 3.3, m = Math.ceil(ende / H) + 2;
  const F = {t: 0, x: new Float64Array(m), y: new Float64Array(m), z: new Float64Array(m), ps: new Float64Array(m), ph: new Float64Array(m), n: new Float64Array(m)};
  let x = 0, z = 0, ps = -Math.PI / 2, mx = 1e9, iz = 0; // ps: Kurs, 0 = -z, -pi/2 = -x (auf die Wand zu); Linkskurve: ps nimmt ab
  for (let i = 0; i < m; i++) { const t = i * H, [n, ph] = verl(t, Te); F.x[i] = x; F.z[i] = z; F.ps[i] = ps; F.ph[i] = ph; F.n[i] = n; ps -= n * Math.sin(ph) * g / v * H; x += Math.sin(ps) * v * H; z -= Math.cos(ps) * v * H; if (x < mx) { mx = x; iz = z; } }
  const dx = welt.wand + welt.abstand - mx, dz = welt.zs - iz; let hoch = welt.hoehe; for (let i = 0; i < m; i++) { F.x[i] += dx; F.z[i] += dz; if (i % 12 === 0 && i > 84) hoch = Math.max(hoch, welt.boden(F.x[i], F.z[i]) + 44); } for (let i = 0; i < m; i++) F.y[i] = hoch;   // die ganze Szene in gleicher Höhe: So passt die Last genau zur Bahn
  // Körper: Blutdruck am Auge, Vorrat an Sauerstoff in Netzhaut und Gehirn
  const D = new Float64Array(m), S = new Float64Array(m), W = new Float64Array(m), Z = new Float64Array(m); let hmin = 1, schlag = 0, ref = 0, anz = 0, press = 0, s = 1, h = 1, weg = false, wegAb = null, smin = 1;
  for (let i = 0; i < m; i++) { const t = i * H, n = F.n[i], q = o.schutz ? ss(1.8, 4, n) : 0; schlag += mi(1.6, 2.7, ss(1.5, 8.5, n)) * H; Z[i] = schlag; ref += ((F.n[Math.max(0, i - 480)] > 1.6 ? 20 : 0) - ref) * H / 7; anz += (q * 32 - anz) * H / .35; const at = o.schutz ? Math.exp(-((((t - 2.1) % 3 + 3) % 3 - 1.5) ** 2) / .035) : 0; press += (q * 96 * (1 - .30 * at) - press) * H / .22;
    const d = 120 + ref + anz + press - MMHG * n; D[i] = d; // Druck am Auge; unter etwa 50 mmHg fehlt es am Rand der Netzhaut, unter 20 ganz (Augeninnendruck)
    const ziel = ss(8, 62, d); s += (ziel - s) * H / (ziel < s ? 1.75 : 1.1); const hz = ss(-6, 34, d); h += hz < .55 ? -H / 5.6 * (1 - hz / .55) : (1 - h) * H / 1.6; h = kl(h); if (h <= 0 && !weg) { weg = true; wegAb = t; } if (weg) h = 0; S[i] = weg ? 0 : s; W[i] = h; smin = Math.min(smin, S[i]); hmin = Math.min(hmin, W[i]); }
  const erg = weg ? 'weg' : smin < ENG ? 'eng' : 'klar';
  const bei = (t, z_ = {}) => { const q = kl(t / H, 0, m - 1.001), i = q | 0, f = q - i, b = A => A[i] * (1 - f) + A[i + 1] * f; z_.t = t; z_.x = b(F.x); z_.y = b(F.y); z_.z = b(F.z); z_.ps = b(F.ps); z_.ph = b(F.ph); z_.n = b(F.n); z_.th = 0; z_.v = v; z_.druck = Math.max(0, b(D)); z_.sicht = b(S); z_.hirn = b(W); z_.schlag = b(Z); z_.wach = wegAb === null || t < wegAb; if (t < 0) { z_.x -= Math.sin(z_.ps) * v * -t; z_.z += Math.cos(z_.ps) * v * -t; } return z_; };
  const T = []; for (let i = 0; i < m; i += 6) T.push({x: F.x[i], y: F.y[i], z: F.z[i]});
  return {o, P, v, N, r: P.r, a: a_, bei, ende: ende - .02, T, marken: {rollen: Tr, voll: Tr + .22 + dN, raus: Te, gerade: Te + 1.15, wegAb, smin, hmin}, erg};
}
export const brenner = t => ss(.32, .55, t);                                        // Nachbrenner zündet kurz nach dem Start der Szene
