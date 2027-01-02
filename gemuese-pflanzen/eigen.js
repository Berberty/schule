// Dein Beet: vier Felder selbst planen (Gemüse, Tag, Tiefe, Abstand), dann ein Gartenjahr ansehen. Gerechnet wird in garten.js, hier stehen Bild und Ablauf. 1 Einheit = 10 cm
import * as T from '../saturn-v/lib/three.module.min.js';
import { ART, NAMEN, VON, BIS, HERBST, neu, plaetze, jahr, stand, urteil, ablauf, folge, komma } from './garten.js?v=a9b1be3a';
import { FROST, datum, nacht, boden, dicke, weich, K } from './wachsen.js?v=a9b1be3a';
import { hoehe } from './beet.js?v=a9b1be3a';
import { rohr } from './pflanzen.js?v=a9b1be3a';
const { min, max, sin, floor, round, abs, PI } = Math, NB = '\u00a0', V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), F = h => new T.Color(h), MITTE = k => (k - 1.5) * 5, zufall = (i, k) => { const z = sin(i * 12.9898 + k * 78.233) * 43758.5453; return z - floor(z); };
const VORN = { moehre: 104, radies: 104, bohne: 68, zucchini: 8, tomate: 16, kohl: 16 }, HINTEN = { moehre: 210, radies: 310, bohne: 68, zucchini: 12, tomate: 32, kohl: 32 }, KORN = { moehre: [.034, '#a5834f', 1.7], radies: [.034, '#a8704a', 1.1], bohne: [.07, '#efe6d2', 1.6], zucchini: [.075, '#efe3bd', 1.5] }, ERNTE = ['moehre', 'radies', 'kohl'];
const NAME = { moehre: 'Möhren', radies: 'Radies\u00adchen', bohne: 'Bohnen', zucchini: 'Zucchini', tomate: 'Tomaten', kohl: 'Weiß\u00adkohl' };
export class Eigen {
  constructor(S, tu) {
    Object.assign(this, { S, tu, felder: [null, null, null, null], vor: [null, null, null, null], jahrNr: 1, k: 0, wo: 'plan', e: 0, R: [], L: [], ein: [0, 0, 0, 0], weg: [0, 0, 0, 0], fokus: -1, bild: '', stab: '', noten: [] });
    const g = this.g = new T.Group(), m = (geo, st) => { const e = new T.Mesh(geo, st); e.castShadow = e.receiveShadow = true; g.add(e); return e; }, schnur = new T.MeshStandardMaterial({ color: '#d9c9a0', roughness: .8 }), holz = new T.MeshStandardMaterial({ map: S.b.holz, color: '#c9a473', roughness: .8 }); S.s.add(g); g.visible = false;
    for (const x of [-5, 0, 5]) { const P = []; for (let j = 0; j <= 20; j++) P.push(V(x, .24, -.5 - j * .48)); m(rohr(P, () => .03, 6), schnur); for (const z of [-.45, -10.1]) { const q = m(new T.CylinderGeometry(.07, .05, 1.1, 8), holz); q.position.set(x, .1, z); } }
    const r = this.rahmen = new T.Group(), gelb = new T.MeshStandardMaterial({ color: '#ffc52e', emissive: '#c98a00', emissiveIntensity: .7, roughness: .5 }), e = [[-2.44, .1], [2.44, .1], [2.44, -10], [-2.44, -10]]; e.forEach(([x, z], i) => { const n = e[(i + 1) % 4], q = new T.Mesh(rohr([V(x, .2, z), V((x + n[0]) / 2, .2, (z + n[1]) / 2), V(n[0], .2, n[1])], () => .055, 8), gelb); r.add(q); }); g.add(r);
    const satz = (geo, n, st) => { const q = new T.InstancedMesh(geo, new T.MeshStandardMaterial(st), n); q.frustumCulled = false; q.count = 0; q.castShadow = true; q.receiveShadow = true; g.add(q); return q; }; this.korn = satz(new T.SphereGeometry(.5, 14, 10), 110, { roughness: .6 }); this.korn.setColorAt(0, F('#fff')); this.faden = satz(new T.CylinderGeometry(1, 1, 1, 7).translate(0, .5, 0), 110, { color: '#e9efcb', roughness: .6 }); this.ball = satz(tu.ballen, 40, { color: '#3b2818', roughness: 1 });
  }
  // ---------- Was steht wann da: [Satz, gelb, blau] ----------
  get f() { return this.felder[this.k]; }
  get offen() { return this.felder.findIndex(f => !f?.fertig); }
  get voll() { return this.felder.filter(f => f?.fertig).length; }
  inhalt() {
    const f = this.f, a = f && ART[f.art], v = this.vor[this.k], n = `Feld ${this.k + 1}: `;
    if (this.wo === 'plan') return this.voll === 4 ? ['Alles ist verplant. Tippe auf ein Feld, wenn du es ändern willst.', 'Jahr starten'] : [this.voll ? 'Plane das nächste Feld, oder lass das Gartenjahr schon beginnen.' : this.jahrNr > 1 ? 'Ein neues Jahr, dasselbe Beet. Was kommt jetzt wohin?' : 'Zwei Quadratmeter Beet, vier Felder. Was pflanzt du wohin?', `Feld ${this.offen + 1} bepflanzen`, this.voll ? 'Jahr starten' : ''];
    if (this.wo === 'was') return [n + (folge(f, v) || (v ? `Im Vorjahr ${ART[v.art].ein ? 'stand' : 'standen'} hier ${ART[v.art].n}. Was kommt jetzt?` : 'Was kommt hier hinein?')), 'Weiter', 'Nachschlagen'];
    if (this.wo === 'wann') return [n + (a.saat ? `Wann säst du ${a.akk}?` : `Wann pflanzt du ${a.akk} ins Beet?`), 'Weiter', 'Nachschlagen'];
    if (this.wo === 'tief') return [n + 'Wie tief legst du die Samen in die Erde?', 'Weiter', 'Nachschlagen'];
    if (this.wo === 'weit') return [n + `Wie weit ${a.ein ? 'steht ein Kohl vom nächsten' : 'stehen die Pflanzen auseinander'}?`, 'Fertig geplant', 'Nachschlagen'];
    return [this.L[this.e][1], this.e === this.L.length - 1 ? 'Was wurde daraus?' : 'Weiter', this.e < this.L.length - 2 ? 'Bis zum Herbst' : ''];
  }
  regler() {
    const f = this.f; if (!f) return null; const a = ART[f.art], cm = w => komma(w) + NB + 'cm'; return { wann: ['p', a.saat ? 'Saattag' : 'Pflanztag', VON, BIS, 1, datum], tief: ['tief', 'Saattiefe', 0, a.tmax, .5, cm], weit: ['weit', 'Abstand', a.wr[0], a.wr[1], a.schritt || 1, cm] }[this.wo];
  }
  stell(w) { const r = this.regler(); if (r) this.f[r[0]] = w; }
  werte(t) {
    const f = this.f; if (this.wo === 'wann') return [['Nächte', `um ${String(nacht(f.p)).replace('-', '−')}${NB}°C`], ['Boden', `${boden(f.p)}${NB}°C`]]; if (this.wo === 'weit') return [['Pflanzen im Feld', plaetze(f, this.k).length]];
    if (this.wo === 'jahr') return [['Datum', datum(floor(t + .02))], ['Nacht', `${abs(t - FROST - .3) < .8 && this.L.some(l => l[2] === 'frost') ? '−2' : abs(t - HERBST - .3) < .8 ? '−1' : String(nacht(t)).replace('-', '−')}${NB}°C`], ['Boden', `${boden(t)}${NB}°C`]]; return [];
  }
  // Knöpfe über den großen Knöpfen: im Plan und im Jahr die vier Felder, bei der Wahl das Gemüse
  knoepfe(t) {
    if (this.wo === 'was') return ['drei', NAMEN.map(n => [n, NAME[n], this.f.art === n])]; if (!['plan', 'jahr'].includes(this.wo)) return ['', []];
    return ['vier', this.felder.map((f, k) => [String(k), `<small>Feld ${k + 1}</small>${f?.fertig ? NAME[f.art] : 'leer'}`, this.wo === 'jahr' ? this.fokus === k : false, this.wo === 'jahr' && !f, this.wo === 'plan' ? this.noten[k] || '' : ''])];
  }
  tipp(id) {
    if (this.wo === 'was') { const p = this.f; if (p.art !== id) this.felder[this.k] = neu(id); this.tu.ton.erde(); return this.zeig(); } const k = +id; if (this.wo === 'plan') return this.plane(k); if (!this.felder[k]?.fertig) return; this.fokus = this.fokus === k ? -1 : k; this.zeig();
  }
  zeig() { this.blick(); this.tu.zeige(); }
  plane(k) { this.k = k; this.felder[k] ||= neu(NAMEN.find(n => !this.felder.some(f => f?.art === n) && ART[n].f !== ART[this.vor[k]?.art]?.f) || 'tomate'); this.wo = 'was'; this.noten[k] = ''; this.zeig(); }
  // ---------- Schritte ----------
  rein(neuesBeet) { if (neuesBeet) Object.assign(this, { felder: [null, null, null, null], vor: [null, null, null, null], jahrNr: 1, noten: [] }); this.wo = 'plan'; this.fokus = -1; this.zeig(); }
  folgt(z) { const L = ['was', 'wann', ...(ART[this.f.art].saat ? ['tief'] : []), 'weit'], i = L.indexOf(this.wo) + z; return L[i]; }
  los() {
    if (this.wo === 'plan') { if (this.voll === 4) return this.start(); return this.plane(this.offen); }
    if (this.wo === 'jahr') { if (this.e < this.L.length - 1) return this.weiter(this.e + 1); return this.tu.ergebnis(); }
    const n = this.folgt(1); if (n) { this.wo = n; return this.zeig(); } this.f.fertig = 1; this.tu.ton.erde(); this.wo = 'plan'; this.zeig();
  }
  noch() { if (this.wo === 'plan') return this.start(); if (this.wo === 'jahr') return this.weiter(this.L.length - 1); this.tu.brief({ moehre: 'Möhre', radies: 'Radieschen', bohne: 'Buschbohne', zucchini: 'Zucchini', tomate: 'Tomate', kohl: 'Weißkohl' }[this.f.art]); }
  zurueck() { if (this.wo === 'plan') return this.tu.raus(); if (this.wo === 'jahr') { if (!this.e) return this.rein(); this.e--; this.tu.stelle(this.ziel(this.e)); this.ein.fill(0); this.weg.fill(0); return this.zeig(); } const n = this.folgt(-1); if (!n && !this.f.fertig) this.felder[this.k] = null; this.wo = n || 'plan'; this.zeig(); }
  start() {
    const J = this.felder.map(f => f?.fertig ? f : null); this.R = J.map((f, k) => f && jahr(f, [J[k - 1], J[k + 1]])); this.L = [[VON - 4, 'Ende Februar. Die Erde ist gelockert, aber noch kalt. Dein Beet ist leer.', 'leer'], ...ablauf(this.R)]; this.e = 0; this.wo = 'jahr'; this.fokus = -1; this.ein.fill(0); this.weg.fill(0); this.tu.stelle(VON - 4); this.zeig();
  }
  ziel(e) { const [d, , a] = this.L[e]; return d + (a === 'frost' || a === 'herbst' ? .95 : 0); }
  weiter(e) {
    const von = this.ziel(this.e), d = this.ziel(e), [D, , a] = this.L[e], kalt = a === 'frost' || a === 'herbst', N = max(von, D - 2.6), weitWeg = e - this.e > 1; this.e = e; const dauer = (weitWeg ? 5 : 1.3 + min(2.2, (d - von) / 40)) + (kalt ? 2.2 : 0), u0 = kalt ? 1 - 2.6 / dauer : 1;
    this.tu.fahre(d, dauer, kalt ? u => u < u0 ? von + (N - von) * u / u0 : N + (d - N) * (u - u0) / (1 - u0) : null); if (a === 'saat') this.tu.ton.erde(dauer * .9); if (kalt) this.tu.ton.kalt(); this.zeig();
  }
  // ---------- Kamera ----------
  blick(sofort) {
    const c = MITTE(this.k), tm = this.f ? ART[this.f.art].tmax || 8 : 8, t = this.wo === 'jahr' ? this.ziel(this.e) : 0, hoch = k => { const r = this.R[k]; return this.wo === 'jahr' && r && r.f.art === 'tomate' && t > r.f.p + 25 && r.tot !== FROST; }, oben = [0, 1, 2, 3].some(hoch), q = this.fokus;
    this.S.sicht({ plan: { x: 0, y: -.4, z: -4.6, breit: 23, hoch: 11, b: 44 }, was: { x: c, y: .2, z: -4, breit: 7.6, hoch: 8.5, b: 38 }, wann: { x: c, y: .2, z: -4, breit: 7.6, hoch: 8.5, b: 38 }, tief: { x: c, y: -tm / 20 + .06, z: 0, breit: 2.1, hoch: tm / 10 + .62, b: 5 }, weit: { x: c, y: .1, z: -4.8, breit: 6.4, hoch: 8.6, b: 54 }, jahr: q >= 0 ? { x: MITTE(q), y: hoch(q) ? 6.6 : .5, z: -.8, breit: 7.2, hoch: hoch(q) ? 19.5 : 7, b: hoch(q) ? 9 : 15 } : oben ? { x: 0, y: 6.4, z: -4, breit: 23, hoch: 20, b: 18 } : { x: 0, y: -.2, z: -4.6, breit: 23, hoch: 12, b: 37 } }[this.wo], sofort);
  }
  // ---------- Bild ----------
  nah(art, hinten) { return this.S.satz(ART[art].satz, (hinten ? HINTEN : VORN)[art], hinten); }
  lauf(dt, t) {
    const S = this.S, b = S.b, J = this.wo === 'jahr', auf = J ? this.R.map(r => r?.f) : this.felder; this.g.visible = true; this.rahmen.visible = ['was', 'wann', 'weit'].includes(this.wo) || (J && this.fokus >= 0); this.rahmen.position.x = MITTE(J ? this.fokus : this.k); b.schnur(true); b.vorn.visible = false; b.zollstock(this.wo === 'tief', MITTE(this.k) - .78);
    for (let k = 0; k < 4; k++) { const r = J && this.R[k]; if (!r) { this.ein[k] = 1; this.weg[k] = 0; continue; } this.ein[k] = t >= r.f.p - .02 ? min(1, max(this.ein[k] + dt / 1.5, weich(r.f.p, r.f.p + 6, t))) : 0; this.weg[k] = ERNTE.includes(r.f.art) && r.reif && t > r.reif + .05 ? min(1, max(this.weg[k] + dt / 1.1, t > r.reif + 60 ? 1 : 0)) : 0; }
    let n = 0, frost = 0; if (J) for (const D of [this.L.some(l => l[2] === 'frost') ? FROST : 0, HERBST]) if (D) { n = max(n, weich(D - 2, D - .5, t) * (1 - weich(D + .35, D + .85, t))); frost = max(frost, weich(D - .9, D - .1, t) * (1 - weich(D + 1.1, D + 2.2, t))); } b.licht(n); b.U.frost.value = frost; b.U.nass.value = 0;
    const neu = JSON.stringify([this.wo, this.k, J ? t.toFixed(2) : 0, this.ein.map(x => x.toFixed(3)), this.weg.map(x => x.toFixed(3)), auf]); if (neu === this.bild) return; this.bild = neu;
    const z = {}, an = new Set(), stab = [], M = new T.Matrix4(), Q = new T.Quaternion(), ACH = V(0, 0, 1); let nk = 0, nf = 0, nb = 0; const ruebe = new Set();
    auf.forEach((f, k) => {
      if (!f) return; const a = ART[f.art], r = J ? this.R[k] : null, s = J ? stand(r, t) : { w: f.art === 'moehre' || f.art === 'radies' ? .42 : .22, g: .08, frost: 0, bluete: 0, frucht: 0, reif: 0 }, ein = this.ein[k], weg = this.weg[k], eng = J ? r.eng : 1, P = plaetze(f, k), tiefbild = !J && this.wo === 'tief'; if (tiefbild && k !== this.k) return;
      if (f.art === 'tomate') for (const [x, zz] of P) stab.push([x, zz - .74]);
      if (a.saat && (J || tiefbild)) { const [gr, farbe, lang] = KORN[f.art], reihe = P.filter(p => p[2] === 0), X = tiefbild && reihe.length < 3 ? [[MITTE(k), 0, 0]] : reihe; X.forEach(([x], i) => { const h = zufall(i, k), u = J ? K(ein * 1.5 - .5 * i / X.length) : 1, kommt = J ? r.auf > h : 1, keimt = J && r.auf >= 0 && !r.faul && f.tief >= .5 ? weich(f.p + 2, r.auf ? r.keim : f.p + 18, t) : 0, y0 = f.tief ? -f.tief / 10 : .02, y = y0 + 1.9 * (1 - u) ** 2, rest = J ? kommt ? 1 - weich(r.keim, r.keim + 12, t) : 1 - .35 * weich(f.p + 5, f.p + 30, t) : 1; if (u <= 0 || rest <= .01 || nk >= 110) return;
        Q.setFromAxisAngle(ACH, .9 + h * 1.6); this.korn.setMatrixAt(nk, M.compose(V(x, y, .05), Q, V(gr * 2 * rest, gr * 2 * lang * rest, gr * 1.5 * rest))); this.korn.setColorAt(nk++, F(farbe).lerp(F('#3b2a1c'), J && !kommt ? weich(f.p + 5, f.p + 30, t) * .8 : 0)); if (keimt > .02 && rest > .02) { const l = (kommt ? f.tief : min(f.tief - .4, a.tief[1] * (.75 + .4 * h))) / 10 * keimt; this.faden.setMatrixAt(nf++, M.compose(V(x, y0, .05), Q.identity(), V(.011 * rest, max(.001, l), .011 * rest))); } }); }
      if (tiefbild) return; const N = P.length; P.forEach(([x, zz, j], i) => {
        const h = zufall(i, k), vorn = zz > -1, schluessel = f.art + (vorn ? '' : '-'), S1 = this.nah(f.art, !vorn), c = z[schluessel] ||= 0; if (c >= S1.n) return; an.add(S1); const u = a.saat || !J ? 1 : K(ein * 1.6 - .6 * i / N), em = J ? a.saat ? r.auf > h ? weich(r.keim - 1, r.keim + 8, t) : 0 : u > 0 ? 1 : 0 : 1; if (em <= 0 || weg >= 1) return; z[schluessel]++;
        const w = f.art === 'tomate' ? max(.24, s.w) : f.art === 'kohl' ? max(.25, s.w) : max(.12, s.w), g = K(s.g), m = em * (.94 + .12 * h) * (f.art === 'tomate' ? (.62 + .38 * weich(.24, .8, w)) * (.86 + .14 * eng) : (.2 + .8 * w) * (.62 + .38 * eng)), y = hoehe(x, zz) - .02 + 2.4 * (1 - u) ** 2 + 26 * weg * weg, teile = {}; if (weg > 0) ruebe.add(S1);
        if (f.art === 'moehre') { const d = dicke(f.weit) * (.88 + .24 * h) * (J ? g ** 1.2 : .1); teile.ruebe = [max(.02, d), max(.05, (.6 + .4 * min(1, d)) * weich(0, .7, J ? g : .12)), max(.02, d)]; } if (f.art === 'radies') { teile.ruebe = max(.05, m * eng * weich(.3, 1, g)); teile.galle = 0; } if (f.art === 'kohl') { teile.galle = 0; teile.wurzel = m * .9; } if (f.art === 'bohne') teile.knoten = m * weich(.4, .9, g); if (f.art === 'tomate') teile.wurzel = u > .97 ? .3 + .7 * weich(.2, .9, w) : 0;
        S1.setze(c, { x, y, z: vorn && a.reihe ? { moehre: .045, radies: -.02, bohne: -.2 }[f.art] : zz, dreh: f.art === 'tomate' ? .05 : h * 6.28, mass: m, w, frost: s.frost || 0, blass: J && r.schatten ? .4 * weich(r.schatten, r.schatten + 35, t) : 0, bluete: s.bluete, frucht: s.frucht * (.4 + .6 * eng) * (J ? 1 - .9 * weich(HERBST - 30, HERBST - 5, t) : 1), reif: s.reif, teile });
        if (J && !a.saat && u > 0 && u < .995 && nb < 40) this.ball.setMatrixAt(nb++, M.compose(V(x, y - .36, zz), Q.identity(), V(.85, .85, .85)));
      });
    });
    for (const s of an) { const k = Object.keys(z).find(q => this.nah(q.replace('-', ''), q.endsWith('-')) === s); s.zahl(z[k]); if (s.t.ruebe && k.endsWith('-')) { s.t.ruebe.visible = ruebe.has(s); if (k === 'moehre-') s.t.stiel.visible = ruebe.has(s); } } S.nur(...an); for (const [q, c] of [[this.korn, nk], [this.faden, nf], [this.ball, nb]]) { q.count = c; q.instanceMatrix.needsUpdate = true; } if (this.korn.instanceColor) this.korn.instanceColor.needsUpdate = true; const st = JSON.stringify(stab); if (st !== this.stab) { this.stab = st; b.staebe(stab); }
  }
  aus() { this.g.visible = false; this.S.b.vorn.visible = true; this.bild = this.stab = ''; for (const k in this.S.saetze) { const s = this.S.saetze[k]; s.zahl(s.n); } }
  schilder(o, p) {
    if (this.wo === 'plan' || (this.wo === 'jahr' && this.fokus < 0)) for (let k = 0; k < 4; k++) o[k + 1] = [p(MITTE(k), -2.5, 0), 'nr']; if (this.wo === 'tief') o.Samen = [p(MITTE(this.k) + .3, -this.f.tief / 10 - .2, .05), ''];
  }
  // Tipp ins Bild: Welches Feld liegt dort?
  treffer(x) { if (!(this.wo === 'plan' || this.wo === 'jahr')) return -1; if (this.wo === 'jahr' && this.fokus >= 0) return this.fokus; let b = -1, d = 1e9; for (let k = 0; k < 4; k++) { const q = abs(this.S.ort(MITTE(k), 0, -3).x - x); if (q < d) { d = q; b = k; } } return b; }
  // ---------- Was wurde daraus? ----------
  ergebnis() { return this.R.map((r, k) => { if (!r) return null; const [n, t] = urteil(r), v = folge(r.f, this.vor[k]); return { k, name: r.a.n, note: n && v ? 1 : n, text: n && v ? t.replace(' Alles richtig!', '') + ' ' + v : t }; }).filter(Boolean); }
  aendern() { this.noten = []; for (const q of this.ergebnis()) this.noten[q.k] = 'g' + q.note; this.rein(); }
  naechstes() { this.vor = this.felder.map((f, k) => f?.fertig ? f : this.vor[k]); this.felder = [null, null, null, null]; this.noten = []; this.jahrNr++; this.rein(); }
}
