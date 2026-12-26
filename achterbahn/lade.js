// Dateien holen und entpacken
import * as THREE from '../saturn-v/lib/three.module.min.js';
import {MeshoptDecoder} from '../saturn-v/lib/addons/libs/meshopt_decoder.module.js';
import {U} from './licht.js?v=41f00d09';
export const DATEI = n => new URL('daten/' + n + '?v=41f00d09', import.meta.url).href;
export async function lade(ren, klein, melde) {
  await MeshoptDecoder.ready; const TL = new THREE.TextureLoader(); let fertig = 0; const N = 11, eins = p => p.then(x => { melde?.(++fertig / N); return x; }), an = Math.min(8, ren.capabilities.getMaxAnisotropy());
  const tex = (n, o = {}) => eins(new Promise((r, j) => TL.load(DATEI(n), x => { x.flipY = false; x.colorSpace = o.farbe ? THREE.SRGBColorSpace : THREE.NoColorSpace; x.wrapS = o.rund || o.kachel ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; x.wrapT = o.kachel ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; x.anisotropy = o.ani || an; if (o.glatt) { x.generateMipmaps = false; x.minFilter = THREE.LinearFilter; } r(x); }, undefined, () => j(new Error(n)))));
  const roh = n => eins(fetch(DATEI(n)).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }));
  const [buf, weg, st, zweige, fein, wellen, licht, ferne, himmel] = await Promise.all([roh('achterbahn.bin'), roh('bahn.bin'), eins(fetch(DATEI('stuetzen.json')).then(r => r.json())), tex('zweige.webp', {farbe: 1, ani: 4}), tex('fein.webp', {kachel: 1}), tex('wellen.webp', {kachel: 1}), tex('licht.webp', {ani: 4}), tex(klein ? 'ferne2.webp' : 'ferne.webp', {rund: 1, ani: 4}), tex('himmel.webp', {rund: 1, glatt: 1})]);
  Object.assign(U.fein, {value: fein}); U.wellen.value = wellen; U.licht.value = licht; U.ferne.value = ferne; U.himmel.value = himmel;
  const jl = new DataView(buf).getUint32(0, true), D = {}; for (const k of JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl)))) { const e = new Uint8Array(buf, 4 + jl + k.ab, k.lang), z = new Uint8Array(k.n * k.st); k.art === 'v' ? MeshoptDecoder.decodeVertexBuffer(z, k.n, k.st, e) : MeshoptDecoder.decodeIndexBuffer(z, k.n, 4, e); D[k.name] = {...k, daten: z}; }
  return {D, weg, st, zweige};
}
