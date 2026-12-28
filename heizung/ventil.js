// Thermostatventil, aufgeschnitten und stark vergrößert. Eigene Einheiten (rund 4 breit), Durchfluss von links nach rechts.
import * as T from '../saturn-v/lib/three.module.min.js';
import { dreher } from './buehne.js';
import { V, klemme, std, lack, tex, rund, halb, farbe, Wolke, glas, fach, zufall } from './formen.js';
import { soll, offen } from './physik.js';
const { PI, sin, cos, min, max } = Math, JE = .1, HUB = .2;                        // Ausdehnung je Grad, Hub des Ventils
export class Ventil {
  constructor(s, m) {
    const g = this.g = new T.Group(); s.add(g); this.m = m; const mess = std({ color: '#c9ced6', metalness: 1, roughness: .3 }), mg = std({ color: '#d6a35a', metalness: 1, roughness: .28 }), weiss = lack({ color: '#eef1f5', roughness: .3, clearcoat: .7, side: T.DoubleSide }), k = (w, h, d, mat, x, y, z = -.1, o = g) => m(rund(w, h, d, .04, .025), mat, x, y, z, o);
    // Gehäuse: Boden, Decke mit Loch für den Stift, Trennwand mit Ventilsitz, Rückwand
    k(4.2, .22, .9, mg, 0, -.51); for (const q of [-1, 1]) k(1.92, .22, .9, mg, q * 1.14, .51); k(4.2, 1.2, .12, std({ color: '#7d5f36', metalness: .8, roughness: .5 }), 0, 0, -.5); k(.14, .46, .8, mg, -.72, .21); k(.14, .46, .8, mg, .72, -.21); for (const q of [-1, 1]) k(.5, .12, .8, mg, q * .49, 0); for (const q of [-1, 1]) for (const y of [-1, 1]) k(.34, .2, 1.05, mess, q * 2.0, y * .62);
    for (const q of [-1, 1]) { k(.14, .7, .7, mg, q * .3, .92); k(.3, .16, .8, mess, q * .38, 1.27); }
    const b = this.wasser = lack({ color: '#ff5420', transparent: true, opacity: .42, roughness: .15, depthWrite: false }); this.w = [[4.2, .8, 0, 0]].map(([w, h, x, y]) => { const e = m(new T.PlaneGeometry(w, h), b, x, y, -.42, g); e.castShadow = false; return e; });
    this.pt = fach(new T.SphereGeometry(.05, 14, 10), this.pm = lack({ color: '#ffffff', roughness: .2, emissive: '#ff5420', emissiveIntensity: .9 }), 90, g); this.p = Array.from({ length: 90 }, (_, i) => [i / 90, zufall(), zufall()]);
    // Beweglicher Teil: Kegel, Stift, Feder
    const st = this.stift = new T.Group(); g.add(st); m(dreher([[0, 0], [.2, 0], [.27, .05], [.27, .13], [.2, .16], [0, .16]], 48), std({ color: '#1a1e25', roughness: .6 }), 0, 0, 0, st); m(new T.CylinderGeometry(.045, .045, 1.5, 24), mess, 0, .9, 0, st); m(dreher([[0, 0], [.17, 0], [.17, .06], [0, .06]], 32), mess, 0, 1.6, 0, st); this.feder = m(new T.BufferGeometry(), mess, 0, 0, 0, g); this.fH = -1;
    // Kopf: Kappe, Dose mit Flüssigkeit, Ziffernring
    const h = this.kopf = new T.Group(); h.position.y = 1.4; g.add(h); m(halb([[.62, 0], [.98, 0], [1.04, .06], [1.04, 2.5], [.9, 2.85], [.0, 3.0], [0, 2.9], [.84, 2.75], [.94, 2.45], [.94, .1], [.62, .1]], 72), weiss, 0, 0, 0, h); const gl = m(new T.LatheGeometry([[1.04, .4], [1.04, 2.5], [.9, 2.85], [0, 3]].map(q => new T.Vector2(...q)), 48, -PI / 2, PI), glas(.06), 0, 0, 0, h); gl.castShadow = false;
    const zi = tex(2048, 128, (c, w, hh) => { c.fillStyle = '#f1f4f7'; c.fillRect(0, 0, w, hh); c.fillStyle = '#18202e'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 104px "Barlow Condensed",sans-serif'; [1, 2, 3, 4, 5].forEach(i => { for (const q of [0, 1]) c.fillText(i, w * (q + (i - 3) * .1), hh / 2 + 6); }); }); this.ring = m(new T.CylinderGeometry(1.09, 1.09, .4, 96, 1, true), lack({ map: zi, roughness: .35, clearcoat: .6 }), 0, .2, 0, h); m(new T.ConeGeometry(.09, .16, 3).rotateZ(0), lack({ color: '#d8352c', roughness: .4 }), 0, -.12, 1.08, h);
    const d = this.dose = new T.Group(); h.add(d); m(new T.LatheGeometry([[0, 0], [.6, 0], [.64, -.04], [.64, -1.4], [.6, -1.4]].map(q => new T.Vector2(...q)), 64, PI / 2, PI), std({ color: '#cdd4dc', metalness: .9, roughness: .3, side: T.DoubleSide }), 0, 0, 0, d); const g2 = m(new T.CylinderGeometry(.64, .64, 1.4, 48, 1, true), glas(.1), 0, -.7, 0, d); g2.castShadow = false;
    this.fl = lack({ color: '#ff9a3c', roughness: .12, transparent: true, opacity: .72, emissive: '#c04a10', emissiveIntensity: .35 }); this.saft = m(new T.CylinderGeometry(.585, .585, 1, 56), this.fl, 0, 0, 0, d); this.kolben = m(dreher([[0, 0], [.58, 0], [.6, .02], [.6, .1], [.58, .12], [0, .12]], 56), mess, 0, 0, 0, d); this.luft = new Wolke(g, 60, .3); this.blasen = null;
  }
  // t: Temperatur im Zimmer, s: Stufe (auch dazwischen), v: Heizwasser, fluss: Strömung an
  stell(z, dt) {
    const { t, s, vor, tempo } = z, auf = offen(t, s), y = .07 + HUB * auf; this.auf = auf; this.stift.position.y = y; const oben = y + 1.66; if (Math.abs(y - this.fH) > .002) { this.fH = y; const n = 5, p = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * n * 2 * PI; p.push(V(.14 * cos(a), .66 + (y + 1.58 - .66) * i / 90, .14 * sin(a))); } this.feder.geometry.dispose(); this.feder.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(p), 180, .022, 8); }
    // Die Dose sitzt fest im Griff, der Griff verschiebt sie. Die Flüssigkeit darin drückt den Kolben nach unten. Er berührt den Stift erst kurz bevor das Ventil schließen soll
    const kante = oben + max(0, soll(s) - .5 - t) * JE - this.kopf.position.y, deckel = 1.6 + (s - 3) * .425, hoehe = deckel - kante - .13; this.dose.position.y = deckel; this.kolben.position.y = kante - deckel; this.saft.scale.y = hoehe; this.saft.position.y = -.01 - hoehe / 2;
    farbe(vor, this.wasser.color); this.pm.emissive.copy(this.wasser.color); this.ring.rotation.y = -(s - 3) * .1 * 2 * PI;
    const T4 = new T.Matrix4(); this.p.forEach((p, i) => { p[0] = (p[0] + dt * .16 * tempo * auf) % 1; const k = p[0], q = (p[1] - .5), r = (p[2] - .5) * .5; let x, Y; if (k < .4) { x = -2.1 + k / .4 * 1.75; Y = x < -.85 ? q * .6 : -.21 + q * .3; if (x > -1.2 && x < -.8) Y = Y; } else if (k < .5) { const a = (k - .4) / .1; x = -.35 + .35 * a + q * .1 * a; Y = -.21 + q * .3 * (1 - a) + .12 * a; } else if (k < .6) { const a = (k - .5) / .1, e = p[1] < .5 ? -1 : 1; x = q * .1 + (e * .0 + .33) * a * 1; Y = -.09 + (.12 + .12 * auf) * a; } else { const a = (k - .6) / .4; x = .33 + a * 1.77; Y = x < .85 ? .1 + .11 * min(1, a * 5) + q * .25 * min(1, a * 6) : q * .6; } if (auf < .03 && k > .42 && k < .62) x = 99; this.pt.setMatrixAt(i, T4.makeTranslation(x, Y, -.12 + r * .6)); }); this.pt.instanceMatrix.needsUpdate = true;
    // Zimmerluft streicht um den Kopf
    this.luft.lauf(dt, .2, (p, k, i, o) => { const w = klemme((t - 16) / 8), h = .5 * min(1, k * 5) * min(1, (1 - k) * 5); o[0] = (p[0] < .5 ? -1 : 1) * (1.25 + p[1] * .55); o[1] = 1.4 + k * 3; o[2] = (p[2] - .5) * 1.2; o[3] = h * (.25 + .9 * w); o[4] = h * (.5 - .05 * w); o[5] = h * (1 - .9 * w); });
  }
}
