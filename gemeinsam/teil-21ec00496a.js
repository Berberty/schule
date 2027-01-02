'use strict';/*teil*/
(() => {
/* Kurzformen für die Szenendateien */
const { k, B, P, I, WEISS, GRUEN, ROT, BLAU, GOLD, mensch, gang, setz, form, vieleck, kreis, kasten, linie, pf, boden, sonne, mond, stern, wolke, vogel, baum } = SCHNITT, D = DING, sin = Math.sin, cos = Math.cos, PI = Math.PI;
const E = { g: 19, kind: false }, flur = () => kasten(0, B, 360, 28), teil = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
/* wer(t, Weg, Haltung): Weg = Zahl oder [zeit, x, zeit, x …]; geht und schaut von selbst in Laufrichtung */
const wer = (t, w, o = {}) => { w = typeof w === 'number' ? [0, w] : w; const x = k(t, ...w), d = k(t + .05, ...w) - k(t - .05, ...w), g = o.g || 16, geh = Math.abs(d) > .25; return mensch({ y: B, g, ...(geh ? gang(x / (g * 1.55), o.renn ? 1.5 : 1) : {}), ...(geh && o.renn ? { rumpf: 12, av: [40, 120], ah: [-40, 50] } : {}), ...o, blick: geh && !o.starr ? Math.sign(d) : o.blick || 1, x }); };
const sitz = (x, o = {}) => mensch({ x, y: B, boden: B, huefte: B - 36, bv: [86, 0], bh: [80, -5], g: 16, av: [40, 80], ah: [39, 81], ...o });
const wink = t => [150 + 12 * sin(t * 9), 172 + 22 * sin(t * 9)], jubel = t => ({ av: [158 + 8 * sin(t * 9), 172], ah: [146 - 8 * sin(t * 9), 164] });
const hupf = (t, f = 5, h = 9) => B - h * Math.abs(sin(t * f));
const herzen = (x, y, t, f = I) => [0, 1, 2].map(i => { const u = (t * .6 + i / 3) % 1; return D.herz(x + 10 * sin(u * 5 + i * 2), y - 34 * u, 5 * (1 - u * .5), f); }).join('');
const noten = (x, y, t, f, dir = 1) => [0, 1, 2].map(i => { const u = (t * .5 + i / 3) % 1; return D.note(x + dir * 70 * u, y - 22 * u + 7 * sin(u * 9 + i), .7 + .5 * u, f, i === 1); }).join('');
const pult = x => D.tisch(x, 52, 44);

/* Dinge, die rot gefüllt falsch oder erschreckend wirken (Wasser, Milch, Schnee, Zähne): weiß mit rotem Rand */
const rr = (s, w = 2.6) => s.replace(/<(path|rect|circle|ellipse)([^>]*?)fill="#ffffff"([^>]*?)\/>/g, (m, a, b, c) => /stroke/.test(m) ? m : `<${a}${b}fill="#ffffff"${c} stroke="${ROT}" stroke-width="${w}" stroke-linejoin="round"/>`);
/* Hand führt das Werkzeug (Norbert, 23.12.2026, 13:43: „Hand und Pinselbewegung passen nicht zusammen“): Was entsteht, entsteht genau an der Spitze, und die Spitze hängt an der Hand.
   armzu: Armwinkel [Ober-, Unterarm], damit die Handmitte im Ziel liegt (sch = m.schulter einer Figur mit rumpf 0; Reichweite rund 3 g).
   strichweg(Punkte)(u): Punkt p nach dem Anteil u der Weglänge und Pfad d bis dorthin.
   fuehrt(spitze, x, o): Figur bei x, deren vordere Hand o.stift ('stift' | 'rot' | 'kreide' | 'feder' | 'meissel' oder Funktion (spitze, hand) => svg) an der Spitze hält; o.griff = Hand neben der Spitze [zur Figur hin negativ, nach unten positiv], ohne Angabe je nach Höhe; das Werkzeug reicht immer genau bis zur Spitze, Abstand Hand–Spitze daher prüfen; o.los (0…1) blendet zur Armhaltung o.dann über. */
const armzu = (sch, ziel, g, f = 1, v = .06) => { const dx = (ziel[0] - sch[0]) * f - v * g, dy = ziel[1] - sch[1] - .05 * g, A = 1.42 * g, C = 1.65 * g, d = Math.max(C - A + .5, Math.min(A + C - .5, Math.hypot(dx, dy))), phi = Math.atan2(dx, dy), o = phi - Math.acos((A * A + d * d - C * C) / (2 * A * d)), G = 180 / Math.PI; let u = Math.atan2(Math.sin(phi) * d - Math.sin(o) * A, Math.cos(phi) * d - Math.cos(o) * A); if (u < o) u += 2 * Math.PI; /* über dem Kopf nicht umspringen */ return [o * G, u * G]; };
const strichweg = Q => { const L = [0], r = v => Math.round(v * 10) / 10; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); return u => { const s = Math.max(0, Math.min(1, u)) * L[L.length - 1]; let i = 1; while (i < Q.length - 1 && L[i] < s) i++; const q = (s - L[i - 1]) / (L[i] - L[i - 1]), p = [0, 1].map(a => Q[i - 1][a] + (Q[i][a] - Q[i - 1][a]) * q); return { p, d: 'M' + [...Q.slice(0, i), p].map(a => r(a[0]) + ' ' + r(a[1])).join('L') }; }; };
const fuehrt = (sp, x, o = {}) => { const f = o.blick || 1, g = o.g || 17, gr = o.griff || [-11, Math.max(-13, Math.min(8, (100 - sp[1]) * .32))], e = { y: B, haar: 'kurz', ...o, g, x }, z = o.los || 0, a = armzu(mensch(e).schulter, [sp[0] + f * gr[0], sp[1] + gr[1]], g, f), n = o.dann || [30, 60], m = mensch({ ...e, av: [0, 1].map(i => a[i] + (n[i] - a[i]) * z), hv: 'zu' }), h = m.hand, r = [0, 1].map(i => (sp[i] - h[i]) * (1 - z) + [-f * gr[0], -gr[1]][i] * z), at = q => `${(h[0] + r[0] * q).toFixed(1)} ${(h[1] + r[1] * q).toFixed(1)}`, st = o.stift || 'stift';
  const w = typeof st === 'function' ? st(at(1).split(' ').map(Number), h) : st === 'feder' ? D.feder(...at(1).split(' ').map(Number), Math.atan2(-r[1], -r[0]) * 180 / Math.PI, 1.05, I) : st === 'kreide' ? linie(`M${at(.35)}L${at(1)}`, 4, o.auf || P) : st === 'meissel' ? linie(`M${at(-.75)}L${at(.7)}`, 5) + linie(`M${at(.7)}L${at(1)}`, 3) : linie(`M${at(-.7)}L${at(.8)}`, 3.6) + linie(`M${at(.8)}L${at(1)}`, 3.6, st === 'rot' ? ROT : I);
  return { m, h, svg: o.unter ? w + m.svg : m.svg + w }; };
/* haelt(F, o, vorn, hinten): Figur F(o) (z. B. sitz, erw oder eine eigene Funktion o => wer(…)), deren vordere und hintere Hand genau in den angegebenen Punkten liegt.
   Den Gegenstand an dieselben Punkte (oder an m.hand) hängen, dann schwebt nichts neben der Hand. Reichweite rund 3 g; ohne Punkt bleibt die Armhaltung aus o. */
const haelt = (F, o, v, h) => { const s = F(o).schulter, g = o.g || 16, f = o.blick || 1; return F({ ...o, ...(v ? { av: armzu(s, v, g, f), hv: 'zu' } : {}), ...(h ? { ah: armzu(s, h, g, f, -.05), hh: 'zu' } : {}) }); };
/* AUF: Dinge am Kopf im Profil, für m.amKopf(AUF.brille(ROT)); Auge bei [6, -1], Ohr bei [-1, 1], Mund bei [8.5, 4.5], Scheitel mit Haar bei y = -13 */
const AUF = {
  brille: (f, glas) => linie('M4 -1.6L-1.6 -.6', 1.5, f) + `<ellipse cx="6.4" cy="-1" rx="2.5" ry="2.9" fill="${glas || P}" stroke="${f || I}" stroke-width="1.5"/>`,
  sonnenbrille: f => AUF.brille(f, f || I),
  kopfhoerer: f => linie('M-1 0C-2.6 -5 -2.6 -9 -1.6 -13.4', 2.2, f) + `<ellipse cx="-.8" cy="1" rx="3.1" ry="4.3" fill="${f || I}"/>`,
  kranz: (f, n = 7) => linie('M8 -5C5 -8.6 -4 -8 -9.2 -3.4', 1.6, f) + [...Array(n)].map((_, i) => { const u = i / (n - 1), v = 1 - u, x = 8 * v * v * v + 15 * v * v * u - 12 * v * u * u - 9.2 * u * u * u, y = -5 * v * v * v - 25.8 * v * v * u - 24 * v * u * u - 3.4 * u * u * u; return setz(x, y, pf('M0 1.4Q-3 -2 0 -5.6Q3 -2 0 1.4Z', f), { dreh: 68 - 100 * u }); }).join(''),
  bart: (f, l = 1) => form([[-1.6, .4], [.4, 4.2], [4.2, 5.6], [7.2, 5.1], [9, 6.3], [8.7, 9.4], [6, 9 + 5.6 * l], [3, 8 + 3.4 * l], [.2, 8.4], [-2, 4.8]], f),
  krone: f => vieleck([[-8.6, -8.4], [-9.8, -17], [-4.6, -13.2], [-.6, -19], [3.4, -14], [8.6, -18.4], [8, -9.4]], f) };
/* Sitzhaltung für fuehrt() */
const SITZT = { huefte: B - 40, boden: B, bv: [86, 0], bh: [80, -5] };
/* schlag(t, takt): Ausholen und Zuschlagen, 0 = oben, 1 = aufgetroffen. schwingt(x, p, o): Figur schwingt ein Werkzeug (o.werk 'hacke' | 'spitzhacke' | 'hammer'), das bei p = 1 im Ziel o.ziel auftrifft; o.zwei = beide Hände am Stiel */
const schlag = (t, takt = 1.3) => { const u = ((t / takt) % 1 + 1) % 1; return u < .5 ? 1 - S5(u / .5) : u < .64 ? ((u - .5) / .14) ** 2 : 1; }, S5 = u => u * u * (3 - 2 * u);
const schwingt = (x, p, o = {}) => { const f = o.blick || 1, g = o.g || 18, l = o.l || 56, z = o.ziel, w1 = o.w1 == null ? 58 : o.w1, w0 = o.w0 == null ? -62 : o.w0, w = (w0 + (w1 - w0) * p) * PI / 180, h1 = [z[0] - f * l * cos(w1 * PI / 180), z[1] - l * sin(w1 * PI / 180)], h0 = o.oben || [x + f * 1.5 * g, h1[1] - 2.6 * g], hd = [0, 1].map(i => h0[i] + (h1[i] - h0[i]) * p), d = [f * cos(w), sin(w)], e = { y: B, haar: 'kurz', ...o, g, x, rumpf: o.rumpf == null ? 4 + 12 * p : o.rumpf }, sch = mensch(e).schulter, hh = o.zwei === false ? null : [hd[0] - d[0] * g * .9, hd[1] - d[1] * g * .9];
  const m = mensch({ ...e, av: armzu(sch, hd, g, f), hv: 'zu', ...(hh ? { ah: armzu(sch, hh, g, f, -.05), hh: 'zu' } : {}) }), h = m.hand, r = v => v.toFixed(1), sp = [h[0] + d[0] * l, h[1] + d[1] * l], gr = w * 180 / PI, K = o.werk || 'hacke', an = hh ? 1.5 * g : 8;
  const kopf = K === 'hammer' ? kasten(-8, -13, 16, 26, I, 2) : K === 'spitzhacke' ? linie('M-9 -20Q5 0 -9 20', 5) : vieleck([[-3, -3], [3, -3], [2, 17], [-9, 15]], I);
  return { m, h, spitze: sp, svg: linie(`M${r(h[0] - d[0] * an)} ${r(h[1] - d[1] * an)}L${r(sp[0])} ${r(sp[1])}`, 4) + setz(sp[0], sp[1], kopf, { k: f, ky: 1, dreh: f > 0 ? gr : -gr }) + m.svg }; };
/* Fahrrad und Radler (Norbert, 26.12.2026: „Das eine Bein sollte vom Fahrrad verdeckt sein und sie sitzt auf dem Fahrrad … man lässt sie einfach nur sitzen, ohne dass es eine Bewegung gibt.“)
   velo(x, o): Fahrrad mit dem Tretlager über x, Räder auf y (B); Maße in g des Fahrers (o.g, o.kind), damit Sattel, Lenker und Pedale zu Beinen und Armen passen. o.f = Farbe, o.reifen = Farbe der Räder, o.a = Drehung der Räder, o.w = Strich, o.blick, o.kurbel = Winkel der vorderen Kurbel (0 = oben, 90 = vorn, 180 = unten).
   radler(x, o): Figur sitzt auf dem Rad: Gesäß auf dem Sattel, beide Füße auf den Pedalen, beide Hände am Lenker; hinteres Bein hinter dem Rad, vorderes davor. Übrige Angaben in o wie bei mensch (haar, f = Farbe des Rads, figur = Farbe der Figur, kopf). Die Beine bleiben ruhig (rollen lassen); rollt das Rad, nur o.a mitgeben. */
const veloform = (x, o = {}) => { const g = o.g || 16, s = o.blick || 1, y = o.y == null ? B : o.y, erw = o.kind === false, R = 1.6, tl = 1.32, ku = .76, h = erw ? 4.46 : 4.16, kb = (o.kurbel == null ? 162 : o.kurbel) * PI / 180;
  return { g, s, R: R * g, p: (u, v) => [x + s * u * g, y - v * g], hinten: [-2.02, R], vorn: [2.95, R], lager: [0, tl], huefte: [-(h - tl) * .3, h], griff: erw ? [1.86, 4.95] : [1.8, 4.6], kopf: erw ? 4.5 : 4.2, ku, kb, pedal: v => [v * ku * Math.sin(kb), tl + v * ku * Math.cos(kb)] }; };
const velo = (x, o = {}) => { const V = veloform(x, o), { g, p } = V, f = o.f || I, w = o.w || .21 * g, z = (...q) => 'M' + q.map(([a, b]) => p(a, b).map(v => v.toFixed(1)).join(' ')).join('L'), L = V.lager, H = V.huefte, S = [H[0], H[1] - .5], U = t => [L[0] + (S[0] - L[0]) * t, L[1] + (S[1] - L[1]) * t], K = V.kopf, gb = t => [V.vorn[0] - (t - V.vorn[1]) * .33, t], a = V.pedal(1), b = V.pedal(-1), rad = q => { const [cx, cy] = p(...q); return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(V.R - w / 2).toFixed(1)}" fill="none" stroke="${o.reifen || f}" stroke-width="${w.toFixed(1)}"/>` + [0, 1, 2, 3].map(i => { const u = (o.a || 0) * V.s + i * PI / 4, d = [V.R * .9 * cos(u), V.R * .9 * sin(u)]; return linie(`M${(cx - d[0]).toFixed(1)} ${(cy - d[1]).toFixed(1)}L${(cx + d[0]).toFixed(1)} ${(cy + d[1]).toFixed(1)}`, .05 * g, o.reifen || f); }).join(''); };
  const ped = q => linie(z([q[0] - .26, q[1] - .07], [q[0] + .26, q[1] - .07]), .15 * g, f);
  return rad(V.hinten) + rad(V.vorn) + linie(z(L, b), w * .8, f) + ped(b) + linie(z(V.hinten, L, gb(K - .85), gb(K - .35), U(.82), V.hinten) + z(L, U(.97)) + z(V.vorn, gb(K)), w, f) + linie(z(gb(K), [gb(K)[0] + .1, K + .3], [V.griff[0] + .25, V.griff[1]], [V.griff[0] - .12, V.griff[1] - .04]), w, f) + linie(z([S[0] - .42, S[1] + .02], [S[0] + .5, S[1] - .02]), .24 * g, f) + kreis(...p(...L), .36 * g, f) + linie(z(L, a), w * .8, f) + ped(a); };
const radler = (x, o = {}) => { const { f, figur, a, reifen, kurbel, w, zeh = 8, ...r } = o, e = { g: 16, haar: 'kurz', rumpf: 20, ...r }, V = veloform(x, { ...e, kurbel }), g = e.g, bein = e.kind === false ? 2.05 : 1.89, [hx, hy] = V.huefte, n = zeh * PI / 180, bn = [.41 * cos(n) - .225 * sin(n), .41 * sin(n) + .225 * cos(n)];
  const tritt = (v, d) => { const q = V.pedal(v), dx = q[0] - bn[0] - hx - d, dy = hy - q[1] - bn[1], c = Math.min(2 * bein - .01, Math.hypot(dx, dy)), m = Math.atan2(dx, dy) * 180 / PI, u = Math.acos(c / 2 / bein) * 180 / PI; return [m + u, m - u]; };
  const F = q => mensch({ ...e, x: V.p(hx, hy)[0], y: B, huefte: V.p(hx, hy)[1], boden: 9999, bv: tritt(1, .08), bh: tritt(-1, -.08), zeh, ...(figur ? { f: figur } : {}), zwischen: velo(x, { ...e, f, a, reifen, kurbel, w }), ...q }), gr = V.p(...V.griff);
  return haelt(F, { g, blick: e.blick }, gr, gr); };
/* reitet(x, y, o): Mensch auf einem Pferd, Größen wie in der Natur (Norbert, 26.12.2026: „Er ist zu groß für das Pferd. … Auch ist er viel größer als die Soldaten.“): Das Pferd richtet sich nach o.g, sein Rücken liegt auf Brusthöhe des stehenden Reiters, die Füße hängen unter dem Bauch, weit über den Hufen. Deshalb o.g wie bei den übrigen Figuren der Szene wählen.
   x, y = Mitte und Boden des Pferds; o.pf Farbe des Pferds, o.ph Schritt (weglassen = steht), o.am Schrittweite, o.zuegel Farbe der Zügel; o.pferd(k) zeichnet ein eigenes Pferd; o.frei = Arme selbst angeben. Übrige Angaben wie bei mensch. Dazu im Ergebnis: pk (Größe des Pferds) und maul. */
const reitet = (x, y, o = {}) => { const { pf: pfb, ph, am, zuegel, pferd, frei, ...r } = o, g = o.g || 13, s = o.blick || 1, pk = o.pk || g * .085, z = [x + 25 * pk * s, y - 82 * pk], maul = [x + 64 * pk * s, y - 72 * pk];
  const e = { haar: 'kurz', rumpf: 4, bv: [54, -4], bh: [54, -4], zeh: 8, ...r, g, x: x - 5 * pk * s, y: 0, huefte: y - 69 * pk - .42 * g, boden: 9999, zwischen: (pferd ? pferd(pk) : D.pferd(x, y, { k: pk, blick: s, f: pfb || I, ph, am, hals: 18 })) + (zuegel ? linie(`M${z.map(v => v.toFixed(1)).join(' ')}Q${((z[0] + maul[0]) / 2).toFixed(1)} ${((z[1] + maul[1]) / 2 + 9 * pk).toFixed(1)} ${maul.map(v => v.toFixed(1)).join(' ')}`, 1.8, zuegel) : '') }, F = q => mensch({ ...e, ...q });
  return Object.assign(frei ? F({}) : haelt(F, { g, blick: s }, z, z), { pk, maul }); };
/* ===== Weitere Helfer und Dinge ab Klasse 6 (selbst gezeichnet) ===== */
const erw = (t, w, o = {}) => wer(t, w, { ...E, g: 17, ...o }), an = (t, a, b = 99) => t >= a && t < b, N = v => Math.round(v * 10) / 10;
const strahl = (x, y, r, l, n, f, w = 2.6, a0 = 0) => [...Array(n)].map((_, i) => { const a = a0 + i * 2 * PI / n; return linie(`M${N(x + cos(a) * r)} ${N(y + sin(a) * r)}l${N(cos(a) * l)} ${N(sin(a) * l)}`, w, f); }).join('');
const konf = (t, t0, f = I) => t < t0 ? '' : [...Array(18)].map((_, i) => { const u = ((t - t0) * .45 + i * .137) % 1; return setz(20 + i * 18.6, 16 + u * 160, kasten(-2.5, -2.5, 5, 5, i % 2 ? f : I), { dreh: u * 600 + i * 40 }); }).join('');
const blatt = (x, y, w, h, inner = '', f = I) => setz(x, y, kasten(-w / 2, -h / 2, w, h, f, 3) + kasten(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, P, 2) + inner);
const zick = (x, y, t, f = ROT, s = 1) => [0, 1, 2].map(i => { const a = -PI * (.22 + i * .28), r = 22 + 3 * sin(t * 14 + i); return setz(x + cos(a) * r, y + sin(a) * r, linie('M0 0l4 -7l-7 -2l4 -8', 2.8, f), { dreh: a * 57.3 + 90, k: s }); }).join('');
const tropf = (x, y, s = 1, f) => pf(`M${N(x)} ${N(y - 7 * s)}q${-5 * s} ${7 * s} ${-3.4 * s} ${10 * s}q${3.4 * s} ${3.4 * s} ${6.8 * s} 0q${1.6 * s} ${-3 * s} ${-3.4 * s} ${-10 * s}Z`, f);
const welle = (y, t, x0 = 9, x1 = 351, w = 2.4, f = I) => { const n = Math.round((x1 - x0) / 38); return linie(`M${x0} ${y}` + [...Array(n)].map((_, i) => `q9.5 ${N(-6 + 2 * sin(t * 3 + i))} 19 0t19 0`).join(''), w, f); };
const meer = (y, t, f, x0 = 0, x1 = 360) => pf(`M${x0} 220V${N(y)}` + [...Array(Math.ceil((x1 - x0) / 40))].map((_, i) => `q10 ${N(-7 + 3 * sin(t * 3 + i))} 20 0t20 0`).join('') + 'V220Z', f);
const pfeil = (x0, y0, x1, y1, w = 6, f = ROT) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); return L < 6 ? '' : setz(x0, y0, kasten(0, -w / 2, Math.max(0, L - w * 1.8), w, f) + vieleck([[L - w * 2, -w * 1.5], [L, 0], [L - w * 2, w * 1.5]], f), { dreh: a * 57.2958 }); };
const tie = (x, y, o, inner) => setz(x, y, `<g fill="${o.f || I}">${inner(o.f || I)}</g>`, { k: (o.blick || 1) * (o.k || 1), dreh: o.dreh, ky: o.k || 1 });
const lauf = (ph, xs, y, w, f, am = 7) => xs.map((x, i) => { const a = ph == null ? 0 : am * sin(ph * 6.28 + [0, 3.1, 1.6, 4.7][i]); return linie(`M${x} ${y}L${N(x + a * .4 + 1)} ${N(y * .5)}L${N(x + a)} ${N(-1 - (ph == null ? 0 : Math.max(0, a * .3)))}`, w, f); }).join('');
Object.assign(D, {
  koffer: (x, y, k = 1, f, a) => setz(x, y, kasten(-21, -31, 42, 29, f, 4) + linie('M-7 -31v-7h14v7', 3.5, f || I) + kasten(-12, -31, 1.6, 29, P) + kasten(10, -31, 1.6, 29, P) + kreis(-14, -1.5, 3) + kreis(14, -1.5, 3), { k, dreh: a }),
  zug: (x, y, f, n = 2) => setz(x, y, [...Array(n)].map((_, j) => { const q = -84 - j * 84; return kasten(q - 78, -52, 78, 44, f, 4) + [0, 1, 2].map(i => kasten(q - 70 + i * 23, -44, 17, 16, P, 2)).join('') + kasten(q, -16, 8, 5, f) + [16, 32, 50, 66].map(a => kreis(q - 78 + a, -6, 6, I) + kreis(q - 78 + a, -6, 2, P)).join(''); }).join('') + pf('M0 -9H-80V-54H-28Q-6 -50 0 -20Z', f) + pf('M-10 -28Q-14 -44 -30 -46V-28Z', P) + kasten(-70, -45, 30, 16, P, 2) + kasten(-80, -22, 78, 2.5, P) + [-66, -48, -28, -12].map(a => kreis(a, -6, 6, I) + kreis(a, -6, 2, P)).join('')),
  flieger: (x, y, k, f, a = 0) => setz(x, y, pf('M-56 -4Q-54 -12 -42 -12H34Q54 -9 58 0Q50 9 34 9H-28Q-48 6 -56 -4Z', f) + vieleck([[-54, -6], [-66, -34], [-52, -34], [-32, -10]], f) + vieleck([[12, 3], [-20, 34], [-34, 34], [-14, 3]], f) + [-26, -14, -2, 10, 22].map(q => kreis(q, -4, 2.6, P)).join('') + pf('M38 -9q8 2 11 7h-11z', P), { k, dreh: a, ky: Math.abs(k) }),
  bus: (x, y, f, k = 1) => setz(x, y, kasten(-66, -66, 132, 56, f, 6) + [0, 1, 2, 3].map(i => kasten(-58 + i * 26, -58, 21, 20, P, 2)).join('') + kasten(46, -58, 15, 40, P, 2) + kasten(-66, -30, 110, 2.5, P) + [-38, 34].map(a => kreis(a, -9, 9.5, I) + kreis(a, -9, 3.5, P)).join(''), { k }),
  auto: (x, y, f, k = 1, a = 0) => setz(x, y, pf('M-46 -8V-24Q-44 -28 -34 -29L-22 -46H14L30 -29Q46 -27 46 -18V-8Z', f) + vieleck([[-26, -30], [-18, -42], [-5, -42], [-5, -30]], P) + vieleck([[0, -30], [0, -42], [12, -42], [22, -30]], P) + [-26, 26].map(q => kreis(q, -8, 8.5, I) + kreis(q, -8, 3, P)).join(''), { k, ky: Math.abs(k), dreh: a }),
  zelt: (x, y, k, f, auf = 1) => setz(x, y, vieleck([[-66, 0], [0, -72], [66, 0]], f) + (auf > .02 ? vieleck([[-20 * auf, 0], [0, -56], [20 * auf, 0]], P) : linie('M0 -56V0', 1.6, P)) + linie('M-4 -78L0 -70L4 -78', 3, f || I) + linie('M-66 0L-78 4M66 0L78 4', 2), { k }),
  kirche: (x, y, k, f, p = P) => setz(x, y, kasten(-34, -62, 24, 62, f) + vieleck([[-38, -60], [-22, -104], [-6, -60]], f) + kasten(-23.2, -118, 2.6, 16, f) + kasten(-28, -113, 12, 2.6, f) + kasten(-12, -38, 52, 38, f) + vieleck([[-14, -36], [2, -58], [34, -58], [44, -36]], f) + [0, 14, 28].map(a => pf(`M${a - 4} -8v-14q4 -7 8 0v14z`, p)).join('') + kreis(-22, -50, 5, p), { k }),
  laden: (x, y, k, f, o = {}) => setz(x, y, kasten(-62, -84, 124, 84, f) + kasten(-52, -50, 62, 36, P, 2) + (o.ware || '') + kasten(20, -52, 32, 52, P) + (o.zu ? kasten(20, -52, 32, 52 * o.zu, f) + kasten(-52, -50, 62, 36 * o.zu, f) + [0, 1, 2, 3, 4, 5].map(i => -52 + i * 8 < -52 + 52 * o.zu ? linie(`M22 ${-48 + i * 8}h28`, 1.2, P) : '').join('') : '') + [...Array(8)].map((_, i) => pf(`M${-68 + i * 17} -72h17v12q-8.500 9 -17 0z`, i % 2 ? P : f)).join('') + linie('M-68 -72H68', 2.4, f || I) + [...Array(8)].map((_, i) => linie(`M${-68 + i * 17} -60q8.500 9 17 0`, 1.4, f || I)).join('') + (o.schild || ''), { k }),
  pokal: (x, y, k, f) => setz(x, y, pf('M-14 -44H14Q14 -18 3 -14V-6H10V0H-10V-6H-3V-14Q-14 -18 -14 -44Z', f) + linie('M-14 -40q-12 0 -9 10q2 8 12 9M14 -40q12 0 9 10q-2 8 -12 9', 3.4, f || I) + stern(0, -32, 5, P), { k }),
  hemd: (x, y, k, f, inner = '') => setz(x, y, form([[-9, 0], [9, 0], [28, 10], [22, 26], [16, 22], [17, 56], [-17, 56], [-16, 22], [-22, 26], [-28, 10]], f, .04) + pf('M-8 0Q0 9 8 0Z', P) + inner, { k }),
  paket: (x, y, k, f, b = P) => setz(x, y, kasten(-16, -26, 32, 26, f, 2) + kasten(-2.6, -26, 5.2, 26, b) + kasten(-16, -16, 32, 4, b) + linie('M0 -26q-13 -13 -11 -1zM0 -26q13 -13 11 -1z', 3, f || I), { k }),
  muenze: (x, y, r, f, s = '') => kreis(x, y, r, f) + `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r * .78)}" fill="none" stroke="${P}" stroke-width="${N(r * .1)}"/>` + (s ? D.text(N(x), N(y + r * .42), s, N(r * 1.2), P) : ''),
  preis: (x, y, s, f, k = 1) => setz(x, y, linie('M0 0L-8 -12', 1.6) + vieleck([[-6, 0], [6, 0], [16, 8], [16, 34], [-16, 34], [-16, 8]], f) + kreis(0, 5, 2.4, P) + D.text(0, 28, s, s.length > 3 ? 13 : 17, P), { k }),
  handy: (x, y, k, f, inner = '', a = 0) => setz(x, y, kasten(-19, -36, 38, 72, f, 6) + kasten(-15.5, -30, 31, 58, P, 2) + inner, { k, dreh: a }),
  krone: (x, y, k, f, a = 0) => setz(x, y, vieleck([[-15, 0], [-19, -20], [-9, -10], [0, -25], [9, -10], [19, -20], [15, 0]], f) + [[-19, -21], [0, -27], [19, -21]].map(q => kreis(q[0], q[1], 2.6, f)).join('') + kasten(-13, -5, 26, 2, P), { k, dreh: a }),
  schwert: (x, y, k, f, a = 0) => setz(x, y, kasten(-2.5, -2, 5, 16, f, 1) + kasten(-11, -5, 22, 4.5, f, 2) + vieleck([[-3.6, -5], [-3.6, -56], [0, -66], [3.6, -56], [3.6, -5]], f) + kreis(0, 16, 3.6, f) + linie('M0 -10V-52', 1, P), { k, dreh: a }),
  burg: (x, y, k, f) => { const t1 = (a, b, h) => kasten(a, -h, b, h, f) + [0, 1, 2].map(i => kasten(a - 3 + i * (b + 6 - 8) / 2, -h - 9, 8, 11, f)).join('') + kasten(a - 3, -h - 1, b + 6, 4, f); return setz(x, y, t1(-76, 32, 86) + t1(44, 32, 86) + kasten(-50, -52, 100, 52, f) + [...Array(6)].map((_, i) => kasten(-44 + i * 16, -60, 9, 10, f)).join('') + t1(-16, 32, 112) + pf('M-14 0v-24q14 -18 28 0v24z', P) + linie('M-7 -30V0M0 -33V0M7 -30V0M-14 -16H14M-14 -8H14', 1.6, f || I) + [[-60, -60], [60, -60], [0, -86]].map(q => pf(`M${q[0] - 3} ${q[1]}v-10q3 -5 6 0v10z`, P)).join(''), { k }); },
  tanne: (x, y, h, f) => setz(x, y, kasten(-5, -16, 10, 16, f) + [0, 1, 2, 3].map(i => vieleck([[-42 + i * 9, -14 - i * 25], [0, -64 - i * 24], [42 - i * 9, -14 - i * 25], [20 - i * 4, -19 - i * 25], [0, -14 - i * 25], [-20 + i * 4, -19 - i * 25]], f)).join(''), { k: h / 136 }),
  kerze: (x, y, h, f, t, br = 1) => kasten(x - 4, y - h, 8, h, f, 1) + (br ? pf(`M${N(x)} ${N(y - h - 14 * br)}q${N(5 + sin(t * 9))} 7 0 13q-5 -5 0 -13Z`, f) : ''),
  palme: (x, y, h, f) => linie(`M${x} ${y}Q${x + 4} ${y - h * .5} ${x + 14} ${y - h}`, 7, f || I) + [[-40, 8], [-30, -16], [-4, -26], [26, -18], [40, 6], [22, 20]].map(([a, b]) => pf(`M${x + 14} ${y - h}q${N(a * .5)} ${N(b - 12)} ${a} ${b + 8}q${N(-a * .4)} ${N(-b * .2 - 6)} ${-a} ${-b - 8}Z`, f)).join('') + kreis(x + 9, y - h + 5, 4, f) + kreis(x + 18, y - h + 6, 4, f),
  boot: (x, y, k, f, segel = 1) => setz(x, y, pf('M-44 -12H46Q38 6 26 6H-26Q-38 4 -44 -12Z', f) + (segel ? kasten(-1.5, -78, 3, 68, f) + pf('M4 -76Q38 -46 36 -18H4Z', f) + pf('M-5 -66Q-28 -40 -28 -18H-5Z', f) : ''), { k, ky: Math.abs(k) }),
  leiter: (x, y, h, a = 0) => setz(x, y, kasten(-9, -h, 3.4, h) + kasten(6, -h, 3.4, h) + [...Array(Math.floor(h / 13))].map((_, i) => kasten(-8, -10 - i * 13, 16, 3)).join(''), { dreh: a }),
  sofa: (x, f) => setz(x, B, kasten(-74, -36, 148, 28, f, 5) + kasten(-74, -72, 20, 64, f, 6) + kasten(56, -52, 20, 44, f, 6) + kasten(-66, -70, 128, 40, f, 6) + kasten(-66, -8, 8, 8) + kasten(58, -8, 8, 8) + linie('M-54 -34H56', 1.6, P)),
  /* ---- Tiere ---- */
  reh: (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [16, 11, -15, -20], -36, 3.4, f) + form([[20, -48], [16, -33], [-18, -34], [-24, -41], [-18, -51], [8, -49]]) + form([[10, -42], [18, -66], [27, -66], [23, -42]]) + form([[17, -66], [21, -74], [30, -73], [41, -65], [37, -61], [24, -61]]) + vieleck([[20, -69], [9, -78], [23, -76]]) + kreis(29, -68.5, 1.4, P) + (o.geweih === 0 ? '' : linie('M24 -73Q20 -86 29 -94M23 -82L15 -90M25 -86L33 -88', 2.4, f)) + vieleck([[-23, -46], [-30, -42], [-23, -39]])),
  schaf: (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [13, 7, -11, -17], -16, 3.6, f, 5) + [[-18, -26], [-9, -34], [3, -36], [14, -30], [16, -21], [4, -17], [-8, -17], [-19, -19]].map(q => kreis(q[0], q[1], 9.5)).join('') + kasten(-14, -32, 28, 18) + form([[17, -36], [21, -42], [30, -38], [35, -29], [31, -25], [22, -27]]) + vieleck([[19, -37], [11, -34], [20, -31]], f) + linie('M18 -37Q15 -32 19 -28', 1.4, P) + kreis(27, -34.5, 1.3, P)),
  schwein: (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [17, 10, -13, -20], -15, 6, f, 4) + `<ellipse cx="-2" cy="-26" rx="30" ry="17"/>` + form([[18, -40], [34, -40], [40, -28], [34, -17], [20, -16]]) + kasten(36, -31, 9, 11, f, 3) + kreis(42, -27, 1.2, P) + kreis(42, -23, 1.2, P) + vieleck([[20, -38], [22, -51], [32, -40]]) + kreis(33, -32, 1.6, P) + linie('M-31 -29q-8 -2 -6 -8t7 0t-8 7', 2.2, f)),
  frosch: (x, y, o = {}) => tie(x, y, o, f => form([[16, -14], [10, -2], [-14, -1], [-20, -8], [-8, -20], [6, -24]]) + kreis(9, -23, 6) + kreis(11, -24, 2, P) + (o.sprung ? linie('M-14 -4L-28 4L-40 2M8 -4L18 4L26 0', 4.6, f) : linie('M-14 -3Q-26 -16 -12 -14M-16 -2H-2M10 -6L12 0H20', 4.6, f))),
  kroete: (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [20, 14, -14, -20], -10, 7, f, 4) + pf('M-30 -9Q-26 -40 0 -40Q28 -40 32 -9Z') + linie('M-22 -14L-10 -32L2 -14L14 -32L25 -14M-10 -32H14', 1.8, P) + form([[28, -12], [36, -26], [46, -29], [52, -22], [47, -16], [38, -10]]) + kreis(46, -23.5, 1.5, P) + vieleck([[-28, -11], [-38, -7], [-28, -7]])),
  fuchs: (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [18, 12, -13, -19], -20, 4.2, f, 8) + form([[24, -30], [16, -16], [-18, -17], [-24, -25], [-16, -32], [10, -31]]) + vieleck([[18, -28], [18, -48], [34, -46], [50, -35], [32, -30]]) + vieleck([[18, -44], [18, -58], [27, -47]]) + vieleck([[26, -45], [32, -57], [35, -44]]) + kreis(34, -40, 1.6, P) + setz(-20, -26, form([[0, 0], [-16, -11], [-38, -9], [-50, 3], [-34, 9], [-14, 8]]) + form([[-38, -7], [-50, 3], [-36, 7], [-40, 0]], P), { dreh: o.schwanz || 0 })),
  baer: (x, y, k, f) => setz(x, y, `<g fill="${f || I}">` + form([[-22, 0], [-28, -30], [-18, -62], [14, -62], [26, -32], [22, 0]]) + kreis(6, -74, 17) + kreis(-6, -88, 6) + kreis(16, -89, 6) + form([[14, -78], [28, -74], [28, -67], [14, -64]]) + kreis(12, -78, 1.6, P) + form([[10, -56], [32, -44], [38, -36], [30, -34], [8, -42]]) + kasten(-6, -7, 38, 7, null, 3) + '</g>', { k, ky: Math.abs(k) }),
  esel0: 0
});
/* Stadt von oben: vier schwarze Häuserblöcke, dazwischen Straßen aus Papier; das Auto fährt */
const stadt = () => [[9, 9, 126, 72], [225, 9, 126, 72], [9, 135, 126, 76], [225, 135, 126, 76]].map(q => kasten(...q, I, 3)).join('') + linie('M180 214V140M180 76V12', 2) .replace('/>', ' stroke-dasharray="7 8"/>') + linie('M12 108H140M220 108H350', 2).replace('/>', ' stroke-dasharray="7 8"/>');
const obenauto = (x, y, a) => setz(x, y, kasten(-9, -16, 18, 32, I, 5) + kasten(-6.5, -9, 13, 6, P, 1) + kasten(-6.5, 7, 13, 4, P, 1), { dreh: a });
const weiss = (L) => L.forEach(([w, b]) => { const z = SZENEN[w].zeichne; SZENEN[w].zeichne = t => rr(z.call(SZENEN[w], t), b); });
/* ===== Weitere Helfer und Dinge ab Klasse 8 (selbst gezeichnet) ===== */
const HA = ['kurz', 'zopf', 'locken', 'lang', 'knoten'];
const nacht = s => s.split(P).join('#zz').split(I).join(P).split('#zz').join(I);   /* helle Figuren auf dunklem Grund */
/* Gruppe: xs = Stellen (Zahl oder Weg), o(i) = Haltung */
const leute = (t, xs, o = () => ({})) => xs.map((x, i) => wer(t, x, { haar: HA[(i * 2 + 1) % 4], g: 13 + (i * 3) % 4, kleid: i % 2 ? 'hose' : 'rock', ...o(i) }).svg).join('');
const kreuz = (x, y, s, f = I, w = 5) => linie(`M${N(x - s)} ${N(y - s)}L${N(x + s)} ${N(y + s)}M${N(x + s)} ${N(y - s)}L${N(x - s)} ${N(y + s)}`, w, f);
const ring = (x, y, r, w, f = I) => `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const verbot = (x, y, r, f = ROT, w = 7) => ring(x, y, r, w, f) + linie(`M${N(x - r * .7)} ${N(y - r * .7)}L${N(x + r * .7)} ${N(y + r * .7)}`, w, f);
const zeilen = (x, y, w, n, f = I, d = 8) => [...Array(Math.max(0, n))].map((_, i) => linie(`M${x} ${y + i * d}h${N(w * (1 - (i * 7 % 5) * .08))}`, 2.4, f)).join('');
const sage = (t, a, b) => k(t, a, 0, a + .4, 1) * k(t, b, 1, b + .3, 0);
const nebenbei = (x, y, r, f) => [0, 1, 2].map(i => kreis(x + i * r * 2.8, y, r, f)).join('');
/* Weltkugel mit Landflächen, dreht sich */
const LAND = [[[-60, 62], [-20, 70], [30, 72], [70, 62], [60, 40], [35, 42], [20, 36], [0, 44], [-10, 38], [-12, 52]], [[-16, 30], [10, 36], [34, 30], [50, 10], [38, -10], [30, -34], [18, -34], [10, 0], [-8, 5], [-17, 14]], [[75, 55], [110, 72], [170, 66], [150, 48], [122, 38], [120, 22], [104, 10], [96, 20], [78, 8], [70, 24], [58, 28]], [[114, -22], [132, -12], [146, -16], [152, -30], [140, -38], [116, -34]], [[-165, 65], [-120, 70], [-80, 66], [-56, 50], [-80, 28], [-98, 18], [-116, 32], [-128, 50]], [[-80, 8], [-60, 10], [-36, -8], [-48, -28], [-68, -54], [-74, -30]]];
const globus = (x, y, r, dreh, f = I, l = P) => { const q = ([a, b]) => { const u = ((a + dreh + 540) % 360 - 180) * PI / 180, v = b * PI / 180; return cos(u) > 0 ? [r * cos(v) * sin(u), -r * sin(v)] : [r * cos(v) * Math.sign(sin(u) || 1), -r * sin(v)]; }; return setz(x, y, kreis(0, 0, r, f) + LAND.map(p => p.some(([a]) => cos((a + dreh) * PI / 180) > .15) ? vieleck(p.map(q), l) : '').join('') + ring(0, 0, r - .8, 1.6, f)); };
/* Waage: a = Neigung in Grad (+ = rechts tiefer), L/R = Inhalt der Schalen */
const waage = (x, y, h, a, L, R, f = I, br = 74) => { const s = sin(a * PI / 180) * br, c = cos(a * PI / 180) * br; const sch = (u, v, inh) => linie(`M${N(u)} ${N(v)}L${N(u - 24)} ${N(v + 44)}M${N(u)} ${N(v)}L${N(u + 24)} ${N(v + 44)}`, 1.6, f) + pf(`M${N(u - 28)} ${N(v + 43)}h56q-8 13 -28 13t-28 -13z`, f) + setz(u, v + 43, inh); return setz(x, y, kasten(-3, -h, 6, h, f) + kasten(-26, -6, 52, 6, f, 2) + kreis(0, -h, 6, f) + linie(`M${N(-c)} ${N(-h - s)}L${N(c)} ${N(-h + s)}`, 5, f) + sch(-c, -h - s, L) + sch(c, -h + s, R)); };
const tempelbau = (x, y, k0, f) => setz(x, y, kasten(-66, -8, 132, 8, f) + kasten(-60, -15, 120, 8, f) + [-50, -30, -10, 10, 30, 50].map(q => kasten(q - 5, -68, 10, 54, f) + kasten(q - 7, -70, 14, 4, f) + linie(`M${q} -64V-18`, 1, P)).join('') + kasten(-60, -80, 120, 10, f) + vieleck([[-66, -80], [0, -108], [66, -80]], f) + vieleck([[-46, -84], [0, -102], [46, -84]], P), { k: k0 });
const fahne = (x, y, h, t, f, inner = '', w = 46) => kasten(x - 2, y - h, 4, h) + kreis(x, y - h, 4) + setz(x + 2, y - h + 4, pf(`M0 0q${w * .25} ${N(-6 + 3 * sin(t * 4))} ${w * .5} 0t${w * .5} 0v${w * .62}q${-w * .25} ${N(6 - 3 * sin(t * 4))} ${-w * .5} 0t${-w * .5} 0z`, f) + inner);
const laptop = (x, y, k0, f, inner = '') => setz(x, y, kasten(-40, -56, 80, 52, f, 4) + kasten(-35, -51, 70, 42, P, 2) + inner + pf('M-48 -4H48L54 2H-54Z', f), { k: k0 });
const mikro = (x, y, h, f) => kasten(x - 1.5, y - h, 3, h) + kasten(x - 12, y - 3, 24, 3) + setz(x, y - h, kreis(0, -5, 7, f) + vieleck([[-5, 0], [5, 0], [2, 14], [-2, 14]], f));
const gitarre = (x, y, k0, f, a = 0) => setz(x, y, form([[-26, -2], [-20, -15], [-6, -11], [8, -12], [14, 0], [8, 12], [-6, 11], [-20, 15]], f) + kreis(-2, 0, 5, P) + kasten(10, -2.500, 50, 5, f) + kasten(58, -5, 14, 10, f, 2) + linie('M-18 0H60', 1, P), { k: k0, dreh: a });
const trommel = (x, y, k0, f) => setz(x, y, kasten(-20, -30, 40, 30, f, 3) + linie('M-20 -26L-10 -4L0 -26L10 -4L20 -26', 2, P), { k: k0 });
const tv = (x, y, w, h, inner, f = I) => kasten(x - w / 2, y - h / 2, w, h, f, 5) + kasten(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, P, 3) + setz(x, y, inner);
const urne = (x, y, k0, f, inner = '') => setz(x, y, inner + kasten(-30, -50, 60, 50, f, 3) + kasten(-34, -54, 68, 7, f, 2) + kasten(-16, -52.500, 32, 3, P) + D.haken(0, -24, 1.6, P), { k: k0 });
const wolf = (x, y, o = {}) => tie(x, y, o, f => lauf(o.ph, [19, 13, -14, -20], -24, 4.600, f, 9) + form([[26, -40], [18, -20], [-16, -21], [-26, -28], [-22, -38], [6, -40]]) + setz(22, -34, vieleck([[-6, 6], [-4, -16], [10, -20], [30, -8], [28, -3], [12, 2], [6, 10]]) + vieleck([[-3, -14], [-3, -28], [6, -18]]) + vieleck([[5, -16], [8, -28], [13, -17]]) + kreis(12, -11, 1.500, P), { dreh: o.kopf || 0 }) + form([[-22, -36], [-34, -30], [-44, -16], [-38, -12], [-28, -20], [-22, -27]]));
const kanu = (x, y, k0, f, inner = '', a = 0) => setz(x, y, inner + pf('M-72 -20Q-64 -8 -50 -8H50Q64 -8 72 -20Q70 8 44 8H-44Q-70 8 -72 -20Z', f) + linie('M-54 -2H54', 1.6, P), { k: k0, dreh: a });
const spinne = (x, y, k0, f, t) => setz(x, y, [-1, 1].map(s => [0, 1, 2, 3].map(i => { const w = 3 * sin(t * 9 + i * 2 + s); return linie(`M${s * 6} ${-6 + i * 4}L${s * (20 + i)} ${-20 + i * 9 + w}L${s * (30 - i)} ${-4 + i * 9 + w}`, 2.6, f || I); }).join('')).join('') + kreis(0, 6, 13, f) + kreis(0, -9, 8, f) + kreis(-3, -12, 1.5, P) + kreis(3, -12, 1.5, P), { k: k0 });
const kaenguru = (x, y, k0, f, o = {}) => setz(x, y, form([[-2, -18], [-16, -10], [-46, -6], [-60, -1], [-58, 2], [-30, 0], [0, -8]], f) + form([[8, 0], [-6, -2], [-20, -14], [-18, -36], [-4, -58], [8, -70], [18, -66], [18, -44], [16, -20]], f) + linie('M-10 -14L8 -10L2 -1H20', 6, f || I) + form([[10, -66], [14, -82], [24, -88], [38, -78], [36, -73], [24, -72], [18, -62]], f) + vieleck([[16, -82], [10, -102], [20, -100], [23, -84]], f) + linie('M14 -56L28 -48L30 -42', 4, f || I) + kreis(26, -81, 1.6, P) + (o.beutel || ''), { k: k0, ky: Math.abs(k0) });
const roboter = (x, y, k0, f, o = {}) => setz(x, y, kasten(-18, -104, 36, 28, f, 5) + kreis(-7, -92, 4, P) + kreis(8, -92, 4, P) + kasten(-8, -83, 17, 2.500, P) + kasten(-1, -114, 2.500, 11, f) + kreis(0, -116, 3.600, f) + kasten(-22, -73, 44, 42, f, 5) + kasten(-13, -64, 26, 14, P, 2) + kasten(-14, -30, 9, 28, f) + kasten(5, -30, 9, 28, f) + kasten(-19, -5, 16, 5, f, 2) + kasten(3, -5, 16, 5, f, 2) + setz(18, -66, kasten(-3, -4, 36, 7, f, 3) + kreis(34, -.5, 5, f), { dreh: o.arm == null ? 60 : o.arm }) + setz(-18, -66, kasten(-3, -4, 34, 7, f, 3) + kreis(32, -.5, 5, f), { dreh: 100 }), { k: k0, ky: Math.abs(k0) });
const labor = (x, y, k0, v, f = ROT) => setz(x, y, pf('M-7 -48H7V-28L22 -4Q22 0 18 0H-18Q-22 0 -22 -4L-7 -28Z') + pf('M-4 -45H4V-26L17 -5H-17L-4 -26Z', P) + pf(`M${N(-17 * v)} -5L${N(-17 + 12 * v)} ${N(-5 - 20 * v)}H${N(17 - 12 * v)}L17 -5H-17Z`, f), { k: k0 });
const bogenlampe = (x, h, f) => kasten(x - 2, B - h, 4, h) + linie(`M${x} ${B - h}q0 -12 16 -12`, 4) + pf(`M${x + 8} ${B - h - 12}h20l-4 8h-12z`, f);
const kaputt = (x, y, s, f) => D.herz(x, y, s, f) + linie(`M${N(x)} ${N(y - s * .5)}l${N(-s * .3)} ${N(s * .4)}l${N(s * .5)} ${N(s * .3)}l${N(-s * .3)} ${N(s * .5)}`, 2.4, P);
const kranz = (x, y, k0, f, a = 0) => setz(x, y, [-1, 1].map(s => [0, 1, 2, 3, 4].map(i => { const w = PI / 2 + s * (.35 + i * .5); return setz(cos(w) * 15, sin(w) * 9, form([[0, -4], [3.6, 1], [0, 5], [-3.6, 1]], f), { dreh: w * 57 + s * 40 + 90 }); }).join('')).join('') + `<ellipse rx="15" ry="9" fill="none" stroke="${f || I}" stroke-width="1.600"/>`, { k: k0, dreh: a });
const TOGA = { haar: 'kurz', kleid: 'kleid', kind: false, g: 16.5 };
/* ruft Lautsprecher/Megafon */
const megafon = (x, y, k0, f, a = 0) => setz(x, y, vieleck([[-6, -4], [22, -14], [22, 14], [-6, 4]], f) + kasten(-12, -5, 8, 10, f, 2) + linie('M2 5l3 9', 4, f || I), { k: k0, ky: Math.abs(k0), dreh: a });
const schall = (x, y, t, n = 3, f = ROT, dir = 1, w = 3) => [...Array(n)].map((_, i) => { const r = 10 + i * 9 + 3 * sin(t * 9 + i); return linie(`M${N(x + dir * r * .75)} ${N(y - r * .75)}Q${N(x + dir * r * 1.4)} ${N(y)} ${N(x + dir * r * .75)} ${N(y + r * .75)}`, w, f); }).join('');
const wappen = (x, y, k0, f, a = 0) => setz(x, y, pf('M-17 -22H17V2Q14 20 0 28Q-14 20 -17 2Z', f) + kasten(-2, -18, 4, 38, P) + kasten(-13, -6, 26, 4, P), { k: k0, dreh: a });
const kreuzmed = (x, y, s, f) => kasten(x - s * .33, y - s, s * .66, s * 2, f, 1) + kasten(x - s, y - s * .33, s * 2, s * .66, f, 1);
const denk = (x, y, rx, ry, tx, ty, inner, s = 1) => s < .02 ? '' : setz(x, y, `<ellipse rx="${rx}" ry="${ry}" fill="${P}" stroke="${I}" stroke-width="2.600"/>` + inner, { k: s }) + [0, 1, 2].map(i => { const u = .3 + i * .28, a = Math.atan2(ty - y, tx - x), d = Math.hypot(tx - x, ty - y), r0 = Math.min(rx, ry); return `<circle cx="${N(x + cos(a) * (r0 + (d - r0) * u))}" cy="${N(y + sin(a) * (r0 + (d - r0) * u))}" r="${4.5 - i}" fill="${P}" stroke="${I}" stroke-width="2"/>`; }).join('');
const doktorhut = (x, y, k0, f, a = 0) => setz(x, y, vieleck([[-26, -8], [0, -18], [26, -8], [0, 2]], f) + pf('M-13 -2V8Q0 14 13 8V-2L0 3Z', f) + linie('M0 -8L20 -5V8', 2.200, f || I) + kreis(20, 10, 3, f), { k: k0, dreh: a });
const krankenwagen = (x, y, k0, f, an1) => setz(x, y, kasten(-62, -62, 82, 50, f, 5) + pf('M20 -50H42L60 -30V-12H20Z', f) + vieleck([[27, -45], [40, -45], [52, -30], [27, -30]], P) + kreuzmed(-22, -39, 13, P) + kasten(-6, -72, 18, 10, an1 ? P : f, 3) + [-38, 38].map(q => kreis(q, -11, 11, I) + kreis(q, -11, 4, P)).join(''), { k: k0, ky: Math.abs(k0) });
const megaf = (m, f) => megafon(m.hand[0] + 6, m.hand[1] - 4, .9, f, -14);
const schild2 = (x, y, h, f, inner, w = 40) => kasten(x - 2, y - h, 4, h) + setz(x, y - h - 12, kasten(-w / 2, -17, w, 34, f, 2) + inner);
const taube = (x, y, k0, t, f = ROT) => setz(x, y, form([[-26, 4], [-12, -7], [8, -8], [20, -12], [28, -7], [22, 0], [10, 9], [-8, 9]], f) + pf(`M-6 -4Q-20 ${N(-20 - 16 * sin(t * 7))} -30 ${N(-26 - 16 * sin(t * 7))}Q-2 ${N(-30 - 12 * sin(t * 7))} 8 -6Z`, f) + vieleck([[27, -9], [35, -6], [27, -4]], f) + kreis(22, -7, 1.500, P) + linie('M32 -6q8 2 12 10M36 -4l2 7M40 0l1 6', 2.200, f), { k: k0, ky: Math.abs(k0) });
const lupe = (x, y, r, f, inner = '', a = 45) => linie(`M${N(x + cos(a * PI / 180) * r)} ${N(y + sin(a * PI / 180) * r)}l${N(cos(a * PI / 180) * r * 1.1)} ${N(sin(a * PI / 180) * r * 1.1)}`, r * .3, f || I) + kreis(x, y, r, f) + kreis(x, y, r * .84, P) + setz(x, y, inner);
const zeitung = (x, y, k0, f, kopf, mehr = '') => setz(x, y, kasten(-62, -80, 124, 160, f, 3) + kasten(-57, -75, 114, 150, P, 1) + kasten(-49, -66, 98, 15, kopf || f, 1) + mehr, { k: k0 });
const mappe = (x, y, k0, f, inner = '') => setz(x, y, kasten(-24, -32, 48, 64, f, 3) + kasten(-19, -27, 38, 54, P, 1) + kreis(-8, -16, 5.500, f) + pf('M-17 -2Q-8 -13 1 -2Z', f) + zeilen(5, -19, 11, 2, f, 7) + inner, { k: k0 });
/* ===== Wirtschaft und Recht: eigene Helfer für die Scherenschnitte der Oberstufe (selbst gezeichnet, 23.12.2026) =====
   Läuft innerhalb der Hülle nach kopf5.js, kopf6.js, kopf8.js (gemeinsam/schnitt). Szenen kommen nach WS (statt SZENEN).
   Rot zeigt, worum es geht. Ursprung der Dinge unten in der Mitte, Blick nach rechts. */
const rauch = (t, x, y, n = 4, f = I, s = 1) => [...Array(n)].map((_, i) => { const u = (t * .4 + i / n) % 1; return kreis(x + 16 * u * s, y - 46 * u * s, (3.5 + 8 * u) * s, f).replace('/>', ` opacity="${N(.75 * (1 - u))}"/>`); }).join('');
const fabrik = (x, y, k0 = 1, f, t = 0, qualm = 1) => setz(x, y, pf('M-50 0V-42L-30 -54V-42L-10 -54V-42L10 -54V-42L30 -42V0Z', f) + kasten(30, -92, 13, 92, f) + [-42, -24, -6].map(a => kasten(a, -30, 10, 10, P, 1)).join('') + kasten(12, -26, 13, 26, P, 1), { k: k0 }) + (qualm ? rauch(t, x + 36 * k0, y - 94 * k0, 4, f || I, k0) : '');
const bankhaus = (x, y, k0 = 1, f) => setz(x, y, kasten(-44, -8, 88, 8, f) + [-32, -12, 8, 28].map(q => kasten(q - 4, -52, 9, 44, f)).join('') + kasten(-46, -60, 92, 8, f) + vieleck([[-50, -60], [0, -84], [50, -60]], f) + kreis(0, -69, 6, P) + kreis(0, -69, 3.6, f || I), { k: k0 });
const amt = (x, y, k0 = 1, f) => setz(x, y, kasten(-46, -70, 92, 70, f) + [-34, -12, 10].map(q => kasten(q, -58, 14, 16, P, 1) + kasten(q, -32, 14, 16, P, 1)).join('') + kasten(30, -36, 12, 36, P, 1) + kasten(-50, -76, 100, 8, f, 1) + kasten(-2, -100, 3, 26, f) + pf('M1 -100h18v11h-18z', f), { k: k0 });
const muenze = (x, y, r = 5, f = ROT) => kreis(x, y, r, f) + `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r * .62)}" fill="none" stroke="${P}" stroke-width="${N(Math.max(.8, r * .14))}"/>`;
const stapel = (x, y, n, f = ROT, r = 7) => [...Array(Math.max(0, Math.round(n)))].map((_, i) => kasten(x - r, y - 4 - i * 4.4, 2 * r, 3.6, f, 1.6)).join('');
const schein = (x, y, k0 = 1, f = ROT, a = 0) => setz(x, y, kasten(-14, -8, 28, 16, f, 2) + kreis(0, 0, 4.5, P) + kreis(0, 0, 2.4, f), { k: k0, dreh: a });
/* Münzen wandern auf einem Weg Q (Liste von Punkten); u von 0 bis 1 über die Zeit */
const fluss = (t, Q, f = ROT, n = 3, v = .45, r = 4.5, t0 = 0) => { if (t < t0) return ''; const w = strichweg(Q); return [...Array(n)].map((_, i) => { const u = ((t - t0) * v + i / n) % 1; return muenze(...w(u).p, r, f); }).join(''); };
const weg = (Q, w = 1.6, f = I) => linie('M' + Q.map(q => N(q[0]) + ' ' + N(q[1])).join('L'), w, f);
const stand = (x, k0 = 1, f, inner = '') => setz(x, B, kasten(-44, -44, 88, 6, f, 2) + kasten(-40, -38, 6, 38) + kasten(34, -38, 6, 38) + kasten(-47, -100, 4, 56) + kasten(43, -100, 4, 56) + [...Array(6)].map((_, i) => pf(`M${-48 + i * 16} -104h16v10q-8 8 -16 0z`, i % 2 ? P : (f || I))).join('') + linie('M-48 -104H48', 2.4, f || I) + inner, { k: k0 });
const kiste = (x, y, f, inner = '') => setz(x, y, kasten(-17, -14, 34, 14, f, 1) + linie('M-17 -7H17', 1.2, P) + inner);
const beeren = (x, y, f = ROT) => [[-10, -16], [-3, -18], [4, -17], [11, -16], [-6, -21], [1, -22], [8, -21]].map(q => kreis(x + q[0], y + q[1], 3.4, f)).join('');
const lkw = (x, y, k0 = 1, f, ladung = I) => setz(x, y, kasten(-70, -56, 82, 46, ladung, 3) + pf('M14 -46H36L50 -28V-10H14Z', f) + vieleck([[20, -41], [33, -41], [43, -28], [20, -28]], P) + [-50, -26, 34].map(q => kreis(q, -9, 9, I) + kreis(q, -9, 3.4, P)).join('') + kasten(-70, -12, 120, 4, f), { k: k0, ky: Math.abs(k0) });
const schranke = (x, a, f = ROT) => kasten(x - 4, B - 52, 8, 52) + setz(x, B - 46, [0, 1, 2, 3].map(i => kasten(i * 26, -4, 26, 8, i % 2 ? P : f)).join('') + `<rect x="0" y="-4" width="104" height="8" fill="none" stroke="${I}" stroke-width="1.6"/>`, { dreh: -a });
const pult2 = (x, h = 62, w = 70, f) => kasten(x - w / 2, B - h, w, h, f, 2) + kasten(x - w / 2 - 6, B - h - 5, w + 12, 6, f, 2);
const lupe2 = (x, y, r, f = I) => linie(`M${N(x + r * .7)} ${N(y + r * .7)}l${N(r * .8)} ${N(r * .8)}`, r * .32, f) + `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" fill="none" stroke="${f}" stroke-width="${N(r * .24)}"/>`;
const ei = (x, y, s = 1, kaputt = 0) => kaputt ? pf(`M${N(x - 9 * s)} ${N(y)}l${N(4 * s)} ${N(-6 * s)}l${N(3 * s)} ${N(4 * s)}l${N(3 * s)} ${N(-5 * s)}l${N(3 * s)} ${N(5 * s)}l${N(4 * s)} ${N(-4 * s)}l${N(1 * s)} ${N(6 * s)}Z`, P, ` stroke="${I}" stroke-width="1.6"`) + `<ellipse cx="${N(x)}" cy="${N(y + 2 * s)}" rx="${N(10 * s)}" ry="${N(3 * s)}" fill="${ROT}"/>` : `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(5.4 * s)}" ry="${N(7 * s)}" fill="${P}" stroke="${ROT}" stroke-width="2.2"/>`;
const korb = (x, y, k0 = 1, f, inner = '') => setz(x, y, inner + pf('M-20 -14H20L15 0H-15Z', f) + linie('M-17 -14Q0 -40 17 -14', 3, f || I) + linie('M-14 -8H14', 1.2, P), { k: k0 });
const insel = (x, y, k0, f) => setz(x, y, form([[-70, 0], [-56, -18], [-20, -26], [24, -24], [58, -14], [72, 0]], f), { k: k0 });
const vertrag = (x, y, k0, f, u = 1) => setz(x, y, kasten(-34, -44, 68, 88, f, 2) + kasten(-29, -39, 58, 78, P, 1) + zeilen(-20, -28, 40, 5, f || I, 9) + (u > 0 ? linie('M-22 26q4 -10 8 0t8 0', 2.6, f || I) : '') + (u > 1 ? linie('M6 26q4 -10 8 0t8 0', 2.6, f || I) : ''), { k: k0 });
const siegel = (x, y, r, f = ROT) => kreis(x, y, r, f) + D.haken(x, y, r / 13, P);
const kuchen = (x, y, k0, f, teile = 0, weg2 = []) => setz(x, y, `<ellipse cx="0" cy="-4" rx="34" ry="9" fill="${I}"/>` + [...Array(teile || 1)].map((_, i) => '').join('') + pf('M-30 -6V-24Q0 -34 30 -24V-6Q0 4 -30 -6Z', f) + pf('M-30 -24Q0 -34 30 -24Q0 -14 -30 -24Z', P) + (teile ? [...Array(teile)].map((_, i) => linie(`M0 -24L${N(30 * cos(PI * (i / teile * 2) + .3))} ${N(-24 + 7 * sin(PI * (i / teile * 2) + .3))}`, 1.6, I)).join('') : '') + kreis(0, -38, 3, f) + kasten(-1, -36, 2, 8, I), { k: k0 });
const stueck = (x, y, k0, f) => setz(x, y, vieleck([[-14, 0], [14, 0], [0, -16]], f) + kasten(-14, -2, 28, 2, I), { k: k0 });
const schaufel = (x, y, a, f = ROT) => setz(x, y, linie('M0 0L0 -44', 3.4) + pf('M-9 0H9L7 14H-7Z', f), { dreh: a });
const flocken = (t, n = 26, f = P, rand = I) => [...Array(n)].map((_, i) => { const u = (t * .18 + i * .137) % 1, x = 14 + (i * 53 % 332) + 6 * sin(t * 2 + i), y = 14 + u * (B - 20); return `<circle cx="${N(x)}" cy="${N(y)}" r="2.2" fill="${f}" stroke="${rand}" stroke-width="1"/>`; }).join('');
const drohne = (x, y, k0, f, t) => setz(x, y, kasten(-14, -4, 28, 8, f, 3) + linie('M-10 -4L-18 -10M10 -4L18 -10', 2.2, f || I) + [-18, 18].map(q => kasten(q - 10 + 4 * sin(t * 40), -12, 20 - 8 * Math.abs(sin(t * 40)), 2.4, f, 1)).join('') + kreis(0, 6, 3, f), { k: k0 });
const haengematte = (x0, x1, y, f = I) => kasten(x0 - 3, y - 70, 6, 70 + B - y) + kasten(x1 - 3, y - 70, 6, 70 + B - y) + linie(`M${x0} ${y - 60}Q${(x0 + x1) / 2} ${y + 10} ${x1} ${y - 60}`, 3, f);
/* Marktstand, in dem ein Mensch aufrecht Platz hat: v = Verkäufer (steht hinter der Theke, vor den Pfosten), o.b halbe Breite, o.h Höhe der Dachkante (rund 8,4 g des Verkäufers), o.th Höhe der Theke, o.auf Waren auf der Theke, o.vorn Schild vorn an der Theke (Ursprung Mitte der Theke) */
const wsTheke = (x, o = {}) => { const b = o.b || 32, th = o.th || 44; return (o.auf ? setz(x, B - th - 5, o.auf) : '') + kasten(x - b, B - th, 2 * b, th) + kasten(x - b - 4, B - th - 5, 2 * b + 8, 6, I, 2) + linie(`M${x - b + 4} ${B - th + 6}H${x + b - 4}`, 1.3, P) + (o.vorn ? setz(x, B - th / 2 + 3, o.vorn) : ''); };
const wsBude = (x, v, o = {}) => { const b = o.b || 32, th = o.th || 44, h = o.h || 120, br = (2 * b + 12) / 7, l = x - b - 6; return [l + 5, x + b - 3].map(q => kasten(q, B - h - 6, 4, h - th + 6)).join('') + v + wsTheke(x, o) + kasten(l, B - h - 12, 2 * b + 12, 5, I, 2) + [...Array(7)].map((_, i) => pf(`M${N(l + i * br)} ${B - h - 8}h${N(br)}v8q${N(-br / 2)} 8 ${N(-br)} 0z`, i % 2 ? P : I)).join('') + linie(`M${l + 1} ${B - h - 8}H${l + 2 * b + 11}`, 2, I); };
/* Geldscheine als Fächer in der Faust h: n Scheine, d = Blickrichtung, f = Farbe */
const wsScheine = (h, n, d = 1, f = I) => [...Array(n)].map((_, i) => { const a = -64 - (i - (n - 1) / 2) * 8; return `<g transform="translate(${N(h[0])} ${N(h[1])}) scale(${d} 1) rotate(${N(a)})">` + `<rect x="-3" y="-6" width="27" height="12" rx="1.5" fill="${f}" stroke="${P}" stroke-width="1"/>` + kreis(18, 0, 2.4, P) + '</g>'; }).join('');
const tor = (x, h = 90, f) => kasten(x - 4, B - h, 8, h, f);
const saeule = (x, y, h, f) => kasten(x - 6, y - h, 12, h, f) + kasten(x - 9, y - h - 4, 18, 5, f, 1) + kasten(x - 9, y - 4, 18, 4, f, 1) + linie(`M${x} ${y - h + 6}V${y - 8}`, 1, P);
/* Achsenkreuz aus Papierstreifen für einfache Diagramme */
const achsen = (x0, y0, w, h, f = I) => kasten(x0 - 2, y0 - h, 3.4, h + 2, f) + kasten(x0 - 2, y0 - 1.4, w, 3.4, f) + vieleck([[x0 - 6.5, y0 - h + 1], [x0 - .3, y0 - h - 10], [x0 + 5.9, y0 - h + 1]], f) + vieleck([[x0 + w - 1, y0 - 6], [x0 + w + 10, y0 + .3], [x0 + w - 1, y0 + 6.6]], f);
const kurve = (Q, u = 1, w = 4, f = I) => u <= 0 ? '' : linie(strichweg(Q)(u).d, w, f);
const punkt = (x, y, r = 5, f = ROT) => kreis(x, y, r + 2, P) + kreis(x, y, r, f);
/* Schrift wie im übrigen Design (Barlow statt Georgia); das Ende serif" braucht farbtext */
D.text = (x, y, s, g, f = I) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:700 ${g}px var(--f-${g < 13 ? 'body' : 'display'}),sans-serif" fill="${f}">${s}</text>`;
const zahl = (x, y, s, g = 16, f = I) => D.text(N(x), N(y), s, g, f);
const sprung = (t, a, d = .35) => t < a ? 0 : t < a + d ? sin((t - a) / d * PI) : 0;
const W2 = 360, ease = SCHNITT.ease;
/* Hut und Schiebermütze in Kopfmaßen, für m.amKopf(wsHut()) */
const wsHut = f => pf('M-10.6 -5.6C-10.8 -12 -9.6 -17.6 -6 -18.6Q-1 -16.4 3.8 -18.8C7.6 -17.6 9 -12 9.2 -6Z', f) + pf('M-17 -5Q-1 -8.6 16 -6.6Q17 -5 15 -4.4Q-1 -6 -16 -2.8Q-18 -3.6 -17 -5Z', f) + linie('M-10 -8.4Q0 -10.6 8.8 -9', 1.3, P);
const wsMuetze = f => pf('M-10.8 -4.4C-12.8 -9.6 -8.6 -15.8 -1 -16C6.4 -16.2 11 -11.8 11.2 -8L17.4 -5Q17.8 -3.4 15.6 -3.6Q11 -5 8.6 -5.2Q-1 -6.4 -10.8 -4.4Z', f);
/* Beinwinkel, damit der Knöchel im Ziel z liegt (h = Hüftgelenk, l = Länge eines Beinteils); Knie nach vorn */
const wsBein = (h, z, l, f = 1) => { const dx = (z[0] - h[0]) * f, dy = z[1] - h[1], d = Math.min(2 * l - .1, Math.hypot(dx, dy)), a = Math.atan2(dx, dy), b = Math.acos(d / (2 * l)), G = 180 / PI; return [(a + b) * G, (a - b) * G]; };
/* Lupe am Stiel: Griff in der Faust h, Glas in Richtung a (Grad, 0 = waagerecht nach vorn, + = nach oben) */
const wsLupe = (h, a = 50, r = 8, f = I, d = 1) => { const c = cos(a * PI / 180) * d, s = -sin(a * PI / 180), p = q => `${N(h[0] + c * q)} ${N(h[1] + s * q)}`, m = r * 2.3; return linie(`M${p(-r * .5)}L${p(m - r)}`, r * .38, f) + `<circle cx="${N(h[0] + c * m)}" cy="${N(h[1] + s * m)}" r="${r}" fill="${P}" fill-opacity=".55" stroke="${f}" stroke-width="${N(r * .28)}"/>`; };
/* Sitzhaltung für haelt(): x steht in o */
const wsSitz = o => sitz(o.x, o);
const wsStock = (h, y = B, f = I, d = 1, fuss) => linie(`M${N(h[0] - 3 * d)} ${N(h[1] - 1)}Q${N(h[0] - 2 * d)} ${N(h[1] - 3)} ${N(h[0])} ${N(h[1] - 3)}Q${N(h[0] + 3 * d)} ${N(h[1] - 2)} ${N(h[0] + 3 * d)} ${N(h[1] + 5)}L${N(fuss == null ? h[0] + 5 * d : fuss)} ${N(y)}`, 3, f); /* Gehstock: Griff in der Faust h, Spitze auf dem Boden */
/* ===== Wirtschaft und Recht 11: Scherenschnitt-Szenen (selbst gezeichnet, 23.12.2026) ===== */
const windrad = (x, y, h, a, f = ROT) => kasten(x - 2.5, y - h, 5, h) + [0, 1, 2].map(i => setz(x, y - h, form([[-3, 0], [-4, -12], [0, -h * .5], [3, -12], [3, 0]], f), { dreh: a + i * 120 })).join('') + kreis(x, y - h, 4.5);
const uhr2 = (x, y, r, t, f = ROT) => kreis(x, y, r, f) + kreis(x, y, r * .78, P) + linie(`M${x} ${y}L${N(x + r * .6 * sin(t * 4))} ${N(y - r * .6 * cos(t * 4))}`, 2, f) + linie(`M${x} ${y}L${N(x + r * .4 * sin(t * .33))} ${N(y - r * .4 * cos(t * .33))}`, 2.6, f);

