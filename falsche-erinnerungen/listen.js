// Eigene deutsche Wortlisten (Norbert, 02.01.2027: alles selbst erstellt). Die Themen kommen in den englischen Listen der Forschung nicht vor. Das fehlende Wort steht in „fehlt“ und darf in keiner Liste auftauchen, auch nicht als Wortteil.
export const LISTEN = [
  { fehlt: 'Meer', farbe: [110, 190, 255], woerter: ['Strand', 'Welle', 'Ebbe', 'Salz', 'Möwe', 'Küste', 'Hafen', 'Muschel', 'Ozean', 'Brandung', 'Insel', 'Flut'] },
  { fehlt: 'Winter', farbe: [196, 226, 255], woerter: ['Schnee', 'Frost', 'Schlitten', 'Januar', 'Handschuhe', 'Glatteis', 'Schal', 'frieren', 'Skier', 'Mütze', 'Eiszapfen', 'Dezember'] },
  { fehlt: 'Feuer', farbe: [255, 164, 84], woerter: ['Flamme', 'Glut', 'Asche', 'Rauch', 'brennen', 'Streichholz', 'Hitze', 'löschen', 'Funke', 'Ofen', 'Kohle', 'lodern'] }];
// g: gezeigt, n: nie gezeigt, aber verwandt (das fehlende Wort), f: nie gezeigt und fremd
export const FRAGEN = [['Hafen', 'g'], ['Trompete', 'f'], ['Asche', 'g'], ['Mütze', 'g'], ['Meer', 'n', 0], ['Kartoffel', 'f'], ['Strand', 'g'], ['Feuer', 'n', 2], ['Schlitten', 'g'], ['Fahrrad', 'f'], ['Winter', 'n', 1], ['Funke', 'g'], ['Bleistift', 'f']];
// zum Vorlesen für andere
export const VORLESEN = [
  { fehlt: 'Schule', woerter: ['Lehrerin', 'Tafel', 'Heft', 'Pause', 'Zeugnis', 'Klasse', 'Ranzen', 'Stundenplan', 'Unterricht', 'Kreide', 'Hausaufgabe', 'Ferien'], fragen: ['Kreide', 'Trompete', 'Pause', 'Schule'] },
  { fehlt: 'Hochzeit', woerter: ['Braut', 'Schleier', 'Ring', 'Bräutigam', 'Trauzeugin', 'Torte', 'Standesamt', 'Strauß', 'Altar', 'Flitterwochen', 'Anzug', 'Tanz'], fragen: ['Altar', 'Fahrrad', 'Ring', 'Hochzeit'] },
  { fehlt: 'Wald', woerter: ['Baum', 'Moos', 'Reh', 'Pilze', 'Tanne', 'Lichtung', 'Förster', 'Laub', 'Eule', 'Buche', 'Unterholz', 'Wurzel'], fragen: ['Eule', 'Kartoffel', 'Tanne', 'Wald'] }];
