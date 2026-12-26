// Achterbahn: Ablauf, Kameras, Anzeigen. Die Fahrt ist vorab gerechnet, jedes Bild folgt allein aus der Zeit t.
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {rechne, spur, bei, lies, G, WL, WS, VS, VORN, SEIT, HERZ} from './physik.js?v=41f00d09';
import {U, Schatten} from './licht.js?v=41f00d09';
import {lade} from './lade.js?v=41f00d09';
import {himmel, ferne, boden, wasser, baeume, gras} from './land.js?v=41f00d09';
import {baueSzene, umweltkarte} from './szene.js?v=41f00d09';
import {Nach} from './nach.js?v=41f00d09';
import {Ton} from './ton.js?v=41f00d09';
import {daneben, ueberblick, ANLAUF} from './orte.js?v=41f00d09';
const body = document.body.classList, $ = i => document.getElementById(i), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const phone = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, komma = (x, n = 0) => x.toFixed(n).replace('.', ',').replace('-', '−');
{ const p = document.createElement('canvas').getContext('webgl2'); if (!p) { const g = $('go'); g.textContent = 'Dieses Gerät kann die 3D-Ansicht nicht zeigen (WebGL 2 fehlt).'; g.style.cssText += ';white-space:normal;height:auto;padding:12px 18px;line-height:1.3'; throw new Error('WebGL 2 fehlt'); } p.getExtension('WEBGL_lose_context')?.loseContext(); }
const ren = new THREE.WebGLRenderer({canvas: $('gl'), antialias: false, depth: false, powerPreference: 'high-performance'}); ren.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, .15, 30000), cam2 = cam.clone(), nach = new Nach(ren), ton = new Ton();
const klein = ren.capabilities.maxTextureSize < 8192 || (navigator.deviceMemory && navigator.deviceMemory < 4);
// Stufen der Güte: Bildpunkte, Kantenglättung, Proben der Bewegungsunschärfe
const STUFEN = [[phone ? 1.75 : 1.6, 4, phone ? 12 : 16], [1.4, 4, 9], [1.15, 4, 8], [1, 2, 7], [.85, 0, 6], [.7, 0, 5]], guete = {st: klein ? 2 : 0, L: [], m0: 0, grenze: 23}; guete.anf = guete.st;
function groesse() { const w = innerWidth, h = innerHeight, [d, p, n] = STUFEN[guete.st], r = Math.min(devicePixelRatio || 1, d); ren.setPixelRatio(r); ren.setSize(w, h, false); cam.aspect = w / h; nach.groesse(Math.floor(w * r), Math.floor(h * r), p); nach.u.n.value = n; sperr = ['sicht', 'mess', 'zeile', 'knopf', 'werte'].map(i => $(i).getBoundingClientRect()); kurveZeichnen(); }

// ---- Zustand ----
const MASSE = 60, par = {form: 'tropfen', tempo: 1}, erg = {}; let R, sz, wald, land, wiese, t = 0, lauf = 1, laeuft = false, blick = 'vorn', kraefte = false, gezeigt = false, haltBei = null, fertig = false, kamm, schnell = 0;
let sanft = calm; if (calm) { $('ruettel').hidden = false; $('ruettel').onclick = () => { sanft = !sanft; $('ruettel').setAttribute('aria-pressed', !sanft); }; }      // Gerät wünscht weniger Bewegung: ohne Rütteln, auf der Startseite zuschaltbar
let platz = 0, deckt = [0, 0];      // platz 1, wenn eine Karte offen ist: Das Bild rückt dann um die Hälfte dessen zur Seite, was sie links oder unten verdeckt
const frei = {ax: 0, ay: 0, r: 1, vorn: [0, 0]};
// Überschläge: Name, Bauteil (−1 erster Looping, sonst Nummer in m.el), Scheitel (Nummer in der Liste des Bauteils)
const TEILE = [['Looping', -1], ['Schraube', 0], ['Cobra', 1], ['Looping', 2], ['Korkenzieher', 3], ['Korkenzieher', 4], ['Hügel', 5]];
function fahrt(form, tempo) {      // einmal rechnen, dann merken (nur im Speicher)
  const k = form + tempo; if (erg[k]) return erg[k]; const W = sz.B[form], m = sz.B.m, r = spur(rechne(W, {tempo, start: sz.kuppe - ANLAUF})), a = W.s(m.lA) - 6, e = W.s(W.ende), n = r.S.length; r.nMax = -9; r.yOben = -9; r.vMax = 0; r.kopf = [];
  const wo = m.el.map(x => [W.s(W.ende + x[1]), W.s(W.ende + x[x.length - 1])]), ab = r.teile = TEILE.map(() => [0, 0]); let wann = 0, tief = 0;
  for (let i = 0; i < n; i++) { const s = r.S[i], [h, , , oben] = r.H[i], x = i * r.dt; if (r.V[i] > r.vMax && s < a + 20) { r.vMax = r.V[i]; r.tSchnell = x; }
    if (s > a && s < e + 6 && r.V[i] > 0) { if (r.N[i][0] > r.nMax) { r.nMax = r.N[i][0]; r.tMax = x; } if (h[1] > r.yOben && oben < 0) { r.yOben = h[1]; r.tOben = x; r.nOben = r.N[i][0]; r.vOben = r.V[i]; } } if (r.tLoop === undefined && s > a) r.tLoop = x; if (s < e) r.tEnde = x; if (s < r.b0) r.tBrems = x;
    // kopfüber: jedes Mal, wenn der Sitz nach unten zeigt, der tiefste Stand
    if (oben < -.25) { if (oben < tief) { tief = oben; wann = x; } } else if (tief < -.7) { r.kopf.push(wann); tief = 0; } else tief = 0;
    TEILE.forEach(([, j], c) => { const [x0, x1] = j < 0 ? [a + 6, e] : wo[j]; if (s + VS > x0 && s + VS < x1) { ab[c][0] ||= x; ab[c][1] = x; } }); }
  if (r.durch) { const [x0, x1] = ab[1]; r.tSchraube = r.kopf.find(x => x > x0 && x < x1); r.nSchraube = bei(r, r.tSchraube).n[0]; } return erg[k] = r;
}
function neu() { R = fahrt(par.form, par.tempo); if (sz.form !== par.form) sz.waehle(par.form); t = cl(t, 0, R.ende); kammBauen(); kurveZeichnen(); }

