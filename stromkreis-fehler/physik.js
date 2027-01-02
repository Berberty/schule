// Nur Rechnung: ein Stromkreis aus Quelle, Kabel, Schutz, Gerät und einem Weg daneben. Alles in Volt, Ampere, Watt, Kelvin, Meter, Sekunden. Belege und Annahmen: README.md
const { min, max, abs, sqrt, exp, log, sign, PI } = Math;
export const TA = 293, SIGMA = 5.67e-8;

export const QUELLE = { batterie: { name: '4 Batterien', u: 6, ri: .8, zellen: 4, waerme: 92, kuehl: .075, ladung: 2200 }, block: { name: '9-V-Block', u: 9, ri: 1.7, zellen: 1, waerme: 46, kuehl: .04, ladung: 750 }, netz: { name: 'Netzgerät', u: 12, ri: .01 } };
export const KONTAKT = .05;                                                     // Messleitungen, Stecker und Schalter zusammen
// Dünne Litze 0,14 mm², 60 cm, mit Kunststoffhülle
export const LITZE = { r: .0172 / .14 * .6, waerme: 1.6 * .6, kuehl: .069 * .6, weich: 353, qualm: 475 };
// Glasrohrsicherung 5 × 20 mm, 500 mA flink: Kaltwiderstand und Schmelzintegral aus dem Datenblatt, Grenzstrom angenommen
export const SICHERUNG = { r: .207, i2t: .219, grenz: .85 };
export const WIDERSTAND = { r: 220, watt: .25, waerme: .18, qualm: 500, tot: 740 };
export const LAMPE = { u: 6, i: .3, tn: 2500, rn: 20, hoch: 1.2, waerme: 7e-5, schmilzt: 3695, leben: 200 * 3600 };
export const LED = { vf: 1.6, nvt: .06, is: .0005, rs: 10, i: .02, rschnell: 60, tschnell: .012, rlangsam: 190, tlangsam: 5, tot: 573, faden: 1.6 };
export const ELKO = { c: 1e-3, u: 16, g: .04, schwelle: 1.2, waerme: 2.2, kuehl: .018, bar: .43, platzt: 7 };
export const MOTOR = { r: 5, ke: 4.3e-3, leer: .12, prop: 1.1e-9, traeg: .18, waerme: 1.5, weg: .05, eisen: 14, kuehl: .03, qualm: 440, tot: 530 };
// Konstantandraht 0,2 mm dick, 10 cm frei gespannt, in Stücken gerechnet: Strahlung, Luft, Wärmeleitung zu den Klemmen
export const DRAHT = { n: 25, l: .1, d: 2e-4, rho: 4.9e-7, k: 22, rc: 3.65e6, eps: .8, h: 150, schmilzt: 1553, dehn: 1.7e-5 };
DRAHT.r = DRAHT.rho * DRAHT.l / (PI * DRAHT.d ** 2 / 4);
export const MESS = { amp: { r: 1.1 }, volt: { r: 1e7 } };                      // Strommesser im Bereich mA mit eigener Sicherung 500 mA; Spannungsmesser

export const START = { quelle: 'batterie', volt: 12, grenze: 10, kabel: 'dick', schutz: 'ohne', geraet: 'lampe', dreh: false, daneben: 'nichts' };
export const neu = (zufall = () => .5) => ({ t: 0, zu: false, i: 0, ig: 0, in: 0, ud: 0, u: 0, q: 0, tq: TA, tk: TA, sw: 0, sweg: false, mw: 0, mweg: false, rw: TA, rweg: false, tot: false, lt: TA, leben: 1, l1: 0, l2: 0, vc: 0, gas: 0, te: TA, om: 0, tm: TA, tf: TA, dw: new Float64Array(DRAHT.n).fill(TA), duenn: Float64Array.from({ length: DRAHT.n }, () => 1 + (zufall() - .5) * .05), bruch: -1, ereignis: [], leck: false, kweg: false });
export const kopie = z => ({ ...z, dw: z.dw.slice(), duenn: z.duenn.slice(), ereignis: z.ereignis.slice() });

