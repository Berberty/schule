// Der Apfelbaum als Rechnung, ohne Grafik. Ein Baum ist eine Liste von Gliedern (rund 7 cm lang), jedes kennt sein Elternglied, Jahr, Dicke, Knospe.
// Ein Jahr Wachstum: Licht im Inneren rechnen, die Kraft der Wurzel auf die Triebspitzen verteilen, austreiben, Blütenknospen anlegen, Äste dicker werden und sich senken lassen.
// Daraus folgt das Verhalten beim Schnitt von selbst: viel weg, gleiche Wurzel: wenige Knospen bekommen alle Kraft und treiben lang und steil (Wassertriebe).
const { sin, cos, min, max, abs, sqrt, exp, PI, round, floor, acos, hypot } = Math;
export const GLIED = .07, STAMM = 1.05;
export const mische = (a, b) => { let h = (a ^ Math.imul(b + 0x9e3779b9 | 0, 0x85ebca6b)) | 0; h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h = Math.imul(h ^ h >>> 12, 0x297a2d39); return (h ^ h >>> 15) >>> 0; };
const zuf = (id, n) => mische(id, n * 7919 + 13) / 4294967296;          // immer dieselbe Zahl für dieselbe Knospe: verschiedene Schnitte am selben Baum bleiben vergleichbar
const glatt = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const norm = v => { const l = hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const vek = { norm, kreuz, punkt };
// Richtung der Knospe am Glied: Blätter stehen beim Apfel in einer Schraube, jede Knospe 144 Grad weiter
export function knospe(g) { const u = norm(kreuz(g.d, abs(g.d[1]) > .95 ? [1, 0, 0] : [0, 1, 0])), v = kreuz(g.d, u), w = g.w; return [u[0] * cos(w) + v[0] * sin(w), u[1] * cos(w) + v[1] * sin(w), u[2] * cos(w) + v[2] * sin(w)]; }
export const aussen = g => norm([g.x, 0, g.z + 1e-6]);

// art: 0 Langtrieb, 1 Fruchtspieß. bl: trägt im nächsten Frühling eine Blütenknospe
function glied(t, el, d, l, id, art, jahr, achse, ord, w) {
  const g = { id, el, k: [], d, l, x: el ? el.x + d[0] * l : 0, y: el ? el.y + d[1] * l : 0, z: el ? el.z + d[2] * l : 0, r: art ? .0035 : .0028, j: jahr, art, achse, ord, w, bl: false, tot: false, licht: 1, dunkel: 0, schnitt: 0, wasser: false, apfel: 0 };
  if (el) el.k.push(g); t.g.push(g); return g;
}
// Ein Langtrieb aus dem Glied el. auf: wie stark er sich zum Licht aufrichtet
function trieb(t, el, d, laenge, jahr, { achse, ord, auf = .06, salz = 1, wasser = false, geist = .05 }) {
  const n = max(1, round(laenge / GLIED)), l = laenge / n; let e = el, id = mische(el.id, jahr * 37 + salz); achse ??= id; const w0 = zuf(id, 3) * 2 * PI;
  for (let i = 0; i < n; i++) { const a = auf * (i > 0 ? 1 : .3); d = norm([d[0] + (zuf(id, 20 + i) - .5) * geist, d[1] + a * (1 - d[1]) + (zuf(id, 60 + i) - .5) * geist, d[2] + (zuf(id, 100 + i) - .5) * geist]); e = glied(t, e, d, l, mische(id, i + 1), 0, jahr, achse, ord, w0 + i * 2.513); e.wasser = wasser; e.n = i; e.von = n; }
  return e;
}
export function pflanze(saat = 11, hoch = STAMM) {                                      // zweijähriger Baum aus der Baumschule: Stamm, Mitteltrieb, fünf Seitentriebe
  const t = { g: [], jahr: 0, wurzel: 60, last: 0, stamm: hoch, kap: hoch > 1.5 ? 2600 : 1500 }, f = glied(t, null, [0, 1, 0], 0, mische(saat, 1), 0, -2, 1, 0, 0); f.r = .016;
  let e = f; for (let i = 1; i <= 15; i++) { e = glied(t, e, norm([sin(i * .9) * .025, 1, cos(i * 1.3) * .025]), hoch / 15, mische(f.id, i), 0, -2, 1, 0, i * 2.513); e.r = .0135; e.n = i; e.von = 15; }
  const kopf = e, mitte = trieb(t, kopf, [0, 1, 0], .78, -1, { achse: 1, ord: 0, salz: 2, auf: .2, geist: .04 }); void mitte;
  const an = [kopf.el, kopf, kopf.k[0], kopf.k[0].k[0], kopf.k[0].k[0].k[0]], W = [[20, 48, .56], [142, 50, .6], [262, 46, .54], [80, 62, .4], [205, 24, .62]];      // Himmelsrichtung, Winkel zum Stamm, Länge
  W.forEach(([h, n, l], i) => { h *= PI / 180; n *= PI / 180; trieb(t, an[i], [sin(n) * cos(h), cos(n), sin(n) * sin(h)], l, -1, { ord: 1, salz: 10 + i, auf: .035 }); });
  dicken(t); return t;
}
export const kopie = t => { const n = { ...t, g: t.g.map(g => ({ ...g, d: g.d.slice(), k: [] })) }, nr = new Map(t.g.map((g, i) => [g, i])); t.g.forEach((g, i) => { const e = n.g[i]; if (g.el) { e.el = n.g[nr.get(g.el)]; e.el.k.push(e); } }); return n; };
// Fortsetzung der Achse in Richtung Spitze
export const weiter = g => g.k.find(k => k.achse === g.achse && !k.art);
export function unterhalb(g, f) { const s = [g]; while (s.length) { const e = s.pop(); f(e); for (const k of e.k) s.push(k); } }
export function wegnehmen(t, g) { const weg = new Set(); unterhalb(g, e => weg.add(e)); g.el.k = g.el.k.filter(k => k !== g); t.g = t.g.filter(e => !weg.has(e)); return weg; }
// Der abgeschnittene Ast als eigenes Stück, beginnt genau an der Schnittstelle
export function stueck(t, g) { const e = g.el, ring = e.achse !== g.achse, q = ring ? e.r * .9 + g.r * .5 : 0, w = { ...g, id: g.id ^ 5, el: null, k: [], x: e.x + g.d[0] * q, y: e.y + g.d[1] * q, z: e.z + g.d[2] * q, x0: undefined, neu: false, art: 0, bl: false }, teil = { teil: true, jahr: t.jahr, g: [w] }, f = (a, el) => { const n = { ...a, el, k: [], neu: false, x0: a.x, y0: a.y, z0: a.z, r0: a.r, d: a.d.slice() }; el.k.push(n); teil.g.push(n); for (const k of a.k) f(k, n); }; w.x0 = w.x; w.y0 = w.y; w.z0 = w.z; w.r0 = w.r; f(g, w); return teil; }
// Schnitt: alles ab Glied g fällt. Sitzt g am Anfang seiner Achse, wurde auf Astring geschnitten, sonst eingekürzt (dann treiben die Knospen darunter aus)
export function schneide(t, g) { const el = g.el, ring = el.achse !== g.achse, r = g.r, weg = wegnehmen(t, g); if (ring) (el.narben ||= []).push({ d: g.d, r, j: t.jahr }); else { el.schnitt = t.jahr + 1; el.stumpf = t.jahr; } return { weg, ring, r }; }

const Z = .16;                                            // Lichtgitter: Zellen von 16 cm
export function licht(t) {
  const gross = t.stamm > 1.5, N = gross ? 84 : 44, H = gross ? 66 : 44, s = new Float32Array(N * N * H), ix = g => [floor(g.x / Z + N / 2), floor(g.y / Z), floor(g.z / Z + N / 2)];
  for (const g of t.g) { const a = blattflaeche(g); if (!a) continue; const [x, y, z] = ix(g); let st = a * (gross ? .15 : .088); for (let e = 1; e < 9 && y - e >= 0; e++) { const b = (e + 1) >> 1, f = st / (b * 2 + 1); for (let i = -b; i <= b; i++) for (let k = -b; k <= b; k++) { const X = x + i, K = z + k; if (X >= 0 && X < N && K >= 0 && K < N && y - e < H) s[(X * N + K) * H + y - e] += f; } st *= .9; } }
  for (const g of t.g) { const [x, y, z] = ix(g); g.licht = x < 0 || z < 0 || x >= N || z >= N || y >= H || y < 0 ? 1 : exp(-s[(x * N + z) * H + y]); }
  return s;
}
// Blätter in Einheiten (1 = zwei große Blätter): am jungen Trieb an jedem Glied, am Fruchtspieß eine Rosette
export const blattflaeche = g => g.tot ? 0 : g.art ? 2.6 : g.neu || g.frisch ? 1 : 0;

export function wachse(t) {
  const J = ++t.jahr; for (const g of t.g) { g.neu = false; g.x0 = g.x; g.y0 = g.y; g.z0 = g.z; g.r0 = g.r; }
  for (const g of t.g) g.frisch = !g.art && g.j === J - 1;
  licht(t);
  const kand = [], alt = t.g.slice(), lage = g => { const s = g.d[1]; return s > 0 ? .3 + .7 * s * s : .3 * (1 + s) + .03; };
  for (const g of alt) {
    if (g.tot || g.art) continue; const vorn = weiter(g), jung = g.j === J - 1;
    if (jung && !vorn && g.schnitt !== J) { kand.push({ g, d: g.d, w: lage(g) * (g.ord === 0 ? 1.5 / (1 + .09 * max(0, J - 5)) : g.ord === 1 ? 1 : .62) * g.licht, achse: g.achse, ord: g.ord, auf: g.ord === 1 ? .08 : g.ord ? .05 : .3, salz: 1 }); continue; }
    if (g.schnitt === J) {                                                 // eingekürzt: die obersten Knospen übernehmen die Führung, die erste wächst in die Richtung, in die sie zeigt
      let e = g; const junges = g.j >= J - 2; for (let i = 0; i < (junges && g.ord ? 4 : 5) && e && e.achse === g.achse; i++, e = e.el) { const k = knospe(e), n = junges ? g.ord ? [.3, .6, .85, .95][i] : [.16, .72, .95, 1.05, 1.1][i] : .5 + .25 * zuf(e.id, J), d = norm([e.d[0] * cos(n) + k[0] * sin(n), e.d[1] * cos(n) + k[1] * sin(n) + (junges ? 0 : .8), e.d[2] * cos(n) + k[2] * sin(n)]); if (junges && e.k.length && i) continue; kand.push({ g: e, d, w: (junges ? [1.5, .9, .6, .45, .4][i] : 1.2) * max(.5, lage(e)) * (g.ord === 0 ? 1.5 : g.ord === 1 ? 1.1 : .7) * e.licht, achse: i || !junges ? undefined : g.achse, ord: i || !junges ? g.ord + 1 : g.ord, auf: junges ? i ? .05 : g.ord === 1 ? .1 : g.ord ? .05 : .4 : .25, salz: 2 + i, wasser: !junges }); } continue; }
    if (jung && !g.k.some(k => k.achse !== g.achse)) {                     // Seitenknospen am Trieb vom letzten Jahr
      const q = g.von - 1 - g.n, k = knospe(g), ob = k[1]; if (q < 0) continue; const z = zuf(g.id, J);
      if (q <= 5 && q && z < [0, .95, .9, .75, .55, .4][q]) { const n = [.5, .6, .8, .95, 1.05, 1.1][q] + zuf(g.id, 5) * .15; kand.push({ g, d: norm([g.d[0] * cos(n) + k[0] * sin(n), g.d[1] * cos(n) + k[1] * sin(n), g.d[2] * cos(n) + k[2] * sin(n)]), w: [.0, .62, .5, .4, .32, .26][q] * lage(g) * (1 + .5 * ob) * (g.ord === 0 ? 1.2 : g.ord === 1 ? .8 : .45) * g.licht, ord: g.ord + 1, auf: .045, salz: 7 }); }
      else if (q > 1 && g.n > 0 && z < .88) kand.push({ g, d: norm([g.d[0] * .5 + k[0], g.d[1] * .5 + k[1] + .15, g.d[2] * .5 + k[2]]), w: (ob > .6 && g.d[1] < .75 ? .24 * zuf(g.id, 9) : .035) * g.licht * (g.ord < 2 ? 1 : .6), ord: g.ord + 1, auf: .09, salz: 8 });
    }
  }
  // Kraft der Wurzel verteilen
  const budget = .62 * t.wurzel ** .6; let summe = 0; for (const k of kand) { k.w *= 1 + .12 * (min(k.g.y, 4) - 1); if (t.stamm > 1.5) k.w *= max(.02, 1 - .98 * glatt(3.2, 7.2, hypot(k.g.x, k.g.y * .95, k.g.z))); summe += k.w; }
  const lmax = .85; let rest = budget; { let offen = kand.slice(), s = summe; for (let i = 0; i < 3 && offen.length; i++) { const je = rest / s, zu = offen.filter(k => k.w * je >= lmax); if (!zu.length) { for (const k of offen) k.l = k.w * je; rest = 0; break; } for (const k of zu) { k.l = lmax; rest -= lmax; s -= k.w; } offen = offen.filter(k => k.w * je < lmax); } }
  for (const k of kand) { const { g, d } = k, l = min(k.ord === 0 && J > 5 && g.schnitt !== J ? .42 : 9, (k.l || 0) * (.8 + .4 * zuf(g.id, J + 50))); if (l > .1) trieb(t, g, d, l, J, k); else if (g.licht > .12) spiess(t, g, d, J, k); }
  // Mehr Kraft als Spitzen: schlafende Knospen auf der Oberseite dicker Äste wachen auf, am liebsten nah an den Wunden
  t.ueber = max(0, rest); if (rest > 2) { const s = alt.filter(g => !g.tot && !g.art && g.j < J - 2 && g.r > .008 && g.y > (t.stamm || STAMM) * .9 && g.licht > .3).map(g => { const wund = (g.narben ? 2 : 0) + (g.schnitt ? 2 : 0) + (g.el?.narben || weiter(g)?.narben ? 1 : 0); return { g, p: zuf(g.id, J + 200) + .25 * wund + .5 * (1 - abs(g.d[1])) + .2 * g.licht }; }).sort((a, b) => b.p - a.p); let n = min(round((rest - 1.4) / .62), s.length, 70); for (let i = 0; i < n; i++) { const { g } = s[i], k = knospe(g); trieb(t, g, norm([k[0] * .35 + g.d[0] * .2, .9, k[2] * .35 + g.d[2] * .2]), (.55 + .5 * zuf(g.id, J + 300)) * min(1, rest / (n * .6) + .2), J, { ord: g.ord + 1, auf: .22, salz: 90 + J, wasser: true }); } }
  for (const g of t.g) if (g.j === J) g.neu = true;
  // Ernte dieses Jahres aus den Blütenknospen vom Vorjahr, danach neue Blütenknospen
  let blatt = 0; for (const g of t.g) blatt += blattflaeche(g) * (.25 + .75 * g.licht);
  const bl = t.g.filter(g => g.bl && !g.tot && g.j < J); let n = 0; for (const g of bl) { const z = zuf(g.id, J + 400), p = .25 + .6 * g.licht; g.bluete = J; g.apfel = z < p * .28 ? 2 : z < p ? 1 : 0; n += g.apfel; }
  const jeApfel = blatt / max(1, n); let masse = 0; for (const g of bl) if (g.apfel) { g.gramm = 240 * min(1.08, .3 + .7 * sqrt(jeApfel / 8)) * (.3 + .7 * glatt(.2, .95, g.licht)) * (.88 + .24 * zuf(g.id, J + 500)); masse += g.gramm * g.apfel; }
  t.ernte = { zahl: n, kg: masse / 1000, blueten: bl.length }; t.last = glatt(.05, .22, n / max(1, blatt));
  const druck = budget / max(.1, summe);                                   // Triebkraft: starkes Wachstum heißt weniger Blütenknospen
  t.druck = druck; licht(t);
  for (const g of t.g) { if (g.art) { g.bl = !g.tot && g.j < J && zuf(g.id, J + 600) < (.25 + .75 * glatt(.14, .42, g.licht)) * (g.licht > .14) * (1 - .55 * t.last) * (1 - .85 * glatt(1, 2, druck)); if (g.licht < .11) { if (++g.dunkel > 1) g.tot = true; } else g.dunkel = 0; } }
  sterben(t, J); dicken(t); biegen(t); t.wurzel += .55 * (max(20, min(t.kap || 1500, blatt)) - t.wurzel); t.blatt = blatt; return t;
}
function spiess(t, g, d, J, k) { if (g.k.some(e => e.art)) return; const ende = d === g.d, id = mische(g.id, J * 11 + 5), e = glied(t, g, ende ? norm([d[0], d[1] + .1, d[2]]) : norm([d[0] - g.d[0] * .1, d[1] + .1, d[2] - g.d[2] * .1]), .018 + .02 * zuf(id, 1), id, 1, J, id, (k.ord ?? g.ord) + (ende ? 1 : 0), 0); void e; }
function sterben(t, J) {                                                   // Zweige ohne lebende Blätter werden zu Totholz
  for (let i = t.g.length - 1; i >= 0; i--) t.g[i].leb = blattflaeche(t.g[i]) > 0 && t.g[i].licht > .07; const r = ordnung(t); for (let i = r.length - 1; i > 0; i--) if (r[i].leb) r[i].el.leb = true;
  for (const g of t.g) if (!g.leb && !g.tot && g.j < J && g.ord > 0) { if (++g.dunkel > 1) { g.tot = true; g.bl = false; } }
  for (const g of t.g) if (g.tot) g.totj ??= J; const ab = t.g.filter(g => g.tot && !g.el?.tot && g.el && J - g.totj > (g.art ? 1 : 2 + g.r * 400)); if (ab.length) { const weg = new Set(); for (const g of ab) { g.el.k = g.el.k.filter(k => k !== g); unterhalb(g, e => weg.add(e)); } t.g = t.g.filter(g => !weg.has(g)); }
}
export function ordnung(t) { const o = [], s = [t.g[0]]; while (s.length) { const e = s.pop(); o.push(e); const f = e.k.find(k => k.achse === e.achse); for (const k of e.k) if (k !== f) s.push(k); if (f) s.push(f); } return o; }      // erst das Elternglied, dann zusammenhängend der ganze Ast
export function dicken(t) { const o = ordnung(t), E = 2.35; for (const g of o) g.q = 0; for (let i = o.length - 1; i >= 0; i--) { const g = o[i], eigen = g.art ? .0036 : .003, r = max(g.r, (g.q + eigen ** E * (g.q ? .12 : 1)) ** (1 / E)); g.r = g.tot ? g.r : r; if (g.el) g.el.q += g.r ** E * (g.art ? .35 : 1); } }
export function biegen(t) {                                                // Früchte und Laub ziehen Fruchtäste nach unten, das Holz behält die Form
  const o = ordnung(t); for (const g of o) g.m = 0; for (let i = o.length - 1; i > 0; i--) { const g = o[i]; g.m += (g.apfel ? g.apfel * (g.gramm || 120) / 1000 : 0) + (g.art ? .012 : .01) + 900 * PI * g.r * g.r * g.l; g.el.m += g.m; }
  for (const g of o) { if (!g.el) { g.b = 0; continue; } const w = sqrt(max(0, 1 - g.d[1] ** 2)), b = g.ord === 0 || g.art || g.wasser && g.neu ? 0 : min(.008, 5e-8 * g.m * w / g.r ** 3 * (g.ord === 1 ? t.stamm > 1.5 ? .1 : .3 : 1)) * glatt(-.45, .25, g.d[1]) * (1 - glatt(5, 11, t.jahr - g.j)); g.b = (g.el.achse === g.achse ? g.el.b : g.el.b * .7) + b; if (g.ord === 0) g.b = 0; const a = min(g.ord === 1 ? .03 : .12, g.b); if (a) g.d = norm([g.d[0] * (1 + a * max(0, g.d[1])), g.d[1] - a * w, g.d[2] * (1 + a * max(0, g.d[1]))]); g.x = g.el.x + g.d[0] * g.l; g.y = max(.25, g.el.y + g.d[1] * g.l); g.z = g.el.z + g.d[2] * g.l; }
  for (const g of t.g) { g.x0 ??= g.x; g.y0 ??= g.y; g.z0 ??= g.z; g.r0 ??= 0; }
}

// ---------- Der Gärtner ----------
export const anfang = g => { while (g.el && g.el.achse === g.achse) g = g.el; return g; };
export const achsen = t => t.g.filter(g => g.el && g.el.achse !== g.achse && !g.art);
export const spitze = g => { for (let w; (w = weiter(g));) g = w; return g; };
export const laenge = g => { let l = 0; for (let e = g; e; e = weiter(e)) l += e.l; return l; };
// Was spricht gegen einen Ast? Liefert den Grund oder nichts
export function urteil(t, g) {
  if (g.ord === 0) return; const s = spitze(g), l = laenge(g), jung = g.j >= t.jahr - 1, r = [s.x - g.el.x, s.y - g.el.y, s.z - g.el.z], n = norm(r), a = aussen(g.el), hin = n[0] * a[0] + n[2] * a[2], leit = t.leit?.has(g.achse);
  if (g.tot) return 'tot'; if (leit) return; if (l < .16) return;
  const e = g.el, q = (e.von ?? 1) - 1 - (e.n ?? 0);
  if (g.wasser && n[1] > .7) return 'wasser';
  if (e.ord === 0 && e.y < t.leitY - .12) return 'tief';
  if (e.ord <= 1 && q <= 2 && jung && e.j >= t.jahr - 2 && punkt(n, e.d) > .8) return 'konkurrenz';
  if (e.ord <= 1 && g.r > (e.ord ? .95 : 1.1) * (weiter(e)?.r ?? 1) && g.r > .006 && punkt(n, e.d) > (e.ord ? .55 : .74)) return 'konkurrenz';
  if (e.ord === 0 && g.ord === 1 && e.y > t.leitY + .1 && e.y < t.leitY + .4 && l > .8) return 'dicht';
  if (e.ord >= 1 && n[1] > .86 && l > .25) return 'steil';
  if (e.ord >= 1 && hin < -.35 && l > .2 && hypot(e.x, e.z) < 1.3) return 'innen';
}
export function leitaeste(t, zahl = 3) {                                   // drei Leitäste wählen: gleichmäßig verteilt, weder steil noch flach
  const a = achsen(t).filter(g => g.ord === 1); let best, wert = -1e9; const wi = g => { const s = spitze(g); return Math.atan2(s.z - g.z, s.x - g.x); }, ne = g => { const s = spitze(g); return acos(norm([s.x - g.x, s.y - g.y, s.z - g.z])[1]) * 180 / PI; };
  const f = (i, l) => { if (l.length === zahl) { const w = l.map(wi).sort((p, q) => p - q), lu = w.map((v, n) => n ? v - w[n - 1] : v + 2 * PI - w[zahl - 1]), v = min(...lu) * 60 - l.reduce((s, g) => s + abs(ne(g) - 50), 0) + l.reduce((s, g) => s + laenge(g) * 20, 0); if (v > wert) { wert = v; best = l; } return; } for (; i < a.length; i++) f(i + 1, [...l, a[i]]); }; f(0, []); return best;
}
// Auf eine Knospe kürzen, die nach außen zeigt: gewünschte Länge des letzten Triebs, bis zu zwei Glieder daneben
export function mittenknospe(g) { let b = g, w = -9; for (let e = g, i = 0; e && e.el && i < 4; e = e.el, i++) { const k = knospe(e), v = -(k[0] * (e.x + e.d[0] * .8) + k[2] * (e.z + e.d[2] * .8)) * 6 - .1 * i; if (v > w) { w = v; b = e; } } return weiter(b); }
export function aussenknospe(g, soll) { const l = []; for (let e = g; e; e = weiter(e)) l.push(e); const i = max(1, min(l.length - 2, soll)); let b = i, w = -9; for (let k = max(1, i - 2); k <= min(l.length - 2, i + 2); k++) { const v = punkt(knospe(l[k]), aussen(l[k])) - .12 * abs(k - i); if (v > w) { w = v; b = k; } } return weiter(l[b]); }
export function pflanzschnitt(t, L = leitaeste(t), vorher = () => { }) {
  const schneide_ = (t, g) => { vorher(g); schneide(t, g); }, A = new Set(L.map(g => g.achse)); t.leit = A; t.leitY = min(...L.map(g => g.el.y)); for (const g of achsen(t)) if (g.ord === 1 && !A.has(g.achse)) schneide_(t, g);
  const hoch = min(...L.map(g => spitze(g).y)) - .12; for (const g of L) { let e = g, n = 0; while (weiter(e) && e.y < hoch) { e = weiter(e); n++; } const c = aussenknospe(g, max(3, n)); if (c) schneide_(t, c); }
  let m = t.g[0]; while (weiter(m) && m.y < hoch + .22) m = weiter(m); if (weiter(m)) schneide_(t, weiter(m));
}
// Der jährliche Schnitt. staerke 1 = mäßig und richtig
export function gaertner(t, { ohne = 0, schon = 0 } = {}) {
  formH = t.stamm > 1.5 ? -.3 : 0; formM = t.stamm > 1.5 ? 1.55 : 1; const J = t.jahr, jungeSpitze = a => { let e = a; while (weiter(e) && e.j < J) e = weiter(e); return e.j === J && e.achse === a.achse ? e : null; }; let n = 0;
  // höchstens ein Teil der Krone in einem Jahr: sonst antwortet der Baum mit Wassertrieben
  let darf = (J < 5 ? .4 : J < 9 ? .24 : .17) * (t.g.length + schon) - schon; const ab = g => { let k = 0; unterhalb(g, () => k++); return k; }, RANG = ['tot', 'wasser', 'konkurrenz', 'tief', 'innen', 'steil', 'dicht'];
  for (const [g] of achsen(t).map(g => [g, RANG.indexOf(urteil(t, g))]).filter(q => q[1] >= 0).sort((a, b) => a[1] - b[1])) { if (!t.g.includes(g)) continue; const k = ab(g); if (k > darf && urteil(t, g) !== 'tot') continue; darf -= k; schneide(t, g); n++; }
  // Stammverlängerung und Leitäste um ein gutes Drittel kürzen, Leitäste auf gleicher Höhe (Saftwaage), Mitte etwas höher
  if (J < 5) { const L = achsen(t).filter(g => t.leit.has(g.achse)), sp = L.map(g => [g, jungeSpitze(g)]).filter(q => q[1]); if (sp.length) { const hoch = min(...sp.map(([, s]) => s.y + (spitze(s).y - s.y) * .62)); for (const [, s] of sp) { let e = s, k = 0; while (weiter(e) && e.y < hoch) { e = weiter(e); k++; } const c = aussenknospe(s, max(2, k)); if (c) { schneide(t, c); n++; } } let m = jungeSpitze(t.g[0]) || null; if (m) { const ziel = max(hoch + .25, m.y + .2); while (weiter(m) && m.y < ziel) m = weiter(m); m = mittenknospe(m); if (m) { schneide(t, m); n++; } } } }
  // Mitteltrieb auch später jedes Jahr auf eine gute Handspanne Zuwachs kürzen, sonst bleibt der Stamm dazwischen kahl
  if (J >= 5 && J < 9) { let m = jungeSpitze(t.g[0]); if (m) { const ziel = m.y + .38; while (weiter(m) && m.y < ziel) m = weiter(m); m = mittenknospe(m); if (m) { schneide(t, m); n++; } } }
  // Größe halten: Was über die Kronenform hinausragt, auf einen Seitenzweig weiter innen ableiten
  if (J >= 5) for (const a of [t.g[0], ...achsen(t)]) { if (a.el && !t.g.includes(a)) continue; const s = spitze(a); if (drin(s) || darf < 0) continue; let e = s, z = null, rand = null; while (e && e.achse === a.achse) { if (drin(e)) { rand ||= e; if (e.k.some(k => k.achse !== e.achse && !k.art && laenge(k) > .2 && drin(spitze(k)))) { z = e; break; } } e = e.el; } if (z && hypot(z.x - rand.x, z.y - rand.y, z.z - rand.z) < .7) { darf -= ab(weiter(z)); schneide(t, weiter(z)); z.schnitt = 0; z.ableit = J; n++; } else if (rand && laengeBis(rand) > .15) { const c = a.ord ? weiter(rand) : mittenknospe(rand); if (c) { schneide(t, c); n++; } } else if (a.el && a.ord > 1) { schneide(t, a); n++; } }
  // Auslichten: wo es innen zu dunkel wird, ganze Fruchtäste wegnehmen, die ältesten und hängendsten zuerst
  if (J < 5) return n; licht(t); let weg = 0; const fr = achsen(t).filter(g => g.ord >= 1 && !t.leit.has(g.achse) && laenge(g) > .3); let li = mitte(t); for (const g of fr.sort((a, b) => wertAst(a) - wertAst(b))) { if (li > .7 || ohne || darf < 0) break; if (!t.g.includes(g)) continue; darf -= ab(g); schneide(t, g); n++; weg++; licht(t); li = mitte(t); }
  return n;
}
let formH = 0, formM = 1;      // Hochstamm: höher angesetzt und größer
export const drin = e => { const r = hypot(e.x, e.z) / formM, y = (e.y - formH) / formM; return y < 3.65 && r < (y < 2.1 ? 1.8 : 1.8 - (y - 2.1) * .88); };      // Pyramidenkrone: unten breit, oben schmal, damit überall Licht hinkommt
const laengeBis = g => { let l = 0; for (let e = g; e && e.achse === g.achse; e = e.el) l += e.l; return l; };
const wertAst = g => { let b = 0, n = 0, l = 0; unterhalb(g, e => { if (e.art) { n++; l += e.licht; b += e.bl ? 1 : 0; } }); return (b + .2 * n) / (1 + laenge(g) * 6) * (n ? l / n : .1); };
export const mitte = t => { let s = 0, n = 0; for (const g of t.g) if (g.art || g.frisch || g.neu) { s += g.licht; n++; } return n ? s / n : 1; };      // mittleres Licht an den Blättern

// ---------- Verjüngung alter Bäume ----------
// Viele Schnitte auf einmal: l = Anfänge der Äste, die fallen
export function schneideAlle(t, l) { const weg = new Set(); let n = 0; for (const g of l) { if (weg.has(g)) continue; n++; unterhalb(g, e => weg.add(e)); const el = g.el; el.k = el.k.filter(k => k !== g); if (el.achse !== g.achse) (el.narben ||= []).push({ d: g.d, r: g.r, j: t.jahr }); else { el.schnitt = t.jahr + 1; el.stumpf = t.jahr; } } t.g = t.g.filter(e => !weg.has(e)); return n; }
const lebend = t => t.g.reduce((s, g) => s + !g.tot, 0);
// Ein Winter: 1 Totholz heraus (dickes bleibt beim hohlen Baum als Wohnung stehen), 2 von dicht stehenden Wassertrieben nur einzelne behalten, 3 oben ein paar stärkere Äste weg, damit Licht ins Innere fällt
export function verjuenge(t, { art = 'vergessen', schon = 0, winter = 0 } = {}) {
  let darf = ({ hohl: .1, gekappt: .3 }[art] || .2) * [1, .8, .6, .5][min(3, winter)] * (lebend(t) + schon) - schon, n = 0; const ab = g => { let k = 0; unterhalb(g, e => { k += !e.tot; }); return k; };
  n += schneideAlle(t, t.g.filter(g => g.tot && g.el && !g.el.tot && !g.art && (art !== 'hohl' || g.r < .025)));
  const ri = g => { const s = spitze(g); return norm([s.x - g.el.x, s.y - g.el.y, s.z - g.el.z]); }, st = achsen(t).filter(g => !g.tot && g.el.r > .02 && g.r < .03 && laenge(g) > .35 && (g.wasser || ri(g)[1] > .8)).map(g => { const a = aussen(g.el), r = ri(g); return { g, q: (1 - r[1]) * 2 + .6 * (r[0] * a[0] + r[2] * a[2]) + .2 * zuf(g.id, 77) + (g.j < t.jahr - 2 ? .3 : 0) }; }).sort((a, b) => b.q - a.q), bleibt = [], fort = [];
  for (const { g } of st) { if (bleibt.some(b => hypot(b.x - g.el.x, b.y - g.el.y, b.z - g.el.z) < (art === 'gekappt' ? .34 : .5))) fort.push(g); else bleibt.push(g.el); } const w = []; for (const g of fort.sort((a, b) => b.r - a.r)) { const k = ab(g); if (k > darf) continue; darf -= k; w.push(g); } n += schneideAlle(t, w);
  const orte = []; licht(t);
  const k = achsen(t).filter(g => !g.tot && g.ord > 0 && g.r > .012 && g.r < .05 && !t.leit.has(g.achse)).map(g => { let b = 0, y = 0; unterhalb(g, e => { const f = blattflaeche(e) + (e.art ? 0 : .2); b += f; y += f * e.y; }); return { g, b, y: y / max(1, b) }; }).filter(q => q.b > 40).sort((a, b) => b.y * (1 - 6 * b.g.r) - a.y * (1 - 6 * a.g.r));
  for (const { g, y } of k) { if (darf < 30 || y < t.stamm + 2.2) break; if (orte.some(o => hypot(o.x - g.x, o.y - g.y, o.z - g.z) < .7)) continue; let e = g, weg = false; for (; e; e = e.el) if (!t.g.length || e.fort) { weg = true; break; } if (weg) continue; const a = ab(g); if (a > darf) continue; darf -= a; orte.push({ x: g.x, y: g.y, z: g.z }); unterhalb(g, e => e.fort = true); n += schneideAlle(t, [g]); }
  return n;
}

// ---------- Alte Bäume: vorab gerechnet (modell/alte.mjs), hier nur ausgepackt ----------
// je Glied 13 Byte: Elternglied (2, Abstand zurück), Lage zum Elternglied in mm (3), Dicke in 0,01 mm (2), Jahr, Merkmale, Ordnung, Drehung, n, von
export function packe(t) { const o = ordnung(t), nr = new Map(o.map((g, i) => [g, i])), b = new Uint8Array(o.length * 13), v = new DataView(b.buffer), P = []; o.forEach((g, i) => { const e = g.el ? nr.get(g.el) : 0, p = P[e] || [0, 0, 0], q = [g.x, g.y, g.z].map((c, k) => max(-127, min(127, round((c - p[k]) * 1000)))), a = i * 13; P.push(q.map((c, k) => p[k] + c / 1000)); v.setUint16(a, g.el ? i - e : 0); q.forEach((c, k) => v.setInt8(a + 2 + k, c)); v.setUint16(a + 5, min(65535, round(g.r * 1e5))); b[a + 7] = g.j + 5; b[a + 8] = g.art | (g.bl ? 2 : 0) | (g.tot ? 4 : 0) | (g.wasser ? 8 : 0) | (g.el && g.el.achse === g.achse ? 16 : 0) | (g.stumpf !== undefined ? 32 : 0) | (g.hohl ? 64 : 0) | (g.bruch ? 128 : 0); b[a + 9] = min(255, g.ord); b[a + 10] = round(((g.w % (2 * PI)) + 2 * PI) % (2 * PI) / (2 * PI) * 255); b[a + 11] = g.n ?? 0; b[a + 12] = g.von ?? 1; }); return b; }
export function auspacken(b, kopf) { const v = new DataView(b.buffer, b.byteOffset), n = b.length / 13, t = { g: [], last: 0, ...kopf, leit: new Set() }; for (let i = 0; i < n; i++) { const a = i * 13, zu = v.getUint16(a), el = zu ? t.g[i - zu] : null, q = [0, 1, 2].map(k => v.getInt8(a + 2 + k) / 1000), l = hypot(...q), f = b[a + 8], id = mische(kopf.saat, i + 1), g = { id, el, k: [], d: l ? q.map(c => c / l) : [0, 1, 0], l, x: (el?.x || 0) + q[0], y: (el?.y || 0) + q[1], z: (el?.z || 0) + q[2], r: v.getUint16(a + 5) / 1e5, j: b[a + 7] - 5, art: f & 1, bl: !!(f & 2), tot: !!(f & 4), wasser: !!(f & 8), ord: b[a + 9], w: b[a + 10] / 255 * 2 * PI, n: b[a + 11], von: b[a + 12], licht: 1, dunkel: 0, schnitt: 0, apfel: 0 }; g.achse = f & 16 ? el.achse : id; if (f & 32) g.stumpf = kopf.jahr - 9; if (f & 64) g.hohl = true; if (f & 128) g.bruch = true; if (g.tot) g.totj = kopf.jahr; if (el) el.k.push(g); t.g.push(g); } (kopf.leitNr || []).forEach(i => t.leit.add(t.g[i].achse)); return t; }
