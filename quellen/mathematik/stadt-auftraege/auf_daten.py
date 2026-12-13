# Aufträge der Mathe-Stadt: je Station ein Auftrag in drei Stufen (Grundwissen, leicht, schwerer).
# Die Bilder der Baustellen stehen in auf_bau.js (bauBild).
# Erzeugt auf_stadt.js (für mathe-stadt.html), auf_kompass.js (für grundwissen-mathe.html), auf_lp_<k>.json (für mathe-<k>.html).
# g = Fertigkeiten des Mathe-Kompasses für Stufe 1 (Fundament des Kapitels, wie KAPK.fund),
# l = Fertigkeiten für Stufe 2 (KAPK.sk der Station). Mit * markiert: Station ohne eigene Fertigkeit im Kompass,
# dort stehen die nächstliegenden (von Claude zugeordnet, bitte gegenlesen).
import json
FUND = {11: [["F11", "F8", "T6"], ["T8", "G7", "T6"], ["W6", "W5", "B4"], ["F3", "F4", "T7"]],   # Oberstufe: Grundwissen aus der Mittelstufe
        12: [["F8", "T7", "P4"], ["P4", "P3", "T8"], ["W6", "W1", "W2"], ["D7", "F1", "G6"]],
        13: [["D4", "F11", "T7"], ["W2", "W6", "V4"], ["G6", "D7", "F4"], ["F7", "G8", "F11"]],
        5: [["E1", "E2"], ["Z2"], ["E1", "E2", "Z3"], ["E1", "E2", "Z5"]],   # Kap. 1: im Kompass leer, hier das Einmaleins und das Teilen
        6: [["E1", "E2", "Z3"], ["E1", "Z5", "B5"], ["E2", "V2", "B2", "B5"]],
        7: [["E1", "Z4", "Z5"], ["D1", "Z3"], ["Z4", "T3", "T4"], ["D1", "D6"]],   # Kap. 4 hat im Kompass keine Zeile
        8: [["V2", "Z3", "Z4", "G1"], ["B2", "B4", "T6"], ["B2", "G1", "G2"], ["E1", "Z5", "G3"]],
        9: [["E1", "Z5", "T3"], ["T4", "T6", "G1"], ["B2", "G2", "G3"], ["E1", "G1", "G3"]],
        10: [["T7", "V5", "G1"], ["B2", "B4", "B5"], ["T6", "G1", "D9"], ["E1", "Z5", "G3"]]}
KAP = {11: [0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3], 12: [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3], 13: [0, 0, 0, 0, 1, 1, 2, 2, 2, 2, 3], 5: [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3], 6: [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 2], 7: [0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 3], 8: [0, 0, 0, 0, 1, 1, 2, 2, 2, 3, 3], 9: [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3], 10: [0, 0, 1, 1, 2, 2, 2, 3, 3]}
LEICHT = {5: [["Z1"], ["Z1"], ["Z2"], ["Z3"], ["G0", "Z3"], ["F1"], ["D1"], ["D1"], ["D1"], ["Z7", "Z6"], ["W1", "Z4"], ["Z5", "Z8"], ["V1"], ["V2", "V3"], ["D2"], ["D3"]],   # * 7
          6: [["B1"], ["B2", "B3"], ["B7"], ["B8"], ["B4"], ["B5", "B6"], ["B9"], ["D4"], ["D4", "D3"], ["D5"], ["V4"], ["V4"], ["W3", "W2", "W4"]],   # * 7, 9
          7: [["T1", "T2"], ["T1"], ["T7"], ["T3", "T4"], ["T5"], ["D1"], ["D1"], ["D6"], ["G1", "G2"], ["V5"], ["W2", "W3"], ["D6"], ["D6"], ["D6"], ["D6", "D1"]],   # * 2, 6, 7, 12–15
          8: [["F2"], ["F3", "F4"], ["F5", "G5"], ["V6"], ["T8"], ["G7", "G3"], ["W5"], ["W1"], ["G6"], ["D4"], ["D5"]],
          9: [["P2"], ["P2"], ["F6"], ["G8"], ["F7"], ["W5", "W3"], ["D8"], ["P3"], ["D7"], ["D9"], ["D9", "D7"]],   # * 2, 6, 11
          10: [["F8"], ["P4"], ["W6"], ["W6", "W3"], ["D9"], ["F10"], ["F11"], ["D5"], ["D5"]]}                 # * 4, 5, 9