/* Preisfunktionen: Andrang, Preis steigt, einer geht; mehr Ware kommt, Preis sinkt */
WS.preis = { dauer: 9.5, schluss: 9, alt: 'Obststand mit Erdbeeren: Viele Kunden kommen, das rote Preisschild steigt von 2 auf 4 Euro, ein Kunde geht. Ein Bauer bringt eine weitere Kiste, der Preis sinkt auf 3 Euro.', zeichne(t) {
  let o = flur();
  o += erw(t, 266, { blick: -1, haar: 'knoten', kleid: 'kleid', av: [30, 60] }).svg + stand(255) + kiste(228, B - 44, I, beeren(0, 0)) + kiste(264, B - 44, I, beeren(0, 0));
  const s = t < 2.6 ? '2 €' : t < 7.6 ? '4 €' : '3 €', hop = sprung(t, 2.6) + sprung(t, 7.6);
  o += D.preis(222, B - 96 - 6 * hop, s, ROT, 1.15);
  o += erw(t, [0, -40, 1.6, 168], { haar: 'lang', kleid: 'rock', av: t > 1.6 && t < 2.4 ? [80, 95] : undefined }).svg;
  o += erw(t, [.3, -40, 2, 132], { haar: 'kurz' }).svg;
  o += wer(t, [.6, -40, 2.3, 98, 3.4, 98, 5, -50], { haar: 'zopf', kleid: 'rock', g: 15.5, kopf: t > 2.8 && t < 3.4 ? -14 : 0 }).svg;
  const bx = k(t, 5, 400, 6.8, 322), b = erw(t, [5, 400, 6.8, 322, 7.2, 322], { blick: -1, haar: 'locken', av: t < 7 ? [62, 96] : [20, 40], hv: t < 7 ? 'zu' : 'frei' });
  if (t > 5) o += b.svg + (t < 7 ? kiste(b.hand[0] - 6, b.hand[1] + 6, I, beeren(0, 0)) : kiste(298, B - 44, I, beeren(0, 0)));
  return o; } };

