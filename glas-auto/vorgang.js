// Was sich an den Teilen bewegt: Motor, Kupplung und Gänge, Spulen und Läufer, Federung, Lenkung, Kühlung, geöffnete Akkuzelle und der Aufprall in Zeitlupe.
import * as T from '../saturn-v/lib/three.module.min.js';
import { MASS as M } from './koerper.js';
const { sin, cos, min, max, abs, PI, exp } = Math, G = PI / 180, klemm = (x, a = 0, b = 1) => max(a, min(b, x)), glatt = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const GAENGE = [3.5, 2, 1.25, 1, .8], ACHSE = 4;                           // Übersetzungen wie die Zähne in teile.js: 28/8, 24/12, 20/16, 18/18, 16/20. Dazu die feste an der Achse
// Aufprall mit 50 km/h: Der Bug wird um einen halben Meter kürzer. Weg wie bei einer Feder, dann dauert das Bremsen etwa 56 Tausendstelsekunden
export const LUPE = 40, WEG = .5, ANLAUF = 1.5; const V0 = 13.9, OM = V0 / WEG, BUG = 2.445;
export const aufprallMs = t => (t - ANLAUF) / LUPE * 1000;
export const stauch = t => { const s = aufprallMs(t) / 1000; return s <= 0 ? 0 : WEG * sin(min(PI / 2, OM * s)); };

