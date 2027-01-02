'use strict';/*teil*/
/* Körperbau: o.bau gilt zuerst; sonst Erwachsene, Oberstufe (FIG.gross) und Figuren in alten Kleidern erwachsen, die übrigen als Kind */
FIG.bau = (who, o = {}, alt) => o.bau || (FIG.adult[who] || FIG.gross || alt ? (FIG.frau[who] ? 'frau' : 'mann') : 'kind');
/* Wer ist es? Aus den Farben der alten Angaben zurückfinden (KIDS bleiben die Quelle für Hemd-, Haar- und Hautfarbe) */
FIG.who = o => { for (const k in KIDS) { const v = KIDS[k]; if (v.shirt === o.shirt && v.hair === o.hair) return k; }
  for (const k in KIDS) { const v = KIDS[k]; if (v.hair === o.hair && v.style === o.style && (v.skin || '') === (o.skin || '')) return k; } return null; };
EA.kid = function (s, x, y, o = {}) {
  const k = o.k || 1, who = o.who || FIG.who(o), w = Object.assign({}, FIG.wear[who] || { top: 'tshirt', bottom: 'lang', hair: o.style === 'long' || o.style === 'pony' ? 'lang' : '' }, o.wear || {});
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k})`, class: 'fig' });
  g.append(EA.shadow(0, 0, 14, 3));
  const big = FIG.adult[who] ? 1.12 : 1, inner = sv('g', { transform: `scale(${FIG.S * big})` });
  const mk = ww => BIO.person(ww.c || o.shirt || '#4f8be0', Object.assign({ skin: o.skin || '#f2c9a0', hairC: o.hair || '#5a3a22', bau: FIG.bau(who, o) }, ww));
  const mkA = ao => BIO.antik(ao.kleid || o.shirt || '#f4efe6', Object.assign({ skin: o.skin || '#f2c9a0', hairC: o.hair || '#5a3a22', hair: w.hair, erw: FIG.adult[who] ? 1 : 0, bau: FIG.bau(who, o, 1), armL: w.armL, armR: w.armR, tilt: w.tilt }, ao));
  let p = o.antik ? mkA(o.antik) : mk(w); inner.append(p); g.append(inner);
  /* andere Kleidung für dieselbe Figur (etwa Tunika in der Antike) */
  g.rewear = w2 => { const q = mk(Object.assign({}, w, w2)); inner.replaceChild(q, p); p = q; g.person = q; g.pose = q.pose; seat(q); };
  /* Kleidung der Antike (claude/figuren-quellen/antik-figuren.js): Tunika, Gürtel, Umhang, Bart, Helm, Krone, Kranz, Sandalen */
  g.antik = ao => { const q = mkA(ao || {}); inner.replaceChild(q, p); p = q; g.person = q; g.pose = q.pose; seat(q); };
  /* Griffe wie bei der alten Figur. Kopf: Gegenstände (Hut, Helm, Krone …) wandern in den echten Kopf der Figur, im alten Maß (Kopfradius 16 um 0|−86) auf die neue Kopfgröße verkleinert;
     setzt eine Szene „translate(0 -86) rotate(r)“, neigt sich der echte Kopf um r. Arme werden über pose bewegt. */
  const head = sv('g', { transform: 'translate(0 -92.5) scale(.48)' }), arm = sv('g'), armL = sv('g'), eyes = sv('g');
  head.setAttribute = (n, v) => { if (n !== 'transform') return Element.prototype.setAttribute.call(head, n, v); const m = /rotate\(([-\d.e]+)/.exec(v || ''); g.tiltHead(m ? +m[1] : 0); };
  g.tiltHead = r => { const H = g.realHead; if (H) H.setAttribute('transform', `${g.kopfAb || ''}rotate(${(g.tilt0 || 0) + r} 0 -84.6) translate(0 -84.6) scale(${g.hs || 1.08}) translate(0 84.6)`); };
  const seat = q => { const H = [...q.firstChild.querySelectorAll('g')].find(e => (e.getAttribute('transform') || '').includes('translate(0 -84.6)')); g.realHead = H; if (!H) return;
    const tr = H.getAttribute('transform'), mr = /rotate\(([-\d.e]+)/.exec(tr), ms = /scale\(([\d.]+)\)/.exec(tr); g.tilt0 = mr ? +mr[1] : 0; g.hs = ms ? +ms[1] : 1.08; g.kopfAb = (/^translate\(0 -?[\d.]+\) (?=rotate)/.exec(tr) || [''])[0]; H.append(head); };
  seat(p); g.append(armL, arm);
  s.append(g);
  Object.assign(g, { head, arm, armL, eyes, pose: p.pose, person: p, big });
  /* neue Körpermaße: ort(x, y) rechnet einen Punkt, um(d) einen Pfad aus dem bisherigen Maß der Figur um; hd = so weit rückt die hängende Hand */
  const FM = .47 * FIG.S * big, R = v => +v.toFixed(2); g.ort = (x, y) => { const q = g.person.ort(x / FM, y / FM); return [R(q[0] * FM), R(q[1] * FM)]; };
  g.um = d => { let i = 0, x = 0; const q = []; d.replace(/-?\d*\.?\d+/g, v => { q.push(+v); return v; }); return d.replace(/-?\d*\.?\d+/g, v => { const k = i++; return k % 2 ? g.ort(q[k - 1], q[k])[1] : g.ort(q[k], q[k + 1])[0]; }); };
  g.hd = R(((g.person.masse ? g.person.masse.schulter : 77.9) - 77.9) * -FM);
  return g;
};
/* Lebendigkeit: Winken hebt den Arm über die Gelenkwinkel (pose); sonst stehen die Figuren ruhig, jede anders */
EA.live = function (ctx, f, o = {}) {
  const ph = Math.random() * 3;
  if (!o.wave) return null;
  return EA.anim(ctx, t => f.pose && f.pose(.86 + .14 * Math.sin(t * 5 + ph)), 1);
};

/* Figur von der Seite (BIO.personSide, Höhe etwa 101, Blick nach rechts; flip spiegelt). pose(p) wie in der Anleitung:
   hip, sp, neck, head, ankleF, ankleB, wristF, wristB, openF; gibt die Gelenkpunkte in Figurmaß zurück. */
EA.side = function (s, x, y, o = {}) {
  const who = o.who, K = KIDS[who] || {}, w = FIG.wear[who] || {}, k = o.k || 1;
  const g = sv('g', { transform: `translate(${x} ${y}) scale(${k * (o.flip ? -1 : 1)} ${k})`, class: 'fig' });
  const inner = sv('g', { transform: `scale(${.93 * (FIG.adult[who] ? 1.12 : 1)})` });
  const hz = w.hair === 'lang' || w.hair === 'bob' ? 'zopf' : '';
  const p = o.antik ? BIO.antikSide(o.shirt || K.shirt || '#f4efe6', Object.assign({ skin: K.skin || '#f2c9a0', hairC: K.hair || '#5a3a22', hair: hz, bau: FIG.bau(who, o, 1) }, o.antik))
    : BIO.personSide(o.shirt || K.shirt || '#4f8be0', Object.assign({ skin: K.skin || '#f2c9a0', hairC: K.hair || '#5a3a22', pants: w.pants, shoe: w.shoe, hair: hz, bau: FIG.bau(who, o) }, w.bottom === 'kurz' || w.bottom === 'rock' ? { pants: K.skin || '#f2c9a0', beine: 'nackt' } : {}, o.wear || {}));
  /* Zopf in der Seitenansicht: Hinterkopf bedecken (Korrektur 11.2 der Anleitung) */
  if (!o.antik && hz === 'zopf') { const hc = K.hair || '#5a3a22'; FIG.kopf(p).append(sv('path', { d: 'M-1.6 -7.4C-5.6 -7.6 -8.8 -4.4 -8.6 .2C-8.4 3.6 -6.8 6 -4.6 7C-3.8 5.2 -3.4 3.2 -3 1.4C-2.6 -.4 -2.2 -2.4 -2.4 -4.2C-2.2 -5.4 -1.9 -6.6 -1.6 -7.4Z', fill: hc }), sv('path', { d: 'M-3.4 -5.6C-6 -4.6 -7.4 -2 -7.4 1.4M-2.8 -2.6C-4.6 -1 -5.2 1.6 -5 4.6', stroke: 'rgba(6,10,36,.22)', 'stroke-width': .35, fill: 'none', 'stroke-linecap': 'round' })); }
  inner.append(p); g.append(inner); s.append(g);
  g.person = p; g.pose = q => p.pose(q || {}); g.J = p.pose(o.pose || {});
  return g;
};
/* Gehen: Füße wechseln sich ab (jede Figur mit eigener Phase) */
EA.walk = (f, t, ph = 0, v = 6) => f.pose && f.pose(0, 0, Math.sin(t * v + ph));
/* Jemand sitzt (Sofa, Bank) von der Seite und liest; das Buch liegt in beiden Händen, eine Seite blättert um. flip: Blick nach links */
FIG.reader = (ctx, s, g, who, x, y, k = .9, col = '#5aa2ff', flip = 0) => {
  const e = EA.side(s, 0, 0, { who, k, pose: { hip: [0, -36], sp: [-6, 0, 10], head: 14, ankleF: 22, ankleB: 18, wristF: [20, -62], wristB: [18, -60] } });
  g.append(e); e.setAttribute('transform', `translate(${x} ${y}) scale(${flip ? -k : k} ${k})`);
  const sc = k * .93 * (FIG.adult[who] ? 1.12 : 1), J = e.J, bx = x + (flip ? -1 : 1) * (sc * J.WF[0] + 4), by = y + sc * J.WF[1] - 6;
  const bk = sv('g', { transform: `translate(${bx} ${by}) rotate(${flip ? 28 : -28}) scale(${flip ? -1 : 1} 1)` }); bk.append(sv('path', { d: 'M0 0L-11 -5L-11.5 -3.4L0 1.8L11.5 -3.4L11 -5Z', fill: col }), sv('path', { d: 'M0 0L-10.6 -5.6L0 -1.2L10.6 -5.6Z', fill: '#fbf8ee' }));
  const pg = sv('path', { d: 'M0 -1.2L10.6 -5.6', stroke: '#e8e2d0', 'stroke-width': 1.2 }); bk.append(pg); g.append(bk);
  EA.anim(ctx, t => { const c = t % 3; pg.setAttribute('transform', c < .6 ? `scale(${Math.cos(Math.PI * c / .6)} 1)` : ''); }, 1);
  return e;
};
/* Was außen am Kopf der Seitenansicht sitzt (Haar, Badekappe), im Maß des Kopfes */
FIG.kopf = p => { const g = sv('g', { transform: `scale(${((p.masse ? p.masse.kopf : 1.05) / 1.05).toFixed(3)})` }); p.gHead.firstChild.append(g); return g; };
/* Barfuß in der Seitenansicht: den Turnschuh durch einen Fuß in Hautfarbe ersetzen (Form wie die Sandale in antikSide, ohne Sohle und Riemen) */
FIG.barefoot = (p, sk) => [p.gBack, p.gLegs].forEach((L, i) => [...L.children].forEach(e => { if (e.tagName === 'g' && (e.firstChild?.getAttribute('d') || '').startsWith('M-4.5 -1.5C-5.1 -3.6'))
  e.replaceChildren(sv('path', { d: 'M-4.2 -.4C-4.6 -3.4 -4.4 -5.6 -3.6 -7.4C-2.6 -8 -1.6 -7.8 -1.2 -7C0 -5 3.4 -3.8 7 -3.4C9.2 -3.2 10.6 -2.4 10.6 -1.2C10.6 -.4 10 0 9.2 0H-3.6C-4 0 -4.2 -.2 -4.2 -.4Z', fill: i === 0 ? BIO.FK.dk(sk, .84) : sk })); }));
/* Schwimmer im Kraulstil: Seitenansicht waagrecht, Kopf in Schwimmrichtung (+x), Gesicht zum Wasser, Rücken knapp an der Oberfläche (y ≈ −3).
   Füße bei x = 0, Kopf bei x ≈ 90 (mal k). g.swim(t, ph) bewegt die Arme im Kreis (einer zieht unter dem Körper, der andere kommt über dem Wasser nach vorn) und die Beine im Wechselschlag.
   Die Szene legt danach halbdurchsichtiges Wasser über den Körper. o.cap: Farbe der Badekappe. */
FIG.swimmer = (s, who, o = {}) => {
  const k = o.k || 1, out = sv('g', { class: 'fig' }), id = 'swm' + (FIG.nSw = (FIG.nSw || 0) + 1);
  const sk = (KIDS[who] || {}).skin || '#f2c9a0', e = EA.side(s, 0, 0, { who, k: 1, shirt: o.suit, wear: { pants: o.trunks || sk, beine: o.trunks ? '' : 'nackt', shoe: sk }, pose: {} }); e.setAttribute('transform', 'translate(0 2.5) rotate(90)'); e.id = id;
  /* über Wasser voll, unter Wasser durchscheinend (Wasserlinie y = 0) */
  const cA = sv('clipPath', { id: id + 'a' }), cB = sv('clipPath', { id: id + 'b' }); cA.append(sv('rect', { x: -40, y: -60, width: 200, height: 60 })); cB.append(sv('rect', { x: -40, y: 0, width: 200, height: 60 }));
  const up = sv('g', { 'clip-path': `url(#${id}a)` }), dn = sv('use', { href: '#' + id, 'clip-path': `url(#${id}b)`, opacity: .55 }); up.append(e); out.append(cA, cB, dn, up);
  FIG.barefoot(e.person, sk);
  if (o.cap) FIG.kopf(e.person).append(sv('path', { d: 'M6.4 -3.2C6.6 -7.4 3.4 -9.8 -.6 -9.8C-5.4 -9.8 -9.2 -6.4 -9 -1.2C-8.9 .6 -8.4 1.8 -7.6 2.6C-6.4 -1.8 -3 -4 1.2 -4C3.2 -4 5 -3.7 6.4 -3.2Z', fill: o.cap }), sv('path', { d: 'M3.6 -7.6C1 -8.8 -3 -8.6 -5.6 -6.6', stroke: 'rgba(255,255,255,.45)', 'stroke-width': .7, fill: 'none', 'stroke-linecap': 'round' }));
  const J0 = e.pose({ sp: [0, 0, 2], neck: 4, head: -8 }), S = J0.S;
  const sw = (t, ph = 0) => { const a = t * 2.4 + ph, R = 27.5, W = q => [S[0] + R * Math.sin(q) * (Math.sin(q) > 0 ? 1 : .38), S[1] - R * Math.cos(q)];
    e.pose({ sp: [0, 0, 2], neck: 4, head: -8 + 6 * Math.max(0, Math.sin(a * .5)), wristF: W(a), wristB: W(a + Math.PI), ankleF: -1.1 + 2.6 * Math.sin(t * 9 + ph), ankleB: 1.3 - 2.6 * Math.sin(t * 9 + ph) }); };
  out.swim = sw; out.setAttribute('transform', `scale(${k})`); s.append(out); sw(0);
  return out;
};
/* Römischer Legionär auf dem Marsch, von der Seite (Blick nach rechts): Tunika, Helm mit Busch, Sandalen (antikSide);
   der Schild hängt am linken Arm auf der abgewandten Seite, über der rechten Schulter trägt er die Tragstange mit dem Gepäck.
   g.step(t, ph): Schritte und Gegenschwung mit eigener Phase. */
