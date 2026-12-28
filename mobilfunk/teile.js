// Bausteine der Modellwelt: Stoffe, Mast, Häuser, Bäume, Handy, Auto, Geländeblock, Funkwellen, Glasfaser. Eigener Entwurf, ohne Vorbild einer Marke.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher, leinwand, punkt } from './buehne.js';
const { sin, cos, min, max, PI, floor } = Math;
let saat = 11; export const zufall = () => (saat = (saat * 16807) % 2147483647) / 2147483647; export const saeen = n => { saat = n; };
export const V = (x, y, z) => new T.Vector3(x, y, z);
export const FUNK = '#ff8a5c', LICHT = '#6fc4ff';                               // Funkwellen: wenig Energie, daher rötlich. Licht im Glas: mehr Energie, daher bläulich
export const hdr = (f, k) => new T.Color(f).multiplyScalar(k), std = o => new T.MeshStandardMaterial(o), leucht = (f, k = 2, o = {}) => new T.MeshBasicMaterial({ color: hdr(f, k), ...o });
export const tex = (w, h, f, wdh, roh) => { const t = new T.CanvasTexture(leinwand(w, h, f)); if (!roh) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (wdh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...wdh); } return t; };
export const kasten = (b, h, t) => new T.BoxGeometry(b, h, t);
export function umriss(b, t, r) { const s = new T.Shape(), x = b / 2, z = t / 2; r = min(r, x, z); s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.absarc(x - r, -z + r, r, -PI / 2, 0); s.lineTo(x, z - r); s.absarc(x - r, z - r, r, 0, PI / 2); s.lineTo(-x + r, z); s.absarc(-x + r, z - r, r, PI / 2, PI); s.lineTo(-x, -z + r); s.absarc(-x + r, -z + r, r, PI, PI * 1.5); return s; }
export const platte = (b, t, h, r = .1, f = .02) => new T.ExtrudeGeometry(umriss(b - 2 * f, t - 2 * f, max(.001, r - f)), { depth: h - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 3, curveSegments: 8 }).rotateX(-PI / 2).translate(0, f, 0);      // Kasten mit runden Ecken, unten auf Null

export function stoffe() {
  const korn = tex(256, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < w * h * 4; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 105 + zufall() * 90; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }, [4, 4], true);
  return {
    putz: std({ color: '#cfd6e0', roughness: .72, roughnessMap: korn }), putz2: std({ color: '#9fabbd', roughness: .7, roughnessMap: korn }), dach: std({ color: '#39465c', roughness: .5, metalness: .35, roughnessMap: korn }), dach2: std({ color: '#5a4a4c', roughness: .6, metalness: .15, roughnessMap: korn }), fenster: leucht('#ffcf8a', 1.7), dunkelfenster: std({ color: '#1a2436', roughness: .1, metalness: .7 }),
    zink: std({ color: '#c3cbd5', metalness: 1, roughness: .34, roughnessMap: korn }), stahl: std({ color: '#dfe5ec', metalness: 1, roughness: .2 }), weiss: new T.MeshPhysicalMaterial({ color: '#eef2f7', roughness: .32, clearcoat: .6, clearcoatRoughness: .25 }), dunkel: std({ color: '#12161d', roughness: .5, metalness: .5 }), kabel: std({ color: '#0a0c11', roughness: .45 }), beton: std({ color: '#8b929d', roughness: .85, roughnessMap: korn }),
    laub: std({ color: '#46745b', roughness: .85 }), laub2: std({ color: '#5d8a62', roughness: .85 }), stamm: std({ color: '#4d3d33', roughness: .9 }), rotlicht: leucht('#ff3b30', 4), rahmen: std({ color: '#b9bec7', metalness: 1, roughness: .28 }), schirm: std({ color: '#05070b', roughness: .06, metalness: .4 }), korn,
  };
}

