'use strict';/*teil*/

/* ===== MENSCH_VORN (06.12.2026): erwachsener Mensch von vorn, fein gezeichnet – für Hauptpersonen und nahe Figuren in würdigen Szenen.
   Würde entsteht durch Sorgfalt: erwachsene Proportionen (Kopf ≈ 1/7), Gesicht mit Lidern, Augenhöhlen, Wangen, Lippen, Haar- und Bartsträhnen,
   Alterszüge, Gewand mit Faltenwurf und Borten, ausgearbeitete Hände. Kein Heiligenschein.
   Füße bei y = 0, Scheitel bei y ≈ −102. Optionen:
   skin, hairC, bartC, kleid, umhang, borte; haar 'lang' | 'kurz' | 'locken' | 'glatze'; bart 'voll' | 'lang' | 'kurz' | 'spitz' | 'stoppel' | 'keiner';
   mantel 'R' (über der linken Schulter, im Bild rechts) | 'L' | 'beide' | 'keiner'; alter 0…1; gesicht (Breite 0,9…1,1); nase (Länge 0,9…1,25);
   dreh −1…1 (Kopf zur Seite, + = im Bild nach rechts); neig (Kopfneigung in Grad); blick 'gerade' | 'unten' | 'links' | 'rechts' | 'oben';
   brauen 'ruhig' | 'sorge' | 'frage' | 'ernst'; gest 'ruhe' | 'offen' | 'segen' | 'brot' | 'brust' | 'frage' | 'kinn' | 'gefaltet' | 'zeigL' | 'zeigR';
   arme { R: [Ellbogen, Handgelenk, Hand, Winkel?], L: […] } (R = rechter Arm der Person, im Bild links); breit (Schultern 0,9…1,1). */
