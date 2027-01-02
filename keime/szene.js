// Drei Bilder: die runde Schale (1 Einheit = 10 mm), ein einzelnes Bakterium daraus (rund 1 µm, riesig vergrößert) und die lange Platte mit fünf Feldern.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, licht, bauer, dreher, einpassen, aufsBild, stoffe, punkt, leinwand } from './buehne.js';
import { Schale, Platte, zufall, RADIUS } from './wachstum.js';
const { sin, cos, min, max, abs, PI, sqrt, floor, hypot, random } = Math, RAD = PI / 180, V = (x, y, z) => new T.Vector3(x, y, z);
const klemm = (x, a, b) => max(a, min(b, x)), glatt = k => k * k * (3 - 2 * k), misch = (a, b, k) => a + (b - a) * k;
const phys = o => new T.MeshPhysicalMaterial(o);
export const STAMM = [[236, 228, 206], [140, 198, 226], [182, 160, 226], [232, 150, 172], [240, 212, 118]];      // Farbe je Zahl der Veränderungen

const R = 2.2, RI = R - .15;      // Bakterium: außen und innen an der Wand. 4,4 Einheiten sind 1 µm, die Wand ist also gut 30 nm dick, wie in Wirklichkeit

// Raue Oberfläche aus räumlichem Rauschen, auf der Grafikkarte gerechnet: fein gekörnt statt glatt wie Plastik
function rau(m, fein, stark, maske) {      // maske: nur wo Bakterien wachsen (heller, gelblicher Ton), der Nährboden dazwischen bleibt glatt
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vOrt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vOrt = position;');
    s.fragmentShader = `varying vec3 vOrt;uniform mat3 normalMatrix;
float hz(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ra(vec3 p){p+=40.;return .55*rz(p)+.3*rz(p*2.3)+.15*rz(p*5.1);}
` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n float raw=ra(vOrt*${fein.toFixed(1)}),dort=${maske ? 'smoothstep(.06,.4,diffuseColor.g)' : '1.'}; diffuseColor.rgb*=mix(1.,.62+.72*raw,dort*${maske ? '.2' : '1.'});`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n {vec3 q=vOrt*${fein.toFixed(1)};float h=.06;vec3 gr=vec3(ra(q+vec3(h,0,0)),ra(q+vec3(0,h,0)),ra(q+vec3(0,0,h)))-raw;gr=normalMatrix*gr/h;gr-=normal*dot(gr,normal);normal=normalize(normal-${stark.toFixed(2)}*dort*gr);}`);
  };
  m.customProgramCacheKey = () => 'rau' + fein + '/' + stark + !!maske; return m;
}

// Glas: von vorn fast unsichtbar, an den Kanten hell, wie in Wirklichkeit
function glas(kern = .05, kante = .8) {
  const m = phys({ color: '#dcebf2', roughness: .03, transparent: true, opacity: 1, envMapIntensity: 2.4, side: T.DoubleSide, depthWrite: false });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rn=1.-abs(dot(normalize(vViewPosition),normal));float gl=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));diffuseColor.a=clamp(${kern.toFixed(2)}+${kante.toFixed(2)}*rn*rn*rn+.35*smoothstep(.5,2.5,gl),0.,1.);\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'glas' + kern + '/' + kante; return m;
}