// Sammelt viele kleine Teile und macht daraus je Stoff ein einziges Netz: schnell auf dem Handy
export class Sammler {
  constructor() { this.t = new Map(); this.m = new T.Matrix4(); }
  auf(x = 0, y = 0, z = 0, ry = 0, s = 1) { this.m.makeRotationY(ry).scale(V(s, s, s)).setPosition(x, y, z); return this; }
  dazu(g, stoff, x = 0, y = 0, z = 0) { g = g.index ? g.toNonIndexed() : g.clone(); g.translate(x, y, z).applyMatrix4(this.m); if (!this.t.has(stoff)) this.t.set(stoff, []); this.t.get(stoff).push(g); return this; }
  fertig(o) { const e = []; for (const [stoff, l] of this.t) { const n = l.reduce((a, g) => a + g.attributes.position.count, 0), b = new T.BufferGeometry(); for (const [k, w] of [['position', 3], ['normal', 3], ['uv', 2]]) { const f = new Float32Array(n * w); let i = 0; for (const g of l) { f.set(g.attributes[k].array, i); i += g.attributes[k].array.length; } b.setAttribute(k, new T.BufferAttribute(f, w)); } const m = new T.Mesh(b, stoff); m.castShadow = m.receiveShadow = !stoff.isMeshBasicMaterial; o.add(m); e.push(m); } this.t.clear(); return e; }
}
const rohr = (r1, r2, h, n = 14) => new T.CylinderGeometry(r1, r2, h, n).translate(0, h / 2, 0);
const stab = (a, b, r, n = 8) => { const l = a.distanceTo(b), g = new T.CylinderGeometry(r, r, l, n).translate(0, l / 2, 0), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return g.applyQuaternion(q).translate(a.x, a.y, a.z); };

