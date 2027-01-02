// Ablauf und Bedienung. Ein Finger dreht um den Baum, zwei Finger zoomen, ein Tipp wählt einen Ast. Nichts läuft gegen die Uhr, jeder Satz bleibt stehen, bis man weitertippt.
// Drei Wege: ausgewachsener Baum (schneiden, Jahr ansehen, drei Bäume vergleichen), junger Baum (Leitäste wählen, erziehen), drei alte Bäume (vier Winter verjüngen)
import * as T from '../saturn-v/lib/three.module.min.js';
import * as B from './baum.js';
import { u, holz, laub, welt, ferne, streiche, faerbe, ZEIT } from './szene.js';
import { schere, saege } from './werkzeug.js';
import { wischfest } from './buehne.js';
import { weit, oeffne, heim } from './schluss.js';
import { Ton } from './ton.js';
import { nah } from './nah.js';
const { sin, cos, min, max, abs, PI, hypot, exp, round, tan, atan2, sqrt, floor } = Math, $ = i => document.getElementById(i), V = (x, y, z) => new T.Vector3(x, y, z), glatt = x => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); }, misch = (a, b, x) => a + (b - a) * x;
const cv = $('gl'); wischfest(cv); let r; try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch { $('ohne3d').hidden = false; $('los').textContent = 'Kein 3D-Bild'; throw 0; }
r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.04; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
const szene = new T.Scene(), W = welt(r, szene), kam = new T.PerspectiveCamera(36, 1, .03, 220), ton = new Ton(), SAAT = 13; let fern, N = null;

// ---------- Bäume ----------
const wuchs = (t, n, schneiden) => { for (let i = 0; i < n; i++) { B.wachse(t); if (schneiden(t, i)) B.gaertner(t); } return t; }, groesse = t => { let h = 0, b = 0; for (const g of t.g) { h = max(h, g.y); b = max(b, abs(g.x), abs(g.z)); } return { h: h + .2, b: 2 * b * .97 }; };
let ur, ALT; const urbaum = () => { if (!ur) { ur = B.pflanze(SAAT); B.pflanzschnitt(ur); wuchs(ur, 8, (t, i) => i < 6); } return B.kopie(ur); };
async function hole(art) { if (art === 'mitte') return urbaum(); if (art === 'jung') return B.pflanze(SAAT); ALT ||= (await import('./alte.js')).ALT; const [kopf, b] = ALT[art], t = B.auspacken(Uint8Array.from(atob(b), c => c.charCodeAt(0)), kopf); B.licht(t); return t; }
class Baum {                                                              // ein Baum samt Bild an seinem Platz in der Reihe
  constructor(t, x = 0) { this.o = new T.Group(); this.o.position.x = x; szene.add(this.o); this.x = x; this.t = t; this.zeige(); }
  // Im Februar steht der Baum so da, wie er ist. Erst beim Zeitsprung wird das nächste Jahr gerechnet
  zeige(t = this.t, ruhig = true) { this.leere(); if (ruhig) for (const g of t.g) { g.neu = false; g.x0 = g.x; g.y0 = g.y; g.z0 = g.z; g.r0 = g.r; } this.bild = t; this.holz = holz(t, this.o); this.laub = ruhig ? null : laub(t, this.o); S.schatten = true; }
  leere() { const weg = o => { o?.traverse(e => e.geometry && !e.geometry.behalten && e.geometry.dispose()); o?.removeFromParent(); }; weg(this.holz); weg(this.laub); }
  jahr() { const n = B.kopie(this.t); B.wachse(n); this.zeige(n, false); this.neu = n; }      // ein Jahr weiter: u.t läuft danach von 0 bis 1
  fest(bild = true) { this.t = this.neu; this.neu = null; if (bild) this.zeige(); }
  weg() { this.leere(); this.o.removeFromParent(); }
}
const lebt = t => t.g.reduce((s, g) => s + !g.tot, 0), licht = t => round(100 * B.mitte((B.licht(t), t)));

