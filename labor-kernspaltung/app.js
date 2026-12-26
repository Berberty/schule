// Ablauf: Portion einschieben, zählen, Zeit vergehen lassen, vergleichen. Nichts wird gespeichert.
import * as P from './physik.js';
import { Szene, ORT, V, FARBE, ROEM } from './szene.js';
import { Ton } from './ton.js';
import { BILD } from './daten/felder.js';
const ORDNER = 'labor-kernspaltung/daten/';
const $ = i => document.getElementById(i), { min, max, abs, round, PI, floor, sqrt } = Math, NB = '\u00a0';
const br = (a, b) => `<span class="br"><i>${a}</i><i>${b}</i></span>`, komma = (x, n = 1) => String(+x.toFixed(n)).replace('.', ',');
const ton = new Ton(); let S, z = 'intro', t = P.FERTIG, wahl = -1, buch = [], wach = 9, lauf = null, reise = null, satzT = 0, zahl = null, auto = null, frei = null;
const q = { nr: 0, stufe: 'neu', erst: true }; let meit = 0;
const MUSEUM = location.hash === '#museum' && parent !== window && parent; if (MUSEUM) { document.body.classList.add('museum'); $('intro').hidden = true; }

// ---------- Bilder, Zeit ----------
const lade = b => b && new Promise((ja, nein) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => 0).then(() => ja({ img: i, feld: b.feld })); i.onerror = () => nein(new Error(b.datei)); i.src = window.BILDER?.[b.datei] || ORDNER + b.datei; });
const START = 14, stunde = x => (START + x) % 24, tag = x => 17 + floor((START + x) / 24), WT = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
const uhrzeit = x => { const m = round(stunde(x) * 60 + 1e-6) % 1440; return `${floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; }, datum = x => `${WT[(tag(x) + 3) % 7]}, ${tag(x)}. Dez.`;
function zeigeZeit() { $('zeit').innerHTML = `<b>${uhrzeit(t)} Uhr</b>${datum(t)}`; if (!S) return; S.wanduhr(stunde(t)); S.licht_(stunde(t)); S.kalender(tag(t)); for (const b of $('vor').children) b.disabled = t + +b.dataset.h > ENDE; }

// ---------- Bedienteile ----------
$('proben').innerHTML = [-1, 0, 1, 2].map(i => `<button data-i="${i}" aria-label="${i < 0 ? 'Kein Schiffchen' : 'Portion ' + ROEM[i]}">${i < 0 ? 'Leer' : `<i style="background:${FARBE[i]}"></i>${ROEM[i]}`}</button>`).join('');
function zeigeWahl() { for (const b of $('proben').children) b.setAttribute('aria-pressed', +b.dataset.i === wahl); }
function satz(s, d = 3.4) { $('satz').innerHTML = s; $('satz').classList.toggle('da', !!s); satzT = d; }
function klasse() { const c = document.body.classList; c.toggle('idle', z === 'intro'); c.toggle('zaehlt', z === 'zaehl'); c.toggle('auto', !!auto); c.toggle('tropfen', !!meit); $('live').hidden = !auto; c.toggle('tafelauf', !$('karte').hidden || !$('heft').hidden); $('los').disabled = z !== 'bereit'; $('los').textContent = z === 'zaehl' ? 'Zählt …' : '10 Minuten zählen'; platz(); wach = 3; }
function platz() {                                                  // freie Fläche für das Bild, ohne Bedienfeld
  const w = innerWidth, h = innerHeight, o = min(52, h * .12), f = { x: 0, y: o, w, h: h - o }, k = [$('karte'), $('heft')].find(x => !x.hidden) || (auto ? $('live') : z === 'intro' ? $('in') : $('unten')), r = k.getBoundingClientRect();
  if (meit === 3.5) f.w = w; else if (r.width > w * .72 || k.id === 'unten' && h > 520) f.h = max(120, r.top - o); else if (z !== 'intro') f.w = max(180, r.left); else f.h = max(150, r.top - o);
  frei = f; if (S && !S.w) S.groesse(w, h, { ...f }); else if (S) S.groesse(w, h, S.frei); wach = 3;
}
addEventListener('resize', () => { platz(); if (S) S.frei = { ...frei }; ziel(); });

// ---------- Blick ----------
let blickAuf = 'raum';
function ziel(sofort) {
  if (!S) return;
  if (blickAuf === 'raum') S.richte(-.5, frei && frei.w > frei.h * .9 ? -21 : -17, 25.5, sofort, 2.1, .78);
  if (blickAuf === 'tisch') S.blick(ORT.tisch, .245, sofort, 1.7);
  if (blickAuf === 'wand') S.blick(ORT.wand, 1.02, sofort);
  if (blickAuf === 'rohr') S.blick(ORT.rohr, .15, sofort, 1.5);
}
const schau = (w, sofort) => { blickAuf = w; S.heim = true; ziel(sofort); wach = 3; };

// ---------- Versuch ----------
function lege(i, blick = true) { if (z !== 'bereit' || auto && blick) return; if (i !== wahl) ton.schieb(); wahl = i; S.wahl = i; S.offen = false; zahl = null; zeigeWahl(); if (blick) schau('tisch'); wach = 4; }
function klappe() { if (z !== 'bereit' || auto) return; S.offen = !S.offen; ton.blei(); zahl = null; if (S.offen) { schau('rohr'); satz('Das Zählrohr ist aus Aluminium, seine Wand nur 0,1' + NB + 'mm dick. Die Strahlung der Probe kommt hindurch.', 6); } else { schau('tisch'); satz(''); } }
function los() { if (z !== 'bereit') return; ton.start(); S.offen = false; zahl = null; satz(''); z = 'zaehl'; if (!auto && blickAuf !== 'tisch') schau('tisch'); lauf = { warte: 1, i: wahl, d: auto ? .30 : 4.4, u: 0, k: 0, n: P.wuerfle(P.erwartet(wahl, t, 10)), t0: t }; S.zaehler(0); S.stopp(0); klasse(); }
function zaehle(dt) {
  if (lauf.warte) { if (!S.bereit() || S.auf > .04) return; lauf.warte = 0; if (!auto) ton.blei(); lauf.zt = Array.from({ length: lauf.n }, Math.random).sort((a, b) => a - b); }
  lauf.u = min(1, lauf.u + dt / lauf.d); let k = lauf.k; while (k < lauf.n && lauf.zt[k] <= lauf.u) k++;
  if (floor(k / 5) !== floor(lauf.k / 5) && (!auto || k % 25 < 5)) ton.klick(auto ? .35 : 1); lauf.k = k; S.zaehler(k); S.stopp(lauf.u * 600); t = lauf.t0 + lauf.u / 6; zeigeZeit();
  if (lauf.u < 1) return; const m = { i: lauf.i, t: lauf.t0 + 1 / 12, n: lauf.n, r: lauf.n / 10 }; buch.push(m); lauf = null; z = 'bereit'; notiere(); klasse(); if (auto) { live(m); naechste(); return; } if (!$('heft').hidden) heft();
  ton.fertig(); zahl = m; dz.innerHTML = `${komma(m.r)}<b>Impulse pro Minute${m.i < 0 ? '<br>aus der Umgebung<br>(Nullrate)' : `<br>Portion ${ROEM[m.i]}`}</b>`; pruefeFrage();
}
function notiere() { S.schreibe(buch.map(m => [`${WT[(tag(m.t) + 3) % 7]} ${uhrzeit(m.t - 1 / 12)}`, m.i < 0 ? 'leer' : ROEM[m.i], komma(m.r)])); }
const ENDE = 76;                                                    // so weit reicht der Graph: Dienstag, 20. Dezember
function vor(h) { if (z !== 'bereit' || auto) return; if (t + h > ENDE) return satz('Nach drei Tagen ist der Versuch zu Ende.', 4); ton.start(); zahl = null; satz(''); S.offen = false; z = 'zeit'; schau('wand'); reise = { von: t, bis: t + h, u: -.55, d: h > 7 ? 2.0 : 1.5 }; klasse(); }
function reisen(dt) {
  const r = reise; r.u += dt; if (r.u < 0) return; const k = min(1, r.u / r.d), e = k * k * (3 - 2 * k), alt = t; t = r.von + (r.bis - r.von) * e; zeigeZeit(); if (!auto && floor(t * 2) !== floor(alt * 2)) ton.tick();
  if (k < 1) return; t = r.bis; reise = null; z = 'bereit'; zeigeZeit(); klasse(); if (auto) misst(); else setTimeout(() => z === 'bereit' && blickAuf === 'wand' && schau('tisch'), 650);
}
function zurueck() { t = P.FERTIG; zeigeZeit(); S.kalender(17, true); }

// ---------- Automatisch messen ----------
const REIHE = [.75, 1.5, 2.5, 4, 6, 9, 13, 18, 24, 36, 48, 72];
function automatisch(zeiten = REIHE, danach) {
  if (z !== 'bereit' || auto) return; ton.start(); zu(); S.offen = false; zahl = null; satz(''); if (t > zeiten[0]) zurueck(); auto = { liste: zeiten, danach, s: -1, p: buch.some(m => m.i < 0) ? [] : [-1] }; S.eile = 5.2; klasse(); schau('raum'); live(); naechste();
}
function naechste() {
  if (!auto) return; if (auto.p.length) return misst(); auto.s++; const T = auto.liste[auto.s]; if (T === undefined) { const d = auto.danach; autoEnde(); clearTimeout(gleich); gleich = setTimeout(() => z === 'bereit' && !auto && frei0() && (d ? d() : heft(0)), 500); return; }
  auto.p = [0, 1, 2]; if (T > t) { z = 'zeit'; reise = { von: t, bis: T, u: 0, d: .34 }; } else misst();
}
function misst() { const i = auto.p.shift(); wahl = i; S.wahl = i; zeigeWahl(); los(); }
function autoEnde() { auto = null; S.eile = 1; lauf = reise = null; z = 'bereit'; klasse(); schau('tisch'); }
function halt() { clearTimeout(gleich); if (z !== 'zaehl' && z !== 'zeit') return; autoEnde(); S.zaehler(0); S.stopp(0); zeigeZeit(); }      // bricht Zählung und Zeitreise ab, bevor ein Knopf etwas Neues beginnt
function live(neu) { $('lg').innerHTML = graph(334, 212, { R: 76, m: 0, neu }); $('lz').textContent = `${datum(t)}, ${uhrzeit(t)} Uhr`; }

// ---------- Graph ----------
const nullrate = () => { const m = buch.filter(x => x.i < 0); return m.length ? m.reduce((a, x) => a + x.r, 0) / m.length : null; };
const punkte = i => { const o = nullrate() ?? 0; return buch.filter(m => m.i === i).map(m => ({ t: m.t, r: m.r - o, s: max(.6, sqrt(m.n + 1) / 10) })); };
const fit = i => { const p = punkte(i), f = p.length > 2 && p.some(m => m.t < 4) && p.some(m => m.t > 12) ? P.ausgleich(p) : null; return f; };
const zerf = (f, x) => f.A * 2 ** (-x / P.HWZ), wachs = (f, x) => f.B * (1 - 2 ** (-x / P.HWZ_AC));
function graph(w, h, { R, m, neu }) {
  const l = 32, r = w - 6, u = h - 36, o = 20, Y = 92, X = x => l + (r - l) * x / R, y = v => u - (u - o) * v / Y; let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Impulse pro Minute über der Zeit"><clipPath id="gc"><path d="M${l} 0H${r + 5}V${u}H${l}z"/></clipPath><g stroke="#2b3c78">`;
  for (const v of [20, 40, 60, 80]) s += `<path d="M${l} ${y(v)}H${r}"/>`; s += '</g>'; for (const v of [0, 20, 40, 60, 80]) s += `<text x="${l - 6}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
  if (R > 30) { s += '<g fill="#050a1c" opacity=".55">'; for (let d = 0; d < 4; d++) { const a = 1.9 + d * 24, b = a + 16.3; if (a < R) s += `<path d="M${X(a).toFixed(1)} ${o}H${X(min(R, b)).toFixed(1)}V${u}H${X(a).toFixed(1)}z"/>`; } s += '</g>'; }      // Nächte
  s += `<path d="M${l} ${o - 6}V${u}H${r}" fill="none" stroke="#c9d5f7" stroke-width="1.5"/>`; const st = R > 40 ? 12 : R > 18 ? 6 : 2; for (let x = st; x <= R; x += st) s += `<path d="M${X(x).toFixed(1)} ${u}v4" stroke="#c9d5f7"/><text x="${X(x).toFixed(1)}" y="${u + 17}" text-anchor="middle">${x}</text>`;
  s += `<text x="${r}" y="${h - 3}" text-anchor="end" class="ax">Zeit in Stunden</text><text x="${l + 6}" y="${o - 5}" class="ax">Impulse pro Minute</text><g clip-path="url(#gc)">`;
  const pfad = f => { let p = ''; for (let k = 0; k <= 120; k++) { const x = R * (k / 120) ** 1.6; p += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + y(f(x)).toFixed(1); } return p; };
  [0, 1, 2].forEach(i => {
    const f = fit(i), pt = punkte(i); if (f) { s += `<path d="${pfad(x => zerf(f, x) + (1 - m) * wachs(f, x))}" fill="none" stroke="${FARBE[i]}" stroke-width="2.4"/>`; if (m > 0) s += `<path d="${pfad(x => wachs(f, x) + (1 - m) * zerf(f, x))}" fill="none" stroke="${FARBE[i]}" stroke-width="2.4" stroke-dasharray="7 4"/>`; }
    for (const a of pt) for (const v of f && m > 0 ? [a.r - m * wachs(f, a.t), a.r - m * zerf(f, a.t)] : [a.r]) { const x = X(a.t); if (x > r + 4) continue; s += `<path d="M${x.toFixed(1)} ${y(v - a.s).toFixed(1)}V${y(v + a.s).toFixed(1)}" stroke="${FARBE[i]}" stroke-width="1.3" opacity="${(1 - .6 * m).toFixed(2)}"/><circle cx="${x.toFixed(1)}" cy="${y(v).toFixed(1)}" r="${(4.4 - 1.6 * m).toFixed(1)}" fill="${FARBE[i]}" stroke="#0d1a3a" stroke-width="1.3" opacity="${(1 - .3 * m).toFixed(2)}"/>`; }
  });
  if (m > .85) { const f = [0, 1, 2].map(fit), d = (m - .85) / .15; if (f.every(Boolean)) { s += `<g opacity="${d.toFixed(2)}" class="hell">`; if (R > 40) { f.forEach((g, i) => { s += `<text x="${X(52)}" y="${(y(wachs(g, 52)) - 7).toFixed(1)}" text-anchor="middle" style="fill:${FARBE[i]}">Radium in ${ROEM[i]}</text>`; }); s += `<text x="${X(3.2)}" y="${y(84)}">neuer Stoff in I, II, III</text>`; } else { const A = (f[0].A + f[1].A + f[2].A) / 3; s += `<path d="M${l} ${y(A / 2)}H${X(P.HWZ)}V${u}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/><text x="${X(P.HWZ) + 6}" y="${y(A / 2) - 6}">die Hälfte nach 83${NB}min</text>`; } s += '</g>'; } }
  if (neu && neu.i >= 0) s += `<circle cx="${X(neu.t).toFixed(1)}" cy="${y(neu.r - (nullrate() ?? 0)).toFixed(1)}" r="9.5" fill="none" stroke="#fff" stroke-width="2"/>`; return s + '</g></svg>';
}
function saeulen(w, h) {                                            // Anfang gegen Ende: der neue Stoff gleich verteilt, das Radium nicht
  const f = [0, 1, 2].map(fit), u = h - 44, o = 22, y = v => u - (u - o) * v / 92, G = [[34, 'Neuer Stoff', 'am Anfang', f.map(g => g.A), P.STOFF], [194, 'Radium', 'am Ende', f.map(g => g.B), P.RADIUM]]; let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Impulse pro Minute, neuer Stoff und Radium in den drei Portionen">`;
  for (const [x0, a, b, v, soll] of G) { v.forEach((k, i) => { const x = x0 + i * 44; s += `<path d="M${x} ${u}V${y(k).toFixed(1)}H${x + 36}V${u}z" fill="${FARBE[i]}"/><path d="M${x - 3} ${y(soll[i]).toFixed(1)}H${x + 39}" stroke="#fff" stroke-width="2.5"/><text x="${x + 18}" y="${(min(y(k), y(soll[i])) - 7).toFixed(1)}" text-anchor="middle" class="ax">${round(k)}</text><text x="${x + 18}" y="${u + 16}" text-anchor="middle" class="ax">${ROEM[i]}</text>`; }); s += `<path d="M${x0 - 8} ${u}h142" stroke="#c9d5f7" stroke-width="1.5"/><text x="${x0 + 62}" y="${u + 36}" text-anchor="middle" class="ax">${a} ${b}</text>`; }
  return s + '</svg>';
}

