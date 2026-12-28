// Nur Rechnung, ohne Grafik: Atome im Rubin, Licht, Spiegel. Alles in Bildmaßen (Rubin 5 hoch) und stark verlangsamt.
// Ein Atom hat drei Stufen: unten (es ruht), ganz oben (nur kurz, grünes Licht hebt es dorthin) und die mittlere, auf der es wartet (angeregt).
// Rotes Licht trifft ein angeregtes Atom: Ein zweites, gleiches Lichtteilchen entsteht. Es trifft ein ruhendes: Es wird verschluckt. Beides ist gleich wahrscheinlich (Einstein 1916).
export const HOCH = 5, RADIUS = 1.45, REIHEN = 8, JE = 7, ATOME = REIHEN * JE, SPALTE = .92, HINEIN = 7, OBEN = 5.3, UNTEN = -.3;
export const A = 1, PUMPE = 3, TREFF = .4, DURCH = .5, ACHSE = .035, TAKT = 10, TEMPO = 8;      // von selbst leuchten je s · Anregung bei Lampe 100 % · Treffer je Reihe · Durchlass des oberen Spiegels · Anteil, der zufällig längs fliegt · Wege durch den Rubin je s (Rechnung) · Tempo (Bild)
const { PI, sin, cos, sqrt, min, max, round, floor, abs, exp, log, hypot } = Math;
export const spalte = c => c ? { x: SPALTE * cos((c - .5) * PI / 3 - .16), z: SPALTE * sin((c - .5) * PI / 3 - .16) } : { x: 0, z: 0 };        // eine Spalte in der Mitte, sechs darum
export const reiheY = r => .4 + r * .6;
const zittern = (i, k) => { const s = sin(i * 127.1 + k * 311.7) * 43758.5453; return s - floor(s) - .5; };
const FOLGE = []; for (let k = 0; k < JE; k++) for (const r of [0, 5, 2, 7, 4, 1, 6, 3]) FOLGE.push(r * JE + (k * 3 + r * 2) % JE);      // In dieser Reihenfolge regt die Lampe an: Jede Reihe bekommt immer etwa gleich viele.
export const MITTE = 4 * JE;                                                    // dieses Atom sieht man zuerst allein

// Angeregte Atome bei dieser Lampe, wenn kein rotes Licht dazukommt. Rotes Lampenlicht hebt an und holt genauso oft wieder herunter.
export const angeregt = (lampe, rot) => { const W = PUMPE * lampe; return ATOME * W / (W * (rot ? 2 : 1) + A); };
export const verstaerkung = f => REIHEN * log(1 + TREFF * (2 * f - 1));         // so viel wächst (oder schwindet) das Licht auf einem Weg durch den Rubin, als Logarithmus
const VERLUST = log(1 / (1 - DURCH)) / 2;                                       // so viel geht je Weg durch den oberen Spiegel hinaus
export const schwelle = () => { const f = (1 + (exp(VERLUST / REIHEN) - 1) / TREFF) / 2; return { anteil: f, lampe: f / (1 - f) / PUMPE }; };
export const ausbeute = L => { const f = schwelle().anteil; return max(0, ATOME * A * (PUMPE * L * (1 - f) - f)); };                                                  // Licht im Strahl auf Dauer, Teilchen je Sekunde

