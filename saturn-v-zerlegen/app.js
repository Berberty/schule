// Ablauf: Rakete ansehen, Ebene für Ebene zerlegen, jedes Teil einzeln untersuchen. Der Schieber und der gelbe Knopf bestimmen das Tempo, nichts schaltet von selbst weiter.
import * as T from '../saturn-v/lib/three.module.min.js';
import { zeichner, aufsBild } from './buehne.js';
import { finger, versatz, schalter } from './glas.js';
import { Bausatz } from './bausatz.js';
import { stoffe, studio } from './stoffe.js';
import { rakete } from './rakete.js';
import { QUELLE, ECHT } from './quellen.js';
import { SICHT } from './sicht.js';
import { Aktion, STOFF } from './aktion.js';
const $ = i => document.getElementById(i), { min, max, exp, abs, sin, cos, tan, hypot, PI, round } = Math, NB = '\u00a0', v = (x, y, z) => new T.Vector3(x, y, z);
let kopfU = 0, B, R, szene, kam, start = true, allein = false, offen = false, frei = null, zoom = 1, lage = null, still = 0, dichte = 2, zeigModus, neu = true, groesse = '', letzterGrad = -1, A, akt = null;
const DREH = { a: .8, b: .12 }, WEG = new T.Vector3(), komma = x => String(x).replace('.', ',');
const kg = m => m >= 9500 ? komma(round(m / 1000)) + NB + 't' : m >= 1000 ? komma(round(m / 100) / 10) + NB + 't' : m >= 10 ? round(m) + NB + 'kg' : m >= 1 ? komma(round(m * 10) / 10) + NB + 'kg' : round(m * 1000) + NB + 'g';
const name = k => k.n, zahl = n => n.toLocaleString('de-DE').replace(/\./g, n >= 1e4 ? NB : '');

// ---------- Blick ----------
function sicht(kasten, luft) { const w = innerWidth, h = innerHeight, f = frei, a = DREH.a, b = DREH.b, m = kasten.getCenter(v(0, 0, 0)), g = kasten.getSize(v(0, 0, 0)), br = hypot(g.x * cos(a), g.z * sin(a)), ho = g.y * cos(b) + hypot(g.x * sin(a), g.z * cos(a)) * abs(sin(b)), d = max(ho * luft * h / f.h, br * luft * h / f.w) / 2 / tan(PI / 12) / zoom + max(g.x, g.z) * .32; return { m, d: max(d, .05), a, b, x: f.x + f.w / 2 - w / 2, y: f.y + f.h / 2 - h / 2, g: max(g.x, g.y, g.z) }; }
const gemischt = k => { const a = B.kasten(k, 1).clone(), b = B.kasten(k, 2), t = min(1, B.fern ?? 0), s = t * t * (3 - 2 * t); a.min.lerp(b.min, s); a.max.lerp(b.max, s); if (!k.eltern && B.reihenkasten) { const u = min(1, B.neben * 1.5); a.min.lerp(B.reihenkasten.min, u); a.max.lerp(B.reihenkasten.max, u); } return a; }, einzeln = k => !!k.bau || !geht(k);
function kasten() {
  const k = B.fokus; if (akt) return A.kasten(); if (B.wahl && !allein) { const b = B.umriss(B.wahl); return b.isEmpty() ? B.kasten(k) : b; } if (k.bau) return B.kasten(k); const z = k.ziel ?? 0; if (z <= 0 && k.auf <= 0) return B.kasten(k); const a = B.kasten(k), b = B.tief > 0 ? gemischt(k) : B.kasten(k, 1), t = max(k.auf, k.griff ? 0 : z), q = a.clone(); q.min.lerp(b.min, t); q.max.lerp(b.max, t); return q;
}
function ziel() { const s = B.wahl && !allein, q = sicht(kasten(), start ? 1.06 : akt ? 1.06 : s ? 1.75 : allein ? 1.3 : 1.12); q.m.add(WEG); return q; }
function setze(p) { const w = innerWidth, h = innerHeight; kam.aspect = w / h; kam.position.set(sin(p.a) * cos(p.b), sin(p.b), cos(p.a) * cos(p.b)).multiplyScalar(p.d).add(p.m); kam.lookAt(p.m); if (akt && A.rollen) kam.rotateZ(A.rollen); const k = B.kastenSicht || 1; kam.near = max(p.d * .01, .004); kam.far = p.d * 3 + p.g * 6 + k; kam.setViewOffset(w, h, -p.x, -p.y, w, h); kam.updateMatrixWorld(); szene.environmentRotation.y = p.a; for (const l of szene.userData.mit) { const [a, b] = l.userData.w; l.position.set(sin(p.a + a) * cos(b), sin(b), cos(p.a + a) * cos(b)).multiplyScalar(50).add(p.m); l.target.position.copy(p.m); l.target.updateMatrixWorld(); } }

