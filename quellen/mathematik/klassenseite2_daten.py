"""Inhalte der Mathe-Klassenseiten: Kopf, Kapitel (Alltagsbild, Frage, Stichworte, Experimente), Zusätze.
Jede Frage ist gegen die Folien des Kapitels geprüft (Fundstelle im Kommentar).
Bilder: SVG 96 x 96, Striche in currentColor, das Wesentliche in var(--acc), höchstens ein Punkt in Gelb."""

PI = '<span class="ks-kl">π</span>'

def wuerfel(x, y, w, dreh):
    g = '<g transform="rotate(%g %g %g)"><rect x="%g" y="%g" width="%g" height="%g" rx="7" fill="#0d1630" stroke="currentColor" stroke-width="3.5"/>' % (dreh, x + w / 2, y + w / 2, x, y, w, w)
    for cx in (x + w * .3, x + w * .7):
        for cy in (y + w * .24, y + w * .5, y + w * .76):
            g += '<circle cx="%.1f" cy="%.1f" r="3.2" fill="var(--acc)"/>' % (cx, cy)
    return g + '</g>'

BILD = {
    'handy': ('Ein Handy und zwei Tarife A und B',
              '<rect x="10" y="12" width="40" height="72" rx="8" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M24 20h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><text x="30" y="60" text-anchor="middle" style="font:700 30px var(--f-body);fill:var(--acc)">€</text>'
              '<rect x="58" y="18" width="30" height="24" rx="6" fill="none" stroke="var(--acc)" stroke-width="3.5"/><text x="73" y="36" text-anchor="middle" style="font:700 17px var(--f-display);fill:var(--acc)">A</text>'
              '<rect x="58" y="52" width="30" height="24" rx="6" fill="none" stroke="currentColor" stroke-width="3.5"/><text x="73" y="70" text-anchor="middle" style="font:700 17px var(--f-display);fill:currentColor">B</text>'),
    'fahrrad': ('Ein Fahrrad',
                '<circle cx="23" cy="62" r="16" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="73" cy="62" r="16" fill="none" stroke="currentColor" stroke-width="3.5"/>'
                '<path d="M23 62L40 36H62L49 62H23M49 62L40 36M62 36L73 62" fill="none" stroke="var(--acc)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'
                '<path d="M40 36L38 27M32 27H45M62 36L60 24H69" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49" cy="62" r="3.5" fill="#ffc52e"/>'),
    'schloss': ('Ein Zahlenschloss mit drei Rädern',
                '<path d="M30 44V31a18 18 0 0 1 36 0V44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="14" y="44" width="68" height="44" rx="9" fill="#0d1630" stroke="currentColor" stroke-width="3.5"/>'
                + ''.join('<rect x="%d" y="54" width="16" height="24" rx="4" fill="none" stroke="var(--acc)" stroke-width="3"/><text x="%d" y="72" text-anchor="middle" style="font:700 16px var(--f-display);fill:currentColor">%s</text>' % (x, x + 8, z) for x, z in ((22, '3'), (40, '7'), (58, '0')))),
    'wuerfel': ('Zwei Würfel, beide zeigen die Sechs', wuerfel(8, 44, 40, -8) + wuerfel(48, 12, 40, 9)),
    'tonne': ('Eine Regentonne im Regen',
              '<path d="M34 8Q38 15 34 18Q30 15 34 8zM52 2Q56 9 52 12Q48 9 52 2zM66 10Q70 17 66 20Q62 17 66 10z" fill="currentColor"/>'
              '<path d="M20 38V80A28 8 0 0 0 76 80V38" fill="none" stroke="currentColor" stroke-width="3.5"/><ellipse cx="48" cy="38" rx="28" ry="8" fill="var(--acc)" fill-opacity=".35" stroke="currentColor" stroke-width="3.5"/>'
              '<path d="M20 52A28 8 0 0 0 76 52M20 68A28 8 0 0 0 76 68" fill="none" stroke="var(--acc)" stroke-width="4"/>'),
}


C, A, D = 'stroke="currentColor"', 'stroke="var(--acc)"', '#0d1630'
def T(x, y, t, px, farbe='var(--acc)', f='var(--f-display)'):
    return '<text x="%g" y="%g" text-anchor="middle" style="font:700 %dpx %s;fill:%s">%s</text>' % (x, y, px, f, farbe, t)