// ---------- Zustand ----------
const S = { schritt: '', art: 'mitte', zeit: 0, ziel: null, wahl: null, fall: [], liegt: [], stand: [], mass: { h: 4.9, b: 4.7 }, tempo: 1, winter: 0, leit: [], spur: [] }; let baum, reihe = null, aktiv = 0, weiterTun = null;
const MON = ['Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember', 'Januar'];
function satz(t) { const p = $('satz').firstElementChild; if (p.innerHTML !== t) p.innerHTML = t; }
function knopf(t, tu = null) { const b = $('los'); b.textContent = t || ''; b.hidden = !t; b.disabled = false; weiterTun = tu; }
function werte(l) { const e = $('werte'); e.hidden = !l; if (l) e.innerHTML = l.map(([n, t, k = '']) => `<div class="${k}"><b>${n}</b>${t}</div>`).join(''); }
function nebenan(l = []) { $('knopf').replaceChildren(...l.map(([t, f, an]) => { const b = document.createElement('button'); b.textContent = t; b.onclick = f; if (an !== undefined) b.setAttribute('aria-pressed', an); return b; })); }
function wahlen(l, an = -1, tu, feld = 'wahlen') { const e = $(feld); e.hidden = !l; if (l) e.replaceChildren(...l.map((t, i) => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', i === an); b.onclick = () => tu(i); return b; })); }
const WEGE = { mitte: ['start', 'schneiden', 'jahr', 'drei'], jung: ['start', 'leit', 'erziehen'], alt: ['start', 'schneiden', 'jahr', 'vergleich'], knospe: ['start', 'auge', 'setzen'], ast: ['start', 'saegen'] }, weg = () => WEGE[S.art] || WEGE.alt, istAlt = () => !WEGE[S.art];
function balken() { const l = weg(), i = l.indexOf(S.schritt); weit($('unten'), !i ? null : istAlt() ? (S.schritt === 'vergleich' ? .92 : (S.winter + (S.schritt === 'jahr' ? .6 : .2)) / 4.6) : S.schritt === 'erziehen' ? .3 + S.winter * .11 : i / l.length); }

// ---------- Kamera ----------
const K = { a: .12, b: .045, zoom: 1, x: 0, nah: 0, ort: V(0, 2, 0), frei: null }, ist = { a: K.a, b: K.b, d: 9, z: V(0, 2, 0), ox: 0, oy: 0 }; let w = 1, h = 1, neuEin = true;
function platz() { const q = $('unten').getBoundingClientRect(), quer = w > h && q.width < w * .7, o = document.body.classList.contains('idle') && !quer ? 120 : 54; K.frei = quer ? { x: 0, y: 10, w: q.left, h: h - 20 } : { x: 0, y: o, w, h: max(120, q.top - o - 6) }; document.body.style.setProperty('--re', w - K.frei.x - K.frei.w + 12 + 'px'); }
const grund = () => { const f = K.frei; if (N?.an) return max(N.h * h / f.h, N.b * h / f.w) / 2 / tan(kam.fov / 2 * PI / 180); const k = tan(kam.fov / 2 * PI / 180); return max(S.mass.h * h / f.h, S.mass.b * h / f.w) / 2 / k; };
function kamera(dt) {
  const f = K.frei, dist = grund() / K.zoom, s = neuEin ? 1 : 1 - exp(-dt * 4.5), zi = N?.an ? N.mitte : V(K.x, .1 + S.mass.h * .47, 0).lerp(K.ort, K.nah); neuEin = false;
  ist.a += (K.a - ist.a) * s; ist.b += (K.b - ist.b) * s; ist.d += (misch(dist, min(dist, (istAlt() ? 4.2 : 2.5) / K.zoom), K.nah) - ist.d) * s; ist.z.lerp(zi, s); const ox = -(f.x + f.w / 2 - w / 2), oy = -(f.y + f.h / 2 - h / 2); ist.ox += (ox - ist.ox) * s; ist.oy += (oy - ist.oy) * s;
  kam.position.set(sin(ist.a) * cos(ist.b), sin(ist.b), cos(ist.a) * cos(ist.b)).multiplyScalar(ist.d).add(ist.z); kam.position.y = max(.35, kam.position.y); kam.lookAt(ist.z); kam.setViewOffset(w, h, ist.ox, ist.oy, w, h); const tief = grund(); szene.fog.near = tief + 4; szene.fog.far = tief + (istAlt() ? 85 : S.mass.h < 3 ? 34 : 50);
}
// Bild auf die Größe des Baums einrichten: Abstand, Schatten, ferne Bäume weit genug weg
function masse(l) { if (N?.an) return; const m = l.map(groesse); S.mass = { h: max(...m.map(q => q.h)), b: max(...m.map(q => q.b)) }; if (K.frei) { W.schatten(max(3, S.mass.b * .72), S.mass.h + .8); const g = grund(); fern.ab.value = max(1, (g + 5) / 21); } S.schatten = true; }
// Die Nahbilder rechnen je Bildpunkt viel: auf großen Bildschirmen etwas gröber, und auf langsamen Geräten stufenweise weniger Punkte
let stufe = 1, traeg = 0; function feinheit() { r.setPixelRatio(min(2, devicePixelRatio || 1, N?.an ? sqrt(1.4e6 / (w * h)) * stufe : 9)); r.setSize(w, h, false); }
function passe() { w = innerWidth; h = innerHeight; feinheit(); kam.aspect = w / h; kam.updateProjectionMatrix(); platz(); if (baum) masse(reihe ? reihe.map(b => b.bild) : [baum.bild]); }

// ---------- Schneiden ----------
const P = V(), werkzeuge = { schere: schere(), saege: saege() }; for (const k in werkzeuge) { werkzeuge[k].visible = false; szene.add(werkzeuge[k]); }
// Welcher Ast liegt unter dem Finger? Großzügig, weil Finger dick und Zweige dünn sind
function treffer(X, Y) { let best, wert = 30; const px = h / (2 * tan(kam.fov / 2 * PI / 180)); for (const g of baum.t.g) { if (!g.el || g.art) continue; P.set((g.x + g.el.x) / 2 + baum.x, (g.y + g.el.y) / 2, (g.z + g.el.z) / 2); const e = P.distanceTo(kam.position); P.project(kam); const d = max(0, hypot((P.x + 1) / 2 * w - X, (1 - P.y) / 2 * h - Y) - g.r * px / e) + (e - ist.d) * (istAlt() ? 3 : .9); if (d < wert) { wert = d; best = g; } } return best; }
const dicke = d => d < 1 ? 'dünn wie ein Bleistift' : round(d) + ' cm dick';
function waehle(g) {
  if (!g) return abwahl(); const a = B.anfang(g); let l = 0; for (let e = g; e !== a.el; e = e.el) l += e.l; const ges = B.laenge(a); let c;
  if (!g.ord && g.y < baum.t.leitY + .1) { abwahl(true); return satz(S.art === 'hohl' ? 'Der Stamm ist hohl und trägt trotzdem. Was lebt, ist der äußere Ring.' : 'Das ist der Stamm. Er trägt alles andere.'); }
  c = g.ord && (l < .3 || l < ges * .4) ? a : B.weiter(g) ? B.aussenknospe(g.el.achse === g.achse ? g.el : g, 1) || B.weiter(g) : a; if (!c?.el) return abwahl();
  S.wahl = c; u.wahl.value.set(c.nr, c.bis); const ring = c.el.achse !== c.achse, dick = (ring ? c.r : c.el.r) * 200; S.ring = ring; S.dick = dick; werkzeug(c, ring); K.ort.set(c.el.x + baum.x, c.el.y, c.el.z); K.nah = istAlt() ? .6 : .38;
  satz(c.tot ? dick > 5 && S.art === 'hohl' ? `Totes Holz, ${dicke(dick)}: Hier wohnen Käfer, von denen Vögel leben. Lass es am besten stehen.` : 'Dieser Ast ist tot. Er trägt nie wieder.' : c.wasser && ring ? 'Ein <b>Wassertrieb</b>: steil, kräftig, ohne Blüten.' : dick > 5 ? `${round(dick)} cm dick: Eine so große Wunde schließt der Apfelbaum kaum noch.` : ring ? `Dieser Ast fällt ganz, ${dicke(dick)}.` : 'Der Trieb wird über einer Knospe gekürzt.'); knopf(dick > 2.6 ? 'Absägen' : 'Abschneiden', schnitt); nebenan();
}
const weiterSchnitt = () => S.stand.length ? knopf('Ein Jahr weiter', () => vor1('jahr')) : knopf('');
function abwahl(still) { S.wahl = null; u.wahl.value.set(-9, -9); for (const k in werkzeuge) werkzeuge[k].visible = false; K.nah = 0; if (S.schritt !== 'schneiden') return; if (!still) stand(); weiterSchnitt(); }
function werkzeug(c, ring) {                                               // Werkzeug quer zum Ast ansetzen, die Griffe zum Betrachter und dorthin, wo kein Holz ist
  const e = c.el, d = V(...c.d), q = ring ? e.r * .9 + c.r * .5 : c.l * .1, m = V(e.x + baum.x, e.y, e.z).addScaledVector(d, q), wz = werkzeuge[S.dick > 2.6 ? 'saege' : 'schere']; for (const k in werkzeuge) werkzeuge[k].visible = false;
  const zu = kam.position.clone().sub(m).normalize(), s1 = V(0, 1, 0).cross(d).normalize(), s2 = d.clone().cross(s1); if (s1.lengthSq() < .1) s1.set(1, 0, 0); let best, wert = -9;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, x = s1.clone().multiplyScalar(cos(a)).addScaledVector(s2, sin(a)); let n = 1; for (const g of baum.t.g) { const gx = g.x + baum.x - m.x, gy = g.y - m.y, gz = g.z - m.z, l = gx * x.x + gy * x.y + gz * x.z; if (l < .02 || l > .22) continue; n = min(n, sqrt(max(0, gx * gx + gy * gy + gz * gz - l * l)) - g.r); } const v = min(.05, n) * 30 + x.dot(zu) * .8 - x.y * .5; if (v > wert) { wert = v; best = x; } }
  const X = best.negate(), Y = d.clone().cross(X).normalize(); wz.position.copy(m); wz.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, d)); wz.visible = true; wz.auf(min(1.1, .5 + S.dick * .22)); wz.m = m; wz.X = X; wz.Y = Y; wz.lauf = 0; if (wz.art === 'saege') wz.position.addScaledVector(Y, c.r + .004);
}
function schnitt() { const c = S.wahl, wz = werkzeuge[S.dick > 2.6 ? 'saege' : 'schere']; if (S.schneidet) return; S.schneidet = { c, wz, t: 0, d: wz.art === 'saege' ? min(2.4, 1.1 + S.dick * .12) : .42, zug: 0 }; if (wz.art === 'schere') ton.schnipp(); knopf(''); }
function schnittLauf(dt) { const s = S.schneidet; if (!s) return; s.t += dt; const q = min(1, s.t / s.d), { wz, c } = s; if (wz.art === 'schere') wz.auf(misch(min(1.1, .5 + S.dick * .22), .0, glatt(q * 1.15))); else { const z = floor(s.t * 13 / PI); if (z !== s.zug) { s.zug = z; ton.strich(); } wz.position.copy(wz.m).addScaledVector(wz.Y, misch(c.r + .004, -c.r - .003, q)).addScaledVector(wz.X, .07 * sin(s.t * 13) - .02); } if (q >= 1) { S.schneidet = null; faellt(c); } }
const merke = () => { S.stand.push(B.kopie(baum.t)); if (S.stand.length > 15) S.stand.shift(); };
function loese(c) { const st = B.stueck(baum.t, c), o = new T.Group(); holz(st, o); o.position.x = baum.x; szene.add(o); S.fall.push(flugbahn(st, o)); ton.rascheln(min(1, st.g.length / 200)); }
function faellt(c) {
  merke(); const el = c.el; loese(c); B.schneide(baum.t, c); streiche(baum.holz, baum.t, c, el); S.weg = S.anfang - lebt(baum.t); S.hand = (S.hand || 0) + 1; u.wahl.value.set(-9, -9); S.wahl = null; S.schatten = true;
  setTimeout(() => { for (const k in werkzeuge) werkzeuge[k].visible = false; K.nah = 0; }, 260); stand(); weiterSchnitt();
}
// Der Ast kippt, gleitet nach außen und fällt neben die Krone. Von zwölf Wegen gewinnt der, auf dem er am wenigsten anderes Holz trifft
function flugbahn(st, o) {
  const w0 = st.g[0], n = st.g, sp = V(0, 0, 0); let ms = 0; for (const g of n) { const k = g.r * g.r + 1e-6; sp.x += g.x * k; sp.y += g.y * k; sp.z += g.z * k; ms += k; } sp.divideScalar(ms); const pk = n.filter((g, i) => i % max(1, floor(n.length / 60)) === 0 || g.r > .006).map(g => [V(g.x, g.y, g.z).sub(sp), g.r]), alle = n.map(g => [V(g.x, g.y, g.z).sub(sp), g.r]), d = V(...w0.d), raster = new Map(), key = (x, y, z) => round(x / .09) + ',' + round(y / .09) + ',' + round(z / .09); for (const g of baum.t.g) if (g.r > .0045) raster.set(key(g.x, g.y, g.z), 1);
  // Endlage: Ast liegt flach, so gedreht, dass er auf seinen Seitenzweigen ruht
  const wi0 = atan2(w0.z + d.z * .5, w0.x + d.x * .5); let best, wert = 1e9; for (let i = 0; i < 14; i++) { const wi = wi0 + (i % 7 - 3) * .32, weitR = (1.25 + .55 * (i > 6)) * (istAlt() ? 2.1 : 1), flach = new T.Quaternion().setFromUnitVectors(d, V(cos(wi), -.02, sin(wi))); let lage, y0 = 9; for (let k = 0; k < 10; k++) { const q = new T.Quaternion().setFromAxisAngle(V(cos(wi), -.02, sin(wi)).normalize(), k / 10 * 2 * PI).multiply(flach); let tief = 0; for (const [p, ra] of alle) tief = min(tief, P.copy(p).applyQuaternion(q).y - ra); if (-tief < y0) { y0 = -tief; lage = q; } }
    const ende = V(cos(wi) * weitR, y0 + .005, sin(wi) * weitR), b = { sp, ende, lage, aus: V(cos(wi), 0, sin(wi)) }; let t = 0; for (const s of [.12, .2, .3, .4, .5, .6, .7, .8, .9]) { const [pos, q] = pose(b, s); for (const [p] of pk) { P.copy(p).applyQuaternion(q).add(pos); if (raster.has(key(P.x, P.y, P.z))) t++; } } if (t + i * .2 < wert) { wert = t + i * .2; best = b; } } void V;
  o.children[0].position.copy(sp).negate(); o.userData = { ...best, t: 0, d: .55 + .28 * sqrt(max(.2, sp.y)) * 1.6, x: o.position.x }; o.stoesst = wert; return o;
}
function pose(b, s) { const q = new T.Quaternion().slerp(b.lage, glatt(s * 1.1)), a = glatt(s / .55), y = s < .12 ? 0 : ((s - .12) / .88) ** 2; return [V(misch(b.sp.x, b.ende.x, a), misch(b.sp.y, b.ende.y, y), misch(b.sp.z, b.ende.z, a)), q]; }
function fallen(dt) { for (const o of S.fall) { const b = o.userData; b.t = min(1, b.t + dt / b.d); const [p, q] = pose(b, b.t); o.position.copy(p); o.position.x += b.x; o.quaternion.copy(q); } const fertig = S.fall.filter(o => o.userData.t >= 1); if (fertig.length) { S.liegt.push(...fertig); S.fall = S.fall.filter(o => o.userData.t < 1); } }
const raeumeAuf = () => { for (const o of [...S.liegt, ...S.fall]) o.removeFromParent(); S.liegt = []; S.fall = []; S.schatten = true; };
// Was zu jedem alten Baum zu sagen ist, Winter für Winter
const RAT = { vergessen: ['Erst das tote Holz, dann oben Licht schaffen. Nie alles in einem Winter!', 'Winter 2: Wieder nur ein wenig, oben zuerst.', 'Winter 3: Von den neuen steilen Trieben bleiben nur einzelne.', 'Winter 4: Jetzt reicht ein leichter Schnitt.'], hohl: ['Dünnes totes Holz darf weg. Die Höhle bleibt, darin brüten Vögel.', 'Winter 2: Der alte Baum braucht jedes Blatt. Schneide nur wenig.', 'Winter 3: Oben etwas leichter machen, dann bricht er nicht.', 'Winter 4: Fast nichts mehr zu tun.'], gekappt: ['Lauter steile Triebe. Nur wenige dürfen bleiben, schräg nach außen.', 'Winter 2: Aus den besten Trieben werden neue Äste.', 'Winter 3: Wieder die steilsten heraus.', 'Winter 4: Eine neue Krone. Nur noch wenig schneiden.'] };
function stand() {                                                         // was der Schnitt bisher gebracht hat
  const weg = round(100 * S.weg / S.anfang), li = licht(baum.t), viel = S.art === 'hohl' ? 22 : 32; werte([[weg + ' %', 'ab', weg > viel ? 'warn' : ''], [li + ' %', 'Licht innen']]);
  satz(!S.stand.length ? istAlt() ? RAT[S.art][S.winter] : 'Tippe auf einen Ast. Was gelb leuchtet, fällt.' : weg > viel ? 'Das ist viel auf einmal. Was wird der Baum wohl tun?' : weg < 8 ? 'Schneide weiter, oder sieh nach, was der Baum daraus macht.' : 'Das reicht für dieses Jahr. Sieh nach, was der Baum daraus macht!'); nebenan([...(S.stand.length ? [['Schnitt zurück', rueck]] : []), ['Mach es für mich', gaertnerTut]]);
}
function rueck() { if (!S.stand.length || S.schneidet) return; raeumeAuf(); baum.t = S.stand.pop(); S.weg = S.anfang - lebt(baum.t); baum.zeige(); abwahl(); }
function gaertnerTut() { if (S.schneidet) return; merke(); const schon = S.anfang - lebt(baum.t); istAlt() ? B.verjuenge(baum.t, { art: S.art, schon, winter: S.winter }) : B.gaertner(baum.t, { schon }); S.weg = S.anfang - lebt(baum.t); baum.zeige(); ton.schnipp(); ton.rascheln(1); abwahl(); }
function schneiden() { S.stand = []; S.weg = 0; S.anfang = lebt(baum.t); masse([baum.t]); abwahl(); }

