// Ein Plättchen aus heller Keramik: vorn das Zeichen, hinten Zeichen und Wort. Zum Umdrehen hebt es sich von der Unterlage.
import { ZEICHEN, BEISPIEL } from './zeichen.js';
const { min, sin, PI } = Math, weich = x => x * x * (3 - 2 * x);
export const P = { i: -1, wort: true, auf: false, dreh: 0, ein: 1 };
const was = i => i < 0 ? BEISPIEL : ZEICHEN[i], bild = z => `<svg class="sign" viewBox="0 0 100 100" aria-hidden="true">${z}</svg>`;
export const HTML = '<div class="bett"><div class="plaettchen"><div class="seite vorn"></div><div class="seite hinten"></div></div></div>';
export const klein = (i, klasse = '', wort = was(i).w) => `<span class="klein ${klasse}">${bild(was(i).z)}<b>${wort}</b></span>`;
export function lege(i, wort) { if (i === P.i && wort === P.wort && !P.auf) return; Object.assign(P, { i, wort, auf: false, dreh: 0, ein: 0 }); }
export function offen(i) { Object.assign(P, { i, wort: false, auf: true, dreh: 1, ein: 1 }); }
export const wende = (auf = true) => { P.auf = auf; };
let da = null; export function einbauen(f) { da = f.querySelector('.plaettchen'); if (!da) return; const z = was(P.i), v = bild(z.z) + `<b>${P.wort ? z.w : '?'}</b>`, h = bild(z.z) + `<b>${z.w}</b>`; for (const [e, s] of [[da.children[0], v], [da.children[1], h]]) if (e.dataset.s !== s) { e.dataset.s = s; e.innerHTML = s; } da.children[0].classList.toggle('offen', !P.wort); stelle(); }
function stelle() { if (!da) return; const d = weich(P.dreh), e = weich(P.ein); da.style.transform = `translate3d(${(1 - e) * 26}px,0,${sin(d * PI) * 120}px) rotateY(${d * 180}deg)`; da.style.opacity = e; da.parentElement.style.setProperty('--h', sin(d * PI).toFixed(3)); }
export function takt(dt) { P.ein = min(1, P.ein + dt / .24); const z = P.auf ? 1 : 0; P.dreh += Math.sign(z - P.dreh) * min(Math.abs(z - P.dreh), dt / .5); stelle(); }