// ---- Laden ----
function umgebung() { const o = V(40, 14, 10); wald.rundum(o); scene.environment = umweltkarte(ren, scene, o); }
async function laden() {
  const L = await lade(ren, klein, x => { $('go').textContent = `Lädt … ${Math.round(x * 90)} %`; }), S = new Schatten(klein || phone); S.fest(ren, []); S.zug(ren, [], V(0, -500, 0));
  himmel(scene); ferne(scene, L.D.ferne); { const W = lies(L.weg).tropfen, P = []; for (let s = 0; s < W.L; s += 12) P.push(W.bei(s).p); land = boden(scene, L.D.nah, P); } wasser(scene); wald = baeume(scene, L.D, L.zweige); umgebung();
  await new Promise(r => setTimeout(r, 0)); sz = await baueSzene(ren, scene, L.D, L.weg, L.st, land, S, klein); sz.kuppe = rechne(sz.B.tropfen).kuppe; wiese = gras(scene, sz, land, klein || phone); pfeileBauen(); neu(); groesse(); t = R.tOben; ren.setRenderTarget(nach.ziel); ren.compile(scene, cam); ren.setRenderTarget(null);
}
// ---- Zeichen im Raum: Kraftpfeile im Schwerpunkt, Bahn ohne Schiene, Krümmungskreis, Kamm der Sitzkraft ----
const PF = {}, FARBE = {S: 0x4fe3a5, G: 0xf6f3ec, O: 0xffd76a}; let punkte, ring;
const zeichen = (f, o = {}) => new THREE.MeshBasicMaterial({color: f, toneMapped: false, depthTest: false, transparent: true, opacity: .96, ...o});
const SCHARF = {blending: THREE.CustomBlending, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.ZeroFactor};      // Deckung 0 im Bild: nach.js verwischt sie nicht
function pfeileBauen() {
  for (const k of ['S', 'G']) { const g = new THREE.Group(), m = zeichen(FARBE[k], SCHARF), d = zeichen(0x0a1230, {opacity: .55, ...SCHARF}), s = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 14).translate(0, .5, 0), m), h = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 20).translate(0, .5, 0), m), s2 = new THREE.Mesh(s.geometry, d), h2 = new THREE.Mesh(h.geometry, d); s2.renderOrder = h2.renderOrder = 20; s.renderOrder = h.renderOrder = 21; g.add(s2, h2, s, h); g.visible = false; scene.add(g); PF[k] = {g, s, h, s2, h2}; }
  punkte = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), zeichen(FARBE.O), 22); punkte.renderOrder = 19; punkte.frustumCulled = false; punkte.visible = false; ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 90), zeichen(FARBE.O, {opacity: .8, ...SCHARF})); ring.renderOrder = 18; ring.visible = false; scene.add(punkte, ring);
}
function pfeil(k, ort, ri, l, dick) {
  const p = PF[k], e = $('l' + k); p.g.visible = l > .05; if (l <= .05) { e.hidden = true; return; } p.g.position.copy(ort); p.g.quaternion.setFromUnitVectors(V(0, 1, 0), ri); const kopf = Math.min(l * .55, dick * 6), rd = dick * .35;
  p.s.scale.set(dick, l - kopf, dick); p.h.scale.set(dick * 2.5, kopf, dick * 2.5); p.h.position.y = l - kopf; p.s2.scale.set(dick + rd, l - kopf, dick + rd); p.h2.scale.set(dick * 2.5 + rd * 2, kopf + rd * 2.4, dick * 2.5 + rd * 2); p.h2.position.y = l - kopf - rd; schild(e, ort.clone().addScaledVector(ri, l * (k === 'S' ? .92 : 1.02)), 1.8);
}
function schild(e, p, rand = 1.1) { const q = p.project(cam); e.hidden = q.z > 1 || Math.abs(q.x) > rand || Math.abs(q.y) > rand; if (!e.hidden) e.ort = [cl((q.x * .5 + .5) * innerWidth + 14, 4, innerWidth - 110), cl((-q.y * .5 + .5) * innerHeight - 9, 60, innerHeight - 40)]; }
let sperr = [];      // Rechtecke der Knöpfe und Anzeigen: Schilder weichen ihnen aus
function schilder() { const da = [], karte = platz ? $('karte').hidden ? $('wahl') : $('karte') : 0, R4 = karte ? [sperr[0], karte.getBoundingClientRect(), ...(innerHeight > 480 ? [sperr[4]] : [])] : sperr; for (const n of ['lS', 'lG', 'lR', 'lO']) { const e = $(n), neben = n > 'lG' && n !== 'lS'; if (e.hidden) continue; let [x, y] = e.ort; R4.forEach((r, i) => { if (e.hidden || (!neben && (i > 3 || (i && karte))) || x + (neben ? 88 : 62) < r.left || x > r.right || y + 18 < r.top || y > r.bottom) return; if (neben) e.hidden = true; else if (r.top < innerHeight / 2) x = r.left - 66; else y = r.top - 24; }); if (e.hidden) continue; const nah = k => da.find(d => Math.abs(d[0] - x) < 96 && Math.abs(d[1] - k) < 20), hit = nah(y); if (hit) { y = hit[1] + (y >= hit[1] ? 21 : -21); if (nah(y)) y = Math.max(...da.map(d => d[1])) + 21; } da.push([x, y]); e.style.transform = `translate(${x}px,${y}px)`; } }
function kammBauen() {      // im Überblick: an jeder Stelle so hoch, wie der Sitz drückt
  if (kamm) { scene.remove(kamm.g); kamm.f.geometry.dispose(); kamm.r.geometry.dispose(); } const P = [], I = [], Q = [], J = [], ab = R.tLoop - .8, bis = R.durch ? R.tBrems : R.ende, i0 = Math.floor(ab / R.dt), i1 = Math.floor(bis / R.dt), KL = 2.3; let n = 0;
  for (let i = i0; i < i1; i += 4) { const [h, , , , u] = R.H[i], o = h.map((x, c) => x + u[c] * R.N[i][0] * KL); P.push(...h, ...o); if (n) I.push(2 * n - 2, 2 * n - 1, 2 * n + 1, 2 * n - 2, 2 * n + 1, 2 * n); n++; }
  const g = new THREE.Group(), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I); const f = new THREE.Mesh(geo, zeichen(FARBE.S, {opacity: .34, side: THREE.DoubleSide, depthTest: true, depthWrite: false}));
  for (let k = 0; k < n; k++) { const a = P.slice(6 * k + 3, 6 * k + 6), h = P.slice(6 * k, 6 * k + 3), d = a.map((x, c) => x - h[c]), l = Math.hypot(...d) || 1; Q.push(...a, ...a.map((x, c) => x - d[c] / l * Math.min(.22, l))); if (k) J.push(2 * k - 2, 2 * k - 1, 2 * k + 1, 2 * k - 2, 2 * k + 1, 2 * k); }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g2.setIndex(J); const r = new THREE.Mesh(g2, zeichen(FARBE.S, {side: THREE.DoubleSide, depthTest: true})); f.renderOrder = 12; r.renderOrder = 13; f.frustumCulled = r.frustumCulled = false; g.add(f, r); g.visible = false; scene.add(g); kamm = {g, f, r, ab, n, sch: R.dt * 4};
}
// ---- Kameras ----
const rausch = (s, a, b, c) => Math.sin(s * a) * .5 + Math.sin(s * b + 1.7) * .32 + Math.sin(s * c + .6) * .25;
function kamera(tt, k) {
  const hoch = innerHeight > innerWidth, b = bei(R, tt), W = R.W; k.up.set(0, 1, 0); let fov, near = .15;
  if (blick === 'vorn') {
    const w = W.wagen(b.s + WS(0)), L = (x, y, z) => V(...[0, 1, 2].map(i => w.p[i] + w.r[i] * x + w.u[i] * y - w.t[i] * z)), g = b.n[0], ru = (sanft ? .15 : 1) * Math.pow(cl(b.v / 30, 0, 1.08), 1.4), s = b.s;
    const auge = L(-SEIT + rausch(s, 1.9, 4.3, 7.7) * .010 * ru - b.n[2] * .03, 1.70 - .022 * cl(g - 1, -1.2, 5) + rausch(s + 9, 2.3, 5.1, 8.9) * .013 * ru, -VORN - .06 + b.n[1] * .02), vq = W.bei(b.s + VS + 6 + b.v * .16), ziel = V(...[0, 1, 2].map(i => vq.p[i] + vq.u[i] * 1.25 - w.r[i] * SEIT * .5));
    const d0 = V(...w.t), d = ziel.sub(auge).normalize().lerp(d0, .42).normalize(), up = V(...w.u).lerp(V(...vq.u), .35).normalize(), re = d.clone().cross(up).normalize(); up.copy(re).cross(d).negate().negate();
    d.applyAxisAngle(re, -.10 - .012 * cl(g - 1, -1, 5) + rausch(s + 3, 2.1, 4.9, 9.7) * .0050 * ru + frei.vorn[1]); d.applyAxisAngle(up, rausch(s + 5, 1.7, 4.1, 8.3) * .0042 * ru + frei.vorn[0]); up.applyAxisAngle(d, rausch(s + 7, 1.3, 3.7, 7.9) * .0075 * ru);
    k.position.copy(auge); k.up.copy(up); k.lookAt(auge.clone().add(d)); fov = mix(hoch ? 88 : 72, hoch ? 106 : 94, ss(6, 31, b.v)); near = .09;
  } else { const nah = blick === 'daneben', o = (nah ? daneben : ueberblick)(R, tt, frei, hoch), [x, y, z] = o.ort; k.position.set(x, Math.max(y, land.hoehe(x, z) + (nah ? .5 : 1.6), nah ? .6 : 3), z); k.lookAt(...o.ziel); fov = o.fov; if (!nah) near = .5; }
  k.fov = fov; k.near = near; k.aspect = cam.aspect; const vs = blick === 'vorn' ? 0 : platz; if (vs > .002) k.setViewOffset(innerWidth, innerHeight, hoch ? 0 : -vs * deckt[0] / 2, hoch ? vs * deckt[1] / 2 : 0, innerWidth, innerHeight); else k.clearViewOffset(); k.updateProjectionMatrix(); k.updateMatrixWorld(); return b;
}
// ---- Ein Zeitpunkt ----
// Wie dicht die Bäume gezeichnet werden. Senkt die Güteleiter die Stufe, geht das langsam, damit der Wald nicht springt.
const DICHT = [phone ? .9 : 1, .65]; let dicht = DICHT[klein ? 1 : 0]; const laubig = () => dicht += (DICHT[klein || guete.st > 2 ? 1 : 0] - dicht) * .02;
function zeige(tt, laufend) {
  const b = kamera(tt, cam), W = R.W, vor = blick === 'vorn'; U.t.value = tt; U.wind.value = 1; const last = r => bei(R, tt - .12 - (r < 2 ? r * 1.22 : (r >> 1) * WL + (r & 1) * 1.22) / Math.max(4, Math.abs(b.v))).n[0]; sz.zug.stelle(W, b.s, tt, last, b.v); sz.zug.zeichne(true, 3); sz.zug.blind(false); sz.S.zug(ren, [sz.zug.g], sz.zug.ort(1, 0, .8, 0)); sz.zug.blind(vor); const ab = cam.position.distanceTo(sz.zug.ort(2, 0, .8, 0)); sz.zug.zeichne(phone || ab > 26, vor && Math.abs(frei.vorn[0]) < .9 ? 0 : undefined);
  sz.bahn.sicht(cam.position, phone ? 32 : 55); wald.waehle(cam, laubig());
  wiese.waehle(cam); zeichenStellen(b, tt); schilder(); return b;
}
// Bewegung des Schwerpunkts zum Zeitschritt i: Tempo v, Beschleunigung a quer zur Fahrt, Radius r. Er fährt im Looping weiter innen als die Räder, darum etwas langsamer.
function eigen(i) { const [, f, T] = R.H[i], tv = V(...T), a = V(...f).multiplyScalar(G).add(V(0, -G, 0)); a.addScaledVector(tv, -a.dot(tv)); const j0 = Math.max(0, i - 3), j1 = Math.min(R.H.length - 1, i + 3), v = Math.hypot(...[0, 1, 2].map(c => R.H[j1][0][c] - R.H[j0][0][c])) / ((j1 - j0) * R.dt); return {v, a, r: v * v / Math.max(.01, a.length())}; }
function zeichenStellen(b, tt) {
  const an = kraefte && blick !== 'vorn' && !body.contains('idle'), nah = blick === 'daneben'; kamm.g.visible = an && !nah; if (kamm.g.visible) { const nr = x => Math.max(0, Math.min(kamm.n - 1, Math.floor((x - kamm.ab) / kamm.sch))), k0 = nr(tt - 5.4), k = nr(tt) - k0; kamm.f.geometry.setDrawRange(k0 * 6, k * 6); kamm.r.geometry.setDrawRange(k0 * 6, k * 6); }
  punkte.visible = ring.visible = false; $('lO').hidden = $('lR').hidden = true; if (!an) { for (const k of ['S', 'G']) { PF[k].g.visible = false; $('l' + k).hidden = true; } return; }
  const o = sz.zug.ort(0, nah ? -SEIT : 0, HERZ, -VORN), i = Math.min(R.H.length - 1, Math.round(tt / R.dt)), [, , T] = R.H[i], n = b.n[0], hk = innerHeight > innerWidth, gr = nah ? hk ? .46 : .56 : 2.3, di = nah ? .030 : .20; $('lS').textContent = b.n[0] < 0 ? 'Bügelkraft' : 'Sitzkraft'; pfeil('S', o, V(...R.W.wagen(b.s + WS(0)).u).multiplyScalar(Math.sign(n) || 1), Math.abs(n) < .08 ? 0 : Math.abs(n) * gr, di); if (Math.abs(n) < .35) $('lS').hidden = true; pfeil('G', o, V(0, -1, 0), gr, di);
  const {v: vh, r, a} = eigen(i), tv = V(...T);
  if (!nah && r < 40 && ($('karte').hidden || fn > 2) && b.v > 4 && [0, 3].some(j => tt > R.teile[j][0] - .3 && tt < R.teile[j][1])) {      // Krümmungskreis nur in den Loopings, dort liegt er in der Bildebene
    a.normalize(); ring.visible = true; ring.position.copy(o).addScaledVector(a, r); ring.scale.set(r, r, Math.max(6, r)); ring.quaternion.setFromUnitVectors(V(0, 0, 1), tv.clone().cross(a).normalize()); $('lR').textContent = `Radius ${komma(r, laeuft ? 0 : 1)}\u00a0m`; schild($('lR'), ring.position.clone()); }
  if (!laeuft && b.v > 5 && (!R.durch || tt < R.tBrems)) { const M = new THREE.Matrix4(), v = tv.multiplyScalar(vh), q = nah ? .055 : cam.position.distanceTo(o) * Math.tan(cam.fov / 114.6) * (hk ? .011 : .014); let z = 0, letzt; for (let k = 1; k <= 22; k++) { const x = k * (nah ? .06 * Math.min(1, cam.aspect) : .11), p = o.clone().addScaledVector(v, x); p.y -= G / 2 * x * x; if (p.y < Math.max(0, land.hoehe(p.x, p.z))) break; M.makeScale(q, q, q).setPosition(p); punkte.setMatrixAt(z++, M); const X = p.clone().project(cam).x; if (k <= 12 && X > -.95 && X < 1 - 220 / innerWidth) letzt = p; } punkte.count = z; punkte.instanceMatrix.needsUpdate = true; punkte.visible = z > 2; if (punkte.visible && letzt) schild($('lO'), letzt); }
}
// ---- Anzeigen ----
const ueberBoden = s => { const {p} = R.W.wagen(s + WS(0)); return Math.max(0, Math.round(p[1] - Math.max(0, land.hoehe(p[0], p[2])))); };      // Gleis über Wiese oder Wasser
function anzeigen(b) {
  const n = b.n[0], kg = Math.max(0, n) * MASSE; $('wv').textContent = Math.round(Math.abs(b.v) * 3.6); $('wh').textContent = ueberBoden(b.s); $('kg').textContent = Math.round(kg); 
  $('mal').textContent = n < -.12 ? 'Der Bügel hält' : n < .2 ? 'fast schwerelos' : n < .93 ? 'leichter' : n < 1.08 ? 'normal schwer' : komma(n, 1) + '-mal so schwer'; $('kraefte').classList.toggle('hoch', n > 5.5);
  for (const [i, x] of [[1, Math.max(0, n)], [2, 1]]) { $('b' + i).style.width = cl(x / 7) * 100 + '%'; $('n' + i).textContent = Math.round(x * MASSE * G / 10) * 10 + '\u00a0N'; } $('nadel')?.setAttribute('transform', `rotate(${(wi(kg) * 180 / Math.PI + 90).toFixed(1)} 60 60)`);
}
const SK = 500, wi = kg => (-225 + 270 * cl(kg / SK, 0, 1.02)) * Math.PI / 180;
function waageBauen() {
  let h = '<circle cx="60" cy="60" r="57" fill="#0d1a3a" fill-opacity=".82" stroke="#4a62ab" stroke-width="2"/>'; const P = (w, r) => [60 + Math.cos(w) * r, 60 + Math.sin(w) * r].map(x => x.toFixed(1)).join(' ');
  for (let k = 0; k <= SK; k += 20) { const w = wi(k), g = k % 100 === 0; h += `<path d="M${P(w, 53)}L${P(w, g ? 44 : 49)}" stroke="#f4f7ff" stroke-width="${g ? 2.2 : 1}" stroke-opacity="${g ? 1 : .6}"/>`; if (g) { const [x, y] = P(w, 33).split(' '); h += `<text x="${x}" y="${+y + 4}" text-anchor="middle" font-size="12.500" font-weight="600" fill="#f4f7ff" font-family="Barlow Condensed,sans-serif">${k}</text>`; } }
  const w = wi(MASSE); h += `<path d="M${P(w, 57)}L${P(w - .09, 65)}L${P(w + .09, 65)}Z" fill="#f6f3ec"/><path d="M${P(w, 54)}L${P(w, 41)}" stroke="#f6f3ec" stroke-width="4"/><text x="60" y="98" text-anchor="middle" font-size="13" fill="#f4f7ff" font-family="Barlow,sans-serif">kg</text><g id="nadel"><path d="M57.800 60L60 14L62.200 60Z" fill="#4fe3a5"/><circle cx="60" cy="60" r="5.500" fill="#4fe3a5"/></g>`; $('uhr').innerHTML = h;
}
// ---- Zeitregler: die Kurve der Sitzkraft ist zugleich der Regler ----
function kurveZeichnen() {
  const c = $('kurve'); if (!R || !c.clientWidth) return; const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); const X = q => 8 + (w - 16) * q / R.ende, mx = Math.max(5.4, R.nMax + .3), Y = n => h - 7 - (h - 22) * n / mx; x.fillStyle = 'rgba(13,26,58,.72)'; x.beginPath(); x.roundRect ? x.roundRect(0, 0, w, h, 10) : x.rect(0, 0, w, h); x.fill();
  const zug = (r, bis, zu) => { x.beginPath(); if (zu) x.moveTo(X(0), Y(0)); const m = Math.min(r.N.length - 1, bis / r.dt), sch = Math.max(1, Math.floor(r.N.length / w / 1.5)); for (let i = 0; i <= m; i += sch) { const q = X(i * r.dt), y = Y(r.N[i][0]); i || zu ? x.lineTo(q, y) : x.moveTo(q, y); } if (zu) { x.lineTo(X(Math.min(bis, r.ende)), Y(0)); x.closePath(); } };
  zug(R, 1e9, true); x.fillStyle = 'rgba(79,227,165,.26)'; x.fill(); zug(R, t, true); x.fillStyle = 'rgba(79,227,165,.92)'; x.fill();
  if (par.form === 'kreis' && par.tempo === 1) { zug(fahrt('tropfen', 1), Math.min(R.ende, R.tEnde + .6), false); x.strokeStyle = '#ffd76a'; x.lineWidth = 1.8; x.stroke(); x.font = '600 13px "Barlow Condensed",sans-serif'; x.textAlign = 'right'; x.fillStyle = '#ffd76a'; x.fillText('Linie: Tropfen', w - 12, 12); }
  x.strokeStyle = 'rgba(246,243,236,.8)'; x.setLineDash([5, 4]); x.lineWidth = 1.3; x.beginPath(); x.moveTo(8, Y(1)); x.lineTo(w - 8, Y(1)); x.stroke(); x.setLineDash([]); x.font = '600 13px "Barlow Condensed",sans-serif'; x.textAlign = 'left'; x.fillStyle = '#f6f3ec'; x.fillText(MASSE + '\u00a0kg', 12, Y(1) - 4);
  x.textAlign = 'center'; x.fillStyle = '#a9f3d3'; // Namen der Bauteile; auf schmalen Geräten zuerst das, in dem der Zug gerade ist
  const da = [], rand = par.form === 'kreis' && par.tempo === 1 ? w - 92 : w - 6, L = TEILE.map(([name], i) => [name, i, R.teile[i][0], R.teile[i === 4 ? 5 : i][1]]).filter(([, i, , b]) => i !== 5 && b && (!i || R.durch)).sort((a, b) => (t >= b[2] - .5 && t <= b[3]) - (t >= a[2] - .5 && t <= a[3]));
  for (const [name, , q0, q1] of L) { const m = X((q0 + q1) / 2), b = x.measureText(name).width / 2 + 2; if (m + b > rand || da.some(([u, v]) => m - b < v && m + b > u)) continue; da.push([m - b, m + b]); x.fillText(name, m, 12); }
  x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(t), 2); x.lineTo(X(t), h - 2); x.stroke(); x.fillStyle = '#ffc52e'; x.beginPath(); x.arc(X(t), h - 9, 7, 0, 7); x.fill();
}
const stelle = x => { t = R.ende * cl(x); laeuft = false; knoepfe(); satz(''); }; $('regler').addEventListener('input', e => stelle(e.target.value / 1000));
{ const z = $('zeit'), zu = e => { const r = z.getBoundingClientRect(); stelle((e.clientX - r.left - 8) / (r.width - 16)); }; z.addEventListener('pointerdown', e => { z.setPointerCapture(e.pointerId); zu(e); }); z.addEventListener('pointermove', e => { if (z.hasPointerCapture(e.pointerId)) zu(e); }); }      // iPhone: der Schieber selbst nimmt nur Berührungen direkt am Griff an
// ---- Sätze im Bild ----
let satzT = 0; function satz(s, d = 1.5) { if (s) $('satz').textContent = s; $('satz').classList.toggle('da', !!s); satzT = s ? d : 0; }
const MARKEN = () => [[R.tLoop, `${par.tempo < 1 ? 'Gebremst: ' : ''}${Math.round(bei(R, R.tLoop).v * 3.6)}\u00a0km/h`], [R.tMax, `${komma(R.nMax, 1)}-mal so schwer`], ...(R.durch ? R.kopf.map((x, i) => [x - .15, i === 1 ? (R.nSchraube > -.15 ? 'Kopfüber und schwerelos' : 'Der Bügel hält') : `Kopfüber: ${i + 1} von ${R.kopf.length}`]) : [])];
// Pause und Abspielen: auf allen Kräfte-Seiten dieselben Zeichen (gemeinsam/abspielknopf)
const ppZeig = (b, an, ende) => { const s = an ? 'Pause' : ende ? 'Von vorn abspielen' : 'Abspielen'; if (b.title === s) return; b.title = s; b.setAttribute('aria-label', s); b.querySelector('path').setAttribute('d', an ? 'M6 4.500h4v15H6zM14 4.500h4v15h-4z' : 'M7 4.500v15l13-7.500z'); };
function knoepfe() { ppZeig($('los'), laeuft, t > R.ende - .05); $('lupe').setAttribute('aria-pressed', lauf < 1); $('pfeil').setAttribute('aria-pressed', kraefte && blick !== 'vorn'); for (const b of $('sicht').children) b.setAttribute('aria-pressed', b.dataset.k === blick); }
function vonVorn(ab = 0) { t = ab; laeuft = true; if (haltBei) lauf = 1; haltBei = null; karteZu(); knoepfe(); ton.start(); }
function sichtWahl(k) { blick = k; if (k !== 'vorn' && !gezeigt) { kraefte = true; gezeigt = true; } frei.ax = frei.ay = 0; frei.r = 1; frei.vorn = [0, 0]; knoepfe(); }
$('los').onclick = () => { karteZu(); wahlZu(); ton.start(); if (laeuft) laeuft = false; else if (t > R.ende - .05) vonVorn(); else { if (haltBei && t > haltBei.t) { haltBei = null; lauf = 1; } laeuft = true; } knoepfe(); };
$('lupe').onclick = () => { lauf = lauf < 1 ? 1 : .2; knoepfe(); }; $('pfeil').onclick = () => { gezeigt = true; if (blick === 'vorn') { kraefte = true; sichtWahl('daneben'); } else kraefte = !kraefte; knoepfe(); };
$('ton').onclick = () => { const a = !ton.an; ton.schalte(a); if (a) ton.start(); $('ton').setAttribute('aria-pressed', a); }; $('sicht').onclick = e => { const k = e.target.dataset?.k; if (k) sichtWahl(k); };
// ---- Looping wählen ----
const wahl = {}; function wahlText() { for (const b of $('wform').children) b.setAttribute('aria-pressed', b.dataset.k === wahl.form); for (const b of $('wtempo').children) b.setAttribute('aria-pressed', +b.dataset.k === wahl.tempo); $('wtext').textContent = wahl.form === 'kreis' ? 'Unten und oben gleich eng. Für Fahrgäste wäre das zu stark.' : 'Unten weit, oben eng. So sehen echte Loopings aus.'; }
const wahlZu = () => { if (!$('wahl').hidden) ruhe(); $('wahl').hidden = true; $('form').setAttribute('aria-expanded', false); }; $('wzu').onclick = wahlZu;
$('form').onclick = () => { const z = $('wahl').hidden; karteZu(); if (!z) return wahlZu(); ruhe(); $('wahl').hidden = false; $('form').setAttribute('aria-expanded', true); laeuft = false; Object.assign(wahl, par); wahlText(); knoepfe(); };
$('wform').onclick = e => { const b = e.target.closest('button'); if (b) { wahl.form = b.dataset.k; wahlText(); } }; $('wtempo').onclick = e => { const b = e.target.closest('button'); if (b) { wahl.tempo = +b.dataset.k; wahlText(); } };
$('wlos').onclick = () => { wahlZu(); Object.assign(par, wahl); neu(); const eigen = par.form === 'kreis' || par.tempo < 1; lauf = 1; vonVorn(Math.max(0, R.tLoop - 3)); if (eigen && R.durch) haltBei = {t: R.tEnde + .9, weich: 1, tun: ergebnis}; };
// Nach einem anderen Looping: kurz vergleichen, dann weiter oder noch einmal
function ergebnis() {
  laeuft = false; knoepfe(); const k = $('karte'), o = fahrt('tropfen', 1), n = x => `${komma(Math.max(0, x), 1)}-fach`, z = (a, r) => `<tr><td>${a}</td><td>${n(r.nMax)}</td><td>${r.nOben < -.02 ? 'Bügel hält' : n(r.nOben)}</td></tr>`, name = (par.form === 'kreis' ? 'Kreis' : 'Tropfen') + (par.tempo < 1 ? ', gebremst' : '');
  k.innerHTML = `<table><tr><th>So oft das eigene Gewicht</th><th>am stärksten</th><th>ganz oben</th></tr>${z(name, R)}${z('Tropfen, volles Tempo', o)}</table><p class="a"></p><div class="zeile"><button class="gold">Anderer Looping</button><button>Weiterfahren</button></div>`;
  k.querySelector('p').textContent = par.form === 'kreis' ? 'Im Kreis drückt der Sitz unten viel stärker, denn die Bahn ist dort enger.' + (R.nOben < -.02 ? ' Oben fehlt das Tempo: Nur der Bügel hält den Dummy noch.' : '') : 'Ist der Zug langsamer, drückt der Sitz weniger. Ganz oben ist der Dummy dann fast schwerelos.';
  const [a, b] = k.querySelectorAll('button'); a.onclick = () => { karteZu(); $('form').onclick(); }; b.onclick = () => { karteZu(); laeuft = true; knoepfe(); }; karteAuf();
}
// ---- Fragen: tippen, Hinweis oder ansehen ----
const bruch = (a, b) => `<span class="br"><span>${a}</span><span>${b}</span></span>`;
const ganz = (form, weit = 1.2, quer = 1.1) => () => { Object.assign(par, {form, tempo: 1}); sichtWahl('alles'); frei.r = innerHeight < innerWidth ? quer : weit; }, km = v => Math.round(v * 3.6);
const FRAGEN = [
  {f: 'Ganz oben im ersten Looping hängt der Dummy kopfüber. Warum fällt er nicht aus dem Sitz?', a: [['Der Bügel hält ihn im Sitz fest.', () => 'Bei voller Fahrt zeigt die Waage auch ganz oben etwas an. Der Sitz drückt den Dummy also, der Bügel hat nichts zu tun.'], ['Die Schiene biegt schneller ab, als er fällt.'], ['Die Erde zieht ihn dort oben nicht mehr an.', () => `Doch. Auch ${ueberBoden(bei(R, R.tOben).s)}\u00a0m über dem Boden zieht sie ihn praktisch genauso stark an wie unten.`]],
    vor: ganz('tropfen', 1.7), zeit: () => R.tOben, s: () => 'Die gelben Punkte zeigen seinen Weg ohne Schiene. Die Bahn biegt enger nach unten. Darum drückt der Sitz ihn nach unten, und er bleibt sitzen.'},
  {f: 'Der Dummy wiegt 60\u00a0kg. Was zeigt die Waage unter seinem Sitz, wenn er oben im ersten Looping kopfüber ist?', a: [['Fast 0\u00a0kg', () => 'Fast null zeigt sie erst danach, in der Schraube. Dort folgt die Bahn dem freien Fall.'], ['Rund 270\u00a0kg', () => 'So viel zeigt sie beim Hinauffahren. Oben ist der Zug nur noch gut halb so schnell wie unten.'], ['Rund 95\u00a0kg']],
    vor() { Object.assign(par, {form: 'tropfen', tempo: 1}); sichtWahl('vorn'); }, zeit: () => R.tOben, s: () => `${Math.round(R.nOben * MASSE)}\u00a0kg statt ${MASSE}\u00a0kg, und das auf dem Kopf. Mit geschlossenen Augen würdest du dort kaum merken, dass du kopfüber bist.`},
  {f: 'In der Schraube ist der Dummy wieder kopfüber, aber die Waage zeigt fast null. Warum?', a: [['Er fliegt wie ein geworfener Ball.'], ['Die Erde zieht ihn hier nicht an.', () => 'Doch, genauso stark wie sonst. Der weiße Pfeil für sein Gewicht bleibt immer gleich lang.'], ['Die Drehung hebt sein Gewicht auf.', () => 'Die Bahn dreht sich langsam um ihn herum, das drückt ihn kaum. Es kommt auf seinen Weg durch die Luft an.']],
    vor: ganz('tropfen', 1.9, 1.4), zeit: () => R.tSchraube, s: () => 'Die gelben Punkte zeigen seinen Weg ohne Schiene. Hier folgen sie genau der Bahn. Er fällt, und der Sitz fällt mit. Darum drückt der Sitz ihn nicht.'},
  {f: 'Warum ist ein Looping oben eng und unten weit und nicht einfach ein Kreis?', a: [['Ein Kreis wäre für den Zug zu hoch.', () => 'Tropfen und Kreis sind hier genau gleich hoch. Der Zug schafft auch den Kreis.'], ['Im Kreis drückt der Sitz unten zu stark.'], ['Im Kreis würde der Dummy oben herausfallen.', () => 'Auch im Kreis drückt der Sitz oben noch ein wenig. Schwierig wird es an einer anderen Stelle.']],
    vor: ganz('kreis'), zeit: () => R.tMax, s: () => { const {v, r} = eigen(Math.round(R.tMax / R.dt)); return `${komma(R.nMax, 1)}-mal so schwer, und das schlagartig. Unten ist der Zug am schnellsten, und im Kreis ist die Bahn dort schon eng.<span class="fo"><span><i>F</i><sub>S</sub></span> = <span><i>F</i><sub>G</sub></span> + ${bruch('<i>m</i> · <i>v</i>²', '<i>r</i>')}</span><small>Unten im Looping: Sitzkraft <i>F</i><sub>S</sub>, Gewicht <i>F</i><sub>G</sub>, Masse <i>m</i>. Der Dummy fährt weiter innen als die Räder, mit dem Tempo <i>v</i>\u00a0=\u00a0${km(v)}\u00a0km/h und dem Radius <i>r</i>\u00a0=\u00a0${komma(r, 1)}\u00a0m. Je größer der Radius unten, desto kleiner die Sitzkraft.</small>`; }}];
