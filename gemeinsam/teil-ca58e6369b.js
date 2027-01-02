'use strict';/*teil*/
/* Aufgabe „Beispiel“: fertig, wenn das Beispiel ganz durchgeklickt ist; volle Punkte für das Mitdenken */
Task.zeig = o => ctx => {
  let over = false;
  ctx.ui.append(el('p', { class: 'zg-hint', text: o.hint || 'Tippe das Beispiel bis zum Ende durch.' }));
  ctx.zeigFertig = () => { if (over || ctx.locked) return; over = true; ctx.finish(ctx.max, T(o.ok), 'ok'); };
};
(function () { if (document.getElementById('gx-zg')) return; const st = document.createElement('style'); st.id = 'gx-zg'; st.textContent = `
.zg-info{min-height:2.6em;margin:.35rem .2rem 0;font:600 .95rem/1.3 var(--f-body,sans-serif);color:#ffe08a}
.zg-hint{margin:.2rem 0;color:var(--ink2,#b9c3dc);font-size:.95rem}`; document.head.append(st); })();
/* Beispiel in Teilen: jeder Tipp auf „Nächster Teil“ blendet Gruppen ein (zeige) oder aus (weg), führt tu() aus und zeigt den Satz t.
   zeigTeile(ctx, [{ t, zeige: [g], weg: [g], tu() }], { start, reset() }) – am Ende ctx.zeigFertig(). Gruppe: zg(s). */
function zg(s) { const g = sv('g'); s.append(g); return g; }
function zeigTeile(ctx, teile, o = {}) {
  const G = new Set(); teile.forEach(t => [...(t.zeige || []), ...(t.weg || [])].forEach(g => G.add(g)));
  const anfang = new Map(); G.forEach(g => { g.style.transition = 'opacity .45s'; anfang.set(g, teile.some(t => (t.weg || []).includes(g)) && !teile.some(t => (t.zeige || []).includes(g)) ? 1 : 0); });
  const info = el('div', { class: 'zg-info', role: 'status' }); ctx.sceneEl.append(info);
  let k = -1, b = null;
  const start = () => { k = -1; G.forEach(g => { g.style.opacity = anfang.get(g); }); if (o.reset) o.reset(); info.textContent = o.start || 'Tippe auf „Nächster Teil“.'; if (b) b.hidden = false; if (typeof refit === 'function') refit(); };
  const go = () => { if (k >= teile.length - 1) return; const t = teile[++k];
    (t.zeige || []).forEach(g => { g.style.opacity = 1; }); (t.weg || []).forEach(g => { g.style.opacity = 0; }); if (t.tu) t.tu(); info.innerHTML = t.t;
    if (k === teile.length - 1) { b.hidden = true; ctx.later(() => { if (ctx.zeigFertig) ctx.zeigFertig(); }, 600); }
    if (typeof refit === 'function') refit(); };
  b = gxBtn(ctx, 'Nächster Teil', go); gxBtn(ctx, 'Von vorn', start); start();
}
/* Gegenstand gleitend an einen Ort schieben (CSS-Übergang auf dem SVG-Element) */
function zgZu(g, x, y, s = .8) { g.style.transition = `transform ${s}s cubic-bezier(.3,.7,.3,1), opacity .45s`; g.style.transform = `translate(${x}px, ${y}px)`; }

/* ===================== Informatik: Geräte im Detailgrad der Experimente (06.12.2026) =====================
   Selbst gezeichnet nach dem Bau üblicher Schul- und Heimgeräte (nichts übernommen): Laptop als Client, WLAN-Router,
   Server-Schrank (19-Zoll-Rack), Modellampel auf dem Steckbrett mit Mikrocontroller-Board.
   Jede Funktion liefert SVG-Text; (x, y) = Mitte unten (Standfläche), k = Maßstab. o.teile = Teile mit Hinweislinien beschriften. */
