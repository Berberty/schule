// Fachwerkbrücke als Massen und Federn: Dieselbe Rechnung trägt, verbiegt, reißt, knickt und stürzt ein. Längen in Metern, Massen in Tonnen, Kräfte in Kilonewton. Ohne Bild, auch in node lauffähig.
const { min, max, abs, hypot, cos, sin, sign, random } = Math;
export const FELD = 6, HOEHE = 6.2, HALB = 18, WASSER = -12.5, GRUND = -15.2, G = 9.81, DT = 1 / 1200;
export const klemme = (x, a, b) => min(b, max(a, x));
// Schlucht im Schnitt: Straße, Widerlager, Hang, Flussbett
export const boden = x => { const a = abs(x); if (a > HALB + .7) return -.35; const t = klemme((a - 8) / 10, 0, 1); return GRUND + 10.5 * t ** 1.5; };
// Jede Gruppe steht links und gespiegelt rechts, wie bei echten Brücken. Knoten: u0 bis u6 unten, o1 bis o5 oben
const sp = n => n[0] + (6 - n[1]);
const paar = (a, b) => { const r = [[a, b]], q = [sp(a), sp(b)]; if (!(q.includes(a) && q.includes(b))) r.push(q); return r; };
export const GRUPPEN = { ende: paar('u0', 'o1'), gurt1: paar('o1', 'o2'), gurt2: paar('o2', 'o3'), p1: paar('u1', 'o1'), p2: paar('u2', 'o2'), p3: paar('u3', 'o3'), d2z: paar('o1', 'u2'), d2d: paar('u1', 'o2'), d3z: paar('o2', 'u3'), d3d: paar('u2', 'o3') };
export const MUSTER = { ende: 1, gurt1: 1, gurt2: 1, p1: 1, p2: 1, p3: 1, d2z: 1, d3z: 1 };
export const ort = n => ({ x: -HALB + FELD * n[1], y: n[0] === 'u' ? 0 : HOEHE });
const ART = [null, { ea: 9e4, zug: 850, knick: 6400, m: .085 }, { ea: 2e5, zug: 1900, knick: 16500, m: .18 }];      // dünn, dick. knick: geteilt durch die Länge, denn gedrungene Stäbe knicken nicht rein elastisch. m: Tonnen je Meter
const laenge = (a, b) => { const p = ort(a), q = ort(b); return hypot(p.x - q.x, p.y - q.y); };
export const stahl = bau => Object.entries(bau).reduce((s, [g, d]) => s + (d ? GRUPPEN[g].reduce((t, [a, b]) => t + laenge(a, b), 0) * ART[d].m * 2 : 0), 0);      // beide Seiten der Brücke
export const WAGEN = t => t < 5 ? { t, l: 5.4, h: 2.3, r: .42, rad: [-1.7, 1.7] } : t < 41 ? { t, l: 11.5, h: 3.5, r: .5, rad: [-4.6, -3.2, -1.8, 4.1] } : { t, l: 15.5, h: 4.1, r: .5, rad: [-7, -5.4, -3.8, -2.2, -.6, 1, 5.6] };