let fn = 0, ruhig = 0; function karteZu() { if (!$('karte').hidden) ruhe(); $('karte').hidden = true; }
function ruhe(ms = 400) { body.add('ruhe'); clearTimeout(ruhig); ruhig = setTimeout(() => body.remove('ruhe'), ms); }      // schnelles Doppeltippen trifft sonst, was darunter erscheint
const karteAuf = () => { if ($('karte').hidden) ruhe(600); $('karte').hidden = false; };      // kommt sie von selbst, trifft ein Tipp auf „Pause“ sonst ihren Knopf
function frage(i) { fn = i; fertig = true; ruhe(); wahlZu(); laeuft = false; if (haltBei) lauf = 1; haltBei = null; knoepfe(); const q = FRAGEN[i], k = $('karte'); k.innerHTML = `<div class="kopf"><b>Frage ${i + 1} von ${FRAGEN.length}</b><button aria-label="Schließen">✕</button></div><p></p><div class="w"></div><p class="a hin" role="status"></p>`; k.querySelector('p').textContent = q.f; k.querySelector('.kopf button').onclick = karteZu; q.a.forEach(([a, h]) => { const b = document.createElement('button'); b.textContent = a; b.onclick = () => { if (h) { b.classList.add('x'); b.disabled = true; k.querySelector('.hin').textContent = h(); } else { ansehen(); satz('Richtig!', 2); } }; k.querySelector('.w').append(b); }); karteAuf(); }
function ansehen() {
  const q = FRAGEN[fn], k = $('karte'); ruhe(); karteZu(); q.vor(); neu(); kraefte = true; lauf = .5; const z = q.zeit(); t = Math.max(0, z - 1.7); laeuft = true; knoepfe();
  haltBei = {t: z, tun() { laeuft = false; lauf = 1; knoepfe(); k.innerHTML = '<p class="r">Richtig!</p><p class="a"></p><div class="zeile"><button class="gold"></button><button>Noch einmal ansehen</button></div>'; k.querySelector('p.a').innerHTML = q.s(); const [w, n] = k.querySelectorAll('button'), mehr = fn < FRAGEN.length - 1; w.textContent = mehr ? 'Nächste Frage' : 'Selbst ausprobieren'; w.onclick = () => { if (mehr) frage(fn + 1); else { fn = 0; karteZu(); $('form').onclick(); } }; n.onclick = ansehen; karteAuf(); }};
}
$('frage').onclick = () => $('karte').hidden ? frage(fn) : karteZu();
function zuLangsam() { const k = $('karte'); k.innerHTML = '<p>Zu langsam. Der Zug rollt zurück.</p><p class="a">Herunterfallen kann er nicht: Seine Räder greifen über, neben und unter die Schiene.</p><div class="zeile"><button class="gold">Anderes Tempo wählen</button></div>'; k.querySelector('button').onclick = () => { karteZu(); $('form').onclick(); }; karteAuf(); }
// ---- Finger, Maus, Tasten ----
{ const c = $('gl'), P = new Map(); let ab = 0; c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); }); const weg = e => { P.delete(e.pointerId); ab = 0; }; c.addEventListener('pointerup', weg); c.addEventListener('pointercancel', weg);
  c.addEventListener('pointermove', e => { const a = P.get(e.pointerId); if (!a || body.contains('idle')) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (ab) frei.r = cl(frei.r * ab / d, .5, 3); ab = d; return; } if (blick === 'vorn') { frei.vorn[0] = cl(frei.vorn[0] + dx * .004, -2.6, 2.6); frei.vorn[1] = cl(frei.vorn[1] + dy * .004, -1.2, 1.2); } else { frei.ax += dx * .006; frei.ay = cl(frei.ay + dy * .005, -1.1, 1.2); } });
  c.addEventListener('wheel', e => { e.preventDefault(); frei.r = cl(frei.r * Math.exp(e.deltaY * .001), .5, 3); }, {passive: false}); }
