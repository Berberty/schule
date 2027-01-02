// Auftrieb, Schwerpunkt, Flutung und Bewegung der Fähre. Alles wirklich gerechnet: 60 Schnitte, in jedem Schnitt wird abgeschnitten, was unter Wasser liegt.
// Der Wasserstand in jedem Raum bleibt waagrecht. Darum läuft das Wasser beim Neigen zur tiefen Seite, und die freie Oberfläche wirkt von selbst.
import { STATION, SCHOTT, DECK, OBEN, HECK, BUG, B, schnitt, kappe, kiel, halb, KL } from './rumpf.js';
import { Ladung } from './ladung.js';
const { sin, cos, sqrt, abs, min, max, sign, PI, hypot } = Math, G = 9.81, RHO = 1.025;      // Tonnen, Meter, Sekunden
export const GRUND = -27, MASSE = 2450;                                         // Meeresboden, Leergewicht samt festen Anlagen
const fl = new Float64Array(3);
function flaeche(p) {                                                           // Fläche und Schwerpunkt eines Vielecks
  let A = 0, Z = 0, Y = 0; const n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[i + 1 === n ? 0 : i + 1], c = a[0] * b[1] - b[0] * a[1]; A += c; Z += (a[0] + b[0]) * c; Y += (a[1] + b[1]) * c; } A /= 2; fl[0] = abs(A); fl[1] = A ? Z / 6 / A : 0; fl[2] = A ? Y / 6 / A : 0; return fl;
}
class Raum {                                                                    // ein Hohlraum, längs durch Schnitte beschrieben
  constructor(name, von, bis, form, frei = .95) { this.name = name; this.frei = frei; this.w = 0; this.h = -99; this.von = von; this.bis = bis;
    const xs = [von, ...STATION.filter(x => x > von + .2 && x < bis - .2), bis]; this.s = xs.map((x, i) => ({ x, d: ((xs[i + 1] ?? x) - (xs[i - 1] ?? x)) / 2, p: form(x) })); this.voll = this.miss([0, 1, 0], 99).V * frei; }
  miss(n, h) { let V = 0, X = 0, Y = 0, Z = 0, O = 0; for (const s of this.s) { if (!s.p.length) continue; const c = h - n[0] * s.x, q = kappe(s.p, n[2], n[1], c); if (q.length < 3) continue; const [A, z, y] = flaeche(q), v = A * s.d; V += v; X += v * s.x; Y += v * y; Z += v * z; } return V > 1e-9 ? { V, x: X / V, y: Y / V, z: Z / V } : { V: 0, x: 0, y: 0, z: 0 }; }
  spanne(n) { let a = 1e9, b = -1e9; for (const s of this.s) for (const p of s.p) { const h = n[0] * s.x + n[1] * p[1] + n[2] * p[0]; if (h < a) a = h; if (h > b) b = h; } return [a, b]; }
  stand(n) {                                                                    // Höhe des Wasserspiegels, h in Schiffshöhe entlang n
    if (this.w < 1e-4) { this.h = -99; this.m = null; return; } let [a, b] = this.spanne(n); this.tief = a; if (this.w >= this.voll * .9995) { this.h = b; this.m = this.miss(n, 999); this.fl = 1; return; }
    const ziel = this.w / this.frei; let h = this.h > a && this.h < b ? this.h : (a + b) / 2, m; for (let i = 0; i < 9; i++) { m = this.miss(n, h); const f = m.V - ziel; if (abs(f) < ziel * .002 + .002) break; if (f > 0) b = h; else a = h; const e = .02, A = (this.miss(n, h + e).V - m.V) / e; this.fl = max(1, A); const neu = h - f / max(A, .5); h = neu > a && neu < b ? neu : (a + b) / 2; } this.h = h; this.m = this.miss(n, h);
  }
}
export const NAMEN = ['Heckraum', 'Motoren', 'Akkus', 'Lager', 'Pumpen', 'Tanks', 'Bugraum'];
export class Schiff {
  constructor(o = {}) {
    this.tueren = o.tueren ?? false; this.mitte = o.mitte ?? false; this.huelle = o.huelle ?? false; this.pumpen = o.pumpen ?? false; this.zeitraffer = 12; this.wurf = (o.zufall || Math.random)() * 90; this.zufall = o.zufall || Math.random;
    const g = [HECK, ...SCHOTT, BUG - .05], innen = 1.3, r = this.raum = [];
    for (let i = 0; i < 7; i++) r.push(new Raum(NAMEN[i], g[i], g[i + 1], x => this.huelle ? kappe(kappe(kappe(schnitt(x, kiel(x), DECK), 1, 0, max(.05, halb(x, DECK) - innen)), -1, 0, max(.05, halb(x, DECK) - innen)), 0, -1, -kiel(x) - 1.1) : schnitt(x, kiel(x), DECK), .9));
    const au = (a, b) => x => { let p = schnitt(x, max(DECK, kiel(x)), OBEN); if (a !== undefined) p = a > 0 ? kappe(p, -1, 0, -.15) : kappe(p, 1, 0, -.15); return p; };
    this.auto = this.mitte ? [new Raum('Autodeck links', HECK + .3, 30.5, au(-1), .93), new Raum('Autodeck rechts', HECK + .3, 30.5, au(1), .93)] : [new Raum('Autodeck', HECK + .3, 30.5, au(), .93)]; r.push(...this.auto);
    if (this.huelle) for (let i = 0; i < 7; i++) for (const se of [-1, 1]) { const q = new Raum('Zwischenraum', g[i], g[i + 1], x => { const b = max(.05, halb(x, DECK) - innen); return kappe(schnitt(x, kiel(x), DECK), -se, 0, -b); }, .95); q.seite = se; q.innen = i; r.push(q); }
    this.rumpf = new Raum('Rumpf', HECK, BUG - .05, x => schnitt(x), 1);
    this.leck = []; this.hahn = 0; this.fracht = o.fracht === false ? null : new Ladung(this.mitte, this.zufall, o.seite || 0); this.zuladung = this.fracht ? this.fracht.alle : []; this.Y = -3.9; this.phi = 0; this.theta = 0; this.vY = this.vp = this.vt = 0; this.zeit = 0; this.KG = o.KG ?? 6.3; this.stoesse = []; this.grund = false; this.ruhe = 0;
    // Öffnungen, die immer da sind: Türen in den Querwänden, Lüftung, undichte Tore am Autodeck
    this.oeff = []; for (let i = 0; i < 6; i++) this.oeff.push({ art: 'tuer', i, a: i, b: i + 1, x: SCHOTT[i], y: 2.5, z: 0, A: 3.3 });
    for (let i = 0; i < 7; i++) this.oeff.push({ art: 'luft', a: i, b: -1, x: (g[i] + g[i + 1]) / 2, y: OBEN + .6, z: i % 2 ? 2 : -2, A: .5 });
    for (const a of this.auto) { const se = this.mitte ? sign(a.s[3].p[0][0] || -1) : 0, i = r.indexOf(a); for (const z of se ? [se] : [-1, 1]) { if (o.abfluss) for (const x of [-22, -4, 12]) this.oeff.push({ art: 'abfluss', a: i, b: -1, x, y: DECK + .03, z: z * 7.3, A: .05 }); for (const x of [-20, -6, 8]) this.oeff.push({ art: 'fenster', a: i, b: -1, x, y: DECK + 3.2, z: z * 7.5, A: .8 }); this.oeff.push({ art: 'tor', a: i, b: -1, x: HECK + .3, y: DECK + .6, z: z * 4, A: .6 }, { art: 'tor', a: i, b: -1, x: 30, y: DECK + .9, z: z * 1.4, A: .35 }); } }
    this.drehe(); for (let i = 0; i < 400; i++) this.bewege(1 / 60, true); this.vY = this.vp = this.vt = 0;
  }
  get winkel() { return this.phi * 180 / PI; }
  drehe() { const a = cos(this.theta), b = sin(this.theta), c = cos(this.phi), d = sin(this.phi); this.n = [b, a * c, -a * d]; this.np = [0, -a * d, -a * c]; this.nt = [a, -b * c, b * d]; }      // Lot im Schiff und wie es sich mit Neigung (phi, rechts hinunter) und Trimm (theta, Bug hinauf) ändert
  hoehe(x, y, z) { const n = this.n; return this.Y + n[0] * x + n[1] * y + n[2] * z; }
  stelle(x, y, z) { return this.raum.findIndex((r, i) => i < 7 ? !this.huelle && x >= r.von && x <= r.bis && y < DECK : this.huelle && i >= 7 + this.auto.length ? x >= r.von && x <= r.bis && y < DECK && r.seite === sign(z) : y >= DECK && this.auto.includes(r) && (this.auto.length === 1 || sign(r.s[3].p[0][0]) === sign(z))); }
  // Ein Loch kann genau auf einer Wand oder auf dem Autodeck sitzen. Dann öffnet es zwei Räume: Probepunkte über die Lochfläche verteilen sie.
  schlage(x, y, z, A = 1.2) { const r = sqrt(A / PI), se = sign(z) || 1, m = new Map(); for (let i = 0; i < 13; i++) { const q = i ? (i % 2 ? .55 : .9) * r : 0, w = i * 2.4, X = KL(x + q * cos(w), HECK + .05, BUG - .1), Y = KL(y + q * sin(w), kiel(X) + .05, OBEN - .1), k = this.stelle(X, Y, se * halb(X, Y)); if (k < 0) continue; const e = m.get(k) || { n: 0, x: 0, y: 0 }; e.n++; e.x += X; e.y += Y; m.set(k, e); } const neu = []; for (const [k, e] of m) { const X = e.x / e.n, Y = e.y / e.n, l = { art: 'leck', a: k, b: -1, x: X, y: Y, z: se * halb(X, Y), A: A * e.n / 13, q: 0 }; this.leck.push(l); neu.push(l); } return neu; }
  kante(o, i) {                                                                // Wasserdruck in Metern über der Öffnung, innen oder außen
    const ho = this.hoehe(o.x, o.y, o.z); if (i < 0) return max(0, -ho); const r = this.raum[i]; return r.h < -90 ? 0 : max(0, this.Y + r.h - ho); }
  fluten(dt) {
    const T = dt * this.zeitraffer, r = this.raum; this.zeit += T; let summe = 0;
    for (const o of [...this.leck, ...this.oeff]) { o.q = 0; if (o.art === 'tuer' && this.tueren) continue; const a = this.kante(o, o.a), b = this.kante(o, o.b), d = b - a; if (abs(d) < 1e-3 || (o.art === 'abfluss' && d > 0)) continue; let q = .6 * o.A * sqrt(2 * G * abs(d)) * sign(d) * min(1, max(a, b) / .5) * T; const A = r[o.a], C = o.b < 0 ? null : r[o.b]; const gr = abs(d) * .35 * (C ? min(A.fl || 30, C.fl || 30) : A.fl || 60); q = KL(q, -gr, gr); q = min(q, A.voll - A.w); q = max(q, -A.w); if (C) { q = min(q, C.w); q = max(q, -(C.voll - C.w)); C.w -= q; } A.w += q; o.q = q / T; if (!C) summe += q; }
    if (this.hahn) this.geloescht = (this.geloescht || 0) + this.hahn * dt; if (this.hahn) for (const a of this.auto) { a.w = min(a.voll, a.w + this.hahn * dt / this.auto.length); }
    if (this.pumpen) for (let i = 0; i < 7; i++) r[i].w = max(0, r[i].w - PUMPE / 3600 * T);
    this.zufluss = summe / T;
  }
  bewege(dt, still) {
    const n = this.n, R = this.rumpf.miss(n, -this.Y), M0 = MASSE, last = this.zuladung; let m = M0, my = M0 * n[1] * this.KG + M0 * n[0] * -1.1, F = -M0 * G, P = -M0 * G * (this.np[1] * this.KG), Q = -M0 * G * (this.nt[1] * this.KG + this.nt[0] * -1.1);
    const punkt = (K, x, y, z) => { F += K; P += K * (this.np[1] * y + this.np[2] * z); Q += K * (this.nt[0] * x + this.nt[1] * y + this.nt[2] * z); };
    for (const l of last) { m += l.m; punkt(-l.m * G, l.x, l.y, l.z); } let wasser = 0, gx = M0 * -1.1, gy = M0 * this.KG, gz = 0; for (const l of last) { gx += l.m * l.x; gy += l.m * l.y; gz += l.m * l.z; }
    for (const r of this.raum) { r.stand(n); if (r.m) { const w = r.w * RHO; wasser += w; punkt(-w * G, r.m.x, r.m.y, r.m.z); gx += w * r.m.x; gy += w * r.m.y; gz += w * r.m.z; } }
    const auf = R.V * RHO * G; punkt(auf, R.x, R.y, R.z); const ges = m + wasser; this.wasser = wasser; this.gesamt = ges; this.auftrieb = R.V * RHO; this.S = [gx / ges, gy / ges, gz / ges]; this.A = [R.x, R.y, R.z];
    // Seegang: kleine Wellen schaukeln das Schiff, darum gibt es nie eine vollkommene Symmetrie
    this.uhr = (this.uhr || 0) + dt; const see = this.see ?? 1, u = this.uhr + this.wurf; P += see * ges * .085 * (sin(u * .71) + .6 * sin(u * 1.13 + 2) + .5 * sin(u * .19 + 1)) * min(1, R.V / 1200) + (this.hang || 0) * ges * .03; Q += see * ges * .5 * sin(u * .83 + 4); F += see * ges * .012 * sin(u * .9);
    // Dämpfung: Wasser bremst das Rollen, Stampfen und Sinken
    const nass = min(1, R.V / 1200), I = ges * 42 * 1.25, J = ges * 330 * 1.7, mm = ges * 1.9; this.grund = false;
    F -= nass * (ges * .55 * this.vY + 420 * this.vY * abs(this.vY)); P -= nass * (I * .11 * this.vp + I * 1.1 * this.vp * abs(this.vp)); Q -= nass * (J * .5 * this.vt + J * 2 * this.vt * abs(this.vt));
    for (const [x, y, z] of KONTAKT) { const h = this.hoehe(x, y, z) - GRUND; if (h < 0) { const v = this.vY + this.vp * (this.np[1] * y + this.np[2] * z) + this.vt * (this.nt[0] * x + this.nt[1] * y + this.nt[2] * z), K = max(0, -h * 9000 - v * 2600); punkt(K, x, y, z); this.grund = true; if (v < -.6 && !this.auf) { this.auf = true; this.stoesse.push({ art: 'grund', x, y, z, kraft: min(1, -v / 3) }); } } }
    this.vY += F / mm * dt; this.vp += P / I * dt; this.vt += Q / J * dt; this.Y += this.vY * dt; this.phi += this.vp * dt; this.theta = KL(this.theta + this.vt * dt, -1.2, 1.2); this.drehe();
  }
  schritt(dt) { const k = Math.max(1, Math.ceil(dt / (1 / 90))); for (let i = 0; i < k; i++) { this.fracht?.schritt(dt / k, this.n); this.fluten(dt / k); this.bewege(dt / k); } const v = abs(this.vY) + 6 * abs(this.vp) + 20 * abs(this.vt); this.ruhe = v < .05 ? this.ruhe + dt : 0; }
  get tiefgang() { return -this.hoehe(0, 0, 0); }
  get freibord() { let f = 99; for (const x of [HECK, -20, 0, 15, 27]) for (const s of [-1, 1]) f = min(f, this.hoehe(x, DECK, s * halb(x, DECK))); return f; }
  get deckcm() { let w = 0, A = 0; for (const a of this.auto) { w += a.w; A += a.voll / (OBEN - DECK); } return w / A * 100; }      // mittlere Wasserhöhe auf dem Autodeck in Zentimetern
  gz(grad) { const p = this.phi; this.phi = grad * PI / 180; this.drehe(); let Y = this.Y; for (let i = 0; i < 30; i++) { const V = this.rumpf.miss(this.n, -Y).V, W = (MASSE + this.zuladung.reduce((s, l) => s + l.m, 0)) / RHO + this.raum.reduce((s, r) => s + r.w, 0); Y += KL((V - W) / 900, -1, 1); } const R = this.rumpf.miss(this.n, -Y); let g = MASSE * (this.np[1] * this.KG), ges = MASSE; for (const l of this.zuladung) { g += l.m * (this.np[1] * l.y + this.np[2] * l.z); ges += l.m; } for (const r of this.raum) { r.stand(this.n); if (r.m) { g += r.w * RHO * (this.np[1] * r.m.y + this.np[2] * r.m.z); ges += r.w * RHO; } } const gz = g / ges - (this.np[1] * R.y + this.np[2] * R.z); this.phi = p; this.drehe(); return gz; }      // aufrichtender Hebel in Metern, positiv = richtet auf
}
export const PUMPE = 300;                                                       // Kubikmeter je Stunde und Raum
export const KONTAKT = []; for (const x of [HECK, -20, -8, 5, 17, 27, 32]) for (const s of [-1, 1]) { KONTAKT.push([x, kiel(x), s * halb(x, kiel(x) + .05)], [x, kiel(x) + 1.9, s * halb(x, kiel(x) + 1.9)], [x, OBEN, s * halb(x, OBEN)]); } for (const x of [-26, 16]) for (const s of [-1, 1]) KONTAKT.push([x, OBEN + 3, s * 6.6]); for (const s of [-1, 1]) KONTAKT.push([8, OBEN + 6, s * 5.5], [17, OBEN + 6, s * 5.5]); KONTAKT.push([6, OBEN + 11, 0]);