ERSATZ = {5: [7], 6: [7, 9], 7: [2, 6, 7, 12, 13, 14, 15], 9: [2, 6, 11], 10: [4, 5, 9]}
# Ort, Auftrag, Art der Baustelle (Bild in auf_bau.js: bruecke, haus, hochhaus, wald, park, mauer)
JOBS = {11: [
  ("Rollfeld", "Hangar bauen", "haus"), ("Fabrik", "Bürohaus bauen", "hochhaus"), ("Alte Brücke", "Brücke erneuern", "bruecke"), ("Stadttor", "Stadttor aufbauen", "mauer"), ("Rathaus", "Rathausgarten anlegen", "park"), ("Burgweg", "Burgwald aufforsten", "wald"), ("Große Linde", "Park anlegen", "park"), ("Höhenweg", "Höhenwald aufforsten", "wald"), ("Gehege", "Tierhaus bauen", "haus"), ("Seebrücke", "Seebrücke erneuern", "bruecke"), ("Strandpromenade", "Badesteg bauen", "bruecke"), ("Leuchtturm", "Dünenwald aufforsten", "wald"), ("Hangstraße", "Hang aufforsten", "wald")],
 12: [
  ("Hauptbahnhof", "Stellwerk bauen", "haus"), ("Weststrand", "Dünenwald aufforsten", "wald"), ("Hochhäuser", "Wolkenkratzer bauen", "hochhaus"), ("Tribüne", "Stadion ausbauen", "stadion"), ("Klinik", "Klinikgarten anlegen", "park"), ("Fernsehturm", "Turmhotel bauen", "hochhaus"), ("Alte Brücke", "Brücke erneuern", "bruecke"), ("Fischmarkt", "Kaimauer bauen", "mauer"), ("Würfelbude", "Uferpark anlegen", "park"), ("Riesenrad", "Strandpark anlegen", "park"), ("Hangstraße", "Hang aufforsten", "wald"), ("Strandpromenade", "Badesteg bauen", "bruecke"), ("Höhenweg", "Hangbrücke bauen", "bruecke"), ("Seebrücke", "Seebrücke erneuern", "bruecke"), ("Leuchtturm", "Strandhaus bauen", "haus")],
 13: [
  ("Bankhaus", "Bankturm bauen", "hochhaus"), ("Rollfeld", "Rollbahn verlängern", "flughafen"), ("Große Kreuzung", "Fußgängerbrücke bauen", "bruecke"), ("Hochhäuser", "Wolkenkratzer bauen", "hochhaus"), ("Tribüne", "Stadionpark anlegen", "park"), ("Feuerwache", "Schlauchturm mauern", "mauer"), ("Hafenkran", "Lagerhaus bauen", "haus"), ("Riesenrad", "Strandpark anlegen", "park"), ("Hangstraße", "Hang aufforsten", "wald"), ("Marktplatz", "Glockenturm mauern", "mauer"), ("Burgtürme", "Burgwald aufforsten", "wald")],
 5: [
  ("Hauptbahnhof", "Bahnhofsplatz anlegen", "park"), ("Große Kreuzung", "Fußgängerbrücke bauen", "bruecke"), ("Bankhaus", "Bürohaus bauen", "hochhaus"),
  ("Rollfeld", "Schutzwald pflanzen", "wald"), ("Fabrik", "Werkhalle bauen", "haus"), ("Alte Brücke", "Brücke erneuern", "bruecke"),
  ("Stadttor", "Stadttor aufbauen", "mauer"), ("Kirchturm", "Pfarrhaus bauen", "haus"), ("Rathaus", "Rathausgarten anlegen", "park"),
  ("Burgweg", "Burgtor ausbessern", "mauer"), ("Große Linde", "Park anlegen", "park"), ("Gehege", "Tierhaus bauen", "haus"),
  ("Höhenweg", "Höhenwald aufforsten", "wald"), ("Strandpromenade", "Badesteg bauen", "bruecke"), ("Hafenkran", "Lagerhaus bauen", "haus"),
  ("Tribüne", "Sporthotel bauen", "hochhaus")],
 6: [
  ("Weststrand", "Dünenwald aufforsten", "wald"), ("Hochhäuser", "Wolkenkratzer bauen", "hochhaus"), ("Klinik", "Klinikgarten anlegen", "park"),
  ("Fernsehturm", "Turmhotel bauen", "hochhaus"), ("Alte Brücke", "Fußgängersteg bauen", "bruecke"), ("Fischmarkt", "Fischhalle bauen", "haus"),
  ("Feuerwache", "Schlauchturm mauern", "mauer"), ("Würfelbude", "Uferpark anlegen", "park"), ("Marktplatz", "Markthalle bauen", "haus"),
  ("Burgtürme", "Burgturm aufmauern", "mauer"), ("Große Linde", "Lindenwald pflanzen", "wald"), ("Hangstraße", "Hangbrücke bauen", "bruecke"),
  ("Leuchtturm", "Strandhaus bauen", "haus")],
 7: [
  ("Rollfeld", "Kontrollturm bauen", "hochhaus"), ("Bankhaus", "Bankturm bauen", "hochhaus"), ("Große Kreuzung", "Stadtpark anlegen", "park"),
  ("Hauptbahnhof", "Stellwerk bauen", "haus"), ("Tribüne", "Stadionpark anlegen", "park"), ("Feuerwache", "Feuerwache erweitern", "haus"),
  ("Fischmarkt", "Kaimauer bauen", "mauer"), ("Alte Brücke", "Brücke erneuern", "bruecke"), ("Torbogen", "Torbogen mauern", "mauer"),
  ("Kirchturm", "Kirchgarten anlegen", "park"), ("Marktplatz", "Glockenturm mauern", "mauer"), ("Rathaus", "Ratskeller bauen", "haus"),
  ("Große Linde", "Lindenwald pflanzen", "wald"), ("Gehege", "Zoowald aufforsten", "wald"), ("Seebrücke", "Seebrücke erneuern", "bruecke")],
 8: [
  ("Hauptbahnhof", "Stellwerk bauen", "haus"), ("Hochhäuser", "Wolkenkratzer bauen", "hochhaus"), ("Große Kreuzung", "Fußgängerbrücke bauen", "bruecke"),
  ("Fernsehturm", "Turmhotel bauen", "hochhaus"), ("Alte Brücke", "Brücke erneuern", "bruecke"), ("Stadttor", "Stadttor aufbauen", "mauer"),
  ("Marktplatz", "Markthalle bauen", "haus"), ("Große Linde", "Park anlegen", "park"), ("Hangstraße", "Hang aufforsten", "wald"),
  ("Riesenrad", "Strandpark anlegen", "park"), ("Leuchtturm", "Strandhaus bauen", "haus")],
 9: [
  ("Rollfeld", "Kontrollturm bauen", "hochhaus"), ("Fabrik", "Werkhalle bauen", "haus"), ("Torbogen", "Torbogen mauern", "mauer"),
  ("Rathaus", "Rathausgarten anlegen", "park"), ("Burgweg", "Burgwald aufforsten", "wald"), ("Gehege", "Tierhaus bauen", "haus"),
  ("Strandpromenade", "Badesteg bauen", "bruecke"), ("Hafenkran", "Lagerhaus bauen", "haus"), ("Feuerwache", "Schlauchturm mauern", "mauer"),
  ("Tribüne", "Stadionpark anlegen", "park"), ("Weststrand", "Dünenwald aufforsten", "wald")],
 10: [
  ("Bankhaus", "Bankturm bauen", "hochhaus"), ("Klinik", "Klinikgarten anlegen", "park"), ("Fischmarkt", "Fischhalle bauen", "haus"),
  ("Würfelbude", "Würfelbude bauen", "haus"), ("Riesenrad", "Strandsteg bauen", "bruecke"), ("Seebrücke", "Seebrücke erneuern", "bruecke"),
  ("Höhenweg", "Höhenwald aufforsten", "wald"), ("Burgtürme", "Burgturm aufmauern", "mauer"), ("Kirchturm", "Kirchgarten anlegen", "park")]}