/* Markt oder Plan: links ein fast leeres Regal mit Schlange, rechts ein voller Stand */
WS.plan = { dauer: 8.5, schluss: 8, alt: 'Links ein Laden mit fast leerem Regal und einer Schlange; das einzige rote Brot wird ausgegeben, die anderen warten. Rechts ein Marktstand voller roter Ware, Kunden kaufen, der Händler füllt nach.', zeichne(t) {
  let o = flur() + kasten(178, 14, 4, B - 14);
  /* links: Regal */
  o += kasten(16, B - 110, 46, 4) + kasten(16, B - 74, 46, 4) + kasten(16, B - 38, 46, 4) + kasten(14, B - 112, 4, 112) + kasten(60, B - 112, 4, 112);
  const geht = k(t, 2, 0, 3, 1);
  const cl = erw(0, 84, { blick: -1, haar: 'kurz', av: t > 1.6 && t < 3 ? [75, 92] : [20, 40], hv: 'zu' });
  if (t < 1.8) o += kasten(28, B - 92, 22, 18, ROT, 6);
  o += cl.svg + kasten(72, B - 48, 28, 48, I, 2);
  const x1 = k(t, 3.2, 116, 4.6, 196), a = wer(t, [0, 116, 3.2, 116, 4.6, 196], { haar: 'lang', kleid: 'rock', g: 14, av: t > 2.6 ? [60, 92] : [10, 20], hv: 'zu', blick: t < 3.2 ? -1 : 1 });
  if (x1 < 186) o += a.svg + (t > 2.6 ? kasten(a.hand[0] - 10, a.hand[1] - 6, 22, 14, ROT, 6) : '');
  o += wer(t, [0, 142, 4, 142, 5, 120], { haar: 'kurz', g: 14, blick: -1, kopf: t > 5.5 ? 16 : 0 }).svg + wer(t, [0, 166, 4.2, 166, 5.4, 146], { haar: 'zopf', kleid: 'rock', g: 13, blick: -1 }).svg;
  /* rechts: Stand voller Ware */
  o += erw(0, 312, { blick: -1, haar: 'knoten', kleid: 'kleid', av: t % 2 < 1 ? [40, 70] : [20, 50] }).svg + stand(296, .9) + [270, 300, 326].map(x => kiste(x, B - 40, I, beeren(0, 0))).join('');
  o += erw(t, [0, 410, 1.8, 246, 3, 246, 4.4, 410], { haar: 'locken', av: t > 1.8 && t < 3 ? [80, 95] : undefined }).svg;
  o += erw(t, [3.8, 186, 5.4, 240, 6.6, 240, 8.5, 186], { haar: 'lang', kleid: 'rock', blick: t < 5.4 ? 1 : t < 6.6 ? 1 : -1 }).svg;
  return o; } };

/* Soziale Marktwirtschaft: Seiltänzer, darunter das rote Netz */
WS.netz = { dauer: 8, schluss: 7.6, alt: 'Ein Mensch balanciert frei auf einem Seil. Er rutscht ab und fällt in ein rotes Netz darunter, federt nach, steht auf und winkt.', zeichne(t) {
  let o = flur() + kasten(30, 100, 6, B - 100) + kasten(324, 100, 6, B - 100) + linie('M33 104H327', 2.4);
  const fall = k(t, 2.8, 0, 3.4, 1), sag = 26 * k(t, 3.3, 0, 3.55, 1) * (1 - k(t, 3.55, 0, 4.4, .7)) + 8 + 4 * sprung(t, 3.55, .5);
  const nx = 180, ny = 156 + sag * .8;
  o += kasten(96, 148, 5, B - 148) + kasten(260, 148, 5, B - 148);
  const nd = `M98 150Q${nx} ${162 + 1.6 * sag} 262 150`;
  o += `<path d="${nd}" fill="none" stroke="${ROT}" stroke-width="5" stroke-linecap="round"/>` + [...Array(9)].map((_, i) => { const x = 110 + i * 17.5, u = (x - 98) / 164, y = 150 + 2 * u * (1 - u) * (12 + 1.6 * sag); return linie(`M${N(x)} ${N(y - 10 + 6 * Math.abs(u - .5))}L${N(x)} ${N(y)}`, 1.8, ROT); }).join('');
  if (t < 2.8) o += mensch({ x: k(t, 0, 60, 2.8, 176), y: 104, g: 12, kind: false, haar: 'kurz', ...gang(k(t, 0, 60, 2.8, 176) / 18), av: [86 + 8 * sin(t * 5), 96], ah: [-70, -60], rumpf: 4 * sin(t * 3) }).svg;
  else if (t < 4.6) o += mensch({ x: 180, y: 0, huefte: 104 + 32 + (ny - 8 - 136) * fall, boden: ny + 4, g: 12, kind: false, haar: 'kurz', bv: [86, 10], bh: [80, 0], av: [140, 160], ah: [120, 150], rumpf: -10 }).svg;
  else o += mensch({ x: 180, y: ny - 4, g: 12, kind: false, haar: 'kurz', ...jubel(t) }).svg;
  return o; } };

/* Wirtschaftskreislauf mit Staat und Banken */
WS.kreislauf = { dauer: 9, schluss: 8.8, alt: 'Wirtschaftskreislauf: Zwischen Haushalten, Unternehmen, Staat und Bank wandern rote Münzen, erst Lohn und Konsum, dann Steuern und Staatsausgaben, dann Sparen und Kredite.', zeichne(t) {
  const H = [62, 132], U = [298, 132], S = [180, 60], Bk = [180, 196];
  let o = D.haus(H[0], H[1] + 20, 56, 44) + fabrik(U[0] - 4, U[1] + 22, .62, I, t) + amt(S[0], S[1] + 22, .52) + bankhaus(Bk[0], Bk[1] + 10, .55);
  const L = [[[96, 118], [262, 118]], [[262, 140], [96, 140]], [[78, 104], [150, 64]], [[160, 76], [94, 112]], [[282, 104], [210, 64]], [[200, 76], [266, 112]], [[92, 152], [150, 188]], [[210, 188], [272, 152]]];
  L.forEach(q => o += weg(q, 1.4));
  const ph = [0, 0, 2.6, 2.6, 2.6, 2.6, 5.2, 6.2];
  L.forEach((q, i) => o += fluss(t, q, ROT, 2, .55, 4.2, ph[i]));
  return o; } };

/* Gerechtigkeit: drei Arten, einen Kuchen zu teilen */
WS.kuchen = { dauer: 9, schluss: 2.6, alt: 'Ein rot gefüllter Kuchen wird dreimal verschieden geteilt: erst gleich für alle drei Kinder, dann das größte Stück für das hungrige Kind, dann das größte für das Kind, das gebacken hat.', zeichne(t) {
  let o = flur();
  const ph = t < 1.4 ? -1 : t < 3.9 ? 0 : t < 6.4 ? 1 : 2;
  const a = erw(0, 84, { g: 15.5, kind: true, haar: 'zopf', kleid: 'rock', av: k(t, 6.6, [34, 66], 7.2, [50, 92]), ah: [10, 24], hv: ph === 2 ? 'zu' : 'frei', kopf: 8 });
  const b = wer(0, 276, { g: 15.5, haar: 'kurz', blick: -1, av: k(t, 4, [34, 66], 4.6, [44, 104]), ah: [10, 24], kopf: 8 }), c = wer(0, 178, { g: 14, haar: 'locken', av: [12, 46], ah: [6, 52], kopf: 14 });
  /* das dritte Kind steht hinter dem Tisch; Kuchen und Stücke stehen immer auf der Tischplatte */
  o += a.svg + b.svg + c.svg + D.tisch(180, 144, 50);
  if (t < 1.4) o += kuchen(180, B - 50, .8, ROT);
  else if (ph >= 0) {
    const g = [[1, 1, 1], [.8, 1.5, .7], [1.5, .8, .7]][ph], ziel = [[133, B - 50], [227, B - 50], [180, B - 50]], u = ease((t - 1.4 - ph * 2.5 - .6) / .7); /* am Ende bleiben die Stücke verteilt liegen */
    g.forEach((s, i) => { const x = 180 + (ziel[i][0] - 180) * u; o += stueck(x, B - 50, s, ROT); });
  }
  /* der Magen knurrt: Wellen vor dem Bauch */
  if (ph === 1) o += [0, 1, 2].map(i => linie(`M${N(b.bauch[0] - 11 - i * 4.5)} ${N(b.bauch[1] - 3 + i)}q-3 4 0 8t0 8`, 1.8, I)).join('');
  if (ph === 2) o += linie(`M${N(a.hand[0])} ${N(a.hand[1])}l10 -16`, 3) + `<ellipse cx="${N(a.hand[0] + 12)}" cy="${N(a.hand[1] - 20)}" rx="4" ry="6"/>`;
  return o; } };

/* Rechtsstaat: Bürgerin gegen Behörde, die Waage entscheidet */
WS.gericht = { dauer: 8, schluss: 7.6, alt: 'Gericht: Eine Richterin hinter dem Pult, vor ihr die rote Waage. Links eine Bürgerin, rechts ein Beamter mit Akte. Die Waage neigt sich zur Bürgerin, die Richterin klopft mit dem Hammer.', zeichne(t) {
  let o = flur() + kasten(120, B - 16, 120, 16);
  const ri = erw(0, 196, { y: B - 16, blick: -1, haar: 'knoten', kleid: 'kleid', g: 17, av: t > 4.4 && t < 6 ? [120 - 60 * schlag(t - 4.4, .8), 150 - 50 * schlag(t - 4.4, .8)] : [40, 80], hv: 'zu' });
  o += ri.svg + pult2(180, 62 + 16, 86);
  if (t > 4.4 && t < 6) o += setz(ri.hand[0], ri.hand[1], kasten(-2, -2, 4, 16) + kasten(-9, 12, 18, 9, I, 2));
  const a = k(t, 1.5, 0, 3.6, 16);
  o += setz(180, B - 18, waage(0, 0, 48, -a, '', '', ROT, 50), { k: .7 });
  o += erw(0, 70, { haar: 'lang', kleid: 'rock', av: t > 1 && t < 2.6 ? [70, 95] : [10, 20], kopf: t > 4 ? -8 : 0 }).svg;
  const be = erw(0, 296, { blick: -1, haar: 'kurz', av: [60, 92] });
  o += be.svg + mappe(be.hand[0] - 8, be.hand[1] - 4, .5, I);
  return o; } };

/* Öffentliches und privates Recht: oben und unten, oder auf Augenhöhe */
WS.ebenen = { dauer: 8, schluss: 7.6, alt: 'Links steht ein Beamter erhöht und reicht einer Bürgerin einen roten Bescheid herunter. Rechts unterschreiben zwei Menschen auf gleicher Höhe einen roten Vertrag und geben sich die Hand.', zeichne(t) {
  let o = flur() + kasten(178, 14, 4, B - 14) + kasten(16, B - 44, 74, 44);
  const be = erw(0, 54, { y: B - 44, haar: 'kurz', av: k(t, .8, [20, 40], 1.6, [70, 100], 3.4, [70, 100], 4, [20, 40]), hv: 'zu' });
  const bu = erw(0, 136, { blick: -1, haar: 'lang', kleid: 'rock', av: k(t, 1.6, [10, 20], 2.4, [80, 100]), hv: 'zu' });
  const u = k(t, 2, 0, 3.2, 1), px = be.hand[0] + (bu.hand[0] - be.hand[0]) * u, py = be.hand[1] + (bu.hand[1] - be.hand[1]) * u;
  o += be.svg + bu.svg + setz(px, py, kasten(-9, -12, 18, 24, ROT, 2) + zeilen(-6, -7, 12, 3, P, 5));
  o += D.tisch(270, 76, 46) + vertrag(270, B - 56, .3, ROT, t > 5 ? 2 : t > 3.8 ? 1 : 0);
  const sh = t > 5.6 ? [76, 94] : [30, 60];
  o += erw(0, 218, { haar: 'knoten', kleid: 'kleid', av: t > 3.2 && t < 4.2 ? [60, 110] : sh }).svg + erw(0, 322, { blick: -1, haar: 'locken', av: t > 4.4 && t < 5.4 ? [60, 110] : sh }).svg;
  return o; } };

