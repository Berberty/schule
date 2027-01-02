// Die Karosserie im Stil der 1950er-Jahre, eigener Entwurf ohne Vorbild. Alles in Metern: x nach vorn, y nach oben, z zur rechten Seite des Autos. Eine glatte Fläche wird gerechnet und dann mit Grenzlinien in Blech, Scheiben, Leuchten und Fugen zerschnitten.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, min, max, abs, PI, hypot, sign, sqrt } = Math, hoch = (x, p) => sign(x) * abs(x) ** p;
export const MASS = { vorn: 1.40, hinten: -1.36, rad: .345, spur: .80, spurHinten: .77, bug: 2.30, heck: -2.46, breit: .925 };
const M = MASS, klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = (a, b, x) => { const k = klemm((x - a) / (b - a)); return k * k * (3 - 2 * k); };
// weiche Kurve durch Stützpunkte [x, y], ohne Überschwingen (monotone kubische Kurve)
export function kurve(p) {
  const n = p.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0])); m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) { const a = p[i][0] - p[i - 1][0], b = p[i + 1][0] - p[i][0]; m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (a + b) / ((2 * b + a) / d[i - 1] + (b + 2 * a) / d[i]); }
  return x => { x = klemm(x, p[0][0], p[n - 1][0]); let i = 0; while (i < n - 2 && x > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, u = 1 - t; return p[i][1] * u * u * (1 + 2 * t) + m[i] * h * t * u * u + p[i + 1][1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; };
}
// ---------- Unterteil: Haube, Flanken, Heck ----------
const deck = kurve([[-2.46, .90], [-2.2, .955], [-1.7, .985], [-1.2, .985], [-.4, .965], [.6, .965], [1.05, .975], [1.6, .935], [2.0, .875], [2.30, .80]]), unten = kurve([[-2.46, .30], [-2.0, .26], [-1.3, .20], [1.4, .19], [2.0, .21], [2.30, .26]]), breite = kurve([[-2.46, .80], [-1.9, .875], [-1.3, .905], [0, .895], [1.3, .915], [1.8, .905], [2.30, .84]]);
// Kotflügel vorn sanft, hinten eine Flosse, die nach hinten ansteigt
const kotVorn = kurve([[-.2, 0], [.7, .012], [1.5, .040], [2.0, .045], [2.30, .03]]), flosse = kurve([[-2.46, .165], [-2.2, .140], [-1.6, .070], [-1.0, .020], [-.4, 0]]), spitz = kurve([[-2.46, .93], [-1.2, .90], [0, .84], [2.30, .80]]);
const EV = .46, EH = .24, schrumpf = x => klemm(x > 0 ? (x - (M.bug - EV)) / EV : (M.heck + EH - x) / EH);
const MITTE = .56;
function flanke(x, a) {                                                          // a: 0 unten in der Mitte, 1 oben in der Mitte
  const t = schrumpf(x), kz = (1 - t ** 3.2) ** (1 / 2.6), ky = (1 - t ** 4.5) ** (1 / 2.8), w = breite(x) * kz, o = MITTE + (deck(x) - MITTE) * ky, u = MITTE - (MITTE - unten(x)) * ky, w0 = (a - .5) * PI, s = sin(w0), c = max(0, cos(w0)), oben = s > 0;
  let y = oben ? MITTE + (o - MITTE) * hoch(s, .52) : MITTE + (MITTE - u) * hoch(s, .5), z = w * hoch(c, oben ? .34 : .24); const fl = w > 1e-6 ? klemm(z / w) : 0;
  if (oben) { const h = kotVorn(x) + flosse(x), q = spitz(x), k = klemm((y - MITTE) / max(.01, o - MITTE)), innen = klemm((fl - (q - .34)) / .34), g = (fl > q ? 1 : innen ** (x < 0 ? 3.2 : 2) * (3 - 2 * innen) ** (x < 0 ? .3 : 1)) * k ** 3; y += h * ky * min(1.05, g); if (x > .9) y += .030 * glatt(.9, 1.3, x) * glatt(2.3, 1.9, x) * Math.exp(-((z / .26) ** 2)); }      // dazu eine Wölbung in der Mitte der Haube
  z += fl ** 6 * kz * (-.022 * Math.exp(-(((y - .40) / .12) ** 2)) * glatt(1.05, .55, abs(x - .02)) - .030 * glatt(.80, 1.02, y) * glatt(-.9, -1.6, x));
  z += fl ** 6 * kz * .020 * Math.exp(-(((hypot(x - M.vorn, y - M.rad) - .40) / .10) ** 2));
  return [x, y, z];
}
// ---------- Oberteil: Scheiben und Dach ----------
const VO = 1.04, HI = -1.86, dach = kurve([[HI, .93], [-1.76, 1.06], [-1.58, 1.24], [-1.30, 1.41], [-.9, 1.505], [-.35, 1.535], [.12, 1.515], [.40, 1.435], [.62, 1.28], [.84, 1.09], [VO, .90]]), gurt = kurve([[HI, .85], [VO, .85]]), wUnten = kurve([[HI, .60], [-1.6, .735], [-1.0, .80], [.3, .81], [.72, .79], [VO, .66]]), wOben = kurve([[HI, .46], [-1.4, .56], [-.6, .635], [.15, .645], [.6, .68], [VO, .62]]);
const reling = (x, h) => wUnten(x) + (wOben(x) - wUnten(x)) * h;
function haus(x, a) {
  const o = dach(x), u = gurt(x), w0 = a * PI / 2, h = hoch(sin(w0), .66), zMax = reling(x, h * .92); return [x, u + (o - u) * h, zMax * hoch(max(0, cos(w0)), .40)];
}
const dachHoehe = (x, z) => { let a = 0, b = 1; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; haus(x, m)[2] > z ? a = m : b = m; } return haus(x, a)[1]; };
const deckHoehe = (x, z) => { let a = .5, b = 1; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; flanke(x, m)[2] > z ? a = m : b = m; } return flanke(x, a)[1]; };

