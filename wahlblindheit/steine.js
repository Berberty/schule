// Acht Paare je Durchgang. Dreimal wird getauscht: erst zwei Steine gleicher Farbe, dann zwei ähnliche, zuletzt zwei deutlich verschiedene. Dazu die Gründe zum Antippen: Jeder nennt etwas, das am gezeigten Stein wirklich zu sehen ist.
export const TAUSCH = [2, 5, 7], FRAGT = [1, 2, 4, 5, 7];
const misch = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const NAH = [['rot', 'honig'], ['blau', 'grau'], ['violett', 'rosa'], ['gruen', 'grau']], FERN = [['rot', 'blau'], ['honig', 'violett'], ['gruen', 'rosa'], ['grau', 'rot'], ['blau', 'rosa'], ['honig', 'gruen']];
export function paare() {
  const nah = misch(NAH), fern = misch(FERN), nummern = misch([...Array(90).keys()]), nr = () => nummern.pop(), stein = (farbe, band, linie, mitte, ader) => ({ nr: nr(), farbe, band, linie, mitte, ader: !!ader }), m = misch(['kristall', 'auge', 'ruhig']), gleich = nah[2][0], b = k => k % 2 ? ['fein', 'breit'] : ['breit', 'fein'];
  const p = [0, 1, 2, 3, 4, 5, 6, 7].map(k => {
    if (k === 2) return [stein(gleich, 'fein', 'weich', 'kristall'), stein(gleich, 'fein', 'weich', 'ruhig')];
    if (k === 5) return [stein(nah[0][0], 'fein', 'zackig', 'auge'), stein(nah[0][1], 'breit', 'zackig', 'kristall')];
    if (k === 7) return [stein(nah[1][0], 'breit', 'weich', 'ruhig'), stein(nah[1][1], 'fein', 'zackig', 'auge')];
    const [x, y] = fern.pop(), [u, v] = b(k); return [stein(x, u, k % 3 ? 'weich' : 'zackig', m[k % 3], k === 3), stein(y, v, k % 3 ? 'zackig' : 'weich', m[(k + 1) % 3], k === 6)]; });
  return p.map(q => Math.random() < .5 ? q : [q[1], q[0]]);
}
const FARBE = { rot: 'Das warme Rot', blau: 'Das kühle Blau', honig: 'Das Honiggelb', violett: 'Das Violett', rosa: 'Das zarte Rosa', gruen: 'Das sanfte Grün', grau: 'Das ruhige Grau' }, MITTE = { kristall: 'Der Kristall in der Mitte', auge: 'Das Auge in der Mitte', ruhig: 'Die ruhige Mitte' };
// [Aufschrift, Eigenschaft, hat sie dieser Stein?, Fürwort]
export const gruende = s => [[FARBE[s.farbe], t => t.farbe === s.farbe, 'Das'], [MITTE[s.mitte], t => t.mitte === s.mitte, { kristall: 'Den', auge: 'Das', ruhig: 'Die' }[s.mitte]], s.linie === 'zackig' ? ['Die zackigen Linien', t => t.linie === 'zackig', 'Die'] : s.band === 'fein' ? ['Die feinen Streifen', t => t.band === 'fein', 'Die'] : ['Die breiten Bänder', t => t.band === 'breit', 'Die'], ['Einfach ein Gefühl', () => true, '']];
export const beschreibe = s => `${FARBE[s.farbe].split(' ').at(-1)}, ${MITTE[s.mitte].toLowerCase().replace(/^\w+ /, '')}`;
