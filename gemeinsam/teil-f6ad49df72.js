'use strict';/*teil*/

/* ===================== Geräte im Detailgrad des Franck-Hertz-Versuchs (Norbert, 12.12.2026: alle Geräte-Folien der Lernpfade) =====================
   Bausteine wie in den Experimenten (xlab.js), Bühne 520 breit, Tischkante bei y = 394. */
const XR0 = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const XDEFS = `<defs><linearGradient id="x-st" x1="0" x2="1"><stop offset="0" stop-color="#5f6779"/><stop offset=".5" stop-color="#e3e8f2"/><stop offset="1" stop-color="#596173"/></linearGradient>
  <linearGradient id="x-sth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f6779"/><stop offset=".5" stop-color="#e3e8f2"/><stop offset="1" stop-color="#596173"/></linearGradient>
  <linearGradient id="x-gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".15" stop-color="#fff" stop-opacity=".06"/><stop offset=".8" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
  <linearGradient id="x-ru" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f6"/><stop offset="1" stop-color="#b9c0cc"/></linearGradient>
  <linearGradient id="x-tisch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3026"/><stop offset="1" stop-color="#241d17"/></linearGradient>
  <linearGradient id="x-mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4152"/><stop offset="1" stop-color="#23283a"/></linearGradient>
  <radialGradient id="x-hell" r=".5"><stop offset="0" stop-color="#fffbe8"/><stop offset=".25" stop-color="#ffe38a" stop-opacity=".9"/><stop offset=".6" stop-color="#ff9a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs>`;
const XTISCH = () => `<rect width="520" height="440" rx="10" fill="#0c0640"/><rect x="0" y="394" width="520" height="46" fill="url(#x-tisch)"/><path d="M0 394H520" stroke="#5a4a38"/>`;
/* Stativ: Stange bei x (8 breit), Fuß auf dem Tisch */
const XSTATIV = (x, top = 14) => `<rect x="${x - 38}" y="384" width="120" height="10" rx="2" fill="url(#x-sth)"/><rect x="${x - 4}" y="${top}" width="8" height="${386 - top}" rx="3" fill="url(#x-st)"/>`;
/* Doppelmuffe an der Stange und Stativarm bis x2 */
const XMUFFE = (x, y, x2) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2" fill="#3b4256" stroke="#8a93a6"/><rect x="${x + 8}" y="${y - 3}" width="${x2 - x - 8}" height="6" rx="2" fill="url(#x-sth)"/>`;
/* Klemme um ein Glasgerät der Breite w bei (x, y) */
const XKLEMME = (x, y, w) => `<path d="M${x - w / 2 - 5} ${y - 9}h${w + 10}v18h${-w - 10}z" fill="none" stroke="#8a93a6" stroke-width="3" stroke-linejoin="round"/><rect x="${x - w / 2 - 7}" y="${y - 3}" width="6" height="6" fill="#3b4256"/>`;
/* Beschriftung mit Hinweislinie; Text links oder rechts vom Punkt, sub: zweite Zeile */
const XL = (x, y, t, x2, y2, sub, lft) => { const a = lft ? 'start' : x2 > x ? 'end' : 'start', tief = lft && sub && y2 > y + 24, ex = tief ? Math.max(x + 6, Math.min(x2, x + sub.length * 5.4)) : lft && x2 >= x ? x + t.length * 7.1 + 4 : a === 'start' ? x - 4 : x + 4;
  return `<path d="M${x2} ${y2}L${ex} ${tief ? y + 19 : y - 4}" stroke="#9fb0d8" stroke-width="1" fill="none"/><circle cx="${x2}" cy="${y2}" r="2" fill="#9fb0d8"/><text x="${x}" y="${y}" font-size="13" fill="#dfe6f5" text-anchor="${a}">${t}</text>`
    + (sub ? `<text x="${x}" y="${y + 14}" font-size="11.5" fill="#aeb8d0" text-anchor="${a}">${sub}</text>` : ''); };
