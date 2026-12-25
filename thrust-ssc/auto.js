// Das Auto: selbst gebautes Modell laden, Lack und Bleche, Räder, Nachbrenner und Kraftpfeile.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { U, SK, SONNE, HIMMEL } from './welt.js';
export const auto = new THREE.Group(), raeder = [];
const bild = (u, srgb) => new THREE.TextureLoader().loadAsync(u).then(t => { t.flipY = false; t.anisotropy = 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; });
async function flaeche(u) {      // drei Graubilder zu einer Textur: R Verdeckung, G Rauheit, B Metall
  const i = await createImageBitmap(await (await fetch(u)).blob(), { colorSpaceConversion: 'none' }), h = i.width / 2, c = document.createElement('canvas'); c.width = c.height = i.width; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
  const R = g.getImageData(0, 0, h, h).data, A = g.getImageData(h, 0, h, h).data, M = g.getImageData(0, h, h, h).data; for (let n = 0; n < R.length; n += 4) { R[n + 1] = R[n]; R[n] = A[n]; R[n + 2] = M[n]; }
  const t = new THREE.DataTexture(new Uint8Array(R.buffer), h, h); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; c.width = 0; return t;
}
export const uGlut = { value: 1 };
const beulen = m => { m.onBeforeCompile = s => {      // dünnes Blech ist nie ganz glatt: zwischen den Spanten spiegelt es leicht wellig
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOrt=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  { vec3 q=vOrt*vec3(6.6,5.2,5.2);vec3 b=vec3(sin(q.x+1.3*sin(q.y*.7)+q.z*.3)*.6+.4*sin(q.x*2.3+q.y),sin(q.y*1.1+1.7*sin(q.x*.45)+2.)+.5*sin(q.z*2.1+q.x*.8),sin(q.z*1.2+1.1*sin(q.x*.6+1.)));normal=normalize(normal+mat3(viewMatrix)*b*.0085); }`).replace('#include <opaque_fragment>', `#include <opaque_fragment>
  #ifdef KANTE
  gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(mix(99.,KANTE,smoothstep(1.48,1.51,vOrt.y))));      // Sonnenglanz auf der haarfeinen oberen Heckkante, sonst eine Strichlinie
  #endif`);
}; return m; };
// Räder: die Verdeckung durch Radkasten und Gondel gilt für den Ort am Auto und dreht sich nicht mit
const radlicht = m => { m.onBeforeCompile = s => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOrt=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <aomap_fragment>', '{ float v=mix(.62,.05,smoothstep(.06,.46,vOrt.y)); reflectedLight.indirectDiffuse*=v; reflectedLight.indirectSpecular*=v; }');
}; return m; };
export async function ladeAuto(datei, umg) {
  await MeshoptDecoder.ready; const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
  const [g, farbe, hoehe, orm] = await Promise.all([L.loadAsync(datei('auto.glb')), bild(datei('lack.webp'), true), bild(datei('hoehe.webp')), flaeche(datei('flaeche.webp'))]);
  const S = (o, w = {}) => new THREE.MeshStandardMaterial({ envMap: umg, envMapIntensity: 1, color: new THREE.Color(...o.f), roughness: o.r, metalness: o.m || 0, vertexColors: true, ...w });
  const haut = () => beulen(new THREE.MeshStandardMaterial({ envMap: umg, map: farbe, bumpMap: hoehe, bumpScale: 1.6, roughnessMap: orm, metalnessMap: orm, aoMap: orm, roughness: 1, metalness: 1 }));
  const glut = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { tRa: U.tRa, uZeit: U.uZeit, uGlut }, vertexShader: 'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: HIMMEL + `varying vec3 p;uniform float uZeit,uGlut;void main(){vec2 q=vec2(p.y-.945,abs(p.z)-1.18);float r=length(q),a=atan(q.y,q.x),n=fbm(vec2(a*3.,p.x*3.+uZeit*300.)),tief=smoothstep(-5.7,-4.2,p.x);float h=mix(.25,1.,tief)*(.6+.8*n)*uGlut;gl_FragColor=vec4(vec3(1.,.30,.055)*h*2.2+vec3(1.,.72,.38)*h*tief*tief*2.4+vec3(.02),1.);}` });
  const MAT = { lack: haut(), heck: haut(), lack2: S({ f: [.017, .017, .018], r: .42 }), blank: S({ f: [.62, .60, .57], r: .24, m: 1 }), kanal: S({ f: [.42, .41, .40], r: .42, m: 1 }), schwarz: S({ f: [.02, .02, .02], r: .7 }), rohr: S({ f: [.42, .37, .31], r: .34, m: 1 }), duese: S({ f: [.20, .145, .11], r: .55, m: .8, emissive: new THREE.Color(.16, .035, .008) }), brenner: glut, glut, heckblech: S({ f: [.42, .37, .31], r: .45, m: .8 }), stahl: S({ f: [.5, .49, .47], r: .35, m: 1 }), boden: S({ f: [.14, .12, .095], r: .75 }), rad: radlicht(S({ f: [.20, .18, .155], r: .50, m: .55 }, { vertexColors: false })) };
  MAT.heck.defines.KANTE = '.25';
  MAT.lack2.side = MAT.schwarz.side = MAT.boden.side = MAT.heckblech.side = MAT.duese.side = MAT.kanal.side = THREE.DoubleSide;
  const w = g.scene, rad = {}; w.traverse(o => { if (o.isMesh) { const n = o.material.name.split('.')[0]; o.material = MAT[n] || MAT.lack2; if (!o.geometry.attributes.color && o.material.vertexColors) o.material.vertexColors = false; o.castShadow = o.receiveShadow = !(n === 'glut' || n === 'brenner'); } });
  for (const n of ['rad_v', 'rad_h']) { const o = w.getObjectByName(n); rad[n] = o; o.parent.remove(o); }
  auto.add(w); const sp = w.clone(true); sp.scale.z = -1; auto.add(sp);
  for (const [n, x, y] of [['rad_v', 0, 1.486], ['rad_v', 0, -1.486], ['rad_h', -8.02, -.152], ['rad_h', -9.04, .152]]) { const d = new THREE.Group(); d.position.set(x, .432, -y); d.add(rad[n].clone()); auto.add(d); raeder.push(d); }
  // Sonne mit Schatten nur für das Auto; das Auto steht im Bild fest, darum genügt ein einziges Schattenbild
  const l = new THREE.DirectionalLight(new THREE.Color(1, .93, .82), SK * Math.PI); l.position.copy(SONNE).multiplyScalar(30).add(new THREE.Vector3(-3.5, 1, 0)); l.target.position.set(-3.5, 1, 0); l.castShadow = true; const c = l.shadow.camera; c.left = -9; c.right = 9; c.top = 5; c.bottom = -5; c.near = 10; c.far = 50; l.shadow.mapSize.set(2048, 1152); l.shadow.bias = -.0006; l.shadow.normalBias = .03; l.shadow.radius = 2; auto.add(l, l.target);
  return MAT;
}
// Nachbrennerstrahl: rund 12 m lang, mit den hellen Knoten der Stoßwellen im Strahl
export const flamme = new THREE.Group();
{ const geo = new THREE.CylinderGeometry(.78, .78, 13.5, 20, 1, false); geo.rotateZ(Math.PI / 2); geo.translate(-6.75, 0, 0);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { tRa: U.tRa, uZeit: U.uZeit, uGlut },
    vertexShader: 'varying vec3 p,o;void main(){vec4 w=modelMatrix*vec4(position,1.);o=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: HIMMEL + `varying vec3 p,o;uniform float uZeit,uGlut;
    void main(){vec3 ro=cameraPosition-o,rd=normalize(p-cameraPosition);float A=dot(rd.yz,rd.yz)+1e-5,B=dot(ro.yz,rd.yz),C=dot(ro.yz,ro.yz)-.6;float D=B*B-A*C;if(D<0.)discard;D=sqrt(D);float t0=max((-B-D)/A,0.),t1=(-B+D)/A;
    float ix=1./(abs(rd.x)<1e-4?1e-4:rd.x),a=(0.-ro.x)*ix,b=(-13.5-ro.x)*ix;t0=max(t0,min(a,b));t1=min(t1,max(a,b));if(t1<=t0)discard;vec3 S=vec3(0.);float ds=(t1-t0)/18.;float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int i=0;i<18;i++){vec3 q=ro+rd*(t0+ds*(float(i)+ig));float s=-q.x,r=length(q.yz),R=.43+.018*s;float n=vn(vec2(s*1.5+uZeit*620.,q.y*3.+o.z*7.))*.6+vn(vec2(s*4.+uZeit*640.,q.z*6.+q.y*4.+3.))*.4;
      float kern=exp(-pow(r/(R*.62),2.)*1.5),rand=exp(-pow(r/R,2.)*2.2);float lang=smoothstep(12.8,2.,s+3.*(n-.5))*smoothstep(-.05,.9,s);float dia=pow(.5+.5*cos(6.2832*(s-.55)/(1.30-.03*s)),3.)*exp(-s*.26);
      S+=ds*lang*(vec3(1.,.36,.075)*rand*(.30+.75*n)*.55+vec3(.42,.40,1.)*rand*exp(-s*.55)*.17+vec3(1.,.66,.36)*kern*(.16+1.7*dia)*(.6+.6*n));}
    gl_FragColor=vec4(S*uGlut*1.15,0.);}` });
  for (const z of [-1.18, 1.18]) { const f = new THREE.Mesh(geo, m); f.position.set(-5.72, .945, z); flamme.add(f); } }
// Kraftpfeile: setzen im Schwerpunkt des Autos an
export const MITTE = new THREE.Vector3(-4.6, .95, 0), pfeile = new THREE.Scene();
export const pfeil = (() => { const P = {}; const mach = (n, f, dy) => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: new THREE.Color().setStyle(f, THREE.LinearSRGBColorSpace), depthTest: false, transparent: true, opacity: .94, toneMapped: false }); const s = new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, 1, 16).rotateZ(-Math.PI / 2).translate(.5, 0, 0), m), k = new THREE.Mesh(new THREE.ConeGeometry(.24, .62, 20).rotateZ(-Math.PI / 2).translate(.31, 0, 0), m); g.add(s, k); g.position.copy(MITTE); g.position.y += dy; g.userData = { s, k }; pfeile.add(g); P[n] = g; };
  mach('schub', '#ff8a2b', 0); mach('luft', '#5ec8ff', 0); mach('boden', '#c79a5b', -.42); mach('rest', '#7dff9a', .55);
  { const p = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 14), new THREE.MeshBasicMaterial({ color: '#fff', depthTest: false, transparent: true, toneMapped: false })); p.position.copy(MITTE); p.renderOrder = 3; pfeile.add(p); }
  return P; })();
export const stelle = (n, kN) => { const g = pfeil[n], l = Math.abs(kN) / 26, { s, k } = g.userData; g.visible = l > .05; g.scale.x = kN < 0 ? -1 : 1; const kopf = Math.min(1, l / .9); k.scale.setScalar(kopf); s.scale.x = Math.max(.01, l - .62 * kopf); k.position.x = s.scale.x; return l * Math.sign(kN); };
