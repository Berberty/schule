// Glücksrad: Scheibe mit sechzehn Feldern und Stiften, darüber ein Zeiger, den die Stifte zur Seite drücken. Das Rad ist gezinkt: dreh() bekommt das Feld, bei dem es stehen bleibt.
import { bild, lage } from './bildraum.js';
import { ton } from './rahmen.js';
const { PI, sin, cos, abs, hypot, atan2, round, min, max, sign, floor } = Math, TAU = 2 * PI;
export const FELDER = [40, 870, 310, 560, 90, 720, 230, 940, 150, 480, 60, 830, 380, 640, 120, 910], KLEIN = [40, 60, 90], GROSS = [870, 910, 940];      // wie in bilder/szenen.py
const N = FELDER.length, S = TAU / N, RP = .95, HOCH = .1, LANG = .125, STIFT = .0145, DICK = .03;      // in Radhalbmessern: Kreis der Stifte, Drehpunkt des Zeigers darüber, Zeigerlänge, Stift, halbe Zeigerbreite oben
export const R = { w: -.6, von: 0, bis: 0, t: 1, dauer: 1, dreht: false, zug: null, tempo: 0, klapp: 0, kv: 0, seite: 0, fach: 0, feld: -1, klick: 0 };
export const feldOben = () => ((round(R.w / S) % N) + N) % N, zahlOben = () => FELDER[feldOben()];
export function dreh(zahl, richtung = 1) { const i = FELDER.indexOf(zahl), n = i * S; let ziel = n + TAU * Math.ceil((R.w - n) / TAU); R.von = R.w; if (richtung > 0) { ziel += TAU * 2; if (ziel - R.w < TAU * 2.4) ziel += TAU; } else { ziel -= TAU * 3; if (R.w - ziel < TAU * 2.4) ziel -= TAU; } R.bis = ziel; R.t = 0; R.dauer = 3.6; R.dreht = true; R.zug = null; }
// Zeigerwinkel, den der nächste Stift erzwingt, oder null, wenn keiner im Weg ist
function druck() { const o = ((R.w + S / 2) % S + S) % S, th = o > S / 2 ? o - S : o, dx = RP * sin(th), dy = HOCH + RP * (1 - cos(th)), d = hypot(dx, dy); if (d >= LANG + STIFT) { R.seite = 0; return null; } const phi = atan2(dx, dy), breit = (STIFT + DICK * max(.12, 1 - d / LANG)) / d; if (!R.seite) R.seite = phi < R.klapp ? 1 : -1; return R.seite > 0 ? max(0, phi + breit) : min(0, phi - breit); }
export function takt(dt) {
  const n = max(1, min(40, Math.ceil(dt * 240))), h = dt / n; let fertig = false; R.klick = max(0, R.klick - dt);
  for (let k = 0; k < n; k++) {
    if (R.dreht) { R.t = min(1, R.t + h / R.dauer); const u = 1 - R.t; R.w = R.von + (R.bis - R.von) * (1 - u * u * u); if (R.t >= 1) { R.w = ((R.bis % TAU) + TAU) % TAU; R.fach = floor(R.w / S + .5); R.dreht = false; fertig = true; } }
    const fach = floor(R.w / S + .5); if (fach !== R.fach) { R.fach = fach; if (R.klick <= 0) { ton.ping(1500, .025, .035, 'triangle', .8); R.klick = .03; } }
    const z = druck(); R.kv += (-R.klapp * 2600 - R.kv * 34) * h; R.klapp += R.kv * h; if (z !== null && (R.seite > 0 ? R.klapp < z : R.klapp > z)) { R.klapp = z; R.kv = 0; }
  } return fertig;
}
export const mitte = F => { const { k, x, y } = lage('staender', F); return { x: x + 720 * k, y: y + 486 * k, r: 295 * k }; };
export function zeichne(c, F, a = 1, dx = 0) {
  const s = bild('scheibe'), { x: x0, y, r } = mitte(F), x = x0 + dx; if (!s) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.42)'; c.filter = 'none'; for (const q of [1.02, 1.045, 1.07]) { c.globalAlpha = a * .3; c.beginPath(); c.arc(x + r * .05, y + r * .07, r * q, 0, TAU); c.fill(); } c.globalAlpha = a; c.translate(x, y); c.rotate(R.w); c.imageSmoothingQuality = 'medium'; c.drawImage(s, -r * 1.01, -r * 1.01, r * 2.02, r * 2.02); c.rotate(-R.w);
  const g = c.createLinearGradient(-r, -r, r, r); g.addColorStop(0, 'rgba(255,244,220,.2)'); g.addColorStop(.45, 'rgba(255,244,220,0)'); g.addColorStop(1, 'rgba(10,6,20,.34)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.translate(0, -(RP + HOCH) * r); c.rotate(-R.klapp); const l = LANG * r, b = DICK * r; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = r * .03; c.shadowOffsetY = r * .018; const m = c.createLinearGradient(-b, 0, b, 0); m.addColorStop(0, '#8c2117'); m.addColorStop(.4, '#e2503c'); m.addColorStop(1, '#7c1a12'); c.fillStyle = m; c.beginPath(); c.moveTo(-b * 1.25, -b * .6); c.quadraticCurveTo(0, -b * 2, b * 1.25, -b * .6); c.lineTo(b * .16, l); c.lineTo(-b * .16, l); c.closePath(); c.fill(); c.shadowColor = 'transparent'; const k = c.createRadialGradient(-b * .2, -b * .6, 0, 0, -b * .3, b * .75); k.addColorStop(0, '#fff0bd'); k.addColorStop(.5, '#d6a748'); k.addColorStop(1, '#6e4c14'); c.fillStyle = k; c.beginPath(); c.arc(0, -b * .35, b * .7, 0, TAU); c.fill(); c.restore();
}