/* Becherglas (Bördelrand, Ausguss links, Skala), Boden bei y + h; lv 0…1, col Farbe */
const XBECHER = (x, y, w, h, lv, col, op = 0.6) => { const ly = y + h * (1 - lv); let g = '';
  if (lv > 0) g += `<path d="M${x + 2} ${ly}V${y + h - 6}a6 6 0 0 0 6 6H${x + w - 8}a6 6 0 0 0 6 -6V${ly}Z" fill="${col}" opacity="${op}"/><path d="M${x + 2} ${ly}H${x + w - 2}" stroke="#fff" stroke-opacity=".35"/>`;
  g += `<path d="M${x + 2} ${y + 4}V${y + h - 6}a6 6 0 0 0 6 6H${x + w - 8}a6 6 0 0 0 6 -6V${y + 4}" fill="url(#x-gl)"/><path d="M${x - 9} ${y - 5}q7 0 9 6V${y + h - 8}a8 8 0 0 0 8 8H${x + w - 8}a8 8 0 0 0 8 -8V${y + 2}q0 -4 5 -4" fill="none" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/>`
    + `<path d="M${x + 6} ${y + 12}V${y + h - 12}" stroke="#fff" stroke-opacity=".35" stroke-width="2.6" stroke-linecap="round"/>`;
  for (let i = 1; i <= 4; i++) g += `<path d="M${x + w - 18} ${(y + h - i * (h - 10) / 5).toFixed(1)}h${i % 2 ? 7 : 11}" stroke="#eef3ff" stroke-opacity=".5"/>`;
  return g; };
/* Reagenzglas mit Bördelrand; Boden bei y + h, Inhalt von Höhe f (Anteil) in Farbe col, darunter Bodensatz bs (Anteil) in Farbe bc */
const XRG = (x, y, h, w, f, col, op = 0.8, bs = 0, bc = '#b8401c') => { const r = w / 2, ly = y + h - f * h, by = y + h - bs * h; let g = '';
  if (f > 0) g += `<path d="M${x - r + 2} ${ly}V${y + h - r}a${r - 2} ${r - 2} 0 0 0 ${w - 4} 0V${ly}Z" fill="${col}" opacity="${op}"/>`;
  if (bs > 0) g += `<path d="M${x - r + 2} ${by}V${y + h - r}a${r - 2} ${r - 2} 0 0 0 ${w - 4} 0V${by}Z" fill="${bc}"/>`;
  return g + `<path d="M${x - r} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y}Z" fill="url(#x-gl)"/><path d="M${x - r - 3} ${y - 1.5}q3 0 3 3V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y + 1.5}q0 -3 3 -3" fill="none" stroke="#d6e6ff" stroke-opacity=".85" stroke-width="1.5"/><path d="M${x - r + 3.5} ${y + 8}V${y + h - r}" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>`; };
/* Heizplatte mit Magnetrührer: Oberkante bei y, Breite w; heiz: Kontrolllampe an */
const XHEIZ = (x, y, w, heiz) => `<rect x="${x}" y="${y + 6}" width="${w}" height="${394 - y - 6}" rx="6" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="${x - 4}" y="${y}" width="${w + 8}" height="8" rx="3" fill="${heiz ? '#e8c4a8' : '#d8dde6'}" stroke="#8a93a6"/>`
  + `<circle cx="${x + 22}" cy="${y + 26}" r="8" fill="#2b3142" stroke="#5a6278"/><path d="M${x + 22} ${y + 26}l4 -6" stroke="#e3e8f2" stroke-width="1.8"/><circle cx="${x + w - 22}" cy="${y + 26}" r="8" fill="#2b3142" stroke="#5a6278"/><path d="M${x + w - 22} ${y + 26}l${heiz ? 6 : -5} ${heiz ? -1 : -4}" stroke="#e3e8f2" stroke-width="1.8"/>`
  + `<circle cx="${x + w / 2}" cy="${y + 26}" r="3.2" fill="${heiz ? '#ff7a3c' : '#5a3a30'}"/><text x="${x + 22}" y="${y + 42}" font-size="11" class="fs-h" fill="#d4dcf0" text-anchor="middle">Rühren</text><text x="${x + w - 22}" y="${y + 42}" font-size="11" class="fs-h" fill="#d4dcf0" text-anchor="middle">Heizen</text>`;