let GRID = 0, GRK = 1;
const GRF = 'var(--f-body,sans-serif)';
function grT(x, y, t, o = {}) { return `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 10}" font-weight="${o.w || 600}" fill="${o.c || '#d4dcf0'}" font-family="${GRF}">${t}</text>`; }
/* Hinweislinie mit Beschriftung: vom Punkt (x1,y1) zum Text bei (x2,y2) */
let GRS = 8;   /* Schriftgröße der Teilenamen in Einheiten des umgebenden Bildes */
function grZeig(x1, y1, x2, y2, t, a = 'start') { const ye = a === 'middle' ? y2 + Math.sign(y1 - y2) * GRS * .62 / GRK : y2; return `<path d="M${x1} ${y1}L${x2} ${ye}" stroke="#ffc52e" stroke-width="${(GRS / 9 / GRK).toFixed(2)}" fill="none"/><circle cx="${x1}" cy="${y1}" r="${(GRS / 4.5 / GRK).toFixed(2)}" fill="#ffc52e"/>` + grT(x2 + (a === 'start' ? 2 : a === 'end' ? -2 : 0), y2 + GRS * .38 / GRK, t, { a, s: GRS / GRK, w: 600, c: '#ffe08a' }); }
function grLG(id, st, x2 = 0, y2 = 1) { return `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`; }

