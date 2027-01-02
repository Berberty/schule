// Tisch mit Trennwand, Schlitz, Tablett und Münzen. Alle Bilder sind parallel und gleich steil aufgenommen (bilder/szenen.py), darum genügt Verschieben. Maße in Metern: x nach rechts, y nach hinten (Wand bei 0), z nach oben
import { ORT, bild, hinter, lage, schrift, rund } from './bildraum.js';
const { min, max, sin, cos, PI } = Math, KIPP = 36 * PI / 180, M = 1200, SCHLITZ = .436, HOCH = .062, TB = .404; Object.assign(ORT, { raum: [720, 415, 545, 560] });
export const VORN = -.17, HINTEN = .27, MATTE = -.425, punkt = (F, x, y, z = 0) => { const { k, x: a, y: b } = lage('raum', F); return { x: a + (720 + x * M) * k, y: b + (480 - ((y + .19) * sin(KIPP) + z * cos(KIPP)) * M) * k, k: k * M }; };
const stueck = (c, F, n, breit, hoch, x, y, z, mitte = 0) => { const q = bild(n); if (!q) return; const p = punkt(F, x, y, z + mitte), b = breit * p.k, h = hoch * p.k; c.drawImage(q, p.x - b / 2, p.y - h / 2, b, h); };
export function raum(c, F, w, h) { return hinter(c, 'raum', F, w, h); }
// Alles hinter der Wand ist nur durch den Schlitz zu sehen
export function hinterWand(c, F, w, h, f) { const a = punkt(F, -SCHLITZ / 2, 0, HOCH), b = punkt(F, SCHLITZ / 2, 0, 0); c.save(); c.beginPath(); c.rect(a.x, a.y, b.x - a.x, b.y - a.y + 1); c.rect(-9, b.y, w + 18, h - b.y + 9); c.clip(); f(); c.restore(); }
export const tablett = (c, F, y) => stueck(c, F, 'tablett', .56, .28, 0, y, 0);
export const wuerfel = (c, F, n, x, y) => stueck(c, F, 'wuerfel' + n, .1, .1, x, y, 0, .015);
export function muenze(c, F, x, y, z = .008, schatten = z) { const s = punkt(F, x, y, schatten), r = .0165 * s.k; c.fillStyle = `rgba(8,4,0,${.42 / (1 + (z - schatten) * 22)})`; c.beginPath(); c.ellipse(s.x + r * .16, s.y + r * .12, r * (1 + (z - schatten) * 3), r * .62 * (1 + (z - schatten) * 3), 0, 0, 2 * PI); c.fill(); stueck(c, F, 'muenze', .04, .04, x, y, z, .0013); }
// Platz der i-ten Münze in einer Hälfte des Tabletts (links: seite -1), fünf je Reihe. Auf der Matte elf je Reihe
export const platz = (seite, i) => ({ x: seite * (TB - .01) / 4 + ((i % 5) - 2) * .0348, y: i < 5 ? .024 : -.03 }), aufMatte = i => ({ x: (i % 11 - 5) * .0352, y: MATTE + (i < 11 ? .028 : -.028) });
export function tafel(c, F, oben, unten, a = 1) { if (a <= 0) return; const p = punkt(F, 0, -.0085, .17), b = .32 * p.k; c.save(); c.globalAlpha = a; let q = .036 * p.k; c.font = `600 ${q}px "Barlow Condensed",sans-serif`; schrift(c, oben, p.x, p.y - (unten ? .018 * p.k : 0), unten ? .026 * p.k : q, '#6a4a24', 'center', 600); if (unten) { c.font = `700 ${q}px "Barlow Condensed",sans-serif`; q *= min(1, b / c.measureText(unten).width); schrift(c, unten, p.x, p.y + .014 * p.k, q, '#1c1710'); } c.restore(); }
// Schildchen hinter den beiden Hälften des Tabletts
export function schildchen(c, F, seite, text, f, a = 1) { if (a <= 0) return; const p = punkt(F, seite * (TB - .01) / 4, -.05), h = max(22, .04 * p.k), b = .17 * p.k; c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = f; rund(c, p.x - b / 2, p.y - h / 2, b, h, 5); c.fill(); c.shadowColor = 'transparent'; let q = h * .74; c.font = `700 ${q}px "Barlow Condensed",sans-serif`; q *= min(1, b * .9 / c.measureText(text).width); schrift(c, text, p.x, p.y + h * .04, q, '#fff'); c.restore(); }
// Welche Hälfte des Tabletts liegt unter dem Finger? -1, 1 oder 0
export function haelfte(F, x, y, ty) { const p = punkt(F, 0, ty, .008), dx = (x - p.x) / p.k, dy = (p.y - y) / p.k / sin(KIPP); return Math.abs(dx) > TB / 2 + .01 || Math.abs(dy) > .1 ? 0 : dx < 0 ? -1 : 1; }