// ---------- Zeitsprung ----------
const bilder = () => reihe || [baum], wassertriebe = t => t.g.reduce((s, g) => s + (g.neu && g.wasser && !g.n), 0);
function ernte(t, gramm) { const e = t.ernte, gr = e.kg / max(1, e.zahl) * 1000; return [[e.zahl > 20 ? 'rund ' + round(e.zahl / 10) * 10 : e.zahl || 'kein', e.zahl < 2 ? 'Apfel' : 'Äpfel', e.zahl < 15 ? 'warn' : 'gut'], gramm ? [round(gr / 5) * 5 + ' g', 'je Apfel'] : [wassertriebe(t), 'Wassertriebe']]; }
// Bis zum Zeitpunkt z laufen. Der Satz steht von Anfang an da und bleibt. Wer vorher weitertippt, überspringt den Rest
function laufe(z, text, schild, dann, am) { S.ziel = z; S.am = am || null; S.tempo = z - S.zeit > .5 ? 1.5 : 1; if (text) satz(text); knopf(schild, () => { if (S.ziel !== null && S.zeit < S.ziel - .001) { S.zeit = S.ziel; angekommen(); } dann(); }); }
function angekommen() { S.ziel = null; const f = S.am; S.am = null; f?.(); }
function jahrAn(bauen = true) { for (const k in werkzeuge) werkzeuge[k].visible = false; u.wahl.value.set(-9, -9); S.wahl = null; K.nah = 0; raeumeAuf(); if (bauen) for (const b of bilder()) b.jahr(); masse(bilder().map(b => b.bild)); S.wuchs = true; S.zeit = 0; $('regler').hidden = false; nebenan(); werte(null); }
const HERBST = 'Was niemand pflückt, fällt ins Gras. Im November fallen die Blätter.';
function jahr() {                                                          // das erste Jahr in Ruhe: Blüte, Triebe, Ernte, Winter. Spätere Winter am alten Baum gehen schneller
  jahrAn(); const t = baum.neu, wa = wassertriebe(t), zahl = t.ernte.zahl, am = () => { werte(ernte(t, istAlt() && S.winter > 0)); ton.auf(); };
  if (istAlt()) { S.ohne = B.kopie(S.ohne || S.anfangsbaum); B.wachse(S.ohne); }
  const ende = istAlt() && S.winter < 3 ? ['Nächster Winter', () => vor1('schneiden', () => { baum.fest(); S.winter++; })] : istAlt() ? ['Vergleichen', () => vor1('vergleich', () => baum.fest(false))] : ['Drei Bäume vergleichen', () => vor1('drei')];
  const teil = S.weg / S.anfang, ergebnis = wa > 12 && zahl < 60 ? 'Die Wurzel hat Kraft für die ganze Krone. Sie steckt alles in lange, steile <b>Wassertriebe</b>.' : istAlt() && teil < .025 ? 'Du hast kaum geschnitten. Die Krone bleibt dicht, und oben kommt wieder Gewicht dazu.' : istAlt() && teil > (S.art === 'hohl' ? .22 : .32) ? `Viel Holz weg: Der Baum antwortet mit ${wa} steilen <b>Wassertrieben</b>.` : istAlt() ? { vergessen: ['Licht fällt hinein. An den Schnittstellen treiben junge Zweige: das <b>Fruchtholz</b> von morgen.', 'Unten und innen wächst wieder junges Holz.', 'Die Krone wird lichter, die Äpfel hängen tiefer.', 'Der alte Baum ist wieder jung an den Spitzen.'], hohl: ['Er blüht und trägt, obwohl sein Stamm hohl ist.', 'In der Höhle kann jetzt ein Gartenrotschwanz brüten.', 'Leichter geworden, hält er auch im Sturm.', 'So kann er noch viele Jahre stehen.'], gekappt: ['Die übrigen Triebe bekommen Licht und werden zu Ästen.', 'Noch wenig Äpfel. Neues Fruchtholz braucht zwei bis drei Jahre.', 'Die neuen Äste verzweigen sich.', 'Aus dem Besen ist wieder eine Krone geworden.'] }[S.art][S.winter] : zahl > 60 ? 'Gute Ernte. Die Äpfel sitzen am <b>Fruchtholz</b>, an kurzen Trieben mit viel Licht.' : 'Wenig Äpfel in diesem Jahr. Neues Fruchtholz braucht zwei Jahre.';
  const herbst = () => laufe(ZEIT.ernte, ergebnis, istAlt() && S.winter ? ende[0] : 'In den Winter', istAlt() && S.winter ? ende[1] : () => { werte(null); laufe(1, HERBST, ...ende); }, am);
  if (istAlt() && S.winter) return herbst();
  ton.vogel(); laufe(.232, 'Frühling: Aus den dicken <b>Blütenknospen</b> werden Blüten.', 'Weiter', () => laufe(.47, 'Sommer: Schau, wo die neuen Triebe am längsten werden!', 'Weiter', herbst));
}