# Mögliche Aufträge je Ort (Norbert 12.12.2026: „dass die Stationen immer wieder neue Aufträge erhalten“ – Kanalisation, Strom, Flughafen, Gaststätten, Parks, Sportstätten …)
OPT = {
 "Alte Brücke": [("Brücke erneuern", "bruecke"), ("Uferkanal erneuern", "kanal"), ("Brückencafé eröffnen", "restaurant"), ("Ufer bepflanzen", "park"), ("Brückentor aufbauen", "mauer"), ("Uferlampen anschließen", "strom")],
 "Bankhaus": [("Bankturm bauen", "hochhaus"), ("Bankviertel ans Stromnetz bringen", "strom"), ("Kanal unter dem Bankhaus erneuern", "kanal"), ("Dachgarten anlegen", "park"), ("Bistro eröffnen", "restaurant")],
 "Burgtürme": [("Burgturm aufmauern", "mauer"), ("Burgschenke eröffnen", "restaurant"), ("Burgwald aufforsten", "wald"), ("Burg ans Stromnetz bringen", "strom"), ("Burggarten anlegen", "park")],
 "Burgweg": [("Burgwald aufforsten", "wald"), ("Burgtor ausbessern", "mauer"), ("Wanderhütte bauen", "restaurant"), ("Wegkanal bauen", "kanal"), ("Burgweg beleuchten", "strom")],
 "Fabrik": [("Werkhalle bauen", "haus"), ("Fabrik ans Stromnetz bringen", "strom"), ("Werkskanal bauen", "kanal"), ("Bürohaus bauen", "hochhaus"), ("Werkskantine eröffnen", "restaurant")],
 "Fernsehturm": [("Turmhotel bauen", "hochhaus"), ("Turmrestaurant eröffnen", "restaurant"), ("Sendeleitung legen", "strom"), ("Turmpark anlegen", "park"), ("Kanal am Turm erneuern", "kanal")],
 "Feuerwache": [("Schlauchturm mauern", "mauer"), ("Feuerwache erweitern", "haus"), ("Löschwasserkanal bauen", "kanal"), ("Notstrom anschließen", "strom"), ("Übungsplatz anlegen", "stadion")],
 "Fischmarkt": [("Fischhalle bauen", "haus"), ("Kaimauer bauen", "mauer"), ("Fischrestaurant eröffnen", "restaurant"), ("Hafenkanal erneuern", "kanal"), ("Markt beleuchten", "strom")],
 "Gehege": [("Tierhaus bauen", "haus"), ("Zoowald aufforsten", "wald"), ("Zoorestaurant eröffnen", "restaurant"), ("Zoo ans Stromnetz bringen", "strom"), ("Streichelwiese anlegen", "park")],
 "Große Kreuzung": [("Fußgängerbrücke bauen", "bruecke"), ("Kanal unter der Kreuzung erneuern", "kanal"), ("Stadtpark anlegen", "park"), ("Ampelstrom legen", "strom"), ("Eckcafé eröffnen", "restaurant")],
 "Große Linde": [("Park anlegen", "park"), ("Lindenwald pflanzen", "wald"), ("Biergarten eröffnen", "restaurant"), ("Bolzplatz anlegen", "stadion"), ("Parklaternen anschließen", "strom")],
 "Hafenkran": [("Lagerhaus bauen", "haus"), ("Hafenstrom legen", "strom"), ("Hafenkanal erneuern", "kanal"), ("Hafenkneipe eröffnen", "restaurant"), ("Kaimauer bauen", "mauer")],
 "Hangstraße": [("Hang aufforsten", "wald"), ("Hangbrücke bauen", "bruecke"), ("Regenkanal bauen", "kanal"), ("Aussichtscafé eröffnen", "restaurant"), ("Hangstraße beleuchten", "strom")],
 "Hauptbahnhof": [("Stellwerk bauen", "haus"), ("Bahnhofsplatz anlegen", "park"), ("Bahnstrom legen", "strom"), ("Bahnhofskanal erneuern", "kanal"), ("Bahnhofsbistro eröffnen", "restaurant")],
 "Hochhäuser": [("Wolkenkratzer bauen", "hochhaus"), ("Hochhausviertel ans Stromnetz bringen", "strom"), ("Kanal im Hochhausviertel bauen", "kanal"), ("Dachgarten anlegen", "park"), ("Dachbar eröffnen", "restaurant")],
 "Höhenweg": [("Höhenwald aufforsten", "wald"), ("Hangbrücke bauen", "bruecke"), ("Berggasthof eröffnen", "restaurant"), ("Höhenleitung spannen", "strom"), ("Aussichtsmauer bauen", "mauer")],
 "Kirchturm": [("Kirchgarten anlegen", "park"), ("Pfarrhaus bauen", "haus"), ("Kirchplatz-Café eröffnen", "restaurant"), ("Kanal am Kirchplatz erneuern", "kanal"), ("Kirchturm beleuchten", "strom")],
 "Klinik": [("Klinikgarten anlegen", "park"), ("Klinikneubau errichten", "hochhaus"), ("Notstrom anschließen", "strom"), ("Klinikkanal erneuern", "kanal"), ("Klinikcafé eröffnen", "restaurant")],
 "Leuchtturm": [("Strandhaus bauen", "haus"), ("Dünenwald aufforsten", "wald"), ("Strandbar eröffnen", "restaurant"), ("Leuchtturm ans Stromnetz bringen", "strom"), ("Beachvolleyballplatz anlegen", "stadion")],
 "Marktplatz": [("Markthalle bauen", "haus"), ("Glockenturm mauern", "mauer"), ("Marktcafé eröffnen", "restaurant"), ("Kanal unter dem Markt erneuern", "kanal"), ("Marktplatz beleuchten", "strom")],
 "Rathaus": [("Rathausgarten anlegen", "park"), ("Ratskeller eröffnen", "restaurant"), ("Rathaus ans Stromnetz bringen", "strom"), ("Kanal am Rathaus erneuern", "kanal"), ("Ratskeller bauen", "haus")],
 "Riesenrad": [("Strandpark anlegen", "park"), ("Strandsteg bauen", "bruecke"), ("Rummelplatz ans Stromnetz bringen", "strom"), ("Imbissbude eröffnen", "restaurant"), ("Minigolfplatz anlegen", "stadion")],
 "Rollfeld": [("Rollbahn verlängern", "flughafen"), ("Kontrollturm bauen", "hochhaus"), ("Hangar bauen", "haus"), ("Flughafenstrom legen", "strom"), ("Flughafenbistro eröffnen", "restaurant"), ("Schutzwald pflanzen", "wald")],
 "Seebrücke": [("Seebrücke erneuern", "bruecke"), ("Seeterrasse eröffnen", "restaurant"), ("Seeufer bepflanzen", "park"), ("Uferkanal erneuern", "kanal"), ("Steglampen anschließen", "strom")],
 "Stadttor": [("Stadttor aufbauen", "mauer"), ("Torschenke eröffnen", "restaurant"), ("Kanal am Tor erneuern", "kanal"), ("Tor beleuchten", "strom"), ("Torgarten anlegen", "park")],
 "Strandpromenade": [("Badesteg bauen", "bruecke"), ("Strandbar eröffnen", "restaurant"), ("Strandkanal bauen", "kanal"), ("Promenade beleuchten", "strom"), ("Beachvolleyballplatz anlegen", "stadion")],
 "Torbogen": [("Torbogen mauern", "mauer"), ("Torcafé eröffnen", "restaurant"), ("Gassenkanal erneuern", "kanal"), ("Gasse beleuchten", "strom")],
 "Tribüne": [("Stadion ausbauen", "stadion"), ("Stadionpark anlegen", "park"), ("Sporthotel bauen", "hochhaus"), ("Flutlichtleitung legen", "strom"), ("Vereinsheim eröffnen", "restaurant")],
 "Weststrand": [("Dünenwald aufforsten", "wald"), ("Strandbar eröffnen", "restaurant"), ("Beachvolleyballplatz anlegen", "stadion"), ("Strandkanal bauen", "kanal")],
 "Würfelbude": [("Würfelbude bauen", "haus"), ("Uferpark anlegen", "park"), ("Spielecafé eröffnen", "restaurant"), ("Budenstrom legen", "strom"), ("Kanal am Spielplatz erneuern", "kanal")]}
