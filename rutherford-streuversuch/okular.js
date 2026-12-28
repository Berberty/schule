// Blick ins Mikroskop (Blitze auf dem Leuchtschirm) und Gradscheibe zum Drehen.
import { blitze, WMIN, WMAX, G } from './physik.js';
const { abs, sin, cos, min, max, PI, exp, random, atan2, hypot, round } = Math;
const punktbild = (d, stufen) => { const c = document.createElement('canvas'); c.width = c.height = d; const x = c.getContext('2d'), g = x.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, d / 2); for (const [s, f] of stufen) g.addColorStop(s, f); x.fillStyle = g; x.fillRect(0, 0, d, d); return c; };
export const LEUCHT = punktbild(96, [[0, 'rgba(255,255,255,1)'], [.10, 'rgba(226,255,226,.98)'], [.22, 'rgba(120,255,150,.62)'], [.48, 'rgba(40,220,95,.16)'], [1, 'rgba(0,120,40,0)']]);

export class Okular {
  constructor() { this.b = []; this.auge = 0; this.rate = 0; this.glimm = 0; this.nr = 0; this.korn = null; }
  schirm() {                                                       // feine Körner aus Zinksulfid
    const d = 512, c = document.createElement('canvas'); c.width = c.height = d; const x = c.getContext('2d'); for (let i = 0; i < 5200; i++) { const a = random() * 2 * PI, r = 256 * Math.sqrt(random()), k = .3 + random() * 1.5; x.fillStyle = `rgba(${120 + 60 * random() | 0},${200 + 55 * random() | 0},${140 + 60 * random() | 0},${.05 + .28 * random() ** 3})`; x.beginPath(); x.arc(256 + r * cos(a), 256 + r * sin(a), k, 0, 7); x.fill(); } return c;
  }
  // Blitze der nächsten dt Sekunden bei Winkel w; ruf(b) meldet jeden einzelnen
  schritt(dt, w, an = 1, ruf, faktor = 1) {
    this.wo = w; this.auge = min(1, this.auge + dt / 2.6 * (an ? 1 : 0)); this.rate = an ? blitze(w) * faktor : 0; let m = this.rate * dt, n = 0; if (m < 3) { const g = exp(-m); let p = random(); while (p > g) { n++; p *= random(); } } else n = round(m + Math.sqrt(m) * (random() + random() + random() - 1.5) * 2);
    this.glimm += (min(1, this.rate / 900) - this.glimm) * (1 - exp(-dt * 6)); const z = min(n, 42); for (let i = 0; i < z; i++) this.neu(ruf);
    for (const b of this.b) b.t += dt; if (this.b.length) this.b = this.b.filter(b => b.t < (b.ring ? 1.5 : b.d * 5));
  }
  neu(ruf) { const a = random() * 2 * PI, r = .9 * Math.sqrt(random()), b = { x: r * cos(a), y: r * sin(a), t: 0, d: .10 + .07 * random(), g: .7 + .7 * random(), nr: ++this.nr, wo: this.wo, w: performance.now() }; this.b.push(b); ruf?.(b); return b; }
  male(x, px) {                                                    // px: Durchmesser des runden Bildes, den Messingrand setzt das Blatt
    this.korn ||= this.schirm(); const R = px / 2, s = .35 + .65 * this.auge; x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#010402'; x.fillRect(0, 0, px, px);
    let g = x.createRadialGradient(R, R, 0, R, R, R); const h = .07 * this.auge + .5 * this.glimm; g.addColorStop(0, `rgba(60,200,100,${h})`); g.addColorStop(.7, `rgba(30,140,70,${h * .8})`); g.addColorStop(1, `rgba(10,60,30,${h * .3})`); x.fillStyle = g; x.fillRect(0, 0, px, px); x.globalAlpha = .20 + .5 * this.auge; x.drawImage(this.korn, 0, 0, px, px);
    x.globalCompositeOperation = 'lighter'; const k = max(5, R * .058); for (const b of this.b) { const l = b.t < .02 ? 1 : exp(-(b.t - .02) / b.d), r = k * b.g * (1 + .7 * min(1, b.t / .15)); if (l < .02) continue; const X = R + b.x * R, Y = R + b.y * R; x.globalAlpha = s * l; x.drawImage(LEUCHT, X - 2 * r, Y - 2 * r, 4 * r, 4 * r); x.globalAlpha = s * l * .8; x.drawImage(LEUCHT, X - r * .8, Y - r * .8, 1.6 * r, 1.6 * r); }
    x.globalCompositeOperation = 'source-over'; for (const b of this.b) if (b.ring) { const e = min(1, b.t / 1.5); x.globalAlpha = (1 - e) ** .7; x.strokeStyle = '#7ff0a8'; x.lineWidth = 2.5; x.beginPath(); x.arc(R + b.x * R, R + b.y * R, k * 2.2 + 8 * (1 - (1 - e) ** 3), 0, 7); x.stroke(); }
    x.globalAlpha = 1; g = x.createRadialGradient(R, R, R * .8, R, R, R); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.72)'); x.fillStyle = g; x.fillRect(0, 0, px, px);
  }
  nimm(ab = 0) { const b = this.b.filter(b => !b.ring && b.wo >= ab && performance.now() - b.w < 1500).pop() || (this.letzter && performance.now() - this.letzter.w < 1500 && !this.letzter.ring && this.letzter.wo >= ab ? this.letzter : null); if (b) { b.ring = 1; b.t = min(b.t, .1); if (!this.b.includes(b)) this.b.push(b); } return b; }
}

