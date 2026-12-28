// Teilchen und Ereignisse, ohne Grafik. Längen in Metern, Energien in GeV. Alles nachgestellt: nach bekannten Regeln ausgewürfelt, keine Messdaten.
import { dehne } from './teile.js';
const { sin, cos, atan2, hypot, min, max, PI, exp, sqrt, log } = Math; export const G = PI / 180;
export const zufall = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const B = 2, SPULE = 1.22, UEBER = 3;                                    // Feld der inneren Spule in Tesla, wirksam bis zu diesem Abstand; Krümmungen im Bild 3-mal so stark
export const kreisradius = p => p / (.3 * B);                                   // in Metern, p quer zum Feld in GeV
export const LAGEN = [.05, .09, .12, .3, .37, .44, .51, .6, .68, .76, .84, .92, 1, 1.07], KAMMERN = [4.95, 7.3, 9.9];
export const FARBE = { spur: '#8fd0ff', blei: '#b79bff', stahl: '#ff9a66', myon: '#5fe6cf', geist: '#ffffff' };

// Ein Ereignis sammelt Strecken [Ort, Ort, Zeit, Zeit, Dicke, Farbe] und Punkte [Ort, Zeit, Dicke, Farbe]. Zeit = gezeichneter Abstand durch Tempo, also stark gedehnt.
export class Ereignis {
  constructor(saat = 1, flach = true, tempo = 2.1) { this.z = zufall(saat); this.strecken = []; this.punkte = []; this.flach = flach; this.tempo = tempo; this.ende = 0; }
  zeit(p) { const r = hypot(p[1], p[2]); return (this.flach ? dehne(r) : hypot(r, p[0]) * 1.0) / this.tempo; }
  strecke(a, b, d, f) { const t0 = this.zeit(a), t1 = this.zeit(b); this.strecken.push([a, b, t0 + (this.ab || 0), t1 + (this.ab || 0), d, f]); this.ende = max(this.ende, t1 + (this.ab || 0)); }
  punkt(p, d, f) { const t = this.zeit(p) + (this.ab || 0); this.punkte.push([p, t, d, f]); }
  // Flugbahn vom Zusammenstoß bis zum Abstand bis. q Ladung, p Impuls, w Winkel, laengs: Weg längs des Strahls je Meter nach außen. Rückgabe: Ort und Richtung am Ende.
  bahn({ w, q = 0, p = 5, bis = 1.45, laengs = 0, d = .045, f = '#fff', treffer = true, sicht = true, strich = false, quer = 1 }) {
    let y = 0, z = 0, a = w, x = 0, s = 0; const kr = q * UEBER * .3 * B / p, lagen = [...LAGEN, ...KAMMERN]; let n = 0;
    while (hypot(y, z) < bis && s < 60) {
      const r = hypot(y, z), h = r < .2 ? .02 : r < 1.3 ? .04 : .12, y0 = y, z0 = z, x0 = x; if (r < SPULE) a += kr * h; y += sin(a) * h; z += cos(a) * h; const r1 = hypot(y, z); x += laengs * h; if (q && r1 > 5 && r1 < 10) x += q * .012 * (r1 - 5) * quer; s += h;
      if (sicht && (!strich || n % 4 < 2)) this.strecke([x0, y0, z0], [x, y, z], d, f); n++;
      if (q && treffer) for (const l of lagen) if (r < l && r1 >= l) this.punkt([x, y, z], l > 4 ? .3 : .12, l > 4 ? FARBE.myon : FARBE.spur);
    } return { x, y, z, a, laengs };
  }
  // Lawine: Aus einem Teilchen werden zwei, daraus vier … bis die Energie aufgebraucht ist. Im Blei kurz und schmal, im Stahl lang und breit.
  lawine(o, { stufen = 6, schritt = .085, weit = .5, grenze = 2, f = FARBE.blei, d = .04 }) {
    const weiter = (p, a, n, l) => { if (n < 0) return; const k = .65 + .7 * this.z(), q = [p[0] + (this.flach ? 0 : (this.z() - .5) * l * weit) + o.laengs * l * k, p[1] + sin(a) * l * k, p[2] + cos(a) * l * k]; if (hypot(q[1], q[2]) > grenze) return; this.strecke(p, q, d * (.5 + n / stufen * .6), n > stufen - 2 ? '#ffffff' : f); this.punkt(q, d * (2 + n / stufen * 2), f);
      const auf = weit * (.35 + .65 * this.z()); if (n === stufen && this.z() < .5) weiter(q, a, n - 1, l); else { weiter(q, a + auf * .6, n - 1, l); weiter(q, a - auf * (.4 + .4 * this.z()), n - 1, l); } };
    weiter([o.x, o.y, o.z], o.a, stufen, schritt); return this;
  }
  elektron(o) { const e = this.bahn({ q: -1, ...o, bis: 1.45 }); return this.lawine(e, {}); }
  photon(o) { const e = this.bahn({ ...o, q: 0, bis: 1.45, sicht: false }); if (o.zeige) this.bahn({ ...o, q: 0, bis: 1.45, strich: true, d: .045, f: '#9fb0dd' }); return this.lawine(e, {}); }
  hadron(o) { if (o.q || o.zeige) this.bahn({ ...o, bis: 2.42, strich: !o.q, d: o.q ? .045 : .045, f: o.q ? '#fff' : '#9fb0dd' }); const e = this.bahn({ ...o, bis: 2.42, sicht: false, treffer: false }); return this.lawine(e, { stufen: 6, schritt: .27, weit: .75, grenze: 4.15, f: FARBE.stahl, d: .055 }); }
  myon(o) { this.bahn({ q: -1, ...o, bis: 11.6 }); return this; }
  neutrino(o) { if (o.zeige) this.bahn({ ...o, q: 0, bis: 12.4, strich: true, d: .05, f: '#9fb0dd' }); return this; }
  jet(o, n = 7) { for (let i = 0; i < n; i++) { const g = (this.z() + this.z() - 1) * .2, l = (o.laengs || 0) + (this.z() - .5) * .25, a = this.z(); const t = { w: o.w + g, laengs: this.flach ? 0 : l, p: 2.5 + 7 * this.z(), q: this.z() < .5 ? 1 : -1 }; if (a < .3) this.photon(t); else { this.hadron(a < .42 ? { ...t, q: 0 } : t); } } return this; }
  weich(n) { for (let i = 0; i < n; i++) this.bahn({ w: this.z() * 2 * PI, q: this.z() < .5 ? 1 : -1, p: 1.3 + 2.5 * this.z(), bis: 1.35 + .25 * this.z(), laengs: this.flach ? 0 : (this.z() - .5) * 2.6, d: .035, f: '#9cc4ee', treffer: false }); return this; }
}

