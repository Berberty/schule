// Kleine Helfer aus ../versuch-stil/buehne.js, hier ohne three.js, weil diese Seite keine 3D-Grafik lädt.
export const wischfest = e => e.addEventListener('touchmove', t => { if (t.cancelable) t.preventDefault(); }, { passive: false });
const bald = new WeakMap(); let wache;
export function auftritt(knopf, ms = 900) {
  knopf.classList.remove('neu'); void knopf.offsetWidth; knopf.style.setProperty('--auftritt', ms + 'ms'); knopf.classList.add('neu'); bald.set(knopf, performance.now() + ms); setTimeout(() => performance.now() >= bald.get(knopf) && knopf.classList.remove('neu'), ms + 40);
  wache ||= addEventListener('click', e => { const k = e.target.closest?.('button'); if (k && performance.now() < (bald.get(k) || 0)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true) || true;
}
export function wer(t = '') { const e = document.getElementById('wer'); if (e.textContent === t && e.hidden === !t) return false; e.textContent = t; e.hidden = !t; return true; }
export const namen = l => `<dl class="namen">${l.map(([j, n, t]) => `<dt>${j}</dt><dd><b>${n}</b> ${t}</dd>`).join('')}</dl>`;
