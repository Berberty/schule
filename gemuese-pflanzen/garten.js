// Das eigene Beet, nur Rechnung: vier Felder zu je 50 cm × 1 m, je Feld ein Gemüse mit Tag, Tiefe und Abstand (cm). Vereinfachtes Modell, Annahmen siehe README.
import { tag, datum, FROST, erdwarm, weich, K } from './wachsen.js?v=a9b1be3a';
const { min, max, floor, ceil, round } = Math, NB = '\u00a0';
export const HERBST = tag(10, 20), ENDE = tag(10, 31), VON = tag(3, 1), BIS = tag(8, 31);
// zeit: empfohlene Tage (Merkblätter). tief: von, bis, darunter keimt nichts mehr. weit: von, bis. reihe: Abstand der Reihen. kalt: ab dieser Erdwärme keimt es. null, warm: Wachstum beginnt, volles Tempo. tage: warme Tage bis zur ersten Ernte
export const ART = {
  moehre: { n: 'Möhren', satz: 'moehren', akk: 'die Möhren', dat: 'den Möhren', f: 'Doldenblütler', saat: 1, zeit: [tag(3, 10), tag(6, 30)], tief: [1, 3, 5.5], tmax: 8, weit: [3, 5], wr: [2, 12], reihe: 25, kalt: 4, null: 2, warm: 14, keim: 9, tage: 84, hart: 1 },
  radies: { n: 'Radieschen', satz: 'radies', akk: 'die Radieschen', dat: 'den Radieschen', f: 'Kreuzblütler', saat: 1, zeit: [tag(3, 10), tag(8, 28)], tief: [.5, 2, 4.5], tmax: 8, weit: [4, 6], wr: [3, 12], reihe: 20, kalt: 4, null: 2, warm: 14, keim: 4, tage: 25, hart: 1 },
  bohne: { n: 'Buschbohnen', satz: 'bohnen', akk: 'die Buschbohnen', dat: 'den Buschbohnen', f: 'Hülsenfrüchte', saat: 1, zeit: [tag(5, 10), tag(7, 10)], tief: [2, 4, 9], tmax: 12, weit: [5, 12], wr: [4, 20], reihe: 40, kalt: 10, null: 6, warm: 18, keim: 6, tage: 56 },
  zucchini: { n: 'Zucchini', satz: 'zucchinis', akk: 'die Zucchini', dat: 'den Zucchini', f: 'Kürbisgewächse', saat: 1, zeit: [tag(5, 12), tag(6, 20)], tief: [1, 4, 9], tmax: 12, weit: [80, 100], wr: [50, 100], schritt: 10, reihe: 0, kalt: 11, null: 7, warm: 18, keim: 6, tage: 46 },
  tomate: { n: 'Tomaten', satz: 'tomaten', akk: 'die Tomaten', dat: 'den Tomaten', f: 'Nachtschattengewächse', zeit: [tag(5, 13), tag(6, 12)], weit: [50, 70], wr: [30, 100], schritt: 10, reihe: 0, null: 7, warm: 18, tage: 70 },
  kohl: { n: 'Weißkohl', satz: 'kohl', akk: 'den Weißkohl', dat: 'dem Weißkohl', f: 'Kreuzblütler', ein: 1, zeit: [tag(3, 18), tag(6, 30)], weit: [40, 60], wr: [30, 80], schritt: 10, reihe: 0, null: 2, warm: 14, tage: 88, hart: 1 },
};
export const NAMEN = Object.keys(ART);
export const neu = art => { const a = ART[art]; return { art, p: tag(4, 15), tief: a.saat ? 5 : 0, weit: round((a.wr[0] + a.weit[0]) / 2 / (a.schritt || 1)) * (a.schritt || 1) }; };      // mit Absicht nicht gleich richtig
// Wo stehen die Pflanzen eines Felds (k = 0 bis 3)? Die vorderste Reihe steht an der Schnittfläche
export function plaetze(f, k) {
  const a = ART[f.art], w = f.weit / 10, b = 5, l = 9.6, nx = max(1, floor(b / w + .001)), nz = a.reihe ? floor(l / (a.reihe / 10)) : max(1, floor(l / w + .2)), dz = a.reihe ? a.reihe / 10 : l / nz, P = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) P.push([(k - 1.5) * b + (nx === 1 ? 0 : (i - (nx - 1) / 2) * min(w, b / nx)), a.reihe ? -.05 - j * dz : nz === 1 ? (f.art === 'zucchini' ? -4.8 : -.6) : -.6 - j * (l - 1.2) / (nz - 1), j]); return P;
}
const tempo = (a, d) => K((erdwarm(d) - a.null) / (a.warm - a.null));
// Ein ganzes Jahr für ein Feld vorausrechnen. nachbarn: die Felder links und rechts
export function jahr(f, nachbarn = []) {
  const a = ART[f.art], r = { f, a, faul: a.saat && !a.hart && erdwarm(f.p) < a.kalt, auf: 1, keim: f.p, tot: 0, reif: 0, schatten: 0 };
  if (a.saat) { r.auf = r.faul ? 0 : f.tief < .5 ? 0 : f.tief <= a.tief[1] ? (f.tief < a.tief[0] ? .6 : 1) : K(1 - (f.tief - a.tief[1]) / (a.tief[2] - a.tief[1])); let s = 0, d = f.p; while (s < a.keim && d < ENDE) s += tempo(a, d++); r.keim = d; }
  if (!a.hart && r.auf) r.tot = f.p < FROST && r.keim < FROST - 1 ? FROST : HERBST; r.eng = K((f.weit / a.weit[0]) ** .9, .3, 1);
  for (const n of nachbarn) if (n && n.art === 'zucchini' && ['moehre', 'radies', 'bohne', 'kohl'].includes(f.art)) { const q = jahr(n); if (q.auf && q.tot !== FROST && q.gross) r.schatten = r.schatten ? min(r.schatten, q.gross) : q.gross; }
  let g = 0; r.g = new Float32Array(ENDE + 2); for (let d = 1; d <= ENDE + 1; d++) { if (r.auf && d > r.keim && (!r.tot || d <= r.tot)) g += tempo(a, d) * (r.schatten && d > r.schatten ? .45 : 1); r.g[d] = g / a.tage; if (!r.reif && g >= a.tage) r.reif = d; if (!r.gross && g >= a.tage * .8) r.gross = d; } return r;
}
// Zustand am Tag d
export function stand(r, d) { const i = K(floor(d), 0, ENDE), g = r.g[i] + (r.g[i + 1] - r.g[i]) * (K(d, 0, ENDE) - i); return { da: d >= r.f.p, keimt: r.auf ? weich(r.f.p, r.keim, d) : 0, w: weich(-.15, .92, g), g, frost: r.tot && d > r.tot - .5 ? weich(r.tot - .1, r.tot + 1.2, d) : 0, bluete: weich(.35, .55, g) * (1 - weich(.72, .9, g)), frucht: weich(.55, .95, g), reif: weich(.78, 1.05, g) }; }
// Was wurde daraus? [Note 2 gut, 1 mäßig, 0 nichts, Satz]
export function urteil(r) {
  const { f, a } = r, D = datum, ist = a.ein ? 'ist' : 'sind', sie = a.ein ? 'er' : 'sie';
  if (r.faul) return [0, `Die Erde war mit ${round(erdwarm(f.p))}${NB}°C zu kalt. Die Samen sind verfault.`]; if (a.saat && f.tief < .5) return [0, 'Obenauf sind die Samen ausgetrocknet.']; if (!r.auf) return [0, `${komma(f.tief)}${NB}cm sind zu tief. Kein Keim kam ans Licht.`];
  if (r.tot === FROST) return [0, `In der Nacht zum 6.${NB}Mai erfroren.`]; if (!r.reif) return [f.art === 'moehre' || f.art === 'kohl' ? 1 : 0, r.schatten ? 'Die Zucchini nebenan nahm das Licht. Sie blieben klein.'.replace('Sie blieben', a.ein ? 'Er blieb' : 'Sie blieben') : `Zu spät im Jahr. Bis zum Herbst ${a.ein ? 'wurde er' : 'wurden sie'} nicht fertig.`];
  const reif = `Reif ab ${D(r.reif)}`; if (r.auf < 1) return [1, `${reif}, aber viele Samen kamen nicht ans Licht.`]; if (r.eng < .8) return [1, `${reif}, aber zu eng. So ${a.ein ? 'blieb er' : 'blieben sie'} klein.`]; if (f.weit > a.weit[1] * 1.35) return [1, `${reif}. Zwischen den Pflanzen blieb viel Erde leer.`]; if (r.schatten && r.schatten < r.reif) return [1, `${reif}, später als sonst: Die Zucchini nebenan nahm das Licht.`]; if (f.p < a.zeit[0] - 1 && !a.hart) return [1, `${reif}. Das war Glück: Vor Mitte Mai kann noch Frost kommen.`]; if (f.p > a.zeit[1] + 3 && !a.hart) return [1, `${reif}, aber spät. Bis zum ersten Frost bleibt wenig Zeit zum Ernten.`]; return [2, `${reif}. Alles richtig!`];
}
export const komma = x => String(x).replace('.', ',');
const reihe = L => L.length < 2 ? L[0] || '' : L.slice(0, -1).join(', ') + ' und ' + L.at(-1), gross = s => s[0].toUpperCase() + s.slice(1), wer = R => { const L = [...new Map(R.map(r => [r.f.art, r.a])).values()]; return [reihe(L.map(a => a.ein ? 'der ' + a.n : 'die ' + a.n)), L.length === 1 && L[0].ein]; }, wen = R => reihe([...new Set(R.map(r => r.a.akk))]);
// Das Jahr als Liste von Augenblicken: [Tag, Satz, Art]
export function ablauf(R) {
  const J = R.filter(Boolean), E = [], nach = (feld, wann) => { const m = new Map(); for (const r of J) { const d = wann(r); if (d) m.set(d, [...(m.get(d) || []), r]); } return m; };
  for (const [d, L] of nach('p', r => r.f.p)) { const s = L.filter(r => r.a.saat), p = L.filter(r => !r.a.saat); E.push([d, `${datum(d)}. Du ${reihe([s.length && 'säst ' + wen(s), p.length && 'pflanzt ' + wen(p)].filter(Boolean))}.`, 'saat']); }
  const offen = J.filter(r => r.auf && r.f.p < FROST && (r.keim < FROST - 1)), weg = offen.filter(r => r.tot === FROST), fest = offen.filter(r => r.a.hart), unten = J.filter(r => r.auf && !r.a.hart && r.f.p < FROST && r.tot !== FROST); if (offen.length || unten.length) { const [w, e1] = wer(weg), [h, e2] = wer(fest); E.push([FROST, `Frost in der Nacht zum 6.${NB}Mai! ` + (weg.length ? `${gross(w)} ${e1 ? 'erfriert' : 'erfrieren'}.` + (fest.length ? ` ${gross(h)} ${e2 ? 'hält' : 'halten'} das aus.` : '') : fest.length ? `${gross(h)} ${e2 ? 'hält' : 'halten'} das aus.` : `${gross(wer(unten)[0])} ${wer(unten)[1] ? 'liegt' : 'liegen'} noch geschützt in der Erde.`), 'frost']); }
  for (const [, L] of nach('x', r => !r.auf && r.keim)) for (const r of L) E.push([min(ENDE - 12, max(r.keim, r.f.p + 21)), `${datum(min(ENDE - 12, max(r.keim, r.f.p + 21)))}. Bei ${r.a.dat} kommt nichts aus der Erde.`, 'nichts']);
  for (const [d, L] of nach('reif', r => r.reif)) { const [w, e] = wer(L); const zieh = L.every(r => ['moehre', 'radies', 'kohl'].includes(r.f.art)), frucht = L.every(r => !['moehre', 'radies', 'kohl'].includes(r.f.art)); E.push([d, `${datum(d)}. ${gross(w)} ${e ? 'ist' : 'sind'} reif. ` + (zieh ? `Jetzt erntest du ${e ? 'ihn' : 'sie'}.` : frucht ? 'Du erntest bis zum ersten Frost.' : 'Die Ernte beginnt.'), 'reif']); }
  for (const [d, L] of nach('s', r => r.schatten && (!r.reif || r.schatten < r.reif) && r.auf && (!r.tot || r.schatten < r.tot) && r.schatten)) E.push([d, `${datum(d)}. Die Zucchini wird breit und nimmt ${reihe([...new Set(L.map(r => r.a.dat))])} das Licht.`, 'schatten']);
  const zart = J.filter(r => r.tot === HERBST && r.f.p < HERBST), bleibt = J.filter(r => r.a.hart && r.auf && !r.reif); E.push([HERBST, `Die erste Frostnacht im Herbst, ${datum(HERBST)}. ` + (zart.length ? `${gross(wer(zart)[0])} ${wer(zart)[1] ? 'erfriert' : 'erfrieren'}.` : bleibt.length ? `${gross(wer(bleibt)[0])} ${wer(bleibt)[1] ? 'hält' : 'halten'} das aus.` : 'Das Gartenjahr geht zu Ende.'), 'herbst']);
  return E.sort((a, b) => a[0] - b[0]);
}
// Fruchtfolge: Was sagt das Vorjahr zu diesem Feld?
export const folge = (f, vor) => !f || !vor ? '' : ART[f.art].f === ART[vor.art].f ? `Hier ${ART[vor.art].ein ? 'stand' : 'standen'} ${f.art === vor.art ? 'schon ' : ''}voriges Jahr ${ART[vor.art].n}${f.art === vor.art ? '' : ', auch ' + ART[f.art].f}. Besser drei bis fünf Jahre warten.` : '';