const rlampe = t => LAMPE.rn * (t / LAMPE.tn) ** LAMPE.hoch;
const rdraht = z => { let s = 0; for (let i = 0; i < DRAHT.n; i++) s += 1 / z.duenn[i] ** 2; return DRAHT.r * s / DRAHT.n; };
const ileck = v => v < 0 ? -ELKO.g * max(0, -v - ELKO.schwelle) ** 1.5 : v > ELKO.u * 1.25 ? .03 * (v - ELKO.u * 1.25) ** 1.5 : v * 1e-6;
function iled(v) { if (v <= .5) return v * 1e-8; let a = 0, b = (v) / LED.rs; for (let k = 0; k < 34; k++) { const i = (a + b) / 2; if (LED.vf + LED.nvt * log(1 + i / LED.is) + i * LED.rs - 1.6 * exp(-i / 1e-5) > v) b = i; else a = i; } return (a + b) / 2; }
// Strom durch das Gerät bei der Spannung v (schon in seiner Richtung)
function igeraet(b, z, v, dt) {
  if (b.geraet === 'leer' || z.tot) return b.geraet === 'elko' && z.tot ? v / 2e3 : 0;
  switch (b.geraet) { case 'lampe': return v / rlampe(z.lt); case 'led': return iled(v); case 'r220': return v / WIDERSTAND.r; case 'draht': return v / rdraht(z); case 'elko': return ELKO.c / dt * (v - z.vc) + ileck(v); case 'motor': case 'klemmt': return (v - MOTOR.ke * z.om) / MOTOR.r; } return 0;
}
const ineben = (b, z, v) => b.daneben === 'kabel' ? v / .02 : b.daneben === 'amp' ? z.mweg ? 0 : v / MESS.amp.r : b.daneben === 'volt' ? v / MESS.volt.r : 0;
// Kreis lösen: Spannung am Gerät durch Halbieren suchen
function loese(b, z, dt) {
  const Q = QUELLE[b.quelle], u0 = b.quelle === 'netz' ? b.volt : Q.u * (1 - .25 * min(1, z.q / Q.ladung) ** 2), ri = Q.ri * (b.quelle === 'netz' ? 1 : 1 + 3 * min(1.2, z.q / Q.ladung) ** 2), s = b.dreh ? -1 : 1, d = v => s * igeraet(b, z, s * v, dt) + ineben(b, z, v);
  let r = ri + KONTAKT; if (b.kabel === 'duenn') r += LITZE.r * (1 + .0039 * (z.tk - TA)); if (b.schutz === 'sich') r += SICHERUNG.r * (1 + .6 * z.sw); if (b.schutz === 'alu') r += .004; if (b.schutz === 'r220') r += WIDERSTAND.r; if (b.schutz === 'amp') r += MESS.amp.r;
  const offen = !z.zu || b.schutz === 'sich' && z.sweg || b.schutz === 'r220' && z.rweg || b.schutz === 'amp' && z.mweg || z.kweg;
  const suche = f => { let a = -40, e = 40; for (let k = 0; k < 46; k++) { const m = (a + e) / 2; if (f(m) > 0) e = m; else a = m; } return (a + e) / 2; };
  let v = suche(offen ? d : x => d(x) - (u0 - x) / r), i = offen ? 0 : (u0 - v) / r; z.begrenzt = false;
  if (b.quelle === 'netz' && i > b.grenze) { v = suche(x => d(x) - b.grenze); i = b.grenze; z.begrenzt = true; }
  z.i = i; z.ud = v; z.ig = igeraet(b, z, s * v, dt); z.in = ineben(b, z, v); z.u = offen ? u0 : b.quelle === 'netz' ? min(u0, v + i * (r - ri)) : u0 - i * ri; z.ri = ri; z.v = s * v;
}
// Ein Zeitschritt. Ereignisse landen in z.ereignis als [Zeit, Name]
export function schritt(b, z, dt) {
  loese(b, z, dt); z.t += dt; const e = n => { z.ereignis.push([z.t, n]); }, i2 = z.i * z.i, Q = QUELLE[b.quelle];
  if (b.quelle !== 'netz') { z.q += abs(z.i) * dt; z.tq += (i2 * z.ri - (z.tq - TA) * Q.kuehl) * dt / Q.waerme; if (z.tq > 273 + 80 && !z.leck) { z.leck = true; e('batterie'); } }
  if (b.kabel === 'duenn') { z.tk += (i2 * LITZE.r * (1 + .0039 * (z.tk - TA)) - (z.tk - TA) * LITZE.kuehl * (1 + (z.tk - TA) / 500)) * dt / LITZE.waerme; if (z.tk > LITZE.qualm && !z.schmolz) { z.schmolz = true; e('kabel'); } }
  if (b.schutz === 'sich' && !z.sweg) { const g = SICHERUNG.grenz ** 2 / SICHERUNG.i2t; z.sw = (z.sw + dt * i2 / SICHERUNG.i2t) / (1 + dt * g); if (z.sw > 1) { z.sweg = true; z.si = z.i; e('sicherung'); } }
  const im = b.daneben === 'amp' ? z.in : b.schutz === 'amp' ? z.i : 0; if (im && !z.mweg) { const g = SICHERUNG.grenz ** 2 / SICHERUNG.i2t; z.mw = (z.mw + dt * im * im / SICHERUNG.i2t) / (1 + dt * g); if (z.mw > 1) { z.mweg = true; z.mi = im; e('messgeraet'); } }
  const heiz = (p, i) => { z.rw += (i * i * WIDERSTAND.r - (z.rw - TA) / 260 * (1 + (z.rw - TA) / 400)) * dt / WIDERSTAND.waerme; if (z.rw > WIDERSTAND.tot && !z.rweg) { z.rweg = true; if (b.geraet === 'r220') z.tot = true; e('widerstand'); } };
  if (b.schutz === 'r220') heiz(0, z.i); if (b.geraet === 'r220') heiz(0, z.ig);
  const g = b.geraet, v = z.v;
  if (g === 'lampe') {
    if (!z.tot) { let t = z.lt; for (let k = 0; k < 4; k++) { const r = rlampe(t), P = v * v / r, S = 1.8 * ((t / LAMPE.tn) ** 4 - (TA / LAMPE.tn) ** 4), f = LAMPE.waerme * (t - z.lt) / dt - P + S, df = LAMPE.waerme / dt + P * LAMPE.hoch / t + 7.2 * t ** 3 / LAMPE.tn ** 4; t = min(5200, max(TA, t - f / df)); } z.lt = t; z.leben -= dt / LAMPE.leben * (t / LAMPE.tn) ** 33.8; if (t > LAMPE.schmilzt || z.leben <= 0) { z.tot = true; z.tod = t; e('lampe'); } }
    else z.lt = TA + (z.lt - TA) * exp(-dt * 14);
  }
  if (g === 'led') { const p = z.tot ? 0 : max(0, z.ig * v); z.l1 += (p * LED.rschnell - z.l1) * (1 - exp(-dt / LED.tschnell)); z.l2 += (p * LED.rlangsam - z.l2) * (1 - exp(-dt / LED.tlangsam)); if (!z.tot && (TA + z.l1 + z.l2 > LED.tot || z.ig > LED.faden)) { z.tot = true; z.tod = z.ig; e('led'); } }
  if (g === 'elko' && !z.tot) { z.vc = v; const l = abs(ileck(v)); z.gas = max(0, z.gas + dt * l - z.gas * dt / 600); z.te += (l * abs(v) - (z.te - TA) * ELKO.kuehl) * dt / ELKO.waerme; z.bar = z.gas * ELKO.bar * z.te / 300; if (z.bar > ELKO.platzt) { z.tot = true; e('elko'); } }
  if (g === 'motor' || g === 'klemmt') {
    if (g === 'motor' && !z.tot) { const M = MOTOR, zug = (v - M.ke * z.om) / M.r, reib = sign(z.om || zug) * min(M.leer, abs(zug) + 9 * abs(z.om)), last = M.prop * z.om * abs(z.om) / M.ke, tau = M.traeg, k = M.ke / M.r + 2 * M.prop * abs(z.om) / M.ke; z.om += (zug - reib - last) / (k + M.ke / M.r * tau / dt); } else z.om *= exp(-dt * (g === 'klemmt' ? 99 : 1.3));
    const p = z.tot ? 0 : z.ig * z.ig * MOTOR.r; z.tm += (p - (z.tm - z.tf) * MOTOR.weg) * dt / MOTOR.waerme; z.tf += ((z.tm - z.tf) * MOTOR.weg - (z.tf - TA) * MOTOR.kuehl) * dt / MOTOR.eisen; if (z.tm > MOTOR.tot && !z.tot) { z.tot = true; e('motor'); } }
  if (g === 'draht') { const D = DRAHT, dx = D.l / D.n, A = PI * D.d * D.d / 4, o = z.dw.slice(), i = z.tot ? 0 : z.ig; for (let k = 0; k < D.n; k++) { const q = z.duenn[k], a = A * q * q, T = o[k], l = z.bruch === k ? T : k ? o[k - 1] : TA, r = z.bruch === k + 1 ? T : k < D.n - 1 ? o[k + 1] : TA; const P = i * i * D.rho * dx / a, S = PI * D.d * q * dx * (D.eps * SIGMA * (T ** 4 - TA ** 4) + D.h * (T - TA)), L = D.k * A / dx * (l + r - 2 * T); z.dw[k] = max(TA, T + (P - S + L) * dt / (D.rc * a * dx)); if (z.dw[k] > D.schmilzt && !z.tot) { z.tot = true; z.bruch = k; e('draht'); } } }
}
// Größter erlaubter Schritt, damit die Rechnung ruhig bleibt
export const feinster = b => b.geraet === 'draht' ? .02 : .1;
export function laufe(b, z, dauer) { let n = 0; const hg = feinster(b); while (dauer > 1e-9 && n++ < 4000) { const h = min(dauer, hg, max(2e-4, (z.t - (z.seit || 0)) * .06)); schritt(b, z, h); dauer -= h; } }
// Vorausrechnen: Wann geht als Nächstes etwas kaputt? So lässt sich Zeitlupe oder Zeitraffer passend wählen
export function voraus(b, z, hoechstens = 420) { const k = kopie(z), n = k.ereignis.length, hg = feinster(b) * (b.geraet === 'draht' ? 1 : 2), t0 = k.t; while (k.t - t0 < hoechstens) { schritt(b, k, min(hg, max(2e-4, (k.t - (k.seit || 0)) * .06))); if (k.ereignis.length > n) return { t: k.t - t0, art: k.ereignis[n][1], z: k }; if (b.geraet === 'draht' && k.t - t0 > 12 && k.tk < TA + 5 && b.quelle === 'netz') break; } return { t: Infinity, art: '', z: k }; }
