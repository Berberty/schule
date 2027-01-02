// Der Bausatz: ein Baum aus Baugruppen und Teilen. Jede Ebene lässt sich öffnen (0 zusammen, 1 zerlegt), gleiche Teile werden gemeinsam gemalt.
// Knoten: n Name, en englischer Originalname, k ein Satz, e Zusatz für Fachleute, m Masse in kg je Stück, d Maße, w Werkstoff, q Quelle, z Reihenfolge beim Lösen, r Richtung, s Strecke, innen: erst nach dem Öffnen zu sehen, x: nur für Experten
import * as T from '../saturn-v/lib/three.module.min.js';
const { min, max, hypot, abs, PI } = Math, v = (x, y, z) => new T.Vector3(x, y, z), EINS = [new T.Matrix4()];
export const teil = (n, en, o, bau, lagen = EINS) => ({ n, en, ...o, bau, lagen });
export const gruppe = (n, en, o, kinder, lagen = EINS) => ({ n, en, ...o, kinder, lagen });
const weich = q => { q = max(0, min(1, q)); return q * q * (3 - 2 * q); };

export class Bausatz {
  constructor(wurzel, stoffe, tafel) {
    this.S = stoffe; this.wurzel = wurzel; this.alle = []; this.welt = new T.Group(); this.strahl = new T.Raycaster(); this.fokus = wurzel; this.offenAlles = false; this.tief = 0; this.breit = 1; this.wahl = null; this.experte = false;
    const lauf = (k, eltern, tiefe, mal) => { k.eltern = eltern; k.tiefe = tiefe; k.nr = this.alle.length; k.zahl = mal * k.lagen.length; k.auf = 0; k.ziel = 0; this.alle.push(k); k.pfad = (eltern ? eltern.pfad + '/' : '') + k.n; if (k.kinder) for (const c of k.kinder) lauf(c, k, tiefe + 1, k.zahl); }; lauf(wurzel, null, 0, 1);
    this.blaetter = this.alle.filter(k => k.bau); this.stueck = this.blaetter.reduce((s, k) => s + k.zahl, 0); this.sorten = this.blaetter.length;
    // Vorab gerechnet (werkzeug/sicht.cjs): Maße jedes Teils und was an einer geschlossenen Baugruppe von außen nie zu sehen ist. Passt die Tafel nicht mehr zum Baum, geht es ohne sie, nur langsamer
    if (tafel && tafel.n === this.sorten) { this.blaetter.forEach((k, i) => { const a = tafel.k.slice(i * 6, i * 6 + 6).map(x => x / 1e3); k.roh = new T.Box3(v(a[0], a[1], a[2]), v(a[3], a[4], a[5])); k.gross = k.roh.getSize(v(0, 0, 0)).length(); }); this.alle.filter(k => k.kinder).forEach((k, i) => { const l = this.unter(k), z = tafel.v[i]; k.zu = new Set(l.filter((q, j) => z[j] === '1')); }); }
  }
  unter(k) { return k.bau ? [k] : k.kinder.flatMap(q => this.unter(q)); }
  // ---------- Formen, erst wenn sie gebraucht werden ----------
  baue(k) {
    if (k.netze) return; const l = k.bau(); k.netze = []; k.achsen = l.flat(9).flatMap(g => g.userData?.achse || []); k.roh ||= new T.Box3(); const nach = new Map(); for (const [s, ...g] of l) for (const h of g.flat(9)) { if (!this.S[s]) throw Error('Stoff ' + s + ' in ' + k.pfad); nach.has(s) ? nach.get(s).push(h) : nach.set(s, [h]); }
    for (const [s, g] of nach) { const h = g.length > 1 ? zusammen(g) : g[0]; h.computeBoundingBox(); h.computeBoundingSphere(); k.roh.union(h.boundingBox); const e = new T.InstancedMesh(h, this.S[s], k.zahl); e.instanceMatrix.setUsage(T.DynamicDrawUsage); e.frustumCulled = false; e.userData.k = k; e.userData.stoff = s; const z = k.zeig ||= new T.InstancedBufferAttribute(new Float32Array(k.zahl * 2), 2).setUsage(T.DynamicDrawUsage); h.setAttribute('aZeig', z);
      if (s === 'haut') { const H = this.heimat(k), a = new Float32Array(k.zahl * 2), p = v(0, 0, 0), q = new T.Quaternion(), w = v(0, 0, 0); H.forEach((m, i) => { m.decompose(p, q, w); a[i * 2] = Math.atan2(-m.elements[2], m.elements[0]) / 2 / PI; a[i * 2 + 1] = p.y / 110.65; }); h.setAttribute('aHaut', new T.InstancedBufferAttribute(a, 2)); }
      e.userData.fein = h; if (this.S[s].transparent) e.renderOrder = 2; e.castShadow = e.receiveShadow = !this.S[s].transparent; e.visible = false; this.welt.add(e); k.netze.push(e); }
    k.gross = k.roh.getSize(v(0, 0, 0)).length();
  }
  // Ruhelage aller Stücke eines Teils in der ganzen Rakete
  heimat(k) { let m = k.lagen; for (let e = k.eltern; e; e = e.eltern) m = e.lagen.flatMap(a => m.map(b => a.clone().multiply(b))); return m; }
  // Kasten eines Knotens in seinen eigenen Maßen. art 0: zusammen, nur was von außen zu sehen ist; 1: diese Ebene zerlegt; 2: alles zerlegt
  kasten(k, art = 0) {
    const c = k.kaesten ||= []; if (art === 2 && k.kinder && !this.oeffenbar(k)) art = 0; if (c[art]) return c[art]; if (k.bau) { if (!k.roh) this.baue(k); return c[art] = k.roh; } const b = new T.Box3();
    if (!art) { for (const q of k.kinder) if (!q.innen) for (const l of q.lagen) b.union(this.kasten(q).clone().applyMatrix4(l)); if (b.isEmpty()) for (const q of k.kinder) for (const l of q.lagen) b.union(this.kasten(q).clone().applyMatrix4(l)); return c[0] = b; }
    this.plan(k, art); for (const q of k.kinder) q.lagen.forEach((l, i) => b.union(this.kasten(q, art === 2 ? 2 : 0).clone().applyMatrix4(l).translate(q.weg[art][i]))); return c[art] = b;
  }
  // ---------- Wohin geht jedes Teil? Nach oben und unten wird gestapelt, sodass nichts ineinander steckt; seitlich gilt die Strecke s ----------
  plan(k, art) {
    if (k.geplant?.[art]) return; (k.geplant ||= [])[art] = true; const K = k.kinder, kas = q => { const b = new T.Box3(); for (const l of q.lagen) b.union(this.kasten(q, art === 2 ? 2 : 0).clone().applyMatrix4(l)); return b; }, B = new Map(K.map(q => [q, kas(q)])); let z = [...new Set(K.filter(q => q.r !== 'f').map(q => q.z ?? 0))].sort((a, b) => a - b); k.zuege = z; if (!z.length) k.zuege = [0];
    const ganz = new T.Box3(); for (const b of B.values()) ganz.union(b); const g = ganz.getSize(v(0, 0, 0)), luft = k.luft ?? max(.012, min(g.y, max(g.x, g.z) * 1.6) * .07), fest = K.filter(q => q.r === 'f'); let oben = fest.length ? max(...fest.map(q => B.get(q).max.y)) : ganz.min.y, unten = fest.length ? min(...fest.map(q => B.get(q).min.y)) : oben; const hub = new Map();
    for (const [r, s] of [['o', 1], ['u', -1]]) for (const n of [...z].reverse()) { const q = K.filter(c => (c.r || 'o')[0] === r && (c.z ?? 0) === n); if (!q.length) continue; const lo = min(...q.map(c => B.get(c).min.y)), ho = max(...q.map(c => B.get(c).max.y)), w = s > 0 ? max(0, oben + luft - lo) : min(0, unten - luft - ho); for (const c of q) hub.set(c, w); if (s > 0) oben = ho + w; else unten = lo + w; }
    for (const q of K) { q.weg ||= []; const zu = this.kasten(q), auf = this.kasten(q, art === 2 ? 2 : 0), mehr = art === 2 ? max(0, hypot(auf.max.x - auf.min.x, auf.max.z - auf.min.z) - hypot(zu.max.x - zu.min.x, zu.max.z - zu.min.z)) / 2 : 0;
      q.weg[art] = q.lagen.map(l => { if (q.r === 'f') return v(0, 0, 0); if (Array.isArray(q.r)) { const d = v(...q.r); return mehr ? d.multiplyScalar(1 + mehr / max(.01, d.length())) : d; } const c = zu.getCenter(v(0, 0, 0)).applyMatrix4(l), h = hypot(c.x, c.z), a = h > 1e-4 ? v(c.x / h, 0, c.z / h) : v(1, 0, 0); if (q.r === 'r') return a.multiplyScalar((q.s ?? max(g.x, g.z) * .3) + mehr); const w = v(0, hub.get(q), 0); if (q.s) w.addScaledVector(a, q.s + mehr); return w; }); }
  }
  // Die ganze Rakete auf einmal: Ist jede Stufe offen, rücken ihre Baugruppen aus dem endlosen Turm in Spalten nebeneinander, von unten nach oben und von links nach rechts. Was sich in der Höhe überschneidet, bleibt zusammen, so stößt unterwegs nichts an
  spalten() {
    const k = this.wurzel; this.plan(k, 2); const E = [], kas = (q, y) => { const b = new T.Box3(); q.lagen.forEach((l, i) => b.union(this.kasten(q, 2).clone().applyMatrix4(l).translate(q.weg[2][i]))); return { q: [q], u: b.min.y + y, o: b.max.y + y, w: 2 * max(-b.min.x, b.max.x) }; };
    for (const q of k.kinder) { q.reihe = null; if (!this.oeffenbar(q)) { E.push(kas(q, 0)); continue; } this.plan(q, 2); for (const c of q.kinder) E.push(kas(c, q.weg[2][0].y)); }
    const l = []; for (const e of E.sort((a, b) => a.u - b.u)) { const z = l.at(-1); if (z && e.u < z.o) { z.q.push(...e.q); z.o = max(z.o, e.o); z.w = max(z.w, e.w); } else l.push(e); } for (const e of l) e.h = (e.o - e.u) * 1.05;
    let best = null; for (let n = 1; n <= 12; n++) { const teile = H => { const S = [[]]; let y = 0; for (const e of l) { if (y && y + e.h > H) { S.push([]); y = 0; } S.at(-1).push(e); y += e.h; } return S; }; let lo = max(...l.map(e => e.h)), ho = l.reduce((s, e) => s + e.h, 0); for (let i = 0; i < 30; i++) { const m = (lo + ho) / 2; if (teile(m).length <= n) ho = m; else lo = m; } const t = teile(ho), br = t.reduce((s, S) => s + max(...S.map(e => e.w)) * 1.1, 0), h = max(...t.map(S => S.reduce((s, e) => s + e.h, 0))), gr = max(h, br / this.breit); if (!best || gr < best.gr) best = { gr, t, br, h }; }
    let x = -best.br / 2; for (const S of best.t) { const w = max(...S.map(e => e.w)) * 1.1, frei = (best.h - S.reduce((s, e) => s + e.h, 0)) / S.length; let y = frei / 2; for (const e of S) { for (const q of e.q) q.reihe = v(x + w / 2, y - e.u, 0); y += e.h + frei; } x += w; } const d = max(...l.map(e => e.w)) / 2; this.reihenkasten = new T.Box3(v(-best.br / 2, 0, -d), v(best.br / 2, best.h, d));
  }
  vergiss() { for (const k of this.alle) { if (k.geplant) k.geplant[2] = false; if (k.kaesten && !k.bau) k.kaesten[2] = null; } }
  // Wie viele Ebenen stecken unter dem Fokus? Erst rücken die Teile dieser Ebene weit auseinander, dann öffnet sich Ebene für Ebene
  ebenen(k = this.fokus) { return k.bau || k !== this.fokus && !this.oeffenbar(k) ? 0 : 1 + max(...k.kinder.map(q => this.ebenen(q))); }
  stelleTief() { const ganz = this.fokus === this.wurzel, n = this.ebenen() + (ganz ? 1 : 0), t = this.tief * n, lauf = (k, d) => { for (const q of k.kinder) if (q.kinder && this.oeffenbar(q)) { q.auf = q.ziel = max(0, min(1, t - d - (ganz && d > 1 ? 1 : 0))); lauf(q, d + 1); } }; this.fern = max(0, min(1, t)); this.neben = ganz ? max(0, min(1, t - 2)) : 0; lauf(this.fokus, 1); }
  weg(k, q, i) { if (k !== this.fokus) return q.weg[this.tief > 0 ? 2 : 1][i]; const t = this.tief > 0 ? this.fern : 0; if (!t) return q.weg[1][i]; const a = q.weg[1][i], b = q.weg[2][i]; if (t === 1) return b; const s = weich(t * 2), y = weich(t * 2 - 1); return v(a.x + (b.x - a.x) * s, a.y + (b.y - a.y) * y, a.z + (b.z - a.z) * s); }
  // Stand eines Kindes beim Öffnungsgrad des Elternteils: 0 bis 1
  fort(k, q) { if (q.r === 'f') return 0; const n = k.zuege.length, i = k.zuege.indexOf(q.z ?? 0); return weich(k.auf * n - i); }
  oeffenbar(k) { return !!k.kinder && (this.experte || !k.x); }
  // ---------- Alles an seinen Platz ----------
  // Gezeigt wird nur, was im Blick ist: der Knoten fokus in seinen eigenen Maßen. Verborgenes bleibt weg, bis seine Baugruppe sich öffnet
  stelle() {
    for (const k of this.blaetter) k.an = false; if (this.tief > 0) this.stelleTief(); const M = new T.Matrix4(), plan = k => { if (k === this.fokus || !(this.tief > 0)) this.plan(k, 1); if (this.tief > 0) this.plan(k, 2); };
    const lauf = (k, basen, zu) => {
      if (k.bau) { if (zu?.has(k)) return; this.baue(k); k.an = true; k.da = basen.length; for (const e of k.netze) { basen.forEach((m, i) => e.setMatrixAt(i, m)); e.count = basen.length; e.instanceMatrix.needsUpdate = true; e.boundingSphere = null; e.boundingBox = null; } k.orte = basen; return; }
      if (k.auf > 0) plan(k); else if (!this.aktion) zu ||= k.zu; for (const q of k.kinder) { if (q.innen && !(k.auf > 0) && !this.aktion) { continue; } const f = k.auf > 0 ? this.fort(k, q) : 0, l = [], z = this.tief > 0 && this.neben > 0 && q.reihe; for (const b of basen) q.lagen.forEach((m, i) => { const r = b.clone(); if (z) r.multiply(M.makeTranslation(z.x * weich(this.neben * 2), z.y * weich(this.neben * 2 - 1), 0)); if (f) { const w = this.weg(k, q, i), s = q.s && typeof q.r !== 'object' && q.r !== 'r'; M.makeTranslation(s ? w.x * weich(f * 2) : w.x * f, s ? w.y * weich(f * 2 - 1) : w.y * f, s ? w.z * weich(f * 2) : w.z * f); r.multiply(M); } l.push(r.multiply(m)); }); lauf(q, l, zu); }
    }; lauf(this.fokus, EINS); for (const k of this.blaetter) if (k.netze) for (const e of k.netze) e.visible = k.an; this.faerbe();
  }
  // Was kleiner ist als ein Bildpunkt, wird nicht gemalt. Was klein im Bild ist, bekommt seine einfache Fernfassung. mpx: Meter je Bildpunkt
  klein(mpx, grob = 46) { for (const k of this.blaetter) if (k.an) { const p = k.gross / mpx; for (const e of k.netze) { e.visible = p > .45; const f = e.userData.fein; if (p < grob && f.index.count > 420) { const g = e.userData.fern ||= fernform(f, k.gross / 26); if (e.geometry !== g) e.geometry = g; } else if (e.geometry !== f) e.geometry = f; } } }
  // Hervorheben: das Gewählte leuchtet am Rand, der Rest tritt zurück
  faerbe() {
    const w = this.wahl; for (const k of this.blaetter) { if (!k.an || !k.zeig) continue; const a = k.zeig.array; if (!w) a.fill(0, 0, k.da * 2); else for (let i = 0; i < k.da; i++) { const da = this.ist(k, i, w); a[i * 2] = da ? 1 : 0; a[i * 2 + 1] = da ? 0 : w.sanft ? .55 : .8; } k.zeig.needsUpdate = true; }
  }
  // Gehört Stück i des Blatts k zur Wahl {k, i}? i: Nummer des Exemplars unter allen gezeigten
  ist(k, i, w) { let n = i; for (let q = k; q && q !== this.fokus; q = q.eltern) { if (q === w.k) return w.i == null || n === w.i; n = Math.floor(n / q.lagen.length); } return false; }
  // Von einem getroffenen Stück hinauf bis zur Ebene, die gerade zerlegt ist
  einheit(k, i) { let n = i; for (let q = k; q && q !== this.fokus; q = q.eltern) { if (q.eltern === this.fokus || this.offenAlles && (this.experte || !this.verborgen(q))) return { k: q, i: n }; n = Math.floor(n / q.lagen.length); } return null; }
  verborgen(k) { for (let e = k.eltern; e; e = e.eltern) if (e.x) return true; return false; }
  // Lage eines gewählten Exemplars im Bild des Fokus (direktes Kind)
  lage(w) { const q = w.k, p = q.eltern, n = q.lagen.length, f = p.auf > 0 ? this.fort(p, q) : 0, j = w.i % n; if (p.auf > 0) this.plan(p, 1); const g = f ? this.weg(p, q, j) : v(0, 0, 0); return new T.Matrix4().makeTranslation(g.x * f, g.y * f, g.z * f).multiply(q.lagen[j]); }
  // Umriss eines Exemplars oder aller, im Bild des Fokus
  umriss(w) { const b = new T.Box3(), t = new T.Box3(); for (const k of this.blaetter) if (k.an) for (let i = 0; i < k.da; i++) if (!w || this.ist(k, i, w)) b.union(t.copy(k.roh).applyMatrix4(k.orte[i])); return b; }
  treffer(x, y, w, h, kamera, um = 14) {
    const N = []; for (const k of this.blaetter) if (k.an) for (const e of k.netze) N.push(e); const p = new T.Vector2(); this.welt.updateMatrixWorld(true);
    for (const r of [0, um]) for (let i = 0; i < (r ? 6 : 1); i++) { const a = i * PI / 3; p.set((x + r * Math.cos(a)) / w * 2 - 1, 1 - (y + r * Math.sin(a)) / h * 2); this.strahl.setFromCamera(p, kamera); const l = this.strahl.intersectObjects(N, false); if (l.length) return this.einheit(l[0].object.userData.k, l[0].instanceId); } return null;
  }
}
// Mehrere Formen desselben Stoffs zu einer
function zusammen(G) {
  let n = 0, k = 0; for (const g of G) { n += g.attributes.position.count; k += g.index.count; } const p = new Float32Array(n * 3), q = new Float32Array(n * 3), u = new Float32Array(n * 2), i = n > 65535 ? new Uint32Array(k) : new Uint16Array(k); let a = 0, b = 0;
  for (const g of G) { p.set(g.attributes.position.array, a * 3); q.set(g.attributes.normal.array, a * 3); u.set(g.attributes.uv.array, a * 2); const x = g.index.array; for (let j = 0; j < x.length; j++) i[b + j] = x[j] + a; a += g.attributes.position.count; b += x.length; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setIndex(new T.BufferAttribute(i, 1)); return g;
}
// Fernfassung: Punkte, die in derselben kleinen Zelle liegen und in dieselbe Richtung schauen, fallen zusammen
function fernform(f, z) {
  const P = f.attributes.position, N = f.attributes.normal, U = f.attributes.uv, I = f.index.array, nach = new Map(), neu = new Uint32Array(P.count), p = [], q = [], u = [], n = [];
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), w = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i), A = abs(a), B = abs(b), C = abs(c), r = A > B && A > C ? (a > 0 ? 0 : 1) : B > C ? (b > 0 ? 2 : 3) : c > 0 ? 4 : 5, s = ((Math.floor(x / z) + 512) * 1024 + Math.floor(y / z) + 512) * 1024 + Math.floor(w / z) + 512, k = s * 8 + r; let j = nach.get(k); if (j === undefined) { j = n.length; nach.set(k, j); n.push(0); p.push(0, 0, 0); q.push(0, 0, 0); u.push(U.getX(i), U.getY(i)); } neu[i] = j; n[j]++; p[j * 3] += x; p[j * 3 + 1] += y; p[j * 3 + 2] += w; q[j * 3] += a; q[j * 3 + 1] += b; q[j * 3 + 2] += c; }
  n.forEach((m, j) => { for (let i = 0; i < 3; i++) p[j * 3 + i] /= m; const l = hypot(q[j * 3], q[j * 3 + 1], q[j * 3 + 2]) || 1; for (let i = 0; i < 3; i++) q[j * 3 + i] /= l; }); const t = [], da = new Set(), L = n.length; for (let i = 0; i < I.length; i += 3) { const a = neu[I[i]], b = neu[I[i + 1]], c = neu[I[i + 2]]; if (a === b || b === c || a === c) continue; const m = min(a, b, c), s = m === a ? (a * L + b) * L + c : m === b ? (b * L + c) * L + a : (c * L + a) * L + b; if (da.has(s)) continue; da.add(s); t.push(a, b, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(t); for (const a of ['aZeig', 'aHaut']) if (f.attributes[a]) g.setAttribute(a, f.attributes[a]); g.boundingBox = f.boundingBox; g.boundingSphere = f.boundingSphere; return g;
}