// ---------- Ein einzelnes Atom ----------
export class Einzel {
  constructor(zufall = Math.random) { this.w = zufall; this.neu(); }
  neu() { this.stufe = 0; this.h = 0; this.t = 0; this.licht = []; this.spuren = []; this.halten = false; this.lahm = 0; this.ereignis = this.ereignis || null; this.glanz = 0; }
  get frei() { return !this.licht.some(p => p.kommt); }                         // nichts ist unterwegs zum Atom
  gruen() { if (this.stufe || !this.frei) return false; this.weg(); this.licht.push({ x: -1.75, y: .32, z: .25, dx: .975, dy: -.18, dz: -.14, gruen: true, kommt: true, t: 0 }); return true; }
  weg() { for (const p of this.licht) p.los = true; }                             // das Paar, das zum Ansehen stehen blieb, fliegt weiter
  get paar() { const p = this.licht.find(p => p.paar && !p.los); return p ? { y: p.y, k: max(0, min(1, (p.y - .55) / .3)) } : null; }
  rot() { if (!this.frei) return false; this.weg(); this.spuren = []; this.licht.push({ x: 0, y: -1.9, z: 0, dx: 0, dy: 1, dz: 0, kommt: true, t: 0 }); return true; }
  schritt(dt) {
    this.lahm = max(0, this.lahm - dt); const s = dt * (this.lahm > 0 ? .42 : 1); this.t += dt; this.glanz = max(0, this.glanz - dt * 1.6);
    const ziel = [0, .7, 1][this.stufe]; this.h += (ziel - this.h) * (1 - exp(-dt * (this.stufe === 1 && this.h > .75 ? 4.5 : 13)));
    if (this.stufe === 2 && this.t > 1.3) { this.stufe = 1; this.t = 0; this.ereignis?.('wartet'); }
    if (this.stufe === 1 && !this.halten && this.t > 2.8 && this.frei) { this.stufe = 0; this.t = 0; this.glanz = 1; const p = this.richtung(); this.licht.push({ x: 0, y: 0, z: 0, ...p, t: 0 }); this.spuren.push(p); this.ereignis?.('selbst'); }
    for (const p of this.licht) {
      p.t += s; const v = p.gruen ? 2.3 : p.paar && !p.los ? max(0, min(1.5, (.9 - p.y) * 2.6)) : p.kommt ? 1.25 : 1.7; p.x += p.dx * v * s; p.y += p.dy * v * s; p.z += p.dz * v * s;
      if (p.kommt && (p.gruen ? p.x > -.06 : p.y > -.04)) {
        p.kommt = false; if (p.gruen) { p.tot = true; this.stufe = 2; this.t = 0; this.ereignis?.('angeregt'); }
        else if (this.stufe) { this.stufe = 0; this.t = 0; this.glanz = 1; this.lahm = 1.5; p.paar = -1; p.t0 = 0; this.licht.push({ x: 0, y: p.y, z: 0, dx: 0, dy: 1, dz: 0, paar: 1, t: p.t }); this.ereignis?.('doppelt'); }
        else { p.tot = true; this.stufe = 1; this.t = 0; this.ereignis?.('schluck'); }
      }
      if (p.paar) p.x += (p.paar * .25 - p.x) * (1 - exp(-s * 5)); if (hypot(p.x, p.y, p.z) > 3.4) p.tot = true;
    }
    this.licht = this.licht.filter(p => !p.tot);
  }
  richtung() {                                                                  // zufällig, aber deutlich anders als vorher und gut zu sehen
    let w, n = 0; const alt = this.spuren.map(p => p.w); do w = 2 * PI * this.w(); while (n++ < 60 && (abs(cos(w)) < .35 || alt.slice(-3).some(a => cos(a - w) > .35))); const z = (this.w() - .5) * .5; return { w, dx: cos(w) * .97, dy: sin(w) * .97, dz: z };
  }
}

// ---------- Der ganze Rubin ----------
export class Rubin {
  constructor(zufall = Math.random) {
    this.w = zufall; this.lampe = 0; this.rot = false; this.spiegel = false; this.licht = []; this.nr = 0; this.ereignis = null; this.lauf = null; this.uhr = 0; this.N = 0; this.phi = 0; this.aus = 0; this.topf = { p: 0, s: 0, d: 0, w: 0 };
    this.atome = [...Array(ATOME)].map((_, i) => { const c = i % JE, r = floor(i / JE), s = spalte(c), m = i === MITTE ? 0 : 1; return { i, c, r, x: s.x + m * zittern(i, 1) * .22, y: reiheY(r) + m * zittern(i, 2) * .16, z: s.z + m * zittern(i, 3) * .22, an: false }; });
  }
  get voll() { let n = 0; for (const a of this.atome) n += a.an; return n; }
  leer() { this.licht = []; this.lauf = null; this.N = this.phi = this.aus = 0; this.topf = { p: 0, s: 0, d: 0, w: 0 }; for (const a of this.atome) a.an = false; }
  melde(art, a, p) { this.ereignis?.(art, a, p); }
  platz(p) { const n = this.nr++, w = n * 2.39996, r = .27 * sqrt((n * .618) % 1); p.ox = r * cos(w); p.oz = r * sin(w); }      // Lichtteilchen einer Spalte fliegen nebeneinander, nicht aufeinander
  strahl(c, y, dy) { const s = spalte(c), p = { c, x: s.x, y, z: s.z, dx: 0, dy, dz: 0, achse: true, t: 0 }; this.platz(p); this.licht.push(p); return p; }
  irgendwohin(a) { const u = 2 * this.w() - 1, w = 2 * PI * this.w(), s = sqrt(1 - u * u), p = { x: a.x, y: a.y, z: a.z, dx: s * cos(w), dy: u, dz: s * sin(w), t: 0 }; this.licht.push(p); return p; }