def verteile():
    """Jede Klasse bekommt an jedem Ort einen Auftrag, den dieser Ort in keiner anderen Klasse hat; die Arten sollen sich in jeder Klasse abwechseln."""
    benutzt = {o: set() for o in OPT}
    for k in (5, 6, 7, 8, 9, 10, 11, 12, 13):
        arten = {}
        neu = []
        for (ort, _, _) in JOBS[k]:
            frei = [o for o in OPT[ort] if o[0] not in benutzt[ort]] or OPT[ort]
            namen = {x[1] for x in neu}   # derselbe Auftragsname nicht zweimal in einer Klasse
            wahl = min(frei, key=lambda o: (o[0] in namen, arten.get(o[1], 0), OPT[ort].index(o)))
            benutzt[ort].add(wahl[0]); arten[wahl[1]] = arten.get(wahl[1], 0) + 1; neu.append((ort, wahl[0], wahl[1]))
        JOBS[k] = neu
verteile()
STUFE = ["Grundwissen", "Leichte Aufgaben", "Schwerere Aufgaben"]
# Die drei Stufen je Art; sie passen zu den Bauschritten 1–6, 7–12, 13–18 des Bildes
STU = {"bruecke": ["Pfeiler setzen", "Träger legen", "Bohlen und Geländer"], "haus": ["Bodenplatte und Mauern", "Dachstuhl und Ziegel", "Fenster, Putz und Garten"],
       "hochhaus": ["Baugrube und Keller", "Stahlskelett", "Fassade und Ausbau"], "wald": ["Setzlinge pflanzen", "Jungwald pflegen", "Hochwald ziehen"],
       "park": ["Wege, Teich und Beete", "Bäume, Hecken und Rasen", "Brunnen, Blumen und Bänke"], "mauer": ["Fundament und Tor", "Mauern hochziehen", "Zinnen und Dach"],
       "kanal": ["Graben ausheben", "Rohre verlegen", "Straße schließen"], "strom": ["Masten aufstellen", "Leitungen spannen", "Umspannwerk und Licht"],
       "flughafen": ["Rollbahn anlegen", "Terminal bauen", "Tower und Flugzeug"], "restaurant": ["Mauern hochziehen", "Dach und Fenster", "Terrasse und Schild"],
       "stadion": ["Spielfeld anlegen", "Tribünen bauen", "Flutlicht und Tore"]}