// ---------- Tafeln ----------
let seit = 0, ort = [0, 0];                                          // Der zweite Tipp eines Doppeltipps gilt nicht dem, was unter dem Finger gerade erst erschienen ist
addEventListener('click', e => { const zweiter = e.detail && performance.now() - seit < 300 && Math.hypot(e.clientX - ort[0], e.clientY - ort[1]) < 30; ort = [e.clientX, e.clientY]; if (zweiter) { e.stopPropagation(); e.preventDefault(); } }, true);
function tafel(id, html) { for (const n of ['karte', 'heft']) if (n !== id) $(n).hidden = true; const k = $(id); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button>` + html; k.hidden = false; k.scrollTop = 0; seit = performance.now(); k.querySelector('.zu').onclick = zu; klasse(); ziel(); return k; }
function zu() { seit = performance.now(); $('karte').hidden = $('heft').hidden = true; if (meit) { meit = 0; S.tropf = 0; for (const e of $('schilder').querySelectorAll('.tr')) e.hidden = true; } klasse(); if (S) ziel(); }
let hv = 0, hm = 0, hR = 76, zR = 76, wandert = 0;                   // Ansicht, Anteil zerlegt, Länge der Zeitachse jetzt und am Ziel
function gleite(m1, R1) { cancelAnimationFrame(wandert); zR = R1; const m0 = hm, R0 = hR, t0 = performance.now(), tu = () => { const k = min(1, (performance.now() - t0) / 1300), e = k * k * (3 - 2 * k); hm = m0 + (m1 - m0) * e; hR = R0 * (R1 / R0) ** e; const g = $('hg'); if (!g || $('heft').hidden || hv === 2) { hm = m1; hR = R1; return; } g.innerHTML = graph(334, 214, { R: hR, m: hm }); if (k < 1) wandert = requestAnimationFrame(tu); }; tu(); }
function heft(v = hv) {
  cancelAnimationFrame(wandert); hR = zR;
  const alle = [0, 1, 2].every(fit); if (!alle) v = 0; hv = v; if (v < 2 && !(v === 1 && hm === 0)) hm = v; const viel = buch.filter(m => m.i >= 0).length;
  const sagt = [alle ? 'Erst fallen alle Kurven. Dann steigen sie wieder, aber verschieden hoch. Hier überlagern sich zwei Stoffe.' : viel ? 'Miss alle drei Portionen am Anfang und an den nächsten Tagen. Oder lass automatisch messen.' : 'Hier stehen deine Messungen. Zähle selbst oder lass automatisch messen.', 'Durchgezogen: Der <b>neue Stoff</b> zerfällt in allen drei Portionen gleich. Gestrichelt: Das echte <b>Radium</b> ist sehr verschieden verteilt.', '<b>Radium sammelt sich in Portion I. Der neue Stoff nicht: Er ist kein Radium.</b>'][v];
  tafel('heft', `<div class="hl"><h2>Messbuch</h2><div class="reihe um" role="group" aria-label="Ansicht">${['Gemessen', 'Zerlegt', 'Vergleich'].map((n, i) => `<button data-v="${i}" aria-pressed="${i === v}"${alle || !i ? '' : ' disabled'}>${n}</button>`).join('')}</div></div><div id="hg">${v === 2 ? saeulen(334, 214) : graph(334, 214, { R: hR, m: hm })}</div><div class="hr">`
    + (v < 2 && viel ? `<div class="leg">${[0, 1, 2].map(i => `<span><i style="background:${FARBE[i]}"></i>${ROEM[i]}</span>`).join('')}<button id="hz">${hR > 20 ? 'Erste 8 Stunden' : 'Alle drei Tage'}</button></div>` : '') + `<p>${sagt}</p>`
    + (v === 2 ? '<small>Weiße Striche: Werte von Hahn und Straßmann vom Dezember 1938.</small>' : v === 1 ? '<small>Radium-228 selbst merkt das Zählrohr kaum. Gezählt wird sein Folgeprodukt Actinium-228, das in Stunden nachwächst.</small>' : viel ? `<small>${nullrate() === null ? 'Die Nullrate fehlt noch: Zähle einmal „Leer“.' : `Die Nullrate von ${komma(nullrate())} Impulsen pro Minute ist schon abgezogen.`}</small>` : '')
    + `<div class="reihe tun">${alle && v < 2 ? `<button class="gold" id="hw">${v ? 'Vergleichen' : 'Zerlegen'}</button>` : `<button class="gold" id="ha">${alle ? 'Weiter zur Frage' : 'Automatisch messen'}</button>`}${buch.length || t > P.FERTIG ? '<button id="hn">Neu beginnen</button>' : ''}</div></div>`);
  for (const b of $('heft').querySelectorAll('[data-v]')) b.onclick = () => heft(+b.dataset.v); if ($('hz')) $('hz').onclick = () => { const kurz = zR > 20; $('hz').textContent = kurz ? 'Alle drei Tage' : 'Erste 8 Stunden'; gleite(hv, kurz ? 8 : 76); };
  if ($('hw')) $('hw').onclick = () => heft(v + 1); if ($('ha')) $('ha').onclick = () => { if (alle) return frage(); halt(); automatisch(); }; if ($('hn')) $('hn').onclick = () => { halt(); buch = []; hm = hv = 0; hR = zR = 76; q.nr = brief = 0; q.stufe = 'neu'; zu(); zurueck(); S.zaehler(0); S.stopp(0); notiere(); lege(-1); };
  if (v === 1 && hm === 0) gleite(1, hR);
}

// ---------- Fragen ----------
const frueh = i => buch.filter(m => m.i === i && m.t < 1.7)[0], spaet = i => buch.filter(m => m.i === i && m.t > 46).pop(), rein = m => max(0, round(m.r - (nullrate() ?? P.NULL)));
const drei = f => [0, 1, 2].map(i => `<span><i style="background:${FARBE[i]}"></i>${ROEM[i]}: <b>${rein(f(i))}</b></span>`).join('');
const FRAGEN = [
  { f: () => 'Angenommen, der neue Stoff ist Radium. Wo steckt dann am meisten davon?', w: ['In Portion I', 'In Portion III', 'In allen drei gleich viel'], r: 0,
    gut: () => 'Radium setzt sich mit den ersten Kristallen ab, also in Portion I. Als Vergleich ist echtes Radium beigemischt. Jetzt entscheidet das Zählrohr.', weiter: 'Messen', x: ['', 'Denk an die Kristalle: Radium setzt sich früher ab als Barium. Portion I kommt zuerst.', 'Das gilt für Barium. Radium setzt sich früher ab. Welche Portion entsteht zuerst?'] },
  { vor: () => [0, 1, 2].every(frueh), miss: [.75], mt: 'Miss zuerst alle drei Portionen am Samstag, spätestens um 15:30 Uhr. Danach ist schon viel vom neuen Stoff zerfallen.', f: () => 'Am Anfang zählt man vor allem den neuen Stoff. Wie ist er verteilt?', z: () => drei(frueh), w: ['Fast alles in Portion I', 'Fast alles in Portion III', 'Auf alle drei ungefähr gleich'], r: 2,
    gut: () => 'Der neue Stoff steckt in allen drei Portionen, nicht vor allem in I. Die Unterschiede kommen vom Zufall, vom Zerfall zwischen den Messungen und vom Radium, das in Portion I schon etwas mitzählt.', x: ['Dann würden II und III fast nichts zählen. Vergleiche die drei Zahlen.', 'Dann würden I und II fast nichts zählen. Vergleiche die drei Zahlen.', ''] },
  { vor: () => [0, 1, 2].every(spaet), miss: [72], mt: 'Miss alle drei Portionen noch einmal, wenn mindestens zwei Tage vergangen sind.', f: () => 'Nach Tagen ist der neue Stoff zerfallen. Es strahlt nur noch das echte Radium. Wie viel davon steckt in Portion I, verglichen mit Portion III?', z: () => drei(spaet), w: ['Ungefähr gleich viel', 'Rund doppelt so viel', 'Rund sechsmal so viel'], r: 2,
    gut: () => 'Hahn und Straßmann fanden 67,6 und 11 Impulse pro Minute. Das echte Radium hat sich in Portion I gesammelt, so wie immer.', x: ['Teile den Wert von I durch den Wert von III.', 'Teile den Wert von I durch den Wert von III.', ''] },
  { f: () => 'Radium lässt sich vom Barium trennen, der neue Stoff nicht. Was ist er?', w: ['Radium', 'Barium', 'Uran'], r: 1,
    gut: () => 'Der neue Stoff ist selbst Barium. Aus Uran ist ein Element geworden, das nur gut halb so schwer ist. Das hielten damals fast alle Fachleute für unmöglich.', weiter: 'Der Brief an Lise Meitner', x: ['Radium müsste sich in Portion I sammeln. Das tut der neue Stoff nicht.', '', 'Uran wurde vorher chemisch abgetrennt. Mit welchem Element läuft der neue Stoff immer mit?'] },
];
const THEMA = `<h2>Worum geht es?</h2><p>Hahn und Straßmann haben Uran mit Neutronen beschossen. Dabei ist ein neuer radioaktiver Stoff entstanden. Bei jeder Trennung bleibt er beim Barium. Sie halten ihn für <b>Radium</b>, denn das verhält sich chemisch fast wie Barium.</p><p>So prüfen sie das: Sie lassen das Barium in drei Portionen auskristallisieren. Radium setzt sich dabei früher ab als Barium.</p>`;
const frei0 = () => $('karte').hidden && $('heft').hidden && !meit;      // nichts offen, was ein Hinweis von selbst verdecken würde
function frage() {
  clearTimeout(gleich);
  const F = FRAGEN[q.nr]; if (!F) return meitner(brief || 1);
  if (F.vor && !F.vor()) { q.stufe = 'vor'; const zuSpaet = q.nr === 1 && t > 1.2, k = tafel('karte', `<p class="f">${F.mt}</p><div class="wahl"><button class="gold">Für mich messen</button><button class="s">${zuSpaet ? 'Zurück auf 14:45 Uhr, selbst messen' : 'Selbst messen'}</button></div>`); k.querySelector('.gold').onclick = () => { halt(); zu(); automatisch(F.miss, frage); }; k.querySelector('.s').onclick = () => { halt(); zu(); if (zuSpaet) zurueck(); lege(max(0, [0, 1, 2].findIndex(i => !(q.nr === 1 ? frueh : spaet)(i)))); }; return; }
  q.stufe = 'wahl'; const k = tafel('karte', `${q.nr ? '' : THEMA}<p class="f">${F.f()}</p>${F.z ? `<div class="leg werte">${F.z()}</div><small>Impulse pro Minute. Die Nullrate von ${komma(nullrate() ?? P.NULL)} ist schon abgezogen.</small>` : ''}<div class="wahl">${F.w.map((s, i) => `<button data-i="${i}">${s}</button>`).join('')}</div>`);
  for (const b of k.querySelectorAll('[data-i]')) b.onclick = () => urteil(+b.dataset.i);
}
function urteil(i) {
  const F = FRAGEN[q.nr], gut = i === F.r, k = tafel('karte', `<h2>${gut ? 'Richtig!' : 'Noch nicht.'}</h2><p>${gut ? F.gut() : F.x[i]}</p><div class="wahl"><button class="gold">${gut ? F.weiter || 'Nächste Frage' : 'Noch einmal'}</button></div>`);
  k.querySelector('.gold').onclick = () => { if (!gut) return frage(); const alt = q.nr++; q.stufe = 'neu'; if (alt === 0 && !FRAGEN[1].vor()) { q.stufe = 'vor'; zu(); lege(0); satz('Portion I liegt schon unter dem Zählrohr. Zähle alle drei Portionen.', 6); } else frage(); };
}
let gleich = 0;
function pruefeFrage() { if (q.stufe === 'vor' && FRAGEN[q.nr].vor()) { clearTimeout(gleich); gleich = setTimeout(() => z === 'bereit' && !auto && frei0() && frage(), 2600); } }

// ---------- Lise Meitner und Otto Frisch: der Kern als Tropfen ----------
const MEIT = [null,
  { h: 'Ein Brief nach Stockholm', p: '<p>Montagabend, 19. Dezember 1938. Otto Hahn schreibt an <b>Lise Meitner</b>. Dreißig Jahre haben sie zusammen geforscht, sie als Physikerin, er als Chemiker. Die Nationalsozialisten verfolgen sie, weil ihre Familie jüdisch ist. Im Juli musste sie fliehen.</p><p>Hahn fragt: Wie kann aus Uran Barium werden?</p>', k: ['Weiter'] },
  { h: 'Weihnachten in Schweden', p: '<p>Lise Meitner geht mit ihrem Neffen <b>Otto Frisch</b> im Schnee spazieren. Dabei finden sie die Erklärung: Ein großer Atomkern gleicht einem Wassertropfen. Beim Uran stoßen sich 92 Protonen ab. Der Tropfen hält gerade noch zusammen.</p><p class="f">Barium hat 56 Protonen. Welcher zweite Kern entsteht?</p>', w: [['Krypton, 36 Protonen'], ['Blei, 82 Protonen', 'Zähle zusammen: 56 und 82 sind mehr als 92.'], ['Eisen, 26 Protonen', 'Zähle zusammen: 56 und 26 sind nur 82. Uran hat 92 Protonen.']] },
  { h: '56 + 36 = 92', p: '<p>Alle Protonen sind verteilt. Schick jetzt ein Neutron auf den Kern.</p>', k: ['Neutron auftreffen lassen'], ab: 1 },
  { h: 'Der Kern ist gespalten', p: '<p>Die zwei Teile stoßen sich ab und fliegen auseinander. Otto Frisch nennt das <b>Kernspaltung</b>. Neutronen werden auch frei. Das wird erst Anfang 1939 nachgewiesen.</p>', k: ['Wie viel Energie ist das?', 'Noch einmal'] },
  { h: 'Zwei Wege, ein Ergebnis', p: `<p><b>Abstoßung</b> der zwei Kerne, r = 14,5${NB}fm von Mitte zu Mitte:</p><p class="fo">E = ${br('1', '4π · ε<sub>0</sub>')} · ${br('56' + NB + 'e · 36' + NB + 'e', 'r')} ≈ 200${NB}MeV</p><p><b>Masse:</b> Alle Teile zusammen sind um rund ein Fünftel einer Protonenmasse leichter als vorher.</p><p class="fo">E = Δm · c² ≈ 200${NB}MeV</p><p>Ein Kohlenstoffatom liefert beim Verbrennen nur 4${NB}eV. Das ist rund 50 Millionen Mal weniger.</p>`, k: ['Und danach?'] },
  { h: 'Und danach?', p: '<p>Hahn und Straßmann veröffentlichen ihre Entdeckung im Januar 1939, Meitner und Frisch ihre Erklärung im Februar.</p><p>Den Nobelpreis für Chemie 1944 bekommt Otto Hahn allein. Lise Meitner, Fritz Straßmann und Otto Frisch gehen leer aus.</p>', k: ['Zurück ins Labor'] }];
let brief = 0;                                                       // Wo die Geschichte steht: Wer sie schließt, kommt mit „Frage“ dorthin zurück
function meitner(n) {
  const M = MEIT[n]; if (!M) { q.nr = brief = 0; zu(); schau('raum'); return; } brief = n; satz(''); ton.start(); const D = S.tropfen; S.tropf = 1; if (n < 4) D.ruhe(); D.halt = 0; if (n > 4) { D.ruhe(); D.halt = 1; D.stelle(14.5, 0); D.u.weich.value = .02; } meit = n;
  const k = tafel('karte', `<h2>${M.h}</h2>${M.p}<div class="wahl">${M.w ? M.w.map((x, i) => `<button data-i="${i}">${x[0]}</button>`).join('') : M.k.map((x, i) => `<button class="${i ? 'mitte' : 'gold'}" data-i="${i}">${x}</button>`).join('')}</div>${M.w ? '<p class="tipp" hidden></p>' : ''}`);
  for (const b of k.querySelectorAll('[data-i]')) b.onclick = () => { const i = +b.dataset.i; if (M.w) { if (!i) return meitner(3); b.disabled = true; const h = k.querySelector('.tipp'); h.textContent = M.w[i][1]; h.hidden = false; platz(); return; } if (M.ab || i === 1) return spalte(); meitner(n + 1); };
}
function spalte() { $('karte').hidden = true; meit = 3.5; klasse(); S.tropfen.halt = 0; S.tropfen.los(); ton.start(); }
const tr = [0, 1, 2].map(() => { const d = document.createElement('div'); d.className = 'sch tr'; d.hidden = true; $('schilder').append(d); return d; });
function tropfenlauf(alt) {
  const D = S.tropfen, s = D.s; if (meit !== 3.5) return; if (alt < 1.3 && s >= 1.3) ton.treffer(); if (D.riss && !D.laut) ton.riss(); D.laut = !!D.riss; if (D.fertig) meitner(4);
}
function tropfenschilder() {
  const D = S.tropfen, u = D.u, da = !!meit; if (!da) { for (const d of tr) d.hidden = true; return; } const teile = D.halt || D.riss, [a, b, c] = tr; let e = 0; 
  const set = (d, html, x, y) => { const p = D.bild(x, y, S.frei); d.hidden = !html || p.x < 30 || p.x > innerWidth - 30; if (d.hidden) return; if (d.h !== html) d.innerHTML = d.h = html; setz(d, p, -50); };
  if (teile) { set(a, `<b>Barium</b>56 Protonen`, u.b1x.value, -8.6); set(b, `<b>Krypton</b>36 Protonen`, u.b2x.value, -8.6); if (D.halt) set(c, meit === 5 ? `<b>r = 14,5${NB}fm</b>` : '', 0, 9); else { e = 200 * (1 - 14 / max(14, D.ab)); set(c, `<b class="mev">${round(min(200, e * 1.25))}${NB}MeV</b>Bewegungsenergie`, 0, 10.5); } }
  else { set(a, `<b>Uran</b>92 Protonen`, 0, -10.6 - .8 * abs(u.dehn.value) * 5); b.hidden = c.hidden = true; if (meit === 3.5 && D.s < 1.2) set(c, '<b>Neutron</b>', u.neu.value[0].x, 3.4); }
}

// ---------- Schilder im Raum ----------
const dn = ROEM.map((n, i) => { const d = document.createElement('div'); d.className = 'sch boot'; d.hidden = true; d.innerHTML = `<i style="background:${FARBE[i]}"></i>${n}`; $('schilder').append(d); return d; }), dz = document.createElement('div'); dz.className = 'sch zahl'; dz.hidden = true; $('schilder').append(dz);
const setz = (d, p, my = 0) => { d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,${my}%)`; };
function beschrifte() {
  if (meit) { for (const d of dn) d.hidden = true; dz.hidden = true; tropfenschilder(); return; } tropfenschilder(); const unten = frei.y + frei.h, a = S.bild(ORT.boot(0)), b = S.bild(ORT.boot(1)), eng = abs(b.x - a.x) < 40;
  dn.forEach((d, i) => { const g = S.boote[i], im = g.userData.k > .6, p = S.bild(im ? ORT.fach : g.position.clone().add(V(0, -.050, -.004))); d.hidden = z === 'intro' || blickAuf === 'rohr' || eng || p.y > unten - 12 || g.userData.k > .1 && !im; if (!d.hidden) setz(d, p, im ? -20 : 0); });
  const L = S.lupe; dz.hidden = !(zahl && z === 'bereit' && L); if (!dz.hidden) setz(dz, { x: min(L.x + L.d + 120, (L.x + L.d + S.frei.x + S.frei.w) / 2), y: L.y + L.d / 2 }, -50);
}