// ---------- Bäume nebeneinander ----------
const radikal = t => { for (const g of B.achsen(t)) if (t.g.includes(g) && (g.ord >= 2 || g.ord === 1 && !t.leit.has(g.achse))) B.schneide(t, g); for (const g of B.achsen(t)) { let e = g, n = 0; while (B.weiter(e) && n < 12) { e = B.weiter(e); n++; } if (B.weiter(e)) B.schneide(t, B.weiter(e)); } let m = t.g[0]; while (B.weiter(m) && m.y < 2.1) m = B.weiter(m); if (B.weiter(m)) B.schneide(t, B.weiter(m)); };
const SATZ3 = [['Nie geschnitten: Er wächst und trägt, wird aber immer dichter.', 'Hoch und dicht: viele kleine Äpfel, oben erreichst du sie nicht.'], ['Mäßig geschnitten: viel Licht, guter Ertrag.', 'Kaum größer geworden: weniger Äpfel, aber größere, und alle erreichbar.'], ['Zu viel auf einmal: lauter Wassertriebe, kein Apfel.', 'Nach vier Jahren trägt er noch immer kaum.']];
function nebeneinander(l, abstand, namen, an, saetze) { baum?.weg(); raeumeAuf(); S.abstand = abstand; reihe = l.map((t, i) => new Baum(t, (i - (l.length - 1) / 2) * abstand)); S.namen = namen; S.saetze = saetze; zeigBaum(an); }
function zeigBaum(i) { aktiv = i; K.x = reihe[i].x; wahlen(S.namen, i, zeigBaum); if (S.saetze) satz(S.saetze[i]); if (S.zahlen) werte(S.zahlen[i]); platz(); }
function dreiBaeume() {
  const l = [urbaum(), urbaum(), urbaum()]; B.gaertner(l[1]); radikal(l[2]); S.zahlen = null; nebeneinander(l, 5.4, ['Gar nicht', 'Mäßig', 'Zu viel'], 1, null); masse(reihe.map(b => b.t)); satz('Dreimal derselbe Baum: gar nicht, mäßig und viel zu viel geschnitten.'); werte(null); nebenan();
  const erg = n => () => { S.saetze = SATZ3.map(s => s[n]); S.zahlen = reihe.map((b, i) => ernte(b.neu, n && i < 2)); zeigBaum(aktiv); };
  knopf('Ein Jahr weiter', () => { jahrAn(); laufe(ZEIT.ernte, 'Ein Jahr vergeht. Wechsle zwischen den drei Bäumen!', 'Drei Jahre weiter', () => { S.saetze = S.zahlen = null; for (let n = 0; n < 2; n++) for (const [i, b] of reihe.entries()) { b.fest(false); if (i === 1) B.gaertner(b.t); b.neu = B.wachse(B.kopie(b.t)); } for (const [i, b] of reihe.entries()) { b.fest(false); if (i === 1) B.gaertner(b.t); } jahrAn(); laufe(ZEIT.ernte, 'Drei Jahre später. Nur der mittlere Baum wurde jeden Winter ein wenig geschnitten.', 'Weiter', ende, erg(1)); }, erg(0)); });
}
const oben = t => t.g.reduce((s, g) => s + (g.y > 4 && !g.art ? PI * g.r * g.r * g.l * 900 : 0), 0);      // Holz über 4 m in kg, frisches Apfelholz mit 900 kg/m³ gerechnet
function vergleich() {                                                     // derselbe alte Baum nach vier Jahren: nie geschnitten und so, wie du ihn geschnitten hast
  const d = baum.t, o = S.ohne, l = [o, d], li = l.map(licht), kg = l.map(oben); for (const t of l) for (const g of t.g) g.neu = false; const besser = S.art === 'hohl' ? kg[1] < kg[0] * .9 : li[1] > li[0] + 1;
  nebeneinander(l, w < h ? 13 : 10, ['Ohne Schnitt', 'Dein Baum'], 1, [{ vergessen: o.ernte.zahl < 500 ? 'Ohne Schnitt: innen tot, oben dicht. Er trägt von Jahr zu Jahr weniger.' : 'Ohne Schnitt: innen tot, oben dicht.', hohl: 'Ohne Schnitt: Oben wird er immer schwerer. Irgendwann bricht er.', gekappt: 'Ohne Schnitt: ein Besen aus steilen Trieben.' }[S.art], besser ? { vergessen: 'Dein Baum: Licht bis innen und junges Holz an alten Ästen.', hohl: 'Dein Baum: oben leichter, mit Höhle und totem Ast als Zuhause für Tiere.', gekappt: 'Dein Baum: wenige kräftige Äste, schräg nach außen.' }[S.art] : S.art === 'hohl' ? 'Dein Baum: oben fast genauso schwer. Da ging noch etwas mehr.' : 'Dein Baum: innen kaum heller. Da ging jeden Winter noch etwas mehr.']); masse(l);
  S.zahlen = l.map((t, i) => S.art === 'hohl' ? [[round(kg[i] / 5) * 5 + ' kg', 'Holz über 4 m', i && !besser ? 'warn' : ''], ernte(t)[0]] : [[li[i] + ' %', 'Licht innen', i && besser ? 'gut' : ''], S.art === 'vergessen' ? ernte(t)[0] : ernte(t, true)[1]]); nebenan(); knopf('Weiter', ende); zeigBaum(1);
}

