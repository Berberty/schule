// Alles Gerechnete zur Genschere, ohne Grafik: Erbgut-Abschnitt, Stellen mit PAM, Prüfen eines Leitstücks, Schnittstelle, Reparatur, Leserahmen.
// Maße in Nanometern (nm): ein Basenpaar ist 0,34 nm hoch, die Doppelhelix 2,0 nm dick, eine Windung 10,5 Paare. Cas9 ist rund 10 nm groß.
export const STEIG = 0.34, DICKE = 2.0, PRO_WINDUNG = 10.5, PRUEF_MS = 30;      // PRUEF_MS: so kurz hält die Schere an einer Stelle, die nicht passt (Jones u. a. 2017: unter 30 ms)
export const GEGEN = { A: 'T', T: 'A', G: 'C', C: 'G' };
export const gegen = s => [...s].map(b => GEGEN[b]).join('');
const STOPP = ['TAA', 'TAG', 'TGA'];

// Zufall mit fester Saat, damit jeder dasselbe Erbgut sieht und der Versuch nachprüfbar bleibt
export function wuerfel(saat) { let x = saat >>> 0; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

export const ZIEL = 'GGTCAGCTACGATCAGATCT';                                      // die gesuchte Stelle (20 Buchstaben), dahinter steht im Erbgut AGG als PAM
export const LEITSTUECKE = [
  { id: 'passt', s: ZIEL, name: 'Leitstück A' },
  { id: 'fremd', s: 'TTCAGGACTTGCAATCCAGA', name: 'Leitstück B' },
  { id: 'fast', s: 'GGTCAGCTACGATCTCATCT', name: 'Leitstück C' },               // drei Buchstaben anders, und zwar dicht am PAM: dort merkt es die Schere
];

// Ein Stück Erbgut: zufällige Buchstaben, darin die gesuchte Stelle mit ihrem PAM. Beide Stränge werden gebraucht.
// Im Erbgut steckt außerdem eine Stelle, die der gesuchten fast gleicht: Sie hat zwei andere Buchstaben, aber weit weg vom PAM. Dort schneidet die Schere trotzdem – so entstehen Fehlschnitte.
export const FAST = 'TCTCAGCTACGATCAGATCT';
export function erbgut(laenge = 240, saat = 20260228, ziel = ZIEL, wo = 158, fastWo = 62) {
  const r = wuerfel(saat), b = 'ACGT'; let s = '';
  while (s.length < laenge) s += b[Math.floor(r() * 4)];
  const setz = (t, i, p) => s.slice(0, i) + t + p + s.slice(i + t.length + 3);
  s = setz(FAST, fastWo, 'TGG'); s = setz(ziel, wo, 'AGG');
  return { oben: s, unten: gegen(s), ziel: wo, fast: fastWo };
}

// Jede Stelle, an der die Schere überhaupt andocken kann: PAM heißt NGG, also ein beliebiger Buchstabe und zwei G.
// Auf dem Gegenstrang zählt CCN, weil die Schere dort von der anderen Seite liest. i ist der Anfang des PAM auf dem oberen Strang.
export function pamStellen(oben) {
  const a = [];
  for (let i = 0; i + 3 <= oben.length; i++) {
    if (oben[i + 1] === 'G' && oben[i + 2] === 'G' && i >= 20) a.push({ i, strang: 1, vor: i - 20 });
    if (oben[i] === 'C' && oben[i + 1] === 'C' && i + 23 <= oben.length) a.push({ i, strang: -1, vor: i + 3 });
  }
  return a;
}

// Wie gut passt das Leitstück an eine Stelle? Entscheidend ist nicht nur die Zahl der Fehler, sondern wo sie liegen:
// dicht am PAM (die ersten 10 bis 12 Paare) lässt die Schere keinen Fehler durch, weit weg oft schon (Hsu u. a. 2013).
export function pruefe(oben, stelle, leit) {
  const l = stelle.strang === 1 ? oben.slice(stelle.vor, stelle.vor + 20) : gegen(oben.slice(stelle.vor, stelle.vor + 20)).split('').reverse().join('');
  let fehler = [], nah = 0;                                                      // Abstand 0 heißt: direkt am PAM
  for (let k = 0; k < 20; k++) { const abstand = 19 - k; if (l[k] !== leit[k]) { fehler.push(abstand); if (abstand < 12) nah++; } }
  return { stueck: l, fehler, nah, schneidet: fehler.length === 0 || (nah === 0 && fehler.length <= 2) };
}

// Die drei Buchstaben des PAM, so gelesen, wie die Schere sie sieht
export const pamText = (oben, stelle) => stelle.strang === 1 ? oben.slice(stelle.i, stelle.i + 3) : gegen(oben.slice(stelle.i, stelle.i + 3)).split('').reverse().join('');

// Der Schnitt liegt drei Basenpaare vor dem PAM und geht glatt durch beide Stränge (Jinek u. a. 2012).
export const schnittstelle = stelle => stelle.strang === 1 ? stelle.i - 3 : stelle.i + 3;

// Die Zelle klebt die Enden wieder zusammen. Meist fehlt oder steht danach ein Buchstabe zu viel:
// am häufigsten ein einzelner, abgeschrieben vom vierten Buchstaben vor dem PAM (daher ist der Fehler sogar vorhersagbar).
export function reparatur(oben, stelle, art) {
  const c = schnittstelle(stelle), vier = stelle.strang === 1 ? oben[stelle.i - 4] : GEGEN[oben[stelle.i + 3]];
  if (art === 'vorlage') return { oben: oben.slice(0, c - 3) + 'CTT' + oben.slice(c), art, geaendert: [c - 3, c] };
  if (art === 'fehlt') return { oben: oben.slice(0, c - 1) + oben.slice(c), art, dazu: -1, geaendert: [c - 1, c - 1] };
  return { oben: oben.slice(0, c) + vier + oben.slice(c), art, dazu: 1, buchstabe: vier, geaendert: [c, c + 1] };
}

// Leserahmen: Die Zelle liest in Dreiergruppen. Verrutscht er um einen Buchstaben, steht bald eine Stopp-Gruppe da und die Anleitung bricht ab.
export function dreier(s, von = 0) { const a = []; for (let i = von; i + 3 <= s.length; i += 3) a.push(s.slice(i, i + 3)); return a; }
export function stoppNach(s, von = 0) { const g = dreier(s, von); for (let k = 0; k < g.length; k++) if (STOPP.includes(g[k])) return k; return -1; }

// Wie lange eine einzelne Schere im Mittel braucht, bis sie ihre Stelle findet: Sie probiert blind eine Stelle nach der anderen.
export const suchdauer = (stellen, ms = PRUEF_MS) => stellen * ms / 1000;        // in Sekunden
