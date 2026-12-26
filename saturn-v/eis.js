// Eis an der Saturn V: Reif auf den kalten Tanks, Schollen, die im Beben abreißen, im Fallen weiter zerbrechen und zersplittern.
//
// Grundsatz: Kein Stück ist eine gedrehte oder gestreckte Kopie eines anderen. Die Reifschicht wird beim Laden wirklich zerbrochen:
// Risse teilen die Abwicklung der Tanks in Tausende Stücke, jedes mit eigenem Umriss, eigener Dicke und schrägen, rauen Bruchkanten.
// Was sich löst, passt genau in die Lücke, die es hinterlässt.
//
// Zeit: Alles ist aus der Zeit t berechnet, nichts wird Bild für Bild weitergerechnet. Deshalb darf t springen und rückwärts laufen.
// Jede Scholle hat bis zu vier Flugabschnitte (ganzes Feld, Bruchstück, Einzelstück, Abpraller). Beim Laden wird für jeden Abschnitt
// Startzeit, Ort, Geschwindigkeit, Lage und Drehung bestimmt, die Grafikkarte rechnet daraus die Stellung zur Zeit t.
import * as THREE from 'three';
import {U, SUN, FOG, einbau} from './welt.js';
import {VOLQ} from './rauch.js';
import {bahn, HOCH} from './zeit.js';

const V3 = THREE.Vector3, G = 9.81, WIND = [-.8, .8], TAU = Math.PI * 2, glv = v => `vec3(${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)})`;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// ---- Zufall mit festem Startwert: Das Eis ist bei jedem Laden dasselbe, und Zurückspulen zeigt dieselben Stücke ----
let saat = 0;
const zf = () => { saat = saat + 0x6D2B79F5 | 0; let t = Math.imul(saat ^ saat >>> 15, 1 | saat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rnd = (a, b) => b === undefined ? (zf() * 2 - 1) * a : a + zf() * (b - a);
const gauss = () => Math.sqrt(-2 * Math.log(1 - zf())) * Math.cos(TAU * zf());
const hash = (i, j, s) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 2147483648 - 1; };
// Weiches Rauschen (−1…1) auf der Abwicklung; nu Gitterzellen ringsum, damit es am Umfang nahtlos schließt
function rau(x, y, nu, s) {
  const i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a *= a * (3 - 2 * a); b *= b * (3 - 2 * b);
  const p = (i % nu + nu) % nu, q = (p + 1) % nu;
  return mix(mix(hash(p, j, s), hash(q, j, s), a), mix(hash(p, j + 1, s), hash(q, j + 1, s), a), b);
}

// ---- Tanks: Höhenbereich, Halbmesser, Anteil des Reifs, der sich löst, Dicke ----
// Am dicksten sitzt das Eis am ungedämmten Sauerstofftank der ersten Stufe. Zweite und dritte Stufe sind gedämmt: dünner Reif, wenig Schollen.
const TANKS = [{z0: 25.0, z1: 38.9, r: 5.045, los: .66, dick: 1.22}, {z0: 47.9, z1: 63.5, r: 5.045, los: .46, dick: .72}, {z0: 75.0, z1: 82.9, r: 3.317, los: .34, dick: .42}];
const TMIN = -6.6, TSPAN = 17;                                     // Zeitbereich, der in der Karte der Abrisszeiten steckt
// Wann löst sich wie viel? Erst rieselt es, mit vollem Schub kommt das meiste, nach dem Abheben lässt es nach.
const ABLAUF = [[0, -6.25], [.05, -5.2], [.16, -4.1], [.36, -2.7], [.58, -1.1], [.76, .6], [.88, 2.3], [.96, 4.6], [1, 8.6]];
const abriss = x => { for (let i = 1; i < ABLAUF.length; i++) if (x <= ABLAUF[i][0]) return mix(ABLAUF[i - 1][1], ABLAUF[i][1], (x - ABLAUF[i - 1][0]) / (ABLAUF[i][0] - ABLAUF[i - 1][0])); return 8.6; };

const ABSTAND = .028;      // so stark müssen sich die Umrisse zweier Schollen mindestens unterscheiden (Anteil am mittleren Halbmesser)

// ---- Vielecke ----
const flaeche = p => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return a / 2; };
const mitte = p => { let a = 0, x = 0, y = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const c = p[j][0] * p[i][1] - p[i][0] * p[j][1]; a += c; x += (p[j][0] + p[i][0]) * c; y += (p[j][1] + p[i][1]) * c; } return Math.abs(a) < 1e-9 ? p[0].slice() : [x / a / 3, y / a / 3]; };
// Hälfte des Vielecks mit n·(x−c) <= 0
function halb(p, nx, ny, c) {
  const o = [];
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[j], b = p[i], da = a[0] * nx + a[1] * ny - c, db = b[0] * nx + b[1] * ny - c;
    if (da <= 0 !== db <= 0) { const k = da / (da - db); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    if (db <= 0) o.push(b);
  }
  return o;
}

// ---- Bewegung eines Abschnitts: freier Fall mit Luftwiderstand (geschlossene Lösung), Flattern, Taumeln um zwei Achsen ----
// Dieselbe Rechnung steht unten noch einmal für die Grafikkarte (BEWEGUNG).
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion(), va = new V3(), vb = new V3(), vc = new V3(), vd = new V3();
function ort(o, t, aus) {
  const s = t - o.T, e = (1 - Math.exp(-o.k * s)) / o.k, f = o.fa * (1 - Math.cos((2 + o.w1.length() * .5) * s)), l = Math.hypot(o.w1.x, o.w1.z) + 1e-3, wy = -G / o.k;
  return aus.set(o.p.x + o.wx * s + (o.v.x - o.wx) * e + f * o.w1.z / l, o.p.y + wy * s + (o.v.y - wy) * e, o.p.z + o.wz * s + (o.v.z - o.wz) * e - f * o.w1.x / l);
}
const lauf = (o, s) => o.b > 0 ? s - (1 - Math.exp(-o.b * s)) / o.b : s;
function lage(o, t, aus) {
  const m = lauf(o, t - o.T), a = o.w1.length(), b = o.w2.length();
  aus.copy(o.q); if (a > 1e-4) aus.premultiply(qa.setFromAxisAngle(va.copy(o.w1).divideScalar(a), a * m));
  return b > 1e-4 ? aus.multiply(qb.setFromAxisAngle(va.copy(o.w2).divideScalar(b), b * m)) : aus;
}
const BEWEGUNG = `
 vec4 hol(highp sampler2D t,int i){return texelFetch(t,ivec2(i&511,i>>9),0);}
 vec3 dreh(vec3 v,vec3 w,float m){float a=length(w);if(a<1e-4)return v;vec3 n=w/a;a*=m;float c=cos(a);return v*c+cross(n,v)*sin(a)+n*dot(n,v)*(1.-c);}
 vec3 qdreh(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
 vec3 bewegt(int r,vec3 P,float t){r*=7;vec4 a=hol(bT,r),b=hol(bT,r+1),q=hol(bT,r+2),c=hol(bT,r+3),d=hol(bT,r+4),e=hol(bT,r+5);
  float s=max(t-a.w,0.),k=b.w,g=(1.-exp(-k*s))/k,m=c.w>0.?s-(1.-exp(-c.w*s))/c.w:s;vec2 u=hol(bT,r+6).xy;vec3 w=vec3(u.x,${(-G).toFixed(2)}/k,u.y);
  vec3 p=a.xyz+w*s+(b.xyz-w)*g+vec3(c.z,0.,-c.x)/(length(c.xz)+1e-3)*d.w*(1.-cos((2.+length(c.xyz)*.5)*s));
  vec3 l=dreh(qdreh(q,dreh(P-e.xyz,d.xyz,m)),c.xyz,m);
  return p+l;}`;
// Schatten der Rakete auf fallendes Eis (rp = Ort der Rakete): 0 im Schatten, 1 in der Sonne
const RAKS = `float rakS(vec3 p,vec3 rp){const vec3 s=${glv(SUN)};vec2 q=p.xz-rp.xz;float k=-dot(q,s.xz)/dot(s.xz,s.xz);if(k<=0.)return 1.;float y=p.y+k*s.y-rp.y,R=y<67.?5.03:3.3;return max(smoothstep(R-.5,R+.4,length(q+k*s.xz)),smoothstep(84.,92.,y));}`;

// Relief des Reifs (Höhe in Metern) und sein Gefälle in der Fläche; dasselbe für die Schicht am Tank und für die Außenseite der Schollen
const KORN = phone => `float korn(vec3 p){return texture(noi,p*2.7).g*.012+texture(noi,p*vec3(1.,.55,1.)*.95).r*.026${phone ? '' : '+texture(noi,p*8.).r*.004'};}
 vec3 korngefaelle(vec3 p,float k,float f){const float E=.03;vec3 tv=vec3(-p.z,0.,p.x)/length(p.xz);float k0=k*.012+texture(noi,p*vec3(1.,.55,1.)*.95).r*.026${phone ? '' : '+f*.004'};return (tv*(korn(p+tv*E)-k0)+vec3(0.,korn(p+vec3(0.,E,0.))-k0,0.))/E;}`;

export class Eis {
  // o: scene, fxS (Szene der durchsichtigen Lagen), phone, DECK, GEOM und gU (Tiefe der Szene), PRE (Mischung), fq (Trübung), fp und fi (Ort und Stärke des Feuers)
  constructor(o) {
    this.o = o; this.krusten = new THREE.Group();
    this.et = {value: -20}; this.cr = {value: 0}; this.rpU = {value: new V3()};
    saat = 19690716; const ms0 = performance.now();
    this.stueck = []; this.rec = []; this.krumen = []; this.staub = [];
    TANKS.forEach((T, i) => this.tank(T, i));
    this.schollenBauen(); this.krumenBauen(); this.staubBauen(); this.schleierBauen();
    this.ms = Math.round(performance.now() - ms0);
    o.scene.add(this.schollen, this.krumenM); o.fxS.add(this.schleier, this.staubM);
  }