// ---------- Takt ----------
let alt = 0;
function frame(jetzt) { requestAnimationFrame(frame); const dt = min(.05, max(.001, (jetzt - alt) / 1000)); alt = jetzt; if (z !== 'bereit' && z !== 'intro' || meit) wach = 2; wach -= dt; if (wach < 0 || !S) return; bewege(dt); S.male(); beschrifte(); }
function bewege(dt) {
  if (z === 'zaehl') zaehle(dt); else if (z === 'zeit' && reise) reisen(dt);
  if (S.heim) { const k = Math.exp(-dt * 5), d = S.dreh; d.a *= k; d.b *= k; d.z = 1 + (d.z - 1) * k; if (abs(d.a) + abs(d.b) + abs(d.z - 1) < .01) S.heim = false; }
  const k = 1 - Math.exp(-dt * 7); for (const i of ['x', 'y', 'w', 'h']) S.frei[i] += (frei[i] - S.frei[i]) * k;
  const da = !meit && (z === 'zaehl' || !!zahl && z === 'bereit' && blickAuf === 'tisch') && $('karte').hidden && $('heft').hidden, D = round(min(150, frei.w * .36, innerHeight * .30)); S.lupe = da ? { x: innerWidth > 700 ? 32 : 14, y: round(frei.y + 8), d: D } : null;
  const L = $('lupe'); if (L.hidden === da) L.hidden = !da; if (da) { L.style.left = S.lupe.x - 4 + 'px'; L.style.top = S.lupe.y - 4 + 'px'; L.style.width = L.style.height = D + 8 + 'px'; }
  const s0 = S.tropfen.s; S.schritt(dt, 3.4); if (meit) tropfenlauf(s0); if (satzT > 0 && (satzT -= dt) <= 0) $('satz').classList.remove('da');
}

