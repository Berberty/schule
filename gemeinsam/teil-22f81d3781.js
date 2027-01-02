'use strict';/*teil*/

/* ================= WWG 8 · Lernbereich 1: Ökonomisches Handeln im privaten Haushalt ================= */
const ST_BEDARF = ST('Wünsche und Knappheit', 'Bedürfnisse, Knappheit, Entscheiden', 7, ...AC[0], [
  { id: 'h1e', ref: 'Bedürfnis', pts: 1, ein: 1,
    q: 'Ein <b>Bedürfnis</b> ist der Wunsch, einen Mangel zu beseitigen. Hunger stillen, Musik hören, ins Kino gehen: Was davon ist ein Bedürfnis?',
    scene: sc(Tafel, { items: [{ ic: 'brot', t: 'Hunger stillen' }, { ic: 'kopfhoerer', t: 'Musik hören' }, { ic: 'ticket', t: 'Kino mit Freunden' }] }),
    ui: MC(['Alle drei: Hinter jedem steht ein Wunsch, der erfüllt werden will', ['Nur Hunger stillen', 'Auch Musik und Kino wünscht man sich.'], ['Keines, Bedürfnisse sind nur Dinge zum Anfassen', 'Ein Bedürfnis ist ein Wunsch, kein Gegenstand.']],
      'Bedürfnisse sind Wünsche. Manche sichern das Leben, andere machen es schöner.'),
    hint: 'Frage dich bei jedem Beispiel: Fehlt hier etwas, das man gern hätte?' },
  { id: 'h1a', ref: 'Arten', pts: 3,
    q: 'Ordne zu: Existenzbedürfnis (zum Leben nötig), Kulturbedürfnis (gehört in unserer Gesellschaft dazu) oder Luxusbedürfnis.',
    scene: sc(Tafel, { items: [{ ic: 'brot', t: 'Existenz', sub: 'zum Leben nötig' }, { ic: 'handy', t: 'Kultur', sub: 'gehört dazu' }, { ic: 'stern', t: 'Luxus', sub: 'besonders, teuer' }] }),
    ui: CL(['Existenz', 'Kultur', 'Luxus'], [['ein warmer Wintermantel', 0, 'Ohne Wärme geht es im Winter nicht.'], ['ein Handy zum Telefonieren', 1, 'Fast jeder hat eines; zum Überleben nötig ist es nicht.'], ['ein Sportwagen', 2, 'Den braucht niemand zum Leben, und er ist sehr teuer.'], ['Trinkwasser', 0, 'Ohne Wasser kein Leben.']],
      'Die Grenzen verschieben sich: Was früher Luxus war, kann heute Kultur sein.'),
    hint: 'Existenz: ohne das geht Leben nicht. Luxus: schön, aber selten und teuer.' },
  { id: 'h1b', ref: 'Knappheit', pts: 3,
    q: 'Lea hat 40&nbsp;€ Taschengeld. Sie wünscht sich Kopfhörer (40&nbsp;€) und einen Kinobesuch mit Snacks (15&nbsp;€). Warum muss sie entscheiden?',
    scene: sc(Budget, { ein: [['Taschengeld', 40]], aus: [['Kopfhörer', 40, 'kopfhoerer'], ['Kino', 15, 'ticket', 0]], lab: 'Wunsch' }),
    ui: MC(['Ihr Geld ist knapp: Es reicht nicht für alle Wünsche', ['Weil Kino verboten ist', 'Verboten ist nichts davon.'], ['Weil Kopfhörer kein Bedürfnis sind', 'Auch Kopfhörer wünscht man sich.']],
      'Die Wünsche sind größer als die Mittel. Diese <b>Knappheit</b> zwingt zum Wirtschaften.', { gate: sn(1), gateMsg: 'Schalte zuerst das Kino dazu.' }),
    hint: 'Schalte das Kino zu und sieh dir die Zahl rechts an.' },
  { id: 'h1c', ref: 'Verzicht', pts: 3,
    q: 'Lea kauft die Kopfhörer. Worauf verzichtet sie damit?',
    scene: sc(Waage, { links: 'Kopfhörer', rechts: 'Kino', items: [{ t: 'Musik jeden Tag', s: 'l', w: 2 }, { t: 'hält lange', s: 'l', w: 1 }, { t: 'Abend mit Freunden', s: 'r', w: 2 }] }),
    ui: MC(['Auf das Kino: Das ist der Preis ihrer Entscheidung', ['Auf nichts', 'Das Geld ist danach weg.'], ['Auf das Taschengeld des nächsten Jahres', 'Es geht nur um diesen Monat.']],
      'Der Nutzen der besten Möglichkeit, auf die man verzichtet, heißt <b>Opportunitätskosten</b>.'),
    hint: 'Was hätte sie mit denselben 40 € sonst noch tun können?' },
  { id: 'h1d', ref: 'Prinzip', pts: 3,
    q: 'Ordne zu: Wer wirtschaftet, handelt nach dem Maximalprinzip oder nach dem Minimalprinzip.',
    scene: sc(Tafel, { items: [{ ic: 'muenze', t: 'Maximalprinzip', sub: 'feste Mittel|möglichst viel erreichen' }, { ic: 'haken', t: 'Minimalprinzip', sub: 'festes Ziel|möglichst wenig einsetzen' }], tap: false }),
    ui: CL(['Maximal', 'Minimal'], [['Mit 20 € so viele Schulhefte wie möglich kaufen', 0, 'Das Geld steht fest, die Menge soll groß sein.'], ['Ein bestimmtes Rad so günstig wie möglich kaufen', 1, 'Das Ziel steht fest, der Preis soll klein sein.'], ['In einer Stunde so viele Vokabeln wie möglich lernen', 0, 'Die Zeit steht fest.'], ['Für 30 Vokabeln möglichst wenig Zeit brauchen', 1, 'Das Ziel steht fest.']],
      'Beide Regeln heißen zusammen <b>ökonomisches Prinzip</b>: mit knappen Mitteln vernünftig umgehen.'),
    hint: 'Was steht fest: das Geld (die Zeit) oder das Ziel?' }
]);

const ST_KAUF = ST('Klug einkaufen', 'Nachhaltigkeit, Werbung', 7, ...AC[1], [
  { id: 'h2e', ref: 'Nachhaltig', pts: 1, ein: 1,
    q: '<b>Nachhaltig</b> handelt, wer heute so lebt, dass auch Menschen später noch gut leben können. Was ist nachhaltig?',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'Umwelt', sub: 'ökologisch' }, { ic: 'muenze', t: 'Geld', sub: 'ökonomisch' }, { ic: 'globus', t: 'Menschen', sub: 'sozial' }] }),
    ui: MC(['Eine Jacke kaufen, die viele Jahre hält', ['Jeden Monat eine neue Billigjacke', 'Das kostet Rohstoffe und am Ende auch mehr Geld.'], ['Eine Jacke nach einem Mal wegwerfen', 'Das verschwendet Rohstoffe.']],
      'Nachhaltigkeit hat drei Seiten: Umwelt, Geld und die Menschen, die etwas herstellen.'),
    hint: 'Was schont Rohstoffe und Geldbeutel zugleich?' },
  { id: 'h2a', ref: 'Drei Seiten', pts: 3,
    q: 'Ordne jedem Merkmal einer Jeans die Seite der Nachhaltigkeit zu.',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'ökologisch' }, { ic: 'muenze', t: 'ökonomisch' }, { ic: 'globus', t: 'sozial' }], tap: false }),
    ui: CL(['ökologisch', 'ökonomisch', 'sozial'], [['Baumwolle aus Anbau ohne Gift', 0, 'Das schont Boden und Wasser.'], ['Näherinnen bekommen einen fairen Lohn', 2, 'Es geht um die Menschen in der Fabrik.'], ['Die Jeans hält fünf Jahre und spart so Geld', 1, 'Es geht um den Geldbeutel.'], ['Kurze Transportwege', 0, 'Weniger Abgase.']],
      'Eine wirklich nachhaltige Wahl achtet auf alle drei Seiten.'),
    hint: 'Umwelt, Geld oder Menschen: Worum geht es im Satz?' },
  { id: 'h2b', ref: 'Werbung', pts: 3,
    q: 'Eine Influencerin hält ein Getränk in die Kamera. Was muss im Video stehen, wenn sie dafür Geld bekommt?',
    scene: sc(Tafel, { items: [{ ic: 'handy', t: 'Video' }, { ic: 'megafon', t: 'Werbung' }, { ic: 'muenze', t: 'Bezahlung' }] }),
    ui: MC(['Der Hinweis „Werbung“ oder „Anzeige“', ['Nichts, das ist ihre Meinung', 'Wer bezahlt wird, muss das kennzeichnen.'], ['Nur der Preis des Getränks', 'Der Preis allein verrät nicht, dass sie bezahlt wurde.']],
      'Bezahlte Werbung muss als Werbung erkennbar sein. So können Zuschauer sie richtig einordnen.'),
    hint: 'Zuschauer sollen erkennen, dass jemand dafür bezahlt hat.' },
  { id: 'h2c', ref: 'Tricks', pts: 3,
    q: 'Welche Sätze beschreiben, wie Werbung uns beeinflusst?',
    scene: sc(Anker, { alt: 99, neu: 49 }),
    ui: Task.multi({ items: [{ t: 'Sie zeigt glückliche Menschen, damit wir das Gefühl kaufen', ok: 1 }, { t: 'Ein durchgestrichener hoher Preis lässt den neuen günstig wirken', ok: 1 }, { t: '„Nur heute!“ setzt uns unter Zeitdruck', ok: 1 }, { t: 'Werbung nennt immer alle Nachteile eines Produkts', fb: 'Nachteile verschweigt Werbung meist.' }],
      ok: 'Werbung informiert, will aber vor allem verkaufen. Wer die Tricks kennt, entscheidet freier.' }),
    hint: 'Drei der vier Sätze stimmen.' },
  { id: 'h2d', ref: 'Vergleich', pts: 3,
    q: 'Zwei Rucksäcke: A kostet 30&nbsp;€ und hält etwa 2 Jahre, B kostet 60&nbsp;€ und hält etwa 6 Jahre. Was kostet B im Jahr?',
    scene: sc(Tafel, { items: [{ ic: 'rucksack', t: 'A: 30 €', sub: 'hält 2 Jahre' }, { ic: 'rucksack', t: 'B: 60 €', sub: 'hält 6 Jahre', c: WC.gruen }], tap: false }),
    ui: NU('Kosten im Jahr', 10, '€', ['€', 'Jahre'], 'B kostet 60&nbsp;€ / 6 = 10&nbsp;€ im Jahr, A dagegen 30&nbsp;€ / 2 = 15&nbsp;€. Der teurere Rucksack ist auf Dauer günstiger.'),
    hint: 'Teile den Preis durch die Jahre.' }
]);

const ST_GELD = ST('Mit Geld umgehen', 'Zahlen, Haushaltsplan, Schulden', 8, ...AC[2], [
  { id: 'h3e', ref: 'Girokonto', pts: 1, ein: 1,
    q: 'Auf einem <b>Girokonto</b> bei einer Bank kommt Geld an, und von dort wird bezahlt. Was gehört dazu?',
    scene: sc(Tafel, { items: [{ ic: 'bank', t: 'Bank' }, { ic: 'karte', t: 'Bankkarte' }, { ic: 'handy', t: 'Online-Banking' }] }),
    ui: MC(['Eine Bankkarte, mit der man im Laden bezahlen kann', ['Ein Sparschwein', 'Das steht zu Hause, nicht bei der Bank.'], ['Bargeld im Geldbeutel', 'Bargeld ist schon abgehoben.']],
      'Mit der Bankkarte (Girocard) wird der Betrag gleich vom Girokonto abgebucht.'),
    hint: 'Was verbindet den Laden mit deinem Konto?' },
  { id: 'h3a', ref: 'Zahlungsarten', pts: 4,
    q: 'Ordne jede Zahlungsart ihrer Beschreibung zu.',
    scene: sc(Tafel, { items: [{ ic: 'schein', t: 'bar' }, { ic: 'karte', t: 'Karte' }, { ic: 'pc', t: 'Überweisung' }, { ic: 'vertrag', t: 'Lastschrift' }], cols: 4, th: 96 }),
    ui: MA([['Bargeld', 'Scheine und Münzen wechseln sofort den Besitzer'], ['Girocard', 'Der Betrag wird gleich vom Konto abgebucht'], ['Überweisung', 'Ich schicke Geld von meinem Konto auf ein anderes'], ['Lastschrift', 'Der Empfänger holt das Geld mit meiner Erlaubnis ab']],
      'Bei der Lastschrift gibt man die Erlaubnis vorher. Eine falsche Abbuchung kann man zurückholen lassen.'),
    hint: 'Wer bewegt das Geld: ich, die Karte oder der Empfänger?' },
  { id: 'h3b', ref: 'Haushaltsplan', pts: 3,
    q: 'Jonas bekommt 40&nbsp;€ Taschengeld und 10&nbsp;€ von der Oma. Schalte das neue Spiel (20&nbsp;€) dazu. Wie viel fehlt dann?',
    scene: sc(Budget, { ein: [['Taschengeld', 40], ['Oma', 10]], aus: [['Handy', 15], ['Snacks', 10], ['Sparen', 10], ['Kino', 10], ['Spiel', 20, 'konsole', 0]] }),
    ui: NU('Es fehlen', 15, '€', ['€', '%'], 'Ausgaben 15 + 10 + 10 + 10 + 20 = 65&nbsp;€, Einnahmen 50&nbsp;€. Es fehlen 15&nbsp;€. Ein Haushaltsplan zeigt das, bevor man kauft.'),
    hint: 'Zähle alle Ausgaben zusammen und ziehe sie von 50 € ab.' },
  { id: 'h3c', ref: 'Ausgleich', pts: 3,
    q: 'Wie kann Jonas das Spiel kaufen, ohne Schulden zu machen?',
    scene: sc(Budget, { ein: [['Taschengeld', 40], ['Oma', 10]], aus: [['Handy', 15], ['Snacks', 10], ['Sparen', 10], ['Kino', 10], ['Spiel', 20, 'konsole']] }),
    ui: MC(['Diesen Monat auf Kino und Snacks verzichten', ['Sich das Geld bei Freunden leihen und hoffen', 'Dann hat er Schulden.'], ['Einfach weniger auf den Plan schreiben', 'Die Ausgaben bleiben trotzdem.']],
      'Ein ausgeglichener Plan: Die Ausgaben sind nicht größer als die Einnahmen.', { gate: snAny(1, 3), gateMsg: 'Probiere zuerst, Ausgaben abzuwählen.' }),
    hint: 'Schalte Ausgaben ab, bis rechts nichts mehr fehlt.' },
  { id: 'h3d', ref: 'Raten', pts: 3,
    q: 'Ein Handy kostet 300&nbsp;€. Auf Raten zahlt man 12 Monate lang je 30&nbsp;€. Wie viel zahlt man insgesamt mehr?',
    scene: sc(Ablauf, { schritte: [{ ic: 'handy', t: 'Kauf|heute' }, { ic: 'uhr', t: '12 Monate|je 30 €' }, { ic: 'muenze', t: 'zusammen|?' }], knopf: 'Weiter' }),
    ui: NU('mehr', 60, '€', ['€', 'Monate'], '12 · 30&nbsp;€ = 360&nbsp;€, also 60&nbsp;€ mehr. Ratenkauf kostet Zinsen. Wer viele Raten hat, kann sich <b>überschulden</b>: Das Einkommen reicht dann nicht mehr für alle Zahlungen. Hilfe gibt es bei einer Schuldnerberatung.'),
    hint: 'Rechne erst 12 mal 30 €.' }
]);