// Mobilfunkmast, Höhe h: verjüngtes Stahlrohr, Bühne mit Geländer, drei Antennen mit Sendern dahinter, Kabel, Leiter, Schaltschrank. Die Antennen strahlen aus der Höhe .93 h
export function mast(S, st, x, z, h = 2.8, ry = .35, y0 = 0) {
  const d = (g, s, a = 0, b = 0, c = 0) => S.dazu(g, s, a, b, c); S.auf(x, y0, z, ry);
  d(platte(.62, .62, .1, .05, .015), st.beton); d(rohr(.045, .085, h * .98, 20), st.zink, 0, .1); d(rohr(.13, .13, .04, 20), st.stahl, 0, .1); for (let i = 0; i < 8; i++) d(rohr(.012, .012, .035, 6), st.dunkel, .108 * cos(i * PI / 4), .13, .108 * sin(i * PI / 4));
  for (let i = 0; i < 26; i++) d(kasten(.09, .008, .012), st.zink, 0, .35 + i * (h * .72 - .35) / 25, .115); for (const s of [-1, 1]) d(kasten(.01, h * .72 - .3, .01), st.zink, s * .045, .33 + (h * .72 - .3) / 2, .115);      // Leiter
  for (let i = 0; i < 3; i++) d(rohr(.011, .011, h * .8, 6), st.kabel, -.075 + i * .024, .12, -.075);
  const by = h * .76; d(rohr(.27, .27, .025, 28), st.dunkel, 0, by); d(new T.TorusGeometry(.27, .009, 6, 36).rotateX(PI / 2), st.stahl, 0, by + .16); d(new T.TorusGeometry(.27, .006, 6, 36).rotateX(PI / 2), st.stahl, 0, by + .09); for (let i = 0; i < 9; i++) d(rohr(.006, .006, .16, 6), st.stahl, .27 * cos(i * 2 * PI / 9), by, .27 * sin(i * 2 * PI / 9));
  for (let i = 0; i < 3; i++) {                                                 // drei Richtungen, je ein Drittel der Umgebung
    const w = i * 2 * PI / 3, dreh = g => g.rotateY(w), hoehe = .62; d(dreh(stab(V(0, h * .85, 0), V(0, h * .85, .24), .011)), st.stahl); d(dreh(stab(V(0, h * .99, 0), V(0, h * .99, .24), .011)), st.stahl); d(dreh(rohr(.013, .013, hoehe + .12, 8).translate(0, h * .81, .24)), st.stahl);
    d(dreh(platte(.17, hoehe, .075, .035, .018).rotateX(PI / 2).rotateX(.05).translate(0, h * .93, .275)), st.weiss); d(dreh(kasten(.12, .2, .07).translate(0, h * .9, .18)), st.putz2); for (const s of [-1, 0, 1]) d(dreh(stab(V(s * .035, h * .93 - hoehe / 2, .31), V(s * .03, h * .83, .19), .006, 6)), st.kabel);
  }
  d(rohr(.012, .006, .22, 8), st.stahl, 0, h * .98 + .1); d(new T.SphereGeometry(.028, 12, 8), st.rotlicht, 0, h * .98 + .33);
  d(platte(.34, .22, .42, .025, .01), st.weiss, .42, .02, -.12); d(kasten(.29, .003, .005), st.dunkel, .42, .24, -.008); for (let i = 0; i < 5; i++) d(kasten(.2, .008, .006), st.dunkel, .42, .33 + i * .018, -.008);
  S.auf(); return V(x, y0 + h * .93, z);
}
// Haus: Baukörper mit Satteldach oder Flachdach, Fenster zum Teil hell
export function haus(S, st, x, z, b, t, h, ry = 0, flach = false, stufe = 1) {
  S.auf(x, 0, z, ry, stufe); const w = zufall() < .6 ? st.putz : st.putz2; S.dazu(platte(b, t, h, .02, .012), w);
  if (flach) { S.dazu(platte(b + .03, t + .03, .05, .02, .01), st.dach, 0, h); S.dazu(kasten(b * .3, .1, t * .3), st.putz2, b * .12, h + .09, 0); S.dazu(kasten(b * .16, .07, t * .2), st.zink, -b * .22, h + .08, t * .12); }
  else { const s = new T.Shape(), q = t / 2 + .045, f = t * .42; s.moveTo(-q, 0); s.lineTo(0, f); s.lineTo(q, 0); s.lineTo(q - .02, -.03); s.lineTo(0, f - .055); s.lineTo(-q + .02, -.03); s.closePath(); const l = b + .08; S.dazu(new T.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }).translate(0, 0, -l / 2).rotateY(PI / 2), zufall() < .65 ? st.dach : st.dach2, 0, h + .02); const g = new T.Shape(); g.moveTo(-t / 2 + .012, 0); g.lineTo(0, f - .05); g.lineTo(t / 2 - .012, 0); g.closePath(); S.dazu(new T.ExtrudeGeometry(g, { depth: b - .024, bevelEnabled: false }).translate(0, 0, -b / 2 + .012).rotateY(PI / 2), w, 0, h - .012); S.dazu(kasten(.05, .15, .05), st.putz2, b * .25, h + f * .75, t * .12); }
  const fe = (n, breit, v) => { for (let e = 0; e < max(1, floor(h / .2)); e++) for (let i = 0; i < n; i++) { const g = kasten(.055, .08, .006); g.translate((i + .5) / n * breit - breit / 2, .12 + e * .2, 0); v(g); S.dazu(g, zufall() < .55 ? st.fenster : st.dunkelfenster); } };
  fe(max(2, floor(b / .16)), b * .92, g => g.translate(0, 0, t / 2 + .001)); fe(max(2, floor(b / .16)), b * .92, g => g.translate(0, 0, -t / 2 - .001)); fe(max(1, floor(t / .17)), t * .9, g => g.rotateY(PI / 2).translate(b / 2 + .001, 0, 0)); fe(max(1, floor(t / .17)), t * .9, g => g.rotateY(PI / 2).translate(-b / 2 - .001, 0, 0)); S.auf();
}
export function baum(S, st, x, z, h = .4) { S.auf(x, 0, z, zufall() * 6); S.dazu(rohr(h * .035, h * .055, h * .45, 7), st.stamm); const l = zufall() < .5 ? st.laub : st.laub2; for (let i = 0; i < 6; i++) { const r = h * (.2 + zufall() * .08), w = i * 1.05, g = new T.IcosahedronGeometry(r, 2), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const q = 1 + .09 * sin(p.getX(k) * 60 / h * .4) * cos(p.getY(k) * 50 / h * .4 + i); p.setXYZ(k, p.getX(k) * q, p.getY(k) * q, p.getZ(k) * q); } S.dazu(g, l, i ? cos(w) * h * .17 : 0, h * (.58 + (i ? zufall() * .14 : .24)), i ? sin(w) * h * .17 : 0); } S.auf(); }