/* Thermometer: Kapillare von y1 bis y2 (unten Kugel), Skala t0…t1 °C, Wert T */
const XTHERMO = (x, y1, y2, t0, t1, T) => { const Y = t => y2 - 14 - (t - t0) / (t1 - t0) * (y2 - y1 - 24); let g = `<rect x="${x - 5}" y="${y1}" width="10" height="${y2 - y1 - 6}" rx="5" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/><circle cx="${x}" cy="${y2 - 4}" r="6.5" fill="#d0342c" stroke="#d6e6ff" stroke-opacity=".8"/><rect x="${x - 1.6}" y="${Y(T)}" width="3.2" height="${y2 - 6 - Y(T)}" fill="#d0342c"/>`;
  for (let t = t0; t <= t1; t += 10) g += `<path d="M${x + 5} ${Y(t).toFixed(1)}h${t % 50 ? 4 : 7}" stroke="#eef3ff" stroke-opacity=".7"/>` + (t % 20 === 0 ? `<text x="${x + 14}" y="${(Y(t) + 3).toFixed(1)}" font-size="11" fill="#dfe6f5">${t}</text>` : '');
  return g; };
/* Diagramm-Rahmen 300 × 230: Achsen x0…x1, y0…y1, Beschriftungen; liefert { g, X, Y } */
const XDIAG = (x0, x1, dx, y0, y1, dy, xl, yl) => { const X = v => 44 + (v - x0) / (x1 - x0) * 248, Y = v => 196 - (v - y0) / (y1 - y0) * 176; let g = `<rect width="300" height="230" rx="10" fill="#0c0640"/>`;
  for (let v = x0; v <= x1 + 1e-9; v += dx) g += `<path d="M${X(v)} ${Y(y0)}V${Y(y1)}" stroke="#2a3560" stroke-width=".6"/><text x="${X(v)}" y="211" font-size="11" fill="#aeb8d0" text-anchor="middle">${String(+v.toFixed(2)).replace('.', ',')}</text>`;
  for (let v = y0; v <= y1 + 1e-9; v += dy) g += `<path d="M${X(x0)} ${Y(v)}H${X(x1)}" stroke="#2a3560" stroke-width=".6"/><text x="${X(x0) - 6}" y="${Y(v) + 3.5}" font-size="11" fill="#aeb8d0" text-anchor="end">${String(+v.toFixed(2)).replace('.', ',')}</text>`;
  g += `<path d="M${X(x0)} ${Y(y0)}H${X(x1) + 6}M${X(x0)} ${Y(y0)}V${Y(y1) - 6}" stroke="#dfe6f5" stroke-width="1.3"/><text x="${X(x1)}" y="225" font-size="12" fill="#dfe6f5" text-anchor="end">${xl}</text><text x="${X(x0) + 6}" y="${Y(y1) - 2}" font-size="12" fill="#dfe6f5">${yl}</text>`;
  return { g, X, Y }; };
const XMIX = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
/* Gasbrenner (Teclu) auf dem Tisch bei x; fl: Flamme '' aus, 'r' rauschend (blau), 'l' leuchtend (gelb) */
const XBRENNER = (x, fl) => { let g = `<path d="M${x - 46} 383q-12 0 -16 11" fill="none" stroke="#b8572e" stroke-width="7" stroke-linecap="round"/><rect x="${x - 46}" y="378" width="34" height="8" rx="2" fill="#8f9cc0"/>`
  + `<path d="M${x - 32} 394L${x - 24} 380Q${x} 375 ${x + 24} 380L${x + 32} 394Z" fill="#4a5578"/><rect x="${x + 14}" y="386" width="14" height="8" rx="2" fill="#2f3a5c"/>`
  + `<rect x="${x - 8}" y="300" width="16" height="78" fill="url(#x-st)"/><rect x="${x - 11}" y="350" width="22" height="13" rx="2" fill="#7a86a8"/><rect x="${x - 4}" y="353" width="8" height="7" rx="1.5" fill="#141c38"/><rect x="${x - 10}" y="297" width="20" height="5" rx="1" fill="#c8d0e4"/>`;
  if (fl === 'r') g += `<path d="M${x - 8} 297C${x - 14} 270 ${x - 6} 245 ${x} 222C${x + 6} 245 ${x + 14} 270 ${x + 8} 297Z" fill="#6f8fff" opacity=".55"/><path d="M${x - 5} 297C${x - 6} 284 ${x - 3} 274 ${x} 266C${x + 3} 274 ${x + 6} 284 ${x + 5} 297Z" fill="#7fe0ff" opacity=".9"/>`;
  if (fl === 'l') g += `<path d="M${x - 8} 297C${x - 18} 262 ${x - 8} 222 ${x} 190C${x + 8} 222 ${x + 18} 262 ${x + 8} 297Z" fill="#ffc52e" opacity=".85"/>`;
  return g; };