/* ================= WWG 8 · Lernbereich 2: Ökonomisches Handeln im Unternehmen ================= */
const ST_PROD = ST('Wie ein Fahrrad entsteht', 'Produktionsfaktoren, Arbeitsteilung', 7, ...AC[0], [
  { id: 'u1e', ref: 'Unternehmen', pts: 1, ein: 1,
    q: 'Ein <b>Unternehmen</b> stellt Güter her oder bietet Dienste an und verkauft sie. Was ist ein Unternehmen?',
    scene: sc(Tafel, { items: [{ ic: 'fabrik', t: 'Fahrradwerk' }, { ic: 'laden', t: 'Fahrradladen' }, { ic: 'haus', t: 'Familie' }] }),
    ui: MC(['Das Fahrradwerk und der Fahrradladen', ['Nur das Fahrradwerk', 'Auch der Laden verkauft, er bietet einen Dienst an.'], ['Die Familie', 'Eine Familie ist ein privater Haushalt.']],
      'Haushalte kaufen und verbrauchen, Unternehmen stellen her und verkaufen.'),
    hint: 'Wer verkauft etwas?' },
  { id: 'u1a', ref: 'Faktoren', pts: 3,
    q: 'Für ein Fahrrad braucht man drei <b>Produktionsfaktoren</b>. Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'zahnrad', t: 'Arbeit' }, { ic: 'fabrik', t: 'Betriebsmittel' }, { ic: 'paket', t: 'Werkstoffe' }], tap: false }),
    ui: MA([['Arbeit', 'Menschen, die schweißen, montieren, verkaufen'], ['Betriebsmittel', 'Halle, Maschinen, Werkzeug'], ['Werkstoffe', 'Stahlrohre, Reifen, Schrauben']],
      'Werkstoffe gehen ins Produkt ein, Betriebsmittel bleiben im Betrieb und werden mehrmals genutzt.'),
    hint: 'Was steckt am Ende im Fahrrad selbst?' },
  { id: 'u1b', ref: 'Arbeitsteilung', pts: 3,
    q: 'Spiel den Weg durch die Werkhalle durch. Was ist <b>Arbeitsteilung</b>?',
    scene: sc(Ablauf, { titel: 'Fahrradbau in fünf Schritten', schritte: [{ ic: 'paket', t: 'Rohre|zuschneiden' }, { ic: 'zahnrad', t: 'Rahmen|schweißen' }, { ic: 'stern', t: 'lackieren' }, { ic: 'fahrrad', t: 'montieren' }, { ic: 'haken', t: 'prüfen' }] }),
    ui: MC(['Jeder übernimmt einen Teil der Arbeit und wird darin geübt', ['Jeder baut ein ganzes Fahrrad allein', 'Das ist das Gegenteil.'], ['Die Maschine macht alles, Menschen schauen zu', 'Menschen arbeiten an jeder Stelle mit.']],
      'Wer immer denselben Schritt macht, wird schnell und genau: Das ist <b>Spezialisierung</b>.', { gate: sn('ende'), gateMsg: 'Spiele zuerst alle Schritte durch.' }),
    hint: 'Drücke „Nächster Schritt“, bis das Rad geprüft ist.' },
  { id: 'u1c', ref: 'Vor und Nach', pts: 4,
    q: 'Vorteil oder Nachteil der Arbeitsteilung?',
    scene: sc(Waage, { links: 'Vorteile', rechts: 'Nachteile', items: [{ t: 'schneller', s: 'l', w: 2 }, { t: 'günstiger', s: 'l', w: 2 }, { t: 'eintönig', s: 'r', w: 1 }, { t: 'abhängig', s: 'r', w: 1 }] }),
    ui: CL(['Vorteil', 'Nachteil'], [['Es entstehen mehr Fahrräder in derselben Zeit', 0, 'Geübte Hände sind schnell.'], ['Die Arbeit kann eintönig werden', 1, 'Immer derselbe Handgriff ermüdet.'], ['Fällt eine Station aus, steht die ganze Kette', 1, 'Alle hängen voneinander ab.'], ['Jedes Rad wird günstiger', 0, 'Mehr Räder in derselben Zeit senken die Kosten je Rad.']],
      'Unternehmen versuchen, Nachteile auszugleichen, zum Beispiel mit Wechsel der Arbeitsplätze.'),
    hint: 'Ist das gut oder schlecht für das Unternehmen oder die Beschäftigten?' }
]);

const ST_ORG = ST('Wer macht was?', 'Aufbau- und Ablauforganisation', 7, ...AC[1], [
  { id: 'u2e', ref: 'Stelle', pts: 1, ein: 1,
    q: 'Eine <b>Stelle</b> sind die Aufgaben einer Person, zum Beispiel „Einkäufer“. Mehrere Stellen bilden eine <b>Abteilung</b>. Was ist eine Abteilung?',
    scene: sc(Organ),
    ui: MC(['Der Vertrieb mit Verkauf und Werbung', ['Die Einkäuferin', 'Das ist eine einzelne Stelle.'], ['Ein Fahrrad', 'Das ist ein Produkt.']],
      'Ein Schaubild, das zeigt, wer wem zugeordnet ist, heißt <b>Organigramm</b>. Es stellt die <b>Aufbauorganisation</b> dar.'),
    hint: 'In welcher Antwort stecken mehrere Stellen?' },
  { id: 'u2a', ref: 'Organigramm', pts: 3,
    q: 'Wer entscheidet, ob das Werk ein neues E-Bike baut?',
    scene: sc(Organ),
    ui: MC(['Die Geschäftsleitung', ['Die Stelle Montage', 'Sie setzt Entscheidungen um.'], ['Die Buchhaltung', 'Sie hält die Zahlen fest.']],
      'Stellen mit Leitungsaufgaben heißen <b>Instanzen</b>. Ganz oben steht die Geschäftsleitung.'),
    hint: 'Wer steht im Organigramm ganz oben?' },
  { id: 'u2b', ref: 'Abteilungen', pts: 4,
    q: 'Welche Abteilung ist zuständig?',
    scene: sc(Organ),
    ui: MA([['Einkauf', 'Bestellt Reifen beim Lieferanten'], ['Produktion', 'Schweißt und montiert die Räder'], ['Vertrieb', 'Plant die Anzeige für das neue Modell'], ['Verwaltung', 'Zahlt die Löhne aus']],
      'Jede Abteilung hat ihren Bereich. Zusammen ergeben sie das Unternehmen.'),
    hint: 'Was kommt vor der Herstellung, was danach?' },
  { id: 'u2c', ref: 'Ablauf', pts: 3,
    q: 'Die <b>Ablauforganisation</b> legt die Reihenfolge der Arbeit fest. Bring die Bestellung eines Rades in die richtige Reihenfolge.',
    scene: sc(Ablauf, { schritte: [{ ic: 'handy', t: 'Kunde|bestellt' }, { ic: 'paket', t: 'Teile aus|dem Lager' }, { ic: 'zahnrad', t: 'Rad wird|gebaut' }, { ic: 'lkw', t: 'Lieferung' }, { ic: 'schein', t: 'Rechnung|bezahlt' }] }),
    ui: OR(['Bestellung kommt an', 'Teile werden aus dem Lager geholt', 'Das Rad wird gebaut', 'Das Rad wird geliefert', 'Die Rechnung wird bezahlt'],
      'Aufbau: wer wofür zuständig ist. Ablauf: wann was geschieht.'),
    hint: 'Ohne Teile kein Bau, ohne Rad keine Lieferung.' }
]);

const ST_FERT = ST('Einzeln oder in Massen', 'Fertigungsarten', 6, ...AC[2], [
  { id: 'u3e', ref: 'Stückzahl', pts: 1, ein: 1,
    q: 'Unternehmen fertigen ein einzelnes Stück, eine begrenzte <b>Serie</b> oder riesige <b>Massen</b>. Was wird in Massen gefertigt?',
    scene: sc(Tafel, { items: [{ ic: 'haus', t: 'ein Haus', sub: 'Einzelfertigung' }, { ic: 'fahrrad', t: 'ein Radmodell', sub: 'Serienfertigung' }, { ic: 'zahnrad', t: 'Schrauben', sub: 'Massenfertigung' }] }),
    ui: MC(['Schrauben', ['Ein Haus nach eigenem Plan', 'Das gibt es nur einmal.'], ['Ein maßgeschneiderter Anzug', 'Der passt nur einer Person.']],
      'Schrauben werden in Millionen gleicher Stücke hergestellt, oft ohne Ende geplant.'),
    hint: 'Wovon braucht man Millionen gleicher Stücke?' },
  { id: 'u3a', ref: 'Zuordnen', pts: 4,
    q: 'Welche Fertigungsart passt?',
    scene: sc(Tafel, { items: [{ ic: 'haus', t: 'Einzel' }, { ic: 'fahrrad', t: 'Serie' }, { ic: 'zahnrad', t: 'Masse' }], tap: false }),
    ui: CL(['Einzel', 'Serie', 'Masse'], [['eine Brücke über einen Fluss', 0, 'Jede Brücke wird für ihren Ort geplant.'], ['5000 Räder eines Modells, dann kommt das nächste', 1, 'Begrenzte Stückzahl, dann Umstellung.'], ['Getränkedosen', 2, 'Unzählige gleiche Dosen.'], ['ein Ehering mit Gravur', 0, 'Für genau ein Paar.']],
      'Je größer die Stückzahl, desto mehr lohnen sich Maschinen und Fließbänder.'),
    hint: 'Einmal, eine begrenzte Zahl oder fast unbegrenzt viele?' },
  { id: 'u3b', ref: 'Kosten', pts: 3,
    q: 'Eine Maschine kostet 10&nbsp;000&nbsp;€. Werden 1000 Teile damit gemacht, entfallen auf jedes Teil 10&nbsp;€. Wie viel sind es bei 10&nbsp;000 Teilen?',
    scene: sc(Tafel, { items: [{ ic: 'zahnrad', t: '1000 Teile', sub: '10 € je Teil' }, { ic: 'zahnrad', t: '10 000 Teile', sub: '? € je Teil', c: WC.gruen }], tap: false }),
    ui: NU('Maschinenkosten je Teil', 1, '€', ['€', 'Teile'], '10&nbsp;000&nbsp;€ / 10&nbsp;000 = 1&nbsp;€ je Teil. Deshalb sind Massenwaren günstig.'),
    hint: 'Teile 10 000 € durch 10 000 Teile.' }
]);

const ST_MARK = ST('Kunden gewinnen', 'Marketing-Mix', 7, ...AC[3], [
  { id: 'u4e', ref: 'Marketing', pts: 1, ein: 1,
    q: '<b>Marketing</b> heißt: alles, was ein Unternehmen tut, damit Kunden sein Produkt kaufen. Was gehört dazu?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'Produkt' }, { ic: 'euro', t: 'Preis' }, { ic: 'megafon', t: 'Werbung' }, { ic: 'lkw', t: 'Vertrieb' }], cols: 4, th: 96 }),
    ui: MC(['Herausfinden, was Kunden wollen, und es bekannt machen', ['Nur die Buchhaltung', 'Die zählt das Geld.'], ['Nur das Schweißen der Rahmen', 'Das ist Produktion.']],
      'Marketing hat vier Bereiche: Produkt, Preis, Kommunikation (Werbung) und Vertrieb. Zusammen heißen sie <b>Marketing-Mix</b>.'),
    hint: 'Es geht um die Kunden.' },
  { id: 'u4a', ref: 'Vier Bereiche', pts: 4,
    q: 'Zu welchem Bereich des Marketing-Mix gehört die Maßnahme?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'Produkt' }, { ic: 'euro', t: 'Preis' }, { ic: 'megafon', t: 'Kommunikation' }, { ic: 'lkw', t: 'Vertrieb' }], cols: 4, th: 96, tap: false }),
    ui: MA([['Produktpolitik', 'Ein Rad mit Gepäckträger für Schüler entwickeln'], ['Preispolitik', 'Zum Schulbeginn 10 % Rabatt'], ['Kommunikationspolitik', 'Ein Video in sozialen Netzwerken'], ['Distributionspolitik', 'Verkauf auch im eigenen Onlineshop']],
      'Distribution heißt Verteilung: auf welchem Weg das Produkt zum Kunden kommt.'),
    hint: 'Was wird verändert: das Rad, der Preis, die Werbung oder der Weg zum Kunden?' },
  { id: 'u4b', ref: 'Marktforschung', pts: 3,
    q: 'Bevor das Werk ein Schülerrad baut, befragt es 200 Schüler. 50 wünschen sich ein E-Bike. Wie viel Prozent sind das?',
    scene: sc(Tafel, { items: [{ ic: 'handy', t: '200 befragt' }, { ic: 'fahrrad', t: '50 wollen E-Bike', c: WC.gruen }], tap: false }),
    ui: NU('Anteil', 25, '%', ['%', 'Schüler'], '50 / 200 = 0,25 = 25&nbsp;%. Eine solche Befragung heißt <b>Marktforschung</b>.'),
    hint: '50 von 200 ist ein Viertel.' },
  { id: 'u4c', ref: 'Preis', pts: 3,
    q: 'Das Werk senkt den Preis eines Rades von 500&nbsp;€ um 10&nbsp;%. Was kostet es dann?',
    scene: sc(Anker, { alt: 500, neu: '?', ware: 'fahrrad' }),
    ui: NU('neuer Preis', 450, '€', ['€', '%'], '10&nbsp;% von 500&nbsp;€ sind 50&nbsp;€. Das Rad kostet 450&nbsp;€.'),
    hint: 'Ein Zehntel von 500 € abziehen.' }
]);

/* ================= WWG 8 · Lernbereich 3: Rechtlich verantwortliches Handeln ================= */
const ST_RECHT = ST('Wozu Recht?', 'Zivilrecht und Strafrecht', 6, ...AC[0], [
  { id: 'r1e', ref: 'Regeln', pts: 1, ein: 1,
    q: 'Ohne Regeln setzt sich der Stärkere durch. <b>Recht</b> sind Regeln, die der Staat festlegt und durchsetzt. Wozu dient es?',
    scene: sc(Tafel, { items: [{ ic: 'waage', t: 'gerecht' }, { ic: 'haken', t: 'Frieden' }, { ic: 'ausweis', t: 'Schutz' }] }),
    ui: MC(['Es schützt Schwächere und sorgt für ein friedliches Miteinander', ['Es macht Streit unmöglich', 'Streit gibt es weiter, Recht regelt seine Lösung.'], ['Es gilt nur für Erwachsene', 'Auch Jugendliche haben Rechte und Pflichten.']],
      'Das Recht steht vor allem in Gesetzen, zum Beispiel im Bürgerlichen Gesetzbuch (BGB) und im Strafgesetzbuch (StGB).'),
    hint: 'Was wäre ohne Regeln?' },
  { id: 'r1a', ref: 'Zwei Bereiche', pts: 4,
    q: 'Im <b>Zivilrecht</b> regeln Bürger ihre Sachen untereinander. Im <b>Strafrecht</b> bestraft der Staat Taten. Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'vertrag', t: 'Zivilrecht', sub: 'BGB · Bürger und Bürger' }, { ic: 'hammer', t: 'Strafrecht', sub: 'StGB · Staat straft' }], tap: false }),
    ui: CL(['Zivilrecht', 'Strafrecht'], [['Tim kauft ein gebrauchtes Rad', 0, 'Ein Vertrag zwischen zwei Bürgern.'], ['Jemand stiehlt ein Rad', 1, 'Diebstahl ist eine Straftat.'], ['Nach einem Unfall zahlt jemand den Schaden', 0, 'Schadensersatz regelt das BGB.'], ['Jemand schlägt einen anderen', 1, 'Körperverletzung ist eine Straftat.']],
      'Eine Tat kann beides auslösen: Strafe vom Staat und Schadensersatz für das Opfer.'),
    hint: 'Geht es um Ausgleich zwischen zwei Menschen oder um eine Strafe?' },
  { id: 'r1b', ref: 'Beides', pts: 3,
    q: 'Max wirft absichtlich eine Scheibe ein. Was kann folgen?',
    scene: sc(Tafel, { items: [{ ic: 'muenze', t: 'Schadensersatz', sub: 'an den Eigentümer' }, { ic: 'hammer', t: 'Strafe', sub: 'vom Staat' }], tap: false }),
    ui: MC(['Schadensersatz für den Eigentümer und eine Strafe', ['Nur eine Strafe', 'Der Eigentümer will auch seine Scheibe bezahlt haben.'], ['Nur Schadensersatz', 'Absichtliche Sachbeschädigung ist auch strafbar.']],
      'Zivilrecht und Strafrecht laufen hier nebeneinander, weil Max die Scheibe absichtlich einwirft. Wäre es nur aus Unachtsamkeit passiert, müsste er den Schaden ersetzen, aber keine Strafe fürchten.'),
    hint: 'Denk an den Eigentümer und an den Staat.' }
]);

const ST_HAFT = ST('Für Schäden einstehen', 'Deliktsfähigkeit, Aufsicht', 7, ...AC[1], [
  { id: 'r2e', ref: 'Delikt', pts: 1, ein: 1,
    q: 'Wer einem anderen schuldhaft einen Schaden zufügt, begeht ein <b>Delikt</b> und muss den Schaden ersetzen. Wann ist das so?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'Rad zerkratzt' }, { ic: 'muenze', t: 'Schaden ersetzen' }] }),
    ui: MC(['Wenn man nicht aufgepasst oder es absichtlich getan hat', ['Immer, auch ohne jedes Verschulden', 'Ohne Schuld haftet man in der Regel nicht.'], ['Nie, Schäden sind Pech', 'Wer schuld ist, zahlt.']],
      'Schuldhaft heißt: absichtlich (vorsätzlich) oder unvorsichtig (fahrlässig).'),
    hint: 'Kommt es darauf an, ob jemand schuld ist?' },
  { id: 'r2a', ref: 'Alter', pts: 3,
    q: 'Prüfe die Altersstufen. Ab welchem Alter haftet man grundsätzlich überhaupt für Schäden?',
    scene: sc(Alter, { art: 'delikt', alter: [5, 8, 12, 15, 19] }),
    ui: MC(['ab 7 Jahren', ['ab 14 Jahren', 'Das ist das Alter der Strafmündigkeit.'], ['erst ab 18 Jahren', 'Ab 18 haftet man voll, aber schon vorher bedingt.']],
      'Unter 7 Jahren haftet niemand. Von 7 bis 17 kommt es darauf an, ob man die Folgen einsehen konnte. Im Straßenverkehr gilt die Grenze 10 Jahre.', { gate: snAny('a5', 'a8'), gateMsg: 'Probiere zuerst einige Altersstufen aus.' }),
    hint: 'Tippe 5 Jahre und 8 Jahre an.' },
  { id: 'r2b', ref: 'Fälle', pts: 4,
    q: 'Muss das Kind (bzw. der Jugendliche) selbst haften?',
    scene: sc(Alter, { art: 'delikt', alter: [6, 9, 15] }),
    ui: CL(['haftet', 'haftet nicht'], [['Mia (6) kratzt mit einem Stein in ein Auto', 1, 'Unter 7 haftet niemand.'], ['Ben (15) wirft absichtlich einen Ball in eine Scheibe', 0, 'Mit 15 sieht man die Folgen ein.'], ['Lena (9) fährt mit dem Rad aus Versehen gegen ein fahrendes Auto', 1, 'Im Straßenverkehr haftet man erst ab 10.']],
      'Wer haftet, muss den Schaden zahlen, notfalls später von eigenem Geld. Oft springt eine Haftpflichtversicherung ein, aber nicht bei Absicht wie bei Ben.'),
    hint: 'Achte auf das Alter und, bei Lena, auf den Straßenverkehr.' },
  { id: 'r2c', ref: 'Aufsicht', pts: 3,
    q: 'Die Eltern der 4-jährigen Emma lassen sie allein mit Farbe an fremden Autos spielen. Wer haftet?',
    scene: sc(Tafel, { items: [{ ic: 'haus', t: 'Eltern' }, { ic: 'auto', t: 'Auto' }] }),
    ui: MC(['Die Eltern, weil sie ihre Aufsichtspflicht verletzt haben', ['Emma', 'Sie ist unter 7.'], ['Niemand', 'Hier haben die Eltern nicht aufgepasst.']],
      'Eltern müssen ihre Kinder je nach Alter beaufsichtigen. Verletzen sie die <b>Aufsichtspflicht</b>, haften sie selbst.'),
    hint: 'Wer hätte aufpassen müssen?' }
]);