/* ---------- Laptop (Client): Bildschirm mit Browser, Tastatur, Touchpad; 100 breit, 74 hoch ---------- */
function gLaptop(x, y, k = 1, o = {}) {
  GRK = k;
  const i = 'gl' + (++GRID);
  let h = `<defs>${grLG(i + 'a', [[0, '#c9d0dc'], [1, '#8d96a8']])}${grLG(i + 'b', [[0, '#2b3140'], [1, '#161a24']])}${grLG(i + 's', [[0, '#eaf1ff'], [1, '#c8d6f2']])}</defs>`;
  h += `<ellipse cx="0" cy="1" rx="54" ry="4" fill="#000" opacity=".35"/>`;
  /* Bildschirmdeckel */
  h += `<rect x="-40" y="-74" width="80" height="52" rx="4" fill="url(#${i}b)" stroke="#0b0e16" stroke-width="1"/><circle cx="0" cy="-71" r=".9" fill="#5b6478"/>`;
  h += `<rect x="-36" y="-68" width="72" height="42" rx="1" fill="url(#${i}s)"/>`;
  /* Browserfenster: Leiste mit Adresse, Inhalt */
  h += `<rect x="-36" y="-68" width="72" height="7" fill="#d5dcea"/>${[-33, -30, -27].map((cx, j) => `<circle cx="${cx}" cy="-64.5" r="1" fill="${['#ff6b5e', '#ffc52e', '#4fd494'][j]}"/>`).join('')}<rect x="-23" y="-66.5" width="52" height="4" rx="2" fill="#fff"/><rect x="-21" y="-65.4" width="22" height="1.8" rx=".9" fill="#9aa6c2"/>`;
  h += `<rect x="-32" y="-57" width="30" height="16" rx="1.5" fill="#7fb0ff" opacity=".7"/><path d="M-30 -43l7 -8 5 5 4 -3 6 6Z" fill="#4fb07a" opacity=".8"/>`;
  h += [0, 1, 2, 3].map(j => `<rect x="2" y="${-56 + j * 4.2}" width="${[28, 24, 30, 18][j]}" height="1.8" rx=".9" fill="#7c88a6"/>`).join('') + `<rect x="-32" y="-37" width="62" height="1.8" rx=".9" fill="#9aa6c2"/><rect x="-32" y="-33" width="48" height="1.8" rx=".9" fill="#9aa6c2"/>`;
  h += `<path d="M-40 -22h80l2 2h-84Z" fill="#3a4152"/>`;
  /* Tastaturteil in Aufsicht von schräg vorn */
  h += `<path d="M-42 -20H42L50 -2H-50Z" fill="url(#${i}a)" stroke="#5d6577" stroke-width=".8"/>`;
  for (let r = 0; r < 4; r++) { const yy = -18.5 + r * 3.4, sh = (r + 1) * 1.6, n = 12; for (let c = 0; c < n; c++) { const w0 = 76 + r * 3.4; h += `<rect x="${(-w0 / 2 + c * w0 / n + .5 - (r === 3 ? 0 : 0)).toFixed(1)}" y="${yy.toFixed(1)}" width="${(w0 / n - 1.1).toFixed(1)}" height="2.5" rx=".5" fill="#2a2f3b"/>`; } }
  h += `<path d="M-12 -4.2H12L13 -2.6H-13Z" fill="#a9b1c2" stroke="#7a8296" stroke-width=".5"/><path d="M-50 -2H50L48 0H-48Z" fill="#6c7488"/>`;
  if (o.teile) h += grZeig(30, -50, 52, -62, 'Browser') + grZeig(-36, -40, -50, -52, 'Bildschirm', 'end') + grZeig(-30, -10, -52, -14, 'Tastatur', 'end') + grZeig(10, -3.5, 52, -8, 'Touchpad');
  if (o.lab) h += grT(0, 14, o.lab, { s: 10.5, w: 700 });
  return `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
}

/* ---------- WLAN-Router: flaches Gehäuse, drei Antennen, Status-LEDs vorn, Anschlüsse an der Seite; 110 breit ---------- */
function gRouter(x, y, k = 1, o = {}) {
  GRK = k;
  const i = 'gr' + (++GRID);
  let h = `<defs>${grLG(i + 'f', [[0, '#3a4152'], [1, '#232834']])}${grLG(i + 't', [[0, '#525b70'], [1, '#3a4152']])}${grLG(i + 'n', [[0, '#2a2f3b'], [.5, '#4a5266'], [1, '#2a2f3b']], 1, 0)}</defs>`;
  h += `<ellipse cx="4" cy="1" rx="58" ry="4.5" fill="#000" opacity=".35"/>`;
  /* Antennen (drehbar gelagert) */
  [[-30, -14], [0, 0], [30, 14]].forEach(([ax, ang]) => { h += `<g transform="translate(${ax} -26) rotate(${ang})"><rect x="-2.6" y="-40" width="5.2" height="40" rx="2.6" fill="url(#${i}n)" stroke="#11141b" stroke-width=".7"/><rect x="-3.4" y="-3" width="6.8" height="5" rx="1.2" fill="#1b1f29"/></g>`; });
  /* Oberseite, Front, rechte Seitenfläche */
  h += `<path d="M-48 -26L-40 -34H56L48 -26Z" fill="url(#${i}t)" stroke="#11141b" stroke-width=".8"/>`;
  h += `<path d="M48 -26L56 -34V-8L48 0Z" fill="#2a2f3b" stroke="#11141b" stroke-width=".8"/>`;
  h += `<rect x="-48" y="-26" width="96" height="26" rx="2" fill="url(#${i}f)" stroke="#11141b" stroke-width=".8"/>`;
  for (let j = 0; j < 9; j++) h += `<rect x="${-30 + j * 7}" y="-32" width="4.5" height="1.2" rx=".6" fill="#2b313f" transform="skewX(-45)"/>`;
  /* Status-LEDs mit Zeichen */
  const L = [['Power', '#4fd494'], ['Internet', '#4fd494'], ['WLAN', '#7fb0ff'], ['LAN', '#4fd494']];
  L.forEach(([n, c], j) => { const lx = -34 + j * 14; h += `<circle class="${j > 1 ? 'gx-led' : ''}" cx="${lx}" cy="-13" r="2" fill="${c}"/><circle cx="${lx}" cy="-13" r="4.5" fill="${c}" opacity=".18"/>`; });
  h += `<path d="M-37 -6.5a4 4 0 0 1 6 0" fill="none" stroke="#9aa6c2" stroke-width=".8"/><circle cx="-20" cy="-6" r="1.6" fill="none" stroke="#9aa6c2" stroke-width=".7"/><path d="M-9.5 -7a3 3 0 0 1 5 0M-8.5 -5.6a1.6 1.6 0 0 1 3 0" fill="none" stroke="#9aa6c2" stroke-width=".7"/><rect x="5.5" y="-7.4" width="4" height="3" rx=".4" fill="none" stroke="#9aa6c2" stroke-width=".7"/>`;
  h += grT(28, -9, 'WLAN', { s: 6.5, w: 700, c: '#8f9cc0' });
  for (let j = 0; j < 4; j++) h += `<path d="M${50 + j * 1.6} ${-28 + j * 1.6 + 4}v12" stroke="#1b1f29" stroke-width=".8"/>`;
  /* Rückseite mit Anschlüssen: WAN blau, 4 × LAN gelb, Netzteilbuchse, Reset */
  if (o.teile) { h += `<rect x="-48" y="12" width="96" height="16" rx="2" fill="#232834" stroke="#11141b" stroke-width=".8"/>` + grT(-46, 9, 'Rückseite', { a: 'start', s: 7 / GRK, w: 600, c: '#8f9cc0' });
    const port = (px, c) => `<rect x="${px}" y="15.5" width="8" height="7" rx=".6" fill="#0b0e16" stroke="${c}" stroke-width="1.4"/><rect x="${px + 2}" y="20.5" width="4" height="2" fill="${c}"/>`;
    h += port(-42, '#3d7be0') + [0, 1, 2, 3].map(n => port(-26 + n * 11, '#e8b12a')).join('') + `<circle cx="28" cy="19" r="3" fill="#0b0e16" stroke="#9aa6c2" stroke-width=".8"/><circle cx="28" cy="19" r="1" fill="#9aa6c2"/><circle cx="40" cy="19" r="1.6" fill="#5b6478"/>`; }
  if (o.teile) h += grZeig(-22, -52, -52, -66, 'Antennen', 'end') + grZeig(-34, -13, -52, -22, 'Status-LEDs', 'end') + grZeig(-38, 22, -52, 38, 'WAN zum Internet', 'end') + grZeig(0, 22, 0, 40, 'LAN 1–4 für Geräte im Haus', 'middle') + grZeig(28, 22, 52, 38, 'Strom');
  if (o.lab) h += grT(0, 14, o.lab, { s: 10.5, w: 700 });
  return `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
}

