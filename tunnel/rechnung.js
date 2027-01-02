// Tunnel und Tiefbohrung ohne Grafik (test/rechnung.mjs)
export const LANG = 57.1, HALB = LANG / 2 * 1000, RICHTIG = 0;                   // km; m je Seite
export const daneben = w => Math.tan(w * Math.PI / 180) * HALB;                  // Abweichung in m am Treffpunkt, w in Grad
export const NAH = .6;                                                          // so genau soll man hier treffen (m)
export const TIEFST = 12.262, grad = t => 5 + 200 / 12 * t;                      // Kola: 205 °C in 12 km, dazwischen gerade Linie
export const MARKEN = [[1.25, 'letzte Steinkohlenzeche'], [2.45, 'Gotthardtunnel unter dem Gipfel'], [8.85, 'Mount Everest, auf den Kopf gestellt'], [9.1, 'Windischeschenbach'], [12.262, 'Kola-Halbinsel']];
export const ERDE = 6371, APFEL = TIEFST / ERDE * 40;                            // mm Tiefe in einem Apfel mit 8 cm Durchmesser