// ---------- Messen und Auswerten ----------
export const pfeilhoehe = (p, r) => r * r / 2 / kreisradius(p) * 1000;          // Abweichung von der Geraden in mm, im Abstand r (m)
const normal = z => sqrt(-2 * log(1 - z())) * cos(2 * PI * z());
// Massen von Myonpaaren: Z-Teilchen (91,2 GeV, Breite 2,5) mit Messfehler, dazu Paare, die anders entstanden sind
export const zMassen = (() => { let alle; return () => { if (alle) return alle; const z = zufall(11); alle = [91]; while (alle.length < 10000) { const m = z() < .62 ? 91.19 + 1.25 * Math.tan(PI * (z() - .5)) + 1.9 * normal(z) : 40 / sqrt(max(1e-3, 1 - .9 * z())); if (m >= 40 && m < 140) alle.push(m); } return alle; }; })();
export function topf(massen, n, von, breite, zahl) { const t = new Array(zahl).fill(0); for (let i = 0; i < n; i++) { const k = Math.floor((massen[i] - von) / breite); if (k >= 0 && k < zahl) t[k]++; } return t; }
// Zwei Photonen zwischen 105 und 160 GeV: ein glatter Berghang aus gewöhnlichen Paaren und darauf rund 500 Higgs-Teilchen
export const H = { von: 105, zahl: 55, alle: 111791, higgs: 500, masse: 125.4, breit: 1.6, k: .026, teile: 60 };
const hang = m => H.k * exp(-H.k * (m - H.von)) / (1 - exp(-H.k * H.zahl)), glocke = m => exp(-(((m - H.masse) / H.breit) ** 2) / 2) / H.breit / sqrt(2 * PI);
export const erwartet = Array.from({ length: H.zahl }, (_, i) => (H.alle - H.higgs) * (hang(H.von + i) + hang(H.von + i + 1)) / 2), berg = Array.from({ length: H.zahl }, (_, i) => { let s = 0; for (let j = 0; j < 10; j++) s += glocke(H.von + i + (j + .5) / 10) / 10; return H.higgs * s; });
export function lose(saat, mit = true) {                                                  // zählt für jeden Balken und jeden Abschnitt der Messzeit eine zufällige Anzahl aus
  const z = zufall(saat), pois = m => { if (m > 25) return max(0, Math.round(m + sqrt(m) * normal(z))); let k = 0, p = z(); const g = exp(-m); while (p > g) { p *= z(); k++; } return k; };
  return erwartet.map((e, i) => { let s = 0; const r = [0]; for (let t = 0; t < H.teile; t++) r.push(s += pois((e + (mit ? berg[i] : 0)) / H.teile)); return r; });
}
// Aussortieren: wie viele Zusammenstöße pro Sekunde mindestens die Energie g (GeV) quer zum Strahl zeigen. Vereinfachte Kurve, sie trifft den wahren Anfang (40 Millionen) und das wahre Ende (rund 3000)
export const RATE = 4e7, SPEICHER = 3100, HIGGS_PHOTON = 62; export const bleibt = g => RATE * (1 + g / 5) ** -5.2;