// ---------- Netz und Schnitt ----------
function netz(f, xs, as) {
  const p = [], nn = [], e = 5e-4, D = [], ort = (x, a) => new T.Vector3(...f(x, a)), a0 = as[0], a1 = as[as.length - 1], x0 = xs[0], x1 = xs[xs.length - 1];
  for (const x of xs) { const zp = [], zn = []; for (const a of as) { const xa = klemm(x - e, x0, x1), xb = klemm(x + e, x0, x1), aa = klemm(a - e, a0, a1), ab = klemm(a + e, a0, a1), n = ort(xb, a).sub(ort(xa, a)).cross(ort(x, ab).sub(ort(x, aa))); zp.push(f(x, a)); n.lengthSq() < 1e-20 ? n.set(sign(x) || 1, 0, 0) : n.normalize(); zn.push([n.x, n.y, n.z]); } p.push(zp); nn.push(zn); }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < as.length - 1; j++) { const v = (a, b) => [...p[a][b], ...nn[a][b]], A = v(i, j), B = v(i + 1, j), C = v(i + 1, j + 1), E = v(i, j + 1); D.push([A, B, C], [A, C, E]); }
  return D;
}
// teilt Dreiecke entlang f = 0: [wo f > 0, Rest]. f bekommt x, y, z (z immer rechts, also positiv)
export function schneide(D, f) {
  const ja = [], nein = [], mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  for (const d of D) { const w = d.map(v => f(v[0], v[1], v[2])), n = w.filter(v => v > 0).length; if (n === 3) { ja.push(d); continue; } if (!n) { nein.push(d); continue; }
    const allein = w.findIndex(v => (v > 0) === (n === 1)), a = d[allein], b = d[(allein + 1) % 3], c = d[(allein + 2) % 3], wa = w[allein], wb = w[(allein + 1) % 3], wc = w[(allein + 2) % 3], p = mix(a, b, wa / (wa - wb)), q = mix(a, c, wa / (wa - wc)); (n === 1 ? ja : nein).push([a, p, q]); (n === 1 ? nein : ja).push([p, b, c], [p, c, q]); }
  return [ja, nein];
}
export function form(D, seiten = [1, -1]) {                                      // Dreiecke zu einem Körper, 1 rechts, -1 gespiegelt nach links
  const p = [], n = []; for (const d of D) for (const s of seiten) for (const v of s > 0 ? d : [d[0], d[2], d[1]]) { p.push(v[0], v[1], v[2] * s); n.push(v[3], v[4], v[5] * s); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g;
}
const reihe = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), enden = n => reihe(-1, 1, n).map(t => { const s = .55 * t + .45 * sin(t * PI / 2); return s > 0 ? s * M.bug : -s * M.heck; });
// Abstand zu einem Vieleck mit runden Ecken, innen positiv
const eck = (p, r = 0) => (x, y) => { let d = 1e9, drin = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[i], [bx, by] = p[j], t = klemm(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); d = min(d, hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay))); if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) drin = !drin; } return (drin ? d : -d) + r; };
const linie = (x1, y1, x2, y2) => { const l = hypot(x2 - x1, y2 - y1); return (x, y) => ((x - x1) * (y2 - y1) - (y - y1) * (x2 - x1)) / l; };