// ---------- Bedienen ----------
const geht = k => B.oeffenbar(k), kinder = k => [...k.kinder].sort((a, b) => (a.r === 'f') - (b.r === 'f') || (a.z ?? 0) - (b.z ?? 0));
function blende() { const c = $('blende'), g = c.getContext('2d'), q = R.domElement; c.width = q.width; c.height = q.height; if (!lage) return; zeichne(); g.drawImage(q, 0, 0); c.classList.remove('weg'); c.style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.add('weg'); c.style.opacity = 0; })); }
const gerade = () => { zoom = 1; WEG.set(0, 0, 0); };
// Den Blick in das Bild eines Exemplars umrechnen (rein) oder zurück (raus), damit beim Wechsel nichts springt
function umrechnen(M, raus) { if (!lage) return; const m = raus ? M : M.clone().invert(), r = v(sin(lage.a) * cos(lage.b), sin(lage.b), cos(lage.a) * cos(lage.b)).transformDirection(m), b = Math.asin(max(-1, min(1, r.y))), a = Math.atan2(r.x, r.z), da = a - lage.a; lage.m.applyMatrix4(m); lage.a = a; lage.b = b; DREH.a += da; DREH.b = max(-1.2, min(1.35, b)); }
function hinein(k, i, auf) {          // ein Teil oder eine Baugruppe allein zeigen
  blende(); const w = { k, i: i || 0 }; if (k.eltern === B.fokus) { umrechnen(B.lage(w)); k.woher = i || 0; } else k.woher = null; eben(); B.fokus = k; B.wahl = null; allein = einzeln(k) || !auf; if (!k.bau) { k.auf = 0; k.ziel = allein ? 0 : 1; } gerade(); start = false; neu = true; zeige();
}
// Die Ansicht „alles zerlegt“ sofort beenden
function eben() { if (B.tief > 0 || B.offenAlles) for (const q of B.alle) if (q.kinder && q !== B.fokus) q.auf = q.ziel = 0; B.tief = 0; B.fern = 0; B.offenAlles = false; }
function hinaus() {
  const k = B.fokus, p = k.eltern; if (!p) return; blende(); eben(); if (k.kinder) { k.auf = 0; k.ziel = 0; } B.fokus = p; p.ziel = 1; p.auf = 1; allein = false; const i = k.woher ?? 0; if (k.woher != null) umrechnen(B.lage({ k, i }), true); B.wahl = { k, i }; gerade(); neu = true; zeige();
}
function waehle(w) { if (allein) return; B.wahl = w; gerade(); neu = true; zeige(); }
function weiterTeil(s = 1) {
  const ein = allein && einzeln(B.fokus), k = ein ? B.fokus.eltern : B.fokus, l = kinder(k), da = ein ? B.fokus : B.wahl?.k, j = (l.indexOf(da) + s + l.length) % l.length, q = l[j];
  if (ein) { if (!einzeln(q)) { blende(); B.fokus = k; k.auf = k.ziel = 1; allein = false; B.wahl = { k: q, i: 0 }; } else { blende(); B.fokus = q; q.woher = 0; DREH.a = .6; DREH.b = .2; lage = null; } gerade(); neu = true; return zeige(); } waehle({ k: q, i: 0 });
}
function haupt() {
  if (akt) { A.neu(); still = 0; return; }
  const k = B.fokus, w = B.wahl; if (start) { start = false; k.ziel = 1; gerade(); return zeige(); }
  if (allein && einzeln(k)) return weiterTeil(); if (allein) { allein = false; k.ziel = 1; return zeige(); } if (w) return hinein(w.k, w.i, !einzeln(w.k)); if (k.ziel < 1) { k.ziel = 1; gerade(); return zeige(); } waehle({ k: kinder(k)[0], i: 0 });
}
function zurueck() { if (akt) return ausAktion(); const k = B.fokus; if (B.wahl && !allein) return waehle(null); if (B.offenAlles) return stelleAlles(false); if (k.eltern) return hinaus(); if (k.ziel > 0 || k.auf > 0) { k.ziel = 0; gerade(); return zeige(); } start = true; gerade(); DREH.a = .8; DREH.b = .12; zeige(); }
function stelleModus(e) { B.experte = e; B.vergiss(); if (!e) while (B.fokus.eltern && (B.fokus.eltern.x || B.fokus.x && B.fokus.auf > 0)) hinaus(); if (B.wahl && B.verborgen(B.wahl.k)) B.wahl = null; neu = true; zeige(); }
function stelleAlles(an) { B.offenAlles = an; B.wahl = null; if (an) { if (!B.fokus.eltern) { B.breit = frei.w / frei.h; B.vergiss(); B.spalten(); const v = DREH.a % (2 * PI); DREH.a -= v; if (lage) lage.a -= v; if (v > PI) { DREH.a += 2 * PI; } DREH.b = .1; } B.tief = max(B.tief, 1e-3); B.stelleTief(); } gerade(); neu = true; zeige(); }