/* Netzgerät (Gleichspannung) mit Anzeigen für U und I; Buchsen: minus (x+40, y+92), plus (x+110, y+92) */
const XNETZ = (x, y, U, I, an) => `<rect x="${x}" y="${y}" width="150" height="110" rx="8" fill="url(#x-mt)" stroke="#6b7590"/><text x="${x + 75}" y="${y + 15}" font-size="11" fill="#aeb8d0" text-anchor="middle" letter-spacing=".5">NETZGERÄT</text>`
  + `<rect x="${x + 10}" y="${y + 22}" width="62" height="30" rx="3" fill="#1b2414"/><text x="${x + 66}" y="${y + 44}" font-size="17" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${an ? '#7dff9a' : '#2f4a30'}" text-anchor="end">${an ? U : '0,0'}</text><text x="${x + 41}" y="${y + 64}" font-size="11" fill="#aeb8d0" text-anchor="middle">U in V</text>`
  + `<rect x="${x + 78}" y="${y + 22}" width="62" height="30" rx="3" fill="#1b2414"/><text x="${x + 134}" y="${y + 44}" font-size="17" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${an ? '#ffb070' : '#4a3a20'}" text-anchor="end">${an ? I : '0,00'}</text><text x="${x + 109}" y="${y + 64}" font-size="11" fill="#aeb8d0" text-anchor="middle">I in A</text>`
  + `<circle cx="${x + 40}" cy="${y + 92}" r="7" fill="#2f6fd6" stroke="#0b1022"/><circle cx="${x + 110}" cy="${y + 92}" r="7" fill="#e0463b" stroke="#0b1022"/><text x="${x + 40}" y="${y + 96}" font-size="11" fill="#fff" text-anchor="middle">−</text><text x="${x + 110}" y="${y + 96}" font-size="11" fill="#fff" text-anchor="middle">+</text><circle cx="${x + 75}" cy="${y + 90}" r="4" fill="${an ? '#3ddc6a' : '#2a3a2a'}"/>`;
/* Graphitelektrode von y1 bis y2 mit Krokodilklemme */
const XELEK = (x, y1, y2, belag, bc) => `<rect x="${x - 5}" y="${y1}" width="10" height="${y2 - y1}" rx="1.5" fill="#2a2c32" stroke="#555a66"/><rect x="${x - 3}" y="${y1}" width="2.5" height="${y2 - y1}" fill="#6a6e78" opacity=".6"/>`
  + (belag ? `<rect x="${x - 5 - belag}" y="${y2 - 70}" width="${10 + 2 * belag}" height="70" rx="2" fill="${bc}"/>` : '')
  + `<rect x="${x - 8}" y="${y1 - 6}" width="16" height="12" rx="2" fill="#b87333" stroke="#6e4220"/><path d="M${x - 6} ${y1 - 3}h12M${x - 6} ${y1 + 1}h12" stroke="#e3a46a" stroke-width=".8"/>`;
