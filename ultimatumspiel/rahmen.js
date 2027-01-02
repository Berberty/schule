// Gemeinsamer Ablauf der Psychologie-Stationen: erst selbst machen, dann erfahren, was dahintersteckt. Nichts wird gespeichert oder verschickt.
// Ein Schritt: text(), knopf() (leer = kein Knopf), blau (Knopf ist kein nächster Schritt), lauf() [Name, Wert, Anteil], wahl() [[Aufschrift, gewählt, gesperrt], …], waehle(i),
// danach(feld) nach jedem Zeichnen. weiter, waehle und klick dürfen die Nummer eines Schritts zurückgeben, dann geht es dorthin
// takt gibt true zurück, wenn neu gezeichnet werden soll, { geh: Nummer }, wenn der Ablauf von selbst dorthin geht, 'neu', wenn dabei der gelbe Knopf von selbst erscheint (er nimmt dann kurz keinen Tipp an)
// feld() (HTML in der freien Fläche), klick(element), ein(zurueck), weiter() und zurueck() (true: selbst behandelt, Zahl: zu diesem Schritt), takt(dt), teil() (0 bis 1, wie weit im Schritt), freiTeil
import { oeffne, weit, heim } from './schluss.js';
import { Ton } from './ton.js';
const { min, max, exp } = Math;
export const $ = i => document.getElementById(i), ton = new Ton(), F = { x: 0, y: 0, w: 1, h: 1 }, Z = { st: 0 };
export const wischfest = e => e.addEventListener('touchmove', t => { if (t.cancelable) t.preventDefault(); }, { passive: false });      // wie in physik/versuch-stil/buehne.js, hier ohne 3D
export function starte({ schritte, schluss, erfinder, belege, male, tipp }) {
  const FREI = schritte.findIndex(q => q.freiTeil), LETZT = FREI - 1, s = () => schritte[Z.st], g = $('gl'), c = g.getContext('2d'); let frei = F, seit = 0, feldJetzt = '', wahlJetzt = '', satzJetzt = '', dann = null, amEnde = false, dichte = 1;
  // ---------- Anzeige ----------
  function zeige() {
    const q = s(), k = q.knopf?.() || '', b = $('eins'); document.body.classList.toggle('idle', Z.st === 0); $('zurueck').hidden = Z.st === 0; b.hidden = !k; if (b.textContent !== k) b.textContent = k; b.classList.toggle('gold', !q.blau?.());
    const t = q.text(); if (t !== satzJetzt) { satzJetzt = t; $('satz').innerHTML = `<p>${t}</p>`; }
    const w = q.wahl?.() || [], h = w.map(([n, an, zu]) => `<button aria-pressed="${!!an}"${zu ? ' disabled' : ''}>${n}</button>`).join(''); if (h !== wahlJetzt) { wahlJetzt = h; $('wahl').innerHTML = h; $('wahl').style.gridTemplateColumns = `repeat(${w.length},minmax(0,1fr))`; } $('wahl').hidden = !h;
    const f = q.feld?.() || ''; if (f !== feldJetzt) { feldJetzt = f; $('feld').innerHTML = f; } $('feld').hidden = !f; q.danach?.($('feld')); laeuft(); weit($('unten'), q.freiTeil ? null : (Z.st + (q.teil?.() || 0)) / LETZT); platz();
  }
  function laeuft() { const l = s().lauf?.(), e = $('lauf'); e.hidden = !l; if (l) { e.children[0].textContent = l[0]; e.children[1].textContent = l[1]; e.querySelector('i').style.width = l[2] * 100 + '%'; } }
  function platz() {
    const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), k = $('karte').hidden ? null : $('karte').getBoundingClientRect(), quer = u.left > w * .3, flach = quer && h <= 520, ti = $('titel').getBoundingClientRect(), l = flach ? 66 : 0, o = Z.st === 0 && !quer && ti.height ? ti.bottom + 4 : flach ? 8 : 58; let r = quer ? u.left : w, b = quer ? h - 10 : u.top - 6;
    if (k) { if (quer) r = min(r, k.left); else b = min(b, max(k.top - 6, o + 120)); } frei = { x: l, y: o, w: max(180, r - l), h: max(110, b - o) }; if (!F.da) { Object.assign(F, frei); F.da = true; } const e = $('feld').style; e.left = frei.x + 'px'; e.top = frei.y + 'px'; e.width = frei.w + 'px'; e.height = frei.h + 'px';
  }
  // ---------- von Schritt zu Schritt ----------
  function geh(n, zurueck) { Z.st = n; seit = performance.now(); s().ein?.(!!zurueck); zeige(); if ($('karte').hidden && !$('eins').hidden) $('eins').focus({ preventScroll: true }); }
  const frueh = () => performance.now() - seit < 320;                            // der zweite Tipp eines Doppeltipps löst nichts aus
  function los() { if (frueh()) return; const q = s(); ton.start(); const r = q.weiter?.(); if (typeof r === 'number') return geh(r); if (r) { seit = performance.now(); return zeige(); } if (q.freiTeil || Z.st >= LETZT) return abschluss(); geh(Z.st + 1); }
  function zurueck() { ton.start(); if (!$('karte').hidden) return zu(); const q = s(), r = q.zurueck?.(); if (typeof r === 'number') return geh(r, true); if (r) { seit = performance.now(); return zeige(); } if (q.freiTeil) return abschluss(); if (Z.st) geh(Z.st - 1, true); }
  // ---------- Tafeln ----------
  function abschluss() { amEnde = true; ton.gut(); const raus = f => { amEnde = false; dann = f; zu(); }; oeffne($('karte'), { ...schluss, mehr: [['frei', schluss.frei], ['namen', 'Wer hat es entdeckt?'], ['belegt', 'Was ist belegt?']] }, { zurueck: () => raus(Z.st === FREI ? () => geh(LETZT, true) : null), fertig: heim, frei: () => raus(() => geh(FREI)), namen: () => tafel('Wer hat es entdeckt?', `<dl class="namen">${erfinder.map(([j, n, t]) => `<dt>${j}</dt><dd><b>${n}</b> ${t}</dd>`).join('')}</dl>`), belegt: () => tafel('Was ist belegt?', `<ul>${belege.map(t => `<li>${t}</li>`).join('')}</ul>`) }); platz(); }
  function zu() { $('karte').hidden = true; document.body.classList.remove('tafelauf'); seit = performance.now(); zeige(); const f = dann || (amEnde ? abschluss : null); dann = null; if (f) f(); else $('eins').focus({ preventScroll: true }); }
  function tafel(titel, html) { const k = $('karte'); k.classList.remove('ende'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2>${titel}</h2>${html}<div class="reihe"><button class="gold">Zum Abschluss</button></div>`; k.hidden = false; k.scrollTop = 0; k.setAttribute('aria-label', titel); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true }); k.querySelector('.zu').onclick = k.querySelector('.gold').onclick = zu; platz(); }
  // ---------- Takt ----------
  let alt = 0; function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.1, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (!document.hidden) { bewege(dt); zeichne(); } }
  function bewege(dt) { const k = 1 - exp(-dt * 8); for (const i of ['x', 'y', 'w', 'h']) F[i] += (frei[i] - F[i]) * k; const r = s().takt?.(dt); if (r?.geh !== undefined) geh(r.geh); else if (r) { zeige(); if (r === 'neu') { seit = performance.now() + 450; const e = $('eins'); e.classList.remove('neu'); void e.offsetWidth; e.style.setProperty('--auftritt', '770ms'); e.classList.add('neu'); setTimeout(() => e.classList.remove('neu'), 800); } } laeuft(); male.takt?.(dt); }
  function zeichne() { const w = innerWidth, h = innerHeight, d = min(2.5, devicePixelRatio || 1); if (g.width !== Math.round(w * d) || g.height !== Math.round(h * d) || d !== dichte) { g.width = Math.round(w * d); g.height = Math.round(h * d); dichte = d; } c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); male(c, F, w, h); }
  // ---------- Bedienung ----------
  addEventListener('resize', () => { platz(); Object.assign(F, frei); }); $('eins').onclick = los; $('zurueck').onclick = zurueck; wischfest(g);
  $('wahl').onclick = e => { const b = e.target.closest('button'); if (!b || frueh()) return; ton.start(); seit = performance.now(); const r = s().waehle([...$('wahl').children].indexOf(b)); if (r === 'weiter') geh(Z.st + 1); else if (typeof r === 'number') geh(r); else zeige(); };
  $('feld').onclick = e => { const b = e.target.closest('button'); if (!b) return; ton.start(); const r = s().klick?.(b); if (typeof r === 'number') geh(r); else zeige(); }; g.onclick = e => { ton.start(); if (tipp?.(e.clientX, e.clientY)) zeige(); };
  $('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !$('karte').hidden) zu(); }); for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });
  (async () => {
    try { await Promise.race([Promise.all(['600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '500 19px Barlow'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch { /* ohne eigene Schrift */ }
    { const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); } $('eins').disabled = false; s().ein?.(false); zeige(); requestAnimationFrame(frame);
  })();
}