// „In Aktion“: das Teil arbeitet an seinem Platz. Danach geht es genau dorthin zurück, wo man war
const dran = () => allein ? B.fokus : B.wahl?.k || (B.fokus.eltern && !B.offenAlles ? B.fokus : null);
function aktion(wahl = 0) {
  const k = akt ? akt.k : dran(), f = k && A.fuer(k); if (!f) return; blende(); if (!akt) { akt = { k, fokus: B.fokus, wahl: B.wahl, allein, auf: B.fokus.auf, ziel: B.fokus.ziel, a: DREH.a, b: DREH.b, offen: B.offenAlles, tief: B.tief }; if (B.tief > 0) eben(); } allein = true; A.starte(k, wahl); if (!akt.lief) { [DREH.a, DREH.b] = A.blick; gerade(); lage = null; akt.lief = true; } neu = false; zeige();
}
function ausAktion() { const z = akt; if (!z) return; blende(); A.ende(); akt = null; B.fokus = z.fokus; B.wahl = z.wahl; allein = z.allein; if (z.fokus.kinder) { z.fokus.auf = z.auf; z.fokus.ziel = z.ziel; } if (z.offen) { B.offenAlles = true; B.tief = z.tief; B.stelleTief(); } DREH.a = z.a; DREH.b = z.b; gerade(); lage = null; neu = true; zeige(); }