// Gradscheibe von oben: links der Strahler, in der Mitte die Goldfolie. Am gelben Griff zieht man das Mikroskop um die Folie.
export class Scheibe {
  constructor(cv, neu, darf) {
    this.cv = cv; this.x = cv.getContext('2d'); this.w = 75; this.spur = []; this.strom = Array.from({ length: 16 }, (_, i) => i / 16); this.an = true; this.durch = false; this.ruft = false; this.t = 0;
    let zieht = null, r; const nach = e => { const X = e.clientX - r.left - this.cx, Y = e.clientY - r.top - this.cy; if (hypot(X, Y) < 14) return; let w = atan2(Y, X) / G; if (w < -90) w = 180; w = max(WMIN, min(WMAX, w)); this.w = round(w); neu(this.w); };                               // nur der erste Finger zählt
    cv.addEventListener('pointerdown', e => { if (!this.an || zieht !== null || !darf()) return; zieht = e.pointerId; this.griff = true; r = cv.getBoundingClientRect(); cv.setPointerCapture(e.pointerId); nach(e); }); cv.addEventListener('pointermove', e => zieht === e.pointerId && this.an && nach(e)); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (zieht !== e.pointerId) return; zieht = null; this.griff = false; neu(this.w, true); });
    cv.addEventListener('keydown', e => { const d = { ArrowLeft: 5, ArrowDown: 5, ArrowRight: -5, ArrowUp: -5 }[e.key]; if (!d || !this.an) return; e.preventDefault(); this.w = max(WMIN, min(WMAX, this.w + d)); neu(this.w); neu(this.w, true); });
  }
  groesse() { const r = this.cv.getBoundingClientRect(), d = min(3, devicePixelRatio || 1); if (!r.width || r.width === this.b && r.height === this.h && d === this.d) return; this.b = r.width; this.h = r.height; this.cv.width = round(r.width * d); this.cv.height = round(r.height * d); this.d = d; this.cx = r.width / 2; this.cy = 32; this.R = min(r.width / 2 - 44, r.height - this.cy - 21); }
  ort(w) { const r = this.cv.getBoundingClientRect(); return [r.left + this.cx + this.R * cos(w * G), r.top + this.cy + this.R * sin(w * G)]; }
  treffer() { if (this.spur.length < 14) this.spur.push({ t: 0, w: this.w + (random() - .5) * 5 }); }
  male(dt) {
    this.groesse(); if (abs(this.w - (this.w1 ?? 0)) > 3) { this.w1 = this.w; this.spur = []; } if (!this.b) return; const { x, cx, cy, R, d } = this, pol = (w, r) => [cx + r * cos(w * G), cy + r * sin(w * G)]; this.t += dt; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, this.b, this.h); x.globalAlpha = this.an ? 1 : .75;
    x.lineCap = 'round'; x.strokeStyle = '#33478a'; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, R, WMIN * G, WMAX * G); x.stroke();
    x.fillStyle = '#c9d5f7'; x.font = '500 15px "Barlow Condensed","Arial Narrow",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const S = this.schild, o = S && this.cv.getBoundingClientRect(); for (let w = 30; w <= 150; w += 30) { const [X, Y] = pol(w, R - 18); if (abs(w - this.w) > 14 && !(S && X + o.left > S.left - 14 && X + o.left < S.right + 14 && Y + o.top > S.top - 8 && Y + o.top < S.bottom + 8)) x.fillText(w + '°', X, Y); }
    // Teilchen fliegen vom Strahler zur Folie. Wie es dahinter weitergeht, zeigt das Bild erst, wenn man es gefunden hat.
    const L = cx - R - 6, E = this.durch ? cx + R + 26 : cx; x.lineWidth = 2; const s = x.createLinearGradient(L, 0, E, 0); s.addColorStop(0, 'rgba(255,236,190,.6)'); s.addColorStop(.8, 'rgba(255,236,190,.4)'); s.addColorStop(1, `rgba(255,236,190,${this.durch ? 0 : .4})`); x.strokeStyle = s; x.beginPath(); x.moveTo(L + 12, cy); x.lineTo(E, cy); x.stroke();
    x.fillStyle = '#fff3d6'; const a0 = x.globalAlpha; for (let i = 0; i < this.strom.length; i++) { const v = this.durch ? .55 : 1.1, u = this.strom[i] = (this.strom[i] + dt * v) % 1, X = L + 12 + u * (E - L - 12); if (!this.durch && i % 2) continue; x.globalAlpha = a0 * (this.durch && u > .85 ? (1 - u) / .15 : 1); x.beginPath(); x.arc(X, cy + (this.durch && u > .45 ? (i % 5 - 2) * (u - .45) * 5 : 0), 1.8, 0, 7); x.fill(); } x.globalAlpha = a0;
    for (const p of this.spur) { p.t += dt; const k = max(0, 1 - p.t / .7), v = min(1, p.t / .10), z = pol(p.w, (R - 36) * v); x.strokeStyle = `rgba(150,255,170,${k})`; x.lineWidth = 2.4; x.beginPath(); x.moveTo(cx, cy); x.lineTo(...z); x.stroke(); } this.spur = this.spur.filter(p => p.t < .7);
    x.fillStyle = '#7d858f'; x.beginPath(); x.roundRect(L - 13, cy - 13, 26, 26, 4); x.fill(); x.fillStyle = '#0b1534'; x.fillRect(L, cy - 3.5, 13, 7); x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(L + 1, cy, 3.4, 0, 7); x.fill(); const g = x.createLinearGradient(0, cy - 16, 0, cy + 16); g.addColorStop(0, '#fff0b8'); g.addColorStop(1, '#d49a22'); x.fillStyle = g; x.fillRect(cx - 2.5, cy - 15, 5, 30);
    x.font = '600 16px "Barlow Condensed","Arial Narrow",sans-serif'; x.fillStyle = '#f4f7ff'; x.fillText('Strahler', max(28, L), cy - 22); x.fillText('Gold', cx, cy - 23);
    // Mikroskop mit Leuchtschirm, am Ende der Griff wie bei jedem Regler
    x.save(); x.translate(cx, cy); x.rotate(this.w * G); const m = x.createLinearGradient(0, -8, 0, 8); m.addColorStop(0, '#8a6426'); m.addColorStop(.35, '#ffe3a0'); m.addColorStop(1, '#7a551c'); x.fillStyle = m; x.beginPath(); x.roundRect(R - 34, -7, 26, 14, 3); x.fill(); x.fillStyle = '#7dffa0'; x.fillRect(R - 37, -8, 3, 16); x.restore();
    const [X, Y] = pol(this.w, R); if (this.ruft) { x.fillStyle = `rgba(255,197,46,${.26 + .12 * sin(this.t * 4)})`; x.beginPath(); x.arc(X, Y, 26, 0, 7); x.fill(); } x.shadowColor = '#000a'; x.shadowBlur = 8; x.shadowOffsetY = 2; x.fillStyle = '#fff'; x.beginPath(); x.arc(X, Y, 18, 0, 7); x.fill(); x.shadowColor = 'transparent'; x.shadowBlur = x.shadowOffsetY = 0; x.fillStyle = '#ffc52e'; x.beginPath(); x.arc(X, Y, 15, 0, 7); x.fill();
    x.textAlign = 'left'; x.font = '700 28px "Barlow Condensed","Arial Narrow",sans-serif'; x.fillStyle = '#ffc52e'; x.fillText((abs(this.w * 2 - round(this.w * 2)) < .01 ? String(this.w).replace('.', ',') : round(this.w)) + '°', 4, this.h - 17); x.font = '500 16px "Barlow",sans-serif'; x.fillStyle = '#c9d5f7'; x.fillText('Winkel', 4, this.h - 42); x.globalAlpha = 1;
  }
}