BILD.update({
    'geld': ('Ein Geldschein und eine Münze',
             '<rect x="8" y="20" width="62" height="38" rx="5" fill="none" %s stroke-width="3.5"/>' % C + T(39, 48, '€', 26, 'var(--acc)', 'var(--f-body)') + '<circle cx="70" cy="68" r="17" fill="%s" %s stroke-width="3.5"/>' % (D, A) + T(70, 74, '1', 18, 'currentColor')),
    'formen': ('Ein Ball und ein Karton',
               '<circle cx="28" cy="64" r="20" fill="none" %s stroke-width="3.5"/><path d="M10 58Q28 72 46 58" fill="none" %s stroke-width="3"/>' % (C, A)
               + '<path d="M52 36H80V66H52ZM52 36L62 24H90L80 36M90 24V54L80 66" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/>' % C),
    'uhr': ('Eine Uhr mit Zeigern',
            '<circle cx="48" cy="50" r="35" fill="none" %s stroke-width="3.5"/><path d="M48 19v7M48 74v7M17 50h7M72 50h7" %s stroke-width="3" stroke-linecap="round"/>' % (C, C)
            + '<path d="M48 50V30" %s stroke-width="4.5" stroke-linecap="round"/><path d="M48 50L66 61" %s stroke-width="4.5" stroke-linecap="round"/><circle cx="48" cy="50" r="3.5" fill="#ffc52e"/>' % (C, A)),
    'fussball': ('Ein Fußball',
                 '<circle cx="48" cy="50" r="33" fill="none" %s stroke-width="3.5"/><path d="M48 36L61 46L56 61H40L35 46Z" fill="var(--acc)" fill-opacity=".35" %s stroke-width="3" stroke-linejoin="round"/>' % (C, A)
                 + '<path d="M48 36V17M61 46L79 40M56 61L67 77M40 61L29 77M35 46L17 40" %s stroke-width="2.5" stroke-linecap="round"/>' % C),
    'ballwurf': ('Ein Ball, der senkrecht nach oben fliegt',
                 '<path d="M12 88H84" %s stroke-width="3.5" stroke-linecap="round"/><path d="M48 86V56" %s stroke-width="3" stroke-dasharray="5 5"/><path d="M40 58L48 48L56 58" fill="none" %s stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' % (C, C, C)
                 + '<circle cx="48" cy="26" r="15" fill="var(--acc)" fill-opacity=".3" %s stroke-width="3.5"/>' % A),
    'bus': ('Ein Bus',
            '<rect x="8" y="24" width="80" height="44" rx="9" fill="none" %s stroke-width="3.5"/>' % C + ''.join('<rect x="%d" y="33" width="16" height="15" rx="3" fill="none" %s stroke-width="3"/>' % (x, A) for x in (16, 40, 64))
            + ''.join('<circle cx="%d" cy="70" r="8" fill="%s" %s stroke-width="3.5"/>' % (x, D, C) for x in (28, 68))),
    'thermo': ('Ein Thermometer',
               '<path d="M41 16a7 7 0 0 1 14 0V56a15 15 0 1 1-14 0Z" fill="none" %s stroke-width="3.5"/><circle cx="48" cy="69" r="8" fill="var(--acc)"/><path d="M48 66V44" %s stroke-width="5" stroke-linecap="round"/>' % (C, A)
               + '<path d="M63 22h9M63 34h9M63 46h9" %s stroke-width="2.5" stroke-linecap="round"/>' % C),
    'papier': ('Ein Blatt Papier mit Faltlinie',
               '<path d="M20 12H62L76 26V84H20Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><path d="M62 12V26H76" fill="none" %s stroke-width="2.5" stroke-linejoin="round"/><path d="M20 50H76" %s stroke-width="3.5" stroke-dasharray="6 5"/>' % (C, C, A)),
    'zaun': ('Ein Gartenzaun',
             ''.join('<path d="M%d 86V36l8-11l8 11V86" fill="none" %s stroke-width="3" stroke-linejoin="round"/>' % (x, C) for x in (10, 30, 50, 70)) + '<path d="M6 52H90M6 72H90" %s stroke-width="4" stroke-linecap="round"/>' % A),
    'aquarium': ('Ein Aquarium mit einem Fisch',
                 '<rect x="10" y="22" width="76" height="58" rx="4" fill="none" %s stroke-width="3.5"/><path d="M10 34H86" %s stroke-width="3"/>' % (C, A)
                 + '<ellipse cx="42" cy="58" rx="15" ry="9" fill="var(--acc)" fill-opacity=".3" %s stroke-width="3"/><path d="M57 58l11-8v16Z" fill="none" %s stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="56" r="2" fill="currentColor"/><circle cx="72" cy="44" r="2.5" fill="none" %s stroke-width="1.8"/>' % (A, A, C)),
    'preisschild': ('Ein Preisschild mit Prozentzeichen',
                    '<path d="M12 50L44 16H82V56L50 86Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><circle cx="69" cy="29" r="5" fill="none" %s stroke-width="3"/>' % (C, C) + T(45, 62, '%', 26, 'var(--acc)', 'var(--f-body)')),
    'streichholz': ('Drei Quadrate aus Streichhölzern',
                    '<path d="M15 34H33M39 34H57M63 34H81M15 62H33M39 62H57M63 62H81M12 37V59M36 37V59M60 37V59M84 37V59" %s stroke-width="3.5" stroke-linecap="round"/>' % C
                    + ''.join('<circle cx="%d" cy="%d" r="3.4" fill="var(--acc)"/>' % xy for xy in ((15, 34), (39, 34), (63, 34), (15, 62), (39, 62), (63, 62), (12, 37), (36, 37), (60, 37), (84, 37)))),
    'haltestelle': ('Ein Haltestellenschild',
                    '<path d="M48 90V46M34 90H62" %s stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="28" r="21" fill="%s" %s stroke-width="4"/>' % (C, D, A) + T(48, 37, 'H', 26)),
    'baum': ('Ein Baum mit Schatten in der Sonne',
             '<path d="M8 84H90" %s stroke-width="3.5" stroke-linecap="round"/><path d="M34 84V58" %s stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="38" r="22" fill="var(--acc)" fill-opacity=".25" %s stroke-width="3.5"/>' % (C, C, A)
             + '<path d="M40 90H84" %s stroke-width="3" stroke-dasharray="5 5"/><circle cx="78" cy="18" r="7" fill="#ffc52e"/>' % C),
    'leiter': ('Eine Leiter an einer Wand',
               '<path d="M72 8V88M10 88H88" fill="none" %s stroke-width="3.5" stroke-linecap="round"/><path d="M22 88L60 18M34 88L70 24" %s stroke-width="3.5" stroke-linecap="round"/>' % (C, A)
               + '<path d="M31.5 70L43 71.5M41 52L52 55M50.5 34L61 38.5" %s stroke-width="2.5" stroke-linecap="round"/>' % C),
    'bakterien': ('Eine Schale mit Bakterien',
                  '<circle cx="48" cy="50" r="36" fill="none" %s stroke-width="3.5"/><circle cx="48" cy="50" r="29" fill="none" %s stroke-width="1.5" opacity=".5"/>' % (C, C)
                  + ''.join('<circle cx="%d" cy="%d" r="4.2" fill="var(--acc)"/>' % xy for xy in ((36, 40), (45, 35), (59, 43), (52, 58), (38, 61), (64, 60), (47, 48), (60, 32), (33, 52)))),
    'tueren': ('Drei Türen',
               ''.join('<rect x="%d" y="18" width="24" height="64" rx="3" fill="none" %s stroke-width="3.5"/><circle cx="%d" cy="52" r="2.4" fill="%s"/>' % (x, (A if i == 2 else C), x + 18, ('var(--acc)' if i == 2 else 'currentColor')) for i, x in enumerate((8, 36, 64)))
               + T(48, 44, '?', 22, '#ffc52e')),
    'rad': ('Ein Rad mit Ventil',
            '<circle cx="48" cy="50" r="35" fill="none" %s stroke-width="3.5"/><circle cx="48" cy="50" r="28" fill="none" %s stroke-width="1.5" opacity=".5"/><path d="M48 50L48 22M48 50L24 64M48 50L72 64" %s stroke-width="2" opacity=".6"/>' % (C, C, C)
            + '<circle cx="48" cy="50" r="4" fill="currentColor"/><path d="M69.4 32L62 38" %s stroke-width="5.5" stroke-linecap="round"/><circle cx="61" cy="39" r="3" fill="#ffc52e"/>' % A),
    'eis': ('Eine Eistüte mit einer Kugel Eis',
            '<path d="M30 44L48 90L66 44Z" fill="var(--acc)" fill-opacity=".2" %s stroke-width="3.5" stroke-linejoin="round"/><path d="M39 56L52 78M57 56L44 78" %s stroke-width="2" opacity=".7"/>' % (A, A)
            + '<path d="M27 44a21 21 0 0 1 42 0Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/>' % C),
    'tablette': ('Eine Packung Tabletten',
                 '<rect x="10" y="18" width="76" height="60" rx="9" fill="none" %s stroke-width="3.5"/>' % C
                 + ''.join('<circle cx="%d" cy="%d" r="8.5" fill="var(--acc)" fill-opacity="%s" %s stroke-width="3"/>' % (x, y, ('.45' if (x, y) != (68, 60) else '0'), A) for y in (37, 60) for x in (28, 48, 68))),
    'stapel': ('Ein Stapel bedruckter Blätter',
               '<path d="M18 32L58 22L80 34L40 44Z" fill="var(--acc)" fill-opacity=".3" %s stroke-width="3.5" stroke-linejoin="round"/>' % A
               + '<path d="M18 32V42L40 54L80 44V34M18 46V56L40 68L80 58V48M18 60V70L40 82L80 72V62" fill="none" %s stroke-width="3" stroke-linejoin="round"/>' % C),
    'test': ('Ein Teströhrchen mit positivem Ergebnis',
             '<path d="M36 46V66a10 10 0 0 0 20 0V46Z" fill="var(--acc)" fill-opacity=".45"/><path d="M36 12V66a10 10 0 0 0 20 0V12M30 12H62" fill="none" %s stroke-width="3.5" stroke-linecap="round"/>' % C
             + '<path d="M70 32h16M78 24v16" %s stroke-width="4.5" stroke-linecap="round"/>' % A),
    'rampe': ('Eine Kugel auf einer Rampe',
              '<path d="M8 44V84H88Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><circle cx="39" cy="47" r="11" fill="var(--acc)" fill-opacity=".3" %s stroke-width="3.5"/>' % (C, A)
              + '<path d="M58 54L76 63M76 63l-9-1M76 63l-4-8" fill="none" %s stroke-width="3" stroke-linecap="round"/>' % A),
    'lautsprecher': ('Ein Lautsprecher mit Schallwellen',
                     '<path d="M12 40H28L46 24V74L28 58H12Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><path d="M57 38a15 15 0 0 1 0 22M66 28a28 28 0 0 1 0 42" fill="none" %s stroke-width="3.5" stroke-linecap="round"/>' % (C, A)),
    'solar': ('Ein Solarmodul in der Sonne',
              '<path d="M10 82L28 44H86L68 82Z" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><path d="M47 44L29 82M67 44L49 82M19 63H77" %s stroke-width="2.5"/><circle cx="72" cy="20" r="9" fill="#ffc52e"/>' % (C, A)),
    'becken': ('Ein Becken, in das Wasser fließt',
               '<rect x="13" y="58" width="70" height="25" fill="var(--acc)" fill-opacity=".35"/><path d="M10 40V80a4 4 0 0 0 4 4H82a4 4 0 0 0 4-4V40" fill="none" %s stroke-width="3.5" stroke-linecap="round"/><path d="M13 58H83" %s stroke-width="3"/>' % (C, A)
               + '<path d="M4 14H34V26" fill="none" %s stroke-width="6" stroke-linejoin="round"/><path d="M34 34Q38 41 34 45Q30 41 34 34Z" fill="var(--acc)"/>' % C),
    'bogen': ('Ein Testbogen zum Ankreuzen',
              '<rect x="18" y="10" width="60" height="76" rx="4" fill="none" %s stroke-width="3.5"/>' % C
              + ''.join('<rect x="27" y="%d" width="11" height="11" rx="2" fill="none" %s stroke-width="2.5"/><path d="M46 %dH69" %s stroke-width="2.5" stroke-linecap="round"/>' % (y, A, y + 6, C) for y in (22, 42, 62))
              + '<path d="M29 27l3 4l6-8" fill="none" %s stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' % A),
    'lampe': ('Eine Lampe, ein Stab und sein Schatten',
              '<path d="M8 84H90" %s stroke-width="3.5" stroke-linecap="round"/><path d="M26 4V14" %s stroke-width="3"/><path d="M13 29L26 14L39 29Z" fill="var(--acc)" fill-opacity=".3" %s stroke-width="3.5" stroke-linejoin="round"/>' % (C, C, A)
              + '<path d="M26 29L72 84" %s stroke-width="2" stroke-dasharray="5 5"/><path d="M50 84V58" %s stroke-width="5" stroke-linecap="round"/><path d="M50 90H72" %s stroke-width="4.5" stroke-linecap="round"/>' % (C, C, A)),
    'schachtel': ('Eine offene Schachtel',
                  '<path d="M16 46H60V84H16ZM60 46L82 32V70L60 84" fill="none" %s stroke-width="3.5" stroke-linejoin="round"/><path d="M16 46L38 32H82L60 46Z" fill="var(--acc)" fill-opacity=".2" %s stroke-width="3.5" stroke-linejoin="round"/>' % (C, A)),
})

