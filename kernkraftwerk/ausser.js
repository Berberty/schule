// „Außer Kontrolle“: Rechnung und Texte, ohne Grafik (test/ausser.mjs). Störungen lassen sich mischen. Grenzen und Schadensort würfelt jeder Lauf neu, noch nicht Gesehenes kommt zuerst.
// Zeitraffer und Aufheizen sind gewählt, die Grenzen folgen der Literatur (README). Wer rettet, entscheidet über den Ausgang: früh genug heißt unbeschädigt
import { schritt as kette, soll, KRIT, ZIEL } from './physik.js';
const { min, max, exp } = Math, klemm = (x, a = 0, b = 1) => max(a, min(b, x));
export const VOLL = 3.2, OBEN = .45, UNTEN = -1.7, SCHMELZ = 2850, NORMAL = 330, BEGINN = 2.4;
export const STOERUNG = { strom: ['Strom weg', 'alle Pumpen stehen'], ventil: ['Ventil klemmt', 'es bleibt offen'], rohr: ['Rohr reißt', 'Wasser läuft aus'], stab: ['Zu viel Leistung', 'du ziehst die Stäbe'] };
export const TAKT = { rohr: 2, ventil: 10, strom: 10, stab: 1 / 60 };                // Minuten je gezeigter Sekunde
const LEER = { rohr: 5, ventil: 13, strom: 16 };                                    // Sekunden, bis die Stäbe ganz trocken stehen
export const SCHADEN = {
  film: { name: 'Brennstäbe aufgeplatzt', satz: 'Zu viel! Dampf hüllt die heißesten Stäbe ein. Ihre Hüllen glühen auf und platzen.', was: 'Bei zu viel Leistung bildet sich um die Stäbe eine Haut aus Dampf. Dampf kühlt viel schlechter als Wasser.', folge: 'Radioaktive Stoffe gelangen ins Kühlwasser. Eine Atomexplosion gibt das nicht: Wo Dampf statt Wasser ist, werden die Neutronen kaum gebremst, und die Kette wird schwächer.', schutz: 'Messfühler lösen die Schnellabschaltung aus, lange bevor etwas platzt. Die Regelstäbe fallen dann von selbst nach unten.' },
  geborsten: { name: 'Brennstäbe zerbrochen', satz: 'Kaltes Wasser trifft auf spröde, glühende Stäbe. Sie zerspringen, die Tabletten fallen heraus.', was: 'Über 1200 Grad verbindet sich die Metallhülle mit dem Sauerstoff aus dem Dampf. Sie wird spröde wie Glas und zerbricht beim Abschrecken.', folge: 'Der Kern ist ein Trümmerhaufen, aber er schmilzt nicht. Der Reaktor läuft nie wieder.', schutz: 'Die Notkühlung muss früher kommen, am besten von selbst. Darum gibt es sie in jedem Kraftwerk mehrfach.' },
  brand: { name: 'Wasserstoff verbrannt', satz: 'Der Wasserstoff entzündet sich! Eine Flamme rast durch die Kuppel. Die dicke Hülle hält.', was: 'Die heißen Hüllen rissen Wasser auseinander: Den Sauerstoff behielt das Metall, der Wasserstoff stieg auf. Dann genügte ein Funke.', folge: 'So war es 1979 in Harrisburg in den USA, und die Hülle hielt. In Fukushima zerriss der Wasserstoff drei Gebäude.', schutz: 'Kästen mit Platin wandeln den Wasserstoff ohne Flamme wieder in Wasser um. Dazu gehört eine dichte Hülle aus Stahl und Beton.' },
  teil: { name: 'Halbe Kernschmelze', satz: 'Gerade noch! Das Wasser stoppt die Schmelze. Sie erstarrt im Behälter, der Boden hält.', was: 'Die Kette war längst aus. Aber die Nachwärme heizte weiter, bis bei 2850 Grad sogar die Tabletten schmolzen.', folge: 'So endete 1979 der Unfall von Harrisburg: Etwa die Hälfte des Kerns schmolz, Wasser rettete den Behälter. Das Aufräumen dauerte viele Jahre.', schutz: 'Dort klemmte ein Ventil, und die Leute verstanden die Anzeigen falsch. Sie schalteten die Notkühlung sogar ab. Darum zählen klare Anzeigen und viel Übung.' },
  durch: { name: 'Schmelze durch den Boden', satz: 'Die Schmelze hat sich durch den dicken Stahlboden gefressen und fließt auf den Beton.', was: 'Niemand kühlte. Uran, Hüllen und Stahl schmolzen zu einem glühenden Brei, der den Boden des Behälters aufweichte.', folge: 'Der Brei zersetzt den Beton und macht neue Gase. Jetzt hält nur noch die äußere Hülle die radioaktiven Stoffe zurück.', schutz: 'Manche neuen Reaktoren haben unter dem Behälter eine Wanne. Darin verteilt sich die Schmelze flach, wird gekühlt und erstarrt.' },
  strahl: { name: 'Boden unter Druck gerissen', satz: 'Der Boden reißt! Im Behälter war noch hoher Druck, er spritzt die Schmelze heraus.', was: 'Beim Stromausfall bleibt das Wasser unter hohem Druck. Der aufgeweichte Boden konnte ihn nicht mehr halten.', folge: 'Die Schmelze sprüht durch den Raum und heizt ihn schlagartig auf. Das ist gefährlicher als ruhiges Ausfließen.', schutz: 'Vorher den Druck ablassen: Dafür gibt es eigene Ventile. Und Notstrom, der nicht an einer einzigen Stelle ausfallen kann.' },
};
export const GERETTET = {
  strom: { kurz: 'Notstrom', satz: 'Nach Sekunden springen Dieselmotoren an. Sie treiben die Notpumpen, das Wasser bleibt.', text: 'Fällt der Strom aus, starten von selbst Dieselmotoren. Es gibt mehrere, in getrennten Gebäuden. In Fukushima standen sie so tief, dass eine Welle fast alle auf einmal überflutete.' },
  strom2: { kurz: 'Zweiter Diesel', satz: 'Der erste Dieselmotor springt nicht an. Aber der zweite läuft und treibt die Notpumpen.', text: 'Technik kann versagen. Darum gibt es jedes wichtige Gerät mehrfach, und eines allein genügt zum Kühlen. Fachleute nennen das Redundanz.' },
  ventil: { kurz: 'Zweites Ventil', satz: 'Ein zweites Ventil schließt dahinter. Notpumpen füllen das fehlende Wasser nach.', text: 'Hinter dem ersten Ventil sitzt ein zweites. Eine Anzeige meldet, ob das erste wirklich zu ist. In Harrisburg fehlte genau diese Anzeige.' },
  rohr: { kurz: 'Druckspeicher', satz: 'Der Druck fällt, da drücken Speicher sofort Wasser hinein. Ganz ohne Strom und Pumpe!', text: 'In großen Kesseln steht Wasser unter Gasdruck bereit. Fällt der Druck im Reaktor, strömt es von selbst hinein. Danach übernehmen die Notpumpen. Im Wasser ist Bor, das Neutronen schluckt.' },
  stab: { kurz: 'Schnellabschaltung', satz: 'Halt! Messfühler melden zu viel Leistung. Alle Regelstäbe fallen hinein, die Kette ist aus.', text: 'Die Regelstäbe hängen an Elektromagneten. Bei zu viel Leistung wird der Strom abgeschaltet, und die Stäbe fallen durch ihr Gewicht. Das klappt auch bei Stromausfall.' },
};
export const HAND = T => T < 700 ? ['Gerettet', 'Du hast früh gekühlt. Den Stäben ist nichts passiert.'] : ['Gerade noch gerettet', 'Viel länger hätte es nicht dauern dürfen. Bei etwa 1200 Grad platzen die Hüllen.'];
export class Lauf {
  constructor(fehler, schutz, gesehen = new Set(), zufall = Math.random) {
    const z = (a, b) => a + (b - a) * zufall(); Object.assign(this, { fehler, schutz, gesehen, zufall, t: 0, P: 1, h: ZIEL, y: VOLL, T: NORMAL, hoechst: NORMAL, h2: 0, schmelz: 0, boden: 0, glut: 0, platz: 0, wasser: null, auto: [], schaden: null, hand: false, aus: 0, uhr: 0 });
    this.grenze = { film: z(1.17, 1.36), huelle: z(1120, 1280), boden: z(5, 8) }; this.ort = z(-.75, .75); this.kuehl = fehler.strom || fehler.ventil || fehler.rohr; this.leer = min(...Object.keys(LEER).filter(k => fehler[k]).map(k => LEER[k]), 99) * z(.9, 1.1); this.takt = this.kuehl ? min(...Object.keys(LEER).filter(k => fehler[k]).map(k => TAKT[k])) : TAKT.stab; this.zweiter = zufall() < .5; this.seite = zufall() < .5 ? -1 : 1;
  }
  waehle(...k) { const neu = k.filter(x => !this.gesehen.has(x)), l = neu.length ? neu : k; return l[min(l.length - 1, this.zufall() * l.length | 0)]; }
  get los() { return this.t > BEGINN; }
  get fertig() { return !!this.schaden || this.hand || this.auto.length > 0; }
  get frei() { return klemm((OBEN - this.y) / (OBEN - UNTEN)); }                       // Anteil der Stäbe über dem Wasser
  rette() {                                                                       // der Mensch greift ein
    if (!this.los || this.fertig) return; this.wasser = 'hand'; this.scram = true; if (this.schmelz > .04) this.schaden = 'teil'; else if (this.T > this.grenze.huelle) this.schaden = this.h2 > .25 ? this.waehle('geborsten', 'brand') : 'geborsten'; else this.hand = true; this.beiT = this.hoechst;
  }
  schritt(dt) {
    this.t += dt; const f = this.fehler, tot = this.t - BEGINN; if (this.fertig) this.aus += dt; else if (tot > 0) this.uhr += dt * this.takt;
    // Kettenreaktion: ohne Notaus bleibt der Stab, wo er ist. Ohne Wasser bremst nichts die Neutronen, die Kette stirbt aus
    if (tot > 0 && this.kuehl && !f.stab) this.scram = true; if (this.scram) this.h = max(0, this.h - dt * 1.5); const fehlt = klemm((1.2 - this.y) / 1.2), dampf = this.schaden === 'film' ? klemm(this.aus / 2) * .55 : 0;
    const h = max(0, this.h - fehlt * .9 - dampf * .55); this.P = kette(this.P, h, dt); if (this.scram) this.P *= exp(-dt * 2.2); const P = max(this.P, .06), nach = P > .07 ? 1 + 1.2 * klemm(P) : 1;
    if (this.schutz && tot > 0) { if (f.stab && this.P > 1.1 && !this.auto.includes('stab')) { this.auto.push('stab'); this.scram = true; } if (tot > 1.3 && this.kuehl && !this.wasser) { for (const k in LEER) if (f[k]) this.auto.push(k === 'strom' && this.zweiter ? 'strom2' : k); this.wasser = 'auto'; this.scram = true; } }
    if (!f.stab && !this.kuehl) return;
    if (this.wasser && this.kuehl) this.y = min(VOLL, this.y + dt * (this.y < OBEN ? 1.05 : 1.5) * klemm(this.aus / .8)); else if (tot > 0 && this.kuehl) { const weg = (VOLL - UNTEN + .3) / this.leer; this.y = max(-2.7, this.y - dt * weg * nach); }
    const frei = this.frei; if (frei > 0 && !(this.wasser && frei < .25)) { const bremse = this.T > 2300 ? .62 : 1, brennt = this.T > 1200 && this.T < 2400 ? 1.35 : 1; this.T += dt * (70 + 125 * frei) * bremse * brennt * nach * (this.wasser ? .15 : 1); } else if (this.schaden !== 'film') this.T += (NORMAL - (this.wasser ? 200 : 0) - this.T) * (1 - exp(-dt * .9));
    if (this.schaden === 'film') this.T += ((this.aus < 2.5 ? 1500 : 600) - this.T) * (1 - exp(-dt * 1.4)); this.T = min(this.T, 3000); this.hoechst = max(this.hoechst, this.T); this.glut = klemm((this.T - 620) / 1300);
    if (this.T > 1000 && !this.wasser && this.kuehl) this.h2 = min(1, this.h2 + dt * .11); if (this.T > this.grenze.huelle) this.platz = min(1, this.platz + dt * .5);
    if (this.T >= SCHMELZ && !this.wasser) this.schmelz = min(1, this.schmelz + dt * .11); if (this.schmelz > .35 && !this.wasser) this.boden += dt;
    if (this.fertig) return; if (!this.kuehl || this.y > OBEN) if (f.stab && this.P > this.grenze.film) { this.schaden = 'film'; this.beiT = 0; }
    if (this.boden > this.grenze.boden) this.schaden = f.strom && !f.ventil && !f.rohr ? 'strahl' : 'durch';
  }
  text() {
    if (this.schaden) return SCHADEN[this.schaden].satz; if (this.auto.length) return GERETTET[this.auto[0]].satz; if (this.hand) return this.kuehl ? 'Das Wasser steigt, die Stäbe kühlen ab. Alle Hüllen sind dicht geblieben.' : 'Die Stäbe sind drin, die Kettenreaktion ist aus. Alle Hüllen sind dicht geblieben.';
    const f = this.fehler; if (!this.los) return 'Der Reaktor läuft mit voller Leistung. Gleich geht etwas schief.'; if (!this.kuehl) return this.P > 1.05 ? 'Mehr Leistung als erlaubt! Ab wann platzen die Hüllen?' : this.schutz ? 'Zieh die Regelstäbe weiter heraus. Die Schnellabschaltung passt auf.' : 'Die Schnellabschaltung ist defekt. Zieh die Regelstäbe weiter heraus!';
    if (this.boden > .5) return 'Die Schmelze sammelt sich am Boden. Der Stahl beginnt zu glühen.'; if (this.schmelz > 0) return 'Bei 2850 Grad schmelzen sogar die Tabletten. Glühende Tropfen fallen nach unten.'; if (this.T > this.grenze.huelle) return 'Die Hüllen platzen. Heißes Metall und Dampf machen Wasserstoff: die grünen Punkte.'; if (this.frei > .15) return 'Die Stäbe stehen trocken und glühen. Wie lange wartest du noch?';
    if (this.y < 2.1 || this.uhr > this.takt * 2.5) return f.stab ? 'Das Wasser sinkt. Ohne Wasser werden Neutronen nicht gebremst: Die Kette stirbt von selbst.' : 'Die Kette ist aus. Trotzdem heizt die Nachwärme weiter, und das Wasser wird weniger.';
    return f.rohr ? 'Ein Rohr ist gerissen! Wasser und Dampf schießen heraus.' : f.ventil ? 'Das Ventil oben geht nicht mehr zu. Das Kühlwasser entweicht als Dampf.' : 'Der Strom ist weg, alle Pumpen stehen. Auch der Notstrom fällt aus.';
  }
}
void soll; void KRIT;
