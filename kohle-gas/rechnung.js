// Rechnung zum Kohle- und Gaskraftwerk, ohne Grafik, einzeln prüfbar (test/rechnung.mjs).
const { max, min } = Math;
// ---------- Luft im Feuer ----------
// L: zugeführte Luft geteilt durch die Luft, die rechnerisch genau reicht. Luft und Staub mischen sich nie perfekt, darum zählt nur L / MISCH.
// Fehlt Sauerstoff, entsteht ein Teil CO statt CO2. Je Mol Kohlenstoff: 394 kJ bis CO2, nur 111 kJ bis CO. Aus der Sauerstoffbilanz: Anteil CO = 2 (1 - L), höchstens 1
export const MISCH = 1.12, H_CO2 = 394, H_CO = 111;
export const anteilCO = L => min(1, max(0, 2 * (1 - L / MISCH)));
export const verbrannt = L => 1 - anteilCO(L) * (1 - H_CO / H_CO2);
// Das Abgas verlässt den Kessel mit rund 130 Grad: je Luftmenge 1 gehen etwa 4,6 % der Wärme mit
export const ABGAS = .046, nutz = L => max(0, verbrannt(L) - ABGAS * L);
export const GUT = [1.1, 1.3];                                                  // grünes Band am Regler
// ---------- Wirkungsgrade und CO2 ----------
export const ETA = { kohle: .46, gas: .40, gud: .61 };                          // Karlsruhe Block 8; Gasturbine allein; Düsseldorf Lausward (61,5 %)
export const FAKTOR = { kohle: 94.3, gas: 56.2 };                               // kg CO2 je GJ Brennstoff, Umweltbundesamt, Dezember 2024
export const co2 = (f, eta) => f * 3.6 / eta;                                   // g je kWh Strom, nur das Verbrennen
export const CO2 = { kohle: co2(FAKTOR.kohle, .46), gud: co2(FAKTOR.gas, .615) };
// ---------- Kohle je Sekunde ----------
export const KG = 260e3 / 3600, STROM = 834;                                    // 260 t je Stunde bei voller Leistung, Megawatt netto
// ---------- Oberfläche: Würfel mit Kante a in Kügelchen mit Durchmesser d zerlegt ----------
export const flaeche = (a, d) => (6 / d * a ** 3) / (6 * a * a);                // wie viel mal größer