FIG.legion = (s, who, o = {}) => {
  const e = EA.side(s, 0, 0, { who, k: 1, shirt: o.tunic || '#b8302a', antik: Object.assign({ rock: o.tunic || '#b8302a', helm: 1, busch: o.busch || '#d9443a', guertel: '#8a5a2e' }, o.antik || {}) }), p = e.person;
  /* Schild hinter dem Körper (gewölbt, rot mit Goldrand und Buckel) */
  const sh = sv('g'); sh.append(sv('path', { d: 'M-16 -82Q-19 -59 -16 -36L4 -36Q7 -59 4 -82Z', fill: o.shield || '#a8282a' }), sv('path', { d: 'M-16 -82Q-19 -59 -16 -36L4 -36Q7 -59 4 -82Z', fill: 'none', stroke: '#d8b04a', 'stroke-width': 1.4 }), sv('ellipse', { cx: -6, cy: -59, rx: 3.4, ry: 4, fill: '#d8b04a' }), sv('path', { d: 'M-12 -78L0 -40M0 -78L-12 -40', stroke: '#d8b04a', 'stroke-width': .7, opacity: .7 }));
  p.gBack.prepend(sh);
  /* Tragstange (furca) mit Bündel: liegt auf der rechten Schulter, die rechte Hand hält sie vorn */
  const fu = sv('g'); fu.append(sv('path', { d: 'M19 -61L-20 -100', stroke: '#6b4a2a', 'stroke-width': 1.6, 'stroke-linecap': 'round' }), sv('ellipse', { cx: -21, cy: -96, rx: 6, ry: 5, fill: '#b89868' }), sv('path', { d: 'M-25 -99q4 3 8 0', stroke: '#8a6a40', 'stroke-width': .7, fill: 'none' }), sv('rect', { x: -22, y: -108, width: 5, height: 6, rx: 1.5, fill: '#8a6a40' }));
  p.gTorso.append(fu);
  e.step = (t, ph = 0) => { const a = t * 5.2 + ph, sw = Math.sin(a);
    e.pose({ hip: [1, -51 + .8 * Math.abs(Math.cos(a))], sp: [-1, -2, 4], head: 2, ankleF: -1 + 7 * sw, ankleB: 1 - 7 * sw, wristF: [11, -65], wristB: [-2 + 2 * sw, -50] }); };
  e.step(0); return e;
};
/* Brustbild einer Figur (BIO.artBust), Fuß der Schultern bei y = 0, Höhe 128, Breite 124; Farben und Frisur wie die ganze Figur */
FIG.bust = (who, x, y, k) => { const K = KIDS[who] || {}, w = FIG.wear[who] || {}, b = BIO.artBust(K.shirt || '#4f8be0', { skin: K.skin || '#f2c9a0', hairC: K.hair || '#5a3a22', hair: w.hair || '' }); b.setAttribute('transform', `translate(${x} ${y}) scale(${k})`); return b; };
/* mehrere Brustbilder in einem Rahmen (Foto, Fenster): L = [[who, x, k], …] von hinten nach vorn, unten am Rahmen abgeschnitten */
FIG.inFrame = (g, L, x, y, w, h) => { const id = 'frm' + (FIG.nFr = (FIG.nFr || 0) + 1), c = sv('clipPath', { id }), G = sv('g', { 'clip-path': `url(#${id})` }); c.append(sv('rect', { x, y, width: w, height: h })); g.append(c, G);
  L.forEach(([who, bx, k, dy]) => G.append(FIG.bust(who, bx, y + h + (dy || 0), k))); return G; };
