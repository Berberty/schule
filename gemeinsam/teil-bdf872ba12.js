'use strict';/*teil*/

/* ===== Wirtschaft und Recht Oberstufe: Scherenschnitt als Folienbild (23.12.2026) ===== */
/* Scherenschnitt als Folienbild. o.s = Szene, o.still = erst das Schlussbild zeigen (läuft auf Tipp von vorn). */
class Schnitt {
  constructor(host, o = {}) {
    this.seen = {}; const sz = WS[o.s]; if (!sz) throw new Error('Szene fehlt: ' + o.s);
    let gest = !o.still; const z = Object.assign({}, sz, { zeichne: t => sz.zeichne(gest ? t : (sz.schluss == null ? sz.dauer : sz.schluss)) });
    const box = el('div', { class: 'wsn' }); host.append(box);
    this.api = SCHNITT.spieler(box, z, { alt: o.alt || sz.alt, onStart: () => { gest = true; this.seen.an = 1; }, onEnd: () => { this.seen.ende = 1; } });
    if (o.cap) host.append(el('p', { class: 'sc-cap', html: o.cap }));
    if (!o.still) setTimeout(() => { if (box.isConnected) this.api.start(true); }, 450);
  }
  tick() {}
  fill() { this.all = 1; }
}
const SN = (s, o = {}) => sc(Schnitt, Object.assign({ s }, o));
const SS = (s, o = {}) => sc(Schnitt, Object.assign({ s, still: 1 }, o));
/* kleine Tabelle in der Frage */
const tab = (kopf, zeilen) => '<table class="wr-tab"><tr>' + kopf.map(h => `<th>${h}</th>`).join('') + '</tr>' + zeilen.map(z => '<tr>' + z.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('') + '</tr>').join('') + '</table>';

const EA = '<span class="ea-mark">eA</span>';

/* ===== Wirtschaft und Recht 11 (alle Zweige, WWG mit zwei weiteren Kapiteln) – selbst geschrieben, 23.12.2026 =====
   Bilder: bewegte Scherenschnitte (gemeinsam/schnitt, Szenen in schnitt/ws11.js). */

/* ================= 11 · LB 1: Die Wirtschaftsordnung als Handlungsrahmen ================= */
const ST11_PREIS = ST('Was der Preis leistet', 'Signal, Lenkung, Ausgleich', 6, ...AC[0], [
  { id: 'o1e', ref: 'Signal', pts: 1, ein: 1,
    q: 'Am Erdbeerstand drängen sich die Kunden, die Händlerin hebt den Preis von 2 auf 4&nbsp;€. Was teilt der höhere Preis allen mit?',
    scene: SN('preis'),
    ui: MC(['Erdbeeren sind gerade knapp im Verhältnis zur Nachfrage', ['Erdbeeren sind ungesund geworden', 'Über die Qualität sagt der Preis hier nichts.'], ['Der Staat hat eine Steuer erhöht', 'Hier entscheidet allein die Händlerin nach dem Andrang.']],
      'Der Preis ist ein <b>Signal</b>: Er zeigt Käufern und Verkäufern, wie knapp ein Gut ist. Das ist seine <b>Signalfunktion</b>.'),
    hint: 'Was hat sich am Stand geändert, bevor der Preis stieg?' },
  { id: 'o1a', ref: 'Funktionen', pts: 4,
    q: 'Der Preis hat mehrere Funktionen. Ordne jeder Beobachtung aus der Szene die passende zu.',
    scene: SS('preis'),
    ui: MA([['Signalfunktion', 'Der hohe Preis zeigt: Die Ware ist knapp.'], ['Lenkungsfunktion', 'Ein Bauer bringt mehr Erdbeeren, weil sich das jetzt lohnt.'], ['Ausgleichsfunktion', 'Bei 3&nbsp;€ passen gekaufte und angebotene Menge zusammen.'], ['Auslesefunktion', 'Wer nicht so viel zahlen will, kauft nicht und geht.']],
      'Über Preise lenkt der Markt Güter und Arbeit dorthin, wo sie am dringendsten gewünscht werden, ohne dass jemand plant.'),
    hint: 'Lenkung: Wohin fließen Waren und Arbeit? Ausgleich: Wann bleibt nichts übrig und niemand geht leer aus?' },
  { id: 'o1b', ref: 'Gleichgewicht', pts: 3,
    q: 'Am Ende kostet die Schale 3&nbsp;€, und es bleibt weder Ware liegen, noch geht ein Kunde leer aus. Wie heißt dieser Preis?',
    scene: SS('preis'),
    ui: MC(['Gleichgewichtspreis', ['Höchstpreis', 'Einen Höchstpreis setzt der Staat fest; hier hat sich der Preis von selbst eingependelt.'], ['Selbstkostenpreis', 'Der deckt nur die Kosten des Händlers, über Angebot und Nachfrage sagt er nichts.']],
      'Beim <b>Gleichgewichtspreis</b> ist die angebotene Menge so groß wie die nachgefragte. Der Markt wird „geräumt“.'),
    hint: 'Angebot und Nachfrage halten sich die Waage.' }
]);

const ST11_ORDNUNG = ST('Markt oder Plan', 'zwei Modelle einer Wirtschaftsordnung', 7, ...AC[1], [
  { id: 'o2e', ref: 'Modelle', pts: 1, ein: 1,
    q: 'Eine <b>Wirtschaftsordnung</b> regelt, wer entscheidet, was hergestellt wird. Links legt eine Behörde fest, wie viel Brot es gibt, rechts entscheiden Händler und Kunden selbst. Wo bildet sich eine Schlange vor fast leeren Regalen?',
    scene: SN('plan'),
    ui: MC(['Links, wo die Menge von oben geplant wird', ['Rechts, wo frei gehandelt wird', 'Dort füllt die Händlerin nach, weil sich der Verkauf lohnt.'], ['Auf beiden Seiten gleich', 'Sieh dir die beiden Regale an.']],
      'Links: <b>Zentralverwaltungswirtschaft</b>, eine Planbehörde entscheidet. Rechts: <b>freie Marktwirtschaft</b>, Angebot und Nachfrage entscheiden über Preise.'),
    hint: 'Wer füllt nach, wenn die Ware weggeht?' },
  { id: 'o2a', ref: 'Merkmale', pts: 4,
    q: 'Ordne jedes Merkmal einem der beiden Modelle zu.',
    scene: SS('plan'),
    ui: CL(['freie Marktwirtschaft', 'Zentralverwaltungswirtschaft'], [['Produktionsmittel gehören Privatleuten', 0, 'Fabriken und Läden sind Privateigentum.'], ['Ein Plan legt Mengen und Preise fest', 1, 'Eine Behörde plant für das ganze Land.'], ['Preise bilden sich auf Märkten', 0, 'Angebot und Nachfrage bestimmen sie.'], ['Fabriken gehören dem Staat', 1, 'Es gibt kaum Privateigentum an Produktionsmitteln.']],
      'Beide sind <b>Modelle</b>. Wirkliche Ordnungen mischen Elemente, etwa die Soziale Marktwirtschaft.'),
    hint: 'Wer entscheidet jeweils: viele Einzelne oder eine Behörde?' },
  { id: 'o2b', ref: 'Grenzen', pts: 3,
    q: 'Auch ein freier Markt hat Grenzen. Welches Beispiel zeigt ein <b>Marktversagen</b>, also eine Lage, in der der Markt allein kein gutes Ergebnis bringt?',
    scene: SS('plan'),
    ui: MC(['Eine Fabrik verschmutzt einen Fluss, und niemand zahlt für den Schaden', ['Eine Eisdiele hebt im Sommer die Preise', 'So soll der Preis wirken: Er zeigt Knappheit.'], ['Zwei Bäckereien konkurrieren um Kunden', 'Wettbewerb ist gerade die Stärke des Marktes.']],
      'Weitere Grenzen: <b>externe Effekte</b> wie Umweltschäden, <b>öffentliche Güter</b> wie Deiche, die niemand allein bezahlt, <b>Monopole</b> ohne Wettbewerb und ungleiche Einkommen.'),
    hint: 'Wer trägt die Kosten, die im Preis nicht vorkommen?' }
]);

const ST11_SOZIAL = ST('Soziale Marktwirtschaft', 'Freiheit mit Netz', 8, ...AC[2], [
  { id: 'o3e', ref: 'Netz', pts: 1, ein: 1,
    q: 'In Deutschland gilt die <b>Soziale Marktwirtschaft</b>: Die Menschen handeln frei auf Märkten, der Staat sorgt für Wettbewerb und sozialen Ausgleich. Wofür steht im Bild das rote Netz?',
    scene: SN('netz'),
    ui: MC(['Für die soziale Sicherung, die auffängt, wer stürzt', ['Für ein Verbot, auf dem Seil zu laufen', 'Das Laufen bleibt erlaubt, das ist die Freiheit des Marktes.'], ['Für die Steuern', 'Steuern helfen, das Netz zu bezahlen, das Netz selbst ist etwas anderes.']],
      'Ludwig Erhard und Alfred Müller-Armack prägten diese Ordnung nach 1948. Das Seil ist die Freiheit, das Netz die soziale Absicherung.'),
    hint: 'Was passiert, als der Läufer abrutscht?' },
  { id: 'o3a', ref: 'Bausteine', pts: 4,
    q: 'Welche Aufgabe des Staates gehört wozu?',
    scene: SS('netz'),
    ui: CL(['Wettbewerb sichern', 'sozialer Ausgleich'], [['Das Bundeskartellamt verbietet Preisabsprachen', 0, 'Absprachen würden den Wettbewerb ausschalten.'], ['Wer arbeitslos wird, erhält Arbeitslosengeld', 1, 'Das fängt einen Einkommensverlust auf.'], ['Eine Fusion zweier Riesen wird untersagt', 0, 'So entsteht kein Monopol.'], ['Familien mit Kindern erhalten Kindergeld', 1, 'Das gleicht Belastungen aus.']],
      'Das Grundgesetz schreibt keine Wirtschaftsordnung vor, verlangt aber einen <b>sozialen Rechtsstaat</b> (Art. 20 GG).'),
    hint: 'Geht es um faire Spielregeln zwischen Unternehmen oder um Hilfe für Menschen?' },
  { id: 'o3b', ref: 'Progression', pts: 3,
    q: 'Die <b>Einkommensteuer</b> ist progressiv: Mit steigendem Einkommen steigt der Steuersatz, ein Grundfreibetrag bleibt steuerfrei. Was bewirkt das?',
    scene: SS('netz'),
    ui: MC(['Wer mehr verdient, trägt einen größeren Anteil seines Einkommens bei', ['Alle zahlen denselben Betrag', 'Das wäre eine Kopfsteuer.'], ['Hohe Einkommen sind steuerfrei', 'Genau umgekehrt: Der Satz steigt bis zum Spitzensteuersatz.']],
      'So <b>verteilt</b> der Staat <b>um</b>: Er nimmt Leistungsstarken mehr und hilft Bedürftigen über Sozialleistungen. Der Satz beginnt bei 14&nbsp;% und steigt bis 42&nbsp;%, für sehr hohe Einkommen 45&nbsp;%.'),
    hint: 'Progressiv heißt: Der Satz wächst mit.' }
]);

const ST11_STAAT = ST('Der Staat im Kreislauf', 'Haushalt, BIP, Strukturwandel', 8, ...AC[3], [
  { id: 'o4e', ref: 'Kreislauf', pts: 1, ein: 1,
    q: 'Im Bild wandern Münzen zwischen Haushalten (Haus), Unternehmen (Fabrik), Staat und Bank. Wofür zahlen Unternehmen Geld an die Haushalte?',
    scene: SN('kreislauf'),
    ui: MC(['Für ihre Arbeit: Das ist der Lohn', ['Für Steuern', 'Steuern fließen zum Staat.'], ['Für Kredite', 'Kredite kommen von der Bank.']],
      'Haushalte arbeiten und bekommen Lohn; mit dem Lohn kaufen sie bei den Unternehmen ein. Das ist der einfache <b>Wirtschaftskreislauf</b>.'),
    hint: 'Was geben die Menschen in den Haushalten den Unternehmen?' },
  { id: 'o4a', ref: 'Ströme', pts: 4,
    q: 'Mit Staat und Bank wird der Kreislauf vollständig. Ordne die Geldströme zu.',
    scene: SS('kreislauf'),
    ui: MA([['Steuern', 'von Haushalten und Unternehmen zum Staat'], ['Sozialleistungen', 'vom Staat zu den Haushalten'], ['Ersparnis', 'von den Haushalten zur Bank'], ['Kredite für Investitionen', 'von der Bank zu den Unternehmen']],
      'Was Haushalte sparen, leihen die Banken Unternehmen für <b>Investitionen</b>, also neue Maschinen und Gebäude.'),
    hint: 'Wer gibt, wer bekommt?' },
  { id: 'o4b', ref: 'Haushalt', pts: 3,
    q: 'Auch der Staat hat einen <b>Haushalt</b>: Bund, Länder und Gemeinden planen jedes Jahr Einnahmen und Ausgaben. Woher kommt der größte Teil der Einnahmen?',
    scene: SS('kreislauf'),
    ui: MC(['Aus Steuern', ['Aus dem Verkauf von Staatsfirmen', 'Das bringt nur selten etwas ein.'], ['Aus Strafzetteln', 'Bußgelder sind ein winziger Teil.']],
      'Reichen die Einnahmen nicht, nimmt der Staat Kredite auf. Die <b>Schuldenbremse</b> im Grundgesetz begrenzt solche neuen Schulden.'),
    hint: 'Was zahlen Haushalte und Unternehmen an den Staat?' },
  { id: 'o4c', ref: 'BIP', pts: 3,
    q: 'Das <b>Bruttoinlandsprodukt</b> (BIP) ist der Wert aller Waren und Dienstleistungen, die in einem Jahr im Inland für den Endverbrauch hergestellt werden. Warum zählt man das Mehl des Bäckers nicht extra, wenn das Brot schon gezählt ist?',
    scene: SS('kreislauf'),
    ui: MC(['Sein Wert steckt schon im Preis des Brotes, sonst würde doppelt gezählt', ['Weil Mehl kein Gut ist', 'Mehl ist ein Gut, aber hier ein Vorprodukt.'], ['Weil Bäcker keine Steuern zahlen', 'Das hat mit der Zählung nichts zu tun.']],
      'Das BIP misst die Wirtschaftsleistung. Steigt es nach Abzug der Preissteigerung, spricht man von <b>realem Wachstum</b>.'),
    hint: 'Was kauft der Kunde am Ende?' },
  { id: 'o4d', ref: 'Strukturwandel', pts: 3,
    q: 'Um 1950 arbeiteten in Westdeutschland noch etwa ein Viertel der Menschen in der Landwirtschaft, heute sind es unter 2&nbsp;%. Wie nennt man solche Verschiebungen?',
    scene: SN('zukunft', { still: 1 }),
    ui: MC(['Strukturwandel', ['Konjunktur', 'Konjunktur sind kurze Schwankungen über wenige Jahre.'], ['Inflation', 'Inflation betrifft Preise, nicht Berufe.']],
      'Heute arbeiten rund drei Viertel aller Erwerbstätigen im <b>Dienstleistungssektor</b>. Digitalisierung und Klimaschutz treiben den Wandel weiter.'),
    hint: 'Die Struktur der Wirtschaft verändert sich auf Dauer.' }
]);

/* ================= 11 · LB 2: Recht als Handlungsrahmen ================= */
const ST11_GERECHT = ST('Was ist gerecht?', 'drei Maßstäbe', 6, ...AC[0], [
  { id: 'r1e', ref: 'Teilen', pts: 1, ein: 1,
    q: 'Ein Kuchen, drei Kinder. In der Szene wird dreimal anders geteilt. Wie wird beim ersten Mal geteilt?',
    scene: SN('kuchen'),
    ui: MC(['Alle bekommen gleich viel', ['Wer am meisten Hunger hat, bekommt am meisten', 'Das ist die zweite Teilung.'], ['Wer gebacken hat, bekommt am meisten', 'Das ist die dritte Teilung.']],
      'Gleich viel für alle ist ein Maßstab. Er ist einfach, achtet aber nicht auf Unterschiede zwischen den Kindern.'),
    hint: 'Vergleiche die drei Stücke beim ersten Mal.' },
  { id: 'r1a', ref: 'Maßstäbe', pts: 4,
    q: 'Ordne die Beispiele den Gerechtigkeitsmaßstäben zu.',
    scene: SS('kuchen'),
    ui: CL(['Leistung', 'Bedarf', 'Chancen'], [['Wer mehr arbeitet, verdient mehr', 0, 'Lohn nach Leistung.'], ['Kranke bekommen die Behandlung, die sie brauchen', 1, 'Maßstab ist, was jemand braucht.'], ['Alle Kinder können kostenlos eine Schule besuchen', 2, 'Gleiche Startbedingungen für alle.'], ['Wer gebacken hat, bekommt das größte Stück', 0, 'Belohnt wird der Beitrag.']],
      '<b>Leistungsgerechtigkeit</b>, <b>Bedarfsgerechtigkeit</b> und <b>Chancengerechtigkeit</b> stehen oft in Spannung zueinander. Recht muss zwischen ihnen abwägen.'),
    hint: 'Belohnt das Beispiel einen Beitrag, deckt es ein Bedürfnis oder öffnet es allen denselben Weg?' }
]);

const ST11_RSTAAT = ST('Der Rechtsstaat', 'Prinzipien, die vor Willkür schützen', 7, ...AC[1], [
  { id: 'r2e', ref: 'Gericht', pts: 1, ein: 1,
    q: 'Eine Bürgerin streitet mit einer Behörde. Vor Gericht neigt sich die Waage zur Bürgerin. Was zeigt das?',
    scene: SN('gericht'),
    ui: MC(['Auch der Staat muss sich vor unabhängigen Gerichten an das Recht halten', ['Die Behörde hat immer recht', 'Im Rechtsstaat steht niemand über dem Gesetz.'], ['Gerichte entscheiden nach Sympathie', 'Sie sind an Gesetz und Recht gebunden.']],
      'Im <b>Rechtsstaat</b> ist alle staatliche Gewalt an Recht und Gesetz gebunden (Art. 20 Abs. 3 GG). Gegen jede Maßnahme einer Behörde steht der Weg zu den Gerichten offen (Art. 19 Abs. 4 GG).'),
    hint: 'Wer verliert hier, und wer ist das?' },
  { id: 'r2a', ref: 'Prinzipien', pts: 4,
    q: 'Ordne jedem Prinzip des Rechtsstaats ein Beispiel zu.',
    scene: SS('gericht'),
    ui: MA([['Gewaltenteilung', 'Parlament beschließt Gesetze, Regierung führt sie aus, Gerichte urteilen'], ['Gesetzmäßigkeit der Verwaltung', 'Eine Behörde darf nur handeln, wenn ein Gesetz sie dazu ermächtigt'], ['Unabhängige Gerichte', 'Kein Minister darf einer Richterin ein Urteil vorschreiben'], ['Rückwirkungsverbot', 'Niemand wird für eine Tat bestraft, die zur Tatzeit erlaubt war']],
      'Dazu kommen die <b>Grundrechte</b>, die jeden Menschen auch gegen den Staat schützen.'),
    hint: 'Lies jeweils, wer vor wem geschützt wird.' }
]);

const ST11_GLIED = ST('Ordnung im Recht', 'öffentliches und privates Recht', 7, ...AC[2], [
  { id: 'r3e', ref: 'Ebenen', pts: 1, ein: 1,
    q: 'Links reicht ein Beamter von oben einen Bescheid herunter. Rechts unterschreiben zwei auf gleicher Höhe einen Vertrag. Worin unterscheiden sich die beiden Lagen?',
    scene: SN('ebenen'),
    ui: MC(['Links ordnet der Staat an, rechts einigen sich Gleichberechtigte', ['Links ist alles freiwillig', 'Ein Bescheid gilt auch ohne Zustimmung.'], ['Es gibt keinen Unterschied', 'Achte auf die Höhe, auf der die Personen stehen.']],
      'Das <b>öffentliche Recht</b> regelt Beziehungen, in denen der Staat hoheitlich handelt (Über- und Unterordnung). Das <b>Privatrecht</b> regelt Beziehungen zwischen Gleichgeordneten.'),
    hint: 'Wer steht oben, wer unten, wer nebeneinander?' },
  { id: 'r3a', ref: 'Gebiete', pts: 4,
    q: 'Gehört der Fall zum öffentlichen Recht oder zum Privatrecht?',
    scene: SS('ebenen'),
    ui: CL(['öffentliches Recht', 'Privatrecht'], [['Die Stadt verlangt Gebühren für die Müllabfuhr', 0, 'Verwaltungsrecht: Die Stadt handelt hoheitlich.'], ['Lena kauft ein gebrauchtes Rad von Tom', 1, 'Kaufvertrag nach dem BGB.'], ['Ein Dieb wird angeklagt', 0, 'Das Strafrecht gehört zum öffentlichen Recht.'], ['Ein Vermieter erhöht die Miete', 1, 'Mietrecht im BGB.']],
      'Zum öffentlichen Recht gehören etwa Verfassungs-, Verwaltungs-, Steuer- und Strafrecht, zum Privatrecht das Bürgerliche Gesetzbuch (BGB) und das Handelsrecht.'),
    hint: 'Handelt eine Behörde mit Befehlsgewalt, oder einigen sich Gleichgestellte?' },
  { id: 'r3b', ref: 'Eigentum', pts: 3,
    q: 'Das Grundgesetz schützt das Eigentum und sagt zugleich: „Eigentum verpflichtet.“ (Art. 14 GG) Welches Beispiel aus der Szene passt dazu?',
    scene: SN('schnee'),
    ui: MC(['Der Hausbesitzer räumt den Gehweg vor seinem Haus, damit niemand stürzt', ['Er darf sein Haus nach Belieben abschließen', 'Das zeigt den Schutz des Eigentums, nicht die Pflicht.'], ['Er muss sein Haus an Fremde verschenken', 'So weit reicht die Pflicht nicht.']],
      'In vielen Gemeinden müssen Eigentümer im Winter räumen und streuen. Eigentum soll auch dem <b>Wohl der Allgemeinheit</b> dienen.'),
    hint: 'Wem nützt das Räumen außer dem Eigentümer?' }
]);

const ST11_QUELLE = ST('Woher kommt Recht?', 'Naturrecht, Gesetz, neue Fragen', 7, ...AC[3], [
  { id: 'r4e', ref: 'Positivismus', pts: 1, ein: 1,
    q: 'Zwei Antworten auf die Frage, was Recht ist: Für den <b>Rechtspositivismus</b> ist Recht, was ein Parlament ordnungsgemäß beschlossen hat. Das <b>Naturrecht</b> sagt: Manche Rechte hat jeder Mensch schon, bevor ein Gesetz sie nennt. Welcher Satz ist naturrechtlich gedacht?',
    scene: SS('gericht'),
    ui: MC(['Die Würde des Menschen gilt, auch wenn ein Gesetz sie missachtet', ['Recht ist, was im Gesetzblatt steht', 'So denkt der Rechtspositivismus.'], ['Recht ist, was die Mehrheit gerade will', 'Auch Mehrheiten sind an Grundrechte gebunden.']],
      'Das Grundgesetz verbindet beides: Es ist beschlossenes Recht und bekennt sich zu <b>unverletzlichen Menschenrechten</b> (Art. 1 GG), die keine Mehrheit abschaffen darf.'),
    hint: 'Gilt das Recht nur, weil es beschlossen wurde, oder schon vorher?' },
  { id: 'r4a', ref: 'Fortentwicklung', pts: 3,
    q: 'Eine Drohne filmt über dem Garten. Als das BGB 1900 in Kraft trat, gab es keine Drohnen. Wie entwickelt sich Recht für solche neuen Fragen weiter?',
    scene: SN('drohne'),
    ui: MC(['Gerichte legen bestehende Gesetze aus, und das Parlament erlässt neue Regeln', ['Gar nicht, neue Technik ist rechtsfreier Raum', 'Auch für Drohnen gelten etwa Persönlichkeitsrecht und Luftverkehrsrecht.'], ['Nur durch Volksabstimmung', 'Gesetze beschließen in Deutschland vor allem die Parlamente.']],
      'Recht wandelt sich mit der Gesellschaft: durch neue Gesetze, durch die Auslegung der Gerichte und durch Recht der EU.'),
    hint: 'Die rote Seite im Buch ist neu.' }
]);

