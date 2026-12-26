// Freie Kamera: geht überall hin, vom Triebwerk bis 24 Kilometer weit weg und 12 Kilometer hoch.
// Zwei Punkte im Raum beschreiben sie ganz: E = Auge, T = Punkt, um den der Finger dreht (anfangs die Rakete).
// Ein Finger dreht (drehen), zwei Finger verschieben (schieben) und gehen näher oder weiter (zoomen), „Umsehen“ dreht nur den Kopf.
// Was der Finger einstellt, bleibt stehen (halt), auch wenn die Rakete steigt. Nur auf Wunsch geht der Blick mit ihr mit („Zur Rakete“: folgt) oder die ganze Kamera („Mitfliegen“: fly).
// Fest sind allein Boden, Startplattform, Rakete und die Montagehalle; dort gleitet das Auge entlang, statt stehen zu bleiben.
import * as THREE from 'three';
import {HALLEN} from './weite.js';

const V3 = THREE.Vector3, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const STEIL = 1.545;                                      // 88,5°: genau senkrecht gäbe es kein Oben mehr im Bild
export const WEIT = 24000, HOCH_MAX = 12000, NAH = 6;      // größte Entfernung und Höhe in m; NAH: näher als das schiebt Zoomen den Drehpunkt vor sich her
const RAND = 3;                                           // Abstand zu den Wänden der Montagehalle
const RUMPF = [[-1.5, 8.2], [5, 8.2], [10, 6], [67, 6], [73, 4.3], [84, 4.3], [89, 3], [103, 1.6], [110, 1.2]];      // Höhe über den Düsen, Abstand von der Achse
const rumpf = y => { if (y < RUMPF[0][0] || y > 110) return 0; for (let i = 1; i < RUMPF.length; i++) if (y <= RUMPF[i][0]) { const [a, p] = RUMPF[i - 1], [b, q] = RUMPF[i]; return p + (q - p) * (y - a) / (b - a); } return 0; };