const ST_STRAF = ST('Strafe für Jugendliche', 'Strafmündigkeit, Jugendstrafrecht', 7, ...AC[2], [
  { id: 'r3e', ref: 'Straftat', pts: 1, ein: 1,
    q: 'Eine <b>Straftat</b> ist eine Tat, die ein Gesetz mit Strafe bedroht, meist das Strafgesetzbuch. Was ist eine Straftat?',
    scene: sc(Tafel, { items: [{ ic: 'paket', t: 'Diebstahl' }, { ic: 'handy', t: 'Beleidigung' }, { ic: 'fahrrad', t: 'Rad ohne Licht' }] }),
    ui: MC(['Diebstahl', ['Mit dem Rad ohne Licht fahren', 'Das ist eine Ordnungswidrigkeit; sie kostet Bußgeld, ist aber keine Straftat.'], ['Zu spät zur Schule kommen', 'Das regelt die Schule.']],
      'Auch eine Beleidigung, etwa im Klassenchat, kann eine Straftat sein.'),
    hint: 'Welche Tat steht im Strafgesetzbuch?' },
  { id: 'r3a', ref: 'Strafmündig', pts: 3,
    q: 'Prüfe die Altersstufen. Ab welchem Alter kann man bestraft werden?',
    scene: sc(Alter, { art: 'straf', alter: [12, 15, 19, 22] }),
    ui: MC(['ab 14 Jahren', ['ab 7 Jahren', 'Das ist die Grenze im Zivilrecht.'], ['ab 18 Jahren', 'Schon vorher gilt das Jugendstrafrecht.']],
      'Kinder unter 14 sind <b>strafunmündig</b>. Von 14 bis 17 gilt das Jugendstrafrecht, von 18 bis 20 kann es noch gelten.', { gate: snAny('a12', 'a15'), gateMsg: 'Probiere zuerst einige Altersstufen aus.' }),
    hint: 'Tippe 12 und 15 Jahre an.' },
  { id: 'r3b', ref: 'Erziehung', pts: 3,
    q: 'Was steht im Jugendstrafrecht im Vordergrund?',
    scene: sc(Tafel, { items: [{ ic: 'vertrag', t: 'Weisungen', sub: 'z. B. Kurs besuchen' }, { ic: 'hammer', t: 'Verwarnung,|Auflagen' }, { ic: 'uhr', t: 'Arrest,|Jugendstrafe' }] }),
    ui: MC(['Erziehung: Der junge Mensch soll keine weitere Tat begehen', ['Möglichst harte Strafen', 'Harte Strafen kommen nur bei schweren Taten.'], ['Geldstrafen wie bei Erwachsenen', 'Das Jugendstrafrecht hat eigene Folgen.']],
      'Die Folgen reichen von Weisungen über Verwarnung, Auflagen und Arrest bis zur Jugendstrafe.'),
    hint: 'Der junge Mensch soll lernen.' },
  { id: 'r3c', ref: 'Abstufung', pts: 3,
    q: 'Ordne die Folgen von mild nach schwer.',
    scene: sc(Ablauf, { schritte: [{ ic: 'vertrag', t: 'Weisung' }, { ic: 'hammer', t: 'Verwarnung,|Auflage' }, { ic: 'uhr', t: 'Jugend-|arrest' }, { ic: 'kreuz', t: 'Jugend-|strafe' }], knopf: 'schwerer' }),
    ui: OR(['Weisung, etwa ein Anti-Gewalt-Kurs', 'Verwarnung oder Auflage, etwa Arbeitsstunden', 'Jugendarrest, höchstens vier Wochen', 'Jugendstrafe in einer Jugendstrafanstalt'],
      'Das Jugendgericht wählt die Folge, die zur Tat und zum Menschen passt.'),
    hint: 'Die Jugendstrafe ist die schwerste Folge.' }
]);

const ST_MEDIEN = ST('Fotos, Songs und Chats', 'Medienrecht, Urheberrecht', 7, ...AC[3], [
  { id: 'r4e', ref: 'Eigenes Bild', pts: 1, ein: 1,
    q: 'Jeder Mensch hat ein <b>Recht am eigenen Bild</b>: Fotos von ihm dürfen nur mit seiner Zustimmung veröffentlicht werden. Was ist erlaubt?',
    scene: sc(Tafel, { items: [{ ic: 'kamera', t: 'Foto' }, { ic: 'handy', t: 'posten?' }, { ic: 'haken', t: 'Zustimmung' }] }),
    ui: MC(['Ein Klassenfoto posten, wenn alle zugestimmt haben', ['Ein peinliches Foto einer Mitschülerin posten', 'Ohne Zustimmung verletzt das ihr Recht.'], ['Ein heimlich aufgenommenes Video teilen', 'Auch das braucht die Zustimmung.']],
      'Bei Kindern und Jugendlichen müssen meist auch die Eltern zustimmen.'),
    hint: 'Wer muss vorher gefragt werden?' },
  { id: 'r4a', ref: 'Urheber', pts: 3,
    q: 'Wer ein Lied, ein Foto oder einen Text schafft, ist <b>Urheber</b>. Was darfst du ohne Erlaubnis?',
    scene: sc(Tafel, { items: [{ ic: 'kopfhoerer', t: 'Song' }, { ic: 'kamera', t: 'Foto' }, { ic: 'vertrag', t: 'Text' }] }),
    ui: MC(['Den Song für dich allein anhören', ['Den Song unter dein eigenes Video legen und veröffentlichen', 'Das braucht die Erlaubnis des Urhebers.'], ['Ein fremdes Foto als deins ausgeben', 'Das verletzt das Urheberrecht.']],
      'Der Urheber entscheidet, wer sein Werk veröffentlichen darf. Der Schutz gilt bis 70 Jahre nach seinem Tod.'),
    hint: 'Privat genießen ist etwas anderes als veröffentlichen.' },
  { id: 'r4b', ref: 'Im Netz', pts: 4,
    q: 'Erlaubt oder nicht erlaubt?',
    scene: sc(Tafel, { items: [{ ic: 'haken', t: 'erlaubt' }, { ic: 'kreuz', t: 'nicht erlaubt' }], tap: false }),
    ui: CL(['erlaubt', 'nicht erlaubt'], [['ein selbst gemaltes Bild posten', 0, 'Du bist selbst der Urheber.'], ['einen Kinofilm abfilmen und hochladen', 1, 'Das verletzt das Urheberrecht.'], ['im Gruppenchat jemanden beleidigen', 1, 'Beleidigung ist strafbar.'], ['ein eigenes Foto der Berge posten', 0, 'Eigenes Werk, keine Personen.']],
      'Was im Netz steht, bleibt oft lange sichtbar. Darum vorher prüfen.'),
    hint: 'Ist es dein eigenes Werk? Verletzt es jemanden?' },
  { id: 'r4c', ref: 'Hilfe', pts: 3,
    q: 'Jemand wird im Klassenchat gemobbt. Was ist richtig?',
    scene: sc(Tafel, { items: [{ ic: 'kamera', t: 'sichern' }, { ic: 'haus', t: 'Erwachsene' }, { ic: 'blaulicht', t: 'Anzeige' }] }),
    ui: MC(['Nachrichten sichern, Erwachsenen Bescheid geben, notfalls Anzeige erstatten', ['Mitlachen, damit man nicht selbst dran ist', 'So wird das Mobbing größer.'], ['Alles löschen und schweigen', 'Dann fehlen die Beweise.']],
      'Cybermobbing kann mehrere Straftaten umfassen, etwa Beleidigung oder Bedrohung.'),
    hint: 'Was hilft dem Opfer wirklich?' }
]);

/* ================= WWG 9 · Lernbereich 1: Recht als Handlungsrahmen ================= */
const ST_KV = ST('Der Kaufvertrag', 'Antrag, Annahme, Pflichten', 7, ...AC[0], [
  { id: 'k1e', ref: 'Vertrag', pts: 1, ein: 1,
    q: 'Ein <b>Vertrag</b> entsteht, wenn zwei Menschen sich einig sind. Beim Bäcker sagst du „Eine Breze, bitte“, er reicht sie dir. Ist das ein Vertrag?',
    scene: sc(Ablauf, { schritte: [{ ic: 'brot', t: '„Eine Breze,|bitte!“' }, { ic: 'haken', t: '„Gern!“' }, { ic: 'muenze', t: 'Breze gegen|Geld' }] }),
    ui: MC(['Ja, ein Kaufvertrag, auch ohne Unterschrift', ['Nein, dafür braucht es ein Papier', 'Die meisten Kaufverträge werden mündlich oder durch Handeln geschlossen.'], ['Nur, wenn ein Kassenbon kommt', 'Der Bon ist nur ein Beleg.']],
      'Täglich schließen wir Verträge, oft ohne es zu merken.'),
    hint: 'Sind sich beide einig?' },
  { id: 'k1a', ref: 'Antrag', pts: 3,
    q: 'Ein Vertrag braucht zwei übereinstimmende Willenserklärungen: <b>Antrag</b> und <b>Annahme</b>. Spiele den Online-Kauf durch. Was ist der Antrag?',
    scene: sc(Ablauf, { schritte: [{ ic: 'pc', t: 'Shop zeigt|Ware' }, { ic: 'handy', t: 'Kunde|bestellt' }, { ic: 'vertrag', t: 'Shop|nimmt an' }, { ic: 'paket', t: 'Lieferung' }] }),
    ui: MC(['Die Bestellung des Kunden', ['Die Ware im Shop', 'Das ist nur eine Einladung, Angebote abzugeben.'], ['Die Lieferung', 'Die kommt erst, wenn der Vertrag steht.']],
      'Schaufenster und Shopseiten sind noch kein Antrag, erst die Bestellung ist einer. Die Annahme ist die Auftragsbestätigung oder der Versand, meist noch nicht die automatische Mail „Bestellung eingegangen“.', { gate: sn('ende'), gateMsg: 'Spiele zuerst alle Schritte durch.' }),
    hint: 'Wer erklärt zuerst verbindlich: „Ich will kaufen“?' },
  { id: 'k1b', ref: 'Pflichten', pts: 4,
    q: 'Wer muss was tun? Ordne die Pflichten aus dem Kaufvertrag zu.',
    scene: sc(Tafel, { items: [{ ic: 'laden', t: 'Verkäufer' }, { ic: 'haus', t: 'Käufer' }], tap: false }),
    ui: CL(['Verkäufer', 'Käufer'], [['die Sache übergeben und Eigentum verschaffen', 0, 'Er muss liefern.'], ['eine Sache ohne Mängel liefern', 0, 'Die Ware muss in Ordnung sein.'], ['den Kaufpreis zahlen', 1, 'Das ist die Hauptpflicht des Käufers.'], ['die Ware abnehmen', 1, 'Er muss sie auch annehmen.']],
      'Die Pflichten stehen in § 433 BGB. Jede Pflicht des einen ist ein Recht des anderen.'),
    hint: 'Der eine gibt die Ware, der andere das Geld.' }
]);

const ST_EIG = ST('Besitz und Eigentum', 'Wem gehört das Rad?', 6, ...AC[1], [
  { id: 'k2e', ref: 'Unterschied', pts: 1, ein: 1,
    q: '<b>Besitzer</b> ist, wer eine Sache tatsächlich hat. <b>Eigentümer</b> ist, wem sie rechtlich gehört. Du leihst dir das Rad deines Bruders. Was bist du?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'Besitz', sub: 'ich habe es' }, { ic: 'schluessel', t: 'Eigentum', sub: 'es gehört mir' }], tap: false }),
    ui: MC(['Besitzer, aber nicht Eigentümer', ['Eigentümer', 'Das Rad gehört weiter deinem Bruder.'], ['Weder noch', 'Du hast das Rad doch gerade.']],
      'Besitz: tatsächliche Herrschaft. Eigentum: rechtliche Herrschaft.'),
    hint: 'Wem gehört das Rad, wer fährt gerade damit?' },
  { id: 'k2a', ref: 'Fälle', pts: 4,
    q: 'Wer ist hier Eigentümer?',
    scene: sc(Tafel, { items: [{ ic: 'schluessel', t: 'Wohnung' }, { ic: 'fahrrad', t: 'Rad' }, { ic: 'vertrag', t: 'Buch' }] }),
    ui: MA([['Mieterin einer Wohnung', 'Besitzerin; Eigentümer ist der Vermieter'], ['Dieb eines Rades', 'Besitzer; Eigentümer bleibt der Bestohlene'], ['Ausleiher eines Bibliotheksbuchs', 'Besitzer; Eigentümerin ist die Bibliothek'], ['Käuferin, der das Rad übergeben wurde', 'Besitzerin und Eigentümerin']],
      'Ein Dieb wird nie Eigentümer. Wer eine gestohlene Sache kauft, in der Regel auch nicht.'),
    hint: 'Wer hat die Sache, wem gehört sie?' },
  { id: 'k2b', ref: 'Übereignen', pts: 3,
    q: 'Wie wird man Eigentümer eines gekauften Rades?',
    scene: sc(Ablauf, { schritte: [{ ic: 'vertrag', t: 'Kaufvertrag' }, { ic: 'haken', t: 'Einigung:|„es soll dir|gehören“' }, { ic: 'fahrrad', t: 'Übergabe' }, { ic: 'schluessel', t: 'Eigentum' }] }),
    ui: MC(['Durch Einigung und Übergabe', ['Schon durch den Kaufvertrag', 'Der Vertrag verpflichtet nur dazu, das Eigentum zu verschaffen.'], ['Erst wenn man eine Rechnung hat', 'Die Rechnung ist kein Eigentumsnachweis.']],
      'Man trennt das Verpflichtungsgeschäft (Kaufvertrag) vom Erfüllungsgeschäft (Einigung und Übergabe, § 929 BGB).'),
    hint: 'Spiele die Schritte durch.' }
]);

const ST_GF = ST('Was Jugendliche dürfen', 'Geschäftsfähigkeit, Taschengeld', 8, ...AC[2], [
  { id: 'k3e', ref: 'Geschäftsfähig', pts: 1, ein: 1,
    q: '<b>Geschäftsfähig</b> ist, wer selbst wirksam Verträge schließen kann. Vom Taschengeld darf das Mädchen das Buch kaufen. Ab wann ist man <b>voll</b> geschäftsfähig?',
    scene: sc(Alter, { art: 'geschaeft', alter: [5, 9, 15, 18] }),
    ui: MC(['ab 18 Jahren', ['ab 7 Jahren', 'Ab 7 ist man nur beschränkt geschäftsfähig.'], ['ab 14 Jahren', 'Das ist eine Grenze im Strafrecht.']],
      'Mit 18 wird man volljährig und voll geschäftsfähig.'),
    hint: 'Mit welchem Alter wird man volljährig?' },
  { id: 'k3a', ref: 'Fälle', pts: 4,
    q: 'Ist der Vertrag wirksam?',
    scene: sc(Alter, { art: 'geschaeft', alter: [6, 12, 15, 17] }),
    ui: CL(['wirksam', 'unwirksam', 'Eltern entscheiden'], [['Paul (6) kauft vom eigenen Geld ein Spielzeugauto', 1, 'Unter 7 ist man geschäftsunfähig; der Vertrag ist nichtig.'], ['Ida (15) kauft mit ihrem Taschengeld ein Buch für 12 €', 0, 'Der Taschengeldparagraf (§ 110 BGB) macht es wirksam.'], ['Tom (16) kauft ohne Wissen der Eltern ein Handy auf Raten', 2, 'Raten sind nicht vom Taschengeld bezahlt; der Vertrag hängt von den Eltern ab.'], ['Ela (12) bekommt von der Tante ein Rad geschenkt', 0, 'Ein Geschenk bringt nur einen rechtlichen Vorteil.']],
      'Ohne Zustimmung ist ein Vertrag eines beschränkt Geschäftsfähigen <b>schwebend unwirksam</b>. Genehmigen die Eltern, gilt er.'),
    hint: 'Achte auf das Alter und darauf, womit bezahlt wird.' },
  { id: 'k3b', ref: 'Taschengeld', pts: 3,
    q: 'Wann gilt ein Kauf nach dem Taschengeldparagrafen?',
    scene: sc(Budget, { ein: [['Taschengeld', 30]], aus: [['Buch', 12], ['Spiel', 60, 'konsole', 0]] }),
    ui: MC(['Wenn der Jugendliche sofort mit Geld zahlt, das ihm zur freien Verfügung gegeben wurde', ['Wenn der Preis unter 100 € liegt', 'Eine feste Grenze gibt es nicht.'], ['Wenn er in Raten zahlt', 'Die Leistung muss mit dem Taschengeld bewirkt sein, also bezahlt.']],
      'Wer erst spart und dann zahlt, kann auch Teureres kaufen. Raten fallen nicht darunter.'),
    hint: 'Das Geld muss überlassen sein, und die Zahlung muss erfolgt sein.' }
]);