/* ---------- Server-Schrank (19-Zoll-Rack) mit Patchfeld, zwei 1-HE-Servern, Speichergerät; 70 breit, 120 hoch ---------- */
function gServer(x, y, k = 1, o = {}) {
  GRK = k;
  const i = 'gs' + (++GRID);
  let h = `<defs>${grLG(i + 'g', [[0, '#3c4456'], [1, '#262b37']])}${grLG(i + 'u', [[0, '#5b6478'], [1, '#3a4152']])}${grLG(i + 'm', [[0, '#9aa3b6'], [1, '#6c7488']])}</defs>`;
  h += `<ellipse cx="0" cy="1" rx="42" ry="4" fill="#000" opacity=".35"/>`;
  h += `<rect x="-35" y="-122" width="70" height="120" rx="3" fill="url(#${i}g)" stroke="#0b0e16" stroke-width="1"/><rect x="-35" y="-122" width="70" height="7" rx="2" fill="#1b1f29"/><rect x="-33" y="-3" width="8" height="3" fill="#11141b"/><rect x="25" y="-3" width="8" height="3" fill="#11141b"/>`;
  h += `<rect x="-29" y="-113" width="4" height="106" fill="#1b1f29"/><rect x="25" y="-113" width="4" height="106" fill="#1b1f29"/>`;
  for (let j = 0; j < 26; j++) h += `<rect x="-28" y="${-112 + j * 4}" width="1.8" height="1.8" fill="#4a5266"/><rect x="26.2" y="${-112 + j * 4}" width="1.8" height="1.8" fill="#4a5266"/>`;
  /* Patchfeld mit Kabeln */
  h += `<rect x="-26" y="-110" width="52" height="9" fill="#1b1f29" stroke="#4a5266" stroke-width=".5"/>`;
  for (let j = 0; j < 12; j++) h += `<rect x="${-23 + j * 4}" y="-107.5" width="2.8" height="2.4" fill="#0b0e16"/>`;
  [[0, '#3d7be0'], [2, '#e8b12a'], [3, '#e8b12a'], [6, '#4fd494'], [9, '#3d7be0']].forEach(([j, c]) => { h += `<path d="M${-21.6 + j * 4} -106 C${-21.6 + j * 4} -98 ${30} ${-96 + j} 30 ${-88 + j * 2}" fill="none" stroke="${c}" stroke-width="1.3" opacity=".9"/>`; });
  /* zwei Server (je 1 HE) */
  [-96, -86].forEach((yy, n) => { h += `<rect x="-26" y="${yy}" width="52" height="8.4" rx="1" fill="url(#${i}m)" stroke="#2a2f3b" stroke-width=".5"/>`;
    for (let j = 0; j < 6; j++) h += `<rect x="${-23 + j * 5.2}" y="${yy + 1.4}" width="4.4" height="5.6" rx=".5" fill="#3a4152"/><rect x="${-22.4 + j * 5.2}" y="${yy + 2}" width="3.2" height="1" fill="#6c7488"/>`;
    h += `<circle class="gx-led" cx="16" cy="${yy + 4.2}" r="1.1" fill="#4fd494"/><circle cx="20" cy="${yy + 4.2}" r="1.1" fill="${n ? '#4fd494' : '#ffc52e'}"/><rect x="8" y="${yy + 2.2}" width="5" height="4" rx=".5" fill="#11141b"/>`; });
  /* Speichergerät (2 HE) mit Laufwerksschächten */
  h += `<rect x="-26" y="-75" width="52" height="17" rx="1" fill="url(#${i}u)" stroke="#1b1f29" stroke-width=".5"/>`;
  for (let r = 0; r < 2; r++) for (let j = 0; j < 4; j++) h += `<rect x="${-24 + j * 12}" y="${-73.4 + r * 7.6}" width="11" height="6.4" rx=".6" fill="#2a2f3b" stroke="#6c7488" stroke-width=".4"/><circle class="${(r + j) % 3 ? '' : 'gx-led'}" cx="${-15 + j * 12}" cy="${-70.2 + r * 7.6}" r=".8" fill="#4fd494"/>`;
  /* Lüftungsblende, leere Einschübe */
  h += `<rect x="-26" y="-54" width="52" height="8" rx="1" fill="#2a2f3b"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(j => `<rect x="${-22 + j * 5}" y="-52" width="3" height="4" rx="1" fill="#11141b"/>`).join('');
  h += `<rect x="-26" y="-42" width="52" height="36" rx="1" fill="#1f2430"/><rect x="-24" y="-40" width="48" height="2" fill="#2a2f3b"/>`;
  h += `<rect x="-22" y="-30" width="44" height="14" rx="1.5" fill="#2a2f3b" stroke="#3a4152" stroke-width=".5"/>` + grT(0, -20.5, 'USV', { s: 6.5, w: 700, c: '#8f9cc0' }) + `<circle cx="16" cy="-23" r="1.2" fill="#4fd494"/>`;
  if (o.teile) h += grZeig(-20, -105, -52, -116, 'Patchfeld', 'end') + grZeig(-24, -92, -52, -96, 'Server (1 HE)', 'end') + grZeig(-24, -66, -52, -72, 'Speicher', 'end') + grZeig(-22, -23, -52, -30, 'Notstrom (USV)', 'end') + grZeig(16, -91.8, 44, -100, 'Betriebs-LED');
  if (o.lab) h += grT(0, 14, o.lab, { s: 10.5, w: 700 });
  return `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
}