  // Raketenfeste Lage zur Zeit t in die Welt übertragen
  rakete(t) { bahn.lage(t, this.rp || (this.rp = new V3()), this.rr || (this.rr = new THREE.Euler())); this.rq = (this.rq || new THREE.Quaternion()).setFromEuler(this.rr); return this; }

  // ---- Ein Tank: Dicke des Reifs, Risse, Abrisszeiten ----
  tank(T, nr) {
    const {phone} = this.o, w = TAU * T.r, H = T.z1 - T.z0, S = nr * 100;
    // Dicke in Metern: große Flecken, Laufspuren von oben nach unten, feine Buckel, Eiswulst an der Unterkante, ausgefranster oberer Rand
    const n = l => Math.max(3, Math.round(w / l)), [n1, n2, n3, n4] = [n(5.2), n(1.5), n(.62), n(.42)];
    const dicke = (u, y) => {
      const a = rau(u / w * n1, y / 3.6, n1, S + 1), b = rau(u / w * n2, y / 1.1, n2, S + 2), c = rau(u / w * n3, y / 3.1 + .5 * a, n3, S + 3), d = rau(u / w * n4, y / .36, n4, S + 4);
      const e = y / H, rand = ss(-.02, .006 + .006 * c, e) * (1 - ss(.90 + .05 * b, .985 + .03 * a, e));
      const buckel = Math.max(0, c * .75 + d * .75 - .30) ** 1.3, wulst = Math.exp(-(((y - .42 - .18 * a) / .26) ** 2)) * Math.max(0, .55 + .8 * b + .5 * d);
      const naht = 1 - .45 * Math.exp(-((((y + .06) % 2.03 - .06) / .10) ** 2));      // über den Ringspanten des Tanks wächst weniger Reif
      return Math.max(0, (.030 + .034 * a + .022 * b + .020 * c + .012 * d + .16 * buckel) * naht * T.dick + .10 * wulst * T.dick + .05 * T.dick * Math.exp(-y / 1.7)) * rand;
    };
    // Verbiegung der Ebene: Aus geraden Rissen werden geschwungene, ausgefranste. Sie ist eine Funktion des Ortes, deshalb passen Nachbarn genau zusammen.
    const okt = [[2.7, .40], [.80, .095], [.27, .026], [.10, .009]].map(([l, a], i) => [n(l), l, a, S + 20 + i * 2]);
    const biege = (x, y) => { let u = x, v = y; const f = ss(0, .8, Math.min(y, H - y)); for (const [m, l, a, s] of okt) { u += a * rau(x / w * m, y / l, m, s); v += a * f * rau(x / w * m + 7.3, y / l + 3.1, m, s + 1); } return [u, v]; };

    // Grobe Zellen (Voronoi, am Umfang geschlossen), Größe sehr verschieden
    const N = Math.round(w * H / 1.15), P = [];
    for (let i = 0; i < N; i++) { const c = zf() < .5 && P.length ? P[zf() * P.length | 0] : null; P.push(c ? [(c[0] + gauss() * .55 + w) % w, cl(c[1] + gauss() * .55, .02, H - .02)] : [zf() * w, zf() * H]); }
    const zellen = P.map((p, i) => {
      const nb = [];
      for (let R = 3; nb.length < 24 && R < 40; R *= 2) { nb.length = 0; for (let j = 0; j < N; j++) if (j !== i) { let dx = P[j][0] - p[0]; const dy = P[j][1] - p[1]; dx -= Math.round(dx / w) * w; if (dx * dx + dy * dy < R * R) nb.push([dx * dx + dy * dy, dx, dy, j]); } }
      nb.sort((a, b) => a[0] - b[0]);
      let q = [[p[0] - w / 2, 0], [p[0] + w / 2, 0], [p[0] + w / 2, H], [p[0] - w / 2, H]]; const an = [];
      for (const [d2, dx, dy, j] of nb) {
        let R = 0; for (const c of q) R = Math.max(R, (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2);
        if (d2 > 4 * R || d2 < 1e-6) break;
        const l = q.length, v = halb(q, dx, dy, p[0] * dx + p[1] * dy + d2 / 2); if (v.length !== l || v.some((c, k) => c !== q[k])) an.push([j, dx]); q = v;
      }
      return {q, an, f: flaeche(q), feld: -1, dx: 0};
    });
    // Zellen zu Abrissfeldern zusammenfassen: von der Einzelzelle bis zum mehrere Meter langen, verwinkelten Feld
    const felder = [];
    for (const i of zellen.map((_, i) => [zf(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1])) {
      if (zellen[i].feld >= 0 || zellen[i].f < 1e-4) continue;
      const F = {z: [i], f: zellen[i].f, dx: {[i]: 0}}, ziel = .35 * Math.exp(Math.abs(gauss()) * 1.15); zellen[i].feld = felder.length;
      for (let k = 0; k < 40 && F.f < ziel; k++) {
        const v = F.z[zf() * F.z.length | 0], [j, dx] = zellen[v].an[zf() * zellen[v].an.length | 0] || [v, 0];
        if (zellen[j].feld < 0 && zellen[j].f > 1e-4) { zellen[j].feld = felder.length; F.z.push(j); F.f += zellen[j].f; F.dx[j] = F.dx[v] + Math.round((P[v][0] + dx - P[j][0]) / w) * w; }
      }
      felder.push(F);
    }
    // Abrisszeiten: benachbarte Felder oft kurz nacheinander, dazu Zufall; ein Teil des Reifs bleibt haften
    for (const F of felder) { const p = P[F.z[0]]; F.w = .62 * rau(p[0] / w * n(6), p[1] / 4.5, n(6), S + 50) + .5 * rnd(1) + .12 * (p[1] / H - .5); }
    const sort = [...felder].sort((a, b) => a.w - b.w), ges = w * H; let su = 0;
    for (const F of sort) { F.T = su / ges < T.los ? abriss(cl(su / ges / T.los + rnd(.03))) : 99; su += F.f; F.T = F.T > 90 ? 99 : TMIN + Math.round((F.T - TMIN) / TSPAN * 250) / 250 * TSPAN; }

    // ---- Karte für die Oberfläche: Abrisszeit, Abstand zum nächsten Riss, Dicke, Rest, der haften bleibt ----
    const X = phone ? 640 : 1024, Y = phone ? 320 : 512, d = new Uint8Array(X * Y * 4), id = new Int16Array(X * Y).fill(-1), px = w / X, py = H / Y;
    const umriss = (q, l) => { const o = []; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const a = q[j], b = q[i], k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / l)); for (let s = 0; s < k; s++) o.push(biege(a[0] + (b[0] - a[0]) * s / k, a[1] + (b[1] - a[1]) * s / k)); } return o; };
    for (const Z of zellen) if (Z.feld >= 0) {
      const q = umriss(Z.q, .10); let y0 = 1e9, y1 = -1e9; for (const p of q) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      for (let j = Math.max(0, Math.ceil(y0 / py - .5)); j <= Math.min(Y - 1, y1 / py - .5); j++) {
        const y = (j + .5) * py, xs = []; for (let i = 0, k = q.length - 1; i < q.length; k = i++) if (q[i][1] > y !== q[k][1] > y) xs.push(q[k][0] + (y - q[k][1]) / (q[i][1] - q[k][1]) * (q[i][0] - q[k][0]));
        xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i] / px - .5); x <= xs[i + 1] / px - .5; x++) id[j * X + (x % X + X) % X] = Z.feld;
      }
    }
    for (let k = 0; k < 3; k++) for (let i = 0; i < id.length; i++) if (id[i] < 0) id[i] = Math.max(id[i > 0 ? i - 1 : 1], id[i + X < id.length ? i + X : i], id[i >= X ? i - X : i]);      // Haarlücken der Rasterung füllen
    const ab = new Float32Array(X * Y).fill(9);
    for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) { const o = j * X + i; if (id[o] !== id[j * X + (i + 1) % X] || j + 1 < Y && id[o] !== id[o + X]) ab[o] = 0; }
    for (const [von, schritt] of [[0, 1], [X * Y - 1, -1]]) for (let o = von, c = 0; c < X * Y; c++, o += schritt) { const i = o % X, l = o - i + (i - schritt + X) % X, u = o - schritt * X; let m = Math.min(ab[o], ab[l] + px); if (u >= 0 && u < X * Y) m = Math.min(m, ab[u] + py); ab[o] = m; }
    // Dicke auf gröberem Gitter, dazwischen linear
    const gx = X / 4, gy = Y / 4, hg = new Float32Array(gx * (gy + 1)); for (let j = 0; j <= gy; j++) for (let i = 0; i < gx; i++) hg[j * gx + i] = dicke(i / gx * w, j / gy * H);
    const h = (u, y) => { const x = ((u / w * gx) % gx + gx) % gx, v = cl(y / H * gy, 0, gy - 1e-3), i = x | 0, j = v | 0, a = x - i, b = v - j, i1 = (i + 1) % gx; return mix(mix(hg[j * gx + i], hg[j * gx + i1], a), mix(hg[j * gx + gx + i], hg[j * gx + gx + i1], a), b); };
    for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) {
      const o = j * X + i, F = felder[Math.max(0, id[o])];
      d[4 * o] = F.T > 90 ? 255 : Math.round((F.T - TMIN) / TSPAN * 250); d[4 * o + 1] = Math.min(255, ab[o] * 600); d[4 * o + 2] = Math.min(255, h((i + .5) * px, (j + .5) * py) * 1000); d[4 * o + 3] = 40 + 200 * (hash(Math.max(0, id[o]), 5, S) * .5 + .5);
    }
    const tex = new THREE.DataTexture(d, X, Y, THREE.RGBAFormat); tex.wrapS = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
    this.krusteBauen(T, tex, phone);

    // ---- Felder, die abreißen, weiter zerbrechen ----
    const V = {T, w, H, S, h, umriss, mitte: q => mitte(umriss(q, .12)), schraeg: (u, y) => [rau(u / w * n2, y / 1.3, n2, S + 60) * 1.3 + rau(u / w * n4, y / .4, n4, S + 61) * .6, rau(u / w * n2 + 3.3, y / 1.3, n2, S + 62) * 1.3 + rau(u / w * n4, y / .4 + 5., n4, S + 63) * .6]};
    for (const F of sort) if (F.T < 90) this.feld(F, zellen, V);
  }

  // Punkt der Abwicklung (Weg am Umfang, Höhe über Tankunterkante, Abstand von der Wand) in Raketenkoordinaten
  punkt(V, u, y, d, aus) { const a = u / V.T.r, r = V.T.r + d; return aus.set(Math.cos(a) * r, V.T.z0 + y, -Math.sin(a) * r); }

  abschnitt(o) { o.nr = this.rec.length; o.hart = 0; [o.wx, o.wz] = this.wind(o.p, o.T); this.rec.push(o); return o; }

  // Stand der Rakete im Raster der Flugtabelle: Ort der Achse in der Höhe y über dem Fuß
  achse(t) {
    const f = bahn.f, A = this.ach || (this.ach = {}); if (!this.neig) { const p = new V3(), r = new THREE.Euler(); this.neig = Float64Array.from(f.h, (_, i) => { bahn.lage(bahn.T0 + i / bahn.N, p, r); return -Math.sin(r.z); }); }
    const B = A.B = Math.min(f.h.length - 1, Math.max(0, Math.round((t - bahn.T0) * bahn.N))); A.x = f.x[B]; A.y = f.h[B] - HOCH; A.z = -f.e[B]; A.n = this.neig[B]; return A;
  }
  // Der Wind strömt um die Rakete herum: Den Anteil, der ein Stück gegen die Wand drücken würde, gibt es dort nicht
  wind(p, t) {
    const A = this.achse(t), x = p.x - A.x - A.n * (p.y - A.y), z = p.z - A.z, r = Math.hypot(x, z) + 1e-6, a = Math.min(0, (WIND[0] * x + WIND[1] * z) / r);
    return [WIND[0] - a * x / r, WIND[1] - a * z / r];
  }

  // Ein Abrissfeld: Abschnitt 0 = das ganze Feld, dann Bruchstücke, dann Einzelstücke
  feld(F, zellen, V) {
    const {T} = V, {phone} = this.o, T0 = F.T, stuecke = [], gr = [];
    // Bruchbild: manche Felder zerfallen in wenige große Platten, andere sofort in Krümel
    const korn = (phone ? .165 : .088) * Math.exp(gauss() * .95);
    const spalte = (q, ziel, tiefe, wohin) => {
      const A = flaeche(q); if (A < 1e-4) return;
      if (A < ziel * Math.exp(gauss() * .8) || tiefe > 9) { wohin(q, A); return; }
      // Längste Ausdehnung: Risse laufen meist quer dazu, manchmal längs (Splitter), manchmal bricht nur eine Ecke ab
      const c = mitte(q); let L = 0, r = 0; for (const p of q) { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); if (l > L) { L = l; r = Math.atan2(p[1] - c[1], p[0] - c[0]); } }
      const x = zf(), an = x < .17 ? r + Math.PI / 2 + gauss() * .30 : x < .30 ? rnd(Math.PI) : r + gauss() * .42, v = x < .30 && x > .17 ? L * rnd(.25, .6) : L * gauss() * .20;
      const nx = Math.cos(an), ny = Math.sin(an), k = c[0] * nx + c[1] * ny + v, a = halb(q, nx, ny, k), b = halb(q, -nx, -ny, -k);
      if (a.length < 3 || b.length < 3) { wohin(q, A); return; }
      spalte(a, ziel, tiefe + 1, wohin); spalte(b, ziel, tiefe + 1, wohin);
    };
    for (const i of F.z) spalte(zellen[i].q.map(p => [p[0] + F.dx[i], p[1]]), Math.max(korn * 1.5, F.f * rnd(.12, .7)), 0, (q, A) => { const g = {q, A, teile: []}; gr.push(g); spalte(q, korn, 0, (p, B) => g.teile.push({q: p, A: B})); });
    let mx = 0, my = 0, mf = 0;
    for (const g of gr) { g.c = V.mitte(g.q); mx += g.c[0] * g.A; my += g.c[1] * g.A; mf += g.A; }
    if (!mf) return; mx /= mf; my /= mf;
    const hm = V.h(mx, my), pulver = hm < rnd(.020, .034); this.rakete(T0);      // dünner Reif zerfällt sofort zu Pulver, dickes Eis bricht in Schollen
    // Wie löst sich das Feld? Es rutscht an der Wand ab, kippt nach außen oder springt im Beben weg.
    const art = zf(), piv = this.punkt(V, mx, my, .01 + hm * .5, new V3()), a = mx / T.r, ra = new V3(Math.cos(a), 0, -Math.sin(a)).applyQuaternion(this.rq), tg = new V3(-Math.sin(a), 0, -Math.cos(a)).applyQuaternion(this.rq);
    let hoch = 0; for (const g of gr) for (const p of g.q) hoch = Math.max(hoch, Math.abs(p[1] - my));
    let raus = art < .42 ? rnd(.12, .5) : art < .75 ? rnd(.3, 1.0) : rnd(.9, 2.6), kipp = art < .42 ? rnd(.35) : art < .75 ? -rnd(.5, 2.0) : rnd(2.2), fv = bahn.bei(T0, this.bz || (this.bz = {}));
    raus = Math.max(raus, Math.abs(kipp) * hoch * .75);      // beim Kippen stützt sich die untere oder obere Kante an der Wand ab, das Feld kommt entsprechend weiter heraus
    const o0 = this.abschnitt({T: T0, p: piv.clone().applyQuaternion(this.rq).add(this.rp), v: ra.clone().multiplyScalar(raus).addScaledVector(tg, rnd(.25)).add(vc.set(fv.vx || 0, fv.v - rnd(0, .5), -(fv.ve || 0))),
      k: this.reibung(hm, Math.sqrt(F.f)), q: this.rq.clone(), w1: tg.clone().multiplyScalar(kipp).addScaledVector(ra, rnd(.5)).add(vc.set(0, rnd(.3), 0)), w2: new V3(rnd(.3), rnd(.3), rnd(.3)), b: rnd(1.5, 5), fa: 0, piv, gr: Math.sqrt(F.f)});
    const anstoss = this.stoss(o0, T0 + 4, this.fuehler(V, gr.map(g => g.c), piv));
    // Staub und Krümel beim Abreißen
    const um = Math.sqrt(F.f), kz = Math.min(phone ? 26 : 60, 3 + F.f * (phone ? 5 : 12) * (pulver ? 2 : 1));
    for (let i = 0; i < kz; i++) { const p = gr[zf() * gr.length | 0].q, e = p[zf() * p.length | 0]; this.krume(this.punkt(V, e[0] + rnd(.08), e[1] + rnd(.08), rnd(.02, .1), va).applyQuaternion(this.rq).add(this.rp), vb.copy(o0.v).addScaledVector(ra, rnd(-.1, 1.4)).add(vc.set(rnd(.5), rnd(-1.4, .3), rnd(.5))), T0 + rnd(0, .22) * zf(), .010 + .055 * zf() ** 2.6); }
    if (F.f > .5) this.wolke(o0.p, vb.copy(o0.v).add(vc.set(0, -1.2, 0)), T0 + .05, um * .28, um * rnd(.8, 1.3), rnd(.9, 1.9), .16 * cl(F.f / 3, .35, 1));
    if (!pulver) for (const g of gr) {
      const spaet = zf() < .08 ? 9 : rnd(.03, .30) + zf() ** 2 * .95, T1 = Math.min(T0 + spaet, anstoss.t), hg = V.h(g.c[0], g.c[1]);
      const o1 = this.kind(o0, T1, this.punkt(V, g.c[0], g.c[1], .01 + hg * .5, new V3()), Math.sqrt(g.A), hg, anstoss.t <= T0 + spaet && anstoss.wo !== 'aus' ? anstoss : null); for (const s of g.teile) s.c = V.mitte(s.q);
      const st1 = this.stoss(o1, T1 + 25, this.fuehler(V, g.teile.map(s => s.c), o1.piv));
      if (g.A > .18 && zf() < .6) this.wolke(o1.p, o1.v, T1, .16, rnd(.5, 1.2), rnd(.5, 1.2), .09);
      const einzeln = g.teile.length < 2;
      for (const s of g.teile) {
        const c = s.c, hs = V.h(c[0], c[1]);
        s.V = V; s.h = hs; s.o0 = o0; s.o1 = o1; s.T1 = T1; if (hs < .006 || s.A < (phone ? .006 : .004)) continue;
        // Nicht jedes Bruchstück zerfällt noch in der Luft
        const T2 = Math.min(einzeln ? 98 : T1 + (zf() < .16 ? 9 : rnd(.05, .5) + zf() ** 2 * 1.5), st1.t);
        const letzt = st1.t <= T2 ? st1 : null;
        s.T2 = T2; const o2 = s.o2 = this.kind(o1, T2, this.punkt(V, c[0], c[1], .01 + hs * .5, new V3()), Math.sqrt(s.A), hs, letzt && letzt.wo !== 'aus' ? letzt : null);
        const st2 = letzt && letzt.wo === 'aus' ? {t: st1.t, wo: 'aus'} : this.stoss(o2, T2 + 25); s.T3 = st2.t; s.Te = st2.t; s.o3 = o2; s.wo = st2.wo;
        const gross = Math.sqrt(s.A);
        // Spur aus Krümeln hinter dem fallenden Stück
        if (zf() < (phone ? .35 : .75)) { const te = T2 + zf() * Math.min(1.6, Math.max(0, st2.t - T2)); this.krume(ort(o2, te, va).add(vc.set(rnd(.1), rnd(.1), rnd(.1))), vb.copy(this.tempo(o2, te, vb)).multiplyScalar(rnd(.6, 1)).add(vc.set(rnd(.6), rnd(.4), rnd(.6))), te, .008 + gross * .16 * zf()); }
        if (st2.wo === 'rakete' || st2.wo === 'wand' || st2.wo === 'deck' && gross < .24) {
          // Abpraller: an der Rakete oder, bei kleinen Stücken, auf dem Deck. Beim nächsten Aufschlag zerspringt das Stück.
          const o3 = s.o3 = this.kind(o2, st2.t, o2.piv, gross, hs, st2), e = this.stoss(o3, st2.t + 25); s.Te = e.t; s.wo = e.wo;
          if (e.wo !== 'aus') { o3.hart = 1; this.splittern(o3, e, gross); }
        } else if (st2.wo === 'deck') { o2.hart = 1; this.splittern(o2, st2, gross); }
        stuecke.push(s);
      }
    }
    // Umrisse und Dicken der Einzelstücke
    for (const s of stuecke) this.stueck.push(s);
  }

  reibung(h, gross) { const v = Math.sqrt(2 * 620 * Math.max(.006, h) * G / (1.2 * mix(1.25, .8, cl(h / Math.max(.03, gross))))); return G / cl(v, 5, 46); }
  tempo(o, t, aus) { ort(o, t + .004, aus); return aus.sub(ort(o, t - .004 < o.T ? o.T : t - .004, vc)).divideScalar(t - .004 < o.T ? .004 + t - o.T : .008); }

  // Neuer Flugabschnitt für ein Teilstück: Ort, Geschwindigkeit und Lage kommen vom größeren Stück, dazu der Stoß des Bruchs
  kind(o, t, piv, gross, h, st) {
    const q = lage(o, t, new THREE.Quaternion()), p = ort(o, t, new V3()), arm = va.copy(piv).sub(o.piv).applyQuaternion(q).clone(), w = o.w1.clone().multiplyScalar(o.b > 0 ? 1 - Math.exp(-o.b * (t - o.T)) : 1);
    const v = this.tempo(o, t, new V3()).add(vb.copy(w).cross(arm)), l = arm.length(); p.add(arm);
    const wild = 1 / (.25 + gross), el = cl(1 - h / (gross + .01));
    if (l > .02) v.addScaledVector(arm, rnd(.1, .9) / l);
    v.x += rnd(.35); v.y += rnd(.3); v.z += rnd(.35);
    if (st && st.wo === 'deck' && p.y > .22) st = null;      // liegt noch höher: fällt weiter und schlägt selbst auf
    if (st && st.wo === 'deck') { const r = Math.hypot(p.x, p.z) + .01, s = rnd(.6, 4.5); v.set(v.x * .5 + p.x / r * s + rnd(1.6), Math.abs(v.y) * rnd(.04, .20), v.z * .5 + p.z / r * s + rnd(1.6)); p.y = Math.max(p.y, .06); }
    else if (st) {      // Stoß an der Rakete: der Anteil gegen die Wand kehrt sich gedämpft um
      const A = this.achse(t), B = A.B, f = bahn.f, n = this.raus(p, t) || (st.rand ? null : st.n); if (n) { const vn = (v.x - f.vx[B]) * n.x + (v.y - f.v[B]) * n.y + (v.z + f.ve[B]) * n.z; v.addScaledVector(n, Math.max(0, -vn) * rnd(1.1, 1.5) + rnd(.5, 1.8)); }
    }
    const zorn = (st ? 1.6 : 1) * wild;
    return this.abschnitt({T: t, p, v, k: this.reibung(h, gross), q, w1: w.multiplyScalar(rnd(.4, 1)).add(vc.set(gauss(), gauss() * .7, gauss()).multiplyScalar(zorn * rnd(.5, 1.9))), w2: new V3(gauss(), gauss(), gauss()).multiplyScalar(zorn * rnd(.1, .9)), b: 0, fa: rnd(.02, .22) * el * cl(gross / .3), piv: piv.clone(), gr: gross});
  }

  // Steckt der Punkt in der Rakete? Rumpf mit Übergangskegel zur dritten Stufe und die vier Verkleidungen der äußeren Triebwerke.
  // Liefert die Richtung der Oberfläche nach außen; this.tiefe = wie weit der Punkt darin steckt
  drin(p, t) {
    const A = this.achse(t), y = p.y - A.y; if (y > 84 || y < 4.2) return null;
    const x = p.x - A.x - A.n * y, z = p.z - A.z, r = Math.hypot(x, z); if (r > 7.4) return null;
    const R = y < 66.9 ? 5.03 : y < 72.7 ? mix(5.03, 3.32, (y - 66.9) / 5.8) : 3.32, k = y > 66.9 && y < 72.7 ? .295 : 0;
    if (r < R) { this.wo = 'wand'; this.tiefe = R - r; return new V3(x / r, k, z / r).normalize(); }
    if (y > 12.9) return null;
    const cx = Math.sign(x) * 3.267, cz = Math.sign(z) * 3.267, d = Math.hypot(x - cx, z - cz) + 1e-6, e = 1 - (y - 4.2) / 8.7, Q = 2.5 * e ** .8 + .04; if (d >= Q) return null;
    this.wo = 'rakete'; this.tiefe = Q - d; return new V3((x - cx) / d, .23 * Math.max(.15, e) ** -.2, (z - cz) / d).normalize();
  }
  // Einen Punkt, der in der Rakete steckt, vor ihre Oberfläche setzen
  raus(p, t) { let n = null; for (let i = 0; i < 4; i++) { const m = this.drin(p, t); if (!m) break; n = m; const l = Math.hypot(m.x, m.z); p.x += m.x / l * (this.tiefe + .04); p.z += m.z / l * (this.tiefe + .04); } return n; }

  // Äußerste Punkte einer Gruppe (Punkte der Abwicklung), damit sie mit dem Rand anstößt und nicht erst mit der Mitte
  fuehler(V, punkte, piv) {
    const w = new Set(); if (punkte.length > 1) for (let i = 0; i < 6; i++) { const x = Math.cos(i * TAU / 6), y = Math.sin(i * TAU / 6); let b = 0, m = -1e9; punkte.forEach((p, k) => { const d = p[0] * x + p[1] * y; if (d > m) { m = d; b = k; } }); w.add(b); }
    return [...w].map(k => this.punkt(V, punkte[k][0], punkte[k][1], .01 + V.h(...punkte[k]) * .5, new V3()).sub(piv));
  }

  // Wohin fällt das Stück? Liefert Zeit und Ort des ersten Anstoßes: Rumpf ('wand'), Verkleidungen der Triebwerke ('rakete'), 'deck';
  // 'aus' = verdampft im Abgasstrahl oder verschwindet im Schacht und am Boden
  stoss(o, bis, rand = []) {
    const {DECK} = this.o, aufDeck = p => p.x > DECK.x0 && p.x < DECK.x1 && Math.abs(p.z) < DECK.z && Math.max(Math.abs(p.x), Math.abs(p.z)) > DECK.loch, p = vb, dt = 1 / 30, {throttle} = bahn.f; let vor = o.p.y, n = null, amRand = false;
    const was = t => {
      ort(o, t, p); amRand = false; if (n = this.drin(p, t)) return this.wo;
      const A = this.achse(t); if (p.y < A.y + 1.2 && throttle[A.B] > .25 && Math.hypot(p.x - A.x, p.z - A.z) < 7.6) return 'aus';
      if (p.y < .05 && p.y > -3 && aufDeck(p)) return vor < .05 ? 'aus' : 'deck';      // von unten: Schachtwand
      if (rand.length && (Math.hypot(p.x - A.x, p.z - A.z) < 9 || p.y < 3)) {
        lage(o, t, qc); amRand = true;
        for (const f of rand) { vd.copy(f).applyQuaternion(qc).add(p); if ((n = this.drin(vd, t)) && this.tiefe > .08) return this.wo; if (vd.y < .02 && vd.y > -3 && vor > 0 && aufDeck(vd)) return 'deck'; }
      }
      return p.y < -26 ? 'aus' : '';
    };
    for (let t = o.T + dt; t < bis; t += dt) {
      let wo = was(t); if (!wo) { vor = p.y; continue; }
      if (wo === 'aus') return {t, wo};
      let a = t - dt, b = t, N = n, R = amRand; for (let i = 0; i < 9; i++) { const m = (a + b) / 2, w = was(m); if (w && w !== 'aus') { b = m; wo = w; N = n; R = amRand; } else a = m; }      // Augenblick des Aufschlags eingrenzen
      return {t: b, wo, n: N, rand: R};
    }
    return {t: bis, wo: 'aus', lang: 1};
  }

  krume(p, v, T, s) { this.krumen.push([p.x, p.y, p.z, T, v.x, v.y, v.z, s, ...this.wind(p, T)]); }
  wolke(p, v, T, s0, s1, L, op) { const [x, z] = this.wind(p, T); this.staub.push([p.x, p.y, p.z, T, v.x, v.y, v.z, op, s0, s1, L, zf() * 60, x * 1.5, z * 1.5, 0, 0]); }
  // Aufschlag auf dem Deck oder an der Rakete: das Stück zerspringt
  splittern(o, st, gross) {
    const {t} = st, deck = st.wo === 'deck', p = ort(o, t, new V3()), A = this.achse(t), n = gross < .24 ? 1 + gross * (this.o.phone ? 7 : 16) : Math.min(this.o.phone ? 10 : 20, 3 + gross * (this.o.phone ? 12 : 26)), v = this.tempo(o, t, new V3());
    const r = Math.hypot(p.x, p.z) + .01, aus = deck ? new V3(p.x / r, 0, p.z / r) : st.n; if (deck) p.y = .09; else p.addScaledVector(aus, .06);
    for (let i = 0; i < n; i++) {
      const a = rnd(Math.PI), s = rnd(.5, 6) * zf(), c = va.set(Math.cos(a), 0, Math.sin(a)), g = .010 + Math.min(.13, gross * .26) * zf() ** 1.7;
      if (deck) vb.set(c.x * s + aus.x * 1.8, rnd(.6, 4.4) * zf() + .5, c.z * s + aus.z * 1.8); else vb.copy(v).multiplyScalar(rnd(.35, .85)).addScaledVector(c, s * .35).addScaledVector(aus, rnd(.6, 3.2));
      vc.copy(c).multiplyScalar(gross * .4 * zf()).add(p); if (!deck) this.raus(vc, t); this.krume(vc, vb, t + zf() * .02, g);
    }
    if (gross > .3) this.wolke(p, vb.set(aus.x * 1.5, deck ? .8 : v.y * .5, aus.z * 1.5), t, .15, rnd(.6, 1.3), rnd(.5, 1.1), .12);
  }

  // Spitze Ecken brechen ab, Kanten bröckeln, manchmal fehlen ganze Ecken: je Stück verschieden, vom glatten Bruch bis zum zerfressenen Rand
  broeckeln(u, s, wild) {
    const g = Math.sqrt(s.A), weich = rnd(.15, .9), n = u.length, w = rnd(50), [a1, a2, a3] = [rnd(0, .20), rnd(0, .13), rnd(.01, .055)].map(a => a * g * wild);
    for (let k = 0; k < 3; k++) u = u.map((p, i) => { const a = u[(i + n - 1) % n], b = u[(i + 1) % n], x = a[0] - p[0], y = a[1] - p[1], X = b[0] - p[0], Y = b[1] - p[1], c = (x * X + y * Y) / (Math.hypot(x, y) * Math.hypot(X, Y) + 1e-9), f = .6 * weich * ss(-.8, .4, c); return [p[0] + (x + X) * .5 * f, p[1] + (y + Y) * .5 * f]; });
    const c = mitte(u), L = 1 << 20, kerben = Array.from({length: zf() * 2.7 * wild | 0}, () => [rnd(Math.PI), rnd(.35, 1.0), rnd(.08, .30), rnd(-.8, .8)]);
    return u.map(p => {
      const x = p[0] - c[0], y = p[1] - c[1], l = Math.hypot(x, y) + 1e-6, X = p[0] / g, Y = p[1] / g, an = Math.atan2(y, x);
      let d = (a1 * (rau(X * 1.7 + w, Y * 1.7, L, 75) - .5) + a2 * (rau(X * 4.1 + w, Y * 4.1, L, 76) - .3) + a3 * rau(X * 11 + w, Y * 11, L, 77)) * Math.min(1, l / g * 2);
      for (const [a, b, t, q] of kerben) { let e = an - a; e -= Math.round(e / TAU) * TAU; e /= b; if (Math.abs(e) < 1) d -= t * l * Math.min(1, (e < q * .5 ? (e + 1) / (1 + q * .5) : (1 - e) / (1 - q * .5)) * 1.5); }
      d = Math.max(-.62 * l, d); return [p[0] + x / l * d, p[1] + y / l * d];
    });
  }

  // Merkmale eines Umrisses, unabhängig von Größe, Drehung und Spiegelung: Beträge der ersten neun Schwingungen des Randabstands
  merkmale(u) {
    const M = 48, c = mitte(u), n = u.length, r = new Float64Array(M).fill(1e-3), F = this.wellen || (this.wellen = Array.from({length: 9}, (_, h) => [Float64Array.from({length: M}, (_, k) => Math.cos(TAU * (h + 1) * k / M)), Float64Array.from({length: M}, (_, k) => Math.sin(TAU * (h + 1) * k / M))]));
    for (let i = 0; i < n; i++) {
      const a = u[i], b = u[(i + 1) % n], ax = a[0] - c[0], ay = a[1] - c[1], bx = b[0] - c[0], by = b[1] - c[1], wa = Math.atan2(ay, ax) / TAU * M; let dw = Math.atan2(by, bx) / TAU * M - wa; dw -= Math.round(dw / M) * M;
      const k0 = Math.ceil(Math.min(wa, wa + dw)), k1 = Math.max(wa, wa + dw);
      for (let k = k0; k <= k1; k++) { const m = (k % M + M) % M, x = F[0][0][m], y = F[0][1][m], d = x * (by - ay) - y * (bx - ax); if (Math.abs(d) > 1e-12) r[m] = Math.max(r[m], (ax * (by - ay) - ay * (bx - ax)) / d); }
    }
    let q = 0; for (const x of r) q += x * x; q = Math.sqrt(q / M);
    return F.map(([C, S]) => { let x = 0, y = 0; for (let k = 0; k < M; k++) { x += r[k] * C[k]; y += r[k] * S[k]; } return Math.hypot(x, y) / q / M * Math.SQRT2; });
  }
  // Nicht zwei Schollen dürfen sich ähneln: Jeder neue Umriss wird mit allen bisherigen verglichen. Liegt er zu nah an einem, bricht das Stück anders.
  // Der Abstand der Merkmale ist höchstens so groß wie die mittlere Abweichung der Ränder bei bester Deckung, er unterschätzt den Unterschied also nur.
  eigen(roh, s) {
    const alle = this.alle || (this.alle = []); let best = null, bd = -1;      // nach dem zweiten Merkmal in Fächer der Breite ABSTAND sortiert: Näheres als ABSTAND liegt immer im selben oder im Nachbarfach
    for (let k = 0; k < 8; k++) {
      const u = this.broeckeln(roh, s, 1 + k * .12), m = this.merkmale(u), fach = m[1] / ABSTAND | 0; let d = ABSTAND * ABSTAND * 1.0001;
      for (let f = Math.max(0, fach - 1); f <= fach + 1; f++) { const A = alle[f] || []; for (let i = 0; i < A.length; i += 9) { let q = 0; for (let j = 0; j < 9 && q < d; j++) { const e = m[j] - A[i + j]; q += e * e; } if (q < d) d = q; } }
      if (d > bd) { bd = d; best = [u, m, fach]; }
      if (bd > ABSTAND * ABSTAND) break;
      this.neu = (this.neu || 0) + 1;
    }
    (alle[best[2]] || (alle[best[2]] = [])).push(...best[1]); this.enge = Math.min(this.enge ?? 9, Math.sqrt(bd)); return best[0];
  }

  // Nach Lebensdauer in vier Fächer sortieren (grenzen in Sekunden), darin nach Beginn. So fasst die Grafikkarte zu jeder Zeit nur wenige Stücke an, die nicht mehr da sind.
  faecher(liste, von, bis, grenzen) {
    const art = x => { const d = bis(x) - von(x), k = grenzen.findIndex(g => d < g); return k < 0 ? 3 : k; }, L = liste.map(x => [art(x), von(x), x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = L.length;
    const F = {L: L.map(x => x[2]), von: new Float64Array(n), bis: new Float64Array(n), g: [0, 0, 0, 0, n]};
    L.forEach(([a, v, x], i) => { F.von[i] = v; F.bis[i] = Math.max(bis(x), i && L[i - 1][0] === a ? F.bis[i - 1] : -99); for (let k = a + 1; k < 4; k++) F.g[k] = i + 1; });
    return F;
  }

  datenTextur(a) { const n = Math.ceil(a.length / 4 / 512) || 1, f = new Float32Array(512 * n * 4); f.set(a); const t = new THREE.DataTexture(f, 512, n, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; }

  // ---- Schollen: jedes Einzelstück mit eigenem Netz aus Außenseite, Innenseite und schräger Bruchfläche ----
  schollenBauen() {
    const F = this.fS = this.faecher(this.stueck, s => s.o0.T, s => s.Te, [3, 4, 5.4]), S = this.stueck = F.L, pos = [], dl = [], st = [], idx = [], daten = [], R = [];
    const iS = new Uint32Array(S.length + 1); F.i = i => iS[i];
    S.forEach((s, nr) => {
      const {V, c} = s, per = s.q.reduce((a, p, i) => a + Math.hypot(p[0] - s.q[(i + 1) % s.q.length][0], p[1] - s.q[(i + 1) % s.q.length][1]), 0), l = Math.max(this.o.phone ? .055 : .035, per / (this.o.phone ? 14 : 22));
      const roh = V.umriss(s.q, l), u = this.eigen(roh, s), n = u.length, m = mitte(u), b0 = pos.length / 3;
      // Nicht jedes Stück behält die volle Dicke: manche spalten sich keilförmig auf oder platzen innen ab
      const kw = rnd(Math.PI), ks = rnd(.0, .75) / Math.sqrt(s.A), innen = zf() < .25 ? rnd(.1, .55) : 0;
      // Jeder Eckpunkt trägt zwei Orte: am Riss, wo das Stück lückenlos in der Reifschicht sitzt, und am abgebröckelten Rand. Nach dem Abriss geht er vom einen zum anderen über.
      const vv = ([x, y, d], [X, Y, D]) => { pos.push(x / V.T.r, V.T.z0 + y, V.T.r + d); st.push(nr); for (const q of [(X - x) / V.T.r, Y - y, D - d]) dl.push(Math.round(cl(q, -1, 1) * 32767)); dl.push(0); };
      const wb = rnd(1.5, 6) / Math.sqrt(s.A), wo = rnd(40), wa = rnd(.05, .42);      // eigene Buckel jedes Stücks
      const voll = (x, y) => .006 + Math.min(.25, V.h(x, y)) * .97, aus = (x, y) => .006 + Math.min(.25, V.h(x, y) * cl(1 + ks * ((x - m[0]) * Math.cos(kw) + (y - m[1]) * Math.sin(kw)) + wa * rau(x * wb + wo, y * wb, 1 << 20, 78), .35, 1.12)) * .97, tief = s.h * innen;
      const ring = s.A > .09, mitt = s.h > .045 || s.A > .12;
      const halbe = (x, y, i) => { const [a, b] = V.schraeg(x, y), h = V.h(x, y); return [x + a * h * .5 + rau(x * 9, y * 9, 1 << 20, 71) * h * .5, y + b * h * .5 + rau(x * 9, y * 9, 1 << 20, 72) * h * .5, .004 + i + (h - i) * (.5 + .2 * rau(x * 7, y * 7, 1 << 20, 73))]; };
      const unten = (x, y, i) => { const [a, b] = V.schraeg(x, y), h = V.h(x, y); return [x + a * h, y + b * h, .003 + i]; };
      const zwi = ([x, y], f, F) => { const X = m[0] + (x - m[0]) * f, Y = m[1] + (y - m[1]) * f; return [X, Y, F(X, Y)]; };
      for (let i = 0; i < n; i++) vv([...u[i], aus(...u[i])], [...roh[i], voll(...roh[i])]);                                              // Außenkante
      if (mitt) for (let i = 0; i < n; i++) vv(halbe(...u[i], tief), halbe(...roh[i], 0));
      for (let i = 0; i < n; i++) vv(unten(...u[i], tief), unten(...roh[i], 0));      // Innenkante
      if (ring) for (let i = 0; i < n; i++) { const [x, y] = u[i], f = .52 + .16 * rau(x * 5, y * 5, 1 << 20, 74); vv(zwi(u[i], f, aus), zwi(roh[i], f, voll)); }
      vv([...m, aus(...m)], [...m, voll(...m)]); vv([...m, .003 + tief * rnd(.7, 1.3)], [...m, .003]);
      const A = b0, M = b0 + n, I = b0 + (mitt ? 2 * n : n), K = I + n, za = b0 + pos.length / 3 - b0 - 2, zi = za + 1;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (ring) idx.push(A + i, A + j, K + j, A + i, K + j, K + i, K + i, K + j, za); else idx.push(A + i, A + j, za);
        idx.push(I + j, I + i, zi);
        if (mitt) idx.push(A + j, A + i, M + i, A + j, M + i, M + j, M + j, M + i, I + i, M + j, I + i, I + j); else idx.push(A + j, A + i, I + i, A + j, I + i, I + j);
      }
      s.u = u; s.nr = nr;
      daten.push(s.o0.nr, s.o1.nr, s.o2.nr, s.o3.nr, s.T1, s.T2, s.T3, s.Te);
      iS[nr + 1] = idx.length;
    });
    for (const o of this.rec) R.push(o.p.x, o.p.y, o.p.z, o.T, o.v.x, o.v.y, o.v.z, o.k, o.q.x, o.q.y, o.q.z, o.q.w, o.w1.x, o.w1.y, o.w1.z, o.b, o.w2.x, o.w2.y, o.w2.z, o.fa, o.piv.x, o.piv.y, o.piv.z, 0, o.wx, o.wz, o.hart, 0);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('st', new THREE.BufferAttribute(new Float32Array(st), 1)); g.setAttribute('dl', new THREE.BufferAttribute(new Int16Array(dl), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1)); g.boundingSphere = new THREE.Sphere(new V3(), 1e5);
    const uni = {sT: {value: this.datenTextur(daten)}, bT: {value: this.datenTextur(R)}, et: this.et, rp: this.rpU};
    const kopf = `attribute float st;attribute vec4 dl;uniform highp sampler2D sT,bT;uniform float et;${BEWEGUNG}
 vec3 kern(float g){vec3 p=position+dl.xyz*g;return vec3(cos(p.x)*p.z,p.y,-sin(p.x)*p.z);}
 float alter;int rN=0;
 vec3 stelle(out vec3 P){alter=1.;int i=int(st+.5)*2;vec4 a=hol(sT,i),b=hol(sT,i+1);P=kern(0.);if(et>=b.w)return vec3(0.,-999.,0.);int r=int((et<b.x?a.x:et<b.y?a.y:et<b.z?a.z:a.w)+.5);rN=r;float T=hol(bT,int(a.x+.5)*7).w;if(et<T)return vec3(0.,-999.,0.);
  alter=smoothstep(T,T+.35,et);P=kern(1.-smoothstep(T,max(b.x,T+.25),et));vec3 w=bewegt(r,P,et);
  // Im Abgasstrahl verdampft das Stück; beim Aufschlag dagegen zerspringt es im Augenblick, dort übernehmen die Splitter
  float k=1.-smoothstep(b.w-.12,b.w,et);if(k<1.&&hol(bT,int(a.w+.5)*7+6).z<.5){vec4 e=hol(bT,r*7+5);w=mix(bewegt(r,e.xyz,et),w,k);}return w;}`;
    // Dicht vor der Linse (Kamera am Triebwerk) wären die Stücke bildfüllende Splitter: Auf den letzten Metern schrumpfen sie weg
    const ortP = 'vec3 tP;transformed=stelle(tP);';
    // Außen körniger Reif, innen glattes, klares Eis mit dem Abdruck der Wand, an den Bruchflächen bläulich und rau. Die Richtung der Fläche
    // im Eis selbst (nicht im Raum) entscheidet, welche Seite man sieht.
    const mat = einbau(new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .6, envMapIntensity: .8, flatShading: true}), {eis: 1, uni, buckel: '1.', vdecl: 'varying float rS,vA;uniform vec3 rp;' + kopf + RAKS, decl: 'varying float rS,vA;vec3 nR=vec3(0.);float nW=0.;' + KORN(this.o.phone), vert: ortP + `{vec3 m_=bewegt(rN,hol(bT,rN*7+5).xyz,et);transformed=mix(m_,transformed,smoothstep(3.5,6.,distance(m_,cameraPosition)));}lP=tP;vA=alter;rS=rakS(transformed,rp);transformedNormal=(viewMatrix*vec4(${glv(SUN)},0.)).xyz;`,      // Richtung, in der three den Ort für die Schattenabfrage versetzt
     
      farbe: `{vec3 q=lP,l1=dFdx(lP),l2=dFdy(lP),l3=cross(l1,l2),w1=dFdx(wP),w2=dFdy(wP),rd=vec3(normalize(lP.xz),0.).xzy;float nr=dot(normalize(l3),rd);
     // Außen- und Innenseite sind sanft gewölbt wie der Tank, nicht geknittert wie Folie: Wölbungsrichtung aus dem Stück in die Welt gedreht
     nR=(w1*dot(rd,cross(l2,l3))+w2*dot(rd,cross(l3,l1))+cross(w1,w2)*dot(rd,l3))*sign(nr);nW=mix(1.,.72,vA)*smoothstep(.45,.85,abs(nr));
     float m=texture(noi,q*5.3+.4).g,n=texture(noi,q*.8).r,k=texture(noi,q*2.7).g,f=texture(noi,q*8.).r,aussen=smoothstep(.35,.75,nr),innen=smoothstep(.45,.85,-nr),bruch=1.-max(aussen,innen);
     const float E=.012;vec3 z=q*5.3+.4;uG=(vec3(texture(noi,z+vec3(E*5.,0.,0.)).g,texture(noi,z+vec3(0.,E*5.,0.)).g,texture(noi,z+vec3(0.,0.,E*5.)).g)-m)*(aussen*.45*vA+bruch*1.8+innen*.12);
     // Außenseite: Farbe und Relief genau wie die Reifschicht, aus der das Stück stammt
     float h=length(q.xz)-(q.y>70.?3.317:5.045)-.006;vec3 reif=mix(vec3(.60,.675,.73),vec3(.83,.86,.875),smoothstep(.012,.055,h+(k-.5)*.02));reif*=.84+.20*n+.08*f;uG+=korngefaelle(q,k,f)*aussen;
     vec3 glatt=mix(vec3(.42,.51,.57),vec3(.64,.70,.73),smoothstep(.35,.75,n*.6+m*.4)),br=mix(vec3(.42,.55,.63),vec3(.72,.78,.81),smoothstep(.25,.7,m*.6+f*.5));
     diffuseColor.rgb=reif*aussen+glatt*innen+br*bruch;uR=aussen*(.1+.12*(k-.5))-innen*.32-bruch*.12+.16*(m-.5)*(1.-aussen);}`,
      // Gegen die Sonne leuchtet dünnes Eis durch
      nach: `{float ge=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.70,.86,1.)*directionalLights[0].color*(.055+.075*ge)*vS.b*mix(.36,1.,rS)*vA;
       float gelb=max(0.,reflectedLight.directDiffuse.r-reflectedLight.directDiffuse.b*1.7);reflectedLight.directDiffuse-=vec3(.50,.24,0.)*gelb*mix(.35,1.,rS)*vA;}`});
    const einbauen = mat.onBeforeCompile; mat.onBeforeCompile = s => { einbauen(s); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(dot(nR,nR)>0.)normal=normalize(mix(normal,normalize((viewMatrix*vec4(nR,0.)).xyz),nW));'); };
    this.schollen = new THREE.Mesh(g, [mat]); this.schollen.frustumCulled = false; this.schollen.castShadow = true; this.schollen.receiveShadow = true;
    const tief = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide});
    tief.onBeforeCompile = s => { Object.assign(s.uniforms, uni); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + kopf).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + ortP); };
    this.schollen.customDepthMaterial = tief;
    this.tex = [uni.sT.value, uni.bT.value]; mat.userData = {sT: uni.sT.value.image.data, bT: uni.bT.value.image.data};
    this.zahl = {stuecke: S.length, abschnitte: this.rec.length, dreiecke: idx.length / 3, punkte: pos.length / 3};
  }

  // ---- Reif auf den Tanks ----
  krusteBauen(T, tex, phone) {
    const H = T.z1 - T.z0, g = new THREE.CylinderGeometry(T.r, T.r, H, phone ? 144 : 240, phone ? 64 : 110, true).translate(0, (T.z0 + T.z1) / 2, 0), p = g.attributes.position, uv = g.attributes.uv, nm = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { const an = uv.getX(i) * TAU; p.setX(i, Math.cos(an) * T.r); p.setZ(i, -Math.sin(an) * T.r); nm.setXYZ(i, Math.cos(an), 0, -Math.sin(an)); }
    const uni = 'uniform sampler2D ct;uniform float et,cr;uniform vec2 zr;';
    const m = einbau(new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .7, transparent: true, envMapIntensity: .8, side: THREE.DoubleSide}), {
      reif: 1, uni: {zr: {value: new THREE.Vector2(T.z0, T.z1)}, et: this.et, cr: this.cr, ct: {value: tex}}, vdecl: 'varying vec2 cU;' + uni, decl: 'varying vec2 cU;' + uni + KORN(phone), buckel: '1.',
      vert: `cU=uv;transformed+=normal*(.006+texture2D(ct,uv).b*.255);`,
      farbe: `{vec3 p=lP;float n=texture(noi,p*.8).r,k=texture(noi,p*2.7).g,f=texture(noi,p*8.).r;vec4 c=texture2D(ct,cU+(texture(noi,p*1.7+.3).rg-.5)*vec2(.0052,.0118));float h=c.b*.255;      // Ränder leicht ausgefranst, sonst sähe man das Raster der Karte
     bool weg=c.r<.99&&et>c.r*${(255 / 250 * TSPAN).toFixed(4)}+(${TMIN.toFixed(2)});
     // Wo eine Scholle abgerissen ist, bleibt ein dünner, fleckiger Film stehen
     float rest=c.a*smoothstep(.40,.80,k*.55+n*.45+(c.a-.5)*.5);if(weg)h=.010*rest+.050*exp(-(p.y-zr.x)/1.2)*(.6+.4*n);
     float a=smoothstep(.001,weg?.034:.024,h+((k-.5)*.010+(f-.5)*.007)*(weg?.45:1.));if(a<.02)discard;
     uG=korngefaelle(p,k,f)*(weg?.35:1.);
     vec3 col=mix(vec3(.60,.675,.73),vec3(.83,.86,.875),smoothstep(.012,.055,h+(k-.5)*.02));col*=.84+.20*n+.08*f;
     // feine Risse öffnen sich im Beben, bevor das Feld abreißt
     float T=c.r*${(255 / 250 * TSPAN).toFixed(4)}+(${TMIN.toFixed(2)}),ri=weg||c.r>.99?0.:cr*(1.-smoothstep(.004,.030,c.g*.425+(k-.5)*.012))*smoothstep(T-2.6,T,et);col=mix(col,vec3(.30,.37,.42),ri*.75);
     diffuseColor=vec4(col,clamp(a*(weg?.55:mix(.62,.97,smoothstep(.006,.04,h))),0.,.97));uR=.12*(k-.5)-(weg?.2:0.);}`});
    Object.assign(m, {blending: THREE.CustomBlending, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor});      // Farbe wie üblich gemischt, die Entfernung im Alphakanal (mOut in app.js) bleibt
    const o = new THREE.Mesh(g, m); o.receiveShadow = true; this.krusten.add(o);
  }

  // ---- Krümel: kleine, kantige Splitter, jeder aus sechs eigenen Eckpunkten; dazu das Rieseln, solange die Rakete bebt ----
  // Wie lange lebt ein Krümel? Bis er auf dem Deck aufschlägt oder den Boden erreicht (dieselbe Bahn wie im Shader)
  krumenEnde(k) {
    const {DECK: D} = this.o, r = mix(1.05, .42, cl(k[7] * 11)), y0 = k[1], vy = k[5], wy = -G / r, y = s => y0 + wy * s + (vy - wy) * (1 - Math.exp(-r * s)) / r, wann = ziel => { let a = Math.max(0, Math.log(1 - vy / wy) / r || 0), b = 7; if (y(b) > ziel) return 7; if (y(a) <= ziel) return a; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (y(m) > ziel) a = m; else b = m; } return b; };
    if (y0 > .04) { const s = wann(.04), e = (1 - Math.exp(-r * s)) / r, x = k[0] + k[8] * s + (k[4] - k[8]) * e, z = k[2] + k[9] * s + (k[6] - k[9]) * e; if (s < 7 && x > D.x0 && x < D.x1 && Math.abs(z) < D.z && Math.max(Math.abs(x), Math.abs(z)) > D.loch) return s; }
    return wann(-26);
  }

  krumenBauen() {
    const {phone, fq, fp, fi} = this.o, zone = () => { const q = zf(); return q < .66 ? [rnd(25.1, 38.6), 5.12] : q < .93 ? [rnd(48, 63.2), 5.12] : [rnd(75.1, 82.6), 3.4]; }, R = phone ? 150 : 330;
    for (let t = -20; t < 13;) {
      const B = bahn.bei(t, this.bz), rate = t < -6.3 ? 4 : R * (.10 + .9 * (B.throttle || 0)) * (1 - .8 * ss(1, 9, t)); t += -Math.log(1 - zf()) / rate;
      const [z, r] = zone(), a = rnd(Math.PI), s = z > 73 ? rnd(1.2, 3.2) : rnd(.1, 1.7) * zf(); this.rakete(t); bahn.bei(t, B);      // von der schmalen dritten Stufe müssen sie weiter weg, darunter wird der Rumpf breiter
      this.krume(va.set(Math.cos(a) * r, z, Math.sin(a) * r).applyQuaternion(this.rq).add(this.rp), vb.set(Math.cos(a) * s + rnd(.35) + (B.vx || 0), B.v + rnd(-1.3, .1), Math.sin(a) * s + rnd(.35) - (B.ve || 0)), t, .006 + .05 * zf() ** 3.2);
    }
    for (const k of this.krumen) k.push(this.krumenEnde(k));
    const F = this.fK = this.faecher(this.krumen, k => k[3], k => k[3] + k[10], [1, 2, 3.5]), K = F.L, n = K.length, d = [], st = new Float32Array(n * 6), ix = new Uint32Array(n * 24), E = [0, 2, 4, 2, 1, 4, 1, 3, 4, 3, 0, 4, 2, 0, 5, 1, 2, 5, 3, 1, 5, 0, 3, 5]; F.i = i => i * 24;
    K.forEach((k, i) => { d.push(...k.slice(0, 8), rnd(Math.PI), rnd(1), rnd(2, 15) * (zf() < .5 ? -1 : 1), zf(), k[8], k[9], k[10], 0); for (let j = 0; j < 6; j++) st[i * 6 + j] = i * 6 + j; for (let j = 0; j < 24; j++) ix[i * 24 + j] = i * 6 + E[j]; });
    const g = new THREE.BufferGeometry(); g.setAttribute('st', new THREE.BufferAttribute(st, 1)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.boundingSphere = new THREE.Sphere(new V3(), 1e5);
    const u = this.kU = {kT: {value: this.datenTextur(d)}, et: this.et, pxk: {value: .001}, rp: this.rpU, thr: {value: 0}, sun: {value: SUN}, fp, fi, fogc: {value: FOG}, fq, vol: U.vol, vk: U.vk};
    this.krumenM = new THREE.Mesh(g, [new THREE.ShaderMaterial({uniforms: u, side: THREE.DoubleSide, vertexShader: `attribute float st;uniform highp sampler2D kT;uniform float et,pxk,thr;uniform vec3 rp;varying vec3 wp;varying float fd,sd,sc;${RAKS}
 vec4 hol(int i){return texelFetch(kT,ivec2(i&511,i>>9),0);}float h1(float x){return fract(sin(x)*43758.5453);}
 void main(){int id=int(st+.5),k=id/6,e=id-k*6;vec4 a=hol(k*4),b=hol(k*4+1),c=hol(k*4+2),u=hol(k*4+3);float s=et-a.w;gl_Position=vec4(2.,2.,2.,1.);if(s<0.||s>u.z)return;      // u.z: Aufschlag auf dem Deck oder am Boden
  float r=mix(1.05,.42,clamp(b.w*11.,0.,1.));vec3 w=vec3(u.x,-9.81/r,u.y),p=a.xyz+w*s+(b.xyz-w)*(1.-exp(-r*s))/r;
  float u_=length(p.xz-rp.xz),da=u_<7.1?smoothstep(4.2,6.5,p.y-rp.y):1.;if(thr>.25&&p.y<rp.y+1.2&&u_<7.5||da<=0.)return;      // im Abgasstrahl verdampft es; unter dem Heck, zwischen den Triebwerken, fällt keins
  vec4 mv=viewMatrix*vec4(p,1.);da*=smoothstep(2.,5.,-mv.z);if(da<=0.)return;float px=-mv.z*pxk,g=b.w*da,g2=max(g,px*.95);fd=g*g/(g2*g2);sd=c.w;sc=rakS(p,rp);
  // sechs Ecken, jede mit eigenem Abstand; flach oder klobig
  float z=c.w*91.7,fl=mix(.16,.85,h1(z)),q=float(e);vec3 d=e<4?vec3(cos(q*1.5708*(e<2?2.:1.)+(e<2?0.:-1.5708)+(h1(z+q)-.5)*.9),0.,sin((e<2?q*3.1416:(q*2.-5.)*1.5708)+(h1(z+q+9.)-.5)*.9)):vec3((h1(z+q)-.5)*.7,e==4?fl:-fl,(h1(z+q+4.)-.5)*.7);
  d*=(.55+.75*h1(z+q*3.7+2.))*g2;d.x*=mix(.7,1.7,h1(z+5.));
  float t=c.z*s,cs=cos(t),sn=sin(t);vec3 A=vec3(sqrt(1.-c.y*c.y)*cos(c.x),c.y,sqrt(1.-c.y*c.y)*sin(c.x));d=d*cs+cross(A,d)*sn+A*dot(A,d)*(1.-cs);
  wp=p+d;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
      fragmentShader: `varying vec3 wp;varying float fd,sd,sc;uniform vec3 sun,fp,fogc;uniform float fi,fq;uniform highp sampler3D vol;uniform vec2 vk;${VOLQ}
 void main(){if(fract(sd*57.31)>fd*1.3+.04)discard;vec3 N=normalize(cross(dFdx(wp),dFdy(wp))),v=cameraPosition-wp;float d=length(v);v/=d;if(dot(N,v)<0.)N=-N;
  vec3 c=volq(wp);float S=sc*(vk.x*volin(c)>.5?textureLod(vol,c,1.).b:1.);float l=dot(N,sun),df=length(wp-fp);
  vec3 col=mix(vec3(.62,.72,.79),vec3(.84,.87,.89),fract(sd*13.7))*(vec3(1.32,1.22,1.05)*(max(l,0.)+.34*max(-l,0.)+.10)*S+vec3(.27,.33,.42)*(.75+.25*N.y)+fi/(1.+df*df/500.)*vec3(1.,.36,.10)*.10*(.6-.4*N.y));
  col+=vec3(1.,.96,.9)*pow(max(dot(N,normalize(sun+v)),0.),90.)*2.2*S;gl_FragColor=vec4(mix(col,fogc,1.-exp(-d*d*fq)),1./(1.+60.*gl_FragCoord.w));}`})]);      // Alphakanal: Entfernung, siehe mOut in app.js
    this.krumenM.frustumCulled = false; this.zahl.krumen = n;
  }

  // ---- Eisstaub: weiche Schwaden dort, wo etwas bricht ----
  staubBauen() {
    const {fxS, PRE, GEOM, gU, fq, fp, fi} = this.o, K = this.staub.sort((a, b) => a[3] - b[3]), n = K.length, d = [], st = new Float32Array(n * 4), ix = new Uint32Array(n * 6);
    this.vonW = new Float64Array(n);
    K.forEach((k, i) => { d.push(...k); this.vonW[i] = k[3]; for (let j = 0; j < 4; j++) st[i * 4 + j] = i * 4 + j; [0, 1, 2, 0, 2, 3].forEach((q, j) => ix[i * 6 + j] = i * 4 + q); });
    const g = new THREE.BufferGeometry(); g.setAttribute('st', new THREE.BufferAttribute(st, 1)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.boundingSphere = new THREE.Sphere(new V3(), 1e5);
    this.staubM = new THREE.Mesh(g, new THREE.ShaderMaterial({...PRE, uniforms: {...gU, wT: {value: this.datenTextur(d)}, et: this.et, rp: this.rpU, noi: U.noi, sun: {value: SUN}, vol: U.vol, vk: U.vk, fp, fi, fogc: {value: FOG}, fq},
      vertexShader: `attribute float st;uniform highp sampler2D wT;uniform float et;uniform vec3 rp;varying vec2 q;varying vec3 wp;varying float op,vz,sz,sd,sc;${RAKS}vec4 hol(int i){return texelFetch(wT,ivec2(i&511,i>>9),0);}
 void main(){int id=int(st+.5),k=id/4,e=id-k*4;vec4 a=hol(k*4),b=hol(k*4+1),c=hol(k*4+2),u=hol(k*4+3);float s=et-a.w,x=s/c.z;gl_Position=vec4(2.,2.,2.,1.);if(s<0.||x>1.)return;
  const float r=1.7;vec3 w=vec3(u.x,-2.6,u.y),p=a.xyz+w*s+(b.xyz-w)*(1.-exp(-r*s))/r;sc=rakS(p,rp);sz=mix(c.x,c.y,1.-exp(-3.*x))*1.9;sd=c.w;op=b.w*smoothstep(0.,.10,x)*(1.-x)*(1.-x);
  q=vec2(e==0||e==3?-1.:1.,e<2?-1.:1.);vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),O=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);wp=p+(R*q.x+O*q.y*1.35)*sz;vec4 v=viewMatrix*vec4(wp,1.);vz=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: `${GEOM}varying vec2 q;varying vec3 wp;varying float op,vz,sz,sd,sc;uniform highp sampler3D noi;uniform highp sampler3D vol;uniform vec2 vk;uniform vec3 fogc,fp;uniform float fq,et,fi;${VOLQ}
 void main(){float r=dot(q,q);if(r>=1.)discard;float zf=clamp((scD()-vz)/(sz*.8),0.,1.)*clamp((vz-1.)/6.,0.,1.);if(zf<=0.)discard;float n=texture(noi,wp*vec3(.21,.13,.21)+vec3(sd,et*.22,sd*.7)).r*.6+texture(noi,wp*vec3(.6,.4,.6)+vec3(sd*1.3,et*.7,0.)).g*.4;
  float a=op*pow(1.-r,2.)*smoothstep(.12,.85,n)*1.9*zf;if(a<.002)discard;vec3 c=volq(wp);float S=sc*(vk.x*volin(c)>.5?textureLod(vol,c,1.).b:1.),df=length(wp-fp);
  vec3 col=mix(vec3(.33,.37,.43),vec3(.90,.88,.84),S)+fi/(1.+df*df/500.)*vec3(1.,.40,.14)*.05;col=mix(col,fogc,1.-exp(-vz*vz*fq));gl_FragColor=vec4(col*a,a);}`}));
    this.staubM.frustumCulled = false; this.staubM.renderOrder = 2; this.zahl.staub = n;
  }

  // ---- Reifschleier: feiner Eisstaub, der an der ganzen Rakete herunterrieselt. Ein zusammenhängender Schleier ohne Ränder, ----
  // am Tank am dichtesten, nach außen und unten dünner; durchlaufen mit wenigen Schritten je Bildpunkt.
  schleierBauen() {
    const {phone, PRE, GEOM, gU, fq, fp, fi} = this.o;
    this.sU = {...gU, noi: U.noi, cl: {value: new V3()}, fwd: {value: new V3()}, amt: {value: 0}, off: {value: 0}, et: this.et, fogc: {value: FOG}, fq, fi, vk: U.vk, vol: U.vol};
    this.schleier = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 84, 24, 1).translate(0, 42, 0), new THREE.ShaderMaterial({...PRE, side: THREE.BackSide, uniforms: this.sU,
      vertexShader: 'varying vec3 lp,vw;void main(){lp=position;vec4 q=modelMatrix*vec4(position,1.);vw=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
      fragmentShader: `${GEOM}varying vec3 lp,vw;uniform highp sampler3D noi;uniform highp sampler3D vol;uniform vec2 vk;uniform vec3 cl,fwd,fogc;uniform float amt,off,fq,fi;${VOLQ}${RAKS}
 void main(){vec3 rd=lp-cl;float tl=length(rd);rd/=tl;float A=dot(rd.xz,rd.xz),B=dot(cl.xz,rd.xz),C=dot(cl.xz,cl.xz)-81.,D=B*B-A*C,t0=0.;if(D>0.&&A>1e-6&&C>0.)t0=max(t0,(-B-sqrt(D))/A);if(cl.y>84.&&rd.y<0.)t0=max(t0,(84.-cl.y)/rd.y);if(cl.y<0.&&rd.y>0.)t0=max(t0,-cl.y/rd.y);
 float t1=min(tl,scD()/dot(normalize(vw-cameraPosition),fwd));if(t1<=t0)discard;const float N=${phone ? '4.' : '7.'};float tc=clamp(-B/max(A,1e-6),t0,t1),La=tc-t0,Lb=t1-tc,T=0.;float ym=0.;
 // Stützstellen beiderseits der engsten Stelle zur Rakete, dort dicht: So bleibt der Schleier ohne Zufallsversatz glatt (der gab ein Punktraster)
 for(float i=0.;i<2.*N;i++){bool hin=i<N;float e=(mod(i,N)+.5)/N,L=hin?La:Lb;if(L<.01)continue;float ti=hin?tc-L*e*e:tc+L*e*e,dt=2.*e*L/N;
  vec3 p=cl+rd*ti;float y=p.y,rs=mix(5.05,3.32,smoothstep(66.9,72.7,y)),d=length(p.xz)-rs;if(d>3.9||d<-.4)continue;
  float q=max(smoothstep(4.,24.,y)*(1.-smoothstep(33.,39.,y)),.62*smoothstep(38.,50.,y)*(1.-smoothstep(56.,63.,y)))+.25*smoothstep(70.,76.,y)*(1.-smoothstep(78.,83.,y));if(q<.01)continue;
  float u=mix(39.,y,step(y,39.));float tief=clamp((39.-u)/30.,0.,1.),la=mix(.45,1.5,tief);float n=texture(noi,vec3(p.x*.085+off*.0030,(y+off)*.022,p.z*.085)).r*.6+texture(noi,vec3(p.x*.26,(y+off*1.15)*.07,p.z*.26)).g*.4;
  float k=q*exp(-max(d,0.)/la)*(1.-smoothstep(2.2,3.9,d))*smoothstep(.30,.86,n);T+=k*dt;ym+=k*dt*y;}
 float a=1.-exp(-T*amt);if(a<.003)discard;ym/=max(T,1e-4);float vz=t0*dot(normalize(vw-cameraPosition),fwd);
 vec3 col=mix(vec3(.36,.40,.46),vec3(.90,.885,.85),rakS(cl+rd*mix(t0,tc,.9),vec3(0.)))+fi*vec3(1.,.42,.16)*.030/(1.+max(ym,0.)*max(ym,0.)/500.);col=mix(col,fogc,1.-exp(-vz*vz*fq));gl_FragColor=vec4(col*a,a);}`}));
    this.schleier.frustumCulled = false; this.schleier.renderOrder = 2; this.schleier.matrixAutoUpdate = false;
  }

  // ---- Stand zur Zeit t; r = Rakete (Gruppe), h Höhe, p Schub 0…1 ----
  zeige(t, r, h, p, cam, hoehePx) {
    const erst = (a, x) => { let i = 0, j = a.length; while (i < j) { const m = i + j >> 1; if (a[m] <= x) i = m + 1; else j = m; } return i; };      // Zahl der Einträge <= x
    this.et.value = t; this.cr.value = ss(-6.4, -5, t);
    const fenster = (o, F) => {
      let n = 0; const G = o.geometry.groups, da = F.g.slice(1).some((h, c) => h > F.g[c] && F.bis[h - 1] > t); o.visible = da;      // auch vor dem ersten Stück „sichtbar“, damit Programme und Daten schon beim Laden auf die Grafikkarte kommen
      for (let c = 0; c < 4; c++) { const lo = F.g[c], hi = F.g[c + 1], a = lo + erst(F.bis.subarray(lo, hi), t), b = Math.max(a, lo + erst(F.von.subarray(lo, hi), t)); (G[c] || (G[c] = {materialIndex: 0})).start = F.i(a); G[c].count = F.i(b) - F.i(a); n += b - a; }
      return n;
    };
    const b = fenster(this.schollen, this.fS), d = fenster(this.krumenM, this.fK);
    const e = erst(this.vonW, t - 2.2), f = erst(this.vonW, t); this.staubM.visible = e < this.vonW.length; this.staubM.geometry.setDrawRange(e * 6, (f - e) * 6);
    this.kU.pxk.value = 2 * Math.tan(cam.fov / 114.592) / hoehePx; this.rpU.value.copy(r.position); this.kU.thr.value = p;
    const s = this.sU; s.amt.value = .58 * p * ss(-6.3, -4.2, t) * (1 - .65 * ss(3, 12, t)) * (1 - ss(120, 420, h)); s.off.value = t * 5.5 + h * .8; this.schleier.visible = s.amt.value > .004;
    this.schleier.matrix.copy(r.matrixWorld); this.schleier.matrixWorldNeedsUpdate = true; s.cl.value.copy(r.worldToLocal(va.copy(cam.position))); cam.getWorldDirection(s.fwd.value);
    this.dabei = {schollen: b, dreiecke: this.schollen.geometry.groups.reduce((n, g) => n + g.count, 0) / 3, krumen: d, staub: f - e};
  }
}