// Trennwand einer Hälfte, zugleich ihre spätere Rundung: bei e = 0 eine flache Scheibe mit Loch, bei e = 1 eine halbe Hohlkugel. Nur der Teil mit z < 0, dazu die Schnittflächen oben und unten.
class Kappe {
  constructor(z) {
    this.a = 30; this.r = 27; const n = (this.a + 1) * (this.r + 1), I = []; for (let L = 0; L < 2; L++) for (let i = 0; i < this.a; i++) for (let j = 0; j < this.r; j++) { const p = L * n + i * (this.r + 1) + j, q = p + this.r + 1; I.push(p, q, p + 1, q, q + 1, p + 1); }
    const reihe = this.r + 1; let o = 2 * n; for (const k of [0, 1]) { for (let j = 0; j < this.r; j++) { const p = o + 2 * j; I.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } o += 2 * reihe; } for (let i = 0; i < this.a; i++) { const p = o + 2 * i; I.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } o += 2 * (this.a + 1);
    this.flaeche = new T.BufferGeometry(); this.flaeche.setAttribute('position', new T.BufferAttribute(new Float32Array(o * 3), 3)); this.flaeche.setIndex(I); this.n = n;
    const H = []; for (const k of [0, 1]) for (let j = 0; j < this.r; j++) { const p = 2 * reihe * k + 2 * j; H.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } this.hautG = new T.BufferGeometry(); this.hautG.setAttribute('position', new T.BufferAttribute(new Float32Array(4 * reihe * 3), 3)); this.hautG.setIndex(H);
    this.zack = Array.from({ length: this.a + 1 }, () => z()); this.duenn = Array.from({ length: n }, () => z());
  }
  setze(e, loch, gift) {
    const p = this.flaeche.attributes.position, h = this.hautG.attributes.position, { a, r, n } = this, dicke = .085;
    const aus = q => -e * sqrt(max(0, R * R - q * q)), inn = (q, k) => q > RI ? 0 : max(aus(q), -e * sqrt(max(0, RI * RI - q * q)) + (1 - e) * dicke * (1 - gift * (.35 + .5 * this.duenn[k])));
    for (let i = 0, k = 0; i <= a; i++) { const w = PI * i / a, c = cos(w), s = -sin(w), L = max(0, loch - .5 * gift * (this.zack[i] - .35)); for (let j = 0; j <= r; j++, k++) { const u0 = min(1, j / (r - 7)), q = j <= r - 7 ? L + (RI - L) * u0 : R * sin(misch(Math.asin(RI / R), PI / 2, (j - r + 7) / 7)), y = q * c, z = q * s; p.setXYZ(k, aus(q), y, z); p.setXYZ(n + k, inn(q, k), y, z); if (i === 0 || i === a) { const u = i ? 1 : 0, o = 2 * n + u * 2 * (r + 1) + 2 * j; p.setXYZ(o, aus(q), y, .002); p.setXYZ(o + 1, inn(q, k), y, .002); const m = u * 2 * (r + 1) + 2 * j; h.setXYZ(m, inn(q, k), y, .005); h.setXYZ(m + 1, q > RI ? 0 : inn(q, k) + .035, y * (1 - .02 * e), .005); } if (j === 0) { const o = 2 * n + 4 * (r + 1) + 2 * i; p.setXYZ(o, aus(q), y, z); p.setXYZ(o + 1, inn(q, k), y, z); } } }
    p.needsUpdate = h.needsUpdate = true; this.flaeche.computeVertexNormals(); this.hautG.computeVertexNormals(); this.flaeche.computeBoundingSphere(); this.hautG.computeBoundingSphere();
  }
}
export class Szene {
  constructor(cv) {
    const r = this.r = zeichner(cv), s = this.s = new T.Scene(); licht(r, s); s.environmentIntensity = .75; s.backgroundIntensity = .12; this.st = stoffe();
    this.k = new T.PerspectiveCamera(30, 1, .2, 400); this.dreh = { a: 0, b: 0 }; this.lauf = []; this.zeit = 0; this.dunkel = 0;
    const tisch = new T.Mesh(new T.CircleGeometry(60, 64), phys({ color: '#35404b', roughness: .42, metalness: .15, clearcoat: .4, clearcoatRoughness: .35 })); tisch.rotation.x = -PI / 2; tisch.position.y = -.62; tisch.receiveShadow = true; s.add(tisch); this.tisch = tisch;
    this.baueSchale(); this.baueZelle(); this.bauePlatte(); this.zeige('schale');
    this.ziel = this.blick('schale'); this.nun = { ...this.ziel, m: this.ziel.m.clone() };
  }
  zeige(n) { this.ort = n; for (const q of ['schale', 'zelle', 'platte']) this['g_' + q].visible = q === n; this.tisch.visible = n !== 'zelle'; }

