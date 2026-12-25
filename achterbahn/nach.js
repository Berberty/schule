// Bewegungsunschärfe wie bei einer Kamera: aus Tiefe und vorheriger Kameralage folgt für jeden Bildpunkt sein Weg während der Belichtung.
// Der Zug (Deckung 0) fährt mit der Kamera mit und bleibt scharf.
import * as THREE from '../saturn-v/lib/three.module.min.js';
export class Nach {
  constructor(ren) {
    this.ren = ren; this.sz = new THREE.Scene(); this.kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.u = {bild: {value: null}, tiefe: {value: null}, M: {value: new THREE.Matrix4()}, px: {value: new THREE.Vector2()}, n: {value: 10}, dunkel: {value: 0}, seite: {value: 1}};
    const m = new THREE.ShaderMaterial({depthTest: false, depthWrite: false, uniforms: this.u, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 q;uniform sampler2D bild;uniform highp sampler2D tiefe;uniform mat4 M;uniform vec2 px;uniform float n,dunkel,seite;
     void main(){vec4 a=texture2D(bild,q);vec3 c=a.rgb;float z=texture2D(tiefe,q).r;if(a.a>.5){vec4 p=M*vec4(q*2.-1.,z*2.-1.,1.);vec2 v=(p.xy/p.w*.5+.5-q);if(p.w<=0.)v=vec2(0.);float l=length(v*vec2(seite,1.)),mx=.085;if(l>mx)v*=mx/l;
       if(length(v*px)>.8){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=1.;c=c*c;for(float i=0.;i<n;i++){vec2 e=q+v*((i+j)/n-.5);vec4 b=texture2D(bild,e);float g=b.a;c+=b.rgb*b.rgb*g;w+=g;}c=sqrt(c/w);}}
      vec2 e=(q-.5)*vec2(min(1.,seite)*1.,1.);float r=dot(q-.5,q-.5);c*=1.-r*(.34+1.7*dunkel);gl_FragColor=vec4(c,1.);}`});
    this.sz.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); this.A = new THREE.Matrix4();
  }
  groesse(w, h, proben) {
    this.weg(); const z = this.ziel = new THREE.WebGLRenderTarget(w, h, {samples: proben, depthBuffer: true, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter}); z.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.u.bild.value = z.texture; this.u.tiefe.value = z.depthTexture; this.u.px.value.set(w, h); this.u.seite.value = w / h;
  }
  weg() { if (this.ziel) { this.ziel.depthTexture.dispose(); this.ziel.dispose(); this.ziel = null; } }
  // vorher: Blick-Projektions-Matrix der Kamera am Anfang der Belichtung
  zeichne(szene, cam, vorher, dunkel = 0) {
    const r = this.ren; r.setRenderTarget(this.ziel); r.clear(); r.render(szene, cam); r.setRenderTarget(null); this.A.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); this.u.M.value.multiplyMatrices(vorher, this.A); this.u.dunkel.value = dunkel; r.render(this.sz, this.kam);
  }
}