const XKABEL = (d, col) => `<path d="${d}" stroke="${col}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Elektronen auf dem Weg d (rev: Gegenrichtung) */
const XELEKTR = (d, n, dur, rev) => { if (XR0()) return ''; let g = ''; for (let i = 0; i < n; i++) g += `<circle r="3" fill="#7fb0ff" stroke="#0b1022" stroke-width=".6"><animateMotion path="${d}" dur="${dur}s" begin="${(-i * dur / n).toFixed(2)}s" repeatCount="indefinite"${rev ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ''}/></circle>`; return g; };
/* kleiner Elektromotor (Solarmotor) mit Propellerscheibe; Anschlüsse bei (x-12, y+24) und (x+12, y+24) */
const XMOTOR = (x, y, an) => `<rect x="${x - 20}" y="${y - 14}" width="40" height="34" rx="6" fill="#c8ccd6" stroke="#6b7590"/><rect x="${x - 2}" y="${y - 26}" width="4" height="14" fill="#8a93a6"/>`
  + `<g transform="translate(${x} ${y - 28})"><g><ellipse cx="0" cy="0" rx="26" ry="5" fill="#ffc52e" opacity=".85"/>${an && !XR0() ? `<animateTransform attributeName="transform" type="scale" values="1 1;0.15 1;1 1" dur=".25s" repeatCount="indefinite"/>` : ''}</g></g>`
  + `<circle cx="${x - 12}" cy="${y + 24}" r="3" fill="#2f6fd6"/><circle cx="${x + 12}" cy="${y + 24}" r="3" fill="#e0463b"/>`;
const XLINKS = (x, y, x2) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2" fill="#3b4256" stroke="#8a93a6"/><rect x="${x2}" y="${y - 3}" width="${x - 8 - x2}" height="6" rx="2" fill="url(#x-sth)"/>`;
/* SVG-Markup als Gruppe einsetzen; liefert die Gruppe (für veränderliche Teile innerHTML neu setzen) */
const xg = (s, m) => { const g = sv('g', {}); g.innerHTML = m; s.append(g); return g; };
/* Bühne mit Laborhintergrund und Tisch; y0/h: sichtbarer Ausschnitt */
const XBILD = (ctx, label, y0 = 0, h = 440) => { const s = board(ctx, 520, h, label); s.setAttribute('viewBox', `0 ${y0} 520 ${h}`); s.classList.add('xbild'); xg(s, XDEFS + XTISCH()); return s; };
/* Digitale Waage (Oberkante Wägeplatte bei y = 372), Anzeige m in g */
const XWAAGE = (x, m, txt) => `<rect x="${x - 70}" y="374" width="140" height="20" rx="4" fill="url(#x-ru)" stroke="#8a93a6"/><rect x="${x - 60}" y="366" width="120" height="8" rx="2" fill="#c8ccd6" stroke="#8a93a6"/>`
  + `<rect x="${x - 34}" y="378" width="68" height="13" rx="2" fill="#1b2414"/><text x="${x + 30}" y="389" font-size="11" font-family="ui-monospace,Menlo,Consolas,monospace" fill="#7dff9a" text-anchor="end">${txt != null ? txt : m}</text><text x="${x + 40}" y="389" font-size="11" fill="#2a2f3a">g</text>`;
/* Messanzeige (LCD) mit Wert, Einheit und Beschriftung */
const XLCD = (x, y, w, wert, einh, titel, col = '#7dff9a') => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="6" fill="url(#x-mt)" stroke="#6b7590"/><text x="${x + w / 2}" y="${y + 13}" font-size="11" fill="#aeb8d0" text-anchor="middle" letter-spacing=".5">${titel}</text>`
  + `<rect x="${x + 8}" y="${y + 18}" width="${w - 16}" height="28" rx="3" fill="#1b2414"/><text x="${x + w - 14}" y="${y + 39}" font-size="17" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${col}" text-anchor="end">${wert}</text><text x="${x + 13}" y="${y + 39}" font-size="12" fill="#aeb8d0">${einh}</text>`;