/* ================= 11 · LB 3/4: Internationale Verflechtung und Zukunftstrends ================= */
const ST11_HANDEL = ST('Warum Länder handeln', 'komparative Kostenvorteile', 8, ...AC[0], [
  { id: 'w1e', ref: 'Spezialisierung', pts: 1, ein: 1,
    q: 'Die linke Insel hält Schafe und webt Stoff, die rechte baut Trauben an und presst Saft. Warum tauschen sie, statt alles selbst zu machen?',
    scene: SN('handel'),
    ui: MC(['Jede macht, was sie vergleichsweise gut kann, und beide haben am Ende mehr', ['Weil Tauschen verboten ist', 'Im Gegenteil, sie tauschen ja.'], ['Weil eine Insel nichts herstellen kann', 'Beide stellen etwas her.']],
      'Durch <b>Spezialisierung</b> und Tausch wird insgesamt mehr hergestellt. Das ist der Grundgedanke des Außenhandels.'),
    hint: 'Was bringt das Boot jeweils mit?' },
  { id: 'w1a', ref: 'Ricardo', pts: 3,
    q: 'Arbeitsstunden je Einheit:' + tab(['', 'Stoff', 'Saft'], [['Insel A', '2&nbsp;h', '4&nbsp;h'], ['Insel B', '6&nbsp;h', '6&nbsp;h']]) + 'A ist bei beidem schneller. Wie viele Fässer Saft muss A aufgeben, um einen Ballen Stoff zu machen?',
    scene: SS('handel'),
    ui: NU('Verzicht', 0.5, 'Fass', ['Fass', 'h'], 'Ein Ballen Stoff kostet A 2&nbsp;h; in 2&nbsp;h hätte A ein halbes Fass Saft gemacht. Für B kostet ein Ballen Stoff ein ganzes Fass. Beim Stoff hat A also den <b>komparativen Vorteil</b>, B beim Saft.'),
    hint: 'Teile die Stunden für Stoff durch die Stunden für Saft.' },
  { id: 'w1b', ref: 'Vorteil', pts: 3,
    q: 'Was folgt aus der Tabelle nach David Ricardo (1817)?',
    scene: SS('handel'),
    ui: MC(['A macht Stoff, B macht Saft, und beide tauschen, obwohl A bei beidem schneller ist', ['A macht alles allein, weil es überall schneller ist', 'Dann verzichtet A auf viel Stoff, um Saft zu machen.'], ['B sollte gar nichts herstellen', 'Auch B hat einen Vorteil: beim Saft ist sein Verzicht kleiner.']],
      'Entscheidend ist nicht der absolute, sondern der <b>komparative</b> (vergleichsweise) Vorteil: wer auf weniger verzichten muss.'),
    hint: 'Wer verzichtet beim Saft auf weniger Stoff?' }
]);

const ST11_SCHUTZ = ST('Schutz oder Freihandel', 'Protektionismus', 6, ...AC[1], [
  { id: 'w2e', ref: 'Zoll', pts: 1, ein: 1,
    q: 'An der Grenze zahlt der Lkw eine Abgabe, den <b>Zoll</b>. Danach steigt der Preis auf der Ladung. Wen schützt der Zoll?',
    scene: SN('zoll'),
    ui: MC(['Heimische Hersteller, deren Ware jetzt vergleichsweise billiger ist', ['Die Käufer im Inland', 'Sie zahlen mehr.'], ['Den ausländischen Hersteller', 'Seine Ware wird teurer und schwerer verkäuflich.']],
      'Wer heimische Anbieter durch Zölle oder andere Hürden vor ausländischer Konkurrenz schützt, betreibt <b>Protektionismus</b>.'),
    hint: 'Wessen Ware hat jetzt einen Preisvorteil?' },
  { id: 'w2a', ref: 'Hemmnisse', pts: 4,
    q: 'Handelshemmnisse sind <b>tarifär</b> (Zölle) oder <b>nichttarifär</b> (alle anderen Hürden). Ordne zu.',
    scene: SS('zoll'),
    ui: CL(['tarifär', 'nichttarifär'], [['25&nbsp;% Einfuhrabgabe auf Stahl', 0, 'Ein Zoll.'], ['Nur 10&nbsp;000 Autos dürfen eingeführt werden', 1, 'Eine Mengenbegrenzung, ein Kontingent.'], ['Besondere technische Vorschriften nur für ausländische Waren', 1, 'Normen können wie eine Mauer wirken.'], ['Der Staat zahlt heimischen Bauern Zuschüsse', 1, 'Subventionen verbilligen die heimische Ware.']],
      'Freihandel senkt Preise und vergrößert die Auswahl. Schutz kann Arbeitsplätze kurzfristig halten, führt aber oft zu Gegenzöllen.'),
    hint: 'Ist es eine Abgabe auf die Ware oder eine andere Hürde?' }
]);

const ST11_WECHSEL = ST('Wechselkurse und Euro', 'Auf- und Abwertung', 8, ...AC[2], [
  { id: 'w3e', ref: 'Kurs', pts: 1, ein: 1,
    q: 'Der <b>Wechselkurs</b> gibt an, wie viel eine Währung in einer anderen kostet. Bei 1&nbsp;€ = 1,10&nbsp;$: Wie viele Dollar bekommt man für 10&nbsp;€?',
    scene: SN('kurs'),
    ui: NU('erhalten', 11, '$', ['$', '€'], '10 · 1,10&nbsp;$ = 11&nbsp;$.'),
    hint: 'Multipliziere mit 1,10.' },
  { id: 'w3a', ref: 'Aufwertung', pts: 3,
    q: 'Der Kurs steigt auf 1&nbsp;€ = 1,30&nbsp;$. Der Euro hat <b>aufgewertet</b>. Was bedeutet das für ein deutsches Auto, das in den USA verkauft wird?',
    scene: SS('wechsel'),
    ui: MC(['Es wird in Dollar teurer, deutsche Exporte werden schwerer verkäuflich', ['Es wird in Dollar billiger', 'Amerikaner brauchen jetzt mehr Dollar für einen Euro.'], ['Nichts ändert sich', 'Der Preis in Euro bleibt, in Dollar steigt er.']],
      'Eine Aufwertung verteuert Exporte und verbilligt Importe. Reisen ins Dollarland werden günstiger.'),
    hint: 'Ein Auto kostet 30&nbsp;000&nbsp;€. Rechne mit beiden Kursen in Dollar um.' },
  { id: 'w3b', ref: 'Euro', pts: 3,
    q: 'Viele EU-Staaten haben eine gemeinsame Währung, den Euro (seit 1999, als Bargeld seit 2002). Welcher Vorteil entsteht dadurch im Handel zwischen ihnen?',
    scene: SS('wechsel'),
    ui: MC(['Kein Umtausch und kein Wechselkursrisiko mehr', ['Alle Preise sind überall gleich', 'Preise unterscheiden sich weiterhin von Land zu Land.'], ['Jedes Land bestimmt seinen Zins selbst', 'Den Leitzins legt die Europäische Zentralbank für alle fest.']],
      'Die <b>Europäische Wirtschafts- und Währungsunion</b> (EWWU) hat eine gemeinsame Geldpolitik der <b>Europäischen Zentralbank</b> in Frankfurt. Die Haushaltspolitik bleibt Sache der einzelnen Staaten.'),
    hint: 'Was musste ein Händler früher bei jedem Geschäft mit Frankreich tun?' }
]);

const ST11_TREND = ST('Globale Zukunftstrends', 'vier große Entwicklungen', 5, ...AC[3], [
  { id: 'w4e', ref: 'Trends', pts: 1, ein: 1,
    q: 'Im Bild erscheinen vier Entwicklungen nacheinander. Wofür steht das Windrad?',
    scene: SN('zukunft'),
    ui: MC(['Für Klimawandel und Umbau der Energieversorgung', ['Für die Digitalisierung', 'Dafür steht der Roboter am Laptop.'], ['Für den demografischen Wandel', 'Dafür stehen der alte Mann und das Kind.']],
      'Vier <b>Megatrends</b> verändern Wirtschaft und Recht: Globalisierung, Digitalisierung, demografischer Wandel und Klimawandel.'),
    hint: 'Was erzeugt ein Windrad?' },
  { id: 'w4a', ref: 'Folgen', pts: 4,
    q: 'Ordne jedem Trend eine Folge zu.',
    scene: SS('zukunft'),
    ui: MA([['Globalisierung', 'Lieferketten reichen um die ganze Welt'], ['Digitalisierung', 'Künstliche Intelligenz übernimmt Routinearbeiten'], ['Demografischer Wandel', 'Weniger Junge zahlen die Renten von mehr Älteren'], ['Klimawandel', 'Unternehmen müssen ihren CO₂-Ausstoß senken']],
      'Die Trends hängen zusammen, und das Recht muss Schritt halten, etwa mit dem KI-Gesetz der EU.'),
    hint: 'Welche Folge passt am besten zu welchem Bild?' }
]);

/* ================= WWG 11 · LB 4: Kapitalmarkt und Geldanlage ================= */
const ST11_KMARKT = ST('Wozu ein Kapitalmarkt?', 'Sparen wird Investition', 6, ...AC[0], [
  { id: 'k1e', ref: 'Kapital', pts: 1, ein: 1,
    q: 'Die Sparerin bringt Geld zur Bank, die Bank leiht es einem Unternehmer, und eine Fabrik entsteht. Was bekommt die Sparerin dafür?',
    scene: SN('kapital'),
    ui: MC(['Zinsen, weil sie ihr Geld eine Zeit lang überlässt', ['Die Fabrik', 'Die gehört dem Unternehmer.'], ['Nichts', 'Am Ende wächst ihr Stapel.']],
      'Auf dem <b>Kapitalmarkt</b> kommt das Geld der Sparer zu Unternehmen, die investieren wollen. Banken und Börsen vermitteln.'),
    hint: 'Sieh dir den Stapel neben der Sparerin am Ende an.' },
  { id: 'k1a', ref: 'Weg', pts: 3,
    q: 'Bringe den Weg des Geldes in die richtige Reihenfolge.',
    scene: SS('kapital'),
    ui: OR(['Ein Haushalt spart einen Teil seines Einkommens', 'Die Bank sammelt die Ersparnisse', 'Ein Unternehmen nimmt einen Kredit auf', 'Es kauft damit neue Maschinen', 'Aus den Erträgen zahlt es Zins und Tilgung zurück'],
      'So wird aus Verzicht heute mehr Produktion morgen.'),
    hint: 'Am Anfang steht der Verzicht auf Konsum.' }
]);

const ST11_PAPIERE = ST('Aktie und Anleihe', 'Miteigentümer oder Gläubiger', 7, ...AC[1], [
  { id: 'k2e', ref: 'Aktie', pts: 1, ein: 1,
    q: 'Die Frau links kauft ein rotes Stück der Fabrik. Eine <b>Aktie</b> ist ein Anteil an einer Aktiengesellschaft. Was ist die Frau damit?',
    scene: SN('aktie'),
    ui: MC(['Miteigentümerin des Unternehmens', ['Angestellte des Unternehmens', 'Sie arbeitet dort nicht.'], ['Kundin des Unternehmens', 'Sie kauft kein Produkt, sondern einen Anteil.']],
      'Aktionäre sind am Gewinn beteiligt (<b>Dividende</b>) und am Kurs: Steigt der Wert des Unternehmens, steigt der Aktienkurs, fällt er, verlieren sie.'),
    hint: 'Ein Stück der Fabrik gehört jetzt ihr.' },
  { id: 'k2a', ref: 'Anleihe', pts: 4,
    q: 'Der Mann rechts leiht dem Unternehmen Geld und bekommt einen Schuldschein, eine <b>Anleihe</b>. Was gilt für wen?',
    scene: SS('aktie'),
    ui: CL(['Aktie', 'Anleihe'], [['Man ist Miteigentümer', 0, 'Mit Stimmrecht in der Hauptversammlung.'], ['Man bekommt einen festen Zins', 1, 'Unabhängig vom Gewinn.'], ['Die Ausschüttung hängt vom Gewinn ab', 0, 'Die Dividende kann auch ausfallen.'], ['Am Ende der Laufzeit gibt es den Betrag zurück', 1, 'Wenn der Schuldner zahlen kann.']],
      'Anleihen sind meist sicherer, bringen aber weniger. Geht das Unternehmen pleite, werden Gläubiger vor den Aktionären bedient.'),
    hint: 'Eigentümer tragen das Risiko, Gläubiger haben einen Anspruch auf Zins.' }
]);

const ST11_STREU = ST('Rendite, Risiko, Streuung', 'nicht alles in einen Korb', 8, ...AC[2], [
  { id: 'k3e', ref: 'Streuung', pts: 1, ein: 1,
    q: 'Die Frau trägt alle Eier in einem Korb und stolpert. Der Mann verteilt sie auf drei Körbe. Was lehrt die Szene für die Geldanlage?',
    scene: SN('eier'),
    ui: MC(['Wer sein Geld auf viele Anlagen verteilt, verliert bei einem Fehlschlag nur einen Teil', ['Man sollte gar nicht anlegen', 'Auch Bargeld verliert durch Inflation an Wert.'], ['Ein großer Korb ist sicherer', 'Gerade er ging ganz verloren.']],
      'Das heißt <b>Streuung</b> oder Diversifikation. Ein <b>Fonds</b> oder ein börsengehandelter Indexfonds (<b>ETF</b>) enthält Aktien vieler Unternehmen auf einmal.'),
    hint: 'Was bleibt bei jedem übrig, als er stolpert?' },
  { id: 'k3a', ref: 'Dreieck', pts: 3,
    q: 'Drei Ziele: hohe <b>Rendite</b> (Ertrag), hohe <b>Sicherheit</b>, hohe <b>Liquidität</b> (schnell verfügbar). Welche Anlage erfüllt alle drei zugleich?',
    scene: SS('eier'),
    ui: MC(['Keine, die Ziele stehen im Konflikt', ['Das Girokonto', 'Sicher und verfügbar, aber kaum Ertrag.'], ['Aktien eines einzelnen Start-ups', 'Hohe Chance, aber großes Risiko.']],
      'Man nennt das das <b>magische Dreieck der Geldanlage</b>. Je nach Ziel und Zeitraum muss man abwägen.'),
    hint: 'Gibt es Ertrag ohne Risiko?' },
  { id: 'k3b', ref: 'Zinseszins', pts: 3,
    q: 'Jonas legt 1&nbsp;000&nbsp;€ für 2 Jahre zu 5&nbsp;% an. Die Zinsen bleiben stehen und werden im zweiten Jahr mitverzinst. Wie viel hat er am Ende?',
    scene: SS('eier'),
    ui: NU('Endbetrag', 1102.5, '€', ['€', '%'], '1&nbsp;000 · 1,05 = 1&nbsp;050&nbsp;€, dann 1&nbsp;050 · 1,05 = 1&nbsp;102,50&nbsp;€. Die 2,50&nbsp;€ über 100&nbsp;€ Zins sind der <b>Zinseszins</b>. Über Jahrzehnte wird er sehr groß.', { tol: .001 }),
    hint: 'Zweimal mit 1,05 malnehmen.' }
]);

/* ================= WWG 11 · LB 5: Institutionenökonomik ================= */
const ST11_INST = ST('Spielregeln und ihre Kosten', 'Institutionen, Transaktionskosten', 7, ...AC[0], [
  { id: 'i1e', ref: 'Suche', pts: 1, ein: 1,
    q: 'Der Käufer läuft von Stand zu Stand, die rote Uhr läuft mit. Was kostet ihn das Vergleichen, auch wenn er nichts bezahlt?',
    scene: SN('suche'),
    ui: MC(['Zeit und Mühe', ['Gar nichts', 'Seine Zeit hätte er anders nutzen können.'], ['Eine Gebühr am Stand', 'Er zahlt nur für die Ware.']],
      'Kosten, die beim Tauschen selbst entstehen, heißen <b>Transaktionskosten</b>. Das rote Gütesiegel verkürzt die Suche.'),
    hint: 'Was bedeutet die Uhr?' },
  { id: 'i1a', ref: 'Arten', pts: 3,
    q: 'Ordne die Transaktionskosten beim Kauf eines Gebrauchtwagens zu.',
    scene: SS('suche'),
    ui: CL(['suchen', 'verhandeln', 'kontrollieren'], [['Anzeigen vergleichen und Autos ansehen', 0, 'Information beschaffen.'], ['über den Preis feilschen, Vertrag aufsetzen', 1, 'Einigung herbeiführen.'], ['prüfen, ob alle Mängel genannt wurden', 2, 'Einhaltung überwachen.']],
      '<b>Institutionen</b> sind Regeln, die solche Kosten senken: Gesetze, Verträge, Siegel, aber auch Gewohnheiten und Vertrauen.'),
    hint: 'Vor, beim oder nach dem Vertrag?' },
  { id: 'i1b', ref: 'Rationalität', pts: 3,
    q: 'Der Käufer kauft am Stand mit dem Siegel, obwohl er nicht alle Märkte der Stadt kennt. Wie nennt man dieses Verhalten?',
    scene: SS('suche'),
    ui: MC(['Beschränkte Rationalität: Er entscheidet vernünftig mit dem, was er weiß', ['Vollständige Rationalität', 'Dazu müsste er alle Angebote kennen.'], ['Unvernunft', 'Weitersuchen würde mehr kosten, als es bringt.']],
      'Menschen können nicht alles wissen und berechnen. Sie nutzen Regeln und Hinweise wie Siegel (nach Herbert Simon).'),
    hint: 'Kennt er alle Angebote?' }
]);

const ST11_INFO = ST('Wenn einer mehr weiß', 'Prinzipal und Agent', 8, ...AC[1], [
  { id: 'i2e', ref: 'Asymmetrie', pts: 1, ein: 1,
    q: 'Unter dem glänzenden Lack ist Rost. Der Verkäufer weiß es, die Käuferin nicht. Wie nennt man eine solche Lage?',
    scene: SN('gebraucht'),
    ui: MC(['Asymmetrische Information: Einer weiß mehr als der andere', ['Vollständiger Wettbewerb', 'Dazu müssten alle alles wissen.'], ['Zufall', 'Der Verkäufer kennt den Rost.']],
      'Der Auftraggeber heißt <b>Prinzipal</b>, wer für ihn handelt oder mehr weiß, <b>Agent</b>. Der Agent kann seinen Vorsprung ausnutzen.'),
    hint: 'Wer sieht die roten Stellen?' },
  { id: 'i2a', ref: 'Formen', pts: 4,
    q: '<b>Adverse Selektion</b>: Eine Eigenschaft bleibt vor dem Vertrag verborgen. <b>Moral Hazard</b>: Ein Verhalten bleibt nach dem Vertrag verborgen. Ordne zu.',
    scene: SS('gebraucht'),
    ui: CL(['adverse Selektion', 'moral hazard'], [['Der Verkäufer verschweigt einen Unfallschaden', 0, 'Die Eigenschaft besteht schon vor dem Kauf.'], ['Mit Vollkasko fährt jemand sorgloser', 1, 'Das Verhalten ändert sich nach dem Vertrag.'], ['Vor allem Kranke schließen eine Zusatzversicherung ab', 0, 'Die Versicherung kennt den Gesundheitszustand nicht.'], ['Ein Angestellter arbeitet langsamer, sobald niemand hinsieht', 1, 'Verborgenes Handeln nach Vertragsschluss.']],
      'Weil Käufer schlechte Qualität fürchten, zahlen sie wenig, und gute Wagen verschwinden vom Markt (George Akerlof, 1970).'),
    hint: 'Liegt das Problem vor oder nach der Unterschrift?' },
  { id: 'i2b', ref: 'Abhilfe', pts: 3,
    q: 'Was hilft gegen die Probleme ungleicher Information?',
    scene: SS('gebraucht'),
    ui: Task.multi({ items: [{ t: 'Garantie oder Prüfsiegel für den Wagen', ok: 1 }, { t: 'Selbstbeteiligung bei Versicherungen', ok: 1 }, { t: 'Leistungsprämie für Beschäftigte', ok: 1 }, { t: 'Gar keine Verträge mehr schließen', fb: 'Dann gäbe es auch keine Vorteile aus dem Tausch.' }],
      ok: 'Signale (Garantie), Anreize (Prämie) und eigene Beteiligung am Schaden gleichen den Informationsvorsprung teilweise aus.' }),
    hint: 'Drei Möglichkeiten stimmen.' }
]);

const ST11_SPIEL = ST('Das Gefangenendilemma', 'Spieltheorie', 9, ...AC[2], [
  { id: 'i3e', ref: 'Wettlauf', pts: 1, ein: 1,
    q: 'Zwei Eisstände stellen immer größere Werbeschilder auf. Am Ende sind die Kunden genauso verteilt wie vorher. Was ist passiert?',
    scene: SN('werbung'),
    ui: MC(['Beide haben Geld ausgegeben und nichts gewonnen', ['Beide haben viele neue Kunden', 'Die vier Kunden bleiben gleich verteilt.'], ['Nur einer hat verloren', 'Beide Münzstapel schrumpfen.']],
      'Jeder handelt für sich vernünftig, gemeinsam stehen sie schlechter da. Solche Lagen untersucht die <b>Spieltheorie</b>.'),
    hint: 'Sieh dir die Münzstapel an.' },
  { id: 'i3a', ref: 'Nash', pts: 3,
    q: 'Gewinne (links, rechts) in Hundert Euro:' + tab(['', 'rechts wenig Werbung', 'rechts viel Werbung'], [['links wenig', '5 | 5', '2 | 7'], ['links viel', '7 | 2', '3 | 3']]) + 'Ein <b>Nash-Gleichgewicht</b> liegt vor, wenn keiner allein durch Wechseln besser wird. Wo liegt es?',
    scene: SS('werbung'),
    ui: MC(['Beide viel Werbung (3 | 3)', ['Beide wenig Werbung (5 | 5)', 'Hier würde jeder durch einen Wechsel zu „viel“ auf 7 kommen.'], ['Links wenig, rechts viel (2 | 7)', 'Links würde zu „viel“ wechseln und 3 statt 2 bekommen.']],
      '„Viel Werbung“ ist für beide eine <b>dominante Strategie</b>: Sie bringt mehr, egal was der andere tut.'),
    hint: 'Prüfe jedes Feld: Würde einer allein wechseln wollen?' },
  { id: 'i3b', ref: 'Pareto', pts: 3,
    q: 'Ein Ergebnis ist <b>pareto-optimal</b>, wenn sich keiner verbessern kann, ohne dass ein anderer verliert. Ist das Nash-Gleichgewicht (3 | 3) pareto-optimal?',
    scene: SS('werbung'),
    ui: MC(['Nein, bei (5 | 5) stünden beide besser', ['Ja, weil es ein Gleichgewicht ist', 'Gleichgewicht heißt nicht, dass es das beste gemeinsame Ergebnis ist.'], ['Ja, weil beide gleich viel haben', 'Gleich viel ist nicht dasselbe wie das Beste.']],
      'Das ist das <b>Gefangenendilemma</b>: Ohne verlässliche Absprache landen beide im schlechteren Gleichgewicht. Institutionen wie Verträge oder Vertrauen können heraushelfen.'),
    hint: 'Gibt es ein Feld, in dem beide mehr haben?' },
  { id: 'i3c', ref: 'Koordination', pts: 3,
    q: 'Zwei Autos kommen sich entgegen. Fahren beide rechts oder beide links, geht alles gut, sonst kracht es. Wie viele Nash-Gleichgewichte hat dieses <b>Koordinationsspiel</b>?',
    scene: SS('werbung'),
    ui: MC(['Zwei: beide rechts oder beide links', ['Keines', 'Wer beide rechts fährt, will nicht wechseln.'], ['Nur eines: beide rechts', 'Auch beide links funktioniert, wie in Großbritannien.']],
      'Hier hilft eine einfache Regel, die alle kennen: In Deutschland gilt das Rechtsfahrgebot. Eine Institution löst das Spiel.'),
    hint: 'In welchen Fällen gibt es keinen Grund zu wechseln?' }
]);

Object.assign(KAP, {
  'wr11-ordnung': { st: [ST11_PREIS, ST11_ORDNUNG, ST11_SOZIAL, ST11_STAAT], n: 1, kap: 'Die Wirtschaftsordnung als Handlungsrahmen', name: 'Ordnungs-Werkstatt', h1: 'Ordnungs-<span>Werkstatt</span>', home: 'wirtschaft11.html', klasse: 'Wirtschaft und Recht 11', next: ['wr11-recht.html', '2'],
    lead: 'Wer entscheidet, was hergestellt wird? Preise, Pläne und ein Staat, der auffängt.', hero: h => new Schnitt(h, { s: 'netz' }), cap: 'Freiheit auf dem Seil, Sicherheit im Netz.' },
  'wr11-recht': { st: [ST11_GERECHT, ST11_RSTAAT, ST11_GLIED, ST11_QUELLE], n: 2, kap: 'Recht als Handlungsrahmen', name: 'Rechtsstaats-Werkstatt', h1: 'Rechtsstaats-<span>Werkstatt</span>', home: 'wirtschaft11.html', klasse: 'Wirtschaft und Recht 11', next: ['wr11-welt.html', '3'],
    lead: 'Was ist gerecht, was schützt vor Willkür, und woher kommt das Recht?', hero: h => new Schnitt(h, { s: 'gericht' }), cap: 'Auch der Staat muss sich vor Gericht verantworten.' },
  'wr11-welt': { st: [ST11_HANDEL, ST11_SCHUTZ, ST11_WECHSEL, ST11_TREND], n: 3, kap: 'Internationale Verflechtung und Zukunftstrends', name: 'Welthandels-Werkstatt', h1: 'Welthandels-<span>Werkstatt</span>', home: 'wirtschaft11.html', klasse: 'Wirtschaft und Recht 11', next: null,
    lead: 'Warum Länder handeln, wie sie sich schützen, was Wechselkurse bewirken und welche Trends kommen.', hero: h => new Schnitt(h, { s: 'handel' }), cap: 'Stoff gegen Saft: Beide haben mehr.' },
  'wr11w-kapital': { st: [ST11_KMARKT, ST11_PAPIERE, ST11_STREU], n: 4, kap: 'Kapitalmarkt und Geldanlage', name: 'Anlage-Werkstatt', h1: 'Anlage-<span>Werkstatt</span>', home: 'wirtschaft11-wwg.html', klasse: 'Wirtschaft und Recht 11', next: ['wr11w-spiel.html', '5'],
    lead: 'Wie Erspartes zu Fabriken wird, was Aktie und Anleihe unterscheidet und warum man streut.', hero: h => new Schnitt(h, { s: 'eier' }), cap: 'Nicht alle Eier in einen Korb.' },
  'wr11w-spiel': { st: [ST11_INST, ST11_INFO, ST11_SPIEL], n: 5, kap: 'Handeln aus institutionenökonomischer Sicht', name: 'Spiel-Werkstatt', h1: 'Spiel-<span>Werkstatt</span>', home: 'wirtschaft11-wwg.html', klasse: 'Wirtschaft und Recht 11', next: null,
    lead: 'Regeln, die Kosten sparen, Wissensvorsprünge und Spiele, in denen Vernunft in die Falle führt.', hero: h => new Schnitt(h, { s: 'werbung' }), cap: 'Beide werben mehr, keiner gewinnt.' }
});

