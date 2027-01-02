// Hintergrund und zweimal hundert Lichter: wie viel vom Text nach fünf Minuten und nach einer Woche noch da ist (Roediger und Karpicke 2006, zweiter Versuch).
import { hundert, rang } from './hundert.js';
const { min, max } = Math;
export const B = { art: '', t: 0, woche: 0, ziel: 0 };
export function bild(art, ziel = 0) { if (B.art !== art) { B.t = 0; B.woche = ziel; } B.art = art; B.ziel = ziel; }
const FELDER = [[rang(0), [83, 40], ['4-mal', 'gelesen'], '#9fd0ff'], [rang(5), [71, 61], ['1-mal gelesen,', '3-mal abgefragt'], '#ffc52e']];
export function male(c, F, w, h) { const x = F.x + F.w / 2, y = F.y + F.h / 2, v = c.createRadialGradient(x, y, 0, x, y, max(F.w, F.h) * .75); v.addColorStop(0, 'rgba(190,208,255,.13)'); v.addColorStop(1, 'rgba(190,208,255,0)'); c.fillStyle = v; c.fillRect(0, 0, w, h); if (B.art === 'hundert') hundert(c, F, FELDER, B.t, B.woche); }
male.takt = dt => { B.t += dt; B.woche += Math.sign(B.ziel - B.woche) * min(Math.abs(B.ziel - B.woche), dt / 2.6); };