// ---------- Junger Baum ----------
function leit() {
  S.leit = []; S.anfang = baum.t.g.length; masse([baum.t]); werte(null); const zeig = () => { const L = S.leit, n = L.length; faerbe(baum.holz, L); let t = 'Wähle drei <b>Leitäste</b>. Sie tragen später die ganze Krone.'; if (n && n < 3) t = n === 1 ? 'Gut. Noch zwei, am besten in andere Richtungen.' : 'Noch einer. Geh um den Baum herum!'; if (n === 3) { const a = L.map(g => { const s = B.spitze(g); return atan2(s.z - g.z, s.x - g.x); }).sort((p, q) => p - q), lu = min(a[1] - a[0], a[2] - a[1], a[0] + 2 * PI - a[2]) * 180 / PI; S.gut = lu > 70; t = S.gut ? 'Gut verteilt. So bekommt jeder Ast sein eigenes Licht.' : 'Zwei zeigen fast in dieselbe Richtung. Dort wird es eng. Tausche einen, oder probiere es aus!'; } satz(t); knopf(n === 3 ? 'Pflanzschnitt' : '', pflanz); nebenan(n < 3 || !S.gut ? [['Mach es für mich', () => { S.leit = B.leitaeste(baum.t); zeig(); }]] : []); platz(); };
  S.leitTipp = g => { if (!g) return; const a = B.anfang(g); if (!a.el || !a.ord) return satz('Das ist die Mitte. Aus ihr wird der Stamm nach oben verlängert.'); const i = S.leit.indexOf(a); if (i >= 0) S.leit.splice(i, 1); else { if (S.leit.length === 3) S.leit.shift(); S.leit.push(a); } zeig(); }; zeig();
  function pflanz() { S.leitTipp = null; const L = S.leit.slice(); B.pflanzschnitt(baum.t, L, loese); baum.zeige(); ton.schnipp(); satz('Alle drei enden gleich hoch, über einer Knospe nach außen. Die Mitte darf etwas höher bleiben.'); nebenan(); knopf('Ein Jahr weiter', () => vor1('erziehen')); }
}
const ERZ = ['Aus den obersten Knospen wachsen kräftige Triebe.', 'Die Leitäste werden länger und verzweigen sich.'];
function erziehen() {
  const winter = () => { baum.fest(false); B.gaertner(baum.t); baum.zeige(); S.wuchs = false; S.zeit = 0; $('regler').hidden = true; ton.schnipp(); masse([baum.t]); S.winter++; balken(); };
  const los = (n, text) => { jahrAn(); laufe(ZEIT.ernte, text, n < 1 ? 'Winterschnitt' : 'Vier Jahre weiter', n < 1 ? () => { winter(); satz('<b>Erziehungsschnitt</b>: Leitäste und Mitte um ein Drittel kürzen, steile Triebe weg.'); knopf('Ein Jahr weiter', () => los(1, ERZ[1])); } : () => { winter(); for (let i = 0; i < 3; i++) { B.wachse(baum.t); B.gaertner(baum.t); } S.winter += 3; balken(); jahrAn(); const t = baum.neu; laufe(ZEIT.ernte, 'Sechs Jahre nach dem Pflanzen: eine Krone wie eine Pyramide, und die erste richtige Ernte.', 'Weiter', ende, () => { werte(ernte(t, true)); ton.auf(); }); }); };
  S.winter = 0; los(0, ERZ[0]);
}