// ---------- Umschauen und Antippen ----------
const ptr = new Map(); let pz = 0, tipp = null; const cv = $('gl'), gpp = () => 2 * min(max(60, S.sicht.f), S.sicht.f / S.dreh.z) / S.frei.w;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pz = 0; tipp = ptr.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || !S || meit) return; const n = [e.clientX, e.clientY]; if (tipp && Math.hypot(n[0] - tipp.x, n[1] - tipp.y) > 9) tipp = null; if (ptr.size === 1) { const g = min(.35, gpp()); S.dreh.a -= (n[0] - p[0]) * g; S.dreh.b = max(-80 - S.sicht.b, min(80 - S.sicht.b, S.dreh.b + (n[1] - p[1]) * g)); S.heim = false; } ptr.set(e.pointerId, n); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pz) { S.dreh.z = max(.4, min(6, S.dreh.z * d / pz)); S.heim = false; } pz = d; } wach = 3; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { ptr.delete(e.pointerId); pz = 0; if (n === 'pointerup' && tipp && performance.now() - tipp.t < 450) tippe(tipp); tipp = null; });
function tippe(p) {
  if (!S || z !== 'bereit' || auto || !frei0() || performance.now() - seit < 300) return; ton.start(); const nah = [], ding = (o, f, rad) => { const q = S.bild(o); if (!q.da) return; const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < rad) nah.push([d / rad, f]); }, m = S.frei.w / 2 / Math.tan(S.sicht.f / S.dreh.z * PI / 180);      // m = Bildpunkte je Meter in 1 m Abstand
  S.boote.forEach((g, i) => { if (g.userData.k < .1) ding(g.position, () => lege(i), max(26, .045 * m)); }); if (wahl >= 0) ding(ORT.fach, () => lege(-1), max(20, .035 * m)); ding(ORT.block, klappe, max(26, .07 * m)); ding(ORT.zahl, los, max(24, .05 * m)); ding(ORT.stopp, los, max(20, .035 * m)); ding(ORT.heft, () => heft(), max(26, .10 * m)); ding(ORT.uhr, () => vor(1), max(26, .045 * m)); ding(ORT.kal, () => vor(24), max(26, .045 * m)); nah.sort((a, b) => a[0] - b[0]); if (nah.length) nah[0][1]();
}
cv.addEventListener('wheel', e => { e.preventDefault(); if (!S || meit) return; S.dreh.z = max(.4, min(6, S.dreh.z * Math.exp(-e.deltaY * .0012))); S.heim = false; wach = 3; }, { passive: false });
for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, e => e.preventDefault(), { passive: false });