/* ---------- Modellampel: Mikrocontroller-Board, Steckbrett, drei LEDs mit Vorwiderständen 220 Ω; 300 breit, 140 hoch ---------- */
/* an: [rot, gelb, grün] als 0/1. Rechnung zum Vorwiderstand: (5 V − 2 V) / 220 Ω ≈ 14 mA, sicher unter 20 mA. */
function gAmpelAufbau(x, y, k = 1, o = {}) {
  GRK = k;
  const i = 'ga' + (++GRID), an = o.an || [1, 0, 0];
  const LED = [['#ff3b2f', '#ff8a80', 'rot'], ['#ffb300', '#ffe08a', 'gelb'], ['#1fbf5f', '#8ff0b4', 'grün']];
  let h = `<defs>${grLG(i + 'p', [[0, '#1d6b8f'], [1, '#124b66']])}${grLG(i + 'w', [[0, '#f4f2ec'], [1, '#dcd8cc']])}${LED.map(([c, l], j) => `<radialGradient id="${i}l${j}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${l}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}</defs>`;
  h += `<rect x="-150" y="-140" width="300" height="140" rx="6" fill="#2b2420"/><rect x="-150" y="-140" width="300" height="140" rx="6" fill="#000" opacity=".15"/>`;
  /* Mikrocontroller-Board (allgemein, ohne Marke) */
  h += `<rect x="-140" y="-120" width="100" height="70" rx="4" fill="url(#${i}p)" stroke="#0c3346" stroke-width="1"/>`;
  [[-136, -116], [-44, -116], [-136, -54], [-44, -54]].forEach(([a, b]) => { h += `<circle cx="${a}" cy="${b}" r="2.2" fill="#2b2420" stroke="#c9b37a" stroke-width=".8"/>`; });
  h += `<rect x="-148" y="-110" width="16" height="12" rx="1.2" fill="#c3c9d4" stroke="#6c7488" stroke-width=".6"/>` + grT(-129, -101, 'USB', { s: 5.5, a: 'start', c: '#cfe6f2' });
  h += `<rect x="-112" y="-96" width="30" height="22" rx="1.5" fill="#1b1f29"/>` + Array.from({ length: 7 }, (_, j) => `<rect x="${-110 + j * 4}" y="-99" width="1.6" height="3" fill="#c9cfd9"/><rect x="${-110 + j * 4}" y="-74" width="1.6" height="3" fill="#c9cfd9"/>`).join('') + grT(-97, -82, 'µC', { s: 7, c: '#8f9cc0' });
  h += `<rect x="-70" y="-100" width="10" height="6" rx="1" fill="#c3c9d4"/><circle class="gx-led" cx="-64" cy="-86" r="1.4" fill="#4fd494"/>`;
  /* Steckleiste oben mit Pins */
  const pins = ['13', '12', '11', 'GND'];
  h += `<rect x="-136" y="-124" width="88" height="7" fill="#11141b"/>`;
  for (let j = 0; j < 11; j++) h += `<rect x="${-133 + j * 8}" y="-122.4" width="3.6" height="3.6" fill="#3a3f4a"/>`;
  pins.forEach((p, j) => { h += grT(-69 + j * 8, -111, p, { s: 4.6, c: '#eaf4fb' }); });
  /* Steckbrett */
  h += `<rect x="-20" y="-126" width="160" height="106" rx="3" fill="url(#${i}w)" stroke="#b9b3a3" stroke-width=".8"/><rect x="-16" y="-122" width="152" height="3" fill="#3d7be0" opacity=".55"/><rect x="-16" y="-115" width="152" height="1.2" fill="#ff6b5e" opacity=".55"/>`;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 30; c++) if (r !== 6 && r !== 7) h += `<rect x="${-14 + c * 5}" y="${-110 + r * 6.2}" width="1.6" height="1.6" fill="#8a8578"/>`;
  h += `<rect x="-18" y="-71" width="156" height="5" fill="#d0ccbf"/>`;
  /* drei LEDs mit Vorwiderständen; Kabel vom Board zu den Widerständen */
  [0, 1, 2].forEach(j => { const cx = 20 + j * 40, on = an[j];
    h += `<path d="M${-69 + j * 8} -120C${-69 + j * 8} -136 ${cx - 8} -138 ${cx - 8} -104" fill="none" stroke="${['#ff6b5e', '#ffc52e', '#4fd494'][j]}" stroke-width="2.2" stroke-linecap="round"/>`;
    h += `<path d="M${cx - 8} -104V-96M${cx - 8} -76V-64" stroke="#b9bec8" stroke-width="1.1"/><rect x="${cx - 11}" y="-96" width="6" height="20" rx="2.8" fill="#d9c49a" stroke="#9b8558" stroke-width=".5"/>` + [['#d6322a', 0], ['#d6322a', 1], ['#7a4a22', 2], ['#c9a227', 3.6]].map(([c, d]) => `<rect x="${cx - 11}" y="${-93 + d * 3.2}" width="6" height="1.6" fill="${c}"/>`).join('');
    h += `<path d="M${cx - 8} -64H${cx - 3}M${cx + 3} -64V-48M${cx - 3} -64V-58" stroke="#b9bec8" stroke-width="1.1" fill="none"/>`;
    if (on) h += `<circle cx="${cx}" cy="-62" r="15" fill="${LED[j][1]}" opacity=".3"/>`;
    h += `<path d="M${cx - 5.5} -58V-68a5.5 5.5 0 0 1 11 0V-58Z" fill="${on ? `url(#${i}l${j})` : LED[j][0]}" opacity="${on ? 1 : .45}" stroke="${LED[j][0]}" stroke-width=".6"/><rect x="${cx - 6.5}" y="-58" width="13" height="2" rx=".6" fill="${LED[j][0]}" opacity="${on ? 1 : .5}"/>`;
    h += `<path d="M${cx + 3} -48H${cx + 12}V-28" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`; });
  h += `<path d="M-45 -120C-40 -136 -26 -40 -16 -27H136" fill="none" stroke="#222" stroke-width="2.2" stroke-linecap="round"/><rect x="-16" y="-29" width="152" height="1.2" fill="#3d7be0" opacity=".55"/>`;
  if (o.teile) h += grZeig(-90, -60, -90, -14, 'Mikrocontroller-Board', 'middle') + grZeig(-140, -104, -140, -144, 'USB zum Rechner', 'start') + grZeig(12, -86, 0, -152, 'Vorwiderstand 220 Ω', 'middle') + grZeig(26, -68, 70, -152, 'LED', 'middle') + grZeig(110, -40, 128, -152, 'Steckbrett', 'middle');
  if (o.lab) h += grT(0, 14, o.lab, { s: 10.5, w: 700 });
  return `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
}

/* ---------- Verkehrsampel (Straße): Gehäuse mit Kontrastblende, Schuten über den Lichtern, Mast; 60 breit, oben bei y ---------- */
/* Die drei Lichter tragen data-an="0|1|2"; gAmpelSetze(g, [r, g, b]) schaltet sie. */
function gVerkehrsampel(x, y, k = 1) {
  const i = 'gv' + (++GRID);
  let h = `<defs>${grLG(i + 'h', [[0, '#3a4152'], [.5, '#4a5266'], [1, '#2a2f3b']], 1, 0)}${['#ff3b2f', '#ffb300', '#1fbf5f'].map((c, j) => `<radialGradient id="${i}l${j}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${['#ff9a90', '#ffe08a', '#8ff0b4'][j]}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}</defs>`;
  h += `<rect x="-5" y="112" width="10" height="${40}" fill="url(#${i}h)"/><rect x="-36" y="-6" width="72" height="126" rx="6" fill="#111" stroke="#f2f2f2" stroke-width="3"/>`;
  h += `<rect x="-26" y="0" width="52" height="114" rx="8" fill="url(#${i}h)" stroke="#11141b" stroke-width="1"/>`;
  [20, 57, 94].forEach((cy, j) => { const off = ['#4a1a17', '#4a3a12', '#123a22'][j];
    h += `<circle cx="0" cy="${cy}" r="14.5" fill="#0b0e16"/><circle cx="0" cy="${cy}" r="12" fill="${off}"/>`;
    h += `<g data-an="${j}" opacity="0"><circle cx="0" cy="${cy}" r="24" fill="${['#ff6b5e', '#ffc52e', '#4fd494'][j]}" opacity=".22"/><circle cx="0" cy="${cy}" r="12" fill="url(#${i}l${j})"/></g>`;
    h += `<path d="M-16 ${cy - 11}Q0 ${cy - 22} 16 ${cy - 11}L19 ${cy - 7}Q0 ${cy - 18} -19 ${cy - 7}Z" fill="#1b1f29"/>`; });
  return `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
}
function gAmpelSetze(g, an) { g.querySelectorAll('[data-an]').forEach(e => e.setAttribute('opacity', an[+e.getAttribute('data-an')] ? 1 : 0)); }
/* Geräte in ein SVG einsetzen (Lernpfade bauen Bilder mit sv(); diese Funktion hängt fertigen SVG-Text als Gruppe an) */
function gIn(s, html) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; s.append(g); return g; }