// Geländeblock: aufgeschnittene Erde, oben Wiese und Wege. malen(g, u) zeichnet auf die Oberfläche, u(x, z) gibt Bildpunkte
export function gelaende(m, st, o, b, t, d, malen, x = 0, z = 0, r = .28) {
  const g = new T.Group(); g.position.set(x, 0, z); o.add(g); const s = tex(1024, 128, (c, w, h) => { const v = c.createLinearGradient(0, 0, 0, h); for (const [k, f] of [[0, '#5d8a62'], [.07, '#4a6d50'], [.09, '#4c3c30'], [.3, '#5a4637'], [.33, '#6d5743'], [.6, '#57483d'], [.63, '#5e6470'], [1, '#3a404b']]) v.addColorStop(k, f); c.fillStyle = v; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const y = h * (.1 + zufall() * .9), q = 1 + zufall() * 3; c.fillStyle = zufall() < .5 ? 'rgba(0,0,0,.2)' : 'rgba(255,240,220,.13)'; c.fillRect(zufall() * w, y, q * 2, q); } }, [1 / 6, -1 / d]); s.wrapT = T.ClampToEdgeWrapping;
  const seite = std({ map: s, roughness: .9 }), e = m(new T.ExtrudeGeometry(umriss(b, t, r), { depth: d, bevelEnabled: false, curveSegments: 10 }).rotateX(-PI / 2).translate(0, -d, 0), [std({ color: '#3c5a48', roughness: .9 }), seite], 0, 0, 0, g); s.offset.y = 1 / d;
  const px = 150, W = Math.round(b * px), H = Math.round(t * px), u = (a, c) => [(a + b / 2) * px, (c + t / 2) * px], bild = tex(W, H, c => { c.fillStyle = '#46664f'; c.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { c.fillStyle = zufall() < .5 ? 'rgba(20,45,30,.16)' : 'rgba(170,215,160,.09)'; c.beginPath(); c.arc(zufall() * W, zufall() * H, 2 + zufall() * 9, 0, 7); c.fill(); } malen?.(c, u, px); });
  const f = new T.ShapeGeometry(umriss(b, t, r), 10), uv = f.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / b + .5, uv.getY(i) / t + .5); const top = m(f.rotateX(-PI / 2), std({ map: bild, roughness: .88 }), 0, .004, 0, g); top.castShadow = false; return { g, e, top };
}
const RAND = '#8a93a0', TEER = '#2c323d';
function zug(c, u, px, punkte, b, f, d = []) { c.lineWidth = b * px; c.strokeStyle = f; c.setLineDash(d.map(q => q * px)); c.lineCap = 'butt'; c.lineJoin = 'round'; c.beginPath(); punkte.forEach((p, i) => { const q = u(...p); if (i) c.lineTo(...q); else c.moveTo(...q); }); c.stroke(); c.setLineDash([]); }
const mittellinie = (c, u, px, punkte) => zug(c, u, px, punkte, .014, '#d8dee8', [.12, .1]);
export function weg(c, u, px, punkte, breit = .3) { zug(c, u, px, punkte, breit + .07, RAND); zug(c, u, px, punkte, breit, TEER); mittellinie(c, u, px, punkte); }
// Einmündung: Die Nebenstraße beginnt an Punkt n der Hauptstraße. Erst alle Ränder, dann aller Asphalt mit runden Ecken, zuletzt die Mittellinien mit Lücke
export function einmuendung(c, u, px, haupt, hb, n, ende, nb) {
  const J = haupt[n], l = Math.hypot(ende[0] - J[0], ende[1] - J[1]), e = [(ende[0] - J[0]) / l, (ende[1] - J[1]) / l], r = .16;
  const lage = (rand, f) => { const a = hb / 2 + rand, b = nb / 2 + rand, R = r - rand; zug(c, u, px, haupt, a * 2, f); zug(c, u, px, [J, ende], b * 2, f); for (const q of [haupt[n - 1], haupt[n + 1]]) { const k = Math.hypot(q[0] - J[0], q[1] - J[1]), d = [(q[0] - J[0]) / k, (q[1] - J[1]) / k]; let m = [-d[1], d[0]]; if (m[0] * e[0] + m[1] * e[1] < 0) m = [d[1], -d[0]]; let s = [-e[1], e[0]]; if (s[0] * d[0] + s[1] * d[1] < 0) s = [e[1], -e[0]];
    const D = d[0] * e[1] - d[1] * e[0], w = [s[0] * b - m[0] * a, s[1] * b - m[1] * a], t = (w[0] * e[1] - w[1] * e[0]) / D, E = [J[0] + m[0] * a + d[0] * t, J[1] + m[1] * a + d[1] * t];      // E: Ecke, an der sich beide Straßenränder schneiden
    c.fillStyle = f; c.beginPath(); c.moveTo(...u(...J)); c.lineTo(...u(E[0] + d[0] * R, E[1] + d[1] * R)); c.quadraticCurveTo(...u(...E), ...u(E[0] + e[0] * R, E[1] + e[1] * R)); c.closePath(); c.fill(); } };
  lage(.035, RAND); lage(0, TEER); mittellinie(c, u, px, haupt); c.fillStyle = TEER; c.beginPath(); c.arc(...u(...J), hb * .5 * px, 0, 7); c.fill(); const v = hb / 2 + r + .02; mittellinie(c, u, px, [[J[0] + e[0] * v, J[1] + e[1] * v], ende]);
}