const ST_MANGEL = ST('Wenn etwas kaputt ist', 'Sachmangel, Widerruf', 8, ...AC[3], [
  { id: 'k4e', ref: 'Mangel', pts: 1, ein: 1,
    q: 'Ein <b>Sachmangel</b> liegt vor, wenn die Ware nicht so ist, wie vereinbart. Was ist ein Mangel?',
    scene: sc(Tafel, { items: [{ ic: 'kopfhoerer', t: 'nur ein Ohr|spielt' }, { ic: 'shirt', t: 'gefällt mir|nicht mehr' }] }),
    ui: MC(['Neue Kopfhörer, bei denen ein Ohr stumm bleibt', ['Ein Shirt, das dir nicht mehr gefällt', 'Das Shirt ist in Ordnung; nur dein Geschmack hat sich geändert.'], ['Ein Buch, das du schon kennst', 'Das Buch ist fehlerfrei.']],
      'Bei einem Mangel hat der Käufer Rechte: die <b>Gewährleistung</b>. Sie gilt zwei Jahre.'),
    hint: 'Ist die Ware fehlerhaft oder nur unerwünscht?' },
  { id: 'k4a', ref: 'Reihenfolge', pts: 3,
    q: 'Welche Rechte hat der Käufer, und in welcher Reihenfolge?',
    scene: sc(Ablauf, { schritte: [{ ic: 'zahnrad', t: 'Nach-|erfüllung' }, { ic: 'euro', t: 'Rücktritt oder|Minderung' }] }),
    ui: MC(['Zuerst Nacherfüllung (Reparatur oder neue Ware), erst danach Rücktritt oder Minderung', ['Sofort das Geld zurück', 'Der Verkäufer darf erst nachbessern.'], ['Gar keine, gekauft ist gekauft', 'Bei einem Mangel gibt es Rechte.']],
      'Rücktritt heißt: Ware zurück, Geld zurück. Minderung heißt: Ware behalten, weniger zahlen.'),
    hint: 'Der Verkäufer bekommt eine zweite Chance.' },
  { id: 'k4b', ref: 'Minderung', pts: 3,
    q: 'Ein Rad für 400&nbsp;€ hat einen Kratzer. Käufer und Verkäufer einigen sich auf eine Minderung um 10&nbsp;%. Was zahlt der Käufer?',
    scene: sc(Anker, { alt: 400, neu: '?', ware: 'fahrrad' }),
    ui: NU('Preis nach Minderung', 360, '€', ['€', '%'], '10&nbsp;% von 400&nbsp;€ sind 40&nbsp;€. Der Käufer zahlt 360&nbsp;€.'),
    hint: 'Ein Zehntel abziehen.' },
  { id: 'k4c', ref: 'Widerruf', pts: 4,
    q: 'Bei Käufen im Internet kann man 14 Tage lang ohne Grund <b>widerrufen</b>. Im Laden gibt es kein solches Recht. Gilt hier ein Widerrufsrecht?',
    scene: sc(Tafel, { items: [{ ic: 'pc', t: 'online' }, { ic: 'laden', t: 'im Laden' }, { ic: 'paket', t: 'zurück?' }] }),
    ui: CL(['ja', 'nein'], [['Schuhe online bestellt, 5 Tage später zurückgeschickt', 0, 'Innerhalb von 14 Tagen.'], ['Schuhe im Laden gekauft, gefallen nicht mehr', 1, 'Umtausch ist dort nur freiwillig (Kulanz).'], ['Online bestellte Jacke nach 4 Wochen zurück', 1, 'Die 14 Tage sind vorbei.'], ['Online bestellte Uhr am 10. Tag widerrufen', 0, 'Noch in der Frist.']],
      'Das Widerrufsrecht schützt Verbraucher, die die Ware vor dem Kauf nicht ansehen konnten.'),
    hint: 'Online oder Laden? Innerhalb von 14 Tagen?' }
]);

/* ================= WWG 9 · Lernbereich 2: Unternehmerisch denken und entscheiden ================= */
const ST_IDEE = ST('Eine Geschäftsidee', 'Geschäftsmodell, Projekt', 7, ...AC[0], [
  { id: 'g1e', ref: 'Geschäftsidee', pts: 1, ein: 1,
    q: 'Eine gute <b>Geschäftsidee</b> löst ein Problem von Kunden. Welche Idee tut das?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'Rad-Reparatur', sub: 'am Schulhof' }, { ic: 'pizza', t: 'Waffeln', sub: 'in der Pause' }, { ic: 'stern', t: 'Glitzersteine', sub: 'für Radiergummis' }] }),
    ui: MC(['Schnelle Rad-Reparatur am Schulhof für alle, deren Kette abspringt', ['Glitzersteine für Radiergummis, die niemand will', 'Ohne Kunden kein Geschäft.'], ['Ein Laden, der nur sonntags um 3 Uhr öffnet', 'Dann kommt niemand.']],
      'Am Anfang steht die Frage: Wer hat welches Problem, und warum würde er bei uns kaufen?'),
    hint: 'Welche Idee nützt vielen?' },
  { id: 'g1a', ref: 'Geschäftsmodell', pts: 4,
    q: 'Ein <b>Geschäftsmodell</b> beantwortet vier Fragen. Ordne für den Waffelstand zu.',
    scene: sc(Tafel, { items: [{ ic: 'stern', t: 'Was?' }, { ic: 'haus', t: 'Für wen?' }, { ic: 'zahnrad', t: 'Wie?' }, { ic: 'euro', t: 'Womit Geld?' }], cols: 4, th: 96, tap: false }),
    ui: MA([['Was bieten wir?', 'Frische Waffeln in der Pause'], ['Für wen?', 'Schüler und Lehrkräfte'], ['Wie?', 'Teig daheim, backen am Stand'], ['Womit verdienen wir?', '2 € je Waffel']],
      'Nutzen, Zielgruppe, Herstellung und Erlöse: Das ist der Kern jedes Geschäftsmodells.'),
    hint: 'Lies die Fragen genau.' },
  { id: 'g1b', ref: 'Projekt', pts: 3,
    q: 'Die Klasse plant den Waffelstand als Projekt. Bring die Phasen des <b>Projektmanagements</b> in die richtige Reihenfolge.',
    scene: sc(Ablauf, { schritte: [{ ic: 'stern', t: 'Ziel' }, { ic: 'vertrag', t: 'Plan' }, { ic: 'zahnrad', t: 'Durch-|führung' }, { ic: 'haken', t: 'Abschluss' }] }),
    ui: OR(['Ziel festlegen: 100 Waffeln am Schulfest', 'Planen: Aufgaben, Termine, Kosten', 'Durchführen und unterwegs kontrollieren', 'Abschließen und auswerten'],
      'Ein Projekt hat ein klares Ziel, einen Anfang und ein Ende.'),
    hint: 'Ohne Ziel kein Plan.' }
]);

const ST_KALK = ST('Was muss es kosten?', 'Kosten, Preis, Gewinn', 8, ...AC[1], [
  { id: 'g2e', ref: 'Kosten', pts: 1, ein: 1,
    q: '<b>Feste Kosten</b> fallen immer an, egal wie viel man verkauft (Miete für den Stand). <b>Variable Kosten</b> steigen mit jedem Stück (Teig). Was ist variabel?',
    scene: sc(Tafel, { items: [{ ic: 'laden', t: 'Standmiete', sub: 'fest' }, { ic: 'brot', t: 'Teig je Waffel', sub: 'variabel' }], tap: false }),
    ui: MC(['Der Teig für jede Waffel', ['Die Standmiete', 'Die bleibt gleich, ob 10 oder 100 Waffeln.'], ['Das Waffeleisen', 'Das kauft man einmal.']],
      'Feste Kosten verteilen sich auf alle Stücke. Je mehr man verkauft, desto kleiner der Anteil je Stück.'),
    hint: 'Was wird mehr, wenn man mehr backt?' },
  { id: 'g2a', ref: 'Anteil', pts: 3,
    q: 'Feste Kosten 60&nbsp;€, Teig 1&nbsp;€ je Waffel, Preis 2&nbsp;€. Probiere die Stückzahlen. Wie viele Waffeln braucht man, damit kein Verlust entsteht?',
    scene: sc(Kalk, { fix: 60, var: 1, preis: 2, mengen: [20, 40, 60, 120], vlab: 'Teig je Waffel', vkurz: 'Teig' }),
    ui: NU('Stückzahl', 60, 'Waffeln', ['Waffeln', '€'], 'Bei 60 Waffeln kommt je Waffel 1&nbsp;€ feste Kosten auf 1&nbsp;€ Teig: genau 2&nbsp;€. Diese Menge heißt <b>Gewinnschwelle</b>.'),
    hint: 'Suche die Stückzahl, bei der kein schwarzer Teil (Gewinn) bleibt und nichts über die Preislinie ragt.' },
  { id: 'g2b', ref: 'Gewinn', pts: 3,
    q: 'Am Schulfest werden 120 Waffeln verkauft. Wie groß ist der Gewinn?',
    scene: sc(Kalk, { fix: 60, var: 1, preis: 2, mengen: [60, 120], vlab: 'Teig je Waffel', vkurz: 'Teig' }),
    ui: NU('Gewinn', 60, '€', ['€', 'Waffeln'], 'Einnahmen 120 · 2&nbsp;€ = 240&nbsp;€. Kosten 60&nbsp;€ + 120 · 1&nbsp;€ = 180&nbsp;€. Gewinn 60&nbsp;€.'),
    hint: 'Gewinn = Einnahmen − Kosten.' },
  { id: 'g2c', ref: 'Preis', pts: 3,
    q: 'Warum setzt der Stand den Preis nicht einfach auf 5&nbsp;€?',
    scene: sc(Markt, { preise: [1, 2, 3, 4, 5], N: p => 200 - 40 * p, A: p => 80 + 20 * p, ware: 'Waffeln', mmax: 200 }),
    ui: MC(['Bei einem hohen Preis kaufen viel weniger Leute', ['Weil Preise über 2 € verboten sind', 'Preise darf man frei setzen.'], ['Weil der Teig dann teurer wird', 'Der Teig kostet gleich viel.']],
      'Der Preis muss die Kosten decken und zugleich zu dem passen, was Kunden zu zahlen bereit sind.'),
    hint: 'Wähle 5 € und lies ab, wie viele Waffeln gefragt sind.' }
]);

const ST_BIL = ST('Inventur und Bilanz', 'Vermögen und Kapital', 8, ...AC[2], [
  { id: 'g3e', ref: 'Inventur', pts: 1, ein: 1,
    q: 'Bei der <b>Inventur</b> zählt ein Unternehmen am Jahresende alles, was es besitzt und schuldet. Was wird gezählt?',
    scene: sc(Tafel, { items: [{ ic: 'zahnrad', t: 'Werkzeug' }, { ic: 'paket', t: 'Ersatzteile' }, { ic: 'bank', t: 'Bankkonto' }, { ic: 'vertrag', t: 'Schulden' }], cols: 4, th: 96 }),
    ui: MC(['Werkzeug, Ersatzteile, Bankguthaben und Schulden', ['Nur das Bargeld', 'Auch Werkzeug und Waren sind Vermögen.'], ['Nur die Kunden', 'Kunden kann man nicht besitzen.']],
      'Die Liste aller gezählten Werte heißt <b>Inventar</b>.'),
    hint: 'Alles, was Geld wert ist oder Geld kostet.' },
  { id: 'g3a', ref: 'Seiten', pts: 4,
    q: 'Die <b>Bilanz</b> stellt links das Vermögen (Aktiva), rechts seine Herkunft (Passiva) dar. Ordne zu.',
    scene: sc(Bilanz, { akt: [['Werkzeug', 2000], ['Teile', 1000], ['Bank', 2000]], pas: [['Eigenkapital', 4000], ['Darlehen', 1000]] }),
    ui: CL(['Aktiva', 'Passiva'], [['Werkzeug und Maschinen', 0, 'Das besitzt der Betrieb.'], ['Guthaben auf dem Bankkonto', 0, 'Auch Geld ist Vermögen.'], ['Eigenkapital der Inhaberin', 1, 'Es zeigt, woher das Vermögen stammt.'], ['ein Darlehen der Bank', 1, 'Fremdes Geld: Fremdkapital.']],
      'Aktiva zeigen, wofür das Geld steckt. Passiva zeigen, woher es kommt: Eigenkapital und Fremdkapital.'),
    hint: 'Links: Was haben wir? Rechts: Wem verdanken wir es?' },
  { id: 'g3b', ref: 'Gleich', pts: 3,
    q: 'Buche beide Geschäftsfälle. Was fällt an den Summen auf?',
    scene: sc(Bilanz, { akt: [['Werkzeug', 2000], ['Teile', 1000], ['Bank', 2000]], pas: [['Eigenkapital', 4000], ['Darlehen', 1000]], max: 6200, faelle: [{ t: 'Teile für 500 € per Bank', a: { Teile: 500, Bank: -500 } }, { t: 'Darlehen 1000 € aufnehmen', a: { Bank: 1000 }, p: { Darlehen: 1000 } }] }),
    ui: MC(['Aktiva und Passiva sind immer gleich groß', ['Die Aktiva werden immer kleiner', 'Beim Darlehen wachsen beide Seiten.'], ['Die Passiva ändern sich nie', 'Das Darlehen ist auf der Passivseite.']],
      'Jedes Vermögen stammt von irgendwoher. Darum gilt immer: <b>Summe Aktiva = Summe Passiva</b>.', { gate: sn('f0', 'f1'), gateMsg: 'Buche zuerst beide Geschäftsfälle.' }),
    hint: 'Tippe beide Fälle an und lies die Zeile unten.' },
  { id: 'g3c', ref: 'Quote', pts: 3,
    q: 'Eigenkapital 4000&nbsp;€, Gesamtkapital 5000&nbsp;€. Wie hoch ist die <b>Eigenkapitalquote</b> (Eigenkapital / Gesamtkapital)?',
    scene: sc(Bilanz, { akt: [['Werkzeug', 2000], ['Teile', 1000], ['Bank', 2000]], pas: [['Eigenkapital', 4000], ['Darlehen', 1000]] }),
    ui: NU('Eigenkapitalquote', 80, '%', ['%', '€'], '4000 / 5000 = 0,8 = 80&nbsp;%. Eine hohe Quote heißt: Das Unternehmen hängt wenig von Geldgebern ab.'),
    hint: 'Teile 4000 durch 5000.' }
]);

const ST_GUV = ST('Gewinn oder Verlust?', 'Konten, GuV, Kennzahlen', 8, ...AC[3], [
  { id: 'g4e', ref: 'Konto', pts: 1, ein: 1,
    q: 'Jeder Posten der Bilanz bekommt ein <b>Konto</b>, auf dem Zugänge und Abgänge stehen. Was ändert sich, wenn bar Ersatzteile gekauft werden?',
    scene: sc(Bilanz, { akt: [['Teile', 1000], ['Kasse', 1000]], pas: [['Eigenkapital', 2000]], faelle: [{ t: 'Teile für 200 € bar', a: { Teile: 200, Kasse: -200 } }] }),
    ui: MC(['Teile werden mehr, die Kasse wird weniger', ['Beide werden mehr', 'Das Geld geht doch aus der Kasse.'], ['Das Eigenkapital sinkt', 'Der Wert bleibt im Betrieb, er wechselt nur die Form.']],
      'Jede Buchung berührt mindestens zwei Konten: Das ist die <b>doppelte Buchführung</b>.', { gate: sn('f0'), gateMsg: 'Buche zuerst den Fall.' }),
    hint: 'Buche den Fall und vergleiche.' },
  { id: 'g4a', ref: 'Erfolg', pts: 4,
    q: '<b>Erträge</b> erhöhen das Eigenkapital, <b>Aufwendungen</b> senken es. Ordne zu.',
    scene: sc(Waage, { links: 'Erträge', rechts: 'Aufwand', items: [{ t: 'Reparaturen 8000 €', s: 'l', w: 4 }, { t: 'Miete 3000 €', s: 'r', w: 1.5 }, { t: 'Löhne 2000 €', s: 'r', w: 1 }, { t: 'Strom 1000 €', s: 'r', w: .5 }] }),
    ui: CL(['Ertrag', 'Aufwand'], [['Einnahmen für Reparaturen', 0, 'Dafür bekommt der Betrieb Geld.'], ['Miete für die Werkstatt', 1, 'Das kostet.'], ['Lohn der Aushilfe', 1, 'Das kostet.'], ['Zinsen auf ein Guthaben', 0, 'Die bekommt der Betrieb.']],
      'Die Gegenüberstellung heißt <b>Gewinn- und Verlustrechnung</b> (GuV).'),
    hint: 'Kommt Geld herein oder geht es hinaus?' },
  { id: 'g4b', ref: 'GuV', pts: 3,
    q: 'Erträge 8000&nbsp;€, Aufwendungen 3000&nbsp;€ + 2000&nbsp;€ + 1000&nbsp;€. Wie groß ist der Gewinn?',
    scene: sc(Waage, { links: 'Erträge', rechts: 'Aufwand', items: [{ t: 'Erträge 8000 €', s: 'l', w: 4 }, { t: 'Miete 3000 €', s: 'r', w: 1.5 }, { t: 'Löhne 2000 €', s: 'r', w: 1 }, { t: 'Strom 1000 €', s: 'r', w: .5 }] }),
    ui: NU('Gewinn', 2000, '€', ['€', '%'], '8000&nbsp;€ − 6000&nbsp;€ = 2000&nbsp;€ Gewinn. Er erhöht das Eigenkapital.'),
    hint: 'Erträge minus alle Aufwendungen.' },
  { id: 'g4c', ref: 'Rentabilität', pts: 3,
    q: 'Gewinn 2000&nbsp;€, eingesetztes Eigenkapital 4000&nbsp;€. Wie hoch ist die <b>Eigenkapitalrentabilität</b> (Gewinn / Eigenkapital)?',
    scene: sc(Tafel, { items: [{ ic: 'euro', t: 'Gewinn 2000 €' }, { ic: 'schwein', t: 'Eigenkapital 4000 €' }], tap: false }),
    ui: NU('Rentabilität', 50, '%', ['%', '€'], '2000 / 4000 = 0,5 = 50&nbsp;%. So eine Kennzahl zeigt, ob sich der Einsatz lohnt.'),
    hint: '2000 ist die Hälfte von 4000.' }
]);