function MENSCH_VORN(s, o = {}) {
  const sk = o.skin || '#d4a07a', hc = o.hairC || '#4a2e1a', bc = o.bartC || hc, kl = o.kleid || '#c8b89a', um = o.umhang || '#7a4a3a', gold = o.borte || '#c8a048';
  const dk = (c, k) => { const n = parseInt(c.slice(1), 16), m = v => Math.round(Math.max(0, Math.min(255, v * k))).toString(16).padStart(2, '0'); return '#' + m(n >> 16) + m(n >> 8 & 255) + m(n & 255); };
  const g = sv('g', {}), f = v => (+v).toFixed(2), P = p => `${f(p[0])} ${f(p[1])}`;
  const fw = o.gesicht || 1, br = o.breit || 1, alt = o.alter || 0, d = o.dreh ?? (o.koerper || 0) * .8, ex = 0, nl = o.nase || 1, haar = o.haar || 'kurz', bart = o.bart || 'voll', mantel = o.mantel || 'keiner';
  const kG = LG(s, [[0, dk(kl, 1.16)], [.45, kl], [1, dk(kl, .7)]], 0), uG = LG(s, [[0, dk(um, 1.25)], [.5, um], [1, dk(um, .58)]], 0);
  const hG = LG(s, [[0, dk(hc, 1.35)], [.5, hc], [1, dk(hc, .65)]], 0), bG = LG(s, [[0, dk(bc, 1.3)], [.5, bc], [1, dk(bc, .68)]], 0), fG = LG(s, [[0, dk(sk, 1.07)], [.5, sk], [1, dk(sk, .84)]], 0);
  const X = x => x * fw, SL = [-11.8 * br, -79.6], SR = [11.8 * br, -79.6];
  let h = '';
  /* Haar hinten */
  if (haar === 'lang') h += `<path d="M${f(X(-6.6))} -96C${f(X(-8.8))} -90 ${f(X(-9))} -82.4 ${f(X(-8.2))} -77.6C${f(X(-6.6))} -76 ${f(X(-4))} -76.4 ${f(X(-3))} -78.6H${f(X(3))}C${f(X(4))} -76.4 ${f(X(6.6))} -76 ${f(X(8.2))} -77.6C${f(X(9))} -82.4 ${f(X(8.8))} -90 ${f(X(6.6))} -96Z" fill="${dk(hc, .72)}"/>`;
  /* Tunika mit Faltenwurf */
  const b = v => f(v * br), T = `M-3.4 -84Q0 -82.2 3.4 -84C7 -83 ${b(10.6)} -82 ${b(12.6)} -80.6C${b(13.6)} -74 ${b(13.4)} -66 ${b(12)} -58C${b(13)} -40 ${b(14)} -20 ${b(14.8)} -2.4Q0 -.4 ${b(-14.8)} -2.4C${b(-14)} -20 ${b(-13)} -40 ${b(-12)} -58C${b(-13.4)} -66 ${b(-13.6)} -74 ${b(-12.6)} -80.6C${b(-10.6)} -82 -7 -83 -3.4 -84Z`;
  h += `<path d="${T}" fill="${kG}"/>`
    + `<path d="M-6 -80C-6.6 -74 -6.4 -66 -7 -60M5.6 -80C6.4 -74 6.2 -67 7 -60M-1.6 -78C-1.8 -72 -1.4 -66 -2 -59M-10 -52C-10.6 -36 -11 -20 -11.4 -3M-4 -54C-4.4 -36 -4.6 -18 -5 -1.6M3.6 -54C3.8 -36 4.2 -18 4.4 -1.4M9.6 -52C10.2 -36 10.8 -20 11.2 -3" stroke="${dk(kl, .72)}" stroke-width=".55" fill="none" opacity=".55" stroke-linecap="round"/>`
    + `<path d="M-5 -80C-5.4 -74 -5.2 -67 -5.8 -60M-9 -50C-9.6 -36 -10 -20 -10.4 -3M-3 -52C-3.4 -36 -3.6 -18 -4 -1.6" stroke="${dk(kl, 1.25)}" stroke-width=".5" fill="none" opacity=".5" stroke-linecap="round"/>`
    + `<path d="M-3.4 -84Q0 -82.2 3.4 -84L2.6 -82.6Q0 -81.2 -2.6 -82.6Z" fill="${gold}" opacity=".85"/><path d="M-12.4 -57.4Q0 -55.2 12.4 -57.4" stroke="${dk(gold, .7)}" stroke-width="1.2" fill="none"/><path d="M-12.4 -57.6Q0 -55.4 12.4 -57.6" stroke="${dk(gold, 1.2)}" stroke-width=".35" fill="none"/>`
    + `<path d="M${b(-14.6)} -3.4Q0 -1.4 ${b(14.6)} -3.4" stroke="${gold}" stroke-width="1" fill="none" opacity=".8"/>`;
  h += [-1, 1].map(sg => `<path d="M${f(sg * 6.6)} -.2C${f(sg * 6.9)} -2.6 ${f(sg * 5.4)} -3.6 ${f(sg * 3.8)} -3.6C${f(sg * 2.2)} -3.6 ${f(sg * 1.3)} -2.4 ${f(sg * 1.5)} -.2Z" fill="${sg < 0 ? sk : dk(sk, .88)}"/><path d="M${f(sg * 6.6)} -.3H${f(sg * 1.5)}" stroke="#5a3a1e" stroke-width=".9"/><path d="M${f(sg * 6.2)} -2.2L${f(sg * 2)} -2.6" stroke="#5a3a1e" stroke-width=".5"/>`).join('');
  /* Mantel */
  const MR = `M3 -84C7 -83.4 ${b(11)} -82.4 ${b(12.9)} -80.4L${b(14.8)} -62L${b(15.8)} -30L${b(16.6)} -2.8L8.8 -2.2C8.6 -14 8.2 -24 7.4 -31C0 -34.4 -8 -40 ${b(-12.6)} -44.6L${b(-11.8)} -58.6C-4 -57 2 -62 5.2 -68.6C4.4 -74 3.6 -80 3 -84Z`;
  const MF = `M${b(-11.4)} -52C-4 -48 3 -42 9.6 -36M${b(-10.4)} -47.4C-3 -43 4 -38 9 -33.4M${b(10.6)} -56L${b(12.4)} -6M${b(13.4)} -50L${b(14.6)} -8M5 -66C4.4 -72 4 -77 3.6 -82`;
  const MH = `M${b(-11)} -55C-4 -51 2 -46 9 -40M${b(11.6)} -60L${b(13.2)} -10`;
  const mant = flip => `<g${flip ? ' transform="scale(-1 1)"' : ''}><path d="${MR}" fill="${flip ? LG(s, [[0, dk(um, .58)], [.5, um], [1, dk(um, 1.25)]], 0) : uG}"/><path d="${MF}" stroke="${dk(um, .6)}" stroke-width=".75" fill="none" stroke-linecap="round" opacity=".85"/><path d="${MH}" stroke="${dk(um, 1.4)}" stroke-width=".55" fill="none" stroke-linecap="round" opacity=".55"/><path d="M${b(-12.6)} -44.6C-8 -40 0 -34.4 7.4 -31" stroke="${gold}" stroke-width=".8" fill="none"/></g>`;
  if (mantel === 'R') h += mant(0); else if (mantel === 'L') h += mant(1);
  else if (mantel === 'beide') h += [-1, 1].map(sg => `<path d="M${f(sg * 4)} -83.6C${f(sg * 8)} -83 ${b(sg * 12)} -82 ${b(sg * 13.4)} -80C${b(sg * 15.6)} -60 ${b(sg * 16.4)} -30 ${b(sg * 16.8)} -2.6L${b(sg * 10.6)} -2.2C${b(sg * 10.4)} -24 ${b(sg * 9.6)} -50 ${f(sg * 6.4)} -70C${f(sg * 5.4)} -76 ${f(sg * 4.6)} -80 ${f(sg * 4)} -83.6Z" fill="${sg < 0 ? LG(s, [[0, dk(um, 1.25)], [1, dk(um, .8)]], 0) : LG(s, [[0, dk(um, .9)], [1, dk(um, .58)]], 0)}"/><path d="M${b(sg * 12.4)} -62L${b(sg * 13.6)} -6M${f(sg * 8)} -64C${b(sg * 9.6)} -40 ${b(sg * 10.4)} -20 ${b(sg * 11)} -4" stroke="${dk(um, .62)}" stroke-width=".7" fill="none" opacity=".8"/><path d="M${f(sg * 6.4)} -70C${b(sg * 9.6)} -50 ${b(sg * 10.4)} -24 ${b(sg * 10.6)} -2.4" stroke="${gold}" stroke-width=".7" fill="none" opacity=".8"/>`).join('') + `<circle cx="0" cy="-82.4" r=".9" fill="${gold}"/>`;
  /* Hals */
  h += `<path d="M-2.7 -88V-82.6Q0 -81 2.7 -82.6V-88Z" fill="${dk(sk, .86)}"/><path d="M-2.7 -86.4Q0 -84.4 2.7 -86.4V-88H-2.7Z" fill="rgba(80,40,20,.25)"/>`;
  /* Kopf (geneigt) */
  let k = '';
  const ears = haar !== 'lang';
  if (ears) k += [-1, 1].map(sg => { const sh = 1; return `<path class="ohr" d="M${f(sg * X(5.2))} -94.6C${f(sg * X(6.6) * (sh < 1 ? .97 : 1))} -95.2 ${f(sg * X(6.9))} -92 ${f(sg * X(6.2))} -90.4C${f(sg * X(5.8))} -89.8 ${f(sg * X(5.3))} -90.2 ${f(sg * X(5.2))} -90.8Z" fill="${dk(sk, .9)}"/><path class="ohr" d="M${f(sg * X(5.6))} -93.8Q${f(sg * X(6.3))} -92.6 ${f(sg * X(5.7))} -91.2" stroke="rgba(110,50,30,.4)" stroke-width=".3" fill="none"/>`; }).join('');
  const face = `M0 -100.6C${f(X(3.9))} -100.6 ${f(X(5.4))} -97.4 ${f(X(5.4))} -93.8C${f(X(5.4))} -90.6 ${f(X(4.6))} -88.2 ${f(X(3.2))} -86.8C${f(X(2.2))} -85.8 ${f(X(1.1))} -85.3 0 -85.3C${f(X(-1.1))} -85.3 ${f(X(-2.2))} -85.8 ${f(X(-3.2))} -86.8C${f(X(-4.6))} -88.2 ${f(X(-5.4))} -90.6 ${f(X(-5.4))} -93.8C${f(X(-5.4))} -97.4 ${f(X(-3.9))} -100.6 0 -100.6Z`;
  k += `<path class="gs" d="${face}" fill="${fG}"/>`
    /* Schattenseite, Schläfen, Augenhöhlen, Wangenknochen */
    + `<path d="M${f(X(3) + ex * .3)} -99.6C${f(X(4.6))} -98.2 ${f(X(5.4))} -96 ${f(X(5.4))} -93.8C${f(X(5.4))} -90.6 ${f(X(4.6))} -88.2 ${f(X(3.2))} -86.8C${f(X(2.2))} -85.8 ${f(X(1.1))} -85.3 0 -85.3C${f(X(2.2))} -87.2 ${f(X(3.6))} -90.2 ${f(X(3.7))} -93.6C${f(X(3.8))} -96 ${f(X(3.5))} -98 ${f(X(3) + ex * .3)} -99.6Z" fill="rgba(110,50,25,.16)"/>`
    + [-1, 1].map(sg => `<ellipse cx="${f(sg * X(2.3) + ex)}" cy="-93.9" rx="${f(X(1.7))}" ry="1.05" fill="rgba(110,50,25,.13)"/><ellipse cx="${f(sg * X(3.4) + ex * .6)}" cy="-89.6" rx="${f(X(1.5))}" ry="1.4" fill="rgba(110,50,25,.07)"/>`).join('')
    + `<ellipse cx="${f(X(-2.9) + ex)}" cy="-90.3" rx="1.2" ry=".7" fill="#e07a6a" opacity=".12"/>`;
  /* Augen */
  const bl = o.blick || 'gerade', bx = bl === 'links' ? -.28 : bl === 'rechts' ? .28 : d * .2, by = bl === 'oben' ? -.22 : 0;
  k += [-1, 1].map(sg => { const x = sg * X(2.25) + ex, w = 1.15 * (sg * d > 0 ? 1 - .25 * Math.abs(d) : 1);
    if (bl === 'unten') return `<path d="M${f(x - w)} -93.2Q${f(x)} -93.7 ${f(x + w)} -93.2Q${f(x)} -92.6 ${f(x - w)} -93.2Z" fill="#f2ebe0"/><path d="M${f(x - .58)} -93.12Q${f(x)} -92.1 ${f(x + .58)} -93.12Z" fill="${o.augen || '#3a2418'}"/><path d="M${f(x - w - .1)} -93.15Q${f(x)} -93.9 ${f(x + w + .1)} -93.15" stroke="#2a1810" stroke-width=".44" fill="none" stroke-linecap="round"/><path d="M${f(x - w + .1)} -94Q${f(x)} -94.45 ${f(x + w - .1)} -94" stroke="rgba(110,50,25,.4)" stroke-width=".22" fill="none"/>`;
    return `<path d="M${f(x - w)} -93.4Q${f(x)} -94.45 ${f(x + w)} -93.4Q${f(x)} -92.65 ${f(x - w)} -93.4Z" fill="#f4eee4"/><circle cx="${f(x + bx)}" cy="${f(-93.38 + by)}" r=".54" fill="${o.augen || '#3a2418'}"/><circle cx="${f(x + bx - .16)}" cy="${f(-93.56 + by)}" r=".13" fill="#fff" opacity=".85"/>`
      + `<path d="M${f(x - w - .12)} -93.42Q${f(x)} -94.55 ${f(x + w + .12)} -93.42" stroke="#2a1810" stroke-width=".4" fill="none" stroke-linecap="round"/><path d="M${f(x - w + .1)} -94.15Q${f(x)} -94.85 ${f(x + w - .1)} -94.15" stroke="rgba(110,50,25,.35)" stroke-width=".22" fill="none"/><path d="M${f(x - w * .7)} -92.75Q${f(x)} -92.45 ${f(x + w * .7)} -92.75" stroke="rgba(110,50,25,.3)" stroke-width=".2" fill="none"/>`; }).join('');
  /* Brauen */
  const bu = o.brauen || 'ruhig', BY = { ruhig: [-95.4, -95.9, -95.5], sorge: [-96.2, -95.9, -95.2], frage: [-95.9, -96.7, -95.9], ernst: [-95.1, -95.7, -95.7] }[bu] || [-95.4, -95.9, -95.5];
  const brc = alt > .6 ? dk(bc, .9) : dk(hc, .75);
  k += [-1, 1].map(sg => { const xi = sg * X(.95) + ex, xo = sg * X(3.75) + ex; return `<path d="M${f(xi)} ${BY[0]}Q${f((xi + xo) / 2)} ${BY[1] - .35} ${f(xo)} ${BY[2]}" stroke="${brc}" stroke-width="${f(.48 + alt * .1)}" fill="none" stroke-linecap="round"/>`; }).join('');
  /* Nase */
  const nt = -90.6 - (nl - 1) * 1.4;
  k += `<path class="nase" d="M${f(ex * 1.1 + .55)} -93.4C${f(ex * 1.1 + .7)} -92 ${f(ex * 1.15 + .9)} ${f(nt + .9)} ${f(ex * 1.2 + .9)} ${f(nt + .2)}" stroke="rgba(110,50,25,.32)" stroke-width=".5" fill="none" stroke-linecap="round"/>`
    + `<path class="nase" d="M${f(ex * 1.2 - 1.1)} ${f(nt + .3)}Q${f(ex * 1.2 - .5)} ${f(nt + .9)} ${f(ex * 1.2)} ${f(nt + .6)}Q${f(ex * 1.2 + .5)} ${f(nt + .9)} ${f(ex * 1.2 + 1.1)} ${f(nt + .3)}" stroke="rgba(100,45,25,.55)" stroke-width=".34" fill="none" stroke-linecap="round"/><path class="nase" d="M${f(ex * 1.2 - .25)} ${f(nt - .5)}l.15 -1.6" stroke="#fff" stroke-opacity=".28" stroke-width=".35" stroke-linecap="round"/>`;
  /* Mund */
  const my = -87.9, mu = o.mund || 'ruhig', mc = mu === 'laechel' ? -.3 : .25;
  k += `<path d="M${f(ex - 1.05)} ${f(my + (mu === 'laechel' ? -.15 : 0))}Q${f(ex)} ${f(my + mc + (mu === 'laechel' ? .5 : 0))} ${f(ex + 1.05)} ${f(my + (mu === 'laechel' ? -.15 : 0))}" stroke="#6a2e22" stroke-width=".4" fill="none" stroke-linecap="round"/><path d="M${f(ex - .75)} ${my + .25}Q${f(ex)} ${my + .95} ${f(ex + .75)} ${my + .25}Z" fill="#b8705e" opacity=".75"/>`
    + (mu === 'spricht' ? `<ellipse cx="${f(ex)}" cy="${f(my + .25)}" rx=".6" ry=".32" fill="#3a1410"/>` : '');
  /* Alterszüge */
  if (alt) { const a = `rgba(100,45,25,${f(.16 + .22 * alt)})`;
    k += `<path d="M${f(ex - 2.6)} -97.6Q${f(ex)} -98.1 ${f(ex + 2.6)} -97.6M${f(ex - 2)} -98.6Q${f(ex)} -99 ${f(ex + 2)} -98.6" stroke="${a}" stroke-width=".22" fill="none"/>`
      + [-1, 1].map(sg => `<path d="M${f(sg * X(1.4) + ex * 1.1)} -90.4Q${f(sg * X(2.3) + ex)} -89.2 ${f(sg * X(2.1) + ex)} -87.6M${f(sg * X(3.8) + ex)} -93.2l${f(sg * .8)} -.3M${f(sg * X(3.8) + ex)} -92.8l${f(sg * .8)} .25M${f(sg * X(1.6) + ex)} -92.3Q${f(sg * X(2.3) + ex)} -91.9 ${f(sg * X(3) + ex)} -92.3" stroke="${a}" stroke-width=".22" fill="none" stroke-linecap="round"/>`).join(''); }
  /* Bart: Kinn- und Wangenbart umschließt den Mund; darüber ein voller Schnurrbart, der an den Mundwinkeln in den Bart fällt; die Unterlippe bleibt frei */
  const BL = { voll: -82.2, lang: -76.5, kurz: -84.3, spitz: -79.4 }[bart];
  if (BL) { const w = X(bart === 'spitz' ? 4.4 : 4.9), tip = bart === 'spitz' ? .6 : 1.6, mx = ex, nb = nt + 1.05;
    k += `<path d="M${f(-w + ex * .3)} -90.6C${f(-w + ex * .3)} ${f(-87.2 + (BL + 82.2) * .25)} ${f(-w * .73 + ex * .6)} ${f(BL + 1.2)} ${f(-tip + ex * .8)} ${f(BL + .6)}L${f(ex * .8)} ${BL}L${f(tip + ex * .8)} ${f(BL + .6)}C${f(w * .73 + ex * .6)} ${f(BL + 1.2)} ${f(w + ex * .3)} ${f(-87.2 + (BL + 82.2) * .25)} ${f(w + ex * .3)} -90.6`
      + `C${f(X(4) + mx)} -89.2 ${f(X(3.4) + mx)} -87.8 ${f(mx + 2.9)} -87.1Q${f(mx + 2)} -86.3 ${f(mx + 1)} -86.5Q${f(mx)} -86.2 ${f(mx - 1)} -86.5Q${f(mx - 2)} -86.3 ${f(mx - 2.9)} -87.1C${f(X(-3.4) + mx)} -87.8 ${f(X(-4) + mx)} -89.2 ${f(-w + ex * .3)} -90.6Z" fill="${bG}"/>`
      + Array.from({ length: 9 }, (_, i) => { const t = (i - 4) / 4, x0 = t * w * .82 + ex * .6, y0 = (Math.abs(t) < .4 ? -86.4 : -87.4 - Math.abs(t) * 1.6), y1 = BL + .8 + Math.abs(t) * (-.9 * (BL + 90) * .4); return `<path d="M${f(x0)} ${f(y0)}Q${f(x0 + t * .6)} ${f((y0 + y1) / 2)} ${f(x0 * .7 + ex * .2)} ${f(y1)}" stroke="${i % 2 ? dk(bc, 1.45) : dk(bc, .62)}" stroke-width=".26" fill="none" opacity=".7"/>`; }).join('')
      /* Unterlippe und Mundspalt */
      + `<path d="M${f(mx - .95)} -87.45Q${f(mx)} -86.7 ${f(mx + .95)} -87.45Z" fill="#94503f"/>` + (o.mund === 'spricht' ? `<ellipse cx="${f(mx)}" cy="-87.5" rx=".75" ry=".38" fill="#2e100c"/>` : `<path d="M${f(mx - 1.25)} -87.6Q${f(mx)} -87.4 ${f(mx + 1.25)} -87.6" stroke="#3a1a10" stroke-width=".32" fill="none" stroke-linecap="round"/>`)
      /* Schnurrbart: von der Nase über die Oberlippe, an den Mundwinkeln hinab */
      + `<path d="M${f(mx - .5)} ${f(nb)}C${f(mx - 1.7)} ${f(nb - .2)} ${f(mx - 2.8)} -89 ${f(mx - 3.1)} -87C${f(mx - 2.4)} -87.5 ${f(mx - 1.5)} -87.75 ${f(mx)} -87.7C${f(mx + 1.5)} -87.75 ${f(mx + 2.4)} -87.5 ${f(mx + 3.1)} -87C${f(mx + 2.8)} -89 ${f(mx + 1.7)} ${f(nb - .2)} ${f(mx + .5)} ${f(nb)}Q${f(mx)} ${f(nb + .35)} ${f(mx - .5)} ${f(nb)}Z" fill="${bG}"/>`
      + [-1, 1].map(sg => `<path d="M${f(mx + sg * .5)} ${f(nb + .2)}Q${f(mx + sg * 1.9)} ${f(nb + .1)} ${f(mx + sg * 2.7)} -87.4M${f(mx + sg * .4)} ${f(nb + .7)}Q${f(mx + sg * 1.6)} ${f(nb + .6)} ${f(mx + sg * 2.2)} -87.6" stroke="${sg < 0 ? dk(bc, 1.45) : dk(bc, .62)}" stroke-width=".22" fill="none" opacity=".75"/>`).join(''); }
  else if (bart === 'stoppel') k += `<path d="M${f(X(-4.8))} -90.2C${f(X(-4.4))} -87.6 ${f(X(-2.4))} -85.5 0 -85.3C${f(X(2.4))} -85.5 ${f(X(4.4))} -87.6 ${f(X(4.8))} -90.2C${f(X(3.6))} -88.6 ${f(X(1.6))} -88.8 0 -88.6C${f(X(-1.6))} -88.8 ${f(X(-3.6))} -88.6 ${f(X(-4.8))} -90.2Z" fill="${bc}" opacity=".28"/>`;
  /* Haar vorn */
  if (haar === 'lang') k += [-1, 1].map(sg => `<path d="M${f(ex * .4)} -101.8C${f(sg * X(-4.8))} -101.8 ${f(sg * X(-7))} -98.6 ${f(sg * X(-6.8))} -94C${f(sg * X(-6.7))} -90 ${f(sg * X(-6.6))} -84 ${f(sg * X(-7.6))} -79C${f(sg * X(-6.4))} -78.4 ${f(sg * X(-5.2))} -79 ${f(sg * X(-4.6))} -80.6C${f(sg * X(-5))} -85 ${f(sg * X(-5))} -91 ${f(sg * X(-4.4))} -96.2C${f(sg * X(-3.4))} -98.6 ${f(sg * X(-1.6) + ex * .4)} -99.8 ${f(ex * .4)} -100.2Z" fill="${hG}"/>`
    + `<path d="M${f(sg * X(-1.2) + ex * .4)} -100.6C${f(sg * X(-4))} -99.6 ${f(sg * X(-5.6))} -96 ${f(sg * X(-5.8))} -91M${f(sg * X(-2.6) + ex * .3)} -100C${f(sg * X(-5))} -98 ${f(sg * X(-6.2))} -93 ${f(sg * X(-6.4))} -84M${f(sg * X(-3.4))} -99C${f(sg * X(-6))} -96 ${f(sg * X(-6.8))} -90 ${f(sg * X(-7.2))} -80" stroke="${sg < 0 ? dk(hc, 1.5) : dk(hc, .62)}" stroke-width=".3" fill="none" opacity=".6"/>`).join('');
  else if (haar === 'glatze') k += `<path d="M${f(X(-5.5))} -95C${f(X(-6.2))} -92.8 ${f(X(-6))} -90.2 ${f(X(-5.4))} -88.6C${f(X(-4.9))} -90.6 ${f(X(-4.9))} -93 ${f(X(-4.8))} -95.4Z" fill="${hG}"/><path d="M${f(X(5.5))} -95C${f(X(6.2))} -92.8 ${f(X(6))} -90.2 ${f(X(5.4))} -88.6C${f(X(4.9))} -90.6 ${f(X(4.9))} -93 ${f(X(4.8))} -95.4Z" fill="${hG}"/><path d="M${f(X(-2.6))} -99.8C${f(X(-1))} -100.4 ${f(X(1))} -100.4 ${f(X(2.2))} -99.9" stroke="#fff" stroke-opacity=".35" stroke-width=".6" fill="none" stroke-linecap="round"/>`;
  else { const top = `M${f(X(-5.6))} -93.6C${f(X(-6.2))} -99.4 ${f(X(-3.4))} -102 0 -102C${f(X(3.4))} -102 ${f(X(6.2))} -99.4 ${f(X(5.6))} -93.6C${f(X(5.2))} -95.4 ${f(X(4.6))} -96.8 ${f(X(3.6))} -97.4C${f(X(1.6))} -97 ${f(ex * .4 + X(-.6))} -97.8 ${f(ex * .4 - 1.2)} -98.2C${f(X(-2.4))} -97.4 ${f(X(-4.2))} -97 ${f(X(-4.8))} -96C${f(X(-5.2))} -95.4 ${f(X(-5.5))} -94.6 ${f(X(-5.6))} -93.6Z`;
    k += `<path d="${top}" fill="${hG}"/><path d="M${f(X(-4.6))} -97.6C${f(X(-3))} -100.6 ${f(X(-.4))} -101.4 ${f(X(2))} -101M${f(X(-2.4))} -98.4C${f(X(-.8))} -100 ${f(X(1.4))} -100.6 ${f(X(3.6))} -99.6M${f(X(-5.2))} -96C${f(X(-4.8))} -98 ${f(X(-3.6))} -99.4 ${f(X(-2))} -100.2" stroke="${dk(hc, 1.5)}" stroke-width=".3" fill="none" opacity=".6"/>`;
    if (haar === 'locken') for (let i = 0; i < 15; i++) { const a = Math.PI * (1.0 + i * .0714), r = 5.9; k += `<circle cx="${f(Math.cos(a) * X(r))}" cy="${f(-94.2 + Math.sin(a) * r * 1.2)}" r="${f(1 + (i % 3) * .18)}" fill="${i % 2 ? hc : dk(hc, 1.2)}"/>`; } }
  /* römischer Helm (o.helm): Kalotte aus Eisen mit Stirnreif, Wangenklappen, roter Helmbusch */
  if (o.helm) { const hm = LG(s, [[0, '#c8ccd2'], [.45, '#8a9098'], [1, '#4a4e56']], 0);
    k += `<path d="M${f(X(-6.3))} -95C${f(X(-6.8))} -101 ${f(X(-3.7))} -104.2 0 -104.2C${f(X(3.7))} -104.2 ${f(X(6.8))} -101 ${f(X(6.3))} -95Q0 -96.8 ${f(X(-6.3))} -95Z" fill="${hm}"/>`
      + `<path d="M${f(X(-6.3))} -95Q0 -96.8 ${f(X(6.3))} -95" stroke="#c8a048" stroke-width=".9" fill="none"/><path d="M${f(X(-3))} -103.4Q${f(X(-4.8))} -100 ${f(X(-5))} -97" stroke="#e8ecf0" stroke-width=".5" fill="none" opacity=".6"/>`
      + [-1, 1].map(e => `<path d="M${f(e * X(6.2))} -95.3L${f(e * X(6.5))} -89.4Q${f(e * X(5.8))} -87.4 ${f(e * X(4.7))} -88.4L${f(e * X(4.9))} -95.1Z" fill="${hm}"/><circle cx="${f(e * X(5.6))}" cy="-91" r=".35" fill="#c8a048"/>`).join('')
      + `<path d="M-1.5 -103.8C-2.2 -108.6 -1.2 -111.8 0 -112.2C1.2 -111.8 2.2 -108.6 1.5 -103.8Z" fill="${LG(s, [[0, '#d8483a'], [1, '#8a1e1a']], 0)}"/><path d="M-.6 -104C-.9 -108 -.5 -110.6 0 -111.2M.6 -104C.9 -108 .5 -110.6 0 -111.2" stroke="#6a1210" stroke-width=".25" fill="none"/><path d="M-1 -104h2v-1h-2Z" fill="#c8a048"/>`; }
  h += `<g class="kopf" transform="rotate(${f(o.neig || 0)} 0 -86)">${k}</g>`;
  /* Arme und Hände */
  const hand = (E, W, typ, ang) => { const a = ang ?? Math.atan2(W[1] - E[1], W[0] - E[0]) * 180 / Math.PI - 90, c = sk, dd = dk(sk, .78);
    let q = `<g transform="translate(${P(W)}) rotate(${f(a)}) scale(1.3)">`;
    if (typ === 'offen') q += `<path d="M-1.5 .4C-1.7 2 -1.5 3.4 -1 4.2H1.1C1.6 3.4 1.7 2 1.5 .4Z" fill="${c}"/>` + [[-1.05, 6.4], [-.35, 6.9], [.38, 6.8], [1.08, 6.1]].map(([x, y]) => `<path d="M${x} 3.8L${f(x * 1.25)} ${y}" stroke="${c}" stroke-width=".66" stroke-linecap="round"/>`).join('') + `<path d="M-1.4 1.4L-2.8 3.2" stroke="${c}" stroke-width=".7" stroke-linecap="round"/><path d="M-.6 2.4Q0 3 .7 2.4" stroke="${dd}" stroke-width=".18" fill="none"/>`;
    else if (typ === 'segen') q += `<path d="M-1.5 .4C-1.7 2 -1.5 3.4 -1 4.2H1.1C1.6 3.4 1.7 2 1.5 .4Z" fill="${c}"/><path d="M-.5 3.9L-.42 7.3M.28 3.9L.36 7.1" stroke="${c}" stroke-width=".7" stroke-linecap="round"/><path d="M.9 3.6Q1.8 4.6 1.1 5.2M1.4 3.2Q2.4 3.9 1.7 4.6" stroke="${c}" stroke-width=".62" fill="none" stroke-linecap="round"/><path d="M-1.4 1.8L-1.9 3.8" stroke="${c}" stroke-width=".7" stroke-linecap="round"/>`;
    else if (typ === 'flach') q += `<path d="M-1.45 .4C-1.6 2.2 -1.4 4.6 -.9 6.6C-.5 7.4 .5 7.4 .9 6.6C1.4 4.6 1.6 2.2 1.45 .4Z" fill="${c}"/><path d="M-.45 3.8V6.8M.45 3.8V6.8" stroke="${dd}" stroke-width=".16"/><path d="M-1.4 1.2L-2.2 3.4" stroke="${c}" stroke-width=".66" stroke-linecap="round"/>`;
    else if (typ === 'zeig') q += `<path d="M-1.6 .4C-1.9 2 -1.7 3.6 -.8 4.4C.4 4.8 1.6 4.2 1.8 3C2 2 1.8 1 1.5 .4Z" fill="${c}"/><path d="M-.6 4L-.7 7.6" stroke="${c}" stroke-width=".66" stroke-linecap="round"/><path d="M-1 2.6Q.4 3.2 1.6 2.6" stroke="${dd}" stroke-width=".2" fill="none"/>`;
    else q += `<path d="M-1.6 .4C-1.9 2 -1.7 3.6 -.8 4.4C.4 4.8 1.6 4.2 1.8 3C2 2 1.8 1 1.5 .4Z" fill="${c}"/><path d="M-1 2.6Q.4 3.2 1.6 2.6M-.9 3.6Q.3 4.2 1.4 3.7" stroke="${dd}" stroke-width=".2" fill="none"/>`;
    return q + '</g>'; };
  const arm = (S, E, W, col, typ, ang) => { const c2 = dk(col, .72), c3 = dk(col, 1.2), dp = `M${P(S)}Q${P([(S[0] + E[0]) / 2 + (E[1] - S[1]) * .06, (S[1] + E[1]) / 2])} ${P(E)}L${P(W)}`;
    const u = [W[0] - E[0], W[1] - E[1]], L = Math.hypot(...u) || 1, n = [-u[1] / L, u[0] / L], C = [W[0] - u[0] / L * 1.2, W[1] - u[1] / L * 1.2];
    return `<path d="${dp}" stroke="${dk(col, .86)}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${dp}" stroke="${col}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${dp}" stroke="${c3}" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".45" transform="translate(-.9 -.5)"/>`
      + `<path d="M${P([E[0] - n[0] * 1.6, E[1] - n[1] * 1.6])}L${P([C[0] - n[0] * 2, C[1] - n[1] * 2])}" stroke="${c2}" stroke-width=".5" opacity=".7"/>`
      + hand(E, W, typ, ang) + `<path d="M${P([C[0] + n[0] * 3, C[1] + n[1] * 3])}Q${P([W[0] + u[0] / L * .4, W[1] + u[1] / L * .4])} ${P([C[0] - n[0] * 3, C[1] - n[1] * 3])}" stroke="${c2}" stroke-width=".6" fill="none" opacity=".8"/>`; };
  const GEST = { ruhe: { R: [[-14.8, -63], [-8.6, -58.4], 'halt', 150], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] },
    offen: { R: [[-16.4, -64], [-22.6, -55.4], 'offen'], L: [[16.4, -64], [22.6, -55.4], 'offen'] },
    segen: { R: [[-16, -65.5], [-13.4, -75.6], 'segen'], L: [[14.2, -63.4], [6.4, -59.6], 'halt'] },
    brot: { R: [[-14.6, -63.4], [-6.8, -66.8], 'halt'], L: [[14.6, -63.4], [6.8, -66.8], 'halt'] },
    brust: { R: [[-13.6, -64], [-3.4, -71], 'halt', 120], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] },
    frage: { R: [[-17.4, -66], [-19, -76], 'offen', 160], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] },
    kinn: { R: [[-12.6, -66], [-1.6, -84], 'halt', 170], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] },
    gefaltet: { R: [[-12.6, -63.4], [-.9, -68.4], 'flach', 172], L: [[12.6, -63.4], [.9, -68.4], 'flach', 188] },
    zeigL: { R: [[-19.6, -70], [-29.6, -73.6], 'zeig'], L: [[14.8, -63], [8.6, -58.4], 'halt', 210] },
    zeigR: { R: [[-14.8, -63], [-8.6, -58.4], 'halt', 150], L: [[19.6, -70], [29.6, -73.6], 'zeig'] } };
  const A = Object.assign({}, GEST[o.gest || 'ruhe'] || GEST.ruhe, o.arme || {}), bt = o.brotAuf ?? 1, bd = (bt - 1) * 2.6;
  if (o.gest === 'brot') { A.R = [[-14.6 - bd * .3, -63.4], [-6.8 - bd, -66.8], 'halt']; A.L = [[14.6 + bd * .3, -63.4], [6.8 + bd, -66.8], 'halt']; }
  const colR = mantel === 'L' || mantel === 'beide' ? um : kl, colL = mantel === 'R' || mantel === 'beide' ? um : kl;
  h += arm(SL, A.R[0], A.R[1], colR, A.R[2], A.R[3]) + arm(SR, A.L[0], A.L[1], colL, A.L[2], A.L[3]);
  (o.stueck || []).forEach(sd => { let c, a = 0; if (sd === 'M') c = [0, -66.8]; else { const [E, Wr] = A[sd], u = [Wr[0] - E[0], Wr[1] - E[1]], L = Math.hypot(...u) || 1; c = [Wr[0] + u[0] / L * 3.4, Wr[1] + u[1] / L * 3.4]; a = Math.atan2(u[1], u[0]) * 180 / Math.PI; }
    h += `<g class="stueck" transform="translate(${P(c)}) rotate(${f(a)})"><path d="M-2.6 -1.4C-1.4 -2.4 1.6 -2.2 2.7 -1.2L2.2 -.2L2.8 .6L1.9 1.5C.4 2.2 -1.8 2 -2.8 1C-3.2 .2 -3.1 -.8 -2.6 -1.4Z" fill="${LG(s, [[0, '#f4dcaa'], [1, '#b8843e']])}"/><path d="M2.7 -1.2L2.2 -.2L2.8 .6L1.9 1.5" stroke="#fbecc8" stroke-width=".35" fill="none"/><circle cx="-1" cy="-.4" r=".32" fill="#8a5a2a"/><circle cx=".8" cy=".5" r=".28" fill="#8a5a2a"/></g>`; });
  /* Brot in Jesu Händen: brotAuf 0 = ganzer Fladen, 1 = in zwei Hälften gebrochen */
  if (o.gest === 'brot') h += [-1, 1].map(sg => `<g class="brotH" data-sg="${sg}" transform="translate(${f(sg * bd)} 0)"><path d="M${f(sg * 9.4)} -67.6C${f(sg * 9.6)} -70.4 ${f(sg * 7)} -72 ${f(sg * 4.4)} -71.6L${f(sg * 1.4)} -71C${f(sg * 1)} -68.8 ${f(sg * 1.2)} -66.4 ${f(sg * 1.6)} -64.4L${f(sg * 4.6)} -63.6C${f(sg * 7.6)} -63.4 ${f(sg * 9.2)} -65 ${f(sg * 9.4)} -67.6Z" fill="${LG(s, [[0, '#f4d8a0'], [1, '#b8803e']])}"/>`
      + (bt > .15 ? `<path d="M${f(sg * 1.4)} -71L${f(sg * 1.9)} -69.6L${f(sg * 1.3)} -68.4L${f(sg * 1.8)} -66.8L${f(sg * 1.6)} -64.4" stroke="#fbecc8" stroke-width="${f(.5 * Math.min(1, bt * 1.5))}" fill="none"/>` : '')
      + `<circle cx="${f(sg * 6)}" cy="-69.4" r=".45" fill="#8a5a2a"/><circle cx="${f(sg * 4.4)}" cy="-66" r=".38" fill="#8a5a2a"/></g>`).join('')
    + hand([0, 0], [-6.8 - bd, -65.2], 'halt', 160) + hand([0, 0], [6.8 + bd, -65.2], 'halt', 200);
  g.innerHTML = h;
  /* Kopfdrehung: Gesichtszüge, Bart und Haar laufen wie auf einer Kugel (Radius 6) um die senkrechte Achse; die Nase tritt über die Wange hinaus,
     das abgewandte Ohr verschwindet, der Umriss des Gesichts verschiebt sich nur leicht zum Kinn hin */
  if (d) { const kopf = g.querySelector('.kopf'), Rk = 6.1, th = d * .8, cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const Sx = x => Rk * Math.sin(cl(Math.asin(cl(x / Rk, -1, 1)) + th, -Math.PI / 2, Math.PI / 2));
    const mapEl = (el, fn) => { if (el.tagName === 'path') { const d0 = el.getAttribute('d'); if (d0) el.setAttribute('d', PFAD_MAP(d0, fn)); } else if (el.tagName === 'ellipse' || el.tagName === 'circle') { const x = +el.getAttribute('cx') || 0, y = +el.getAttribute('cy') || 0; el.setAttribute('cx', f(fn(x, y)[0])); if (el.tagName === 'ellipse') el.setAttribute('rx', f(+el.getAttribute('rx') * (.55 + .45 * Math.cos(cl(Math.asin(cl(x / Rk, -1, 1)) + th, -1.5, 1.5)) / Math.max(.3, Math.cos(Math.asin(cl(x / Rk, -.99, .99))))))); } };
    [...kopf.children].forEach(el => { const c = el.getAttribute('class') || '';
      if (c === 'gs') mapEl(el, (x, y) => [x + (Sx(x) - x) * (y > -91 ? .45 : .15), y]);
      else if (c === 'ohr') { const x0 = +(el.getAttribute('d').match(/^M(-?[\d.]+)/) || [0, 0])[1]; if (Math.sign(x0) === Math.sign(th) && Math.abs(th) > .25) el.style.display = 'none'; else mapEl(el, (x, y) => [x + (Sx(x * .9) - x * .9) * .85, y]); }
      else if (c === 'nase') mapEl(el, (x, y) => [Sx(x) + Math.sin(th) * (y > -92.5 ? 1.3 : .6), y]);
      else mapEl(el, (x, y) => [y > -97.5 || el.getAttribute('fill') !== hG ? Sx(x) : x + (Sx(x) - x) * .5, y]); }); }
  /* Körperdrehung (Dreiviertelansicht): Rumpf, Gewand und Arme wie auf einem Zylinder um die Längsachse gedreht; der Kopf wandert mit und dreht sich über o.dreh */
  if (o.koerper) { const R = 15.5 * br, ph = o.koerper * .85, cp = Math.cos(ph), cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const T = x => { if (Math.abs(x) <= R) return R * Math.sin(cl(Math.asin(x / R) + ph, -Math.PI / 2, Math.PI / 2)); const e = Math.sign(x) * R; return R * Math.sin(cl(Math.sign(x) * Math.PI / 2 + ph, -Math.PI / 2, Math.PI / 2)) + (x - e) * cp; };
    const walk = (el, fl) => [...el.children].forEach(c => { const tf = c.getAttribute('transform') || '';
      if (c.classList && c.classList.contains('kopf')) { c.setAttribute('transform', `translate(${f(T(0))} 0) ` + tf); return; }
      if (c.tagName === 'path') { const d0 = c.getAttribute('d'); if (d0) c.setAttribute('d', PFAD_MAP(d0, (x, y) => [fl ? -T(-x) : T(x), y])); }
      else if (c.tagName === 'ellipse' || c.tagName === 'circle') { const x = +c.getAttribute('cx') || 0; c.setAttribute('cx', f(fl ? -T(-x) : T(x))); }
      else if (c.tagName === 'g') { const m = tf.match(/^translate\(([-\d.]+) ([-\d.]+)\)(.*)$/); if (m) { const x = +m[1]; c.setAttribute('transform', `translate(${f(fl ? -T(-x) : T(x))} ${m[2]})${m[3]}`); } else walk(c, fl !== /scale\(-1 1\)/.test(tf)); } });
    walk(g, false); }
  g.vorn = o;
  return g;
}
/* Jesus: helle Tunika mit goldener Borte, roter Mantel über der linken Schulter, langes Haar mit Mittelscheitel, voller Bart */
function JESUS_VORN(s, o = {}) { return MENSCH_VORN(s, Object.assign({ skin: '#d4a07a', hairC: '#4a2e1a', kleid: '#f2ead8', umhang: '#9a3428', borte: '#c8a048', haar: 'lang', bart: 'voll', mantel: 'R', gest: 'offen', nase: 1.08 }, o)); }
/* MENSCH_HINTEN: erwachsener Mensch von hinten (sitzend am Tisch, vorn im Bild), Maße wie MENSCH_VORN; unten offen (Bildrand schneidet).
   o.dreh −1…1 zeigt Wange und Bartkante auf der Seite, zu der er sich wendet; o.arm 'tisch' (rechter bzw. linker Arm reicht zum Tisch: o.armSeite −1 | 1);
   o.saum: Farbe des Gegenlichts an Haar und Schultern (Lampen auf dem Tisch). */
