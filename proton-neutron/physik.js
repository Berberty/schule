// Nur Rechnung. Abstand in Femtometern, Kraft in Newton, positiv heißt abstoßend.
const { exp } = Math, N = 160.218;                                             // 1 MeV je fm in Newton
export const elektrisch = r => 1.43996 / r ** 2 * N;                           // zwei Protonen, wie zwei Punktladungen
const POT = [[-10.463, 1], [-1650.6, 4], [6484.2, 7]], MU = .7;                 // Kernkraft: Modell von Reid (1968), Anteil ohne Drehimpuls, Spins entgegengesetzt. Gilt für pp, pn und nn fast gleich.
export const energie = r => POT.reduce((s, [v, k]) => s + v * exp(-k * MU * r) / (MU * r), 0);      // in MeV
export const kern = r => POT.reduce((s, [v, k]) => s + v * exp(-k * MU * r) / (MU * r) * (k * MU + 1 / r), 0) * N;
export const schwer = r => 6.6743e-11 * 1.67262e-27 ** 2 / (r * 1e-15) ** 2;
export const KERNE = [['Helium', 2, 2], ['Sauerstoff', 8, 8], ['Kalzium', 20, 20], ['Eisen', 26, 30], ['Zinn', 50, 70], ['Blei', 82, 126], ['Uran', 92, 146]];      // Name, Protonen, Neutronen