const BELEG = `<h2>Was ist belegt?</h2><ul><li><b>Belegt:</b> der Versuch vom 17.${NB}Dezember 1938 mit drei Portionen Bariumbromid, die Messwerte (neuer Stoff 81, 72, 81, Radium 67,6, 25, 11 Impulse pro Minute), Zählrohr im Bleiblock, Röhrenverstärker, mechanische Zählwerke und zwölf Batterien zu je 90${NB}Volt unter dem Tisch. Der gelbe Stuhl und die Papierrollen neben Telefon und Türklinke gehörten zu den Regeln gegen radioaktiven Schmutz.</li><li><b>Mitgearbeitet haben</b> Irmgard Bohne und Clara Lieber.</li><li><b>Vereinfacht:</b> Bestrahlt, getrennt und gezählt wurde in drei verschiedenen Räumen. Hier siehst du nur den Messraum. Schwache Beiträge anderer Stoffe fehlen. Jede Zählung würfelt der Computer neu, passend zu den Messwerten von damals.</li><li><b>Angenommen:</b> Raum, Möbel, Farben, Form der Geräte, genaue Uhrzeiten und die Nullrate von 5 Impulsen pro Minute. Die zwei Personen sind keine Porträts.</li><li><b>Heute weiß man:</b> Der neue Stoff war Barium-139 mit 83${NB}min Halbwertszeit. Damals maß man 86${NB}min.</li></ul>`;