// Blech, das sich staucht: verschiebt die Punkte vor der Fahrgastzelle nach hinten und legt sie in Falten. k = tiefe Falten (Träger) oder flache (Außenhaut)
export function faltbar(netze, uD, gr, boden, k) {
  const fertig = new Set(); for (const n of netze) { const m = n.material; if (fertig.has(m)) continue; fertig.add(m); const vorher = m.onBeforeCompile; m.onBeforeCompile = s => {
    vorher(s); s.uniforms.uD = uD; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uD;').replace('#include <defaultnormal_vertex>', `vec3 fW=(modelMatrix*vec4(position,1.)).xyz/${gr.toFixed(3)}; fW.y-=${(boden / gr).toFixed(4)}; float fA=smoothstep(1.02,1.5,fW.x)*uD*2., fF=${k.toFixed(1)}, fP=${(k > 50 ? .030 : .016).toFixed(3)}*fA; objectNormal.x-=fP*fF*cos(fW.x*fF)*objectNormal.y+fP*fF*.8*cos(fW.x*fF+1.2)*objectNormal.z; objectNormal=normalize(objectNormal);\n#include <defaultnormal_vertex>`)
      .replace('#include <project_vertex>', `vec4 fQ=modelMatrix*vec4(transformed,1.); { float x=fW.x, z=fW.z, g=x<1.75?.18*smoothstep(1.02,1.75,x):.18+.82*(x-1.75)/.695; fQ.x-=uD*g*${gr.toFixed(3)}; fQ.y+=${gr.toFixed(3)}*fP*sin(x*fF); fQ.z+=${gr.toFixed(3)}*sign(z)*fP*smoothstep(.0,.3,abs(z))*(.8*sin(x*fF+1.2)+${k > 50 ? '0.' : '1.6'}); ${k > 50 ? '' : `float h=smoothstep(.70,.84,fW.y)*smoothstep(.66,.42,abs(z))*smoothstep(1.02,1.12,x)*smoothstep(2.25,2.0,x); fQ.y+=${gr.toFixed(3)}*uD*.62*h*pow(max(sin(3.1415*clamp((x-1.02)/1.15,0.,1.)),1e-4),1.4);`} }
        vec4 mvPosition=viewMatrix*fQ; gl_Position=projectionMatrix*mvPosition;`);
  }; m.customProgramCacheKey = () => 'glasfalt' + k; m.needsUpdate = true; }
}
export function wand(o) {                                                        // Prellbock mit gelbschwarzen Streifen
  const g = new T.Group(), c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#c9ced6'; x.fillRect(0, 0, 256, 256); x.save(); x.beginPath(); x.rect(0, 0, 256, 46); x.clip(); x.fillStyle = '#ffd21f'; x.fillRect(0, 0, 256, 46); x.fillStyle = '#14171c'; for (let i = -2; i < 9; i++) { x.beginPath(); x.moveTo(i * 40, 46); x.lineTo(i * 40 + 20, 46); x.lineTo(i * 40 + 50, 0); x.lineTo(i * 40 + 30, 0); x.fill(); } x.restore();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const e = new T.Mesh(new T.BoxGeometry(.55, 1.25, 2.3), new T.MeshStandardMaterial({ map: t, roughness: .8 })); e.position.set(.275, .625, 0); e.castShadow = e.receiveShadow = true; g.add(e); g.visible = false; o.add(g); return g;
}
export class Vorgaenge {
  constructor(b) { this.b = b; this.w = 0; this.kw = 0; this.gang = 1; this.von = 1; this.sch = 1; this.stoss = 0; this.zeit = 0; this.puppe = 0; this.hub = 0; }
  schalte(dauer = 8) { if (this.sch < 1) return; this.dauer = dauer; this.von = this.gang; this.gang = this.gang % 5 + 1; this.sch = 0; }
  // z: wahl, seit, tempo (m/s im Bild), art, fahrt, lenken, dt
  schritt(dt, z) {
    const b = this.b, w = z.wahl; this.zeit += dt; if (this.sch < 1) this.sch = min(1, this.sch + dt / this.dauer); const s = this.sch, tritt = s < 1 ? glatt(0, .16, s) * (1 - glatt(.8, 1, s)) : 0, aus = 1 - glatt(.22, .36, s), ein = glatt(.60, .76, s), quer = glatt(.36, .58, s);
    // Drehzahlen: Beim Ansehen langsam, beim Fahren im richtigen Verhältnis zu den Rädern
    const ist = s < .5 ? this.von : this.gang, i = GAENGE[ist - 1], fahr = z.tempo > .02 && z.art === 'benzin', schau = ['motor', 'getriebe', 'kat', 'auspuff', 'tank', 'kuehler'].includes(w) && z.art === 'benzin'; let an = 0, aus_ = 0;
    if (fahr) { aus_ = z.tempo / M.rad * ACHSE; an = aus_ * i; this.mot = an; } else if (schau) { const ziel = w === 'getriebe' ? 1.7 : w === 'motor' ? 2.5 : 2; this.mot = (this.mot || 0) + (ziel - (this.mot || 0)) * (1 - exp(-dt * 2)); an = w === 'getriebe' ? this.mot * (1 - tritt) + tritt * this.wAus * i : this.mot; aus_ = an / i; if (w === 'getriebe' && s < 1) aus_ = this.wAus + ((this.mot / i) - this.wAus) * klemm(dt * (1 - tritt) * 6); } else this.mot = (this.mot || 0) * exp(-dt * 3);
    this.wAus = aus_; this.kw += this.mot * dt / G; b.motor(this.kw, fahr || schau ? 1 : klemm(this.mot)); this.wE = (this.wE || 0) + an * dt; this.wA = (this.wA || 0) + aus_ * dt;
    b.eingang.rotation.z = b.scheibe.rotation.z = -this.wE; b.druck.rotation.z = -this.kw * G; b.ausgang.rotation.z = this.wA; b.scheibe.position.z = -.070 - .004 * tritt; b.druck.position.z = -.082 - .012 * tritt;
    b.gaenge.forEach((g, k) => { const e = -this.wE; g.a.rotation.z = e; const paar = -(e - g.winkel) * g.n1 / g.n2 + g.winkel + PI + PI / g.n2 * (1), drin = k + 1 === ist; g.c.rotation.z = paar; const l = drin ? (k + 1 === this.von && s < .5 ? aus : k + 1 === this.gang ? (s < .5 ? 0 : ein) : 0) : 0; g.stoff.material.emissive.set('#ffb020'); g.stoff.material.emissiveIntensity = w === 'getriebe' ? .55 * l : 0; });
    const stell = n => [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1]][n - 1], mv = [0, 0, 0], [q1, r1] = stell(this.von), [q2, r2] = stell(this.gang); if (s >= 1) mv[q2] = r2; else { mv[q1] += r1 * aus; mv[q2] += r2 * ein; } b.muffen.forEach((m, k) => { m.o.position.z = m.z + mv[k] * .010; m.d.rotation.z = this.wA; });
    const gasse = [-1, 0, 1], v = s >= 1 ? r2 : r1 * aus + r2 * ein, u = gasse[q1] + (gasse[q2] - gasse[q1]) * quer; b.hebel.rotation.z = -v * .22; b.hebel.rotation.x = u * .17;
    b.pedale.kupplung.rotation.z = tritt * .42; const br = w === 'bremsen' && z.tempo > .02 || z.fahrt === 'bremst' && z.tempo > .02; this.pb = (this.pb || 0) + ((br ? 1 : 0) - (this.pb || 0)) * (1 - exp(-dt * 8)); b.pedale.bremse.rotation.z = this.pb * .3; this.pg = (this.pg || 0) + ((z.fahrt === 'faehrt' ? 1 : 0) - (this.pg || 0)) * (1 - exp(-dt * 5)); b.pedale.gas.rotation.z = this.pg * .22;
    // Elektromotor: Das Feld der Spulen läuft im Kreis, der Läufer folgt ihm
    const em = z.art === 'elektro' ? z.tempo > .02 ? z.tempo / M.rad * 9 : w === 'emotor' ? 1.5 : 0 : 0; this.lw = (this.lw || 0) - em * dt; b.laeufer.rotation.z = this.lw; b.spulen.forEach(({ e, w: q }) => { const f = cos(2 * (this.lw - .75 - q)), c = e.material; c.emissive.set(f > 0 ? '#ff4a30' : '#3f8fff'); c.emissiveIntensity = em ? abs(f) * 1.5 : 0; });
    b.luefter.rotation.x -= dt * (w === 'kuehler' ? 6 : z.tempo * 3); b.stange.position.z = z.lenken * .055;
    // Federung: Ein Balken rollt unter dem Auto durch, erst hebt er das Vorderrad, dann das Hinterrad
    const x0 = 2.7 - ((z.seit * 1.15) % 6.4), federn = w === 'federung'; this.balken = federn ? x0 : null; for (const e of b.ecken) { const h = federn ? .075 * exp(-(((x0 - e.x) / .13) ** 2)) : 0; e.h = h; e.halter.position.y = M.rad + h; e.br.position.y = e.fu.position.y = h; e.arm.rotation.x = -e.s * h / .36; e.f.position.y = e.u + h; e.f.scale.y = (e.hoch - h) / e.hoch; }
    b.flaechen.visible = w === 'raeder'; if (b.benzin.visible) b.benzin.rotation.z = w === 'tank' ? .05 * sin(this.zeit * 2.6) * (.5 + .5 * sin(this.zeit * .7)) : klemm(z.tempo, 0, 1) * .02 * sin(this.zeit * 5);
    // Eine Zelle hebt sich aus dem Akku, wird groß und zeigt ihre aufgewickelten Folien
    const heb = w === 'akku' ? glatt(.8, 2.6, z.seit) : 0; this.hub += (heb - this.hub) * (1 - exp(-dt * 8)); const h = this.hub; b.zelle.visible = h > .01; b.zelle.position.set(.60 - .35 * h, .222 + .46 * h, .33 + .10 * h); b.zelle.scale.setScalar(1 + 6.2 * h); b.zelle.rotation.y = -.15 + 1.1 * (1 - h);
  }
  // Aufprall: t in Sekunden der Zeitlupe
  aufprall(t, uD, wandG) {
    const b = this.b, ms = aufprallMs(t), d = t == null ? 0 : stauch(t); uD.value = d; wandG.visible = t != null; if (t == null) { for (const p of b.puppen) { p.ober.rotation.z = p.kopf.rotation.z = p.arme.rotation.z = 0; p.ober.position.x = -.04; } b.gurte.forEach(g => { g.rotation.z = 0; }); return 0; }
    wandG.position.x = BUG - d + max(0, -ms) / 1000 * V0; const vor = glatt(8, 52, ms) * (1 - .45 * glatt(62, 95, ms)); for (const p of b.puppen) { p.ober.rotation.z = -.42 * vor; p.ober.position.x = -.04 + .035 * vor; p.kopf.rotation.z = -.50 * glatt(20, 60, ms) * (1 - .6 * glatt(62, 95, ms)); p.arme.rotation.z = .55 * vor; } b.gurte.forEach(g => { g.rotation.z = -.42 * vor; });
    return glatt(14, 44, ms) * (1 - .22 * glatt(60, 96, ms));      // so prall sind die Airbags
  }
}
