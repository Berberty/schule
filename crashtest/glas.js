// Gemeinsamer Baustein für gläserne Geräte (Saturn V, Auto): Hülle weich zu Glas, ein Teil antippen und hervorheben, der Rest wird blass. Anleitung: README.md, Abschnitt „Gläserne Geräte“.
import * as T from '../saturn-v/lib/three.module.min.js';
import { wischfest } from './buehne.js';
const { min, max, abs, exp, hypot } = Math, GOLD = new T.Color('#ffc52e');

// Jeder Stoff bekommt drei Regler: glas (0 fest, 1 Glas), blass (0 normal, 1 nur noch ein Hauch), leucht (gelber Rand). Glas ist von vorn klar und an den Rändern hell, so wie echtes.
function gieße(stoff, u, art) {      // art: im Raketenstart 'fest', 'huelle' oder 'fluessig', sonst leer
  const m = stoff.clone(); m.transparent = art !== 'fest'; m.forceSinglePass = true; if (art && art !== 'fest') Object.assign(m, FLUG[art]);          // immer „durchsichtig“, sonst übersetzt die Grafikkarte beim Umschalten neu und das Bild stockt
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHoch;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHoch = position.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGlas,uBlass,uLeucht,uPegel; uniform vec3 uGold; varying float vHoch;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vHoch > uPegel) discard;')
      .replace('#include <opaque_fragment>', `float gf = max(0., 1. - abs(dot(normalize(normal), normalize(vViewPosition)))), gr = pow(gf, 2.4);
        vec3 klar = outgoingLight * .22 + vec3(.55, .74, 1.) * (.03 + .55 * gr);
        outgoingLight = mix(outgoingLight, klar, uGlas); diffuseColor.a = mix(diffuseColor.a, .07 + .5 * gr, uGlas);
        outgoingLight = mix(outgoingLight, outgoingLight * .3 + vec3(.16, .22, .34) * (.4 + gr), uBlass); diffuseColor.a *= mix(1., mix(.10 + .32 * gr, .55, uGlas), uBlass);
        outgoingLight += uGold * pow(gf, 4.) * .9 * uLeucht; diffuseColor.a = min(1., diffuseColor.a + uLeucht * gr);
        #include <opaque_fragment>
${art === 'fluessig' ? 'gl_FragColor.a = 1. / (1. + 60. * gl_FragCoord.w);' : ''}`);
  }; m.customProgramCacheKey = () => 'glas2' + (art || ''); return m;
}