/* ===== Wirtschaft und Recht 11: Ausbau (23.12.2026) – je Station eine weitere Folie ===== */
ST11_GERECHT.steps.push({ id: 'r1b', ref: 'Gleichheit', pts: 3,
  q: 'Art. 3 GG: „Alle Menschen sind vor dem Gesetz gleich.“ Familien mit Kindern zahlen trotzdem weniger Einkommensteuer als Kinderlose mit gleichem Lohn. Ist das erlaubt?',
  scene: SS('kuchen'),
  ui: MC(['Ja, es gibt einen sachlichen Grund: Kinder kosten Geld', ['Nein, jede Ungleichbehandlung ist verboten', 'Verboten ist nur die willkürliche, also grundlose Ungleichbehandlung.'], ['Ja, der Staat darf Menschen beliebig unterschiedlich behandeln', 'Ohne sachlichen Grund wäre es Willkür.']],
    'Der Gleichheitssatz verlangt: <b>Gleiches gleich, Ungleiches ungleich</b> behandeln. Unterschiede brauchen einen sachlichen Grund.'),
  hint: 'Unterscheiden sich die beiden Lagen in etwas Wesentlichem?' });
ST11_RSTAAT.steps.push({ id: 'r2b', ref: 'Gewalten', pts: 4,
  q: 'Welche Staatsgewalt handelt hier: <b>Legislative</b> (Gesetze geben), <b>Exekutive</b> (ausführen) oder <b>Judikative</b> (Recht sprechen)?',
  scene: SS('gericht'),
  ui: CL(['Legislative', 'Exekutive', 'Judikative'], [['Der Bundestag beschließt ein Gesetz', 0, 'Das Parlament gibt Gesetze.'], ['Die Polizei kontrolliert den Verkehr', 1, 'Sie führt Gesetze aus.'], ['Das Finanzamt verschickt einen Steuerbescheid', 1, 'Eine Behörde wendet das Gesetz an.'], ['Das Amtsgericht verurteilt einen Dieb', 2, 'Gerichte sprechen Recht.']],
    'Die Gewalten kontrollieren sich gegenseitig, so kann keine allein alle Macht ausüben.'),
  hint: 'Wer macht die Regel, wer setzt sie um, wer entscheidet im Streit?' });
ST11_QUELLE.steps.push({ id: 'r4b', ref: 'Rang', pts: 3,
  q: 'Rechtsnormen haben einen Rang: Eine niedrigere darf einer höheren nicht widersprechen. Ordne von oben nach unten.',
  scene: SS('drohne'),
  ui: OR(['Grundgesetz', 'Bundesgesetz, etwa das BGB', 'Rechtsverordnung eines Ministeriums', 'Satzung einer Gemeinde, etwa über die Müllabfuhr'],
    'Recht der Europäischen Union geht in seinem Bereich dem deutschen Recht in der Anwendung vor.'),
  hint: 'Die Verfassung steht ganz oben.' });
ST11_SCHUTZ.steps.push({ id: 'w2b', ref: 'Gegenzoll', pts: 3,
  q: 'Ein Land erhebt hohe Zölle auf Stahl aus Europa. Die EU antwortet mit Zöllen auf Waren aus diesem Land. Was ist die wahrscheinliche Folge?',
  scene: SS('zoll'),
  ui: MC(['Ein Handelskonflikt: Waren werden auf beiden Seiten teurer, beide handeln weniger', ['Beide Länder werden reicher', 'Zölle verteuern den Handel für beide.'], ['Nur das andere Land verliert', 'Auch europäische Käufer und Exporteure zahlen drauf.']],
    'Am Ende zahlen meist die Verbraucher die Zölle über höhere Preise.'),
  hint: 'Was passiert, wenn beide Seiten Hürden errichten?' });
ST11_TREND.steps.push({ id: 'w4b', ref: 'Fachkräfte', pts: 3,
  q: 'Wegen des demografischen Wandels fehlen in vielen Berufen Fachkräfte. Was kann helfen?',
  scene: SS('zukunft'),
  ui: Task.multi({ items: [{ t: 'Zuwanderung von Fachkräften', ok: 1 }, { t: 'Maschinen und KI übernehmen Routinearbeit', ok: 1 }, { t: 'Mehr Menschen arbeiten in Vollzeit oder länger', ok: 1 }, { t: 'Weniger Ausbildungsplätze anbieten', fb: 'Damit gäbe es noch weniger Fachkräfte.' }],
    ok: 'Die Trends hängen zusammen: Digitalisierung kann die Folgen des demografischen Wandels abmildern.' }),
  hint: 'Drei Antworten stimmen.' });
ST11_KMARKT.steps.push({ id: 'k1b', ref: 'Börse', pts: 3,
  q: 'An der <b>Börse</b> werden Wertpapiere gehandelt. Wodurch entsteht dort der Kurs einer Aktie?',
  scene: SS('kapital'),
  ui: MC(['Durch Angebot und Nachfrage: Wollen viele kaufen, steigt er', ['Die Regierung legt ihn fest', 'Der Staat bestimmt keine Aktienkurse.'], ['Er bleibt immer gleich', 'Kurse ändern sich laufend.']],
    'Die Börse ist ein Markt wie der Erdbeerstand, nur für Anteile an Unternehmen. Erwartungen über künftige Gewinne bewegen die Kurse.'),
  hint: 'Wie entsteht ein Preis auf jedem Markt?' });
ST11_PAPIERE.steps.push({ id: 'k2b', ref: 'Ertrag', pts: 3,
  q: 'Lea kauft 10 Aktien zu je 50&nbsp;€. Nach einem Jahr steht der Kurs bei 56&nbsp;€, und sie bekommt 2&nbsp;€ Dividende je Aktie. Wie viel hat sie insgesamt gewonnen?',
  scene: SS('aktie'),
  ui: NU('Ertrag', 80, '€', ['€', '%'], 'Kursgewinn 10 · 6&nbsp;€ = 60&nbsp;€, Dividende 10 · 2&nbsp;€ = 20&nbsp;€, zusammen 80&nbsp;€. Hätte der Kurs 6&nbsp;€ verloren, bliebe unterm Strich ein Verlust von 40&nbsp;€.', { tol: .001 }),
  hint: 'Kursgewinn plus Dividende, jeweils mal 10.' });

/* ===== Wirtschaft und Recht 12 – selbst geschrieben, 23.12.2026 =====
   Grundlegendes Niveau; Stationen „Vertiefung (eA)“ für das erhöhte Anforderungsniveau. Szenen: schnitt/ws12.js (und ws11.js). */

/* ================= 12 · LB 1: Betriebswirtschaft ================= */
const ST12_ZIELE = ST('Ziele und Anspruchsgruppen', 'Stakeholder, Zielkonflikte', 6, ...AC[0], [
  { id: 'u1e', ref: 'Stakeholder', pts: 1, ein: 1,
    q: 'Alle ziehen an der Fabrik, jeder in seine Richtung. Menschen und Gruppen, die Ansprüche an ein Unternehmen haben, heißen <b>Stakeholder</b> (Anspruchsgruppen). Was will die Eigentümerin mit den Münzen vor allem?',
    scene: SN('stakeholder'),
    ui: MC(['Gewinn für ihr eingesetztes Kapital', ['Möglichst niedrige Preise', 'Das wünschen sich die Kunden.'], ['Ruhe und saubere Luft', 'Das wollen vor allem die Anwohner.']],
      'Eigentümer (<b>Shareholder</b>) wollen Gewinn, Beschäftigte sichere Arbeit und gute Löhne, Kunden gute und günstige Produkte, Anwohner eine saubere Umgebung, der Staat Steuern und Arbeitsplätze.'),
    hint: 'Wofür hat sie ihr Geld in das Unternehmen gesteckt?' },
  { id: 'u1a', ref: 'Ziele', pts: 4,
    q: 'Unternehmen verfolgen ökonomische, ökologische und soziale Ziele. Ordne zu.',
    scene: SS('stakeholder'),
    ui: CL(['ökonomisch', 'ökologisch', 'sozial'], [['den Marktanteil auf 15&nbsp;% steigern', 0, 'Es geht um Erfolg am Markt.'], ['den CO₂-Ausstoß halbieren', 1, 'Umweltziel.'], ['einen Betriebskindergarten eröffnen', 2, 'Ziel für die Beschäftigten.'], ['den Gewinn um 5&nbsp;% erhöhen', 0, 'Klassisches Ertragsziel.']],
      'Die Ziele können sich ergänzen, aber auch widersprechen.'),
    hint: 'Geld, Umwelt oder Menschen?' },
  { id: 'u1b', ref: 'Zielkonflikt', pts: 3,
    q: 'Eine neue Filteranlage senkt die Abgase, kostet aber viel Geld. Welche Ziele stehen hier im Konflikt?',
    scene: SS('stakeholder'),
    ui: MC(['Gewinn und Umweltschutz', ['Umweltschutz und Gesundheit der Anwohner', 'Beides spricht für den Filter.'], ['Gar keine', 'Die Kosten schmälern den Gewinn.']],
      'Ein <b>Zielkonflikt</b> liegt vor, wenn das Erreichen eines Ziels ein anderes erschwert. Auf lange Sicht kann sich Umweltschutz aber auch lohnen, etwa durch zufriedene Kunden.'),
    hint: 'Wer gewinnt, wer zahlt?' }
]);

const ST12_BEP = ST('Die Gewinnschwelle', 'Fixkosten, variable Kosten, Break-even', 8, ...AC[1], [
  { id: 'u2e', ref: 'Kosten', pts: 1, ein: 1,
    q: '<b>Fixkosten</b> fallen an, egal wie viel man herstellt (Miete, Maschinen). <b>Variable Kosten</b> steigen mit jeder Einheit (Material). Wo beginnt die schwarze Kostenlinie im Bild?',
    scene: SN('breakeven'),
    ui: MC(['Bei den Fixkosten, schon bei null Stück', ['Bei null', 'Auch ohne ein einziges Stück muss die Miete bezahlt werden.'], ['Erst bei 500 Stück', 'Dort schneiden sich die Linien.']],
      'Die rote <b>Erlöslinie</b> (Preis mal Menge) beginnt dagegen bei null. Links vom Schnittpunkt macht das Unternehmen Verlust, rechts Gewinn.'),
    hint: 'Sieh dir die Linie „fix“ an.' },
  { id: 'u2a', ref: 'Berechnung', pts: 4,
    q: 'Fixkosten 6&nbsp;000&nbsp;€, variable Kosten 8&nbsp;€ je Stück, Verkaufspreis 20&nbsp;€. Ab wie vielen Stück deckt der Erlös die Kosten?',
    scene: SS('breakeven'),
    ui: NU('Gewinnschwelle', 500, 'Stück', ['Stück', '€'], 'Jedes Stück bringt 20 − 8 = 12&nbsp;€ <b>Deckungsbeitrag</b>. 6&nbsp;000 / 12 = 500 Stück. Das ist der <b>Break-even-Point</b>.', { tol: .001 }),
    hint: 'Wie viel bleibt pro Stück übrig, um die Fixkosten zu decken?' },
  { id: 'u2b', ref: 'Preis', pts: 3,
    q: 'Das Unternehmen senkt den Preis von 20 auf 18&nbsp;€. Was passiert mit der Gewinnschwelle?',
    scene: SS('breakeven'),
    ui: MC(['Sie steigt: Es müssen 600 Stück verkauft werden', ['Sie sinkt auf 400 Stück', 'Der Deckungsbeitrag wird kleiner, nicht größer.'], ['Sie bleibt bei 500 Stück', 'Der Deckungsbeitrag ändert sich.']],
      '6&nbsp;000 / (18 − 8) = 600. Ein niedrigerer Preis lohnt sich nur, wenn dadurch deutlich mehr verkauft wird.'),
    hint: 'Neuer Deckungsbeitrag: 18 − 8.' }
]);

const ST12_INVEST = ST('Investieren und finanzieren', 'Amortisation, Finanzierungsarten, Rentabilität', 9, ...AC[2], [
  { id: 'u3e', ref: 'Amortisation', pts: 1, ein: 1,
    q: 'Ein neuer Ofen kostet 40&nbsp;000&nbsp;€ und bringt jedes Jahr 10&nbsp;000&nbsp;€ zurück. Im Bild füllt sich der Stapel Jahr für Jahr. Nach wie vielen Jahren ist der Preis wieder eingespielt?',
    scene: SN('ofen'),
    ui: MC(['Nach 4 Jahren', ['Nach 1 Jahr', 'Dann wären erst 10&nbsp;000&nbsp;€ zurück.'], ['Nach 10 Jahren', 'Das wäre bei 4&nbsp;000&nbsp;€ im Jahr der Fall.']],
      'Die <b>Amortisationsdauer</b> ist Anschaffungskosten geteilt durch den jährlichen Rückfluss. Je kürzer, desto geringer das Risiko. Sie ist eine <b>statische Investitionsrechnung</b>, weil sie Zinsen und den Zeitpunkt der Zahlungen nicht berücksichtigt.'),
    hint: 'Zählt die Sonnen bis zum vollen Stapel.' },
  { id: 'u3a', ref: 'Vergleich', pts: 3,
    q: 'Zwei Öfen stehen zur Wahl:' + tab(['', 'Ofen A', 'Ofen B'], [['Preis', '40&nbsp;000&nbsp;€', '30&nbsp;000&nbsp;€'], ['Rückfluss je Jahr', '10&nbsp;000&nbsp;€', '6&nbsp;000&nbsp;€']]) + 'Welcher amortisiert sich schneller?',
    scene: SS('ofen'),
    ui: MC(['Ofen A, nach 4 statt 5 Jahren', ['Ofen B, weil er billiger ist', 'Billiger heißt nicht schneller eingespielt: 30&nbsp;000 / 6&nbsp;000 = 5.'], ['Beide gleich schnell', 'Rechne beide aus.']],
      'Neben der Amortisation vergleicht man auch Kosten und Gewinne je Jahr. Am Ende zählen oft auch Dinge ohne Preisschild, etwa Zuverlässigkeit.'),
    hint: 'Preis geteilt durch Rückfluss, für beide.' },
  { id: 'u3b', ref: 'Finanzierung', pts: 4,
    q: 'Woher kommt das Geld für den Ofen? Ordne zu: <b>Eigenkapital</b> gehört den Eigentümern, <b>Fremdkapital</b> ist geliehen.',
    scene: SS('ofen'),
    ui: CL(['Eigenkapital', 'Fremdkapital'], [['Ein Bankkredit über 25&nbsp;000&nbsp;€', 1, 'Muss mit Zinsen zurückgezahlt werden.'], ['Die Inhaberin legt Ersparnisse ein', 0, 'Eigenes Geld der Eigentümerin.'], ['Gewinne der Vorjahre bleiben im Betrieb', 0, 'Selbstfinanzierung aus dem Gewinn.'], ['Der Lieferant gibt drei Monate Zahlungsziel', 1, 'Ein kurzer Lieferantenkredit.']],
      'Kommt Geld von außen (Einlage, Kredit), spricht man von <b>Außenfinanzierung</b>, stammt es aus dem eigenen Geschäft (einbehaltene Gewinne), von <b>Innenfinanzierung</b>.'),
    hint: 'Muss das Geld an jemanden zurückgezahlt werden?' },
  { id: 'u3c', ref: 'Rentabilität', pts: 3,
    q: 'Die Bäckerei macht 20&nbsp;000&nbsp;€ Gewinn, das Eigenkapital beträgt 200&nbsp;000&nbsp;€. Wie hoch ist die <b>Eigenkapitalrentabilität</b> (Gewinn geteilt durch Eigenkapital)?',
    scene: SS('ofen'),
    ui: NU('Rentabilität', 10, '%', ['%', '€'], '20&nbsp;000 / 200&nbsp;000 = 0,10 = 10&nbsp;%. Die Eigentümerin vergleicht das mit dem, was ihr Geld anderswo bringen würde.'),
    hint: 'Teilen und mit 100 malnehmen.' }
]);

const ST12_BWL_EA = ST('Vertiefung (eA): Bilanz und Strategie', 'Kapitalstruktur, Hebel, SWOT', 8, ...AC[3], [
  { id: 'u4a', ref: 'Bilanz', pts: 2,
    q: EA + ' Eine <b>Bilanz</b> stellt links das Vermögen (Aktiva) und rechts dessen Herkunft (Passiva: Eigen- und Fremdkapital) gegenüber. Die Firma kauft eine Maschine auf Kredit. Was passiert mit der Waage?',
    scene: SN('bilanz'),
    ui: MC(['Beide Seiten wachsen gleich, die Bilanz bleibt ausgeglichen', ['Nur die Aktiva wachsen', 'Der Kredit erscheint auf der Passivseite.'], ['Das Eigenkapital steigt', 'Die Maschine ist geliehen finanziert.']],
      'Aktiva und Passiva sind immer gleich groß: Jedes Vermögen ist irgendwie finanziert.'),
    hint: 'Woher kommt das Geld für die Maschine?' },
  { id: 'u4b', ref: 'Quote', pts: 3,
    q: EA + ' Bilanzsumme 500&nbsp;000&nbsp;€, davon Eigenkapital 150&nbsp;000&nbsp;€. Wie hoch ist die <b>Eigenkapitalquote</b>?',
    scene: SS('bilanz'),
    ui: NU('Quote', 30, '%', ['%', '€'], '150&nbsp;000 / 500&nbsp;000 = 30&nbsp;%. Eine hohe Quote macht unabhängig von Banken und hilft in Krisen.'),
    hint: 'Eigenkapital geteilt durch Bilanzsumme.' },
  { id: 'u4c', ref: 'Leverage', pts: 3,
    q: EA + ' Eine Investition bringt 8&nbsp;% Rendite auf das eingesetzte Kapital, ein Kredit kostet 4&nbsp;% Zins. Was bewirkt es, mehr Fremdkapital aufzunehmen?',
    scene: SS('bilanz'),
    ui: MC(['Die Eigenkapitalrentabilität steigt, aber auch das Risiko', ['Die Eigenkapitalrentabilität sinkt sicher', 'Solange die Rendite über dem Zins liegt, steigt sie.'], ['Es ändert gar nichts', 'Die Differenz von 4 Prozentpunkten kommt den Eigentümern zugute.']],
      'Das ist der <b>Leverage-Effekt</b> (Hebel). Sinkt die Rendite unter den Zins, kehrt er sich um und vergrößert die Verluste.'),
    hint: 'Vergleiche Rendite und Zins.' },
  { id: 'u4d', ref: 'SWOT', pts: 4,
    q: EA + ' Eine <b>SWOT-Analyse</b> sammelt Stärken und Schwächen im Unternehmen sowie Chancen und Risiken in seiner Umwelt. Ordne zu.',
    scene: SS('stakeholder'),
    ui: CL(['Stärke', 'Schwäche', 'Chance', 'Risiko'], [['Treue Stammkunden', 0, 'Innerer Vorteil.'], ['Veraltete Maschinen', 1, 'Innerer Nachteil.'], ['Ein Neubaugebiet entsteht nebenan', 2, 'Äußere Möglichkeit.'], ['Eine Supermarktkette eröffnet gegenüber', 3, 'Äußere Bedrohung.']],
      'Aus der SWOT-Analyse leitet ein Unternehmen seine <b>Strategie</b> ab: Stärken nutzen, um Chancen zu ergreifen.'),
    hint: 'Liegt es im Betrieb oder draußen? Ist es gut oder schlecht?' }
]);

/* ================= 12 · LB 2.1/2.2: Gesamtwirtschaftliche Lage, Wachstum, Beschäftigung ================= */
const ST12_VIERECK = ST('Das magische Viereck', 'vier Ziele der Wirtschaftspolitik', 7, ...AC[0], [
  { id: 'v1e', ref: 'Ziele', pts: 1, ein: 1,
    q: 'Das Stabilitätsgesetz von 1967 nennt vier Ziele für den Staat. Der Jongleur hält vier Bälle in der Luft. Was passiert, als er nach dem roten greift?',
    scene: SN('jongleur'),
    ui: MC(['Ein anderer Ball fällt herunter', ['Er fängt alle vier mühelos', 'Ein Ball fällt.'], ['Er hört auf zu jonglieren', 'Er hebt den Ball auf und macht weiter.']],
      'Man nennt die vier Ziele <b>magisches Viereck</b>, weil es fast Zauberei wäre, alle gleichzeitig zu erreichen.'),
    hint: 'Schau auf den Boden.' },
  { id: 'v1a', ref: 'Messung', pts: 4,
    q: 'Woran misst man die vier Ziele? Ordne jedem Ziel seinen Maßstab zu.',
    scene: SS('jongleur'),
    ui: MA([['stabiles Preisniveau', 'Inflationsrate um 2&nbsp;%'], ['hoher Beschäftigungsstand', 'niedrige Arbeitslosenquote'], ['außenwirtschaftliches Gleichgewicht', 'ausgeglichene Exporte und Importe'], ['angemessenes Wachstum', 'stetig steigendes reales BIP']],
      'Oft kommen heute weitere Ziele dazu: gerechte Einkommensverteilung und Schutz der Umwelt. Dann spricht man vom magischen Sechseck.'),
    hint: 'Welche Zahl verrät, ob das Ziel erreicht ist?' },
  { id: 'v1b', ref: 'Konflikt', pts: 3,
    q: 'Der Staat kurbelt mit viel Geld die Nachfrage an, damit mehr Menschen Arbeit finden. Welches Ziel kann dabei leiden?',
    scene: SS('jongleur'),
    ui: MC(['Die Preisniveaustabilität, weil steigende Nachfrage die Preise treibt', ['Der hohe Beschäftigungsstand', 'Den will er ja gerade fördern.'], ['Keines', 'Mehr Nachfrage kann die Preise steigen lassen.']],
      'Ein klassischer <b>Zielkonflikt</b>. Andere Ziele ergänzen sich: Wachstum schafft meist auch Arbeitsplätze.'),
    hint: 'Was passiert mit Preisen, wenn alle mehr kaufen wollen?' }
]);

const ST12_ZYKLUS = ST('Auf und ab der Konjunktur', 'Phasen und Indikatoren', 7, ...AC[1], [
  { id: 'v2e', ref: 'Konjunktur', pts: 1, ein: 1,
    q: 'Die gestrichelte Linie zeigt den langfristigen <b>Trend</b> des BIP, die rote Welle die tatsächliche Entwicklung. Wie heißen diese Schwankungen um den Trend?',
    scene: SN('zyklus'),
    ui: MC(['Konjunktur', ['Strukturwandel', 'Der ist eine dauerhafte Veränderung, keine Welle.'], ['Inflation', 'Die betrifft Preise.']],
      'Ein <b>Konjunkturzyklus</b> dauert meist einige Jahre.'),
    hint: 'Ein Auf und Ab, das sich wiederholt.' },
  { id: 'v2a', ref: 'Phasen', pts: 3,
    q: 'Bringe die Phasen eines Zyklus in die richtige Reihenfolge, beginnend am Tiefpunkt.',
    scene: SS('zyklus'),
    ui: OR(['Tiefstand (Depression): wenig Aufträge, hohe Arbeitslosigkeit', 'Aufschwung (Expansion): Aufträge und Produktion steigen', 'Hochkonjunktur (Boom): Kapazitäten ausgelastet, Preise steigen', 'Abschwung (Rezession): Nachfrage und Produktion sinken'],
      'Danach beginnt der Zyklus von vorn.'),
    hint: 'Das Auto fährt die Welle entlang.' },
  { id: 'v2b', ref: 'Indikatoren', pts: 4,
    q: 'Manche Zahlen zeigen die Konjunktur früh, andere erst später. Ordne zu.',
    scene: SS('zyklus'),
    ui: CL(['Frühindikator', 'Präsenzindikator', 'Spätindikator'], [['Auftragseingänge der Industrie', 0, 'Heute bestellt, morgen produziert.'], ['Geschäftsklima-Umfrage unter Unternehmen', 0, 'Erwartungen gehen voraus.'], ['Produktion und BIP', 1, 'Sie zeigen die aktuelle Lage.'], ['Arbeitslosenquote', 2, 'Unternehmen stellen erst ein, wenn der Aufschwung sicher ist.']],
      'Wer handeln will, braucht Frühindikatoren. Spätindikatoren bestätigen, was schon geschehen ist.'),
    hint: 'Was passiert zuerst: Bestellung, Produktion oder Einstellung?' }
]);