/* Kerze auf dem Tisch (Höhe h), brennend an/aus */
const XKERZE = (x, h, an) => `<rect x="${x - 11}" y="${394 - h}" width="22" height="${h}" rx="2" fill="#efe6cf" stroke="#c9b98f"/><path d="M${x - 11} ${398 - h}q11 5 22 0" fill="#e2d6b4"/><path d="M${x} ${394 - h}v-9" stroke="#2b2b2b" stroke-width="1.6"/>`
  + (an ? `<path d="M${x} ${380 - h}c-6 -8 -5 -18 0 -30c5 12 6 22 0 30z" fill="#ffd34d"/><path d="M${x} ${388 - h}c-3 -4 -3 -9 0 -14c3 5 3 10 0 14z" fill="#ff9a2a"/><ellipse cx="${x}" cy="${387 - h}" rx="3" ry="4" fill="#6f8fff" opacity=".7"/>` : '');
/* Rundkolben: Mitte (x, y), Radius r, Hals bis yh; Inhalt lv (0…1) */
const XRUND = (x, y, r, yh, lv, col, op = 0.7, id = 'rk') => { const wl = y + r - lv * 2 * r; return (lv > 0 ? `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r - 1.5}"/></clipPath><rect x="${x - r}" y="${wl}" width="${2 * r}" height="${y + r - wl}" fill="${col}" opacity="${op}" clip-path="url(#${id})"/>` : '')
  + `<path d="M${x - 8} ${yh}V${y - r + 3}A${r} ${r} 0 1 0 ${x + 8} ${y - r + 3}V${yh}" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/><path d="M${x - r * 0.62} ${y - r * 0.2}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.3} ${-r * 0.42}" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" fill="none" stroke-linecap="round"/>`; };
/* Erlenmeyerkolben: Hals oben bei y, Boden auf y + h */
const XERLEN = (x, y, h, w, lv, col, op = 0.65) => { const hw = 9, sh = h * 0.28, ly = y + h - lv * (h - sh); const kx = t => hw + (w / 2 - hw) * Math.max(0, (t - (y + sh)) / (h - sh));
  return (lv > 0 ? `<path d="M${x - kx(ly) + 2} ${ly}L${x - w / 2 + 3} ${y + h - 2}H${x + w / 2 - 3}L${x + kx(ly) - 2} ${ly}Z" fill="${col}" opacity="${op}"/>` : '')
    + `<path d="M${x - hw - 3} ${y}h3V${y + sh}L${x - w / 2} ${y + h - 3}q0 3 4 3H${x + w / 2 - 4}q4 0 4 -3L${x + hw} ${y + sh}V${y}h3" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/>`; };
/* Standzylinder mit optionaler Glasplatte */
const XZYL = (x, y, w, h, lv, col, platte, op = 0.5) => (lv > 0 ? `<rect x="${x + 2}" y="${y + h * (1 - lv)}" width="${w - 4}" height="${h * lv - 2}" fill="${col}" opacity="${op}"/>` : '')
  + `<path d="M${x} ${y}V${y + h}H${x + w}V${y}" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8" stroke-width="1.6"/><rect x="${x - 8}" y="${y + h}" width="${w + 16}" height="6" rx="2" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".6"/>`
  + (platte ? `<rect x="${x - 6}" y="${y - 4}" width="${w + 12}" height="4" fill="#cfe2ff" opacity=".55" stroke="#d6e6ff"/>` : '');