addEventListener('keydown', e => { if (body.contains('idle')) return; if (e.key === 'Escape') { karteZu(); wahlZu(); } if (e.code === 'Space' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) $('los').click(); } if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.id !== 'regler') { t = cl(t + (e.key === 'ArrowLeft' ? -.1 : .1), 0, R.ende); laeuft = false; knoepfe(); } });
// ---- Lauf ----
let vor = 0, uhr = 0, zaehl = 0; const VP = new THREE.Matrix4();
function schritt(dt) {
  uhr += dt; const alt = t, voll = !$('karte').hidden || !$('wahl').hidden; platz = calm ? +voll : cl(platz + (voll ? dt : -dt) * 3); if (voll) { const r = $($('karte').hidden ? 'wahl' : 'karte').getBoundingClientRect(); deckt = [Math.min(r.right, innerWidth * .56), Math.min(innerHeight - r.top, innerHeight * .62)]; }
  if (laeuft) {
    const zl = haltBei ? lauf * mix(.2, 1, ss(0, .7, haltBei.t - t)) : lauf; t = Math.min(R.ende, t + dt * zl); schnell = zl; if (haltBei && t >= haltBei.t - .004) { t = haltBei.t; const h = haltBei; haltBei = null; h.tun(); } else if (!haltBei || haltBei.weich) for (const [m, s] of MARKEN()) if (alt < m && t >= m) satz(s, lauf < 1 ? 2.6 : 1.1);
    geraeusche(alt, t); if (t >= R.ende - .001) { laeuft = false; knoepfe(); if (!R.durch) zuLangsam(); else if (!fertig) { fertig = true; setTimeout(() => { if (!laeuft && t >= R.ende - .01 && $('karte').hidden && $('wahl').hidden) frage(fn); }, 700); } }
  } else schnell = 0;
  if (satzT > 0 && (satzT -= dt) <= 0) satz(''); if (body.contains('idle')) return intro(); const b = zeige(t); anzeigen(b); $('regler').value = t / R.ende * 1000; if (!laeuft) $('regler').setAttribute('aria-valuetext', `Sekunde ${Math.round(t)}, ${$('kg').textContent} kg`); if ((zaehl ^= 1) || !laeuft) kurveZeichnen();
  ton.setze({v: Math.abs(b.v), n: b.n[0], laeuft, nah: blick === 'vorn' ? 1 : blick === 'daneben' ? .75 : .3, tempo: lauf, bremst: R.durch && b.s > R.b0 ? cl(b.v / 9) : 0});
  // Lage der Kamera zu Beginn der Belichtung (1/48 s früher) für die Bewegungsunschärfe
  const be = laeuft ? schnell / 48 : 0; if (be) kamera(Math.max(0, t - be), cam2); else { cam2.copy(cam); cam2.updateMatrixWorld(); } VP.multiplyMatrices(cam2.projectionMatrix, cam2.matrixWorldInverse); return blick === 'vorn' ? ss(3.4, 6, b.n[0]) : 0;
}
function geraeusche(a, b) { if (b <= a) return; const x = bei(R, a), y = bei(R, b); if (y.s < sz.kuppe && x.v < 5) { if (Math.floor(x.s / .42) !== Math.floor(y.s / .42)) ton.klack(); } for (const [s, k] of sz.nahe[par.form]) { if (x.s + VS < s && y.s + VS >= s && x.v > 9) ton.vorbei((blick === 'vorn' ? 1 : .35) * k, x.v); } }
function intro() { blick = 'alles'; const a = calm ? 0 : Math.sin(uhr * .11) * .10, hoch = innerHeight > innerWidth, r = hoch ? 40 : 34, w = -2.32 + a; zeige(R.tOben + .12); const z = V(hoch ? 4 : -2, hoch ? 15 : 17.5, 2); cam.up.set(0, 1, 0); cam.position.set(z.x + Math.cos(w) * r, 0, z.z + Math.sin(w) * r); cam.position.y = land.hoehe(cam.position.x, cam.position.z) + 1.7; cam.lookAt(z); cam.fov = hoch ? 74 : 62; cam.near = .3; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); wald.waehle(cam, laubig()); zeichenStellen(bei(R, t), t); VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); return 0; }
function malen(dunkel) { U.maske.value = 0; nach.zeichne(scene, cam, VP, dunkel); }
function bild(z) {
  requestAnimationFrame(bild); const roh = z - vor; vor = z;
  // zu langsam: gröber zeichnen, damit die Fahrt flüssig bleibt; die Zeit läuft immer nach der Uhr
  // Median, damit ein Hänger nichts ändert. Hilft die ganze Leiter nicht (Stromsparmodus mit 30 Bildern je Sekunde), zurück zur vollen Schärfe.
  if (roh > 4 && roh < 400 && guete.L.push(roh) >= 24) { const m = guete.L.sort((a, b) => a - b)[12]; guete.L = []; if (m > guete.grenze) { guete.m0 ||= m; if (guete.st < STUFEN.length - 1) { guete.st = Math.min(STUFEN.length - 1, guete.st + (m > 45 ? 2 : 1)); groesse(); } else if (m > .9 * guete.m0) { guete.st = guete.anf; guete.grenze = 1.3 * m; guete.m0 = 0; groesse(); } } }
  malen(schritt(Math.min(.25, Math.max(0, roh / 1000)) || .016));
}
addEventListener('resize', groesse);
{ const f = document.querySelector('.npm-fuss'); if (f) $('intro').append(f); }      // Fußzeile mit Logo steht auf der Startansicht
document.addEventListener('visibilitychange', () => { if (document.hidden) ton.c?.suspend(); else if (ton.an) ton.c?.resume(); });
$('gl').addEventListener('webglcontextrestored', () => { if (!sz) return; sz.waehle(par.form); umgebung(); });
$('go').onclick = () => { ruhe(); body.remove('idle'); $('intro').hidden = true; waageBauen(); t = 0; laeuft = true; blick = 'vorn'; groesse(); knoepfe(); ton.start(); };
laden().then(() => { $('go').textContent = 'Einsteigen'; $('go').disabled = false; requestAnimationFrame(bild); }).catch(e => { console.error(e); $('go').textContent = 'Das Laden hat nicht geklappt. Bitte die Seite neu laden.'; });
