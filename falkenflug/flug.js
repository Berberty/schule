// Flug des Falken aus Kraeften gerechnet: Gewicht, Luftwiderstand, Auftrieb. Beim Laden einmal in 1/240 s durchgerechnet, danach nur noch nachgeschlagen.
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t, G = Math.PI / 180;
export const g = 9.81, MASSE = 1.0, RHO = 1.15;           // Weibchen, rund 1 kg; Luft in rund 900 m ueber dem Meer
// Stirnflaeche mal Widerstandsbeiwert (m²): angelegt 0,0020 (Tropfenform), ausgebreitet 0,0085. Spannweite und Flaeche schrumpfen beim Anlegen.
export const cwA = f => mi(.0085, .0020, ss(0, 1, Math.pow(f, .8))), spann = f => mi(1.02, .16, ss(0, 1, f));
export const vEnd = f => Math.sqrt(2 * MASSE * g / (RHO * cwA(f)));
export function fliege(o = {}) {
  const nMax = o.last ?? 7, fSturz = o.falt ?? 1, win = (o.winkel ?? 68) * G, yZiel = o.ziel ?? 16, dt = 1 / 240, T = [], tB = o.tB ?? 4.2;
  let t = 0, x = o.x ?? -136, y = o.y ?? 676, z = o.z ?? 420, v = 17, th = -4 * G, psi = (o.psi ?? 86) * G, n = 1, ph = 0, phv = 0, f = .06, phase = 0, tC = 0, tD = 0, tE = 0, tende = 1e9;
  const zug = (n1, dn, dt) => n1 + Math.max(-dn * dt, Math.min(dn * dt, 0));
  while (t < 60 && t < tende) {
    // Steuerung: gewuenschte Last n (Auftrieb / Gewicht), Schraeglage ph, Faltung f
    let nZ, phZ, fZ, wn = 6, wp = 4.2, wf = 5;
    if (phase === 0) { nZ = Math.cos(th) + (-4 * G - th) * 2; phZ = 7 * G * Math.sin(t * 1.3 + .4) - 16 * G * ss(tB - 1.1, tB, t); fZ = .08; if (t > tB) phase = 1; }
    if (phase === 1) { phZ = -150 * G; nZ = ph < -1.1 ? 1.15 : .75; fZ = .42; wp = 5.2; if (th < -46 * G) { phase = 2; tC = t; } }
    if (phase === 2) { phZ = 0; const a = t - tC; nZ = Math.max(-.2, Math.cos(th) / Math.max(.3, Math.cos(ph)) + (-win - th) * 3.2) * ss(.1, .9, a); fZ = mi(.42, fSturz, ss(0, .9, a)); wp = 3.6; wf = 4;
      // Hoehe, die das Abfangen braucht: Kreisbogen mit v²/((n-cos)g), dazu Einleiten
      const R = v * v / ((nMax * .93 - .75) * g), hBr = R * (1 - Math.cos(th)) + v * Math.sin(-th) * .26; if (y - yZiel < hBr) { phase = 3; tD = t; } }
    if (phase === 3) { phZ = 0; nZ = nMax; fZ = Math.min(fSturz, .56); wn = 5.5; wf = 7; const rest = v * v * (1 - Math.cos(th)) / Math.max(2, y - yZiel) / g + Math.cos(th); if (t - tD > .55) nZ = Math.max(1, Math.min(nMax * 1.12, rest)); if (th > -2.2 * G) { phase = 4; tE = t; tende = t + (o.aus ?? 4.6); } }
    if (phase === 4) { const a = t - tE; phZ = -38 * G * ss(.7, 1.9, a); const tz = 7 * G * ss(.2, 1.6, a); nZ = (Math.cos(th) + (tz - th) * 5) / Math.max(.6, Math.cos(ph)); fZ = mi(.42, .10, ss(.2, 2.2, a)); wn = 7; wp = 2.6; wf = 2.4; }
    const w2 = wp * 1.55; n += (nZ - n) * (1 - Math.exp(-wn * dt)); phv += (w2 * w2 * (phZ - ph) - 2 * w2 * phv) * dt; ph += phv * dt; f += (fZ - f) * (1 - Math.exp(-wf * dt));
    const q = .5 * RHO * v * v, L = n * MASSE * g, D = q * cwA(f) + L * L / (q * Math.PI * spann(f) ** 2 * .85);
    T.push({t, x, y, z, v, th, psi, ph, n, f, D, L, phase});
    v += (-g * Math.sin(th) - D / MASSE) * dt; const dth = g * (n * Math.cos(ph) - Math.cos(th)) / v; psi += g * n * Math.sin(ph) / (v * Math.max(.25, Math.cos(th))) * dt; th += dth * dt;
    x += v * Math.cos(th) * Math.sin(psi) * dt; y += v * Math.sin(th) * dt; z -= v * Math.cos(th) * Math.cos(psi) * dt; t += dt;
  }
  const N = T.length, K = Object.keys(T[0]), marken = {kippen: tB, sturz: tC, abfangen: tD, gerade: tE, ende: T[N - 1].t};
  marken.vmax = Math.max(...T.map(e => e.v)); marken.nmax = Math.max(...T.map(e => e.n)); marken.tv = T.find(e => e.v === marken.vmax).t;
  function bei(t, a = {}) { const s = Math.max(0, Math.min(N - 1.001, t / dt)), i = Math.floor(s), u = s - i; for (const k of K) a[k] = T[i][k] + (T[i + 1][k] - T[i][k]) * u; a.t = t; a.phase = T[i].phase; return a; }
  return {bei, ende: marken.ende, marken, T};
}
