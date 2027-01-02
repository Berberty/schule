export const QUELLE = { FM: 'Saturn V Flight Manual SA-507 (NASA, 1969)', NR: 'Saturn V News Reference (NASA und Hersteller, 1968)', F1: 'F-1 Engine Data, R-3896-1 (Rocketdyne, 1967)', J2: 'J-2 Engine Data, R-3825-1 (Rocketdyne)', IU: 'Instrument Unit Technical Manual (IBM)', LM: 'Apollo Lunar Module News Reference (Grumman, 1968)', CSM: 'Apollo Spacecraft News Reference (North American, 1968)' };
export const ECHT = B => `<ul>
<li><b>Wie viele Teile?</b> Die echte Rakete bestand aus mehr als drei Millionen Teilen. Hier sind es ${B.stueck} Stück in ${B.sorten} Sorten. Nieten, Kabel und Kleinteile fehlen oder sitzen fest am größeren Teil.</li>
<li><b>Was stimmt genau?</b> Aufbau, Namen und die großen Maße stammen aus den Handbüchern der NASA und der Hersteller. Dasselbe gilt für fast alle Massen, auch für die einzelnen Teile des Triebwerks F-1.</li>
<li><b>Was ist geschätzt?</b> Die Handbücher lagen als Text vor, nicht als Werkzeichnung. Die Form der kleinen Teile haben wir deshalb nach der Beschreibung selbst gebaut. Auch Wandstärken, Schraubenzahlen und genaue Plätze sind oft geschätzt.</li>
<li><b>Werkstoffe:</b> Bei vielen Teilen nennt das Handbuch keinen. Im Datenblatt steht dann „nicht aus dem Original“.</li>
<li><b>Reihenfolge:</b> Sie ist so gewählt, dass beim Zerlegen nichts aneinanderstößt. In der Fabrik wurde anders gebaut: Dort war vieles verschweißt und ließ sich nicht mehr trennen.</li>
<li><b>Größe:</b> Alle Teile haben dasselbe Maßverhältnis. Nur bei „Alles zerlegen“ rücken sie weit auseinander, damit man sie sieht.</li>
</ul><h3>Gelesene Quellen</h3><ul>${Object.values(QUELLE).map(q => `<li>${q}</li>`).join('')}</ul><p>Modell, Zeichnungen und Texte sind selbst gemacht.</p>`;
