// Flug und Körper, einmal gerechnet und danach nur noch nachgeschlagen: alles folgt aus der Zeit t.
export const g = 9.81, MASSE = 7500, FLAECHE = 30, RHO = 1.2, CA_MAX = 1.45, N_MAX = 9.05, N_KAMERA = 12, DRUECK = {mensch: -3, kamera: -6}, MMHG = 23, SCHALL = 340;   // 23 mmHg: Blutsäule vom Herzen zum Auge (30 cm) je g
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t;
export const last = (v, r) => Math.hypot(1, v * v / r / g);                       // gefühltes Vielfaches des Gewichts in der waagerechten Kurve
export const lastFluegel = v => .5 * RHO * v * v * FLAECHE * CA_MAX / (MASSE * g); // mehr geben die Flügel bei diesem Tempo nicht her
export const radius = (v, n) => v * v / (g * Math.sqrt(n * n - 1));
export function pruefe(v, r, kamera) { const w = last(v, r), nf = lastFluegel(v), hoch = kamera ? N_KAMERA : 9; let n = w, grund = ''; if (n > hoch + .05) { n = hoch; grund = 'rechner'; } if (n > nf) { n = nf; grund = 'langsam'; } return {n, r: grund ? radius(v, n) : r, wunsch: w, grund, a: v * v / (grund ? radius(v, n) : r)}; }
const H = 1 / 240;
export const ENG = .75, SCHWARZ = .16;                                             // darunter gilt der Blick als eng oder schwarz (Anzeige und Ergebnis)
const felder = m => Object.fromEntries(['x', 'y', 'z', 'ps', 'th', 'ph', 'n', 'v'].map(k => [k, new Float64Array(m)]));
function kurve(o, welt) {
  const P = pruefe(o.v, o.r, o.kamera), v = o.v, N = P.n, PHI = Math.acos(1 / N), Tr = 1.55, dR = .85, dN = 1.15, a_ = v * v / P.r, om = a_ / v;
  // Lastverlauf: erst rollen, dann ziehen; aus der Kurve heraus umgekehrt. Die Dauer der Kurve ergibt sich aus 180 Grad.
  const verl = (t, Te) => { const e1 = ss(Tr + .22, Tr + .22 + dN, t), e2 = ss(Te, Te + .8, t), n = 1 + (N - 1) * e1 * (1 - e2), ph = PHI * ss(Tr, Tr + dR, t) * (1 - ss(Te + .25, Te + 1.15, t)); return [n, ph]; };
  const winkel = Te => { let w = 0; for (let t = 0; t < Te + 1.3; t += .01) { const [n, ph] = verl(t, Te); w += Math.max(0, n * Math.sin(ph)) * g / v * .01; } return w; };
  let lo = Tr + 1, hi = Tr + Math.PI / om + 6; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; winkel(m) < Math.PI ? lo = m : hi = m; } const Te = Math.min((lo + hi) / 2, Tr + 13.5), ende = Te + 3.3, m = Math.ceil(ende / H) + 2;
  const F = felder(m);
  let x = 0, z = 0, ps = -Math.PI / 2, mx = 1e9, iz = 0; // ps: Kurs, 0 = -z, -pi/2 = -x (auf die Wand zu); Linkskurve: ps nimmt ab
  for (let i = 0; i < m; i++) { const t = i * H, [n, ph] = verl(t, Te); F.x[i] = x; F.z[i] = z; F.ps[i] = ps; F.ph[i] = ph; F.n[i] = n; F.v[i] = v; ps -= n * Math.sin(ph) * g / v * H; x += Math.sin(ps) * v * H; z -= Math.cos(ps) * v * H; if (x < mx) { mx = x; iz = z; } }
  const dx = welt.wand + welt.abstand - mx, dz = welt.zs - iz; let hoch = welt.hoehe; for (let i = 0; i < m; i++) { F.x[i] += dx; F.z[i] += dz; if (i % 12 === 0 && i > 84) hoch = Math.max(hoch, welt.boden(F.x[i], F.z[i]) + 26); } for (let i = 0; i < m; i++) F.y[i] = hoch;   // die ganze Szene in gleicher Höhe: So passt die Last genau zur Bahn
  return Object.assign(F, {m, P, N, r: P.r, a: a_, ende, marken: {rollen: Tr, voll: Tr + .22 + dN, raus: Te, gerade: Te + 1.15}});
}
// Looping und Drücken: Flug in einer senkrechten Ebene, am Fels entlang über den See (Kurs -z). Die Höhe kostet Tempo: v² = v0² - 2 g h; der Schub gleicht nur den Luftwiderstand aus.
function senkrecht(o, welt) {
  const loop = o.art === 'looping', T0 = 1.55, dN = 1.15, v0 = o.v, N = loop ? (o.kamera ? N_KAMERA : 9) : DRUECK[o.kamera ? 'kamera' : 'mensch'], AB = 4, start = loop ? 0 : 35 * Math.PI / 180, ruhe = Math.cos(start), mm = Math.ceil(40 / H), F = felder(mm);
  // Lastverlauf: Looping = ziehen, bis der Kreis geschlossen ist; Drücken = über die Kuppe drücken bis 35 Grad abwärts, dann mit 4 g abfangen
  const flug = (Te, Tz, bis = 99) => { let y = 0, z = 0, th = start, i = 0, tief = 0; const ende = Math.min(bis, loop ? Te + dN + 2.4 : Tz + dN + 1.6), m = Math.min(mm, Math.ceil(ende / H) + 2);
    for (; i < m; i++) { const t = i * H, v = Math.sqrt(Math.max(900, v0 * v0 - 2 * g * y)), e = ss(T0, T0 + dN, t); let n;
      if (loop) n = 1 + (N - 1) * e * (1 - ss(Te, Te + dN, t)); else { const f = ss(Te, Te + dN, t), q = ss(Tz, Tz + dN, t); n = mi(mi(ruhe, N, e), AB, f) * (1 - q) + q * Math.cos(th); }
      n = Math.max(Math.min(n, lastFluegel(v)), -.7 * lastFluegel(v)); // nach unten tragen gewölbte Flügel weniger
       F.y[i] = y; F.z[i] = z; F.th[i] = th; F.n[i] = n; F.v[i] = v; th += (n - Math.cos(th)) * g / v * H; y += Math.sin(th) * v * H; z -= Math.cos(th) * v * H; tief = Math.min(tief, y); }
    return {m, th, tief, ende}; };
  const suche = (f, lo, hi) => { for (let i = 0; i < 26; i++) { const c = (lo + hi) / 2; f(c) ? lo = c : hi = c; } return (lo + hi) / 2; }, tief = Te => { let w = 9; flug(Te, 38, Te + dN + .5); for (let i = 0; i * H < Te + dN + .4; i++) w = Math.min(w, F.th[i]); return w; };
  const Te = loop ? suche(c => flug(c, 0).th < 2 * Math.PI, T0 + 1, 34) : suche(c => tief(c) > -start, T0 + .5, 16), Tz = loop ? 0 : suche(c => flug(Te, c).th < 0, Te + dN, 30), {m, tief: ab, ende} = flug(Te, Tz);
  let hoch = 0, zw = 0, io = 0; for (let i = 0; i < m; i++) if (F.y[i] > hoch) { hoch = F.y[i]; zw = F.z[i]; io = i; }
  const vr = loop ? v0 : F.v[io]; let nx = 0; for (let i = 0; i < m; i++) if (loop ? F.n[i] > nx : F.n[i] < nx) nx = F.n[i];
  const dy = (loop ? 42 : 95) - ab, dz = (loop ? 120 : -100) - zw; for (let i = 0; i < m; i++) { F.x[i] = welt.ufer; F.y[i] += dy; F.z[i] += dz; }
  return Object.assign(F, {m, P: null, N: nx, langsam: Math.abs(nx) < Math.abs(N) - .05, vr, r: vr * vr / g / Math.abs(nx - 1), a: Math.abs(nx - 1) * g, ende, hoch, oben: hoch + dy, marken: {rollen: T0, voll: T0 + dN, raus: Te, gerade: loop ? Te + dN : Tz + dN, ab: Tz, oben: io * H}});
}
// Überflug: geradeaus dicht über dem See, vorbei an einem Boot. Über 340 m/s holt der Jet seinen eigenen Schall ein: Am Boot ist es still, bis der Knall ankommt.
function flach(o, welt) {
  const v = o.v, tv = Math.min(7.4, 2880 / v), ende = tv + 4.4, m = Math.ceil(ende / H) + 2, F = felder(m), boot = welt.boot, y = 36; for (let i = 0; i < m; i++) { F.x[i] = welt.ufer; F.y[i] = y; F.z[i] = boot[2] + v * (tv - i * H); F.n[i] = 1; F.v[i] = v; }
  const D = Math.hypot(boot[0] - welt.ufer, y - boot[1]), ma = v / SCHALL; // vorbei: der Jet ist dem Boot am nächsten; tief: ab hier entfernt er sich auch für das Ohr
  return Object.assign(F, {m, P: null, N: 1, r: Infinity, a: 0, ende, marken: {rollen: .6, voll: 1.2, raus: tv, gerade: tv + 1, vorbei: tv, tief: tv + D / SCHALL + .1, knall: ma > 1 ? tv + D / SCHALL * Math.sqrt(1 - 1 / ma / ma) : null}});
}
/** @param o {art: 'kurve'|'looping'|'druecken'|'schall', v in m/s, r in m (nur Kurve), schutz 0|1, kamera: leerer Sitz mit Kamera}; wand: x der Felswand in Flughöhe, zs: z des Scheitels, boden(x,z) Geländehöhe */
export function plane(o, welt) {
  const F = ({looping: senkrecht, druecken: senkrecht, schall: flach}[o.art] ?? kurve)(o, welt), {m, N, marken: M} = F;
  // Körper: Blutdruck am Auge, Vorrat an Sauerstoff in Netzhaut und Gehirn
  const D = new Float64Array(m), S = new Float64Array(m), W = new Float64Array(m), Z = new Float64Array(m); let hmin = 1, schlag = 0, ref = 0, anz = 0, press = 0, s = 1, h = 1, weg = false, wegAb = null, smin = 1, rot = 0, rmax = 0; const X = new Float64Array(m);
  for (let i = 0; i < m; i++) { const t = i * H, n = F.n[i], q = o.schutz ? ss(1.8, 4, n) : 0; schlag += mi(1.6, 2.7, ss(1.5, 8.5, n)) * (1 - .45 * ss(0, -3, n)) * H; Z[i] = schlag; ref += ((F.n[Math.max(0, i - 480)] > 1.6 ? 20 : 0) - ref) * H / 7; anz += (q * 32 - anz) * H / .35; const at = o.schutz ? Math.exp(-((((t - 2.1) % 3 + 3) % 3 - 1.5) ** 2) / .035) : 0; press += (q * 96 * (1 - .30 * at) - press) * H / .22;
    const d = 120 + ref + anz + press - MMHG * n; D[i] = d; // Druck am Auge; unter etwa 50 mmHg fehlt es am Rand der Netzhaut, unter 20 ganz (Augeninnendruck)
    const ziel = ss(8, 62, d); s += (ziel - s) * H / (ziel < s ? 1.75 : 1.1); const hz = ss(-6, 34, d); h += hz < .55 ? -H / 5.6 * (1 - hz / .55) : (1 - h) * H / 1.6; h = kl(h); if (h <= 0 && !weg) { weg = true; wegAb = t; } if (weg) h = 0; S[i] = weg ? 0 : s; W[i] = h; rot += (ss(-1, -3.4, n) - rot) * H / .9; X[i] = rot; rmax = Math.max(rmax, rot); // Blut staut sich im Kopf: rotes Sehen ab etwa -2 bis -3 g
    if (o.kamera) { D[i] = 95; S[i] = W[i] = 1; X[i] = 0; weg = false; wegAb = null; continue; } smin = Math.min(smin, S[i]); hmin = Math.min(hmin, W[i]); }
  const erg = o.art === 'schall' ? (F.marken.knall ? 'danach' : o.v > .93 * SCHALL ? 'gleich' : 'vorher') : o.kamera ? 'kamera' : weg ? 'weg' : rmax > .4 ? 'rot' : smin < ENG ? 'eng' : 'klar';
  const bei = (t, z_ = {}) => { const q = kl(t / H, 0, m - 1.001), i = q | 0, f = q - i, b = A => A[i] * (1 - f) + A[i + 1] * f; z_.t = t; z_.x = b(F.x); z_.y = b(F.y); z_.z = b(F.z); z_.ps = b(F.ps); z_.ph = b(F.ph); z_.n = b(F.n); z_.th = b(F.th); z_.v = b(F.v); z_.rot = b(X); z_.druck = Math.max(0, b(D)); z_.sicht = b(S); z_.hirn = b(W); z_.schlag = b(Z); z_.wach = wegAb === null || t < wegAb; if (t < 0) { const w = z_.v * -t * Math.cos(z_.th); z_.x -= Math.sin(z_.ps) * w; z_.z += Math.cos(z_.ps) * w; z_.y -= z_.v * -t * Math.sin(z_.th); } return z_; };
  const T = []; for (let i = 0; i < m; i += 6) T.push({x: F.x[i], y: F.y[i], z: F.z[i]});
  return {o, P: F.P, v: o.v, N, r: F.r, vr: F.vr, a: F.a, hoch: F.hoch, oben: F.oben, senk: F.hoch !== undefined, schall: o.art === 'schall', langsam: F.langsam ?? F.P?.grund === 'langsam', bei, ende: F.ende - .02, T, marken: {...M, wegAb, smin, hmin, rmax}, erg};
}
export const brenner = t => ss(.32, .55, t);                                        // Nachbrenner zündet kurz nach dem Start der Szene
