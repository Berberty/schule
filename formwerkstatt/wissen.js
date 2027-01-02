// Was jedes Teil am Auto tut, für Laien und Experten, und welche Werkbank dazu gehört
import { bau as bremse } from './w-bremse.js';
import { bau as motor } from './w-motor.js';
import { bau as federbein } from './w-federbein.js';
import { bau as rad } from './w-rad.js';
import { bau as getriebe } from './w-getriebe.js';
import { bau as welle } from './w-welle.js';
import { bau as lenkung } from './w-lenkung.js';
import { bau as licht } from './w-licht.js';
import { bau as gurt } from './w-gurt.js';
export const BANK_BAU = { bremse, motor, federbein, rad, getriebe, welle, lenkung, licht, gurt };
// Gruppe im Auto → Werkbank
export const BANK = { bremsen: 'bremse', motor: 'motor', federung: 'federbein', raeder: 'rad', getriebe: 'getriebe', wellenvorn: 'welle', lenkung: 'lenkung', gurte: 'gurt' };
// Werkbank zu einem Teil: über die Baugruppe, beim Scheinwerfer über den Namen
export const bankZu = t => BANK[t.g] || (/cheinwerfer/.test(t.name) ? 'licht' : undefined);
export const KLEIN = ['raeder', 'bremsen', 'federung', 'wellenvorn', 'knautsch'];      // gibt es mehrfach, je Ecke einzeln
export const GRUPPE = {
  motor: ['Motor', 'Er verbrennt Benzin und macht daraus eine Drehung.'], getriebe: ['Getriebe', 'Es übersetzt: Beim Anfahren viel Kraft, bei schneller Fahrt viel Tempo.'], raeder: ['Rad', 'Vier Flächen, so groß wie Postkarten, halten das Auto auf der Straße.'], bremsen: ['Bremse', 'Sie klemmt eine Scheibe ein, die sich mit dem Rad dreht. Aus Bewegung wird Hitze.'], federung: ['Federbein', 'Die Feder fängt Stöße ab, der Dämpfer bremst das Nachschwingen.'], lenkung: ['Lenkung', 'Eine Zahnstange schiebt die Vorderräder nach links oder rechts.'], gurte: ['Sitze und Gurte', 'Der Gurt fängt dich beim Aufprall ab, der Sitz stützt Rücken und Kopf.'], kuehler: ['Kühler', 'Der Fahrtwind nimmt dem Kühlwasser die Hitze des Motors ab.'], bordnetz: ['Batterie', 'Sie startet den Motor. Danach lädt die Lichtmaschine sie wieder auf.'], innen: ['Cockpit', 'Anzeigen, Handbremse und Pedale: alles, was man beim Fahren sieht und bedient.'], knautsch: ['Knautschzone', 'Diese Träger falten sich beim Aufprall und fangen so die Wucht ab.'], zelle: ['Fahrgastzelle', 'Ein steifer Käfig aus festem Stahl. Er soll sich beim Aufprall nicht verformen.'], wellenvorn: ['Antriebswelle', 'Sie dreht das Rad, auch wenn es gelenkt wird und federt.'], tank: ['Tank', 'Er sitzt geschützt vor der Hinterachse. Eine Pumpe drückt das Benzin nach vorn.'], kat: ['Katalysator', 'Er macht aus giftigen Abgasen Stickstoff, Wasser und Kohlendioxid.'], auspuff: ['Auspuff', 'Er leitet die Abgase nach hinten und dämpft den Lärm.'] };
export const wissen = (t, experte) => experte ? '' : t.g ? GRUPPE[t.g][1] : '';
