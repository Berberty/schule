// Das Zittern zum Hören: dasselbe Papier, 300-mal schneller. Aus 55 Minuten werden 11 Sekunden. Alles im Browser gerechnet
import { mond, erde, NM, wuerfel } from './physik.js';
let a = null, an = null; export const SCHNELL = 300, LANG = 58 * 60 / SCHNELL, VOR = 1.2;
export function klang(rate) {      // Rauschen, tief gefiltert, darüber die Hüllkurve: erst die Erde, dann der Mond
  const n = Math.ceil((VOR + LANG) * rate), d = new Float32Array(n), z = wuerfel(9); let u = 0, v = 0, w = 0, t2 = 0; const k = 1 - Math.exp(-2 * Math.PI * 190 / rate), h = 1 - Math.exp(-2 * Math.PI * 35 / rate); for (let i = 0; i < n; i++) { const t = i / rate, e = t < VOR ? erde(t * SCHNELL / 60) : mond((t - VOR) * SCHNELL / 60); u += (z() * 2 - 1 - u) * k; v += (u - v) * k; w += (v - w) * k; t2 += (w - t2) * h; d[i] = (w - t2) * e / NM; } let s = 0; for (const q of d) s = Math.max(s, Math.abs(q)); for (let i = 0; i < n; i++) d[i] *= .85 / s; return d;
}
export function spiele(ende) { stopp(); a ||= new (window.AudioContext || window.webkitAudioContext)(); a.resume?.(); const d = klang(a.sampleRate), b = a.createBuffer(1, d.length, a.sampleRate); b.copyToChannel(d, 0); const q = a.createBufferSource(); q.buffer = b; q.connect(a.destination); q.onended = () => { if (an && an.q === q) { an = null; ende(); } }; q.start(); an = { q, t: a.currentTime }; }
export function stopp() { if (!an) return; const q = an.q; an = null; try { q.stop(); } catch { } }
export const wo = () => an && a ? a.currentTime - an.t : null;