/* ===== Wirtschaft und Recht: Stationen, Teil B (WWG 10 und Jgst. 10 der übrigen Zweige) ===== */

/* ================= WWG 10 · Lernbereich 1: Unternehmen in Gesamtwirtschaft und Gesellschaft ================= */
const ST_UNTER = ST('Unternehmer sein', 'Persönlichkeit, Risiko', 6, ...AC[0], [
  { id: 'w1e', ref: 'Unternehmer', pts: 1, ein: 1,
    q: 'Ein <b>Unternehmer</b> gründet und führt ein Unternehmen auf eigenes Risiko. Was heißt „Risiko“ hier?',
    scene: sc(Waage, { links: 'Chance', rechts: 'Risiko', items: [{ t: 'eigener Chef', s: 'l', w: 1 }, { t: 'Gewinn', s: 'l', w: 2 }, { t: 'Verlust', s: 'r', w: 2 }, { t: 'viel Arbeit', s: 'r', w: 1 }] }),
    ui: MC(['Läuft das Geschäft schlecht, kann er eingesetztes Geld verlieren', ['Er bekommt jeden Monat ein festes Gehalt', 'Das bekommen Angestellte.'], ['Der Staat zahlt jeden Verlust', 'Das Risiko trägt der Unternehmer.']],
      'Für das Risiko winkt der Gewinn. Beides gehört zusammen.'),
    hint: 'Was passiert, wenn niemand kauft?' },
  { id: 'w1a', ref: 'Eigenschaften', pts: 3,
    q: 'Welche Eigenschaften helfen einer Gründerin?',
    scene: sc(Tafel, { items: [{ ic: 'stern', t: 'Ideen' }, { ic: 'uhr', t: 'Ausdauer' }, { ic: 'waage', t: 'Verantwortung' }] }),
    ui: Task.multi({ items: [{ t: 'Kreativität: neue Ideen haben', ok: 1 }, { t: 'Durchhaltevermögen, auch nach Rückschlägen', ok: 1 }, { t: 'Bereitschaft, Verantwortung für Beschäftigte zu tragen', ok: 1 }, { t: 'Angst vor jeder Entscheidung', fb: 'Unternehmer müssen ständig entscheiden.' }],
      ok: 'Unternehmer verbinden eine Idee mit dem Mut, sie umzusetzen, und tragen Verantwortung.' }),
    hint: 'Drei Sätze stimmen.' },
  { id: 'w1b', ref: 'Motive', pts: 3,
    q: 'Selbstständig oder angestellt? Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'fabrik', t: 'selbstständig' }, { ic: 'ausweis', t: 'angestellt' }], tap: false }),
    ui: CL(['selbstständig', 'angestellt'], [['bestimmt selbst, was das Unternehmen tut', 0, 'Das ist die Freiheit des Unternehmers.'], ['bekommt ein festes Gehalt', 1, 'Auch in schlechten Monaten.'], ['trägt den Verlust, wenn Kunden ausbleiben', 0, 'Das ist das Risiko.'], ['hat eine geregelte Arbeitszeit laut Vertrag', 1, 'Das regelt der Arbeitsvertrag.']],
      'Beide Wege sind gut, sie passen nur zu verschiedenen Menschen.'),
    hint: 'Wer trägt das Risiko?' }
]);

const ST_LAND = ST('Die Unternehmens­landschaft', 'Sektoren und Größen', 6, ...AC[1], [
  { id: 'w2e', ref: 'Sektoren', pts: 1, ein: 1,
    q: 'Die Wirtschaft teilt man in drei <b>Sektoren</b>: Rohstoffe gewinnen, Waren herstellen, Dienste anbieten. Wozu gehört eine Bäckerei, die Brot backt?',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'primär', sub: 'Rohstoffe' }, { ic: 'fabrik', t: 'sekundär', sub: 'Herstellung' }, { ic: 'laden', t: 'tertiär', sub: 'Dienste' }] }),
    ui: MC(['Zum sekundären Sektor, sie stellt etwas her', ['Zum primären Sektor', 'Den Weizen baut der Landwirt an, nicht der Bäcker.'], ['Zu keinem', 'Jedes Unternehmen gehört zu einem Sektor.']],
      'Primär: Landwirtschaft, Bergbau. Sekundär: Industrie, Handwerk. Tertiär: Handel, Banken, Ärzte, Schulen.'),
    hint: 'Gewinnen, herstellen oder dienen?' },
  { id: 'w2a', ref: 'Zuordnen', pts: 4,
    q: 'Ordne jedes Unternehmen seinem Sektor zu.',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'primär' }, { ic: 'fabrik', t: 'sekundär' }, { ic: 'laden', t: 'tertiär' }], tap: false }),
    ui: CL(['primär', 'sekundär', 'tertiär'], [['ein Milchbauernhof', 0, 'Er gewinnt einen Rohstoff.'], ['ein Autowerk', 1, 'Es stellt her.'], ['eine Bank', 2, 'Sie bietet Dienste an.'], ['ein Kieswerk', 0, 'Kies wird abgebaut.']],
      'In Deutschland arbeiten heute die meisten Menschen im tertiären Sektor.'),
    hint: 'Wird etwas gewonnen, gebaut oder angeboten?' },
  { id: 'w2b', ref: 'Größe', pts: 3,
    q: 'Unternehmen mit weniger als 250 Beschäftigten heißen <b>kleine und mittlere Unternehmen</b> (KMU). Welcher Satz stimmt für Deutschland?',
    scene: sc(Tafel, { items: [{ ic: 'laden', t: 'klein', sub: 'unter 50' }, { ic: 'fabrik', t: 'mittel', sub: 'unter 250' }, { ic: 'globus', t: 'groß', sub: 'ab 250' }] }),
    ui: MC(['Fast alle Unternehmen sind KMU', ['Fast alle Unternehmen sind Großkonzerne', 'Großkonzerne sind bekannt, aber selten.'], ['KMU gibt es kaum noch', 'Sie sind die große Mehrheit.']],
      'Über 99 von 100 Unternehmen sind KMU. Sie beschäftigen mehr als die Hälfte aller Arbeitnehmer.'),
    hint: 'Denk an Bäckereien, Handwerker, Läden in deinem Ort.' }
]);

const ST_STAAT = ST('Was der Staat verlangt', 'Gewerbe, Steuern, Abgaben', 7, ...AC[2], [
  { id: 'w3e', ref: 'Gewerbe', pts: 1, ein: 1,
    q: 'Wer ein Geschäft eröffnet, muss es beim <b>Gewerbeamt</b> seiner Gemeinde anmelden. Wozu?',
    scene: sc(Ablauf, { schritte: [{ ic: 'stern', t: 'Idee' }, { ic: 'vertrag', t: 'Gewerbe|anmelden' }, { ic: 'bank', t: 'Finanzamt|informiert' }, { ic: 'laden', t: 'Eröffnung' }] }),
    ui: MC(['Damit Behörden wissen, wer welches Gewerbe betreibt, etwa für die Steuer', ['Damit man Werbung machen darf', 'Werbung braucht keine Anmeldung.'], ['Das ist freiwillig', 'Die Anmeldung ist Pflicht.']],
      'Das Gewerbeamt meldet die Gründung an das Finanzamt weiter.'),
    hint: 'Wer muss von dem neuen Geschäft erfahren?' },
  { id: 'w3a', ref: 'Steuern', pts: 4,
    q: 'Welche Steuer passt?',
    scene: sc(Tafel, { items: [{ ic: 'euro', t: 'Umsatzsteuer' }, { ic: 'ausweis', t: 'Einkommensteuer' }, { ic: 'haus', t: 'Gewerbesteuer' }], tap: false }),
    ui: MA([['Umsatzsteuer', 'steckt im Preis, den der Kunde zahlt'], ['Einkommensteuer', 'zahlt die Inhaberin auf ihren Gewinn'], ['Gewerbesteuer', 'geht an die Gemeinde des Betriebs']],
      'Mit den Steuern bezahlt der Staat Schulen, Straßen und vieles mehr, was auch Unternehmen nutzen.'),
    hint: 'Wer zahlt, und wohin geht das Geld?' },
  { id: 'w3b', ref: 'Umsatzsteuer', pts: 3,
    q: 'Ein Rad kostet ohne Steuer 500&nbsp;€. Darauf kommen 19&nbsp;% Umsatzsteuer. Was zahlt der Kunde?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: '500 €', sub: 'ohne Steuer' }, { ic: 'bank', t: '+ 19 %', sub: 'Umsatzsteuer' }, { ic: 'euro', t: '? €', sub: 'mit Steuer' }], tap: false, alt: 'Ein Rad für 500 € ohne Steuer, dazu 19 % Umsatzsteuer' }),
    ui: NU('Preis mit Steuer', 595, '€', ['€', '%'], '19&nbsp;% von 500&nbsp;€ sind 95&nbsp;€. Der Kunde zahlt 595&nbsp;€; die 95&nbsp;€ führt der Händler an das Finanzamt ab.'),
    hint: '1 % von 500 € sind 5 €.' },
  { id: 'w3c', ref: 'Sozial', pts: 3,
    q: 'Für Beschäftigte zahlt der Arbeitgeber auch in die <b>Sozialversicherung</b> ein. Was gehört dazu?',
    scene: sc(Tafel, { items: [{ ic: 'haken', t: 'Kranken-' }, { ic: 'uhr', t: 'Renten-' }, { ic: 'ausweis', t: 'Arbeitslosen-' }] }),
    ui: MC(['Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung', ['Nur eine Haftpflichtversicherung', 'Die ist freiwillig.'], ['Die Kfz-Steuer', 'Das ist eine Steuer, keine Versicherung.']],
      'Die Beiträge teilen sich meist Arbeitgeber und Arbeitnehmer; die Unfallversicherung zahlt der Arbeitgeber allein.'),
    hint: 'Was schützt Beschäftigte bei Krankheit, Alter, Arbeitslosigkeit?' }
]);

const ST_CSR = ST('Wem ist ein Unternehmen verpflichtet?', 'Stakeholder, Verantwortung', 7, ...AC[3], [
  { id: 'w4e', ref: 'Stakeholder', pts: 1, ein: 1,
    q: '<b>Stakeholder</b> sind alle, die vom Unternehmen betroffen sind und Ansprüche an es haben. Wer gehört dazu?',
    scene: sc(Tafel, { items: [{ ic: 'schwein', t: 'Eigentümer' }, { ic: 'zahnrad', t: 'Beschäftigte' }, { ic: 'haus', t: 'Kunden' }, { ic: 'baum', t: 'Umwelt, Anwohner' }], cols: 4, th: 96 }),
    ui: MC(['Eigentümer, Beschäftigte, Kunden, Lieferanten, Staat und Anwohner', ['Nur die Eigentümer', 'Auch viele andere sind betroffen.'], ['Nur die Kunden', 'Auch die Beschäftigte zählen.']],
      'Jede Gruppe hat eigene Ziele an das Unternehmen.'),
    hint: 'Wer spürt es, wenn das Unternehmen etwas ändert?' },
  { id: 'w4a', ref: 'Ziele', pts: 4,
    q: 'Was will welche Gruppe vor allem?',
    scene: sc(Tafel, { items: [{ ic: 'schwein', t: 'Eigentümer' }, { ic: 'zahnrad', t: 'Beschäftigte' }, { ic: 'haus', t: 'Kunden' }, { ic: 'bank', t: 'Staat' }], cols: 4, th: 96, tap: false }),
    ui: MA([['Eigentümer', 'hohen Gewinn'], ['Beschäftigte', 'guten Lohn und sichere Arbeitsplätze'], ['Kunden', 'gute Ware zu günstigem Preis'], ['Staat', 'Steuern und Einhaltung der Gesetze']],
      'Die Ziele passen nicht immer zusammen: Höhere Löhne können den Gewinn schmälern. Das ist ein <b>Zielkonflikt</b>.'),
    hint: 'Was bringt jeder Gruppe am meisten?' },
  { id: 'w4b', ref: 'Abwägen', pts: 3,
    q: 'Das Werk könnte einen teureren, saubereren Lack nehmen. Lege die Gründe auf die Waage. Welcher Zielkonflikt zeigt sich?',
    scene: sc(Waage, { links: 'sauberer Lack', rechts: 'billiger Lack', items: [{ t: 'weniger Gift', s: 'l', w: 2 }, { t: 'guter Ruf', s: 'l', w: 1 }, { t: 'mehr Gewinn', s: 'r', w: 2 }, { t: 'niedriger Preis', s: 'r', w: 1 }] }),
    ui: MC(['Umweltschutz gegen kurzfristigen Gewinn', ['Kunden gegen Kunden', 'Es geht um verschiedene Gruppen.'], ['Es gibt keinen Konflikt', 'Beide Seiten haben Gewicht.']],
      'Wer abwägt, sieht beide Seiten. Langfristig kann sich Verantwortung auch wirtschaftlich lohnen.', { gate: snAny(0, 2), gateMsg: 'Lege zuerst Gründe auf beide Schalen.' }),
    hint: 'Lege alle vier Gründe auf.' },
  { id: 'w4c', ref: 'CSR', pts: 3,
    q: '<b>Corporate Social Responsibility</b> (CSR) heißt: freiwillig mehr Verantwortung übernehmen, als das Gesetz verlangt. Was ist CSR?',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'Umwelt' }, { ic: 'globus', t: 'faire Lieferkette' }, { ic: 'haus', t: 'Region' }] }),
    ui: MC(['Das Werk bezahlt Lehrlingen freiwillig ein Busticket', ['Das Werk zahlt den Mindestlohn', 'Das ist Pflicht, nicht freiwillig.'], ['Das Werk hält die Brandschutzregeln ein', 'Auch das ist Pflicht.']],
      'CSR beginnt dort, wo die gesetzliche Pflicht endet.'),
    hint: 'Was tut das Werk, ohne es zu müssen?' }
]);

/* ================= WWG 10 · Lernbereich 2: Recht als Handlungsrahmen ================= */
const ST_OEFF = ST('Staat und Bürger', 'Öffentliches Recht und Privatrecht', 6, ...AC[0], [
  { id: 'v1e', ref: 'Zwei Gebiete', pts: 1, ein: 1,
    q: 'Im <b>Privatrecht</b> stehen sich Bürger gleichberechtigt gegenüber. Im <b>öffentlichen Recht</b> handelt der Staat als übergeordnete Macht. Was ist öffentliches Recht?',
    scene: sc(Tafel, { items: [{ ic: 'vertrag', t: 'Privatrecht', sub: 'gleichgeordnet' }, { ic: 'bank', t: 'öffentliches Recht', sub: 'Staat über Bürger' }], tap: false }),
    ui: MC(['Die Stadt erteilt eine Baugenehmigung', ['Zwei Nachbarn verkaufen sich ein Auto', 'Das ist ein Vertrag unter Gleichen.'], ['Eine Mieterin mietet eine Wohnung', 'Auch das ist Privatrecht.']],
      'Zum öffentlichen Recht gehören etwa das Strafrecht, das Verwaltungsrecht und das Verfassungsrecht.'),
    hint: 'Wo entscheidet der Staat über den Bürger?' },
  { id: 'v1a', ref: 'Zuordnen', pts: 4,
    q: 'Privatrecht oder öffentliches Recht?',
    scene: sc(Tafel, { items: [{ ic: 'vertrag', t: 'Privatrecht' }, { ic: 'bank', t: 'öffentliches Recht' }], tap: false }),
    ui: CL(['Privatrecht', 'öffentlich'], [['Schulpflicht', 1, 'Der Staat schreibt sie vor.'], ['Arbeitsvertrag beim Bäcker', 0, 'Arbeitgeber und Arbeitnehmer vereinbaren ihn.'], ['Bußgeld wegen zu schnellen Fahrens', 1, 'Die Behörde setzt es fest.'], ['Ersatz für ein beschädigtes Handy', 0, 'Bürger gegen Bürger.']],
      'Die Frage lautet: Entscheiden zwei Gleiche oder bestimmt der Staat?'),
    hint: 'Wer hat das Sagen?' },
  { id: 'v1b', ref: 'Bescheid', pts: 3,
    q: 'Eine Behörde regelt einen Einzelfall verbindlich, zum Beispiel mit einem Bußgeldbescheid. Was kann der Bürger tun, wenn er ihn für falsch hält?',
    scene: sc(Ablauf, { schritte: [{ ic: 'vertrag', t: 'Bescheid' }, { ic: 'kreuz', t: 'Einspruch|einlegen' }, { ic: 'hammer', t: 'Gericht|prüft' }] }),
    ui: MC(['Fristgerecht Einspruch oder Widerspruch einlegen und notfalls vor Gericht gehen', ['Nichts, Behörden haben immer recht', 'Im Rechtsstaat kann man sich wehren.'], ['Den Bescheid einfach wegwerfen', 'Er gilt trotzdem, und nach Ablauf der Frist kann man sich nicht mehr wehren.']],
      'Auch der Staat ist an Gesetze gebunden. Gerichte können seine Entscheidungen prüfen.'),
    hint: 'Im Rechtsstaat gibt es einen Weg dagegen.' }
]);