/* Eigentum verpflichtet: Schnee vor dem eigenen Haus räumen */
WS.schnee = { dauer: 9.4, schluss: 9, alt: 'Winter: Ein Hausbesitzer schaufelt mit einer roten Schaufel den Gehweg vor seinem Haus frei. Danach geht ein älterer Mann mit Stock auf dem freien Weg sicher vorbei.', zeichne(t) {
  const fr = k(t, .1, 330, 4.6, 104), g = 17;
  let o = flur() + '<g opacity=".32">' + D.haus(300, B, 90, 70) + '</g>' + `<rect x="9" y="${B - 7}" width="${N(fr - 9)}" height="7" fill="${P}" stroke="${ROT}" stroke-width="2"/>` + pf(`M${N(fr - 4)} ${B}q6 -12 14 -10q6 -8 12 2q4 8 0 8Z`, P, ` stroke="${ROT}" stroke-width="2"`);
  /* Schaufel: Blatt am Schnee, Stiel läuft durch beide Hände; nach der Arbeit steht sie aufrecht neben ihm */
  const fertig = k(t, 4.6, 0, 5.2, 1), heb = (.5 - .5 * cos(t * 5)) * (1 - teil(t, 4.4, 4.7)), x = fr + 58 - 12 * fertig, a = sin(x / 26 * PI), c = cos(x / 26 * PI), geh = t > .1 && t < 4.6 ? 1 : 0;
  const spitze = [fr + 2 - 7 * heb + fertig * 26, B - 3 - 22 * heb + 3 * fertig], w = (59 + 4 * heb) * (1 - fertig) + 92 * fertig, L = 74, st = q => [spitze[0] + cos(w * PI / 180) * L * q, spitze[1] - sin(w * PI / 180) * L * q], m2 = (p, q) => p.map((v, i) => v + (q[i] - v) * fertig);
  const m = haelt(mensch, { x, y: B, g, kind: false, blick: -1, haar: 'kurz', rumpf: (34 - 8 * heb) * (1 - fertig), kopf: -4 * (1 - fertig), bv: m2([18 + 20 * a, -26 + 14 * a - 14 * geh * Math.max(0, c)], [6, 0]), bh: m2([18 - 20 * a, -26 - 14 * a - 14 * geh * Math.max(0, -c)], [-6, -4]) }, st(.63 + .27 * fertig), st(.82 - .04 * fertig));
  const s0 = st(1), s1 = st(.2); m.hand; m.hand2;
  o += linie(`M${N(s1[0])} ${N(s1[1])}L${N(s0[0])} ${N(s0[1])}`, 3.4) + setz(spitze[0], spitze[1], pf('M-8 0H8L9.500 -13Q0 -20 -9.500 -13Z', ROT), { dreh: 90 - w - (1 - fertig) * 14 }) + (heb > .15 && t < 4.4 ? `<g opacity="${N(Math.min(1, heb * 1.6))}">` + pf(`M${N(spitze[0] - 11)} ${N(spitze[1] - 5)}q3 -11 11 -10q9 0 10 8q-10 5 -21 2Z`, P, ` stroke="${ROT}" stroke-width="2"`) + '</g>' : '') + m.svg;
  /* der ältere Mann kommt auf dem freigeschaufelten Weg; die Stockspitze setzt auf und bleibt stehen, bis die Hand vorbei ist */
  const ax = k(t, 5, 400, 9, 222), al = wer(t, [5, 400, 9, 222], { haar: 'kurz', kind: false, g, blick: -1, rumpf: 11, kopf: 4, av: [18, 48], hv: 'zu', ah: [-30, -8] });
  if (t > 5) { const h = al.hand, u = (((400 - ax) / 52.7) % 1 + 1) % 1, v = u < .7 ? 18 - 52.7 * u : -18.9 + 36.9 * (u - .7) / .3; o += wsStock(h, B - (u < .7 ? 0 : 5 * sin((u - .7) / .3 * PI)), I, -1, h[0] - (ax > 222.5 ? v : 6)) + al.svg; }
  o += flocken(t, 22, P, ROT);
  return o; } };

/* Rechtsfortentwicklung: eine Drohne über dem Garten, das Gesetzbuch bekommt eine neue Seite */
WS.drohne = { dauer: 8.5, schluss: 8, alt: 'Ein Mann liest im Garten. Eine rote Drohne schwebt über ihm, er schaut hoch und blättert in seinem Gesetzbuch. Eine neue rote Seite kommt hinzu.', zeichne(t) {
  let o = flur() + baum(320, B, 110) + D.stuhl(110);
  const auf = t < 2.4 ? 0 : -24, m = sitz(110, { g: 16, kind: false, haar: 'kurz', av: [60, 110], ah: [50, 100], kopf: k(t, 2, 0, 2.6, -30, 4.4, -30, 5, 6) });
  o += m.svg + D.buch(m.hand[0] + 8, m.hand[1] + 2, 1.1, I, { auf: 1 });
  if (t > 5) o += setz(m.hand[0] + 8, m.hand[1] - 2, kasten(-1, -22 * k(t, 5, 0, 5.8, 1), 18, 22 * k(t, 5, 0, 5.8, 1), ROT, 1), { dreh: -8 });
  const dx = k(t, 0, 420, 2.4, 150, 5.6, 150, 8.5, -60), dy = 70 + 6 * sin(t * 3);
  o += drohne(dx, dy, 1.3, ROT, t);
  return o; } };

/* Komparativer Vorteil: zwei Inseln tauschen Stoff gegen Fässer */
WS.handel = { dauer: 9, schluss: 4.5, alt: 'Zwei Inseln: Links werden Schafe gehalten und Stoff gemacht, rechts wachsen Trauben für Saft. Ein Boot bringt einen roten Stoffballen hinüber und kommt mit einem roten Fass zurück.', zeichne(t) {
  let o = welle(178, t, 9, 351, 2.4) + welle(194, t + 1, 9, 351, 2) + welle(208, t + 2, 9, 351, 1.6) + insel(58, 172, 1, I) + insel(304, 172, 1, I);
  o += D.schaf(40, 152, { k: .8 }) + erw(0, 92, { y: 150, haar: 'zopf', kleid: 'rock', g: 14, ...(t > 7.6 ? jubel(t) : {}) }).svg;
  o += [282, 300, 318].map(x => linie(`M${x} 150V122`, 2.6) + kreis(x - 4, 124, 4, I) + kreis(x + 3, 120, 4, I)).join('') + erw(0, 262, { y: 150, blick: -1, haar: 'kurz', g: 14, ...(t > 3.4 && t < 4.6 ? jubel(t) : {}) }).svg;
  const bx = k(t, .6, 118, 3.4, 240, 4.6, 240, 7.4, 118), richtung = t < 4 ? 1 : -1;
  o += D.boot(bx, 174, .62 * richtung, I);
  if (t < 4) o += setz(bx - 4, 166, kasten(-10, -10, 20, 10, ROT, 4) + linie('M-6 -10v10M2 -10v10', 1.2, P));
  if (t > 4) o += setz(bx + 4, 166, kasten(-8, -14, 16, 14, ROT, 4) + linie('M-8 -10h16M-8 -4h16', 1.4, P));
  if (t > 3.4 && t < 4.6) o += setz(270, 150, kasten(-10, -10, 20, 10, ROT, 4));
  if (t > 7.4) o += setz(110, 150, kasten(-8, -14, 16, 14, ROT, 4));
  return o; } };

/* Protektionismus: Zoll an der Schranke */
WS.zoll = { dauer: 8.5, schluss: 4.3, alt: 'Ein Lastwagen hält an einer rot-weißen Schranke. Der Fahrer zahlt eine Münze an den Zöllner, die Schranke hebt sich. Das Preisschild auf der Ladung steigt von 10 auf 12 Euro.', zeichne(t) {
  let o = flur();
  const lx = k(t, 0, -80, 2, 172, 4.6, 172, 7, 470);
  const z = erw(0, 274, { blick: -1, haar: 'kurz', av: t < 2.4 ? [150, 170] : t < 3.4 ? [76, 94] : [20, 40], hv: t > 2.4 && t < 3.4 ? 'zu' : 'frei' });
  o += lkw(lx, B, 1, I) + D.preis(lx - 30, B - 58, t < 3.4 ? '10 €' : '12 €', ROT, 1);
  o += schranke(230, k(t, 3.6, 0, 4.4, 80)) + z.svg;
  if (t > 2.5 && t < 3.4) o += muenze(lx + 44 + (z.hand[0] - lx - 44) * ease((t - 2.5) / .7), B - 46 + (z.hand[1] - B + 46) * ease((t - 2.5) / .7), 5);
  return o; } };

/* Wechselkurs: Euro gegen Dollar, dann wird der Euro mehr wert */
WS.wechsel = { dauer: 9, schluss: 8.6, alt: 'Wechselstube: Eine Reisende legt 10 rote Euro-Münzen hin und bekommt 11 Dollarscheine. Dann zeigt die Tafel einen höheren Kurs, und für dieselben 10 Euro gibt es 13 Scheine.', zeichne(t, [k1, n1, k2, n2] = ['1,10', 11, '1,30', 13]) {
  const neu = t > 4.8, u = neu ? t - 4.8 : t; /* beide Durchgänge laufen gleich ab */
  let o = flur() + kasten(180, 20, 160, 40, I, 4) + kasten(185, 25, 150, 30, P, 2) + zahl(260, 47, `1 € = ${neu ? k2 : k1} $`, 18, neu && t < 5.6 ? ROT : I);
  const n = neu ? n2 : n1, g = 15, reise = p => haelt(mensch, { x: 160, y: B, g, kind: false, haar: 'lang', kleid: 'rock', rumpf: k(u, .3, 0, .8, 14, 1.3, 14, 1.7, 0) }, p), bank = p => haelt(mensch, { x: 262, y: B, g, kind: false, blick: -1, haar: 'knoten', kleid: 'kleid' }, p);
  const r = reise(k(u, .3, [184, B - 72], .9, [200, B - 68], 1.3, [200, B - 68], 1.8, [186, B - 74], 2.4, [186, B - 74], 2.9, [200, B - 80], 3.3, [190, B - 80])), b = bank(k(u, 1.7, [238, B - 64], 2.1, [236, B - 66], 2.9, [206, B - 82], 3.1, [206, B - 82], 3.45, [213, B - 68], 4, [236, B - 68]));
  o += r.svg + b.svg + pult2(250, 56, 104);
  /* zehn Münzen: erst zwischen ihren Fingern, dann auf der Theke, dann zieht die Angestellte sie zu sich hinunter */
  const geld = (x, y, a = 1) => setz(x, y, stapel(0, 0, 10, ROT, 7), { k: .8, sicht: a });
  if (u < 1.1) o += geld(r.hand[0] + 7, r.hand[1] + 7); else if (u < 4.2) o += geld(k(u, 3.45, 207, 4, 230), B - 61, 1 - teil(u, 3.95, 4.2));
  /* die Scheine liegen als Fächer in der Hand */
  if (u > 1.9 && (neu || t < 4.6)) o += u < 2.95 ? wsScheine(b.hand, n, -1) : wsScheine(r.hand, n, 1);
  return o; } };
/* nur der erste Kurs: zur Aufgabe mit 1,10 $ */
WS.kurs = { dauer: 4.6, schluss: 4.6, alt: 'Wechselstube: Auf der Tafel steht 1 Euro = 1,10 Dollar. Eine Reisende legt 10 rote Euro-Münzen hin und bekommt 11 Dollarscheine.', zeichne: t => WS.wechsel.zeichne(t) };
WS.abwertung = { dauer: 9, schluss: 8.6, alt: 'Wechselstube: Eine Reisende legt 10 rote Euro-Münzen hin und bekommt 12 Dollarscheine. Dann sinkt der Kurs auf der Tafel von 1,20 auf 1,00 Dollar je Euro, und für dieselben 10 Euro gibt es nur noch 10 Scheine.', zeichne: t => WS.wechsel.zeichne(t, ['1,20', 12, '1,00', 10]) };

/* Zukunftstrends: vier Entwicklungen nacheinander */
WS.zukunft = { dauer: 8, schluss: 7.8, alt: 'Vier Zukunftstrends erscheinen nacheinander: ein sich drehender Globus, ein Roboter am Laptop, ein Windrad mit roten Flügeln und ein alter Mann mit Stock neben einem Kind.', zeichne(t) {
  let o = flur();
  const s = a => Math.min(1, Math.max(0, (t - a) / .5));
  if (t > .3) o += setz(0, 6, globus(60, 120, 34, t * 30, I, P) + linie('M60 154V180M44 184H76', 4) + muenze(60 + 44 * cos(t * 2), 120 + 14 * sin(t * 2), 5), { sicht: s(.3) });
  if (t > 2) o += setz(0, 0, roboter(150, B, .8, I, { arm: 60 + 20 * sin(t * 4) }) + laptop(196, B, .55, I, kasten(-30, -48, 60 * ((t * .7) % 1), 6, ROT, 2)), { sicht: s(2) });
  if (t > 3.8) o += setz(0, 0, windrad(240, B, 104, t * 120, ROT), { sicht: s(3.8) });
  if (t > 5.4) o += setz(0, 0, (a => wsStock(a.hand, B, ROT, -1) + a.svg)(erw(0, 314, { blick: -1, g: 14.5, haar: 'kurz', rumpf: 14, kopf: 8, av: [26, 42], ah: [-34, -12], hv: 'zu' })) + wer(0, 337, { g: 11, haar: 'zopf', kleid: 'rock', blick: -1 }).svg, { sicht: s(5.4) });
  return o; } };

/* ===== WWG: Kapitalmarkt ===== */
WS.kapital = { dauer: 9.5, schluss: 9.2, alt: 'Eine Sparerin bringt rote Münzen zur Bank. Die Bank leiht sie einem Unternehmer, der damit eine Fabrik baut. Später fließen Münzen als Zins zurück, der Stapel der Sparerin wächst.', zeichne(t) {
  let o = flur() + bankhaus(150, B, .85);
  const sp = erw(0, 58, { haar: 'lang', kleid: 'rock', av: t > .6 && t < 2.2 ? [50, 84] : [20, 40] });
  o += sp.svg + stapel(26, B, t < 7.4 ? 2 : 2 + Math.min(2, Math.floor((t - 7.4) / .6)), ROT, 7);
  o += fluss(t, [[sp.hand[0] + 4, sp.hand[1]], [132, B - 22]], ROT, 2, .8, 4.2, .6).repeat(t < 2.4 ? 1 : 0);
  o += fluss(t, [[170, B - 22], [228, B - 48]], ROT, 2, .8, 4.2, 2.6).repeat(t > 2.6 && t < 4.4 ? 1 : 0);
  const un = erw(0, 236, { haar: 'kurz', av: t > 2.8 && t < 4.6 ? [50, 84] : [20, 40] });
  o += un.svg;
  const gr = k(t, 4.4, 0, 6.4, .62);
  if (gr > .02) o += fabrik(316, B, gr, I, t, gr > .6);
  if (t > 6.8 && t < 8.8) o += fluss(t, [[290, B - 20], [176, B - 20], [124, B - 20], [40, B - 16]], ROT, 2, .55, 4, 6.8);
  return o; } };

/* Aktie und Anleihe: Anteil am Unternehmen oder Schuldschein */
WS.aktie = { dauer: 9, schluss: 8.6, alt: 'Links kauft eine Frau ein rotes Stück der Fabrik, eine Aktie. Rechts leiht ein Mann der Fabrik Geld und bekommt einen roten Schuldschein, eine Anleihe. Danach erhalten beide Münzen.', zeichne(t) {
  let o = flur() + fabrik(180, B, .9, I, t);
  const teil = t > 1.6 ? kasten(160, B - 38, 18, 38, ROT, 1) : '';
  o += teil;
  const a = erw(0, 60, { haar: 'knoten', kleid: 'kleid', av: k(t, .2, [20, 40], .6, [70, 92]), hv: 'zu' }), b = erw(0, 306, { blick: -1, haar: 'kurz', av: k(t, 2.5, [20, 40], 3, [70, 92]), hv: 'zu' });
  o += a.svg + b.svg;
  if (t > .6 && t < 1.6) o += muenze(a.hand[0] + (150 - a.hand[0]) * ease(t - .6), a.hand[1], 4.5);
  if (t > 1.6) { const u = ease((t - 1.6) / 1), x = 169 + (a.hand[0] + 6 - 169) * u, y = B - 19 + (a.hand[1] - 5 - B + 19) * u; o += kasten(x - 6, y - 12, 12, 24, ROT, 1); }
  if (t > 3 && t < 4) o += muenze(b.hand[0] + (226 - b.hand[0]) * ease(t - 3), b.hand[1], 4.5);
  if (t > 4) { const u = ease((t - 4) / .8); o += vertrag(226 + (b.hand[0] - 8 - 226) * u, B - 40 + (b.hand[1] - 5 - B + 40) * u, .26, ROT, 1); }
  if (t > 5.6) { o += fluss(t, [[160, B - 50], [a.hand[0] + 6, a.hand[1] - 14]], ROT, 3, .6, 4, 5.6) + fluss(t, [[214, B - 50], [b.hand[0] - 6, b.hand[1] - 14]], ROT, 2, .6, 4, 5.6); }
  return o; } };

/* Streuung: nicht alle Eier in einen Korb */
WS.eier = { dauer: 9, schluss: 8.8, alt: 'Eine Frau trägt alle Eier in einem Korb, stolpert über einen Stein, und alle Eier zerbrechen. Danach zieht ein Mann einen Wagen mit drei Körben über denselben Stein: Nur ein Korb fällt herunter.', zeichne(t) {
  let o = flur() + form([[140, B], [146, B - 9], [158, B - 11], [166, B]], I);
  const eggs = n => [...Array(n)].map((_, i) => ei(-12 + i * 8, -16 - (i % 2) * 5, .7)).join('');
  if (t < 4.4) {
    const x = k(t, 0, 20, 2.2, 132), fall = k(t, 2.2, 0, 2.7, 1);
    o += mensch({ x, y: B, g: 16.5, kind: false, haar: 'zopf', kleid: 'rock', ...(t < 2.2 ? gang(x / 26) : {}), rumpf: 60 * fall, kopf: -20 * fall, av: [60 + 80 * fall, 92 + 60 * fall], hv: t < 2.2 ? 'zu' : 'frei' }).svg;
    if (t < 2.3) o += korb(x + 24, B - 66, .9, I, setz(0, 0, eggs(4)));
    else { const u = k(t, 2.3, 0, 2.8, 1); o += korb(156 + 60 * u, B - 66 + 66 * u, .9, I) + (u < 1 ? setz(156 + 60 * u, B - 80 + 72 * u, eggs(4)) : [0, 1, 2, 3].map(i => ei(190 + i * 16, B - 2, .8, 1)).join('')); }
  } else {
    const x = k(t, 4.4, -40, 6.6, 118, 7, 118, 9, 320), stoss = sprung(t, 6.5, .4);
    o += [0, 1, 2, 3].map(i => ei(190 + i * 16, B - 2, .8, 1)).join('');
    const m = wer(t, [4.4, -40, 6.6, 118, 7, 118, 9, 320], { haar: 'kurz', kind: false, g: 17, av: [-30, -20], hv: 'zu' });
    const wx = x - 66;
    o += setz(wx, B - 14 - 6 * stoss, kasten(-40, -14, 80, 14, I, 2) + korb(-26, -14, .7, I, eggs(3)) + (t < 6.6 ? korb(0, -14, .7, I, eggs(3)) : '') + korb(26, -14, .7, I, eggs(3)), { dreh: -4 * stoss }) + D.rad(wx - 24, B - 8, 8, x / 8, I) + D.rad(wx + 24, B - 8, 8, x / 8, I) + linie(`M${N(wx + 40)} ${B - 20}L${N(m.hand[0])} ${N(m.hand[1])}`, 2.6) + m.svg;
    if (t > 6.6) { const u = k(t, 6.6, 0, 7.1, 1); o += korb(wx + 10 * u + (t > 7 ? 0 : 0), B - 34 + 34 * u, .7, I) + (u >= 1 ? [0, 1].map(i => ei(140 + i * 14, B - 2, .7, 1)).join('') : ''); }
  }
  return o; } };

/* ===== WWG: Institutionen und Spieltheorie ===== */
WS.suche = { dauer: 9, schluss: 8.6, alt: 'Ein Käufer geht von Stand zu Stand und vergleicht die Preisschilder; die rote Uhr über ihm läuft. Am Ende kauft er dort, wo ein rotes Gütesiegel hängt.', zeichne(t) {
  let o = flur();
  /* alle Erwachsenen sind gleich groß und passen aufrecht unter das Dach; der Preis steht vorn an der Theke, er bleibt links daneben stehen */
  const X = [90, 201, 312], vor = -55, g = 13.5, zahlt = k(t, 7.9, [8, 24], 8.3, [22, 70]);
  X.forEach((x, i) => { o += wsBude(x, erw(0, x + 9, { blick: -1, haar: ['knoten', 'kurz', 'lang'][i], kleid: i === 1 ? 'hose' : 'kleid', g, ...(i === 1 ? { av: zahlt } : {}) }).svg, { b: 29, h: 118, th: 42, auf: [-20, -11, -2].map(q => kreis(q, -3.5, 4)).join('') + kreis(-15.5, -9.5, 4) + kreis(-6.5, -9.5, 4), vorn: kasten(-19, -12, 38, 25, P, 2) + zahl(0, 7, ['9 €', '7 €', '8 €'][i], 20, I) }); });
  if (t > 6.4) o += kreis(X[1], B - 131, 12, P) + siegel(X[1], B - 131, 10.5, ROT);
  const Q = [0, -20, 1, X[0] + vor, 2.2, X[0] + vor, 3.4, X[1] + vor, 4.6, X[1] + vor, 5.8, X[2] + vor, 6.6, X[2] + vor, 7.8, X[1] + vor], m = wer(t, Q, { haar: 'kurz', kind: false, g, kopf: t > 7.8 ? 0 : Math.abs(sin(t * 2)) * -10, ...(t > 7.8 ? { av: k(t, 7.8, [8, 18], 8.2, [44, 86]), hv: 'zu' } : {}) });
  if (t > 7.9) o += muenze(m.hand[0] + 5, m.hand[1] - 3, 4.5, ROT);
  o += SCHNITT.umrandet(m.svg, 1.5) + flur() + uhr2(m.kopf[0], m.kopf[1] - 36, 10, t);
  return o; } };

WS.gebraucht = { dauer: 9, schluss: 8.6, alt: 'Ein Verkäufer poliert ein glänzendes Auto. Unter dem Lack, nur für uns sichtbar, sind rote Roststellen. Eine Käuferin zahlt und fährt los; nach kurzer Fahrt qualmt das Auto.', zeichne(t) {
  let o = flur();
  const ax = k(t, 5.4, 200, 7.2, 250);
  o += D.auto(ax, B, I, 1.6);
  o += [[-30, -22], [8, -18], [30, -12]].map(([a, b]) => kreis(ax + a * 1.6, B + b * 1.6, 4.5, ROT)).join('');
  if (t > 7.2) o += rauch(t, ax + 56, B - 40, 5, I, 1.1);
  if (t < 5.4) o += erw(0, 104, { haar: 'kurz', av: t < 2.6 ? [70 + 18 * sin(t * 9), 90] : [20, 40], hv: 'zu' }).svg;
  if (t < 5.4) o += erw(t, [1.6, -40, 3.4, 60, 5.2, 60], { haar: 'lang', kleid: 'rock', av: t > 4 && t < 5 ? [76, 94] : undefined }).svg;
  if (t > 4 && t < 5) o += muenze(76 + 20 * ease(t - 4), B - 74, 5);
  if (t > 7.6) o += erw(0, ax - 40, { blick: -1, haar: 'lang', kleid: 'rock', av: [150, 140], kopf: -10 }).svg;
  return o; } };

/* Werbewettlauf als Dilemma: beide geben mehr aus, die Kundschaft bleibt gleich verteilt */
WS.werbung = { dauer: 9, schluss: 8.6, alt: 'Zwei Eisstände stehen sich gegenüber. Abwechselnd stellen beide ein immer höheres rotes Werbeschild auf und bezahlen dafür, ihre Münzstapel schrumpfen. Die vier Kunden in der Mitte bleiben gleich verteilt.', zeichne(t) {
  let o = flur();
  /* Schilder auf Masten am äußeren Rand der Theke, die Verkäufer stehen innen: kein Kopf wird verdeckt */
  const g = 14;
  const stufe = t0 => 24 + 16 * [0, 1, 2].reduce((s, i) => s + ease(teil(t, t0 + i * 2.2, t0 + i * 2.2 + .5)), 0), h1 = stufe(.8), h2 = stufe(1.9), wb = (x, h) => kasten(x - 2, B - 64 - h, 4, h + 24) + kasten(x - 23, B - 94 - h, 46, 30, ROT, 3) + vieleck([[x - 6, B - 80 - h], [x + 6, B - 80 - h], [x, B - 67 - h]], P) + pf(`M${x - 6.5} ${N(B - 82 - h)}A6.500 6.500 0 0 1 ${x + 6.5} ${N(B - 82 - h)}Z`, P);
  const eis = s => [-8, 2, 12].map(q => vieleck([[s * q - 3.4, -8], [s * q + 3.4, -8], [s * q, 0]], I) + kreis(s * q, -10.5, 4, I)).join('');
  o += erw(0, 76, { haar: 'knoten', kleid: 'kleid', g }).svg + wb(39, h1) + wsTheke(62, { b: 28, auf: eis(-1) });
  o += erw(0, 284, { blick: -1, haar: 'kurz', g }).svg + wb(321, h2) + wsTheke(298, { b: 28, auf: eis(1) });
  o += stapel(110, B, 6 - (h1 - 24) / 16 * 1.5, I, 6) + stapel(250, B, 6 - (h2 - 24) / 16 * 1.5, I, 6);
  o += wer(0, 146, { haar: 'zopf', kleid: 'rock', kind: false, g, blick: -1, kopf: -6 * sin(t * 3) }).svg + wer(0, 168, { haar: 'kurz', kind: false, g, blick: -1 }).svg + wer(0, 192, { haar: 'lang', kleid: 'rock', kind: false, g }).svg + wer(0, 214, { haar: 'locken', kind: false, g, kopf: -6 * sin(t * 3 + 1) }).svg;
  return o; } };
/* ===== Wirtschaft und Recht 12: Scherenschnitt-Szenen (selbst gezeichnet, 23.12.2026) ===== */
const rad2 = (x, y, r, a, f = I) => `<circle cx="${N(x)}" cy="${N(y)}" r="${r}" fill="none" stroke="${f}" stroke-width="3"/>` + [0, 1, 2].map(i => { const b = a + i * PI / 3; return linie(`M${N(x - cos(b) * r)} ${N(y - sin(b) * r)}L${N(x + cos(b) * r)} ${N(y + sin(b) * r)}`, 1.2, f); }).join('');
const fahrrad = (x, y, a = 0, f = ROT, k0 = 1) => setz(x, y, rad2(-22, -13, 13, a) + rad2(22, -13, 13, a) + linie('M-22 -13L-6 -13L-12 -34M-6 -13L14 -32H-12M14 -32L22 -13M14 -32L12 -40h6M-12 -34h-6', 3.4, f), { k: k0 });
const tropfen = (t, n, x0, x1, y0, y1, ohne = () => false) => [...Array(n)].map((_, i) => { const x = x0 + (i * 67 % Math.max(1, x1 - x0)), u = (t * 1.3 + i * .29) % 1, y = y0 + u * (y1 - y0); return ohne(x, y) ? '' : pf(`M${N(x)} ${N(y)}l-3 8q0 4 3 4q3 0 3 -4Z`, P, ` stroke="${ROT}" stroke-width="1.4"`); }).join('');
const fenster = (x, y, w, h, kaputt = 0) => kasten(x, y, w, h, I, 1) + (kaputt ? vieleck([[x + 3, y + 3], [x + w * .4, y + 3], [x + w * .55, y + h * .4], [x + w * .3, y + h * .5]], P) + vieleck([[x + w * .6, y + 3], [x + w - 3, y + 3], [x + w - 3, y + h * .45]], P) + vieleck([[x + 3, y + h * .62], [x + w * .45, y + h * .7], [x + w * .2, y + h - 3], [x + 3, y + h - 3]], P) : kasten(x + 3, y + 3, w - 6, h - 6, P) + kasten(x + w / 2 - 1, y, 2, h, I) + kasten(x, y + h / 2 - 1, w, 2, I));
const kran = (x, h, f = ROT) => kasten(x - 4, B - h, 8, h, f) + kasten(x - 50, B - h - 6, 110, 6, f) + vieleck([[x - 4, B - h - 6], [x, B - h - 24], [x + 4, B - h - 6]], f) + kasten(x - 52, B - h, 14, 12, f);

/* ===== Unternehmen ===== */
WS.stakeholder = { dauer: 8, schluss: 7.6, alt: 'Eine Fabrik in der Mitte. Vier Menschen ziehen an roten Seilen in verschiedene Richtungen: eine Eigentümerin mit einem Beutel voller Münzen, ein Arbeiter mit Mütze, ein Kunde mit Einkaufskorb am Arm und eine Anwohnerin mit Kind. Die Fabrik schwankt.', zeichne(t) {
  const w = 3 * sin(t * 1.7) + 2 * sin(t * 2.9);
  let o = flur() + setz(180, B, fabrik(0, 0, .82, I, t), { dreh: w * .6 });
  const zieh = (x, b, ph, o2) => { const z = 6 * Math.max(0, sin(t * 1.7 + ph)); const pz = (a, c) => { const r = w * .6 * PI / 180; return [180 + a * cos(r) - c * sin(r), B + a * sin(r) + c * cos(r)]; }, q = pz(b > 0 ? -25 : 28, b > 0 ? -42 : -71), m = mensch({ x: x - b * z, y: B, g: 15.5, kind: false, blick: b, rumpf: -10 - z, av: [70, 80], ah: [62, 74], hv: 'zu', hh: 'zu', bv: [14, 4], bh: [-24, -10], ...o2 }), h = m.hand, h2 = m.hand2, s = m.schulter; return linie(`M${N(h2[0])} ${N(h2[1])}L${N(h[0])} ${N(h[1])}L${N(q[0])} ${N(q[1])}`, 2.6, ROT) + (o2.korb ? korb(s[0] + (h[0] - s[0]) * .62, s[1] + (h[1] - s[1]) * .62 + 32, .9, I) : '') + (o2.beutel ? setz(s[0] + (h[0] - s[0]) * .5, s[1] + (h[1] - s[1]) * .5, linie('M-2 0L-6 15M2 0L6 15', 1.8) + [-4.5, 4.5, 0].map((a, i) => muenze(a, i === 2 ? 11 : 13, 4.2, I)).join('') + form([[-7, 14], [7, 14], [11, 25], [9, 34], [0, 37], [-9, 34], [-11, 25]]) + zahl(0, 31, '€', 14, P)) : '') + m.svg + (o2.muetze2 ? m.amKopf(wsMuetze()) : ''); };
  o += zieh(40, 1, 0, { haar: 'knoten', kleid: 'kleid', beutel: 1 });
  o += zieh(92, 1, 1.4, { haar: 'kurz', muetze2: 1 });
  o += zieh(268, -1, 2.2, { haar: 'locken', korb: 1 });
  o += zieh(318, -1, .8, { haar: 'lang', kleid: 'rock' }) + wer(0, 346, { g: 11, haar: 'zopf', kleid: 'rock', blick: -1 }).svg;
  return o; } };