def kap(name, bild, frage, klein, ex):
    alt, pic = BILD[bild]
    return {'name': name, 'alt': alt, 'pic': pic, 'frage': frage, 'klein': klein, 'ex': ex}

def klasse(zahl, lead, kapitel, nexp=0, nwg=0, eye=None):
    stem = 'mathe-' + zahl.replace('/', '-')
    return stem, {'eye': eye or 'Gymnasium · Jahrgangsstufe ' + zahl, 'zahl': zahl, 'lead': lead, 'kap': kapitel,
                  'exp': {'href': 'experimente-%s.html' % stem, 'n': nexp} if nexp else None,
                  'wg': {'href': 'vertiefung-%s.html' % stem, 'n': nwg} if nwg else None}

# Hinter jeder Frage steht die Fundstelle: S = Station, F = Folie des Lernpfads, oder das Experiment des Kapitels.
DATEN = dict([
    klasse('1/2', 'Zählen, bündeln, messen, ordnen: die Ideen, auf denen alle Mathematik steht.', [
        kap('Zahlen und Operationen', 'geld', 'Drei Hefte für je 2&nbsp;€: Was kosten sie zusammen?', 'Zahlen bis 100, plus und minus, mal und geteilt', []),  # S7 F4
        kap('Raum und Form', 'formen', 'Ball, Dose, Karton: Welcher Gegenstand hat welche Form?', 'Lage, Flächen und Körper, Symmetrie', []),  # S9 F4
        kap('Größen und Messen', 'uhr', 'Der große Zeiger läuft einmal ganz herum. Wie viele Minuten sind das?', 'Längen, Geld, Zeit', []),  # S14 F4
        kap('Daten und Zufall', 'fussball', 'Fußball, Schwimmen, Turnen oder Tanzen: Was ist der Lieblingssport der Klasse?', 'Daten, Zufall', []),  # S15 F1 bis F3
    ], eye='Grundschule · Jahrgangsstufen 1 und 2'),
    klasse('3/4', 'Große Zahlen, schriftliches Rechnen, Netze, Maßstab und neue Einheiten.', [
        kap('Zahlen und Operationen', 'geld', 'Ausflug ins Museum: 24 Kinder, 6&nbsp;€ Eintritt, 180&nbsp;€ für den Bus. Was kostet er?', 'Zahlen bis zur Million, schriftliches Rechnen, Sachaufgaben', []),  # S7 F1
        kap('Raum und Form', 'wuerfel', 'Beim Spielwürfel ergeben gegenüberliegende Seiten zusammen 7. Was liegt nach dem Kippen oben?', 'Maßstab, Quader und Netze, Rauminhalt', []),  # S8 F4
        kap('Größen und Messen', 'uhr', 'Der Nachtzug fährt um 22:40&nbsp;Uhr ab und kommt um 1:15&nbsp;Uhr an. Wie lange dauert die Fahrt?', 'Längen, Gewichte, Hohlmaße, Zeit', []),  # S14 F2
        kap('Daten und Zufall', 'bus', 'Spätestens um 8:00&nbsp;Uhr in Neustadt: Welcher Bus lässt dich am längsten schlafen?', 'Tabellen, Diagramme, Gewinnchancen', []),  # S15 F2
    ], eye='Grundschule · Jahrgangsstufen 3 und 4'),
    klasse('5', 'Unter der Null geht es weiter; dazu Koordinaten, Primzahlen, Potenzen, Einheiten und Flächen.', [
        kap('Ganze Zahlen: plus und minus', 'thermo', 'Das Thermometer zeigt −7&nbsp;°C. Wo begegnen dir Zahlen unter null?', 'Große Zahlen, negative Zahlen, Gleichungen', [['eis', 'Kälter als Eis'], ['reis', 'Reis zählen, ohne zu zählen']]),  # S3 F1, F2
        kap('Figuren und Lage', 'uhr', 'Um welchen Winkel dreht sich der große Zeiger einer Uhr in 20&nbsp;Minuten?', 'Koordinatensystem, Kreis, Winkel, Vierecke', [['zeiger', 'Der Zeiger als Winkelmesser']]),  # S8 F4
        kap('Mal, geteilt, Potenzen', 'papier', 'Ein Blatt wird immer wieder in der Mitte gefaltet. Wie viele Lagen sind es nach 10-mal Falten?', 'Primzahlen, Potenzen, Rechengesetze', [['falten', 'Papier falten'], ['gruss', 'Jeder begrüßt jeden']]),  # S11 F4
        kap('Größen und Flächen', 'zaun', 'Ein Garten ist 8&nbsp;m lang und 5&nbsp;m breit. Wie viel Zaun braucht er, wie viel Rasen?', 'Einheiten, Flächeninhalt, Quader', [['zaun', 'Gleicher Zaun, andere Wiese'], ['plan', 'Dein Zimmer auf einem Blatt']]),  # S15 F2
    ], 7, 40),
    klasse('6', 'Brüche, Dezimalbrüche und Prozente; dazu Flächen, Volumen und der kritische Blick auf Diagramme.', [
        kap('Rationale Zahlen', 'geld', 'Wie viel sind drei Viertel von 20&nbsp;€?', 'Brüche, Dezimalbrüche, Prozent', [['saite', 'Brüche hören'], ['dick', 'Wie dick ist ein Blatt?']]),  # S1 F3
        kap('Flächen­inhalt und Volumen', 'aquarium', 'Ein Aquarium ist 50&nbsp;cm lang, 30&nbsp;cm breit und 40&nbsp;cm hoch. Wie viele Liter fasst es?', 'Dreieck, Trapez, Volumen', [['schachtel', 'Wie viel passt in die Schachtel?'], ['spitze', 'Die Spitze wandert']]),  # S10 F4
        kap('Prozent, Daten, Diagramme', 'preisschild', 'Eine Jacke kostet 60&nbsp;€, im Schlussverkauf gibt es 20&nbsp;% Rabatt. Was kostet sie jetzt?', 'Prozentrechnung, Diagramme, Mittelwert', [['zucker', 'Zucker stapeln'], ['nagel', 'Der Reißnagel']]),  # S11 F2
    ], 6, 20),
    klasse('7', 'Mit Buchstaben rechnen, Gleichungen lösen und in der Geometrie begründen statt nur beobachten.', [
        kap('Terme mit Variablen', 'streichholz', 'Eine Reihe von Quadraten aus Streichhölzern: Wie viele Hölzer braucht man für 10&nbsp;Quadrate?', 'Terme, Potenzgesetze, binomische Formeln', [['trick', 'Der Zahlentrick']]),  # S1 F1
        kap('Symmetrie und Winkel', 'haltestelle', 'Wo muss die Haltestelle stehen, damit sie von zwei Dörfern gleich weit entfernt ist?', 'Symmetrie, Zirkel und Lineal, Winkel', [['bande', 'Über die Bande'], ['ecken', 'Drei Ecken, eine Gerade']]),  # S6 F4
        kap('Gleichungen, Prozent, Daten', 'fahrrad', 'Ein Fahrrad kostet mit 19&nbsp;% Mehrwertsteuer 238&nbsp;€. Was kostet es ohne Steuer?', 'Gleichungen, Prozent, Median', [['fang', 'Wie schnell reagierst du?'], ['kerzen', 'Zwei Kerzen']]),  # S10 F1
        kap('Dreiecke und Kongruenz', 'baum', 'Aus 20&nbsp;m Entfernung sieht man die Spitze eines Baums unter 45°. Wie hoch ist er?', 'Kongruenz, Thales, Konstruktionen', [['thales', 'Immer 90 Grad']]),  # S15 F3
    ], 6, 20),

    klasse('8', 'Funktionen, Bruchterme, Gleichungssysteme, der Zufall und der Kreis mit der Zahl ' + PI + '.', [
        kap('Funktionen', 'handy', 'Zwei Handytarife: Ab wie vielen Minuten lohnt sich die höhere Grundgebühr?', 'Geraden, Hyperbeln, Schnittpunkte', [['hahn', 'Der tropfende Wasserhahn'], ['wippe', 'Die Münzwippe'], ['stapel', 'Becher stapeln']]),  # S3 F1
        kap('Bruchterme', 'fahrrad', 'Strecke und Tempo sind bekannt. Wie lange dauert die Fahrt?', 'Bruchterme, Bruchgleichungen, Formeln umstellen', [['eimer', 'Zwei Hähne, ein Eimer']]),  # S6 F3
        kap('Zufall, Gleichungs­systeme', 'schloss', 'Ein Zahlenschloss mit drei Rädern: Wie viele Einstellungen gibt es?', 'Wahrscheinlichkeit, Baumdiagramm, Gleichungssysteme', [['summe', 'Welche Augensumme gewinnt?']]),  # S8 F4
        kap('Kreis und Zylinder', 'tonne', 'Wie viele Liter fasst eine Regentonne?', 'Die Zahl ' + PI + ', Kreis, Zylinder', [['kreis', PI + ' aus der Küche'], ['rohr', 'Ein Blatt, zwei Röhren']]),  # S11 F6
    ], 7, 20),
    klasse('9', 'Wurzeln, Parabeln, der Satz des Pythagoras und die Trigonometrie.', [
        kap('Quadrat­wurzeln', 'papier', 'Warum sieht ein halbiertes Blatt Papier genauso aus wie das ganze?', 'Wurzeln, irrationale Zahlen', [['blatt', 'Das Blatt mit der Wurzel'], ['pendel', 'Das Pendel zieht die Wurzel']]),  # Experiment
        kap('Quadratische Funktionen', 'ballwurf', 'Ein Ball wird senkrecht nach oben geworfen. Wie hoch steigt er?', 'Parabeln, quadratische Gleichungen', [['strahl', 'Der Wasserstrahl ist eine Parabel']]),  # S5 F2
        kap('Ereignisse, Ähnlichkeit, Potenzen', 'baum', 'Ein 2&nbsp;m langer Stab wirft 3&nbsp;m Schatten, ein Baum 12&nbsp;m. Wie hoch ist der Baum?', 'Vierfeldertafel, Strahlensatz, Potenzfunktionen', [['daumen', 'Der Daumensprung']]),  # S7 F3
        kap('Pythagoras, Trigono­metrie', 'leiter', 'Eine Leiter steht 6&nbsp;dm von der Wand entfernt und reicht 8&nbsp;dm hoch. Wie lang ist sie?', 'Pythagoras, Sinus, Kosinus, Tangens', [['hoehe', 'Höhe ohne Leiter'], ['knoten', 'Zwölf Knoten, ein rechter Winkel']]),  # S9 F2
    ], 6, 20),
    klasse('10', 'Wachstum und Zerfall, Sinus und Kosinus, Zufall in der Simulation und Körper im Raum.', [
        kap('Exponen­tielles Wachstum, Logarithmus', 'bakterien', 'Bakterien verdoppeln sich jede Stunde. Warum kann das nicht drei Tage so weitergehen?', 'Wachstum, Zerfall, Logarithmus', [['tee', 'Der Tee wird kalt'], ['ballon', 'Stratosphärenflug'], ['streifen', 'Rechnen mit zwei Papierstreifen']]),  # S2 F6
        kap('Zufall und Simulation', 'tueren', 'Drei Türen, hinter einer steht ein Auto. Bleiben oder wechseln?', 'Pfadregeln, Simulationen', [['becher', 'Drei Becher, ein Gewinn']]),  # S4 F1
        kap('Sinus, Kosinus, ganzrational', 'rad', 'Wie ändert sich die Höhe eines Fahrradventils, wenn sich das Rad dreht?', 'Bogenmaß, Sinusfunktion, ganzrationale Funktionen', [['ventil', 'Das Ventil malt eine Welle']]),  # Experiment, dazu S6 F1
        kap('Raum­geometrie', 'eis', 'Eine Eistüte mit einer Halbkugel Eis obenauf: Wie viel Eis ist das?', 'Pyramide, Kegel, Kugel', [['kegel', 'Halb voll ist ein Achtel'], ['orange', 'Die Orange und ihre Schale']]),  # S9 F6
    ], 7, 20),
    klasse('11', 'Grenzwerte, gebrochen-rationale Funktionen, bedingte Wahrscheinlichkeit und die Ableitung.', [
        kap('Eigen­schaften von Funktionen', 'tablette', 'Wie viel Wirkstoff sammelt sich an, wenn man täglich eine Tablette nimmt?', 'Grenzwerte, Symmetrie, Graphen verändern', [['spiegel', 'Der Medikamentenspiegel']]),  # Experiment
        kap('Gebrochen-rationale Funktionen', 'stapel', 'Ab welcher Stückzahl lohnt sich die Druckerei mit dem höheren Grundpreis?', 'Polstellen, Asymptoten', [['kosten', 'Kosten je Stück'], ['linse', 'Wo wird das Bild scharf?']]),  # Experiment
        kap('Bedingte Wahrschein­lichkeit', 'test', 'Ein Test fällt positiv aus. Wie wahrscheinlich ist man wirklich krank?', 'Bedingte Wahrscheinlichkeit, Unabhängigkeit', [['umfrage', 'Die Umfrage mit der Münze']]),  # S5 F4, F5
        kap('Differential­rechnung', 'rampe', 'Eine Kugel rollt eine Rampe hinab. Wie schnell ist sie in einem einzigen Augenblick?', 'Ableitung, Extrempunkte, Wendepunkte', [['dose', 'Die sparsamste Dose'], ['fuell', 'Die Füllkurve']]),  # S7 F1
    ], 6, 21),
    klasse('12', 'Die e-Funktion und ihre Regeln, Zufallsgrößen und Vektoren im Raum.', [
        kap('e-Funktion, Produkt- und Kettenregel', 'bakterien', 'Eine Bakterienkultur wächst stetig. Nach welcher Zeit hat sie sich verdoppelt?', 'e-Funktion, Produktregel, Kettenregel', [['kette', 'Die Kette ist keine Parabel']]),  # S1 F6
        kap('Quotienten­regel, Wurzel, Logarithmus', 'lautsprecher', 'Sind zwei Lautsprecher doppelt so laut wie einer?', 'Quotientenregel, Umkehrfunktion, Logarithmus', [['laut', 'Wie laut sind zwei?']]),  # Experiment
        kap('Zufalls­größen, Binomial­verteilung', 'wuerfel', 'Ein Würfelspiel mit 2&nbsp;€ Einsatz: Gewinnt man auf Dauer, oder verliert man?', 'Erwartungswert, Binomialverteilung, Signifikanztest', [['test', 'Schmeckst du den Unterschied?'], ['sechs', 'Warten auf die Sechs']]),  # S5 F1
        kap('Vektoren im Raum', 'solar', 'Wie viel Leistung verliert ein Solarmodul, wenn die Sonne schräg darauf scheint?', 'Punkte, Vektoren, Skalarprodukt', [['solar', 'Das Solarmodul'], ['diag', 'Wann stehen die Diagonalen senkrecht?']]),  # Experiment
    ], 6, 20),
    klasse('13', 'Das Integral, die Normalverteilung, Geraden und Ebenen im Raum.', [
        kap('Integral­rechnung', 'becken', 'Der Zufluss in ein Becken wird immer stärker. Wie viel Wasser ist nach 3&nbsp;Minuten darin?', 'Integral, Stammfunktion, Flächen', [['vase', 'Wie viel passt in die Vase?'], ['tacho', 'Aus dem Tacho wird ein Weg']]),  # S1 F1
        kap('Normal­verteilung', 'bogen', 'Wie viel Prozent der Menschen haben einen IQ über 130?', 'Glockenkurve, Sigma-Regeln', [['glocke', 'Zehn Würfel, eine Glocke']]),  # S3 F5
        kap('Geraden und Ebenen', 'lampe', 'Wohin fällt der Schatten einer Stabspitze, wenn die Lampe höher hängt?', 'Geraden, Ebenen, Abstände', [['schatten', 'Schatten berechnen'], ['faden', 'Der kürzeste Faden']]),  # Experiment
        kap('Anwendungen der Analysis', 'schachtel', 'Aus einem Karton wird eine offene Schachtel gefaltet. Welche Höhe fasst am meisten?', 'Extremwerte, Funktionenscharen', [['retter', 'Der schnellste Weg']]),  # S7 F1
    ], 6, 18),
])

# Grundschule: keine eigene Karte auf der Fachseite, sondern als Zusatz bei der 5. Klasse (Norbert, 02.12.2026)
DATEN['mathe-5']['gs'] = [['mathe-1-2.html', 'Klasse 1/2'], ['mathe-3-4.html', 'Klasse 3/4']]

# Klassen und Kapitel, die der Mathe-Kompass kennt (Tabelle KAPK im Kompass, erzeugt von kapk_bau.py).
# Seite: (Klasse in der Adresse #kap=8-2, Liste der Kapitel mit Kompass)
KOMPASS = {
    'mathe-5': (5, [1, 2, 3, 4]),
    'mathe-6': (6, [1, 2, 3]),
    'mathe-7': (7, [1, 2, 3]),
    'mathe-8': (8, [1, 2, 3, 4]),
    'mathe-9': (9, [1, 2, 3, 4]),
    'mathe-10': (10, [1, 2, 3, 4]),
}