const ST12_ARBEIT = ST('Arbeit für alle', 'Arten der Arbeitslosigkeit, Fiskalpolitik', 8, ...AC[2], [
  { id: 'v3e', ref: 'antizyklisch', pts: 1, ein: 1,
    q: 'Bauarbeiter sitzen ohne Aufträge da. Dann gibt der Staat Geld für eine Brücke, und sie arbeiten wieder. Wann setzt der Staat sein Geld so ein?',
    scene: SN('arbeit'),
    ui: MC(['Im Abschwung, um die fehlende Nachfrage auszugleichen', ['Im Boom, wenn alle Firmen ausgelastet sind', 'Dann würde er die Preise zusätzlich treiben.'], ['Nie, das ist verboten', 'Staatliche Aufträge sind ein übliches Mittel.']],
      'Das ist <b>antizyklische Fiskalpolitik</b> nach John Maynard Keynes: in der Krise mehr ausgeben oder Steuern senken, im Boom sparen.'),
    hint: 'Gegen den Zyklus arbeiten.' },
  { id: 'v3a', ref: 'Arten', pts: 4,
    q: 'Ordne jede Form der Arbeitslosigkeit ihrer Ursache zu.',
    scene: SS('arbeit'),
    ui: MA([['konjunkturell', 'Im Abschwung fehlen Aufträge'], ['strukturell', 'Ein ganzer Wirtschaftszweig schrumpft, die Qualifikation passt nicht mehr'], ['friktionell', 'Kurze Suche beim Wechsel von einer Stelle zur nächsten'], ['saisonal', 'Im Winter ruht die Arbeit auf dem Bau']],
      'Die Ursache bestimmt die Abhilfe: Gegen strukturelle Arbeitslosigkeit helfen Weiterbildung und Umschulung, nicht Konjunkturprogramme.'),
    hint: 'Konjunktur, Struktur, Wechsel oder Jahreszeit?' },
  { id: 'v3b', ref: 'Angebot', pts: 3,
    q: 'Andere Ökonomen setzen auf <b>angebotsorientierte Politik</b>. Welche Maßnahme passt dazu?',
    scene: SS('arbeit'),
    ui: MC(['Steuern für Unternehmen senken und Vorschriften vereinfachen, damit sie investieren', ['Schecks an alle Haushalte verteilen', 'Das stärkt die Nachfrage, nicht das Angebot.'], ['Den Leitzins erhöhen', 'Das ist Geldpolitik der Zentralbank.']],
      'Angebotspolitik will dauerhaft gute Bedingungen für Unternehmen schaffen. Nachfragepolitik will Schwankungen kurzfristig glätten.'),
    hint: 'Wer soll mehr anbieten?' }
]);

const ST12_VWL_EA = ST('Vertiefung (eA): Wachstum messen', 'nominal und real', 6, ...AC[3], [
  { id: 'v4a', ref: 'real', pts: 3,
    q: EA + ' Im zweiten Jahr gibt es dieselben zehn Brote, nur teurer, im dritten zwölf Brote zum neuen Preis. In welchem Jahr wächst die Wirtschaft <b>real</b>?',
    scene: SN('wachstum'),
    ui: MC(['Im dritten: Es wird mehr hergestellt', ['Im zweiten: Der Umsatz steigt', 'Er steigt nur, weil die Preise steigen. Das ist nominales Wachstum.'], ['In keinem', 'Im dritten Jahr gibt es zwei Brote mehr.']],
      '<b>Nominales BIP</b>: zu heutigen Preisen. <b>Reales BIP</b>: Preissteigerungen herausgerechnet. Nur reales Wachstum bedeutet mehr Güter.'),
    hint: 'Zählt die Brote.' },
  { id: 'v4b', ref: 'Rate', pts: 3,
    q: EA + ' Das nominale BIP wächst um 5&nbsp;%, die Preise steigen um 3&nbsp;%. Wie groß ist das reale Wachstum ungefähr?',
    scene: SS('wachstum'),
    ui: NU('real', 2, '%', ['%', '€'], 'Ungefähr 5&nbsp;% − 3&nbsp;% = 2&nbsp;%.'),
    hint: 'Preissteigerung abziehen.' },
  { id: 'v4c', ref: 'Quellen', pts: 3,
    q: EA + ' Was lässt eine Wirtschaft auf Dauer wachsen?',
    scene: SS('wachstum'),
    ui: Task.multi({ items: [{ t: 'Technischer Fortschritt und neue Ideen', ok: 1 }, { t: 'Gut ausgebildete Arbeitskräfte', ok: 1 }, { t: 'Investitionen in Maschinen und Infrastruktur', ok: 1 }, { t: 'Steigende Preise', fb: 'Sie erhöhen nur das nominale BIP.' }],
      ok: 'Wachstum allein sagt nichts über Umwelt und Lebensqualität. Deshalb fordern viele <b>qualitatives</b>, nachhaltiges Wachstum.' }),
    hint: 'Drei Antworten stimmen.' }
]);

/* ================= 12 · LB 2.3: Einkommen und soziale Sicherung ================= */
const ST12_VERTEIL = ST('Wie Einkommen verteilt ist', 'Lorenzkurve und Gini', 6, ...AC[0], [
  { id: 's1e', ref: 'Lorenz', pts: 1, ein: 1,
    q: 'Die Diagonale bedeutet: Jeder Haushalt hat gleich viel. Die rote <b>Lorenzkurve</b> zeigt die wirkliche Verteilung. Was bedeutet eine größere rote Fläche?',
    scene: SN('lorenz'),
    ui: MC(['Das Einkommen ist ungleicher verteilt', ['Alle verdienen mehr', 'Die Kurve zeigt Anteile, nicht die Höhe.'], ['Das Einkommen ist gleicher verteilt', 'Dann läge die Kurve näher an der Diagonale.']],
      'Je weiter die Kurve unter der Diagonale durchhängt, desto ungleicher.'),
    hint: 'Wo läge die Kurve bei völliger Gleichheit?' },
  { id: 's1a', ref: 'Lesen', pts: 3,
    q: 'Die ärmsten 50&nbsp;% der Haushalte erhalten zusammen 30&nbsp;% aller Einkommen. Was folgt daraus für die reicheren 50&nbsp;%?',
    scene: SS('lorenz'),
    ui: NU('Anteil', 70, '%', ['%', '€'], '100&nbsp;% − 30&nbsp;% = 70&nbsp;%. Auf der Lorenzkurve ist das der Punkt (50&nbsp;% | 30&nbsp;%).'),
    hint: 'Zusammen sind es immer 100 %.' },
  { id: 's1b', ref: 'Gini', pts: 3,
    q: 'Der <b>Gini-Koeffizient</b> fasst die Kurve in einer Zahl zusammen: 0 heißt völlige Gleichheit, 1 heißt, einer hat alles. Für die Nettoeinkommen in Deutschland liegt er bei etwa 0,3. Was bedeutet das?',
    scene: SS('lorenz'),
    ui: MC(['Eine mäßige Ungleichheit, näher an der Gleichheit als am Extrem', ['Völlige Gleichheit', 'Das wäre 0.'], ['Fast alles gehört einer Person', 'Das wäre nahe 1.']],
      'Vor Steuern und Sozialleistungen ist die Ungleichheit deutlich größer. Steuern und Transfers <b>verteilen um</b>.'),
    hint: 'Liegt 0,3 näher an 0 oder an 1?' }
]);

const ST12_SAEULEN = ST('Die Säulen der Sozialversicherung', 'Solidarprinzip', 7, ...AC[1], [
  { id: 's2e', ref: 'Schutz', pts: 1, ein: 1,
    q: 'Fünf Säulen tragen ein Dach, unter dem eine Familie trocken bleibt. Wogegen schützt die <b>Sozialversicherung</b>?',
    scene: SN('saeulen'),
    ui: MC(['Gegen große Lebensrisiken wie Krankheit, Alter oder Arbeitslosigkeit', ['Gegen schlechtes Wetter', 'Der Regen steht für die Risiken des Lebens.'], ['Gegen hohe Preise', 'Dafür ist die Zentralbank zuständig.']],
      'Die Sozialversicherung hat fünf Zweige. Arbeitnehmer und Arbeitgeber zahlen die Beiträge meist je zur Hälfte.'),
    hint: 'Was kann einen Menschen unverschuldet in Not bringen?' },
  { id: 's2a', ref: 'Zweige', pts: 4,
    q: 'Welcher Zweig hilft wann?',
    scene: SS('saeulen'),
    ui: MA([['Krankenversicherung', 'Arztbesuch und Krankenhaus'], ['Rentenversicherung', 'Einkommen im Alter'], ['Arbeitslosenversicherung', 'Geld nach dem Verlust der Stelle'], ['Pflegeversicherung', 'Hilfe, wenn jemand dauerhaft gepflegt werden muss'], ['Unfallversicherung', 'Unfall auf dem Weg zur Arbeit']],
      'Die Unfallversicherung bezahlen allein die Arbeitgeber, auch Schüler sind auf dem Schulweg versichert.'),
    hint: 'Der Name verrät das Risiko.' },
  { id: 's2b', ref: 'Solidarität', pts: 3,
    q: 'In der gesetzlichen Krankenversicherung richtet sich der Beitrag nach dem Einkommen, die Leistung nach dem Bedarf. Wie heißt dieser Grundsatz?',
    scene: SS('saeulen'),
    ui: MC(['Solidarprinzip', ['Äquivalenzprinzip', 'Dort entspräche der Beitrag dem eigenen Risiko, wie bei privaten Versicherungen.'], ['Leistungsprinzip', 'Die Behandlung hängt nicht vom Beitrag ab.']],
      'Gesunde zahlen für Kranke, Gutverdienende für Geringverdienende. Wer gar nichts hat, bekommt eine aus Steuern bezahlte <b>Grundsicherung</b>.'),
    hint: 'Alle für einen.' }
]);

const ST12_GENERATION = ST('Der Generationenvertrag', 'Umlage und Kapitaldeckung', 7, ...AC[2], [
  { id: 's3e', ref: 'Umlage', pts: 1, ein: 1,
    q: 'Junge Menschen tragen die Plattform, auf der die Alten sitzen. So funktioniert die gesetzliche Rente: Die Beiträge der heute Arbeitenden zahlen die heutigen Renten. Wie heißt dieses Verfahren?',
    scene: SN('generationen'),
    ui: MC(['Umlageverfahren', ['Kapitaldeckungsverfahren', 'Dabei spart jeder für seine eigene Rente an.'], ['Steuerverfahren', 'Die Rente wird vor allem aus Beiträgen bezahlt, der Staat gibt einen Zuschuss.']],
      'Weil die Generationen füreinander einstehen, spricht man vom <b>Generationenvertrag</b>.'),
    hint: 'Das Geld wird gleich wieder verteilt.' },
  { id: 's3a', ref: 'Demografie', pts: 3,
    q: 'Im Bild gehen Träger weg, und mehr Alte setzen sich dazu. Was bedeutet das für die Rente?',
    scene: SS('generationen'),
    ui: MC(['Weniger Beitragszahler müssen mehr Renten finanzieren', ['Die Renten werden von selbst sicherer', 'Die Last wird größer.'], ['Nichts', 'Die Träger beugen sich unter der Last.']],
      'Die Menschen leben länger, und es werden weniger Kinder geboren: der <b>demografische Wandel</b>.'),
    hint: 'Wie viele tragen, wie viele sitzen?' },
  { id: 's3b', ref: 'Reformen', pts: 4,
    q: 'Welche Stellschrauben gibt es? Ordne zu, wen sie vor allem belasten.',
    scene: SS('generationen'),
    ui: CL(['belastet die Jüngeren', 'belastet die Rentner'], [['höhere Rentenbeiträge', 0, 'Die Arbeitenden zahlen mehr.'], ['späterer Renteneintritt', 0, 'Wer jung ist, arbeitet länger.'], ['langsamer steigende Renten', 1, 'Die Rentner bekommen relativ weniger.'], ['mehr eigene Vorsorge mit Kapitaldeckung', 0, 'Die Jungen sparen zusätzlich.']],
      'Jede Reform verteilt Lasten. Ein weiterer Weg ist ein höherer Zuschuss aus Steuern, den dann alle tragen.'),
    hint: 'Wer muss mehr zahlen oder länger warten, wer bekommt weniger?' }
]);

const ST12_SOZ_EA = ST('Vertiefung (eA): Was ist sozial gerecht?', 'Gerechtigkeit, Grundeinkommen', 6, ...AC[3], [
  { id: 's4a', ref: 'Grundeinkommen', pts: 3,
    q: EA + ' Beim <b>bedingungslosen Grundeinkommen</b> bekäme jeder monatlich denselben Betrag, ohne Prüfung und ohne Pflicht zur Arbeit. Ordne die Argumente zu.',
    scene: SN('grundeinkommen'),
    ui: CL(['dafür', 'dagegen'], [['Niemand müsste sich vor einer Behörde rechtfertigen', 0, 'Weniger Bürokratie und Scham.'], ['Es wäre sehr teuer, die Steuern müssten stark steigen', 1, 'Die Finanzierung ist der Haupteinwand.'], ['Manche würden weniger arbeiten', 1, 'Der Anreiz zur Arbeit könnte sinken.'], ['Mehr Freiheit für Weiterbildung und Ehrenamt', 0, 'Zeit für anderes.']],
      'Versuche in kleinem Rahmen gab es, etwa in Finnland. Ob es im Großen trägt, ist umstritten.'),
    hint: 'Freiheit und Einfachheit gegen Kosten und Anreize.' },
  { id: 's4b', ref: 'Maßstab', pts: 3,
    q: EA + ' Das Grundeinkommen gibt allen dasselbe, egal was sie brauchen oder leisten. Welchem Maßstab folgt es?',
    scene: SS('grundeinkommen'),
    ui: MC(['Gleichheit', ['Bedarfsgerechtigkeit', 'Dann bekäme mehr, wer mehr braucht.'], ['Leistungsgerechtigkeit', 'Dann bekäme mehr, wer mehr leistet.']],
      'Der heutige Sozialstaat verbindet die Maßstäbe: Beiträge und Renten nach Leistung, Grundsicherung und Krankenbehandlung nach Bedarf, Bildung für Chancengleichheit.'),
    hint: 'Alle Stapel sind gleich hoch.' }
]);

/* ================= 12 · LB 3: Recht ================= */
const ST12_TECHNIK = ST('Das BGB lesen', 'Anspruchsgrundlage, Gutachtenstil', 7, ...AC[0], [
  { id: 'j1e', ref: 'Frage', pts: 1, ein: 1,
    q: 'Juristen prüfen einen Fall mit einer Leitfrage: „Wer will was von wem woraus?“ Was bedeutet dabei das „woraus“?',
    scene: SN('gutachten'),
    ui: MC(['Die Vorschrift, aus der sich der Anspruch ergibt, die Anspruchsgrundlage', ['Die Stadt, in der der Fall spielt', 'Der Ort ist meist gleichgültig.'], ['Das Geld, mit dem gezahlt wird', 'Es geht um die rechtliche Grundlage.']],
      'Ein <b>Anspruch</b> ist das Recht, von einem anderen ein Tun oder Unterlassen zu verlangen (§ 194 BGB). Ohne Anspruchsgrundlage kein Anspruch.'),
    hint: 'Aus welchem Paragrafen?' },
  { id: 'j1a', ref: 'Gutachten', pts: 4,
    q: 'Bringe die Schritte des <b>Gutachtenstils</b> in die richtige Reihenfolge.',
    scene: SS('gutachten'),
    ui: OR(['Obersatz: Anna könnte gegen Carl einen Anspruch auf Herausgabe aus § 985 BGB haben.', 'Definition: Dazu muss Anna Eigentümerin und Carl Besitzer ohne Recht zum Besitz sein.', 'Subsumtion: Der Sachverhalt wird mit den Merkmalen verglichen.', 'Ergebnis: Also hat Anna den Anspruch (oder nicht).'],
      'Im Gutachten steht das Ergebnis am Ende. Im <b>Urteilsstil</b> eines Gerichts steht es am Anfang, die Begründung folgt.'),
    hint: 'Frage, Maßstab, Anwendung, Antwort.' },
  { id: 'j1b', ref: 'Aufbau', pts: 3,
    q: 'Das BGB hat fünf Bücher: Allgemeiner Teil, Schuldrecht, Sachenrecht, Familienrecht, Erbrecht. Wo steht, wer Eigentümer einer Sache ist?',
    scene: SS('gutachten'),
    ui: MC(['Im Sachenrecht', ['Im Schuldrecht', 'Dort stehen Verträge und Schadensersatz.'], ['Im Familienrecht', 'Dort geht es um Ehe und Kinder.']],
      'Allgemeine Regeln stehen vorn „vor der Klammer“, etwa zur Geschäftsfähigkeit; besondere folgen in den späteren Büchern.'),
    hint: 'Eigentum gehört zu den Sachen.' }
]);

const ST12_EIGENTUM = ST('Eigentum und Besitz', 'Trennungsprinzip, Herausgabe', 8, ...AC[1], [
  { id: 'j2e', ref: 'Besitz', pts: 1, ein: 1,
    q: 'Anna leiht Ben ihr Rad. <b>Besitz</b> ist die tatsächliche Herrschaft über eine Sache, <b>Eigentum</b> die rechtliche. Was gilt, während Ben fährt?',
    scene: SN('fahrrad'),
    ui: MC(['Ben ist Besitzer, Anna bleibt Eigentümerin', ['Ben ist Eigentümer', 'Ausleihen macht nicht zum Eigentümer.'], ['Anna ist Besitzerin und Eigentümerin', 'Das Rad ist gerade bei Ben.']],
      'Der Eigentümer darf mit der Sache nach Belieben verfahren (§ 903 BGB). Der Besitzer hat sie nur in der Hand.'),
    hint: 'Wer hat das Rad, wem gehört es?' },
  { id: 'j2a', ref: 'Trennung', pts: 3,
    q: 'Beim Kauf unterscheidet das BGB zwei Geschäfte: den <b>Kaufvertrag</b> (§ 433), der zur Übergabe verpflichtet, und die <b>Übereignung</b> (§ 929: Einigung und Übergabe), die das Eigentum überträgt. Wann wird ein Käufer Eigentümer?',
    scene: SS('fahrrad'),
    ui: MC(['Mit Einigung und Übergabe der Sache', ['Schon mit dem Kaufvertrag', 'Der verpflichtet nur, er überträgt noch nichts.'], ['Erst mit der Quittung', 'Eine Quittung ist nur ein Beleg.']],
      'Diese Unterscheidung heißt <b>Trennungsprinzip</b>. Beim Einkauf im Laden fallen beide Geschäfte zeitlich zusammen.'),
    hint: 'Verpflichten oder übertragen?' },
  { id: 'j2b', ref: '§ 985', pts: 3,
    q: '§ 985 BGB: „Der Eigentümer kann von dem Besitzer die Herausgabe der Sache verlangen.“ Ben will das Rad nach Ablauf der Leihe behalten. Kann Anna es herausverlangen?',
    scene: SS('fahrrad'),
    ui: MC(['Ja, sie ist Eigentümerin, und Ben hat kein Recht zum Besitz mehr', ['Nein, wer etwas hat, darf es behalten', 'Besitz allein gibt kein Recht.'], ['Nur, wenn sie das Rad zurückkauft', 'Es gehört ihr doch schon.']],
      'Solange die Leihe läuft, hat Ben ein <b>Recht zum Besitz</b> (§ 986). Danach muss er herausgeben.'),
    hint: 'Ist Anna noch Eigentümerin?' }
]);

const ST12_HAFTUNG = ST('Gutgläubiger Erwerb und Schadensersatz', '§ 932 und § 823 BGB', 9, ...AC[2], [
  { id: 'j3e', ref: 'gutgläubig', pts: 1, ein: 1,
    q: 'Ben verkauft Annas Rad an Carl, der glaubt, es gehöre Ben. Darf jemand eine Sache übereignen, die ihm nicht gehört?',
    scene: SS('fahrrad'),
    ui: MC(['Eigentlich nicht, aber ein gutgläubiger Käufer wird trotzdem geschützt', ['Ja, immer', 'Normalerweise kann nur der Eigentümer übereignen.'], ['Nein, und Carl muss das Rad immer zurückgeben', 'Das Gesetz schützt den, der redlich vertraut.']],
      'Wer eine Sache besitzt, wirkt wie ihr Eigentümer. Auf diesen Anschein darf ein redlicher Käufer vertrauen.'),
    hint: 'Was wusste Carl?' },
  { id: 'j3a', ref: '§ 932', pts: 3,
    q: '§ 932 BGB: Wer <b>gutgläubig</b> kauft, also nicht weiß und nicht grob fahrlässig übersieht, dass der Verkäufer nicht Eigentümer ist, wird trotzdem Eigentümer. Ausnahme: gestohlene oder verlorene Sachen (§ 935). Anna hat das Rad verliehen. Bekommt sie es von Carl zurück?',
    scene: SN('fahrrad', { still: 1 }),
    ui: MC(['Nein, Carl ist Eigentümer geworden; Anna muss sich an Ben halten', ['Ja, weil es ihr Rad war', 'Durch den gutgläubigen Erwerb hat sie ihr Eigentum verloren.'], ['Ja, weil Ben es nicht verkaufen durfte', 'Das schützt Carl gerade.']],
      'Anna kann von Ben das Geld verlangen, das er für das Rad bekommen hat, und Schadensersatz. Wäre das Rad gestohlen worden, bekäme sie es von Carl zurück.'),
    hint: 'Gestohlen oder freiwillig weggegeben?' },
  { id: 'j3b', ref: '§ 823', pts: 1, ein: 1,
    q: 'Der Ball zerschlägt die Scheibe. Wer einem anderen schuldhaft und rechtswidrig einen Schaden zufügt, muss ihn ersetzen. Welches Recht des Hausbesitzers ist verletzt?',
    scene: SN('ball'),
    ui: MC(['Sein Eigentum an der Scheibe', ['Seine Gesundheit', 'Verletzt wurde niemand.'], ['Seine Freiheit', 'Er kann sich frei bewegen.']],
      '§ 823 Abs. 1 BGB schützt Leben, Körper, Gesundheit, Freiheit, Eigentum und ähnliche Rechte.'),
    hint: 'Was ist kaputt?' },
  { id: 'j3c', ref: 'Prüfung', pts: 4,
    q: 'Bringe die Prüfungsschritte des § 823 Abs. 1 BGB in eine sinnvolle Reihenfolge.',
    scene: SS('ball'),
    ui: OR(['Ein geschütztes Recht ist verletzt (die Scheibe)', 'Die Handlung hat die Verletzung verursacht (der Schuss)', 'Die Handlung war rechtswidrig (kein Rechtfertigungsgrund)', 'Es liegt Verschulden vor: Vorsatz oder Fahrlässigkeit', 'Ein Schaden ist entstanden (Kosten der neuen Scheibe)'],
      'Kinder unter 7 Jahren haften nicht; zwischen 7 und 17 nur, wenn sie die Einsicht in ihre Verantwortung hatten (§ 828). Eltern haften, wenn sie ihre Aufsichtspflicht verletzt haben (§ 832).'),
    hint: 'Erst was passiert ist, dann ob es erlaubt war, dann ob man es vorwerfen kann, am Ende der Schaden.' }
]);

const ST12_RECHT_EA = ST('Vertiefung (eA): Haften ohne Schuld', 'Gefährdungshaftung', 5, ...AC[3], [
  { id: 'j4a', ref: 'Gefährdung', pts: 3,
    q: EA + ' Der Hund springt über den Zaun, die Radfahrerin stürzt. Der Halter hat nichts falsch gemacht. Muss er trotzdem für den Schaden aufkommen?',
    scene: SN('hund'),
    ui: MC(['Ja, Tierhalter haften für ihre Tiere auch ohne Verschulden', ['Nein, ohne Schuld keine Haftung', 'Für Tiere gilt eine Ausnahme von dieser Regel.'], ['Nur, wenn der Hund schon einmal gebissen hat', 'Darauf kommt es bei Haustieren nicht an.']],
      'Das ist <b>Gefährdungshaftung</b> (§ 833 BGB): Wer eine Gefahrenquelle hält und davon profitiert, trägt auch das Risiko. Halter schließen deshalb eine Haftpflichtversicherung ab.'),
    hint: 'Wer hat sich für den Hund entschieden?' },
  { id: 'j4b', ref: 'Beispiele', pts: 3,
    q: EA + ' Wo gibt es ebenfalls Gefährdungshaftung?',
    scene: SS('hund'),
    ui: Task.multi({ items: [{ t: 'Halter eines Autos für Unfälle beim Betrieb (§ 7 StVG)', ok: 1 }, { t: 'Betreiber einer Anlage, aus der Gift austritt', ok: 1 }, { t: 'Ein Schüler, der aus Versehen ein Buch fallen lässt', fb: 'Hier gilt die normale Haftung nur bei Verschulden.' }],
      ok: 'Gefährdungshaftung gilt für besonders gefährliche Dinge. Das Opfer muss dann kein Verschulden nachweisen.' }),
    hint: 'Zwei Antworten stimmen.' }
]);