/* Reagenzglasständer für n Gläser ab x mit Abstand d */
const XRGST = (x, n, d) => `<rect x="${x - 26}" y="350" width="${(n - 1) * d + 52}" height="8" rx="2" fill="#c49a6c" stroke="#7a5a3a"/><rect x="${x - 26}" y="384" width="${(n - 1) * d + 52}" height="10" rx="2" fill="#a67c52" stroke="#7a5a3a"/><rect x="${x - 26}" y="356" width="6" height="30" fill="#a67c52"/><rect x="${x + (n - 1) * d + 20}" y="356" width="6" height="30" fill="#a67c52"/>`;
/* Tropfpipette mit Gummihütchen, Spitze bei (x, y) */
const XPIPETTE = (x, y, col) => `<path d="M${x - 3} ${y - 70}V${y - 14}L${x} ${y}L${x + 3} ${y - 14}V${y - 70}Z" fill="url(#x-gl)" stroke="#d6e6ff" stroke-opacity=".8"/>` + (col ? `<path d="M${x - 2} ${y - 40}V${y - 14}L${x} ${y - 4}L${x + 2} ${y - 14}V${y - 40}Z" fill="${col}" opacity=".8"/>` : '') + `<rect x="${x - 6}" y="${y - 96}" width="12" height="28" rx="6" fill="#d0342c"/>`;
/* Spannungs-/Strommessgerät (Multimeter), Anzeige wert, Einheit; Buchsen bei (x+22, y+104) COM und (x+58, y+104) */
const XMULTI = (x, y, wert, einh) => `<rect x="${x}" y="${y}" width="80" height="120" rx="8" fill="#e0b52e" stroke="#7a5a10"/><rect x="${x + 6}" y="${y + 6}" width="68" height="108" rx="5" fill="#2b2f3a"/><rect x="${x + 12}" y="${y + 14}" width="56" height="26" rx="2" fill="#b8c8a8"/>`
  + `<text x="${x + 64}" y="${y + 33}" font-size="15" font-family="ui-monospace,Menlo,Consolas,monospace" fill="#1b2414" text-anchor="end">${wert}</text><text x="${x + 40}" y="${y + 52}" font-size="12" fill="#dfe6f5" text-anchor="middle">${einh}</text>`
  + `<circle cx="${x + 40}" cy="${y + 74}" r="12" fill="#3b4256" stroke="#8a93a6"/><path d="M${x + 40} ${y + 74}l6 -8" stroke="#e3e8f2" stroke-width="2"/><circle cx="${x + 22}" cy="${y + 104}" r="5" fill="#111" stroke="#666"/><circle cx="${x + 58}" cy="${y + 104}" r="5" fill="#c0302a" stroke="#666"/>`;