// ---------- Abschluss ----------
const I = { tropfen: '<path d="M24 6c7 10 12 15 12 23a12 12 0 01-24 0c0-8 5-13 12-23z"/>', bluete: '<circle cx="24" cy="24" r="4" stroke="#ffc52e"/><path d="M24 20c-7-6-5-15 0-15s7 9 0 15M28 23c5-8 14-6 14-1s-8 8-14 1M26 28c9 2 10 11 5 13s-9-6-5-13M22 28c4 7 0 15-5 13s-4-11 5-13M20 23c-6 7-14 4-14-1s9-7 14 1"/>', saege1: '<path d="M4 20h40v9H4z"/><path d="M20 40V28" stroke="#ffc52e"/><path d="M30 6v12" stroke="#ffc52e"/>', ring: '<path d="M8 4v40M22 4v9q5 2 5 11t-5 11v9"/><path d="M33 12v24" stroke="#7ff0a8"/>', faul: '<path d="M8 4v40M24 4v14h16v11H24v15"/><circle cx="17" cy="26" r="5" stroke="#ff8d7a"/>', schere: '<circle cx="13" cy="37" r="6"/><circle cx="35" cy="37" r="6"/><path d="M17 32L33 7M31 32L15 7"/>', baum: '<path d="M24 44V22M24 30l-9-8M24 26l9-8"/><circle cx="24" cy="17" r="13" stroke="#7ff0a8"/>', apfel: '<path d="M24 16c-9-6-16 1-15 11s8 16 15 13c7 3 14-3 15-13s-6-17-15-11z" stroke="#ff8d7a"/><path d="M24 16q0-7 5-10"/>', sonne: '<circle cx="24" cy="24" r="8" stroke="#ffc52e"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" stroke="#ffc52e"/>', hoehle: '<path d="M14 44V6M34 44V6"/><ellipse cx="24" cy="22" rx="6" ry="8" stroke="#ffc52e"/>', drei: '<path d="M24 44V10M24 34L9 14M24 34l15-20" stroke="#7ff0a8"/>', uhr: '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5" stroke="#ffc52e"/>' };
const ENDE = { mitte: { frage: 'Was macht ein Apfelbaum, wenn man ihn schneidet?', antwort: 'Er treibt dort neu aus, wo Licht und Kraft sind.', punkte: [[I.schere, 'Jedes Jahr ein wenig: höchstens ein Viertel der Krone.'], [I.sonne, 'Licht innen macht Blütenknospen und große Äpfel.'], [I.baum, 'Zu viel auf einmal: lauter steile Wassertriebe.']] },
  jung: { frage: 'Wie wird aus einem jungen Baum eine gute Krone?', antwort: 'Mit drei Leitästen und einer Mitte.', punkte: [[I.drei, 'Drei Leitäste, rundum verteilt, schräg nach oben.'], [I.schere, 'In den ersten Wintern kürzen: So werden sie dick und stark.'], [I.apfel, 'Erst das Gerüst, dann die Ernte.']] },
  knospe: { frage: 'Wo setzt man die Schere an?', antwort: 'Kurz über einer Knospe, die nach außen zeigt.', punkte: [[I.schere, 'Ein halber Zentimeter Abstand. Näher vertrocknet sie, weiter bleibt ein totes Stück.'], [I.tropfen, 'Schräg, damit der Regen von der Knospe wegläuft.'], [I.bluete, 'Dicke, runde Knospen stehen lassen: Sie blühen.']] },
  ast: { frage: 'Wie sägt man einen dicken Ast ab?', antwort: 'In drei Schnitten, der letzte am Astring.', punkte: [[I.saege1, 'Erst von unten ansägen, dann ein Stück weiter außen von oben.'], [I.ring, 'Den Rest am Astring absägen, der Wulst bleibt dran.'], [I.faul, 'Kein Stummel und nicht bündig: Sonst fault der Stamm.']] },
  alt: { frage: 'Kann man einen alten Baum verjüngen?', antwort: 'Ja, aber nur langsam, über mehrere Winter.', punkte: [[I.uhr, 'Jeden Winter nur ein Stück. Große Wunden heilen schlecht.'], [I.sonne, 'Von oben Licht schaffen, dann wächst innen junges Holz.'], [I.hoehle, 'Höhlen und starkes totes Holz sind ein Zuhause für Tiere.']] } };