  // ---------- Versuch: Sieben Lichtteilchen laufen einmal hindurch. Ohne Würfeln, damit gleiche Einstellung gleiches Ergebnis gibt. ----------
  stelle(n) { n = max(0, min(ATOME, round(n))); FOLGE.forEach((i, k) => { const a = this.atome[i], an = k < n; if (a.an !== an) { a.an = an; if (an) this.melde('pumpe', a); } }); }
  schicke() { this.licht = []; this.lauf = { y: -1.2, reihe: 0, mehr: .5, weg: .5, p: [...Array(HINEIN)].map((_, c) => this.strahl(c, -1.2, 1)) }; for (const p of this.lauf.p) p.ox = p.oz = 0; }
  laufe(dt, tempo = 1.8) {                                                      // gibt am Ende die Zahl der Lichtteilchen zurück, die oben herauskommen
    const L = this.lauf; if (!L) return null; L.y += dt * tempo; for (const p of L.p) { p.y = L.y; p.t += dt; }
    while (L.reihe < REIHEN && L.y >= reiheY(L.reihe)) this.treffe(L.reihe++);
    if (L.y > HOCH + 1.7 || !L.p.length) { const n = L.p.length; for (const p of L.p) p.ab = true; this.lauf = null; return n; } return null;
  }
  treffe(r) {
    const L = this.lauf, reihe = this.atome.slice(r * JE, r * JE + JE), an = reihe.filter(a => a.an), ruht = reihe.filter(a => !a.an), m = L.p.length, q = .45 / JE; L.mehr += m * q * an.length; L.weg += m * q * ruht.length;
    const mehr = min(an.length, floor(L.mehr)), weg = min(ruht.length, m, floor(L.weg)), nah = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2; L.mehr = min(1, L.mehr - mehr); L.weg = min(1, L.weg - weg);
    for (let k = 0; k < mehr; k++) { const a = an[k]; a.an = false; const p = this.strahl(a.c, L.y, 1); L.p.push(p); this.melde('doppelt', a, p); }
    for (let k = 0; k < weg; k++) { const a = ruht[k], p = L.p.reduce((u, v) => nah(v, a) < nah(u, a) ? v : u); L.p.splice(L.p.indexOf(p), 1); this.licht.splice(this.licht.indexOf(p), 1); a.an = true; this.melde('schluck', a, p); }
  }

  // ---------- Vorführung der Spiegel: Genau die Hälfte der Atome ist angeregt, darum wird das Licht weder mehr noch weniger. Schräges ist seitlich gleich draußen, längs laufendes pendelt, bis es oben entkommt. ----------
  wege(dt) {
    this.uhr -= dt; if (this.uhr <= 0) { this.uhr = .75; const a = this.atome[floor(this.w() * ATOME)], p = this.irgendwohin(a); if (abs(p.dy) > .7) { p.dy = .5; p.dx = .84; p.dz = .2; } const l = this.licht.filter(q => q.achse && !q.aus); if (l.length < 3) { const q = this.strahl([0, 2, 5].find(c => !l.some(k => k.c === c)), 2.5, 1); q.ox = q.oz = 0; q.rund = 0; } }
    for (const p of this.licht) {
      p.t += dt; if (!p.achse) { p.x += p.dx * 3.4 * dt; p.y += p.dy * 3.4 * dt; p.z += p.dz * 3.4 * dt; if (p.t > 1.25) p.tot = true; continue; }
      p.y += p.dy * 5 * dt; if (p.aus) { if (p.y > HOCH + 8) p.tot = true; } else if (p.y > OBEN && p.dy > 0) { if (++p.rund > 2) p.aus = true; else { p.dy = -1; p.y = 2 * OBEN - p.y; } } else if (p.y < UNTEN && p.dy < 0) { p.dy = 1; p.y = 2 * UNTEN - p.y; }
    }
    this.licht = this.licht.filter(p => !p.tot);
  }