/* Marktformen: viele, wenige, ein Anbieter */
WS.marktformen = { dauer: 7, schluss: 7, alt: 'Drei Felder mit Läden. Links: viele kleine Läden. Mitte: wenige größere Läden. Rechts: ein einziger großer Laden.', zeichne(t) {
  let o = flur() + kasten(122, 16, 2, B - 16) + kasten(236, 16, 2, B - 16);
  const L = (x, y, k0, ab) => { const u = k(t, ab, 0, ab + .4, 1); return u > 0 ? setz(0, 0, D.laden(x, y, k0, ROT), { sicht: u }) : ''; };
  o += [90, 141].map(y => kasten(14, y, 104, 2.5)).join('') + (t > 4.3 ? kasten(153, 141, 54, 2.5) : '');
  [[66, 'viele', 0], [180, 'wenige', 3], [294, 'einer', 5.2]].forEach(([x, s, ab]) => { if (t >= ab) o += zahl(x, 40, s, 18); });
  for (let i = 0; i < 9; i++) o += L(32 + (i % 3) * 34, [90, 141, B][i / 3 | 0], .22, .3 + i * .25);
  for (let i = 0; i < 3; i++) o += L([153, 207, 180][i], [B, B, 141][i], .36, 3.3 + i * .5);
  return o + L(294, B, .68, 5.6); } };

WS.breakeven = { dauer: 9, schluss: 8.8, alt: 'Diagramm: Die schwarze Kostenlinie beginnt bei den Fixkosten und steigt langsam, die rote Erlöslinie beginnt bei null und steigt steiler. Ein Punkt wandert nach rechts; wo sich die Linien schneiden, bei 500 Stück, liegt die Gewinnschwelle.', zeichne(t) {
  const x0 = 50, y0 = 174, X = m => x0 + m / 1000 * 280, Y = v => y0 - v / 20000 * 142;
  let o = achsen(x0, y0, 292, 152) + zahl(x0 + 244, y0 + 16, 'Menge', 11) + zahl(x0 + 14, 18, '€', 13);
  const u = k(t, 0, 0, 2.6, 1), m = k(t, 3, 0, 8, 1000);
  o += linie(`M${x0} ${N(Y(6000))}H${X(1000)}`, 1.4) + zahl(x0 - 22, Y(6000) + 4, 'fix', 10);
  o += kurve([[X(0), Y(6000)], [X(1000), Y(14000)]], u, 4, I) + kurve([[X(0), Y(0)], [X(1000), Y(20000)]], u, 4, ROT);
  if (u >= 1) o += zahl(X(1000) - 27, Y(14000) + 24, 'Kosten', 11) + zahl(X(1000) - 24, Y(20000) - 6, 'Erlös', 11, ROT);
  if (t > 3) {
    const K = 6000 + 8 * m, E = 20 * m; o += linie(`M${N(X(m))} ${y0}V${N(Y(Math.max(K, E)) - 6)}`, 1.4) + punkt(X(m), Y(K), 4, I) + punkt(X(m), Y(E), 4.5, ROT);
    o += `<path d="M${N(X(m))} ${N(Y(K))}V${N(Y(E))}" stroke="${E < K ? I : ROT}" stroke-width="7" opacity=".35"/>`;
    if (m > 480) o += `<circle cx="${N(X(500))}" cy="${N(Y(10000))}" r="9" fill="none" stroke="${ROT}" stroke-width="2.6"/>` + linie(`M${N(X(500))} ${N(Y(10000) + 9)}V${y0}`, 1.4, ROT) + zahl(X(500), y0 + 15, '500', 12, ROT);
  }
  return o; } };

WS.ofen = { dauer: 9.5, schluss: 9.2, alt: 'Ein neuer Backofen kostet so viel wie acht rote Münzen. Jedes Jahr, eine Sonne nach der anderen, bringt er zwei Münzen Überschuss ein. Nach vier Jahren ist der Stapel voll, der Ofen hat sich bezahlt gemacht.', zeichne(t) {
  let o = flur() + kasten(214, B - 92, 92, 92, I, 4) + kasten(226, B - 62, 68, 34, P, 3) + kasten(230, B - 58, 60, 26, ROT, 2) + kasten(222, B - 80, 76, 6, P, 1);
  const jahr = Math.max(0, Math.min(4, Math.floor((t - 1.2) / 1.6) + 1)), m = erw(0, 178, { haar: 'knoten', kleid: 'kleid', av: (t % 1.6) < .8 ? [70, 100] : [30, 60], hv: 'zu' });
  o += m.svg + ((t % 1.6) < .8 ? kasten(m.hand[0] + 2, m.hand[1] - 8, 22, 12, I, 6) : '');
  for (let i = 0; i < 8; i++) { const voll = i < jahr * 2; o += `<rect x="40" y="${B - 8 - i * 9}" width="30" height="7" rx="3" fill="${voll ? ROT : P}" stroke="${voll ? ROT : I}" stroke-width="1.6"/>`; }
  for (let j = 0; j < jahr; j++) o += sonne(110 + j * 36, 36, 8, I);
  if (jahr >= 4 && t > 7.8) o += D.haken(55, B - 92, 2.4, ROT);
  return o; } };

WS.bilanz = { dauer: 8, schluss: 7.6, alt: 'Eine Waage. Links liegt das Vermögen, ein Haus. Rechts liegen Eigenkapital als Münzen und Schulden als roter Schuldschein. Kommt links eine Maschine dazu und rechts ein neuer Kredit, bleibt die Waage im Gleichgewicht.', zeichne(t) {
  const neu = k(t, 3, 0, 4.4, 1), a = 8 * sin(Math.min(1, Math.max(0, (t - 3) / 1.4)) * PI) * .6;
  let o = flur();
  const L = D.haus(-10, 0, 30, 24) + (neu > 0 ? setz(16, 0, kasten(-10, -14 * neu, 20, 14 * neu, I, 2) + kreis(-4, -6 * neu, 3 * neu, P), {}) : '');
  const R = stapel(-12, 0, 4, I, 7) + vertrag(10, -12, .2, ROT, 1) + (neu > 0 ? setz(14, -26, vertrag(0, 0, .18, ROT, 1), { sicht: neu }) : '');
  o += waage(180, B, 120, a, L, R, I, 100);
  return o; } };

/* ===== Konjunktur und Wachstum ===== */
WS.jongleur = { dauer: 9, schluss: 2.5, alt: 'Ein Jongleur hält vier Bälle in der Luft, einer davon rot. Als er nach dem roten greift, fällt ein schwarzer Ball herunter und rollt weg. Er hebt ihn auf und jongliert weiter.', zeichne(t) {
  const fall = t > 3.6 && t < 6.6;
  let o = flur();
  const m = mensch({ x: 170, y: B, g: 17, kind: false, haar: 'locken', rumpf: t > 5.2 && t < 6.4 ? 50 : 0, av: t > 5.2 && t < 6.4 ? [20, 10] : [60 + 20 * sin(t * 6), 120 + 20 * sin(t * 6)], ah: t > 5.2 && t < 6.4 ? [10, 0] : [60 - 20 * sin(t * 6), 120 - 20 * sin(t * 6)] });
  o += m.svg;
  const cx = m.kopf[0] + 14, cy = m.kopf[1] - 34;
  for (let i = 0; i < 4; i++) {
    if (fall && i === 2) { const u = k(t, 3.6, 0, 4.4, 1); const x = cx + 30 + 60 * k(t, 4.4, 0, 5.2, 1) - 60 * k(t, 5.6, 0, 6.2, 1), y = cy + (B - 8 - cy) * u - 14 * sprung(t, 4.4, .5); o += kreis(x, y, 7, I); continue; }
    if (t > 5.2 && t < 6.4) continue;
    const w = t * 2.6 + i * PI / 2; o += kreis(cx + 34 * cos(w), cy + 22 * sin(w) * (sin(w) < 0 ? 1.4 : .6), 7, i === 0 ? ROT : I);
  }
  return o; } };

WS.zyklus = { dauer: 9, schluss: 8.8, alt: 'Diagramm über die Zeit: Eine gestrichelte Linie steigt gleichmäßig, das ist der Trend. Eine rote Wellenlinie schwingt um sie herum auf und ab. Ein kleines Auto fährt die Welle entlang: Aufschwung, Hochkonjunktur, Abschwung, Tiefstand.', zeichne(t) {
  const x0 = 40, y0 = 174, f = x => y0 - 30 - x * .22 - 32 * sin((x - 10) / 72 * PI);
  let o = achsen(x0, y0, 302, 152) + zahl(x0 + 262, y0 + 16, 'Zeit', 11) + zahl(x0 + 26, 20, 'BIP', 11);
  o += `<path d="M${x0} ${y0 - 30}L${x0 + 290} ${N(y0 - 30 - 290 * .22)}" stroke="${I}" stroke-width="1.6" stroke-dasharray="6 5" fill="none"/>`;
  const Q = [...Array(59)].map((_, i) => [x0 + i * 5, f(i * 5)]), u = k(t, 0, 0, 8, 1);
  o += kurve(Q, u, 3.6, ROT);
  const xs = u * 290, a = Math.atan2(f(xs + 1) - f(xs), 1) * 180 / PI;
  o += setz(x0 + xs, f(xs) - 2, D.auto(0, 0, I, .32), { dreh: a });
  return o; } };

WS.arbeit = { dauer: 9, schluss: 8.8, alt: 'Drei Bauarbeiter sitzen ohne Arbeit auf einer Bank. Vom Amt fließen rote Münzen zu einer Baustelle, ein roter Kran erscheint, die Arbeiter stehen auf und eine Brücke wächst Stück für Stück.', zeichne(t) {
  let o = flur() + amt(46, B, .7);
  const auf = t > 4.2;
  if (!auf) o += kasten(118, B - 34, 92, 5, I, 2) + kasten(124, B - 30, 5, 30) + kasten(200, B - 30, 5, 30) + [134, 162, 190].map((x, i) => sitz(x, { g: 13.5, haar: ['kurz', 'locken', 'kurz'][i], huefte: B - 34, kopf: 16, kind: false })).map(m => m.svg).join('');
  if (t > 1.4) o += fluss(t, [[80, B - 50], [150, B - 120], [250, B - 120]], ROT, 3, .5, 4.2, 1.4);
  if (t > 3) o += setz(0, 0, kran(300, 140), { sicht: k(t, 3, 0, 3.6, 1) });
  const n = Math.max(0, Math.min(6, Math.floor((t - 4.6) / .6)));
  o += kasten(214, B - 40, 8, 40) + kasten(346, B - 40, 8, 40) + [...Array(n)].map((_, i) => kasten(222 + i * 21, B - 44, 21, 6, I, 1)).join('');
  if (auf) o += [140, 176, 200].map((x, i) => erw(0, x, { haar: ['kurz', 'locken', 'kurz'][i], g: 15, av: i === 1 ? [70 + 20 * sin(t * 6), 100] : [30, 60], hv: 'zu' }).svg).join('');
  return o; } };

WS.wachstum = { dauer: 9, schluss: 8.8, alt: 'Drei Jahre an einem Brotregal: Im ersten Jahr zehn Brote zu je 1 Euro. Im zweiten Jahr dieselben zehn Brote zu je 1,10 Euro. Im dritten Jahr zwölf Brote zu je 1,10 Euro.', zeichne(t) {
  const j = t < 3 ? 0 : t < 6 ? 1 : 2, n = [10, 10, 12][j], p = ['1 €', '1,10 €', '1,10 €'][j];
  let o = flur() + kasten(30, B - 120, 4, 120) + kasten(244, B - 120, 4, 120) + kasten(30, B - 62, 218, 4) + kasten(30, B - 120, 218, 4);
  for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), c = i % 6; o += kasten(42 + c * 34, B - 82 - r * 58 + 0, 28, 18, ROT, 8); }
  o += D.preis(276, B - 120, p, j === 1 ? ROT : I, 1.1) + [0, 1, 2].map(i => kreis(286 + i * 18, 30, 6, i <= j ? I : P) + `<circle cx="${286 + i * 18}" cy="30" r="6" fill="none" stroke="${I}" stroke-width="1.6"/>`).join('');
  return o; } };

/* ===== Einkommen und soziale Sicherung ===== */
WS.lorenz = { dauer: 8, schluss: 7.8, alt: 'Diagramm: Die Diagonale steht für völlige Gleichverteilung. Die rote Lorenzkurve hängt darunter durch, die Fläche dazwischen wird erst größer und dann wieder kleiner: Je größer sie ist, desto ungleicher ist das Einkommen verteilt.', zeichne(t) {
  const x0 = 110, y0 = 186, S2 = 160, p = k(t, 0, 1, 3, 3, 5, 3, 7, 1.8);
  let o = achsen(x0, y0, S2 + 10, S2 + 6) + zahl(x0 + S2 + 4, y0 + 15, '100 %', 10) + zahl(x0 - 26, y0 - S2 + 4, '100 %', 10) + zahl(x0 + S2 / 2, y0 + 15, 'Haushalte', 10) + zahl(x0 - 36, y0 - S2 / 2, 'Einkommen', 10);
  const Q = [...Array(21)].map((_, i) => [x0 + i / 20 * S2, y0 - Math.pow(i / 20, p) * S2]);
  o += `<path d="M${x0} ${y0}L${x0 + S2} ${y0 - S2}` + Q.slice().reverse().map(q => `L${N(q[0])} ${N(q[1])}`).join('') + `Z" fill="${ROT}" opacity=".3"/>` + linie(`M${x0} ${y0}L${x0 + S2} ${y0 - S2}`, 2, I) + kurve(Q, 1, 3.6, ROT);
  return o; } };

WS.saeulen = { dauer: 9, schluss: 8.8, alt: 'Fünf Säulen wachsen nacheinander aus dem Boden, ein rotes Dach legt sich darauf. Es beginnt zu regnen, eine Familie stellt sich darunter und bleibt trocken.', zeichne(t) {
  let o = flur(), x0 = 100;
  for (let i = 0; i < 5; i++) { const h = 96 * k(t, .3 + i * .5, 0, .8 + i * .5, 1); if (h > 1) o += saeule(x0 + i * 40, B, h, I); }
  const d = k(t, 3.2, -60, 3.9, 0);
  if (t > 3.2) o += setz(0, d, kasten(82, B - 108, 196, 8, I, 1) + vieleck([[74, B - 108], [180, B - 140], [286, B - 108]], ROT));
  if (t > 4.2) o += tropfen(t, 28, 12, 348, 12, B, (x, y) => x > 70 && x < 290 && y > B - 140);
  const fx = k(t, 4.6, -40, 6.4, 150);
  if (t > 4.6) o += erw(t, [4.6, -40, 6.4, 150], { haar: 'kurz', g: 15.5 }).svg + erw(t, [4.6, -70, 6.6, 196], { haar: 'lang', kleid: 'rock', g: 15 }).svg + wer(t, [4.6, -100, 6.8, 224], { haar: 'zopf', kleid: 'rock', g: 12 }).svg;
  return o; } };

WS.generationen = { dauer: 9, schluss: 8.8, alt: 'Vier junge Menschen tragen eine rote Plattform, auf der zwei alte Menschen sitzen. Nach und nach gehen die zwei mittleren Träger weg, und zwei weitere Alte setzen sich dazu. Die übrigen Träger beugen sich unter der Last.', zeichne(t) {
  const last = k(t, 3.4, 0, 3.9, 4, 4.2, 4, 4.7, 10, 5.4, 10, 5.9, 18, 6.4, 18, 7, 27), g = 10.4;
  /* Unterkante der Plattform: alle Hände stemmen genau dagegen, die Köpfe bleiben darunter */
  const pu = B - 98 + last * .24, py = pu - 9;
  let o = flur();
  [[82, 1, 'kurz', 99], [142, 1, 'zopf', 3.4, -40], [218, -1, 'locken', 5.4, 400], [278, -1, 'lang', 99]].forEach(([x0, bl, haar, weg, ziel]) => { const weib = haar === 'zopf' || haar === 'lang', los = teil(t, weg, weg + .35), grund = { g, kind: false, haar, kleid: weib ? 'rock' : 'hose' };
    if (t > weg + .35) { o += wer(t, [weg + .35, x0, weg + 2.2, ziel], grund).svg; return; }
    const o1 = { ...grund, x: x0, y: B, blick: bl, rumpf: last * (1 - los), kopf: -last * .7 * (1 - los), bv: [6 + last * .5, -last * .4], bh: [-6 + last * .5, -last * .55] }, s = mensch(o1).schulter, a1 = armzu(s, [s[0] + bl * (13 + last * .1), pu + 1], g, bl), a2 = armzu(s, [s[0] - bl * (9 + last * .1), pu + 1], g, bl, -.05), v = (a, b) => a.map((q, i) => q + (b[i] - q) * los);
    o += mensch({ ...o1, av: v(a1, [8, 18]), ah: v(a2, [-8, 6]), hv: 'zu', hh: 'zu' }).svg; });
  o += kasten(62, py, 236, 9, ROT, 3) + kasten(84, py - 18, 192, 3.5) + [92, 178, 265].map(x => kasten(x, py - 16, 3.5, 16)).join('');
  [[162, -1, 'kurz', 0], [198, 1, 'knoten', 0], [246, 1, 'kurz', 4.2], [114, -1, 'knoten', 6.4]].forEach(([x, bl, haar, ab], i) => { const da = ab ? teil(t, ab - .1, ab + .4) : 1; if (da <= 0) return;
    const m = sitz(x, { y: py, boden: py, huefte: py - 23, g: 10.5, kind: false, haar, kleid: haar === 'knoten' ? 'kleid' : 'hose', rumpf: 10, kopf: 8, blick: bl, av: [28, 74], ah: [20, 60], hh: 'zu' }); o += setz(0, -10 * (1 - da), wsStock(m.hand, py, I, bl) + m.svg, { sicht: da }); });
  return o; } };

WS.grundeinkommen = { dauer: 7, schluss: 6.6, alt: 'Fünf verschiedene Menschen, eine Arbeiterin, ein Student, ein alter Mann mit Stock, ein Mann mit Hut und eine Mutter, bekommen jeden Monat genau dieselbe rote Münzsumme, ohne Bedingung.', zeichne(t) {
  let o = flur();
  const P5 = [[42, { haar: 'knoten', kleid: 'kleid' }], [105, { haar: 'locken' }], [165, { haar: 'kurz', rumpf: 14, kopf: 8, av: [2, 84], ah: [24, 34], hh: 'zu', stock: 1 }], [231, { haar: 'kurz', hut: 1 }], [294, { haar: 'lang', kleid: 'rock' }]];
  P5.forEach(([x, q], i) => { const m = erw(0, x, { av: [18, 84], ...q, hv: 'frei' }); o += (q.stock ? wsStock(m.hand2) : '') + m.svg + (q.hut ? m.amKopf(wsHut()) : ''); const n = Math.min(4, Math.max(0, Math.floor((t - .8 - i * .15) / .9) + 1)); /* die fallende Münze verschwindet hinter dem Stapel in der Hand */ if (t > .6) o += muenze(m.hand[0] + 7, 18 + ((t * 70 + i * 30) % (m.hand[1] - 30)), 4.5); o += stapel(m.hand[0] + 7, m.hand[1] - 2, n, ROT, 6); });
  o += wer(0, 314, { g: 10, haar: 'zopf', kleid: 'rock', blick: -1 }).svg;
  return o; } };

/* ===== Recht: Technik, Eigentum, Haftung ===== */
WS.gutachten = { dauer: 8.5, schluss: 8.2, alt: 'Eine Juristin sitzt am Tisch über einem dicken Gesetzbuch. Auf der Tafel daneben erscheinen nacheinander ein Fragezeichen, ein Paragrafenzeichen, eine Lupe auf dem Fall und am Ende ein roter Haken.', zeichne(t) {
  let o = flur() + D.tisch(110, 104, 50) + D.stuhl(70);
  const m = sitz(74, { g: 15.5, kind: false, haar: 'knoten', kleid: 'kleid', av: [60, 96], ah: [50, 90], rumpf: 10, kopf: 16 });
  o += m.svg + D.buch(120, B - 50, 1.3, I, { auf: 1 });
  o += kasten(196, 26, 150, 140, I, 4) + kasten(201, 31, 140, 130, P, 2);
  const z = ['?', '§', '', '✓'];
  [0, 1, 2, 3].map(i => { const s = k(t, .8 + i * 1.7, 0, 1.2 + i * 1.7, 1); if (s <= 0) return; const y = 52 + i * 31; o += setz(0, 0, kasten(214, y - 13, 24, 24, i === 3 ? ROT : I, 4) + (i === 2 ? lupe2(224, y - 3, 6, P) : zahl(226, y + 6, z[i], 17, P)) + zeilen(248, y - 6, 80, 2, I, 9), { sicht: s }); });
  return o; } };

WS.fahrrad = { dauer: 10, schluss: 9.6, alt: 'Anna leiht Ben ihr rotes Fahrrad. Ben fährt damit weg und verkauft es an Carl, der nicht weiß, dass es Anna gehört. Carl zahlt Münzen. Dann kommt Anna und verlangt ihr Rad zurück.', zeichne(t) {
  const fahrt = t >= 2.4 && t < 4.6, g = 15.5, x = k(t, 2.4, 116, 4.6, 214), V = { g, kind: false, f: ROT, reifen: I, a: x / 24.8 }, W = veloform(x, V), gr = W.p(...W.griff), sat = W.p(W.huefte[0] - .1, W.huefte[1] - .3), H = q => o => erw(t, q, o);
  const halt = (w, o, v) => haelt(q => erw(t, w, { ...o, ...q }), { g: 17, blick: o.blick || 1 }, v), A = { haar: 'zopf', kleid: 'rock' }, B1 = { haar: 'kurz' }, C = { haar: 'locken', blick: -1 };
  let o = flur();
  if (t < 3.6) o += (t < 1.8 ? halt(72, A, sat) : erw(t, [2.4, 72, 3.6, -40], A)).svg;
  if (t > 7.4) o += erw(t, [7.4, -40, 9, 96], { ...A, av: t > 9 ? [80, 92] : undefined, hv: 'frei' }).svg;
  if (!fahrt) o += (t < 2.4 ? halt([.6, 210, 1.4, 170], { ...B1, blick: -1 }, t > 1.4 ? gr : null) : t < 7 ? halt(x + 6, B1, t < 6.5 ? gr : null) : erw(t, [7, x + 6, 8.6, 400], B1)).svg;
  if (t > 4.8) o += (t < 5.8 ? erw(t, [4.8, 400, 5.8, 282], C) : t < 6.7 ? halt(282, C, [266, B - 78]) : halt(282, C, t > 7 ? gr : null)).svg;
  o += fahrt ? radler(x, { ...V, haar: 'kurz' }).svg : velo(x, V);
  if (t > 5.8 && t < 6.7) o += [0, 1, 2].map(i => { const u = ease((t - 5.9 - i * .15) / .45); return u > 0 && u < 1 ? muenze(264 - 36 * u, B - 78 - 14 * sin(u * PI) + 4 * u, 5) : ''; }).join('');
  return o; } };
WS.ball = { dauer: 8, schluss: 7.6, alt: 'Ein Junge schießt einen Ball gegen ein Haus. Die Fensterscheibe zerspringt in rote Scherben. Der Hausbesitzer kommt heraus und zeigt auf das kaputte Fenster.', zeichne(t) {
  let o = flur() + kasten(220, B - 120, 130, 120, I) + vieleck([[212, B - 120], [285, B - 160], [358, B - 120]], I) + kasten(296, B - 52, 30, 52, P, 1);
  const kap = t > 2.2;
  o += fenster(236, B - 100, 44, 40, kap);
  if (kap && t < 3.6) for (let i = 0; i < 7; i++) { const u = (t - 2.2) / 1.4; o += setz(250 + i * 5 - 20 * u * (i % 3), B - 80 + 90 * u * u + i, vieleck([[0, 0], [5, -2], [2, 5]], ROT), { dreh: u * 300 + i * 40 }); }
  if (kap) o += [0, 1, 2, 3, 4].map(i => vieleck([[226 + i * 9, B], [230 + i * 9, B - 3], [233 + i * 9, B]], ROT)).join('');
  const kick = t > 1 && t < 1.5;
  o += mensch({ x: 92, y: B, g: 15, haar: 'kurz', bv: kick ? [70, 60] : [6, 0], bh: [-10, -6], rumpf: kick ? -10 : 0, av: kick ? [-40, -20] : undefined }).svg;
  const bx = t < 1.3 ? 112 : t < 2.2 ? k(t, 1.3, 112, 2.2, 256) : k(t, 2.2, 256, 3.4, 200), byy = t < 1.3 ? B - 7 : t < 2.2 ? B - 7 - (B - 87) * sin((t - 1.3) / .9 * PI / 2) : B - 80 + (73) * Math.min(1, (t - 2.2) / .8) - 20 * sprung(t, 3, .4);
  o += kreis(bx, byy, 7, I) + linie(`M${N(bx - 7)} ${N(byy)}h14M${N(bx)} ${N(byy - 7)}v14`, 1, P);
  if (t > 4.2) o += erw(t, [4.2, 300, 5.8, 192], { blick: t < 5.8 ? -1 : 1, haar: 'kurz', kind: false, av: t > 6 ? [120, 140] : undefined }).svg;
  return o; } };

WS.hund = { dauer: 8, schluss: 7.6, alt: 'Ein Hund springt unerwartet über einen Gartenzaun und läuft auf den Weg. Eine Radfahrerin weicht aus und stürzt. Der Hundehalter hat im Garten nichts falsch gemacht und kommt erschrocken an den Zaun.', zeichne(t) {
  const G = { g: 14, kind: false, f: ROT, reifen: I }, x = k(t, 0, -60, 2.8, 84), sturz = k(t, 2.7, 0, 3.3, 1), jump = k(t, 2, 0, 2.7, 1), hx = t < 2 ? 282 + 14 * sin(t * 3 - 6) : 282 - 84 * jump, hy = t < 2 ? B : B - 58 * sin(jump * PI);
  let o = flur() + erw(t, [0, 326, 3.4, 326, 4.8, 258], { blick: -1, haar: 'kurz', av: t > 4.8 ? [58, 166] : undefined, ah: t > 4.8 ? [46, 158] : undefined }).svg;
  const zaun = [...Array(7)].map((_, i) => kasten(214 + i * 20, B - 46, 8, 46, I, 2)).join('') + kasten(210, B - 38, 140, 5) + kasten(210, B - 18, 140, 5), hund = D.hund(hx, hy, { blick: -1, ph: t < 2.7 ? t * 2 : null, k: .9 });
  o += jump < .4 ? hund + zaun : zaun + hund;
  if (sturz <= 0) o += radler(x, { ...G, haar: 'lang', a: x / 22.4 }).svg;
  else o += setz(x + 4, B, velo(0, { ...G, y: 0 }), { k: 1, ky: 1 - .76 * sturz }) + mensch({ x: x - 12, y: 0, huefte: B - 54 + 47 * sturz, boden: B, g: 14, kind: false, haar: 'lang', bv: [k(sturz, 0, 60, 1, 112), k(sturz, 0, 0, 1, 34)], bh: [k(sturz, 0, 70, 1, 104), k(sturz, 0, -10, 1, 24)], rumpf: 20 - 42 * sturz, kopf: 18 * sturz, av: [50 - 10 * sturz, 70], ah: [k(sturz, 0, 48, 1, -44), k(sturz, 0, 70, 1, -30)] }).svg;
  return o; } };