Object.assign(KAP, {
  'wr12-unternehmen': { st: [ST12_ZIELE, ST12_BEP, ST12_INVEST, ST12_BWL_EA], n: 1, kap: 'Betriebswirtschaft: Unternehmen führen', name: 'Unternehmens-Werkstatt', h1: 'Unternehmens-<span>Werkstatt</span>', home: 'wirtschaft12.html', klasse: 'Wirtschaft und Recht 12', next: ['wr12-konjunktur.html', '2'],
    lead: 'Ziele, Gewinnschwelle, Investition und Finanzierung. Die Vertiefung für das erhöhte Niveau ist mit eA markiert.', hero: h => new Schnitt(h, { s: 'breakeven' }), cap: 'Ab wann lohnt sich das Geschäft?' },
  'wr12-konjunktur': { st: [ST12_VIERECK, ST12_ZYKLUS, ST12_ARBEIT, ST12_VWL_EA], n: 2, kap: 'Gesamtwirtschaftliche Lage, Wachstum und Beschäftigung', name: 'Konjunktur-Werkstatt', h1: 'Konjunktur-<span>Werkstatt</span>', home: 'wirtschaft12.html', klasse: 'Wirtschaft und Recht 12', next: ['wr12-sozial.html', '3'],
    lead: 'Vier Ziele zugleich, das Auf und Ab der Wirtschaft und was gegen Arbeitslosigkeit hilft.', hero: h => new Schnitt(h, { s: 'zyklus' }), cap: 'Die Wirtschaft schwingt um ihren Trend.' },
  'wr12-sozial': { st: [ST12_VERTEIL, ST12_SAEULEN, ST12_GENERATION, ST12_SOZ_EA], n: 3, kap: 'Einkommen und soziale Sicherung', name: 'Sozialstaats-Werkstatt', h1: 'Sozialstaats-<span>Werkstatt</span>', home: 'wirtschaft12.html', klasse: 'Wirtschaft und Recht 12', next: ['wr12-recht.html', '4'],
    lead: 'Wie ungleich Einkommen verteilt sind und wie der Sozialstaat gegen die großen Risiken schützt.', hero: h => new Schnitt(h, { s: 'saeulen' }), cap: 'Fünf Säulen, ein Dach.' },
  'wr12-recht': { st: [ST12_TECHNIK, ST12_EIGENTUM, ST12_HAFTUNG, ST12_RECHT_EA], n: 4, kap: 'Rechtstechnik und gesetzliche Schuldverhältnisse', name: 'Juristen-Werkstatt', h1: 'Juristen-<span>Werkstatt</span>', home: 'wirtschaft12.html', klasse: 'Wirtschaft und Recht 12', next: null,
    lead: 'Wie Juristen einen Fall lösen, wem eine Sache gehört und wer für Schäden einsteht.', hero: h => new Schnitt(h, { s: 'fahrrad' }), cap: 'Geliehen, verkauft, zurückverlangt.' }
});

/* ===== Wirtschaft und Recht 12: Ausbau (23.12.2026) – weitere Folien und Vertiefungen für das erhöhte Niveau ===== */
ST12_RECHT_EA.steps.push({ id: 'j4c', ref: 'Versicherung', pts: 3,
  q: EA + ' Weil Autohalter ohne Verschulden haften, schreibt das Gesetz etwas vor. Was?',
  scene: SS('hund'),
  ui: MC(['Eine Kfz-Haftpflichtversicherung für jedes zugelassene Auto', ['Einen Führerschein für Fußgänger', 'Den gibt es nicht.'], ['Nichts, das bleibt jedem selbst überlassen', 'Ohne Haftpflichtversicherung darf kein Auto auf die Straße.']],
    'So bekommen Unfallopfer ihr Geld, auch wenn der Halter selbst nicht zahlen könnte. Für Hunde schreiben manche Länder eine Haftpflicht ebenfalls vor.'),
  hint: 'Wer zahlt, wenn der Halter pleite ist?' });
ST12_SOZ_EA.steps.push({ id: 's4c', ref: 'Rawls', pts: 3,
  q: EA + ' Der Philosoph John Rawls fragte: Welche Regeln würdest du wählen, wenn du nicht wüsstest, ob du reich oder arm, gesund oder krank geboren wirst (<b>Schleier des Nichtwissens</b>)? Was folgt nach Rawls daraus?',
  scene: SS('grundeinkommen'),
  ui: MC(['Ungleichheit ist nur gerecht, wenn sie auch den am schlechtesten Gestellten nützt', ['Jeder bekommt genau gleich viel, egal was', 'Rawls erlaubt Unterschiede, wenn sie allen nützen.'], ['Der Stärkere soll alles bekommen', 'Niemand würde das wählen, der nicht weiß, ob er stark ist.']],
    'Hinter dem Schleier würde man sich gegen das Schlimmste absichern. Daraus leitet Rawls sein <b>Differenzprinzip</b> ab.'),
  hint: 'Was wählst du, wenn du der Ärmste sein könntest?' });

const ST12_MARKT_EA = ST('Vertiefung (eA): Markt und Produktion', 'Marktformen, Stückkosten, Preisstrategie', 7, ...AC[4], [
  { id: 'u5a', ref: 'Marktformen', pts: 4,
    q: EA + ' Wie viele Anbieter gibt es? Ordne zu: <b>Polypol</b> (viele), <b>Oligopol</b> (wenige), <b>Monopol</b> (einer).',
    scene: SS('marktformen'),
    ui: CL(['Polypol', 'Oligopol', 'Monopol'], [['Bäckereien in einer Großstadt', 0, 'Viele kleine Anbieter.'], ['Mobilfunknetze in Deutschland', 1, 'Nur wenige große Netzbetreiber.'], ['Die Wasserversorgung einer Gemeinde', 2, 'Es gibt nur einen Anbieter.'], ['Tankstellenketten', 1, 'Wenige große Ketten beobachten sich gegenseitig.']],
      'Je weniger Anbieter, desto mehr Einfluss hat jeder auf den Preis. Im Monopol fehlt der Wettbewerb ganz, deshalb wacht oft der Staat.'),
    hint: 'Zähle die Anbieter.' },
  { id: 'u5b', ref: 'Stückkosten', pts: 3,
    q: EA + ' Fixkosten 6&nbsp;000&nbsp;€, variable Kosten 8&nbsp;€ je Stück. Wie hoch sind die Kosten je Stück bei 1&nbsp;000 Stück?',
    scene: SS('breakeven'),
    ui: NU('Stückkosten', 14, '€', ['€', 'Stück'], '6&nbsp;000 / 1&nbsp;000 = 6&nbsp;€ Fixkosten je Stück, dazu 8&nbsp;€, zusammen 14&nbsp;€. Bei 500 Stück wären es 20&nbsp;€. Mit wachsender Menge verteilen sich die Fixkosten: <b>Fixkostendegression</b>.', { tol: .001 }),
    hint: 'Fixkosten durch die Menge, plus variable Kosten.' },
  { id: 'u5c', ref: 'Strategie', pts: 3,
    q: EA + ' Ein neues Smartphone kommt zunächst sehr teuer auf den Markt, später wird es billiger. Wie heißt diese Preisstrategie?',
    scene: SS('smartphone'),
    ui: MC(['Abschöpfungsstrategie', ['Penetrationsstrategie', 'Die beginnt mit niedrigen Preisen, um schnell viele Kunden zu gewinnen.'], ['Gleichgewichtspreis', 'Das ist keine Strategie eines Unternehmens.']],
      'Zuerst zahlen die, die unbedingt die Ersten sein wollen; danach erreicht der niedrigere Preis weitere Käufer.'),
    hint: 'Erst abschöpfen, was die eiligsten Kunden zu zahlen bereit sind.' }
]);

const ST12_FUEHR_EA = ST('Vertiefung (eA): Unternehmensführung', 'Strategie, Kapitalwert', 7, ...AC[0], [
  { id: 'u6a', ref: 'Porter', pts: 3,
    q: EA + ' Michael Porter unterscheidet Wettbewerbsstrategien. Ordne zu.',
    scene: SS('stakeholder'),
    ui: CL(['Kostenführerschaft', 'Differenzierung', 'Nische'], [['Ein Discounter verkauft billiger als alle anderen', 0, 'Vorteil über niedrige Kosten.'], ['Eine Marke punktet mit Design und Qualität', 1, 'Kunden zahlen für das Besondere.'], ['Ein Laden nur für Linkshänder-Werkzeug', 2, 'Spezialisierung auf eine kleine Gruppe.']],
      'Wer sich nicht entscheidet, droht „zwischen den Stühlen“ zu sitzen: weder billig noch besonders.'),
    hint: 'Billig, besonders oder speziell?' },
  { id: 'u6b', ref: 'Kapitalwert', pts: 3,
    q: EA + ' Die statische Rechnung übersieht die Zeit. Warum sind 1&nbsp;000&nbsp;€, die man erst in einem Jahr bekommt, weniger wert als 1&nbsp;000&nbsp;€ heute?',
    scene: SS('ofen'),
    ui: MC(['Weil man das Geld von heute ein Jahr lang verzinst anlegen könnte', ['Weil Geld in einem Jahr ungültig wird', 'Der Euro bleibt gültig.'], ['Sie sind genau gleich viel wert', 'Wer heute 1&nbsp;000&nbsp;€ hat, hat in einem Jahr mit Zins mehr.']],
      'Die <b>Kapitalwertmethode</b> rechnet alle künftigen Zahlungen auf heute ab (abzinsen). Ist der Kapitalwert positiv, lohnt sich die Investition.'),
    hint: 'Was bringt Geld auf dem Konto in einem Jahr?' },
  { id: 'u6c', ref: 'Führung', pts: 3,
    q: EA + ' Eine Chefin bespricht Entscheidungen mit dem Team und lässt Mitarbeiter mitentscheiden. Welcher Führungsstil ist das?',
    scene: SS('stakeholder'),
    ui: MC(['Kooperativer Führungsstil', ['Autoritärer Führungsstil', 'Dabei entscheidet die Führung allein.'], ['Gar keine Führung', 'Sie führt, nur gemeinsam mit anderen.']],
      'Kooperative Führung kann Motivation und Ideen fördern, autoritäre ist in Notlagen schneller. Beschäftigte haben über den Betriebsrat Mitbestimmungsrechte.'),
    hint: 'Wer entscheidet?' }
]);
KAP['wr12-unternehmen'].st.push(ST12_MARKT_EA, ST12_FUEHR_EA);

const ST12_AMARKT_EA = ST('Vertiefung (eA): Der Arbeitsmarkt', 'Tarifautonomie, Mindestlohn', 7, ...AC[4], [
  { id: 'v5a', ref: 'Tarif', pts: 3,
    q: EA + ' In Deutschland handeln Gewerkschaften und Arbeitgeberverbände Löhne in <b>Tarifverträgen</b> aus, ohne dass der Staat mitredet. Wie heißt dieses Recht?',
    scene: SS('arbeit'),
    ui: MC(['Tarifautonomie', ['Planwirtschaft', 'Dort würde der Staat die Löhne festlegen.'], ['Gewerbefreiheit', 'Die erlaubt, ein Gewerbe zu betreiben.']],
      'Die Tarifautonomie schützt Art. 9 Abs. 3 GG. Scheitern Verhandlungen, sind Streik und Aussperrung als letzte Mittel erlaubt.'),
    hint: 'Die Tarifpartner regeln es selbst.' },
  { id: 'v5b', ref: 'Mindestlohn', pts: 4,
    q: EA + ' Seit 2015 gibt es einen gesetzlichen <b>Mindestlohn</b>: 2026 sind es 13,90&nbsp;€, ab 1. Januar 2027 14,60&nbsp;€ pro Stunde. Ordne die Argumente zu.',
    scene: SS('arbeit'),
    ui: CL(['dafür', 'dagegen'], [['Wer Vollzeit arbeitet, soll davon leben können', 0, 'Schutz vor Niedriglöhnen.'], ['Einfache Jobs könnten wegfallen, wenn sie sich nicht mehr lohnen', 1, 'Die Sorge vor Arbeitsplatzverlusten.'], ['Weniger Menschen brauchen ergänzende Sozialleistungen', 0, 'Der Staat muss weniger aufstocken.'], ['Kleine Betriebe geraten unter Kostendruck', 1, 'Vor allem in ländlichen Regionen.']],
      'Die befürchteten großen Arbeitsplatzverluste nach 2015 blieben nach den meisten Studien aus. Über die Höhe berät eine Kommission aus Gewerkschaften und Arbeitgebern.'),
    hint: 'Schutz der Beschäftigten oder Kosten der Betriebe?' },
  { id: 'v5c', ref: 'Modell', pts: 3,
    q: EA + ' Im einfachen Marktmodell ist Arbeit eine Ware: Unternehmen fragen nach, Menschen bieten an. Was sagt das Modell, wenn ein Lohn deutlich über dem Gleichgewicht festgelegt wird?',
    scene: SS('arbeitsmarkt'),
    ui: MC(['Mehr Menschen wollen arbeiten, Unternehmen stellen weniger ein: Arbeitslosigkeit droht', ['Alle finden sofort mehr Arbeit', 'Höhere Löhne machen Arbeit für Unternehmen teurer.'], ['Nichts ändert sich', 'Angebot und Nachfrage reagieren auf den Preis.']],
      'Die rote Lücke steht für die Arbeitslosen. Die Wirklichkeit ist verwickelter: Höhere Löhne stärken auch die Nachfrage, und manche Arbeitgeber haben viel Marktmacht. Darum ist die Wirkung umstritten.'),
    hint: 'Wie wirkt ein Mindestpreis auf jedem Markt?' }
]);
KAP['wr12-konjunktur'].st.push(ST12_AMARKT_EA);

/* ===== Wirtschaft und Recht 13 – selbst geschrieben, 23.12.2026 =====
   Grundlegendes Niveau; Stationen „Vertiefung (eA)“ für das erhöhte Anforderungsniveau. Szenen: schnitt/ws13.js (und ws11.js). */

/* ================= 13 · LB 1.1: Zivilrecht – der Kaufvertrag ================= */
const ST13_PFLICHT = ST('Pflichten aus dem Kaufvertrag', '§ 433 BGB', 6, ...AC[0], [
  { id: 'z1e', ref: 'Vertrag', pts: 1, ein: 1,
    q: 'Ein Kaufvertrag entsteht durch zwei übereinstimmende Willenserklärungen, <b>Angebot</b> und <b>Annahme</b>. Im Laden übergibt der Verkäufer das Paket, die Käuferin zahlt. Was hat jeder damit getan?',
    scene: SN('kauf'),
    ui: MC(['Jeder hat seine Pflicht aus dem Vertrag erfüllt', ['Erst jetzt ist der Vertrag geschlossen', 'Geschlossen war er schon durch die Einigung; jetzt wird er erfüllt.'], ['Der Verkäufer hat ein Geschenk gemacht', 'Er bekommt ja den Kaufpreis.']],
      'Der Vertrag <b>verpflichtet</b>, die Übergabe und die Zahlung <b>erfüllen</b>. Beides fällt im Laden zeitlich zusammen.'),
    hint: 'Wozu verpflichtet ein Kaufvertrag?' },
  { id: 'z1a', ref: 'Pflichten', pts: 4,
    q: 'Wer schuldet was nach § 433 BGB?',
    scene: SS('kauf'),
    ui: CL(['Verkäufer', 'Käufer'], [['die Sache übergeben und das Eigentum verschaffen', 0, 'Hauptpflicht des Verkäufers.'], ['die Sache frei von Mängeln liefern', 0, 'Auch das schuldet er.'], ['den vereinbarten Preis zahlen', 1, 'Hauptpflicht des Käufers.'], ['die gekaufte Sache abnehmen', 1, 'Er muss sie auch entgegennehmen.']],
      'Weil jeder etwas schuldet, nennt man den Kauf einen <b>gegenseitigen Vertrag</b>.'),
    hint: 'Ware gegen Geld.' }
]);

const ST13_MANGEL = ST('Wenn die Ware mangelhaft ist', 'Nacherfüllung zuerst', 9, ...AC[1], [
  { id: 'z2e', ref: 'Mangel', pts: 1, ein: 1,
    q: 'Der neue Toaster qualmt schon beim ersten Mal. Er hat einen <b>Sachmangel</b>, weil er nicht so funktioniert, wie man es erwarten darf. Was verlangt die Käuferin im Bild zuerst?',
    scene: SN('toaster'),
    ui: MC(['Dass der Verkäufer den Toaster in Ordnung bringt', ['Sofort ihr Geld zurück', 'Das Gesetz sieht zuerst die Nacherfüllung vor.'], ['Nichts, Pech gehabt', 'Sie hat Rechte gegen den Verkäufer.']],
      'Die <b>Nacherfüllung</b> (§ 439 BGB) hat Vorrang: Reparatur oder ein neuer, mangelfreier Toaster. Die Käuferin darf wählen.'),
    hint: 'Was tut der Verkäufer am Ladentisch?' },
  { id: 'z2a', ref: 'Rechte', pts: 3,
    q: 'Bringe die Rechte des Käufers in die Reihenfolge, in der man sie geltend macht.',
    scene: SS('toaster'),
    ui: OR(['Mangel beim Verkäufer anzeigen', 'Nacherfüllung verlangen: Reparatur oder Ersatz', 'Dem Verkäufer dafür eine angemessene Frist setzen', 'Scheitert die Nacherfüllung: Rücktritt oder Minderung, gegebenenfalls Schadensersatz'],
      'Der Verkäufer bekommt eine zweite Chance. Erst wenn sie scheitert, kann der Käufer vom Vertrag zurücktreten oder den Preis mindern (§ 437 BGB).'),
    hint: 'Zweite Chance vor Rückabwicklung.' },
  { id: 'z2b', ref: 'Minderung', pts: 3,
    q: 'Ein Sofa für 800&nbsp;€ hat einen Kratzer, der seinen Wert um ein Viertel senkt. Die Käuferin behält es und <b>mindert</b> den Preis. Was zahlt sie?',
    scene: SS('sofa'),
    ui: NU('Preis', 600, '€', ['€', '%'], '800&nbsp;€ − ein Viertel (200&nbsp;€) = 600&nbsp;€. Bei der Minderung wird der Preis im Verhältnis zum Wertverlust herabgesetzt.', { tol: .001 }),
    hint: 'Ein Viertel von 800 abziehen.' },
  { id: 'z2c', ref: 'Garantie', pts: 3,
    q: 'Die gesetzliche <b>Gewährleistung</b> gilt zwei Jahre. Was ist dagegen eine <b>Garantie</b>?',
    scene: SS('toaster'),
    ui: MC(['Ein freiwilliges Versprechen des Herstellers oder Händlers, zusätzlich zur Gewährleistung', ['Dasselbe wie die Gewährleistung', 'Die Gewährleistung schreibt das Gesetz vor, die Garantie nicht.'], ['Sie ersetzt die Gewährleistung', 'Sie kommt nur hinzu, sie verdrängt nichts.']],
      'Die Gewährleistung richtet sich gegen den <b>Verkäufer</b>, eine Herstellergarantie gegen den <b>Hersteller</b>, zu den Bedingungen, die er selbst festlegt.'),
    hint: 'Muss oder freiwillig?' }
]);

const ST13_VERBRAUCHER = ST('Verbraucherschutz', 'Beweislast und Widerruf', 7, ...AC[2], [
  { id: 'z3e', ref: 'Widerruf', pts: 1, ein: 1,
    q: 'Wer online bestellt, hat ein <b>Widerrufsrecht</b>: Er kann den Vertrag ohne Begründung widerrufen. Im Bild zählt der Kalender. Wie lange hat man dafür Zeit?',
    scene: SN('paket'),
    ui: MC(['14 Tage ab Erhalt der Ware', ['Einen Tag', 'Die Frist ist deutlich länger.'], ['Ein Jahr', 'So lange gilt das Widerrufsrecht nicht, außer der Händler hat nicht richtig belehrt.']],
      'Der Grund: Im Netz kann man die Ware vorher nicht ansehen. Das Widerrufsrecht gibt es nur zwischen Unternehmer und <b>Verbraucher</b>.'),
    hint: 'Zwei Wochen.' },
  { id: 'z3a', ref: 'Fälle', pts: 4,
    q: 'Besteht ein gesetzliches Widerrufsrecht?',
    scene: SS('paket'),
    ui: CL(['ja', 'nein'], [['Schuhe aus einem Onlineshop', 0, 'Fernabsatz: 14 Tage.'], ['Eine Jacke, gekauft im Laden', 1, 'Im Laden gibt es kein gesetzliches Widerrufsrecht; Umtausch ist Kulanz.'], ['Ein Anzug, nach meinen Maßen angefertigt', 1, 'Maßanfertigungen sind ausgenommen.'], ['Ein Zeitschriften-Abo, an der Haustür abgeschlossen', 0, 'Auch außerhalb von Geschäftsräumen gilt es.']],
      'Viele Läden tauschen freiwillig um. Ein Recht darauf hat man dort nur, wenn die Ware mangelhaft ist.'),
    hint: 'Konnte man die Ware vorher prüfen, und ist sie eine Sonderanfertigung?' },
  { id: 'z3b', ref: 'Beweislast', pts: 3,
    q: 'Kauft ein Verbraucher von einem Unternehmer (<b>Verbrauchsgüterkauf</b>), gilt eine Erleichterung: Zeigt sich ein Mangel im ersten Jahr nach der Übergabe, wird vermutet, dass er schon beim Kauf da war. Wem nützt das?',
    scene: SS('toaster'),
    ui: MC(['Dem Verbraucher, denn der Händler müsste das Gegenteil beweisen', ['Dem Händler', 'Er trägt dann die Beweislast.'], ['Niemandem', 'Die Vermutung erleichtert dem Käufer die Durchsetzung.']],
      'Das nennt man <b>Beweislastumkehr</b> (§ 477 BGB). Ohne sie müsste der Käufer beweisen, dass der Mangel schon bei Übergabe bestand.'),
    hint: 'Wer müsste ohne diese Regel beweisen?' }
]);

const ST13_ZIV_EA = ST('Vertiefung (eA): Andere Verträge, AGB', 'Werk- und Dienstvertrag', 7, ...AC[3], [
  { id: 'z4a', ref: 'Werk', pts: 4,
    q: EA + ' Beim <b>Werkvertrag</b> wird ein Erfolg geschuldet, beim <b>Dienstvertrag</b> nur die Tätigkeit. Ordne zu.',
    scene: SN('werk'),
    ui: CL(['Werkvertrag', 'Dienstvertrag'], [['Die Schneiderin kürzt eine Jacke der Kundin', 0, 'Geschuldet ist die passend gekürzte Jacke.'], ['Der Trainer gibt Tennisstunden', 1, 'Er schuldet das Training, nicht den Turniersieg.'], ['Die Werkstatt repariert das Auto', 0, 'Am Ende muss es laufen.'], ['Ein Nachhilfelehrer unterrichtet', 1, 'Eine bessere Note kann er nicht versprechen.']],
      'Werkvertrag § 631 BGB, Dienstvertrag § 611 BGB. Näht die Schneiderin dagegen eine neue Jacke, ist das ein Werklieferungsvertrag; dafür gilt Kaufrecht (§ 650 BGB).'),
    hint: 'Kann man einen Erfolg versprechen?' },
  { id: 'z4b', ref: 'AGB', pts: 3,
    q: EA + ' In den <b>Allgemeinen Geschäftsbedingungen</b> (AGB) eines Onlineshops steht klein gedruckt: „Mit jeder Bestellung schließt der Kunde zusätzlich ein Jahresabo für Socken ab.“ Gilt das?',
    scene: SS('paket'),
    ui: MC(['Nein, eine so überraschende Klausel wird nicht Teil des Vertrags', ['Ja, wer bestellt, hat die AGB akzeptiert', 'Überraschende Klauseln gelten nicht (§ 305c BGB).'], ['Ja, aber nur ein halbes Jahr', 'Sie gilt gar nicht.']],
      'Es gilt <b>Vertragsfreiheit</b>, aber wer AGB vorformuliert, darf den anderen nicht unangemessen benachteiligen (§ 307 BGB). Was im Einzelnen ausgehandelt ist, geht AGB vor.'),
    hint: 'Würde ein Kunde damit rechnen?' }
]);

