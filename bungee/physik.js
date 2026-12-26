// Der Sprung wird einmal ganz durchgerechnet; danach lässt sich jeder Zeitpunkt anwählen (vor und zurück).
// Einheiten SI. y hoch (Wasser 0, Fahrbahn 100), z von der Brücke weg. Der Körper dreht sich in der y-z-Ebene.
// G ist die Schwerkraft auf der Erde. Gefühltes Gewicht und Belastungsgrenze zählen immer in Erdgewichten, auch wenn der Sprung anderswo stattfindet.
export const G = 9.81, BODEN = 100.0, ANKER = [0, 99.32, 6.8], KANTE = 7.25;
export const LA = .93;                     // Schwerpunkt → Fußgelenke
export const LK = .82;                     // Schwerpunkt → Scheitel
export const HZ = 120, N = 56;             // gespeicherte Bilder je Sekunde, Punkte des Seils
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const RHO = 1.2, CWA = .24, DAEMPF = .042, GRENZE = 3.5;
export const T0 = -1.7;                    // Beginn: Stand auf der Kante

// m Masse in kg, L Seillänge ungedehnt in m, D Federhärte in N/m, g Fallbeschleunigung in m/s². Luft, Schlucht und Absprung bleiben überall gleich.
export function rechne({m, L, D, g: gr = G}) {
  const dt = 1 / 960, je = 960 / HZ, c = DAEMPF * 2 * Math.sqrt(D * m), I = m * .098;      // Trägheitsmoment des gestreckten Körpers um den Schwerpunkt
  const R = {m, L, D, g: gr, t: [], y: [], z: [], th: [], v: [], F: [], n: [], W: [], sl: [], arm: [], bein: [], om: []};
  // th: Winkel des Körpers, 0 = aufrecht (Füße unten), π = kopfüber
  let t = T0, th = .02, om = 0, y = BODEN + LA + .06, z = KANTE - .05, vy = 0, vz = 0, F = 0, frei = false, slack = true, arm = 0, bein = 0;
  const fuss = [BODEN + .06, KANTE - .05]; let k = 0, tS = null, tV = 0, vMax = 0, tT = null, yMin = 1e9, tO = null, nMax = 0, ende = 16 * Math.max(1, Math.sqrt(G / gr)), tN;
  while (t < ende) {
    let n = gr / G, W = 0;
    if (!frei) {      // Anlehnen über die Kante, dann Absprung aus den Beinen
      const u = ss(-.95, 0, t), g = ss(-1.0, -.45, t) * (1 - ss(-.42, -.02, t));       // u: Kippen, g: in die Knie gehen
      th = .02 + .50 * u * u; const l = LA * (1 - .13 * g) + .06 * ss(-.2, 0, t);
      const ny = fuss[0] + Math.cos(th) * l, nz = fuss[1] + Math.sin(th) * l; vy = (ny - y) / dt; vz = (nz - z) / dt; y = ny; z = nz; bein = g;
      if (t >= -dt / 2) { frei = true; vy = Math.max(vy, .55); vz = Math.max(vz, 1.9); om = 1.55; }
      R.v0 = [vy, vz];
    } else {
      const fy = y - Math.cos(th) * LA, fz = z - Math.sin(th) * LA, dy = ANKER[1] - fy, dz = ANKER[2] - fz, l = Math.hypot(dy, dz), x = l - L;
      const vfy = vy + Math.sin(th) * LA * om, vfz = vz - Math.cos(th) * LA * om, vl = -(vfy * dy + vfz * dz) / l;      // Dehngeschwindigkeit
      F = x > 0 ? Math.max(0, D * x + c * vl * ss(0, 1.5, x)) : 0;
      if (x > 0 && tS === null) tS = t;
      if (tT !== null && x <= 0 && slack) { slack = false; om += .75; }      // das Seil lässt los: der Körper kommt leicht ins Drehen
      const V = Math.hypot(vy, vz), k_ = .5 * RHO * CWA * V; W = k_ * V;
      const ay = -gr + (F * dy / l - k_ * vy) / m, az = (F * dz / l - k_ * vz) / m;
      // Drehmoment des Seils an den Füßen (Hebel LA); im freien Fall hält der Springer die Haltung selbst
      let M = -LA * (-Math.sin(th) * F * dy / l + Math.cos(th) * F * dz / l) ;
      const halt = Math.exp(-F / (m * 2)) * (tT === null ? 1 : .10), ziel = Math.PI * .985;
      M += I * halt * (9.5 * (ziel - th) - 5.2 * om) - I * om * (.22 + .9 * Math.min(1.5, F / (m * G)));
      om += M / I * dt; th += om * dt; vy += ay * dt; vz += az * dt; y += vy * dt; z += vz * dt;
      n = Math.hypot(ay + gr, az) / G;                                  // so viel Mal das eigene Erdgewicht spürt man
      if (V > vMax && tT === null) { vMax = V; tV = t; }
      if (y < yMin) { yMin = y; } else if (tT === null && t > .5 && vy > 0) { tT = t; R.FMax = F; }
      if (tT !== null && tO === null && vy < 0) { tO = t; ende = t + .9; }
      nMax = Math.max(nMax, n); if (tN === undefined && y < .42) tN = t;
      bein += (0 - bein) * dt * 5;
    }
    // Arme folgen verzögert dem, was der Körper spürt: 0 ausgebreitet, 1 vom Zug nach unten gehängt
    const zug = frei ? ss(.35, 1.5, F / (m * G)) : 0; arm += (zug - arm) * dt * (zug > arm ? 7 : 2.6);
    if (k++ % je === 0) { R.t.push(t); R.y.push(y); R.z.push(z); R.th.push(th); R.v.push(Math.hypot(vy, vz) * (frei ? 1 : 0)); R.F.push(F); R.n.push(n); R.W.push(W); R.arm.push(arm); R.bein.push(bein); R.om.push(om); }
    t += dt;
  }
  Object.assign(R, {tSeil: tS, tVmax: tV, vMax, tTief: tT, yMin, tOben: tO, nMax, ende, kopf: yMin - LK});
  R.ok = R.kopf > 4; R.puppe = R.ok && nMax > GRENZE; R.grund = !R.ok ? 'wasser' : R.puppe ? 'zug' : '';      // ok: das Seil hält den Fall über dem Wasser auf. puppe: zu viel für einen Menschen, es springt die Testpuppe
  if (!R.ok) { R.tNass = tN; R.ende = Math.min(ende, tN !== undefined ? tN + 1.9 : tT + 2.2); }      // der Sandsack: bis er im Wasser liegt oder wieder steigt
  return R;
}
// Zustand zu einem beliebigen Zeitpunkt
export function bei(R, t) {
  const u = Math.min(R.t.length - 1.001, Math.max(0, (t - T0) * HZ)), i = u | 0, f = u - i, o = {t};
  for (const k of ['y', 'z', 'th', 'v', 'F', 'n', 'W', 'arm', 'bein', 'om']) o[k] = R[k][i] * (1 - f) + R[k][i + 1] * f;
  o.fuss = [0, o.y - Math.cos(o.th) * LA, o.z - Math.sin(o.th) * LA]; o.kopf = [0, o.y + Math.cos(o.th) * LK, o.z + Math.sin(o.th) * LK];
  return o;
}
// Das Seil als Kette mit eigenem Gewicht, zwischen Anker und Füßen geführt. Rückgabe: Float32Array (Bilder × N × 3)
export function seil(R) {
  const n = R.t.length, S = new Float32Array(n * N * 3), sub = 3, dt = 1 / HZ / sub, p = new Float64Array(N * 3), q = new Float64Array(N * 3);
  const f0 = bei(R, T0).fuss;
  for (let i = 0; i < N; i++) { const u = i / (N - 1), d = u < .5 ? u * 2 : 2 - 2 * u; p[3 * i] = .34 * Math.sin(u * 3.14); p[3 * i + 1] = ANKER[1] + (f0[1] - ANKER[1]) * u - d * R.L / 2 * .98; p[3 * i + 2] = ANKER[2] + (f0[2] - ANKER[2]) * u + .35 * Math.sin(u * 3.14); }
  q.set(p);
  const schritt = (f, w) => {
    const g = R.g * dt * dt, dl = Math.hypot(f[1] - ANKER[1], f[2] - ANKER[2]), r = Math.max(R.L, dl) / (N - 1), straff = dl > R.L * .995;
    for (let i = 1; i < N - 1; i++) { const a = 3 * i; for (let k = 0; k < 3; k++) { const v = (p[a + k] - q[a + k]) * w; q[a + k] = p[a + k]; p[a + k] += v - (k === 1 ? g : 0); } }
    for (let it = 0; it < 20; it++) {
      p[0] = ANKER[0]; p[1] = ANKER[1]; p[2] = ANKER[2]; const e = 3 * (N - 1); p[e] = f[0]; p[e + 1] = f[1]; p[e + 2] = f[2];
      for (let j = 0; j < N - 1; j++) {
        const i = it & 1 ? N - 2 - j : j, a = 3 * i, b = a + 3, dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-9;
        if (l < r && !straff) { if (l > r * .9) continue; }
        const wa = i === 0 ? 0 : 1, wb = i === N - 2 ? 0 : 1, k = (l - (l < r && !straff ? r * .9 : r)) / l / (wa + wb || 1);
        p[a] += dx * k * wa; p[a + 1] += dy * k * wa; p[a + 2] += dz * k * wa; p[b] -= dx * k * wb; p[b + 1] -= dy * k * wb; p[b + 2] -= dz * k * wb;
      }
    }
  };
  for (let k = 0; k < 900; k++) schritt(f0, .985);
  for (let i = 0; i < n; i++) {
    for (let s = 0; s < sub; s++) schritt(bei(R, R.t[i] + (s - sub + 1) * dt).fuss, .9988);
    S.set(p, i * N * 3);
  }
  return S;
}