// ---------- Anschlüsse ----------
$('proben').onclick = e => { const b = e.target.closest('button'); if (b) lege(+b.dataset.i); }; $('vor').onclick = e => { const b = e.target.closest('button'); if (b) vor(+b.dataset.h); };
$('los').onclick = los; $('frage').onclick = () => frage(); $('buch').onclick = () => heft(); $('auto').onclick = () => { halt(); automatisch(); }; $('halt').onclick = autoEnde;
addEventListener('keydown', e => { if (e.code !== 'Escape') return; if (MUSEUM && $('karte').hidden && $('heft').hidden && !auto) MUSEUM.postMessage({ versuch: 'zu' }, '*'); if (auto) autoEnde(); else { const x = document.querySelector('.tafel:not([hidden]) .zu'); if (x) x.click(); else zu(); } });
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };
$('beleg').onclick = () => { $('intro').hidden = true; tafel('karte', BELEG).querySelector('.zu').onclick = () => { zu(); if (z === 'intro') $('intro').hidden = false; platz(); }; };
const beginne = () => { seit = performance.now(); z = 'bereit'; klasse(); schau('raum'); wach = 8; if (q.erst) { q.erst = false; frage(); } };
$('go').onclick = () => { ton.start(); $('intro').hidden = true; beginne(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && auto) autoEnde(); wach = 3; });