/* ================= 13 · LB 1.2: Strafrecht ================= */
const ST13_TAT = ST('Wann ist man strafbar?', 'Tatbestand, Rechtswidrigkeit, Schuld', 7, ...AC[0], [
  { id: 'f1e', ref: 'Diebstahl', pts: 1, ein: 1,
    q: '§ 242 StGB: Wer eine fremde bewegliche Sache einem anderen wegnimmt, um sie sich rechtswidrig zuzueignen, begeht <b>Diebstahl</b>. Welches Merkmal ist im Bild erfüllt, als der Mann mit der Tasche weggeht?',
    scene: SN('diebstahl'),
    ui: MC(['Die Wegnahme: Er bricht den Gewahrsam der Frau und begründet eigenen', ['Keines, die Tasche stand ja frei', 'Auch auf der Bank gehört sie noch der Frau.'], ['Nur ein Hausfriedensbruch', 'Ein Park ist kein Haus.']],
      'Dazu kommt die Absicht, die Tasche zu behalten. Sind alle Merkmale erfüllt, ist der <b>Tatbestand</b> gegeben.'),
    hint: 'Wem gehört die Tasche, wer hat sie danach?' },
  { id: 'f1a', ref: 'Aufbau', pts: 3,
    q: 'Bringe die drei Prüfungsstufen einer Straftat in die richtige Reihenfolge.',
    scene: SS('diebstahl'),
    ui: OR(['Tatbestand: Sind alle Merkmale des Gesetzes erfüllt?', 'Rechtswidrigkeit: Gibt es einen Rechtfertigungsgrund, etwa Notwehr?', 'Schuld: Kann man dem Täter die Tat persönlich vorwerfen?'],
      'Nur wer alle drei Stufen erfüllt, hat eine <b>Straftat</b> begangen.'),
    hint: 'Was, dann ob erlaubt, dann ob vorwerfbar.' },
  { id: 'f1b', ref: 'Schuld', pts: 3,
    q: 'Ein 13-Jähriger nimmt die Tasche. Kann er bestraft werden?',
    scene: SS('diebstahl'),
    ui: MC(['Nein, wer unter 14 ist, handelt ohne Schuld', ['Ja, Diebstahl ist immer strafbar', 'Kinder sind schuldunfähig (§ 19 StGB).'], ['Nur seine Eltern', 'Eltern werden nicht für die Tat bestraft.']],
      'Er muss die Tasche trotzdem zurückgeben. Das Jugendamt kann helfen. Ab 14 gilt das Jugendstrafrecht.'),
    hint: 'Ab welchem Alter ist man strafmündig?' }
]);

const ST13_NOTWEHR = ST('Rechtfertigung: Notwehr', '§ 32 StGB', 7, ...AC[1], [
  { id: 'f2e', ref: 'Notwehr', pts: 1, ein: 1,
    q: 'Ein Mann reißt an der Tasche, die Frau stößt ihn weg. Der Stoß erfüllt den Tatbestand der Körperverletzung. Ist sie strafbar?',
    scene: SN('notwehr'),
    ui: MC(['Nein, sie handelt in Notwehr, der Stoß ist nicht rechtswidrig', ['Ja, Gewalt ist immer verboten', 'Wer angegriffen wird, darf sich wehren.'], ['Ja, sie hätte die Tasche loslassen müssen', 'Das Recht muss dem Unrecht nicht weichen.']],
      '<b>Notwehr</b> ist die Verteidigung, die erforderlich ist, um einen gegenwärtigen rechtswidrigen Angriff abzuwehren (§ 32 StGB).'),
    hint: 'Wer hat angefangen?' },
  { id: 'f2a', ref: 'Grenzen', pts: 4,
    q: 'Ist es noch Notwehr?',
    scene: SS('notwehr'),
    ui: CL(['Notwehr', 'keine Notwehr'], [['Sie stößt den Angreifer weg, während er an der Tasche reißt', 0, 'Gegenwärtig und erforderlich.'], ['Sie verfolgt ihn am nächsten Tag und schlägt zu', 1, 'Der Angriff ist vorbei, das wäre Rache.'], ['Sie schlägt mit einem Knüppel zu, obwohl ein Stoß gereicht hätte', 1, 'Nicht erforderlich: Es gibt ein milderes, gleich wirksames Mittel.'], ['Sie hält den Arm des Angreifers fest, damit er ihr die Tasche nicht entreißt', 0, 'Der Angriff läuft noch, das Mittel ist mild und wirksam.']],
      'Der Angriff muss <b>gegenwärtig</b> sein, die Abwehr <b>erforderlich</b>. Rache ist keine Notwehr.'),
    hint: 'Läuft der Angriff noch? Gibt es ein milderes Mittel?' }
]);

const ST13_STRAFE = ST('Warum strafen?', 'Strafzwecke und Strafarten', 8, ...AC[2], [
  { id: 'f3e', ref: 'Urteil', pts: 1, ein: 1,
    q: 'Der Angeklagte muss eine Geldstrafe zahlen, Zuschauer verfolgen das Urteil. Wen soll die Strafe außer ihm noch erreichen?',
    scene: SN('urteil'),
    ui: MC(['Die Allgemeinheit, die sieht: Recht wird durchgesetzt', ['Nur den Richter', 'Der verhängt die Strafe.'], ['Niemanden außer dem Täter', 'Die Zuschauer stehen für die Gesellschaft.']],
      'Strafe wirkt auf den Täter und auf alle anderen.'),
    hint: 'Wer sitzt hinten im Saal?' },
  { id: 'f3a', ref: 'Zwecke', pts: 3,
    q: 'Ordne die Strafzwecke zu.',
    scene: SS('urteil'),
    ui: MA([['Vergeltung', 'Die Strafe gleicht die Schuld des Täters aus'], ['Spezialprävention', 'Der Täter soll keine weiteren Taten begehen'], ['Generalprävention', 'Andere sollen abgeschreckt, das Vertrauen ins Recht gestärkt werden']],
      'In Deutschland werden die Zwecke verbunden. Im Jugendstrafrecht steht die Erziehung im Vordergrund.'),
    hint: 'Blick zurück auf die Tat, auf den Täter, auf alle anderen.' },
  { id: 'f3b', ref: 'Tagessatz', pts: 3,
    q: 'Geldstrafen werden in <b>Tagessätzen</b> verhängt: Die Zahl richtet sich nach der Schuld, die Höhe nach dem Einkommen pro Tag. 60 Tagessätze zu je 40&nbsp;€: Wie viel muss der Verurteilte zahlen?',
    scene: SS('urteil'),
    ui: NU('Strafe', 2400, '€', ['€', 'Tage'], '60 · 40&nbsp;€ = 2&nbsp;400&nbsp;€. So trifft dieselbe Schuld Arme und Reiche ähnlich hart.', { tol: .001 }),
    hint: 'Anzahl mal Höhe.' }
]);

const ST13_STRAF_EA = ST('Vertiefung (eA): Bußgeld, Notstand, Grenzen des Gesetzes', 'Ordnungswidrigkeit, § 34, Radbruch', 7, ...AC[3], [
  { id: 'f4a', ref: 'OWi', pts: 3,
    q: EA + ' Falschparken ist eine <b>Ordnungswidrigkeit</b>, keine Straftat. Was unterscheidet beide?',
    scene: SN('parken'),
    ui: MC(['Bei der Ordnungswidrigkeit verhängt eine Behörde ein Bußgeld, eine Strafe verhängt nur ein Gericht', ['Nichts, beides ist dasselbe', 'Das Gesetz trennt sie bewusst.'], ['Ordnungswidrigkeiten kommen ins Strafregister', 'Ein Bußgeld ist keine Vorstrafe.']],
      'Ordnungswidrigkeiten sind geringeres Unrecht. Geregelt sind sie im Gesetz über Ordnungswidrigkeiten.'),
    hint: 'Wer klemmt den Zettel hinter den Wischer?' },
  { id: 'f4b', ref: 'Notstand', pts: 3,
    q: EA + ' Um einen Hund aus einem überhitzten Auto zu retten, schlägt jemand die Scheibe ein. Nach § 34 StGB (<b>rechtfertigender Notstand</b>) ist das erlaubt, wenn …',
    scene: SS('hitzeauto'),
    ui: MC(['… das gerettete Interesse das beeinträchtigte wesentlich überwiegt und es kein milderes Mittel gibt', ['… man den Halter nicht leiden kann', 'Abneigung rechtfertigt nichts.'], ['… die Scheibe billig ist', 'Es geht um eine Abwägung der Interessen, nicht nur um den Preis.']],
      'Anders als bei der Notwehr wird hier kein Angriff abgewehrt, sondern eine Gefahr. Dafür muss ein deutlich weniger wichtiges Rechtsgut zurückstehen, hier das Eigentum an der Scheibe.'),
    hint: 'Was wiegt schwerer?' },
  { id: 'f4c', ref: 'Radbruch', pts: 3,
    q: EA + ' Gustav Radbruch schrieb 1946: Ein Gesetz, das in unerträglichem Maß ungerecht ist, muss der Gerechtigkeit weichen. Wann beriefen sich Gerichte darauf?',
    scene: SS('gericht'),
    ui: MC(['Bei Taten, die das Recht der DDR erlaubt hatte, etwa Schüssen an der Mauer', ['Bei jedem Strafzettel', 'Es geht um extreme Fälle.'], ['Nie, Gesetz ist Gesetz', 'Der Bundesgerichtshof hat die Formel angewandt.']],
      'Die <b>Radbruchsche Formel</b> verbindet Rechtspositivismus und Naturrecht: In der Regel gilt das Gesetz, nur bei unerträglichem Unrecht nicht.'),
    hint: 'Denke an das Ende einer Diktatur.' }
]);

/* ================= 13 · LB 2.1: Geld und Preisniveau ================= */
const ST13_GELD = ST('Was Geld kann', 'Funktionen des Geldes', 5, ...AC[0], [
  { id: 'g1e', ref: 'Tausch', pts: 1, ein: 1,
    q: 'Der Bauer bietet dem Schuster ein Huhn für Schuhe an, aber der will kein Huhn. Mit einer Münze klappt es. Welche Funktion des Geldes zeigt das?',
    scene: SN('tausch'),
    ui: MC(['Geld ist ein allgemein anerkanntes Tauschmittel', ['Geld ist schön anzusehen', 'Darum geht es nicht.'], ['Geld wird mit der Zeit mehr', 'Die Münze vermehrt sich nicht.']],
      'Ohne Geld müsste jeder einen Partner finden, der genau das hat, was er will, und genau das will, was er hat.'),
    hint: 'Was nimmt der Schuster gern?' },
  { id: 'g1a', ref: 'Funktionen', pts: 3,
    q: 'Ordne die drei Funktionen des Geldes zu.',
    scene: SS('tausch'),
    ui: MA([['Tauschmittel', 'Ich bezahle Schuhe mit Geld statt mit einem Huhn'], ['Wertaufbewahrungsmittel', 'Ich lege Geld für später zurück'], ['Recheneinheit', 'Ich vergleiche Preise in Euro']],
      'Geld erfüllt diese Aufgaben nur, wenn alle ihm vertrauen und sein Wert stabil bleibt.'),
    hint: 'Bezahlen, sparen, vergleichen.' }
]);

const ST13_INFLATION = ST('Inflation messen', 'Warenkorb und Verbraucherpreisindex', 8, ...AC[1], [
  { id: 'g2e', ref: 'Warenkorb', pts: 1, ein: 1,
    q: 'Das Statistische Bundesamt beobachtet einen <b>Warenkorb</b> mit typischen Ausgaben eines Haushalts. Im Bild kostet derselbe Korb erst 100&nbsp;€, ein Jahr später 106&nbsp;€. Was ist passiert?',
    scene: SN('warenkorb'),
    ui: MC(['Das Preisniveau ist gestiegen', ['Der Korb enthält mehr Waren', 'Es ist derselbe Korb.'], ['Die Waren sind besser geworden', 'Gleiche Waren, höhere Preise.']],
      'Ein anhaltender Anstieg des Preisniveaus heißt <b>Inflation</b>. Gemessen wird er mit dem <b>Verbraucherpreisindex</b> (VPI).'),
    hint: 'Vergleiche die Zahlen auf der Tafel.' },
  { id: 'g2a', ref: 'Rate', pts: 3,
    q: 'Der Index steigt von 120 auf 126 Punkte. Wie hoch ist die Inflationsrate?',
    scene: SS('warenkorb'),
    ui: NU('Inflationsrate', 5, '%', ['%', 'Punkte'], '(126 − 120) / 120 = 0,05 = 5&nbsp;%. Nicht 6&nbsp;%, denn man bezieht den Anstieg auf den Ausgangswert.', { tol: .001 }),
    hint: 'Anstieg geteilt durch den alten Wert.' },
  { id: 'g2b', ref: 'Folgen', pts: 3,
    q: 'Die Preise steigen um 5&nbsp;%, das Sparbuch bringt 1&nbsp;% Zins. Wer verliert?',
    scene: SS('warenkorb'),
    ui: MC(['Die Sparer: Ihr Geld kauft am Ende weniger als vorher', ['Wer einen Kredit hat', 'Schuldner gewinnen eher, weil ihre Schulden real weniger wert werden.'], ['Niemand, der Zins gleicht alles aus', '1&nbsp;% gleicht 5&nbsp;% nicht aus.']],
      'Der <b>Realzins</b> ist ungefähr 1&nbsp;% − 5&nbsp;% = −4&nbsp;%. Die <b>Kaufkraft</b> des Geldes sinkt.'),
    hint: 'Vergleiche Zins und Preissteigerung.' }
]);

const ST13_EZB = ST('Die Europäische Zentralbank', 'Preisstabilität und Leitzins', 8, ...AC[2], [
  { id: 'g3e', ref: 'Leitzins', pts: 1, ein: 1,
    q: 'Die EZB dreht den Zeiger hoch: Sie erhöht den <b>Leitzins</b>, zu dem sich Banken bei ihr Geld leihen. Was passiert vor der Bank im Bild?',
    scene: SN('ezb'),
    ui: MC(['Weniger Menschen nehmen Kredite auf, weil sie teurer werden', ['Mehr Menschen nehmen Kredite auf', 'Teurere Kredite schrecken eher ab.'], ['Nichts', 'Zwei gehen wieder weg.']],
      'Die Banken geben höhere Zinsen an ihre Kunden weiter.'),
    hint: 'Zähle die Wartenden vorher und nachher.' },
  { id: 'g3a', ref: 'Wirkung', pts: 4,
    q: 'Bringe die Wirkungskette einer Zinserhöhung in die richtige Reihenfolge.',
    scene: SS('ezb'),
    ui: OR(['Die EZB erhöht den Leitzins', 'Banken verlangen höhere Zinsen für Kredite', 'Haushalte und Unternehmen leihen weniger, sie kaufen und investieren weniger', 'Die Nachfrage sinkt', 'Die Preise steigen langsamer'],
      'Bei hoher Inflation erhöht die EZB den Zins, bei schwacher Wirtschaft und niedriger Inflation senkt sie ihn.'),
    hint: 'Vom Zins über die Kredite zur Nachfrage.' },
  { id: 'g3b', ref: 'Ziel', pts: 3,
    q: 'Welches Ziel hat die EZB vorrangig?',
    scene: SS('ezb'),
    ui: MC(['Preisstabilität: eine Inflationsrate von 2&nbsp;% auf mittlere Sicht', ['Möglichst hohe Aktienkurse', 'Darauf zielt sie nicht.'], ['Die Schulden der Staaten zu bezahlen', 'Das ist ihr ausdrücklich verboten.']],
      'Die EZB ist <b>unabhängig</b>: Keine Regierung darf ihr Weisungen geben. So soll sie das Geld auch dann stabil halten, wenn das unbeliebt ist.'),
    hint: 'Wofür steht „Stabilität“ beim Geld?' }
]);

const ST13_GELD_EA = ST('Vertiefung (eA): Wie Geld entsteht', 'Buchgeld und Kryptowährungen', 6, ...AC[3], [
  { id: 'g4a', ref: 'Buchgeld', pts: 3,
    q: EA + ' Die Bankerin schreibt einen Kredit als Betrag auf das Konto des Kunden, der Tresor bleibt unverändert. Was ist passiert?',
    scene: SN('geldschoepfung'),
    ui: MC(['Die Bank hat neues Buchgeld geschaffen', ['Die Bank hat Bargeld aus dem Tresor verliehen', 'Der Tresor ist so voll wie vorher.'], ['Nichts, ein Eintrag ist kein Geld', 'Mit dem Guthaben kann der Kunde bezahlen.']],
      'Geschäftsbanken schöpfen Geld durch Kredite. Begrenzt wird das durch die Nachfrage nach Krediten, Eigenkapitalregeln und die Zinspolitik der Zentralbank.'),
    hint: 'Woher kommt der rote Betrag?' },
  { id: 'g4b', ref: 'Krypto', pts: 3,
    q: EA + ' Warum erfüllen <b>Kryptowährungen</b> wie Bitcoin die Funktionen des Geldes bisher nur eingeschränkt?',
    scene: SS('tausch'),
    ui: MC(['Ihr Wert schwankt stark, kaum jemand rechnet Preise in ihnen', ['Sie sind nicht digital', 'Gerade das sind sie.'], ['Man kann sie nicht besitzen', 'Man kann sie besitzen, aber ihr Wert ist unsicher.']],
      'Ein Wertaufbewahrungsmittel muss stabil sein. Die EZB bereitet einen <b>digitalen Euro</b> vor, der stabil wäre wie Bargeld.'),
    hint: 'Denk an Wertaufbewahrung und Recheneinheit.' }
]);

/* ================= 13 · LB 2.2: Außenhandel und Währung ================= */
const ST13_EXPORT = ST('Exportland Deutschland', 'Leistungsbilanz', 6, ...AC[0], [
  { id: 'a1e', ref: 'Export', pts: 1, ein: 1,
    q: 'Das Schiff bringt Waren ins Ausland, Geld fließt zurück. Deutschland exportiert seit Jahren mehr, als es importiert. Wie nennt man das?',
    scene: SN('export'),
    ui: MC(['Exportüberschuss', ['Handelsdefizit', 'Das wäre der umgekehrte Fall.'], ['Inflation', 'Die betrifft Preise.']],
      'Alle Geschäfte mit dem Ausland erfasst die <b>Zahlungsbilanz</b>. Ihr wichtigster Teil ist die <b>Leistungsbilanz</b> mit Waren und Dienstleistungen.'),
    hint: 'Mehr hinaus als herein.' },
  { id: 'a1b', ref: 'Bewertung', pts: 4,
    q: 'Spricht das Argument für oder gegen hohe Exportüberschüsse?',
    scene: SS('export'),
    ui: CL(['dafür', 'dagegen'], [['Viele Arbeitsplätze hängen am Export', 0, 'Exporte sichern Beschäftigung.'], ['Deutschland wird abhängig von der Nachfrage im Ausland', 1, 'Bricht sie ein, trifft es uns hart.'], ['Andere Länder müssen sich dafür verschulden', 1, 'Ihren Importen stehen Schulden gegenüber.'], ['Deutsche Produkte sind weltweit gefragt', 0, 'Ein Zeichen für Wettbewerbsfähigkeit.']],
      'Das Stabilitätsgesetz nennt ein <b>außenwirtschaftliches Gleichgewicht</b> als Ziel. Große Überschüsse sind deshalb umstritten.'),
    hint: 'Chance oder Risiko?' }
]);

const ST13_DEVISEN = ST('Der Devisenmarkt', 'Angebot, Nachfrage, Kurs', 8, ...AC[1], [
  { id: 'a2e', ref: 'Nachfrage', pts: 1, ein: 1,
    q: 'Immer mehr Menschen wollen Euro kaufen, die Schlange wächst. Was passiert mit dem Kurs?',
    scene: SN('devisen'),
    ui: MC(['Er steigt: Der Euro wird teurer', ['Er sinkt', 'Wenn mehr nachgefragt wird, steigt der Preis.'], ['Er bleibt fest', 'Die Tafel ändert sich.']],
      'Auf dem <b>Devisenmarkt</b> bilden Angebot und Nachfrage den Preis einer Währung, wie auf jedem Markt.'),
    hint: 'Sieh auf die Tafel.' },
  { id: 'a2a', ref: 'Gründe', pts: 3,
    q: 'Was erhöht die Nachfrage nach Euro?',
    scene: SS('devisen'),
    ui: Task.multi({ items: [{ t: 'Amerikaner kaufen mehr Autos aus Deutschland', ok: 1 }, { t: 'Die EZB erhöht den Leitzins, Anlagen in Euro bringen mehr', ok: 1 }, { t: 'Viele Touristen aus Japan reisen nach Italien', ok: 1 }, { t: 'Deutsche kaufen mehr Waren in den USA', fb: 'Dafür brauchen sie Dollar: Sie bieten Euro an.' }],
      ok: 'Wer Waren, Reisen oder Anlagen im Euroraum bezahlen will, braucht Euro.' }),
    hint: 'Wer braucht Euro, um zu bezahlen?' },
  { id: 'a2b', ref: 'Abwertung', pts: 3,
    q: 'Der Euro wertet ab: Statt 1,20&nbsp;$ ist er nur noch 1,00&nbsp;$ wert. Erdöl wird in Dollar gehandelt. Was folgt für Deutschland?',
    scene: SS('abwertung'),
    ui: MC(['Öl wird in Euro teurer, die Inflation kann steigen', ['Öl wird billiger', 'Für dieselben Dollar braucht man mehr Euro.'], ['Exporte werden teurer', 'Bei einer Abwertung werden sie billiger.']],
      'Eine Abwertung hilft Exporteuren, verteuert aber Importe. Für ein Land mit vielen Energieimporten ist sie zweischneidig.'),
    hint: 'Wie viele Euro braucht man für 100&nbsp;$?' }
]);

const ST13_HANDEL = ST('Handelspolitik', 'Binnenmarkt, WTO, Abkommen', 7, ...AC[2], [
  { id: 'a3e', ref: 'Abkommen', pts: 1, ein: 1,
    q: 'Zwei Vertreterinnen unterschreiben einen Vertrag, die Schranke öffnet sich. Was regelt ein <b>Freihandelsabkommen</b>?',
    scene: SN('abkommen'),
    ui: MC(['Den Abbau von Zöllen und anderen Hürden zwischen den Partnern', ['Eine gemeinsame Währung', 'Dafür bräuchte man eine Währungsunion.'], ['Ein Verbot jedes Handels', 'Das Gegenteil.']],
      'Für die Handelspolitik der Mitgliedstaaten ist die <b>Europäische Union</b> zuständig. Sie schließt solche Abkommen, etwa mit Kanada oder Japan.'),
    hint: 'Die Schranke geht auf.' },
  { id: 'a3a', ref: 'Binnenmarkt', pts: 4,
    q: 'Im <b>EU-Binnenmarkt</b> gelten vier Freiheiten. Ordne die Beispiele zu.',
    scene: SS('abkommen'),
    ui: MA([['freier Warenverkehr', 'Käse aus Frankreich wird ohne Zoll in Bayern verkauft'], ['Personenfreizügigkeit', 'Eine Ärztin aus Spanien arbeitet in München'], ['Dienstleistungsfreiheit', 'Ein österreichischer Handwerker repariert ein Dach in Passau'], ['freier Kapitalverkehr', 'Ein Deutscher kauft Aktien eines niederländischen Unternehmens']],
      'Nach außen hat die EU einen gemeinsamen Zoll: Sie ist eine <b>Zollunion</b>. Weltweit setzt sich die Welthandelsorganisation (WTO) für offene Märkte ein.'),
    hint: 'Was überquert die Grenze: Ware, Mensch, Leistung oder Geld?' }
]);

const ST13_AUSSEN_EA = ST('Vertiefung (eA): Der Zollkrieg als Spiel', 'Spieltheorie im Welthandel', 6, ...AC[3], [
  { id: 'a4a', ref: 'Dilemma', pts: 3,
    q: EA + ' Zwei Länder entscheiden über Zölle. Wohlstand (A | B):' + tab(['', 'B: frei', 'B: Zoll'], [['A: frei', '5 | 5', '2 | 6'], ['A: Zoll', '6 | 2', '3 | 3']]) + 'Wo landen beide, wenn jedes Land nur an sich denkt?',
    scene: SS('werbung'),
    ui: MC(['Beide erheben Zölle (3 | 3)', ['Beide handeln frei (5 | 5)', 'Hier würde jedes Land allein durch einen Zoll auf 6 kommen.'], ['A frei, B Zoll (2 | 6)', 'A würde dann auch einen Zoll erheben und 3 statt 2 bekommen.']],
      'Wie beim Werbewettlauf: ein <b>Gefangenendilemma</b>. Der Zoll ist für jedes Land die dominante Strategie, gemeinsam verlieren beide.'),
    hint: 'Prüfe jedes Feld: Würde ein Land allein wechseln?' },
  { id: 'a4b', ref: 'Ausweg', pts: 3,
    q: EA + ' Wie kommen die Länder aus dem Dilemma heraus?',
    scene: SN('abkommen', { still: 1 }),
    ui: MC(['Durch verbindliche Abkommen und Regeln, deren Bruch Folgen hat', ['Indem jedes Land seine Zölle noch weiter erhöht', 'Das verschlimmert die Lage.'], ['Gar nicht, das Ergebnis ist festgelegt', 'Wiederholte Spiele und Institutionen ändern die Anreize.']],
      'Die WTO mit ihrem Streitschlichtungsverfahren und Handelsabkommen sind solche Institutionen. Weil Länder immer wieder miteinander handeln, lohnt sich Vertrauen.'),
    hint: 'Was hat schon im Koordinationsspiel geholfen?' }
]);