const ST_VERK = ST('Im Straßenverkehr', 'Führerschein, Bußgeld und Strafe', 7, ...AC[1], [
  { id: 'v2e', ref: 'Fahrerlaubnis', pts: 1, ein: 1,
    q: 'Ein Auto darf man mit Führerschein der Klasse B ab 18 fahren, in Begleitung schon ab 17. Was gilt für Fahranfänger in der <b>Probezeit</b>?',
    scene: sc(Tafel, { items: [{ ic: 'auto', t: 'Klasse B' }, { ic: 'ausweis', t: 'Führerschein' }, { ic: 'uhr', t: 'Probezeit 2 Jahre' }] }),
    ui: MC(['Absolutes Alkoholverbot am Steuer', ['Sie dürfen schneller fahren', 'Es gelten dieselben Höchstgeschwindigkeiten.'], ['Es gibt keine besonderen Regeln', 'In der Probezeit gelten strengere Regeln.']],
      'In der Probezeit und bis 21 gilt 0,0 Promille.'),
    hint: 'Was ist für junge Fahrer besonders gefährlich?' },
  { id: 'v2a', ref: 'OWi oder Tat', pts: 4,
    q: 'Leichte Verstöße sind <b>Ordnungswidrigkeiten</b> (Bußgeld, Punkte). Schwere Verstöße sind <b>Straftaten</b>. Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'euro', t: 'Ordnungs-|widrigkeit', sub: 'Bußgeld' }, { ic: 'hammer', t: 'Straftat', sub: 'Strafe' }], tap: false }),
    ui: CL(['Ordnungswidrigkeit', 'Straftat'], [['innerorts 25 km/h zu schnell', 0, 'Das kostet Bußgeld und einen Punkt.'], ['nach einem Unfall einfach wegfahren', 1, 'Unerlaubtes Entfernen vom Unfallort ist strafbar.'], ['falsch parken', 0, 'Verwarnungsgeld.'], ['ohne Fahrerlaubnis Auto fahren', 1, 'Das ist strafbar.']],
      'Über Ordnungswidrigkeiten entscheidet zuerst die Behörde, über Straftaten ein Gericht.'),
    hint: 'Wie schwer wiegt der Verstoß?' },
  { id: 'v2b', ref: 'Mofa', pts: 3,
    q: 'Prüfe die Altersstufen im Strafrecht. Ein 16-Jähriger fährt ohne Fahrerlaubnis mit einem frisierten Roller. Welches Recht gilt?',
    scene: sc(Alter, { art: 'straf', alter: [13, 16, 19, 22] }),
    ui: MC(['Das Jugendstrafrecht', ['Das Erwachsenenstrafrecht', 'Er ist erst 16.'], ['Gar keines, er ist strafunmündig', 'Ab 14 ist man strafmündig.']],
      'Fahren ohne Fahrerlaubnis ist auch für Jugendliche strafbar. Das Jugendgericht wählt eine passende Folge.'),
    hint: 'Tippe 16 Jahre an.' }
]);

const ST_VERF = ST('Vor Gericht', 'Strafverfahren, Jugendgericht', 7, ...AC[2], [
  { id: 'v3e', ref: 'Anzeige', pts: 1, ein: 1,
    q: 'Ein Strafverfahren beginnt meist mit einer <b>Anzeige</b> bei der Polizei. Wer ermittelt dann?',
    scene: sc(Ablauf, { schritte: [{ ic: 'blaulicht', t: 'Anzeige' }, { ic: 'kamera', t: 'Ermittlung' }, { ic: 'vertrag', t: 'Anklage' }, { ic: 'hammer', t: 'Verhandlung' }, { ic: 'waage', t: 'Urteil' }] }),
    ui: MC(['Polizei und Staatsanwaltschaft', ['Das Opfer allein', 'Strafverfolgung ist Aufgabe des Staates.'], ['Die Schule', 'Sie ist nicht zuständig.']],
      'Die Staatsanwaltschaft leitet die Ermittlung und entscheidet, ob sie Anklage erhebt.'),
    hint: 'Wer sammelt Beweise, bevor es zu einer Gerichtsverhandlung kommt?' },
  { id: 'v3a', ref: 'Ablauf', pts: 3,
    q: 'Bring die Schritte des Strafverfahrens in die richtige Reihenfolge.',
    scene: sc(Ablauf, { schritte: [{ ic: 'blaulicht', t: 'Anzeige' }, { ic: 'kamera', t: 'Ermittlung' }, { ic: 'vertrag', t: 'Anklage' }, { ic: 'hammer', t: 'Verhandlung' }, { ic: 'waage', t: 'Urteil' }] }),
    ui: OR(['Anzeige', 'Ermittlungen der Staatsanwaltschaft', 'Anklage', 'Hauptverhandlung vor Gericht', 'Urteil'],
      'Bis das Urteil <b>rechtskräftig</b> ist, also niemand mehr dagegen vorgehen kann, gilt jeder als unschuldig.'),
    hint: 'Ohne Ermittlung keine Anklage.' },
  { id: 'v3b', ref: 'Rollen', pts: 4,
    q: 'Wer tut was im Gerichtssaal?',
    scene: sc(Tafel, { items: [{ ic: 'hammer', t: 'Richter' }, { ic: 'vertrag', t: 'Staatsanwalt' }, { ic: 'waage', t: 'Verteidiger' }, { ic: 'ausweis', t: 'Angeklagter' }], cols: 4, th: 96, tap: false }),
    ui: MA([['Richterin', 'entscheidet und spricht das Urteil'], ['Staatsanwalt', 'vertritt die Anklage'], ['Verteidigerin', 'vertritt die Rechte des Angeklagten'], ['Angeklagter', 'darf schweigen und muss sich nicht selbst belasten']],
      'Bei Jugendlichen verhandelt das Jugendgericht, meist nicht öffentlich; die Jugendgerichtshilfe berichtet über die Lebenslage.'),
    hint: 'Wer urteilt, wer klagt an, wer verteidigt?' }
]);

/* ================= WWG 10 · Lernbereich 3: Ökonomisches Handeln auf Märkten ================= */
const ST_NACHF = ST('Nachfrage', 'Wer kauft zu welchem Preis?', 6, ...AC[0], [
  { id: 'm1e', ref: 'Markt', pts: 1, ein: 1,
    q: 'Ein <b>Markt</b> ist überall dort, wo Anbieter und Nachfrager zusammenkommen. Wochenmarkt, Onlineshop, Arbeitsmarkt: Was davon ist ein Markt?',
    scene: sc(Tafel, { items: [{ ic: 'laden', t: 'Wochenmarkt' }, { ic: 'pc', t: 'Onlineshop' }, { ic: 'ausweis', t: 'Arbeitsmarkt' }] }),
    ui: MC(['Alle drei', ['Nur der Wochenmarkt', 'Auch online treffen sich Käufer und Verkäufer.'], ['Nur der Onlineshop', 'Auch auf dem Wochenmarkt.']],
      'Auch Arbeit wird auf einem Markt angeboten und nachgefragt.'),
    hint: 'Wo treffen sich Käufer und Verkäufer?' },
  { id: 'm1a', ref: 'Kurve', pts: 3,
    q: 'Eisdiele im Sommer. Probiere die Preise. Was passiert mit der <b>Nachfrage</b>, wenn der Preis steigt?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: MC(['Sie sinkt: Bei höherem Preis werden weniger Kugeln gekauft', ['Sie steigt', 'Lies die schwarzen Punkte (Nachfrage) ab.'], ['Sie bleibt gleich', 'Die schwarzen Punkte liegen bei jedem Preis an einer anderen Stelle.']],
      'Die Nachfragekurve fällt: je teurer, desto weniger gefragt.', { gate: snAny('p1', 'p2', 'p4', 'p5'), gateMsg: 'Probiere zuerst zwei Preise aus.' }),
    hint: 'Vergleiche die schwarzen Punkte bei 1 € und bei 5 €.' },
  { id: 'm1b', ref: 'Ablesen', pts: 3,
    q: 'Wie viele Kugeln werden bei 2&nbsp;€ nachgefragt?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: NU('Nachfrage', 80, 'Kugeln', ['Kugeln', '€'], 'Bei 2&nbsp;€ wollen die Kunden 80 Kugeln kaufen.'),
    hint: 'Wähle 2 € und lies den schwarzen Punkt ab.' }
]);

const ST_ANG = ST('Angebot', 'Wer verkauft zu welchem Preis?', 6, ...AC[1], [
  { id: 'm2e', ref: 'Anbieter', pts: 1, ein: 1,
    q: 'Das <b>Angebot</b> ist die Menge, die Anbieter zu einem Preis verkaufen wollen. Warum bieten sie bei hohem Preis mehr an?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: MC(['Weil sich das Verkaufen dann mehr lohnt', ['Weil Eis bei hohem Preis besser schmeckt', 'Der Geschmack ändert sich nicht.'], ['Weil sie dann weniger arbeiten müssen', 'Mehr Eis heißt mehr Arbeit.']],
      'Die Angebotskurve steigt: je höher der Preis, desto mehr wird angeboten.'),
    hint: 'Denk an den Gewinn der Eisdiele.' },
  { id: 'm2b', ref: 'Ablesen', pts: 3,
    q: 'Wie viele Kugeln werden bei 4&nbsp;€ angeboten?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: NU('Angebot', 80, 'Kugeln', ['Kugeln', '€'], 'Bei 4&nbsp;€ bieten die Eisdielen 80 Kugeln an, gefragt sind aber nur 40.'),
    hint: 'Wähle 4 € und lies den roten Punkt ab.' },
  { id: 'm2c', ref: 'Überhang', pts: 3,
    q: 'Bei 4&nbsp;€ bleiben Kugeln übrig. Was werden die Anbieter tun?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: MC(['Den Preis senken, um mehr zu verkaufen', ['Den Preis weiter erhöhen', 'Dann bleibt noch mehr übrig.'], ['Nichts', 'Übrig gebliebenes Eis kostet Geld.']],
      'Ein <b>Angebotsüberhang</b> drückt den Preis nach unten.'),
    hint: 'Was tut man mit Ware, die liegen bleibt?' }
]);

const ST_GG = ST('Der Gleichgewichtspreis', 'Wo sich die Kurven treffen', 7, ...AC[2], [
  { id: 'm3e', ref: 'Gleichgewicht', pts: 1, ein: 1,
    q: 'Beim <b>Gleichgewichtspreis</b> wollen Käufer genau so viel kaufen, wie Anbieter verkaufen wollen. Suche ihn.',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160 }),
    ui: MC(['3 €', ['2 €', 'Da fehlen Kugeln.'], ['4 €', 'Da bleiben Kugeln übrig.']],
      'Bei 3&nbsp;€ werden 60 Kugeln angeboten und 60 gekauft. Niemand geht leer aus, nichts bleibt übrig.', { gate: sn('gg'), gateMsg: 'Suche zuerst den Preis, bei dem sich die Punkte treffen.' }),
    hint: 'Probiere die Preise, bis beide Punkte aufeinander liegen.' },
  { id: 'm3a', ref: 'Hitze', pts: 3,
    q: 'Eine Hitzewelle kommt: Bei jedem Preis wollen 40 Kugeln mehr gekauft werden. Schalte sie ein. Wo liegt der neue Gleichgewichtspreis?',
    scene: sc(Markt, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160, shift: { t: 'Hitzewelle', d: 40 } }),
    ui: NU('neuer Preis', 4, '€', ['€', 'Kugeln'], 'Die Nachfragekurve wandert nach rechts. Bei 4&nbsp;€ treffen sich nun 80 gefragte und 80 angebotene Kugeln.'),
    hint: 'Schalte die Hitzewelle ein und probiere die Preise.' },
  { id: 'm3b', ref: 'Aufgaben', pts: 4,
    q: 'Der Preis hat auf dem Markt mehrere Aufgaben. Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'megafon', t: 'Signal' }, { ic: 'waage', t: 'Ausgleich' }, { ic: 'kurve', t: 'Lenkung' }], tap: false }),
    ui: MA([['Signal', 'Ein steigender Preis zeigt: Die Ware ist knapp'], ['Ausgleich', 'Beim Gleichgewichtspreis wird der Markt geräumt'], ['Lenkung', 'Hohe Preise locken Anbieter in diesen Markt']],
      'So steuert der Preis, was hergestellt wird, ohne dass jemand alles planen muss.'),
    hint: 'Was zeigt, ordnet und lenkt der Preis?' }
]);

const ST_ONLINE = ST('Märkte im Netz', 'Plattformen, Vergleich, Bewertungen', 6, ...AC[3], [
  { id: 'm4e', ref: 'Plattform', pts: 1, ein: 1,
    q: 'Auf einer <b>Plattform</b> im Internet bieten viele Händler an, und viele Kunden kaufen. Was ist ein Vorteil für Kunden?',
    scene: sc(Tafel, { items: [{ ic: 'pc', t: 'Plattform' }, { ic: 'laden', t: 'viele Händler' }, { ic: 'haus', t: 'viele Kunden' }] }),
    ui: MC(['Man kann Preise schnell vergleichen', ['Alles ist immer kostenlos', 'Bezahlt wird auch online.'], ['Man muss nie Versand zahlen', 'Versand kostet oft extra.']],
      'Leichter Vergleich macht den Markt durchsichtiger. Das nennt man <b>Markttransparenz</b>.'),
    hint: 'Was geht online schneller als im Laden?' },
  { id: 'm4a', ref: 'Chancen', pts: 4,
    q: 'Chance oder Risiko für Kunden?',
    scene: sc(Waage, { links: 'Chancen', rechts: 'Risiken', items: [{ t: 'Preisvergleich', s: 'l', w: 2 }, { t: 'große Auswahl', s: 'l', w: 1 }, { t: 'gekaufte Bewertungen', s: 'r', w: 1 }, { t: 'Datensammlung', s: 'r', w: 2 }] }),
    ui: CL(['Chance', 'Risiko'], [['riesige Auswahl rund um die Uhr', 0, 'Kein Ladenschluss.'], ['gefälschte Bewertungen', 1, 'Sie täuschen über die Qualität.'], ['Preise vergleichen in Sekunden', 0, 'Das stärkt die Kunden.'], ['die Plattform sammelt Daten über das Kaufverhalten', 1, 'Daten können für Werbung genutzt werden.']],
      'Kritisch prüfen: Wer verkauft wirklich, und wie echt sind die Sterne?'),
    hint: 'Hilft es dem Kunden oder kann es ihm schaden?' },
  { id: 'm4b', ref: 'Vergleich', pts: 3,
    q: 'Händler A: Rad 380&nbsp;€ plus 30&nbsp;€ Versand. Händler B: 400&nbsp;€, Versand frei. Um wie viel ist B günstiger?',
    scene: sc(Tafel, { items: [{ ic: 'lkw', t: 'A: 380 € + 30 €' }, { ic: 'lkw', t: 'B: 400 €', c: WC.gruen }], tap: false }),
    ui: NU('B ist günstiger um', 10, '€', ['€', '%'], 'A kostet zusammen 410&nbsp;€, B 400&nbsp;€. Wer nur den ersten Preis sieht, irrt sich um 10&nbsp;€.'),
    hint: 'Rechne bei A den Versand dazu.' }
]);