// ---------- Anzeige ----------
function werte(k, kurz) { const l = [], j = k.lagen.length; if (k.m) l.push((k.mu ? 'etwa ' : '') + kg(k.m) + (j > 1 ? ' je Stück' : '')); if (k.d) l.push(k.d); if (!kurz && j > 1) l.push(j + NB + 'Stück'); return l; }
function blatt(k) {
  const z = []; const e = B.experte, j = k.lagen.length, g = k.bau && B.kasten(k).getSize(v(0, 0, 0)), L = x => x >= 1 ? komma(round(x * 100) / 100) + NB + 'm' : komma(round(x * 1000) / 10) + NB + 'cm'; if (k.en) z.push(['Im Original', k.en]);
  z.push(['Anzahl', k.zahl === 1 ? 'einmal in der Rakete' : zahl(k.zahl) + '-mal in der Rakete' + (k.zahl !== j && j > 1 ? `, je ${j} zusammen` : '')]); if (k.zahl2) z.push(['Darin', zahl(k.zahl2) + NB + (k.zt || 'Stück')]); if (k.m) z.push(['Masse', (k.mu ? '<i>unsicher:</i> ' : '') + kg(k.m) + (e ? ` (${zahl(round(k.m / .45359))}${NB}Pfund)` : '')]); if (k.d) z.push(['Maße', (k.du ? '<i>geschätzt:</i> ' : '') + k.d]); else if (g) z.push(['Im Modell', `${L(max(g.x, g.z))} breit, ${L(g.y)} hoch`]);
  if (k.w) z.push(['Werkstoff', (k.wu ? '<i>nicht aus dem Original:</i> ' : '') + k.w]); if (e && k.e) z.push(['Genauer', k.e]); if (e) z.push(['Quelle', k.q ? k.q.split(' ').map(q => QUELLE[q]).join('; ') : '<i>eigene Ergänzung, kein Beleg gelesen</i>']); return `<dl id="blatt">${z.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
}
function zeige() {
  still = 0; document.body.classList.toggle('aktion', !!akt); if (akt) return zeigeAktion(); const k = B.fokus, w = B.wahl?.k, c = document.body.classList, auf = k.ziel > 0; c.toggle('idle', start); c.toggle('gewaehlt', !!w || allein && einzeln(k)); c.toggle('allein', allein); c.toggle('wurzel', auf && !w && !allein && k.kinder.some(geht)); c.toggle('ganz', B.offenAlles); c.toggle('oben', start || !k.eltern && !w);
  const t = allein ? k : w || (k.eltern || !start ? k : null), e = B.experte; let s = '';
  if (start) s = `<p>110,6${NB}Meter hoch und aus mehr als drei Millionen Teilen gebaut. ${e ? `Hier lassen sich <b>${zahl(B.stueck)}</b> Teile einzeln herausnehmen` : `Hier lassen sich die wichtigsten herausnehmen, als Experte <b>${zahl(B.stueck)}</b>`}.</p>`;
  else if (t) s = w ? `<p><b class="teil">${t.n}${e && t.en ? `<small>${t.en}</small>` : ''}</b></p>` : ''; if (t && !start) { if (!allein && werte(t).length && (e || w)) s += `<div class="werte">${werte(t).map(q => `<span>${q}</span>`).join('')}</div>`; s += `<p>${B.offenAlles ? 'Tipp auf ein Teil, um zu sehen, was es ist.' : !w && auf && !k.eltern ? 'Tipp auf ein Teil. Du kannst es weiter zerlegen oder ihm bei der Arbeit zusehen.' : t.k || ''}</p>`; if (allein) s += blatt(t); }
  $('satz').innerHTML = s; const weg = []; for (let q = k; q; q = q.eltern) weg.unshift(q); $('pfad').replaceChildren(...weg.flatMap((q, i) => { const l = q === k ? Object.assign(document.createElement('b'), { textContent: q.eltern ? q.n : 'Saturn V' }) : Object.assign(document.createElement('button'), { textContent: q.eltern ? q.n : 'Saturn V', onclick: () => { while (B.fokus !== q) hinaus(); B.wahl = null; zeige(); } }); return i ? [Object.assign(document.createElement('i'), { textContent: '›' }), l] : [l]; })); $('pfad').hidden = weg.length < 2; $('pfad').scrollLeft = 1e4;
  $('los').textContent = start ? 'Rakete zerlegen' : allein ? 'Nächstes Teil' : w ? einzeln(w) ? 'Genau untersuchen' : 'Weiter zerlegen' : !auf ? 'Zerlegen' : 'Teil\u00a0für\u00a0Teil'; $('naechst').hidden = allein; $('mit').hidden = true; { const k = dran(), an = !start && k && A.fuer(k); $('aktion').hidden = !an; c.toggle('kann', !!an); } $('alles').textContent = B.offenAlles ? 'Zurücklegen' : 'Alles zerlegen'; zeigModus(B.experte); platz();
}
function zeigeAktion() {
  const k = akt.k, f = A.an, w = f.A.wahl?.(k), c = document.body.classList; c.remove('idle', 'wurzel', 'ganz', 'oben'); c.add('allein', 'gewaehlt');
  $('satz').innerHTML = `<p><b class="teil">${k.n}</b></p><p>${typeof f.satz === 'function' ? f.satz(A.wahl) : f.satz}</p>${A.stoffe.size ? `<div class="farben">${[...A.stoffe].map(s => `<span><i style="background:${STOFF[s][0]}"></i>${STOFF[s][1]}</span>`).join('')}</div>` : ''}`; $('pfad').hidden = true;
  const m = $('mit'); m.hidden = !w; if (w) { m.innerHTML = w.map((n, i) => `<button aria-pressed="${i === A.wahl}">${n}</button>`).join(''); [...m.children].forEach((b, i) => b.onclick = () => { if (i !== A.wahl) aktion(i); }); } $('los').textContent = 'Noch einmal'; $('aktion').hidden = true; $('naechst').hidden = true; platz();
}
function tafel(von, titel, inhalt) { offen = von; const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">${titel}</h2>${inhalt}`; k.hidden = false; k.scrollTop = 0; document.body.classList.add('tafelauf'); k.querySelector('.zu').onclick = zu; k.focus({ preventScroll: true }); }
function zu() { const o = offen; offen = false; $('karte').hidden = true; document.body.classList.remove('tafelauf'); $(o).focus({ preventScroll: true }); platz(); }
function platz() { still = 0; const w = innerWidth, h = innerHeight, u = $('unten').getBoundingClientRect(), quer = u.left > w * .3, kopf = document.querySelector('.npm-zeile'), ti = $('titel').getBoundingClientRect(); kopfU = kopf ? kopf.getBoundingClientRect().bottom : 0; let o = start && kopf ? kopf.getBoundingClientRect().bottom + 6 : 12; if (start && !quer && ti.height && ti.bottom < h * .4) o = ti.bottom + 4; const b = quer ? h - 10 : u.top - 8; frei = { x: 0, y: o, w: max(160, quer ? u.left : w), h: max(120, b - o) }; }
addEventListener('resize', platz);

