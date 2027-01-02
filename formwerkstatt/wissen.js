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
import { GRUPPE } from './gruppen.js';
import { zweck } from './wozu.js';
export const BANK_BAU = { bremse, motor, federbein, rad, getriebe, welle, lenkung, licht, gurt };
// Gruppe im Auto → Werkbank
export const BANK = { bremsen: 'bremse', motor: 'motor', federung: 'federbein', raeder: 'rad', getriebe: 'getriebe', wellenvorn: 'welle', lenkung: 'lenkung', gurte: 'gurt' };
// Werkbank zu einem Teil: über die Baugruppe, beim Scheinwerfer über den Namen
export const bankZu = t => BANK[t.g] || (/cheinwerfer/.test(t.name) ? 'licht' : undefined);
export const wissen = (t, experte) => !experte && t.g ? GRUPPE[t.g][1] : zweck(t)?.[0] || '';
