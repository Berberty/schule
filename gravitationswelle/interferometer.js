// Gemeinsamer Baustein für Michelson-Interferometer (Michelson-Morley 1887, Gravitationswellendetektor). Ohne Abhängigkeiten, der Rechenteil kommt ohne DOM aus.
// Δ (delta) ist immer der volle Unterschied der Lichtwege, also 2 · ΔL bei einem um ΔL längeren Arm. Längen und Wellenlänge in derselben Einheit.
const { sin, cos, PI, exp, max, min, round, floor, abs, sqrt } = Math, TAU = 2 * PI, klemm = (x, a = 0, b = 1) => min(b, max(a, x));

// ---------- Rechnen ----------
/** Helligkeit am Ausgang, 0 (dunkel) bis 1 (hell). Ohne Gangunterschied dunkel; mit dunkel = false ohne Gangunterschied hell. */
export const helligkeit = (delta, lambda, dunkel = true) => .5 * (1 - (dunkel ? 1 : -1) * cos(TAU * delta / lambda));

/** Umgekehrt: Gangunterschied in Streifenbreiten (1 Streifenbreite = 1 Wellenlänge). */
export const streifenbreiten = (delta, lambda) => delta / lambda;

/** Erwarteter Gangunterschied mit ruhendem Äther, in Einheiten von D. D: Länge eines Arms (einfacher Weg), beta = v/c, winkel: Richtung von Arm 1 gegen den Ätherwind (Bogenmaß).
 *  Bis zur Ordnung v²/c²: Weg im Arm 1 = 2D(1 + β²/2 · (1 + cos²φ)), im Arm 2 steht der Sinus. Die Differenz ist D · β² · cos 2φ. */
export const aether = (D, beta, winkel) => D * beta * beta * cos(2 * winkel);

// Farbeindruck einer Wellenlänge (nm) als XYZ: Näherung der Normspektralwertkurven von 1931 durch Glockenkurven nach Wyman, Sloan und Shirley (2013), dann in lineares sRGB.
const glocke = (x, m, a, b) => exp(-.5 * ((x - m) * (x < m ? a : b)) ** 2);
const xyz = l => [1.056 * glocke(l, 599.8, .0264, .0323) + .362 * glocke(l, 442, .0624, .0374) - .065 * glocke(l, 501.1, .049, .0382), .821 * glocke(l, 568.8, .0213, .0247) + .286 * glocke(l, 530.9, .0613, .0322), 1.217 * glocke(l, 437, .0845, .0278) + .681 * glocke(l, 459, .0385, .0725)];
const rgb = ([x, y, z]) => [3.2406 * x - 1.5372 * y - .4986 * z, -.9689 * x + 1.8758 * y + .0415 * z, .0557 * x - .204 * y + 1.057 * z];
const gamma = c => 255 * (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055);

/** Farbe von weißem Licht hinter dem Interferometer, lineares RGB 0 bis 1. delta in Streifenbreiten von gelbem Licht (570 nm). dunkel = true: Mitte dunkel. warm: 0 = weiß, 1 = Öllampe. */
export function weissFarbe(delta, dunkel = true, warm = .35) {
  const v = [0, 0, 0], n = [0, 0, 0], g = dunkel ? 1 : -1;
  for (let l = 390; l <= 710; l += 8) { const c = rgb(xyz(l)), i = .5 * (1 - g * cos(TAU * delta * 570 / l)); for (let k = 0; k < 3; k++) { v[k] += c[k] * i; n[k] += c[k]; } }
  const ton = [1, 1 - .2 * warm, 1 - .55 * warm]; return v.map((x, k) => klemm(x / n[k]) * ton[k]);
}

// ---------- Malen ----------
const tabellen = {};
const FEIN = 160;                                                      // Farbstufen je Streifenbreite, die Tabelle reicht ±6 Streifenbreiten
function tabelle(weiss, farbe, kontrast, dunkel, warm) {
  const s = [weiss, farbe, kontrast, dunkel, warm].join(); if (tabellen[s]) return tabellen[s];
  const N = 12 * FEIN + 1, t = new Uint8ClampedArray(N * 3); for (let i = 0; i < N; i++) { const d = i / FEIN - 6, c = weiss ? weissFarbe(d, dunkel, warm) : farbe.map(x => x * helligkeit(d, 1, dunkel)); for (let k = 0; k < 3; k++) { const grund = (weiss ? [1, 1 - .2 * warm, 1 - .55 * warm][k] : farbe[k]) * .5; t[i * 3 + k] = gamma(klemm(grund + (c[k] - grund) * kontrast)); } }
  return tabellen[s] = t;
}
const farbeVon = (t, d, weiss) => { if (!weiss) d -= round(d); return min(12 * FEIN, max(0, round((d + 6) * FEIN))) * 3; };