// Schilder: Namen der Teile dieser Ebene, mit Strich, ohne sich zu überlappen
const feld = new Map();
function schilder() {
  const k = B.fokus, an = !start && !allein && !offen && !B.offenAlles && k.auf >= 1 && k.ziel >= 1, l = []; let s = '';
  if (an && !B.wahl) for (const q of k.kinder) { const W = { k: q, i: 0 }; let best = null; for (let i = 0; i < min(q.lagen.length, 24); i++) { const b = B.kasten(q).getCenter(v(0, 0, 0)).applyMatrix4(B.lage({ k: q, i })), p = aufsBild(b, kam, innerWidth, innerHeight), t = b.distanceTo(kam.position); if (!best || t < best.t - 1e-3) best = { ...p, t, i }; } W.i = best.i; if (best.x > 4 && best.x < frei.x + frei.w - 4 && best.y > frei.y && best.y < frei.y + frei.h) l.push({ q, W, x: best.x, y: best.y }); }
  const r = frei.x + frei.w, mitte = frei.x + frei.w / 2, H = 25; for (const e of feld.values()) e.hidden = true; for (const e of l) { e.g = B.kasten(e.q).getSize(v(0, 0, 0)).length(); let b = feld.get(e.q); if (!b) { b = document.createElement('button'); b.textContent = e.q.n; feld.set(e.q, b); $('schilder').append(b); } b.hidden = false; e.b = b; e.br = b.offsetWidth; b.hidden = true; }
  const voll = []; for (const e of l.sort((a, b) => b.g - a.g)) { for (const i of e.x < mitte ? [0, 1] : [1, 0]) { const X = i ? r - 6 - e.br : 6, Y = max(frei.y + 14, min(frei.y + frei.h - 12, e.y)), x0 = i ? X - 2 : X + e.br + 2; if (!i && Y < kopfU + 15) continue; if ((i ? e.x > x0 : e.x < x0) && l.length > 12 || voll.some(q => abs(q.Y - Y) < H && X < q.X + q.br + 8 && q.X < X + e.br + 8)) continue; voll.push({ X, Y, br: e.br }); e.b.hidden = false; e.b.onclick = () => waehle(e.W); e.b.style.transform = `translate(${X}px,${Y}px) translateY(-50%)`; if (i ? e.x < x0 : e.x > x0) s += `<path d="M${x0.toFixed(1)} ${Y.toFixed(1)}L${e.x.toFixed(1)} ${e.y.toFixed(1)}"/><circle cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="2.6"/>`; break; } }
  if (allein && lage && !akt) { const p = 2 * lage.d * tan(PI / 12) / innerHeight, roh = p * frei.w * .3, st = [.01, .02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50].filter(q => q <= roh).at(-1) || .005, br = st / p, y = frei.y + frei.h - 8, x = frei.x + frei.w - 16 - br; s += `<path class="mass" d="M${x} ${y - 5}v5h${br}v-5"/><text x="${x + br / 2}" y="${y - 7}" text-anchor="middle">${st >= 1 ? st + ' m' : round(st * 100) + ' cm'}</text>`; }
  $('linien').innerHTML = s;
}