/* ===== Wirtschaft und Recht 13: Scherenschnitt-Szenen (selbst gezeichnet, 23.12.2026) ===== */
const toaster = (x, y, k0 = 1, f = I) => setz(x, y, kasten(-20, -26, 40, 26, f, 6) + kasten(-12, -30, 9, 5, f, 1) + kasten(3, -30, 9, 5, f, 1) + kasten(20, -18, 5, 3, f), { k: k0 });
const huhn = (x, y, k0 = 1, f = I) => setz(x, y, form([[12, -14], [6, -2], [-10, -2], [-16, -10], [-12, -18], [0, -16]], f) + kreis(12, -18, 5, f) + vieleck([[16, -19], [21, -17], [16, -15]], f) + vieleck([[10, -23], [12, -27], [14, -23]], ROT) + linie('M0 -2V4M4 -2V4', 1.6, f) + kreis(13, -19, 1, P), { k: k0 });
const schuhe = (x, y, f = I) => pf(`M${x - 14} ${y}v-8q0 -4 4 -4h6q2 4 8 4q6 0 6 6v2Z`, f) + pf(`M${x + 2} ${y}v-8q0 -4 4 -4h6q2 4 8 4q6 0 6 6v2Z`, f);
const kalender = (x, y, n, f = ROT) => kasten(x - 20, y - 22, 40, 44, I, 3) + kasten(x - 16, y - 12, 32, 30, P, 2) + kasten(x - 20, y - 22, 40, 9, f, 3) + zahl(x, y + 12, String(n), 16, I);
const turm2 = (x, k0 = 1, f = I) => setz(x, B, kasten(-22, -150, 44, 150, f) + [...Array(8)].map((_, r) => [-14, 2].map(q => kasten(q, -140 + r * 17, 12, 9, P, 1)).join('')).join('') + kasten(-26, -156, 52, 8, f, 1), { k: k0 });
const zinsrad = (x, y, r, w, f = ROT) => kreis(x, y, r, I) + kreis(x, y, r - 4, P) + [...Array(7)].map((_, i) => { const a = PI * (1 + i / 6); return linie(`M${N(x + cos(a) * (r - 4))} ${N(y + sin(a) * (r - 4))}L${N(x + cos(a) * (r - 10))} ${N(y + sin(a) * (r - 10))}`, 1.6); }).join('') + linie(`M${x} ${y}L${N(x + cos(PI + w) * (r - 8))} ${N(y + sin(PI + w) * (r - 8))}`, 4, f) + kreis(x, y, 4, f);
const schiff = (x, y, k0, f, ladung = ROT) => setz(x, y, pf('M-92 -18H96L80 10H-76Z', f) + kasten(50, -50, 30, 32, f, 2) + kasten(56, -44, 18, 8, P, 1) + [...Array(5)].map((_, i) => kasten(-80 + i * 26, -36, 24, 17, i % 2 ? I : ladung, 1) + kasten(-80 + i * 26, -54, 24, 17, i % 2 ? ladung : I, 1)).join(''), { k: k0, ky: Math.abs(k0) });
const schild = (x, h, inner, f = I) => kasten(x - 2, B - h, 4, h) + setz(x, B - h - 14, kreis(0, 0, 15, f) + inner);

/* ===== Kaufrecht ===== */
WS.kauf = { dauer: 7, schluss: 6.6, alt: 'Im Laden: Der Verkäufer übergibt der Käuferin ein rotes Paket, sie zahlt mit Münzen. Beide haben ihre Pflicht erfüllt.', zeichne(t) {
  let o = flur();
  const v = erw(0, 236, { blick: -1, haar: 'kurz', av: t > 1.2 && t < 2.6 ? [64, 90] : t > 3.6 && t < 4.6 ? [60, 90] : [20, 40], hv: 'zu' });
  const k2 = erw(t, [0, -30, 1.2, 110], { haar: 'lang', kleid: 'rock', av: t > 2 && t < 3 ? [64, 90] : t > 3.2 && t < 4.4 ? [64, 92] : [20, 40], hv: 'zu' });
  o += v.svg + pult2(196, 52, 80) + k2.svg;
  const u = k(t, 1.4, 0, 2.6, 1), px = 210 + (k2.hand[0] + 16 - 210) * u, py = B - 66 + 10 * Math.sin(u * PI) * -1;
  o += t < 2.6 ? D.paket(t < 1.4 ? 214 : px, t < 1.4 ? B - 52 : py, 1, ROT) : t < 5.2 ? D.paket(k2.hand[0] + 12, k2.hand[1] + 6, 1, ROT) : '';
  if (t > 3.2 && t < 4.4) o += [0, 1, 2].map(i => muenze(k2.hand[0] + 14 + (v.hand[0] - k2.hand[0] - 20) * ease((t - 3.2 - i * .12) / .8), k2.hand[1] - 4 - i * 3, 4.5)).join('');
  if (t > 4.4) o += stapel(176, B - 52, 3, ROT, 6);
  if (t > 5.2) o += D.paket(k2.hand[0] + 12, k2.hand[1] + 6, 1, ROT) + D.haken(160, B - 104, 2, ROT);
  return o; } };

WS.toaster = { dauer: 9, schluss: 8.6, alt: 'Ein neuer Toaster qualmt in der Küche, rote Funken sprühen. Die Käuferin bringt ihn in den Laden zurück, der Verkäufer repariert ihn, danach springt Toast heraus.', zeichne(t) {
  let o = flur();
  if (t < 3.4) {
    const m = erw(0, 194, { blick: -1, haar: 'knoten', kleid: 'kleid', av: t > 1.6 ? [130, 150] : [20, 40] });
    o = flur() + D.tisch(110, 92, 48) + toaster(110, B - 48, 1.1) + m.svg;
    if (t > .8) o += rauch(t, 104, B - 82, 5, I, 1) + [0, 1, 2, 3].map(i => { const u = (t * 1.6 + i * .25) % 1; return kreis(98 + 24 * u * (i % 2 ? 1 : -1), B - 82 - 28 * u, 2.4 * (1 - u) + .6, ROT); }).join('');
  } else {
    const v = fuehrt([210, B - 64], 250, { blick: -1, haar: 'kurz', stift: 'meissel', los: t < 5 || t > 7.2 ? 1 : 0, dann: [20, 40] });
    o += (t > 5 && t < 7.2 ? v.svg : erw(0, 250, { blick: -1, haar: 'kurz' }).svg) + pult2(200, 52, 80);
    const k2 = erw(t, [3.4, -30, 4.8, 116], { haar: 'knoten', kleid: 'kleid', av: t < 4.9 ? [60, 92] : [20, 40], hv: 'zu' });
    o += k2.svg + (t < 4.9 ? toaster(k2.hand[0] + 18, k2.hand[1] + 8, .9) : toaster(204, B - 52, .9));
    if (t > 5 && t < 7.2) o += [0, 1].map(i => kreis(214 + 8 * sin(t * 9 + i * 3), B - 72 - 6 * i, 2, ROT)).join('');
    if (t > 7.6) { const h = 14 * sprung(t, 7.6, .7) + (t > 8.3 ? 6 : 0); o += kasten(196, B - 72 - h, 14, 14, I, 3) + D.haken(232, B - 104, 2, ROT); }
  }
  return o; } };

WS.paket = { dauer: 9, schluss: 8.6, alt: 'Ein Paket aus dem Internet kommt an. Die Empfängerin packt es aus, ist unzufrieden und packt es wieder ein. Ein roter Kalender zählt die Tage, am elften Tag bringt sie das Paket zurück zur Post.', zeichne(t) {
  let o = flur() + D.haus(70, B, 80, 74);
  const tag = Math.max(1, Math.min(11, Math.floor((t - 2.6) * 2.1) + 1));
  /* Weg des Pakets: Bote bringt es, Frau stellt es ab, packt es ein, trägt es zur Post */
  const bote = erw(t, [0, 410, 1.4, 250, 2, 250, 3.2, 410], { blick: t < 2 ? -1 : 1, haar: 'kurz', av: k(t, 1.8, [60, 92], 2.1, [8, 22]), hv: 'zu' });
  if (t < 3.2) o += bote.svg;
  const X = k(t, 6.2, 124, 7.9, 246), y0 = 101, pk = t < 1.8 ? [bote.hand[0] - 12, bote.hand[1] + 8] : k(t, 2.1, [186, y0], 2.9, [170, B], 5.4, [170, B], 6.1, [186, y0]).map((v, i) => i ? v : v + X - 124);
  if (t > 7.9) { pk[0] = k(t, 7.9, 308, 8.4, 317); pk[1] = k(t, 7.9, y0, 8.1, y0 - 2, 8.5, B - 70); }
  if (t < 1.8) o += D.paket(...pk, 1.1, I);
  /* zum Abstellen und Aufheben geht sie in die Hocke */
  const hocke = k(t, 2.1, 0, 2.9, 1, 3.5, 0, 4.8, 0, 5.4, 1, 6.1, 0), an2 = k(t, 1.2, 0, 1.7, 1, 2.9, 1, 3.2, 0, 5.1, 0, 5.4, 1), fr0 = { haar: 'lang', kleid: 'rock', blick: 1, starr: 1, hv: 'zu', rumpf: k(t, 2.1, 0, 2.9, 32, 3.4, 8, 4.9, 8, 5.4, 32, 6.1, 0), ...(hocke > .01 ? { bv: [6 + 66 * hocke, -58 * hocke], bh: [-6 + 34 * hocke, -78 * hocke] } : {}), kopf: k(t, 2.8, 0, 3.4, 16, 4.9, 16, 5.6, 0) }, frau = p => erw(t, [0, 124, 6.2, 124, 7.9, 246], p);
  const zg = t < 1.8 ? [174, y0 - 8] : [pk[0] - 12, pk[1] - 8 - 16 * Math.max(0, pk[1] - y0) / (B - y0)], fs = frau(fr0).schulter, greif = armzu(fs, zg, 17), greif2 = armzu(fs, [zg[0] - 2, zg[1] - 1], 17, 1, -.05), ruhe = k(t, 3.2, [14, 30], 3.7, [34, 76], 4.6, [34, 76], 5, [14, 30]);
  const fr = frau({ ...fr0, av: [0, 1].map(i => ruhe[i] + (greif[i] - ruhe[i]) * an2), ah: [0, 1].map(i => [6, 18][i] + (greif2[i] - [6, 18][i]) * an2) });
  o += fr.svg;
  if (t >= 1.8 && (t < 3 || t > 6.2)) o += D.paket(...pk, 1.1, I);
  if (t >= 3 && t <= 6.2) o += D.paket(...pk, 1.1, t < 5.2 ? P : I) + (t < 5.2 ? `<rect x="152" y="${B - 30}" width="36" height="30" fill="none" stroke="${I}" stroke-width="2"/>` + kasten(162, B - 46, 16, 20, I, 3) : '');
  o += kalender(66, 52, tag) + kasten(300, B - 70, 34, 70, ROT, 3) + kasten(306, B - 58, 22, 5, P, 2);
  return o; } };

WS.werk = { dauer: 8, schluss: 7.8, alt: 'Links kürzt eine Schneiderin eine rote Jacke, am Ende hängt die passend gekürzte Jacke an der Puppe. Rechts gibt ein Trainer einer Schülerin eine Tennisstunde, der Ball fliegt hin und her.', zeichne(t) {
  let o = flur() + kasten(178, 14, 4, B - 14);
  const u = k(t, .6, 0, 6, 1);
  o += kasten(100, B - 70, 4, 70) + kasten(88, B - 4, 28, 4) + pf('M86 ' + (B - 120) + 'q16 -10 32 0l-4 50h-24Z', I) + kreis(102, B - 128, 7, I);
  o += pf(`M84 ${B - 122}q18 -8 36 0l6 34l-8 2l-2 ${N(46 - 20 * u)}h-28l-2 ${N(20 * u - 46)}l-8 -2Z`, ROT);
  const nh = fuehrt([84 + 20 * sin(t * 3), B - 100 + 20 * cos(t * 2)], 44, { haar: 'knoten', kleid: 'kleid', stift: 'kreide', auf: I, los: t > 6.2 ? 1 : 0, dann: [20, 40] });
  o += nh.svg;
  if (u >= 1) o += D.haken(146, B - 136, 2, ROT);
  const bx = 266 + 50 * sin(t * 2.4), by = B - 90 - 30 * Math.abs(cos(t * 2.4));
  o += kasten(266, B - 30, 3, 30) + kasten(222, B - 30, 92, 2);
  const sch = (m, f) => { const h = m.hand; return linie(`M${N(h[0])} ${N(h[1])}l${8 * f} -10`, 2.6) + `<ellipse cx="${N(h[0] + 13 * f)}" cy="${N(h[1] - 17)}" rx="6" ry="8" fill="none" stroke="${I}" stroke-width="2.4"/>`; };
  const tr = erw(0, 210, { haar: 'kurz', av: [30 + 30 * Math.max(0, sin(t * 2.4)), 80], hv: 'zu' }), sc2 = erw(0, 326, { blick: -1, haar: 'zopf', kleid: 'rock', g: 15, av: [30 + 30 * Math.max(0, -sin(t * 2.4)), 80], hv: 'zu' });
  o += tr.svg + sch(tr, 1) + sc2.svg + sch(sc2, -1) + kreis(bx, by, 4.5, ROT);
  return o; } };

/* ===== Strafrecht ===== */
WS.diebstahl = { dauer: 8, schluss: 5.2, alt: 'Im Park stellt eine Frau ihre rote Tasche auf die Bank und schaut einem Vogel nach. Ein Mann nimmt die Tasche und geht schnell weg.', zeichne(t) {
  let o = flur() + baum(300, B, 120) + kasten(110, B - 34, 90, 5, I, 2) + kasten(116, B - 30, 5, 30) + kasten(190, B - 30, 5, 30);
  const fr = erw(0, 86, { haar: 'knoten', kleid: 'kleid', kopf: t > 2 ? -26 : 0, blick: t > 2 ? -1 : 1, av: t < 1.4 ? [50, 84] : [20, 40], hv: 'zu' });
  o += fr.svg;
  if (t > 1.6) o += S_vogel(t);
  const dx = k(t, 2.4, 380, 4, 196, 4.6, 196, 6.6, 420), d = erw(t, [2.4, 380, 4, 196, 4.6, 196, 6.6, 420], { haar: 'kurz', blick: t < 4 ? -1 : 1, av: t > 4 && t < 4.6 ? [60, 90] : [40, 70], hv: 'zu' });
  if (t > 2.4 && t < 6.6) o += d.svg;
  const tasche = (x, y) => kasten(x - 13, y - 18, 26, 18, ROT, 4) + linie(`M${x - 7} ${y - 18}q7 -10 14 0`, 2.6, ROT);
  o += t < 1.4 ? tasche(fr.hand[0] + 10, fr.hand[1] + 14) : t < 4.3 ? tasche(170, B - 34) : t < 6.6 ? tasche(d.hand[0] + 10, d.hand[1] + 16) : '';
  return o; } };
const S_vogel = t => vogel(60 - 40 * (t - 1.6), 80 - 30 * (t - 1.6), 9, sin(t * 18));

WS.notwehr = { dauer: 7, schluss: 6.6, alt: 'Ein Mann reißt an der roten Tasche einer Frau. Sie stößt ihn mit beiden Händen weg, er stolpert zurück und lässt los. Sie behält ihre Tasche.', zeichne(t) {
  let o = flur();
  /* die Tasche hängt an ihrer Schulter; er greift sie, zieht, bis sie ihn wegstößt */
  const griff = k(t, 1, 0, 1.4, 1, 3.3, 1, 3.5, 0), zug = griff * (6 + (t > 1.4 && t < 3.3 ? sin((t - 1.4) * 9) * 3 : 0)), stoss = k(t, 3.1, 0, 3.4, 1, 3.8, 1, 4.3, 0), weg = k(t, 3.4, 0, 4.4, 1), g = 17;
  const F = p => erw(t, [0, -20, 1.2, 150], p), fo = { haar: 'lang', kleid: 'rock', starr: 1, blick: 1, rumpf: -8 * griff * (1 - stoss) + 14 * stoss }, fs = F(fo).schulter, mx = 200 + 36 * weg + zug * .4;
  const ta = [fs[0] + 6 + zug * 2.2, B - 72 - zug * .8 + (zug ? 0 : 1.5 * sin(t * 6) * (t < 1.2 ? 1 : 0))];
  const ruhe = k(t, 1, [10, 24], 1.4, [36, 70], 3, [36, 70], 4.4, [36, 70], 5, [30, 66]), brust = [mx - 9, B - 100], a1 = armzu(fs, brust, g), a2 = armzu(fs, [brust[0] - 1, brust[1] + 9], g, 1, -.05), v = (a, b) => a.map((q, i) => q + (b[i] - q) * stoss);
  const fr = F({ ...fo, ...(t > 1 ? { av: v(ruhe, a1), ah: v([16, 40], a2) } : {}), hv: stoss > .5 ? 'frei' : 'zu', hh: stoss > .5 ? 'frei' : 'zu' });
  const mo = { x: mx, y: B, g, kind: false, blick: -1, haar: 'kurz', rumpf: 8 * griff * (1 - stoss) - 14 * stoss, ...(weg > 0 && weg < 1 ? gang(weg * 4) : {}) }, ms = mensch(mo).schulter, hz = armzu(ms, [ta[0] + 13, ta[1] - 2], g, -1), frei = k(t, 3.4, [30, 60], 3.8, [44, 96], 4.6, [10, 24]);
  const m = mensch({ ...mo, av: [0, 1].map(i => (t < 2 ? [8, 18] : frei)[i] * (1 - griff) + hz[i] * griff), ah: k(t, 3.3, [-24, -4], 3.7, [30, 70], 4.6, [-24, -4]), hv: griff > .8 ? 'zu' : 'frei' });
  o += fr.svg + linie(`M${N(fs[0] - 2)} ${N(fs[1] - 3)}L${N(ta[0] - 9)} ${N(ta[1])}M${N(fs[0] + 3)} ${N(fs[1] - 3)}L${N(ta[0] + 9)} ${N(ta[1])}`, 2.2, ROT) + kasten(ta[0] - 13, ta[1] - 2, 26, 19, ROT, 4) + kasten(ta[0] - 3, ta[1] + 3, 6, 4, P, 1) + m.svg + (stoss > 0 ? '' : '');
  return o; } };

WS.urteil = { dauer: 8, schluss: 7.6, alt: 'Gerichtssaal: Ein Richter verkündet das Urteil, der Angeklagte zahlt rote Münzen als Geldstrafe. Zuschauer in der hinteren Reihe sehen zu.', zeichne(t) {
  let o = flur() + kasten(214, B - 16, 130, 16);
  const ri = erw(0, 276, { y: B - 16, blick: -1, haar: 'kurz', av: t > 2 && t < 3.4 ? [120 - 60 * schlag(t - 2, .7), 150 - 50 * schlag(t - 2, .7)] : [40, 80], hv: 'zu' });
  o += ri.svg + pult2(270, 78, 90);
  if (t > 2 && t < 3.4) o += setz(ri.hand[0], ri.hand[1], kasten(-2, -2, 4, 16) + kasten(-9, 12, 18, 9, I, 2));
  o += setz(270, B - 18, waage(0, 0, 40, 0, '', '', ROT, 40), { k: .55 });
  const an = erw(0, 168, { haar: 'locken', kopf: t > 3.4 ? 12 : 0, av: t > 4.2 && t < 5.4 ? [60, 90] : [10, 20] });
  o += an.svg;
  if (t > 4.4) o += fluss(t, [[an.hand[0] + 6, an.hand[1]], [222, B - 60]], ROT, 3, .7, 4.2, 4.4).repeat(t < 5.8 ? 1 : 0) + stapel(232, B - 78, Math.min(4, Math.floor((t - 4.6) / .4)), ROT, 6);
  o += leute(t, [36, 62, 88, 114], i => ({ g: 12.5, blick: 1, kopf: t > 5 ? 10 * sin(t * 2 + i) : 0 }));
  return o; } };

WS.parken = { dauer: 7, schluss: 6.6, alt: 'Ein Auto steht vor einem Halteverbotsschild. Eine Mitarbeiterin des Ordnungsamts klemmt einen roten Zettel hinter den Scheibenwischer. Der Fahrer kommt zurück und findet den Strafzettel.', zeichne(t) {
  let o = flur() + schild(110, 96, linie('M-9 -9L9 9M9 -9L-9 9', 4, P), ROT) + D.auto(200, B, I, 1.3);
  const po = erw(t, [0, 400, 1.6, 286, 3.2, 286, 4.4, 400], { blick: t < 3.2 ? -1 : 1, haar: 'knoten', av: t > 1.8 && t < 3 ? [70, 100] : [20, 40], hv: 'zu' });
  if (t < 4.4) o += po.svg;
  if (t > 2.4) o += setz(242, B - 46, kasten(-6, -9, 14, 12, ROT, 1), { dreh: -10 });
  if (t > 4.4) o += erw(t, [4.4, -40, 6, 150], { haar: 'kurz', av: t > 6.2 ? [110, 130] : undefined }).svg;
  return o; } };

/* Notstand: Hund im heißen Auto, eine Seitenscheibe ist eingeschlagen */
WS.hitzeauto = { dauer: 5, schluss: 5, alt: 'Ein Hund sitzt hechelnd in einem geschlossenen Auto, die Sonne brennt. Dann ist die vordere Seitenscheibe eingeschlagen, Scherben liegen am Boden.', zeichne(t) {
  let o = flur() + sonne(66, 52, 20, ROT, t * .2) + D.auto(196, B, I, 2.3);
  const hund = form([[-24, -28], [-22, -34], [-19, -40], [-13, -40], [-8, -36.5], [-7.5, -34.5], [-12, -34], [-13, -28]]) + kreis(-14.5, -37.6, .7, P) + linie('M-18.5 -38.5Q-21 -35.5 -19.5 -33.5Q-17.5 -34.5 -17.5 -37.5', .6, P) + form([[-10.8, -34.3], [-9, -34.3], [-8.8, -31.5], [-10, -30.8], [-11, -31.8]], ROT);
  o += setz(196, B + Math.sin(t * 9) * .5, hund, { k: 2.3 });
  if (t > 2.4) o += setz(196, B, linie('M8.5 -36.5L0 -39M8.5 -36.5L5 -42M8.5 -36.5L13 -41M8.5 -36.5L18.5 -34M8.5 -36.5L12 -30M8.5 -36.5L5 -30M8.5 -36.5L0 -33', .6) + vieleck([[4.5, -38], [7.5, -38.5], [9, -41], [10, -38], [13.5, -37], [11, -35.5], [11.5, -32.5], [8.5, -34.5], [5.5, -32.5], [6, -35.5]], I), { k: 2.3 });
  if (t > 2.4) o += [[-14, 6, 20], [-2, 9, 70], [10, 5, -30], [22, 9, 140], [33, 6, 200]].map(([x, y, a], i) => { const u = k(t, 2.4 + i * .05, 0, 3.2 + i * .05, 1); return setz(216 + x * (.3 + .7 * u), B - 84 + (84 + y) * u * u, vieleck([[-4, 3], [4, 2], [0, -5]], P) + linie('M-4 3L4 2L0 -5Z', .8), { dreh: a * u }); }).join('');
  return o; } };

/* ===== Geld und Preisniveau ===== */
WS.tausch = { dauer: 9, schluss: 8.6, alt: 'Ein Bauer möchte Schuhe und bietet dem Schuster ein Huhn an. Der Schuster schüttelt den Kopf, er will kein Huhn. Dann zahlt der Bauer mit einer roten Münze und bekommt die Schuhe.', zeichne(t) {
  let o = flur() + D.tisch(260, 80, 50) + (t < 7.4 ? schuhe(254, B - 50) : '');
  const s = erw(0, 306, { blick: -1, haar: 'kurz', kopf: t > 2.2 && t < 3.6 ? 12 * sin(t * 12) * 0 : 0, rumpf: 0, av: t > 6.4 && t < 7.4 ? [60, 92] : [20, 40], hv: 'zu' });
  o += s.svg;
  if (t > 2.2 && t < 3.6) o += linie(`M${s.kopf[0] - 14} ${s.kopf[1] - 20}l-6 -4m0 8l6 -4`, 2, I) + [0, 1].map(i => setz(s.kopf[0] + (i ? 8 : -8) * sin(t * 14), s.kopf[1] - 22, linie('M-3 0h6', 2, I))).join('');
  const b = erw(t, [0, -30, 1.4, 170], { haar: 'locken', av: t > 1.4 && t < 3.6 ? [60, 92] : t > 5 && t < 6.2 ? [60, 92] : [20, 40], hv: 'zu' });
  o += b.svg;
  if (t < 4.2) o += huhn(t < 1.4 ? b.hand[0] + 10 : b.hand[0] + 14, b.hand[1] + 10, 1.1);
  else o += huhn(k(t, 4.2, 130, 5, 70), B, 1, I);
  if (t > 5 && t < 6.2) o += muenze(b.hand[0] + 8 + (220 - b.hand[0]) * ease((t - 5) / 1.2), b.hand[1] - 4, 6);
  if (t > 6.2) o += muenze(232, B - 54, 6) + (t > 7.4 ? schuhe(b.hand[0] + 10, b.hand[1] + 10) : '');
  return o; } };

WS.warenkorb = { dauer: 8, schluss: 7.6, alt: 'Ein Warenkorb mit denselben Dingen, Brot, Milch, Obst und Strom, wird zweimal bezahlt. Im ersten Jahr kostet er 100 Euro, im nächsten Jahr 106 Euro. Die Tafel zeigt den Anstieg in Rot.', zeichne(t) {
  const j2 = t > 4;
  let o = flur() + kasten(190, 30, 150, 70, I, 4) + kasten(195, 35, 140, 60, P, 2) + zahl(265, 62, 'Jahr 1: 100 €', 15) + (j2 ? zahl(265, 86, 'Jahr 2: 106 €', 15, ROT) : '');
  const m = erw(0, 96, { haar: 'zopf', kleid: 'rock', av: [40, 70], hv: 'zu' });
  o += m.svg + korb(m.hand[0] + 22, m.hand[1] + 24, 1.4, I, kasten(-14, -24, 10, 10, P, 2) + kreis(4, -20, 6, ROT) + kasten(-2, -30, 6, 12, P, 1));
  const n = Math.min(4, Math.floor((t % 4) / .7));
  [['Brot', 0], ['Milch', 1], ['Obst', 2], ['Strom', 3]].forEach(([, i]) => { if (i < n) o += D.preis(196 + i * 36, B - 60, j2 ? ['2,12', '1,06', '3,18', '...'][i] : ['2', '1', '3', '...'][i], j2 ? ROT : I, .7); });
  return o; } };

WS.ezb = { dauer: 9, schluss: 8.6, alt: 'Links der Turm der Zentralbank mit einem großen Zinsrad. Bei niedrigem Zins holen sich drei Menschen Kredite bei der Bank, rote Münzen fließen. Dann dreht die Zentralbank den Zeiger hoch, der Geldfluss wird dünn, zwei Menschen gehen wieder.', zeichne(t) {
  const hoch = k(t, 3.6, 0, 4.6, 1);
  let o = flur() + turm2(42, .9) + zinsrad(98, 54, 26, .5 + 1.6 * hoch) + bankhaus(178, B, .8);
  const n = t < 4.6 ? 3 : 1;
  o += fluss(t, [[200, B - 20], [244, B - 20]], ROT, n, .6, 4.2, .6);
  o += erw(0, 254, { blick: -1, haar: 'kurz', av: [50, 84] }).svg;
  o += erw(t, [0, 284, 5, 284, 6.4, 420], { blick: t < 5 ? -1 : 1, haar: 'lang', kleid: 'rock' }).svg + erw(t, [0, 314, 5.4, 314, 6.8, 430], { blick: t < 5.4 ? -1 : 1, haar: 'locken' }).svg;
  return o; } };

WS.geldschoepfung = { dauer: 8, schluss: 7.6, alt: 'Ein Kunde bekommt einen Kredit. Die Bankerin schreibt einen roten Betrag in das Kontobuch des Kunden. Der Tresor im Hintergrund bleibt dabei unverändert voll.', zeichne(t) {
  let o = flur() + kasten(290, B - 92, 58, 92, I, 4) + kreis(319, B - 46, 14, P) + kreis(319, B - 46, 9, I) + stapel(306, B - 8, 3, P, 6) + stapel(332, B - 8, 3, P, 6);
  const wp = strichweg([[176, B - 70], [204, B - 72], [190, B - 62], [212, B - 64]]), u = k(t, 2, 0, 4.2, 1), sp = wp(u).p;
  o += D.tisch(190, 92, 52) + D.buch(190, B - 52, 1.6, I, { auf: 1 });
  o += (t > 2 && t < 4.4 ? fuehrt(sp, 248, { blick: -1, haar: 'knoten', kleid: 'kleid', stift: 'rot' }).svg : erw(0, 248, { blick: -1, haar: 'knoten', kleid: 'kleid' }).svg);
  if (u > 0) o += linie(wp(u).d, 3, ROT);
  o += erw(t, [0, -30, 1.6, 118], { haar: 'kurz', av: t > 5 ? [60, 92] : undefined }).svg;
  if (t > 5) o += kasten(150, B - 98, 24, 15, ROT, 3);
  return o; } };

/* ===== Außenhandel und Währung ===== */
WS.export = { dauer: 8, schluss: 2.6, alt: 'Ein Containerschiff mit roten Containern verlässt den Hafen neben einer Fabrik. Später fließen Münzen aus dem Ausland zurück zur Fabrik.', zeichne(t) {
  let o = welle(178, t, 9, 351, 2.4) + welle(194, t + 1, 9, 351, 2) + welle(208, t + 2, 9, 351, 1.6) + kasten(0, 160, 120, 14) + fabrik(54, 160, .7, I, t);
  const sx = k(t, .6, 190, 5, 420);
  o += schiff(sx, 176, .8, I);
  if (t > 5) o += fluss(t, [[352, 120], [80, 120]], ROT, 4, .5, 4.5, 5);
  return o; } };

WS.devisen = { dauer: 8, schluss: 7.6, alt: 'Am Devisenschalter gibt es rote Euro-Münzen. Immer mehr Menschen stellen sich mit Dollarscheinen an, weil sie Euro kaufen wollen. Mit der Schlange steigt der Kurs auf der Tafel von 1,10 über 1,15 auf 1,20 Dollar je Euro.', zeichne(t) {
  const n = Math.min(4, Math.floor(t / 1.5) + 1), kurs = ['1,10', '1,10', '1,15', '1,20'][n - 1];
  let o = flur() + kasten(196, 14, 150, 38, I, 4) + kasten(201, 19, 140, 28, P, 2) + zahl(271, 40, '1 € = ' + kurs + ' $', 17, n > 2 ? ROT : I);
  o += erw(0, 60, { haar: 'knoten', kleid: 'kleid', av: [30, 60] }).svg + pult2(84, 52, 80) + stapel(70, B - 52, 5, ROT, 7) + stapel(100, B - 52, 4, ROT, 7);
  for (let i = 0; i < n; i++) { const x0 = 150 + i * 46, m = erw(t, [i * 1.5, 420, i * 1.5 + 1.4, x0, 8, x0], { blick: -1, haar: ['kurz', 'lang', 'locken', 'zopf'][i], kleid: i % 2 ? 'rock' : 'hose', g: 16, av: i ? [10, 30] : [40, 80], hv: 'zu' }); o += m.svg + schein(m.hand[0] - (i ? 4 : 10), m.hand[1] + (i ? 4 : -2), .7, I); }
  return o; } };