/** Streifenbild im Rechteck b × h ab (x, y). verschiebung in Streifenbreiten (positiv: nach rechts), abstand = Breite eines Streifens in Bildpunkten.
 *  weiss: Weißlichtstreifen, nur um die Mitte kräftig und bunt gesäumt; sonst einfarbig in farbe (lineares RGB, vorgegeben Natriumgelb). neigung: Schrägstellung in Bildpunkten je Bildpunkt. rund: kreisrundes Gesichtsfeld. */
let puffer = null;
export function streifen(ctx, { x = 0, y = 0, b, h, verschiebung = 0, abstand = 60, farbe = [1, .62, .12], kontrast = 1, weiss = false, dunkel = true, warm = .35, neigung = 0, rund = false }) {
  const B = max(1, round(b)), t = tabelle(weiss, farbe, kontrast, dunkel, warm), sch = abs(neigung) > 1e-4, H = sch ? max(1, round(h)) : 1;
  puffer ??= document.createElement('canvas'); if (puffer.width !== B || puffer.height !== H) { puffer.width = B; puffer.height = H; }
  const p = puffer.getContext('2d'), im = p.createImageData(B, H), a = im.data;
  for (let j = 0, o = 0; j < H; j++) for (let i = 0; i < B; i++, o += 4) { const k = farbeVon(t, (i + .5 - B / 2 + (sch ? (j - H / 2) * neigung : 0)) / abstand - verschiebung, weiss); a[o] = t[k]; a[o + 1] = t[k + 1]; a[o + 2] = t[k + 2]; a[o + 3] = 255; }
  p.putImageData(im, 0, 0); ctx.save(); ctx.beginPath(); if (rund) ctx.arc(x + b / 2, y + h / 2, min(b, h) / 2, 0, TAU); else ctx.rect(x, y, b, h); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(puffer, 0, 0, B, H, x, y, b, h); ctx.restore();
}

/** Lichtfleck am Ausgang, Mitte (x, y), Halbmesser r. helligkeit 0 bis 1 in der Mitte. ringe = 0: einfacher runder Fleck, der nur heller und dunkler wird (Gravitationswellendetektor);
 *  ringe > 0: so viele Ringe bis zum Rand, delta (in Wellenlängen) lässt sie aufquellen oder verschwinden. Malt hell auf den vorhandenen Grund. */
export function ringe(ctx, { x, y, r, delta = 0, ringe = 0, farbe = [1, .08, .05], dunkel = true }) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r), N = ringe ? max(24, ringe * 14) : 16; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i <= N; i++) { const u = i / N, k = exp(-3.2 * u * u) * klemm((1 - u) * 5) * helligkeit(delta - ringe * u * u, 1, dunkel), kern = klemm(k * 1.5 - .75) * .8, c = farbe.map(f => round(gamma(klemm(f * k + kern * k)))); g.addColorStop(u, `rgb(${c})`); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

/** Zwei Wellen übereinander und darunter ihre Summe. phase: Vorsprung der zweiten Welle in Wellenlängen (die Wellen laufen nach rechts, ein Rückstand ist negativ), lauf: gemeinsames Weiterlaufen in Wellenlängen.
 *  dunkel = true: ohne Rückstand löschen sich die Wellen aus (Ausgang des Interferometers), die Summe geht dabei genau auf null; dunkel = false: ohne Rückstand Berg auf Berg.
 *  summe = 0 bis 1 blendet die untere Welle ein, wellen = Zahl der Wellenzüge im Bild, farben = [erste, zweite, Summe]. */
export function zweiWellen(ctx, { x = 0, y = 0, b, h, phase = 0, lauf = 0, wellen = 3, dunkel = false, summe = 1, farben = ['#ffb03a', '#58c4ff', '#ffffff'], strich = 2.4, zusammen = false }) {
  const A = summe ? h * .115 : h * .24, m = zusammen ? [.26, .26, .73] : [.14, .4, .77], welle = (u, i) => sin(TAU * (u * wellen - lauf + (i ? -phase + (dunkel ? .5 : 0) : 0)));
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const linie = (f, my, farbe, br) => { ctx.strokeStyle = farbe; ctx.lineWidth = br; ctx.beginPath(); for (let i = 0; i <= b; i += 1.5) { const v = y + h * my - A * f(i / b); i ? ctx.lineTo(x + i, v) : ctx.moveTo(x + i, v); } ctx.stroke(); };
  linie(u => welle(u, 0), m[0], farben[0], strich); linie(u => welle(u, 1), m[1], farben[1], strich);
  if (summe) { ctx.globalAlpha = summe; ctx.strokeStyle = farben[2]; ctx.globalAlpha = summe * .25; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + h * m[2]); ctx.lineTo(x + b, y + h * m[2]); ctx.stroke(); ctx.globalAlpha = summe; linie(u => { const s = welle(u, 0) + welle(u, 1); return abs(s) < 1e-9 ? 0 : s; }, m[2], farben[2], strich * 1.25); }
  ctx.restore();
}
