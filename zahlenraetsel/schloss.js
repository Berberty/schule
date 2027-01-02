// Zahlenschloss: drei Rädchen zum Drehen (Finger, Maus, Mausrad, Pfeiltasten). Passt die Zahlenfolge, springt der Bügel auf, sonst bleibt er zu.
import { ton } from './rahmen.js';
const { min, max, round, abs, exp } = Math, N = 100;
const buegel = '<svg class="buegel" viewBox="0 0 220 130" aria-hidden="true"><defs><linearGradient id="stahl" x1="0" x2="1"><stop offset="0" stop-color="#7d8798"/><stop offset=".3" stop-color="#eef3fb"/><stop offset=".55" stop-color="#a9b4c6"/><stop offset="1" stop-color="#5d6677"/></linearGradient></defs><path d="M46 130V74a64 60 0 01128 0v30" fill="none" stroke="#2b3240" stroke-width="25"/><path d="M46 130V74a64 60 0 01128 0v29" fill="none" stroke="url(#stahl)" stroke-width="21"/><path d="M41 130V74a69 65 0 0169-65" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/></svg>';
export const HTML = `<div class="kasten"><div class="schloss">${buegel}<div class="korpus"><i class="lampe"></i>${[0, 1, 2].map(i => `<div class="fenster"><div class="rad" data-i="${i}" role="spinbutton" tabindex="0" aria-label="${['Erste', 'Zweite', 'Dritte'][i]} Zahl" aria-valuemin="0" aria-valuemax="${N - 1}"><b></b>${Array.from({ length: N }, (_, n) => `<span>${n}</span>`).join('')}<b></b></div></div>`).join('')}</div></div><div class="proben rollt" role="log" aria-label="Deine Versuche"></div></div>`;
export const S = { z: [2, 4, 6], auf: 0, ziel: 0, lampe: '' };
let feld = null, gedreht = () => { }, still = 0;
const raeder = () => feld ? [...feld.querySelectorAll('.rad')] : [], H = r => r.children[1].offsetHeight || 50;
export function einbauen(f, beiDrehung) { feld = f; gedreht = beiDrehung; const r = raeder(); if (r.length && !r[0].dataset.da) { stelle(S.z); r.forEach(x => x.dataset.da = 1); } }
export function stelle(z) { S.z = [...z]; still = performance.now() + 250; raeder().forEach((r, i) => { r.style.scrollSnapType = 'none'; r.scrollTop = z[i] * H(r); r.style.scrollSnapType = ''; r.setAttribute('aria-valuenow', z[i]); }); }
export function zeigLampe(art) { S.lampe = art; S.ziel = art === 'auf' ? 1 : 0; }
const roll = (r, n, weich = true) => r.scrollTo({ top: min(N - 1, max(0, n)) * H(r), behavior: weich ? 'smooth' : 'auto' });
addEventListener('resize', () => stelle(S.z));
document.getElementById('feld').addEventListener('scroll', e => { const r = e.target; if (!r.classList?.contains('rad') || performance.now() < still) return; const i = +r.dataset.i, n = min(N - 1, max(0, round(r.scrollTop / H(r)))); if (n === S.z[i]) return; S.z[i] = n; r.setAttribute('aria-valuenow', n); ton.ping(900 + n * 2, .035, .035, 'square', .7); gedreht(); }, true);
{ let zieh = null, weg = 0, rad = 0; const f = document.getElementById('feld'), das = e => e.target.closest?.('.rad');      // Finger rollen von selbst, Maus und Mausrad brauchen Hilfe
  f.addEventListener('pointerdown', e => { const r = das(e); weg = 0; if (!r || e.pointerType !== 'mouse') return; zieh = { r, y: e.clientY, t: r.scrollTop }; r.style.scrollSnapType = 'none'; r.setPointerCapture(e.pointerId); e.preventDefault(); r.focus({ preventScroll: true }); });
  f.addEventListener('pointermove', e => { if (!zieh) return; weg = max(weg, abs(e.clientY - zieh.y)); zieh.r.scrollTop = zieh.t - (e.clientY - zieh.y); });
  for (const n of ['pointerup', 'pointercancel']) f.addEventListener(n, e => { if (!zieh) return; const r = zieh.r; zieh = null; if (weg < 5) tipp(r, e.clientY); else roll(r, round(r.scrollTop / H(r))); setTimeout(() => { if (zieh?.r !== r) r.style.scrollSnapType = ''; }, 420); });
  const tipp = (r, y) => { const q = r.getBoundingClientRect(), d = round((y - q.top - q.height / 2) / H(r)); if (d) roll(r, S.z[+r.dataset.i] + d); };
  f.addEventListener('click', e => { const r = das(e); if (r && e.pointerType !== 'mouse') tipp(r, e.clientY); });      // Tipp auf die Nachbarzahl
  f.addEventListener('wheel', e => { const r = das(e); if (!r) return; e.preventDefault(); rad += e.deltaY; if (abs(rad) < 30) return; const d = Math.sign(rad); rad = 0; roll(r, S.z[+r.dataset.i] + d, false); }, { passive: false });
  f.addEventListener('keydown', e => { const r = das(e), d = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (r && d) { e.preventDefault(); roll(r, S.z[+r.dataset.i] + d, false); } }); }
export function takt(dt) { S.auf += (S.ziel - S.auf) * (1 - exp(-dt * (S.ziel ? 15 : 9))); const b = feld?.querySelector('.buegel'); if (!b) return; b.style.transform = `translateY(${-S.auf * 20}%)`; feld.querySelector('.lampe').className = 'lampe ' + S.lampe; }
export const klang = passt => { if (passt) { ton.ping(210, .07, .14, 'square', .6); ton.spaeter(.06, () => ton.ping(740, .5, .1)); } else ton.ping(130, .12, .14, 'square', .55); };