WS.abkommen = { dauer: 8.5, schluss: 4.2, alt: 'An einer Grenze reichen sich zwei Vertreterinnen über einem roten Vertrag die Hand. Die Schranke hebt sich, Lastwagen fahren in beide Richtungen.', zeichne(t) {
  let o = flur();
  /* die Schranke zeigt nach links vom Tisch weg und hebt sich, ohne jemanden zu verdecken */
  const auf = k(t, 3.4, 0, 4.1, 80), weg2 = 1 - teil(t, 4.6, 5);
  /* beide unterschreiben mit dem Stift in der Hand, dann geben sie sich die Hand; mit ihnen verschwindet der Tisch, damit die Straße frei ist */
  const hy = B - 88, schreibt = t0 => k(t, t0 - .5, 0, t0, 1, t0 + .5, 1, t0 + .9, 0), zug2 = 2 * sin(t * 14), hand = (d, t0) => { const s = schreibt(t0), z = k(t, 2.7, 0, 3.1, 1), r = [180 - d * 24, B - 78], u = [180 - d * (6 - (zug2 + 2) * s * .8), B - 58], g = [180 + d * 1.6, hy]; return r.map((v, i) => v + (u[i] - v) * s + (g[i] - v) * z); };
  const li = haelt(q => erw(0, 134, q), { haar: 'knoten', kleid: 'kleid', g: 16 }, hand(1, 1)), re = haelt(q => erw(0, 226, q), { blick: -1, haar: 'lang', kleid: 'rock', g: 16 }, hand(-1, 2)), stift = (m, d, t0) => schreibt(t0) > .02 ? linie(`M${N(m.hand[0] - d * 5)} ${N(m.hand[1] - 9)}L${N(m.hand[0] + d * 3)} ${N(m.hand[1] + 6)}`, 2.2) : '';
  if (weg2 > 0) o += setz(0, 0, D.tisch(180, 70, 46) + vertrag(180, B - 57, .3, ROT, t > 2.1 ? 2 : t > 1.1 ? 1 : 0) + re.svg + stift(re, -1, 2) + li.svg + stift(li, 1, 1), { sicht: weg2 });
  o += setz(98, B, setz(0, -B, schranke(0, auf)), { k: -.84, ky: .84 });
  /* zwei Lastwagen in Lebensgröße fahren aneinander vorbei und bleiben im Bild */
  if (t > 4.4) o += lkw(k(t, 4.7, 430, 8, 92), B, -1.15, I, I) + lkw(k(t, 4.4, -72, 7.7, 268), B, 1.15, I, ROT);
  return o; } };
/* ===== Wirtschaft und Recht 8–10 und Profilbereiche: Scherenschnitt-Szenen (selbst gezeichnet, 23.12.2026) ===== */
const sterne = (x, y, n, s = 6, f = ROT) => [0, 1, 2, 3, 4].map(i => setz(x + i * s * 2.3, y, stern(0, 0, s, i < n ? f : P) + (i < n ? '' : `<circle r="${N(s * .3)}" fill="${I}"/>`))).join('');
const kugel = (x, y, r, f) => kreis(x, y, r, f);
const waffel = (x, y, f = ROT) => setz(x, y, kasten(-10, -10, 20, 20, f, 3) + linie('M-10 -3H10M-10 4H10M-3 -10V10M4 -10V10', 1.2, P));
const schreiner = (x, t) => mensch({ x, y: B, g: 16.5, kind: false, haar: 'kurz', rumpf: 20, av: [60 + 20 * sin(t * 6), 80], ah: [50, 80], hv: 'zu', hh: 'zu' });
const band = (x0, x1, y, t, f = I) => kasten(x0, y, x1 - x0, 8, f, 4) + [...Array(Math.floor((x1 - x0) / 18))].map((_, i) => kreis(x0 + 9 + i * 18, y + 4, 2.4, P)).join('') + kasten(x0 + 10, y + 8, 5, B - y - 8) + kasten(x1 - 15, y + 8, 5, B - y - 8);
const dose = (x, y, f = ROT) => kasten(x - 6, y - 16, 12, 16, f, 2) + kasten(x - 6, y - 11, 12, 2.4, P);
const tuer = (x, w = 30, h = 60, f = I) => kasten(x - w / 2, B - h, w, h, f, 2);
const muscheln = (x, y, f = I) => [0, 1, 2].map(i => pf(`M${x + i * 12 - 5} ${y}q5 -12 10 0z`, f)).join('');

/* ===== WR 8–10: Einstiege ===== */
WS.wunsch = { dauer: 8, schluss: 7.6, alt: 'Lea zählt ihr Taschengeld. In einer Denkblase erscheinen Kopfhörer und eine Kinokarte. Das Geld reicht nur für eines, die Kinokarte verblasst, sie entscheidet sich für die roten Kopfhörer.', zeichne(t) {
  let o = flur();
  const m = erw(0, 90, { g: 15.5, kind: true, haar: 'zopf', kleid: 'rock', av: [44, 84], hv: 'frei', kopf: 8 });
  o += m.svg + stapel(m.hand[0] + 4, m.hand[1] - 2, 4, ROT, 6);
  const s = k(t, .8, 0, 1.5, 1), weg = k(t, 4.6, 1, 5.6, .15);
  /* Denkblase am Kopf, frei neben Hand und Münzen */
  const denk2 = (x, y, rx, ry, inner, s) => s < .02 ? '' : [[118, 74, 2.4, .1], [128, 71, 3.4, .35], [140, 69, 4.4, .6]].map(q => s > q[3] ? `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${P}" stroke="${I}" stroke-width="2"/>` : '').join('') + setz(x, y, `<ellipse rx="${rx}" ry="${ry}" fill="${P}" stroke="${I}" stroke-width="2.600"/>` + inner, { k: s });
  o += denk2(240, 70, 91, 46, setz(-36, 6, linie('M-14 0V-12A14 14 0 0 1 14 -12V0', 4, ROT) + kasten(-18, -4, 8, 14, ROT, 3) + kasten(10, -4, 8, 14, ROT, 3)) + setz(40, 0, `<g opacity="${N(t > 1.8 ? weg : 0)}">` + kasten(-22, -12, 44, 24, I, 3) + kasten(6, -12, 2, 24, P) + '</g>'), s);
  if (t > 2.8 && t < 4.6) o += zahl(230, 150, '40 € + 15 € > 40 €', 13);
  if (t > 6) o += D.haken(272, 140, 2.2, ROT);
  return o; } };

WS.werbeplakat = { dauer: 8, schluss: 7.6, alt: 'Vor einem großen Werbeplakat mit einem leuchtenden Getränk bleibt ein Junge stehen. Er dreht sich weg und kauft am Marktstand einen roten Apfel aus der Region.', zeichne(t) {
  let o = flur() + kasten(30, 30, 150, 96, I, 4) + kasten(36, 36, 138, 84, P, 2) + kasten(44, 126, 3, B - 126) + kasten(162, 126, 3, B - 126);
  o += setz(122, 113, kasten(-11, -54, 22, 54, I, 5) + kasten(-5.500, -66, 11, 14, I, 3) + strahl(0, -32, 27, 9, 10, I, 2.4, t * .5), {}) + kreis(162, 49, 7.5, ROT);
  o += wsBude(304, erw(0, 311, { blick: -1, haar: 'knoten', kleid: 'kleid', g: 15 }).svg, { b: 34, h: 131, auf: kiste(-15, 0, I, [0, 1, 2].map(i => kreis(-8 + i * 8, -18, 4.5, ROT)).join('')) });
  /* der Junge steht links neben der Flasche auf dem hellen Papier, sein Kopf bleibt frei */
  const m = wer(t, [0, -30, 1.6, 62, 3.6, 62, 5.6, 242], { haar: 'kurz', g: 15.5, ...(t > 1.6 && t < 3.6 ? { kopf: k(t, 1.6, 0, 1.9, -14, 3.3, -14, 3.6, 0) } : {}), ...(t > 5.6 ? { av: k(t, 5.6, [8, 18], 6, [48, 74], 6.4, [48, 74], 7, [44, 100]), hv: 'zu' } : {}) });
  if (t > 6) o += kreis(m.hand[0] + 3, m.hand[1] - 4, 5, ROT);
  o += m.svg;
  return o; } };

WS.sparschwein = { dauer: 8, schluss: 7.6, alt: 'Ein Kind teilt sein Taschengeld auf: Münzen für Ausgaben in eine Dose, rote Münzen in ein Sparschwein. Ein Zettel mit dem Haushaltsplan liegt daneben, am Ende ist das Sparschwein gut gefüllt.', zeichne(t) {
  let o = flur() + D.tisch(200, 130, 48);
  const m = erw(0, 110, { g: 15.5, kind: true, haar: 'locken', av: [60 + 10 * sin(t * 4), 96], hv: 'zu' });
  o += m.svg + blatt(160, B - 62, 34, 22, zeilen(-12, -5, 24, 2, I, 6));
  o += setz(230, B - 48, form([[-22, -4], [-24, -18], [-14, -30], [10, -30], [24, -20], [26, -6], [16, 0], [-14, 0]], ROT) + kasten(-6, -30, 12, 3, P) + kasten(24, -18, 6, 8, ROT, 2) + kreis(14, -20, 1.6, P) + kasten(-14, -2, 5, 6, ROT) + kasten(10, -2, 5, 6, ROT));
  o += kasten(260, B - 66, 22, 18, I, 2);
  const n = Math.floor(t / .9);
  [...Array(Math.min(8, n))].forEach((_, i) => { if (i === Math.min(8, n) - 1) { const u = (t % .9) / .9, ziel = i % 2 ? [230, B - 78] : [271, B - 66]; o += muenze(m.hand[0] + (ziel[0] - m.hand[0]) * u, m.hand[1] - 10 * sin(u * PI) + (ziel[1] - m.hand[1]) * u, 4.5, i % 2 ? ROT : I); } });
  return o; } };

WS.girokonto = { dauer: 8, schluss: 5.4, alt: 'Im Laden hält eine Kundin ihre rote Bankkarte an das Lesegerät auf der Theke. Von der Bank rechts wandern rote Münzen herüber zum Laden.', zeichne(t) {
  let o = flur() + bankhaus(302, B, .86);
  o += erw(0, 214, { blick: -1, haar: 'knoten', kleid: 'kleid', av: [20, 40], g: 15.5 }).svg + pult2(172, 50, 62);
  o += kasten(156, B - 84, 16, 30, I, 2) + kasten(159, B - 81, 10, 7, P, 1);
  const m = erw(t, [0, -30, 1.5, 100], { haar: 'lang', kleid: 'rock', g: 15.5, av: t > 1.7 ? [28, 82] : [20, 40], hv: 'zu' });
  o += m.svg + kasten(m.hand[0] - 1, m.hand[1] - 8, 16, 10, ROT, 1.5) + kasten(m.hand[0] - 1, m.hand[1] - 5.5, 16, 2, P);
  if (t > 2.4) o += fluss(t, [[302, B - 80], [288, B - 146], [240, B - 158], [186, B - 146], [166, B - 92]], ROT, 5, .3, 4.6, 2.4);
  return o; } };

WS.fahrradwerk = { dauer: 8.5, schluss: 8.2, alt: 'Ein Fließband: An drei Stationen arbeiten drei Menschen, jeder macht einen Handgriff. Aus einem Rahmen wird ein Rad mit Laufrädern, dann kommen Sattel und Lenker dazu, und am Ende ist es ein fertiges rotes Fahrrad.', zeichne(t) {
  /* Taktband: Es hält an, wenn an jeder Station ein Rad vor den Händen steht, dann rückt es eine Station weiter */
  const T0 = 2.4, n = Math.floor(t / T0), z = t - n * T0, u = ease(teil(z, 1.4, 2.4)), dran = ease(teil(z, 0, .25)) * (1 - ease(teil(z, 1.1, 1.4))), fort = ease(teil(z, .4, .8));
  /* Räder in der Größe, die zu den Menschen passt; das Band läuft links und rechts aus dem Bild */
  let o = flur(); const S1 = 1.42, yb = B - 42;
  [72, 172, 272].forEach((x, i) => { const r = 2.2 * sin(t * 9 + i) * dran, y = yb - 34 - 14 * (1 - dran); o += haelt(mensch, { x, y: B, g: 14, kind: false, haar: ['kurz', 'knoten', 'locken'][i], kleid: i === 1 ? 'kleid' : 'hose', rumpf: 14, kopf: 10 }, [x + 38 + r, y], [x + 27, y + r]).svg; });
  o += band(-19, 379, yb, t) + [120, 240].map(q => kasten(q - 2.5, yb + 8, 5, B - yb - 8)).join('');
  for (let i = 0; i < 4; i++) { const x = 14 + 100 * (i + u), a = x / 9 / S1, da = [0, fort, 1, 1][i], sl = [0, 0, fort, 1][i], rt = i === 3 ? fort : 0;
    const rahmen = f => linie('M-15 -9L-4 -9L-8 -22M-4 -9L10 -21H-8M10 -21L15 -9', 2.6, f), lenk = f => linie('M10 -21L8 -28H12.500M-8 -22L-8.500 -25M-12 -25.500H-4.500', 2.6, f);
    o += setz(x, yb, (da > 0 ? `<g opacity="${N(da)}">` + rad2(-15, -9, 9, a) + rad2(15, -9, 9, a) + '</g>' : '') + rahmen(I) + (sl > 0 ? `<g opacity="${N(sl)}">${lenk(I)}</g>` : '') + (rt > 0 ? `<g opacity="${N(rt)}">${rahmen(ROT) + lenk(ROT)}</g>` : ''), { k: S1 }); }
  return o; } };

WS.treppe = { dauer: 7, schluss: 6.6, alt: 'Auf drei Stufen stehen Menschen: oben die Geschäftsführerin, darunter zwei Abteilungsleiter, unten vier Mitarbeitende. Rote Linien verbinden, wer wem Aufgaben gibt.', zeichne(t) {
  let o = flur() + kasten(140, B - 64, 80, 64) + kasten(60, B - 32, 240, 32);
  const s = a => Math.min(1, Math.max(0, (t - a) / .5));
  o += setz(0, 0, erw(0, 180, { y: B - 64, haar: 'knoten', kleid: 'kleid', g: 14 }).svg, { sicht: s(.3) });
  if (t > 1.6) o += setz(0, 0, erw(0, 100, { y: B - 32, haar: 'kurz', g: 13.5 }).svg + erw(0, 260, { y: B - 32, blick: -1, haar: 'lang', kleid: 'rock', g: 13.5 }).svg + linie('M180 ' + (B - 100) + 'L100 ' + (B - 70), 2.4, ROT) + linie('M180 ' + (B - 100) + 'L260 ' + (B - 70), 2.4, ROT), { sicht: s(1.6) });
  if (t > 3) o += setz(0, 0, [24, 46, 314, 336].map((x, i) => wer(0, x, { g: 13, haar: ['zopf', 'kurz', 'locken', 'lang'][i], kleid: i % 2 ? 'hose' : 'rock', blick: i < 2 ? 1 : -1 }).svg).join('') + linie(`M100 ${B - 64}L34 ${B - 44}`, 2, ROT) + linie(`M260 ${B - 64}L326 ${B - 44}`, 2, ROT), { sicht: s(3) });
  return o; } };

WS.fertigung = { dauer: 8, schluss: 7.6, alt: 'Links baut ein Schreiner in seiner Werkstatt einen einzelnen roten Stuhl nach Wunsch. Rechts laufen auf einem Band viele gleiche rote Dosen vorbei: Massenfertigung.', zeichne(t) {
  let o = flur() + kasten(178, 14, 4, B - 14);
  const m = schreiner(66, t); o += m.svg + setz(130, B, kasten(-16, -31, 34, 5, ROT, 1) + kasten(-13, -28, 4, 28, ROT) + kasten(12, -28, 4, 28, ROT) + `<g opacity="${N(k(t, 0, .3, 6, 1))}">` + kasten(-17, -78, 4.5, 50, ROT, 2) + '</g>');
  o += band(196, 352, B - 40, t);
  for (let j = 0; j < 9; j++) { const x = 196 + ((t * 30 + j * 18) % 156); o += dose(x, B - 40); }
  return o; } };

WS.foto = { dauer: 8, schluss: 7.6, alt: 'Ein Mädchen fotografiert heimlich ihren Freund, der gerade isst, und stellt das Bild ins Netz. Auf seinem Handy erscheint das Foto mit vielen roten Herzen. Er ist entsetzt.', zeichne(t) {
  let o = flur() + D.tisch(250, 80, 44);
  const a = erw(0, 96, { haar: 'lang', kleid: 'rock', g: 15.5, av: t < 4 ? [80, 100] : [50, 90], hv: 'zu' });
  o += a.svg + D.handy(a.hand[0] + 8, a.hand[1] - 6, .4, I, kasten(-14, -28, 28, 54, P, 1));
  if (t > 1.2 && t < 1.5) o += kasten(0, 0, 360, B, P).replace('/>', ' opacity=".6"/>');
  const b = sitz(276, { g: 15, kind: true, haar: 'kurz', blick: -1, av: t < 4.5 ? [60 + 20 * sin(t * 5), 120] : [80, 100], hv: 'zu', kopf: t > 5.5 ? -12 : 10 });
  o += D.stuhl(286, -1) + b.svg;
  if (t > 4.5) o += D.handy(b.hand[0] - 8, b.hand[1] - 10, .5, I, kasten(-12, -22, 24, 18, I, 1)) + herzen(b.hand[0] - 10, b.hand[1] - 40, t, ROT);
  if (t > 5.5) o += linie(`M${b.kopf[0] - 2} ${b.kopf[1] - 24}v-10M${b.kopf[0] + 8} ${b.kopf[1] - 22}l4 -8`, 2.4, I);
  return o; } };

WS.taschengeld = { dauer: 7, schluss: 6.6, alt: 'Eine Fünfzehnjährige kauft im Buchladen ein Buch und bezahlt mit ihrem eigenen Taschengeld. Die Verkäuferin gibt ihr das rote Buch, der Kauf ist gültig.', zeichne(t) {
  let o = flur() + kasten(260, 40, 90, 6) + kasten(260, 70, 90, 6) + [0, 1, 2, 3, 4, 5].map(i => kasten(266 + i * 14, 48 + (i % 2) * 2, 10, 22 - (i % 2) * 2, I, 1)).join('');
  const v = erw(0, 236, { blick: -1, haar: 'knoten', kleid: 'kleid', av: t > 3 && t < 4.2 ? [64, 90] : [20, 40], hv: 'zu' });
  o += v.svg + pult2(204, 50, 70);
  const m = erw(t, [0, -30, 1.4, 130], { haar: 'zopf', kleid: 'rock', g: 15.5, av: (t > 1.6 && t < 2.8) || t > 4.2 ? [60, 92] : [20, 40], hv: 'zu' });
  o += m.svg;
  if (t > 1.6 && t < 2.8) o += [0, 1].map(i => muenze(m.hand[0] + 8 + 40 * ease((t - 1.6) / 1.2), m.hand[1] - 2 - i * 4, 4.5, I)).join('');
  const bu = (x, y) => kasten(x - 8, y - 12, 16, 22, ROT, 2) + kasten(x - 5, y - 12, 2, 22, P); o += t < 3 ? bu(214, B - 60) : t < 4.2 ? bu(v.hand[0] - 10 - 40 * ease((t - 3) / 1.2), v.hand[1]) : bu(m.hand[0] + 10, m.hand[1]);
  if (t > 5) o += D.haken(160, 60, 2.4, ROT);
  return o; } };

WS.waffelstand = { dauer: 8.5, schluss: 8.2, alt: 'Zwei Jugendliche bauen auf dem Schulfest einen Waffelstand auf. Erste Kunden kommen, rote Waffeln wandern über die Theke, Münzen in die Kasse.', zeichne(t) {
  const auf = k(t, 0, 0, 1.6, 1);
  let o = flur();
  o += erw(0, 250, { blick: -1, haar: 'zopf', kleid: 'rock', g: 15, av: [60 + 20 * sin(t * 5), 96], hv: 'zu' }).svg + erw(0, 290, { blick: -1, haar: 'kurz', g: 15, av: [40, 80] }).svg;
  o += setz(270, 0, stand(0, .9 * auf || .01), { sicht: auf });
  if (t > 1.6) o += [0, 1, 2].map(i => waffel(240 + i * 22, B - 48)).join('') + kasten(304, B - 56, 18, 14, I, 2);
  o += erw(t, [1.8, -30, 3.4, 180, 4.6, 180, 6, -40], { haar: 'lang', kleid: 'rock', av: t > 3.4 && t < 4.6 ? [64, 92] : undefined, hv: 'zu' }).svg + erw(t, [3.6, -40, 5.2, 150, 6.4, 180, 8.5, 180], { haar: 'locken', g: 14 }).svg;
  if (t > 3.6 && t < 4.4) o += muenze(184 + 120 * ease((t - 3.6) / .8), B - 74, 4.5);
  return o; } };

WS.sektoren = { dauer: 8.5, schluss: 8.2, alt: 'Drei Bilder nacheinander: Eine Bäuerin erntet Weizen, in der Fabrik wird daraus Mehl, in der Schule unterrichtet eine Lehrerin. Rohstoff, Herstellung, Dienstleistung.', zeichne(t) {
  let o = flur() + kasten(118, 30, 3, B - 30) + kasten(238, 30, 3, B - 30);
  const s = a => Math.min(1, Math.max(0, (t - a) / .5));
  o += setz(0, 0, [20, 34, 48, 90, 104].map(x => linie(`M${x} ${B}V${B - 40}`, 2) + `<ellipse cx="${x}" cy="${B - 44}" rx="3" ry="7" fill="${ROT}"/>`).join('') + mensch({ x: 70, y: B, g: 13.5, kind: false, haar: 'knoten', kleid: 'rock', rumpf: 40, av: [60, 80], hv: 'zu' }).svg, { sicht: s(.2) });
  if (t > 2.4) o += setz(0, 0, fabrik(180, B, .7, I, t) + kasten(146, B - 22, 14, 22, ROT, 2), { sicht: s(2.4) });
  if (t > 4.8) {
    const l = erw(0, 332, { blick: -1, haar: 'knoten', kleid: 'rock', g: 14, av: [74, 112], hv: 'zu' }), u = wer(0, 262, { haar: 'zopf', kind: true, g: 12, av: [30, 92], hv: 'zu' });
    o += setz(0, 0, kasten(248, 34, 60, 40, I, 2) + D.text(278, 59, 'ABC', 16, P) + l.svg + linie(`M${l.hand[0]} ${l.hand[1]}L298 66`, 3, ROT) + u.svg + kasten(u.hand[0] - 2, u.hand[1] - 12, 4, 16, ROT, 1), { sicht: s(4.8) });
  }
  return o; } };

WS.eisdiele = { dauer: 9, schluss: 8.6, alt: 'Eine Eisdiele an einem gewöhnlichen Tag: zwei Kunden, die Kugel kostet 1 Euro. Die Sonne wird größer, es ist heiß, die Schlange wächst, und das rote Preisschild steigt auf 1,50 Euro.', zeichne(t) {
  const heiss = k(t, 2.4, 0, 4.2, 1);
  let o = flur() + sonne(320, 34, 10 + 8 * heiss, heiss > .5 ? ROT : I, t * .3);
  /* die Verkäuferin steht unter dem Dach hinter der Theke und reicht ein Eis; das rote Preisschild hängt vorn an der Theke */
  const v = erw(0, 66, { haar: 'knoten', kleid: 'kleid', g: 15, av: [56, 92], hv: 'zu' }), [ex, ey] = v.hand;
  o += wsBude(62, v.svg, { b: 38, h: 131, th: 48, auf: [-26, -14].map(q => vieleck([[q - 4, -9], [q + 4, -9], [q, 0]], I) + kreis(q, -12, 5, I)).join(''), vorn: kasten(-33, -15, 66, 31, ROT, 2) + zahl(0, 8, heiss > .6 ? '1,50 €' : '1 €', 22, P) });
  o += vieleck([[ex - 4.5, ey - 9], [ex + 4.5, ey - 9], [ex, ey + 5]], I) + kreis(ex, ey - 13, 5.6, ROT);
  const n = 2 + Math.round(4 * heiss);
  for (let i = 0; i < n; i++) o += wer(t, i < 2 ? 136 + i * 27 : [2.4 + i * .4, 400, 3.6 + i * .4, 136 + i * 27], { g: 13.5, blick: -1, haar: ['kurz', 'zopf', 'locken', 'lang', 'kurz', 'zopf'][i], kleid: i % 2 ? 'rock' : 'hose' }).svg;
  return o; } };

WS.kinokasse = { dauer: 7.5, schluss: 4.1, alt: 'An einer Kinokasse stehen fünf Menschen an, eine Karte kostet 10 Euro. Das rote Preisschild steigt auf 11 Euro, und einer der fünf geht wieder weg.', zeichne(t) {
  let o = flur() + erw(0, 58, { haar: 'knoten', kleid: 'kleid', g: 15, av: [60, 90], hv: 'zu' }).svg;
  o += kasten(20, 40, 92, 24, I, 3) + D.text(66, 57, 'KINO', 15, P) + kasten(24, 64, 5, B - 64) + kasten(103, 64, 5, B - 64) + kasten(20, B - 52, 92, 52, I, 2);
  o += D.preis(66, B - 44, t > 1.8 ? '11 €' : '10 €', ROT, 1 + .15 * sprung(t, 1.8, .6));
  [146, 180, 214, 248].forEach((x, i) => { o += wer(t, x, { g: 13.5, blick: -1, haar: ['kurz', 'zopf', 'locken', 'lang'][i], kleid: i % 2 ? 'rock' : 'hose' }).svg; });
  o += wer(t, [2.8, 282, 6, 400], { g: 13.5, blick: -1, haar: 'kurz' }).svg;
  return o; } };

WS.bewertung = { dauer: 8, schluss: 7.6, alt: 'Ein großes Handy zeigt zwei Angebote mit roten Sternen. Ein Junge vergleicht und wählt das mit vier Sternen. Daneben tippt jemand heimlich fünf Sterne für das eigene Produkt ein.', zeichne(t) {
  let o = flur() + D.handy(180, 100, 2, I, kasten(-15, -30, 30, 58, P, 2));
  o += setz(180, 100, kasten(-12, -26, 24, 10, I, 1) + kasten(-12, -2, 24, 10, I, 1)) + sterne(206, 58, k(t, .5, 0, 2, 4), 7) + sterne(206, 106, k(t, .8, 0, 2.2, 2), 7);
  o += erw(0, 80, { haar: 'kurz', g: 15.5, av: t > 3 && t < 4.6 ? [90, 100] : [30, 60], kopf: -6 }).svg;
  if (t > 4.6) o += D.haken(300, 40, 2, ROT);
  if (t > 5.4) { const m = erw(0, 320, { blick: -1, haar: 'lang', kleid: 'rock', g: 15, av: [60 + 10 * sin(t * 12), 100], hv: 'zu', kopf: 16 }); o += m.svg + D.handy(m.hand[0] - 6, m.hand[1] - 6, .35, I) + sterne(268, 160, 5, 3.5); }
  return o; } };

WS.anker = { dauer: 7, schluss: 6.6, alt: 'Ein Preisschild zeigt 99 Euro. Ein roter Strich streicht den Preis durch, darunter erscheint groß 49 Euro. Eine Kundin greift sofort zu, obwohl die Jacke vorher nie 99 Euro gekostet hat.', zeichne(t) {
  let o = flur() + kasten(190, 40, 4, B - 40) + kasten(170, B - 5, 44, 5, I, 2) + pf('M150 70q14 -10 44 -6q30 -4 44 6l-6 70h-76Z', I);
  o += setz(160, 60, kasten(-40, -26, 80, 70, P, 3) + `<rect x="-40" y="-26" width="80" height="70" rx="3" fill="none" stroke="${I}" stroke-width="2.4"/>` + zahl(0, -2, '99 €', 22, I) + (t > 1.4 ? linie(`M-30 0L${N(-30 + 62 * k(t, 1.4, 0, 2, 1))} ${N(-15 * k(t, 1.4, 0, 2, 1))}`, 3, ROT) : '') + (t > 2.2 ? zahl(0, 34, '49 €', 26, ROT) : ''));
  const m = erw(t, [2.8, 420, 4.2, 290, 7, 290], { blick: -1, haar: 'lang', kleid: 'rock', av: t > 4.6 ? [80, 96] : undefined });
  if (t > 2.8) o += m.svg;
  return o; } };