/* Kamera: engerer Bildausschnitt (Anleitung 6b). Zeigt das Rechteck ab (x|y) mit Breite w, Seitenverhältnis wie die Szene; kann in einer Animation mitfahren. */
EA.cam = (s, x, y, w) => { const vb = s._vb || (s._vb = s.getAttribute('viewBox').split(' ').map(Number)), h = w * vb[3] / vb[2]; s.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${w} ${h.toFixed(1)}`); };
/* Pferd von der Seite (Blick nach rechts), Maß: Widerristhöhe 100, Boden y = 0.
   Proportionen nach Angaben zum Körperbau (Exterieur): Rumpflänge (Buggelenk bis Sitzbein) = Widerristhöhe, Kruppe so hoch wie der Widerrist,
   Brusttiefe etwa halbe Widerristhöhe, Kopf etwa 37 (gut ein Drittel), Hals etwa 1,5 Kopflängen, Sprunggelenk zeigt nach hinten, Vorderknie tief am Bein.
   o.c Fellfarbe, o.m Mähne und Schweif. g.step(t) bewegt Schweif und Kopf ruhig. */
FIG.horse = (s, o = {}) => {
  const c = o.c || '#b06a34', m = o.m || '#3a2412', dk = BIO.FK.dk, g = sv('g', { class: 'fig' });
  const smooth = P => { let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 0; i < P.length; i++) { const a = P[(i - 1 + P.length) % P.length], b = P[i], q = P[(i + 1) % P.length], e = P[(i + 2) % P.length];
    d += `C${(b[0] + (q[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (q[1] - a[1]) / 6).toFixed(1)} ${(q[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(q[1] - (e[1] - b[1]) / 6).toFixed(1)} ${q[0]} ${q[1]}`; } return d + 'Z'; };
  const leg = (P, col) => { const L = [], R = []; P.forEach(([x, y, w], i) => { const n = P[Math.min(i + 1, P.length - 1)], p = P[Math.max(i - 1, 0)], dx = n[0] - p[0], dy = n[1] - p[1], l = Math.hypot(dx, dy) || 1; L.push([+(x - dy / l * w / 2).toFixed(1), +(y + dx / l * w / 2).toFixed(1)]); R.push([+(x + dy / l * w / 2).toFixed(1), +(y - dx / l * w / 2).toFixed(1)]); });
    return sv('path', { d: smooth(L.concat(R.reverse())), fill: col }); };
  const hoof = (x, col) => sv('path', { d: `M${x - 4} 0L${x - 3.2} -6H${x + 3.6}L${x + 5.6} 0Z`, fill: col });
  const fur = EA.lin(s, [[0, BIO.FK.lt ? BIO.FK.lt(c, .12) : c], [1, dk(c, .78)]], 0, 1), legF = dk(c, .9), legB = dk(c, .72);
  /* ferne Beine (dunkler), dann Schweif, Rumpf, nahe Beine */
  const FL = (x0, col) => leg([[x0, -78, 18], [x0, -58, 13], [x0 - 1, -44, 10], [x0 - 2, -32, 9.5], [x0 - 1, -20, 6], [x0, -10, 7.4], [x0 + 1, -5, 6.2]], col),
    HL = (x0, col) => leg([[x0, -84, 28], [x0 + 10, -60, 16], [x0 + 2, -46, 12], [x0 - 7, -32, 10], [x0 - 3, -19, 6], [x0 - 1, -10, 7.4], [x0, -5, 6.2]], col);
  g.append(FL(33, legB), hoof(34, '#2a2420'), HL(-34, legB), hoof(-33, '#2a2420'), FL(39, legF), hoof(40, '#3a3430'), HL(-40, legF), hoof(-39, '#3a3430'));
  const tail = sv('path', { fill: m }); g.append(tail);
  g.append(sv('path', { d: smooth([[50, -76], [44, -58], [20, -53], [-10, -54], [-32, -58], [-46, -68], [-55, -84], [-50, -98], [-36, -101], [-10, -95], [14, -97], [30, -103], [44, -122], [58, -139], [68, -144], [77, -140], [86, -124], [93, -112], [91, -105], [84, -104], [72, -111], [64, -121], [58, -106], [54, -90]]), fill: fur }));
  g.append(sv('path', { d: 'M-44 -70Q-50 -84 -46 -96', stroke: 'rgba(255,230,200,.18)', 'stroke-width': 3, fill: 'none' }), sv('path', { d: 'M22 -60Q36 -70 44 -88', stroke: 'rgba(40,20,10,.18)', 'stroke-width': 3, fill: 'none' }));
  /* Mähne entlang des Mähnenkamms, Stirnschopf, Ohren, Auge, Nüster, Maul */
  g.append(sv('path', { d: 'M27 -104Q42 -118 56 -140Q64 -147 69 -145Q62 -132 52 -118Q40 -106 30 -99Z', fill: m }), sv('path', { d: 'M70 -144Q78 -142 79 -134Q74 -138 70 -137Z', fill: m }),
    sv('path', { d: 'M64 -142L62 -155L68 -145Z', fill: dk(c, .7) }), sv('path', { d: 'M68 -143L69 -155L72 -144Z', fill: dk(c, .82) }),
    sv('ellipse', { cx: 76, cy: -131, rx: 2.4, ry: 1.9, fill: '#1d1410' }), sv('circle', { cx: 76.7, cy: -131.6, r: .6, fill: '#fff' }), sv('path', { d: 'M88 -112q2 -2 4 0', stroke: '#2a1a10', 'stroke-width': 1.2, fill: 'none' }), sv('path', { d: 'M85 -105.5q3 .5 6.5 -.6', stroke: '#2a1a10', 'stroke-width': .8, fill: 'none' }));
  g.step = t => { const a = 4 * Math.sin(t * 1.3), b = 3 * Math.sin(t * 2.1 + 1); tail.setAttribute('d', `M-52 -96Q-64 -88 ${-63 + a} -66Q${-62 + a + b} -50 ${-58 + a} -40Q${-56 + a} -52 ${-55 + a * .6} -68Q-54 -84 -46 -98Z`); };
  g.step(0); return g;
};
/* Sitzen von vorn (Sofa, Stuhl, Bank von vorn gesehen): Oberkörper aus BIO.person bis zur Hüfte; die Oberschenkel kommen auf den Betrachter zu
   und erscheinen darum verkürzt (Knie nur wenig unter der Hüfte), die Unterschenkel hängen senkrecht zum Boden, die Füße stehen vor dem Möbel.
   Hüfte bei (x | hipY). Maß wie EA.kid (Hüfte bei −46, Knie stehend −25, Knöchel −5; Erwachsene ×1,12). */
FIG.sitFront = (ctx, s, g, who, x, hipY, k, o = {}) => {
  const big = FIG.adult[who] ? 1.12 : 1, K = KIDS[who] || {}, w = FIG.wear[who] || {}, dk = BIO.FK.dk, pc = w.bottom === 'kurz' || w.bottom === 'rock' ? (K.skin || '#f2c9a0') : (w.pants || '#3d5283'), shc = w.shoe || '#2a2a32';
  const oy = hipY + 46 * k * big,  /* Füße (Sohle) bei hipY + 34·k·big */ legs = sv('g', { transform: `translate(${x} ${oy}) scale(${k * big})` }); g.append(legs);
  [-1, 1].forEach(d => { const hx = 5 * d, kx = 8.4 * d, ax = 8.8 * d, col = d < 0 ? pc : dk(pc, .86), top = dk(col, 1.22);
    /* Oberschenkel stark verkürzt (sie zeigen auf uns zu, das Knie liegt kaum tiefer als die Hüfte), Knie rund */
    legs.append(sv('path', { d: `M${hx - 5.6} -47.5L${hx + 5.6} -47.5L${kx + 5.2} -40.6Q${kx} -36.8 ${kx - 5.2} -40.6Z`, fill: col }), sv('path', { d: `M${hx - 4.4} -46.6L${hx + 4.4} -46.6L${kx + 3.8} -41.6Q${kx} -40.6 ${kx - 3.8} -41.6Z`, fill: top, opacity: .5 }),
      sv('ellipse', { cx: kx, cy: -40, rx: 5.3, ry: 3.1, fill: dk(col, 1.1) }), sv('path', { d: `M${kx - 3} -41Q${kx} -42.4 ${kx + 3} -41`, stroke: 'rgba(255,255,255,.18)', 'stroke-width': 1, fill: 'none' }));
    /* Unterschenkel senkrecht, oben im Schatten der Knie */
    legs.append(sv('path', { d: `M${kx - 4.4} -39.6L${kx + 4.4} -39.6L${ax + 3.3} -17.6L${ax - 3.3} -17.6Z`, fill: EA.lin(s, [[0, dk(col, .5)], [.3, dk(col, .8)], [1, dk(col, .95)]], 0, 1) }), sv('path', { d: `M${kx + 2.4 * (d < 0 ? -1 : 1)} -39L${ax + 2 * (d < 0 ? -1 : 1)} -17.6`, stroke: 'rgba(0,0,0,.14)', 'stroke-width': 1.6 }));
    legs.append(sv('path', { d: `M${ax - 4.1} -18.6Q${ax - 4.8} -12.8 ${ax} -12.4Q${ax + 4.8} -12.8 ${ax + 4.1} -18.6Z`, fill: shc }), sv('path', { d: `M${ax - 3.7} -13.6Q${ax} -12.4 ${ax + 3.7} -13.6`, stroke: '#f4f6ff', 'stroke-width': 1, fill: 'none', opacity: .8 })); });
  const f = kidAt(ctx, s, g, who, x, oy, k, o), tief = (f.person.masse ? f.person.masse.huefte - 49.4 : 0) * .47 * FIG.S * big, id = 'sf' + (FIG.nSf = (FIG.nSf || 0) + 1), c = sv('clipPath', { id }); c.append(sv('path', { d: `M-60 -200H60V${-34 * big - tief}H${8.6 * big}V${-45 * big - tief}H${-8.6 * big}V${-34 * big - tief}H-60Z` })); f.sitz = f.getAttribute('transform'); f.setAttribute('transform', `translate(${x} ${+(oy + tief * k).toFixed(2)}) scale(${k})`);  /* Arme und Hände bleiben, die stehenden Beine verschwinden */ f.append(c); f.setAttribute('clip-path', `url(#${id})`);
  return f;
};
/* Lesen von vorn (Sofa von vorn gesehen): sitzt wie FIG.sitFront; das aufgeschlagene Buch steht auf den Knien und zeigt mit den Seiten zum Gesicht.
   Wir sehen die Außenseite: den Buchrücken in der Mitte (uns am nächsten) und die beiden Deckel, die nach hinten zum Leser zurückweichen;
   oben ist der Schnitt der Seiten zu sehen. Die Hände fassen die unteren äußeren Ecken (Finger außen auf dem Deckel). Ab und zu steht eine Seite beim Umblättern über dem Rücken. */
FIG.readFront = (ctx, s, g, who, x, hipY, k, col = '#5aa2ff', o = {}) => {
  const f = FIG.sitFront(ctx, s, g, who, x, hipY, k, o), big = f.big || 1, sk = (KIDS[who] || {}).skin || '#f2c9a0', dk = BIO.FK.dk;
  const B = sv('g', { transform: f.sitz }); g.append(B);
  const yb = -40.2 * big, yt = -57.5 * big, sw = 1.5 * big, w = 10.6 * big, ins = 1.1 * big;
  const pg = sv('path', { d: `M0 ${yt + 1}Q${-1.5 * big} ${yt - 7 * big} ${-4 * big} ${yt - 9 * big}L${-3 * big} ${yt + 1}Z`, fill: '#fbf8ee', stroke: '#d8d0bc', 'stroke-width': .4, opacity: 0 }); B.append(pg);
  [-1, 1].forEach(d => { const c = d < 0 ? col : dk(col, .82);
    /* Seitenschnitt oben (hell) und Deckel; der Deckel wird zur äußeren Kante etwas kürzer (weicht zurück) */
    B.append(sv('path', { d: `M${d * sw} ${yt - .2}L${d * w} ${yt + ins - .2}L${d * w} ${yt + ins + 1.6 * big}L${d * sw} ${yt + 1.4 * big}Z`, fill: '#f4efe0' }),
      sv('path', { d: `M${d * sw} ${yt + 1.1 * big}L${d * w} ${yt + ins + 1.3 * big}L${d * w} ${yb - ins}L${d * sw} ${yb}Z`, fill: EA.lin(s, [[0, BIO.FK.lt ? BIO.FK.lt(c, .1) : c], [1, dk(c, .85)]], d < 0 ? 1 : 0, d < 0 ? 0 : 1) }),
      sv('path', { d: `M${d * (sw + 1.6 * big)} ${yt + 4 * big}L${d * (w - 1.8 * big)} ${yt + ins + 4 * big}`, stroke: 'rgba(255,255,255,.35)', 'stroke-width': .8 * big }));
    /* Finger der Hand auf dem Deckel, an der unteren äußeren Ecke */
    const fx = d * (w - 1.2 * big), fy = yb - ins - 3 * big;
    B.append(sv('path', { d: `M${fx + d * 1.6 * big} ${fy - 4.4 * big}Q${fx - d * 2.6 * big} ${fy - 4 * big} ${fx - d * 2.8 * big} ${fy - 2.6 * big}Q${fx - d * 3 * big} ${fy - 1.2 * big} ${fx - d * 2.4 * big} ${fy}Q${fx - d * 2.8 * big} ${fy + 1.4 * big} ${fx - d * 2 * big} ${fy + 2.6 * big}Q${fx} ${fy + 3.6 * big} ${fx + d * 1.6 * big} ${fy + 3.2 * big}Z`, fill: dk(sk, d < 0 ? 1 : .92) }),
      sv('path', { d: `M${fx - d * 2.6 * big} ${fy - 1.3 * big}h${d * 1.8 * big}M${fx - d * 2.4 * big} ${fy + 1.3 * big}h${d * 1.8 * big}`, stroke: dk(sk, .7), 'stroke-width': .35 * big, 'stroke-linecap': 'round' })); });
  /* Buchrücken in der Mitte, rund, mit Bünden */
  B.append(sv('rect', { x: -sw, y: yt - .4, width: 2 * sw, height: yb - yt + .6, rx: sw * .9, fill: dk(col, .72) }), sv('path', { d: `M${-sw} ${yt + 3 * big}h${2 * sw}M${-sw} ${yb - 3 * big}h${2 * sw}`, stroke: 'rgba(255,255,255,.3)', 'stroke-width': .5 * big }));
  f.tiltHead(o.tilt != null ? o.tilt : 4);
  /* Blick nach unten ins Buch: Augen etwas tiefer und schmaler, ohne Lichtpunkt, Lid darüber */
  if (f.realHead) { f.realHead.querySelectorAll('ellipse').forEach(e => { if (e.getAttribute('fill') === '#2e211a') { e.setAttribute('cy', -91.6); e.setAttribute('ry', .45); } });
    f.realHead.querySelectorAll('circle').forEach(e => { if (e.getAttribute('fill') === '#fff' && +e.getAttribute('r') < .3) e.setAttribute('opacity', 0); });
    f.realHead.append(sv('path', { d: 'M-2.9 -92.1Q-2.2 -92.5 -1.5 -92.1M1.5 -92.1Q2.2 -92.5 2.9 -92.1', stroke: '#2e211a', 'stroke-width': .32, fill: 'none', 'stroke-linecap': 'round' })); }
  EA.anim(ctx, t => { const c = t % 4; if (c > 1) { pg.setAttribute('opacity', 0); return; } const u = c, a = Math.sin(Math.PI * u);
    pg.setAttribute('opacity', 1); pg.setAttribute('transform', `translate(0 ${yt + 1}) scale(${(Math.cos(Math.PI * u)).toFixed(2)} ${a.toFixed(2)}) translate(0 ${-yt - 1})`); }, 1);
  f.book = B; return f;
};
/* Sitzen auf einem Stuhl von der Seite (Tisch, Café, Büro von der Seite gesehen; Anleitung: hip [-2, -36], Füße nach vorn, Sitzfläche hinter der Figur).
   x: Stuhlmitte, y: Boden. o.flip: Blick nach links. o.hand: [wx, wy] in Weltkoordinaten (etwa auf der Tischplatte), beide Hände dort. Gibt die Figur zurück. */
FIG.sitSide = (s, g, who, x, y, k, o = {}) => {
  const big = FIG.adult[who] ? 1.12 : 1, sc = k * .93 * big, sg = o.flip ? -1 : 1, seatY = y - 31.5 * sc, wood = o.chair || '#7a4a26', dk = BIO.FK.dk;
  /* Stuhl: Lehne hinten, Sitzfläche, vier Beine (die fernen dunkler) */
  const ch = sv('g'); const X = v => x + sg * v * k;
  ch.append(sv('path', { d: `M${X(-10)} ${y}L${X(-11)} ${seatY}M${X(12)} ${y}L${X(12)} ${seatY}`, stroke: dk(wood, .7), 'stroke-width': 2.2 * k }),
    sv('path', { d: `M${X(-14)} ${y}L${X(-15)} ${seatY}M${X(9)} ${y}L${X(9)} ${seatY}`, stroke: wood, 'stroke-width': 2.4 * k }),
    sv('rect', { x: Math.min(X(-16), X(14)), y: seatY - 2.4 * k, width: 30 * k, height: 3.4 * k, rx: 1.2 * k, fill: EA.lin(s, [[0, dk(wood, 1.15)], [1, dk(wood, .85)]], 0, 1) }),
    sv('path', { d: `M${X(-15)} ${seatY - 2}L${X(-18)} ${seatY - 36 * k}`, stroke: wood, 'stroke-width': 2.6 * k, 'stroke-linecap': 'round' }),
    sv('path', { d: `M${X(-15.6)} ${seatY - 24 * k}L${X(-17.6)} ${seatY - 34 * k}`, stroke: dk(wood, 1.1), 'stroke-width': 5 * k, 'stroke-linecap': 'round' }));
  g.append(ch);
  const hx = -2, P = { hip: [hx, -36], sp: o.sp || [6, 4, 4], head: o.head != null ? o.head : -2, ankleF: 13, ankleB: 10 };
  const ox = x - sg * (hx * sc) + sg * 2 * k, f = EA.side(s, 0, 0, { who, k, flip: o.flip, pose: P }); g.append(f); f.setAttribute('transform', `translate(${ox} ${y}) scale(${sg * k} ${k})`);
  if (o.hand) { const L = q => [sg * (q[0] - ox) / sc, (q[1] - y) / sc]; P.wristF = L(o.hand); P.wristB = L([o.hand[0] - sg * 3 * k, o.hand[1]]); f.J = f.pose(P); }
  f.P = P; f.ox = ox; f.sc = sc; f.chair = ch; return f;
};