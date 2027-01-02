// Das Wrack nach dem Aufprall: Es rollt von der Mauer zurück und lässt sich zerlegen wie das gläserne Auto. Jedes Teil zeigt, was ihm passiert ist, und noch einmal den Aufprall in Zeitlupe, mit allem anderen durchsichtig. Die Puppe ist vorher ausgebaut.
import { zweck, kurz } from './wozu.js';
import { GRUPPE } from './gruppen.js';
import { daten, gewicht, masse } from './daten.js';
const { min, max, abs, sin, cos, exp, PI } = Math, G = PI / 180, glatt = x => x * x * (3 - 2 * x), ROLL = 3.3, ENDE = .79;
// Was das Teil beim Aufprall tut. Fehlt es hier, steht der Zweck da
const BEIM = [[/^(Längsträger vorn|Knautschrippen|Knautschzone)/, 'Faltet sich wie eine Ziehharmonika. Dabei wird aus Bewegung Wärme, und das Auto bremst sanfter.'], [/^Stoßstange vorn/, 'Trifft zuerst auf die Mauer und verteilt die Kraft auf die ganze Front.'], [/^(Kühler|Kühlernetz|Kühlrippen|Lüfter|Wasserkasten)/, 'Sitzt ganz vorn und wird als Erstes zerdrückt. Kaputtes Blech ist besser als kaputte Knochen.'], [/^Motorhaube/, 'Knickt in der Mitte nach oben. So schiebt sie sich nicht durch die Scheibe.'], [/^Kotflügel vorn/, 'Dünnes Blech legt sich in Falten. Es hält kaum etwas auf.'], [/^(Motor$|Motorblock|Zylinderkopf|Ölwanne|Ventildeckel)/, 'Ist viel zu hart, um sich zu verformen. Er wird als Ganzes nach hinten geschoben.'], [/^Getriebe/, 'Hängt fest am Motor und wandert mit ihm nach hinten.'],
  [/^(Fahrgastzelle|A-Säule|B-Säule|C-Säule|Dachholm|Dachbogen|Seitenschweller|Querträger)/, 'Darf nicht nachgeben. Hier drin brauchst du Platz zum Überleben.'], [/^Aufprallrohr/, 'Hat diesmal nichts zu tun. Es schützt bei einem Stoß von der Seite.'], [/^(Lenkung|Lenkrad|Lenksäule|Lenkspindel|Lenkstange)/, 'Ohne Gurt prallt die Brust darauf. Darum schiebt sich die Säule beim Aufprall zusammen.'], [/^(Sitze und Gurte|Schultergurt|Beckengurt|Gurt)/, 'Hält dich am Sitz fest. So bremst du mit dem Auto und nicht erst am Lenkrad.'], [/^(Airbags|Fahrer-Airbag)/, 'Ist nach rund 30 Tausendstelsekunden voll. So lange dauert kaum ein Wimpernschlag.'], [/^(Beifahrer-Airbag|Kopf-Airbag)/, 'Wartet gefaltet hinter der Verkleidung, bis ein Fühler den Aufprall meldet.'],
  [/^Frontscheibe/, 'Springt, aber zerfällt nicht: Zwischen zwei Glasscheiben klebt eine zähe Folie.'], [/^Scheinwerferglas/, 'Zersplittert in den ersten Tausendstelsekunden.'], [/^Tank/, 'Liegt weit weg von der Front. So läuft kein Benzin aus.'], [/^Akku/, 'Liegt geschützt im Boden, weit weg von der Front.'], [/^Tür/, 'Bleibt zu, damit niemand hinausgeschleudert wird. Danach muss sie sich noch öffnen lassen.'], [/^Batterie|^12-Volt/, 'Wiegt so viel wie ein Kasten Wasser und drückt mit voller Wucht nach vorn.'], [/^Rad$|^Reifen vorn|^Felge vorn/, 'Stützt sich an der Mauer ab und wird gegen die Fahrgastzelle gedrückt.']];