  // ---------- Runde Schale ----------
  baueSchale() {
    const g = this.g_schale = new T.Group(), m = bauer(g); this.s.add(g); const S = this.schale = new Schale(), n = S.n;
    const G = glas();
    m(dreher([[0, -.6], [4.66, -.6], [4.76, -.57], [4.8, -.48], [4.8, .5], [4.77, .57], [4.71, .58], [4.66, .54], [4.65, -.42], [4.6, -.5], [0, -.5]], 160), G).castShadow = false;
    for (const [r, y, d, o] of [[4.735, .575, .018, .6], [4.79, -.56, .03, .28]]) { const e = m(new T.TorusGeometry(r, d, 10, 200), new T.MeshBasicMaterial({ color: '#e9f4fa', transparent: true, opacity: o * .55, depthWrite: false })); e.rotation.x = PI / 2; e.position.y = y; e.castShadow = e.receiveShadow = false; }      // gerundete Kanten fangen das Licht
    m(dreher([[0, -.5], [4.58, -.5], [4.63, -.44], [4.64, .07], [4.6, .03], [4.5, .0]], 160), phys({ color: '#6e1014', roughness: .2, clearcoat: 1, emissive: '#2a0304', emissiveIntensity: .7 }));
    this.bild = new Uint8Array(n * n * 4).fill(255); this.tex = this.textur(this.bild, n, n);
    this.agar = new T.Mesh(new T.CircleGeometry(4.56, 128), this.naehr(this.tex)); this.agar.rotation.x = -PI / 2; this.agar.position.y = .005; this.agar.receiveShadow = true; g.add(this.agar);
    this.plaettchen = ['P', ''].map(t => { const e = m(dreher([[0, 0], [.31, 0], [.32, .015], [.32, .085], [.305, .1], [0, .1]], 48), phys({ color: '#f3f1ea', roughness: .85 })); const d = new T.Mesh(new T.CircleGeometry(.29, 40), phys({ roughness: .85, map: this.schrift(t) })); d.rotation.x = -PI / 2; d.position.y = .102; e.add(d); e.visible = false; return e; });
    const stab = this.stab = new T.Group(); const sm = bauer(stab); sm(new T.CylinderGeometry(.055, .055, 7, 16), phys({ color: '#f4f6fa', roughness: .35, clearcoat: .6 }), 0, 3.9, 0); const w = sm(new T.SphereGeometry(.2, 24, 18), phys({ color: '#ffffff', roughness: 1 }), 0, .38, 0); w.scale.set(1, 2.1, 1); stab.rotation.set(-.5, 0, -.65); stab.visible = false; g.add(stab);
    this.maleSchale();
  }
  textur(d, w, h) { const t = new T.DataTexture(d, w, h, T.RGBAFormat); t.colorSpace = T.SRGBColorSpace; t.magFilter = t.minFilter = T.LinearFilter; t.anisotropy = 8; t.generateMipmaps = false; t.needsUpdate = true; return t; }
  naehr(t) { return rau(phys({ map: t, bumpMap: t, bumpScale: 4.5, roughness: .3, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .9 }), 22, .05, true); }
  schrift(t) { const x = new T.CanvasTexture(leinwand(128, 128, g => { g.fillStyle = '#f3f1ea'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#1b2236'; g.font = '700 92px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 64, 70); })); x.colorSpace = T.SRGBColorSpace; return x; }
  maleSchale() {
    const S = this.schale, b = this.bild, n = S.n;
    for (let i = 0, o = 0; i < n * n; i++, o += 4) { const D = S.dicht, d = S.in[i] ? (2 * D[i] + D[i + 1] + D[i - 1] + D[i + n] + D[i - n]) / 6 : 0, e = S.eigen[i], k = d * d * (3 - 2 * d) * (.8 + .2 * e), f = S.nass[i] * .05, c = S.art[i] ? [240, 216, 160] : [233, 211, 163]; const q = 255 * f * max(0, 1 - k) * e; b[o] = min(255, 92 + (c[0] - 92) * k + q); b[o + 1] = min(255, 15 + (c[1] - 15) * k + q); b[o + 2] = min(255, 17 + (c[2] - 17) * k + q * 1.15); }
    this.tex.needsUpdate = true;
  }
  mm(p) { return V(p.x / 10, 0, p.y / 10); }
  stabAn(x, y, an = true) { this.stab.visible = an; if (an) this.stab.position.set(x / 10, 0, -y / 10); }
  lege(i, x, y) { const e = this.plaettchen[i]; e.visible = true; e.position.set(x / 10, 2, -y / 10); this.dann(.45, k => { e.position.y = 2 * (1 - k * k); }); }
  ohnePlaettchen() { for (const e of this.plaettchen) e.visible = false; }
  // Wo trifft der Finger den Nährboden? Ergebnis in mm oder null
  treffer(x, y) { const c = this.strahl ||= new T.Raycaster(); c.setFromCamera(new T.Vector2(x / this.w * 2 - 1, 1 - y / this.h * 2), this.k); const z = c.intersectObject(this.ort === 'platte' ? this.boden : this.agar)[0]; if (!z) return null; return this.ort === 'platte' ? { feld: klemm(floor(z.uv.y * 5), 0, 4) } : { x: (z.uv.x - .5) * 2 * RADIUS, y: (z.uv.y - .5) * 2 * RADIUS }; }

  // ---------- Ein einzelnes Bakterium ----------
  // Kugelbakterium wie im Elektronenmikroskop: dicke, raue Wand, aufgeschnitten bei z = 0. Innen dicht gepackt: Ribosomen (20 nm) und andere Eiweiße im richtigen Maßstab, in der Mitte das Erbgut. Die Trennwand wächst als Ring von außen nach innen, im Schnitt sieht man sie oben und unten.
  baueZelle() {
    const g = this.g_zelle = new T.Group(); this.s.add(g); const z = zufall(5), leib = this.leib = new T.Group(); g.add(leib);
    const wand = rau(phys({ color: '#c99a62', roughness: .62, clearcoat: .15, envMapIntensity: .7, side: T.DoubleSide }), 13, .3), schnitt = rau(phys({ color: '#efcf9c', roughness: .7, envMapIntensity: .6, side: T.DoubleSide }), 16, .3), neu = rau(phys({ color: '#8fe0c0', roughness: .6, envMapIntensity: .7, side: T.DoubleSide, emissive: '#12382c', emissiveIntensity: .8 }), 16, .3), haut = phys({ color: '#7d3f2e', roughness: .5, side: T.DoubleSide });
    this.wandStoff = wand;
    const viertel = r => { const q = new T.SphereGeometry(r, 48, 48, 0, PI, 0, PI); q.rotateY(PI); return q; };            // halbe Kugel mit z < 0
    const halbX = q => { const o = q.toNonIndexed(), a = o.attributes.position, b = o.attributes.normal, P = [], N = []; for (let k = 0; k < a.count; k += 3) if ((a.getX(k) + a.getX(k + 1) + a.getX(k + 2)) > 0) for (let m = 0; m < 3; m++) { P.push(max(0, a.getX(k + m)), a.getY(k + m), a.getZ(k + m)); N.push(b.getX(k + m), b.getY(k + m), b.getZ(k + m)); } const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); e.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return e; };
    const gA = halbX(viertel(R)), gI = halbX(viertel(RI)), gS = new T.RingGeometry(RI, R, 72, 1, -PI / 2, PI), gH = new T.RingGeometry(RI - .045, RI, 72, 1, -PI / 2, PI);
    const N = 3900, GR = 2100, kugel = new T.IcosahedronGeometry(1, 1), eiweiss = rau(phys({ color: '#fff', roughness: .6, envMapIntensity: .55 }), 20, .2);
    this.haelften = [1, -1].map(v => {
      const h = new T.Group(); leib.add(h); const d = new T.Group(); d.scale.x = v; h.add(d);      // gespiegelt, außen ist im eigenen Maß immer x > 0
      const dazu = (q, m) => { const e = new T.Mesh(q, m); e.castShadow = e.receiveShadow = true; d.add(e); return e; };
      dazu(gA, wand); dazu(gI, haut); dazu(gS, schnitt); dazu(gH, haut).position.z = .004;
      const kappe = new Kappe(z), K = [dazu(kappe.flaeche, neu), dazu(kappe.hautG, haut)];
      // Inhalt: Ort als (Anteil t zwischen Trennwand und Außenwand, y, z). So bleibt die Zelle voll, auch wenn sie rund wird.
      const ort = new Float32Array(N * 4), im = [new T.InstancedMesh(kugel, eiweiss, GR), new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), eiweiss, N - GR)], f = new T.Color(); for (const e of im) { e.frustumCulled = false; e.receiveShadow = true; d.add(e); }
      for (let k = 0; k < N; k++) { const gross = k < GR, a = z() * 2 * PI, q = (RI - .1) * sqrt(z()), y = q * cos(a), tief = -.02 - .42 * z() * z(); ort.set([z(), y, tief, gross ? .05 * (.9 + .25 * z()) : .022 + .016 * z()], k * 4); f.set(gross ? ['#6f93a8', '#5f86a0', '#7fa1ad', '#58788f'][z() * 4 | 0] : ['#c58d74', '#a9b38a', '#8d7fa8', '#d0a98c', '#6c8f8a'][z() * 5 | 0]); im[gross ? 0 : 1].setColorAt(gross ? k : k - GR, f.multiplyScalar(.75 + .35 * z())); }
      const grund = dazu(new T.CircleGeometry(1, 64), phys({ color: '#2c3d47', roughness: .9, side: T.DoubleSide })); grund.castShadow = false;
      // Erbgut: ein langer, dicht geknäuelter Faden
      const erb = new T.Group(); d.add(erb); for (let n = 0; n < 4; n++) { const B = []; let a = z() * 6, q = .5; for (let k = 0; k < 150; k++) { a += (z() - .5) * 2.6; q = klemm(q + (z() - .5) * .7, .05, 1); const l = q * (.9 + .1 * sin(3 * a + 1) + .09 * sin(5 * a)); B.push(V(.5 * l * cos(a) + .08 * sin(a * 2), 1.02 * l * sin(a), -.06 + .12 * z())); } const e = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(B, true), 1500, .0095, 4, true), phys({ color: ['#cdb4ea', '#a98bd0', '#e6d8f8', '#b79ad8'][n], roughness: .6, emissive: '#22123a', emissiveIntensity: .6 })); e.receiveShadow = true; erb.add(e); }
      return { v, h, kappe, K, im, ort, erb, grund, GR, weg: Array.from({ length: N }, () => [z(), z(), z() + z() - 1, z(), z()]) };
    });
    // Die vordere Hälfte: am Anfang zu, dann wird sie durchsichtig
    const vorn = this.vorn = new T.Mesh(new T.SphereGeometry(R * 1.001, 72, 48, 0, PI), rau(phys({ color: '#c99a62', roughness: .62, clearcoat: .15, envMapIntensity: .7, transparent: true }), 13, .3)); leib.add(vorn);
    // Nachbarn: Diese Bakterien leben in Trauben
    for (const [x, y, t, q] of [[-3.3, 1.9, -5.2, 1], [.6, 3.4, -5.6, .96], [3.9, 1.1, -5.4, 1.03], [1.2, -1.2, -5.9, 1], [-2.9, -2.2, -6, .97], [-6.6, -.4, -7.8, 1], [5.8, 4.4, -8.6, 1], [-4.6, 5.3, -8.8, 1.02], [6.9, -2.3, -8.4, .98]]) { const e = new T.Mesh(new T.SphereGeometry(R * q, 56, 40), wand); e.position.set(x, y, t); e.rotation.set(x, y, t); e.receiveShadow = true; g.add(e); }
    // Bautrupps: Eiweiße, die neue Wand anbauen. Sie sitzen am inneren Rand der wachsenden Trennwand.
    const tm = this.truppStoff = rau(phys({ color: '#ff6a3c', roughness: .5, clearcoat: .4 }), 18, .25);
    this.trupp = [0, PI, -.6, -1.2, -1.95, -2.6, -.28, -2.9].map((w, k) => { const e = new T.Group(); e.userData.w = w; for (let n = 0; n < 7; n++) { const q = new T.Mesh(new T.SphereGeometry(.055 + .03 * z(), 14, 10), tm); q.position.set((z() - .5) * .17, (z() - .5) * .12, (z() - .5) * .12); q.castShadow = true; e.add(q); } g.add(e); return e; });
    // Penicillin: stark vergrößert gezeichnet, in Wirklichkeit noch viel kleiner als ein Ribosom
    const pm = phys({ color: '#63e4ff', roughness: .3, clearcoat: .8, emissive: '#0c6f8c', emissiveIntensity: 1.1 }), pg = new T.IcosahedronGeometry(.05, 0); this.gift = Array.from({ length: 90 }, (_, i) => { const e = new T.Group(); for (const [x, y] of [[0, 0], [.07, .02], [.12, -.05]]) { const q = new T.Mesh(pg, pm); q.position.set(x, y, 0); e.add(q); } const a = z() * 2 * PI, d = 4.6 + 3 * z(), b = z() * 2 * PI, c = 2.5 + 2.2 * z(); e.userData = { von: V(d * 1.3 * cos(a), d * sin(a), 1.2 * z()), ruhe: V(c * cos(b) * 1.2, c * sin(b), .1 + 1.3 * z()), ph: z() * 6 }; e.visible = false; g.add(e); return e; });
    // Ein Stück einer menschlichen Zelle im gleichen Maßstab: rund 15-mal so breit, weiche, faltige Hülle, keine Wand
    const M = this.mensch = new T.Group(); M.position.set(0, -41.5, -12); M.visible = false; g.add(M); const hg = new T.SphereGeometry(33, 200, 220, 0, 2 * PI, 0, PI * .42), hp = hg.attributes.position; for (let i = 0; i < hp.count; i++) { const p = V().fromBufferAttribute(hp, i), w = .55 * sin(p.x * .42 + 1) * sin(p.z * .37) + .34 * abs(sin(p.x * .8 + 1.7 * sin(p.z * .5))) + .2 * sin(p.x * 1.9 + p.y) * sin(p.z * 1.7 + 2); p.multiplyScalar(1 + w / 33); hp.setXYZ(i, p.x, p.y, p.z); } hg.computeVertexNormals();
    M.add(new T.Mesh(hg, rau(phys({ color: '#c9727a', roughness: .5, clearcoat: .35, clearcoatRoughness: .5, sheen: .7, sheenColor: '#ffb9ae', envMapIntensity: .7 }), 3.2, .55)));
    this.offen = 0; this.zelle = { bau: 0, teil: 0, gift: 0, riss: 0 }; this.stelleZelle();
  }
  // bau: wie weit die Trennwand ist, teil: wie weit sich die Hälften gelöst haben, gift: Penicillin da, riss: aufgeplatzt (alles 0 bis 1)
  stelleZelle() {
    const { bau, teil, gift, riss } = this.zelle, t = this.zeit, e = glatt(teil), q = glatt(riss), loch = RI * (1 - bau), schluessel = [bau, teil, gift, riss].join(), M = this.mat ||= new T.Matrix4();
    this.vorn.visible = this.offen < 1; this.vorn.material.opacity = 1 - glatt(this.offen); this.vorn.material.depthWrite = this.offen < .05;
    if (schluessel !== this.gestellt) {
      this.gestellt = schluessel; const X = y => sqrt(max(0, RI * RI - y * y));
      for (const H of this.haelften) {
        H.h.position.set(H.v * (e * (R + .03) + q * .2), -q * .2, 0); H.h.rotation.z = -H.v * q * .36; H.kappe.setze(e, loch, gift);
        H.erb.position.x = misch(1.02, 0, e); H.erb.position.y = -q * .3; H.erb.scale.setScalar(1 - .25 * q);
        H.grund.position.set(0, 0, -.44); H.grund.scale.set(RI, RI, 1); H.grund.visible = e > .98; const s = .09 * (1 - e);
        for (let k = 0, o = H.ort; k < H.weg.length; k++) {
          const T_ = o[k * 4], y = o[k * 4 + 1], z = o[k * 4 + 2], r = o[k * 4 + 3], x0 = X(hypot(y, z)) - r - .03; let x = -e * x0 + T_ * (1 + e) * x0; if (e < .02 || bau > .99) { const innen = -e * x0 + s + r; if (abs(y) > loch - .1 && x < innen) x = innen + (x0 - innen) * T_ * .3; }
          const w = H.weg[k], f = riss > 0 && w[0] < .78 ? klemm((riss - .08 - w[1] * .6) / .32, 0, 1) : 0, a = w[2] * 1.25, weit = f * f * (.25 + 3.1 * w[3] * sqrt(w[3])), durch = glatt(min(1, f * 1.5));      // quillt durch den Riss nach oben heraus und verteilt sich
          M.makeScale(r, r, r); M.setPosition(misch(x, .1 * w[2], durch) + weit * sin(a) + .16 * f * sin(weit * 4 + w[4] * 6), misch(y, misch(y, RI, .55 + .4 * w[4]), durch) + weit * cos(a) * .85, z + weit * (w[4] - .35) * .9); H.im[k < H.GR ? 0 : 1].setMatrixAt(k < H.GR ? k : k - H.GR, M);
        } for (const e of H.im) e.instanceMatrix.needsUpdate = true;
      }
    }
    const blockiert = this.fest; this.truppStoff.color.set(blockiert ? '#80685e' : '#ff6a3c');
    this.trupp.forEach((b, k) => { const w = b.userData.w + (blockiert || k < 2 ? 0 : .09 * sin(t * .9 + k * 2)), r = max(.05, loch - .06 + (blockiert ? 0 : .02 * sin(t * 5 + k))); b.visible = bau < .97 && riss < .3; b.position.set(0, r * cos(w), -abs(r * sin(w)) * 1 + .07); b.rotation.x = w; });
    this.gift.forEach((p, k) => { const u = p.userData; p.visible = this.giftDa > 0; if (!p.visible) return; const n = this.trupp.length * 2, an = k < n && bau < .97 && riss < .3, a = glatt(klemm(this.giftDa * 1.4 - (k % 11) * .035, 0, 1)), z = an ? this.trupp[k >> 1].position.clone().add(V(k % 2 ? .1 : -.14, 0, .1)) : u.ruhe; p.position.lerpVectors(u.von, z, a); if (!an) { p.position.x += .15 * sin(t * .7 + u.ph); p.position.y += .15 * sin(t * .9 + u.ph * 2); } p.rotation.set(t * .3 + u.ph, t * .4, u.ph); });
  }

  // ---------- Lange Platte ----------
  bauePlatte() {
    const g = this.g_platte = new T.Group(), m = bauer(g); this.s.add(g); const P = this.platte = new Platte(); this.B = 5.6; this.L = 11.2;
    const G = glas(.1, .6), b = this.B / 2, l = this.L / 2, kante = new T.MeshBasicMaterial({ color: '#e3f1f8', transparent: true, opacity: .42, depthWrite: false });
    for (const [w, h, d, x, z] of [[.16, .8, this.L + .32, b + .08, 0], [.16, .8, this.L + .32, -b - .08, 0], [this.B, .8, .16, 0, l + .08], [this.B, .8, .16, 0, -l - .08]]) { m(new T.BoxGeometry(w, h, d), G, x, -.2, z).castShadow = false; for (const q of [-1, 1]) { const quer = w > d, e = m(new T.BoxGeometry(quer ? w : .022, .022, quer ? .022 : d), kante, x + (quer ? 0 : q * .07), .2, z + (quer ? q * .07 : 0)); e.castShadow = e.receiveShadow = false; } }
    // Größenvergleich: eine gewöhnliche Schale, 9 cm, neben der 120 cm langen Platte
    const klein = this.klein = new T.Group(); klein.position.set(b + .68, -.5, l - 2.4); g.add(klein); const k = bauer(klein); k(dreher([[0, 0], [.41, 0], [.41, .09], [0, .09]], 64), phys({ color: '#8f1a1d', roughness: .25, clearcoat: 1 })); k(dreher([[0, -.02], [.44, -.02], [.45, .13], [.43, .13], [.425, .0]], 64), G).castShadow = false; const kr = k(new T.TorusGeometry(.44, .009, 8, 80), kante, 0, .13, 0); kr.rotation.x = PI / 2; kr.castShadow = false;
    m(new T.BoxGeometry(this.B, .5, this.L), phys({ color: '#0b0d12', roughness: .25, clearcoat: .8 }), 0, -.27, 0);
    this.bild2 = new Uint8Array(P.w * P.h * 4).fill(255); this.tex2 = this.textur(this.bild2, P.w, P.h);
    this.boden = new T.Mesh(new T.PlaneGeometry(this.B, this.L), this.naehr(this.tex2)); this.boden.material.bumpScale = 1.6; this.boden.rotation.x = -PI / 2; this.boden.position.y = -.01; this.boden.receiveShadow = true; g.add(this.boden);
    for (let i = 1; i < 5; i++) { const s = new T.Mesh(new T.PlaneGeometry(this.B, .035), new T.MeshBasicMaterial({ color: '#5d78bd', transparent: true, opacity: .75 })); s.rotation.x = -PI / 2; s.position.set(0, .006, l - i * this.L / 5); g.add(s); }
    this.ring = new T.Mesh(new T.RingGeometry(.42, .5, 48), new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthTest: false })); this.ring.rotation.x = -PI / 2; this.ring.visible = false; g.add(this.ring);
    const z = zufall(3); this.korn = Float32Array.from(P.was, () => .9 + .1 * z()); this.malePlatte();
  }
  malePlatte() {
    const P = this.platte, b = this.bild2; for (let i = 0, o = 0; i < P.was.length; i++, o += 4) { const s = P.was[i]; if (s < 0) { const j = i / P.w | 0, f = P.felder[P.feld(j)], h = [0, 9, 17, 25, 34][[0, 3, 30, 300, 3000].indexOf(f)]; b[o] = 17 + h * .55; b[o + 1] = 20 + h * .45; b[o + 2] = 28 + h * 1.5; continue; } const c = STAMM[s], v = P.stamm[i], k = klemm((P.t - P.alter[i]) / 40, .35, 1) * (.72 + .28 * ((v * 37 % 11) / 11)) * this.korn[i]; b[o] = c[0] * k; b[o + 1] = c[1] * k; b[o + 2] = c[2] * k; } this.tex2.needsUpdate = true;
  }
  ortPlatte(k, j) { const P = this.platte; return V((k / P.w - .5) * this.B, .03, (.5 - j / P.h) * this.L); }
  markiere(e) { if (!e) { this.ring.visible = false; return; } this.ring.position.copy(this.ortPlatte(e.k, e.j)); this.ring.visible = true; }

  // ---------- Kamera ----------
  blick(n) {
    const quer = this.w > this.h;
    return { schale: { m: V(0, -.1, 0), b: 10.2, h: 8.6, a: 0, n: 56 }, hof: { m: this.hofOrt || V(-1.4, 0, 0), b: 4.4, h: 3.6, a: 0, n: 58 }, zelle: { m: V(0, 0, 0), b: 5.2, h: 5.2, a: 16, n: 8 }, zwei: { m: V(0, 0, 0), b: 9.4, h: 6, a: 12, n: 9 }, riss: { m: V(0, .7, 0), b: 6.4, h: 7, a: 12, n: 8 }, mensch: { m: V(0, -4.5, 0), b: 17, h: 19, a: 14, n: 12 }, platte: quer ? { m: V(0, -.1, 0), b: 12.4, h: 6, a: 0, n: 58 } : { m: V(0, -.1, .1), b: 7.4, h: 10.6, a: 0, n: 62 } }[n];
  }
  schau(n, hart) { this.blickName = n; this.ziel = this.blick(n); if (hart) this.nun = { ...this.ziel, m: this.ziel.m.clone() }; this.dreh = { a: 0, b: 0 }; }
  // Weiche Blende, in der Bildschleife gerechnet, damit sie auch bei „Bewegung reduzieren“ läuft
  blende(f) { this.dann(.45, k => { this.dunkel = glatt(k); }, () => { f(); this.dann(.55, k => { this.dunkel = 1 - glatt(k); }); }); }
  dann(d, f, fertig) { const l = { t: 0, d, f, fertig }; this.lauf.push(l); return l; }
  leer() { this.lauf.length = 0; this.dunkel = 0; }
  groesse(w, h, frei) { this.w = w; this.h = h; this.frei = frei; if (this.blickName) this.ziel = this.blick(this.blickName); this.g_platte.rotation.y = w > h ? -PI / 2 : 0; }
  schritt(dt) {
    this.zeit += dt; for (const l of this.lauf.slice()) { if (!this.lauf.includes(l)) continue; l.t += dt; const k = min(1, l.t / l.d); l.f(k); if (k >= 1) { this.lauf.splice(this.lauf.indexOf(l), 1); l.fertig?.(); } }
    const z = this.ziel, n = this.nun, s = min(1, dt * 2.4); n.m.lerp(z.m, s); for (const q of ['b', 'h', 'a', 'n']) n[q] = misch(n[q], z[q], s);
    if (this.ort === 'zelle') { if (!this.fest) this.laufweg = (this.laufweg || 0) + dt * .5; this.stelleZelle(); }
    if (this.ring.visible) { const k = this.zeit * 1.1 % 1; this.ring.scale.setScalar(.8 + .7 * k); this.ring.material.opacity = 1 - k; }
  }
  male() {
    if (!this.w) return; const p = min(2, devicePixelRatio), c = this.r.domElement; if (c.width !== floor(this.w * p) || c.height !== floor(this.h * p)) { this.r.setPixelRatio(p); this.r.setSize(this.w, this.h, false); }
    const n = this.nun, e = einpassen({ w: this.w, h: this.h, frei: this.frei, mitte: n.m, breite: n.b, hoehe: n.h, a: (n.a) * RAD + this.dreh.a, b: klemm(n.n * RAD + this.dreh.b, 3 * RAD, 88 * RAD) });
    this.k.aspect = this.w / this.h; this.k.position.copy(e.ort); this.k.lookAt(n.m); this.k.setViewOffset(this.w, this.h, -e.x, -e.y, this.w, this.h); this.k.updateProjectionMatrix(); this.r.toneMappingExposure = 1.02 * (1 - this.dunkel); this.r.render(this.s, this.k);
  }
  aufs(p, gruppe) { return aufsBild(gruppe ? gruppe.localToWorld(p.clone()) : p, this.k, this.w, this.h); }
}
