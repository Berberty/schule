// Wand der Galerie mit Licht von oben. Danach hundert Menschen: wer hintereinander für besser hielt, und bei wem es stimmte (Kornell und Bjork 2008).
import { hundert, rang } from './hundert.js';
const { min, max } = Math;
export const B = { art: '', t: 0, spaet: 0, ziel: 0, wand: 1 };
export function bild(art, ziel = 0) { if (B.art !== art) { B.t = 0; B.spaet = ziel; } B.art = art; B.ziel = ziel; }
const FELDER = (spaet) => [[rang(0), [80, 15], spaet > .5 ? ['Lernten hintereinander', 'wirklich besser'] : ['Hielten hintereinander', 'für mindestens so gut'], '#ffc52e']];
export function male(c, F, w, h) {
  const a = B.wand, x = F.x + F.w / 2, r = max(F.w, F.h); c.globalAlpha = a; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a342e'); g.addColorStop(1, '#1b1815'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const v = c.createRadialGradient(x, F.y - r * .1, 0, x, F.y + F.h * .35, r * .85); v.addColorStop(0, 'rgba(255,232,196,.5)'); v.addColorStop(.45, 'rgba(255,226,186,.2)'); v.addColorStop(1, 'rgba(255,220,180,0)'); c.fillStyle = v; c.fillRect(0, 0, w, h); c.globalAlpha = 1;
  if (B.art === 'hundert') hundert(c, F, FELDER(B.spaet), B.t, B.spaet, an => B.spaet > .5 ? `${an} von 100` : an > 79 ? 'über 80 von 100' : `${an} von 100`);
}
male.takt = dt => { B.t += dt; B.wand += ((B.art === 'hundert' ? .25 : 1) - B.wand) * (1 - Math.exp(-dt * 5)); B.spaet += Math.sign(B.ziel - B.spaet) * min(Math.abs(B.ziel - B.spaet), dt / 2.6); };