Object.assign(KAP, {
  'wr13-kauf': { st: [ST13_PFLICHT, ST13_MANGEL, ST13_VERBRAUCHER, ST13_ZIV_EA], n: 1, kap: 'Zivilrecht: Kaufvertrag und Leistungsstörungen', name: 'Kaufrechts-Werkstatt', h1: 'Kaufrechts-<span>Werkstatt</span>', home: 'wirtschaft13.html', klasse: 'Wirtschaft und Recht 13', next: ['wr13-straf.html', '2'],
    lead: 'Was Käufer und Verkäufer schulden, was bei Mängeln gilt und wie das Recht Verbraucher schützt. Die Vertiefung für das erhöhte Niveau ist mit eA markiert.', hero: h => new Schnitt(h, { s: 'toaster' }), cap: 'Erst reparieren, dann zurücktreten.' },
  'wr13-straf': { st: [ST13_TAT, ST13_NOTWEHR, ST13_STRAFE, ST13_STRAF_EA], n: 2, kap: 'Strafrecht', name: 'Strafrechts-Werkstatt', h1: 'Strafrechts-<span>Werkstatt</span>', home: 'wirtschaft13.html', klasse: 'Wirtschaft und Recht 13', next: ['wr13-geld.html', '3'],
    lead: 'Wann eine Tat strafbar ist, wann Gegenwehr erlaubt ist und wozu der Staat straft.', hero: h => new Schnitt(h, { s: 'urteil' }), cap: 'Strafe wirkt auf den Täter und auf alle.' },
  'wr13-geld': { st: [ST13_GELD, ST13_INFLATION, ST13_EZB, ST13_GELD_EA], n: 3, kap: 'Geld und Preisniveau', name: 'Geldwert-Werkstatt', h1: 'Geldwert-<span>Werkstatt</span>', home: 'wirtschaft13.html', klasse: 'Wirtschaft und Recht 13', next: ['wr13-aussen.html', '4'],
    lead: 'Was Geld leistet, wie man Inflation misst und wie die Zentralbank sie bekämpft.', hero: h => new Schnitt(h, { s: 'ezb' }), cap: 'Der Zins als Stellrad.' },
  'wr13-aussen': { st: [ST13_EXPORT, ST13_DEVISEN, ST13_HANDEL, ST13_AUSSEN_EA], n: 4, kap: 'Außenhandel und Währung', name: 'Außenhandels-Werkstatt', h1: 'Außenhandels-<span>Werkstatt</span>', home: 'wirtschaft13.html', klasse: 'Wirtschaft und Recht 13', next: null,
    lead: 'Exportland Deutschland, der Preis der Währungen und die Regeln des Welthandels.', hero: h => new Schnitt(h, { s: 'export' }), cap: 'Waren hinaus, Geld herein.' }
});

/* ===== Wirtschaft und Recht 13: Ausbau (23.12.2026) – je Station eine weitere Folie ===== */
ST13_PFLICHT.steps.push({ id: 'z1b', ref: 'Schaufenster', pts: 3,
  q: 'Im Schaufenster steht eine Jacke mit dem Preisschild 30&nbsp;€, versehentlich statt 300&nbsp;€. Muss der Laden sie für 30&nbsp;€ verkaufen?',
  scene: SS('kauf'),
  ui: MC(['Nein, die Auslage ist nur eine Aufforderung, ein Angebot zu machen', ['Ja, das Preisschild ist ein verbindliches Angebot', 'Sonst müsste der Laden an alle verkaufen, auch wenn die Ware ausgeht.'], ['Ja, aber nur am selben Tag', 'Es kommt gar kein Vertrag zustande, solange der Laden nicht annimmt.']],
    'Das Angebot macht der Kunde an der Kasse, der Verkäufer nimmt es an oder nicht. Juristen nennen die Auslage <b>invitatio ad offerendum</b>.'),
  hint: 'Wer macht im Laden das Angebot, wer nimmt an?' });
ST13_NOTWEHR.steps.push({ id: 'f2b', ref: 'Nothilfe', pts: 3,
  q: 'Ein Passant sieht, wie der Mann an der Tasche der Frau reißt, und hält ihn fest. Darf er das?',
  scene: SS('notwehr'),
  ui: MC(['Ja, Notwehr schließt die Hilfe für andere ein: Nothilfe', ['Nein, nur die Angegriffene selbst darf sich wehren', '§ 32 StGB erlaubt die Abwehr eines Angriffs von sich oder einem anderen.'], ['Nur ein Polizist darf das', 'Auch jeder Bürger darf in dieser Lage helfen.']],
    'Wer einen Täter auf frischer Tat ertappt, darf ihn bis zum Eintreffen der Polizei festhalten (§ 127 StPO).'),
  hint: 'Gilt Notwehr nur für einen selbst?' });
ST13_GELD.steps.push({ id: 'g1b', ref: 'Buchgeld', pts: 3,
  q: 'Geld gibt es als Bargeld (Scheine, Münzen) und als <b>Buchgeld</b> (Guthaben auf Konten). Welche Form macht im Euroraum den weitaus größten Teil aus?',
  scene: SS('tausch'),
  ui: MC(['Buchgeld auf Konten', ['Münzen', 'Sie sind nur ein winziger Teil.'], ['Scheine', 'Auch Bargeld insgesamt ist der kleinere Teil.']],
    'Mit Karte, Überweisung oder Handy bezahlt man mit Buchgeld. Bargeld ist nur ein kleiner Teil der Geldmenge.'),
  hint: 'Womit bezahlst du online?' });
ST13_EXPORT.steps.push({ id: 'a1c', ref: 'Dienstleistung', pts: 3,
  q: 'Eine Familie aus Bayern macht Urlaub in Italien und bezahlt dort Hotel und Essen. Wie zählt das in der deutschen Leistungsbilanz?',
  scene: SS('export'),
  ui: MC(['Als Import einer Dienstleistung', ['Als Export einer Ware', 'Es fließt Geld ins Ausland, und es ist eine Dienstleistung.'], ['Gar nicht', 'Auch Reisen werden erfasst.']],
    'Deutschland hat bei Waren einen großen Überschuss, bei Reisen gibt es mehr aus, als Touristen hier ausgeben.'),
  hint: 'Wer liefert, wer zahlt?' });
ST13_HANDEL.steps.push({ id: 'a3b', ref: 'Globalisierung', pts: 4,
  q: 'Spricht das Argument für oder gegen die weltweite Öffnung der Märkte?',
  scene: SS('abkommen'),
  ui: CL(['dafür', 'dagegen'], [['Mehr Auswahl und niedrigere Preise', 0, 'Wettbewerb senkt Preise.'], ['Arbeitsplätze wandern in Länder mit niedrigen Löhnen', 1, 'Manche Branchen verlieren.'], ['Ärmere Länder können durch Exporte wachsen', 0, 'Viele Länder sind so aufgestiegen.'], ['Lange Lieferketten sind in Krisen anfällig', 1, 'Das zeigte sich etwa bei Engpässen nach 2020.']],
    'Die meisten Ökonomen sehen insgesamt Gewinne, die Verlierer brauchen aber Hilfe, etwa durch Weiterbildung.'),
  hint: 'Wer gewinnt, wer verliert?' });
ST13_ZIV_EA.steps.push({ id: 'z4c', ref: 'Vertragsfreiheit', pts: 3,
  q: EA + ' Die <b>Vertragsfreiheit</b> hat mehrere Seiten. Ordne zu.',
  scene: SS('kauf'),
  ui: MA([['Abschlussfreiheit', 'Ich entscheide, ob und mit wem ich einen Vertrag schließe'], ['Inhaltsfreiheit', 'Wir bestimmen gemeinsam, was im Vertrag steht'], ['Formfreiheit', 'Ein Vertrag gilt meist auch mündlich']],
    'Grenzen setzt das Gesetz: Ein Grundstückskauf braucht einen Notar, sittenwidrige Verträge sind nichtig (§ 138 BGB).'),
  hint: 'Ob, was und wie.' });
ST13_GELD_EA.steps.push({ id: 'g4c', ref: 'Grenzen', pts: 3,
  q: EA + ' Können Banken unbegrenzt Geld schöpfen?',
  scene: SS('geldschoepfung'),
  ui: MC(['Nein: Es braucht Kreditnehmer, Eigenkapital und Reserven, und der Leitzins macht Kredite teurer oder billiger', ['Ja, ein Eintrag im Buch genügt immer', 'Ohne Nachfrage nach Krediten entsteht kein Buchgeld.'], ['Nein, nur der Staat druckt Geld', 'Buchgeld entsteht auch bei den Geschäftsbanken.']],
    'Banken müssen eine <b>Mindestreserve</b> bei der Zentralbank halten und Kredite mit Eigenkapital absichern.'),
  hint: 'Was braucht eine Bank, um einen Kredit zu vergeben?' });
ST13_AUSSEN_EA.steps.push({ id: 'a4c', ref: 'vernetzt', pts: 4,
  q: EA + ' Alles hängt zusammen. Bringe die Kette in die richtige Reihenfolge.',
  scene: SS('devisen'),
  ui: OR(['Die EZB erhöht den Leitzins', 'Anlagen in Euro bringen mehr, Anleger kaufen Euro', 'Der Euro wertet auf', 'Exporte aus dem Euroraum werden im Ausland teurer', 'Importe werden billiger, der Preisanstieg im Euroraum lässt nach'],
    'Geldpolitik wirkt also auch über den Wechselkurs.'),
  hint: 'Zins, Nachfrage nach Euro, Kurs, Handel, Preise.' });

/* ===== Wirtschaft und Recht: Profilbereiche am WWG (8: LB 4, 10: LB 5, 11: LB 7) – selbst geschrieben, 23.12.2026 =====
   Vertiefungen aus der Auswahl des LehrplanPLUS; Projekte (4.4, 5.5, 7.7) als Ideen in der Einleitung. Szenen: schnitt/ws-unter.js. */

/* ================= WWG 8 · LB 4 ================= */
const PF8_GELD = ST('Geld früher und heute', 'Geschichte und Eigenschaften des Geldes', 6, ...AC[0], [
  { id: 'p8a', ref: 'Geschichte', pts: 1, ein: 1,
    q: 'Der Bauer bietet ein Huhn an, doch der Schuster will keines; mit einer Münze klappt der Tausch. Was war vor den Münzen schon Geld?',
    scene: SN('tausch'),
    ui: MC(['Muscheln, Salz oder Vieh: allgemein begehrte Waren', ['Nichts, vor den Münzen wurde nie getauscht', 'Getauscht wurde schon lange vorher.'], ['Kreditkarten', 'Die gibt es erst seit dem 20. Jahrhundert.']],
      'Auf dieses <b>Naturalgeld</b> folgten Münzen aus Metall, später Papiergeld, dann Buchgeld auf Konten und heute digitale Zahlungen.'),
    hint: 'Was wollte damals fast jeder haben?' },
  { id: 'p8b', ref: 'Reihenfolge', pts: 3,
    q: 'Bringe die Formen des Geldes in die zeitliche Reihenfolge.',
    scene: SS('tausch'),
    ui: OR(['Tausch Ware gegen Ware', 'Naturalgeld wie Muscheln oder Salz', 'Münzen aus Edelmetall', 'Papiergeld', 'Buchgeld und Bezahlen mit dem Handy'],
      'Jede Stufe machte das Bezahlen leichter: Münzen sind haltbarer als Salz, Scheine leichter als Gold.'),
    hint: 'Vom Greifbaren zum Unsichtbaren.' },
  { id: 'p8c', ref: 'Eigenschaften', pts: 3,
    q: 'Was muss etwas können, damit es als Geld taugt?',
    scene: SS('tausch'),
    ui: Task.multi({ items: [{ t: 'Es ist haltbar und verdirbt nicht', ok: 1 }, { t: 'Es lässt sich in kleine Beträge teilen', ok: 1 }, { t: 'Alle erkennen es an und es ist schwer zu fälschen', ok: 1 }, { t: 'Es kommt in unbegrenzter Menge vor', fb: 'Dann wäre es nichts wert: Geld muss knapp sein.' }],
      ok: 'Ein Huhn ist weder haltbar noch teilbar. Darum setzten sich Metallmünzen durch.' }),
    hint: 'Drei Antworten stimmen.' }
]);
const PF8_KREDIT = ST('Kredit und Zeit', 'Kreditsicherheiten, Zeitmanagement', 6, ...AC[1], [
  { id: 'p8d', ref: 'Bürgschaft', pts: 1, ein: 1,
    q: 'Die Bank zögert, dem jungen Mann Geld zu leihen. Dann unterschreibt seine Mutter mit. Was hat sie übernommen?',
    scene: SN('kredit'),
    ui: MC(['Eine Bürgschaft: Zahlt er nicht, muss sie zahlen', ['Sie hat den Kredit verschenkt', 'Das Geld bekommt er, sie haftet nur.'], ['Gar nichts, sie hat nur zugeschaut', 'Mit der Unterschrift steht sie für die Schuld ein.']],
      'Eine <b>Bürgschaft</b> ist eine <b>Kreditsicherheit</b>. Wer bürgt, sollte genau wissen, worauf er sich einlässt.'),
    hint: 'Was bedeutet die zweite Unterschrift?' },
  { id: 'p8e', ref: 'Sicherheiten', pts: 3,
    q: 'Ordne jede Kreditsicherheit dem passenden Beispiel zu.',
    scene: SS('kredit'),
    ui: MA([['Bürgschaft', 'Eine andere Person verspricht zu zahlen, wenn der Schuldner es nicht tut'], ['Sicherungsübereignung', 'Das Auto gehört der Bank, bis der Kredit getilgt ist'], ['Grundschuld', 'Die Bank darf das Haus verwerten lassen, wenn die Raten ausbleiben']],
      'Je besser die Sicherheit, desto niedriger meist der Zins. Ein Dispokredit auf dem Girokonto ist bequem, aber teuer.'),
    hint: 'Wer oder was haftet?' },
  { id: 'p8f', ref: 'Zeit', pts: 4,
    q: 'Auch Zeit ist knapp. Nach dem <b>Eisenhower-Prinzip</b> ordnet man Aufgaben nach wichtig und dringend. Was gehört wohin?',
    scene: SS('wunsch'),
    ui: CL(['sofort erledigen', 'fest einplanen', 'weglassen'], [['Die Hausaufgabe für morgen', 0, 'Wichtig und dringend.'], ['Für die Prüfung in drei Wochen lernen', 1, 'Wichtig, aber noch nicht dringend: einplanen.'], ['Stundenlang durch Videos wischen', 2, 'Weder wichtig noch dringend.'], ['Das Training am Wochenende', 1, 'Wichtig für dich, also einen festen Platz geben.']],
      'Wer Wichtiges rechtzeitig einplant, muss weniger unter Zeitdruck erledigen.'),
    hint: 'Ist es wichtig? Ist es dringend?' }
]);
const PF8_UNTERN = ST('Produzieren und werben', 'Baustellen- und Inselfertigung, neue Werbeformen', 6, ...AC[2], [
  { id: 'p8g', ref: 'Baustelle', pts: 1, ein: 1,
    q: 'Links wird ein Haus gebaut, rechts setzt eine Gruppe am Tisch ein Gerät zusammen. Warum kommen beim Haus die Arbeiter zum Produkt?',
    scene: SN('baustelle'),
    ui: MC(['Weil das Haus fest an seinem Ort steht', ['Weil Häuser leicht sind', 'Gerade das Gegenteil.'], ['Weil es billiger ist, Häuser zu tragen', 'Ein Haus kann man nicht tragen.']],
      'Das ist <b>Baustellenfertigung</b> (Häuser, Brücken, Schiffe). Bei der <b>Inselfertigung</b> fertigt eine Gruppe an einem Platz ein Teil vollständig, oft mit wechselnden Aufgaben.'),
    hint: 'Kann das Haus zur Fabrik kommen?' },
  { id: 'p8h', ref: 'Fertigung', pts: 3,
    q: 'Baustellen- oder Inselfertigung?',
    scene: SS('baustelle'),
    ui: CL(['Baustelle', 'Insel'], [['Ein Kreuzfahrtschiff in der Werft', 0, 'Das Schiff bleibt am Platz.'], ['Fünf Leute bauen gemeinsam ganze Motoren', 1, 'Eine Gruppe, ein Arbeitsplatz, das ganze Teil.'], ['Eine neue Autobahnbrücke', 0, 'Sie entsteht an ihrem Ort.']],
      'Inselfertigung macht die Arbeit abwechslungsreicher als das Fließband.'),
    hint: 'Wandert das Produkt oder die Arbeit?' },
  { id: 'p8i', ref: 'Marketing', pts: 3,
    q: 'Auf dem Gehweg führen rote Fußspuren zu einem Laden. Ordne die Werbeformen zu.',
    scene: SN('guerilla'),
    ui: MA([['Guerillamarketing', 'Überraschende, günstige Aktion im öffentlichen Raum'], ['Virales Marketing', 'Ein lustiges Video wird millionenfach geteilt'], ['Neuromarketing', 'Duft und Musik im Laden sollen unbewusst zum Kaufen anregen']],
      'Neue Werbeformen nutzen Überraschung, soziale Netze und Erkenntnisse der Hirnforschung. Gut ist, sie zu durchschauen.'),
    hint: 'Straße, Netz oder Gehirn?' }
]);
const PF8_RECHT = ST('Jugendschutz und Jobs', 'Jugendschutz, Arbeit für Jugendliche, Verfahren', 7, ...AC[3], [
  { id: 'p8j', ref: 'Jugendschutz', pts: 1, ein: 1,
    q: 'Kurz vor Mitternacht wird ein Fünfzehnjähriger ohne Begleitung am Club abgewiesen. Warum?',
    scene: SN('jugendschutz'),
    ui: MC(['Das Jugendschutzgesetz erlaubt unter 16 keine Disco ohne Begleitung eines Erwachsenen', ['Der Türsteher mag ihn nicht', 'Hier entscheidet das Gesetz.'], ['Clubs sind für alle unter 18 verboten', 'Ab 16 ist der Besuch bis 24 Uhr erlaubt.']],
      'Das <b>Jugendschutzgesetz</b> schützt Kinder und Jugendliche, etwa bei Alkohol, Rauchen, Discos und Filmen. Es richtet sich vor allem an Erwachsene und Veranstalter.'),
    hint: 'Wie alt ist er?' },
  { id: 'p8k', ref: 'Alter', pts: 3,
    q: 'Ab welchem Alter? Ordne zu.',
    scene: SS('jugendschutz'),
    ui: CL(['ab 16', 'ab 18'], [['Bier kaufen', 0, 'Bier, Wein und Sekt ab 16.'], ['Schnaps kaufen', 1, 'Branntwein erst ab 18.'], ['Zigaretten kaufen', 1, 'Tabak und E-Zigaretten ab 18.'], ['Ohne Begleitung bis 24 Uhr in die Disco', 0, 'Ab 16.']],
      'Wer Jugendlichen Verbotenes verkauft, begeht eine Ordnungswidrigkeit und muss mit einem Bußgeld rechnen.'),
    hint: 'Starker Alkohol und Tabak erst mit 18.' },
  { id: 'p8l', ref: 'Jobs', pts: 3,
    q: 'Der Dreizehnjährige trägt nachmittags Zeitungen aus. Ist das erlaubt?',
    scene: SN('zeitung'),
    ui: MC(['Ja, mit Erlaubnis der Eltern bis zu zwei Stunden täglich, nicht vor 8 und nicht nach 18 Uhr', ['Nein, Kinder dürfen nie arbeiten', 'Ab 13 sind leichte Arbeiten erlaubt.'], ['Ja, so lange er will', 'Das Jugendarbeitsschutzgesetz setzt enge Grenzen.']],
      'Leichte Tätigkeiten wie Zeitungen austragen oder Nachhilfe geben sind ab 13 erlaubt, nicht vor oder während der Schule. Ab 15 sind in den Ferien bis zu vier Wochen Ferienjob im Jahr möglich.'),
    hint: 'Was regelt das Jugendarbeitsschutzgesetz?' },
  { id: 'p8m', ref: 'Verfahren', pts: 3,
    q: 'Wer steht sich vor Gericht gegenüber?',
    scene: SS('urteil'),
    ui: CL(['Zivilprozess', 'Strafprozess'], [['Kläger gegen Beklagten', 0, 'Zwei Bürger streiten, etwa um Schadensersatz.'], ['Staatsanwaltschaft gegen Angeklagten', 1, 'Der Staat verfolgt eine Straftat.'], ['Am Ende steht eine Strafe', 1, 'Nur im Strafprozess.'], ['Am Ende muss der eine dem anderen etwas zahlen oder herausgeben', 0, 'Das will der Kläger erreichen. Eine Geldstrafe ginge dagegen an den Staat.']],
      'Gerichtsverhandlungen sind meist öffentlich, man kann sie mit der Klasse besuchen. Jugendstrafverfahren sind nicht öffentlich.'),
    hint: 'Streiten zwei Bürger, oder geht es um eine Straftat?' }
]);

