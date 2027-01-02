'use strict';/*teil*/


/* Felsengrab im Garten, mit Rollstein (offen: Stein beiseite, Licht, Leinentücher) */
function GRAB(offen, lang, teil) {
  /* lang: Fels und Mauer laufen nach links aus dem Bild hinaus */
  const L = lang ? -720 : 0;
  /* Grabanlage: Felswand aus Kalkstein mit gehauener Fassade, Mauer darüber, Steinrinne, Garten davor */
  const H1 = '#e6dcc4', H2 = '#d2c5a8', H3 = '#b9ab8e', H4 = '#958870', H5 = '#62584a', FU = '#7d7160';
  const quader = (x0, y0, w, h, rows, seed) => { let o = ''; const r = RND(seed); for (let j = 0; j < rows; j++) { const y = y0 + j * h / rows, hh = h / rows; let x = x0 + (j % 2 ? -10 : 0);
      while (x < x0 + w) { const bw = 16 + r() * 14, xa = Math.max(x0, x), xb = Math.min(x0 + w, x + bw); if (xb > xa + 2) o += `<rect x="${xa.toFixed(1)}" y="${y.toFixed(1)}" width="${(xb - xa - 1.2).toFixed(1)}" height="${(hh - 1.2).toFixed(1)}" fill="${[H1, H2, H2, H3][Math.floor(r() * 4)]}"/>`; x += bw; } }
    return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${FU}"/>` + o; };
  /* Mauer aus Quadern oben, dahinter Himmel */
  /* Mauer mit unregelmäßiger Krone: links höher, nach rechts abgetreppt und schräg abfallend, einzelne Steine fehlen */
  const krone = x => { const P = [[-720, -158], [-400, -150], [-200, -156], [-130, -150], [-70, -146], [-20, -146], [10, -138], [50, -134], [70, -122], [96, -108], [118, -96], [140, -92]];
    for (let k = 1; k < P.length; k++) if (x <= P[k][0]) { const [a, ya] = P[k - 1], [b, yb] = P[k]; return ya + (yb - ya) * (x - a) / (b - a); } return -92; };
  const mauer = (() => { const r = RND(31), x0 = L || -128, rows = 6, hh = 10.8, top = -150; let o = '';
    for (let j = 0; j < rows; j++) { const y = top + j * hh; let x = x0 - (j % 2 ? 9 : 0);
      while (x < 128) { const bw = 15 + r() * 15, xa = Math.max(x0, x), xb = Math.min(128, x + bw), m = (xa + xb) / 2, luecke = j < 2 && r() < .08;
        if (xb > xa + 2 && y >= krone(m) - 2 && !luecke) o += `<rect x="${xa.toFixed(1)}" y="${y.toFixed(1)}" width="${(xb - xa - 1.2).toFixed(1)}" height="${(hh - 1.2).toFixed(1)}" fill="${[H1, H2, H2, H3][Math.floor(r() * 4)]}"/>`; x += bw; } }
    /* Fugenmörtel nur hinter vorhandenen Steinen */
    let d = `M${x0} -86`; for (let x = x0; x <= 128; x += 8) d += `L${x} ${(krone(x) + 6).toFixed(1)}`; d += 'L128 -86Z';
    return `<path d="${d}" fill="${FU}"/>` + o; })()
    + `<ellipse cx="-80" cy="-147" rx="12" ry="4" fill="#5f8f45"/><ellipse cx="-30" cy="-147" rx="7" ry="3" fill="#4a7a3a"/><ellipse cx="62" cy="-129" rx="10" ry="3.5" fill="#4a7a3a"/><ellipse cx="108" cy="-102" rx="9" ry="3" fill="#5f8f45"/>`
    + `<path d="M40 -136q4 -10 10 -12M40 -136q-2 -9 -8 -11${L ? 'M-150 -152q3 -8 8 -10M-150 -152q-2 -7 -7 -9' : ''}" stroke="#5f8f45" stroke-width="2" fill="none"/>`;
  const wand = (L ? `<path d="M${L} 0V-86L-300 -92L-240 -86L-200 -92L-160 -87L-100 -87V0Z" fill="${H2}"/><path d="M${L} -86L-300 -92L-240 -86L-200 -92L-160 -87L-132 -86" stroke="${H4}" stroke-width="2" fill="none"/>`
      + `<path d="M-250 -64Q-220 -74 -190 -60T-140 -54L-142 -36Q-180 -44 -246 -34Z" fill="${H3}" opacity=".7"/><path d="M-230 -26Q-212 -34 -190 -24L-194 -8Q-214 -12 -228 -6Z" fill="${H1}" opacity=".6"/><path d="M-210 -70l6 10 -4 8M-170 -40l8 6M-270 -50l-6 10" stroke="${H5}" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`
      + `<path d="M-206 -38V-54q0 -5 5 -5h5q5 0 5 5v16Z" fill="${H5}"/><path d="M-204 -40V-53q0 -3 3 -3h5q3 0 3 3v13Z" fill="#2a251e"/>` : '')
    + `<path d="M${L ? -132 : -134} 0L${L ? -132 : -128} -26L${L ? -132 : -136} -50L${L ? '-132 -86' : '-128 -80'}L-112 -90L-90 -84L-70 -94L-46 -88L-24 -96L4 -90L30 -98L56 -90L80 -96L104 -88L128 -92L134 -64L126 -40L136 -16L132 0Z" fill="${H2}"/>`
    + `<path d="M${L ? -132 : -128} ${L ? -86 : -80}L-112 -90L-90 -84L-70 -94L-46 -88L-24 -96L4 -90L30 -98L56 -90L80 -96L104 -88L128 -92" stroke="${H4}" stroke-width="2" fill="none"/>`
    /* Verwitterung: helle und dunkle Flecken */
    + `<path d="M-120 -70Q-100 -78 -84 -66T-60 -60L-62 -44Q-90 -50 -118 -40Z" fill="${H3}" opacity=".7"/><path d="M60 -80Q86 -88 110 -76L118 -54Q96 -60 70 -52Z" fill="${H3}" opacity=".7"/>`
    + `<path d="M-108 -30Q-96 -38 -80 -28L-84 -12Q-100 -16 -110 -10Z" fill="${H1}" opacity=".7"/><path d="M84 -40Q100 -46 116 -36L114 -18Q98 -22 86 -16Z" fill="${H1}" opacity=".6"/>`
    + `<path d="M-118 -56l10 4 6 -6M-74 -78l-4 12 6 8M94 -70l6 10 -4 8M108 -30l-8 6M-36 -86l2 8" stroke="${H5}" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`
    /* gehauene Fassadenfläche, leicht zurückgesetzt */
    + `<path d="M-64 0V-74H62V0Z" fill="${H3}"/><path d="M-64 0V-74H62" fill="none" stroke="${H5}" stroke-width="1.6" stroke-opacity=".7"/><path d="M-62 -72H60V-68H-58V0H-62Z" fill="${H4}" opacity=".6"/>`
    + `<path d="M-50 -60q20 -4 40 0M14 -64q18 -3 36 1M-56 -20q8 -2 14 0" stroke="${H5}" stroke-opacity=".3" stroke-width="1" fill="none"/>`
    /* Nischen und Fenster */
    + `<path d="M-50 -38V-56q0 -6 6 -6h6q6 0 6 6v18Z" fill="${H5}"/><path d="M-48 -40V-55q0 -4 4 -4h6q4 0 4 4v15Z" fill="#2a251e"/>`
    + `<rect x="24" y="-58" width="12" height="13" fill="${H5}"/><rect x="26" y="-56" width="8" height="10" fill="${offen ? '#fff3c8' : '#1c1814'}"/>`
    /* zugemauerter Teil rechts vom Eingang */
    + quader(16, -36, 38, 36, 4, 23) + `<path d="M16 -36h38" stroke="${H5}" stroke-width="1.2"/>`
    /* Rahmen des Eingangs */
    + `<path d="M-20 0V-46h32V0Z" fill="${H5}"/><path d="M-20 -46h32" stroke="#f3ead6" stroke-opacity=".5" stroke-width="1.5"/>`;
  const innen = offen
    ? `<path d="M-16 0V-42h24V0Z" fill="#fff3c8"/><path d="M-16 0V-42h24V0Z" fill="${U('glow')}"/><rect x="-14" y="-12" width="20" height="6" fill="#cfc4a8"/><path d="M-12 -12q3 -5 8 -3q5 -3 9 1l1 2h-18Z" fill="${U('cloth')}"/>`
    : `<path d="M-16 0V-42h24V0Z" fill="#0d0b08"/>`;
  /* Steinrinne für den Rollstein */
  const rinne = `<path d="M-108 -2h132v8h-132Z" fill="${H4}"/><path d="M-106 0h128v3h-128Z" fill="${H5}"/><path d="M-108 -2h132" stroke="#f3ead6" stroke-opacity=".4"/>`;
  const stein = x => `<ellipse cx="${x}" cy="3" rx="24" ry="3" fill="#000" opacity=".45"/><circle cx="${x}" cy="-23" r="25" fill="${H2}"/><circle cx="${x}" cy="-23" r="25" fill="none" stroke="${H5}" stroke-width="2.4"/>`
    + `<circle cx="${x}" cy="-23" r="17" fill="none" stroke="${H4}" stroke-opacity=".5" stroke-width="5"/><path d="M${x - 16} -38a21 21 0 0 1 25 -8" stroke="#f3ead6" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `<path d="M${x - 9} -10l5 -4M${x + 10} -30l3 5" stroke="${H5}" stroke-opacity=".6" stroke-width="1"/>`;
  /* Garten davor: Büsche links, Agave rechts, Blumen */
  const busch = (x, y, k, c1, c2) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="-12" rx="22" ry="14" fill="${c1}"/><ellipse cx="-12" cy="-20" rx="12" ry="10" fill="${c2}"/><ellipse cx="10" cy="-22" rx="11" ry="9" fill="${c1}"/><ellipse cx="2" cy="-28" rx="8" ry="6" fill="${c2}" opacity=".9"/></g>`;
  const agave = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + [-70, -45, -20, 0, 20, 45, 70].map((a, i) => `<path d="M0 0Q${(Math.sin(a * Math.PI / 180) * 10).toFixed(1)} -14 ${(Math.sin(a * Math.PI / 180) * 26).toFixed(1)} ${(-Math.cos(a * Math.PI / 180) * 30).toFixed(1)}Q${(Math.sin(a * Math.PI / 180) * 6).toFixed(1)} -10 4 0Z" fill="${i % 2 ? '#7fa58a' : '#6a9478'}"/>`).join('') + `</g>`;
  const garten = busch(-112, 6, 1.1, '#3f6a32', '#5f8f45') + busch(-82, 8, .8, '#4a7a3a', '#6f9f50') + agave(104, 6, 1) + busch(78, 8, .6, '#3f6a32', '#5f8f45') + (L ? busch(-180, 8, 1, '#4a7a3a', '#6f9f50') + busch(-250, 6, .8, '#3f6a32', '#5f8f45') : '')
    + [-60, -48, 32, 46, 60].map((x, i) => `<path d="M${x} 6q-2 -8 -6 -11M${x} 6q1 -9 4 -13M${x} 6q3 -6 8 -8" stroke="${i % 2 ? '#4a7a3a' : '#5f8f45'}" stroke-width="1.6" fill="none"/>`).join('')
    + `<circle cx="-96" cy="-14" r="2.2" fill="#ffd75e"/><circle cx="-78" cy="-8" r="2" fill="#ff9ac8"/><circle cx="-104" cy="-22" r="1.8" fill="#fff"/><circle cx="40" cy="1" r="2" fill="#ffd75e"/><circle cx="54" cy="2" r="1.8" fill="#fff"/>`;
  const boden = `<path d="M${L || -140} 2Q-170 -10 -120 -6T-60 0T10 6T80 9T150 4Q172 8 190 60H${L || -140}Z" fill="#2c4228"/><path d="M${L || -140} 2Q-170 -10 -120 -6T-60 0T10 6T80 9T150 4" stroke="#4a6a3a" stroke-width="1.6" fill="none"/>`;
  const licht = offen ? `<circle cx="-4" cy="-24" r="64" fill="${U('glow')}" opacity=".75"/>` : '';
  const strahl = offen ? `<path d="M-16 6L-50 18H44L8 6Z" fill="#fff3c8" opacity=".3"/>` : '';
  /* teil (06.12.2026, Ostermorgen): 'ohne' = Grab ohne Rollstein, 'stein' = nur der Stein um (0|−23), 'innen' = nur die offene, helle Kammer */
  if (teil === 'stein') return stein(0).replace(/^<ellipse[^>]*\/>/, '');
  if (teil === 'innen') return innen;
  return `<ellipse cx="${L / 2}" cy="8" rx="${132 - L / 2}" ry="7" fill="${U('shadow')}"/>` + mauer + wand + licht + innen + boden + rinne + (teil === 'ohne' ? '' : stein(offen ? -62 : -4)) + strahl + garten;
}