// Zierlinien an der Seite: Zwischen ihnen liegt der helle Pfeil, der sich nach hinten öffnet
export const linieOben = kurve([[-2.46, .845], [-1.8, .825], [-1.0, .775], [.2, .735], [1.30, .715]]), linieUnten = kurve([[-2.46, .60], [-1.8, .615], [-1.0, .655], [.2, .695], [1.30, .713]]);
const saeuleV = y => .735 - .62 * max(0, y - 1.0), saeuleH = y => -1.36 + .30 * max(0, y - 1.0) - .5 * max(0, y - 1.25) ** 2;      // Frontscheibe und Heckscheibe laufen um die Ecke
export const OBEN = 1.415;
// teilen: jedes Blech einzeln (Kotflügel, Bugmaske, Seitenteile, Schweller …), ohne hellen Pfeil; Frontscheibe reicht ins Dach. Ohne Angabe bleibt alles wie beim gläsernen Auto
export function karosserie({ teilen = false } = {}) {
  const T_ = {}, dazu = (n, D) => (T_[n] ||= []).push(...D), FUGE = .0032;
  const fuge = (D, f) => { const [a, r] = schneide(D, (x, y, z) => f(x, y, z) - FUGE), [m, b] = schneide(r, (x, y, z) => f(x, y, z) + FUGE); dazu('fuge', m); return [a, b]; };
  let U = netz(flanke, enden(200), reihe(0, 1, 120)), H = netz(haus, reihe(HI, VO, 150), reihe(0, 1, 72));
  // Radhäuser (hinten halb verdeckt), offener Boden, Platz fürs Oberteil
  U = schneide(U, (x, y, z) => z < .5 ? 1 : hypot(x - M.vorn, y - M.rad) - .392)[0]; U = schneide(U, (x, y, z) => z < .5 ? 1 : max(hypot(x - M.hinten, y - M.rad) - .40, y - .575))[0];
  U = schneide(U, (x, y, z) => y - .30 + .16 * max(glatt(.56, .72, z), glatt(1.76, 1.92, x), glatt(-1.86, -2.0, x)))[0];
  const mem = new Map(), haelt = (f, q) => (x, z) => { const k = q + ((x * 1e5) | 0) + '_' + ((z * 1e5) | 0); let v = mem.get(k); if (v === undefined) mem.set(k, v = f(x, z)); return v; }, dH = haelt(dachHoehe, 'h'), kH = haelt(deckHoehe, 'd');
  U = schneide(U, (x, y, z) => y < .8 || x < HI || x > VO || z > wUnten(x) - .004 ? 1 : y - dH(x, z))[0]; H = schneide(H, (x, y, z) => y - kH(x, min(z, breite(x) * .98)))[0];
  // Oberteil: Scheiben, dazwischen schmale verchromte Rahmen
  const CHROM = .011; const teilH = (n, f, rahmen) => { let k; [k, H] = schneide(H, (x, y, z) => f(x, y, z) - CHROM); dazu(n, k); [k, H] = schneide(H, f); dazu(teilen ? rahmen : 'chrom', k); };
  const vornUnten = (x, y, z) => min(x - saeuleV(y) - .030, OBEN - y + .02 * (z / .6) ** 2), imDach = eck([[.40, -.43], [.40, .43], [.78, .43], [.78, -.43]], .09);      // imDach: Glasfläche über der alten Oberkante, von oben gesehen mit runden Ecken
  teilH(teilen ? 'frontscheibe' : 'scheibe', teilen ? (x, y, z) => max(vornUnten(x, y, z), y > 1.15 ? imDach(x, z) : -1) : vornUnten, 'rahmenV');
  teilH(teilen ? 'heckscheibe' : 'scheibe', (x, y, z) => min(saeuleH(y) - .055 - x, OBEN - .035 - y, y - 1.0), 'rahmenH');
  const seite = (x, y, z) => min(saeuleV(y) - .012 - x, x - saeuleH(y) - .055, OBEN - y, z - .40, y - 1.0), pfosten = x => abs(x + .40) - .012; teilH(teilen ? 'fensterV' : 'fenster', (x, y, z) => min(seite(x, y, z), x + .39), 'rahmenS'); teilH(teilen ? 'fensterH' : 'fenster', (x, y, z) => min(seite(x, y, z), -.41 - x), 'rahmenS'); { let k; [k, H] = schneide(H, seite); dazu(teilen ? 'rahmenS' : 'chrom', k); } dazu('dach', H);
  // Restliches Blech in Einzelteile: erst vorn, Mitte, hinten, dann innen und außen. Nähte 3 mm breit
  const bleche = D => { const naht = (D, f) => { const [a, r] = schneide(D, (x, y, z) => f(x, y, z) - .0015), [m, b] = schneide(r, (x, y, z) => f(x, y, z) + .0015); dazu('fuge', m); return [a, b]; };
    const [vorn, r1] = naht(D, x => x - .60), [seiteV, innenV] = naht(vorn, (x, y, z) => z - .60), [maske, windlauf] = naht(innenV, x => x - 1.5), [schweller, r2] = naht(r1, (x, y, z) => min(.268 - y, x + .46, z - .5)), [seiteH, innenH] = naht(r2, (x, y, z) => z - .525), [heck, ablage] = naht(innenH, (x, y) => min(.51 - y, -1.9 - x)); dazu('kotfl', seiteV); dazu('maske', maske); dazu('windlauf', windlauf); dazu('schweller', schweller); dazu('seite', seiteH); dazu('heck', heck); dazu('ablage', ablage); };
  // Unterteil: Grill, Kennzeichen, heller Pfeil
  let R = U, k; const teil = (n, f) => { [k, R] = schneide(R, f); dazu(n, k); };
  teil('gitter', (x, y, z) => x > 1.9 ? .105 * (1 - (z / .56) ** 4) - abs(y - .53) : -1); teil('schwarz', (x, y, z) => min(.215 - y, z - .6));
  const pfeil = (x, y, z) => min(linieOben(x) - y, y - linieUnten(x), z - .55, x + 2.40);
  // Klappen und Türen mit Fugen
  const haube = (x, y, z) => min(.60 - z, x - 1.0, 2.13 - x, y - .70), [ha, r1] = fuge(R, haube); dazu('haube', ha);
  const tuerF = eck([[.80, .27], [.86, .60], [.78, 1.05], [-.42, 1.05], [-.47, .60], [-.42, .27]]); let [tv, r2] = fuge(r1, (x, y, z) => min(tuerF(x, y), z - .55)); if (teilen) dazu('tuer', tv); else { const [hell, rest] = schneide(tv, pfeil); dazu('tuer', rest); dazu('tuerhell', hell); }
  const klappe = (x, y, z) => min(.52 - z, -1.90 - x, y - .50), [kl, r4] = fuge(r2, klappe); dazu('klappe', kl); if (teilen) bleche(r4); else { const [hell, rest] = schneide(r4, pfeil); dazu('blech', rest); dazu('hell', hell); }
  const aus = {}, zwei = teilen ? ['tuer', 'fensterV', 'fensterH', 'rahmenS', 'kotfl', 'schweller', 'seite'] : ['tuer', 'tuerhell', 'fenster']; for (const n in T_) if (!zwei.includes(n)) aus[n] = form(T_[n]); for (const n of zwei) { aus[n + 'R'] = form(T_[n], [1]); aus[n + 'L'] = form(T_[n], [-1]); }
  aus.radhaus = radhaus(); return aus;
}
function radhaus() {                                                             // dunkle Schalen über den Rädern
  const p = [], n = []; for (const x of [M.vorn, M.hinten]) for (const s of [1, -1]) for (let i = 0; i < 40; i++) { const w = k => -.25 + (PI + .5) * k / 40, q = (k, z) => [x + .394 * cos(w(k)), M.rad + .394 * sin(w(k)), s * z], nn = k => [-cos(w(k)), -sin(w(k)), 0]; for (const [k, z] of [[i, .42], [i + 1, .42], [i + 1, .86], [i, .42], [i + 1, .86], [i, .86]]) { p.push(...q(k, z)); n.push(...nn(k)); } for (const e of [q(i, .42), q(i + 1, .42), [x, M.rad, s * .42]]) { p.push(...e); n.push(0, 0, s); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g;
}
// Wie weit außen die Flanke an der Stelle x, y liegt
const seiteZ = (x, y) => { let a = .2, b = .95; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; flanke(x, m)[1] < y ? a = m : b = m; } return flanke(x, a)[2]; };
export const flaeche = { flanke, haus, dachHoehe, deckHoehe, seiteZ };