const DL = z => `<dl id="blatt">${z.filter(q => q[1]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
export class Wrack {
  constructor(S) { this.S = S; this.A = S.auto; this.aus(); }
  aus() { Object.assign(this, { u: 0, soll: 0, faehrt: false, eb: 0, e: 0, teil: null, allein: false, spielt: false, zeit: ENDE, rolle: 0, rot: 0, warte: 0, blick: '', winkel: [214, 14], frei: 1 }); }
  an(c, scheibe) { this.aus(); this.A.bilanz(c, scheibe); this.heil = !this.A.o.weich && this.A.GRUPPEN.filter(g => g.schaden?.w > .4).length < 4; }
  get liste() { return this.eb ? this.A.TEILE : this.A.GRUPPEN; }
  get t() { return this.teil === null ? null : this.liste[this.teil]; }
  glieder(t) { return t.teile ? t.teile.map(n => this.A.TEILE[n]).filter(q => q.da && !q.fuge && q.name) : [t]; }
  get nrs() { return this.teil === null ? [] : this.glieder(this.t).map(q => q.nr); }
  // Am schlimmsten beschädigt zuerst, gleiche Teile nur einmal
  folge() { const l = this.liste.filter(t => t.name && !t.fuge && t.schaden && this.glieder(t).some(q => q.da)).sort((a, b) => b.schaden.w - a.schaden.w || a.nr - b.nr); return l.filter((t, i) => l.findIndex(q => kurz(q.name) === kurz(t.name)) === i); }
  fasse(n) { this.teil = n; this.spielt = false; this.frei = 1; this.blick = ''; if (n === null) this.allein = false; this.S.dreh.a = this.S.dreh.b = 0; this.S.dreh.z = 1; }
  naechstes() { if (this.soll < .05) this.zerlege(); const l = this.folge(), i = this.teil === null ? -1 : l.findIndex(t => kurz(t.name) === kurz(this.t.name)); this.fasse(l[(i + 1) % l.length].nr); }
  ebene(x) { if (x === this.eb) return; const t = this.t; this.eb = x; if (t) this.fasse(x ? this.glieder(t)[0].nr : t.gruppe); }
  spiel() { this.spielt = true; this.zeit = -.03; this.warte = .5; this.S.dreh.a = this.S.dreh.b = 0; this.S.dreh.z = 1; }
  zerlege() { this.soll = 1; this.faehrt = true; }
  // Eine Stufe hinauf; false: Das Wrack ist fertig angesehen
  zurueck() { if (this.spielt) this.spielt = false; else if (this.allein) this.allein = false; else if (this.teil !== null) this.fasse(null); else if (this.soll > .05) { this.soll = 0; this.faehrt = true; } else return false; return true; }
  satz(t) { return t.teile && t.g ? GRUPPE[t.g][1] : zweck(t)?.[0] || ''; }
  beim(t) { return BEIM.find(([r]) => r.test(t.name))?.[1] || this.satz(t); }
  inhalt() {
    const t = this.t; if (!t) return this.soll < .05 ? [this.heil ? 'Das Auto ist fast heil, die Puppe ausgebaut. Der harte Bug gab nicht nach, darum traf sie die ganze Wucht.' : 'Das Wrack rollt zurück, die Puppe ist ausgebaut. Je röter ein Teil, desto mehr hat es abbekommen.', 'Zerlegen'] : [`${this.eb ? this.A.TEILE.filter(q => q.da && q.name && !q.fuge).length + ' Einzelteile' : this.A.GRUPPEN.filter(g => g.name && this.glieder(g).length).length + ' Hauptteile'}. Tippe eins an! Je röter, desto stärker beschädigt.`, 'Teil für Teil'];
    const g = this.glieder(t), n = `<b class="teil">${t.name}</b>`, s = `<span class="${t.schaden.w > .2 ? 'schlimm' : 'heil'}">${t.schaden.s}</span>`; if (this.spielt) return [`${n}${this.beim(t)}`, 'Noch einmal'];
    const k = [[0, 1, 2].map(i => min(...g.map(q => q.kasten[0][i]))), [0, 1, 2].map(i => max(...g.map(q => q.kasten[1][i])))], d = g.length === 1 && daten(g[0].name); let kg = 0; for (const q of g) kg += daten(q.name)?.kg || 0;
    return [this.allein ? n + this.satz(t) + DL([['Schaden', s], ['Maße heil', masse(k)], ['Gewicht', kg && `<i>geschätzt:</i> ${gewicht(kg)}`], ['Besteht aus', g.length > 1 && g.length + ' Teilen'], ['Werkstoff', d && d.stoff], ['Genauer', d && d.genau]]) : `${n}<div class="daten">${s}${kg ? `<span>etwa ${gewicht(kg)}</span>` : ''}</div>${this.satz(t)}`, this.allein ? 'Nächstes Teil' : 'Genau untersuchen', this.allein ? '' : 'Nächstes Teil'];
  }
  takt(dt) {
    this.rolle = min(1, this.rolle + dt / 2.2); if (this.u !== this.soll) { const v = dt * (this.faehrt ? .3 : 2.5); this.u += max(-v, min(v, this.soll - this.u)); } else this.faehrt = false; this.e += (this.eb - this.e) * (1 - exp(-dt * 5)); if (abs(this.e - this.eb) < .002) this.e = this.eb; const r = this.teil === null && !this.spielt ? .75 : 0; this.rot += (r - this.rot) * (1 - exp(-dt * 5));
    if (this.spielt) { if (this.warte > 0) this.warte -= dt; else this.zeit = min(.15, this.zeit + dt / (this.zeit < 0 ? 8 : 34)); } else this.zeit = ENDE;
  }
  zer() { const N = this.nrs; return this.spielt ? { u: 0, ebene: this.e, nur: N, gold: N } : { u: this.u, ebene: this.e, zurueck: ROLL * glatt(this.rolle), nur: this.allein || this.teil !== null && this.frei < .004 ? N : null, allein: this.allein, gold: this.allein && !/scheibe$|fenster|glas/i.test(this.t.name) ? [] : N, rot: this.rot, ganz: true }; }
  kamera(c, F) {
    const A = this.A, hoch = F.h > F.w; let b0 = [99, 99, 99], b1 = [-99, -99, -99]; const mit = (p, r) => { for (let i = 0; i < 3; i++) { b0[i] = min(b0[i], p[i] - r[i]); b1[i] = max(b1[i], p[i] + r[i]); } };
    if (this.teil !== null) { const k = A.kasten(c, this.nrs); mit(k.min.toArray(), [0, 0, 0]); mit(k.max.toArray(), [0, 0, 0]); } else for (const t of A.TEILE) if (t.da && !t.fuge && !(A.los.has(t.nr) && this.u < .3)) mit(A.punkt(c, t, t.mitte), t.gr.map(v => v * .4));
    const g = b1.map((v, i) => v - b0[i]), m = b1.map((v, i) => (v + b0[i]) / 2), nah = this.teil !== null && !this.spielt, pad = this.spielt ? 2.1 : this.teil !== null && !this.allein ? 1.9 : 1.16, mi = this.spielt ? .95 : this.teil !== null && !this.allein ? .7 : .03;
    const weit = (a, b) => [max(mi, (abs(cos(a * G)) * g[0] + abs(sin(a * G)) * g[2]) * pad), max(mi * .6, (cos(b * G) * g[1] + sin(b * G) * (abs(sin(a * G)) * g[0] + abs(cos(a * G)) * g[2])) * pad)], q = this.eb + '_' + this.teil + this.allein;
    if (nah && this.blick !== q && this.u === this.soll && this.e === this.eb) { this.blick = q; [this.winkel, this.frei] = this.S.sicht(m, weit, this.nrs, this.allein ? [[214, 34], [326, 34], [250, 34], [290, 34], [214, 58], [326, 58], [214, 10], [326, 10]] : [[214, 14], [326, 14], [250, 14], [214, 42], [326, 42], [250, 42], [290, 30], [178, 30]]); }
    const [a, b] = this.spielt ? [m[2] > .3 ? 332 : 206, 14] : nah ? this.winkel : [214, 14], [w, h] = weit(a, b);
    return { m, w, h, a, b, k: this.spielt ? 5 : 3.2 };
  }
}