// ---------- Takt ----------
function bewege(dt) {
  const k = B.fokus; if (akt) { A.takt(min(dt, .05)); still = 0; } if (!akt && k.kinder && B.tief !== (B.offenAlles ? 1 : 0)) { const t = (B.ebenen() + 1) * 2; B.tief = B.offenAlles ? min(1, B.tief + dt / t) : max(0, B.tief - dt / t * 2); B.stelleTief(); if (!B.tief) for (const q of B.alle) if (q.kinder && q !== k) q.auf = q.ziel = 0; neu = true; }
  if (k.kinder && k.auf !== k.ziel && !k.griff && !B.tief) { B.plan(k, 1); const n = k.zuege.length, t = min(9, 1.3 + n * .42) * (k.ziel < k.auf ? .5 : 1); k.auf = k.ziel > k.auf ? min(k.ziel, k.auf + dt / t) : max(k.ziel, k.auf - dt / t); neu = true; }
  if (neu) { B.stelle(); neu = false; still = 0; } if (k.kinder && letzterGrad !== k.auf) { letzterGrad = k.auf; if (!k.griff) $('auf').value = round(k.auf * 1000); }
  const q = ziel(), e = 1 - exp(-dt / .28), s = 1 - exp(-dt / .08); if (!lage) lage = q; const alt = lage.d + lage.m.x + lage.m.y * 3 + lage.a * 5 + lage.b * 7 + lage.x + lage.y; lage.m.lerp(q.m, e); lage.d *= (q.d / lage.d) ** e; lage.g += (q.g - lage.g) * e; lage.x += (q.x - lage.x) * e; lage.y += (q.y - lage.y) * e; lage.a += (q.a - lage.a) * s; lage.b += (q.b - lage.b) * s; if (abs(alt - (lage.d + lage.m.x + lage.m.y * 3 + lage.a * 5 + lage.b * 7 + lage.x + lage.y)) > 1e-5 * lage.d) still = 0;
}
function zeichne() { const d = min(devicePixelRatio || 1, dichte), g = [innerWidth, innerHeight, d].join(); if (g !== groesse) { groesse = g; R.setPixelRatio(d); R.setSize(innerWidth, innerHeight, false); } setze(lage); if (akt) A.uH.value = innerHeight * d; B.klein(2 * max(lage.d - lage.g * .6, lage.d * .2) * tan(PI / 12) / innerHeight); R.render(szene, kam); schilder(); }
let alt = 0, takt = 0, traege = 0;
function frame(j) { requestAnimationFrame(frame); const dt = min(.1, max(.001, (j - alt) / 1000)); alt = j; if (!B || document.hidden) return; bewege(dt); if (still++ > 3) return; zeichne(); takt += (dt - takt) * .05; traege = takt > .05 ? traege + dt : 0; if (traege > 1.5 && dichte > 1) { dichte = max(1, dichte - .5); traege = 0; } }
function schieb(x, y) { if (offen || !lage) return; const a = WEG.clone(), k = kasten(), m = k.getCenter(v(0, 0, 0)); WEG.add(versatz(kam, lage.d, x, y, innerHeight)); k.clampPoint(WEG.clone().add(m), WEG).sub(m); lage.m.add(WEG).sub(a); still = 0; }
function zoome(f, x, y) { if (offen || !lage) return; const d = lage.d, z = ziel().d; zoom = max(.5, min(60, zoom * f)); lage.d *= ziel().d / z; const q = 1 - d / lage.d; schieb((x - innerWidth / 2 - lage.x) * q, (y - innerHeight / 2 - lage.y) * q); }

