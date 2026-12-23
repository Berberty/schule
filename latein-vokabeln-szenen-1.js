(() => {
/* Kurzformen für die Szenendateien */
const { k, B, P, I, WEISS, GRUEN, ROT, BLAU, GOLD, mensch, gang, setz, form, vieleck, kreis, kasten, linie, pf, boden, sonne, mond, stern, wolke, vogel, baum } = SCHNITT, D = DING, sin = Math.sin, cos = Math.cos, PI = Math.PI;
const E = { g: 19, kind: false }, flur = () => kasten(0, B, 360, 28), teil = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
/* wer(t, Weg, Haltung): Weg = Zahl oder [zeit, x, zeit, x …]; geht und schaut von selbst in Laufrichtung */
const wer = (t, w, o = {}) => { w = typeof w === 'number' ? [0, w] : w; const x = k(t, ...w), d = k(t + .05, ...w) - k(t - .05, ...w), g = o.g || 16, geh = Math.abs(d) > .25; return mensch({ y: B, g, ...(geh ? gang(x / (g * 1.55), o.renn ? 1.5 : 1) : {}), ...(geh && o.renn ? { rumpf: 12, av: [40, 120], ah: [-40, 50] } : {}), ...o, blick: geh && !o.starr ? Math.sign(d) : o.blick || 1, x }); };
const sitz = (x, o = {}) => mensch({ x, y: B, boden: B, huefte: B - 36, bv: [86, 0], bh: [80, -5], g: 16, av: [40, 80], ah: [34, 74], ...o });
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
const armzu = (sch, ziel, g, f = 1, v = .06) => { const dx = (ziel[0] - sch[0]) * f - v * g, dy = ziel[1] - sch[1] - .05 * g, A = 1.42 * g, C = 1.65 * g, d = Math.max(C - A + .5, Math.min(A + C - .5, Math.hypot(dx, dy))), phi = Math.atan2(dx, dy), o = phi - Math.acos((A * A + d * d - C * C) / (2 * A * d)), G = 180 / Math.PI; return [o * G, Math.atan2(Math.sin(phi) * d - Math.sin(o) * A, Math.cos(phi) * d - Math.cos(o) * A) * G]; };
const strichweg = Q => { const L = [0], r = v => Math.round(v * 10) / 10; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); return u => { const s = Math.max(0, Math.min(1, u)) * L[L.length - 1]; let i = 1; while (i < Q.length - 1 && L[i] < s) i++; const q = (s - L[i - 1]) / (L[i] - L[i - 1]), p = [0, 1].map(a => Q[i - 1][a] + (Q[i][a] - Q[i - 1][a]) * q); return { p, d: 'M' + [...Q.slice(0, i), p].map(a => r(a[0]) + ' ' + r(a[1])).join('L') }; }; };
const fuehrt = (sp, x, o = {}) => { const f = o.blick || 1, g = o.g || 17, gr = o.griff || [-11, Math.max(-13, Math.min(8, (100 - sp[1]) * .32))], e = { y: B, haar: 'kurz', ...o, g, x }, z = o.los || 0, a = armzu(mensch(e).schulter, [sp[0] + f * gr[0], sp[1] + gr[1]], g, f), n = o.dann || [30, 60], m = mensch({ ...e, av: [0, 1].map(i => a[i] + (n[i] - a[i]) * z), hv: 'zu' }), h = m.hand, r = [0, 1].map(i => (sp[i] - h[i]) * (1 - z) + [-f * gr[0], -gr[1]][i] * z), at = q => `${(h[0] + r[0] * q).toFixed(1)} ${(h[1] + r[1] * q).toFixed(1)}`, st = o.stift || 'stift';
  const w = typeof st === 'function' ? st(at(1).split(' ').map(Number), h) : st === 'feder' ? D.feder(...at(1).split(' ').map(Number), Math.atan2(-r[1], -r[0]) * 180 / Math.PI, 1.05, I) : st === 'kreide' ? linie(`M${at(.35)}L${at(1)}`, 4, o.auf || P) : st === 'meissel' ? linie(`M${at(-.75)}L${at(.7)}`, 5) + linie(`M${at(.7)}L${at(1)}`, 3) : linie(`M${at(-.7)}L${at(.8)}`, 3.6) + linie(`M${at(.8)}L${at(1)}`, 3.6, st === 'rot' ? ROT : I);
  return { m, h, svg: o.unter ? w + m.svg : m.svg + w }; };
/* Sitzhaltung für fuehrt() */
const SITZT = { huefte: B - 40, boden: B, bv: [86, 0], bh: [80, -5] };
/* schlag(t, takt): Ausholen und Zuschlagen, 0 = oben, 1 = aufgetroffen. schwingt(x, p, o): Figur schwingt ein Werkzeug (o.werk 'hacke' | 'spitzhacke' | 'hammer'), das bei p = 1 im Ziel o.ziel auftrifft; o.zwei = beide Hände am Stiel */
const schlag = (t, takt = 1.3) => { const u = ((t / takt) % 1 + 1) % 1; return u < .5 ? 1 - S5(u / .5) : u < .64 ? ((u - .5) / .14) ** 2 : 1; }, S5 = u => u * u * (3 - 2 * u);
const schwingt = (x, p, o = {}) => { const f = o.blick || 1, g = o.g || 18, l = o.l || 56, z = o.ziel, w1 = o.w1 == null ? 58 : o.w1, w0 = o.w0 == null ? -62 : o.w0, w = (w0 + (w1 - w0) * p) * PI / 180, h1 = [z[0] - f * l * cos(w1 * PI / 180), z[1] - l * sin(w1 * PI / 180)], h0 = o.oben || [x + f * 1.5 * g, h1[1] - 2.6 * g], hd = [0, 1].map(i => h0[i] + (h1[i] - h0[i]) * p), d = [f * cos(w), sin(w)], e = { y: B, haar: 'kurz', ...o, g, x, rumpf: o.rumpf == null ? 4 + 12 * p : o.rumpf }, sch = mensch(e).schulter, hh = o.zwei === false ? null : [hd[0] - d[0] * g * .9, hd[1] - d[1] * g * .9];
  const m = mensch({ ...e, av: armzu(sch, hd, g, f), hv: 'zu', ...(hh ? { ah: armzu(sch, hh, g, f, -.05), hh: 'zu' } : {}) }), h = m.hand, r = v => v.toFixed(1), sp = [h[0] + d[0] * l, h[1] + d[1] * l], gr = w * 180 / PI, K = o.werk || 'hacke', an = hh ? 1.5 * g : 8;
  const kopf = K === 'hammer' ? kasten(-8, -13, 16, 26, I, 2) : K === 'spitzhacke' ? linie('M-9 -20Q5 0 -9 20', 5) : vieleck([[-3, -3], [3, -3], [2, 17], [-9, 15]], I);
  return { m, h, spitze: sp, svg: linie(`M${r(h[0] - d[0] * an)} ${r(h[1] - d[1] * an)}L${r(sp[0])} ${r(sp[1])}`, 4) + setz(sp[0], sp[1], kopf, { k: f, ky: 1, dreh: f > 0 ? gr : -gr }) + m.svg }; };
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
/* Kurzformen für die lateinischen Szenen (nach kopf5.js und kopf6.js des Baukastens). Römische Welt: Tunika, langes Kleid, nichts Modernes. */
const S = SCHNITT, r1 = N, { greif, fig, misch, bart, helm, schild, schwert, speer, fisch, anker, boot, rede, gedanke, kreuz, saeule, tisch, hocker, tempel, tor, amphora, rolle, kranz, toga, feld, fahne, altar, mauer, wachs, karren, brunnen, statue, thron } = ROM;
/* vir, fem, pu: Mann, Frau, Kind; Weg wie bei wer(t, Weg, Haltung) */
const vir = (t, w, o = {}) => wer(t, w, { g: 18, kind: false, haar: 'kurz', kleid: 'tunika', ...o });
const fem = (t, w, o = {}) => wer(t, w, { g: 18, kind: false, haar: 'knoten', kleid: 'kleid', ...o });
const pu = (t, w, o = {}) => wer(t, w, { g: 15, haar: 'kurz', kleid: 'tunika', ...o });
/* sed(x, Haltung): sitzend, Hüfte 36 über dem Boden (Hocker 32 hoch) */
const sed = (x, o = {}) => sitz(x, { g: 18, kind: false, haar: 'kurz', kleid: 'tunika', huefte: B - 40, ...o });
/* arm(m, ziel, g, blick): Armwinkel, damit die Hand der Figur m das Ziel erreicht */
const arm = (m, z, g = 18, bl = 1) => greif(m.schulter, z, g, bl);
/* leg(t, Weg, Haltung): Legionär mit Helm; sch = Schildfarbe, sp = Speerfarbe (Speer in der hinteren Hand), hf = Helmfarbe. Liefert wie mensch, dazu bl (Blickrichtung). */
const leg = (t, w, o = {}) => { const W2 = typeof w === 'number' ? [0, w] : w, d = k(t + .05, ...W2) - k(t - .05, ...W2), bl = Math.abs(d) > .25 && !o.starr ? Math.sign(d) : o.blick || 1, g = o.g || 18, m = vir(t, w, { ...(o.sch ? { av: [22, 58] } : {}), ...o }); m.svg = (o.sp ? speer(m.hand2[0], B - (o.stoss || 0), 0, o.sp, o.spl || g * 7) : '') + m.svg + helm(m.kopf, g, bl, o.hf || o.f || I) + (o.sch ? schild(m.hand[0] - 5 * bl, m.hand[1] - 8, 0, o.sch, g / 19) : ''); m.bl = bl; return m; };
/* ross(x, t, o): Reiter auf dem Pferd; o.f Farbe des Reiters, o.pf Farbe des Pferdes, o.ruhe = steht; liefert { svg, hand, kopf } */
const ross = (x, t, o = {}) => { const bl = o.blick || 1, y = B - (o.ruhe ? 0 : 3 * Math.abs(sin(t * 8))), g = o.g || 15, r = mensch({ x: x - 6 * bl, y: 0, huefte: y - 70, g, kind: false, haar: 'kurz', kleid: 'tunika', blick: bl, bv: [30, 4], bh: [24, 0], av: [50, 86], ah: [40, 80], rumpf: o.ruhe ? 2 : 10, f: o.f, ...(o.reiter || {}) }); return { ...r, svg: D.pferd(x, y, { ph: o.ruhe ? undefined : t * 2.6, blick: bl, f: o.pf || I }) + r.svg + (o.helm ? helm(r.kopf, g, bl, o.f || I) : '') }; };
/* worte: Wellenzeilen als „Schrift“ oder „Rede“ (kein Wort im Bild); brief: versiegelter Brief; gleich(neu, alt, text): zwei Wörter mit fast gleichem Satz teilen eine Szene */
const worte = (x, y, s = 1, f = ROT, n = 3) => setz(x, y, [...Array(n)].map((_, i) => linie(`M${-14 + (i % 2) * 3} ${-8 + i * 8}q4 -6 8 0t8 0t${i === n - 1 ? 4 : 8} 0`, 2.6, f)).join(''), { k: s });
const brief = (x, y, f = ROT, s = 1, a = 0) => setz(x, y, kasten(-13, -9, 26, 18, f, 2) + linie('M-13 -9L0 2L13 -9', 1.6, P) + kreis(0, 3, 3, P), { k: s, dreh: a });
const gleich = (neu, alt, text) => { SZENEN[neu] = { ...SZENEN[alt], ...(text ? { alt: text } : {}) }; };
/* rothand(m, hinten): färbt nur eine Hand der Figur rot (vorn, oder hinten = true), wenn es um diese Hand geht; teil: { hand: ROT } färbt beide */
const rothand = (m, hinten) => { const a = m.svg.match(/<h-\d+\/>/g), z = hinten ? a[0] : a[a.length - 1]; m.svg = m.svg.split(z).join(`<g fill="${ROT}">${z}</g>`); return m; };
/* ===== Stufe 1 · a1 Sein, haben, machen ===== */
Object.assign(SZENEN, {
  /* velle – Quid vis? Das Kind zeigt auf den Korb: In seiner Wunschblase (rot) liegt die Feige; es bekommt sie. */
  'a1-2': { dauer: 7.5, schluss: 3.4, alt: 'Ein Kind steht vor einem Obstkorb und zeigt darauf. In seiner Gedankenblase erscheint rot eine Feige: Die will es haben. Die Händlerin gibt sie ihm.', zeichne(t) {
    const s = k(t, .8, 0, 1.6, 1, 4.6, 1, 5, 0), fg = (x, y, f, kk = 1) => setz(x, y, pf('M0 -12Q14 -4 9 9Q0 16 -9 9Q-14 -4 0 -12Z', f) + linie('M0 -12v-6', 2.4, f), { k: kk }), c = pu(t, 110, { haar: 'zopf', av: t < 4.6 ? [86, 96 + 6 * sin(t * 6)] : [60, 110], kopf: -6 }), h = fem(t, 268, { blick: -1, av: k(t, 3.4, [20, 50], 4.2, [56, 40], 4.8, [80, 96]) });
    return flur() + tisch(170, B, 70, 44) + pf(`M184 ${B - 44}h44l-6 -16h-32Z`) + [0, 1, 2].map(i => kreis(194 + i * 12, B - 62, 6)).join('') + h.svg + c.svg + gedanke(120, 44, 30, 28, [c.kopf[0] + 4, c.kopf[1] - 14], fg(120, 46, ROT, 1.3), s) + (t > 4.2 ? fg(t > 4.8 ? c.hand[0] + 2 : h.hand[0], t > 4.8 ? c.hand[1] - 4 : h.hand[1], ROT, .9) : ''); } },
  /* facere – Quid facis? Auf der Töpferscheibe entsteht unter seinen Händen ein Krug (rot). */
  'a1-4': { dauer: 8, schluss: 5.4, alt: 'Ein Töpfer sitzt an der Drehscheibe. Unter seinen Händen wächst aus einem Klumpen ein roter Krug; ein Kind schaut zu.', zeichne(t) {
    const h = k(t, .6, .12, 5, 1), m = sed(120, { av: [60, 96 - 30 * h + 4 * sin(t * 9)], ah: [54, 90 - 30 * h - 4 * sin(t * 9)], rumpf: 14, kopf: 12 }), c = pu(t, [2, 400, 4, 290], { blick: -1, haar: 'zopf', ...(t > 5.2 ? jubel(t) : {}) });
    return flur() + hocker(100, B, 40, 36) + m.svg + kasten(182, B - 30, 8, 30) + `<ellipse cx="186" cy="${B - 32}" rx="30" ry="5" fill="${I}"/>` + setz(186, B - 36, pf('M-5 -40H5V-34Q13 -28 13 -16Q13 -4 3 0H-3Q-13 -4 -13 -16Q-13 -28 -5 -34Z', ROT) + (h > .9 ? linie('M-5 -37Q-15 -36 -11 -24M5 -37Q15 -36 11 -24', 2.4, ROT) : ''), { k: 1.5 + .04 * sin(t * 20), ky: 1.5 * h }) + c.svg; } },
  /* dare – Da mihi librum! Die Hand streckt sich aus; die Rolle (rot) wandert von einer Hand in die andere. */
  'a1-5': { dauer: 7, schluss: 3.6, alt: 'Ein Junge streckt bittend die Hand aus. Der Mann reicht ihm eine rote Schriftrolle hinüber, und der Junge nimmt sie.', zeichne(t) {
    const g = k(t, 2.6, 0, 3.6, 1), a = vir(t, 116, { av: k(t, 2, [40, 100], 3.4, [80, 92], 4.4, [80, 92], 5, [10, 20]) }), b = pu(t, 232, { blick: -1, g: 16, av: k(t, .6, [10, 20], 1.4, [80, 92], 4.4, [80, 92], 5.2, [50, 110]) }), bei = t > 4;
    return flur() + a.svg + b.svg + setz(bei ? b.hand[0] : a.hand[0], (bei ? b.hand[1] : a.hand[1]) - 6, kasten(-18, -4, 36, 9, ROT, 4.5) + kreis(-18, .5, 5.5, ROT) + kreis(18, .5, 5.5, ROT)) + (g > .02 && t < 4.4 ? pfeil(150, 50, 150 + 60 * g, 50, 9, ROT) : ''); } },
  /* dicere – Verum dicis. Er sagt etwas: Aus seinem Mund kommen die Worte (rot); der andere nickt. */
  'a1-6': { dauer: 7, schluss: 3, alt: 'Ein Mann spricht. Aus seinem Mund kommt eine Sprechblase mit roten Zeilen; der Zuhörer nickt.', zeichne(t) {
    const s = k(t, .6, 0, 1.4, 1, 5, 1, 5.6, 0), a = vir(t, 100, { av: s > .5 ? [80 + 10 * sin(t * 5), 120] : [10, 20] }), b = vir(t, 262, { blick: -1, haar: 'locken', kopf: t > 2.4 ? 12 * Math.max(0, sin(t * 5)) : 0 });
    return flur() + a.svg + b.svg + rede(180, 54, 46, 32, [a.kopf[0] + 14, a.kopf[1] - 4], worte(180, 54, 1.5), s); } },
  /* videre – Urbem video. Vom Hügel aus: Sein Blick (rote Linie vom Auge) trifft die ferne Stadt. */
  'a1-7': { dauer: 7.5, schluss: 4, alt: 'Ein Mann steigt auf einen Hügel und hält die Hand über die Augen. Eine rote Linie geht von seinem Auge bis zu einer fernen Stadt: Er sieht sie.', zeichne(t) {
    const m = vir(t, [0, 20, 2.4, 96], { y: k(t, 0, B, 2.4, B - 44), g: 16, av: t > 2.4 ? [118, 200] : [10, 20] }), p = k(t, 2.8, 0, 4, 1), ex = m.kopf[0] + 7, ey = m.kopf[1] - 3;
    return flur() + pf(`M0 ${B}Q60 ${B - 20} 96 ${B - 44}Q150 ${B - 40} 200 ${B}Z`) + setz(318, B, mauer(-36, 36, 0, 24) + D.haus(-14, -24, 24, 30, I, { schorn: 0 }) + D.haus(14, -24, 26, 36, I, { schorn: 0 })) + m.svg + (p > .02 ? linie(`M${ex} ${ey}L${N(ex + (300 - ex) * p)} ${N(ey + (B - 50 - ey) * p)}`, 3, ROT).replace('<path', '<path stroke-dasharray="7 6"') + kreis(ex, ey, 3.4, ROT) : '') + (p > .98 ? `<circle cx="318" cy="${B - 34}" r="${N(40 + 2 * sin(t * 6))}" fill="none" stroke="${ROT}" stroke-width="3"/>` : ''); } },
  /* ferre – Servus aquam fert. Der Sklave schultert den schweren Krug (rot) und trägt ihn gebeugt vom Brunnen ins Haus. */
  'a1-8': { dauer: 8, schluss: 4.4, alt: 'Ein Sklave hebt am Brunnen einen schweren roten Wasserkrug auf die Schulter und trägt ihn gebeugt bis zum Haus.', zeichne(t) {
    const auf = k(t, 1, 0, 2.2, 1), s = vir(t, [0, 92, 2.4, 92, 7.2, 270], { haar: 'locken', rumpf: 26 * (1 - auf) + 12 * auf, av: k(t, 1, [40, 50], 2.2, [150, 200]), ah: k(t, 1, [34, 44], 2.2, [20, 40]), starr: 1 });
    return flur() + brunnen(44, B) + D.haus(330, B, 80, 130, I, { schorn: 0 }) + s.svg + amphora(auf < 1 ? k(t, 1, 122, 2.2, s.schulter[0] - 4) : s.schulter[0] - 4, auf < 1 ? k(t, 1, B, 2.2, s.schulter[1] - 4) : s.schulter[1] - 4 + 2 * sin(t * 6), ROT, 1.25, -8 * auf) + (t > 2.4 ? [0, 1].map(i => tropf(s.schulter[0] - 20 - i * 12, s.schulter[1] + 20 + ((t * 50 + i * 30) % 60), .6, I)).join('') : ''); } },
  /* ire – In forum imus. Zwei gehen (rot) Schritt um Schritt zum Forum; hinter ihnen bleiben die Fußspuren. */
  'a1-9': { dauer: 7.5, schluss: 3.6, alt: 'Zwei rote Gestalten gehen nebeneinander zum Forum mit seinen Säulen. Hinter ihnen bleiben rote Fußspuren zurück.', zeichne(t) {
    const W1 = [0, 30, 7, 250], x = k(t, ...W1);
    return flur() + saeule(300, B, 150) + saeule(340, B, 150) + kasten(284, B - 157, 76, 8) + [...Array(12)].map((_, i) => 24 + i * 19 < x - 14 ? `<ellipse cx="${24 + i * 19}" cy="${B + 8 + (i % 2) * 6}" rx="6" ry="2.6" fill="${ROT}"/>` : '').join('') + vir(t, W1, { f: ROT, g: 17 }).svg + fem(t, [0, 0, 7, 214], { f: ROT, g: 16.5 }).svg; } },
});
/* ===== Stufe 1 · a2 Ich, du, wir ===== */
Object.assign(SZENEN, {
  /* ego – Ego te video. „Wer?“ – Einer (rot) tritt vor und zeigt auf die eigene Brust: ich. */
  'a2-0': { dauer: 7, schluss: 3.6, alt: 'Drei stehen in einer Reihe; eine Frau blickt fragend auf sie. Einer wird rot, tritt vor und zeigt mit dem Finger auf seine eigene Brust.', zeichne(t) {
    const d = t > 1.6, m = vir(t, [1.6, 210, 2.4, 186], { f: d ? ROT : I, blick: -1, starr: 1, av: k(t, 2.4, [10, 20], 3.2, [50, 150 + 6 * sin(t * 6)]) }), fr = fem(t, 70, { av: t < 1.6 ? [70, 110] : [10, 20] });
    return flur() + fr.svg + (t < 1.6 ? D.text(110, 70, '?', 30) : '') + vir(t, 266, { blick: -1, haar: 'locken' }).svg + pu(t, 316, { blick: -1, g: 16, haar: 'zopf' }).svg + m.svg + (t > 3.2 ? pfeil(m.schulter[0] - 52, m.schulter[1] + 16, m.schulter[0] - 16, m.schulter[1] + 16, 7, ROT) : ''); } },
  /* tu – Tu mihi places. Er zeigt auf sein Gegenüber: du (rot)! */
  'a2-1': { dauer: 7, schluss: 3, alt: 'Ein Mann zeigt mit ausgestrecktem Arm auf die Frau vor ihm. Sie wird rot und zeigt erstaunt auf sich selbst: Wer, ich?', zeichne(t) {
    const d = t > 1.4, a = vir(t, 96, { av: k(t, .6, [10, 20], 1.4, [88, 92]), hv: 'frei' }), b = fem(t, 250, { f: d ? ROT : I, blick: -1, av: k(t, 2.6, [10, 20], 3.4, [50, 150]), kopf: t > 2.6 ? -6 : 0 });
    return flur() + a.svg + b.svg + (d ? pfeil(a.hand[0] + 18, a.hand[1], a.hand[0] + 18 + 54 * teil(t, 1.4, 2.2), a.hand[1], 8, ROT) : '') + (t > 4.6 ? herzen(176, 70, t) : ''); } },
  /* nos – Nos Romani sumus. Drei rücken zusammen, legen die Arme umeinander und zeigen auf sich: wir (rot). */
  'a2-2': { dauer: 7, schluss: 3.4, alt: 'Drei Menschen rücken eng zusammen, werden rot und zeigen gemeinsam auf sich selbst. Abseits steht ein Einzelner und schaut zu.', zeichne(t) {
    const d = k(t, .6, 26, 2, 0), R = t > 2 ? ROT : I, z = t > 2.6 ? [50, 150] : [10, 20];
    return flur() + vir(t, 310, { blick: -1, haar: 'locken', g: 17 }).svg + vir(t, 96 - d, { f: R, av: z, g: 18 }).svg + fem(t, 136, { f: R, av: z, g: 17.5 }).svg + pu(t, 174 + d, { f: R, blick: -1, av: z, g: 15, haar: 'zopf' }).svg + (t > 2 ? `<ellipse cx="136" cy="${B - 62}" rx="${N(74 * teil(t, 2, 2.8))}" ry="78" fill="none" stroke="${ROT}" stroke-width="3" stroke-dasharray="6 6"/>` : ''); } },
  /* vos – Vos amici estis. Einer steht davor und zeigt mit weitem Arm auf die ganze Gruppe: ihr (rot). */
  'a2-3': { dauer: 7, schluss: 3.4, alt: 'Ein Mann steht vor drei anderen und zeigt mit weiter Armbewegung auf alle drei zugleich. Die drei werden rot.', zeichne(t) {
    const R = t > 1.6 ? ROT : I, a = vir(t, 70, { av: k(t, .6, [10, 20], 1.6, [80, 84], 3, [100, 96]), hv: 'frei' });
    return flur() + a.svg + vir(t, 212, { f: R, blick: -1, haar: 'locken', g: 18 }).svg + fem(t, 258, { f: R, blick: -1, g: 17.5 }).svg + pu(t, 300, { f: R, blick: -1, g: 15, haar: 'zopf' }).svg + (t > 1.6 ? `<path d="M186 40Q256 ${14} 326 40" fill="none" stroke="${ROT}" stroke-width="5" stroke-linecap="round"/>` + pfeil(a.hand[0] + 18, a.hand[1], a.hand[0] + 18 + 44 * teil(t, 1.6, 2.4), a.hand[1] - 4, 8, ROT) : ''); } },
  /* se – Puer se laudat. Der Junge setzt sich selbst den Kranz auf: Der Pfeil (rot) geht von ihm aus und kehrt zu ihm zurück. */
  'a2-4': { dauer: 7.5, schluss: 4.4, alt: 'Ein Junge setzt sich selbst einen Kranz auf den Kopf und klopft sich auf die Schulter. Ein roter Pfeil geht von ihm aus, macht einen Bogen und zeigt auf ihn selbst zurück.', zeichne(t) {
    const p = k(t, 2.6, 0, 4.2, 1), m = pu(t, 180, { g: 18, av: t < 2.4 ? k(t, .6, [60, 110], 2, [150, 214]) : k(t, 4.4, [10, 20], 5, [44, 168 + 8 * sin(t * 10)]), ah: t < 2.4 ? k(t, .6, [50, 100], 2, [140, 206]) : [-8, 6] }), a = p * 300 * PI / 180, R = 44, cx = m.kopf[0] + 60, cy = m.kopf[1] + 10;
    return flur() + m.svg + (t > 1.8 ? kranz(m.kopf, 18, I) : kranz([m.hand[0] - 6, m.hand[1] + 2], 18, I)) + (p > .02 ? `<path d="M${N(cx - R)} ${cy}A${R} ${R} 0 ${a > PI ? 1 : 0} 1 ${N(cx - cos(a) * R)} ${N(cy - sin(a) * R)}" fill="none" stroke="${ROT}" stroke-width="6" stroke-linecap="round"/>` + setz(cx - cos(a) * R, cy - sin(a) * R, vieleck([[-9, -8], [9, 0], [-9, 8]], ROT), { dreh: a * 57.3 - 90 }) : ''); } },
  /* meus – Pater meus venit. Zwei Väter kommen; das Mädchen läuft zu dem einen (rot), umarmt ihn und zeigt auf sich: meiner! */
  'a2-5': { dauer: 7.5, schluss: 4.6, alt: 'Zwei Männer kommen heran. Ein Mädchen läuft zu dem einen, umarmt ihn und zeigt auf sich; dieser Mann ist rot, und ein rotes Band verbindet die beiden.', zeichne(t) {
    const v = vir(t, [0, 420, 3, 236], { f: ROT, blick: -1, starr: 1, av: k(t, 3.4, [10, 20], 4.2, [60, 80]) }), c = pu(t, [0, 80, 2.4, 80, 4, 204], { haar: 'zopf', renn: t > 2.4 && t < 4, ...(t > 4 ? { av: [70, 90], ah: t > 5 ? [40, 150] : [50, 80] } : {}) });
    return flur() + vir(t, [.4, 440, 3.6, 300], { blick: -1, starr: 1, haar: 'locken' }).svg + pu(t, 40, { g: 14 }).svg + v.svg + bart(v.kopf, 18, -1, ROT) + c.svg + (t > 4.2 ? `<path d="M${N(c.kopf[0])} ${N(c.kopf[1] - 20)}Q${N((c.kopf[0] + v.kopf[0]) / 2)} ${N(v.kopf[1] - 50)} ${N(v.kopf[0])} ${N(v.kopf[1] - 18)}" fill="none" stroke="${ROT}" stroke-width="4" stroke-linecap="round"/>` : ''); } },
});
/* ===== Stufe 1 · a3 Dieser, jener, wer? ===== */
Object.assign(SZENEN, {
  /* hic – Hic vir amicus est. Zwei Männer: einer weit weg, einer gleich hier. Er zeigt auf den nahen (rot): dieser hier. */
  'a3-0': { dauer: 7, schluss: 3, alt: 'Ein Junge steht zwischen zwei Männern: Einer ist weit weg und klein, einer steht direkt neben ihm. Der Junge zeigt auf den nahen; dieser wird rot.', zeichne(t) {
    const d = t > 1.6, c = pu(t, 150, { g: 16, av: k(t, .8, [10, 20], 1.6, [84, 92]) });
    return flur() + pf(`M250 ${B}Q300 ${B - 30} 360 ${B - 60}V${B}Z`) + mensch({ x: 326, y: B - 46, g: 7, kind: false, haar: 'locken', kleid: 'tunika', blick: -1 }).svg + c.svg + vir(t, 204, { f: d ? ROT : I, blick: -1, av: t > 3 ? [60, 80] : [10, 20] }).svg + (d ? `<ellipse cx="204" cy="${B + 6}" rx="${N(34 * teil(t, 1.6, 2.4))}" ry="6" fill="${ROT}"/>` : ''); } },
  /* ille – Illa domus alta est. Ein Haus gleich hier, eines weit dort drüben: Er zeigt in die Ferne, auf jenes (rot). */
  'a3-2': { dauer: 7, schluss: 3.2, alt: 'Ein Mann steht neben einem Haus. Er zeigt mit ausgestrecktem Arm weit in die Ferne auf ein anderes, hohes Haus auf dem Hügel; jenes ferne Haus wird rot.', zeichne(t) {
    const d = t > 1.8, m = vir(t, 124, { av: k(t, .8, [10, 20], 1.8, [100, 104]), kopf: -6, hv: 'frei' });
    return flur() + D.haus(46, B, 80, 110, I, { schorn: 0 }) + pf(`M210 ${B}Q290 ${B - 30} 360 ${B - 70}V${B}Z`) + D.haus(316, B - 50, 34, 78, d ? ROT : I, { schorn: 0 }) + m.svg + (d ? [0, 1, 2, 3, 4].map(i => teil(t, 1.8, 2.8) * 5 > i ? kreis(m.hand[0] + 16 + i * 26, m.hand[1] - 4 - i * 7, 3, ROT) : '').join('') : ''); } },
  /* quis? – Quis venit? Es klopft. Wer steht draußen? Ein unbekannter Umriss mit Fragezeichen (rot) – die Tür geht auf: die Großmutter. */
  'a3-6': { dauer: 7.5, schluss: 2.6, alt: 'Es klopft an der Tür. Die Frau drinnen überlegt, wer draußen steht: Vor der Tür ist nur ein roter Umriss mit einem Fragezeichen zu sehen. Dann geht die Tür auf, und eine alte Frau steht da.', zeichne(t) {
    const auf = k(t, 4.4, 0, 5.2, 1), f = fem(t, [0, 80, 2.6, 80, 4.2, 140], { kopf: t < 2.6 ? 12 * sin(t * 3) : 0, av: t < 2.6 ? [60, 170] : t > 5.2 ? [80, 100] : [20, 50] }), kl = t < 2.4 ? sin(t * 16) : 0;
    const um = setz(250, B, `<g fill="none" stroke="${ROT}" stroke-width="3.4" stroke-dasharray="6 5"><circle cx="0" cy="-112" r="13"/><path d="M-12 -96h24l10 96h-44z"/></g>` + D.text(0, -40, '?', 40, ROT));
    return flur() + kasten(0, 20, 190, 12) + (auf < .5 ? um : fem(t, 250, { blick: -1, rumpf: 14, haar: 'knoten', g: 16.5, av: [40, 120] }).svg + linie(`M228 ${B - 60}V${B}`, 3.4)) + kasten(184, 20, 14, B - 20 - 120) + setz(190, B, kasten(0, -120, 8 + 44 * (1 - auf), 120, I, 2), {}) + f.svg + (t < 2.4 ? zick(206, B - 90, t, I, .7) : ''); } },
  /* quisque – Suum cuique. Vier stehen an; jeder (rot, einer nach dem anderen) bekommt sein Brot. */
  'a3-9': { dauer: 8, schluss: 6, alt: 'Vier Menschen stehen in einer Reihe. Der Bäcker gibt jedem ein Brot; einer nach dem anderen wird rot, bis jeder seines hat.', zeichne(t) {
    const n = Math.floor(k(t, .8, 0, 5.6, 4.4)), bx = k(t, .6, 70, 5.4, 300), b = vir(t, [.6, 50, 5.4, 290], { g: 15, haar: 'locken', av: [70, 100] }); let o = flur();
    [118, 176, 234, 292].forEach((x, i) => { const hat = i < n, m = (i % 2 ? fem : i === 2 ? pu : vir)(t, x, { y: B - 0, g: i === 2 ? 13 : 16, f: hat ? ROT : I, blick: -1, haar: ['kurz', 'knoten', 'zopf', 'knoten'][i], av: hat ? [50, 120] : [70, 92] }); o = o + m.svg + (hat ? `<ellipse cx="${N(m.hand[0])}" cy="${N(m.hand[1] - 4)}" rx="9" ry="6" fill="${I}"/>` : ''); });
    return kasten(0, B - 0, 360, 28) + o + setz(0, -4, b.svg) + `<ellipse cx="${N(b.hand[0])}" cy="${N(b.hand[1] - 8)}" rx="9" ry="6"/>`; } },
});
/* ===== Stufe 1 · a4 Und, aber, denn ===== */
Object.assign(SZENEN, {
  /* et – Pater et mater veniunt. Der Vater kommt – und die Mutter: Ein rotes Band verbindet die beiden. */
  'a4-0': { dauer: 7.5, schluss: 4.4, alt: 'Ein Kind wartet. Von rechts kommt der Vater, und neben ihm die Mutter; zwischen den beiden schließt sich ein rotes Band, sie kommen zusammen an.', zeichne(t) {
    const v = vir(t, [0, 400, 3.6, 214], { blick: -1, starr: 1, av: [-40, -70] }), m = fem(t, [.9, 460, 3.8, 276], { blick: -1, starr: 1, av: [50, 80] }), c = pu(t, 80, { haar: 'zopf', ...(t > 3.8 ? jubel(t) : { av: [118, 196] }) });
    return flur() + D.haus(26, B, 80, 130, I, { schorn: 0 }) + c.svg + m.svg + v.svg + bart(v.kopf, 18, -1) + (t > 2 ? `<path d="M${N(v.kopf[0])} ${N(v.kopf[1] - 22)}Q${N((v.kopf[0] + m.kopf[0]) / 2)} ${N(v.kopf[1] - 60)} ${N(m.kopf[0])} ${N(m.kopf[1] - 22)}" fill="none" stroke="${ROT}" stroke-width="6" stroke-linecap="round"/>` + kreis((v.kopf[0] + m.kopf[0]) / 2, v.kopf[1] - 41, 7, ROT) + linie(`M${N((v.hand[0]))} ${N(v.hand[1])}L${N(m.hand[0])} ${N(m.hand[1])}`, 5, ROT) : ''); } },
  /* sed – Non pater, sed mater venit. Das Kind denkt an den Vater; der Gedanke wird durchgestrichen (rot): Es kommt aber die Mutter (rot). */
  'a4-3': { dauer: 8.5, schluss: 4.2, alt: 'Ein Kind wartet vor dem Haus und denkt an den Vater. Der Gedanke wird rot durchgestrichen: Es kommt die Mutter.', zeichne(t) {
    const g = 15, xk = k(t, 5, 100, 6.2, 196), xm = k(t, 1.2, 404, 4.6, 246), bl = k(t, .2, 0, .7, 1) * k(t, 4.3, 1, 4.8, 0), x = k(t, 3.3, 0, 4, 1), freu = k(t, 4.3, 0, 4.8, 1) * k(t, 5, 1, 5.2, 0);
    let o = flur() + vieleck([[0, B], [0, 46], [48, 30], [60, 40], [60, B]]) + kasten(22, B - 92, 32, 92, P, 2) + kasten(22, B - 92, 14, 92) + kasten(56, 42, 14, 6);
    const K = mensch({ x: xk, y: B, g, haar: 'zopf', kleid: 'tunika', ...(t > 5 && t < 6.2 ? gang(xk / 22, 1.15) : {}), kopf: k(t, 0, -4, 3, -4, 3.6, -14, 5, 0), av: t > 5 ? k(t, 5, [8, 18], 6.2, [70, 96]) : freu > 0 ? [150 * freu + 8, 168 * freu + 18] : k(t, 0, [8, 18], .6, [118, 196], 3.2, [118, 196], 3.7, [8, 18]), ah: t > 5 ? k(t, 5, [-8, 6], 6.2, [56, 84]) : [140 * freu - 8, 160 * freu + 6] });
    const V = mensch({ x: 0, y: 0, g: 19, kind: false, haar: 'kurz', kleid: 'tunika' });
    o += K.svg + gedanke(164, 62, 42, 46, [K.kopf[0] + 6, K.kopf[1] - 14], setz(162, 103, V.svg + bart(V.kopf, 19, 1), { k: .58 }) + kreuz(164, 62, 26, x), bl);
    if (xm < 400) o += mensch({ x: xm, y: B, g: 19, kind: false, haar: 'knoten', kleid: 'kleid', blick: -1, f: ROT, ...(t < 4.6 ? gang(xm / 28) : {}), rumpf: k(t, 5.4, 0, 6.2, 12), av: k(t, 3.6, [8, 18], 4.4, [150, 168], 5, [60, 90], 6.2, [44, 70]), ah: k(t, 5, [-8, 6], 6.2, [36, 60]) }).svg;
    return o; } },
  /* aut – Aut veni aut mane! Entweder hinein oder draußen bleiben: Zwei rote Pfeile zeigen abwechselnd die beiden Wege. */
  'a4-4': { dauer: 7.5, schluss: 2.4, alt: 'Ein Junge steht unschlüssig vor einer offenen Tür; die Frau zeigt ihm zwei Möglichkeiten. Abwechselnd leuchtet ein roter Pfeil zur Tür hinein und ein roter Pfeil zum Sitzstein davor: entweder das eine oder das andere.', zeichne(t) {
    const w = t < 5 ? Math.floor(t / .9) % 2 : 0, c = pu(t, [0, 190, 5, 190, 6.6, 86], { g: 16, blick: t > 5 ? -1 : (w ? 1 : -1), starr: 1, kopf: 0, av: t < 5 ? [60, 170] : undefined }), C = t < 5 ? c : pu(t, [5, 190, 6.6, 86], { g: 16 }), f = fem(t, 120, { av: t < 5 ? (w ? [80, 96] : [-70, -96]) : [10, 20] });
    return flur() + D.haus(40, B, 90, 150, I, { schorn: 0 }) + kasten(286, B - 30, 50, 30, I, 6) + f.svg + C.svg + (t < 5 ? (w ? pfeil(214, 60, 290, 60, 11, ROT) + `<path d="M166 60H90" stroke="${ROT}" stroke-width="4" stroke-dasharray="5 6" opacity=".45"/>` : pfeil(166, 60, 90, 60, 11, ROT) + `<path d="M214 60H290" stroke="${ROT}" stroke-width="4" stroke-dasharray="5 6" opacity=".45"/>`) : pfeil(166, 60, 90, 60, 11, ROT)); } },
  /* neque – Neque pater neque mater venit. Weder der eine Gedanke noch der andere erfüllt sich: beide durchgestrichen (rot), der Weg bleibt leer. */
  'a4-5': { dauer: 8, schluss: 5.4, alt: 'Ein Kind wartet und denkt erst an den Vater, dann an die Mutter. Beide Gedankenbilder werden rot durchgestrichen; der Weg bleibt leer, und das Kind setzt sich traurig hin.', zeichne(t) {
    const e = k(t, 6, 0, 6.8, 1), K = mensch({ x: 90, y: B, g: 15, haar: 'zopf', kleid: 'tunika', huefte: B - 60 + 46 * e, bv: [80 * e, -70 * e], bh: [60 * e, -30 * e], kopf: 20 * e, av: t < 5.4 ? [118, 196] : [30, 60] }), V = mensch({ x: 0, y: 0, g: 19, kind: false, haar: 'kurz', kleid: 'tunika' }), M = mensch({ x: 0, y: 0, g: 19, kind: false, haar: 'knoten', kleid: 'kleid' });
    return flur() + sonne(320, 40 + 120 * teil(t, 0, 8), 11, I, 0) + K.svg + gedanke(160, 60, 38, 44, [K.kopf[0] + 6, K.kopf[1] - 14], setz(158, 98, V.svg + bart(V.kopf, 19, 1), { k: .54 }) + kreuz(160, 60, 24, k(t, 2, 0, 2.8, 1)), k(t, .3, 0, .9, 1)) + gedanke(254, 60, 38, 44, [K.kopf[0] + 30, K.kopf[1] - 30], setz(252, 98, M.svg, { k: .54 }) + kreuz(254, 60, 24, k(t, 4.4, 0, 5.2, 1)), k(t, 2.8, 0, 3.4, 1)); } },
});
/* ===== Stufe 1 · a5 Wenn, weil, dass ===== */
Object.assign(SZENEN, {
  /* dum – Dum scribo, tu legis. Zwei Dinge zur selben Zeit: Solange der Sand (rot) rinnt, schreibt der eine und liest der andere. */
  'a5-5': { dauer: 8, schluss: 3, alt: 'Zwischen zwei Menschen steht eine Sanduhr mit rotem Sand. Solange der Sand rinnt, schreibt der eine und der andere liest; als der Sand durchgelaufen ist, hören beide zugleich auf.', zeichne(t) {
    const s = teil(t, .6, 6), akt = t > .6 && t < 6, a = sed(86, { av: akt ? [60 + 8 * sin(t * 9), 100] : [36, 70], kopf: akt ? 12 : 0 }), b = sed(274, { blick: -1, haar: 'locken', av: [60, 106], ah: [54, 102], kopf: akt ? 14 + 4 * sin(t * 2.4) : -4 });
    const uhr = kasten(-22, -74, 44, 6, I, 2) + kasten(-22, -4, 44, 6, I, 2) + pf('M-17 -68H17Q17 -46 3 -36Q17 -26 17 -4H-17Q-17 -26 -3 -36Q-17 -46 -17 -68Z', WEISS, ` stroke="${ROT}" stroke-width="3"`) + pf(`M${-13 + 10 * s} ${-65 + 26 * s}H${13 - 10 * s}Q8 -44 0 -38Q-8 -44 ${-13 + 10 * s} ${-65 + 26 * s}Z`, ROT) + pf(`M-14 -6H14Q11 ${-6 - 20 * s} 0 ${-8 - 23 * s}Q-11 ${-6 - 20 * s} -14 -6Z`, ROT) + (akt ? linie('M0 -37V-8', 1.6, ROT) : '');
    return flur() + hocker(66, B, 40, 36) + hocker(254, B, 40, 36) + a.svg + wachs(a.hand[0] + 16, a.hand[1] + 12, 26, 20, akt ? linie(`M4 7h${N(18 * (s * 3 % 1))}`, 1.6, I) : '') + b.svg + rolle(b.hand[0] - 14, b.hand[1] - 34, .7, I, '', 24, 34) + setz(180, B, uhr, { k: 1.3 }) + (akt ? linie(`M120 36H240`, 4, ROT) + linie('M120 28v16M240 28v16', 4, ROT) : ''); } },
  /* quod – Gaudeo, quod venis. Der Freund kommt – deshalb die Freude: Der rote Pfeil führt vom Grund zur Folge. */
  'a5-6': { dauer: 7.5, schluss: 4.4, alt: 'Ein Mann steht still da. Von rechts kommt sein Freund. Ein roter Pfeil führt vom Freund zu dem Mann, und dieser springt vor Freude: Er freut sich, weil der Freund kommt.', zeichne(t) {
    const f = vir(t, [.4, 400, 3, 280], { blick: -1, starr: 1, haar: 'locken', av: t > 3 ? wink(t) : undefined }), F = t > 3 ? f : vir(t, [.4, 400, 3, 280], { blick: -1, starr: 1, haar: 'locken' }), p = k(t, 3, 0, 4.2, 1), fr = t > 4.2, m = vir(t, 90, { y: fr ? hupf(t, 6, 12) : B, ...(fr ? jubel(t) : {}) });
    return flur() + m.svg + F.svg + (p > .02 ? pfeil(250, 44, 250 - 124 * p, 44, 11, ROT) : '') + (fr ? herzen(90, 50, t) : ''); } },
  /* postquam – Postquam pater venit, pueri riserunt. Erst kommt der Vater; danach (roter Pfeil von 1 zu 2) lachen die Kinder. */
  'a5-8': { dauer: 8, schluss: 5, alt: 'Zuerst kommt der Vater zur Tür herein; über ihm steht ein Punkt. Dann führt ein roter Pfeil von ihm zu den Kindern, über ihnen stehen zwei Punkte, und erst jetzt lachen und hüpfen sie.', zeichne(t) {
    const v = vir(t, [0, -30, 2.6, 80], { av: t > 2.6 ? [70, 90] : [10, 20] }), p = k(t, 3, 0, 4.4, 1), l = t > 4.4, K = (x, o) => pu(t, x, { blick: -1, y: l ? hupf(t + x, 6, 10) : B, ...(l ? jubel(t + x) : {}), ...o });
    return flur() + v.svg + bart(v.kopf, 18, 1) + K(240, { haar: 'zopf' }).svg + K(292, { g: 14 }).svg + (t > 2.6 ? kreis(80, 30, 6) : '') + (p > .02 ? pfeil(100, 30, 100 + 130 * p, 30, 10, ROT) : '') + (l ? kreis(258, 30, 6) + kreis(276, 30, 6) : ''); } },
  /* ubi – Ubi es? Wo steckt er? Über der Säule, dem Fass, dem Baum je ein rotes Fragezeichen – beim Baum ist er. */
  'a5-9': { dauer: 8, schluss: 2.4, alt: 'Ein Mädchen ruft und schaut sich um. Über drei möglichen Verstecken erscheint nacheinander ein rotes Fragezeichen: über der Säule, über dem Fass und über dem Baum. Hinter dem Baum kommt ihr Bruder hervor.', zeichne(t) {
    const n = t < 1 ? -1 : Math.min(2, Math.floor((t - 1) / 1.5)), X = [136, 216, 300], da = t > 5.6, m = pu(t, 50, { haar: 'zopf', g: 16, av: da ? wink(t) : [118, 196], kopf: da ? 0 : 8 * sin(t * 3) });
    return flur() + saeule(136, B, 140) + kasten(196, B - 44, 40, 44, I, 8) + kasten(194, B - 34, 44, 4, P) + kasten(194, B - 14, 44, 4, P) + pu(t, [5.6, 300, 6.6, 262], { blick: -1, g: 16, starr: 1, ...(da ? jubel(t) : {}) }).svg + baum(304, B, 170) + kasten(290, B - 110, 28, 110) + m.svg + (!da && n >= 0 ? D.text(X[n], 34, '?', 34, ROT) : '') + (da ? '' : X.slice(0, Math.max(0, n)).map(x => D.text(x, 34, '?', 22, I)).join('')); } },
});
/* ===== Stufe 1 · a6 In, aus, mit ===== */
Object.assign(SZENEN, {
  /* in – In urbe sumus. Zwei gehen durchs Tor; drinnen, innerhalb der Mauern, sind sie rot. */
  'a6-0': { dauer: 7.5, schluss: 4.6, alt: 'Zwei Wanderer gehen durch das Stadttor. Draußen sind sie schwarz; drinnen, zwischen den Mauern der Stadt, sind sie rot.', zeichne(t) {
    const W1 = [0, -30, 4, 190], W2 = [.5, -60, 4.6, 250], inn = x => x > 112;
    return flur() + D.haus(250, B, 70, 120, I, { schorn: 0 }) + tempel(320, B, 60, 110, I, 3) + kasten(340, 60, 20, B - 60) + vir(t, W1, { f: inn(k(t, ...W1)) ? ROT : I, g: 16, ...(t > 4.4 ? { av: [130, 160], kopf: -14 } : {}) }).svg + fem(t, W2, { f: inn(k(t, ...W2)) ? ROT : I, g: 16 }).svg + kasten(64, 40, 24, B - 40 - 76) + kasten(64, B - 150, 60, 30).replace('<rect', '<rect opacity="0"') + kasten(52, 30, 12, B - 30) + kasten(100, 30, 12, B - 30) + kasten(52, 30, 60, 12) + [52, 76, 100].map(x => kasten(x, 20, 12, 12)).join('') + kasten(64, 42, 36, B - 42 - 84); } },
  /* ad – Ad patrem venio. Das Kind läuft los – zum Vater hin (roter Pfeil), bis in seine Arme. */
  'a6-1': { dauer: 7, schluss: 3, alt: 'Ein Kind läuft los. Ein roter Pfeil zeigt zu seinem Vater hin; dort kommt es an und wird in die Arme genommen.', zeichne(t) {
    const p = k(t, .4, 0, 1.6, 1), c = pu(t, [1.6, 50, 4.4, 250], { renn: t > 1.6 && t < 4.4, haar: 'zopf', ...(t > 4.4 ? { av: [70, 90] } : {}) }), v = vir(t, 286, { blick: -1, av: k(t, 3.4, [10, 20], 4.4, [70, 84]), ah: k(t, 3.4, [-8, 6], 4.4, [56, 76]), rumpf: k(t, 3.6, 0, 4.4, 14) });
    return flur() + (p > .02 ? pfeil(80, B - 110, 80 + 176 * p, B - 110, 11, ROT) : '') + c.svg + v.svg + bart(v.kopf, 18, -1); } },
  /* a/ab – Ab urbe venio. Die Stadt bleibt zurück: Von ihr weg (roter Pfeil, der an der Mauer beginnt) führt sein Weg. */
  'a6-2': { dauer: 7, schluss: 3.4, alt: 'Ein Wanderer entfernt sich von der Stadt. Ein roter Pfeil beginnt an der Stadtmauer und zeigt von ihr weg in seine Richtung.', zeichne(t) {
    const p = k(t, .6, 0, 2.6, 1), w = vir(t, [0, 150, 6.6, 330], { g: 16, ah: [40, 150] });
    return flur() + mauer(0, 96, B, 90) + D.haus(30, B - 90, 44, 50, I, { schorn: 0 }) + tor(70, B, 30, 56, 1) + kreis(104, B - 120, 6, ROT) + (p > .02 ? pfeil(104, B - 120, 104 + 190 * p, B - 120, 11, ROT) : '') + w.svg + setz(w.hand2[0] - 8, w.hand2[1] - 30, linie('M0 0L18 40', 3) + kreis(-2, -4, 9)); } },
  /* e/ex – Ex urbe venit. Aus dem Inneren der Stadt heraus: Der Pfeil (rot) kommt durch das Tor, hinter ihm der Wanderer. */
  'a6-3': { dauer: 7, schluss: 3.6, alt: 'Ein roter Pfeil kommt aus dem offenen Stadttor heraus. Ihm folgt ein Mann, der aus der Stadt ins Freie tritt.', zeichne(t) {
    const p = k(t, .6, 0, 2.6, 1), x = k(t, 1.6, 150, 6, 330), w = mensch({ x, y: B, g: 16, kind: false, haar: 'locken', kleid: 'tunika', ...gang(x / 25) });
    return flur() + (x > 196 || t < 1.6 ? '' : w.svg) + mauer(0, 220, B, 110) + D.haus(40, B - 110, 50, 46, I, { schorn: 0 }) + D.haus(110, B - 110, 44, 56, I, { schorn: 0 }) + pf(`M150 ${B}V${B - 60}a25 25 0 0 1 50 0V${B}Z`, P) + (x > 150 && x <= 196 && t > 1.6 ? setz(0, 0, w.svg) : '') + (p > .02 ? pfeil(176, B - 46, 176 + 150 * p, B - 46, 11, ROT) : '') + (x > 196 ? w.svg : ''); } },
  /* cum – Cum amico venio. Erwartet wird einer; er kommt aber mit einem Freund (rot), Arm in Arm. */
  'a6-5': { dauer: 7.5, schluss: 3.6, alt: 'Eine Frau wartet an der Tür. Ein Mann kommt, und mit ihm, Arm in Arm, sein Freund; der Freund ist rot.', zeichne(t) {
    const W1 = [0, 420, 4, 222], a = vir(t, W1, { blick: -1, g: 17, starr: 1, av: [60, 100] }), b = vir(t, [0, 462, 4, 264], { f: ROT, blick: -1, g: 17, starr: 1, haar: 'locken', av: t > 4.4 ? wink(t) : [40, 90] }), f = fem(t, 110, { av: t > 4 ? [120, 150] : [20, 50], kopf: t > 3 ? -8 : 0 });
    return flur() + D.haus(40, B, 100, 150, I, { schorn: 0 }) + f.svg + b.svg + a.svg; } },
  /* per – Per urbem imus. Durch die ganze Stadt hindurch: zum einen Tor hinein, zwischen den Häusern durch, zum anderen hinaus (roter Pfeil). */
  'a6-6': { dauer: 8, schluss: 4.4, alt: 'Ein roter Pfeil führt durch die Stadt hindurch: links zum Tor hinein, zwischen den Häusern entlang und rechts wieder hinaus. Zwei Wanderer folgen ihm.', zeichne(t) {
    const p = k(t, .6, 0, 4, 1), W1 = [1, -30, 7.6, 380];
    return flur() + D.haus(120, B - 8, 50, 110, I, { schorn: 0 }) + tempel(184, B - 8, 60, 130, I, 3) + D.haus(246, B - 8, 46, 100, I, { schorn: 0 }) + kasten(60, B - 8, 240, 8) + vir(t, W1, { g: 14 }).svg + pu(t, [1.4, -60, 8, 350], { g: 12, haar: 'zopf' }).svg + kasten(56, 50, 18, B - 50 - 70) + kasten(286, 50, 18, B - 50 - 70) + [56, 286].map(x => kasten(x - 4, 42, 26, 12)).join('') + (p > .02 ? pfeil(10, B - 40, 10 + 336 * p, B - 40, 10, ROT) : ''); } },
  /* sine – Sine te non eo. Er geht los; neben ihm fehlt jemand (leerer roter Umriss). Er kehrt um und holt den Freund. */
  'a6-8': { dauer: 8.5, schluss: 2.6, alt: 'Ein Mann geht los. Neben ihm läuft nur ein leerer, rot gestrichelter Umriss: Dort fehlt jemand. Er kehrt um und holt seinen Freund; nun gehen sie zu zweit.', zeichne(t) {
    const W1 = [0, 150, 2.4, 230, 3.2, 230, 4.6, 130, 5.4, 130, 8.4, 330], m = vir(t, W1, { g: 17 }), x = k(t, ...W1), leer = t < 4.6, fr = t < 4.6 ? sed(62, { huefte: B - 36, haar: 'locken', g: 17 }) : vir(t, [4.6, 62, 5.4, 86, 8.4, 286], { haar: 'locken', g: 17, ...(t < 5.4 ? { av: [70, 90] } : {}) });
    const um = setz(x - 44, B, `<g fill="none" stroke="${ROT}" stroke-width="3" stroke-dasharray="5 5">` + `<circle cx="2" cy="-112" r="11"/><path d="M-9 -98h22l5 54h-32zM-6 -44v44M10 -44v44"/></g>`);
    return flur() + kasten(40, B - 32, 44, 6) + kasten(44, B - 28, 5, 28) + kasten(74, B - 28, 5, 28) + fr.svg + (leer ? um : '') + m.svg + (an(t, 2.4, 3.2) ? D.text(x + 4, B - 140, '?', 26) : ''); } },
  /* inter – Inter amicos sum. Links ein Freund, rechts ein Freund; zwischen ihnen (rot) der Dritte, Arm in Arm. */
  'a6-9': { dauer: 7.5, schluss: 3.6, alt: 'Zwei Freunde stehen mit etwas Abstand da. Ein Dritter kommt und stellt sich genau zwischen sie; er ist rot, und sie legen die Arme um ihn.', zeichne(t) {
    const a = vir(t, 120, { g: 17, av: k(t, 3.4, [10, 20], 4.2, [70, 96]) }), b = vir(t, 240, { g: 17, blick: -1, haar: 'locken', av: k(t, 3.4, [10, 20], 4.2, [70, 96]) }), m = pu(t, [.4, -30, 3.2, 180], { f: ROT, g: 16, ...(t > 4.2 ? jubel(t) : {}) });
    return flur() + (t > 3.2 ? pfeil(120, 40, 162, 40, 8, ROT) + pfeil(240, 40, 198, 40, 8, ROT) : '') + a.svg + b.svg + m.svg; } },
});
/* ===== Stufe 1 · a7 Jetzt, immer, oft ===== */
Object.assign(SZENEN, {
  /* nunc – Nunc tempus est. Das Wasser in der Uhr sinkt bis zur Marke (rot): jetzt! Das Horn ertönt, die Läufer starten. */
  'a7-1': { dauer: 7.5, schluss: 4.2, alt: 'In einer Wasseruhr sinkt der Spiegel bis zu einer roten Marke. In diesem Augenblick bläst der Mann ins Horn, und zwei Läufer rennen los.', zeichne(t) {
    const h = k(t, 0, 0, 3.6, 46), los = t > 3.6, b = vir(t, 250, { blick: -1, haar: 'locken', av: los ? [110, 150] : [40, 120], g: 16 }), w = i => pu(t, [3.6, 150 - i * 34, 6.4, -60 - i * 30], { renn: los, blick: -1, haar: i ? 'zopf' : 'kurz', ...(los ? {} : { rumpf: 30, av: [40, 40], ah: [-30, 20] }) });
    return flur() + kasten(292, B - 110, 40, 6) + kasten(296, B - 104, 32, 60, P, 0) + linie(`M296 ${B - 104}v64h32v-64`, 3) + kasten(298, B - 100 + h, 28, 58 - h, I) + kasten(286, B - 56, 52, 5, los ? ROT : ROT) + vieleck([[286, B - 60], [276, B - 53.5], [286, B - 47]], ROT) + kasten(304, B - 40, 16, 40) + (t < 3.6 ? tropf(312, B - 30 + (t * 40 % 20), .8, I) : strahl(312, B - 53, 30, 10, 8, ROT)) + w(0).svg + w(1).svg + b.svg + pf(`M${b.hand[0]} ${b.hand[1]}q-14 -2 -24 -14q-6 8 -4 16q14 6 28 4Z`) + (los && t < 5.4 ? [0, 1, 2].map(i => linie(`M${b.hand[0] - 36 - i * 9} ${b.hand[1] - 22 + i * 3}q-6 8 0 ${16 + i * 6}`, 2.2)).join('') : ''); } },
  /* tum – Tum rex erat. Der Alte erzählt vor dem zerbrochenen Thron: Damals (rot, in der Blase) saß hier ein König. */
  'a7-2': { dauer: 8, schluss: 4.6, alt: 'Ein alter Mann steht vor einem zerbrochenen, leeren Thron und erzählt einem Kind. In seiner Gedankenblase sitzt auf demselben Thron ein König: so war es damals.', zeichne(t) {
    const s = k(t, 1.6, 0, 2.8, 1), a = vir(t, 96, { haar: 'locken', rumpf: 14, av: t > 1.2 ? [70 + 10 * sin(t * 3), 120] : [20, 40] }), c = pu(t, 46, { haar: 'zopf', kopf: -10 }), kg = sed(0, { f: ROT, huefte: -40, g: 18 });
    return flur() + setz(290, B, thron(0, 0, I, -1), { dreh: 9 }) + vieleck([[254, B], [262, B - 12], [276, B]]) + linie(`M300 ${B - 84}l8 14l-10 6l8 12`, 2, P) + baum(338, B, 70) + c.svg + a.svg + bart(a.kopf, 18, 1) + linie(`M${a.hand2[0]} ${a.hand2[1] - 40}V${B}`, 3)
      + gedanke(206, 62, 62, 50, [a.kopf[0] + 10, a.kopf[1] - 14], setz(214, 104, thron(-4, 0, ROT, -1) + kg.svg + D.krone(kg.kopf[0], kg.kopf[1] - 13, .7, ROT), { k: .62 }), s); } },
  /* semper – Semper idem dicit. Drei Tage: jeden Tag dieselbe Sprechblase mit demselben Zeichen (rot); am dritten weiß der Zuhörer es vorher. */
  'a7-3': { dauer: 9, schluss: 7.6, halt: [{ t: 1.2, x: 132, y: 40, r: 30, alt: 'Auf das rote Zeichen tippen: Der nächste Tag kommt.' }, { t: 4.3, x: 132, y: 40, r: 30, alt: 'Noch einmal auf das rote Zeichen tippen: Der dritte Tag kommt.' }], alt: 'Sonne und Mond wechseln dreimal. Jeden Tag sagt der Redner dasselbe; die Sprechblase zeigt jedes Mal dasselbe rote Zeichen.', zeichne(t) {
    const T0 = [0, 3.1, 6.2], TL = 2.3, tag = T0.findIndex(d => t >= d && t < d + TL), g = 16, bog = u => [288 - 40 * cos(PI * u), 100 - 60 * sin(PI * u)];
    let o = flur(), n = T0.filter(d => t >= d + .15).length;
    if (tag >= 0) { const [x, y] = bog((t - T0[tag]) / TL); o += sonne(x, y, 11, I, t * .4); }
    else { const d = T0.find(d => t < d) || 9.3, [x, y] = bog((t - (d - .8)) / .8); o += mond(N(x), N(y), 11) + [[256, 44], [306, 30], [330, 66]].map(([a, b], i) => stern(a, b, 3 + sin(t * 5 + i))).join(''); }
    o += kasten(34, B - 20, 84, 20, null, 2) + [...Array(n)].map((_, i) => kasten(46 + i * 9, B - 15, 3, 10, P)).join('');
    const sp = tag >= 0 ? k(t - T0[tag], .35, 0, .7, 1, 1.9, 1, 2.2, 0) : 0, mued = k(t, 3.1, 0, 4, .5, 6.2, .5, 6.8, 1);
    const R = mensch({ x: 78, y: B - 20, g, kind: false, haar: 'kurz', kleid: 'tunika', av: k(sp, 0, [8, 18], 1, [112 + 8 * sin(t * 6), 150 + 10 * sin(t * 6)]), ah: [-8, 6], rumpf: -4 * sp });
    const vor = k(t, 6.3, 0, 6.6, 1, 7.3, 1, 7.6, 0);
    const H = mensch({ x: 208, y: B, g, kind: false, haar: 'locken', kleid: 'tunika', blick: -1, rumpf: 10 * mued, kopf: 16 * mued, av: k(vor, 0, [8, 18], 1, [60, 120]), ah: [-8 - 4 * mued, 6] });
    o += R.svg + bart(R.kopf, g, 1) + H.svg;
    return o + rede(132, 40, 32, 22, [R.kopf[0] + 13, R.kopf[1] - 5], fisch(132, 40, 1.2, ROT), sp) + rede(190, 52, 20, 14, [H.kopf[0] - 8, H.kopf[1] - 10], fisch(190, 52, .72, ROT), vor); } },
  /* saepe – Saepe te video. Immer wieder kommt der Nachbar vorbei; für jedes Mal ein Strich (rot) an der Wand. */
  'a7-4': { dauer: 8, schluss: 6, alt: 'Immer wieder geht derselbe Mann an der Frau vor ihrem Haus vorbei und grüßt. Für jedes Mal ritzt sie einen roten Strich in die Wand; es werden viele.', zeichne(t) {
    const n = Math.min(7, Math.floor(t / 1.1)), u = (t % 1.1) / 1.1, x = t < 7.7 ? -30 + u * 420 : 500, ritzt = n < 7 && u > .58, q = teil(u, .66, .92), X = i => i % 5 === 4 ? [[18 + (i - 4) * 7, 96], [50 + (i - 4) * 7, 78]] : [[23 + i * 7 - (i > 4 ? 3 : 0), 77], [23 + i * 7 - (i > 4 ? 3 : 0), 98]], fx = 80 + 18 * k(t, 3.3, 0, 4, 1);
    const st = (i, v) => { const [a, b] = X(i); return linie(`M${a[0]} ${a[1]}L${N(a[0] + (b[0] - a[0]) * v)} ${N(a[1] + (b[1] - a[1]) * v)}`, 3.4, ROT); }, [a, b] = X(Math.min(6, n)), kl = { g: 18, kind: false, haar: 'knoten', kleid: 'kleid' };
    const f = ritzt ? fuehrt([0, 1].map(i => a[i] + (b[i] - a[i]) * q), fx, { ...kl, blick: -1, stift: 'kreide', griff: [-11, 2] }) : fem(t, fx, { av: u > .25 && u < .55 ? wink(t) : [60, 110] });
    return flur() + kasten(0, 30, 64, B - 30) + kasten(64, 30, 16, 8) + [...Array(n)].map((_, i) => st(i, 1)).join('') + (ritzt && q > 0 ? st(n, q) : '') + f.svg + mensch({ x, y: B, g: 18, kind: false, haar: 'locken', kleid: 'tunika', ...gang(x / 28), ...(u > .2 && u < .55 ? { av: wink(t) } : {}) }).svg; } },
  /* deinde – Deinde in forum it. Erst wäscht er sich am Becken; dann (roter Pfeil) geht er zum Forum. */
  'a7-5': { dauer: 8, schluss: 4.4, alt: 'Ein Mann wäscht sich zuerst am Becken. Dann erscheint ein roter Pfeil, und er geht ihm nach zum Forum mit den Säulen.', zeichne(t) {
    const m = vir(t, [0, 70, 3.4, 70, 3.8, 82, 7, 268], { rumpf: t < 3 ? 26 : 0, ...(t < 3 ? { av: [60 + 20 * sin(t * 7), 60], ah: [50 - 20 * sin(t * 7), 56] } : {}) }), p = k(t, 3, 0, 4.2, 1);
    return flur() + kasten(96, B - 44, 30, 6, I, 2) + kasten(106, B - 40, 10, 40) + (t < 3 ? [0, 1, 2].map(i => tropf(100 + i * 9, B - 60 - 8 * Math.abs(sin(t * 6 + i)), .7, I)).join('') : '') + saeule(300, B, 150) + saeule(340, B, 150) + kasten(284, B - 157, 76, 8) + (p > .02 ? pfeil(140, B - 96, 140 + 126 * p, B - 96, 10, ROT) : '') + m.svg; } },
  /* dies – Dies longus est. Die Sonne (rot) geht auf und zieht ihren langen Bogen; unten wird den ganzen Tag gearbeitet. */
  'a7-6': { dauer: 8.5, schluss: 4.2, alt: 'Die rote Sonne geht links auf, zieht in einem langen Bogen über den Himmel und geht rechts unter. Unten hackt ein Bauer den ganzen Tag sein Feld.', zeichne(t) {
    const u = teil(t, .4, 8), x = 30 + 300 * u, y = B - 4 - 150 * sin(PI * u), b = schwingt(146, schlag(t, 1.25), { g: 15.5, l: 50, kind: false, kleid: 'tunika', ziel: [205, B - 10] });
    return [...Array(Math.floor(u * 30))].map((_, i) => { const v = i / 30; return kreis(30 + 300 * v, B - 4 - 150 * sin(PI * v), 1.6, ROT); }).join('') + sonne(x, y, 15, ROT, t * .4) + flur() + b.svg + feld(222, 340, B, I, 0, .6); } },
  /* nox – Nox venit. Die Sonne sinkt, es wird dunkel; Mond und Sterne (rot) erscheinen, die Lampe brennt, er legt sich schlafen. */
  'a7-7': { dauer: 8, schluss: 5.4, alt: 'Die Sonne geht unter, und der Himmel wird schwarz. Ein roter Mond und rote Sterne erscheinen; ein Mann zündet die Lampe an, gähnt und setzt sich aufs Bett.', zeichne(t) {
    const d = k(t, 1.2, 0, 3.6, 1), lieg = k(t, 5.6, 0, 6.6, 1), m = mensch({ x: 130 + 10 * lieg, y: B, g: 17, kind: false, haar: 'kurz', kleid: 'tunika', huefte: B - 71 + 21 * lieg, kopf: 26 * k(t, 6.8, 0, 7.6, 1), bv: [86 * lieg, 0], bh: [80 * lieg, -5 * lieg], av: t < 5.6 ? k(t, 4, [10, 20], 4.8, [80, 100], 5.6, [10, 20]) : k(t, 5.6, [10, 20], 6.4, [160, 172], 6.8, [160, 172], 7.4, [36, 70]), ah: t < 5.6 ? [-8, 6] : k(t, 5.6, [-8, 6], 6.4, [150, 168], 6.8, [150, 168], 7.4, [30, 66]) });
    return sonne(300, 60 + 150 * teil(t, 0, 3), 13, I, 0) + kasten(0, 0, 360, B).replace('<rect', `<rect opacity="${N(d)}"`) + (d > .4 ? setz(0, 0, mond(250, 54, 20, ROT) + [[60, 40, 5], [130, 70, 4], [180, 34, 6], [310, 100, 4], [96, 104, 3.4]].map(([a, b, r], i) => stern(a, b, r + sin(t * 4 + i), ROT)).join(''), { sicht: teil(d, .4, 1) }) : '') + kasten(0, B, 360, 28, I) + kasten(86, B - 36, 96, 8, d > .5 ? P : I, 3) + kasten(92, B - 30, 6, 30, d > .5 ? P : I) + kasten(170, B - 30, 6, 30, d > .5 ? P : I) + setz(0, 0, m.svg, { f: d > .5 ? P : I }).replace(/fill="#161616"/g, d > .5 ? `fill="${P}"` : `fill="${I}"`) + (t > 4.6 ? kreis(232, B - 40, 22, P).replace('<circle', '<circle opacity=".25"') + kasten(224, B - 30, 16, 30, P, 2) + pf(`M232 ${B - 32}q${5 + sin(t * 9)} -8 0 -18q-5 10 0 18Z`, P) : ''); } },
  /* annus – Multos annos manet. Einmal ringsum: Blüte, Laub, Frucht, Schnee – der Jahreskreis (rot) schließt sich, und wieder, und wieder. */
  'a7-8': { dauer: 9, schluss: 6.4, alt: 'Ein Baum blüht, trägt Laub, trägt Früchte und steht kahl im Schnee. Dabei schließt sich ein roter Kreis; für jeden vollen Kreis kommt ein roter Strich dazu.', zeichne(t) {
    const u = (t / 2.6) % 1, n = Math.min(3, Math.floor(t / 2.6)), j = Math.floor(u * 4), a = u * 2 * PI, R = 78;
    let o = flur() + pf(`M174 ${B}Q180 ${B - 50} 177 ${B - 96}L183 ${B - 96}Q182 ${B - 50} 188 ${B}Z`) + linie(`M180 ${B - 90}L150 ${B - 124}M180 ${B - 96}L212 ${B - 128}M180 ${B - 100}L180 ${B - 140}M164 ${B - 108}L146 ${B - 104}M198 ${B - 112}L218 ${B - 104}`, 4);
    const P3 = [[150, B - 124], [212, B - 128], [180, B - 140], [146, B - 104], [218, B - 104], [166, B - 116], [196, B - 120]];
    if (j === 0) o += P3.map(([x, y], i) => D.blume(x, y + 4, 0, { k: .5 }) + kreis(x, y, 4)).join(''); if (j === 1 || j === 2) o += P3.map(([x, y]) => kreis(x, y, 13)).join('') + kreis(180, B - 122, 22); if (j === 2) o += P3.slice(0, 5).map(([x, y]) => kreis(x + 4, y + 8, 4.4, P)).join(''); if (j === 3) o += [...Array(9)].map((_, i) => kreis(120 + i * 15, 40 + ((t * 40 + i * 37) % 130), 2.4)).join('') + kasten(150, B - 4, 60, 4, P, 2);
    o += `<path d="M${180} ${112 - R}A${R} ${R} 0 ${a > PI ? 1 : 0} 1 ${N(180 + sin(a) * R)} ${N(112 - cos(a) * R)}" fill="none" stroke="${ROT}" stroke-width="5" stroke-linecap="round"/>` + setz(180 + sin(a) * R, 112 - cos(a) * R, vieleck([[-8, -7], [8, 0], [-8, 7]], ROT), { dreh: a * 57.3 });
    return o + [...Array(n)].map((_, i) => kasten(296 + i * 12, 30, 5, 26, ROT, 1.5)).join('') + vir(t, 60, { g: 15, av: [40, 60] }).svg + bart([62, B - 106], 15 + n * 4, 1); } },
  /* tempus – Tempus fugit. Der Sand in der Uhr (rot) rinnt und rinnt; dann wachsen ihr Flügel, und sie fliegt davon. */
  'a7-9': { dauer: 8, schluss: 3.4, alt: 'In einer großen Sanduhr rinnt der Sand. Dann wachsen der Sanduhr Flügel, und sie fliegt davon; ein Mann greift vergeblich nach ihr.', zeichne(t) {
    const s = teil(t, 0, 4.4), fl = k(t, 4.4, 0, 5, 1), x = 200 + k(t, 5, 0, 8, 150), y = B - 8 - k(t, 5, 0, 8, 150) + (t > 5 ? 6 * sin(t * 9) : 0), m = vir(t, [0, 70, 5, 70, 7.4, 150], { av: t > 5 ? [140, 160] : [30, 60], kopf: t > 5 ? -20 : 0, haar: 'locken' });
    const uhr = kasten(-26, -84, 52, 7, ROT, 2) + kasten(-26, -4, 52, 7, ROT, 2) + pf('M-20 -77H20Q20 -52 3 -40Q20 -28 20 -4H-20Q-20 -28 -3 -40Q-20 -52 -20 -77Z', WEISS, ` stroke="${ROT}" stroke-width="3"`) + pf(`M${-16 + 13 * s} ${-74 + 30 * s}H${16 - 13 * s}Q10 -50 0 -42Q-10 -50 ${-16 + 13 * s} ${-74 + 30 * s}Z`, ROT) + pf(`M-17 -6H17Q${14} ${-6 - 22 * s} 0 ${-8 - 26 * s}Q-14 ${-6 - 22 * s} -17 -6Z`, ROT) + (s < 1 ? linie('M0 -42V-8', 1.6, ROT) : '');
    const fluegel = v => setz(v * 20, -50, form([[0, 0], [v * 34, -22 - 14 * sin(t * 12)], [v * 50, -4 - 14 * sin(t * 12)], [v * 30, 8], [v * 10, 10]], ROT, .2), { k: fl });
    return flur() + m.svg + setz(x, y, (fl > .02 ? fluegel(-1) + fluegel(1) : '') + uhr, { dreh: t > 5 ? 8 * sin(t * 5) : 0 }); } },
});
/* ===== Stufe 1 · a8 So, sehr, auch ===== */
Object.assign(SZENEN, {
  /* magis – Te magis amo. Zwei Schalen: In die eine kommt mehr (rot) – noch eins und noch eins; sie sinkt. */
  'a8-3': { dauer: 7.5, schluss: 4.6, alt: 'Auf einer Waage liegen links und rechts gleich viele Äpfel. Ein Kind legt rechts noch zwei rote Äpfel dazu; die Schale sinkt, dort ist mehr.', zeichne(t) {
    const n = Math.floor(k(t, 1.4, 0, 4, 2.4)), a = -9 * k(t, 1.8, 0, 4.4, 1), c = pu(t, 300, { blick: -1, haar: 'zopf', g: 16, av: t > 1 && t < 4 ? [100 + 20 * sin(t * 5), 110] : [10, 20] }), ap = (x, y, f) => kreis(x, y, 6, f) + linie(`M${x} ${y - 6}v-4`, 1.8, f);
    return flur() + c.svg + kasten(177, B - 110, 6, 110) + vieleck([[160, B], [180, B - 16], [200, B]]) + setz(180, B - 110, kasten(-70, -3, 140, 6) + linie('M-66 0v30M66 0v30', 1.6) + pf('M-86 30h40q-5 14 -20 14t-20 -14Z') + pf('M46 30h40q-5 14 -20 14t-20 -14Z') + ap(-74, 24, I) + ap(-60, 24, I) + ap(58, 24, I) + ap(72, 24, I) + (n > 0 ? ap(65, 13, ROT) : '') + (n > 1 ? ap(51, 13, ROT) + ap(79, 13, ROT) : ''), { dreh: -a }); } },
  /* etiam – Etiam pater venit. Die Mutter ist schon da – und auch der Vater (rot) kommt noch dazu. */
  'a8-4': { dauer: 7.5, schluss: 4.6, alt: 'Ein Kind sitzt am Tisch, die Mutter ist bei ihm. Dann geht die Tür auf, und auch der Vater kommt herein; er ist rot, und über ihm steht ein rotes Pluszeichen.', zeichne(t) {
    const v = vir(t, [2.4, 400, 5, 290], { f: ROT, blick: -1, starr: 1, av: t > 5 ? wink(t) : [10, 20] }), c = sitz(96, { kleid: 'tunika', haar: 'zopf', ...(t > 4.4 ? jubel(t) : {}) });
    return flur() + hocker(78, B, 36, 32) + tisch(120, B, 60, 44) + c.svg + fem(t, 210, { blick: t > 3 ? 1 : -1, av: t > 3.4 ? [80, 100] : [50, 90] }).svg + (t > 2.4 ? v.svg + bart(v.kopf, 18, -1, ROT) : '') + (t > 3.4 ? setz(v.kopf[0], v.kopf[1] - 40, kasten(-12, -3.500, 24, 7, ROT, 2) + kasten(-3.500, -12, 7, 24, ROT, 2), { k: 1 + .1 * sin(t * 8) }) : ''); } },
  /* simul – Simul veniunt. Zwei Läufer von zwei Seiten: Im selben Augenblick (rote Linie) sind beide am Ziel. */
  'a8-7': { dauer: 7, schluss: 4, alt: 'Von links und von rechts laufen zwei Läufer auf einen Pfahl in der Mitte zu. Beide schlagen genau im selben Augenblick an; eine rote Linie verbindet ihre Hände.', zeichne(t) {
    const an2 = t > 3.6, a = pu(t, [.4, -30, 3.6, 150], { g: 17, renn: t < 3.6, ...(an2 ? { av: [90, 96] } : {}) }), b = pu(t, [.4, 390, 3.6, 210], { g: 17, renn: t < 3.6, blick: -1, starr: 1, haar: 'locken', ...(an2 ? { av: [90, 96] } : {}) });
    return flur() + kasten(177, B - 130, 6, 130) + kreis(180, B - 134, 7) + a.svg + b.svg + (an2 ? linie(`M${N(a.hand[0])} ${N(a.hand[1])}L${N(b.hand[0])} ${N(b.hand[1])}`, 6, ROT) + kreis(a.hand[0], a.hand[1], 7, ROT) + kreis(b.hand[0], b.hand[1], 7, ROT) + strahl(180, a.hand[1], 22, 10, 10, ROT) : ''); } },
  /* satis – Satis est. Der Becher wird gefüllt, voller, voll – genug (rot)! Die Hand geht hoch: halt. */
  'a8-8': { dauer: 7.5, schluss: 4.6, alt: 'Eine Frau schenkt einem Mann den Becher ein. Als der Becher bis zum Rand voll ist, hebt er abwehrend die Hand; der volle Becher ist rot, und sie hört auf zu gießen.', zeichne(t) {
    const v = teil(t, .8, 4), voll = t > 4, a = sed(100, { av: [60, 100], ah: voll ? [130, 150] : [36, 70] }), f = fem(t, 232, { blick: -1, av: voll ? k(t, 4, [80, 60], 4.8, [40, 80]) : [80, 60], rumpf: voll ? 0 : 12 }), bx = a.hand[0] + 8, by = a.hand[1] + 6;
    return flur() + hocker(80, B, 40, 36) + a.svg + f.svg + setz(bx, by, pf('M-13 -30H13L9 0H-9Z', voll ? ROT : I) + pf(`M${-11.6 + 2.6 * (1 - v)} ${-27 + 24 * (1 - v)}H${11.6 - 2.6 * (1 - v)}L8 -2H-8Z`, voll ? ROT : P)) + amphora(f.hand[0] - 4, f.hand[1] + 6, I, .9, voll ? k(t, 4, -100, 4.8, 0) : -100) + (!voll ? linie(`M${N(f.hand[0] - 40)} ${N(f.hand[1] - 2)}Q${N(bx + 6)} ${N(f.hand[1])} ${N(bx)} ${N(by - 26)}`, 2.6) : strahl(bx, by - 16, 22, 9, 9, ROT)); } },
  /* quam – Maior est quam frater. Rücken an Rücken: Der eine ist größer als der andere – das rote Stück zeigt, um wie viel. */
  'a8-9': { dauer: 7.5, schluss: 4.4, alt: 'Zwei Brüder stellen sich Rücken an Rücken. Über dem Kopf des kleineren wird eine Linie zum größeren gezogen; das Stück, um das der eine größer ist als der andere, ist rot.', zeichne(t) {
    const a = vir(t, [0, 60, 2, 164], { g: 19, haar: 'locken' }), b = pu(t, [0, 300, 2, 196], { g: 15.5, blick: 1, starr: 1 }), p = k(t, 2.4, 0, 3.6, 1), ya = a.kopf[1] - 14, yb = b.kopf[1] - 12;
    return flur() + a.svg + b.svg + (p > .02 ? linie(`M${N(196 + 40 * p)} ${N(yb)}H${N(196 - 80 * p)}`, 2.4, I).replace('<path', '<path stroke-dasharray="5 5"') : '') + (t > 3.6 ? kasten(108, ya, 12, (yb - ya) * teil(t, 3.6, 4.4), ROT, 2) + linie(`M100 ${N(ya)}h28M100 ${N(yb)}h28`, 3, ROT) : ''); } },
});
/* ===== Stufe 1 · a9 Vor, hinter, mitten ===== */
Object.assign(SZENEN, {
  /* ante – Ante domum stat. Er kommt aus der Tür und stellt sich vor das Haus (rot markierter Platz davor). */
  'a9-0': { dauer: 7.5, schluss: 3.6, alt: 'Ein Mann kommt aus dem Haus und stellt sich genau davor. Er und der Platz vor dem Haus sind rot.', zeichne(t) {
    const m = vir(t, [.6, 180, 1.4, 180], { f: ROT, y: k(t, .6, B - 2, 2.4, B + 16), g: k(t, .6, 13, 2.4, 19), av: t > 3 ? [40, 150] : [10, 20] });
    return kasten(0, B - 6, 360, 34) + D.haus(180, B - 6, 220, 180, I, { schorn: 0 }) + (t > 2 ? `<ellipse cx="180" cy="${B + 14}" rx="${N(54 * teil(t, 2, 2.8))}" ry="7" fill="${ROT}" opacity=".9"/>` : '') + m.svg + (t > 3.4 ? pfeil(180, 20, 180, 20, 1) : ''); } },
  /* post – Post bellum pax est. Links der Krieg; danach (roter Pfeil) rechts der Friede: Handschlag, die Schwerter liegen am Boden. */
  'a9-1': { dauer: 8, schluss: 5.4, alt: 'Links kämpfen zwei mit Schwertern. Ein roter Pfeil führt nach rechts: Danach geben sich dieselben zwei die Hand, die Schwerter liegen am Boden.', zeichne(t) {
    const h = sin(t * 8), p = k(t, 2.6, 0, 3.8, 1), fr = t > 3.8, A = (x, bl, o) => leg(t, x, { g: 14, blick: bl, starr: 1, ...o });
    const a = A(46, 1, { ah: [80 + 30 * h, 110 + 30 * h] }), b = A(108, -1, { haar: 'locken', ah: [80 - 30 * h, 110 - 30 * h] });
    let o = flur() + linie(`M180 30V${B}`, 1.6).replace('<path', '<path stroke-dasharray="4 7"') + a.svg + b.svg + (t < 2.8 ? schwert(a.hand2[0], a.hand2[1], 50 + 20 * h, I, .8) + schwert(b.hand2[0], b.hand2[1], -50 + 20 * h, I, .8) + zick(78, B - 80, t, I, .8) : '');
    o += p > .02 ? pfeil(140, 40, 140 + 80 * p, 40, 11, ROT) : '';
    if (fr) { const c = vir(t, 250, { g: 14, av: [70, 92] }), d = vir(t, 300, { g: 14, blick: -1, haar: 'locken', av: [70, 92] }); o += c.svg + d.svg + schwert(232, B - 2, 90, I, .8) + schwert(318, B - 2, -90, I, .8) + vogel(276, 70 + 5 * sin(t * 3), 12, sin(t * 9)); }
    return o; } },
  /* apud – Apud amicum sum. Er klopft, der Freund bittet ihn herein; nun sitzt er (rot) bei ihm am Tisch. */
  'a9-2': { dauer: 8, schluss: 5.6, alt: 'Ein Mann geht ins Haus seines Freundes. Der Freund bittet ihn an den Tisch; nun sitzt der Gast bei ihm.', zeichne(t) {
    const e = k(t, 3.6, 0, 4.6, 1), x = k(t, 0, -30, 3.4, 150), g = mensch({ x, y: B, g: 17, kind: false, haar: 'kurz', kleid: 'tunika', f: ROT, ...(t < 3.4 ? gang(x / 26) : {}), boden: B, huefte: t > 3.6 ? B - 72 + 36 * e : undefined, ...(t > 3.6 ? { bv: [86 * e, 0], bh: [80 * e, -5 * e], av: k(t, 5, [30, 60], 5.8, [70, 110]) } : {}) }), f = sed(262, { blick: -1, haar: 'locken', av: t < 3 ? wink(t) : k(t, 5, [36, 70], 5.8, [70, 110]) });
    return flur() + vieleck([[70, 62], [215, 14], [360, 62], [360, 72], [70, 72]]) + kasten(78, 70, 12, 40) + kasten(346, 70, 14, B - 70) + hocker(128, B, 40, 36) + hocker(244, B, 40, 36) + tisch(176, B, 60, 50) + g.svg + f.svg + (t > 5.6 ? amphora(206, B - 50, I, .6) : ''); } },
  /* sub – Sub monte urbs est. Ein gewaltiger Berg; tief unter ihm, an seinem Fuß, die kleine Stadt (rot). */
  'a9-3': { dauer: 7.5, schluss: 4.6, alt: 'Ein gewaltiger Berg ragt auf. Ein Adler kreist am Gipfel; ganz unten, am Fuß des Berges, liegt klein eine rote Stadt.', zeichne(t) {
    const h = k(t, 0, .2, 2.6, 1), s = k(t, 3, 0, 4.2, 1);
    return flur() + setz(160, B, pf('M-170 0L-60 -120L-30 -96L10 -176L50 -120L80 -140L190 0Z'), { k: 1, ky: h }) + (h > .9 ? vogel(170 + 40 * cos(t), 34 + 10 * sin(t), 11, sin(t * 8)) : '') + setz(292, B, mauer(-40, 44, 0, 18, ROT) + D.haus(-18, -18, 26, 28, ROT, { schorn: 0 }) + D.haus(14, -18, 30, 34, ROT, { schorn: 0 }), { k: s }) + (s > .9 ? pfeil(292, 60, 292, 60 + 60 * teil(t, 4.4, 5.4), 8, ROT) : ''); } },
  /* contra – Contra hostes pugnant. Schild gegen Schild: Die Verteidiger stemmen sich gegen die Angreifer (rote Pfeile gegeneinander). */
  'a9-4': { dauer: 7.5, schluss: 3, alt: 'Zwei Reihen Soldaten drücken Schild gegen Schild. Zwei rote Pfeile zeigen gegeneinander.', zeichne(t) {
    const d = 7 * sin(t * 3); let o = flur();
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 2; i++) o += leg(t, 180 + s * (34 + i * 52) + d, { g: 17, blick: -s, starr: 1, sch: I, rumpf: 16, haar: i ? 'locken' : 'kurz', bv: [30, 0], bh: [-30, -20] }).svg;
    return o + pfeil(60, 40, 164 + d, 40, 12, ROT) + pfeil(300, 40, 196 + d, 40, 12, ROT); } },
  /* inde – Inde Romam venit. Fern liegt sein Dorf; von dort (roter Pfeil) kommt er in die Stadt. */
  'a9-5': { dauer: 8, schluss: 4.4, alt: 'Links in der Ferne liegt ein kleines Dorf. Von dort führt ein roter Pfeil zur Stadt rechts, und auf ihm kommt ein Wanderer an.', zeichne(t) {
    const p = k(t, .8, 0, 3.6, 1), w = vir(t, [1.2, 60, 6.4, 262], { y: k(t, 1.2, B - 40, 6.4, B), g: k(t, 1.2, 7, 6.4, 16) });
    return flur() + pf(`M0 ${B}V${B - 40}Q60 ${B - 60} 120 ${B - 30}T230 ${B}Z`) + [20, 40, 58].map(x => D.haus(x, B - 46, 16, 20, I, { schorn: 0 })).join('') + kreis(40, B - 50, 24, ROT).replace('<circle', '<circle fill-opacity="0" stroke="#c23b2a" stroke-width="3"') + tor(318, B, 40, 70, 1) + (p > .02 ? `<path d="M64 ${B - 60}Q170 ${B - 150} ${N(64 + 220 * p)} ${N(B - 60 + 20 * p - 150 * sin(PI * p) * .0)}" fill="none" stroke="none"/>` + pfeil(66, B - 78, 66 + 200 * p, B - 78 + 20 * p, 8, ROT) : '') + w.svg; } },
  /* locus – Hic locus mihi placet. Hier zu sonnig, dort zu steinig – aber dieser Platz (rot) unter dem Baum ist gut. */
  'a9-6': { dauer: 8, schluss: 5.6, alt: 'Ein Wanderer sucht einen Rastplatz. An zwei Stellen schüttelt er den Kopf; an der dritten, unter dem Baum, erscheint ein roter Fleck, und er setzt sich dorthin.', zeichne(t) {
    const e = k(t, 5.6, 0, 6.4, 1), x = k(t, 0, 30, 1.2, 70, 2, 70, 3, 150, 3.8, 150, 5, 246), m = mensch({ x, y: B, g: 16, kind: false, haar: 'kurz', kleid: 'tunika', ...((t < 1.2 || an(t, 2, 3) || an(t, 3.8, 5)) ? gang(x / 24) : {}), kopf: (an(t, 1.2, 2) || an(t, 3, 3.8)) ? 14 * sin(t * 9) : 0, boden: B, huefte: t > 5.6 ? B - 68 + 56 * e : undefined, ...(t > 5.6 ? { bv: [80 * e, -70 * e], bh: [60 * e, -20 * e], rumpf: -16 * e, ...jubel(t) } : {}) });
    return flur() + sonne(70, 44, 12, I, t) + [0, 1, 2, 3].map(i => pf(`M${130 + i * 14} ${B}l5 -10l6 10Z`)).join('') + baum(290, B, 140) + (t > 4.6 ? `<ellipse cx="246" cy="${B + 3}" rx="${N(40 * teil(t, 4.6, 5.4))}" ry="6" fill="${ROT}"/>` : '') + m.svg; } },
  /* pars – Magna pars urbis. Die Stadt aus sechs Häusern: Ein großer Teil davon (rot), vier Häuser, wird abgesteckt. */
  'a9-7': { dauer: 7.5, schluss: 5, alt: 'Eine Stadt aus sechs Häusern. Eine rote Klammer legt sich um vier davon, und diese vier werden rot: ein großer Teil der Stadt.', zeichne(t) {
    const n = Math.floor(k(t, 1.4, 0, 4.4, 4.4)), X = [34, 92, 150, 210, 268, 326], Hh = [86, 110, 96, 124, 90, 104], p = k(t, .6, 0, 4.4, 1);
    return flur() + X.map((x, i) => i === 1 ? tempel(x, B, 54, Hh[i], i < n ? ROT : I, 3) : D.haus(x, B, 54, Hh[i], i < n ? ROT : I, { schorn: 0 })).join('') + (p > .02 ? linie(`M6 44V30H${N(6 + 232 * p)}${p > .98 ? 'V44' : ''}`, 5, ROT) : ''); } },
  /* medius – In media urbe forum est. Häuser links, Häuser rechts; genau in der Mitte (rot) das Forum. */
  'a9-8': { dauer: 7.5, schluss: 4.4, alt: 'Links und rechts stehen Häuser. Zwei Pfeile wandern von beiden Enden aufeinander zu und treffen sich genau in der Mitte: Dort steht rot das Forum.', zeichne(t) {
    const p = k(t, .6, 0, 3, 1), m = t > 3;
    return flur() + [30, 84, 276, 330].map((x, i) => D.haus(x, B, 50, [84, 100, 96, 80][i], I, { schorn: 0 })).join('') + tempel(180, B, 110, 130, m ? ROT : I, 4) + pfeil(14, 30, 14 + 150 * p, 30, 9, ROT) + pfeil(346, 30, 346 - 150 * p, 30, 9, ROT) + (m ? kreis(180, 30, 7 + 2 * sin(t * 6), ROT) : ''); } },
  /* ibi – Ibi amicus meus est. „Wo ist er?“ – „Dort!“ Der Finger zeigt in die Ferne: Dort (rot) winkt der Freund vom Hügel. */
  'a9-9': { dauer: 7.5, schluss: 4.2, alt: 'Ein Mann hält Ausschau und zeigt dann mit ausgestrecktem Arm in die Ferne. Dort, auf dem Hügel, winkt klein und rot sein Freund.', zeichne(t) {
    const z = t > 2.4, m = vir(t, 70, { av: z ? [96, 100] : [118, 196 + 6 * sin(t * 4)], kopf: z ? -6 : 10 * sin(t * 2), hv: 'frei' }), f = mensch({ x: 300, y: 92, g: 7, kind: false, haar: 'kurz', kleid: 'tunika', blick: -1, f: ROT, av: wink(t) });
    return flur() + pf(`M190 ${B}Q260 ${B - 40} 300 ${B - 100}Q330 ${B - 60} 360 ${B - 50}V${B}Z`) + m.svg + (z ? setz(0, 0, f.svg, { sicht: teil(t, 2.4, 3) }) + [0, 1, 2, 3, 4].map(i => kreis(m.hand[0] + 16 + i * 30, m.hand[1] - 4 - i * 9, 2.6, ROT)).join('') : ''); } },
});
/* ===== Stufe 1 · a10 Nicht, niemand, also ===== */
Object.assign(SZENEN, {
  /* non – Non venit. Sie wartet auf ihn; der Erwartete wird durchgestrichen (rot): Er kommt nicht. */
  'a10-0': { dauer: 8, schluss: 5, alt: 'Eine Frau wartet am Weg, die Sonne sinkt. Rechts, wo jemand kommen sollte, steht nur ein gestrichelter Umriss; er wird rot durchgestrichen: Er kommt nicht. Sie geht ins Haus.', zeichne(t) {
    const f = fem(t, [0, 120, 6, 120, 7.6, 40], { av: t < 5 ? [118, 196] : undefined, kopf: t > 5 ? 14 : 0 }), F = t < 5 ? f : fem(t, [6, 120, 7.6, 40], { kopf: 14 }), x = k(t, 3.6, 0, 4.6, 1);
    return flur() + D.haus(40, B, 90, 140, I, { schorn: 0 }) + sonne(330, 30 + 150 * teil(t, 0, 8), 11, I, 0) + F.svg + setz(262, B, `<g fill="none" stroke="${I}" stroke-width="2.6" stroke-dasharray="5 5"><circle cx="0" cy="-116" r="12"/><path d="M-11 -100h22l6 56h-34zM-7 -44v44M9 -44v44"/></g>`) + kreuz(262, B - 62, 44, x, ROT, 8); } },
  /* nihil – Nihil video. Deckel auf, hineingeschaut: In der Truhe ist nichts (leerer roter Kreis). */
  'a10-1': { dauer: 7.5, schluss: 4.4, alt: 'Ein Mann öffnet eine große Truhe und beugt sich hinein. Sie ist leer; über der Truhe erscheint ein leerer roter Kreis mit einem Strich hindurch. Er zuckt mit den Schultern.', zeichne(t) {
    const auf = k(t, 1.2, 0, 2.2, 1), m = vir(t, [0, 30, 1.2, 126], { rumpf: k(t, 1.2, 0, 2, 20, 2.4, 36, 3.8, 36, 4.4, 0), av: t < 4.4 ? k(t, 1.2, [10, 20], 2, [60, 80]) : [100, 30], ah: t > 4.4 ? [90, 20] : [-8, 6], kopf: t > 4.4 ? 10 : 0 });
    return flur() + m.svg + kasten(170, B - 50, 90, 50, I, 3) + kasten(176, B - 44, 78, 38, P, 2) + setz(260, B - 50, kasten(-90, -12, 90, 12, I, 3), { dreh: 80 * auf }) + (t > 3 ? `<circle cx="215" cy="50" r="${N(22 * teil(t, 3, 3.6))}" fill="none" stroke="${ROT}" stroke-width="6"/>` + (t > 3.6 ? linie('M199 66L231 34', 6, ROT) : '') : ''); } },
  /* nemo – Nemo venit. Der Tisch ist gedeckt, vier Hocker stehen bereit: Auf keinem sitzt jemand (leere rote Umrisse). */
  'a10-2': { dauer: 8, schluss: 4.6, alt: 'Ein Gastgeber hat den Tisch gedeckt und wartet. Auf den vier Hockern erscheinen nur leere, rot gestrichelte Umrisse: Niemand ist gekommen. Er lässt den Kopf sinken.', zeichne(t) {
    const g = vir(t, 46, { g: 16, av: t < 3 ? [118, 196] : [10, 20], kopf: t > 4.6 ? 22 : 0, rumpf: t > 4.6 ? 8 : 0 }), um = x => setz(x, B - 30, `<g fill="none" stroke="${ROT}" stroke-width="3" stroke-dasharray="5 5"><circle cx="0" cy="-58" r="10"/><path d="M-9 -46h18l4 46h-26z"/></g>`);
    return flur() + sonne(320, 30 + 140 * teil(t, 0, 8), 10, I, 0) + [106, 160, 252, 306].map(x => hocker(x - 15, B, 30, 30)).join('') + tisch(176, B, 60, 46) + amphora(206, B - 46, I, .6) + g.svg + [106, 160, 252, 306].map((x, i) => t > 2.4 + i * .5 ? um(x) : '').join(''); } },
});
/* ===== Stufe 1 · a11 Alle, viele, einer ===== */
Object.assign(SZENEN, {
  /* omnis – Omnes veniunt. Das Horn ruft: Aus jedem der vier Häuser kommt jemand (rot) – alle. */
  'a11-0': { dauer: 8, schluss: 5.6, alt: 'Ein Mann bläst ins Horn. Aus jedem der vier Häuser kommt jemand heraus, bis alle beim Hornbläser stehen.', zeichne(t) {
    const b = vir(t, 180, { g: 15, av: t < 3.4 ? [110, 150] : [10, 20] }), H = [26, 96, 264, 334]; let o = flur() + H.map(x => D.haus(x, B, 56, 80, I, { schorn: 0 })).join('');
    H.forEach((x, i) => { const t0 = .8 + i * .7, z = [126, 152, 208, 236][i]; if (t > t0) o += (i % 2 ? fem : i ? pu : vir)(t, [t0, x, t0 + 1.8, z], { f: ROT, g: i === 2 ? 13 : 15, haar: ['locken', 'knoten', 'zopf', 'knoten'][i], starr: 1, blick: x < 180 ? 1 : -1 }).svg; });
    return o + b.svg + pf(`M${b.hand[0]} ${b.hand[1]}q14 -2 24 -14q6 8 4 16q-14 6 -28 4Z`) + (t < 3.4 ? [0, 1, 2].map(i => linie(`M${b.hand[0] + 36 + i * 9} ${b.hand[1] - 22 + i * 3}q6 8 0 ${16 + i * 6}`, 2.2)).join('') : ''); } },
  /* multus – Multi homines adsunt. Erst steht einer da; dann kommen viele (rot), immer mehr, bis kein Platz mehr ist. */
  'a11-1': { dauer: 8, schluss: 6, alt: 'Erst steht ein einzelner Mann auf dem Platz. Dann kommen immer mehr Menschen dazu, bis der ganze Platz voll ist.', zeichne(t) {
    let o = flur() + vir(t, 40, { g: 15, kopf: t > 2 ? -10 : 0, av: t > 5 ? [150, 170] : [10, 20] }).svg;
    for (let i = 0; i < 13; i++) { const x = 96 + (i * 67 % 250), t0 = .6 + i * .4, y = B - (i % 3) * 3; o += (i % 3 === 1 ? fem : i % 3 ? pu : vir)(t, [t0, 400, t0 + 1.5, x], { f: ROT, y, g: i % 3 === 2 ? 12 : 13.5 + (i % 2), blick: -1, starr: 1, haar: ['kurz', 'knoten', 'zopf', 'locken'][i % 4] }).svg; }
    return o; } },
  /* magnus – Roma urbs magna est. Der Wanderer verlässt sein Dorf aus drei Hütten – und steht vor der großen Stadt (rot). */
  'a11-2': { dauer: 8, schluss: 5.6, alt: 'Ein Wanderer geht aus einem winzigen Dorf mit drei Hütten los. Vor ihm wächst eine riesige Stadt in die Höhe; er staunt.', zeichne(t) {
    const s = k(t, 2, 0, 5, 1), w = vir(t, [0, 64, 4.6, 120], { g: 13, ...(t > 5 ? { kopf: -24, av: [150, 172], ah: [140, 166] } : {}) });
    return flur() + [10, 34, 56].map(x => D.haus(x, B, 22, 26, I, { schorn: 0 })).join('') + setz(250, B, setz(0, 0, mauer(-100, 110, 0, 90, ROT) + tor(-56, 0, 30, 60, 1, ROT) + D.haus(-40, -90, 60, 60, ROT, { schorn: 0 }) + D.haus(30, -90, 70, 78, ROT, { schorn: 0 }) + tempel(86, -90, 56, 70, ROT, 3) + kasten(-92, -150, 16, 60, ROT)), { k: 1, ky: Math.max(.02, s) }) + w.svg; } },
  /* totus – Tota urbs gaudet. Erst leuchtet ein Haus, dann das nächste – am Ende ist die ganze Stadt (rot) beim Fest. */
  'a11-3': { dauer: 8, schluss: 6, alt: 'In einer Stadt wird ein Haus nach dem anderen rot, vom ersten bis zum letzten. Am Ende ist die ganze Stadt rot, und Blüten regnen herab.', zeichne(t) {
    const n = k(t, .6, 0, 5, 6.2), X = [34, 92, 150, 210, 268, 326], Hh = [86, 110, 96, 124, 90, 104];
    return flur() + X.map((x, i) => i === 3 ? tempel(x, B, 54, Hh[i], i < n ? ROT : I, 3) : D.haus(x, B, 54, Hh[i], i < n ? ROT : I, { schorn: 0 })).join('') + (t > 5 ? konf(t, 5, ROT) : '') + (t > 5 ? pu(t, 120, { g: 11, y: B, ...jubel(t) }).svg + fem(t, 240, { g: 12, ...jubel(t + 1) }).svg : ''); } },
  /* solus – Solus maneo. Vier stehen beisammen; drei gehen fort, einer (rot) bleibt allein zurück. */
  'a11-4': { dauer: 8.5, schluss: 3.8, alt: 'Vier Menschen stehen beisammen. Drei gehen fort, einer bleibt allein zurück und lässt den Kopf sinken.', zeichne(t) {
    const red = t < 1.3 ? sin(t * 7) : 0, sink = k(t, 5.2, 0, 6.4, 1), w = t > 2 && t < 4.6 ? wink(t) : null;
    let o = flur() + saeule(24, B, 150) + kasten(0, B - 8, 44, 8);
    [[[1.3, 236, 5, 404], pu, { haar: 'zopf', g: 15 }], [[1.6, 190, 5.6, 404], fem, {}], [[2, 138, 6.2, 404], vir, { haar: 'locken', g: 18.5 }]].forEach(([W2, f, o2]) => { if (k(t, ...W2) < 398) o += f(t, W2, { blick: -1, ...o2, ...(t < 1.3 ? { av: [20 + 8 * red, 56 + 16 * red] } : {}) }).svg; });
    return o + vir(t, 78, { f: ROT, g: 19, rumpf: 9 * sink, kopf: 22 * sink, av: w || (t < 1.3 ? [24 - 8 * red, 60] : k(t, 4.6, [150, 168], 5.3, [8, 18])) }).svg + (t > 6.4 ? setz(380 - (t - 6.4) / 2.1 * 300, B - 6 - 14 * Math.abs(sin((t - 6.4) * 4.3)), pf('M0 0Q7 -6 15 0Q7 6 0 0Z'), { dreh: (t - 6.4) * 240 }) : ''); } },
  /* unus – Unus amicus manet. Als das Unglück kommt, gehen die Freunde; ein einziger (rot) bleibt bei ihm sitzen. */
  'a11-5': { dauer: 8, schluss: 5.4, alt: 'Ein Mann sitzt traurig vor seinem zerbrochenen Krug. Seine Bekannten gehen einer nach dem anderen fort; ein Einziger bleibt und setzt sich zu ihm.', zeichne(t) {
    const s = sed(120, { boden: B, huefte: B - 36, kopf: 24, rumpf: 16, av: [50, 150] }), e = k(t, 4.8, 0, 5.6, 1), u = mensch({ x: 176, y: B, g: 18, kind: false, haar: 'locken', kleid: 'tunika', blick: -1, f: ROT, boden: B, huefte: B - 76 + 40 * e, bv: [86 * e, 0], bh: [80 * e, -5 * e], av: k(t, 5.6, [10, 20], 6.4, [70, 80]) });
    let o = flur() + kasten(96, B - 32, 110, 6) + kasten(100, B - 28, 5, 28) + kasten(196, B - 28, 5, 28) + pf(`M60 ${B}l4 -18l8 8l6 -12l8 22Z`) + pf(`M84 ${B}q6 -8 14 0Z`);
    [[1.2, 228], [2.2, 272], [3.2, 316]].forEach(([t0, x], i) => { if (k(t, t0, x, t0 + 2.4, 420) < 400) o += (i === 1 ? fem : vir)(t, [t0, x, t0 + 2.4, 420], { g: 17, haar: i ? 'kurz' : 'knoten', blick: -1 }).svg; });
    return o + s.svg + u.svg; } },
  /* duo – Duo fratres habeo. Erst kommt ein Bruder (rot), dann noch einer (rot): zwei. Die Schwester zählt an den Fingern mit. */
  'a11-6': { dauer: 7.5, schluss: 4.8, alt: 'Ein Mädchen steht da. Erst kommt ein Bruder und stellt sich neben sie, dann ein zweiter. Über ihnen erscheinen zwei rote Punkte: zwei.', zeichne(t) {
    const m = pu(t, 96, { haar: 'zopf', av: t > 4.6 ? [120, 150] : [10, 20] });
    return flur() + m.svg + pu(t, [.6, 400, 2.4, 190], { f: ROT, blick: -1, g: 16 }).svg + (t > 2.6 ? pu(t, [2.6, 400, 4.4, 252], { f: ROT, blick: -1, g: 16, haar: 'locken' }).svg : '') + (t > 2.4 ? kreis(190, 50, 9, ROT) : '') + (t > 4.4 ? kreis(252, 50, 9, ROT) : ''); } },
  /* primus – Primus venit. Wettlauf: Einer (rot) reißt als Erster das Zielband. */
  'a11-7': { dauer: 7.5, schluss: 4.4, alt: 'Drei laufen um die Wette. Einer liegt vorn und reißt als Erster das Zielband durch; die anderen kommen danach an.', zeichne(t) {
    const X = v => [0, -40 - v * 60, 4.2 + v * .9, 300 - v * 4, 5.4 + v * .9, 330 - v * 46], z = t > 4.2, a = vir(t, X(0), { f: ROT, g: 17, renn: t < 4.2, ...(z ? jubel(t) : {}) });
    return flur() + kasten(296, B - 110, 5, 110) + (z ? linie(`M298 ${B - 78}q8 14 4 30`, 3) + linie(`M${a.bauch[0] - 4} ${a.bauch[1] - 10}q-14 6 -22 22`, 3) : linie(`M298 ${B - 78}L346 ${B - 78}`, 3)) + kasten(344, B - 110, 5, 110) + vir(t, X(2), { g: 17, renn: t < 6, haar: 'locken' }).svg + pu(t, X(1), { g: 16, renn: t < 5.1, haar: 'zopf' }).svg + a.svg + (z ? kranz(a.kopf, 17, ROT) : ''); } },
  /* alius – Alii manent, alii fugiunt. Der Wolf kommt: Die einen bleiben stehen, die anderen (rot) laufen davon. */
  'a11-8': { dauer: 7.5, schluss: 4, alt: 'Ein Wolf kommt aus dem Wald. Zwei Hirten bleiben mit ihren Stöcken stehen, zwei andere laufen davon.', zeichne(t) {
    const wx = k(t, .8, 400, 3.4, 300, 5.4, 300, 7, 420), fl = t > 2.4, S2 = (x, o) => vir(t, x, { g: 16, blick: 1, av: fl ? [80, 100] : [20, 50], ...o }), F = (x0, f, o) => f(t, [2.4, x0, 5.6, x0 - 190], { f: ROT, g: 16, renn: fl, blick: fl ? -1 : 1, ...o });
    const a = S2(196, {}), b = S2(236, { haar: 'locken' });
    return flur() + baum(338, B, 150) + F(110, vir, { haar: 'locken' }).svg + F(150, fem, {}).svg + a.svg + linie(`M${a.hand[0]} ${a.hand[1] + 30}l8 -70`, 3.4) + b.svg + linie(`M${b.hand[0]} ${b.hand[1] + 30}l8 -70`, 3.4) + D.hund(wx, B, { blick: t > 5.4 ? 1 : -1, ph: (t > .8 && t < 3.4) || t > 5.4 ? t * 3 : undefined, k: 1.15 }); } },
  /* alter – Alter frater manet. Zwei Brüder am Scheideweg: Der eine (rot) bleibt sitzen, der andere zieht los. */
  'a11-9': { dauer: 7.5, schluss: 4.4, alt: 'Zwei Brüder, die sich gleichen, stehen nebeneinander. Der eine setzt sich auf den Stein und bleibt, der andere nimmt sein Bündel und geht fort.', zeichne(t) {
    const e = k(t, 1.6, 0, 2.6, 1), a = mensch({ x: 120, y: B, g: 17, kind: false, haar: 'locken', kleid: 'tunika', f: ROT, boden: B, huefte: B - 72 + 38 * e, bv: [86 * e, 0], bh: [80 * e, -5 * e], av: t > 3 && t < 5.4 ? wink(t) : [20, 50] }), b = vir(t, [0, 176, 2.6, 176, 7, 400], { g: 17, haar: 'locken', ah: [40, 150], ...(an(t, 2, 2.6) ? { av: wink(t) } : {}) });
    return flur() + kasten(90, B - 32, 50, 32, I, 6) + a.svg + b.svg + setz(b.hand2[0] - 10, b.hand2[1] - 34, linie('M0 0L22 44', 3) + kreis(-2, -4, 11)); } },
});
/* ===== Stufe 1 · a12 So groß, wie viel ===== */
Object.assign(SZENEN, {
  /* quantus – Quanta est urbs? Wie groß? Der Vermesser legt das Maß (rot, mit Fragezeichen) an die Stadtmauer. */
  'a12-1': { dauer: 7.5, schluss: 4.4, alt: 'Ein Mann steht vor einer Stadtmauer und überlegt. Ein roter Doppelpfeil mit Fragezeichen wächst an der Mauer entlang von einem Ende zum anderen: Wie groß ist die Stadt?', zeichne(t) {
    const p = k(t, 1.4, 0, 4, 1), m = vir(t, [0, 20, 1.4, 60], { g: 15, av: t > 1.4 ? [60, 170] : [10, 20], kopf: t < 1.4 ? 0 : -8 });
    return flur() + mauer(110, 350, B, 70) + tor(160, B, 30, 54, 1) + D.haus(236, B - 70, 46, 50, I, { schorn: 0 }) + tempel(304, B - 70, 50, 60, I, 3) + m.svg + (p > .02 ? pfeil(230, 30, 230 + 116 * p, 30, 8, ROT) + pfeil(230, 30, 230 - 116 * p, 30, 8, ROT) + D.text(230, 24, '?', 24, ROT) : ''); } },
  /* ceteri – Ceteri manent. Zwei von fünf gehen fort; die übrigen (rot) bleiben. */
  'a12-3': { dauer: 7.5, schluss: 4.6, alt: 'Fünf Menschen stehen beisammen. Zwei gehen fort; die drei, die übrig bleiben, werden rot.', zeichne(t) {
    const R = t > 3.6 ? ROT : I;
    return flur() + vir(t, [1, 250, 4.4, 420], { haar: 'locken', g: 17 }).svg + fem(t, [1.4, 296, 4.8, 440], { g: 17 }).svg + vir(t, 70, { f: R, g: 17, av: t > 1 && t < 3.6 ? wink(t) : [10, 20] }).svg + fem(t, 124, { f: R, g: 17 }).svg + pu(t, 174, { f: R, g: 14, haar: 'zopf' }).svg + (t > 3.6 ? linie(`M40 ${B + 12}H206`, 5, ROT) : ''); } },
  /* pauci – Pauci veniunt. Sechs Hocker stehen bereit; es kommen nur wenige (rot): zwei. */
  'a12-4': { dauer: 7.5, schluss: 5, alt: 'Ein Gastgeber hat sechs Hocker aufgestellt. Es kommen aber nur zwei Gäste und setzen sich; vier Hocker bleiben leer, und der Gastgeber zuckt mit den Schultern.', zeichne(t) {
    const S2 = (x, t0, o) => { const e = k(t, t0 + 1.6, 0, t0 + 2.4, 1), xx = k(t, t0, 400, t0 + 1.6, x); return mensch({ x: xx, y: B, g: 15, kind: false, kleid: 'tunika', blick: -1, f: ROT, ...(e < .01 ? gang(xx / 22) : {}), boden: B, huefte: e > .01 ? B - 62 + 32 * e : undefined, ...(e > .01 ? { bv: [86 * e, 0], bh: [80 * e, -5 * e] } : {}), ...o }).svg; };
    return flur() + [86, 132, 178, 224, 270, 316].map(x => hocker(x - 14, B, 28, 30)).join('') + vir(t, 36, { g: 16, av: t > 5 ? [100, 30] : [70, 100], ah: t > 5 ? [90, 20] : [-8, 6], kopf: t > 5 ? 10 : 0 }).svg + S2(132, .6, { haar: 'kurz' }) + S2(224, 1.4, { haar: 'locken' }); } },
  /* uterque – Uterque frater venit. Die Mutter ruft: Von links kommt der eine Bruder, von rechts der andere – beide (rot). */
  'a12-5': { dauer: 7.5, schluss: 4.4, alt: 'Eine Mutter steht in der Mitte und breitet die Arme aus. Von links kommt ein Sohn, von rechts der andere; beide sind rot und laufen in ihre Arme.', zeichne(t) {
    const m = fem(t, 180, { av: k(t, .4, [10, 20], 1.2, [80, 96]), ah: k(t, .4, [-8, 6], 1.2, [-80, -96]) });
    return flur() + pu(t, [.8, -30, 4, 146], { f: ROT, g: 16, renn: t < 4 }).svg + pu(t, [.8, 390, 4, 214], { f: ROT, g: 16, renn: t < 4, blick: -1, starr: 1 }).svg + m.svg + (t > 4.2 ? kreis(146, 40, 8, ROT) + kreis(214, 40, 8, ROT) : ''); } },
  /* mille – Mille milites veniunt. Reihe um Reihe, bis tausend Soldaten (rote Punkte) das ganze Feld füllen. */
  'a12-6': { dauer: 8, schluss: 6.4, alt: 'Ein Späher schaut aufs Feld. Reihe um Reihe erscheinen rote Punkte, jeder ein Soldat, bis das ganze Feld voll ist: fünfundzwanzig Reihen zu je vierzig, tausend.', zeichne(t) {
    const n = Math.floor(k(t, .6, 0, 6, 25.4)); let o = '';
    for (let r = 0; r < n; r++) o += `<path d="M84 ${16 + r * 7}H352" stroke="${ROT}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0.1 6.77" fill="none"/>`;
    return o + kasten(0, B, 360, 28) + kasten(20, B - 70, 44, 70) + vir(t, 42, { y: B - 70, g: 13, av: t < 6 ? [118, 196] : [150, 170], ah: t < 6 ? [10, 20] : [140, 165] }).svg; } },
  /* longus – Via longa est. Ein kurzer Pfad zur Hütte – und der lange Weg (rot), der sich bis zur fernen Stadt windet. */
  'a12-7': { dauer: 8, schluss: 4.6, alt: 'Ein Wanderer steht an einer Gabelung. Ein kurzer schwarzer Pfad führt zur nahen Hütte; ein langer roter Weg windet sich in vielen Kurven bis zu einer fernen Stadt.', zeichne(t) {
    const p = k(t, 1, 0, 4.4, 1), L = 520, m = vir(t, 50, { g: 14, kopf: t > 4.4 ? 16 : -6, av: t > 4.4 ? [30, 40] : [80, 100], rumpf: t > 4.4 ? 10 : 0 });
    return flur() + D.haus(120, B, 36, 44, I, { schorn: 0 }) + linie(`M62 ${B + 8}H104`, 5) + `<path d="M62 ${B + 6}Q140 ${B - 30} 110 ${B - 70}T200 ${B - 110}T170 ${B - 150}T330 ${B - 150}" fill="none" stroke="${ROT}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${N(L * p)} ${L}"/>` + (p > .97 ? setz(338, B - 150, mauer(-16, 16, 0, 12) + D.haus(0, -12, 16, 18, I, { schorn: 0 })) : '') + m.svg; } },
  /* altus – Mons altus est. Der Berg (rot) wächst und wächst; unten steht winzig ein Mensch und legt den Kopf in den Nacken. */
  'a12-8': { dauer: 7.5, schluss: 4.6, alt: 'Ein roter Berg wächst höher und höher, bis er fast das ganze Bild füllt. Unten steht winzig ein Mensch und legt den Kopf in den Nacken.', zeichne(t) {
    const h = k(t, .4, .12, 4.4, 1);
    return setz(200, B, pf('M-190 0L-70 -110L-36 -84L0 -176L44 -112L70 -130L160 0Z', ROT) + pf('M0 -176L-16 -136L-4 -142L6 -128L18 -146Z', P), { k: 1, ky: h }) + flur() + mensch({ x: 40, y: B, g: 6, kind: false, haar: 'kurz', kleid: 'tunika', kopf: -30 * h, av: h > .9 ? [150, 170] : [10, 20] }).svg + (h > .9 ? vogel(150 + 20 * cos(t), 24 + 4 * sin(t), 8, sin(t * 8)) : ''); } },
  /* numerus – Magnus numerus hostium. Helm um Helm taucht hinter dem Hügel auf; der Späher zählt mit: die Zahl (rote Striche) wächst. */
  'a12-9': { dauer: 8, schluss: 6, alt: 'Hinter einem Hügel taucht ein Helm nach dem anderen auf. Ein Späher zählt mit: Für jeden Helm kommt oben ein roter Strich dazu, immer fünf als Bündel.', zeichne(t) {
    const n = Math.floor(k(t, .6, 0, 6, 12.4)), s = vir(t, 46, { g: 15, av: [100, 120 + 16 * sin(t * 8)] }); let o = '';
    for (let i = 0; i < n; i++) o += helm([150 + i * 17, B - 44 - 16 * sin(i * .26 * PI / 3.2)], 11, -1, I);
    return o + flur() + pf(`M110 ${B}Q230 ${B - 96} 360 ${B - 20}V${B}Z`) + s.svg + [...Array(n)].map((_, i) => i % 5 === 4 ? linie(`M${96 + (i - 4) * 9 + Math.floor(i / 5) * 12} 50L${138 + (i - 4) * 9 + Math.floor(i / 5) * 12} 28`, 3.4, ROT) : kasten(100 + i * 9 + Math.floor(i / 5) * 12, 26, 4, 26, ROT, 1.5)).join(''); } },
});
/* ===== Stufe 1 · a13 Gut, wahr, treu ===== */
Object.assign(SZENEN, {
  /* bonus – Amicus bonus es. Dem einen ist das Brot heruntergefallen; der andere (rot) bricht seines und teilt. */
  'a13-0': { dauer: 7.5, schluss: 4.6, alt: 'Einem Jungen fällt sein Brot in den Schmutz, er lässt den Kopf hängen. Sein Freund bricht das eigene Brot in zwei Hälften und gibt ihm eine davon.', zeichne(t) {
    const a = pu(t, 120, { g: 16, haar: 'locken', kopf: t > 1 && t < 4.4 ? 20 : 0, av: t > 4.4 ? [70, 100] : t < 1 ? [60, 100] : [10, 20], ...(t > 5.4 ? jubel(t) : {}) }), b = pu(t, [.6, 400, 2.6, 216], { f: ROT, g: 16, blick: -1, av: k(t, 2.6, [50, 110], 4.4, [80, 96], 5.2, [50, 110]), ah: [44, 104] }), br = (x, y, hw) => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${hw}" ry="6.500" fill="${I}"/>`;
    return flur() + a.svg + b.svg + (t < 1 ? br(a.hand[0], a.hand[1] - 4, 11) : br(138, B - 4, 11) + linie(`M126 ${B + 4}h26`, 1.6, P)) + (t < 3.4 ? (t > .6 ? br(b.hand[0], b.hand[1] - 4, 11) : '') : br(b.hand2[0] + 2, b.hand2[1] - 4, 6) + br(t > 4.6 ? a.hand[0] : b.hand[0], (t > 4.6 ? a.hand[1] : b.hand[1]) - 4, 6)); } },
  /* malus – Homo malus est. Er (rot) reißt dem Kind das Brot aus der Hand und geht lachend davon; das Kind weint. */
  'a13-1': { dauer: 7.5, schluss: 3.6, alt: 'Ein Kind hält ein Brot. Ein roter Mann kommt, reißt es ihm aus der Hand und geht damit fort; das Kind weint.', zeichne(t) {
    const c = pu(t, 110, { g: 14, haar: 'zopf', av: t < 3 ? [70, 100] : [150, 200], ah: t < 3 ? [-8, 6] : [140, 196], kopf: t > 3 ? 18 : 0 }), m = vir(t, [0, 400, 2.4, 156, 3.2, 156, 6.4, 420], { f: ROT, haar: 'locken', blick: t < 3.2 ? -1 : 1, starr: t < 3.2 ? 1 : 0, av: t < 3.2 ? k(t, 2, [10, 20], 2.8, [70, 80]) : [120, 150], rumpf: k(t, 2.4, 0, 2.8, 20, 3.2, 0) }), bei = t > 2.8;
    return flur() + c.svg + m.svg + `<ellipse cx="${N(bei ? m.hand[0] : c.hand[0])}" cy="${N((bei ? m.hand[1] : c.hand[1]) - 4)}" rx="11" ry="6.500" fill="${I}"/>` + (t > 3.2 ? [0, 1].map(i => tropf(c.kopf[0] + 8, c.kopf[1] + 4 + ((t * 30 + i * 14) % 28), .6, I)).join('') : ''); } },
  /* miser – Cur tam miser es? Der Krug zerbricht, es regnet auf ihn: Elend (rot) sitzt er zusammengesunken da. */
  'a13-3': { dauer: 7.5, schluss: 4.6, alt: 'Einem Mann zerbricht der Krug, und es beginnt auf ihn zu regnen. Er sinkt auf einen Stein, stützt den Kopf in die Hände und wird rot: Es geht ihm elend.', zeichne(t) {
    const e = k(t, 2.4, 0, 3.4, 1), m = mensch({ x: 170, y: B, g: 18, kind: false, haar: 'kurz', kleid: 'tunika', f: t > 3 ? ROT : I, boden: B, huefte: B - 76 + 40 * e, bv: [86 * e, 0], bh: [80 * e, -5 * e], rumpf: 26 * e, kopf: 30 * e, av: t < 1.2 ? [50, 96] : k(t, 2.4, [10, 20], 3.4, [70, 170]), ah: k(t, 2.4, [-8, 6], 3.4, [60, 166]) });
    return flur() + kasten(140, B - 32, 50, 32, I, 6) + (t < 1.2 ? amphora(m.hand[0], m.hand[1] + 30, I, .9) : pf(`M210 ${B}l4 -18l8 8l6 -12l8 22Z`) + pf(`M240 ${B}q6 -8 14 0Z`)) + (t > 2 ? wolke(170, 34, 1.6) + [...Array(7)].map((_, i) => linie(`M${130 + i * 13} ${52 + ((t * 90 + i * 31) % 80)}l-3 9`, 2)).join('') : '') + m.svg; } },
  /* virtus – Virtus militum magna est. Ein einziger Soldat (rot) stellt sich auf der Brücke dreien entgegen und weicht nicht. */
  'a13-4': { dauer: 8, schluss: 3.6, alt: 'Auf einer schmalen Brücke stellt sich ein einzelner roter Soldat drei Angreifern entgegen. Er weicht nicht zurück; die drei kehren um.', zeichne(t) {
    const W = i => [.6, 400 + i * 40, 3, 232 + i * 44, 5, 232 + i * 44, 7.4, 420 + i * 40], h = leg(t, [0, 40, 1.6, 150], { f: ROT, sch: ROT, sp: ROT, stoss: t > 3 && t < 5 ? 5 * Math.max(0, sin(t * 8)) : 0 }); let o = pf(`M0 ${B}H360V220H0ZM60 220Q180 ${B - 4} 300 220Z`, I) + welle(214, t, 70, 290, 2);
    for (let i = 2; i >= 0; i--) o += leg(t, W(i), { g: 16, sch: I, blick: t > 5 ? 1 : -1, starr: t < 5 ? 1 : 0, haar: i % 2 ? 'locken' : 'kurz' }).svg;
    return o + h.svg; } },
  /* gratia – Gratias tibi ago. Sie bekommt den Krug getragen; sie verneigt sich, die Hand am Herzen – der Dank (rotes Herz) geht zu ihm. */
  'a13-7': { dauer: 7.5, schluss: 4.6, alt: 'Ein Mann trägt einer alten Frau den schweren Krug bis vor die Tür. Sie verneigt sich mit der Hand auf der Brust, und ein rotes Herz wandert von ihr zu ihm: Sie dankt.', zeichne(t) {
    const m = vir(t, [0, -30, 2.8, 150], { av: t < 3.4 ? [70, 140] : [10, 20] }), f = fem(t, [0, 30, 2.8, 222], { g: 16.5, rumpf: k(t, 3.6, 12, 4.4, 34, 5.4, 12), blick: t > 3 ? -1 : 1, starr: t < 3 ? 0 : 1, av: t > 3.6 ? [40, 150] : [30, 110] }), u = teil(t, 4.2, 6);
    return flur() + D.haus(320, B, 80, 130, I, { schorn: 0 }) + m.svg + f.svg + (t < 3.4 ? amphora(m.hand[0], m.hand[1] + 26, I, 1.2) : amphora(186, B, I, 1.2)) + (t > 4.2 ? D.herz(f.schulter[0] - 14 - 50 * u, f.schulter[1] - 8 - 30 * sin(PI * u), 9, ROT) : ''); } },
  /* spes – Spes magna est. Sie blickt aufs Meer; in ihrer Hoffnung (rote Blase) kommt das Schiff – und dann kommt es wirklich. */
  'a13-8': { dauer: 8, schluss: 3.4, alt: 'Eine Frau steht am Ufer und blickt aufs leere Meer. In ihrer Gedankenblase fährt rot ein Schiff heran; dann taucht am Horizont wirklich ein Schiff auf.', zeichne(t) {
    const s = k(t, .8, 0, 1.8, 1, 5, 1, 5.6, 0), f = fem(t, 70, { av: t < 5 ? [118, 196] : wink(t), kopf: -4 });
    return [0, 1, 2].map(i => welle(B - 30 + i * 12, t + i, 120, 370, 2)).join('') + kasten(0, B - 20, 124, 48) + pf(`M118 ${B - 20}q30 6 34 48h-34Z`) + setz(0, -20, f.svg) + gedanke(150, 48, 44, 36, [f.kopf[0] + 6, f.kopf[1] - 36], setz(150, 70, D.boot(0, 0, .56, ROT), {}), s) + (t > 4.4 ? D.boot(k(t, 4.4, 400, 8, 250), B - 34 + 2 * sin(t * 2), k(t, 4.4, .3, 8, .8)) : ''); } },
  /* fortuna – Fortunam bonam habet. Die Würfel (rot) rollen – der beste Wurf! Die Münzen gehören ihm. */
  'a13-9': { dauer: 7.5, schluss: 4.4, alt: 'Zwei Männer würfeln am Tisch. Die roten Würfel rollen und zeigen zweimal die höchste Zahl; der Glückliche reißt die Arme hoch und streicht die Münzen ein.', zeichne(t) {
    const r = teil(t, 1, 3), aus = t > 3, wf = (x, y, a, n) => setz(x, y, kasten(-9, -9, 18, 18, ROT, 3) + (n === 6 ? [-4.5, 0, 4.5].map(v => kreis(-4, v, 1.7, P) + kreis(4, v, 1.7, P)).join('') : kreis(0, 0, 2, P) + kreis(-4.5, -4.5, 1.7, P) + kreis(4.5, 4.5, 1.7, P)), { dreh: a });
    const a = sed(96, { av: t < 1 ? [80, 60] : aus ? jubel(t).av : [60, 100], ah: aus ? jubel(t).ah : [40, 80] }), b = sed(264, { blick: -1, haar: 'locken', kopf: aus ? 20 : 0, av: [40, 80] });
    return flur() + hocker(76, B, 40, 36) + hocker(244, B, 40, 36) + tisch(140, B, 80, 50) + a.svg + b.svg + wf(150 + 26 * r, B - 60 - 40 * sin(PI * r) * (1 - r), aus ? 0 : t * 500, aus ? 6 : 3) + wf(170 + 30 * r, B - 60 - 56 * sin(PI * r) * (1 - r), aus ? 8 : -t * 420, aus ? 6 : 3) + [0, 1, 2].map(i => D.muenze(aus && t > 4.6 ? k(t, 4.6, 206, 5.4, 148 + i * 4) : 206, B - 53 - i * 5, 6, I)).join(''); } },
});
/* ===== Stufe 1 · a14 Volk, König, Recht ===== */
Object.assign(SZENEN, {
  /* populus – Populus Romanus magnus est. Von beiden Seiten strömt das Volk (rot) auf den Platz, bis er voll ist. */
  'a14-0': { dauer: 8, schluss: 5, alt: 'Von beiden Seiten strömen Männer, Frauen und Kinder auf den Platz vor der Rednerbühne, bis er voll ist: das Volk.', zeichne(t) {
    let o = flur() + kasten(150, B - 26, 60, 26) + vir(t, 180, { y: B - 26, g: 14, av: [120 + 10 * sin(t * 4), 150] }).svg;
    [[40, 0, 0], [318, 1, 1], [88, 2, 2], [270, 0, 0], [126, 1, 1], [236, 2, 0], [62, 1, 0], [296, 2, 1], [104, 0, 2], [252, 1, 2]].forEach(([x, a, h], i) => { const li = x < 180, t0 = .3 + i * .42, w = [t0, li ? -30 : 390, t0 + 1.6, x]; o += (a === 2 ? pu : a ? fem : vir)(t, w, { f: ROT, g: a === 2 ? 12 : 14 + (i % 3) * .6, haar: ['kurz', 'knoten', 'zopf'][a === 1 ? 1 : h], blick: li ? 1 : -1, ...(t > t0 + 1.8 && i % 3 === 0 ? { av: [150, 170 + 10 * sin(t * 8 + i)] } : {}) }).svg; });
    return o; } },
  /* rex – Rex urbem regit. Der König (rot) tritt mit der Krone vor die Stadt; alle verneigen sich, er weist den Weg. */
  'a14-1': { dauer: 8, schluss: 3.6, alt: 'Der König mit der Krone tritt vor das Stadttor. Die Leute verneigen sich, und er zeigt ihnen, was zu tun ist.', zeichne(t) {
    const r = vir(t, [0, 60, 2.4, 132], { f: ROT, haar: 'locken', av: k(t, 4, [10, 20], 4.8, [96, 100]) }), vn = k(t, 2.4, 0, 3.2, 40, 4.2, 40, 4.8, 0);
    return flur() + tor(44, B, 50, 86, 1) + r.svg + bart(r.kopf, 18, 1, ROT) + D.krone(r.kopf[0], r.kopf[1] - 13, .7, ROT) + toga(r, 18, P) + fem(t, [0, 250, 5.2, 250, 7.4, 380], { blick: t > 5.2 ? 1 : -1, rumpf: vn, starr: t < 5.2 ? 1 : 0 }).svg + vir(t, [0, 304, 5.6, 304, 7.6, 400], { blick: t > 5.6 ? 1 : -1, rumpf: vn * .9, haar: 'kurz', starr: t < 5.6 ? 1 : 0 }).svg + pu(t, 210, { blick: -1, rumpf: vn * .8, haar: 'zopf' }).svg; } },
  /* consul – Consul in senatum venit. Zwei Liktoren mit Rutenbündeln gehen voran; hinter ihnen der Konsul (rot) in der Toga. */
  'a14-2': { dauer: 8, schluss: 4, alt: 'Zwei Amtsdiener mit Rutenbündeln schreiten voran. Hinter ihnen geht der Konsul in der Toga zum Senat; die Wartenden stehen auf.', zeichne(t) {
    const fasc = m => setz(m.hand2[0], m.hand2[1] + 16, kasten(-4, -62, 8, 62, I, 2) + [-46, -30, -14].map(y => kasten(-5, y, 10, 2.4, P)).join('') + pf('M4 -58q12 2 12 10q-2 6 -12 6Z'), { dreh: 8 }), w = i => [0, -40 - i * 62, 5.4, 214 - i * 62];
    const c = vir(t, w(2), { f: ROT, haar: 'locken' }), l1 = vir(t, w(0), { ah: [40, 110], g: 17 }), l2 = vir(t, w(1), { ah: [40, 110], g: 17, haar: 'locken' }), s = sed(318, { blick: -1, boden: B, huefte: B - 40 - 30 * k(t, 4.6, 0, 5.4, 1), bv: [86 * (1 - k(t, 4.6, 0, 5.4, 1)), 0], bh: [80 * (1 - k(t, 4.6, 0, 5.4, 1)), 0] });
    return flur() + saeule(270, B, 150) + kasten(296, B - 36, 50, 6) + kasten(300, B - 32, 5, 32) + kasten(338, B - 32, 5, 32) + s.svg + l1.svg + fasc(l1) + l2.svg + fasc(l2) + c.svg + toga(c, 18, P); } },
  /* senatus – Senatus consulem audit. Auf den Stufenbänken sitzen die Senatoren (rot) und hören dem Redner zu. */
  'a14-3': { dauer: 8, schluss: 3, alt: 'Auf Stufenbänken sitzen Senatoren in der Toga. Ein Redner spricht; sie hören zu, einer nickt, einer hebt die Hand.', zeichne(t) {
    let o = flur() + kasten(150, B - 34, 210, 34) + kasten(214, B - 68, 146, 34) + kasten(280, B - 102, 80, 34);
    [[176, 0], [240, 1], [306, 2], [208, 0]].forEach(([x, r], i) => { const m = sitz(x + (i === 3 ? 0 : 6), { f: ROT, g: 14.5, kind: false, haar: i % 2 ? 'locken' : 'kurz', kleid: 'kleid', blick: -1, huefte: B - 34 - r * 34 - 30, kopf: i === 1 ? 10 * Math.max(0, sin(t * 3)) : 0, av: i === 2 && an(t, 4, 6) ? [140, 170] : [36, 70] }); o += m.svg + toga(m, 14.5, P, -1); });
    const r = vir(t, [0, -30, 2, 84], { av: t > 2 ? [100 + 20 * sin(t * 4), 130 + 20 * sin(t * 5)] : [10, 20], g: 17 });
    return o + r.svg + (t > 2.4 ? [0, 1, 2].map(i => linie(`M${r.kopf[0] + 16 + i * 9} ${r.kopf[1] - 4 - i * 5}q6 6 0 ${12 + i * 10}`, 2.2)).join('') : ''); } },
  /* imperium – Imperium Romanum magnum est. Von der Stadt aus wächst das Reich (rot) rund um das Meer; überall stehen die Feldzeichen. */
  'a14-5': { dauer: 8, schluss: 6, alt: 'Auf einer Karte liegt eine Stadt am Meer. Von ihr aus breitet sich rot das Reich rund um das ganze Meer aus.', zeichne(t) {
    const u = k(t, .8, .04, 6, 1), n = 40, P2 = [...Array(n + 1)].map((_, i) => { const a = -PI * .5 + (i / n) * 2 * PI * u; return [180 + cos(a) * 150, 112 + sin(a) * 88]; }), Q = [...Array(n + 1)].map((_, i) => { const a = -PI * .5 + ((n - i) / n) * 2 * PI * u; return [180 + cos(a) * (84 + 10 * sin(a * 3)), 112 + sin(a) * (40 + 6 * cos(a * 2))]; });
    let o = pf('M' + P2.concat(Q).map(q => N(q[0]) + ' ' + N(q[1])).join('L') + 'Z', ROT) + [0, 1, 2].map(i => linie(`M${130 + i * 26} ${104 + i * 9}q6 -4 12 0t12 0`, 1.6)).join('') + setz(180, 30, kasten(-10, -8, 20, 16, I, 2) + vieleck([[-12, -8], [0, -18], [12, -8]]));
    [.12, .3, .5, .7, .88].forEach(v => { if (u > v + .04) { const a = -PI * .5 + v * 2 * PI; o += setz(180 + cos(a) * 118, 112 + sin(a) * 64, kasten(-1.2, -16, 2.4, 20, I) + kasten(-6, -18, 12, 4, I, 1) + kreis(0, -21, 3, I)); } });
    return o; } },
  /* lex – Lex omnes tenet. Die Gesetzestafel (rot) wird am Forum aufgehängt; Arm und Reich treten heran und lesen sie. */
  'a14-6': { dauer: 8, schluss: 4.4, alt: 'An einer Säule wird eine große Tafel mit vielen Zeilen aufgehängt. Ein reicher Mann, eine Frau und ein Kind treten heran und lesen: das Gesetz gilt für alle.', zeichne(t) {
    const y = k(t, .4, -70, 2, 70), b = vir(t, [0, 120, 2.4, 120, 3.6, 60], { av: t < 2.2 ? [150, 172] : [10, 20], ah: t < 2.2 ? [140, 168] : [-8, 6], blick: t > 2.4 ? -1 : 1 });
    return flur() + saeule(180, B, 170) + kasten(150, 22, 60, 5) + setz(180, y, kasten(-46, -34, 92, 68, ROT, 3) + [0, 1, 2, 3, 4].map(i => kasten(-36, -24 + i * 11, i === 4 ? 44 : 72, 3.4, P, 1)).join('') + kreis(-40, -28, 2, P) + kreis(40, -28, 2, P)) + b.svg + vir(t, [2.6, -30, 5, 104], { haar: 'locken', kopf: -14, av: t > 5.4 ? [110, 120] : [10, 20] }).svg + fem(t, [3, 400, 5.4, 262], { blick: -1, kopf: -14 }).svg + pu(t, [3.6, 400, 6, 220], { blick: -1, kopf: -20, haar: 'zopf' }).svg; } },
  /* ius – Ius civium. Zwei streiten; der Richter hebt die Waage (rot), sie pendelt aus: Recht gesprochen. */
  'a14-7': { dauer: 8, schluss: 5.4, alt: 'Zwei Männer streiten vor dem Richter. Er hebt die Waage, sie pendelt sich ein, und beide geben sich die Hand.', zeichne(t) {
    const a = t < 5 ? 16 * sin(t * 2.4) * (1 - teil(t, 2.4, 5)) : 0, st = t < 2.4, r = sed(180, { huefte: B - 54, haar: 'locken', av: k(t, 2, [36, 70], 2.8, [120, 150]), kopf: 0 }), l = vir(t, [0, 76, 5.4, 76, 6.4, 112], { av: st ? [90 + 20 * sin(t * 9), 120] : k(t, 5.4, [10, 20], 6.4, [70, 90]) }), re = vir(t, [0, 300, 5.4, 300, 6.4, 262], { blick: -1, haar: 'kurz', av: st ? [90 + 20 * sin(t * 9 + 2), 120] : k(t, 5.4, [10, 20], 6.4, [70, 90]) });
    return flur() + kasten(150, B - 14, 70, 14) + thron(186, B - 14, I, -1) + r.svg + toga(r, 18, P) + l.svg + re.svg + (st ? zick(128, 70, t, I, .8) + zick(248, 70, t + 1, I, .8) : '') + setz(r.hand[0], r.hand[1] - 4, linie('M0 0V-12', 2, ROT) + setz(0, -12, kasten(-34, -2, 68, 4, ROT, 2) + linie('M-32 0v18M32 0v18', 1.4, ROT) + pf('M-44 18h24q-3 9 -12 9t-12 -9Z', ROT) + pf('M20 18h24q-3 9 -12 9t-12 -9Z', ROT), { dreh: a })); } },
  /* Romanus – Civis Romanus sum. Unter dem Standbild der Wölfin: links zwei Fremde in Hosen, rechts der Römer (rot) in der Toga. */
  'a14-9': { dauer: 8, schluss: 4.4, alt: 'Vor dem Standbild der Wölfin mit den Zwillingen stehen zwei Fremde in Hosen. Ein Römer in der Toga kommt, zeigt auf die Wölfin und auf sich.', zeichne(t) {
    const r = vir(t, [1, 400, 3.6, 262], { f: ROT, blick: -1, av: k(t, 4, [10, 20], 4.8, [110, 130], 5.8, [110, 130], 6.6, [40, 150]) });
    return flur() + statue(180, B, I, D.hund(180, B - 50, { k: .9, ph: undefined }) + kreis(172, B - 56, 4) + kreis(186, B - 56, 4)) + mensch({ x: 60, y: B, g: 18, kind: false, haar: 'lang', kleid: 'hose', kopf: -8 }).svg + bart([60 + 2, B - 131 + 6], 18, 1) + mensch({ x: 108, y: B, g: 17, kind: false, haar: 'zopf', kleid: 'hose', av: [60, 120] }).svg + r.svg + toga(r, 18, P, -1) + kranz(r.kopf, 18, ROT, -1); } },
});
/* ===== Stufe 1 · a15 Krieg, Heer, Feind ===== */
Object.assign(SZENEN, {
  /* bellum – Bellum longum est. Zwei Lager; Sonne und Mond wechseln, und immer noch fliegen die Speere (rot). */
  'a15-0': { dauer: 9, schluss: 5.2, alt: 'Zwei Lager stehen sich gegenüber. Sonne und Mond wechseln immer wieder, und noch immer fliegen die Speere hin und her.', zeichne(t) {
    const tag = Math.floor(t / 1.5) % 2 === 0, u = (t % 1.5) / 1.5, sx = 180 - 96 * cos(PI * u), sy = 62 - 34 * sin(PI * u);
    let o = flur() + (tag ? sonne(sx, sy, 9, I, t) : mond(sx, sy, 9) + stern(sx - 26, sy + 12, 3) + stern(sx + 30, sy - 4, 2.4));
    o += leg(t, 34, { g: 16, av: [120 + 40 * sin(t * 4.2), 160 + 20 * sin(t * 4.2)] }).svg + leg(t, 328, { g: 16, blick: -1, haar: 'locken', av: [120 + 40 * sin(t * 4.2 + 2), 160 + 20 * sin(t * 4.2 + 2)] }).svg + mauer(0, 62, B, 70) + mauer(298, 360, B, 70);
    for (let i = 0; i < 4; i++) { const v = (t * .7 + i * .25) % 1, d = i % 2 ? -1 : 1, x = d > 0 ? 66 + v * 228 : 294 - v * 228, y = B - 92 - 60 * sin(PI * v) + i * 5; o += speer(x, y, Math.atan2(228 * d, 60 * PI * cos(PI * v)) * 57.3, ROT, 34); }
    o += [...Array(Math.min(8, Math.floor(t / 1.5) + 1))].map((_, i) => kasten(150 + i * 8, B + 8, 3, 11, P)).join('');
    return o; } },
  /* hostis – Hostes veniunt. Bewaffnete Feinde (rot) rücken an; die Leute fliehen durchs Tor, es schließt sich. */
  'a15-1': { dauer: 8, schluss: 4.4, alt: 'Von rechts rücken bewaffnete Feinde an. Die Leute vor der Stadt laufen durch das Tor, und es schließt sich.', zeichne(t) {
    const zu = k(t, 5, 1, 5.8, 0), a = pu(t, [0, 150, 3, 150, 4.5, 44], { renn: t > 3, haar: 'zopf', ...(t < 3 ? { rumpf: 30 + 6 * sin(t * 5), av: [40, 50] } : {}) }), b = fem(t, [0, 204, 2.6, 204, 4.6, 44], { renn: t > 2.6, ...(t < 2.6 ? { av: [30, 100], kopf: t > 1.8 ? -10 : 8 } : {}) });
    let o = flur() + tor(40, B, 46, 70, zu) + (t < 3 ? pf(`M134 ${B}q16 -18 32 0Z`) : pf(`M134 ${B}q16 -18 32 0Z`)) + (a.huefte && k(t, 0, 150, 3, 150, 4.5, 44) > 62 ? a.svg : '') + (k(t, 0, 204, 2.6, 204, 4.6, 44) > 62 ? b.svg : '');
    for (let i = 0; i < 3; i++) o += leg(t, [1 + i * .3, 404 + i * 10, 6.2, 196 + i * 52], { f: ROT, sch: ROT, sp: ROT, blick: -1, g: 17, haar: i === 1 ? 'locken' : 'kurz', starr: 1 }).svg;
    return o; } },
  /* arma – Milites arma capiunt. Zwei Soldaten am Waffenständer: Helm auf, Schild an den Arm, Schwert in die Hand; der zweite greift den Speer. */
  'a15-2': { dauer: 8, schluss: 6, alt: 'Zwei Soldaten nehmen ihre Waffen vom Ständer: Helm, Schild, Schwert und Speer.', zeichne(t) {
    const g = 19, px = 232, xa = k(t, 0, 34, 1.5, 172, 2.7, 172, 3.1, 186), geht = t < 1.5 || (t > 2.7 && t < 3.1), um = t > 5.5 ? -1 : 1, takt = t > 6.2 ? sin((t - 6.2) * 7) : 0;
    const hk = [px + 2, B - 112], sh0 = [px + 22, B - 36], sw0 = [px - 20, B - 62];
    const A = fig({ x: xa, y: B, g, kind: false, haar: 'kurz', kleid: 'tunika', blick: um, ...(geht ? gang(xa / 28) : {}), rumpf: k(t, 1.5, 0, 1.9, 8, 2.6, 0, 3.1, 0, 3.5, 22, 4.1, 0, 4.2, 0, 4.5, 16, 5, 0) }, m => {
      const zu = z => greif(m.schulter, z, g, 1), o = { av: [8, 18], ah: [-8, 6] };
      if (t >= 1.5 && t < 2.7) o.av = k(t, 1.5, [8, 18], 1.9, zu(hk), 2.6, [118, 196], 2.7, [20, 40]);
      if (t >= 2.7) o.av = k(t, 2.7, [20, 40], 3.1, [20, 40], 3.5, zu([sh0[0] - 6, sh0[1] - 30]), 4.1, [22, 58]);
      if (t >= 4.2) o.ah = k(t, 4.2, [-8, 6], 4.5, zu([sw0[0], sw0[1] - 2]), 5.3, [44, 96], 6.2, [44, 96], 6.5, [52 + 8 * takt, 104 + 10 * takt]);
      if (geht && t < 1.5) return {}; return o; });
    const hp = k(t, 1.9, hk, 2.6, A.kopf), sp = k(t, 3.5, sh0, 4.1, [A.hand[0] - 5 * um, A.hand[1] - 8]), da = t >= 4.52, wd = k(t, 4.5, 180, 5.3, 38) * um;
    const xb = k(t, 2.4, 398, 3.9, 312), stoss = t > 6.2 ? Math.max(0, sin((t - 6.2) * 7)) * 6 : 0;
    const Bm = fig({ x: xb, y: B, g, kind: false, haar: 'locken', kleid: 'tunika', blick: -1, ...(t < 3.9 ? gang(xb / 28) : {}) }, m => t < 3.9 ? {} : { av: k(t, 3.9, [8, 18], 4.3, greif(m.schulter, [276, B - 84], g, -1), 5, [34, 86]) });
    let o = flur() + kasten(px, B - 100, 5, 100) + kasten(px - 26, B - 66, 56, 4, null, 2) + vieleck([[px - 12, B], [px + 2.5, B - 16], [px + 17, B]]);
    const sch = schwert(da ? A.hand2[0] : sw0[0], da ? A.hand2[1] : sw0[1], da ? wd : 180);
    o += (da ? sch : '') + A.svg + (da ? '' : sch) + helm(hp, g, t < 2.6 ? 1 : um) + schild(sp[0], sp[1], k(t, 3.5, 10, 4.1, 0));
    o += Bm.svg + speer(t < 4.3 ? 268 : k(t, 4.3, 268, 5, Bm.hand[0]), B - stoss, k(t, 4.3, 7, 5, 0));
    return o; } },
  /* exercitus – Exercitus in castris manet. Das Heer (rot) rückt in Reih und Glied ins Lager ein und steht. */
  'a15-3': { dauer: 8, schluss: 4.6, alt: 'Ein ganzes Heer marschiert in Reih und Glied ins Lager, bleibt zwischen den Zelten stehen und stößt die Speere auf.', zeichne(t) {
    const x0 = k(t, 0, 300, 3.6, 0), st = t > 4.6 ? Math.max(0, sin((t - 4.6) * 6)) * 5 : 0;
    let o = flur() + D.zelt(46, B, .62) + D.zelt(318, B, .62) + fahne(180, B, 150, I, t);
    for (let r = 0; r < 2; r++) for (let i = 0; i < (r ? 4 : 5); i++) { const x = (r ? 104 : 84) + i * 48 + x0; if (x > 380) continue; o += leg(t, x, { f: ROT, sp: ROT, g: r ? 15 : 14, y: r ? B : B - 5, blick: -1, starr: 1, stoss: st, haar: (i + r) % 2 ? 'locken' : 'kurz', ...(t < 3.6 ? gang((x + i * 9) / 23) : {}) }).svg; }
    return o; } },
  /* miles – Miles fortis est. Der Soldat (rot) bezieht Posten; der Hund kläfft, er weicht nicht. */
  'a15-4': { dauer: 8, schluss: 3.4, alt: 'Ein Soldat mit Helm, Schild und Speer bezieht Posten vor dem Tor. Ein Hund kläfft ihn an, er weicht nicht; der Hund zieht ab.', zeichne(t) {
    const st = an(t, 4.6, 5.4) ? Math.max(0, sin((t - 4.6) * 12)) * 7 : 0, hx = k(t, 2.6, -40, 3.8, 120, 5, 128, 6.4, -50), m = leg(t, [0, -30, 2.2, 206], { f: ROT, sch: ROT, sp: ROT, stoss: st, blick: t > 2.4 ? -1 : 1 });
    return flur() + tor(300, B, 50, 84, .5) + m.svg + D.hund(hx, B, { ph: t > 5 || t < 3.8 ? t * 3 : undefined, blick: t > 5 ? -1 : 1, wedel: t * 9 }) + (an(t, 3.8, 5) ? zick(hx + 44, B - 50, t, I) : ''); } },
  /* eques – Equites hostem sequuntur. Der Reiter (rot) jagt dem fliehenden Feind nach. */
  'a15-5': { dauer: 7, schluss: 3, alt: 'Ein Reiter galoppiert auf seinem Pferd hinter einem fliehenden Feind her.', zeichne(t) {
    const fx = k(t, 0, 190, 1, 214, 6, 430), f = mensch({ x: fx, y: B, g: 17, kind: false, haar: 'locken', kleid: 'tunika', ...gang(fx / 20, 1.5), rumpf: 14, kopf: sin(t * 3) > .5 ? -30 : 0, av: [40, 120], ah: [-40, 50] });
    const R = ross(k(t, 0, -70, 1.4, 86, 6, 330), t, { f: ROT, helm: 1, reiter: { av: [70, 96] } });
    return flur() + [0, 1, 2].map(i => linie(`M${N(R.huefte[0] - 70 - i * 16)} ${B - 8 - i * 9}h${-14 - 6 * sin(t * 9 + i)}`, 2.4)).join('') + f.svg + R.svg + speer(R.hand[0], R.hand[1] + 6, 76, ROT, 70); } },
  /* proelium – Proelium magnum est. Zwei Reihen stürmen aufeinander los, die Klingen (rot) treffen sich. */
  'a15-6': { dauer: 8, schluss: 3.6, alt: 'Zwei Reihen Soldaten stürmen aufeinander los. In der Mitte treffen sich klirrend ihre Schwerter.', zeichne(t) {
    const d = k(t, 0, 160, 2.6, 46, 4, 58, 4.6, 44, 6, 60, 6.6, 46), hau = t > 2.6 ? sin(t * 9) : 0; let o = flur(), kl = '';
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 2; i++) { const x = 180 + s * (d + i * 62), m = leg(t, x, { g: 17, blick: -s, starr: 1, sch: I, haar: i ? 'locken' : 'kurz', ...(t < 2.6 ? gang((x + i * 11) / 22, 1.3) : {}), ah: [70 + 34 * hau * (i ? -1 : 1), 100 + 30 * hau * (i ? -1 : 1)], rumpf: 10 });
      o += m.svg; kl += schwert(m.hand2[0], m.hand2[1], -s * (58 + 26 * hau * (i ? -1 : 1)), ROT, .95); }
    return o + kl + (t > 2.6 ? zick(180, B - 96, t, ROT, 1.2) : ''); } },
  /* castra – Castra ponunt. Pfähle werden eingeschlagen, Zelt um Zelt (rot) richtet sich auf. */
  'a15-7': { dauer: 8, schluss: 6, alt: 'Soldaten schlagen ein Lager auf: Einer rammt Pfähle ein, und ein Zelt nach dem anderen richtet sich auf.', zeichne(t) {
    const h = sin(t * 7), m = vir(t, 60, { av: [100 + 50 * h, 130 + 40 * h], ah: [90 + 50 * h, 120 + 40 * h], rumpf: 10 - 8 * h }), z = vir(t, [0, 330, 2, 330, 3, 300], { blick: -1, haar: 'locken', av: [60, 110], ah: [50, 100], rumpf: -8 });
    let o = flur() + [0, 1, 2, 3, 4, 5].map(i => t > i * .9 ? kasten(90 + i * 10 - 2, B - 26, 5, 26) + vieleck([[88 + i * 10, B - 26], [90.5 + i * 10, B - 34], [93 + i * 10, B - 26]]) : '').join('');
    [[258, 1, 1], [190, .9, 3], [136, .8, 5]].forEach(([x, s, t0]) => { const a = k(t, t0, 0, t0 + 1.1, 1); if (a > .02) o += setz(x, B, D.zelt(0, 0, s, ROT, a), { k: 1, ky: .15 + .85 * a }); });
    return o + m.svg + linie(`M${m.hand[0]} ${m.hand[1]}l10 -26`, 4) + kasten(m.hand[0] + 4, m.hand[1] - 36, 16, 10, I, 2) + z.svg + (t < 7 ? linie(`M${z.hand[0]} ${z.hand[1]}L${258 + 30} ${B - 44}`, 1.6) : ''); } },
  /* legatus – Legatus ad regem venit. Der Gesandte (rot) tritt mit einer Schriftrolle vor den König und überreicht sie. */
  'a15-8': { dauer: 8, schluss: 4.4, alt: 'Ein Gesandter kommt mit einer Schriftrolle zum König auf dem Thron, verneigt sich und überreicht sie.', zeichne(t) {
    const L = vir(t, [0, -30, 3, 178], { f: ROT, haar: 'locken', rumpf: k(t, 3, 0, 3.8, 34, 4.6, 34, 5.2, 4), av: k(t, 0, [50, 96], 4.2, [50, 96], 5, [74, 84], 5.8, [10, 22]) });
    const Rx = sed(290, { blick: -1, huefte: B - 44, av: k(t, 4.4, [36, 70], 5, [70, 92], 6.2, [56, 110]), kopf: k(t, 5.6, 0, 6.4, 14) }), geg = t > 5.1;
    return flur() + thron(296, B, I, -1) + kasten(238, B - 8, 96, 8) + Rx.svg + D.krone(Rx.kopf[0], Rx.kopf[1] - 13, .62) + L.svg + (geg ? rolle(Rx.hand[0], Rx.hand[1] - 2, k(t, 6, 0, 7, .8), I) : rolle(L.hand[0], L.hand[1] - 3, 0, I)); } },
  /* copia – Copiae hostium magnae sunt. Der Späher zählt: Trupp um Trupp (rot) erscheint auf dem Hang. */
  'a15-9': { dauer: 8.5, schluss: 6.2, alt: 'Ein Späher blickt vom Turm. Auf dem Hang gegenüber erscheint Trupp um Trupp, bis der ganze Hang voll ist.', zeichne(t) {
    const n = Math.floor(k(t, .6, 0, 6, 7.4)), S2 = vir(t, 44, { y: B - 70, g: 15, av: t < 6 ? [118, 70] : [150 + 10 * sin(t * 9), 170], ah: t < 6 ? [10, 20] : [140, 165], rumpf: t < 6 ? 8 : -6 });
    let o = flur() + pf(`M96 ${B}Q200 ${B - 30} 360 ${B - 96}V${B}Z`) + S2.svg + kasten(22, B - 70, 44, 70) + [0, 1, 2].map(i => kasten(20 + i * 18, B - 80, 10, 12)).join('');
    [[156, 0], [216, 0], [276, 0], [334, 0], [246, 1], [306, 1], [336, 2]].slice(0, n).forEach(([x, r], i) => { const y = B - 22 - (x - 96) * .3 - r * 46 + 16; o += setz(x, y, [-13, -4, 5, 14].map(a => kasten(a - 4, -17, 8, 17, ROT, 2.5) + kreis(a, -21, 3.6, ROT) + linie(`M${a + 5} -3L${a + 7} -36`, 1.5, ROT) + vieleck([[a + 5, -35], [a + 7.2, -42], [a + 9, -35]], ROT)).join(''), { k: 1.35 - r * .12 }); });
    return o; } },
});
/* ===== Stufe 1 · a16 Mensch, Vater, Freund ===== */
Object.assign(SZENEN, {
  /* homo – Homo sum. Schaf, Hund und Vogel ziehen vorbei; dann kommt aufrecht der Mensch (rot) und macht Feuer. */
  'a16-0': { dauer: 8, schluss: 5.6, alt: 'Ein Schaf, ein Hund und ein Vogel sind da. Dann kommt aufrecht auf zwei Beinen ein Mensch und zündet ein Feuer an.', zeichne(t) {
    const m = vir(t, [1.2, -30, 3.6, 170], { f: ROT, rumpf: k(t, 3.6, 0, 4.2, 34, 5.2, 34, 5.8, 0), av: k(t, 3.6, [10, 20], 4.2, [40, 50], 5.2, [40, 50], 5.8, [30, 90]) }), fl = k(t, 4.6, 0, 5.6, 1);
    return flur() + D.schaf(326, B, { blick: -1, ph: undefined }) + D.hund(k(t, 0, 278, 3, 278, 4, 268), B, { blick: -1, wedel: t * 8 }) + D.spatz(96 + 30 * sin(t), 60 + 8 * sin(t * 3), { auf: 1 }) + vogel(96 + 30 * sin(t), 56 + 8 * sin(t * 3), 9, sin(t * 10))
      + m.svg + linie(`M200 ${B}l14 -10M226 ${B}l-14 -10M204 ${B - 3}h20`, 4) + (fl > .02 ? setz(213, B - 8, pf('M0 0Q-14 -12 -4 -26Q-4 -16 2 -20Q0 -34 8 -40Q8 -26 14 -18Q18 -8 0 0Z'), { k: fl * (1 + .08 * sin(t * 14)) }) : ''); } },
  /* vir – Vir bonus est. Frau und Kind schaffen den schweren Krug nicht; der Mann (rot) hebt ihn mit einer Hand. */
  'a16-1': { dauer: 8, schluss: 5.6, alt: 'Eine Frau und ein Kind bekommen einen schweren Krug nicht hoch. Ein Mann kommt und trägt ihn für sie.', zeichne(t) {
    const z = t < 3 ? 6 * Math.abs(sin(t * 4)) : 0, ax = t < 5 ? 190 : k(t, 5, 190, 5.6, 0), f = fem(t, 236, { blick: -1, rumpf: t < 3 ? 30 : k(t, 3, 30, 3.6, 0), av: t < 3 ? [40, 44] : k(t, 3, [40, 44], 3.8, [10, 20]) }), c = pu(t, 150, { haar: 'zopf', rumpf: t < 3 ? 34 : k(t, 3, 34, 3.6, 0), av: t < 3 ? [50, 50] : jubel(t).av, ...(t > 5.6 ? jubel(t) : {}) });
    const m = vir(t, [1.6, -30, 3.6, 150, 5.2, 150, 7.6, 380], { f: ROT, rumpf: k(t, 3.6, 0, 4.2, 30, 5, 30, 5.6, 0), av: k(t, 3.6, [10, 20], 4.2, [44, 50], 5, [44, 50], 5.6, [70, 140]) });
    return flur() + (t < 3.4 ? c.svg : pu(t, [3.4, 150, 4, 118], { haar: 'zopf', blick: 1, ...(t > 5.6 ? jubel(t) : {}) }).svg) + f.svg + (t > 5.2 ? '' : '') + m.svg + (t < 5 ? amphora(190, B - z, I, 1.5) : amphora(m.hand[0], m.hand[1] + 30, I, 1.5)) + bart(m.kopf, 18, t > 5.2 || t < 3.6 ? 1 : 1, ROT); } },
  /* pater – Pater filium vocat. Der Vater (rot) ruft von der Tür; der Sohn lässt den Reifen fallen und rennt zu ihm. */
  'a16-2': { dauer: 7.5, schluss: 4.8, alt: 'Der Vater steht an der Haustür und ruft. Sein Sohn lässt das Spiel liegen, rennt zu ihm und wird hochgehoben.', zeichne(t) {
    const ruf = an(t, 1, 3), v = vir(t, 96, { f: ROT, av: ruf ? [120, 150 + 10 * sin(t * 8)] : k(t, 4.6, [10, 20], 5.2, [60, 80]), ah: k(t, 4.6, [-8, 6], 5.2, [50, 70]) }), sx = k(t, 0, 300, 2.6, 300, 4.6, 136), hoch = k(t, 5.2, 0, 6, 30);
    const s = pu(t, [0, 300, 2.6, 300, 4.6, 136], { renn: t > 2.6 && t < 4.6, blick: -1, y: B - hoch, ...(t < 2.4 ? { rumpf: 20, av: [50, 60] } : {}), ...(t > 5.2 ? jubel(t) : {}) });
    return flur() + D.haus(40, B, 110, 150, I, { schorn: 0 }) + v.svg + bart(v.kopf, 18, 1, ROT) + (ruf ? [0, 1, 2].map(i => linie(`M${v.kopf[0] + 16 + i * 9} ${v.kopf[1] - 4 - i * 6}q6 6 0 ${12 + i * 12}`, 2.4)).join('') : '')
      + s.svg + setz(t < 2.6 ? 322 + 10 * sin(t * 3) : 330, B - 16, `<circle r="15" fill="none" stroke="${I}" stroke-width="3"/>`, { ky: t < 2.6 ? 1 : k(t, 2.6, 1, 3.2, .16), k: 1 }); } },
  /* mater – Mater domi est. Im Haus sitzt die Mutter (rot) am Webrahmen; das Kind kommt heim und läuft ihr in die Arme. */
  'a16-3': { dauer: 7.5, schluss: 4.6, alt: 'Im offenen Haus arbeitet die Mutter. Das Kind kommt nach Hause und läuft ihr in die Arme.', zeichne(t) {
    const m = fem(t, [0, 120, 3.4, 120, 4.2, 150], { f: ROT, av: t < 3.2 ? [60 + 14 * sin(t * 5), 100 + 10 * sin(t * 5)] : k(t, 3.2, [60, 100], 4, [70, 84]), ah: t < 3.2 ? [50 - 14 * sin(t * 5), 96] : k(t, 3.2, [50, 96], 4, [56, 76]), rumpf: k(t, 4, 0, 4.6, 12) }), c = pu(t, [.8, 400, 4.4, 186], { blick: -1, haar: 'zopf', renn: t > 2.6, ...(t > 4.4 ? { av: [70, 90], ah: [60, 84] } : {}) });
    return flur() + vieleck([[0, 56], [100, 18], [200, 56], [200, 66], [0, 66]]) + kasten(6, 62, 12, B - 62) + kasten(182, 62, 12, B - 62) + kasten(56, B - 96, 4, 96) + kasten(96, B - 96, 4, 96) + kasten(52, B - 98, 52, 4) + [0, 1, 2, 3, 4].map(i => linie(`M${64 + i * 7} ${B - 94}V${B - 30 - 10 * Math.min(1, t / 3)}`, 1.3)).join('') + m.svg + c.svg; } },
  /* frater – Frater meus venit. Vater, Mutter, Schwester – und da kommt der Bruder (rot) und zieht die Schwester am Zopf. */
  'a16-4': { dauer: 7.5, schluss: 4.2, alt: 'Vater, Mutter und Tochter stehen beisammen. Der Bruder kommt angerannt und zupft seine Schwester am Zopf.', zeichne(t) {
    const zupf = an(t, 4.2, 6), b = pu(t, [.6, 400, 3.6, 252], { f: ROT, blick: -1, renn: t < 3.6, g: 16, ...(t > 3.6 ? { av: zupf ? [80, 100 + 12 * sin(t * 12)] : [10, 20] } : {}) }), s = pu(t, 214, { haar: 'zopf', blick: zupf ? 1 : -1, kopf: zupf ? -8 : 0, ...(zupf ? { av: [130, 60] } : {}), g: 15 });
    return flur() + vir(t, 86, { av: t > 1 && t < 3 ? wink(t) : [10, 20], haar: 'locken' }).svg + fem(t, 146, { blick: 1 }).svg + s.svg + b.svg + (t > 6 ? herzen(232, 70, t) : ''); } },
  /* puer – Puer librum legit. Zwischen den Großen sitzt der Junge (rot) auf der Stufe und liest in seiner Rolle. */
  'a16-5': { dauer: 7.5, schluss: 3, alt: 'Erwachsene gehen vorbei. Auf der Stufe sitzt ein Junge und liest in einer Schriftrolle.', zeichne(t) {
    const p = sitz(170, { f: ROT, g: 15, kleid: 'tunika', huefte: B - 34, av: [50, 100], ah: [44, 96], kopf: 14 + 4 * sin(t * 2), rumpf: 8 });
    return flur() + kasten(120, B - 22, 120, 22) + kasten(146, B - 34, 68, 12) + fem(t, [0, -30, 7.5, 150], {}).svg + p.svg + rolle(p.hand[0] + 4, p.hand[1] - 12, .5 + .1 * sin(t * 2), I, '', 22, 30) + vir(t, [1.5, 400, 7, 230], { haar: 'locken', blick: -1 }).svg; } },
  /* amicus – Amicum bonum habeo. Einer stolpert und fällt; der Freund (rot) hilft ihm auf, Arm um die Schulter. */
  'a16-6': { dauer: 8, schluss: 5.4, alt: 'Ein Junge stolpert über einen Stein und fällt hin. Sein Freund hilft ihm auf, und sie gehen Arm in Arm weiter.', zeichne(t) {
    const fall = k(t, 1.6, 0, 2.2, 1, 4.2, 1, 5, 0), ax = k(t, 0, 60, 1.6, 150, 5.4, 150, 7.6, 300), a = mensch({ x: ax, y: B, g: 16, haar: 'locken', kleid: 'tunika', ...(t < 1.6 || t > 5.4 ? gang(ax / 24) : {}), boden: B, huefte: fall > .01 ? B - 76 + 44 * fall : undefined, rumpf: 62 * fall, bv: fall > .01 ? [60 * fall, -30 * fall] : undefined, bh: fall > .01 ? [80 * fall, -40 * fall] : undefined, av: fall > .5 ? [80, 100] : undefined });
    const fr = pu(t, [0, 12, 1.6, 96, 2.4, 96, 3.4, 118, 5.4, 118, 7.6, 268], { f: ROT, g: 16, rumpf: k(t, 3.4, 0, 4.2, 30, 5, 0), av: k(t, 3.4, [10, 20], 4.2, [56, 60], 5, [60, 80], 5.4, [70, 96]) });
    return flur() + pf(`M176 ${B}q8 -12 18 0Z`) + a.svg + fr.svg + (an(t, 2.2, 3.4) ? [0, 1, 2].map(i => stern(170 + i * 16, B - 70 - 6 * sin(t * 6 + i), 5)).join('') : ''); } },
  /* dominus – Dominus servum vocat. Der Herr (rot) klatscht vom Sessel aus in die Hände; der Sklave eilt mit dem Krug herbei. */
  'a16-7': { dauer: 7.5, schluss: 4.6, alt: 'Der Hausherr sitzt im Sessel und klatscht in die Hände. Ein Sklave eilt mit dem Krug herbei und verneigt sich.', zeichne(t) {
    const kl = an(t, .8, 2.4) ? sin(t * 14) : 0, d = sed(92, { f: ROT, huefte: B - 44, av: an(t, .8, 2.4) ? [70 + 8 * kl, 120] : k(t, 2.4, [70, 120], 3, [36, 70], 5, [36, 70], 5.6, [70, 100]), ah: an(t, .8, 2.4) ? [64 - 8 * kl, 116] : [30, 66] }), s = vir(t, [1.6, 400, 4.4, 178], { blick: -1, haar: 'locken', av: [50, 96], ah: [44, 92], rumpf: k(t, 4.4, 0, 5, 30) });
    return flur() + thron(84, B, I, 1) + d.svg + toga(d, 18, P) + (an(t, .8, 2.4) ? zick(d.hand[0] + 6, d.hand[1] - 6, t, I, .7) : '') + s.svg + amphora(s.hand[0], s.hand[1] + 18, I, .9); } },
  /* nomen – Nomen mihi est Marcus. „Wer bist du?“ – Der Junge nennt seinen Namen (rotes Zeichen) und zeigt ihn auf seiner Tafel. */
  'a16-8': { dauer: 8, schluss: 5.6, alt: 'Ein Mann fragt einen Jungen etwas. Der Junge antwortet und zeigt dasselbe rote Zeichen auf seiner Tafel: seinen Namen.', zeichne(t) {
    const zei = (x, y, s) => setz(x, y, linie('M-12 4q3 -14 6 -2t6 -4t6 6t6 -8', 3, ROT), { k: s }), fr = k(t, .6, 0, 1, 1, 2.6, 1, 3, 0), aw = k(t, 3, 0, 3.4, 1, 7.4, 1, 7.8, 0);
    const m = vir(t, 96, { haar: 'locken', av: fr > .5 ? [70, 110] : [10, 20] }), p = pu(t, 236, { blick: -1, g: 16, av: k(t, 4.6, [10, 20], 5.4, [80, 120]) });
    return flur() + m.svg + p.svg + rede(150, 60, 22, 18, [m.kopf[0] + 14, m.kopf[1] - 6], D.text(150, 70, '?', 28), fr) + rede(206, 52, 30, 18, [p.kopf[0] - 12, p.kopf[1] - 8], zei(206, 52, 1.2), aw) + (t > 4.6 ? wachs(p.hand[0] - 2, p.hand[1] + 8, 34, 24, zei(17, 12, .9)) : ''); } },
  /* domus – Domus nostra magna est. Neben der kleinen Hütte wächst das große Haus (rot); die Familie zieht ein. */
  'a16-9': { dauer: 8, schluss: 4.4, alt: 'Neben einer kleinen Hütte wächst ein großes Haus empor. Die Familie geht hinein.', zeichne(t) {
    const h = k(t, .4, 0, 3, 1); let o = flur() + D.haus(48, B, 60, 64, I, { schorn: 0 });
    o += setz(214, B, D.haus(0, 0, 200, 176, ROT, { schorn: 0 }), { k: 1, ky: Math.max(.02, h) });
    [[3.2, 16], [3.8, 15], [4.4, 18]].forEach(([t0, g], i) => { const x = k(t, t0, 400, t0 + 2.6, 214); if (x > 222) o += (i === 1 ? pu : i ? vir : fem)(t, [t0, 400, t0 + 2.6, 214], { blick: -1, g, haar: ['knoten', 'zopf', 'kurz'][i] }).svg; });
    return o; } },
});
/* ===== Stufe 1 · a17 Hand, Kopf, Herz ===== */
Object.assign(SZENEN, {
  /* corpus – Corpus hominis. Auf dem Übungsplatz: beugen, strecken, springen – der ganze Körper (rot). */
  'a17-0': { dauer: 7.5, schluss: 2.2, alt: 'Ein Sportler übt auf dem Platz: Er beugt sich, streckt sich und springt. Sein ganzer Körper ist rot.', zeichne(t) {
    const b = k(t, .6, 0, 1.4, 1, 2.2, 0), s = k(t, 2.6, 0, 3.4, 1, 4.4, 0), j = t > 4.8 ? Math.abs(sin((t - 4.8) * 4)) : 0;
    return flur() + saeule(40, B, 150) + saeule(320, B, 150) + kasten(28, B - 156, 304, 7) + mensch({ x: 180, y: B - 22 * j, g: 19, kind: false, haar: 'kurz', kleid: 'tunika', f: ROT, rumpf: 50 * b - 8 * s, av: [40 * b + 170 * s + 150 * j, 50 * b + 176 * s + 170 * j], ah: [30 * b + 160 * s + 140 * j, 40 * b + 170 * s + 160 * j], bv: [10 * j + 4, -20 * j], bh: [-10 * j - 4, -30 * j] }).svg; } },
  /* manus – Da mihi manum! Das Kind sitzt am Boden und streckt die Hand aus; der Mann reicht seine: Hand in Hand (rot) zieht er es hoch. */
  'a17-1': { dauer: 7.5, schluss: 3.6, alt: 'Ein Kind sitzt am Boden und streckt die Hand aus. Ein Mann reicht ihm die Hand und zieht es hoch; die Hände sind rot.', zeichne(t) {
    const z = k(t, 3.6, 0, 4.8, 1), ru = k(t, 2, 0, 2.8, 36, 3.6, 36, 4.8, 0), u = k(t, 2, 0, 2.8, 1, 4.8, 1, 5.6, 0), mv = (ziel) => rothand(vir(t, [0, -30, 2, 150], { rumpf: ru, av: ziel ? [10 + (ziel[0] - 10) * u, 20 + (ziel[1] - 20) * u] : [10, 20], hv: an(t, 3.3, 5.2) ? 'zu' : t > 1.6 && t < 5.6 ? 1 : 'frei' }));
    const c = rothand(mensch({ x: 214, y: B, g: 15, haar: 'zopf', kleid: 'tunika', blick: -1, huefte: B - 12 - 46 * z, rumpf: -14 * (1 - z), bv: [80 * (1 - z), -70 * (1 - z)], bh: [60 * (1 - z), -30 * (1 - z)], av: t < 5.4 ? k(t, .6, [40, 60], 1.4, [100, 110], 4.8, [70, 96]) : [10, 20], ah: [-20 * (1 - z), 20], hv: t < 5.4 ? 1 : 'frei' }));
    const m = mv(arm(mv(), [c.hand[0] - 5, c.hand[1]], 18, 1));
    return flur() + c.svg + m.svg; } },
  /* caput – Roma caput imperii est. Die Tür ist zu niedrig: rums, der Kopf (rot) tut weh. */
  'a17-2': { dauer: 7, schluss: 3.2, alt: 'Ein großer Mann geht durch eine niedrige Tür und stößt sich den Kopf. Der Kopf ist rot, er hält ihn sich.', zeichne(t) {
    const x = k(t, 0, 40, 2.2, 168, 2.5, 150, 4.6, 150, 7, 330), bum = t > 2.2, m = vir(t, [0, 40, 2.2, 168, 2.5, 150, 4.6, 150, 7, 330], { g: 20, starr: 1, rumpf: k(t, 2.2, 0, 2.5, -12, 4.6, 0, 5, 24), ...(an(t, 2.5, 4.6) ? { av: [150, 200], ah: [140, 196] } : {}) });
    return flur() + m.svg + kreis(m.kopf[0], m.kopf[1] - 2, 13.5, ROT) + kasten(176, 30, 22, B - 30 - 124) + kasten(176, 30, 150, 14) + kasten(312, 30, 14, B - 30) + (an(t, 2.2, 4.4) ? [0, 1, 2].map(i => stern(m.kopf[0] + 22 * cos(t * 5 + i * 2.1), m.kopf[1] - 22 + 8 * sin(t * 5 + i * 2.1), 5)).join('') : ''); } },
  /* oculus – Oculis video. Im Dunkeln gehen zwei Augen (rot) auf, blinzeln und folgen dem Falter. */
  'a17-3': { dauer: 7.5, schluss: 3.6, alt: 'Im Dunkeln öffnen sich zwei große Augen. Sie blinzeln und folgen einem Falter, der vorbeiflattert.', zeichne(t) {
    const auf = k(t, .4, 0, 1.2, 1) * (an(t, 2.6, 2.8) || an(t, 5.2, 5.4) ? .1 : 1), fx = 60 + 240 * teil(t, 1.6, 7) , fy = 60 + 26 * sin(t * 2.6), bx = (fx - 180) / 180 * 12, by = (fy - 110) / 110 * 6;
    const auge = x => setz(x, 112, pf(`M-44 0Q0 ${-40 * auf} 44 0Q0 ${40 * auf} -44 0Z`, ROT) + (auf > .3 ? kreis(bx, by, 15 * auf, P) + kreis(bx, by, 7 * auf, I) : ''));
    return kasten(0, 0, 360, 220) + auge(116) + auge(244) + (t > 1.6 ? setz(fx, fy, pf(`M0 0L-12 ${-10 - 6 * sin(t * 20)}L-4 0L-12 ${8 + 4 * sin(t * 20)}ZM0 0L12 ${-10 - 6 * sin(t * 20)}L4 0L12 ${8 + 4 * sin(t * 20)}Z`, P)) : ''); } },
  /* pes – Pedibus venit. Reiter und Wagen ziehen vorbei; er kommt zu Fuß – Schritt für Schritt, die Füße (rot). */
  'a17-4': { dauer: 7.5, schluss: 2, alt: 'Große Beine gehen Schritt um Schritt die Straße entlang, die Füße sind rot. Meilensteine ziehen vorbei.', zeichne(t) {
    const ph = t * 3, bein = (a, hinten) => setz(180, 10, kasten(-13, 0, 26, 150, I, 10) + setz(0, 150, pf('M-15 -8H14Q38 4 42 22H-15Z', ROT) + linie('M-10 4L22 8M6 -6L4 20', 1.8, P)), { dreh: a });
    let o = kasten(0, B, 360, 28); for (let i = 0; i < 3; i++) { const x = 400 - ((t * 60 + i * 150) % 450); o += kasten(x - 9, B - 34, 18, 34, I, 6) + [...Array(i + 1)].map((_, j) => kasten(x - 5 + j * 4, B - 26, 2, 9, P)).join(''); }
    return o + bein(-22 * sin(ph), 1) + pf('M150 0H210L206 34H154Z') + bein(22 * sin(ph), 0); } },
  /* pectus – Timor in pectore est. Nachts im Wald: ein Käuzchen ruft, in der Brust (rot) klopft es. */
  'a17-5': { dauer: 7.5, schluss: 3.4, alt: 'Ein Wanderer steht nachts zwischen Bäumen. Eine Eule ruft, und seine Brust ist rot und klopft.', zeichne(t) {
    const p = 1 + .16 * Math.abs(sin(t * 7)) * (t > 2 ? 1 : .3), m = vir(t, [0, 60, 2, 170], { kopf: t > 2 ? -14 : 0, ...(t > 2 ? { av: [40, 120], ah: [30, 110], rumpf: -6 } : {}) });
    return flur() + baum(52, B, 150) + baum(312, B, 170) + mond(232, 40, 12) + stern(150, 30, 3) + stern(96, 52, 2.4) + m.svg + setz(m.schulter[0] + 2, m.schulter[1] + 20, `<ellipse rx="10.5" ry="15" fill="${ROT}"/>`, { k: p }) + setz(300, 84, kreis(0, 0, 9) + kreis(-4, -2, 3, P) + kreis(4, -2, 3, P) + vieleck([[-6, -8], [-9, -15], [-2, -9]]) + vieleck([[6, -8], [9, -15], [2, -9]])) + (an(t, 2, 3.2) || an(t, 4.6, 5.8) ? [0, 1].map(i => linie(`M${284 - i * 10} ${78 - i * 4}q-6 6 0 12`, 2.2)).join('') : ''); } },
  /* os – Os et oculi. Ein großer Kopf im Profil: Der Mund (rot) geht auf, die Feige hinein, kauen, gähnen. */
  'a17-6': { dauer: 7.5, schluss: 1.8, alt: 'Ein großer Kopf von der Seite. Der Mund ist rot: Er öffnet sich, eine Feige wandert hinein, er kaut und gähnt.', zeichne(t) {
    const auf = k(t, .6, .15, 1.4, 1, 2.6, 1, 3, .1) + (an(t, 3, 4.6) ? .3 * Math.abs(sin(t * 9)) : 0) + k(t, 5, 0, 5.8, 1.2, 6.8, 1.2, 7.4, 0), fx = k(t, 1.2, 330, 2.7, 212), w = 16 * auf;
    return kasten(0, B, 360, 28) + form([[150, 36], [206, 44], [226, 84], [240, 108], [226, 116], [228, 128], [218, 150], [190, 168], [150, 172], [118, 192], [70, 192], [80, 150], [62, 104], [84, 56]], I, .2) + pf(`M240 124L196 ${124 - w}Q186 124 196 ${124 + w}Z`, ROT) + pf(`M238 124L204 ${124 - w * .6}Q198 124 204 ${124 + w * .6}Z`, P)
      + (t > 1.2 && t < 2.8 ? setz(fx, 122, pf('M0 -10Q12 -4 8 8Q0 14 -8 8Q-12 -4 0 -10Z') + linie('M0 -10v-5', 2)) : ''); } },
  /* vis – Vi urbem capiunt. Mit aller Kraft: der Rammbock (rot) kracht gegen das Tor, bis es bricht. */
  'a17-9': { dauer: 8, schluss: 2.8, alt: 'Zwei Männer schwingen mit aller Kraft einen Rammbock gegen ein Stadttor. Beim dritten Stoß bricht es auf.', zeichne(t) {
    const st = t < 6 ? Math.pow(Math.max(0, sin(t * 3.14 - 1.2)), 3) : 0, x = 150 + 56 * st, auf = k(t, 5.6, 0, 6.2, 1), a = vir(t, x - 58, { av: [50, 84], ah: [44, 80], rumpf: 14 + 10 * st }), b = vir(t, x + 4, { av: [50, 84], ah: [44, 80], rumpf: 14 + 10 * st, haar: 'locken' });
    return flur() + tor(312, B, 50, 86, auf) + a.svg + b.svg + setz(x, B - 62, kasten(-96, -8, 150, 16, ROT, 5) + pf('M54 -11h14q10 11 0 22h-14Z', ROT)) + (st > .9 ? zick(286, B - 66, t, ROT, 1.3) : ''); } },
});
/* ===== Stufe 1 · a18 Stadt, Land, Meer ===== */
Object.assign(SZENEN, {
  /* deus – Deos Romani colunt. Über dem Tempel erscheint auf der Wolke der Gott (rot); unten bringen sie ein Opfer. */
  'a18-1': { dauer: 8, schluss: 4.6, alt: 'Menschen bringen am Altar vor dem Tempel ein Opfer dar. Über ihnen erscheint auf einer Wolke ein Gott mit dem Blitz in der Hand.', zeichne(t) {
    const da = k(t, 2, 0, 3.4, 1), g = mensch({ x: 250, y: 0, huefte: 48, g: 13, kind: false, haar: 'locken', kleid: 'kleid', f: ROT, blick: -1, bv: [70, 10], bh: [60, 6], av: [130 + 8 * sin(t * 3), 160], ah: [30, 70] });
    const a = vir(t, 60, { g: 15, rumpf: k(t, 3.4, 0, 4.2, 34), av: k(t, .6, [10, 20], 1.6, [60, 100], 3.4, [60, 100], 4.2, [70, 60]) }), b = fem(t, 22, { g: 15, rumpf: k(t, 3.6, 0, 4.4, 30), av: [50, 110] });
    return flur() + tempel(300, B, 96, 110) + altar(112, B) + (t > 1.4 ? setz(112, B - 40, pf('M0 0Q-10 -10 -3 -20Q-2 -12 2 -16Q0 -26 6 -30Q6 -20 10 -14Q13 -6 0 0Z'), { k: 1 + .1 * sin(t * 13) }) + D.dampf(112, B - 72, t, I, 30) : '') + b.svg + a.svg
      + setz(0, 0, wolke(250, 62, 1.7, I) + g.svg + bart(g.kopf, 13, -1, ROT) + linie(`M${g.hand[0]} ${g.hand[1]}l-8 -12l8 2l-8 -14`, 3.4, ROT), { sicht: da }); } },
  /* urbs – Urbs magna est. Mauer, Tor, Dächer, Tempel: die Stadt (rot) baut sich auf; ein Wanderer staunt. */
  'a18-2': { dauer: 8, schluss: 5, alt: 'Stück für Stück baut sich eine große Stadt auf: Mauer, Tor, viele Dächer und ein Tempel. Ein Wanderer bleibt staunend davor stehen.', zeichne(t) {
    const w = vir(t, [0, -30, 4.6, 52], { g: 15, ...(t > 4.8 ? { av: [150, 170], ah: [140, 165], kopf: -16 } : {}) }), T = (t0, s) => { const a = k(t, t0, 0, t0 + .7, 1); return a < .02 ? '' : setz(0, B, setz(0, -B, s), { k: 1, ky: a }); };
    return flur() + T(1.6, D.haus(170, B - 60, 54, 60, ROT, { schorn: 0 }) + D.haus(226, B - 64, 60, 70, ROT, { schorn: 0 }) + D.haus(290, B - 60, 56, 62, ROT, { schorn: 0 })) + T(2.6, tempel(318, B - 62, 64, 96, ROT, 3)) + T(3.4, kasten(250, B - 150, 14, 90, ROT) + vieleck([[246, B - 150], [257, B - 166], [268, B - 150]], ROT)) + T(.3, mauer(110, 360, B, 64, ROT)) + T(1, tor(150, B, 34, 56, 1, ROT)) + w.svg; } },
  /* ager – In agris laborant. Der Ochse zieht den Pflug, Furche um Furche; auf dem Acker (rot) wächst das Korn. */
  'a18-3': { dauer: 8, schluss: 6, alt: 'Ein Bauer pflügt mit dem Ochsen. Hinter ihnen wächst auf dem Acker das Korn.', zeichne(t) {
    const x = k(t, 0, 20, 6, 300), b = vir(t, [0, -30, 6, 250], { rumpf: 16, av: [50, 80], ah: [44, 76] });
    return kasten(0, B + 10, 360, 18) + pf(`M0 ${B + 12}V${B - 2}H${N(Math.max(0, x - 70))}v14Z`, ROT) + feld(4, Math.max(4, x - 74), B, ROT, t, teil(t, 0, 8) * .6 + .5) + kasten(0, B, 360, 12, I).replace('<rect', '<rect opacity="0"') + linie(`M0 ${B + 1}H360`, 2.4) + D.kuh(x, B, { ph: t * 2 }) + linie(`M${b.hand[0]} ${b.hand[1]}L${x - 52} ${B - 22}L${x - 60} ${B}`, 3.4) + linie(`M${x - 52} ${B - 22}L${x - 30} ${B - 34}`, 2.4) + b.svg + sonne(60, 40, 10, I, t * .3); } },
  /* mare – Mare altum est. Der Fischer lässt den Anker hinab; das Seil läuft und läuft, der Anker findet keinen Grund. Das Meer: weiß mit rotem Rand. */
  'a18-4': { dauer: 8.5, schluss: 4.4, alt: 'Ein Fischer im Boot lässt den Anker ins Meer hinab. Das Seil reicht nicht bis zum Grund.', zeichne(t) {
    const y0 = 94, we = x => y0 + 3 * sin(x * .045 + t * 1.5) + 1.5 * sin(x * .11 - t * 2.2), bx = 104, by = we(bx) + 2, g = 15;
    const sink = k(t, 1.3, 0, 6.4, 1), weg = t > 5.7, ax = bx + 62, ay = t < 1.3 ? k(t, 0, by - 34, .6, by - 52, 1.3, by - 30) : by - 30 + sink * 190;
    const M = fig({ x: bx + 8, y: 0, huefte: by - 13, g, kind: false, haar: 'locken', kleid: 'tunika', bv: [4, 0], bh: [-4, 0], rumpf: k(t, 0, 6, 1.3, 16, 5.7, 18, 6.1, 34, 6.8, 2, 8.5, 6), kopf: k(t, 0, 0, 1.3, 14, 5.7, 18, 6.8, 20, 7.4, -6, 8, 18) }, m => {
      const halt = greif(m.schulter, [ax - 10, by - 34], g, 1);
      return { av: t < 1.3 ? greif(m.schulter, [ax - 10, ay - 6], g, 1) : k(t, 1.3, halt, 5.7, halt, 6.1, greif(m.schulter, [ax, by - 14], g, 1), 6.8, [150, 172], 7.6, [150, 172], 8.2, [20, 150]), ah: k(t, 5.7, [-6, 10], 6.8, [140, 165], 7.6, [140, 165], 8.2, [-6, 10]) }; });
    let o = sonne(308, 40, 10) + vogel(238 + 10 * sin(t * .7), 48 + 3 * sin(t * 1.3), 9, .8 * sin(t * 9)) + vogel(268 + 8 * sin(t * .6 + 1), 30, 6, .8 * sin(t * 10 + 2));
    let d = `M-6 ${N(we(0))}`; for (let x = 12; x <= 372; x += 12) d += `L${x} ${N(we(x))}`; o += M.svg + pf(d + 'V230H-6Z', WEISS, ` stroke="${ROT}" stroke-width="4" stroke-linejoin="round"`);
    for (let i = 0; i < 5; i++) { const x = 30 + i * 74 + 8 * sin(t + i), y = 114 + (i * 37 % 60); o += linie(`M${N(x)} ${y}q6 -4 12 0t12 0`, 1.4, ROT); }
    o += D.fisch(400 - (t * 44) % 470, 128, { blick: -1, ph: t * 8 }) + D.fisch(-60 + ((t * 30 + 120) % 480), 160, { k: .7, ph: t * 9 }) + D.fisch(-84 + ((t * 30 + 120) % 480), 170, { k: .7, ph: t * 9 + 1 }) + D.fisch(430 - t * 34, 196, { k: 1.7, blick: -1, ph: t * 6 });
    const h = M.hand, oben = weg ? k(t, 5.7, h, 6.6, [ax, 250]) : h;
    if (ay < 236 || !weg) o += linie(`M${N(oben[0])} ${N(oben[1])}Q${N(ax + 2)} ${N((oben[1] + ay) / 2)} ${ax} ${N(ay - 5)}`, 2, I);
    o += anker(ax, ay, I, 4 * sin(t * 2));
    return o + boot(bx, by, I, 1.5 * sin(t * 1.5)) + (t < 5.6 ? linie(`M${bx - 30} ${N(by - 9)}q6 -9 12 0q6 -7 12 0`, 2, I) : ''); } },
  /* caelum – Caelum video. Einer liegt im Gras und schaut hinauf: Der Himmel (weiß, roter Rand) wölbt sich über ihm, Sonne, Wolken, Vögel. */
  'a18-5': { dauer: 8, schluss: 4, alt: 'Ein Junge liegt im Gras und zeigt nach oben. Über ihm wölbt sich der weite Himmel mit Sonne, Wolken und Vögeln.', zeichne(t) {
    const a = k(t, .3, .05, 2.6, 1), u = teil(t, 2, 8), m = mensch({ x: 150, y: 0, huefte: B - 10, g: 15, haar: 'locken', kleid: 'tunika', rumpf: -78, kopf: -10, bv: [84, -30], bh: [88, 0], av: t > 3 ? [150 + 6 * sin(t * 3), 170] : [60, 80], ah: [40, 60] });
    return setz(180, B, pf('M-176 0A176 176 0 0 1 176 0Z', WEISS, ` stroke="${ROT}" stroke-width="5"`), { k: a }) + (a > .9 ? sonne(70 + 200 * u, 150 - 96 * sin(PI * (.1 + u * .8)), 12, I, t) + wolke(250 - 40 * u, 96, 1.1) + wolke(120 + 30 * u, 66, .8) + vogel(196 + 40 * sin(t), 120 + 8 * sin(t * 2), 10, sin(t * 9)) + vogel(226 + 40 * sin(t), 132 + 8 * sin(t * 2), 7, sin(t * 9 + 1)) : '') + boden() + m.svg; } },
  /* terra – Terra marique. Nach langer Fahrt taucht Land (rot) auf: anlegen, an Land springen, den Boden küssen. */
  'a18-6': { dauer: 8.5, schluss: 5.4, alt: 'Ein Schiff fährt über das Meer. Land taucht auf; der Seemann springt an Land und kniet sich auf den festen Boden.', zeichne(t) {
    const lx = k(t, .6, 380, 4, 190), sx = k(t, 0, 70, 4, 132), an2 = t > 4.2, m = an2 ? vir(t, [4.2, 150, 5.2, 232], { g: 15, y: B - 26, rumpf: k(t, 5.4, 0, 6.2, 70), av: k(t, 5.4, [10, 20], 6.2, [60, 30]), huefte: t > 5.4 ? B - 26 - 68 + 40 * teil(t, 5.4, 6.2) : undefined, bv: t > 5.4 ? [60 * teil(t, 5.4, 6.2), -70 * teil(t, 5.4, 6.2)] : undefined, bh: t > 5.4 ? [40 * teil(t, 5.4, 6.2), -90 * teil(t, 5.4, 6.2)] : undefined }) : mensch({ x: sx - 6, y: 0, huefte: B - 30, g: 15, kind: false, haar: 'kurz', kleid: 'tunika', av: t > 2 ? [120, 100] : [30, 60], bv: [4, 0], bh: [-4, 0] });
    return [0, 1, 2].map(i => welle(B - 4 + i * 9, t + i, -10, 370, 2)).join('') + pf(`M${N(lx)} 230V${B - 14}Q${N(lx + 40)} ${B - 34} ${N(lx + 90)} ${B - 30}T${N(lx + 190)} ${B - 60}V230Z`, ROT) + setz(lx + 120, B - 34, D.palme(0, 0, 60, ROT)) + m.svg + D.boot(sx, B - 6 + 2 * sin(t * 2), .9, I, 1); } },
  /* iter – Iter longum est. Der Weg (rot) zieht sich; Meilenstein um Meilenstein, die Sonne wandert, der Wanderer wird müde. */
  'a18-7': { dauer: 8.5, schluss: 4.6, alt: 'Ein Wanderer geht auf einem langen roten Weg. Meilensteine ziehen vorbei, die Sonne sinkt, und der Weg nimmt kein Ende.', zeichne(t) {
    const mued = teil(t, 3, 8), m = mensch({ x: 150, y: B - 4, g: 17, kind: false, haar: 'kurz', kleid: 'tunika', ...gang(t * (2.2 - mued)), rumpf: 4 + 22 * mued, kopf: 16 * mued }), u = teil(t, 0, 8.5);
    let o = sonne(60 + 240 * u, 60 + 90 * u * u, 11, I, t * .3) + kasten(0, B + 6, 360, 22) + pf(`M0 ${B + 8}V${B - 6}H360V${B + 8}Z`, ROT) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => kasten(((i * 52 - t * 46) % 416 + 416) % 416 - 28, B - 1, 26, 2.4, P)).join('');
    for (let i = 0; i < 3; i++) { const x = 420 - ((t * 46 + i * 160) % 480); o += kasten(x - 9, B - 40, 18, 36, I, 6); }
    return o + m.svg + linie(`M${m.hand[0]} ${m.hand[1] - 30}V${B - 4}`, 3); } },
  /* equus – Equus currit. Das Pferd (rot) galoppiert davon, der Junge mit dem Strick kommt nicht hinterher. */
  'a18-8': { dauer: 7, schluss: 2.6, alt: 'Ein Pferd galoppiert über die Wiese. Ein Junge läuft mit einem Strick hinterher und holt es nicht ein.', zeichne(t) {
    const x = k(t, 0, 110, 1, 120, 6.4, 470), p = pu(t, [0, 30, 1, 30, 6.6, 250], { renn: t > 1, av: [60, 110] });
    return boden() + baum(318, B, 130) + p.svg + linie(`M${p.hand[0]} ${p.hand[1]}q14 10 26 2`, 2.4) + D.pferd(x, B - (t > 1 ? 5 * Math.abs(sin(t * 8)) : 0), { f: ROT, ph: t > 1 ? t * 2.8 : undefined }) + (t > 1.2 ? [0, 1, 2].map(i => linie(`M${N(x - 66 - i * 14)} ${B - 10 - i * 10}h${-12 - 6 * sin(t * 9 + i)}`, 2.4)).join('') : ''); } },
});
/* ===== Stufe 1 · a19 Hören, lesen, glauben ===== */
Object.assign(SZENEN, {
  /* quaerere – Amicum quaero. Er sucht (rot): hinter der Säule, im Fass – und findet den Freund hinter dem Baum. */
  'a19-3': { dauer: 8.5, schluss: 2.6, alt: 'Ein Mann sucht überall: Er schaut hinter eine Säule und in ein Fass. Schließlich findet er seinen Freund, der sich hinter dem Baum versteckt hat.', zeichne(t) {
    const W1 = [0, 20, 1.4, 62, 2.6, 62, 3.8, 150, 5, 150, 6.4, 236], x = k(t, ...W1), st = an(t, 1.4, 2.6) || an(t, 3.8, 5), m = vir(t, W1, { f: ROT, g: 17, ...(st ? { rumpf: 26, kopf: 10 * sin(t * 6), av: [118, 196] } : {}), ...(t > 6.4 ? jubel(t) : {}) }), fx = k(t, 6.4, 300, 7.2, 276);
    return flur() + saeule(96, B, 150) + kasten(160, B - 44, 40, 44, I, 8) + kasten(158, B - 34, 44, 4, P) + kasten(158, B - 14, 44, 4, P) + vir(t, fx, { blick: -1, haar: 'locken', g: 17, ...(t > 6.4 ? { av: wink(t) } : {}) }).svg + baum(310, B, 170) + kasten(298, B - 110, 24, 110) + m.svg + (st ? D.text(x + 30, B - 130, '?', 26, ROT) : ''); } },
  /* audire – Vocem audio. Hinter der Mauer singt jemand; die Töne (rot) wandern bis an sein Ohr. */
  'a19-4': { dauer: 7.5, schluss: 3.6, alt: 'Hinter einer Mauer singt eine Frau. Rote Schallwellen wandern über die Mauer bis zum Ohr eines Mannes; er legt die Hand ans Ohr und lauscht.', zeichne(t) {
    const m = vir(t, 96, { av: t > 1.6 ? [150, 218] : [10, 20], kopf: t > 1.6 ? -8 : 0, rumpf: t > 1.6 ? 8 : 0 }), s = fem(t, 316, { blick: -1, g: 17, av: [70 + 10 * sin(t * 3), 130], kopf: -10 });
    return flur() + s.svg + kasten(236, B - 96, 26, 96) + [0, 1, 2, 3, 4].map(i => { const u = ((t * .5 + i * .2) % 1), x = 290 - 170 * u; return t > .6 ? linie(`M${N(x)} ${B - 150 + 30 * u}q-12 14 0 28`, 3.4, ROT).replace('<path', `<path opacity="${N(1 - u * .4)}"`) : ''; }).join('') + m.svg + (t > 3 ? kreis(m.kopf[0] + 2, m.kopf[1] - 1, 4.6, ROT) : ''); } },
  /* legere – Librum lego. Er liest in der Rolle (rot); Zeile um Zeile, und aus ihr steigen die Bilder der Geschichte auf. */
  'a19-5': { dauer: 8, schluss: 4.4, alt: 'Ein Mann sitzt und liest in einer roten Schriftrolle. Sein Kopf wandert die Zeilen entlang, und über der Rolle steigen Bilder auf: ein Schiff, ein Stern.', zeichne(t) {
    const m = sed(110, { av: [60, 106], ah: [54, 102], kopf: 14 + 5 * sin(t * 2.4), rumpf: 8 }), z = Math.floor(t * 1.1) % 4, rx = m.hand[0] + 16, ry = m.hand[1] - 40;
    return flur() + hocker(90, B, 40, 36) + m.svg + setz(rx, ry, kasten(-20, -4, 40, 7, ROT, 3.5) + kasten(-17, 0, 34, 44, ROT) + kasten(-14.5, 2, 29, 40, P) + kasten(-20, 42, 40, 7, ROT, 3.5) + [0, 1, 2, 3].map(i => kasten(-11, 8 + i * 8, i === 3 ? 14 : 22, 2.2, i === z ? ROT : I, 1)).join(''), { dreh: -6 }) + (t > 2.4 ? setz(236, 96 - 30 * teil(t, 2.4, 6), D.boot(0, 0, .5), { sicht: teil(t, 2.4, 3.2) }) : '') + (t > 4 ? setz(296, 70 - 20 * teil(t, 4, 7), stern(0, 0, 10), { sicht: teil(t, 4, 4.8) }) : ''); } },
  /* scribere – Litteras scribo. Der Griffel (rot) füllt die Wachstafel Zeile um Zeile mit Schrift (rot); dann hebt er sie hoch. */
  'a19-6': { dauer: 8, schluss: 5.2, alt: 'Ein Mann sitzt am Tisch und schreibt mit einem roten Griffel Zeile um Zeile auf eine Wachstafel. Dann hebt er die fertige Tafel hoch.', zeichne(t) {
    const g = 19, tx = 134, ty = B - 118, tb = 52, th = 62, n = 4, z0 = .8, zd = 1.08, zeile = Math.min(n - 1, Math.max(0, Math.floor((t - z0) / zd))), u = Math.max(0, Math.min(1, (t - z0 - zeile * zd) / (zd - .26))), zur = zeile < n - 1 ? teil(t - z0 - zeile * zd, zd - .24, zd) : 0, lx = i => [tx + 6, tx + tb - 14 - (i === n - 1 ? 10 : 0)], ly = i => ty + 13 + i * 12, wy = (x, i) => ly(i) - 3.6 * Math.abs(sin((x - lx(i)[0]) * .42 + i * 1.7)) * (.55 + .45 * sin((x - lx(i)[0]) * .17 + i)), heb = k(t, 6, 0, 7, 1);
    const xs = lx(zeile)[0] + (lx(zeile)[1] - lx(zeile)[0]) * u, sp = [k(zur, 0, xs, 1, lx(0)[0]), zur > 0 ? k(zur, 0, wy(xs, zeile), 1, ly(zeile + 1)) : wy(xs, zeile)], fig1 = { huefte: B - 45, boden: B, bv: [86, 2], bh: [80, -2], g, kind: false, haar: 'kurz', kleid: 'tunika', kopf: k(t, 0, 10, 5.2, 12, 6, 0, 7, -10) }, sch = mensch({ ...fig1, x: 104, y: B }).schulter;
    const M = fuehrt(sp, 104, { ...fig1, ah: armzu(sch, [tx - 2, ty + th - 6 - 22 * heb], g, 1, -.05), hh: 'zu', stift: (s, h) => { const d = [h[0] - s[0], h[1] - s[1]], l = Math.hypot(...d), e = [s[0] + d[0] / l * 27, s[1] + d[1] / l * 27]; return linie(`M${N(s[0])} ${N(s[1])}L${N(e[0])} ${N(e[1])}`, 4, ROT) + kreis(e[0], e[1], 3.2, ROT); }, los: k(t, 5.2, 0, 5.9, 1), dann: [34, 70] });
    let s = kasten(tx - 4, ty - 4, tb + 8, th + 8, I, 4) + kasten(tx, ty, tb, th, P, 2);
    for (let i = 0; i < n; i++) { const v = i < zeile || t > z0 + n * zd - .3 ? 1 : i === zeile && t >= z0 ? u : 0; if (v <= 0) continue; const [a, b] = lx(i); let d = ''; for (let x = a; x <= a + (b - a) * v + .01; x += 1.5) d += (d ? 'L' : 'M') + N(x) + ' ' + N(wy(x, i)); s += linie(d, 1.9, ROT); }
    return flur() + hocker(82, B, 40, 41) + tisch(tx - 6, B, 96, 54) + setz(tx + tb / 2, ty + th + 4 - 22 * heb, setz(-(tx + tb / 2), -(ty + th + 4), s), { dreh: -9 * heb }) + M.svg; } },
  /* loqui – Cum amico loquor. Zwei im Gespräch: Die Worte (rot) gehen hin und her. */
  'a19-7': { dauer: 8, schluss: 2.4, alt: 'Zwei Freunde sitzen sich gegenüber und unterhalten sich. Abwechselnd erscheint über dem einen und über dem anderen eine Sprechblase mit roten Zeilen.', zeichne(t) {
    const w = Math.floor(t / 1.5) % 2, s = Math.min(1, ((t % 1.5) / 1.5) * 4) * Math.min(1, (1 - (t % 1.5) / 1.5) * 5), a = sed(100, { av: w === 0 ? [70 + 10 * sin(t * 6), 120] : [36, 70], kopf: w ? 8 * Math.max(0, sin(t * 6)) : 0 }), b = sed(260, { blick: -1, haar: 'locken', av: w === 1 ? [70 + 10 * sin(t * 6), 120] : [36, 70], kopf: w ? 0 : 8 * Math.max(0, sin(t * 6)) });
    return flur() + hocker(80, B, 40, 36) + hocker(240, B, 40, 36) + a.svg + b.svg + (w === 0 ? rede(150, 44, 36, 26, [a.kopf[0] + 14, a.kopf[1] - 6], worte(150, 44, 1.2), s) : rede(210, 44, 36, 26, [b.kopf[0] - 14, b.kopf[1] - 6], worte(210, 44, 1.2, ROT, 2 + (Math.floor(t / 1.5) % 3 === 1 ? 1 : 0)), s)); } },
  /* cognoscere – Te cognosco. Wer ist der Vermummte? Der Mantel fällt – ah (rot)! Der alte Freund. */
  'a19-8': { dauer: 8, schluss: 5, alt: 'Ein Vermummter im Mantel kommt näher; der Mann wundert sich. Dann fällt der Mantel: Ein rotes Ausrufezeichen leuchtet auf, er erkennt seinen Freund und breitet die Arme aus.', zeichne(t) {
    const ab = k(t, 3.6, 0, 4.4, 1), f = vir(t, [0, 400, 3, 250], { blick: -1, haar: 'locken', starr: 1, ...(t > 4.6 ? { av: [80, 100] } : {}) }), m = vir(t, 104, { av: t > 4.6 ? [80, 100] : t > 1.4 ? [60, 170] : [10, 20], kopf: t > 1.4 && t < 3.6 ? 12 : 0 });
    return flur() + m.svg + f.svg + bart(f.kopf, 18, -1) + (ab < .98 ? setz(f.kopf[0], f.kopf[1] - 16 + 150 * ab, pf('M-16 2Q-18 -14 0 -16Q18 -14 16 2L26 112H-26Z'), { ky: 1 - .8 * ab, k: 1 }) : pf(`M${f.kopf[0] - 30} ${B}q30 -12 60 0Z`)) + (an(t, 1.4, 3.6) ? D.text(m.kopf[0] + 30, m.kopf[1] - 26, '?', 28) : '') + (t > 4.2 ? setz(m.kopf[0] + 30, m.kopf[1] - 40, kasten(-4, -22, 8, 26, ROT, 4) + kreis(0, 12, 5, ROT), { k: 1 + .12 * sin(t * 9) }) : ''); } },
  /* inquit – „Veni“, inquit, „mecum!“ Er sagt es (rote Worte) und winkt: Komm mit! Der andere folgt. */
  'a19-9': { dauer: 7.5, schluss: 2.6, alt: 'Ein Mann sagt etwas; in seiner Sprechblase stehen rote Zeilen. Dabei winkt er dem Jungen, mitzukommen, und beide gehen zusammen los.', zeichne(t) {
    const s = k(t, .5, 0, 1.2, 1, 3.6, 1, 4.2, 0), a = vir(t, [0, 150, 4.2, 150, 7.4, 340], { av: an(t, 1.2, 4.2) ? [90 + 30 * sin(t * 6), 150 + 30 * sin(t * 6)] : undefined, blick: t < 4.2 ? -1 : 1, starr: t < 4.2 ? 1 : 0 }), b = pu(t, [0, 60, 4.4, 60, 7.4, 280], { haar: 'zopf', g: 16 });
    const A = an(t, 1.2, 4.2) ? a : vir(t, [0, 150, 4.2, 150, 7.4, 340], { blick: t < 4.2 ? -1 : 1, starr: t < 4.2 ? 1 : 0 });
    return flur() + b.svg + A.svg + rede(220, 50, 40, 28, [A.kopf[0] + 6, A.kopf[1] - 14], worte(220, 50, 1.3), s); } },
});
/* ===== Stufe 1 · a20 Nehmen, schicken, führen ===== */
Object.assign(SZENEN, {
  /* iubere – Rex milites venire iubet. Der König streckt befehlend den Arm aus (roter Pfeil): Die Soldaten rennen herbei und stehen stramm. */
  'a20-2': { dauer: 7.5, schluss: 3.6, alt: 'Der König streckt befehlend den Arm aus; ein roter Pfeil zeigt vor seine Füße. Zwei Soldaten rennen herbei und stellen sich genau dort auf.', zeichne(t) {
    const r = vir(t, 70, { haar: 'locken', av: t > .8 ? [88, 70] : [10, 20] }), p = k(t, .8, 0, 1.8, 1);
    return flur() + r.svg + D.krone(r.kopf[0], r.kopf[1] - 13, .7) + bart(r.kopf, 18, 1) + (p > .02 ? pfeil(116, 60, 116 + 60 * p, 60 + 96 * p, 10, ROT) : '') + leg(t, [1.8, 400, 4.2, 196], { blick: -1, g: 17, sp: I, renn: t > 1.8 && t < 4.2, starr: 1 }).svg + leg(t, [2.1, 430, 4.8, 250], { blick: -1, g: 17, sp: I, haar: 'locken', renn: t > 2.1 && t < 4.8, starr: 1 }).svg; } },
  /* mittere – Litteras mitto. Er gibt dem Boten den Brief (rot) mit; der rennt mit ihm davon. */
  'a20-3': { dauer: 7.5, schluss: 3.4, alt: 'Ein Mann gibt einem Boten einen roten Brief. Der Bote läuft damit los und verschwindet in der Ferne; der Mann winkt ihm nach.', zeichne(t) {
    const a = vir(t, 86, { av: t < 2.4 ? k(t, .6, [40, 90], 1.6, [80, 92]) : t < 5.6 ? wink(t) : [10, 20] }), b = pu(t, [0, 162, 2.4, 162, 6.6, 420], { g: 16, renn: t > 2.4, blick: t < 2.4 ? -1 : 1, starr: t < 2.4 ? 1 : 0, haar: 'locken', ...(t < 2.4 ? { av: k(t, 1, [10, 20], 1.8, [80, 92]) } : {}) }), bei = t > 1.9;
    return flur() + [0, 1, 2].map(i => kasten(330 - i * 0, B - 40, 18, 36, I, 6)).join('') + a.svg + b.svg + brief(bei ? b.hand[0] : a.hand[0], (bei ? b.hand[1] : a.hand[1]) - 6) + (t > 2.4 ? pfeil(170, 44, 170 + 150 * teil(t, 2.4, 4), 44, 9, ROT) : ''); } },
  /* ponere – Librum in mensa pono. Er legt die Rolle (rot) auf den Tisch: ablegen, loslassen, da liegt sie. */
  'a20-4': { dauer: 7, schluss: 4.4, alt: 'Ein Mann kommt mit einer roten Schriftrolle in der Hand zum Tisch und legt sie darauf ab. Dann geht er, die Rolle bleibt liegen.', zeichne(t) {
    const W1 = [0, -30, 2.2, 130, 4.6, 130, 6.8, -30], ab = t > 3.6, m = vir(t, W1, { starr: t < 4.8 ? 1 : 0, blick: 1, av: t < 4.6 ? k(t, 0, [50, 96], 2.2, [50, 96], 3.4, [56, 84], 4.2, [56, 84], 4.6, [10, 20]) : undefined, rumpf: k(t, 2.4, 0, 3.4, 22, 4.2, 22, 4.6, 0) });
    const M2 = t < 4.6 ? m : vir(t, W1, {});
    return flur() + tisch(170, B, 90, 54) + M2.svg + setz(ab ? 206 : m.hand[0] + 4, ab ? B - 60 : m.hand[1] - 4, kasten(-18, -4, 36, 9, ROT, 4.5) + kreis(-18, .5, 5.5, ROT) + kreis(18, .5, 5.5, ROT)) + (an(t, 2.6, 3.8) ? pfeil(206, 40, 206, 40 + 60 * teil(t, 2.6, 3.4), 9, ROT) : ''); } },
  /* tenere – Manum tuam teneo. Das Kind balanciert auf der Mauer; die Mutter hält seine Hand (rot) fest – es wackelt und fällt nicht. */
  'a20-5': { dauer: 7.5, schluss: 2.6, alt: 'Ein Kind balanciert auf einer Mauer und wackelt. Die Mutter geht nebenher und hält fest seine Hand; die Hände sind rot.', zeichne(t) {
    const x = k(t, 0, 110, 7, 270), w = 12 * sin(t * 4), c = rothand(mensch({ x, y: B - 50, g: 14, haar: 'zopf', kleid: 'tunika', ...gang(x / 20, .6), rumpf: w, ah: [-46, -40], av: [60 + w * 2, 100], hh: 'zu' }), true);
    const m = rothand(fig({ x: x - 66, y: B, g: 18, kind: false, haar: 'knoten', kleid: 'kleid', ...gang(x / 28, .7), hv: 'zu' }, q => ({ av: greif(q.schulter, c.hand2, 18, 1) })));
    return flur() + kasten(40, B - 50, 280, 50) + [0, 1, 2, 3, 4, 5].map(i => linie(`M${60 + i * 46} ${B - 50}v50`, 1.2, P)).join('') + c.svg + m.svg; } },
  /* capere – Urbem capiunt. Leiter an die Mauer, hinauf – und oben pflanzen die Eroberer (rot) ihr Feldzeichen auf. */
  'a20-6': { dauer: 8, schluss: 5.6, alt: 'Rote Soldaten legen eine Leiter an die Stadtmauer und steigen hinauf. Oben stecken sie ihre rote Fahne auf; der Verteidiger läuft davon.', zeichne(t) {
    const st = k(t, 1.6, 0, 4.4, 1), a = leg(t, [0, -30, 1.6, 150], { f: ROT, g: 15, y: B - 96 * st, starr: 1, ...(t > 1.6 && t < 4.4 ? { bv: [40 + 30 * sin(t * 8), -40], bh: [40 - 30 * sin(t * 8), -40], av: [120, 160], ah: [110, 150] } : {}) }), ax = k(t, 4.4, 150, 5, 212);
    const A = t > 4.4 ? leg(t, [4.4, 176, 5.2, 226], { f: ROT, g: 15, y: B - 100 }) : a;
    return flur() + (t < 5 ? vir(t, [0, 260, 3.8, 260, 5, 400], { y: B - 100, g: 15, blick: t > 3.8 ? 1 : -1, renn: t > 3.8, av: t < 3.8 ? [100, 120] : undefined, starr: t < 3.8 ? 1 : 0 }).svg : '').replace('undefined', '') + kasten(190, B - 100, 170, 100) + [0, 1, 2, 3, 4, 5, 6].map(i => kasten(190 + i * 26, B - 112, 14, 14)).join('') + D.leiter(168, B, 118, 16) + A.svg + leg(t, [1, -40, 3.4, 96], { f: ROT, g: 15, sp: ROT, haar: 'locken' }).svg + (t > 5.4 ? fahne(250, B - 100, 70 * teil(t, 5.4, 6), ROT, t) : ''); } },
  /* ducere – Milites in urbem ducit. Vorneweg der Anführer (rot) mit dem Feldzeichen; hinter ihm folgen die Soldaten in die Stadt. */
  'a20-7': { dauer: 8, schluss: 3.6, alt: 'Ein roter Anführer mit dem Feldzeichen geht voran zum Stadttor. Hinter ihm folgen in einer Reihe drei Soldaten.', zeichne(t) {
    const W = i => [0, -30 - i * 50, 7.6, 300 - i * 50], d = leg(t, W(0), { f: ROT, g: 16, ah: [60, 120] }); let o = flur() + tor(320, B, 44, 80, 1);
    for (let i = 3; i >= 1; i--) o += leg(t, W(i), { g: 15, sch: I, haar: i % 2 ? 'locken' : 'kurz' }).svg;
    return o + fahne(d.hand2[0], d.hand2[1] + 30, 110, ROT, t) + d.svg + tor(320, B, 44, 80, 1).replace(/<path[^>]*fill="#f4ead2"[^>]*>/, ''); } },
  /* accipere – Litteras accipio. Der Bote kommt angerannt; sie streckt die Hände aus und nimmt den Brief (rot) entgegen. */
  'a20-8': { dauer: 7.5, schluss: 4, alt: 'Ein Bote kommt mit einem roten Brief angerannt. Die Frau streckt beide Hände aus, nimmt den Brief entgegen und drückt ihn an sich.', zeichne(t) {
    const b = pu(t, [0, -30, 2.8, 150], { g: 16, renn: t < 2.8, haar: 'locken', av: [80, 92] }), f = fem(t, 232, { blick: -1, av: k(t, 1.6, [10, 20], 2.8, [80, 92], 4.4, [80, 92], 5.2, [50, 150]), ah: k(t, 1.6, [-8, 6], 2.8, [70, 88], 4.4, [70, 88], 5.2, [44, 140]) }), bei = t > 3.6;
    return flur() + D.haus(320, B, 90, 140, I, { schorn: 0 }) + b.svg + f.svg + brief(bei ? f.hand[0] : b.hand[0], (bei ? f.hand[1] : b.hand[1]) - 6) + (an(t, 2.8, 4.4) ? pfeil(160, 50, 160 + 50 * teil(t, 2.8, 3.6), 50, 9, ROT) : ''); } },
  /* relinquere – Urbem relinquunt. Die Familie zieht mit dem Karren fort; zurück bleibt die Stadt (rot), immer kleiner. */
  'a20-9': { dauer: 8, schluss: 4.6, alt: 'Eine Familie zieht mit einem beladenen Karren fort und schaut noch einmal zurück. Hinter ihnen bleibt die rote Stadt zurück und wird immer kleiner.', zeichne(t) {
    const s = k(t, 0, 1, 7, .45), v = vir(t, 258, { g: 16, ...gang(t * 2), kopf: an(t, 3, 4.6) ? -30 : 0, ah: [-30, -20] }), f = fem(t, 318, { g: 16, ...gang(t * 2 + .5), blick: an(t, 3.4, 5) ? -1 : 1 });
    return flur() + setz(56, B, mauer(-60, 60, 0, 60, ROT) + tor(0, 0, 30, 50, 1, ROT) + D.haus(-34, -60, 36, 44, ROT, { schorn: 0 }) + D.haus(30, -60, 40, 54, ROT, { schorn: 0 }), { k: s }) + karren(206, B, t * 120, I, kasten(-26, -52, 22, 22, I, 3) + kasten(0, -48, 20, 18, I, 3) + amphora(16, -30, I, .7)) + linie(`M268 ${B - 34}L${v.hand2[0]} ${v.hand2[1]}`, 3) + v.svg + f.svg + pu(t, 296, { g: 12, ...gang(t * 2.6) }).svg; } },
});
/* ===== Stufe 1 · a21 Kommen, folgen, müssen ===== */
Object.assign(SZENEN, {
  /* venire – Veni, vidi, vici. Aus der Ferne kommt jemand (rot) näher und näher, bis er vor der Wartenden steht. */
  'a21-1': { dauer: 7.5, schluss: 3.4, alt: 'Eine Frau wartet vor ihrem Haus. Aus der Ferne kommt eine rote Gestalt näher und wird dabei größer, bis sie bei ihr ankommt.', zeichne(t) {
    const u = teil(t, .4, 5.6), g = 5 + 13 * u, x = 330 - 150 * u, y = B - 70 * (1 - u), f = fem(t, 110, { av: t > 4.4 ? wink(t) : [118, 196], kopf: -4 });
    return flur() + pf(`M150 ${B}Q260 ${B - 30} 360 ${B - 76}V${B}Z`) + D.haus(40, B, 100, 150, I, { schorn: 0 }) + f.svg + mensch({ x, y, g, kind: false, haar: 'locken', kleid: 'tunika', blick: -1, f: ROT, ...(u < 1 ? gang(t * 2.6) : { av: wink(t) }) }).svg; } },
  /* sequi – Te sequor. Wohin der Mann mit der Fackel auch geht, das Kind (rot) folgt ihm auf dem Fuß. */
  'a21-2': { dauer: 8, schluss: 2.6, alt: 'Ein Mann mit einer Fackel geht voran, bleibt stehen, kehrt um und geht wieder los. Ein rotes Kind folgt ihm bei jedem Schritt in gleichem Abstand.', zeichne(t) {
    const W1 = [0, 60, 2.4, 240, 3, 240, 5, 120, 5.6, 120, 8, 320], m = vir(t, W1, { g: 17, av: [80, 150] }), c = pu(t, W1.map((v, i) => i % 2 ? v : v + .55), { f: ROT, g: 15, haar: 'zopf' });
    return flur() + c.svg + m.svg + linie(`M${m.hand[0]} ${m.hand[1]}v-22`, 4) + setz(m.hand[0], m.hand[1] - 22, pf('M0 0Q-9 -9 -3 -18Q-2 -11 2 -14Q0 -24 6 -28Q6 -18 9 -12Q12 -5 0 0Z'), { k: 1 + .1 * sin(t * 13) }); } },
  /* redire – Domum redeo. Er geht fort, kehrt am Meilenstein um (roter Bogen) und geht nach Hause zurück. */
  'a21-8': { dauer: 8, schluss: 4.6, alt: 'Ein Mann geht von seinem Haus fort bis zu einem Meilenstein. Dort kehrt er um; ein roter Pfeil macht einen Bogen und zeigt zurück zum Haus, und er geht heim.', zeichne(t) {
    const m = vir(t, [0, 96, 3, 270, 3.6, 270, 7.4, 100], { g: 17 }), p = k(t, 3, 0, 4.6, 1);
    return flur() + D.haus(40, B, 100, 150, I, { schorn: 0 }) + kasten(296, B - 44, 20, 44, I, 7) + (p > .02 ? `<path d="M150 62H${N(150 + 120 * Math.min(1, p * 2))}${p > .5 ? `a18 18 0 0 1 0 36H${N(270 - 150 * (p * 2 - 1))}` : ''}" fill="none" stroke="${ROT}" stroke-width="8" stroke-linecap="round"/>` + (p > .52 ? setz(270 - 150 * (p * 2 - 1), 98, vieleck([[4, -13], [-16, 0], [4, 13]], ROT)) : '') : '') + m.svg; } },
  /* tollere – Manus ad caelum tollit. Vor dem Altar hebt sie beide Hände (rot) hoch zum Himmel. */
  'a21-9': { dauer: 7, schluss: 3.6, alt: 'Eine Frau steht vor einem Altar und hebt langsam beide Hände hoch zum Himmel. Die Hände sind rot; rote Pfeile zeigen nach oben.', zeichne(t) {
    const h = k(t, .8, 0, 2.8, 1), f = fem(t, 150, { g: 16, av: [20 + 116 * h, 40 + 126 * h], ah: [10 + 116 * h, 30 + 122 * h], kopf: -18 * h, hv: 'frei', hh: 'frei', teil: { hand: ROT } }), p = teil(t, 2.6, 3.6);
    return flur() + altar(240, B) + setz(240, B - 40, pf('M0 0Q-10 -10 -3 -20Q-2 -12 2 -16Q0 -26 6 -30Q6 -20 10 -14Q13 -6 0 0Z'), { k: 1 + .1 * sin(t * 13) }) + D.dampf(240, B - 74, t, I, 34) + sonne(60, 40, 11, I, t * .3) + f.svg + (p > .02 ? pfeil(212, 62, 212, 62 - 34 * p, 8, ROT) + pfeil(122, 62, 122, 62 - 34 * p, 8, ROT) : ''); } },
});
/* ===== Stufe 1 · a22 Wort, Grund, Gefahr ===== */
Object.assign(SZENEN, {
  /* verbum – Verba tua audio. Aus dem Mund kommt ein Wort (rot) nach dem anderen und fliegt zum Zuhörer: eins, zwei, drei. */
  'a22-0': { dauer: 7.5, schluss: 3.4, alt: 'Ein Mann spricht. Aus seinem Mund kommt ein einzelnes rotes Wortzeichen nach dem anderen und wandert zum Ohr der Zuhörerin: drei Wörter hintereinander.', zeichne(t) {
    const a = vir(t, 80, { av: [80 + 10 * sin(t * 5), 120] }), b = fem(t, 290, { blick: -1, av: [150, 218], kopf: -6 }); let o = flur() + a.svg + b.svg;
    for (let i = 0; i < 3; i++) { const u = teil(t, .8 + i * 1.7, 3 + i * 1.7); if (u > 0 && u < 1) o += setz(a.kopf[0] + 20 + (b.kopf[0] - a.kopf[0] - 44) * u, a.kopf[1] - 6 - 26 * sin(PI * u), kasten(-17, -10, 34, 20, P, 6).replace('/>', ` stroke="${ROT}" stroke-width="2.4"/>`) + linie('M-10 2q3 -9 6 0t6 0t6 -3', 2.8, ROT)); }
    return o + [0, 1, 2].map(i => t > 3 + i * 1.7 ? kreis(250 + i * 14, 34, 5, ROT) : '').join(''); } },
  /* consilium – Consilium bonum est. Am Scheideweg weiß er nicht weiter; der Alte gibt den Rat (roter Pfeil in der Blase): dort entlang. */
  'a22-2': { dauer: 8, schluss: 4.4, alt: 'Ein Wanderer steht ratlos an einer Weggabelung. Ein alter Mann spricht mit ihm; in seiner Sprechblase zeigt ein roter Pfeil nach rechts. Der Wanderer folgt dem Rat und kommt bei einem Haus an.', zeichne(t) {
    const s = k(t, 2.2, 0, 3, 1, 5, 1, 5.6, 0), w = vir(t, [0, 30, 1.2, 120, 5, 120, 7.6, 300], { g: 16, kopf: an(t, 1.2, 2.4) ? 14 * sin(t * 6) : 0, av: an(t, 1.2, 2.4) ? [60, 170] : undefined }), W2 = an(t, 1.2, 2.4) ? w : vir(t, [0, 30, 1.2, 120, 5, 120, 7.6, 300], { g: 16 }), a = vir(t, 60, { haar: 'locken', rumpf: 14, g: 16, av: t > 2.2 && t < 5 ? [90, 100] : [30, 60] });
    return flur() + kasten(170, B - 60, 5, 60) + vieleck([[175, B - 60], [206, B - 52], [175, B - 44]]) + vieleck([[170, B - 40], [140, B - 32], [170, B - 24]]) + D.haus(330, B, 60, 90, I, { schorn: 0 }) + a.svg + bart(a.kopf, 16, 1) + linie(`M${a.hand2[0]} ${a.hand2[1] - 34}V${B}`, 3) + W2.svg + rede(120, 42, 38, 24, [a.kopf[0] + 12, a.kopf[1] - 10], pfeil(96, 42, 144, 42, 9, ROT), s); } },
  /* opus – Opus magnum est. Stein auf Stein wächst das Werk (rot): ein Bogen, hoch wie drei Männer. Der Baumeister tritt zurück. */
  'a22-4': { dauer: 8, schluss: 6, alt: 'Ein Baumeister setzt Stein auf Stein. Ein großer roter Torbogen entsteht; zuletzt tritt der Baumeister zurück und betrachtet sein fertiges Werk.', zeichne(t) {
    const n = Math.floor(k(t, .4, 0, 5.4, 13.4)), fertig = n >= 13, P2 = [[150, 0], [270, 0], [150, 1], [270, 1], [150, 2], [270, 2], [150, 3], [270, 3]], m = vir(t, [0, 96, 5.4, 96, 6.4, 50], { g: 16, blick: 1, starr: 1, av: fertig ? [130, 150] : [70 + 30 * sin(t * 6), 100 + 30 * sin(t * 6)] }); let o = flur();
    P2.slice(0, n).forEach(([x, r]) => { o += kasten(x, B - 28 - r * 28, 34, 27, ROT, 2); }); for (let i = 0; i < Math.min(5, n - 8); i++) { const a = PI * (1 - (i + .5) / 5); o += setz(227 + cos(a) * 60, B - 112 - sin(a) * 52, kasten(-15, -13, 30, 26, ROT, 2), { dreh: 90 - a * 57.3 }); }
    return o + m.svg; } },
  /* labor – Labor omnia vincit. Er (rot) wuchtet Block um Block die Rampe hinauf; der Schweiß tropft. */
  'a22-6': { dauer: 8, schluss: 3.4, alt: 'Ein roter Arbeiter schiebt gebückt einen schweren Steinblock eine Rampe hinauf. Der Schweiß tropft von seiner Stirn; oben liegen schon mehrere Blöcke.', zeichne(t) {
    const u = (t % 4) / 4, x = 60 + 200 * Math.min(1, u * 1.2), y = B - (x - 40) * .36, m = mensch({ x: x - 28, y: y + 10, g: 17, kind: false, haar: 'kurz', kleid: 'tunika', f: ROT, rumpf: 40, ...gang(t * 3, .8), av: [70, 60], ah: [64, 56] });
    return flur() + pf(`M40 ${B}L320 ${B - 100}V${B}Z`) + kasten(300, B - 140, 44, 40, I, 3) + (t > 4 ? kasten(304, B - 180, 36, 40, I, 3) : '') + setz(x, y, kasten(-4, -36, 40, 36, I, 3), { dreh: -20 }) + m.svg + [0, 1].map(i => tropf(m.kopf[0] + 8, m.kopf[1] + 6 + ((t * 40 + i * 16) % 32), .7, I)).join(''); } },
  /* mors – Mortem non timet. Die Flamme der Lampe (rot) wird kleiner und erlischt; ein Grabstein steht da, jemand legt Blumen nieder. */
  'a22-7': { dauer: 8, schluss: 5.4, alt: 'Die rote Flamme einer Öllampe wird kleiner und erlischt; Rauch steigt auf. Daneben steht ein Grabstein unter einer Zypresse, und eine Frau legt Blumen nieder.', zeichne(t) {
    const fl = k(t, 0, 1, 2.6, .5, 3.4, 0), g = k(t, 3.6, 0, 4.8, 1), f = fem(t, [4.6, 400, 6.6, 262], { blick: -1, rumpf: k(t, 6.6, 0, 7.4, 30), av: [50, 96], kopf: 12 });
    return flur() + tisch(50, B, 70, 50) + pf(`M64 ${B - 50}q20 -16 40 0q-20 10 -40 0Z`) + (fl > .02 ? setz(104, B - 54, pf('M0 0Q-9 -9 -3 -18Q0 -30 6 -22Q12 -10 0 0Z', ROT), { k: fl * (1 + .1 * sin(t * 13)) }) : D.dampf(104, B - 60, t, I, 40)) + setz(0, 0, pf(`M300 ${B}q-16 -70 0 -150q16 80 0 150Z`) + kasten(196, B - 76, 44, 76, I, 22) + kasten(188, B - 8, 60, 8) + kranz([218, B - 46], 16, P), { sicht: g }) + f.svg + (t > 4.6 ? D.blume(t > 7.2 ? 236 : f.hand[0], t > 7.2 ? B : f.hand[1] + 10, 16, {}) : ''); } },
  /* amor – Amor patriae. Mutter und Kind laufen aufeinander zu und halten sich fest; die Liebe (rote Herzen) steigt auf. */
  'a22-8': { dauer: 7, schluss: 4, alt: 'Eine Mutter und ihr Kind laufen aufeinander zu und umarmen sich. Über ihnen steigen rote Herzen auf.', zeichne(t) {
    const m = fem(t, [0, 60, 2.6, 160], { av: t > 2.4 ? [70, 84] : undefined, ah: t > 2.4 ? [56, 76] : undefined, rumpf: t > 2.6 ? 12 : 0 }), M2 = t > 2.4 ? m : fem(t, [0, 60, 2.6, 160], {}), c = pu(t, [0, 320, 2.6, 196], { blick: -1, haar: 'zopf', renn: t < 2.6, ...(t > 2.6 ? { av: [70, 90], ah: [60, 84] } : {}) });
    return flur() + M2.svg + c.svg + (t > 2.8 ? herzen(178, 80, t, ROT) + D.herz(178, 40, 12 + 2 * sin(t * 6), ROT) : ''); } },
  /* periculum – Periculum magnum est. Über dem Weg hängt ein Felsbrocken (rot) und wackelt; der Wanderer springt zurück, da kracht er herunter. */
  'a22-9': { dauer: 7.5, schluss: 2.6, alt: 'Ein Wanderer geht unter einer Felswand entlang. Über ihm wackelt ein roter Felsbrocken; ein Freund schreit und winkt, der Wanderer springt zurück, und der Brocken kracht auf den Weg.', zeichne(t) {
    const fy = t < 4.4 ? 0 : Math.min(B - 96, (t - 4.4) * (t - 4.4) * 300), w = vir(t, [0, 40, 3, 190, 3.6, 190, 4.4, 130], { g: 16, starr: 1, kopf: t > 3 ? -20 : 0, av: t > 3 ? [130, 160] : undefined }), W2 = t > 3 ? w : vir(t, [0, 40, 3, 190], { g: 16 }), fr = vir(t, 40, { g: 16, haar: 'locken', av: t > 1.6 && t < 4.4 ? wink(t) : [10, 20] });
    return flur() + pf(`M250 ${B}V0H360V${B}Z`) + pf('M250 60h-40l10 14h30Z') + setz(216, 50 + fy, form([[-26, 0], [-20, -26], [4, -34], [26, -20], [28, 0]], ROT, .1), { dreh: t < 4.4 ? 6 * sin(t * 9) * teil(t, 1, 4) : 0 }) + (t < 4.4 && t > 1 ? [0, 1].map(i => kreis(206 + i * 18, 64 + ((t * 60 + i * 30) % 60), 2.4, ROT)).join('') : '') + fr.svg + W2.svg + (fy >= B - 96 ? zick(216, B - 40, t, ROT, 1.2) : ''); } },
});
/* ===== Stufe 1 · Nachtrag: zwölf Wörter mit neuem, eindeutig zeichenbarem Beispielsatz (Norbert, 23.12.2026, 06:16: „Okay“) ===== */
Object.assign(SZENEN, {
  /* habere – Multos libros habeo. Der eine hat einen ganzen Arm voll Schriftrollen (rot), der andere steht mit leeren Händen da. */
  'a1-3': { dauer: 7.5, schluss: 3.4, alt: 'Ein Mann kommt mit einem ganzen Arm voller roter Schriftrollen und stapelt sie vor sich auf. Der andere zeigt seine leeren Hände.', zeichne(t) {
    const n = Math.floor(k(t, 3, 0, 6, 5.4)), a = vir(t, [0, -30, 2.4, 110], { av: [70, 120], ah: [60, 114], rumpf: -6 }), b = vir(t, 280, { blick: -1, haar: 'locken', av: t > 2.6 ? [70, 40] : [10, 20], ah: t > 2.6 ? [60, 30] : [-8, 6], kopf: t > 2.6 ? 8 : 0 }), ro = (x, y, a2 = 0) => setz(x, y, kasten(-17, -4.5, 34, 9, ROT, 4.5) + kreis(-17, 0, 5.5, ROT) + kreis(17, 0, 5.5, ROT) + kreis(-17, 0, 2, P) + kreis(17, 0, 2, P), { dreh: a2 });
    return flur() + tisch(150, B, 70, 44) + a.svg + b.svg + [0, 1, 2, 3, 4].map(i => i < n ? ro(185 + (i % 2) * 6 - 3, B - 50 - i * 10) : ro(a.hand[0] + 4, a.hand[1] - 8 - (i - n) * 10, 4)).join(''); } },
  /* posse – Saxum tollere possum. Der Kleine zerrt vergeblich am Stein; der andere (rot) kann es: hoch damit. */
  'a1-1': { dauer: 8, schluss: 5.6, alt: 'Ein Junge zerrt vergeblich an einem schweren Stein. Dann kommt ein roter Mann, packt den Stein und stemmt ihn mühelos über den Kopf: Er kann es.', zeichne(t) {
    const z = t < 2.6 ? 2 * Math.abs(sin(t * 9)) : 0, h = k(t, 4.4, 0, 5.6, 1), c = pu(t, [0, 150, 2.6, 150, 3.4, 96], { g: 16, starr: 1, rumpf: t < 2.6 ? 36 + z : 0, av: t < 2.6 ? [40, 44] : t > 5.6 ? jubel(t).av : [10, 20], ah: t < 2.6 ? [34, 40] : [-8, 6], kopf: t > 5 ? -16 : 0 });
    const m = vir(t, [2.6, 400, 4.2, 228], { f: ROT, blick: -1, starr: 1, rumpf: k(t, 4.2, 0, 4.4, 30, 5.6, 0), av: k(t, 4.2, [10, 20], 4.4, [44, 50], 5.6, [160, 176]), ah: k(t, 4.2, [-8, 6], 4.4, [40, 46], 5.6, [150, 170]) }), sx = h > 0 ? m.hand[0] + 4 : 190, sy = h > 0 ? m.hand[1] + 10 * (1 - h) : B;
    return flur() + c.svg + m.svg + setz(sx, sy - z, form([[-24, 0], [-20, -22], [0, -30], [22, -20], [26, 0]], I, .1)); } },
  /* scire – Viam scio. Zwei Wanderer wissen am Scheideweg nicht weiter; der Junge weiß es (rotes Licht im Kopf) und zeigt den Weg. */
  'a19-2': { dauer: 8, schluss: 4.4, alt: 'Zwei Wanderer stehen ratlos an einer Weggabelung. Bei einem Jungen leuchtet es rot im Kopf: Er weiß den Weg, zeigt ihn, und alle gehen dorthin.', zeichne(t) {
    const hell = k(t, 2, 0, 2.8, 1), los = t > 4.6, W = (x0, o) => vir(t, [0, x0, 4.6, x0, 8, x0 + 190], { g: 16, ...o, ...(los ? {} : { kopf: 12 * sin(t * 3 + x0), av: [60, 170] }) }), p = pu(t, [0, 170, 4.8, 170, 8, 350], { g: 15, haar: 'zopf', ...(los ? {} : { av: t > 2.8 ? [96, 100] : [10, 20] }) });
    return flur() + kasten(250, B - 60, 5, 60) + vieleck([[255, B - 60], [286, B - 52], [255, B - 44]]) + vieleck([[250, B - 40], [220, B - 32], [250, B - 24]]) + W(50, {}).svg + W(104, { haar: 'locken' }).svg + (!los ? D.text(78, 40, '?', 28) : '') + p.svg + (hell > .02 ? kreis(p.kopf[0], p.kopf[1] - 2, 7.500 * hell, ROT) + strahl(p.kopf[0], p.kopf[1] - 2, 16, 7 * hell, 9, ROT) : ''); } },
  /* agere – Pastor oves agit. Der Hirte (rot) treibt mit dem Stab die Schafe vor sich her in den Pferch. */
  'a20-0': { dauer: 8, schluss: 3, alt: 'Ein roter Hirte geht mit seinem Stab hinter drei Schafen her und treibt sie vor sich her bis in den Pferch.', zeichne(t) {
    const W1 = [0, -30, 7.4, 190], h = vir(t, W1, { f: ROT, av: [70 + 14 * sin(t * 5), 100] }), x = k(t, ...W1);
    return flur() + [0, 1, 2, 3, 4].map(i => kasten(300 + i * 14, B - 34, 4, 34)).join('') + kasten(296, B - 26, 64, 4) + [0, 1, 2].map(i => D.schaf(x + 62 + i * 40, B, { ph: t * 2.4 + i * .3 })).join('') + h.svg + linie(`M${N(h.hand[0] - 6)} ${N(h.hand[1] + 30)}L${N(h.hand[0] + 10)} ${N(h.hand[1] - 50)}q10 -10 14 2`, 3.4, ROT); } },
  /* fides – Canis fidem servat. Der Herr geht fort; der Hund (rot) bleibt vor der Tür sitzen, Tag und Nacht, bis er wiederkommt. */
  'a13-5': { dauer: 9, schluss: 4.4, alt: 'Ein Mann geht fort. Sein roter Hund setzt sich vor die Haustür und wartet; die Sonne geht unter, der Mond zieht vorbei, die Sonne geht wieder auf. Dann kommt der Mann zurück, und der Hund springt an ihm hoch.', zeichne(t) {
    const u = teil(t, 1.6, 6.4), tag = u < .34 || u > .7, bx = 250 - 60 * cos(PI * ((u * 3) % 1)), by = 90 - 56 * sin(PI * ((u * 3) % 1)), zur = t > 6.4, m = t < 1.8 ? vir(t, [0, 130, 1.8, 420], {}) : zur ? vir(t, [6.4, 420, 8, 190], { blick: -1, starr: 1, av: t > 8 ? [60, 60] : [10, 20] }) : null;
    return flur() + D.haus(50, B, 100, 150, I, { schorn: 0 }) + (t > 1.6 && t < 6.4 ? (tag ? sonne(bx, by, 10, I, t) : mond(bx, by, 10) + stern(bx - 30, by + 16, 3)) : '') + D.hund(k(t, 6.6, 120, 7.6, 160), zur && t > 7.6 ? B - 8 * Math.abs(sin(t * 9)) : B, { f: ROT, wedel: zur ? t * 16 : sin(t * 2) * 2, ph: zur && t < 7.6 ? t * 3 : undefined, dreh: zur && t > 7.6 ? -24 : 0 }) + (m ? m.svg : ''); } },
  /* licet – Intrare licet. Der Wächter versperrt mit dem Speer das Tor; dann hebt er die Schranke (rot) und winkt: hinein. */
  'a21-6': { dauer: 8, schluss: 4.6, alt: 'Ein Wächter versperrt mit quer gehaltenem rotem Speer ein Tor. Ein Besucher bittet; der Wächter stellt den Speer senkrecht und winkt ihn durch, und der Besucher geht hinein.', zeichne(t) {
    const frei = k(t, 3, 0, 4, 1), w = leg(t, 236, { blick: -1, starr: 1, av: frei > .5 ? [-60, -90 + 10 * sin(t * 6)] : [50, 96] }), b = vir(t, [0, -30, 2, 120, 4.6, 120, 7.6, 320], { haar: 'locken', av: an(t, 2, 3.4) ? [80, 60] : undefined }), Bb = an(t, 2, 3.4) ? b : vir(t, [0, -30, 2, 120, 4.6, 120, 7.6, 320], { haar: 'locken' }), bx = k(t, 0, -30, 2, 120, 4.6, 120, 7.6, 320);
    return flur() + (bx < 290 ? Bb.svg : '') + tor(312, B, 50, 86, 1) + (bx >= 290 ? '' : '') + w.svg + setz(218, B - 70, kasten(-3, -60, 6, 120, ROT, 3) + vieleck([[-7, -58], [0, -78], [7, -58]], ROT), { dreh: -78 * (1 - frei) }); } },
  /* debere – Laborare debeo. Die anderen spielen Ball; einer (rot) muss fegen: Der Vater zeigt streng auf den Besen. */
  'a21-3': { dauer: 8, schluss: 4.6, alt: 'Zwei Kinder spielen Ball. Ein rotes Kind will mitspielen, aber der Vater zeigt streng auf den Besen; mit hängendem Kopf fegt es den Hof.', zeichne(t) {
    const fe = t > 3.6, bal = [286 + 26 * sin(t * 3), B - 60 - 30 * Math.abs(sin(t * 3))], c = pu(t, [0, 150, 1.4, 186, 2.6, 186, 3.6, 150], { f: ROT, g: 16, starr: fe ? 1 : 0, blick: 1, ...(fe ? { rumpf: 22, kopf: 16, av: [50 + 22 * sin(t * 5), 80], ah: [40 + 22 * sin(t * 5), 74] } : {}) }), v = vir(t, 70, { av: t > 1.6 ? [80, 96] : [10, 20], hv: 'frei', haar: 'locken' });
    return flur() + pu(t, 252, { haar: 'zopf', g: 14, av: [120 + 30 * sin(t * 3), 150] }).svg + pu(t, 322, { g: 14, blick: -1, av: [120 - 30 * sin(t * 3), 150] }).svg + kreis(bal[0], bal[1], 8) + v.svg + bart(v.kopf, 18, 1) + c.svg + (fe ? linie(`M${N(c.hand[0] - 5)} ${N(c.hand[1] - 30)}L${N(c.hand[0] + 11)} ${B - 6}`, 3) + pf(`M${N(c.hand[0] + 1)} ${B - 8}h22l4 8h-30Z`) : linie(`M118 ${B - 76}V${B - 6}`, 3) + pf(`M107 ${B - 8}h22l4 8h-30Z`)) + (an(t, 1.6, 3.6) ? pfeil(v.hand[0] + 8, v.hand[1], 110, B - 60, 0) : ''); } },
  /* coepisse – Pluere coepit. Eben war es noch trocken: Da fallen die ersten Tropfen (weiß mit rotem Rand), Hand ausgestreckt, dann laufen alle. */
  'a21-4': { dauer: 8, schluss: 3.6, alt: 'Zwei Menschen stehen im Freien, eine Wolke zieht auf. Die ersten Tropfen fallen, weiß mit rotem Rand; die Frau streckt prüfend die Hand aus, dann laufen beide unter das Dach.', zeichne(t) {
    const n = Math.floor(k(t, 2.4, 0, 6.4, 9.4)), f = fem(t, [0, 200, 5, 200, 7, 60], { av: t > 3 && t < 5 ? [80, 70] : undefined, kopf: an(t, 2.6, 5) ? -18 : 0 }), F = t > 3 && t < 5 ? f : fem(t, [5, 200, 7, 60], { kopf: an(t, 2.6, 5) ? -18 : 0, renn: t > 5 }), c = pu(t, [0, 250, 4.6, 250, 6.4, 86], { haar: 'zopf', renn: t > 4.6, kopf: an(t, 2.6, 4.6) ? -18 : 0 });
    let o = flur() + vieleck([[0, 70], [70, 40], [110, 70], [110, 80], [0, 80]]) + kasten(96, 78, 8, B - 78) + wolke(k(t, 0, 380, 2.4, 230), 40, 1.9);
    for (let i = 0; i < n; i++) { const x = 170 + (i * 47 % 150), y = 60 + ((t - 2.4 - i * .4) * 150) % 130; o += rr(tropf(x, y, .9 + (i % 3) * .2, WEISS), 2.4); }
    return o + F.svg + c.svg; } },
  /* iam – Iam adest. Sie deckt noch den Tisch; da steht der Gast (rot) schon in der Tür. */
  'a7-0': { dauer: 7.5, schluss: 4.2, alt: 'Eine Frau ist noch dabei, den Tisch zu decken. Da steht der rote Gast schon in der Tür; sie fährt überrascht herum.', zeichne(t) {
    const da = t > 2.4, g = vir(t, [1.4, 420, 3.2, 318], { f: ROT, blick: -1, starr: 1, av: t > 3.2 ? wink(t) : undefined }), G2 = t > 3.2 ? g : vir(t, [1.4, 420, 3.2, 318], { f: ROT, blick: -1, starr: 1 }), f = fem(t, 110, { blick: t > 3.4 ? 1 : -1, av: t > 3.4 ? [150, 170] : [60, 96 + 8 * sin(t * 5)], ah: t > 3.4 ? [140, 165] : [-8, 6] });
    return flur() + tisch(40, B, 60, 46) + amphora(56, B - 46, I, .6) + (t > 3.4 ? '' : '') + kasten(280, 30, 12, B - 30) + kasten(348, 30, 12, B - 30) + kasten(280, 30, 80, 12) + f.svg + (t > 1.4 ? G2.svg : ''); } },
  /* ipse – Rex ipse venit. Erst kommen zwei Boten; dann kommt der König selbst (rot, mit Krone). */
  'a2-9': { dauer: 8, schluss: 5.6, alt: 'Erst kommen zwei Boten und stellen sich links und rechts auf. Dann kommt der König mit der Krone selbst; er ist rot, und die Wartende verneigt sich tief.', zeichne(t) {
    const r = vir(t, [3.4, 420, 6, 236], { f: ROT, blick: -1, starr: 1, haar: 'locken' }), f = fem(t, 70, { rumpf: k(t, 5.6, 0, 6.4, 36), av: t < 5 ? [118, 196] : [20, 50] });
    return flur() + f.svg + pu(t, [.4, 420, 2.6, 150], { g: 16, blick: -1, starr: 1, haar: 'locken' }).svg + pu(t, [1.2, 420, 3.6, 310], { g: 16, blick: -1, starr: 1 }).svg + (t > 3.4 ? r.svg + bart(r.kopf, 18, -1, ROT) + D.krone(r.kopf[0], r.kopf[1] - 13, .7, ROT) + toga(r, 18, P, -1) : ''); } },
  /* de – De monte descendit. Vom Gipfel herab: Der Pfeil (rot) zeigt von oben nach unten, der Wanderer steigt ab. */
  'a6-4': { dauer: 8, schluss: 3.6, alt: 'Ein Wanderer steht oben auf einem Berg. Ein roter Pfeil zeigt vom Gipfel den Hang hinab, und der Wanderer steigt Schritt für Schritt vom Berg herunter.', zeichne(t) {
    const u = teil(t, 2, 7.4), p = k(t, .6, 0, 2, 1), x = 150 + 150 * u, y = 62 + 126 * u, m = mensch({ x, y, g: 13, kind: false, haar: 'kurz', kleid: 'tunika', ...(u > 0 && u < 1 ? gang(t * 2.4, .8) : {}), rumpf: u > 0 && u < 1 ? -8 : 0 });
    return flur() + pf(`M0 ${B}L130 62H170L330 ${B}Z`) + (p > .02 ? pfeil(196, 50, 196 + 120 * p, 50 + 100 * p, 11, ROT) : '') + m.svg + vogel(60 + 20 * cos(t), 40, 9, sin(t * 8)); } },
  /* pro – Pro porta stat. Der Wächter (rot) tritt aus dem Tor und stellt sich davor auf; der Platz vor dem Tor ist rot markiert. */
  'a6-7': { dauer: 7.5, schluss: 3.6, alt: 'Ein roter Wächter mit Speer tritt aus dem Stadttor und stellt sich genau davor auf. Der Platz vor dem Tor ist rot markiert.', zeichne(t) {
    const w = leg(t, 180, { f: ROT, sp: ROT, y: k(t, .6, B - 2, 2.4, B + 16), g: k(t, .6, 12, 2.4, 18), stoss: t > 3 ? Math.max(0, sin(t * 6)) * 4 : 0 });
    return kasten(0, B - 6, 360, 34) + mauer(0, 360, B - 6, 120) + pf(`M146 ${B - 6}V${B - 90}a34 34 0 0 1 68 0V${B - 6}Z`, P) + (t > 2 ? `<ellipse cx="180" cy="${B + 14}" rx="${N(54 * teil(t, 2, 2.8))}" ry="7" fill="${ROT}"/>` : '') + w.svg; } },
});
/* ===== Stufe 1 · gleiche Bedeutung, gleiche Szene (claude/vokabel-konzept.md, Abschnitt 5) ===== */
gleich('a3-4', 'a7-3', 'An drei Tagen hintereinander sagt der Redner etwas; in der Sprechblase steht jedes Mal dasselbe rote Zeichen.');   /* idem – Idem semper dicis. */
gleich('a4-1', 'a4-0');   /* -que – Senatus populusque Romanus: dasselbe Band wie bei et */
gleich('a4-2', 'a4-0');   /* atque – Vir bonus atque fortis est. */
gleich('a5-7', 'a5-6', 'Ein Mann steht still da. Von rechts kommt jemand heran. Ein roter Pfeil führt vom Ankommenden zu dem Mann: Das eine ist der Grund für das andere.');   /* quia – Maneo, quia pater venit. */
gleich('a10-9', 'a4-4');  /* an – Venis an manes? */
gleich('a21-7', 'a15-0');  /* gerere – Bellum gerunt: dieselbe Szene wie bellum */
gleich('a13-2', 'a11-5');  /* verus – Amicus verus manet: dieselbe Szene wie unus (ein Freund bleibt) */

})();
/* Tippstellen (halt.py) */
Object.entries({"a1-2":{"t":1.4,"x":118,"y":46,"r":30},"a1-4":{"t":2.4,"x":184,"y":142,"r":30},"a1-5":{"t":2.8,"x":172,"y":76,"r":30},"a1-6":{"t":1.2,"x":178,"y":52,"r":30},"a1-7":{"t":4,"x":286,"y":136,"r":30},"a1-8":{"t":0,"x":118,"y":166,"r":30},"a1-9":{"t":0,"x":28,"y":142,"r":30},"a2-0":{"t":1.8,"x":208,"y":136,"r":30},"a2-1":{"t":1.6,"x":250,"y":148,"r":30},"a2-2":{"t":2.2,"x":142,"y":148,"r":30},"a2-3":{"t":1.8,"x":256,"y":148,"r":30},"a2-4":{"t":3.4,"x":262,"y":40,"r":30},"a2-5":{"t":1.2,"x":328,"y":136,"r":30},"a3-0":{"t":1.8,"x":202,"y":136,"r":30},"a3-2":{"t":2,"x":316,"y":100,"r":30},"a3-6":{"t":0,"x":256,"y":130,"r":30},"a3-9":{"t":2.4,"x":106,"y":88,"r":30},"a4-0":{"t":2.2,"x":328,"y":28,"r":30},"a4-3":{"t":2.4,"x":328,"y":166,"r":30},"a4-4":{"t":0,"x":118,"y":58,"r":30},"a4-5":{"t":2.6,"x":160,"y":52,"r":30},"a5-5":{"t":0,"x":178,"y":118,"r":30},"a5-6":{"t":3.6,"x":214,"y":46,"r":30},"a5-8":{"t":3.8,"x":148,"y":28,"r":30},"a5-9":{"t":1,"x":136,"y":28,"r":30},"a6-0":{"t":2.4,"x":118,"y":142,"r":30},"a6-1":{"t":1,"x":142,"y":82,"r":30},"a6-2":{"t":1.4,"x":136,"y":70,"r":30},"a6-3":{"t":1.6,"x":220,"y":148,"r":30},"a6-5":{"t":2.2,"x":328,"y":106,"r":30},"a6-6":{"t":1.6,"x":52,"y":154,"r":30},"a6-8":{"t":0,"x":112,"y":88,"r":30},"a6-9":{"t":1.2,"x":28,"y":142,"r":30},"a7-1":{"t":0,"x":304,"y":136,"r":30},"a7-2":{"t":2.4,"x":214,"y":70,"r":30},"a7-4":{"t":2.4,"x":28,"y":88,"r":30},"a7-5":{"t":3.6,"x":172,"y":94,"r":30},"a7-6":{"t":0,"x":28,"y":184,"r":30},"a7-7":{"t":2.8,"x":244,"y":58,"r":30},"a7-8":{"t":0.8,"x":256,"y":118,"r":30},"a7-9":{"t":0,"x":202,"y":118,"r":30},"a8-3":{"t":3.4,"x":244,"y":100,"r":30},"a8-4":{"t":3.6,"x":328,"y":136,"r":30},"a8-7":{"t":3.6,"x":178,"y":82,"r":30},"a8-8":{"t":4,"x":160,"y":118,"r":30},"a8-9":{"t":3.8,"x":112,"y":52,"r":30},"a9-0":{"t":0,"x":178,"y":148,"r":30},"a9-1":{"t":3.2,"x":160,"y":40,"r":30},"a9-2":{"t":1,"x":28,"y":136,"r":30},"a9-3":{"t":3.6,"x":292,"y":184,"r":30},"a9-4":{"t":0,"x":136,"y":40,"r":30},"a9-5":{"t":1.8,"x":100,"y":118,"r":30},"a9-6":{"t":4.8,"x":244,"y":190,"r":30},"a9-7":{"t":2.4,"x":34,"y":142,"r":30},"a9-8":{"t":1.4,"x":34,"y":28,"r":30},"a9-9":{"t":3,"x":298,"y":64,"r":30},"a10-0":{"t":4,"x":238,"y":106,"r":30},"a10-1":{"t":3.4,"x":214,"y":52,"r":30},"a10-2":{"t":3,"x":106,"y":118,"r":30},"a11-0":{"t":1,"x":28,"y":142,"r":30},"a11-1":{"t":1,"x":328,"y":148,"r":30},"a11-2":{"t":2.4,"x":292,"y":190,"r":30},"a11-3":{"t":0.6,"x":34,"y":142,"r":30},"a11-4":{"t":0,"x":76,"y":136,"r":30},"a11-5":{"t":0,"x":172,"y":130,"r":30},"a11-6":{"t":1.2,"x":328,"y":142,"r":30},"a11-7":{"t":0.8,"x":28,"y":94,"r":30},"a11-8":{"t":0,"x":148,"y":148,"r":30},"a11-9":{"t":0,"x":124,"y":124,"r":30},"a12-1":{"t":2.4,"x":238,"y":28,"r":30},"a12-3":{"t":3.6,"x":124,"y":148,"r":30},"a12-4":{"t":1,"x":328,"y":148,"r":30},"a12-5":{"t":1.4,"x":28,"y":112,"r":30},"a12-6":{"t":2,"x":274,"y":28,"r":30},"a12-7":{"t":1.8,"x":100,"y":172,"r":30},"a12-8":{"t":0,"x":208,"y":184,"r":30},"a12-9":{"t":3,"x":118,"y":40,"r":30},"a13-0":{"t":1.2,"x":328,"y":166,"r":30},"a13-1":{"t":0.8,"x":328,"y":136,"r":30},"a13-3":{"t":3,"x":178,"y":124,"r":30},"a13-4":{"t":0,"x":46,"y":130,"r":30},"a13-7":{"t":4.2,"x":190,"y":82,"r":30},"a13-8":{"t":1.6,"x":148,"y":52,"r":30},"a13-9":{"t":0,"x":160,"y":130,"r":30},"a14-0":{"t":1.2,"x":28,"y":148,"r":30},"a14-1":{"t":0,"x":58,"y":136,"r":30},"a14-2":{"t":3.4,"x":28,"y":136,"r":30},"a14-3":{"t":0,"x":178,"y":130,"r":30},"a14-5":{"t":0,"x":196,"y":52,"r":30},"a14-6":{"t":1.2,"x":202,"y":28,"r":30},"a14-7":{"t":0,"x":202,"y":118,"r":30},"a14-9":{"t":2,"x":328,"y":136,"r":30},"a15-0":{"t":0,"x":94,"y":82,"r":30},"a15-1":{"t":2.2,"x":328,"y":112,"r":30},"a15-2":{"t":0,"x":256,"y":154,"r":30},"a15-3":{"t":0.8,"x":328,"y":142,"r":30},"a15-4":{"t":0.4,"x":28,"y":112,"r":30},"a15-5":{"t":0.8,"x":28,"y":88,"r":30},"a15-6":{"t":0,"x":28,"y":88,"r":30},"a15-7":{"t":1.2,"x":256,"y":184,"r":30},"a15-8":{"t":0.8,"x":28,"y":130,"r":30},"a15-9":{"t":2,"x":154,"y":154,"r":30},"a16-0":{"t":1.8,"x":28,"y":130,"r":30},"a16-1":{"t":2.2,"x":28,"y":130,"r":30},"a16-2":{"t":0,"x":94,"y":136,"r":30},"a16-3":{"t":0,"x":118,"y":154,"r":30},"a16-4":{"t":1.6,"x":328,"y":106,"r":30},"a16-5":{"t":0,"x":178,"y":142,"r":30},"a16-6":{"t":0,"x":28,"y":142,"r":30},"a16-7":{"t":0,"x":100,"y":130,"r":30},"a16-8":{"t":3.4,"x":208,"y":52,"r":30},"a16-9":{"t":0.8,"x":244,"y":184,"r":30},"a17-0":{"t":0,"x":178,"y":136,"r":30},"a17-1":{"t":0.4,"x":184,"y":172,"r":30},"a17-2":{"t":0,"x":40,"y":40,"r":30},"a17-3":{"t":0.8,"x":118,"y":112,"r":30},"a17-4":{"t":0,"x":190,"y":166,"r":30},"a17-5":{"t":0,"x":64,"y":94,"r":30},"a17-6":{"t":1,"x":202,"y":124,"r":30},"a17-9":{"t":0,"x":196,"y":130,"r":30},"a18-1":{"t":3,"x":238,"y":52,"r":30},"a18-2":{"t":0.4,"x":166,"y":190,"r":30},"a18-3":{"t":2.8,"x":46,"y":190,"r":30},"a18-4":{"t":0,"x":34,"y":100,"r":30},"a18-5":{"t":1.6,"x":124,"y":100,"r":30},"a18-6":{"t":1.8,"x":328,"y":190,"r":30},"a18-7":{"t":0,"x":64,"y":190,"r":30},"a18-8":{"t":0,"x":124,"y":136,"r":30},"a19-3":{"t":0,"x":28,"y":136,"r":30},"a19-4":{"t":0.6,"x":256,"y":64,"r":30},"a19-5":{"t":0,"x":184,"y":106,"r":30},"a19-6":{"t":1.2,"x":142,"y":88,"r":30},"a19-7":{"t":0.4,"x":148,"y":40,"r":30},"a19-8":{"t":4.2,"x":136,"y":28,"r":30},"a19-9":{"t":1,"x":220,"y":46,"r":30},"a20-2":{"t":1.4,"x":142,"y":100,"r":30},"a20-3":{"t":2.8,"x":190,"y":46,"r":30},"a20-4":{"t":2.8,"x":190,"y":88,"r":30},"a20-5":{"t":0,"x":76,"y":88,"r":30},"a20-6":{"t":0.6,"x":28,"y":142,"r":30},"a20-7":{"t":0,"x":34,"y":28,"r":30},"a20-8":{"t":3,"x":196,"y":94,"r":30},"a20-9":{"t":0,"x":94,"y":160,"r":30},"a21-1":{"t":2,"x":286,"y":112,"r":30},"a21-2":{"t":0.2,"x":58,"y":172,"r":30},"a21-8":{"t":3.8,"x":178,"y":64,"r":30},"a21-9":{"t":2.8,"x":124,"y":64,"r":30},"a22-0":{"t":2.6,"x":232,"y":40,"r":30},"a22-2":{"t":2.8,"x":118,"y":40,"r":30},"a22-4":{"t":1.4,"x":166,"y":178,"r":30},"a22-6":{"t":0,"x":34,"y":136,"r":30},"a22-7":{"t":0,"x":106,"y":124,"r":30},"a22-8":{"t":2.8,"x":178,"y":46,"r":30},"a22-9":{"t":0,"x":214,"y":34,"r":30},"a1-3":{"t":0,"x":28,"y":40,"r":30},"a1-1":{"t":4.2,"x":226,"y":136,"r":30},"a19-2":{"t":2.6,"x":172,"y":82,"r":30},"a20-0":{"t":3,"x":46,"y":136,"r":30},"a13-5":{"t":0,"x":118,"y":166,"r":30},"a21-6":{"t":0,"x":172,"y":112,"r":30},"a21-3":{"t":0,"x":148,"y":148,"r":30},"a21-4":{"t":4,"x":262,"y":178,"r":30},"a7-0":{"t":2.4,"x":328,"y":136,"r":30},"a2-9":{"t":4.4,"x":328,"y":136,"r":30},"a6-4":{"t":1.2,"x":220,"y":70,"r":30},"a6-7":{"t":0,"x":178,"y":154,"r":30},"a4-1":{"t":2.2,"x":328,"y":28,"r":30},"a4-2":{"t":2.2,"x":328,"y":28,"r":30},"a5-7":{"t":3.6,"x":214,"y":46,"r":30},"a10-9":{"t":0,"x":118,"y":58,"r":30},"a21-7":{"t":0,"x":94,"y":82,"r":30},"a13-2":{"t":0,"x":172,"y":130,"r":30}}).forEach(([w, h]) => { SZENEN[w].halt = [Object.assign({ alt: 'Auf das Rote tippen' }, h)]; });