/* ================= WWG 10 · Lernbereich 4: Entscheidungen aus verhaltensökonomischer Sicht ================= */
const ST_HOMO = ST('Der perfekte Rechner?', 'Homo oeconomicus', 6, ...AC[0], [
  { id: 'b1e', ref: 'Modell', pts: 1, ein: 1,
    q: 'Der <b>Homo oeconomicus</b> ist ein gedachter Mensch, der alles weiß und immer die beste Wahl für sich trifft. Wie entscheidet er?',
    scene: sc(Tafel, { items: [{ ic: 'pc', t: 'weiß alles' }, { ic: 'waage', t: 'rechnet genau' }, { ic: 'euro', t: 'eigener Nutzen' }] }),
    ui: MC(['Er vergleicht alle Möglichkeiten und wählt die mit dem größten Nutzen', ['Er folgt einfach der Mehrheit', 'Das tun echte Menschen manchmal, er nicht.'], ['Er entscheidet nach Laune', 'Er ist ganz vernünftig.']],
      'Das Modell hilft, Märkte zu erklären. Echte Menschen entscheiden aber oft anders.'),
    hint: 'Er ist ein vollkommener Rechner.' },
  { id: 'b1a', ref: 'Echt', pts: 4,
    q: 'Passt das Verhalten zum Homo oeconomicus?',
    scene: sc(Tafel, { items: [{ ic: 'haken', t: 'passt' }, { ic: 'kreuz', t: 'passt nicht' }], tap: false }),
    ui: CL(['passt', 'passt nicht'], [['Vor dem Kauf alle Angebote vergleichen', 0, 'So rechnet er.'], ['Das Fitnessstudio-Abo laufen lassen, obwohl man nie hingeht', 1, 'Das kostet nur.'], ['Aus Gewohnheit immer dieselbe Marke kaufen', 1, 'Er würde neu vergleichen.'], ['Freiwillig für einen guten Zweck spenden', 1, 'Er denkt nur an den eigenen Nutzen.']],
      'Die <b>Verhaltensökonomie</b> untersucht, wie Menschen wirklich entscheiden.'),
    hint: 'Würde ein perfekter Rechner so handeln?' },
  { id: 'b1b', ref: 'Grenzen', pts: 3,
    q: 'Warum entscheiden Menschen oft nicht perfekt?',
    scene: sc(Tafel, { items: [{ ic: 'uhr', t: 'wenig Zeit' }, { ic: 'pc', t: 'zu viele Infos' }, { ic: 'stern', t: 'Gefühle' }] }),
    ui: MC(['Zeit, Wissen und Aufmerksamkeit sind begrenzt, und Gefühle spielen mit', ['Weil sie nicht rechnen können', 'Auch gute Rechner entscheiden oft aus dem Bauch.'], ['Weil Entscheiden verboten ist', 'Niemand verbietet es.']],
      'Deshalb benutzen wir Abkürzungen beim Denken: Faustregeln.'),
    hint: 'Was fehlt im Alltag oft?' }
]);

const ST_ANKER = ST('Faustregeln und Anker', 'Heuristiken, Ankereffekt', 7, ...AC[1], [
  { id: 'b2e', ref: 'Faustregel', pts: 1, ein: 1,
    q: 'Eine <b>Heuristik</b> ist eine Faustregel, die schnell zu einer Entscheidung führt. Was ist eine solche Faustregel?',
    scene: sc(Tafel, { items: [{ ic: 'stern', t: '„Was teuer ist,|ist gut.“' }, { ic: 'haus', t: '„Was alle|kaufen, passt.“' }] }),
    ui: MC(['„Was viele kaufen, wird schon gut sein.“', ['Alle Testberichte genau lesen', 'Das ist das Gegenteil einer Abkürzung.'], ['Gar nicht entscheiden', 'Auch das ist keine Regel zum Entscheiden.']],
      'Faustregeln sparen Zeit, führen aber manchmal in die Irre.'),
    hint: 'Was geht schnell?' },
  { id: 'b2a', ref: 'Anker', pts: 3,
    q: 'Schalte den Streichpreis ein. Warum wirken 49&nbsp;€ jetzt günstiger?',
    scene: sc(Anker, { alt: 99, neu: 49 }),
    ui: MC(['Der hohe Preis daneben wirkt wie ein Anker, an dem wir messen', ['Weil die Kopfhörer besser geworden sind', 'Es sind dieselben.'], ['Weil 49 eine Glückszahl ist', 'Das hat damit nichts zu tun.']],
      'Eine zuerst genannte Zahl beeinflusst unser Urteil, selbst wenn sie willkürlich ist: der <b>Ankereffekt</b>.', { gate: sn('mit'), gateMsg: 'Schalte zuerst den Streichpreis ein.' }),
    hint: 'Vergleiche beide Schilder.' },
  { id: 'b2b', ref: 'Beispiele', pts: 4,
    q: 'Welche Beispiele nutzen einen Anker?',
    scene: sc(Anker, { alt: 99, neu: 49 }),
    ui: Task.multi({ items: [{ t: 'Auf der Speisekarte steht oben ein sehr teures Gericht', ok: 1 }, { t: '„Früher 200 €, jetzt nur 120 €“', ok: 1 }, { t: 'Beim Gebrauchtwagen nennt der Verkäufer zuerst einen hohen Preis', ok: 1 }, { t: 'Ein Laden zeigt nur einen einzigen Preis', fb: 'Ohne Vergleichszahl gibt es keinen Anker.' }],
      ok: 'Gegenmittel: vorher selbst überlegen, was einem die Sache wert ist.' }),
    hint: 'Wo steht vorher eine hohe Zahl im Raum?' }
]);

const ST_BESITZ = ST('Was mir gehört', 'Besitztumseffekt, Verlustangst', 7, ...AC[2], [
  { id: 'b3e', ref: 'Besitztum', pts: 1, ein: 1,
    q: 'Viele Menschen schätzen eine Sache höher, sobald sie ihnen gehört: der <b>Besitztumseffekt</b>. Welches Beispiel passt?',
    scene: sc(Tafel, { items: [{ ic: 'fahrrad', t: 'mein Rad' }, { ic: 'euro', t: 'Wert?' }] }),
    ui: MC(['Lisa will ihr altes Rad für 200 € verkaufen, würde selbst aber nur 100 € dafür zahlen', ['Lisa kauft ein neues Rad', 'Hier vergleicht sie nicht eigen und fremd.'], ['Lisa leiht sich ein Rad', 'Es gehört ihr nicht.']],
      'Was uns gehört, wollen wir ungern hergeben.'),
    hint: 'Verkaufen und Kaufen derselben Sache im Vergleich.' },
  { id: 'b3a', ref: 'Verlust', pts: 3,
    q: 'Ein Verlust von 10&nbsp;€ ärgert die meisten Menschen etwa doppelt so stark, wie ein Gewinn von 10&nbsp;€ sie freut. Lege beides auf die Waage.',
    scene: sc(Waage, { links: 'Freude', rechts: 'Ärger', items: [{ t: '+10 € gewonnen', s: 'l', w: 1 }, { t: '−10 € verloren', s: 'r', w: 3 }] }),
    ui: MC(['Die Seite des Verlusts wiegt schwerer', ['Beide wiegen gleich', 'Das würde der perfekte Rechner denken.'], ['Die Freude wiegt schwerer', 'Bei den meisten ist es umgekehrt.']],
      'Diese <b>Verlustaversion</b> erklärt, warum Menschen zu lange an schlechten Entscheidungen festhalten.', { gate: sn(0, 1), gateMsg: 'Lege zuerst beides auf.' }),
    hint: 'Lege beide Gewichte auf.' },
  { id: 'b3b', ref: 'Rahmen', pts: 3,
    q: '„90&nbsp;% fettfrei“ und „10&nbsp;% Fett“ sagen dasselbe. Warum kaufen mehr Leute die erste Packung?',
    scene: sc(Tafel, { items: [{ ic: 'haken', t: '90 % fettfrei' }, { ic: 'kreuz', t: '10 % Fett' }] }),
    ui: MC(['Die positive Darstellung wirkt besser, obwohl der Inhalt gleich ist', ['Weil die erste Packung gesünder ist', 'Der Inhalt ist identisch.'], ['Weil 90 größer ist als 10', 'Es ist dieselbe Menge Fett.']],
      'Die Wirkung der Darstellung heißt <b>Framing</b>, also Rahmung.'),
    hint: 'Rechne nach: Ist es derselbe Joghurt?' }
]);

const ST_NUDGE = ST('Ein sanfter Schubs', 'Nudging durch Staat und Werbung', 6, ...AC[3], [
  { id: 'b4e', ref: 'Nudge', pts: 1, ein: 1,
    q: 'Ein <b>Nudge</b> (Schubs) lenkt Entscheidungen, ohne etwas zu verbieten. Was ist ein Nudge?',
    scene: sc(Tafel, { items: [{ ic: 'baum', t: 'Obst vorn' }, { ic: 'pizza', t: 'Pommes hinten' }] }),
    ui: MC(['In der Mensa steht das Obst vorn auf Augenhöhe', ['Pommes werden verboten', 'Ein Verbot ist kein Schubs.'], ['Pommes kosten 50 € Strafe', 'Das ist Zwang.']],
      'Jeder kann weiter frei wählen, aber der gute Weg wird leichter gemacht.'),
    hint: 'Was lenkt, ohne zu verbieten?' },
  { id: 'b4a', ref: 'Wer schubst', pts: 4,
    q: 'Wer will hier schubsen, und wozu? Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'bank', t: 'Staat' }, { ic: 'megafon', t: 'Werbung' }], tap: false }),
    ui: CL(['Staat', 'Werbung'], [['Schockbilder auf Zigarettenpackungen', 0, 'Sie sollen vom Rauchen abhalten.'], ['Süßigkeiten an der Kasse auf Kinderhöhe', 1, 'Sie sollen zum Spontankauf verleiten.'], ['„Nur noch 2 Zimmer frei!“ auf einer Buchungsseite', 1, 'Zeitdruck soll zum Buchen bewegen.'], ['Ein Brief erinnert an den Impftermin', 0, 'Er soll an etwas Nützliches erinnern.']],
      'Schubse können helfen oder ausnutzen. Entscheidend ist, wem sie dienen.'),
    hint: 'Wer hat einen Vorteil davon?' },
  { id: 'b4b', ref: 'Voreinstellung', pts: 3,
    q: 'Bei einer App ist der Haken „Newsletter abonnieren“ schon gesetzt. Fast alle lassen ihn. Warum?',
    scene: sc(Tafel, { items: [{ ic: 'handy', t: 'App' }, { ic: 'haken', t: 'schon gesetzt' }] }),
    ui: MC(['Menschen übernehmen gern die Voreinstellung', ['Weil alle Newsletter lieben', 'Ohne Haken würden viel weniger abonnieren.'], ['Weil man den Haken nicht entfernen kann', 'Man könnte, tut es aber selten.']],
      'Voreinstellungen sind ein starker Schubs. Gutes Gegenmittel: Haken bewusst prüfen.'),
    hint: 'Was tun Menschen, wenn sie nichts tun?' }
]);

/* ================= Jgst. 10 (übrige Zweige) · eigene Stationen ================= */
const ST_ANLAGE = ST('Geld anlegen', 'Sicherheit, Ertrag, Verfügbarkeit, Geldwert', 8, ...AC[3], [
  { id: 'a1e', ref: 'Anlage', pts: 1, ein: 1,
    q: 'Wer Geld <b>anlegt</b>, gibt es zum Beispiel einer Bank und bekommt dafür <b>Zinsen</b>. Wie viel Zinsen bringen 1000&nbsp;€ in einem Jahr bei 2&nbsp;%?',
    scene: sc(Tafel, { items: [{ ic: 'schwein', t: '1000 €' }, { ic: 'kurve', t: '2 % im Jahr' }, { ic: 'muenze', t: 'Zinsen?' }], tap: false }),
    ui: NU('Zinsen', 20, '€', ['€', '%'], '2&nbsp;% von 1000&nbsp;€ sind 20&nbsp;€.'),
    hint: '1 % von 1000 € sind 10 €.' },
  { id: 'a1a', ref: 'Dreieck', pts: 3,
    q: 'Probiere die Anlageformen im <b>magischen Dreieck</b>. Welche verspricht den höchsten Ertrag?',
    scene: sc(Dreieck),
    ui: MC(['die Aktie, aber mit dem größten Risiko', ['Bargeld zu Hause', 'Es bringt gar keine Zinsen.'], ['Tagesgeld', 'Es ist sicher und verfügbar, bringt aber wenig.']],
      'Sicherheit, Ertrag und Verfügbarkeit lassen sich nicht alle zugleich maximal erreichen. Darum „magisch“.', { gate: snAny('aktie', 'tag', 'bar'), gateMsg: 'Probiere zuerst einige Anlagen aus.' }),
    hint: 'Welcher Punkt liegt am nächsten bei Rentabilität?' },
  { id: 'a1b', ref: 'Ziele', pts: 4,
    q: 'Welches Ziel ist hier am wichtigsten?',
    scene: sc(Dreieck),
    ui: CL(['Sicherheit', 'Rentabilität', 'Liquidität'], [['Das Geld für den Führerschein in drei Monaten darf nicht schrumpfen', 0, 'Kein Risiko eingehen.'], ['Für die Rente in 40 Jahren soll das Geld möglichst wachsen', 1, 'Viel Zeit, Schwankungen auszugleichen.'], ['Eine Reserve für eine kaputte Waschmaschine', 2, 'Sie muss sofort verfügbar sein.']],
      'Die richtige Anlage hängt vom Ziel und vom Zeitraum ab. Wer streut, verteilt das Risiko.'),
    hint: 'Wann und wofür braucht man das Geld?' },
  { id: 'a1c', ref: 'Geldwert', pts: 3,
    q: 'Ein Einkaufskorb kostet heute 100&nbsp;€, in einem Jahr 110&nbsp;€. Um wie viel Prozent sind die Preise gestiegen?',
    scene: sc(Tafel, { items: [{ ic: 'brot', t: 'heute 100 €' }, { ic: 'brot', t: 'in 1 Jahr 110 €', c: WC.rot }], tap: false }),
    ui: NU('Preisanstieg', 10, '%', ['%', '€'], '10&nbsp;€ von 100&nbsp;€ sind 10&nbsp;%. Steigen die Preise, kauft man für dasselbe Geld weniger: Der Geldwert sinkt (<b>Inflation</b>). Zinsen unter der Inflation lassen das Ersparte schrumpfen.'),
    hint: 'Wie viel mehr, bezogen auf 100 €?' }
]);


const ST_FORM = ST('Ort, Rechtsform, Geld', 'Standort, Rechtsform, Finanzierung', 8, ...AC[2], [
  { id: 'f1e', ref: 'Standort', pts: 1, ein: 1,
    q: 'Der <b>Standort</b> ist der Ort, an dem ein Unternehmen arbeitet. Wo sollte ein Waffelstand für Schüler stehen?',
    scene: sc(Tafel, { items: [{ ic: 'haus', t: 'am Pausenhof' }, { ic: 'baum', t: 'im Wald' }, { ic: 'fabrik', t: 'im Gewerbegebiet' }] }),
    ui: MC(['Am Pausenhof, wo die Kunden vorbeikommen', ['Im Wald, weil es dort ruhig ist', 'Dort kommt kaum jemand vorbei.'], ['Im Gewerbegebiet, weil die Miete billig ist', 'Billig nützt nichts ohne Kunden.']],
      'Wichtige Standortfaktoren sind Nähe zu Kunden, Kosten wie Miete, Verkehrsanbindung und Fachkräfte.'),
    hint: 'Wo sind die Kunden?' },
  { id: 'f1a', ref: 'Faktoren', pts: 3,
    q: 'Welche Standortfaktoren zählen für eine Fahrradwerkstatt?',
    scene: sc(Waage, { links: 'Stadtmitte', rechts: 'Stadtrand', items: [{ t: 'viele Kunden', s: 'l', w: 2 }, { t: 'gut erreichbar', s: 'l', w: 1 }, { t: 'günstige Miete', s: 'r', w: 2 }, { t: 'viel Platz', s: 'r', w: 1 }] }),
    ui: Task.multi({ items: [{ t: 'Viele Radfahrer kommen vorbei', ok: 1 }, { t: 'Die Miete ist bezahlbar', ok: 1 }, { t: 'Man kommt gut mit dem Rad hin', ok: 1 }, { t: 'Das Haus hat eine schöne Farbe', fb: 'Das zieht keinen Kunden an.' }],
      ok: 'Jeder Standort ist ein Kompromiss: Lage gegen Kosten.' }),
    hint: 'Was bringt Kunden, was spart Kosten?' },
  { id: 'f1b', ref: 'Rechtsform', pts: 4,
    q: 'Die <b>Rechtsform</b> regelt, wer entscheidet und wer haftet. Ordne zu.',
    scene: sc(Tafel, { items: [{ ic: 'ausweis', t: 'Einzelunternehmen', sub: 'eine Person' }, { ic: 'bank', t: 'GmbH', sub: 'Gesellschaft' }], tap: false }),
    ui: CL(['Einzelunternehmen', 'GmbH'], [['haftet auch mit dem privaten Vermögen', 0, 'Der Inhaber steht für alle Schulden ein.'], ['haftet nur mit dem Vermögen der Gesellschaft', 1, 'Das private Vermögen der Gesellschafter bleibt geschützt.'], ['braucht 25 000 € Stammkapital', 1, 'So schreibt es das Gesetz vor.'], ['kann ohne Mindestkapital sofort starten', 0, 'Es gibt kein Mindestkapital.']],
      'GmbH heißt Gesellschaft mit beschränkter Haftung. Die Unternehmergesellschaft (haftungsbeschränkt) ist eine kleine Form davon.'),
    hint: 'Wer haftet womit?' },
  { id: 'f1c', ref: 'Finanzierung', pts: 3,
    q: 'Die Werkstatt leiht sich bei der Bank 10&nbsp;000&nbsp;€ zu 5&nbsp;% Zinsen im Jahr. Wie viel Zinsen fallen im ersten Jahr an?',
    scene: sc(Tafel, { items: [{ ic: 'schwein', t: 'Eigenkapital', sub: 'eigenes Geld' }, { ic: 'bank', t: 'Fremdkapital', sub: 'Kredit mit Zinsen' }], tap: false }),
    ui: NU('Zinsen', 500, '€', ['€', '%'], '5&nbsp;% von 10&nbsp;000&nbsp;€ sind 500&nbsp;€. Eigenes Geld kostet keine Zinsen, ist aber oft knapp; fremdes Geld muss man zurückzahlen.'),
    hint: '1 % von 10 000 € sind 100 €.' }
]);

