// Nur Rechnung: Vererbung der Fellfarbe (ein Gen, dunkel setzt sich durch) und Auslese. Keine Grafik, einzeln prüfbar.
export const dunkel = m => m.g[0] + m.g[1] > 0, zahl = l => l.filter(dunkel).length;
export const anfang = (n, d) => Array.from({ length: n }, (_, i) => ({ g: i < d ? [1, 0] : [0, 0] }));      // d dunkle Mäuse, jede mit nur einer dunklen Anlage
// n Junge: Vater und Mutter ausgelost, von jedem eine von zwei Anlagen
export function junge(eltern, n, z = Math.random) { const w = k => Math.min(k - 1, Math.floor(z() * k)); return Array.from({ length: n }, () => { const a = w(eltern.length); let b = eltern.length > 1 ? w(eltern.length - 1) : a; if (eltern.length > 1 && b >= a) b++; return { g: [eltern[a].g[w(2)], eltern[b].g[w(2)]] }; }); }
// Anteil dunkler Mäuse je Generation, wenn dunkle s-mal (0,01 = 1 %) öfter Junge haben. Große Gruppe, ohne Zufall
export function kurve(s, n, start = .001) { let p = 1 - Math.sqrt(1 - start); const l = []; for (let i = 0; i <= n; i++) { const d = 1 - (1 - p) ** 2; l.push(d); p = p * (1 + s) / (1 + s * d); } return l; }
export function bis(s, ziel = .9) { let n = 0, p = 1 - Math.sqrt(1 - .001); while (1 - (1 - p) ** 2 < ziel && n < 1e6) { const d = 1 - (1 - p) ** 2; p = p * (1 + s) / (1 + s * d); n++; } return n; }
// Nur Zufall, keine Eule: n Mäuse, je Generation neu ausgelost
export function zufall(n, runden, z = Math.random) { let l = Array.from({ length: n }, (_, i) => ({ g: i < n * .3 ? [1, 0] : i < n * .5 ? [1, 1] : [0, 0] })); const r = [zahl(l) / n]; for (let i = 0; i < runden; i++) { l = junge(l, n, z); r.push(zahl(l) / n); } return r; }