const sichtbar = n => { for (; n; n = n.parent) if (!n.visible) return false; return true; };
// Die Seite „Raketenstart“ legt im Alphakanal die Entfernung ab. Glas darf sie nicht ändern, Flüssigkeit schreibt ihre eigene; gemischt wird dort mit einem festen Anteil.
const FLUG = { huelle: { blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor }, fluessig: { blending: T.CustomBlending, blendSrc: T.ConstantAlphaFactor, blendDst: T.OneMinusConstantAlphaFactor, blendAlpha: .66, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.ZeroFactor } };
export class Glaeser {
  constructor({ flug = false } = {}) { this.flug = flug; this.teile = new Map(); this.wahl = null; this.g = 0; this.glasZiel = 0; this.strahl = new T.Raycaster(); }
  // Objekt (Mesh oder Gruppe) als Teil anmelden. huelle: wird mit glas(true) durchsichtig. fluessig: durchscheinender Inhalt, wird nach den festen Teilen gemalt
  teil(id, objekt, { huelle = false, fluessig = false } = {}) {
    const t = this.teile.get(id) || { id, huelle, netze: [], u: { uGlas: { value: 0 }, uBlass: { value: 0 }, uLeucht: { value: 0 }, uGold: { value: GOLD }, uPegel: { value: 1e9 } } }, neu = new Map(); this.teile.set(id, t);
    objekt.traverse(n => { if (!n.isMesh) return; n.userData.teil = id; const f = fluessig || n.userData.fluessig; if (!neu.has(n.material)) neu.set(n.material, gieße(n.material, t.u, this.flug && (huelle ? 'huelle' : f ? 'fluessig' : 'fest'))); n.material = neu.get(n.material); n.renderOrder = huelle ? 3 : f ? 2 : 1; n.userData.fluessig = f; t.netze.push(n); }); return objekt;
  }
  glas(an, sofort) { this.glasZiel = an ? 1 : 0; if (sofort) this.g = this.glasZiel; }
  waehle(id) { this.wahl = this.teile.has(id) ? id : null; }
  // Füllstand: Alles im Teil, was in den eigenen Maßen des Netzes höher liegt als y, verschwindet. Nur für Teile aus einem Flüssigkeitsnetz gedacht. null: voll
  pegel(id, y) { this.teile.get(id).u.uPegel.value = y ?? 1e9; }
  // In jedem Bild aufrufen
  schritt(dt) {
    const zu = (v, z, t) => abs(z - v) < .004 ? z : v + (z - v) * (1 - exp(-dt / t)); this.g = zu(this.g, this.glasZiel, .38);
    for (const t of this.teile.values()) {
      const da = t.id === this.wahl, u = t.u; if (t.huelle) u.uGlas.value = this.g; u.uLeucht.value = zu(u.uLeucht.value, da ? 1 : 0, .16); u.uBlass.value = zu(u.uBlass.value, this.wahl && !da && !(t.huelle && this.g < .5) ? 1 : 0, .2);
      const fest = u.uGlas.value < .02 && u.uBlass.value < .02; for (const n of t.netze) { n.material.depthWrite = this.flug && !t.huelle || fest && !n.userData.fluessig; }
    }
  }
  // Umriss eines oder mehrerer Teile in Weltmaßen, für die Kamera
  umriss(...ids) { const b = new T.Box3(); for (const i of ids.length ? ids : this.teile.keys()) for (const n of this.teile.get(i).netze) if (sichtbar(n) && !n.userData.nebenbei) b.expandByObject(n); return b; }
  // Welches Teil liegt unter dem Finger? Erst genau, dann im Umkreis einer Fingerkuppe. Glashülle zählt nicht. Liegt ein kleines Teil hinter einer Flüssigkeit, gewinnt das kleine.
  treffer(x, y, w, h, kamera, um = 15) {
    const netze = []; for (const t of this.teile.values()) if (!t.huelle || this.glasZiel < .5) netze.push(...t.netze.filter(sichtbar)); const p = new T.Vector2();
    for (const r of [0, um * .5, um]) for (let i = 0; i < (r ? 8 : 1); i++) {
      const a = i * Math.PI / 4; p.set((x + r * Math.cos(a)) / w * 2 - 1, 1 - (y + r * Math.sin(a)) / h * 2); this.strahl.setFromCamera(p, kamera); const l = this.strahl.intersectObjects(netze, false); if (l.length) return (l.find(q => !q.object.userData.fluessig) || l[0]).object.userData.teil;
    } return null;
  }
}