# Kleine Geschichte je Baustelle: [Satz vor Runde 1, 2, 3], [Satz nach geschaffter Runde 1, 2, 3]
GESCH = {
 "bruecke": [["Über das Wasser soll eine Brücke führen. Zuerst müssen die Pfeiler stehen.", "Die Pfeiler stehen fest. Jetzt werden die Träger darübergelegt.", "Fast geschafft: Es fehlen nur noch Bohlen und Geländer."],
             ["Die Pfeiler stehen fest im Wasser.", "Die Träger liegen – man sieht schon die Brücke.", "Die Brücke ist fertig. Die ersten Spaziergänger gehen hinüber."]],
 "haus": [["Hier soll ein neues Haus entstehen. Zuerst kommen Bodenplatte und Mauern; die Öffnungen für Fenster und Türen werden dabei gleich ausgespart.", "Der Rohbau steht. Jetzt kommen Giebel, Dachstuhl, Lattung und Ziegel.", "Das Dach ist dicht. Jetzt werden Fenster und Tür eingesetzt, die Wände verputzt und der Garten angelegt."],
          ["Bodenplatte und Mauern stehen, die Öffnungen sind ausgespart.", "Der Dachstuhl ist gedeckt, das Haus ist dicht.", "Das Haus ist fertig. Die Tür steht offen."]],
 "hochhaus": [["Hier soll ein Hochhaus entstehen. Zuerst wird eine tiefe Baugrube ausgehoben, dann kommen Fundament und Keller.", "Fundament und Keller sind fertig. Jetzt wachsen die Stahlträger Stockwerk um Stockwerk in die Höhe.", "Der Rohbau steht. Jetzt wird die Fassade verkleidet und das Innere ausgebaut."],
              ["Baugrube, Fundament und Keller sind fertig.", "Das Stahlskelett hat seine volle Höhe – Richtfest!", "Das Hochhaus ist fertig. In den Büros gehen die Lichter an."]],
 "wald": [["Die Fläche ist kahl. Hier soll wieder ein Wald wachsen. Zuerst kommen die Setzlinge in die Erde.", "Die Setzlinge sind angewachsen. Jetzt wird der junge Wald gepflegt.", "Aus dem jungen Wald soll ein hoher Wald werden."],
          ["Alle Setzlinge sind in der Erde.", "Der junge Wald wächst kräftig.", "Der Wald steht. Die Vögel sind zurück."]],
 "park": [["Aus der Brachfläche wird ein Park. Zuerst entstehen Wege, ein Teich und die Beete.", "Wege, Teich und Beete sind fertig. Jetzt kommen Bäume, Hecken und Rasen.", "Zum Schluss fehlen Brunnen, Blumen und Bänke."],
          ["Wege, Teich und Beete sind angelegt.", "Bäume und Hecken sind gepflanzt, der Rasen wächst.", "Der Park ist fertig, der Brunnen sprudelt."]],
 "kanal": [["Unter der Straße soll ein neuer Kanal entstehen. Zuerst wird ein tiefer Graben ausgehoben.", "Der Graben ist gesichert. Jetzt werden die Rohre und Schächte verlegt.", "Die Rohre liegen. Jetzt wird der Graben verfüllt und die Straße neu asphaltiert."],
           ["Der Graben ist ausgehoben und gesichert.", "Rohre und Schächte sind verlegt.", "Die Straße ist wieder offen. Unter ihr fließt das Abwasser sicher ab."]],
 "strom": [["Ein neuer Stadtteil braucht Strom. Zuerst werden die Strommasten aufgestellt.", "Die Masten stehen. Jetzt werden die Leitungen gespannt.", "Die Leitungen hängen. Jetzt fehlen das Umspannwerk und die Anschlüsse der Häuser."],
           ["Alle Masten stehen fest.", "Die Leitungen sind gespannt.", "In den Häusern gehen die Lichter an."]],
 "flughafen": [["Der Flugplatz wird ausgebaut. Zuerst wird die Rollbahn angelegt.", "Die Rollbahn ist fertig. Jetzt wird das Terminal gebaut.", "Das Terminal steht. Es fehlen noch Tower und das erste Flugzeug."],
               ["Die Rollbahn ist asphaltiert und markiert.", "Das Terminal ist fertig.", "Das erste Flugzeug rollt an. Der Flugplatz ist eröffnet."]],
 "restaurant": [["Hier soll eine Gaststätte eröffnen. Zuerst werden die Mauern hochgezogen.", "Die Mauern stehen. Jetzt kommen Dach und Fenster.", "Das Haus steht. Jetzt fehlen Terrasse, Schild und Lichterkette."],
                ["Die Mauern stehen.", "Dach und Fenster sind fertig.", "Die Gaststätte ist eröffnet. Die ersten Gäste sitzen auf der Terrasse."]],
 "stadion": [["Hier entsteht ein Sportplatz. Zuerst wird das Spielfeld angelegt.", "Der Rasen wächst. Jetzt werden die Tribünen gebaut.", "Die Tribünen stehen. Es fehlen noch Flutlicht, Tore und Anzeigetafel."],
             ["Das Spielfeld ist angelegt und markiert.", "Die Tribünen sind fertig.", "Anpfiff! Der Sportplatz ist eröffnet."]],
 "mauer": [["Hier entsteht ein Torturm. Zuerst kommen das Fundament und der Torbogen, gemauert über einem Lehrgerüst.", "Der Torbogen trägt. Jetzt wachsen Turm und Stadtmauer; die Fenster werden gleich mit ausgespart.", "Es fehlen noch Zinnen, Dach und Tor."],
           ["Fundament und Torbogen stehen.", "Die Mauern sind hochgezogen.", "Turm und Tor sind fertig, die Fahne weht."]]}