// ---------- Im Museum ----------
// Das Museum lädt die Seite mit #museum unsichtbar über seinen Raum und blendet sie ein, sobald man den Versuch beginnt. Raum und Seite zeigen dasselbe Rundbild vom selben Augpunkt, der Blick wird übergeben: Man bleibt, wo man ist.
let laut = true;
function imMuseum(e) {
  const m = e.data; if (e.source !== MUSEUM || !m) return;
  if (m.versuch === 'an') { seit = performance.now(); if (!laut) { laut = true; ton.schalte(true); } platz(); S.sicht = { a: m.a, b: m.b, f: m.f }; S.dreh = { a: 0, b: 0, z: 1 }; S.frei = { ...m.frei }; if (z === 'intro') beginne(); else schau('raum'); wach = 8; focus(); }
  if (m.versuch === 'aus') { clearTimeout(gleich); if (auto) autoEnde(); zu(); if (ton.an) { laut = false; ton.schalte(false); } }
}
if (MUSEUM) addEventListener('message', imMuseum);

// ---------- Start ----------
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht, schon beim Laden
const namen = Object.keys(BILD), geladen = await Promise.all(namen.map(n => lade(BILD[n]))).catch(e => { const g = $('go'); g.textContent = 'Neu laden'; g.disabled = false; g.onclick = () => location.reload(); $('in').querySelector('p').textContent = 'Ein Bild wurde nicht geladen. Prüfe die Verbindung und lade die Seite neu.'; throw e; });
S = new Szene(cv, Object.fromEntries(namen.map((n, i) => [n, geladen[i]]))); cv.addEventListener('webglcontextrestored', () => { S.spiegel(); wach = 3; }); S.kalender(17, true); zeigeZeit(); zeigeWahl(); klasse(); S.frei = { ...frei }; ziel(true); requestAnimationFrame(frame);
$('go').disabled = false; $('go').textContent = 'Selbst messen'; platz(); S.frei = { ...frei }; ziel(true); if (MUSEUM) MUSEUM.postMessage({ versuch: 'bereit' }, '*');