/* ================= WWG 10 · LB 5 ================= */
const PF10_UNT = ST('Neues verdrängt Altes', 'Innovation, Statistik, Interessenverbände', 7, ...AC[0], [
  { id: 'q1a', ref: 'Innovation', pts: 1, ein: 1,
    q: 'Die Kutsche wird vom Auto überholt. Joseph Schumpeter nannte das <b>schöpferische Zerstörung</b>. Was meint er?',
    scene: SN('innovation'),
    ui: MC(['Neue Produkte verdrängen alte, Arbeit und Kapital wandern in neue Branchen', ['Unternehmer zerstören absichtlich Maschinen', 'Gemeint ist der Wettbewerb neuer Ideen.'], ['Fortschritt bringt nur Nachteile', 'Er bringt Wohlstand, aber auch Verlierer.']],
      'Innovationen treiben das Wachstum. Wer an Altem festhält, verliert: Kutschenbauer mussten umlernen.'),
    hint: 'Wer verliert, wer gewinnt?' },
  { id: 'q1b', ref: 'Diagramm', pts: 3,
    q: 'Im Bild wird die Achse erst bei 98 statt bei 0 begonnen. Der Umsatz stieg von 100 auf 104. Um wie viel Prozent ist er gestiegen?',
    scene: SN('diagramm'),
    ui: NU('Anstieg', 4, '%', ['%', '€'], '4 / 100 = 4&nbsp;%. Die abgeschnittene Achse lässt die Säule dreimal so hoch wirken: ein Trick, um Leser zu beeindrucken.', { tol: .001 }),
    hint: 'Anstieg geteilt durch den alten Wert.' },
  { id: 'q1c', ref: 'Lobby', pts: 3,
    q: 'Verbände reden mit einer Abgeordneten über ein Gesetz. Was gilt dafür in Deutschland?',
    scene: SN('lobby'),
    ui: MC(['Interessenvertretung ist erlaubt; wer im Bundestag Lobbyarbeit macht, muss sich in ein öffentliches Lobbyregister eintragen', ['Jedes Gespräch mit Verbänden ist verboten', 'Verbände bringen Fachwissen ein, das ist erlaubt.'], ['Verbände dürfen Gesetze selbst beschließen', 'Beschließen kann nur das Parlament.']],
      'Gewerkschaften, Arbeitgeberverbände und Umweltverbände vertreten Interessen. Problematisch wird es, wenn einige viel mehr Einfluss haben als andere.'),
    hint: 'Erlaubt, aber durchsichtig.' }
]);
const PF10_RECHT = ST('Recht im Alltag', 'Mietvertrag, Jugendstrafrecht im Vergleich, Bewährung', 7, ...AC[1], [
  { id: 'q2a', ref: 'Miete', pts: 1, ein: 1,
    q: 'Beim <b>Mietvertrag</b> überlässt der Vermieter eine Wohnung, der Mieter zahlt Miete. Der Vermieter verlangt sechs Monatsmieten Kaution. Ist das erlaubt?',
    scene: SS('ebenen'),
    ui: MC(['Nein, höchstens drei Monatsmieten ohne Nebenkosten', ['Ja, die Höhe ist frei', 'Das BGB begrenzt die Kaution (§ 551).'], ['Ja, aber nur für Studenten', 'Die Grenze gilt für alle.']],
      'Das Mietrecht schützt Mieter besonders, denn die Wohnung ist ihr Lebensmittelpunkt.'),
    hint: 'Das Gesetz setzt eine Obergrenze.' },
  { id: 'q2b', ref: 'Vergleich', pts: 3,
    q: 'In Deutschland ist man ab 14 strafmündig. In Frankreich gilt bei Kindern unter 13 die Vermutung, dass sie nicht schuldfähig sind, in manchen Bundesstaaten der USA gibt es kein festes Mindestalter. Was zeigt der Vergleich?',
    scene: SS('urteil'),
    ui: MC(['Jede Gesellschaft entscheidet selbst, ab wann sie Kindern Schuld zurechnet', ['Überall gilt dieselbe Grenze', 'Die Grenzen unterscheiden sich deutlich.'], ['Deutschland bestraft am frühesten', 'Andere Länder setzen früher an.']],
      'Das deutsche Jugendstrafrecht setzt auf Erziehung: Weisungen, Arbeitsstunden, Arrest, erst zuletzt Jugendstrafe.'),
    hint: 'Gleich oder verschieden?' },
  { id: 'q2c', ref: 'Bewährung', pts: 3,
    q: 'Eine Freiheitsstrafe bis zu zwei Jahren kann zur <b>Bewährung</b> ausgesetzt werden. Was bedeutet das?',
    scene: SS('urteil'),
    ui: MC(['Der Verurteilte bleibt frei, doch bei einer neuen Straftat in der Bewährungszeit droht ihm das Gefängnis', ['Er ist freigesprochen', 'Er ist verurteilt, die Strafe wird nur ausgesetzt.'], ['Er muss sofort ins Gefängnis', 'Das wäre ohne Bewährung.']],
      'Oft muss er Auflagen erfüllen und wird von einer Bewährungshelferin begleitet. Ziel ist die <b>Resozialisierung</b>: ein Leben ohne Straftaten.'),
    hint: 'Zweite Chance mit Bedingungen.' }
]);
const PF10_MARKT = ST('Wie stark reagiert die Nachfrage?', 'Elastizität, Grenznutzen, Bewertungen', 8, ...AC[2], [
  { id: 'q3a', ref: 'Grenznutzen', pts: 1, ein: 1,
    q: 'Die erste Kugel Eis macht riesige Freude, die dritte kaum noch. Wie nennt man den Zusatznutzen der jeweils nächsten Kugel?',
    scene: SN('grenznutzen'),
    ui: MC(['Grenznutzen, er nimmt mit jeder Kugel ab', ['Gesamtnutzen', 'Der Gesamtnutzen wächst noch, nur immer langsamer.'], ['Grenzkosten', 'Grenzkosten sind die Kosten einer weiteren Einheit für den Anbieter.']],
      'Dieser <b>abnehmende Grenznutzen</b> erklärt, warum die Nachfragekurve fällt: Für die dritte Kugel zahlt man weniger gern.'),
    hint: 'Was bringt die nächste Kugel zusätzlich?' },
  { id: 'q3b', ref: 'Elastizität', pts: 4,
    q: 'Die <b>Preiselastizität</b> sagt, wie stark die Nachfrage auf Preisänderungen reagiert. Reagiert sie stark (elastisch) oder schwach (unelastisch)?',
    scene: SS('kinokasse'),
    ui: CL(['elastisch', 'unelastisch'], [['Kinokarten', 0, 'Man kann auch zu Hause einen Film sehen.'], ['Salz', 1, 'Man braucht wenig, und es gibt kaum Ersatz.'], ['Eine bestimmte Eismarke', 0, 'Es gibt viele andere Sorten.'], ['Strom für die Wohnung', 1, 'Kurzfristig kann man kaum verzichten.']],
      'Wo es viele Ersatzgüter gibt, ist die Nachfrage elastisch. Für Steuern auf unelastische Güter interessiert sich deshalb der Staat.'),
    hint: 'Gibt es Ersatz, kann man verzichten?' },
  { id: 'q3c', ref: 'Rechnung', pts: 3,
    q: 'Der Preis für Kinokarten steigt um 10&nbsp;%, die Nachfrage sinkt um 20&nbsp;%. Wie groß ist die Elastizität (prozentuale Mengenänderung durch prozentuale Preisänderung, ohne Vorzeichen)?',
    scene: SS('kinokasse'),
    ui: NU('Elastizität', 2, 'ohne Einheit', ['ohne Einheit', '%'], '20&nbsp;% / 10&nbsp;% = 2. Werte über 1 heißen elastisch: Die Menge reagiert stärker als der Preis.', { tol: .001 }),
    hint: '20 durch 10.' },
  { id: 'q3d', ref: 'Bewertungen', pts: 3,
    q: 'Jemand gibt heimlich fünf Sterne für das eigene Produkt. Was gilt für Online-Bewertungen?',
    scene: SN('bewertung'),
    ui: MC(['Gefälschte Bewertungen sind verboten; Händler müssen angeben, ob sie Bewertungen prüfen', ['Alles ist erlaubt', 'Gefälschte Bewertungen täuschen Kunden.'], ['Bewertungen sind immer echt', 'Darauf kann man sich nicht verlassen.']],
      'Bewertungen helfen beim Vergleichen, können aber gekauft oder gefälscht sein. Viele ähnliche Fünf-Sterne-Texte sind ein Warnzeichen.'),
    hint: 'Täuschung ist im Wettbewerb nicht erlaubt.' }
]);
const PF10_VERH = ST('Verlust wiegt schwer', 'Prospect Theory, Mental Accounting, Nudging', 8, ...AC[3], [
  { id: 'q4a', ref: 'Verlust', pts: 1, ein: 1,
    q: 'Der Junge freut sich ein wenig über 10&nbsp;€, die er findet. Verliert er 10&nbsp;€, ist er tief betrübt. Was zeigt das?',
    scene: SN('verlust'),
    ui: MC(['Verluste wiegen schwerer als gleich große Gewinne', ['Geld macht nicht glücklich', 'Es geht um den Unterschied zwischen Gewinn und Verlust.'], ['Er kann nicht rechnen', 'Rechnerisch sind es beide Male 10&nbsp;€.']],
      'Daniel Kahneman und Amos Tversky beschrieben 1979 diese <b>Verlustaversion</b> in ihrer <b>Prospect Theory</b>: Verluste schmerzen etwa doppelt so stark, wie Gewinne freuen.'),
    hint: 'Vergleiche die beiden Reaktionen.' },
  { id: 'q4b', ref: 'Erwartung', pts: 3,
    q: 'Wahl 1: sicher 40&nbsp;€. Wahl 2: Münzwurf, bei Kopf 100&nbsp;€, sonst nichts. Wie hoch ist der <b>Erwartungswert</b> von Wahl 2?',
    scene: SS('verlust'),
    ui: NU('Erwartungswert', 50, '€', ['€', '%'], '0,5 · 100&nbsp;€ + 0,5 · 0&nbsp;€ = 50&nbsp;€. Trotzdem nehmen viele die sicheren 40&nbsp;€: Sie scheuen das Risiko. Die Erwartungsnutzentheorie erklärt das mit dem Nutzen, nicht mit dem Geldbetrag.', { tol: .001 }),
    hint: 'Wahrscheinlichkeit mal Gewinn.' },
  { id: 'q4c', ref: 'Konten', pts: 3,
    q: 'Lena gibt 50&nbsp;€ Geburtstagsgeld sofort für Süßes aus, beim selbst verdienten Lohn ist sie sparsam. Wie heißt dieses Verhalten?',
    scene: SS('sparschwein'),
    ui: MC(['Mentale Buchführung: Geld wird im Kopf auf verschiedene Konten verteilt', ['Homo oeconomicus', 'Für ihn wäre ein Euro ein Euro, egal woher.'], ['Ankereffekt', 'Der betrifft die Wirkung einer ersten Zahl.']],
      'Rechnerisch ist Geld austauschbar. Unser Kopf behandelt es aber je nach Herkunft verschieden (<b>Mental Accounting</b>, Richard Thaler).'),
    hint: 'Woher das Geld kommt, ändert, wie sie es ausgibt.' },
  { id: 'q4d', ref: 'Paternalismus', pts: 3,
    q: 'In der Mensa liegt Obst vorn, Süßes hinten. Niemand verbietet etwas. Wie nennen Richard Thaler und Cass Sunstein diesen Ansatz?',
    scene: SN('nudge'),
    ui: MC(['Libertärer Paternalismus: Man lenkt sanft, die Wahlfreiheit bleibt', ['Verbotspolitik', 'Verboten wird nichts.'], ['Freier Markt ohne jeden Einfluss', 'Die Anordnung beeinflusst bewusst.']],
      '„Libertär“ steht für die Freiheit, „Paternalismus“ für die fürsorgliche Lenkung. Kritiker fragen, wer bestimmt, was gut für uns ist.'),
    hint: 'Freiheit und Fürsorge zugleich.' }
]);

/* ================= WWG 11 · LB 7 ================= */
const PF11_ORD = ST('Andere Wirtschaftsordnungen', 'Gemeinwohlökonomie, andere Länder', 6, ...AC[0], [
  { id: 'v1a', ref: 'Gemeinwohl', pts: 1, ein: 1,
    q: 'Die <b>Gemeinwohl-Ökonomie</b> möchte Unternehmen nicht nur am Gewinn messen. Woran zusätzlich?',
    scene: SS('stakeholder'),
    ui: MC(['An ihrem Beitrag zu Menschenwürde, Fairness, Umwelt und Mitbestimmung', ['Nur an der Höhe der Dividende', 'Gerade davon will sie wegkommen.'], ['An der Zahl der Werbeanzeigen', 'Das ist kein Gemeinwohlziel.']],
      'Teilnehmende Unternehmen erstellen eine <b>Gemeinwohl-Bilanz</b>. Kritiker halten die Bewertung für schwer messbar.'),
    hint: 'Was dient allen?' },
  { id: 'v1b', ref: 'Länder', pts: 3,
    q: 'Welche Ordnung passt?',
    scene: SS('plan'),
    ui: MA([['Soziale Marktwirtschaft', 'Deutschland: Markt mit sozialem Ausgleich'], ['Sozialistische Marktwirtschaft', 'China: Märkte, aber starke Lenkung durch die Partei und Staatsbetriebe'], ['Zentralverwaltungswirtschaft', 'Nordkorea: Der Staat plant fast alles']],
      'Die Soziale Marktwirtschaft entwickelt sich weiter, etwa zur ökologisch-sozialen Marktwirtschaft mit einem Preis für CO₂.'),
    hint: 'Wie viel entscheidet der Markt, wie viel der Staat?' }
]);
const PF11_RECHT = ST('Gerichte, EU und Eigentum', 'Gerichtsaufbau, EU-Recht, Eingriffe ins Eigentum', 8, ...AC[1], [
  { id: 'v2a', ref: 'Instanzen', pts: 1, ein: 1,
    q: 'Die Frau mit der Akte steigt nach jedem Urteil eine Stufe höher. Was bedeuten die Stufen?',
    scene: SN('instanzen'),
    ui: MC(['Instanzen: Gegen ein Urteil kann man ein höheres Gericht anrufen', ['Je höher, desto teurer das Essen', 'Es geht um Gerichte.'], ['Jeder muss alle Gerichte durchlaufen', 'Weiter geht es nur mit Rechtsmitteln, und zwar über höchstens drei Instanzen.']],
      'In Zivil- und Strafsachen gibt es Amtsgericht (AG), Landgericht (LG), Oberlandesgericht (OLG) und den Bundesgerichtshof (BGH) in Karlsruhe. Ein Fall durchläuft höchstens drei davon, hier LG, OLG und BGH. Daneben gibt es Arbeits-, Verwaltungs-, Sozial- und Finanzgerichte.'),
    hint: 'Was tut man, wenn man ein Urteil für falsch hält?' },
  { id: 'v2b', ref: 'EU', pts: 3,
    q: 'Eine <b>EU-Verordnung</b> gilt unmittelbar in allen Mitgliedstaaten. Eine <b>EU-Richtlinie</b> …',
    scene: SS('abkommen'),
    ui: MC(['… muss erst von jedem Staat in eigenes Recht umgesetzt werden', ['… gilt nur als Empfehlung', 'Die Umsetzung ist Pflicht.'], ['… gilt nur in Brüssel', 'Sie betrifft alle Mitgliedstaaten.']],
      'Viele deutsche Gesetze setzen Richtlinien um, etwa das Widerrufsrecht. Über die Auslegung entscheidet der Europäische Gerichtshof in Luxemburg.'),
    hint: 'Unmittelbar oder über den Umweg des Bundestags?' },
  { id: 'v2c', ref: 'Eigentum', pts: 3,
    q: 'Für eine neue Bahnstrecke soll ein Grundstück enteignet werden. Was verlangt Art. 14 Abs. 3 GG?',
    scene: SS('schnee'),
    ui: MC(['Nur zum Wohl der Allgemeinheit, auf Grund eines Gesetzes und gegen Entschädigung', ['Enteignung ist immer verboten', 'Sie ist unter strengen Bedingungen erlaubt.'], ['Der Staat darf jedes Grundstück ohne Ausgleich nehmen', 'Eine Entschädigung ist Pflicht.']],
      'Weniger weit geht der Denkmalschutz: Der Eigentümer behält sein Haus, darf es aber nicht beliebig verändern.'),
    hint: 'Gemeinwohl, Gesetz, Ausgleich.' }
]);
const PF11_HANDEL = ST('Weitere Handelstheorien', 'Faktorausstattung, Produktlebenszyklus', 7, ...AC[2], [
  { id: 'v3a', ref: 'Faktoren', pts: 1, ein: 1,
    q: 'Nach der <b>Faktorproportionentheorie</b> (Heckscher und Ohlin) exportieren Länder Güter, für die sie viel von dem brauchen, was sie reichlich haben. Was exportiert ein Land mit viel Land und wenigen Menschen eher?',
    scene: SS('handel'),
    ui: MC(['Getreide und andere Agrargüter', ['Arbeitsintensive Kleidung', 'Dafür braucht man viele Arbeitskräfte.'], ['Gar nichts', 'Jedes Land hat Stärken.']],
      'Länder mit vielen Arbeitskräften exportieren arbeitsintensive Güter, Länder mit viel Kapital kapitalintensive.'),
    hint: 'Was ist reichlich vorhanden?' },
  { id: 'v3b', ref: 'Lebenszyklus', pts: 3,
    q: 'Bringe die Phasen im <b>Produktlebenszyklus</b> in die richtige Reihenfolge.',
    scene: SN('lebenszyklus'),
    ui: OR(['Einführung: wenige Käufer, hohe Kosten', 'Wachstum: der Absatz steigt schnell', 'Reife: viele Anbieter, der Markt ist gesättigt', 'Rückgang: Neues verdrängt das Produkt'],
      'Raymond Vernon erklärte damit den Handel: Neue Produkte entstehen in reichen Ländern, ausgereifte werden später dort hergestellt, wo es billiger ist.'),
    hint: 'Folge der roten Kurve.' },
  { id: 'v3c', ref: 'Entwicklung', pts: 3,
    q: 'Warum holen manche Länder wirtschaftlich auf, andere nicht? Welche Erklärung betont die Rolle von <b>Institutionen</b>?',
    scene: SS('gericht'),
    ui: MC(['Sichere Eigentumsrechte, unabhängige Gerichte und wenig Korruption ermöglichen Investitionen', ['Allein das Wetter entscheidet', 'Klima spielt eine Rolle, erklärt aber nicht alles.'], ['Reich wird nur, wer Rohstoffe hat', 'Manche rohstoffreiche Länder bleiben arm, manche rohstoffarme werden reich.']],
      'Andere Theorien betonen Bildung, Handel oder die Abhängigkeit von reichen Ländern. Wahrscheinlich wirkt vieles zusammen.'),
    hint: 'Wer investiert in einem Land ohne verlässliches Recht?' }
]);
const PF11_KAPITAL = ST('Portfolio und Rating', 'Streuung, Ratingagenturen, Analyse', 7, ...AC[3], [
  { id: 'v4a', ref: 'Portfolio', pts: 1, ein: 1,
    q: 'Bei Sonne verkauft der Eisstand viel, bei Regen der Schirmverkäufer. Wer an beiden beteiligt ist, hat immer Einnahmen. Was lehrt die <b>Portfoliotheorie</b> (Harry Markowitz)?',
    scene: SN('portfolio'),
    ui: MC(['Am besten streut man über Anlagen, die sich gegenläufig entwickeln', ['Man soll alles in die beste Anlage stecken', 'Dann trägt man ihr ganzes Risiko.'], ['Streuen bringt nichts', 'Der rote Stapel wächst gleichmäßig.']],
      'Entscheidend ist, wie sich Anlagen zueinander bewegen. Laufen sie gegenläufig, gleichen sich Schwankungen aus.'),
    hint: 'Was passiert bei Regen, was bei Sonne?' },
  { id: 'v4b', ref: 'Rating', pts: 3,
    q: '<b>Ratingagenturen</b> bewerten, wie sicher ein Schuldner zahlen wird. Was folgt für ein Unternehmen mit schlechter Note?',
    scene: SN('rating'),
    ui: MC(['Es muss Anlegern höhere Zinsen bieten, um Geld zu bekommen', ['Es bekommt Kredite billiger', 'Ein höheres Risiko verlangt einen höheren Zins.'], ['Es darf keine Anleihen mehr ausgeben', 'Es darf, aber nur teurer.']],
      'AAA ist die beste Note. Die drei großen Agenturen sind Standard &amp; Poor’s, Moody’s und Fitch; ihr Einfluss ist umstritten.'),
    hint: 'Risiko kostet.' },
  { id: 'v4c', ref: 'Analyse', pts: 3,
    q: 'Wie analysiert man Wertpapiere? Ordne zu.',
    scene: SS('aktie'),
    ui: MA([['Fundamentalanalyse', 'Umsatz, Gewinn und Schulden des Unternehmens prüfen'], ['Chartanalyse', 'Aus dem bisherigen Kursverlauf auf die Zukunft schließen']],
      'Keine Methode sagt die Zukunft sicher voraus. Darum bleibt Streuung wichtig.'),
    hint: 'Zahlen des Unternehmens oder Linien im Kursbild?' }
]);
const PF11_SPIEL = ST('Experimente und Zukunft', 'Ultimatumspiel, Interessengruppen, Szenarien', 8, ...AC[4], [
  { id: 'v5a', ref: 'Ultimatum', pts: 1, ein: 1,
    q: 'Im <b>Ultimatumspiel</b> teilt die Frau 10 Münzen. Lehnt der Mann ab, bekommen beide nichts. Sie bietet ihm 1 Münze. Was würde ein rein rechnender Homo oeconomicus tun?',
    scene: SN('ultimatum'),
    ui: MC(['Annehmen, denn 1 Münze ist mehr als keine', ['Ablehnen', 'Rein rechnerisch verliert er dadurch.'], ['Die Frau anzeigen', 'Das Spiel ist erlaubt.']],
      'In Experimenten lehnen viele Menschen Angebote unter etwa einem Viertel ab: Sie bestrafen Unfairness, auch wenn es sie selbst etwas kostet.'),
    hint: 'Was ist mehr: eins oder null?' },
  { id: 'v5b', ref: 'NGO', pts: 3,
    q: 'Wer versucht, Regeln und Gesetze zu beeinflussen? Ordne zu.',
    scene: SS('lobby'),
    ui: CL(['Interessenverband der Wirtschaft', 'Nichtregierungsorganisation (NGO)'], [['Ein Verband der Autoindustrie', 0, 'Er vertritt die Interessen seiner Mitglieder.'], ['Eine Umweltschutzorganisation', 1, 'Unabhängig von Staat und Unternehmen.'], ['Eine Organisation gegen Korruption', 1, 'Sie setzt sich für das Gemeinwohl ein.'], ['Ein Bauernverband', 0, 'Er vertritt eine Berufsgruppe.']],
      'Auch Institutionen sind also umkämpft. Gute Institutionen sorgen dafür, dass möglichst viele gehört werden.'),
    hint: 'Wessen Interessen werden vertreten?' },
  { id: 'v5c', ref: 'Szenario', pts: 3,
    q: 'Die <b>Szenariotechnik</b> zeichnet einen Trichter in die Zukunft. Wozu dient sie?',
    scene: SN('szenario'),
    ui: MC(['Sie zeigt mögliche Zukünfte zwischen bestem und schlechtestem Fall, um sich vorzubereiten', ['Sie sagt die Zukunft genau voraus', 'Das kann niemand.'], ['Sie dient nur der Unterhaltung', 'Unternehmen und Staaten planen damit.']],
      'Je weiter man vorausschaut, desto breiter wird der Trichter. Genutzt wird das etwa für Klimawandel und Rohstoffknappheit.'),
    hint: 'Warum wird der Trichter breiter?' }
]);

const PROJ = 'Projektideen: Erklärvideo drehen, Planspiel oder Wettbewerb.';
Object.assign(KAP, {
  'wr8w-profil': { st: [PF8_GELD, PF8_KREDIT, PF8_UNTERN, PF8_RECHT], n: 4, kap: 'Profilbereich am WWG', name: 'Profil-Werkstatt', h1: 'Profil-<span>Werkstatt</span>', home: 'wirtschaft8.html', klasse: 'Wirtschaft und Recht 8', next: null,
    lead: 'Vertiefungen zu Geld, Kredit, Produktion, Werbung und Jugendschutz. ' + PROJ, hero: h => new Schnitt(h, { s: 'tausch' }), cap: 'Vom Huhn zur Münze.' },
  'wr10w-profil': { st: [PF10_UNT, PF10_RECHT, PF10_MARKT, PF10_VERH], n: 5, kap: 'Profilbereich am WWG', name: 'Profil-Werkstatt', h1: 'Profil-<span>Werkstatt</span>', home: 'wirtschaft10-wwg.html', klasse: 'Wirtschaft und Recht 10', next: null,
    lead: 'Vertiefungen zu Innovation, Recht im Alltag, Elastizität und Verhaltensökonomie. ' + PROJ, hero: h => new Schnitt(h, { s: 'grenznutzen' }), cap: 'Die dritte Kugel freut weniger.' },
  'wr11w-profil': { st: [PF11_ORD, PF11_RECHT, PF11_HANDEL, PF11_KAPITAL, PF11_SPIEL], n: 6, kap: 'Profilbereich am WWG', name: 'Profil-Werkstatt', h1: 'Profil-<span>Werkstatt</span>', home: 'wirtschaft11-wwg.html', klasse: 'Wirtschaft und Recht 11', next: null,
    lead: 'Vertiefungen zu allen Lernbereichen der 11. ' + PROJ + ' Oder eine Zukunftswerkstatt.', hero: h => new Schnitt(h, { s: 'szenario' }), cap: 'Mögliche Zukünfte.' }
});

/* ===== Wirtschaft und Recht 8–10: alle Bilder als Scherenschnitt (23.12.2026) =====
   Norbert, 23.12.2026: „dann gestaltest du alles als Scherenschnitt um.“
   1. Farben der Diagramm-Bilder: Tinte schwarz, Papier creme, Rot als einzige Farbe (die Farbwerte in wr-common.js und wr-bilder.js
      setzt build_wr.py beim Bauen um, hier folgen die benannten Farben und die Verläufe).
   2. Jede Einstiegsfolie einer Station zeigt eine bewegte Szene (SN), die übrigen Einstiegsfolien das Schlussbild (SS). */
Object.assign(WC, { ink: '#161616', ink2: '#6b5a44', line: '#161616', card: '#efe4c8', gelb: '#c23b2a', gruen: '#161616', rot: '#c23b2a', blau: '#161616', lila: '#161616', orange: '#c23b2a' });
(function papierVerlaeufe() {
  const s = document.getElementById('wr-defs'); if (!s) return;
  const P = '#f4ead2', P2 = '#efe4c8', I = '#161616', R = '#c23b2a';
  const F = { tisch: P2, papier: P, glanz: null, schatten: null, glas: P, rot: R, rotS: R, orange: R, pink: R, gold: R, goldr: R, kruste: R };
  s.querySelectorAll('linearGradient,radialGradient').forEach(g => {
    const k = g.id.replace('wg-', ''), c = k in F ? F[k] : I;
    g.querySelectorAll('stop').forEach(st => { st.setAttribute('stop-color', c || P); st.setAttribute('stop-opacity', c ? 1 : 0); });
  });
})();
/* Station → Szene (Schnitt). Einstiege mit „Erst ausprobieren“ (g4e, m3e) behalten ihr Bild. */
[[ST_BEDARF, 'wunsch'], [ST_KAUF, 'werbeplakat'], [ST_GELD, 'girokonto'], [ST_PROD, 'fahrradwerk'], [ST_ORG, 'treppe'], [ST_FERT, 'fertigung'], [ST_MARK, 'guerilla'],
 [ST_RECHT, 'urteil'], [ST_HAFT, 'ball'], [ST_STRAF, 'diebstahl'], [ST_MEDIEN, 'foto'], [ST_KV, 'kauf'], [ST_EIG, 'fahrrad'], [ST_GF, 'taschengeld'], [ST_MANGEL, 'toaster'],
 [ST_IDEE, 'waffelstand'], [ST_KALK, 'breakeven'], [ST_BIL, 'bilanz'], [ST_GUV, 'ofen'], [ST_UNTER, 'netz'], [ST_LAND, 'sektoren'], [ST_STAAT, 'kreislauf'], [ST_CSR, 'stakeholder'],
 [ST_OEFF, 'ebenen'], [ST_VERK, 'parken'], [ST_VERF, 'urteil'], [ST_NACHF, 'eisdiele'], [ST_ANG, 'preis'], [ST_GG, 'eisdiele'], [ST_ONLINE, 'bewertung'], [ST_HOMO, 'suche'],
 [ST_ANKER, 'anker'], [ST_BESITZ, 'verlust'], [ST_NUDGE, 'nudge'], [ST_ANLAGE, 'eier'], [ST_FORM, 'kapital']].forEach(([st, s]) => {
  let erst = true;
  st.steps.forEach(x => { if (!x.ein || x.id === 'g4e' || x.id === 'm3e') return; x.scene = erst ? SN(s) : SS(s); erst = false; });
});
/* Münze im Scherenschnitt: rot, Eurozeichen in einer Schrift, die es sicher hat */
IC.muenze = (g) => g.append(sv('circle', { r: 13, fill: '#c23b2a' }), sv('circle', { r: 9, fill: 'none', stroke: '#f4ead2', 'stroke-width': 1.4 }), sv('text', { x: 0, y: 5, 'text-anchor': 'middle', style: 'font:700 14px Georgia,serif;fill:#f4ead2!important;stroke:none', html: '€' }));