/* ===== Profilbereich WWG 8 ===== */
WS.kredit = { dauer: 8.5, schluss: 8.2, alt: 'Ein junger Mann möchte bei der Bank einen Kredit. Die Bankerin zögert. Dann tritt seine Mutter hinzu und unterschreibt als Bürgin. Rote Münzen wandern zu ihm.', zeichne(t) {
  let o = flur() + bankhaus(300, B, .7) + D.tisch(200, 70, 46) + vertrag(200, B - 56, .28, ROT, t > 4.6 ? 2 : t > 2.4 ? 1 : 0);
  o += erw(0, 246, { blick: -1, haar: 'knoten', kleid: 'kleid', kopf: t > 1.2 && t < 2.4 ? 10 * sin(t * 10) * 0 + 8 : 0 }).svg;
  o += erw(t, [0, -30, 1.4, 152], { haar: 'kurz', g: 16, av: t > 2.2 && t < 2.8 ? [70, 100] : undefined }).svg;
  if (t > 3.2) o += erw(t, [3.2, -40, 4.4, 118], { haar: 'lang', kleid: 'rock', av: t > 4.4 && t < 5 ? [70, 100] : undefined }).svg;
  if (t > 5.6) o += fluss(t, [[230, B - 70], [166, B - 74]], ROT, 3, .7, 4.5, 5.6);
  return o; } };

WS.baustelle = { dauer: 8, schluss: 7.6, alt: 'Links wird ein rotes Haus gebaut: Arbeiter und Material kommen zur Baustelle, weil das Haus nicht wandern kann; ein Kran setzt das Dach auf. Rechts sitzt eine Gruppe an einem Tisch und baut gemeinsam ein Gerät zusammen: Inselfertigung.', zeichne(t) {
  let o = flur() + kasten(188, 14, 4, B - 14);
  /* der Kran steht neben dem Haus, sein Ausleger reicht darüber: Das Dach hängt am Seil und senkt sich auf die fertige Mauer */
  const h = k(t, .3, 0, 4.8, 1), dach = k(t, 4.6, -36, 6, 0), seil = t < 6.3 ? B - 112 + dach : k(t, 6.3, B - 112, 7.1, 52);
  o += kasten(30, B - 80 * h, 90, 80 * h, ROT) + kasten(146, 34, 8, B - 34) + kasten(56, 28, 122, 6) + vieleck([[145, 28], [150, 12], [155, 28]], I) + linie('M150 14L62 29M150 14L172 29', 1.3) + kasten(163, 34, 15, 13) + kasten(70, 33, 10, 4) + linie(`M75 36V${N(seil)}`, 1.6) + kreis(75, seil, 2.6) + setz(0, dach, vieleck([[24, B - 80], [75, B - 112], [126, B - 80]], ROT));
  /* der Arbeiter bringt rote Steine und setzt sie auf die Mauer */
  const ab = k(t, 2.1, 0, 2.7, 1), arb = wer(t, [0, -40, 2, 62, 3, 62, 5, -40], { haar: 'kurz', kind: false, g: 13, av: k(t, 2.1, [52, 88], 2.7, [30, 60], 3, [10, 24]), hv: 'zu', rumpf: 10 * sin(ab * PI), ...(t > 3 ? { av: undefined, hv: undefined } : {}) });
  o += arb.svg + (t < 2.8 ? kasten(arb.hand[0] - 3, arb.hand[1] - 2, 20, 7, ROT, 1) + kasten(arb.hand[0], arb.hand[1] - 9, 16, 6, ROT, 1) : '');
  /* hinter dem Tisch steht die dritte, davor sitzen zwei auf Stühlen; alle Hände sind am roten Gerät */
  const TX = 268, py = B - 50, ruck = i => 2 * sin(t * 5 + i);
  o += haelt(mensch, { x: TX - 9, y: B, haar: 'knoten', kleid: 'kleid', kind: false, g: 13, rumpf: 14, kopf: 12 }, [TX + 13, py - 14 + ruck(2)], [TX + 7, py - 15]).svg + D.stuhl(TX - 54, 1) + D.stuhl(TX + 54, -1) + D.tisch(TX, 78, 50) + kasten(TX - 14, py - 13, 28, 13, ROT, 3) + kreis(TX - 6, py - 6.5, 2.6, P) + kasten(TX + 1, py - 8, 9, 3, P);
  [-1, 1].forEach((s, i) => { const h = [TX + s * 17, py - 7 + ruck(i)]; o += haelt(wsSitz, { x: TX + s * 50, g: 13, kind: false, haar: i ? 'lang' : 'kurz', blick: -s, rumpf: 12, kopf: 6, huefte: B - 37 }, h, [TX + s * 24, py - 3]).svg; });
  return o; } };

WS.guerilla = { dauer: 8, schluss: 7.6, alt: 'Auf dem Gehweg sind große rote Fußspuren aufgemalt. Passanten bleiben stehen, folgen der Spur neugierig und landen vor einem kleinen Laden.', zeichne(t) {
  let o = flur() + D.laden(306, B, .85, I);
  for (let i = 0; i < 8; i++) { const x = 30 + i * 30; if (t > i * .3) o += setz(x, B + 6 + (i % 2) * 6, `<ellipse rx="7" ry="3.4" fill="${ROT}"/>`); }
  o += erw(t, [1.4, -30, 3, 60, 3.8, 60, 6.4, 248], { haar: 'lang', kleid: 'rock', kopf: t > 3 && t < 3.8 ? 24 : 6 }).svg + erw(t, [2.6, -40, 4.2, 30, 4.8, 30, 7.4, 214], { haar: 'kurz', kopf: t > 4.2 && t < 4.8 ? 24 : 6 }).svg;
  return o; } };

WS.jugendschutz = { dauer: 8.5, schluss: 8.2, alt: 'Vor einem Club zeigt eine große Uhr kurz vor Mitternacht. Ein Fünfzehnjähriger ohne Begleitung wird am Eingang freundlich abgewiesen, eine Erwachsene darf hinein.', zeichne(t) {
  let o = flur() + kasten(220, 40, 130, B - 40, I) + tuer(276, 34, 64, P) + D.uhr(150, 60, 26, 11.9, 0, I);
  o += erw(0, 204, { blick: -1, haar: 'kurz', g: 17, av: t > 2.4 && t < 4.4 ? [80, 96] : [30, 60] }).svg;
  o += wer(t, [0, -30, 2, 160, 4.4, 160, 6, -40], { haar: 'locken', g: 14.5, blick: t < 4.4 ? 1 : -1 }).svg;
  o += erw(t, [4.2, -40, 6.6, 276, 8.5, 276], { haar: 'lang', kleid: 'rock', g: 16.5 }).svg;
  if (t > 2.4 && t < 4.4) o += verbot(182, 112, 12, ROT, 4);
  return o; } };

WS.zeitung = { dauer: 8, schluss: 7.6, alt: 'Ein Dreizehnjähriger trägt am Nachmittag Zeitungen aus. Die Uhr zeigt 16 Uhr. Er wirft rote Zeitungen in Briefkästen, danach macht er seine Hausaufgaben.', zeichne(t) {
  let o = flur() + D.uhr(320, 40, 18, 4, 0, I) + [90, 180, 270].map(x => kasten(x - 2, B - 54, 4, 54) + kasten(x - 12, B - 70, 24, 18, I, 3) + kasten(x - 8, B - 64, 16, 3, P)).join('');
  const x = k(t, 0, -20, 6, 320), m = wer(t, [0, -20, 6, 320], { haar: 'kurz', g: 14.5, av: [50, 84], hv: 'zu' });
  o += m.svg + setz(m.ruecken[0] - 8, m.ruecken[1] + 14, kasten(-10, -14, 20, 22, I, 3));
  [90, 180, 270].forEach(px => { if (x > px - 10) o += kasten(px - 6, B - 76, 12, 8, ROT, 1); });
  return o; } };

/* ===== Profilbereich WWG 10 ===== */
WS.innovation = { dauer: 8.5, schluss: 8.2, alt: 'Eine Pferdekutsche fährt gemächlich vorbei. Dann rollt ein rotes Auto heran und überholt. Der Kutscher bleibt verdutzt stehen: Eine Neuerung verdrängt das Alte.', zeichne(t) {
  let o = flur();
  const kx = k(t, 0, -120, 4, 63, 8.5, 73);
  /* Kutscher auf dem Bock: Füße auf dem Trittbrett, beide Hände an den Zügeln */
  const m = haelt(mensch, { x: kx - 14, y: 0, huefte: B - 59.5, boden: B - 32, g: 10.5, kind: false, haar: 'kurz', bv: [78, 6], bh: [78, 6], rumpf: 4, kopf: t > 5.4 ? -16 : 0 }, [kx + 6, B - 75], [kx + 4, B - 74]);
  o += D.pferd(kx + 88, B, { ph: t < 4 ? t * 1.3 : null, k: .9, hals: 14 }) + linie(`M${N(kx + 10)} ${B - 27}L${N(kx + 118)} ${B - 50}`, 2.8) + m.svg + linie(`M${N(m.hand[0])} ${N(m.hand[1])}Q${N(kx + 78)} ${B - 62} ${N(kx + 145)} ${B - 68}`, 1.4)
    + setz(kx, B, kasten(-56, -55, 54, 30, I, 3) + kasten(-56, -31, 72, 5, I, 1) + linie('M15 -28l6 -8', 3.6) + rad2(-40, -17, 17, kx / 17) + rad2(4, -14, 14, kx / 14));
  if (t > 3) o += D.auto(k(t, 3, -80, 5.8, 292), B, ROT, 1.35);
  return o; } };
WS.diagramm = { dauer: 8, schluss: 7.6, alt: 'Zwei Säulen: 100 und 104. Zuerst beginnt die Achse bei null, die Säulen sind fast gleich hoch. Dann wird die Achse unten abgeschnitten und beginnt bei 98: Jetzt wirkt die rote Säule dreimal so hoch.', zeichne(t) {
  const cut = k(t, 3, 0, 4.4, 1), y0 = 180, H0 = 140, lo = 98 * cut, h = v => (v - lo) / (106 - lo) * H0;
  let o = achsen(60, y0, 260, 160) + zahl(48, y0 + 4, cut > .5 ? '98' : '0', 11) + (cut > .5 ? linie(`M54 ${y0 - 14}l12 -4M54 ${y0 - 8}l12 -4`, 2) : '');
  o += kasten(120, y0 - h(100), 50, h(100), I, 2) + kasten(220, y0 - h(104), 50, h(104), ROT, 2) + zahl(145, y0 - h(100) - 8, '100', 13) + zahl(245, y0 - h(104) - 8, '104', 13, ROT);
  return o; } };

WS.lobby = { dauer: 8, schluss: 7.6, alt: 'Eine Abgeordnete sitzt mit einem Gesetzentwurf am Schreibtisch. Nacheinander kommen Vertreter verschiedener Verbände und reden auf sie ein, einer mit einer roten Mappe. Am Ende schreibt sie eine Änderung hinein.', zeichne(t) {
  let o = flur() + D.tisch(140, 100, 50) + D.stuhl(110) + blatt(150, B - 60, 40, 14, zeilen(-14, -3, 28, 1, I, 6));
  const a = sitz(114, { g: 15, kind: false, haar: 'knoten', kleid: 'kleid', av: t > 6 ? [70, 100] : [40, 80], hv: 'zu', kopf: t < 6 ? -6 : 14 });
  o += a.svg;
  const v1 = erw(t, [0, 420, 1.4, 230, 3, 230, 4, 420], { blick: -1, haar: 'kurz', av: t > 1.4 && t < 3 ? [70 + 20 * sin(t * 8), 100] : [50, 84], hv: 'zu' });
  if (t < 4) o += v1.svg + mappe(v1.hand[0] - 10, v1.hand[1], .5, ROT);
  const v2 = erw(t, [3.4, 420, 4.6, 240, 5.8, 240, 7, 420], { blick: -1, haar: 'lang', kleid: 'rock', av: t > 4.6 && t < 5.8 ? [70 + 20 * sin(t * 8), 100] : [40, 70] });
  if (t > 3.4 && t < 7) o += v2.svg;
  if (t > 6.2) o += linie(`M136 ${B - 62}h${N(20 * k(t, 6.2, 0, 7, 1))}`, 2, ROT);
  return o; } };

WS.grenznutzen = { dauer: 9, schluss: 8.6, alt: 'Ein Kind isst an einem heißen Tag Eis: Die erste Kugel macht riesige Freude, viele rote Herzen. Bei der zweiten sind es weniger, bei der dritten kaum noch eines.', zeichne(t) {
  const n = Math.min(3, Math.floor(t / 2.8) + 1), u = (t % 2.8) / 2.8;
  let o = flur() + sonne(320, 34, 12, I, t * .3);
  const m = erw(0, 130, { g: 15.5, kind: true, haar: 'zopf', kleid: 'rock', av: [80 + 20 * sin(u * PI), 130], hv: 'zu', kopf: -6 });
  o += m.svg + setz(m.hand[0] + 4, m.hand[1] - 4, vieleck([[-6, -4], [6, -4], [0, 16]], I) + kreis(0, -9, 7, ROT));
  const herz = [4, 2, 1][n - 1];
  for (let i = 0; i < herz; i++) { const v = (u * 1.2 + i / herz) % 1; o += D.herz(m.kopf[0] + 24 + 12 * sin(v * 5 + i), m.kopf[1] - 20 - 40 * v, 7 * (1 - v * .5), ROT); }
  o += [0, 1, 2].map(i => kreis(240 + i * 28, 40, 9, i < n ? ROT : P) + `<circle cx="${240 + i * 28}" cy="40" r="9" fill="none" stroke="${I}" stroke-width="2"/>`).join('');
  return o; } };

WS.verlust = { dauer: 9, schluss: 8.6, alt: 'Ein Junge findet 10 Euro auf der Straße und hüpft ein wenig vor Freude. Später verliert er 10 Euro aus der Tasche und lässt den Kopf tief hängen: Der Verlust schmerzt mehr, als der Fund gefreut hat.', zeichne(t) {
  let o = flur();
  const fund = t < 4.4;
  const x = k(t, 0, 40, 1.4, 140, 4.4, 140, 5.6, 220);
  const hop = fund && t > 1.8 && t < 3 ? 6 * Math.abs(sin((t - 1.8) * 6)) : 0;
  const m = wer(t, [0, 40, 1.4, 140, 4.4, 140, 5.6, 220], { y: B - hop, haar: 'kurz', g: 15.5, rumpf: fund ? (t > 1.4 && t < 1.8 ? 40 : 0) : t > 6 ? 30 : 0, kopf: !fund && t > 6 ? 30 : 0, av: fund && t > 1.8 ? [60, 92] : undefined, hv: 'zu' });
  o += m.svg;
  if (t < 1.6) o += schein(160, B - 4, .8, ROT, -10); else if (fund) o += schein(m.hand[0] + 8, m.hand[1] - 4, .7, ROT);
  if (!fund) { const u = k(t, 5, 0, 5.8, 1); o += schein(m.hand[0] - 10 - 30 * u, m.hand[1] + 20 * u + 30 * u * u, .7, ROT, 40 * u); }
  if (!fund && t > 6.2) o += [0, 1, 2].map(i => linie(`M${N(m.kopf[0] - 10 + i * 10)} ${N(m.kopf[1] - 30)}q3 6 0 12`, 2, I)).join('');
  return o; } };

WS.nudge = { dauer: 8, schluss: 7.6, alt: 'In der Mensa liegen rote Äpfel vorn auf Augenhöhe, Süßigkeiten hinten im obersten Regal. Drei Schüler gehen vorbei und greifen ganz von selbst zum Obst.', zeichne(t) {
  let o = flur() + kasten(120, B - 52, 200, 8, I, 2) + kasten(130, B - 44, 6, 44) + kasten(304, B - 44, 6, 44) + kasten(150, 34, 150, 4) + [0, 1, 2, 3].map(i => kasten(160 + i * 34, 22, 20, 12, I, 2)).join('');
  o += [0, 1, 2, 3, 4, 5].map(i => kreis(150 + i * 26, B - 60, 7, ROT)).join('');
  for (let j = 0; j < 3; j++) { const t0 = j * 2.2, m = wer(t, [t0, -30, t0 + 1.8, 180 + j * 40, t0 + 2.6, 180 + j * 40, t0 + 4.4, 420], { haar: ['kurz', 'zopf', 'locken'][j], kleid: j === 1 ? 'rock' : 'hose', g: 14.5, av: t > t0 + 1.8 && t < t0 + 2.6 ? [70, 100] : [40, 70], hv: 'zu' }); if (t > t0 && t < t0 + 4.4) o += m.svg + (t > t0 + 2.2 ? kreis(m.hand[0] + 6, m.hand[1] - 2, 6, ROT) : ''); }
  return o; } };

/* ===== Profilbereich WWG 11 ===== */
WS.instanzen = { dauer: 8, schluss: 7.6, alt: 'Eine Treppe mit vier Stufen: Amtsgericht, Landgericht, Oberlandesgericht, Bundesgerichtshof. Eine Frau mit einer roten Akte beginnt beim Landgericht und steigt nach jedem Urteil eine Stufe höher.', zeichne(t) {
  let o = flur();
  [0, 1, 2, 3].forEach(i => { o += kasten(40 + i * 70, B - 22 * (i + 1), 300 - i * 70, 22, I) + D.text(N(74 + i * 70), N(B - 22 * i - 7), ['AG', 'LG', 'OLG', 'BGH'][i], 11, P); });
  const st = Math.min(3, 1 + Math.floor(t / 2.4)), x = 60 + st * 70 + (st < 3 ? 20 * k(t % 2.4, 1.8, 0, 2.4, 1) : 0), m = erw(0, x, { y: B - 22 * st - 22, haar: 'lang', kleid: 'rock', g: 11.5, av: [60, 92], hv: 'zu' });
  o += m.svg + kasten(m.hand[0] + 2, m.hand[1] - 8, 12, 16, ROT, 2);
  return o; } };

WS.lebenszyklus = { dauer: 8, schluss: 7.8, alt: 'Diagramm über die Zeit: Die rote Absatzkurve eines Produkts steigt langsam bei der Einführung, dann schnell, flacht in der Reife ab und fällt am Ende wieder.', zeichne(t) {
  const x0 = 46, y0 = 174, f = x => y0 - 140 * Math.exp(-Math.pow((x - 170) / 80, 2)) - 4;
  let o = achsen(x0, y0, 296, 152) + zahl(x0 + 246, y0 + 28, 'Zeit', 11) + zahl(x0 + 34, 20, 'Absatz', 11);
  const Q = [...Array(59)].map((_, i) => [x0 + i * 5, f(i * 5)]);
  o += kurve(Q, k(t, 0, 0, 6.5, 1), 4, ROT);
  [[40, 'Einführung'], [110, 'Wachstum'], [175, 'Reife'], [250, 'Rückgang']].forEach(([x, s], i) => { if (t > 1 + i * 1.5) o += zahl(x0 + x, y0 + 14, s, 10); });
  return o; } };

WS.portfolio = { dauer: 9, schluss: 8.6, alt: 'Ein Eisverkäufer und ein Schirmverkäufer stehen nebeneinander. Bei Sonne verkauft der eine viel, bei Regen der andere. Wer an beiden beteiligt ist, hat immer Einnahmen: Ein roter Münzstapel wächst gleichmäßig.', zeichne(t) {
  const regen = Math.floor(t / 2.2) % 2 === 1;
  let o = flur() + (regen ? wolke(120, 40, 1.3) + wolke(220, 34, 1.1) + tropfen(t, 20, 20, 340, 50, B) : sonne(300, 40, 16, I, t * .3));
  o += erw(0, 80, { haar: 'kurz', g: 15, av: regen ? [20, 40] : [60, 92], hv: 'zu' }).svg + stand(70, .7) + (() => { const F = q => erw(0, 222, { blick: -1, haar: 'lang', kleid: 'rock', g: 15, av: [20, 40], hv: 'zu', ...q }); return regen ? F({ av: armzu(F({}).schulter, [211, 116], 15, -1) }) : F({}); })().svg;
  if (regen) o += pf('M182 80Q211 44 240 80Z', I) + linie('M211 62V124', 2.4);
  o += stapel(330, B, Math.min(9, Math.floor(t / .9) + 1), ROT, 8) + stapel(130, B, regen ? 1 : 4, I, 6) + stapel(262, B, regen ? 4 : 1, I, 6);
  return o; } };

WS.rating = { dauer: 8, schluss: 7.6, alt: 'Eine Prüferin geht mit einer Lupe an drei Firmengebäuden vorbei und hängt Schilder auf: AAA, BB und C. Das schwache C ist rot.', zeichne(t) {
  let o = flur();
  [[70, 'AAA', .8], [180, 'BB', .62], [290, 'C', .5]].forEach(([x, s, k0], i) => { o += amt(x, B, k0); if (t > 1.6 + i * 2) o += kasten(x - 19, B - 98, 3, 98 - 74 * k0) + kasten(x + 16, B - 98, 3, 98 - 74 * k0) + kasten(x - 22, B - 118, 44, 22, i === 2 ? ROT : I, 3) + zahl(x, B - 101, s, 15, P); });
  const m = erw(t, [0, -30, 1.4, 120, 3.4, 230, 5.3, 333], { haar: 'knoten', kleid: 'kleid', g: 15, av: k(t, 5.2, [80, 100], 5.7, [30, 62]), hv: 'zu', blick: t > 5.3 ? -1 : 1 });
  m.hand; o += SCHNITT.umrandet(m.svg, 1.6) + flur() + wsLupe(m.hand, k(t, 5.2, 48, 5.7, 20), 8, I, t > 5.35 ? -1 : 1);
  return o; } };

WS.ultimatum = { dauer: 9, schluss: 8.6, alt: 'Eine Frau bekommt zehn rote Münzen und soll sie mit einem Mann teilen. Sie bietet ihm nur eine an. Er schüttelt den Kopf und lehnt ab, dann bekommen beide nichts, und die Münzen verschwinden.', zeichne(t) {
  let o = flur() + D.tisch(180, 120, 48);
  const a = sitz(110, { g: 15, kind: false, haar: 'lang', kleid: 'rock', av: t > 2 && t < 3.6 ? [70, 100] : [40, 80], hv: 'zu' }), b = sitz(250, { g: 15, kind: false, haar: 'kurz', blick: -1, av: t > 5 ? [100, 120] : [40, 80] });
  o += D.stuhl(100) + D.stuhl(260, -1) + a.svg + b.svg;
  const weg = k(t, 6, 1, 7.2, 0);
  o += `<g opacity="${N(weg)}">` + stapel(150, B - 48, 9, ROT, 7) + (t > 2.6 ? muenze(k(t, 2.6, 170, 3.6, 212), B - 56, 6) : muenze(172, B - 56, 6)) + '</g>';
  if (t > 4 && t < 6) o += [0, 1].map(i => setz(b.kopf[0] + (i ? 10 : -10) * sin(t * 14), b.kopf[1] - 24, linie('M-3 0h6', 2, I))).join('') + verbot(b.kopf[0], b.kopf[1] - 46, 10, ROT, 3.4);
  return o; } };

WS.szenario = { dauer: 8, schluss: 7.8, alt: 'Ein Trichter öffnet sich von heute in die Zukunft. Drei Linien laufen hinein: oben das beste denkbare Bild, unten das schlechteste, in der Mitte rot die wahrscheinliche Entwicklung.', zeichne(t) {
  const u = k(t, 0, 0, 6, 1), x0 = 40, y0 = 110;
  let o = pf(`M${x0} ${y0}L306 24V196Z`, I).replace('/>', ' opacity=".12"/>') + linie(`M${x0} ${y0}L306 24M${x0} ${y0}L306 196`, 2.4) + kreis(x0, y0, 6, I) + zahl(x0, y0 + 24, 'heute', 11);
  o += kurve([[x0, y0], [132, 90], [224, 60], [297, 36]], u, 3, I) + kurve([[x0, y0], [132, 128], [224, 160], [297, 186]], u, 3, I) + kurve([[x0, y0], [132, 104], [224, 98], [297, 96]], u, 4, ROT);
  if (u > .98) o += zahl(274, 22, 'bestes', 10) + zahl(224, 194, 'schlechtestes', 10) + zahl(268, 88, 'Trend', 11, ROT);
  return o; } };

/* ===== Eigene Bilder zu einzelnen Aufgaben (selbst gezeichnet, 26.12.2026) ===== */
/* Schrift in Farbe f; sonst setzt die Seite jede Bildschrift auf Schwarz */
const farbtext = (x, y, s, g, f) => zahl(x, y, s, g, f).replace('serif"', `serif;fill:${f}!important;stroke:none"`);
/* Arbeitsmarkt: Nachfrage fällt, Angebot steigt; die rote Lohnlinie steigt über das Gleichgewicht */
WS.arbeitsmarkt = { dauer: 8, schluss: 7.8, alt: 'Diagramm des Arbeitsmarkts: nach oben der Lohn, nach rechts die Arbeitsmenge. Die Nachfrage der Unternehmen fällt, das Angebot der Arbeitskräfte steigt; am Schnittpunkt liegt das Gleichgewicht. Eine rote Linie zeigt einen festgelegten Lohn darüber: Dort ist die angebotene Menge größer als die nachgefragte.', zeichne(t) {
  const x0 = 50, y0 = 174, X = q => x0 + q * 2.7, Y = w => y0 - w * 1.5, qN = w => 10 + (92 - w) * 1.025, qA = w => 10 + (w - 12) * 1.025;
  let o = achsen(x0, y0, 292, 152) + zahl(x0 + 26, 24, 'Lohn', 12) + zahl(x0 + 276, y0 - 9, 'Arbeit', 12);
  const u = k(t, 0, 0, 2.2, 1), w = k(t, 4, 52, 6, 74);
  if (t > 6) o += linie(`M${N(X(qN(w)))} ${N(Y(w))}V${y0}M${N(X(qA(w)))} ${N(Y(w))}V${y0}`, 1.4).replace('/>', ' stroke-dasharray="4 5"/>');
  o += kurve([[X(10), Y(92)], [X(92), Y(12)]], u, 4, I) + kurve([[X(10), Y(12)], [X(92), Y(92)]], u, 4, I);
  if (u >= 1) o += zahl(X(92), Y(12) - 26, 'Nachfrage', 12) + zahl(X(92), Y(92) - 6, 'Angebot', 12);
  if (t > 2.6) o += ring(X(51), Y(52), 7, 2.6, I) + zahl(X(51), Y(52) + 33, 'Gleichgewicht', 11);
  if (t > 4) o += linie(`M${x0} ${N(Y(w))}H${X(100)}`, 2.6, ROT) + linie(`M${N(X(qN(w)))} ${N(Y(w))}H${N(X(qA(w)))}`, 7, ROT) + punkt(X(qN(w)), Y(w), 4.5, I) + punkt(X(qA(w)), Y(w), 4.5, I);
  if (t > 6) o += farbtext(X(92), Y(74) + 17, 'festgelegter Lohn', 11, ROT) + zahl(X(qN(74)), y0 + 16, 'nachgefragt', 11) + zahl(X(qA(74)), y0 + 16, 'angeboten', 11);
  return o; } };

/* breites Preisschild an der Schnur */
const schildchen = (x, y, s, f = ROT, k0 = 1) => setz(x, y, linie('M0 0L-8 -12', 1.6) + vieleck([[-8, 0], [8, 0], [28, 9], [28, 36], [-28, 36], [-28, 9]], f) + kreis(0, 5, 2.4, P) + farbtext(0, 29, s, 15, P), { k: k0 });
/* Minderung: Sofa mit Kratzer, alter Preis durchgestrichen, neuer Preis noch offen */
WS.sofa = { dauer: 5, schluss: 4.8, alt: 'Ein Sofa mit einem roten Kratzer auf der Lehne, daneben steht die Käuferin. Darüber zwei Preisschilder: Die 800 Euro sind durchgestrichen, auf dem neuen roten Schild steht ein Fragezeichen.', zeichne(t) {
  let o = flur() + setz(130, B - 1.15 * B, D.sofa(0), { k: 1.15 }) + linie(`M120 ${B - 66}l12 -9l-2 10l14 -10`, 3, ROT);
  o += erw(0, 300, { blick: -1, haar: 'knoten', kleid: 'kleid', av: t < 1.4 ? [58, 78] : [20, 40] }).svg;
  o += schildchen(86, 36, '800 €', I, 1.2) + linie(`M50 72L${N(50 + 72 * k(t, 1.6, 0, 2.3, 1))} ${N(72 - 14 * k(t, 1.6, 0, 2.3, 1))}`, 4, ROT).repeat(t > 1.6 ? 1 : 0);
  if (t > 2.8) o += setz(0, 0, schildchen(174, 36, '? €', ROT, 1.2), { sicht: k(t, 2.8, 0, 3.4, 1) });
  return o; } };

/* Smartphone: Der Preis sinkt von Jahr zu Jahr */
WS.smartphone = { dauer: 7, schluss: 6.8, alt: 'Dasselbe Smartphone zu drei Zeitpunkten: Am Anfang kostet es 1000 Euro, nach einem Jahr 700 Euro, nach zwei Jahren 400 Euro.', zeichne(t) {
  let o = flur() + kasten(22, B - 30, 316, 7, I, 2) + kasten(28, B - 26, 6, 26) + kasten(326, B - 26, 6, 26);
  [['1000 €', 'neu'], ['700 €', 'nach 1 Jahr'], ['400 €', 'nach 2 Jahren']].forEach(([p, z], i) => { const s = k(t, .2 + i * 2.2, 0, .8 + i * 2.2, 1); if (s > 0) o += setz(0, 0, D.handy(76 + i * 104, B - 86, 1.5, I) + schildchen(76 + i * 104, B - 108, p, ROT, 1.1) + zahl(76 + i * 104, B - 9, z, 12), { sicht: s }); });
  [0, 1].forEach(i => { if (t > 1.6 + i * 2.2) o += pfeil(112 + i * 104, B - 86, 112 + i * 104 + 32 * k(t, 1.6 + i * 2.2, 0, 2.4 + i * 2.2, 1), B - 86, 4, I); });
  return o; } };

})();