/* Kerzenflamme als eigene Gruppe (zum Kleinerwerden über style.transform = scale(...)); Fuß der Flamme bei (x, y) */
const XFLAMME = (s, x, y) => { const g = sv('g', { style: `transform-origin:${x}px ${y}px` }); g.innerHTML = `<path d="M${x} ${y}c-6 -8 -5 -18 0 -30c5 12 6 22 0 30z" fill="#ffd34d"/><path d="M${x} ${y + 8}c-3 -4 -3 -9 0 -14c3 5 3 10 0 14z" fill="#ff9a2a"/><ellipse cx="${x}" cy="${y + 7}" rx="3" ry="4" fill="#6f8fff" opacity=".7"/>`; s.append(g); return g; };
/* Brennerflamme veränderlich: Luftzufuhr k (0 … 1), Fuß bei (x, 297) */
const XBFLAMME = (x, k) => `<path d="${flamePath(x, 297, 20 - 6 * k, 96 - 60 * k)}" fill="#ffc52e" opacity="${(0.9 * (1 - k)).toFixed(2)}"/><path d="${flamePath(x, 297, 14, 34 + 22 * k)}" fill="#6f8fff" opacity="${(0.3 + 0.55 * k).toFixed(2)}"/><path d="${flamePath(x, 297, 7, 14 * k + 2)}" fill="#a8e6ff" opacity="${k.toFixed(2)}"/>`;
/* Porzellanschale (Abdampfschale), Rand bei y, halbe Breite r */
const XSCHALE = (x, y, r, inhalt) => `<path d="M${x - r} ${y}a${r} ${r * 0.5} 0 0 0 ${2 * r} 0z" fill="#f1f3f8" stroke="#b9c0cc" stroke-width="1.4"/>` + (inhalt ? `<path d="M${x - r * 0.8} ${y + 2}a${r * 0.8} ${r * 0.3} 0 0 0 ${1.6 * r} 0z" fill="${inhalt}" opacity=".8"/>` : '') + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="3" fill="none" stroke="#b9c0cc"/>`;
/* Dreifuß mit Drahtnetz, Oberkante bei y, Breite w */
const XDREIFUSS = (x, y, w) => `<path d="M${x - w / 2 + 6} ${y}L${x - w / 2 - 4} 394M${x + w / 2 - 6} ${y}L${x + w / 2 + 4} 394M${x} ${y}V394" stroke="#7a8296" stroke-width="4"/><rect x="${x - w / 2 - 6}" y="${y - 4}" width="${w + 12}" height="6" rx="2" fill="#9aa2b4"/><path d="M${x - w / 2 + 4} ${y - 4}h${w - 8}" stroke="#d0d6e2" stroke-dasharray="2 2"/>`;
/* Markierung für angetippte Geräte: m = XMARK(s); m(x, y, w, h) */
const XMARK = s => { const r = sv('rect', { fill: 'rgba(255,197,46,.08)', stroke: '#ffc52e', 'stroke-width': 3, rx: 12, opacity: 0, style: 'pointer-events:none;transition:opacity .3s' }); s.append(r); return (x, y, w, h) => { [['x', x], ['y', y], ['width', w], ['height', h]].forEach(([k, v]) => r.setAttribute(k, v)); r.setAttribute('opacity', 1); s.append(r); }; };

/* Prüfgremium 14.12.2026: Kein Knopf nur einmal. Ein Knopf, der sich nach seinem Vorgang sperrt, wird danach zu „Noch einmal“ und baut die Szene neu auf.
   Gesperrte Knöpfe sehen gesperrt aus. Gerätebilder sind am Handy größer, damit die Beschriftung lesbar bleibt. */
(() => { const st = document.createElement('style'); st.textContent = '.sc-btn:disabled{opacity:.45;cursor:default}.sc-btn:disabled:hover{border-color:#5058b0}@media (max-width:699px){.scene svg.board.xbild{max-height:46vh;width:100%}}'; document.head.append(st); })();
function szeneNeu(ctx) {
  if (typeof cur !== 'undefined' && cur) { cur.timers.forEach(clearTimeout); cur.timers = []; for (const o of cur.objs) { TICK.delete(o); if (o.destroy) o.destroy(); } cur.objs = []; }
  ctx.sceneEl.innerHTML = ''; ctx.row = null; ctx.scene = ctx.step.scene(ctx); if (ctx.step.erst) REIHE(ctx, ctx.sceneEl); if (typeof refit === 'function') refit();
}
function sbtn(ctx, label, fn) {
  if (!ctx.row) { ctx.row = el('div', { class: 'sc-row' }); ctx.sceneEl.append(ctx.row); }
  const b = el('button', { class: 'sc-btn', type: 'button', text: label });
  b.addEventListener('click', () => { if (b.dataset.neu) return szeneNeu(ctx); fn(b); if (b.disabled) ctx.later(() => { if (b.disabled && b.isConnected) { b.disabled = false; b.dataset.neu = '1'; b.textContent = 'Noch einmal'; } }, REDUCED ? 300 : 2600); });
  ctx.row.append(b); return b;
}

/* Norbert 15.12.2026: Gruppe am Ende einer Bindung (x1,y1)→(x2,y2). Das erste Atom (O) sitzt unmittelbar am Bindungsende.
   Zeigt die Bindung nach links, steht die Gruppe gespiegelt da (OH → HO), damit das O an der Bindung bleibt. */
function grp(s, x1, y1, x2, y2, t = 'OH', cls = 'y sm', links) { const fs = /big/.test(cls) ? 24 : /sm/.test(cls) ? 13 : 15, w = /big/.test(cls) ? 0.3 : 0.37, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, cx = x2 + ux * fs * (w + 0.1), cy = y2 + uy * fs * 0.48 + fs * 0.35;
  return ux < -0.35 ? tx(s, cx + fs * w, cy, links || [...t].reverse().join(''), cls, 'end') : tx(s, cx - fs * w, cy, t, cls, 'start'); }
/* Ladungszeichen direkt am Atom mit dem Ladungsüberschuss: Atom bei (x, y), Richtung w in Grad, Abstand d */
function lad(s, x, y, q, w = -135, d = 18, cls = 'y') { const a = w * Math.PI / 180; return tx(s, x + d * Math.cos(a), y + d * Math.sin(a) + 5, q, cls); }