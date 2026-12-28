// „Warum drei Stufen?“: zweimal dieselbe Rakete mit demselben Treibstoff. Links fallen leere Stufen ab, rechts nicht. Gerechnet mit der Raketengleichung (Ziolkowski, 1903), ohne Luft und Schwerkraft.
// Je Stufe: Treibstoff und Leermasse in Tonnen (samt Zwischenring), Ausströmgeschwindigkeit in km/s. Belege: README
export const STUFEN = [[2147, 136, 2.88], [443, 41, 4.13], [107, 13, 4.13]], NUTZLAST = 51, NOETIG = 12;
// Tempo in km/s, wenn von Stufe n der Anteil k verbrannt ist und vorher ausgebrannte Stufen abgeworfen wurden (ab) oder nicht
export function tempo(n, k, ab) { let m = NUTZLAST + STUFEN.reduce((a, s) => a + s[0] + s[1], 0), v = 0; for (let i = 0; i <= n; i++) { const [t, leer, c] = STUFEN[i], b = t * (i < n ? 1 : k); v += c * Math.log(m / (m - b)); m -= b; if (ab && i < n) m -= leer; } return v; }
const F = ['#f0902e', '#9a86ff', '#9a86ff'];
const de = x => x.toFixed(1).replace('.', ',');
const SAETZE = ['Zwei gleiche Raketen, gleich viel Treibstoff. Links darf leere Stufen abwerfen, rechts nicht.', 'Erste Stufe leer. Beide sind gleich schnell.', 'Links fällt die leere Stufe ab. Rechts muss sie mit.', 'Die zweite Stufe schiebt links viel weniger Gewicht. Deshalb wird links schneller.', 'Wieder wirft links den leeren Teil ab.', 'Links reicht das Tempo für den Weg zum Mond. Rechts fehlt viel, obwohl beide gleich viel getankt hatten.'];
const KNOPF = ['Erste Stufe zünden', 'Leere Stufe abwerfen', 'Zweite Stufe zünden', 'Leere Stufe abwerfen', 'Dritte Stufe zünden', 'Noch einmal'];
export function stufen(feld) {
  let s = 0, k = [0, 0, 0], ab = [0, 0], lauf = 0, brennt = -1; feld.innerHTML = '<div class="wett"><svg viewBox="0 0 320 218" role="img" aria-label="Zwei Raketen im Vergleich"></svg><div class="tempi"></div></div><p id="wettsatz" role="status"></p><div class="reihe"><button class="gold"></button></div>'; const svg = feld.querySelector('svg'), t = feld.querySelector('.tempi'), knopf = feld.querySelector('.gold'), satz = feld.querySelector('#wettsatz');
  const rakete = (x, wirft) => {
    let o = ''; const Y = h => 204 - h * 1.18; const teile = [[0, 0, 74], [1, 74, 112], [2, 112, 134]]; for (const [i, u, h] of teile) { const b = i < 2 ? 15 : 10, weg = wirft && i < 2 ? ab[i] : 0; if (weg >= 1) continue;
      const dy = weg * weg * 120, dreh = weg * 28, v = 1 - k[i], hh = (h - u) * 1.18 - 10; o += `<g transform="translate(${x} ${dy}) rotate(${dreh} 0 ${Y((u + h) / 2)})" opacity="${1 - weg}"><path d="M${-b * .55} ${Y(u)}l-3 7h${b * 1.1 + 6}l-3 -7z" fill="#8f98ab"/><rect x="${-b}" y="${Y(h)}" width="${2 * b}" height="${(h - u) * 1.18}" rx="2" fill="#16244f" stroke="#cfd9f5" stroke-width="1.5"/><rect x="${-b + 3}" y="${Y(u) - 4 - hh * v}" width="${2 * b - 6}" height="${Math.max(0, hh * v)}" rx="1.5" fill="${F[i]}"/></g>`;
      if (brennt === i) { const l = 13 + 5 * Math.sin(performance.now() / 45); o += `<path d="M${x - b * .6} ${Y(u) + 7}q${b * .6} ${l * 2.1} ${b * 1.2} 0z" fill="#ffd36a"/>`; } }
    return o + `<path d="M${x - 10} ${Y(134)}l4 -14h12l4 14z M${x - 5} ${Y(134) - 15}l5 -13l5 13z" fill="#f4f7ff"/>`; };
  const male = () => {
    const i = k[2] ? 2 : k[1] ? 1 : 0, v = [true, false].map(a => tempo(i, k[i], a)); svg.innerHTML = `<text x="80" y="15" text-anchor="middle">wirft ab</text><text x="240" y="15" text-anchor="middle">schleppt alles mit</text>${rakete(80, true)}${rakete(240, false)}`;
    t.innerHTML = v.map((x, j) => `<div><b>${de(x)}<small> km/s</small></b><i class="${x >= NOETIG ? 'gut' : ''}"><span style="width:${x / 13 * 100}%"></span><u style="left:${NOETIG / 13 * 100}%"></u></i></div>`).join('') + '<p>Strich: nötig für den Weg zum Mond, rund 12 km/s</p>';
  };
  const zeig = () => { satz.textContent = SAETZE[s]; knopf.textContent = KNOPF[s]; male(); };
  const fahre = (ms, f, fertig) => { const id = ++lauf, a = performance.now(); knopf.setAttribute('aria-disabled', 'true'); const bild = j => { if (id !== lauf || !feld.isConnected) return; const q = Math.min(1, Math.max(0, (j - a) / ms)); f(q); male(); if (q < 1) requestAnimationFrame(bild); else { knopf.removeAttribute('aria-disabled'); fertig(); } }; requestAnimationFrame(bild); };
  knopf.onclick = () => { if (knopf.getAttribute('aria-disabled')) return; if (s === 5) { s = 0; k = [0, 0, 0]; ab = [0, 0]; return zeig(); } const i = s >> 1, z = s; if (z % 2) fahre(1100, q => { ab[i] = q; }, () => { s++; zeig(); }); else { brennt = i; fahre(2600, q => { k[i] = q; }, () => { brennt = -1; s++; zeig(); }); } };
  zeig();
}