for k in (11, 12, 13): LEICHT[k] = [FUND[k][c] for c in KAP[k]]   # Runde 2 läuft in 11–13 im Lernpfad (erste Hälfte der Station)
for k in JOBS:
    assert len(JOBS[k]) == len(KAP[k]) == len(LEICHT[k]), k
    for j in JOBS[k]: assert j[2] in STU and j[2] in GESCH
stadt = {k: [[j[1], j[2]] for j in JOBS[k]] for k in JOBS}
komp = {k: [[j[1], j[2], FUND[k][KAP[k][n]], LEICHT[k][n], j[0], KAP[k][n] + 1] for n, j in enumerate(JOBS[k])] for k in JOBS}
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
open('auf_stadt.js', 'w').write('/* Aufträge je Station: [Auftrag, Art der Baustelle]. STU: die drei Stufen je Art. Quelle: auf_daten.py */\nconst AUF = ' + J(stadt) + ';\nconst AUFS = ' + J(STUFE) + ';\nconst STU = ' + J(STU) + ';\nconst GESCH = ' + J(GESCH) + ';\n')
open('auf_kompass.js', 'w').write('const AUF = ' + J(komp) + ';\nconst STU = ' + J(STU) + ';\nconst GESCH = ' + J(GESCH) + ';\n')
for k in JOBS: open(f'auf_lp_{k}.json', 'w').write(J([[j[1], j[2], j[0]] for j in JOBS[k]]))
open('auf_lp_text.json', 'w').write(J([STU, GESCH]))
print('ok', {k: len(v) for k, v in JOBS.items()})
