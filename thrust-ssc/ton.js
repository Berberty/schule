// Ton: alles aus Rauschen gerechnet. Mitfahrend dröhnt es dauernd; am Wüstenrand gilt die Laufzeit des Schalls: erst Stille, dann Doppelknall, dann Dröhnen.
import { weg, tempo, C } from './physik.js';
let knaller = null, sofort = null;
let A = null, aus, tief, mitte, zisch, gT, gM, gZ, gW;
export function start() {
  if (A) { A.resume(); return; } A = new (window.AudioContext || window.webkitAudioContext)(); const n = A.sampleRate * 4, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); let l = 0, k = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; if (Math.random() < .0009) k = (Math.random() * .8 + .3) * (Math.random() < .5 ? -1 : 1); k *= .93; d[i] = l * 3.2 + w * .30 + k * .5; } for (let i = 0; i < 4000; i++) { const f = i / 4000; d[i] = d[i] * f + d[n - 4000 + i] * (1 - f); }
  aus = A.createGain(); aus.gain.value = 0; const v = A.createDynamicsCompressor(); v.threshold.value = -14; aus.connect(v); const fahr = A.createGain(), rund = A.createWaveShaper(); { const K = new Float32Array(1025); for (let i = 0; i < 1025; i++) K[i] = Math.tanh((i / 512 - 1) * 2.4) * .97; rund.curve = K; } fahr.gain.value = .36; v.connect(fahr); fahr.connect(rund); rund.connect(A.destination); sofort = A.createGain(); sofort.gain.value = .62; sofort.connect(rund); knaller = [schlag(true), schlag(false)]; /* der Knall geht am Begrenzer vorbei: Er ist mit Abstand das Lauteste */
  const zweig = (typ, f, q, rate) => { const s = A.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = 4 - 4000 / A.sampleRate; s.playbackRate.value = rate; const F = A.createBiquadFilter(); F.type = typ; F.frequency.value = f; F.Q.value = q; const g = A.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); g.connect(aus); s.start(); return [g, F, s]; };
  [gT, tief] = zweig('lowpass', 190, .7, .7); [gM, mitte] = zweig('bandpass', 520, .6, 1); [gZ, zisch] = zweig('bandpass', 2600, 2.2, 1.3); [gW] = zweig('bandpass', 430, .5, .45);
}
// Ein Schlag der Stoßwelle: Druckstoß mit scharfer Kante (N-Welle), Krachen für kleine Lautsprecher, dumpfer Nachhall, spätes Echo von den Bergen
function schlag(kurz) {      // der erste Schlag bleibt kurz, sonst deckt sein Nachhall den zweiten zu
  const sr = A.sampleRate, n = Math.round(sr * (kurz ? .5 : 4.2)), b = A.createBuffer(1, n, sr), d = b.getChannelData(0); let l1 = 0, l2 = 0, l3 = 0, h = 0;
  for (let i = 0; i < n; i++) { const t = i / sr, w = Math.random() * 2 - 1; l1 += (w - l1) * .28; l2 += (w - l2) * .045; l3 += (w - l3) * .012; h += (l2 - h) * .004;
    const N = t < .045 ? 1 - 2 * t / .045 : 0, kr = l1 * 2.6 * Math.exp(-t * 38) + (l2 - h) * 7 * Math.exp(-t * (kurz ? 30 : 11)), wumm = Math.sin(6.2832 * (58 * t + 3.4 * (1 - Math.exp(-t * 22)))) * Math.exp(-t * (kurz ? 26 : 7)) * .9, hall = kurz ? 0 : l3 * 9 * Math.exp(-t * 1.7) * Math.min(1, t * 9);
    let echo = 0; if (!kurz) for (const [z, a] of [[1.25, .5], [2.1, .32]]) if (t > z) echo += l3 * 9 * a * Math.exp(-(t - z) * 3) * Math.min(1, (t - z) * 7);
    d[i] = Math.tanh(1.9 * (N * 1.1 + kr + wumm + hall * .8 + echo)) * Math.min(1, i / 20) * Math.min(1, (n - i) / sr / (kurz ? .2 : .4)); }
  return b;
}
let schlaege = [];
export function knall(i, spaeter, tiefer = 1) {      // 0 = Bugwelle, 1 = Heckwelle
  if (!A) return; const s = A.createBufferSource(), g = A.createGain(); s.buffer = knaller[i]; s.playbackRate.value = tiefer; g.gain.value = i ? 1 : .85; s.connect(g); g.connect(sofort); s.start(A.currentTime + spaeter + .01); schlaege.push([s, g]); s.onended = () => { schlaege = schlaege.filter(x => x[0] !== s); };
}
export function still() { if (!A) return; for (const [s, g] of schlaege) { g.gain.setTargetAtTime(0, A.currentTime, .05); s.stop(A.currentTime + .3); } schlaege = []; }      // Pause: auch geplante Schläge fallen weg
// Schall an einem festen Ort (Welt-x, seitlicher Abstand): Summe über alle Aussendezeiten, deren Schall gerade ankommt
export function anOrt(X, D, t) { let s = 0, f0 = null, dop = 1; for (let te = t; te > t - 7; te -= .02) { const dx = weg(te) - 5 - X, r = Math.hypot(dx, D), f = te + r / C - t; if (f0 !== null && f * f0 <= 0) { const v = tempo(te), k = Math.abs(1 + v / C * dx / r); s += 26 / r / Math.max(.25, k) ** .7; dop = 1 / Math.max(.4, k); } f0 = f; } return [Math.min(1.6, s), Math.min(1.8, dop)]; }
// Wann die Bugwelle den Standort erreicht: Welle vor dem Auto, seitlich nach dem Machwinkel zurückgebogen (wie in welt.js)
// Danach die Heckwelle vom Leitwerk; zurück kommen beide Zeiten.
export const wellen = (t, D) => { const q = Math.max(1e-4, (tempo(t) / C) ** 2 - 1), c = Math.sqrt(q); return [weg(t) + 5.2 + .62 * q ** (-2 / 3) - (Math.hypot(D, 6) - 6) * c, weg(t) - 9.5 - (Math.hypot(D, 3) - 3) * c]; };      // Ort der Bug- und der Heckwelle im seitlichen Abstand D
export const ankunft = (X, D) => { let a = 0; for (let t = .2; t < 9; t += .002) { const [b, h] = wellen(t, D); if (!a && b >= X) a = t; if (a && h >= X) return [a, t]; } return [8, 8.1]; };
export function regle(an, laut, dop, innen) { if (!A) return; const t = A.currentTime, s = (p, v, z = .06) => p.setTargetAtTime(v, t, z); s(aus.gain, an ? .8 : 0, .05); s(gW.gain, innen ? 0 : .05);      // draußen weht ein leiser Wind
   s(gT.gain, laut * 1.5); s(gM.gain, laut * (innen ? 1.5 : 2.6)); s(gZ.gain, laut * (innen ? 1.3 : .8));      // reichlich Mitten und Höhen, sonst bleibt es auf kleinen Lautsprechern stumm
  s(tief.frequency, 170 * dop); s(mitte.frequency, 520 * dop); s(zisch.frequency, 2500 * dop); }
