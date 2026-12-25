// Das Bild zum Zeitpunkt t: Landschaft, Falke, Kamera. Jedes Bild folgt allein aus t, nichts wird von Bild zu Bild weitergezaehlt.
import * as T from 'three';
import {baueLandschaft, SONNE, SONNENFARBE} from './landschaft.js';
import {baueVogel} from './vogel.js';
import {federstoff, schnabelUndAugen, posieren} from './gefieder.js';
import {fliege, RHO, MASSE, g} from './flug.js';
const mi = (a, b, t) => a + (b - a) * t, kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = kl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, sin = Math.sin;
export const KAMERAS = [
  {k: 'regie', name: 'Regie'},
  {k: 'ruecken', name: 'Auf dem Rücken', ort: [0, .165, .150], ziel: [0, -.005, -.42], weit: 80, roll: .86, traeg: .05},
  {k: 'hinten', name: 'Hinterher', ort: [.17, .27, .92], ziel: [0, .03, -.35], weit: 56, roll: .30, traeg: .16},
  {k: 'seite', name: 'Daneben', ort: [.80, .17, -.36], ziel: [0, .01, -.03], weit: 42, roll: .20, traeg: .08, lot: 1},
  {k: 'vorn', name: 'Von vorn', ort: [.22, .09, -.80], ziel: [0, 0, -.02], weit: 44, roll: .40, traeg: .06},
  {k: 'auge', name: 'Falkenauge', ort: [0, .012, -.215], ziel: [0, -.06, -3], weit: 92, roll: .25, traeg: .03},
  {k: 'ufer', name: 'Vom See aus'}];