function MENSCH_HINTEN(s, o = {}) {
  const sk = o.skin || '#c89070', hc = o.hairC || '#3a2616', bc = o.bartC || hc, kl = o.kleid || '#7a6a4a', um = o.umhang, br = o.breit || 1, d = o.dreh || 0, haar = o.haar || 'kurz', sm = o.saum || '#ffd8a0';
  const dk = (c, k) => { const n = parseInt(c.slice(1), 16), m = v => Math.round(Math.max(0, Math.min(255, v * k))).toString(16).padStart(2, '0'); return '#' + m(n >> 16) + m(n >> 8 & 255) + m(n & 255); };
  const f = v => (+v).toFixed(2), b = v => f(v * br), g = sv('g', {});
  let h = '';
  /* Arme auf dem Tisch: von hinten sieht man nur die Ellbogen, die seitlich etwas abstehen; Unterarme und Hände liegen vor dem Körper */
  if (o.arm === 'tisch') { const ac = um && o.armMantel ? um : kl;
    h += [-1, 1].map(e => `<path d="M${b(e * 13.6)} -80C${b(e * 17.6)} -76 ${b(e * 19)} -68 ${b(e * 18.4)} -62C${b(e * 18)} -58.6 ${b(e * 16.4)} -57.4 ${b(e * 15)} -58Z" fill="${dk(ac, e < 0 ? .72 : .58)}"/><path d="M${b(e * 17.6)} -74C${b(e * 18.6)} -69 ${b(e * 18.4)} -64 ${b(e * 17.6)} -60.4" stroke="${dk(ac, .45)}" stroke-width=".6" fill="none" opacity=".7"/>`).join(''); }
  /* Rücken: Tunika, Schultern gerundet, Falten */
  const R = `M-4 -85.4Q0 -84.4 4 -85.4C8 -84.6 ${b(12)} -83 ${b(14.4)} -79.6C${b(16.2)} -76 ${b(16.4)} -66 ${b(15.6)} -54L${b(15)} -30H${b(-15)}L${b(-15.6)} -54C${b(-16.4)} -66 ${b(-16.2)} -76 ${b(-14.4)} -79.6C${b(-12)} -83 -8 -84.6 -4 -85.4Z`;
  h += `<path d="${R}" fill="${LG(s, [[0, dk(kl, .95)], [.5, dk(kl, .78)], [1, dk(kl, .55)]], 0)}"/>`
    + `<path d="M-6 -80C-6.6 -66 -7 -50 -7.4 -30M2 -82C2.4 -66 2.6 -50 2.8 -30M9 -78C9.8 -62 10.2 -46 10.6 -30M-11 -74C-11.6 -60 -12 -46 -12.4 -30" stroke="${dk(kl, .5)}" stroke-width=".7" fill="none" opacity=".6"/>`;
  if (um) h += `<path d="M${b(-14.4)} -79.6C${b(-12)} -83 -8 -84.6 -4 -85.4L2 -85C${b(6)} -76 ${b(11)} -60 ${b(15.2)} -44L${b(15)} -30H${b(1)}C${b(-2)} -44 ${b(-8)} -58 ${b(-15.4)} -66C${b(-16)} -72 ${b(-15.6)} -77 ${b(-14.4)} -79.6Z" fill="${LG(s, [[0, dk(um, .95)], [1, dk(um, .55)]], 0)}"/><path d="M-6 -82C-1 -70 4 -56 8 -40M-11 -74C-6 -64 -1 -52 2 -36" stroke="${dk(um, .5)}" stroke-width=".8" fill="none" opacity=".7"/>`;
  /* Gegenlicht auf den Schultern */
  h += `<path d="M${b(-14)} -79.8C${b(-11.6)} -83 -8 -84.4 -4 -85.2M4 -85.2C8 -84.4 ${b(11.6)} -83 ${b(14)} -79.8" stroke="${sm}" stroke-width=".9" fill="none" opacity=".75" stroke-linecap="round"/>`;
  /* Nacken, Kopf von hinten */
  h += `<path d="M-2.8 -89V-84.4Q0 -83.4 2.8 -84.4V-89Z" fill="${dk(sk, .72)}"/>`;
  const sg = d >= 0 ? 1 : -1, a = Math.abs(d);
  if (a > .05) h += `<path d="M${f(sg * 4.2)} -96C${f(sg * (5.6 + a * 1.2))} -94 ${f(sg * (5.8 + a * 1.4))} -90.4 ${f(sg * (4.6 + a * 1.6))} -87.4C${f(sg * 4)} -86.4 ${f(sg * 3.2)} -86.4 ${f(sg * 3)} -87.6Z" fill="${dk(sk, .86)}"/>`
    + (o.bart && o.bart !== 'keiner' ? `<path d="M${f(sg * 3.2)} -90.4C${f(sg * (5.4 + a * 1.4))} -89.6 ${f(sg * (5.2 + a * 1.6))} -86 ${f(sg * (3.8 + a))} ${o.bart === 'lang' ? -80 : -84.4}C${f(sg * 3)} -85 ${f(sg * 2.8)} -87 ${f(sg * 3.2)} -90.4Z" fill="${dk(bc, .9)}"/>` : '');
  h += [-1, 1].map(e => haar === 'lang' ? '' : `<path d="M${f(e * 5.3)} -94.4C${f(e * 6.7)} -95 ${f(e * 7)} -91.8 ${f(e * 6.2)} -90.2C${f(e * 5.7)} -89.8 ${f(e * 5.3)} -90.2 ${f(e * 5.2)} -90.8Z" fill="${dk(sk, .78)}"/>`).join('');
  if (haar === 'glatze') h += `<path d="M0 -101.4C3.9 -101.4 5.6 -98 5.6 -94.2C5.6 -91 4.6 -88.6 2.6 -87.8H-2.6C-4.6 -88.6 -5.6 -91 -5.6 -94.2C-5.6 -98 -3.9 -101.4 0 -101.4Z" fill="${LG(s, [[0, dk(sk, .95)], [1, dk(sk, .7)]], 0)}"/><path d="M-5.6 -94C-5.8 -90.4 -4.4 -88 -2.4 -87.4H2.4C4.4 -88 5.8 -90.4 5.6 -94C4.4 -93 2.4 -92.6 0 -92.6C-2.4 -92.6 -4.4 -93 -5.6 -94Z" fill="${hc}"/><path d="M-2.6 -100.6C-1 -101.2 1 -101.2 2.6 -100.6" stroke="${sm}" stroke-width=".8" fill="none" opacity=".7"/>`;
  else { const lang = haar === 'lang';
    h += `<path d="M0 -102C4.2 -102 6.2 -98.6 6 -94C5.9 -90.6 5 ${lang ? -80 : -87.6} ${lang ? 6.4 : 3} ${lang ? -78.6 : -86.8}H${lang ? -6.4 : -3}C-5 ${lang ? -80 : -87.6} -5.9 -90.6 -6 -94C-6.2 -98.6 -4.2 -102 0 -102Z" fill="${LG(s, [[0, dk(hc, 1.2)], [.5, hc], [1, dk(hc, .7)]], 0)}"/>`
      + `<path d="M-3 -100.8C-4.6 -98 -5 -94 -4.4 ${lang ? -82 : -89}M0 -101.4C-.6 -98 -.6 -94 -.2 ${lang ? -80 : -88}M3 -100.8C4.4 -98 4.8 -94 4.2 ${lang ? -82 : -89}" stroke="${dk(hc, .6)}" stroke-width=".35" fill="none" opacity=".7"/>`
      + `<path d="M-4.6 -99.8C-2.6 -101.8 2.6 -101.8 4.6 -99.8" stroke="${sm}" stroke-width=".8" fill="none" opacity=".7" stroke-linecap="round"/>`;
    if (haar === 'locken') for (let i = 0; i < 13; i++) { const an = Math.PI * (1.0 + i * .083), r = 6; h += `<circle cx="${f(Math.cos(an) * r)}" cy="${f(-94.4 + Math.sin(an) * r * 1.15)}" r="${f(1 + (i % 3) * .2)}" fill="${i % 2 ? hc : dk(hc, 1.2)}"/>`; } }
  g.innerHTML = h; return g;
}