export class Frei {
  // boden(x, z) = Höhe des Geländes, DECK = Umriss der Startplattform
  constructor({boden, DECK}) {
    Object.assign(this, {boden, DECK, E: new V3(), T: new V3(0, 30, 0), rp: new V3(0, -1.5, 0), gier: 0, heb: 0, tele: 1, fly: false, folgt: true, um: false, alt: null, quer: 1, H: 700, aspekt: .5});
    this.ax = new V3(0, 1, 0); this.dr = new V3(1, 0, 0); this.wi = 0; this.r1 = new V3(); this.r2 = new V3();
    this.eW = new V3(); this.tW = new V3(); this.vor = new V3(); this.re = new V3(); this.ob = new V3(); this.q = new V3();
    this.standort({a: -1.15, d: 330, y: 62, yl: 44});
  }
  // Ort und Längsachse der Rakete. Im Flug neigt sie sich, bei T+60 s um 30°: Was an ihr festgemacht ist, neigt sich mit
  rakete(rp, ax) { this.rp.copy(rp); this.ax.copy(ax); this.wi = Math.acos(cl(ax.y, -1, 1)); const l = Math.hypot(ax.x, ax.z); if (l > 1e-6) this.dr.set(ax.z / l, 0, -ax.x / l); else this.wi = 0; }
  // Zwischen „fest an der senkrecht gedachten Rakete“ (E, T) und dem Raum: drehen um dr. Wer weiter als 600 m weg mitfliegt, wird nicht mitgeschwenkt
  mit(v) { return v.applyAxisAngle(this.dr, this.wi * (1 - ss(150, 600, v.length()))).add(this.rp); }
  ohne(v) { v.sub(this.rp); return v.applyAxisAngle(this.dr, -this.wi * (1 - ss(150, 600, v.length()))); }
  hoehe(p) { return this.r1.subVectors(p, this.rp).dot(this.ax); }      // Höhe über den Düsen, längs der Achse gemessen
  aufDeck(x, z) { const D = this.DECK; return x > D.x0 - 1.5 && x < D.x1 + 1.5 && Math.abs(z) < D.z + 1.5; }
  // Tiefste erlaubte Augenhöhe an einer Stelle. Über und unter der Startplattform gibt es zwei Stockwerke.
  tief(x, y, z) { return this.aufDeck(x, z) ? (y < -4 ? -12.6 : 1.3) : this.boden(x, z) + 1.7; }
  // Schiebt einen Ort aus allem Festen heraus
  raus(p) {
    if (this.aufDeck(p.x, p.z) && p.y < -4) p.y = Math.min(p.y, -9.2);
    p.y = Math.max(p.y, this.tief(p.x, p.y, p.z));
    const h = this.hoehe(p), R = rumpf(h), q = this.r1.addScaledVector(this.ax, -h), r = q.length();      // q: Abstand quer zur Achse
    if (r < R) { if (r < .01) q.set(this.ax.y, -this.ax.x, 0).normalize(); else q.divideScalar(r); p.addScaledVector(q, R - Math.min(r, R)); }
    for (const k of HALLEN) {
      const vx = p.x - k.x, vz = p.z - k.z, bx = k.bx + RAND, bz = k.bz + RAND, o = p.y - this.boden(p.x, p.z) - k.h - RAND;
      if (Math.abs(vx) >= bx || Math.abs(vz) >= bz || o >= 0) continue;
      if (o > -Math.min(30, k.h / 2)) p.y -= o; else if (bx - Math.abs(vx) < bz - Math.abs(vz)) p.x = k.x + Math.sign(vx || 1) * bx; else p.z = k.z + Math.sign(vz || 1) * bz;
    }
    const w = Math.hypot(p.x, p.z); if (w > WEIT) { p.x *= WEIT / w; p.z *= WEIT / w; }
    p.y = Math.min(p.y, HOCH_MAX);
    return p;
  }
  // Auge und Drehpunkt im Raum (bei „Mitfliegen“ und solange der Blick der Rakete folgt, sind sie an der Rakete festgemacht)
  welt() {
    this.eW.copy(this.E); if (this.fly) this.mit(this.eW);
    this.tW.copy(this.T); if (this.fly || this.folgt) this.mit(this.tW);
  }
  merke() { this.E.copy(this.eW); if (this.fly) this.ohne(this.E); this.T.copy(this.tW); if (this.fly || this.folgt) this.ohne(this.T); }
  // Blickrichtung mit Kopfdrehung: vor, rechts, oben
  achsen() {
    const v = this.vor.subVectors(this.tW, this.eW), r = Math.max(v.length(), 1e-3); v.divideScalar(r);
    const a = Math.atan2(v.z, v.x) + this.gier, e = cl(Math.asin(cl(v.y, -1, 1)) + this.heb, -STEIL, STEIL);
    v.set(Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a));
    this.re.set(-Math.sin(a), 0, Math.cos(a)); this.ob.crossVectors(this.re, v);
    return r;
  }
  // Bildwinkel (Tangens des halben): nah wie mit bloßem Auge, weiter weg etwas enger. Man sieht beim Hinausgehen immer mehr,
  // die Rakete wird aber langsamer klein als der Abstand wächst. tele: Fernrohr aus der übernommenen Kamera
  static linse(r) { return Math.tan(.52) * Math.pow(Math.min(1, 75 / r), .35) * Math.pow(Math.max(1, r / 5000), .2); }
  tan(r) { return Frei.linse(r) * this.tele; }
  // Schreibt Auge und Blickpunkt für dieses Bild, liefert den Bildwinkel in Grad
  stand(eye, tgt) {
    this.welt(); this.raus(this.eW); const r = this.achsen();
    eye.copy(this.eW); tgt.copy(this.eW).addScaledVector(this.vor, r);
    return 2 * Math.atan(this.tan(r)) * 57.2958;
  }
  // Übernimmt den Blick einer anderen Kamera, ohne dass das Bild springt. f = deren Bildwinkel in Grad
  uebernimm(eye, tgt, f, fly) {
    this.fly = fly; this.folgt = true; this.gier = this.heb = 0; this.eW.copy(eye); this.tW.copy(tgt); this.merke();
    this.tele = cl(Math.tan(f / 114.592) / Frei.linse(eye.distanceTo(tgt)), .08, 6);      // Kameras, deren Blick der fernen Rakete folgt, behalten ihren weiten Bildwinkel („Turmspitze“ bis zum Fünffachen)
    if (this.um) this.kopf();
  }
  // Standort über Richtung a, waagrechten Abstand d, Höhe y und Blickhöhe yl an der Rakete
  standort({a, d, y, yl, fly = false}) {
    this.fly = fly; this.folgt = true; this.gier = this.heb = 0; this.tele = 1;
    this.eW.set(Math.cos(a) * d, y, Math.sin(a) * d); if (fly) this.eW.add(this.rp); else { this.eW.x += this.rp.x; this.eW.z += this.rp.z; }
    this.raus(this.eW); this.tW.copy(this.rp).addScaledVector(this.ax, yl); this.merke(); if (this.um) this.kopf();
  }
  get lage() { const E = this.E, m = this.fly ? 0 : 1; const x = E.x - m * this.rp.x, z = E.z - m * this.rp.z; return {a: Math.atan2(z, x), d: Math.hypot(x, z), y: E.y}; }
  setFly(v) { this.welt(); this.fly = v; if (!v) this.folgt = false; this.merke(); }      // ausgestiegen: Die Kamera bleibt stehen, wo sie gerade ist
  // Ab jetzt steht der Blick still (mit „Mitfliegen“: gegenüber der Rakete), Ort und Richtung bleiben, wie sie gerade sind
  halt() { if (this.folgt) { this.welt(); this.folgt = false; this.merke(); } }
  // Zurück zur Rakete schauen, von da aus, wo man gerade ist
  zurRakete() {
    this.welt(); this.raus(this.eW); this.folgt = true; this.gier = this.heb = 0; const d = Math.hypot(this.eW.x - this.rp.x, this.eW.z - this.rp.z);
    this.tW.copy(this.rp).addScaledVector(this.ax, THREE.MathUtils.lerp(cl(this.hoehe(this.eW), 3, 100), 45, ss(20, 160, d))); this.merke(); this.tele = Math.max(this.tele, .35);
    if (this.um) this.kopf();
  }
  // „Umsehen“ an und aus: Danach schaut man wieder dorthin, wohin man vorher geschaut hat, zur Rakete auch dann, wenn sie inzwischen fliegt
  kopf() { this.alt = {heb: this.heb, folgt: this.folgt, T: this.T.clone(), E: this.E.clone(), fly: this.fly}; }
  setUm(v) {
    if (v === this.um) return; this.um = v; if (v) return this.kopf(); const a = this.alt; if (!a) return;
    this.welt(); this.gier = 0; this.heb = a.fly === this.fly && this.E.distanceTo(a.E) < 1 ? a.heb : 0;
    if (a.folgt) { this.folgt = true; this.tW.copy(a.T); this.mit(this.tW); }
    this.merke(); this.alt = null;
  }

  // ---- Gesten. dx, dy in Bildpunkten, H = Bildhöhe, quer = Verbreiterung des Bildwinkels im Hochformat ----
  // Um den Drehpunkt kreisen: waagrecht herum, senkrecht von ganz unten bis genau darüber.
  drehen(dx, dy) {
    if (this.um) return this.umsehen(dx, dy);
    this.halt(); this.welt(); if (this.gier) this.mitte();
    const {eW, tW, q} = this; this.raus(eW);
    q.subVectors(eW, tW); const r = Math.max(q.length(), .5); let el = Math.asin(cl(q.y / r, -1, 1)); const a = Math.atan2(q.z, q.x) + dx * .0075;
    let de = dy * .0058;
    if (this.heb > 0 && de > 0) { const u = Math.min(this.heb, de); this.heb -= u; de -= u; }
    if (this.heb < 0 && de < 0) { const u = Math.max(this.heb, de); this.heb -= u; de -= u; }
    const soll = cl(el + de, -STEIL, STEIL), ort = e => eW.set(tW.x + r * Math.cos(e) * Math.cos(a), tW.y + r * Math.sin(e), tW.z + r * Math.cos(e) * Math.sin(a));
    ort(soll); el = soll;
    // Am Boden geht es nicht tiefer: Dann hebt sich der Blick, wie wenn man den Kopf in den Nacken legt
    if (eW.y < this.tief(eW.x, eW.y, eW.z)) {
      for (let i = 0; i < 4; i++) { el = Math.asin(cl((this.tief(eW.x, eW.y, eW.z) - tW.y) / r, -1, 1)); ort(el); }
      this.heb = cl(this.heb + Math.max(0, el - soll), 0, Math.max(0, STEIL + el));
    }
    this.raus(eW); this.merke();
  }
  // Kopf drehen, der Standort bleibt
  umsehen(dx, dy) {
    this.halt(); this.welt(); const r = this.achsen(), k = 2 * this.tan(r) * this.quer / this.H, v = this.q.subVectors(this.tW, this.eW), e = Math.asin(cl(v.y / Math.max(v.length(), 1e-3), -1, 1));
    this.gier = THREE.MathUtils.euclideanModulo(this.gier - dx * k / Math.max(.25, Math.cos(e + this.heb)) + Math.PI, 2 * Math.PI) - Math.PI;
    this.heb = cl(this.heb + dy * k, -STEIL - e, STEIL - e);
  }
  // Den Drehpunkt dorthin legen, wohin man gerade schaut
  mitte() { const r = this.achsen(); this.tW.copy(this.eW).addScaledVector(this.vor, r); this.gier = this.heb = 0; }
  // Bild mit zwei Fingern verschieben: Was in der Entfernung des Drehpunkts liegt, bleibt unter den Fingern
  schieben(dx, dy) {
    this.halt(); this.welt(); const r = this.achsen(), s = 2 * r * this.tan(r) * this.quer / this.H, v = this.q.set(0, 0, 0).addScaledVector(this.re, -dx * s).addScaledVector(this.ob, dy * s);
    this.eW.add(v); this.tW.add(v); this.fest(); this.merke();
  }
  // Näher (k < 1) oder weiter weg (k > 1); mx, my = Ort der Finger gegen die Bildmitte: In der Nähe und abseits der Rakete geht es darauf zu
  zoomen(k, mx = 0, my = 0) {
    this.halt(); this.welt(); const da = this.imBild(); if (this.gier || this.heb < 0) this.mitte();
    let r = this.achsen(); const s = 2 * r * this.tan(r) * this.quer / this.H;
    if (this.tele < 1) {      // Blick durchs Fernrohr: Hinaus wird zuerst der Bildwinkel weiter, hinein geht es schneller voran
      if (k > 1) { const u = Math.min(k, 1 / this.tele); this.tele *= u; k /= u; } else { const u = Math.min(Math.pow(k, -.5), 1 / this.tele); this.tele *= u; k /= u; }
    } else if (this.tele > 1 && k < 1) this.tele = Math.max(1, this.tele * k);      // nur beim Herangehen; hinaus würde die Rakete sonst größer statt kleiner
    const f = this.q.set(0, 0, 0).addScaledVector(this.re, mx * s).addScaledVector(this.ob, -my * s), w = new V3().subVectors(this.eW, this.tW);
    // Solange die Rakete im Bild ist, geht es von weitem immer genau auf sie zu (oder von ihr weg), egal wo die Finger liegen
    if (da) { const u = new V3().copy(this.rp).addScaledVector(this.ax, cl(this.hoehe(this.tW), 2, 105)).sub(this.tW); f.multiplyScalar(.5).lerp(u, ss(60, 400, r)); }
    let n = Math.min(r + (k - 1) * Math.max(r, 15), 1.4 * WEIT); const vorbei = Math.max(0, NAH - n); n = Math.max(n, NAH); k = n / r;      // dicht vor dem Drehpunkt nicht immer langsamer werden
    if (k > 1) {      // am Rand der Welt ist Schluss: nur so weit hinaus, wie das Auge darf, sonst liefe der Drehpunkt davon
      const M = new V3().copy(this.tW).add(f), D = new V3().subVectors(this.eW, M), drau = q => Math.hypot(M.x + D.x * q, M.z + D.z * q) > WEIT || M.y + D.y * q > HOCH_MAX;
      if (drau(k)) { let a = 1, b = k; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (drau(m)) b = m; else a = m; } k = a; }
    }
    this.tW.addScaledVector(f, 1 - k); this.eW.copy(this.tW).addScaledVector(w, k);
    if (vorbei) {      // immer weiter vorwärts, statt vor dem Drehpunkt stehen zu bleiben; vor der Rakete ist Schluss
      w.multiplyScalar(-vorbei / r); this.eW.add(w); const x = this.eW.x, y = this.eW.y, z = this.eW.z; this.raus(this.eW);
      if (Math.hypot(this.eW.x - x, this.eW.y - y, this.eW.z - z) < .01) this.tW.add(w);
    }
    this.fest(); this.merke();
  }
  fest() {
    this.raus(this.eW); const T = this.tW; T.y = cl(T.y, (this.aufDeck(T.x, T.z) && T.y > -4 ? 0 : this.boden(T.x, T.z)) + .3, 2 * HOCH_MAX);
    const w = Math.hypot(T.x, T.z); if (w > 1.5 * WEIT) { T.x *= 1.5 * WEIT / w; T.z *= 1.5 * WEIT / w; }
  }
  // Ist ein Stück der Rakete im Bild?
  imBild() {
    this.welt(); const r = this.achsen(), ty = this.tan(r) * this.quer, tx = ty * this.aspekt;
    for (let h = 0; h <= 105; h += 15) { const v = this.q.copy(this.rp).addScaledVector(this.ax, h).sub(this.eW), z = v.dot(this.vor); if (z > 0 && Math.abs(v.dot(this.re)) < z * tx && Math.abs(v.dot(this.ob)) < z * ty) return true; }
    return false;
  }
}