export const FARBEN = {gewicht: '#ffd23e', widerstand: '#ff6bb5', auftrieb: '#8df25a'};
export async function baueBild(leinwand, o = {}) {
  const klein = !!o.klein, D = o.daten ?? 'daten/';
  const R = new T.WebGLRenderer({canvas: leinwand, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.halten});
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .75; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  let F = fliege(o.flug); const an = Math.min(8, R.capabilities.getMaxAnisotropy());
  const L = new T.TextureLoader(), lade = n => L.loadAsync(D + n).then(t => { t.anisotropy = an; t.colorSpace = T.NoColorSpace; return t; });
  o.melde?.(.05); const [mu, re] = await Promise.all([lade('muster.webp'), lade('relief.webp')]);
  o.melde?.(.2); const W = await baueLandschaft(R, F.T, {daten: D, klein, melde: o.melde}); R.autoClear = false; o.melde?.(.8); await new Promise(r => setTimeout(r));
  // --- Falke, in Metern um den eigenen Schwerpunkt; die Kamera wird fuer ihn mit umgerechnet
  const S = new T.Scene(), V = baueVogel(), H = V.backen(klein ? 12 : 20), U = {wind: {value: 0}, uhr: {value: 0}, sonneV: {value: new T.Vector3()}, sonneF: {value: new T.Color(1, .93, .80).multiplyScalar(3.05 * Math.PI)}};
  S.environment = W.umgebung; S.environmentIntensity = 1.0;
  const so = new T.DirectionalLight(new T.Color(1, .93, .80), 3.05 * Math.PI); so.position.copy(SONNE).multiplyScalar(2); so.castShadow = true; so.shadow.mapSize.set(klein ? 1024 : 2048, klein ? 1024 : 2048); Object.assign(so.shadow.camera, {left: -.56, right: .56, top: .56, bottom: -.56, near: .5, far: 4}); so.shadow.bias = -.0006; so.shadow.normalBias = .0012; so.shadow.radius = 3; S.add(so, so.target);
  const hautstoff = h => posieren(new T.MeshStandardMaterial({vertexColors: true, roughness: .9, side: T.DoubleSide}), h), tiefe = (h, m) => posieren(new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, map: m ?? null, alphaTest: m ? .4 : 0, side: T.DoubleSide}), h);
  const vogel = new T.Group(), kopf = new T.Group(), sa = schnabelUndAugen(V.haut_), federn = new T.Mesh(V.geo, posieren(federstoff(mu, re, U), H.feder)), rumpf = new T.Mesh(V.haut, hautstoff(H.rumpf)), flh = new T.Mesh(V.fluegelhaut, hautstoff(H.flaut));
  federn.customDepthMaterial = tiefe(H.feder, mu); rumpf.customDepthMaterial = tiefe(H.rumpf); flh.customDepthMaterial = tiefe(H.flaut);
  for (const m of [federn, rumpf, flh]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; } kopf.position.set(0, .002, -.128); sa.position.set(0, -.002, .128); kopf.add(sa); vogel.add(federn, rumpf, flh, kopf); S.add(vogel);
  // --- Schwebeteilchen: Pollen, Mücken, feine Tröpfchen. Im Raum fest; durch die Belichtungszeit werden sie zu Strichen
  const nT = klein ? 260 : 520, tg = new T.InstancedBufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); tg.setIndex([0, 1, 2, 0, 2, 3]); { const a = new Float32Array(nT * 4); let s = 77; for (let i = 0; i < a.length; i++) a[i] = (s = (s * 16807) % 2147483647) / 2147483647; tg.setAttribute('ort', new T.InstancedBufferAttribute(a, 4)); tg.instanceCount = nT; }
  const TU = {ver: {value: new T.Vector3()}, zug: {value: new T.Vector3()}, sonne: {value: SONNE}, kante: {value: 14}};
  const teilchen = new T.Mesh(tg, new T.ShaderMaterial({uniforms: TU, transparent: true, depthWrite: false, vertexShader: `attribute vec4 ort;uniform vec3 ver,zug;uniform float kante;varying float a;varying vec2 q;
void main(){vec3 p=(fract(ort.xyz-ver/kante)-.5)*kante;vec4 A=modelViewMatrix*vec4(p,1.),B=modelViewMatrix*vec4(p+zug,1.);q=vec2(position.x,position.y);float dm=.0011+.0022*ort.w*ort.w;vec2 d=B.xy/max(-B.z,.05)-A.xy/max(-A.z,.05);d=length(d)>1e-5?normalize(d):vec2(0.,1.);vec4 C=mix(A,B,position.y);float s=-C.z,w=max(dm,s*.00055);C.xy+=vec2(-d.y,d.x)*position.x*w+d*(position.y*2.-1.)*w;
 a=smoothstep(.5,1.2,s)*smoothstep(kante*.5,kante*.28,s)*min(1.,dm/w)*min(1.,.05/max(length(zug),.004))*step(.3,-A.z)*step(.3,-B.z);gl_Position=projectionMatrix*C;}`, fragmentShader: `varying float a;varying vec2 q;void main(){float r=1.-q.x*q.x;gl_FragColor=vec4(vec3(1.,.97,.90)*.95,a*r*1.0*smoothstep(0.,.12,q.y)*smoothstep(1.,.88,q.y));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})); teilchen.frustumCulled = false; S.add(teilchen);
  // --- Kraftpfeile vom Schwerpunkt aus
  const SP = new T.Vector3(0, -.012, .0), pfeile = {}, PF = .125; { const schaft = new T.CylinderGeometry(1, 1, 1, 20); schaft.translate(0, .5, 0); const spitz = new T.ConeGeometry(1, 1, 24); spitz.translate(0, .5, 0);
    for (const k in FARBEN) { const gr = new T.Group(), m = new T.MeshStandardMaterial({color: new T.Color(FARBEN[k]), emissive: new T.Color(FARBEN[k]), emissiveIntensity: .62, roughness: .5, depthTest: false, transparent: true, envMapIntensity: .3, toneMapped: false}), a = new T.Mesh(schaft, m), b = new T.Mesh(spitz, m); a.renderOrder = 20; b.renderOrder = 21; gr.add(a, b); gr.visible = false; S.add(gr); pfeile[k] = {gr, a, b}; }
    const ku = new T.Mesh(new T.SphereGeometry(.0085, 20, 14), new T.MeshBasicMaterial({color: 0xffffff, depthTest: false, transparent: true})); ku.renderOrder = 22; ku.position.copy(SP); ku.visible = false; S.add(ku); pfeile.punkt = ku; }
  function pfeil(k, r, l) { const p = pfeile[k], d = .0085, kopfL = Math.min(.05, l * .45); p.gr.visible = l > .012; if (!p.gr.visible) return null; p.gr.position.copy(p.ort); p.gr.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), r); p.a.scale.set(d, l - kopfL * .98, d); p.b.position.y = l - kopfL; p.b.scale.set(d * 2.5, kopfL, d * 2.5); return p.gr.position.clone().addScaledVector(r, l + .03); }
  const kamW = new T.PerspectiveCamera(60, 1, 3, 95000), kamV = new T.PerspectiveCamera(60, 1, .02, 60);
  // --- Haltung aus dem Flugzustand
  const z = {}, za = {}, zb = {}, e1 = new T.Euler(), v3 = () => new T.Vector3();
  const richt = s => new T.Vector3(Math.cos(s.th) * sin(s.psi), sin(s.th), -Math.cos(s.th) * Math.cos(s.psi));
  const lage = (s, roll, an = 0) => new T.Quaternion().setFromEuler(e1.set(s.th + an, -s.psi, -s.ph * roll, 'YXZ'));
  function flattern(t) { // Flügelschläge am Anfang und nach dem Abfangen; dazwischen Gleiten
    const M = F.marken, a = ss(-.5, .1, t) * ss(2.35, 1.75, t), b = ss(M.gerade + 2.3, M.gerade + 2.9, t); return Math.max(a, b * .8); }
  function haltung(t, s) {
    F.bei(t - .06, za); F.bei(t + .06, zb); const roll = (zb.ph - za.ph) / .12, q = .5 * RHO * s.v * s.v, S_ = mi(.105, .028, ss(0, 1, s.f)), cl = kl(s.L / Math.max(q, 30) / S_, -.2, 1.6), a = flattern(t), w = 2 * Math.PI * 4.6 * t, M = F.marken, zieh = ss(1.6, 4, s.n), sturz = ss(.75, 1, s.f);
    const blick = ss(1.2, 1.9, t) * ss(M.kippen + .5, M.kippen - .1, t); // vor dem Kippen schaut er hinunter
    return {falt: kl(s.f + a * .10 * (.5 + .5 * sin(w + 1.9))), faltR: kl(roll * .035, -.12, .12), faltL: kl(-roll * .035, -.12, .12), vform: 5 + 3 * sin(t * .9) - 4 * zieh, schlag: a * (.62 * sin(w) + .10), schlagH: a * .75 * sin(w - .95), schlagV: a * Math.cos(w - .6), last: s.n, faecher: mi(.16, .0, sturz) + .55 * zieh + .18 * a + .08 * Math.abs(roll) * .3, sneig: 1.5 + 9 * zieh * (.8 + .2 * sin(t * 31)) - 3 * sturz, schwanzdreh: kl(-roll * 9, -28, 28) + 3 * sin(t * 1.7) * (1 - sturz), zittern: ss(35, 75, s.v) * .55 + zieh * 1.1, zeit: t, kopfG: blick * (-26 + 7 * sin(t * 2.1)) + 5 * sin(t * .8) * (1 - sturz), kopfN: blick * -20 + zieh * 5, anstellung: mi(3, 1, sturz) * Math.PI / 180 * 1 + cl * .11}; }
  const beben = (t, f, k) => sin(t * f * 6.283 + k) * .5 + sin(t * f * 9.71 + k * 2.3) * .3 + sin(t * f * 15.3 + k * 4.1) * .2;
  function festeKamera(k, t, s, dreh) { const K = KAMERAS.find(x => x.k === k); if (k === 'ufer') return uferkamera(t, s);
    // etwas nachlaufende Richtung: Mittel aus vergangenen Lagen, damit die Kamera weich folgt
    const q = lage(s, K.roll); if (K.traeg > .04) { let w = 1; for (let i = 1; i <= 5; i++) { F.bei(Math.max(0, t - K.traeg * i * .5), za); w++; q.slerp(lage(za, K.roll), 1 / w); } }
    const sch = Math.min(1, innerWidth / innerHeight), weitF = sch < .8 && k !== 'ruecken' && k !== 'auge' ? 1.34 : 1, ort = new T.Vector3(...K.ort).multiplyScalar(weitF), ziel = new T.Vector3(...K.ziel); if (dreh && k !== 'auge') { ort.applyEuler(e1.set(-dreh.y, -dreh.x, 0, 'YXZ')).multiplyScalar(dreh.zoom ?? 1); ziel.multiplyScalar(ss(1.2, .2, Math.hypot(dreh.x, dreh.y))); }
    const st = ss(20, 80, s.v), zug = ss(2.2, 6, s.n); let weit = K.weit; if (k === 'hinten') { ort.multiplyScalar(mi(1, .74, ss(.75, 1, s.f))); ort.z *= 1 + .22 * st * (1 - zug) - .10 * zug; weit += 9 * st; } if (k === 'ruecken') { weit += 7 * st; ort.y += .010 * zug; }
    const amp = (k === 'ruecken' ? .0011 : k === 'auge' ? .0016 : .0045) * (st * .7 + zug * 1.6); ort.x += amp * beben(t, 7.3, 1); ort.y += amp * beben(t, 8.9, 2);
    const auf = new T.Vector3(0, 1, 0).applyQuaternion(q); if (K.lot) auf.lerp(new T.Vector3(0, 1, 0), .85).normalize(); if (pfeilAn && k !== 'ruecken' && k !== 'auge') { ort.multiplyScalar(1.45 + .55 * ss(2.5, 6.5, s.n)); } return {ort: ort.applyQuaternion(q), ziel: ziel.applyQuaternion(q), auf, weit}; }
  let landDreiecke = 0, pfeilAn = false, boot = null; function uferkamera(t, s) { // fester Platz auf dem See, neben der Stelle, an der der Falke abfängt
    if (!boot) { const a = F.bei(F.marken.gerade - .2, {}), r = richt(a); boot = new T.Vector3(a.x + r.x * 9 - r.z * 10, 4.5, a.z + r.z * 9 + r.x * 10); }
    const p = new T.Vector3(s.x, s.y, s.z), ab = boot.distanceTo(p); return {ort: boot.clone().sub(p), ziel: v3(), auf: new T.Vector3(0, 1, 0), weit: kl(2 * Math.atan(1.05 / ab) * 57.3, 2.6, 70)}; }
  const regie = () => { const M = F.marken; return [[0, 'vorn'], [1.15, 'hinten'], [M.kippen - .55, 'ruecken'], [Math.min(M.sturz + 3.4, M.abfangen - 5), 'seite'], [M.abfangen - 3.4, 'ruecken'], [M.gerade + .15, 'hinten'], [M.gerade + 2.2, 'vorn']]; };
  const bm = new T.Matrix4(), blick = k => new T.Quaternion().setFromRotationMatrix(bm.lookAt(k.ort, k.ziel, k.auf));
  function kamera(t, s, wahl, dreh) {
    if (wahl === 'regie' && pfeilAn) wahl = 'seite'; if (wahl !== 'regie') return festeKamera(wahl, t, s, dreh);
    const P = regie(); let i = P.length - 1; while (i > 0 && t < P[i][0]) i--; const A = festeKamera(P[i][1], t, s, dreh); if (i === 0) return A; const u = (t - P[i][0]) / (i === 1 ? 1.3 : 1.9); if (u >= 1) return A;
    const w = ss(0, 1, u), B = festeKamera(P[i - 1][1], t, s, dreh), la = A.ort.length(), lb = B.ort.length(), n = B.ort.clone().normalize(), m = A.ort.clone().normalize(), q = new T.Quaternion().setFromUnitVectors(n, m), qi = new T.Quaternion().slerp(q, w); // Schwenk auf einem Bogen um den Falken, nie durch ihn hindurch
    const auf = v3().set(0, 1, 0).applyQuaternion(blick(B).slerp(blick(A), w)); return {ort: n.applyQuaternion(qi).multiplyScalar(mi(lb, la, w) + .25 * Math.sin(Math.PI * w)), ziel: B.ziel.lerp(A.ziel, w), auf, weit: mi(B.weit, A.weit, w)}; }
  function groesse(b, h, dpr) { R.setPixelRatio(dpr); R.setSize(b, h, false); kamW.aspect = kamV.aspect = b / h; }
  const p = v3(), px = v3();
  function zeichne(t, a = {}) {
    pfeilAn = !!a.pfeile; const s = F.bei(t, z), h = haltung(t, s), wahl = a.kamera ?? 'regie'; H.haltung(h); const q = lage(s, 1, h.anstellung); vogel.quaternion.copy(q); kopf.rotation.set(h.kopfN * Math.PI / 180, h.kopfG * Math.PI / 180, 0, 'YXZ');
    U.uhr.value = t; U.wind.value = .05 + .5 * ss(20, 80, s.v) + .9 * ss(2, 6, s.n); W.U.uhr.value = t + 3; vogel.visible = wahl !== 'auge';
    const K = a.frei ?? kamera(t, s, wahl, a.dreh); p.set(s.x, s.y, s.z); let weit = K.weit; if (innerWidth < innerHeight) weit = 2 * Math.atan(Math.tan(weit * Math.PI / 360) * mi(1, 1.22, ss(1, .5, innerWidth / innerHeight))) * 180 / Math.PI;
    kamV.fov = kamW.fov = weit; kamV.up.copy(K.auf); kamV.position.copy(K.ort); kamV.lookAt(K.ziel); kamW.quaternion.copy(kamV.quaternion); kamW.position.copy(p).add(K.ort); const bo = W.hoehe(kamW.position.x, kamW.position.z); if (kamW.position.y < Math.max(0, bo) + 1.5) kamW.position.y = Math.max(0, bo) + 1.5;
    kamW.near = wahl === 'ufer' ? 1.5 : 3; kamV.far = Math.max(60, K.ort.length() + 5); kamV.near = Math.max(.02, K.ort.length() * .02); { const b = innerWidth, h_ = innerHeight, v = a.schub ?? (b < h_ ? .075 : .03); kamV.setViewOffset(b, h_, 0, h_ * v, b, h_); kamW.setViewOffset(b, h_, 0, h_ * v, b, h_); } kamV.updateProjectionMatrix(); kamW.updateProjectionMatrix(); kamV.updateMatrixWorld();
    U.sonneV.value.copy(SONNE).transformDirection(kamV.matrixWorldInverse);
    const zeitlupe = a.tempo ?? 1; TU.ver.value.copy(p).addScaledVector(K.ort, 1); teilchen.position.copy(K.ort); teilchen.visible = wahl !== 'ufer'; TU.zug.value.copy(richt(s)).multiplyScalar(-s.v * .010 * Math.max(.12, zeitlupe));
    // Pfeile
    const n = v3(), zeig = a.pfeile && wahl !== 'auge'; const enden = {}; pfeile.punkt.visible = !!zeig; for (const k in FARBEN) pfeile[k].gr.visible = false;
    if (zeig) { const ort = SP.clone().applyQuaternion(q); pfeile.punkt.position.copy(ort); for (const k in FARBEN) pfeile[k].ort = ort; const G = MASSE * g, r = richt(s), auf = new T.Vector3(0, 1, 0).applyQuaternion(lage(s, 1)); enden.gewicht = pfeil('gewicht', new T.Vector3(0, -1, 0), PF); enden.widerstand = pfeil('widerstand', r.clone().negate(), PF * s.D / G); enden.auftrieb = pfeil('auftrieb', s.L >= 0 ? auf : auf.negate(), PF * Math.abs(s.L) / G); }
    R.clear(); R.render(W.szene, kamW); landDreiecke = R.info.render.triangles; R.clearDepth(); R.render(S, kamV);
    const punkte = {}; for (const k in enden) if (enden[k]) { px.copy(enden[k]).project(kamV); punkte[k] = px.z < 1 ? [(px.x * .5 + .5), (-.5 * px.y + .5)] : null; }
    return {s, punkte}; }
  o.melde?.(1);
  return {R, zeichne, kamera, groesse, flattern, get flug() { return F; }, neuerFlug(f) { F = fliege(f); boot = null; }, zustand: t => F.bei(t, {}), dreiecke: () => landDreiecke + R.info.render.triangles, szene: S, W};
}
