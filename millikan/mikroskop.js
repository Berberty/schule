// Blick durch das Fernrohr: Öltröpfchen leuchten im Bogenlicht wie Sterne. Orte in mm (x nach rechts, y nach unten), Mitte zwischen den Platten bei y = 0.
import * as P from './physik.js';
import { FARBE, pfeil } from './buehne.js';
export const FELD = 1.5, STRECKE = .6, PLATTE = P.D * 500;                    // Halbmesser des Gesichtsfelds, Abstand der Messlinien, halber Plattenabstand (mm)
const { random, sin, cos, min, max, abs, round, floor, sqrt, PI, exp, log } = Math;
const gauss = () => sqrt(-2 * log(1 - random())) * cos(2 * PI * random());
const TOENE = ['255,244,214', '214,232,255', '255,226,180', '226,255,236', '255,214,220'];
const STAPEL = [3, 2, 4, 1, 5, 2, 3, 4, 1, 2, 5, 3];                          // Ladungen der ersten angetippten Tröpfchen, damit früh verschiedene vorkommen

export class Mikroskop {
  constructor(cv) { this.cv = cv; this.x = cv.getContext('2d'); this.tr = []; this.U = 0; this.cam = 0; this.wahl = null; this.nr = 0; this.oel = 0; this.zeit = 0; this.blitz = 0; this.leise = false; this.gross = 0; }
  groesse(px, dicht) { this.px = px; this.k = dicht; const n = round(px * dicht); if (this.cv.width !== n) { this.cv.width = this.cv.height = n; } this.m = px / 2 / FELD; this.sprites(); }
  // Ein Lichtpunkt je Farbe und Schärfe. Scharf: heller Kern mit Hof. Unscharf: Scheibchen mit Ringen, wie durch ein echtes Fernrohr.
  sprites() {
    const k = this.k, q = this.q = max(20, this.px * .062), n = Math.ceil(q * 2 * k); this.sp = TOENE.map(t => [0, 1, 2, 3].map(u => {
      const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.scale(k, k); x.translate(q, q);
      const kreis = (r, stops) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); for (const [p, a] of stops) g.addColorStop(p, `rgba(${a > .99 ? '255,255,255' : t},${min(a, .985)})`); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); };
      if (!u) { kreis(q, [[0, .42], [.18, .16], [.5, .04], [1, 0]]); kreis(q * .20, [[0, 1], [.55, .95], [1, 0]]); } else { const R = q * (.16 + .15 * u), a = .62 / u; kreis(R * 1.25, [[0, a * .5], [.45, a * .32], [.62, a * .55], [.78, a], [.86, a * .5], [1, 0]]); kreis(q * .9, [[0, .10 / u], [1, 0]]); }
      return c; }));
  }
  neu(y, x) {
    const u = random(), r = (.82 + .46 * random()) * 1e-6, n = u < .13 ? 0 : u < .26 ? -1 - floor(random() * 4) : 1 + floor(random() * 6);
    return { x: x ?? (random() * 2 - 1) * FELD, y, r, n, z: random(), ton: floor(random() * TOENE.length), ph: random() * 9, frei: !this.U, spur: [] };
  }
  spruehe() { this.oel = min(this.oel + 34, 60); }                              // Ölnebel: Tröpfchen kommen nach und nach durch das Loch in der oberen Platte
  fuelle() { this.tr = []; for (let i = 0; i < 24; i++) this.tr.push(this.neu(this.cam + (random() * 2.6 - 1.5) * FELD * .8)); this.oel = 0; this.da = true; }
  frisch() { if (abs(this.cam) < 1) return; this.cam -= round(this.cam / STRECKE) * STRECKE; this.fuelle(); for (const t of this.tr) t.an = -.4 * random(); }      // zurück in die Mitte zwischen den Platten, neue Tröpfchen leuchten sanft auf
  waehle(px, py) {
    const X = (px - this.px / 2) / this.m, Y = (py - this.px / 2) / this.m + this.cam; let b = null, d = 46 / this.m; for (const t of this.tr) { const e = Math.hypot(t.x - X, t.y - Y) * (t === this.wahl ? 1.3 : 1); if (e < d) { d = e; b = t; } } return b;
  }
  nimm(t, sicher) {                                                             // sicher: im geführten Teil nur Tröpfchen, die sich halten lassen
    if (t && !t.gewaehlt) { if (t.frei || sicher) t.n = STAPEL[this.nr++ % STAPEL.length]; while (t.n > 0 && P.schwebe(t.r, t.n) > P.UMAX * .9) t.n++; }
    if (t) { t.gewaehlt = true; t.z = 0; } this.wahl = t; this.uhr = null;
  }
  // Stoppuhr: läuft vom Antippen an über eine feste Strecke, nur ohne Spannung
  stoppe(t) {
    if (t.fall || this.U) { if (this.U) this.uhr = null; return; } if (!this.uhr) this.uhr = { y: t.y, t: 0 }; else if (t.y >= this.uhr.y + STRECKE) { t.fall = this.uhr.t * STRECKE / (t.y - this.uhr.y); this.uhr = null; this.gestoppt?.(t); }
  }
  schritt(dt) {
    this.zeit += dt; for (const t of this.tr) if (t.an < 1) t.an += dt * 3; const w = this.wahl, teile = max(1, Math.ceil(dt / .05)), h = dt / teile; this.blitz = max(0, this.blitz - dt * 1.6);
    for (let j = 0; j < teile; j++) for (const t of this.tr) {
      const alt = t.y, v = P.sinken(t.r, t.n, this.U) * 1e3, z = P.zittern(t.r, h) * 1e3; t.x += gauss() * z; t.y += v * h + gauss() * z; if (this.U) t.frei = false;
      if (t === w) { t.spur.push([this.zeit, t.y]); while (t.spur[0][0] < this.zeit - 4) t.spur.shift(); if (this.uhr) this.uhr.t += h; if (t.haelt && abs(v) < .012) t.y = alt + (t.y - alt) * .5; this.stoppe(t); }
    }
    if (w) { if (abs(w.x) > FELD * .72) w.x -= Math.sign(w.x) * dt * .1; const o = w.y - this.cam, rand = FELD * (w.fall ? o > 0 ? .42 : .2 : .58), soll = abs(o) > rand ? w.y - Math.sign(o) * rand : this.cam; this.cam += (soll - this.cam) * (1 - exp(-dt * (abs(o) > FELD * .56 ? 9 : 2.5))); if (abs(w.y) > PLATTE - .15) { const u = w.y > 0; this.tr.splice(this.tr.indexOf(w), 1); this.nimm(null); this.frisch(); this.verloren?.(u); } }
    else if (abs(this.cam) > .01) this.cam += -this.cam * (1 - exp(-dt * 1.2));
    // Nachschub: Tröpfchen, die das Gesichtsfeld verlassen, werden durch neue vom passenden Rand ersetzt
    const g = FELD + .28; for (let i = this.tr.length - 1; i >= 0; i--) { const t = this.tr[i]; if (t !== w && (abs(t.y - this.cam) > g || abs(t.x) > g)) this.tr.splice(i, 1); }
    if (this.da && !w && (this.luecke = (this.luecke || 0) + dt) > .12) { this.luecke = 0; if (this.tr.filter(t => Math.hypot(t.x, t.y - this.cam) < FELD * .8).length < 7) { const t = this.neu(this.cam + (random() * 1.5 - .9) * FELD * .8, (random() * 2 - 1) * FELD * .6); t.an = 0; this.tr.push(t); } }      // nie vor leerem Bild warten lassen
    if (this.da) { this.nach = (this.nach || 0) + dt * (this.oel > 0 ? 9 : 3.2); while (this.nach > 1) { this.nach--; if (this.tr.length < (this.oel > 0 ? 40 : 22)) { const t = this.neu(0), v = P.sinken(t.r, t.n, this.U); t.y = this.cam + (v > 0 ? -1 : 1) * (FELD + .2 * random()); this.tr.push(t); if (this.oel > 0) this.oel--; } else this.oel = max(0, this.oel - 1); } }
  }
  male(stand = {}) {
    const { x, px, m, k } = this, r = px / 2; x.setTransform(k, 0, 0, k, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    let g = x.createRadialGradient(r * .8, r, r * .05, r, r, r); g.addColorStop(0, '#191c20'); g.addColorStop(.6, '#0e1115'); g.addColorStop(1, '#050608'); x.fillStyle = g; x.fillRect(0, 0, px, px);
    if (this.blitz) { x.fillStyle = `rgba(120,255,170,${.20 * this.blitz})`; x.fillRect(0, 0, px, px); }
    // Messlinien
    const Y = y => r + (y - this.cam) * m, w = this.wahl, u = this.uhr; for (let l = Math.ceil((this.cam - FELD) / STRECKE); l * STRECKE < this.cam + FELD; l++) {
      const y = Y(l * STRECKE), b = sqrt(max(0, r * r - (y - r) ** 2)) * .82; x.strokeStyle = 'rgba(214,224,240,.30)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(r - b, y); x.lineTo(r + b, y); x.stroke();
    }
    x.globalCompositeOperation = 'lighter'; for (const t of this.tr) { const X = r + t.x * m, y = Y(t.y), s = t === w ? 0 : min(3, floor(t.z * 4.6) % 4), hell = (.62 + .38 * sin(this.zeit * (5 + t.ph) + t.ph * 7) * .5 + .19) * (t === w ? 1.25 : s ? .9 : .85), q = this.q * (.8 + (t.r * 1e6 - .8) * .8) * (t === w ? 1.15 : 1); x.globalAlpha = min(1, hell) * max(0, min(1, t.an ?? 1)); x.drawImage(this.sp[t.ton][s], X - q, y - q, q * 2, q * 2); }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    if (w && !stand.stumm) {
      const X = r + w.x * m, y = Y(w.y), R = max(15, px * .046), G = px * .17, f = max(0, w.n) * P.E * this.U / P.D / P.gewicht(w.r), auf = min(2.1, f) * G, rest = G - auf, still = stand.schwebt;
      const von = w.spur[0] ? Y(w.spur[0][1]) : y; if (abs(von - y) > 5) { const g = x.createLinearGradient(0, von, 0, y); g.addColorStop(0, 'rgba(255,236,190,0)'); g.addColorStop(1, 'rgba(255,236,190,.55)'); x.fillStyle = g; x.beginPath(); x.moveTo(X, von); x.lineTo(X + R * .62, y); x.lineTo(X - R * .62, y); x.fill(); }      // Schweif: zeigt auch dann, dass es sinkt oder steigt, wenn das Fernrohr mitfährt
      x.lineWidth = 2.2; x.strokeStyle = still ? FARBE.gut : FARBE.kraft; x.beginPath(); x.arc(X, y, R, 0, 7); x.stroke();
      const d = clamp(px * .013, 4, 7), a = d * 2.3, platzRechts = r + sqrt(max(0, r * r - (max(abs(y - G - r), abs(y + G - r)) * .9) ** 2)) * .94 - X, seite = platzRechts < px * .30 + 16 && X > r * .8 ? -1 : 1; if (w.fall) { pfeil(x, X, y, G, FARBE.gewicht, d, a); if (auf > 2) pfeil(x, X, y, -auf, FARBE.kraft, d, a); if (!still && abs(rest) > G * .06) pfeil(x, X - seite * d * 1.9, y, -rest, FARBE.luft, d * .62, a * .7); }
      x.font = `600 ${clamp(px * .046, 15, 20)}px "Barlow Condensed",sans-serif`; x.textAlign = seite > 0 ? 'left' : 'right'; x.textBaseline = 'middle'; x.lineWidth = 4; x.strokeStyle = '#05070acc'; x.lineJoin = 'round'; const text = (s, dx, dy, c) => { x.strokeText(s, X + dx * seite, dy); x.fillStyle = c; x.fillText(s, X + dx * seite, dy); };
      if (w.fall) { text('Gewicht', a + 3, y + G - 8, FARBE.gewicht); if (auf > G * .3) { const breit = x.measureText('elektrische Kraft').width + a + 8, da = seite > 0 ? X - r : r - X; let yl = y - auf + 9; while (yl < y - R && r * r * .88 < (yl - r) ** 2 + (da + breit) ** 2) yl += 3; text('elektrische Kraft', a + 3, yl, FARBE.kraft); }      // so weit herunter, dass es ganz im Bild steht
      if (!still && abs(rest) > G * .3) { x.textAlign = seite > 0 ? 'right' : 'left'; const o = X - seite * (d * 1.9 + a * .6 + 3); x.strokeText('Luft', o, y - rest * .72); x.fillStyle = FARBE.luft; x.fillText('Luft', o, y - rest * .72); } }
      if (u) {                                                                 // Start- und Ziellinie, die Zeit steht im Bedienfeld
        const oben = Y(u.y), un = Y(u.y + STRECKE), b = min(r * .62, abs(X - 0) - 12, px - X - 12), l = max(40, b); x.strokeStyle = FARBE.kraft; x.lineWidth = 2; x.beginPath(); for (const y of [oben, un]) { x.moveTo(X - l, y); x.lineTo(X + l, y); } x.stroke();
      }
    }
    // Rand des Gesichtsfelds
    g = x.createRadialGradient(r, r, r * .80, r, r, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.72)'); x.fillStyle = g; x.fillRect(0, 0, px, px);
    if (this.U) {                                                              // obere Platte plus, untere minus
      const a = min(1, .35 + this.U / 3000), q = clamp(px * .022, 6, 11), z = (X, y, plus) => { x.beginPath(); x.moveTo(X - q, y); x.lineTo(X + q, y); if (plus) { x.moveTo(X, y - q); x.lineTo(X, y + q); } x.stroke(); }; x.lineCap = 'round'; x.lineWidth = q * .42;
      for (let i = -3; i <= 3; i++) { const w = i * .27, X = r + sin(w) * r * .88, y = cos(w) * r * .88; x.strokeStyle = `rgba(255,128,112,${a})`; z(X, r - y, true); x.strokeStyle = `rgba(120,178,255,${a})`; z(X, r + y, false); } x.lineCap = 'butt';
    }
  }
}
export const clamp = (v, a, b) => max(a, min(b, v));