// Berührung, Trackpad und Maus: ein Finger dreht, zwei Finger auseinander zoomen auf die Stelle dazwischen, zwei Finger gemeinsam verschieben, kurzer Tipp wählt.
// Trackpad: zwei Finger schieben verschiebt, spreizen zoomt. Maus: Rad zoomt auf den Zeiger, rechte Taste verschiebt. Ohne `schieb` bleibt jedes Rollen Zoom.
export function finger(e, { dreh, zoom, tipp, schieb }) {
  wischfest(e); const f = new Map(); let start = null, weg = 0, viele = false, rechts = false; const paar = () => { const [a, b] = [...f.values()]; return [hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  e.addEventListener('pointerdown', p => { e.setPointerCapture(p.pointerId); f.set(p.pointerId, [p.clientX, p.clientY]); if (f.size === 1) { start = performance.now(); weg = 0; viele = false; rechts = p.button === 2; } else viele = true; });
  e.addEventListener('pointermove', p => {
    const a = f.get(p.pointerId); if (!a) return; const n = [p.clientX, p.clientY], x = n[0] - a[0], y = n[1] - a[1];
    if (f.size === 1) { weg += hypot(x, y); f.set(p.pointerId, n); if (rechts) schieb?.(x, y); else if (weg > 8 && !viele) dreh(x, y); }
    else if (f.size === 2) { const [v, vx, vy] = paar(); f.set(p.pointerId, n); const [w, wx, wy] = paar(); schieb?.(wx - vx, wy - vy); if (v > 1 && w > 1) zoom(w / v, wx, wy); }
  });
  e.addEventListener('pointerup', p => { if (!f.delete(p.pointerId)) return; if (!f.size && !viele && !rechts && weg <= 8 && performance.now() - start < 600) tipp(p.clientX, p.clientY); }); e.addEventListener('pointercancel', p => { f.delete(p.pointerId); viele = true; });
  e.addEventListener('contextmenu', p => p.preventDefault());
  let zuletzt = -1e9, rad = false; e.addEventListener('wheel', r => {
    r.preventDefault(); const zeile = r.deltaMode ? 33 : 1, x = r.deltaX * zeile, y = r.deltaY * zeile; if (r.timeStamp - zuletzt > 250) rad = true; zuletzt = r.timeStamp; if (!istRad(r)) rad = false;      // eine Bewegung bleibt, was sie war
    if (r.ctrlKey) zoom(exp(-max(-25, min(25, y)) * .012), r.clientX, r.clientY); else if (rad || !schieb) zoom(exp(-max(-120, min(120, y)) * .0016), r.clientX, r.clientY); else schieb(-x, -y);
  }, { passive: false });
  let g = 1; const safari = w => { w.preventDefault(); if (!f.size && w.type === 'gesturechange') zoom(w.scale / g, w.clientX, w.clientY); g = w.type === 'gesturechange' ? w.scale : 1; }; for (const n of ['gesturestart', 'gesturechange', 'gestureend']) e.addEventListener(n, safari, { passive: false });      // Trackpad in Safari
}
// Mausrad oder Trackpad? Der Browser sagt es nicht. Ein Rad springt in ganzen Rasten (120), das Trackpad meldet kleine Schritte und auch seitliche
const istRad = r => { if (r.deltaX) return false; if (r.deltaMode) return true; const w = abs(r.wheelDeltaY ?? 0); return w ? w % 120 === 0 && w !== 3 * abs(r.deltaY) : abs(r.deltaY) >= 48; };
// Weg in der 3D-Welt, um den man den Blickpunkt verschiebt, damit das Bild dem Finger folgt. abstand: Kamera bis Blickpunkt, h: Höhe des Bildes in Punkten
export function versatz(kamera, abstand, dx, dy, h) { const p = 2 * abstand * Math.tan(kamera.fov * Math.PI / 360) / h, m = kamera.matrixWorld; return new T.Vector3().setFromMatrixColumn(m, 0).multiplyScalar(-dx * p).addScaledVector(new T.Vector3().setFromMatrixColumn(m, 1), dy * p); }

// Namensleiste: liste = [[kennung, Name, Farbe?], …]. Ergebnis: Funktion, die das gewählte Teil markiert und in die Mitte rückt
export function leiste(feld, liste, wahl) {
  feld.className = 'leiste'; const k = {}; for (const [id, name, farbe] of liste) { const b = k[id] = document.createElement('button'); b.textContent = name; if (farbe) { const i = document.createElement('i'); i.style.background = farbe; b.prepend(i); } b.setAttribute('aria-pressed', false); b.onclick = () => wahl(id); feld.append(b); }
  return id => { for (const n in k) k[n].setAttribute('aria-pressed', n === id); const b = k[id]; feld.scrollLeft = b ? b.offsetLeft - feld.clientWidth / 2 + b.offsetWidth / 2 : 0; };
}
// Umschalter aus zwei Knöpfen, etwa Hülle | Glas
export function schalter(feld, a, b, wahl) { feld.className = 'schalter'; feld.setAttribute('role', 'group'); feld.innerHTML = `<button>${a}</button><button>${b}</button>`; const [x, y] = feld.children; x.onclick = () => wahl(false); y.onclick = () => wahl(true); return an => { x.setAttribute('aria-pressed', !an); y.setAttribute('aria-pressed', !!an); }; }