// Handy: Metallrahmen, Glas, leuchtender Bildschirm mit eigener Zeichenfläche. Höhe 1, unten auf Null, schaut nach +z
export class Handy {
  constructor(m, st, o, x, y, z, s = 1, quer = false) {
    this.g = new T.Group(); this.g.position.set(x, y, z); this.g.scale.setScalar(s); o.add(this.g); const g = new T.Group(); this.g.add(g); if (quer) g.rotation.z = PI / 2; else g.position.y = .5; const p = (a, b, d, r, f) => platte(a, b, d, r, f).rotateX(PI / 2);
    m(p(.485, 1, .056, .085, .014), st.rahmen, 0, 0, -.028, g); m(p(.462, .977, .01, .075, .004), st.schirm, 0, 0, .0235, g); m(p(.19, .2, .022, .05, .008).rotateY(PI), st.dunkel, .1, .35, -.026, g); for (const [a, b] of [[.06, .4], [.14, .3]]) m(new T.CylinderGeometry(.034, .034, .02, 24).rotateX(PI / 2), st.schirm, a, b, -.052, g); m(kasten(.012, .13, .02), st.rahmen, .243, .16, 0, g);
    this.quer = quer; this.c = leinwand(quer ? 940 : 440, quer ? 440 : 940, () => {}); this.t = new T.CanvasTexture(this.c); this.t.colorSpace = T.SRGBColorSpace; this.t.anisotropy = 8; this.f = new T.MeshBasicMaterial({ map: this.t, color: hdr('#fff', 1.25) }); const q = new T.ShapeGeometry(umriss(quer ? .94 : .44, quer ? .44 : .94, .062), 10), uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (quer ? .94 : .44) + .5, uv.getY(i) / (quer ? .44 : .94) + .5); const e = m(q, this.f, 0, quer ? 0 : .5, .036, this.g); e.castShadow = e.receiveShadow = false; this.alt = null;
  }
  male(f, sorte) { if (sorte !== undefined && sorte === this.alt) return; this.alt = sorte; const c = this.c.getContext('2d'), w = this.c.width, h = this.c.height; c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createLinearGradient(0, 0, w * .4, h); v.addColorStop(0, '#1c3b78'); v.addColorStop(1, '#0c1838'); c.fillStyle = v; c.fillRect(0, 0, w, h); f(c, w, h); this.t.needsUpdate = true; }
}
// Auto aus Seitenriss mit runden Kanten, fährt nach +x, Länge rund 1,1
export function auto(m, st, o) {
  const g = new T.Group(); o.add(g); const lack = new T.MeshPhysicalMaterial({ color: '#dfe6f0', metalness: .35, roughness: .3, clearcoat: 1, clearcoatRoughness: .06 }), glas = std({ color: '#0b1220', roughness: .05, metalness: .8 }), s = new T.Shape(); s.moveTo(-.54, .1); s.bezierCurveTo(-.57, .2, -.56, .29, -.5, .305); s.lineTo(-.2, .325); s.lineTo(.25, .3); s.bezierCurveTo(.42, .28, .54, .24, .56, .19); s.lineTo(.555, .1); s.lineTo(.46, .085); s.absarc(.355, .09, .108, 0, PI, false); s.lineTo(-.24, .085); s.absarc(-.345, .09, .108, 0, PI, false); s.closePath();
  const ex = (f, t, k) => new T.ExtrudeGeometry(f, { depth: t - 2 * k, bevelEnabled: true, bevelSize: k, bevelThickness: k, bevelSegments: 5, curveSegments: 18 }).translate(0, 0, -t / 2 + k); m(ex(s, .46, .025), lack, 0, 0, 0, g); const d = new T.Shape(); d.moveTo(-.42, .3); d.bezierCurveTo(-.33, .42, -.22, .45, -.08, .45); d.bezierCurveTo(.06, .45, .14, .4, .27, .295); d.closePath(); m(ex(d, .385, .03), glas, 0, 0, 0, g); const dd = new T.Shape(); dd.moveTo(-.27, .435); dd.bezierCurveTo(-.2, .47, .02, .475, .08, .425); dd.lineTo(-.02, .44); dd.lineTo(-.2, .445); dd.closePath(); m(ex(dd, .33, .012), lack, 0, .006, 0, g);
  const rad = dreher([[0, -.035], [.075, -.035], [.09, -.025], [.09, .025], [.075, .035], [0, .035]], 28).rotateX(PI / 2), felge = dreher([[0, .037], [.02, .04], [.03, .033], [.055, .036], [.062, .03]], 24).rotateX(PI / 2); const raeder = []; for (const x of [-.345, .355]) for (const z of [-1, 1]) { const r = new T.Group(); r.position.set(x, .09, z * .205); g.add(r); m(rad, st.kabel, 0, 0, 0, r); const f = m(felge, st.stahl, 0, 0, 0, r); if (z < 0) f.rotation.y = PI; for (let i = 0; i < 5; i++) { const k = m(kasten(.014, .1, .006).translate(0, .02, 0), st.stahl, 0, 0, z * .036, r); k.rotation.z = i * 2 * PI / 5; } raeder.push(r); }
  for (const z of [-1, 1]) { m(kasten(.02, .025, .1), leucht('#fff4dc', 5), .548, .205, z * .15, g); m(kasten(.02, .022, .11), leucht('#ff2a20', 3), -.555, .25, z * .15, g); } return { g, raeder };
}