const MEHR = { mitte: 'Ganzer Baum', knospe: 'Knospe', ast: 'Dicker Ast', jung: 'Junger Baum', alt: 'Alte Bäume' }, NACH = { mitte: ['knospe', 'ast'], knospe: ['ast', 'mitte'], ast: ['knospe', 'alt'], jung: ['knospe', 'mitte'], alt: ['ast', 'jung'] };
function zu() { const k = $('karte'); k.hidden = true; document.body.classList.remove('tafelauf'); platz(); }
function ende() { ton.fertig(); weit($('unten'), 1); const da = istAlt() ? 'alt' : S.art, mehr = NACH[da], zuBaum = a => async () => { zu(); await nimm(a === 'alt' ? 'vergessen' : a); }; oeffne($('karte'), { ...ENDE[da], mehr: [...mehr.map(n => [n, MEHR[n]]), ['belege', 'Was ist belegt?']] }, { zurueck: zu, fertig: heim, ...Object.fromEntries(Object.keys(MEHR).map(n => [n, zuBaum(n)])), belege }); }
function belege() { const k = $('karte'); k.innerHTML = `<button class="zu" aria-label="Schließen">✕</button><h2 id="karte-titel">Was ist belegt?</h2><p>Nachgelesen: Starker Schnitt gibt wenige, kräftige Triebe. Höchstens ein Viertel bis ein Drittel der Krone im Jahr. Alte Bäume über zwei bis drei Jahre verteilt schneiden. Große Wunden schließt ein Apfelbaum schlecht. Dicke Äste erst von unten ansägen, den Rest am Astring: Bündig geschnitten fault der Stamm schneller. Schnitt rund einen halben Zentimeter über einer Knospe nach außen, schräg von ihr weg. Blütenknospen sind dicker und flaumig, Blattknospen schmal. In Spechthöhlen brüten Gartenrotschwanz und Wendehals, in großen Höhlen der Steinkauz.</p><p>Gerechnet: Wuchs, Licht, Zahl und Gewicht der Äpfel. Ein einfaches Modell verteilt die Kraft der Wurzel auf die Knospen. Echte Bäume weichen davon ab, je nach Sorte, Boden und Wetter. Wie schnell Wunden zuwachsen und faulen, ist gezeichnet, nicht gemessen.</p><small>Quellen: Landesanstalt für Weinbau und Gartenbau Bayern (Infoschrift 3164), Dienstleistungszentrum Ländlicher Raum Rheinpfalz (Grünes Blatt 4/2009), Stadt Stuttgart (Kronenpflege älterer Obstbäume), Deutscher Verband für Landschaftspflege (Baummikrohabitate), Royal Horticultural Society (Blütenknospen), Obst- und Baumberatung der Universitäten North Dakota, Clemson, Cornell, Florida, Colorado und Penn State.</small>`; k.scrollTop = 0; k.querySelector('.zu').onclick = ende; }