  // ---------- Dauerbetrieb. Zwei Gleichungen (Atome und Licht) bestimmen, wie viel geschieht, der Zufall nur, welches Atom es trifft. ----------
  schritt(dt) { const n = max(1, Math.ceil(dt / .006)); for (let i = 0; i < n; i++) this.rechne(dt / n); this.zeige(dt); return this.aus; }
  rechne(dt) {
    const W = PUMPE * this.lampe * A, f = this.N / ATOME, g = verstaerkung(f), saat = ACHSE * A * this.N, t = this.topf; let netto = 0;
    if (this.spiegel) { netto = g * TAKT * this.phi; this.phi = max(0, this.phi + dt * (netto - VERLUST * TAKT * this.phi + saat)); this.aus = VERLUST * TAKT * this.phi; }
    else { const G = exp(g); this.aus += (saat / 2 * (abs(g) < .01 ? 1 : (G - 1) / g) - this.aus) * min(1, dt * 6); this.phi = 0; }                 // ohne Spiegel nur ein einziger Weg
    const hoch = W * (ATOME - this.N), runter = this.rot ? W * this.N : 0, selbst = A * this.N; this.N = max(0, min(ATOME, this.N + dt * (hoch - runter - selbst - netto))); t.p += hoch * dt; t.w += runter * dt; t.s += selbst * dt; t.d += max(0, netto) * dt;
  }
  zeige(dt) {
    const t = this.topf, w = this.w, wahl = an => { const l = this.atome.filter(a => a.an === an); return l[floor(w() * l.length)]; }, q = TREFF * (1 - 2 * this.N / ATOME);
    while (t.p >= 1) { t.p--; const a = wahl(false); if (a) { a.an = true; this.melde('pumpe', a); } }
    while (t.w >= 1) { t.w--; const a = wahl(true); if (a) { a.an = false; const p = this.irgendwohin(a), l = hypot(a.x, a.z) || 1; p.dx = -a.x / l * .96; p.dz = -a.z / l * .96; p.dy = .2; this.melde('weg', a, p); } }
    while (t.s >= 1) { t.s--; const a = wahl(true); if (a) { a.an = false; this.melde('selbst', a, w() < ACHSE ? this.strahl(a.c, a.y, w() < .5 ? 1 : -1) : this.irgendwohin(a)); } }
    while (t.d >= 1) { t.d--; const l = this.licht.filter(p => p.achse && !p.aus && p.y > .2 && p.y < 4.8), q = l[floor(w() * l.length)]; let a = wahl(true); if (!a) continue; if (q) for (const b of this.atome) if (b.an && abs(b.y - q.y) < abs(a.y - q.y) - .05) a = b; a.an = false; if (this.licht.length < 320) this.melde('doppelt', a, this.strahl(a.c, q ? q.y : a.y, q ? q.dy : w() < .5 ? 1 : -1)); }
    const zuviel = this.voll - this.N; if (abs(zuviel) > 1.6) { const a = wahl(zuviel > 0); if (a) a.an = zuviel < 0; }                          // kleine Abweichung vom Mittelwert ausgleichen
    for (const p of this.licht) {
      p.t += dt; if (!p.achse) { p.x += p.dx * 4.5 * dt; p.y += p.dy * 4.5 * dt; p.z += p.dz * 4.5 * dt; if (p.t > 1.25) p.tot = true; continue; }
      const y0 = p.y; p.y += p.dy * TEMPO * dt; if (p.aus || p.ab) { if (p.y > HOCH + 14 || p.y < -3) p.tot = true; continue; }
      if (q > 0 && p.y > .4 && p.y < 4.6 && w() < q * TEMPO * dt / .6) { p.tot = true; const l = this.atome.filter(a => !a.an && abs(a.y - p.y) < .5); if (l.length) this.melde('schluck', l[floor(w() * l.length)], p); continue; }
      if (p.y > OBEN && p.dy > 0) { if (this.spiegel && w() > DURCH) { p.dy = -1; p.y = 2 * OBEN - p.y; this.platz(p); } else p.aus = true; } else if (p.y < UNTEN && p.dy < 0) { if (this.spiegel) { p.dy = 1; p.y = 2 * UNTEN - p.y; this.platz(p); } else p.aus = true; }
    }
    this.licht = this.licht.filter(p => !p.tot);
  }
}
// ---------- Ziel: Hat der Strahl lange genug kräftig geleuchtet, geht der Lichtblitz zum Mond los. ----------
export class Ziel { constructor() { this.neu(); } neu() { this.warm = this.hell = 0; this.ganz = true; } schritt(dt, aus) { if (!this.ganz) return false; this.warm = max(0, this.warm + dt * (aus * .1 - .75 * this.warm)); this.hell = this.warm > 1 ? this.hell + dt : 0; if (this.hell > 3.2) { this.ganz = false; return true; } return false; } }
