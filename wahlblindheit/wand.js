// Museumswand mit zwei Nischen. In jeder steht eine drehbare Platte mit zwei Steinen, vorn einer und hinten einer, davor ein Rollladen. Die Kamera fährt an die gewählte Nische heran.
// Maße: Öffnung 1 breit, 1,22 hoch, 1 tief. Die Platte ist 0,96 breit und steht mitten in der Nische, sie streift beim Drehen weder Rollladen (Tiefe 0) noch Rückwand (Tiefe 1).
import { stein, vergiss, kennung, BREIT, HOCH } from './achat.js';
const { min, max, PI, sin, cos, abs, round } = Math, klemm = (x, a = 0, b = 1) => min(b, max(a, x)), weich = x => x * x * (3 - 2 * x), mix = (a, b, t) => a + (b - a) * t;
export const NH = 1.22, PB = .96, PH = 1.17, TIEF = .5, ABST = 1.19, AUGE = 6, RAHMEN = .062;
const nische = x => ({ x, auf: 1, soll: 1, vorn: null, hinten: null, dreh: 0, glanz: 0, hell: 0, schild: '' });
export const W = { n: [nische(-ABST / 2), nische(ABST / 2)], nah: -1, von: null, kt: 1, plan: [], t: 0, glas: 0, glasSoll: 0 }, ZU = .4, FAHRT = .6;
let K = { x: 0, y: 0, k: 1 }, FF = null;
const male2 = (b, h, f) => { const cv = document.createElement('canvas'); cv.width = round(b); cv.height = round(h); f(cv.getContext('2d'), cv.width, cv.height); return cv; }, zufall = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
// ---------- einmal gezeichnete Teile ----------
const VB = 5.2, VH = 5.2; let wandbild = null, rahmenbild = null, ladenbild = null; const platten = new Map();
function putz() {
  const e = 170; return wandbild ||= male2(VB * e, VH * e, (c, w, h) => {
    c.fillStyle = '#22383d'; c.fillRect(0, 0, w, h); const z = zufall(41); for (let i = 0; i < 2600; i++) { const x = z() * w, y = z() * h, r = 4 + z() * 26; c.globalAlpha = .012 + z() * .022; c.fillStyle = z() < .5 ? '#0b1719' : '#6d8f8f'; c.beginPath(); c.ellipse(x, y, r * 1.9, r * .5, z() * 3, 0, 2 * PI); c.fill(); } c.globalAlpha = 1; c.globalCompositeOperation = 'multiply'; const v = c.createRadialGradient(w / 2, h * .46, h * .1, w / 2, h * .5, h * .56); v.addColorStop(0, '#fff'); v.addColorStop(.45, '#8d9796'); v.addColorStop(1, '#1b2022'); c.fillStyle = v; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
    for (const s of [-1, 1]) { const x = w / 2 + s * ABST / 2 * e, y = h / 2 - (NH / 2 + .2) * e, g = c.createRadialGradient(x, y, 0, x, y + .5 * e, 1.25 * e); g.addColorStop(0, 'rgba(255,222,164,.62)'); g.addColorStop(.25, 'rgba(255,206,140,.3)'); g.addColorStop(1, 'rgba(255,190,120,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } });
}
const MESSING = (c, x0, y0, x1, y1, h = 1) => { const g = c.createLinearGradient(x0, y0, x1, y1), f = (a, b, d) => `rgb(${a * h | 0},${b * h | 0},${d * h | 0})`; g.addColorStop(0, f(108, 78, 32)); g.addColorStop(.16, f(236, 205, 132)); g.addColorStop(.34, f(176, 133, 62)); g.addColorStop(.62, f(205, 164, 88)); g.addColorStop(.8, f(255, 236, 184)); g.addColorStop(1, f(92, 64, 24)); return g; };
function rahmen() {
  const e = 460, r = RAHMEN, rand = .12; return rahmenbild ||= Object.assign(male2((1 + 2 * (r + rand)) * e, (NH + 2 * (r + rand)) * e, (c, w, h) => {
    c.scale(e, e); const a = rand, b = rand + r, B = w / e - rand, H = h / e - rand, bi = B - r, hi = H - r; c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = .07 * e; c.shadowOffsetY = .035 * e; c.beginPath(); c.rect(a, a, B - a, H - a); c.rect(b, b, bi - b, hi - b); c.fillStyle = '#3b2a10'; c.fill('evenodd'); c.restore(); c.clearRect(b, b, bi - b, hi - b);
    for (const [q, g] of [[[[a, a], [B, a], [bi, b], [b, b]], MESSING(c, 0, a, 0, b, 1.02)], [[[a, H], [B, H], [bi, hi], [b, hi]], MESSING(c, 0, hi, 0, H, .8)], [[[a, a], [b, b], [b, hi], [a, H]], MESSING(c, a, 0, b, 0, .94)], [[[B, a], [bi, b], [bi, hi], [B, H]], MESSING(c, bi, 0, B, 0, .84)]]) { c.beginPath(); q.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = g; c.fill(); }
    c.strokeStyle = 'rgba(50,32,8,.55)'; c.lineWidth = .004; for (const [x, y, u, v] of [[a, a, b, b], [B, a, bi, b], [a, H, b, hi], [B, H, bi, hi]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke(); }
    for (const [x0, y0, x1, y1, s] of [[0, b, 0, b + .16, .62], [b, 0, b + .09, 0, .42], [bi, 0, bi - .09, 0, .42]]) { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(0,0,0,${s})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(b, b, bi - b, hi - b); } }), { e, rand: rand + r });
}
function laden() {
  const e = 420, n = 15, s = NH / n; return ladenbild ||= male2(e, NH * e, (c, w, h) => { const z = zufall(77); for (let i = 0; i < n; i++) { const y = i * s * e, q = s * e, t = .86 + z() * .2, g = c.createLinearGradient(0, y, 0, y + q); g.addColorStop(0, '#120a05'); g.addColorStop(.1, `rgb(${150 * t | 0},${98 * t | 0},${58 * t | 0})`); g.addColorStop(.3, `rgb(${122 * t | 0},${76 * t | 0},${43 * t | 0})`); g.addColorStop(.86, `rgb(${70 * t | 0},${41 * t | 0},${22 * t | 0})`); g.addColorStop(1, '#0c0603'); c.fillStyle = g; c.fillRect(0, y, w, q); c.save(); c.beginPath(); c.rect(0, y + q * .1, w, q * .8); c.clip(); for (let j = 0; j < 16; j++) { const y0 = y + z() * q, a = z() * 3, p = z() * 6; c.beginPath(); for (let x = 0; x <= w; x += 12) c.lineTo(x, y0 + a * sin(x * .012 + p)); c.strokeStyle = z() < .7 ? `rgba(24,11,4,${.1 + z() * .22})` : `rgba(255,214,164,${.04 + z() * .08})`; c.lineWidth = .6 + z() * 1.5; c.stroke(); } c.restore(); }
    const y = h - s * e * .62, g = MESSING(c, 0, y, 0, h); c.fillStyle = g; c.fillRect(0, y, w, h - y); });
}
// Platte mit dunklem Samt, Schatten, Stein und drei Messingkrallen
export function platte(s) {
  if (platten.has(s)) return platten.get(s); const e = BREIT / .97, st = stein(s), cv = male2(PB * e, PH * e, (c, w, h) => {
    const g = c.createRadialGradient(w * .5, h * .24, 0, w * .5, h * .46, h * .78); g.addColorStop(0, '#5a5f6c'); g.addColorStop(.45, '#343945'); g.addColorStop(1, '#171a22'); c.fillStyle = g; c.fillRect(0, 0, w, h); const z = zufall(9); c.globalAlpha = .05; for (let i = 0; i < 2600; i++) { c.fillStyle = z() < .5 ? '#000' : '#cfd6ea'; c.fillRect(z() * w, z() * h, 1.5, 3 + z() * 5); } c.globalAlpha = 1; const x = (w - BREIT) / 2, y = (h - HOCH) / 2;
    c.save(); c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 26; c.shadowOffsetY = 20; c.shadowOffsetX = 5; c.drawImage(st, x, y); c.restore(); c.drawImage(st, x, y);
    const kl = male2(BREIT / 8, HOCH / 8, (k, a, b) => k.drawImage(st, 0, 0, a, b)), d = kl.getContext('2d').getImageData(0, 0, kl.width, kl.height).data; for (const a of [-PI / 2, PI * .17, PI * .83]) { let r = 0; for (let q = 8; q < 48; q += .5) { const i = round(kl.width / 2 + cos(a) * q), j = round(kl.height / 2 + sin(a) * q); if (i >= 0 && j >= 0 && i < kl.width && j < kl.height && d[(j * kl.width + i) * 4 + 3] > 128) r = q; } const px = w / 2 + cos(a) * r * 8, py = h / 2 + sin(a) * r * 8; c.save(); c.translate(px, py); c.rotate(a); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 6; c.shadowOffsetY = 4; c.fillStyle = MESSING(c, 0, -7, 0, 7); c.beginPath(); c.roundRect(-13, -7, 34, 14, 6); c.fill(); c.restore(); }
    c.strokeStyle = 'rgba(214,176,98,.75)'; c.lineWidth = 7; c.strokeRect(3.5, 3.5, w - 7, h - 7); c.strokeStyle = 'rgba(255,240,200,.35)'; c.lineWidth = 1.5; c.strokeRect(2, 2, w - 4, h - 4); });
  platten.set(s, cv); return cv;
}
export const fertig = s => platten.has(s), vergissPlatten = () => { platten.clear(); vergiss(); };
// ---------- Blick ----------
function ziel(F) { const o = W.nah; if (o < 0) { const k = min((F.w - 14) / (ABST + 1 + 2 * RAHMEN + .03), (F.h - 6) / (NH + .62), 430); return { x: 0, y: .035, k }; } const k = min((F.w - 16) / (1 + 2 * RAHMEN), (F.h - 8) / (NH + 2 * RAHMEN), 520); return { x: W.n[o].x, y: 0, k }; }
const ort = (x, y, z = 0) => { const s = AUGE / (AUGE + z); return [FF.x + FF.w / 2 + (x - K.x) * s * K.k, FF.y + FF.h / 2 + (y - K.y) * s * K.k]; };
function kamera(F) { FF = F; const z = ziel(F), e = weich(W.kt); K = W.von && W.kt < 1 ? { x: mix(W.von.x, z.x, e), y: mix(W.von.y, z.y, e), k: Math.exp(mix(Math.log(W.von.k), Math.log(z.k), e)) } : z; }
export function kasten(i, F) { kamera(F); const [a, b] = ort(W.n[i].x - .5 - RAHMEN, -NH / 2 - RAHMEN), [u, v] = ort(W.n[i].x + .5 + RAHMEN, NH / 2 + RAHMEN); return [a, b, u - a, v - b]; }
// ---------- Ablauf: Liste aus [Sekunden, Tat] ----------
export const laeuft = () => W.plan.length > 0;
export function spiele(...l) { W.plan = l.map(([t, f]) => [W.t + t, f]); }
export function stelle(a, b, nah = -1, auf = [1, 1]) { W.plan = []; [a, b].forEach((p, i) => { const n = W.n[i]; if (p) [n.vorn, n.hinten] = p; n.soll = auf[i]; n.dreh = 0; n.schild = ''; n.hell = 0; }); blick(nah); }
export function blick(nah) { if (nah === W.nah) return; W.von = { ...K }; W.kt = 0; W.nah = nah; }
export function takt(dt) {
  W.t += dt; while (W.plan.length && W.plan[0][0] <= W.t) W.plan.shift()[1](); W.kt = min(1, W.kt + dt / FAHRT); for (const n of W.n) { n.auf += klemm(n.soll - n.auf, -dt / ZU, dt / ZU); n.glanz += (n.hell - n.glanz) * (1 - Math.exp(-dt * 9)); } W.glas += klemm(W.glasSoll - W.glas, -dt * 2.5, dt * 2.5);
}
// ---------- Zeichnen ----------
const vieleck = (c, q, f) => { c.beginPath(); q.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = f; c.fill(); };
function innen(c, n) {
  const x0 = n.x - .5, x1 = n.x + .5, y0 = -NH / 2, y1 = NH / 2, a = [ort(x0, y0), ort(x1, y0), ort(x1, y1), ort(x0, y1)], b = [ort(x0, y0, 1), ort(x1, y0, 1), ort(x1, y1, 1), ort(x0, y1, 1)], lauf = (p, q, s, t) => { const g = c.createLinearGradient(...p, ...q); g.addColorStop(0, s); g.addColorStop(1, t); return g; };
  vieleck(c, b, lauf(b[0], b[3], '#39332c', '#15120f')); vieleck(c, [a[0], b[0], b[3], a[3]], lauf(a[0], [b[0][0], a[0][1]], '#6b5f50', '#2a251f')); vieleck(c, [a[1], b[1], b[2], a[2]], lauf(a[1], [b[1][0], a[1][1]], '#5b5144', '#241f1a')); vieleck(c, [a[3], b[3], b[2], a[2]], lauf(a[3], [a[3][0], b[3][1]], '#85765f', '#3b342a')); vieleck(c, [a[0], b[0], b[1], a[1]], lauf(a[0], [a[0][0], b[0][1]], '#2b2620', '#191613'));
  const [ax, ay] = ort(n.x, -NH / 2, TIEF), [, au] = ort(n.x, -PH / 2, TIEF), [, bu] = ort(n.x, PH / 2, TIEF), [, by] = ort(n.x, NH / 2, TIEF), d = .03 * K.k; c.fillStyle = MESSING(c, ax - d / 2, 0, ax + d / 2, 0); c.fillRect(ax - d / 2, ay, d, au - ay); c.fillRect(ax - d / 2, bu, d, by - bu);
}
function drehplatte(c, n) {
  const w = n.dreh, co = cos(w), si = sin(w), vorn = co >= 0, s = vorn ? n.vorn : n.hinten, halb = PB / 2; if (!s) return; const b = platte(s), li = .32 + .68 * abs(co) ** .8;
  if (abs(si) < .002) { const [x, y] = ort(n.x - halb, -PH / 2, TIEF), [u, v] = ort(n.x + halb, PH / 2, TIEF); c.drawImage(b, x, y, u - x, v - y); return; }
  const N = 64, punkt = u => { const x = n.x + u * co, z = TIEF + u * si; return [ort(x, -PH / 2, z), ort(x, PH / 2, z)]; }; const dick = .022;      // Kante der Platte
  for (const u of [-halb, halb]) { const q = [[u, -dick], [u, dick]].map(([u, v]) => { const x = n.x + u * co - v * si, z = TIEF + u * si + v * co; return [ort(x, -PH / 2, z), ort(x, PH / 2, z)]; }); vieleck(c, [q[0][0], q[1][0], q[1][1], q[0][1]], '#b28a45'); }
  for (let i = 0; i < N; i++) { const a = -halb + PB * i / N, e = a + PB / N, [p, q] = punkt(a), [r] = punkt(e), x = min(p[0], r[0]), br = abs(r[0] - p[0]), t = vorn ? i : N - 1 - i; if (br > .01) c.drawImage(b, t / N * b.width, 0, b.width / N, b.height, x - .3, p[1], br + .6, q[1] - p[1]); }
  const q0 = punkt(-halb), q1 = punkt(halb); vieleck(c, [q0[0], q1[0], q1[1], q0[1]], `rgba(6,6,10,${(1 - li).toFixed(3)})`);
}
function lampe(c, n) { const k = K.k, [x, y] = ort(n.x, -NH / 2 - RAHMEN - .15), b = .27 * k, r = .034 * k; c.save(); c.fillStyle = MESSING(c, x - .018 * k, 0, x + .018 * k, 0, .8); c.fillRect(x - .014 * k, y, .028 * k, .16 * k); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = .05 * k; c.shadowOffsetY = .03 * k; c.fillStyle = MESSING(c, 0, y - r, 0, y + r); c.beginPath(); c.roundRect(x - b, y - r, 2 * b, 2 * r, r * .6); c.fill(); c.restore(); const g = c.createLinearGradient(0, y + r * .5, 0, y + r * 1.5); g.addColorStop(0, 'rgba(255,240,205,.95)'); g.addColorStop(1, 'rgba(255,224,160,0)'); c.fillStyle = g; c.fillRect(x - b * .93, y + r * .5, b * 1.86, r); }
function zeichneNische(c, n) {
  const [x, y] = ort(n.x - .5, -NH / 2), k = K.k, r = rahmen(), zu = 1 - weich(n.auf), h = NH * k; c.save(); c.beginPath(); c.rect(x, y, k, h); c.clip();
  if (zu < .999 || W.glas > .01) { innen(c, n); drehplatte(c, n); const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, 'rgba(255,232,190,.16)'); g.addColorStop(.5, 'rgba(255,232,190,.02)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = g; c.fillRect(x, y, k, h); }
  if (zu > .001) { const unten = y + zu * h, a = 1 - W.glas * .84; if (zu < .995) { const s = c.createLinearGradient(0, unten, 0, unten + .12 * k); s.addColorStop(0, 'rgba(0,0,0,.5)'); s.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = s; c.fillRect(x, unten, k, .12 * k); } c.globalAlpha = a; c.drawImage(laden(), x, unten - h, k, h); c.globalAlpha = 1; }
  c.restore(); const u = k / 1, q = r.rand * u; c.drawImage(r, x - q, y - q, r.width / r.e * u, r.height / r.e * u);
  if (n.glanz > .01) { const f = RAHMEN * k; c.save(); c.globalAlpha = n.glanz; c.strokeStyle = '#ffd45e'; c.shadowColor = '#ffc52e'; c.shadowBlur = .09 * k; c.lineWidth = max(3, .026 * k); c.strokeRect(x - f / 2, y - f / 2, k + f, h + f); c.restore(); }
  if (n.schild) { const g = max(18, min(30, .15 * k)), yy = y + h + RAHMEN * k + g * .95; c.font = `700 ${g}px "Barlow Condensed",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = n.hell ? '#ffd45e' : '#dfe7f5'; c.fillText(n.schild, x + k / 2, yy); }
}
// Steht alles still, wird das fertige Bild nur noch kopiert
const still = { k: '', da: false, cv: null };
export function zeichne(c, F, w, h) {
  kamera(F); const d = c.getTransform().a, k = [w, h, d, F.x, F.y, F.w, F.h, K.x, K.y, K.k, W.glas, ...W.n.flatMap(n => [n.auf, n.dreh, n.schild, n.hell, n.vorn && kennung(n.vorn), n.hinten && kennung(n.hinten), n.glanz.toFixed(2)])].map(v => typeof v === 'number' ? v.toFixed(3) : v).join();
  if (k !== still.k) { still.k = k; still.da = false; return bild(c, w, h); } if (!still.da) { const s = still.cv ||= document.createElement('canvas'), W = round(w * d), H = round(h * d); if (s.width !== W || s.height !== H) { s.width = W; s.height = H; } const x = s.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); bild(x, w, h); still.da = true; } c.drawImage(still.cv, 0, 0, w, h);
}
function bild(c, w, h) {
  c.fillStyle = '#0a1113'; c.fillRect(0, 0, w, h); const [x, y] = ort(-VB / 2, -VH / 2); c.drawImage(putz(), x, y, VB * K.k, VH * K.k); for (const n of W.n) lampe(c, n); for (const n of W.n) zeichneNische(c, n);
}
