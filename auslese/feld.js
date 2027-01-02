// Das Bild: Boden, Mäuse, Schatten der Eule. Boden und Mäuse sind eigene, vorher gerechnete 3D-Bilder (modell/). Maße in cm auf dem Bild des Bodens (200 breit, 190 hoch).
import { dunkel } from './erbgut.js';
const { min, max, abs, hypot, sin, cos, PI, round, floor, atan2 } = Math, SN = sin(52 * PI / 180), BW = 200, BH = 190;
const zuf = (a, b) => a + Math.random() * (b - a);
export const FELD = [88, 92];                                                   // so viel sieht man mindestens
export class Feld {
  constructor(canvas, bilder, atlas, steine) { this.c = canvas; this.x = canvas.getContext('2d'); this.b = bilder; this.atlas = atlas; this.steine = steine; this.maeuse = []; this.schatten = []; this.sperre = []; this.ort = 'lava'; this.blende = null; this.nah = 0; this.mitte = [100, 95]; this.eule = eule(); this.t = 0; }
  groesse(w, h, F) {
    const d = min(2.5, devicePixelRatio || 1); if (this.c.width !== round(w * d) || this.c.height !== round(h * d)) { this.c.width = round(w * d); this.c.height = round(h * d); }
    this.w = w; this.h = h; this.d = d; this.F = F; this.s = max(w / BW, h / BH, min(F.w / FELD[0], F.h / FELD[1])); this.ox = max(w - BW * this.s, min(0, F.x + F.w / 2 - 100 * this.s)); this.oy = max(h - BH * this.s, min(0, F.y + F.h / 2 - 95 * this.s));
  }
  welt(px, py) { return [(px - this.ox) / this.s, (py - this.oy) / this.s]; }
  bild(x, y) { return [x * this.s + this.ox, y * this.s + this.oy]; }
  rahmen() { const F = this.F, a = this.welt(F.x, F.y), b = this.welt(F.x + F.w, F.y + F.h); return { l: a[0] + 7, r: b[0] - 7, o: a[1] + 6, u: b[1] - 6 }; }
  verdeckt(x, y, rand = 26) { const [a, b] = this.bild(x, y); return this.sperre.some(q => a > q.left - rand && a < q.right + rand && b > q.top - rand && b < q.bottom + rand); }      // liegt die Stelle unter einem Knopf?
  frei(x, y, w, zu = []) {                                                       // passt eine Maus mit Blick w hierher, auch ihr Schwanz?
    if (this.verdeckt(x, y)) return false;
    for (const k of [-13, -8, -3, 2, 6]) { const a = x + cos(w) * k, b = y + sin(w) * k * SN; for (const [p, q, r] of this.steine[this.ort]) if (hypot(a - p * BW, (b - q * BW) / SN) < r * BW * 1.05 + 1.6) return false; }
    for (const m of zu) if (hypot(x - m.zx, (y - m.zy) / SN) < 13) return false; return true;
  }
  weg(x0, y0, x1, y1) { const l = hypot(x1 - x0, y1 - y0); let eng = 9; for (let s = 0; s <= l; s += 2) { const a = x0 + (x1 - x0) * s / l, b = y0 + (y1 - y0) * s / l; for (const [p, q, r] of this.steine[this.ort]) eng = min(eng, hypot(a - p * BW, (b - q * BW) / SN) - r * BW * 1.05); } return eng; }      // kleinster Abstand zu einem Stein
  rand(x, y) {                                                                  // freier Weg von oder zu einer Stelle außerhalb des Bildes
    let best = null; const R = hypot(this.w, this.h) / this.s * .62; for (let i = 0; i < 48; i++) { const w = zuf(0, 2 * PI), a = x + cos(w) * R, b = y + sin(w) * R * SN, e = this.weg(x, y, a, b); if (!best || e > best.e) best = { e, a, b }; if (e > 3) break; } return [best.a, best.b];
  }
  setze(liste, kommen) {                                                        // neue Mäuse, entweder schon da oder vom Rand hereinlaufend
    const r = this.rahmen(), da = []; for (const m of liste) {
      let b = null; for (let i = 0; i < 900 && !b; i++) { const x = zuf(r.l, r.r), y = zuf(r.o, r.u), w = floor(zuf(0, 16)) * PI / 8; if (this.frei(x, y, w, i < 600 ? da : da.slice(0, 0))) b = { x, y, w }; } b ||= { x: zuf(r.l, r.r), y: zuf(r.o, r.u), w: 0 };
      const e = { m, x: b.x, y: b.y, zx: b.x, zy: b.y, w: b.w, sitz: b.w, lauf: null, takt: zuf(0, 1), weg: false }; if (kommen) { const [a, c] = this.rand(b.x, b.y); e.x = a; e.y = c; this.laufe(e, b.x, b.y, zuf(0, 1.3)); } da.push(e);
    } this.maeuse = this.maeuse.filter(m => m.geht).concat(da);
  }
  laufe(e, x, y, warte = 0) { const d = hypot(x - e.x, (y - e.y) / SN); e.zx = x; e.zy = y; e.lauf = { x0: e.x, y0: e.y, t: -warte, d: max(.16, d / 105), l: d }; }
  gehen() { for (const e of this.maeuse) if (!e.weg && !e.geht) { const [a, b] = this.rand(e.x, e.y); e.geht = true; e.sitz = null; this.laufe(e, a, b, zuf(0, .6)); } }
  huepf(e, von) {                                                               // kurzer Satz zur Seite, nur über freien Boden
    const r = this.rahmen(); for (let i = 0; i < 20; i++) { const w = von ? atan2((e.y - von[1]) / SN, e.x - von[0]) + zuf(-.8, .8) : e.w + zuf(-1.2, 1.2), d = von ? zuf(10, 17) : zuf(7, 11), x = e.x + cos(w) * d, y = e.y + sin(w) * d * SN, q = round(w / (PI / 8)) * PI / 8; if (x < r.l || x > r.r || y < r.o || y > r.u || !this.frei(x, y, q, this.maeuse.filter(m => m !== e && !m.weg)) || this.weg(e.x, e.y, x, y) < 2) continue; e.sitz = q; this.laufe(e, x, y); return; }
  }
  treffer(px, py) { const [x, y] = this.welt(px, py), R = max(28 / this.s, 6.5); let b = null, k = R; for (const e of this.maeuse) { if (e.weg || e.geht || e.beute) continue; const d = hypot(x - e.x, y - e.y + 1.2); if (d < k) { k = d; b = e; } } return b; }
  greif(e, fertig) { e.beute = true; this.schatten.push({ e, t: 0, w: zuf(-.9, .9) - PI / 2, fertig }); }
  schritt(dt) {
    this.t += dt; if (this.blende && (this.blende.t += dt / .9) >= 1) this.blende = null;
    for (const e of this.maeuse) { const l = e.lauf; if (l && !e.weg) { l.t += dt; if (l.t > 0) { const k = min(1, l.t / l.d); e.w = atan2((e.zy - l.y0) / SN, e.zx - l.x0); e.x = l.x0 + (e.zx - l.x0) * k; e.y = l.y0 + (e.zy - l.y0) * k; if (k >= 1) { e.lauf = null; if (e.geht) e.weg = true; else if (e.sitz !== null) e.w = e.sitz; } } } }
    for (const s of this.schatten) { const v = s.t; s.t += dt / 1.0; if (v < .5 && s.t >= .5) { s.e.weg = true; s.fertig?.(); } } this.schatten = this.schatten.filter(s => s.t < 1); this.maeuse = this.maeuse.filter(e => !e.weg);
  }
  herein() { const r = this.rahmen(); for (const e of this.maeuse) if (!e.lauf && !e.beute && !e.geht && (e.x < r.l - 2 || e.x > r.r + 2 || e.y < r.o - 2 || e.y > r.u + 2 || this.verdeckt(e.x, e.y, 14))) for (let i = 0; i < 300; i++) { const x = zuf(r.l, r.r), y = zuf(r.o, r.u), w = floor(zuf(0, 16)) * PI / 8; if (this.frei(x, y, w, this.maeuse.filter(m => m !== e && !m.weg)) && (this.weg(e.x, e.y, x, y) > 1 || i > 200)) { e.sitz = w; this.laufe(e, x, y); break; } } }      // wer hinter das Bedienfeld geraten ist, läuft ins Bild
  regung(dt) { this.herein(); for (const e of this.maeuse) if (!e.lauf && !e.beute && !e.geht && Math.random() < dt * .035) this.huepf(e); }      // ab und zu hüpft eine ein Stück weiter
  wechsle(ort) { if (ort === this.ort) return; const k = document.createElement('canvas'); k.width = this.c.width; k.height = this.c.height; k.getContext('2d').drawImage(this.c, 0, 0); this.blende = { k, t: 0 }; this.ort = ort; }
  ruht() { return !this.schatten.length && !this.blende && !this.maeuse.some(e => e.lauf || e.geht); }
  maus(e, x = this.x) {
    const l = e.lauf && e.lauf.t > 0 ? e.lauf : null, ph = l ? (l.t * 5.2 + e.takt) % 1 : 0, art = l ? (ph < .5 ? 'streck' : 'sammel') : 'sitz', r = ((round(-e.w / (PI / 8)) % 16) + 16) % 16, a = this.atlas.b[`${art}${dunkel(e.m) ? 1 : 0}_${String(r).padStart(2, '0')}`]; if (!a) return; const k = this.s / 10, [X, Y] = this.bild(e.x, e.y), [sx, sy, sw, sh, dx, dy] = a; x.drawImage(this.b.maeuse, sx, sy, sw, sh, X + dx * k, Y + dy * k, sw * k, sh * k);
  }
  male() {
    const { x, d, w, h, s } = this; x.setTransform(d, 0, 0, d, 0, 0); x.imageSmoothingQuality = 'high';
    if (this.nah) { const b = this.b.nah, F = this.F, k = max(w / b.width, (F.h + F.y + 40) / b.height), W = b.width * k, H = b.height * k, X = max(w - W, min(0, F.x + F.w / 2 - W / 2)), Y = H > h ? max(h - H, min(0, F.y + F.h - 110 - H * .68)) : 0; x.fillStyle = '#0b0a0c'; x.fillRect(0, 0, w, h); x.drawImage(b, X, Y, W, H); this.nahK = [X, Y, k]; }
    else {
      x.drawImage(this.b[this.ort], this.ox, this.oy, BW * s, BH * s); for (const e of [...this.maeuse].sort((a, b) => a.y - b.y)) this.maus(e);
      if (this.ort === 'sand') { x.globalCompositeOperation = 'multiply'; x.fillStyle = '#cbd3ea'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }
      for (const q of this.schatten) { const k = q.t, [X, Y] = this.bild(q.e.x, q.e.y), u = (k - .5) * 2, far = (abs(u) ** 1.25) * Math.sign(u) * 150 * s, g = (88 + 50 * abs(u)) * s; x.save(); x.globalAlpha = .78 * (1 - abs(u) ** 2 * .75); x.translate(X + cos(q.w) * far, Y + sin(q.w) * far * SN); x.scale(1, SN); x.rotate(q.w + PI / 2); x.drawImage(this.eule, -g / 2, -g / 2, g, g); x.restore(); }
      const v = x.createRadialGradient(w / 2, h * .42, min(w, h) * .35, w / 2, h * .42, hypot(w, h) * .62); v.addColorStop(0, '#02040c00'); v.addColorStop(1, '#02040cb8'); x.fillStyle = v; x.fillRect(0, 0, w, h);
    }
    if (this.blende) { x.globalAlpha = 1 - this.blende.t; x.drawImage(this.blende.k, 0, 0, w, h); x.globalAlpha = 1; }
  }
}
function eule() {                                                               // weicher Schatten: breite, gefingerte Flügel, kurzer runder Kopf, kurzer Schwanz
  const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d'); x.translate(200, 200); x.scale(4, 4); x.shadowColor = '#01030a'; x.shadowBlur = 12; x.shadowOffsetX = 2000; x.translate(-500, 0); x.fillStyle = '#01030a';
  x.beginPath(); x.ellipse(0, 2, 6.5, 13, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, -11, 6, 5.6, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(-4, 10); x.lineTo(-7, 21); x.quadraticCurveTo(0, 24, 7, 21); x.lineTo(4, 10); x.fill();
  for (const s of [1, -1]) { x.beginPath(); x.moveTo(s * 3, -8); x.bezierCurveTo(s * 12, -15, s * 24, -15, s * 34, -9); for (let i = 0; i < 6; i++) { const a = -.28 + i * .30, r = 45 - i * 3.1; x.lineTo(s * (r * cos(a)), -6 + r * sin(a) * .8 + i * .3); x.lineTo(s * ((r - 9) * cos(a + .15)), -6 + (r - 9) * sin(a + .15) * .8 + i * .3); } x.bezierCurveTo(s * 20, 15, s * 10, 13, s * 3, 9); x.fill(); } return c;
}