/* ================= Kapitel (Lernpfade) ================= */
const KAP = {
  'wr8-haushalt': { st: [ST_BEDARF, ST_KAUF, ST_GELD], n: 1, kap: 'Ökonomisches Handeln im privaten Haushalt', name: 'Haushalts-Werkstatt', h1: 'Haushalts-<span>Werkstatt</span>', home: 'wirtschaft8.html', klasse: 'Wirtschaft und Recht 8', next: ['wr8-unternehmen.html', '2'],
    lead: 'Wünsche sind groß, Geld ist knapp. Hier lernt ihr, klug zu entscheiden und den Überblick zu behalten.', hero: h => new Budget(h, { ein: [['Taschengeld', 40], ['Oma', 10]], aus: [['Handy', 15], ['Snacks', 10], ['Sparen', 10], ['Kino', 10], ['Spiel', 20, 'konsole', 0]] }), cap: 'Schalte Ausgaben an und aus: Was bleibt übrig?' },
  'wr8-unternehmen': { st: [ST_PROD, ST_ORG, ST_FERT, ST_MARK], n: 2, kap: 'Ökonomisches Handeln im Unternehmen', name: 'Fahrradwerk', h1: 'Das <span>Fahrradwerk</span>', home: 'wirtschaft8.html', klasse: 'Wirtschaft und Recht 8', next: ['wr8-recht.html', '3'],
    lead: 'Vom Stahlrohr zum fertigen Rad: wie ein Unternehmen arbeitet und seine Kunden gewinnt.', hero: h => new Organ(h), cap: 'Wer macht was im Fahrradwerk?' },
  'wr8-recht': { st: [ST_RECHT, ST_HAFT, ST_STRAF, ST_MEDIEN], n: 3, kap: 'Rechtlich verantwortliches Handeln', name: 'Rechts-Werkstatt', h1: 'Rechts-<span>Werkstatt</span>', home: 'wirtschaft8.html', klasse: 'Wirtschaft und Recht 8', next: null,
    lead: 'Ab wann haftet man, ab wann wird man bestraft, und was darf man im Netz?', hero: h => new Alter(h, { art: 'delikt', alter: [5, 8, 12, 15, 19] }), cap: 'Verantwortung wächst mit dem Alter.' },
  'wr9-recht': { st: [ST_KV, ST_EIG, ST_GF, ST_MANGEL], n: 1, kap: 'Recht als Handlungsrahmen', name: 'Vertrags-Werkstatt', h1: 'Vertrags-<span>Werkstatt</span>', home: 'wirtschaft9.html', klasse: 'Wirtschaft und Recht 9', next: ['wr9-unternehmen.html', '2'],
    lead: 'Jeder Einkauf ist ein Vertrag. Hier lernt ihr eure Rechte und Pflichten kennen.', hero: h => new Alter(h, { art: 'geschaeft', alter: [5, 9, 15, 18] }), cap: 'Was dürft ihr allein kaufen?' },
  'wr9-unternehmen': { st: [ST_IDEE, ST_KALK, ST_BIL, ST_GUV], n: 2, kap: 'Unternehmerisch denken und entscheiden', name: 'Gründer-Werkstatt', h1: 'Gründer-<span>Werkstatt</span>', home: 'wirtschaft9.html', klasse: 'Wirtschaft und Recht 9', next: null,
    lead: 'Von der Idee zum Waffelstand und zur ersten Bilanz.', hero: h => new Kalk(h, { fix: 60, var: 1, preis: 2, mengen: [20, 40, 60, 120], vlab: 'Teig je Waffel', vkurz: 'Teig' }), cap: 'Je mehr Waffeln, desto kleiner der Anteil der festen Kosten.' },
  'wr10w-unternehmen': { st: [ST_UNTER, ST_LAND, ST_STAAT, ST_CSR], n: 1, kap: 'Unternehmen als Teil von Gesamtwirtschaft und Gesellschaft', name: 'Unternehmens-Werkstatt', h1: 'Unternehmens-<span>Werkstatt</span>', home: 'wirtschaft10-wwg.html', klasse: 'Wirtschaft und Recht 10', next: ['wr10w-recht.html', '2'],
    lead: 'Wer gründet, trägt Risiko und Verantwortung, gegenüber Staat, Beschäftigten und Umwelt.', hero: h => new Kreis(h), cap: 'Haushalte und Unternehmen sind über Geld und Güter verbunden.' },
  'wr10w-recht': { st: [ST_OEFF, ST_VERK, ST_VERF], n: 2, kap: 'Recht als Handlungsrahmen', name: 'Rechtsstaat-Werkstatt', h1: 'Rechtsstaat-<span>Werkstatt</span>', home: 'wirtschaft10-wwg.html', klasse: 'Wirtschaft und Recht 10', next: ['wr10w-markt.html', '3'],
    lead: 'Was der Staat darf, was im Straßenverkehr gilt und wie ein Strafverfahren abläuft.', hero: h => new Alter(h, { art: 'straf', alter: [13, 16, 19, 22] }), cap: 'Strafrecht nach dem Alter.' },
  'wr10w-markt': { st: [ST_NACHF, ST_ANG, ST_GG, ST_ONLINE], n: 3, kap: 'Ökonomisches Handeln auf Märkten', name: 'Markt-Werkstatt', h1: 'Markt-<span>Werkstatt</span>', home: 'wirtschaft10-wwg.html', klasse: 'Wirtschaft und Recht 10', next: ['wr10w-verhalten.html', '4'],
    lead: 'Wie Angebot und Nachfrage den Preis bilden, an der Eisdiele wie im Netz.', hero: h => new Markt(h, { N: p => 120 - 20 * p, A: p => 20 * p, mmax: 160, shift: { t: 'Hitzewelle', d: 40 } }), cap: 'Wähle einen Preis oder schalte die Hitzewelle ein.' },
  'wr10w-verhalten': { st: [ST_HOMO, ST_ANKER, ST_BESITZ, ST_NUDGE], n: 4, kap: 'Entscheidungen aus verhaltensökonomischer Sicht', name: 'Denkfallen-Werkstatt', h1: 'Denkfallen-<span>Werkstatt</span>', home: 'wirtschaft10-wwg.html', klasse: 'Wirtschaft und Recht 10', next: null,
    lead: 'Warum wir nicht immer vernünftig entscheiden, und wie andere das nutzen.', hero: h => new Anker(h, { alt: 99, neu: 49 }), cap: 'Wirkt 49 € mit Streichpreis günstiger?' },
  'wr10-markt': { st: [ST_BEDARF, ST_KAUF, ST_GELD, ST_ANLAGE, ST_NACHF, ST_GG], n: 1, kap: 'Ökonomisches Handeln auf dem Markt', name: 'Geld-Werkstatt', h1: 'Geld-<span>Werkstatt</span>', home: 'wirtschaft10.html', klasse: 'Wirtschaft und Recht 10', next: ['wr10-recht.html', '2'],
    lead: 'Knappe Mittel, kluge Entscheidungen: zahlen, planen, anlegen und den Markt verstehen.', hero: h => new Dreieck(h), cap: 'Sicherheit, Ertrag oder Verfügbarkeit: Alles zugleich geht nicht.' },
  'wr10-recht': { st: [ST_KV, ST_EIG, ST_GF, ST_MANGEL, ST_RECHT, ST_HAFT, ST_MEDIEN], n: 2, kap: 'Recht als Handlungsrahmen', name: 'Rechts-Werkstatt', h1: 'Rechts-<span>Werkstatt</span>', home: 'wirtschaft10.html', klasse: 'Wirtschaft und Recht 10', next: ['wr10-geschaeft.html', '3'],
    lead: 'Verträge, Verbraucherrechte, Haftung und Urheberrecht.', hero: h => new Alter(h, { art: 'geschaeft', alter: [5, 9, 15, 18] }), cap: 'Was dürft ihr allein kaufen?' },
  'wr10-geschaeft': { st: [ST_IDEE, ST_KALK, ST_FORM, ST_BIL], n: 3, kap: 'Entwicklung eines Geschäftsmodells', name: 'Gründer-Werkstatt', h1: 'Gründer-<span>Werkstatt</span>', home: 'wirtschaft10.html', klasse: 'Wirtschaft und Recht 10', next: null,
    lead: 'Von der Idee über Preis, Rechtsform und Finanzierung bis zur Bilanz.', hero: h => new Kalk(h, { fix: 60, var: 1, preis: 2, mengen: [20, 40, 60, 120], vlab: 'Teig je Waffel', vkurz: 'Teig' }), cap: 'Je mehr Waffeln, desto kleiner der Anteil der festen Kosten.' }
};

/* ===== Scherenschnitt-Baukasten (gemeinsam/schnitt) und Szenen Wirtschaft und Recht ===== */
/* HAND – anatomische Hand für Scherenschnitt- und Papierfiguren (eigene Konstruktion, Religion-Chat 23.12.2026, von Norbert freigegeben).
   Handteller, Daumenballen, vier Finger aus je drei Gliedern, Daumen mit nach außen gebogenem Endglied.
   Grundlage: Handgelenk im Ursprung, Finger nach +x, Daumen auf der Seite −y. Eine Quelle für SVG und Canvas, ohne Abhängigkeiten.

   Haltung:  offen: 0 locker gekrümmt … 1 geöffnet … 1.5 gespreizt (stufenlos, also auch bewegt)
             zu: true  geschlossen, hält etwas (Stab, Seil, Krug, andere Hand)
   Lage:     x, y Handgelenk · winkel in Grad = Richtung des Unterarms · laenge vom Handgelenk zur Fingerspitze (bei zu: gleicher Maßstab)
             spiegel: true  Daumen auf der anderen Seite
   Farbe:    farbe. Keine Trennlinien zwischen den Fingern (Norbert, 23.12.2026, 08:31); die Finger zeigen sich nur am Umriss.

   HAND.svg({ x, y, winkel, laenge, offen, zu, spiegel, farbe })  → Zeichenkette <g>…</g>
   HAND.canvas(ctx, { … dieselben Angaben … })
   HAND.pfade(offen, zu)  → { flaeche }  nur der Pfad, in Grundmaßen (Länge HAND.L) */
const HAND = (() => {
  const L = 31, mix = (a, b, t) => a + (b - a) * t, z = v => +v.toFixed(2);
  /* je Finger: Grundgelenk x, y · Gliederlängen · Winkel locker · Winkel offen */
  const FI = [
    [13.4, -4.5, [6.6, 4.7, 3.6], [.12, .3, .44], [-.24, -.17, -.1]],
    [14.4, -1.4, [7.4, 5.3, 3.9], [.13, .35, .52], [-.05, -.02, .03]],
    [13.7, 1.8, [6.8, 4.9, 3.6], [.15, .42, .64], [.13, .17, .23]],
    [12, 4.6, [5.1, 3.5, 2.9], [.2, .54, .82], [.36, .4, .47]]];
  /* Finger und Daumen sind je eine ruhige, durchgehende Linie (Norbert, 24.12.2026: „Bitte beachte, wie schmal der Daumen eigentlich ist“): Mittellinie aus len/win, r = Halbmesser je Punkt; der erste Punkt liegt im Handgelenk */
  function zug(P, r) {
    const n = P.length, A = [], B = [];
    P.forEach(([x, y], i) => {
      const [a, b] = P[Math.max(0, i - 1)], [e, f] = P[Math.min(n - 1, i + 1)], h = Math.hypot(e - a, f - b), u = -(f - b) / h * r[i], v = (e - a) / h * r[i];
      A.push([x - u, y - v]); B.unshift([x + u, y + v]);
    });
    const kurve = Q => Q.slice(1).map((q, i) => {
      const o = Q[Math.max(0, i - 1)], a = Q[i], w = Q[Math.min(n - 1, i + 2)];
      return `C${z(a[0] + (q[0] - o[0]) / 6)} ${z(a[1] + (q[1] - o[1]) / 6)} ${z(q[0] - (w[0] - a[0]) / 6)} ${z(q[1] - (w[1] - a[1]) / 6)} ${z(q[0])} ${z(q[1])}`;
    }).join('');
    /* Kuppe: läuft in Richtung der Seitenlinien weiter, daher kein Kügelchen an der Spitze */
    const e = P[n - 1], v = P[n - 2], h = Math.hypot(e[0] - v[0], e[1] - v[1]), c = (e[0] - v[0]) / h, d = (e[1] - v[1]) / h, q = r[n - 1], T = [e[0] + c * q * .95, e[1] + d * q * .95], k = q * .56, a = A[n - 1], b = B[0];
    const ein = (p, w) => { const l = Math.hypot(p[0] - w[0], p[1] - w[1]); return [p[0] + (p[0] - w[0]) / l * k, p[1] + (p[1] - w[1]) / l * k]; }, a1 = ein(a, A[n - 2]), b1 = ein(b, B[1]);
    return `M${z(A[0][0])} ${z(A[0][1])}${kurve(A)}C${z(a1[0])} ${z(a1[1])} ${z(T[0] + d * k)} ${z(T[1] - c * k)} ${z(T[0])} ${z(T[1])}C${z(T[0] - d * k)} ${z(T[1] + c * k)} ${z(b1[0])} ${z(b1[1])} ${z(b[0])} ${z(b[1])}${kurve(B)}Z`;
  }
  function daumen(len, win, r) {
    const P = [[-3.6, -.9], [2.7, -1.9]];
    len.forEach((l, i) => { const [x, y] = P[P.length - 1]; P.push([x + Math.cos(win[i]) * l, y + Math.sin(win[i]) * l]); });
    return zug(P, r);
  }
  /* Finger: beginnt tief im Handteller, damit der Ansatz weich ist */
  function finger(x, y, len, win, r) {
    const P = [[x - Math.cos(win[0]) * 5, y - Math.sin(win[0]) * 5], [x, y]];
    len.forEach((l, i) => { const [a, b] = P[P.length - 1]; P.push([a + Math.cos(win[i]) * l, b + Math.sin(win[i]) * l]); });
    return zug(P, r);
  }
  const FAUST = 'M-7 -3.7C-3 -3.8 -1 -5 2 -6.5C4.4 -7.9 6.4 -9.3 9 -9.2C10.9 -9.1 12 -8.3 12.4 -7.2C14.3 -7.4 15.8 -6.4 16.1 -4.7C16.3 -3.9 16.3 -3.1 16.2 -2.4C17.2 -1.3 17.3 .4 16.5 1.4C17 2.6 16.7 4 15.6 4.7C15.6 6.1 14.7 7.3 13.1 7.6C10 8.2 4 6.6 0 4.6C-3 3.7 -5 3.7 -7 3.7Z';
  function pfade(offen = 0, zu = false) {
    if (zu) return { flaeche: FAUST };
    let d = 'M-7 -3.7C-3 -3.8 -1 -4.8 2 -6C6 -7.4 10 -7 13.6 -6.6L15.4 0L12.4 6.6C8 7.4 3 6.2 0 4.6C-3 3.7 -5 3.7 -7 3.7Z';
    const o = Math.max(0, Math.min(1.5, offen)), e = Math.min(1, o), w = Math.max(0, o - 1);
    FI.forEach(([x, y, len, a, b], k) => {
      const s = w * (k - 1.35) * .16;
      d += finger(x, y, len, a.map((v, m) => mix(v, b[m], e) + s), k === 3 ? [2, 2.15, 1.9, 1.7, 1.4] : [2.2, 2.45, 2.15, 2, 1.65]);
    });
    const s = w * .3;
    d += daumen([4.7, 4.1, 3.6, 2.4, 2.2], [mix(-.62, -.72, e), mix(-.42, -.62, e) - s, mix(-.16, -.54, e) - s, mix(-.2, -.74, e) - s, mix(-.34, -1.02, e) - s], [2.9, 4.25, 3.3, 2.45, 2.1, 1.95, 1.65]);
    return { flaeche: d };
  }
  const V = { x: 0, y: 0, winkel: 0, laenge: 27, offen: 0, zu: false, spiegel: false, farbe: '#1a1430' };
  function svg(o) {
    const q = { ...V, ...o }, p = pfade(q.offen, q.zu), k = q.laenge / L;
    return `<g transform="translate(${z(q.x)} ${z(q.y)}) rotate(${z(q.winkel)}) scale(${+k.toFixed(4)} ${+(q.spiegel ? -k : k).toFixed(4)})"><path d="${p.flaeche}" fill="${q.farbe}"/></g>`;
  }
  function canvas(c, o) {
    const q = { ...V, ...o }, p = pfade(q.offen, q.zu), k = q.laenge / L;
    c.save(); c.translate(q.x, q.y); c.rotate(q.winkel * Math.PI / 180); c.scale(k, q.spiegel ? -k : k);
    c.fillStyle = q.farbe; c.fill(new Path2D(p.flaeche));
    c.restore();
  }
  return { L, pfade, svg, canvas };
})();