try {
  const bild = new T.TextureLoader().load(new URL('saturn-v/saturn.jpg', document.baseURI).href, () => still = 0); bild.colorSpace = T.SRGBColorSpace; bild.wrapS = T.RepeatWrapping; bild.anisotropy = 8;
  R = zeichner($('gl')); R.shadowMap.enabled = false; szene = new T.Scene(); studio(R, szene); R.domElement.addEventListener('webglcontextrestored', () => { studio(R, szene); still = 0; }); const mit = []; for (const [f, i, a, b] of [['#fff0dc', 2.3, .75, .75], ['#9dbcff', 1.5, -2.3, .35], ['#dfe9ff', .5, -.7, -.2]]) { const l = new T.DirectionalLight(f, i); l.userData.w = [a, b]; mit.push(l); szene.add(l, l.target); } szene.userData.mit = mit;
  kam = new T.PerspectiveCamera(30, 1, .05, 500); B = new Bausatz(rakete(), stoffe(bild), SICHT); szene.add(B.welt); A = new Aktion(B, szene); R.localClippingEnabled = true;
  finger($('gl'), { dreh: (x, y) => { DREH.a -= x * .009; DREH.b = max(-1.2, min(1.35, DREH.b + y * .006)); still = 0; }, zoom: zoome, schieb, tipp: (x, y) => { if (offen || start || allein) return; const w = B.treffer(x, y, innerWidth, innerHeight, kam); if (!w && !B.wahl) return; waehle(w && B.wahl && w.k === B.wahl.k && w.i === B.wahl.i ? w : w); } });
  const s = $('auf'); s.oninput = () => { const k = B.fokus; eben(); k.griff = true; k.auf = s.value / 1000; k.ziel = k.auf > 0 ? 1 : 0; if (B.wahl) { B.wahl = null; zeige(); } neu = true; }; s.onchange = () => { const k = B.fokus; k.griff = false; k.ziel = k.auf; zeige(); };
  zeigModus = schalter($('modus'), 'Laie', 'Experte', stelleModus); $('los').onclick = haupt; $('back').onclick = zurueck; $('naechst').onclick = () => weiterTeil(); $('aktion').onclick = () => aktion(); $('alles').onclick = () => stelleAlles(!B.offenAlles); $('echt').onclick = () => tafel('echt', 'Was ist echt?', ECHT(B)); addEventListener('keydown', e => { if (e.key === 'Escape') offen ? zu() : zurueck(); });
  const fuss = document.querySelector('.npm-fuss'); if (fuss) $('unten').append(fuss); $('los').disabled = false; zeige(); requestAnimationFrame(frame); document.fonts?.ready.then(platz);
} catch (e) { console.error(e); $('ohne3d').hidden = false; $('los').textContent = 'Ohne 3D geht es hier nicht'; }
