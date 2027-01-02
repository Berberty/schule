// Das schwarze Auto in Ruhe: Karosserie in Blechen, Innenleben und Zierrat mit ihren Stoffen. Gemeinsam für Formwerkstatt und Crashtest. Gebogen wird es erst dort (form.js).
import * as T from '../saturn-v/lib/three.module.min.js';
import { karosserie } from './koerper.js';
import { bauteile } from './teile.js';
import { felge, mehrChrom } from './zier.js';
const { abs } = Math;
// Radhaus außen bis ans Blech, hinten innen schmaler: So ragt die Rückbank nicht hinein. ohne(): nimmt Dreiecke heraus (Tankdeckel, er säße im Chrompfeil)
const radhaus = g => { const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const z = a.getZ(i), q = Math.sign(z); if (abs(z) > .8) a.setZ(i, q * .9); else if (a.getX(i) < 0) a.setZ(i, q * .625); } };
const ohne = (o, mat, f) => o.traverse(e => { if (e.material !== mat) return; for (const n in e.geometry.attributes) { const a = e.geometry.attributes, p = a.position, neu = []; if (n === 'position') continue; for (let i = 0; i < p.count; i += 3) if (!f(p.getX(i), p.getY(i), p.getZ(i))) neu.push(...a[n].array.slice(i * 3, i * 3 + 9)); e.userData[n] = neu; } const p = e.geometry.attributes.position, neu = []; for (let i = 0; i < p.count; i += 3) if (!f(p.getX(i), p.getY(i), p.getZ(i))) neu.push(...p.array.slice(i * 3, i * 3 + 9)); e.geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(neu, 3)).setAttribute('normal', new T.Float32BufferAttribute(e.userData.normal, 3)); });
export const NICHT = ['akku', 'emotor', 'elektronik', 'laden', 'wellenhinten', 'mensch', 'airbags'];      // gehört nur zum Elektroauto oder zur Vorführung im gläsernen Auto
// marke(Netz, Gruppe) gibt jedem Körper eine Nummer, sie steht danach im Attribut „teil“. Antwort: bleche { Name: Geometrie }, stoff(Name), gruppen [[Name, Gruppe]]
// alles: auch Elektroantrieb, Airbags und Puppen, und was erst bei der Vorführung zu sehen ist (gläsernes Auto)
export function wagen(marke, { alles = false } = {}) {
  const B = bauteile({ felge, flosse: -2.28, pfeil: false, marke, frei: true }), st = B.st, p = o => new T.MeshPhysicalMaterial({ side: T.DoubleSide, ...o }), zwei = q => { const c = q.clone(); c.side = T.DoubleSide; return c; }, lack = zwei(st.lack), schwarz = p({ color: '#0a0d12', roughness: .45 }), glas = p({ color: '#25303d', roughness: .04, metalness: .2, transparent: true, opacity: .42, depthWrite: false });
  st.leder.color.set('#4a1478'); st.knautsch.color.set('#59616d'); st.feder.color.set('#8d96a3'); const zier = mehrChrom(st, (o, g, q, x = 0, y = 0, z = 0) => { const e = new T.Mesh(g, q); e.position.set(x, y, z); o.add(e); return e; }); B.teile.auspuff.add(...zier.auspuff.children);
  const chrom = zwei(st.chrom), dunkel = p({ color: '#07090c', roughness: .9 }), fuge = p({ color: '#04060a', roughness: .7 }), stoff = n => /scheibe|fenster/.test(n) ? glas : /rahmen/.test(n) ? chrom : n === 'schwarz' || n === 'gitter' ? schwarz : n === 'radhaus' ? dunkel : n === 'fuge' ? fuge : lack;
  const bleche = karosserie({ teilen: true }); radhaus(bleche.radhaus); ohne(B.teile.tank, st.stahl, (x, y) => y > .74); if (!alles) for (const g of [...B.beweg.sack, B.beweg.flaechen]) g.visible = false;
  const gruppen = [...Object.entries(B.teile).filter(([n]) => alles || !NICHT.includes(n)), ...[B.anbau, zier].flatMap(q => Object.entries(q).filter(([n]) => n !== 'auspuff').map(([n, g]) => ['an_' + n, g]))];
  // was unsichtbar ist oder nur leuchtet, fliegt heraus
  if (!alles) for (const [, g] of gruppen) { const weg = []; g.traverse(e => { if (!e.isMesh) return; for (let o = e; o; o = o.parent) if (!o.visible) { weg.push(e); return; } if (e.material.name === 'glut' || e.material.name === 'fleck') weg.push(e); }); for (const e of weg) e.removeFromParent(); }
  return { B, st, bleche, stoff, gruppen, glas, lack };
}