export class Bruecke {
  constructor(bau = {}, zufall = random, ruht = false) {      // ruht: nur zum Ansehen beim Bauen
    this.bau = { ...bau }; this.z = zufall; this.t = 0; this.stoesse = []; this.ereignis = []; this.wagen = null; this.k = {}; this.knoten = []; this.staebe = []; this.biege = [1, 1, 1, 1, 1].map(() => 1); this.kb = bau.ende ? 320 : 965; this.fb = (208 + 8 * zufall()) * this.kb / 965; this.hinueber = false;
    for (let i = 0; i < 7; i++) this.neu('u' + i, 4.2); for (let i = 0; i < 6; i++) this.stab('u' + i, 'u' + (i + 1), { ea: 1.6e5, zug: 2600, knick: 1e9, m: .02 }, null, true);
    for (const g in bau) if (bau[g]) GRUPPEN[g].forEach(([a, b], i) => { for (const n of [a, b]) if (!this.k[n]) this.neu(n, .5); this.stab(a, b, ART[bau[g]], g, false, bau[g], i); });
    this.k.u0.fest = this.k.u6.rolle = true; this.kipp = Object.values(bau).some(Boolean) && !this.starr(); if (!ruht) this.setzen();
  }
  neu(n, m, x, y) { const p = n ? ort(n) : { x, y }, k = { n, x: p.x, y: p.y, x0: p.x, y0: p.y, vx: 0, vy: 0, m, fx: 0, fy: 0, i: this.knoten.length, z: 0, vz: 0 }; if (n) this.k[n] = k; this.knoten.push(k); return k; }
  stab(a, b, art, g, deck, dick = 1, seite = 0) {
    const p = typeof a === 'string' ? this.k[a] : a, q = typeof b === 'string' ? this.k[b] : b, l = hypot(p.x - q.x, p.y - q.y), gut = .88 + .24 * this.z(); p.m += art.m * l / 2; q.m += art.m * l / 2;
    const s = { a: p, b: q, l, art, g, deck, dick, seite, zug: art.zug * gut, druck: art.knick / l * gut, f: 0, spitze: 0, sp: 0, teil: 0, i: this.staebe.length }; this.staebe.push(s); this.daempfe(s); return s;
  }
  daempfe(s) { s.c = .16 * Math.sqrt(s.art.ea / s.l * min(s.a.m, s.b.m)); }
  // Ist das Gerüst in sich starr? Steifigkeit mit Nullpunktprüfung (Gauß). Ohne Dreiecke bleibt eine Bewegung frei
  starr() {
    const ix = new Map(); let n = 0; for (const k of this.knoten) ix.set(k, [k.fest ? -1 : n++, k.fest || k.rolle ? -1 : n++]); const M = Array.from({ length: n }, () => new Float64Array(n));
    for (const s of this.staebe) { const l = hypot(s.b.x - s.a.x, s.b.y - s.a.y), c = (s.b.x - s.a.x) / l, d = (s.b.y - s.a.y) / l, i = [...ix.get(s.a), ...ix.get(s.b)], v = [-c, -d, c, d]; for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) if (i[p] >= 0 && i[q] >= 0) M[i[p]][i[q]] += v[p] * v[q]; }
    for (let i = 0; i < n; i++) { let p = i; for (let j = i; j < n; j++) if (abs(M[j][i]) > abs(M[p][i])) p = j; if (abs(M[p][i]) < 1e-7) return false; [M[i], M[p]] = [M[p], M[i]]; for (let j = i + 1; j < n; j++) { const f = M[j][i] / M[i][i]; if (f) for (let k = i; k < n; k++) M[j][k] -= f * M[i][k]; } } return true;
  }
  setzen() { if (this.kipp) return; this.still = true; for (let i = 0; i < 2600; i++) this.schritt(5); this.still = false; for (const k of this.knoten) k.vx = k.vy = 0; for (const s of this.staebe) { s.spitze = abs(s.f); s.sp = s.f; } this.t = 0; }
  schicke(t) { const w = WAGEN(t); this.wagen = { ...w, x: -HALB - 9 - w.l / 2, y: w.r, a: 0, vx: 7, vy: 0, va: 0, J: t * (w.l ** 2 + w.h ** 2) / 12, dreh: 0, an: true }; this.hinueber = false; }
  melde(art, s, x, y) { const e = { art, s, x, y, t: this.t, g: s?.g, i: s?.i }; this.ereignis.push(e); this.stoesse.push({ art: art === 'knick' ? 'knick' : 'riss', x, y, kraft: s ? min(1, abs(s.f) / 900) : .6 }); }
  get kaputt() { return this.ereignis.length > 0; }
  reisse(s) {
    const t = .3 + .4 * this.z(), { a, b } = s, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t; this.melde('zug', s, x, y); this.halb(s, this.neu(null, .05, x, y), this.neu(null, .05, x, y), t);
  }
  knicke(s) {
    const t = .42 + .16 * this.z(), { a, b } = s, l = hypot(b.x - a.x, b.y - a.y), u = sign(this.z() - .5) * .05 * s.l, x = a.x + (b.x - a.x) * t - (b.y - a.y) / l * u, y = a.y + (b.y - a.y) * t + (b.x - a.x) / l * u; this.melde('knick', s, x, y); const k = this.neu(null, .1, x, y); this.halb(s, k, k, t, true);
  }
  halb(s, p, q, t, gelenk) {
    const m = s.art.m * s.l, v = 1 - t; for (const k of [p, q]) { k.vx = s.a.vx * v + s.b.vx * t; k.vy = s.a.vy * v + s.b.vy * t; k.m += m / 4; k.vz = (this.z() - .5) * 1.5; } s.a.m -= m / 4; s.b.m -= m / 4; const r = { ...s, a: q, b: s.b, l: s.l * v, f: 0, teil: s.teil + 1, i: this.staebe.length, von: s.i }; s.b = p; s.l *= t; s.f = 0; s.teil++; s.kaputt = r.kaputt = gelenk ? 'knick' : 'zug'; if (gelenk) s.zug = r.zug = s.zug * (.25 + .35 * this.z()); this.staebe.push(r); this.daempfe(s); this.daempfe(r);
  }
  schritt(ruhig = 0) {
    const dt = DT; this.t += dt; const K = this.knoten; for (const k of K) { k.fx = 0; k.fy = -k.m * G; }
    for (let n = 0, e = this.staebe.length; n < e; n++) {
      const s = this.staebe[n], { a, b } = s; let dx = b.x - a.x, dy = b.y - a.y; const l = hypot(dx, dy) || 1e-6; dx /= l; dy /= l; const f = s.art.ea * (l - s.l) / s.l + s.c * ((b.vx - a.vx) * dx + (b.vy - a.vy) * dy);
      s.f += (f - s.f) * .03; a.fx += f * dx; a.fy += f * dy; b.fx -= f * dx; b.fy -= f * dy; if (this.still) continue; if (abs(s.f) > s.spitze) { s.spitze = abs(s.f); s.sp = s.f; }
      if (s.f > s.zug && s.teil < 2) this.reisse(s); else if (-s.f > s.druck && !s.teil) this.knicke(s);
    }
    for (let i = 1; i < 6; i++) if (this.biege[i - 1]) { const p = this.k['u' + (i - 1)], q = this.k['u' + i], r = this.k['u' + (i + 1)], f = this.kb * (p.y - 2 * q.y + r.y); p.fy -= f; q.fy += 2 * f; r.fy -= f; if (!this.still && abs(f) > this.fb) { this.biege[i - 1] = 0; if (!this.starrJetzt()) this.melde('biege', null, q.x, q.y); } }      // Fahrbahn als steifes Band. Auf einem Gerüst liegt sie in Stücken auf Querträgern und ist weicher
    if (this.wagen) this.fahre(dt);
    this.auf ||= [0, 0]; this.auf[0] += (max(0, -this.k.u0.fy) - this.auf[0]) * .004; this.auf[1] += ((this.k.u6.rolle ? max(0, -this.k.u6.fy) : 0) - this.auf[1]) * .004;      // was die Pfeiler tragen
    for (const k of K) {
      if (k.fest) { k.vx = k.vy = 0; continue; } k.vx += k.fx / k.m * dt; k.vy += k.fy / k.m * dt; if (k.rolle) { k.vy = max(0, k.vy); if (k.x < HALB - 1 || k.y > .5) k.rolle = false; } const nass = k.y < WASSER, d = 1 - dt * (ruhig || (nass ? 3.2 : .05)); k.vx *= d; k.vy *= d; k.x += k.vx * dt; k.y += k.vy * dt; if (k.rolle) k.y = max(k.y, 0);
      if (nass && !k.nass) { k.nass = true; if (k.vy < -3) this.stoesse.push({ art: 'platsch', x: k.x, y: WASSER, kraft: min(1, k.m / 4) }); }
      const u = boden(k.x); if (!k.rolle && k.y < u && !this.still) { if (k.vy < -5) this.stoesse.push({ art: 'schlag', x: k.x, y: u, kraft: min(1, k.m / 5) }); if (abs(k.x) > HALB + .7 && k.y < -.9) { k.x = sign(k.x) * (HALB + .7); k.vx = -k.vx * .2; } else { k.y = u; k.vy = abs(k.vy) * .15; k.vx *= .9; } }
      if (k.vz) { k.z += k.vz * dt; k.vz *= 1 - dt * (nass ? 3 : .2); }
    }
  }
  starrJetzt() { return !this.kipp && !this.kaputt && Object.values(this.bau).some(Boolean); }
  fahre(dt) {
    const w = this.wagen, c = cos(w.a), s = sin(w.a); let fx = 0, fy = -w.t * G, mo = 0, kon = 0; const n = w.rad.length, k = w.t * 60 / n * 6, d = 2 * .35 * Math.sqrt(k * w.t / n);
    const druck = (px, py, nx, ny, tief, stab, u) => { const rx = px - w.x, ry = py - w.y; let vx = w.vx - w.va * ry, vy = w.vy + w.va * rx; if (stab) { vx -= stab.a.vx * (1 - u) + stab.b.vx * u; vy -= stab.a.vy * (1 - u) + stab.b.vy * u; } const f = max(0, k * min(tief, .5) - d * (vx * nx + vy * ny)), X = f * nx, Y = f * ny; fx += X; fy += Y; mo += rx * Y - ry * X; if (stab) { stab.a.fx -= X * (1 - u); stab.a.fy -= Y * (1 - u); stab.b.fx -= X * u; stab.b.fy -= Y * u; } return f > 0; };
    for (const r of w.rad) { const px = w.x + r * c, py = w.y + r * s; let da = false;      // Radmitte
      if (abs(px) >= HALB && py > -1) { if (py < w.r) { druck(px, py, 0, 1, w.r - py); da = true; } }
      else for (const b of this.staebe) { if (!b.deck) continue; const ex = b.b.x - b.a.x, ey = b.b.y - b.a.y, q = ex * ex + ey * ey, u = ((px - b.a.x) * ex + (py - b.a.y) * ey) / q; if (u < 0 || u > 1) continue; const l = Math.sqrt(q), nx = -ey / l, ny = ex / l, h = (px - b.a.x) * nx + (py - b.a.y) * ny; if (h < w.r && h > -.5) { da = druck(px, py, nx, ny, w.r - h, b, u) || da; break; } } if (da) kon++; }
    if (w.y < -1.2 || abs(w.a) > .5) w.an = false; if (w.an && kon) fx += klemme((7 - w.vx) * w.t * 2, -w.t * 3, w.t * 3);
    if (!w.an) for (const [ex, ey] of [[-w.l / 2, -w.r], [w.l / 2, -w.r], [-w.l / 2, w.h], [w.l / 2, w.h]]) { const px = w.x + ex * c - ey * s, py = w.y + ex * s + ey * c, u = boden(px); if (py < u) { const wand = abs(px) > HALB + .7 && py < -1.3; if (wand) druck(px, py, -sign(px), 0, .2); else druck(px, py, 0, 1, u - py); w.vx *= .995; w.va *= .99; } }
    w.vx += fx / w.t * dt; w.vy += fy / w.t * dt; w.va += mo / w.J * dt; if (w.y < WASSER) { if (!w.nass) { w.nass = true; this.stoesse.push({ art: 'platsch', x: w.x, y: WASSER, kraft: 1.6 }); } const q = 1 - dt * 2.6; w.vx *= q; w.vy *= q; w.va *= q; }
    w.x += w.vx * dt; w.y += w.vy * dt; w.a += w.va * dt; w.dreh -= w.vx * dt / w.r; if (w.x > HALB + 9 + w.l / 2) this.hinueber = true;
  }
  laufe(s) { for (let n = Math.round(s / DT); n > 0; n--) this.schritt(); }
  // Umgeklappt, ohne dass ein Stab brach?
  get schief() { return max(...Object.values(this.k).map(k => hypot(k.x - k.x0, k.y - k.y0))); }
}
// Probefahrt ohne Bild: Hält der Bau t Tonnen? Liefert auch die größte Kraft in jedem Stab
export function probe(bau, t, z = () => .5) { const b = new Bruecke(bau, z); b.schicke(t); let s = 0; while (!b.hinueber && !b.kaputt && b.schief < 1.6 && s < 14) { b.laufe(.1); s += .1; } return { haelt: b.hinueber && !b.kaputt, b }; }
// Warum brach sie? Das erste Ereignis zählt
export function ursache(b) { if (b.kipp) return 'klapp'; const e = b.ereignis[0]; if (!e) return b.schief > 1.6 ? 'klapp' : ''; return e.art === 'biege' ? Object.values(b.bau).some(Boolean) ? 'klapp' : 'brett' : e.s?.deck ? 'deck' : e.art; }
