// Zeitgrundlage: der Zustand der Rakete zu jeder beliebigen Zeit t (Sekunden relativ zum Abheben), vorwärts wie rückwärts.
// Der Flug wird beim Laden einmal in festen Schritten durchgerechnet und als Tabelle gemerkt. Jedes Bild der Seite folgt allein aus t;
// nur so lässt sich der Start mit dem Zeitregler vor- und zurückziehen.
import {Flug, pitchAt, yawAt} from './physik.js';

export const HOCH = 1.5;               // die Düsen hängen 1,5 m unter der Deckkante im Abgasschacht
export const ZEIT0 = -8, ZEIT1 = 70;   // Beginn und Ende des Laufs

const FELDER = ['h', 'v', 'x', 'e', 'vx', 've', 'a', 'm', 'T', 'D', 'W', 'hold', 'support', 'throttle'];
const T0 = -20, N = 120, ENDE = 72, n = (ENDE - T0) * N + 1;
const f = Object.fromEntries(FELDER.map(k => [k, new Float64Array(n)]));
let frei = n;                          // erste Stützstelle, ab der die Haltearme los sind
{
  const F = new Flug();
  for (let i = 0; i < n; i++) {
    F.t = T0 + (i - 1) / N;            // keine aufsummierten Rundungsfehler in der Zeit
    if (i) F.step(1 / N); else F.W = F.m * 9.81;
    for (const k of FELDER) f[k][i] = F[k];
    if (F.free && frei === n) frei = i;
  }
}

export const bahn = {
  T0, N, ENDE, f,
  // Füllt z mit dem Zustand zur Zeit t. Feldnamen wie in Flug.
  bei(t, z = {}) {
    const u = Math.min(n - 1, Math.max(0, (t - T0) * N)), i = Math.min(n - 2, Math.floor(u)), q = u - i;
    z.t = t; z.free = u >= frei;
    // Beim Lösen der Haltearme springen Beschleunigung und Kräfte: über diese Stelle wird nicht gemittelt
    const s = i + 1 === frei && !z.free ? 0 : q;
    for (const k of FELDER) { const a = f[k][i]; z[k] = a + (f[k][i + 1] - a) * s; }
    return z;
  },
  // Schub (0 bis 1) zur Zeit t, etwa für den verspätet eintreffenden Schall
  schub(t) {
    const u = Math.min(n - 1, Math.max(0, (t - T0) * N)), i = Math.min(n - 2, Math.floor(u)), a = f.throttle[i];
    return a + (f.throttle[i + 1] - a) * (u - i);
  },
  // Ort und Drehung der Rakete, ohne das Zittern im Schalldruck
  lage(t, pos, rot, z = bahn.bei(t, zw)) {
    pos.set(z.x, z.h - HOCH, -z.e);
    if (rot) rot.set(t > 13 ? -pitchAt(t) : 0, 0, -yawAt(t));
  }
};
const zw = {};
