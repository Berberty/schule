'use strict';/*teil*/

/* ===================== SCHNITT: bewegte Scherenschnitte für Vokabeln =====================
   Alles selbst gezeichnet. Eine Szene ist eine reine Funktion der Zeit: zeichne(t) → SVG-Text (t in Sekunden).
   Bühne 360 × 220, Boden y = 192. Tinte schwarz, Papier creme, genau EINE Akzentfarbe zeigt das, was das Wort bedeutet.
   SCHNITT.spieler(host, szene, {alt, onEnd}) baut Bild und Abspielknopf. */
const SCHNITT = (() => {
  const W = 360, H = 220, B = 192, P = '#f4ead2', I = '#161616', WEISS = '#ffffff', GRUEN = '#2f8a4c', ROT = '#c23b2a', BLAU = '#2f6fa8', GOLD = '#d1921e';
  const r1 = v => Math.round(v * 10) / 10, rad = a => a * Math.PI / 180;
  /* ---------- Zeit ---------- */
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  /* k(t, zeit, wert, zeit, wert …): weicher Verlauf zwischen Stützstellen; Werte dürfen Zahlen oder Listen sein */
  const k = (t, ...a) => { const mix = (x, y, u) => Array.isArray(x) ? x.map((v, i) => mix(v, y[i], u)) : x + (y - x) * u; if (t <= a[0]) return a[1]; for (let i = 0; i + 3 < a.length; i += 2) if (t < a[i + 2]) return mix(a[i + 1], a[i + 3], ease((t - a[i]) / (a[i + 2] - a[i]))); return a[a.length - 1]; };
  /* ---------- Formen ---------- */
  const glatt = (p, q = 1 / 6) => { const n = p.length; let d = ''; for (let i = 0; i < n; i++) { const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; if (!i) d += `M${r1(b[0])} ${r1(b[1])}`; d += `C${r1(b[0] + (c[0] - a[0]) * q)} ${r1(b[1] + (c[1] - a[1]) * q)} ${r1(c[0] - (e[0] - b[0]) * q)} ${r1(c[1] - (e[1] - b[1]) * q)} ${r1(c[0])} ${r1(c[1])}`; } return d + 'Z'; };
  const pf = (d, f, x = '') => `<path d="${d}"${f ? ` fill="${f}"` : ''}${x}/>`;
  const vieleck = (p, f) => pf('M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L') + 'Z', f);
  const form = (p, f, q) => pf(glatt(p, q), f);
  const kreis = (x, y, r, f) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${f ? ` fill="${f}"` : ''}/>`;
  const kasten = (x, y, w, h, f, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}"${rx ? ` rx="${rx}"` : ''}${f ? ` fill="${f}"` : ''}/>`;
  const linie = (d, w = 2, f = I) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const setz = (x, y, inner, o = {}) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(o.dreh || 0)}) scale(${o.k == null ? 1 : o.k} ${o.ky == null ? (o.k == null ? 1 : Math.abs(o.k)) : o.ky})"${o.sicht != null ? ` opacity="${r1(o.sicht)}"` : ''}${o.f ? ` fill="${o.f}"` : ''}>${inner}</g>`;
  const glied = (A, C, prof, h) => { const dx = C[0] - A[0], dy = C[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; const s = prof.map(([u, v]) => [A[0] + ux * u * L + uy * v * h, A[1] + uy * u * L - ux * v * h]), z = prof.map(([u, , w]) => [A[0] + ux * u * L - uy * w * h, A[1] + uy * u * L + ux * w * h]).reverse(); return glatt(s.concat(z)); };
  const KOPF = [[-.42, -.08], [-.39, -.36], [-.12, -.55], [.2, -.5], [.36, -.3], [.41, -.12], [.4, -.04], [.52, .12], [.43, .17], [.45, .23], [.41, .27], [.44, .31], [.4, .41], [.28, .47], [.08, .42], [-.02, .44], [-.22, .32], [-.38, .14]];
  const HAAR = {
    kurz: [[[-.45, .1], [-.5, -.35], [-.15, -.66], [.3, -.58], [.42, -.3], [.12, -.4], [-.2, -.2], [-.28, .16]]],
    zopf: [[[-.44, .02], [-.46, -.4], [-.1, -.63], [.28, -.54], [.12, -.4], [-.2, -.36], [-.32, 0]], [[-.4, -.3], [-.72, -.42], [-.95, -.05], [-.98, .55], [-.82, .25], [-.62, -.02], [-.42, -.12]]],
    lang: [[[-.1, -.62], [.26, -.54], [.05, -.4], [-.22, -.2], [-.2, .35], [-.12, .95], [-.55, 1.0], [-.56, .2], [-.46, -.38]]],
    knoten: [[[-.44, 0], [-.42, -.42], [-.1, -.62], [.25, -.54], [.1, -.42], [-.2, -.38], [-.32, -.05]], [[-.3, -.5], [-.5, -.74], [-.74, -.56], [-.7, -.3], [-.46, -.24]]],
    locken: [...Array(8)].map((_, i) => { const a = rad(150 + i * 24), x = .38 * Math.cos(a) - .06, y = .38 * Math.sin(a) - .12; return [[x - .15, y], [x, y - .15], [x + .15, y], [x, y + .15]]; }) };
  /* ---------- Mensch im Profil ----------
     x, y = Stelle am Boden; g = Größe (Kopfhöhe: Kind 15, Erwachsene 18); blick 1 rechts, −1 links.
     Winkel in Grad, 0 = nach unten, + = nach vorn: bv/bh = [Ober-, Unterschenkel] vorn/hinten, av/ah = [Ober-, Unterarm]; rumpf, kopf = Neigung nach vorn.
     kleid: hose | rock | kleid | tunika; haar: kurz zopf lang knoten locken; huefte = feste Höhe (Sitzen, Fliegen); im = Farbe der Figur.
     zwischen = svg zwischen hinterem und vorderem Bein (Fahrrad, Pferd: Das hintere Bein liegt dahinter, das vordere davor).
     Rückgabe: { svg, hand:[x,y], hand2:[x,y], ruecken:[x,y], kopf:[x,y], huefte:[x,y] } */
  /* Gelenke beugen nur in eine Richtung: Ellbogen nach vorn (Unterarm >= Oberarm), Knie nach hinten (Unterschenkel <= Oberschenkel).
     Steht eine Haltung verkehrt herum, wird das Gelenk an der Linie Schulter–Hand (Hüfte–Fuß) gespiegelt; Hand und Fuß bleiben, wo sie sind. */
  const gelenk = (w, l1, l2, s) => { const roh = (w[1] - w[0]) * s >= 0 ? w : (() => { const a = rad(w[0]), b = rad(w[1]), q = Math.atan2(l1 * Math.sin(a) + l2 * Math.sin(b), l1 * Math.cos(a) + l2 * Math.cos(b)) * 360 / Math.PI; let u = [q - w[0], q - w[1]]; const n = Math.round((u[0] - w[0]) / 360) * 360; return [u[0] - n, u[1] - n]; })(); if (typeof POSEN !== 'undefined') POSEN.push([s > 0 ? 'arm' : 'bein', roh[0], roh[1], w[0], w[1]]); return roh; };
  /* Hände: gemeinsamer Baustein HAND (gemeinsam/hand/hand.js, vor dieser Datei laden). mensch() setzt je Hand eine Marke <h-…/>, bild() löst sie auf.
     Haltung von selbst: hängender Arm locker, gehobener Arm geöffnet; fragt eine Szene nach m.hand (oder m.hand2), hält diese Hand etwas und ist geschlossen.
     Von Hand: hv (vorderer Arm) / hh (hinterer Arm) = 'zu', 'frei' (Haltung von selbst, auch wenn die Szene nach m.hand fragt) oder 0 … 1.5 (Maß wie HAND: offen). */
  /* Füße: gemeinsamer Baustein FUSS (gemeinsam/fuss/fuss.js, vor dieser Datei laden), gleiches Verfahren mit Marken <f-…/>. Der hintere Fuß zeigt die Innenseite, der vordere die Außenseite.
     Die Neigung folgt dem Unterschenkel: vorn Auftritt mit der Ferse, hinten abrollen (Zehen flach am Boden), in der Luft locker, beim Knien nach hinten gestreckt, beim Liegen Zehen nach oben.
     Von Hand: zeh = Grad, um die beide Fersen angehoben sind.
     Barfuß einschalten: je Szene barfuss: true, je Figur in mensch() barfuss: true / false, für eine ganze Sprache SCHNITT.barfuss(true); sonst Schuhe. Farbige Schuhe (teil: { fuss: ROT }) bleiben Schuhe.
     Fassung aus dem Latein-Chat (Norbert, 23.12.2026, 09:36 und 09:44). */
  const FUSSL = 1, neigung = (u, z) => { const n = z != null ? z : u < -60 ? Math.min(150, 45 + (-u - 60) * 4.4) : u < 0 ? -u * .75 : -Math.min(17, u * .7) - Math.max(0, u - 45) * 1.05; return Math.abs(n) < 5 ? 0 : n; };
  /* Tiefe der Sohle unter dem Knöchel, in Fußlängen */
  const fusstief = n => { const c = Math.cos(rad(n)), s = Math.sin(rad(n)); return FUSSL * Math.max(14.2 * s + 7.1 * c, 7.1 * c - 5 * s) / 31.6; };
  let BAR = null, ALLE = false; /* Schalter der Szene und der Sprache */
  /* alle Teilpfade in dieselbe Umlaufrichtung drehen, damit sie zusammen ein Pfad ohne Löcher sind (spart Rechenzeit) */
  const einPfad = L => L.map(d => { const T = d.match(/[A-Z][^A-Z]*/g).filter(c => c[0] !== 'Z').map(c => [c[0], c.slice(1).trim().split(/[ ,]+|(?=-)/).map(Number)]), E = T.map(c => c[1].slice(-2)); let F = 0; E.forEach((p, i) => { const q = E[(i + 1) % E.length]; F += p[0] * q[1] - q[0] * p[1]; });
    const n = v => +v.toFixed(2); if (F > 0) return 'M' + T.map((c, i) => (i ? c[0] : '') + c[1].map(n).join(' ')).join('') + 'Z';
    let s = 'M' + E[E.length - 1].map(n).join(' '); for (let i = T.length - 1; i > 0; i--) { const [b, v] = T[i], z = E[i - 1]; s += b === 'C' ? 'C' + [v[2], v[3], v[0], v[1], ...z].map(n).join(' ') : b === 'Q' ? 'Q' + [v[0], v[1], ...z].map(n).join(' ') : b === 'A' ? 'A' + [v[0], v[1], v[2], v[3], 1 - v[4], ...z].join(' ') : 'L' + z.map(n).join(' '); } return s + 'Z'; }).join('');
  const EINFACH = { flaeche: 'M-3 -4L8 -7Q16 -6 18 0Q16 6 8 7L-3 4Z' }; /* nur falls hand.js fehlt */
  const HANDL = .84, HD = [], FD = [], FP = {}; let HN = 0, FN = 0;
  /* Schuhe: gemeinsamer Baustein SCHUH (gemeinsam/schuh/schuh.js, vor dieser Datei laden): mensch({ schuhe: 'turnschuh', teil: { fuss: ROT } }); Arten siehe SCHUH.ARTEN. Ohne schuhe bleibt die Figur barfuß. */
  const schuhtief = (n, art) => { const c = Math.cos(rad(n)), s = Math.sin(rad(n)), b = SCHUH.tiefe(art); return FUSSL * Math.max(13 * s + b * c, b * c - 9 * s) / 31.6; };
  const fussmarke = h => { FD[FN = (FN + 1) % 4000] = h; return `<f-${FN}/>`; };
  const handmarke = h => { HD[HN = (HN + 1) % 4000] = h; return `<h-${HN}/>`; };
  const handform = (w, vor) => { if (vor != null) return vor; const [a, b] = w, m = (a + b) / 2, v = m < 35 ? 0 : m < 100 ? (m - 35) / 65 : 1 + Math.min(.4, (m - 100) / 130); return b - a > 65 ? Math.min(.35, v) : v; };
  const haende = s => { const D = {}; s = s.replace(/<h-(\d+)\/>/g, (_, i) => { const h = HD[i], f = h.vor === 'frei' ? h.offen : h.vor != null ? h.vor : h.zu ? 'zu' : h.offen, zu = f === 'zu', o = zu ? 0 : Math.round(f * 10) / 10, id = 'hd' + (zu ? 'z' : Math.round(o * 10)); D[id] = D[id] || FP[id] || (FP[id] = typeof HAND === 'undefined' ? EINFACH : HAND.pfade(o, zu)); const q = h.l / 31; return `<g transform="translate(${r1(h.x)} ${r1(h.y)}) rotate(${r1(h.a)}) scale(${q.toFixed(3)} ${(h.f > 0 ? q : -q).toFixed(3)})"><use href="#${id}" paint-order="stroke"/></g>`; }); s = s.replace(/<f-(\d+)\/>/g, (_, i) => { const h = FD[i]; if (h.schuh) return SCHUH.svg({ x: h.x, y: h.y, laenge: h.l, art: h.schuh, neigung: h.n, zehen: h.ze, schenkel: h.w, spiegel: h.f < 0, farbe: h.farbe, haut: h.haut }); const n = Math.round(h.n / 4) * 4, ze = Math.round(h.ze / 4) * 4, w = Math.round((h.w - n) / 4) * 4, id = `fu${h.innen ? 'i' : 'a'}${ze}_${w}`; D[id] = D[id] || FP[id] || (FP[id] = { flaeche: einPfad(FUSS.pfade(h.innen, ze * Math.PI / 180, w * Math.PI / 180)) }); const q = h.l / FUSS.L; return `<g transform="translate(${r1(h.x)} ${r1(h.y)}) scale(${(h.f * q).toFixed(3)} ${q.toFixed(3)}) rotate(${n})"><use href="#${id}" paint-order="stroke"/></g>`; }); const k = Object.keys(D); return (k.length ? '<defs>' + k.map(i => `<path id="${i}" d="${D[i].flaeche}"/>`).join('') + '</defs>' : '') + s; };
  /* Maße der Figur in g. Norbert, 25.12.2026: elegantere Proportionen nach zwei Maßfiguren (nur die Verhältnisse abgelesen).
     Erwachsene: 8 Kopfhöhen, g = eine Kopfhöhe, Hüftgelenk auf 53 % der Körperhöhe, Knie auf 28 %, Schulter auf 81 %, Kinn auf 87 %.
     Kinder (etwa 10 bis 12 Jahre): 6¾ Kopfhöhen, Hüftgelenk auf 51 %, Schulter auf 79 %, Kinn auf 85 %.
     Die Gesamthöhe je g ist geblieben (Erwachsene 8,1 g, Kinder 7,8 g), ebenso die Armlängen (armzu in kopf5.js rechnet damit).
     bein = Ober- und Unterschenkel, alt = Beinlänge vor dem 25.12.2026 (für sitzende Figuren, siehe boden), ru = Streckung des Rumpfs (alle Rumpfhöhen u), gr = Kopfgröße, hals = halbe Halsdicke [unten, oben].
     frau: Erwachsene mit langem Haar, Zopf, Knoten oder Rock (oder frau: true / false; Männer mit langem Haar oder Perücke: frau: false). */
  const MASS = { erw: { bein: 2.05, alt: 1.95, ru: .955, gr: 1, hals: [.225, .2] }, frau: { bein: 2.05, alt: 1.95, ru: .955, gr: .98, hals: [.185, .17] }, kind: { bein: 1.89, alt: 1.75, ru: .928, gr: 1.13, hals: [.2, .185] } };
  /* Rumpf [vor, hoch]: unten ein Kreisbogen um das Hüftgelenk (Becken), oben läuft er in den Halsansatz aus, damit die Übergänge zu Beinen und Hals
     in jeder Haltung rund bleiben (Norbert, 25.12.2026: „Solche Knicke zwischen Oberkörper und Beinen sind immer sehr unschön.“).
     Oberschenkel, Unterschenkel, Ober- und Unterarm enden im Gelenk mit einer runden Kappe (rund), im Gelenk sitzt eine Scheibe gleichen Halbmessers (GEL). */
  const RUMPF = {
    erw: [[-.468, .043], [-.407, -.246], [-.235, -.426], [0, -.492], [.225, -.408], [.372, -.225], [.429, .024], [.41, .32], [.36, .64], [.35, 1.15], [.48, 1.85], [.37, 2.38], [.25, 2.62], [.15, 2.76], [-.2, 2.76], [-.3, 2.62], [-.4, 2.42], [-.46, 1.9], [-.42, 1.45], [-.35, 1.05], [-.43, .64], [-.5, .32]],
    frau: [[-.483, .044], [-.42, -.254], [-.243, -.44], [0, -.508], [.226, -.41], [.364, -.22], [.419, .023], [.4, .32], [.33, .64], [.3, 1.15], [.53, 1.78], [.34, 2.36], [.21, 2.62], [.12, 2.76], [-.17, 2.76], [-.26, 2.62], [-.36, 2.42], [-.42, 1.9], [-.38, 1.45], [-.3, 1.08], [-.42, .64], [-.51, .32]],
    kind: [[-.448, .042], [-.39, -.242], [-.225, -.42], [0, -.485], [.217, -.406], [.364, -.226], [.419, .024], [.41, .32], [.38, .64], [.36, 1.15], [.44, 1.8], [.36, 2.38], [.23, 2.62], [.14, 2.76], [-.19, 2.76], [-.28, 2.62], [-.4, 2.42], [-.44, 1.9], [-.41, 1.45], [-.36, 1.06], [-.43, .64], [-.48, .32]] };
  /* Beine [Anteil der Länge, halbe Dicke vorn, hinten]: [Oberschenkel, Unterschenkel]; GEL = Scheiben in Hüfte, Knie, Ellbogen (Halbmesser in g) */
  const BEINF = {
    erw: [[[0, .34, .39], [.1, .352, .392], [.2, .36, .386], [.32, .352, .37], [.45, .33, .335], [.62, .285, .28], [.9, .238, .228], [1, .228, .228]], [[0, .228, .228], [.2, .21, .295], [.42, .185, .275], [.72, .185, .2], [.86, .17, .168], [1.03, .15, .15]]],
    frau: [[[0, .335, .405], [.1, .348, .405], [.2, .355, .396], [.32, .345, .372], [.45, .32, .33], [.62, .27, .27], [.9, .224, .217], [1, .215, .215]], [[0, .215, .215], [.2, .198, .28], [.42, .175, .26], [.72, .182, .195], [.86, .17, .168], [1.03, .15, .15]]],
    kind: [[[0, .335, .37], [.1, .35, .372], [.2, .355, .366], [.32, .35, .35], [.46, .33, .325], [.65, .282, .27], [.9, .24, .232], [1, .23, .23]], [[0, .23, .23], [.22, .216, .292], [.45, .192, .25], [.7, .185, .195], [.86, .17, .168], [1.03, .15, .15]]] };
  const GEL = { erw: [.34, .228, .172], frau: [.335, .215, .165], kind: [.335, .23, .172] };
  /* runde Kappe am Anfang (v) und Ende (n) eines Glieds der Länge l (in g): Punkte auf dem Kreis um das Gelenk */
  const rund = (pr, l, v, n) => { const a = pr[0], z = pr[pr.length - 1], k = (p, t, s) => [p[0] + s * Math.max(p[1], p[2]) * Math.sin(t) / l, p[1] * Math.cos(t), p[2] * Math.cos(t)]; return [...(v ? [k(a, 1.2, -1), k(a, .6, -1)] : []), ...pr, ...(n ? [k(z, .6, 1), k(z, 1.2, 1)] : [])]; };
  function mensch(o) {
    const g = o.g || 15, f = o.blick || 1, bv = o.bv || [6, 0], bh = o.bh || [-6, -4], av = o.av || [8, 18], ah = o.ah || [-8, 6], rumpf = o.rumpf || 0, q = o.f || I, E = o.teil || {};
    const dir = a => [Math.sin(rad(a)), Math.cos(rad(a))], erw = o.kind === false, frau = o.frau != null ? !!o.frau : erw && (['zopf', 'lang', 'knoten'].includes(o.haar) || o.kleid === 'rock'), typ = !erw ? 'kind' : frau ? 'frau' : 'erw', M = MASS[typ], bein = M.bein, SC = o.schuhe && typeof SCHUH !== 'undefined' ? o.schuhe : null, FU = !!SC || typeof FUSS !== 'undefined' && (o.barfuss ?? BAR ?? ALLE) && !E.fuss, tiefe = n => SC ? schuhtief(n, SC) : fusstief(n);
    /* Fester Hüftpunkt (o.huefte): Die Szenen rechnen mit den früheren, kürzeren Beinen (M.alt). Damit Stühle, Bänke, Podeste weiter passen:
       hub: Steht die Figur auf einem angegebenen boden (Aufstehen, Hinsetzen), hebt sich die Hüfte um das, was die Beine länger sind, höchstens bis die Sohlen auf dem Boden stehen; voll bis 15° Oberschenkel, bis 35° auslaufend.
       bd: Sitzt sie ohne boden (Oberschenkel angehoben), bleiben die Sohlen auf der früheren Höhe; die Regel setzt weich ein (ue: Oberschenkel 20° bis 35°, Unterschenkel -45° bis -30°), damit beim Treten, Hocken und Knien nichts springt. */
    const WL = [[bh, -.08], [bv, .08]].map(([w0, d]) => [[...gelenk(w0, bein, bein, -1)], d]), dt = bein - M.alt, sohle = w => FU ? tiefe(neigung(w[1], o.zeh)) : .22, cc = w => dir(w[0])[1] + dir(w[1])[1], nf = v => Math.max(0, Math.min(1, v));
    const hub = o.huefte == null || o.boden == null || !(FU || !E.fuss) ? 0 : nf((35 - Math.max(...WL.map(([w]) => Math.abs(w[0])))) / 20) * Math.max(...WL.map(([w]) => w[1] > -45 ? Math.max(0, Math.min(dt * cc(w) * g, o.huefte + (bein * cc(w) + sohle(w)) * g - o.boden)) : 0)), hf = o.huefte == null ? null : o.huefte - hub;
    const L = WL.map(([w, d]) => {
      // Sohlen, die unter den Boden reichen, werden durch leicht angehobene Knie daraufgestellt (nicht beim Knien)
      const fz = sohle(w), us = v => v * v * (3 - 2 * v), ue = us(nf((w[0] - 20) / 15)) * us(nf((w[1] + 45) / 15)), bd = o.huefte == null ? null : o.boden != null ? o.boden : w[0] > 20 && w[0] < 155 ? hf + ((bein - dt * ue) * cc(w) + fz) * g : null;
      if (bd != null && (FU || !E.fuss)) { const s = hf + (bein * dir(w[1])[1] + fz) * g - bd, v = bein * g; if (s + v * dir(w[0])[1] > 0 && w[1] > -45 && w[0] > 5 && w[0] < 155 && s + v * dir(w[0])[1] - dt * cc(w) * g < 16) w[0] = Math.min(160, Math.acos(Math.max(-1, Math.min(1, -s / v))) * 180 / Math.PI); }
      const h = [d * g, 0], a = dir(w[0]), b = dir(w[1]), kn = [h[0] + a[0] * bein * g, h[1] + a[1] * bein * g]; return { h, kn, an: [kn[0] + b[0] * bein * g, kn[1] + b[1] * bein * g], sw: w[1], n: neigung(w[1], o.zeh), fw: o.zeh == null ? Math.max(-60, Math.min(0, w[1] * .7)) : -o.zeh }; });
    const tief = L.map(b => b.an[1] + tiefe(b.n) * g), tm = Math.max(...tief);
    const hy = o.huefte != null ? hf : o.y - (FU ? tm : Math.max(L[0].an[1], L[1].an[1]) + .22 * g), T = p => [o.x + f * p[0], hy + p[1]];
    const S = [], add = (p, m, w) => S.push(pf(glatt(p.map(T), w), m));
    const pd = (A, C, pr, m) => { const s = glied(T(A), T(C), f > 0 ? pr : pr.map(([u, v, w]) => [u, w, v]), g); return pf(s, m); };
    for (const b of L) { if (o.zwischen && b === L[1]) S.push(o.zwischen); S.push(kreis(...T(b.h), GEL[typ][0] * g), kreis(...T(b.kn), GEL[typ][1] * g), pd(b.h, b.kn, rund(BEINF[typ][0], bein, 1, 1)), pd(b.kn, b.an, rund(BEINF[typ][1], bein, 1, 0))); if (FU) { const i = L.indexOf(b), nah = o.huefte != null ? (Math.abs(b.sw) < 45 ? 1 : 0) : Math.max(0, 1 - (tm - tief[i]) / (.35 * g)), A = T(b.an), m = fussmarke({ x: A[0], y: A[1], n: b.n, ze: b.n > 0 ? -b.n * nah * Math.max(0, Math.min(1, (70 - b.n) / 22)) + 6 * (1 - nah) * Math.min(1, b.n / 20) : b.n < 0 ? -8 : 0, w: Math.atan2(b.kn[1] - b.an[1], b.kn[0] - b.an[0]) * 180 / Math.PI, l: FUSSL * g, f, innen: !i, schuh: SC, farbe: E.fuss || E.schuh || q, haut: q }); S.push(E.fuss && !SC ? `<g fill="${E.fuss}">${m}</g>` : m); } else { const c = Math.cos(rad(b.fw)), s = -Math.sin(rad(b.fw)); add([[-.16, -.12], [.2, -.04], [.8, .12], [.84, .22], [-.2, .22]].map(([x, y]) => [b.an[0] + (x * c - y * s) * g, b.an[1] + (x * s + y * c) * g]), E.fuss); } }
    const c = Math.cos(rad(rumpf)), s = Math.sin(rad(rumpf)), R = (v, u) => [(v * c + u * M.ru * s) * g, (v * s - u * M.ru * c) * g];
    add(RUMPF[typ].map(p => R(...p))); if (E.jacke) { const [a, b] = [RUMPF[typ][0][0], RUMPF[typ][6][0]]; add([[a, .01], [a * .55, -.055], [0, -.075], [b * .55, -.055], [b, .01], ...RUMPF[typ].filter(p => p[1] > .3)].map(p => R(...p)), E.jacke); } // farbige Jacke endet mit einem Saum am Hüftgelenk, das Becken bleibt in der Farbe der Hose
    if (o.kleid && o.kleid !== 'hose') { const hm = o.kleid === 'kleid' ? .78 : .46, hp = L.map(b => { const e = hm > .5 ? [b.kn[0] + (b.an[0] - b.kn[0]) * (hm - .5) * 2, b.kn[1] + (b.an[1] - b.kn[1]) * (hm - .5) * 2] : [b.h[0] + (b.kn[0] - b.h[0]) * hm * 2, b.h[1] + (b.kn[1] - b.h[1]) * hm * 2]; return e; }), heb = v => nf((v / (bein * g) - .5) / .4), kx = L.map(b => b.kn[0] - b.h[0]), qv = heb(Math.max(...kx.map(Math.abs))), qb = heb(Math.min(...kx)), vk = kx[0] > kx[1] ? L[0] : L[1], qs = heb(Math.max(...kx)) * nf(-vk.sw / 18), x0 = Math.min(hp[0][0], hp[1][0]) - (.6 - .42 * qb) * g, x1 = Math.max(hp[0][0], hp[1][0]) + (.55 - .45 * qv) * g, y = Math.max(hp[0][1], hp[1][1]), n = 6, hu = R(RUMPF[typ][RUMPF[typ].length - 1][0] - .015 + .05 * qb, .3), kk = [Math.min(L[0].kn[0], L[1].kn[0]) - .1 * g, Math.max(L[0].kn[1], L[1].kn[1])]; add([R(-.3, 1.3), hu, ...(qb ? [[(hu[0] + x0) / 2 * (1 - qb) + kk[0] * qb, (hu[1] + y) / 2 * (1 - qb) + kk[1] * qb]] : []), ...[...Array(n + 1)].map((_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? .12 * g : 0)]), ...(qs ? [[(x1 + R(.5, .3)[0]) / 2 * (1 - qs) + vk.kn[0] * qs, (y + R(.5, .3)[1]) / 2 * (1 - qs) + (vk.kn[1] + .1 * g) * qs]] : []), R(.5, .3), R(.27, 1.3)], undefined, .13); }
    const nk = R(0, 2.65), hn = rad(rumpf * .5 + (o.kopf || 0)), kc = [nk[0] + Math.sin(hn) * .5 * g + .06 * g, nk[1] - Math.cos(hn) * .5 * g - .12 * g], gr = M.gr;
    const K = p => { const x = p[0] * gr * g, y = p[1] * gr * g; return [kc[0] + x * Math.cos(hn) - y * Math.sin(hn), kc[1] - .08 * g + x * Math.sin(hn) + y * Math.cos(hn)]; };
    S.push(pd(R(-.03, 2.62), [kc[0] - .07 * g, kc[1] + .2 * g], [[-.1, M.hals[0], M.hals[0]], [.25, M.hals[0], M.hals[0]], [.65, M.hals[1], M.hals[1]], [1.1, M.hals[1], M.hals[1]]])); add(KOPF.map(K), E.kopf); (HAAR[o.haar || 'kurz'] || []).forEach(h => add(h.map(K), E.haar || E.kopf));
    if (o.muetze) S.push(form([[-.5, -.2], [-.44, -.62], [0, -.86], [.36, -.6], [.46, -.26], [0, -.34]].map(K).map(T), o.muetze));
    const arm = (w0, v, vor) => { const w = gelenk(w0, 1.42, 1.65, 1), a = dir(w[0]), b = dir(w[1]), sh = R(v, 2.35), el = [sh[0] + a[0] * 1.42 * g, sh[1] + a[1] * 1.42 * g], wr = [el[0] + b[0] * 1.25 * g, el[1] + b[1] * 1.25 * g], W0 = T(wr), h = { x: W0[0], y: W0[1], a: Math.atan2(b[1], f * b[0]) * 180 / Math.PI, l: HANDL * g, f, vor, zu: false, offen: handform(w) };
      const eb = GEL[typ][2], s = kreis(...T(el), eb * g, E.jacke) + pd(sh, el, rund([[-.12, .2, .22], [.3, .23, .23], [.8, .185, .185], [1, eb, eb]], 1.42, 0, 1), E.jacke) + pd(el, wr, rund([[0, eb, eb], [.3, .165, .17], [1.02, .11, .11]], 1.25, 1, 0), E.jacke), m = E.hand ? [`<g fill="${E.hand}">`, '</g>'] : ['', ''];
      return { h, wr, b, hd: T([wr[0] + b[0] * .4 * g, wr[1] + b[1] * .4 * g]), svg: s + m[0] + handmarke(h) + m[1] }; };
    const A2 = arm(ah, -.05, o.hh), A1 = arm(av, .06, o.hv);
    /* Fingerspitzen der hinteren Hand nie in der Lücke zwischen den Beinen: Hand dort kürzer, nur ohne Rock, ohne eigene Handfarbe, ohne hh; wer hand2 abfragt, bekommt die volle Hand */
    if (o.hh == null && !E.hand && (!o.kleid || o.kleid === 'hose') && L.every(b => b.kn[1] > .6 * bein * g)) {
      const frei = (x, y) => { const X = L.map(b => { const i = y > b.kn[1], A = i ? b.kn : b.h, C = i ? b.an : b.kn; return [A[0] + (C[0] - A[0]) * (y - A[1]) / (C[1] - A[1] || 1), (i ? .22 : .37 - .15 * y / b.kn[1]) * g]; }).sort((p, r) => p[0] - r[0]), l = X[0][0] + X[0][1], r = X[1][0] - X[1][1]; return y > 0 && r > l && x > l - .1 * g && x < r + .1 * g; };
      for (let u = .3; u < 1; u += .035) if (frei(A2.wr[0] + A2.b[0] * u * HANDL * g, A2.wr[1] + A2.b[1] * u * HANDL * g)) { A2.h.l *= u; break; } }
    /* der vordere Arm bekommt eine feine Schnittkante aus Papier (1.7), damit er vor dem gleichfarbigen Körper lesbar bleibt; an der Schulter offen:
       ein Kreis in Jackenfarbe deckt die Kante dort zu (Norbert, 23.12.2026, 09:35: „Die Arme haben immer solche Umrandungen.“; aus dem Latein-Chat) */
    const svg = `<g fill="${q}">${A2.svg}${o.hinten || ''}${S.join('')}${o.mitte || ''}<g stroke="${P}" stroke-width="1.7" stroke-linejoin="round">${A1.svg}</g>${kreis(...T(R(.03, 2.32)), .36 * g, E.jacke)}${A1.svg}</g>`;
    return { svg, get hand() { A1.h.zu = true; return A1.hd; }, get hand2() { A2.h.zu = true; A2.h.l = HANDL * g; return A2.hd; }, ruecken: T(R({ erw: -.48, frau: -.44, kind: -.46 }[typ], 1.7)), schulter: T(R(0, 2.4)), kopf: T(kc), huefte: T([0, 0]), bauch: T(R(.4, 1)),
      /* amKopf(svg): Dinge, die auf dem Kopf sitzen (Brille, Kranz, Kopfhörer, Bart, Hut), in Kopfmaßen zeichnen: Ursprung Kopfmitte, 20 Einheiten = eine Kopfhöhe, x nach vorn, y nach unten; neigt und spiegelt sich mit. Vorlagen: AUF in kopf5.js */
      amKopf: s => { const e = gr * g / 20, a = Math.cos(hn) * e, b = Math.sin(hn) * e, r = v => v.toFixed(3), c0 = T([kc[0], kc[1] - .08 * g]); return `<g transform="matrix(${r(f * a)} ${r(b)} ${r(-f * b)} ${r(a)} ${r(c0[0])} ${r(c0[1])})">${s}</g>`; } };
  }
  /* Figuren mit Rand, z. B. vor dunklem Grund: umrandet(m.svg, 2) oder umrandet(leute(…), 1.6, ROT). Jede oberste Gruppe von s (jede Figur) bekommt einen Saum der Breite w in der Farbe f
     und liegt selbst ohne Kontur darüber. Nicht mehr <g stroke=…> um die Figur legen: Die Kontur zeichnet sonst jede Teilform nach (Gelenkscheiben werden zu Ringen). */
  const umrandet = (s, w = 2, f = P) => { let o = '', t = 0, a = 0, m; const re = /<g\b|<\/g>/g; while ((m = re.exec(s))) { if (m[0] !== '</g>') { if (!t++) { o += s.slice(a, m.index); a = m.index; } } else if (!--t) { const e = m.index + 4, q = s.slice(a, e); o += `<g stroke="${f}" stroke-width="${r1(w * 2)}" stroke-linejoin="round">${q}</g>${q}`; a = e; } } return o + s.slice(a); };
  /* Schrittfolge: ph = zurückgelegter Weg / Schrittlänge */
  const gang = (ph, w = 1) => { const a = Math.sin(ph * Math.PI), c = Math.cos(ph * Math.PI); return { bv: [24 * a * w, 24 * a * w - 26 * w * Math.max(0, c)], bh: [-24 * a * w, -24 * a * w - 26 * w * Math.max(0, -c)], av: [-20 * a * w, -20 * a * w + 18], ah: [20 * a * w, 20 * a * w + 18] }; };
  /* ---------- Umgebung ---------- */
  const boden = (gras = true) => { let o = kasten(0, B, W, H - B); if (gras) for (let i = 0; i < 44; i++) { const x = 4 + i * 8.2, h = 4 + (i * 7 % 5), l = (i * 5 % 7) - 3; o += pf(`M${r1(x - 1.4)} ${B + 1}Q${r1(x + l * .4)} ${B - h * .6} ${r1(x + l)} ${B - h}Q${r1(x + .6)} ${B - h * .5} ${r1(x + 1.4)} ${B + 1}Z`); } return o; };
  const sonne = (x, y, r, f = I, d = 0) => { let o = kreis(x, y, r, f); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + d, p = (w, e) => [x + Math.cos(a + w) * e, y + Math.sin(a + w) * e]; o += vieleck([p(-.13, r + 3), p(0, r + 10), p(.13, r + 3)], f); } return o; };
  const mond = (x, y, r, f = I) => pf(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * .2}A${r * .82} ${r * .82} 0 0 1 ${x} ${y - r}Z`, f);
  const stern = (x, y, r, f = I) => vieleck([...Array(10)].map((_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, e = i % 2 ? r * .42 : r; return [x + e * Math.cos(a), y - e * Math.sin(a)]; }), f);
  const wolke = (x, y, s = 1, f = I) => setz(x, y, kreis(-15, 0, 10) + kreis(0, -7, 14) + kreis(16, -1, 10) + kasten(-25, 0, 51, 10, null, 5), { k: s, f });
  const vogel = (x, y, s, fl, f = I) => pf(`M${x - s} ${y - s * fl}Q${x - s * .4} ${y - s * .7 * fl} ${x} ${y}Q${x + s * .4} ${y - s * .7 * fl} ${x + s} ${y - s * fl}Q${x + s * .5} ${y - s * .2 * fl} ${x} ${y + s * .3}Q${x - s * .5} ${y - s * .2 * fl} ${x - s} ${y - s * fl}Z`, f);
  const baum = (x, y, h) => { let o = pf(`M${x - 6} ${y}Q${x - 1} ${y - h * .3} ${x - 3} ${y - h * .6}L${x + 3} ${y - h * .6}Q${x + 2} ${y - h * .3} ${x + 7} ${y}Z`); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt(i / 15) * h * .28; o += kreis(x + Math.cos(a) * r * 1.1, y - h * .72 + Math.sin(a) * r * .85, h * .115); } return o; };
  /* ---------- Rahmen und Spieler ---------- */
  const rahmen = (() => { let c = null; return () => { if (c) return c; const m = 9, nx = 28, ny = 17, x1 = W - m, y1 = H - m; let d = `M${m} ${m}`; const kante = (ax, ay, bx, by, n) => { const r = Math.hypot(bx - ax, by - ay) / n / 2; for (let i = 1; i <= n; i++) d += `A${r1(r)} ${r1(r)} 0 0 1 ${r1(ax + (bx - ax) * i / n)} ${r1(ay + (by - ay) * i / n)}`; }; kante(m, m, x1, m, nx); kante(x1, m, x1, y1, ny); kante(x1, y1, m, y1, nx); kante(m, y1, m, m, ny); c = pf(`M0 0H${W}V${H}H0Z` + d + 'Z', I, ' fill-rule="evenodd"'); let l = ''; for (let i = 0; i < nx; i++) { const x = m + (i + .5) * (W - 2 * m) / nx; l += kreis(x, 3.8, 1.1, P) + kreis(x, H - 3.8, 1.1, P); } return c += l; }; })();
  /* Ausschnitt-Kennungen (clipPath) je Bild eindeutig machen */
  let nr = 0; const eigen = s => { if (!s.includes('clipPath')) return s; const n = ++nr; return s.replace(/(id="|url\(#)([a-z]+)/g, `$1$2${n}`); };
  const zeichne = (sz, t) => { BAR = sz.barfuss ?? null; try { return sz.zeichne(t); } finally { BAR = null; } };
  const bild = (sz, t) => `<rect width="${W}" height="${H}" fill="${P}"/><g fill="${I}">${haende(eigen(zeichne(sz, t)))}</g>${rahmen()}`;
  let lauf = null;
/* Szene darf Haltepunkte tragen (aus dem Latein-Chat übernommen): halt: [{ t, x, y, r, alt }] – sie wartet dort, der Tipp auf das Rote löst die Handlung aus. CSS .schnitt-ziel nötig. */
  function spieler(host, sz, o = {}) {
    if (lauf) { lauf.halt(); lauf = null; }
    const HP = sz.halt || [], ruhig = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" style="display:block;width:100%;height:auto;border-radius:10px"><g></g></svg>`;
    const s = host.firstChild, g = s.firstChild, b = document.createElement('button'), z = document.createElement('button');
    s.setAttribute('aria-label', o.alt || sz.alt || ''); b.type = z.type = 'button'; b.className = 'schnitt-play'; z.className = 'schnitt-ziel'; z.hidden = true; host.append(z, b);
    let t = 0, zl = 0, an = false, id = 0, wart = -1, naechst = 0;
    const mal = () => { g.innerHTML = bild(sz, t); };
    const ziel = () => { const h = HP[wart]; z.hidden = !h; if (h) { z.style.left = h.x / W * 100 + '%'; z.style.top = h.y / H * 100 + '%'; z.style.width = 2 * h.r / W * 100 + '%'; z.setAttribute('aria-label', h.alt || 'Antippen'); } };
    const knopf = () => { const ende = t >= sz.dauer; b.textContent = an ? '❚❚' : ende ? '↻' : '▶'; b.setAttribute('aria-label', an ? 'Anhalten' : ende ? 'Noch einmal abspielen' : wart >= 0 ? 'Weiter abspielen' : 'Abspielen'); b.classList.toggle('laeuft', an); };
    const warte = () => { t = HP[naechst].t; wart = naechst++; an = false; mal(); ziel(); knopf(); if (o.onHalt) o.onHalt(wart); };
    const tick = n => { if (!an || !host.isConnected) return; if (zl) t = Math.min(sz.dauer, t + Math.min(.1, (n - zl) / 1000)); zl = n;
      if (naechst < HP.length && t >= HP[naechst].t) return warte();
      mal(); if (t >= sz.dauer) { an = false; knopf(); if (o.onEnd) o.onEnd(); return; } id = requestAnimationFrame(tick); };
    /* ↻: Kommt die erste Tippstelle in der ersten Sekunde, gilt der Tipp auf ↻ schon für sie; sonst stünde das Bild nach dem Wiederholen still. */
    const api = {
      start(selbst) { if (t >= sz.dauer) { t = 0; naechst = 0; if (selbst !== true && HP.length && HP[0].t < 1) wart = naechst++; } if (o.onStart && t === 0) o.onStart(); if (wart >= 0 && o.onTipp) o.onTipp(wart); wart = -1; ziel();
        if (ruhig && selbst === true) { if (naechst < HP.length) return warte(); t = sz.schluss == null ? sz.dauer : sz.schluss; mal(); t = sz.dauer; knopf(); if (o.onEnd) o.onEnd(); return; }
        an = true; zl = 0; knopf(); id = requestAnimationFrame(tick); },
      halt() { an = false; cancelAnimationFrame(id); knopf(); } };
    b.addEventListener('click', () => an ? api.halt() : api.start()); z.addEventListener('click', () => api.start());
    s.addEventListener('click', () => { if (wart >= 0 && !an && t < sz.dauer) return; an ? api.halt() : api.start(); });
    mal(); knopf(); lauf = api; return api;
  }
  return { W, H, B, P, I, WEISS, GRUEN, ROT, BLAU, GOLD, k, ease, rad, form, vieleck, pf, kreis, kasten, linie, setz, mensch, gang, umrandet, barfuss: v => { ALLE = !!v; }, boden, sonne, mond, stern, wolke, vogel, baum, bild, spieler };
})();