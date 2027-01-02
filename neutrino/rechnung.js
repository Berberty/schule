// Zahlen zum Neutrino
export const QUER = 6.3e-44, FREI = 2 * 6.022e23 / 18.015;                     // Wirkungsquerschnitt je freiem Proton in cm² (gemessen 1956), freie Protonen je cm³ Wasser
export const WEG = 1 / (QUER * FREI), LJ = 9.461e17;                           // mittlerer Weg in Wasser in cm, ein Lichtjahr in cm
export const EINER = WEG / 1.2742e9;                                           // von so vielen bleibt in einer Wasserkugel von Erdgröße im Schnitt eines hängen (Flug durch die Mitte)
export const SONNE = 65e9, REAKTOR = 5e13;                                     // Neutrinos je cm² und Sekunde: von der Sonne, im Tank neben dem Reaktor
export const ANTEIL = [.32, .64, .13], MITPAULI = .42;                         // so viel der Energie bekommt das Elektron, Beispiele
export const STUNDE = { an: 4, aus: 1 };                                       // Doppelblitze je Stunde: Unterschied drei gemessen, Untergrund angenommen
export const gross = n => { for (const [g, e, z] of [[1e12, 'Billion', 'Billionen'], [1e9, 'Milliarde', 'Milliarden'], [1e6, 'Million', 'Millionen']]) if (n >= g * .9995) { const q = n / g, r = q < 10 ? Math.round(q * 10) / 10 : Math.round(q); return String(r).replace('.', ',') + '\u00a0' + (r === 1 ? e : z); } return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); };