// Funkwelle: Kugelschalen, die sich mit der Zeit ausdehnen und schwächer werden. Man sieht nur ihren Rand, wie bei einer Seifenblase
export class Wellen {
  constructor(o, n = 18) { const g = new T.SphereGeometry(1, 48, 28); this.l = [...Array(n)].map(() => { const f = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { f: { value: new T.Color() }, a: { value: 0 } }, vertexShader: 'varying vec3 n,p;void main(){n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform vec3 f;uniform float a;varying vec3 n,p;void main(){float k=1.-abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(f*(pow(k,7.)*1.5+pow(k,2.)*.07)*a,1.);}' }), e = new T.Mesh(g, f); e.visible = false; e.renderOrder = 5; o.add(e); return { e, f, t: 9, d: 1, r: 1, s: 1 }; }); this.i = 0; }
  sende(p, r = 3, d = 1.5, farbe = FUNK, zahl = 4, s = 1.6) { for (let i = 0; i < zahl; i++) { const w = this.l[this.i++ % this.l.length]; Object.assign(w, { t: -i * .17, d, r, s }); w.e.position.copy(p); w.f.uniforms.f.value.set(farbe); } }
  stell(dt) { for (const w of this.l) { w.t += dt; const k = w.t / w.d; w.e.visible = k > 0 && k < 1; if (!w.e.visible) continue; w.e.scale.setScalar(max(.01, k * w.r)); w.f.uniforms.a.value = w.s * (1 - k) ** 1.1 * min(1, k * 8); } }
  still() { for (const w of this.l) { w.t = 99; w.e.visible = false; } }
}
// Glasfaser: klares Rohr mit leuchtendem Kern. Lichtpulse laufen darin entlang
export class Faser {
  constructor(m, o, punkte, r = .045, n = 160) { this.k = new T.CatmullRomCurve3(punkte.map(p => V(...p)), false, 'catmullrom', .12); this.L = this.k.getLength(); const g = m(new T.TubeGeometry(this.k, n, r, 12), new T.MeshPhysicalMaterial({ color: '#d5eaff', roughness: .04, transparent: true, opacity: .3, depthWrite: false, envMapIntensity: 1.8 }), 0, 0, 0, o); g.castShadow = false; this.kern = leucht(LICHT, .95, { depthWrite: false }); m(new T.TubeGeometry(this.k, n, r * .42, 8), this.kern, 0, 0, 0, o).castShadow = false; this.p = [...Array(10)].map(() => { const e = new T.Sprite(new T.SpriteMaterial({ map: punkt(), color: hdr('#8fd0ff', 3), blending: T.AdditiveBlending, transparent: true, depthWrite: false })); e.visible = false; e.renderOrder = 6; o.add(e); return e; }); this.r = r; }
  puls(s, kraft = 1) { this.p.forEach((e, i) => { const q = s - i * .012 * 6 / this.L * 1.2; e.visible = kraft > 0 && q > 0 && q < 1; if (!e.visible) return; this.k.getPointAt(q, e.position); e.scale.setScalar(this.r * (15 - i * 1.1) * kraft); e.material.opacity = 1 - i * .09; }); }
}
