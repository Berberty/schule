# Brückensätze: Die erste Aufgabe jeder Station nennt, woran sie anknüpft („Aus Klasse … kennst du …“).
# Aufruf: python3 brueck.py <Datei> <Klasse> [weitere Paare]. Arbeitet auf courseN.js oder auf einer fertigen Seite.
# Nach jedem Lauf von einstiegN.py erneut anwenden (setzt nichts doppelt).
import re, sys
B = {
 '3-4': ['Aus Klasse 2 kennst du die Zahlen bis 100.', 'Aus Klasse 2 kennst du den Zahlenstrahl bis 100.', 'Aus Klasse 2 kennst du das Einmaleins.',
       'Aus Klasse 2 kennst du Zehner und Einer.', 'Eben hast du schriftlich addiert und subtrahiert.', 'Aus Klasse 2 kennst du Zahlenfolgen.',
       'Aus Klasse 2 kennst du Sachaufgaben mit Geld.', 'Aus Klasse 2 kennst du Lage und Ansicht.', 'Aus Klasse 2 kennst du Flächen und Körper.',
       'Aus Klasse 2 kennst du die Symmetrieachse.', 'Aus Klasse 2 kennst du das Auslegen von Flächen mit Kästchen.', 'Aus Klasse 2 kennst du Meter und Zentimeter.',
       'Aus Klasse 2 kennst du das Messen von Längen.', 'Aus Klasse 2 kennst du die Uhr.', 'Aus Klasse 2 kennst du Strichlisten und Diagramme.',
       'Aus Klasse 2 kennst du Wörter wie möglich, sicher und unmöglich.'],
 '5': ['Aus der Grundschule kennst du Zahlen bis zur Million.', 'Aus der Grundschule kennst du den Zahlenstrahl.', 'Aus der Grundschule kennst du das Thermometer.',
       'Eben hast du Zahlen unter null kennengelernt.', 'Aus der Grundschule kennst du den Überschlag.', 'Aus der Grundschule kennst du Wege im Gitter.',
       'Aus der Grundschule kennst du Lineal und Geodreieck.', 'Aus der Grundschule kennst du den rechten Winkel.', 'Aus der Grundschule kennst du Quadrat und Rechteck.',
       'Aus der Grundschule kennst du das schriftliche Rechnen.', 'Aus der Grundschule kennst du das Malnehmen.', 'Aus der Grundschule kennst du die Regel Punkt vor Strich.',
       'Aus der Grundschule kennst du Meter, Zentimeter und Millimeter.', 'Aus der Grundschule kennst du die Kommaschreibweise bei Längen.',
       'Aus der Grundschule kennst du das Auslegen mit Kästchen.', 'Aus der Grundschule kennst du Quader und ihre Netze.'],
 '6': ['Aus der Grundschule kennst du die Hälfte und das Viertel.', 'Aus Klasse 5 kennst du Teiler und Vielfache.', 'Aus der Grundschule kennst du das Hunderterfeld.',
       'Aus Klasse 5 kennst du die Kommaschreibweise bei Geld.', 'Aus Klasse 5 kennst du das Rechnen mit ganzen Zahlen.', 'Aus Klasse 5 kennst du die Rechengesetze.',
       'Aus Klasse 5 kennst du Potenzen wie 2³.', 'Aus Klasse 5 kennst du den Flächeninhalt des Rechtecks.', 'Eben hast du den Flächeninhalt des Dreiecks berechnet.',
       'Aus Klasse 5 kennst du den Quader und sein Netz.', 'Eben hast du Prozent als Hundertstel kennengelernt.', 'Eben hast du Prozentwerte berechnet.',
       'Aus der Grundschule kennst du Diagramme.'],
 '7': ['Aus Klasse 6 kennst du Rechenausdrücke.', 'Aus Klasse 6 kennst du Terme mit Zahlen.', 'Aus Klasse 5 kennst du Potenzen.',
       'Aus Klasse 5 kennst du das Distributivgesetz.', 'Aus Klasse 5 kennst du Quadratzahlen und Rechteckflächen.', 'Aus der Grundschule kennst du achsensymmetrische Figuren.',
       'Aus Klasse 5 kennst du den Kreis und den Zirkel.', 'Aus Klasse 5 kennst du die Winkelarten.', 'Aus Klasse 5 kennst du Gleichungen mit einer Lücke.',
       'Aus Klasse 6 kennst du die Prozentrechnung.', 'Aus Klasse 6 kennst du Daten und Diagramme.', 'Aus Klasse 5 kennst du Dreiecke und Vierecke.',
       'Aus Klasse 5 kennst du Winkel in Figuren.', 'Aus Klasse 5 kennst du den Kreis.', 'Eben hast du die Kongruenzsätze kennengelernt.'],
 '8': ['Aus Klasse 6 kennst du Diagramme.', 'Aus Klasse 7 kennst du Terme mit Variablen.', 'Aus Klasse 7 kennst du lineare Gleichungen.',
       'Aus Klasse 6 kennst du das Dividieren.', 'Aus Klasse 6 kennst du das Kürzen von Brüchen.', 'Aus Klasse 7 kennst du lineare Gleichungen.',
       'Aus Klasse 6 kennst du Anteile in Prozent.', 'Aus Klasse 5 kennst du das Zählprinzip.', 'Aus Klasse 7 kennst du Gleichungen mit einer Variablen.',
       'Aus Klasse 5 kennst du den Kreis mit Mittelpunkt und Radius.', 'Aus Klasse 6 kennst du das Volumen des Quaders.'],
 '9': ['Aus Klasse 5 kennst du Quadratzahlen.', 'Aus Klasse 7 kennst du die Potenzgesetze.', 'Aus Klasse 8 kennst du lineare Funktionen.',
       'Eben hast du die Normalparabel kennengelernt.', 'Aus Klasse 5 kennst du den Umfang des Rechtecks.', 'Aus Klasse 8 kennst du Zufallsexperimente.',
       'Aus Klasse 7 kennst du kongruente Dreiecke.', 'Aus Klasse 7 kennst du die Potenzgesetze.', 'Aus Klasse 7 kennst du rechtwinklige Dreiecke.',
       'Eben hast du ähnliche Dreiecke kennengelernt.', 'Aus Klasse 5 kennst du das Koordinatensystem.'],
 '10': ['Aus Klasse 7 kennst du Prozentrechnung und Potenzen.', 'Aus Klasse 7 kennst du Potenzen.', 'Aus Klasse 8 kennst du Baumdiagramme.',
        'Aus Klasse 8 kennst du relative Häufigkeiten.', None, 'Aus Klasse 9 kennst du Sinus und Kosinus am Einheitskreis.', 'Aus Klasse 9 kennst du Parabeln.',
        'Aus Klasse 8 kennst du Prisma und Zylinder.', 'Aus Klasse 8 kennst du das Volumen des Zylinders.'],
}
def brueck(c, n):
    k0 = c.index('const COURSE = ['); ms = list(re.finditer(r"\n  (?:\{\n    block: \d+|(ST_\w+),)", c[k0:])); assert len(ms) == len(B[n]), (n, len(ms))
    stellen = []
    for m, satz in zip(ms, B[n]):
        if not satz: continue
        start = c.index('const %s = {' % m.group(1)) if m.group(1) else k0 + m.start()
        qm = re.compile(r"\n\s+q: ([`'])").search(c, start); stellen.append((qm.end(), satz))
    for pos, satz in sorted(stellen, reverse=True):
        rest = c[pos:pos + 200]
        if rest.startswith(satz) or rest.startswith('Zum Einstieg: ' + satz): continue
        if rest.startswith('Zum Einstieg: '): pos += len('Zum Einstieg: ')
        c = c[:pos] + satz + ' ' + c[pos:]
    return c
if __name__ == '__main__':
    a = sys.argv[1:]
    for datei, n in zip(a[::2], a[1::2]):
        t = open(datei, encoding='utf-8').read(); u = brueck(t, n); open(datei, 'w', encoding='utf-8').write(u); print(datei, n, len(u) - len(t), 'Zeichen dazu')
