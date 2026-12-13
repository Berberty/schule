/* Bauaufträge Mathematik 5: je Station drei Bauabschnitte (Grundwissen, leicht, schwerer) mit je fünf Vorlagen. Selbst geschrieben, Zahlen wechseln. */
const AUFG5 = (() => {
  const { r, rz, pk, mische, de, eu, kl, fs, X, tab, ks, Z, W, JN } = AH;
  const gz = n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const lxy = ['<i>x</i> =', '<i>y</i> ='], E = ['Ergebnis ='];
  const rom = n => { const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, z] of t) while (n >= v) { s += z; n -= v; } return s; };
  const rund = (n, s) => Math.round(n / s) * s;
  const st = [];

  /* ---------- 1 Große Zahlen ---------- */
  st.push([[
    () => { const n = r(1000, 9999); return Z(`Wie viele Hunderter stecken in ${gz(n)} (ganze Hunderter)?`, Math.floor(n / 100), `${gz(n)} = ${Math.floor(n / 100)} H + ${n % 100}`, { lab: ['Hunderter ='] }); },
    () => { const a = r(100, 899) * 10; return Z(`Welche Zahl folgt auf ${gz(a - 1)}?`, a, `${gz(a)}`, { lab: E }); },
    () => { const t = r(2, 9), h = r(1, 9), e = r(1, 9); return Z(`Schreibe als Zahl: ${t} Tausender, ${h} Hunderter und ${e} Einer.`, t * 1000 + h * 100 + e, `${gz(t * 1000 + h * 100 + e)} (die Zehner sind 0)`, { lab: ['Zahl ='] }); },
    () => { const a = r(1000, 9000), b = a + pk([1, 10, 100]); return W(`Welche Zahl ist größer?`, gz(b), [gz(a)], `${gz(b)} &gt; ${gz(a)}`); },
    () => Z('Wie viele Tausender ergeben eine Million?', 1000, '1000 · 1000 = 1 000 000', { lab: ['Anzahl ='] })
  ], [
    () => { const m = r(2, 9), t = r(100, 999); return Z(`Schreibe als Zahl: ${m} Millionen ${t} Tausend.`, m * 1e6 + t * 1000, `${gz(m * 1e6 + t * 1000)}`, { lab: ['Zahl ='] }); },
    () => { const n = r(10, 99) * 1e6 + r(100, 999) * 1e3; return Z(`Welche Ziffer steht in ${gz(n)} an der Stelle der Hunderttausender?`, Math.floor(n / 1e5) % 10, `${gz(n)}: Hunderttausender-Ziffer ${Math.floor(n / 1e5) % 10}`, { lab: ['Ziffer ='] }); },
    () => { const n = pk([4, 9, 14, 19, 24, 40, 90, 44, 99, 400, 900, 1999, 2024, 1492, 66, 37]); return Z(`Welche Zahl ist ${rom(n)}?`, n, `${rom(n)} = ${n}`, { lab: ['Zahl ='] }); },
    () => { const n = pk([12, 27, 48, 64, 79, 115, 340, 1500]); return W(`Wie schreibt man ${n} mit römischen Zahlzeichen?`, rom(n), [rom(n + 1), rom(n + 10), rom(n - 1)], `${n} = ${rom(n)}`); },
    () => W('Wie heißt die Zahl mit einer 1 und neun Nullen?', 'eine Milliarde', ['eine Million', 'eine Billion', 'hundert Millionen'], '1 000 000 000 = 1 Milliarde')
  ], [
    () => { const a = r(2, 9), b = r(2, 9); return Z(`${a} Milliarden + ${b} Millionen. Wie viele Millionen sind das zusammen?`, a * 1000 + b, `${a} Mrd. = ${a * 1000} Mio., dazu ${b} Mio.`, { lab: ['Millionen ='] }); },
    () => { const n = pk([3, 4, 5]); return Z(`Wie viele Zahlen mit genau ${n} Stellen gibt es?`, 9 * 10 ** (n - 1), `von ${gz(10 ** (n - 1))} bis ${gz(10 ** n - 1)}: ${gz(9 * 10 ** (n - 1))}`, { lab: ['Anzahl ='] }); },
    () => { const d = mische([r(1, 9), r(0, 9), r(0, 9), r(0, 9)]).filter((v, i, a) => true); const ds = [...new Set([r(1, 9), r(1, 9), r(1, 9), r(1, 9)])]; while (ds.length < 4) { const v = r(1, 9); if (!ds.includes(v)) ds.push(v); } const max = +ds.slice().sort((a, b) => b - a).join(''); return Z(`Bilde aus den Ziffern ${ds.join(', ')} (jede genau einmal) die größte Zahl.`, max, `Große Ziffern nach vorne: ${gz(max)}`, { lab: ['Zahl ='] }); },
    () => { const n = pk([3999, 1888, 2444, 949, 3494]); return Z(`Welche Zahl ist ${rom(n)}?`, n, `${rom(n)} = ${gz(n)}`, { lab: ['Zahl ='] }); },
    () => JN('Gibt es eine größte natürliche Zahl?', false, 'Zu jeder Zahl kann man 1 addieren und erhält eine größere.')
  ]]);

  /* ---------- 2 Zahlenstrahl und Runden ---------- */
  st.push([[
    () => { const n = r(11, 99); return Z(`Runde ${n} auf Zehner.`, rund(n, 10), `${n} ≈ ${rund(n, 10)}`, { lab: E }); },
    () => { const n = r(101, 999); return Z(`Runde ${n} auf Hunderter.`, rund(n, 100), `${n} ≈ ${rund(n, 100)}`, { lab: E }); },
    () => { const s = pk([2, 5, 10, 20, 50]), k = r(2, 9); return Z(`Ein Zahlenstrahl ist so eingeteilt, dass 10 Teilstriche ${s * 10} ausmachen. Wie viel ist ein Teilstrich?`, s, `${fs(s * 10, 10)} = ${s}`, { lab: E }); },
    () => { const a = r(1, 9) * 10, b = a + 10, n = a + r(1, 9); return W(`Auf welchen Zehner rundest du ${n}?`, n - a < 5 ? String(a) : String(b), [n - a < 5 ? String(b) : String(a)], n - a === 5 ? 'Bei 5 wird aufgerundet.' : `Abstand ${Math.min(n - a, b - n)}`); },
    () => { const s = pk([10, 100]), a = r(1, 8) * s * 10; return Z(`Welche Zahl liegt in der Mitte zwischen ${gz(a)} und ${gz(a + 2 * s)}?`, a + s, `${gz(a + s)}`, { lab: E }); }
  ], [
    () => { const n = r(100, 999) * 1000 + r(0, 999); return Z(`Runde ${gz(n)} auf Tausender.`, rund(n, 1000), `${gz(n)} ≈ ${gz(rund(n, 1000))}`, { lab: E }); },
    () => { const n = r(10, 99) * 100000 + r(0, 99999); return Z(`Runde ${gz(n)} auf Hunderttausender.`, rund(n, 1e5), `${gz(n)} ≈ ${gz(rund(n, 1e5))}`, { lab: E }); },
    () => { const s = pk([25, 50, 200, 500]), k = r(2, 8), a = 0; return Z(`Auf einem Zahlenstrahl ist ein Teilstrich ${s}. Welche Zahl steht beim ${k}. Teilstrich nach 0?`, s * k, `${k} · ${s} = ${s * k}`, { lab: E }); },
    () => { const n = r(1, 9) * 1000 + 500 + r(0, 49); return Z(`Runde ${gz(n)} auf Tausender.`, rund(n, 1000), `Hunderterziffer 5: aufrunden auf ${gz(rund(n, 1000))}`, { lab: E }); },
    () => W('Wann ist Runden sinnvoll?', 'bei der Einwohnerzahl einer Stadt in einer Zeitung', ['bei einer Telefonnummer', 'bei einer Kontonummer', 'beim Geldwechsel an der Kasse'], 'Ungefähre Angaben genügen, wenn es um die Größenordnung geht.')
  ], [
    () => { const g = rund(r(20, 90) * 100, 100); return Z(`Eine Zahl wurde auf Hunderter gerundet und ergibt ${gz(g)}. Welches ist die kleinste mögliche Zahl?`, g - 50, `Ab ${gz(g - 50)} wird auf ${gz(g)} aufgerundet.`, { lab: E }); },
    () => { const g = rund(r(20, 90) * 100, 100); return Z(`Eine Zahl wurde auf Hunderter gerundet und ergibt ${gz(g)}. Welches ist die größte mögliche ganze Zahl?`, g + 49, `${gz(g + 50)} würde schon auf ${gz(g + 100)} gerundet.`, { lab: E }); },
    () => { const n = r(1, 9) * 1e6 + r(995000, 999999) - 1e6 + 1e6 * 0; const m = r(2, 8) * 1e6 - r(1, 4000); return Z(`Runde ${gz(m)} auf Tausender.`, rund(m, 1000), `${gz(m)} ≈ ${gz(rund(m, 1000))}`, { lab: E }); },
    () => { const s = pk([4, 5, 8]), a = r(1, 5) * 100; return Z(`Zwischen ${a} und ${a + 100} liegen ${s} gleich große Abschnitte. Welche Zahl steht am ersten Teilstrich nach ${a}?`, a + 100 / s, `${fs(100, s)} = ${de(100 / s)}, also ${de(a + 100 / s)}`, { lab: E }); },
    () => { const a = r(30, 70) * 1000 + r(0, 999), b = r(10, 29) * 1000 + r(0, 999); return Z(`Überschlage ${gz(a)} + ${gz(b)}, indem du beide Zahlen auf Tausender rundest.`, rund(a, 1000) + rund(b, 1000), `${gz(rund(a, 1000))} + ${gz(rund(b, 1000))} = ${gz(rund(a, 1000) + rund(b, 1000))}`, { lab: ['Überschlag ='] }); }
  ]]);

  /* ---------- 3 Unter null ---------- */
  st.push([[
    () => { const a = r(1, 9), b = r(1, 9); return W('Welche Temperatur ist kälter?', `−${a + b} °C`, [`−${a} °C`, `${b} °C`], 'Je weiter unter null, desto kälter.'); },
    () => { const a = r(1, 15); return Z(`Das Thermometer zeigt ${a} °C. Es wird ${a + r(1, 8)} Grad kälter. Wie viel Grad zeigt es dann?`, 0, 'Platzhalter', { lab: ['°C'] }); },
    () => { const n = rz(-9, 9); return Z(`Welcher Zahl gegenüber liegt ${de(n)} auf der Zahlengeraden (gleicher Abstand zu 0)?`, -n, `${de(-n)} (Gegenzahl)`, { lab: E }); },
    () => { const a = r(1, 9), b = r(1, 9); return Z(`Wie viele Schritte sind es auf der Zahlengeraden von −${a} bis ${b}?`, a + b, `${a} bis zur 0, dann ${b}: ${a + b}`, { lab: ['Schritte ='] }); },
    () => W('Ein Kontostand von −30 € bedeutet …', '… 30 € Schulden.', ['… 30 € Guthaben.', '… 0 €.'], 'Negative Zahlen stehen für Schulden.')
  ], [
    () => { const n = rz(-20, 20); return Z(`Bestimme den Betrag |${de(n)}|.`, Math.abs(n), `Abstand von 0: ${Math.abs(n)}`, { lab: E }); },
    () => { const a = -r(1, 15), b = a - r(1, 9); return W(`Welche Zahl ist kleiner: ${de(a)} oder ${de(b)}?`, de(b), [de(a)], 'Die kleinere Zahl liegt weiter links.'); },
    () => { const z = mische([-r(1, 9), r(1, 9), 0, -r(10, 20)]); return Z(`Welche Zahl ist die kleinste: ${z.map(de).join('; ')}?`, Math.min(...z), `${de(Math.min(...z))}`, { lab: E }); },
    () => { const a = -r(2, 8), d = r(3, 12); return Z(`Morgens ist es ${de(a)} °C, mittags ${d} Grad wärmer. Temperatur mittags?`, a + d, `${de(a)} + ${d} = ${de(a + d)}`, { u: '°C' }); },
    () => { const a = r(1, 9), b = -r(1, 9); return Z(`Wie groß ist der Unterschied zwischen ${a} °C und ${de(b)} °C?`, a - b, `${a} + ${-b} = ${a - b}`, { u: 'K', lab: ['Unterschied ='] }); }
  ], [
    () => { const n = -r(2, 9); return Z(`Welche ganze Zahl liegt genau in der Mitte zwischen ${de(n)} und ${de(-n)}?`, 0, 'Gegenzahlen: Die Mitte ist 0.', { lab: E }); },
    () => { const a = -r(2, 10), b = a + 2 * r(1, 6); return Z(`Welche Zahl liegt genau in der Mitte zwischen ${de(a)} und ${de(b)}?`, (a + b) / 2, `${de(a)} + ${fs(b - a, 2)} = ${de((a + b) / 2)}`, { lab: E }); },
    () => { const n = r(2, 9); return Z(`Wie viele ganze Zahlen haben einen Betrag kleiner als ${n}?`, 2 * n - 1, `von ${de(-(n - 1))} bis ${n - 1}: ${2 * n - 1}`, { lab: ['Anzahl ='] }); },
    () => { const h = r(1, 9) * 100, t = r(1, 9) * 10; return Z(`Ein Taucher ist ${t} m unter dem Meeresspiegel, ein Flugzeug ${h} m darüber. Höhenunterschied?`, h + t, `${h} + ${t} = ${h + t}`, { u: 'm' }); },
    () => JN('Ist −1 größer als −100?', true, '−1 liegt weiter rechts auf der Zahlengeraden.')
  ]]);
  st[2][0][1] = () => { const a = r(1, 9), d = a + r(1, 8); return Z(`Das Thermometer zeigt ${a} °C. Es wird ${d} Grad kälter. Wie viel Grad zeigt es dann?`, a - d, `${a} − ${d} = ${de(a - d)}`, { u: '°C' }); };

  /* ---------- 4 Plus und minus mit ganzen Zahlen ---------- */
  st.push([[
    () => { const a = rz(-9, 9), b = r(1, 9); return Z(`Du stehst auf der Zahlengeraden bei ${de(a)} und gehst ${b} nach rechts. Wo bist du?`, a + b, `${de(a)} + ${b} = ${de(a + b)}`, { lab: E }); },
    () => { const a = rz(-9, 9), b = r(1, 9); return Z(`Du stehst bei ${de(a)} und gehst ${b} nach links. Wo bist du?`, a - b, `${de(a)} − ${b} = ${de(a - b)}`, { lab: E }); },
    () => { const a = r(10, 99), b = r(10, 99); return Z(`Berechne ${a} + ${b}.`, a + b, `${a + b}`, { lab: E }); },
    () => { const a = r(50, 99), b = r(10, 49); return Z(`Berechne ${a} − ${b}.`, a - b, `${a - b}`, { lab: E }); },
    () => { const g = r(2, 9), s = r(2, 9); return Z(`${g} gelbe Chips (je +1) und ${s} rote Chips (je −1). Welchen Wert haben alle zusammen?`, g - s, `${g} − ${s} = ${de(g - s)}`, { lab: E }); }
  ], [
    () => { const a = rz(-20, 20), b = rz(-20, 20); return Z(`Berechne ${de(a)} + ${kl(b)}.`, a + b, `${de(a + b)}`, { lab: E }); },
    () => { const a = rz(-20, 20), b = rz(-20, 20); return Z(`Berechne ${de(a)} − ${kl(b)}.`, a - b, `${de(a)} ${b < 0 ? '+ ' + (-b) : '− ' + b} = ${de(a - b)}`, { lab: E }); },
    () => { const k = r(2, 9), s = r(2, 9); return Z(`Auf dem Konto sind ${k} €. Jemand erlässt dir ${s} € Schulden. Wie hoch ist der neue Kontostand?`, k + s, `${k} − (−${s}) = ${k + s}`, { u: '€' }); },
    () => { const a = -r(10, 50), b = r(5, 30); return Z(`Kontostand ${de(a)} €. Es werden ${b} € eingezahlt. Neuer Stand?`, a + b, `${de(a)} + ${b} = ${de(a + b)}`, { u: '€' }); },
    () => W('Eine negative Zahl subtrahieren ist dasselbe wie …', '… die Gegenzahl addieren.', ['… dieselbe Zahl addieren.', '… mit −1 multiplizieren.', '… 0 rechnen.'], 'a − (−b) = a + b.')
  ], [
    () => { const a = rz(-30, 30), b = rz(-30, 30), c = rz(-30, 30); return Z(`Berechne ${de(a)} + ${kl(b)} − ${kl(c)}.`, a + b - c, `${de(a + b)} − ${kl(c)} = ${de(a + b - c)}`, { lab: E }); },
    () => { const a = rz(-20, 20), c = a + rz(-15, 15); return Z(`Welche Zahl musst du zu ${de(a)} addieren, um ${de(c)} zu erhalten?`, c - a, `${de(c)} − ${kl(a)} = ${de(c - a)}`, { lab: E }); },
    () => { const z = [rz(-15, 15), rz(-15, 15), rz(-15, 15), rz(-15, 15)]; return Z(`Berechne ${de(z[0])} + ${kl(z[1])} + ${kl(z[2])} + ${kl(z[3])}.`, z.reduce((a, b) => a + b), `${de(z.reduce((a, b) => a + b))}`, { lab: E }); },
    () => { const t = [-r(1, 6), r(1, 6), -r(1, 6)]; return Z(`Temperaturen ${t.map(v => de(v) + ' °C').join(', ')}. Wie groß ist der Unterschied zwischen höchster und tiefster?`, Math.max(...t) - Math.min(...t), `${de(Math.max(...t))} − ${kl(Math.min(...t))} = ${Math.max(...t) - Math.min(...t)}`, { u: 'K', lab: ['Unterschied ='] }); },
    () => { const a = r(2, 9); return Z(`Berechne ${de(-a)} − ${kl(-a)}.`, 0, `${de(-a)} + ${a} = 0`, { lab: E }); }
  ]]);

  /* ---------- 5 Geschickt rechnen und Gleichungen ---------- */
  st.push([[
    () => { const a = r(11, 89); return Z(`Welche Zahl ergänzt ${a} zu 100?`, 100 - a, `${a} + ${100 - a} = 100`, { lab: E }); },
    () => { const a = r(100, 899), b = r(100, 899); return Z(`Überschlage ${a} + ${b} mit Hundertern.`, rund(a, 100) + rund(b, 100), `${rund(a, 100)} + ${rund(b, 100)} = ${rund(a, 100) + rund(b, 100)}`, { lab: ['Überschlag ='] }); },
    () => { const a = r(100, 999), b = r(100, 999); return Z(`Berechne ${a} + ${b}.`, a + b, `${a + b}`, { lab: E }); },
    () => { const x = r(5, 50), a = r(10, 90); return Z(`Welche Zahl gehört in die Lücke: □ + ${a} = ${a + x}?`, x, `${a + x} − ${a} = ${x}`, { lab: ['□ ='] }); },
    () => { const x = r(5, 50), a = r(10, 90); return Z(`Welche Zahl gehört in die Lücke: □ − ${a} = ${x}?`, a + x, `${x} + ${a} = ${a + x}`, { lab: ['□ ='] }); }
  ], [
    () => { const a = r(11, 49), b = r(10, 90), c = 100 - a; return Z(`Rechne geschickt: ${a} + ${b} + ${c}.`, a + b + c, `${a} + ${c} = 100, dazu ${b}: ${100 + b}`, { lab: E }); },
    () => { const g = r(40, 90), a = r(5, 20), b = r(5, 20); return Z(`Du hast ${g} €, gibst erst ${a} € und dann ${b} € aus. Wie viel bleibt?`, g - a - b, `${g} − (${a} + ${b}) = ${g - a - b}`, { u: '€' }); },
    () => { const a = r(100, 300), b = r(20, 90); return W(`Welcher Term hat denselben Wert wie ${a} − ${b} − ${b}?`, `${a} − ${2 * b}`, [`${a} − ${b} + ${b}`, `${a} − 0`, `${a} + ${2 * b}`], `Zweimal ${b} abziehen heißt ${2 * b} abziehen.`); },
    () => { const x = r(2, 30), a = r(2, 9); return Z(`Löse ${X} + ${a} = ${x + a}.`, x, `${X} = ${x + a} − ${a} = ${x}`, { lab: ['<i>x</i> ='] }); },
    () => { const x = r(2, 30), a = r(2, 30); return Z(`Löse ${x + a} − ${X} = ${a}.`, x, `${X} = ${x + a} − ${a} = ${x}`, { lab: ['<i>x</i> ='] }); }
  ], [
    () => { const a = r(101, 999), b = r(101, 999), c = r(1, 299); return Z(`Berechne ${a} + ${b} − ${c}.`, a + b - c, `${a + b} − ${c} = ${a + b - c}`, { lab: E }); },
    () => { const a = r(1000, 4999), b = r(100, 999); return Z(`Berechne ${gz(a)} − ${b}.`, a - b, `${gz(a - b)}`, { lab: E }); },
    () => { const a = r(2, 9) * 10 + 9, b = r(10, 60); return Z(`Rechne geschickt: ${b} + ${a}.`, a + b, `${b} + ${a + 1} − 1 = ${a + b}`, { lab: E }); },
    () => { const x = r(10, 60), a = r(5, 30), b = r(5, 30); return Z(`Ich denke mir eine Zahl, addiere ${a} und subtrahiere ${b}. Ich erhalte ${x + a - b}. Welche Zahl?`, x, `${x + a - b} + ${b} − ${a} = ${x}`, { lab: ['Zahl ='] }); },
    () => { const a = r(12, 48), b = r(12, 48), c = r(12, 48); return Z(`Ein Bus fährt mit ${a} Fahrgästen los. Es steigen ${b} zu und ${Math.min(c, a + b)} aus. Wie viele sitzen jetzt im Bus?`, a + b - Math.min(c, a + b), `${a} + ${b} − ${Math.min(c, a + b)} = ${a + b - Math.min(c, a + b)}`, { lab: ['Fahrgäste ='] }); }
  ]]);

  /* ---------- 6 Koordinatensystem ---------- */
  st.push([[
    () => { const px = r(1, 4), py = r(1, 4); return Z(`Welche Koordinaten hat der Punkt P?${ks({ p: [[px, py, 'P']] })}`, [px, py], `P(${px} | ${py})`, { lab: lxy }); },
    () => W('Ein Punkt hat die x-Koordinate −3. In welche Richtung geht es vom Ursprung aus?', '3 nach links', ['3 nach rechts', '3 nach oben', '3 nach unten'], 'Negative x-Werte liegen links der y-Achse.'),
    () => W('Was gibt die erste Koordinate eines Punktes an?', 'wie weit es nach rechts oder links geht', ['wie weit es nach oben geht', 'den Abstand zum Ursprung', 'die Fläche'], '(x | y): erst x, dann y.'),
    () => { const y = r(1, 4); return Z(`Ein Punkt liegt auf der y-Achse, ${y} Einheiten über dem Ursprung. Gib seine Koordinaten an.`, [0, y], `(0 | ${y})`, { lab: lxy }); },
    () => W('Was bedeutet [AB]?', 'die Strecke von A nach B', ['die Gerade durch A und B', 'die Halbgerade ab A', 'den Abstand von A und B'], 'Eckige Klammern: Strecke mit beiden Endpunkten.')
  ], [
    () => { const px = rz(-4, 4), py = rz(-4, 4); return Z(`Welche Koordinaten hat der Punkt Q?${ks({ p: [[px, py, 'Q']] })}`, [px, py], `Q(${de(px)} | ${de(py)})`, { lab: lxy }); },
    () => { const px = rz(-4, 4), py = rz(-4, 4); const q = px < 0 ? (py > 0 ? 'II' : 'III') : (py > 0 ? 'I' : 'IV'); return W(`In welchem Quadranten liegt P(${de(px)} | ${de(py)})?`, q, ['I', 'II', 'III', 'IV'].filter(v => v !== q), 'Gegen den Uhrzeigersinn: I rechts oben, II links oben, III links unten, IV rechts unten.'); },
    () => { const x = rz(-4, 4), y = rz(-4, 4), dx = rz(-3, 3), dy = rz(-3, 3); return Z(`Von P(${de(x)} | ${de(y)}) geht es ${Math.abs(dx)} nach ${dx > 0 ? 'rechts' : 'links'} und ${Math.abs(dy)} nach ${dy > 0 ? 'oben' : 'unten'}. Wo landest du?`, [x + dx, y + dy], `(${de(x + dx)} | ${de(y + dy)})`, { lab: lxy }); },
    () => W('Was bedeutet AB (ohne Klammern)?', 'die Gerade durch A und B', ['die Strecke von A nach B', 'die Länge von A nach B', 'den Punkt zwischen A und B'], 'Ohne Klammern: Gerade.'),
    () => { const x = rz(-4, 4), y = rz(-4, 4); return Z(`Spiegle P(${de(x)} | ${de(y)}) an der y-Achse.`, [-x, y], `Das Vorzeichen von x ändert sich: (${de(-x)} | ${de(y)})`, { lab: lxy }); }
  ], [
    () => { const x = r(1, 4), y = r(1, 4); return Z(`A(0 | 0), B(${x} | 0), C(${x} | ${y}). Wo liegt D, damit ABCD ein Rechteck ist?`, [0, y], `D(0 | ${y})`, { lab: lxy }); },
    () => { const x1 = rz(-4, 0), x2 = r(1, 4), y = rz(-3, 3); return Z(`Wie lang ist die Strecke von A(${de(x1)} | ${de(y)}) nach B(${x2} | ${de(y)}) (in Kästchen)?`, x2 - x1, `${x2} − ${kl(x1)} = ${x2 - x1}`, { lab: ['Länge ='] }); },
    () => { const x1 = rz(-4, 4), x2 = rz(-4, 4), y1 = rz(-4, 4); const y2 = y1; const mx = (x1 + x2) / 2; return Z(`Mittelpunkt von A(${de(x1)} | ${de(y1)}) und B(${de(x2)} | ${de(y2)})?`, [mx, y1], `(${de(mx)} | ${de(y1)})`, { lab: lxy }); },
    () => { const x = rz(-4, 4), y = rz(-4, 4); return Z(`Spiegle P(${de(x)} | ${de(y)}) am Ursprung.`, [-x, -y], `Beide Vorzeichen ändern sich: (${de(-x)} | ${de(-y)})`, { lab: lxy }); },
    () => { const a = r(2, 4); return Z(`Ein Quadrat hat die Ecken (0 | 0), (${a} | 0) und (${a} | ${a}). Wie viele Kästchen umfasst es?`, a * a, `${a} · ${a} = ${a * a}`, { lab: ['Kästchen ='] }); }
  ]]);

  /* ---------- 7 Abstand, Lot und Kreis ---------- */
  st.push([[
    () => W('Wie viel Grad hat ein rechter Winkel?', '90°', ['45°', '180°', '100°'], 'Senkrechte Geraden bilden 90°.'),
    () => { const d = r(2, 9); return Z(`Ein Kreis hat den Radius ${d} cm. Wie groß ist sein Durchmesser?`, 2 * d, `2 · ${d} = ${2 * d}`, { u: 'cm' }); },
    () => { const d = 2 * r(2, 9); return Z(`Ein Kreis hat den Durchmesser ${d} cm. Wie groß ist sein Radius?`, d / 2, `${fs(d, 2)} = ${d / 2}`, { u: 'cm' }); },
    () => W('Zwei Geraden, die sich nie schneiden, heißen …', 'parallel', ['senkrecht', 'gleich lang', 'gekreuzt'], 'Parallele Geraden haben überall denselben Abstand.'),
    () => W('Mit welchem Werkzeug zeichnet man einen Kreis?', 'Zirkel', ['Geodreieck', 'Lineal', 'Winkelmesser'], 'Der Zirkel hält den Radius fest.')
  ], [
    () => { const s = r(2, 6); return W(`Ein Rasensprenger erreicht alles, was höchstens ${s} m entfernt ist. Welche Form hat die bewässerte Fläche?`, 'eine Kreisfläche', ['ein Quadrat', 'eine Strecke', 'ein Rechteck'], `Alle Punkte mit Abstand ≤ ${s} m: Kreis mit Radius ${s} m.`); },
    () => { const y = r(1, 5); return Z(`Wie groß ist der Abstand von P(3 | ${y}) zur x-Achse (in Kästchen)?`, y, 'Das Lot auf die x-Achse ist senkrecht nach unten.', { lab: ['Abstand ='] }); },
    () => { const x = rz(-5, 5); return Z(`Wie groß ist der Abstand von P(${de(x)} | 2) zur y-Achse (in Kästchen)?`, Math.abs(x), `|${de(x)}| = ${Math.abs(x)}`, { lab: ['Abstand ='] }); },
    () => { const r0 = r(2, 6), d = r(1, 9); return W(`Ein Kreis hat den Radius ${r0} cm. Ein Punkt ist ${d} cm vom Mittelpunkt entfernt. Wo liegt er?`, d < r0 ? 'innerhalb des Kreises' : d === r0 ? 'auf der Kreislinie' : 'außerhalb des Kreises', ['innerhalb des Kreises', 'auf der Kreislinie', 'außerhalb des Kreises'].filter(t => t !== (d < r0 ? 'innerhalb des Kreises' : d === r0 ? 'auf der Kreislinie' : 'außerhalb des Kreises')), `${d} cm ${d < r0 ? '&lt;' : d === r0 ? '=' : '&gt;'} ${r0} cm`); },
    () => W('Was ist der Abstand eines Punktes von einer Geraden?', 'die Länge des Lotes vom Punkt auf die Gerade', ['die längste Verbindung', 'irgendeine Verbindung', 'der Abstand zum Nullpunkt'], 'Die kürzeste Verbindung steht senkrecht.')
  ], [
    () => { const r0 = r(2, 6), d = r(1, 9); const t = d < r0 ? 'zwei' : d === r0 ? 'einen' : 'keinen'; return W(`Eine Gerade hat vom Mittelpunkt eines Kreises (Radius ${r0} cm) den Abstand ${d} cm. Wie viele Punkte hat sie mit dem Kreis gemeinsam?`, t, ['zwei', 'einen', 'keinen'].filter(v => v !== t), `${d} ${d < r0 ? '&lt;' : d === r0 ? '=' : '&gt;'} ${r0}`); },
    () => { const a = r(2, 5), b = r(1, 4); return Z(`Zwei parallele Geraden: <i>y</i> = ${a} und <i>y</i> = ${de(-b)}. Wie groß ist ihr Abstand?`, a + b, `${a} − ${kl(-b)} = ${a + b}`, { lab: ['Abstand ='] }); },
    () => { const r1 = r(2, 5), r2 = r(1, 4); return Z(`Zwei Kreise mit den Radien ${r1} cm und ${r2} cm berühren sich von außen. Wie weit sind ihre Mittelpunkte voneinander entfernt?`, r1 + r2, `${r1} + ${r2} = ${r1 + r2}`, { u: 'cm' }); },
    () => W('Eine Gerade, die einen Kreis in genau einem Punkt berührt, heißt …', 'Tangente', ['Sekante', 'Passante', 'Radius'], 'Sekante: zwei Punkte, Passante: keiner.'),
    () => JN('Steht die Tangente an einen Kreis senkrecht auf dem Radius zum Berührpunkt?', true, 'Der Radius ist das Lot vom Mittelpunkt auf die Tangente.')
  ]]);

  /* ---------- 8 Winkel ---------- */
  const wa = w => w < 90 ? 'spitzer Winkel' : w === 90 ? 'rechter Winkel' : w < 180 ? 'stumpfer Winkel' : w === 180 ? 'gestreckter Winkel' : w < 360 ? 'überstumpfer Winkel' : 'Vollwinkel';
  const WA = ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'überstumpfer Winkel', 'Vollwinkel'];
  st.push([[
    () => Z('Wie viel Grad hat ein Vollwinkel?', 360, 'Eine volle Umdrehung: 360°', { u: '°' }),
    () => Z('Wie viel Grad hat ein gestreckter Winkel?', 180, 'Eine halbe Umdrehung: 180°', { u: '°' }),
    () => { const w = pk([30, 45, 60, 120, 135, 150]); return Z(`Wie groß ist der Ergänzungswinkel von ${w}° zu 180°?`, 180 - w, `180° − ${w}° = ${180 - w}°`, { u: '°' }); },
    () => { const w = pk([20, 30, 45, 60, 70]); return Z(`Wie groß ist der Ergänzungswinkel von ${w}° zu 90°?`, 90 - w, `90° − ${w}° = ${90 - w}°`, { u: '°' }); },
    () => Z('Wie viel Grad ist eine Vierteldrehung?', 90, `${fs(360, 4)} = 90°`, { u: '°' })
  ], [
    () => { const w = pk([35, 90, 120, 180, 250, 300, 75]); return W(`Welche Winkelart hat ${w}°?`, wa(w), WA.filter(v => v !== wa(w)).slice(0, 3), `${w}°: ${wa(w)}`); },
    () => { const m = pk([5, 10, 15, 20, 30, 45]); return Z(`Um wie viel Grad dreht sich der große Zeiger einer Uhr in ${m} Minuten?`, m * 6, `In 60 min 360°, also 6° pro Minute: ${m * 6}°`, { u: '°' }); },
    () => { const h = pk([1, 2, 3, 4, 5]); return Z(`Um wie viel Grad dreht sich der kleine Zeiger in ${h} Stunden?`, h * 30, `${fs(360, 12)} = 30° pro Stunde: ${h * 30}°`, { u: '°' }); },
    () => { const w = pk([40, 75, 110, 160]); return Z(`Ein Winkel misst ${w}°. Wie groß ist der überstumpfe Winkel, der ihn zum Vollwinkel ergänzt?`, 360 - w, `360° − ${w}° = ${360 - w}°`, { u: '°' }); },
    () => { const h = pk([3, 9]); return Z(`Wie groß ist der kleinere Winkel zwischen den Zeigern um ${h} Uhr?`, 90, '3 Stunden · 30° = 90°', { u: '°' }); }
  ], [
    () => { const h = pk([1, 2, 4, 5]); return Z(`Wie groß ist der kleinere Winkel zwischen den Zeigern um ${h} Uhr?`, Math.min(h, 12 - h) * 30, `${Math.min(h, 12 - h)} · 30° = ${Math.min(h, 12 - h) * 30}°`, { u: '°' }); },
    () => Z('Wie groß ist der Winkel zwischen den Zeigern um halb vier? (Der kleine Zeiger steht zwischen 3 und 4.)', 75, 'Großer Zeiger bei 180°, kleiner bei 3 · 30° + 15° = 105°: 75°', { u: '°' }),
    () => { const w = pk([360, 720, 540]); return Z(`Wie viele volle Umdrehungen sind ${w}° (Dezimalzahl erlaubt)?`, w / 360, `${fs(w, 360)} = ${de(w / 360)}`, { lab: ['Umdrehungen ='] }); },
    () => { const a = pk([20, 35, 50]), b = pk([40, 60, 70]); return Z(`Zwei Winkel liegen nebeneinander und ergeben zusammen einen rechten Winkel. Einer misst ${a}°. Wie groß ist der andere?`, 90 - a, `90° − ${a}° = ${90 - a}°`, { u: '°' }); },
    () => { const n = pk([3, 4, 5, 6, 8]); return Z(`Ein Vollwinkel wird in ${n} gleiche Teile geteilt. Wie groß ist jeder?`, 360 / n, `${fs(360, n)} = ${360 / n}°`, { u: '°' }); }
  ]]);

  /* ---------- 9 Vierecke ---------- */
  st.push([[
    () => Z('Wie viele Ecken hat ein Viereck?', 4, 'Vier Ecken, vier Seiten.', { lab: ['Ecken ='] }),
    () => W('Welches Viereck hat vier gleich lange Seiten und vier rechte Winkel?', 'Quadrat', ['Rechteck', 'Drachen', 'Trapez'], 'Das Quadrat ist ein besonderes Rechteck.'),
    () => W('Welches Viereck hat vier rechte Winkel, aber nicht unbedingt gleich lange Seiten?', 'Rechteck', ['Raute', 'Drachen', 'Trapez'], 'Gegenüberliegende Seiten sind gleich lang.'),
    () => { const a = r(2, 9); return Z(`Ein Quadrat hat die Seitenlänge ${a} cm. Wie lang sind alle Seiten zusammen?`, 4 * a, `4 · ${a} = ${4 * a}`, { u: 'cm' }); },
    () => { const x = r(1, 5); return Z(`Von A(1 | 1) nach B(${1 + x} | 1) geht es wie viele Kästchen nach rechts?`, x, `${1 + x} − 1 = ${x}`, { lab: ['Kästchen ='] }); }
  ], [
    () => W('Welche dieser Vierecke haben immer zwei Paare paralleler Seiten?', 'Parallelogramm', ['Trapez', 'Drachen', 'beliebiges Viereck'], 'Das Trapez hat nur ein Paar sicher.'),
    () => W('Welches Viereck hat genau ein Paar paralleler Seiten (im Allgemeinen)?', 'Trapez', ['Raute', 'Quadrat', 'Rechteck'], 'Trapez: ein Paar paralleler Seiten.'),
    () => { const ax = r(0, 2), ay = r(0, 2), dx = r(2, 4), cx = r(1, 2), cy = r(2, 3); return Z(`A(${ax} | ${ay}), B(${ax + dx} | ${ay}), C(${ax + dx + cx} | ${ay + cy}). Wo liegt D, damit ABCD ein Parallelogramm ist?`, [ax + cx, ay + cy], `Von B nach C geht es ${cx} nach rechts und ${cy} nach oben; dasselbe von A aus: D(${ax + cx} | ${ay + cy})`, { lab: lxy }); },
    () => W('Welche Aussage stimmt?', 'Jedes Quadrat ist eine Raute.', ['Jede Raute ist ein Quadrat.', 'Jedes Trapez ist ein Rechteck.', 'Jeder Drachen ist ein Quadrat.'], 'Raute: vier gleich lange Seiten – das hat das Quadrat auch.'),
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Umfang?`, 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)}`, { u: 'cm' }); }
  ], [
    () => W('Bei welchem Viereck halbieren sich die Diagonalen und stehen senkrecht aufeinander?', 'Raute', ['Rechteck', 'Trapez', 'Drachen'], 'Beim Drachen wird nur eine Diagonale halbiert.'),
    () => W('Bei welchem Viereck sind die Diagonalen gleich lang und halbieren sich?', 'Rechteck', ['Raute', 'Drachen', 'Trapez'], 'Rechteck und Quadrat.'),
    () => { const u = 4 * r(3, 12); return Z(`Ein Quadrat hat den Umfang ${u} cm. Wie lang ist eine Seite?`, u / 4, `${fs(u, 4)} = ${u / 4}`, { u: 'cm' }); },
    () => { const u = 2 * r(10, 30), a = r(3, u / 2 - 2); return Z(`Ein Rechteck hat den Umfang ${u} cm und ist ${a} cm lang. Wie breit ist es?`, u / 2 - a, `${fs(u, 2)} − ${a} = ${u / 2 - a}`, { u: 'cm' }); },
    () => JN('Ist jedes Rechteck ein Parallelogramm?', true, 'Gegenüberliegende Seiten sind parallel.')
  ]]);

  /* ---------- 10 Schriftlich rechnen, Teiler und Primzahlen ---------- */
  const qs = n => String(n).split('').reduce((a, b) => a + +b, 0);
  const prim = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  st.push([[
    () => { const a = r(3, 9), b = r(3, 9); return Z(`Berechne ${a} · ${b}.`, a * b, `${a * b}`, { lab: E }); },
    () => { const a = r(3, 9), b = r(3, 9); return Z(`Berechne ${fs(a * b, a)}.`, b, `${b}`, { lab: E }); },
    () => { const n = r(100, 9999); return Z(`Berechne die Quersumme von ${gz(n)}.`, qs(n), String(n).split('').join(' + ') + ` = ${qs(n)}`, { lab: ['Quersumme ='] }); },
    () => { const a = r(11, 49), b = pk([10, 100]); return Z(`Berechne ${a} · ${b}.`, a * b, `${a * b}`, { lab: E }); },
    () => { const t = pk([2, 5, 10]), n = r(10, 99) * t + pk([0, 0, 1]); return JN(`Ist ${n} durch ${t} teilbar?`, n % t === 0, t === 10 ? 'Endziffer 0?' : t === 5 ? 'Endziffer 0 oder 5?' : 'Gerade Endziffer?'); }
  ], [
    () => { const a = r(120, 499), b = r(12, 39); return Z(`Berechne schriftlich ${a} · ${b}.`, a * b, `${gz(a * b)}`, { lab: E }); },
    () => { const b = r(12, 25), q = r(12, 60); return Z(`Berechne schriftlich ${fs(b * q, b)}.`, q, `${q}`, { lab: E }); },
    () => { const n = r(100, 999) * 3 + pk([0, 0, 1]); return JN(`Ist ${n} durch 3 teilbar?`, n % 3 === 0, `Quersumme ${qs(n)}${qs(n) % 3 === 0 ? ' ist' : ' ist nicht'} durch 3 teilbar.`); },
    () => { const n = pk([12, 18, 20, 24, 28, 30, 36]); const t = []; for (let i = 1; i <= n; i++) if (n % i === 0) t.push(i); return Z(`Wie viele Teiler hat ${n}?`, t.length, `T<sub>${n}</sub> = {${t.join(', ')}}`, { lab: ['Anzahl ='] }); },
    () => { const p = pk([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]), n = pk([9, 15, 21, 25, 27, 33, 35, 39, 49, 51]); const ja = Math.random() < .5; const z = ja ? p : n; return JN(`Ist ${z} eine Primzahl?`, prim(z), prim(z) ? 'Nur durch 1 und sich selbst teilbar.' : `Teiler: ${[3, 5, 7].find(d => z % d === 0)}`); }
  ], [
    () => { const ps = [2, 3, 5, 7], n = pk([12, 18, 20, 28, 30, 45, 50, 63, 72, 84]); let m = n, f = []; for (const p of ps) while (m % p === 0) { f.push(p); m /= p; } return Z(`Zerlege ${n} in Primfaktoren. Wie viele Primfaktoren sind es (mit Wiederholung)?`, f.length, `${n} = ${f.join(' · ')}`, { lab: ['Anzahl ='] }); },
    () => { const p = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]; const a = r(10, 40), z = []; for (let i = a; i <= a + 10; i++) if (prim(i)) z.push(i); return Z(`Wie viele Primzahlen liegen zwischen ${a} und ${a + 10} (beide eingeschlossen)?`, z.length, z.length ? z.join(', ') : 'keine', { lab: ['Anzahl ='] }); },
    () => { const n = r(10, 99) * 9 + pk([0, 0, 2]); return JN(`Ist ${gz(n)} durch 9 teilbar?`, n % 9 === 0, `Quersumme ${qs(n)}`); },
    () => { const b = r(13, 29), q = r(21, 99), rest = r(1, b - 1); return Z(`Berechne ${gz(b * q + rest)} geteilt durch ${b}. Wie groß ist der Rest?`, rest, `${gz(b * q + rest)} = ${q} · ${b} + ${rest}`, { lab: ['Rest ='] }); },
    () => { const a = pk([12, 18, 24, 30]), b = pk([8, 16, 20, 36]); const g = AH.ggt(a, b); return Z(`Größter gemeinsamer Teiler von ${a} und ${b}?`, g, `ggT = ${g}`, { lab: ['ggT ='] }); }
  ]]);

  /* ---------- 11 Zählprinzip, Vorzeichen und Potenzen ---------- */
  st.push([[
    () => { const a = r(2, 5), b = r(2, 5); return Z(`${a} T-Shirts und ${b} Hosen. Wie viele verschiedene Kombinationen gibt es?`, a * b, `${a} · ${b} = ${a * b}`, { lab: ['Anzahl ='] }); },
    () => { const a = r(2, 9); return Z(`Berechne ${a} · ${a}.`, a * a, `${a * a}`, { lab: E }); },
    () => { const a = r(2, 5); return Z(`Berechne ${a} · ${a} · ${a}.`, a ** 3, `${a ** 3}`, { lab: E }); },
    () => Z('Berechne 2 · 2 · 2 · 2.', 16, '16', { lab: E }),
    () => { const n = r(2, 6); return Z(`Ein Blatt wird ${n}-mal in der Mitte gefaltet. Wie viele Lagen entstehen?`, 2 ** n, `Jedes Falten verdoppelt: 2<sup>${n}</sup> = ${2 ** n}`, { lab: ['Lagen ='] }); }
  ], [
    () => { const b = r(2, 5), e = r(2, 4); return Z(`Berechne ${b}<sup>${e}</sup>.`, b ** e, `${Array(e).fill(b).join(' · ')} = ${b ** e}`, { lab: E }); },
    () => { const e = r(2, 6); return Z(`Berechne 10<sup>${e}</sup>.`, 10 ** e, `1 mit ${e} Nullen: ${gz(10 ** e)}`, { lab: E }); },
    () => { const n = r(3, 4); return Z(`Ein Zahlenschloss hat ${n} Rädchen mit den Ziffern 0 bis 9. Wie viele Einstellungen gibt es?`, 10 ** n, `10<sup>${n}</sup> = ${gz(10 ** n)}`, { lab: ['Anzahl ='] }); },
    () => { const a = rz(-9, 9), b = rz(-9, 9); return W(`Ist ${de(a)} · ${kl(b)} positiv oder negativ?`, a * b > 0 ? 'positiv' : 'negativ', [a * b > 0 ? 'negativ' : 'positiv'], 'Gleiche Vorzeichen: positiv, verschiedene: negativ.'); },
    () => { const a = rz(-9, 9), b = rz(-9, 9); return Z(`Berechne ${de(a)} · ${kl(b)}.`, a * b, `${de(a * b)}`, { lab: E }); }
  ], [
    () => { const a = r(2, 4), b = r(2, 4), c = r(2, 4); return Z(`Ein Menü: ${a} Vorspeisen, ${b} Hauptgerichte, ${c} Nachspeisen. Wie viele Menüs gibt es?`, a * b * c, `${a} · ${b} · ${c} = ${a * b * c}`, { lab: ['Anzahl ='] }); },
    () => { const n = pk([3, 4]); return Z(`Wie viele Möglichkeiten gibt es, ${n} Kinder in einer Reihe aufzustellen?`, n === 3 ? 6 : 24, n === 3 ? '3 · 2 · 1 = 6' : '4 · 3 · 2 · 1 = 24', { lab: ['Anzahl ='] }); },
    () => { const e = r(2, 5); return Z(`Berechne (−1)<sup>${e}</sup>.`, (-1) ** e, `${e} Faktoren −1: ${e % 2 ? 'ungerade Anzahl, negativ' : 'gerade Anzahl, positiv'}`, { lab: E }); },
    () => { const a = rz(-5, 5), b = rz(-5, 5), c = rz(-5, 5); return Z(`Berechne ${de(a)} · ${kl(b)} · ${kl(c)}.`, a * b * c, `${de(a * b)} · ${kl(c)} = ${de(a * b * c)}`, { lab: E }); },
    () => { const e = r(2, 4); return Z(`Berechne (−2)<sup>${e}</sup>.`, (-2) ** e, `${de((-2) ** e)}`, { lab: E }); }
  ]]);

  /* ---------- 12 Punkt vor Strich und Rechengesetze ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} + ${b} · ${c}.`, a + b * c, `${a} + ${b * c} = ${a + b * c}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne (${a} + ${b}) · ${c}.`, (a + b) * c, `${a + b} · ${c} = ${(a + b) * c}`, { lab: E }); },
    () => { const a = r(20, 50), b = r(2, 9), c = r(2, 5); return Z(`Berechne ${a} − ${b} · ${c}.`, a - b * c, `${a} − ${b * c} = ${a - b * c}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Berechne ${a} · ${b} − ${a}.`, a * b - a, `${a * b} − ${a} = ${a * b - a}`, { lab: E }); },
    () => W('Was wird zuerst gerechnet?', 'die Klammer', ['die Addition', 'von rechts nach links', 'die größte Zahl'], 'Klammer vor Punkt vor Strich.')
  ], [
    () => { const a = r(5, 15), b = r(3, 9), c = r(2, 6), d = r(10, 30); return Z(`Berechne (${a} + ${b}) · ${c} − ${d}.`, (a + b) * c - d, `${a + b} · ${c} − ${d} = ${(a + b) * c} − ${d} = ${(a + b) * c - d}`, { lab: E }); },
    () => { const a = r(2, 9); return Z(`Rechne geschickt: ${a} · 99.`, a * 99, `${a} · 100 − ${a} = ${a * 99}`, { lab: E }); },
    () => { const a = r(2, 9); return Z(`Rechne geschickt: ${a} · 102.`, a * 102, `${a} · 100 + ${a} · 2 = ${a * 102}`, { lab: E }); },
    () => { const a = pk([4, 5, 25]), b = r(3, 9), c = a === 4 ? 25 : a === 5 ? 2 : 4; return Z(`Rechne geschickt: ${a} · ${b} · ${c}.`, a * b * c, `${a} · ${c} = ${a * c}, dann · ${b} = ${a * b * c}`, { lab: E }); },
    () => W('Welcher Term ist eine Differenz?', '(12 + 8) · 5 − 30', ['(12 + 8) · 5', '12 + 8 · 5', '(12 − 8) · 5'], 'Die zuletzt ausgeführte Rechnung gibt den Namen.')
  ], [
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} · ${b} + ${a} · ${c} geschickt.`, a * (b + c), `${a} · (${b} + ${c}) = ${a * (b + c)}`, { lab: E }); },
    () => { const a = r(11, 19), b = r(2, 9); return Z(`Berechne ${a} · ${b} − ${a - 10} · ${b}.`, 10 * b, `(${a} − ${a - 10}) · ${b} = 10 · ${b} = ${10 * b}`, { lab: E }); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(1, 9); return Z(`Berechne ${a}<sup>2</sup> + ${b} · ${c}.`, a * a + b * c, `${a * a} + ${b * c} = ${a * a + b * c}`, { lab: E }); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return Z(`Berechne ${a} · (${b * c} − ${b}) + ${c}.`, a * (b * c - b) + c, `${a} · ${b * c - b} + ${c} = ${a * (b * c - b) + c}`, { lab: E }); },
    () => { const p = r(2, 6), n = r(3, 8), q = r(2, 5), m = r(2, 6); return Z(`${n} Hefte zu ${p} € und ${m} Stifte zu ${q} €. Gesamtpreis?`, n * p + m * q, `${n} · ${p} + ${m} · ${q} = ${n * p + m * q}`, { u: '€' }); }
  ]]);

  /* ---------- 13 Einheiten umrechnen ---------- */
  st.push([[
    () => { const m = r(2, 9); return Z(`Wie viele Zentimeter sind ${m} m?`, m * 100, `${m} · 100 = ${m * 100}`, { u: 'cm' }); },
    () => { const k = r(2, 9); return Z(`Wie viele Gramm sind ${k} kg?`, k * 1000, `${k} · 1000 = ${gz(k * 1000)}`, { u: 'g' }); },
    () => { const h = r(2, 5); return Z(`Wie viele Minuten sind ${h} Stunden?`, h * 60, `${h} · 60 = ${h * 60}`, { u: 'min' }); },
    () => { const c = r(2, 9); return Z(`Wie viele Millimeter sind ${c} cm?`, c * 10, `${c} · 10 = ${c * 10}`, { u: 'mm' }); },
    () => { const k = r(2, 9); return Z(`Wie viele Meter sind ${k} km?`, k * 1000, `${gz(k * 1000)}`, { u: 'm' }); }
  ], [
    () => { const m = r(2, 9), c = r(1, 99); return Z(`Schreibe ${m} m ${c} cm in Zentimetern.`, m * 100 + c, `${m * 100} + ${c} = ${m * 100 + c}`, { u: 'cm' }); },
    () => { const m = r(2, 9), c = r(1, 99); return Z(`Schreibe ${m} m ${c} cm als Kommazahl in Metern.`, m + c / 100, `${de(m + c / 100)} m`, { u: 'm' }); },
    () => { const k = r(1, 9), g = r(1, 999); return Z(`Schreibe ${k} kg ${g} g als Kommazahl in kg.`, k + g / 1000, `${de(k + g / 1000)} kg`, { u: 'kg' }); },
    () => { const m = r(2, 9); return Z(`Wie viele Sekunden sind ${m} Minuten?`, m * 60, `${m} · 60 = ${m * 60}`, { u: 's' }); },
    () => { const e = r(105, 995); return Z(`Schreibe ${e} ct in Euro.`, e / 100, `${eu(e / 100)} €`, { u: '€' }); }
  ], [
    () => { const t = r(1, 5); return Z(`Wie viele Kilogramm sind ${t} t?`, t * 1000, `1 t = 1000 kg: ${gz(t * 1000)}`, { u: 'kg' }); },
    () => { const h = r(1, 3), m = r(5, 55); return Z(`Wie viele Minuten sind ${h} h ${m} min?`, h * 60 + m, `${h * 60} + ${m} = ${h * 60 + m}`, { u: 'min' }); },
    () => { const s = pk([3600, 7200, 5400]); return Z(`Wie viele Stunden sind ${gz(s)} Sekunden (Kommazahl erlaubt)?`, s / 3600, `${fs(gz(s), gz(3600))} = ${de(s / 3600)}`, { u: 'h' }); },
    () => { const k = pk([1.5, 2.25, 0.75, 3.05]); return Z(`Wie viele Gramm sind ${de(k)} kg?`, k * 1000, `${de(k)} · 1000 = ${gz(k * 1000)}`, { u: 'g' }); },
    () => { const mm = r(1001, 9999); return Z(`Schreibe ${gz(mm)} mm in Metern.`, mm / 1000, `${de(mm / 1000)} m`, { u: 'm' }); }
  ]]);

  /* ---------- 14 Mit Größen rechnen ---------- */
  st.push([[
    () => { const a = r(2, 9) * 10, n = r(2, 6); return Z(`Eine Breze kostet ${a} ct. Wie viel kosten ${n} Brezen (in ct)?`, a * n, `${n} · ${a} = ${a * n}`, { u: 'ct' }); },
    () => { const n = r(2, 6), p = r(2, 9) * 10; return Z(`${n} Brezen kosten zusammen ${n * p} ct. Wie viel kostet eine?`, p, `${fs(n * p, n)} = ${p}`, { u: 'ct' }); },
    () => { const a = r(1, 9), b = r(10, 90); return Z(`Addiere ${a} m und ${b} cm. Ergebnis in cm?`, a * 100 + b, `${a * 100} cm + ${b} cm = ${a * 100 + b}`, { u: 'cm' }); },
    () => { const p = r(2, 9), q = r(1, 9); return Z(`Du zahlst ${p + q} € mit einem 20-€-Schein. Rückgeld?`, 20 - p - q, `20 − ${p + q} = ${20 - p - q}`, { u: '€' }); },
    () => { const k = r(2, 5), m = r(100, 500); return Z(`Ein Paket wiegt ${k} kg, ein zweites ${m} g. Zusammen in g?`, k * 1000 + m, `${k * 1000} + ${m} = ${gz(k * 1000 + m)}`, { u: 'g' }); }
  ], [
    () => { const n = pk([2, 4, 5]), e = r(2, 9) * n * 10; return Z(`${n} Hefte kosten ${eu(e / 100)} €. Wie viel kosten ${n * 2 - 1} Hefte?`, e / n * (n * 2 - 1) / 100, `1 Heft: ${eu(e / n / 100)} €, mal ${n * 2 - 1}: ${eu(e / n * (n * 2 - 1) / 100)} €`, { u: '€' }); },
    () => { const l = r(2, 9), m = 100; return Z(`Auf einem Plan im Maßstab 1 : 100 ist ein Zimmer ${l} cm lang. Wie lang ist es in Wirklichkeit (in m)?`, l, `${l} cm · 100 = ${l * 100} cm = ${l} m`, { u: 'm' }); },
    () => { const c = r(2, 9); return Z(`Eine Wanderkarte hat den Maßstab 1 : 25 000. Auf der Karte sind es ${c} cm. Wie viele km sind es wirklich?`, c * 0.25, `${c} · 25 000 cm = ${gz(c * 250)} m = ${de(c / 4)} km`, { u: 'km' }); },
    () => { const a = pk([2.45, 1.8, 3.25]), b = pk([80, 65, 35]); return Z(`${de(a)} m + ${b} cm. Ergebnis in Metern?`, a + b / 100, `${de(a)} m + ${de(b / 100)} m = ${de(a + b / 100)} m`, { u: 'm' }); },
    () => { const v = pk([4, 5, 6]), t = pk([2, 3]); return Z(`Ein Wanderer geht ${v} km pro Stunde. Wie weit kommt er in ${t} Stunden?`, v * t, `${v} · ${t} = ${v * t}`, { u: 'km' }); }
  ], [
    () => { const p = pk([1.2, 1.5, 2.4]), n = pk([3, 4, 6]); return Z(`${n} Flaschen kosten ${eu(p * n)} €. Wie viel kosten ${n + 2} Flaschen?`, p * (n + 2), `1 Flasche: ${eu(p)} €, mal ${n + 2}: ${eu(p * (n + 2))} €`, { u: '€' }); },
    () => { const s = r(2, 6); return Z(`Eine Strecke ist in Wirklichkeit ${s} km lang. Wie lang ist sie auf einer Karte im Maßstab 1 : 100 000 (in cm)?`, s, `${s} km = ${gz(s * 100000)} cm, geteilt durch 100 000: ${s} cm`, { u: 'cm' }); },
    () => { const b = pk([30, 45, 50]), a = r(7, 8), m = pk([15, 30, 45]); return Z(`Ein Film beginnt um ${a}:${m} Uhr und dauert ${b + 60} Minuten. Um wie viel Uhr ist er zu Ende? Gib die Minuten nach der vollen Stunde an.`, (m + b) % 60, `${a}:${m} + 1 h ${b} min = ${a + 1 + Math.floor((m + b) / 60)}:${String((m + b) % 60).padStart(2, '0')}`, { lab: ['Minuten ='] }); },
    () => { const k = pk([2, 3, 5]), p = pk([1.6, 2.4, 3.2]); return Z(`${k} kg Äpfel kosten ${eu(k * p)} €. Wie viel kostet 1 kg?`, p, `${fs(eu(k * p), k)} = ${eu(p)}`, { u: '€' }); },
    () => { const z = pk([250, 500, 750]), n = pk([4, 6, 8]); return Z(`Eine Flasche fasst ${z} ml. Wie viele Liter sind ${n} Flaschen?`, z * n / 1000, `${n} · ${z} ml = ${gz(z * n)} ml = ${de(z * n / 1000)} l`, { u: 'l' }); }
  ]]);

  /* ---------- 15 Flächeninhalt ---------- */
  st.push([[
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Wie viele Zentimeterquadrate passen in ein Rechteck ${a} cm × ${b} cm?`, a * b, `${a} · ${b} = ${a * b}`, { u: 'cm²' }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Umfang eines Rechtecks ${a} cm × ${b} cm?`, 2 * (a + b), `2 · (${a} + ${b}) = ${2 * (a + b)}`, { u: 'cm' }); },
    () => { const a = r(2, 9); return Z(`Flächeninhalt eines Quadrats mit der Seite ${a} cm?`, a * a, `${a} · ${a} = ${a * a}`, { u: 'cm²' }); },
    () => Z('Wie viele mm² hat ein cm²?', 100, '10 · 10 = 100', { u: 'mm²' }),
    () => Z('Wie viele cm² hat ein dm²?', 100, '10 · 10 = 100', { u: 'cm²' })
  ], [
    () => { const a = r(5, 15), b = r(3, 10); return Z(`Ein Garten ist ${a} m lang und ${b} m breit. Flächeninhalt?`, a * b, `${a * b}`, { u: 'm²' }); },
    () => { const A = pk([24, 36, 48, 60]), a = pk([4, 6, 12].filter(v => A % v === 0)); return Z(`Ein Rechteck hat den Flächeninhalt ${A} cm² und ist ${a} cm lang. Wie breit ist es?`, A / a, `${fs(A, a)} = ${A / a}`, { u: 'cm' }); },
    () => { const m = r(2, 9); return Z(`Wie viele dm² sind ${m} m²?`, m * 100, `${m} · 100 = ${m * 100}`, { u: 'dm²' }); },
    () => { const h = r(2, 9); return Z(`Wie viele m² sind ${h} ha?`, h * 10000, `1 ha = 10 000 m²: ${gz(h * 10000)}`, { u: 'm²' }); },
    () => { const a = r(3, 9), b = r(3, 9), c = r(1, a - 1), d = r(1, b - 1); return Z(`Aus einem Rechteck ${a} m × ${b} m wird ein Rechteck ${c} m × ${d} m herausgeschnitten. Restfläche?`, a * b - c * d, `${a * b} − ${c * d} = ${a * b - c * d}`, { u: 'm²' }); }
  ], [
    () => { const a = r(2, 6); return Z(`Ein Quadrat hat den Flächeninhalt ${a * a * 4} cm². Wie lang ist eine Seite?`, 2 * a, `${2 * a} · ${2 * a} = ${4 * a * a}`, { u: 'cm' }); },
    () => { const a = r(2, 6), k = pk([2, 3]); return Z(`Die Seiten eines Quadrats (${a} cm) werden ${k === 2 ? 'verdoppelt' : 'verdreifacht'}. Wie viel mal so groß wird der Flächeninhalt?`, k * k, `${k} · ${k} = ${k * k}`, { lab: ['Faktor ='] }); },
    () => { const c = pk([250, 3500, 120]); return Z(`Wie viele dm² sind ${gz(c)} cm² (Kommazahl erlaubt)?`, c / 100, `${de(c / 100)}`, { u: 'dm²' }); },
    () => { const a = r(4, 10), b = r(4, 10), w = r(1, 2); return Z(`Um ein Beet ${a} m × ${b} m wird ein ${w} m breiter Weg gelegt. Wie groß ist die Fläche des Weges?`, (a + 2 * w) * (b + 2 * w) - a * b, `${a + 2 * w} · ${b + 2 * w} − ${a} · ${b} = ${(a + 2 * w) * (b + 2 * w) - a * b}`, { u: 'm²' }); },
    () => { const u = 24; return W(`Welches Rechteck mit Umfang ${u} cm hat den größten Flächeninhalt?`, '6 cm × 6 cm', ['8 cm × 4 cm', '10 cm × 2 cm', '11 cm × 1 cm'], '36 cm² ist mehr als 32, 20 oder 11 cm².'); }
  ]]);

  /* ---------- 16 Oberfläche des Quaders ---------- */
  st.push([[
    () => Z('Wie viele Flächen hat ein Quader?', 6, 'Oben, unten, vorne, hinten, links, rechts.', { lab: ['Flächen ='] }),
    () => Z('Wie viele Kanten hat ein Quader?', 12, '4 oben, 4 unten, 4 senkrecht.', { lab: ['Kanten ='] }),
    () => Z('Wie viele Ecken hat ein Würfel?', 8, '4 oben, 4 unten.', { lab: ['Ecken ='] }),
    () => { const a = r(2, 9); return Z(`Eine Fläche eines Würfels mit der Kantenlänge ${a} cm. Flächeninhalt?`, a * a, `${a} · ${a} = ${a * a}`, { u: 'cm²' }); },
    () => { const a = r(2, 9), b = r(2, 9); return Z(`Ein Rechteck ${a} cm × ${b} cm. Flächeninhalt?`, a * b, `${a * b}`, { u: 'cm²' }); }
  ], [
    () => { const a = r(2, 6); return Z(`Oberfläche eines Würfels mit der Kantenlänge ${a} cm?`, 6 * a * a, `6 · ${a * a} = ${6 * a * a}`, { u: 'cm²' }); },
    () => { const a = r(2, 6), b = r(2, 6), c = r(2, 6); return Z(`Oberfläche eines Quaders ${a} cm × ${b} cm × ${c} cm?`, 2 * (a * b + a * c + b * c), `2 · (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}`, { u: 'cm²' }); },
    () => { const a = r(2, 9); return Z(`Kantenlänge aller Kanten eines Würfels mit ${a} cm zusammen?`, 12 * a, `12 · ${a} = ${12 * a}`, { u: 'cm' }); },
    () => W('Wie viele verschiedene Würfelnetze gibt es?', '11', ['6', '8', '24'], 'Es gibt genau 11 verschiedene Netze.'),
    () => { const a = r(2, 6), b = r(2, 6), c = r(2, 6); return Z(`Ein Quader ${a} cm × ${b} cm × ${c} cm ohne Deckel (oben offen). Oberfläche?`, a * b + 2 * (a * c + b * c), `${a * b} + 2 · (${a * c} + ${b * c}) = ${a * b + 2 * (a * c + b * c)}`, { u: 'cm²' }); }
  ], [
    () => { const a = r(2, 6); return Z(`Ein Würfel hat die Oberfläche ${6 * a * a} cm². Kantenlänge?`, a, `${fs(6 * a * a, 6)} = ${a * a} = ${a} · ${a}`, { u: 'cm' }); },
    () => { const a = 1, n = pk([2, 3]); return Z(`${n} Würfel mit 1 cm Kantenlänge werden zu einer Stange zusammengesetzt. Oberfläche der Stange?`, 4 * n + 2, `4 · ${n} + 2 = ${4 * n + 2}`, { u: 'cm²' }); },
    () => { const a = r(2, 5), b = r(2, 5), c = r(2, 5); const k = 2 * (a + b + c) * 2; return Z(`Kantenlänge aller Kanten eines Quaders ${a} cm × ${b} cm × ${c} cm zusammen?`, 4 * (a + b + c), `4 · (${a} + ${b} + ${c}) = ${4 * (a + b + c)}`, { u: 'cm' }); },
    () => { const a = r(3, 8); return Z(`Ein Würfel (Kante ${a} cm) wird halbiert. Um wie viel cm² wächst die Oberfläche insgesamt?`, 2 * a * a, `Zwei neue Schnittflächen: 2 · ${a * a} = ${2 * a * a}`, { u: 'cm²' }); },
    () => { const l = r(4, 8), b = r(3, 5), h = r(2, 3); return Z(`Ein Zimmer ${l} m × ${b} m ist ${h} m hoch. Wie viel m² Wandfläche (ohne Boden und Decke)?`, 2 * (l + b) * h, `2 · (${l} + ${b}) · ${h} = ${2 * (l + b) * h}`, { u: 'm²' }); }
  ]]);

  return st;
})();
