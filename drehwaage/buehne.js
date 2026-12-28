// Gemeinsame Bühne der schlichten Versuche (Vorbild: Millikan): Licht, Metall, Kamera auf die freie Fläche, Schilder, Pfeile. Unverändert übernehmen. Der Maßstab passt für Geräte von rund 10 Einheiten Breite.
import * as T from '../saturn-v/lib/three.module.min.js';
const { sin, cos, tan, min, max, abs, sign, PI } = Math, G = PI / 180;

// Farben für Kräfte und Diagramme, auf Canvas und in SVG dieselben
export const FARBE = { gewicht: '#9fd0ff', kraft: '#ffc52e', luft: '#b9c2d6', gut: '#7ff0a8', falsch: '#ff8d7a', punkt: '#fff', achse: '#7f95cf', zahl: '#c9d5f7', plus: '#ff8070', minus: '#78b2ff', flaeche: '#2a3f80', kante: '#8fa8ee' };

// Für jede Fläche mit touch-action:none: Sonst verschluckt Chrome auf Android nach einem schnellen Wischer rund eine halbe Sekunde lang jeden Tipp, auch den auf den gelben Knopf.
export const wischfest = e => e.addEventListener('touchmove', t => { if (t.cancelable) t.preventDefault(); }, { passive: false });
// Erscheint ein Knopf von selbst (nicht als Antwort auf einen Tipp), liegt oft gerade ein Finger darunter und der Satz wird übersprungen. Darum blendet er sich weich ein und nimmt erst danach Tipps an. Nach zustand(…) aufrufen: auftritt($('los')).
const bald = new WeakMap(); let wache;
export function auftritt(knopf, ms = 900) {
  knopf.classList.remove('neu'); void knopf.offsetWidth; knopf.style.setProperty('--auftritt', ms + 'ms'); knopf.classList.add('neu'); bald.set(knopf, performance.now() + ms); setTimeout(() => performance.now() >= bald.get(knopf) && knopf.classList.remove('neu'), ms + 40);
  wache ||= addEventListener('click', e => { const k = e.target.closest?.('button'); if (k && performance.now() < (bald.get(k) || 0)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true) || true;
}
export function zeichner(canvas) {                                              // WebGL mit filmischer Tonwertkurve und weichen Schatten
  wischfest(canvas);
  const r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; return r;
}
// Abendliches Studio: Metall spiegelt warme Leuchtflächen und kühle Fenster, dahinter ein fast schwarzer, unscharfer Raum. Ein warmer Strahler von rechts vorn wirft den Schatten, ein kühles Licht von hinten löst die Kanten.
export function licht(r, szene) {
  spiegelung(r, szene); szene.environmentIntensity = 1.15; szene.backgroundBlurriness = .34; szene.backgroundIntensity = .20;
  // Holt das Handy die Seite aus dem Hintergrund, ist oft die Grafik verloren. Spiegelungen lagen nur auf der Grafikkarte: ohne diese Zeile bleibt das Messing danach dunkel. Das Ereignis „resize“ lässt die Seite neu zeichnen.
  if (!szene.userData.wieder) szene.userData.wieder = r.domElement.addEventListener('webglcontextrestored', () => { spiegelung(r, szene); setTimeout(() => dispatchEvent(new Event('resize'))); }) || true;
  const l = new T.SpotLight('#ffe2b8', 1900, 60, 26 * G, .7, 2); l.position.set(10, 16, 12); l.target.position.set(0, 0, 0); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 6; l.shadow.camera.far = 45; l.shadow.bias = -.0006; l.shadow.normalBias = .03; szene.add(l, l.target);
  const b = new T.DirectionalLight('#7ea4e8', .7); b.position.set(-8, 7, -9); szene.add(b, new T.HemisphereLight('#8fa6d8', '#6b4a2c', .9));
}
function spiegelung(r, szene) {
  const s = new T.Scene(), k = (f, h, x, y, z, a, b, c) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(h), side: T.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  k('#6b6258', .8, 0, 0, 0, 40, 26, 40); k('#0c0a08', .5, 0, -9, 0, 40, .4, 40); k('#ffe3bd', 15, 8, 11, 7, 7, .6, 6); k('#fff0da', 5, -11, 3, 15, 5, 8, .5); k('#ffdca8', 3.2, 13, 1, 15, 4, 9, .5); k('#fff0dc', 1.6, 0, 12, 2, 12, .5, 10); k('#cfe0ff', 1.6, -4, -3, 19, 16, 2, .5); k('#ffb35c', 5, -10, 4, -13, 2, 2.4, 2); k('#5b7fc0', 1, 19, 3, -5, .5, 11, 6); k('#5b7fc0', 1, 19, 3, 4, .5, 11, 6); k('#ffd9a0', 3, -16, 6, 12, 1, 4, 7); k('#8a5a2a', .5, 10, -3, -17, 18, 7, 1);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .02, .1, 60).texture; szene.environment = szene.background = t; p.dispose();
}
const std = o => new T.MeshStandardMaterial(o);
export const stoffe = () => ({
  messing: std({ color: '#e2bd74', metalness: 1, roughness: .24 }),             // Rohre, Ringe, Füße
  gedreht: new T.MeshPhysicalMaterial({ color: '#e2bd74', metalness: 1, roughness: .36, anisotropy: .85 }),       // abgedrehte Flächen mit Strahlenkranz, nur auf LatheGeometry
  stahl: std({ color: '#cfd3da', metalness: 1, roughness: .22 }), dunkel: std({ color: '#16130f', roughness: .42, metalness: .1 }), holz: std({ color: '#3a1f0d', roughness: .5 }), boden: std({ color: '#0e0a07', roughness: .75 }),
  gummi: std({ color: '#5c1510', roughness: .42 }), schlauch: std({ color: '#4a140f', roughness: .5 }), rot: std({ color: '#c3352b', roughness: .5 }), blau: std({ color: '#2c58c4', roughness: .5 }),              // Kabel: rot plus, blau minus
  glas: new T.MeshPhysicalMaterial({ color: '#dff0ff', roughness: .04, metalness: 0, transparent: true, opacity: .13, envMapIntensity: 1.6, side: T.DoubleSide, depthWrite: false }),
});
export const bauer = szene => (g, mat, x = 0, y = 0, z = 0, o = szene) => { const e = new T.Mesh(g, mat); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; o.add(e); return e; };
export const dreher = (p, n = 72) => new T.LatheGeometry(p.map(q => new T.Vector2(...q)), n);                      // Drehkörper aus [Radius, Höhe]. Kanten immer mit kleiner Fase, sie fangen das Licht.
export const leitung = (punkte, dicke, teile = 60) => new T.TubeGeometry(new T.CatmullRomCurve3(punkte.map(q => new T.Vector3(...q))), teile, dicke, 12);
export function sockel(m, st, y, radius) { m(new T.CylinderGeometry(radius, radius + .15, .5, 96), st.holz, 0, y - .25, 0).castShadow = false; m(new T.CylinderGeometry(40, 40, .1, 48), st.boden, 0, y - .56, 0).castShadow = false; }      // runde Holzplatte und dunkler Tisch

export const leinwand = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
let pt; export const punkt = () => pt ||= new T.CanvasTexture(leinwand(64, 64, g => { const v = g.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, '#fff'); v.addColorStop(.16, 'rgba(255,255,255,.85)'); v.addColorStop(.38, 'rgba(255,255,255,.16)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 64); }));      // weicher Lichtpunkt

// Kamera so weit weg, dass Breite und Höhe des Geräts die Fläche füllen, die Titel und Bedienfeld frei lassen. frei: {x, y, w, h} in Bildpunkten; a, b: Blick von der Seite und von oben (Bogenmaß)
export function einpassen({ w, h, frei: f, mitte, breite, hoehe, a = -3 * G, b = 9.5 * G, winkel = 30 }) {
  const weit = max(hoehe * h / f.h, breite * h / f.w) / 2 / tan(winkel / 2 * G); return { ort: new T.Vector3(sin(a) * cos(b), sin(b), cos(a) * cos(b)).multiplyScalar(weit).add(mitte), x: f.x + f.w / 2 - w / 2, y: f.y + f.h / 2 - h / 2 };       // danach k.position, k.lookAt(mitte), k.setViewOffset(w, h, -x, -y, w, h)
}
export const aufsBild = (p, k, w, h) => { const v = p.clone().project(k); return { x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h }; };

// Schilder: orte = {Wort: {x, y}}, frei = Grenzen {l, r, o, u}. Sie bleiben immer ganz im Bild.
const alle = {};
export function beschrifte(feld, orte, { l = 0, r = innerWidth, o = 66, u = innerHeight }) {
  for (const n in orte) { const s = alle[n] ||= feld.appendChild(Object.assign(document.createElement('div'), { className: 'sch', textContent: n })), b = s.offsetWidth / 2 + 6; s.style.transform = `translate(${max(l + b, min(r - b, orte[n].x))}px,${max(o, min(u - 18, orte[n].y))}px) translate(-50%,-50%)`; }
}
// Pfeil auf Canvas: beginnt in der Mitte des Körpers, l > 0 nach unten
export function pfeil(x, X, Y, l, farbe, dick = 5, spitze = 11) {
  if (abs(l) < 3) return; const s = sign(l), k = min(spitze, abs(l) * .7); x.strokeStyle = x.fillStyle = farbe; x.lineWidth = dick; x.lineCap = 'butt'; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y + l - s * k); x.stroke(); x.beginPath(); x.moveTo(X, Y + l); x.lineTo(X - k * .72, Y + l - s * k); x.lineTo(X + k * .72, Y + l - s * k); x.fill();
}

// ---------- Wer hatte die Idee? ----------
// Kleine Zeile <p id="wer"> unter dem Satz: Beitrag, Name, Jahr. Leer heißt weg. Danach platz() aufrufen
export function wer(t = '') { const e = document.getElementById('wer'); if (e.textContent === t && e.hidden === !t) return false; e.textContent = t; e.hidden = !t; return true; }
// Übersicht für die Tafel „Wer hat es erfunden?“ aus [Jahr, Name, Satz]
export const namen = l => `<dl class="namen">${l.map(([j, n, t]) => `<dt>${j}</dt><dd><b>${n}</b> ${t}</dd>`).join('')}</dl>`;