// ---------- Ablauf ----------
const START = { knospe: 'Ganz nah an einem Zweig im Februar. Überall sitzen Knospen.', ast: 'Ein dicker Ast muss weg. So einer reißt beim Sägen leicht aus.', mitte: 'Februar. Zwei Jahre hat diesen Apfelbaum niemand geschnitten.', jung: 'Februar. Dieser Apfelbaum kommt frisch aus der Baumschule.', vergessen: 'Ein alter Apfelbaum. Seit 25 Jahren hat ihn niemand geschnitten.', hohl: 'Ein Ast ist ausgebrochen, der Stamm ist hohl. Der Baum lebt trotzdem.', gekappt: 'Vor sechs Jahren hat jemand alle Äste abgesägt. Das kam dabei heraus.' }, MITTE = [['mitte', 'Ganzer Baum'], ['knospe', 'Knospe'], ['ast', 'Dicker Ast']], istNah = () => S.art === 'knospe' || S.art === 'ast', ALTE = [['vergessen', 'Vergessen'], ['hohl', 'Hohl'], ['gekappt', 'Gekappt']];
const istNahArt = a => a === 'knospe' || a === 'ast';
async function nimm(art) { if (S.laedt) return; S.laedt = true; if (art !== S.art && !ALT && !WEGE[art]) satz('Der alte Baum wird geholt …'); await new Promise(f => setTimeout(f, 20)); N.weg(); const t = istNahArt(art) ? urbaum() : await hole(art); S.laedt = false; S.art = art; if (reihe) { reihe.forEach(b => b.weg()); reihe = null; } baum?.weg(); K.x = 0; K.zoom = 1; baum = new Baum(t); S.anfangsbaum = istAlt() ? B.kopie(t) : null; S.ohne = null; S.spur = []; if (art === 'hohl') K.a = -.94; else K.a = .12; K.b = .045; baum.o.visible = !istNah(); if (istNah()) { N[art](); neuEin = true; } feinheit(); gehe('start'); }
function start() { S.winter = 0; S.stand = []; satz(START[S.art]); werte(null); wahlen(['Jung', 'Erwachsen', 'Alt'], istAlt() ? 2 : S.art === 'jung' ? 0 : 1, i => nimm(['jung', 'mitte', istAlt() ? S.art : 'vergessen'][i])); { const l = istAlt() ? ALTE : S.art === 'jung' ? null : MITTE; wahlen(l && l.map(q => q[1]), l ? l.findIndex(q => q[0] === S.art) : -1, i => nimm(l[i][0]), 'arten'); } nebenan(); knopf(S.art === 'ast' ? 'Sägen' : S.art === 'knospe' ? 'Hinsehen' : 'Schneiden', () => vor1(weg()[1])); }
const schirm = p => { P.copy(p).project(kam); return [(P.x + 1) / 2 * w, (1 - P.y) / 2 * h]; }; N = nah({ S, K, szene, W, kam, ton, $, satz, knopf, nebenan, wahlen, werte, laufe, schirm, weiter: n => S.schritt === n ? gehe(n) : vor1(n), ende: () => ende() });
const TUN = { start, schneiden, jahr, drei: dreiBaeume, leit, erziehen, vergleich, auge: N.auge, setzen: N.setzen, saegen: N.saegen };
function gehe(n) { S.schritt = n; document.body.classList.toggle('idle', n === 'start'); S.wuchs = false; S.ziel = S.am = null; S.zeit = 0; S.leitTipp = null; S.zahlen = S.saetze = null; $('regler').hidden = true; S.regler = null; if (n !== 'start') { wahlen(null); wahlen(null, 0, null, 'arten'); } $('zurueck').hidden = n === 'start'; raeumeAuf(); TUN[n](); balken(); platz(); masse(bilder().map(b => b.bild)); }
// Einen Schritt weiter. Der alte Zustand bleibt liegen, damit „Zurück“ genau dorthin führt
function vor1(n, tu) { S.spur.push({ schritt: S.schritt, t: baum.t, winter: S.winter, ohne: S.ohne, stand: S.stand, weg: S.weg, anfang: S.anfang }); tu?.(); gehe(n); }
$('los').onclick = () => { ton.start(); weiterTun?.(); };
$('zurueck').onclick = () => {
  if (S.schneidet || S.laedt) return; if (S.wahl) return abwahl(); const n = S.schritt;
  const z = S.spur.pop(); if (!z || z.schritt === 'start' || S.art === 'jung') return nimm(S.art); if (N.an) return gehe(z.schritt);
  if (reihe) { reihe.forEach(b => b.weg()); reihe = null; K.x = 0; } else baum.weg();
  const { schritt, t, ...alt } = z; baum = new Baum(t); S.winter = alt.winter; S.ohne = alt.ohne; gehe(schritt); if (schritt === 'schneiden') { Object.assign(S, alt); abwahl(); }
};
$('zeit').oninput = e => { if (S.regler) return S.regler(+e.target.value); S.ziel = null; S.zeit = +e.target.value; if (S.am && S.zeit > ZEIT.ernte - .02) angekommen(); };
$('ton').onclick = () => { ton.start(); ton.schalte(!ton.an); $('ton').setAttribute('aria-pressed', ton.an); };

// ---------- Finger ----------
const F = new Map(); let weg0 = 0, ab = 0;
cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch { } F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 1) { weg0 = 0; ab = performance.now(); } });
cv.addEventListener('pointermove', e => { const p = F.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; weg0 += abs(dx) + abs(dy); if (F.size === 2) { const [q] = [...F].filter(([k]) => k !== e.pointerId).map(x => x[1]), a = hypot(p[0] - q[0], p[1] - q[1]), b = hypot(e.clientX - q[0], e.clientY - q[1]); K.zoom = min(5, max(.8, K.zoom * b / max(20, a))); weg0 += 99; } else if (weg0 > 7) { K.a -= dx * .0075; K.b = min(1.1, max(-.06, K.b + dy * .005)); } p[0] = e.clientX; p[1] = e.clientY; });
const los = e => { const da = F.delete(e.pointerId); if (da && e.type === 'pointerup' && weg0 < 9 && performance.now() - ab < 600) tipp(e.clientX, e.clientY); }; cv.addEventListener('pointerup', los); cv.addEventListener('pointercancel', los);
cv.addEventListener('wheel', e => { e.preventDefault(); K.zoom = min(5, max(.8, K.zoom * exp(-e.deltaY * .0016))); }, { passive: false });
function tipp(X, Y) { ton.start(); if (S.schneidet) return; if (N.an) return N.tipp?.(X, Y); if (S.schritt === 'start') return; if (S.schritt === 'schneiden') waehle(treffer(X, Y)); else if (S.leitTipp) S.leitTipp(treffer(X, Y)); }

// ---------- Bildschleife ----------
let zs = -1; function bewege(dt) {
  if (S.wuchs && S.ziel !== null) { const v = (S.zeit < .16 ? .1 : S.zeit < .26 ? .04 : S.zeit < .47 ? .06 : S.zeit < .66 ? .07 : .1) * S.tempo; S.zeit = min(S.ziel, S.zeit + dt * v); if (S.zeit >= S.ziel) angekommen(); }
  if (S.wuchs) { $('zeit').value = S.zeit; $('zwert').textContent = MON[min(11, floor(S.zeit * 12 + .15)) % 12]; }
  u.t.value = S.zeit; u.wind.value += dt; W.setze(S.zeit); schnittLauf(dt); fallen(dt); kamera(dt); if (N.an) N.bewege(dt); if (reihe) for (const b of reihe) b.o.visible = abs(b.x - ist.z.x) < S.abstand * 1.5;
  if (S.zeit !== zs || S.schatten || S.fall.length || S.schneidet || S.wahl) { r.shadowMap.needsUpdate = true; zs = S.zeit; S.schatten = false; } r.render(szene, kam);
}
let vor = 0; function schleife(z) { requestAnimationFrame(schleife); const roh = z - vor, dt = min(.05, max(.001, roh / 1000)); vor = z; bewege(dt); if (N.an && roh < 400) { traeg += roh > 45 ? 1 : traeg > 0 ? -1 : 0; if (traeg > 14 && stufe > .5) { stufe *= .8; traeg = 0; feinheit(); } } }
addEventListener('resize', passe); new ResizeObserver(() => platz()).observe($('unten'));
setTimeout(async () => { { const t = urbaum(), g = new T.Group(); B.wachse(t); holz(t, g); laub(t, g); fern = ferne(r, szene, g); g.traverse(e => e.geometry?.dispose()); } const f = document.querySelector('.npm-fuss'); if (f) $('unten').append(f); passe(); await nimm('mitte'); passe(); document.body.classList.remove('m-los'); requestAnimationFrame(schleife); }, 30);
