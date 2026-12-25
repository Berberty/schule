// Der Zug: sechs Wagen mit Laufrädern über, neben und unter den Schienen, Sitzschalen, Bügel; vorn zwei Testfahrer, dahinter Wasserpuppen.
// Wagenkoordinaten: x rechts, y nach oben ab Schienenmitte, −z nach vorn.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {Netz, F, vek, TEIL, ecken} from './netz.js';
import {stahl, SPUR, RS} from './bahn.js';
import {stoff} from './licht.js';
import {Springer} from './mensch.js';
import {NW, WS, VORN, SEIT} from './physik.js';
const {ad} = vek, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], REIHEN = [-VORN, .80], HUEFT = [.985, .10];      // Reihen (z des Schwerpunkts), Hüfte: Höhe, hinter dem Schwerpunkt
const LACK = [.016, .075, .27, 0, .22], STREIF = [.80, .55, .04, 0, .3], HELL = [.62, .64, .66, 0, .32];
const glatt = (P, n) => { const R = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; R.push(b.map((_, q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } } R.push(P[P.length - 1]); return R; };
function rohrweg(N, P, r, n, f, k = 5) {       // gebogenes Rohr durch Punkte
  const G = glatt(P, TEIL.k < 1 ? 2 : k), A = [], B = []; let a = null; G.forEach((p, i) => { const t = vek.no(vek.su(G[Math.min(G.length - 1, i + 1)], G[Math.max(0, i - 1)])); a = a ? vek.no(ad(a, t, -(a[0] * t[0] + a[1] * t[1] + a[2] * t[2]))) : vek.no(vek.kr(Math.abs(t[1]) > .9 ? X : Y, t)); A.push(a); B.push(vek.kr(t, a)); }); N.schlauch(G, A, B, r, n, f);
  for (const [i, s] of [[0, -1], [G.length - 1, 1]]) { const t = vek.no(vek.su(G[Math.min(G.length - 1, i + 1)], G[Math.max(0, i - 1)])); N.rohr(G[i], ad(G[i], t, s * r * .35), r, n, f, {r2: r * .7}); }
}
function rad(N, m, a, r, b, nabe = F.alu) {   // Laufrad: Kunststoffbelag mit gerundeter Kante, Nabe mit Speichenlöchern, Schrauben
  const [u, v] = Math.abs(a[0]) > .5 ? [Y, Z] : [X, Z], p = [[-b, r * .70], [-b, r * .93], [-b * .72, r], [b * .72, r], [b, r * .93], [b, r * .70]], Q = p.map(([z, R]) => Array.from({length: ecken(22)}, (_, k) => { const w = k / ecken(22) * 6.2832; return ad(ad(ad(m, a, z), u, Math.cos(w) * R), v, Math.sin(w) * R); })); N.haut(Q, [.13, .055, .018, 0, .5], true, Math.abs(a[0]) > .5);
  for (const s of [-1, 1]) { N.rohr(ad(m, a, s * b * .55), ad(m, a, s * b * .85), r * .72, 22, nabe); N.rohr(ad(m, a, s * b * .85), ad(m, a, s * (b * .85 + .018)), r * .30, 12, F.zink); if (TEIL.k === 1) for (let k = 0; k < 6; k++) { const w = k / 6 * 6.2832, c = ad(ad(m, u, Math.cos(w) * r * .5), v, Math.sin(w) * r * .5); N.rohr(ad(c, a, s * b * .8), ad(c, a, s * (b * .85 + .008)), r * .085, 8, F.zink); } }
}
function wagen(vorn) {
  const N = new Netz();
  // Fahrwerk: an jeder Achse ein Radträger je Seite mit Tragrädern, Führungsrad außen, Gegenrad unten
  for (const z of [-.85, .85]) { N.kasten([0, .36, z], X, Y, Z, [.70, .045, .06], F.dunkel, .01);
    for (const s of [-1, 1]) { const x = s * SPUR; for (const d of [-.17, .17]) rad(N, [x, RS + .145, z + d], X, .145, .038); rad(N, [s * (SPUR + RS + .088), 0, z], Y, .088, .026); rad(N, [x + s * .012, -RS - .056, z], X, .056, .026);
      N.platte([s * (SPUR + .115), 0, z], Z, Y, [s, 0, 0], s > 0 ? [[-.27, .13], [.27, .13], [.30, .30], [.12, .44], [-.12, .44], [-.30, .30]] : [[-.27, .13], [.27, .13], [.30, .30], [.12, .44], [-.12, .44], [-.30, .30]], .03, HELL);
      for (const d of [-.17, .17]) N.rohr([s * (SPUR + .05), RS + .145, z + d], [s * (SPUR + .16), RS + .145, z + d], .028, 10, F.zink);
      N.platte([s * (SPUR + RS + .088), 0, z], X, Z, Y, [[-.10, -.15], [.10, -.15], [.10, .15], [-.10, .15]], .02, F.dunkel); N.p.length && N.kasten([s * (SPUR + RS + .088), .055, z], X, Y, Z, [.105, .010, .12], F.dunkel); for (const d of [-.13, .13]) N.kasten([s * (SPUR + RS + .165), -.01, z + d], X, Y, Z, [.014, .15, .022], F.dunkel); N.kasten([x + s * .055, -.135, z], X, Y, Z, [.02, .05, .12], F.dunkel); N.kasten([s * (SPUR + .115), -.155, z], X, Y, Z, [.075, .012, .10], F.dunkel); } }
  for (const s of [-1, 1]) N.rohr([s * .34, .36, -1.0], [s * .34, .36, 1.0], .045, 10, F.dunkel); N.rohr([0, .36, 1.0], [0, .36, 1.48], .035, 10, F.zink);
  // Wanne: Boden und geschwungene Seiten
  const L = vorn ? [-1.72, -1.68, -1.60, -1.50, -1.38, -1.25, -1.12, -1.0, -.88] : [-1.16, -1.14, -1.08, -.98, -.88],  l_ = (() => { for (let z = -.74; z < 1.17; z += .1) L.push(z); return 0; })(), prof = z => { const v = vorn ? Math.min(1, Math.max(0, (z + 1.72) / .85)) : Math.min(1, (z + 1.16) / .1 + .85), e = Math.sin(v * Math.PI / 2), w = vorn ? .16 + .50 * Math.pow(v, .55) : .66, o = vorn && z < -.8 ? .50 + .34 * Math.pow(v, .8) : .84 + .07 * Math.cos((z - .2) * 5.0), un = vorn ? .46 - .02 * e : .44; return {w, o, un}; };
  const haut = (d, f, um) => N.haut(L.map(z => { const {w, o, un} = prof(z), W = w - d, O = o, P = [[-W * .80, un + d], [-W * .93, un + .03 + d], [-W, un + .14], [-W * 1.0, (un + O) / 2 + .05], [-W * .985, O - .03], [-W * .96, O], [-W * .92, O - .015]], q = P.map(([x, y]) => [x, y, z]); return [...q.reverse(), ...P.map(([x, y]) => [-x, y, z])]; }), f, false, !um);
  // außen mit Zierstreifen, innen dunkel
  N.haut(L.map(z => { const {w, o, un} = prof(z), P = [[-w * .92, o - .015], [-w * .96, o], [-w * .985, o - .03], [-w, o - .098], [-w, o - .10], [-w, o - .15], [-w, o - .152], [-w * .995, (un + o) / 2], [-w * .97, un + .10], [-w * .90, un + .025], [-w * .78, un]]; return [...P, ...P.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => [x, y, z]); }), (i, k) => (k === 4 || k === 5 || k === 16 || k === 17) ? STREIF : LACK, false, true);
  haut(.022, [.03, .032, .036, 0, .6], false); N.kasten([0, .455, -.02], X, Y, Z, [.55, .008, vorn ? .95 : 1.1], [.06, .062, .066, .2, .6]);
  if (vorn) { // Haube vorn, bis zu den Füßen der ersten Reihe
    const H = [-1.72, -1.60, -1.40, -1.15, -.98]; N.haut(H.map((z, i) => { const {w, o} = prof(z), h = .055 * Math.sin((i + .6) / 5 * Math.PI) + .02; return [-1, -.8, -.6, -.4, -.24, -.235, -.12, 0, .12, .235, .24, .4, .6, .8, 1].map(a => { return [a * w * .965, o - .012 + h * (1 - a * a * a * a), z]; }); }), (i, k) => Math.abs(k - 7) < 3 ? STREIF : LACK, false, false); N.haut([-.98, -.93, -.90].map((z, i) => { const {w, o} = prof(-.98); return Array.from({length: 13}, (_, k) => { const a = k / 12 * 2 - 1; return [a * w * .965, o - .012 + .055 * (1 - a * a * a * a) - i * i * .06, z]; }); }), LACK, false, false); N.kasten([0, .53, -1.70], X, Y, Z, [.17, .05, .06], F.schwarz, .02); }
  // Sitze
  for (const z0 of REIHEN) for (const s of [-1, 1]) {
    const hx = s * SEIT, hz = z0 + HUEFT[1], hy = HUEFT[0], W = glatt([[-.10, -.36, .20], [-.075, -.33, .215], [-.085, -.24, .22], [-.125, -.10, .225], [-.105, .06, .23], [.0, .135, .235], [.18, .165, .235], [.38, .195, .23], [.55, .225, .215], [.66, .245, .165], [.76, .255, .150], [.88, .265, .125]], 3), wulst = t => t < 14 ? .035 + .04 * t / 14 : t < 24 ? .10 : .10 - .055 * Math.min(1, (t - 24) / 5);
    const bild = (d, f, um) => N.haut(W.map(([y, z, w], i) => { const a = W[Math.max(0, i - 1)], b = W[Math.min(W.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; return Array.from({length: 15}, (_, k) => { const x = k / 14 * 2 - 1, h = wulst(i) * Math.pow(Math.abs(x), 3.2) + d * (1 - .75 * Math.pow(Math.abs(x), 8)), q = x * (w + (d < 0 ? .004 : 0)); return [hx + q, hy + y + n[0] * h, hz + z + n[1] * h]; }); }), f, false, um);
    bild(.012, (i, k) => k === 0 || k === 14 ? F.schwarz : k > 3 && k < 11 && i > 3 && i < 32 ? [.10, .022, .018, 0, .72] : F.leder, false); bild(-.045, [.05, .053, .058, 0, .4], true);
    N.kasten([hx, hy - .27, hz - .12], X, Y, Z, [.12, .13, .16], F.dunkel, .01); N.rohr([hx, hy + .30, hz + .28], [hx, .5, hz + .20], .035, 8, F.dunkel);
    // Schoßbügel mit dickem Polster und zwei Griffen
    const bu = N, y1 = hy + .155, z1 = hz - .235; for (const e of [-1, 1]) rohrweg(bu, [[hx + e * .235, .56, hz - .02], [hx + e * .238, hy - .1, hz - .06], [hx + e * .225, hy + .10, hz - .15], [hx + e * .15, y1 + .012, z1]], .019, 9, F.zink, 4);
    rohrweg(bu, [[hx - .205, y1 - .015, z1 + .02], [hx - .12, y1 + .012, z1 - .005], [hx, y1 + .02, z1 - .012], [hx + .12, y1 + .012, z1 - .005], [hx + .205, y1 - .015, z1 + .02]], .056, 14, F.schwarz, 5);
    for (const e of [-1, 1]) { rohrweg(bu, [[hx + e * .10, y1 + .03, z1 - .03], [hx + e * .115, y1 + .11, z1 - .075], [hx + e * .12, y1 + .17, z1 - .07]], .015, 9, F.zink, 4); bu.rohr([hx + e * .1155, y1 + .108, z1 - .0745], [hx + e * .12, y1 + .185, z1 - .069], .019, 10, F.gelb); }
  }
  return N.geo();
}
// ---- Wasserpuppe: Kunststoffkörper ohne Kopf und Arme, mit Wasser gefüllt, Deckel oben ----
function puppe() {
  const N = new Netz(), P = glatt([[-.11, .13, .09], [-.115, .165, .115], [-.02, .172, .125], [.12, .155, .112], [.28, .172, .112], [.42, .188, .108], [.50, .165, .098], [.555, .085, .07], [.575, .05, .05]], TEIL.k < 1 ? 2 : 4), f = [.30, .50, .62, 0, .16];
  N.haut(P.map(([y, a, b]) => Array.from({length: ecken(24)}, (_, k) => { const w = k / ecken(24) * 6.2832, c = Math.cos(w), s = Math.sin(w), e = 2 / 2.6; return [Math.sign(c) * Math.pow(Math.abs(c), e) * a, y, Math.sign(s) * Math.pow(Math.abs(s), e) * b + .02 + .035 * y]; })), f, true, true);
  for (const s of [-1, 1]) { const Q = glatt([[.02, .095], [-.12, .092], [-.30, .080], [-.415, .070], [-.44, .035]], TEIL.k < 1 ? 2 : 4); N.haut(Q.map(([z, r]) => Array.from({length: ecken(16)}, (_, k) => { const w = k / ecken(16) * 6.2832; return [s * .092 + Math.cos(w) * r, -.035 + Math.sin(w) * r * .95, z]; })), f, true, false); }
  N.rohr([0, .57, .04], [0, .615, .042], .042, 16, [.62, .03, .02, 0, .4]); N.rohr([0, .30, -.095], [0, .30, -.100], .055, 20, F.gelb); return N.geo();
}
export class Zug {
  constructor(D) {
    const g = this.g = new THREE.Group(), mat = stahl({zug: 1, name: 'zug', fc: 'float ab=length(vWP-cameraPosition),na=1.-smoothstep(6.,38.,ab);float sm=texture2D(fein,vO*.21).b,kz=.5;diffuseColor.rgb=vF*(.9+.2*sm);'}); this.netze = [[wagen(true), wagen(false), puppe()]]; TEIL.k = .5; this.netze.push([wagen(true), wagen(false), puppe()]); TEIL.k = 1; this.kopf = new THREE.Mesh(this.netze[0][0], mat); this.rest = new THREE.InstancedMesh(this.netze[0][1], mat, NW - 1); this.rest.frustumCulled = false; this.kopf.frustumCulled = false; g.add(this.kopf, this.rest);
    const pm = stoff(new THREE.MeshPhysicalMaterial({roughness: .14, transmission: 0, clearcoat: .6, clearcoatRoughness: .1}), {zug: 1, name: 'puppe', vk: 'attribute vec4 fa,mr;varying vec3 vF,vL;', vm: 'vF=fa.rgb*fa.rgb;vL=position;', fk: 'varying vec3 vF,vL;', fc: 'diffuseColor.rgb=vF;bool wa=vF.b>vF.r*1.3;if(wa){float st=smoothstep(.455,.462,vL.y+.012*sin(vL.x*20.));diffuseColor.rgb=mix(vec3(.045,.20,.33),vec3(.50,.58,.62),st);}',
      vorLuft: 'if(vF.b>vF.r*1.3){vec3 vv=normalize(cameraPosition-vWP);float rim=pow(1.-max(dot(vv,vWN0),0.),2.);gl_FragColor.rgb+=vec3(.05,.16,.22)*(rim*.8+.25*max(dot(-vWN0,sun)*.5+.5,0.));}'});
    this.pu = new THREE.InstancedMesh(this.netze[0][2], pm, NW * 4); this.pu.frustumCulled = false; g.add(this.pu);
    this.leute = [-1, 1].map((s, i) => { const p = new Springer(D, i ? {anzug: [.05, .10, .30, .78, 0], helm: [.62, .05, .03, .24, 0]} : {}); p.haltung({sitz: 1}, 0); g.add(p.g); return p; }); this.M = new THREE.Matrix4(); this.K = new THREE.Matrix4(); this.plaetze = [];
    for (let w = 0; w < NW; w++) REIHEN.forEach((z, r) => { for (const s of [-1, 1]) this.plaetze.push([w, s * SEIT, HUEFT[0], z + HUEFT[1], w === 0 && r === 0]); }); this.nurPuppen = false; this.W = [];
  }
  // Lage aller Wagen zur Strecke s (Zugmitte)
  stelle(W, s, t, arme = 0, v = 0) {
    const Ms = this.W; for (let i = 0; i < NW; i++) { const q = W.wagen(s + WS(i)), M = Ms[i] ||= new THREE.Matrix4(); M.set(q.r[0], q.u[0], -q.t[0], q.p[0], q.r[1], q.u[1], -q.t[1], q.p[1], q.r[2], q.u[2], -q.t[2], q.p[2], 0, 0, 0, 1); if (i) this.rest.setMatrixAt(i - 1, M); }
    this.kopf.matrixAutoUpdate = false; this.kopf.matrix.copy(Ms[0]); this.rest.instanceMatrix.needsUpdate = true;
    let n = 0; const H = this.K; for (const [w, x, y, z, v] of this.plaetze) { if (v && !this.nurPuppen) continue; H.makeRotationX(-.10).setPosition(x, y, z); this.pu.setMatrixAt(n++, H.premultiply(Ms[w])); } this.pu.count = this.zahl = n; this.pu.instanceMatrix.needsUpdate = true;
    this.leute.forEach((p, i) => { p.g.visible = !this.nurPuppen; if (!p.g.visible) return; p.haltung({sitz: 1 - arme, hoch: arme}, t + i * 1.7, .10 + .1 * arme); p.flatter.value = Math.min(1, v / 26) * .8; p.zeit.value = t; H.makeRotationY(Math.PI); H.setPosition((i ? 1 : -1) * SEIT, HUEFT[0] + .02, REIHEN[0] + HUEFT[1] - .01); p.g.matrixAutoUpdate = false; p.g.matrix.copy(H.premultiply(Ms[0])); });
    this.g.updateMatrixWorld(true);
  }
  // Feinheit und Zahl der gezeichneten Wagen hinter dem ersten: für die Schattenkarte und den Blick von vorn reicht weniger
  zeichne(grob, hinten = NW - 1) { const [a, b, c] = this.netze[grob ? 1 : 0]; this.kopf.geometry = a; this.rest.geometry = b; this.pu.geometry = c; this.rest.count = hinten; this.rest.visible = hinten > 0; this.pu.count = hinten >= NW - 1 ? this.zahl : Math.min(this.zahl, hinten * 4 + 4); this.pu.visible = hinten > 0; }
  // Punkt im Wagen w (Wagenkoordinaten) in der Welt
  ort(w, x, y, z, o = new THREE.Vector3()) { return o.set(x, y, z).applyMatrix4(this.W[w]); }
}
